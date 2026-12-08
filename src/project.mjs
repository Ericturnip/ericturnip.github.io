import { escape } from './layout.mjs';
import { projects } from './content.mjs';

const material = (href, label) => `<a class="material-link" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}, opens in a new tab">${label}<span aria-hidden="true">↗</span></a>`;
const section = (title, content) => `<section class="project-section"><h2>${title}</h2>${content}</section>`;

const stories = {
  lazuli: {
    intro: 'Studying how spacecraft vibration blurs a space telescope’s star images, and how much that limits the wavefront measurements used to keep its optics aligned.',
    context: 'Lawrence Berkeley Lab · Lazuli Space Observatory', date: 'September 2026–present',
    body: section('Pointing jitter & wavefront sensing', `<p>A space telescope never points perfectly still. Reaction wheels and other moving parts make the spacecraft vibrate, so during an exposure each star’s image wanders across the detector and is smeared out.</p><p>That matters twice: it softens image quality, and it blurs the star images that wavefront sensing relies on to measure aberrations in the telescope’s optics.</p>`)
      + section('Applying measured jitter to simulated images', `<p>I added a jitter module to the team’s differentiable optical model, built with dLux and JAX. It turns measured pointing-jitter time series into blur kernels and applies them to simulated point-spread functions, so the model’s images include realistic spacecraft motion.</p><p>I also added a detector pixel-response model, so that pixel effects and jitter combine in the simulated images, with tests for both modules.</p>`)
      + section('How much information jitter removes', `<p>With this model, I compare how well wavefront aberrations can be recovered from simulated star fields with and without jitter. Fisher-information forecasts estimate the best achievable precision, and full reconstructions test whether it is reached, including when the jitter is unknown and must be fitted as well.</p><p>The next step is estimating the jitter itself from short guide-star exposures.</p>`),
    resources: material('/downloads/eric-chen-resume.pdf', 'Experience summary · Résumé PDF'),
    note: 'Ongoing research · code and results not yet public',
  },
  uvex: {
    intro: 'Mapping where known ultraviolet transients fall in duration and luminosity, to find the parts of that space a new UV survey telescope could open up.',
    context: 'UC Berkeley · UltraViolet EXplorer (UVEX)', date: 'September 2026–present',
    body: section('Finding gaps in UV transient phase space', `<p>UVEX is NASA’s upcoming ultraviolet survey telescope. Part of its science case is discovering transients that existing surveys have missed. One way to see where those might be is to plot known events by how bright they get and how long they last, and look for empty regions.</p><p>I’m building that map from literature data, starting with supernovae observed in the ultraviolet by Swift’s UVOT telescope.</p>`)
      + section('Swift/UVOT luminosity–time maps', `<p>The pipeline combines reduced Swift/UVOT photometry from the SOUSA archive with classifications, distances and first-light estimates from the Flash Spectra Sample. It converts each measurement to luminosity in its native UV filter (UVW2, UVM2 and UVW1) and measures time from each supernova’s estimated explosion or first light, corrected for redshift.</p><p>Every value keeps a record of where it came from. Measurements without a reliable start time or calibration stay in the tables but are left off the plots rather than estimated.</p>`),
    resources: material('https://pbrown801.github.io/SOUSA/', 'Data source · SOUSA archive') + material('https://github.com/wynnjacobson-galan/Flash_Spectra_Sample', 'Data source · Flash Spectra Sample') + material('/downloads/eric-chen-resume.pdf', 'Experience summary · Résumé PDF'),
    note: 'Ongoing research · code and results not yet public',
  },
  'space-enterprise': {
    intro: 'Avionics and simulation work for a student rocketry team: getting design data into flight simulations, and sensor data out of the flight computer.',
    context: 'Space Enterprise at Berkeley · Avionics & Simulation Engineer', date: 'September 2026–present',
    body: section('Rocket design data for 6DOF simulations', `<p>The team designs its rockets in OpenRocket and RASAero, but its six-degree-of-freedom flight simulation needs the geometry, mass and aerodynamic data in its own input format. Copying values between tools by hand is slow and easy to get wrong.</p><p>I built <em>rocketdata</em>, a Python tool that reads OpenRocket and RASAero design files and motor thrust curves, converts every value to SI units with a note of where it came from, and writes the input files for the 6DOF simulation. Each rocket gets a standard folder, and check commands confirm that a rocket’s source files agree and that its generated inputs are up to date.</p>`)
      + section('Pressure-transducer readings on the flight computer', `<p>I updated the firmware for the team’s flight computer to support a new analog-to-digital converter for pressure transducers. A dedicated task reads every channel, converts the readings to voltages, and reports them over USB serial, skipping a read safely if the converter stops responding.</p>`),
    resources: material('https://github.com/Space-Enterprise-at-Berkeley/eureka', 'Flight-computer firmware · GitHub') + material('/downloads/eric-chen-resume.pdf', 'Experience summary · Résumé PDF'),
    note: 'Student rocketry team · Fall 2026',
  },
  'hi-shells': {
    intro: 'A machine-learning pipeline for finding expanding H I structures in nearby galaxies, with a closer look at the selection effects behind their catalog labels.',
    context: 'Tsinghua University', date: '2025–2026',
    body: section('H I shell detection in position–velocity data', `<p>Supernovae and stellar winds push neutral hydrogen into expanding shells. In radio observations, those structures can appear as rings or arcs in position–velocity slices. Finding them by hand is slow, and their appearance depends on resolution and viewing conditions.</p><p>The project uses THINGS radio astronomy data and the Bagetakos H I hole catalog to build a first-pass candidate finder.</p>`)
      + section('My contribution & collaboration', `<p>I carried out most of this research during my internship at Tsinghua University, then continued it for a data science course at UC San Diego, where Joseph Rodriguez contributed to the project.</p><p>The resulting paper, <em>The Sea Shells of the Universe: Automating H I Shell Detection</em>, is co-authored by Eric Chen and Joseph Rodriguez. It brings together the detection pipeline and a statistical study of the catalog’s shell types.</p>`)
      + section('U-Net segmentation & sky-plane aggregation', `<ol class="method-list"><li><strong>Standardize the observations.</strong> Convert H I cubes into position–velocity cuts with a shared physical scale, then construct catalog-based labels.</li><li><strong>Find candidate structure.</strong> Train a U-Net with a loss that gives extra weight to missed detections, then calibrate a probability threshold.</li><li><strong>Return to the sky.</strong> Aggregate evidence from multiple cuts into ranked candidate maps for each galaxy.</li><li><strong>Question the labels.</strong> Use statistical comparisons to investigate whether catalog types reflect distinct physical populations or observational detectability.</li></ol>`)
      + `<figure class="science-figure"><a href="/downloads/hi-shell-detection-2026.pdf"><img src="/images/hi-shell-predictions.png" alt="Position–velocity inputs with catalog contours and U-Net predictions, showing clean overlaps alongside less precise masks" loading="lazy" width="2254" height="3754"></a><figcaption>Figure 5 from the June 2026 paper: predictions and catalog labels on held-out cuts. The prediction display threshold is 0.075 for visibility, distinct from the calibrated operating threshold of 0.40.</figcaption></figure>`
      + section('Validation metrics & selection effects', `<p>At the calibrated threshold of 0.40, the paper reports <strong>0.97 patch recall, 0.80 precision, and 0.88 F1 on the validation set</strong>. These scores measure candidate detection within a patch, rather than the accuracy of every pixel in a segmentation mask.</p><p>The model is a screening tool: high recall helps retain interesting structures for follow-up, while false positives and uncertain boundaries still need attention. The catalog analysis also suggests that observed shell types are strongly influenced by detectability, making the labels useful context rather than an unquestioned physical classification.</p>`),
    resources: material('/downloads/hi-shell-detection-2026.pdf', 'Read the paper · PDF') + material('https://github.com/Ericturnip/HIShell', 'Paper code · HIShell'),
    note: 'Research/course-project paper · Draft dated June 23, 2026',
  },
  heliophysics: {
    intro: 'Forecasting geomagnetic activity up to five days ahead from forecast solar-wind conditions.',
    context: 'UC San Diego · Astrophysics research', date: '2025–present',
    body: section('Five-day geomagnetic activity forecasting', `<p>Conditions in the solar wind shape geomagnetic activity near Earth. Our UCSD research explores how forecast magnetic-field components, velocity, and density can be used to estimate the Kp index up to five days ahead.</p><p>I develop the neural-network models that turn those forecast drivers into Kp estimates.</p>`)
      + section('Kp estimation & storm-detection tradeoffs', `<p>The model maps forecast solar-wind drivers to Kp estimates for the corresponding future time. A central aim is to retain the signal of elevated geomagnetic activity across the forecast horizon.</p><p>That requires balancing missed storms against false alarms. A model designed to catch more events can also flag many quiet intervals, so recall alone is not a complete picture of forecast quality. The work treats that precision–recall tradeoff as a scientific question to evaluate, not just a score to maximize.</p>`),
    resources: material('https://github.com/Ericturnip/kp-index-forecasting', 'Kp forecasting repository · GitHub') + material('/downloads/cospar-2026-kp-forecast.pdf', 'Kp forecast abstract · PDF'),
    note: 'COSPAR 2026 abstract · Oral presentation',
  },
  punch: {
    intro: 'A Python pipeline that turns PUNCH images into the cleaned hourly sky maps used for UCSD’s 3-D reconstructions of the solar wind.',
    context: 'UC San Diego · Astrophysics research', date: '2025–2026',
    body: section('From PUNCH images to tomography input', `<p>NASA’s PUNCH mission images the outer corona and the young solar wind through the faint sunlight scattered by solar-wind electrons. Even in its processed Level 3 images, leftover starlight and stray light can swamp that signal.</p><p>The UCSD group reconstructs solar-wind density in three dimensions from many lines of sight at once. Its Fortran tomography code needs clean, regularly gridded sky maps in a fixed-width text format, one map per hour.</p>`)
      + section('How the pipeline works', `<ol class="method-list"><li><strong>Download.</strong> Fetch PUNCH Level 3 FITS files from NASA for a chosen time range.</li><li><strong>Bin.</strong> Median-filter each image onto a one-degree sky grid, removing leftover stars.</li><li><strong>Composite.</strong> Combine each hour of images into one map that suppresses stray light and features that don’t repeat between frames, keeping each pixel’s value paired with the time it was observed.</li><li><strong>Export.</strong> Write the hourly maps in the fixed-width format the tomography code reads.</li></ol>`)
      + section('Brightness & polarization products', `<p>The pipeline handles five PUNCH Level 3 products through a shared framework, where each product has its own adapter for reading its files. Adding a new product means writing one adapter rather than a new set of scripts.</p><p>For the raw polarizer images, it reconstructs polarization brightness from the three analyzer channels. Diagnostic tools flag unmasked stray light and stars before maps go downstream.</p>`)
      + section('Where it is used', `<p>These maps are the PUNCH input to the UCSD group’s time-dependent 3-D reconstructions. Results built on them have been presented at PUNCH 7, Solar Wind 17, COSPAR, UKSWSE, ESWW, and AGU, where I’m a co-author.</p><p><a class="text-link" href="/#conferences">Conference abstracts & presentations <span aria-hidden="true">→</span></a></p>`),
    resources: material('https://github.com/Ericturnip/SolarResearch', 'Pipeline code · SolarResearch') + material('https://punch.spaceops.swri.org/punch_science_publications.php', 'PUNCH science publications'),
    note: 'Research software · UC San Diego',
  },
  roman: {
    intro: 'Improving the simulation workflows used to understand how structural behavior affects the Roman Space Telescope’s optical performance.',
    context: 'NASA Goddard · Integrated Modeling Intern', date: 'June–August 2026',
    body: section('Structural, thermal & optical performance modeling', `<p>Telescope performance depends on more than the optics alone. Structural motion, thermal effects, and vibration can affect the measurements an observatory makes.</p><p>During my internship with the Roman Space Telescope team at NASA Goddard, I worked on integrated modeling workflows involving structural dynamics and jitter analysis.</p>`)
      + section('Real-time STOP pipeline log streaming', `<p>I implemented real-time log streaming for the Structural, Thermal, and Optical Performance (STOP) pipeline, enabling continuous remote monitoring of simulation progress.</p><p>This work made long-running simulations easier to follow as they ran, bringing their progress into view without waiting for the complete run to finish.</p>`)
      + section('JittTool refactoring & frequency-response interpolation', `<p>I refactored a monolithic MATLAB analysis script into a standalone function with explicit inputs and analysis-specific error handling.</p><p>To reduce repeated matrix solves, I changed the calculation order: precompute the structural frequency response on a frequency grid, then interpolate it at disturbance frequencies for the sampled reaction-wheel speeds. The presentation reports approximately 2× faster analysis with about 1% error compared with the original method.</p>`)
      + section('Presentation', `<div class="presentation-material"><span class="eyebrow">SUMMER 2026 INTERNSHIP</span><h3>STOP Pipeline and Jitter Analysis</h3><p>The slides cover distributed simulation log streaming, the JittTool refactor, and frequency-response precomputation.</p><p><a class="text-link" href="/downloads/roman-integrated-modeling-slides.pptx" target="_blank" rel="noopener noreferrer" aria-label="Download presentation, opens in a new tab">Download presentation · PPTX <span aria-hidden="true">↗</span></a></p></div>`),
    resources: material('/downloads/roman-integrated-modeling-slides.pptx', 'Presentation · PowerPoint') + material('/downloads/eric-chen-resume.pdf', 'Experience summary · Résumé PDF'),
    note: 'Summer 2026 internship presentation',
  },
  foxit: {
    intro: 'Connecting a language model to real software tools, and evaluating how it chooses and combines them.',
    context: 'Foxit Software · LLM Integration Intern', date: 'June–September 2025',
    body: section('Qwen integration with Foxit APIs', `<p>Language-model applications become more useful when they can act through existing software APIs. They also become harder to evaluate: choosing the right tool is only one part of completing a multistep task.</p><p>At Foxit, I worked on connecting Qwen to the Foxit API suite through the Model Context Protocol (MCP).</p>`)
      + section('MCP bridge server', `<p>I developed an MCP bridge server that enabled the model to invoke tools across Foxit APIs and carry out multistep workflows. This connected the model’s tool-use decisions to the software operations needed to execute them.</p>`)
      + section('Tool-selection & orchestration evaluation', `<p>I built a local evaluation framework to test tool selection and multistep orchestration. The focus was on the complete workflow: how the model chooses tools and coordinates their execution across a task.</p><p>The project brought together API integration, model tooling, and evaluation, with an emphasis on making behavior observable and testable.</p>`),
    resources: material('/downloads/eric-chen-resume.pdf', 'Experience summary · Résumé PDF'),
    note: 'Industry internship · Summer 2025',
  },
};

