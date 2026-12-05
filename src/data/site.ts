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
    <p>in the bay area, i've loved having so many of my people at arms reach, exploring the printmaking scene, setting up a new apartment in lower haight with three friends (look at that view!), and all the things that you should do while listening to <a href="https://www.nts.live/shows/harriet-brown/episodes/harriet-brown-15th-may-2026">this</a>.</p>` },
  { month: '2026-01', date: '04.01.2026', html: `
    <p>happy new year!</p>
    <p>the murmuration of starlings in Rome was one of the most memorable natural phenomena i've gotten to witness. ${thumb('/thumbs/dec.webp', 'A murmuration of starlings against a blue sky')}</p>
    <p>the birds focus on matching only a few of their neighbours, and end up forming these beautiful, scintillating, abstract shapes in the sky, without even knowing it.</p>` },
  { month: '2025-11', date: '03.11.2025', html: `
    <p>back to cold, autumnal, academic Oxford: it's beautiful here :^) ${thumb('/thumbs/nov-view.webp', 'An Oxford college lawn at golden hour')}</p>
    <p>my favourite course right now is <a href="https://www.cs.ox.ac.uk/teaching/courses/2024-2025/co/">combinatorial optimisation</a>. i'm also doing a research project on models for hypothesis generation for genetic perturbation studies.</p>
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

// Neighbours, shown as their favicons. `icon` overrides the one found on their site.
export const friends: { name: string; href: string; icon?: string }[] = [
  { name: 'Jasmine', href: 'https://jasminexli.com' },
  { name: 'Lydia', href: 'https://lydianottingham.substack.com', icon: 'https://substackcdn.com/image/fetch/$s_!1Gr1!,w_80,h_80,c_fill,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F6ab91260-29d0-4b0c-8b0f-0f3959283036_574x574.png' },
  { name: 'Jason', href: 'https://jason.ml' },
  { name: 'Nick', href: 'https://marsh.blue' },
  { name: 'Helena', href: 'https://helenatran.com' },
  { name: 'Miles', href: 'https://mkodama.org' },
  { name: 'Eric', href: 'https://ericyrhuang.com' },
  // her site draws its ':)' favicon with JavaScript, so it's redrawn here
  { name: 'Nevedhaa', href: 'https://nevedhaa.com', icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ctext x='32' y='38' font-family='sans-serif' font-weight='bold' font-size='52' text-anchor='middle' dominant-baseline='middle'%3E:)%3C/text%3E%3C/svg%3E" },
  { name: 'Agniv', href: 'https://agniv.me' },
  { name: 'Faye', href: 'https://fayewrites.substack.com', icon: 'https://substackcdn.com/image/fetch/$s_!r9jn!,w_176,h_176,c_fill,f_webp,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9e2552a8-49f5-4fad-8f52-f6603b67e6fb_3024x3024.jpeg' },
  { name: 'Skye', href: 'https://skrambles.com' },
  // no favicon on her site; an italic 'a' in the spirit of it
  { name: 'Ananya', href: 'https://ananya.ink', icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ctext x='32' y='34' font-family='Playfair Display, Georgia, serif' font-style='italic' font-size='60' text-anchor='middle' dominant-baseline='middle'%3Ea%3C/text%3E%3C/svg%3E" },
  { name: 'Luke', href: 'https://ll12378400.substack.com', icon: 'https://substackcdn.com/image/fetch/$s_!7FPR!,w_80,h_80,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F158dd7de-e0a0-4c2c-9b21-2dbe089e79ef_2252x4000.jpeg' },
  { name: 'Kenneth', href: 'https://sunken.fyi' },
];

export const listening = {
  label: 'Harriet Brown, NTS, 15 May 2026',
  href: 'https://www.nts.live/shows/harriet-brown/episodes/harriet-brown-15th-may-2026',
};

export const SUBSTACK = 'https://malaikaaiyar.substack.com';
export const EMAIL = 'mailto:malaika.aiyar@gmail.com';
