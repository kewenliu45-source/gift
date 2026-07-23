# Surprise Gift Engineering Plan v1.0

Status: waiting_for_user_approval  
Prepared by: Engineering Manager Expert  
Date: 2026-07-21  

## 1. Engineering Assessment

Readiness to execute: Partially Ready

The approved Solution Blueprint is current and bound to `ART-ARCH-001` hash `96BFDB83C6808EEF573328C80AA1E55DDED91D63023D7082E60EDBBDD1AFB290`.

### Execution Gaps

- `GAP-ENG-001`: No existing codebase has been initialized yet.
- `GAP-ENG-002`: Final production admin auth provider is not selected.
- `GAP-ENG-003`: Final production image storage provider is not selected.

### UI Readiness

UI readiness: Partially Ready

The project has approved mockups and a UI baseline, but separate token/typography/component-state artifacts are not yet formalized.

### UI Execution Gaps

- `GAP-UI-001`: Developer must extract tokens from approved mockups and `docs/design/UI_BASELINE.md`.
- `GAP-UI-002`: Mockup-generated typo text must not be copied into implementation.
- `GAP-UI-003`: Mobile Contact email CTA must be removed.

### Architecture Concerns

None blocking. Auth/storage provider choices are execution decisions within the architecture-approved options.

### Key Engineering Decisions For MVP

- Use a Next.js-style full-stack modular monolith.
- Use Prisma with SQLite for MVP/local implementation unless production hosting requires PostgreSQL later.
- Store uploaded images in application-controlled upload storage for MVP, behind a `MediaAsset` abstraction. Production object storage remains the hardening path.
- Implement owner-only email/password auth with secure hashed password and session cookie for MVP.
- Seed initial categories and homepage images from approved UI direction.

These decisions satisfy `OBL-SEC-001` and `OBL-OPS-001` at engineering-plan level while keeping production hardening explicit.

## 2. Development Strategy

Execution approach: build the smallest integrated MVP with public pages, admin login, image/category management, and public rendering from CMS data.

MVP delivery strategy:

1. Initialize app and repository structure.
2. Build database schema, seed data, and media abstraction.
3. Build admin auth and protected admin shell.
4. Build admin image/category manager.
5. Build public pages using CMS data and approved UI baseline.
6. Add SEO, accessibility, responsive checks, and prohibited-scope regression tests.

Parallelization opportunities after foundations:

- Public UI components and admin UI components can proceed in parallel after tokens are defined.
- API/domain tests can proceed while visual pages are implemented.

Integration strategy:

- Public pages read active CMS content through server-side loaders or public read API.
- Admin UI mutates content only through authenticated admin endpoints.
- Uploaded images are referenced through `MediaAsset` records.

## 3. Architecture Interpretation

Preserved ADRs:

- `ARCH-ADR-001`: Modular monolith.
- `ARCH-ADR-002`: Relational database for CMS metadata.
- `ARCH-ADR-003`: Media storage abstraction.
- `ARCH-ADR-004`: Owner-only authentication.
- `ARCH-ADR-005`: No payment integration.
- `ARCH-ADR-006`: Admin is narrow content manager only.

Module boundaries:

- Public UI cannot import database clients directly unless using framework server-only data loaders. Client components never access persistence.
- Admin UI cannot mutate data except through admin actions/API protected by auth.
- CMS domain owns category and homepage image rules.
- Media service owns upload validation and file references.
- Auth module owns sessions and route protection.

## 4. UI Execution Interpretation

User roles:

- Visitor: browse public pages and contact on WeChat.
- Admin: manage homepage images and categories.

Routes:

- `/`
- `/things-i-can-buy`
- `/contact`
- `/admin`
- `/admin/dashboard`

Required public UI states:

- Default content.
- Missing/empty CMS data fallback.
- WeChat QR hover/focus popover.
- Copy WeChat ID success/failure.
- Mobile contact CTA.
- FAQ accordion on contact.

Required admin UI states:

- Login default, loading, invalid credentials, validation error.
- Image upload default, loading, file type error, file size error, success, delete confirmation.
- Category list empty, loaded, editing, saving, validation error, delete confirmation.
- Reorder saving and rollback/error.

Responsive requirements:

- Desktop baseline 1440px.
- Mobile baseline 390px.
- Public pages must be mobile-first and not overflow horizontally.
- Admin is desktop-first for MVP, with graceful tablet/mobile fallback but not full mobile optimization.

Accessibility requirements:

- Keyboard-reachable QR popover.
- Copy buttons with accessible labels.
- Form inputs with labels and error text.
- Admin action icons with accessible names.
- Visible focus states.
- WCAG AA contrast for text and buttons.

## 5. MVP Priority Analysis

### Must Have

- Public Home, Things I Can Buy, Contact.
- WeChat QR/ID copy interactions.
- Admin login.
- Admin homepage image CRUD/sort/status.
- Admin category CRUD/sort/status.
- CMS data powering public category display.
- SEO metadata.
- Prohibited-scope copy/feature regression.

