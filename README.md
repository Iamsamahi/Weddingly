# Weddingly

Reusable, bilingual digital wedding invitation platform built with React, TypeScript, Vite, Tailwind CSS, and Firebase Firestore.

Create bespoke wedding invitation websites for different couples from a single codebase — each with its own URL (`/w/:slug`), template (`classic`, `modern`, `traditional`), language toggle (English & Bengali), countdown, multi-event schedule, gallery lightbox, sharing tools, and isolated write-only RSVP storage.

## Technology Stack

- **Framework**: React 19 + Vite 8 + React Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 (`Cormorant Garamond`, `DM Sans`, `Noto Serif Bengali`, `Hind Siliguri`)
- **Icons**: Lucide React
- **RSVP & Inquiry Persistence**: Firebase Firestore (write-only public rules isolated per wedding slug)

> **Runtime Note**: This applet runs in the Vite React SPA environment. The codebase keeps the exact modular folder separation (`src/types`, `src/data/weddings`, `src/components/invitation`, `src/components/templates`, `src/components/shared`, `src/lib`, `src/pages`) so individual wedding configurations remain portable and decoupled from UI templates.

## Routes

| Path | Description |
| --- | --- |
| `/` | Weddingly landing page showcasing the service and all three live templates |
| `/demo` | Mahi & Suchi primary reference demonstration (`classic` template) |
| `/w/mahi-suchi` | Mahi & Suchi — Classic (ivory, champagne, antique gold & floral) |
| `/w/rahim-sara` | Rahim & Sara — Modern (minimal limestone & contemporary typography) |
| `/w/hasan-nusrat` | Hasan & Nusrat — Traditional (Bengali crimson, gold alpona motifs, Bengali-first) |
| `/about` | Platform overview and principles |
| `/contact` | Firestore-backed inquiry form |
| `*` / unknown slug | Dedicated 404 not-found page |

## Project Structure

```text
src/
  assets/images/            Generated photography assets
  components/
    invitation/             Reusable Cover, Couple, Message, Countdown, Events, Gallery, RSVP, Share, Footer
    shared/                 SiteHeader, SiteFooter, SafeImage, ErrorBoundary, FloralOrnament
    templates/              ClassicTemplate, ModernTemplate, TraditionalTemplate, InvitationRenderer
  data/weddings/            One isolated TypeScript configuration file per wedding + registry
  lib/                      firebase.ts, rsvpService.ts, validation.ts, i18n.ts, seo.ts
  pages/                    LandingPage, WeddingPage, AboutPage, ContactPage, NotFoundPage
  types/wedding.ts          Central TypeScript schema interfaces
firebase-blueprint.json     Firestore data schema blueprint
firestore.rules             Hardened write-only security rules enforcing per-wedding isolation
security_spec.md            Data invariants and adversarial test cases
```

## How to Add a New Wedding

1. Add any couple or venue photographs under `src/assets/images/` (or `public/images/`).
2. Create a new file under `src/data/weddings/<couple-slug>.ts` exporting a `WeddingConfig` object.
   - Use a unique lowercase hyphenated `slug` (e.g., `amina-tariq`).
   - Pick a template: `'classic' | 'modern' | 'traditional'`.
   - Set `defaultLanguage` (`'en'` or `'bn'`) and localized copy for every section.
   - Toggle optional sections via `features`.
   - Configure RSVP rules (`enabled`, `allowGuestCount`, `maxGuestsPerSubmission`, `allowPhone`, `allowMessage`).
3. Import and register the config inside `RAW_WEDDINGS` in `src/data/weddings/index.ts`.
4. The registry validates the schema and slug uniqueness at startup; the invitation is immediately available at `/w/<couple-slug>`.

## How to Change Templates

Update the `template` property in the couple's configuration file:

```ts
template: 'classic' // 'classic' | 'modern' | 'traditional'
```

You can also override accent, secondary, canvas, surface, or ink colors via the optional `theme` object without touching any template component.

## RSVP Storage & Privacy

- RSVPs are stored in Firestore under `/weddings/{weddingSlug}/rsvps/{rsvpId}`.
- Contact inquiries are stored under `/inquiries/{inquiryId}`.
- Security rules enforce:
  - Strict field allowlists (`hasAll` + `hasOnly`), type checks, enum checks, and character/guest limits.
  - `weddingSlug` in the payload must match the path parameter verbatim.
  - Server timestamp enforcement (`createdAt == request.time`).
  - Deterministic document fingerprint IDs to prevent duplicate submissions with the same name & phone.
  - Zero public `get`, `list`, `update`, or `delete` access so one wedding's guests can never inspect another wedding's records.
- Returning guests see their own confirmation receipt cached locally under their wedding slug.

## Running Locally

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Known Limitations & Future Improvements

- Because there is no admin login in this release, viewing collected RSVP lists happens inside the Firebase Console under each wedding's `rsvps` subcollection.
- Personalized guest greeting links (e.g., `?to=Uncle+Rahim`) and optional CSV/Google Sheets export can be added in a future release without changing the core wedding config schema.
