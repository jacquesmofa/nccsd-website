/**
 * Which content files appear in the two website editors (Pages CMS + Sveltia at /admin),
 * under which heading, with friendly labels. Field TYPES are worked out from the JSON itself
 * by scripts/cms-config.mjs. Adding content: new src/content/<...>.json (top level must be an
 * object) → entry below → "npm run cms:config" → commit all.
 */
export const SITE = {
  url: 'https://nigeriancanadiancommunitysportdevelopment.com',
  repo: 'jacquesmofa/nccsd-website',
  logo: '',
};

export const GROUPS = [
  { name: 'often', label: '1. Things that change often (gallery, food programme)' },
  { name: 'settings', label: '2. Organisation, contact details, menu, Google' },
  { name: 'pages', label: '3. Page text and photos' },
];

export const ENTRIES = [
  { group: 'often', name: 'gallery', label: 'Photo gallery (albums and photos)', file: 'src/content/gallery.json',
    description: 'Add photos to an album or add a new album. Use real programme photos; remove the stock ones as you go.' },
  { group: 'often', name: 'food', label: 'Kick Out Hunger page', file: 'src/content/pages/food.json' },
  { group: 'often', name: 'programs', label: 'Programs (the five programmes)', file: 'src/content/pages/programs.json' },

  { group: 'settings', name: 'site', label: 'Organisation, contact details, social links, donations', file: 'src/content/site.json',
    description: 'Used on every page. Leave a line empty to hide it. Social links appear once they have an address.' },
  { group: 'settings', name: 'nav', label: 'Menu', file: 'src/content/layout/nav.json' },
  { group: 'settings', name: 'footer', label: 'Footer', file: 'src/content/layout/footer.json' },
  { group: 'settings', name: 'seo', label: 'Google and sharing: page titles, descriptions, pictures', file: 'src/content/seo.json',
    description: 'What Google, Facebook, WhatsApp and LinkedIn show. Titles under 65 characters, descriptions 120–160.' },

  { group: 'pages', name: 'home', label: 'Home page', file: 'src/content/pages/home.json' },
  { group: 'pages', name: 'about', label: 'About', file: 'src/content/pages/about.json' },
  { group: 'pages', name: 'involved', label: 'Get involved', file: 'src/content/pages/involved.json' },
  { group: 'pages', name: 'contact', label: 'Contact page', file: 'src/content/pages/contact.json' },
  { group: 'pages', name: 'gallery-page', label: 'Gallery page (headings)', file: 'src/content/pages/gallery.json' },
  { group: 'pages', name: 'privacy', label: 'Privacy policy', file: 'src/content/pages/privacy.json' },
  { group: 'pages', name: 'notfound', label: 'Page not found (404)', file: 'src/content/pages/notfound.json' },
];

export const FIELD_HINTS = {
  hero: { label: 'Top of the page' },
  kicker: { label: 'Small label above the heading' },
  heading: { label: 'Heading' },
  title: { label: 'Title' },
  text: { label: 'Text', type: 'text' },
  image: { label: 'Photo', description: 'Wide landscape photo. Upload, or paste a Cloudinary address.' },
  imageAlt: { label: 'Photo description (read aloud to blind visitors)' },
  photos: { label: 'Photos' },
  src: { label: 'Photo', type: 'image' },
  alt: { label: 'Photo description' },
  albums: { label: 'Albums' },
  slug: { label: 'Web address name', description: 'Lower case, words joined by dashes, e.g. summer-camp-2026. Do not change once published.' },
  note: { label: 'Small note' },
  contact: { label: 'Contact details' },
  web3formsKey: { label: 'Web3Forms access key', description: 'From web3forms.com (free). Empty = forms open the visitor\'s email app.' },
  socials: { label: 'Social media links', description: 'Paste the full https:// address. Empty = hidden.' },
  url: { label: 'Address (https://…)' },
  icon: { label: 'Icon name', description: 'Remix icon name, e.g. ri-facebook-fill' },
  items: { label: 'Items' },
  pages: { label: 'Pages' },
  path: { label: 'Page address', description: 'e.g. /about. Do not change.' },
  description: { label: 'Description', type: 'text' },
  summary: { label: 'Short summary', type: 'text' },
  outcome: { label: 'Result / outcome', type: 'text' },
  details: { label: 'What it includes' },
  show: { label: 'How many to show on the home page' },
  videos: { label: 'Videos', description: 'Short clips uploaded to Cloudinary. They load only when a visitor presses play.' },
  video: { label: 'Video address (Cloudinary .mp4)', type: 'string', description: 'Paste the full https://res.cloudinary.com/.../video/upload/... .mp4 address.' },
  cover: { label: 'Cover picture taken at (seconds into the clip)' },
  reel: { label: 'Video section' },
  playLabel: { label: 'Play button text (read aloud)' },
  videosLabel: { label: 'Word after the number of videos' },
  paragraphs: { label: 'Paragraphs', itemName: 'paragraph' },
  bio: { label: 'Short biography', type: 'text' },
  photo: { label: 'Photo', type: 'image' },
};
