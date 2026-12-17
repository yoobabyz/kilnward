// Shot 2 Late-Hunt Masterwork — Chamber V: Caldera Ceramicist's Grand Bazaar (16-flaw pool; 15 active).
// Crimson-violet volcanic twilight harbor bazaar: aqueduct watch-lanterns, brick beehive kiln with ember coals,
// draped Persian balustrade carpets, hanging spice garlands, artisan stall & moored lateen spice felucca.

const BAZAAR_ANOMALIES = [
  [0, 96, 120, 22, 'hearth_glow', 'West Aqueduct Watchfire'], [1, 214, 112, 22, 'motif_swap', 'Twilight Crescent Sky'],
  [2, 404, 120, 22, 'hearth_glow', 'East Aqueduct Lantern Turret'], [3, 516, 122, 22, 'motif_swap', 'East Dome Spire Pennant'],
  [4, 78, 222, 22, 'hearth_glow', 'West Arcade Lattice Window'], [5, 162, 244, 22, 'prop_omit', 'Bazaar Hanging Brass Lamp'],
  [6, 254, 196, 22, 'kiln_crack', 'Kiln Chimney Ember Plume'], [7, 348, 198, 22, 'tile_crest', 'Kiln Dome Brass Finial'],
  [8, 446, 244, 22, 'hearth_glow', 'East Hanging Brass Lamp'], [9, 526, 224, 22, 'shutter_state', 'Gallery Balcony Shutters'],
  [10, 301, 318, 24, 'hearth_glow', 'Master Kiln Furnace Hearth'], [11, 526, 332, 24, 'motif_swap', 'East Guild Tapestry Crest'],
  [12, 104, 448, 26, 'glaze_pigment', 'Market Stall Glaze Amphora'], [13, 274, 454, 26, 'pose_tilt', 'Master Ceramist Platter'],
  [14, 474, 486, 28, 'sail_heraldry', 'Spice Felucca Sail & Lamp'], [15, 184, 338, 22, 'count_delta', 'West Awning Spice Jars'],
].map(([id, x, y, r, kind, label]) => ({ id, x, y, r, kind, label }));

function paintChamberBazaarMural(ctx, w, h, variantFlags, paletteShift) {
  const f = variantFlags || {};
  paintScenicSky(ctx, w, 290, paletteShift === 2 ? 'moorish' : 'bazaar', 502 + (paletteShift || 0) * 23);
  drawVolumetricShaft(ctx, 134, 24, 72, 74, 490, 152, 'rgba(255,214,134,0.16)');
  drawVolumetricShaft(ctx, 456, 24, 64, 412, 482, 146, 'rgba(255,162,108,0.14)');
  fillPoly(ctx, [[0, 266], [132, 208], [278, 144], [324, 144], [448, 212], [w, 248], [w, 300], [0, 300]], '#361c34');
  paintRadialGlow(ctx, 301, 142, 46, 'rgba(255,128,56,0.42)', 'rgba(255,92,36,0)');
  drawCalderaAqueduct(ctx, w, Boolean(f.a0), Boolean(f.a2));

  if (!f.a1) {
    ctx.fillStyle = '#fff0c2'; ctx.beginPath(); ctx.arc(212, 112, 11, 0.42, Math.PI * 2 - 0.42);
    ctx.arc(218, 110, 9, Math.PI * 2 - 0.6, 0.6, true); ctx.closePath(); ctx.fill();
  } else drawFourPointStar(ctx, 214, 112, 11, '#ffe47a');

  drawBazaarMasterKilnHearth(ctx, f);
  drawWestBazaarHouse(ctx, f);
  drawEastBazaarGallery(ctx, f);
  paintHangingLantern(ctx, 162, 244, 1.05, !f.a5, 28);
  paintHangingLantern(ctx, 446, 244, 1.05, !f.a8, 28);
  drawBazaarQuayAndHarbor(ctx, w, h, f);
  drawBazaarPotteryStall(ctx, 104, 456, Boolean(f.a12));

  paintIllustratedArtisan(ctx, 250, 488, 1.0, {
    robeCol: '#1f4e78', mantleCol: '#9e3828', turban: true, facing: 1, armLowered: Boolean(f.a13), vesselCol: f.a13 ? '#b84228' : '#26a89c',
  });
  if (!f.a13) {
    paintRadialGlow(ctx, 276, 442, 22, 'rgba(255,224,118,0.56)', 'rgba(255,168,42,0)');
    fillStrokeCircle(ctx, 276, 442, 11, '#26948a', '#ffd84d', 2.2);
    drawFourPointStar(ctx, 276, 442, 6.5, '#fff3b8');
  }
  drawCalderaSpiceFelucca(ctx, 474, 502, Boolean(f.a14));
  drawMajolicaWaveFrieze(ctx, w, h);
}

