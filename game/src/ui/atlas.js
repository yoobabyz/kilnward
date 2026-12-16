// Shot 3 Screen: Master Kiln Chamber Atlas — 6 Escalating Ceramic Chambers (36 murals, 6-18 diffs),
// live painted miniature Majolica scenes, 12 glaze flaw classes, and 5 clickable modes.

const ATLAS_HITBOXES = { chambers: [], muralDots: [], modes: [], launchBtn: null };

function renderKilnAtlasScreen(ctx, engine) {
  const tex = initKilnTextures();
  ATLAS_HITBOXES.chambers = []; ATLAS_HITBOXES.muralDots = []; ATLAS_HITBOXES.modes = [];

  ctx.fillStyle = ctx.createPattern(tex.brickPattern, 'repeat') || '#180f10'; ctx.fillRect(0, 0, 1280, 720);
  const glow = ctx.createRadialGradient(640, 680, 60, 640, 380, 760);
  glow.addColorStop(0, 'rgba(232,92,32,0.34)'); glow.addColorStop(0.55, 'rgba(28,16,18,0.72)'); glow.addColorStop(1, 'rgba(8,5,8,0.92)');
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 1280, 720);

  ctx.fillStyle = 'rgba(18,12,14,0.95)'; ctx.fillRect(0, 0, 1280, 82);
  fillLinearGradientRect(ctx, 0, 80, 1280, 2.5, [[0, '#5a4122'], [0.5, '#ffd84d'], [1, '#5a4122']], true);
  ctx.fillStyle = '#ffd84d'; ctx.font = 'bold 30px Georgia, "Times New Roman", serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('KILNWARD  ·  MASTER KILN ATLAS', 28, 30);
  ctx.fillStyle = '#e2cfa9'; ctx.font = 'bold 14px "Trebuchet MS", sans-serif';
  ctx.fillText('SELECT ONE OF 6 ESCALATING CERAMIC CHAMBERS (36 MURALS · 6 → 18 DIFFERENCES) & FIRING MODE', 28, 59);

  drawHudPill(ctx, 842, 20, 214, 42, '#1c1416', '#c9973b', `SEASON ${engine.completedMurals.size}/36 WELDED`, '#ffe27a');
  const lb = { x: 1068, y: 18, w: 184, h: 46 }; ATLAS_HITBOXES.launchBtn = lb;
  ctx.fillStyle = makeLinGrad(ctx, lb.x, lb.y, lb.x, lb.y + lb.h, [[0, '#f0a636'], [1, '#b8531b']]);
  drawRoundedRectPath(ctx, lb.x, lb.y, lb.w, lb.h, 8); ctx.fill();
  ctx.strokeStyle = '#fff0a8'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#180c08'; ctx.font = 'bold 15px "Trebuchet MS", sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('FIRE MURAL [ENTER]', lb.x + lb.w * 0.5, lb.y + 24);

  const cardW = 392, cardH = 224, startX = 28, startY = 98, gapX = 24, gapY = 18;
  for (let i = 0; i < KILN_CHAMBERS.length; i++) {
    const ch = KILN_CHAMBERS[i], cx = startX + (i % 3) * (cardW + gapX), cy = startY + Math.floor(i / 3) * (cardH + gapY);
    const sel = engine.selectedChamberId === ch.id;
    ATLAS_HITBOXES.chambers.push({ x: cx, y: cy, w: cardW, h: cardH, chamberId: ch.id });

    ctx.save();
    ctx.shadowColor = sel ? 'rgba(255,208,72,0.45)' : 'rgba(0,0,0,0.7)'; ctx.shadowBlur = sel ? 20 : 14;
    ctx.fillStyle = sel ? '#241819' : '#171114'; drawRoundedRectPath(ctx, cx, cy, cardW, cardH, 10); ctx.fill();
    ctx.shadowColor = 'transparent'; ctx.strokeStyle = sel ? '#ffd84d' : '#6b5030'; ctx.lineWidth = sel ? 2.8 : 1.6; ctx.stroke();

    const tx = cx + 10, ty = cy + 10, tw = cardW - 20, th = 142;
    ctx.save(); drawRoundedRectPath(ctx, tx, ty, tw, th, 6); ctx.clip();
    ctx.translate(tx, ty); ctx.scale(tw / KILN_LAYOUT.panelW, th / KILN_LAYOUT.panelH);
    getBiomePainter(ch.biome)(ctx, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH, {}, 0);
    const gSegs = [];
    for (let gx = 100; gx < 600; gx += 100) gSegs.push([gx, 0, gx, 582]);
    for (let gy = 145; gy < 580; gy += 145) gSegs.push([0, gy, 602, gy]);
    strokeSegs(ctx, gSegs, 'rgba(18,12,16,0.22)', 2.2);
    ctx.restore();

    ctx.strokeStyle = 'rgba(255,232,182,0.35)'; ctx.lineWidth = 1.2; drawRoundedRectPath(ctx, tx, ty, tw, th, 6); ctx.stroke();
    ctx.fillStyle = 'rgba(16,10,12,0.9)'; drawRoundedRectPath(ctx, tx + tw - 86, ty + 8, 78, 24, 6); ctx.fill();
    ctx.strokeStyle = ch.accent; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = '#ffe580'; ctx.font = 'bold 12px "Trebuchet MS", monospace'; ctx.textAlign = 'center';
    ctx.fillText(`${ch.diffCount} DIFFS`, tx + tw - 47, ty + 20.5);

    ctx.fillStyle = 'rgba(16,10,12,0.88)'; drawRoundedRectPath(ctx, tx + 8, ty + 8, 168, 24, 6); ctx.fill();
    ctx.strokeStyle = '#9c7840'; ctx.lineWidth = 1.1; ctx.stroke();
    ctx.fillStyle = '#f3e9d2'; ctx.font = 'bold 11px "Trebuchet MS", monospace'; ctx.textAlign = 'left';
    ctx.fillText(`CHAMBER ${ch.roman} · ${ch.tier}`, tx + 16, ty + 20.5);

    ctx.fillStyle = sel ? '#ffe47a' : '#f3e9d2'; ctx.font = 'bold 16px Georgia, "Times New Roman", serif';
    ctx.fillText(ch.title, cx + 14, cy + 172);

    let cleared = 0;
    for (let m = 0; m < 6; m++) {
      const gIdx = ch.id * 6 + m, done = engine.completedMurals.has(gIdx), act = engine.selectedMuralIndex === gIdx;
      if (done) cleared += 1;
      const px = cx + 24 + m * 32, py = cy + 200;
      ATLAS_HITBOXES.muralDots.push({ x: px - 13, y: py - 12, w: 26, h: 24, globalIndex: gIdx });
      ctx.fillStyle = act ? '#ffd84d' : done ? '#35664c' : '#241a1e'; drawRoundedRectPath(ctx, px - 12, py - 11, 24, 22, 5); ctx.fill();
      ctx.strokeStyle = act ? '#fff7c4' : done ? '#74d9a2' : '#69523a'; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = act ? '#180e0a' : '#f3e9d2'; ctx.font = 'bold 11px "Trebuchet MS", monospace'; ctx.textAlign = 'center';
      ctx.fillText(String(gIdx + 1), px, py + 0.5);
    }
    ctx.fillStyle = '#cbb792'; ctx.font = 'bold 12px "Trebuchet MS", monospace'; ctx.textAlign = 'right';
    ctx.fillText(`${cleared}/6 WELDED · ${ch.baseSeconds}s`, cx + cardW - 14, cy + 200);
    ctx.restore();
  }

  ctx.fillStyle = 'rgba(16,10,12,0.94)'; ctx.fillRect(0, 576, 1280, 144);
  ctx.fillStyle = '#7d5a2e'; ctx.fillRect(0, 576, 1280, 2);
  ctx.fillStyle = '#e8c474'; ctx.font = 'bold 12px "Trebuchet MS", monospace'; ctx.textAlign = 'left';
  ctx.fillText('5 PLAYABLE KILN MODES (CLICK TO SWITCH)  ·  SYNCED 1.8× TWIN LOUPE & RAKING LAMP INCLUDED:', 28, 594);

  for (let i = 0; i < KILN_MODES.length; i++) {
    const mode = KILN_MODES[i], mx = 28 + i * 247, my = 606, act = engine.modeId === mode.id;
    ATLAS_HITBOXES.modes.push({ x: mx, y: my, w: 236, h: 62, modeId: mode.id });
    ctx.fillStyle = act ? '#2e1b14' : '#1b1417'; drawRoundedRectPath(ctx, mx, my, 236, 62, 8); ctx.fill();
    ctx.strokeStyle = act ? mode.accent : '#5a4530'; ctx.lineWidth = act ? 2.4 : 1.3; ctx.stroke();
    ctx.fillStyle = act ? mode.accent : '#f0dec0'; ctx.font = 'bold 14px "Trebuchet MS", monospace'; ctx.textAlign = 'left';
    ctx.fillText(mode.name, mx + 12, my + 22);
    ctx.fillStyle = '#c8b490'; ctx.font = '12px "Trebuchet MS", sans-serif'; ctx.fillText(mode.shortDesc, mx + 12, my + 44);
  }
  ctx.fillStyle = '#d4b888'; ctx.font = 'bold 11px "Trebuchet MS", monospace'; ctx.textAlign = 'center';
  ctx.fillText('12 GLAZE FLAWS:  PIGMENT · EMBLEM · POSE · LANTERN · CRAFT · FAUNA · COUNT · SPOUT · CREST · SEAL · SHUTTER · HERALDRY', 640, 694);
}

function handleAtlasClick(x, y, engine) {
  const hit = (b) => b && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
  if (hit(ATLAS_HITBOXES.launchBtn)) { engine.startMural(engine.selectedMuralIndex, engine.modeId, engine.extraSeed); return true; }
  for (const m of ATLAS_HITBOXES.modes) if (hit(m)) { engine.modeId = m.modeId; engine.audio.playDraftToggle(true); return true; }
  for (const d of ATLAS_HITBOXES.muralDots) if (hit(d)) { engine.startMural(d.globalIndex, engine.modeId, engine.extraSeed); return true; }
  for (const c of ATLAS_HITBOXES.chambers) if (hit(c)) {
    engine.selectedChamberId = c.chamberId; engine.selectedMuralIndex = c.chamberId * 6;
    engine.startMural(engine.selectedMuralIndex, engine.modeId, engine.extraSeed); return true;
  }
  return false;
}
