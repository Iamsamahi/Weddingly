import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import type { ContactInquiryInput, RsvpReceipt, RsvpSubmissionInput } from '../types/wedding';

// Synchronized verbatim with firebase-blueprint.json & firestore.rules
export const RSVP_LIMITS = {
  slugPattern: /^[a-z0-9-]+$/,
  slugMin: 2,
  slugMax: 80,
  nameMin: 2,
  nameMax: 100,
  phoneMax: 24,
  messageMax: 600,
  guestCountMin: 1,
  guestCountMax: 10,
  fingerprintPattern: /^[a-zA-Z0-9_-]+$/,
} as const;

export const INQUIRY_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMin: 5,
  emailMax: 150,
  emailPattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
  weddingDateMax: 40,
  messageMin: 10,
  messageMax: 1500,
} as const;

const RECEIPT_STORAGE_PREFIX = 'weddingly_rsvp_receipt_v1:';

function hashToAlphanumeric(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hex1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const hex2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return `${hex1}${hex2}`;
}

function buildSubmissionFingerprint(weddingSlug: string, guestName: string, phone?: string): string {
  const normalized = [
    weddingSlug.trim().toLowerCase(),
    guestName.trim().toLowerCase().replace(/\s+/g, ' '),
    (phone || '').replace(/\D+/g, ''),
  ].join('|');
  return `rsvp_${hashToAlphanumeric(normalized)}`;
}

