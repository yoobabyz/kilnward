// KILNWARD main bootstrap, offscreen ceramic buffer caching for 1.8× Synced Twin Loupe,
// fixed-timestep loop, unified keyboard/mouse router, and deterministic shot presets.

const KILNWARD_APP = { canvas: null, ctx: null, audio: null, engine: null, frozenShot: false, lastTime: 0, panelLeftBuf: null, panelRightBuf: null, cacheKey: '' };

function ensurePanelBuffers() {
  if (!KILNWARD_APP.panelLeftBuf) {
    KILNWARD_APP.panelLeftBuf = createOffscreenCanvas(KILN_LAYOUT.panelW, KILN_LAYOUT.panelH);
    KILNWARD_APP.panelRightBuf = createOffscreenCanvas(KILN_LAYOUT.panelW, KILN_LAYOUT.panelH);
  }
}

function renderPlayScreen(ctx, engine) {
  ensurePanelBuffers();
  const L = engine.getActiveLayout(), mode = engine.getModeConfig(), heatRatio = engine.getHeatRatio();
  const painter = getBiomePainter(engine.mural.biome), compactSeals = engine.anomalies.length >= 12;

  ctx.save();
  if (engine.shakeTimer > 0) {
    const f = engine.shakeTimer / 0.22;
    ctx.translate(Math.sin(engine.timeSec * 65) * engine.shakeAmp * f, Math.cos(engine.timeSec * 52) * engine.shakeAmp * f);
  }

  drawKilnBackdropAndFrame(ctx, heatRatio, engine.stokedActive, engine.timeSec, L);

  // Cache offscreen ceramic mural buffers so 1.8× Twin Loupe tracking & play run at locked 60 FPS!
  const key = `${engine.mural.globalIndex}:${engine.modeId}:${engine.extraSeed}:${mode.mirrorX}:${Math.round(engine.rakingPhase * 40)}`;
  if (KILNWARD_APP.cacheKey !== key) {
    KILNWARD_APP.cacheKey = key;
    const accent = KILN_CHAMBERS[engine.mural.chamberId].accent;
    const lCtx = KILNWARD_APP.panelLeftBuf.getContext('2d'), rCtx = KILNWARD_APP.panelRightBuf.getContext('2d');
    lCtx.clearRect(0, 0, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH);
    rCtx.clearRect(0, 0, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH);
    renderCeramicMuralPanel(lCtx, 0, 0, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH, painter, {}, {
      rakingSweep: engine.rakingPhase, cornerAccent: accent, mirrorX: false, paletteShift: engine.mural.paletteShift,
    });
    renderCeramicMuralPanel(rCtx, 0, 0, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH, painter, engine.variantFlags, {
      rakingSweep: engine.rakingPhase, cornerAccent: accent, mirrorX: mode.mirrorX, paletteShift: engine.mural.paletteShift,
    });
  }

  ctx.drawImage(KILNWARD_APP.panelLeftBuf, L.leftX, L.panelY, L.panelW, L.panelH);
  ctx.drawImage(KILNWARD_APP.panelRightBuf, L.rightX, L.panelY, L.panelW, L.panelH);

  drawOverfireFramePressure(ctx, L.leftX, L.panelY, L.panelW, L.panelH, heatRatio, engine.stokedActive, engine.timeSec, engine.mural.seed);
  drawOverfireFramePressure(ctx, L.rightX, L.panelY, L.panelW, L.panelH, heatRatio, engine.stokedActive, engine.timeSec, engine.mural.seed + 101);
  drawPlateBezelPlaques(ctx, heatRatio, L);

  const scaleY = L.panelH / KILN_LAYOUT.panelH;
  if (engine.activePrism) {
    const pr = engine.activePrism, rx = mode.mirrorX ? (L.panelW - pr.cx) : pr.cx;
    drawCobaltGlazePrism(ctx, L.rightX + rx, L.panelY + pr.cy * scaleY, pr.radius, engine.timeSec, clampVal(pr.timer / 1.2, 0, 1));
  }
  for (const bl of engine.blisters) drawThermalSootBlister(ctx, L.rightX + bl.x, L.panelY + bl.y, clampVal(bl.timer / 1.2, 0, 1));

  for (let i = 0; i < engine.foundOrder.length; i++) {
    const id = engine.foundOrder[i], anom = engine.anomalies.find((a) => a.id === id);
    if (!anom) continue;
    const impact = (engine.freshWeld && engine.freshWeld.anomId === id) ? engine.freshWeld.progress : 0;
    const ly = L.panelY + anom.y * scaleY, rxLocal = mode.mirrorX ? (L.panelW - anom.x) : anom.x;
    drawKintsugiGoldSeal(ctx, L.leftX + anom.x, ly, i + 1, impact, compactSeals);
    drawKintsugiGoldSeal(ctx, L.rightX + rxLocal, ly, i + 1, impact, compactSeals);
  }

  if (engine.freshWeld) {
    const anom = engine.anomalies.find((a) => a.id === engine.freshWeld.anomId);
    if (anom) {
      const rxLocal = mode.mirrorX ? (L.panelW - anom.x) : anom.x, yPos = L.panelY + anom.y * scaleY;
      drawKintsugiWeldingArc(ctx, L.leftX + anom.x, yPos, L.rightX + rxLocal, yPos, engine.freshWeld.calloutText, engine.freshWeld.progress, 640);
    }
  }

  if (engine.isLoupeVisible()) {
    const srcLX = clampVal(engine.loupeX, 48, KILN_LAYOUT.panelW - 48), srcLY = clampVal(engine.loupeY, 54, KILN_LAYOUT.panelH - 54);
    const srcRX = mode.mirrorX ? (KILN_LAYOUT.panelW - srcLX) : srcLX, scrLY = L.panelY + srcLY * scaleY;
    drawSyncedTwinLoupe(ctx, KILNWARD_APP.panelLeftBuf, L.leftX + srcLX, scrLY, srcLX, srcLY, 52, 1.75, '1.8× MASTER LOUPE');
    drawSyncedTwinLoupe(ctx, KILNWARD_APP.panelRightBuf, L.rightX + srcRX, scrLY, srcRX, srcLY, 52, 1.75, '1.8× TRIAL LOUPE');
  }

  if (engine.keyboardAimVisible) {
    drawKeyboardReticle(ctx, (engine.aimPanel === 'left' ? L.leftX : L.rightX) + engine.aimX, L.panelY + engine.aimY, engine.timeSec);
  }
  if (engine.bannerMode && engine.bannerText) drawEscalatedPayoffBanner(ctx, engine.bannerText, engine.bannerSub);

  drawKilnHudHeader(ctx, {
    chamberLabel: `CH. ${engine.mural.chamberRoman} · ${engine.mural.tier}`,
    muralLabel: `MURAL ${engine.mural.muralNumber}/36 · ${engine.mural.chamberTitle.toUpperCase()}`,
    foundCount: engine.foundSet.size, totalDiffs: engine.anomalies.length, heatRatio,
    timeText: engine.formatTimeLeft(), tempC: engine.getTempC(), stokedActive: engine.stokedActive,
    loupeActive: engine.isLoupeVisible(), streak: engine.streak, prismActive: Boolean(engine.activePrism),
    hintsLeft: engine.hintsLeft, hintsMax: engine.hintsMax, score: engine.score, muted: engine.audio.muted,
  });
  drawKilnHudFooter(ctx, { heatRatio, stokedActive: engine.stokedActive });
  ctx.restore();
}

