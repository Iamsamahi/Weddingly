import { useEffect, useState, type FormEvent } from 'react';
import { Check, Lock } from 'lucide-react';
import type { RsvpReceipt, SupportedLanguage, WeddingConfig } from '../../types/wedding';
import { formatLocalizedNumber, INVITATION_UI_COPY } from '../../lib/i18n';
import {
  clearSavedRsvpReceipt,
  getSavedRsvpReceipt,
  RSVP_LIMITS,
  submitWeddingRsvp,
} from '../../lib/rsvpService';
import { FloralOrnament } from '../shared/FloralOrnament';
import type { TemplatePalette } from './types';

interface RsvpSectionProps {
  wedding: WeddingConfig;
  lang: SupportedLanguage;
  palette: TemplatePalette;
}

export function RsvpSection({ wedding, lang, palette }: RsvpSectionProps) {
  const ui = INVITATION_UI_COPY[lang];
  const settings = wedding.rsvp;

  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<'attending' | 'declining'>('attending');
  const [guestCount, setGuestCount] = useState(1);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<RsvpReceipt | null>(() =>
    getSavedRsvpReceipt(wedding.slug)
  );

  useEffect(() => {
    setReceipt(getSavedRsvpReceipt(wedding.slug));
    setError(null);
  }, [wedding.slug]);

  if (!settings.enabled) return null;

  const maxGuests = Math.max(1, Math.min(RSVP_LIMITS.guestCountMax, settings.maxGuestsPerSubmission));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const saved = await submitWeddingRsvp({
        weddingSlug: wedding.slug,
        guestName,
        attendance,
        guestCount: attendance === 'attending' ? guestCount : 0,
        phone: settings.allowPhone ? phone : '',
        message: settings.allowMessage ? message : '',
        language: lang,
      });
      setReceipt(saved);
      setGuestName('');
      setPhone('');
      setMessage('');
      setGuestCount(1);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : lang === 'bn'
          ? 'দুঃখিত, এই মুহূর্তে উত্তর সংরক্ষণ করা যায়নি।'
          : 'Could not save your RSVP right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="rsvp"
      className={palette.sectionPadding}
      style={{ backgroundColor: palette.canvasBg }}
    >
      <div className="max-w-xl mx-auto px-5 sm:px-8">
        <div className="text-center">
          <p className="text-xs tracking-[0.2em] uppercase" style={{ color: palette.accent }}>
            {ui.rsvpKicker}
          </p>
          <h2
            className="font-serif mt-3 text-3xl sm:text-4xl font-medium"
            style={{ color: palette.ink }}
          >
            {ui.rsvpTitle}
          </h2>
          <FloralOrnament template={wedding.template} colorHex={palette.secondary} className="my-6" />
          {settings.note && (
            <p className="text-sm sm:text-base leading-relaxed" style={{ color: palette.mutedInk }}>
              {settings.note[lang]}
            </p>
          )}
          {settings.deadlineDisplay && (
            <p className="mt-2 text-xs tracking-wide" style={{ color: palette.accent }}>
              {ui.rsvpDeadlinePrefix} {settings.deadlineDisplay[lang]}
            </p>
          )}
        </div>

        <div
          className={`mt-10 p-6 sm:p-10 border ${palette.radius}`}
          style={{ backgroundColor: palette.cardBg, borderColor: palette.border }}
        >
          {receipt ? (
            <div className="text-center py-4 animate-gentle-fade">
              <div
                className="w-12 h-12 mx-auto rounded-full flex items-center justify-center border"
                style={{ borderColor: palette.accent, color: palette.accent }}
              >
                <Check className="w-6 h-6" strokeWidth={1.6} />
              </div>
              <h3 className="font-serif mt-5 text-2xl font-medium" style={{ color: palette.ink }}>
                {ui.rsvpConfirmedTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: palette.mutedInk }}>
                {receipt.attendance === 'attending'
                  ? ui.rsvpConfirmedAttending
                  : ui.rsvpConfirmedDeclining}
              </p>

              <dl
                className="mt-6 pt-5 border-t text-sm space-y-2 max-w-xs mx-auto"
                style={{ borderColor: palette.border }}
              >
                <div className="flex justify-between gap-4">
                  <dt style={{ color: palette.mutedInk }}>{ui.guestNameLabel}</dt>
                  <dd className="font-medium text-right" style={{ color: palette.ink }}>
                    {receipt.guestName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt style={{ color: palette.mutedInk }}>{ui.rsvpReceiptGuests}</dt>
                  <dd className="font-medium tabular-nums" style={{ color: palette.ink }}>
                    {receipt.attendance === 'attending'
                      ? formatLocalizedNumber(receipt.guestCount, lang)
                      : '—'}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => {
                  clearSavedRsvpReceipt(wedding.slug);
                  setReceipt(null);
                }}
                className="mt-7 text-xs underline underline-offset-4 transition-opacity hover:opacity-75"
                style={{ color: palette.accent }}
              >
                {ui.rsvpSubmitAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label
                  htmlFor={`rsvp-name-${wedding.slug}`}
                  className="block text-sm font-medium mb-1.5"
                  style={{ color: palette.ink }}
                >
                  {ui.guestNameLabel}
                </label>
                <input
                  id={`rsvp-name-${wedding.slug}`}
                  type="text"
                  required
                  maxLength={RSVP_LIMITS.nameMax}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder={ui.guestNamePlaceholder}
                  className={`w-full px-4 py-3 text-sm border outline-none transition-colors ${palette.radius}`}
                  style={{
                    borderColor: palette.border,
                    backgroundColor: palette.canvasBg,
                    color: palette.ink,
                  }}
                />
              </div>

              <fieldset>
                <legend className="block text-sm font-medium mb-2" style={{ color: palette.ink }}>
                  {ui.attendanceLabel}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-pressed={attendance === 'attending'}
                    onClick={() => setAttendance('attending')}
                    className={`py-3 px-4 text-sm border transition-colors min-h-[44px] ${palette.radius}`}
                    style={{
                      borderColor: attendance === 'attending' ? palette.accent : palette.border,
                      backgroundColor:
                        attendance === 'attending' ? palette.accent : palette.canvasBg,
                      color: attendance === 'attending' ? '#FAF8F4' : palette.ink,
                    }}
                  >
                    {ui.attendingYes}
                  </button>
                  <button
                    type="button"
                    aria-pressed={attendance === 'declining'}
                    onClick={() => setAttendance('declining')}
                    className={`py-3 px-4 text-sm border transition-colors min-h-[44px] ${palette.radius}`}
                    style={{
                      borderColor: attendance === 'declining' ? palette.accent : palette.border,
                      backgroundColor:
                        attendance === 'declining' ? palette.accent : palette.canvasBg,
                      color: attendance === 'declining' ? '#FAF8F4' : palette.ink,
                    }}
                  >
                    {ui.attendingNo}
                  </button>
                </div>
              </fieldset>

              {settings.allowGuestCount && attendance === 'attending' && (
                <div>
                  <label
                    htmlFor={`rsvp-guests-${wedding.slug}`}
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: palette.ink }}
                  >
                    {ui.guestCountLabel}
                  </label>
                  <select
                    id={`rsvp-guests-${wedding.slug}`}
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className={`w-full px-4 py-3 text-sm border outline-none tabular-nums ${palette.radius}`}
                    style={{
                      borderColor: palette.border,
                      backgroundColor: palette.canvasBg,
                      color: palette.ink,
                    }}
                  >
                    {Array.from({ length: maxGuests }, (_, i) => i + 1).map((count) => (
                      <option key={count} value={count}>
                        {formatLocalizedNumber(count, lang)}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {settings.allowPhone && (
                <div>
                  <label
                    htmlFor={`rsvp-phone-${wedding.slug}`}
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: palette.ink }}
                  >
                    {ui.phoneLabel}
                  </label>
                  <input
                    id={`rsvp-phone-${wedding.slug}`}
                    type="tel"
                    maxLength={RSVP_LIMITS.phoneMax}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={ui.phonePlaceholder}
                    className={`w-full px-4 py-3 text-sm border outline-none transition-colors ${palette.radius}`}
                    style={{
                      borderColor: palette.border,
                      backgroundColor: palette.canvasBg,
                      color: palette.ink,
                    }}
                  />
                </div>
              )}

              {settings.allowMessage && (
                <div>
                  <label
                    htmlFor={`rsvp-message-${wedding.slug}`}
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: palette.ink }}
                  >
                    {ui.messageLabel}
                  </label>
                  <textarea
                    id={`rsvp-message-${wedding.slug}`}
                    rows={3}
                    maxLength={RSVP_LIMITS.messageMax}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={ui.messagePlaceholder}
                    className={`w-full px-4 py-3 text-sm border outline-none resize-none transition-colors ${palette.radius}`}
                    style={{
                      borderColor: palette.border,
                      backgroundColor: palette.canvasBg,
                      color: palette.ink,
                    }}
                  />
                </div>
              )}

              {error && (
                <p
                  role="alert"
                  className="text-sm px-4 py-3 border border-[#B91C1C]/30 bg-[#FEF2F2] text-[#991B1B]"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className={`w-full py-3.5 px-6 text-sm font-medium tracking-wide transition-opacity disabled:opacity-60 min-h-[46px] ${palette.radius}`}
                style={{
                  backgroundColor: palette.ctaBg,
                  color: palette.ctaText,
                }}
              >
                {submitting ? ui.submittingRsvp : ui.submitRsvp}
              </button>

              <p
                className="flex items-center justify-center gap-1.5 text-xs pt-1"
                style={{ color: palette.mutedInk }}
              >
                <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{ui.rsvpPrivacyNote}</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
