import { C, path, line, ellipse, rect, text, gradient, crescent, fish, itemIcon, seeded } from './paint.js';

const random = seeded(1741);
const flecks = Array.from({ length: 1100 }, () => [random() * 1280, 70 + random() * 480, random() * 7 + 2, random()]);

function wall(ctx, dawn) {
  rect(ctx, 20, 71, 1240, 480, gradient(ctx, 0, 90, 0, 550, [[0, '#8a4b50'], [.55, '#cd7e68'], [1, '#e7ad83']]));
  path(ctx, [[20, 71], [320, 71], [20, 316]], '#462f3d');
  path(ctx, [[879, 71], [1260, 71], [1260, 292]], '#703e48');
  // Crooked timbers and their warm, worn edges.
  path(ctx, [[27, 282], [307, 73], [352, 73], [35, 320]], '#513b43', '#342f3e', 3);
  line(ctx, [[42, 292], [323, 78]], '#b07862', 4);
  path(ctx, [[863, 73], [901, 73], [1260, 268], [1260, 305]], '#50343d', '#382f3b', 3);
  line(ctx, [[889, 81], [1255, 284]], '#a16c58', 3);
  path(ctx, [[52, 91], [1236, 99], [1236, 125], [50, 116]], '#4d343d', '#302c39', 2);
  line(ctx, [[59, 116], [1224, 122]], '#af7861', 3);
  path(ctx, [[76, 258], [99, 246], [113, 512], [84, 524]], '#6f4644');
  path(ctx, [[1220, 276], [1241, 283], [1232, 523], [1208, 520]], '#704643');
  for (let i = 0; i < 5; i++) {
    line(ctx, [[107 + i * 228, 128], [121 + i * 228, 450]], '#754c4630', 2);
    ellipse(ctx, 151 + i * 238, 199 + i % 2 * 47, 6, 13, null, '#8d50463c', 1);
  }
  // Arched window: the sleeping harbour has no sea yet.
  ctx.save(); ctx.beginPath(); ctx.moveTo(1117, 421); ctx.lineTo(1117, 228);
  ctx.bezierCurveTo(1117, 141, 1230, 141, 1230, 228); ctx.lineTo(1230, 421); ctx.closePath();
  ctx.fillStyle = '#573e46'; ctx.fill(); ctx.lineWidth = 11; ctx.strokeStyle = '#784b48'; ctx.stroke(); ctx.clip();
  rect(ctx, 1126, 168, 97, 252, gradient(ctx, 0, 168, 0, 421, [[0, dawn ? '#f5c095' : '#203e5a'], [1, '#b58d8b']]));
  ellipse(ctx, 1188, 205, 17, 17, '#f3dcad'); ellipse(ctx, 1195, 200, 17, 17, '#2b4761');
  for (let i = 0; i < 9; i++) ellipse(ctx, 1133 + i * 10, 202 + (i * 31) % 90, 1, 1, '#f6e4bb');
  path(ctx, [[1117, 350], [1140, 331], [1150, 349], [1159, 322], [1176, 341], [1194, 316], [1210, 341], [1230, 330], [1230, 421], [1117, 421]], '#374856');
  rect(ctx, 1118, 377, 114, 45, '#997e7b');
  for (let i = 0; i < 4; i++) {
    path(ctx, [[1127 + i * 28, 393], [1144 + i * 28, 393], [1140 + i * 28, 399], [1131 + i * 28, 400]], '#433e4a');
    line(ctx, [[1135 + i * 28, 394], [1135 + i * 28, 371]], '#60505b', 1);
  }
  line(ctx, [[1172, 170], [1172, 417]], '#a27a61', 6); line(ctx, [[1122, 279], [1229, 279]], '#a27a61', 6);
  ctx.restore();
  path(ctx, [[1103, 417], [1239, 417], [1244, 431], [1100, 432]], '#d3a078', '#795146', 2);
  path(ctx, [[1129, 280], [1219, 280], [1005, 549], [758, 549]], '#ffe5a51b');
  // Lamps cast pools of coral light around the enormous cold ocean.
  line(ctx, [[160, 116], [160, 186]], '#362f3b', 3);
  ellipse(ctx, 160, 227, 86, 93, gradient(ctx, 80, 220, 240, 220, [[0, '#f6bf6a00'], [.5, '#f6bf6a39'], [1, '#f6bf6a00']]));
  path(ctx, [[145, 199], [176, 199], [183, 235], [137, 235]], '#f4c276', '#533943', 4);
  ellipse(ctx, 161, 217, 6, 14, '#fff2bf');
  line(ctx, [[144, 205], [178, 205]], '#865c48', 3); line(ctx, [[147, 230], [174, 230]], '#865c48', 3);
}

