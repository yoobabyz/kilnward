// Painterly Mediterranean Majolica illustration engine: weathered stucco facades, barrel-tiled roofs,
// arched windows with shutters & flowerboxes, billowing awnings, amphorae, water reflections & artisans.

function paintScenicSky(ctx, w, skyH, mood, seed) {
  const palettes = {
    venetian: [[0, '#0c1c3e'], [0.36, '#1a3a6c'], [0.68, '#4a5a80'], [0.89, '#c27b52'], [1, '#f0b872']],
    bazaar: [[0, '#160d28'], [0.34, '#3a1b44'], [0.64, '#7d2e42'], [0.87, '#d4623b'], [1, '#f5a954']],
    amalfi: [[0, '#164d84'], [0.42, '#2d7db3'], [0.76, '#7cb8cf'], [0.93, '#e6c58a'], [1, '#f8deb0']],
    tuscan: [[0, '#2a2852'], [0.34, '#663c5e'], [0.66, '#b85b42'], [0.88, '#ea9848'], [1, '#fad178']],
    moorish: [[0, '#091f2e'], [0.42, '#133e50'], [0.76, '#1f646c'], [0.94, '#56948a'], [1, '#98c4aa']],
    astral: [[0, '#070f28'], [0.4, '#102454'], [0.78, '#1b3e7c'], [1, '#285692']],
  };
  fillLinearGradientRect(ctx, 0, 0, w, skyH, palettes[mood] || palettes.venetian);
  const rng = new SeededRng(seed || 103);
  if (mood !== 'amalfi') {
    const n = mood === 'astral' ? 48 : 26;
    for (let i = 0; i < n; i++) {
      const sx = rng.range(18, w - 18), sy = rng.range(26, skyH * 0.56);
      if (i % 5 === 0) drawFourPointStar(ctx, sx, sy, rng.range(2.2, 3.6), 'rgba(255,238,176,0.85)');
      else fillStrokeCircle(ctx, sx, sy, rng.range(0.8, 1.6), `rgba(255,244,212,${rng.range(0.32, 0.78).toFixed(2)})`);
    }
  }
  const gc = mood === 'bazaar' ? 'rgba(255,148,68,0.36)' : mood === 'moorish' ? 'rgba(136,232,214,0.24)' : 'rgba(255,214,134,0.34)';
  paintRadialGlow(ctx, w * 0.5, skyH * 0.88, w * 0.48, gc, 'rgba(255,180,100,0)');
  if (mood !== 'astral') {
    const cTop = mood === 'bazaar' ? 'rgba(248,186,152,0.44)' : mood === 'amalfi' ? 'rgba(255,250,236,0.78)' : 'rgba(220,230,246,0.52)';
    const cBot = mood === 'bazaar' ? 'rgba(116,44,62,0.48)' : mood === 'amalfi' ? 'rgba(148,182,206,0.46)' : 'rgba(72,82,118,0.45)';
    for (let i = 0; i < 3; i++) {
      paintCumulusCloud(ctx, 86 + i * 212 + rng.range(-26, 26), 68 + (i % 2) * 34 + rng.range(-8, 10), 42 + (i === 1 ? 14 : 0), cTop, cBot);
    }
  }
}

function paintCumulusCloud(ctx, cx, cy, s, topCol, botCol) {
  ctx.fillStyle = makeLinGrad(ctx, cx, cy - s * 0.55, cx, cy + s * 0.3, [[0, topCol], [0.62, botCol], [1, 'rgba(245,180,118,0.36)']]);
  ctx.beginPath();
  ctx.moveTo(cx - s * 1.1, cy + s * 0.2);
  ctx.bezierCurveTo(cx - s * 1.05, cy - s * 0.25, cx - s * 0.55, cy - s * 0.38, cx - s * 0.3, cy - s * 0.16);
  ctx.bezierCurveTo(cx - s * 0.15, cy - s * 0.56, cx + s * 0.38, cy - s * 0.54, cx + s * 0.45, cy - s * 0.16);
  ctx.bezierCurveTo(cx + s * 0.88, cy - s * 0.28, cx + s * 1.15, cy + s * 0.04, cx + s * 0.96, cy + s * 0.24);
  ctx.closePath();
  ctx.fill();
}

