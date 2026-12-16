// Bespoke Majolica Ceramic Mural Painters for Chambers I (Citrus Courtyard), II (Olive Press),
// IV (Peacock Cloister Sundial), and VI (Astral Astrolabe Dome) — museum-grade Mediterranean architectural depth.

const COURTYARD_ANOMALIES = [
  { id: 0, x: 112, y: 128, r: 28, kind: 'hearth_glow', label: 'Hanging Arch Lantern' },
  { id: 1, x: 302, y: 174, r: 30, kind: 'motif_swap', label: 'Carved Lion Medallion' },
  { id: 2, x: 488, y: 152, r: 28, kind: 'fauna_swap', label: 'Courtyard Songbird' },
  { id: 3, x: 148, y: 356, r: 28, kind: 'glaze_pigment', label: 'Citrus Tree Fruit' },
  { id: 4, x: 458, y: 368, r: 28, kind: 'prop_omit', label: 'Potted Pomegranate Urn' },
  { id: 5, x: 302, y: 452, r: 28, kind: 'water_invert', label: 'Octagonal Basin Ripples' },
  { id: 6, x: 224, y: 248, r: 26, kind: 'tile_crest', label: 'Colonnade Pillar Crest' },
  { id: 7, x: 382, y: 248, r: 26, kind: 'count_delta', label: 'Arch Keystone Band' },
];

const OLIVE_ANOMALIES = [
  { id: 0, x: 112, y: 98, r: 28, kind: 'motif_swap', label: 'Hilltop Crescent Sun' },
  { id: 1, x: 474, y: 126, r: 28, kind: 'fauna_swap', label: 'Dovecote Pigeons' },
  { id: 2, x: 244, y: 218, r: 28, kind: 'hearth_glow', label: 'Millhouse Loft Window' },
  { id: 3, x: 406, y: 274, r: 28, kind: 'pose_tilt', label: 'Olive Press Wheel Spokes' },
  { id: 4, x: 118, y: 354, r: 28, kind: 'glaze_pigment', label: 'Oil Amphora Glaze' },
  { id: 5, x: 312, y: 446, r: 28, kind: 'prop_omit', label: 'Stone Creek Lantern' },
  { id: 6, x: 496, y: 414, r: 28, kind: 'count_delta', label: 'Hanging Olive Garlands' },
  { id: 7, x: 196, y: 478, r: 26, kind: 'water_invert', label: 'Creek Bridge Reflection' },
];

const CLOISTER_ANOMALIES = [
  { id: 0, x: 114, y: 108, r: 26, kind: 'motif_swap', label: 'West Trefoil Window' },
  { id: 1, x: 302, y: 94, r: 26, kind: 'hearth_glow', label: 'Cloister Bell Lantern' },
  { id: 2, x: 488, y: 108, r: 26, kind: 'glaze_pigment', label: 'East Wisteria Trellis' },
  { id: 3, x: 118, y: 242, r: 26, kind: 'tile_crest', label: 'Arcade Spandrel Rosette' },
  { id: 4, x: 256, y: 254, r: 26, kind: 'pose_tilt', label: 'Marble Sundial Gnomon' },
  { id: 5, x: 422, y: 258, r: 26, kind: 'prop_omit', label: 'Fluted Cloister Urn' },
  { id: 6, x: 528, y: 288, r: 26, kind: 'count_delta', label: 'Hanging Brass Censer' },
  { id: 7, x: 164, y: 382, r: 28, kind: 'glaze_pigment', label: 'Peacock Tail Plumes' },
  { id: 8, x: 344, y: 392, r: 26, kind: 'fauna_swap', label: 'Garden Peacock Crest' },
  { id: 9, x: 244, y: 492, r: 26, kind: 'water_invert', label: 'Lily Pond Koi Fish' },
  { id: 10, x: 468, y: 468, r: 26, kind: 'kiln_crack', label: 'Mosaic Border Finial' },
];

