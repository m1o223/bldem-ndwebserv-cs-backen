import test from "node:test";
import assert from "node:assert/strict";
import { checkoutAttemptKey, reserveCheckout } from "../src/checkoutAttempt.js";
import { createStripeHostedCheckout, createStripeCheckoutSession, getStripe } from "../src/stripePayments.js";
import { carePaymentConfirmed } from "../src/careSubscriptions.js";

function collection() {
  const records = new Map();
  return { records, async insertOne(doc) { if (records.has(doc._id)) throw Object.assign(new Error("duplicate"), { code: 11000 }); records.set(doc._id, doc); }, async findOne({ _id }) { return records.get(_id); } };
}
test("concurrent requests reserve one checkout, retries reuse it, changed details fail closed", async () => {
  const db = collection(), doc = { _id: checkoutAttemptKey("website", "sample@example.com", "attempt-1"), createdAt: new Date() };
  const results = await Promise.all(Array.from({ length: 10 }, () => reserveCheckout(db, doc, { package: "showcase", amount: 700000 })));
  assert.equal(db.records.size, 1);
  assert.ok(results.every(item => item._id === doc._id));
  assert.ok(!doc._id.includes("sample"));
  await assert.rejects(reserveCheckout(db, doc, { package: "business" }), /different details/);
});
test("ambiguous old attempts cannot create another session after Stripe forgets its key", async () => {
  const db = collection(), doc = { _id: "old", createdAt: new Date(Date.now() - 86400000) };
  await reserveCheckout(db, doc, {});
  await assert.rejects(reserveCheckout(db, doc, {}), /expired/);
});
test("Stripe receives the stable idempotency key", async () => {
  let actual;
  const stripe = { checkout: { sessions: { async create(params, options) { actual = options; return { id: "cs_test" }; } } } };
  await createStripeHostedCheckout(stripe, { mode: "payment" }, { idempotencyKey: "stable-attempt" });
  assert.equal(actual.idempotencyKey, "stable-attempt");
});
test("Care activation requires actual paid status, correct amount, currency and Stripe mode", () => {
  const checkout = { amountOre: 49000, currency: "SEK", stripeLivemode: true };
  const paid = { amount_total: 49000, currency: "sek", payment_status: "paid", livemode: true };
  assert.equal(carePaymentConfirmed(checkout, paid), true);
  for (const change of [{ payment_status: "unpaid" }, { amount_total: 500 }, { currency: "eur" }, { livemode: false }]) assert.equal(carePaymentConfirmed(checkout, { ...paid, ...change }), false);
});
test("full website checkout persists details and retries a lost response without creating another Stripe session", async () => {
  const env = { STRIPE_TEST_SECRET_KEY: "sk_test_checkout_contract_fake", FRONTEND_URL: "https://bluemindwebservice.com" };
  const stripe = getStripe(env), original = stripe.checkout.sessions.create;
  const records = collection(), sessions = new Map();
  let loseWrite = true;
  records.updateOne = async ({ _id }, update) => {
    if (loseWrite) { loseWrite = false; throw new Error("temporary database failure"); }
    Object.assign(records.records.get(_id), update.$set);
  };
  const db = { collection: name => name === "orderEmailVerifications" ? { findOne: async () => ({ _id: "verified-test" }) } : records };
  stripe.checkout.sessions.create = async (params, { idempotencyKey }) => {
    assert.equal(params.line_items[0].price_data.unit_amount, 700000);
    if (!sessions.has(idempotencyKey)) sessions.set(idempotencyKey, { id: "cs_test_retry", url: "https://checkout.stripe.com/test", livemode: false });
    return sessions.get(idempotencyKey);
  };
  const body = { packageId: "showcase-website", paymentOption: "full", customerName: "Test Customer", verifiedEmail: "customer@example.com", checkoutAttemptId: "attempt-contract", emailVerificationToken: "verified-test-token", projectDescription: "A restaurant website", requestedFeatures: ["Gallery"], websiteDetails: { businessName: "Test restaurant", domainStatus: "Yes", additionalNotes: "Bilingual" }, totalAmountOre: 1 };
  try {
    await assert.rejects(createStripeCheckoutSession({env,db,body}), /database failure/);
    const result = await createStripeCheckoutSession({env,db,body});
    assert.equal(result.sessionId, "cs_test_retry");
    assert.equal(sessions.size, 1); assert.equal(records.records.size, 1);
    const stored = [...records.records.values()][0];
    assert.equal(stored.websiteDetails.domainStatus, "Yes");
    assert.deepEqual(stored.requestedFeatures, ["Gallery"]);
    assert.equal(stored.customerName, "Test Customer");
    assert.equal(stored.totalAmountOre, 700000);
    assert.equal(stored.status, "pending");
  } finally { stripe.checkout.sessions.create = original; }
});
