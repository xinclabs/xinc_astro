// Minimal stroke icon set (react-native-svg)
import React from 'react';
import Svg, { Path, Circle, Rect, Line } from 'react-native-svg';
import { C } from '../theme';

type IP = { size?: number; color?: string };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
});

export const Icon = {
  arrow: ({ size = 16, color = C.ink0 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M5 12h14M13 6l6 6-6 6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  chevron: ({ size = 16, color = C.ink2 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M9 6l6 6-6 6" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  ticket: ({ size = 18, color = C.ink0 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M4 8a2 2 0 012-2h12a2 2 0 012 2 2 2 0 000 4 2 2 0 010 4 2 2 0 01-2 2H6a2 2 0 01-2-2 2 2 0 000-4 2 2 0 010-4z" stroke={color} strokeWidth={1.6} />
      <Line x1={14} y1={6} x2={14} y2={18} stroke={color} strokeWidth={1.6} strokeDasharray="2 2" />
    </Svg>
  ),
  qr: ({ size = 18, color = C.ink0 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={3} width={7} height={7} stroke={color} strokeWidth={1.6} />
      <Rect x={14} y={3} width={7} height={7} stroke={color} strokeWidth={1.6} />
      <Rect x={3} y={14} width={7} height={7} stroke={color} strokeWidth={1.6} />
      <Rect x={14} y={14} width={3} height={3} fill={color} />
      <Rect x={18} y={18} width={3} height={3} fill={color} />
    </Svg>
  ),
  star: ({ size = 14, color = C.accent }: IP) => (
    <Svg {...base(size)} fill={color}>
      <Path d="M12 2l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17l-5.9 3 1.2-6.5L2.5 8.9 9 8z" />
    </Svg>
  ),
  pin: ({ size = 16, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M12 21s7-5.4 7-11a7 7 0 10-14 0c0 5.6 7 11 7 11z" stroke={color} strokeWidth={1.6} />
      <Circle cx={12} cy={10} r={2.4} stroke={color} strokeWidth={1.6} />
    </Svg>
  ),
  globe: ({ size = 16, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={1.6} />
      <Path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" stroke={color} strokeWidth={1.4} />
    </Svg>
  ),
  clock: ({ size = 16, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={9} stroke={color} strokeWidth={1.6} />
      <Path d="M12 7v5l3 2" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  ),
  sun: ({ size = 18, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={4} stroke={color} strokeWidth={1.7} />
      <Path
        d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
      />
    </Svg>
  ),
  moon: ({ size = 18, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path
        d="M20 15.2A8.2 8.2 0 018.8 4a7.8 7.8 0 1011.2 11.2z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
    </Svg>
  ),
  eye: ({ size = 18, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path
        d="M2.8 12s3.4-6 9.2-6 9.2 6 9.2 6-3.4 6-9.2 6-9.2-6-9.2-6z"
        stroke={color}
        strokeWidth={1.7}
        strokeLinejoin="round"
      />
      <Circle cx={12} cy={12} r={2.7} stroke={color} strokeWidth={1.7} />
    </Svg>
  ),
  eyeOff: ({ size = 18, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path
        d="M3 3l18 18M9.8 5.3A9.5 9.5 0 0112 5c5.8 0 9.2 7 9.2 7a15.6 15.6 0 01-3.1 3.7M14.2 14.5A3 3 0 019.5 9.8M6.4 7.4A15.7 15.7 0 002.8 12s3.4 7 9.2 7c1.5 0 2.9-.4 4.1-1"
        stroke={color}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  ),
  calendar: ({ size = 16, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Rect x={3} y={5} width={18} height={16} rx={2} stroke={color} strokeWidth={1.6} />
      <Path d="M3 9h18M8 3v4M16 3v4" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  ),
  users: ({ size = 16, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Circle cx={9} cy={8} r={3} stroke={color} strokeWidth={1.6} />
      <Path d="M3 20a6 6 0 0112 0M16 11a3 3 0 000-6M18 20a6 6 0 00-3-5.2" stroke={color} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  ),
  telescope: ({ size = 18, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M3 14l11-4 1.5 4-11 4z" stroke={color} strokeWidth={1.5} strokeLinejoin="round" />
      <Path d="M14 10l4-1.5 1.2 3.4-4 1.5M9 16v5M9 21H6M9 21h3" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  ),
  book: ({ size = 18, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M5 4h11a2 2 0 012 2v14H7a2 2 0 01-2-2z" stroke={color} strokeWidth={1.6} />
      <Path d="M9 8h6M9 12h6" stroke={color} strokeWidth={1.5} strokeLinecap="round" />
    </Svg>
  ),
  badge: ({ size = 18, color = C.accent }: IP) => (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={10} r={6} stroke={color} strokeWidth={1.6} />
      <Path d="M9 15l-1.5 6L12 19l4.5 2L15 15" stroke={color} strokeWidth={1.6} strokeLinejoin="round" />
    </Svg>
  ),
  bag: ({ size = 22, color = C.ink2 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path
        d="M7 9V8a5 5 0 0110 0v1"
        stroke={color}
        strokeWidth={1.8}
        strokeLinecap="round"
      />
      <Path
        d="M6 9h12l-1 12a2 2 0 01-2 2H9a2 2 0 01-2-2L6 9z"
        stroke={color}
        strokeWidth={1.8}
        strokeLinejoin="round"
      />
      <Circle cx={10} cy={12} r={0.8} fill={color} opacity={0.75} />
      <Circle cx={14} cy={12} r={0.8} fill={color} opacity={0.75} />
    </Svg>
  ),
  check: ({ size = 16, color = C.live }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M5 12l4.5 4.5L19 7" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  home: ({ size = 22, color = C.ink2 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
    </Svg>
  ),
  planet: ({ size = 22, color = C.ink2 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={12} r={6} stroke={color} strokeWidth={1.8} />
      <Path d="M4 16c5 3 11 3 16 0" stroke={color} strokeWidth={1.6} strokeLinecap="round" transform="rotate(-20 12 12)" />
    </Svg>
  ),
  dome: ({ size = 22, color = C.ink2 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M4 16a8 8 0 0116 0" stroke={color} strokeWidth={1.8} />
      <Path d="M3 16h18M12 4v4" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  ),
  tag: ({ size = 22, color = C.ink2 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Path d="M3 12l9-9 9 9-9 9z" stroke={color} strokeWidth={1.8} strokeLinejoin="round" />
      <Circle cx={12} cy={9} r={1.6} fill={color} />
    </Svg>
  ),
  user: ({ size = 22, color = C.ink2 }: IP) => (
    <Svg {...base(size)} fill="none">
      <Circle cx={12} cy={8} r={4} stroke={color} strokeWidth={1.8} />
      <Path d="M4 21a8 8 0 0116 0" stroke={color} strokeWidth={1.8} strokeLinecap="round" />
    </Svg>
  ),
};

export type IconName = keyof typeof Icon;
