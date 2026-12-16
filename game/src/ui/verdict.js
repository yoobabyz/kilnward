// Shot 4 Screen: Master Kiln Firing Verdict — Full-width gold-stamped result banner, side-by-side
// revealed inspection plates with all anomalies indexed, Glaze Flaw Ledger, Season Progress & Controls.

const VERDICT_HITBOXES = {
  nextBtn: null,
  replayBtn: null,
  atlasBtn: null,
};

function renderKilnVerdictScreen(ctx, engine) {
  const tex = initKilnTextures();
  const brickPat = ctx.createPattern(tex.brickPattern, 'repeat');
  ctx.fillStyle = brickPat || '#160d0e';
  ctx.fillRect(0, 0, 1280, 720);

  const glow = ctx.createRadialGradient(640, 120, 40, 640, 360, 760);
  glow.addColorStop(0, engine.won ? 'rgba(242, 182, 54, 0.28)' : 'rgba(224, 58, 28, 0.34)');
  glow.addColorStop(0.6, 'rgba(20, 12, 14, 0.82)');
  glow.addColorStop(1, 'rgba(8, 5, 8, 0.95)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 720);

  // 1. FULL-WIDTH DRAMATIC GOLD-STAMPED RESULT HEADLINE (crisp & massive even at 250x140 thumbnail!)
  const headBg = ctx.createLinearGradient(0, 0, 0, 114);
  headBg.addColorStop(0, engine.won ? '#2a1c12' : '#381210');
  headBg.addColorStop(1, '#140c0e');
  ctx.fillStyle = headBg;
  ctx.fillRect(0, 0, 1280, 114);

  const rail = ctx.createLinearGradient(0, 112, 1280, 112);
  rail.addColorStop(0, '#5a3d1e');
  rail.addColorStop(0.5, engine.won ? '#ffd84d' : '#ff6836');
  rail.addColorStop(1, '#5a3d1e');
  ctx.fillStyle = rail;
  ctx.fillRect(0, 112, 1280, 3);

  const accuracy = engine.clicksTotal > 0 ? Math.round((engine.clicksHit / engine.clicksTotal) * 100) : 100;
  const rankTitle = !engine.won
    ? 'KILN OVERFIRE · 1100°C REACHED'
    : accuracy >= 90 && engine.hintsUsed <= 1
      ? 'MURAL AUTHENTICATED · MASTER POTTER'
      : 'MURAL AUTHENTICATED · KILN ARTISAN';

  ctx.fillStyle = engine.won ? '#ffd84d' : '#ff8a54';
  ctx.font = 'bold 36px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(rankTitle, 640, 42);

  const facts = `${engine.foundSet.size}/${engine.anomalies.length} WELDED  ·  ${accuracy}% ACCURACY  ·  MAX DRAFT ×${engine.maxStreak}  ·  ${engine.score.toLocaleString('en-US')} PTS  ·  PEAK ${engine.peakTempC}°C  ·  ${engine.formatTimeLeft()} MARGIN`;
  ctx.fillStyle = '#f3e6cc';
  ctx.font = 'bold 16px "Trebuchet MS", monospace';
  ctx.fillText(facts, 640, 86);

  // 2. SIDE-BY-SIDE REVEALED MASTER & TRIAL INSPECTION PLATES (y: 132..434)
  const plateW = 414;
  const plateH = 294;
  const leftPlateX = 48;
  const rightPlateX = 482;
  const plateY = 134;
  const painter = getBiomePainter(engine.mural.biome);

  drawVerdictInspectionPlate(ctx, leftPlateX, plateY, plateW, plateH, painter, {}, engine, 'MASTER PLATE (ORIGINAL)');
  drawVerdictInspectionPlate(ctx, rightPlateX, plateY, plateW, plateH, painter, engine.variantFlags, engine, 'TRIAL FIRING (ALL FLAWS REVEALED)');

  // 3. RIGHT CURATOR MEDAL & SEASON PROGRESSION LEDGER CARD (x: 920..1234, y: 134..428)
  const cardX = 920;
  const cardY = 134;
  const cardW = 314;
  const cardH = 294;
  ctx.fillStyle = 'rgba(20, 14, 16, 0.94)';
  drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, 10);
  ctx.fill();
  ctx.strokeStyle = '#c9973b';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Golden Kintsugi Wax-Seal Medal Emblem
  const sealX = cardX + cardW * 0.5;
  const sealY = cardY + 62;
  const sGrad = ctx.createRadialGradient(sealX - 8, sealY - 8, 4, sealX, sealY, 40);
  sGrad.addColorStop(0, '#fff7bd');
  sGrad.addColorStop(0.55, engine.won ? '#f0b83a' : '#c94c2c');
  sGrad.addColorStop(1, engine.won ? '#8c5610' : '#5e1a12');
  ctx.fillStyle = sGrad;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ffe582';
  ctx.lineWidth = 2.4;
  ctx.stroke();

  ctx.fillStyle = '#1b0e08';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(engine.won ? 'S+' : 'OVF', sealX, sealY + 2);

  ctx.fillStyle = '#ffe27a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(`CHAMBER ${engine.mural.chamberRoman} · MURAL ${engine.mural.muralNumber}/30`, sealX, cardY + 122);
  ctx.fillStyle = '#d9c5a2';
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.fillText(engine.mural.chamberTitle.toUpperCase(), sealX, cardY + 144);

  // Season Authentication Progress Bar (`14/30 KILN SEASON`)
  const doneCount = engine.completedMurals.size;
  const barX = cardX + 24;
  const barY = cardY + 176;
  const barW = cardW - 48;
  ctx.fillStyle = '#e7d5b2';
  ctx.font = 'bold 13px "Trebuchet MS", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`KILN SEASON PROGRESS: ${doneCount} / 30`, barX, barY - 8);

  ctx.fillStyle = '#261a1d';
  drawRoundedRectPath(ctx, barX, barY + 4, barW, 14, 7);
  ctx.fill();
  const progW = Math.max(12, barW * (doneCount / 30));
  const pGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
  pGrad.addColorStop(0, '#e8992e');
  pGrad.addColorStop(1, '#ffe26a');
  ctx.fillStyle = pGrad;
  drawRoundedRectPath(ctx, barX, barY + 4, progW, 14, 7);
  ctx.fill();

  // Next Chamber Unlock Callout
  const nextMural = ALL_KILN_MURALS[Math.min(29, engine.mural.globalIndex + 1)];
  ctx.fillStyle = '#82e0b4';
  ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`NEXT READY: MURAL ${nextMural.muralNumber} (${nextMural.diffCount} DIFFS)`, sealX, cardY + 236);
  ctx.fillStyle = '#cbb792';
  ctx.font = '12px "Trebuchet MS", sans-serif';
  ctx.fillText(`MODE: ${engine.getModeConfig().name} · PRISMS USED: ${engine.hintsUsed}/${engine.hintsMax}`, sealX, cardY + 260);

  // 4. GLAZE FLAW AUTHENTICATION LEDGER (2 clean rows showing ALL found/revealed flaws!)
  const legY = 446;
  ctx.fillStyle = 'rgba(18, 12, 14, 0.92)';
  drawRoundedRectPath(ctx, 48, legY, 1186, 174, 10);
  ctx.fill();
  ctx.strokeStyle = '#7d5c32';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#ffe17a';
  ctx.font = 'bold 14px "Trebuchet MS", monospace';
  ctx.textAlign = 'left';
  ctx.fillText(`AUTHENTICATED CERAMIC FLAW LEDGER (${engine.anomalies.length} ANOMALIES INSPECTED):`, 66, legY + 22);

  const cols = 5;
  const chipW = 220;
  const chipH = 54;
  for (let i = 0; i < Math.min(10, engine.anomalies.length); i++) {
    const a = engine.anomalies[i];
    const cls = GLAZE_FLAW_CLASSES.find((c) => c.id === a.kind) || GLAZE_FLAW_CLASSES[0];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const fx = 66 + col * (chipW + 12);
    const fy = legY + 40 + row * (chipH + 10);
    const wasFound = engine.foundSet.has(a.id);

    ctx.fillStyle = wasFound ? '#221819' : '#2e1616';
    drawRoundedRectPath(ctx, fx, fy, chipW, chipH, 7);
    ctx.fill();
    ctx.strokeStyle = wasFound ? '#d4a142' : '#c94c38';
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Number seal pip
    ctx.fillStyle = wasFound ? '#ffd84d' : '#ff6b42';
    ctx.beginPath();
    ctx.arc(fx + 20, fy + 27, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#180d0a';
    ctx.font = 'bold 12px "Trebuchet MS", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(String(i + 1), fx + 20, fy + 27.5);

    ctx.fillStyle = '#f3e9d2';
    ctx.font = 'bold 13px "Trebuchet MS", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(a.label, fx + 38, fy + 20);

    ctx.fillStyle = cls.color;
    ctx.font = 'bold 11px "Trebuchet MS", monospace';
    ctx.fillText(`${cls.name.toUpperCase()} · ${wasFound ? 'WELDED' : 'MISSED'}`, fx + 38, fy + 39);
  }

  // 5. ACTION BUTTONS BAR (y: 638..696)
  VERDICT_HITBOXES.nextBtn = drawVerdictActionButton(ctx, 270, 640, 260, 52, '#f0a636', '#b8531b', '#180c08', 'NEXT MURAL  [ENTER]');
  VERDICT_HITBOXES.replayBtn = drawVerdictActionButton(ctx, 550, 640, 210, 52, '#2a2024', '#181214', '#ffe27a', 'REFIRE MURAL  [R]');
  VERDICT_HITBOXES.atlasBtn = drawVerdictActionButton(ctx, 780, 640, 230, 52, '#1c3758', '#112238', '#d6f0ff', 'CHAMBER ATLAS  [ESC]');
}

