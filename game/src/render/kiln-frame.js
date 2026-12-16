// Wrought-iron and fired-brick master kiln frame, Rising Kiln Overfire glow, and Center Pyrometer.

const KILN_LAYOUT = {
  width: 1280, height: 720, headerH: 54, footerY: 652, footerH: 68,
  panelW: 602, panelH: 582, leftX: 20, rightX: 658, panelY: 62, spineX: 622, spineW: 36,
};

function drawKilnBackdropAndFrame(ctx, heatRatio, stokedActive, timeSec, layoutOverride) {
  const L = layoutOverride || KILN_LAYOUT;
  const tex = initKilnTextures();
  const h = clampVal(heatRatio, 0, 1);

  ctx.fillStyle = ctx.createPattern(tex.brickPattern, 'repeat') || '#180f10';
  ctx.fillRect(0, 0, 1280, 720);

  const boost = 0.24 + h * 0.42 + (stokedActive ? 0.14 : 0);
  fillLinearGradientRect(ctx, 0, 240, 1280, 480, [
    [0, 'rgba(12, 8, 11, 0.88)'],
    [0.68, `rgba(180, 58, 22, ${(boost * 0.48).toFixed(3)})`],
    [1, `rgba(232, 75, 31, ${boost.toFixed(3)})`],
  ]);
  ctx.fillStyle = 'rgba(12, 8, 11, 0.88)';
  ctx.fillRect(0, 0, 1280, 240);

  const vig = ctx.createRadialGradient(640, 352, 260, 640, 360, 780);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(1, 'rgba(6, 4, 6, 0.72)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 1280, 720);

  drawIronMuralTray(ctx, L.leftX, L.panelY, L.panelW, L.panelH, h, stokedActive);
  drawIronMuralTray(ctx, L.rightX, L.panelY, L.panelW, L.panelH, h, stokedActive);
  drawCenterPyrometerSpine(ctx, L.spineX, L.panelY, L.spineW, L.panelH, h, stokedActive, timeSec);
}

function drawIronMuralTray(ctx, x, y, w, h, heatRatio, stokedActive) {
  const pad = 6;
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.78)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#141013';
  drawRoundedRectPath(ctx, x - pad, y - pad, w + pad * 2, h + pad * 2, 8);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  const rim = ctx.createLinearGradient(x, y, x, y + h);
  rim.addColorStop(0, '#44383d');
  rim.addColorStop(0.55, '#221a1e');
  rim.addColorStop(1, stokedActive ? '#d4521e' : '#702e1a');
  ctx.strokeStyle = rim;
  ctx.lineWidth = 3.4;
  drawRoundedRectPath(ctx, x - pad + 1, y - pad + 1, w + pad * 2 - 2, h + pad * 2 - 2, 7);
  ctx.stroke();

  for (const [rx, ry] of [[x - 2, y - 2], [x + w + 2, y - 2], [x - 2, y + h + 2], [x + w + 2, y + h + 2], [x + w * 0.5, y - 3]]) {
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
    ctx.fillStyle = 'rgba(20, 13, 14, 0.96)';
    drawRoundedRectPath(ctx, p.x - 66, py - 9, 132, 18, 5);
    ctx.fill();
    ctx.strokeStyle = heatRatio > 0.72 ? '#ff843a' : '#a87d3c';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.fillStyle = '#f0dec0';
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
  colGrad.addColorStop(0, '#100b0d');
  colGrad.addColorStop(0.35, '#2b2024');
  colGrad.addColorStop(0.65, '#1d1519');
  colGrad.addColorStop(1, '#0d090b');
  ctx.fillStyle = colGrad;
  drawRoundedRectPath(ctx, x + 3, y - 4, w - 6, h + 8, 6);
  ctx.fill();
  ctx.strokeStyle = '#574231';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  const tubeTop = y + 48;
  const tubeBot = y + h - 54;
  const tubeH = tubeBot - tubeTop;
  ctx.fillStyle = '#0a0709';
  drawRoundedRectPath(ctx, cx - 5, tubeTop, 10, tubeH, 5);
  ctx.fill();

  const fillH = Math.max(14, tubeH * clampVal(heatRatio, 0.05, 1));
  const merc = ctx.createLinearGradient(0, tubeBot, 0, tubeTop);
  merc.addColorStop(0, '#ffe26a');
  merc.addColorStop(0.45, '#ff7724');
  merc.addColorStop(0.85, '#e02f14');
  merc.addColorStop(1, '#ff4818');
  ctx.save();
  ctx.shadowColor = stokedActive ? '#ff9933' : '#ff4d1a';
  ctx.shadowBlur = stokedActive ? 14 : 9;
  ctx.fillStyle = merc;
  drawRoundedRectPath(ctx, cx - 3.6, tubeBot - fillH, 7.2, fillH, 3.5);
  ctx.fill();
  ctx.restore();

  for (let i = 0; i <= 8; i++) {
    const ty = tubeTop + (tubeH * i) / 8;
    const major = i % 2 === 0;
    ctx.strokeStyle = i <= 2 ? '#ff6a3a' : '#b79156';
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
  ctx.shadowColor = `rgba(255, 110, 32, ${(0.75 * pulse).toFixed(3)})`;
  ctx.shadowBlur = 14;
  fillStrokeCircle(ctx, cx, bulbY, 10, bulb, '#d4a24d', 1.6);
  ctx.restore();

  const tempC = Math.round(680 + clampVal(heatRatio, 0, 1) * 420);
  ctx.fillStyle = heatRatio > 0.72 ? '#59140e' : '#1b1418';
  drawRoundedRectPath(ctx, cx - 15, y + 6, 30, 34, 4);
  ctx.fill();
  ctx.strokeStyle = heatRatio > 0.72 ? '#ff6d36' : '#9c7840';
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

function drawOverfireFramePressure(ctx, panelX, panelY, panelW, panelH, heatRatio, stokedActive, timeSec, seed) {
  const h = clampVal(heatRatio, 0, 1);
  if (h <= 0.04) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(panelX, panelY, panelW, panelH);
  ctx.clip();

  const riseH = 38 + h * (stokedActive ? 132 : 108);
  const alpha = 0.16 + h * 0.42 + (stokedActive ? 0.12 : 0);
  fillLinearGradientRect(ctx, panelX, panelY + panelH - riseH, panelW, riseH, [
    [0, 'rgba(235, 118, 32, 0)'],
    [0.62, `rgba(235, 118, 32, ${(alpha * 0.44).toFixed(3)})`],
    [1, `rgba(255, 84, 24, ${alpha.toFixed(3)})`],
  ]);

  const sideClimb = panelH * (0.22 + h * 0.68);
  const sideW = 14 + h * 26;
  fillLinearGradientRect(ctx, panelX, panelY + panelH - sideClimb, sideW, sideClimb, [
    [0, `rgba(255, 76, 22, ${(alpha * 0.72).toFixed(3)})`], [1, 'rgba(255, 76, 22, 0)'],
  ], true);
  fillLinearGradientRect(ctx, panelX + panelW - sideW, panelY + panelH - sideClimb, sideW, sideClimb, [
    [0, 'rgba(255, 76, 22, 0)'], [1, `rgba(255, 76, 22, ${(alpha * 0.72).toFixed(3)})`],
  ], true);

  const crackCount = Math.floor(4 + h * 9);
  const rng = new SeededRng(seed * 73 + 19);
  for (let i = 0; i < crackCount; i++) {
    const e = i % 3;
    let cx = e === 0 ? panelX + rng.range(24, panelW - 24) : (e === 1 ? panelX : panelX + panelW);
    let cy = e === 0 ? panelY + panelH : panelY + panelH - rng.range(16, sideClimb * 0.85);
    let dir = (e === 0 ? -Math.PI * 0.5 : (e === 1 ? 0 : Math.PI)) + rng.range(-0.4, 0.4);
    const len = 14 + h * 34;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let s = 0; s < 3; s++) {
      dir += rng.range(-0.42, 0.42);
      cx += Math.cos(dir) * (len / 3);
      cy += Math.sin(dir) * (len / 3);
      ctx.lineTo(cx, cy);
    }
    ctx.strokeStyle = `rgba(255, 198, 72, ${(0.28 + h * 0.58).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  const eRng = new SeededRng(seed * 31 + 9);
  for (let i = 0; i < (stokedActive ? 18 : 10); i++) {
    const ex = panelX + eRng.range(14, panelW - 14);
    const travel = (timeSec * (0.28 + h * 0.35) + eRng.range(0, 1)) % 1;
    const ey = panelY + panelH - travel * (56 + h * 92);
    const fade = (1 - travel) * (0.45 + h * 0.5);
    fillStrokeCircle(ctx, ex + Math.sin(timeSec * 3.1 + i * 1.7) * 8, ey, eRng.range(1.2, 2.7),
      i % 3 === 0 ? `rgba(255, 234, 130, ${fade.toFixed(3)})` : `rgba(255, 114, 36, ${fade.toFixed(3)})`);
  }

  if (h > 0.35) {
    ctx.strokeStyle = `rgba(255, 128, 42, ${((h - 0.35) * 0.85).toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.strokeRect(panelX + 1.5, panelY + 1.5, panelW - 3, panelH - 3);
  }
  ctx.restore();
}
