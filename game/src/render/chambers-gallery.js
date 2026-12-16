// Sculpted 2.5D Majolica Bas-Relief Painters for Chambers I, II, IV, and VI — zero cartoon outlines,
// matching our Venetian Canal (III) and Alhambra Atrium (V) with volumetric light, ashlar walls & drop shadows.

const COURTYARD_ANOMALIES = [
  { id: 0, x: 112, y: 146, r: 28, kind: 'hearth_glow', label: 'Hanging Arch Lantern' },
  { id: 1, x: 302, y: 184, r: 30, kind: 'motif_swap', label: 'Carved Lion Medallion' },
  { id: 2, x: 488, y: 162, r: 28, kind: 'fauna_swap', label: 'Courtyard Songbird' },
  { id: 3, x: 148, y: 356, r: 28, kind: 'glaze_pigment', label: 'Citrus Tree Fruit' },
  { id: 4, x: 458, y: 368, r: 28, kind: 'prop_omit', label: 'Potted Pomegranate Urn' },
  { id: 5, x: 302, y: 452, r: 28, kind: 'water_invert', label: 'Octagonal Basin Cascade' },
  { id: 6, x: 214, y: 256, r: 26, kind: 'tile_crest', label: 'Colonnade Pillar Crest' },
  { id: 7, x: 388, y: 256, r: 26, kind: 'count_delta', label: 'Arch Keystone Band' },
];

const OLIVE_ANOMALIES = [
  { id: 0, x: 112, y: 112, r: 28, kind: 'motif_swap', label: 'Hilltop Crescent Sun' },
  { id: 1, x: 474, y: 136, r: 28, kind: 'fauna_swap', label: 'Dovecote Pigeons' },
  { id: 2, x: 244, y: 224, r: 28, kind: 'hearth_glow', label: 'Millhouse Loft Window' },
  { id: 3, x: 406, y: 278, r: 28, kind: 'pose_tilt', label: 'Olive Press Wheel' },
  { id: 4, x: 118, y: 354, r: 28, kind: 'glaze_pigment', label: 'Oil Amphora Glaze' },
  { id: 5, x: 312, y: 446, r: 28, kind: 'prop_omit', label: 'Stone Creek Lantern' },
  { id: 6, x: 496, y: 414, r: 28, kind: 'count_delta', label: 'Terracotta Oil Jugs' },
  { id: 7, x: 196, y: 484, r: 26, kind: 'water_invert', label: 'Creek Bridge Reflection' },
];

const CLOISTER_ANOMALIES = [
  { id: 0, x: 114, y: 122, r: 26, kind: 'motif_swap', label: 'West Trefoil Window' },
  { id: 1, x: 302, y: 112, r: 26, kind: 'hearth_glow', label: 'Cloister Bell Lantern' },
  { id: 2, x: 488, y: 122, r: 26, kind: 'glaze_pigment', label: 'East Wisteria Trellis' },
  { id: 3, x: 118, y: 246, r: 26, kind: 'tile_crest', label: 'Arcade Spandrel Rosette' },
  { id: 4, x: 256, y: 254, r: 26, kind: 'pose_tilt', label: 'Marble Sundial Gnomon' },
  { id: 5, x: 422, y: 258, r: 26, kind: 'prop_omit', label: 'Fluted Cloister Urn' },
  { id: 6, x: 528, y: 288, r: 26, kind: 'count_delta', label: 'Hanging Brass Censer' },
  { id: 7, x: 164, y: 384, r: 28, kind: 'glaze_pigment', label: 'Peacock Tail Plumes' },
  { id: 8, x: 344, y: 392, r: 26, kind: 'fauna_swap', label: 'Garden Peacock Crest' },
  { id: 9, x: 244, y: 492, r: 26, kind: 'water_invert', label: 'Lily Pond Koi Fish' },
  { id: 10, x: 468, y: 468, r: 26, kind: 'kiln_crack', label: 'Mosaic Border Finial' },
];

