# Surprise Gift Final PRD v1.0

Approval status: approved in conversation  
Approval evidence: user said "确认 UI，进入最终 PRD" before this PRD was produced.  

## Project

Project name: Surprise Gift

Positioning: An English personal shopping and China product purchase assistance website for users in the United States. The website is not a transaction platform. Its purpose is to show what can be purchased and guide visitors to contact the owner on WeChat.

## Goals

- `REQ-GOAL-001`: Show the Chinese-platform products and gifts Surprise Gift can help users purchase.
- `REQ-GOAL-002`: Route all core conversion paths to WeChat contact, product links, or screenshots.
- `REQ-GOAL-003`: Let the site owner update homepage display images and product category content through an admin panel.
- `REQ-GOAL-004`: State that PayPal is used only for specific product purchase requests, not for currency exchange, remittance, or money transfer.

## Roles

- `ROLE-001`: Visitor. A US-based user browsing services, product categories, process, and contact methods.
- `ROLE-002`: Administrator. The site owner, using the admin panel to manage display images and product categories.

## Pages

- `PAGE-FE-001`: Home.
- `PAGE-FE-002`: Things I Can Buy.
- `PAGE-FE-003`: Contact.
- `PAGE-BE-001`: Admin Login.
- `PAGE-BE-002`: Admin Image & Category Manager.

## Public Site Requirements

- `FE-001`: Header shows Surprise Gift, Home, Things I Can Buy, Contact, and WeChat CTA.
- `FE-002`: Desktop WeChat CTA shows QR code, WeChat ID `15093316874`, and copy button on hover/focus.
- `FE-003`: Mobile provides obvious Contact / Ask on WeChat access.
- `FE-004`: Home contains hero, product showcase, how-it-works steps, PayPal note, supported/not-supported notes, and final CTA.
- `FE-005`: Things I Can Buy displays admin-managed category cards with image, title, description, and WeChat CTA.
- `FE-006`: Contact displays WeChat QR, copyable ID, contact steps, what to send, PayPal boundary, FAQ, and CTA.
- `FE-007`: Main CTA labels include `Add me on WeChat`, `Send me a product link`, and `Ask on WeChat`.

## Admin Requirements

- `ADM-001`: Admin route is `/admin` and is not visible in public navigation.
- `ADM-002`: Admin supports one owner account only.
- `ADM-003`: Admin manages homepage display images: upload, replace, delete, sort, active/inactive.
- `ADM-004`: Admin manages product categories: create, edit title, edit description, upload/replace image, delete, sort, active/inactive.
- `ADM-005`: Admin does not manage orders, customers, payments, shipping, messages, quotes, logistics, or reports.

## Fields

- `FIELD-IMG-001`: Homepage image fields: image, alt text, sort order, status.
- `FIELD-CAT-001`: Product category fields: title, short description, image, sort order, status.
- `FIELD-ADMIN-001`: Admin login fields: account/email and password.

## Business Logic

- `BL-001`: The public site only displays service information and product categories; it does not support on-site ordering.
- `BL-002`: Users contact through WeChat and send links, screenshots, budget, size, color, quantity, or gift requests.
- `BL-003`: The owner manually confirms price, inventory, platform, logistics, and service fee through WeChat.
- `BL-004`: PayPal is used only to settle product cost, service fee, and shipping fee for a specific product purchase request.
- `BL-005`: Disabled homepage images or categories do not appear on the public site.
- `BL-006`: Public category and image order follows admin sort order.

## Supported Scope

- `SCOPE-YES-001`: Supports Taobao, Tmall, JD.com, Xiaohongshu-inspired products, Pinduoduo if suitable, Chinese brand stores, local delivery when available, and other manually checked Chinese websites or sellers.
- `SCOPE-NO-001`: Xianyu is not supported.
- `SCOPE-NO-002`: High-risk luxury authentication, restricted goods, illegal/prohibited goods, non-shippable items, suspicious listings, and items requiring Chinese ID or real-name verification are not guaranteed or not supported.
- `SCOPE-NO-003`: Standalone money transfer, currency exchange, remittance, and cash transfer services are not provided.

## UI Baseline

- `UI-001`: Use the approved 8 mockups as the visual direction: warm, real, personal-shopper style, product showcase feeling.
- `UI-002`: Use warm white background, coral CTA, WeChat green for contact cues, and deep gray text.
- `UI-003`: Mobile-first layout and touch-friendly QR/contact areas.
- `UI-004`: Admin UI is practical and compact while retaining the brand warmth.

## SEO

- `SEO-001`: Title: `Surprise Gift | Buy from Taobao, Tmall & Chinese Platforms with Help`.
- `SEO-002`: Meta description: `Surprise Gift helps you buy products, gifts, and hard-to-find items from Chinese platforms like Taobao, Tmall, JD.com, Xiaohongshu-inspired shops, and more. Send a link or screenshot on WeChat and get a personal quote.`
- `SEO-003`: Keywords include `buy from Taobao in USA`, `Taobao shopping agent`, `personal shopper China`, `Chinese shopping assistant`, `China gift delivery service`, and `Taobao agent PayPal`.

## Explicit Exclusions

Cart, customer login, on-site ordering, order system, payment API, ecommerce-style product detail page, online customer service system, logistics tracking system, customer management, quote system, multi-admin permissions, complex CMS, backup email contact, and case-study page.

## Acceptance Criteria

- `AC-001`: Users see the positioning and WeChat CTA in the first homepage viewport.
- `AC-002`: Desktop WeChat button hover/focus reveals QR code and WeChat ID.
- `AC-003`: Mobile users can quickly reach contact information and copy the WeChat ID.
- `AC-004`: Admin can upload, replace, delete, sort, and activate/deactivate homepage images.
- `AC-005`: Admin can maintain category title, description, image, order, and status.
- `AC-006`: Public site does not present cart, checkout, order, remittance, currency exchange, or money-transfer platform behavior.
