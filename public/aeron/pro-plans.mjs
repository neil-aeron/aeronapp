// Display-only catalog: no checkout, entitlement changes or storage writes.
export const PRO_PLANS = Object.freeze([
  Object.freeze({ id: 'monthly', name: 'Monthly', cents: 299, interval: 'month', recurring: true, customization: false }),
  Object.freeze({ id: 'annual', name: 'Annual', cents: 1999, interval: 'year', recurring: true, customization: true }),
  Object.freeze({ id: 'lifetime', name: 'Lifetime', cents: 2999, interval: null, recurring: false, customization: true }),
]);

export function getPlan(id) {
  return PRO_PLANS.find(plan => plan.id === id);
}

export function formatPlanPrice(plan) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(plan.cents / 100);
}