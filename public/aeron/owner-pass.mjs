// Owner Lifetime Pass: tap the AERON logo 3 times, enter Neil's private code.
// Only a SHA-256 hash of the code is stored here, never the code itself.
export const OWNER_CODE_HASH = '2d7b91df2b7c67d057a61640b96eec024687c8cc3d91303ab6c7ae0de7eeb9eb';
export const OWNER_KEY = 'aeron_owner_pass_v1';

export function normalizeCode(code) {
  return String(code || '').trim().toUpperCase().replace(/\s+/g, '');
}

export async function hashCode(code) {
  const bytes = new TextEncoder().encode(normalizeCode(code));
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export async function isOwnerCode(code) {
  return (await hashCode(code)) === OWNER_CODE_HASH;
}

export function hasOwnerPass(storage) {
  try { return JSON.parse(storage.getItem(OWNER_KEY) || 'null')?.plan === 'lifetime'; } catch { return false; }
}

function setup() {
  const dialog = document.createElement('dialog');
  dialog.className = 'pro-dialog';
  dialog.setAttribute('aria-labelledby', 'owner-title');
  dialog.innerHTML = `
    <div class="pro-heading">
      <div><span class="pro-eyebrow">OWNER ACCESS</span><h2 id="owner-title">Owner Lifetime Pass</h2></div>
      <button type="button" class="pill-btn pro-close owner-close" aria-label="Close owner pass" title="Close">×</button>
    </div>
    <form class="owner-form">
      <div class="field"><label for="owner-code">Secret owner code</label>
      <input type="password" id="owner-code" autocomplete="off" autocapitalize="characters" placeholder="AERON-XXXX-XXXX"></div>
      <p class="pro-billing owner-msg" aria-live="polite"></p>
      <button type="submit" class="btn-main">Unlock Lifetime Pass</button>
    </form>`;
  document.body.append(dialog);
  const msg = dialog.querySelector('.owner-msg');
  const input = dialog.querySelector('#owner-code');
  dialog.querySelector('.owner-close').addEventListener('click', () => dialog.close());
  dialog.querySelector('form').addEventListener('submit', async e => {
    e.preventDefault();
    if (!(await isOwnerCode(input.value))) { msg.textContent = '❌ Wrong code. Try again.'; return; }
    localStorage.setItem(OWNER_KEY, JSON.stringify({ plan: 'lifetime', owner: true, since: Date.now() }));
    const profile = JSON.parse(localStorage.getItem('aeron_user_v10') || 'null') || { username: 'Owner', phone: '' };
    localStorage.setItem('aeron_user_v10', JSON.stringify({ ...profile, verified: true }));
    msg.textContent = '👑 Lifetime Pass unlocked!';
    setTimeout(() => location.reload(), 700);
  });

  let taps = 0, timer;
  document.querySelectorAll('.brand-logo').forEach(logo => logo.addEventListener('click', () => {
    taps += 1; clearTimeout(timer); timer = setTimeout(() => { taps = 0; }, 1500);
    if (taps >= 3) { taps = 0; msg.textContent = ''; input.value = ''; dialog.showModal(); }
  }));

  if (hasOwnerPass(localStorage)) {
    const badge = document.createElement('span');
    badge.className = 'pill-btn owner-badge';
    badge.textContent = '👑 Owner • Lifetime Pass';
    document.querySelector('.pro-entry-actions')?.prepend(badge);
  }
}

if (typeof document !== 'undefined') setup();
