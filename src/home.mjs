import { projects, profile, outputs, experience, repositories, conferences } from './content.mjs';
import { authors } from './conferences.mjs';

const HOME_CONFERENCE_COUNT = 4;
import { escape } from './layout.mjs';

export function projectCards(group) {
  return projects.filter(p=>p.group === group).map(p => `<article class="project-card">
    <div class="card-top"><span class="eyebrow">${p.category}</span><span class="project-number">${p.number}</span></div>
    <h3><a href="${p.externalHref || `/work/${p.slug}/`}"${p.externalHref ? ` target="_blank" rel="noopener noreferrer" aria-label="${escape(p.title)}, opens in a new tab"` : ''}>${escape(p.title)}</a></h3>
    <p class="project-description">${escape(p.description)}</p>
    <p class="project-affiliation">${escape(p.affiliation)}${p.year ? ` <span>· ${p.year}</span>` : ''}</p>
    <div class="card-bottom"><ul class="tags" aria-label="Topics">${p.tags.map(t=>`<li>${escape(t)}</li>`).join('')}</ul>
    <a class="text-link" href="${p.externalHref || `/work/${p.slug}/`}"${p.externalHref ? ' target="_blank" rel="noopener noreferrer"' : ''} aria-label="${p.externalHref ? 'View code for' : 'Read about'} ${escape(p.shortTitle)}${p.externalHref ? ', opens in a new tab' : ''}">${p.externalHref ? 'View on GitHub' : 'View project'} <span aria-hidden="true">↗</span></a></div>
  </article>`).join('');
}

export function conferenceCards() {
  return conferences.map((c, i) => ({ c, n: i + 1 })).reverse().slice(0, HOME_CONFERENCE_COUNT).map(({ c, n }) => `<article class="project-card">
    <div class="card-top"><span class="eyebrow">${escape(c.short)}${c.type ? ` · ${escape(c.type.replace(' presentation', '').toUpperCase())}` : ''}</span><span class="project-number">${String(n).padStart(2, '0')}</span></div>
    <h3><a href="/conferences/#conference-${n}">${escape(c.title)}</a></h3>
    <p class="project-description">${authors(c.authors)}</p>
    <p class="project-affiliation">${escape(c.conference)}<span>${c.location ? ` · ${escape(c.location)}` : ''} · ${escape(c.date)}</span></p>
    <div class="card-bottom"><span></span><a class="text-link" href="/conferences/#conference-${n}" aria-label="Details and abstract for ${escape(c.title)}">View details <span aria-hidden="true">↗</span></a></div>
  </article>`).join('');
}

