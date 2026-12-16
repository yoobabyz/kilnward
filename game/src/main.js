// KILNWARD main bootstrap, fixed-timestep loop, unified keyboard/mouse router, and deterministic shot presets.

const KILNWARD_APP = {
  canvas: null,
  ctx: null,
  audio: null,
  engine: null,
  frozenShot: false,
  lastTime: 0,
};

function renderPlayScreen(ctx, engine) {
  const L = engine.getActiveLayout();
  const mode = engine.getModeConfig();
  const heatRatio = engine.getHeatRatio();
  const painter = getBiomePainter(engine.mural.biome);
  const compactSeals = engine.anomalies.length >= 11;

  ctx.save();
  // Brief tactile kiln-crack screen shake
  if (engine.shakeTimer > 0) {
    const sx = Math.sin(engine.timeSec * 65) * engine.shakeAmp * (engine.shakeTimer / 0.22);
    const sy = Math.cos(engine.timeSec * 52) * engine.shakeAmp * (engine.shakeTimer / 0.22);
    ctx.translate(sx, sy);
  }

  // 1. Brick & Forged-Iron Master Kiln Surround + Center Pyrometer Spine
  drawKilnBackdropAndFrame(ctx, heatRatio, engine.stokedActive, engine.timeSec, L);

  // 2. Twin Hand-Painted Tin-Glazed Majolica Ceramic Murals (Master Plate vs Trial Firing)
  const scaleY = L.panelH / KILN_LAYOUT.panelH;
  const scaledPainter = (pCtx, pw, ph, flags, shift) => {
    pCtx.save();
    pCtx.scale(pw / KILN_LAYOUT.panelW, ph / KILN_LAYOUT.panelH);
    painter(pCtx, KILN_LAYOUT.panelW, KILN_LAYOUT.panelH, flags, shift);
    pCtx.restore();
  };

  const accent = KILN_CHAMBERS[engine.mural.chamberId].accent;
  renderCeramicMuralPanel(ctx, L.leftX, L.panelY, L.panelW, L.panelH, scaledPainter, {}, {
    rakingSweep: engine.rakingPhase,
    cornerAccent: accent,
    mirrorX: false,
    paletteShift: engine.mural.paletteShift,
  });

  renderCeramicMuralPanel(ctx, L.rightX, L.panelY, L.panelW, L.panelH, scaledPainter, engine.variantFlags, {
    rakingSweep: engine.rakingPhase,
    cornerAccent: accent,
    mirrorX: mode.mirrorX,
    paletteShift: engine.mural.paletteShift,
  });

  // 3. Physical Rising Kiln Overfire glow & hairline ember cracks climbing both kiln bezels
  drawOverfireFramePressure(ctx, L.leftX, L.panelY, L.panelW, L.panelH, heatRatio, engine.stokedActive, engine.timeSec, engine.mural.seed);
  drawOverfireFramePressure(ctx, L.rightX, L.panelY, L.panelW, L.panelH, heatRatio, engine.stokedActive, engine.timeSec, engine.mural.seed + 101);

  // Embossed iron bezel plaques drawn cleanly over bottom frame lip
  drawPlateBezelPlaques(ctx, heatRatio, L);

  // 4. Behaved Hint ([H] Cobalt Glaze Prism) shining over narrowed sector on Trial Firing panel
  if (engine.activePrism) {
    const pr = engine.activePrism;
    const rx = mode.mirrorX ? (L.panelW - pr.cx) : pr.cx;
    const ry = pr.cy * scaleY;
    const alpha = clampVal(pr.timer / 1.2, 0, 1);
    drawCobaltGlazePrism(ctx, L.rightX + rx, L.panelY + ry, pr.radius, engine.timeSec, alpha);
  }

  // 5. Misclick Thermal Soot Blisters on Trial Firing panel
  for (const bl of engine.blisters) {
    drawThermalSootBlister(ctx, L.rightX + bl.x, L.panelY + bl.y, clampVal(bl.timer / 1.2, 0, 1));
  }

  // 6. Molten Gold Kintsugi Seam Seals on BOTH panels
  for (let i = 0; i < engine.foundOrder.length; i++) {
    const id = engine.foundOrder[i];
    const anom = engine.anomalies.find((a) => a.id === id);
    if (!anom) continue;
    const isFresh = engine.freshWeld && engine.freshWeld.anomId === id;
    const impact = isFresh ? engine.freshWeld.progress : 0;
    const lx = L.leftX + anom.x;
    const ly = L.panelY + anom.y * scaleY;
    const rxLocal = mode.mirrorX ? (L.panelW - anom.x) : anom.x;
    const rx = L.rightX + rxLocal;
    const ry = L.panelY + anom.y * scaleY;
    drawKintsugiGoldSeal(ctx, lx, ly, i + 1, impact, compactSeals);
    drawKintsugiGoldSeal(ctx, rx, ry, i + 1, impact, compactSeals);
  }

  // 7. Kinetic Gold Welding Arc + single centered focal badge on active find
  if (engine.freshWeld) {
    const anom = engine.anomalies.find((a) => a.id === engine.freshWeld.anomId);
    if (anom) {
      const rxLocal = mode.mirrorX ? (L.panelW - anom.x) : anom.x;
      drawKintsugiWeldingArc(
        ctx,
        L.leftX + anom.x,
        L.panelY + anom.y * scaleY,
        L.rightX + rxLocal,
        L.panelY + anom.y * scaleY,
        engine.freshWeld.calloutText,
        engine.freshWeld.progress,
        640,
      );
    }
  }

  // 8. Keyboard aim reticle (shown when aiming with WASD/Arrows)
  if (engine.keyboardAimVisible) {
    const baseX = engine.aimPanel === 'left' ? L.leftX : L.rightX;
    drawKeyboardReticle(ctx, baseX + engine.aimX, L.panelY + engine.aimY, engine.timeSec);
  }

  // 9. Escalated Payoff Banner (Shot 2 / Late-game tension)
  if (engine.bannerMode && engine.bannerText) {
    drawEscalatedPayoffBanner(ctx, engine.bannerText, engine.bannerSub);
  }

  // 10. Top Forged-Brass Header & Bottom Furnace-Grate Content/Control Strip
  drawKilnHudHeader(ctx, {
    chamberLabel: `CHAMBER ${engine.mural.chamberRoman} · ${engine.mural.tier}`,
    muralLabel: `MURAL ${engine.mural.muralNumber}/30 · ${engine.mural.chamberTitle.toUpperCase()}`,
    foundCount: engine.foundSet.size,
    totalDiffs: engine.anomalies.length,
    heatRatio,
    timeText: engine.formatTimeLeft(),
    tempC: engine.getTempC(),
    stokedActive: engine.stokedActive,
    streak: engine.streak,
    prismActive: Boolean(engine.activePrism),
    hintsLeft: engine.hintsLeft,
    hintsMax: engine.hintsMax,
    score: engine.score,
    muted: engine.audio.muted,
  });

  drawKilnHudFooter(ctx, {
    heatRatio,
    stokedActive: engine.stokedActive,
  });

  ctx.restore();
}

