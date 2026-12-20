// Halfpine product configuration: reviewed source, not a build-time GitHub variable.
//
// Plan HALFPINE-PRODUCT-BUILD-PLAN-2026-12-18 §2.3 and ADDENDUM-1 (Marcus): the buy link is a
// reviewed config file because the payment-link slug is not secret, and a file gives the link a
// review and a history that a repository variable does not.
//
// The link is INACTIVE until the activation step (Niko's launch go). Nothing on the site uses this
// file until the /shop/halfpine/ product page replaces the coming-soon page, and that merge is the
// publication. Change the slug, price or version only together with the matching platform change
// (PaymentLink, Price, DELIVERY_CONFIG_HALFPINE).

/** Released workbook version, the one DELIVERY_CONFIG_HALFPINE names. */
export const HALFPINE_VERSION = '1.0.0';

/** Price in US dollars (Niko, M-1 approval). */
export const HALFPINE_PRICE_USD = 9;

/** The Terra Pay X payment-link slug created 2026-12-17 (inactive until activation). */
export const HALFPINE_PAYMENT_SLUG = 'pay_1C0MHqFXOd';

/** The checkout URL the buy button opens. Same shape as the Starter Kit's link. */
export const HALFPINE_PAYMENT_URL = `https://pay.terrapayx.com/pay/${HALFPINE_PAYMENT_SLUG}`;