export function home() {
  return `<section class="hero wrap" aria-labelledby="intro-title">
    <div class="hero-copy">
      <p class="eyebrow hero-eyebrow">UC BERKELEY · CLASS OF 2028</p>
      <h1 id="intro-title">Eric Chen<span class="blue">.</span></h1>
      <p class="hero-lead">Astrophysics, instrumentation,<br>and scientific computing.</p>
      <p class="hero-description">I’m a junior studying astrophysics at UC Berkeley. I work on telescope integrated modeling, machine learning for astronomical data, geomagnetic forecasting, and LLM tool integration.</p>
      <div class="hero-links"><a class="primary-link" href="#work">Explore my work <span aria-hidden="true">↓</span></a><a class="text-link" href="${escape(profile.gmailComposeUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Compose email in Gmail, opens in a new tab">Email via Gmail <span aria-hidden="true">↗</span></a></div>
      <p class="location">Berkeley, California</p>
    </div>
    <figure class="portrait"><img src="/images/eric-chen.jpg" alt="Eric Chen outside Building 29 at NASA Goddard Space Flight Center" width="4284" height="5712" fetchpriority="high"><figcaption>Outside Building 29 at Goddard Space Flight Center.</figcaption></figure>
  </section>
  <section id="work" class="work-section section wrap" aria-labelledby="work-title">
    <div class="section-heading"><div><p class="eyebrow">SELECTED WORK</p><h2 id="work-title">Research & space systems</h2></div><p class="work-kicker">Integrated modeling, scientific ML, and heliophysics.</p></div>
    <div class="project-grid">${projectCards('research')}</div>
    <div class="industry-group" aria-labelledby="engineering-title"><div class="section-heading"><div><p class="eyebrow">STUDENT ENGINEERING</p><h2 id="engineering-title">Rocketry avionics & simulation</h2></div></div><div class="project-grid industry-grid">${projectCards('engineering')}</div></div>
    <div class="industry-group" aria-labelledby="industry-title"><div class="section-heading"><div><p class="eyebrow">INDUSTRY EXPERIENCE</p><h2 id="industry-title">Industry software</h2></div></div><div class="project-grid industry-grid">${projectCards('industry')}</div></div>
  </section>
  <section id="experience" class="section wrap" aria-labelledby="experience-title">
    <div class="section-heading"><div><p class="eyebrow">EXPERIENCE</p><h2 id="experience-title">Where I’ve worked</h2></div><a class="text-link" href="${profile.resume}" target="_blank" rel="noopener noreferrer" aria-label="Full résumé, opens in a new tab">Full résumé <span aria-hidden="true">↗</span></a></div>
    <div class="experience-list">${experience.map(e=>`<article class="experience-row">
      <p class="experience-date">${e.date}</p>
      <div class="experience-organization"><h3>${e.href ? `<a href="${e.href}">${escape(e.organization)}</a>` : escape(e.organization)}</h3>${e.team?`<p>${escape(e.team)}</p>`:''}${e.state?`<span class="state-label">${e.state}</span>`:''}</div>
      <div class="experience-description"><h4>${escape(e.role)}</h4><p>${escape(e.description)}</p></div>
    </article>`).join('')}</div>
  </section>
  <section id="outputs" class="section wrap" aria-labelledby="outputs-title">
    <div class="section-heading"><div><p class="eyebrow">RESEARCH OUTPUTS</p><h2 id="outputs-title">Papers & presentations</h2></div></div>
    <div class="output-list">${outputs.map(o=>`<article class="output-row">
      <div class="output-type"><span>${escape(o.type)}</span><p>${escape(o.date)}</p></div>
      <div class="output-content"><h3>${o.href?`<a href="${o.href}">${escape(o.title)}</a>`:escape(o.title)}</h3><p class="output-authors">${escape(o.authors)}</p><p class="output-status">${escape(o.status)}</p></div>
      <div class="output-action">${o.href?`<a class="pdf-link" href="${o.href}" target="_blank" rel="noopener noreferrer" aria-label="${o.format === 'PPTX' ? 'Download PowerPoint' : 'Read PDF'}: ${escape(o.title)}, opens in a new tab">${o.format || 'PDF'} <span aria-hidden="true">↗</span></a>`:'<span class="no-file">Forthcoming</span>'}</div>
    </article>`).join('')}</div>
  </section>
  <section id="conferences" class="section wrap" aria-labelledby="conferences-title">
    <div class="section-heading"><div><p class="eyebrow">CONFERENCES</p><h2 id="conferences-title">Abstracts & presentations</h2></div><a class="text-link" href="/conferences/">All ${conferences.length} contributions <span aria-hidden="true">→</span></a></div>
    <div class="project-grid">${conferenceCards()}</div>
  </section>
  <section id="about" class="section wrap about-section" aria-labelledby="about-title">
    <div class="about-copy"><p class="eyebrow">ABOUT</p><h2 id="about-title">Background & research interests</h2>
      <p>I transferred to UC Berkeley after two years at UC San Diego and expect to graduate in 2028. I’m interested in astronomical instrumentation and the computational methods used to model instruments and analyze observations.</p>
      <p>I mainly use Python and MATLAB. My projects include radio-astronomy image segmentation, solar-wind data processing, and telescope vibration analysis.</p>
      <div class="about-contact"><a class="text-link" href="${escape(profile.gmailComposeUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Email ${profile.email} through Gmail, opens in a new tab">${profile.email} <span aria-hidden="true">↗</span></a><a class="text-link" href="${profile.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn, opens in a new tab">LinkedIn <span aria-hidden="true">↗</span></a></div>
    </div>
    <aside class="code-aside" aria-labelledby="code-title"><p class="eyebrow">CODE & REPOSITORIES</p><h3 id="code-title">Research code</h3>
      <ul class="repo-list">${repositories.map(r=>`<li><a href="${r.href}" target="_blank" rel="noopener noreferrer" aria-label="${r.name} on GitHub, opens in a new tab">${r.name} <span aria-hidden="true">↗</span></a><p>${escape(r.description)}</p></li>`).join('')}</ul>
      <a class="text-link" href="${profile.github}" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile, opens in a new tab">GitHub profile <span aria-hidden="true">↗</span></a>
    </aside>
  </section>`;
}
