import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { INVITATION_UI_COPY } from '../../lib/i18n';
import { SafeImage } from '../shared/SafeImage';
import { FloralOrnament } from '../shared/FloralOrnament';
import type { TemplatePalette } from './types';

interface CoupleSectionProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
}

export function CoupleSection({ wedding, lang, palette }: CoupleSectionProps) {
  const ui = INVITATION_UI_COPY[lang];
  const first =
    wedding.couple.order === 'partnerOneFirst'
      ? wedding.couple.partnerOne
      : wedding.couple.partnerTwo;
  const second =
    wedding.couple.order === 'partnerOneFirst'
      ? wedding.couple.partnerTwo
      : wedding.couple.partnerOne;

  if (wedding.template === 'modern') {
    return (
      <section
        id="couple"
        className={palette.sectionPadding}
        style={{ backgroundColor: palette.canvasBg }}
      >
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] lg:aspect-auto lg:h-full overflow-hidden border" style={{ borderColor: palette.border }}>
              <SafeImage
                src={wedding.couple.couplePhoto}
                alt={`${first.shortName[lang]} and ${second.shortName[lang]}`}
                fallbackLabel={`${first.shortName[lang]} & ${second.shortName[lang]}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
              {ui.coupleSectionKicker}
            </p>
            <h2
              className="font-serif mt-3 text-3xl sm:text-4xl font-medium"
              style={{ color: palette.ink }}
            >
              {first.shortName[lang]} &amp; {second.shortName[lang]}
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed max-w-xl" style={{ color: palette.mutedInk }}>
              {wedding.couple.unionNote[lang]}
            </p>

            <div className="mt-8 pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-8" style={{ borderColor: palette.border }}>
              {[first, second].map((person) => (
                <div key={person.fullName.en}>
                  <h3 className="font-serif text-2xl font-medium" style={{ color: palette.ink }}>
                    {person.fullName[lang]}
                  </h3>
                  {person.parentsLine && (
                    <p className="mt-1.5 text-xs tracking-wide" style={{ color: palette.accent }}>
                      {person.parentsLine[lang]}
                    </p>
                  )}
                  {person.bio && (
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: palette.mutedInk }}>
                      {person.bio[lang]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="couple"
      className={palette.sectionPadding}
      style={{ backgroundColor: palette.canvasBg }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
            {ui.coupleSectionKicker}
          </p>
          <h2
            className="font-serif mt-3 text-3xl sm:text-4xl font-medium"
            style={{ color: palette.ink }}
          >
            {ui.coupleSectionTitle}
          </h2>
          <FloralOrnament template={wedding.template} colorHex={palette.secondary} className="my-6" />
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: palette.mutedInk }}>
            {wedding.couple.unionNote[lang]}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          <div className="text-center md:text-right order-2 md:order-1">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium" style={{ color: palette.ink }}>
              {first.fullName[lang]}
            </h3>
            {first.parentsLine && (
              <p className="mt-2 text-xs tracking-wide" style={{ color: palette.accent }}>
                {first.parentsLine[lang]}
              </p>
            )}
            {first.bio && (
              <p className="mt-4 text-sm leading-relaxed" style={{ color: palette.mutedInk }}>
                {first.bio[lang]}
              </p>
            )}
          </div>

          <div className="order-1 md:order-2 flex justify-center">
            <div
              className={`w-full max-w-[300px] aspect-[3/4] overflow-hidden p-2 border ${palette.radius}`}
              style={{ borderColor: palette.secondary, backgroundColor: palette.cardBg }}
            >
              <SafeImage
                src={wedding.couple.couplePhoto}
                alt={`${first.shortName[lang]} and ${second.shortName[lang]}`}
                fallbackLabel={`${first.shortName[lang]} & ${second.shortName[lang]}`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="text-center md:text-left order-3">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium" style={{ color: palette.ink }}>
              {second.fullName[lang]}
            </h3>
            {second.parentsLine && (
              <p className="mt-2 text-xs tracking-wide" style={{ color: palette.accent }}>
                {second.parentsLine[lang]}
              </p>
            )}
            {second.bio && (
              <p className="mt-4 text-sm leading-relaxed" style={{ color: palette.mutedInk }}>
                {second.bio[lang]}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
