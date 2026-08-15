import { resolveTheme, toggleTheme } from './theme.js';

// The glyph shows the DESTINATION, not the current state: the page background
// is already an unmissable statement of which theme you're in, so spending the
// icon on repeating it wastes it. A moon means "go dark".
const GLYPH = { light: '☼', dark: '☾' };

/** Turn an existing <button> into the theme control. */
export function mountThemeToggle(btn) {
  if (!btn) return;

  const paint = () => {
    const next = resolveTheme() === 'dark' ? 'light' : 'dark';
    btn.textContent = GLYPH[next];
    btn.setAttribute('aria-label', `Switch to ${next} theme`);
    btn.title = `Switch to ${next} theme`;
  };

  btn.addEventListener('click', () => {
    toggleTheme();
    paint();
  });
  // Only fires while the preference is 'system', but harmless to leave on.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', paint);
  paint();
}