### Should Have

- Drag-and-drop sorting.
- Responsive image variants.
- Toast notifications.
- Basic audit logging for admin mutations.

### Could Have

- Admin mobile optimization.
- Image cropping.
- FAQ admin management.
- WeChat/PayPal text admin management.

### Won't Have

- Cart, checkout, payment API, customer accounts, order tracking, logistics tracking, quote system, Xianyu support, remittance/currency exchange flows.

## 6. Epic Breakdown

### EPIC-001 Project Foundation

Objective: Create the app foundation, tooling, routing, design tokens, and seed assets.

Features: app shell, tokens, base components, seed content, routing skeleton.

Dependencies: approved PRD/UI/architecture.

Priority: Must Have.

### EPIC-002 CMS Data And Media

Objective: Implement persistence, data model, media upload abstraction, seed data.

Features: schema, migrations, media service, validation, public/admin data contracts.

Dependencies: EPIC-001.

Priority: Must Have.

### EPIC-003 Admin Auth And Manager

Objective: Build owner-only admin login and image/category manager.

Features: login, protected routes, CRUD, sort, status, upload.

Dependencies: EPIC-001, EPIC-002.

Priority: Must Have.

### EPIC-004 Public Website

Objective: Build public pages matching approved UI and CMS data.

Features: Home, Things I Can Buy, Contact, QR popover, copy ID, FAQ, SEO.

Dependencies: EPIC-001, EPIC-002.

Priority: Must Have.

### EPIC-005 Quality, Security, Release Prep

Objective: Verify architecture compliance, security, accessibility, responsive behavior, and release readiness.

Features: tests, regression checks, QA handoff, release checklist.

Dependencies: EPIC-003, EPIC-004.

Priority: Must Have.

## 7. Detailed Engineering Tasks

### TASK-001 App Foundation And Design Tokens

Objective: Initialize the application structure and base UI system.

Priority: Must Have

Dependencies: none

User-facing impact: establishes visual and routing foundation.

UI scope: shared public/admin layout primitives, buttons, cards, badges, header, responsive containers.

UI states required: default, hover, focus, disabled.

Accessibility requirements: semantic landmarks, focus-visible styles, button labels.

Responsive requirements: desktop 1440px, mobile 390px.

Frontend/API contracts: none yet.

Affected modules: `ARCH-UI-001`, `ARCH-FE-001`, `ARCH-ADM-001`.

Expected files:

- `app/layout.tsx`
- `app/globals.css`
- `components/ui/*`
- `components/public/*`
- `components/admin/*`
- `lib/config/site.ts`

Technical requirements:

- Create warm ivory/coral/WeChat green token set from UI baseline.
- Define typography using modern sans-serif with system fallback.
- Create base button variants for primary coral, outline coral, WeChat green, icon buttons.
- Create card primitives with stable image aspect ratios.
- Do not implement ecommerce components.

Acceptance criteria:

- Base layout renders without horizontal overflow at 390px.
- Tokens match approved UI direction.
- Buttons have visible hover/focus/disabled states.
- No cart, checkout, order, remittance, or currency-exchange UI primitives exist.

Testing requirements:

- Build/typecheck passes.
- Manual responsive check at 390px and 1440px.

Subtasks:

- Define tokens.
- Create base components.
- Create route skeletons.
- Add site config with WeChat ID.

Source artifacts: `ART-PRD-001`, `ART-UI-001`, `ART-ARCH-001`.

In scope: UI foundation only.

Out of scope: data model, admin auth, final page content.

Protected modules: none.

Regression scope: public/admin routes must remain accessible as skeletons.

Planned tests: `TEST-001`.

### TASK-002 Database Schema, Seed Data, And CMS Domain

Objective: Implement CMS metadata persistence for homepage images, categories, admin user, and sessions.

Priority: Must Have

Dependencies: TASK-001

User-facing impact: enables dynamic public content and admin management.

UI scope: none directly.

UI states required: empty data fallback support.

Accessibility requirements: not applicable.

Responsive requirements: not applicable.

Frontend/API contracts:

- `HomepageImage`: id, mediaAssetId, title, altText, sortOrder, isActive.
- `ProductCategory`: id, mediaAssetId, title, description, ctaLabel, sortOrder, isActive.
- `MediaAsset`: id, storageKey, publicUrl, altText, mimeType, width, height, sizeBytes.

Affected modules: `ARCH-CMS-001`, `ARCH-AUTH-001`, `ARCH-MEDIA-001`.

Expected files:

- `prisma/schema.prisma` or equivalent schema
- `db/migrations/*`
- `lib/cms/*`
- `lib/validation/*`
- `scripts/seed.*`

Technical requirements:

- Implement schema from `SOLUTION_BLUEPRINT.md`.
- Seed initial categories matching approved UI.
- Enforce title/description limits.
- Active-only filtering for public reads.
- Sort by `sortOrder`.

Acceptance criteria:

