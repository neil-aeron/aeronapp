import { PRO_PLANS, getPlan, formatPlanPrice } from './pro-plans.mjs';

const dialog = document.createElement('dialog');
dialog.className = 'pro-dialog';
dialog.setAttribute('aria-labelledby', 'pro-title');
dialog.setAttribute('aria-describedby', 'pro-intro');
dialog.innerHTML = `
  <div class="pro-heading">
    <div><span class="pro-eyebrow">YOUR NEXT JOURNEY</span><h2 id="pro-title">AERON Pro</h2></div>
    <button type="button" class="pill-btn pro-close" aria-label="Close Pro plans" title="Close">×</button>
  </div>
  <p class="pro-intro" id="pro-intro">Choose the plan that fits your travels. All prices are in US dollars.</p>
  <fieldset class="pro-options">
    <legend>Choose your plan</legend>
    ${PRO_PLANS.map(plan => `<label class="pro-option">
      <input type="radio" name="pro-plan" value="${plan.id}" ${plan.id === 'annual' ? 'checked' : ''}>
      <span><span class="pro-plan-name">${plan.name}</span><span class="pro-plan-hint ${plan.id === 'annual' ? 'pro-best' : ''}">${plan.id === 'annual' ? 'Best value · Save vs monthly' : plan.recurring ? 'Flexible monthly billing' : 'One payment, lifetime access'}</span></span>
      <span class="pro-price mono">${formatPlanPrice(plan)}<small>${plan.interval ? `per ${plan.interval}` : 'one-time'}</small></span>
    </label>`).join('')}
  </fieldset>
  <section class="pro-details" aria-live="polite"><h3 id="pro-features-title"></h3><ul class="pro-features" id="pro-features"></ul><p class="pro-billing" id="pro-billing"></p></section>
  <p class="pro-preview-note">Plan preview only. Payments are not enabled, and choosing a plan does not charge you or unlock features.</p>
  <button type="button" class="pill-btn pro-done">Done</button>
`;
document.body.append(dialog);

function updateDetails(id) {
  const plan = getPlan(id);
  if (!plan) return;
  const features = [
    'Multi-device sync for your flights and settings',
    'Destination weather and travel information',
  ];
  if (plan.customization) features.push('Custom app colors and your own photo backgrounds');
  if (!plan.recurring) features.push('Lifetime Pro access with no recurring payments');
  const title = dialog.querySelector('#pro-features-title');
  const list = dialog.querySelector('#pro-features');
  const billing = dialog.querySelector('#pro-billing');
  if (title) title.textContent = `${plan.name} plan includes`;
  if (list) list.innerHTML = features.map(feature => `<li><span class="pro-check" aria-hidden="true">✓</span><span>${feature}</span></li>`).join('');
  if (billing) billing.textContent = plan.recurring
    ? `${formatPlanPrice(plan)} billed ${plan.id === 'annual' ? 'annually' : 'monthly'}. Cancel anytime; keep access until the end of your paid period.`
    : `${formatPlanPrice(plan)} paid once. No renewal charges.`;
}
updateDetails('annual');
dialog.addEventListener('change', event => {
  if (event.target instanceof HTMLInputElement && event.target.name === 'pro-plan') updateDetails(event.target.value);
});
dialog.querySelector('.pro-close')?.addEventListener('click', () => dialog.close());
dialog.querySelector('.pro-done')?.addEventListener('click', () => dialog.close());
document.getElementById('open-pro-plans')?.addEventListener('click', () => dialog.showModal());

// First-time visitors can review prices without entering the existing trial.
const authCard = document.querySelector('.auth-card');
if (authCard) {
  const entry = document.createElement('button');
  entry.type = 'button';
  entry.className = 'pill-btn pro-entry pro-onboarding-entry';
  entry.textContent = 'View Pro plans';
  entry.addEventListener('click', () => dialog.showModal());
  authCard.append(entry);
}