export const GAME_CONFIG = {
  title: 'PORTOBBLE',
  subtitle: 'Maritime Logistics Puzzles',
  version: 'v0.7',
  width: 390,
  height: 700,
  colors: {
    deepWater: 0x102f3a,
    water: 0x397f87,
    waterLight: 0x75b4ae,
    foam: 0xb8ddd4,
    ink: 0x17313a,
    navy: 0x203e4a,
    cream: 0xf3ead4,
    paper: 0xfffbef,
    concrete: 0xb9ad91,
    timber: 0x765843,
    orange: 0xd98245,
    green: 0x4f8164,
    red: 0xb94c48,
    gold: 0xd8ad49,
  },
} as const;

const runtimeWindow = typeof window === 'undefined' ? undefined : window;
const runtimeSearch = new URLSearchParams(runtimeWindow?.location.search ?? '');

export const DEBUG_MODE = runtimeSearch.has('debug');
export const TOP_DOWN_PRESENTATION = runtimeSearch.get('visual') !== 'legacy';
export const REDUCED_MOTION = runtimeWindow?.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
