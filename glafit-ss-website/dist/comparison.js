import {calculateTripCosts} from './trip-costs.mjs';

const root = document.querySelector('#compare');
const controls = root.querySelector('#trip-controls');
const results = root.querySelector('#trip-results');
const toBn = val => String(val).replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const money = number => `৳${toBn(number.toLocaleString('en-IN', {minimumFractionDigits: 0, maximumFractionDigits: 2}))}`;
const number = value => toBn(value.toLocaleString('en-IN', {maximumFractionDigits: 2}));
let includeRental = true;
const defaults = {'trip-distance':140,'trip-ev-rental':990,'trip-petrol-rental':1500,'trip-charge-price':120,'trip-range':70,'trip-fuel-price':160,'trip-mileage':40};
const get = id => Number(root.querySelector(`#${id}`).value);
const setText = (id, text) => { root.querySelector(`#${id}`).textContent = text; };

function updateComparison() {
  root.querySelectorAll('.trip-rent-field').forEach(field => { field.hidden = !includeRental; });
  const inputs = [...controls.querySelectorAll('input')].filter(input => !input.closest('[hidden]'));
  const valid = inputs.every(input => input.value !== '' && input.validity.valid);
  results.classList.toggle('comparison-invalid', !valid);
  results.setAttribute('aria-hidden', String(!valid));
  root.querySelector('#trip-error').hidden = valid;
  if (!valid) { setText('trip-announcement','সঠিক সংখ্যা লিখে তুলনা আপডেট করুন।'); setText('trip-live-ev','—'); setText('trip-live-petrol','—'); return; }
  const distance = get('trip-distance');
  const rangePerBattery = get('trip-range');
  const wholeCharges = root.querySelector('#trip-billing').value === 'whole';
  const values = calculateTripCosts({
    distance,
    evRental: includeRental ? get('trip-ev-rental') : 0,
    petrolRental: includeRental ? get('trip-petrol-rental') : 0,
    chargePrice: get('trip-charge-price'),
    range: rangePerBattery,
    petrolPrice: get('trip-fuel-price'),
    mileage: get('trip-mileage'),
    includeRental,
    wholeCharges,
    includedBatteries: 0
  });
  root.dataset.winner = values.winner;
  setText('trip-distance-output', `${number(distance)} কিমি`);
  setText('trip-ev-total', money(values.evTotal));
  setText('trip-petrol-total', money(values.petrolTotal));
  setText('trip-live-ev', money(values.evTotal));
  setText('trip-live-petrol', money(values.petrolTotal));
  setText('trip-difference', money(values.difference));
  setText('trip-percent', values.percentage > 0 && values.percentage < 0.1 ? '<০.১%' : `${toBn(values.percentage.toLocaleString('en-IN',{maximumFractionDigits:1}))}%`);
  setText('trip-scope', includeRental ? 'ভাড়া + এনার্জি' : 'শুধু এনার্জি');
  setText('trip-ev-rent-result', money(values.evRent));
  setText('trip-petrol-rent-result', money(values.petrolRent));
  setText('trip-ev-energy-result', money(values.evEnergy));
  setText('trip-petrol-energy-result', money(values.petrolEnergy));

  const evUsageText = `${number(values.charges)}${wholeCharges ? 'টি ফুল চার্জ' : ' চার্জ সমতুল্য'}`;
  setText('trip-ev-usage', evUsageText);
  setText('trip-petrol-usage', `${number(values.litres)} লিটার পেট্রোল`);
  setText('trip-summary-distance', `${number(distance)} কিমি রাইড`);
  const title = values.winner === 'ev'
    ? 'রাইডে কম খরচ, ভ্রমণে বেশি আনন্দ।'
    : values.winner === 'petrol'
      ? 'এই হিসাবে পেট্রোলের খরচ কম।'
      : 'দুই বাইকের আনুমানিক খরচ সমান।';
  const percentLabel = values.winner === 'equal' ? 'সমান' : `${values.winner === 'ev' ? 'কম খরচ' : 'পেট্রোল কম'}`;
  setText('trip-outcome', title);
  setText('trip-percent-label', percentLabel);
  setText('trip-difference-label', values.winner === 'equal' ? 'খরচের কোনো পার্থক্য নেই' : `আনুমানিক ${values.winner === 'ev' ? 'ইভি' : 'পেট্রোল'} সাশ্রয়`);
  const scale = values.higherTotal || 1;
  const segments = [['trip-ev-rent-bar',values.evRent],['trip-ev-energy-bar',values.evEnergy],['trip-petrol-rent-bar',values.petrolRent],['trip-petrol-energy-bar',values.petrolEnergy]];
  segments.forEach(([id,value]) => root.querySelector(`#${id}`).style.width = `${value / scale * 100}%`);
  root.querySelector('#trip-ring-fill').style.strokeDashoffset = String(314.159 * (1 - values.percentage / 100));
  root.querySelector('#trip-ring-fill').style.stroke = values.winner === 'petrol' ? '#737373' : values.winner === 'equal' ? '#999999' : '#0088e8';
  root.querySelector('#trip-range-note').textContent = includeRental
    ? `পূর্ণ দিনের বাইক ভাড়া ৳${number(get('trip-ev-rental'))} (ব্যাটারি আলাদা)। প্রতি ${number(rangePerBattery)} কিমি ফুল ব্যাটারি চার্জ/সোয়াপ ${money(get('trip-charge-price'))}।`
    : `শুধু এনার্জি তুলনা: প্রতি ${number(rangePerBattery)} কিমি ফুল ব্যাটারি চার্জ ${money(get('trip-charge-price'))}।`;
  const slider = root.querySelector('#trip-distance');
  slider.style.setProperty('--range',`${distance / Number(slider.max) * 100}%`);
  root.querySelectorAll('.trip-rent-field').forEach(field => { field.hidden = !includeRental; });
  const referenceChanged = get('trip-fuel-price') !== 160;
  setText('trip-fuel-source-label', referenceChanged ? 'কাস্টম পেট্রোল মূল্য। রেফারেন্স: ৳১৬০/লিটার (ডিসেম্বর ২০২৬)।' : 'পেট্রোল রেফারেন্স: ৳১৬০/লিটার (ডিসেম্বর ২০২৬)। পরিবর্তনযোগ্য।');
  setText('trip-announcement', `${number(distance)} কিলোমিটারের জন্য: glafit ${money(values.evTotal)}, পেট্রোল ${money(values.petrolTotal)}।`);
}
controls.addEventListener('input', updateComparison);
controls.addEventListener('change', updateComparison);
root.querySelectorAll('[data-trip-mode]').forEach(button => button.addEventListener('click', () => {
  includeRental = button.dataset.tripMode === 'rental';
  root.querySelectorAll('[data-trip-mode]').forEach(item => { const selected = item === button; item.classList.toggle('active',selected); item.setAttribute('aria-pressed',String(selected)); });
  updateComparison();
}));
root.querySelectorAll('[data-trip-distance]').forEach(button => button.addEventListener('click', () => { root.querySelector('#trip-distance').value = button.dataset.tripDistance; updateComparison(); }));
root.querySelector('#trip-reset').addEventListener('click', () => {
  Object.entries(defaults).forEach(([id,value]) => { root.querySelector(`#${id}`).value = value; });
  root.querySelector('#trip-billing').value = 'whole';
  root.querySelector('[data-trip-mode="rental"]').click();
});
updateComparison();
