const systemDark = matchMedia('(prefers-color-scheme: dark)');
let appearance = 'system';
try {
  const saved = localStorage.getItem('lexanvaya.theme');
  if (['dark', 'light'].includes(saved)) appearance = saved;
} catch {}
function applyAppearance() {
  document.documentElement.dataset.theme = appearance === 'system'
    ? (systemDark.matches ? 'dark' : 'light') : appearance;
}
applyAppearance();
systemDark.addEventListener('change', applyAppearance);
document.addEventListener('DOMContentLoaded', () => {
  const choice = document.getElementById('themeChoice');
  choice.value = appearance;
  choice.onchange = () => {
    appearance = choice.value;
    applyAppearance();
    try { localStorage.setItem('lexanvaya.theme', appearance); } catch {}
  };
});
