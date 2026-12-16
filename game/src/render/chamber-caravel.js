// Hero Scene — Chamber III: Venetian Majolica Grand Canal (12-flaw pool; 10 active on Cover).
// Layered 2.5D painterly architectural diorama: twilight sky, lagoon skyline, terracotta pantile roofs,
// arched Venetian palazzi with louvered shutters & flowerboxes, Rialto bridge, gondola & mirror canal.

const CARAVEL_COVER_ANOMALIES = [
  { id: 0, x: 112, y: 124, r: 26, kind: 'motif_swap', label: 'Turret Moon Weathervane' },
  { id: 1, x: 302, y: 218, r: 26, kind: 'pose_tilt', label: 'Rotunda Canal Clock' },
  { id: 2, x: 514, y: 172, r: 26, kind: 'prop_omit', label: 'Campanile Belfry Bell' },
  { id: 3, x: 302, y: 364, r: 28, kind: 'hearth_glow', label: 'Bridge Keystone Lantern' },
  { id: 4, x: 132, y: 252, r: 26, kind: 'shutter_state', label: 'Palazzo Balcony Shutters' },
  { id: 5, x: 64, y: 326, r: 26, kind: 'sail_heraldry', label: 'Awning Hanging Amphorae' },
  { id: 6, x: 526, y: 330, r: 26, kind: 'motif_swap', label: 'Guild Heraldic Banner' },
  { id: 7, x: 118, y: 404, r: 26, kind: 'glaze_pigment', label: 'Potter Glazed Amphora' },
  { id: 8, x: 224, y: 500, r: 28, kind: 'hearth_glow', label: 'Gondola Prow Lantern' },
  { id: 9, x: 434, y: 472, r: 28, kind: 'water_invert', label: 'Lion-Spout Wharf Gull' },
  { id: 10, x: 416, y: 98, r: 24, kind: 'fauna_swap', label: 'Lagoon Twilight Gulls' },
  { id: 11, x: 382, y: 288, r: 24, kind: 'tile_crest', label: 'Rotunda Lantern Garland' },
];

function paintChamberCaravelMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  paintScenicSky(ctx, w, 344, paletteShift === 2 ? 'tuscan' : 'venetian', 303 + (paletteShift || 0) * 19);
  drawVolumetricShaft(ctx, 130, 18, 76, 268, 434, 156, 'rgba(218,238,255,0.13)');
  drawVolumetricShaft(ctx, 424, 18, 66, 536, 424, 134, 'rgba(255,224,154,0.10)');
  paintDistantHorizonRidge(ctx, w, 336, 274, '#243a5e', '#32486c', 307);
  ctx.fillStyle = '#223558';
  ctx.beginPath(); ctx.arc(174, 286, 18, Math.PI, 0); ctx.fillRect(156, 286, 36, 40); ctx.fillRect(422, 266, 14, 62); ctx.fill();
  paintCypressSpire(ctx, 194, 326, 36, 7, '#1a2f4d', '#2b476b', 11);
  paintCypressSpire(ctx, 412, 322, 42, 8, '#1a2f4d', '#2b476b', 19);
  paintCypressSpire(ctx, 426, 324, 30, 6, '#1a2f4d', '#2b476b', 23);

  paintBirdSilhouette(ctx, 404, 96, 0.9, 'gliding');
  if (!f.a10) paintBirdSilhouette(ctx, 430, 106, 0.72, 'gliding');

  drawVenetianRotundaPalazzo(ctx, Boolean(f.a1), Boolean(f.a11));
  drawVenetianCampanileAndPalazzo(ctx, f);
  drawVenetianPotteryPalazzo(ctx, f);

  paintCanalWater(ctx, 0, 418, w, h - 418, '#1a5368', '#123e54', '#081b2b', [
    { x: 56, w: 38, h: 118, col: '#f2aa48', alpha: 0.34 },
    { x: 132, w: 34, h: 102, col: '#e88846', alpha: 0.28 },
    { x: 242, w: 30, h: 112, col: '#f6c258', alpha: 0.32 },
    { x: 302, w: 42, h: 124, col: f.a3 ? '#1e364c' : '#ffd96e', alpha: f.a3 ? 0.22 : 0.42 },
    { x: 362, w: 30, h: 112, col: '#f6c258', alpha: 0.32 },
    { x: 454, w: 34, h: 114, col: '#f2b850', alpha: 0.34 },
    { x: 526, w: 32, h: 88, col: '#b83c36', alpha: 0.24 },
  ], 612);

  drawCanalQuaySteps(ctx, w);
  paintMooringPole(ctx, 184, 392, 466, '#b8322c', true);
  paintMooringPole(ctx, 418, 396, 464, '#1f548a', true);
  paintMooringPole(ctx, 566, 386, 472, '#b8322c', true);
  drawVenetianStoneBridge(ctx, Boolean(f.a3));
  drawVenetianGondolaCraft(ctx, 206, 504, Boolean(f.a8));
  drawVenetianWharfFountain(ctx, 434, 466, Boolean(f.a9));
  drawBotanicalCluster(ctx, 18, 548, 28, 18, '#123632', '#216358', '#4aa48c', 11);
  drawBotanicalCluster(ctx, 584, 548, 28, 18, '#123632', '#216358', '#4aa48c', 29);
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawFourPointStar(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill();
}

