import {calculateTripCosts} from './trip-costs.mjs';

const root = document.querySelector('#compare');
const controls = root.querySelector('#trip-controls');
const results = root.querySelector('#trip-results');
const money = number => `৳${number.toLocaleString('en-IN', {minimumFractionDigits: 0, maximumFractionDigits: 2})}`;
const number = value => value.toLocaleString('en-IN', {maximumFractionDigits: 2});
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
  if (!valid) { setText('trip-announcement','Enter valid values to update the comparison.'); setText('trip-live-ev','—'); setText('trip-live-petrol','—'); return; }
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
  setText('trip-distance-output', `${number(distance)} km`);
  setText('trip-ev-total', money(values.evTotal));
  setText('trip-petrol-total', money(values.petrolTotal));
  setText('trip-live-ev', money(values.evTotal));
  setText('trip-live-petrol', money(values.petrolTotal));
  setText('trip-difference', money(values.difference));
  setText('trip-percent', values.percentage > 0 && values.percentage < 0.1 ? '<0.1%' : `${values.percentage.toLocaleString('en-IN',{maximumFractionDigits:1})}%`);
  setText('trip-scope', includeRental ? 'RENTAL + ENERGY' : 'ENERGY ONLY');
  setText('trip-ev-rent-result', money(values.evRent));
  setText('trip-petrol-rent-result', money(values.petrolRent));
  setText('trip-ev-energy-result', money(values.evEnergy));
  setText('trip-petrol-energy-result', money(values.petrolEnergy));

  const evUsageText = `${number(values.charges)} ${wholeCharges ? 'full charge' + (values.charges === 1 ? '' : 's') : 'charge equiv.'}`;
  setText('trip-ev-usage', evUsageText);
  setText('trip-petrol-usage', `${number(values.litres)} litres of petrol`);
  setText('trip-summary-distance', `${number(distance)} km of riding`);
  const title = values.winner === 'ev'
    ? 'Less on the ride. More for your day.'
    : values.winner === 'petrol'
      ? 'Petrol costs less with these inputs.'
      : 'Different rides. The same estimate.';
  const percentLabel = values.winner === 'equal' ? 'DIFFERENCE' : `${values.winner === 'ev' ? 'LESS' : 'PETROL LESS'}`;
  setText('trip-outcome', title);
  setText('trip-percent-label', percentLabel);
  setText('trip-difference-label', values.winner === 'equal' ? 'No estimated cost difference' : `Estimated ${values.winner === 'ev' ? 'EV' : 'petrol'} saving`);
  const scale = values.higherTotal || 1;
  const segments = [['trip-ev-rent-bar',values.evRent],['trip-ev-energy-bar',values.evEnergy],['trip-petrol-rent-bar',values.petrolRent],['trip-petrol-energy-bar',values.petrolEnergy]];
  segments.forEach(([id,value]) => root.querySelector(`#${id}`).style.width = `${value / scale * 100}%`);
  root.querySelector('#trip-ring-fill').style.strokeDashoffset = String(314.159 * (1 - values.percentage / 100));
  root.querySelector('#trip-ring-fill').style.stroke = values.winner === 'petrol' ? '#737373' : values.winner === 'equal' ? '#999999' : '#0088e8';
  root.querySelector('#trip-range-note').textContent = includeRental
    ? `Bike rented at ৳${number(get('trip-ev-rental'))} (battery separate). Battery charges/swaps are billed at ${money(get('trip-charge-price'))} per ${number(rangePerBattery)} km full charge.`
    : `Energy-only comparison based on ${number(rangePerBattery)} km per full battery charge at ${money(get('trip-charge-price'))}.`;
  const evRentVal = get('trip-ev-rental');
  root.querySelectorAll('[data-ev-rent]').forEach(btn => {
    const active = Number(btn.dataset.evRent) === evRentVal;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
  const slider = root.querySelector('#trip-distance');
  slider.style.setProperty('--range',`${distance / Number(slider.max) * 100}%`);
  root.querySelectorAll('.trip-rent-field').forEach(field => { field.hidden = !includeRental; });
  const referenceChanged = get('trip-fuel-price') !== 160;
  setText('trip-fuel-source-label', referenceChanged ? 'Custom petrol price. Reference: ৳160/L (Dec 2026).' : 'Petrol reference: ৳160/L (Dec 2026). Editable.');
  setText('trip-announcement', `For ${number(distance)} kilometres: glafit ${money(values.evTotal)}, petrol ${money(values.petrolTotal)}. ${values.winner === 'equal' ? 'Equal estimated cost.' : `${values.winner === 'ev' ? 'glafit' : 'Petrol'} costs ${money(values.difference)} less.`}`);
}
controls.addEventListener('input', updateComparison);
controls.addEventListener('change', updateComparison);
root.querySelectorAll('[data-trip-mode]').forEach(button => button.addEventListener('click', () => {
  includeRental = button.dataset.tripMode === 'rental';
  root.querySelectorAll('[data-trip-mode]').forEach(item => { const selected = item === button; item.classList.toggle('active',selected); item.setAttribute('aria-pressed',String(selected)); });
  updateComparison();
}));
root.querySelectorAll('[data-trip-distance]').forEach(button => button.addEventListener('click', () => { root.querySelector('#trip-distance').value = button.dataset.tripDistance; updateComparison(); }));
root.querySelectorAll('[data-ev-rent]').forEach(button => button.addEventListener('click', () => { root.querySelector('#trip-ev-rental').value = button.dataset.evRent; updateComparison(); }));
root.querySelector('#trip-reset').addEventListener('click', () => {
  Object.entries(defaults).forEach(([id,value]) => { root.querySelector(`#${id}`).value = value; });
  root.querySelector('#trip-billing').value = 'whole';
  root.querySelector('[data-trip-mode="rental"]').click();
});
updateComparison();