- Seed creates initial admin, categories, and homepage image placeholders.
- Public query returns only active records sorted correctly.
- Invalid category data is rejected.

Testing requirements:

- Unit tests for active filtering and sorting.
- Validation tests for required fields and length limits.

Subtasks:

- Create schema.
- Add migration.
- Add seed.
- Add CMS service functions.
- Add validation schemas.

Source artifacts: `ART-PRD-001`, `ART-ARCH-001`.

In scope: metadata persistence and domain rules.

Out of scope: upload UI, public visual pages.

Protected modules: payment/order/customer modules must not be introduced.

Regression scope: no ecommerce/order entities.

Planned tests: `TEST-002`, `TEST-003`.

### TASK-003 Media Upload Service

Objective: Implement validated image upload, replacement, and deletion support behind a media abstraction.

Priority: Must Have

Dependencies: TASK-002

User-facing impact: uploaded images appear on public pages via CMS.

UI scope: upload states consumed by admin.

UI states required: loading, file type error, file size error, success, delete blocked.

Accessibility requirements: admin upload controls require labels.

Responsive requirements: admin upload controls must not overflow.

Frontend/API contracts:

- `POST /api/admin/media`
- `DELETE /api/admin/media/:id`
- response includes id, publicUrl, altText, dimensions if available.

Affected modules: `ARCH-MEDIA-001`, `ARCH-API-101`, `ARCH-API-102`.

Expected files:

- `lib/media/*`
- `app/api/admin/media/route.ts`
- `app/api/admin/media/[id]/route.ts`
- upload storage directory or provider adapter

Technical requirements:

- Accept jpeg, png, webp.
- Max 5 MB.
- Prevent script execution.
- Store metadata.
- Avoid deleting media still referenced unless detach rules are implemented.

Acceptance criteria:

- Valid image uploads create `MediaAsset`.
- Invalid file type and oversized file return structured errors.
- Referenced media cannot be unsafely deleted.

Testing requirements:

- Integration upload tests.
- Validation error tests.

Subtasks:

- Create media adapter.
- Create upload endpoint.
- Create delete endpoint.
- Add server-side validation.

Source artifacts: `ART-ARCH-001`.

In scope: MVP upload abstraction.

Out of scope: image cropper, CDN optimization.

Protected modules: CMS consumers.

Regression scope: public image URLs still resolve.

Planned tests: `TEST-004`.

### TASK-004 Admin Authentication And Protected Shell

Objective: Build owner-only login and route protection.

Priority: Must Have

Dependencies: TASK-002

User-facing impact: none for visitors; protects admin.

UI scope: `/admin` login screen and protected admin shell.

UI states required: default, loading, invalid credentials, validation errors, disabled submit.

Accessibility requirements: labeled email/password fields, keyboard submit, focus management, error text.

Responsive requirements: desktop baseline and graceful mobile fallback.

Frontend/API contracts:

- login action/endpoint validates credentials.
- protected dashboard redirects unauthenticated users.

Affected modules: `ARCH-AUTH-001`, `ARCH-ADM-001`, `ARCH-SEC-001` to `ARCH-SEC-003`.

Expected files:

- `app/admin/page.tsx`
- `app/admin/dashboard/layout.tsx`
- `lib/auth/*`
- `middleware.ts` or route guards

Technical requirements:

- Hash passwords.
- Secure HTTP-only same-site session cookie.
- Protect all admin mutations.
- Do not expose admin route in public navigation.

Acceptance criteria:

- Invalid login shows error.
- Valid login reaches dashboard.
- Unauthenticated dashboard/API access is blocked.
- Public pages remain accessible.

Testing requirements:

- Auth integration tests.
- Manual login flow check.

Subtasks:

- Implement password verification.
- Implement session creation.
- Add route protection.
- Build login UI matching baseline.

Source artifacts: `ART-UI-001`, `ART-ARCH-001`.

In scope: owner-only auth.

Out of scope: multi-admin, OAuth, MFA.

Protected modules: public navigation must not expose admin.

Regression scope: admin-only routes remain inaccessible unauthenticated.

Planned tests: `TEST-005`.

### TASK-005 Admin Image And Category Manager

Objective: Build admin dashboard for homepage images and product categories.

Priority: Must Have

Dependencies: TASK-002, TASK-003, TASK-004

User-facing impact: admin-managed content updates public pages.

UI scope: `/admin/dashboard`, sidebar, homepage image cards, category table, edit modal/drawer, upload controls.

UI states required: loading, empty, saving, validation error, upload error, success, delete confirmation, active/inactive, reorder pending/error.

Accessibility requirements: table headers, action labels, modal focus trap, keyboard-accessible controls.

Responsive requirements: desktop-first, no broken layout on tablet, acceptable scroll on mobile.

Frontend/API contracts:

- admin homepage image CRUD and reorder.
- admin category CRUD and reorder.
- media upload endpoint.

Affected modules: `ARCH-ADM-001`, `ARCH-CMS-001`, `ARCH-MEDIA-001`, `ARCH-API-201` to `ARCH-API-305`.

