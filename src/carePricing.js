import { ValidationError } from "./validation.js";

export const CARE_PLAN_IDS = ["care-basic", "care-plus", "care-pro"];
export const CARE_BILLING_INTERVALS = ["monthly", "yearly"];

export const CARE_PLANS = [
  {
    planId: "care-basic",
    name: "BlueMind Essential",
    monthlyAmountOre: 49000,
    yearlyAmountOre: 490000,
    currency: "SEK",
    features: ["Website uptime monitoring and alerts.", "Scheduled backups and backups before significant changes.", "Routine technical maintenance and monthly link and contact-form checks.", "Up to 60 minutes of website updates per month.", "Email support."],
  },
  {
    planId: "care-plus",
    name: "BlueMind Plus",
    monthlyAmountOre: 99000,
    yearlyAmountOre: 990000,
    currency: "SEK",
    features: ["Everything in Essential.", "Up to 100 minutes of website updates per month in total.", "Monthly performance and mobile-layout review.", "Higher priority for routine update requests.", "Monthly summary of completed work."],
  },
  {
    planId: "care-pro",
    name: "BlueMind Pro",
    monthlyAmountOre: 149000,
    yearlyAmountOre: 1490000,
    currency: "SEK",
    features: ["Everything in Plus.", "Up to 150 minutes of website updates per month in total.", "Highest priority for routine update requests.", "Monthly improvement recommendations and planning.", "Monthly summary of completed work."],
  },
];

export const CARE_TEST_PRICE = {
  planId: "care-test",
  name: "BlueMind Care Test Subscription",
  monthlyAmountOre: 500,
  yearlyAmountOre: 500,
  currency: "SEK",
};

export const STRIPE_CARE_PRICE_IDS = {
  "care-basic": {
    monthly: "price_1UOFA7IO0JggS4KFot72QR53",
    yearly: "price_1UOFAEIO0JggS4KFZCb5y8fj",
  },
  "care-plus": {
    monthly: "price_1UOFALIO0JggS4KFzaRgMyFA",
    yearly: "price_1UOFATIO0JggS4KFe2DkNY5m",
  },
  "care-pro": {
    monthly: "price_1UOFAZIO0JggS4KF4ErXJT1A",
    yearly: "price_1UOFAhIO0JggS4KFsJh05pTZ",
  },
  "care-test": {
    monthly: "price_1UOFAqIO0JggS4KFoP4tnAOU",
    yearly: "price_1UOFAwIO0JggS4KF3ClqsVZC",
  },
};

function cleanString(value, maxLength = 1000) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function normalizeCareBillingInterval(value) {
  const normalized = cleanString(value, 20).toLowerCase();
  if (!CARE_BILLING_INTERVALS.includes(normalized)) throw new ValidationError({ billingInterval: "Invalid billing interval." });
  return normalized;
}

export function getCarePlan(planId) {
  const cleanPlanId = cleanString(planId, 80);
  const plan = CARE_PLANS.find(item => item.planId === cleanPlanId);
  if (!plan) throw new ValidationError({ planId: "Invalid BlueMind Care plan." });
  return plan;
}

export function calculateCarePrice(planId, billingInterval, { testMode = false } = {}) {
  const interval = normalizeCareBillingInterval(billingInterval);
  const plan = testMode ? CARE_TEST_PRICE : getCarePlan(planId);
  const amountOre = interval === "yearly" ? plan.yearlyAmountOre : plan.monthlyAmountOre;
  const realPlan = testMode ? getCarePlan(planId) : plan;
  return {
    planId: realPlan.planId,
    planName: realPlan.name,
    billingInterval: interval,
    amountOre,
    displayAmountOre: amountOre,
    currency: plan.currency,
    coverageMonths: interval === "yearly" ? 12 : 1,
    annualSavingsOre: interval === "yearly" && !testMode ? realPlan.monthlyAmountOre * 12 - realPlan.yearlyAmountOre : 0,
    regularAnnualAmountOre: interval === "yearly" && !testMode ? realPlan.monthlyAmountOre * 12 : undefined,
    testMode: Boolean(testMode),
  };
}

export function getCareStripePriceId(planId, billingInterval, { testMode = false } = {}) {
  const interval = normalizeCareBillingInterval(billingInterval);
  const key = testMode ? "care-test" : getCarePlan(planId).planId;
  const priceId = STRIPE_CARE_PRICE_IDS[key]?.[interval];
  if (!priceId) throw Object.assign(new Error("BlueMind Care plan is not configured for Stripe Checkout."), { statusCode: 400 });
  return priceId;
}

export async function assertCareStripePriceMatches({ stripe, priceId, plan, billingInterval, testMode = false }) {
  if (testMode) return;
  const configuredPrice = await stripe.prices.retrieve(priceId);
  const expectedAmountOre = billingInterval === "yearly" ? plan.yearlyAmountOre : plan.monthlyAmountOre;
  const recurringInterval = configuredPrice.recurring?.interval;
  const expectedInterval = billingInterval === "yearly" ? "year" : "month";
  if (
    configuredPrice.active !== true
    || configuredPrice.currency?.toLowerCase() !== plan.currency.toLowerCase()
    || configuredPrice.unit_amount !== expectedAmountOre
    || recurringInterval !== expectedInterval
    || configuredPrice.recurring?.interval_count !== 1
  ) {
    throw Object.assign(new Error("BlueMind Care Stripe price configuration does not match the published plan. Checkout is disabled until the matching price is configured."), { statusCode: 503 });
  }
}

export function formatSekFromOre(value) {
  if (!Number.isInteger(value)) return "Not provided";
  return `${new Intl.NumberFormat("sv-SE").format(value / 100)} SEK`;
}

export function listCarePlans() {
  return CARE_PLANS.map(plan => ({
    ...plan,
    yearlyRule: "Pay 10 months upfront and receive 12 months of service.",
    annualSavingsOre: plan.monthlyAmountOre * 12 - plan.yearlyAmountOre,
  }));
}
