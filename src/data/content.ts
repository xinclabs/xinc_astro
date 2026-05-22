// Shared content ported from the prototype's data.jsx
import type { PlanetId } from './planets';

export type Location = {
  id: string;
  name: string;
  region: string;
  scopes: number;
  bookings: number;
  x: number;
  y: number;
  flagship?: boolean;
  comingSoon?: boolean;
};

// Accra is live now (the flagship Immersive Dome + our single real telescope).
// Every other city is "coming soon" — we scale the dome out as we grow.
export const LOCATIONS: Location[] = [
  { id: 'accra', name: 'Accra', region: 'Greater Accra', scopes: 5, bookings: 142, x: 38, y: 78, flagship: true },
  { id: 'kumasi', name: 'Kumasi', region: 'Ashanti', scopes: 0, bookings: 0, x: 36, y: 52, comingSoon: true },
  { id: 'tamale', name: 'Tamale', region: 'Northern', scopes: 0, bookings: 0, x: 42, y: 24, comingSoon: true },
  { id: 'takoradi', name: 'Takoradi', region: 'Western', scopes: 0, bookings: 0, x: 20, y: 85, comingSoon: true },
  { id: 'cape', name: 'Cape Coast', region: 'Central', scopes: 0, bookings: 0, x: 32, y: 86, comingSoon: true },
  { id: 'bolga', name: 'Bolgatanga', region: 'Upper East', scopes: 0, bookings: 0, x: 48, y: 10, comingSoon: true },
];

export type Session = {
  id: string;
  time: string;
  ampm: string;
  title: string;
  audience: string;
  tag: 'live' | 'soon' | 'school' | 'vip';
  tagLabel: string;
  target: PlanetId;
  count: string;
};

export const SESSIONS: Session[] = [
  { id: 'S-2031', time: '19:30', ampm: 'PM', title: 'Saturn in 3D — Ringed Wonder', audience: 'PUBLIC · 36 GUESTS', tag: 'live', tagLabel: 'Live now', target: 'saturn', count: 'T-00:14:22' },
  { id: 'S-2032', time: '20:00', ampm: 'PM', title: 'Apollo Landing — Immersive Replay', audience: 'FAMILY · 18 GUESTS', tag: 'soon', tagLabel: 'Boarding', target: 'moon', count: 'T-00:44:08' },
  { id: 'S-2033', time: '20:30', ampm: 'PM', title: 'Jupiter & The Galilean Moons — 360°', audience: 'PHOTO CLUB · 24 GUESTS', tag: 'soon', tagLabel: 'Confirmed', target: 'jupiter', count: 'T-01:14:08' },
  { id: 'S-2034', time: '21:00', ampm: 'PM', title: 'Andromeda Encounter — Dome Film', audience: 'GA NORTH ACADEMY · 40', tag: 'school', tagLabel: 'School', target: 'andromeda', count: 'T-01:44:08' },
  { id: 'S-2035', time: '22:00', ampm: 'PM', title: 'Deep Sky Premium — Telescope Night', audience: 'VIP · REAL SCOPE · 8', tag: 'vip', tagLabel: 'Telescope', target: 'andromeda', count: 'T-02:44:08' },
];

export type Ticket = {
  id: string;
  planet: PlanetId;
  experience: string;
  date: string;
  time: string;
  booth: string;
  seats?: string[];
  site?: string;
  targets?: PlanetId[];
  price: number;
  guests: number;
  status: 'upcoming' | 'past';
};

export type EventItem = {
  id: string;
  title: string;
  kicker: string;
  blurb: string;
  planet: PlanetId; // representative imagery
  price: number;
  duration: string;
  badge: string;
  audience: 'Public' | 'Couples' | 'Schools' | 'Families' | 'Corporate' | 'Clubs';
  nextDates: string[];
  includes: string[];
};

