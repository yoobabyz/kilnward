// Wrought-iron & brick master kiln frame, PHYSICAL DESCENDING KILN DAMPER SHUTTER (unmistakable time pressure!),
// Rising Molten Hearth Glow, and Center Brass Pyrometer Spine.

const KILN_LAYOUT = {
  width: 1280, height: 720, headerH: 54, footerY: 652, footerH: 68,
  panelW: 602, panelH: 582, leftX: 20, rightX: 658, panelY: 62, spineX: 622, spineW: 36,
};

function drawKilnBackdropAndFrame(ctx, heatRatio, stokedActive, timeSec, layoutOverride) {
  const L = layoutOverride || KILN_LAYOUT;
  const tex = initKilnTextures();
  const h = clampVal(heatRatio, 0, 1);

  ctx.fillStyle = ctx.createPattern(tex.brickPattern, 'repeat') || '#160d0e';
  ctx.fillRect(0, 0, 1280, 720);

  const boost = 0.24 + h * 0.44 + (stokedActive ? 0.14 : 0);
  fillLinearGradientRect(ctx, 0, 220, 1280, 500, [
    [0, 'rgba(10, 7, 10, 0.9)'],
    [0.65, `rgba(186, 62, 22, ${(boost * 0.5).toFixed(3)})`],
    [1, `rgba(242, 82, 28, ${boost.toFixed(3)})`],
  ]);
  ctx.fillStyle = 'rgba(10, 7, 10, 0.9)';
  ctx.fillRect(0, 0, 1280, 220);

  drawIronMuralTray(ctx, L.leftX, L.panelY, L.panelW, L.panelH, h, stokedActive);
  drawIronMuralTray(ctx, L.rightX, L.panelY, L.panelW, L.panelH, h, stokedActive);
  drawCenterPyrometerSpine(ctx, L.spineX, L.panelY, L.spineW, L.panelH, h, stokedActive, timeSec);
}

function drawIronMuralTray(ctx, x, y, w, h, heatRatio, stokedActive) {
  const pad = 6;
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.82)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#140f12';
  drawRoundedRectPath(ctx, x - pad, y - pad, w + pad * 2, h + pad * 2, 8);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  const rim = ctx.createLinearGradient(x, y, x, y + h);
  rim.addColorStop(0, '#5a4435');
  rim.addColorStop(0.5, '#241b1e');
  rim.addColorStop(1, stokedActive ? '#e05820' : '#7a311a');
  ctx.strokeStyle = rim;
  ctx.lineWidth = 3.4;
  drawRoundedRectPath(ctx, x - pad + 1, y - pad + 1, w + pad * 2 - 2, h + pad * 2 - 2, 7);
  ctx.stroke();

  for (const [rx, ry] of [[x - 2, y - 2], [x + w + 2, y - 2], [x - 2, y + h + 2], [x + w + 2, y + h + 2]]) {
    const rg = ctx.createRadialGradient(rx - 1, ry - 1, 0.5, rx, ry, 3.8);
    rg.addColorStop(0, '#fff0ad');
    rg.addColorStop(0.6, '#be842d');
    rg.addColorStop(1, '#3b2410');
    fillStrokeCircle(ctx, rx, ry, 3.4, rg);
  }
  ctx.restore();
}

function drawPlateBezelPlaques(ctx, heatRatio, layoutOverride) {
  const L = layoutOverride || KILN_LAYOUT;
  ctx.save();
  for (const p of [{ x: L.leftX + L.panelW * 0.5, label: 'MASTER PLATE' }, { x: L.rightX + L.panelW * 0.5, label: 'TRIAL FIRING' }]) {
    const py = L.panelY + L.panelH + 1;
    ctx.fillStyle = 'rgba(20, 12, 13, 0.96)';
    drawRoundedRectPath(ctx, p.x - 66, py - 9, 132, 18, 5);
    ctx.fill();
    ctx.strokeStyle = heatRatio > 0.72 ? '#ff843a' : '#c9973b';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.fillStyle = '#f5e4c4';
    ctx.font = 'bold 10px "Trebuchet MS", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.label, p.x, py + 0.5);
  }
  ctx.restore();
}

