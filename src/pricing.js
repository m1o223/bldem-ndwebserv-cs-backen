export const CURRENCY = "SEK";

export const PAYMENT_OPTIONS = {
  FULL: "full",
  DEPOSIT_50: "deposit_50",
  DEPOSIT_25: "deposit_25",
};

// This is a fixed, one-time launch campaign. The end is exclusive: the offer
// is displayed through 28 February 2027 in the Europe/Stockholm timezone.
// A later campaign must be configured explicitly rather than renewed here.
export const WEBSITE_LAUNCH_OFFER = Object.freeze({
  campaignId: "website-launch-offer-2026",
  startsAt: "2026-11-29T00:00:00+01:00",
  endsAt: "2027-03-01T00:00:00+01:00",
  packages: Object.freeze({
    "showcase-website": Object.freeze({ referenceAmountOre: 1000000, offerAmountOre: 700000 }),
    "business-website": Object.freeze({ referenceAmountOre: 2000000, offerAmountOre: 1500000 }),
    "online-store": Object.freeze({ referenceAmountOre: 3000000, offerAmountOre: 2500000 }),
  }),
});

export const WEBSITE_PACKAGE_CATALOG = [
  {
    packageId: "showcase-website",
    aliases: [],
    name: "Showcase Website",
    totalAmountOre: 700000,
    currency: CURRENCY,
    description: "A professional website to showcase your business and help customers reach you.",
    estimatedDelivery: "Estimated delivery: 5–10 calendar days",
    active: true,
    features: [
      "Up to 7 content pages",
      "2 languages",
      "Custom design for your brand",
      "Mobile, tablet and desktop layouts",
      "Light and dark modes",
      "Service showcase and contact form",
      "Show services, prices, images and work.",
      "Contact form that sends enquiries to the site owner's email.",
      "Social links and phone and WhatsApp buttons when provided.",
      "Business address, opening hours and site map.",
      "Save the visitor's light or dark mode choice.",
      "Basic SEO, image optimization and loading-speed improvements.",
      "Sitemap setup and Google Search Console connection.",
      "Domain connection and website publishing.",
      "Two rounds of changes within the agreed scope.",
      "Website-use guidance at handover.",
      "Fixes for implementation errors for 30 days after launch.",
      "What we do: website design and development, agreed page content entry, contact-form and publishing tests.",
      "Client responsibility: provide the logo, images, copy, business information, approved translations and required service accounts.",
      "Not included: online payments, bookings, a store, customer accounts or a generative AI assistant.",
    ],
  },
  {
    packageId: "business-website",
    aliases: [],
    name: "Business Website",
    totalAmountOre: 1500000,
    currency: CURRENCY,
    description: "Let customers book and pay online while you manage appointments with ease.",
    estimatedDelivery: "Estimated delivery: 15–30 calendar days",
    active: true,
    features: [
      "Up to 12 content pages",
      "5 languages",
      "Customer website and private admin portal",
      "Online booking and Stripe payments",
      "Customer accounts and email notifications",
      "BlueMind AI Assistant",
      "Customer website: responsive branded design, Arabic and RTL support, light and dark modes, services and pricing, staff and availability selection, double-booking prevention, guest or optional account booking, sign-in and email recovery, customer booking history and status, secure guest booking management, calendar links, Stripe deposits or full payments, supported extra currencies when enabled, booking and payment emails, and rescheduling or cancellation requests under the business policy.",
      "BlueMind AI Assistant: an AI assistant from BlueMind that answers visitors' questions using your business information and helps them through the booking steps. Supports the five website languages.",
      "Admin website: protected staff access, booking calendar, manual booking changes, service and staff management, opening hours and leave, customer history, active-user reporting based on defined activity, booking and payment statistics, deposit and refund status, new-booking alerts, booking policies and business information used by BlueMind AI Assistant.",
      "Clarification: account, booking and admin pages are included and do not count toward the 12 content-page limit. Branches, staff and services are agreed in the project proposal and are not unlimited.",
      "Delivery: domain connection, publishing, SEO basics, image optimization, booking, payment, permissions and email testing, two rounds of changes, admin training, and implementation-error fixes for 30 days after launch.",
      "Client responsibility: provide content, images, prices, translations, booking and cancellation policies, payment and service accounts, and manage the business after handover.",
      "Not included: product store, inventory, shipping, custom POS or accounting integrations. Custom integrations and out-of-scope extensions are quoted separately.",
    ],
  },
  {
    packageId: "online-store",
    aliases: [],
    name: "Online Store",
    totalAmountOre: 2500000,
    currency: CURRENCY,
    description: "A complete storefront and admin portal to manage products, orders and shipping—with two BlueMind AI assistants.",
    estimatedDelivery: "Estimated delivery: 20–40 calendar days",
    active: true,
    features: [
      "Up to 20 content pages",
      "10 languages",
      "Customer storefront and private admin portal",
      "Stripe payments and shipping integration",
      "Product, inventory and order management",
      "Two BlueMind AI assistants: shopping assistance and admin guidance",
      "Customer storefront: responsive branded design, Arabic and RTL support, light and dark modes, categories, search and filters, product images and options, wishlist, cart, discount codes, guest or account checkout, supported sign-in providers, account and session management, Stripe payment, stock limits, one compatible shipping integration, shipping zones and pickup, tracking, cancellation or return requests under store policy, and order, payment, shipping, refund and cancellation emails.",
      "Admin website: protected staff accounts, product and category management, prices and discounts, inventory, product visibility, customers, orders and payments, order updates and refunds, customer messages, shipping and tracking, low-stock alerts, sales statistics, and store policy settings used by the assistants.",
      "BlueMind AI shopping assistant: recommend and compare catalog products, explain differences and sizes from available tables, show product links and images, answer shipping and return questions from store policies, and route unanswered questions to the administration. It must not invent reviews, customer images or product information.",
      "BlueMind AI admin guidance assistant: explain dashboard controls, product and order workflows, and system usage. It is guidance only; automatic changes on behalf of admins are not included, and customer AI cannot access private admin data.",
      "AI cost: setup and connection are included; the store owner pays provider usage directly. Monthly AI credits or invoices are not included. Usage limits and budget alerts are agreed during setup.",
      "Products and pages: we do not enter the client's products, photos or descriptions. Product pages are generated when products are added and do not count toward the 20 content-page limit. Catalog size, platform capacity and hosting are agreed before work starts.",
      "Delivery: domain connection, publishing, SEO basics, image optimization, purchase, payment, inventory, permissions, shipping and email testing, assistant testing, two rounds of changes, store training, a short usage guide, and implementation-error fixes for 30 days after launch.",
      "Client responsibility: add products and manage content, prices, stock and translations; approve store policies; prepare payment, shipping, AI and other service accounts; and manage orders, shipping and customer service after handover.",
      "Not included: product entry or photography, daily store operations, advertising campaigns, fulfilment, human customer support, service bookings, or custom POS and accounting integrations. These are quoted separately.",
    ],
  },
  {
    packageId: "bluemind-test-package",
    aliases: ["test-package", "sandbox-test"],
    name: "BlueMind Test Package",
    totalAmountOre: 1000,
    currency: CURRENCY,
    estimatedDelivery: "Sandbox test only",
    active: true,
    testOnly: true,
    features: [
      "Secure checkout test",
      "Payment confirmation",
      "Order tracking",
      "Email notifications",
      "Admin Dashboard integration",
    ],
  },
  {
    packageId: "custom-website",
    aliases: ["custom"],
    name: "Custom Website",
    totalAmountOre: null,
    currency: CURRENCY,
    estimatedDelivery: "Quoted after review",
    active: false,
    requestQuoteOnly: true,
    features: ["Custom scope", "Custom timeline", "Custom quote"],
  },
];