function drawCalderaAqueduct(ctx, w, brazierOff, eastTurretOff) {
  ctx.fillStyle = '#5c3c48'; ctx.fillRect(0, 134, w, 12);
  ctx.fillStyle = '#4e313d';
  for (let x = 22; x < w; x += 48) {
    ctx.fillRect(x - 6, 144, 12, 42);
    ctx.beginPath(); ctx.arc(x + 24, 162, 18, Math.PI, 0); ctx.lineTo(x + 42, 144); ctx.lineTo(x + 6, 144); ctx.closePath(); ctx.fill();
  }
  // ANOMALY #0 (96, 120): West Aqueduct Watchfire Brazier
  fillPoly(ctx, [[86, 124], [106, 124], [101, 134], [91, 134]], '#2a1c22');
  if (!brazierOff) {
    paintRadialGlow(ctx, 96, 116, 26, 'rgba(255,214,96,0.85)', 'rgba(255,108,32,0)');
    ctx.fillStyle = '#ff9836'; ctx.beginPath(); ctx.moveTo(89, 124); ctx.quadraticCurveTo(96, 104, 103, 124); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff3b0'; ctx.beginPath(); ctx.moveTo(92, 124); ctx.quadraticCurveTo(96, 112, 100, 124); ctx.closePath(); ctx.fill();
  }
  // ANOMALY #2 (404, 120): East Aqueduct Stone Lantern Turret (crisp & visible inside Seal #3!)
  ctx.fillStyle = '#785058'; ctx.fillRect(393, 112, 22, 22);
  fillPoly(ctx, [[390, 112], [404, 100], [418, 112]], '#a64632');
  if (!eastTurretOff) {
    paintRadialGlow(ctx, 404, 122, 22, 'rgba(255,220,114,0.82)', 'rgba(255,134,38,0)');
    ctx.fillStyle = '#ffdf72'; ctx.fillRect(399, 116, 10, 13);
  } else {
    ctx.fillStyle = '#1b2638'; ctx.fillRect(399, 116, 10, 13);
  }
}

