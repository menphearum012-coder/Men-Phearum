# Security Specification for CineStream Premium

## 1. Data Invariants
- A `User` document can only be created by the user themselves.
- A `Profile` belongs to a `User` and cannot exist without a parent `User`.
- `WatchHistory` belongs to a specific `Profile` under a `User`.
- `Movie` data is global and read-only for authenticated users.
- `Category` data is global and read-only for authenticated users.
- Subscriptions are handled by the system (Admin only for writes).

## 2. The "Dirty Dozen" Payloads (Denial Tests)
1. **Identity Spoofing**: Attempt to create a `User` document with a different UID than current auth.
2. **Profile Hijacking**: Attempt to write to a profile that belongs to another user.
3. **Ghost WatchHistory**: Attempt to add watch history for a movie ID that doesn't exist.
4. **Subscription Escalation**: Attempt to update `subscriptionTier` field from `free` to `premium` as a user.
5. **Collection Scraping**: Attempt a blanket `list` on movies without authentication.
6. **ID Poisoning**: Inject 2KB junk string as a profile ID.
7. **Cross-User Leak**: Attempt to `get` another user's profile.
8. **Shadow Field Injection**: Create a Movie with a hidden `isVerified: true` field.
9. **Timestamp Manipulation**: Set `createdAt` to a future date instead of `request.time`.
10. **Immutable Field Change**: Try to update `userId` on a profile after creation.
11. **Type Poisoning**: Send an integer for `thumbnailUrl` (expected string).
12. **Orphaned Writes**: Write watch history for a profile ID that doesn't exist under the user.

## 3. Test Runner Concept
The `firestore.rules.test.ts` will verify that `PERMISSION_DENIED` is returned for all above payloads.
