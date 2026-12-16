// Sculpted 2.5D Majolica Ceramic Bas-Relief Hero: Chamber III — Venetian Canal & Pottery Loggia.
// Edge-to-edge architectural & maritime relief craft with soft cast shadows, ashlar stonework,
// volumetric moonlight shafts, mirror canal reflections, and 9 sophisticated design-hidden flaws.

const CARAVEL_COVER_ANOMALIES = [
  { id: 0, x: 96, y: 122, r: 28, kind: 'motif_swap', label: 'Celestial Moon Medallion' },
  { id: 1, x: 302, y: 232, r: 28, kind: 'pose_tilt', label: 'Rotunda Canal Clock' },
  { id: 2, x: 512, y: 186, r: 28, kind: 'prop_omit', label: 'Campanile Belfry Bell' },
  { id: 3, x: 302, y: 362, r: 28, kind: 'hearth_glow', label: 'Bridge Keystone Beacon' },
  { id: 4, x: 128, y: 194, r: 28, kind: 'fauna_swap', label: 'Loggia Roof Weathervane' },
  { id: 5, x: 118, y: 396, r: 28, kind: 'glaze_pigment', label: 'Potter Glaze Vessel' },
  { id: 6, x: 516, y: 332, r: 28, kind: 'motif_swap', label: 'Palazzo Heraldic Crest' },
  { id: 7, x: 214, y: 496, r: 28, kind: 'hearth_glow', label: 'Gondola Prow Lantern' },
  { id: 8, x: 456, y: 488, r: 28, kind: 'water_invert', label: 'Lion-Spout Cascade' },
];

function paintChamberCaravelMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  const hue = paletteShift || 0;

  // 1. Deep Adriatic Twilight Vault Sky + Warm Sunset Horizon Haze
  fillLinearGradientRect(ctx, 0, 0, w, 345, [
    [0, hue === 1 ? '#0e1d3d' : '#12244a'],
    [0.42, hue === 1 ? '#1c3a6b' : '#214478'],
    [0.74, '#4c5c7c'],
    [0.92, '#b97e56'],
    [1, '#e8b474'],
  ]);
  paintRadialGlow(ctx, 302, 260, 230, 'rgba(255, 212, 134, 0.34)', 'rgba(232, 148, 86, 0)');

  // Diagonal Volumetric Moonlight & Kiln-Air Light Shafts
  drawVolumetricShaft(ctx, 135, 34, 72, 268, 430, 148, 'rgba(218, 236, 255, 0.13)');
  drawVolumetricShaft(ctx, 412, 34, 62, 520, 420, 130, 'rgba(255, 224, 152, 0.11)');

  const stars = [[54, 72], [178, 66], [254, 76], [358, 70], [438, 82], [552, 74], [218, 108], [392, 106]];
  stars.forEach(([sx, sy], i) => drawFourPointStar(ctx, sx, sy, i % 3 === 0 ? 4.4 : 2.8, '#f8dc88'));

  // Layered Illuminated Baroque Clouds (sculpted drop shadow, zero black cartoon stroke!)
  drawSculptedCloud(ctx, 228, 126, 48);
  drawSculptedCloud(ctx, 418, 118, 44);
  drawSculptedCloud(ctx, 56, 156, 36);

  // Distant Lagoon Headlands & Cypress Silhouettes (aerial perspective)
  ctx.fillStyle = '#25395e';
  ctx.beginPath();
  ctx.moveTo(0, 316);
  ctx.bezierCurveTo(96, 272, 220, 286, 342, 308);
  ctx.bezierCurveTo(448, 326, 520, 284, w, 302);
  ctx.lineTo(w, 380);
  ctx.lineTo(0, 380);
  ctx.closePath();
  ctx.fill();

  // ANOMALY #0 (96, 122): Carved Ceramic Crescent Moon & Star Medallion vs Golden Sunburst Disc
  drawCelestialMedallionRelief(ctx, 96, 122, Boolean(f.a0));

  // 2. CENTER BACKGROUND HERO: Sculpted Ribbed Copper-Verdigris Rotunda & Canal Clock (x: 204..400, y: 112..374)
  drawVenetianRotundaAndClock(ctx, Boolean(f.a1));

  // 3. RIGHT HERO: Tall Ashlar Campanile Belltower & Sculpted Palazzo Facade (x: 406..594, y: 88..452)
  drawCampanileAndPalazzo(ctx, f);

  // 4. LEFT HERO: Amalfi Terracotta Pottery Loggia, Bougainvillea Balcony & Sculpted Master Potter (x: 8..214, y: 174..456)
  drawAmalfiPotteryLoggia(ctx, f);

  // 5. LUMINOUS MIRROR-REFLECTIVE VENETIAN CANAL WATER (y: 416..582)
  drawVenetianCanalWater(ctx, w, h, f);

  // 6. FOREGROUND BRIDGE & GONDOLA: Sculpted Travertine Canal Bridge (Anomaly #3) & Gilded Gondola (Anomaly #7)
  drawVenetianStoneBridge(ctx, Boolean(f.a3));
  drawGildedVenetianGondola(ctx, 212, 488, Boolean(f.a7));

  // 7. RIGHT WHARF LION-SPOUT FOUNTAIN CASCADE (Anomaly #8)
  drawWharfLionCascade(ctx, 456, 482, Boolean(f.a8));

  // Soft foreground corner foliage framing + subtle Majolica ceramic border frieze
  drawBotanicalCluster(ctx, 18, 548, 28, 20, '#133834', '#23665d', '#4ea894', 11);
  drawBotanicalCluster(ctx, 584, 548, 28, 20, '#133834', '#23665d', '#4ea894', 29);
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

