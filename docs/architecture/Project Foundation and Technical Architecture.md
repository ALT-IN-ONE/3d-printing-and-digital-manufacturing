# Project Foundation and Technical Architecture

**Status:** Version 1.0; overall technical architecture approved on 30 December 2026; pending business decisions remain tracked in the readiness register
**Date:** 30 December 2026 (first draft 20 December 2026)
**Scope:** Phase 1 platform foundation

This document turns the [Software Requirements Specification](<../requirements/3D Printing & Digital Manufacturing Platform SRS.md>) into the approved technical starting point for implementation: architecture, stack, module boundaries, data approach and operational services. Section 10 records confirmed choices and explicitly pending decisions. Plain-language reasons for the choices are in the ALT IN ONE Decision Guide.

**Guiding principle:** spend money only where failure would cost more than the service. Every paid item has a named trigger.

## 1. Recommended foundation

Use a **TypeScript monorepo** containing a Next.js frontend and a NestJS backend. Build the backend as a **modular monolith** backed by one PostgreSQL database. Store files in private S3-compatible object storage rather than in database rows.

A modular monolith gives us one backend application and deployment while keeping business areas separated by explicit module interfaces. It is the right starting point because the team is small, the product has no revenue yet, and requirements will continue to evolve during implementation.

Do not begin with microservices. They would add service deployment, networking, monitoring, distributed transactions, data consistency and incident-response work before the project has a demonstrated scaling need. A well-separated module can still be extracted into a service later if traffic, team ownership or operational isolation makes that worthwhile.

### Architecture rules

**Structure**

1. A module uses another module only through its public interface. A lint check in CI enforces this.
2. One PostgreSQL database, with a clear owning module for every table.
3. Business rules live in the API. The web app displays and collects data; it does not decide prices, permissions or order states.
4. REST APIs documented with OpenAPI. No GraphQL unless a proven client need appears.
5. External providers (payments, email, storage, couriers, hosting) sit behind adapters or standard interfaces such as S3, SQL and Docker.

**Correctness**

6. Changes to money, stock or order state happen together in one database transaction.
7. Money is stored as whole cents in LKR. Times are stored in UTC and shown in `Asia/Colombo`.
8. Payment events, status history, price versions, stock movements and audit records are append-only.
9. Every background job and payment callback is safe to run twice.
10. Database changes are made only through reviewed migrations.

**Security**

11. The server checks permission and record ownership on every protected request. Access is denied by default.
12. Uploaded files are untrusted until checked.
13. Secrets, personal data, private links and file names never go into source code, logs or analytics.

**Scope**

14. Slicing, printer operation, quality inspection and courier handling stay manual in Phase 1, as required by the SRS.
15. A change to a choice in section 2 is recorded in a short decision record.

**Implementation quality**