const PACKAGE_BY_ID = new Map();
for (const item of WEBSITE_PACKAGE_CATALOG) {
  PACKAGE_BY_ID.set(item.packageId, item);
  for (const alias of item.aliases || []) PACKAGE_BY_ID.set(alias, item);
}

function getLaunchOfferForPackage(packageId) {
  return WEBSITE_LAUNCH_OFFER.packages[packageId] || null;
}

function isLaunchOfferActive(at = new Date()) {
  const timestamp = at instanceof Date ? at.getTime() : new Date(at).getTime();
  const startsAt = new Date(WEBSITE_LAUNCH_OFFER.startsAt).getTime();
  const endsAt = new Date(WEBSITE_LAUNCH_OFFER.endsAt).getTime();
  return Number.isFinite(timestamp) && timestamp >= startsAt && timestamp < endsAt;
}

export function getWebsitePackagePricing(packageId, at = new Date()) {
  const offer = getLaunchOfferForPackage(packageId);
  if (!offer) return null;
  const offerActive = isLaunchOfferActive(at);
  return {
    referenceAmountOre: offer.referenceAmountOre,
    offerAmountOre: offer.offerAmountOre,
    savingsAmountOre: offer.referenceAmountOre - offer.offerAmountOre,
    effectiveAmountOre: offerActive ? offer.offerAmountOre : offer.referenceAmountOre,
    offerActive,
    campaignId: WEBSITE_LAUNCH_OFFER.campaignId,
    startsAt: WEBSITE_LAUNCH_OFFER.startsAt,
    endsAt: WEBSITE_LAUNCH_OFFER.endsAt,
  };
}

function getEffectivePackageAmountOre(item, at = new Date()) {
  return getWebsitePackagePricing(item.packageId, at)?.effectiveAmountOre ?? item.totalAmountOre;
}

