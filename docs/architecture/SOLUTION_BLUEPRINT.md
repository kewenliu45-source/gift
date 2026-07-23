# Surprise Gift Solution Architecture Blueprint v1.0

Status: waiting_for_user_approval  
Date: 2026-07-21  
Prepared by: Solution Architect Expert  

## 1. Baseline And Readiness

### Input Readiness

Readiness: Partially Ready

The product baseline is approved in conversation:

- PRD approval: user confirmed "确认 UI，进入最终 PRD" and requested architecture using `solution-architect-expert`.
- UI approval: user confirmed the 8 generated UI mockups as direction.
- Source UI evidence: 8 mockup images saved under `work/mockups/`.
- Contact asset: WeChat QR saved under `work/assets/wechat-qr.png`.

The workstream is not blocked because the PRD, page inventory, admin scope, business rules, and UI direction are internally consistent. It is partially ready because formal design-system artifacts such as `UI_DESIGN_SPEC.md`, `TYPOGRAPHY_SPEC.md`, `DESIGN_TOKENS.md`, `RESPONSIVE_SPEC.md`, and `COMPONENT_STATES.md` do not yet exist as separate approved files.

### Source Artifacts

| Artifact | Path | SHA-256 |
|---|---|---|
| PC Homepage | `work/mockups/01-pc-homepage.png` | `D5F79C93A48AF84CD6DF23930892D114DE922E4FDF710901F41B048C8428C678` |
| PC Things I Can Buy | `work/mockups/02-pc-things-i-can-buy.png` | `6A52C2CD09C51D6B50146D7A8B5551BB824EF4F44A38B8E1858995266447D83D` |
| PC Contact | `work/mockups/03-pc-contact.png` | `103B0E2BA3EDAD366D3415CFD816CDFC46D559D4EB4845D446099ECE94D7D6E4` |
| Admin Login | `work/mockups/04-admin-login.png` | `E150FDC59709909006CA45E403692A4F2AFBC8EE78068D11D8361BCF3919E39D` |
| Admin Manager | `work/mockups/05-admin-manager.png` | `0FE582346151ADBAB2A6414C90CF2207C2EF3572D4C22D9732120943702E6846` |
| Mobile Homepage | `work/mockups/06-mobile-homepage.png` | `035C9D428B064CC74036A343C08D4BE5E9D5DC1C960C4C30556498EF3E3DDA6A` |
| Mobile Things I Can Buy | `work/mockups/07-mobile-things-i-can-buy.png` | `C060A129C8C8D24AB50887E26CDA830BD8F6AABC9A65F584687998FDD35B0C6E` |
| Mobile Contact | `work/mockups/08-mobile-contact.png` | `AFF23F9881180E575D8F9D4D5F021A5D2C66E186FE2556F109D25DAED4E4D312` |
| WeChat QR | `work/assets/wechat-qr.png` | `D2AE293E07D6166DA8BA51B2559D79B49EDD0D24156B7A546F0E421D545F9E7F` |

### Open Obligations

- `OBL-UI-001`: Convert approved mockups into formal UI design tokens before pixel implementation.
- `OBL-UI-002`: Correct generated mockup copy errors before implementation, especially mobile category text and PayPal copy.
- `OBL-PROD-001`: Remove email-related CTAs from mobile Contact UI because email was explicitly excluded.
- `OBL-SEC-001`: Confirm the final admin authentication provider before production launch.
- `OBL-OPS-001`: Confirm image storage provider for deployed hosting environment.

## 2. Project Classification And MVP

Project type: content website with lightweight owner-only CMS/admin.  
Maturity target: MVP with production foundations.

This is not an ecommerce platform, marketplace, payment platform, remittance service, or ordering system. The admin exists only to update public display images and category content.

### MVP Must Build Now

