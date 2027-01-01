# ALT IN ONE – 3D Printing Platform Implementation Plan

**Status:** Draft for team approval
**Prepared:** 27 December 2026
**Readiness and engineering guidance updated:** 30 December 2026
**Scope:** Release 1 (SRS Phase 1: digital manufacturing services and retail shop)
**Duration:** 15 weeks, 30 implementation phases (28 December 2026 to 9 April 2027)

**Source documents**

- Software Requirements Specification (SRS), version 1.1. It is authoritative for requirements.
- Project Foundation and Technical Architecture (current version). Overall architecture and stack are approved under G-01 as of 30 December 2026; individually pending business decisions remain open.
- Project Execution Plan. It provides the delivery method, work breakdown and quality approach.
- Adopted business directions D-001 to D-015; D-014 cancellation/refund details and D-015 minimum-printing-fee values are still pending.
- `CONTRIBUTING.md`. It is authoritative for branch and pull-request workflow.
- [Implementation Readiness Register](<../decisions/Implementation Readiness Register.md>). It is the working source for unresolved decisions, conflicts, assumptions and external prerequisites.
- [Sri Lankan Legal and Regulatory Readiness](<../decisions/Sri Lankan Legal and Regulatory Readiness.md>). It is the working checklist for legal and accounting review, not legal advice.

---

## 1. How to use this plan

A **phase** here is half a working week (2.5 days). Phase A of each week runs from Monday to Wednesday midday, and Phase B from Wednesday midday to Friday.

To avoid confusion with the other documents, **Release 1** means the SRS "Phase 1" product. **Phase 01 to Phase 30** are the half-week units in this plan.

Every phase has a goal, tasks, the requirements it covers and a "Done when" check. A phase is not finished until that check passes on the named environment.

### 1.1 Planning assumptions

These are assumptions, not confirmed facts. Re-plan if any of them is wrong.

| Assumption | Effect if wrong |
| --- | --- |
| About 3 developers work full time (backend-leaning, frontend-leaning, and full-stack/platform). | With fewer people, the dates will not hold. Re-estimate after Phase 04. |
| A product owner is available within one working day for decisions. | Phases wait on business rules. |
| An operator can provide printer, pricing and workflow knowledge. | Pricing and manufacturing screens will be guesses. |
| The Bambu Lab X2D Combo is on site before Phase 29. | The physical dry run and pricing calibration move. |

**Schedule warning.** The scope is large for 15 weeks and the plan has no spare phases. Delivery dates are flexible; re-plan when actual capacity or technical findings change. Section 8 lists optional scope that can be deferred first.

### 1.2 What can start while decisions are pending

Start Phase 01 and the Phase 02 technical foundation now. G-01 overall architecture approval was recorded on 30 December 2026. Mixed orders (O-01) and other pending business decisions can be discussed alongside foundation work; settle each before finalizing the behavior that depends on it.

| Work | When it can start | Decision or input to respect |
| --- | --- | --- |
| Backlog, requirement mapping, wireframes, account ownership and policy drafting | Now | Assign owners/dates for open decisions; drafts and mock values are not public policies or production data. |
| Phase 02 workspace, web/API skeletons, local services, shared tooling and CI | Now; G-01 is confirmed | Implement the documented module boundaries and contributor standards. |
| Phase 03 staging, health checks, API conventions, redacted logging, outbox and job infrastructure | After the foundation is available | External account access is needed for deployment; local work can use adapters and test fixtures. |
| Phase 04 upload, preview and PayHere sandbox proofs | After the required local/staging setup | Run these while O-01/O-02 are discussed; finalize affected order/quotation schemas and state machines after those decisions. |
| Phase 05 customer authentication and Phase 06 permissions/audit | After identity contracts and required infrastructure are ready | O-12 is confirmed. Configure Google credentials before testing Google sign-in; apply the documented linking rules. |
| File lifecycle and request/preview behavior | Follow Phases 08/09 | Confirm O-07 retention edge cases and O-10 units before finalizing their behavior. |
| Pricing, quotations, reservations, checkout and cancellation | Follow their scheduled phases | Settle O-03/O-04/D-015 before pricing calibration, O-09/O-13 before quotations, O-06 before reservations, O-05 before delivery pricing and D-014 before refund behavior. Bank-transfer reservation duration is confirmed in A-09; remaining O-06 cases still need a decision. |
| Public policy publication and production launch | After their acceptance gates pass | Legal drafts, payment approval, real prices/stock, printer calibration and tested recovery must be complete as required by sections 5 and 7. |

When a decision changes, update its readiness-register entry, the affected requirements, architecture, phase tasks and acceptance checks together. Track any code/schema impact in the backlog. Do not encode a proposal as a final rule merely to keep implementation moving.

---

## 2. Technical baseline

| Area | Choice |
| --- | --- |
| Repository | TypeScript monorepo, pnpm workspaces and Turborepo |
| Frontend | Next.js, React, Tailwind CSS (`apps/web`) |
| Backend | NestJS modular monolith, REST and OpenAPI (`apps/api`) |
| Database | PostgreSQL on Neon (Free for test; Launch before real data) with Prisma |
| Files | Private Cloudflare R2 buckets with short-lived signed URLs |
| Hosting | Docker on Render Singapore; separate web and API/job services in production |
| File backup | Private Backblaze B2 under separate credentials |
| Payments | PayHere Lite initially and manually verified bank transfer |
| Email | Resend behind an email-provider interface |
| Background jobs | PostgreSQL-backed queue (for example pg-boss), so no Redis is needed at launch |
| 3D preview | Three.js through React Three Fiber |
| Testing | Node test runner + fetch for Phase 02; Vitest/Jest, Supertest and Playwright for later feature testing as needed |
| CI/CD and monitoring | GitHub Actions, Sentry, Better Stack and Umami Cloud |
| Local development | Docker Compose: PostgreSQL, an S3-compatible store and a mail catcher |

### 2.1 Repository layout

```text
apps/
  web/                  # Public site, customer portal, staff UI
  api/
    src/modules/        # identity, customers, catalogue, cart-checkout, orders,
                        # files-design, pricing-quotations, manufacturing,
                        # inventory, payments, fulfilment-shipping,
                        # notifications, admin-audit
packages/
  api-contracts/        # Shared types and generated API client
  database/             # Prisma schema, migrations, client
  ui/                   # Shared UI components
  config/               # Lint, TypeScript and test configuration
docs/
  architecture/  api/  database/  decisions/  runbooks/
```

### 2.2 Rules every developer follows

