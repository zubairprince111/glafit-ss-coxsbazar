'use strict';
const page = document.body.dataset.page;
const current = name => page === name ? ' aria-current="page"' : '';

document.querySelector('#header').innerHTML = `<div class="header-inner"><div class="nav-left"><a class="wordmark" href="index.html" aria-label="glafit Bangladesh home"><img class="brand-logo" src="assets/glafit-logo-black.png?v=3" alt="glafit Bangladesh" width="133" height="34"></a></div><div class="nav-right"><nav class="nav-secondary" aria-label="Site navigation"><a href="index.html#discover"${current('home')}>The SS</a><a href="hotels.html"${current('hotels')}>For hotels</a></nav><span class="nav-location" aria-label="Cox’s Bazar, Bangladesh"><span>Cox’s Bazar</span><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.2"/></svg></span></div></div>`;

document.querySelector('#footer').innerHTML = `<div class="footer-inner"><a class="footer-hero-brand" href="index.html" aria-label="glafit Bangladesh home"><video id="footer-logo-video" class="footer-logo-video" src="assets/footer-logo.mp4" autoplay muted loop playsinline preload="metadata" aria-label="glafit Bangladesh animated logo"></video></a><div class="footer-bottom"><p>© ${new Date().getFullYear()} glafit Bangladesh · Cox’s Bazar</p><p><a href="mailto:info@glafit.com.bd">info@glafit.com.bd</a></p></div></div>`;

/* Smooth animated ocean wave transitions */
document.querySelectorAll('[data-tide]').forEach(node => {
  node.innerHTML = `<svg viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true"><path class="tide-fill-back" d="M0 36c160-26 320-26 480 0s320 26 480 0 320-26 480 0v36H0Z"/><path class="tide-fill-front" d="M0 44c180 22 360 22 540 0s360-22 540 0 240 16 360 4v24H0Z"/><path class="tide-crest" d="M0 44c180 22 360 22 540 0s360-22 540 0 240 16 360 4" fill="none"/></svg>`;
});

const specs = [
  ['Powertrain'],['Motor','Musashi E-Axial motor'],['Nominal / peak output','2.0 kW / 4.2 kW'],['Maximum speed','70 km/h standard SS, 80 km/h EX version'],['Catalogue range','60 km per charge'],['Battery chemistry','LFP'],['Battery rating','51.2 V / 40 Ah / 2 kWh stated'],['Charging time','4 hours normal / 2 hours fast'],
  ['Chassis & equipment'],['Frame','Heavy-duty steel exoskeleton'],['Front brake','220 mm ventilated disc, dual-piston caliper'],['Rear brake','130 mm drum brake'],['Tyres','14-inch tubeless, 90/90 R14'],['Headlamp','12 V LED projector with DRL'],['Display','Digital LED display'],
  ['Dimensions'],['Overall size','2000 × 740 × 1250 mm'],['Wheelbase','1360 mm'],['Ground clearance','160 mm'],['Seat height','815 mm'],['Kerb weight','106 kg'],['Maximum payload','200 kg']
];
document.querySelector('#dialogs').innerHTML = `<dialog id="specs-dialog" class="modal" aria-labelledby="specs-title"><div class="modal-inner"><button class="close-modal" aria-label="Close specifications">×</button><h2 id="specs-title">Specifications</h2><table class="spec-grid"><caption class="sr-only">glafit SS specifications</caption><tbody>${specs.map(row => row.length === 1 ? `<tr class="spec-category"><th colspan="2">${row[0]}</th></tr>` : `<tr><th scope="row">${row[0]}</th><td>${row[1]}</td></tr>`).join('')}</tbody></table><p class="fine-print">Source: glafit SS catalogue. Actual range depends on rider load, speed, and road conditions.</p><a class="inline-link" href="assets/glafit-ss-catalogue.pdf" target="_blank" rel="noopener">Download catalogue PDF →</a></div></dialog><dialog id="enquiry-dialog" class="modal" aria-labelledby="enquiry-title"><div class="modal-inner"><button class="close-modal" aria-label="Close partnership enquiry">×</button><h2 id="enquiry-title">Partner with glafit</h2><p class="enquiry-intro">Share a few details about your Cox’s Bazar property and we’ll draft an email to glafit Bangladesh.</p><form class="enquiry-form" id="enquiry-form"><label class="form-field">Your name<input name="name" autocomplete="name" required maxlength="100" placeholder="Full name"></label><label class="form-field">Work email<input name="email" autocomplete="email" type="email" required maxlength="150" placeholder="you@yourhotel.com"></label><label class="form-field">Hotel or property<input name="hotel" autocomplete="organization" required maxlength="150" placeholder="Property name"></label><label class="form-field">Phone (optional)<input name="phone" autocomplete="tel" type="tel" maxlength="40" placeholder="+880"></label><label class="form-field full">Notes<textarea name="message" rows="3" maxlength="1500" placeholder="Room packages, lobby rentals, or charging station…"></textarea></label><button class="btn btn-dark" type="submit">Create email enquiry</button><p id="enquiry-status" class="enquiry-status" role="status"></p></form></div></dialog>`;

const header = document.querySelector('#header');
let ticking = false;
function updateHeader() {
  header.classList.toggle('header-scrolled', scrollY > 80);
  ticking = false;
}
addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateHeader); ticking = true; } }, { passive: true });
updateHeader();