function drawBazaarMasterKilnHearth(ctx, f) {
  const cx = 301;
  paintStuccoWall(ctx, 198, 224, 206, 178, { lit: '#e4caa6', mid: '#ba926c', dark: '#7c5842', ashlarRows: 8, ashlarCols: 6, friezeCol: '#1f5464', friezeY: 14, seed: 512 });
  paintStuccoWall(ctx, 244, 188, 20, 40, { lit: '#d89262', mid: '#a85c38', dark: '#622e1e', cornice: false });
  if (!f.a6) {
    paintRadialGlow(ctx, 254, 182, 22, 'rgba(255,168,72,0.62)', 'rgba(255,118,42,0)');
    ctx.fillStyle = 'rgba(248,212,178,0.56)'; ctx.beginPath(); ctx.arc(254, 176, 9, 0, Math.PI * 2); ctx.arc(262, 166, 7, 0, Math.PI * 2); ctx.fill();
  }
  paintStuccoWall(ctx, 338, 188, 20, 40, { lit: '#d89262', mid: '#a85c38', dark: '#622e1e', cornice: false });
  if (!f.a7) {
    fillPoly(ctx, [[336, 188], [348, 170], [360, 188]], '#e5b242'); fillStrokeCircle(ctx, 348, 168, 3, '#fff0a8');
  } else { ctx.fillStyle = '#3d4c5c'; ctx.fillRect(336, 184, 24, 5); }

  // Sculpted Fired-Brick Beehive Master Kiln Dome with curved brick courses & riveted brass hoops
  const domePath = () => {
    ctx.beginPath(); ctx.moveTo(cx - 64, 366); ctx.bezierCurveTo(cx - 64, 244, cx - 32, 212, cx, 212);
    ctx.bezierCurveTo(cx + 32, 212, cx + 64, 244, cx + 64, 366); ctx.closePath();
  };
  drawSculptedRelief(ctx, domePath, makeLinGrad(ctx, cx - 64, 214, cx + 68, 356, [[0, '#e87e42'], [0.5, '#b64a24'], [1, '#581e16']]), 'rgba(255,224,168,0.45)', 12);
  ctx.save(); domePath(); ctx.clip();
  paintAshlarStonework(ctx, cx - 66, 212, 132, 156, 11, 6, 'rgba(38,14,12,0.28)', null, 519);
  ctx.restore();

  ctx.strokeStyle = '#e6b244'; ctx.lineWidth = 2.6;
  for (const [ry, rw] of [[254, 48], [292, 58], [332, 62]]) {
    ctx.beginPath(); ctx.moveTo(cx - rw, ry); ctx.quadraticCurveTo(cx, ry + 7, cx + rw, ry); ctx.stroke();
  }
  const hot = !f.a10;
  if (hot) paintRadialGlow(ctx, cx, 326, 48, 'rgba(255,214,96,0.78)', 'rgba(255,118,32,0)');
  ctx.fillStyle = hot ? '#ffca4d' : '#1b2636';
  ctx.beginPath(); ctx.arc(cx, 320, 22, Math.PI, 0); ctx.lineTo(cx + 22, 362); ctx.lineTo(cx - 22, 362); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#e8b343'; ctx.lineWidth = 2.4; ctx.stroke();
  if (hot) {
    ctx.fillStyle = '#fff8cf'; ctx.beginPath(); ctx.moveTo(cx - 12, 360); ctx.quadraticCurveTo(cx, 308, cx + 12, 360); ctx.closePath(); ctx.fill();
    // Glowing hearth ember coals spilling across brick apron
    paintRadialGlow(ctx, cx, 368, 28, 'rgba(255,148,48,0.52)', 'rgba(255,88,24,0)');
  } else strokeSegs(ctx, [[cx, 300, cx, 362], [cx - 22, 332, cx + 22, 332]], '#6c7c8e', 1.8);
  paintMajolicaAmphora(ctx, 218, 364, 10, 18, '#237c78', '#ffd84d', true);
  paintMajolicaAmphora(ctx, 384, 364, 10, 18, '#1f5490', '#ffd84d', true);
}

function drawWestBazaarHouse(ctx, f) {
  paintStuccoWall(ctx, 12, 184, 148, 218, { lit: '#f2d8b4', mid: '#d1a278', dark: '#8c6048', sideW: 10, ashlarRows: 8, ashlarCols: 4, quoins: true, friezeCol: '#a6342e', friezeY: 16, seed: 521 });
  paintTerracottaRoof(ctx, 8, 152, 156, 34, 0.45, 'hip', 523);
  paintArchedWindow(ctx, 62, 206, 32, 46, { lit: !f.a4, pointed: true, balcony: true, flowerbox: true });
  paintStripedAwning(ctx, 18, 294, 134, 24, '#b8342e', '#f2cf7e', 8);
  for (const jx of (f.a15 ? [42, 126] : [42, 84, 126])) paintMajolicaAmphora(ctx, jx, 336, 6.5, 11, '#267e78', '#ffe078', false);
  ctx.fillStyle = '#1b1116'; ctx.beginPath(); ctx.arc(84, 370, 32, Math.PI, 0); ctx.lineTo(116, 402); ctx.lineTo(52, 402); ctx.closePath(); ctx.fill();
  paintRadialGlow(ctx, 84, 380, 36, 'rgba(255,178,72,0.36)', 'rgba(242,124,38,0)');
}

