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

export const LOCATIONS: Location[] = [
  { id: 'accra', name: 'Accra', region: 'Greater Accra', scopes: 8, bookings: 142, x: 38, y: 78, flagship: true },
  { id: 'kumasi', name: 'Kumasi', region: 'Ashanti', scopes: 6, bookings: 98, x: 36, y: 52 },
  { id: 'tamale', name: 'Tamale', region: 'Northern', scopes: 5, bookings: 71, x: 42, y: 24 },
  { id: 'takoradi', name: 'Takoradi', region: 'Western', scopes: 4, bookings: 54, x: 20, y: 85 },
  { id: 'cape', name: 'Cape Coast', region: 'Central', scopes: 4, bookings: 63, x: 32, y: 86 },
  { id: 'bolga', name: 'Bolgatanga', region: 'Upper East', scopes: 3, bookings: 28, x: 48, y: 10, comingSoon: true },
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
  { id: 'S-2031', time: '19:30', ampm: 'PM', title: 'Saturn — Ringed Wonder', audience: 'PUBLIC · 12 GUESTS', tag: 'live', tagLabel: 'Live now', target: 'saturn', count: 'T-00:14:22' },
  { id: 'S-2032', time: '20:00', ampm: 'PM', title: 'Moon — Tycho Crater Tour', audience: 'FAMILY · 6 GUESTS', tag: 'soon', tagLabel: 'Boarding', target: 'moon', count: 'T-00:44:08' },
  { id: 'S-2033', time: '20:30', ampm: 'PM', title: 'Jupiter & The Galilean Moons', audience: 'PHOTO CLUB · 8 GUESTS', tag: 'soon', tagLabel: 'Confirmed', target: 'jupiter', count: 'T-01:14:08' },
  { id: 'S-2034', time: '21:00', ampm: 'PM', title: 'VR Lab — Andromeda Encounter', audience: 'GA NORTH ACADEMY · 24', tag: 'school', tagLabel: 'School', target: 'andromeda', count: 'T-01:44:08' },
  { id: 'S-2035', time: '22:00', ampm: 'PM', title: 'Premium Night — Deep Sky', audience: 'VIP · 2 SUITES', tag: 'vip', tagLabel: 'VIP Suite', target: 'andromeda', count: 'T-02:44:08' },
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
    title: 'Date Night Under the Stars',
    kicker: 'Couples · 2 guests',
    blurb:
      'A private booth for two, Saturn and the Moon through the big scope, and a chilled drink on the terrace.',
    planet: 'saturn',
    price: 420,
    duration: '2 hrs · 19:30',
    badge: 'COUPLES',
    audience: 'Couples',
    nextDates: ['Fri 22 May', 'Sat 23 May', 'Fri 29 May'],
    includes: ['Private viewing booth', 'Saturn + Moon targets', 'Sparkling drink & light bites', 'Polaroid keepsake photo'],
  },
  {
    id: 'cinema',
    title: 'Cinema Under the Stars',
    kicker: 'Open-air · Family',
    blurb:
      'A space documentary on the giant inflatable screen, then a live guided sky tour to see what you just watched.',
    planet: 'jwst',
    price: 90,
    duration: '3 hrs · 19:00',
    badge: 'OPEN-AIR',
    audience: 'Public',
    nextDates: ['Sat 23 May', 'Sat 30 May'],
    includes: ['4K space film on the big screen', 'Guided constellation tour', 'Popcorn & snacks', 'Bean-bag terrace seating'],
  },
  {
    id: 'vr-lab',
    title: 'VR Lab — Andromeda Encounter',
    kicker: 'Immersive · All ages',
    blurb:
      'Strap in and fly through the Andromeda galaxy in our holographic VR dome, then see the real thing through the reflector.',
    planet: 'andromeda',
    price: 160,
    duration: '90 min · Hourly',
    badge: 'VR DOME',
    audience: 'Families',
    nextDates: ['Daily', 'School mornings', 'Weekend slots'],
    includes: ['Holographic VR flight', 'Live Andromeda viewing', 'Headset & guide included', 'Take-home astrophoto'],
  },
  {
    id: 'meteor',
    title: 'Meteor Watch Party',
    kicker: 'Seasonal · Groups',
    blurb:
      'Reclined on the sky terrace for a meteor shower, with a bonfire, hot drinks and an astronomer calling the sky.',
    planet: 'earth',
    price: 70,
    duration: 'All night · Seasonal',
    badge: 'SEASONAL',
    audience: 'Clubs',
    nextDates: ['Peak shower nights', 'New moon weekends'],
    includes: ['Reclined terrace loungers', 'Live meteor commentary', 'Bonfire & hot chocolate', 'Wish-counting scoreboard'],
  },
  {
    id: 'kids',
    title: 'Junior Astronauts',
    kicker: 'Kids 6–12 · Weekends',
    blurb:
      'A hands-on session built for kids: the Moon up close, a mission badge, and a planet they get to "discover".',
    planet: 'moon',
    price: 60,
    duration: '90 min · Weekends',
    badge: 'KIDS',
    audience: 'Families',
    nextDates: ['Sat 23 May', 'Sun 24 May'],
    includes: ['Child-height viewing platform', 'Moon & planet targets', 'Junior Astronaut badge', 'Activity workbook'],
  },
  {
    id: 'school-field',
    title: 'School Field Observatory',
    kicker: 'Schools · 20–80 learners',
    blurb:
      'A structured STEM visit with curriculum notes, telescope rotation, VR lab time, and a teacher briefing pack.',
    planet: 'moon',
    price: 40,
    duration: '2.5 hrs · Mornings/evenings',
    badge: 'SCHOOLS',
    audience: 'Schools',
    nextDates: ['Term bookings', 'Science week slots', 'Custom dates'],
    includes: ['Class registration desk', 'GES-aligned activity guide', 'Teacher briefing pack', 'Group certificate'],
  },
  {
    id: 'corporate-night',
    title: 'Corporate Sky Social',
    kicker: 'Companies · Teams',
    blurb:
      'A polished after-work event with branded check-in, terrace catering, guided sky sessions and private suites.',
    planet: 'jupiter',
    price: 220,
    duration: '2 hrs · 18:30',
    badge: 'CORPORATE',
    audience: 'Corporate',
    nextDates: ['Thu 21 May', 'Private booking', 'Month-end socials'],
    includes: ['Private group host', 'Catering-ready terrace', 'Team photo under the dome', 'Invoice & group receipt'],
  },
];

