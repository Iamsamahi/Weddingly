import type { WeddingTemplateId } from '../../types/wedding';

interface FloralOrnamentProps {
  template: WeddingTemplateId;
  colorHex: string;
  className?: string;
}

export function FloralOrnament({ template, colorHex, className = '' }: FloralOrnamentProps) {
  if (template === 'modern') {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
        <span className="h-px w-12" style={{ backgroundColor: colorHex, opacity: 0.35 }} />
        <span className="w-1.5 h-1.5 rotate-45" style={{ backgroundColor: colorHex, opacity: 0.65 }} />
        <span className="h-px w-12" style={{ backgroundColor: colorHex, opacity: 0.35 }} />
      </div>
    );
  }

  if (template === 'traditional') {
    return (
      <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
        <span className="h-px w-14 sm:w-20" style={{ backgroundColor: colorHex, opacity: 0.5 }} />
        <svg
          width="48"
          height="20"
          viewBox="0 0 48 20"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ color: colorHex }}
        >
          <path
            d="M24 2C26.2 6.2 29.8 8.5 34 10C29.8 11.5 26.2 13.8 24 18C21.8 13.8 18.2 11.5 14 10C18.2 8.5 21.8 6.2 24 2Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="24" cy="10" r="2.2" fill="currentColor" />
          <path d="M2 10H10M38 10H46" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
          <circle cx="8" cy="10" r="1.4" fill="currentColor" opacity="0.8" />
          <circle cx="40" cy="10" r="1.4" fill="currentColor" opacity="0.8" />
        </svg>
        <span className="h-px w-14 sm:w-20" style={{ backgroundColor: colorHex, opacity: 0.5 }} />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20" style={{ backgroundColor: colorHex, opacity: 0.45 }} />
      <svg
        width="36"
        height="18"
        viewBox="0 0 36 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ color: colorHex }}
      >
        <path
          d="M18 15C18 15 12 10.2 12 6.4C12 4.1 13.8 2.5 15.6 2.5C16.9 2.5 17.6 3.2 18 4C18.4 3.2 19.1 2.5 20.4 2.5C22.2 2.5 24 4.1 24 6.4C24 10.2 18 15 18 15Z"
          stroke="currentColor"
          strokeWidth="1.1"
          fill="none"
        />
        <path
          d="M2 9C5.5 9 7.8 7 10 9M26 9C28.2 7 30.5 9 34 9"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
      <span className="h-px w-12 sm:w-20" style={{ backgroundColor: colorHex, opacity: 0.45 }} />
    </div>
  );
}
