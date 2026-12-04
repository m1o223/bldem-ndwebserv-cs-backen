import { createHash } from "node:crypto";

const hash = value => createHash("sha256").update(JSON.stringify(value)).digest("hex");
export const checkoutAttemptKey = (kind, email, attempt) => `${kind}-${hash([email, attempt])}`;

// Mongo's unique _id and Stripe's idempotency key cover concurrent requests and lost responses.
export async function reserveCheckout(collection, document, input) {
  const fingerprint = hash(input);
  try {
    await collection.insertOne({ ...document, fingerprint });
    return document;
  } catch (error) {
    if (error?.code !== 11000) throw error;
    const existing = await collection.findOne({ _id: document._id });
    if (!existing || existing.fingerprint !== fingerprint) {
      throw Object.assign(new Error("This checkout attempt already has different details. Start a new checkout before changing the submitted package or payment."), { statusCode: 409 });
    }
    if (!existing.stripeUrl && Date.now() - new Date(existing.createdAt).getTime() >= 23 * 60 * 60 * 1000) {
      throw Object.assign(new Error("This checkout attempt has expired. Contact support before retrying payment."), { statusCode: 409 });
    }
    return existing;
  }
}
