// Shot 4 Screen: Master Kiln Firing Verdict — Full-width gold-stamped result banner, side-by-side
// revealed inspection plates, symmetric 10-card Glaze Flaw Ledger, Season Progress & Controls.

const VERDICT_HITBOXES = { nextBtn: null, replayBtn: null, atlasBtn: null };

function renderKilnVerdictScreen(ctx, engine) {
  const tex = initKilnTextures();
  ctx.fillStyle = ctx.createPattern(tex.brickPattern, 'repeat') || '#160d0e'; ctx.fillRect(0, 0, 1280, 720);
  const glow = ctx.createRadialGradient(640, 120, 40, 640, 360, 760);
  glow.addColorStop(0, engine.won ? 'rgba(242,182,54,0.28)' : 'rgba(224,58,28,0.34)');
  glow.addColorStop(0.6, 'rgba(20,12,14,0.82)'); glow.addColorStop(1, 'rgba(8,5,8,0.95)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 1280, 720);

  fillLinearGradientRect(ctx, 0, 0, 1280, 114, [[0, engine.won ? '#2a1c12' : '#381210'], [1, '#140c0e']]);
  fillLinearGradientRect(ctx, 0, 112, 1280, 3, [[0, '#5a3d1e'], [0.5, engine.won ? '#ffd84d' : '#ff6836'], [1, '#5a3d1e']], true);

  const acc = engine.clicksTotal > 0 ? Math.round((engine.clicksHit / engine.clicksTotal) * 100) : 100;
  const title = !engine.won ? 'KILN OVERFIRE · 1100°C REACHED'
    : (acc >= 90 && engine.hintsUsed <= 1 ? 'MURAL AUTHENTICATED · MASTER POTTER' : 'MURAL AUTHENTICATED · KILN ARTISAN');
  ctx.fillStyle = engine.won ? '#ffd84d' : '#ff8a54'; ctx.font = 'bold 36px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(title, 640, 42);
  ctx.fillStyle = '#f3e6cc'; ctx.font = 'bold 16px "Trebuchet MS", monospace';
  ctx.fillText(`${engine.foundSet.size}/${engine.anomalies.length} WELDED  ·  ${acc}% ACCURACY  ·  MAX DRAFT ×${engine.maxStreak}  ·  ${engine.score.toLocaleString('en-US')} PTS  ·  PEAK ${engine.peakTempC}°C  ·  ${engine.formatTimeLeft()} MARGIN`, 640, 86);

  const painter = getBiomePainter(engine.mural.biome);
  drawVerdictInspectionPlate(ctx, 48, 134, 414, 294, painter, {}, engine, 'MASTER PLATE (ORIGINAL)');
  drawVerdictInspectionPlate(ctx, 482, 134, 414, 294, painter, engine.variantFlags, engine, 'TRIAL FIRING (ALL FLAWS REVEALED)');

  const cx = 920, cy = 134, cw = 314, ch = 294, sx = cx + cw * 0.5, sy = cy + 62;
  ctx.fillStyle = 'rgba(20,14,16,0.94)'; drawRoundedRectPath(ctx, cx, cy, cw, ch, 10); ctx.fill();
  ctx.strokeStyle = '#c9973b'; ctx.lineWidth = 1.8; ctx.stroke();

  const sg = ctx.createRadialGradient(sx - 8, sy - 8, 4, sx, sy, 40);
  sg.addColorStop(0, '#fff7bd'); sg.addColorStop(0.55, engine.won ? '#f0b83a' : '#c94c2c'); sg.addColorStop(1, engine.won ? '#8c5610' : '#5e1a12');
  fillStrokeCircle(ctx, sx, sy, 38, sg, '#ffe582', 2.4);
  ctx.fillStyle = '#1b0e08'; ctx.font = 'bold 26px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText(engine.won ? 'S+' : 'OVF', sx, sy + 2);
  ctx.fillStyle = '#ffe27a'; ctx.font = 'bold 16px Georgia, serif'; ctx.fillText(`CHAMBER ${engine.mural.chamberRoman} · MURAL ${engine.mural.muralNumber}/36`, sx, cy + 122);
  ctx.fillStyle = '#d9c5a2'; ctx.font = 'bold 13px "Trebuchet MS", sans-serif'; ctx.fillText(engine.mural.chamberTitle.toUpperCase(), sx, cy + 144);

  const done = engine.completedMurals.size, bx = cx + 24, by = cy + 176, bw = cw - 48;
  ctx.fillStyle = '#e7d5b2'; ctx.font = 'bold 13px "Trebuchet MS", monospace'; ctx.textAlign = 'left';
  ctx.fillText(`KILN SEASON PROGRESS: ${done} / 36`, bx, by - 8);
  ctx.fillStyle = '#261a1d'; drawRoundedRectPath(ctx, bx, by + 4, bw, 14, 7); ctx.fill();
  ctx.fillStyle = makeLinGrad(ctx, bx, 0, bx + bw, 0, [[0, '#e8992e'], [1, '#ffe26a']]);
  drawRoundedRectPath(ctx, bx, by + 4, Math.max(12, bw * (done / 36)), 14, 7); ctx.fill();

  const nextM = ALL_KILN_MURALS[Math.min(35, engine.mural.globalIndex + 1)];
  ctx.fillStyle = '#82e0b4'; ctx.font = 'bold 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText(`NEXT READY: MURAL ${nextM.muralNumber} (${nextM.diffCount} DIFFS)`, sx, cy + 236);
  ctx.fillStyle = '#cbb792'; ctx.font = '12px "Trebuchet MS", sans-serif';
  ctx.fillText(`MODE: ${engine.getModeConfig().name} · PRISMS USED: ${engine.hintsUsed}/${engine.hintsMax}`, sx, cy + 260);

  const legY = 446;
  ctx.fillStyle = 'rgba(18,12,14,0.92)'; drawRoundedRectPath(ctx, 48, legY, 1186, 174, 10); ctx.fill();
  ctx.strokeStyle = '#7d5c32'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#ffe17a'; ctx.font = 'bold 14px "Trebuchet MS", monospace'; ctx.textAlign = 'left';
  ctx.fillText(`AUTHENTICATED CERAMIC FLAW LEDGER (${engine.anomalies.length} ANOMALIES INSPECTED):`, 66, legY + 22);

  for (let i = 0; i < Math.min(10, engine.anomalies.length); i++) {
    const a = engine.anomalies[i], cls = GLAZE_FLAW_CLASSES.find((c) => c.id === a.kind) || GLAZE_FLAW_CLASSES[0];
    const fx = 66 + (i % 5) * 232, fy = legY + 40 + Math.floor(i / 5) * 64, found = engine.foundSet.has(a.id);
    ctx.fillStyle = found ? '#221819' : '#2e1616'; drawRoundedRectPath(ctx, fx, fy, 220, 54, 7); ctx.fill();
    ctx.strokeStyle = found ? '#d4a142' : '#c94c38'; ctx.lineWidth = 1.3; ctx.stroke();
    fillStrokeCircle(ctx, fx + 20, fy + 27, 11, found ? '#ffd84d' : '#ff6b42');
    ctx.fillStyle = '#180d0a'; ctx.font = 'bold 12px "Trebuchet MS", monospace'; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), fx + 20, fy + 27.5);
    ctx.fillStyle = '#f3e9d2'; ctx.font = 'bold 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'left'; ctx.fillText(a.label, fx + 38, fy + 20);
    ctx.fillStyle = cls.color; ctx.font = 'bold 11px "Trebuchet MS", monospace'; ctx.fillText(`${cls.name.toUpperCase()} · ${found ? 'WELDED' : 'MISSED'}`, fx + 38, fy + 39);
  }

  VERDICT_HITBOXES.nextBtn = drawVerdictActionButton(ctx, 270, 640, 260, 52, '#f0a636', '#b8531b', '#180c08', 'NEXT MURAL  [ENTER]');
  VERDICT_HITBOXES.replayBtn = drawVerdictActionButton(ctx, 550, 640, 210, 52, '#2a2024', '#181214', '#ffe27a', 'REFIRE MURAL  [R]');
  VERDICT_HITBOXES.atlasBtn = drawVerdictActionButton(ctx, 780, 640, 230, 52, '#1c3758', '#112238', '#d6f0ff', 'CHAMBER ATLAS  [ESC]');
}

