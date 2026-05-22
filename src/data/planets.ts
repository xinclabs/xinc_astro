// Celestial bodies: real NASA / ESA / Wikimedia imagery.
// Bundled locally so the app does not depend on remote image hotlinking.
import type { ImageSourcePropType } from 'react-native';

export type PlanetId =
  | 'moon'
  | 'mercury'
  | 'venus'
  | 'mars'
  | 'jupiter'
  | 'saturn'
  | 'uranus'
  | 'neptune'
  | 'earth'
  | 'andromeda'
  | 'orion'
  | 'pleiades'
  | 'jwst';

export type Planet = {
  id: PlanetId;
  name: string;
  label: string;
  distance: string;
  diameter: string;
  moons: string;
  period: string;
  fact: string;
  blurb: string;
  img: ImageSourcePropType; // real bundled hero/detail image
  glow: string;
  accent: string;
  hasRing: boolean;
  price: number;
  tier: string;
  eyepiece: string; // one-line teaser of the eyepiece view
  expect: string[]; // what you'll actually see through the scope
  best: string; // best viewing window
  difficulty: 'Beginner' | 'Easy' | 'Moderate' | 'Advanced';
  scope: string; // instrument used
  category: PlanetCategory;
};

export type PlanetCategory = 'Planet' | 'Moon' | 'Deep Space' | 'Nebula' | 'Star Cluster' | 'Sky';

export const CATEGORIES: ('All' | PlanetCategory)[] = [
  'All',
  'Planet',
  'Moon',
  'Deep Space',
  'Nebula',
  'Star Cluster',
  'Sky',
];

const IMG = {
  moon: require('../../assets/celestial/moon.jpg'),
  mercury: require('../../assets/celestial/mercury.jpg'),
  venus: require('../../assets/celestial/venus.jpg'),
  mars: require('../../assets/celestial/mars.jpg'),
  jupiter: require('../../assets/celestial/jupiter.jpg'),
  saturn: require('../../assets/celestial/saturn.jpg'),
  uranus: require('../../assets/celestial/uranus.jpg'),
  neptune: require('../../assets/celestial/neptune.jpg'),
  earth: require('../../assets/celestial/earth.jpg'),
  andromeda: require('../../assets/celestial/andromeda.jpg'),
  orion: require('../../assets/celestial/orion.jpg'),
  pleiades: require('../../assets/celestial/pleiades.jpg'),
  carina: require('../../assets/celestial/carina.png'),
} as const;

