import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { applyDocumentSeo } from '../lib/seo';
import { SiteHeader } from '../components/shared/SiteHeader';
import { SiteFooter } from '../components/shared/SiteFooter';
import { SafeImage } from '../components/shared/SafeImage';

const PRINCIPLES = [
  {
    title: 'Configuration over duplication',
    body: 'Instead of copying entire repositories for every wedding, each couple lives in a single validated configuration file with isolated theme tokens, copy, events, and gallery assets.',
  },
  {
    title: 'Designed for Bengali & English',
    body: 'Families move naturally between both languages. Every section, countdown unit, event schedule, and RSVP prompt renders cleanly in Bengali and English.',
  },
  {
    title: 'Private by default',
    body: 'Guest RSVPs are scoped under each wedding slug with write-only public rules so one wedding’s guest responses can never be browsed by anyone else.',
  },
] as const;

export function AboutPage() {
  useEffect(() => {
    applyDocumentSeo({
      title: 'About | Weddingly',
      description:
        'Learn how Weddingly delivers calm, bilingual, reusable digital wedding invitations with clean architecture and isolated RSVP privacy.',
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#231F1A]">
      <SiteHeader />

      <main className="flex-1">
        <section className="border-b border-[#E5DFD3] py-16 sm:py-24">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs tracking-[0.2em] uppercase text-[#9A783F]">Our Story</p>
              <h1 className="font-serif mt-4 text-4xl sm:text-5xl font-medium leading-[1.1] text-[#231F1A]">
                It started with one invitation. It grew into something worth sharing.
              </h1>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5C5347] max-w-xl">
                <p>
                  Weddingly began with a personally crafted digital wedding invitation for Mahi
                  &amp; Suchi. What started as a way to make one celebration more memorable soon
                  inspired a bigger idea: making beautifully personalized wedding invitations
                  accessible to every couple.
                </p>
                <p>
                  Today, Weddingly brings thoughtful design and modern technology together through a
                  flexible platform where every couple can have an invitation of their own. From
                  culturally inspired details to personalized stories and seamless guest
                  experiences, every element is designed to make each celebration feel special.
                </p>
                <p className="font-bold text-[#231F1A]">
                  Because no two love stories are alike, and their invitations shouldn&apos;t be
                  either.
                </p>
              </div>
              <div className="mt-8">
                <Link
                  to="/demo"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-[#231F1A] text-[#FAF8F4] hover:bg-[#3A332A] transition-colors"
                >
                  Open the Mahi &amp; Suchi Reference Demo
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[260px] border border-[#E4DCCD] overflow-hidden bg-[#EFEAE0]">
                <SafeImage
                  src="/src/assets/images/gallery_bengali_details_1798725969384.jpg"
                  alt="Traditional Banarasi silk, jasmine garland, antique gold bangles, and glowing brass lamp"
                  fallbackLabel="Weddingly Craft"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#F5F1E9]">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231F1A]">
              Core principles
            </h2>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E4DCCD] pt-10">
              {PRINCIPLES.map((item) => (
                <div key={item.title}>
                  <h3 className="font-serif text-2xl font-medium text-[#231F1A]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#62594E]">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
