// Everything on the homepage that isn't a post lives here.
// Months are "YYYY-MM". Photos point at public/thumbs (see scripts/thumbs.mjs).

// A one-line-tall photo that opens bigger on hover. Use inside text.
export const thumb = (src: string, alt = '') =>
  `<span class="i"><img class="sm" src="${src}" alt="${alt}" /><img class="big" src="${src}" alt="" aria-hidden="true" loading="lazy" /></span>`;

export type Photo = {
  month: string;
  src?: string; // leave out for a link with no picture
  alt?: string;
  caption: string;
  href?: string;
};

// The "making" column: photos, filed under the month they belong to.
export const making: Photo[] = [
  { month: '2025-12', src: '/thumbs/final1.webp', alt: 'Two glazed bowls, one green, one dark blue speckled', caption: 'glazed, turning earth', href: '/posts/pottery' },
  { month: '2025-12', src: '/thumbs/final2.webp', alt: 'A small green and ochre bowl held in a hand', caption: 'pottery logs', href: '/posts/pottery' },
  { month: '2025-11', src: '/thumbs/nov-lino.webp', alt: 'Blue linocut of a jug and bowls drying on a line', caption: 'linocut, drying' },
  { month: '2025-07', src: '/thumbs/lino1.webp', alt: 'Black linocut of a garden behind an Oxford building', caption: 'linocut' },
  { month: '2026-02', caption: 'pocket melody, on oxide radio ↗', href: 'https://www.mixcloud.com/oxideradio_live/pocket-melody-3-26-february-2026/' },
  { month: '2026-02', src: '/thumbs/folly2.webp', alt: 'Reading an issue of Folly', caption: 'folly ↗', href: 'https://www.follymagazine.org/' },
  { month: '2025-04', src: '/thumbs/_DSC0902.webp', alt: 'A crowded room at an Ensemble event', caption: 'ensemble', href: 'https://ensemble.rodeo' },
];

// The "notes" column: the old /now page, word for word. `date` is kept for reference, not shown.
export const notes: { month: string; date: string; html: string }[] = [
  { month: '2026-09', date: '07.09.2026', html: `
    <p>wow it's been a long time since i've done one of these, because life has been moving so fast! i graduated, moved to a new city, started a new job, and i'm figuring it all out again. ${thumb('/thumbs/apartment-view.webp', 'Sunset over rooftops from the Lower Haight apartment')}</p>
    <p>in the bay area, i've loved having so many of my people at arms reach, exploring the printmaking scene, setting up a new apartment in lower haight with three friends (look at that view!), and all the things that you should do while listening to <a href="https://www.nts.live/shows/harriet-brown/episodes/harriet-brown-15th-may-2026">this</a>.</p>
    <blockquote>Downtempo and R&amp;B for walking high in the golden hour sun, studying the city from a distance, and lightly reflecting on the evolution of all your various connections.</blockquote>` },
  { month: '2026-01', date: '04.01.2026', html: `
    <p>happy new year!</p>
    <p>the murmuration of starlings in Rome was one of the most memorable natural phenomena i've gotten to witness. ${thumb('/thumbs/dec.webp', 'A murmuration of starlings against a blue sky')}</p>
    <p>the birds focus on matching only a few of their neighbours, and end up forming these beautiful, scintillating, abstract shapes in the sky, without even knowing it.</p>
    <p>also i left all my work behind for the first time in a long time. and the food was realllyyyyy good!</p>
    <p>relevant to this site: i'm trying to write a post a week this year. if i'm silent for more than 2 weeks, yell at me!!</p>` },
  { month: '2025-11', date: '03.11.2025', html: `
    <p>back to cold, autumnal, academic Oxford: it's beautiful here :^) ${thumb('/thumbs/nov-view.webp', 'An Oxford college lawn at golden hour')}</p>
    <p>my favourite course right now is <a href="https://www.cs.ox.ac.uk/teaching/courses/2024-2025/co/">combinatorial optimisation</a>. i'm also doing a research project on models for hypothesis generation for genetic perturbation studies: post on this coming soon!</p>
    <p>focusing on writing (on here!) and making things (as opposed to running events and stuff. main hobbies are gym and lino as usual, but i'm also getting back into acoustic guitar, running, cooking more creatively.</p>` },
  { month: '2025-07', date: '21.07.2025', html: `
    <p>building <a href="https://granola.ai/">granola</a>, taking pottery classes, learning design, building up this site.</p>
    <p>spending summer in London with family and friends, enjoying routine. ${thumb('/thumbs/DSCF6929.webp', 'Friends crowded into a boat')}</p>` },
  { month: '2025-04', date: '23.04.2025', html: `
    <p>bringing maker/hackathon culture to Oxford, and the UK, by running weekly co-working sessions at <a href="https://orchard.day">[orchard]</a> and by organising <a href="https://ensemble.rodeo">Ensemble</a> ${thumb('/thumbs/_DSC0355.webp', 'An Oxford street')}</p>
    <p>finishing my second year of university</p>
    <p>making a large multicolour lino print, thinking about mediums of sharing information for more efficient learning</p>` },
];

// "elsewhere" is an are.na channel, pulled at build time.
// Put the channel's slug here (the last part of its are.na URL). Empty = section hidden.
export const ARENA_CHANNEL = 'elsewhere-msu8c1se7fq';
export const ARENA_URL = 'https://www.are.na/malaika-aiyar/elsewhere-msu8c1se7fq';

// The box next to the bio. Plain text or a little HTML.
export const nowBanner = 'graduated, moved to a new city, started a new job, and figuring it all out again.';

// Shown in the bottom bar with a live clock.
export const here = { city: 'San Francisco', timeZone: 'America/Los_Angeles' };

export const friends: { name: string; href: string }[] = [
  ['jasminexli.com', 'https://jasminexli.com'],
  ['lydia.ml', 'https://lydia.ml'],
  ['jason.ml', 'https://jason.ml'],
  ['marsh.blue', 'https://marsh.blue'],
  ['sunkht.xyz', 'https://sunkht.xyz'],
  ['helenatran.com', 'https://helenatran.com'],
  ['mkodama.org', 'https://mkodama.org'],
  ['ericyrhuang.com', 'https://ericyrhuang.com'],
  ['nevedhaa.com', 'https://nevedhaa.com'],
  ['agniv.me', 'https://agniv.me'],
  ['fayewrites', 'https://fayewrites.substack.com'],
].map(([name, href]) => ({ name, href }));

export const glossary: { term: string; text: string; href?: string }[] = [
  { term: 'lakewatch', text: 'the day job. security for the agentic era.', href: 'https://www.databricks.com/product/lakewatch' },
  { term: 'orchard', text: 'weekly co-working sessions for makers in oxford.', href: 'https://orchard.day' },
  { term: 'ensemble', text: 'a gathering of makers in the uk.', href: 'https://ensemble.rodeo' },
  { term: 'trimming', text: 'see pottery logs.', href: '/posts/pottery' },
];

export const listening = {
  label: 'Harriet Brown, NTS, 15 May 2026',
  href: 'https://www.nts.live/shows/harriet-brown/episodes/harriet-brown-15th-may-2026',
};

export const SUBSTACK = 'https://malaikaaiyar.substack.com';
export const EMAIL = 'mailto:malaika.aiyar@gmail.com';
