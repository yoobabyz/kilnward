// Satisfying Molten Gold Kintsugi Seam Seals, welding arcs, Cobalt Glaze Prism hint, and Soot Blisters.

function drawKintsugiGoldSeal(ctx, x, y, indexNum, impactProgress, compact) {
  const rad = compact ? 15 : 21;
  const p = clampVal(impactProgress || 0, 0, 1);
  const pulse = p > 0 ? 1 + Math.sin(p * Math.PI) * 0.18 : 1;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);

  // Branching hairline Kintsugi gold veins radiating along ceramic glaze
  const rng = new SeededRng(indexNum * 47 + 13);
  const veins = compact ? 3 : 4;
  ctx.strokeStyle = 'rgba(255, 216, 77, 0.72)';
  ctx.lineWidth = compact ? 1.2 : 1.5;
  for (let i = 0; i < veins; i++) {
    let ang = (i * Math.PI * 2) / veins + rng.range(-0.35, 0.35);
    let vx = Math.cos(ang) * rad;
    let vy = Math.sin(ang) * rad;
    ctx.beginPath();
    ctx.moveTo(vx, vy);
    for (let s = 0; s < 2; s++) {
      ang += rng.range(-0.55, 0.55);
      vx += Math.cos(ang) * rng.range(7, 13);
      vy += Math.sin(ang) * rng.range(7, 13);
      ctx.lineTo(vx, vy);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(16, 10, 12, 0.86)';
  ctx.lineWidth = compact ? 5.2 : 6.4;
  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.stroke();

  const goldGrad = ctx.createLinearGradient(-rad, -rad, rad, rad);
  goldGrad.addColorStop(0, '#fff7bd');
  goldGrad.addColorStop(0.45, '#ffd84d');
  goldGrad.addColorStop(1, '#c98a18');
  ctx.save();
  ctx.shadowColor = 'rgba(255, 210, 68, 0.72)';
  ctx.shadowBlur = p > 0 ? 18 : 8;
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = compact ? 2.4 : 3.1;
  ctx.beginPath();
  ctx.arc(0, 0, rad, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    fillStrokeCircle(ctx, Math.cos(a) * rad, Math.sin(a) * rad, compact ? 1.8 : 2.4, '#fff5be');
  }

  const pipX = rad * 0.78;
  const pipY = -rad * 0.78;
  fillStrokeCircle(ctx, pipX, pipY, compact ? 7.5 : 9, '#191113', '#ffd84d', 1.5);
  ctx.fillStyle = '#fff3be';
  ctx.font = `bold ${compact ? 10 : 11}px "Trebuchet MS", monospace`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(indexNum), pipX, pipY + 0.5);

  if (p > 0) {
    ctx.strokeStyle = `rgba(255, 232, 128, ${(p * 0.92).toFixed(3)})`;
    ctx.lineWidth = 2.6 * p + 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, rad + (1 - p) * 28 + 10, 0, Math.PI * 2);
    ctx.stroke();

    const sRng = new SeededRng(indexNum * 97 + 5);
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI * 2) / 16 + sRng.range(-0.12, 0.12);
      const d0 = rad + 4 + (1 - p) * 14;
      const d1 = d0 + sRng.range(12, 26) * p;
      ctx.strokeStyle = i % 2 === 0 ? '#fff6bd' : '#ff9e33';
      ctx.lineWidth = i % 2 === 0 ? 2.2 : 1.5;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * d0, Math.sin(a) * d0);
      ctx.lineTo(Math.cos(a) * d1, Math.sin(a) * d1);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawKintsugiWeldingArc(ctx, lx, ly, rx, ry, calloutText, strength, anchorCenterX) {
  const s = clampVal(strength || 1, 0, 1);
  if (s <= 0.02) return;
  ctx.save();
  const midX = (lx + rx) * 0.5;
  // Route gracefully beneath lower focal targets or above upper targets so architecture stays unobstructed
  const curveDown = Math.min(ly, ry) > 330;
  const ctrlY = curveDown ? Math.min(608, Math.max(ly, ry) + 128) : Math.max(96, Math.min(ly, ry) - 96);
  const cp1x = lx + (rx - lx) * 0.28;
  const cp2x = lx + (rx - lx) * 0.72;

  ctx.save();
  ctx.shadowColor = 'rgba(255, 206, 64, 0.9)';
  ctx.shadowBlur = 16;
  ctx.strokeStyle = `rgba(255, 198, 66, ${(0.52 * s).toFixed(3)})`;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(lx, ly);
  ctx.bezierCurveTo(cp1x, ctrlY, cp2x, ctrlY, rx, ry);
  ctx.stroke();
  ctx.strokeStyle = `rgba(255, 249, 208, ${(0.96 * s).toFixed(3)})`;
  ctx.lineWidth = 2;
  ctx.setLineDash([12, 6]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const u = 1 - t;
    const bx = u * u * u * lx + 3 * u * u * t * cp1x + 3 * u * t * t * cp2x + t * t * t * rx;
    const by = u * u * u * ly + 3 * u * u * t * ctrlY + 3 * u * t * t * ctrlY + t * t * t * ry;
    fillStrokeCircle(ctx, bx, by, i === 3 ? 4 : 2.6, '#fff6be');
  }

  if (calloutText) {
    const bx = typeof anchorCenterX === 'number' ? anchorCenterX : midX;
    const by = 126;
    ctx.font = 'bold 14px "Trebuchet MS", Georgia, sans-serif';
    const bw = Math.max(280, ctx.measureText(calloutText).width + 32);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
    ctx.shadowBlur = 14;
    ctx.fillStyle = 'rgba(20, 12, 13, 0.96)';
    drawRoundedRectPath(ctx, bx - bw * 0.5, by - 21, bw, 42, 10);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#ffd84d';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#ffe57a';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(calloutText, bx, by - 6);
    ctx.fillStyle = '#e8d4ad';
    ctx.font = 'bold 11px "Trebuchet MS", monospace';
    ctx.fillText('KINTSUGI SEAL WELDED · KILN DAMPER LIFTED +8s', bx, by + 11);
  }
  ctx.restore();
}