function renderKilnwardFrame() {
  const { ctx, engine } = KILNWARD_APP;
  if (!ctx || !engine) return;
  if (engine.screen === 'atlas') renderKilnAtlasScreen(ctx, engine);
  else if (engine.screen === 'verdict') renderKilnVerdictScreen(ctx, engine);
  else renderPlayScreen(ctx, engine);
}

function toCanvasCoords(canvas, clientX, clientY) {
  const r = canvas.getBoundingClientRect();
  return { x: ((clientX - r.left) / r.width) * 1280, y: ((clientY - r.top) / r.height) * 720 };
}

function updateLoupePointer(pt, engine) {
  const L = engine.getActiveLayout(), mode = engine.getModeConfig();
  if (pt.y < L.panelY || pt.y > L.panelY + L.panelH) return;
  const normY = ((pt.y - L.panelY) / L.panelH) * KILN_LAYOUT.panelH;
  if (pt.x >= L.leftX && pt.x <= L.leftX + L.panelW) { engine.loupeX = pt.x - L.leftX; engine.loupeY = normY; }
  else if (pt.x >= L.rightX && pt.x <= L.rightX + L.panelW) {
    const lx = pt.x - L.rightX; engine.loupeX = mode.mirrorX ? (L.panelW - lx) : lx; engine.loupeY = normY;
  }
}

function handleCanvasPointerMove(evt) {
  const { canvas, engine } = KILNWARD_APP;
  if (!engine || !engine.isLoupeVisible()) return;
  updateLoupePointer(toCanvasCoords(canvas, evt.clientX, evt.clientY), engine);
}

