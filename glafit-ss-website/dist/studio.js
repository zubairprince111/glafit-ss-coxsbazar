// The original GLB remains intact. Camera movement never separates its parts.
const viewer = document.querySelector('#ss-model');
const studio = document.querySelector('#bike-studio');
const state = document.querySelector('#studio-state');
const loading = document.querySelector('#studio-loading');
const failure = document.querySelector('#studio-failure');
const expand = document.querySelector('#expand-studio');
const viewButtons = [...document.querySelectorAll('[data-bike-view]')];
let ready = false;
let lastFocus;
const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBn = value => String(value).replace(/\d/g, d => BN_DIGITS[d]);

function selectView(button) {
  viewButtons.forEach(item => {
    const selected = item === button;
    item.classList.toggle('selected', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
}
function setView(button) {
  if (!ready) return;
  viewer.cameraTarget = 'auto auto auto';
  viewer.fieldOfView = '30deg';
  viewer.cameraOrbit = button.dataset.bikeView;
  selectView(button);
  state.textContent = `${button.textContent} ভিউ`;
}
function setExpanded(expanded) {
  studio.classList.toggle('is-expanded', expanded);
  document.body.classList.toggle('studio-lock', expanded);
  expand.setAttribute('aria-pressed', String(expanded));
  expand.setAttribute('aria-label', expanded ? 'বড় থ্রিডি ভিউয়ার বন্ধ করুন' : 'থ্রিডি ভিউয়ার বড় করুন');
  expand.querySelector('span').textContent = expanded ? 'বন্ধ করুন' : 'বড় করুন';
  viewer.touchAction = expanded ? 'none' : 'pan-y';
  if (expanded) { lastFocus = document.activeElement; expand.focus(); }
  else lastFocus?.focus();
}
function showFailure() {
  ready = false;
  loading.hidden = true;
  failure.hidden = false;
  state.textContent = 'থ্রিডি পাওয়া যাচ্ছে না';
  studio.classList.remove('model-ready');
  studio.querySelectorAll('.studio-toolbar button').forEach(button => { button.disabled = true; });
}
viewer.addEventListener('progress', event => {
  const percent = Math.round(event.detail.totalProgress * 100);
  document.querySelector('#studio-progress-fill').style.width = `${percent}%`;
  document.querySelector('#studio-progress-text').textContent = `${toBn(percent)}%`;
});
viewer.addEventListener('load', () => {
  ready = true;
  loading.hidden = true;
  failure.hidden = true;
  studio.classList.add('model-ready');
  studio.querySelectorAll('.studio-toolbar button').forEach(button => { button.disabled = false; });
  state.textContent = 'ওভারভিউ ভিউ';
});
viewer.addEventListener('error', showFailure);
viewer.addEventListener('camera-change', event => {
  if (event.detail.source !== 'user-interaction') return;
  selectView(null);
  state.textContent = 'মুক্তভাবে দেখছেন';
});
viewButtons.forEach(button => button.addEventListener('click', () => setView(button)));
document.querySelector('#reset-studio').addEventListener('click', () => setView(viewButtons[0]));
document.querySelector('#zoom-in').addEventListener('click', () => { if (ready) viewer.zoom(1); });
document.querySelector('#zoom-out').addEventListener('click', () => { if (ready) viewer.zoom(-1); });
expand.addEventListener('click', () => setExpanded(!studio.classList.contains('is-expanded')));
document.addEventListener('keydown', event => {
  if (!studio.classList.contains('is-expanded')) return;
  if (event.key === 'Escape') { event.preventDefault(); setExpanded(false); }
  if (event.key === 'Tab') {
    const focusable = [...studio.querySelectorAll('button:not(:disabled),model-viewer')];
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});
studio.querySelectorAll('.studio-toolbar button').forEach(button => { button.disabled = true; });

async function startStudio() {
  try {
    // Set the local Draco decoder before the custom element is registered.
    self.ModelViewerElement = { dracoDecoderLocation: new URL('vendor/draco/', import.meta.url).href };
    await import('./vendor/model-viewer.min.js');
    await customElements.whenDefined('model-viewer');
    if (viewer.loaded) {
      ready = true;
      loading.hidden = true;
      studio.classList.add('model-ready');
      studio.querySelectorAll('.studio-toolbar button').forEach(button => { button.disabled = false; });
      state.textContent = 'ওভারভিউ ভিউ';
    }
  } catch { showFailure(); }
}
document.querySelector('#retry-studio').addEventListener('click', async () => {
  failure.hidden = true;
  loading.hidden = false;
  state.textContent = 'মডেল লোড হচ্ছে';
  if (!customElements.get('model-viewer')) { await startStudio(); return; }
  const source = viewer.getAttribute('src');
  viewer.removeAttribute('src');
  requestAnimationFrame(() => viewer.setAttribute('src', source));
});
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); startStudio(); }
  }, { rootMargin: '600px' });
  observer.observe(studio);
} else startStudio();