function floor(ctx, water, time, leaking) {
  path(ctx, [[20, 474], [1260, 474], [1260, 551], [20, 551]], '#81554c');
  for (let i = 0; i < 15; i++) {
    const x = -140 + i * 112;
    path(ctx, [[x + 90, 474], [x + 171, 474], [x + 212, 551], [x + 107, 551]], i % 2 ? '#a77158' : '#b47c60', '#624743', 1.5);
    line(ctx, [[x + 120, 485], [x + 135, 523], [x + 142, 544]], '#e0a57840', 1);
  }
  ellipse(ctx, 571, 529, 33, 6, '#332e3c55');
  const surface = 537 - 33 * water;
  ctx.save(); ctx.globalAlpha = .76 * water;
  ctx.beginPath(); ctx.moveTo(20, 551); ctx.lineTo(20, surface);
  for (let x = 20; x <= 1260; x += 12) ctx.lineTo(x, surface + Math.sin(x / 79 + time) * 3);
  ctx.lineTo(1260, 551); ctx.closePath(); ctx.fillStyle = gradient(ctx, 0, surface, 0, 552, [[0, '#79bfc3b0'], [1, '#264a6980']]); ctx.fill();
  for (let i = 0; i < 26; i++) {
    const x = 40 + (i * 157) % 1160, y = surface + 6 + i % 3 * 10;
    line(ctx, [[x, y], [x + 18 + i % 5 * 9, y - 1]], '#e1eac67a', 1);
  }
  ctx.restore();
  if (leaking) {
    for (let i = 0; i < 4; i++) {
      const y = 461 + ((time * 92 + i * 17) % 63);
      ellipse(ctx, 567 + Math.sin(i * 5) * 3, y, 2.2, 5, '#b1f4e1');
    }
    ellipse(ctx, 569, 528, 10 + time * 8 % 23, 3 + time * 2 % 5, null, '#b1f4e1', 1);
  }
}

