export type SupportedLanguage = 'en' | 'bn';

export type WeddingTemplateId = 'classic' | 'modern' | 'traditional';

export interface LocalizedText {
  en: string;
  bn: string;
}

export interface PersonProfile {
  fullName: LocalizedText;
  shortName: LocalizedText;
  parentsLine?: LocalizedText;
  bio?: LocalizedText;
  photo?: string;
}

export interface WeddingEvent {
  id: string;
  title: LocalizedText;
  dateISO: string;
  displayDate: LocalizedText;
  time: LocalizedText;
  venue: LocalizedText;
  address: LocalizedText;
  dressCode?: LocalizedText;
  mapsUrl?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface WeddingTheme {
  accentHex?: string;
  secondaryHex?: string;
  canvasHex?: string;
  surfaceHex?: string;
  inkHex?: string;
}

export interface WeddingFeatures {
  showCover: boolean;
  showCouple: boolean;
  showMessage: boolean;
  showCountdown: boolean;
  showEvents: boolean;
  showGallery: boolean;
  showRsvp: boolean;
  showShare: boolean;
  enableLanguageSwitch: boolean;
}

export interface RsvpSettings {
  enabled: boolean;
  deadlineDisplay?: LocalizedText;
  allowGuestCount: boolean;
  maxGuestsPerSubmission: number;
  allowPhone: boolean;
  allowMessage: boolean;
  note?: LocalizedText;
}

export interface WeddingConfig {
  slug: string;
  template: WeddingTemplateId;
  defaultLanguage: SupportedLanguage;
  weddingDateISO: string;
  displayDate: LocalizedText;
  locationLabel: LocalizedText;
  headline: LocalizedText;
  coverKicker: LocalizedText;
  coverImage: string;
  coverCta: LocalizedText;
  couple: {
    partnerOne: PersonProfile;
    partnerTwo: PersonProfile;
    couplePhoto: string;
    order: 'partnerOneFirst' | 'partnerTwoFirst';
    unionNote: LocalizedText;
  };
  invitationMessage: {
    greeting: LocalizedText;
    salutation: LocalizedText;
    body: LocalizedText[];
    closing: LocalizedText;
    hostsLine?: LocalizedText;
  };
  events: WeddingEvent[];
  gallery: GalleryPhoto[];
  venueHighlight: {
    name: LocalizedText;
    city: LocalizedText;
    address: LocalizedText;
    mapsUrl?: string;
  };
  footerMessage: LocalizedText;
  theme?: WeddingTheme;
  features: WeddingFeatures;
  rsvp: RsvpSettings;
  seo: {
    title: string;
    description: string;
    ogImage?: string;
  };
}

export interface RsvpSubmissionInput {
  weddingSlug: string;
  guestName: string;
  attendance: 'attending' | 'declining';
  guestCount: number;
  phone?: string;
  message?: string;
  language: SupportedLanguage;
}

export interface RsvpReceipt {
  id: string;
  weddingSlug: string;
  guestName: string;
  attendance: 'attending' | 'declining';
  guestCount: number;
  submittedAtISO: string;
}

export interface ContactInquiryInput {
  name: string;
  email: string;
  weddingDate?: string;
  templateInterest: 'classic' | 'modern' | 'traditional' | 'undecided';
  message: string;
}
