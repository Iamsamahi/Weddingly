import { useEffect, useState, type FormEvent } from 'react';
import { Check, Mail, MapPin } from 'lucide-react';
import { applyDocumentSeo } from '../lib/seo';
import { INQUIRY_LIMITS, submitContactInquiry } from '../lib/rsvpService';
import { SiteHeader } from '../components/shared/SiteHeader';
import { SiteFooter } from '../components/shared/SiteFooter';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [templateInterest, setTemplateInterest] = useState<
    'classic' | 'modern' | 'traditional' | 'undecided'
  >('classic');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    applyDocumentSeo({
      title: 'Contact | Weddingly',
      description:
        'Get in touch to create a bespoke bilingual digital wedding invitation for your celebration.',
    });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const id = await submitContactInquiry({
        name,
        email,
        weddingDate,
        templateInterest,
        message,
      });
      setSubmittedId(id);
      setName('');
      setEmail('');
      setWeddingDate('');
      setMessage('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Could not send your message right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#231F1A]">
      <SiteHeader />

      <main className="flex-1 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs tracking-[0.2em] uppercase text-[#9A783F]">Contact</p>
            <h1 className="font-serif mt-4 text-4xl sm:text-5xl font-medium leading-[1.1] text-[#231F1A]">
              Let&apos;s craft your wedding link.
            </h1>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#5C5347]">
              Share your wedding date, preferred template, and any notes about your events or
              language preferences. Inquiries are saved securely so we can follow up promptly.
            </p>

            <div className="mt-10 pt-8 border-t border-[#E5DFD3] space-y-4 text-sm text-[#4E463C]">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-[#9A783F] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#231F1A]">Email</p>
                  <a
                    href="mailto:samahicse@gmail.com"
                    className="text-[#62594E] hover:text-[#231F1A] transition-colors"
                  >
                    samahicse@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-[#9A783F] shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium text-[#231F1A]">Location</p>
                  <p className="text-[#62594E]">Dhaka, Bangladesh · Serving couples worldwide</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E4DCCD] p-6 sm:p-10">
              {submittedId ? (
                <div className="py-8 text-center animate-gentle-fade">
                  <div className="w-12 h-12 mx-auto rounded-full border border-[#9A783F] flex items-center justify-center text-[#9A783F]">
                    <Check className="w-6 h-6" strokeWidth={1.6} />
                  </div>
                  <h2 className="font-serif mt-5 text-2xl font-medium text-[#231F1A]">
                    Inquiry received
                  </h2>
                  <p className="mt-2 text-sm text-[#62594E] max-w-sm mx-auto leading-relaxed">
                    Thank you for reaching out. Your note has been recorded and we will respond to
                    your email shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-6 text-xs text-[#9A783F] underline underline-offset-4 hover:opacity-75"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={INQUIRY_LIMITS.nameMax}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#DFD6C5] outline-none focus:border-[#9A783F] transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={INQUIRY_LIMITS.emailMax}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#DFD6C5] outline-none focus:border-[#9A783F] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-date" className="block text-sm font-medium mb-1.5">
                        Target Wedding Date (Optional)
                      </label>
                      <input
                        id="contact-date"
                        type="text"
                        maxLength={INQUIRY_LIMITS.weddingDateMax}
                        value={weddingDate}
                        onChange={(e) => setWeddingDate(e.target.value)}
                        placeholder="e.g. February 2027"
                        className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#DFD6C5] outline-none focus:border-[#9A783F] transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-template"
                        className="block text-sm font-medium mb-1.5"
                      >
                        Preferred Template
                      </label>
                      <select
                        id="contact-template"
                        value={templateInterest}
                        onChange={(e) =>
                          setTemplateInterest(
                            e.target.value as 'classic' | 'modern' | 'traditional' | 'undecided'
                          )
                        }
                        className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#DFD6C5] outline-none focus:border-[#9A783F]"
                      >
                        <option value="classic">Classic (Ivory &amp; Gold)</option>
                        <option value="modern">Modern (Minimal)</option>
                        <option value="traditional">Traditional (Bengali)</option>
                        <option value="undecided">Not sure yet</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      maxLength={INQUIRY_LIMITS.messageMax}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about the couple, number of events, and language preference..."
                      className="w-full px-4 py-3 text-sm bg-[#FAF8F4] border border-[#DFD6C5] outline-none resize-none focus:border-[#9A783F] transition-colors"
                    />
                  </div>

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
                    className="w-full py-3.5 px-6 text-sm font-medium bg-[#231F1A] text-[#FAF8F4] hover:bg-[#3A332A] transition-colors disabled:opacity-60 min-h-[46px]"
                  >
                    {submitting ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