export const PLANETS: Record<PlanetId, Planet> = {
  moon: {
    id: 'moon',
    name: 'Luna',
    label: 'The Moon',
    distance: '384,400 km',
    diameter: '3,474 km',
    moons: '—',
    period: '27.3 days',
    fact: 'Tonight: 87% waxing gibbous — the terminator throws long shadows across the craters, the best possible lighting for detail.',
    blurb:
      "Earth's companion, close enough to feel like another country. Crater rims, ancient lava seas, and Tycho's blinding ray system.",
    img: IMG.moon,
    glow: 'rgba(225,228,238,0.45)',
    accent: '#E3E7F0',
    hasRing: false,
    price: 100,
    tier: 'BASIC',
    eyepiece: 'Razor-sharp craters along the terminator — so close you instinctively reach out.',
    expect: [
      'Tycho crater and its 1,500 km bright ray system',
      'The Sea of Tranquility — the Apollo 11 landing region',
      'Mountain shadows crawling across the Apennine range',
      'Crater chains and rilles down to ~2 km resolution',
    ],
    best: 'Best near first/last quarter — shadows reveal depth',
    difficulty: 'Beginner',
    scope: '8" Dobsonian + 25mm & 9mm eyepieces',
    category: 'Moon',
  },
  mercury: {
    id: 'mercury',
    name: 'Mercury',
    label: 'The Swift Planet',
    distance: '77 M km',
    diameter: '4,879 km',
    moons: '0',
    period: '88 days',
    fact: 'Mercury moves so close to the Sun that good viewing windows can last only minutes after sunset or before sunrise.',
    blurb:
      'A rare twilight target: tiny, bright, and fast. The thrill is catching it at all, then seeing a half-lit disc.',
    img: IMG.mercury,
    glow: 'rgba(190,178,160,0.46)',
    accent: '#BEB2A0',
    hasRing: false,
    price: 130,
    tier: 'TWILIGHT',
    eyepiece: 'A sharp bead near the horizon, sometimes showing a small gibbous or half phase.',
    expect: [
      'A tiny sunlit disc rather than a star-like point',
      'Phase changes across the apparition window',
      'A guided twilight alignment session before full darkness',
      'Why inner planets never wander far from the Sun',
    ],
    best: 'Best at greatest elongation, low in clear twilight',
    difficulty: 'Moderate',
    scope: '8" SCT + atmospheric dispersion check',
    category: 'Planet',
  },
  venus: {
    id: 'venus',
    name: 'Venus',
    label: 'Evening Star',
    distance: '41 M km',
    diameter: '12,104 km',
    moons: '0',
    period: '225 days',
    fact: 'Venus is wrapped in sulfuric-acid clouds and rotates backward compared with most planets.',
    blurb:
      'The brightest planet in the sky. Through the telescope it becomes a clean crescent or gibbous world.',
    img: IMG.venus,
    glow: 'rgba(244,219,164,0.48)',
    accent: '#F0D58E',
    hasRing: false,
    price: 120,
    tier: 'ENTRY',
    eyepiece: 'A brilliant white crescent, like a miniature Moon floating before sunset.',
    expect: [
      'Crescent and gibbous phases changing week by week',
      'Brightness control so the cloud deck does not glare out',
      'A safe pre-sunset telescope setup',
      'A quick explainer on greenhouse heating and retrograde spin',
    ],
    best: 'Best during evening or morning star apparitions',
    difficulty: 'Beginner',
    scope: '8" refractor + neutral-density filter',
    category: 'Planet',
  },
  mars: {
    id: 'mars',
    name: 'Mars',
    label: 'The Red Planet',
    distance: '225 M km',
    diameter: '6,779 km',
    moons: '2',
    period: '687 days',
    fact: 'Olympus Mons rises 21.9 km — nearly three Everests stacked on one volcano.',
    blurb:
      'A rust-coloured disc with a dazzling polar cap. On steady nights, dark albedo features and dust storms emerge.',
    img: IMG.mars,
    glow: 'rgba(217,106,27,0.5)',
    accent: '#E2722B',
    hasRing: false,
    price: 150,
    tier: 'PLANET',
    eyepiece: 'A small but fierce ochre globe — a white polar cap pops at higher power.',
    expect: [
      'The bright southern polar ice cap',
      'Syrtis Major — the dark "shark fin" plateau',
      'Subtle orange-to-salmon colour gradients',
      'Occasional planet-wide dust-storm haze',
    ],
    best: 'Best near opposition, high in the sky after midnight',
    difficulty: 'Moderate',
    scope: '10" SCT + planetary eyepiece & colour filters',
    category: 'Planet',
  },
  jupiter: {
    id: 'jupiter',
    name: 'Jupiter',
    label: 'Gas Giant',
    distance: '778 M km',
    diameter: '139,820 km',
    moons: '95',
    period: '11.86 yrs',
    fact: 'The Great Red Spot is a storm wider than Earth that has raged for 350+ years.',
    blurb:
      'The showpiece of the night sky — banded cloud belts and four moons strung out like a tiny solar system.',
    img: IMG.jupiter,
    glow: 'rgba(255,200,140,0.46)',
    accent: '#E8B984',
    hasRing: false,
    price: 180,
    tier: 'PLANET',
    eyepiece: 'Two bold cloud belts and up to four Galilean moons in a neat line.',
    expect: [
      'North & South Equatorial Belts in tan and brown',
      'The Great Red Spot rotating into view (~10 hr day)',
      'Io, Europa, Ganymede & Callisto — and their shadows',
      'Festoons and white ovals on nights of good seeing',
    ],
    best: 'Visible most of the night near opposition',
    difficulty: 'Easy',
    scope: '10" SCT + 6mm planetary eyepiece',
    category: 'Planet',
  },
  saturn: {
    id: 'saturn',
    name: 'Saturn',
    label: 'The Ringed Wonder',
    distance: '1.4 B km',
    diameter: '116,460 km',
    moons: '146',
    period: '29.5 yrs',
    fact: 'Saturn is less dense than water — drop it in a big enough ocean and it floats.',
    blurb:
      'The view that makes people gasp out loud. The rings resolve into a solid, three-dimensional band.',
    img: IMG.saturn,
    glow: 'rgba(255,228,170,0.5)',
    accent: '#EBD2A0',
    hasRing: true,
    price: 200,
    tier: 'PLANET',
    eyepiece: 'The Cassini Division splits the rings — the "is that real?" moment.',
    expect: [
      'The Cassini Division — a black gap inside the rings',
      'Ring shadow cast onto the planet itself',
      'Titan, plus 3–5 fainter moons nearby',
      'Subtle butterscotch cloud banding',
    ],
    best: 'Best near opposition; rings well-tilted through 2026',
    difficulty: 'Easy',
    scope: '10" SCT + 7mm eyepiece',
    category: 'Planet',
  },
  uranus: {
    id: 'uranus',
    name: 'Uranus',
    label: 'Ice Giant',
    distance: '2.9 B km',
    diameter: '50,724 km',
    moons: '28',
    period: '84 yrs',
    fact: 'Uranus rolls around the Sun on its side, with an axial tilt of about 98 degrees.',
    blurb:
      'A quiet flex for serious skywatchers: not a point, but a pale aqua disc at the edge of easy vision.',
    img: IMG.uranus,
    glow: 'rgba(127,220,218,0.42)',
    accent: '#7FD8D8',
    hasRing: false,
    price: 190,
    tier: 'PLANET',
    eyepiece: 'A tiny blue-green disc that proves you are looking at a planet, not a star.',
    expect: [
      'A clearly non-stellar aqua disc at high magnification',
      'Field-star comparison to confirm the planet',
      'A short guide to ice giants and tilted seasons',
      'Optional phone-assisted finder chart handoff',
    ],
    best: 'Best near opposition on steady, transparent nights',
    difficulty: 'Advanced',
    scope: '12" SCT + high-power planetary eyepiece',
    category: 'Planet',
  },
  neptune: {
    id: 'neptune',
    name: 'Neptune',
    label: 'Blue Frontier',
    distance: '4.5 B km',
    diameter: '49,244 km',
    moons: '16',
    period: '165 yrs',
    fact: 'Neptune was predicted mathematically before it was observed through a telescope.',
    blurb:
      'The outermost major planet: a tiny blue point with a story about mathematics, gravity, and patience.',
    img: IMG.neptune,
    glow: 'rgba(61,124,252,0.45)',
    accent: '#4D82FF',
    hasRing: false,
    price: 200,
    tier: 'ADVANCED',
    eyepiece: 'A concentrated blue dot; the reward is knowing exactly how far your eye has travelled.',
    expect: [
      'A blue planetary point separated from surrounding stars',
      'Finder-chart confirmation and orbital context',
      'Why Triton and Neptune matter for outer solar-system science',
      'Deep-space distance scaled to Ghana landmarks',
    ],
    best: 'Best near opposition, away from moonlight',
    difficulty: 'Advanced',
    scope: '16" reflector + precision finder chart',
    category: 'Planet',
  },
  earth: {
    id: 'earth',
    name: 'Earth',
    label: 'Our Pale Blue Dot',
    distance: 'Home',
    diameter: '12,742 km',
    moons: '1',
    period: '365.25 days',
    fact: 'From orbit our ocean covers 71% of the view — the only blue marble we know of.',
    blurb:
      'A naked-eye terrace night: track the ISS streaking over, satellites, and meteor trails.',
    img: IMG.earth,
    glow: 'rgba(61,169,252,0.48)',
    accent: '#3DA9FC',
    hasRing: false,
    price: 80,
    tier: 'ENTRY',
    eyepiece: 'Binocular sky tour — the ISS crosses the sky in under five minutes.',
    expect: [
      'A timed International Space Station overhead pass',
      'Iridium-style satellite flares',
      'Live meteor watching from the sky terrace',
      'A guided tour of tonight’s constellations & planets',
    ],
    best: 'Clear, moonless evenings on the open terrace',
    difficulty: 'Beginner',
    scope: 'Naked-eye + 15x70 binoculars',
    category: 'Sky',
  },
  andromeda: {
    id: 'andromeda',
    name: 'Andromeda',
    label: 'Deep Space · M31',
    distance: '2.5 M ly',
    diameter: '152,000 ly',
    moons: '—',
    period: '—',
    fact: 'A trillion suns, heading our way — Andromeda and the Milky Way merge in ~4.5 billion years.',
    blurb:
      'The most distant thing your eye can see unaided — a galaxy, through a professional reflector.',
    img: IMG.andromeda,
    glow: 'rgba(150,120,255,0.5)',
    accent: '#9678FF',
    hasRing: false,
    price: 250,
    tier: 'DEEP SPACE',
    eyepiece: 'A glowing elongated core with dust lanes — ancient photons hitting your retina.',
    expect: [
      'The bright galactic core and surrounding halo',
      'Dark dust lanes across the spiral disc',
      'Companion galaxies M32 and M110 in the same field',
      'A guided long-exposure astrophoto to take home',
    ],
    best: 'Best high overhead on dark, transparent nights',
    difficulty: 'Advanced',
    scope: '16" reflector + wide-field eyepiece',
    category: 'Deep Space',
  },
  orion: {
    id: 'orion',
    name: 'Orion Nebula',
    label: 'M42 · Stellar Nursery',
    distance: '1,344 ly',
    diameter: '24 ly',
    moons: '—',
    period: '—',
    fact: 'The Trapezium at the heart of M42 is a young multiple-star system lighting the surrounding gas.',
    blurb:
      'A winter showpiece: glowing gas, newborn stars, and wing-like structure visible even before astrophotography.',
    img: IMG.orion,
    glow: 'rgba(103,186,255,0.45)',
    accent: '#67BAFF',
    hasRing: false,
    price: 260,
    tier: 'DEEP SPACE',
    eyepiece: 'A luminous cloud with the Trapezium stars sparkling in its core.',
    expect: [
      'The bright central nebula and fish-mouth dark lane',
      'The four main Trapezium stars at high power',
      'O-III filter contrast comparison',
      'A live explanation of how stars form from gas clouds',
    ],
    best: 'Best on moonless Harmattan-season evenings',
    difficulty: 'Easy',
    scope: '12" Dobsonian + O-III filter',
    category: 'Nebula',
  },
  pleiades: {
    id: 'pleiades',
    name: 'Pleiades',
    label: 'M45 · Seven Sisters',
    distance: '444 ly',
    diameter: '17 ly',
    moons: '—',
    period: '—',
    fact: 'The Pleiades is a young open cluster whose brightest stars are hot blue suns.',
    blurb:
      'A binocular masterpiece. It feels less like looking at one object and more like entering a jewel field.',
    img: IMG.pleiades,
    glow: 'rgba(130,180,255,0.43)',
    accent: '#82B4FF',
    hasRing: false,
    price: 140,
    tier: 'FAMILY',
    eyepiece: 'Dozens of blue-white stars spill across the field in one wide view.',
    expect: [
      'The brightest Seven Sisters plus many fainter cluster members',
      'Wide-field viewing that keeps the cluster together',
      'A cultural sky-story segment for families and schools',
      'A naked-eye to binocular comparison from the terrace',
    ],
    best: 'Best high overhead in the dry-season evening sky',
    difficulty: 'Beginner',
    scope: '15x70 binoculars + 4" wide-field refractor',
    category: 'Star Cluster',
  },
  jwst: {
    id: 'jwst',
    name: 'Carina Nebula',
    label: 'Stellar Nursery',
    distance: '8,500 ly',
    diameter: '230 ly',
    moons: '—',
    period: '—',
    fact: 'The Cosmic Cliffs of NGC 3324 — pillars of gas where new stars are switching on right now.',
    blurb:
      'A vast star factory. Through an O-III filter the nebulosity blooms into structure.',
    img: IMG.carina,
    glow: 'rgba(255,140,200,0.44)',
    accent: '#FF8CC8',
    hasRing: false,
    price: 300,
    tier: 'PREMIUM',
    eyepiece: 'Billowing grey-green clouds with the brilliant star Eta Carinae embedded.',
    expect: [
      'The Keyhole Nebula silhouette',
      'Eta Carinae — one of the most massive stars known',
      'Nebulosity structure revealed via O-III / H-β filters',
      'Cinematic 4K projection briefing in the dome',
    ],
    best: 'Best when Carina is highest, autumn–winter skies',
    difficulty: 'Advanced',
    scope: '16" reflector + narrowband filters',
    category: 'Nebula',
  },
};

export const PLANET_ORDER: PlanetId[] = [
  'moon',
  'venus',
  'mercury',
  'saturn',
  'jupiter',
  'mars',
  'uranus',
  'neptune',
  'pleiades',
  'orion',
  'andromeda',
  'jwst',
  'earth',
];

export const planetList = (): Planet[] => PLANET_ORDER.map((id) => PLANETS[id]);
