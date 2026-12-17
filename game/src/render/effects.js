// Tactile Kintsugi Gold Seam Seals, Molten Gold Welding Ribbon, Off-Center Cobalt Glaze Prism,
// Synced 1.8× Twin Brass Inspection Loupe, and Thermal Soot Blisters.

function drawKintsugiGoldSeal(ctx, x, y, indexNum, impactProgress, compact) {
  const rad = compact ? 13.5 : 20, p = clampVal(impactProgress || 0, 0, 1);
  const pulse = p > 0 ? 1 + Math.sin(p * Math.PI) * 0.16 : 1;
  ctx.save(); ctx.translate(x, y); ctx.scale(pulse, pulse);

  const rng = new SeededRng(indexNum * 47 + 13), veins = compact ? 2 : 4;
  ctx.strokeStyle = compact ? 'rgba(255,216,77,0.56)' : 'rgba(255,216,77,0.78)'; ctx.lineWidth = compact ? 1.0 : 1.45;
  for (let i = 0; i < veins; i++) {
    let ang = (i * Math.PI * 2) / veins + rng.range(-0.35, 0.35), vx = Math.cos(ang) * rad, vy = Math.sin(ang) * rad;
    ctx.beginPath(); ctx.moveTo(vx, vy);
    for (let s = 0; s < 2; s++) {
      ang += rng.range(-0.55, 0.55); vx += Math.cos(ang) * rng.range(compact ? 4.5 : 7, compact ? 8 : 13);
      vy += Math.sin(ang) * rng.range(compact ? 4.5 : 7, compact ? 8 : 13); ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(14,9,12,0.88)'; ctx.lineWidth = compact ? 4.4 : 6.0;
  ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();

  ctx.save(); ctx.shadowColor = 'rgba(255,210,68,0.78)'; ctx.shadowBlur = p > 0 ? 20 : 7;
  ctx.strokeStyle = makeLinGrad(ctx, -rad, -rad, rad, rad, [[0, '#fff9c4'], [0.45, '#ffd84d'], [1, '#c68416']]);
  ctx.lineWidth = compact ? 2.1 : 3.0; ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 4; i++) { const a = (i * Math.PI) / 2; fillStrokeCircle(ctx, Math.cos(a) * rad, Math.sin(a) * rad, compact ? 1.5 : 2.3, '#fff6c4'); }
  const pipX = rad * 0.78, pipY = -rad * 0.78;
  fillStrokeCircle(ctx, pipX, pipY, compact ? 6.8 : 8.8, '#171012', '#ffd84d', 1.4);
  ctx.fillStyle = '#fff5c2'; ctx.font = `bold ${compact ? 9 : 11}px "Trebuchet MS", monospace`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(indexNum), pipX, pipY + 0.5);

  if (p > 0) {
    ctx.strokeStyle = `rgba(255,238,144,${(p * 0.94).toFixed(3)})`; ctx.lineWidth = 2.8 * p + 0.8;
    ctx.beginPath(); ctx.arc(0, 0, rad + (1 - p) * 26 + 9, 0, Math.PI * 2); ctx.stroke();
    const sRng = new SeededRng(indexNum * 97 + 5);
    for (let i = 0; i < 18; i++) {
      const a = (i * Math.PI * 2) / 18 + sRng.range(-0.1, 0.1), d0 = rad + 4 + (1 - p) * 12, d1 = d0 + sRng.range(12, 28) * p;
      strokeSegs(ctx, [[Math.cos(a) * d0, Math.sin(a) * d0, Math.cos(a) * d1, Math.sin(a) * d1]], i % 2 === 0 ? '#fff9c8' : '#ff9c34', i % 2 === 0 ? 2.2 : 1.5);
    }
  }
  ctx.restore();
}

