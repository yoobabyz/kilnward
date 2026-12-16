// Sculpted 2.5D Majolica Bas-Relief: Chamber V — Alhambra Kiln Atrium & Lusterware Vault (14 Anomalies).
// Shot 2 Late-Hunt Showcase (11/14 FOUND · 3 REMAIN): Deep Jade-Indigo Moorish Aqueduct Courtyard,
// Monumental Domed Master Kiln Hearth, Pierced Brass Lamps, Sculpted Master Ceramist & Star Mosaic Pool!

const BAZAAR_ANOMALIES = [
  { id: 0, x: 96, y: 112, r: 24, kind: 'hearth_glow', label: 'West Pierced Brass Lamp' },
  { id: 1, x: 224, y: 116, r: 24, kind: 'motif_swap', label: 'Aqueduct Compass Disc' },
  { id: 2, x: 378, y: 116, r: 24, kind: 'count_delta', label: 'Kiln Dome Finial Crest' },
  { id: 3, x: 512, y: 112, r: 24, kind: 'hearth_glow', label: 'East Pierced Brass Lamp' },
  { id: 4, x: 92, y: 224, r: 24, kind: 'motif_swap', label: 'West Mashrabiya Oculi' },
  { id: 5, x: 218, y: 230, r: 24, kind: 'tile_crest', label: 'Left Arch Spandrel Star' },
  { id: 6, x: 384, y: 230, r: 24, kind: 'glaze_pigment', label: 'Right Arch Spandrel Seal' },
  { id: 7, x: 512, y: 224, r: 24, kind: 'kiln_crack', label: 'East Lattice Shutter' },
  { id: 8, x: 94, y: 342, r: 24, kind: 'motif_swap', label: 'West Guild Tile Crest' },
  { id: 9, x: 301, y: 326, r: 24, kind: 'hearth_glow', label: 'Master Kiln Hearth Door' },
  { id: 10, x: 512, y: 342, r: 24, kind: 'motif_swap', label: 'East Guild Tile Crest' },
  { id: 11, x: 114, y: 454, r: 26, kind: 'glaze_pigment', label: 'Pedestal Luster Amphora' },
  { id: 12, x: 278, y: 454, r: 26, kind: 'pose_tilt', label: 'Master Ceramist Charger' },
  { id: 13, x: 472, y: 466, r: 26, kind: 'water_invert', label: 'Alhambra Star Fountain' },
];

function paintChamberBazaarMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};

  // 1. Deep Luminous Moroccan Emerald-Indigo Courtyard Vault Sky
  fillLinearGradientRect(ctx, 0, 0, w, h, [
    [0, paletteShift === 1 ? '#0a202c' : '#0d2836'],
    [0.44, '#154654'],
    [0.74, '#1c585c'],
    [1, '#0e242c'],
  ]);

  // Volumetric Golden Moonlight Shafts slanting across the courtyard tiles
  drawVolumetricShaft(ctx, 136, 36, 68, 72, 480, 152, 'rgba(255, 228, 156, 0.21)');
  drawVolumetricShaft(ctx, 456, 36, 64, 396, 474, 146, 'rgba(148, 240, 232, 0.15)');

  const sRng = new SeededRng(502);
  for (let i = 0; i < 28; i++) {
    fillStrokeCircle(ctx, sRng.range(24, w - 24), sRng.range(58, 210), sRng.range(1.1, 2.5), 'rgba(255, 236, 178, 0.34)');
  }

  // 2. Twin Flanking Azulejo Colonnade Pavilions (West & East)
  drawAlhambraColonnadeTower(ctx, 16, 166, 156, 266, '#2e8482', '#3d6e78', f.a4, f.a8, true);
  drawAlhambraColonnadeTower(ctx, 430, 166, 156, 266, '#2b7a78', '#356674', f.a7, f.a10, false);

  // 3. MONUMENTAL DOMED BRICK-AND-GOLD MASTER CERAMIC KILN HEARTH (Center Hero, x: 186..416, y: 158..424)
  drawMonumentalMasterKiln(ctx, 301, 294, f);

  // 4. HANGING PIERCED BRASS LAMPS & UPPER MEDALLIONS (ANOMALIES #0, #1, #2, #3)
  drawPiercedBrassLamp(ctx, 96, 112, Boolean(f.a0));
  drawPiercedBrassLamp(ctx, 512, 112, Boolean(f.a3));

  // ANOMALY #1 (224, 116): Suspended Ceramic Compass Astrolabe (Gold Crescent vs Emerald Star)
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(224, 116, 19, 0, Math.PI * 2);
  }, '#15344a', '#f0c456', 8);
  if (!f.a1) {
    ctx.fillStyle = '#ffe588';
    ctx.beginPath();
    ctx.arc(222, 116, 10, 0.4, Math.PI * 2 - 0.4);
    ctx.arc(227, 115, 8, Math.PI * 2 - 0.6, 0.6, true);
    ctx.closePath();
    ctx.fill();
  } else {
    drawFourPointStar(ctx, 224, 116, 12, '#5ce6d0');
  }

  // ANOMALY #2 (378, 116): Turret Dome Finial Crest (Golden Sunburst vs Ruby Lozenge)
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(378, 116, 18, 0, Math.PI * 2);
  }, '#204a56', '#f0c456', 8);
  if (!f.a2) {
    drawFourPointStar(ctx, 378, 116, 11.5, '#ffe066');
  } else {
    ctx.fillStyle = '#e04f52';
    ctx.beginPath();
    ctx.moveTo(378, 104);
    ctx.lineTo(389, 116);
    ctx.lineTo(378, 128);
    ctx.lineTo(367, 116);
    ctx.closePath();
    ctx.fill();
  }

  // 5. CHECKERED MARBLE ATRIUM TERRACE & MOSAIC REFLECTION BAY (y: 416..582)
  fillLinearGradientRect(ctx, 0, 418, w, 46, [[0, '#d8c4a2'], [1, '#7c654d']]);
  fillLinearGradientRect(ctx, 0, 464, w, h - 464, [[0, '#2a5860'], [0.48, '#193b46'], [1, '#0c1f28']]);
  for (let i = 0; i < 6; i++) {
    const ax = 50 + i * 100;
    ctx.fillStyle = 'rgba(10, 22, 30, 0.34)';
    ctx.beginPath();
    ctx.arc(ax, 514, 38, Math.PI, 0);
    ctx.lineTo(ax + 38, 578);
    ctx.lineTo(ax - 38, 578);
    ctx.closePath();
    ctx.fill();
  }

  // 6. THREE UNFOUND HERO FOCAL SUBJECTS ON SHOT 2 (CRYSTAL CLEAR & FAIR!):
  // ANOMALY #11 (114, 454 — INSIDE COBALT PRISM ZONE!): Tall Turquoise Lusterware Amphora vs Crimson Pomegranate Urn!
  drawPedestalLusterAmphora(ctx, 114, 456, Boolean(f.a11));

  // ANOMALY #12 (278, 454 — UNFOUND!): Sculpted Master Ceramist holding Raised Emerald Luster Plate vs Lowered Ruby Ewer!
  drawAtriumMasterCeramist(ctx, 232, 448, Boolean(f.a12));

  // ANOMALY #13 (472, 466 — UNFOUND!): Alhambra Star Fountain Pool (Sparkling Twin Water Arcs vs Dry Marble + Golden Crane!)
  drawAlhambraStarFountain(ctx, 472, 472, Boolean(f.a13));

  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawAlhambraColonnadeTower(ctx, x, y, w, h, domeCol, stoneCol, topVariant, bannerVariant, isWest) {
  const cx = x + w * 0.5;
  const dg = ctx.createLinearGradient(x, y - 34, x + w, y + 18);
  dg.addColorStop(0, '#6ed4c6');
  dg.addColorStop(0.55, domeCol);
  dg.addColorStop(1, '#12393d');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(cx, y + 18, w * 0.48, Math.PI, 0);
    ctx.closePath();
  }, dg, 'rgba(220, 250, 242, 0.46)', 10);

  const wg = ctx.createLinearGradient(x, y + 16, x + w, y + 16);
  wg.addColorStop(0, '#5a8a92');
  wg.addColorStop(0.55, stoneCol);
  wg.addColorStop(1, '#1e3e4a');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.rect(x, y + 16, w, h - 16);
  }, wg, 'rgba(224, 248, 244, 0.32)', 12);
  paintAshlarStonework(ctx, x, y + 16, w, h - 16, 11, 5, 'rgba(12, 24, 34, 0.28)', 'rgba(218, 248, 244, 0.25)', isWest ? 101 : 202);

  // Illuminated arched mashrabiya alcove window
  const winX = isWest ? x + 112 : x + 20;
  paintRadialGlow(ctx, winX + 12, y + 66, 26, 'rgba(255, 224, 126, 0.42)', 'rgba(255, 168, 42, 0)');
  ctx.fillStyle = '#f8d274';
  drawRoundedRectPath(ctx, winX, y + 48, 24, 34, 10);
  ctx.fill();

  // Upper Mosaic Oculi Window (ANOMALY #4 west, #7 east)
  const ox = isWest ? x + 74 : x + 82;
  const oy = y + 56;
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(ox, oy, 20, 0, Math.PI * 2);
  }, topVariant ? '#1b2c3b' : '#f4c65c', '#e8b343', 7);
  if (!topVariant) {
    ctx.strokeStyle = '#6c4218';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(ox, oy - 18);
    ctx.lineTo(ox, oy + 18);
    ctx.moveTo(ox - 18, oy);
    ctx.lineTo(ox + 18, oy);
    ctx.stroke();
  }

  // Guild Azulejo Tapestry Crest (ANOMALY #8 west Pomegranate vs Diamond; #10 east Amphora vs Crossed Keys)
  const bx = isWest ? x + 28 : x + 48;
  const by = y + 144;
  const bw = isWest ? 96 : 68;
  const bh = isWest ? 54 : 74;
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx + bw, by);
    ctx.lineTo(bx + bw, by + bh);
    ctx.lineTo(bx + bw * 0.5, by + bh + 12);
    ctx.lineTo(bx, by + bh);
    ctx.closePath();
  }, '#8c2832', '#f0c456', 8);

  const mcx = bx + bw * 0.5;
  const mcy = by + bh * 0.52;
  ctx.strokeStyle = '#faf0d4';
  ctx.lineWidth = 2.4;
  if (isWest) {
    if (!bannerVariant) {
      fillStrokeCircle(ctx, mcx, mcy + 2, 11, '#e8b343', '#fff5cc', 1.4);
      ctx.fillStyle = '#8c2832';
      ctx.fillRect(mcx - 3, mcy - 12, 6, 4);
    } else {
      ctx.beginPath();
      ctx.moveTo(mcx - 13, mcy);
      ctx.lineTo(mcx, mcy - 13);
      ctx.lineTo(mcx + 13, mcy);
      ctx.lineTo(mcx, mcy + 13);
      ctx.closePath();
      ctx.stroke();
    }
  } else {
    if (!bannerVariant) {
      drawSculptedVase(ctx, mcx, mcy + 2, 9, 16, '#ffd84d', '#faf0d4');
    } else {
      ctx.beginPath();
      ctx.arc(mcx, mcy - 8, 7, 0, Math.PI * 2);
      ctx.moveTo(mcx, mcy - 1);
      ctx.lineTo(mcx, mcy + 18);
      ctx.moveTo(mcx, mcy + 9);
      ctx.lineTo(mcx + 9, mcy + 9);
      ctx.stroke();
    }
  }
}