function drawSculptedCloud(ctx, cx, cy, scale) {
  const g = ctx.createLinearGradient(cx, cy - scale * 0.45, cx, cy + scale * 0.25);
  g.addColorStop(0, 'rgba(226, 234, 246, 0.72)');
  g.addColorStop(0.65, 'rgba(138, 152, 184, 0.52)');
  g.addColorStop(1, 'rgba(226, 170, 114, 0.48)');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - scale, cy + 7);
    ctx.bezierCurveTo(cx - scale * 0.9, cy - 12, cx - scale * 0.4, cy - 19, cx - scale * 0.2, cy - 8);
    ctx.bezierCurveTo(cx - scale * 0.04, cy - 26, cx + scale * 0.42, cy - 24, cx + scale * 0.46, cy - 6);
    ctx.bezierCurveTo(cx + scale * 0.84, cy - 12, cx + scale, cy + 4, cx + scale * 0.84, cy + 10);
    ctx.closePath();
  }, g, 'rgba(255, 244, 224, 0.28)', 8);
}

function drawCelestialMedallionRelief(ctx, cx, cy, isSunVariant) {
  paintRadialGlow(ctx, cx, cy, 38, 'rgba(255, 224, 134, 0.36)', 'rgba(255, 224, 134, 0)');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(cx, cy, 23, 0, Math.PI * 2);
  }, '#162d59', '#f0c456', 10);

  if (!isSunVariant) {
    // Master Plate: Sculpted Ivory Crescent Moon + Twin Stars
    ctx.fillStyle = '#faf0d4';
    ctx.beginPath();
    ctx.arc(cx - 2, cy, 13, 0.35, Math.PI * 2 - 0.35);
    ctx.arc(cx + 5, cy - 1, 10, Math.PI * 2 - 0.55, 0.55, true);
    ctx.closePath();
    ctx.fill();
    drawFourPointStar(ctx, cx + 9, cy - 4, 5.2, '#ffd84d');
    drawFourPointStar(ctx, cx + 6, cy + 9, 3.2, '#ffd84d');
  } else {
    // Variant: Sculpted 8-Point Golden Sunburst Medallion
    ctx.fillStyle = '#f5c249';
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
    fillStrokeCircle(ctx, cx, cy, 5.5, '#fff6d6');
  }
}

