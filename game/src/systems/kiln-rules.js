// Core KILNWARD game state & rules engine: Rising Kiln Overfire, Stoked Draft Wager,
// Molten Kintsugi Weld Seals, Cobalt Glaze Prism Hint, Thermal Soot Blisters, and Season Save.

class KilnGameEngine {
  constructor(audio) {
    this.audio = audio;
    this.screen = 'play'; // 'play' | 'atlas' | 'verdict'
    this.modeId = 'master';
    this.selectedChamberId = 2;
    this.selectedMuralIndex = 12; // Mural 13/30 (Chamber III Spice Caravel Pier)
    this.extraSeed = 0;

    // Campaign progression (persisted in localStorage when available)
    this.completedMurals = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13]);
    this.bestScores = {};
    this.loadProgress();

    // Live match fields
    this.mural = null;
    this.anomalies = [];
    this.variantFlags = {};
    this.foundOrder = [];
    this.foundSet = new Set();
    this.score = 0;
    this.streak = 1;
    this.maxStreak = 1;
    this.clicksTotal = 0;
    this.clicksHit = 0;
    this.hintsUsed = 0;
    this.hintsMax = 3;
    this.hintsLeft = 3;
    this.stokedActive = false;

    // Rising Kiln Overfire timer/temperature model (680°C -> 1100°C)
    this.maxSeconds = 115;
    this.secondsLeft = 115;
    this.peakTempC = 680;
    this.won = false;

    // Tactile transient effects
    this.timeSec = 0;
    this.shakeTimer = 0;
    this.shakeAmp = 0;
    this.rakingHolding = false;
    this.rakingPhase = 0;
    this.freshWeld = null; // { anomId, progress, calloutText }
    this.activePrism = null; // { cx, cy, radius, timer, maxTimer }
    this.blisters = []; // [{ x, y, timer, maxTimer }]
    this.bannerText = '';
    this.bannerSub = '';
    this.bannerMode = false;

    // Unified cursor / keyboard reticle (in panel coords 0..602 x 0..582)
    this.aimX = 301;
    this.aimY = 291;
    this.aimPanel = 'right';
    this.keyboardAimVisible = false;
    this.keysDown = new Set();

    this.startMural(12, 'master', 0);
  }

  loadProgress() {
    try {
      const raw = window.localStorage.getItem('kilnward_save_v1');
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.completed)) {
        this.completedMurals = new Set(parsed.completed);
      }
      if (parsed.bestScores && typeof parsed.bestScores === 'object') {
        this.bestScores = parsed.bestScores;
      }
    } catch {
      // Ignore storage blocks in restricted browsers
    }
  }

  saveProgress() {
    try {
      window.localStorage.setItem('kilnward_save_v1', JSON.stringify({
        completed: Array.from(this.completedMurals),
        bestScores: this.bestScores,
      }));
    } catch {
      // Ignore
    }
  }

  getModeConfig() {
    return KILN_MODES.find((m) => m.id === this.modeId) || KILN_MODES[0];
  }

  getActiveLayout() {
    if (this.bannerMode) {
      return {
        width: 1280,
        height: 720,
        headerH: 54,
        footerY: 652,
        footerH: 68,
        panelW: 602,
        panelH: 540,
        leftX: 20,
        rightX: 658,
        panelY: 102,
        spineX: 622,
        spineW: 36,
      };
    }
    return KILN_LAYOUT;
  }

  startMural(globalIndex, modeId, extraSeed) {
    const idx = clampVal(globalIndex, 0, ALL_KILN_MURALS.length - 1);
    if (modeId) this.modeId = modeId;
    this.extraSeed = extraSeed || 0;
    this.selectedMuralIndex = idx;
    this.mural = ALL_KILN_MURALS[idx];
    this.selectedChamberId = this.mural.chamberId;

    const mode = this.getModeConfig();
    this.anomalies = selectMuralAnomalies(this.mural, this.modeId, this.extraSeed);
    this.variantFlags = buildVariantFlags(this.anomalies);

    this.foundOrder = [];
    this.foundSet = new Set();
    this.score = 0;
    this.streak = 1;
    this.maxStreak = 1;
    this.clicksTotal = 0;
    this.clicksHit = 0;
    this.hintsMax = mode.hints;
    this.hintsLeft = mode.hints;
    this.hintsUsed = 0;
    this.stokedActive = false;

    this.maxSeconds = Math.round(this.mural.baseSeconds * mode.timeScale);
    this.secondsLeft = this.maxSeconds;
    this.peakTempC = 680;
    this.won = false;

    this.freshWeld = null;
    this.activePrism = null;
    this.blisters = [];
    this.bannerText = '';
    this.bannerSub = '';
    this.bannerMode = false;
    this.shakeTimer = 0;
    this.rakingPhase = 0;
    this.screen = 'play';
  }

  getHeatRatio() {
    return clampVal(1 - this.secondsLeft / Math.max(1, this.maxSeconds), 0, 1);
  }

  getTempC() {
    return Math.round(680 + this.getHeatRatio() * 420);
  }

  formatTimeLeft() {
    const s = Math.max(0, this.secondsLeft);
    if (s < 20) return `${s.toFixed(1)}s`;
    const mins = Math.floor(s / 60);
    const secs = Math.floor(s % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  toggleStokedDraft() {
    if (this.screen !== 'play') return;
    this.stokedActive = !this.stokedActive;
    this.audio.playDraftToggle(this.stokedActive);
  }

  activateCobaltPrism() {
    if (this.screen !== 'play' || this.hintsLeft <= 0) return false;
    const unfound = this.anomalies.filter((a) => !this.foundSet.has(a.id));
    if (unfound.length === 0) return false;

    const target = unfound[0];
    this.hintsLeft -= 1;
    this.hintsUsed += 1;

    // Behaved hint: offset center deterministically by ~36px so player still studies the sector!
    const rng = new SeededRng(target.id * 97 + this.mural.seed);
    const angle = rng.range(0, Math.PI * 2);
    const offset = rng.range(24, 42);
    const cx = clampVal(target.x + Math.cos(angle) * offset, 84, KILN_LAYOUT.panelW - 84);
    const cy = clampVal(target.y + Math.sin(angle) * offset, 84, KILN_LAYOUT.panelH - 84);

    this.activePrism = {
      cx,
      cy,
      radius: 78,
      timer: 6.5,
      maxTimer: 6.5,
      targetId: target.id,
    };
    this.audio.playCobaltPrism();
    return true;
  }

  inspectPoint(panelSide, localX, localY) {
    if (this.screen !== 'play') return;
    const mode = this.getModeConfig();
    const L = this.getActiveLayout();

    // Scale Y cleanly if escalated banner compressed panel height slightly
    const normX = (panelSide === 'right' && mode.mirrorX) ? (L.panelW - localX) : localX;
    const normY = (localY / L.panelH) * KILN_LAYOUT.panelH;

    this.clicksTotal += 1;
    let matched = null;
    let bestDist = 9999;

    for (const anom of this.anomalies) {
      if (this.foundSet.has(anom.id)) continue;
      const dx = normX - anom.x;
      const dy = normY - anom.y;
      const d = Math.hypot(dx, dy);
      if (d <= Math.max(32, anom.r + 8) && d < bestDist) {
        bestDist = d;
        matched = anom;
      }
    }

    if (matched) {
      this.clicksHit += 1;
      this.foundSet.add(matched.id);
      this.foundOrder.push(matched.id);
      this.streak = Math.min(8, this.streak + 1);
      if (this.streak > this.maxStreak) this.maxStreak = this.streak;

      const modeMult = this.modeId === 'ironman' ? 2 : this.modeId === 'mirror' ? 1.6 : this.modeId === 'blitz' ? 1.5 : 1;
      const basePts = 100 + this.mural.chamberId * 25;
      const draftBoost = this.stokedActive ? 1.5 : 1.0;
      const gained = Math.round(basePts * this.streak * draftBoost * modeMult);
      this.score += gained;

      let ventLabel = '';
      if (this.stokedActive) {
        const ventSec = Math.round(this.maxSeconds * 0.14);
        this.secondsLeft = Math.min(this.maxSeconds, this.secondsLeft + ventSec);
        ventLabel = ' · VENT -120°C';
      } else {
        this.secondsLeft = Math.min(this.maxSeconds, this.secondsLeft + 3);
      }

      this.freshWeld = {
        anomId: matched.id,
        progress: 1.0,
        calloutText: `${this.stokedActive ? 'DRAFT' : 'CHAIN'} ×${this.streak} · +${gained}${ventLabel}`,
      };

      if (this.activePrism && this.activePrism.targetId === matched.id) {
        this.activePrism = null;
      }

      this.shakeTimer = 0.16;
      this.shakeAmp = this.stokedActive ? 4.5 : 2.5;
      this.audio.playKintsugiWeld(this.streak, this.stokedActive);

      if (this.foundSet.size >= this.anomalies.length) {
        this.finishMatch(true);
      }
    } else {
      // Misclick consequence: Thermal Soot Blister + Heat Spike
      this.streak = 1;
      const heatDrop = (mode.blisterPenalty / 420) * this.maxSeconds;
      this.secondsLeft = Math.max(0.5, this.secondsLeft - heatDrop);
      this.blisters.push({
        x: localX,
        y: localY,
        timer: 4.2,
        maxTimer: 4.2,
      });
      this.shakeTimer = 0.22;
      this.shakeAmp = 5.5;
      this.audio.playBlisterCrack();
    }
  }

  finishMatch(won) {
    this.won = won;
    this.peakTempC = Math.max(this.peakTempC, this.getTempC());
    if (won) {
      const timeBonus = Math.round(this.secondsLeft * 18);
      this.score += timeBonus;
      this.completedMurals.add(this.mural.globalIndex);
      const prevBest = this.bestScores[this.mural.globalIndex] || 0;
      if (this.score > prevBest) this.bestScores[this.mural.globalIndex] = this.score;
      this.saveProgress();
    }
    this.screen = 'verdict';
    this.audio.playVerdictFanfare(won);
  }

  step(dt) {
    this.timeSec += dt;
    if (this.shakeTimer > 0) this.shakeTimer = Math.max(0, this.shakeTimer - dt);

    if (this.screen !== 'play') return;

    // Keyboard aim cursor movement (WASD / Arrow keys)
    const moveSpeed = 310;
    let dx = 0;
    let dy = 0;
    if (this.keysDown.has('ArrowLeft') || this.keysDown.has('KeyA')) dx -= 1;
    if (this.keysDown.has('ArrowRight') || this.keysDown.has('KeyD')) dx += 1;
    if (this.keysDown.has('ArrowUp') || this.keysDown.has('KeyW')) dy -= 1;
    if (this.keysDown.has('ArrowDown') || this.keysDown.has('KeyS')) dy += 1;
    if (dx !== 0 || dy !== 0) {
      this.keyboardAimVisible = true;
      const L = this.getActiveLayout();
      this.aimX = clampVal(this.aimX + dx * moveSpeed * dt, 18, L.panelW - 18);
      this.aimY = clampVal(this.aimY + dy * moveSpeed * dt, 18, L.panelH - 18);
    }

    // Raking Kiln Lamp smooth sweep ([SPACE])
    if (this.rakingHolding) {
      this.rakingPhase = (this.rakingPhase + dt * 0.85) % 1;
    } else if (this.rakingPhase > 0) {
      this.rakingPhase = Math.max(0, this.rakingPhase - dt * 1.6);
    }

    // Rising Kiln Overfire progression (1.6× faster under Stoked Draft!)
    const heatRate = this.stokedActive ? 1.6 : 1.0;
    this.secondsLeft = Math.max(0, this.secondsLeft - dt * heatRate);
    const curTemp = this.getTempC();
    if (curTemp > this.peakTempC) this.peakTempC = curTemp;

    if (this.freshWeld) {
      this.freshWeld.progress = Math.max(0, this.freshWeld.progress - dt * 0.52);
      if (this.freshWeld.progress <= 0) this.freshWeld = null;
    }
    if (this.activePrism) {
      this.activePrism.timer -= dt;
      if (this.activePrism.timer <= 0) this.activePrism = null;
    }
    for (let i = this.blisters.length - 1; i >= 0; i--) {
      this.blisters[i].timer -= dt;
      if (this.blisters[i].timer <= 0) this.blisters.splice(i, 1);
    }

    if (this.secondsLeft <= 0) {
      this.finishMatch(false);
    }
  }

  // Deterministic preset loader used by shots.json & verification harnesses (renders via exact live engine)
  applyShotPreset(shotName, seed) {
    const s = Number(seed) || 103;
    if (shotName === 'cover') {
      this.startMural(12, 'master', 0); // Chamber III Mural 13 Spice Caravel Pier (9 diffs)
      this.foundOrder = [0, 1, 2, 3];
      this.foundSet = new Set(this.foundOrder);
      this.stokedActive = true;
      this.streak = 4;
      this.maxStreak = 4;
      this.score = 2140;
      this.secondsLeft = 68;
      this.rakingPhase = 0.34;
      this.timeSec = 1.4;
      this.freshWeld = {
        anomId: 3,
        progress: 0.88,
        calloutText: 'DRAFT ×4 · +480 · VENT -120°C',
      };
      this.screen = 'play';
      return true;
    }

    if (shotName === 'late') {
      // Shot 2: Chamber V Volcanic Amphora Bazaar — 11 / 14 FOUND · 3 REMAIN (proves fun past 10 finds!)
      this.startMural(21, 'master', 0); // Mural 22/30
      this.bannerMode = true;
      this.bannerText = 'STOKED DRAFT ×5 · 11 OF 14 WELDED · OVERFIRE CRITICAL!';
      this.bannerSub = 'COBALT PRISM FOCUSED ON EAST AMPHORA BAY  ·  1 THERMAL BLISTER PENALTY';
      this.foundOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
      this.foundSet = new Set(this.foundOrder);
      this.stokedActive = true;
      this.streak = 5;
      this.maxStreak = 5;
      this.score = 6840;
      this.hintsLeft = 2;
      this.hintsUsed = 1;
      this.secondsLeft = 14.2;
      this.timeSec = 2.6;
      // Behaved Cobalt Glaze Prism illuminating the zone around Unfound #11 (492, 336) offset cleanly!
      this.activePrism = {
        cx: 484,
        cy: 342,
        radius: 68,
        timer: 4.8,
        maxTimer: 6.5,
        targetId: 11,
      };
      // 1 Visible Thermal Soot Blister penalty on empty lower cobblestone square (266, 488)
      this.blisters = [{
        x: 268,
        y: 468,
        timer: 3.4,
        maxTimer: 4.2,
      }];
      this.screen = 'play';
      return true;
    }

    if (shotName === 'atlas') {
      this.startMural(12, 'master', s);
      this.selectedChamberId = 2;
      this.screen = 'atlas';
      this.timeSec = 1.8;
      return true;
    }

    if (shotName === 'verdict') {
      this.startMural(12, 'master', 0);
      this.foundOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      this.foundSet = new Set(this.foundOrder);
      this.clicksTotal = 10;
      this.clicksHit = 9;
      this.hintsUsed = 1;
      this.hintsLeft = 2;
      this.maxStreak = 6;
      this.streak = 6;
      this.score = 5480;
      this.secondsLeft = 46;
      this.peakTempC = 918;
      this.won = true;
      this.completedMurals.add(12);
      this.screen = 'verdict';
      return true;
    }
    return false;
  }
}
