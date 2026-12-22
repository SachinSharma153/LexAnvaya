// Light / dark theme. Follows the device setting until the reader flips the header switch;
// after that their choice is remembered. Runs in <head> so the page never flashes the wrong theme.
const systemDark = matchMedia('(prefers-color-scheme: dark)');
let appearance = 'system';
try {
  const saved = localStorage.getItem('lexanvaya.theme');
  if (['dark', 'light'].includes(saved)) appearance = saved;
} catch {}
const currentTheme = () => appearance === 'system' ? (systemDark.matches ? 'dark' : 'light') : appearance;
function applyAppearance() {
  const theme = currentTheme();
  document.documentElement.dataset.theme = theme;
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.setAttribute('aria-checked', String(theme === 'dark'));
    toggle.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  }
  document.querySelectorAll('meta[name="theme-color"]').forEach(m => m.content = theme === 'dark' ? '#0d1118' : '#f6f3ec');
}
applyAppearance();
systemDark.addEventListener('change', applyAppearance);
document.addEventListener('DOMContentLoaded', () => {
  applyAppearance();
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    appearance = currentTheme() === 'dark' ? 'light' : 'dark';
    // Fade colours only for this change, so first paint and scrolling stay instant.
    document.documentElement.classList.add('themeFade');
    applyAppearance();
    setTimeout(() => document.documentElement.classList.remove('themeFade'), 350);
    try { localStorage.setItem('lexanvaya.theme', appearance); } catch {}
  });
});