function drawVenetianRotundaPalazzo(ctx, clockVariant, garlandDim) {
  const cx = 302;
  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(cx - 72, 174);
    ctx.bezierCurveTo(cx - 72, 108, cx - 32, 86, cx, 86);
    ctx.bezierCurveTo(cx + 32, 86, cx + 72, 108, cx + 72, 174); ctx.closePath();
  }, makeLinGrad(ctx, cx - 72, 92, cx + 74, 174, [[0, '#72c9b8'], [0.45, '#2e847e'], [0.82, '#185458'], [1, '#0d2e36']]), 'rgba(220,250,240,0.45)', 10);

  ctx.strokeStyle = 'rgba(224,248,236,0.28)'; ctx.lineWidth = 1.4;
  for (const dx of [-42, -16, 16, 42]) {
    ctx.beginPath(); ctx.moveTo(cx, 88); ctx.quadraticCurveTo(cx + dx * 1.15, 126, cx + dx, 174); ctx.stroke();
  }
  ctx.fillStyle = '#18474c'; ctx.fillRect(cx - 72, 160, 144, 14);
  for (let dx = -56; dx <= 56; dx += 16) {
    ctx.fillStyle = 'rgba(255,224,128,0.72)'; ctx.beginPath(); ctx.arc(cx + dx, 166, 3.6, Math.PI, 0);
    ctx.lineTo(cx + dx + 3.6, 172); ctx.lineTo(cx + dx - 3.6, 172); ctx.closePath(); ctx.fill();
  }
  paintStuccoWall(ctx, cx - 10, 68, 20, 20, { lit: '#f8eccf', mid: '#d8be92', dark: '#8c7252', cornice: false });
  ctx.fillStyle = '#2e847e'; ctx.beginPath(); ctx.arc(cx, 68, 10, Math.PI, 0); ctx.fill();
  strokeSegs(ctx, [[cx, 58, cx, 48]], '#ffd84d', 2); fillStrokeCircle(ctx, cx, 47, 3, '#ffe47a');

  paintStuccoWall(ctx, 210, 174, 184, 244, {
    lit: '#f5e7ca', mid: '#dac19a', dark: '#9e8260', ashlarRows: 10, ashlarCols: 5, quoins: true, friezeCol: '#1b477c', friezeY: 12, seed: 44,
  });
  paintArchedWindow(ctx, 228, 206, 28, 42, { lit: true, pointed: true, balcony: true });
  paintArchedWindow(ctx, 348, 206, 28, 42, { lit: true, pointed: true, balcony: true });
  paintArchedWindow(ctx, 228, 288, 28, 44, { lit: true, pointed: true, flowerbox: true });
  paintArchedWindow(ctx, 348, 288, 28, 44, { lit: true, pointed: true, flowerbox: true });

  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(cx, 218, 25, 0, Math.PI * 2); }, '#143262', '#f2c14e', 8);
  ctx.strokeStyle = 'rgba(255,226,134,0.55)'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, 218, 21, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    fillStrokeCircle(ctx, cx + Math.cos(a) * 18, 218 + Math.sin(a) * 18, i % 3 === 0 ? 2 : 1.1, '#ffe696');
  }
  ctx.lineCap = 'round';
  strokeSegs(ctx, clockVariant ? [[cx, 218, cx + 11, 228], [cx, 218, cx - 12, 230]] : [[cx, 218, cx - 10, 210], [cx, 218, cx + 13, 207]], '#fff5c4', 2.6);
  fillStrokeCircle(ctx, cx, 218, 3.2, '#ffd84d');

  ctx.strokeStyle = 'rgba(32,22,26,0.65)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(214, 268); ctx.quadraticCurveTo(302, 294, 390, 268); ctx.stroke();
  [[256, 279], [302, 286], [348, 279]].forEach(([lx, ly], i) => {
    const lit = !(garlandDim && i === 2);
    if (lit) paintRadialGlow(ctx, lx, ly + 4, 15, 'rgba(255,226,128,0.72)', 'rgba(255,165,42,0)');
    fillStrokeCircle(ctx, lx, ly + 4, 4.5, lit ? '#ffe88a' : '#2c3d52', '#7a5220', 0.9);
  });
}