function drawVenetianRotundaAndClock(ctx, clockVariant) {
  const cx = 302;
  // Ribbed Verdigris Copper-Glaze Renaissance Dome (y: 122..204)
  const domeGrad = ctx.createLinearGradient(cx - 72, 128, cx + 72, 204);
  domeGrad.addColorStop(0, '#62b8aa');
  domeGrad.addColorStop(0.45, '#2b7b76');
  domeGrad.addColorStop(1, '#12393d');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - 74, 204);
    ctx.bezierCurveTo(cx - 72, 138, cx - 28, 124, cx, 122);
    ctx.bezierCurveTo(cx + 28, 124, cx + 72, 138, cx + 74, 204);
    ctx.closePath();
  }, domeGrad, 'rgba(232, 250, 240, 0.42)', 12);

  // Sculpted dome ribs + gilded lantern cupola
  ctx.strokeStyle = 'rgba(235, 245, 224, 0.28)';
  ctx.lineWidth = 1.4;
  for (const off of [-38, -16, 16, 38]) {
    ctx.beginPath();
    ctx.moveTo(cx, 122);
    ctx.quadraticCurveTo(cx + off * 1.15, 162, cx + off, 204);
    ctx.stroke();
  }
  drawSculptedRelief(ctx, () => {
    drawRoundedRectPath(ctx, cx - 12, 98, 24, 26, 4);
  }, '#e7d5b2', 'rgba(255, 246, 220, 0.5)', 8);
  fillStrokeCircle(ctx, cx, 110, 6, '#ffd866');
  ctx.fillStyle = '#2b7a78';
  ctx.beginPath();
  ctx.moveTo(cx - 14, 100);
  ctx.quadraticCurveTo(cx, 84, cx + 14, 100);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx, 88);
  ctx.lineTo(cx, 74);
  ctx.stroke();

  // Ashlar Travertine Drum Facade (x: 214..390, y: 204..364)
  const wallG = ctx.createLinearGradient(214, 204, 390, 204);
  wallG.addColorStop(0, '#f0e0c0');
  wallG.addColorStop(0.65, '#d6bf9a');
  wallG.addColorStop(1, '#9c8364');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.rect(214, 204, 176, 166);
  }, wallG, 'rgba(255, 248, 228, 0.35)', 12);
  paintAshlarStonework(ctx, 214, 204, 176, 166, 9, 6, 'rgba(48, 34, 26, 0.22)', 'rgba(255, 246, 224, 0.45)', 41);

  // Decorative Majolica Cobalt Cornice Frieze
  fillLinearGradientRect(ctx, 208, 198, 188, 10, [[0, '#2a62a4'], [0.5, '#194074'], [1, '#102648']], true);
  ctx.fillStyle = '#f2c14e';
  for (let dx = 218; dx < 392; dx += 14) fillStrokeCircle(ctx, dx, 203, 2, '#f2c14e');

  // Four Arched Glowing Candlit Rotunda Windows (flanking clock)
  for (const [wx, wy] of [[230, 220], [348, 220], [230, 286], [348, 286]]) {
    paintRadialGlow(ctx, wx + 12, wy + 18, 26, 'rgba(255, 214, 114, 0.36)', 'rgba(255, 168, 42, 0)');
    const wg = ctx.createLinearGradient(wx, wy, wx, wy + 34);
    wg.addColorStop(0, '#fff4b8');
    wg.addColorStop(0.65, '#f2ac3c');
    wg.addColorStop(1, '#b85a1c');
    ctx.fillStyle = wg;
    drawRoundedRectPath(ctx, wx, wy, 24, 34, 11);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 245, 218, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(48, 28, 20, 0.65)';
    ctx.beginPath();
    ctx.moveTo(wx + 12, wy);
    ctx.lineTo(wx + 12, wy + 34);
    ctx.moveTo(wx, wy + 17);
    ctx.lineTo(wx + 24, wy + 17);
    ctx.stroke();
  }

  // ANOMALY #1 (302, 232): Majolica Cobalt Canal Clock Dial (10:10 vs 4:40!)
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(cx, 232, 23, 0, Math.PI * 2);
  }, '#153463', '#f2c14e', 8);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    fillStrokeCircle(ctx, cx + Math.cos(a) * 17.5, 232 + Math.sin(a) * 17.5, i % 3 === 0 ? 1.8 : 1.1, '#ffe696');
  }
  ctx.strokeStyle = '#fff3be';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (!clockVariant) {
    // 10:10 symmetrical V-up hands
    ctx.moveTo(cx, 232);
    ctx.lineTo(cx - 10, 224);
    ctx.moveTo(cx, 232);
    ctx.lineTo(cx + 13, 222);
  } else {
    // 4:40 distinct downward hands!
    ctx.moveTo(cx, 232);
    ctx.lineTo(cx + 10, 242);
    ctx.moveTo(cx, 232);
    ctx.lineTo(cx - 12, 243);
  }
  ctx.stroke();
  fillStrokeCircle(ctx, cx, 232, 3, '#ffd84d');

  // Draped festive golden lanterns slung beneath rotunda
  ctx.strokeStyle = 'rgba(34, 24, 28, 0.55)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(212, 276);
  ctx.quadraticCurveTo(302, 298, 392, 276);
  ctx.stroke();
  for (const [lx, ly] of [[254, 285], [302, 290], [350, 285]]) {
    paintRadialGlow(ctx, lx, ly + 4, 14, 'rgba(255, 226, 128, 0.72)', 'rgba(255, 165, 42, 0)');
    fillStrokeCircle(ctx, lx, ly + 4, 4.5, '#ffe88a');
  }
}

