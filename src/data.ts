export interface WorkItem {
  client: string;
  sector: string;
  film: string;
  runtime: string;
  format: string;
  year: string;
  result: string;
  tone: 'amber' | 'bone' | 'rust' | 'sage';
}

export interface PackageTier {
  id: string;
  name: string;
  slate: string;
  basePrice: number;
  cutdownAddOn: number;
  runtime: string;
  delivery: string;
  includes: string[];
  featured?: boolean;
}

export interface Faq {
  question: string;
  answer: string;
}

export const deliverables: string[] = [
  'Hero launch film',
  '60s product cut',
  '15s paid-social edits',
  'Founder on-camera',
  'App Store preview',
  'Investor teaser',
  'Captions & subtitles',
  'Thumbnail stills',
];

export const work: WorkItem[] = [
  {
    client: 'Northloop',
    sector: 'EV charging, Series A',
    film: 'A charger that finds you — night drive through a sleeping city, one amber cable of light.',
    runtime: '01:12',
    format: '16:9 · 9:16 · 1:1',
    year: '2026',
    result: 'Waitlist signups tripled in launch week; film reused in their Series B deck opener.',
    tone: 'amber',
  },
  {
    client: 'Paperplane Health',
    sector: 'Remote care, seed',
    film: 'A paper plane crosses three homes at dawn, carrying a prescription from clinic to kitchen table.',
    runtime: '00:58',
    format: '16:9 · 9:16',
    year: '2026',
    result: 'Picked up by two regional news segments; cost per signup fell 41% on paid social.',
    tone: 'bone',
  },
  {
    client: 'Kiln & Co.',
    sector: 'Smart ceramics, bootstrapped',
    film: 'Hands, clay, kiln fire — shot over one firing, no voiceover, only room tone and a single piano line.',
    runtime: '01:40',
    format: '16:9 · 4:5',
    year: '2025',
    result: 'First production run sold out in nine days; retailers asked for the film for in-store screens.',
    tone: 'rust',
  },
  {
    client: 'Fieldnotes AI',
    sector: 'Meeting notes, Series A',
    film: 'A boardroom conversation replays as marginalia — every decision underlined in real time.',
    runtime: '00:45',
    format: '16:9 · 9:16 · 1:1',
    year: '2025',
    result: 'Product Hunt launch film; demo bookings doubled against the previous static landing page.',
    tone: 'sage',
  },
];

export const packages: PackageTier[] = [
  {
    id: 'teaser',
    name: 'Teaser',
    slate: 'For a waitlist or a coming-soon moment',
    basePrice: 4800,
    cutdownAddOn: 900,
    runtime: '30–45 sec hero film',
    delivery: '10 working days',
    includes: [
      'Concept + script, one revision round',
      'Motion design or tabletop shoot, one day',
      'Licensed music + sound design',
      'Captions burned in and as .srt',
    ],
  },
  {
    id: 'launch',
    name: 'Launch',
    slate: 'The full launch-day film most teams book',
    basePrice: 11500,
    cutdownAddOn: 1600,
    runtime: '60–90 sec hero film',
    delivery: '3 weeks',
    featured: true,
    includes: [
      'Concept, script + storyboard sign-off',
      'Shoot or 3D render, up to two days',
      'Founder or customer on-camera option',
      'Colour grade + final mix, two revision rounds',
      'Thumbnail stills for press and social',
    ],
  },
  {
    id: 'campaign',
    name: 'Campaign',
    slate: 'Launch film plus a month of supporting cuts',
    basePrice: 19800,
    cutdownAddOn: 2400,
    runtime: '90 sec hero + 6 supporting edits',
    delivery: '4–5 weeks',
    includes: [
      'Everything in Launch',
      'Six edits: paid social, App Store, investor teaser',
      'Localisation into two extra languages',
      '30 days of post-launch tweak support',
    ],
  },
];

export const faqs: Faq[] = [
  {
    question: 'How far ahead of launch should we book?',
    answer:
      'Three weeks before launch day is comfortable for a Launch film. We keep two rush slots a month for teams shipping sooner — tell us the date in the brief and we will say honestly whether it fits, rather than promise and slip.',
  },
  {
    question: 'Do you shoot real footage or render everything?',
    answer:
      'Both, depending on the product. Hardware and places usually want a camera; software often reads better as precise motion design. Many films mix the two — a real hand, a rendered interface. The concept stage decides, not a house style.',
  },
  {
    question: 'What do you need from us?',
    answer:
      'A working product or prototype, one person who can approve script and storyboard within a day, and your launch date. We handle casting, locations, music licensing and delivery formats.',
  },
  {
    question: 'Who owns the final film?',
    answer:
      'You do, outright, including the right to re-cut it. Music is licensed for your use in perpetuity for the delivered edits. We only ask to show the film in our own reel after your launch.',
  },
  {
    question: 'Can you match our existing brand?',
    answer:
      'Yes — send the brand guidelines and we build the film inside them: type, colour and tone of voice. If the brand is still forming, the film can be the piece that sets it, and we hand over the stills and type treatments to reuse.',
  },
];

export const budgetOptions: string[] = [
  'Under $5k — teaser territory',
  '$5k–$12k — a launch film',
  '$12k–$20k — launch + cutdowns',
  'Over $20k — full campaign',
  'Not sure yet — advise us',
];