function drawVenetianCampanileAndPalazzo(ctx, f) {
  paintStuccoWall(ctx, 474, 134, 80, 284, {
    lit: '#f2e0be', mid: '#d1b38c', dark: '#8d6e52', sideW: -12, ashlarRows: 14, ashlarCols: 3, quoins: true, friezeCol: '#246664', friezeY: 90, seed: 77,
  });
  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(466, 136); ctx.lineTo(514, 68); ctx.lineTo(562, 136); ctx.closePath();
  }, makeLinGrad(ctx, 468, 70, 560, 136, [[0, '#6bc6b8'], [0.5, '#2b7a78'], [1, '#10363c']]), 'rgba(220,250,240,0.45)', 9);
  strokeSegs(ctx, [[514, 68, 514, 54]], '#ffd84d', 2); fillStrokeCircle(ctx, 514, 54, 3.4, '#ffe684');

  const open = !f.a2;
  ctx.fillStyle = open ? '#201620' : '#18283c';
  ctx.beginPath(); ctx.arc(514, 170, 21, Math.PI, 0); ctx.lineTo(535, 206); ctx.lineTo(493, 206); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e5b242'; ctx.lineWidth = 2; ctx.stroke();
  if (open) {
    paintRadialGlow(ctx, 514, 180, 26, 'rgba(255,222,118,0.56)', 'rgba(255,165,42,0)');
    ctx.fillStyle = makeLinGrad(ctx, 502, 162, 526, 196, [[0, '#fff4b8'], [0.5, '#e5a832'], [1, '#7e4610']]);
    ctx.beginPath(); ctx.moveTo(506, 164); ctx.quadraticCurveTo(514, 158, 522, 164); ctx.lineTo(527, 194); ctx.lineTo(501, 194); ctx.closePath(); ctx.fill();
    fillStrokeCircle(ctx, 514, 196, 3.6, '#ffe88a');
  } else {
    const segs = [];
    for (let ly = 162; ly <= 198; ly += 6) segs.push([496, ly, 532, ly]);
    strokeSegs(ctx, segs, '#6c88a4', 2.1);
  }

  paintStuccoWall(ctx, 424, 272, 172, 148, { lit: '#f0dac0', mid: '#cfa984', dark: '#946e52', sideW: -10, ashlarRows: 7, ashlarCols: 5, quoins: true, seed: 93 });
  paintTerracottaRoof(ctx, 420, 240, 178, 34, 0.25, 'slopeLeft', 97);
  paintArchedWindow(ctx, 444, 300, 30, 44, { lit: true, pointed: true, shuttersOpen: true, flowerbox: true, shutterCol: '#246662' });
  paintHangingLantern(ctx, 422, 366, 0.85, true, 14);
  paintHeraldicBanner(ctx, 526, 294, 42, 68, '#9e2630', f.a6 ? 'key' : 'star');
  ctx.fillStyle = '#141c2c'; ctx.beginPath(); ctx.arc(526, 404, 22, Math.PI, 0); ctx.lineTo(548, 420); ctx.lineTo(504, 420); ctx.closePath(); ctx.fill();
  paintMajolicaAmphora(ctx, 492, 404, 9, 16, '#235c96', '#ffd84d', true);
}