function handleCanvasPointerDown(evt) {
  const { canvas, engine, audio } = KILNWARD_APP;
  audio.unlock(); KILNWARD_APP.frozenShot = false;
  const pt = toCanvasCoords(canvas, evt.clientX, evt.clientY);

  if (evt.button === 2 && engine.screen === 'play') {
    engine.loupeHold = true; updateLoupePointer(pt, engine); renderKilnwardFrame(); return;
  }
  if (engine.screen === 'atlas') { handleAtlasClick(pt.x, pt.y, engine); renderKilnwardFrame(); return; }
  if (engine.screen === 'verdict') { handleVerdictClick(pt.x, pt.y, engine); renderKilnwardFrame(); return; }
  if (pt.y <= 54) {
    if (pt.x >= 774 && pt.x <= 888) engine.toggleStokedDraft();
    else if (pt.x >= 894 && pt.x <= 982) engine.toggleTwinLoupe();
    else if (pt.x >= 988 && pt.x <= 1094) engine.activateCobaltPrism();
    else if (pt.x >= 1192 && pt.x <= 1260) engine.screen = 'atlas';
    renderKilnwardFrame(); return;
  }
  const L = engine.getActiveLayout();
  if (pt.y >= L.panelY && pt.y <= L.panelY + L.panelH) {
    if (pt.x >= L.leftX && pt.x <= L.leftX + L.panelW) { engine.keyboardAimVisible = false; engine.inspectPoint('left', pt.x - L.leftX, pt.y - L.panelY); }
    else if (pt.x >= L.rightX && pt.x <= L.rightX + L.panelW) { engine.keyboardAimVisible = false; engine.inspectPoint('right', pt.x - L.rightX, pt.y - L.panelY); }
  }
  renderKilnwardFrame();
}

function handleCanvasPointerUp(evt) {
  if (evt.button === 2 && KILNWARD_APP.engine) { KILNWARD_APP.engine.loupeHold = false; renderKilnwardFrame(); }
}

function handleKeyDown(evt) {
  const { engine, audio } = KILNWARD_APP;
  audio.unlock(); KILNWARD_APP.frozenShot = false; engine.keysDown.add(evt.code);
  if (evt.code === 'Space') { evt.preventDefault(); engine.rakingHolding = true; return; }
  if (evt.code === 'KeyQ') engine.toggleStokedDraft();
  else if (evt.code === 'KeyL') engine.toggleTwinLoupe();
  else if (evt.code === 'KeyH') engine.activateCobaltPrism();
  else if (evt.code === 'KeyM') audio.toggleMute();
  else if (evt.code === 'Escape') engine.screen = engine.screen === 'atlas' ? 'play' : 'atlas';
  else if (evt.code === 'KeyR') engine.startMural(engine.mural.globalIndex, engine.modeId, engine.extraSeed);
  else if (evt.code === 'Tab' && engine.screen === 'play') { evt.preventDefault(); engine.aimPanel = engine.aimPanel === 'right' ? 'left' : 'right'; engine.keyboardAimVisible = true; }
  else if (evt.code === 'Enter') {
    if (engine.screen === 'atlas') engine.startMural(engine.selectedMuralIndex, engine.modeId, engine.extraSeed);
    else if (engine.screen === 'verdict') engine.startMural((engine.mural.globalIndex + 1) % ALL_KILN_MURALS.length, engine.modeId, engine.extraSeed + 1);
    else if (engine.screen === 'play' && engine.keyboardAimVisible) engine.inspectPoint(engine.aimPanel, engine.aimX, engine.aimY);
  }
  renderKilnwardFrame();
}

function handleKeyUp(evt) {
  const { engine } = KILNWARD_APP;
  engine.keysDown.delete(evt.code);
  if (evt.code === 'Space') engine.rakingHolding = false;
}

function runAnimationFrame(ts) {
  if (!KILNWARD_APP.lastTime) KILNWARD_APP.lastTime = ts;
  const rawDt = Math.min(0.05, (ts - KILNWARD_APP.lastTime) / 1000);
  KILNWARD_APP.lastTime = ts;
  if (!KILNWARD_APP.frozenShot) KILNWARD_APP.engine.step(rawDt);
  renderKilnwardFrame();
  window.requestAnimationFrame(runAnimationFrame);
}

function bootstrapKilnward() {
  const canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  initKilnTextures();
  KILNWARD_APP.canvas = canvas; KILNWARD_APP.ctx = canvas.getContext('2d');
  KILNWARD_APP.audio = new KilnAudioSynth(); KILNWARD_APP.engine = new KilnGameEngine(KILNWARD_APP.audio);
  const params = new URLSearchParams(window.location.search), shot = params.get('shot');
  if (shot && KILNWARD_APP.engine.applyShotPreset(shot, params.get('seed'))) KILNWARD_APP.frozenShot = true;
  else KILNWARD_APP.engine.startMural(14, 'master', 0);

  canvas.addEventListener('pointerdown', handleCanvasPointerDown);
  canvas.addEventListener('pointermove', handleCanvasPointerMove);
  window.addEventListener('pointerup', handleCanvasPointerUp);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);
  window.__KILNWARD__ = KILNWARD_APP;
  renderKilnwardFrame();
  if (!KILNWARD_APP.frozenShot) window.requestAnimationFrame(runAnimationFrame);
}

window.addEventListener('DOMContentLoaded', bootstrapKilnward);