function drawVerdictInspectionPlate(ctx, x, y, w, h, painter, flags, engine, caption) {
  ctx.save();
  const hh = 22, iy = y + hh, ih = h - hh;
  ctx.fillStyle = '#140f12'; drawRoundedRectPath(ctx, x - 4, y - 4, w + 8, h + 8, 8); ctx.fill();
  ctx.strokeStyle = '#b68638'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = '#1d1416'; ctx.fillRect(x, y, w, hh);
  ctx.fillStyle = '#ffe17a'; ctx.font = 'bold 11px "Trebuchet MS", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(caption, x + w * 0.5, y + hh * 0.5);
  ctx.save(); drawRoundedRectPath(ctx, x, iy, w, ih, 4); ctx.clip();
  ctx.translate(x, iy); ctx.scale(w / KILN_LAYOUT.panelW, ih / KILN_LAYOUT.panelH);
  painter(ctx, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH, flags, engine.mural.paletteShift);
  ctx.restore();
  for (let i = 0; i < engine.anomalies.length; i++) {
    const a = engine.anomalies[i];
    drawKintsugiGoldSeal(ctx, x + (a.x / KILN_LAYOUT.panelW) * w, iy + (a.y / KILN_LAYOUT.panelH) * ih, i + 1, 0, true);
  }
  ctx.restore();
}

function drawVerdictActionButton(ctx, x, y, w, h, topCol, botCol, textCol, label) {
  ctx.fillStyle = makeLinGrad(ctx, x, y, x, y + h, [[0, topCol], [1, botCol]]);
  drawRoundedRectPath(ctx, x, y, w, h, 9); ctx.fill();
  ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 1.8; ctx.stroke();
  ctx.fillStyle = textCol; ctx.font = 'bold 15px "Trebuchet MS", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(label, x + w * 0.5, y + h * 0.5 + 0.5);
  return { x, y, w, h };
}

function handleVerdictClick(x, y, engine) {
  const hit = (b) => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  if (hit(VERDICT_HITBOXES.nextBtn)) { engine.startMural((engine.mural.globalIndex + 1) % ALL_KILN_MURALS.length, engine.modeId, engine.extraSeed + 1); return true; }
  if (hit(VERDICT_HITBOXES.replayBtn)) { engine.startMural(engine.mural.globalIndex, engine.modeId, engine.extraSeed); return true; }
  if (hit(VERDICT_HITBOXES.atlasBtn)) { engine.screen = 'atlas'; return true; }
  return false;
}