export const EVENTS: EventItem[] = [
  {
    id: 'date-night',
    title: 'Date Night in the Dome',
    kicker: 'Couples · 2 guests',
    blurb:
      'A private LED pod for two, Saturn and the Moon rising off the wall in pop-out 3D, and a chilled drink on the terrace.',
    planet: 'saturn',
    price: 420,
    duration: '2 hrs · 19:30',
    badge: 'COUPLES',
    audience: 'Couples',
    nextDates: ['Fri 22 May', 'Sat 23 May', 'Fri 29 May'],
    includes: ['Private dome pod for two', 'Saturn + Moon in 3D', 'Sparkling drink & light bites', 'Polaroid keepsake photo'],
  },
  {
    id: 'cinema',
    title: 'Cinema in the Dome',
    kicker: 'Immersive · Family',
    blurb:
      'A 4K space film wrapped around you on the LED dome with full surround sound, then a live guided tour of what you just flew through.',
    planet: 'jwst',
    price: 90,
    duration: '3 hrs · 19:00',
    badge: 'DOME FILM',
    audience: 'Public',
    nextDates: ['Sat 23 May', 'Sat 30 May'],
    includes: ['4K film across the LED dome', 'Surround-sound space audio', 'Popcorn & snacks', 'Live guided sky tour'],
  },
  {
    id: 'vr-lab',
    title: 'Andromeda Encounter — 3D Dome',
    kicker: 'Immersive · All ages',
    blurb:
      'Fly into the Andromeda galaxy in pop-out 3D across the wraparound LED dome — no headsets, just the whole room becoming space around you.',
    planet: 'andromeda',
    price: 160,
    duration: '90 min · Hourly',
    badge: '3D DOME',
    audience: 'Families',
    nextDates: ['Daily', 'School mornings', 'Weekend slots'],
    includes: ['Pop-out 3D galaxy flight', 'Wraparound LED + surround sound', 'Guide included · no headsets', 'Take-home astrophoto'],
  },
  {
    id: 'meteor',
    title: 'Meteor Watch Party',
    kicker: 'Seasonal · Groups',
    blurb:
      'Reclined on the sky terrace for a meteor shower, with a bonfire, hot drinks and an astronomer calling the sky — the dome stays open if clouds roll in.',
    planet: 'earth',
    price: 70,
    duration: 'All night · Seasonal',
    badge: 'SEASONAL',
    audience: 'Clubs',
    nextDates: ['Peak shower nights', 'New moon weekends'],
    includes: ['Reclined terrace loungers', 'Live meteor commentary', 'Bonfire & hot chocolate', 'Dome backup if clouded'],
  },
  {
    id: 'kids',
    title: 'Junior Astronauts',
    kicker: 'Kids 6–12 · Weekends',
    blurb:
      'A hands-on session built for kids: the Moon filling the dome in 3D, a mission badge, and a planet they get to "discover".',
    planet: 'moon',
    price: 60,
    duration: '90 min · Weekends',
    badge: 'KIDS',
    audience: 'Families',
    nextDates: ['Sat 23 May', 'Sun 24 May'],
    includes: ['Front-row dome seating', 'Moon & planets in 3D', 'Junior Astronaut badge', 'Activity workbook'],
  },
  {
    id: 'school-field',
    title: 'School Field Observatory',
    kicker: 'Schools · 20–80 learners',
    blurb:
      'A structured STEM visit with curriculum notes, a full immersive dome show, and a teacher briefing pack — runs any weather, indoors.',
    planet: 'moon',
    price: 40,
    duration: '2.5 hrs · Mornings/evenings',
    badge: 'SCHOOLS',
    audience: 'Schools',
    nextDates: ['Term bookings', 'Science week slots', 'Custom dates'],
    includes: ['Class registration desk', 'GES-aligned activity guide', 'Full immersive dome show', 'Group certificate'],
  },
  {
    id: 'corporate-night',
    title: 'Corporate Dome Social',
    kicker: 'Companies · Teams',
    blurb:
      'A polished after-work event with branded check-in, terrace catering, a private immersive dome show, and a real-telescope add-on.',
    planet: 'jupiter',
    price: 220,
    duration: '2 hrs · 18:30',
    badge: 'CORPORATE',
    audience: 'Corporate',
    nextDates: ['Thu 21 May', 'Private booking', 'Month-end socials'],
    includes: ['Private group host', 'Branded check-in & catering', 'Private dome show', 'Invoice & group receipt'],
  },
];

export const SEED_TICKETS: Ticket[] = [
  { id: 'XA-2031', planet: 'saturn', experience: 'Saturn in 3D — Ringed Wonder', date: '18 May 2026', time: '19:30 — 21:00', booth: 'Immersive Dome · Accra', seats: ['B3'], price: 250, guests: 1, status: 'upcoming' },
  { id: 'XA-1982', planet: 'moon', experience: 'Apollo Landing — Immersive Replay', date: '08 May 2026', time: '20:00 — 21:30', booth: 'Immersive Dome · Accra', price: 100, guests: 2, status: 'past' },
  { id: 'XA-1944', planet: 'andromeda', experience: 'Andromeda Encounter — 3D Dome', date: '02 May 2026', time: '19:00 — 20:30', booth: 'Immersive Dome · Accra', price: 80, guests: 1, status: 'past' },
];

export const TESTIMONIALS = [
  { stars: 5, text: 'Saturn rose right off the wall in 3D and the whole room gasped. Twelve-year-old me would have lost his mind.', who: 'Kwame Asante', role: 'Photographer · Accra', av: 'KA' },
  { stars: 5, text: "Our students came back asking about Olympus Mons and orbital mechanics. We're booking the dome again next term.", who: 'Mrs. Adwoa Mensah', role: 'Head of Science · Achimota School', av: 'AM' },
  { stars: 5, text: 'We did the dome for our anniversary, then the real telescope add-on. Andromeda. Speechless.', who: 'Yaw & Akua Boateng', role: 'Visitors · Accra', av: 'YB' },
];

