// Viewing rooms and their seat maps, per observatory site.
// The hero room is the Immersive Dome — an LED-walled, surround-sound theatre
// that projects astronomy in pop-out 3D. The single real Telescope is a scarce,
// limited-capacity add-on at the Accra flagship only. Occupancy is deterministic
// per (site, room, date) so the map is stable within a session but differs by
// night — good enough for the MVP demo.

export type Booth = {
  id: string;
  name: string;
  kind: 'Immersive Dome' | 'Telescope' | 'Terrace' | 'Suite';
  scope: string; // the instrument / system that drives the room
  rows: number;
  cols: number;
  premium?: boolean;
  scarce?: boolean; // the real telescope — tiny capacity, weather-dependent
};

// Accra flagship is the only live site for now; other cities are "coming soon"
// (see content.ts LOCATIONS) and intentionally have no bookable rooms yet.
export const BOOTHS: Record<string, Booth[]> = {
  accra: [
    { id: 'D', name: 'Immersive Dome · Flagship', kind: 'Immersive Dome', scope: 'Wraparound LED + surround 3D', rows: 5, cols: 8 },
    { id: 'D2', name: 'Immersive Dome B', kind: 'Immersive Dome', scope: 'LED dome + surround 3D', rows: 4, cols: 7 },
    { id: 'T', name: 'Sky Terrace', kind: 'Terrace', scope: 'Open sky + binoculars', rows: 3, cols: 8 },
    { id: 'X', name: 'Telescope Deck', kind: 'Telescope', scope: 'Our one real 16" reflector', rows: 2, cols: 4, scarce: true },
    { id: 'S', name: 'VIP Dome Suite', kind: 'Suite', scope: 'Private LED pod + host', rows: 2, cols: 3, premium: true },
  ],
};

export type SeatState = 'open' | 'taken' | 'selected';

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

// Deterministic, order-independent: is seat (r,c) taken for this booth/night?
export function isTaken(
  siteId: string,
  boothId: string,
  nightKey: string,
  r: number,
  c: number,
) {
  const h = hash(`${siteId}|${boothId}|${nightKey}|${r}|${c}`);
  return (h % 100) / 100 < 0.4; // ~40% occupied
}

export function seatLabel(r: number, c: number) {
  return `${String.fromCharCode(65 + r)}${c + 1}`;
}