function drawCampanileAndPalazzo(ctx, f) {
  // Tall Ashlar-Stone Campanile Belltower (x: 472..552, y: 146..430)
  const towerG = ctx.createLinearGradient(472, 0, 552, 0);
  towerG.addColorStop(0, '#efe0c2');
  towerG.addColorStop(0.58, '#ceb48e');
  towerG.addColorStop(1, '#8c7256');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.rect(474, 152, 76, 276);
  }, towerG, 'rgba(255, 246, 224, 0.4)', 12);
  paintAshlarStonework(ctx, 474, 152, 76, 276, 13, 3, 'rgba(42, 28, 24, 0.24)', 'rgba(255, 246, 224, 0.35)', 77);

  // Verdigris-Copper Pyramid Spire
  const spireG = ctx.createLinearGradient(468, 92, 556, 154);
  spireG.addColorStop(0, '#5fb8aa');
  spireG.addColorStop(0.5, '#2b7a78');
  spireG.addColorStop(1, '#12393d');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(466, 154);
    ctx.lineTo(512, 92);
    ctx.lineTo(558, 154);
    ctx.closePath();
  }, spireG, 'rgba(224, 250, 240, 0.48)', 10);
  fillStrokeCircle(ctx, 512, 88, 4.2, '#ffd84d');

  // ANOMALY #2 (512, 186): Campanile Belfry Arch — Glowing Golden Bronze Bell vs Dark Shuttered Louver!
  const belfryOpen = !f.a2;
  ctx.fillStyle = belfryOpen ? '#241a24' : '#1b2b3d';
  ctx.beginPath();
  ctx.arc(512, 184, 20, Math.PI, 0);
  ctx.lineTo(532, 214);
  ctx.lineTo(492, 214);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#e5b242';
  ctx.lineWidth = 2;
  ctx.stroke();

  if (belfryOpen) {
    paintRadialGlow(ctx, 512, 192, 24, 'rgba(255, 220, 118, 0.56)', 'rgba(255, 165, 42, 0)');
    const bellG = ctx.createLinearGradient(500, 174, 524, 204);
    bellG.addColorStop(0, '#fff2ad');
    bellG.addColorStop(0.5, '#e3a634');
    bellG.addColorStop(1, '#854c12');
    ctx.fillStyle = bellG;
    ctx.beginPath();
    ctx.moveTo(504, 176);
    ctx.quadraticCurveTo(512, 170, 520, 176);
    ctx.lineTo(525, 202);
    ctx.lineTo(499, 202);
    ctx.closePath();
    ctx.fill();
    fillStrokeCircle(ctx, 512, 204, 3.5, '#ffe88a');
  } else {
    ctx.strokeStyle = '#607a94';
    ctx.lineWidth = 2;
    for (let ly = 176; ly <= 208; ly += 6) {
      ctx.beginPath();
      ctx.moveTo(495, ly);
      ctx.lineTo(529, ly);
      ctx.stroke();
    }
  }

  // Lower Palazzo Wing & Sculpted Heraldic Majolica Shield Banner (x: 418..592, y: 266..430)
  const palG = ctx.createLinearGradient(418, 266, 592, 430);
  palG.addColorStop(0, '#ebd7b4');
  palG.addColorStop(0.65, '#c8ac84');
  palG.addColorStop(1, '#8c7256');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.rect(424, 272, 166, 158);
  }, palG, 'rgba(255, 244, 220, 0.35)', 12);
  paintAshlarStonework(ctx, 424, 272, 166, 158, 8, 5, 'rgba(42, 28, 24, 0.2)', null, 93);

  // Scalloped Terracotta Barrel Roof over Palazzo
  const rGrad = ctx.createLinearGradient(418, 246, 596, 276);
  rGrad.addColorStop(0, '#d96642');
  rGrad.addColorStop(0.6, '#aa3e24');
  rGrad.addColorStop(1, '#681f14');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(416, 276);
    ctx.lineTo(446, 246);
    ctx.lineTo(596, 246);
    ctx.lineTo(596, 276);
    ctx.closePath();
  }, rGrad, 'rgba(255, 222, 184, 0.42)', 8);

  // Glowing Arched Palazzo Window Left + Striped Venetian Mooring Poles
  paintRadialGlow(ctx, 454, 326, 26, 'rgba(255, 214, 114, 0.44)', 'rgba(255, 168, 42, 0)');
  ctx.fillStyle = '#f5ba4a';
  drawRoundedRectPath(ctx, 440, 304, 28, 42, 12);
  ctx.fill();
  ctx.strokeStyle = '#9c7840';
  ctx.lineWidth = 1.6;
  ctx.stroke();

  // ANOMALY #6 (516, 332 — UNFOUND): Sculpted Heraldic Majolica Banner (Gold 8-Point Star vs Ivory Crossed Kiln-Key!)
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(492, 294);
    ctx.lineTo(540, 294);
    ctx.lineTo(540, 358);
    ctx.lineTo(516, 374);
    ctx.lineTo(492, 358);
    ctx.closePath();
  }, '#8c242c', '#f0c456', 9);

  ctx.strokeStyle = 'rgba(255, 228, 134, 0.65)';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(496, 298, 40, 56);
  if (!f.a6) {
    // 8-point Gold Compass Star Crest
    ctx.fillStyle = '#ffe070';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const len = i % 2 === 0 ? 15 : 8;
      ctx.beginPath();
      ctx.moveTo(516 + Math.cos(a) * len, 328 + Math.sin(a) * len);
      ctx.lineTo(516 + Math.cos(a + 0.35) * 4, 328 + Math.sin(a + 0.35) * 4);
      ctx.lineTo(516 + Math.cos(a - 0.35) * 4, 328 + Math.sin(a - 0.35) * 4);
      ctx.closePath();
      ctx.fill();
    }
  } else {
    // Ivory Kiln-Key Heraldic Crest!
    ctx.strokeStyle = '#faf0d4';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(516, 316, 8, 0, Math.PI * 2);
    ctx.moveTo(516, 324);
    ctx.lineTo(516, 348);
    ctx.moveTo(516, 336);
    ctx.lineTo(526, 336);
    ctx.moveTo(516, 344);
    ctx.lineTo(524, 344);
    ctx.stroke();
  }

  // Mooring Palazzo Canal Steps + Striped Venetian Poles
  fillLinearGradientRect(ctx, 416, 412, 184, 36, [[0, '#c8b28e'], [1, '#6f5a46']]);
  for (const px of [424, 574]) {
    fillLinearGradientRect(ctx, px - 4, 384, 8, 76, [[0, '#e5d4b4'], [1, '#8c7256']], true);
    ctx.fillStyle = '#b43238';
    for (let sy = 392; sy < 448; sy += 14) ctx.fillRect(px - 4, sy, 8, 6);
    fillStrokeCircle(ctx, px, 382, 5, '#e8b343');
  }
}

