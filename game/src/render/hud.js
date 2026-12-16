// Forged-brass and glazed-ivory HUD header, furnace grate footer, and content/control strips.

function drawKilnHudHeader(ctx, hudState) {
  ctx.save();
  fillLinearGradientRect(ctx, 0, 0, 1280, 54, [[0, '#1c1417'], [1, '#110c0e']]);
  fillLinearGradientRect(ctx, 0, 52, 1280, 2, [[0, '#4f3a22'], [0.5, '#d9a441'], [1, '#4f3a22']], true);

  ctx.fillStyle = '#ffd84d'; ctx.font = 'bold 19px Georgia, "Times New Roman", serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('KILNWARD', 20, 20);
  ctx.fillStyle = '#d9c5a2'; ctx.font = 'bold 11px "Trebuchet MS", sans-serif';
  ctx.fillText(`${hudState.chamberLabel} · ${hudState.muralLabel}`, 20, 40);

  const cw = 302, cx = 462;
  ctx.fillStyle = '#0d090b'; drawRoundedRectPath(ctx, cx, 6, cw, 42, 8); ctx.fill();
  ctx.strokeStyle = hudState.heatRatio > 0.72 ? '#ff6a33' : '#c9973b'; ctx.lineWidth = 1.8; ctx.stroke();

  const rem = Math.max(0, hudState.totalDiffs - hudState.foundCount);
  ctx.fillStyle = '#ffd84d'; ctx.font = 'bold 17px "Trebuchet MS", monospace'; ctx.textAlign = 'center';
  ctx.fillText(`${hudState.foundCount} / ${hudState.totalDiffs} FOUND`, cx + 86, 22);
  ctx.fillStyle = '#f3e9d2'; ctx.font = 'bold 16px "Trebuchet MS", monospace';
  ctx.fillText(`·  ${rem} REMAIN`, cx + 224, 22);

  const bx = cx + 14, by = 36, bw = 148;
  ctx.fillStyle = '#24181b'; drawRoundedRectPath(ctx, bx, by, bw, 6, 3); ctx.fill();
  ctx.fillStyle = makeLinGrad(ctx, bx, 0, bx + bw, 0, [[0, '#f2b841'], [0.65, '#eb6524'], [1, '#ff331a']]);
  drawRoundedRectPath(ctx, bx, by, Math.max(4, bw * clampVal(hudState.heatRatio, 0, 1)), 6, 3); ctx.fill();

  ctx.fillStyle = hudState.heatRatio > 0.72 ? '#ff8b52' : '#e8d4ad'; ctx.font = 'bold 12px "Trebuchet MS", monospace'; ctx.textAlign = 'right';
  ctx.fillText(`${hudState.timeText} · ${hudState.tempC}°C`, cx + cw - 12, 39);

  drawHudPill(ctx, 774, 10, 114, 34, hudState.stokedActive ? '#4a1b10' : '#1b1418', hudState.stokedActive ? '#ff9338' : '#7a5c32', `[Q] DRAFT ×${hudState.streak}`, hudState.stokedActive ? '#ffe47a' : '#d8c5a0');
  drawHudPill(ctx, 894, 10, 88, 34, hudState.loupeActive ? '#3b2c12' : '#1b1418', hudState.loupeActive ? '#ffd84d' : '#7a6234', '[L] 1.8×', hudState.loupeActive ? '#fff2b0' : '#decb9c');
  drawHudPill(ctx, 988, 10, 106, 34, hudState.prismActive ? '#123456' : '#1b1418', hudState.prismActive ? '#7cd4ff' : '#4a7ea8', `[H] PRISM ${hudState.hintsLeft}/${hudState.hintsMax}`, hudState.prismActive ? '#d8f4ff' : '#aedcff');
  drawHudPill(ctx, 1100, 10, 86, 34, '#1b1418', '#8c6b36', `${hudState.score.toLocaleString('en-US')} PT`, '#f3e9d2');
  drawHudPill(ctx, 1192, 10, 68, 34, '#22191d', '#7d623b', hudState.muted ? '[M] OFF' : '[ESC] MAP', '#e4d1ad');
  ctx.restore();
}