function drawMonumentalMasterKiln(ctx, cx, cy, f) {
  // Arched Moorish Glazed-Tile Dome Backdrop behind Master Beehive Kiln
  const shellG = ctx.createRadialGradient(cx, cy - 10, 14, cx, cy, 122);
  shellG.addColorStop(0, '#6ed8cc');
  shellG.addColorStop(0.55, '#2b8682');
  shellG.addColorStop(1, '#123e44');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(cx, cy + 46, 110, Math.PI, 0);
    ctx.closePath();
  }, shellG, 'rgba(218, 252, 244, 0.45)', 12);

  // Sculpted Terracotta & Brass Beehive Ceramic Kiln Vault (with glowing arched firing tiers!)
  const kilnG = ctx.createLinearGradient(cx - 72, cy - 68, cx + 72, cy + 84);
  kilnG.addColorStop(0, '#e39054');
  kilnG.addColorStop(0.5, '#b64f2c');
  kilnG.addColorStop(1, '#5c2016');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - 72, cy + 84);
    ctx.bezierCurveTo(cx - 74, cy - 24, cx - 38, cy - 78, cx, cy - 82);
    ctx.bezierCurveTo(cx + 38, cy - 78, cx + 74, cy - 24, cx + 72, cy + 84);
    ctx.closePath();
  }, kilnG, '#f0c456', 12);

  // Brass kiln tension bands strapping the beehive kiln
  ctx.strokeStyle = '#e8b343';
  ctx.lineWidth = 3;
  for (const by of [cy - 34, cy + 4, cy + 42]) {
    const bw = by < cy ? 52 : 68;
    ctx.beginPath();
    ctx.moveTo(cx - bw, by);
    ctx.quadraticCurveTo(cx, by + 6, cx + bw, by);
    ctx.stroke();
  }

  // Twin side lusterware display alcoves flanking the kiln
  for (const [ax, col] of [[cx - 90, '#2a8482'], [cx + 90, '#205896']]) {
    drawSculptedVase(ctx, ax, cy + 56, 11, 22, col, '#ffd84d');
  }

  // Stone Kiln Hearth Plinth
  fillLinearGradientRect(ctx, cx - 98, cy + 68, 196, 60, [[0, '#d8c4a2'], [1, '#7a624a']]);
  paintAshlarStonework(ctx, cx - 98, cy + 68, 196, 60, 3, 6, 'rgba(38, 24, 20, 0.25)', null, 55);

  // ANOMALY #5 (218, 230) & #6 (384, 230): Spandrel Glaze Medallions
  fillStrokeCircle(ctx, 218, 230, 15, f.a5 ? '#d44248' : '#f2c14e', '#fff2c4', 1.6);
  fillStrokeCircle(ctx, 384, 230, 15, f.a6 ? '#9654d4' : '#3ad4b2', '#fff2c4', 1.6);

  // ANOMALY #9 (301, 326): Arched Master Kiln Hearth Door — Blazing Molten Gold Fire vs Cooled Cobalt Ash!
  const doorDark = Boolean(f.a9);
  if (!doorDark) paintRadialGlow(ctx, cx, 326, 44, 'rgba(255, 224, 112, 0.88)', 'rgba(255, 118, 32, 0)');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(cx, 324, 22, Math.PI, 0);
    ctx.lineTo(cx + 22, 356);
    ctx.lineTo(cx - 22, 356);
    ctx.closePath();
  }, doorDark ? '#24344d' : '#ffcf52', '#ffe68c', 8);
}

