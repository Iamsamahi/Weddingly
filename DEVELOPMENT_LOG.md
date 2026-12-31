# Weddingly Development Log

## Completed

1. **Architecture & Configuration System**
   - Defined `WeddingConfig`, `WeddingEvent`, `GalleryPhoto`, `RsvpSettings`, `WeddingFeatures`, and localized copy types in `src/types/wedding.ts`.
   - Built runtime validator (`src/lib/validation.ts`) and duplicate-slug-safe registry (`src/data/weddings/index.ts`).
   - Added bilingual UI dictionary and Bengali numeral formatting helper (`src/lib/i18n.ts`).
   - Added dynamic per-route and per-wedding SEO metadata updater (`src/lib/seo.ts`).

2. **Photography Assets**
   - Generated six cohesive editorial wedding photography assets (Classic ivory floral backdrop, Mahi & Suchi portrait, Rahim & Sara portrait, evening courtyard venue, Bengali keepsake details, and Traditional crimson/marigold cover).

3. **Three Independent Wedding Configurations**
   - `mahi-suchi` (`/demo` and `/w/mahi-suchi`) — **Classic** template (Dhaka).
   - `rahim-sara` (`/w/rahim-sara`) — **Modern** template (Gulshan, Dhaka).
   - `hasan-nusrat` (`/w/hasan-nusrat`) — **Traditional** template (Chattogram, Bengali-first default).

4. **Reusable Invitation Sections & Template System**
   - Cover curtain opening interaction, sticky section top bar, bilingual toggle, Couple section, live Countdown with past-date handling & Bengali numerals, Invitation Message, Event Schedule with safe Google Maps links, responsive Gallery with accessible keyboard Lightbox, Share link copy + Web Share API, and personalized Footer.
   - All three templates (`ClassicTemplate`, `ModernTemplate`, `TraditionalTemplate`) consume the identical `WeddingConfig` schema via `InvitationRenderer`.

5. **Firestore RSVP & Inquiry Persistence**
   - Provisioned Firebase Firestore and deployed hardened write-only security rules (`firestore.rules`), linted cleanly with `@firebase/eslint-plugin-security-rules`.
   - Documented blueprint schema (`firebase-blueprint.json`) and security invariants (`security_spec.md`).
   - Enforced strict per-wedding slug isolation, field validation, server timestamps, and zero public reads on guest records.

6. **Platform Pages**
   - Built `/`, `/demo`, `/w/:slug`, `/about`, `/contact`, and `NotFoundPage` (404).

## Architectural Decisions

- **Vite React SPA Runtime**: Preserved the existing AI Studio Vite + React + TypeScript + Tailwind v4 runtime so builds, previews, and asset bundling work cleanly out of the box without introducing an unnecessary Express backend.
- **Firebase Firestore for RSVP Persistence**: Used provisioned Firestore with write-only public rules so RSVP submissions persist reliably across devices with strict cross-wedding isolation and zero exposed credentials or manual external setup.
- **Bengali Typography**: Loaded `Noto Serif Bengali` and `Hind Siliguri` alongside `Cormorant Garamond` and `DM Sans` so both languages share refined editorial weight.

## Pending / Future Enhancements

- Optional Google Sheets sync or authenticated couple dashboard for viewing RSVPs outside Firebase Console.
- Personalized guest greeting query parameter (e.g., `?to=GuestName`).
- Additional seasonal floral accents and calendar `.ics` download per event.
