// Everything on the homepage that isn't a post lives here.
// Months are "YYYY-MM". Photos point at public/thumbs (see scripts/thumbs.mjs).

export type Photo = {
  month: string;
  src: string;
  alt: string;
  caption: string;
  href?: string;
};

// The "making" column: photos, filed under the month they belong to.
export const making: Photo[] = [
  { month: '2026-09', src: '/thumbs/apartment-view.webp', alt: 'Sunset over rooftops from the Lower Haight apartment', caption: 'lower haight, from the window', href: '/now' },
  { month: '2026-01', src: '/thumbs/dec.webp', alt: 'A murmuration of starlings against a blue sky', caption: 'starlings, rome', href: '/now' },
  { month: '2025-12', src: '/thumbs/final1.webp', alt: 'Two glazed bowls, one green, one dark blue speckled', caption: 'glazed, turning earth', href: '/posts/pottery' },
  { month: '2025-12', src: '/thumbs/final2.webp', alt: 'A small green and ochre bowl held in a hand', caption: 'pottery logs', href: '/posts/pottery' },
  { month: '2025-11', src: '/thumbs/nov-lino.webp', alt: 'Blue linocut of a jug and bowls drying on a line', caption: 'linocut, drying', href: '/now' },
  { month: '2025-11', src: '/thumbs/nov-view.webp', alt: 'An Oxford college lawn at golden hour', caption: 'oxford, autumn', href: '/now' },
  { month: '2025-07', src: '/thumbs/lino1.webp', alt: 'Black linocut of a garden behind an Oxford building', caption: 'from the gallery', href: '/posts/gallery' },
  { month: '2025-07', src: '/thumbs/DSCF6929.webp', alt: 'Friends crowded into a boat', caption: 'summer in london', href: '/now' },
  { month: '2025-04', src: '/thumbs/_DSC0902.webp', alt: 'A crowded room at an Ensemble event', caption: 'ensemble', href: 'https://ensemble.rodeo' },
];

// The "notes" column: short lines from the /now page.
export const notes: { month: string; text: string; href?: string }[] = [
  { month: '2026-09', text: 'graduated, moved to a new city, started a new job, and figuring it all out again.', href: '/now' },
  { month: '2026-01', text: 'the murmuration of starlings in rome.', href: '/now' },
  { month: '2025-11', text: 'back to cold, autumnal, academic oxford.', href: '/now' },
  { month: '2025-07', text: 'building granola, taking pottery classes, learning design, building up this site.', href: '/now' },
  { month: '2025-04', text: 'bringing maker/hackathon culture to oxford, and the uk.', href: '/now' },
];

// "elsewhere": links out, with a photo if there is one.
export const elsewhere: { title: string; href: string; note: string; img?: string; alt?: string }[] = [
  { title: 'Folly', href: 'https://www.follymagazine.org/', note: 'a magazine', img: '/thumbs/folly2.webp', alt: 'Reading an issue of Folly' },
  { title: 'Cirque Calder', href: 'https://en.wikipedia.org/wiki/Cirque_Calder', note: 'a wire circus' },
  { title: 'Fondation Maeght', href: 'https://en.wikipedia.org/wiki/Fondation_Maeght', note: 'a museum in the hills' },
  { title: 'Der Blaue Reiter', href: 'https://en.wikipedia.org/wiki/Der_Blaue_Reiter', note: 'a group of painters' },
  { title: 'Pocket Melody', href: 'https://www.mixcloud.com/oxideradio_live/pocket-melody-3-26-february-2026/', note: 'spiritual jazz, oxide radio' },
];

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