- Public English website: Home, Things I Can Buy, Contact.
- Owner-only admin login at `/admin`.
- Admin management for homepage images and product categories.
- Image upload, replace, delete, reorder, active/inactive.
- Category title, description, image, order, active/inactive.
- SEO metadata for Google.
- WeChat QR hover on desktop and accessible contact flow on mobile.

### Defer

- Multi-admin roles.
- Full CMS for FAQ, PayPal copy, WeChat ID, or policy text.
- Orders, quotes, customers, logistics, payment integrations, analytics dashboards.
- Internationalization.
- Visual regression automation beyond MVP smoke coverage.

### Non-Goals

- Cart, checkout, customer account, order tracking, payment API.
- Xianyu support.
- Standalone money transfer, currency exchange, remittance, or cash transfer workflows.

## 3. System Boundary

### In System

- Public marketing pages.
- Admin authentication.
- Admin CRUD for homepage images.
- Admin CRUD for product categories.
- Public read API or server-side data loader for active content.
- Media upload pipeline.
- SEO metadata and sitemap.

### Out Of System

- WeChat conversations and all customer communication.
- PayPal payments and payment records.
- Product purchase, inventory checking, seller risk checking, shipping updates.
- Any customer data storage beyond the admin account and CMS content.

### Trust Boundaries

- Public visitors are untrusted.
- Admin is trusted only after authentication.
- Uploaded files are untrusted until validated.
- PayPal and WeChat are external systems; the website must not imply it processes payments or messages.

```mermaid
flowchart LR
  Visitor["Visitor"] --> PublicSite["Public Website"]
  PublicSite --> PublicData["Active CMS Content"]
  Visitor --> WeChat["WeChat External"]
  Admin["Owner Admin"] --> AdminUI["/admin"]
  AdminUI --> Auth["Auth Boundary"]
  Auth --> AdminAPI["Admin API"]
  AdminAPI --> CMSDB["CMS Database"]
  AdminAPI --> MediaStore["Media Storage"]
  CMSDB --> PublicData
  MediaStore --> PublicSite
  Visitor -. pays externally .-> PayPal["PayPal External"]
```

## 4. Architecture Decisions

### ADR-001 Application Pattern

Architecture ID: `ARCH-ADR-001`  
Decision: Use a modular monolith web application.  
Chosen option: Next.js-style full-stack application with public pages, admin pages, server-side data access, and API handlers in one deployable unit.  
Alternatives: Static site only; headless CMS plus static frontend; separated frontend and backend services.  
Reason: The project needs a lightweight admin and uploads, but does not justify service decomposition.  
Trade-offs: Simpler deployment and development; less independent scaling.  
Reversibility: High. Admin API and media contracts can later move to a separate backend.  
Future impact: Good path to add managed CMS or external storage later.

### ADR-002 Data Persistence

Architecture ID: `ARCH-ADR-002`  
Decision: Use a relational database for CMS metadata.  
Chosen option: PostgreSQL or hosted equivalent for production; SQLite acceptable for local development.  
Alternatives: JSON files; document database; full headless CMS.  
Reason: Sorting, status, uploads, and admin mutations need durable structured state.  
Trade-offs: Requires migrations and backups.  
Reversibility: Medium. Keep repository contracts abstracted from UI components.  
Future impact: Supports later FAQ, policies, or additional editable pages.

### ADR-003 Media Storage

Architecture ID: `ARCH-ADR-003`  
Decision: Store uploaded image files in object storage, not inside the application repository.  
Chosen option: S3-compatible object storage or hosting-provider object storage.  
Alternatives: Database BLOBs; local filesystem; third-party image CDN/CMS.  
Reason: User-uploaded images must persist independently from deployments.  
Trade-offs: Requires signed upload URLs or server-side upload endpoint.  
Reversibility: Medium. Use a `MediaAsset` abstraction and stable public URL contract.  
Future impact: Enables image optimization, CDN, and responsive variants.

### ADR-004 Authentication

