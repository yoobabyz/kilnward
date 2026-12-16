// Bespoke Mediterranean tin-glazed Majolica ceramic mural: Chamber III — Spice Caravel Pier.
// All 9 handcrafted anomalies live natively inside the architectural & maritime ceramic composition.

const CARAVEL_COVER_ANOMALIES = [
  { id: 0, x: 96, y: 146, r: 30, kind: 'motif_swap', label: 'Sun-Compass Emblem' },
  { id: 1, x: 222, y: 232, r: 28, kind: 'glaze_pigment', label: 'Lateen Sail Glaze' },
  { id: 2, x: 298, y: 404, r: 28, kind: 'count_delta', label: 'Brass Hull Porthole' },
  { id: 3, x: 472, y: 156, r: 30, kind: 'hearth_glow', label: 'Lighthouse Beacon' },
  { id: 4, x: 185, y: 88, r: 28, kind: 'pose_tilt', label: 'Masthead Pennant' },
  { id: 5, x: 376, y: 214, r: 28, kind: 'fauna_swap', label: 'Gable Roof Bird' },
  { id: 6, x: 544, y: 318, r: 30, kind: 'glaze_pigment', label: 'Guild Awning & Shutter' },
  { id: 7, x: 416, y: 438, r: 28, kind: 'prop_omit', label: 'Skiff Spice Amphora' },
  { id: 8, x: 152, y: 506, r: 30, kind: 'water_invert', label: 'Harbor Buoy & Reflection' },
];

function paintChamberCaravelMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  const hue = paletteShift || 0;
  const ink = '#151926';

  fillLinearGradientRect(ctx, 0, 0, w, 368, [
    [0, hue === 1 ? '#11264c' : '#143366'],
    [0.44, hue === 1 ? '#1d4578' : '#21528c'],
    [0.76, '#6d7794'],
    [0.92, '#d89b62'],
    [1, '#f0be7a'],
  ]);
  paintRadialGlow(ctx, 318, 326, 210, 'rgba(255, 224, 152, 0.56)', 'rgba(232, 148, 86, 0)');

  const stars = [[68, 52], [148, 42], [254, 58], [326, 46], [412, 62], [536, 48], [88, 92], [358, 96], [552, 92], [282, 114]];
  stars.forEach(([sx, sy], i) => drawFourPointStar(ctx, sx, sy, i % 3 === 0 ? 4.8 : 3.2, '#f5d47a'));

  drawMajolicaCloud(ctx, 274, 134, 56, '#dce6f2', '#7d9ac0');
  drawMajolicaCloud(ctx, 542, 128, 44, '#e5ddcf', '#8c8fa8');
  drawMajolicaCloud(ctx, 52, 224, 48, '#ead6ba', '#988ca6');

  ctx.strokeStyle = 'rgba(24, 34, 56, 0.58)';
  ctx.lineWidth = 1.4;
  for (const [bx, by, bs] of [[318, 98, 7], [336, 108, 5.5], [260, 74, 6]]) {
    ctx.beginPath();
    ctx.moveTo(bx - bs, by + 2);
    ctx.quadraticCurveTo(bx - bs * 0.4, by - bs * 0.5, bx, by);
    ctx.quadraticCurveTo(bx + bs * 0.4, by - bs * 0.5, bx + bs, by + 2);
    ctx.stroke();
  }

  // ANOMALY #0 (96, 146): Celestial Sun-Compass Medallion vs Crescent Moon Emblem
  drawSkyCompassMedallion(ctx, 96, 146, Boolean(f.a0));

  // Terraced Mediterranean limestone cliffs & hillside cypress village
  ctx.fillStyle = '#3c4c72';
  ctx.beginPath();
  ctx.moveTo(0, 322);
  ctx.bezierCurveTo(68, 286, 142, 294, 218, 318);
  ctx.bezierCurveTo(286, 336, 338, 308, 404, 326);
  ctx.lineTo(404, 376);
  ctx.lineTo(0, 376);
  ctx.closePath();
  ctx.fill();

  const headland = ctx.createLinearGradient(0, 314, 0, 372);
  headland.addColorStop(0, '#4f6478');
  headland.addColorStop(1, '#2a3a52');
  ctx.fillStyle = headland;
  ctx.beginPath();
  ctx.moveTo(0, 344);
  ctx.bezierCurveTo(54, 318, 108, 326, 168, 348);
  ctx.bezierCurveTo(212, 362, 260, 344, 324, 358);
  ctx.lineTo(324, 382);
  ctx.lineTo(0, 382);
  ctx.closePath();
  ctx.fill();

  for (const [bx, by, bw, bh] of [[34, 326, 16, 12], [52, 320, 14, 16], [70, 327, 15, 11]]) {
    ctx.fillStyle = '#e7d7bc';
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = '#b44c36';
    ctx.fillRect(bx - 1, by - 3, bw + 2, 4);
  }
  for (const [cx, cy] of [[24, 332], [47, 325], [88, 334], [104, 338]]) {
    ctx.fillStyle = '#1f4944';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 18);
    ctx.quadraticCurveTo(cx + 4.5, cy - 6, cx + 2.5, cy + 2);
    ctx.lineTo(cx - 2.5, cy + 2);
    ctx.quadraticCurveTo(cx - 4.5, cy - 6, cx, cy - 18);
    ctx.fill();
  }

  // Glazed Adriatic Copper-Verdigris Harbor Water
  fillLinearGradientRect(ctx, 0, 364, w, h - 364, [
    [0, '#2a6f7c'], [0.28, '#1e5b68'], [0.68, '#143f52'], [1, '#0d293b'],
  ]);
  fillLinearGradientRect(ctx, 256, 364, 126, 196, [
    [0, 'rgba(246, 198, 112, 0.42)'], [0.5, 'rgba(224, 152, 74, 0.16)'], [1, 'rgba(224, 152, 74, 0)'],
  ]);

  const waveRng = new SeededRng(904);
  for (let i = 0; i < 42; i++) {
    const wy = 374 + i * 4.9;
    const wx = waveRng.range(12, w - 92);
    const wl = waveRng.range(32, 86);
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(243, 224, 178, 0.24)' : 'rgba(130, 206, 204, 0.18)';
    ctx.lineWidth = i % 4 === 0 ? 1.8 : 1.1;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx + wl * 0.5, wy - 2.2, wx + wl, wy);
    ctx.stroke();
  }

  drawHarborPierAndArchitecture(ctx, f, ink);
  drawSpiceCaravel(ctx, f, ink);
  drawMooredHarborSkiff(ctx, 416, 456, Boolean(f.a7), ink);
  drawFloatingHarborBuoy(ctx, 152, 496, Boolean(f.a8), ink);
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawFourPointStar(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

function drawMajolicaCloud(ctx, cx, cy, scale, topCol, shadeCol) {
  const grad = ctx.createLinearGradient(cx, cy - scale * 0.5, cx, cy + scale * 0.35);
  grad.addColorStop(0, topCol);
  grad.addColorStop(1, shadeCol);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(cx - scale, cy + 8);
  ctx.bezierCurveTo(cx - scale * 0.95, cy - 14, cx - scale * 0.45, cy - 22, cx - scale * 0.25, cy - 10);
  ctx.bezierCurveTo(cx - scale * 0.08, cy - 32, cx + scale * 0.42, cy - 30, cx + scale * 0.48, cy - 8);
  ctx.bezierCurveTo(cx + scale * 0.85, cy - 14, cx + scale * 1.05, cy + 4, cx + scale * 0.85, cy + 12);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(24, 38, 68, 0.38)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
}

function drawSkyCompassMedallion(ctx, cx, cy, isVariant) {
  paintRadialGlow(ctx, cx, cy, 34, 'rgba(255, 226, 134, 0.34)', 'rgba(255, 226, 134, 0)');
  fillStrokeCircle(ctx, cx, cy, 22, '#132d59', '#e8b343', 2.2);
  if (!isVariant) {
    ctx.fillStyle = '#f2c14e';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? 17 : 11;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len);
      ctx.lineTo(cx + Math.cos(a + 0.32) * 5, cy + Math.sin(a + 0.32) * 5);
      ctx.lineTo(cx + Math.cos(a - 0.32) * 5, cy + Math.sin(a - 0.32) * 5);
      ctx.closePath();
      ctx.fill();
    }
    fillStrokeCircle(ctx, cx, cy, 5.2, '#fff3cf');
  } else {
    ctx.fillStyle = '#f6ebd0';
    ctx.beginPath();
    ctx.arc(cx - 2, cy, 13, 0.35, Math.PI * 2 - 0.35);
    ctx.arc(cx + 4, cy - 1, 10, Math.PI * 2 - 0.55, 0.55, true);
    ctx.closePath();
    ctx.fill();
    drawFourPointStar(ctx, cx + 8, cy - 3, 5.5, '#f2c14e');
    drawFourPointStar(ctx, cx + 6, cy + 8, 3.4, '#f2c14e');
  }
}

