import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, Globe } from 'lucide-react';
import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { INVITATION_UI_COPY } from '../../lib/i18n';
import { SafeImage } from '../shared/SafeImage';
import { FloralOrnament } from '../shared/FloralOrnament';
import type { TemplatePalette } from './types';

interface CoverSectionProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
  onToggleLang: () => void;
  onOpen: () => void;
  isExiting?: boolean;
  rsvpMode?: 'with' | 'without';
  onSetRsvpMode?: (mode: 'with' | 'without') => void;
}

export function CoverSection({
  wedding,
  lang,
  palette,
  onToggleLang,
  onOpen,
  isExiting = false,
  rsvpMode = 'with',
  onSetRsvpMode,
}: CoverSectionProps) {
  const ui = INVITATION_UI_COPY[lang];
  const first =
    wedding.couple.order === 'partnerOneFirst'
      ? wedding.couple.partnerOne.shortName[lang]
      : wedding.couple.partnerTwo.shortName[lang];
  const second =
    wedding.couple.order === 'partnerOneFirst'
      ? wedding.couple.partnerTwo.shortName[lang]
      : wedding.couple.partnerOne.shortName[lang];

  return (
    <section
      className={`relative min-h-screen w-full flex flex-col justify-between overflow-hidden ${
        isExiting ? 'animate-cover-exit' : ''
      }`}
      aria-label="Wedding invitation cover"
    >
      <div className="absolute inset-0">
        <SafeImage
          src={wedding.coverImage}
          alt={`${first} and ${second} wedding cover`}
          loading="eager"
          fallbackLabel={`${first} & ${second}`}
          className="w-full h-full object-cover"
        />
        <div className={`absolute inset-0 ${palette.coverOverlayClass}`} />
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-10 pt-5 sm:pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-black/30 hover:bg-black/45 border border-white/25 backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{ui.backToHome}</span>
        </Link>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {onSetRsvpMode && (
            <div
              role="group"
              aria-label="Demo RSVP mode"
              className="inline-flex items-center p-0.5 bg-black/30 border border-white/25 backdrop-blur-sm text-xs"
            >
              <button
                type="button"
                aria-pressed={rsvpMode === 'with'}
                onClick={() => onSetRsvpMode('with')}
                className={`px-2.5 sm:px-3 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 min-h-[32px] ${
                  rsvpMode === 'with' ? 'bg-[#FAF8F4] text-[#201C18]' : 'text-white/85 hover:text-white'
                }`}
              >
                RSVP
              </button>
              <button
                type="button"
                aria-pressed={rsvpMode === 'without'}
                onClick={() => onSetRsvpMode('without')}
                className={`px-2.5 sm:px-3 py-1.5 font-medium transition-colors whitespace-nowrap shrink-0 min-h-[32px] ${
                  rsvpMode === 'without'
                    ? 'bg-[#FAF8F4] text-[#201C18]'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                Without RSVP
              </button>
            </div>
          )}
          {wedding.features.enableLanguageSwitch && (
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs font-medium text-white bg-black/30 hover:bg-black/45 border border-white/25 backdrop-blur-sm transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.langToggleLabel}</span>
            </button>
          )}
        </div>
      </div>

      <div className="relative z-10 flex-1 flex items-center justify-center px-5 sm:px-8 py-12">
        <div
          className={`w-full max-w-2xl text-center px-6 py-12 sm:px-12 sm:py-16 backdrop-blur-[2px] bg-black/18 ${palette.coverFrameClass}`}
        >
          <p className={`text-xs sm:text-sm tracking-[0.2em] uppercase ${palette.coverMutedClass}`}>
            {wedding.coverKicker[lang]}
          </p>

          <FloralOrnament
            template={wedding.template}
            colorHex={wedding.template === 'traditional' ? '#DFBE74' : '#EFE7D8'}
            className="my-6"
          />

          <p className={`text-sm sm:text-base max-w-md mx-auto leading-relaxed ${palette.coverMutedClass}`}>
            {wedding.headline[lang]}
          </p>

          <h1
            className={`font-serif mt-6 font-medium tracking-tight ${palette.coverTextClass}`}
            style={{ fontSize: 'clamp(2.75rem, 7vw, 4.75rem)', lineHeight: 1.08 }}
          >
            <span>{first}</span>
            <span
              className="mx-3 sm:mx-5 italic font-normal"
              style={{ color: wedding.template === 'traditional' ? '#DFBE74' : '#E8DAC2' }}
            >
              &amp;
            </span>
            <span>{second}</span>
          </h1>

          <p className={`mt-6 text-sm sm:text-base tracking-wide ${palette.coverMutedClass}`}>
            {wedding.displayDate[lang]}
          </p>

          <div className="mt-9">
            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-sm font-medium tracking-wide bg-[#FAF8F4] text-[#201C18] hover:bg-white transition-colors min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
            >
              <span>{wedding.coverCta[lang]}</span>
              <ChevronDown className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 pb-6 px-5 text-center">
        <span className={`text-xs tracking-wider ${palette.coverMutedClass} opacity-85`}>
          {wedding.venueHighlight.name[lang]}
          <span className="mx-2" aria-hidden="true">
            &middot;
          </span>
          {wedding.locationLabel[lang]}
        </span>
      </div>
    </section>
  );
}