function renderKilnwardFrame() {
  const { ctx, engine } = KILNWARD_APP;
  if (!ctx || !engine) return;
  if (engine.screen === 'atlas') {
    renderKilnAtlasScreen(ctx, engine);
  } else if (engine.screen === 'verdict') {
    renderKilnVerdictScreen(ctx, engine);
  } else {
    renderPlayScreen(ctx, engine);
  }
}

function toCanvasCoords(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 1280,
    y: ((clientY - rect.top) / rect.height) * 720,
  };
}

function handleCanvasPointerDown(evt) {
  const { canvas, engine, audio } = KILNWARD_APP;
  audio.unlock();
  KILNWARD_APP.frozenShot = false;
  const pt = toCanvasCoords(canvas, evt.clientX, evt.clientY);

  if (engine.screen === 'atlas') {
    handleAtlasClick(pt.x, pt.y, engine);
    renderKilnwardFrame();
    return;
  }
  if (engine.screen === 'verdict') {
    handleVerdictClick(pt.x, pt.y, engine);
    renderKilnwardFrame();
    return;
  }

  // Top HUD interactive buttons during play
  if (pt.y <= 54) {
    if (pt.x >= 812 && pt.x <= 938) engine.toggleStokedDraft();
    else if (pt.x >= 946 && pt.x <= 1068) engine.activateCobaltPrism();
    else if (pt.x >= 1188 && pt.x <= 1260) engine.screen = 'atlas';
    renderKilnwardFrame();
    return;
  }

  // Inspect Left or Right ceramic mural panel
  const L = engine.getActiveLayout();
  if (pt.y >= L.panelY && pt.y <= L.panelY + L.panelH) {
    if (pt.x >= L.leftX && pt.x <= L.leftX + L.panelW) {
      engine.keyboardAimVisible = false;
      engine.inspectPoint('left', pt.x - L.leftX, pt.y - L.panelY);
    } else if (pt.x >= L.rightX && pt.x <= L.rightX + L.panelW) {
      engine.keyboardAimVisible = false;
      engine.inspectPoint('right', pt.x - L.rightX, pt.y - L.panelY);
    }
  }
  renderKilnwardFrame();
}