function sea(ctx, s, time, lift) {
  ctx.save(); ctx.translate(0, -lift * 345);
  // The far folds are heavy, almost opaque; the middle has luminous translucent stitches.
  path(ctx, [[320, 130], [958, 123], [1009, 350], [982, 405], [363, 438], [328, 398]], '#112e46', '#17293b', 5);
  ctx.save(); ctx.beginPath(); ctx.moveTo(349, 128);
  ctx.bezierCurveTo(510, 155, 779, 101, 953, 129);
  ctx.bezierCurveTo(942, 201, 1010, 285, 977, 389);
  ctx.bezierCurveTo(791, 352, 556, 462, 361, 405); ctx.bezierCurveTo(381, 310, 327, 236, 349, 128); ctx.closePath();
  ctx.fillStyle = gradient(ctx, 344, 150, 968, 405, [[0, '#18364e'], [.38, '#22506a'], [.6, '#123a59'], [1, '#1a324d']]); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#ba9564'; ctx.stroke(); ctx.clip();
  // Woven border, little diamond knots and the inward seam.
  for (let x = 354; x < 1000; x += 19) {
    path(ctx, [[x, 139], [x + 7, 147], [x + 1, 156], [x - 6, 148]], '#d8b87e88');
    line(ctx, [[x, 377], [x + 8, 392], [x + 2, 403]], '#d4b878', 2);
  }
  line(ctx, [[373, 166], [552, 174], [774, 148], [930, 160]], '#d5ac7377', 1.7, [4, 5]);
  // Broad scumbled pigment follows folds in the cloth, under the fine stitches.
  for (let i = 0; i < 16; i++) {
    const x = 365 + i * 42;
    ctx.beginPath(); ctx.moveTo(x, 157); ctx.bezierCurveTo(x - 14, 229, x + 29, 309, x + 2, 401);
    ctx.strokeStyle = i % 3 ? '#9bb6ab0b' : '#041e3b20'; ctx.lineWidth = 15 + i % 3 * 8; ctx.stroke();
  }
  // Tiny border flowers make this an heirloom carpet rather than a sheet of water.
  for (let i = 0; i < 14; i++) {
    const x = 385 + i * 41, y = 162 + Math.sin(i / 2.1) * 7;
    for (let petal = 0; petal < 4; petal++) ellipse(ctx, x + Math.cos(petal * Math.PI / 2) * 4, y + Math.sin(petal * Math.PI / 2) * 4, 2, 2, '#cba87c99');
    ellipse(ctx, x, y, 1.5, 1.5, '#dbe0b7');
  }
  // Embroidered waves repeat like a Persian carpet, each crest hand-sewn.
  for (let row = 0; row < 5; row++) {
    const base = 188 + row * 39;
    ctx.beginPath(); ctx.moveTo(346, base);
    for (let x = 346; x < 1004; x += 6) ctx.lineTo(x, base + Math.sin(x / 41 + row * .9) * 12 + Math.sin(x / 125) * 10);
    ctx.strokeStyle = ['#81bbb29a', '#badacc8c', '#54a8ab80', '#c3ddc39a', '#6aaba788'][row]; ctx.lineWidth = row % 2 ? 2 : 8; ctx.stroke();
    ctx.setLineDash([3, 5]); ctx.strokeStyle = '#e1d9b395'; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]);
    for (let x = 394 + row % 2 * 30; x < 951; x += 83) {
      ctx.beginPath(); ctx.arc(x, base - 5 + Math.sin(x / 125) * 10, 11, Math.PI * .3, Math.PI * 1.8, true);
      ctx.strokeStyle = '#b9ded1ab'; ctx.lineWidth = 2; ctx.stroke();
      ellipse(ctx, x - 7, base - 17, 2, 2, '#eee1b5a0');
    }
  }
  // A compass-flower medallion sewn into the ocean.
  ctx.save(); ctx.translate(674, 272); ctx.scale(1.5, .94);
  for (let i = 0; i < 12; i++) {
    ctx.save(); ctx.rotate(i * Math.PI / 6);
    path(ctx, [[0, -80], [12, -45], [0, -29], [-12, -45]], '#4c8d976b', '#e6be7688', 1); ctx.restore();
  }
  ellipse(ctx, 0, 0, 32, 32, '#173c57', '#c1b28099', 2);
  for (let i = 0; i < 8; i++) {
    ctx.save(); ctx.rotate(i * Math.PI / 4); path(ctx, [[0, -26], [8, 0], [0, 26], [-8, 0]], '#83b9b566'); ctx.restore();
  }
  ellipse(ctx, 0, 0, 8, 8, '#d9bc7c'); ctx.restore();
  const swimmers = [[426, 205, .67, '#e7b77b', 1], [563, 232, .6, '#c3d7bd', -1], [816, 208, .8, '#e5ae8a', 1], [885, 303, .7, '#d4c68d', -1], [724, 344, .52, '#a9cac0', 1], [463, 344, .64, '#c8d3b2', 1], [755, 184, .4, '#e5b77c', -1]];
  swimmers.forEach(([x, y, scale, color, dir], i) => fish(ctx, x + Math.sin(time * .45 + i) * 10, y + Math.sin(time + i) * 3, scale, color, dir, true));
  // The veil of vertical warp threads puts the little fish under the stitches.
  for (let x = 360; x < 990; x += 5) line(ctx, [[x, 140], [x + Math.sin(x) * 4, 410]], '#aad7c30d', 1);
  for (let i = 0; i < 210; i++) {
    const x = 363 + (i * 127) % 621, y = 150 + (i * 71) % 257;
    line(ctx, [[x, y], [x + 3, y - 2]], '#e7d7a32b', 1);
  }
  ctx.restore();
  // Heavy scalloped fringe, stitched edge and tassels.
  ctx.beginPath(); ctx.moveTo(360, 405); ctx.bezierCurveTo(545, 462, 790, 353, 977, 389);
  ctx.strokeStyle = '#e0c694'; ctx.lineWidth = 5; ctx.stroke();
  for (let i = 0; i < 58; i++) {
    const x = 366 + i * 10.6, y = 405 - (x - 366) * .026 + Math.sin(i / 8.6) * 20;
    const gap = !s.fringe && x > 533 && x < 583;
    if (!gap) {
      line(ctx, [[x, y], [x - 2, y + 17 + i % 3 * 3]], '#c4d1b2', 1.7);
      line(ctx, [[x + 3, y], [x + 2, y + 18 + i % 3 * 3]], '#799e9c', 1);
      ellipse(ctx, x - 1, y + 20 + i % 3 * 3, 2.3, 3, '#cdbd8b');
    }
  }
  // The loose thread leaks real water; once combed, it is an unbroken gold seam.
  ctx.save(); ctx.shadowColor = '#a5fae2'; ctx.shadowBlur = s.fringe ? 7 : 17;
  if (!s.fringe) {
    ctx.beginPath(); ctx.moveTo(544, 408); ctx.bezierCurveTo(520, 432, 588, 420, 563, 447); ctx.bezierCurveTo(552, 459, 572, 457, 567, 472);
    ctx.strokeStyle = '#bcffe3'; ctx.lineWidth = 3; ctx.stroke();
    path(ctx, [[542, 404], [555, 392], [566, 408], [579, 397], [582, 416]], '#79c4bd');
    fish(ctx, 531 + Math.sin(time) * 7, 451, .32, '#e7b481', -1);
  } else {
    line(ctx, [[535, 418], [552, 417], [570, 415], [585, 413]], '#c4f3cf', 2.5, [3, 3]);
    fish(ctx, 548 + Math.sin(time) * 5, 384, .36, '#e7b481', 1, true);
  }
  ctx.restore();
  if (lift > 0) {
    // Strays swim upward into the fabric as the hoist draws the sea home.
    for (let i = 0; i < 5; i++) fish(ctx, 442 + i * 91 + Math.sin(time + i) * 8, 469 - lift * (75 + i * 8), .42, '#d8d7b7', i % 2 ? -1 : 1, true);
  }
  // Little brass loops actually suspend the fabric from the rafter.
  for (const x of [361, 490, 786, 934]) {
    ellipse(ctx, x, 128, 8, 13, null, '#d2ab70', 3); line(ctx, [[x, 116], [x + 1, 106]], '#b29265', 3);
  }
  ctx.restore();
}

