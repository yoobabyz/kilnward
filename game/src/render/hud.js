// Forged-brass and glazed-ivory HUD header, furnace grate footer, and content/control strips.

function drawKilnHudHeader(ctx, hudState) {
  ctx.save();

  // Forged dark-iron header bar (y: 0..54)
  const bg = ctx.createLinearGradient(0, 0, 0, 54);
  bg.addColorStop(0, '#1c1417');
  bg.addColorStop(1, '#110c0e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1280, 54);

  // Brass bottom bezel rail
  const rail = ctx.createLinearGradient(0, 52, 1280, 52);
  rail.addColorStop(0, '#4f3a22');
  rail.addColorStop(0.5, '#d9a441');
  rail.addColorStop(1, '#4f3a22');
  ctx.fillStyle = rail;
  ctx.fillRect(0, 52, 1280, 2);

  // LEFT: Brand emblem + Active Chamber / Mural label
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 19px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('KILNWARD', 20, 20);

  ctx.fillStyle = '#d9c5a2';
  ctx.font = 'bold 11px "Trebuchet MS", sans-serif';
  const subTitle = `${hudState.chamberLabel} · ${hudState.muralLabel}`;
  ctx.fillText(subTitle, 20, 40);

  // CENTER: Unmistakable tabular Found / Remain Counter + Live Kiln Timer Bar
  const counterW = 324;
  const counterX = 640 - counterW * 0.5;
  ctx.fillStyle = '#0d090b';
  drawRoundedRectPath(ctx, counterX, 6, counterW, 42, 8);
  ctx.fill();
  ctx.strokeStyle = hudState.heatRatio > 0.72 ? '#ff6a33' : '#c9973b';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  const remain = Math.max(0, hudState.totalDiffs - hudState.foundCount);
  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 18px "Trebuchet MS", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`${hudState.foundCount} / ${hudState.totalDiffs} FOUND`, 640 - 68, 22);

  ctx.fillStyle = '#f3e9d2';
  ctx.font = 'bold 16px "Trebuchet MS", monospace';
  ctx.fillText(`·  ${remain} REMAIN`, 640 + 72, 22);

  // Slim embedded heat/time gauge inside counter pill (generous clearance before temp text)
  const barX = counterX + 14;
  const barY = 36;
  const barW = 166;
  ctx.fillStyle = '#24181b';
  drawRoundedRectPath(ctx, barX, barY, barW, 6, 3);
  ctx.fill();

  const fillW = Math.max(4, barW * clampVal(hudState.heatRatio, 0, 1));
  const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  barGrad.addColorStop(0, '#f2b841');
  barGrad.addColorStop(0.65, '#eb6524');
  barGrad.addColorStop(1, '#ff331a');
  ctx.fillStyle = barGrad;
  drawRoundedRectPath(ctx, barX, barY, fillW, 6, 3);
  ctx.fill();

  ctx.fillStyle = hudState.heatRatio > 0.72 ? '#ff8b52' : '#e8d4ad';
  ctx.font = 'bold 12px "Trebuchet MS", monospace';
  ctx.textAlign = 'right';
  ctx.fillText(`${hudState.timeText} · ${hudState.tempC}°C`, counterX + counterW - 12, 39);

  // RIGHT: Score, Streak, [Q] Stoked Draft pill, [H] Cobalt Prism charges, Atlas button
  drawHudPill(
    ctx,
    812,
    10,
    126,
    34,
    hudState.stokedActive ? '#4a1b10' : '#1b1418',
    hudState.stokedActive ? '#ff9338' : '#7a5c32',
    `[Q] DRAFT ×${hudState.streak}`,
    hudState.stokedActive ? '#ffe47a' : '#d8c5a0',
  );

  drawHudPill(
    ctx,
    946,
    10,
    122,
    34,
    hudState.prismActive ? '#123456' : '#1b1418',
    hudState.prismActive ? '#7cd4ff' : '#4a7ea8',
    `[H] PRISM ${hudState.hintsLeft}/${hudState.hintsMax}`,
    hudState.prismActive ? '#d8f4ff' : '#aedcff',
  );

  drawHudPill(
    ctx,
    1076,
    10,
    104,
    34,
    '#1b1418',
    '#8c6b36',
    `${hudState.score.toLocaleString('en-US')} PT`,
    '#f3e9d2',
  );

  drawHudPill(
    ctx,
    1188,
    10,
    72,
    34,
    '#22191d',
    '#7d623b',
    hudState.muted ? '[M] OFF' : '[ESC] MAP',
    '#e4d1ad',
  );

  ctx.restore();
}