function paintDistantHorizonRidge(ctx, w, baseY, peakY, colNear, colFar, seed) {
  const rng = new SeededRng(seed || 81);
  for (const [col, step, amp, off, shift] of [[colFar, 48, 0.42, 0.32, 0], [colNear, 36, 0.28, 0.58, 8]]) {
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, baseY + shift);
    for (let x = 0; x <= w; x += step) {
      const wv = (shift === 0 ? Math.sin(x * 0.012 + seed) * (baseY - peakY) * amp + Math.cos(x * 0.029) * 14 : Math.cos(x * 0.015 + seed * 0.7) * (baseY - peakY) * amp + rng.range(-4, 4));
      ctx.lineTo(x, peakY + (baseY - peakY) * off + wv);
    }
    ctx.lineTo(w, baseY + 34);
    ctx.lineTo(0, baseY + 34);
    ctx.closePath();
    ctx.fill();
  }
}

function paintStuccoWall(ctx, x, y, w, h, opts) {
  const o = opts || {};
  const lit = o.lit || '#f3dfc0', mid = o.mid || '#d8b68c', dark = o.dark || '#997554';
  const sideW = o.sideW || 0, seed = o.seed || Math.round(x * 3 + y), rng = new SeededRng(seed);
  ctx.save();
  ctx.shadowColor = 'rgba(8,10,20,0.52)'; ctx.shadowBlur = 12; ctx.shadowOffsetX = 4; ctx.shadowOffsetY = 5;
  ctx.fillStyle = makeLinGrad(ctx, x, y, x + w, y + h * 0.35, [[0, lit], [0.55, mid], [1, dark]]);
  ctx.fillRect(x, y, w, h);
  ctx.shadowColor = 'transparent';

  if (sideW !== 0) {
    const sw = Math.abs(sideW), sx = sideW > 0 ? x + w : x, ex = sideW > 0 ? x + w + sw : x - sw;
    const sg = makeLinGrad(ctx, sx, y, ex, y, [[0, dark], [1, '#3b2c2a']]);
    fillPoly(ctx, [[sx, y], [ex, y + Math.min(14, sw * 0.55)], [ex, y + h], [sx, y + h]], sg);
  }

  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  for (let i = 0; i < 14; i++) {
    paintRadialGlow(ctx, x + rng.range(0, w), y + rng.range(0, h), rng.range(12, 34),
      i % 2 === 0 ? 'rgba(255,246,224,0.11)' : 'rgba(68,38,28,0.09)', 'rgba(0,0,0,0)');
  }
  if (o.ashlarRows) paintAshlarStonework(ctx, x, y, w, h, o.ashlarRows, o.ashlarCols || 4, 'rgba(42,28,24,0.18)', 'rgba(255,248,230,0.25)', seed + 5);
  fillLinearGradientRect(ctx, x, y + h - 28, w, 28, [[0, 'rgba(18,20,32,0)'], [1, 'rgba(14,18,28,0.34)']]);
  if (o.friezeCol) {
    const fy = y + (o.friezeY !== undefined ? o.friezeY : 16);
    ctx.fillStyle = o.friezeCol; ctx.fillRect(x, fy, w, 7);
    for (let dx = x + 6; dx < x + w - 4; dx += 12) {
      fillPoly(ctx, [[dx, fy + 1], [dx + 4, fy + 3.5], [dx, fy + 6], [dx - 4, fy + 3.5]], 'rgba(255,224,134,0.85)');
    }
  }
  if (o.quoins) {
    for (let qy = y + 8; qy < y + h - 10; qy += 22) {
      ctx.fillStyle = 'rgba(255,246,228,0.32)'; ctx.fillRect(x, qy, 10, 10); ctx.fillRect(x, qy + 11, 6, 10);
      ctx.fillStyle = 'rgba(40,26,20,0.24)'; ctx.fillRect(x + w - 10, qy, 10, 10); ctx.fillRect(x + w - 6, qy + 11, 6, 10);
    }
  }
  ctx.restore();

  if (o.cornice !== false) {
    ctx.fillStyle = 'rgba(18,12,16,0.32)'; ctx.fillRect(x - 2, y + 6, w + 4, 6);
    fillLinearGradientRect(ctx, x - 4, y - 2, w + 8, 8, [[0, '#fff4dc'], [0.55, lit], [1, dark]]);
    ctx.fillStyle = 'rgba(255,242,214,0.45)';
    for (let dx = x + 2; dx < x + w - 4; dx += 9) ctx.fillRect(dx, y + 6, 4.5, 3.5);
  }
  ctx.restore();
}