function drawAmalfiPotteryLoggia(ctx, f) {
  // Left Amalfi Pottery Loggia Facade (x: 12..196, y: 238..434)
  const wallG = ctx.createLinearGradient(12, 238, 196, 434);
  wallG.addColorStop(0, '#f2e2c4');
  wallG.addColorStop(0.6, '#d1b58e');
  wallG.addColorStop(1, '#8c6f52');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.rect(14, 246, 178, 188);
  }, wallG, 'rgba(255, 246, 224, 0.38)', 12);
  paintAshlarStonework(ctx, 14, 246, 178, 188, 9, 6, 'rgba(42, 28, 22, 0.22)', null, 31);

  // Sculpted Terracotta Gable Roof with Individual Curved Barrel Tiles
  const roofG = ctx.createLinearGradient(10, 200, 196, 250);
  roofG.addColorStop(0, '#e0704a');
  roofG.addColorStop(0.55, '#b24228');
  roofG.addColorStop(1, '#6f2216');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(6, 250);
    ctx.lineTo(104, 198);
    ctx.lineTo(202, 250);
    ctx.closePath();
  }, roofG, 'rgba(255, 228, 192, 0.45)', 10);

  ctx.strokeStyle = 'rgba(255, 226, 186, 0.36)';
  ctx.lineWidth = 1.1;
  for (let row = 0; row < 3; row++) {
    const ry = 216 + row * 11;
    const span = 24 + row * 24;
    for (let tx = 104 - span; tx < 104 + span - 6; tx += 10) {
      ctx.beginPath();
      ctx.arc(tx + 5, ry, 5, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
  }

  // ANOMALY #4 (128, 194 — UNFOUND): Sculpted Roof Weathervane (Gilded Swallow right vs Crimson-Comb Rooster left!)
  ctx.strokeStyle = '#ffd866';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(128, 214);
  ctx.lineTo(128, 196);
  ctx.moveTo(114, 202);
  ctx.lineTo(142, 202);
  ctx.stroke();
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    if (!f.a4) {
      // Sleek gilded swallow soaring right
      ctx.moveTo(116, 194);
      ctx.quadraticCurveTo(128, 184, 144, 192);
      ctx.quadraticCurveTo(132, 198, 120, 200);
      ctx.lineTo(110, 198);
    } else {
      // Plump heraldic weather-rooster facing left with tall tail feathers
      ctx.arc(128, 192, 9, 0, Math.PI * 2);
      ctx.moveTo(135, 192);
      ctx.quadraticCurveTo(146, 178, 142, 196);
    }
    ctx.closePath();
  }, f.a4 ? '#f2be44' : '#f5ebd0', 'rgba(255, 248, 220, 0.65)', 6);
  if (f.a4) fillStrokeCircle(ctx, 120, 185, 3.5, '#d43638');

  // Warm Arched Loggia Attic Windows + Flowering Bougainvillea Balcony
  for (const wx of [34, 88, 142]) {
    paintRadialGlow(ctx, wx + 13, 282, 24, 'rgba(255, 216, 118, 0.42)', 'rgba(255, 168, 42, 0)');
    const wg = ctx.createLinearGradient(wx, 264, wx, 298);
    wg.addColorStop(0, '#fff5ba');
    wg.addColorStop(1, '#dc8628');
    ctx.fillStyle = wg;
    drawRoundedRectPath(ctx, wx, 264, 26, 34, 12);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 245, 214, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  drawBotanicalCluster(ctx, 56, 314, 28, 12, '#174d44', '#2b7d6c', '#5bc29e', 19);
  drawBotanicalCluster(ctx, 152, 314, 26, 12, '#174d44', '#2b7d6c', '#5bc29e', 23);
  for (const [bx, by] of [[44, 312], [62, 316], [142, 314], [160, 312]]) fillStrokeCircle(ctx, bx, by, 3.6, '#d94854');

  // Recessed Arched Pottery Workshop Alcove & Stone Wharf Terrace (y: 332..442)
  ctx.fillStyle = '#24181e';
  ctx.beginPath();
  ctx.arc(62, 368, 34, Math.PI, 0);
  ctx.lineTo(96, 434);
  ctx.lineTo(28, 434);
  ctx.closePath();
  ctx.fill();
  paintRadialGlow(ctx, 62, 392, 42, 'rgba(242, 164, 68, 0.36)', 'rgba(242, 164, 68, 0)');

  // Stacked glossy Majolica amphorae on stone wharf terrace
  drawSculptedVase(ctx, 42, 420, 12, 22, '#235e9c', '#ffd84d');
  drawSculptedVase(ctx, 68, 424, 10, 18, '#c85a32', '#f3e5c4');
  drawSculptedVase(ctx, 166, 422, 12, 24, '#2a847e', '#ffe078');

  // SCULPTED VENETIAN MASTER POTTER (x: 96..148, y: 356..442) — Organic draped mantle, zero cone-people!
  drawSculptedMasterPotter(ctx, 108, 404, Boolean(f.a5));
}

