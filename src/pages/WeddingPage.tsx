import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { DEFAULT_DEMO_SLUG, getWeddingBySlug } from '../data/weddings';
import { applyDocumentSeo } from '../lib/seo';
import type { SupportedLanguage } from '../types/wedding';
import { InvitationRenderer } from '../components/templates/InvitationRenderer';
import { NotFoundPage } from './NotFoundPage';

interface WeddingPageProps {
  forcedSlug?: string;
}

export function WeddingPage({ forcedSlug }: WeddingPageProps) {
  const params = useParams<{ slug: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSlug = forcedSlug ?? params.slug ?? DEFAULT_DEMO_SLUG;
  const baseWedding = getWeddingBySlug(activeSlug);
  const hideRsvp = searchParams.get('rsvp') === 'off';
  const isDemoView = Boolean(forcedSlug);

  function handleSetRsvpMode(mode: 'with' | 'without') {
    const next = new URLSearchParams(searchParams);
    if (mode === 'without') {
      next.set('rsvp', 'off');
    } else {
      next.delete('rsvp');
    }
    setSearchParams(next, { replace: true });
  }

  const wedding = useMemo(() => {
    if (!baseWedding) return null;
    if (!hideRsvp) return baseWedding;
    return {
      ...baseWedding,
      features: {
        ...baseWedding.features,
        showRsvp: false,
      },
      rsvp: {
        ...baseWedding.rsvp,
        enabled: false,
      },
    };
  }, [baseWedding, hideRsvp]);

  const [lang, setLang] = useState<SupportedLanguage>(baseWedding?.defaultLanguage ?? 'en');

  useEffect(() => {
    if (!baseWedding) {
      applyDocumentSeo({
        title: 'Invitation Not Found | Weddingly',
        description: 'The requested wedding invitation link could not be found.',
      });
      return;
    }

    setLang(baseWedding.defaultLanguage);
    applyDocumentSeo({
      title: baseWedding.seo.title,
      description: baseWedding.seo.description,
      ogImage: baseWedding.seo.ogImage ?? baseWedding.coverImage,
    });
  }, [baseWedding]);

  if (!wedding) {
    return (
      <NotFoundPage
        heading="Invitation not found"
        message={`We couldn't find a wedding invitation matching "${activeSlug}". Please double-check the URL shared with you.`}
      />
    );
  }

  return (
    <InvitationRenderer
      wedding={wedding}
      lang={lang}
      onToggleLang={() => setLang((prev) => (prev === 'en' ? 'bn' : 'en'))}
      rsvpMode={hideRsvp ? 'without' : 'with'}
      onSetRsvpMode={isDemoView ? handleSetRsvpMode : undefined}
    />
  );
}