function drawVenetianPotteryPalazzo(ctx, f) {
  paintStuccoWall(ctx, 10, 206, 188, 214, { lit: '#f4d9be', mid: '#d8a484', dark: '#9c6852', sideW: 12, ashlarRows: 8, ashlarCols: 5, quoins: true, friezeCol: '#1b4b82', friezeY: 96, seed: 61 });
  paintTerracottaRoof(ctx, 6, 152, 196, 56, 0.54, 'gable', 64);
  paintStuccoWall(ctx, 36, 134, 18, 30, { lit: '#e8c4a0', mid: '#c48d68', dark: '#7c4c38', cornice: false });
  ctx.fillStyle = '#b64629'; ctx.fillRect(33, 131, 24, 5);

  strokeSegs(ctx, [[112, 152, 112, 134]], '#e5b246', 2.4);
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(112, 124, 20, 0, Math.PI * 2); }, '#152f5e', '#f0c456', 9);
  if (!f.a0) {
    ctx.fillStyle = '#faf0d4'; ctx.beginPath(); ctx.arc(110, 124, 11, 0.35, Math.PI * 2 - 0.35);
    ctx.arc(116, 123, 8.5, Math.PI * 2 - 0.55, 0.55, true); ctx.closePath(); ctx.fill();
    drawFourPointStar(ctx, 120, 118, 3.6, '#ffe074');
  } else {
    fillStrokeCircle(ctx, 112, 124, 8, '#ffd84d');
    const segs = [];
    for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; segs.push([112 + Math.cos(a) * 10, 124 + Math.sin(a) * 10, 112 + Math.cos(a) * 16, 124 + Math.sin(a) * 16]); }
    strokeSegs(ctx, segs, '#ffe588', 2);
  }

  paintArchedWindow(ctx, 34, 228, 30, 44, { lit: true, balcony: true, pointed: true });
  paintArchedWindow(ctx, 118, 228, 32, 44, { lit: !f.a4, pointed: true, shuttersOpen: !f.a4, shuttersClosed: Boolean(f.a4), balcony: true, flowerbox: !f.a4, shutterCol: '#247266', bloomCol: '#ef4656' });
  paintStripedAwning(ctx, 16, 302, 102, 24, f.a5 ? '#c67d26' : '#a82e30', '#f5e8cc', 7);
  for (const jx of (f.a5 ? [36, 94] : [32, 66, 100])) {
    strokeSegs(ctx, [[jx, 326, jx, 336]], '#d4a246', 1.2);
    paintMajolicaAmphora(ctx, jx, 344, 6.2, 10, '#1e5896', '#ffe078', false);
  }

  ctx.fillStyle = '#1b1116'; ctx.beginPath(); ctx.arc(54, 382, 28, Math.PI, 0); ctx.lineTo(82, 420); ctx.lineTo(26, 420); ctx.closePath(); ctx.fill();
  paintRadialGlow(ctx, 54, 392, 34, 'rgba(255,166,68,0.42)', 'rgba(242,124,38,0)');
  ctx.strokeStyle = '#d8bc94'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(54, 382, 28, Math.PI, 0); ctx.stroke();

  paintMajolicaAmphora(ctx, 34, 412, 9.5, 17, '#1f5a98', '#ffd84d', true);
  paintMajolicaAmphora(ctx, 64, 414, 8.5, 15, '#c4542e', '#f3e5c4', true);
  if (!f.a7) paintMajolicaAmphora(ctx, 168, 412, 9.5, 17, '#27847a', '#ffe078', true);
  paintIllustratedArtisan(ctx, 114, 424, 1.06, { robeCol: '#a63628', mantleCol: '#206266', hatCol: '#1b4a82', facing: 1, armLowered: Boolean(f.a7), vesselCol: f.a7 ? '#c83c36' : '#26a89c' });
}