export const PARTNERS = [
  {
    name: 'XINC LABS',
    role: 'Product, engineering, and observatory systems',
    insight: 'Builds the booking platform, ticketing flow, and on-site operating layer.',
    kind: 'builder',
  },
  {
    name: 'XINC AI',
    role: 'Sky intelligence and automation',
    insight: 'Supports scheduling, demand prediction, guest segmentation, and member assistance.',
    kind: 'ai',
  },
  {
    name: 'GH POLLS',
    role: 'Audience research across Ghana',
    insight: 'Feeds regional demand signals for schools, families, tourism, and events.',
    kind: 'research',
  },
  {
    name: 'AKANAYO COMPANY LTD',
    role: 'Operations and expansion partner',
    insight: 'Supports procurement, venue coordination, staffing, and commercial rollout.',
    kind: 'ops',
  },
] as const;

export type Tier = {
  id: string;
  name: string;
  title: string;
  price: number;
  blurb: string;
  features: string[];
  featured?: boolean;
};

export type AudienceType = 'guest' | 'couple' | 'school' | 'company' | 'club';

export type MembershipOption = {
  id: AudienceType;
  label: string;
  title: string;
  blurb: string;
  benefits: string[];
};

export const MEMBERSHIP_OPTIONS: MembershipOption[] = [
  {
    id: 'guest',
    label: 'Civilian guest',
    title: 'Individuals & families',
    blurb: 'Fast registration for public sessions, family visits, and solo observing nights.',
    benefits: ['Saved tickets', 'Weather re-booking', 'Member-only early sessions'],
  },
  {
    id: 'couple',
    label: 'Date night',
    title: 'Couples & special dates',
    blurb: 'Private dome pods, anniversary notes, proposal support, and polished arrival flow.',
    benefits: ['Private dome pods', 'Date-night packages', 'Photo keepsakes'],
  },
  {
    id: 'school',
    label: 'School',
    title: 'Schools & universities',
    blurb: 'Bulk learner registration, curriculum packs, teacher controls, and invoicing.',
    benefits: ['Class rosters', 'Teacher guide packs', 'Bulk student pricing'],
  },
  {
    id: 'company',
    label: 'Company',
    title: 'Corporate teams',
    blurb: 'Group experiences for teams, clients, clubs, and branded private events.',
    benefits: ['Group invoice', 'Private host', 'Branded check-in'],
  },
  {
    id: 'club',
    label: 'Club',
    title: 'Astro clubs & communities',
    blurb: 'Recurring nights for photography clubs, science communities, and enthusiast groups.',
    benefits: ['Recurring reservations', 'Advanced targets', 'Community event tools'],
  },
];

export const TIERS: Tier[] = [
  {
    id: 'immersive',
    name: 'Immersive Show',
    title: 'The Dome',
    price: 120,
    blurb: 'Your first night inside the dome. The Moon and a planet rising off the LED walls in pop-out 3D, with a guided walkthrough.',
    features: ['One seat in the Immersive Dome', 'Pop-out 3D astronomy · 60 min', 'Surround-sound space audio', 'Runs any night — fully indoor'],
  },
  {
    id: 'private-dome',
    name: 'Private Dome',
    title: 'Your Own Universe',
    price: 320,
    blurb: 'Book a whole immersive dome for your group — a full solar-system flight, narrated live. Our most-booked tier.',
    features: ['Private dome for your group', 'Three targets in 3D · 90 min', 'Live narration & sky tour', 'Mobile prints to take home', 'Mobile Money / Card accepted'],
    featured: true,
  },
  {
    id: 'telescope',
    name: 'Telescope + Dome',
    title: 'Real Photons',
    price: 480,
    blurb: 'The dome show plus rare time at our one real 16" telescope. Tiny capacity, clear-sky nights only — the deepest experience XINC offers.',
    features: ['Full immersive dome show', 'Time at the real 16" telescope', 'Andromeda · Carina · Orion', 'Champagne & light bites', 'Clear-sky nights · up to 8 guests', 'Re-booked free if clouded'],
  },
];

export const FAQS = [
  { q: 'Do I need any equipment?', a: 'No. You just arrive — the Immersive Dome projects everything in pop-out 3D with surround sound, and an in-house astronomer guides the night.' },
  { q: 'What if the sky is cloudy?', a: "It doesn't matter for the dome — it's fully indoor and runs any night, rain or shine. Only the real-telescope add-on needs clear sky; if it's clouded we re-book that part free." },
  { q: 'Can children attend?', a: 'Yes — the Immersive Dome is great for ages 3+, with front-row seating for younger guests. The real-telescope add-on is best for ages 6+.' },
];