function wheel(ctx, s, time, water) {
  // Pipe, drain grille, and a very legible instruction plaque.
  line(ctx, [[237, 387], [235, 491], [309, 503]], '#503c40', 19);
  line(ctx, [[237, 387], [235, 491], [309, 503]], '#a57c55', 12);
  line(ctx, [[240, 403], [240, 487], [306, 499]], '#d9b477', 2);
  ellipse(ctx, 309, 510, 28, 9, '#31414a', '#d8ad6d', 3);
  for (let i = -2; i <= 2; i++) line(ctx, [[293 + i * 7, 506], [301 + i * 7, 515]], '#ad936f', 2);
  line(ctx, [[170, 249], [180, 262]], '#dfc390', 1); line(ctx, [[287, 245], [274, 262]], '#dfc390', 1);
  path(ctx, [[151, 263], [299, 260], [302, 305], [149, 308]], '#e3bd86', '#7b5544', 3);
  text(ctx, 'DRAIN THE STRAYS', 225, 281, 12, '#604b42', 'center', 'Arial', 'bold');
  text(ctx, 'clear spokes • turn wheel', 225, 298, 11, '#604b42', 'center', 'Georgia', 'italic');
  ctx.save(); ctx.translate(237, 369); ctx.rotate(s.drained ? (1 - water) * Math.PI * 4 : Math.sin(time * .2) * .012);
  ellipse(ctx, 3, 4, 57, 57, '#4a3a4055', '#443944', 11);
  ellipse(ctx, 0, 0, 56, 56, null, '#9c754b', 12); ellipse(ctx, 0, 0, 56, 56, null, '#f2c77d', 5);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3;
    line(ctx, [[Math.cos(a) * 10, Math.sin(a) * 10], [Math.cos(a) * 53, Math.sin(a) * 53]], '#c49a60', 9);
    line(ctx, [[Math.cos(a) * 10 - 1, Math.sin(a) * 10 - 1], [Math.cos(a) * 53 - 1, Math.sin(a) * 53 - 1]], '#f1ce86', 2);
  }
  ellipse(ctx, 0, 0, 17, 17, '#dab77a', '#714d40', 3);
  line(ctx, [[-42, -34], [42, 34]], '#e0b36d', 12); line(ctx, [[-44, -35], [40, 31]], '#ffe0a0', 3);
  ellipse(ctx, 39, 32, 8, 8, '#f2c477', '#765143', 2);
  if (!s.wheelClear) {
    for (let i = 0; i < 7; i++) {
      ctx.beginPath(); ctx.moveTo(-27 + i * 5, -40); ctx.bezierCurveTo(31, -20 + i * 8, -41, 8 + i * 2, 31 - i * 3, 32);
      ctx.strokeStyle = i % 2 ? '#96d8cb' : '#2f7488'; ctx.lineWidth = 2.5; ctx.stroke();
    }
  }
  ctx.restore();
  if (s.drained) text(ctx, 'DRY AS A BISCUIT', 238, 447, 11, C.cream, 'center', 'Arial');
}

