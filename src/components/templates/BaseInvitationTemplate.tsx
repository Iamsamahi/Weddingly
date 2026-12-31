import { useState } from 'react';
import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { getTemplatePalette } from '../invitation/types';
import { CoverSection } from '../invitation/CoverSection';
import { InvitationTopBar } from '../invitation/InvitationTopBar';
import { CoupleSection } from '../invitation/CoupleSection';
import { MessageSection } from '../invitation/MessageSection';
import { CountdownSection } from '../invitation/CountdownSection';
import { EventsSection } from '../invitation/EventsSection';
import { GallerySection } from '../invitation/GallerySection';
import { RsvpSection } from '../invitation/RsvpSection';
import { ShareSection } from '../invitation/ShareSection';
import { InvitationFooter } from '../invitation/InvitationFooter';

interface TemplateProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  onToggleLang: () => void;
  rsvpMode?: 'with' | 'without';
  onSetRsvpMode?: (mode: 'with' | 'without') => void;
}

export function BaseInvitationTemplate({
  wedding,
  lang,
  onToggleLang,
  rsvpMode = 'with',
  onSetRsvpMode,
}: TemplateProps) {
  const palette = getTemplatePalette(wedding.template, wedding.theme);
  const [coverOpen, setCoverOpen] = useState(!wedding.features.showCover);
  const [exitingCover, setExitingCover] = useState(false);

  function handleOpenInvitation() {
    setExitingCover(true);
    window.setTimeout(() => {
      setCoverOpen(true);
      setExitingCover(false);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }, 360);
  }

  function handleBackToCover() {
    if (!wedding.features.showCover) return;
    setCoverOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  const wrapperClass = lang === 'bn' ? 'lang-bn min-h-screen' : 'min-h-screen';

  if (!coverOpen && wedding.features.showCover) {
    return (
      <div className={wrapperClass} style={{ backgroundColor: palette.canvasBg, color: palette.ink }}>
        <CoverSection
          wedding={wedding}
          lang={lang}
          palette={palette}
          onToggleLang={onToggleLang}
          onOpen={handleOpenInvitation}
          isExiting={exitingCover}
          rsvpMode={rsvpMode}
          onSetRsvpMode={onSetRsvpMode}
        />
      </div>
    );
  }

  return (
    <div
      className={`${wrapperClass} animate-invitation-in`}
      style={{ backgroundColor: palette.canvasBg, color: palette.ink }}
    >
      <InvitationTopBar
        wedding={wedding}
        lang={lang}
        palette={palette}
        onToggleLang={onToggleLang}
        onBackToCover={wedding.features.showCover ? handleBackToCover : undefined}
        rsvpMode={rsvpMode}
        onSetRsvpMode={onSetRsvpMode}
      />

      <main>
        {/* Opening editorial header inside the opened invitation */}
        <section
          className="py-16 sm:py-24 text-center border-b"
          style={{
            backgroundColor:
              wedding.template === 'traditional' ? '#5E151B' : palette.surfaceBg,
            borderColor: palette.border,
          }}
        >
          <div className="max-w-3xl mx-auto px-5 sm:px-8">
            <p
              className="text-xs tracking-[0.22em] uppercase"
              style={{
                color: wedding.template === 'traditional' ? '#E9CB8E' : palette.accent,
              }}
            >
              {wedding.coverKicker[lang]}
            </p>
            <h1
              className="font-serif mt-4 font-medium"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 4.25rem)',
                lineHeight: 1.08,
                color: wedding.template === 'traditional' ? '#FDF4E7' : palette.ink,
              }}
            >
              {wedding.couple.order === 'partnerOneFirst'
                ? wedding.couple.partnerOne.shortName[lang]
                : wedding.couple.partnerTwo.shortName[lang]}{' '}
              <span
                className="italic font-normal"
                style={{
                  color: wedding.template === 'traditional' ? '#DFBE74' : palette.accent,
                }}
              >
                &amp;
              </span>{' '}
              {wedding.couple.order === 'partnerOneFirst'
                ? wedding.couple.partnerTwo.shortName[lang]
                : wedding.couple.partnerOne.shortName[lang]}
            </h1>
            <p
              className="mt-4 text-sm sm:text-base tracking-wide"
              style={{
                color: wedding.template === 'traditional' ? '#EAD3B0' : palette.mutedInk,
              }}
            >
              {wedding.displayDate[lang]}
              <span className="mx-2" aria-hidden="true">
                &middot;
              </span>
              {wedding.locationLabel[lang]}
            </p>
          </div>
        </section>

        {wedding.features.showCouple && (
          <CoupleSection wedding={wedding} lang={lang} palette={palette} />
        )}

        {wedding.features.showCountdown && (
          <CountdownSection wedding={wedding} lang={lang} palette={palette} />
        )}

        {wedding.features.showMessage && (
          <MessageSection wedding={wedding} lang={lang} palette={palette} />
        )}

        {wedding.features.showEvents && (
          <EventsSection wedding={wedding} lang={lang} palette={palette} />
        )}

        {wedding.features.showGallery && (
          <GallerySection wedding={wedding} lang={lang} palette={palette} />
        )}

        {wedding.features.showRsvp && wedding.rsvp.enabled && (
          <RsvpSection wedding={wedding} lang={lang} palette={palette} />
        )}

        {wedding.features.showShare && (
          <ShareSection wedding={wedding} lang={lang} palette={palette} />
        )}
      </main>

      <InvitationFooter
        wedding={wedding}
        lang={lang}
        palette={palette}
        onBackToCover={wedding.features.showCover ? handleBackToCover : undefined}
      />
    </div>
  );
}