function drawHudPill(ctx, x, y, w, h, fill, stroke, text, textCol) {
  ctx.fillStyle = fill; drawRoundedRectPath(ctx, x, y, w, h, 7); ctx.fill();
  ctx.strokeStyle = stroke; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = textCol; ctx.font = 'bold 12px "Trebuchet MS", monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w * 0.5, y + h * 0.5 + 0.5);
}

function drawKilnHudFooter(ctx, hudState) {
  ctx.save();
  const y = 652;
  fillLinearGradientRect(ctx, 0, y, 1280, 68, [[0, '#130e10'], [1, '#21100e']]);
  const gi = 0.25 + clampVal(hudState.heatRatio, 0, 1) * 0.55 + (hudState.stokedActive ? 0.18 : 0);
  for (let gx = 48; gx < 1232; gx += 44) {
    ctx.fillStyle = makeLinGrad(ctx, 0, 718, 0, 704, [[0, `rgba(255,114,34,${gi.toFixed(3)})`], [1, 'rgba(255,114,34,0)']]);
    drawRoundedRectPath(ctx, gx, 704, 24, 14, 3); ctx.fill();
  }
  ctx.fillStyle = '#6f512a'; ctx.fillRect(0, y, 1280, 1.5);
  ctx.fillStyle = '#e7d7b8'; ctx.font = 'bold 13px "Trebuchet MS", sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText('CLICK Weld · L/R-CLICK Twin 1.8× Loupe · SPACE Raking Lamp · Q Draft · H Prism · WASD Aim', 20, y + 22);
  ctx.fillStyle = '#c89b62'; ctx.font = '12px "Trebuchet MS", sans-serif';
  ctx.fillText(hudState.stokedActive
    ? 'STOKED DRAFT ARMED: Heat climbs 1.6× faster — accurate Kintsugi welds vent -120°C (+8s) & lift damper!'
    : 'Study twin Majolica ceramic murals — weld glazed flaws before the Kiln Damper seals at 1100°C.', 20, y + 45);

  const strip = '36 MURALS · 6 CHAMBERS (6–18 DIFFS) · 12 FLAWS · 5 MODES';
  ctx.font = 'bold 13px "Trebuchet MS", monospace';
  const sw = ctx.measureText(strip).width + 24, sx = 1260 - sw;
  ctx.fillStyle = 'rgba(24,15,14,0.92)'; drawRoundedRectPath(ctx, sx, y + 12, sw, 36, 8); ctx.fill();
  ctx.strokeStyle = '#d19b3d'; ctx.lineWidth = 1.5; ctx.stroke();
  ctx.fillStyle = '#ffe17a'; ctx.textAlign = 'center'; ctx.fillText(strip, sx + sw * 0.5, y + 30.5);
  ctx.restore();
}

function drawEscalatedPayoffBanner(ctx, headline, subline) {
  ctx.save();
  fillLinearGradientRect(ctx, 0, 54, 1280, 42, [[0, '#5a1b10'], [1, '#260d0b']]);
  ctx.fillStyle = '#ff8b38'; ctx.fillRect(0, 95, 1280, 1.5);
  ctx.fillStyle = '#ffe57a'; ctx.font = 'bold 17px Georgia, "Times New Roman", serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(headline, 640, 68);
  if (subline) { ctx.fillStyle = '#f5d4b2'; ctx.font = 'bold 11px "Trebuchet MS", monospace'; ctx.fillText(subline, 640, 86); }
  ctx.restore();
}

function drawKeyboardReticle(ctx, x, y, timeSec) {
  const p = 1 + Math.sin(timeSec * 6) * 0.1;
  ctx.save(); ctx.translate(x, y); ctx.scale(p, p);
  ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.stroke();
  strokeSegs(ctx, [[-22, 0, -9, 0], [9, 0, 22, 0], [0, -22, 0, -9], [0, 9, 0, 22]], '#ffd84d', 2);
  ctx.restore();
}
