import { Link } from 'react-router-dom';
import { ArrowLeft, Globe } from 'lucide-react';
import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { INVITATION_UI_COPY } from '../../lib/i18n';
import type { TemplatePalette } from './types';

interface InvitationTopBarProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
  onToggleLang: () => void;
  onBackToCover?: () => void;
  rsvpMode?: 'with' | 'without';
  onSetRsvpMode?: (mode: 'with' | 'without') => void;
}

export function InvitationTopBar({
  wedding,
  lang,
  palette,
  onToggleLang,
  onBackToCover,
  rsvpMode = 'with',
  onSetRsvpMode,
}: InvitationTopBarProps) {
  const ui = INVITATION_UI_COPY[lang];
  const first = wedding.couple.partnerOne.shortName[lang];
  const second = wedding.couple.partnerTwo.shortName[lang];

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-sm"
      style={{
        backgroundColor: `${palette.canvasBg}EE`,
        borderColor: palette.border,
      }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity py-1.5 focus-visible:outline-none focus-visible:ring-2 rounded-sm"
            style={{ color: palette.accent }}
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ui.backToHome}</span>
          </Link>
          <span
            className={`${onSetRsvpMode ? 'hidden sm:block' : 'block'} h-4 w-px shrink-0`}
            style={{ backgroundColor: palette.border }}
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onBackToCover}
            className={`${onSetRsvpMode ? 'hidden sm:inline-block' : 'inline-block'} font-serif text-lg sm:text-xl font-medium whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 rounded-sm`}
            style={{ color: palette.ink }}
          >
            {first} &amp; {second}
          </button>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs tracking-wide" aria-label="Invitation sections">
          {wedding.features.showEvents && (
            <a href="#events" className="hover:underline underline-offset-4 whitespace-nowrap shrink-0" style={{ color: palette.mutedInk }}>
              {ui.eventsTitle}
            </a>
          )}
          {wedding.features.showGallery && (
            <a href="#gallery" className="hover:underline underline-offset-4 whitespace-nowrap shrink-0" style={{ color: palette.mutedInk }}>
              {ui.galleryTitle}
            </a>
          )}
          {wedding.features.showRsvp && wedding.rsvp.enabled && (
            <a href="#rsvp" className="hover:underline underline-offset-4 whitespace-nowrap shrink-0" style={{ color: palette.mutedInk }}>
              {ui.rsvpTitle}
            </a>
          )}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {onSetRsvpMode && (
            <div
              role="group"
              aria-label="Demo RSVP mode"
              className="inline-flex items-center border p-0.5 text-xs"
              style={{ borderColor: palette.border, backgroundColor: palette.surfaceBg }}
            >
              <button
                type="button"
                aria-pressed={rsvpMode === 'with'}
                onClick={() => onSetRsvpMode('with')}
                className="px-2.5 py-1 font-medium transition-colors whitespace-nowrap shrink-0 min-h-[30px]"
                style={{
                  backgroundColor: rsvpMode === 'with' ? palette.ctaBg : 'transparent',
                  color: rsvpMode === 'with' ? palette.ctaText : palette.mutedInk,
                }}
              >
                RSVP
              </button>
              <button
                type="button"
                aria-pressed={rsvpMode === 'without'}
                onClick={() => onSetRsvpMode('without')}
                className="px-2.5 py-1 font-medium transition-colors whitespace-nowrap shrink-0 min-h-[30px]"
                style={{
                  backgroundColor: rsvpMode === 'without' ? palette.ctaBg : 'transparent',
                  color: rsvpMode === 'without' ? palette.ctaText : palette.mutedInk,
                }}
              >
                Without RSVP
              </button>
            </div>
          )}
          {wedding.features.enableLanguageSwitch && (
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
              style={{
                borderColor: palette.border,
                color: palette.ink,
                backgroundColor: palette.cardBg,
              }}
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ui.langToggleLabel}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