Every module follows the [contributor coding standards](<../../CONTRIBUTING.md#coding-standards-and-engineering-principles>) and the [implementation plan's developer rules and Definition of Done](<../planning/ALT IN ONE – 3D Printing Platform - Implementation Plan.md#22-rules-every-developer-follows>). Keep code focused and readable, apply SOLID/DRY/KISS where useful, use strict type checks and validated boundaries, and avoid speculative abstractions. PR review and CI must check these expectations alongside functional correctness.

## 2. Recommended technology stack

| Area | Choice | Why |
| --- | --- | --- |
| Frontend | **Next.js (which is React) and TypeScript** | Public and product pages need to be found by search engines. |
| UI styling | **Tailwind CSS** with a small shared component library | Fast, consistent development. |
| 3D preview | **Three.js** through React Three Fiber | Browser preview; format support must pass the proof in section 13. |
| Backend | **NestJS and TypeScript** | Module boundaries suit a modular monolith. |
| API | **REST + OpenAPI** | Testable, documented contracts. |
| Monorepo | **pnpm workspaces + Turborepo** | Shared packages and targeted builds. |
| Database | **PostgreSQL on Neon** | Relational guarantees and affordable point-in-time recovery. |
| ORM | **Prisma** | Type-safe access and reviewed migrations; raw SQL for special constraints. |
| Background jobs | **pg-boss** (queue inside PostgreSQL) | No separate Redis service to pay for. |
| Hosting | **Render**, Singapore, Docker | Always-on API and jobs without managing servers. |
| File storage | **Cloudflare R2** | S3-compatible, private, no download fees. |
| File backup | **Backblaze B2** | Separate company and account, low cost. |
| Payments | **PayHere + direct bank transfer** | Adopted business decision. |
| Transactional email | **Resend** | Simple API; free tier covers early volume. |
| Error monitoring | **Sentry** | Shows failures before customers report them. |
| Uptime monitoring | **Better Stack** | Free tier; alerts when the site is down. |
| Product analytics | **Umami Cloud** | Cookie-free, with custom events for the upload and checkout steps. |
| Testing | **Node test runner + fetch for Phase 02; Vitest/Jest, Supertest and Playwright for later feature testing as needed** | Foundation tests use the built-in runner; add feature-testing tools when the relevant coverage requires them. |
| CI/CD | **GitHub Actions** | Lint, type check, test, build and migration checks. |

Use stable supported versions when implementation starts; do not hard-code major version numbers in this document.

### 2.1 Choices that were compared

**Next.js or plain React.** A plain React app (for example with Vite) is simpler, but search engines and link previews handle it less well. A shop needs that visibility. Next.js runs here as an ordinary Node service. Its server routes must not become a second backend.

**Neon or Supabase.** Both are PostgreSQL. Supabase also supplies sign-in and file storage, which this design already handles in NestJS and R2. Its free projects pause after a week of inactivity and have no automatic backups. Its $25 Pro plan gives daily backups, and point-in-time recovery costs about $100 a month more. Neon allows up to 7 days of point-in-time recovery on its usage-based Launch plan, with a small charge for the stored history. Because Prisma and standard SQL are used, moving later is an ordinary database export and import.

**Cloudflare R2 or Cloudinary.** Cloudinary's free plan limits raw files to 10 MB, which rules it out for 3D models. Use R2 for private files and for public catalogue images, resized when uploaded. Reconsider an image service only if image handling becomes a real burden.

**Render, Vercel or a virtual server.** Vercel's free plan is for non-commercial use only. A virtual server is better value at larger size but needs someone to patch, secure and recover it. Docker images keep that move open.

### 2.2 Free-tier limits and upgrade triggers

Checked 28 December 2026. These are planning values, not contractual promises; confirm current official prices, quotas and commercial terms before purchase or production activation.

| Service | Free limit that matters | Upgrade when |
| --- | --- | --- |
| Render | Free web services sleep after 15 minutes without traffic | Production starts (about $7 per service per month) |
| Neon | Free plan is test-only; point-in-time restore is limited | Move to usage-based Launch before real customer data; budget about $20 initially and review actual usage |
| R2 | 10 GB stored; 1 million writes and 10 million reads a month | Pay per use beyond this |
| Backblaze B2 | Free allowance and usage pricing can change | Pay per current usage; do not depend on a free allowance for recovery |
| Resend | 3,000 emails a month and 100 a day | Regularly above 60 a day (Pro $20 a month) |
| Sentry | 5,000 errors a month; 1 user | The team needs more logins or volume |
| Umami Cloud | 100,000 events a month | Traffic exceeds it |
| GitHub | Protected branches on private repositories need a paid plan | Now, if the repository is private |
| PayHere Lite | No monthly fee; 3.30%; LKR 50,000 per payment and LKR 200,000 per month | Upgrade before card sales reach the monthly limit or when a higher per-payment limit is needed |

An always-running job queue keeps the smallest Neon database awake, using about 183 compute-hours a month. This is above the free 100, so production cannot rely on the free plan.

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
  legal/                  # Working and approved public-policy sources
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

### Working practices

- Use generated IDs internally and readable references such as `ALT-000125` for people.
- Add unique, foreign-key and check constraints; write raw SQL migrations where Prisma cannot express them.
- Prevent overselling with a conditional stock update or row lock, and test two buyers taking the last item.
- Use Neon's pooled connection for application requests and the direct connection for migrations and the job runner.
- Keep the database and API in the same region.
- Change schemas in safe steps: add, fill, switch, then remove later.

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

Start with PayHere Lite. The maximum card amount and monthly threshold are configuration, not code constants. Values checked on PayHere's official fee page on 28 December 2026 were: Lite, 3.30%, LKR 50,000/payment and LKR 200,000/month; Plus, LKR 3,990/month, 2.99%, LKR 250,000/payment and LKR 3,000,000/month; Premium, LKR 9,990/month, 2.69%, LKR 1,000,000/payment with no monthly receiving limit. Re-check before release. Above the configured plan limit, checkout offers bank transfer only; review an upgrade as card volume approaches the monthly limit. Payment fees are a pricing input, not a separately improvised checkout surcharge.

## 7. File storage and retention

Use **Cloudflare R2** as the object store. Keep only file metadata, ownership, hashes, storage keys and retention dates in PostgreSQL.

- Buckets containing customer models and documents must remain private. Public catalogue images go in a separate bucket on a custom domain; the `r2.dev` address is for development only.
- The API authorises each action and issues short-lived signed URLs for direct upload or download.
- Upload to a temporary, quarantined key. Check type, content and actual size on the server, then promote the file.
- Starting limits, all configurable: 100 MB per customer file, 10 files per item, 300 MB per order, 300 MB per staff file; 3MF at most 500 MB and 1,000 entries after unzipping.
- Browser preview starts at 50 MB. Larger or unsupported files use a “Contact us” path and staff-generated dimensions/images; suggest 3MF or binary STL to customers.
- Do not run a virus-scanning server at launch. Instead: strict allow-list, safe XML parsing, no execution of uploads, images re-saved, and staff downloads only on updated computers with antivirus.
- Never send customer-supplied G-code or embedded print settings to a printer.
- Store every design revision under a new immutable key.
- When an order is completed, store a `retention_due_at` value 60 days later for each applicable customer file.
- Use an idempotent scheduled application job to delete due primary and backup objects, record the result, retry failures and respect authorised legal holds. Do not use an age-based R2 lifecycle rule for this deadline, because object age starts at upload.

## 8. Backup and recovery

**Targets:** lose no more than 4 hours of data (RPO) and restore service within 2 hours (RTO). Both must be proven by a timed restore before launch.

| Layer | Method | Kept |
| --- | --- | --- |
| Database, first choice for recovery | Neon point-in-time recovery | 7 days |
| Database, independent copy | Encrypted logical export to B2 about every 4 hours, run from outside the API | 4-hourly for 2 days; daily for 30 days |
| Files | Nightly copy of new objects from R2 to a private B2 bucket with separate keys | Follows the retention rules |

- Treat immutable design-revision keys as revision history, not as a backup. R2 does not support S3 bucket versioning.
- Database exports contain personal data. Encrypt them and keep the decryption key with two named people.
- Set B2's version lifecycle deliberately so deleted customer files do not linger. Test this, and state any safety window in the privacy policy.
- Apply the same access controls, legal holds and deletion deadline to backup copies.
- A restore covers PostgreSQL and object storage together.
- Alert on a failed or missing backup. Test a restore quarterly and before major migrations.

## 9. Domains, email and environment separation

ALT IN ONE already owns `altinone.com`, registered through Porkbun. Before deployment, verify that at least two business-controlled administrators can access the registrar and DNS account, recovery details are current, and the required records can be changed. The confirmed production names are:

| Purpose     | Production name                 |
| ----------- | ------------------------------- |
| Frontend    | `https://3d.altinone.com`     |
| Backend API | `https://api.3d.altinone.com` |

Allow CORS only from approved frontend origins, on both the API and the upload bucket. Sign-in uses secure, HTTP-only cookies. Set the production cookie for `3d.altinone.com` and its subdomains only, so it is never sent to staging. Keep development, staging and production data, storage and secrets separate.

An R2 custom domain requires the domain to be a zone in the same Cloudflare account. The simplest route is to keep the registration at Porkbun and move DNS to Cloudflare. Copy and check every existing DNS record first, so that any current website or email keeps working.

Use two email channels:

- **Business email:** human communication such as `info@altinone.com` and `support@altinone.com`.
- **Transactional email:** automated verification, order, quotation, payment and delivery messages. Use a dedicated sending subdomain such as `notify.3d.altinone.com`, configure SPF/DKIM/DMARC, and allow replies to route to support where appropriate.

Use Resend for transactional email, Umami Cloud for product analytics, Sentry for errors and Better Stack for uptime. Do not send names, email addresses, phone numbers, postal addresses, payment data, customer filenames/content, authentication tokens, signed URLs or tracking links to analytics or monitoring. Strip sensitive query parameters and use a local mail catcher during development. Provider plan limits and data-processing terms must be reviewed before production.

## 10. Decisions and approval status

**G-01 approval record:** Confirmed by the project owner in the project discussion on **30 December 2026**. Approval covers the overall technical architecture, TypeScript monorepo, modular monolith, module rules, Next.js/NestJS and PostgreSQL on Neon with Prisma as the implementation baseline. Production URLs are also confirmed. Mixed-order behavior (O-01) and other explicitly pending business/policy decisions remain open and will be updated after discussion. Technical proofs and release acceptance checks remain required.

| Decision | Recommendation | Status |
| --- | --- | --- |
| Architecture and rules | TypeScript monorepo, modular monolith, rules in section 1 | Confirmed, 30 December 2026 |
| Frontend/backend | Next.js + NestJS | Confirmed, 30 December 2026 |
| Data access | PostgreSQL on Neon + Prisma | Confirmed, 30 December 2026 |
| Hosting | Render, Singapore, two production services; USD 60 monthly infrastructure ceiling | Confirmed; prove in section 13 and re-check price before purchase |
| Object storage and backup | R2, with nightly new-object copy to isolated Backblaze B2 | Confirmed; prove copy, deletion and restore |
| Recovery targets | RPO 4 hours, RTO 2 hours, 7-day point-in-time recovery, 4-hourly copies for 2 days and daily copies for 30 days | Confirmed; prove by timed restore |
| Mixed orders | One quote-gated payment and one dispatch after every item is ready | Confirm `O-01` with operations |
| Email, monitoring, analytics | Resend, Sentry, Better Stack, Umami Cloud | Confirmed; redact sensitive data and re-check plan terms |
| Production URLs | `3d.altinone.com` and `api.3d.altinone.com` | Confirmed, 30 December 2026; DNS access/setup remains an operational task under G-07 |
| Customer sign-in | Email/password and Google, with the rules in section 12 | Confirmed |
| Monthly spending ceiling | USD 60, excluding payment fees and GitHub seats | Confirmed |

The SRS decisions remain authoritative for printer and material scope, file formats, full payment, couriers, 60-day retention and single shipment. D-014 still needs the refund-policy cases and D-015 the minimum printing fees. If an adopted direction changes, update the decision record, SRS and this document in the same pull request.

## 11. Runtime, hosting and cost

| Environment | Web and API | Database | Files | Email |
| --- | --- | --- | --- | --- |
| Local | Docker Compose | Local PostgreSQL | Local S3-compatible store | Mail catcher |
| Staging | Render free services plus one five-minute cron task | Neon free | Separate R2 bucket | Resend, test addresses only |
| Production | Two Render Starter services | Neon Launch | Private and public R2 buckets | Resend |

- In production, background jobs run inside the always-on API service, with code structured so a separate worker can be added. In staging, one Render cron task runs queued email, stock-release and retention work every five minutes using the API image with a task command. Never point both schedulers at the same environment.
- Free staging services sleep, so interactive requests and callbacks can be delayed. The cron task must use database-backed state, run once and exit; every handler must be idempotent. Checkout also validates reservation expiry synchronously.
- Plan on about USD 34 a month initially (approximately USD 14 hosting plus a USD 20 database usage budget), but Neon Launch is usage-based and all provider prices must be checked before purchase. PayHere fees and GitHub seats are extra.

**Growing later, in this order:** larger API instance; separate background worker; more web or API instances; paid email and monitoring; longer database recovery window; a managed virtual server or larger platform if the bills justify it. None of these requires redesigning the application.

## 12. Sign-in and security

- One customer account per verified email, with email/password and Google sign-in.
- Identify Google users by the `sub` claim.
- Link automatically only when the existing email is verified and Google is authoritative for it (`@gmail.com`, or `email_verified` with `hd`). Otherwise verify with our own email first.
- If an existing account was never verified, remove its password and sessions before linking.
- Different emails are linked only by a signed-in customer who confirms it. Notify the customer of every new sign-in method.
- Normalize an email only by trimming surrounding whitespace and comparing letter case-insensitively; do not apply provider-specific dot or alias rewriting.
- Google sign-in never claims guest orders without the FR-017 confirmation.
- Staff accounts do not use automatic linking. Administrator and finance accounts use a second sign-in factor.
- Hash passwords with Argon2, keep sessions on the server, and rate-limit sign-in, verification and upload requests.

## 13. Prove these before relying on them

Do these in implementation Phases 03 and 04. A failed proof changes the choice before features depend on it.

| Proof | Passes when |
| --- | --- |
| Deploy web and API to Render with Neon | A merge to `dev` reaches staging; a migration runs; pages and API respond within SRS targets from Sri Lanka |
| Background jobs | A scheduled job runs, retries after failure and does not run twice; memory stays within the instance size |
| Large upload | A 100 MB file uploads from a phone to R2 with progress; an oversized or disguised file is rejected |
| 3D preview | Binary STL, text STL, OBJ and a multi-part Bambu Studio 3MF preview, or fall back cleanly |
| Google sign-in | All linking cases in section 12 behave correctly, including the early-registration attack |
| PayHere sandbox | A verified callback updates the payment once; forged and repeated callbacks change nothing |
| Email | Messages from the sending subdomain pass SPF, DKIM and DMARC and reach the inbox |
| Recovery | A database and a file are restored within the targets |
| Backup deletion | A due file is removed from R2 and B2, including versions according to the configured lifecycle; any safety window matches the Privacy Policy |
| Branch protection | A direct push to `main` and to `dev` is rejected |

## References

- [Next.js documentation](https://nextjs.org/docs)
- [NestJS modules](https://docs.nestjs.com/modules)
- [Prisma ORM documentation](https://www.prisma.io/docs/orm)
- [Cloudflare R2 S3 API compatibility](https://developers.cloudflare.com/r2/api/s3/api/)
- [Cloudflare R2 public buckets and custom domains](https://developers.cloudflare.com/r2/buckets/public-buckets/)
- [Cloudflare R2 presigned URLs](https://developers.cloudflare.com/r2/api/s3/presigned-urls/)
- [Supabase pricing](https://supabase.com/pricing)
- [Vercel fair use guidelines](https://vercel.com/docs/limits/fair-use-guidelines)
- [Render free services](https://render.com/free)
- [Render regions](https://render.com/docs/regions)
- [Neon plans and point-in-time restore windows](https://neon.com/docs/introduction/plans)
- [Google OpenID Connect claims and identity guidance](https://developers.google.com/identity/openid-connect/openid-connect)
- [Backblaze B2 lifecycle rules and file versions](https://www.backblaze.com/docs/cloud-storage-lifecycle-rules)
- [GitHub protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [PayHere Checkout API](https://support.payhere.lk/api-&-mobile-sdk/checkout-api)
- [PayHere fees and plan limits](https://payhere.lk/fees/)
