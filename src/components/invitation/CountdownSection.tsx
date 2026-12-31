import { useEffect, useState } from 'react';
import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { formatLocalizedNumber, INVITATION_UI_COPY } from '../../lib/i18n';
import { FloralOrnament } from '../shared/FloralOrnament';
import type { TemplatePalette } from './types';

interface CountdownParts {
  isPast: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeCountdown(targetISO: string): CountdownParts {
  const targetMs = Date.parse(targetISO);
  if (Number.isNaN(targetMs)) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const diffMs = targetMs - Date.now();
  if (diffMs <= 0) {
    return { isPast: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { isPast: false, days, hours, minutes, seconds };
}

interface CountdownSectionProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
}

export function CountdownSection({ wedding, lang, palette }: CountdownSectionProps) {
  const ui = INVITATION_UI_COPY[lang];
  const [countdown, setCountdown] = useState<CountdownParts>(() =>
    computeCountdown(wedding.weddingDateISO)
  );

  useEffect(() => {
    setCountdown(computeCountdown(wedding.weddingDateISO));
    const timer = window.setInterval(() => {
      setCountdown(computeCountdown(wedding.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [wedding.weddingDateISO]);

  const units = [
    { label: ui.days, value: countdown.days },
    { label: ui.hours, value: String(countdown.hours).padStart(2, '0') },
    { label: ui.minutes, value: String(countdown.minutes).padStart(2, '0') },
    { label: ui.seconds, value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className={palette.sectionPadding}
      style={{ backgroundColor: palette.surfaceBg }}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
          {ui.countdownKicker}
        </p>
        <h2
          className="font-serif mt-3 text-3xl sm:text-4xl font-medium"
          style={{ color: palette.ink }}
        >
          {countdown.isPast ? ui.countdownPastTitle : ui.countdownTitle}
        </h2>
        <FloralOrnament template={wedding.template} colorHex={palette.secondary} className="my-6" />

        {countdown.isPast ? (
          <p className="max-w-xl mx-auto text-base leading-relaxed" style={{ color: palette.mutedInk }}>
            {ui.countdownPastMessage}
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className={`py-7 px-4 border ${palette.radius}`}
                style={{
                  backgroundColor: palette.cardBg,
                  borderColor: palette.border,
                }}
              >
                <div
                  className="font-serif text-4xl sm:text-5xl font-medium tabular-nums"
                  style={{ color: palette.accent }}
                >
                  {formatLocalizedNumber(unit.value, lang)}
                </div>
                <div
                  className="mt-2 text-xs tracking-[0.16em] uppercase"
                  style={{ color: palette.mutedInk }}
                >
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="mt-7 text-sm" style={{ color: palette.mutedInk }}>
          {wedding.displayDate[lang]}
          <span className="mx-2" aria-hidden="true">
            &middot;
          </span>
          {wedding.locationLabel[lang]}
        </p>
      </div>
    </section>
  );
}
