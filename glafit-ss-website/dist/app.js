'use strict';
const page = document.body.dataset.page;
const isBn = page === 'hotels';
const current = name => page === name ? ' aria-current="page"' : '';
const toBnDigits = val => String(val).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);

document.querySelector('#header').innerHTML = `<div class="header-inner"><div class="nav-left"><a class="wordmark" href="index.html" aria-label="B&amp;K home"><span class="brand-wordmark">B<span class="brand-amp">&amp;</span>K</span></a></div><div class="nav-right"><nav class="nav-secondary" aria-label="Site navigation"><a href="index.html#discover"${current('home')}>The SS</a><a href="hotels.html"${current('hotels')}>Partnership</a></nav><span class="nav-location" aria-label="Cox’s Bazar, Bangladesh"><span>Cox’s Bazar</span><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 1 1 13 0c0 5.4-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.2"/></svg></span></div></div>`;

const footerCopy = isBn
  ? `<p>© ${toBnDigits(new Date().getFullYear())} B&amp;K · কক্সবাজার</p>`
  : `<p>© ${new Date().getFullYear()} B&amp;K · Cox’s Bazar</p>`;

document.querySelector('#footer').innerHTML = `
  <div class="footer-coxs-scene">
    <div class="footer-scene-canvas">
      <img class="footer-bg-img" src="assets/footer-coxsbazar-bg.jpg?v=1" alt="" width="1344" height="756" loading="lazy" aria-hidden="true">
      <div class="footer-sky-fade" aria-hidden="true"></div>
      <div class="footer-sun-glow" aria-hidden="true"></div>
      <div class="footer-birds" aria-hidden="true">
        <svg class="footer-bird bird-1" viewBox="0 0 42 18" width="42" height="18"><path d="M2 12 Q11 2 21 10 Q31 2 40 12" fill="none" stroke="rgba(255,236,204,.72)" stroke-width="2.2" stroke-linecap="round"/></svg>
        <svg class="footer-bird bird-2" viewBox="0 0 34 15" width="34" height="15"><path d="M2 10 Q9 2 17 8 Q25 2 32 10" fill="none" stroke="rgba(255,236,204,.58)" stroke-width="2" stroke-linecap="round"/></svg>
        <svg class="footer-bird bird-3" viewBox="0 0 28 13" width="28" height="13"><path d="M2 9 Q8 2 14 7 Q20 2 26 9" fill="none" stroke="rgba(255,236,204,.5)" stroke-width="1.8" stroke-linecap="round"/></svg>
      </div>
      <div class="footer-sea-waves" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0 34 Q180 18 360 34 T720 34 T1080 34 T1440 34 V80 H0 Z" fill="rgba(56,189,248,.12)"/><path d="M0 48 Q240 32 480 48 T960 48 T1440 48 V80 H0 Z" fill="rgba(255,209,122,.10)"/></svg>
      </div>
      <div class="footer-sampan-track" aria-hidden="true">
        <img class="footer-sampan" src="assets/footer-sampan.png?v=1" alt="" width="483" height="253" loading="lazy">
      </div>
      <div class="footer-rider-track" aria-hidden="true">
        <div class="footer-rider-bob">
          <img class="footer-rider" src="assets/footer-rider.png?v=1" alt="" width="334" height="352" loading="lazy">
        </div>
      </div>
    </div>
  </div>
  <div class="footer-bar">
    <div class="footer-bottom">${footerCopy}<p><a href="mailto:info@glafit.com.bd">info@glafit.com.bd</a></p></div>
  </div>`;

/* Smooth animated ocean wave transitions */
document.querySelectorAll('[data-tide]').forEach(node => {
  node.innerHTML = `<svg viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true"><path class="tide-fill-back" d="M0 36c160-26 320-26 480 0s320 26 480 0 320-26 480 0v36H0Z"/><path class="tide-fill-front" d="M0 44c180 22 360 22 540 0s360-22 540 0 240 16 360 4v24H0Z"/><path class="tide-crest" d="M0 44c180 22 360 22 540 0s360-22 540 0 240 16 360 4" fill="none"/></svg>`;
});