function drawHudPill(ctx, x, y, w, h, fill, stroke, text, textCol) {
  ctx.fillStyle = fill;
  drawRoundedRectPath(ctx, x, y, w, h, 7);
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = textCol;
  ctx.font = 'bold 13px "Trebuchet MS", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w * 0.5, y + h * 0.5 + 0.5);
}

function drawKilnHudFooter(ctx, hudState) {
  ctx.save();
  const y = 652;
  const h = 68;

  // Dark forged iron hearth rail + glowing bottom furnace grate vents
  const bg = ctx.createLinearGradient(0, y, 0, 720);
  bg.addColorStop(0, '#130e10');
  bg.addColorStop(1, '#21100e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, y, 1280, h);

  // Subtle glowing furnace grate vents along bottom edge
  const grateIntensity = 0.25 + clampVal(hudState.heatRatio, 0, 1) * 0.55 + (hudState.stokedActive ? 0.18 : 0);
  for (let gx = 48; gx < 1232; gx += 44) {
    const gGrad = ctx.createLinearGradient(0, 718, 0, 704);
    gGrad.addColorStop(0, `rgba(255, 114, 34, ${grateIntensity.toFixed(3)})`);
    gGrad.addColorStop(1, 'rgba(255, 114, 34, 0)');
    ctx.fillStyle = gGrad;
    drawRoundedRectPath(ctx, gx, 704, 24, 14, 3);
    ctx.fill();
  }

  // Brass top trim line
  ctx.fillStyle = '#6f512a';
  ctx.fillRect(0, y, 1280, 1.5);

  // LEFT CONTROLS STRIP (unique hotkeys, >=14px crisp legible typography)
  ctx.fillStyle = '#e7d7b8';
  ctx.font = 'bold 14px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const controls = 'CLICK Weld Seal  ·  SPACE Raking Lamp  ·  Q Stoked Draft  ·  H Cobalt Prism  ·  WASD/ARROWS Aim';
  ctx.fillText(controls, 22, y + 23);

  // Sub-line live mechanic explanation
  ctx.fillStyle = '#c89b62';
  ctx.font = '13px "Trebuchet MS", sans-serif';
  const modeHint = hudState.stokedActive
    ? 'STOKED DRAFT ARMED: Heat rises 1.6× faster — accurate Kintsugi welds vent -120°C (+8s) at bonus streak!'
    : 'Compare Master Plate & Trial Firing — spot glazed ceramic flaws before the kiln reaches 1100°C Overfire.';
  ctx.fillText(modeHint, 22, y + 46);

  // RIGHT TRUTHFUL CONTENT STRIP (always inside frame & razor sharp at 768x480!)
  const stripText = '30 MURALS · 6 CHAMBERS (5–15 DIFFS) · 10 GLAZE FLAWS · 5 MODES';
  ctx.font = 'bold 14px "Trebuchet MS", monospace';
  const tw = ctx.measureText(stripText).width;
  const sw = tw + 26;
  const sx = 1260 - sw;

  ctx.fillStyle = 'rgba(24, 15, 14, 0.92)';
  drawRoundedRectPath(ctx, sx, y + 12, sw, 36, 8);
  ctx.fill();
  ctx.strokeStyle = '#d19b3d';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#ffe17a';
  ctx.textAlign = 'center';
  ctx.fillText(stripText, sx + sw * 0.5, y + 30.5);

  ctx.restore();
}

// Prominent full-width escalated payoff ribbon rendered cleanly on late-tier / Shot 2 states (y: 54..96)
function drawEscalatedPayoffBanner(ctx, headline, subline) {
  ctx.save();
  const bg = ctx.createLinearGradient(0, 54, 0, 96);
  bg.addColorStop(0, '#4d1910');
  bg.addColorStop(1, '#260d0b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 54, 1280, 42);

  ctx.fillStyle = '#ff8b38';
  ctx.fillRect(0, 95, 1280, 1.5);

  ctx.fillStyle = '#ffe47a';
  ctx.font = 'bold 17px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(headline, 640, 68);

  if (subline) {
    ctx.fillStyle = '#f3d2b0';
    ctx.font = 'bold 11px "Trebuchet MS", monospace';
    ctx.fillText(subline, 640, 86);
  }
  ctx.restore();
}

function drawKeyboardReticle(ctx, x, y, timeSec) {
  const pulse = 1 + Math.sin(timeSec * 6) * 0.1;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pulse, pulse);
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-22, 0);
  ctx.lineTo(-9, 0);
  ctx.moveTo(9, 0);
  ctx.lineTo(22, 0);
  ctx.moveTo(0, -22);
  ctx.lineTo(0, -9);
  ctx.moveTo(0, 9);
  ctx.lineTo(0, 22);
  ctx.stroke();
  ctx.restore();
}
