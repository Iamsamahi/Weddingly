# Weddingly Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Cross-Wedding Isolation**: Every RSVP lives under `/weddings/{weddingSlug}/rsvps/{rsvpId}` and `data.weddingSlug` must match the `{weddingSlug}` path segment verbatim.
2. **PII Protection (Zero Public Read)**: Guest names, phone numbers, messages, and contact emails are private. Because this release has no customer login or admin dashboard, public clients are strictly forbidden from `get`, `list`, `update`, or `delete` on both `/weddings/{weddingSlug}/rsvps/{rsvpId}` and `/inquiries/{inquiryId}`.
3. **Immutable Submissions**: Once created, RSVP and inquiry documents cannot be overwritten or deleted from the client, preventing tampering or accidental overwrites.
4. **Duplicate Mitigation**: Client generates a deterministic `rsvpId` derived from the normalized guest name + attendance slot (stored safely as an alphanumeric slug hash), so repeated submissions under the same fingerprint are rejected by Firestore `create` rules (existing document cannot be updated).
5. **Server Timestamp Enforcement**: `createdAt` must equal `request.time`; client-forged timestamps are rejected.
6. **Strict Schema Allowlist**: `hasAll` + `hasOnly` enforce exact keys, types, enums, and size bounds on every field.

## 2. Dirty Dozen Malicious Payloads (Expected: PERMISSION_DENIED)

1. Shadow field injection on RSVP (`isAdmin: true`)
2. Cross-wedding mismatch (`path: /weddings/mahi-suchi/rsvps/abc`, `weddingSlug: "rahim-sara"`)
3. Oversized `guestName` (150 characters > 100 max)
4. Oversized `message` (1000 characters > 600 max)
5. Invalid `attendance` enum (`"maybe_later"`)
6. Attending with `guestCount: 0` or `guestCount: 50`
7. Declining with `guestCount: 3`
8. Client-forged `createdAt` timestamp (`new Date("2020-01-01")`)
9. Invalid document ID poisoning (`"../../admin"` or 200-char ID)
10. Unauthorized public `list` / `get` query on `/weddings/mahi-suchi/rsvps`
11. Unauthorized `update` attempting to alter another guest's RSVP
12. Contact inquiry missing required `email` or with malformed `templateInterest`