Architecture ID: `ARCH-ADR-004`  
Decision: Owner-only authentication with server-side session protection.  
Chosen option: Email/password or managed auth with one admin user.  
Alternatives: No auth; magic link; OAuth; multi-role RBAC.  
Reason: Admin can mutate public site content and upload files.  
Trade-offs: Email/password requires password hashing and session hardening; managed auth adds provider dependency.  
Reversibility: High if admin identity is isolated behind auth middleware.  
Future impact: Can add MFA later without changing CMS domain model.

### ADR-005 Payment Handling

Architecture ID: `ARCH-ADR-005`  
Decision: No payment integration in the website.  
Chosen option: Static PayPal explanatory copy only.  
Alternatives: PayPal Checkout API; quote/payment records; invoice generation.  
Reason: PRD explicitly excludes site payments and order systems.  
Trade-offs: No payment automation; avoids compliance and product confusion.  
Reversibility: Low-to-medium; adding payments later requires Product and Solution review.  
Future impact: Any future payment workflow must re-enter product discovery.

### ADR-006 Admin Scope

Architecture ID: `ARCH-ADR-006`  
Decision: Admin is a narrow content manager, not an operations dashboard.  
Chosen option: Manage homepage images and product categories only.  
Alternatives: Generic CMS; ecommerce admin; customer/order dashboard.  
Reason: Preserves product positioning as WeChat-led private conversion.  
Trade-offs: Some text changes require developer or config change.  
Reversibility: High. New content models can be added additively.

## 5. Component Architecture

### Modules

| Module | Architecture ID | Owner | Responsibility | Dependencies |
|---|---|---|---|---|
| Public Pages | `ARCH-FE-001` | Frontend | Render Home, Things I Can Buy, Contact | UI system, Public CMS data |
| UI System | `ARCH-UI-001` | Frontend | Tokens, layout, buttons, cards, QR popover, responsive primitives | None |
| Admin UI | `ARCH-ADM-001` | Frontend | Login and content manager screens | Auth, Admin API |
| CMS Domain | `ARCH-CMS-001` | Backend | Category and homepage image rules | Database, media service |
| Media Service | `ARCH-MEDIA-001` | Backend | Upload validation, storage, image metadata | Object storage |
| Auth Module | `ARCH-AUTH-001` | Backend | Admin sessions and route protection | Database or auth provider |
| SEO Module | `ARCH-SEO-001` | Frontend/Backend | Metadata, sitemap, robots, schema where useful | Public CMS data |

### Dependency Direction

- Public UI may read active CMS content only through public data loaders.
- Admin UI may mutate CMS content only through authenticated admin API.
- UI components must not directly import database or storage clients.
- CMS domain may call media service by public interface only.
- Auth middleware protects all `/admin` routes and admin mutations.

## 6. Data Architecture

### Entities

```mermaid
erDiagram
  ADMIN_USER ||--o{ ADMIN_SESSION : owns
  MEDIA_ASSET ||--o{ HOMEPAGE_IMAGE : used_by
  MEDIA_ASSET ||--o{ PRODUCT_CATEGORY : used_by

  ADMIN_USER {
    uuid id PK
    string email
    string password_hash
    datetime created_at
    datetime updated_at
  }

  ADMIN_SESSION {
    uuid id PK
    uuid admin_user_id FK
    datetime expires_at
    datetime created_at
  }

  MEDIA_ASSET {
    uuid id PK
    string storage_key
    string public_url
    string alt_text
    string mime_type
    int width
    int height
    int size_bytes
    datetime created_at
  }

  HOMEPAGE_IMAGE {
    uuid id PK
    uuid media_asset_id FK
    string title
    string alt_text
    int sort_order
    boolean is_active
    datetime created_at
    datetime updated_at
  }

  PRODUCT_CATEGORY {
    uuid id PK
    uuid media_asset_id FK
    string title
    string description
    string cta_label
    int sort_order
    boolean is_active
    datetime created_at
    datetime updated_at
  }
```