const ASTRAL_ANOMALIES = [
  { id: 0, x: 96, y: 96, r: 25, kind: 'motif_swap', label: 'Comet Tail Crest' },
  { id: 1, x: 214, y: 84, r: 25, kind: 'count_delta', label: 'North Star Cluster' },
  { id: 2, x: 392, y: 84, r: 25, kind: 'hearth_glow', label: 'Zenith Dome Oculus' },
  { id: 3, x: 508, y: 98, r: 25, kind: 'motif_swap', label: 'Lunar Phase Disc' },
  { id: 4, x: 96, y: 214, r: 25, kind: 'tile_crest', label: 'West Zodiac Seal' },
  { id: 5, x: 302, y: 224, r: 26, kind: 'pose_tilt', label: 'Armillary Tilt Axis' },
  { id: 6, x: 506, y: 214, r: 25, kind: 'tile_crest', label: 'East Zodiac Seal' },
  { id: 7, x: 176, y: 294, r: 25, kind: 'glaze_pigment', label: 'Inner Ecliptic Ring' },
  { id: 8, x: 426, y: 294, r: 25, kind: 'prop_omit', label: 'Brass Telescope Tube' },
  { id: 9, x: 98, y: 368, r: 25, kind: 'glaze_pigment', label: 'West Celestial Globe' },
  { id: 10, x: 302, y: 364, r: 25, kind: 'hearth_glow', label: 'Orrery Sun Core' },
  { id: 11, x: 506, y: 368, r: 25, kind: 'glaze_pigment', label: 'East Celestial Globe' },
  { id: 12, x: 178, y: 468, r: 25, kind: 'prop_omit', label: 'Scholar Scroll Stand' },
  { id: 13, x: 302, y: 492, r: 25, kind: 'water_invert', label: 'Compass Floor Inlay' },
  { id: 14, x: 432, y: 468, r: 25, kind: 'fauna_swap', label: 'Observatory Owl' },
];

