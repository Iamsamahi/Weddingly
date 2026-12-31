import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getAllWeddings } from '../data/weddings';
import { applyDocumentSeo } from '../lib/seo';
import { SiteHeader } from '../components/shared/SiteHeader';
import { SiteFooter } from '../components/shared/SiteFooter';
import { SafeImage } from '../components/shared/SafeImage';

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: 'Share your wedding details',
    description:
      'Tell us about your special day — your names, photographs, wedding dates, venues, and the little details that make your celebration yours.',
  },
  {
    num: '02',
    title: 'Personalize your invitation',
    description:
      'Choose a beautiful design and let us tailor it to your story, with personalized messages, event details, photographs, and Bengali or English language options.',
  },
  {
    num: '03',
    title: 'Share the joy with everyone',
    description:
      'Receive your own personalized wedding invitation link and share it with friends and family. Let your guests explore the celebration, find the venue, and RSVP with ease.',
  },
] as const;

const CAPABILITIES = [
  {
    title: 'English & Bengali Typography',
    detail:
      'Beautifully paired typography with Cormorant Garamond, DM Sans, Noto Serif Bengali, and Hind Siliguri. Enjoy localized dates, elegant Bengali text, and Bengali numerals.',
  },
  {
    title: 'Personalized Sections',
    detail:
      'Choose what makes your invitation special. Enable or disable the cover curtain, couple story, countdown, itinerary, photo gallery, RSVP form, and sharing panel.',
  },
  {
    title: 'Private RSVP Management',
    detail:
      'Every wedding has its own RSVP records, organized by its unique link. Built-in validation and restricted guest-data access help keep responses private.',
  },
  {
    title: 'Designed for Every Screen',
    detail:
      'A lightweight, responsive experience that looks beautiful on phones, tablets, and desktops. Guests can open invitations easily from WhatsApp, Messenger, or email.',
  },
] as const;

const TEMPLATE_LABELS: Record<string, { label: string; tone: string }> = {
  classic: {
    label: 'Classic',
    tone: 'Ivory, champagne, antique gold & floral stationery',
  },
  modern: {
    label: 'Modern',
    tone: 'Minimal limestone layout & crisp contemporary type',
  },
  traditional: {
    label: 'Traditional',
    tone: 'Deep crimson, gold alpona motifs & Bengali-first copy',
  },
};