function pulley(ctx, s, time, lift) {
  line(ctx, [[1058, 123], [1061, 172]], '#e2c491', 7);
  path(ctx, [[1019, 190], [1037, 172], [1088, 170], [1106, 192], [1101, 268], [1088, 286], [1040, 286], [1021, 266]], '#68473f', '#d5a767', 4);
  ctx.save(); ctx.translate(1062, 231); ctx.rotate(lift * 7 + (s.weight ? Math.sin(time) * .025 : 0));
  ellipse(ctx, 0, 0, 39, 39, '#a97f50', '#332d39', 4);
  ellipse(ctx, 0, 0, 31, 31, '#514343', '#e6bb7c', 3);
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * .4; line(ctx, [[0, 0], [Math.cos(a) * 31, Math.sin(a) * 31]], '#b58e5c', 6);
  }
  ellipse(ctx, 0, 0, 9, 9, '#e0bb7e', '#715143', 2); ctx.restore();
  // Left rope is the usable handle; right rope holds the moon socket.
  line(ctx, [[1023, 229], [1004, 306], [1001, 448 - lift * 100]], '#3e343b', 7);
  line(ctx, [[1023, 229], [1004, 306], [1001, 448 - lift * 100]], '#d7bc8d', 4);
  line(ctx, [[1023, 229], [1004, 306], [1001, 448 - lift * 100]], '#8f7559', 1.5, [3, 4]);
  line(ctx, [[1099, 233], [1094, 319 + lift * 90]], '#d7bc8d', 4);
  ctx.save(); ctx.translate(0, lift * 90);
  path(ctx, [[1051, 322], [1131, 320], [1136, 396], [1049, 399]], '#6e4c43', '#c89b60', 4);
  line(ctx, [[1058, 329], [1124, 327], [1127, 389]], '#e3b775', 1.5);
  crescent(ctx, 1095, 359, 29, '#292c38');
  crescent(ctx, 1097, 359, 25, s.weight ? '#e5be77' : '#1b2f40');
  if (!s.weight) { ctx.setLineDash([2, 3]); ctx.strokeStyle = '#e7d194'; ctx.lineWidth = 1; ctx.stroke(); ctx.setLineDash([]); }
  for (const [x, y] of [[1058, 330], [1124, 330], [1058, 389], [1126, 388]]) ellipse(ctx, x, y, 2.7, 2.7, '#ecc780');
  ctx.restore();
  ctx.save(); ctx.translate(1001, 456 - lift * 100);
  ellipse(ctx, 0, 0, 12, 20, null, '#e0c694', 5); line(ctx, [[-8, 18], [8, 18]], '#9c7554', 4); ctx.restore();
  text(ctx, 'SEAL · DRAIN · LIFT', 1069, 300, 11, '#f6d9a3', 'center', 'Arial', 'bold');
}