function paintTerracottaRoof(ctx, x, y, w, h, peakRatio, style, seed) {
  const rng = new SeededRng(seed || 211), px = x + w * (peakRatio !== undefined ? peakRatio : 0.5);
  ctx.save();
  ctx.fillStyle = 'rgba(12,8,16,0.45)'; ctx.fillRect(x + 4, y + h, w - 8, 8);
  const pts = style === 'hip' ? [[x - 6, y + h], [x + w * 0.16, y], [x + w * 0.84, y], [x + w + 6, y + h]]
    : style === 'slopeLeft' ? [[x - 6, y + h], [x + w * 0.18, y], [x + w + 4, y], [x + w + 4, y + h]]
    : style === 'slopeRight' ? [[x - 4, y], [x + w * 0.82, y], [x + w + 6, y + h], [x - 4, y + h]]
    : [[x - 6, y + h], [px, y], [x + w + 6, y + h]];
  const path = () => {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
  };
  drawSculptedRelief(ctx, path, makeLinGrad(ctx, x, y, x + w * 0.65, y + h, [[0, '#e3774c'], [0.5, '#b64629'], [1, '#6c2216']]), 'rgba(255,224,184,0.45)', 9);
  ctx.save(); path(); ctx.clip();
  const rows = Math.max(3, Math.round(h / 9)), rowH = h / rows, tw = 13;
  for (let r = 0; r < rows; r++) {
    const ry = y + r * rowH, off = (r % 2) * (tw * 0.5);
    for (let tx = x - 8 + off; tx < x + w + 10; tx += tw) {
      const sh = rng.range(-18, 22);
      ctx.fillStyle = `rgb(${clampVal(184 + sh, 110, 232)},${clampVal(78 + sh * 0.6, 40, 138)},${clampVal(48 + sh * 0.4, 24, 90)})`;
      ctx.beginPath(); ctx.moveTo(tx, ry); ctx.lineTo(tx + tw - 1, ry); ctx.lineTo(tx + tw - 1, ry + rowH - 2);
      ctx.arc(tx + (tw - 1) * 0.5, ry + rowH - 2, (tw - 1) * 0.5, 0, Math.PI); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(48,16,12,0.36)'; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.fillStyle = 'rgba(255,224,184,0.24)'; ctx.fillRect(tx + 1.5, ry + 1, 2.5, rowH * 0.62);
    }
  }
  ctx.restore(); ctx.restore();
}