export const SEED_TICKETS: Ticket[] = [
  { id: 'XA-2031', planet: 'saturn', experience: 'Saturn — Ringed Wonder', date: '18 May 2026', time: '19:30 — 21:00', booth: 'Dome A · Accra', seats: ['B3'], price: 250, guests: 1, status: 'upcoming' },
  { id: 'XA-1982', planet: 'moon', experience: 'Moon — Crater Tour', date: '08 May 2026', time: '20:00 — 21:30', booth: 'Booth 04 · Kumasi', price: 100, guests: 2, status: 'past' },
  { id: 'XA-1944', planet: 'andromeda', experience: 'VR Lab — Andromeda', date: '02 May 2026', time: '19:00 — 20:30', booth: 'VR Dome · Accra', price: 80, guests: 1, status: 'past' },
];

export const TESTIMONIALS = [
  { stars: 5, text: 'I cried looking at Saturn through their professional scope. Twelve-year-old me would have lost his mind.', who: 'Kwame Asante', role: 'Photographer · Accra', av: 'KA' },
  { stars: 5, text: "Our students came back asking about Olympus Mons and orbital mechanics. We're booking the VR lab again next term.", who: 'Mrs. Adwoa Mensah', role: 'Head of Science · Achimota School', av: 'AM' },
  { stars: 5, text: 'We did the Premium Night for our anniversary. The dome opened. Andromeda. Speechless.', who: 'Yaw & Akua Boateng', role: 'Visitors · Kumasi', av: 'YB' },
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
    blurb: 'Private booths, anniversary notes, proposal support, and polished arrival flow.',
    benefits: ['Private booth options', 'Date-night packages', 'Photo keepsakes'],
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
    id: 'basic',
    name: 'Basic View',
    title: 'The Moon',
    price: 100,
    blurb: 'Perfect for a first night under the stars. Crater detail, lunar maria, and a guided walkthrough.',
    features: ['Full Moon experience', 'Telescope viewing booth', 'Astronomy guide · 60 min', 'Photo capture from eyepiece'],
  },
  {
    id: 'planet',
    name: 'Planet View',
    title: 'Solar System',
    price: 200,
    blurb: 'The full solar system — Mars, Jupiter, Saturn — in one cinematic night. Our most-booked tier.',
    features: ['Three planetary targets', 'Private viewing booth', 'Live narration · 90 min', 'Mobile prints to take home', 'Mobile Money / Card accepted'],
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium Night',
    title: 'Deep Space',
    price: 350,
    blurb: 'Galaxies. Nebulae. Black holes. The deepest experience XINC offers, with a sommelier-style host.',
    features: ['Andromeda · Carina · Orion', 'VIP dome suite', 'Cinematic 4K projections', 'Champagne & light bites', 'Premium VR Lab access', 'Up to 2 guests'],
  },
];

export const FAQS = [
  { q: 'Do I need to bring a telescope?', a: 'No. Our professional reflectors and refractors are calibrated by an in-house astronomer before every session.' },
  { q: 'What if the sky is cloudy?', a: "We monitor satellite cloud cover for every location. If we can't deliver clear sky, you re-book free or get a VR Lab session instead." },
  { q: 'Can children attend?', a: 'Yes — ages 6+ for telescope sessions, ages 3+ for the VR Lab. We have child-height viewing platforms at every site.' },
];
