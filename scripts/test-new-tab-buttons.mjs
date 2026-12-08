import assert from 'node:assert/strict';
import { home } from '../src/home.mjs';
import { layout } from '../src/layout.mjs';
import { projects } from '../src/content.mjs';
import { projectPage } from '../src/project.mjs';

const html = layout({
  title: 'Test',
  description: 'Test page',
  body: home(),
});
const roman = layout({
  title: 'Roman',
  description: 'Roman project',
  body: projectPage(projects.find((project) => project.slug === 'roman')),
});

function anchors(markup) {
  return [...markup.matchAll(/<a\b[^>]*>/g)].map(([tag]) => tag);
}
function firstAnchor(markup, predicate, description) {
  const found = anchors(markup).find(predicate);
  assert.ok(found, `missing ${description} anchor`);
  return found;
}
function assertNewTab(tag, description) {
  assert.match(tag, /target="_blank"/, `${description} should open a new tab`);
  assert.match(tag, /rel="noopener noreferrer"/, `${description} should protect the opener`);
}

assertNewTab(firstAnchor(html, (tag) => tag.includes('class="nav-resume"'), 'Résumé'), 'Résumé');
assert.doesNotMatch(firstAnchor(html, (tag) => tag.includes('class="primary-link"'), 'primary CTA'), /target="_blank"/, 'Explore my work should scroll in the current tab');
assertNewTab(firstAnchor(html, (tag) => tag.includes('class="pdf-link"'), 'PDF action'), 'PDF action');
assertNewTab(firstAnchor(html, (tag) => tag.includes('href="/downloads/eric-chen-resume.pdf"'), 'full résumé'), 'full résumé');
assertNewTab(firstAnchor(roman, (tag) => tag.includes('class="material-link"'), 'project material'), 'project material');
assertNewTab(firstAnchor(roman, (tag) => tag.includes('Download presentation'), 'presentation action'), 'presentation action');
assertNewTab(firstAnchor(html, (tag) => tag.includes('href="https://github.com/Ericturnip/SolarResearch"'), 'PUNCH GitHub card'), 'PUNCH GitHub card');
assertNewTab(firstAnchor(html, (tag) => tag.includes('aria-label="GitHub profile'), 'GitHub profile'), 'GitHub profile');
assertNewTab(firstAnchor(html, (tag) => tag.includes('Site source'), 'Site source'), 'Site source');
assert.match(html, /<footer[\s\S]*beiyuanchen@gmail\.com<\/a>[\s\S]*<\/footer>/, 'footer should show the email address');
assert.doesNotMatch(firstAnchor(html, (tag) => tag.includes('href="/#work"') || tag.includes('href="#work"'), 'in-page Work navigation'), /target="_blank"/);

console.log('PASS: résumé, document and GitHub links open a new tab; the footer shows the email address; Explore my work and in-page navigation stay in the current tab.');