Expected files:

- `app/admin/dashboard/page.tsx`
- `components/admin/ImageManager.tsx`
- `components/admin/CategoryManager.tsx`
- `components/admin/EditCategoryDialog.tsx`
- `app/api/admin/homepage-images/*`
- `app/api/admin/categories/*`

Technical requirements:

- Support upload, replace, delete, sort, active/inactive.
- Support category create, edit title/description/image, delete, sort, active/inactive.
- Reorder operations transactional.
- Validate inputs consistently with CMS domain.

Acceptance criteria:

- Admin can complete all `ADM-003` and `ADM-004` operations.
- Disabled content does not appear in public reads.
- Sorting changes public display order.
- Admin does not contain orders, payments, customers, logistics, or reports.

Testing requirements:

- Integration tests for CRUD/reorder/status.
- Manual admin workflow test.

Subtasks:

- Build endpoints.
- Build dashboard UI.
- Build edit dialog/drawer.
- Wire upload and replace.
- Wire reorder and status.

Source artifacts: `ART-PRD-001`, `ART-UI-001`, `ART-ARCH-001`.

In scope: narrow content manager.

Out of scope: generic CMS, analytics, orders.

Protected modules: auth guard, CMS contracts.

Regression scope: public category display.

Planned tests: `TEST-006`, `TEST-007`.

### TASK-006 Public Home Page

Objective: Implement the homepage from approved UI baseline and CMS content.

Priority: Must Have

Dependencies: TASK-001, TASK-002

User-facing impact: primary conversion page.

UI scope: `/`, hero, QR popover, product showcase, how-it-works, PayPal note, supported/not-supported cards, bottom CTA.

UI states required: default, empty category fallback, QR hover/focus, copy success/failure.

Accessibility requirements: semantic sections, accessible copy button, keyboard QR popover.

Responsive requirements: desktop 1440px, mobile 390px matching approved mockups.

Frontend/API contracts:

- public homepage loader or `GET /api/public/homepage`.

Affected modules: `ARCH-FE-001`, `ARCH-UI-001`, `ARCH-API-001`.

Expected files:

- `app/page.tsx`
- `components/public/Hero.tsx`
- `components/public/ProductShowcase.tsx`
- `components/public/HowItWorks.tsx`
- `components/public/PaypalNotice.tsx`
- `components/public/WechatContact.tsx`

Technical requirements:

- Use approved final copy, not typo text from screenshots.
- Use real WeChat QR asset.
- No ecommerce checkout/order language.

Acceptance criteria:

- `AC-001` and `AC-002` pass.
- CTA routes to contact or triggers WeChat contact affordance.
- Mobile page has no horizontal overflow.

Testing requirements:

- Public page smoke test.
- Copy regression for prohibited terms/flows.
- Manual viewport check 390px/1440px.

Subtasks:

- Build hero.
- Build QR/copy interaction.
- Build product showcase from CMS.
- Build process and PayPal sections.
- Build bottom CTA.

Source artifacts: `ART-PRD-001`, `ART-UI-001`, `ART-ARCH-001`.

In scope: homepage.

Out of scope: order/payment form.

Protected modules: CMS data read only.

Regression scope: contact CTAs and prohibited language.

Planned tests: `TEST-008`, `TEST-009`.

### TASK-007 Public Things I Can Buy Page

Objective: Implement category browsing page using admin-managed categories.

Priority: Must Have

Dependencies: TASK-001, TASK-002

User-facing impact: product-service discovery and WeChat conversion.

UI scope: `/things-i-can-buy`, category grid/list, supported/not-supported notes, PayPal note, bottom CTA.

UI states required: default, empty categories, loading if client fetch is used.

Accessibility requirements: category cards as structured content, accessible CTA labels.

Responsive requirements: PC grid, mobile stacked/large cards.

Frontend/API contracts:

- public categories loader or `GET /api/public/categories`.

Affected modules: `ARCH-FE-001`, `ARCH-CMS-001`, `ARCH-API-002`.

Expected files:

- `app/things-i-can-buy/page.tsx`
- `components/public/CategoryGrid.tsx`
- `components/public/SupportedPlatforms.tsx`

Technical requirements:

- Use admin-managed active categories sorted by order.
- Include Xianyu unsupported note.
- Each card CTA points to WeChat/contact.

Acceptance criteria:

- Active categories render in admin sort order.
- Disabled categories hidden.
- No price tags, SKU selectors, product detail pages, or filters that imply ecommerce catalog.

Testing requirements:

- Public category render test.
- Responsive manual check.

Subtasks:

- Build page layout.
- Build category card grid.
- Add support/not-supported sections.
- Add CTA section.

Source artifacts: `ART-PRD-001`, `ART-UI-001`, `ART-ARCH-001`.

In scope: category display.

Out of scope: item-level product listings.

Protected modules: no cart/detail route.

Regression scope: category ordering and CTA.

Planned tests: `TEST-010`.

### TASK-008 Public Contact Page