const ASTRAL_ANOMALIES = [
  { id: 0, x: 96, y: 112, r: 25, kind: 'motif_swap', label: 'Comet Tail Crest' },
  { id: 1, x: 214, y: 104, r: 25, kind: 'count_delta', label: 'North Star Cluster' },
  { id: 2, x: 392, y: 104, r: 25, kind: 'hearth_glow', label: 'Zenith Dome Oculus' },
  { id: 3, x: 508, y: 112, r: 25, kind: 'motif_swap', label: 'Lunar Phase Disc' },
  { id: 4, x: 96, y: 216, r: 25, kind: 'tile_crest', label: 'West Zodiac Seal' },
  { id: 5, x: 302, y: 224, r: 26, kind: 'pose_tilt', label: 'Armillary Tilt Axis' },
  { id: 6, x: 506, y: 216, r: 25, kind: 'tile_crest', label: 'East Zodiac Seal' },
  { id: 7, x: 176, y: 294, r: 25, kind: 'glaze_pigment', label: 'Inner Ecliptic Ring' },
  { id: 8, x: 426, y: 294, r: 25, kind: 'prop_omit', label: 'Brass Telescope Tube' },
  { id: 9, x: 98, y: 368, r: 25, kind: 'glaze_pigment', label: 'West Celestial Globe' },
  { id: 10, x: 302, y: 364, r: 25, kind: 'hearth_glow', label: 'Orrery Sun Core' },
  { id: 11, x: 506, y: 368, r: 25, kind: 'glaze_pigment', label: 'East Celestial Globe' },
  { id: 12, x: 178, y: 468, r: 25, kind: 'prop_omit', label: 'Scholar Scroll Stand' },
  { id: 13, x: 302, y: 492, r: 25, kind: 'water_invert', label: 'Compass Floor Inlay' },
  { id: 14, x: 432, y: 468, r: 25, kind: 'fauna_swap', label: 'Observatory Crest' },
];

