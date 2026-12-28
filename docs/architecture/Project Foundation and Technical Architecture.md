# Project Foundation and Technical Architecture

**Status:** Proposed for team approval
**Date:** 20 December 2026
**Scope:** Phase 1 platform foundation

This document turns the [Software Requirements Specification](<../requirements/3D Printing & Digital Manufacturing Platform SRS.md>) into a practical technical direction. The team should use it to confirm the architecture, stack, module boundaries, data approach and operational services before implementation begins.

## 1. Recommended foundation

Use a **TypeScript monorepo** containing a Next.js frontend and a NestJS backend. Build the backend as a **modular monolith** backed by one PostgreSQL database. Store files in private S3-compatible object storage rather than in database rows.

A modular monolith gives us one backend application and deployment while keeping business areas separated by explicit module interfaces. It is the right starting point because the team is small, the product has no revenue yet, and requirements will continue to evolve during implementation.

Do not begin with microservices. They would add service deployment, networking, monitoring, distributed transactions, data consistency and incident-response work before the project has a demonstrated scaling need. A well-separated module can still be extracted into a service later if traffic, team ownership or operational isolation makes that worthwhile.

### Architecture rules

- Modules may use another module only through its public application interface; they must not reach into another module's internal services.
- Keep one PostgreSQL database initially, but make table ownership clear by module.
- Use database transactions for operations that change money, stock or order state together.
- Isolate external providers behind adapters so PayHere, email, storage or courier providers can be replaced.
- Use REST APIs documented with OpenAPI. Do not add GraphQL unless a proven client need appears.
- Keep slicing, printer operation, quality inspection and courier handling manual in Phase 1, as required by the SRS.

## 2. Recommended technology stack

| Area                | Recommendation                                                                     | Why                                                                                                                                                             |
| ------------------- | ---------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend            | **Next.js, React and TypeScript**                                            | Supports SEO-friendly public pages and interactive customer/admin interfaces in one mature framework. TypeScript can be shared with the backend.                |
| UI styling          | **Tailwind CSS** with a small shared component library                       | Fast, consistent UI development without committing to a large design system too early.                                                                          |
| 3D preview          | **Three.js**, preferably through React Three Fiber                           | Browser-based STL/OBJ/3MF preview can be added without coupling preview code to manufacturing logic. Format support must be verified during a proof of concept. |
| Backend             | **NestJS and TypeScript**                                                    | NestJS feature modules, dependency injection and explicit exports fit a modular monolith and keep boundaries visible.                                           |
| API                 | **REST + OpenAPI**                                                           | Simple integration model, testable contracts and generated API documentation.                                                                                   |
| Monorepo            | **pnpm workspaces + Turborepo**                                              | Fast installs, shared packages and targeted build/test tasks without combining the frontend and backend into one runtime.                                       |
| Database            | **PostgreSQL**                                                               | Strong relational constraints, transactions, indexing and joins for orders, payments, inventory and manufacturing records.                                      |
| ORM                 | **Prisma**                                                                   | Type-safe database access, reviewed migrations and productive TypeScript development. Raw SQL remains available for complex reporting or constraints.           |
| File storage        | **Cloudflare R2** through its S3-compatible API                              | Private buckets and short-lived signed upload/download URLs fit customer models, drawings, previews and documents while keeping the application portable.       |
| Payments            | **PayHere + direct bank transfer**                                           | Matches the adopted business decision. PayHere callbacks must be authenticated and processed idempotently; transfers require staff verification.                |
| Transactional email | **Resend**, behind an email-provider interface                               | Suitable for verification, quotation, order and payment messages without coupling business workflows to one provider.                                           |
| Monitoring          | **Sentry or equivalent**                                                     | Captures frontend/backend errors and release regressions before customers report them.                                                                          |
| Product analytics   | **Google Analytics 4**, or **Plausible/Umami** if privacy is preferred | Measures traffic, product interest, upload funnel and checkout conversion. Never send customer model names, file contents or sensitive order data.              |
| Testing             | **Vitest/Jest, Supertest and Playwright**                                    | Covers unit, API integration and critical end-to-end customer/staff workflows.                                                                                  |
| CI/CD               | **GitHub Actions**                                                           | Runs linting, type checks, tests, builds and migration checks for pull requests and deployments.                                                                |

Use stable supported versions when implementation starts; do not hard-code major version numbers in this decision document.

## 3. Monorepo structure

```text
apps/
  web/                    # Public site, customer portal and staff UI
  api/                    # NestJS modular-monolith API
    src/modules/          # Business modules listed below
packages/
  api-contracts/          # Shared request/response types and generated client
  database/               # Prisma schema, migrations and database client
  ui/                     # Shared UI components
  config/                 # Shared lint, TypeScript and test configuration
docs/
  architecture/
  api/
  database/
```