Objective: Implement contact page with WeChat QR, copy ID, PayPal boundary, process, and FAQ.

Priority: Must Have

Dependencies: TASK-001

User-facing impact: final conversion page.

UI scope: `/contact`, QR card, copy button, what-to-send checklist, PayPal note, FAQ accordion, bottom sticky/mobile CTA.

UI states required: copy success/failure, FAQ expanded/collapsed.

Accessibility requirements: accordion semantics, button labels, focus states.

Responsive requirements: desktop split sections, mobile stacked layout with large QR.

Frontend/API contracts: none required beyond site config.

Affected modules: `ARCH-FE-001`, `ARCH-UI-001`, `ARCH-NFR-008`.

Expected files:

- `app/contact/page.tsx`
- `components/public/ContactPanel.tsx`
- `components/public/FaqAccordion.tsx`

Technical requirements:

- Remove email CTA from mockup.
- Use approved PayPal boundary text.
- Include no currency exchange/money transfer service.

Acceptance criteria:

- `AC-003` passes.
- Email fallback is absent.
- PayPal copy matches approved boundary.

Testing requirements:

- Contact page smoke test.
- Copy regression test.
- Manual mobile check.

Subtasks:

- Build QR/contact card.
- Build what-to-send checklist.
- Build FAQ.
- Build mobile CTA.

Source artifacts: `ART-PRD-001`, `ART-UI-001`, `ART-ARCH-001`.

In scope: contact conversion.

Out of scope: email form, contact form, live chat.

Protected modules: no customer data collection.

Regression scope: prohibited contact/payment language.

Planned tests: `TEST-011`.

### TASK-009 SEO, Sitemap, And Metadata

Objective: Add Google-oriented SEO metadata for public pages.

Priority: Must Have

Dependencies: TASK-006, TASK-007, TASK-008

User-facing impact: search discovery and link previews.

UI scope: metadata only.

UI states required: not applicable.

Accessibility requirements: page titles reflect routes.

Responsive requirements: not applicable.

Frontend/API contracts: public page metadata.

Affected modules: `ARCH-SEO-001`.

Expected files:

- `app/layout.tsx`
- `app/sitemap.ts`
- `app/robots.ts`
- route metadata exports

Technical requirements:

- Use PRD title/meta description.
- Add route-specific titles/descriptions.
- Avoid unsupported platform claims.

Acceptance criteria:

- Public pages have unique titles and descriptions.
- Sitemap includes public pages only.
- Admin pages are not indexed.

Testing requirements:

- Metadata inspection.
- robots/sitemap smoke check.

Subtasks:

- Add global metadata.
- Add page metadata.
- Add sitemap and robots.

Source artifacts: `ART-PRD-001`, `ART-ARCH-001`.

In scope: SEO basics.

Out of scope: blog/content marketing.

Protected modules: admin privacy.

Regression scope: public routes indexed, admin blocked.

Planned tests: `TEST-012`.

### TASK-010 Quality Gate And Release Prep

Objective: Verify MVP against PRD, architecture, UI baseline, and security constraints.

Priority: Must Have

Dependencies: TASK-001 through TASK-009

User-facing impact: quality and release confidence.

UI scope: public and admin flows.

UI states required: all implemented states.

Accessibility requirements: keyboard, focus, labels, contrast basics.

Responsive requirements: 390px and 1440px manual checks.

Frontend/API contracts: all public/admin contracts.

Affected modules: all MVP modules.

Expected files:

- tests under project convention
- `docs/engineering/DEVELOPER_REPORT.md` after development
- QA evidence artifacts later

Technical requirements:

- Build passes.
- Tests pass.
- Regression checks pass for prohibited features/language.
- Manual UI check covers public routes and admin manager.

Acceptance criteria:

- `AC-001` to `AC-006` pass.
- No release-blocking open obligations remain except QA gate.

Testing requirements:

- Unit, integration, public smoke, admin auth/CRUD, accessibility basics, responsive manual evidence.

Subtasks:

- Run tests/build.
- Capture manual validation notes.
- Verify obligations.
- Prepare QA handoff.

Source artifacts: `ART-PRD-001`, `ART-UI-001`, `ART-ARCH-001`.

In scope: verification and handoff.

Out of scope: production deployment.

Protected modules: all scope boundaries.

Regression scope: full MVP.

Planned tests: `TEST-013`.

## 8. Dependency Graph

```mermaid
flowchart TD
  T1["TASK-001 Foundation"] --> T2["TASK-002 DB/CMS"]
  T2 --> T3["TASK-003 Media Upload"]
  T2 --> T4["TASK-004 Admin Auth"]
  T3 --> T5["TASK-005 Admin Manager"]
  T4 --> T5
  T2 --> T6["TASK-006 Home"]
  T2 --> T7["TASK-007 Things I Can Buy"]
  T1 --> T8["TASK-008 Contact"]
  T6 --> T9["TASK-009 SEO"]
  T7 --> T9
  T8 --> T9
  T5 --> T10["TASK-010 Quality Gate"]
  T9 --> T10
```

