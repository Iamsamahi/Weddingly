import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { INVITATION_UI_COPY } from '../../lib/i18n';
import { FloralOrnament } from '../shared/FloralOrnament';
import type { TemplatePalette } from './types';

interface MessageSectionProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
}

export function MessageSection({ wedding, lang, palette }: MessageSectionProps) {
  const ui = INVITATION_UI_COPY[lang];
  const msg = wedding.invitationMessage;

  return (
    <section
      id="message"
      className={palette.sectionPadding}
      style={{ backgroundColor: palette.canvasBg }}
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div
          className={`px-6 py-12 sm:px-14 sm:py-16 text-center border ${palette.radius}`}
          style={{
            backgroundColor: palette.cardBg,
            borderColor: palette.border,
          }}
        >
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
            {msg.greeting[lang]}
          </p>
          <h2
            className="font-serif mt-3 text-3xl sm:text-4xl font-medium"
            style={{ color: palette.ink }}
          >
            {ui.messageTitle}
          </h2>

          <FloralOrnament template={wedding.template} colorHex={palette.secondary} className="my-7" />

          <p className="font-serif text-xl sm:text-2xl italic" style={{ color: palette.ink }}>
            {msg.salutation[lang]}
          </p>

          <div className="mt-6 space-y-5 max-w-xl mx-auto">
            {msg.body.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base leading-[1.8]"
                style={{ color: palette.mutedInk }}
              >
                {paragraph[lang]}
              </p>
            ))}
          </div>

          <div className="mt-9 pt-7 border-t max-w-xs mx-auto" style={{ borderColor: palette.border }}>
            <p className="text-xs tracking-wide" style={{ color: palette.mutedInk }}>
              {msg.closing[lang]}
            </p>
            <p className="font-serif mt-2 text-xl sm:text-2xl font-medium" style={{ color: palette.ink }}>
              {msg.hostsLine ? msg.hostsLine[lang] : `${wedding.couple.partnerOne.shortName[lang]} & ${wedding.couple.partnerTwo.shortName[lang]}`}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
