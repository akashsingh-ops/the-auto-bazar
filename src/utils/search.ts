import type { PartItem } from '../types';

/**
 * Everyday Indian automotive synonyms and common spelling variations
 * so Tier-2 and mobile users find parts quickly without exact English spelling.
 */
const CATEGORY_SYNONYMS: Record<string, string[]> = {
  Headlights: ['headlight', 'headlite', 'head lamp', 'headlamp', 'front light', 'front lamp', 'light', 'lite', 'projector'],
  DRLs: ['drl', 'day light', 'daylight', 'daytime', 'running light', 'strip light', 'led strip', 'brow'],
  'Tail Lights': ['tail light', 'taillight', 'tail lamp', 'back light', 'backlight', 'rear light', 'brake light', 'indicator', 'rear lamp'],
  'Grilles & Bumpers': ['grille', 'grill', 'jaali', 'jali', 'front grill', 'bumper', 'fascia', 'bezel', 'chrome grill'],
  'Fog Lamps': ['fog', 'fog lamp', 'fog light', 'foglight', 'bumper light', 'lower light', 'round light'],
  'Side Mirrors': ['mirror', 'side mirror', 'orvm', 'sheesha', 'shisha', 'side glass', 'door mirror', 'wing mirror', 'glass'],
};

const MODEL_SYNONYMS: Record<string, string[]> = {
  'Fortuner Legender': ['fortunr', 'fortner', 'legender', 'legendr', 'toyota suv'],
  'Innova Hycross': ['inova', 'hycross', 'hycros', 'innova'],
  Glanza: ['glanza', 'glenza', 'glanja'],
  Fronx: ['fronx', 'frnx', 'fronex'],
  Baleno: ['baleno', 'beleno', 'balno'],
  Creta: ['creta', 'kreta', 'cretta'],
  XUV700: ['xuv', 'xuv700', 'xuv 700', 'mahindra suv'],
  Nexon: ['nexon', 'nexn', 'nexson'],
};

export function matchesSearchQuery(part: PartItem, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;

  const baseTokens: string[] = [
    part.name,
    part.sku,
    part.category,
    part.partType,
    part.conditionType,
    ...part.fitment.map((f) => `${f.brand} ${f.model} ${f.trim} ${f.yearFrom} ${f.yearTo}`),
  ];

  // Expand category synonyms
  const catAliases = CATEGORY_SYNONYMS[part.category] ?? [];
  baseTokens.push(...catAliases);

  // Expand model typo/common aliases
  for (const fit of part.fitment) {
    const modelAliases = MODEL_SYNONYMS[fit.model];
    if (modelAliases) baseTokens.push(...modelAliases);
  }

  const haystack = baseTokens.join(' ').toLowerCase();

  // Direct substring match
  if (haystack.includes(q)) return true;

  // Multi-word AND matching (e.g. "glanza lite" or "fortunr back")
  const words = q.split(/\s+/).filter(Boolean);
  return words.every((w) => haystack.includes(w));
}
