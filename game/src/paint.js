// A deliberately small brush box. All illustration is drawn locally in Canvas 2D.
export const C = {
  ink: '#152c40', deep: '#14283c', blue: '#244c66', teal: '#66b6b7', foam: '#c8e5d6',
  coral: '#bd6859', peach: '#e5a17e', gold: '#e6be76', cream: '#f8e5be', wood: '#6d4543'
};
export function path(ctx, points, fill, stroke, width = 1) {
  ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p));
  ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}
export function line(ctx, points, color, width = 1, dash = []) {
  ctx.beginPath(); points.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p));
  ctx.strokeStyle = color; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
}
export function ellipse(ctx, x, y, rx, ry, fill, stroke, width = 1) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}
export function rect(ctx, x, y, w, h, color, radius = 0, stroke = null) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, radius); ctx.fillStyle = color; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
}
export function text(ctx, value, x, y, size = 18, color = C.cream, align = 'left', family = 'Georgia', style = '') {
  ctx.font = `${style} ${size}px ${family}`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = color; ctx.fillText(value, x, y);
}
export function wrap(ctx, value, x, y, width, size = 20, color = C.cream, lineHeight = 27, family = 'Georgia') {
  ctx.font = `${size}px ${family}`;
  let current = '', row = 0;
  for (const word of value.split(' ')) {
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width > width && current) {
      text(ctx, current, x, y + row++ * lineHeight, size, color, 'left', family); current = word;
    } else current = next;
  }
  text(ctx, current, x, y + row * lineHeight, size, color, 'left', family);
  return row + 1;
}
export function gradient(ctx, x1, y1, x2, y2, stops) {
  const g = ctx.createLinearGradient(x1, y1, x2, y2);
  stops.forEach(([at, color]) => g.addColorStop(at, color)); return g;
}
export function crescent(ctx, x, y, size, color = C.gold) {
  ctx.save(); ctx.translate(x, y); ctx.scale(size / 25, size / 25);
  ctx.beginPath(); ctx.moveTo(9, -24); ctx.bezierCurveTo(-33, -27, -29, 31, 11, 22);
  ctx.bezierCurveTo(-10, 12, -12, -9, 9, -24); ctx.fillStyle = color; ctx.fill();
  ctx.restore();
}
export function fish(ctx, x, y, scale = 1, color = C.gold, direction = 1, embroidered = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale * direction, scale);
  path(ctx, [[-20, 0], [-39, -14], [-34, 2], [-39, 14]], color, C.deep, 1);
  ellipse(ctx, 0, 0, 25, 11, color, embroidered ? '#c5d6b1' : C.deep, 1.2);
  path(ctx, [[-6, -8], [2, -18], [12, -8]], color);
  line(ctx, [[9, -8], [5, 0], [9, 8]], C.blue, 1.5);
  ellipse(ctx, 15, -2, 2.6, 2.6, C.deep); ellipse(ctx, 15.5, -3, .8, .8, C.cream);
  line(ctx, [[23, 3], [18, 3]], C.deep, 1);
  if (embroidered) {
    line(ctx, [[-16, 0], [4, 0]], '#f8e5be88', 1, [2, 3]);
    for (let i = -10; i < 5; i += 6) line(ctx, [[i, -4], [i + 3, 4]], '#f8e5be66', .8);
  }
  ctx.restore();
}
export function itemIcon(ctx, id, x, y, scale = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  if (id === 'comb') {
    rect(ctx, -34, -12, 70, 13, '#b58a61', 5, '#f9d79e');
    for (let i = 0; i < 10; i++) {
      rect(ctx, -30 + i * 6.5, -3, 4.5, 22 - Math.abs(i - 4.5), '#ecedcc', 2);
      ellipse(ctx, -28 + i * 6.5, -7, 2.2, 2.2, '#fff7d8');
    }
    line(ctx, [[-28, -7], [26, -7]], '#fff0b8', 1);
  } else if (id === 'crescent') {
    crescent(ctx, 4, 0, 21, '#d7b16a');
    for (let i = 0; i < 8; i++) ellipse(ctx, -9 + Math.sin(i * 4) * 6, -15 + i * 4, 1, .7, '#8e684a');
  } else if (id === 'twine') {
    for (let i = 0; i < 4; i++) ellipse(ctx, i * 3 - 5, i % 2 * 6 - 2, 13, 9, null, '#d6b582', 2);
    line(ctx, [[-13, 3], [-22, 15], [-16, 17]], '#d6b582', 2);
  } else if (id === 'thimble') {
    path(ctx, [[-11, 14], [-9, -12], [-4, -17], [6, -17], [10, -12], [13, 14]], '#bb9661', C.gold, 1.3);
    for (let row = 0; row < 4; row++) for (let col = 0; col < 3; col++) ellipse(ctx, -5 + col * 5, -10 + row * 5, .9, .9, '#675547');
    line(ctx, [[-11, 11], [12, 11]], '#ffe6a0', 2);
  } else if (id === 'lavender') {
    for (let i = 0; i < 4; i++) {
      const tip = -12 + i * 7;
      line(ctx, [[0, 20], [tip, -19 - i % 2 * 5]], '#8a9d7b', 1.4);
      for (let k = 0; k < 4; k++) ellipse(ctx, tip * (1 - k * .06) + k % 2 * 3, -18 + k * 5 - i % 2 * 5, 3.4, 3, '#b5a4c6');
    }
    line(ctx, [[-5, 10], [7, 12]], C.gold, 2);
  }
  ctx.restore();
}
export function seeded(seed) {
  return () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
}