function drawEastBazaarGallery(ctx, f) {
  drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.arc(516, 184, 62, Math.PI, 0); ctx.closePath(); },
    makeLinGrad(ctx, 456, 114, 578, 182, [[0, '#6ec8ba'], [0.55, '#2b7a78'], [1, '#10363c']]), 'rgba(220,250,240,0.44)', 10);
  strokeSegs(ctx, [[516, 122, 516, 98]], '#ffd84d', 2.2);
  fillPoly(ctx, [[516, 100], [542, 108], [516, 116]], f.a3 ? '#d94240' : '#2ab8a4');
  paintStuccoWall(ctx, 444, 184, 148, 218, { lit: '#f0d8b6', mid: '#c69e7c', dark: '#825c48', sideW: -10, ashlarRows: 8, ashlarCols: 4, quoins: true, friezeCol: '#20587c', friezeY: 14, seed: 541 });
  paintArchedWindow(ctx, 510, 206, 32, 44, { lit: !f.a9, pointed: true, shuttersOpen: !f.a9, shuttersClosed: Boolean(f.a9), balcony: true });
  paintHeraldicBanner(ctx, 526, 294, 42, 68, '#962834', f.a11 ? 'amphora' : 'crown');
}

function drawBazaarQuayAndHarbor(ctx, w, h, f) {
  // Carved Stone Bazaar Parapet Wall with recessed arcade arches & draped Persian carpets (zero blank strip!)
  fillLinearGradientRect(ctx, 0, 398, w, 46, [[0, '#dfd0b4'], [0.55, '#a88c6c'], [1, '#685442']]);
  paintAshlarStonework(ctx, 0, 402, w, 40, 2, 12, 'rgba(38,26,20,0.25)', 'rgba(255,244,222,0.32)', 555);
  // Draped woven crimson & turquoise bazaar carpets hanging naturally over parapet balustrade
  for (const [rx, col] of [[24, '#9a2832'], [184, '#1c5478'], [382, '#9a2832'], [554, '#246c64']]) {
    ctx.fillStyle = col; ctx.fillRect(rx, 400, 32, 34);
    ctx.strokeStyle = '#e5b244'; ctx.lineWidth = 1.3; ctx.strokeRect(rx + 3, 403, 26, 28);
    drawFourPointStar(ctx, rx + 16, 417, 6, '#ffe078');
  }
  // Potted Mediterranean fan palms flanking the terrace parapet
  drawBotanicalCluster(ctx, 22, 398, 20, 14, '#154434', '#276e4e', '#4ea874', 561);
  drawBotanicalCluster(ctx, 578, 398, 20, 14, '#154434', '#276e4e', '#4ea874', 563);

  fillLinearGradientRect(ctx, 0, 444, 374, h - 444, [[0, '#5a4942'], [0.5, '#3b302e'], [1, '#221b1d']]);
  const segs = [];
  for (let py = 458; py < h; py += 22) segs.push([0, py, 368, py]);
  for (let px = 36; px < 360; px += 46) segs.push([px, 444, px - 28, h]);
  strokeSegs(ctx, segs, 'rgba(255,236,198,0.14)', 1);

  paintCanalWater(ctx, 346, 444, w - 346, h - 444, '#1b4a62', '#13354c', '#091a2a', [
    { x: 416, w: 34, h: 98, col: '#f2a84a', alpha: 0.34 },
    { x: 492, w: 48, h: 112, col: f.a14 ? '#6e849c' : '#ffcf66', alpha: 0.36 },
    { x: 556, w: 28, h: 92, col: '#d96e42', alpha: 0.28 },
  ], 588);
  fillLinearGradientRect(ctx, 342, 434, 14, h - 434, [[0, '#d8c2a0'], [0.6, '#8c745a'], [1, '#3d3028']], true);
  paintMooringPole(ctx, 366, 432, 498, '#b8322c', true);
}