export function nell(ctx, x = 689, y = 485, scale = 1, time = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  ellipse(ctx, 0, 45, 51, 8, '#2530443d');
  // Oversized yellow boots are the brightest small shapes in the attic.
  path(ctx, [[-27, 1], [-7, 1], [-5, 37], [3, 39], [3, 48], [-37, 48], [-38, 38], [-28, 33]], '#e6b947', '#705345', 2);
  path(ctx, [[11, 1], [31, 1], [32, 34], [43, 39], [42, 48], [9, 48]], '#f2c652', '#705345', 2);
  line(ctx, [[-32, 13], [-12, 13]], '#ffe294', 3); line(ctx, [[13, 13], [29, 13]], '#ffe294', 3);
  line(ctx, [[-34, 45], [0, 45]], '#9e793e', 2); line(ctx, [[12, 45], [41, 45]], '#9e793e', 2);
  path(ctx, [[-23, -68], [23, -69], [31, -8], [25, 8], [-27, 7], [-32, -9]], '#6d9190', '#314454', 2);
  path(ctx, [[-18, -61], [2, -39], [22, -63], [29, -5], [-26, -5]], '#c88b69');
  line(ctx, [[-16, -52], [-20, -12]], '#ead0a2', 1, [3, 4]); line(ctx, [[16, -52], [21, -12]], '#ead0a2', 1, [3, 4]);
  rect(ctx, -13, -23, 25, 18, '#946451', 2, '#e0b084');
  line(ctx, [[-26, -58], [-39, -34], [-55, -34]], '#6a8b8a', 13); ellipse(ctx, -57, -33, 7, 6, '#efbc91');
  line(ctx, [[24, -58], [36, -36], [52, -42]], '#6a8b8a', 13); ellipse(ctx, 53, -42, 7, 6, '#efbc91');
  rect(ctx, -5, -82, 14, 19, '#dc9a77', 4);
  // A lopsided braid, little nose, and a worried upward look.
  ellipse(ctx, 0, -101, 30, 35, '#503c3f');
  for (let i = 0; i < 5; i++) ellipse(ctx, 25 + i % 2 * 3, -81 + i * 7, 7 - i * .6, 6, '#62403b');
  ellipse(ctx, 0, -99, 24, 29, '#efb98f');
  path(ctx, [[-27, -105], [-21, -125], [-2, -134], [20, -122], [27, -101], [9, -118], [-8, -108], [-22, -111], [-23, -90]], '#583e3e');
  ellipse(ctx, -8, -101, 2, 2.5, '#223649'); ellipse(ctx, 12, -103, 2, 2.5, '#223649');
  line(ctx, [[-12, -110], [-4, -112]], '#62413d', 1.6); line(ctx, [[9, -113], [17, -111]], '#62413d', 1.6);
  path(ctx, [[4, -102], [8, -94], [2, -93]], '#d99576');
  line(ctx, [[-3, -84], [5, -83], [10, -85]], '#87534c', 1.5);
  ellipse(ctx, -15, -91, 5, 2, '#de947a66');
  path(ctx, [[-28, -122], [-16, -137], [15, -139], [27, -122]], '#8da1a0', '#334757', 2);
  path(ctx, [[-31, -123], [28, -125], [34, -119], [-34, -117]], '#b6b79a', '#40525a', 1);
  line(ctx, [[-18, -129], [11, -131]], '#e5d3a4', 1.2, [2, 3]);
  ctx.restore();
}

function mackerel(ctx, time) {
  // Teacup rests beside Nell, atop a wonky three-legged milking stool.
  line(ctx, [[774, 513], [764, 546]], '#5c4140', 7); line(ctx, [[813, 514], [820, 546]], '#5c4140', 7);
  ellipse(ctx, 794, 513, 37, 9, '#c28d65', '#684c43', 2);
  ellipse(ctx, 798, 502, 31, 5, '#d7ba96'); ellipse(ctx, 821, 489, 13, 10, null, '#f1d6b2', 5);
  path(ctx, [[770, 479], [821, 479], [815, 499], [806, 504], [783, 502], [776, 495]], '#eacba9', '#6a5750', 2);
  ellipse(ctx, 796, 480, 25, 6, '#675651', '#ffe5bd', 2);
  ctx.save(); ctx.translate(794, 473 + Math.sin(time * 1.5) * 1.7); ctx.rotate(-.3);
  ellipse(ctx, 0, -2, 16, 29, gradient(ctx, -15, 0, 16, 0, [[0, '#547f88'], [.6, '#bbcec0'], [1, '#e6dbb7']]), '#304957', 1.5);
  path(ctx, [[-12, 4], [-25, 12], [-13, 14]], '#8dafa5', '#3f666c', 1);
  for (let i = 0; i < 5; i++) line(ctx, [[-12, -13 + i * 6], [-4, -9 + i * 6]], '#315d6a', 2);
  ellipse(ctx, 8, -16, 5, 6, '#fff2cc', '#365463', 1); ellipse(ctx, 10, -16, 2.5, 3, '#1a3449');
  line(ctx, [[4, -24], [14, -23]], '#304454', 2); line(ctx, [[9, -4], [16, -2]], '#3c5260', 2);
  ctx.restore();
  path(ctx, [[787, 488], [792, 484], [795, 489], [792, 493]], null, '#7d9290', 1);
}