const specs = [
  ['Powertrain'],['Motor','Musashi E-Axial motor'],['Nominal / peak output','2.0 kW / 4.2 kW'],['Maximum speed','70 km/h standard SS, 80 km/h EX version'],['Catalogue range','60 km per charge'],['Battery chemistry','LFP'],['Battery rating','51.2 V / 40 Ah / 2 kWh stated'],['Charging time','4 hours normal / 2 hours fast'],
  ['Chassis & equipment'],['Frame','Heavy-duty steel exoskeleton'],['Front brake','220 mm ventilated disc, dual-piston caliper'],['Rear brake','130 mm drum brake'],['Tyres','14-inch tubeless, 90/90 R14'],['Headlamp','12 V LED projector with DRL'],['Display','Digital LED display'],
  ['Dimensions'],['Overall size','2000 × 740 × 1250 mm'],['Wheelbase','1360 mm'],['Ground clearance','160 mm'],['Seat height','815 mm'],['Kerb weight','106 kg'],['Maximum payload','200 kg']
];
const enquiryDialogHtml = isBn
  ? `<dialog id="enquiry-dialog" class="modal" aria-labelledby="enquiry-title"><div class="modal-inner"><button class="close-modal" aria-label="ফর্ম বন্ধ করুন">×</button><h2 id="enquiry-title">B&amp;K-এর সাথে পার্টনারশিপ করুন</h2><p class="enquiry-intro">কক্সবাজারে আপনার হোটেলের কয়েকটি তথ্য দিন, আমরা B&amp;K-এর জন্য একটি ইমেইল ড্রাফট তৈরি করে দেব।</p><form class="enquiry-form" id="enquiry-form"><label class="form-field">আপনার নাম<input name="name" autocomplete="name" required maxlength="100" placeholder="পূর্ণ নাম"></label><label class="form-field">অফিসিয়াল ইমেইল<input name="email" autocomplete="email" type="email" required maxlength="150" placeholder="you@yourhotel.com"></label><label class="form-field">হোটেল বা প্রপার্টির নাম<input name="hotel" autocomplete="organization" required maxlength="150" placeholder="হোটেলের নাম"></label><label class="form-field">ফোন নম্বর (ঐচ্ছিক)<input name="phone" autocomplete="tel" type="tel" maxlength="40" placeholder="+880"></label><label class="form-field full">অতিরিক্ত তথ্য<textarea name="message" rows="3" maxlength="1500" placeholder="বাইকের সংখ্যা, রুম প্যাকেজ বা চার্জিং স্টেশন…"></textarea></label><button class="btn btn-dark" type="submit">ইমেইল পাঠান</button><p id="enquiry-status" class="enquiry-status" role="status"></p></form></div></dialog>`
  : `<dialog id="enquiry-dialog" class="modal" aria-labelledby="enquiry-title"><div class="modal-inner"><button class="close-modal" aria-label="Close partnership enquiry">×</button><h2 id="enquiry-title">Partner with B&amp;K</h2><p class="enquiry-intro">Share a few details about your Cox’s Bazar property and we’ll draft an email to B&amp;K.</p><form class="enquiry-form" id="enquiry-form"><label class="form-field">Your name<input name="name" autocomplete="name" required maxlength="100" placeholder="Full name"></label><label class="form-field">Work email<input name="email" autocomplete="email" type="email" required maxlength="150" placeholder="you@yourhotel.com"></label><label class="form-field">Hotel or property<input name="hotel" autocomplete="organization" required maxlength="150" placeholder="Property name"></label><label class="form-field">Phone (optional)<input name="phone" autocomplete="tel" type="tel" maxlength="40" placeholder="+880"></label><label class="form-field full">Notes<textarea name="message" rows="3" maxlength="1500" placeholder="Room packages, lobby rentals, or charging station…"></textarea></label><button class="btn btn-dark" type="submit">Create email enquiry</button><p id="enquiry-status" class="enquiry-status" role="status"></p></form></div></dialog>`;
document.querySelector('#dialogs').innerHTML = `<dialog id="specs-dialog" class="modal" aria-labelledby="specs-title"><div class="modal-inner"><button class="close-modal" aria-label="Close specifications">×</button><h2 id="specs-title">Specifications</h2><table class="spec-grid"><caption class="sr-only">glafit SS specifications</caption><tbody>${specs.map(row => row.length === 1 ? `<tr class="spec-category"><th colspan="2">${row[0]}</th></tr>` : `<tr><th scope="row">${row[0]}</th><td>${row[1]}</td></tr>`).join('')}</tbody></table><p class="fine-print">Source: glafit SS catalogue. Actual range depends on rider load, speed, and road conditions.</p><a class="inline-link" href="assets/glafit-ss-catalogue.pdf" target="_blank" rel="noopener">Download catalogue PDF →</a></div></dialog>${enquiryDialogHtml}`;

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
  const dlg = document.querySelector(`#${button.dataset.open}-dialog`);
  if (button.dataset.trialEnquiry === 'true') {
    const msgField = dlg?.querySelector('textarea[name="message"]');
    if (msgField && !msgField.value.trim()) {
      msgField.value = 'আমরা আমাদের হোটেলে ৭ দিনের বিজনেস ট্রায়াল নিয়ে আলোচনা করতে আগ্রহী।';
    }
  }
  dlg.showModal();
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
  const body = `Hello B&K,\n\nI would like to discuss the Cox’s Bazar hotel partnership.\n\nName: ${data.get('name')}\nHotel: ${data.get('hotel')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\n\n${data.get('message') || 'Please contact me to discuss glafit SS bike rentals and charging at our property.'}\n\nThank you.`;
  const subject = `B&K hotel partnership enquiry (glafit SS) — ${data.get('hotel')}`;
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
      title: 'Removable LFP Battery',
      desc: 'Bike body rented separately — guests swap or charge batteries on demand via the glafit SS app at ৳120 per full charge (up to 70 km).',
      stat1: '70 km', label1: 'Per full charge',
      stat2: '৳120', label2: 'Full charge · 2–4 hrs'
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

