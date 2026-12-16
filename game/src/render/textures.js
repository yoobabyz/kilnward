// Procedural offscreen textures, sculpted ceramic bas-relief helpers, and compact Canvas geometry primitives.

const KilnTextures = { porcelainTile: null, brickPattern: null, craquelureCanvas: null };

function createOffscreenCanvas(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; return c;
}

function initKilnTextures() {
  if (KilnTextures.porcelainTile) return KilnTextures;
  const porc = createOffscreenCanvas(128, 128), pCtx = porc.getContext('2d'), rng = new SeededRng(4109);
  for (let i = 0; i < 1100; i++) {
    pCtx.fillStyle = i % 2 === 0 ? `rgba(255,248,232,${rng.range(0.015, 0.045).toFixed(3)})` : `rgba(18,14,24,${rng.range(0.016, 0.044).toFixed(3)})`;
    pCtx.beginPath(); pCtx.arc(rng.range(0, 128), rng.range(0, 128), rng.range(0.5, 1.7), 0, Math.PI * 2); pCtx.fill();
  }
  KilnTextures.porcelainTile = porc;

  const brick = createOffscreenCanvas(240, 120), bCtx = brick.getContext('2d'), bRng = new SeededRng(3317);
  bCtx.fillStyle = '#120b0c'; bCtx.fillRect(0, 0, 240, 120);
  for (let r = 0; r < 4; r++) {
    const off = (r % 2) * 30;
    for (let c = -1; c <= 4; c++) {
      const bx = c * 60 + off, by = r * 30, s = bRng.int(0, 14);
      bCtx.fillStyle = `rgb(${32 + s},${18 + Math.floor(s * 0.55)},${17 + Math.floor(s * 0.48)})`; bCtx.fillRect(bx + 2, by + 2, 56, 26);
      bCtx.fillStyle = 'rgba(255,198,148,0.045)'; bCtx.fillRect(bx + 2, by + 2, 56, 2.5);
      bCtx.fillStyle = 'rgba(0,0,0,0.34)'; bCtx.fillRect(bx + 2, by + 25, 56, 3);
    }
  }
  KilnTextures.brickPattern = brick;

  const craq = createOffscreenCanvas(602, 582), cCtx = craq.getContext('2d'), cRng = new SeededRng(7753);
  cCtx.strokeStyle = 'rgba(24,18,30,0.065)'; cCtx.lineWidth = 0.65;
  for (let k = 0; k < 24; k++) {
    let px = cRng.range(24, 578), py = cRng.range(24, 558), ang = cRng.range(0, Math.PI * 2);
    cCtx.beginPath(); cCtx.moveTo(px, py);
    for (let s = 0; s < cRng.int(4, 8); s++) { ang += cRng.range(-0.62, 0.62); px += Math.cos(ang) * cRng.range(10, 22); py += Math.sin(ang) * cRng.range(10, 22); cCtx.lineTo(px, py); }
    cCtx.stroke();
  }
  KilnTextures.craquelureCanvas = craq;
  return KilnTextures;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath(); ctx.moveTo(x + rad, y); ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad); ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath();
}

function makeLinGrad(ctx, x0, y0, x1, y1, stops) {
  const g = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [o, c] of stops) g.addColorStop(o, c);
  return g;
}

function fillLinearGradientRect(ctx, x, y, w, h, stops, horizontal) {
  ctx.fillStyle = makeLinGrad(ctx, x, y, horizontal ? x + w : x, horizontal ? y : y + h, stops);
  ctx.fillRect(x, y, w, h);
}

function fillPoly(ctx, pts, fill, stroke, lw) {
  ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.2; ctx.stroke(); }
}

function strokeSegs(ctx, segs, col, lw) {
  ctx.strokeStyle = col; ctx.lineWidth = lw || 1.4; ctx.beginPath();
  for (const [x0, y0, x1, y1] of segs) { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }
  ctx.stroke();
}

function paintRadialGlow(ctx, cx, cy, r, innerCol, outerCol) {
  const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
  g.addColorStop(0, innerCol); g.addColorStop(1, outerCol);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
}

function fillStrokeCircle(ctx, cx, cy, r, fillCol, strokeCol, lw) {
  ctx.fillStyle = fillCol; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  if (strokeCol) { ctx.strokeStyle = strokeCol; ctx.lineWidth = lw || 1.2; ctx.stroke(); }
}