// CHAMBER I — CITRUS COURTYARD FOUNTAIN (Sculpted Moorish Colonnade, Ashlar Stone & Luminous Cascade)
function paintChamberCourtyardMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  fillLinearGradientRect(ctx, 0, 0, w, 134, [
    [0, paletteShift === 1 ? '#0e2d3b' : '#123b4a'], [0.6, '#2b6e6c'], [1, '#e8be72'],
  ]);
  drawVolumetricShaft(ctx, 160, 32, 82, 260, 440, 172, 'rgba(255, 232, 166, 0.16)');
  for (const [sx, sy] of [[68, 56], [206, 48], [394, 58], [534, 50]]) drawFourPointStar(ctx, sx, sy, 3.6, '#ffe588');

  fillLinearGradientRect(ctx, 0, 126, w, 268, [[0, '#eddab9'], [0.6, '#c2a27a'], [1, '#7c6046']]);
  paintAshlarStonework(ctx, 0, 126, w, 268, 10, 10, 'rgba(42, 28, 22, 0.2)', 'rgba(255, 248, 228, 0.35)', 13);
  fillLinearGradientRect(ctx, 0, 322, w, 68, [[0, '#1e586a'], [1, '#103242']]);
  ctx.fillStyle = '#e8b343';
  ctx.fillRect(0, 320, w, 3);

  fillLinearGradientRect(ctx, 0, 82, w, 46, [[0, '#db6842'], [0.55, '#a83c24'], [1, '#681e14']]);
  for (let tx = 6; tx < w; tx += 22) {
    ctx.strokeStyle = 'rgba(255, 228, 184, 0.44)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(tx + 11, 122, 10, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }

  for (const ax of [112, 302, 488]) {
    const bay = ctx.createRadialGradient(ax, 278, 12, ax, 278, 96);
    bay.addColorStop(0, '#469c92');
    bay.addColorStop(0.52, '#1b4f58');
    bay.addColorStop(1, '#0c242e');
    drawSculptedRelief(ctx, () => {
      ctx.beginPath();
      ctx.arc(ax, 212, 62, Math.PI, 0);
      ctx.lineTo(ax + 62, 388);
      ctx.lineTo(ax - 62, 388);
      ctx.closePath();
    }, bay, '#e4ae42', 10);
  }

  if (!f.a0) paintRadialGlow(ctx, 112, 174, 38, 'rgba(255, 234, 128, 0.92)', 'rgba(255, 160, 42, 0)');
  drawSculptedRelief(ctx, () => { drawRoundedRectPath(ctx, 102, 162, 20, 24, 7); }, f.a0 ? '#2b3e48' : '#ffe070', '#f0c456', 8);
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(302, 184, 24, 0, Math.PI * 2); }, f.a1 ? '#20558c' : '#e0a236', '#fff2ce', 8);
  fillStrokeCircle(ctx, 302, 184, f.a1 ? 9 : 13, '#fff2ce');

  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(488, 164, 13, 8, -0.2, 0, Math.PI * 2); }, f.a2 ? '#c93838' : '#35a688', '#fff4ce', 6);
  fillStrokeCircle(ctx, 214, 256, 13, f.a6 ? '#c8423a' : '#24669c', '#ffd84d', 1.6);
  fillStrokeCircle(ctx, 388, 256, 13, f.a7 ? '#24669c' : '#e8b343', '#fff4cc', 1.6);

  fillLinearGradientRect(ctx, 0, 386, w, h - 386, [[0, '#846248'], [0.55, '#4c322a'], [1, '#221418']]);
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(302, 448, 114, 44, 0, 0, Math.PI * 2); }, '#e8d7b8', '#fff4dc', 10);
  ctx.fillStyle = f.a5 ? '#18323c' : '#2ea8ac';
  ctx.beginPath();
  ctx.ellipse(302, 442, 94, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  if (!f.a5) {
    paintRadialGlow(ctx, 302, 434, 48, 'rgba(164, 248, 244, 0.58)', 'rgba(164, 248, 244, 0)');
    ctx.strokeStyle = '#c4faf8';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(302, 206);
    ctx.lineTo(302, 436);
    ctx.stroke();
  }

  drawSculptedCitrusUrn(ctx, 134, 388, f.a3 ? '#d43d3b' : '#ffe04d', 17);
  if (!f.a4) drawSculptedCitrusUrn(ctx, 466, 388, '#e8762e', 43);
  else drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.rect(444, 386, 44, 24); }, '#d9c5a2', '#fff2d4', 6);
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawSculptedCitrusUrn(ctx, cx, cy, fruitCol, seed) {
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy);
    ctx.lineTo(cx + 24, cy);
    ctx.lineTo(cx + 16, cy + 34);
    ctx.lineTo(cx - 16, cy + 34);
    ctx.closePath();
  }, '#b84c2c', '#f0b868', 8);
  ctx.strokeStyle = '#5c3822';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy - 42);
  ctx.stroke();
  drawBotanicalCluster(ctx, cx, cy - 58, 42, 30, '#143e32', '#266d58', '#52b48c', seed);
  for (const [fx, fy] of [[-16, -64], [12, -68], [-4, -46], [20, -52], [-22, -48]]) {
    fillStrokeCircle(ctx, cx + fx, cy + fy, 5.8, fruitCol, 'rgba(255, 250, 224, 0.6)', 1);
  }
}

