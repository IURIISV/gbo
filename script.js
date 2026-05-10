const dieselInput = document.getElementById('diesel-cost');
const percentInput = document.getElementById('saving-percent');
const result = document.getElementById('saving-result');

function formatRub(value) {
  return new Intl.NumberFormat('ru-RU').format(Math.round(value));
}

function updateSavings() {
  const diesel = Number(dieselInput.value) || 0;
  const percent = Number(percentInput.value) || 0;
  const savings = (diesel * percent) / 100;
  result.textContent = `Потенциальная экономия: ${formatRub(savings)} ₽/мес`;
}

[dieselInput, percentInput].forEach((input) => {
  input.addEventListener('input', updateSavings);
});

updateSavings();