function drawHarborPierAndArchitecture(ctx, f, ink) {
  ctx.save();
  // Stone Breakwater Quay & Ashlar Masonry
  const qg = ctx.createLinearGradient(342, 372, 342, 438);
  qg.addColorStop(0, '#d9c8a9');
  qg.addColorStop(0.45, '#b69f7d');
  qg.addColorStop(1, '#6f5c48');
  ctx.fillStyle = qg;
  ctx.beginPath();
  ctx.moveTo(344, 386);
  ctx.lineTo(602, 374);
  ctx.lineTo(602, 432);
  ctx.lineTo(354, 424);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(42, 30, 24, 0.36)';
  ctx.lineWidth = 1;
  for (let row = 0; row < 3; row++) {
    const ry = 394 + row * 11;
    ctx.beginPath();
    ctx.moveTo(350, ry);
    ctx.lineTo(600, ry - 4);
    ctx.stroke();
    for (let col = 0; col < 7; col++) {
      const rx = 368 + col * 34 + (row % 2) * 14;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx, ry + 11);
      ctx.stroke();
    }
  }

  ctx.fillStyle = '#112432';
  ctx.beginPath();
  ctx.arc(518, 424, 18, Math.PI, 0);
  ctx.lineTo(536, 428);
  ctx.lineTo(500, 428);
  ctx.closePath();
  ctx.fill();

  for (const px of [356, 392, 488, 566]) {
    ctx.fillStyle = 'rgba(12, 22, 34, 0.45)';
    ctx.fillRect(px - 3, 422, 8, 32);
    fillLinearGradientRect(ctx, px - 4, 384, 8, 44, [[0, '#8a5d3b'], [1, '#3f2718']], true);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(px - 4, 384, 8, 44);
  }

  // Striped Majolica Harbor Lighthouse Tower (cx: 472)
  const lx = 472;
  const tg = ctx.createLinearGradient(lx - 26, 0, lx + 28, 0);
  tg.addColorStop(0, '#f7eed9');
  tg.addColorStop(0.55, '#dfd0b4');
  tg.addColorStop(1, '#8c7d6c');
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(lx - 17, 178);
  ctx.lineTo(lx + 17, 178);
  ctx.lineTo(lx + 27, 382);
  ctx.lineTo(lx - 27, 382);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();
  for (const [by0, by1] of [[206, 228], [262, 286], [322, 346]]) {
    fillLinearGradientRect(ctx, lx - 30, by0, 60, by1 - by0, [[0, '#2a62a4'], [0.55, '#1a4276'], [1, '#102648']], true);
    ctx.strokeStyle = '#e4af42';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(lx - 30, by0 + 1);
    ctx.lineTo(lx + 30, by0 + 1);
    ctx.moveTo(lx - 30, by1 - 1);
    ctx.lineTo(lx + 30, by1 - 1);
    ctx.stroke();
  }
  ctx.restore();

  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(lx - 17, 178);
  ctx.lineTo(lx + 17, 178);
  ctx.lineTo(lx + 27, 382);
  ctx.lineTo(lx - 27, 382);
  ctx.closePath();
  ctx.stroke();

  for (const wy of [242, 300, 358]) {
    ctx.fillStyle = '#f2b84b';
    drawRoundedRectPath(ctx, lx - 3.5, wy, 7, 12, 3);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  ctx.fillStyle = '#2c2224';
  ctx.fillRect(lx - 24, 172, 48, 8);
  ctx.strokeStyle = '#d9a446';
  ctx.lineWidth = 1.3;
  ctx.strokeRect(lx - 24, 165, 48, 8);
  for (let rx = lx - 20; rx <= lx + 20; rx += 8) {
    ctx.beginPath();
    ctx.moveTo(rx, 165);
    ctx.lineTo(rx, 173);
    ctx.stroke();
  }

  // ANOMALY #3 (472, 156 — COVER KINETIC IMPACT!): Lighthouse Lantern Room Beacon Glow vs Extinguished
  const beaconLit = !f.a3;
  if (beaconLit) {
    for (const dir of [-1, 1]) {
      const bg = ctx.createLinearGradient(lx, 154, lx + dir * 112, 134);
      bg.addColorStop(0, 'rgba(255, 224, 118, 0.42)');
      bg.addColorStop(1, 'rgba(255, 224, 118, 0)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(lx + dir * 8, 148);
      ctx.lineTo(lx + dir * 114, 122);
      ctx.lineTo(lx + dir * 114, 164);
      ctx.lineTo(lx + dir * 8, 160);
      ctx.closePath();
      ctx.fill();
    }
  }

  const lanGrad = ctx.createRadialGradient(lx, 154, 2, lx, 154, 18);
  lanGrad.addColorStop(0, beaconLit ? '#fff9d6' : '#445874');
  lanGrad.addColorStop(0.55, beaconLit ? '#ffb938' : '#23344d');
  lanGrad.addColorStop(1, beaconLit ? '#c75a16' : '#121c2c');
  ctx.fillStyle = lanGrad;
  ctx.fillRect(lx - 13, 142, 26, 24);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(lx - 13, 142, 26, 24);
  ctx.beginPath();
  ctx.moveTo(lx - 4, 142);
  ctx.lineTo(lx - 4, 166);
  ctx.moveTo(lx + 4, 142);
  ctx.lineTo(lx + 4, 166);
  ctx.stroke();

  const dg = ctx.createLinearGradient(lx - 16, 120, lx + 16, 142);
  dg.addColorStop(0, '#55a89e');
  dg.addColorStop(0.5, '#2b7a78');
  dg.addColorStop(1, '#154244');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.moveTo(lx - 16, 142);
  ctx.quadraticCurveTo(lx - 15, 118, lx, 112);
  ctx.quadraticCurveTo(lx + 15, 118, lx + 16, 142);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(lx, 112);
  ctx.lineTo(lx, 96);
  ctx.stroke();
  fillStrokeCircle(ctx, lx, 95, 3, '#ffe066');

  // Left Guild-House Wing (Venetian Plaster, Stone Quoins, Juliette Balcony & Barrel Roof)
  fillLinearGradientRect(ctx, 354, 256, 86, 130, [[0, '#f3e5cb'], [0.65, '#dcc5a1'], [1, '#b09673']]);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(354, 256, 86, 130);

  ctx.fillStyle = '#c4ab87';
  for (let qy = 264; qy < 374; qy += 18) {
    ctx.fillRect(355, qy, 7, 9);
    ctx.fillRect(432, qy + 6, 7, 9);
  }
  ctx.fillStyle = '#1f4f85';
  ctx.fillRect(355, 260, 84, 7);
  for (let dx = 361; dx < 436; dx += 10) fillStrokeCircle(ctx, dx, 263.5, 1.8, '#e8b343');

  const roofL = ctx.createLinearGradient(350, 224, 446, 260);
  roofL.addColorStop(0, '#dc6d4a');
  roofL.addColorStop(0.6, '#b4452b');
  roofL.addColorStop(1, '#7a2618');
  ctx.fillStyle = roofL;
  ctx.beginPath();
  ctx.moveTo(345, 260);
  ctx.lineTo(397, 220);
  ctx.lineTo(449, 260);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 226, 186, 0.42)';
  ctx.lineWidth = 1.1;
  for (let row = 0; row < 3; row++) {
    const ry = 235 + row * 9;
    const span = 16 + row * 15;
    for (let tx = 397 - span; tx < 397 + span - 5; tx += 9) {
      ctx.beginPath();
      ctx.arc(tx + 4.5, ry, 4.5, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
  }

  // ANOMALY #5 (376, 214 — UNFOUND): Perched White Harbor Gull vs Upright Ceramic Owl!
  drawGableRoofBird(ctx, 376, 218, Boolean(f.a5), ink);

  for (const wx of [369, 408]) {
    const wg = ctx.createRadialGradient(wx + 9, 288, 2, wx + 9, 288, 18);
    wg.addColorStop(0, '#fff2b0');
    wg.addColorStop(0.7, '#f2ad3d');
    wg.addColorStop(1, '#c46c22');
    ctx.fillStyle = wg;
    drawRoundedRectPath(ctx, wx, 274, 18, 28, 8);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(wx + 9, 274);
    ctx.lineTo(wx + 9, 302);
    ctx.moveTo(wx, 288);
    ctx.lineTo(wx + 18, 288);
    ctx.stroke();
  }
  ctx.fillStyle = '#332425';
  ctx.fillRect(363, 305, 68, 4);
  ctx.strokeStyle = '#241a1d';
  ctx.strokeRect(365, 298, 64, 8);
  for (let bx = 371; bx < 428; bx += 7) {
    ctx.beginPath();
    ctx.moveTo(bx, 298);
    ctx.lineTo(bx, 306);
    ctx.stroke();
  }
  for (const [fx, fy, col] of [[372, 303, '#2b7a6c'], [382, 304, '#d9534f'], [414, 303, '#2b7a6c'], [422, 304, '#e6a83c']]) {
    fillStrokeCircle(ctx, fx, fy, 4.2, col);
  }

  for (const ax of [365, 404]) {
    const lg = ctx.createLinearGradient(ax, 332, ax, 384);
    lg.addColorStop(0, '#22161c');
    lg.addColorStop(0.6, '#4c2c22');
    lg.addColorStop(1, '#26171a');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(ax + 12, 344, 12, Math.PI, 0);
    ctx.lineTo(ax + 24, 384);
    ctx.lineTo(ax, 384);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#a88d68';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    fillStrokeCircle(ctx, ax + 12, 346, 3, '#ffd262');
  }

  // Right Guild-House Wing & Awning (ANOMALY #6)
  fillLinearGradientRect(ctx, 500, 268, 92, 114, [[0, '#efe0c0'], [0.6, '#d3ba94'], [1, '#a68c69']]);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(500, 268, 92, 114);
  ctx.fillStyle = '#1f4f85';
  ctx.fillRect(501, 270, 90, 5);

  const roofR = ctx.createLinearGradient(494, 240, 596, 270);
  roofR.addColorStop(0, '#cf5d3e');
  roofR.addColorStop(1, '#842b1c');
  ctx.fillStyle = roofR;
  ctx.beginPath();
  ctx.moveTo(494, 270);
  ctx.lineTo(520, 238);
  ctx.lineTo(596, 238);
  ctx.lineTo(596, 270);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#cf6644';
  ctx.fillRect(566, 220, 12, 20);
  ctx.strokeRect(566, 220, 12, 20);
  ctx.fillStyle = '#9c3d24';
  ctx.fillRect(564, 217, 16, 4);
  ctx.strokeRect(564, 217, 16, 4);

  fillLinearGradientRect(ctx, 450, 426, 44, 132, [
    [0, 'rgba(246, 206, 122, 0.34)'], [0.5, 'rgba(28, 75, 130, 0.25)'], [1, 'rgba(28, 75, 130, 0)'],
  ]);

  // ANOMALY #6 (544, 318 — UNFOUND): Right Guild-House Striped Awning & Attic Window Glow!
  const awningVariant = Boolean(f.a6);
  ctx.fillStyle = awningVariant ? '#23444b' : '#f7bf4f';
  drawRoundedRectPath(ctx, 530, 278, 28, 26, 4);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.stroke();
  if (awningVariant) {
    ctx.strokeStyle = '#73b3ad';
    ctx.lineWidth = 1.1;
    for (let sl = 283; sl <= 299; sl += 5) {
      ctx.beginPath();
      ctx.moveTo(533, sl);
      ctx.lineTo(555, sl);
      ctx.stroke();
    }
  } else {
    ctx.beginPath();
    ctx.moveTo(544, 278);
    ctx.lineTo(544, 304);
    ctx.moveTo(530, 291);
    ctx.lineTo(558, 291);
    ctx.stroke();
  }

  for (let s = 0; s < 6; s++) {
    const sx = 508 + s * 12;
    ctx.fillStyle = s % 2 === 0 ? (awningVariant ? '#237874' : '#b83539') : '#f4ead2';
    ctx.beginPath();
    ctx.moveTo(sx, 314);
    ctx.lineTo(sx + 12, 314);
    ctx.lineTo(sx + 12, 332);
    ctx.arc(sx + 6, 332, 6, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  for (let a = 0; a < 3; a++) {
    ctx.fillStyle = a === 1 ? '#20558c' : '#c76138';
    ctx.beginPath();
    ctx.ellipse(520 + a * 18, 368, 6.5, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawGableRoofBird(ctx, cx, cy, isOwl, ink) {
  ctx.save();
  if (!isOwl) {
    ctx.fillStyle = '#f8f2e4';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 2, 11, 6.5, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = '#738aa6';
    ctx.beginPath();
    ctx.ellipse(cx + 3, cy + 2, 8.5, 3.8, -0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    fillStrokeCircle(ctx, cx - 10, cy - 6, 5.2, '#f8f2e4', ink, 1.3);
    ctx.fillStyle = '#e88b28';
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy - 7);
    ctx.lineTo(cx - 22, cy - 4);
    ctx.lineTo(cx - 14, cy - 3);
    ctx.closePath();
    ctx.fill();
    fillStrokeCircle(ctx, cx - 11.5, cy - 6.5, 1.2, ink);
  } else {
    ctx.fillStyle = '#c87e3c';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 3, 8.5, 12.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = '#f3e4c2';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 1, 5.2, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#7c4221';
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy - 13);
    ctx.lineTo(cx - 9, cy - 21);
    ctx.lineTo(cx - 2, cy - 15);
    ctx.moveTo(cx + 6, cy - 13);
    ctx.lineTo(cx + 9, cy - 21);
    ctx.lineTo(cx + 2, cy - 15);
    ctx.fill();
    ctx.stroke();
    fillStrokeCircle(ctx, cx - 3.2, cy - 9, 2.8, '#ffe066');
    fillStrokeCircle(ctx, cx + 3.2, cy - 9, 2.8, '#ffe066');
    fillStrokeCircle(ctx, cx - 3.2, cy - 9, 1.3, ink);
    fillStrokeCircle(ctx, cx + 3.2, cy - 9, 1.3, ink);
  }
  ctx.restore();
}

function drawSpiceCaravel(ctx, f, ink) {
  ctx.save();
  ctx.fillStyle = 'rgba(10, 24, 38, 0.42)';
  ctx.beginPath();
  ctx.ellipse(198, 444, 134, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  const mainMastX = 188;
  const foreMastX = 104;
  ctx.strokeStyle = '#5c3822';
  ctx.lineWidth = 5.2;
  ctx.beginPath();
  ctx.moveTo(mainMastX, 376);
  ctx.lineTo(mainMastX - 4, 86);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(foreMastX, 380);
  ctx.lineTo(foreMastX - 2, 166);
  ctx.moveTo(306, 374);
  ctx.lineTo(358, 344);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(240, 224, 192, 0.42)';
  ctx.lineWidth = 1.1;
  for (const [x1, y1, x2, y2] of [[185, 114, 130, 368], [185, 114, 258, 368], [185, 114, 348, 348], [102, 182, 68, 368], [102, 182, 150, 368]]) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // ANOMALY #4 (185, 88 — UNFOUND): Mainmast Swallowtail Pennant Streaming Right vs Left!
  const leftDir = Boolean(f.a4);
  const d = leftDir ? -1 : 1;
  ctx.fillStyle = '#c43638';
  ctx.beginPath();
  ctx.moveTo(mainMastX - 4, 84);
  ctx.quadraticCurveTo(mainMastX - 4 + d * 22, 76, mainMastX - 4 + d * 46, 85);
  ctx.lineTo(mainMastX - 4 + d * 36, 93);
  ctx.lineTo(mainMastX - 4 + d * 46, 100);
  ctx.quadraticCurveTo(mainMastX - 4 + d * 20, 97, mainMastX - 4, 96);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(mainMastX - 4, 90);
  ctx.lineTo(mainMastX - 4 + d * 30, 91);
  ctx.stroke();

  // Fore Lateen Sail
  const fg = ctx.createLinearGradient(56, 200, 150, 326);
  fg.addColorStop(0, '#f8eed8');
  fg.addColorStop(0.65, '#e2cea8');
  fg.addColorStop(1, '#ad936e');
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.moveTo(64, 212);
  ctx.quadraticCurveTo(118, 178, 152, 184);
  ctx.bezierCurveTo(164, 240, 158, 294, 146, 332);
  ctx.quadraticCurveTo(100, 320, 56, 328);
  ctx.bezierCurveTo(72, 286, 74, 248, 64, 212);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.strokeStyle = '#1d4d88';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(112, 262, 16, 0, Math.PI * 2);
  ctx.moveTo(112, 244);
  ctx.lineTo(112, 280);
  ctx.moveTo(94, 262);
  ctx.lineTo(130, 262);
  ctx.stroke();

  // Main Billowing Lateen Sail (ANOMALY #1: Saffron Gold vs Pomegranate Crimson Central Stripe)
  const mg = ctx.createLinearGradient(154, 140, 304, 340);
  mg.addColorStop(0, '#fcf3df');
  mg.addColorStop(0.55, '#ebd6af');
  mg.addColorStop(1, '#b6976c');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(156, 154);
  ctx.quadraticCurveTo(228, 126, 296, 134);
  ctx.bezierCurveTo(324, 206, 320, 284, 298, 340);
  ctx.quadraticCurveTo(224, 322, 154, 336);
  ctx.bezierCurveTo(174, 276, 176, 212, 156, 154);
  ctx.closePath();
  ctx.fillStyle = mg;
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = '#1c4b82';
  ctx.fillRect(140, 164, 190, 14);
  ctx.fillRect(140, 292, 190, 14);
  const bg = ctx.createLinearGradient(154, 212, 314, 256);
  bg.addColorStop(0, f.a1 ? '#d64545' : '#f2b83e');
  bg.addColorStop(0.6, f.a1 ? '#a82830' : '#d98f22');
  bg.addColorStop(1, f.a1 ? '#6f181f' : '#9e6212');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(146, 212);
  ctx.quadraticCurveTo(234, 200, 324, 214);
  ctx.lineTo(324, 256);
  ctx.quadraticCurveTo(234, 242, 146, 254);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(92, 68, 44, 0.22)';
  ctx.lineWidth = 1.1;
  for (const sx of [190, 224, 258, 290]) {
    ctx.beginPath();
    ctx.moveTo(sx, 134);
    ctx.quadraticCurveTo(sx + 12, 236, sx - 2, 340);
    ctx.stroke();
  }
  for (const mx of [198, 246, 286]) {
    ctx.fillStyle = '#fff3d4';
    ctx.beginPath();
    ctx.moveTo(mx, 219);
    ctx.lineTo(mx + 6, 231);
    ctx.lineTo(mx, 243);
    ctx.lineTo(mx - 6, 231);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.strokeStyle = '#4e2e1b';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(148, 156);
  ctx.quadraticCurveTo(226, 128, 304, 134);
  ctx.stroke();
  ctx.restore();

  // Sculpted Caravel Hull
  const hg = ctx.createLinearGradient(60, 344, 60, 438);
  hg.addColorStop(0, '#ad5134');
  hg.addColorStop(0.45, '#7e3522');
  hg.addColorStop(0.82, '#481c14');
  hg.addColorStop(1, '#240e0c');
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.moveTo(64, 344);
  ctx.lineTo(132, 356);
  ctx.lineTo(144, 374);
  ctx.lineTo(272, 374);
  ctx.lineTo(334, 362);
  ctx.bezierCurveTo(322, 412, 294, 434, 244, 436);
  ctx.lineTo(126, 436);
  ctx.bezierCurveTo(88, 434, 70, 404, 64, 344);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(22, 10, 10, 0.36)';
  ctx.lineWidth = 1.1;
  for (const py of [414, 424]) {
    ctx.beginPath();
    ctx.moveTo(86, py);
    ctx.quadraticCurveTo(202, py + 7, 306, py - 4);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(244, 240, 224, 0.62)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(96, 436);
  ctx.quadraticCurveTo(196, 442, 314, 432);
  ctx.stroke();

  ctx.strokeStyle = '#e8b343';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(67, 356);
  ctx.lineTo(132, 366);
  ctx.lineTo(144, 383);
  ctx.lineTo(276, 383);
  ctx.lineTo(328, 372);
  ctx.stroke();

  ctx.strokeStyle = '#255a96';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(74, 394);
  ctx.quadraticCurveTo(198, 402, 316, 392);
  ctx.stroke();

  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#ffcb57';
    drawRoundedRectPath(ctx, 78 + i * 16, 365 + i * 1.8, 11, 16, 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  fillStrokeCircle(ctx, 166, 360, 4.5, '#233b66');
  ctx.fillStyle = '#d98f29';
  ctx.fillRect(160, 354, 12, 3);
  ctx.fillStyle = '#b44830';
  ctx.beginPath();
  ctx.moveTo(160, 374);
  ctx.lineTo(162, 364);
  ctx.lineTo(170, 364);
  ctx.lineTo(172, 374);
  ctx.closePath();
  ctx.fill();

  // ANOMALY #2 (298, 404): Brass Hull Portholes (4 vs 3)
  const portholes = [166, 210, 254, 296];
  for (let i = 0; i < (f.a2 ? 3 : 4); i++) {
    fillStrokeCircle(ctx, portholes[i], 407 - (i === 3 ? 3 : 0), 7.2, '#ffe078', '#c28324', 2.4);
  }

  paintRadialGlow(ctx, 336, 368, 20, 'rgba(255, 232, 130, 0.85)', 'rgba(255, 165, 42, 0)');
  ctx.fillStyle = '#fff0a6';
  ctx.fillRect(332.5, 363, 7, 10);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(332.5, 363, 7, 10);
  ctx.restore();
}

function drawMooredHarborSkiff(ctx, cx, cy, omitCargo, ink) {
  ctx.save();
  ctx.fillStyle = 'rgba(8, 22, 34, 0.5)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 16, 48, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // ANOMALY #7 (416, 438 — UNFOUND): Spice Amphora & Stern Lantern vs Empty Skiff
  if (!omitCargo) {
    drawCeramicAmphora(ctx, cx - 4, cy - 11, 11, 20, '#c85832', '#d98f32', ink);
    paintRadialGlow(ctx, cx + 22, cy - 16, 16, 'rgba(255, 226, 118, 0.85)', 'rgba(255, 168, 42, 0)');
    ctx.fillStyle = '#ffea94';
    ctx.fillRect(cx + 18, cy - 22, 8, 12);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(cx + 18, cy - 22, 8, 12);
  }

  const sg = ctx.createLinearGradient(cx, cy - 4, cx, cy + 16);
  sg.addColorStop(0, '#f0dec0');
  sg.addColorStop(0.35, '#c25736');
  sg.addColorStop(1, '#5c2116');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.moveTo(cx - 46, cy - 4);
  ctx.quadraticCurveTo(cx, cy + 2, cx + 48, cy - 6);
  ctx.quadraticCurveTo(cx + 38, cy + 16, cx + 22, cy + 16);
  ctx.lineTo(cx - 26, cy + 16);
  ctx.quadraticCurveTo(cx - 40, cy + 14, cx - 46, cy - 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.strokeStyle = '#1f558f';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(cx - 42, cy + 3);
  ctx.quadraticCurveTo(cx, cy + 8, cx + 43, cy + 1);
  ctx.stroke();
  ctx.strokeStyle = '#d7b278';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(cx - 22, cy - 2);
  ctx.lineTo(cx + 32, cy + 12);
  ctx.stroke();
  ctx.restore();
}

function drawFloatingHarborBuoy(ctx, cx, cy, isInvertedVariant, ink) {
  ctx.save();
  // ANOMALY #8 (152, 506 — UNFOUND): Red-Gold Bell Buoy + Golden Reflection vs Cobalt Finial-less Buoy
  for (let r = 0; r < (isInvertedVariant ? 4 : 5); r++) {
    const rw = (isInvertedVariant ? 16 : 20) - r * 2.6;
    ctx.fillStyle = isInvertedVariant
      ? 'rgba(22, 58, 98, 0.52)'
      : (r % 2 === 0 ? 'rgba(255, 208, 96, 0.48)' : 'rgba(218, 72, 54, 0.36)');
    ctx.fillRect(cx - rw * 0.5, cy + 14 + r * 5.2, rw, 3.2);
  }

  const bg = ctx.createLinearGradient(cx - 18, cy - 18, cx + 18, cy + 12);
  bg.addColorStop(0, isInvertedVariant ? '#2f6db0' : '#e04f3e');
  bg.addColorStop(0.55, isInvertedVariant ? '#1d4778' : '#b4302a');
  bg.addColorStop(1, isInvertedVariant ? '#0f2746' : '#681a18');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(cx - 18, cy + 10);
  ctx.quadraticCurveTo(cx - 16, cy - 12, cx, cy - 20);
  ctx.quadraticCurveTo(cx + 16, cy - 12, cx + 18, cy + 10);
  ctx.quadraticCurveTo(cx, cy + 16, cx - 18, cy + 10);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = '#f4ead2';
  ctx.fillRect(cx - 14, cy - 4, 28, 7);
  ctx.strokeRect(cx - 14, cy - 4, 28, 7);

  if (!isInvertedVariant) {
    ctx.strokeStyle = '#f2c14e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 7, cy - 16);
    ctx.lineTo(cx, cy - 34);
    ctx.lineTo(cx + 7, cy - 16);
    ctx.stroke();
    fillStrokeCircle(ctx, cx, cy - 35, 5.2, '#ffe26a', ink, 1.1);
  }

  ctx.strokeStyle = 'rgba(244, 236, 214, 0.65)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 11, 22, 4.5, 0, 0.1, Math.PI - 0.1);
  ctx.stroke();
  ctx.restore();
}

function drawMajolicaWaveFrieze(ctx, w, h) {
  const fh = 16;
  const fy = h - fh;
  ctx.fillStyle = 'rgba(18, 36, 64, 0.86)';
  ctx.fillRect(0, fy, w, fh);
  ctx.strokeStyle = '#dfa43e';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(0, fy + 1);
  ctx.lineTo(w, fy + 1);
  ctx.stroke();
  ctx.strokeStyle = '#f2e4c4';
  ctx.lineWidth = 1.2;
  for (let x = 22; x < w - 22; x += 28) {
    ctx.beginPath();
    ctx.arc(x, fy + 10, 6.5, Math.PI * 1.05, Math.PI * 2.1);
    ctx.stroke();
    fillStrokeCircle(ctx, x + 14, fy + 8.5, 1.8, '#e6a83c');
  }
}
