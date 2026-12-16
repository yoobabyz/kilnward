// Data catalogs for KILNWARD: 6 Kiln Chambers, 36 playable ceramic murals (6-18 diffs, 414 handcrafted
// differences), 12 glaze flaw classes, and 5 playable firing modes.

const GLAZE_FLAW_CLASSES = [
  { id: 'glaze_pigment', name: 'Glaze Pigment', color: '#e06058', code: 'PIG' },
  { id: 'motif_swap', name: 'Motif Emblem', color: '#e8b646', code: 'MTF' },
  { id: 'pose_tilt', name: 'Angle & Pose', color: '#58b8ad', code: 'POS' },
  { id: 'hearth_glow', name: 'Kiln Lantern', color: '#ff9a3e', code: 'GLW' },
  { id: 'prop_omit', name: 'Omitted Craft', color: '#cf8446', code: 'OMT' },
  { id: 'fauna_swap', name: 'Coastal Fauna', color: '#78bce8', code: 'FAU' },
  { id: 'count_delta', name: 'Vessel Count', color: '#e5a854', code: 'CNT' },
  { id: 'water_invert', name: 'Water & Spout', color: '#54aed2', code: 'RFL' },
  { id: 'tile_crest', name: 'Spandrel Crest', color: '#c888dc', code: 'CRS' },
  { id: 'kiln_crack', name: 'Firing Seal', color: '#eb7244', code: 'CRK' },
  { id: 'shutter_state', name: 'Shutter Lattice', color: '#6ec992', code: 'SHT' },
  { id: 'sail_heraldry', name: 'Sail & Awning', color: '#f07c64', code: 'SAL' },
];

const KILN_MODES = [
  { id: 'master', name: 'MASTER FIRING', shortDesc: '36-Mural Campaign · 3 Prisms', timeScale: 1.0, hints: 3, mirrorX: false, blisterPenalty: 65, accent: '#ffd84d' },
  { id: 'blitz', name: 'FLASH KILN', shortDesc: '60s Rapid Heat · 1.5× Score', timeScale: 0.60, hints: 2, mirrorX: false, blisterPenalty: 75, accent: '#ff7a36' },
  { id: 'mirror', name: 'MIRROR GLAZE', shortDesc: 'Right Plate Flipped · 1.6× Score', timeScale: 1.15, hints: 3, mirrorX: true, blisterPenalty: 65, accent: '#6cc8ff' },
  { id: 'ironman', name: 'UNVENTED IRONMAN', shortDesc: '0 Prisms · Harsh Blisters · 2× Score', timeScale: 0.9, hints: 0, mirrorX: false, blisterPenalty: 110, accent: '#e84848' },
  { id: 'endless', name: 'ENDLESS FOLIO', shortDesc: 'Seeded Random Flaws · Unlimited', timeScale: 0.95, hints: 3, mirrorX: false, blisterPenalty: 70, accent: '#68d4a2' },
];

const KILN_CHAMBERS = [
  { id: 0, roman: 'I', title: 'Amalfi Citrus Cloister', tier: 'APPRENTICE', diffCount: 6, baseSeconds: 95, biome: 'courtyard', accent: '#59b88b', murals: ['Lemon Loggia Dawn', 'Lion-Spout Basin', 'Pomegranate Cloister', 'Terracotta Wellhead', 'Apricot Archway', 'Azure Sea Pergola'] },
  { id: 1, roman: 'II', title: 'Tuscan Olive Mill & Viaduct', tier: 'JOURNEYMAN', diffCount: 8, baseSeconds: 105, biome: 'olive', accent: '#e2a83c', murals: ['Millwheel Courtyard', 'Cypress Ridge Press', 'Dovecote Harvest', 'Viaduct Amphorae', 'Golden Oil Vats', 'Amber Creek Hearth'] },
  { id: 2, roman: 'III', title: 'Venetian Majolica Canal', tier: 'ARTISAN', diffCount: 10, baseSeconds: 115, biome: 'caravel', accent: '#4ea1e0', murals: ['Adriatic Breakwater', 'Canal Belltower', 'Pottery Loggia Quay', 'Gilded Gondola Arch', 'Lion-Spout Wharf', 'Rialto Kiln Lantern'] },
  { id: 3, roman: 'IV', title: 'Alhambra Peacock Conservatory', tier: 'MASTER', diffCount: 12, baseSeconds: 125, biome: 'cloister', accent: '#4dc9b8', murals: ['Moorish Wisteria Walk', 'Marble Sundial Pool', 'Plumage Pavilion', 'Emerald Spandrel Bay', 'Horseshoe Bell Gallery', 'Lotus Mirror Arcade'] },
  { id: 4, roman: 'V', title: 'Caldera Ceramicist Bazaar', tier: 'GRANDMASTER', diffCount: 15, baseSeconds: 135, biome: 'bazaar', accent: '#f06a38', murals: ['Aqueduct Watchfire', 'Beehive Master Hearth', 'Lusterware Gallery', 'Spice Felucca Quay', 'Crimson Kiln Terrace', 'Volcanic Amphora Pier'] },
  { id: 5, roman: 'VI', title: 'Cobalt Astrolabe Observatory', tier: 'LAUREATE', diffCount: 18, baseSeconds: 150, biome: 'astral', accent: '#d9b44a', murals: ['Armillary Vault North', 'Zodiac Meridian Ring', 'Comet Gallery Balcony', 'Celestial Globe Hall', 'Solstice Compass Floor', 'Imperial Kiln Crown'] },
];

// Build flat catalog of 36 deterministic playable murals (6 per Chamber, 414 handcrafted diffs total)
const ALL_KILN_MURALS = [];
for (let c = 0; c < KILN_CHAMBERS.length; c++) {
  const ch = KILN_CHAMBERS[c];
  for (let m = 0; m < ch.murals.length; m++) {
    ALL_KILN_MURALS.push({
      globalIndex: c * 6 + m,
      muralNumber: c * 6 + m + 1,
      chamberId: c,
      muralInChamber: m,
      title: ch.murals[m],
      chamberRoman: ch.roman,
      chamberTitle: ch.title,
      tier: ch.tier,
      biome: ch.biome,
      diffCount: ch.diffCount,
      baseSeconds: ch.baseSeconds,
      paletteShift: m % 3,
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
  // Cover (Chamber III Mural 15) & Shot 2 (Chamber V Mural 26) use canonical ordered slots
  if (modeId !== 'endless' && (mural.muralNumber === 15 || mural.muralNumber === 26)) {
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