## 9. Sprint Roadmap

### Phase 1: Foundation And Data

Scope: TASK-001, TASK-002, TASK-003.

Exit criteria: app shell, tokens, schema, seed data, media upload service contracts.

Risks: provider choice; mitigate with adapter boundary.

### Phase 2: Admin MVP

Scope: TASK-004, TASK-005.

Exit criteria: owner can log in and manage images/categories.

Risks: upload/reorder complexity; keep drag-and-drop optional if button-based sorting ships faster.

### Phase 3: Public Site MVP

Scope: TASK-006, TASK-007, TASK-008, TASK-009.

Exit criteria: public pages match approved UI direction and pull active CMS data.

Risks: visual fidelity; use mockups and UI baseline as acceptance source.

### Phase 4: Validation And QA Handoff

Scope: TASK-010.

Exit criteria: build/tests pass, manual UI checks complete, QA package ready.

Risks: copy drift; use regression test for prohibited terms/features.

## 10. Mimo Development Packages

### PKG-001 Foundation And CMS

Project context: Surprise Gift is an English personal shopping helper website with owner-only CMS. It is not ecommerce.

Architecture context: Modular monolith, relational CMS metadata, media abstraction, no payment/order/customer modules.

Development goal: Complete TASK-001, TASK-002, TASK-003.

Current phase: Foundation And Data.

Implementation rules:

- Preserve `ARCH-ADR-001` to `ARCH-ADR-006`.
- Do not add cart, checkout, orders, payment API, customer accounts, or remittance features.
- Public UI/client components must not access persistence directly.

Current task: establish app shell, design tokens, schema, seed data, CMS service, media upload service.

UI scope: base tokens and primitives only.

Screens/components expected: app layout, public/admin component primitives, no final full pages required.

User interaction requirements: base buttons hover/focus/disabled.

UI states: default, hover, focus, disabled.

Accessibility requirements: semantic layout, visible focus.

Responsive requirements: no horizontal overflow at 390px.

Visual/design constraints: warm ivory, coral CTA, WeChat green accents, deep charcoal text, product-card image ratios.

Frontend/API integration contract: create CMS service functions and media endpoints per `SOLUTION_BLUEPRINT.md`.

Files expected: `app/*`, `components/ui/*`, `lib/cms/*`, `lib/media/*`, schema/migrations/seed files.

Acceptance criteria: TASK-001 to TASK-003 acceptance criteria pass.

Testing requirements: `TEST-001` to `TEST-004`.

Do Not Change: approved PRD, UI baseline, architecture decisions.

Source baseline: `ART-PRD-001`, `ART-UI-001`, `ART-ARCH-001`.

In scope: foundation, CMS metadata, media service.

Out of scope: final admin manager UI, final public pages.

Protected modules/contracts: payment/order/customer modules must not exist.

Regression scope: route skeletons, CMS sorting/filtering, upload validation.

Portable copy prompt:

```text
Use $software-engineer-expert to implement PKG-001 Foundation And CMS for Surprise Gift.

Read first:
- docs/product/FINAL_PRD.md
- docs/design/UI_BASELINE.md
- docs/architecture/SOLUTION_BLUEPRINT.md
- docs/engineering/ENGINEERING_PLAN.md

Goal:
Implement TASK-001, TASK-002, and TASK-003: app foundation, design tokens, CMS schema/domain, seed data, and media upload abstraction.

Critical boundaries:
This is not ecommerce. Do not add cart, checkout, orders, payment API, customer accounts, quote system, remittance, or currency exchange features. Public/client UI must not directly access persistence.

Expected files:
app layout/routes skeletons, components/ui, lib/cms, lib/media, validation, schema/migrations/seed, admin media endpoints.

Acceptance:
Base UI tokens exist, no mobile horizontal overflow at 390px skeleton routes, CMS active filtering/sorting works, seed data exists, upload validates jpeg/png/webp and 5 MB max, invalid uploads return structured errors.

Tests:
Build/typecheck, CMS sorting/filtering unit tests, validation tests, media upload integration tests.
```

### PKG-002 Admin Auth And Manager

Development goal: Complete TASK-004 and TASK-005.

Current phase: Admin MVP.

Implementation rules: admin is owner-only; `/admin` not in public nav; admin manages only homepage images and product categories.

UI scope: admin login and dashboard manager.

Screens/components expected: `/admin`, `/admin/dashboard`, sidebar, image cards, category table, edit dialog/drawer, upload controls.

User interaction requirements: login, logout, upload, replace, delete, sort, active/inactive, edit category.

UI states: loading, validation error, invalid credentials, upload error, saving, success, delete confirmation, empty, reorder error.

Accessibility requirements: labels, focus management, action names, modal focus trap.

Responsive requirements: desktop-first; graceful non-broken mobile/tablet.

Frontend/API integration contract: admin auth, admin media/category/homepage-image endpoints.

