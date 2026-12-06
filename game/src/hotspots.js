// Hit rectangles use the same 1280 × 720 coordinate system as the painting.
export const HOTSPOTS = [
  { id: 'wheel', name: 'brass drain wheel', x: 157, y: 305, w: 163, h: 136 },
  { id: 'fringe', name: 'torn sea-fringe', x: 494, y: 355, w: 136, h: 153 },
  { id: 'socket', name: 'moon-shaped socket', x: 1035, y: 305, w: 105, h: 100 },
  { id: 'rope', name: 'pulley rope', x: 971, y: 395, w: 63, h: 119 },
  { id: 'fish', name: 'talk to the mackerel', x: 750, y: 440, w: 95, h: 81 },
  { id: 'nell', name: "Nell's thoughts", x: 639, y: 359, w: 108, h: 180 },
  { id: 'comb', name: 'take pearl-toothed comb', x: 157, y: 470, w: 116, h: 42 },
  { id: 'crescent', name: 'take cork crescent', x: 1171, y: 393, w: 60, h: 57 },
  { id: 'twine', name: 'take knotted twine', x: 82, y: 430, w: 65, h: 46 },
  { id: 'thimble', name: 'take brass thimble', x: 1124, y: 400, w: 39, h: 43 },
  { id: 'lavender', name: 'take dried lavender', x: 844, y: 470, w: 48, h: 56 }
];
export const POCKETS = [
  { id: 'comb', x: 151, y: 630, w: 284, h: 66 },
  { id: 'crescent', x: 445, y: 630, w: 284, h: 66 },
  { id: 'twine', x: 749, y: 630, w: 157, h: 66 },
  { id: 'thimble', x: 916, y: 630, w: 157, h: 66 },
  { id: 'lavender', x: 1083, y: 630, w: 169, h: 66 }
];
export const CONTROLS = [
  { id: 'mute', name: 'toggle sound', x: 1124, y: 19, w: 124, h: 32 },
  { id: 'restart', name: 'restart', x: 988, y: 19, w: 123, h: 32 }
];
export const PLAY_BUTTON = { id: 'begin', name: 'enter the attic', x: 91, y: 463, w: 285, h: 58 };
export const REPLAY_BUTTON = { id: 'replay', name: 'play again', x: 477, y: 498, w: 326, h: 57 };
export const DIALOGUE_BUTTON = { id: 'next', name: 'next dialogue line', x: 28, y: 553, w: 1224, h: 65 };
export function contains(h, x, y) { return x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h; }
export function targets(s) {
  if (s.mode === 'title') return [PLAY_BUTTON, CONTROLS[0]];
  if (s.mode !== 'playing') return [REPLAY_BUTTON, CONTROLS[0]];
  return [...HOTSPOTS.filter(h => !s.inventory.includes(h.id)), ...POCKETS, ...CONTROLS, ...(s.dialogue.length ? [DIALOGUE_BUTTON] : [])];
}
