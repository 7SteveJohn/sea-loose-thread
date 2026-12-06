import { C, line, ellipse, rect, text, wrap, gradient, itemIcon, fish } from './paint.js';
import { drawAttic, drawHarbour } from './scene.js';
import { HOTSPOTS, POCKETS, PLAY_BUTTON, REPLAY_BUTTON } from './hotspots.js';
import { ITEMS, progress } from './logic.js';

function button(ctx, box, label, hover, filled = true) {
  rect(ctx, box.x, box.y, box.w, box.h, filled ? (hover ? '#ffe5ad' : C.gold) : '#1b3045', 6, filled ? '#f9dca2' : '#526777');
  text(ctx, label, box.x + box.w / 2, box.y + box.h / 2 + 6, box.h > 40 ? 19 : 12, filled ? C.deep : C.cream, 'center', 'Arial', 'bold');
}
function topbar(ctx, s, view) {
  text(ctx, 'THE SEA HAS A LOOSE THREAD', 31, 34, 18, C.cream);
  text(ctx, 'NELL’S FIRST TIDE', 32, 53, 9, '#aab7b6', 'left', 'Arial');
  if (s.mode === 'playing') {
    const m = Math.floor(Math.ceil(s.remaining) / 60), sec = Math.ceil(s.remaining) % 60;
    text(ctx, `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`, 743, 40, 27, s.remaining < 60 ? '#f3a18c' : C.gold, 'right');
    text(ctx, 'UNTIL SUNRISE', 758, 39, 10, '#b8c7c0', 'left', 'Arial');
    for (let i = 0; i < 3; i++) ellipse(ctx, 916 + i * 19, 35, 4, 4, i < progress(s) ? C.gold : '#425667');
  }
  button(ctx, { x: 988, y: 19, w: 123, h: 32 }, 'RESTART  [R]', view.hover?.id === 'restart', false);
  button(ctx, { x: 1124, y: 19, w: 124, h: 32 }, view.muted ? 'SOUND OFF [M]' : 'SOUND ON [M]', view.hover?.id === 'mute', false);
}
function glow(ctx, x, y, radius, bright) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, bright ? '#ffdb922b' : '#ffdb920a'); g.addColorStop(.68, bright ? '#ffdb921a' : '#ffdb9207'); g.addColorStop(1, '#ffdb9200');
  ellipse(ctx, x, y, radius, radius, g);
}
function label(ctx, value, x, y, done = false, active = false) {
  ctx.font = 'bold 11px Arial'; const w = ctx.measureText(value).width + 30;
  rect(ctx, x - w / 2, y - 17, w, 25, done ? '#295352e8' : '#172c40e8', 12, active ? '#fff0b7' : '#b99b6e');
  text(ctx, value, x, y, 11, done ? '#c9e6cb' : C.cream, 'center', 'Arial', 'bold');
}
function roomCues(ctx, s, view, time) {
  const bright = s.shot === 'mid', hover = view.hover?.id;
  const features = [
    ['wheel', 237, 369, 70, '02  DRAIN WHEEL', 231, 330, s.drained],
    ['fringe', 564, 442, 57, '01  LOOSE THREAD', 562, 495, s.fringe],
    ['socket', 1094, 359, 55, '03  MOON SOCKET', 1096, 423, s.weight]
  ];
  features.forEach(([id, x, y, radius, name, lx, ly, done]) => {
    glow(ctx, x, y, radius + 13, bright || hover === id);
    if (bright || hover === id) ellipse(ctx, x, y, radius, radius * .9, null, '#f4d39a99', 1.3);
    const caption = done ? `${name.slice(0, 2)}  ${id === 'wheel' ? 'FLOOR DRAINED' : id === 'fringe' ? 'FRINGE MENDED' : 'MOON FITTED'}` : id === 'wheel' && s.wheelClear ? '02  TURN TO DRAIN' : name;
    label(ctx, caption, lx, ly, done, hover === id);
  });
  if (s.weight || hover === 'rope' || bright) label(ctx, 'PULL ROPE', 998, 516, false, hover === 'rope');
  if (!s.inventory.includes('comb')) label(ctx, 'TAKE COMB', 216, 534, false, hover === 'comb');
  if (!s.inventory.includes('crescent')) label(ctx, 'CORK MOON', 1196, 456, false, hover === 'crescent');
  // A small stitch-book checklist anchors the objective without covering the sea.
  rect(ctx, 35, 143, 223, 89, '#503b43c9', 5, '#d4aa7780');
  const tasks = [s.fringe ? 'Fringe tucked in' : 'Mend the loose fringe', s.drained ? 'Floorboards dry' : s.wheelClear ? 'Turn the freed wheel' : 'Untangle the drain wheel', s.hoisted ? 'Sea back in its basin' : s.weight ? 'Pull the balanced hoist' : 'Give the pulley a moon'];
  tasks.forEach((task, i) => {
    const complete = [s.fringe, s.drained, s.hoisted][i], y = 166 + i * 25;
    ellipse(ctx, 50, y - 4, 4, 4, complete ? '#c5dfb0' : null, '#dcc492', 1);
    if (complete) line(ctx, [[47, y - 4], [49, y - 2], [54, y - 8]], C.deep, 1);
    text(ctx, task, 63, y, 12, complete ? '#c6d1af' : '#f2d8ac', 'left', 'Arial');
  });
  for (const [id, x, y] of [['twine', 115, 441], ['thimble', 1143, 411], ['lavender', 866, 485]]) {
    if (!s.inventory.includes(id)) {
      const shimmer = .5 + Math.sin(time * 1.8 + x) * .2;
      ctx.save(); ctx.globalAlpha = shimmer;
      line(ctx, [[x - 5, y - 19], [x + 5, y - 19]], '#ffe1a0', 1); line(ctx, [[x, y - 24], [x, y - 14]], '#ffe1a0', 1); ctx.restore();
    }
  }
  if (!s.dialogue.length || bright) label(ctx, 'ASK THE MACKEREL', 801, 431, false, hover === 'fish');
  if (view.hover && HOTSPOTS.some(h => h.id === hover) && !s.selected && !['wheel', 'fringe', 'socket'].includes(hover)) {
    const h = view.hover;
    label(ctx, h.name.toUpperCase(), Math.max(112, Math.min(1147, h.x + h.w / 2)), h.y - 13, false, true);
  }
  if (view.keyboard && view.hover) {
    const h = view.hover; ctx.setLineDash([4, 4]);
    ctx.strokeStyle = '#ffe2a0'; ctx.lineWidth = 2; ctx.strokeRect(h.x - 4, h.y - 4, h.w + 8, h.h + 8); ctx.setLineDash([]);
  }
  if (s.selected && view.pointer && view.hover && HOTSPOTS.some(h => h.id === hover)) {
    const name = ITEMS.find(i => i.id === s.selected).name;
    const value = `Use ${name} → ${view.hover.name}`;
    ctx.font = '13px Arial'; const width = Math.min(470, ctx.measureText(value).width + 24);
    const x = Math.max(25, Math.min(1255 - width, view.pointer[0] + 15)), y = Math.max(100, Math.min(520, view.pointer[1] - 24));
    rect(ctx, x, y - 20, width, 29, '#14283cf0', 4, '#e7bf7d'); text(ctx, value, x + 12, y, 13, C.cream, 'left', 'Arial');
  }
}
function dialogue(ctx, s, view) {
  rect(ctx, 27, 554, 1226, 65, '#23394b', 5, '#5d6b6a');
  if (!s.dialogue.length) {
    text(ctx, s.selected ? 'Choose an object to use the selected item on.' : 'Examine the room. Ask the fish. Put every wave back where it belongs.', 48, 594, 18, '#c3cbbd');
    return;
  }
  const talking = s.speaker === 'THE MACKEREL';
  if (talking) fish(ctx, 65, 586, .48, '#bfd1bd', 1);
  text(ctx, s.speaker, talking ? 97 : 48, 570, 9, C.gold, 'left', 'Arial', 'bold');
  wrap(ctx, s.dialogue[s.line], talking ? 97 : 48, 590, 1015, 18, C.cream, 22);
  if (s.dialogue.length > 1) text(ctx, `${s.line + 1} / ${s.dialogue.length}   NEXT ›`, 1231, 590, 11, C.gold, 'right', 'Arial');
  else text(ctx, 'ESC TO CLOSE', 1231, 574, 9, '#95aaa8', 'right', 'Arial');
}
function inventory(ctx, s, view) {
  line(ctx, [[28, 624], [1252, 624]], '#53616a', 1);
  text(ctx, 'TIDE-KEEPER’S', 35, 648, 10, C.gold, 'left', 'Arial', 'bold');
  text(ctx, 'POCKETS', 35, 663, 13, C.cream, 'left', 'Arial');
  text(ctx, 'select → use', 35, 686, 11, '#94a6aa', 'left', 'Georgia', 'italic');
  POCKETS.forEach((box, i) => {
    const held = s.inventory.includes(box.id), selected = s.selected === box.id;
    const installed = box.id === 'crescent' && s.weight;
    rect(ctx, box.x, box.y, box.w, box.h, selected ? '#3c595e' : '#253b4d', 6, selected ? '#ffe0a0' : view.hover?.id === box.id ? '#b9c4ac' : '#435968');
    ctx.save(); ctx.globalAlpha = held ? (installed ? .6 : 1) : .28;
    itemIcon(ctx, box.id, box.x + (i < 2 ? 45 : 26), box.y + 31, i < 2 ? .85 : .7); ctx.restore();
    const x = box.x + (i < 2 ? 87 : 47);
    if (i < 2) text(ctx, ITEMS[i].name, x, box.y + 29, 17, held ? C.cream : '#8c9da3');
    else { text(ctx, ITEMS[i].name.split(' ')[0], x, box.y + 27, 13, held ? C.cream : '#8c9da3', 'left', 'Arial'); text(ctx, ITEMS[i].name.split(' ')[1], x, box.y + 43, 13, held ? C.cream : '#8c9da3', 'left', 'Arial'); }
    if (i < 2) text(ctx, installed ? 'FITTED IN PULLEY' : held ? selected ? 'SELECTED' : 'CLICK TO SELECT' : `ON ${ITEMS[i].home.toUpperCase()}`, x, box.y + 48, 9, selected ? C.gold : '#8eaaa9', 'left', 'Arial');
  });
}
function titleScreen(ctx, s, view, time) {
  drawAttic(ctx, s, time, 1);
  rect(ctx, 0, 0, 1280, 720, gradient(ctx, 0, 0, 980, 0, [[0, '#152b40'], [.34, '#152b40fb'], [.56, '#152b40a8'], [1, '#152b4000']]));
  rect(ctx, 0, 551, 1280, 169, gradient(ctx, 0, 551, 0, 720, [[0, '#14293d00'], [.6, '#14293d'], [1, '#14293d']]));
  text(ctx, 'A SMALL ADVENTURE ABOUT A VERY LARGE SEA', 93, 118, 11, C.gold, 'left', 'Arial');
  text(ctx, 'The Sea Has', 88, 213, 65, C.cream);
  text(ctx, 'a Loose Thread', 88, 286, 65, C.cream);
  line(ctx, [[94, 314], [254, 314], [267, 322], [280, 314], [451, 314]], '#c4a374', 1);
  wrap(ctx, 'Someone folded the ocean away overnight. Now it is coming undone.', 94, 360, 390, 23, '#d9d5bf', 31);
  text(ctx, 'One apprentice. One opinionated mackerel.', 94, 423, 16, '#bac9c3', 'left', 'Georgia', 'italic');
  text(ctx, 'Twelve minutes to mend the tide.', 94, 448, 16, '#bac9c3', 'left', 'Georgia', 'italic');
  button(ctx, PLAY_BUTTON, 'ENTER THE ATTIC    →', view.hover?.id === 'begin');
  text(ctx, 'CLICK TO EXAMINE  ·  SELECT A TOOL, THEN AN OBJECT', 94, 564, 10, C.gold, 'left', 'Arial');
  text(ctx, 'Tab / arrows to explore   •   Enter to interact   •   Esc to close', 94, 590, 13, '#b5c5c1', 'left', 'Arial');
  text(ctx, 'Headphones welcome. The fish is less welcoming.', 94, 620, 14, '#849eaa', 'left', 'Georgia', 'italic');
  text(ctx, 'THE TIDE-KEEPER’S TALES     /     No. 01', 94, 682, 10, '#adbaaf', 'left', 'Arial');
  button(ctx, { x: 1124, y: 19, w: 124, h: 32 }, view.muted ? 'SOUND OFF [M]' : 'SOUND ON [M]', view.hover?.id === 'mute', false);
}
function ending(ctx, s, view, time) {
  if (s.mode === 'win') {
    drawHarbour(ctx, time);
    rect(ctx, 0, 0, 1280, 315, gradient(ctx, 0, 0, 0, 315, [[0, '#172c40ed'], [1, '#172c4000']]));
    text(ctx, 'THE TIDE IS HOME', 640, 88, 12, '#f6d597', 'center', 'Arial', 'bold');
    text(ctx, 'Every wave, back home.', 640, 158, 56, C.cream, 'center');
    text(ctx, 'The sun rises on an ocean that is once again an ocean.', 640, 204, 21, C.cream, 'center');
    text(ctx, '“I shall leave a glowing review. Four fins.” — the mackerel', 640, 245, 17, '#f4d9b7', 'center', 'Georgia', 'italic');
    rect(ctx, 384, 576, 512, 58, '#172e43e8', 6, '#8c9988');
    text(ctx, 'FRINGE MENDED   ·   FLOOR DRAINED   ·   SEA RETURNED', 640, 601, 11, C.gold, 'center', 'Arial');
    text(ctx, `${Math.floor(s.remaining / 60)}m ${String(Math.floor(s.remaining % 60)).padStart(2, '0')}s of night to spare`, 640, 621, 13, '#c8d3c3', 'center');
  } else {
    drawAttic(ctx, s, time, 1);
    rect(ctx, 20, 260, 1240, 291, gradient(ctx, 0, 260, 0, 551, [[0, '#4e99a7b8'], [1, '#153c5df5']]));
    for (let i = 0; i < 9; i++) fish(ctx, 96 + i * 133, 301 + i % 3 * 77, .8, '#bad5c1', i % 2 ? 1 : -1);
    rect(ctx, 0, 0, 1280, 720, '#10273ed4');
    text(ctx, 'A LITTLE TOO MUCH TIDE', 640, 152, 12, C.gold, 'center', 'Arial');
    text(ctx, 'The attic is an aquarium.', 640, 229, 53, C.cream, 'center');
    text(ctx, 'The mackerel is delighted. The floorboards are less so.', 640, 282, 22, '#c6dbce', 'center');
    text(ctx, '“On the bright side, I’m no longer breakfast-shaped.”', 640, 341, 19, '#d7d6bd', 'center', 'Georgia', 'italic');
    text(ctx, 'Another dawn. Another chance to put things right.', 640, 401, 18, '#afc8c4', 'center');
  }
  button(ctx, REPLAY_BUTTON, 'WIND BACK THE TIDE    ↻', view.hover?.id === 'replay');
  text(ctx, 'OR PRESS R TO REPLAY', 640, 566, 10, C.cream, 'center', 'Arial');
  button(ctx, { x: 1124, y: 19, w: 124, h: 32 }, view.muted ? 'SOUND OFF [M]' : 'SOUND ON [M]', view.hover?.id === 'mute', false);
}

export function render(ctx, s, view, time) {
  rect(ctx, 0, 0, 1280, 720, C.deep);
  if (s.mode === 'title') { titleScreen(ctx, s, view, time); return; }
  if (s.mode === 'win' && view.hoist < 1 && !s.shot) {
    drawAttic(ctx, s, time, 0, view.hoist); topbar(ctx, s, view);
    text(ctx, 'The fish slip home between the stitches. Nell pulls the last wave into the dawn.', 640, 601, 21, C.cream, 'center'); return;
  }
  if (s.mode !== 'playing') { ending(ctx, s, view, time); return; }
  topbar(ctx, s, view); drawAttic(ctx, s, time, view.water); roomCues(ctx, s, view, time);
  dialogue(ctx, s, view); inventory(ctx, s, view);
  text(ctx, 'TAB / ARROWS: EXPLORE     ENTER: INTERACT     ESC: CLOSE / DESELECT', 640, 713, 8, '#8fa6aa', 'center', 'Arial');
}