function drawPiercedBrassLamp(ctx, cx, cy, isRoseVariant) {
  ctx.strokeStyle = '#d9a441';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx, 54);
  ctx.lineTo(cx, cy - 16);
  ctx.stroke();
  const col = isRoseVariant ? '#ff7c94' : '#8ef5e4';
  paintRadialGlow(ctx, cx, cy, 32, col, 'rgba(100, 220, 210, 0)');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(cx, cy, 15, 0, Math.PI * 2);
  }, col, '#fff4ce', 8);
}

function drawPedestalLusterAmphora(ctx, cx, cy, isCrimsonVariant) {
  // ANOMALY #11 (114, 454 — INSIDE COBALT PRISM ZONE!): Sculpted Marble Pedestal + Turquoise Gold-Capped Amphora vs Crimson Vase!
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.rect(cx - 20, cy + 12, 40, 34);
  }, '#dfd0b4', 'rgba(255, 248, 224, 0.5)', 8);
  paintRadialGlow(ctx, cx, cy - 12, 34, isCrimsonVariant ? 'rgba(255, 114, 128, 0.45)' : 'rgba(110, 242, 232, 0.48)', 'rgba(0,0,0,0)');
  drawSculptedVase(ctx, cx, cy - 10, 22, 38, isCrimsonVariant ? '#c4343c' : '#289c98', '#ffd84d');
  if (!isCrimsonVariant) {
    // Tall pointed gilded finial lid on Master Plate
    ctx.fillStyle = '#ffe070';
    ctx.beginPath();
    ctx.moveTo(cx - 10, cy - 42);
    ctx.lineTo(cx, cy - 60);
    ctx.lineTo(cx + 10, cy - 42);
    ctx.closePath();
    ctx.fill();
  }
}