// CHAMBER II — TERRACED OLIVE PRESS (Warm Tuscan Sunset, Ashlar Millhouse, Cypress Hills & Arched Creek)
function paintChamberOliveMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  fillLinearGradientRect(ctx, 0, 0, w, 268, [
    [0, paletteShift === 1 ? '#1a284c' : '#223560'], [0.46, '#965036'], [0.82, '#e29246'], [1, '#f7cf7c'],
  ]);
  drawVolumetricShaft(ctx, 112, 98, 72, 240, 420, 180, 'rgba(255, 224, 134, 0.16)');
  paintRadialGlow(ctx, 112, 112, 74, 'rgba(255, 226, 130, 0.56)', 'rgba(255, 180, 72, 0)');
  fillStrokeCircle(ctx, 112, 112, 24, '#ffe178');
  if (f.a0) fillStrokeCircle(ctx, 122, 108, 20, '#223560');

  ctx.fillStyle = '#314f3e';
  ctx.beginPath();
  ctx.moveTo(0, 264);
  ctx.bezierCurveTo(160, 188, 340, 206, w, 252);
  ctx.lineTo(w, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#486d4f';
  ctx.beginPath();
  ctx.moveTo(0, 312);
  ctx.bezierCurveTo(180, 264, 420, 278, w, 314);
  ctx.lineTo(w, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();

  for (const [cx, cy] of [[38, 242], [68, 232], [96, 246], [534, 230], [564, 240]]) {
    drawSculptedRelief(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(cx, cy - 48);
      ctx.quadraticCurveTo(cx + 10, cy - 12, cx + 6, cy + 12);
      ctx.lineTo(cx - 6, cy + 12);
      ctx.quadraticCurveTo(cx - 10, cy - 12, cx, cy - 48);
    }, '#173a2c', 'rgba(128, 198, 152, 0.25)', 7);
  }

  // Ashlar Millhouse & Dovecote Tower
  const millG = ctx.createLinearGradient(154, 176, 382, 368);
  millG.addColorStop(0, '#f0dfc0');
  millG.addColorStop(0.65, '#caa980');
  millG.addColorStop(1, '#8c6f52');
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.rect(154, 176, 228, 192); }, millG, 'rgba(255, 246, 220, 0.42)', 12);
  paintAshlarStonework(ctx, 154, 176, 228, 192, 9, 8, 'rgba(42, 28, 22, 0.22)', null, 22);

  const roofG = ctx.createLinearGradient(142, 128, 394, 182);
  roofG.addColorStop(0, '#df6b44');
  roofG.addColorStop(1, '#7c2618');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(140, 182);
    ctx.lineTo(268, 124);
    ctx.lineTo(396, 182);
    ctx.closePath();
  }, roofG, 'rgba(255, 226, 184, 0.45)', 10);

  for (const wx of [174, 314]) {
    paintRadialGlow(ctx, wx + 13, 260, 26, 'rgba(255, 214, 114, 0.45)', 'rgba(255, 168, 42, 0)');
    ctx.fillStyle = '#f6bd4c';
    drawRoundedRectPath(ctx, wx, 242, 26, 36, 8);
    ctx.fill();
  }
  ctx.fillStyle = '#2c1718';
  ctx.beginPath();
  ctx.arc(244, 304, 24, Math.PI, 0);
  ctx.lineTo(268, 368);
  ctx.lineTo(220, 368);
  ctx.closePath();
  ctx.fill();

  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.rect(420, 134, 98, 234); }, '#dfc9a4', 'rgba(255, 246, 220, 0.38)', 10);
  paintAshlarStonework(ctx, 420, 134, 98, 234, 11, 4, 'rgba(42, 28, 22, 0.22)', null, 33);
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(412, 136);
    ctx.lineTo(469, 94);
    ctx.lineTo(526, 136);
    ctx.closePath();
  }, '#a83c26', 'rgba(255, 224, 184, 0.45)', 8);

  if (!f.a1) {
    for (const dx of [456, 486]) drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(dx, 136, 9, 5.5, 0, 0, Math.PI * 2); }, '#faf2e4', '#fff', 4);
  }
  if (!f.a2) paintRadialGlow(ctx, 244, 224, 32, 'rgba(255, 224, 120, 0.6)', 'rgba(255, 174, 52, 0)');
  drawSculptedRelief(ctx, () => { drawRoundedRectPath(ctx, 226, 204, 36, 42, 16); }, f.a2 ? '#233c59' : '#ffcf56', '#f0c456', 6);

  ctx.save();
  ctx.translate(402, 278);
  ctx.rotate(f.a3 ? 0.38 : 0);
  ctx.strokeStyle = '#68381c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, 0, 44, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44);
    ctx.stroke();
  }
  fillStrokeCircle(ctx, 0, 0, 12, f.a3 ? '#c43438' : '#e8b343', '#fff4cc', 1.4);
  ctx.restore();

  drawSculptedVase(ctx, 118, 354, 18, 34, f.a4 ? '#2d8a68' : '#20558c', '#f2c14e');
  drawSculptedVase(ctx, 74, 364, 14, 26, '#c85a32', '#f3e5c4');

  fillLinearGradientRect(ctx, 0, 408, w, h - 408, [[0, '#2a7280'], [0.6, '#184b5c'], [1, '#0e2c3a']]);
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(0, 412);
    ctx.quadraticCurveTo(300, 362, w, 412);
    ctx.lineTo(w, 466);
    ctx.quadraticCurveTo(300, 414, 0, 466);
    ctx.closePath();
  }, '#cbb490', 'rgba(255, 246, 220, 0.45)', 10);

  if (!f.a5) {
    paintRadialGlow(ctx, 312, 436, 28, 'rgba(255, 224, 118, 0.78)', 'rgba(255, 168, 42, 0)');
    drawSculptedRelief(ctx, () => { drawRoundedRectPath(ctx, 302, 424, 20, 26, 6); }, '#ffe074', '#fff5cc', 6);
  }
  for (const jx of (f.a6 ? [496] : [468, 496, 524])) drawSculptedVase(ctx, jx, 414, 10, 18, '#cf6338', '#ffe078');
  ctx.fillStyle = f.a7 ? 'rgba(20, 42, 68, 0.55)' : 'rgba(255, 214, 108, 0.52)';
  ctx.fillRect(162, 476, 68, 12);
  drawMajolicaWaveFrieze(ctx, w, h);
}

