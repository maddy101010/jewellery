# Security Specification: AMOU Luxury Boutique

## Data Invariants
1. A **User** profile can only be created with the 'customer' role by default (admins must be promoted manually via direct DB access or specific admin tool).
2. An **Order** must belong to the authenticated user (`userId == auth.uid`).
3. **Products** can only be written (create, update, delete) by an **Admin**.
4. **Inquiries** can be created by anyone (even unauthenticated) but only read/updated by **Admins**.
5. **Orders** once marked 'delivered' or 'cancelled' cannot be updated by the customer.

## The Dirty Dozen Payloads

1. **Identity Spoofing**: Attempting to create a user profile for someone else.
2. **Privilege Escalation**: Attempting to set `role: 'admin'` during user registration.
3. **Ghost Order**: Creating an order with a different `userId` than the authenticated user.
4. **Price Poisoning**: Creating an order with a `total` that doesn't match the sum of items (Relational Sync).
5. **Shadow Field**: Adding a `discount: 100` field to an order without authorization.
6. **Status Shortcut**: Updating an order status directly to 'delivered' as a customer.
7. **Junk ID**: Using a 2MB string as a product ID to cause resource exhaustion.
8. **Inquiry Sniffing**: Attempting to list all inquiries as a non-admin.
9. **Profile Scraping**: Attempting to read another user's private profile.
10. **Order Modification**: Attempting to change the items of an order after it has been shipped.
11. **PII Leak**: Reading a user's address data without being the owner or admin.
12. **Immutable Field Attack**: Changing the `createdAt` timestamp on an existing order.

## Test Runner (TDD)
A `firestore.rules.test.ts` will be created to verify these denials.