export function listActiveWebsitePackages({ includeTestPackages = false, at = new Date() } = {}) {
  return WEBSITE_PACKAGE_CATALOG
    .filter(item => item.active && (includeTestPackages || !item.testOnly))
    .map(item => toPublicPackage(item, at));
}

export function getWebsitePackage(packageId) {
  if (typeof packageId !== "string") return null;
  return PACKAGE_BY_ID.get(packageId.trim()) || null;
}

export function toPublicPackage(item, at = new Date()) {
  const pricing = getWebsitePackagePricing(item.packageId, at);
  return {
    packageId: item.packageId,
    name: item.name,
    description: item.description || "",
    totalAmountOre: pricing?.effectiveAmountOre ?? item.totalAmountOre,
    referenceAmountOre: pricing?.referenceAmountOre ?? null,
    offerAmountOre: pricing?.offerAmountOre ?? null,
    offerSavingsOre: pricing?.savingsAmountOre ?? null,
    offerActive: Boolean(pricing?.offerActive),
    offerCampaignId: pricing?.campaignId || null,
    offerStartsAt: pricing?.startsAt || null,
    offerEndsAt: pricing?.endsAt || null,
    currency: item.currency,
    estimatedDelivery: item.estimatedDelivery,
    active: item.active,
    requestQuoteOnly: Boolean(item.requestQuoteOnly),
    testOnly: Boolean(item.testOnly),
    features: [...item.features],
  };
}

export function validateFixedPricePackage(packageId) {
  const item = getWebsitePackage(packageId);
  if (!item || !item.active || !Number.isInteger(item.totalAmountOre)) {
    throw new Error("Invalid fixed-price package.");
  }
  return item;
}

export function normalizePaymentOption(value) {
  if (value === PAYMENT_OPTIONS.FULL || value === "pay_full") return PAYMENT_OPTIONS.FULL;
  if (value === PAYMENT_OPTIONS.DEPOSIT_50 || value === "deposit" || value === "pay_deposit" || value === "half") return PAYMENT_OPTIONS.DEPOSIT_50;
  if (value === PAYMENT_OPTIONS.DEPOSIT_25 || value === "quarter" || value === "pay_quarter") return PAYMENT_OPTIONS.DEPOSIT_25;
  throw new Error("Invalid payment option.");
}

function calculateDepositAmountOre(totalAmountOre, numerator, denominator) {
  // Round down in ore for the amount due now, then assign every remaining ore
  // to the final balance so paid + remaining always equals the package total.
  return Math.floor((totalAmountOre * numerator) / denominator);
}

export function calculatePaymentAmounts(packageId, paymentOption, at = new Date()) {
  const item = validateFixedPricePackage(packageId);
  const option = normalizePaymentOption(paymentOption);
  if (item.testOnly && option !== PAYMENT_OPTIONS.FULL) {
    throw new Error("Test package only supports full payment.");
  }

  const totalAmountOre = getEffectivePackageAmountOre(item, at);
  const amountDueNowOre = option === PAYMENT_OPTIONS.FULL
    ? totalAmountOre
    : option === PAYMENT_OPTIONS.DEPOSIT_25
      ? calculateDepositAmountOre(totalAmountOre, 1, 4)
      : calculateDepositAmountOre(totalAmountOre, 1, 2);
  const remainingBalanceOre = totalAmountOre - amountDueNowOre;

  return {
    packageId: item.packageId,
    packageName: item.name,
    paymentOption: option,
    currency: item.currency,
    totalAmountOre,
    amountDueNowOre,
    remainingBalanceOre,
  };
}

export function createPriceSnapshot(packageId, paymentOption, at = new Date()) {
  const item = validateFixedPricePackage(packageId);
  const amounts = calculatePaymentAmounts(item.packageId, paymentOption, at);
  const pricing = getWebsitePackagePricing(item.packageId, at);
  return {
    packageId: item.packageId,
    packageName: item.name,
    packagePriceOre: amounts.totalAmountOre,
    referenceAmountOre: pricing?.referenceAmountOre ?? null,
    offerAmountOre: pricing?.offerAmountOre ?? null,
    offerActive: Boolean(pricing?.offerActive),
    offerCampaignId: pricing?.campaignId || null,
    currency: item.currency,
    estimatedDelivery: item.estimatedDelivery,
    features: [...item.features],
    paymentOption: amounts.paymentOption,
    totalAmountOre: amounts.totalAmountOre,
    amountDueNowOre: amounts.amountDueNowOre,
    remainingBalanceOre: amounts.remainingBalanceOre,
    capturedAt: new Date(),
  };
}

export function formatSek(amountOre) {
  if (!Number.isInteger(amountOre)) return "";
  const hasOre = amountOre % 100 !== 0;
  return `${new Intl.NumberFormat("sv-SE", {
    minimumFractionDigits: hasOre ? 2 : 0,
    maximumFractionDigits: hasOre ? 2 : 0,
  }).format(amountOre / 100)} SEK`;
}
