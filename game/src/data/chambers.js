// Data catalogs for KILNWARD: 6 Kiln Chambers, 30 playable ceramic murals, 10 glaze flaw classes, and 5 modes.

const GLAZE_FLAW_CLASSES = [
  { id: 'glaze_pigment', name: 'Glaze Pigment', color: '#d9534f', code: 'PIG' },
  { id: 'motif_swap', name: 'Motif Emblem', color: '#e8b343', code: 'MTF' },
  { id: 'pose_tilt', name: 'Angle & Pose', color: '#58b3a8', code: 'POS' },
  { id: 'hearth_glow', name: 'Kiln Hearth Glow', color: '#ff9436', code: 'GLW' },
  { id: 'prop_omit', name: 'Omitted Vessel', color: '#c87e42', code: 'OMT' },
  { id: 'fauna_swap', name: 'Ceramic Fauna', color: '#78b8e6', code: 'FAU' },
  { id: 'count_delta', name: 'Count Mismatch', color: '#e2a352', code: 'CNT' },
  { id: 'water_invert', name: 'Glaze Reflection', color: '#4ea3c8', code: 'RFL' },
  { id: 'tile_crest', name: 'Border Rosette', color: '#c483d9', code: 'CRS' },
  { id: 'kiln_crack', name: 'Firing Notch', color: '#e66c40', code: 'CRK' },
];

const KILN_MODES = [
  { id: 'master', name: 'MASTER FIRING', shortDesc: '30-Mural Campaign · 3 Prisms', timeScale: 1.0, hints: 3, mirrorX: false, blisterPenalty: 65, accent: '#ffd84d' },
  { id: 'blitz', name: 'FLASH KILN', shortDesc: '60s Rapid Heat · 1.5× Score', timeScale: 0.62, hints: 2, mirrorX: false, blisterPenalty: 75, accent: '#ff7a36' },
  { id: 'mirror', name: 'MIRROR GLAZE', shortDesc: 'Right Plate Flipped · 1.6× Score', timeScale: 1.15, hints: 3, mirrorX: true, blisterPenalty: 65, accent: '#6cc8ff' },
  { id: 'ironman', name: 'UNVENTED IRONMAN', shortDesc: '0 Prisms · Harsh Blisters · 2× Score', timeScale: 0.9, hints: 0, mirrorX: false, blisterPenalty: 110, accent: '#e84848' },
  { id: 'endless', name: 'ENDLESS FOLIO', shortDesc: 'Seeded Random Flaws · Unlimited', timeScale: 0.95, hints: 3, mirrorX: false, blisterPenalty: 70, accent: '#68d4a2' },
];

const KILN_CHAMBERS = [
  { id: 0, roman: 'I', title: 'Citrus Courtyard Fountain', tier: 'APPRENTICE', diffCount: 5, baseSeconds: 95, biome: 'courtyard', accent: '#59b88b', murals: ['Lemon Loggia Dawn', 'Lion-Spout Basin', 'Pomegranate Cloister', 'Terracotta Wellhead', 'Apricot Archway'] },
  { id: 1, roman: 'II', title: 'Terraced Olive Press', tier: 'JOURNEYMAN', diffCount: 7, baseSeconds: 105, biome: 'olive', accent: '#e2a83c', murals: ['Millwheel Courtyard', 'Cypress Ridge Press', 'Dovecote Harvest', 'Creek Bridge Amphorae', 'Golden Oil Vats'] },
  { id: 2, roman: 'III', title: 'Spice Caravel Pier', tier: 'ARTISAN', diffCount: 9, baseSeconds: 115, biome: 'caravel', accent: '#4ea1e0', murals: ['Adriatic Breakwater', 'Saffron Lateen Quay', 'Lighthouse Guild Pier', 'Tidal Spice Mooring', 'Crescent Harbor Bell'] },
  { id: 3, roman: 'IV', title: 'Peacock Cloister Sundial', tier: 'MASTER', diffCount: 11, baseSeconds: 125, biome: 'cloister', accent: '#4dc9b8', murals: ['Byzantine Wisteria Walk', 'Marble Gnomon Terrace', 'Plumage Pavilion', 'Koi Spandrel Pool', 'Trefoil Bell Gallery'] },
  { id: 4, roman: 'V', title: 'Volcanic Amphora Bazaar', tier: 'GRANDMASTER', diffCount: 14, baseSeconds: 135, biome: 'bazaar', accent: '#f06a38', murals: ['Caldera Viaduct Market', 'Master Potter Night Stall', 'Saffron Rug Arcade', 'Star-Lamp Kiln Square', 'Obsidian Ewer Row'] },
  { id: 5, roman: 'VI', title: 'Astral Astrolabe Dome', tier: 'LAUREATE', diffCount: 15, baseSeconds: 145, biome: 'astral', accent: '#d9b44a', murals: ['Armillary Vault North', 'Zodiac Meridian Ring', 'Comet Gallery Balcony', 'Celestial Globe Rotunda', 'Imperial Solstice Crown'] },
];

// Build the full flat catalog of 30 deterministic playable murals (5 per Chamber)
const ALL_KILN_MURALS = [];
for (let c = 0; c < KILN_CHAMBERS.length; c++) {
  const ch = KILN_CHAMBERS[c];
  for (let m = 0; m < ch.murals.length; m++) {
    ALL_KILN_MURALS.push({
      globalIndex: c * 5 + m,
      muralNumber: c * 5 + m + 1,
      chamberId: c,
      muralInChamber: m,
      title: ch.murals[m],
      chamberRoman: ch.roman,
      chamberTitle: ch.title,
      tier: ch.tier,
      biome: ch.biome,
      diffCount: ch.diffCount,
      baseSeconds: ch.baseSeconds,
      paletteShift: m % 2,
      seed: (c + 1) * 100 + (m + 1),
    });
  }
}

function getBiomePainter(biome) {
  if (biome === 'caravel') return paintChamberCaravelMural;
  if (biome === 'bazaar') return paintChamberBazaarMural;
  if (biome === 'courtyard') return paintChamberCourtyardMural;
  if (biome === 'olive') return paintChamberOliveMural;
  if (biome === 'cloister') return paintChamberCloisterMural;
  return paintChamberAstralMural;
}

function getBiomeAnomalyPool(biome) {
  if (biome === 'caravel') return CARAVEL_COVER_ANOMALIES;
  if (biome === 'bazaar') return BAZAAR_ANOMALIES;
  if (biome === 'courtyard') return COURTYARD_ANOMALIES;
  if (biome === 'olive') return OLIVE_ANOMALIES;
  if (biome === 'cloister') return CLOISTER_ANOMALIES;
  return ASTRAL_ANOMALIES;
}

function selectMuralAnomalies(mural, modeId, extraSeed) {
  const pool = getBiomeAnomalyPool(mural.biome);
  const count = Math.min(mural.diffCount, pool.length);
  // Chamber III Mural 13 (Cover) & Chamber V Mural 22 (Shot 2) use deterministic ordered slots
  if (modeId !== 'endless' && (mural.muralNumber === 13 || mural.muralNumber === 22)) {
    return pool.slice(0, count);
  }
  const rng = new SeededRng(mural.seed * 31 + (extraSeed || 0));
  const indices = pool.map((_, idx) => idx);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(rng.next() * (i + 1));
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }
  return indices.slice(0, count).sort((a, b) => a - b).map((idx) => pool[idx]);
}

function buildVariantFlags(anomalies) {
  const flags = {};
  for (const a of anomalies) {
    flags[`a${a.id}`] = true;
  }
  return flags;
}
