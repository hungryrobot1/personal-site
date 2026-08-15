import './styles/main.css';
import { startTheme } from './lib/theme.js';
import { mountThemeToggle } from './lib/theme-toggle.js';
import { PROJECTS, ESSAYS } from './content.js';

startTheme();
mountThemeToggle(document.getElementById('theme-toggle'));

function renderCard({ title, meta, body, dek, links, href }) {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `
    <div class="card__title-row">
      <span class="card__title">${href ? `<a href="${href}">${title}</a>` : title}</span>
      <span class="card__meta">${meta}</span>
    </div>
    <p class="card__body">${(body || dek).trim()}</p>
    ${links ? `<div class="card__links">${links.map((l) => `<a href="${l.href}">${l.label}</a>`).join('')}</div>` : ''}
  `;
  return card;
}

const projectList = document.getElementById('project-list');
PROJECTS.forEach((p) => projectList.appendChild(renderCard(p)));

const writingList = document.getElementById('writing-list');
ESSAYS.forEach((e) =>
  writingList.appendChild(
    renderCard({ ...e, href: `./essay.html?slug=${e.slug}`, links: null })
  )
);
