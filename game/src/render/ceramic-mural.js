// Ceramic tile mural compositor: porcelain slip grain, translucent 6×6 glaze bevels, craquelure,
// Majolica corner rosettes, moonlight specular sheen, and interactive Raking Kiln Lamp sweep.

function renderCeramicMuralPanel(ctx, x, y, w, h, paintFn, variantFlags, opts) {
  const o = opts || {}, tex = initKilnTextures(), cols = o.gridCols || 6, rows = o.gridRows || 6;
  const tw = w / cols, th = h / rows;
  ctx.save(); ctx.translate(x, y); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();

  if (o.mirrorX) {
    ctx.save(); ctx.translate(w, 0); ctx.scale(-1, 1);
    paintFn(ctx, w, h, variantFlags, o.paletteShift || 0); ctx.restore();
  } else {
    paintFn(ctx, w, h, variantFlags, o.paletteShift || 0);
  }

  const porcPat = ctx.createPattern(tex.porcelainTile, 'repeat');
  if (porcPat) { ctx.fillStyle = porcPat; ctx.fillRect(0, 0, w, h); }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const v = hash2D(c, r, 37);
      if (v > 0.56) {
        const tx = c * tw, ty = r * th;
        ctx.fillStyle = makeLinGrad(ctx, tx, ty, tx + tw, ty + th, [[0, `rgba(255,250,236,${((v - 0.56) * 0.11).toFixed(3)})`], [1, 'rgba(0,0,0,0)']]);
        ctx.fillRect(tx + 1, ty + 1, tw - 2, th - 2);
      }
    }
  }
  const darkSegs = [], litSegs = [];
  for (let c = 1; c < cols; c++) { const gx = Math.round(c * tw) + 0.5; darkSegs.push([gx, 0, gx, h]); litSegs.push([gx + 1.2, 0, gx + 1.2, h]); }
  for (let r = 1; r < rows; r++) { const gy = Math.round(r * th) + 0.5; darkSegs.push([0, gy, w, gy]); litSegs.push([0, gy + 1.2, w, gy + 1.2]); }
  strokeSegs(ctx, darkSegs, 'rgba(18,12,16,0.15)', 1.1);
  strokeSegs(ctx, litSegs, 'rgba(255,246,224,0.11)', 0.9);

  if (tex.craquelureCanvas) ctx.drawImage(tex.craquelureCanvas, 0, 0, w, h);
  ctx.fillStyle = makeLinGrad(ctx, 0, 0, w * 0.72, h * 0.68, [[0, 'rgba(232,244,255,0.09)'], [0.35, 'rgba(232,244,255,0.02)'], [1, 'rgba(0,0,0,0.11)']]);
  ctx.fillRect(0, 0, w, h);

  if (o.rakingSweep && o.rakingSweep > 0) {
    const pos = -w * 0.35 + o.rakingSweep * (w * 1.7);
    ctx.fillStyle = makeLinGrad(ctx, pos - 75, 0, pos + 75, h * 0.45, [[0, 'rgba(255,244,206,0)'], [0.5, 'rgba(255,244,206,0.22)'], [1, 'rgba(255,244,206,0)']]);
    ctx.fillRect(0, 0, w, h);
  }
  const cr = Math.min(w, h) * 0.064, acc = o.cornerAccent || '#e8b343';
  drawMajolicaCornerRosette(ctx, 0, h, 1, -1, cr, acc);
  drawMajolicaCornerRosette(ctx, w, h, -1, -1, cr, acc);
  ctx.restore();
}