function drawSculptedRelief(ctx, pathFn, fillStyle, rimCol, shadowBlur) {
  ctx.save();
  ctx.shadowColor = 'rgba(9,7,16,0.52)'; ctx.shadowBlur = shadowBlur !== undefined ? shadowBlur : 9;
  ctx.shadowOffsetX = 3; ctx.shadowOffsetY = 4;
  pathFn(); ctx.fillStyle = fillStyle; ctx.fill(); ctx.shadowColor = 'transparent';
  if (rimCol) { ctx.strokeStyle = rimCol; ctx.lineWidth = 1.25; ctx.stroke(); }
  ctx.restore();
}

function drawVolumetricShaft(ctx, xTop, yTop, topW, xBot, yBot, botW, colorTop, colorBot) {
  const g = makeLinGrad(ctx, xTop, yTop, xBot, yBot, [[0, colorTop], [1, colorBot || 'rgba(255,224,152,0)']]);
  fillPoly(ctx, [[xTop - topW * 0.5, yTop], [xTop + topW * 0.5, yTop], [xBot + botW * 0.5, yBot], [xBot - botW * 0.5, yBot]], g);
}

function paintAshlarStonework(ctx, x, y, w, h, rows, cols, mortarCol, highlightCol, seed) {
  const rng = new SeededRng(seed || 17), rh = h / rows, cw = w / cols, segs = [];
  ctx.save();
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.45), by = y + r * rh;
    for (let c = -1; c <= cols; c++) {
      const bx = x + c * cw + off;
      if (bx + cw < x || bx > x + w) continue;
      const sx = Math.max(x, bx + 1), sw = Math.min(x + w, bx + cw - 1) - sx;
      if (sw <= 2) continue;
      const d = rng.range(-0.07, 0.07);
      ctx.fillStyle = d > 0 ? `rgba(255,246,224,${d.toFixed(3)})` : `rgba(18,16,28,${(-d).toFixed(3)})`;
      ctx.fillRect(sx, by + 1, sw, rh - 2);
    }
    if (r > 0) {
      segs.push([x, by, x + w, by]);
      for (let c = 0; c <= cols; c++) { const rx = x + c * cw + off; if (rx > x + 2 && rx < x + w - 2) segs.push([rx, by, rx, by + rh]); }
    }
  }
  strokeSegs(ctx, segs, mortarCol || 'rgba(38,28,26,0.22)', 0.9);
  if (highlightCol) { ctx.fillStyle = highlightCol; ctx.fillRect(x, y, w, 2); }
  ctx.restore();
}

function drawBotanicalCluster(ctx, cx, cy, rx, ry, darkCol, midCol, litCol, seed) {
  const rng = new SeededRng(seed || 51);
  ctx.save(); ctx.shadowColor = 'rgba(8,10,18,0.42)'; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3;
  for (let i = 0; i < 16; i++) {
    const a = rng.range(0, Math.PI * 2), d = Math.sqrt(rng.next()), lx = cx + Math.cos(a) * rx * d, ly = cy + Math.sin(a) * ry * d, lr = rng.range(5, 11);
    ctx.fillStyle = ly < cy - ry * 0.15 ? litCol : (ly < cy + ry * 0.25 ? midCol : darkCol);
    ctx.beginPath(); ctx.ellipse(lx, ly, lr, lr * 0.68, rng.range(0, Math.PI), 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawMajolicaCornerRosette(ctx, cx, cy, flipX, flipY, radius, accentHex) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(flipX, flipY);
  ctx.fillStyle = 'rgba(16,30,56,0.82)'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(radius * 1.15, 0);
  ctx.quadraticCurveTo(radius * 0.36, radius * 0.36, 0, radius * 1.15); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = accentHex || '#e8b343'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(radius * 1.08, 2);
  ctx.quadraticCurveTo(radius * 0.38, radius * 0.38, 2, radius * 1.08); ctx.stroke();
  for (const [a, len] of [[0.36, radius * 0.55], [0.785, radius * 0.68], [1.21, radius * 0.55]]) {
    ctx.save(); ctx.rotate(a); ctx.fillStyle = '#f3e9d2'; ctx.beginPath(); ctx.moveTo(5, 0);
    ctx.quadraticCurveTo(len * 0.55, -5, len, 0); ctx.quadraticCurveTo(len * 0.55, 5, 5, 0); ctx.fill();
    fillStrokeCircle(ctx, len * 0.58, 0, 2, '#d98a2b'); ctx.restore();
  }
  fillStrokeCircle(ctx, 7, 7, 3, '#ffd84d');
  ctx.restore();
}
