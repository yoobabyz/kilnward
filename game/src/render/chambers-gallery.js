// Sculpted Painterly Majolica Biomes for Chambers I, II, IV, and VI (escalated pools: 8, 10, 14, 18 flaws).

const COURTYARD_ANOMALIES = [
  { id: 0, x: 108, y: 126, r: 26, kind: 'fauna_swap', label: 'Cloister Roof Doves' },
  { id: 1, x: 301, y: 152, r: 26, kind: 'hearth_glow', label: 'Archway Brass Lantern' },
  { id: 2, x: 492, y: 196, r: 26, kind: 'shutter_state', label: 'East Balcony Shutters' },
  { id: 3, x: 112, y: 274, r: 26, kind: 'sail_heraldry', label: 'Striped Citrus Awning' },
  { id: 4, x: 486, y: 318, r: 26, kind: 'glaze_pigment', label: 'East Citrus Planter' },
  { id: 5, x: 301, y: 406, r: 28, kind: 'water_invert', label: 'Majolica Fountain Arcs' },
  { id: 6, x: 112, y: 446, r: 26, kind: 'count_delta', label: 'West Terracotta Lemons' },
  { id: 7, x: 484, y: 452, r: 26, kind: 'tile_crest', label: 'Cobalt Amphora Urn' },
];

const OLIVE_ANOMALIES = [
  { id: 0, x: 118, y: 114, r: 24, kind: 'fauna_swap', label: 'Viaduct Sunset Swallows' },
  { id: 1, x: 302, y: 132, r: 24, kind: 'motif_swap', label: 'Millhouse Chimney Plume' },
  { id: 2, x: 498, y: 128, r: 24, kind: 'motif_swap', label: 'Dovecote Roof Weathervane' },
  { id: 3, x: 234, y: 242, r: 24, kind: 'shutter_state', label: 'Mill Upper Window Shutters' },
  { id: 4, x: 368, y: 244, r: 24, kind: 'hearth_glow', label: 'Mill Porch Brass Lantern' },
  { id: 5, x: 498, y: 256, r: 24, kind: 'motif_swap', label: 'Dovecote Guild Crest' },
  { id: 6, x: 108, y: 356, r: 26, kind: 'count_delta', label: 'Terrace Olive Oil Jars' },
  { id: 7, x: 416, y: 348, r: 28, kind: 'pose_tilt', label: 'Timber Millwheel Spokes' },
  { id: 8, x: 258, y: 462, r: 26, kind: 'water_invert', label: 'Millstream Floating Lantern' },
  { id: 9, x: 496, y: 464, r: 26, kind: 'glaze_pigment', label: 'Stream Bank Amphorae' },
];

const CLOISTER_ANOMALIES = [
  { id: 0, x: 112, y: 122, r: 22, kind: 'hearth_glow', label: 'West Horseshoe Brass Lamp' },
  { id: 1, x: 301, y: 116, r: 22, kind: 'motif_swap', label: 'Central Spandrel Medallion' },
  { id: 2, x: 490, y: 122, r: 22, kind: 'hearth_glow', label: 'East Horseshoe Brass Lamp' },
  { id: 3, x: 112, y: 214, r: 22, kind: 'motif_swap', label: 'West Arch Lantern Glow' },
  { id: 4, x: 301, y: 204, r: 22, kind: 'tile_crest', label: 'Center Arch Star Lattice' },
  { id: 5, x: 490, y: 214, r: 22, kind: 'prop_omit', label: 'East Arch Hanging Incense' },
  { id: 6, x: 64, y: 318, r: 22, kind: 'glaze_pigment', label: 'West Pomegranate Urn' },
  { id: 7, x: 212, y: 318, r: 24, kind: 'motif_swap', label: 'West Silk Tapestry' },
  { id: 8, x: 390, y: 318, r: 24, kind: 'motif_swap', label: 'East Silk Tapestry' },
  { id: 9, x: 538, y: 318, r: 22, kind: 'count_delta', label: 'East Terracotta Planter' },
  { id: 10, x: 146, y: 424, r: 26, kind: 'fauna_swap', label: 'Fanning Emerald Peacock' },
  { id: 11, x: 301, y: 382, r: 26, kind: 'pose_tilt', label: 'Equatorial Brass Sundial' },
  { id: 12, x: 458, y: 424, r: 26, kind: 'fauna_swap', label: 'East Balustrade Peacock' },
  { id: 13, x: 301, y: 504, r: 26, kind: 'water_invert', label: 'Reflecting Pool Lotus' },
];