Do not create a shared package for general business logic. Business rules should live in the module that owns them; shared packages are for stable technical contracts and tooling.

## 4. Backend modules

| Module                 | Responsibility                                                                                        |
| ---------------------- | ----------------------------------------------------------------------------------------------------- |
| Identity & Access      | Customer/staff accounts, email/password and Google authentication, verified-email account linking, sessions, roles and permissions |
| Customers              | Profiles, addresses, guest customers and verified guest-order claims                                  |
| Catalogue              | Services, retail products, variants, SKUs, categories, product images and price history               |
| Cart & Checkout        | Guest/account carts, checkout validation, product availability and order creation                     |
| Orders                 | Shared order and order-item lifecycle, status history, cancellation and readiness rules               |
| Files & Design         | Private uploads, design versions, previews, retention, approvals and CAD/reverse-engineering workflow |
| Pricing & Quotations   | Estimates, configurable cost rules, quotation versions, item pricing and acceptance                   |
| Manufacturing          | Printer capabilities, print jobs, print attempts, material consumption and quality inspection         |
| Inventory              | Separate production/product stock, reservations and append-only stock movements                       |
| Payments               | PayHere transactions, bank-transfer verification, payment events and exceptional refunds              |
| Fulfilment & Shipping  | Product picking/packing, the single-shipment readiness gate, couriers and tracking                    |
| Notifications          | Transactional email templates, delivery attempts and notification history                             |
| Administration & Audit | Settings, operational dashboards, reports and protected audit history                                 |

These are code boundaries, not separate deployments. A module may contain multiple use cases and controllers.

## 5. Database approach

PostgreSQL is the primary system of record. The schema should be normalized around the entities already identified in the SRS, including `Order`, `OrderItem`, `DesignVersion`, `Quotation`, `Payment`, `PrintJob`, `PrintAttempt`, `InventoryMovement` and `Delivery`.

Important rules must be enforced in both application logic and database constraints where practical:

- An order contains one or more `SERVICE` or `PRODUCT` items.
- Only service items may own designs, quotations and print jobs.
- A print job may have many attempts; failed attempts are preserved.
- Product-price versions, payment-status events, order-status history and stock movements are append-only in normal operation.
- Production-material stock and saleable-product stock have different purposes and balances.
- Full verified payment is required before manufacturing or product fulfilment begins.
- An order has at most one shipment in Phase 1.

### Why not MongoDB as the primary database?

The platform is dominated by connected, transactional records rather than independent documents. Foreign keys, unique and check constraints, multi-row transactions and reliable joins help prevent an order, payment, reservation or stock balance from becoming inconsistent. MongoDB could later serve a specific independent workload, but using it as the main system of record would move important relationship enforcement into application code without a clear Phase 1 benefit.

## 6. Mixed orders and the single-shipment rule

Phase 1 may allow one order to contain both ready-made products and custom service items. The following rule is final unless the business changes the one-shipment decision:

> **The order cannot be dispatched until every product item is picked and every service item has completed manufacturing and passed quality inspection.**

Implementation requirements:

- Show a clear checkout warning that all items will ship together and custom work may extend the delivery date.
- Reserve saleable product stock during checkout for a short configurable period; confirm the reservation after verified payment.
- Hold paid product stock while custom items are being completed.
- Calculate `READY_FOR_DISPATCH` from all item readiness states; staff must not bypass the gate without an authorized, audited exception.
- If a customer later needs split delivery, staff should create a separate order or follow a formally approved exception process. Do not silently create a second shipment.

If holding paid stock becomes an operational problem, the simplest future policy is to prevent mixed carts rather than weaken inventory or shipment records.

**Proposed Phase 1 payment sequence (`O-01`, pending operations approval):** a product-only order may proceed directly to checkout. An order containing any service item remains a draft until staff issue the service quotation and the customer approves it. Immediately before the single checkout, the system revalidates product prices and stock, calculates one final order total, and then collects full payment for the whole order. Product fulfilment and manufacturing begin only after that payment is verified. This avoids partial-payment and split-order complexity while preserving one order and one shipment.

## 7. File storage and retention

Use **Cloudflare R2** as the default object store. Keep only file metadata, ownership, hashes, storage keys and retention dates in PostgreSQL.

