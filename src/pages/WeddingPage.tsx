import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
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
  const activeSlug = forcedSlug ?? params.slug ?? DEFAULT_DEMO_SLUG;
  const wedding = getWeddingBySlug(activeSlug);

  const [lang, setLang] = useState<SupportedLanguage>(wedding?.defaultLanguage ?? 'en');

  useEffect(() => {
    if (!wedding) {
      applyDocumentSeo({
        title: 'Invitation Not Found | Weddingly',
        description: 'The requested wedding invitation link could not be found.',
      });
      return;
    }

    setLang(wedding.defaultLanguage);
    applyDocumentSeo({
      title: wedding.seo.title,
      description: wedding.seo.description,
      ogImage: wedding.seo.ogImage ?? wedding.coverImage,
    });
  }, [wedding]);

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
    />
  );
}