Files expected: `app/admin/*`, `components/admin/*`, `lib/auth/*`, `app/api/admin/homepage-images/*`, `app/api/admin/categories/*`.

Acceptance criteria: TASK-004 and TASK-005 criteria pass.

Testing requirements: `TEST-005` to `TEST-007`.

Do Not Change: public navigation must not expose admin; no orders/payments/customers/logistics/reports.

Portable copy prompt:

```text
Use $software-engineer-expert to implement PKG-002 Admin Auth And Manager for Surprise Gift.

Read first:
- docs/product/FINAL_PRD.md
- docs/design/UI_BASELINE.md
- docs/architecture/SOLUTION_BLUEPRINT.md
- docs/engineering/ENGINEERING_PLAN.md

Goal:
Implement owner-only admin login and protected dashboard for managing homepage images and product categories.

Critical boundaries:
Admin is not a generic CMS or ecommerce dashboard. Do not add orders, customers, payments, shipping, messages, quotes, logistics, or reports. /admin must not appear in public navigation.

UI requirements:
Match approved Admin Login and Admin Manager direction. Include default/loading/error/success/delete-confirmation/upload-error/reorder-error states. Use labeled controls, keyboard focus, accessible action names.

Acceptance:
Valid admin can log in; unauthenticated admin routes/API are blocked; admin can upload, replace, delete, sort, and activate/deactivate homepage images; admin can create/edit/delete/sort/activate categories; disabled content is hidden from public reads.

Tests:
Auth integration tests, admin CRUD/reorder/status tests, upload validation tests, manual admin workflow check.
```

### PKG-003 Public Website

Development goal: Complete TASK-006, TASK-007, TASK-008, TASK-009.

Current phase: Public Site MVP.

Implementation rules: public site drives WeChat contact and must not imply on-site transactions.

UI scope: Home, Things I Can Buy, Contact.

Screens/components expected: hero, header, WeChat QR popover, product showcase, category grid/cards, PayPal notice, supported/not-supported sections, contact QR panel, FAQ accordion, bottom CTA.

User interaction requirements: hover/focus QR on desktop, tap-friendly contact on mobile, copy WeChat ID, FAQ expand/collapse.

UI states: default, empty CMS fallback, copy success/failure, FAQ expanded/collapsed.

Accessibility requirements: semantic headings/sections, keyboard QR popover, accessible copy buttons, accordion semantics.

Responsive requirements: match 1440px desktop and 390px mobile baselines; no horizontal overflow.

Frontend/API integration contract: public homepage/categories loader or endpoints.

Files expected: `app/page.tsx`, `app/things-i-can-buy/page.tsx`, `app/contact/page.tsx`, public components, metadata/sitemap/robots.

Acceptance criteria: TASK-006 to TASK-009 criteria pass.

Testing requirements: `TEST-008` to `TEST-012`.

Do Not Change: no email CTA, no checkout/order/payment API/currency exchange/remittance language.

Portable copy prompt:

```text
Use $software-engineer-expert to implement PKG-003 Public Website for Surprise Gift.

Read first:
- docs/product/FINAL_PRD.md
- docs/design/UI_BASELINE.md
- docs/architecture/SOLUTION_BLUEPRINT.md
- docs/engineering/ENGINEERING_PLAN.md
- approved mockups in work/mockups

Goal:
Implement Home, Things I Can Buy, Contact, and SEO metadata using CMS data and approved UI direction.

Critical boundaries:
The site is a WeChat conversion website, not an ecommerce or payment platform. Do not implement cart, checkout, product detail pages, customer login, order tracking, payment API, remittance, or currency exchange flows. Remove the email CTA shown in the generated mobile contact mockup.

UI requirements:
Warm ivory/coral/WeChat green visual system. Desktop WeChat hover/focus QR. Mobile contact CTA. Copy WeChat ID 15093316874. Public pages must match 1440px desktop and 390px mobile direction.

Acceptance:
Homepage first viewport shows positioning and WeChat CTA. Things page displays active categories in admin order. Contact page shows QR, copy ID, PayPal boundary, FAQ, no email fallback. Sitemap/robots/metadata are present and admin is not indexed.

Tests:
Public page smoke tests, responsive checks at 390px and 1440px, copy regression for prohibited terms/features, accessibility basics.
```

### PKG-004 Quality And QA Handoff

Development goal: Complete TASK-010.

Current phase: Validation And QA Handoff.

Implementation rules: verify against approved PRD/UI/architecture and obligations.

UI scope: all public and admin screens.

Acceptance criteria: all `AC-001` to `AC-006`, all task acceptance criteria, and no release-blocking obligations remain open.

Testing requirements: full MVP build/test/manual validation.

Portable copy prompt:

