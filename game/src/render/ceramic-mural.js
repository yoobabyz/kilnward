// Ceramic tile mural compositor: applies delicate porcelain slip, subtle translucent tile glaze bevels,
// craquelure, Majolica corner rosettes, specular glaze dome sheen, and interactive Raking Kiln Lamp sweep.

function renderCeramicMuralPanel(ctx, x, y, w, h, paintFn, variantFlags, opts) {
  const options = opts || {};
  const tex = initKilnTextures();
  const cols = options.gridCols || 6;
  const rows = options.gridRows || 6;
  const tileW = w / cols;
  const tileH = h / rows;

  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  ctx.rect(0, 0, w, h);
  ctx.clip();

  if (options.mirrorX) {
    ctx.save();
    ctx.translate(w, 0);
    ctx.scale(-1, 1);
    paintFn(ctx, w, h, variantFlags, options.paletteShift || 0);
    ctx.restore();
  } else {
    paintFn(ctx, w, h, variantFlags, options.paletteShift || 0);
  }

  // Delicate tin-glaze porcelain slip micro-texture
  const porcPat = ctx.createPattern(tex.porcelainTile, 'repeat');
  if (porcPat) {
    ctx.fillStyle = porcPat;
    ctx.fillRect(0, 0, w, h);
  }

  // Subtle translucent ceramic tile glaze variation & delicate mortar seams (never heavy black grid!)
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tx = c * tileW;
      const ty = r * tileH;
      const v = hash2D(c, r, 37);
      if (v > 0.56) {
        const tg = ctx.createLinearGradient(tx, ty, tx + tileW, ty + tileH);
        tg.addColorStop(0, `rgba(255, 250, 236, ${((v - 0.56) * 0.11).toFixed(3)})`);
        tg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = tg;
        ctx.fillRect(tx + 1, ty + 1, tileW - 2, tileH - 2);
      }
    }
  }
  for (let c = 1; c < cols; c++) {
    const gx = Math.round(c * tileW) + 0.5;
    ctx.strokeStyle = 'rgba(18, 12, 16, 0.15)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 246, 224, 0.11)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(gx + 1.2, 0);
    ctx.lineTo(gx + 1.2, h);
    ctx.stroke();
  }
  for (let r = 1; r < rows; r++) {
    const gy = Math.round(r * tileH) + 0.5;
    ctx.strokeStyle = 'rgba(18, 12, 16, 0.15)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(w, gy);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 246, 224, 0.11)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(0, gy + 1.2);
    ctx.lineTo(w, gy + 1.2);
    ctx.stroke();
  }

  if (tex.craquelureCanvas) {
    ctx.drawImage(tex.craquelureCanvas, 0, 0, w, h);
  }

  // Cool upper-left moonlight curved specular glaze sheen
  const sheen = ctx.createLinearGradient(0, 0, w * 0.72, h * 0.68);
  sheen.addColorStop(0, 'rgba(232, 244, 255, 0.09)');
  sheen.addColorStop(0.35, 'rgba(232, 244, 255, 0.02)');
  sheen.addColorStop(1, 'rgba(0, 0, 0, 0.11)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, w, h);

  // Interactive Raking Kiln Lamp diagonal glaze sweep ([SPACE])
  if (options.rakingSweep && options.rakingSweep > 0) {
    const pos = -w * 0.35 + options.rakingSweep * (w * 1.7);
    const band = ctx.createLinearGradient(pos - 75, 0, pos + 75, h * 0.45);
    band.addColorStop(0, 'rgba(255, 244, 206, 0)');
    band.addColorStop(0.5, 'rgba(255, 244, 206, 0.22)');
    band.addColorStop(1, 'rgba(255, 244, 206, 0)');
    ctx.fillStyle = band;
    ctx.fillRect(0, 0, w, h);
  }

  // Hand-painted Majolica corner rosettes (bottom corners stay crisp beneath top kiln damper)
  const cornerR = Math.min(w, h) * 0.064;
  const accent = options.cornerAccent || '#e8b343';
  drawMajolicaCornerRosette(ctx, 0, h, 1, -1, cornerR, accent);
  drawMajolicaCornerRosette(ctx, w, h, -1, -1, cornerR, accent);

  ctx.restore();
}
