// Core KILNWARD game state & rules engine: Rising Kiln Overfire, Stoked Draft Wager, Synced 1.8× Twin Loupe,
// Molten Kintsugi Weld Seals, Off-Center Cobalt Glaze Prism Hint, Thermal Soot Blisters, and Season Save.

class KilnGameEngine {
  constructor(audio) {
    this.audio = audio; this.screen = 'play'; this.modeId = 'master';
    this.selectedChamberId = 2; this.selectedMuralIndex = 14; this.extraSeed = 0;
    this.completedMurals = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15]);
    this.bestScores = {}; this.loadProgress();

    this.mural = null; this.anomalies = []; this.variantFlags = {};
    this.foundOrder = []; this.foundSet = new Set();
    this.score = 0; this.streak = 1; this.maxStreak = 1;
    this.clicksTotal = 0; this.clicksHit = 0;
    this.hintsUsed = 0; this.hintsMax = 3; this.hintsLeft = 3;
    this.stokedActive = false; this.loupeActive = false; this.loupeHold = false;
    this.loupeX = 488; this.loupeY = 488;

    this.maxSeconds = 115; this.secondsLeft = 115; this.peakTempC = 680; this.won = false;
    this.timeSec = 0; this.shakeTimer = 0; this.shakeAmp = 0;
    this.rakingHolding = false; this.rakingPhase = 0;
    this.freshWeld = null; this.activePrism = null; this.blisters = [];
    this.bannerText = ''; this.bannerSub = ''; this.bannerMode = false;
    this.aimX = 301; this.aimY = 291; this.aimPanel = 'right';
    this.keyboardAimVisible = false; this.keysDown = new Set();

    this.startMural(14, 'master', 0);
  }

  loadProgress() {
    try {
      const raw = window.localStorage.getItem('kilnward_save_v3');
      if (!raw) return;
      const p = JSON.parse(raw);
      if (Array.isArray(p.completed)) this.completedMurals = new Set(p.completed);
      if (p.bestScores && typeof p.bestScores === 'object') this.bestScores = p.bestScores;
    } catch {}
  }

  saveProgress() {
    try {
      window.localStorage.setItem('kilnward_save_v3', JSON.stringify({ completed: Array.from(this.completedMurals), bestScores: this.bestScores }));
    } catch {}
  }

  getModeConfig() { return KILN_MODES.find((m) => m.id === this.modeId) || KILN_MODES[0]; }

  getActiveLayout() {
    if (this.bannerMode) {
      return { width: 1280, height: 720, headerH: 54, footerY: 652, footerH: 68, panelW: 602, panelH: 540, leftX: 20, rightX: 658, panelY: 102, spineX: 622, spineW: 36 };
    }
    return KILN_LAYOUT;
  }

  startMural(globalIndex, modeId, extraSeed) {
    const idx = clampVal(globalIndex, 0, ALL_KILN_MURALS.length - 1);
    if (modeId) this.modeId = modeId;
    this.extraSeed = extraSeed || 0; this.selectedMuralIndex = idx;
    this.mural = ALL_KILN_MURALS[idx]; this.selectedChamberId = this.mural.chamberId;

    const mode = this.getModeConfig();
    this.anomalies = selectMuralAnomalies(this.mural, this.modeId, this.extraSeed);
    this.variantFlags = buildVariantFlags(this.anomalies);
    this.foundOrder = []; this.foundSet = new Set();
    this.score = 0; this.streak = 1; this.maxStreak = 1; this.clicksTotal = 0; this.clicksHit = 0;
    this.hintsMax = mode.hints; this.hintsLeft = mode.hints; this.hintsUsed = 0;
    this.stokedActive = false; this.loupeActive = false; this.loupeHold = false;
    this.maxSeconds = Math.round(this.mural.baseSeconds * mode.timeScale);
    this.secondsLeft = this.maxSeconds; this.peakTempC = 680; this.won = false;
    this.freshWeld = null; this.activePrism = null; this.blisters = [];
    this.bannerText = ''; this.bannerSub = ''; this.bannerMode = false;
    this.shakeTimer = 0; this.rakingPhase = 0; this.screen = 'play';
  }

  getHeatRatio() { return clampVal(1 - this.secondsLeft / Math.max(1, this.maxSeconds), 0, 1); }
  getTempC() { return Math.round(680 + this.getHeatRatio() * 420); }

  formatTimeLeft() {
    const s = Math.max(0, this.secondsLeft);
    if (s < 20) return `${s.toFixed(1)}s`;
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  }

  toggleStokedDraft() {
    if (this.screen !== 'play') return;
    this.stokedActive = !this.stokedActive; this.audio.playDraftToggle(this.stokedActive);
  }

  toggleTwinLoupe() {
    if (this.screen !== 'play') return;
    this.loupeActive = !this.loupeActive; this.audio.playDraftToggle(this.loupeActive);
  }

  isLoupeVisible() { return this.screen === 'play' && (this.loupeActive || this.loupeHold); }

  activateCobaltPrism() {
    if (this.screen !== 'play' || this.hintsLeft <= 0) return false;
    const unfound = this.anomalies.filter((a) => !this.foundSet.has(a.id));
    if (unfound.length === 0) return false;
    const target = unfound[0];
    this.hintsLeft -= 1; this.hintsUsed += 1;
    // Honest behaved hint: intentionally offset 28..42px off-center so player inspects the sector!
    const rng = new SeededRng(target.id * 97 + this.mural.seed);
    const angle = rng.range(0, Math.PI * 2), offset = rng.range(28, 42);
    this.activePrism = {
      cx: clampVal(target.x + Math.cos(angle) * offset, 84, KILN_LAYOUT.panelW - 84),
      cy: clampVal(target.y + Math.sin(angle) * offset, 84, KILN_LAYOUT.panelH - 84),
      radius: 68, timer: 6.5, maxTimer: 6.5, targetId: target.id,
    };
    this.audio.playCobaltPrism();
    return true;
  }

  inspectPoint(panelSide, localX, localY) {
    if (this.screen !== 'play') return;
    const mode = this.getModeConfig(), L = this.getActiveLayout();
    const normX = (panelSide === 'right' && mode.mirrorX) ? (L.panelW - localX) : localX;
    const normY = (localY / L.panelH) * KILN_LAYOUT.panelH;

    this.clicksTotal += 1;
    let matched = null, bestDist = 9999;
    for (const anom of this.anomalies) {
      if (this.foundSet.has(anom.id)) continue;
      const d = Math.hypot(normX - anom.x, normY - anom.y);
      if (d <= Math.max(32, anom.r + 8) && d < bestDist) { bestDist = d; matched = anom; }
    }

    if (matched) {
      this.clicksHit += 1; this.foundSet.add(matched.id); this.foundOrder.push(matched.id);
      this.streak = Math.min(8, this.streak + 1);
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;
      const mMult = this.modeId === 'ironman' ? 2 : this.modeId === 'mirror' ? 1.6 : this.modeId === 'blitz' ? 1.5 : 1;
      const gained = Math.round((100 + this.mural.chamberId * 25) * this.streak * (this.stokedActive ? 1.5 : 1) * mMult);
      this.score += gained;
      let vent = '';
      if (this.stokedActive) { this.secondsLeft = Math.min(this.maxSeconds, this.secondsLeft + Math.round(this.maxSeconds * 0.14)); vent = ' · VENT -120°C'; }
      else this.secondsLeft = Math.min(this.maxSeconds, this.secondsLeft + 3);
      this.freshWeld = { anomId: matched.id, progress: 1.0, calloutText: `${this.stokedActive ? 'DRAFT' : 'CHAIN'} ×${this.streak} · +${gained}${vent}` };
      if (this.activePrism && this.activePrism.targetId === matched.id) this.activePrism = null;
      this.shakeTimer = 0.16; this.shakeAmp = this.stokedActive ? 4.5 : 2.5;
      this.audio.playKintsugiWeld(this.streak, this.stokedActive);
      if (this.foundSet.size >= this.anomalies.length) this.finishMatch(true);
    } else {
      this.streak = 1;
      this.secondsLeft = Math.max(0.5, this.secondsLeft - (mode.blisterPenalty / 420) * this.maxSeconds);
      this.blisters.push({ x: localX, y: localY, timer: 4.2, maxTimer: 4.2 });
      this.shakeTimer = 0.22; this.shakeAmp = 5.5; this.audio.playBlisterCrack();
    }
  }

  finishMatch(won) {
    this.won = won; this.peakTempC = Math.max(this.peakTempC, this.getTempC());
    if (won) {
      this.score += Math.round(this.secondsLeft * 18);
      this.completedMurals.add(this.mural.globalIndex);
      if (this.score > (this.bestScores[this.mural.globalIndex] || 0)) this.bestScores[this.mural.globalIndex] = this.score;
      this.saveProgress();
    }
    this.screen = 'verdict'; this.audio.playVerdictFanfare(won);
  }

  step(dt) {
    this.timeSec += dt;
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);
    if (this.screen !== 'play') return;

    let dx = 0, dy = 0;
    if (this.keysDown.has('ArrowLeft') || this.keysDown.has('KeyA')) dx -= 1;
    if (this.keysDown.has('ArrowRight') || this.keysDown.has('KeyD')) dx += 1;
    if (this.keysDown.has('ArrowUp') || this.keysDown.has('KeyW')) dy -= 1;
    if (this.keysDown.has('ArrowDown') || this.keysDown.has('KeyS')) dy += 1;
    if (dx !== 0 || dy !== 0) {
      this.keyboardAimVisible = true;
      const L = this.getActiveLayout();
      this.aimX = clampVal(this.aimX + dx * 310 * dt, 18, L.panelW - 18);
      this.aimY = clampVal(this.aimY + dy * 310 * dt, 18, L.panelH - 18);
      this.loupeX = this.aimX; this.loupeY = (this.aimY / L.panelH) * KILN_LAYOUT.panelH;
    }

    if (this.rakingHolding) this.rakingPhase = (this.rakingPhase + dt * 0.85) % 1;
    else if (this.rakingPhase > 0) this.rakingPhase = Math.max(0, this.rakingPhase - dt * 1.6);

    this.secondsLeft = Math.max(0, this.secondsLeft - dt * (this.stokedActive ? 1.6 : 1.0));
    if (this.getTempC() > this.peakTempC) this.peakTempC = this.getTempC();
    if (this.freshWeld) { this.freshWeld.progress = Math.max(0, this.freshWeld.progress - dt * 0.52); if (this.freshWeld.progress <= 0) this.freshWeld = null; }
    if (this.activePrism) { this.activePrism.timer -= dt; if (this.activePrism.timer <= 0) this.activePrism = null; }
    for (let i = this.blisters.length - 1; i >= 0; i--) { this.blisters[i].timer -= dt; if (this.blisters[i].timer <= 0) this.blisters.splice(i, 1); }
    if (this.secondsLeft <= 0) this.finishMatch(false);
  }

  applyShotPreset(shotName, seed) {
    const s = Number(seed) || 103;
    if (shotName === 'cover') {
      this.startMural(14, 'master', 0);
      this.foundOrder = [0, 1, 2, 3]; this.foundSet = new Set(this.foundOrder);
      this.stokedActive = true; this.streak = 4; this.maxStreak = 4; this.score = 2140;
      this.secondsLeft = 48; this.rakingPhase = 0.32; this.timeSec = 1.4;
      this.freshWeld = { anomId: 3, progress: 0.9, calloutText: 'STOKED DRAFT ×4 · +540 · VENT -120°C' };
      this.screen = 'play'; return true;
    }
    if (shotName === 'late') {
      this.startMural(25, 'master', 0);
      this.bannerMode = true;
      this.bannerText = 'OVERFIRE 1057°C · 12 OF 15 WELDED · DAMPER CLOSING!';
      this.bannerSub = 'OFF-CENTER COBALT PRISM  ·  SYNCED 1.8× TWIN LOUPE  ·  1 THERMAL BLISTER';
      this.foundOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]; this.foundSet = new Set(this.foundOrder);
      this.stokedActive = true; this.streak = 6; this.maxStreak = 6; this.score = 7420;
      this.hintsLeft = 2; this.hintsUsed = 1; this.secondsLeft = 13.8; this.timeSec = 2.6;
      this.activePrism = { cx: 132, cy: 432, radius: 64, timer: 4.8, maxTimer: 6.5, targetId: 12 };
      this.blisters = [{ x: 312, y: 454, timer: 3.4, maxTimer: 4.2 }];
      this.loupeActive = true; this.loupeX = 488; this.loupeY = 488;
      this.screen = 'play'; return true;
    }
    if (shotName === 'atlas') {
      this.startMural(14, 'master', s); this.selectedChamberId = 2; this.screen = 'atlas'; this.timeSec = 1.8; return true;
    }
    if (shotName === 'verdict') {
      this.startMural(14, 'master', 0);
      this.foundOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]; this.foundSet = new Set(this.foundOrder);
      this.clicksTotal = 11; this.clicksHit = 10; this.hintsUsed = 1; this.hintsLeft = 2;
      this.maxStreak = 6; this.streak = 6; this.score = 6280; this.secondsLeft = 48;
      this.peakTempC = 912; this.won = true; this.completedMurals.add(14); this.screen = 'verdict'; return true;
    }
    return false;
  }
}
