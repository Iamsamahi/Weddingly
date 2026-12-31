import type { SupportedLanguage, WeddingConfig, WeddingTemplateId } from '../types/wedding';

const VALID_TEMPLATES = new Set<WeddingTemplateId>(['classic', 'modern', 'traditional']);
const SLUG_REGEX = /^[a-z0-9-]+$/;

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateWeddingConfig(config: WeddingConfig): ValidationResult {
  const errors: string[] = [];

  if (!config.slug || !SLUG_REGEX.test(config.slug)) {
    errors.push(`Invalid slug "${config.slug}". Slugs must use lowercase letters, numbers, and hyphens only.`);
  }
  if (!VALID_TEMPLATES.has(config.template)) {
    errors.push(`Unknown template "${config.template}" for wedding "${config.slug}".`);
  }
  if (Number.isNaN(Date.parse(config.weddingDateISO))) {
    errors.push(`Invalid weddingDateISO "${config.weddingDateISO}" for wedding "${config.slug}".`);
  }
  if (!config.couple?.partnerOne?.shortName?.en || !config.couple?.partnerTwo?.shortName?.en) {
    errors.push(`Both partners require short names for wedding "${config.slug}".`);
  }
  if (!config.events || config.events.length === 0) {
    errors.push(`At least one event is recommended for wedding "${config.slug}".`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function isValidLanguage(value: string | null): value is SupportedLanguage {
  return value === 'en' || value === 'bn';
}

export function sanitizeExternalUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