### Constraints

- `PRODUCT_CATEGORY.title` required, max 80 characters.
- `PRODUCT_CATEGORY.description` required, max 240 characters.
- `sort_order` integer, unique per content type where practical.
- `is_active=false` hides content from public pages.
- Images must be `image/jpeg`, `image/png`, or `image/webp`.
- MVP upload size limit: 5 MB per file.
- Store width, height, and size for layout validation and future optimization.

### Migration Strategy

Use additive migrations. Avoid destructive column removal without expand-and-contract:

1. Add new nullable column or table.
2. Backfill data.
3. Update application reads/writes.
4. Validate.
5. Remove old field only in a later migration after approval.

## 7. API And Contract Blueprint

API style: server-side route handlers or REST-like JSON endpoints.

### Public Read Contracts

`ARCH-API-001 GET /api/public/homepage`

Returns active homepage images and active product category previews.

```json
{
  "homepageImages": [
    {
      "id": "uuid",
      "title": "Hero Banner 1",
      "imageUrl": "https://...",
      "altText": "Gift display with plush toy and bag",
      "sortOrder": 1
    }
  ],
  "categories": [
    {
      "id": "uuid",
      "title": "Beauty & Skincare",
      "description": "Skincare, makeup, perfume, tools & beauty sets.",
      "imageUrl": "https://...",
      "sortOrder": 2
    }
  ]
}
```

`ARCH-API-002 GET /api/public/categories`

Returns active categories sorted by `sortOrder`.

### Admin Mutation Contracts

All admin endpoints require authenticated admin session.

- `ARCH-API-101 POST /api/admin/media`: upload image.
- `ARCH-API-102 DELETE /api/admin/media/:id`: delete only when not used, or perform safe detach flow.
- `ARCH-API-201 GET /api/admin/homepage-images`: list all homepage images.
- `ARCH-API-202 POST /api/admin/homepage-images`: create.
- `ARCH-API-203 PATCH /api/admin/homepage-images/:id`: update title, alt, status, image.
- `ARCH-API-204 POST /api/admin/homepage-images/reorder`: reorder.
- `ARCH-API-301 GET /api/admin/categories`: list all categories.
- `ARCH-API-302 POST /api/admin/categories`: create.
- `ARCH-API-303 PATCH /api/admin/categories/:id`: update title, description, status, image.
- `ARCH-API-304 DELETE /api/admin/categories/:id`: delete.
- `ARCH-API-305 POST /api/admin/categories/reorder`: reorder.