// CHAMBER IV — PEACOCK CLOISTER SUNDIAL (Byzantine Plum-Indigo Arches, Sculpted Marble Sundial & Peacock)
function paintChamberCloisterMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  fillLinearGradientRect(ctx, 0, 0, w, 178, [
    [0, paletteShift === 1 ? '#171338' : '#221646'], [0.58, '#4a386e'], [1, '#cc906a'],
  ]);
  drawVolumetricShaft(ctx, 302, 42, 74, 218, 460, 178, 'rgba(255, 226, 152, 0.16)');
  for (const [sx, sy] of [[52, 54], [204, 48], [404, 56], [556, 50]]) drawFourPointStar(ctx, sx, sy, 3.4, '#ffdca0');

  fillLinearGradientRect(ctx, 0, 134, w, 254, [[0, '#e2cca8'], [0.6, '#b09172'], [1, '#6a5248']]);
  paintAshlarStonework(ctx, 0, 134, w, 254, 10, 9, 'rgba(38, 24, 28, 0.22)', 'rgba(255, 244, 220, 0.32)', 44);

  for (const ax of [114, 302, 488]) {
    const ag = ctx.createRadialGradient(ax, 276, 12, ax, 276, 88);
    ag.addColorStop(0, '#5a7894');
    ag.addColorStop(0.58, '#233252');
    ag.addColorStop(1, '#101628');
    drawSculptedRelief(ctx, () => {
      ctx.beginPath();
      ctx.arc(ax, 206, 62, Math.PI, 0);
      ctx.lineTo(ax + 62, 386);
      ctx.lineTo(ax - 62, 386);
      ctx.closePath();
    }, ag, '#d9a441', 10);

    drawSculptedRelief(ctx, () => {
      ctx.beginPath();
      ctx.arc(ax, 122, 34, Math.PI, 0);
      ctx.lineTo(ax + 34, 156);
      ctx.lineTo(ax - 34, 156);
      ctx.closePath();
    }, '#182b4c', '#e5b242', 6);
  }

  fillStrokeCircle(ctx, 114, 122, 16, f.a0 ? '#36a88c' : '#ffd84d', '#fff4cc', 1.4);
  if (!f.a1) paintRadialGlow(ctx, 302, 112, 34, 'rgba(255, 224, 120, 0.78)', 'rgba(255, 170, 42, 0)');
  fillStrokeCircle(ctx, 302, 112, 15, f.a1 ? '#29334d' : '#ffdc6b', '#fff4cc', 1.4);
  drawBotanicalCluster(ctx, 488, 124, 34, 18, '#46226e', f.a2 ? '#c93842' : '#8e5ad4', f.a2 ? '#f07474' : '#c698f8', 61);
  fillStrokeCircle(ctx, 118, 246, 18, f.a3 ? '#c94538' : '#247882', '#ffd84d', 1.6);

  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.rect(242, 272, 28, 112); }, '#efe2c6', '#fff5dc', 8);
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.rect(228, 264, 56, 10); }, '#e5b242', '#fff4cc', 6);
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(256, 264);
    ctx.lineTo(f.a4 ? 232 : 282, 232);
    ctx.lineTo(256, 246);
    ctx.closePath();
  }, '#d98f29', '#fff4cc', 5);

  if (!f.a5) drawSculptedVase(ctx, 422, 262, 16, 32, '#287a78', '#ffd84d');
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(528, 184);
  ctx.lineTo(528, 286);
  ctx.stroke();
  fillStrokeCircle(ctx, 528, 290, 12, '#ffd84d', '#fff4cc', 1.4);
  if (!f.a6) fillStrokeCircle(ctx, 528, 262, 8, '#ffd84d', '#fff4cc', 1.2);

  fillLinearGradientRect(ctx, 0, 384, w, h - 384, [[0, '#5a4146'], [0.6, '#34222c'], [1, '#18101a']]);
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(276, 492, 146, 46, 0, 0, Math.PI * 2); }, '#1b5f70', '#e2c99e', 10);

  // Sculpted Fanned-Tail Majolica Peacock
  const px = 216;
  const py = 398;
  for (let i = 0; i < 9; i++) {
    const ang = -Math.PI + 0.3 + (i * (Math.PI - 0.6)) / 8;
    const fx = px - 36 + Math.cos(ang) * 62;
    const fy = py - 8 + Math.sin(ang) * 56;
    ctx.strokeStyle = f.a7 ? '#c84848' : '#2aa68d';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(px - 24, py - 4);
    ctx.lineTo(fx, fy);
    ctx.stroke();
    fillStrokeCircle(ctx, fx, fy, 7.5, f.a7 ? '#ffdf6b' : '#21549c');
    fillStrokeCircle(ctx, fx, fy, 3.2, '#ffe270');
  }
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(px + 20, py + 2, 24, 14, -0.1, 0, Math.PI * 2); }, '#1e589c', '#82c8f0', 7);
  ctx.strokeStyle = '#1e589c';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(px + 38, py - 4);
  ctx.quadraticCurveTo(px + 54, py - 24, px + 46, py - 38);
  ctx.stroke();
  fillStrokeCircle(ctx, px + 46, py - 38, 8, '#1e589c');
  fillStrokeCircle(ctx, 344, 392, 13, f.a8 ? '#d64545' : '#ffd84d', '#fff4cc', 1.4);

  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(244, 492, 18, 8, 0, 0, Math.PI * 2); }, f.a9 ? '#70c4f0' : '#ff8f33', '#fff4cc', 5);
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(468, 444);
    ctx.lineTo(486, 482);
    ctx.lineTo(450, 482);
    ctx.closePath();
  }, f.a10 ? '#4d2b2b' : '#e6a83c', '#fff4cc', 6);
  drawMajolicaWaveFrieze(ctx, w, h);
}