function paintArchedWindow(ctx, x, y, w, h, opts) {
  const o = opts || {}, cx = x + w * 0.5, ar = w * 0.5, ay = y + ar;
  ctx.save();
  ctx.fillStyle = 'rgba(24,16,20,0.34)'; ctx.fillRect(x - 4, y + h + 1, w + 8, 5);
  const archPath = (p) => {
    ctx.beginPath();
    if (o.pointed) {
      ctx.moveTo(x - p, y + h + p); ctx.lineTo(x - p, ay + 3);
      ctx.quadraticCurveTo(x - p, y - p, cx, y - p - 3);
      ctx.quadraticCurveTo(x + w + p, y - p, x + w + p, ay + 3); ctx.lineTo(x + w + p, y + h + p);
    } else {
      ctx.arc(cx, ay, ar + p, Math.PI, 0); ctx.lineTo(x + w + p, y + h + p); ctx.lineTo(x - p, y + h + p);
    }
    ctx.closePath();
  };
  archPath(3); ctx.fillStyle = o.frameCol || '#efe2c8'; ctx.fill();
  ctx.strokeStyle = 'rgba(72,52,38,0.45)'; ctx.lineWidth = 1; ctx.stroke();

  if (o.lit !== false && !o.shuttersClosed) {
    paintRadialGlow(ctx, cx, y + h * 0.55, Math.max(w, h) * 1.05, 'rgba(255,208,108,0.36)', 'rgba(255,158,42,0)');
    archPath(0); ctx.fillStyle = makeLinGrad(ctx, x, y, x, y + h, [[0, '#fff5c2'], [0.58, '#f3aa3a'], [1, '#a94c18']]); ctx.fill();
  } else {
    archPath(0); ctx.fillStyle = makeLinGrad(ctx, x, y, x, y + h, [[0, '#1d324c'], [1, '#0e1a2b']]); ctx.fill();
  }
  if (!o.shuttersClosed) {
    ctx.save(); archPath(0); ctx.clip();
    if (o.lit !== false) {
      ctx.fillStyle = 'rgba(128,48,22,0.25)'; ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + w * 0.36, y + h * 0.45, x, y + h); ctx.closePath(); ctx.fill();
    }
    strokeSegs(ctx, [[cx, y, cx, y + h], [x, y + h * 0.52, x + w, y + h * 0.52]], 'rgba(42,24,18,0.68)', 1.4);
    ctx.restore();
  }

  const sc = o.shutterCol || '#2b6a64', sd = o.shutterDark || '#17423e';
  if (o.shuttersClosed) {
    ctx.fillStyle = sc; ctx.fillRect(x + 1, ay - 2, w * 0.5 - 1.5, h - ar + 2); ctx.fillRect(cx + 0.5, ay - 2, w * 0.5 - 1.5, h - ar + 2);
    const segs = [];
    for (let ly = ay + 3; ly < y + h - 2; ly += 4.5) { segs.push([x + 3, ly, cx - 2, ly], [cx + 2, ly, x + w - 3, ly]); }
    strokeSegs(ctx, segs, sd, 1.1);
  } else if (o.shuttersOpen) {
    const sw = Math.max(7, w * 0.34);
    for (const sx of [x - sw - 2, x + w + 2]) {
      ctx.fillStyle = 'rgba(12,10,18,0.34)'; ctx.fillRect(sx + 2, ay + 1, sw, h - ar + 2);
      ctx.fillStyle = sc; ctx.fillRect(sx, ay - 1, sw, h - ar + 2);
      ctx.strokeStyle = sd; ctx.lineWidth = 0.9; ctx.strokeRect(sx, ay - 1, sw, h - ar + 2);
      const segs = [];
      for (let ly = ay + 3; ly < y + h - 1; ly += 4.2) segs.push([sx + 1.5, ly, sx + sw - 1.5, ly]);
      strokeSegs(ctx, segs, sd, 0.9);
    }
  }
  ctx.fillStyle = '#e7d5b4'; ctx.fillRect(x - 4, y + h - 2, w + 8, 4.5);
  if (o.balcony) {
    const bx = x - 8, bw = w + 16, by = y + h - 8, segs = [];
    ctx.strokeStyle = '#1b161c'; ctx.lineWidth = 1.6; ctx.strokeRect(bx, by, bw, 16);
    for (let rx = bx + 5; rx < bx + bw - 3; rx += 6) segs.push([rx, by, rx, by + 16]);
    strokeSegs(ctx, segs, '#1b161c', 1.6);
    ctx.fillStyle = '#d4c19e'; ctx.fillRect(bx - 3, by + 16, bw + 6, 4);
  }
  if (o.flowerbox) {
    const fy = y + h - 1;
    ctx.fillStyle = '#b44a2d'; ctx.fillRect(x - 3, fy, w + 6, 8);
    drawBotanicalCluster(ctx, cx, fy - 2, w * 0.56, 7.5, '#17483c', '#2b785f', '#52ad82', Math.round(x + y));
    for (const dx of [-w * 0.34, -w * 0.08, w * 0.18, w * 0.36]) {
      fillStrokeCircle(ctx, cx + dx, fy - 4 + (dx > 0 ? 1.5 : -1), 2.8, o.bloomCol || '#e84855', '#fff0c4', 0.5);
    }
  }
  ctx.restore();
}