function drawSculptedMasterPotter(ctx, cx, cy, rubyLowered) {
  ctx.save();
  // Cast ground shadow on wharf stones
  ctx.fillStyle = 'rgba(10, 8, 16, 0.45)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 36, 22, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Flowing sculpted terracotta-ochre artisan cloak & deep cobalt tunic
  const cloakG = ctx.createLinearGradient(cx - 18, cy - 16, cx + 16, cy + 36);
  cloakG.addColorStop(0, '#c85834');
  cloakG.addColorStop(0.55, '#8c3022');
  cloakG.addColorStop(1, '#421614');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - 18, cy + 34);
    ctx.bezierCurveTo(cx - 22, cy + 6, cx - 14, cy - 14, cx, cy - 18);
    ctx.bezierCurveTo(cx + 14, cy - 14, cx + 18, cy + 8, cx + 16, cy + 34);
    ctx.closePath();
  }, cloakG, 'rgba(255, 224, 178, 0.45)', 8);

  // Draped emerald-teal mantle shoulder cape & gilded sash belt
  ctx.fillStyle = '#246c68';
  ctx.beginPath();
  ctx.ellipse(cx, cy - 12, 15, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8b343';
  ctx.fillRect(cx - 12, cy + 8, 24, 4);

  // Expressive sculpted head, silver beard & Renaissance artisan beret
  fillStrokeCircle(ctx, cx, cy - 26, 9.5, '#e8b890', 'rgba(255, 244, 224, 0.5)', 1);
  ctx.fillStyle = '#f2ece0';
  ctx.beginPath();
  ctx.arc(cx + 2, cy - 21, 7.2, 0.1, Math.PI - 0.1);
  ctx.fill();
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.ellipse(cx - 1, cy - 34, 13, 6.5, -0.18, 0, Math.PI * 2);
  }, '#1d4d82', '#f0c456', 4);

  // ANOMALY #5 (118, 396 — UNFOUND): Raised Glowing Emerald Celadon Lantern vs Lowered Ruby Glaze Flask!
  const vesselX = cx + 22;
  const vesselY = rubyLowered ? cy + 8 : cy - 14;
  ctx.strokeStyle = '#c85834';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + 10, cy - 6);
  ctx.lineTo(vesselX - 4, vesselY);
  ctx.stroke();

  if (!rubyLowered) {
    paintRadialGlow(ctx, vesselX, vesselY, 24, 'rgba(94, 245, 214, 0.85)', 'rgba(42, 198, 172, 0)');
    fillStrokeCircle(ctx, vesselX, vesselY, 9.5, '#68f2d8', '#fff8d4', 1.5);
  } else {
    paintRadialGlow(ctx, vesselX, vesselY, 24, 'rgba(255, 96, 118, 0.88)', 'rgba(218, 42, 68, 0)');
    fillStrokeCircle(ctx, vesselX, vesselY, 9.5, '#ff5c72', '#fff8d4', 1.5);
  }
  ctx.restore();
}