function drawKintsugiWeldingArc(ctx, lx, ly, rx, ry, calloutText, strength, anchorCenterX) {
  const s = clampVal(strength || 1, 0, 1);
  if (s <= 0.02) return;
  ctx.save();
  const midX = (lx + rx) * 0.5, curveDown = Math.min(ly, ry) > 330;
  const ctrlY = curveDown ? Math.min(586, Math.max(ly, ry) + 104) : Math.max(96, Math.min(ly, ry) - 94);
  const cp1x = lx + (rx - lx) * 0.28, cp2x = lx + (rx - lx) * 0.72;

  ctx.save();
  ctx.shadowColor = 'rgba(255,192,48,0.92)'; ctx.shadowBlur = 18;
  ctx.beginPath(); ctx.moveTo(lx, ly); ctx.bezierCurveTo(cp1x, ctrlY, cp2x, ctrlY, rx, ry);
  ctx.strokeStyle = `rgba(255,168,38,${(0.38 * s).toFixed(3)})`; ctx.lineWidth = 8.5; ctx.stroke();
  ctx.strokeStyle = `rgba(255,224,98,${(0.88 * s).toFixed(3)})`; ctx.lineWidth = 3.2; ctx.stroke();
  ctx.strokeStyle = `rgba(255,252,224,${(0.96 * s).toFixed(3)})`; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.restore();

  for (let i = 1; i <= 7; i++) {
    const t = i / 8, u = 1 - t;
    const bx = u * u * u * lx + 3 * u * u * t * cp1x + 3 * u * t * t * cp2x + t * t * t * rx;
    const by = u * u * u * ly + 3 * u * u * t * ctrlY + 3 * u * t * t * ctrlY + t * t * t * ry;
    fillStrokeCircle(ctx, bx, by, i === 4 ? 4.4 : 2.3, '#fff8cc');
  }
  if (calloutText) {
    const bx = typeof anchorCenterX === 'number' ? anchorCenterX : midX, by = curveDown ? 578 : 136;
    ctx.font = 'bold 13.5px "Trebuchet MS", Georgia, sans-serif';
    const bw = Math.max(276, ctx.measureText(calloutText).width + 28);
    ctx.shadowColor = 'rgba(0,0,0,0.88)'; ctx.shadowBlur = 14;
    ctx.fillStyle = 'rgba(18,11,13,0.96)'; drawRoundedRectPath(ctx, bx - bw * 0.5, by - 19, bw, 38, 9); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#ffe780'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(calloutText, bx, by - 5.5);
    ctx.fillStyle = '#e8d4ad'; ctx.font = 'bold 10.5px "Trebuchet MS", monospace';
    ctx.fillText('KINTSUGI SEAL WELDED · KILN DAMPER LIFTED +8s', bx, by + 9.5);
  }
  ctx.restore();
}