function drawAtriumMasterCeramist(ctx, cx, cy, isLoweredRuby) {
  ctx.save();
  ctx.fillStyle = 'rgba(8, 14, 20, 0.48)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 42, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  const robeG = ctx.createLinearGradient(cx - 20, cy - 16, cx + 22, cy + 40);
  robeG.addColorStop(0, '#2c5c94');
  robeG.addColorStop(0.55, '#193b68');
  robeG.addColorStop(1, '#0d1e3c');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - 22, cy + 38);
    ctx.bezierCurveTo(cx - 22, cy + 2, cx - 14, cy - 16, cx, cy - 18);
    ctx.bezierCurveTo(cx + 16, cy - 16, cx + 22, cy + 4, cx + 20, cy + 38);
    ctx.closePath();
  }, robeG, 'rgba(220, 238, 255, 0.44)', 10);

  ctx.fillStyle = '#e8b343';
  ctx.fillRect(cx - 16, cy + 12, 32, 5);
  ctx.fillStyle = '#246c68';
  ctx.beginPath();
  ctx.ellipse(cx, cy - 11, 16, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  fillStrokeCircle(ctx, cx, cy - 26, 10, '#e6b892', 'rgba(255, 245, 220, 0.45)', 1);
  ctx.fillStyle = '#4a3228';
  ctx.beginPath();
  ctx.arc(cx + 2, cy - 21, 7.2, 0.15, Math.PI - 0.1);
  ctx.fill();
  // Sculpted Moorish layered cream-and-gold velvet turban
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.ellipse(cx - 1, cy - 35, 14, 7.5, -0.14, 0, Math.PI * 2);
  }, '#f5ebd2', '#e8b343', 6);
  ctx.strokeStyle = '#d49a34';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - 11, cy - 35);
  ctx.quadraticCurveTo(cx, cy - 31, cx + 10, cy - 36);
  ctx.stroke();

  // ANOMALY #12 (278, 454 — UNFOUND!): Raised Glowing Turquoise Lusterware Charger vs Lowered Ruby Ewer!
  const ex = cx + 44;
  const ey = isLoweredRuby ? cy + 14 : cy - 16;
  ctx.strokeStyle = '#2c5c94';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 12, cy - 4);
  ctx.lineTo(ex - 6, ey);
  ctx.stroke();

  if (!isLoweredRuby) {
    paintRadialGlow(ctx, ex, ey, 26, 'rgba(110, 250, 236, 0.88)', 'rgba(52, 210, 200, 0)');
    fillStrokeCircle(ctx, ex, ey, 12, '#4ce8d4', '#ffd84d', 2);
  } else {
    paintRadialGlow(ctx, ex, ey, 26, 'rgba(255, 98, 114, 0.88)', 'rgba(220, 42, 62, 0)');
    drawSculptedVase(ctx, ex, ey, 9, 16, '#d63e4a', '#ffd84d');
  }
  ctx.restore();
}

function drawAlhambraStarFountain(ctx, cx, cy, isDryVariant) {
  // ANOMALY #13 (472, 466 — UNFOUND!): Octagonal Alhambra Mosaic Fountain (Sparkling Water Jets vs Dry Pool + Gold Bird!)
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.ellipse(cx, cy + 18, 62, 22, 0, 0, Math.PI * 2);
  }, '#dfd0b4', 'rgba(255, 248, 224, 0.5)', 9);
  ctx.fillStyle = isDryVariant ? '#222632' : '#26949c';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 14, 50, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.rect(cx - 10, cy - 22, 20, 36);
  }, '#cbb694', 'rgba(255, 248, 224, 0.45)', 6);

  if (!isDryVariant) {
    paintRadialGlow(ctx, cx, cy - 12, 34, 'rgba(148, 248, 246, 0.65)', 'rgba(64, 198, 204, 0)');
    ctx.strokeStyle = '#c8faf8';
    ctx.lineWidth = 2.6;
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(cx + dir * 6, cy - 22);
      ctx.quadraticCurveTo(cx + dir * 28, cy - 30, cx + dir * 34, cy + 12);
      ctx.stroke();
    }
    fillStrokeCircle(ctx, cx, cy - 26, 9, '#ffd84d', '#fff4cc', 1.4);
  } else {
    // Perched crimson-gold finial bowl on dry marble basin
    fillStrokeCircle(ctx, cx, cy - 28, 12, '#c84244', '#ffd84d', 1.8);
  }
}
