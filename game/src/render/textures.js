// Procedural offscreen textures for tin-glazed Majolica porcelain, craquelure, brick kiln, and iron.

const KilnTextures = {
  porcelainTile: null,
  ironPattern: null,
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

  // 1. Subtle tin-glaze ceramic porcelain grain (128x128 tileable)
  const porc = createOffscreenCanvas(128, 128);
  const pCtx = porc.getContext('2d');
  const rng = new SeededRng(4109);
  for (let i = 0; i < 950; i++) {
    const x = rng.range(0, 128);
    const y = rng.range(0, 128);
    const r = rng.range(0.5, 1.8);
    pCtx.fillStyle = i % 2 === 0
      ? `rgba(255, 248, 232, ${rng.range(0.015, 0.045).toFixed(3)})`
      : `rgba(22, 18, 28, ${rng.range(0.018, 0.048).toFixed(3)})`;
    pCtx.beginPath();
    pCtx.arc(x, y, r, 0, Math.PI * 2);
    pCtx.fill();
  }
  KilnTextures.porcelainTile = porc;

  // 2. Forged wrought-iron hammered patina (160x160)
  const iron = createOffscreenCanvas(160, 160);
  const iCtx = iron.getContext('2d');
  iCtx.fillStyle = '#151114';
  iCtx.fillRect(0, 0, 160, 160);
  const iRng = new SeededRng(8821);
  for (let i = 0; i < 240; i++) {
    const x = iRng.range(0, 160);
    const y = iRng.range(0, 160);
    const rx = iRng.range(4, 14);
    const ry = iRng.range(3, 10);
    iCtx.fillStyle = i % 3 === 0
      ? 'rgba(255, 224, 184, 0.025)'
      : 'rgba(0, 0, 0, 0.14)';
    iCtx.beginPath();
    iCtx.ellipse(x, y, rx, ry, iRng.range(0, Math.PI), 0, Math.PI * 2);
    iCtx.fill();
  }
  KilnTextures.ironPattern = iron;

  // 3. Fired terracotta kiln-brick background texture (240x120)
  const brick = createOffscreenCanvas(240, 120);
  const bCtx = brick.getContext('2d');
  bCtx.fillStyle = '#160d0e';
  bCtx.fillRect(0, 0, 240, 120);
  const bRng = new SeededRng(3317);
  const rows = 4;
  const cols = 4;
  const bw = 240 / cols;
  const bh = 120 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (bw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const bx = c * bw + offset;
      const by = r * bh;
      const shade = bRng.int(0, 16);
      bCtx.fillStyle = `rgb(${36 + shade}, ${20 + Math.floor(shade * 0.6)}, ${19 + Math.floor(shade * 0.5)})`;
      bCtx.fillRect(bx + 2, by + 2, bw - 4, bh - 4);
      bCtx.fillStyle = 'rgba(255, 190, 140, 0.04)';
      bCtx.fillRect(bx + 2, by + 2, bw - 4, 3);
      bCtx.fillStyle = 'rgba(0, 0, 0, 0.28)';
      bCtx.fillRect(bx + 2, by + bh - 5, bw - 4, 3);
    }
  }
  KilnTextures.brickPattern = brick;

  // 4. Delicate ceramic craquelure glaze vein overlay (602x582)
  const craq = createOffscreenCanvas(602, 582);
  const cCtx = craq.getContext('2d');
  const cRng = new SeededRng(7753);
  cCtx.strokeStyle = 'rgba(28, 22, 32, 0.085)';
  cCtx.lineWidth = 0.7;
  for (let k = 0; k < 28; k++) {
    let px = cRng.range(24, 578);
    let py = cRng.range(24, 558);
    let ang = cRng.range(0, Math.PI * 2);
    cCtx.beginPath();
    cCtx.moveTo(px, py);
    const segs = cRng.int(4, 9);
    for (let s = 0; s < segs; s++) {
      ang += cRng.range(-0.65, 0.65);
      px += Math.cos(ang) * cRng.range(10, 24);
      py += Math.sin(ang) * cRng.range(10, 24);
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

function drawMajolicaCornerRosette(ctx, cx, cy, flipX, flipY, radius, accentHex) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(flipX, flipY);

  // Ornamental triangular cobalt ceramic spandrel backing
  ctx.fillStyle = 'rgba(18, 38, 72, 0.84)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(radius * 1.15, 0);
  ctx.quadraticCurveTo(radius * 0.36, radius * 0.36, 0, radius * 1.15);
  ctx.closePath();
  ctx.fill();

  // Golden-ochre filigree curve
  ctx.strokeStyle = accentHex || '#e5a93c';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(radius * 1.08, 2);
  ctx.quadraticCurveTo(radius * 0.38, radius * 0.38, 2, radius * 1.08);
  ctx.stroke();

  // Hand-painted ceramic 3-petal rosette inside corner
  const petals = [
    { a: 0.36, len: radius * 0.55 },
    { a: 0.785, len: radius * 0.68 },
    { a: 1.21, len: radius * 0.55 },
  ];
  for (const p of petals) {
    ctx.save();
    ctx.rotate(p.a);
    ctx.fillStyle = '#f3e9d2';
    ctx.beginPath();
    ctx.moveTo(5, 0);
    ctx.quadraticCurveTo(p.len * 0.55, -5.5, p.len, 0);
    ctx.quadraticCurveTo(p.len * 0.55, 5.5, 5, 0);
    ctx.fill();
    ctx.fillStyle = '#d98a2b';
    ctx.beginPath();
    ctx.arc(p.len * 0.58, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = '#ffd84d';
  ctx.beginPath();
  ctx.arc(7, 7, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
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
    ctx.lineWidth = lw || 1.4;
    ctx.stroke();
  }
}
