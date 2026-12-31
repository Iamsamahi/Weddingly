import type { WeddingConfig } from '../../types/wedding';

export const rahimSaraWedding: WeddingConfig = {
  slug: 'rahim-sara',
  template: 'modern',
  defaultLanguage: 'en',
  weddingDateISO: '2027-04-09T17:00:00+06:00',
  displayDate: {
    en: 'Friday, April 9, 2027',
    bn: 'শুক্রবার, ৯ এপ্রিল ২০২৭',
  },
  locationLabel: {
    en: 'Gulshan, Dhaka',
    bn: 'গুলশান, ঢাকা',
  },
  coverKicker: {
    en: 'A Celebration of Marriage',
    bn: 'শুভ বিবাহের সাদর আমন্ত্রণ',
  },
  headline: {
    en: 'Please join us for an intimate evening wedding celebration for',
    bn: 'একান্ত সান্ধ্য বিবাহ অনুষ্ঠানে আপনাদের সাদর আমন্ত্রণ',
  },
  coverImage: '/src/assets/images/couple_rahim_sara_1798725968465.jpg',
  coverCta: {
    en: 'Enter Invitation',
    bn: 'আমন্ত্রণপত্র দেখুন',
  },
  couple: {
    partnerOne: {
      fullName: {
        en: 'T. Rahim',
        bn: 'টি. রহিম',
      },
      shortName: {
        en: 'Rahim',
        bn: 'রহিম',
      },
      parentsLine: {
        en: 'Son of Mr. & Mrs. Karim',
        bn: 'পিতা-মাতা: জনাব ও জনাবা করিম',
      },
      bio: {
        en: 'Architect and coffee enthusiast who believes good spaces and good conversations should always leave room for light.',
        bn: 'স্থপতি ও কফিপ্রেমী, যাঁর মতে সুন্দর স্থাপনা আর প্রাণবন্ত আড্ডায় সবসময় আলোর জায়গা থাকা উচিত।',
      },
    },
    partnerTwo: {
      fullName: {
        en: 'N. Sara',
        bn: 'এন. সারা',
      },
      shortName: {
        en: 'Sara',
        bn: 'সারা',
      },
      parentsLine: {
        en: 'Daughter of Dr. & Mrs. Ahmed',
        bn: 'পিতা-মাতা: ড. ও জনাবা আহমেদ',
      },
      bio: {
        en: 'Editorial illustrator passionate about clean typography, quiet courtyards, and Sunday walks around Dhanmondi Lake.',
        bn: 'চিত্রশিল্পী, যাঁর পছন্দ পরিমিত নকশা, শান্ত আঙিনা আর ছুটির বিকেলের নির্জন হাঁটাহাঁটি।',
      },
    },
    couplePhoto: '/src/assets/images/couple_rahim_sara_1798725968465.jpg',
    order: 'partnerOneFirst',
    unionNote: {
      en: 'Simple vows, close company, and an evening to remember.',
      bn: 'সহজ অঙ্গীকার, প্রিয়জনদের সান্নিধ্য আর মনে রাখার মতো একটি সন্ধ্যা।',
    },
  },
  invitationMessage: {
    greeting: {
      en: 'With gratitude',
      bn: 'কৃতজ্ঞতা ও ভালোবাসায়',
    },
    salutation: {
      en: 'Dear Friends & Family,',
      bn: 'প্রিয় সুহৃদ ও পরিবারবর্গ,',
    },
    body: [
      {
        en: 'We are gathering our closest people for a quiet courtyard ceremony followed by dinner under the stars in Gulshan.',
        bn: 'গুলশানের একটি শান্ত প্রাঙ্গণে আমাদের কাছের মানুষদের নিয়ে একান্ত বিবাহ অনুষ্ঠান ও নৈশভোজের আয়োজন করছি।',
      },
      {
        en: 'No strict formalities — just warm conversations, thoughtful food, and the joy of starting life together with your blessings.',
        bn: 'আড়ম্বরহীন আন্তরিকতা, সুস্বাদু আহার আর আপনাদের দোয়ায় নতুন জীবনের সূচনা করাই আমাদের মূল চাওয়া।',
      },
    ],
    closing: {
      en: 'Warmly,',
      bn: 'ভালোবাসাসহ,',
    },
    hostsLine: {
      en: 'Rahim & Sara',
      bn: 'রহিম ও সারা',
    },
  },
  events: [
    {
      id: 'nikah-modern',
      title: {
        en: 'Nikah Ceremony',
        bn: 'আকদ অনুষ্ঠান',
      },
      dateISO: '2027-04-09T17:00:00+06:00',
      displayDate: {
        en: 'Friday, April 9, 2027',
        bn: 'শুক্রবার, ৯ এপ্রিল ২০২৭',
      },
      time: {
        en: '5:00 PM – 6:30 PM',
        bn: 'বিকেল ৫:০০ – সন্ধ্যা ৬:৩০',
      },
      venue: {
        en: 'The Westin Dhaka — Garden Terrace',
        bn: 'দ্য ওয়েস্টিন ঢাকা — গার্ডেন টেরেস',
      },
      address: {
        en: 'Main Gulshan Avenue, Plot-01, Road 45, Gulshan 2, Dhaka 1212',
        bn: 'গুলশান অ্যাভিনিউ, প্লট-০১, রোড ৪৫, গুলশান ২, ঢাকা ১২১২',
      },
      dressCode: {
        en: 'Neutral tones, pearl, stone, or olive',
        bn: 'সাদা, ছাই বা জলপাই রঙের মার্জিত পোশাক',
      },
      mapsUrl: 'https://maps.google.com/?q=The+Westin+Dhaka+Gulshan',
    },
    {
      id: 'dinner-modern',
      title: {
        en: 'Courtyard Dinner',
        bn: 'সান্ধ্য নৈশভোজ',
      },
      dateISO: '2027-04-09T19:00:00+06:00',
      displayDate: {
        en: 'Friday, April 9, 2027',
        bn: 'শুক্রবার, ৯ এপ্রিল ২০২৭',
      },
      time: {
        en: '7:00 PM – 10:30 PM',
        bn: 'সন্ধ্যা ৭:০০ – রাত ১০:৩০',
      },
      venue: {
        en: 'The Westin Dhaka — Courtyard Pavilion',
        bn: 'দ্য ওয়েস্টিন ঢাকা — কোর্টইয়ার্ড প্যাভিলিয়ন',
      },
      address: {
        en: 'Main Gulshan Avenue, Plot-01, Road 45, Gulshan 2, Dhaka 1212',
        bn: 'গুলশান অ্যাভিনিউ, প্লট-০১, রোড ৪৫, গুলশান ২, ঢাকা ১২১২',
      },
      mapsUrl: 'https://maps.google.com/?q=The+Westin+Dhaka+Gulshan',
    },
  ],
  gallery: [
    {
      id: 'rs1',
      src: '/src/assets/images/couple_rahim_sara_1798725968465.jpg',
      alt: {
        en: 'Rahim and Sara standing in a sunlit limestone courtyard',
        bn: 'আলো-ছায়াঘেরা পাথরের প্রাঙ্গণে রহিম ও সারা',
      },
      caption: {
        en: 'Limestone light & quiet poise',
        bn: 'শান্ত বিকেলের স্থাপত্য ও স্নিগ্ধতা',
      },
      aspect: 'portrait',
    },
    {
      id: 'rs2',
      src: '/src/assets/images/gallery_ceremony_venue_1798725969075.jpg',
      alt: {
        en: 'Candlelit evening courtyard reception with draped linen',
        bn: 'সন্ধ্যার আলোকসজ্জা ও মোমের আলোয় সাজানো নৈশভোজের আঙিনা',
      },
      caption: {
        en: 'Dinner beneath the twilight canopy',
        bn: 'গোধূলি আকাশের নিচে নৈশভোজ',
      },
      aspect: 'landscape',
    },
    {
      id: 'rs3',
      src: '/src/assets/images/hero_classic_floral_1798725966545.jpg',
      alt: {
        en: 'Minimalist white rose and olive branch arrangement on ivory linen',
        bn: 'সাদা গোলাপ ও জলপাই পাতার পরিমিত ফুলের সাজ',
      },
      caption: {
        en: 'White roses, olive stems, and linen',
        bn: 'সাদা গোলাপ ও লিনেনের সরল সৌন্দর্য',
      },
      aspect: 'landscape',
    },
  ],
  venueHighlight: {
    name: {
      en: 'The Westin Dhaka',
      bn: 'দ্য ওয়েস্টিন ঢাকা',
    },
    city: {
      en: 'Gulshan 2, Dhaka',
      bn: 'গুলশান ২, ঢাকা',
    },
    address: {
      en: 'Main Gulshan Avenue, Plot-01, Road 45, Dhaka 1212',
      bn: 'গুলশান অ্যাভিনিউ, প্লট-০১, রোড ৪৫, ঢাকা ১২১২',
    },
    mapsUrl: 'https://maps.google.com/?q=The+Westin+Dhaka+Gulshan',
  },
  footerMessage: {
    en: 'We cannot wait to share an evening of warmth and laughter with you.',
    bn: 'আপনাদের সাথে একটি উষ্ণ ও আনন্দঘন সন্ধ্যা কাটানোর অপেক্ষায় রইলাম।',
  },
  theme: {
    accentHex: '#2C3E35',
    secondaryHex: '#6F7B74',
    canvasHex: '#F7F7F5',
    surfaceHex: '#EFEFEC',
    inkHex: '#181A18',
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
      en: 'March 25, 2027',
      bn: '২৫ মার্চ ২০২৭',
    },
    allowGuestCount: true,
    maxGuestsPerSubmission: 4,
    allowPhone: false,
    allowMessage: true,
    note: {
      en: 'Please let us know if you can join us for dinner so we may reserve your seats.',
      bn: 'নৈশভোজের আসন সংরক্ষণের জন্য অনুগ্রহ করে আপনার উপস্থিতি জানিয়ে দিন।',
    },
  },
  seo: {
    title: 'Rahim & Sara — Wedding Invitation | Weddingly',
    description:
      'You are invited to celebrate the wedding of T. Rahim and N. Sara at The Westin Dhaka on April 9, 2027.',
    ogImage: '/src/assets/images/couple_rahim_sara_1798725968465.jpg',
  },
};
