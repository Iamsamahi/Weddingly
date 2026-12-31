import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { INVITATION_UI_COPY } from '../../lib/i18n';
import { SafeImage } from '../shared/SafeImage';
import { FloralOrnament } from '../shared/FloralOrnament';
import type { TemplatePalette } from './types';

interface GallerySectionProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
}

export function GallerySection({ wedding, lang, palette }: GallerySectionProps) {
  const ui = INVITATION_UI_COPY[lang];
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = wedding.gallery;

  const close = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + photos.length) % photos.length));
  }, [photos.length]);
  const showNext = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, close, showPrev, showNext]);

  if (photos.length === 0) return null;

  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="gallery"
      className={palette.sectionPadding}
      style={{ backgroundColor: palette.surfaceBg }}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
            {ui.galleryKicker}
          </p>
          <h2
            className="font-serif mt-3 text-3xl sm:text-4xl font-medium"
            style={{ color: palette.ink }}
          >
            {ui.galleryTitle}
          </h2>
          <FloralOrnament template={wedding.template} colorHex={palette.secondary} className="my-6" />
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          {photos.map((photo, index) => (
            <figure key={photo.id} className="group">
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`${ui.galleryOpenHint}: ${photo.alt[lang]}`}
                className={`block w-full overflow-hidden border focus-visible:outline-none focus-visible:ring-2 ${palette.radius}`}
                style={{ borderColor: palette.border, backgroundColor: palette.cardBg }}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt[lang]}
                    fallbackLabel={photo.caption?.[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </button>
              {photo.caption && (
                <figcaption
                  className="mt-2.5 text-xs sm:text-sm italic font-serif"
                  style={{ color: palette.mutedInk }}
                >
                  {photo.caption[lang]}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.alt[lang]}
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4 sm:p-8 animate-gentle-fade"
          onClick={close}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              close();
            }}
            aria-label={ui.lightboxClose}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 inline-flex items-center justify-center text-white/90 hover:text-white bg-white/10 hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="w-5 h-5" />
          </button>

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                aria-label={ui.lightboxPrev}
                className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center text-white/90 hover:text-white bg-white/10 hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                aria-label={ui.lightboxNext}
                className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center text-white/90 hover:text-white bg-white/10 hover:bg-white/20 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl max-h-[85vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt[lang]}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto object-contain"
            />
            {activePhoto.caption && (
              <p className="mt-4 text-sm text-white/85 font-serif italic text-center">
                {activePhoto.caption[lang]}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