const ASTRAL_ANOMALIES = [
  { id: 0, x: 110, y: 106, r: 20, kind: 'motif_swap', label: 'West Zodiac Star Crest' },
  { id: 1, x: 301, y: 94, r: 20, kind: 'hearth_glow', label: 'Dome Zenith Sunburst' },
  { id: 2, x: 492, y: 106, r: 20, kind: 'motif_swap', label: 'East Zodiac Crescent' },
  { id: 3, x: 86, y: 202, r: 20, kind: 'hearth_glow', label: 'West Lancet Starlight' },
  { id: 4, x: 196, y: 186, r: 20, kind: 'glaze_pigment', label: 'Inner Cobalt Planet Orb' },
  { id: 5, x: 406, y: 186, r: 20, kind: 'glaze_pigment', label: 'Outer Ruby Planet Orb' },
  { id: 6, x: 516, y: 202, r: 20, kind: 'hearth_glow', label: 'East Lancet Comet' },
  { id: 7, x: 144, y: 288, r: 22, kind: 'pose_tilt', label: 'West Brass Telescope' },
  { id: 8, x: 301, y: 268, r: 24, kind: 'motif_swap', label: 'Armillary Core Sun Disc' },
  { id: 9, x: 458, y: 288, r: 22, kind: 'prop_omit', label: 'East Celestial Sextant' },
  { id: 10, x: 82, y: 368, r: 22, kind: 'hearth_glow', label: 'West Candelabra Flame' },
  { id: 11, x: 208, y: 368, r: 22, kind: 'tile_crest', label: 'West Meridian Scroll' },
  { id: 12, x: 394, y: 368, r: 22, kind: 'tile_crest', label: 'East Meridian Codex' },
  { id: 13, x: 520, y: 368, r: 22, kind: 'hearth_glow', label: 'East Candelabra Flame' },
  { id: 14, x: 116, y: 468, r: 24, kind: 'glaze_pigment', label: 'West Celestial Globe' },
  { id: 15, x: 301, y: 472, r: 24, kind: 'water_invert', label: 'Compass Rose Floor Star' },
  { id: 16, x: 486, y: 468, r: 24, kind: 'count_delta', label: 'East Alchemist Amphorae' },
  { id: 17, x: 301, y: 378, r: 22, kind: 'kiln_crack', label: 'Astrolabe Plinth Seal' },
];

function paintChamberCourtyardMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  paintScenicSky(ctx, w, 300, paletteShift === 2 ? 'tuscan' : 'amalfi', 101 + (paletteShift || 0) * 13);
  paintCanalWater(ctx, 0, 232, w, 132, '#2d7fb0', '#1d6294', '#164b78', [{ x: 196, w: 62, h: 92, col: '#fff0bc', alpha: 0.28 }, { x: 342, w: 78, h: 98, col: '#ffdf9e', alpha: 0.34 }], 112);
  paintDistantHorizonRidge(ctx, w, 244, 198, '#386c8e', '#5688a8', 117);
  paintCypressSpire(ctx, 212, 240, 32, 6, '#1f4e52', '#387a6a', 14);
  paintCypressSpire(ctx, 392, 236, 36, 7, '#1f4e52', '#387a6a', 19);

  paintStuccoWall(ctx, 8, 146, 178, 250, { lit: '#faecd0', mid: '#e2c598', dark: '#a68662', sideW: 12, quoins: true, friezeCol: '#1b548a', friezeY: 16, seed: 121 });
  paintTerracottaRoof(ctx, 4, 114, 188, 34, 0.38, 'slopeRight', 122);
  paintStuccoWall(ctx, 416, 146, 178, 250, { lit: '#faecd0', mid: '#e2c598', dark: '#a68662', sideW: -12, quoins: true, friezeCol: '#1b548a', friezeY: 16, seed: 124 });
  paintTerracottaRoof(ctx, 410, 114, 188, 34, 0.62, 'slopeLeft', 125);
  paintStuccoWall(ctx, 186, 120, 230, 24, { lit: '#faf0d6', mid: '#d8be94', dark: '#947858', cornice: false });
  drawBotanicalCluster(ctx, 236, 128, 44, 14, '#1b523e', '#2d7c58', '#5bb87e', 131);
  drawBotanicalCluster(ctx, 366, 128, 44, 14, '#1b523e', '#2d7c58', '#5bb87e', 137);

  paintBirdSilhouette(ctx, 98, 120, 0.95, 'perchedGull');
  if (!f.a0) paintBirdSilhouette(ctx, 126, 112, 0.78, 'gliding');
  paintHangingLantern(ctx, 301, 162, 1.15, !f.a1, 20);
  paintArchedWindow(ctx, 74, 182, 34, 48, { lit: true, shuttersOpen: true, flowerbox: true });
  paintArchedWindow(ctx, 476, 182, 34, 48, { lit: !f.a2, shuttersOpen: !f.a2, shuttersClosed: Boolean(f.a2), flowerbox: !f.a2 });
  paintStripedAwning(ctx, 36, 260, 134, 24, f.a3 ? '#b53430' : '#1b528c', '#f5e6c4', 7);
  paintStripedAwning(ctx, 432, 260, 134, 24, '#df9a2b', '#f5e6c4', 7);

  fillLinearGradientRect(ctx, 186, 336, 230, 20, [[0, '#f3e5c6'], [1, '#b69c78']]);
  ctx.fillStyle = '#e5d2b0';
  for (let bx = 200; bx <= 400; bx += 22) ctx.fillRect(bx - 3, 340, 6, 16);
  fillLinearGradientRect(ctx, 0, 356, w, h - 356, [[0, '#e8d4b2'], [0.45, '#bfa27d'], [1, '#6c5644']]);
  const segs = [];
  for (let py = 376; py < h; py += 26) segs.push([0, py, w, py]);
  for (let px = 40; px < w; px += 58) segs.push([px, 356, px + (px - 301) * 0.45, h]);
  strokeSegs(ctx, segs, 'rgba(42,32,26,0.22)', 1);

  drawPottedCitrusTree(ctx, 112, 466, f.a6 ? 2 : 5, '#c85a32');
  drawPottedCitrusTree(ctx, 486, 360, 4, f.a4 ? '#1e5896' : '#c85a32');
  paintMajolicaAmphora(ctx, 484, 468, 15, 28, f.a7 ? '#c23a3c' : '#1d5692', '#ffd84d', true);

  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(301, 462, 114, 38, 0, 0, Math.PI * 2); }, '#e8d6b4', '#fff5dc', 10);
  const pg = ctx.createRadialGradient(301, 456, 8, 301, 460, 96);
  pg.addColorStop(0, '#72e2dc'); pg.addColorStop(0.6, '#23848a'); pg.addColorStop(1, '#104454');
  ctx.fillStyle = pg; ctx.beginPath(); ctx.ellipse(301, 460, 96, 28, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e5d4b4'; ctx.fillRect(291, 404, 20, 56);
  fillStrokeCircle(ctx, 301, 402, 13, '#f3e4c2', '#c89a48', 1.6);
  if (!f.a5) {
    paintRadialGlow(ctx, 301, 400, 38, 'rgba(176,250,248,0.65)', 'rgba(84,210,218,0)');
    ctx.strokeStyle = '#e2fcfc'; ctx.lineWidth = 3;
    for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(301, 398); ctx.quadraticCurveTo(301 + d * 36, 372, 301 + d * 56, 456); ctx.stroke(); }
  }
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawPottedCitrusTree(ctx, cx, baseY, lemonCount, potCol) {
  ctx.fillStyle = 'rgba(12,10,18,0.38)'; ctx.beginPath(); ctx.ellipse(cx, baseY + 12, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  fillPoly(ctx, [[cx - 22, baseY - 22], [cx + 22, baseY - 22], [cx + 15, baseY + 10], [cx - 15, baseY + 10]], potCol);
  ctx.fillStyle = '#e8b648'; ctx.fillRect(cx - 25, baseY - 26, 50, 6);
  ctx.fillStyle = '#5c3a24'; ctx.fillRect(cx - 4, baseY - 62, 8, 40);
  drawBotanicalCluster(ctx, cx, baseY - 72, 34, 26, '#154634', '#27724c', '#52ad6e', Math.round(cx + baseY));
  [[-16, -78], [14, -80], [0, -64], [-18, -58], [16, -60]].slice(0, lemonCount).forEach(([dx, dy]) => fillStrokeCircle(ctx, cx + dx, baseY + dy, 4.5, '#ffe04d', '#b88212', 0.9));
}

function paintChamberOliveMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  paintScenicSky(ctx, w, 286, paletteShift === 2 ? 'amalfi' : 'tuscan', 202 + (paletteShift || 0) * 17);
  paintDistantHorizonRidge(ctx, w, 294, 178, '#4a4c42', '#7a5c54', 209);
  ctx.fillStyle = '#7e6050'; ctx.fillRect(0, 186, 224, 9);
  for (let vx = 18; vx < 214; vx += 34) {
    ctx.fillRect(vx - 4, 194, 8, 38);
    ctx.beginPath(); ctx.arc(vx + 17, 206, 13, Math.PI, 0); ctx.lineTo(vx + 30, 194); ctx.lineTo(vx + 4, 194); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#345a40'; ctx.beginPath(); ctx.moveTo(0, 274); ctx.quadraticCurveTo(156, 224, 314, 264);
  ctx.quadraticCurveTo(464, 224, w, 260); ctx.lineTo(w, 412); ctx.lineTo(0, 412); ctx.closePath(); ctx.fill();
  for (const [cx, cy, ch] of [[42, 274, 72], [74, 268, 56], [134, 260, 62], [552, 268, 76], [580, 276, 58]]) paintCypressSpire(ctx, cx, cy, ch, 11, '#1a4232', '#3a7a56', cx);

  paintBirdSilhouette(ctx, 106, 112, 0.9, 'gliding');
  if (!f.a0) paintBirdSilhouette(ctx, 134, 122, 0.72, 'gliding');

  paintStuccoWall(ctx, 194, 194, 194, 212, { lit: '#f4dfbe', mid: '#d6b084', dark: '#8c6448', sideW: 12, ashlarRows: 8, ashlarCols: 5, quoins: true, seed: 221 });
  paintTerracottaRoof(ctx, 188, 146, 206, 50, 0.5, 'gable', 223);
  paintStuccoWall(ctx, 294, 134, 18, 28, { lit: '#e4c29a', mid: '#ba8460', dark: '#724634', cornice: false });
  if (!f.a1) {
    ctx.fillStyle = 'rgba(255,236,204,0.55)'; ctx.beginPath(); ctx.arc(304, 126, 8, 0, Math.PI * 2); ctx.arc(315, 116, 10, 0, Math.PI * 2); ctx.arc(330, 108, 7, 0, Math.PI * 2); ctx.fill();
  }
  paintArchedWindow(ctx, 220, 222, 32, 46, { lit: !f.a3, shuttersOpen: !f.a3, shuttersClosed: Boolean(f.a3), flowerbox: true });
  paintArchedWindow(ctx, 326, 222, 32, 46, { lit: true, balcony: true });
  paintHangingLantern(ctx, 368, 250, 0.95, !f.a4, 14);
  ctx.fillStyle = '#1b1216'; ctx.beginPath(); ctx.arc(272, 356, 30, Math.PI, 0); ctx.lineTo(302, 404); ctx.lineTo(242, 404); ctx.closePath(); ctx.fill();
  paintRadialGlow(ctx, 272, 368, 32, 'rgba(255,178,76,0.42)', 'rgba(255,132,38,0)');

  paintStuccoWall(ctx, 456, 168, 86, 238, { lit: '#f2dec0', mid: '#cca880', dark: '#866248', sideW: -10, ashlarRows: 10, ashlarCols: 3, quoins: true, seed: 241 });
  paintTerracottaRoof(ctx, 450, 136, 98, 34, 0.5, 'gable', 243);
  if (!f.a2) { strokeSegs(ctx, [[498, 136, 498, 114], [486, 122, 510, 122]], '#ffd84d', 2); fillStrokeCircle(ctx, 498, 112, 3.5, '#ffe588'); }
  paintHeraldicBanner(ctx, 498, 228, 38, 60, '#235e66', f.a5 ? 'crescent' : 'star');

  const wx = 416, wy = 348, spokes = f.a7 ? 4 : 8, wSegs = [];
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(wx, wy, 48, 0, Math.PI * 2); }, 'rgba(38,22,16,0.25)', '#6e3e22', 8);
  ctx.strokeStyle = '#7c4826'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(wx, wy, 44, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < spokes; i++) { const a = (i * Math.PI * 2) / spokes; wSegs.push([wx, wy, wx + Math.cos(a) * 44, wy + Math.sin(a) * 44]); }
  strokeSegs(ctx, wSegs, '#7c4826', 3);
  fillStrokeCircle(ctx, wx, wy, 9, '#e5b244', '#523214', 2);

  paintCanalWater(ctx, 0, 406, w, h - 406, '#225e74', '#16445c', '#0b2234', [
    { x: 268, w: 46, h: 120, col: '#f5b452', alpha: 0.36 }, { x: 416, w: 54, h: 112, col: '#d47c44', alpha: 0.32 }, { x: 500, w: 36, h: 100, col: '#f2ca74', alpha: 0.28 },
  ], 288);
  fillLinearGradientRect(ctx, 0, 386, 206, 46, [[0, '#dec8a4'], [1, '#7c6248']]);
  paintMajolicaAmphora(ctx, 74, 374, 12, 22, '#1f5a96', '#ffd84d', true);
  paintMajolicaAmphora(ctx, 112, 378, 11, 20, '#c6542c', '#f5e6c4', true);
  if (!f.a6) paintMajolicaAmphora(ctx, 148, 376, 10, 18, '#2b7e76', '#ffd84d', true);
  if (!f.a8) { paintRadialGlow(ctx, 258, 468, 28, 'rgba(255,228,126,0.82)', 'rgba(255,168,42,0)'); fillStrokeCircle(ctx, 258, 468, 9, '#fff2b0', '#e5a832', 1.8); }
  fillLinearGradientRect(ctx, 434, 444, w - 434, 52, [[0, '#ccb48e'], [1, '#68523e']]);
  paintMajolicaAmphora(ctx, 496, 456, 14, 24, f.a9 ? '#c8343c' : '#268a82', '#ffd84d', true);
  drawMajolicaWaveFrieze(ctx, w, h);
}

function paintChamberCloisterMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  paintScenicSky(ctx, w, 340, paletteShift === 2 ? 'venetian' : 'moorish', 404 + (paletteShift || 0) * 19);
  drawVolumetricShaft(ctx, 186, 20, 74, 124, 488, 148, 'rgba(176,244,232,0.16)');
  drawVolumetricShaft(ctx, 432, 20, 68, 468, 488, 144, 'rgba(255,228,158,0.14)');
  paintStuccoWall(ctx, 18, 92, 566, 282, { lit: '#efe0c2', mid: '#c6ad88', dark: '#7c644e', ashlarRows: 10, ashlarCols: 8, friezeCol: '#185462', friezeY: 16, seed: 411 });

  [112, 301, 490].forEach((ax, i) => {
    const r = i === 1 ? 66 : 56, ay = 216;
    ctx.fillStyle = makeLinGrad(ctx, ax, ay - r, ax, 374, [[0, '#0d2a3a'], [0.65, '#194d5c'], [1, '#0c202c']]);
    ctx.beginPath(); ctx.arc(ax, ay, r, Math.PI * 0.85, Math.PI * 2.15); ctx.lineTo(ax + r * 0.86, 374); ctx.lineTo(ax - r * 0.86, 374); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#e5b244'; ctx.lineWidth = 2.6; ctx.stroke();
    for (const d of [-1, 1]) {
      ctx.fillStyle = '#f2e5c8'; ctx.fillRect(ax + d * (r * 0.86) - 4, ay + 24, 8, 134);
      ctx.fillStyle = '#d4a246'; ctx.fillRect(ax + d * (r * 0.86) - 7, ay + 20, 14, 7);
    }
  });

  paintHangingLantern(ctx, 112, 134, 1.0, !f.a0, 18);
  paintHangingLantern(ctx, 490, 134, 1.0, !f.a2, 18);
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(301, 122, 20, 0, Math.PI * 2); }, '#184458', '#f0c456', 7);
  if (!f.a1) drawFourPointStar(ctx, 301, 122, 12, '#ffe47a'); else fillStrokeCircle(ctx, 301, 122, 9, '#56e0cc', '#fff4be', 1.4);
  paintHangingLantern(ctx, 112, 214, 1.05, !f.a3, 30);
  if (!f.a4) drawFourPointStar(ctx, 301, 204, 14, '#ffd84d'); else { ctx.strokeStyle = '#6ec8c4'; ctx.lineWidth = 2.2; ctx.strokeRect(290, 193, 22, 22); }
  if (!f.a5) paintHangingLantern(ctx, 490, 214, 1.05, true, 30);
  paintHeraldicBanner(ctx, 212, 286, 34, 62, '#962834', f.a7 ? 'key' : 'star');
  paintHeraldicBanner(ctx, 390, 286, 34, 62, '#1c4f7e', f.a8 ? 'amphora' : 'crown');
  paintMajolicaAmphora(ctx, 64, 336, 12, 22, f.a6 ? '#c8343c' : '#26948a', '#ffd84d', true);
  if (!f.a9) paintMajolicaAmphora(ctx, 538, 336, 12, 22, '#d48d2a', '#fff0c4', true);

  fillLinearGradientRect(ctx, 0, 374, w, h - 374, [[0, '#dfd0b4'], [0.35, '#a89278'], [1, '#4c3e36']]);
  drawSculptedRelief(ctx, () => { drawRoundedRectPath(ctx, 62, 444, 478, 102, 22); }, '#f0e2c6', '#ffd84d', 9);
  ctx.save(); drawRoundedRectPath(ctx, 72, 452, 458, 86, 16); ctx.clip();
  paintCanalWater(ctx, 72, 452, 458, 86, '#1f6e78', '#144c5c', '#0a2836', [
    { x: 112, w: 28, h: 72, col: '#ffd96e', alpha: 0.36 }, { x: 301, w: 46, h: 76, col: '#7ef2e2', alpha: 0.32 }, { x: 490, w: 28, h: 72, col: '#ffd96e', alpha: 0.36 },
  ], 444);
  ctx.restore();

  paintStuccoWall(ctx, 285, 380, 32, 62, { lit: '#f4e6c8', mid: '#ccb48c', dark: '#7c6448', cornice: false });
  ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(301, 368, 22, 0, Math.PI * 2); ctx.stroke();
  strokeSegs(ctx, [[301, 368, f.a11 ? 320 : 284, 352]], '#ffd84d', 2.6);
  drawConservatoryPeacock(ctx, 146, 434, 1, Boolean(f.a10));
  drawConservatoryPeacock(ctx, 458, 434, -1, Boolean(f.a12));
  if (!f.a13) { fillStrokeCircle(ctx, 301, 504, 18, '#287a5c', '#56b888', 1.2); drawFourPointStar(ctx, 301, 502, 11, '#ff9eb4'); fillStrokeCircle(ctx, 301, 502, 3.8, '#ffe678'); }
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawConservatoryPeacock(ctx, cx, cy, dir, tailFolded) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(dir, 1);
  if (!tailFolded) {
    for (let i = -3; i <= 3; i++) {
      const a = -Math.PI * 0.56 + i * 0.22, ex = -14 + Math.cos(a) * 34, ey = -4 + Math.sin(a) * 34;
      strokeSegs(ctx, [[-10, -2, ex, ey]], '#248c7e', 3.2);
      fillStrokeCircle(ctx, ex, ey, 4.2, '#ffd84d', '#154472', 1.4);
    }
  }
  ctx.fillStyle = '#1b5a96'; ctx.beginPath(); ctx.ellipse(0, 0, 14, 9, -0.18, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#1d68a6'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(10, -4); ctx.quadraticCurveTo(18, -14, 14, -22); ctx.stroke();
  fillStrokeCircle(ctx, 14, -23, 4.5, '#2272b8');
  fillPoly(ctx, [[18, -24], [24, -22], [18, -20]], '#ffd84d');
  ctx.restore();
}

function paintChamberAstralMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  paintScenicSky(ctx, w, 430, 'astral', 606 + (paletteShift || 0) * 31);
  drawVolumetricShaft(ctx, 301, 20, 96, 301, 520, 268, 'rgba(255,224,134,0.14)');
  ctx.strokeStyle = 'rgba(232,186,86,0.34)'; ctx.lineWidth = 1.6;
  for (let r = 80; r <= 280; r += 58) { ctx.beginPath(); ctx.arc(301, 144, r, 0, Math.PI * 2); ctx.stroke(); }
  const mSegs = [];
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; mSegs.push([301, 94, 301 + Math.cos(a) * 320, 94 + Math.sin(a) * 320]); }
  strokeSegs(ctx, mSegs, 'rgba(232,186,86,0.34)', 1.6);

  paintRadialGlow(ctx, 301, 94, 42, f.a1 ? 'rgba(92,188,255,0.45)' : 'rgba(255,224,118,0.72)', 'rgba(255,180,56,0)');
  fillStrokeCircle(ctx, 301, 94, 16, f.a1 ? '#1e4e82' : '#ffd84d', '#ffe888', 2);
  drawFourPointStar(ctx, 301, 94, 10, '#fff7cc');

  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(110, 106, 18, 0, Math.PI * 2); }, '#142f62', '#e8b343', 7);
  if (!f.a0) drawFourPointStar(ctx, 110, 106, 11, '#ffe588'); else fillStrokeCircle(ctx, 110, 106, 8, '#d9534f');
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(492, 106, 18, 0, Math.PI * 2); }, '#142f62', '#e8b343', 7);
  if (!f.a2) { ctx.fillStyle = '#fff0c2'; ctx.beginPath(); ctx.arc(490, 106, 10, 0.4, Math.PI * 2 - 0.4); ctx.arc(496, 105, 8, Math.PI * 2 - 0.6, 0.6, true); ctx.closePath(); ctx.fill(); }
  else drawFourPointStar(ctx, 492, 106, 11, '#58e2cc');

  paintStuccoWall(ctx, 146, 232, 310, 184, { lit: '#364d74', mid: '#213458', dark: '#12203b', ashlarRows: 6, ashlarCols: 6, friezeCol: '#c68e32', friezeY: 12, seed: 615 });
  ctx.fillStyle = '#0d1934'; ctx.beginPath(); ctx.arc(301, 298, 96, Math.PI, 0); ctx.lineTo(397, 416); ctx.lineTo(205, 416); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d4a246'; ctx.lineWidth = 2.4; ctx.stroke();

  paintStuccoWall(ctx, 18, 152, 128, 264, { lit: '#d8cbb4', mid: '#928680', dark: '#46424c', quoins: true, friezeCol: '#1b477c', friezeY: 16, seed: 611 });
  paintStuccoWall(ctx, 456, 152, 128, 264, { lit: '#d8cbb4', mid: '#928680', dark: '#46424c', quoins: true, friezeCol: '#1b477c', friezeY: 16, seed: 613 });
  paintArchedWindow(ctx, 64, 174, 44, 82, { lit: !f.a3, pointed: true, balcony: true });
  paintArchedWindow(ctx, 494, 174, 44, 82, { lit: !f.a6, pointed: true, balcony: true });

  ctx.save(); ctx.translate(301, 268);
  for (const [rx, ry, rot, col] of [[116, 42, -0.22, '#e8b644'], [92, 54, 0.34, '#64c6c4'], [62, 62, 0, '#ffd84d']]) {
    ctx.save(); ctx.rotate(rot); ctx.strokeStyle = col; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  }
  paintRadialGlow(ctx, 0, 0, 44, f.a8 ? 'rgba(92,176,255,0.6)' : 'rgba(255,224,112,0.85)', 'rgba(255,168,42,0)');
  fillStrokeCircle(ctx, 0, 0, 22, f.a8 ? '#1d4d88' : '#ffd44d', '#fff4be', 2.4);
  ctx.restore();

  fillStrokeCircle(ctx, 196, 186, 13, f.a4 ? '#d9484e' : '#3296c8', '#ffe47a', 2);
  fillStrokeCircle(ctx, 406, 186, 13, f.a5 ? '#36a888' : '#d85444', '#ffe47a', 2);
  strokeSegs(ctx, [[128, 304, 162, f.a7 ? 296 : 272]], '#e8b648', 5);
  if (!f.a9) { ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(458, 288, 18, Math.PI * 0.2, Math.PI * 0.9); ctx.lineTo(458, 288); ctx.closePath(); ctx.stroke(); }

  paintHangingLantern(ctx, 82, 368, 0.9, !f.a10, 14);
  paintHangingLantern(ctx, 520, 368, 0.9, !f.a13, 14);
  paintHeraldicBanner(ctx, 208, 340, 32, 54, '#1b477c', f.a11 ? 'key' : 'star');
  paintHeraldicBanner(ctx, 394, 340, 32, 54, '#922a34', f.a12 ? 'crescent' : 'crown');
  paintStuccoWall(ctx, 266, 352, 70, 68, { lit: '#efe2c6', mid: '#c6ad88', dark: '#786048', cornice: true });
  if (!f.a17) drawFourPointStar(ctx, 301, 384, 13, '#ffd84d'); else fillStrokeCircle(ctx, 301, 384, 9, '#b83838', '#ffe47a', 1.6);

  fillLinearGradientRect(ctx, 0, 416, w, h - 416, [[0, '#2a3c5c'], [0.45, '#192640'], [1, '#0c1324']]);
  ctx.strokeStyle = '#d4a246'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(301, 492, 118, 42, 0, 0, Math.PI * 2); ctx.stroke();
  drawFourPointStar(ctx, 301, 492, f.a15 ? 20 : 34, f.a15 ? '#66c8e8' : '#ffd84d');
  ctx.fillStyle = '#785228'; ctx.fillRect(108, 488, 16, 26);
  fillStrokeCircle(ctx, 116, 468, 22, f.a14 ? '#c2463c' : '#26729c', '#ffd84d', 2.4);
  paintMajolicaAmphora(ctx, 470, 476, 12, 22, '#1f5a96', '#ffd84d', true);
  if (!f.a16) paintMajolicaAmphora(ctx, 502, 480, 11, 20, '#d98e2a', '#fff0c4', true);
  drawMajolicaWaveFrieze(ctx, w, h);
}