let dialogTrigger;
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => {
  dialogTrigger = button;
  document.querySelector(`#${button.dataset.open}-dialog`).showModal();
  document.body.classList.add('dialog-open');
}));
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-modal').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); dialogTrigger?.focus(); });
});
document.querySelector('#enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const body = `Hello glafit Bangladesh,\n\nI would like to discuss the Cox’s Bazar hotel partnership.\n\nName: ${data.get('name')}\nHotel: ${data.get('hotel')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\n${data.get('message') || 'Please contact me to discuss bike rentals and charging at our property.'}\n\nThank you.`;
  const subject = `glafit SS hotel partnership enquiry — ${data.get('hotel')}`;
  location.href = `mailto:info@glafit.com.bd?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.querySelector('#enquiry-status').textContent = 'Email draft opened. You can also write directly to info@glafit.com.bd.';
});

/* Clean Ather-style interactive feature switcher on homepage */
const featureTabs = document.querySelectorAll('[data-feature-tab]');
if (featureTabs.length) {
  const features = {
    motor: {
      title: 'Musashi E-Axial Motor',
      desc: 'Whisper-quiet Japanese electric drive built directly into the rear hub.',
      stat1: '4.2 kW', label1: 'Peak power',
      stat2: '70 km/h', label2: 'Top speed'
    },
    battery: {
      title: 'Dual LFP Batteries',
      desc: 'Every ৳750 rental includes 1 initial battery + 1 backup battery — up to 140 km before your first extra swap.',
      stat1: '140 km', label1: '2 batteries included',
      stat2: '2–4 hrs', label2: 'Fast / standard charge'
    }
  };
  const fVideos = document.querySelectorAll('[data-feature-media]');
  const fSection = document.querySelector('#features');
  const fTitle = document.querySelector('#feature-title');
  const fDesc = document.querySelector('#feature-desc');
  const fS1 = document.querySelector('#feature-stat-1');
  const fL1 = document.querySelector('#feature-label-1');
  const fS2 = document.querySelector('#feature-stat-2');
  const fL2 = document.querySelector('#feature-label-2');
  let activeFeatureKey = 'motor';
  let featuresInView = true;

  function syncFeatureVideos(resetTime = false) {
    fVideos.forEach(video => {
      const isMatch = video.dataset.featureMedia === activeFeatureKey;
      video.classList.toggle('is-active', isMatch);
      if (isMatch && featuresInView) {
        if (resetTime) video.currentTime = 0;
        if (video.paused) video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
    });
  }

  featureTabs.forEach(tab => tab.addEventListener('click', () => {
    const key = tab.dataset.featureTab;
    const data = features[key];
    if (!data) return;
    activeFeatureKey = key;
    featureTabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    fTitle.textContent = data.title;
    fDesc.textContent = data.desc;
    fS1.textContent = data.stat1;
    fL1.textContent = data.label1;
    fS2.textContent = data.stat2;
    fL2.textContent = data.label2;
    syncFeatureVideos(true);
  }));

  if (fSection && 'IntersectionObserver' in window) {
    const vidObs = new IntersectionObserver(entries => {
      featuresInView = entries.some(e => e.isIntersecting);
      syncFeatureVideos(false);
    }, { rootMargin: '120px 0px' });
    vidObs.observe(fSection);
  }
}

/* Pause hotel hero & footer videos when scrolled out of view */
['#hotel-hero-video', '#footer-logo-video'].forEach(sel => {
  const vid = document.querySelector(sel);
  if (vid && 'IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      const visible = entries.some(e => e.isIntersecting);
      if (visible) { if (vid.paused) vid.play().catch(() => {}); }
      else if (!vid.paused) { vid.pause(); }
    }, { rootMargin: '140px 0px' });
    obs.observe(vid);
  }
});

/* Interactive app phone cutout switcher */
const appTabs = document.querySelectorAll('[data-app-tab]');
if (appTabs.length) {
  const screens = document.querySelectorAll('[data-app-screen]');
  appTabs.forEach(tab => tab.addEventListener('click', () => {
    const key = tab.dataset.appTab;
    appTabs.forEach(t => {
      const active = t === tab;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    screens.forEach(s => s.classList.toggle('active', s.dataset.appScreen === key));
  }));
}

if (page === 'hotels') {
  const currency = value => `৳${Math.round(value).toLocaleString('en-BD')}`;
  const fleet = document.querySelector('#fleet'), utilisation = document.querySelector('#utilisation'), rate = document.querySelector('#guest-rate'), charging = document.querySelector('#charging-revenue');
  function calculate() {
    const fleetSize = Number(fleet.value), use = Number(utilisation.value), dailyRate = Number(rate.value);
    const chargeRevenue = Math.max(0, Math.min(1000000, Number(charging.value) || 0));
    const bikeDays = fleetSize * 30 * use / 100;
    const rentalMargin = bikeDays * (dailyRate - 490);
    const chargingShare = chargeRevenue / 2;
    document.querySelector('#fleet-value').textContent = fleetSize;
    document.querySelector('#utilisation-value').textContent = `${use}%`;
    document.querySelector('#guest-rate-value').textContent = currency(dailyRate);
    document.querySelector('#days-result').textContent = bikeDays.toLocaleString('en-BD', { maximumFractionDigits: 1 });
    document.querySelector('#rental-result').textContent = currency(rentalMargin);
    document.querySelector('#charging-result').textContent = currency(chargingShare);
    document.querySelector('#total-result').textContent = currency(rentalMargin + chargingShare);
    [fleet, utilisation, rate].forEach(input => input.style.setProperty('--range', `${(input.value - input.min) / (input.max - input.min) * 100}%`));
  }
  [fleet, utilisation, rate, charging].forEach(input => input.addEventListener('input', calculate));
  charging.addEventListener('change', () => { charging.value = Math.max(0, Math.min(1000000, Number(charging.value) || 0)); calculate(); });
  calculate();
}

if ('IntersectionObserver' in window) {
  document.body.classList.add('js-ready');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