// CHAMBER VI — ASTRAL ASTROLABE DOME (Imperial Ultramarine Vault, Glowing Armillary Rings & Celestial Globes)
function paintChamberAstralMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  const vault = ctx.createRadialGradient(301, 240, 24, 301, 240, 360);
  vault.addColorStop(0, paletteShift === 1 ? '#293e8c' : '#244b94');
  vault.addColorStop(0.6, '#14265a');
  vault.addColorStop(1, '#09102a');
  ctx.fillStyle = vault;
  ctx.fillRect(0, 0, w, h);

  drawVolumetricShaft(ctx, 301, 48, 92, 301, 430, 240, 'rgba(255, 224, 132, 0.14)');
  ctx.strokeStyle = 'rgba(232, 182, 72, 0.42)';
  ctx.lineWidth = 2;
  for (const rx of [90, 180, 270]) {
    ctx.beginPath();
    ctx.ellipse(301, 410, rx, 340, 0, Math.PI, 0);
    ctx.stroke();
  }
  for (const [sx, sy] of [[54, 152], [148, 146], [462, 152], [546, 166], [301, 66]]) {
    drawFourPointStar(ctx, sx, sy, 3.6, '#ffe588');
  }

  fillStrokeCircle(ctx, 96, 112, 12, f.a0 ? '#68d4cf' : '#ffe16b');
  if (!f.a0) {
    ctx.strokeStyle = 'rgba(255, 224, 118, 0.72)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(96, 112);
    ctx.lineTo(54, 136);
    ctx.stroke();
  }
  for (const [sx, sy] of (f.a1 ? [[204, 98], [224, 108]] : [[198, 94], [214, 102], [230, 92], [216, 118]])) {
    drawFourPointStar(ctx, sx, sy, 6.2, '#ffd84d');
  }
  fillStrokeCircle(ctx, 392, 104, 16, f.a2 ? '#1f4978' : '#ffd966', '#e8b343', 2);
  fillStrokeCircle(ctx, 508, 112, 16, '#f5ebd2');
  if (f.a3) fillStrokeCircle(ctx, 516, 108, 14, '#14265a');

  fillStrokeCircle(ctx, 96, 216, 20, f.a4 ? '#b83c42' : '#267880', '#ffd84d', 2);
  fillStrokeCircle(ctx, 506, 216, 20, f.a6 ? '#267880' : '#b83c42', '#ffd84d', 2);

  ctx.save();
  ctx.translate(302, 266);
  paintRadialGlow(ctx, 0, 0, 134, 'rgba(255, 212, 92, 0.28)', 'rgba(255, 212, 92, 0)');
  ctx.strokeStyle = '#e8b343';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(0, 0, 118, 0, Math.PI * 2);
  ctx.stroke();

  ctx.save();
  ctx.rotate(f.a5 ? -0.42 : 0.42);
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(0, 0, 110, 44, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = f.a7 ? '#cc4144' : '#38b5a6';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(0, 0, 128, 30, 0.18, 0, Math.PI * 2);
  ctx.stroke();

  const sunC = ctx.createRadialGradient(0, 0, 4, 0, 0, 28);
  sunC.addColorStop(0, f.a10 ? '#5b72a8' : '#fff8c8');
  sunC.addColorStop(1, f.a10 ? '#18244a' : '#e68c22');
  fillStrokeCircle(ctx, 0, 0, 26, sunC, '#ffd84d', 1.8);
  ctx.restore();

  if (!f.a8) {
    ctx.strokeStyle = '#e8b343';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(404, 314);
    ctx.lineTo(458, 272);
    ctx.stroke();
  }

  fillLinearGradientRect(ctx, 0, 416, w, h - 416, [[0, '#2a2a48'], [1, '#121226']]);
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(0, 416);
  ctx.lineTo(w, 416);
  ctx.stroke();

  drawCelestialGlobePedestal(ctx, 98, 378, f.a9 ? '#c85038' : '#2a8c8c');
  drawCelestialGlobePedestal(ctx, 506, 378, f.a11 ? '#2a8c8c' : '#d9982e');
  if (!f.a12) drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.rect(160, 456, 36, 22); }, '#f3e5c4', '#ffd84d', 6);
  fillStrokeCircle(ctx, 302, 492, 24, f.a13 ? '#265c9c' : '#ffd84d', '#f5ebd2', 2);

  if (!f.a14) {
    drawSculptedVase(ctx, 432, 472, 13, 22, '#2a8c8c', '#ffd84d');
  } else {
    drawSculptedRelief(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(420, 454);
      ctx.lineTo(444, 454);
      ctx.lineTo(420, 484);
      ctx.lineTo(444, 484);
      ctx.closePath();
    }, '#ffd84d', '#fff5cc', 6);
  }
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawCelestialGlobePedestal(ctx, cx, cy, col) {
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.rect(cx - 14, cy + 16, 28, 32); }, '#dfd0b4', '#fff5dc', 6);
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(cx, cy - 6, 20, 0, Math.PI * 2); }, col, '#ffd84d', 8);
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy - 6, 23, -0.5, Math.PI + 0.5);
  ctx.stroke();
}