function drawCanalQuaySteps(ctx, w) {
  fillLinearGradientRect(ctx, 0, 416, 206, 16, [[0, '#e5d4b6'], [0.55, '#a89274'], [1, '#584b3c']]);
  fillLinearGradientRect(ctx, 412, 416, w - 412, 16, [[0, '#e5d4b6'], [0.55, '#a89274'], [1, '#584b3c']]);
  const segs = [];
  for (let x = 24; x < 200; x += 26) segs.push([x, 416, x, 432]);
  for (let x = 432; x < w; x += 26) segs.push([x, 416, x, 432]);
  strokeSegs(ctx, segs, 'rgba(42,30,24,0.35)', 1);
}

function drawVenetianStoneBridge(ctx, beaconDark) {
  const cx = 302;
  ctx.fillStyle = 'rgba(6,14,24,0.56)';
  ctx.beginPath(); ctx.moveTo(192, 436); ctx.quadraticCurveTo(cx, 376, 412, 436); ctx.lineTo(412, 456); ctx.quadraticCurveTo(cx, 404, 192, 456); ctx.closePath(); ctx.fill();
  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(160, 424); ctx.quadraticCurveTo(cx, 336, 444, 424); ctx.lineTo(444, 446); ctx.lineTo(394, 446);
    ctx.quadraticCurveTo(cx, 374, 210, 446); ctx.lineTo(160, 446); ctx.closePath();
  }, makeLinGrad(ctx, cx, 350, cx, 444, [[0, '#f6e8cb'], [0.55, '#ccb38d'], [1, '#786048']]), 'rgba(255,248,228,0.56)', 10);

  const vSegs = [], bSegs = [];
  for (let i = 1; i <= 9; i++) {
    const t = i / 10, vx = 192 + 220 * t, vy = (1 - t) * (1 - t) * 432 + 2 * (1 - t) * t * 370 + t * t * 432;
    vSegs.push([vx, vy, vx, vy - 12]);
  }
  strokeSegs(ctx, vSegs, 'rgba(92,70,50,0.42)', 1.4);
  ctx.strokeStyle = 'rgba(255,246,224,0.78)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(172, 410); ctx.quadraticCurveTo(cx, 326, 432, 410); ctx.stroke();
  for (let i = 1; i <= 7; i++) {
    const t = i / 8, bx = 172 + 260 * t, by = (1 - t) * (1 - t) * 410 + 2 * (1 - t) * t * 326 + t * t * 410;
    bSegs.push([bx, by, bx, by + 11]);
  }
  strokeSegs(ctx, bSegs, 'rgba(122,94,68,0.6)', 1.8);
  paintHangingLantern(ctx, cx, 364, 1.38, !beaconDark, 8);
}

