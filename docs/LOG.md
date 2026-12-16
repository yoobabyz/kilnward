# KILNWARD — Build & Submission Log

Competition: `best-spot-the-difference-game-20261216-0400` ("Make the best spot the difference game")
Account: `@yoobabyz` (GitHub: `yoobabyz/kilnward`)
Session ID: `9d82462e-02db-4c2a-90cb-f7bc7d312d17` (started `2026-12-16 21:55 WIB`, after `11:00 WIB` open)

## Milestones
- **2026-12-16 21:58 WIB** — Kit level 205 unpacked (`best-spot-the-difference-game-20261216-0400-kit`), `RULES.txt` & requirements audited, 3 original concepts pitched.
- **2026-12-16 22:03 WIB** — User selected **KILNWARD** (Mediterranean Tin-Glazed Majolica Ceramic Relief Murals + Molten Kintsugi Gold Seals + Rising Kiln Overfire). Repo initialized at `kilnward/`, vendored `vendor/makefun-game.ts` verified byte-for-byte, design docs (`JUDGE.md`, `THEME.md`, `ART_BIBLE.md`, `VISUAL_CHECKLIST.md`) written.
- **2026-12-16 22:13 WIB** — Gate 1 Still Hero Frame (`1280×720`, Chamber III *Spice Caravel Pier*) polished across 2 self-critique passes (arc/badge centered cleanly at `x=640`, Amalfi Majolica architecture, bezel plaques) and approved by user.
- **2026-12-16 22:39 WIB** — Full playable build complete: 6 bespoke ceramic biomes (`Citrus Courtyard`, `Terraced Olive Press`, `Spice Caravel Pier`, `Peacock Cloister`, `Volcanic Amphora Bazaar`, `Astral Astrolabe Dome`), 30 playable murals (`5–15` diffs), 10 glaze flaw classes, 5 modes, Rising Kiln Overfire + Stoked Draft + Molten Kintsugi Seals + Cobalt Glaze Prism + Raking Lamp + Thermal Soot Blister + Web Audio synth + Master Kiln Atlas + Firing Verdict.
- **2026-12-16 22:41 WIB** — `visual-qa-critic` Pass 1 → Pass 2 fixes: repositioned `COBALT PRISM ZONE` below rim (zero seal collision), widened top counter bar, fixed Atlas bottom right-edge clipping, elevated Chambers I/II/IV/VI thumbnails, moved Verdict plate headers above seals, tightened source to `163,480 / 163,840 B` (`HAS CUT: false`), verified byte-identical twin-run `sha256` and zero-error CDP E2E playtest.

## Submissions
- **v1 (`2026-12-16 22:48 WIB`, Round 2 cutoff `23:00 WIB`)** — Submission ID: `01a27f78-5706-7261-a563-dc6bc9d4d920` · Repo: `https://github.com/yoobabyz/kilnward` · Commit: `3c177e5c36a43c26ee2b7e9e8c37ae7787fbf950` · **Blind Round 2: #1,774 of 11,382 (score `564343`)**. Post-mortem diagnosed harsh black cartoon outlines, overly garish/obvious color swaps (bright yellow→red sail, cat→bunny), sparse sky/floor voids, cone-primitive figures on Shot 2, and subtle time pressure on Cover.
- **v2 Sculpted Bas-Relief Overhaul (`2026-12-17 01:12 WIB`, Round 3 push)** — Complete visual overhaul across all 6 ceramic biomes & kiln frame:
  - Eliminated harsh cartoon outlines in favor of sculpted 2.5D ceramic bas-relief shading (`drawSculptedRelief`, soft drop shadows, pale porcelain rim highlights, volumetric diagonal moonlight shafts, ashlar stonework masonry, painterly multi-tone botanical clusters).
  - Added unmistakable physical in-frame time pressure: descending riveted **Forged-Iron Kiln Heat-Damper Shutter** with blazing thermal louver slits & golden valance teeth across both plates alongside rising molten hearth embers & center Pyrometer.
  - Upgraded **Shot 1 (Cover)** to edge-to-edge **Chamber III — Venetian Majolica Canal** with 9 sophisticated architectural & craft differences (moon↔sun medallion, 10:10↔4:40 clock, belfry bell↔louver, bridge keystone lantern mid-impact with sweeping lower-canal gold welding arc, weathervane swallow↔rooster, sculpted Master Potter emerald↔ruby vessel, heraldic star↔key crest, gondola prow lantern, lion-spout cascade).
  - Upgraded **Shot 2 (`11/14 FOUND · 3 REMAIN`)** to 100% original **Chamber V — Alhambra Kiln Atrium** with monumental brick-and-brass beehive master kiln, sculpted Master Ceramist, unobstructed `COBALT PRISM ZONE` ring below the turquoise↔crimson pedestal amphora, and `BLISTER +65°C` penalty.
  - Upgraded all remaining 4 Atlas biomes (`Citrus Courtyard`, `Terraced Olive Press`, `Peacock Cloister`, `Astral Astrolabe`) to matching sculpted bas-relief depth.
  - Side-by-side contact sheet verified overwhelming upgrade over v1 across all 4 shots; `dossier.json` `163,724 / 163,840 B` (`HAS CUT: false`), deterministic twin-run `sha256`.