- Buckets containing customer models and documents must remain private.
- The API should authorize each action and issue short-lived signed URLs for direct upload or download.
- Validate extension, MIME type, file signature and size; add malware scanning before staff download where practical.
- Store every design revision under a new immutable key rather than overwriting it.
- When an order is completed, store a `retention_due_at` value 60 days later for each applicable customer file.
- Use an idempotent scheduled application job to delete due primary and backup objects, record the result, retry failures and respect authorized legal holds. Do not use an age-based R2 lifecycle rule for this business deadline because object age starts at upload and may expire a file while its order is still active.

**Cloudinary** is useful for transforming and delivering public catalogue/portfolio images, but it is not recommended as the primary store for confidential CAD files. **Supabase Storage** is also capable, but it is most attractive when the project adopts the broader Supabase platform; otherwise R2 keeps the storage boundary simpler and S3-compatible.

## 8. Backup and recovery

- Use managed PostgreSQL with automated daily backups and point-in-time recovery when the selected plan supports it.
- Target at least 30 days of database backup retention for production.
- Keep an encrypted periodic logical backup in a separate provider/account so one provider failure or deletion does not remove every copy.
- Treat immutable design-revision keys as revision history, not as a backup. Cloudflare R2 does not support S3 bucket versioning.
- Copy important file objects to a separate restricted backup bucket, account or provider. Preserve their keys, hashes and retention metadata so a missing or corrupt primary object can be restored.
- Apply the same access controls, legal holds and 60-day post-completion deletion deadline to backup copies. A backup must not become a way to retain customer files beyond the approved period.
- Database backups contain file metadata but not R2 object bodies, so restore procedures must cover PostgreSQL and object storage together.
- Test a restore at least quarterly and before major database migrations.
- Record the final recovery point objective (RPO) and recovery time objective (RTO) before production launch.

## 9. Domains, email and environment separation

ALT IN ONE already owns `altinone.com`, registered through Porkbun. Before deployment, verify that at least two business-controlled administrators can access the registrar and DNS account, recovery details are current, and the required records can be changed. The proposed public names are:

| Purpose     | Production name                 |
| ----------- | ------------------------------- |
| Frontend    | `https://3d.altinone.com`     |
| Backend API | `https://api.3d.altinone.com` |

Allow CORS only from approved frontend origins, use secure HTTP-only cookies if cookie authentication is selected, and keep development/staging data and storage separate from production.

Use two email channels:

- **Business email:** human communication such as `info@altinone.com` and `support@altinone.com`.
- **Transactional email:** automated verification, order, quotation, payment and delivery messages. Use a dedicated sending subdomain such as `notify.3d.altinone.com`, configure SPF/DKIM/DMARC, and allow replies to route to support where appropriate.

## 10. Decisions for team approval

| Decision         | Recommendation                                                       | Status                                 |
| ---------------- | -------------------------------------------------------------------- | -------------------------------------- |
| Architecture     | TypeScript monorepo with a modular-monolith backend                  | Approve before scaffolding             |
| Frontend/backend | Next.js + NestJS                                                     | Approve before scaffolding             |
| Data access      | PostgreSQL + Prisma                                                  | Approve before schema design           |
| Object storage   | Cloudflare R2 for private files                                      | Approve before upload proof of concept |
| Mixed orders     | One quote-gated payment and one dispatch after every item is ready    | Confirm `O-01` with operations         |
| Email            | Business mail separated from Resend-based transactional mail         | Confirm domains and provider account   |
| Production URLs  | `3d.altinone.com` and `api.3d.altinone.com`                      | Parent domain owned; verify shared DNS access before deployment |
| Customer sign-in | Email/password and Google sign-in; the same verified normalized email resolves to one customer account, with explicit authentication required for cross-email linking | Confirmed `O-12`; implement in Phases 04/05 |
| Backups          | Database recovery plus a separate, retention-aware object copy       | Confirm backup target and hosting cost |

The existing SRS decisions remain authoritative for printer/material scope, supported file formats, full payment, couriers, 60-day file retention and single shipment. D-014 adopts cancellation requests but still needs the detailed refund-policy matrix, and D-015 still needs minimum-printing-fee values. If the team changes an adopted direction, update the decision record, SRS and this document in the same pull request.

## References

- [Next.js documentation](https://nextjs.org/docs)
- [NestJS modules](https://docs.nestjs.com/modules)
- [Prisma ORM documentation](https://www.prisma.io/docs/orm)
- [Cloudflare R2 S3 compatibility](https://developers.cloudflare.com/r2/get-started/s3/)
- [Cloudflare R2 S3 API compatibility](https://developers.cloudflare.com/r2/api/s3/api/)
- [Cloudflare R2 object lifecycles](https://developers.cloudflare.com/r2/buckets/object-lifecycles/)
- [Cloudflare R2 presigned URLs](https://developers.cloudflare.com/r2/api/s3/presigned-urls/)
