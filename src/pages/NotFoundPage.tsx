import { Link } from 'react-router-dom';
import { SiteHeader } from '../components/shared/SiteHeader';
import { SiteFooter } from '../components/shared/SiteFooter';

interface NotFoundPageProps {
  heading?: string;
  message?: string;
}

export function NotFoundPage({
  heading = 'Page not found',
  message = 'The page or wedding invitation link you requested does not exist.',
}: NotFoundPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#231F1A]">
      <SiteHeader />
      <main className="flex-1 flex items-center justify-center px-5 py-24 text-center">
        <div className="max-w-md">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-[#9A783F]">404</p>
          <h1 className="font-serif mt-3 text-4xl font-medium text-[#231F1A]">{heading}</h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#62594E]">{message}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="px-6 py-3 text-sm font-medium bg-[#231F1A] text-[#FAF8F4] hover:bg-[#3A332A] transition-colors"
            >
              Return Home
            </Link>
            <Link
              to="/demo"
              className="px-6 py-3 text-sm font-medium border border-[#D8CEBC] text-[#231F1A] hover:border-[#9A783F] transition-colors"
            >
              View Demo Invitation
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