function drawBazaarPotteryStall(ctx, cx, cy, rubyVariant) {
  drawSculptedRelief(ctx, () => { drawRoundedRectPath(ctx, cx - 56, cy + 16, 112, 34, 4); }, '#5a3622', '#c89a56', 8);
  ctx.fillStyle = '#1b477c'; ctx.fillRect(cx - 50, cy + 18, 100, 16);
  ctx.fillStyle = '#e5b242'; ctx.fillRect(cx - 50, cy + 32, 100, 3);
  paintMajolicaAmphora(ctx, cx - 32, cy + 4, 9, 17, '#1d5894', '#ffd84d', true);
  paintMajolicaAmphora(ctx, cx + 34, cy + 6, 8.5, 15, '#d48d2a', '#fff0c4', true);
  paintMajolicaAmphora(ctx, cx, cy - 4, 15, 28, rubyVariant ? '#c8343c' : '#26a094', '#ffd84d', true);
  if (!rubyVariant) paintMajolicaAmphora(ctx, cx + 18, cy + 8, 6.5, 12, '#e6b242', '#fff4be', false);
}

function drawCalderaSpiceFelucca(ctx, cx, cy, plainSailVariant) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,14,24,0.48)'; ctx.beginPath(); ctx.ellipse(cx, cy + 24, 72, 11, 0, 0, Math.PI * 2); ctx.fill();
  strokeSegs(ctx, [[cx - 8, cy + 4, cx - 2, cy - 66], [cx - 44, cy - 12, cx + 38, cy - 70]], '#5a321a', 3.2);
  strokeSegs(ctx, [[cx - 2, cy - 64, cx - 48, cy - 8], [cx - 2, cy - 64, cx + 52, cy - 10]], 'rgba(240,212,164,0.55)', 1.1);

  const sailPath = () => {
    ctx.beginPath(); ctx.moveTo(cx - 40, cy - 12); ctx.quadraticCurveTo(cx - 2, cy - 52, cx + 36, cy - 68);
    ctx.quadraticCurveTo(cx + 24, cy - 26, cx + 28, cy - 6); ctx.quadraticCurveTo(cx - 6, cy - 8, cx - 40, cy - 12); ctx.closePath();
  };
  drawSculptedRelief(ctx, sailPath, makeLinGrad(ctx, cx - 38, cy - 64, cx + 34, cy - 6,
    [[0, plainSailVariant ? '#f2e5cb' : '#f7d586'], [0.55, plainSailVariant ? '#cbb48e' : '#de9836'], [1, plainSailVariant ? '#846d50' : '#964c1e']]), 'rgba(255,248,224,0.52)', 8);

  if (!plainSailVariant) {
    ctx.save(); sailPath(); ctx.clip();
    ctx.fillStyle = '#a42c34'; ctx.fillRect(cx - 44, cy - 25, 90, 9);
    ctx.fillStyle = '#1a497e'; ctx.fillRect(cx - 44, cy - 45, 90, 7);
    ctx.restore();
    drawFourPointStar(ctx, cx + 2, cy - 33, 9.5, '#ffe880');
  } else {
    strokeSegs(ctx, [[cx - 12, cy - 36, cx - 8, cy - 10], [cx + 8, cy - 50, cx + 12, cy - 8]], 'rgba(92,72,52,0.34)', 1);
  }

  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(cx - 60, cy - 8); ctx.quadraticCurveTo(cx - 44, cy + 5, cx, cy + 5);
    ctx.quadraticCurveTo(cx + 46, cy + 5, cx + 64, cy - 12); ctx.quadraticCurveTo(cx + 48, cy + 20, cx + 20, cy + 19);
    ctx.lineTo(cx - 26, cy + 19); ctx.quadraticCurveTo(cx - 52, cy + 17, cx - 60, cy - 8); ctx.closePath();
  }, makeLinGrad(ctx, cx, cy - 6, cx, cy + 20, [[0, '#8a4224'], [0.55, '#461e16'], [1, '#1a0b0c']]), '#e8b343', 9);
  paintHangingLantern(ctx, cx + 46, cy - 18, 0.86, !plainSailVariant, 10);
  ctx.restore();
}