function handleKeyDown(evt) {
  const { engine, audio } = KILNWARD_APP;
  audio.unlock();
  KILNWARD_APP.frozenShot = false;
  engine.keysDown.add(evt.code);

  if (evt.code === 'Space') {
    evt.preventDefault();
    engine.rakingHolding = true;
    return;
  }
  if (evt.code === 'KeyQ') {
    engine.toggleStokedDraft();
  } else if (evt.code === 'KeyH') {
    engine.activateCobaltPrism();
  } else if (evt.code === 'KeyM') {
    audio.toggleMute();
  } else if (evt.code === 'Escape') {
    engine.screen = engine.screen === 'atlas' ? 'play' : 'atlas';
  } else if (evt.code === 'KeyR') {
    engine.startMural(engine.mural.globalIndex, engine.modeId, engine.extraSeed);
  } else if (evt.code === 'Tab' && engine.screen === 'play') {
    evt.preventDefault();
    engine.aimPanel = engine.aimPanel === 'right' ? 'left' : 'right';
    engine.keyboardAimVisible = true;
  } else if (evt.code === 'Enter') {
    if (engine.screen === 'atlas') {
      engine.startMural(engine.selectedMuralIndex, engine.modeId, engine.extraSeed);
    } else if (engine.screen === 'verdict') {
      const nextIdx = (engine.mural.globalIndex + 1) % ALL_KILN_MURALS.length;
      engine.startMural(nextIdx, engine.modeId, engine.extraSeed + 1);
    } else if (engine.screen === 'play' && engine.keyboardAimVisible) {
      engine.inspectPoint(engine.aimPanel, engine.aimX, engine.aimY);
    }
  }
  renderKilnwardFrame();
}

function handleKeyUp(evt) {
  const { engine } = KILNWARD_APP;
  engine.keysDown.delete(evt.code);
  if (evt.code === 'Space') {
    engine.rakingHolding = false;
  }
}

function runAnimationFrame(ts) {
  if (!KILNWARD_APP.lastTime) KILNWARD_APP.lastTime = ts;
  const rawDt = Math.min(0.05, (ts - KILNWARD_APP.lastTime) / 1000);
  KILNWARD_APP.lastTime = ts;

  if (!KILNWARD_APP.frozenShot) {
    KILNWARD_APP.engine.step(rawDt);
  }
  renderKilnwardFrame();
  window.requestAnimationFrame(runAnimationFrame);
}

function bootstrapKilnward() {
  const canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  initKilnTextures();

  KILNWARD_APP.canvas = canvas;
  KILNWARD_APP.ctx = canvas.getContext('2d');
  KILNWARD_APP.audio = new KilnAudioSynth();
  KILNWARD_APP.engine = new KilnGameEngine(KILNWARD_APP.audio);

  const params = new URLSearchParams(window.location.search);
  const shot = params.get('shot');
  const seed = params.get('seed');
  if (shot && KILNWARD_APP.engine.applyShotPreset(shot, seed)) {
    KILNWARD_APP.frozenShot = true;
  } else {
    // Open cleanly on interactive Chamber Atlas or playable Mural 13 (start directly in playable Chamber III!)
    KILNWARD_APP.engine.startMural(12, 'master', 0);
  }

  canvas.addEventListener('pointerdown', handleCanvasPointerDown);
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  window.addEventListener('keydown', handleKeyDown);
  window.addEventListener('keyup', handleKeyUp);

  // Expose read-only inspection hook for automated E2E verification
  window.__KILNWARD__ = KILNWARD_APP;

  renderKilnwardFrame();
  if (!KILNWARD_APP.frozenShot) {
    window.requestAnimationFrame(runAnimationFrame);
  }
}

window.addEventListener('DOMContentLoaded', bootstrapKilnward);