function drawVerdictInspectionPlate(ctx, x, y, w, h, painter, flags, engine, caption) {
  ctx.save();
  const headerH = 22;
  const imgY = y + headerH;
  const imgH = h - headerH;

  ctx.fillStyle = '#140f12';
  drawRoundedRectPath(ctx, x - 4, y - 4, w + 8, h + 8, 8);
  ctx.fill();
  ctx.strokeStyle = '#b68638';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  // Dedicated bezel header above the reveal plate so zero gold seals touch caption text
  ctx.fillStyle = '#1d1416';
  ctx.fillRect(x, y, w, headerH);
  ctx.fillStyle = '#ffe17a';
  ctx.font = 'bold 11px "Trebuchet MS", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(caption, x + w * 0.5, y + headerH * 0.5);

  ctx.save();
  drawRoundedRectPath(ctx, x, imgY, w, imgH, 4);
  ctx.clip();
  ctx.translate(x, imgY);
  ctx.scale(w / KILN_LAYOUT.panelW, imgH / KILN_LAYOUT.panelH);
  painter(ctx, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH, flags, engine.mural.paletteShift);
  ctx.restore();

  // Draw crisp miniature Kintsugi gold seals for every anomaly
  for (let i = 0; i < engine.anomalies.length; i++) {
    const a = engine.anomalies[i];
    const sx = x + (a.x / KILN_LAYOUT.panelW) * w;
    const sy = imgY + (a.y / KILN_LAYOUT.panelH) * imgH;
    drawKintsugiGoldSeal(ctx, sx, sy, i + 1, 0, true);
  }
  ctx.restore();
}

function drawVerdictActionButton(ctx, x, y, w, h, topCol, botCol, textCol, label) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, topCol);
  g.addColorStop(1, botCol);
  ctx.fillStyle = g;
  drawRoundedRectPath(ctx, x, y, w, h, 9);
  ctx.fill();
  ctx.strokeStyle = '#ffd84d';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = textCol;
  ctx.font = 'bold 15px "Trebuchet MS", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w * 0.5, y + h * 0.5 + 0.5);
  return { x, y, w, h };
}

function handleVerdictClick(x, y, engine) {
  const hit = (b) => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  if (hit(VERDICT_HITBOXES.nextBtn)) {
    const nextIdx = (engine.mural.globalIndex + 1) % ALL_KILN_MURALS.length;
    engine.startMural(nextIdx, engine.modeId, engine.extraSeed + 1);
    return true;
  }
  if (hit(VERDICT_HITBOXES.replayBtn)) {
    engine.startMural(engine.mural.globalIndex, engine.modeId, engine.extraSeed);
    return true;
  }
  if (hit(VERDICT_HITBOXES.atlasBtn)) {
    engine.screen = 'atlas';
    return true;
  }
  return false;
}
