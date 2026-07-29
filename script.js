const checks = [...document.querySelectorAll('[data-check]')];
const saved = JSON.parse(localStorage.getItem('transfer-checks') || '[]');
checks.forEach((item, index) => {
  item.checked = saved[index] === true;
  item.addEventListener('change', () => localStorage.setItem('transfer-checks', JSON.stringify(checks.map((check) => check.checked))));
});
