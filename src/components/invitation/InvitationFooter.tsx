import { Link } from 'react-router-dom';
import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { INVITATION_UI_COPY } from '../../lib/i18n';
import { FloralOrnament } from '../shared/FloralOrnament';
import type { TemplatePalette } from './types';

interface InvitationFooterProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
  onBackToCover?: () => void;
}

export function InvitationFooter({
  wedding,
  lang,
  palette,
  onBackToCover,
}: InvitationFooterProps) {
  const ui = INVITATION_UI_COPY[lang];
  const first = wedding.couple.partnerOne.shortName[lang];
  const second = wedding.couple.partnerTwo.shortName[lang];

  return (
    <footer
      className="py-16 sm:py-20 text-center border-t"
      style={{ backgroundColor: palette.canvasBg, borderColor: palette.border }}
    >
      <div className="max-w-2xl mx-auto px-5 sm:px-8">
        <FloralOrnament template={wedding.template} colorHex={palette.secondary} className="mb-7" />

        <p className="text-sm sm:text-base leading-relaxed max-w-md mx-auto" style={{ color: palette.mutedInk }}>
          {wedding.footerMessage[lang]}
        </p>

        <p className="font-serif mt-6 text-3xl sm:text-4xl font-medium" style={{ color: palette.ink }}>
          {first}{' '}
          <span className="italic font-normal" style={{ color: palette.accent }}>
            &amp;
          </span>{' '}
          {second}
        </p>
        <p className="mt-2 text-xs tracking-wide" style={{ color: palette.mutedInk }}>
          {wedding.displayDate[lang]}
          <span className="mx-2" aria-hidden="true">
            &middot;
          </span>
          {wedding.locationLabel[lang]}
        </p>

        <div className="mt-9 flex items-center justify-center gap-6 text-xs" style={{ color: palette.mutedInk }}>
          {onBackToCover && (
            <button
              type="button"
              onClick={onBackToCover}
              className="hover:underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              {ui.backToCover}
            </button>
          )}
          <Link to="/" className="hover:underline underline-offset-4 transition-opacity hover:opacity-80">
            {ui.platformLink}
          </Link>
        </div>
      </div>
    </footer>
  );
}