### Error Contract

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Title is required.",
    "fields": {
      "title": "Title is required."
    }
  }
}
```

Required codes:

- `UNAUTHORIZED`
- `FORBIDDEN`
- `VALIDATION_ERROR`
- `NOT_FOUND`
- `UPLOAD_TOO_LARGE`
- `UNSUPPORTED_FILE_TYPE`
- `CONFLICT`
- `INTERNAL_ERROR`

### Idempotency And Sorting

- Uploads are not idempotent in MVP.
- Reorder endpoints accept the full ordered ID list and validate all IDs belong to the target content type.
- Reorder operations are transactional.

## 8. UI Architecture

### Screen Inventory

| UI ID | Route | Role | Source |
|---|---|---|---|
| `UI-PUB-001` | `/` | Visitor | `01-pc-homepage.png`, `06-mobile-homepage.png` |
| `UI-PUB-002` | `/things-i-can-buy` | Visitor | `02-pc-things-i-can-buy.png`, `07-mobile-things-i-can-buy.png` |
| `UI-PUB-003` | `/contact` | Visitor | `03-pc-contact.png`, `08-mobile-contact.png` |
| `UI-ADM-001` | `/admin` | Admin | `04-admin-login.png` |
| `UI-ADM-002` | `/admin/dashboard` | Admin | `05-admin-manager.png` |

### UI Design System

`ARCH-UI-101` Tokens:

- Background: warm white / ivory.
- Primary: coral/red CTA.
- WeChat accent: green, only for contact affordances.
- Support accents: blush, peach, pale sage, pale blue PayPal block.
- Text: deep charcoal.
- Radius: 8px or less for cards and buttons unless a large image container needs softer visual treatment.

`ARCH-UI-102` Typography:

- Use a modern rounded sans-serif with regular, medium, semibold, bold weights.
- Use system fallback to avoid layout shift.
- Do not claim exact font from screenshots.
- Test English text wrapping in hero headings, buttons, cards, and admin table.

`ARCH-UI-103` Image Architecture:

- Public category cards use fixed aspect-ratio image slots to prevent layout shift.
- Admin uploaded images require alt text.
- Serve responsive image sizes for card, hero, and thumbnail contexts.
- Display neutral placeholders when no active image exists.

### Responsive Rules

- Mobile breakpoint target: 390px design baseline.
- Desktop baseline: 1440px.
- Public mobile header uses logo, Contact button, menu icon.
- Desktop header uses nav links and WeChat hover popover.
- Product cards become single-column or two-column mobile blocks depending on available width.
- Admin manager is desktop-first; mobile admin can be functional but not visually optimized for MVP.

### Interaction And State Model

Public:

- QR popover: default hidden, hover/focus visible on desktop, click/tap accessible on mobile.
- Copy WeChat ID: success toast or inline "Copied" state; fallback displays ID.
- FAQ accordion on Contact mobile.

Admin:

- Login loading, validation error, invalid credentials, disabled submit.
- Upload loading, invalid file, too large, success, failed upload.
- Reorder saving, success, rollback on error.
- Delete confirmation for images/categories.
- Empty states for no homepage images and no categories.
- Active/inactive status badges.

### Accessibility

- QR popover must be keyboard reachable.
- Copy buttons need accessible labels.
- Uploaded image controls need alt text labels.
- Admin table actions must have visible focus.
- Contrast must pass WCAG AA for body text and primary actions.
- Motion should be subtle and not required for comprehension.

### UI/Product Corrections Required

- Remove `Send to My Email` from Contact mobile.
- Replace all generated typo text with approved final copy.
- Replace PayPal text that implies "no other payment methods" with approved product-bound PayPal boundary copy.
- Keep Xianyu unsupported.

## 9. Security And Privacy

`ARCH-SEC-001` Admin authentication must protect all admin routes and mutations.  
`ARCH-SEC-002` Store passwords only as strong password hashes if using password auth.  
`ARCH-SEC-003` Use secure, HTTP-only, same-site session cookies.  
`ARCH-SEC-004` Validate uploaded file type, size, and dimensions server-side.  
`ARCH-SEC-005` Never execute or serve uploaded files as scripts.  
`ARCH-SEC-006` Log admin mutations without storing secrets or customer conversations.  
`ARCH-SEC-007` Public site must not collect customer PII in MVP.  
`ARCH-SEC-008` Rate-limit login and upload endpoints.  
`ARCH-SEC-009` Secrets must live in environment variables, not source code.  
`ARCH-SEC-010` Payment information is out of system; do not store PayPal transaction data.

## 10. Non-Functional Requirements

`ARCH-NFR-001` Public pages should reach Lighthouse performance target 85+ on mobile after image optimization.  
`ARCH-NFR-002` Public pages should render useful content without waiting for non-critical JavaScript.  
`ARCH-NFR-003` Admin mutations should complete within 2 seconds excluding large image upload time.  
`ARCH-NFR-004` Images must be optimized and lazy-loaded below the first viewport.  
`ARCH-NFR-005` Production database backups required before launch.  
`ARCH-NFR-006` Availability target for MVP: best-effort managed hosting, no custom HA requirement.  
`ARCH-NFR-007` SEO metadata, sitemap, and robots.txt required for public pages.  
`ARCH-NFR-008` Public copy must avoid ecommerce checkout and remittance language.

## 11. Repository And Coding Architecture

Recommended structure:

```text
app/
  (public)/
    page.tsx
    things-i-can-buy/page.tsx
    contact/page.tsx
  admin/
    page.tsx
    dashboard/page.tsx
  api/
    public/
    admin/
