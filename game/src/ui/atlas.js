// Shot 3 Screen: Master Kiln Chamber Atlas — Brick & Iron Workshop Archive showing all 6 Chambers
// (real live rendered miniature ceramic murals), 30 murals (5-15 diffs), 10 flaw classes, and 5 modes.

const ATLAS_HITBOXES = {
  chambers: [],
  muralDots: [],
  modes: [],
  launchBtn: null,
};

function renderKilnAtlasScreen(ctx, engine) {
  const tex = initKilnTextures();
  ATLAS_HITBOXES.chambers = [];
  ATLAS_HITBOXES.muralDots = [];
  ATLAS_HITBOXES.modes = [];

  // 1. Deep atmospheric kiln brick workshop background with warm hearth floor glow
  const brickPat = ctx.createPattern(tex.brickPattern, 'repeat');
  ctx.fillStyle = brickPat || '#180f10';
  ctx.fillRect(0, 0, 1280, 720);

  const glow = ctx.createRadialGradient(640, 680, 60, 640, 380, 760);
  glow.addColorStop(0, 'rgba(232, 92, 32, 0.34)');
  glow.addColorStop(0.55, 'rgba(28, 16, 18, 0.72)');
  glow.addColorStop(1, 'rgba(8, 5, 8, 0.92)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 720);

  // 2. Forged-Brass Top Master Kiln Archive Banner (y: 0..84)
  ctx.fillStyle = 'rgba(18, 12, 14, 0.95)';
  ctx.fillRect(0, 0, 1280, 82);
  const rail = ctx.createLinearGradient(0, 80, 1280, 80);
  rail.addColorStop(0, '#5a4122');
  rail.addColorStop(0.5, '#ffd84d');
  rail.addColorStop(1, '#5a4122');
  ctx.fillStyle = rail;
  ctx.fillRect(0, 80, 1280, 2.5);

  ctx.fillStyle = '#ffd84d';
  ctx.font = 'bold 30px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('KILNWARD  ·  MASTER KILN ATLAS', 28, 30);

  ctx.fillStyle = '#e2cfa9';
  ctx.font = 'bold 14px "Trebuchet MS", sans-serif';
  ctx.fillText('SELECT ONE OF 6 ESCALATING CERAMIC CHAMBERS (5 → 15 DIFFERENCES) & FIRING MODE', 28, 59);

  // Season Mastery Counter & Direct Play Button on Top-Right
  const seasonDone = engine.completedMurals.size;
  drawHudPill(ctx, 842, 20, 214, 42, '#1c1416', '#c9973b', `SEASON ${seasonDone}/30 WELDED`, '#ffe27a');

  const launchBox = { x: 1068, y: 18, w: 184, h: 46 };
  ATLAS_HITBOXES.launchBtn = launchBox;
  const lg = ctx.createLinearGradient(launchBox.x, launchBox.y, launchBox.x, launchBox.y + launchBox.h);
  lg.addColorStop(0, '#f0a636');
  lg.addColorStop(1, '#b8531b');
  ctx.fillStyle = lg;
  drawRoundedRectPath(ctx, launchBox.x, launchBox.y, launchBox.w, launchBox.h, 8);
  ctx.fill();
  ctx.strokeStyle = '#fff0a8';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#180c08';
  ctx.font = 'bold 15px "Trebuchet MS", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FIRE MURAL [ENTER]', launchBox.x + launchBox.w * 0.5, launchBox.y + 24);

  // 3. SIX FRAMED CERAMIC KILN CHAMBER PLATES (3 columns × 2 rows, real live miniature renders!)
  const cardW = 392;
  const cardH = 224;
  const startX = 28;
  const startY = 98;
  const gapX = 24;
  const gapY = 18;

  for (let i = 0; i < KILN_CHAMBERS.length; i++) {
    const ch = KILN_CHAMBERS[i];
    const col = i % 3;
    const row = Math.floor(i / 3);
    const cx = startX + col * (cardW + gapX);
    const cy = startY + row * (cardH + gapY);
    const selected = engine.selectedChamberId === ch.id;

    ATLAS_HITBOXES.chambers.push({ x: cx, y: cy, w: cardW, h: cardH, chamberId: ch.id });

    // Forged Iron Chamber Door Frame
    ctx.save();
    ctx.shadowColor = selected ? 'rgba(255, 208, 72, 0.45)' : 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = selected ? 20 : 14;
    ctx.fillStyle = selected ? '#241819' : '#171114';
    drawRoundedRectPath(ctx, cx, cy, cardW, cardH, 10);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = selected ? '#ffd84d' : '#6b5030';
    ctx.lineWidth = selected ? 2.8 : 1.6;
    ctx.stroke();

    // Real Rendered Miniature Ceramic Mural inside the Chamber Door!
    const thumbX = cx + 10;
    const thumbY = cy + 10;
    const thumbW = cardW - 20;
    const thumbH = 142;

    ctx.save();
    drawRoundedRectPath(ctx, thumbX, thumbY, thumbW, thumbH, 6);
    ctx.clip();
    const painter = getBiomePainter(ch.biome);
    ctx.translate(thumbX, thumbY);
    ctx.scale(thumbW / KILN_LAYOUT.panelW, thumbH / KILN_LAYOUT.panelH);
    painter(ctx, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH, {}, 0);
    // Subtle 6x4 ceramic glaze grout lines over miniature
    ctx.strokeStyle = 'rgba(18, 12, 16, 0.28)';
    ctx.lineWidth = 2.6;
    for (let gx = 100; gx < 600; gx += 100) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, 582);
      ctx.stroke();
    }
    for (let gy = 145; gy < 580; gy += 145) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(602, gy);
      ctx.stroke();
    }
    ctx.restore();

    // Inner bevel stroke over miniature + Top-Right Difficulty Badge (`5 DIFFS` .. `15 DIFFS`)
    ctx.strokeStyle = 'rgba(255, 232, 182, 0.35)';
    ctx.lineWidth = 1.2;
    drawRoundedRectPath(ctx, thumbX, thumbY, thumbW, thumbH, 6);
    ctx.stroke();

    const diffTag = `${ch.diffCount} DIFFS`;
    ctx.fillStyle = 'rgba(16, 10, 12, 0.9)';
    drawRoundedRectPath(ctx, thumbX + thumbW - 86, thumbY + 8, 78, 24, 6);
    ctx.fill();
    ctx.strokeStyle = ch.accent;
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.fillStyle = '#ffe580';
    ctx.font = 'bold 12px "Trebuchet MS", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(diffTag, thumbX + thumbW - 47, thumbY + 20.5);

    // Top-Left Tier Pill (`CHAMBER I · APPRENTICE`)
    ctx.fillStyle = 'rgba(16, 10, 12, 0.88)';
    drawRoundedRectPath(ctx, thumbX + 8, thumbY + 8, 164, 24, 6);
    ctx.fill();
    ctx.strokeStyle = '#9c7840';
    ctx.lineWidth = 1.1;
    ctx.stroke();
    ctx.fillStyle = '#f3e9d2';
    ctx.font = 'bold 11px "Trebuchet MS", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`CHAMBER ${ch.roman} · ${ch.tier}`, thumbX + 16, thumbY + 20.5);

    // Lower Chamber Title & 5 Selectable Mural Medallion Pips (`5 × 6 = 30 Murals`)
    ctx.fillStyle = selected ? '#ffe47a' : '#f3e9d2';
    ctx.font = 'bold 16px Georgia, "Times New Roman", serif';
    ctx.textAlign = 'left';
    ctx.fillText(ch.title, cx + 14, cy + 172);

    let clearedInChamber = 0;
    for (let m = 0; m < 5; m++) {
      const globalIdx = ch.id * 5 + m;
      const done = engine.completedMurals.has(globalIdx);
      if (done) clearedInChamber += 1;
      const activeMural = engine.selectedMuralIndex === globalIdx;
      const px = cx + 26 + m * 36;
      const py = cy + 200;

      ATLAS_HITBOXES.muralDots.push({ x: px - 14, y: py - 12, w: 28, h: 24, globalIndex: globalIdx });

      ctx.fillStyle = activeMural ? '#ffd84d' : done ? '#35664c' : '#241a1e';
      drawRoundedRectPath(ctx, px - 13, py - 11, 26, 22, 5);
      ctx.fill();
      ctx.strokeStyle = activeMural ? '#fff7c4' : done ? '#74d9a2' : '#69523a';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = activeMural ? '#180e0a' : '#f3e9d2';
      ctx.font = 'bold 11px "Trebuchet MS", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(globalIdx + 1), px, py + 0.5);
    }

    ctx.fillStyle = '#cbb792';
    ctx.font = 'bold 12px "Trebuchet MS", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(`${clearedInChamber}/5 WELDED · ${ch.baseSeconds}s`, cx + cardW - 14, cy + 200);

    ctx.restore();
  }

  // 4. BOTTOM HEARTH WORKBENCH TRAY: 5 CLICKABLE MODE FURNACE TICKETS + 10 GLAZE FLAWS STRIP (y: 576..710)
  ctx.fillStyle = 'rgba(16, 10, 12, 0.94)';
  ctx.fillRect(0, 576, 1280, 144);
  ctx.fillStyle = '#7d5a2e';
  ctx.fillRect(0, 576, 1280, 2);

  ctx.fillStyle = '#e8c474';
  ctx.font = 'bold 12px "Trebuchet MS", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('5 PLAYABLE KILN MODES (CLICK TO SWITCH):', 28, 594);

  const modeW = 236;
  const modeGap = 11;
  for (let i = 0; i < KILN_MODES.length; i++) {
    const mode = KILN_MODES[i];
    const mx = 28 + i * (modeW + modeGap);
    const my = 606;
    const mh = 62;
    const active = engine.modeId === mode.id;

    ATLAS_HITBOXES.modes.push({ x: mx, y: my, w: modeW, h: mh, modeId: mode.id });

    ctx.fillStyle = active ? '#2e1b14' : '#1b1417';
    drawRoundedRectPath(ctx, mx, my, modeW, mh, 8);
    ctx.fill();
    ctx.strokeStyle = active ? mode.accent : '#5a4530';
    ctx.lineWidth = active ? 2.4 : 1.3;
    ctx.stroke();

    ctx.fillStyle = active ? mode.accent : '#f0dec0';
    ctx.font = 'bold 14px "Trebuchet MS", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(mode.name, mx + 12, my + 22);

    ctx.fillStyle = '#c8b490';
    ctx.font = '12px "Trebuchet MS", sans-serif';
    ctx.fillText(mode.shortDesc, mx + 12, my + 44);
  }

  // Bottom 10 Glaze Flaw Classes taxonomy footer line (fits 100% cleanly within 1280px width)
  ctx.fillStyle = '#d4b888';
  ctx.font = 'bold 11px "Trebuchet MS", monospace';
  ctx.textAlign = 'center';
  const flawNames = GLAZE_FLAW_CLASSES.map((c) => c.name.toUpperCase()).join(' · ');
  ctx.fillText(`10 GLAZE FLAWS:  ${flawNames}`, 640, 694);
}

function handleAtlasClick(x, y, engine) {
  if (ATLAS_HITBOXES.launchBtn) {
    const b = ATLAS_HITBOXES.launchBtn;
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
      engine.startMural(engine.selectedMuralIndex, engine.modeId, engine.extraSeed);
      return true;
    }
  }
  for (const m of ATLAS_HITBOXES.modes) {
    if (x >= m.x && x <= m.x + m.w && y >= m.y && y <= m.y + m.h) {
      engine.modeId = m.modeId;
      engine.audio.playDraftToggle(true);
      return true;
    }
  }
  for (const d of ATLAS_HITBOXES.muralDots) {
    if (x >= d.x && x <= d.x + d.w && y >= d.y && y <= d.y + d.h) {
      engine.startMural(d.globalIndex, engine.modeId, engine.extraSeed);
      return true;
    }
  }
  for (const c of ATLAS_HITBOXES.chambers) {
    if (x >= c.x && x <= c.x + c.w && y >= c.y && y <= c.y + c.h) {
      engine.selectedChamberId = c.chamberId;
      engine.selectedMuralIndex = c.chamberId * 5;
      engine.startMural(engine.selectedMuralIndex, engine.modeId, engine.extraSeed);
      return true;
    }
  }
  return false;
}