function drawCenterPyrometerSpine(ctx, x, y, w, h, heatRatio, stokedActive, timeSec) {
  ctx.save();
  const cx = x + w * 0.5;
  const colGrad = ctx.createLinearGradient(x, y, x + w, y);
  colGrad.addColorStop(0, '#0f0a0c');
  colGrad.addColorStop(0.35, '#302326');
  colGrad.addColorStop(0.65, '#1d1519');
  colGrad.addColorStop(1, '#0d090b');
  ctx.fillStyle = colGrad;
  drawRoundedRectPath(ctx, x + 3, y - 4, w - 6, h + 8, 6);
  ctx.fill();
  ctx.strokeStyle = '#6c5136';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const tubeTop = y + 48;
  const tubeBot = y + h - 54;
  const tubeH = tubeBot - tubeTop;
  ctx.fillStyle = '#090608';
  drawRoundedRectPath(ctx, cx - 5, tubeTop, 10, tubeH, 5);
  ctx.fill();

  const fillH = Math.max(14, tubeH * clampVal(heatRatio, 0.05, 1));
  const merc = ctx.createLinearGradient(0, tubeBot, 0, tubeTop);
  merc.addColorStop(0, '#ffe470');
  merc.addColorStop(0.45, '#ff7a24');
  merc.addColorStop(0.85, '#e02f14');
  merc.addColorStop(1, '#ff4818');
  ctx.save();
  ctx.shadowColor = stokedActive ? '#ff9933' : '#ff4d1a';
  ctx.shadowBlur = stokedActive ? 15 : 9;
  ctx.fillStyle = merc;
  drawRoundedRectPath(ctx, cx - 3.6, tubeBot - fillH, 7.2, fillH, 3.5);
  ctx.fill();
  ctx.restore();

  for (let i = 0; i <= 8; i++) {
    const ty = tubeTop + (tubeH * i) / 8;
    const major = i % 2 === 0;
    ctx.strokeStyle = i <= 2 ? '#ff6a3a' : '#c79f5e';
    ctx.lineWidth = major ? 1.5 : 1;
    ctx.beginPath();
    ctx.moveTo(cx - (major ? 10 : 7), ty);
    ctx.lineTo(cx - 5.5, ty);
    ctx.moveTo(cx + 5.5, ty);
    ctx.lineTo(cx + (major ? 10 : 7), ty);
    ctx.stroke();
  }

  const pulse = 0.85 + Math.sin(timeSec * (stokedActive ? 7.5 : 3.5)) * 0.15;
  const bulbY = tubeBot + 22;
  const bulb = ctx.createRadialGradient(cx - 2, bulbY - 2, 1, cx, bulbY, 12);
  bulb.addColorStop(0, '#fff4b8');
  bulb.addColorStop(0.45, '#ff8e2b');
  bulb.addColorStop(1, '#941f0b');
  ctx.save();
  ctx.shadowColor = `rgba(255, 110, 32, ${(0.8 * pulse).toFixed(3)})`;
  ctx.shadowBlur = 14;
  fillStrokeCircle(ctx, cx, bulbY, 10, bulb, '#d4a24d', 1.6);
  ctx.restore();

  const tempC = Math.round(680 + clampVal(heatRatio, 0, 1) * 420);
  ctx.fillStyle = heatRatio > 0.72 ? '#61150e' : '#1b1418';
  drawRoundedRectPath(ctx, cx - 15, y + 6, 30, 34, 4);
  ctx.fill();
  ctx.strokeStyle = heatRatio > 0.72 ? '#ff6d36' : '#a88044';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.fillStyle = heatRatio > 0.72 ? '#ffd27d' : '#f3e9d2';
  ctx.font = 'bold 10px "Trebuchet MS", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(tempC), cx, y + 18);
  ctx.fillStyle = '#d99a4a';
  ctx.font = 'bold 9px "Trebuchet MS", sans-serif';
  ctx.fillText('°C', cx, y + 30);
  ctx.restore();
}