1. A module calls another module only through its public interface.
2. Money is stored as integer cents in LKR. Never use floating point for money.
3. Times are stored in UTC and shown in `Asia/Colombo`.
4. Changes to money, stock or order state happen in one database transaction.
5. Stock movements, payment events, status history, price versions and audit records are append-only.
6. Order status, item status and payment status are separate fields. Each has one state machine, in one place.
7. Every protected endpoint checks both permission and record ownership on the server.
8. External providers sit behind adapters. Emails and other side effects go through an outbox, so a provider outage cannot roll back or lose an order.
9. Product items can never own designs, quotations or print jobs. Enforce this in code and with database constraints.
10. Follow the [coding standards in CONTRIBUTING.md](<../../CONTRIBUTING.md#coding-standards-and-engineering-principles>) in every phase. Use meaningful names, focused functions/components and explicit responsibilities. Apply SOLID, DRY, KISS and separation of concerns where they improve clarity; avoid speculative features, abstractions and dependencies.
11. Keep controllers and UI components focused on transport/display; put authoritative business rules in the owning API use case or service. Share stable contracts and technical tooling without duplicating domain rules across the web app and API.
12. Enable strict TypeScript checks. Validate external data at entry points, handle failures explicitly, and keep logs free of secrets and private data. Use reviewed migrations, database constraints and idempotent handlers for consistency.
13. Keep changes small and reviewable. Document important tradeoffs and follow-up work with an owner; remove obsolete code and temporary debugging before merge. Record unresolved policy dependencies by decision ID.

### 2.3 Definition of Done

- Code is reviewed by another developer and merged through a pull request.
- Formatting, lint, strict type checking, relevant tests and build checks pass. Review checks readability, module boundaries, security and unnecessary complexity as well as functionality.
- Unit tests cover business rules, and API tests cover new endpoints including the "not allowed" cases.
- Target about 80% coverage on pricing, authentication, payments, inventory and order state.
- Database changes ship as reviewed migrations.
- OpenAPI, the traceability matrix and relevant docs are updated.
- The feature works on staging (from Phase 03) and on a mobile-width screen.
- No secrets, unexplained check suppressions, obsolete code or temporary debugging remain. Any deliberately deferred work has a tracked issue/decision and owner; required behavior is not silently deferred.

### 2.4 Branching and environments

Follow `CONTRIBUTING.md`: create each short-lived feature branch from the latest `dev`, merge it back into `dev` through an approved pull request, and never merge a feature branch directly into `main`. When `dev` is stable and verified, open a separate pull request from `dev` to `main`.

For deployment, a merge to `dev` deploys to staging (`staging-3d.altinone.com`). The `main` branch contains production-ready code; a tagged release from `main`, with manual approval, deploys to production (`3d.altinone.com` and `api.3d.altinone.com`). Local or pull-request environments are used for development. Development, staging and production use separate databases, buckets and secrets.

---

## 3. Settle these before they block work

The [Implementation Readiness Register](<../decisions/Implementation Readiness Register.md>) consolidates all readiness items found across the project documents. The tables below are the implementation schedule's short view; keep them aligned with the register.

### 3.1 Remaining conflicts in the source documents

None currently. Overall technical architecture approval is recorded under G-01. Mixed orders and other pending decisions remain explicitly identified in the decision schedule.

### 3.2 Decision schedule

Rows marked confirmed in the [Implementation Readiness Register](<../decisions/Implementation Readiness Register.md>) are implementation baselines. Other rows remain proposals and must be confirmed or changed by the phase shown. A later real-world change requires an explicit decision update and corresponding document changes.

| ID | Question | Proposed default | Needed by |
| --- | --- | --- | --- |
| O-01 | How is an order with both custom prints and products paid, when prints need a quotation first? | One order, one payment. The customer can add products to a quoted order before paying. If that is too much for launch, do not allow mixed orders. | Phase 04 |
| O-02 | How is an estimate produced when slicing is manual? | Preliminary estimate from model volume, material density and a configurable fill factor. Staff slice and enter real grams and hours for the quotation. | Phase 04 |
| O-03 | How does investor cost recovery enter the price? Is it on top of printer wear, which may recover the printer cost twice? | Wear covers maintenance and replacement. Investor recovery is an allocation out of profit that stops at the agreed amount. It is not a separate customer charge. | Phase 13 |
| O-04 | Pricing inputs: electricity tariff, power draw, cost per gram, printer price and life, labour rates, margin, failure allowance, minimum fee per material. | Product owner supplies a spreadsheet. | Phase 13 |
| O-05 | How are delivery charges calculated? | Configurable table by courier, weight band and area. Collection is free. | Phase 17 |
| O-06 | How long is shop stock reserved? | 30 minutes for PayHere, 48 hours for bank transfer. | Phase 16 |
| O-07 | What happens to files on cancelled, rejected or unverified requests? | Delete 60 days after closure. Delete unverified guest uploads after 48 hours. Keep approval records and file hashes. | Phase 08 |
| O-08 | Upload limits | **Confirmed:** 100 MB/customer file, 10 files/item, 300 MB/order, 300 MB/staff file, 50 MB browser preview; expanded 3MF 500 MB/1,000 entries. All configurable. | Phase 08 |
| O-09 | Quotation validity | 14 days. | Phase 14 |
| O-10 | Do STL and OBJ files use millimetres? These formats do not reliably state units. | Assume mm, show the dimensions and ask the customer to confirm. | Phase 09 |
| O-11 | Hosting for web and API | **Confirmed:** Docker on Render Singapore. Staging uses free web/API services and one five-minute cron task; production uses always-on web and API/job services. Monthly infrastructure ceiling USD 60. | Phase 01/03 |
| O-12 | Customer sign-in and account linking | **Confirmed:** email/password plus Google keyed by `sub`, with the authority, verification, unverified-account invalidation, notification, guest-order and staff restrictions in the SRS and architecture. | Phases 04/05 |
| O-13 | Tax on quotations and receipts | Confirm with an accountant. | Phase 14 |
| O-14 | Database recovery plan | **Confirmed:** Neon Launch before real data, seven-day PITR, encrypted exports every four hours, 2-day four-hourly/30-day daily retention, RPO 4 hours and RTO 2 hours. | Phase 03/27 |
| O-15 | Separate object backup | **Confirmed:** nightly R2-to-private-B2 copy with separate credentials, hash checks, quarterly restore and retention-aware version deletion. | Design before Phase 08; operate by Phase 27 |
| O-16 | Email, analytics and monitoring | **Confirmed:** Resend, Umami Cloud, Sentry and Better Stack, with `notify.3d.altinone.com`, SPF/DKIM/DMARC and strict sensitive-data exclusions. | Phase 03/07 |
| O-17 | Unsafe uploads | **Confirmed:** quarantined allow-list/content checks and controlled staff handling; no dedicated ClamAV service at launch; never print customer G-code/settings. | Phase 08 |
| O-18 | Launch load and service levels | **Confirmed:** 100 simultaneous browsers, five concurrent 100 MB uploads, 20 orders/day, 99.5% availability, named alert thresholds and Mon-Sat support hours. | Phase 28 |

Each short row above is only a schedule pointer. The [Implementation Readiness Register](<../decisions/Implementation Readiness Register.md>) contains the complete situation, “what if” scenarios, current position, confirmation status and affected implementation work.

---

## 4. Timeline and milestones

| Week | Dates | Phase A (Mon–Wed) | Phase B (Wed–Fri) |
| --- | --- | --- | --- |
| 1 | 28 Dec – 1 Jan | 01 Kickoff and decisions | 02 Monorepo and CI |
| 2 | 4 – 8 Jan | 03 Staging and platform basics | 04 Domain design and proofs of concept |
| 3 | 11 – 15 Jan | 05 Customer accounts | 06 Roles, staff and audit |
| 4 | 18 – 22 Jan | 07 Public website | 08 Secure file uploads |
| 5 | 25 – 29 Jan | 09 Service requests and guests | 10 Order management and tracking |
| 6 | 1 – 5 Feb | 11 Design versions | 12 3D preview and approval |
| 7 | 8 – 12 Feb | 13 Pricing engine | 14 Quotations |
| 8 | 15 – 19 Feb | 15 Product catalogue | 16 Saleable inventory |
| 9 | 22 – 26 Feb | 17 Cart and checkout | 18 PayHere |
| 10 | 1 – 5 Mar | 19 Bank transfer and cancellation | 20 Printers and material stock |
| 11 | 8 – 12 Mar | 21 Print jobs | 22 Attempts and consumption |
| 12 | 15 – 19 Mar | 23 Quality inspection | 24 Fulfilment and dispatch gate |
| 13 | 22 – 26 Mar | 25 Delivery and completion | 26 Dashboard and reports |
| 14 | 29 Mar – 2 Apr | 27 Retention and recovery | 28 Security and performance |
| 15 | 5 – 9 Apr | 29 Acceptance testing | 30 Go-live |

| Milestone | After phase | What can be demonstrated on staging |
| --- | --- | --- |
| M1 Foundation ready | 04 | Deploy pipeline, approved data model, proven uploads, preview and payment sandbox |
| M2 Request received | 10 | Guest or customer submits a request; staff manage it; customer tracks it |
| M3 Quote approved | 14 | Design approval and quotation approval |
| M4 Money in | 19 | Service and shop orders paid by PayHere or bank transfer |
| M5 Full lifecycle | 25 | Manufacturing, inspection, fulfilment, dispatch and completion |
| M6 Release candidate | 28 | Hardened system with tested restore |
| M7 Live | 30 | Production in use |

---

## 5. Phase-by-phase plan

### Phase 01 — Kickoff, decisions and external accounts
**Week 1A** · **Goal:** Remove blockers that have long lead times.

This phase combines planning and practical setup: record the technical direction, assign people and decision dates, verify access to business accounts, prepare sandbox access and gather business inputs. It does not require the complete application or finished public policies. Draft policies now from confirmed decisions, then revise them as features and provider settings are implemented. Before Phase 07 publication, check that every statement matches the behavior actually available to customers.

- Review the adopted SRS and delivery plan, and assign owners for any remaining scope or schedule questions.
- Use the overall architecture approved under G-01 on 30 December 2026 (architecture section 10). Production URLs are confirmed; schedule DNS setup separately. Discuss O-01 and other pending decisions before their affected implementation work, and record later changes in all affected documents.
- Record the confirmed O-11 hosting budget/owners and schedule owners for unresolved decisions.
- Create the separate PayHere sandbox account and collect the business/bank documents required for the live application. Do not submit the production website/domain for live approval until the real catalogue, contact details and approved policies are public in Phase 07.
- Record that `altinone.com` is owned through Porkbun, verify business-controlled registrar/DNS access and recovery contacts, and create GitHub, Cloudflare, database, Resend and Sentry accounts under business ownership.
- Ask the product owner for pricing inputs (O-04) and confirm the printer delivery date.
- Create the backlog, risk register, traceability matrix (seeded from Appendix A) and the first decision records.
- Name an owner for each module and for release approval.
- Assign owners to the Terms and Privacy drafts; retain unresolved placeholders and link policy-dependent decisions to their affected phases. Final legal wording and production verification are later acceptance tasks.

**Requirements:** Project setup; NFR-040 started.
**Done when:** Approvals are recorded, accounts exist, and every open decision has an owner and date.

### Phase 02 — Monorepo, local environment and CI
**Week 1B** · **Goal:** Any developer can run the whole system with one command.

- **Platform:** Create the pnpm and Turborepo workspace, shared lint/format configuration, strict TypeScript settings and Docker Compose services. Document supported runtime/package-manager versions and commit the lockfile for reproducible installs.
- **Backend:** Scaffold NestJS with the thirteen module folders, configuration validation and a health endpoint.
- **Frontend:** Scaffold Next.js with Tailwind, the shared UI package and layouts for public, customer and staff areas.
- **CI:** On every pull request run lint, type check, tests, build and dependency audit. Protect both `dev` and `main`; require feature pull requests to target `dev` and release pull requests to flow from `dev` to `main`.

**Requirements:** NFR-020, NFR-034, NFR-039.
**Done when:** A fresh clone runs locally from the README, and a failing test blocks a merge.

**Initial acceptance verified: 31 December 2026 (Asia/Colombo).** The foundation was merged through [PR #17 into `dev`](https://github.com/ALT-IN-ONE/3d-printing-and-digital-manufacturing/pull/17) and [PR #18 into `main`](https://github.com/ALT-IN-ONE/3d-printing-and-digital-manufacturing/pull/18). [PR #20](https://github.com/ALT-IN-ONE/3d-printing-and-digital-manufacturing/pull/20) subsequently merged the clean-checkout startup correction and acceptance record into `dev`.

**Review follow-up, 2 January 2027:** shared UI utilities are explicitly included in Tailwind scanning; shared UI/contracts rebuild in development; `.gitattributes` and Prettier define consistent line endings. These corrections and the updated traceability evidence must pass review and CI before merge. Phase 03 implementation remains separate.

Local verification of this follow-up passed formatting, lint, type checking, uncached API tests and an uncached full build. The emitted CSS contains the shared shell's `max-w-5xl`, `px-6` and `py-10` utilities. Editing each shared package triggered recompilation; restoring the source triggered another rebuild. All existing requirement IDs, priorities and phase assignments in Appendix A were preserved, and local documentation link targets were checked.

| Acceptance check | Evidence |
| --- | --- |
| Reproducible install and local startup | A temporary clean checkout installed the committed lockfile from the existing pnpm store. With the startup correction, `pnpm dev` builds shared dependencies before starting the apps. PostgreSQL, the S3 test service and Mailpit became healthy; `/health`, `/`, `/customer`, `/staff`, S3 bucket listing and the mail UI returned HTTP 200. |
| Passing pull-request checks | [CI run 52836299908](https://github.com/ALT-IN-ONE/3d-printing-and-digital-manufacturing/actions/runs/52836299908) on PR #17 and [CI run 52836674785](https://github.com/ALT-IN-ONE/3d-printing-and-digital-manufacturing/actions/runs/52836674785) on PR #18 passed. CI covers frozen installation, formatting, lint, types, tests, builds and dependency audit. |
| Protected merge workflow | Live protection requires one approval and `verify` on `dev`; `main` requires one approval, `verify` and `check-source-branch`. |
| A failing test blocks merging | [PR #19](https://github.com/ALT-IN-ONE/3d-printing-and-digital-manufacturing/pull/19) deliberately expected HTTP 500 instead of 200. [Run 52840491872](https://github.com/ALT-IN-ONE/3d-printing-and-digital-manufacturing/actions/runs/52840491872) failed at the test step; GitHub reported the required check failing and merging blocked. The PR was closed without merging and its remote test branch was deleted. |

Phase 02 evidence covers the foundation only; later requirement assignments in Appendix A still apply.

| Requirement | Phase 02 evidence | Remaining work |
| --- | --- | --- |
| NFR-020 | `.gitignore` excludes local environments; `.env.example` contains local placeholders; CI runs a dependency audit. | Deployment secrets and configuration in Phase 03; continued verification as features are added. |
| NFR-034 | Separate apps, four shared packages and thirteen API module directories follow the architecture. | Domain ownership and models in Phase 04; import-boundary lint enforcement in Phase 03. |
| NFR-039 | API configuration and the running health endpoint have automated tests; PR #19 proves failed tests block merging. | Critical business workflow tests as features are implemented and final acceptance in Phase 29. |

Staging, deployment, monitoring, API conventions, jobs and outbox remain Phase 03 work. Local S3Mock does not validate presigned URL signatures or expiry; the Phase 04 signed-upload proof must use a separate R2 test bucket.

### Phase 03 — Staging, deployment and platform basics
**Week 2A** · **Goal:** Deploy continuously from the start.

- Set up Render Singapore staging web/API services, one five-minute task cron, Neon test database, private R2 bucket and secrets. Apply migrations from the pipeline. Ensure only one scheduler targets the environment.
- Add structured logs with request IDs and personal data masked, Sentry, and uptime checks.
- Add standard API error format, input validation, pagination helpers and generated OpenAPI documentation.
- Add security headers, a CORS allow-list, CSRF protection approach and a rate-limit middleware.
- Add the background job runner and the email outbox.
- Add a lint rule that blocks imports of another module's internals.
- Prepare the confirmed O-14 recovery configuration: Neon Launch before real customer data, seven-day point-in-time recovery and encrypted four-hourly exports to isolated B2. Write the first restore notes.

**Requirements:** NFR-005, NFR-014, NFR-017, NFR-018, NFR-020, NFR-023, NFR-026, NFR-035, NFR-038.
**Done when:** A merge to `dev` appears on staging over HTTPS and a forced error shows up in Sentry.

### Phase 04 — Domain design and proofs of concept
**Week 2B** · **Goal:** Settle the data model and test the riskiest technology.

- Draw the database ERD for the SRS section 10 entities, with keys, constraints and indexes.
- Write state diagrams for order, order item, design version, quotation, payment, print job and fulfilment.
- Sketch wireframes for the request form, order tracking, checkout and the staff order screen.
- Run a short threat model for sign-in, guest access, uploads and payments.
- **Proof of concept 1:** On desktop and phone, test binary STL, ASCII STL, OBJ, multi-part Bambu Studio 3MF, a broken file and a 100 MB file. If preview fails, prove the staff-generated dimensions/images fallback.
- **Proof of concept 2:** Upload a 100 MB file directly to R2 with a signed URL and progress bar; verify phone, worker-memory and server-side actual-size behavior.
- **Proof of concept 3:** PayHere sandbox checkout with a verified server callback on a public URL.
- Decide O-01 and O-02. Include the confirmed O-12 identity and account-linking rules in the ERD and re-estimate the remaining phases.

**Requirements:** NFR-028, NFR-032, NFR-034, NFR-048.
**Done when:** ERD and state diagrams are reviewed, all three proofs work, and schedule changes are agreed.

### Phase 05 — Customer accounts
**Week 3A** · **Goal:** Secure registration and sign-in.

- **Backend:** Registration, email verification, email/password login, Google OIDC, logout, password reset, server-side session handling, Argon2 password hashing and rate limits. Key Google identities by `sub`. Auto-link only under FR-010's Google-authority rule; otherwise run our own email verification. Invalidate an unverified existing account's password and sessions before linking. Different-email linking requires an authenticated session and explicit confirmation. Notify customers when a method is added; never auto-claim guest orders or auto-link staff.
- **Frontend:** Registration, login, verification, reset and Google sign-in screens with clear account-linking messages. Customers who began with Google can set a password after verifying ownership; email/password remains available if Google is unavailable.
- **Notifications:** Email templates and delivery records for verification and reset. Configure SPF, DKIM and DMARC on the sending subdomain.
- **QA:** Tests for expired or reused tokens and for not revealing whether an email is registered.

**Requirements:** FR-009, FR-010, FR-011, FR-012, NFR-008, NFR-013, NFR-018, NFR-043.
**Done when:** A customer can sign up with either method, then use the other with the same verified email and reach the same account and orders; duplicate customer accounts are not created; different-email linking requires authentication; password reset works; and email/password sign-in still works when Google is unavailable.

### Phase 06 — Roles, staff accounts and audit
**Week 3B** · **Goal:** Permissions exist before any staff feature.

- Implement permissions, roles and multi-role assignment, seeded from the SRS section 2.2 matrix.
- Build a server-side guard plus record-ownership checks, deny by default.
- Staff account management screens and the staff area shell.
- Audit log service recording actor, time, action and before/after values. No update or delete path.
- Customer profile and delivery address management.
- Require a second sign-in factor for administrator and finance accounts (recommended addition, not in the SRS).

**Requirements:** FR-013, FR-014, FR-018, FR-163, FR-170, NFR-009, NFR-019, NFR-030, NFR-058, NFR-059, NFR-060.
**Done when:** An automated permission-matrix test passes, and role changes appear in the audit log.

### Phase 07 — Public website and policies
**Week 4A** · **Goal:** A public face, and the pages the payment provider will review.

- Homepage, services, materials and technologies, portfolio, contact and enquiry form.
- Turnaround information and service conditions, editable by staff.
- Complete the repository [Terms and Conditions draft](<../legal/Terms and Conditions - Draft.md>) and [Privacy Policy draft](<../legal/Privacy Policy - Draft.md>), then create the Cancellation/Refund, Returns and delivery/collection text. Fill all marked business/legal items and send the complete set for qualified review before publication.
- Submit the domain for PayHere approval once the pages are live.
- Explain materials and printing terms in plain language. Add basic SEO metadata.

**Requirements:** FR-001, FR-002, FR-003, FR-004, FR-005, FR-006, FR-007, NFR-041, NFR-042, NFR-044, NFR-045.
**Done when:** Pages pass a mobile and keyboard check, and an enquiry reaches the staff mailbox.

### Phase 08 — Secure file uploads
**Week 4B** · **Goal:** One upload service used everywhere.

- Upload flow: request permission, upload to a temporary key, verify on the server, then promote to permanent storage.
- Check extension, MIME type, file signature, size and count. Accept STL, 3MF and OBJ models, plus PDF and images as references.
- Treat 3MF as an untrusted zip archive: limit expanded size and entry count.
- Enforce the confirmed O-08 limits and 50 MB preview threshold. Quarantine until checks pass, safely parse XML, re-save images and provide a staff-assisted path for larger files.
- Never execute uploaded content, submit customer files to public scanning sites, or send customer G-code/embedded settings to a printer. Administrator overrides are explicit and audited.
- Store metadata, hash, owner and storage key. Issue short-lived signed downloads after an ownership check.
- Record uploads, replacements and downloads. Add a progress bar and retry.
- Scan files for malware before staff download where hosting allows; record the decision if it does not.
- Run large-file checks in background jobs.

**Requirements:** FR-021, FR-022, FR-036, FR-037, FR-038, FR-039, FR-040, FR-043, FR-044, FR-045, NFR-003, NFR-004, NFR-010, NFR-011, NFR-012, NFR-051.
**Done when:** Valid files upload, disguised or oversized files are rejected, and another user cannot get a download link.

### Phase 09 — Service requests and guest submission
**Week 5A** · **Goal:** The first end-to-end customer journey.

- Multi-step request form: request type, files, dimensions, intended use, quantity, material, colour, finishing, deadline, delivery or collection.
- Several components in one order, each a `SERVICE` item.
- Guest submission with email verification before the order is created; abandoned drafts expire.
- Unique order reference (for example `ALT-000125`), confirmation screen and email, and a staff notification.
- Rate-limit guest uploads and verification emails.

**Requirements:** FR-015, FR-016, FR-019, FR-020, FR-023, FR-024, FR-025, FR-026, FR-027, FR-028, FR-029, FR-030, FR-031, FR-032, FR-033, FR-077, FR-078, NFR-056.
**Done when:** AC-001 and AC-002 pass as Playwright tests.

### Phase 10 — Order management, tracking and guest claim
**Week 5B** · **Goal:** Staff can work requests and customers can follow them.

- Staff order queue with filters, order detail, hold, reject and cancel with reasons.
- Order and item state machines with full history. Invalid transitions are refused.
- Request more information from the customer, and capture the reply.
- Customer dashboard and order history.
- Guest tracking by secure expiring link plus verification.
- Guest order claim after registration and email verification, with explicit confirmation.

**Requirements:** FR-017, FR-018, FR-034, FR-035, FR-079, FR-080, FR-081, FR-082, FR-083, FR-084, FR-085, FR-086, FR-150, FR-151, FR-152, NFR-036, NFR-046, NFR-057.
**Done when:** AC-012 passes and cross-customer access tests fail as expected. **Milestone M2.**

### Phase 11 — Design versioning
**Week 6A** · **Goal:** Every model revision is preserved.

- `Design` and immutable `DesignVersion` records linked to service items.
- Staff upload of new versions, preview images, dimensions and notes.
- Design statuses from SRS section 3.5, and a design engineer work queue.
- Database rule that product items cannot own designs.
- Version history screens for staff and customer.

**Requirements:** FR-041, FR-042, FR-047, FR-048, FR-049, FR-052.
**Done when:** Uploading a revision creates a new version and leaves earlier files unchanged.

### Phase 12 — 3D preview and design approval
**Week 6B** · **Goal:** Customers approve exactly the file that will be made.

- Browser viewer with rotate, zoom and preset views for STL, OBJ and 3MF, loaded only when needed.
- Fallback to preview images for large or unsupported files.
- Approve or request changes, recording customer, time, version and file hash.
- Manufacturing gate: an unapproved version cannot be used when approval is required.
- "Design ready for review" email.

**Requirements:** FR-050, FR-051, FR-053, FR-054, FR-055, FR-056, FR-057, FR-058, NFR-006, NFR-048, NFR-054.
**Done when:** AC-003 passes, including a change request followed by approval of version 2.

### Phase 13 — Pricing engine
**Week 7A** · **Goal:** Configurable, testable and auditable prices.

- Versioned pricing settings: material rates, machine time, electricity, wear, setup, failure allowance, labour, finishing, packaging, margin, quantity discounts and per-material minimum fee.
- Preliminary estimate from model volume (O-02), clearly labelled non-final.
- Manual quotation route for complex parts.
- Restricted cost breakdown and investor recovery ledger (O-03). Customers see prices, not internal allocations.

A starting formula, to confirm with O-04:

```text
direct   = grams × (1 + waste%) × cost_per_gram
         + hours × (power_kW × tariff + wear_per_hour)
         + design_hours × design_rate + finishing + setup + packaging
price    = direct × (1 + failure%) × (1 + margin%)
line     = max(price − quantity discount, minimum fee for the material)
total    = sum of lines + delivery + other charges + tax (if applicable)
```

**Requirements:** FR-059, FR-060, FR-061, FR-062, FR-063, FR-064, FR-065, FR-066, FR-067, FR-068, FR-164, NFR-007, NFR-036, NFR-037.
**Done when:** Unit tests match at least five worked examples signed off by the product owner.

### Phase 14 — Quotations
**Week 7B** · **Goal:** Staff quote and customers decide.

- Quotation builder with item-level lines, overrides with reasons, delivery, conditions and expiry.
- Immutable quotation versions. A change creates a new version.
- Approve or reject in the account or by secure guest link.
- Email on creation and update, plus a printable copy.
- Approval moves the order to `AWAITING_PAYMENT`.

**Requirements:** FR-069, FR-070, FR-071, FR-072, FR-073, FR-074, FR-075, FR-076, NFR-054, NFR-057.
**Done when:** AC-004 passes and an expired or superseded quotation cannot be approved. **Milestone M3.**

### Phase 15 — Product catalogue
**Week 8A** · **Goal:** Staff publish products and customers find them.

- Categories, products, variants, SKUs, images, specifications and warranty information.
- Append-only, effective-dated price history with the staff member recorded.
- Product list with search, filters and pagination, plus product detail pages.
- Public images are stored separately from private customer files.
- Sale printers stay separate from internal manufacturing printer records.

**Requirements:** FR-008, FR-164, FR-178, FR-179, FR-183, FR-184, FR-185, FR-186, FR-187, NFR-005, NFR-006, NFR-061, NFR-063.
**Done when:** A price change keeps the old price record and search returns only active products.

### Phase 16 — Saleable inventory
**Week 8B** · **Goal:** Stock that cannot be oversold or silently edited.

- Stock records with purpose `SALEABLE` or `PRODUCTION`, and an append-only movement ledger.
- Receive, reserve, release, sell, return and correct movements, each with actor and reason.
- Balances update in the same transaction as the movement, with row locking or a conditional update.
- Reservation expiry job (O-06).
- Staff stock screens. Show availability on product pages.

**Requirements:** FR-171, FR-172, FR-173, FR-174, FR-175, FR-176, NFR-061.
**Done when:** A concurrency test buying the last unit succeeds once only, and AC-020 passes.

### Phase 17 — Cart and checkout
**Week 9A** · **Goal:** A correct order total before any money moves.

- Guest and account carts; add, change and remove.
- Revalidate price and stock at confirmation; create `PRODUCT` items with SKU, name, quantity and price snapshots; reserve stock.
- Guest email verification, address, courier or collection, and delivery charge (O-05).
- Checkout for approved quotations, using the same payment step.
- Mixed orders as decided in O-01, with a clear "everything ships together" warning.

**Requirements:** FR-029, FR-066, FR-180, FR-188, FR-189, FR-190, FR-191, FR-192, NFR-056.
**Done when:** Totals are calculated only on the server, and a changed price or stock level is shown before confirmation.

### Phase 18 — PayHere integration
**Week 9B** · **Goal:** Orders are marked paid only on verified evidence.

- Generate the checkout hash on the server. The merchant secret never reaches the browser.
- Callback handler: verify `md5sig`, merchant, amount and currency against our record before acting.
- Handle success, pending, cancelled, failed and chargeback codes. Process each payment once.
- Store append-only payment status events. Allow retry after failure.
- A late payment on an expired reservation is flagged for finance review, not fulfilled automatically.
- The return page reads status from our database and never marks an order paid.
- Request a separate domain approval and secret for each environment that needs one.
- Start with PayHere Lite. Keep the current plan's per-payment/monthly limits configurable and route orders above the configured card limit to bank transfer. Re-check official rates/limits before release and review an upgrade as volume approaches the monthly threshold.

**Requirements:** FR-130, FR-131, FR-132, FR-133, FR-134, FR-135, FR-136, FR-140, NFR-015, NFR-016, NFR-022, NFR-025.
**Done when:** AC-005 passes; forged, altered and repeated callbacks change nothing.

### Phase 19 — Bank transfer, receipts and cancellation
**Week 10A** · **Goal:** Complete the money flows.

- Bank transfer instructions use the order reference. A receipt may be uploaded, but finance approves only after matching the bank statement. Enforce one use per bank transaction, assign a primary verifier and backup, target one business day and reconcile weekly.
- Payment confirmation and receipt emails and documents.
- D-014 cancellation/refund scenario matrix before and after payment or production, including fulfilment failure, defective/damaged goods, mixed orders and auditable exceptions.
- Authorised, audited exceptional refunds recorded as new events.
- Release reserved stock on eligible cancellation.

**Requirements:** FR-085, FR-131, FR-137, FR-138, FR-139, FR-199, NFR-019, NFR-021, NFR-061.
**Done when:** Both payment methods work for service and shop orders, and AC-019 passes. **Milestone M4.**

### Phase 20 — Printers and material stock
**Week 10B** · **Goal:** Manufacturing has configured machines and materials.

- Printer registry: model, serial, technology, build volume, materials, nozzle sizes, layer heights, temperatures, file formats, status and maintenance log.
- Configure the Bambu Lab X2D Combo from the manufacturer's specification and the unit on site.
- Material records for PLA+, PETG, ABS and ASA with brand, colour, unit and cost.
- Purchases, adjustments, returns, disposal, low-stock alerts and movement history.
- Explicit, authorised transfers between production and saleable stock.

**Requirements:** FR-103, FR-104, FR-105, FR-106, FR-107, FR-108, FR-109, FR-113, FR-114, FR-115, FR-116, FR-119, FR-120, FR-121, FR-172, FR-177, NFR-029, NFR-037, NFR-049, NFR-050, NFR-062.
**Done when:** AC-018 and AC-021 pass.

### Phase 21 — Print jobs
**Week 11A** · **Goal:** Paid, approved work enters production.

- Create jobs only from service items that are fully paid and, where needed, design-approved.
- Job reference, quantity, settings, estimates and priority note.
- Printer assignment with checks for material, technology and build size.
- Operator queue per printer, with access to the approved file and instructions but no payment data.
- Database rule that product items cannot own print jobs.

**Requirements:** FR-057, FR-079, FR-088, FR-089, FR-090, FR-091, FR-092, FR-093, FR-100, FR-110, FR-132, NFR-049, NFR-063.
**Done when:** Unpaid, unapproved and incompatible jobs are all refused, and AC-006 passes.

### Phase 22 — Print attempts and material consumption
**Week 11B** · **Goal:** An honest production record, including failures.

- Numbered attempts that are never deleted or overwritten.
- Outcome, failure reason, actual time and actual grams.
- Consumption and wastage movements posted with each attempt.
- Post-processing notes, job photographs and private operator comments.
- Customer-friendly progress derived from job states.

**Requirements:** FR-094, FR-095, FR-096, FR-097, FR-098, FR-099, FR-102, FR-117, FR-118, FR-175, NFR-057.
**Done when:** AC-007 and AC-008 pass (for example 60 g failed plus 105 g successful records 165 g).

### Phase 23 — Quality inspection and rework
**Week 12A** · **Goal:** Nothing ships without passing inspection.

- Inspection results, defects, measurements and photographs.
- Fail creates rework or a reprint while keeping history.
- Block ready-for-dispatch until required inspections pass.
- Roll item progress up to order status, including partial completion.

**Requirements:** FR-123, FR-124, FR-125, FR-126, FR-127, FR-128, FR-129, FR-082.
**Done when:** AC-009 passes.

### Phase 24 — Shop fulfilment and the dispatch gate
**Week 12B** · **Goal:** Products are picked and packed, and mixed orders ship once.

- Fulfilment record per paid shop order: allocate, pick, pack, ready.
- Serial numbers, warranty details and fulfilment notes.
- `READY_FOR_DISPATCH` calculated from every item. Any override needs permission and is audited.
- Confirm that product sales create no design, quotation, print job or material consumption.

**Requirements:** FR-193, FR-194, FR-195, FR-196, FR-197, FR-198, FR-200, FR-201, FR-202.
**Done when:** AC-016 and AC-017 pass, and a partly ready order cannot be dispatched.

### Phase 25 — Delivery, collection and completion
**Week 13A** · **Goal:** Close the loop with the customer.

- Courier providers as configuration: Sri Lanka Post (Speed Post or Parcel) and Koombiyo.
- One shipment per order, enforced by a database constraint.
- Tracking number and URL, dispatch and delivery updates, and confirmed collection.
- Dispatch and ready-for-collection emails.
- Unified tracking page showing only the stages that apply to each item.
- Order completion rule; record the completion date that starts the retention period.

**Requirements:** FR-141, FR-142, FR-143, FR-144, FR-145, FR-146, FR-147, FR-153, FR-154, FR-155, FR-158, FR-181, FR-182, NFR-046.
**Done when:** AC-010 and AC-011 pass for service, shop and mixed orders. **Milestone M5.**

### Phase 26 — Dashboard, reports and notification history
**Week 13B** · **Goal:** Staff can run the day from one place.

- Dashboard: new requests, pending quotations and payments, production queue, low stock and dispatch list.
- Order, manufacturing, payment, revenue, sales and separate inventory reports.
- Restrict cost allocation and investor figures by permission.
- Customer management, notification history, failed-email retry.
- Check that every required email event is wired up.

**Requirements:** FR-156, FR-157, FR-159, FR-161, FR-162, FR-163, FR-165, FR-166, FR-167, FR-169, FR-170.
**Done when:** AC-014 passes and reports reconcile with seeded test data.

### Phase 27 — Retention, privacy and recovery
**Week 14A** · **Goal:** Data is deleted when it should be and recoverable when needed.

- Daily retention job: delete design files 60 days after completion, apply O-07 to other cases, support legal holds, and log every deletion.
- Dry-run report before the first live deletion. Purge backup copies too.
- Export of a customer's order information.
- Seven-day Neon point-in-time recovery plus encrypted B2 exports every four hours, retaining four-hourly copies for two days and daily copies for 30 days.
- Nightly new-object copy from R2 to isolated private B2, hash verification, deliberate B2 version lifecycle and a quarterly restore. Delete due primary and backup versions according to the published Privacy Policy.
- Restore drill for database and files. Record recovery point and recovery time.

**Requirements:** FR-046, NFR-021, NFR-023, NFR-024, NFR-051, NFR-052, NFR-053, NFR-055.
**Done when:** Time-shifted retention tests pass and a full restore succeeds. AC-015 passes.

### Phase 28 — Security, performance and accessibility
**Week 14B** · **Goal:** A release candidate.

- Review against OWASP Top 10 and ASVS level 1, with level 2 checks for payments.
- Run dependency, static and OWASP ZAP scans. Re-test authorisation on every endpoint.
- Load test with k6 for 100 simultaneous browsers, five concurrent 100 MB uploads and the 20-orders/day workload. Verify the five-minute downtime, callback failure, 30-minute stuck-job, backup and email alerts.
- Use NFR-002's 2-second normal-API limit as the release gate. Treat 500 ms average and p95 1 second as internal goals; also check page targets, slow queries and indexes.
- Accessibility (axe and keyboard) and browser tests on desktop and mobile.
- Feature freeze at the end of this phase.

**Requirements:** NFR-001, NFR-002, NFR-007, NFR-009, NFR-010, NFR-017, NFR-031, NFR-041, NFR-045, NFR-047.
**Done when:** No open critical or high issues, targets are met, and AC-013 passes. **Milestone M6.**

### Phase 29 — User acceptance and production rehearsal
**Week 15A** · **Goal:** The business can operate the system.

- Run all acceptance scenarios AC-001 to AC-021 with the product owner and operator.
- Physical dry run with real prints: request, quote, payment, print, inspect, pack and dispatch.
- Calibrate estimates against real weight and time.
- Write staff guides and runbooks (payments, print jobs, shipments, restore, incidents, adding a printer).
- Load real catalogue, pricing, courier rates and opening stock.
- Fix release-blocking defects only.

**Requirements:** NFR-039, NFR-040, NFR-042, NFR-044.
**Done when:** The product owner signs off and staff complete the workflow without developer help.

### Phase 30 — Go-live and hypercare
**Week 15B** · **Goal:** Launch safely.

- Go/no-go review (section 7).
- Provision production Render services in Singapore, Neon Launch, DNS and certificates; switch to live PayHere credentials; configure confirmed alerts and the USD 60 monthly infrastructure ceiling.
- Back up, deploy the tagged release, run smoke tests and one small real payment.
- Soft launch with a few friendly customers and monitor closely.
- Agree support rota, holiday cover, rollback owner and the post-launch backlog.

**Requirements:** NFR-014, NFR-027.
**Done when:** A real order is accepted in production and monitoring and backups are confirmed. **Milestone M7.**

---

## 6. Testing approach

**Phase 02 tooling decision, 2 January 2027:** keep Node's built-in test runner and `fetch` for the small foundation suite in `apps/api/test/health.test.mjs`. It checks invalid configuration and a real HTTP health response without requiring another runner or HTTP test dependency. Add Vitest/Jest, Supertest or Playwright when the relevant feature tests need them; this foundation choice does not reduce the business-workflow coverage required below.

| Level | What it covers | When it runs |
| --- | --- | --- |
| Unit | Pricing, state machines, permissions, stock and payment rules | Every pull request |
| API integration | Endpoints with a real PostgreSQL database, including refusal cases | Every pull request |
| Provider contract | PayHere, email, storage and courier adapters with stubs | Every pull request |
| End to end (Playwright) | Critical journeys behind AC-001 to AC-021 | Smoke set on merge to `dev`; full set nightly |
| Security, load, accessibility | Phase 28, with automated scans from Phase 03 | Continuous and pre-release |
| Acceptance | Product owner scripts on staging | Phase 29, and at each milestone |

Do not leave acceptance to the end. The product owner should test each milestone in the week it lands.

## 7. Go-live checklist

- [ ] All Must requirements verified in the traceability matrix; any deferred Should items approved in writing.
- [ ] All 21 acceptance criteria pass.
- [ ] No open critical or high defects.
- [ ] PayHere live approval and bank account details confirmed.
- [ ] Terms, privacy and refund policies legally reviewed and published.
- [ ] Restore drill passed; recovery point and time recorded.
- [ ] Monitoring, alerts and a support contact in place.
- [ ] Pricing, courier rates and opening stock verified by the business.
- [ ] Rollback steps tested on staging.

---

## 8. Working rhythm, risks and scope control

### 8.1 Cadence

- Daily: a 15-minute stand-up.
- Start of each phase: agree tasks and owners, and write the API contract first so frontend and backend can work in parallel.
- End of each phase: demonstrate on staging, check "Done when", update the traceability matrix and risk register.
- Weekly: a stakeholder update with progress against milestones.

A phase that misses its check carries over. If the project is two phases behind, apply the cut list and tell stakeholders.

### 8.2 Cut list, in order

A **cut list** is a pre-agreed order for postponing optional features when the schedule slips. It prevents an urgent, unreviewed scope decision late in delivery. These entries are all "Should" priority in the SRS, so deferring them does not drop a "Must". The product owner must approve any cut and record the target follow-up release.

1. Reports beyond the dashboard (FR-165, FR-166, FR-167, FR-169). Keep the permission restrictions on cost data.
2. Portfolio and service information editing (FR-005, FR-007): use static content.
3. Quantity discounts and machine-time refinements (FR-062, FR-065).
4. Job photos, inspection photos and printer maintenance log (FR-102, FR-109, FR-126).
5. Low-stock alerts and notification history screen (FR-120, FR-159).
6. Product serial and warranty capture (FR-200, FR-201): record on paper at first.
7. Interactive 3D preview (FR-050, FR-051, FR-052): use preview images. Keep approval.

Never cut payment verification, authorisation, private file handling, the dispatch gate, audit records or backups.

### 8.3 Top risks

| Risk | Likelihood / impact | Mitigation | Watch from |
| --- | --- | --- | --- |
| Scope exceeds 15 weeks | High / High | Milestone reviews, cut list, re-estimate after Phase 04 | 04 |
| PayHere approval is late | Medium / High | Create sandbox and collect documents in Phase 01; submit the complete site after Phase 07; launch with bank transfer if operationally approved | 01/07 |
| Printer arrives late | Medium / High | Build against configurable data; move only calibration and dry run | 01 |
| Pricing inputs are late or unclear | Medium / High | Spreadsheet due before Phase 13; manual quotations as fallback | 07 |
| 3MF preview does not work well | Medium / Medium | Proof of concept in Phase 04; image fallback | 04 |
| Weak authorisation exposes files or orders | Low / High | Deny by default, permission-matrix tests, review in Phase 28 | 06 |
| Stock or payment inconsistencies | Low / High | Transactions, ledgers, idempotency and concurrency tests | 16 |
| Only one person knows a module | Medium / Medium | Code review by a second developer and runbooks | 05 |
| Hosting costs or free-tier limits | Medium / Medium | Decide hosting early; monthly cost check | 03 |

### 8.4 Deferred to later releases

Repeat orders, advanced scheduling, material reservation for jobs and failure analytics (FR-087, FR-101, FR-122, FR-168); AI design and chatbot; printer and courier integrations (FR-111, FR-112, FR-148, FR-149); SMS or WhatsApp (FR-160); resin printing and multiple locations.

---

## 9. First three days

1. Hold the kickoff and record approvals.
2. Create the PayHere sandbox, collect live-application documents and request the pricing spreadsheet.
3. Confirm team members and module owners.
4. Provision the confirmed Render/Neon/R2 staging baseline and record account owners.
5. Create the repository and the backlog for Phases 02 to 04.


---

## Appendix A — Requirement coverage

This is the Requirements Traceability Matrix (RTM). It maps Release 1 requirements to phases, current status, implementation and verification evidence. Grouped IDs share the displayed status; split a row when their implementation or evidence differs. Update affected rows in every implementation PR. "Partial" means foundation evidence exists but later phase work remains; "Planned" does not claim implementation or verification. NFR-033 is deferred under the existing scope decision.

| Requirement | Priority | Phase(s) | Status | Implementation | Verification / remaining work |
| --- | --- | --- | --- | --- | --- |
| FR-001 to FR-004 | Must | 07 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-005 | Should | 07 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-006 | Must | 07 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-007 | Should | 07 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-008 | Must | 15 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-009 to FR-012 | Must | 05 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-013 to FR-014 | Should | 06 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-015 to FR-016 | Must | 09 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-017 | Must | 10 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-018 | Must | 06, 10 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-019 to FR-020 | Must | 09 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-021 to FR-022 | Must | 08 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-023 to FR-026 | Must | 09 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-027 to FR-028 | Should | 09 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-029 | Must | 09, 17 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-030 to FR-033 | Must | 09 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-034 to FR-035 | Must | 10 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-036 to FR-040 | Must | 08 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-041 to FR-042 | Must | 11 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-043 to FR-044 | Must | 08 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-045 | Should | 08 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-046 | Must | 27 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-047 to FR-049 | Must | 11 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-050 to FR-051 | Should | 12 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-052 | Should | 11 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-053 to FR-056 | Must | 12 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-057 | Must | 12, 21 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-058 | Must | 12 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-059 to FR-061 | Must | 13 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-062 | Should | 13 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-063 to FR-064 | Must | 13 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-065 | Should | 13 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-066 | Must | 13, 17 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-067 to FR-068 | Must | 13 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-069 to FR-075 | Must | 14 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-076 | Should | 14 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-077 to FR-078 | Must | 09 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-079 | Must | 10, 21 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-080 to FR-081 | Must | 10 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-082 | Should | 10, 23 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-083 to FR-084 | Must | 10 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-085 | Must | 10, 19 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-086 | Must | 10 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-088 to FR-093 | Must | 21 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-094 | Must | 22 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-095 | Should | 22 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-096 to FR-098 | Must | 22 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-099 | Should | 22 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-100 | Must | 21 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-102 | Should | 22 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-103 to FR-108 | Must | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-109 | Should | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-110 | Should | 21 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-113 to FR-116 | Must | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-117 to FR-118 | Must | 22 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-119 | Must | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-120 to FR-121 | Should | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-123 to FR-125 | Must | 23 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-126 | Should | 23 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-127 to FR-129 | Must | 23 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-130 | Must | 18 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-131 | Must | 18, 19 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-132 | Must | 18, 21 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-133 to FR-136 | Must | 18 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-137 | Must | 19 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-138 | Should | 19 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-139 | Must | 19 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-140 | Must | 18 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-141 to FR-147 | Must | 25 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-150 to FR-152 | Must | 10 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-153 to FR-155 | Must | 25 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-156 to FR-157 | Must | 26 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-158 | Must | 25 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-159 | Should | 26 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-161 to FR-162 | Must | 26 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-163 | Must | 06, 26 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-164 | Must | 13, 15 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-165 to FR-167 | Should | 26 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-169 | Should | 26 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-170 | Must | 06, 26 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-171 | Must | 16 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-172 | Must | 16, 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-173 to FR-174 | Must | 16 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-175 | Must | 16, 22 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-176 | Must | 16 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-177 | Must | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-178 to FR-179 | Must | 15 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-180 | Must | 17 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-181 to FR-182 | Must | 25 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-183 to FR-187 | Must | 15 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-188 to FR-192 | Must | 17 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-193 to FR-198 | Must | 24 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-199 | Must | 19 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-200 to FR-201 | Should | 24 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| FR-202 | Must | 24 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-001 to NFR-002 | Must | 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-003 to NFR-004 | Must | 08 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-005 | Must | 03, 15 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-006 | Should | 12, 15 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-007 | Should | 13, 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-008 | Must | 05 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-009 | Must | 06, 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-010 | Must | 08, 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-011 to NFR-012 | Must | 08 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-013 | Must | 05 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-014 | Must | 03, 30 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-015 to NFR-016 | Must | 18 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-017 | Must | 03, 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-018 | Should | 03, 05 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-019 | Must | 06, 19 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-020 | Must | 02, 03 | Partial — Phase 02 foundation | [Environment exclusions](../../.gitignore), [local template](../../.env.example), [configuration validation](../../apps/api/src/configuration.ts) | [API configuration tests](../../apps/api/test/health.test.mjs); hosted secrets/configuration remain Phase 03 work. Dependency audit is not secret scanning. |
| NFR-021 | Must | 19, 27 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-022 | Must | 18 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-023 | Must | 03, 27 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-024 | Must | 27 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-025 | Must | 18 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-026 | Must | 03 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-027 | Should | 30 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-028 | Must | 04 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-029 | Must | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-030 | Must | 06 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-031 | Should | 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-032 | Must | 04 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-033 | Could | Deferred (Could priority) | Deferred | — | Multiple locations are outside the current release baseline. |
| NFR-034 | Must | 02, 04 | Partial — Phase 02 structure | [API module boundaries](../../apps/api/src/modules/README.md), [workspace packages](../../pnpm-workspace.yaml) | [Phase 02 acceptance](#phase-02--monorepo-local-environment-and-ci); import-boundary lint in Phase 03 and domain design in Phase 04 remain. |
| NFR-035 | Must | 03 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-036 | Must | 10, 13 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-037 | Must | 13, 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-038 | Should | 03 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-039 | Must | 02, 29 | Partial — foundation tests only | [API test command](../../apps/api/package.json), [required CI](../../.github/workflows/ci.yml) | [Health/configuration tests](../../apps/api/test/health.test.mjs), [merge-blocking proof PR #19](https://github.com/ALT-IN-ONE/3d-printing-and-digital-manufacturing/pull/19); critical business workflows and Phase 29 acceptance remain. |
| NFR-040 | Should | 01, 29 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-041 | Must | 07, 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-042 | Must | 07, 29 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-043 | Must | 05 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-044 | Must | 07, 29 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-045 | Should | 07, 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-046 | Must | 10, 25 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-047 | Must | 28 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-048 | Must | 04, 12 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-049 | Must | 20, 21 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-050 | Must | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-051 | Must | 08, 27 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-052 to NFR-053 | Must | 27 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-054 | Must | 12, 14 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-055 | Should | 27 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-056 | Must | 09, 17 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-057 | Must | 10, 14, 22 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-058 | Must | 06 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-059 | Should | 06 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-060 | Must | 06 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-061 | Must | 15, 16, 19 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-062 | Must | 20 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |
| NFR-063 | Must | 15, 21 | Planned | — | Not yet verified; implement and record evidence in the assigned phase(s). |


## Appendix B — Where each acceptance criterion is first proven

All are run again in Phase 29.

| Acceptance criteria | Phase |
| --- | --- |
| AC-001, AC-002 | 09 |
| AC-003 | 12 |
| AC-004 | 14 |
| AC-005 | 18 |
| AC-006 | 21 |
| AC-007, AC-008 | 22 |
| AC-009 | 23 |
| AC-010, AC-011 | 25 |
| AC-012 | 10 |
| AC-013 | 28 |
| AC-014 | 26 |
| AC-015 | 27 |
| AC-016, AC-017 | 24 |
| AC-018 | 20 |
| AC-019 | 19 |
| AC-020 | 16 |
| AC-021 | 20 |