function drawCobaltGlazePrism(ctx, cx, cy, radius, timeSec, alpha) {
  const a = clampVal(alpha || 1, 0, 1);
  if (a <= 0.02) return;
  ctx.save();
  ctx.translate(cx, cy);
  const r = radius * (1 + Math.sin(timeSec * 4.2) * 0.035);

  const halo = ctx.createRadialGradient(0, 0, r * 0.55, 0, 0, r);
  halo.addColorStop(0, 'rgba(84, 178, 255, 0.02)');
  halo.addColorStop(0.75, `rgba(68, 166, 255, ${(0.14 * a).toFixed(3)})`);
  halo.addColorStop(1, `rgba(128, 214, 255, ${(0.34 * a).toFixed(3)})`);
  fillStrokeCircle(ctx, 0, 0, r, halo);

  ctx.strokeStyle = `rgba(148, 224, 255, ${(0.92 * a).toFixed(3)})`;
  ctx.lineWidth = 2.4;
  ctx.setLineDash([12, 7]);
  ctx.beginPath();
  ctx.arc(0, 0, r, timeSec * 0.4, timeSec * 0.4 + Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = `rgba(255, 224, 118, ${(0.65 * a).toFixed(3)})`;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(0, 0, r + 5, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2 + Math.PI / 4);
    ctx.fillStyle = `rgba(182, 236, 255, ${(0.9 * a).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(r - 4, 0);
    ctx.lineTo(r + 6, -4);
    ctx.lineTo(r + 10, 0);
    ctx.lineTo(r + 6, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const pillY = cy < 555 ? (r + 14) : (-r - 14);
  ctx.fillStyle = `rgba(12, 26, 46, ${(0.94 * a).toFixed(3)})`;
  drawRoundedRectPath(ctx, -66, pillY - 10, 132, 20, 10);
  ctx.fill();
  ctx.strokeStyle = `rgba(126, 212, 255, ${(0.9 * a).toFixed(3)})`;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  ctx.fillStyle = '#d6f2ff';
  ctx.font = 'bold 11px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('COBALT PRISM ZONE', 0, pillY + 0.5);
  ctx.restore();
}

function drawThermalSootBlister(ctx, x, y, lifeRatio) {
  const a = clampVal(lifeRatio || 1, 0, 1);
  if (a <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  paintRadialGlow(ctx, 0, 0, 38, `rgba(14, 8, 9, ${(0.82 * a).toFixed(3)})`, 'rgba(42, 18, 14, 0)');

  const rng = new SeededRng(Math.round(x * 13 + y * 7));
  for (let i = 0; i < 7; i++) {
    const ang = (i * Math.PI * 2) / 7 + rng.range(-0.2, 0.2);
    const len = rng.range(16, 30);
    ctx.strokeStyle = `rgba(255, 110, 42, ${(0.85 * a).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(ang) * len * 0.55, Math.sin(ang) * len * 0.55);
    ctx.lineTo(Math.cos(ang + 0.18) * len, Math.sin(ang + 0.18) * len);
    ctx.stroke();
  }

  ctx.fillStyle = `rgba(48, 12, 10, ${(0.92 * a).toFixed(3)})`;
  drawRoundedRectPath(ctx, -46, 20, 92, 19, 9);
  ctx.fill();
  ctx.strokeStyle = `rgba(255, 118, 56, ${(0.9 * a).toFixed(3)})`;
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = '#ffd2a8';
  ctx.font = 'bold 11px "Trebuchet MS", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BLISTER +65°C', 0, 29.5);
  ctx.restore();
}