// UNMISTAKABLE PHYSICAL TIME PRESSURE IN THE FRAME:
// 1) Heavy riveted Forged-Iron & Crimson-Copper Kiln Heat-Damper descending smoothly from top edge (clamped safely above anomalies!)
// 2) Incandescent Rising Molten Furnace Hearth Glow & glowing ember cracks along bottom & sides!
function drawOverfireFramePressure(ctx, panelX, panelY, panelW, panelH, heatRatio, stokedActive, timeSec, seed) {
  const h = clampVal(heatRatio, 0, 1);

  ctx.save();
  ctx.beginPath();
  ctx.rect(panelX, panelY, panelW, panelH);
  ctx.clip();

  // 1. PHYSICAL DESCENDING KILN DAMPER SHUTTER (visibly squeezes top headroom, clamped <= 54px so top anomalies stay 100% clear!)
  const damperH = Math.round(24 + h * 30);
  const dGrad = ctx.createLinearGradient(0, panelY, 0, panelY + damperH);
  dGrad.addColorStop(0, '#361214');
  dGrad.addColorStop(0.55, '#591a18');
  dGrad.addColorStop(0.88, stokedActive ? '#8f2918' : '#6b2019');
  dGrad.addColorStop(1, '#260d0e');

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = dGrad;
  ctx.fillRect(panelX, panelY, panelW, damperH);
  ctx.restore();

  // Ribbed cast-iron kiln baffles + incandescent glowing furnace damper vents!
  const bayW = panelW / 12;
  for (let i = 0; i < 12; i++) {
    const bx = panelX + i * bayW;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(0, 0, 0, 0.24)' : 'rgba(255, 198, 128, 0.06)';
    ctx.fillRect(bx, panelY, bayW, damperH - 5);
    // Glowing thermal draft louver slit inside every other baffle
    if (i % 2 === 1) {
      const slitAlpha = 0.25 + h * 0.65 + (stokedActive ? 0.15 : 0);
      ctx.fillStyle = `rgba(255, 138, 42, ${clampVal(slitAlpha, 0, 1).toFixed(3)})`;
      drawRoundedRectPath(ctx, bx + 9, panelY + damperH - 17, bayW - 18, 6, 3);
      ctx.fill();
    }
  }

  // Ornate forged-brass damper lip + hanging bronze tassel rivets
  const lipGrad = ctx.createLinearGradient(panelX, 0, panelX + panelW, 0);
  lipGrad.addColorStop(0, '#7a5224');
  lipGrad.addColorStop(0.5, '#ffd866');
  lipGrad.addColorStop(1, '#7a5224');
  ctx.fillStyle = lipGrad;
  ctx.fillRect(panelX, panelY + damperH - 4, panelW, 4);

  // Scalloped golden kiln valance teeth along bottom of damper (tactile, unmistakable at 320px!)
  ctx.fillStyle = '#e5a93c';
  for (let tx = panelX + 8; tx < panelX + panelW - 8; tx += 16) {
    ctx.beginPath();
    ctx.moveTo(tx, panelY + damperH);
    ctx.lineTo(tx + 8, panelY + damperH);
    ctx.lineTo(tx + 4, panelY + damperH + 5);
    ctx.closePath();
    ctx.fill();
  }

  // 2. Side forged-iron kiln side-curtain rails framing the recessed diorama
  const railW = 10 + h * 8;
  fillLinearGradientRect(ctx, panelX, panelY + damperH, railW, panelH - damperH, [
    [0, '#4a1718'], [0.65, '#2b0f12'], [1, 'rgba(20, 10, 12, 0)'],
  ], true);
  fillLinearGradientRect(ctx, panelX + panelW - railW, panelY + damperH, railW, panelH - damperH, [
    [0, 'rgba(20, 10, 12, 0)'], [0.35, '#2b0f12'], [1, '#4a1718'],
  ], true);

  // 3. Incandescent bottom molten hearth glow & rising ember motes
  const riseH = 38 + h * (stokedActive ? 116 : 92);
  const alpha = 0.16 + h * 0.44 + (stokedActive ? 0.12 : 0);
  fillLinearGradientRect(ctx, panelX, panelY + panelH - riseH, panelW, riseH, [
    [0, 'rgba(235, 118, 32, 0)'],
    [0.62, `rgba(235, 118, 32, ${(alpha * 0.44).toFixed(3)})`],
    [1, `rgba(255, 84, 24, ${alpha.toFixed(3)})`],
  ]);

  const eRng = new SeededRng(seed * 31 + 9);
  for (let i = 0; i < (stokedActive ? 20 : 10); i++) {
    const ex = panelX + eRng.range(18, panelW - 18);
    const travel = (timeSec * (0.28 + h * 0.35) + eRng.range(0, 1)) % 1;
    const ey = panelY + panelH - travel * (56 + h * 92);
    const fade = (1 - travel) * (0.45 + h * 0.52);
    fillStrokeCircle(ctx, ex + Math.sin(timeSec * 3.1 + i * 1.7) * 7, ey, eRng.range(1.2, 2.6),
      i % 3 === 0 ? `rgba(255, 238, 146, ${fade.toFixed(3)})` : `rgba(255, 124, 38, ${fade.toFixed(3)})`);
  }

  if (h > 0.35) {
    ctx.strokeStyle = `rgba(255, 134, 46, ${((h - 0.35) * 0.85).toFixed(3)})`;
    ctx.lineWidth = 2.4;
    ctx.strokeRect(panelX + 1.5, panelY + 1.5, panelW - 3, panelH - 3);
  }
  ctx.restore();
}