function drawVenetianGondolaCraft(ctx, cx, cy, prowDarkVariant) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,16,28,0.52)'; ctx.beginPath(); ctx.ellipse(cx, cy + 20, 78, 11, 0, 0, Math.PI * 2); ctx.fill();
  strokeSegs(ctx, [[cx - 50, cy - 26, cx - 22, cy + 24]], '#9c6c3c', 2.6);
  ctx.fillStyle = '#f2e8d4'; ctx.fillRect(cx - 56, cy - 28, 12, 16);
  ctx.fillStyle = '#1b4b82'; ctx.fillRect(cx - 56, cy - 24, 12, 3); ctx.fillRect(cx - 56, cy - 18, 12, 3);
  fillStrokeCircle(ctx, cx - 50, cy - 34, 4.6, '#e8b992');
  ctx.fillStyle = '#e5be62'; ctx.fillRect(cx - 58, cy - 39, 16, 3);
  ctx.fillStyle = '#b8322c'; ctx.fillRect(cx - 55, cy - 42, 10, 3);

  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(cx - 28, cy + 2); ctx.quadraticCurveTo(cx - 26, cy - 26, cx, cy - 26);
    ctx.quadraticCurveTo(cx + 26, cy - 26, cx + 24, cy + 2); ctx.closePath();
  }, makeLinGrad(ctx, cx - 26, cy - 26, cx + 24, cy + 4, [[0, '#fcf3dc'], [0.62, prowDarkVariant ? '#c8685c' : '#e2c490'], [1, '#7c5c3e']]), '#e8b343', 8);

  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(cx - 76, cy - 12); ctx.quadraticCurveTo(cx - 58, cy + 5, cx - 26, cy + 5); ctx.lineTo(cx + 36, cy + 5);
    ctx.quadraticCurveTo(cx + 64, cy + 3, cx + 78, cy - 16); ctx.quadraticCurveTo(cx + 60, cy + 20, cx + 26, cy + 18);
    ctx.lineTo(cx - 32, cy + 18); ctx.quadraticCurveTo(cx - 64, cy + 16, cx - 76, cy - 12); ctx.closePath();
  }, makeLinGrad(ctx, cx, cy - 6, cx, cy + 20, [[0, '#622b24'], [0.55, '#2b1314'], [1, '#100709']]), '#e8b343', 10);

  if (!prowDarkVariant) {
    paintRadialGlow(ctx, cx + 52, cy - 12, 26, 'rgba(255,232,126,0.88)', 'rgba(255,168,42,0)');
    paintHangingLantern(ctx, cx + 52, cy - 12, 0.72, true, 6);
    ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(cx + 76, cy - 14); ctx.quadraticCurveTo(cx + 86, cy - 30, cx + 74, cy - 34); ctx.stroke();
  }
  ctx.restore();
}

function drawVenetianWharfFountain(ctx, cx, cy, isDryVariant) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,16,28,0.48)'; ctx.fillRect(cx - 34, cy + 4, 68, 12);
  paintStuccoWall(ctx, cx - 32, 418, 64, cy - 414, { lit: '#ead9bc', mid: '#c6ad88', dark: '#7c6448', sideW: 10, ashlarRows: 3, ashlarCols: 2, cornice: true, seed: 391 });
  fillStrokeCircle(ctx, cx, cy - 18, 13.5, '#d8c096', '#7c6244', 1.4);
  fillStrokeCircle(ctx, cx, cy - 16, 5.2, '#5c4630');

  if (!isDryVariant) {
    paintRadialGlow(ctx, cx, cy + 14, 34, 'rgba(138,244,242,0.56)', 'rgba(64,188,198,0)');
    ctx.strokeStyle = '#d4faf8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(cx, cy - 14); ctx.quadraticCurveTo(cx - 10, cy + 4, cx - 9, cy + 20);
    ctx.moveTo(cx, cy - 14); ctx.quadraticCurveTo(cx + 9, cy + 4, cx + 8, cy + 20); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,238,178,0.72)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(cx, cy + 20, 26, 7, 0, 0, Math.PI * 2); ctx.ellipse(cx, cy + 20, 40, 10, 0, 0, Math.PI * 2); ctx.stroke();
    // Perched coastal gull resting cleanly on outer stone pier corner (clear of bridge & golden arc!)
    paintBirdSilhouette(ctx, cx + 22, 424, 1.04, 'perchedGull');
  } else {
    paintMajolicaAmphora(ctx, cx, cy + 12, 13, 22, '#be442b', '#ffd84d', true);
  }
  ctx.restore();
}

function drawMajolicaWaveFrieze(ctx, w, h) {
  const fy = h - 14;
  ctx.fillStyle = 'rgba(16,30,54,0.86)'; ctx.fillRect(0, fy, w, 14);
  strokeSegs(ctx, [[0, fy + 1, w, fy + 1]], '#dfa43e', 1.2);
  ctx.strokeStyle = 'rgba(242,228,196,0.72)'; ctx.lineWidth = 1.1;
  for (let x = 22; x < w - 22; x += 28) {
    ctx.beginPath(); ctx.arc(x, fy + 9, 5.5, Math.PI * 1.05, Math.PI * 2.1); ctx.stroke();
    fillStrokeCircle(ctx, x + 14, fy + 7.5, 1.5, '#e6a83c');
  }
}
