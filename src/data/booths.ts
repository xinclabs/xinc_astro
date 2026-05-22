// Booths (viewing domes) and their seat maps, per observatory site.
// Occupancy is deterministic per (site, booth, date) so the map is stable
// within a session but differs by night — good enough for the MVP demo.

export type Booth = {
  id: string;
  name: string;
  kind: 'Dome' | 'Terrace' | 'VR Lab' | 'Suite';
  scope: string;
  rows: number;
  cols: number;
  premium?: boolean;
};

export const BOOTHS: Record<string, Booth[]> = {
  accra: [
    { id: 'A', name: 'Dome A · Flagship', kind: 'Dome', scope: '16" Reflector', rows: 5, cols: 6 },
    { id: 'B', name: 'Dome B', kind: 'Dome', scope: '10" SCT', rows: 4, cols: 6 },
    { id: 'T', name: 'Sky Terrace', kind: 'Terrace', scope: 'Open sky + binos', rows: 3, cols: 8 },
    { id: 'V', name: 'VR Lab', kind: 'VR Lab', scope: 'Holographic dome', rows: 3, cols: 5 },
    { id: 'S', name: 'VIP Suite', kind: 'Suite', scope: 'Private 14" APO', rows: 2, cols: 3, premium: true },
  ],
  kumasi: [
    { id: 'A', name: 'Dome A', kind: 'Dome', scope: '12" SCT', rows: 4, cols: 6 },
    { id: 'T', name: 'Sky Terrace', kind: 'Terrace', scope: 'Open sky + binos', rows: 3, cols: 7 },
    { id: 'V', name: 'VR Lab', kind: 'VR Lab', scope: 'Holographic dome', rows: 3, cols: 5 },
  ],
  tamale: [
    { id: 'A', name: 'Dome A', kind: 'Dome', scope: '10" SCT', rows: 4, cols: 5 },
    { id: 'T', name: 'Sky Terrace', kind: 'Terrace', scope: 'Open sky + binos', rows: 3, cols: 6 },
  ],
  takoradi: [
    { id: 'A', name: 'Dome A', kind: 'Dome', scope: '10" Dobsonian', rows: 4, cols: 5 },
    { id: 'T', name: 'Sky Terrace', kind: 'Terrace', scope: 'Open sky + binos', rows: 3, cols: 6 },
  ],
  cape: [
    { id: 'A', name: 'Dome A', kind: 'Dome', scope: '10" SCT', rows: 4, cols: 5 },
    { id: 'T', name: 'Sky Terrace', kind: 'Terrace', scope: 'Open sky + binos', rows: 3, cols: 6 },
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
