# Judge Strategy — KILNWARD (`best-spot-the-difference-game-20261216-0400`)

Competition: **Make the best spot the difference game** (`best-spot-the-difference-game-20261216-0400`)
Harness: `program/v1` (Node 22 `main.ts`, deterministic twice-run, static offline `game/` + `screenshots/` -> `dossier.json`)
Status: **Open** | Entry Fee: **$0 (Free)** | Prize Pool: **$100 USDC** (Top 50 paid: #1 $20, #2 $11, #3 $7, #4 $5, #5 $3, #6–14 $2, #15–50 $1)

---

## 1. Schedule & Tournament Mechanics (WIB / UTC+7)

- **Opened:** `2026-12-16 11:00 WIB` (`04:00 UTC`)
- **Blind Rounds (`Force_Last` with optional `makefun final` pin):**
  - Round 1: `2026-12-16 17:00 WIB` (`10:00 UTC`) — judged (`9,261` ranked)
  - Round 2: `2026-12-16 23:00 WIB` (`16:00 UTC`)
  - **Round 3:** `2026-12-17 05:00 WIB` (`22:00 UTC`) — target for polished v1 rank signal (pin immediately if Top 20)
  - **Round 4 (Final):** `2026-12-17 11:00 WIB` (`04:00 UTC`) — entries close
- **Final Heat:** Top 200 contenders + unrated -> **3 Swiss rounds** -> **Top 40 Playoff** (all-pairs). In `13,900+` entry fields, `100+` entries go `3-0-0`; breaking Top-40 Playoff and Top 5 requires consistent **Margin 4–5** wins on Cover (`768×480`) + full contact sheet.

---

## 2. Exact Judge Inputs (Order of Weight)

Judge model: `z-ai/glm-5.3-flash` (high reasoning, up to 17,200 output tokens), pairwise Entry A vs Entry B in both slot orders, `dossier-view/v1` capped at `1,536` input tokens per entry. The judge never plays the game.

1. **Screenshot Contact Sheet (~80% of judge attention):**
   - Composite JPEG of `screenshots/` in alphabetical order:
     - **Shot 1 (Cover):** Top large frame fitted inside `768×480` px (never enlarged).
     - **Shots 2–4 (Supporting):** Small horizontal strip below (`~250×140` px each). Must have **4 immediately distinct silhouettes** at thumbnail scale.
   - Technical caps: 3–4 PNG/JPEG files, each `<= 256 KiB` (target `<= 240 KiB` at `1280×720` JPEG).
2. **Truncated Source Outline (~20% of judge attention):**
   - `dossier.json` caps source text at `163,840` UTF-8 bytes in load order (`index.html` -> scripts in load order -> remaining source).
   - `dossier-view/v1` extracts file paths, byte sizes, and top-level declarations (`class`, `function`, `const`, CSS selectors, HTML tags).
   - **Rule:** Zero anonymous IIFE wrappers; clean top-level declarations across modular files; total source kept `<= 158 KiB` so zero files truncate.

---

## 3. Exact Judge Criteria (Priority Order)

1. **Complete spot the difference game, shown in screenshots of the game itself:** two near-identical pictures side by side, markers on the differences found, several still unfound, and a counter of how many remain.
   - *Execution:* Cover (`01-kiln-cover.jpg`) gives ~78% of frame to twin tin-glazed ceramic murals side by side (`602×582` px each), 4 crisp Molten Gold Kintsugi seals on BOTH panels, **5 genuinely distinct, fair, unfound anomalies readable at `360×340`**, and bold tabular HUD counter **`4 / 9 FOUND · 5 REMAIN`**.
2. **Fun and depth:** differences that are fair but not obvious, sets that raise the difficulty, and a hunt that stays fun after ten finds.
   - *Execution:* Content strip on Cover (`30 MURALS · 6 CHAMBERS (5–15 DIFFS) · 10 GLAZE FLAWS · 5 MODES`). Shot 2 plays Chamber V (*Volcanic Amphora Bazaar*) at **`11 / 14 FOUND · 3 REMAIN`** (explicit proof past 10 finds!). Shot 3 displays the full 6-Chamber Kiln Atlas (`5 -> 7 -> 9 -> 11 -> 14 -> 15 diffs`) with real rendered ceramic mural miniatures + 5 playable modes.
3. **Feel and polish:** a mark that satisfies on each find, a hint that behaves, and time pressure you can feel in the frame.
   - *Execution:* Cover captures kinetic mid-impact **Find #4** — twin Molten Gold Kintsugi seals slamming into both panels with radial sparks, a luminous gold welding arc across the iron center spine, and one crisp consequence pill (`DRAFT ×4 · +480 · VENT -120°C`), PLUS physical **Rising Kiln Overfire** ember glow creeping up both iron kiln bezels (`842°C`). Shot 2 displays the behaved **Cobalt Glaze Prism (`[H]`)** refraction ring narrowing 1 unfound anomaly zone without auto-solving, urgent `1024°C / 14.2s` incandescent frame overfire, active **Stoked Draft**, and a visible **Thermal Soot Blister** penalty from a misclick.
4. **Look and originality:** scenes worth studying, differences hidden by design, and a style that carries both panels.
   - *Execution:* Tactile Mediterranean **tin-glazed Majolica ceramic tile murals** inside a dark soot-seasoned iron-and-brick master kiln, with beveled 6×6 grout seams, specular glaze sheen, hairline *craquelure*, painted corner rosettes, organic Bezier silhouettes, warm furnace bounce light, and cool Adriatic moonlight — carried across all 6 bespoke biomes, HUD, Atlas, and Verdict.
5. **Structure:** source split into cleanly named files with one clear job each (`engine/`, `data/`, `systems/`, `render/`, `ui/`), zero IIFE wrappers, `<= 158 KiB` total source.

---

## 4. Planned Title

`KILNWARD: Vent the Overfire, Weld the Flaws - Tin-Glazed Ceramic Spot the Difference - 30 Murals, 6 Chambers (5-15 Diffs), 10 Glaze Flaws, 5 Modes`
