# DALAPAN OS Build 01 — Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny**: No collection or subcollection is readable or writable by unauthenticated, anonymous, or non-Owner users.
2. **Verified Identity Only**: Every access gate requires `request.auth != null && request.auth.token.email_verified == true` and explicitly matches the authorized Owner identity (`abd.rohman86@gmail.com`).
3. **Zero Privilege Escalation on `/users/{userId}`**: A user record can only set `role == 'OWNER'` if authorized by the verified Owner email, and `createdAt` / `ownerUid` / `uid` remain immutable after creation.
4. **Master Company Ownership (`/company/{companyId}`)**: Only the verified Owner can initialize or update `CV Dalapan Persada` company profile fields, with bounded array (`businessAreas.size() <= 5`) and strict `hasOnly()` key enforcement.
5. **Immutable Audit Trail (`/audit_logs/{logId}`)**: Audit logs are strictly append-only (`allow update: if false; allow delete: if false;`), must set `actorId == request.auth.uid`, `status == 'RECORDED'`, and use `request.time` for `createdAt` and `updatedAt`.
6. **Build 01 Scope Lock (18 Future Collections)**: Collections for Build 02+ (`customers`, `leads`, `suppliers`, `projects`, `project_tasks`, `project_budgets`, `boq_items`, `materials`, `purchase_requests`, `purchase_orders`, `inventory`, `site_reports`, `inspections`, `invoices`, `transactions`, `documents`, `approvals`, `ai_tasks`) allow verified Owner scoped `list`/`get` (`resource.data.ownerUid == request.auth.uid`) for real zero-value Command Center aggregation, and deny all client writes (`allow create, update, delete: if false;`).

## 2. "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated read/write** to `/company/cv_dalapan_persada` -> `PERMISSION_DENIED`
2. **Non-owner verified Google user** attempting `get` or `list` on `/users` -> `PERMISSION_DENIED`
3. **Unverified email spoof** (`email == 'abd.rohman86@gmail.com'`, `email_verified: false`) -> `PERMISSION_DENIED`
4. **Anonymous sign-in** (`firebase.sign_in_provider == 'anonymous'`) attempting access -> `PERMISSION_DENIED`
5. **Shadow field injection** on `/company/cv_dalapan_persada` (`{ ..., isSuperAdmin: true }`) -> `PERMISSION_DENIED`
6. **Oversized ID poisoning** (`/company/<150-char-invalid-id>`) -> `PERMISSION_DENIED`
7. **Client timestamp forgery** on `/audit_logs/log_1` (`createdAt: '2020-01-01T00:00:00Z'` instead of `request.time`) -> `PERMISSION_DENIED`
8. **Audit log tampering** (`updateDoc` or `deleteDoc` on `/audit_logs/{id}`) -> `PERMISSION_DENIED`
9. **Identity spoofing in audit log** (`actorId: 'other_uid'`) -> `PERMISSION_DENIED`
10. **Unbounded array abuse** in `/company` (`businessAreas` with 15 strings) -> `PERMISSION_DENIED`
11. **Wildcard list scraping** without `where('ownerUid', '==', uid)` on `/projects` -> `PERMISSION_DENIED`
12. **Premature write to Build 02+ collection** (`create` on `/projects/proj_1`) -> `PERMISSION_DENIED`
