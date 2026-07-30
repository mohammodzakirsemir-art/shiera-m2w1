// Selecting DOM Elements
const billInput = document.getElementById("bill");
const tipInput = document.getElementById("tip");
const peopleInput = document.getElementById("people");

const tipTotalOutput = document.getElementById("tip-total");
const grandTotalOutput = document.getElementById("grand-total");
const perPersonOutput = document.getElementById("per-person");

// Main calculation logic
function recalculate() {
  // Defensive parsing — handle empty, negative, or invalid values safely
  const rawBill = parseFloat(billInput.value);
  const rawTip = parseFloat(tipInput.value);
  const rawPeople = parseInt(peopleInput.value, 10);

  // Fallbacks to guarantee numbers remain clean and non-negative
  const bill = !isNaN(rawBill) && rawBill >= 0 ? rawBill : 0;
  const tipPercent = !isNaN(rawTip) && rawTip >= 0 ? rawTip : 0;
  
  // Guard against division by zero or negative people counts
  const people = !isNaN(rawPeople) && rawPeople >= 1 ? rawPeople : 1;

  // Core math calculations
  const totalTip = bill * (tipPercent / 100);
  const grandTotal = bill + totalTip;
  const perPerson = grandTotal / people;

  // Update DOM with strictly formatted decimals
  tipTotalOutput.textContent = $${totalTip.toFixed(2)};
  grandTotalOutput.textContent = $${grandTotal.toFixed(2)};
  perPersonOutput.textContent = $${perPerson.toFixed(2)};
}

// Attach live event listeners to inputs
const inputs = [billInput, tipInput, peopleInput];

for (const input of inputs) {
  input.addEventListener("input", recalculate);
}

// Initial calculation to populate default UI state
recalculate();