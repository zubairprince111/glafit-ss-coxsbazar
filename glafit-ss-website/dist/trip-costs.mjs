export function calculateTripCosts({
  distance,
  evRental,
  petrolRental,
  chargePrice,
  range,
  petrolPrice,
  mileage,
  includeRental = true,
  wholeCharges = true,
  includedBatteries = 0
}) {
  for (const value of [distance, evRental, petrolRental, chargePrice, petrolPrice, includedBatteries]) {
    if (!Number.isFinite(value) || value < 0) throw new RangeError('Costs, distance, and included batteries must be non-negative numbers.');
  }
  if (![range, mileage].every(value => Number.isFinite(value) && value > 0)) throw new RangeError('Range and mileage must be greater than zero.');
  const includedRange = includeRental ? includedBatteries * range : 0;
  const billableDistance = Math.max(0, distance - includedRange);
  const chargeEquivalents = billableDistance / range;
  const charges = billableDistance === 0 ? 0 : (wholeCharges ? Math.ceil(chargeEquivalents) : chargeEquivalents);
  const evEnergy = charges * chargePrice;
  const litres = distance / mileage;
  const petrolEnergy = litres * petrolPrice;
  const evRent = includeRental ? evRental : 0;
  const petrolRent = includeRental ? petrolRental : 0;
  const evTotal = evRent + evEnergy;
  const petrolTotal = petrolRent + petrolEnergy;
  const signedDifference = petrolTotal - evTotal;
  const winner = Math.abs(signedDifference) < 0.005 ? 'equal' : signedDifference > 0 ? 'ev' : 'petrol';
  const difference = winner === 'equal' ? 0 : Math.abs(signedDifference);
  const higherTotal = Math.max(evTotal, petrolTotal);
  const percentage = higherTotal > 0 ? difference / higherTotal * 100 : 0;
  return {evEnergy, petrolEnergy, evRent, petrolRent, evTotal, petrolTotal, charges, includedRange, includedBatteries, litres, winner, difference, percentage, higherTotal};
}