```text
Use $software-engineer-expert to complete PKG-004 Quality And QA Handoff for Surprise Gift.

Read first:
- docs/product/FINAL_PRD.md
- docs/design/UI_BASELINE.md
- docs/architecture/SOLUTION_BLUEPRINT.md
- docs/engineering/ENGINEERING_PLAN.md
- docs/workflow/OPEN_OBLIGATIONS.md

Goal:
Run final developer validation and produce implementation evidence for QA.

Acceptance:
Build and tests pass; public pages work; admin auth and manager work; mobile and desktop checks are complete; prohibited features/language are absent; open obligations due by development_result are satisfied or explicitly reported.

Do Not Change:
Do not add features while validating. Fix only implementation defects required to meet current approved baseline.
```

## 11. Coding Rules

- Preserve architecture ADRs.
- UI/client components do not access persistence directly.
- Business rules belong in CMS/media/auth services.
- Database changes require migrations.
- Uploaded files are untrusted and validated server-side.
- Public copy must avoid checkout/order/remittance/currency-exchange service framing.
- Public navigation must not expose `/admin`.
- Admin APIs require authentication.
- Do not implement deferred or excluded scope without Change Request approval.

## 12. Git Workflow

Branch strategy: one feature branch for MVP implementation, or one branch per package if multiple agents work in parallel.

Commit strategy:

1. Foundation and tokens.
2. Schema/CMS/media.
3. Admin auth.
4. Admin manager.
5. Public pages.
6. SEO and validation.

Pull request rules:

- PR description maps tasks to acceptance criteria.
- Include test output and manual viewport notes.
- Mention any unresolved obligations.

## 13. Definition Of Done

A task is done when:

- Implementation matches task scope.
- Required UI states are implemented.
- Responsive requirements are checked.
- Accessibility basics are covered.
- Tests pass.
- Architecture boundaries are preserved.
- Prohibited features/language are absent.
- Any deviations are documented for approval.

## 14. Quality Gates

- Code quality: typecheck/build pass.
- Testing: task-specific tests pass.
- Security: admin route/API protected; uploads validated.
- Architecture compliance: no excluded modules or direct boundary violations.
- Documentation: developer report updated.
- UI fidelity: public/admin screens match approved direction.
- Accessibility: labels, focus, keyboard basics.

## 15. Technical Debt Backlog

| Item | Reason Deferred | Future Priority |
|---|---|---|
| Production object storage hardening | MVP can use adapter boundary first | High before public production |
| Managed auth/MFA | One-owner MVP can start simpler | Medium |
| Formal token files | Engineering can extract during implementation | Medium |
| Admin mobile optimization | Owner desktop use is acceptable MVP | Low |
| FAQ/PayPal/WeChat text admin management | Not in approved v1 scope | Low |
| Image cropper/responsive variants UI | Upload/replacement is enough MVP | Medium |

## 16. Release Plan

Release scope:

- Public 3-page site.
- Owner-only admin.
- Image/category CMS.
- SEO basics.

Pre-release checklist:

- Build passes.
- Tests pass.
- Admin login works.
- Upload CRUD works.
- Public category order reflects admin.
- WeChat QR and copy work.
- Mobile 390px and desktop 1440px checked.
- Prohibited scope absent.

Migration checklist:

- Apply schema migration.
- Seed admin and initial categories.
- Verify media storage path/provider.

Environment checklist:

- Database URL.
- Session secret.
- Admin bootstrap credential.
- Upload storage configuration.
- Public site URL.

Rollback plan:

- Redeploy previous app version.
- Restore database backup if migration is incompatible.
- Preserve media storage until references are verified.

## 17. Engineering Risks

| Risk | Impact | Likelihood | Mitigation | Owner |
|---|---|---|---|---|
| Auth/storage choice slows implementation | Medium | Medium | Use MVP adapter choices and document production hardening | Engineering |
| Visual fidelity drifts from mockups | Medium | Medium | Use UI baseline and manual viewport checks | Development |
| Copy accidentally implies payment platform | High | Medium | Add prohibited copy regression | Development + QA |
| Uploads cause performance issues | Medium | Medium | Enforce 5 MB max and lazy-load public images | Development |
| Admin grows beyond scope | High | Medium | Enforce package Do Not Change boundaries | Engineering |

## 18. Engineering Plan Approval Package

Current stage: engineering

Current gate: engineering_plan

Artifacts:

- `ART-PRD-001` v1.0
- `ART-UI-001` v1.0
- `ART-ARCH-001` v1.0
- `ART-ENG-001` v1.0, this engineering plan

Completed:

- Architecture approval recorded.
- Work breakdown, dependency graph, phases, Mimo packages, quality gates, and release plan created.

Decisions requested:

- Approve this engineering plan to enter development.

Known risks:

- Production auth and storage hardening remain visible technical debt, with MVP execution decisions defined.

Open obligations:

- `OBL-UI-001`: addressed by requiring token extraction during implementation.
- `OBL-SEC-001`: addressed for MVP by owner-only email/password sessions.
- `OBL-OPS-001`: addressed for MVP by media adapter/local implementation with production object-storage hardening path.
- Development must satisfy `OBL-UI-002` and `OBL-PROD-001`.

Allowed decisions: approve | approve_with_conditions | request_changes | reject | pause
