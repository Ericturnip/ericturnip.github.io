import { escape } from './layout.mjs';
import { conferences } from './content.mjs';

const OWN_NAME = /\b(Eric Chen|E\. Chen)\b/g;

export const authors = (list) => escape(list).replace(OWN_NAME, '<strong>$1</strong>');
const join = (parts) => parts.filter(Boolean).map(escape).join(' · ');
const link = (l) => `<li><a class="text-link" href="${escape(l.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(l.label)}${l.size ? `, ${l.size}` : ''}, opens in a new tab">${escape(l.label)}${l.size ? ` <span class="link-size">${escape(l.size)}</span>` : ''} <span aria-hidden="true">↗</span></a></li>`;

const row = (c, i) => `<article class="conference-row" id="conference-${i + 1}">
      <div class="output-type"><span>${escape(c.type)}</span><p>${escape(c.date)}</p></div>
      <div class="output-content">
        <h3>${escape(c.title)}</h3>
        <p class="conference-name">${join([c.conference, c.location])}</p>
        <p class="output-authors">${authors(c.authors)}</p>
        ${c.session || c.ids.length ? `<p class="output-status">${join([c.session ? `Session ${c.session}` : '', ...c.ids])}</p>` : ''}
        ${c.time || c.venue ? `<p class="output-status">${join([c.time, c.venue])}</p>` : ''}
        ${c.links.length ? `<ul class="conference-links" aria-label="Materials">${c.links.map(link).join('')}</ul>` : ''}
        <details class="abstract"><summary>Read abstract</summary>${c.abstract.map(p => `<p>${escape(p)}</p>`).join('')}</details>
      </div>
    </article>`;

export function conferencesPage() {
  const meetings = new Set(conferences.map(c => c.conference)).size;
  return `<div class="wrap project-page">
    <a class="back-link" href="/#conferences"><span aria-hidden="true">←</span> Conferences</a>
    <header class="project-header"><p class="eyebrow">CONFERENCES</p><h1>Conference abstracts & presentations</h1><p class="project-intro">Abstracts and presentations I’ve co-authored at scientific meetings.</p>${conferences.length ? `<div class="project-meta"><span>${conferences.length} contributions</span><span>${meetings} conferences</span></div>` : ''}</header>
    <div class="output-list">${conferences.length ? conferences.map(row).reverse().join('') : '<p class="empty-state">Entries coming soon.</p>'}</div>
  </div>`;
}
