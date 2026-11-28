import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { cancelCareSubscription } from "../src/careSubscriptions.js";

function createAlreadyCancelledDatabase() {
  const token = "verified-token";
  const subscription = {
    _id: "care-subscription-1",
    customerEmail: "customer@example.com",
    orderNumber: "#512",
    planId: "care-plus",
    planName: "BlueMind Plus",
    billingInterval: "monthly",
    amountOre: 99000,
    currency: "SEK",
    status: "active_until_period_end",
    cancelAtPeriodEnd: true,
    stripeSubscriptionId: "sub_test_1",
    currentPeriodEnd: new Date("2027-01-01T00:00:00.000Z"),
    paidThroughDate: new Date("2027-01-01T00:00:00.000Z"),
    activity: [],
  };
  const collections = {
    orderEmailVerifications: {
      async findOne() {
        return {
          _id: "verification-1",
          email: "customer@example.com",
          checkoutAttemptId: "attempt-1",
          verificationTokenHash: createHash("sha256").update(token).digest("hex"),
          usedAt: new Date(),
          tokenExpiresAt: new Date(Date.now() + 60_000),
        };
      },
    },
    careSubscriptions: {
      async findOne() {
        return subscription;
      },
    },
  };
  return { token, db: { collection(name) { return collections[name]; } } };
}

test("Care cancellation accepts an optional reason without calling Stripe", async () => {
  const { token, db } = createAlreadyCancelledDatabase();
  const result = await cancelCareSubscription({
    env: {},
    db,
    body: {
      email: "customer@example.com",
      checkoutAttemptId: "attempt-1",
      emailVerificationToken: token,
      subscriptionId: "care-subscription-1",
      reason: "",
      reasonText: "",
    },
  });
  assert.equal(result.alreadyCancelled, true);
  assert.equal(result.subscription.cancelAtPeriodEnd, true);
});

test("Care cancellation accepts the technical issue reason", async () => {
  const { token, db } = createAlreadyCancelledDatabase();
  const result = await cancelCareSubscription({
    env: {},
    db,
    body: {
      email: "customer@example.com",
      checkoutAttemptId: "attempt-1",
      emailVerificationToken: token,
      subscriptionId: "care-subscription-1",
      reason: "technical_issue",
    },
  });
  assert.equal(result.alreadyCancelled, true);
});
