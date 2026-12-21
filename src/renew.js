/**
 * When an annual pass bought at `purchase` expires: the same calendar day
 * one year later (a year is not always 365 days).
 */
export function annualExpiry(purchase) {
  const expiry = new Date(purchase.getTime());
  expiry.setUTCFullYear(expiry.getUTCFullYear() + 1);
  return expiry;
}