function props(ctx, s) {
  // Open drawer / workbench, a tide ledger, and the two important tools.
  line(ctx, [[163, 489], [158, 548]], '#593f40', 10); line(ctx, [[286, 490], [291, 548]], '#593f40', 10);
  path(ctx, [[143, 480], [282, 476], [299, 491], [142, 500]], '#d6a477', '#754e45', 2);
  path(ctx, [[145, 500], [288, 491], [285, 515], [146, 522]], '#8d5c4c', '#563e40', 2);
  line(ctx, [[171, 508], [264, 502]], '#dda577', 1);
  ellipse(ctx, 224, 512, 5, 2, '#d9b77d');
  path(ctx, [[65, 432], [142, 425], [163, 441], [88, 451]], '#624743', '#c89b71', 2);
  path(ctx, [[87, 451], [163, 441], [160, 467], [86, 478]], '#ad775c', '#664843', 2);
  ellipse(ctx, 125, 462, 6, 3, '#d5b27c');
  path(ctx, [[303, 488], [322, 480], [349, 483], [347, 498], [321, 495]], '#e3c596', '#865d49', 1);
  line(ctx, [[322, 483], [322, 494]], '#987455', 1);
  if (!s.inventory.includes('comb')) { ctx.save(); ctx.translate(216, 490); ctx.rotate(-.1); itemIcon(ctx, 'comb', 0, 0, 1.15); ctx.restore(); }
  if (!s.inventory.includes('twine')) itemIcon(ctx, 'twine', 115, 444, .84);
  if (!s.inventory.includes('crescent')) itemIcon(ctx, 'crescent', 1201, 410, .92);
  if (!s.inventory.includes('thimble')) itemIcon(ctx, 'thimble', 1144, 420, .8);
  if (!s.inventory.includes('lavender')) { ctx.save(); ctx.translate(866, 497); ctx.rotate(.4); itemIcon(ctx, 'lavender', 0, 0, .85); ctx.restore(); }
  text(ctx, 'TIDE LEDGER', 326, 489, 5, '#5b4c45', 'center', 'Arial');
  // An empty spool and an overturned jug add scale to the leaking thread.
  ellipse(ctx, 437, 526, 18, 7, '#614d46'); rect(ctx, 425, 502, 24, 24, '#b38b67', 3);
  for (let i = 0; i < 5; i++) line(ctx, [[426, 507 + i * 4], [448, 507 + i * 4]], '#d0b18a', 1);
  ellipse(ctx, 437, 502, 17, 5, '#bf9c73', '#755747', 1);
}

export function drawAttic(ctx, s, time, water = 1, lift = 0) {
  ctx.save(); rect(ctx, 20, 71, 1240, 480, C.coral, 4); ctx.beginPath(); ctx.rect(20, 71, 1240, 480); ctx.clip();
  wall(ctx, false); floor(ctx, water, time, !s.fringe); sea(ctx, s, time, lift); wheel(ctx, s, time, water); pulley(ctx, s, time, lift);
  props(ctx, s); nell(ctx, 689, 485, 1, time); mackerel(ctx, time);
  // Fixed, low-contrast dry-brush flecks read as pigment, never as noisy randomness.
  for (const [x, y, length, tone] of flecks) line(ctx, [[x, y], [x + length, y + .6]], tone > .5 ? '#ffe4ae0b' : '#171f320b', .7);
  const vignette = ctx.createRadialGradient(665, 330, 210, 665, 330, 690);
  vignette.addColorStop(0, '#171e3000'); vignette.addColorStop(1, '#171e3070'); rect(ctx, 20, 71, 1240, 480, vignette);
  ctx.restore();
}

