import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { INVITATION_UI_COPY } from '../../lib/i18n';
import { sanitizeExternalUrl } from '../../lib/validation';
import { FloralOrnament } from '../shared/FloralOrnament';
import type { TemplatePalette } from './types';

interface EventsSectionProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
}

export function EventsSection({ wedding, lang, palette }: EventsSectionProps) {
  const ui = INVITATION_UI_COPY[lang];

  if (!wedding.events || wedding.events.length === 0) return null;

  return (
    <section
      id="events"
      className={palette.sectionPadding}
      style={{ backgroundColor: palette.canvasBg }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center max-w-xl mx-auto">
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
            {ui.eventsKicker}
          </p>
          <h2
            className="font-serif mt-3 text-3xl sm:text-4xl font-medium"
            style={{ color: palette.ink }}
          >
            {ui.eventsTitle}
          </h2>
          <FloralOrnament template={wedding.template} colorHex={palette.secondary} className="my-6" />
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            wedding.events.length === 1
              ? 'max-w-xl mx-auto'
              : wedding.events.length === 2
              ? 'md:grid-cols-2'
              : 'md:grid-cols-3'
          }`}
        >
          {wedding.events.map((event) => {
            const safeMaps = sanitizeExternalUrl(event.mapsUrl);
            return (
              <article
                key={event.id}
                className={`p-7 sm:p-8 border flex flex-col justify-between ${palette.radius}`}
                style={{
                  backgroundColor: palette.cardBg,
                  borderColor: palette.border,
                }}
              >
                <div>
                  <h3
                    className="font-serif text-2xl font-medium leading-snug"
                    style={{ color: palette.ink }}
                  >
                    {event.title[lang]}
                  </h3>

                  <div className="mt-5 pt-5 border-t space-y-3 text-sm" style={{ borderColor: palette.border }}>
                    <div className="flex items-start gap-2.5" style={{ color: palette.ink }}>
                      <Calendar className="w-4 h-4 mt-0.5 shrink-0" style={{ color: palette.accent }} aria-hidden="true" />
                      <span>{event.displayDate[lang]}</span>
                    </div>

                    <div className="flex items-start gap-2.5" style={{ color: palette.mutedInk }}>
                      <Clock className="w-4 h-4 mt-0.5 shrink-0" style={{ color: palette.accent }} aria-hidden="true" />
                      <span>{event.time[lang]}</span>
                    </div>

                    <div className="flex items-start gap-2.5" style={{ color: palette.mutedInk }}>
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: palette.accent }} aria-hidden="true" />
                      <div>
                        <p className="font-medium" style={{ color: palette.ink }}>
                          {event.venue[lang]}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed">{event.address[lang]}</p>
                      </div>
                    </div>
                  </div>

                  {event.dressCode && (
                    <p className="mt-5 text-xs leading-relaxed" style={{ color: palette.mutedInk }}>
                      <span className="font-medium" style={{ color: palette.ink }}>
                        {ui.dressCodeLabel}:
                      </span>{' '}
                      {event.dressCode[lang]}
                    </p>
                  )}
                </div>

                {safeMaps && (
                  <div className="mt-7 pt-4 border-t" style={{ borderColor: palette.border }}>
                    <a
                      href={safeMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-medium tracking-wide hover:underline underline-offset-4"
                      style={{ color: palette.accent }}
                    >
                      <span>{ui.directions}</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