function drawSculptedVase(ctx, cx, cy, rx, ry, glazeCol, trimCol) {
  const g = ctx.createRadialGradient(cx - rx * 0.35, cy - ry * 0.25, 1.5, cx, cy, ry * 0.9);
  g.addColorStop(0, '#fff7dc');
  g.addColorStop(0.32, glazeCol);
  g.addColorStop(1, '#141222');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry * 0.62, 0, 0, Math.PI * 2);
  }, g, 'rgba(255, 246, 224, 0.38)', 7);
  ctx.fillStyle = glazeCol;
  ctx.fillRect(cx - rx * 0.35, cy - ry * 0.82, rx * 0.7, ry * 0.32);
  ctx.fillStyle = trimCol;
  ctx.fillRect(cx - rx * 0.48, cy - ry * 0.86, rx * 0.96, 3.5);
}

function drawVenetianCanalWater(ctx, w, h, f) {
  fillLinearGradientRect(ctx, 0, 422, w, h - 422, [
    [0, '#1e5b6e'], [0.35, '#154659'], [0.75, '#0e3044'], [1, '#091e2e'],
  ]);

  // Shimmering vertical warm window & arch reflections rippling across the canal
  const reflSpots = [[62, 434, 48, '#f0a642'], [242, 430, 32, '#f4ba54'], [360, 430, 32, '#f4ba54'], [454, 436, 34, '#f2b84c']];
  for (const [rx, ry, rw, col] of reflSpots) {
    const rg = ctx.createLinearGradient(0, ry, 0, ry + 112);
    rg.addColorStop(0, col);
    rg.addColorStop(1, 'rgba(20, 62, 82, 0)');
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = rg;
    ctx.fillRect(rx - rw * 0.5, ry, rw, 112);
    ctx.restore();
  }

  // Painterly Venetian water caustic shimmer ribbons
  const rng = new SeededRng(612);
  for (let i = 0; i < 44; i++) {
    const wy = 432 + i * 3.1;
    const wx = rng.range(18, w - 88);
    const wl = rng.range(26, 78);
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255, 232, 174, 0.24)' : 'rgba(130, 214, 212, 0.18)';
    ctx.lineWidth = i % 4 === 0 ? 1.7 : 1;
    ctx.beginPath();
    ctx.moveTo(wx, wy);
    ctx.quadraticCurveTo(wx + wl * 0.5, wy - 1.8, wx + wl, wy);
    ctx.stroke();
  }
}

function drawVenetianStoneBridge(ctx, beaconDark) {
  const cx = 302;
  // Clean Sculpted Travertine Stone Arch Bridge (zero winding artifacts!)
  const brG = ctx.createLinearGradient(cx, 354, cx, 444);
  brG.addColorStop(0, '#f3e5c8');
  brG.addColorStop(0.55, '#cbb28c');
  brG.addColorStop(1, '#78604a');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(164, 424);
    ctx.quadraticCurveTo(cx, 340, 440, 424);
    ctx.lineTo(440, 444);
    ctx.lineTo(392, 444);
    ctx.quadraticCurveTo(cx, 376, 212, 444);
    ctx.lineTo(164, 444);
    ctx.closePath();
  }, brG, 'rgba(255, 248, 228, 0.58)', 10);

  // Carved Stone Balustrade Rail + Mini Pillars along arch curve
  ctx.strokeStyle = 'rgba(255, 246, 224, 0.75)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(174, 412);
  ctx.quadraticCurveTo(cx, 330, 430, 412);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(130, 104, 74, 0.55)';
  ctx.lineWidth = 1.6;
  for (let i = 1; i <= 7; i++) {
    const t = i / 8;
    const bx = 174 + (430 - 174) * t;
    const by = (1 - t) * (1 - t) * 412 + 2 * (1 - t) * t * 330 + t * t * 412;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.lineTo(bx, by + 10);
    ctx.stroke();
  }

  // ANOMALY #3 (302, 362 — KINETIC COVER IMPACT!): Bridge Keystone Gilded Beacon Lantern Lit Gold vs Dark Unlit Cage!
  if (!beaconDark) {
    paintRadialGlow(ctx, cx, 362, 44, 'rgba(255, 232, 128, 0.85)', 'rgba(255, 168, 42, 0)');
  }
  drawSculptedRelief(ctx, () => {
    drawRoundedRectPath(ctx, cx - 13, 344, 26, 34, 8);
  }, beaconDark ? '#1e2c3d' : '#ffdd6e', '#e8b343', 10);
  ctx.strokeStyle = '#684822';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx, 344);
  ctx.lineTo(cx, 378);
  ctx.moveTo(cx - 13, 361);
  ctx.lineTo(cx + 13, 361);
  ctx.stroke();
}