components/
  public/
  admin/
  ui/
lib/
  auth/
  cms/
  media/
  seo/
  validation/
db/
  schema/
  migrations/
public/
  static/
```

Rules:

- Public components cannot import admin-only modules.
- UI primitives cannot import domain or API clients.
- Data validation schemas are shared between admin forms and admin API where possible.
- Uploaded images are referenced by media IDs and URLs, not hard-coded into page components.
- Do not hard-code editable categories in final production implementation except as seed data.

## 12. Environment And Operations

Environments:

- Local: developer database, local or test object storage.
- Staging: production-like database and storage, private access.
- Production: public site plus protected admin.

Required environment variables:

- Database connection string.
- Object storage bucket and credentials.
- Auth/session secret.
- Admin bootstrap credentials or managed auth provider configuration.
- Public site URL.

Operations:

- Seed initial categories matching approved UI.
- Seed WeChat ID and fixed policy copy from configuration.
- Backup database before destructive migrations.
- Rollback by redeploying previous app version and restoring database backup if schema change is incompatible.

## 13. Testing Architecture

`ARCH-TEST-001` Unit tests for CMS domain sorting, active filtering, and validation.  
`ARCH-TEST-002` Integration tests for admin category CRUD and homepage image CRUD.  
`ARCH-TEST-003` Upload tests for file type, size, and failed storage behavior.  
`ARCH-TEST-004` Auth tests for blocked unauthenticated admin access.  
`ARCH-TEST-005` Public page smoke tests for `/`, `/things-i-can-buy`, `/contact`.  
`ARCH-TEST-006` UI tests for WeChat QR popover, copy WeChat ID, mobile contact CTA.  
`ARCH-TEST-007` Regression check that prohibited terms/flows do not appear: cart, checkout, order tracking, remittance, currency exchange service.  
`ARCH-TEST-008` Accessibility checks for keyboard focus, labels, contrast, and accordion semantics.

## 14. Change Isolation

### Content Model Changes

Impacted IDs: `ARCH-CMS-001`, `ARCH-API-201` to `ARCH-API-305`.  
Protected consumers: public pages and admin manager.  
Required tests: API contract tests and public render tests.  
Migration: additive fields first, backfill, then UI adoption.  
Rollback: keep old fields readable until later cleanup.

### Media Storage Changes

Impacted IDs: `ARCH-MEDIA-001`, `ARCH-API-101`, `ARCH-UI-103`.  
Protected consumers: all public images and admin thumbnails.  
Required tests: upload, delete, URL render, missing image fallback.  
Migration: dual-read old/new URLs if changing providers.  
Rollback: keep old storage bucket until all references move.

### Admin Auth Changes

Impacted IDs: `ARCH-AUTH-001`, `ARCH-SEC-001` to `ARCH-SEC-003`.  
Protected consumers: admin UI and admin API.  
Required tests: unauthenticated deny, authenticated allow, session expiry.  
Migration: feature flag or staging validation before production.  
Rollback: keep prior auth provider/session mechanism until new flow is verified.

### Public Copy Or Business Scope Changes

Impacted IDs: `REQ-GOAL-004`, `SCOPE-NO-*`, `ARCH-ADR-005`, `ARCH-NFR-008`.  
Must return to Product when adding payments, orders, quotes, customer records, Xianyu support, email contact, currency exchange, or remittance-like behavior.

## 15. Engineering Module Breakdown

Ready workstreams:

- Public page implementation.
- Design token extraction from mockups.
- CMS data model and seed content.
- Admin category/image manager.
- WeChat QR and copy interaction.
- SEO metadata.

Partially ready workstreams:

- Auth provider choice.
- Object storage provider choice.
- Formal UI design artifacts.

Blocked workstreams:

- Payment integration, order system, customer account, and logistics tracking are blocked by PRD non-goals.

## 16. Traceability

| Upstream ID | Architecture IDs |
|---|---|
| `REQ-GOAL-001` | `ARCH-FE-001`, `ARCH-CMS-001`, `ARCH-UI-001` |
| `REQ-GOAL-002` | `ARCH-UI-001`, `ARCH-API-001`, `ARCH-NFR-008` |
| `REQ-GOAL-003` | `ARCH-ADM-001`, `ARCH-CMS-001`, `ARCH-MEDIA-001` |
| `REQ-GOAL-004` | `ARCH-ADR-005`, `ARCH-NFR-008`, `ARCH-SEC-010` |
| `FE-001` to `FE-007` | `ARCH-FE-001`, `ARCH-UI-101` to `ARCH-UI-103` |
| `ADM-001` to `ADM-005` | `ARCH-ADM-001`, `ARCH-AUTH-001`, `ARCH-CMS-001`, `ARCH-MEDIA-001` |
| `BL-001` to `BL-006` | `ARCH-ADR-005`, `ARCH-CMS-001`, `ARCH-API-*` |
| `SCOPE-NO-001` to `SCOPE-NO-003` | `ARCH-NFR-008`, `ARCH-ADR-005` |
| `AC-001` to `AC-006` | `ARCH-TEST-005` to `ARCH-TEST-008` |

## 17. Risks And Mitigations

| Risk | Impact | Likelihood | Mitigation | Owner |
|---|---|---|---|---|
| Uploaded images are too large and slow public pages | High | Medium | Validate size, optimize, lazy-load | Engineering |
| Admin auth is under-hardened | High | Medium | Use secure sessions, rate limits, strong hashing or managed auth | Engineering |
| Public copy implies ecommerce/payment platform | High | Medium | Copy regression checks and PRD non-goal review | Product + QA |
| UI mockup text contains generated typos | Medium | High | Use approved copy source, not screenshot OCR | Design + Dev |
| Storage provider chosen late | Medium | Medium | Decide provider before development task planning | Solution + Engineering |
| Future scope creep into orders/payments | High | Medium | Return to Product and Solution for any payment/order feature | Product |

## 18. Solution To Engineering Handoff

Engineering should build a modular monolith MVP with public marketing pages and a protected owner-only admin. The system must preserve the approved visual direction and explicit non-goals. The admin only manages homepage images and product categories. The public site must drive users to WeChat and must not contain cart, checkout, order, customer-account, payment-API, remittance, or currency-exchange flows.

Required Engineering outputs:

- Implementation task breakdown.
- Migration plan.
- Auth/storage provider selection.
- Test plan mapped to architecture IDs.
- UI token extraction checklist.
- Deployment and rollback plan.

Engineering may not change the following without Solution review:

- Adding payment, order, customer, quote, logistics, or email contact features.
- Expanding admin to generic CMS or ecommerce admin.
- Replacing object storage with repository/local-only file persistence for production.
- Removing QR hover/copy contact interactions.
- Ignoring mobile-first public layout.

## 19. Approval Package

Approval requested for:

- Modular monolith architecture.
- Relational database for CMS metadata.
- Object storage for uploaded media.
- Owner-only protected admin.
- No payment/order/customer system.
- UI architecture based on 8 approved mockups with listed corrections.

Attention items before Engineering Manager:

- Choose auth provider.
- Choose production image storage provider.
- Confirm whether formal design token files should be created before task planning.

Architecture status: waiting_for_user_approval.

If approved, next stage is Engineering Manager planning.
