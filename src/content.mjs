const email = 'beiyuanchen@gmail.com';

export const profile = {
  name: 'Eric Chen',
  email,
  gmailComposeUrl: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`,
  github: 'https://github.com/Ericturnip',
  linkedin: 'https://www.linkedin.com/in/ericbturnip',
  resume: '/downloads/eric-chen-resume.pdf',
  shareImage: 'https://ericturnip.github.io/images/link-preview.jpg',
  goatCounterEndpoint: '',
};

export const projects = [
  {
    slug: 'lazuli', number: '01', group: 'research', category: 'LAWRENCE BERKELEY LAB · SPACE TELESCOPE MODELING',
    title: 'Lazuli Space Observatory: Pointing Jitter & Image Quality',
    shortTitle: 'Lazuli Pointing Jitter & Image Quality',
    description: 'Applying measured spacecraft pointing jitter to simulated star images in a differentiable optical model, and measuring how it limits image quality and wavefront sensing.',
    affiliation: 'Lawrence Berkeley Lab', year: '2026–present',
    tags: ['Python', 'JAX / dLux', 'Optical modeling'],
    link: null, linkText: 'Ongoing research',
  },
  {
    slug: 'uvex', number: '02', group: 'research', category: 'UC BERKELEY · TIME-DOMAIN ASTRONOMY',
    title: 'UVEX: Mapping the UV Transient Phase Space',
    shortTitle: 'UVEX UV Transient Phase Space',
    description: 'Building Swift/UVOT luminosity–time maps of supernovae from literature catalogs to find the regions of UV transient phase space that UVEX could explore.',
    affiliation: 'UC Berkeley', year: '2026–present',
    tags: ['Python', 'Swift/UVOT', 'Supernovae'],
    link: null, linkText: 'Ongoing research',
  },
  {
    slug: 'roman', number: '03', group: 'research', category: 'NASA GODDARD · INTEGRATED MODELING',
    title: 'Roman Space Telescope: STOP Pipeline & Reaction-Wheel Jitter',
    shortTitle: 'Roman STOP Pipeline & Jitter Analysis',
    description: 'Real-time log streaming for distributed STOP simulations, MATLAB JittTool refactoring, and frequency-response precomputation for faster jitter analysis.',
    affiliation: 'NASA Goddard', year: 'Summer 2026',
    tags: ['MATLAB', 'Structural dynamics', 'Integrated modeling'],
    link: '/downloads/roman-integrated-modeling-slides.pptx', linkText: 'Presentation · PPTX',
  },
  {
    slug: 'heliophysics', number: '04', group: 'research', category: 'HELIOPHYSICS · GEOMAGNETIC FORECASTING',
    title: 'Five-Day Kp Forecasting from Solar-Wind Drivers',
    shortTitle: 'Kp Forecasting & Solar-Wind Research',
    description: 'Neural-network Kp estimation from forecast magnetic-field components, solar-wind velocity, and density, with evaluation of storm-detection recall and precision.',
    affiliation: 'UC San Diego', year: '2025–present',
    tags: ['Python', 'Time series', 'Space weather'],
    link: '/downloads/cospar-2026-kp-forecast.pdf', linkText: 'Read the abstract',
  },
  {
    slug: 'punch', number: '05', group: 'research', category: 'HELIOPHYSICS · SCIENTIFIC DATA PROCESSING',
    title: 'PUNCH Data Processing for Coronal Tomography',
    shortTitle: 'PUNCH Data Processing',
    description: 'Python pipeline that turns PUNCH FITS images into hourly sky maps for UCSD’s 3-D solar-wind reconstructions: median-filter binning, background removal, polarization brightness, and tomography-ready exports.',
    affiliation: 'UC San Diego', year: '',
    tags: ['Python', 'FITS', 'Coronal tomography'],
    externalHref: 'https://github.com/Ericturnip/SolarResearch',
    link: 'https://github.com/Ericturnip/SolarResearch', linkText: 'View on GitHub',
  },
  {
    slug: 'hi-shells', number: '06', group: 'research', category: 'RADIO ASTRONOMY · MACHINE LEARNING',
    title: 'U-Net Detection of H I Shells in THINGS Data',
    shortTitle: 'U-Net Detection of H I Shells',
    description: 'Segmentation of H I shell candidates in position–velocity slices, sky-plane candidate aggregation, and statistical analysis of catalog selection effects.',
    affiliation: 'Tsinghua University / UC San Diego', year: '2025–2026',
    tags: ['PyTorch', 'Radio astronomy', 'Scientific computing'],
    link: '/downloads/hi-shell-detection-2026.pdf', linkText: 'Read the paper',
  },
  {
    slug: 'space-enterprise', number: '07', group: 'engineering', category: 'SPACE ENTERPRISE AT BERKELEY · AVIONICS & SIMULATION',
    title: 'Rocket Design Data for Simulations & Flight-Computer Sensing',
    shortTitle: 'Rocket Simulation Data & Flight-Computer Sensing',
    description: 'A Python tool that turns OpenRocket and RASAero design files into checked, standardized inputs for 6DOF flight simulations, plus flight-computer firmware for reading pressure transducers through a new ADC.',
    affiliation: 'Space Enterprise at Berkeley', year: '2026–present',
    tags: ['Python', 'Embedded C++', 'Rocketry'],
    link: 'https://github.com/Space-Enterprise-at-Berkeley/eureka', linkText: 'Flight-computer firmware',
  },
  {
    slug: 'foxit', number: '08', group: 'industry', category: 'FOXIT SOFTWARE · LLM SYSTEMS',
    title: 'MCP Integration & Tool-Use Evaluation for Qwen',
    shortTitle: 'MCP Integration & LLM Tool Evaluation',
    description: 'An MCP bridge between Qwen and Foxit APIs, with a local evaluation framework for tool selection and multistep orchestration.',
    affiliation: 'Foxit Software', year: 'Summer 2025',
    tags: ['MCP', 'LLM evaluation', 'API integration'],
    link: null, linkText: 'Industry experience',
  },
];

export const outputs = [
  {
    type: 'Research paper', date: 'June 2026',
    title: 'The Sea Shells of the Universe: Automating H I Shell Detection',
    authors: 'Eric Chen and Joseph Rodriguez',
    status: 'UC San Diego course-project paper · Draft, June 23, 2026',
    href: '/downloads/hi-shell-detection-2026.pdf',
  },
  {
    type: 'Presentation', date: 'Summer 2026',
    title: 'Integrated Modeling for the RST: STOP Pipeline and Jitter Analysis',
    authors: 'Eric Chen · NASA Goddard',
    status: 'Summer internship presentation', href: '/downloads/roman-integrated-modeling-slides.pptx', format: 'PPTX',
  },
];

// Conference abstracts and talks, in the order Eric listed them (oldest first).
// Fields: conference, location, date, time, venue, type, session, ids, title, authors, abstract (paragraphs), links.
const punchArchive = { label: 'PUNCH mission archive', href: 'https://punch.spaceops.swri.org/punch_science_publications.php' };
const ukswseAbstractBook = { label: 'Official conference abstract book', href: 'https://iop.eventsair.com/ukswse2026/digital-abstract-book' };
const ipsWebsite = { label: 'Project website', href: 'https://ips.ucsd.edu' };
const punchWebsite = { label: 'Project website', href: 'https://stereo.ucsd.edu/PUNCH' };
const punchAbstract = [
  'UCSD’s iterative time dependent three-dimensional (3-D) reconstruction program characterizes solar wind topology throughout the inner heliosphere based on interplanetary scintillation (IPS) and Thomson scattering brightness observations. By cleaning up PUNCH images as best possible, we can now use these data to reconstruct solar wind density structure in 3-D over time. This is accomplished by providing one-degree data binning (smaller bins are possible) that applies a median filter to PUNCH images to remove the remaining remnants of stellar signals. In addition, a minimum map technique removes the bulk of the remaining stray light at the edges of the PUNCH images as well features that do not repeat from one image to the next. The recent UCSD tomographic program, that must complete whole lines-of-sight, can be set to the spherical resolutions desired and can operate on the best-cleaned small section of the images as well as the whole. With PUNCH polarization brightness images becoming available in the near future, these can be dealt with in the same way as those using only brightness, with the ratio of these different modes of Thomson scattering providing further structure location differentiation. Here we will show examples of the time dependent 3-D analysis we can provide to date for PUNCH-observed CMEs and the background solar wind. One interesting example is a well-observed halo CME that began near the solar surface late on 21 October 2025, moved northward, and quickly faded presumably because it was “backsided”. The outward motion locations of different portions of this CME provide excellent examples of what the UCSD 3-D reconstructions are able to determine unambiguously.',
];

export const conferences = [
  {
    conference: 'PUNCH 7 Science Meeting', location: '', date: 'May 13, 2026', time: '', venue: '',
    type: 'Oral presentation', session: '', ids: [],
    title: 'UCSD Time-Dependent 3-D High-Resolution Reconstructions Using PUNCH Images: What We Have Done To Date',
    authors: 'Bernard Jackson, Andrew Buffington, Eric Chen, Sam Nasri, Unity Listiak, David Webb',
    abstract: punchAbstract,
    links: [
      { label: 'Official abstract', href: 'https://cpaess.ucar.edu/abstract-punch-7/ucsd-time-dependent-3-d-high-resolution-reconstructions-using-punch-images-what-we' },
      { label: 'Abstract PDF', href: 'https://cpaess.ucar.edu/print/pdf/node/26751' },
      { label: 'Presentation slides', href: 'https://cpaess.ucar.edu/sites/default/files/drought-2025-presentations/Jackson-Bernie-PUNCH7.pdf' },
    ],
  },
  {
    conference: 'Solar Wind 17', location: 'Bath, United Kingdom', date: 'June 15, 2026', time: '', venue: '',
    type: '', session: '', ids: [],
    title: 'UCSD Time-Dependent 3-D Reconstructions Using PUNCH Wide Field Imager Data',
    authors: 'B. V. Jackson, A. Buffington, E. Chen, S. Nasri, U. Listiak, V. Tattala, D. Webb, C. DeForest, S. Gibson, and the PUNCH Team',
    abstract: punchAbstract,
    links: [
      { label: 'Presentation slides', href: 'https://scloud.boulder.swri.edu/index.php/s/QaDcBAk4Z2MiDcH', size: '18.8 MB' },
      punchArchive,
    ],
  },
  {
    conference: '46th COSPAR Scientific Assembly', location: 'Florence, Italy', date: 'August 4, 2026', time: '', venue: '',
    type: '', session: '', ids: [],
    title: 'A Contrast Between Thomson Scattering and Interplanetary Scintillation Data Used to Forecast Transient Solar Wind Structures',
    authors: 'B. V. Jackson, A. Buffington, E. Chen, S. Nasri, U. Listiak',
    abstract: [
      'UCSD\'s analysis group provides time-dependent three-dimensional (3-D) reconstructions of solar transient wind structures in forecast timing resolutions of an hour to many days. These Earth-based analyses currently use the Polarimeter to UNify the Corona and Heliosphere (PUNCH) Small Explorer Thomson-scattering heliospheric Wide Field Imager data and interplanetary scintillation (IPS) observations. Both systems have advantages and disadvantages for forecasting solar wind CME and corotating structure arrival at Earth. While the PUNCH images can be obtained at five-minute intervals, the IPS measurements, which are generally taken over two-to-four-minute intervals, can be used as frequently as the Worldwide IPS Stations (WIPSS) Network group can make them available from point-like radio sources. Inherently, with far more lines of sight (LoS) and a direct relationship of brightness and/or polarization brightness to density for transient solar wind structures, PUNCH imagery can provide extremely high-resolution 3-D density reconstructions. On the other hand, ground-based IPS data has a long heritage of providing velocity and extrapolated magnetic fields, as well as density for the same solar wind structures for use in solar wind forecasting. Beyond these obvious differences, it is important to look at other qualifying analysis issues. Thomson-scattering images from PUNCH are not the only bright features in the sky. For accurate use PUNCH images must be cleaned of scattered light from the Sun and Earth and reduced to remove starlight and zodiacal light that can be several orders of magnitude brighter than the Thomson-scattering signal. The analysis processing needs to be made available as quickly as possible following data downlink from the spacecraft, and then multi-node processing employed to provide highest resolution forecasting reconstructions expediently. Once all this is accomplished, a closer look at the Thomson-scattering LoS weighting function is necessary to sort the location of heliospheric structures nearing Earth. In contrast, IPS measurements that are free of recognized ionospheric scintillation are in practice the only sky signal that needs to be analyzed to determine velocity and density of the solar wind. With a high-speed internet connection, salient data can be processed at each station around the world and then sent and added to other data sets used in the 3-D reconstructions as soon as an individual radio source is measured. In addition, the LoS contribution per source can provide a stronger signal as solar wind structures travel directly outward toward Earth. In this presentation we will contrast these two types of analyses for the same CMEs and corotating solar wind structures currently measured by both techniques for forecasting Earth arrival.',
    ],
    links: [
      { label: 'Presentation slides', href: 'https://scloud.boulder.swri.edu/index.php/s/gLNrKp6EstaPEYo', size: '50 MB' },
      { label: 'Conference website', href: 'https://cospar2026.org/' },
      punchArchive,
    ],
  },
  {
    conference: '46th COSPAR Scientific Assembly', location: 'Florence, Italy', date: 'August 7, 2026', time: '16:20–16:30', venue: '',
    type: 'Oral presentation', session: 'E2.4 — Solar Jets, CMEs, and Associated EUV Waves',
    ids: ['Presentation ID E2.4-0045-26', 'Abstract tracking ID 40311'],
    title: 'The Search for Solar Jetting in Parker WISPR Data in Order to Determine the Extents of Their Total Composition of the Solar Wind',
    authors: 'Unity Listiak, Bernard Jackson, Andrew Buffington, Eric Chen, Sam Nasri, Alphonse Sterling',
    abstract: [
      'Small jets are nearly ubiquitous across the solar surface and occur regularly over the Sun and throughout the solar cycle, and one interesting idea from several recent observational studies is that there are enough small jets to energize and fill most of the solar wind [Raouafi et al. 2023 doi: 10.3847/1538-4357/acaf6c; Chitta et al., 2023, doi: 10.1126/science.ade5801]. The largest solar jet ejecta viewed in the Solar Dynamics Observatory/Atmospheric Imaging Assembly (SDO/AIA) are possible to distinguish individually and can be traced outward from the solar surface into the heliosphere [Yu et al., 2016, doi: 10.1002/2016JA022503]. The X-Ray bright flashes associated with solar jetting have been observed in the Hinode X-Ray Telescope and used to determine the energy of many events. These values were used to extrapolate from the highest down to the lowest intensity jets and integrate the contribution to the solar wind energy and associated mass from all the jets. This indicated that the smallest jets are insufficient to provide a large fraction of the solar wind outflow for either energy or mass [Yu et al., 2014, doi: 10.1088/0004-637X/784/2/166].',
      'However, this question is still an open one with different kinds of small-scale jetting now known from more examples such as the previously mentioned small jet observations as well as “inconspicuous jets” which were found first from jet-like Doppler outflows and then matched to faint-but-confirmed jet events in AIA images [Sterling et al., 2022, doi: 10.3847/1538-4357/ac9960]. Previous statistical studies have found matching levels of activity between solar jets and switchbacks in the solar wind as seen by the Parker Magnetometer [Bizien et al., 2025, doi: 10.1051/0004-6361/202452140] but a direct causal correlation between jets on the solar surface and dense patches in the solar wind has not yet been achieved. Far better tools are now at our disposal to learn jetting ejected mass and energies from Parker Solar Probe WISPR data. In this ongoing study we can now determine these characteristics of the largest of the jetting events using time-dependent 3-D reconstructions [Jackson et al., 2020, doi: 10.3389/fspas.2020.568429] of Parker data to within three solar radii of the solar surface. This allows for better analysis of the largest events, which when extrapolated to zero as in Yu et al., [2014, doi: 10.1088/0004-637X/784/2/166], now give a more precise estimate of the extent to which jetting events can completely populate and extend outward into the solar wind to provide its total energy and mass as mesoscale structure [Viall et al., 2021, doi: 10.3389/fspas.2021.735034].',
    ],
    links: [
      { label: 'Abstract PDF', href: '/downloads/cospar-2026-solar-jets.pdf' },
      { label: 'COSPAR abstract portal', href: 'https://www.cospar-assembly.org/' },
    ],
  },
  {
    conference: '46th COSPAR Scientific Assembly', location: 'Florence, Italy', date: 'August 8, 2026', time: '12:10–12:25', venue: '',
    type: 'Oral presentation', session: 'D3.7 — Plasma Transport across Magnetospheric Boundaries',
    ids: ['Presentation ID D3.7-0013-26', 'Abstract tracking ID 40193'],
    title: 'A Kp Forecast to Five Days in Advance From Solar Surface Extrapolated GSM Component Fields and Heliospheric-Derived Velocity and Density',
    authors: 'Bernard Jackson, Andrew Buffington, Eric Chen, Sam Nasri',
    abstract: [
      'Our UCSD group now provides a Kp forecast up to five days ahead of the current time with a 70% chance of an occurrence rate to predict geomagnetic storms from a Kp enhancement greater than 5. We provide this from first principles (Newell et al., doi: 10.1029/2006JA012015) using a machine learning tool and a prediction of GSM magnetic field components, velocity, and density. This forecast is currently made available on the UCSD website https://ips.ucsd.edu and to the NASA Goddard Community Coordinated Modeling Center. Our automatic system operates using near-Earth spacecraft measurements and Interplanetary Scintillation (IPS) data from existing world radio sites provides the density and velocity forecasts. Magnetic fields using Global Oscillation Network (GONG) data sets provide GSM fields at Earth extrapolated outward from the solar surface. We have known since 2018 (Jackson et al., doi: 10.1029/2018SW002098) that we were able to forecast GSM Bz fields many days ahead. However, since the summer of 2024 our machine learning tool has been used to provide the high Kp correlation with geomagnetic storms in advance of our observations. We show past examples of real time forecasts in this presentation.',
    ],
    links: [
      { label: 'Abstract PDF', href: '/downloads/cospar-2026-kp-forecast.pdf' },
      ipsWebsite,
    ],
  },
  {
    conference: 'UK Space Weather & Space Environment Meeting IV (UKSWSE IV)', location: 'Newcastle upon Tyne, United Kingdom', date: 'September 14, 2026', time: '16:00–17:30', venue: 'CCE — Foyer, Café & Lecture Breakout',
    type: 'Poster presentation', session: '', ids: ['Presentation ID P37'],
    title: 'Whole Sky Visualization of Heliospheric Solar Wind Structure Down to Mesoscale Sizes',
    authors: 'B. Jackson, N. Smith, M. Bracamontes, S. Gocan, E. Chen, S. Nasri, U. Listiak, V. Tattala, B. Pieczynski, G. Mohandas, N. Kolte, T. Yoshino',
    abstract: [
      'Here we provide a MetaQuest viewing platform to depict solar wind structure that immerses the observer into the heliosphere allowing its visualization from any perspective. Over many years UCSD’s iterative time-dependent three-dimensional (3-D) reconstruction program has characterized heliospheric topology throughout the inner heliosphere based on interplanetary scintillation (IPS) and Thomson scattering brightness observations. We now provide time-dependent, high-resolution, 3-D reconstruction analyses of the inner heliosphere to mesoscale sizes from the NASA STEREO, and Small Explorer Polarimeter to Unify the Corona and Heliosphere (PUNCH) Wide Field Imager Data. These analyses provide accurate density amplitudes and speeds of solar wind structures at any location within the volume as recorded by in-situ monitors. Near Earth our 3-D reconstructed densities at one-hour cadences, can provide latitude and longitude resolutions of less than two degrees, and solar distance resolutions of 0.02 AU. Our current system has been used to reconstruct Coronal Mass Ejections (CMEs), corotating structures, and their shock responses in great detail. The analyses can be extrapolated outward to provide global models beyond the orbit of Mars. Visualizations of the solar wind structure become difficult since solar wind structures cover the whole sky and often extend back to the Sun from any point within the global volume. Beyond a depiction of which structures arrive at any point in the inner heliosphere, the morphology of different structures gives clues into their solar origin, interactions, expansion, and the forces that cause their outward acceleration. Several examples from known solar wind events will be shown.',
    ],
    links: [
      { label: 'Presentation material', href: 'https://scloud.boulder.swri.edu/index.php/s/2PRQe8Y7mSYkAXt', size: '7.8 MB' },
      { label: 'Visualization video', href: 'https://scloud.boulder.swri.edu/index.php/s/J9w8QTnBYfRrbXa', size: '2.4 GB' },
      ukswseAbstractBook,
    ],
  },
  {
    conference: 'UK Space Weather & Space Environment Meeting IV (UKSWSE IV)', location: 'Newcastle upon Tyne, United Kingdom', date: 'September 16, 2026', time: '14:00–15:00', venue: 'CCE — TLT 003',
    type: 'Oral presentation', session: '', ids: [],
    title: 'UK LOFAR and ISEE, Japan IPS Data Used with the NASA PUNCH Wide Field Imager Data for Space Weather Forecasting',
    authors: 'B. Jackson, E. Chen, S. Nasri, U. Listiak, V. Tattala, M. Bisi, R. Fallows, O. Chang, D. Barnes, K. Iwai, K. Fujiki, E. Henley, S. Gonzi, D. Jackson',
    abstract: [
      'Over many years, the University of California San Diego (UCSD) has used interplanetary scintillation (IPS) data in an iterative time dependent three-dimensional (3-D) reconstruction program that characterizes solar wind topology throughout the inner heliosphere. This is now available from two partners in the World-Wide IPS Stations (WIPSS) network as data from the LOFAR UK system and from ISEE, Japan. We now combine the velocity analyses from WIPSS to provide the outward flow of heliospheric structures with the NASA Small Explorer Polarimeter to Unify the Corona and Heliosphere (PUNCH) Wide Field Imager (WFI) images. The project is put together in an automatic system, to reconstruct solar wind density structure in 3-D over time with relatively high resolution compared to current IPS data. These analyses can use a special type of image from PUNCH that will be supplied to the US National Oceanographic and Atmospheric Administration with low latency.',
      'Using these images, UCSD has produced a system that removes the major remnants of stellar signals and stray light from the WFI images. This data combined with WIPSS observations, now shows exquisitely detailed results. The analysis can be used to make forecasts of solar wind density and velocity arrival several days in advance of their presence at Earth. Here we will show examples of the time dependent 3-D analysis for PUNCH- and IPS- observed coronal mass ejections (CMEs) and the background solar wind in comparison with plasma in-situ measurements from different interplanetary spacecraft. These analyses are also available on the UCSD website: https://stereo.ucsd.edu/PUNCH.',
    ],
    links: [
      { label: 'Presentation slides', href: 'https://scloud.boulder.swri.edu/index.php/s/qRqiMZAYakpFkYD', size: '39.4 MB' },
      ukswseAbstractBook,
      punchWebsite,
    ],
  },
  {
    conference: 'European Space Weather Week 2026 (ESWW 2026)', location: '', date: 'November 6, 2026', time: '', venue: '',
    type: 'Oral presentation', session: 'OTH1 — Validation of Space Weather Models, Forecasts, and Services: From Research to Operations', ids: [],
    title: 'Space Weather Forecasting Using NASA PUNCH Wide Field Imager and WIPSS Data',
    authors: 'Bernard Jackson, Eric Chen, Sam Nasri, Unity Listiak, Vishwas Tattala, Kazumasa Iwai, Ken\'ichi Fujiki, Mario Mark Bisi, Richard Fallows, Craig Deforest, Sarah Gibson, Punch Team',
    abstract: [
      'The University of California San Diego (UCSD) has an iterative time dependent three-dimensional (3-D) reconstruction program that characterizes solar wind topology throughout the inner heliosphere. By editing the NASA Small Explorer Polarimeter to Unify the Corona and Heliosphere (PUNCH) heliospheric images in an automatic processing system, we now use these data to reconstruct solar wind density structure in 3-D over time with relatively low latency and high resolution. After obtaining images from PUNCH supplied to the US National Oceanographic and Atmospheric Administration, and by removing the major remnants of stellar signals and stray light, these data combined with interplanetary scintillation (IPS) observations, show exquisitely detailed results. Recent innovations using this system give analyses that can be set to the spherical resolutions desired and now combine the PUNCH data with World-Wide IPS Stations (WIPSS) networking data from ISEE, Japan, and the LOFAR UK system to provide outward flow velocities. The analyses make forecasts of solar wind density and velocity arrival several days in advance of their presence at Earth and continue to update as features within the solar wind get closer. Here we will show examples of the time dependent 3-D analysis for PUNCH- and IPS- observed coronal mass ejections (CMEs) and the background solar wind in comparison with plasma in-situ measurements from different interplanetary spacecraft. These analyses are also available in near real time on the UCSD website: https://stereo.ucsd.edu/PUNCH.',
    ],
    links: [
      { label: 'Official abstract book, page 190', href: 'https://esww.aeronomie.be/UploadDir/ORAL_PRESENTATIONS.pdf#page=190' },
      punchWebsite,
    ],
  },
  {
    conference: 'American Geophysical Union Annual Meeting 2026 (AGU26)', location: '', date: 'December 2026', time: '', venue: '',
    type: 'Poster presentation', session: '', ids: ['Abstract ID 2095467'],
    title: 'Interplanetary Scintillation Data and Thomson Scattering Forecasts of Transient Solar Wind Structures',
    authors: 'Bernard V. Jackson, Unity Listiak, Sam Nasri, Eric Chen, Andrew Buffington, Mario Mark Bisi, David Webb',
    abstract: [
      'UCSD’s analysis group provides time-dependent three-dimensional (3-D) reconstructions of heliospheric transient solar wind structures using interplanetary scintillation (IPS) in forecast timing at resolution times of days to as frequently as six hours. Because the Polarimeter to UNify the Corona and Heliosphere (PUNCH) Small Explorer Imager data are available as Thomson-scattering image pixels to 45 degrees elongation every 8 minutes, this greater amount data allows far higher resolutions. However, both systems have advantages and disadvantages for forecasting solar wind CMEs and corotating structure arrival at Earth. For instance, IPS has a better capability of viewing the scintillation level than Thomson scattering as a proxy for density that comes directly toward the observer and a proxy for velocity, and these values are nearly the only signal in the sky. The IPS data can also be available within minutes of a given source being viewed, but unfortunately this information is predicated by point source location and numbers that allow information close to the Sun generally only at midday from one Earth longitude. Although PUNCH has far more lines in a cone from each image pixel and a more direct relationship of brightness and/or polarization brightness to density for transient solar wind structures, these data require a fast down-link capability from the satellite. Then their processing takes large amounts of computer resources to rid them of the many heliospheric unwanted noise sources (stray light, zodiacal light, stars, aurora). This presentation will discuss these items with examples from both the IPS and PUNCH data for specific time intervals of interest during some of the well-known CMEs and corotating structures present. We will also show samples of these time periods as if they were forecast up to five days ahead of the computer run time for CMEs and corotating structures from mid-2025 onward.',
    ],
    links: [],
  },
  {
    conference: 'American Geophysical Union Annual Meeting 2026 (AGU26)', location: '', date: 'December 2026', time: '', venue: '',
    type: 'Poster presentation', session: '', ids: ['Abstract ID 2095723'],
    title: 'Solar Jets Viewed in Parker WISPR Data and Their Contribution to the Composition of the Solar Wind',
    authors: 'Unity Listiak, Bernard V. Jackson, Alphonse Sterling, Eric Chen',
    abstract: [
      'Small jets are nearly ubiquitous across the solar surface and occur regularly over the Sun and throughout the solar cycle, and one interesting idea from several recent observational studies is that there are enough small jets to energize and fill most of the solar wind [Raouafi et al. 2023; Chitta et al., 2023]. The largest solar jets viewed in the Solar Dynamics Observatory/Atmospheric Imaging Assembly are possible to distinguish individually and can be traced outward from the solar surface into the heliosphere [Yu et al., 2016]. The X-Ray bright flashes associated with solar jetting have been observed in the Hinode X-Ray Telescope and used to determine the energy of many events. These values were used to extrapolate from the highest down to the lowest intensity jets and integrate the jetting contribution to the solar wind energy and associated mass from all the jets. This indicated that the smallest jets are insufficient to provide a large fraction of the solar wind outflow for either energy or mass [Yu et al., 2014].',
      'However, this question is still an open one with different kinds of small-scale jetting now known from more examples such as the previously mentioned small jet observations as well as “inconspicuous jets” [Sterling et al., 2022]. From previous statistical studies and others, it is suspected that jets are the source of the structure and switchbacks seen in Parker Solar Probe [Bizien et al., 2025; Sterling & Moore, 2020], but a direct causal correlation between jets on the solar surface and dense patches propagating in the solar wind needs to be achieved to confirm this. Far better tools are now at our disposal to learn jetting ejected mass and energies from Parker Solar Probe WISPR data. For the first time we trace large jetting events from the solar surface to transient dense patches in the solar wind as seen in time-dependent 3-D reconstructions [Jackson et al., 2020] to within three solar radii of the solar surface using Parker Solar Probe WISPR data. This allows for better analysis of the largest events, which when extrapolated to zero as in Yu et al., [2014], can now give a more precise estimate of the extent to which jetting events can completely populate and extend outward into the solar wind to provide its total energy and mass.',
    ],
    links: [],
  },
];

export const experience = [
  { date: 'Sep 2026–present', organization: 'Lawrence Berkeley Lab', team: 'Lazuli Space Observatory', role: 'Undergraduate Researcher', description: 'Modeling spacecraft vibration and how it affects telescope image quality and wavefront sensing, using dLux/JAX optical models to apply measured pointing jitter to simulated star images and analyze reaction-wheel disturbances.', state: 'In progress', href: '/work/lazuli/' },
  { date: 'Sep 2026–present', organization: 'UC Berkeley', team: 'UltraViolet EXplorer (UVEX)', role: 'Undergraduate Researcher', description: 'Mapping UV transient duration–luminosity phase space from literature data, starting with Swift/UVOT observations of supernovae, to identify underexplored discovery regions for UVEX.', state: 'In progress', href: '/work/uvex/' },
  { date: 'Sep 2026–present', organization: 'Space Enterprise at Berkeley', team: '', role: 'Avionics & Simulation Engineer', description: 'Built a Python pipeline that extracts RASAero and OpenRocket geometry into a standardized CSV for the team’s 6DOF simulations, and updated the CFC flight-computer firmware to support a new ADC for pressure-transducer data.', state: 'In progress', href: '/work/space-enterprise/' },
  { date: 'Jun–Aug 2026', organization: 'NASA Goddard', team: 'Roman Space Telescope', role: 'Integrated Modeling Intern', description: 'Simulation monitoring, structural dynamics, and jitter analysis for telescope modeling workflows.', href: '/work/roman/' },
  { date: 'Oct 2025–present', organization: 'UC San Diego', team: 'Astrophysics research', role: 'Undergraduate Researcher', description: 'Geomagnetic forecasting, solar-wind research, and scientific data pipelines.', state: 'In progress', href: '/work/heliophysics/' },
  { date: 'Jun–Sep 2025', organization: 'Tsinghua University', team: 'Astrophysics research', role: 'Research Intern', description: 'Began the H I shell detection project, developing a machine-learning pipeline for radio astronomy data.', href: '/work/hi-shells/' },
  { date: 'Jun–Sep 2025', organization: 'Foxit Software', team: '', role: 'LLM Integration Intern', description: 'Connected language models with APIs and evaluated multistep tool workflows.', href: '/work/foxit/' },
];

export const repositories = [
  { name: 'HIShell', href: 'https://github.com/Ericturnip/HIShell', description: 'H I shell detection & catalog analysis', private: false },
  { name: 'kp-index-forecasting', href: 'https://github.com/Ericturnip/kp-index-forecasting', description: 'Kp estimation from solar-wind drivers', private: false },
  { name: 'SolarResearch', href: 'https://github.com/Ericturnip/SolarResearch', description: 'PUNCH data-processing pipeline', private: false },
];