function paintStripedAwning(ctx, x, y, w, h, colA, colB, stripes) {
  const n = stripes || 7, sw = w / n;
  ctx.save();
  fillPoly(ctx, [[x + 2, y + h], [x + w - 2, y + h], [x + w - 6, y + h + 16], [x + 6, y + h + 16]], 'rgba(12,8,16,0.42)');
  for (let i = 0; i < n; i++) {
    const sx = x + i * sw, tx = x + 6 + (i * (w - 12)) / n, tw = (w - 12) / n, col = i % 2 === 0 ? colA : colB;
    fillPoly(ctx, [[tx, y], [tx + tw + 0.6, y], [sx + sw + 0.6, y + h], [sx, y + h]], col);
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(sx + sw * 0.5, y + h, sw * 0.5, 0, Math.PI); ctx.fill();
  }
  fillLinearGradientRect(ctx, x, y, w, h + 6, [[0, 'rgba(255,248,224,0.24)'], [0.65, 'rgba(0,0,0,0.06)'], [1, 'rgba(18,10,14,0.36)']]);
  strokeSegs(ctx, [[x + 4, y, x + w - 4, y]], '#e5b248', 1.4);
  ctx.restore();
}

function paintMajolicaAmphora(ctx, cx, cy, rx, ry, glazeCol, trimCol, handles) {
  ctx.save();
  ctx.fillStyle = 'rgba(10,8,16,0.46)'; ctx.beginPath(); ctx.ellipse(cx, cy + ry * 0.68, rx * 0.92, rx * 0.32, 0, 0, Math.PI * 2); ctx.fill();
  if (handles !== false) {
    ctx.strokeStyle = trimCol || '#e8b343'; ctx.lineWidth = Math.max(1.6, rx * 0.19);
    for (const d of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(cx + d * rx * 0.36, cy - ry * 0.68);
      ctx.bezierCurveTo(cx + d * rx * 1.35, cy - ry * 0.62, cx + d * rx * 1.32, cy - ry * 0.05, cx + d * rx * 0.72, cy + ry * 0.02);
      ctx.stroke();
    }
  }
  const bg = ctx.createRadialGradient(cx - rx * 0.34, cy - ry * 0.18, 1.5, cx, cy, ry * 0.96);
  bg.addColorStop(0, '#fff9e6'); bg.addColorStop(0.28, glazeCol); bg.addColorStop(0.84, glazeCol); bg.addColorStop(1, '#141222');
  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(cx - rx * 0.36, cy - ry * 0.84); ctx.lineTo(cx + rx * 0.36, cy - ry * 0.84);
    ctx.quadraticCurveTo(cx + rx * 0.34, cy - ry * 0.5, cx + rx * 0.96, cy - ry * 0.14);
    ctx.bezierCurveTo(cx + rx * 1.05, cy + ry * 0.34, cx + rx * 0.48, cy + ry * 0.56, cx + rx * 0.48, cy + ry * 0.68);
    ctx.lineTo(cx - rx * 0.48, cy + ry * 0.68);
    ctx.bezierCurveTo(cx - rx * 0.48, cy + ry * 0.56, cx - rx * 1.05, cy + ry * 0.34, cx - rx * 0.96, cy - ry * 0.14);
    ctx.quadraticCurveTo(cx - rx * 0.34, cy - ry * 0.5, cx - rx * 0.36, cy - ry * 0.84); ctx.closePath();
  }, bg, 'rgba(255,246,224,0.42)', 7);
  ctx.fillStyle = trimCol || '#ffd84d';
  ctx.fillRect(cx - rx * 0.86, cy - ry * 0.08, rx * 1.72, Math.max(2.5, ry * 0.14));
  ctx.fillRect(cx - rx * 0.52, cy - ry * 0.9, rx * 1.04, Math.max(2.6, ry * 0.14));
  ctx.fillStyle = 'rgba(255,252,240,0.58)'; ctx.beginPath(); ctx.ellipse(cx - rx * 0.34, cy - ry * 0.18, rx * 0.18, ry * 0.24, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintHangingLantern(ctx, x, y, s, lit, chainLen) {
  ctx.save();
  strokeSegs(ctx, [[x, y - (chainLen !== undefined ? chainLen : 18), x, y - 10 * s]], '#3a2a1e', 1.6);
  if (lit) paintRadialGlow(ctx, x, y, 34 * s, 'rgba(255,222,114,0.68)', 'rgba(255,148,38,0)');
  ctx.fillStyle = '#c89236'; ctx.beginPath(); ctx.moveTo(x - 9 * s, y - 7 * s);
  ctx.quadraticCurveTo(x, y - 16 * s, x + 9 * s, y - 7 * s); ctx.closePath(); ctx.fill();
  const lg = ctx.createRadialGradient(x, y, 1, x, y, 10 * s);
  lg.addColorStop(0, lit ? '#fffbe0' : '#3a4c60'); lg.addColorStop(0.65, lit ? '#ffbe42' : '#1f2e40'); lg.addColorStop(1, lit ? '#c46418' : '#121c28');
  fillPoly(ctx, [[x - 7.5 * s, y - 7 * s], [x + 7.5 * s, y - 7 * s], [x + 5.5 * s, y + 9 * s], [x - 5.5 * s, y + 9 * s]], lg, '#4c3218', 1.2);
  strokeSegs(ctx, [[x, y - 7 * s, x, y + 9 * s]], '#4c3218', 1.2);
  fillPoly(ctx, [[x - 5 * s, y + 9 * s], [x + 5 * s, y + 9 * s], [x, y + 15 * s]], '#b47a28');
  ctx.restore();
}

function paintCanalWater(ctx, x, y, w, h, topCol, midCol, botCol, reflections, seed) {
  ctx.save();
  fillLinearGradientRect(ctx, x, y, w, h, [[0, topCol], [0.42, midCol], [1, botCol]]);
  fillLinearGradientRect(ctx, x, y, w, 16, [[0, 'rgba(6,12,22,0.56)'], [1, 'rgba(6,12,22,0)']]);
  const rng = new SeededRng(seed || 612);
  for (const r of reflections || []) {
    const rw = r.w || 28, rh = r.h || Math.min(h - 14, 118);
    ctx.fillStyle = r.col || 'rgba(255,206,112,0.38)';
    for (let dy = 4; dy < rh; dy += 4.5) {
      const ratio = 1 - dy / rh, sw = rw * (0.55 + ratio * 0.65) + rng.range(-4, 4);
      ctx.globalAlpha = ratio * (r.alpha || 0.34);
      ctx.fillRect(r.x - sw * 0.5 + Math.sin(dy * 0.28 + r.x * 0.1) * (2.5 + (1 - ratio) * 7), y + dy, sw, 2.6);
    }
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < 48; i++) {
    const wy = y + 8 + (i / 48) * (h - 16), wx = x + rng.range(10, w - 68), wl = rng.range(22, 74);
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(255,232,174,0.22)' : 'rgba(138,220,224,0.16)';
    ctx.lineWidth = i % 4 === 0 ? 1.6 : 1;
    ctx.beginPath(); ctx.moveTo(wx, wy); ctx.quadraticCurveTo(wx + wl * 0.5, wy - 1.6, wx + wl, wy); ctx.stroke();
  }
  ctx.restore();
}

function paintCypressSpire(ctx, x, baseY, h, w, colDark, colLit, seed) {
  const rng = new SeededRng(seed || 33);
  ctx.save();
  ctx.fillStyle = '#3b281c'; ctx.fillRect(x - 2.2, baseY - 12, 4.4, 14);
  ctx.fillStyle = makeLinGrad(ctx, x - w, baseY - h, x + w, baseY, [[0, colLit || '#3f8464'], [0.55, colDark || '#184436'], [1, '#0c2420']]);
  ctx.beginPath(); ctx.moveTo(x, baseY - h);
  ctx.bezierCurveTo(x + w * 0.55, baseY - h * 0.72, x + w * 0.82, baseY - h * 0.25, x + w * 0.42, baseY - 8);
  ctx.lineTo(x - w * 0.42, baseY - 8);
  ctx.bezierCurveTo(x - w * 0.82, baseY - h * 0.25, x - w * 0.55, baseY - h * 0.72, x, baseY - h);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(148,214,162,0.22)';
  for (let i = 0; i < 8; i++) {
    const t = rng.range(0.15, 0.85);
    ctx.beginPath(); ctx.ellipse(x - w * 0.22 * Math.sin(t * Math.PI), baseY - h * t, 3.2, 5.2, -0.25, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function paintMooringPole(ctx, x, topY, botY, stripeCol, hasCap) {
  ctx.save();
  const pw = 9;
  ctx.fillStyle = '#f2e4c8'; ctx.fillRect(x - pw * 0.5, topY, pw, botY - topY);
  ctx.save(); ctx.beginPath(); ctx.rect(x - pw * 0.5, topY, pw, botY - topY); ctx.clip();
  for (let sy = topY - 8; sy < botY + 12; sy += 13) {
    fillPoly(ctx, [[x - pw, sy], [x + pw, sy + 7], [x + pw, sy + 13], [x - pw, sy + 6]], stripeCol || '#b8322c');
  }
  fillLinearGradientRect(ctx, x - pw * 0.5, topY, pw, botY - topY, [[0, 'rgba(255,252,236,0.28)'], [0.65, 'rgba(0,0,0,0)'], [1, 'rgba(14,10,18,0.46)']], true);
  ctx.restore();
  if (hasCap !== false) fillStrokeCircle(ctx, x, topY - 1, 5.2, '#e8b648', '#523414', 1);
  ctx.restore();
}

function paintHeraldicBanner(ctx, cx, topY, w, h, clothCol, emblemType) {
  ctx.save();
  strokeSegs(ctx, [[cx - w * 0.62, topY, cx + w * 0.62, topY]], '#e5b246', 2.4);
  fillStrokeCircle(ctx, cx - w * 0.62, topY, 2.8, '#ffe280');
  fillStrokeCircle(ctx, cx + w * 0.62, topY, 2.8, '#ffe280');
  const cg = makeLinGrad(ctx, cx - w * 0.5, topY, cx + w * 0.5, topY + h, [[0, clothCol], [0.55, clothCol], [1, '#341016']]);
  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(cx - w * 0.5, topY + 2); ctx.lineTo(cx + w * 0.5, topY + 2);
    ctx.lineTo(cx + w * 0.5, topY + h - 14); ctx.lineTo(cx, topY + h); ctx.lineTo(cx - w * 0.5, topY + h - 14); ctx.closePath();
  }, cg, '#e5b246', 8);
  ctx.strokeStyle = 'rgba(255,224,134,0.65)'; ctx.lineWidth = 1.1; ctx.strokeRect(cx - w * 0.5 + 4, topY + 6, w - 8, h - 22);
  const ey = topY + h * 0.44;
  ctx.fillStyle = '#ffe588'; ctx.strokeStyle = '#ffe588'; ctx.lineWidth = 2.2;
  if (emblemType === 'key') {
    ctx.beginPath(); ctx.arc(cx, ey - 8, 6.2, 0, Math.PI * 2); ctx.stroke();
    strokeSegs(ctx, [[cx, ey - 2, cx, ey + 15], [cx, ey + 9, cx + 6.5, ey + 9], [cx, ey + 14, cx + 5, ey + 14]], '#ffe588', 2.2);
  } else if (emblemType === 'crescent') {
    ctx.beginPath(); ctx.arc(cx - 2, ey, 10, 0.4, Math.PI * 2 - 0.4); ctx.arc(cx + 4, ey - 1, 7.6, Math.PI * 2 - 0.6, 0.6, true); ctx.closePath(); ctx.fill();
  } else if (emblemType === 'amphora') {
    ctx.beginPath(); ctx.ellipse(cx, ey + 3, 7, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 3.5, ey - 10, 7, 6); ctx.fillRect(cx - 5.5, ey - 12, 11, 2.5);
  } else if (emblemType === 'crown') {
    fillPoly(ctx, [[cx - 10, ey + 7], [cx - 11, ey - 6], [cx - 4, ey + 1], [cx, ey - 9], [cx + 4, ey + 1], [cx + 11, ey - 6], [cx + 10, ey + 7]], '#ffe588');
  } else {
    drawFourPointStar(ctx, cx, ey, 11.5, '#ffe588'); fillStrokeCircle(ctx, cx, ey, 3.6, '#fff7cc');
  }
  ctx.restore();
}

function paintIllustratedArtisan(ctx, cx, footY, s, opts) {
  const o = opts || {}, rc = o.robeCol || '#9e3426', dir = o.facing || 1;
  ctx.save(); ctx.translate(cx, footY); ctx.scale(s, s);
  ctx.fillStyle = 'rgba(10,8,16,0.48)'; ctx.beginPath(); ctx.ellipse(0, 0, 20, 5.5, 0, 0, Math.PI * 2); ctx.fill();
  drawSculptedRelief(ctx, () => {
    ctx.beginPath(); ctx.moveTo(-16, -2); ctx.bezierCurveTo(-19, -24, -13, -44, -6, -52);
    ctx.lineTo(8, -52); ctx.bezierCurveTo(15, -42, 18, -22, 15, -2); ctx.closePath();
  }, makeLinGrad(ctx, -16, -54, 16, 0, [[0, rc], [0.65, '#4c1816'], [1, '#260d10']]), 'rgba(255,224,178,0.36)', 7);
  ctx.strokeStyle = 'rgba(255,220,170,0.25)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-5, -42); ctx.quadraticCurveTo(-8, -22, -7, -4); ctx.moveTo(3, -42); ctx.quadraticCurveTo(6, -20, 5, -4); ctx.stroke();
  ctx.fillStyle = '#e5b244'; ctx.fillRect(-12, -31, 24, 4.5);
  ctx.fillStyle = o.mantleCol || '#1f5e66';
  ctx.beginPath(); ctx.moveTo(-14, -44); ctx.quadraticCurveTo(0, -56, 14, -44); ctx.quadraticCurveTo(12, -32, 0, -35); ctx.quadraticCurveTo(-12, -32, -14, -44); ctx.closePath(); ctx.fill();
  fillStrokeCircle(ctx, 0, -61, 8.8, '#e8b992', 'rgba(255,242,218,0.45)', 0.9);
  if (o.beard !== false) { ctx.fillStyle = '#eee6d6'; ctx.beginPath(); ctx.arc(dir * 2.5, -57, 6.2, 0.08, Math.PI - 0.08); ctx.fill(); }
  if (o.turban) {
    drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(0, -69, 11.5, 6.5, -0.08 * dir, 0, Math.PI * 2); }, '#f2e6cc', '#e5b244', 4);
    fillStrokeCircle(ctx, dir * 3, -71, 2.4, '#c9383c');
  } else {
    drawSculptedRelief(ctx, () => { ctx.beginPath(); ctx.ellipse(-dir * 1.5, -69, 12.5, 5.8, -0.2 * dir, 0, Math.PI * 2); }, o.hatCol || '#1a4276', '#e8b648', 4);
  }
  const hx = dir * 21, hy = o.armLowered ? -34 : -48;
  ctx.strokeStyle = rc; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(dir * 8, -44); ctx.quadraticCurveTo(dir * 15, o.armLowered ? -37 : -44, hx - dir * 3, hy); ctx.stroke();
  fillStrokeCircle(ctx, hx - dir * 2, hy, 3.2, '#e8b992');
  if (o.vesselCol) paintMajolicaAmphora(ctx, hx + dir * 3, hy - 2, 7.5, 13, o.vesselCol, '#ffe078', true);
  ctx.restore();
}

function paintBirdSilhouette(ctx, x, y, s, type) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (type === 'perchedGull') {
    ctx.fillStyle = '#f5f0e6'; ctx.beginPath(); ctx.ellipse(0, 0, 10, 5.5, -0.15, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#687e96'; ctx.beginPath(); ctx.ellipse(-2, -1, 7.5, 3.5, -0.2, 0, Math.PI * 2); ctx.fill();
    fillStrokeCircle(ctx, 8, -5.5, 4.2, '#f8f4ec');
    fillPoly(ctx, [[11.5, -5.5], [16.5, -4.2], [11.5, -3]], '#e89c2e');
  } else {
    ctx.strokeStyle = '#f3ebd8'; ctx.lineWidth = 2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-12, 2); ctx.quadraticCurveTo(-5, -6, 0, -1); ctx.quadraticCurveTo(5, -6, 12, 2); ctx.stroke();
  }
  ctx.restore();
}