/* Interactive Marine Drive 5-station Leaflet map & card selector */
const stationCards = document.querySelectorAll('[data-station-card]');
const mapEl = document.querySelector('#marine-drive-map');
if (stationCards.length && mapEl) {
  const STATIONS = [
    {
      num: '1',
      coords: [21.4126, 91.9845],
      shortName: 'Kolatoli Beach Hub',
      km: '0 km',
      badge: 'Station 01 · 0 km · Placeholder',
      title: 'Kolatoli Beach Hub — North Marine Drive',
      desc: 'Planned flagship partner-hotel swap & charging bay at the start of Marine Drive. Exact GPS pin, bay count, and opening hours will be published here once live.',
      bays: '6–8 bays'
    },
    {
      num: '2',
      coords: [21.3536, 92.0226],
      shortName: 'Himchari Viewpoint',
      km: '12 km',
      badge: 'Station 02 · 12 km · Placeholder',
      title: 'Himchari Viewpoint — Hillside Coastal Stop',
      desc: 'Planned quick-swap & refreshment stop near Himchari National Park along Marine Drive. Exact site address and partner details are placeholders for now.',
      bays: '4–6 bays'
    },
    {
      num: '3',
      coords: [21.2248, 92.0493],
      shortName: 'Inani Coral Beach',
      km: '28 km',
      badge: 'Station 03 · 28 km · Placeholder',
      title: 'Inani Coral Beach — Mid Marine Drive',
      desc: 'Planned resort forecourt battery swap & fast-charging station serving Inani beach guests and coastal riders. Exact location details coming soon.',
      bays: '6–8 bays'
    },
    {
      num: '4',
      coords: [21.0846, 92.1387],
      shortName: 'Patuartek / Shamlapur',
      km: '52 km',
      badge: 'Station 04 · 52 km · Placeholder',
      title: 'Patuartek / Shamlapur — South Midway',
      desc: 'Planned southern corridor top-up station bridging Inani and Teknaf so riders never worry about range on full Marine Drive loops.',
      bays: '4 bays'
    },
    {
      num: '5',
      coords: [20.8618, 92.2738],
      shortName: 'Teknaf Marine Drive End',
      km: '80 km',
      badge: 'Station 05 · 80 km · Placeholder',
      title: 'Teknaf Marine Drive End — Southern Terminus',
      desc: 'Planned turnaround swap & fast-charging hub at the southern end of Marine Drive for full 160 km round-trip coastal adventures.',
      bays: '4–6 bays'
    }
  ];

  // Coastal Marine Drive waypoints for smooth polyline following the Cox's Bazar–Teknaf shoreline
  const MARINE_DRIVE_ROUTE = [
    [21.4126, 91.9845],
    [21.3840, 92.0040],
    [21.3536, 92.0226],
    [21.2920, 92.0425],
    [21.2248, 92.0493],
    [21.1580, 92.0920],
    [21.0846, 92.1387],
    [20.9750, 92.2080],
    [20.8618, 92.2738]
  ];

  const spotBadge = document.querySelector('#spot-badge');
  const spotTitle = document.querySelector('#spot-title');
  const spotDesc = document.querySelector('#spot-desc');
  const spotBays = document.querySelector('#spot-bays');
  const fitBtn = document.querySelector('#map-fit-all');

  let leafletMap = null;
  let markers = [];
  let routeBounds = null;

  function makeIcon(num, isActive) {
    return L.divIcon({
      className: 'station-marker-wrap',
      html: `<div class="station-marker${isActive ? ' is-active' : ''}">${num}</div>`,
      iconSize: [34, 34],
      iconAnchor: [17, 17],
      popupAnchor: [0, -18]
    });
  }

  function selectStation(idx, focusMap = true) {
    const data = STATIONS[idx];
    if (!data) return;
    stationCards.forEach(card => {
      const active = Number(card.dataset.stationCard) === idx;
      card.classList.toggle('active', active);
      card.setAttribute('aria-selected', String(active));
    });
    if (spotBadge) spotBadge.textContent = data.badge;
    if (spotTitle) spotTitle.textContent = data.title;
    if (spotDesc) spotDesc.textContent = data.desc;
    if (spotBays) spotBays.textContent = data.bays;

    if (leafletMap && markers.length) {
      markers.forEach((m, i) => m.setIcon(makeIcon(STATIONS[i].num, i === idx)));
      if (focusMap) {
        leafletMap.flyTo(data.coords, 12, { duration: 0.7 });
        markers[idx].openPopup();
      }
    }
  }

  if (typeof L !== 'undefined') {
    leafletMap = L.map(mapEl, {
      scrollWheelZoom: false,
      zoomControl: true
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(leafletMap);

    const routeLine = L.polyline(MARINE_DRIVE_ROUTE, {
      color: '#0088e8',
      weight: 4,
      opacity: 0.85,
      dashArray: '8 8'
    }).addTo(leafletMap);

    routeBounds = routeLine.getBounds();
    leafletMap.fitBounds(routeBounds, { padding: [36, 48] });

    markers = STATIONS.map((s, idx) => {
      const marker = L.marker(s.coords, { icon: makeIcon(s.num, idx === 0), title: s.shortName }).addTo(leafletMap);
      marker.bindPopup(
        `<span class="map-popup-kicker">${s.badge}</span><strong class="map-popup-title">${s.shortName}</strong><span class="map-popup-meta">${s.bays} · ৳120 full LFP charge (70 km)</span>`
      );
      marker.on('click', () => selectStation(idx, false));
      return marker;
    });

    if (fitBtn) {
      fitBtn.addEventListener('click', () => {
        leafletMap.closePopup();
        leafletMap.fitBounds(routeBounds, { padding: [36, 48] });
      });
    }
  }

  stationCards.forEach(card => card.addEventListener('click', () => selectStation(Number(card.dataset.stationCard), true)));
}

if (page === 'hotels') {
  const fromBnDigits = val => String(val).replace(/[০-৯]/g, d => String('০১২৩৪৫৬৭৮৯'.indexOf(d)));
  const currency = value => {
    const rounded = Math.round(value);
    const sign = rounded < 0 ? '−' : '';
    return `${sign}৳${toBnDigits(Math.abs(rounded).toLocaleString('en-IN'))}`;
  };
  const fleet = document.querySelector('#fleet');
  const fleetInput = document.querySelector('#fleet-input');
  const utilisation = document.querySelector('#utilisation');
  const rate = document.querySelector('#guest-rate');
  const chargesPerDay = document.querySelector('#charges-per-day');
  const altToggle = document.querySelector('#toggle-alt-plan');
  const periodTabs = document.querySelectorAll('[data-period]');
  const PLANS = {
    monthly: { base: 490, max: 690, label: 'মাসিক প্ল্যান · ৳৪৯০/দিন' },
    'per-rent': { base: 690, max: 890, label: 'পে-পার-রেন্টাল · ৳৬৯০/দিন' }
  };
  let activePlan = 'monthly';
  let activePeriod = 'year';
  let fleetSize = Number(fleet.value) || 20;

  function applyPlan(planKey) {
    activePlan = planKey;
    const cfg = PLANS[planKey];
    rate.min = String(cfg.base);
    rate.max = String(cfg.max);
    rate.value = String(cfg.max);
    document.querySelector('#rate-cap-label').textContent = `৳${toBnDigits(cfg.max)}`;
    document.querySelector('#hotel-plan-label').textContent = cfg.label;
    if (altToggle) {
      const next = planKey === 'monthly' ? 'per-rent' : 'monthly';
      altToggle.dataset.nextPlan = next;
      altToggle.textContent = next === 'per-rent'
        ? 'ক্যালকুলেটরে ৳৬৯০ পে-পার-রেন্টাল দেখুন →'
        : '← ৳৪৯০ মাসিক ফ্লিট লিজে ফিরে যান';
    }
    calculate();
  }

  function calculate() {
    const cfg = PLANS[activePlan];
    const use = Number(utilisation.value);
    const dailyRate = Number(rate.value);
    const charges = Number(chargesPerDay.value);
    const rentedDays = fleetSize * 30 * (use / 100);
    // Monthly Lease: hotel pays B&K ৳490/bike for full 30 days regardless of idle days
    // Pay-Per-Rental: hotel pays B&K ৳690 only on days a bike is rented
    const bkCost = activePlan === 'monthly' ? (fleetSize * 30 * cfg.base) : (rentedDays * cfg.base);
    const rentalProfit = (rentedDays * dailyRate) - bkCost;
    // Battery charging share: ৳120 revenue - ৳30 est. electricity = ৳90 net profit per full charge, split 50/50 -> ৳45/charge
    const chargingShare = rentedDays * charges * 45;
    const monthlyProfit = rentalProfit + chargingShare;
    const yearlyProfit = monthlyProfit * 12;
    const isYear = activePeriod === 'year';
    const mult = isYear ? 12 : 1;

    if (fleetInput && document.activeElement !== fleetInput) {
      fleetInput.value = toBnDigits(fleetSize);
    }
    document.querySelector('#utilisation-value').textContent = `${toBnDigits(use)}%`;
    document.querySelector('#guest-rate-value').textContent = currency(dailyRate);
    document.querySelector('#charges-per-day-value').textContent = toBnDigits(charges);

    document.querySelector('#profit-headline-label').textContent = isYear ? 'আনুমানিক বার্ষিক আয়' : 'আনুমানিক মাসিক আয়';
    document.querySelector('#yearly-result').textContent = currency(isYear ? yearlyProfit : monthlyProfit);
    document.querySelector('#alt-period-label').textContent = isYear ? 'হোটেলের মাসিক নিট আয়' : 'হোটেলের বার্ষিক নিট আয়';
    document.querySelector('#total-result').textContent = currency(isYear ? monthlyProfit : yearlyProfit);
    document.querySelector('#days-label').textContent = isYear ? 'বছরে ভাড়া হওয়া বাইক-দিন' : 'মাসে ভাড়া হওয়া বাইক-দিন';
    document.querySelector('#days-result').textContent = toBnDigits((rentedDays * mult).toLocaleString('en-IN', { maximumFractionDigits: 1 }));
    document.querySelector('#rental-label').textContent = isYear ? 'বাইক ভাড়া থেকে বার্ষিক আয়' : 'বাইক ভাড়া থেকে মাসিক আয়';
    document.querySelector('#rental-result').textContent = currency(rentalProfit * mult);
    document.querySelector('#charging-label').textContent = isYear ? '৫০% চার্জিং লভ্যাংশ (বার্ষিক)' : '৫০% চার্জিং লভ্যাংশ (মাসিক)';
    document.querySelector('#charging-result').textContent = currency(chargingShare * mult);

    [fleet, utilisation, rate, chargesPerDay].forEach(input => {
      input.style.setProperty('--range', `${(input.value - input.min) / (input.max - input.min) * 100}%`);
    });
  }

  periodTabs.forEach(btn => btn.addEventListener('click', () => {
    activePeriod = btn.dataset.period;
    periodTabs.forEach(b => {
      const active = b === btn;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    calculate();
  }));

  fleet.addEventListener('input', () => {
    fleetSize = Number(fleet.value);
    if (fleetInput) fleetInput.value = toBnDigits(fleetSize);
    calculate();
  });

  if (fleetInput) {
    fleetInput.addEventListener('focus', () => fleetInput.select());
    fleetInput.addEventListener('input', () => {
      const cleaned = fromBnDigits(fleetInput.value).replace(/\D/g, '');
      if (!cleaned) return;
      const parsed = Math.min(999, Math.max(1, parseInt(cleaned, 10)));
      fleetSize = parsed;
      fleet.value = String(Math.min(Number(fleet.max), parsed));
      calculate();
    });
    fleetInput.addEventListener('blur', () => {
      const cleaned = fromBnDigits(fleetInput.value).replace(/\D/g, '');
      fleetSize = cleaned ? Math.min(999, Math.max(1, parseInt(cleaned, 10))) : 1;
      fleet.value = String(Math.min(Number(fleet.max), fleetSize));
      fleetInput.value = toBnDigits(fleetSize);
      calculate();
    });
    fleetInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        fleetInput.blur();
      }
    });
  }

  if (altToggle) altToggle.addEventListener('click', () => applyPlan(altToggle.dataset.nextPlan));
  [utilisation, rate, chargesPerDay].forEach(input => input.addEventListener('input', calculate));
  applyPlan('monthly');
}

if ('IntersectionObserver' in window) {
  document.body.classList.add('js-ready');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