export function LandingPage() {
  const weddings = getAllWeddings();

  useEffect(() => {
    applyDocumentSeo({
      title: 'Weddingly — Digital Wedding Invitation Platform',
      description:
        'A reusable platform for bespoke bilingual digital wedding invitations with unique URLs, Classic/Modern/Traditional templates, and private RSVP tracking.',
      ogImage: '/src/assets/images/hero_classic_floral_1798725966545.jpg',
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#231F1A]">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#E5DFD3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs tracking-[0.2em] uppercase text-[#9A783F]">
                Digital Wedding Stationery
              </p>
              <h1
                className="font-serif mt-4 font-medium tracking-tight text-[#231F1A]"
                style={{ fontSize: 'clamp(2.5rem, 4.8vw, 4rem)', lineHeight: 1.08 }}
              >
                One reusable platform for timeless wedding invitations.
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#5C5347] max-w-xl">
                Weddingly is a customizable digital wedding invitation platform that helps couples
                create and share personalized wedding websites. It features reusable Classic,
                Modern, and Traditional templates, custom wedding URLs, Bengali and English
                bilingual content, and independent RSVP management for each wedding.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/demo"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#231F1A] text-[#FAF8F4] hover:bg-[#3A332A] transition-colors min-h-[46px]"
                >
                  <span>Explore Mahi &amp; Suchi Demo</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#templates"
                  className="text-sm text-[#574F45] hover:text-[#231F1A] underline underline-offset-4 transition-colors py-2"
                >
                  Browse three templates
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/11] lg:aspect-auto lg:h-full min-h-[300px] border border-[#E4DCCD] overflow-hidden bg-[#F2ECE2]">
                <SafeImage
                  src="/src/assets/images/hero_classic_floral_1798725966545.jpg"
                  alt="Ivory silk linen with white garden roses and brass taper candleholder"
                  loading="eager"
                  fallbackLabel="Weddingly Editorial Showcase"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Live Template Showcase */}
        <section id="templates" className="py-20 sm:py-24 bg-[#F5F1E9] border-b border-[#E5DFD3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#9A783F]">
                Live Examples
              </p>
              <h2 className="font-serif mt-3 text-3xl sm:text-4xl font-medium text-[#231F1A]">
                Three distinct templates, two versions each.
              </h2>
              <p className="mt-3 text-sm text-[#62594E] leading-relaxed">
                Preview every design with or without RSVP — venue maps and directions are included
                in both.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
              {weddings.map((wedding) => {
                const meta = TEMPLATE_LABELS[wedding.template] ?? {
                  label: wedding.template,
                  tone: '',
                };
                return (
                  <article
                    key={wedding.slug}
                    className="group bg-[#FAF8F4] border border-[#E4DCCD] flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        to={`/w/${wedding.slug}`}
                        className="block aspect-[4/3] overflow-hidden border-b border-[#E4DCCD] bg-[#EFEAE0]"
                      >
                        <SafeImage
                          src={wedding.coverImage}
                          alt={`${wedding.couple.partnerOne.shortName.en} and ${wedding.couple.partnerTwo.shortName.en} — ${meta.label} template`}
                          fallbackLabel={meta.label}
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </Link>
                      <div className="p-6">
                        <div className="text-xs text-[#7D7264]">
                          <span className="font-medium text-[#9A783F]">{meta.label}</span>
                        </div>
                        <h3 className="font-serif mt-2.5 text-2xl font-medium text-[#231F1A]">
                          {wedding.couple.partnerOne.shortName.en} &amp;{' '}
                          {wedding.couple.partnerTwo.shortName.en}
                        </h3>
                        <p className="mt-2 text-sm text-[#62594E] leading-relaxed">{meta.tone}</p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-[#EFEAE0] space-y-3">
                      <div className="flex items-center justify-between text-xs text-[#73685B]">
                        <span>{wedding.locationLabel.en}</span>
                        <span>Venue map included</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <Link
                          to={`/w/${wedding.slug}`}
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium bg-[#231F1A] text-[#FAF8F4] hover:bg-[#3A332A] transition-colors whitespace-nowrap min-h-[40px]"
                        >
                          <span>With RSVP</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </Link>
                        <Link
                          to={`/w/${wedding.slug}?rsvp=off`}
                          className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-medium border border-[#D8CEBC] text-[#231F1A] hover:border-[#9A783F] transition-colors whitespace-nowrap min-h-[40px]"
                        >
                          <span>Without RSVP</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 sm:py-24 bg-[#FAF8F4] border-b border-[#E5DFD3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="max-w-xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#9A783F]">How It Works</p>
              <h2 className="font-serif mt-3 text-3xl sm:text-4xl font-medium text-[#231F1A]">
                Built for calm reuse, not one-off rewrites.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E5DFD3] pt-10">
              {WORKFLOW_STEPS.map((step) => (
                <div key={step.num}>
                  <p className="font-mono text-xs text-[#9A783F] tabular-nums">{step.num}.</p>
                  <h3 className="font-serif mt-2.5 text-2xl font-medium text-[#231F1A]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#62594E]">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities */}
        <section className="py-20 sm:py-24 bg-[#F5F1E9] border-b border-[#E5DFD3]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs tracking-[0.2em] uppercase text-[#9A783F]">
                Included Features
              </p>
              <h2 className="font-serif mt-3 text-3xl sm:text-4xl font-medium text-[#231F1A]">
                Every little detail, thoughtfully taken care of.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#62594E]">
                Every wedding is unique. Customize the experience, keep your guests informed, and
                manage every detail in one beautiful digital invitation. Each wedding stays
                completely independent from the next.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8">
              {CAPABILITIES.map((cap) => (
                <div key={cap.title} className="pt-5 border-t border-[#DFD6C5]">
                  <h3 className="font-serif text-xl font-medium text-[#231F1A]">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#62594E]">{cap.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="py-20 sm:py-24 bg-[#FAF8F4]">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231F1A]">
              Planning an upcoming celebration?
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#62594E] max-w-lg mx-auto">
              Preview the complete Mahi &amp; Suchi invitation experience or send a note to request
              a custom invitation link for your date.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium bg-[#231F1A] text-[#FAF8F4] hover:bg-[#3A332A] transition-colors min-h-[46px]"
              >
                Request an Invitation
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium border border-[#D8CEBC] text-[#231F1A] hover:border-[#9A783F] transition-colors min-h-[46px]"
              >
                Learn About Weddingly
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