export function drawHarbour(ctx, time) {
  rect(ctx, 0, 0, 1280, 720, gradient(ctx, 0, 0, 0, 720, [[0, '#243b55'], [.35, '#ce897e'], [.64, '#f4c497'], [1, '#e7b880']]));
  // Sunrise over the restored, unmistakably water-filled basin.
  ellipse(ctx, 643, 360, 109, 109, '#fce0a3'); ellipse(ctx, 643, 360, 135, 135, '#f8d49419');
  path(ctx, [[0, 355], [75, 334], [123, 353], [189, 316], [220, 340], [266, 310], [300, 351], [339, 332], [371, 360], [420, 346], [450, 380], [0, 402]], '#49556a');
  path(ctx, [[840, 381], [888, 355], [913, 362], [960, 317], [998, 343], [1031, 305], [1072, 332], [1131, 294], [1173, 323], [1220, 310], [1280, 337], [1280, 425]], '#49556a');
  for (let i = 0; i < 16; i++) {
    const x = i < 8 ? i * 51 : 874 + (i - 8) * 51;
    const y = 371 - Math.sin(i * 3) * 13;
    rect(ctx, x, y - 30, 39, 55, '#33495b'); path(ctx, [[x - 5, y - 30], [x + 18, y - 54], [x + 44, y - 30]], '#33495b');
    for (let j = 0; j < 2; j++) rect(ctx, x + 8 + j * 15, y - 18, 5, 9, '#e4b47c');
  }
  ellipse(ctx, 641, 497, 565, 130, '#284f67', '#b48e72', 14);
  ctx.save(); ctx.beginPath(); ctx.ellipse(641, 497, 552, 116, 0, 0, Math.PI * 2); ctx.clip();
  rect(ctx, 80, 382, 1120, 238, gradient(ctx, 0, 382, 0, 622, [[0, '#678e98'], [.5, '#315f76'], [1, '#173c59']]));
  for (let i = 0; i < 30; i++) {
    const y = 394 + i * 7, half = 15 + (y - 389) * .9;
    line(ctx, [[642 - half + Math.sin(i) * 15, y], [642 + half + Math.sin(i + time) * 14, y]], '#f5c69766', 3);
  }
  for (let row = 0; row < 6; row++) {
    ctx.beginPath(); ctx.moveTo(80, 421 + row * 33);
    for (let x = 80; x < 1220; x += 6) ctx.lineTo(x, 421 + row * 33 + Math.sin(x / 41 + time * .5 + row) * 7);
    ctx.strokeStyle = '#c0e0cf66'; ctx.lineWidth = 2; ctx.stroke();
  }
  for (let i = 0; i < 12; i++) fish(ctx, 170 + i * 83 + Math.sin(time + i) * 5, 460 + i % 3 * 39, .5, i % 2 ? '#c6d8bf' : '#d5b887', i % 2 ? -1 : 1, true);
  ctx.restore();
  for (let i = 0; i < 3; i++) {
    const x = 326 + i * 314, y = 425 + i % 2 * 23;
    path(ctx, [[x - 38, y], [x + 36, y], [x + 23, y + 16], [x - 24, y + 16]], '#283e50', '#b5997c', 2);
    line(ctx, [[x, y], [x, y - 60]], '#384551', 2);
    path(ctx, [[x + 3, y - 55], [x + 3, y - 6], [x + 32, y - 6]], '#e5cfaa');
  }
  path(ctx, [[0, 624], [275, 578], [472, 622], [868, 618], [1058, 579], [1280, 622], [1280, 720], [0, 720]], '#283c4e');
  line(ctx, [[0, 637], [279, 592], [471, 635]], '#b89977', 4);
  nell(ctx, 1065, 619, .96, time); ellipse(ctx, 1143, 654, 35, 7, '#1c3044');
  rect(ctx, 1126, 621, 39, 29, '#e2c8a4', 7); ellipse(ctx, 1165, 633, 11, 9, null, '#e2c8a4', 4);
  text(ctx, 'A sea in its basin. A fish in its element.', 640, 681, 18, '#e3d0b4', 'center', 'Georgia', 'italic');
}