export function getSavedRsvpReceipt(weddingSlug: string): RsvpReceipt | null {
  try {
    const raw = window.localStorage.getItem(`${RECEIPT_STORAGE_PREFIX}${weddingSlug}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as RsvpReceipt;
    if (parsed && parsed.weddingSlug === weddingSlug && parsed.guestName) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function clearSavedRsvpReceipt(weddingSlug: string): void {
  try {
    window.localStorage.removeItem(`${RECEIPT_STORAGE_PREFIX}${weddingSlug}`);
  } catch {
    // ignore storage errors
  }
}

function saveRsvpReceipt(receipt: RsvpReceipt): void {
  try {
    window.localStorage.setItem(`${RECEIPT_STORAGE_PREFIX}${receipt.weddingSlug}`, JSON.stringify(receipt));
  } catch {
    // ignore storage errors
  }
}

export function validateRsvpInput(input: RsvpSubmissionInput): string | null {
  const slug = input.weddingSlug.trim();
  if (!RSVP_LIMITS.slugPattern.test(slug) || slug.length < RSVP_LIMITS.slugMin || slug.length > RSVP_LIMITS.slugMax) {
    return 'Invalid wedding identifier.';
  }
  const name = input.guestName.trim();
  if (name.length < RSVP_LIMITS.nameMin) {
    return input.language === 'bn'
      ? 'অনুগ্রহ করে আপনার সম্পূর্ণ নাম লিখুন (কমপক্ষে ২টি অক্ষর)।'
      : 'Please enter your full name (at least 2 characters).';
  }
  if (name.length > RSVP_LIMITS.nameMax) {
    return input.language === 'bn'
      ? 'নামটি ১০০ অক্ষরের মধ্যে রাখুন।'
      : 'Please keep your name under 100 characters.';
  }
  if (input.attendance !== 'attending' && input.attendance !== 'declining') {
    return input.language === 'bn'
      ? 'অনুগ্রহ করে উপস্থিতির তথ্য নির্বাচন করুন।'
      : 'Please confirm whether you will attend.';
  }
  if (input.attendance === 'attending') {
    if (
      !Number.isInteger(input.guestCount) ||
      input.guestCount < RSVP_LIMITS.guestCountMin ||
      input.guestCount > RSVP_LIMITS.guestCountMax
    ) {
      return input.language === 'bn'
        ? 'অতিথির সংখ্যা ১ থেকে ১০-এর মধ্যে হতে হবে।'
        : 'Guest count must be between 1 and 10.';
    }
  }
  if (input.phone && input.phone.trim().length > RSVP_LIMITS.phoneMax) {
    return input.language === 'bn'
      ? 'ফোন নম্বরটি ২৪ অক্ষরের মধ্যে হতে হবে।'
      : 'Phone number must be 24 characters or fewer.';
  }
  if (input.message && input.message.trim().length > RSVP_LIMITS.messageMax) {
    return input.language === 'bn'
      ? 'শুভেচ্ছা বার্তাটি ৬০০ অক্ষরের মধ্যে রাখুন।'
      : 'Please keep your message under 600 characters.';
  }
  return null;
}

export async function submitWeddingRsvp(input: RsvpSubmissionInput): Promise<RsvpReceipt> {
  const validationError = validateRsvpInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const weddingSlug = input.weddingSlug.trim();
  const guestName = input.guestName.trim().slice(0, RSVP_LIMITS.nameMax);
  const phone = input.phone?.trim().slice(0, RSVP_LIMITS.phoneMax) ?? '';
  const message = input.message?.trim().slice(0, RSVP_LIMITS.messageMax) ?? '';
  const guestCount = input.attendance === 'attending' ? Math.max(1, Math.min(10, Math.trunc(input.guestCount))) : 0;
  const fingerprint = buildSubmissionFingerprint(weddingSlug, guestName, phone);

  const payload: Record<string, unknown> = {
    weddingSlug,
    guestName,
    attendance: input.attendance,
    guestCount,
    language: input.language,
    submissionFingerprint: fingerprint,
    createdAt: serverTimestamp(),
  };

  if (phone.length > 0) payload.phone = phone;
  if (message.length > 0) payload.message = message;

  const path = `weddings/${weddingSlug}/rsvps/${fingerprint}`;

  try {
    await setDoc(doc(db, 'weddings', weddingSlug, 'rsvps', fingerprint), payload);
  } catch (error) {
    const rawMsg = error instanceof Error ? error.message : String(error);
    if (rawMsg.toLowerCase().includes('permission') || rawMsg.toLowerCase().includes('insufficient')) {
      throw new Error(
        input.language === 'bn'
          ? 'এই নাম ও নম্বরে ইতোমধ্যেই একটি উত্তর জমা দেওয়া হয়েছে।'
          : 'An RSVP with these details has already been recorded for this wedding.'
      );
    }
    handleFirestoreError(error, OperationType.CREATE, path);
  }

  const receipt: RsvpReceipt = {
    id: fingerprint,
    weddingSlug,
    guestName,
    attendance: input.attendance,
    guestCount,
    submittedAtISO: new Date().toISOString(),
  };

  saveRsvpReceipt(receipt);
  return receipt;
}

export function validateInquiryInput(input: ContactInquiryInput): string | null {
  const name = input.name.trim();
  if (name.length < INQUIRY_LIMITS.nameMin || name.length > INQUIRY_LIMITS.nameMax) {
    return 'Please enter your name (2–100 characters).';
  }
  const email = input.email.trim();
  if (
    email.length < INQUIRY_LIMITS.emailMin ||
    email.length > INQUIRY_LIMITS.emailMax ||
    !INQUIRY_LIMITS.emailPattern.test(email)
  ) {
    return 'Please enter a valid email address.';
  }
  if (input.weddingDate && input.weddingDate.trim().length > INQUIRY_LIMITS.weddingDateMax) {
    return 'Wedding date must be under 40 characters.';
  }
  const message = input.message.trim();
  if (message.length < INQUIRY_LIMITS.messageMin || message.length > INQUIRY_LIMITS.messageMax) {
    return 'Please share a short note about your wedding (10–1500 characters).';
  }
  return null;
}

export async function submitContactInquiry(input: ContactInquiryInput): Promise<string> {
  const validationError = validateInquiryInput(input);
  if (validationError) {
    throw new Error(validationError);
  }

  const inquiryId = `inq_${Date.now().toString(36)}_${hashToAlphanumeric(input.email + Date.now()).slice(0, 8)}`;
  const payload: Record<string, unknown> = {
    name: input.name.trim().slice(0, INQUIRY_LIMITS.nameMax),
    email: input.email.trim().slice(0, INQUIRY_LIMITS.emailMax),
    templateInterest: input.templateInterest,
    message: input.message.trim().slice(0, INQUIRY_LIMITS.messageMax),
    createdAt: serverTimestamp(),
  };

  const dateVal = input.weddingDate?.trim();
  if (dateVal) {
    payload.weddingDate = dateVal.slice(0, INQUIRY_LIMITS.weddingDateMax);
  }

  try {
    await setDoc(doc(db, 'inquiries', inquiryId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `inquiries/${inquiryId}`);
  }

  return inquiryId;
}
