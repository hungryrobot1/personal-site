// Light or dark, kept in localStorage. Adapted from Enchiridion's
// site/src/lib/theme.js — same three-state-stored, two-state-control
// behavior: the toggle always flips against what's currently on screen, so
// pressing it is never a no-op even when 'system' already matches.

const KEY = 'personal-site:theme';
const MODES = ['system', 'light', 'dark'];

const query = () => window.matchMedia('(prefers-color-scheme: dark)');

export function getMode() {
  try {
    const saved = localStorage.getItem(KEY);
    return MODES.includes(saved) ? saved : 'system';
  } catch {
    return 'system';
  }
}

export function resolveTheme(mode = getMode()) {
  if (mode === 'system') return query().matches ? 'dark' : 'light';
  return mode;
}

function apply(theme) {
  document.documentElement.dataset.theme = theme;
}

export function setMode(mode) {
  const next = MODES.includes(mode) ? mode : 'system';
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* private browsing — theme just won't persist */
  }
  apply(resolveTheme(next));
  return next;
}

export function toggleTheme() {
  return setMode(resolveTheme() === 'dark' ? 'light' : 'dark');
}

export function startTheme() {
  apply(resolveTheme());
  query().addEventListener('change', () => {
    if (getMode() === 'system') apply(resolveTheme());
  });
}