// CHAMBER I — CITRUS COURTYARD FOUNTAIN (Deep Emerald Dusk, Illuminated Moorish Arches, Mosaic Floor)
function paintChamberCourtyardMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  const ink = '#151c20';

  fillLinearGradientRect(ctx, 0, 0, w, 130, [
    [0, paletteShift === 1 ? '#123b4a' : '#164c5a'], [0.65, '#3b8c80'], [1, '#e8c47a'],
  ]);
  for (const [sx, sy] of [[68, 42], [206, 36], [394, 46], [534, 38]]) drawFourPointStar(ctx, sx, sy, 3.6, '#ffe588');

  // Rich stone-washed Moorish courtyard colonnade with tile dado & vaulted shadow
  fillLinearGradientRect(ctx, 0, 126, w, 268, [[0, '#ebdab9'], [0.6, '#c4a67d'], [1, '#84684c']]);
  ctx.fillStyle = '#1d5668';
  ctx.fillRect(0, 316, w, 72);
  ctx.strokeStyle = '#e4ad42';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 316);
  ctx.lineTo(w, 316);
  ctx.stroke();

  // Barrel-tiled terracotta colonnade eave roof
  fillLinearGradientRect(ctx, 0, 80, w, 48, [[0, '#d96642'], [0.6, '#a83c24'], [1, '#682014']]);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(0, 80, w, 48);
  for (let tx = 8; tx < w; tx += 22) {
    ctx.strokeStyle = 'rgba(255, 224, 176, 0.44)';
    ctx.beginPath();
    ctx.arc(tx + 11, 122, 10, 0.15, Math.PI - 0.15);
    ctx.stroke();
  }

  // Three deeply illuminated Moorish horseshoe garden bays with warm glowing interior depth
  for (const ax of [112, 302, 488]) {
    const bay = ctx.createRadialGradient(ax, 278, 12, ax, 278, 92);
    bay.addColorStop(0, '#3a847e');
    bay.addColorStop(0.55, '#194952');
    bay.addColorStop(1, '#0d2630');
    ctx.fillStyle = bay;
    ctx.beginPath();
    ctx.arc(ax, 212, 62, Math.PI, 0);
    ctx.lineTo(ax + 62, 388);
    ctx.lineTo(ax - 62, 388);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#dfa33e';
    ctx.lineWidth = 2.6;
    ctx.stroke();
    // Carved pillar pilasters
    fillLinearGradientRect(ctx, ax - 70, 212, 14, 176, [[0, '#f3e5c8'], [1, '#9c8364']], true);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(ax - 70, 212, 14, 176);
  }

  // ANOMALY #0 (112, 128): Glowing Hanging Arch Lantern vs Extinguished
  ctx.strokeStyle = '#2d201c';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(112, 128);
  ctx.lineTo(112, 162);
  ctx.stroke();
  if (!f.a0) paintRadialGlow(ctx, 112, 174, 34, 'rgba(255, 234, 128, 0.92)', 'rgba(255, 160, 42, 0)');
  ctx.fillStyle = f.a0 ? '#354852' : '#ffdf70';
  drawRoundedRectPath(ctx, 102, 162, 20, 24, 7);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.stroke();

  // ANOMALY #1 (302, 174): Carved Golden Lion-Spout Medallion vs Cobalt Sun Emblem
  fillStrokeCircle(ctx, 302, 184, 24, f.a1 ? '#20558c' : '#e0a236', ink, 1.6);
  fillStrokeCircle(ctx, 302, 184, f.a1 ? 9 : 13, '#fff2ce');

  // ANOMALY #2 (488, 152): Perched Emerald Songbird vs Crimson Cardinal
  ctx.fillStyle = f.a2 ? '#c93838' : '#35a688';
  ctx.beginPath();
  ctx.ellipse(488, 156, 13, 8, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  fillStrokeCircle(ctx, 478, 148, 5.5, f.a2 ? '#c93838' : '#35a688', ink, 1.3);

  // ANOMALY #6 & #7: Pillar Ceramic Crests
  fillStrokeCircle(ctx, 212, 248, 13, f.a6 ? '#c8423a' : '#24669c', '#ffd84d', 1.6);
  ctx.fillStyle = f.a7 ? '#24669c' : '#e8b343';
  ctx.fillRect(370, 238, 22, 22);
  ctx.strokeStyle = ink;
  ctx.strokeRect(370, 238, 22, 22);

  // Checkered Majolica Courtyard Floor (y: 386..582)
  fillLinearGradientRect(ctx, 0, 386, w, h - 386, [[0, '#8f6b4e'], [0.55, '#593d32'], [1, '#2b1b1c']]);
  ctx.strokeStyle = 'rgba(246, 224, 184, 0.2)';
  ctx.lineWidth = 1.2;
  for (let row = 0; row < 5; row++) {
    const fy = 408 + row * 34;
    ctx.beginPath();
    ctx.moveTo(0, fy);
    ctx.lineTo(w, fy);
    ctx.stroke();
  }

  // Central Octagonal Turquoise Fountain Basin (ANOMALY #5: Cascade vs Still Pool)
  ctx.fillStyle = '#e8d7b8';
  ctx.beginPath();
  ctx.ellipse(302, 448, 114, 44, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;
  ctx.stroke();
  ctx.fillStyle = f.a5 ? '#18323c' : '#2ea8ac';
  ctx.beginPath();
  ctx.ellipse(302, 442, 94, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (!f.a5) {
    paintRadialGlow(ctx, 302, 434, 46, 'rgba(164, 248, 244, 0.55)', 'rgba(164, 248, 244, 0)');
    ctx.strokeStyle = '#c4faf8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(302, 206);
    ctx.lineTo(302, 436);
    ctx.stroke();
  }

  drawPottedCitrusTree(ctx, 134, 384, f.a3 ? '#d43d3b' : '#ffe04d', ink);
  if (!f.a4) {
    drawPottedCitrusTree(ctx, 466, 384, '#e8762e', ink);
  } else {
    ctx.fillStyle = '#d9c5a2';
    ctx.fillRect(444, 386, 44, 24);
    ctx.strokeRect(444, 386, 44, 24);
  }
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawPottedCitrusTree(ctx, cx, cy, fruitCol, ink) {
  ctx.save();
  ctx.fillStyle = '#be5332';
  ctx.beginPath();
  ctx.moveTo(cx - 24, cy);
  ctx.lineTo(cx + 24, cy);
  ctx.lineTo(cx + 16, cy + 36);
  ctx.lineTo(cx - 16, cy + 36);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.strokeStyle = '#5c3822';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.lineTo(cx, cy - 42);
  ctx.stroke();
  const fol = ctx.createRadialGradient(cx - 12, cy - 68, 6, cx, cy - 58, 44);
  fol.addColorStop(0, '#4ca882');
  fol.addColorStop(1, '#184b3c');
  ctx.fillStyle = fol;
  ctx.beginPath();
  ctx.arc(cx, cy - 60, 38, 0, Math.PI * 2);
  ctx.arc(cx - 22, cy - 48, 22, 0, Math.PI * 2);
  ctx.arc(cx + 22, cy - 48, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.stroke();
  for (const [fx, fy] of [[-16, -64], [12, -70], [-4, -46], [20, -50], [-22, -46]]) {
    fillStrokeCircle(ctx, cx + fx, cy + fy, 6.2, fruitCol, ink, 1.1);
  }
  ctx.restore();
}

// CHAMBER II — TERRACED OLIVE PRESS (Tuscan Sunset Amber, Ashlar Millhouse, Cypresses & Illuminated Bridge)
function paintChamberOliveMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  const ink = '#1a1514';

  fillLinearGradientRect(ctx, 0, 0, w, 268, [
    [0, paletteShift === 1 ? '#1e2f56' : '#263c68'], [0.46, '#9c563a'], [0.82, '#e29648'], [1, '#f7d17e'],
  ]);
  paintRadialGlow(ctx, 112, 98, 72, 'rgba(255, 226, 130, 0.52)', 'rgba(255, 180, 72, 0)');
  fillStrokeCircle(ctx, 112, 98, 24, '#ffe178');
  if (f.a0) fillStrokeCircle(ctx, 122, 94, 20, '#263c68');

  // Layered rolling olive hills with terraced rows
  ctx.fillStyle = '#365442';
  ctx.beginPath();
  ctx.moveTo(0, 264);
  ctx.bezierCurveTo(160, 188, 340, 206, w, 252);
  ctx.lineTo(w, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#4e7454';
  ctx.beginPath();
  ctx.moveTo(0, 312);
  ctx.bezierCurveTo(180, 264, 420, 278, w, 314);
  ctx.lineTo(w, 420);
  ctx.lineTo(0, 420);
  ctx.closePath();
  ctx.fill();

  for (const [cx, cy] of [[38, 242], [68, 232], [96, 246], [534, 230], [564, 240]]) {
    ctx.fillStyle = '#183a2d';
    ctx.beginPath();
    ctx.moveTo(cx, cy - 48);
    ctx.quadraticCurveTo(cx + 10, cy - 12, cx + 6, cy + 12);
    ctx.lineTo(cx - 6, cy + 12);
    ctx.quadraticCurveTo(cx - 10, cy - 12, cx, cy - 48);
    ctx.fill();
  }

  // Stone Tuscan Millhouse with Ashlar Masonry, Arched Door & Glowing Lanterns
  fillLinearGradientRect(ctx, 154, 176, 228, 192, [[0, '#ead8b6'], [0.65, '#c8ac82'], [1, '#947858']]);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.6;
  ctx.strokeRect(154, 176, 228, 192);
  ctx.fillStyle = '#1f4f85';
  ctx.fillRect(155, 180, 226, 7);

  // Scalloped terracotta roof
  const rm = ctx.createLinearGradient(142, 128, 394, 182);
  rm.addColorStop(0, '#dc6844');
  rm.addColorStop(1, '#842b1c');
  ctx.fillStyle = rm;
  ctx.beginPath();
  ctx.moveTo(140, 182);
  ctx.lineTo(268, 124);
  ctx.lineTo(396, 182);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm millhouse doorway arch + twin shuttered windows
  ctx.fillStyle = '#331c1a';
  ctx.beginPath();
  ctx.arc(244, 302, 24, Math.PI, 0);
  ctx.lineTo(268, 368);
  ctx.lineTo(220, 368);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  for (const wx of [174, 314]) {
    ctx.fillStyle = '#f6bd4c';
    drawRoundedRectPath(ctx, wx, 242, 26, 36, 8);
    ctx.fill();
    ctx.stroke();
  }

  // Tall stone Dovecote Tower
  fillLinearGradientRect(ctx, 420, 134, 98, 234, [[0, '#e3cfa9'], [1, '#967c5e']]);
  ctx.strokeRect(420, 134, 98, 234);
  ctx.fillStyle = '#a83c26';
  ctx.beginPath();
  ctx.moveTo(412, 136);
  ctx.lineTo(469, 94);
  ctx.lineTo(526, 136);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  for (const dy of [166, 196]) {
    for (const dx of [444, 469, 494]) fillStrokeCircle(ctx, dx, dy, 5, '#2b1b1c');
  }

  // ANOMALY #1 (474, 126): Perched Doves
  if (!f.a1) {
    for (const dx of [456, 486]) {
      ctx.fillStyle = '#f8f2e4';
      ctx.beginPath();
      ctx.ellipse(dx, 128, 9, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // ANOMALY #2 (244, 218): Millhouse Loft Window Glowing Amber vs Dark Cobalt
  if (!f.a2) paintRadialGlow(ctx, 244, 218, 32, 'rgba(255, 224, 120, 0.55)', 'rgba(255, 174, 52, 0)');
  ctx.fillStyle = f.a2 ? '#233c59' : '#ffcb52';
  drawRoundedRectPath(ctx, 226, 200, 36, 42, 16);
  ctx.fill();
  ctx.stroke();

  // ANOMALY #3 (406, 274): Olive Press Wheel Spokes
  ctx.save();
  ctx.translate(402, 276);
  ctx.rotate(f.a3 ? 0.38 : 0);
  ctx.strokeStyle = '#5e321a';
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
  fillStrokeCircle(ctx, 0, 0, 12, f.a3 ? '#c43438' : '#e8b343', ink, 1.5);
  ctx.restore();

  drawCeramicAmphora(ctx, 118, 352, 18, 36, f.a4 ? '#2d8a68' : '#20558c', '#f2c14e', ink);
  drawCeramicAmphora(ctx, 74, 362, 14, 28, '#c85a32', '#f3e5c4', ink);

  // Shimmering Turquoise Creek & Stone Arch Bridge
  fillLinearGradientRect(ctx, 0, 408, w, h - 408, [[0, '#2a7280'], [0.6, '#184b5c'], [1, '#0e2c3a']]);
  ctx.fillStyle = '#c8b28e';
  ctx.beginPath();
  ctx.moveTo(0, 412);
  ctx.quadraticCurveTo(300, 362, w, 412);
  ctx.lineTo(w, 466);
  ctx.quadraticCurveTo(300, 414, 0, 466);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (!f.a5) {
    paintRadialGlow(ctx, 312, 436, 26, 'rgba(255, 224, 118, 0.72)', 'rgba(255, 168, 42, 0)');
    ctx.fillStyle = '#ffe074';
    ctx.fillRect(302, 424, 20, 26);
    ctx.strokeRect(302, 424, 20, 26);
  }
  for (const jx of (f.a6 ? [496] : [468, 496, 524])) {
    drawCeramicAmphora(ctx, jx, 412, 10, 18, '#cf6338', '#ffe078', ink);
  }
  ctx.fillStyle = f.a7 ? 'rgba(20, 42, 68, 0.55)' : 'rgba(255, 214, 108, 0.52)';
  ctx.fillRect(162, 470, 68, 12);
  drawMajolicaWaveFrieze(ctx, w, h);
}

// CHAMBER IV — PEACOCK CLOISTER SUNDIAL (Deep Byzantine Indigo-Plum Arches, Warm Cloister Glow & Peacock)
function paintChamberCloisterMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  const ink = '#141222';

  fillLinearGradientRect(ctx, 0, 0, w, 175, [
    [0, paletteShift === 1 ? '#18143c' : '#221848'], [0.6, '#483b6e'], [1, '#c9936c'],
  ]);
  for (const [sx, sy] of [[52, 40], [204, 34], [404, 42], [556, 36]]) drawFourPointStar(ctx, sx, sy, 3.4, '#ffdca0');

  // Byzantine stone cloister arcade wall with recessed glowing arches
  fillLinearGradientRect(ctx, 0, 134, w, 254, [[0, '#dec8a4'], [0.6, '#b09374'], [1, '#6f584c']]);
  for (const ax of [114, 302, 488]) {
    const ag = ctx.createRadialGradient(ax, 276, 12, ax, 276, 86);
    ag.addColorStop(0, '#4f6e86');
    ag.addColorStop(0.6, '#233252');
    ag.addColorStop(1, '#12182c');
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.arc(ax, 206, 62, Math.PI, 0);
    ctx.lineTo(ax + 62, 386);
    ctx.lineTo(ax - 62, 386);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#d9a441';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Trefoil upper window
    ctx.fillStyle = '#182b4c';
    ctx.beginPath();
    ctx.arc(ax, 114, 34, Math.PI, 0);
    ctx.lineTo(ax + 34, 152);
    ctx.lineTo(ax - 34, 152);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  fillStrokeCircle(ctx, 114, 112, 16, f.a0 ? '#36a88c' : '#ffd84d', ink, 1.3);
  if (!f.a1) paintRadialGlow(ctx, 302, 104, 34, 'rgba(255, 224, 120, 0.72)', 'rgba(255, 170, 42, 0)');
  fillStrokeCircle(ctx, 302, 104, 15, f.a1 ? '#29334d' : '#ffdc6b', ink, 1.3);
  ctx.fillStyle = f.a2 ? '#c93842' : '#9462d4';
  for (let i = 0; i < 6; i++) fillStrokeCircle(ctx, 466 + i * 9, 104 + (i % 2) * 14, 9, f.a2 ? '#c93842' : '#9462d4');
  fillStrokeCircle(ctx, 118, 242, 18, f.a3 ? '#c94538' : '#247882', '#ffd84d', 1.6);

  // Fluted Marble Sundial Pedestal (ANOMALY #4)
  fillLinearGradientRect(ctx, 242, 272, 28, 112, [[0, '#f3e5c8'], [1, '#9c8668']], true);
  ctx.strokeStyle = ink;
  ctx.strokeRect(242, 272, 28, 112);
  ctx.fillStyle = '#e5b242';
  ctx.fillRect(228, 264, 56, 10);
  ctx.strokeRect(228, 264, 56, 10);
  ctx.fillStyle = '#d98f29';
  ctx.beginPath();
  ctx.moveTo(256, 264);
  ctx.lineTo(f.a4 ? 232 : 282, 232);
  ctx.lineTo(256, 246);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (!f.a5) drawCeramicAmphora(ctx, 422, 262, 16, 32, '#287a78', '#ffd84d', ink);

  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(528, 184);
  ctx.lineTo(528, 286);
  ctx.stroke();
  fillStrokeCircle(ctx, 528, 290, 12, '#ffd84d', ink, 1.3);
  if (!f.a6) fillStrokeCircle(ctx, 528, 262, 8, '#ffd84d', ink, 1.3);

  // Cloister Mosaic Courtyard Floor & Glowing Koi Lily Pond
  fillLinearGradientRect(ctx, 0, 384, w, h - 384, [[0, '#5a4344'], [0.6, '#382730'], [1, '#1d141c']]);
  ctx.fillStyle = '#1b5f70';
  ctx.beginPath();
  ctx.ellipse(276, 492, 146, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e2c99e';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Fanned-Tail Majolica Peacock (ANOMALY #7 tail eye glaze, ANOMALY #8 crest)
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
  ctx.fillStyle = '#1e589c';
  ctx.beginPath();
  ctx.ellipse(px + 20, py + 2, 24, 14, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = ink;
  ctx.stroke();
  ctx.strokeStyle = '#1e589c';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(px + 38, py - 4);
  ctx.quadraticCurveTo(px + 54, py - 24, px + 46, py - 38);
  ctx.stroke();
  fillStrokeCircle(ctx, px + 46, py - 38, 8, '#1e589c');
  fillStrokeCircle(ctx, 344, 392, 13, f.a8 ? '#d64545' : '#ffd84d', ink, 1.3);

  ctx.fillStyle = f.a9 ? '#70c4f0' : '#ff8f33';
  ctx.beginPath();
  ctx.ellipse(244, 492, 18, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = f.a10 ? '#4d2b2b' : '#e6a83c';
  ctx.beginPath();
  ctx.moveTo(468, 444);
  ctx.lineTo(486, 482);
  ctx.lineTo(450, 482);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  drawMajolicaWaveFrieze(ctx, w, h);
}

// CHAMBER VI — ASTRAL ASTROLABE DOME (Imperial Ultramarine, Glowing Gold Armillary Rings, 15 Anomalies)
function paintChamberAstralMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  const ink = '#0f1224';

  const vault = ctx.createRadialGradient(301, 240, 24, 301, 240, 360);
  vault.addColorStop(0, paletteShift === 1 ? '#293e8c' : '#244b94');
  vault.addColorStop(0.6, '#14265a');
  vault.addColorStop(1, '#0b1230');
  ctx.fillStyle = vault;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(232, 182, 72, 0.42)';
  ctx.lineWidth = 2;
  for (const rx of [90, 180, 270]) {
    ctx.beginPath();
    ctx.ellipse(301, 410, rx, 340, 0, Math.PI, 0);
    ctx.stroke();
  }
  for (const [sx, sy] of [[54, 152], [148, 146], [462, 152], [546, 166], [301, 56]]) {
    drawFourPointStar(ctx, sx, sy, 3.6, '#ffe588');
  }

  fillStrokeCircle(ctx, 96, 96, 12, f.a0 ? '#68d4cf' : '#ffe16b');
  if (!f.a0) {
    ctx.strokeStyle = 'rgba(255, 224, 118, 0.72)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(96, 96);
    ctx.lineTo(54, 122);
    ctx.stroke();
  }

  for (const [sx, sy] of (f.a1 ? [[204, 80], [224, 90]] : [[198, 76], [214, 84], [230, 74], [216, 102]])) {
    drawFourPointStar(ctx, sx, sy, 6.2, '#ffd84d');
  }
  fillStrokeCircle(ctx, 392, 84, 16, f.a2 ? '#1f4978' : '#ffd966', '#e8b343', 2);
  fillStrokeCircle(ctx, 508, 98, 16, '#f5ebd2');
  if (f.a3) fillStrokeCircle(ctx, 516, 94, 14, '#14265a');

  fillStrokeCircle(ctx, 96, 214, 20, f.a4 ? '#b83c42' : '#267880', '#ffd84d', 2);
  fillStrokeCircle(ctx, 506, 214, 20, f.a6 ? '#267880' : '#b83c42', '#ffd84d', 2);

  // Central Interlocking Golden Armillary Astrolabe
  ctx.save();
  ctx.translate(302, 266);
  paintRadialGlow(ctx, 0, 0, 128, 'rgba(255, 212, 92, 0.24)', 'rgba(255, 212, 92, 0)');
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
  fillStrokeCircle(ctx, 0, 0, 26, sunC, ink, 1.5);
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

  drawCelestialGlobePedestal(ctx, 98, 378, f.a9 ? '#c85038' : '#2a8c8c', ink);
  drawCelestialGlobePedestal(ctx, 506, 378, f.a11 ? '#2a8c8c' : '#d9982e', ink);

  if (!f.a12) {
    ctx.fillStyle = '#f3e5c4';
    ctx.fillRect(160, 456, 36, 22);
    ctx.strokeStyle = ink;
    ctx.strokeRect(160, 456, 36, 22);
  }
  fillStrokeCircle(ctx, 302, 492, 24, f.a13 ? '#265c9c' : '#ffd84d', '#f5ebd2', 2);

  if (!f.a14) {
    drawGableRoofBird(ctx, 432, 474, true, ink);
  } else {
    ctx.fillStyle = '#ffd84d';
    ctx.beginPath();
    ctx.moveTo(420, 454);
    ctx.lineTo(444, 454);
    ctx.lineTo(420, 484);
    ctx.lineTo(444, 484);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.stroke();
  }
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawCelestialGlobePedestal(ctx, cx, cy, col, ink) {
  ctx.fillStyle = '#dfd0b4';
  ctx.fillRect(cx - 14, cy + 16, 28, 32);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(cx - 14, cy + 16, 28, 32);
  fillStrokeCircle(ctx, cx, cy - 6, 20, col, ink, 1.4);
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(cx, cy - 6, 23, -0.5, Math.PI + 0.5);
  ctx.stroke();
}
