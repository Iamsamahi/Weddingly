import type { WeddingConfig } from '../../types/wedding';

export const mahiSuchiWedding: WeddingConfig = {
  slug: 'mahi-suchi',
  template: 'classic',
  defaultLanguage: 'en',
  weddingDateISO: '2027-02-19T18:30:00+06:00',
  displayDate: {
    en: 'Friday, February 19, 2027',
    bn: 'শুক্রবার, ১৯ ফেব্রুয়ারি ২০২৭',
  },
  locationLabel: {
    en: 'Dhaka, Bangladesh',
    bn: 'ঢাকা, বাংলাদেশ',
  },
  coverKicker: {
    en: 'Together with their families',
    bn: 'পরিবারবর্গের সাদর আমন্ত্রণে',
  },
  headline: {
    en: 'Request the honour of your presence at the wedding celebration of',
    bn: 'শুভ বিবাহ অনুষ্ঠানে আপনার সাদর উপস্থিতি ও দোয়া একান্ত কাম্য',
  },
  coverImage: '/src/assets/images/hero_classic_floral_1798725966545.jpg',
  coverCta: {
    en: 'Open Invitation',
    bn: 'আমন্ত্রণপত্র খুলুন',
  },
  couple: {
    partnerOne: {
      fullName: {
        en: 'S. A. Mahi',
        bn: 'এস. এ. মাহি',
      },
      shortName: {
        en: 'Mahi',
        bn: 'মাহি',
      },
      parentsLine: {
        en: 'Son of Mr. & Mrs. Rahman',
        bn: 'পিতা-মাতা: জনাব ও জনাবা রহমান',
      },
      bio: {
        en: 'A software engineer drawn to quiet mornings, honest storytelling, and building thoughtful things with people he loves.',
        bn: 'শান্ত সকাল, আন্তরিক গল্প আর প্রিয় মানুষদের সাথে সুন্দর কিছু গড়ে তোলাই যাঁর সবচেয়ে পছন্দের।',
      },
    },
    partnerTwo: {
      fullName: {
        en: 'S. N. Suchi',
        bn: 'এস. এন. শুচি',
      },
      shortName: {
        en: 'Suchi',
        bn: 'শুচি',
      },
      parentsLine: {
        en: 'Daughter of Mr. & Mrs. Chowdhury',
        bn: 'পিতা-মাতা: জনাব ও জনাবা চৌধুরী',
      },
      bio: {
        en: 'A designer with a fondness for heirloom textiles, hand-brewed tea, and turning ordinary evenings into lasting memories.',
        bn: 'দেশীয় ঐতিহ্যবাহী পোশাক, উষ্ণ চায়ের আড্ডা আর সাধারণ সন্ধ্যাকে স্মরণীয় করে তোলায় যাঁর গভীর অনুরাগ।',
      },
    },
    couplePhoto: '/src/assets/images/couple_mahi_suchi_1798725968324.jpg',
    order: 'partnerOneFirst',
    unionNote: {
      en: 'Beginning a new chapter grounded in kindness, gratitude, and shared laughter.',
      bn: 'ভালোবাসা, কৃতজ্ঞতা আর পারস্পরিক শ্রদ্ধায় শুরু হচ্ছে আমাদের নতুন জীবনের পথচলা।',
    },
  },
  invitationMessage: {
    greeting: {
      en: 'Bismillahir Rahmanir Rahim',
      bn: 'বিসমিল্লাহির রাহমানির রাহিম',
    },
    salutation: {
      en: 'Dear Family & Friends,',
      bn: 'প্রিয় আত্মীয়স্বজন ও বন্ধুগণ,',
    },
    body: [
      {
        en: 'With grateful hearts and the blessings of our parents, we warmly invite you to share in the joy of our wedding celebrations in Dhaka.',
        bn: 'পরম করুণাময়ের অশেষ রহমত এবং আমাদের উভয় পরিবারের দোয়া ও ভালোবাসা নিয়ে ঢাকায় অনুষ্ঠিত আমাদের শুভ বিবাহ অনুষ্ঠানে আপনাদের সাদর আমন্ত্রণ জানাচ্ছি।',
      },
      {
        en: 'Your presence, prayers, and warmth will make this beginning truly meaningful as our two families come together as one.',
        bn: 'আমাদের এই নতুন জীবনের সূচনায় আপনাদের উপস্থিতি, দোয়া এবং আশীর্বাদই হবে আমাদের জন্য সবচেয়ে বড় উপহার।',
      },
    ],
    closing: {
      en: 'With love and respect,',
      bn: 'বিনীত নিবেদক,',
    },
    hostsLine: {
      en: 'The Rahman & Chowdhury Families',
      bn: 'রহমান ও চৌধুরী পরিবারবর্গ',
    },
  },
  events: [
    {
      id: 'holud',
      title: {
        en: 'Gaye Holud & Mehndi Evening',
        bn: 'গায়ে হলুদ ও মেহেদি সন্ধ্যা',
      },
      dateISO: '2027-02-17T17:30:00+06:00',
      displayDate: {
        en: 'Wednesday, February 17, 2027',
        bn: 'বুধবার, ১৭ ফেব্রুয়ারি ২০২৭',
      },
      time: {
        en: '5:30 PM – 10:00 PM',
        bn: 'সন্ধ্যা ৫:৩০ – রাত ১০:০০',
      },
      venue: {
        en: 'Sena Malancha Courtyard',
        bn: 'সেনা মালঞ্চ প্রাঙ্গণ',
      },
      address: {
        en: 'Dhaka Cantonment, Dhaka 1206',
        bn: 'ঢাকা ক্যান্টনমেন্ট, ঢাকা ১২০৬',
      },
      dressCode: {
        en: 'Marigold, ivory, or soft pastel traditional wear',
        bn: 'হলুদ, সাদা বা হালকা ঐতিহ্যবাহী পোশাক',
      },
      mapsUrl: 'https://maps.google.com/?q=Sena+Malancha+Dhaka',
    },
    {
      id: 'nikah-reception',
      title: {
        en: 'Wedding Ceremony & Reception',
        bn: 'শুভ বিবাহ ও সংবর্ধনা',
      },
      dateISO: '2027-02-19T18:30:00+06:00',
      displayDate: {
        en: 'Friday, February 19, 2027',
        bn: 'শুক্রবার, ১৯ ফেব্রুয়ারি ২০২৭',
      },
      time: {
        en: '6:30 PM – 11:00 PM',
        bn: 'সন্ধ্যা ৬:৩০ – রাত ১১:০০',
      },
      venue: {
        en: 'International Convention City Bashundhara — Hall 2',
        bn: 'ইন্টারন্যাশনাল কনভেনশন সিটি বসুন্ধরা — হল ২',
      },
      address: {
        en: 'Kuril Bishwa Road, Purbachal Express Highway, Dhaka 1229',
        bn: 'কুড়িল বিশ্বরোড, পূর্বাচল এক্সপ্রেস হাইওয়ে, ঢাকা ১২২৯',
      },
      dressCode: {
        en: 'Formal festive attire',
        bn: 'আনুষ্ঠানিক উৎসবের পোশাক',
      },
      mapsUrl: 'https://maps.google.com/?q=International+Convention+City+Bashundhara+Dhaka',
    },
    {
      id: 'walima',
      title: {
        en: 'Family Dinner & Walima',
        bn: 'বউভাত ও প্রীতিভোজ',
      },
      dateISO: '2027-02-21T19:00:00+06:00',
      displayDate: {
        en: 'Sunday, February 21, 2027',
        bn: 'রবিবার, ২১ ফেব্রুয়ারি ২০২৭',
      },
      time: {
        en: '7:00 PM – 10:30 PM',
        bn: 'সন্ধ্যা ৭:০০ – রাত ১০:৩০',
      },
      venue: {
        en: 'Radisson Blu Water Garden Ballroom',
        bn: 'র‍্যাডিসন ব্লু ওয়াটার গার্ডেন বলরুম',
      },
      address: {
        en: 'Airport Road, Dhaka Cantonment, Dhaka 1206',
        bn: 'এয়ারপোর্ট রোড, ঢাকা ক্যান্টনমেন্ট, ঢাকা ১২০৬',
      },
      dressCode: {
        en: 'Champagne, gold, or classic evening wear',
        bn: 'শ্যাম্পেইন, সোনালি বা ক্লাসিক সান্ধ্য পোশাক',
      },
      mapsUrl: 'https://maps.google.com/?q=Radisson+Blu+Dhaka+Water+Garden',
    },
  ],
  gallery: [
    {
      id: 'g1',
      src: '/src/assets/images/couple_mahi_suchi_1798725968324.jpg',
      alt: {
        en: 'Mahi and Suchi smiling together inside a sunlit heritage courtyard',
        bn: 'রোদেলা ঐতিহ্যবাহী প্রাঙ্গণে মাহি ও সূচির হাসিমুখের মুহূর্ত',
      },
      caption: {
        en: 'Morning light at the heritage courtyard',
        bn: 'পুরোনো প্রাসাদের সকালের আলোয়',
      },
      aspect: 'portrait',
    },
    {
      id: 'g2',
      src: '/src/assets/images/gallery_ceremony_venue_1798725969075.jpg',
      alt: {
        en: 'Evening outdoor courtyard reception with string lights and white floral tables',
        bn: 'সন্ধ্যার আলোকসজ্জা ও ফুলে সাজানো বিবাহের আঙিনা',
      },
      caption: {
        en: 'An evening beneath warm lanterns and jasmine',
        bn: 'সন্ধ্যার প্রদীপ ও বেলি ফুলের স্নিগ্ধতায়',
      },
      aspect: 'landscape',
    },
    {
      id: 'g3',
      src: '/src/assets/images/gallery_bengali_details_1798725969384.jpg',
      alt: {
        en: 'Traditional Bengali wedding silk, jasmine garland, gold bangles, and brass lamp',
        bn: 'ঐতিহ্যবাহী বেনারসি শাড়ি, বেলি ফুলের মালা, সোনার চুড়ি ও পিতলের প্রদীপ',
      },
      caption: {
        en: 'Heirloom silk, beli phool, and brass candlelight',
        bn: 'বেনারসি শাড়ি, বেলি ফুল আর প্রদীপের আলো',
      },
      aspect: 'landscape',
    },
    {
      id: 'g4',
      src: '/src/assets/images/hero_classic_floral_1798725966545.jpg',
      alt: {
        en: 'Ivory linen, white garden roses, and antique brass candleholder',
        bn: 'আইভরি সিল্ক, সাদা গোলাপ ও পিতলের মোমবাতিদানি',
      },
      caption: {
        en: 'Notes of ivory, olive leaf, and antique brass',
        bn: 'সাদা গোলাপ ও সোনালি আভার কোমল সাজ',
      },
      aspect: 'landscape',
    },
  ],
  venueHighlight: {
    name: {
      en: 'International Convention City Bashundhara',
      bn: 'ইন্টারন্যাশনাল কনভেনশন সিটি বসুন্ধরা',
    },
    city: {
      en: 'Dhaka',
      bn: 'ঢাকা',
    },
    address: {
      en: 'Kuril Bishwa Road, Purbachal Express Highway, Dhaka 1229',
      bn: 'কুড়িল বিশ্বরোড, পূর্বাচল এক্সপ্রেস হাইওয়ে, ঢাকা ১২২৯',
    },
    mapsUrl: 'https://maps.google.com/?q=International+Convention+City+Bashundhara+Dhaka',
  },
  footerMessage: {
    en: 'Thank you for being part of our story and keeping us in your prayers.',
    bn: 'আমাদের জীবনের এই সুন্দর অধ্যায়ে পাশে থাকার জন্য আন্তরিক ধন্যবাদ ও দোয়া প্রার্থনা।',
  },
  theme: {
    accentHex: '#9A783F',
    secondaryHex: '#C9B28B',
    canvasHex: '#FAF8F4',
    surfaceHex: '#F3EFE7',
    inkHex: '#231F1A',
  },
  features: {
    showCover: true,
    showCouple: true,
    showMessage: true,
    showCountdown: true,
    showEvents: true,
    showGallery: true,
    showRsvp: true,
    showShare: true,
    enableLanguageSwitch: true,
  },
  rsvp: {
    enabled: true,
    deadlineDisplay: {
      en: 'February 10, 2027',
      bn: '১০ ফেব্রুয়ারি ২০২৭',
    },
    allowGuestCount: true,
    maxGuestsPerSubmission: 6,
    allowPhone: true,
    allowMessage: true,
    note: {
      en: 'Kindly confirm your attendance so our families can prepare warmly for your welcome.',
      bn: 'অনুগ্রহ করে আপনার উপস্থিতি নিশ্চিত করুন, যাতে আমরা আন্তরিকতার সাথে আপনাকে বরণ করতে পারি।',
    },
  },
  seo: {
    title: 'Mahi & Suchi — Wedding Invitation | Weddingly',
    description:
      'Join S. A. Mahi and S. N. Suchi in celebrating their wedding in Dhaka on February 19, 2027. View event schedule, gallery, and RSVP.',
    ogImage: '/src/assets/images/hero_classic_floral_1798725966545.jpg',
  },
};