export function projectPage(project) {
  const story = stories[project.slug];
  if (!story) throw new Error(`Missing project story: ${project.slug}`);
  const localProjects = projects.filter(p => !p.externalHref);
  const next = localProjects[(localProjects.indexOf(project) + 1) % localProjects.length];
  return `<div class="wrap project-page">
    <a class="back-link" href="/#work"><span aria-hidden="true">←</span> Selected work</a>
    <header class="project-header"><p class="eyebrow">${project.category}</p><h1>${escape(project.title)}</h1><p class="project-intro">${escape(story.intro)}</p><div class="project-meta"><span>${escape(story.context)}</span><span>${story.date}</span></div></header>
    <div class="project-body"><article class="project-story" aria-label="Project details">${story.body}</article><aside class="project-resources" aria-label="Project materials"><p class="eyebrow">EXPLORE THE WORK</p>${story.resources}<p class="resource-note">${escape(story.note)}</p><ul class="tags" aria-label="Project topics">${project.tags.map(t=>`<li>${escape(t)}</li>`).join('')}</ul></aside></div>
    <a class="next-project" href="/work/${next.slug}/"><span class="eyebrow">NEXT PROJECT</span><span>${escape(next.title)} <span aria-hidden="true">↗</span></span></a>
  </div>`;
}
