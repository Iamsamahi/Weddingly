import { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import type { SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { INVITATION_UI_COPY } from '../../lib/i18n';
import type { TemplatePalette } from './types';

interface ShareSectionProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
}

export function ShareSection({ wedding, lang, palette }: ShareSectionProps) {
  const ui = INVITATION_UI_COPY[lang];
  const [copied, setCopied] = useState(false);

  const rsvpDisabled = !wedding.features.showRsvp || !wedding.rsvp.enabled;
  const sharePath = `/w/${wedding.slug}${rsvpDisabled ? '?rsvp=off' : ''}`;
  const shareUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${sharePath}` : sharePath;

  const first = wedding.couple.partnerOne.shortName[lang];
  const second = wedding.couple.partnerTwo.shortName[lang];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  }

  async function handleNativeShare() {
    if (!navigator.share) {
      await handleCopy();
      return;
    }
    try {
      await navigator.share({
        title: `${first} & ${second} — ${wedding.displayDate[lang]}`,
        text: wedding.headline[lang],
        url: shareUrl,
      });
    } catch {
      // user cancelled share sheet
    }
  }

  return (
    <section
      id="share"
      className="py-16 sm:py-20 border-t"
      style={{ backgroundColor: palette.surfaceBg, borderColor: palette.border }}
    >
      <div className="max-w-2xl mx-auto px-5 sm:px-8 text-center">
        <p className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
          {ui.shareKicker}
        </p>
        <h2 className="font-serif mt-2.5 text-2xl sm:text-3xl font-medium" style={{ color: palette.ink }}>
          {ui.shareTitle}
        </h2>
        <p className="mt-2.5 text-sm leading-relaxed" style={{ color: palette.mutedInk }}>
          {ui.shareDescription}
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium border transition-colors min-h-[44px] w-full sm:w-auto ${palette.radius}`}
            style={{
              backgroundColor: palette.cardBg,
              borderColor: copied ? palette.accent : palette.border,
              color: palette.ink,
            }}
          >
            {copied ? (
              <Check className="w-4 h-4" style={{ color: palette.accent }} aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4" aria-hidden="true" />
            )}
            <span>{copied ? ui.copiedLink : ui.copyLink}</span>
          </button>

          {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
            <button
              type="button"
              onClick={handleNativeShare}
              className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium transition-opacity hover:opacity-90 min-h-[44px] w-full sm:w-auto ${palette.radius}`}
              style={{
                backgroundColor: palette.ctaBg,
                color: palette.ctaText,
              }}
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span>{ui.shareViaDevice}</span>
            </button>
          )}
        </div>

        <p className="mt-4 text-xs font-mono break-all opacity-75" style={{ color: palette.mutedInk }}>
          {shareUrl}
        </p>
      </div>
    </section>
  );
}
