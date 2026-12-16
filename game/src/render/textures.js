// Procedural offscreen textures & sculpted ceramic bas-relief helpers (zero harsh cartoon outlines).
// Provides warm porcelain slip, ashlar masonry, subtle craquelure, hammered iron, and cast-shadow reliefs.

const KilnTextures = {
  porcelainTile: null,
  brickPattern: null,
  craquelureCanvas: null,
};

function createOffscreenCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function initKilnTextures() {
  if (KilnTextures.porcelainTile) return KilnTextures;

  // 1. Pressed tin-glaze ceramic porcelain slip micro-texture (128x128)
  const porc = createOffscreenCanvas(128, 128);
  const pCtx = porc.getContext('2d');
  const rng = new SeededRng(4109);
  for (let i = 0; i < 1100; i++) {
    const x = rng.range(0, 128);
    const y = rng.range(0, 128);
    const r = rng.range(0.5, 1.7);
    pCtx.fillStyle = i % 2 === 0
      ? `rgba(255, 248, 232, ${rng.range(0.015, 0.045).toFixed(3)})`
      : `rgba(18, 14, 24, ${rng.range(0.016, 0.044).toFixed(3)})`;
    pCtx.beginPath();
    pCtx.arc(x, y, r, 0, Math.PI * 2);
    pCtx.fill();
  }
  KilnTextures.porcelainTile = porc;

  // 2. Fired terracotta kiln-brick surround texture (240x120)
  const brick = createOffscreenCanvas(240, 120);
  const bCtx = brick.getContext('2d');
  bCtx.fillStyle = '#120b0c';
  bCtx.fillRect(0, 0, 240, 120);
  const bRng = new SeededRng(3317);
  const bw = 60;
  const bh = 30;
  for (let r = 0; r < 4; r++) {
    const off = (r % 2) * 30;
    for (let c = -1; c <= 4; c++) {
      const bx = c * bw + off;
      const by = r * bh;
      const s = bRng.int(0, 14);
      bCtx.fillStyle = `rgb(${32 + s}, ${18 + Math.floor(s * 0.55)}, ${17 + Math.floor(s * 0.48)})`;
      bCtx.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
      bCtx.fillStyle = 'rgba(255, 198, 148, 0.045)';
      bCtx.fillRect(bx + 2, by + 2, bw - 4, 2.5);
      bCtx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      bCtx.fillRect(bx + 2, by + bh - 5, bw - 4, 3);
    }
  }
  KilnTextures.brickPattern = brick;

  // 3. Ultra-delicate fired glaze craquelure veins (602x582)
  const craq = createOffscreenCanvas(602, 582);
  const cCtx = craq.getContext('2d');
  const cRng = new SeededRng(7753);
  cCtx.strokeStyle = 'rgba(24, 18, 30, 0.065)';
  cCtx.lineWidth = 0.65;
  for (let k = 0; k < 24; k++) {
    let px = cRng.range(24, 578);
    let py = cRng.range(24, 558);
    let ang = cRng.range(0, Math.PI * 2);
    cCtx.beginPath();
    cCtx.moveTo(px, py);
    for (let s = 0; s < cRng.int(4, 8); s++) {
      ang += cRng.range(-0.62, 0.62);
      px += Math.cos(ang) * cRng.range(10, 22);
      py += Math.sin(ang) * cRng.range(10, 22);
      cCtx.lineTo(px, py);
    }
    cCtx.stroke();
  }
  KilnTextures.craquelureCanvas = craq;
  return KilnTextures;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function fillLinearGradientRect(ctx, x, y, w, h, stops, horizontal) {
  const g = horizontal ? ctx.createLinearGradient(x, y, x + w, y) : ctx.createLinearGradient(x, y, x, y + h);
  for (const [offset, col] of stops) g.addColorStop(offset, col);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

function paintRadialGlow(ctx, cx, cy, r, innerCol, outerCol) {
  const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
  g.addColorStop(0, innerCol);
  g.addColorStop(1, outerCol);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
}

function fillStrokeCircle(ctx, cx, cy, r, fillCol, strokeCol, lw) {
  ctx.fillStyle = fillCol;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  if (strokeCol) {
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = lw || 1.2;
    ctx.stroke();
  }
}

// Sculpted 2.5D ceramic relief helper: casts soft warm-indigo drop shadow & upper-left porcelain rim glint!
function drawSculptedRelief(ctx, pathFn, fillStyle, rimCol, shadowBlur) {
  ctx.save();
  ctx.shadowColor = 'rgba(9, 7, 16, 0.52)';
  ctx.shadowBlur = shadowBlur !== undefined ? shadowBlur : 9;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 4;
  pathFn();
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.shadowColor = 'transparent';
  if (rimCol) {
    ctx.strokeStyle = rimCol;
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }
  ctx.restore();
}

// Volumetric diagonal light shaft slanting through vaulted kiln air
function drawVolumetricShaft(ctx, xTop, yTop, topW, xBot, yBot, botW, colorTop, colorBot) {
  ctx.save();
  const g = ctx.createLinearGradient(xTop, yTop, xBot, yBot);
  g.addColorStop(0, colorTop);
  g.addColorStop(1, colorBot || 'rgba(255, 224, 152, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(xTop - topW * 0.5, yTop);
  ctx.lineTo(xTop + topW * 0.5, yTop);
  ctx.lineTo(xBot + botW * 0.5, yBot);
  ctx.lineTo(xBot - botW * 0.5, yBot);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// Painterly multi-tone ashlar stone masonry texture clipped inside an architectural wall
function paintAshlarStonework(ctx, x, y, w, h, rows, cols, mortarCol, highlightCol, seed) {
  const rng = new SeededRng(seed || 17);
  const rh = h / rows;
  const cw = w / cols;
  ctx.save();
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.45);
    const by = y + r * rh;
    for (let c = -1; c <= cols; c++) {
      const bx = x + c * cw + off;
      if (bx + cw < x || bx > x + w) continue;
      const sx = Math.max(x, bx + 1);
      const sw = Math.min(x + w, bx + cw - 1) - sx;
      if (sw <= 2) continue;
      const delta = rng.range(-0.07, 0.07);
      ctx.fillStyle = delta > 0
        ? `rgba(255, 246, 224, ${delta.toFixed(3)})`
        : `rgba(18, 16, 28, ${(-delta).toFixed(3)})`;
      ctx.fillRect(sx, by + 1, sw, rh - 2);
    }
  }
  ctx.strokeStyle = mortarCol || 'rgba(38, 28, 26, 0.22)';
  ctx.lineWidth = 0.9;
  for (let r = 1; r < rows; r++) {
    const ry = y + r * rh;
    ctx.beginPath();
    ctx.moveTo(x, ry);
    ctx.lineTo(x + w, ry);
    ctx.stroke();
    const off = (r % 2) * (cw * 0.45);
    for (let c = 0; c <= cols; c++) {
      const rx = x + c * cw + off;
      if (rx > x + 2 && rx < x + w - 2) {
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx, ry + rh);
        ctx.stroke();
      }
    }
  }
  if (highlightCol) {
    ctx.fillStyle = highlightCol;
    ctx.fillRect(x, y, w, 2);
  }
  ctx.restore();
}

// Painterly organic botanical leaf cluster (multi-tone dabbed brushstrokes, zero flat circles!)
function drawBotanicalCluster(ctx, cx, cy, rx, ry, darkCol, midCol, litCol, seed) {
  const rng = new SeededRng(seed || 51);
  ctx.save();
  ctx.shadowColor = 'rgba(8, 10, 18, 0.42)';
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 3;
  for (let i = 0; i < 16; i++) {
    const a = rng.range(0, Math.PI * 2);
    const d = Math.sqrt(rng.next());
    const lx = cx + Math.cos(a) * rx * d;
    const ly = cy + Math.sin(a) * ry * d;
    const lr = rng.range(5, 11);
    const col = ly < cy - ry * 0.15 ? litCol : (ly < cy + ry * 0.25 ? midCol : darkCol);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(lx, ly, lr, lr * 0.68, rng.range(0, Math.PI), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawMajolicaCornerRosette(ctx, cx, cy, flipX, flipY, radius, accentHex) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(flipX, flipY);
  ctx.fillStyle = 'rgba(16, 30, 56, 0.82)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(radius * 1.15, 0);
  ctx.quadraticCurveTo(radius * 0.36, radius * 0.36, 0, radius * 1.15);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = accentHex || '#e8b343';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(radius * 1.08, 2);
  ctx.quadraticCurveTo(radius * 0.38, radius * 0.38, 2, radius * 1.08);
  ctx.stroke();
  for (const [a, len] of [[0.36, radius * 0.55], [0.785, radius * 0.68], [1.21, radius * 0.55]]) {
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = '#f3e9d2';
    ctx.beginPath();
    ctx.moveTo(5, 0);
    ctx.quadraticCurveTo(len * 0.55, -5, len, 0);
    ctx.quadraticCurveTo(len * 0.55, 5, 5, 0);
    ctx.fill();
    fillStrokeCircle(ctx, len * 0.58, 0, 2, '#d98a2b');
    ctx.restore();
  }
  fillStrokeCircle(ctx, 7, 7, 3, '#ffd84d');
  ctx.restore();
}
