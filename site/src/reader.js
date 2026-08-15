import './styles/main.css';
import { marked } from 'marked';
import { startTheme } from './lib/theme.js';
import { mountThemeToggle } from './lib/theme-toggle.js';
import { ESSAYS } from './content.js';

startTheme();
mountThemeToggle(document.getElementById('theme-toggle'));

const root = document.getElementById('essay-root');
const slug = new URLSearchParams(location.search).get('slug');
const essay = ESSAYS.find((e) => e.slug === slug);

// An essay's markdown lives in writing/, but it renders into a page at the site
// root — so a relative `![…](foo.png)` would resolve against /essay.html and
// 404. Re-resolve every relative asset against the markdown file's own URL,
// which is where the author wrote the path relative to.
function resolveRelativeAssets(container, baseUrl) {
  for (const img of container.querySelectorAll('img[src]')) {
    const src = img.getAttribute('src');
    if (/^([a-z]+:)?\/\//i.test(src) || src.startsWith('data:') || src.startsWith('/')) continue;
    img.src = new URL(src, baseUrl).href;
    img.loading = 'lazy';
  }
}

async function render() {
  if (!essay) {
    root.innerHTML = '<p class="essay__error">Essay not found.</p>';
    return;
  }
  document.title = `${essay.title} — Zachary Grunenberg`;

  const url = new URL(`./writing/${essay.file}`, location.href);
  let text;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(res.statusText);
    text = await res.text();
  } catch {
    root.innerHTML = '<p class="essay__error">Could not load this essay.</p>';
    return;
  }

  root.innerHTML = `
    <h1 class="essay__title">${essay.title}</h1>
    <div class="essay__meta">${essay.meta}</div>
    <div class="essay__body">${marked.parse(text)}</div>
  `;
  resolveRelativeAssets(root.querySelector('.essay__body'), url);
}

render();
