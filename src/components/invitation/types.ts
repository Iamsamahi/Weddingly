import type { WeddingTemplateId } from '../../types/wedding';

export interface TemplatePalette {
  template: WeddingTemplateId;
  canvasBg: string;
  surfaceBg: string;
  cardBg: string;
  ink: string;
  mutedInk: string;
  accent: string;
  secondary: string;
  border: string;
  ctaBg: string;
  ctaText: string;
  coverOverlayClass: string;
  coverTextClass: string;
  coverMutedClass: string;
  coverFrameClass: string;
  sectionPadding: string;
  radius: string;
}

export function getTemplatePalette(
  template: WeddingTemplateId,
  custom?: {
    accentHex?: string;
    secondaryHex?: string;
    canvasHex?: string;
    surfaceHex?: string;
    inkHex?: string;
  }
): TemplatePalette {
  if (template === 'modern') {
    return {
      template,
      canvasBg: custom?.canvasHex ?? '#F7F7F5',
      surfaceBg: custom?.surfaceHex ?? '#EFEFEC',
      cardBg: '#FFFFFF',
      ink: custom?.inkHex ?? '#181A18',
      mutedInk: '#59605B',
      accent: custom?.accentHex ?? '#2C3E35',
      secondary: custom?.secondaryHex ?? '#6F7B74',
      border: '#DDDFDA',
      ctaBg: custom?.accentHex ?? '#181A18',
      ctaText: '#F7F7F5',
      coverOverlayClass: 'bg-gradient-to-t from-[#121614]/82 via-[#121614]/45 to-[#121614]/25',
      coverTextClass: 'text-[#F7F7F5]',
      coverMutedClass: 'text-[#DCE0DC]',
      coverFrameClass: 'border border-white/25',
      sectionPadding: 'py-20 sm:py-28',
      radius: 'rounded-none',
    };
  }

  if (template === 'traditional') {
    return {
      template,
      canvasBg: custom?.canvasHex ?? '#FCF7F1',
      surfaceBg: custom?.surfaceHex ?? '#F4EAE0',
      cardBg: '#FFFDFA',
      ink: custom?.inkHex ?? '#281515',
      mutedInk: '#6B4E47',
      accent: custom?.accentHex ?? '#7A1C24',
      secondary: custom?.secondaryHex ?? '#C59A46',
      border: '#E2CEB8',
      ctaBg: custom?.accentHex ?? '#7A1C24',
      ctaText: '#FCF7F1',
      coverOverlayClass: 'bg-gradient-to-t from-[#240B0D]/88 via-[#240B0D]/55 to-[#240B0D]/35',
      coverTextClass: 'text-[#FDF4E7]',
      coverMutedClass: 'text-[#EAD3B0]',
      coverFrameClass: 'border border-[#C59A46]/55',
      sectionPadding: 'py-20 sm:py-24',
      radius: 'rounded-sm',
    };
  }

  return {
    template: 'classic',
    canvasBg: custom?.canvasHex ?? '#FAF8F4',
    surfaceBg: custom?.surfaceHex ?? '#F3EFE7',
    cardBg: '#FFFFFF',
    ink: custom?.inkHex ?? '#231F1A',
    mutedInk: '#635A4E',
    accent: custom?.accentHex ?? '#9A783F',
    secondary: custom?.secondaryHex ?? '#C9B28B',
    border: '#E4DCCD',
    ctaBg: custom?.inkHex ?? '#231F1A',
    ctaText: '#FAF8F4',
    coverOverlayClass: 'bg-gradient-to-t from-[#1E1913]/78 via-[#1E1913]/45 to-[#1E1913]/25',
    coverTextClass: 'text-[#FAF8F4]',
    coverMutedClass: 'text-[#EAE1D2]',
    coverFrameClass: 'border border-[#E4D5BC]/50',
    sectionPadding: 'py-20 sm:py-28',
    radius: 'rounded-sm',
  };
}
