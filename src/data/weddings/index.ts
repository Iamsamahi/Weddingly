import type { WeddingConfig } from '../../types/wedding';
import { validateWeddingConfig } from '../../lib/validation';
import { mahiSuchiWedding } from './mahi-suchi';
import { rahimSaraWedding } from './rahim-sara';
import { hasanNusratWedding } from './hasan-nusrat';

const RAW_WEDDINGS: WeddingConfig[] = [
  mahiSuchiWedding,
  rahimSaraWedding,
  hasanNusratWedding,
];

const weddingRegistry = new Map<string, WeddingConfig>();

for (const wedding of RAW_WEDDINGS) {
  const result = validateWeddingConfig(wedding);
  if (!result.valid) {
    console.error(`Wedding config validation failed for "${wedding.slug}":`, result.errors);
    continue;
  }
  if (weddingRegistry.has(wedding.slug)) {
    console.error(`Duplicate wedding slug detected: "${wedding.slug}". Ignoring duplicate entry.`);
    continue;
  }
  weddingRegistry.set(wedding.slug, wedding);
}

export const DEFAULT_DEMO_SLUG = 'mahi-suchi';

export function getAllWeddings(): WeddingConfig[] {
  return Array.from(weddingRegistry.values());
}

export function getWeddingBySlug(slug: string | undefined): WeddingConfig | null {
  if (!slug) return null;
  const normalized = slug.trim().toLowerCase();
  return weddingRegistry.get(normalized) ?? null;
}