function drawGildedVenetianGondola(ctx, cx, cy, prowDarkVariant) {
  ctx.save();
  // Dark shimmering gondola reflection in canal
  ctx.fillStyle = 'rgba(8, 20, 32, 0.48)';
  ctx.beginPath();
  ctx.ellipse(cx, cy + 20, 72, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Draped Cream & Saffron Silk Baldachin Canopy on Gondola
  const canG = ctx.createLinearGradient(cx - 26, cy - 26, cx + 22, cy + 4);
  canG.addColorStop(0, '#faf0d6');
  canG.addColorStop(0.65, '#dfc494');
  canG.addColorStop(1, '#9c7c52');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy + 2);
    ctx.quadraticCurveTo(cx - 26, cy - 26, cx, cy - 26);
    ctx.quadraticCurveTo(cx + 26, cy - 26, cx + 24, cy + 2);
    ctx.closePath();
  }, canG, '#e8b343', 8);

  // Carved Mahogany & Gold-Trimmed Venetian Gondola Hull
  const hullG = ctx.createLinearGradient(cx, cy - 6, cx, cy + 20);
  hullG.addColorStop(0, '#5a2822');
  hullG.addColorStop(0.55, '#2b1314');
  hullG.addColorStop(1, '#12080a');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.moveTo(cx - 72, cy - 10);
    ctx.quadraticCurveTo(cx - 56, cy + 6, cx - 26, cy + 6);
    ctx.lineTo(cx + 34, cy + 6);
    ctx.quadraticCurveTo(cx + 62, cy + 4, cx + 76, cy - 14);
    ctx.quadraticCurveTo(cx + 58, cy + 20, cx + 24, cy + 18);
    ctx.lineTo(cx - 32, cy + 18);
    ctx.quadraticCurveTo(cx - 62, cy + 16, cx - 72, cy - 10);
    ctx.closePath();
  }, hullG, '#e8b343', 10);

  // ANOMALY #7 (214, 496 — UNFOUND): Glowing Golden Prow Lantern & Tall Ferro Crest vs Dark Missing Lantern!
  if (!prowDarkVariant) {
    paintRadialGlow(ctx, cx + 52, cy - 12, 24, 'rgba(255, 232, 126, 0.9)', 'rgba(255, 168, 42, 0)');
    fillStrokeCircle(ctx, cx + 52, cy - 12, 7.5, '#fff3b0', '#e8b343', 1.6);
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx + 72, cy - 10);
    ctx.quadraticCurveTo(cx + 84, cy - 28, cx + 72, cy - 32);
    ctx.stroke();
  }
  ctx.restore();
}

function drawWharfLionCascade(ctx, cx, cy, isDryVariant) {
  ctx.save();
  // Carved Marble Wharf Lion-Head Fountain Medallion set into stone sea-wall
  drawSculptedRelief(ctx, () => {
    ctx.beginPath();
    ctx.arc(cx, cy - 28, 16, 0, Math.PI * 2);
  }, '#dfd0b4', 'rgba(255, 248, 228, 0.6)', 8);
  fillStrokeCircle(ctx, cx, cy - 28, 7, '#a88a62');

  // ANOMALY #8 (456, 488 — UNFOUND): Sparkling Silver-Turquoise Water Cascade + Gold Ripples vs Dry Spout + Amphora!
  if (!isDryVariant) {
    paintRadialGlow(ctx, cx, cy + 12, 34, 'rgba(136, 242, 242, 0.56)', 'rgba(64, 188, 198, 0)');
    ctx.strokeStyle = '#c8faf8';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 24);
    ctx.quadraticCurveTo(cx - 12, cy - 4, cx - 10, cy + 16);
    ctx.moveTo(cx, cy - 24);
    ctx.quadraticCurveTo(cx + 10, cy - 4, cx + 8, cy + 16);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 238, 178, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 16, 26, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(cx, cy + 16, 40, 11, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    drawSculptedVase(ctx, cx, cy + 2, 14, 24, '#b8422a', '#ffd84d');
  }
  ctx.restore();
}

function drawMajolicaWaveFrieze(ctx, w, h) {
  const fh = 14;
  const fy = h - fh;
  ctx.fillStyle = 'rgba(16, 30, 54, 0.86)';
  ctx.fillRect(0, fy, w, fh);
  ctx.strokeStyle = '#dfa43e';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, fy + 1);
  ctx.lineTo(w, fy + 1);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242, 228, 196, 0.72)';
  ctx.lineWidth = 1.1;
  for (let x = 22; x < w - 22; x += 28) {
    ctx.beginPath();
    ctx.arc(x, fy + 9, 5.5, Math.PI * 1.05, Math.PI * 2.1);
    ctx.stroke();
    fillStrokeCircle(ctx, x + 14, fy + 7.5, 1.5, '#e6a83c');
  }
}