function drawCobaltGlazePrism(ctx, cx, cy, radius, timeSec, alpha) {
  const a = clampVal(alpha || 1, 0, 1);
  if (a <= 0.02) return;
  ctx.save(); ctx.translate(cx, cy);
  const r = radius * (1 + Math.sin(timeSec * 4.2) * 0.03);
  const halo = ctx.createRadialGradient(0, 0, r * 0.52, 0, 0, r);
  halo.addColorStop(0, 'rgba(84,178,255,0.02)'); halo.addColorStop(0.76, `rgba(68,166,255,${(0.14 * a).toFixed(3)})`); halo.addColorStop(1, `rgba(128,214,255,${(0.36 * a).toFixed(3)})`);
  fillStrokeCircle(ctx, 0, 0, r, halo);

  ctx.strokeStyle = `rgba(148,224,255,${(0.92 * a).toFixed(3)})`; ctx.lineWidth = 2.4; ctx.setLineDash([12, 7]);
  ctx.beginPath(); ctx.arc(0, 0, r, timeSec * 0.4, timeSec * 0.4 + Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = `rgba(255,224,118,${(0.62 * a).toFixed(3)})`; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(0, 0, r + 5, 0, Math.PI * 2); ctx.stroke();

  for (let i = 0; i < 4; i++) {
    ctx.save(); ctx.rotate((i * Math.PI) / 2 + Math.PI / 4);
    fillPoly(ctx, [[r - 4, 0], [r + 6, -4], [r + 10, 0], [r + 6, 4]], `rgba(182,236,255,${(0.9 * a).toFixed(3)})`);
    ctx.restore();
  }
  const pillY = cy < 548 ? (r + 14) : (-r - 14);
  ctx.fillStyle = `rgba(12,26,46,${(0.94 * a).toFixed(3)})`; drawRoundedRectPath(ctx, -68, pillY - 10, 136, 20, 10); ctx.fill();
  ctx.strokeStyle = `rgba(126,212,255,${(0.92 * a).toFixed(3)})`; ctx.lineWidth = 1.3; ctx.stroke();
  ctx.fillStyle = '#d8f4ff'; ctx.font = 'bold 11px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('COBALT PRISM ZONE', 0, pillY + 0.5);
  ctx.restore();
}

function drawSyncedTwinLoupe(ctx, srcCanvas, screenX, screenY, srcX, srcY, radius, zoom, label) {
  if (!srcCanvas) return;
  const r = radius || 50, z = zoom || 1.8;
  ctx.save();
  // Turned-mahogany & forged-brass handheld magnifier handle angled 42° down-right (unmistakable at thumbnail scale!)
  ctx.save();
  ctx.translate(screenX, screenY);
  ctx.rotate(0.74);
  ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4;
  ctx.fillStyle = '#c89236'; ctx.fillRect(r + 2, -5.5, 10, 11);
  ctx.fillStyle = makeLinGrad(ctx, r + 10, -7, r + 48, 7, [[0, '#8c4824'], [0.45, '#522214'], [1, '#220e0a']]);
  drawRoundedRectPath(ctx, r + 10, -7, 36, 14, 6); ctx.fill();
  ctx.strokeStyle = '#e5b246'; ctx.lineWidth = 1.4; ctx.stroke();
  ctx.fillStyle = '#ffd866'; ctx.fillRect(r + 12, -6.5, 4, 13); ctx.fillRect(r + 40, -5.5, 3, 11);
  ctx.restore();

  ctx.shadowColor = 'rgba(0,0,0,0.78)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5;
  fillStrokeCircle(ctx, screenX, screenY, r + 4, '#241812');
  ctx.shadowColor = 'transparent';

  ctx.save(); ctx.beginPath(); ctx.arc(screenX, screenY, r, 0, Math.PI * 2); ctx.clip();
  const sw = (r * 2) / z, sh = (r * 2) / z;
  const sx = clampVal(srcX - sw * 0.5, 0, Math.max(0, srcCanvas.width - sw));
  const sy = clampVal(srcY - sh * 0.5, 0, Math.max(0, srcCanvas.height - sh));
  ctx.drawImage(srcCanvas, sx, sy, sw, sh, screenX - r, screenY - r, r * 2, r * 2);
  const glass = ctx.createRadialGradient(screenX - r * 0.35, screenY - r * 0.35, 4, screenX, screenY, r);
  glass.addColorStop(0, 'rgba(255,252,236,0.22)'); glass.addColorStop(0.55, 'rgba(255,252,236,0)'); glass.addColorStop(1, 'rgba(10,14,24,0.32)');
  ctx.fillStyle = glass; ctx.fillRect(screenX - r, screenY - r, r * 2, r * 2);
  strokeSegs(ctx, [[screenX - r + 6, screenY, screenX - 10, screenY], [screenX + 10, screenY, screenX + r - 6, screenY], [screenX, screenY - r + 6, screenX, screenY - 10], [screenX, screenY + 10, screenX, screenY + r - 6]], 'rgba(255,224,118,0.35)', 1);
  ctx.restore();

  ctx.strokeStyle = makeLinGrad(ctx, screenX - r, screenY - r, screenX + r, screenY + r, [[0, '#fff4be'], [0.45, '#e2a638'], [0.85, '#7c4c18'], [1, '#f3ca66']]);
  ctx.lineWidth = 4.2; ctx.beginPath(); ctx.arc(screenX, screenY, r + 1.5, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#18100c'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(screenX, screenY, r + 4, 0, Math.PI * 2); ctx.stroke();

  if (label) {
    const py = screenY < 538 ? (screenY + r + 14) : (screenY - r - 14);
    ctx.fillStyle = 'rgba(22,14,12,0.94)'; drawRoundedRectPath(ctx, screenX - 54, py - 9, 108, 18, 9); ctx.fill();
    ctx.strokeStyle = '#e8b343'; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = '#ffe588'; ctx.font = 'bold 10px "Trebuchet MS", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, screenX, py + 0.5);
  }
  ctx.restore();
}

function drawThermalSootBlister(ctx, x, y, lifeRatio) {
  const a = clampVal(lifeRatio || 1, 0, 1);
  if (a <= 0.02) return;
  ctx.save(); ctx.translate(x, y);
  paintRadialGlow(ctx, 0, 0, 36, `rgba(14,8,9,${(0.82 * a).toFixed(3)})`, 'rgba(42,18,14,0)');
  const rng = new SeededRng(Math.round(x * 13 + y * 7));
  ctx.strokeStyle = `rgba(255,110,42,${(0.86 * a).toFixed(3)})`; ctx.lineWidth = 1.6;
  for (let i = 0; i < 7; i++) {
    const ang = (i * Math.PI * 2) / 7 + rng.range(-0.2, 0.2), len = rng.range(15, 28);
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * len * 0.55, Math.sin(ang) * len * 0.55); ctx.lineTo(Math.cos(ang + 0.18) * len, Math.sin(ang + 0.18) * len); ctx.stroke();
  }
  ctx.fillStyle = `rgba(48,12,10,${(0.92 * a).toFixed(3)})`; drawRoundedRectPath(ctx, -46, 18, 92, 19, 9); ctx.fill();
  ctx.strokeStyle = `rgba(255,118,56,${(0.9 * a).toFixed(3)})`; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.fillStyle = '#ffd2a8'; ctx.font = 'bold 11px "Trebuchet MS", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('BLISTER +65°C', 0, 27.5);
  ctx.restore();
}
