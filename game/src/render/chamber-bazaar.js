// Bespoke Museum-Grade Majolica Ceramic Mural: Chamber V — Volcanic Amphora Bazaar (14 Anomalies).
// Showcases late-game escalation past 10 finds (11/14 FOUND · 3 REMAIN) with expressive Potter figures,
// smoking volcanic caldera, Roman aqueduct, hanging brass star-lamps, and hand-painted amphora stalls.

const BAZAAR_ANOMALIES = [
  { id: 0, x: 96, y: 92, r: 26, kind: 'hearth_glow', label: 'Volcanic Caldera Plume' },
  { id: 1, x: 222, y: 112, r: 26, kind: 'count_delta', label: 'Aqueduct Arch Lantern' },
  { id: 2, x: 368, y: 94, r: 26, kind: 'motif_swap', label: 'Bazaar Crescent Finial' },
  { id: 3, x: 512, y: 114, r: 26, kind: 'kiln_crack', label: 'Kiln Chimney Flue' },
  { id: 4, x: 94, y: 204, r: 26, kind: 'glaze_pigment', label: 'West Canopy Stripes' },
  { id: 5, x: 256, y: 212, r: 26, kind: 'hearth_glow', label: 'Center Brass Star-Lamp' },
  { id: 6, x: 432, y: 202, r: 26, kind: 'glaze_pigment', label: 'East Bazaar Canopy' },
  { id: 7, x: 554, y: 246, r: 26, kind: 'prop_omit', label: 'Hanging Copper Kettle' },
  { id: 8, x: 86, y: 342, r: 26, kind: 'prop_omit', label: 'Tall Cobalt Amphora' },
  { id: 9, x: 206, y: 334, r: 26, kind: 'pose_tilt', label: 'Potter Wheel Ewer' },
  { id: 10, x: 356, y: 346, r: 26, kind: 'motif_swap', label: 'Apprentice Spice Bowl' },
  { id: 11, x: 492, y: 336, r: 28, kind: 'glaze_pigment', label: 'Royal Turquoise Vase' },
  { id: 12, x: 146, y: 458, r: 28, kind: 'fauna_swap', label: 'Bazaar Carpet Cat' },
  { id: 13, x: 392, y: 468, r: 28, kind: 'water_invert', label: 'Fountain Basin Spout' },
];

function paintChamberBazaarMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  const ink = '#14111c';

  fillLinearGradientRect(ctx, 0, 0, w, 280, [
    [0, paletteShift === 1 ? '#120e24' : '#18112a'],
    [0.45, '#3b1c36'], [0.78, '#8a342c'], [1, '#e67d38'],
  ]);
  for (const [sx, sy] of [[48, 42], [174, 38], [296, 46], [428, 36], [562, 52], [326, 74]]) {
    drawFourPointStar(ctx, sx, sy, 3.2, '#ffdca0');
  }

  // Smoking Volcanic Caldera (ANOMALY #0: Lava Plume vs Cool Ash Cloud)
  paintRadialGlow(ctx, 96, 114, 92, f.a0 ? 'rgba(130, 148, 198, 0.34)' : 'rgba(255, 134, 48, 0.72)', 'rgba(255, 110, 32, 0)');
  ctx.fillStyle = f.a0 ? '#5c6684' : '#f28c3b';
  ctx.beginPath();
  ctx.moveTo(82, 116);
  ctx.bezierCurveTo(66, 94, 78, 72, 102, 74);
  ctx.bezierCurveTo(126, 66, 136, 90, 112, 116);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  if (!f.a0) fillStrokeCircle(ctx, 96, 102, 9, '#ffe27a');

  const cg = ctx.createLinearGradient(96, 114, 96, 250);
  cg.addColorStop(0, '#36202e');
  cg.addColorStop(1, '#1d1320');
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(0, 248);
  ctx.lineTo(74, 116);
  ctx.lineTo(118, 116);
  ctx.lineTo(222, 248);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Multi-Arched Roman Terracotta Stone Aqueduct
  const ag = ctx.createLinearGradient(0, 112, 0, 206);
  ag.addColorStop(0, '#c89b72');
  ag.addColorStop(1, '#6f4b3e');
  ctx.fillStyle = ag;
  ctx.fillRect(0, 118, w, 14);
  ctx.strokeRect(0, 118, w, 14);
  for (let i = 0; i < 6; i++) {
    const ax = 24 + i * 96;
    ctx.fillRect(ax, 132, 18, 84);
    ctx.strokeRect(ax, 132, 18, 84);
    ctx.beginPath();
    ctx.moveTo(ax + 18, 132);
    ctx.lineTo(ax + 96, 132);
    ctx.lineTo(ax + 96, 160);
    ctx.arc(ax + 57, 160, 39, 0, Math.PI, true);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // ANOMALY #1 (222, 112): Aqueduct Torch Brazier Lit vs Missing
  if (!f.a1) {
    ctx.fillStyle = '#2d1c1d';
    ctx.fillRect(216, 108, 12, 11);
    paintRadialGlow(ctx, 222, 102, 18, '#fff7ba', 'rgba(255, 110, 24, 0)');
  }

  // ANOMALY #2 (368, 94): Bazaar Dome Finial — Golden Crescent vs Turquoise Star Spire
  ctx.fillStyle = '#236e73';
  ctx.beginPath();
  ctx.arc(368, 136, 26, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = '#f2c14e';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(368, 110);
  ctx.lineTo(368, 92);
  ctx.stroke();
  if (!f.a2) {
    ctx.fillStyle = '#ffd84d';
    ctx.beginPath();
    ctx.arc(368, 86, 8, 0.4, Math.PI * 2 - 0.4);
    ctx.arc(372, 85, 6, Math.PI * 2 - 0.6, 0.6, true);
    ctx.closePath();
    ctx.fill();
  } else {
    drawFourPointStar(ctx, 368, 86, 10, '#6ce6df');
  }

  // ANOMALY #3 (512, 114): Kiln Chimney Flue Cap vs Broken Short Chimney
  const chH = f.a3 ? 28 : 54;
  ctx.fillStyle = '#9e442c';
  ctx.fillRect(498, 146 - chH, 28, chH);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(498, 146 - chH, 28, chH);
  if (!f.a3) {
    ctx.fillStyle = '#d9a441';
    ctx.fillRect(494, 88, 36, 6);
    ctx.strokeRect(494, 88, 36, 6);
  }

  // Recessed Bazaar Courtyard Wall & Three Illuminated Mosaic Alcoves
  fillLinearGradientRect(ctx, 0, 198, w, 200, [[0, '#5a2e30'], [0.55, '#3b1e24'], [1, '#241219']]);
  for (const ax of [96, 298, 496]) {
    const alc = ctx.createRadialGradient(ax, 296, 12, ax, 296, 84);
    alc.addColorStop(0, '#f2a444');
    alc.addColorStop(0.55, '#7c3424');
    alc.addColorStop(1, '#261218');
    ctx.fillStyle = alc;
    ctx.beginPath();
    ctx.arc(ax, 272, 66, Math.PI, 0);
    ctx.lineTo(ax + 66, 396);
    ctx.lineTo(ax - 66, 396);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d69c46';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Cobblestone Mosaic Courtyard Floor
  fillLinearGradientRect(ctx, 0, 392, w, h - 392, [[0, '#462a2c'], [0.5, '#2b1b24'], [1, '#191018']]);
  ctx.strokeStyle = 'rgba(244, 214, 168, 0.14)';
  ctx.lineWidth = 1.1;
  for (let row = 0; row < 6; row++) {
    const fy = 408 + row * 28;
    ctx.beginPath();
    ctx.moveTo(0, fy);
    ctx.lineTo(w, fy);
    ctx.stroke();
    for (let col = 0; col < 10; col++) {
      const fx = col * 64 + (row % 2) * 32;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx - 12, fy + 28);
      ctx.stroke();
    }
  }

  // Striped Canopies, Hanging Star-Lamps & Copper Kettle (ANOMALIES #4, #5, #6, #7)
  drawBazaarCanopy(ctx, 18, 192, 158, 28, f.a4 ? '#1e5896' : '#ba3438', '#f5e7ca', ink);
  drawBazaarCanopy(ctx, 356, 190, 170, 28, f.a6 ? '#247a74' : '#de972c', '#f5e7ca', ink);
  drawBazaarStarLamp(ctx, 256, 214, Boolean(f.a5), ink);
  drawBazaarStarLamp(ctx, 336, 206, false, ink);

  ctx.strokeStyle = '#24181a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(554, 192);
  ctx.lineTo(554, 232);
  ctx.stroke();
  if (!f.a7) {
    const kg = ctx.createRadialGradient(550, 246, 2, 554, 250, 16);
    kg.addColorStop(0, '#ffd48c');
    kg.addColorStop(0.55, '#cc6733');
    kg.addColorStop(1, '#5e2212');
    fillStrokeCircle(ctx, 554, 250, 14, kg, ink, 1.4);
    ctx.beginPath();
    ctx.arc(554, 236, 9, Math.PI, 0);
    ctx.stroke();
  }

  // Amphora Display Stalls & Expressive Artisans (ANOMALIES #8, #9, #10, #11)
  drawWoodenBazaarBench(ctx, 34, 362, 128, 36, ink);
  drawCeramicAmphora(ctx, 56, 350, 12, 22, '#c85a32', '#f3e5c4', ink);
  if (!f.a8) drawCeramicAmphora(ctx, 88, 338, 16, 34, '#1f5694', '#ffd84d', ink);
  drawCeramicAmphora(ctx, 126, 348, 13, 24, '#2b7a78', '#f3e5c4', ink);

  drawMasterPotterAtWheel(ctx, 212, 348, Boolean(f.a9), ink);
  drawBazaarApprentice(ctx, 336, 348, Boolean(f.a10), ink);

  drawWoodenBazaarBench(ctx, 434, 362, 136, 36, ink);
  drawCeramicAmphora(ctx, 458, 348, 12, 24, '#d98f29', '#f3e5c4', ink);
  drawCeramicAmphora(ctx, 494, 332, 19, 40, f.a11 ? '#c4323b' : '#269492', '#ffd84d', ink);
  drawCeramicAmphora(ctx, 536, 348, 13, 24, '#1f4f85', '#f3e5c4', ink);

  // Foreground Woven Carpet Critter (#12) & Fountain Well (#13)
  drawWovenCarpetAndCritter(ctx, 146, 474, Boolean(f.a12), ink);
  drawBazaarFountainWell(ctx, 392, 476, Boolean(f.a13), ink);
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawBazaarCanopy(ctx, x, y, w, h, mainCol, stripeCol, ink) {
  const sw = w / 8;
  for (let i = 0; i < 8; i++) {
    const sx = x + i * sw;
    ctx.fillStyle = i % 2 === 0 ? mainCol : stripeCol;
    ctx.beginPath();
    ctx.moveTo(sx, y);
    ctx.lineTo(sx + sw, y);
    ctx.lineTo(sx + sw, y + h - 5);
    ctx.arc(sx + sw * 0.5, y + h - 5, sw * 0.5, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }
}

function drawBazaarStarLamp(ctx, x, y, extinguished, ink) {
  ctx.strokeStyle = '#d4a146';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x, 184);
  ctx.lineTo(x, y - 14);
  ctx.stroke();
  if (!extinguished) paintRadialGlow(ctx, x, y, 36, 'rgba(255, 232, 132, 0.85)', 'rgba(242, 146, 42, 0)');
  ctx.fillStyle = extinguished ? '#38304d' : '#ffe378';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rad = i % 2 === 0 ? 14 : 7;
    if (i === 0) ctx.moveTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    else ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.stroke();
}

function drawWoodenBazaarBench(ctx, x, y, w, h, ink) {
  fillLinearGradientRect(ctx, x, y, w, 12, [[0, '#8f5836'], [1, '#422216']]);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(x, y, w, 12);
  ctx.fillStyle = '#5a311e';
  ctx.fillRect(x + 8, y + 12, 10, h - 12);
  ctx.strokeRect(x + 8, y + 12, 10, h - 12);
  ctx.fillRect(x + w - 18, y + 12, 10, h - 12);
  ctx.strokeRect(x + w - 18, y + 12, 10, h - 12);
}

function drawCeramicAmphora(ctx, cx, cy, rx, ry, glazeCol, trimCol, ink) {
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + ry * 0.56, rx * 0.9, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = trimCol;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(cx - rx * 0.85, cy - ry * 0.16, rx * 0.45, Math.PI * 0.5, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx + rx * 0.85, cy - ry * 0.16, rx * 0.45, -Math.PI * 0.5, Math.PI * 0.5);
  ctx.stroke();

  const g = ctx.createRadialGradient(cx - rx * 0.35, cy - ry * 0.2, 2, cx, cy, ry * 0.95);
  g.addColorStop(0, '#fff4d6');
  g.addColorStop(0.28, glazeCol);
  g.addColorStop(1, '#18101c');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry * 0.62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = glazeCol;
  ctx.fillRect(cx - rx * 0.34, cy - ry * 0.85, rx * 0.68, ry * 0.35);
  ctx.strokeRect(cx - rx * 0.34, cy - ry * 0.85, rx * 0.68, ry * 0.35);
  ctx.fillStyle = trimCol;
  ctx.fillRect(cx - rx * 0.48, cy - ry * 0.9, rx * 0.96, 4.5);
  ctx.strokeRect(cx - rx * 0.48, cy - ry * 0.9, rx * 0.96, 4.5);
  ctx.strokeStyle = trimCol;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - rx * 0.92, cy);
  ctx.quadraticCurveTo(cx, cy + 4, cx + rx * 0.92, cy);
  ctx.stroke();
}

function drawMasterPotterAtWheel(ctx, cx, cy, isFlatBowl, ink) {
  ctx.fillStyle = '#204578';
  ctx.beginPath();
  ctx.moveTo(cx + 12, cy + 46);
  ctx.quadraticCurveTo(cx + 18, cy + 4, cx + 32, cy - 12);
  ctx.quadraticCurveTo(cx + 52, cy - 4, cx + 52, cy + 46);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  fillStrokeCircle(ctx, cx + 34, cy - 26, 11, '#dca57a', ink, 1.4);
  ctx.fillStyle = '#4a3022';
  ctx.beginPath();
  ctx.arc(cx + 31, cy - 20, 8, 0.2, Math.PI - 0.1);
  ctx.fill();
  fillStrokeCircle(ctx, cx + 29, cy - 28, 1.5, ink);
  ctx.fillStyle = '#f3e5c4';
  ctx.beginPath();
  ctx.ellipse(cx + 36, cy - 35, 13, 7, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#dca57a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx + 26, cy - 4);
  ctx.lineTo(cx + 2, cy - 4);
  ctx.stroke();

  ctx.fillStyle = '#75462a';
  ctx.fillRect(cx - 24, cy + 12, 42, 7);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(cx - 24, cy + 12, 42, 7);
  ctx.fillRect(cx - 7, cy + 19, 8, 28);
  ctx.strokeRect(cx - 7, cy + 19, 8, 28);

  if (!isFlatBowl) {
    drawCeramicAmphora(ctx, cx - 4, cy - 10, 11, 24, '#d96e38', '#ffe078', ink);
  } else {
    ctx.fillStyle = '#ebb63f';
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy - 2);
    ctx.quadraticCurveTo(cx - 4, cy + 14, cx + 16, cy - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}

function drawBazaarApprentice(ctx, cx, cy, isCobaltChalice, ink) {
  ctx.fillStyle = '#a83438';
  ctx.beginPath();
  ctx.moveTo(cx - 18, cy + 46);
  ctx.quadraticCurveTo(cx - 14, cy - 8, cx, cy - 14);
  ctx.quadraticCurveTo(cx + 16, cy - 6, cx + 18, cy + 46);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  fillStrokeCircle(ctx, cx, cy - 26, 9.5, '#e0ae82', ink, 1.4);
  ctx.fillStyle = '#2b7a78';
  ctx.beginPath();
  ctx.arc(cx, cy - 30, 9.5, Math.PI, 0);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#e5b242';
  ctx.fillRect(cx + 6, cy + 2, 34, 4.5);
  ctx.strokeRect(cx + 6, cy + 2, 34, 4.5);

  if (!isCobaltChalice) {
    ctx.fillStyle = '#f2b838';
    ctx.beginPath();
    ctx.moveTo(cx + 10, cy + 2);
    ctx.lineTo(cx + 23, cy - 16);
    ctx.lineTo(cx + 36, cy + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = '#2466ab';
    ctx.beginPath();
    ctx.moveTo(cx + 15, cy - 18);
    ctx.lineTo(cx + 31, cy - 18);
    ctx.lineTo(cx + 25, cy - 4);
    ctx.lineTo(cx + 21, cy - 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillRect(cx + 19, cy - 4, 8, 6);
    ctx.strokeRect(cx + 19, cy - 4, 8, 6);
  }
}

function drawWovenCarpetAndCritter(ctx, cx, cy, isHare, ink) {
  ctx.fillStyle = '#8f242c';
  ctx.beginPath();
  ctx.moveTo(cx - 72, cy + 20);
  ctx.lineTo(cx - 48, cy - 18);
  ctx.lineTo(cx + 66, cy - 18);
  ctx.lineTo(cx + 84, cy + 20);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e6ad42';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#1b4778';
  ctx.beginPath();
  ctx.moveTo(cx, cy - 11);
  ctx.lineTo(cx + 34, cy + 1);
  ctx.lineTo(cx, cy + 13);
  ctx.lineTo(cx - 34, cy + 1);
  ctx.closePath();
  ctx.fill();

  if (!isHare) {
    ctx.fillStyle = '#e38d38';
    ctx.beginPath();
    ctx.ellipse(cx + 2, cy - 10, 18, 12, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    fillStrokeCircle(ctx, cx - 12, cy - 20, 8.5, '#e38d38', ink, 1.4);
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy - 25);
    ctx.lineTo(cx - 20, cy - 34);
    ctx.lineTo(cx - 12, cy - 28);
    ctx.moveTo(cx - 6, cy - 25);
    ctx.lineTo(cx - 4, cy - 34);
    ctx.lineTo(cx - 10, cy - 28);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#c46a20';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx + 18, cy - 8);
    ctx.quadraticCurveTo(cx + 32, cy - 18, cx + 22, cy - 26);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#f3ebd8';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 12, 13, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    fillStrokeCircle(ctx, cx - 2, cy - 28, 7.5, '#f3ebd8', ink, 1.4);
    ctx.beginPath();
    ctx.ellipse(cx - 6, cy - 42, 3.2, 10, -0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 2, cy - 42, 3.2, 10, 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#2062a8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy - 21);
    ctx.lineTo(cx + 5, cy - 21);
    ctx.stroke();
  }
}

function drawBazaarFountainWell(ctx, cx, cy, isDryVariant, ink) {
  const rg = ctx.createLinearGradient(cx - 68, cy - 14, cx + 68, cy + 32);
  rg.addColorStop(0, '#e3d1b2');
  rg.addColorStop(1, '#8c7258');
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 16, 66, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.7;
  ctx.stroke();

  ctx.fillStyle = isDryVariant ? '#2b242c' : '#258a94';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 12, 54, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#143844';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = '#d9c5a2';
  ctx.fillRect(cx - 10, cy - 28, 20, 42);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(cx - 10, cy - 28, 20, 42);
  fillStrokeCircle(ctx, cx, cy - 32, 11, isDryVariant ? '#5c4b4a' : '#f2c14e', ink, 1.5);

  if (!isDryVariant) {
    ctx.strokeStyle = '#9ef2f5';
    ctx.lineWidth = 2.4;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + dir * 7, cy - 30);
      ctx.quadraticCurveTo(cx + dir * 32, cy - 36, cx + dir * 38, cy + 10);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 245, 210, 0.72)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx - 38, cy + 12, 10, 3.5, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 38, cy + 12, 10, 3.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}
