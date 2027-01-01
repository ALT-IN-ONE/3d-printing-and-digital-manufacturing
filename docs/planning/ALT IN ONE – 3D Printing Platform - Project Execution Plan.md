# ALT IN ONE – 3D Printing Platform Project Execution Plan

## Executive Summary

This plan describes how the ALT IN ONE engineering team will build the **3D Printing & Digital Manufacturing Platform** from inception to launch and beyond. It covers all major activities: discovery, design, implementation, testing, deployment, launch, and ongoing operations. We assume the finalized SRS and architecture documents as the requirements and technical baseline. In summary, our approach is:

- **Phased Delivery** – implement in logical stages (customer workflows, product catalog, printing operations, admin, etc.) so we have end-to-end functionality early.
- **Agile/DevOps Practices** – use continuous integration/delivery, automated testing, and short iterations to manage scope and risk.
- **Quality & Security Built In** – enforce coding standards, security best practices (e.g. OWASP Top 10 guidance), and thorough validation at each step.
- **Collaboration & Traceability** – maintain a living **Requirements Traceability Matrix (RTM)** mapping each SRS requirement to design, code modules, and tests. Use a RACI matrix to assign clear ownership of tasks.
- **Environment and Operations** – establish development, staging and production environments with GitHub Actions, Docker on Render Singapore, PostgreSQL on Neon, Cloudflare R2 and isolated Backblaze B2 backups.

This plan is intended as a practical playbook for the team. It includes example templates (WBS, RTM, risk register, etc.), and cites industry best practices. Where appropriate, we include references for methods such as RTM usage, security standards, testing strategy, continuous delivery and risk management.

## Objectives and Scope

**Objectives:** Enable ALT IN ONE to offer 3D printing services and related product sales online. Key goals include: allowing customers to request prints and receive quotes, managing those orders through production, handling payments and delivery, selling printers and materials, and providing a user-friendly portal. The platform should be secure, maintainable and scalable for future features (AI design, printer automation).

**In scope (Phase 1):** Based on the SRS, the platform will include customer self-service (order request, model upload, quoting, checkout), CAD/design versioning and approval, product catalog and e-commerce (printers, filaments, accessories), order and production management (print jobs, attempts, QC, inventory), payment processing (PayHere, bank transfer) and shipping (SriPost, Koombiyo). All core functional and non-functional requirements in the SRS must be implemented or planned (e.g. role-based access, notifications, data protection, etc.).

**Out of scope (Phase 1):** We will not develop resin printing workflows, full production automation or courier API integration yet. We will not train custom AI models. We defer multi-location logistics, external marketplace features, or enterprise accounting. These were flagged in the SRS or Phase 3 roadmap and will be separate projects later.

**Assumptions & Decisions:** We use the adopted business directions: FDM printers (initially Bambu Lab X2D Combo, PLA+/PETG/ABS/ASA materials), one shipment per order, full payment, 60-day post-completion file retention, customer cancellation requests governed by the pending D-014 scenario policy, and no overall minimum order value (with D-015 material-based minimum printing fees still to be approved). Section 15 of the SRS and its referenced decision record govern implementation. The overall technical architecture was approved under G-01 on 30 December 2026: TypeScript monorepo, modular monolith, Next.js/NestJS and PostgreSQL on Neon with Prisma. Production URLs `3d.altinone.com` and `api.3d.altinone.com` are confirmed. Mixed orders (O-01) and other explicitly pending decisions remain open; foundation implementation may proceed while they are discussed.

## Stakeholders and Governance

**Key stakeholders:** The development team, product owner, ALT IN ONE management, investors, and end-users (customers and staff). We also consider external stakeholders (payment and courier partners, regulatory bodies).

**Roles and RACI:** We will define a RACI (Responsible–Accountable–Consulted–Informed) chart for major activities. For example, the Product Owner is *Accountable* for requirements and prioritization; Developers are *Responsible* for implementing features; QA is *Responsible* for tests; Project Manager/Dev Lead is *Accountable* for delivery; Customers and business reps are *Consulted* on design; investors and some staff are *Informed* of progress.

**Communication:** We will hold regular team meetings (e.g. daily stand-ups, weekly demos) and stakeholder reviews. Decisions, meeting notes, and risks will be recorded. Stakeholders will receive status updates weekly and major decisions will be documented in ADRs (Architectural Decision Records). The plan mandates documenting all significant decisions and changes for traceability.

## SDLC and Delivery Methodology

We will follow an **agile, iterative** methodology with continuous integration and delivery. The SDLC phases include:

- **Discovery/Requirements Validation:** Finalize any ambiguous requirements, analyze user flows, update SRS if needed. (Although SRS is mostly done, we verify assumptions like exact printer model, cancellation policy legal review, etc.)
- **Design & Architecture:** Define detailed architecture, module boundaries, data model, API contracts, UI wireframes, threat models, etc. (See *Architecture & Design* below.)
- **Implementation:** Develop features in iterations, grouped by end-to-end slices (for example, a “customer order” vertical including frontend pages, backend API, database). We emphasize **vertical development** so even the first iteration yields working end-to-end functionality.
- **Testing:** In parallel with development, we create automated tests. We adopt a **test pyramid** strategy: many fast unit tests, a moderate number of integration/API tests, and a few end-to-end UI tests.
- **Release/Deployment:** Each sprint or milestone ends with a deployable release candidate. We will use a CI/CD pipeline to build, test and (optionally) deploy to staging, with manual or automated promotion to production. Deployment readiness and rollback plans are part of release gating.
- **Maintenance & Continuous Improvement:** After launch, we maintain, fix bugs, monitor metrics, and plan enhancements. Post-release we perform retrospectives, update documentation, and groom new requirements into the backlog.

This approach ensures working software is delivered early and often, with regular feedback, and that changes are managed via backlog and change-control (no silent scope drift).

## Phases, Milestones, and Entry/Exit Criteria

We organize work into phases and milestones with clear criteria:

1. **Phase 1: Foundation and Core Workflow**

   - *Discovery & Prototyping:* Create the separate PayHere sandbox account in Week 1, collect live-application documents, and verify critical tech (3D viewer library, file upload limits, payment callbacks). Submit the live website/domain only after the real catalogue, contact details and approved policies are public.
   - *Environment Setup:* Repo structure, CI/CD pipelines, dev/staging environments, database.
   - *Core Functionality (Iteration 1):* Customer login/guest, staff roles and permissions, audit foundations, simple order request (single item, upload STL), and admin viewing. **Goal:** A secured and auditable end-to-end flow from request to staff view with no production steps.
   - *Iteration 2:* CAD/upload workflows – implement design versioning, model preview, approval cycle. Quotation and payment pipeline (stubbed). Print job structure. **Goal:** Customer can submit request and approve design, staff can generate and send quote, customer can (test) pay.
   - *Iteration 3:* Product catalog and cart, product and production inventory foundations, internal printer configuration, shipping addresses, and order tracking skeleton. **Goal:** Customers can buy printers/filaments, combine them with custom prints in one draft order, and—subject to approval of `O-01`—pay the unified total after the custom quotation is approved.
   - *Iteration 4:* Manufacturing details – staff can create print jobs, record attempts, perform QC. Inventory consumption tracking. Courier recording. **Goal:** All internal manufacturing steps work as per SRS, and customer sees combined status “in production/out for delivery” notifications.
   - *Iteration 5:* Administration & Reports – management screens, basic dashboard and operational reports built on the earlier role and audit foundations. **Goal:** Admin features to manage users, printers and inventory and to view key metrics and reports.
   - *Pre-Launch Checklist:* Full regression test, security audit, performance test. Complete documentation, train staff on workflow.

   **Entry criteria:** Approved SRS, architecture and environment ready.**Exit criteria:** All must/should requirements (FR & NFR) implemented and tested (see Acceptance Criteria in SRS). Production-like demo to stakeholders showing full user journey (guest or logged-in).
2. **Phase 2: Augment & Hardening**

   - May run in parallel or after Phase 1.
   - **Enhancements:** Implement any deferred Phase 1 items (e.g. checkout saves cart before login, better quote price calc, email templates, SMS notifications). Integrate additional courier (if API available) and printer status tools (e.g. OctoPrint, if applicable). Performance tuning (cache, CDN).
   - **Data Migration/Ready:** Seed initial product catalog, test orders data, ensure backup strategies.
   - **Final Testing:** Conduct usability testing (WCAG compliance), load testing to baseline capacity, final security reviews (including OWASP Top 10 checks, SAST). Validate payment and bank integration end-to-end.
   - **Go/No-Go Review:** Formal sign-off by stakeholders on readiness (functionality, performance, security).
3. **Phase 3: Maintenance & Continuous Improvement**

   - **Launch Support:** Monitor live metrics, fix critical bugs, adjust processes.
   - **Operations:** Daily operational procedures: check backups, invoices, shipment tracking, inventory counts.
   - **Feature Roadmap:** Plan AI chatbot, automation, multi-location, etc.
   - **Retrospectives:** Schedule periodic reviews and adapt plan for next increments.

## Work Breakdown Structure (WBS) and Roadmap

Below is a **sample WBS** for Phase 1 (core platform). It shows high-level deliverables; each has subtasks.

| **WBS ID** | **Deliverable**                          | **Dependencies** | **Deliverable Date** (Estimated) |
| ---------------- | ---------------------------------------------- | ---------------------- | -------------------------------------- |
| 1.0              | *Project Initiation*                         |                        | Week 1                                |
| 1.1              | Finalize scope, project plan, risk register    | —                     | Week 1                                |
| 1.2              | Set up repo, monorepo layout, environments     | 1.0                    | Week 1–2                             |
| 1.3              | CI/CD pipelines configuration (GitHub Actions) | 1.2                    | Week 2–3                             |
| 1.4              | Create PayHere sandbox and collect live-application documents | 1.0          | Week 1                               |
| 2.0              | *UI/UX & API Design*                         | 1.1, 1.2               | Week 2–3                             |
| 2.1              | Wireframes and UI mockups                      | 2.0                    | Week 2–3                             |
| 2.2              | API contract (OpenAPI spec) for core flows     | 2.0                    | Week 2–3                             |
| 3.0              | *Core Platform Development*                  | 2.1, 2.2               | Week 3–6                             |
| 3.1              | User accounts (registration, login)            | 2.2                    | Week 3–4                             |
| 3.2              | Staff roles and permission enforcement         | 3.1                    | Week 4                               |
| 3.3              | Audit-log foundation                           | 3.2                    | Week 4–5                             |
| 3.4              | Order request (model upload, basic details)    | 3.1                    | Week 4–5                             |
| 3.5              | Admin order review interface                   | 3.2, 3.4               | Week 5–6                             |
| 4.0              | *Design & Quotation*                         | 3.4, 3.5               | Week 6–8                             |
| 4.1              | Design versioning (upload, preview, approval)  | 3.4                    | Week 6–7                             |
| 4.2              | Price estimation and quotation module          | 4.1                    | Week 7–8                             |
| 4.3              | Customer review and approve quote              | 4.2                    | Week 8                                |
| 5.0              | *Product Catalog & Shopping*                 | 3.1, 3.4               | Week 8–10                            |
| 5.1              | Product catalog (printers, filament, etc.)     | 3.1                    | Week 8–9                             |
| 5.2              | Shopping cart, checkout (PayHere + bank)       | 5.1, 4.3               | Week 9–10                            |
| 5.3              | Payment verification & invoice generation      | 5.2                    | Week 10                               |
| 5.4              | Printer and production-inventory management    | 3.3, 3.5, 5.1          | Week 9–10                            |
| 6.0              | *Manufacturing Workflow*                     | 4.3, 5.3, 5.4          | Week 10–12                           |
| 6.1              | Print job creation and assignment              | 4.3, 5.3, 5.4          | Week 10–11                           |
| 6.2              | Print attempts, failure recording              | 6.1                    | Week 11–12                           |
| 6.3              | Quality inspection and pass/fail               | 6.2                    | Week 12                               |
| 7.0              | *Shipping & Delivery*                        | 6.3, 5.3               | Week 12–13                           |
| 7.1              | Courier dispatch (SriPost/Koombiyo manual)     | 6.3                    | Week 12–13                           |
| 7.2              | Order tracking interface (customer)            | 7.1                    | Week 13                               |
| 8.0              | *Administration & Reports*                   | 3.3, 3.5, 5.1          | Week 13–14                           |
| 8.1              | Dashboards and operational reports             | 3.3, 5.4               | Week 13–14                           |
| 9.0              | *Testing, UAT & Deployment*                  | 3.0–8.1               | Week 14–15                           |
| 9.1              | Integration and system testing                 | 3.0–8.1               | Week 14                               |
| 9.2              | User acceptance testing / bug fixing           | 9.1                    | Week 15                               |
| 9.3              | Final security audit and performance test      | 9.1                    | Week 15                               |
| 9.4              | Production deployment & go-live                | 9.2, 9.3               | End of Week 15                        |

**Dependencies & Estimation:** This is a *high-level* WBS. Each sub-task can be broken into more detailed tasks later. Estimation could use story-point sizing or T-shirt sizing per user story; here we simply sequence deliveries by logical progression. We use the SRS and UX designs to identify tasks. Dependencies are noted (for example, you can’t implement quotations before design versions exist). We will refine this WBS into sprint plans as work progresses.

## Requirements Management & Traceability

All SRS requirements (FR-001, NFR-021, etc.) will be tracked. We will maintain a **Requirements Traceability Matrix (RTM)** that links each requirement to: design documentation (UI wireframe or API spec section), code modules/classes/functions, automated test cases, and verification status. This ensures coverage and provides an audit trail. The RTM is a living document updated with each code change and test.

**Example RTM snippet (template):**

| Req ID  | Description                      | Design Doc / API | Code Module            | Test Case(s)       | Verified (Y/N) |
| ------- | -------------------------------- | ---------------- | ---------------------- | ------------------ | -------------- |
| FR-019  | Submit 3D print request          | Orders API v1.0  | `orders.service.ts`  | TC01_SubmitRequest | Y              |
| FR-053  | Customer approves design version | UX Flow v2.1     | `designs.controller` | TC05_ApproveDesign | Y              |
| NFR-012 | RBAC enforced on all endpoints   | Security Guide   | `auth.guard.ts`      | TC10_UnauthAccess  | N              |

Each RTM entry notes the **requirement source (SRS ID)**, the design/reference, and the test that demonstrates it. We achieve *bidirectional traceability* – from requirements to tests and from tests back to requirements – as recommended for quality assurance. Tools (like spreadsheets or ALM software) can help update this automatically when new artifacts are added.

**Change Control:** Any change to requirements will go through a defined change-control process. The Product Owner must approve changes, update the SRS, and the RTM must be updated. This avoids scope creep. We will hold change-review meetings for any requested changes beyond the original scope. Every change request will have a record (purpose, impact, approval).

## Architecture & Design Activities

With the foundational documents set, we proceed to detailed architecture and design:

- **Technical Architecture Review:** Confirm the modular-monolith design. Define module boundaries (Auth, Customers, Products, Orders, Printing, Payments, Shipping, Admin, etc.). Each module’s responsibilities and interfaces must be clear to avoid code smells.
- **Database Design:** Create an ERD for PostgreSQL. Important entities (Users, Customers, Orders, OrderItems, Products, Designs, PrintJobs, Materials, InventoryMovements, Payments, Shipments, Files, AuditLog, etc.) must be normalized and related. Identify keys, constraints and indexes. Plan for safe migrations (no data loss) using Prisma migrations.
- **API Design:** Using OpenAPI, specify all endpoints, request/response schemas. This covers customer-side APIs (browse catalog, place order, track order, etc.) and admin APIs (create print jobs, etc.). Explicitly include error responses and validation rules. Use tools to generate API reference docs from the spec.
- **UI/UX Design:** Refine wireframes for key screens: homepage, catalog, order form, checkout, order dashboard, design preview, approval dialogs, admin panels. Ensure consistency (colors, typography). Plan accessibility from the start: follow WCAG 2.1 AA guidelines (e.g. text contrast, alt text, keyboard navigation). Use semantic HTML and ARIA roles.
- **User Stories / Use Cases:** Write stories or scenarios (if not done already) for critical flows: e.g. “As a guest user, I can submit an order with a 3D model and track it.” Each story will map to FR requirements in the RTM.
- **Architectural Decision Records (ADRs):** For major design choices (e.g. monolith vs microservices, choice of Cloudflare R2, PayHere as payment gateway, etc.), write an ADR. Each ADR documents the decision, options considered, rationale and consequences. This preserves knowledge and rationale.
- **Threat Modeling & Security Plan:** Threat-model payment and upload flows, including CSRF, malicious parsers, decompression abuse, unsafe account linking and payment replay. Use OWASP ASVS Level 1 for all apps and selected Level 2 controls for financial flows. Apply the confirmed controlled-upload alternative rather than operating a dedicated antivirus server at launch.
- **Performance and Capacity Planning:** Plan for 100 simultaneous browsers, five concurrent 100 MB uploads and 20 new orders/day. Identify upload, preview and database bottlenecks, then use measured tests to adjust resources without silently changing release gates.
- **Monitoring/Logging Strategy:** Decide on logging framework (structured JSON logs). Plan application health checks. Define which metrics to collect (API latency, error rate, payment failures, print job throughput). Plan dashboards (e.g. use Grafana/DataDog) and alerts (e.g. high HTTP 5xx rate, DB connection errors).
- **Documentation:** Create design documents (architecture overview, module diagrams, integration diagrams). Document all APIs and data models. Develop a *system operations manual* covering deployment, backups, rollback procedures, and how to add a new printer or courier. Maintain these docs in version control.

## Environment and Configuration

- **Repository Setup:** Use a monorepo with pnpm workspaces and Turborepo (as per architecture). Keep the frontend in `apps/web`, the backend API in `apps/api`, and shared API contracts, database setup, UI components and tooling in `packages/api-contracts`, `packages/database`, `packages/ui` and `packages/config`. Use linting (ESLint) and formatting (Prettier) rules across the repo.
- **Branching Strategy:** Follow `CONTRIBUTING.md`: create each short-lived feature branch from the latest `dev`, merge it into `dev` through an approved pull request, and never merge a feature branch directly into `main`. After the integrated changes are verified, open a separate release pull request from `dev` to `main`. The required flow is `github-username/feature-name -> dev -> main`.
- **Environment Separation:** Use local or pull-request environments for development. A merge to `dev` deploys the shared staging environment, while a tagged release from production-ready `main` deploys to production after manual approval. Development, staging and production use separate databases, buckets, API credentials and secrets. Sensitive values are stored in a secure secrets store or CI secrets, never in code.
- **Infrastructure as Code (IaC):** For infrastructure (e.g. database provisioning, bucket setup), use IaC tools if possible (e.g. Terraform, Pulumi) to avoid manual steps. Document all required infrastructure and services.
- **Data Storage:** Use PostgreSQL on Neon for relational data and Cloudflare R2 for uploaded models, drawings and images. All customer files are private and served only through short-lived signed URLs. Store each revision under a new key. Record a deletion deadline 60 days after order completion and enforce it with an audited scheduled job across R2 and B2; do not use an object-age R2 lifecycle rule for this deadline.
- **Email and Notifications:** Use Resend from `notify.3d.altinone.com`; configure SPF, DKIM and DMARC. Use a local mail catcher in development and prepare versioned templates for verification, orders, quotations, payments and delivery.
- **Payment Gateway:** Start PayHere Lite and the separate sandbox in Week 1; keep the plan's current per-payment and monthly limits configurable and send orders above the configured card limit to bank transfer. Gather the business, bank and merchant-agreement documents for live onboarding. Submit the production website/domain only after its real goods/services, Terms, Return/Cancellation, Privacy and contact pages are complete. Verify callbacks server-side. For bank transfers, use the order reference and receipt upload only as supporting evidence; finance approves after matching the bank statement, prevents transaction reuse and reconciles weekly.
- **Logging & Error Tracking:** Use Sentry for errors, Better Stack for uptime and Umami Cloud for privacy-minimized product analytics. Redact the sensitive fields and URLs listed in the Privacy Policy before any event leaves the application.

## Implementation Sequencing

We will implement features in **vertical slices**, delivering end-to-end functionality in each sprint. A recommended sequence:

1. **Setup and Core Auth:** Implement email/password and Google customer registration/sign-in. Key Google identities by `sub`; auto-link only for an existing verified email when Google is authoritative (`@gmail.com`, or `email_verified` with `hd`), otherwise run ALT IN ONE email verification. Invalidate an unverified existing account's password/sessions before linking. Different emails require an authenticated explicit link; notify on method addition, never auto-claim guest orders or auto-link staff, and preserve password access during Google outages.
2. **Orders Module (Skeleton):** Allow customers (even guest) to submit a basic order (just text/details) and store it. Display this in the admin panel. This validates the end-to-end flow (frontend → API → DB → frontend).
3. **File Upload & Preview:** Accept STL/3MF/OBJ with configurable limits of 100 MB/customer file, 10 files/item and 300 MB/order; staff files may be 300 MB and browser preview starts at 50 MB. Test binary/ASCII STL, OBJ, multi-part Bambu Studio 3MF, broken and 100 MB samples on phone and desktop. Fall back to staff-generated dimensions/images while retaining customer approval.
4. **Design Versioning:** Enable admin to replace or edit the model, and assign versions. Each upload creates a new `DesignVersion` entity and immutable object key, preserving old revisions in primary storage. This revision history is not a backup. Customer can see the latest version in the UI and approve it before production.
5. **Quotation System:** Build price calculator logic (initially simple, later refined). Allow admin to create or adjust quotations. Implement email notifications for quote availability. Customer can accept/reject a quote.
6. **Product Catalog & Cart:** Develop product listing pages for printers and filaments. Implement shopping cart, mix of products and custom items. Ensure inventory reservation on checkout.
7. **Printer & Inventory Foundations:** Configure internal printers and their capabilities, separate production-material stock from saleable-product stock, and implement the ledgers and reservations required by later print jobs and fulfilment.
8. **Checkout & Payments:** Integrate PayHere and bank transfer options. Securely handle payment callbacks and update order status only after verified full payment. Under proposed decision `O-01`, product-only orders may pay immediately; any order containing a service item waits for its approved quotation, then revalidates product price and stock and takes one payment for the whole order.
9. **Manufacturing Module:** After payment, allow staff to create `PrintJob` records from approved service items. Assign configured printers/materials and schedule. Record each `PrintAttempt` and outcome. On failures, allow rescheduling new attempts without losing history.
10. **Inventory Consumption:** Track material usage per `PrintAttempt`. On each print success/failure, deduct consumed material from inventory. Manufacturing-material reservation is deferred with FR-122; this does not change the required checkout reservation for saleable shop stock under FR-191.
11. **Quality Inspection:** Staff can mark items as passed/failed inspection. Tie this to print jobs. If failed, initiate a reprint job. Prevent shipment of failed items.
12. **Shipping & Order Completion:** Record shipment details for completed items. Update order status to `OUT_FOR_DELIVERY` then `COMPLETED`. Notify customer by email with tracking info.
13. **Admin Features:** Throughout, implement admin screens to view and manage orders, prints, inventory, products, etc. Enforce RBAC: only users with proper roles see each function.

We will write clean, modular code (e.g. NestJS modules per domain, React components per page). Peer code reviews will be mandatory for all changes. We will follow best practices (e.g. SOLID design, DRY, avoid “todo” or debug code in prod). Every new feature is tested (unit tests for logic, integration tests for API endpoints).

## Testing Strategy

Quality assurance is critical. We will use automated testing at all levels, following the **Test Pyramid**:

Phase 02 uses Node's built-in test runner and `fetch` for API configuration and HTTP health checks. The [implementation plan's testing approach](<ALT IN ONE – 3D Printing Platform - Implementation Plan.md#6-testing-approach>) records this foundation tooling choice; the tools below are introduced as their feature coverage is needed.

- **Unit Tests:** For every service, utility, and small component (Node/Nest services, React components, reducers, etc.). Target ~80% code coverage on critical modules (pricing logic, auth, order flows). Use Jest (for backend) and React Testing Library (frontend).
- **Integration/API Tests:** Use Supertest or Postman/Newman to verify APIs end-to-end. Test key flows: user registration/login, order submission, quotation acceptance, payment handling, print job lifecycle. Each test covers multiple layers (controller → service → DB).
- **Contract Tests:** For any third-party interactions (e.g. payment gateway, email service, courier APIs in future), we will use stubs or mocks to verify our integration code.
- **End-to-End (E2E) Tests:** Use Cypress (or Playwright) to simulate real user flows in the web UI. E2E tests for important scenarios: placing an order, approving design, checking out, tracking status. These run less frequently (e.g. nightly) due to speed.
- **Security Testing:** Perform static analysis (SAST) on codebase (e.g. SonarQube, Dependabot for dependencies). Use OWASP ZAP or similar to scan for common web vulnerabilities (SQLi, XSS, etc.). Ensure OWASP ASVS level requirements are met.
- **Accessibility Testing:** Use automated tools (axe-core, Lighthouse) to check WCAG compliance. Manual checks (keyboard navigation, screen reader) for critical pages.
- **Performance/Load Testing:** Use k6 or equivalent for the confirmed browsing, upload and order workload. Measure response times, database and worker memory, and verify alert thresholds before launch.
- **Regression Testing:** After every sprint, run a smoke test suite on staging to catch any obvious breakages.

All tests will run in CI on every PR. We enforce a policy that critical pipelines (like production deploy) require passing tests. Test results and coverage reports will be part of our merge criteria.

## CI/CD Pipelines

We will build automated pipelines using **GitHub Actions**:

- **Build & Test:** On push/PR to any branch, run linter, unit tests, and code quality checks. Failing builds block merges.
- **Deploy to Staging:** On merge to `dev`, deploy the integrated code to staging. Feature pull requests may receive isolated preview environments where practical. Use container images or serverless hosting as appropriate.
- **Production Deploy:** After a successful staging pass, merge an approved release pull request from `dev` to `main`. A tagged release from `main` deploys to production through a manual or protected trigger. We employ feature flags to hide incomplete features if needed.
- **Database Migrations:** The pipeline will run Prisma migrations on each deploy. We use a “migrate up” step carefully and have rollback SQL ready. We avoid destructive migrations.
- **Rollback Strategy:** If deployment or migration fails, the pipeline must support quick rollback (e.g. a previous stable DB snapshot and code). We will test rollback procedures ahead of time.
- **Canary/Blue-Green (Future):** Though not required at launch, we may plan for strategies where feasible (deploy new version to a subset of users or use blue/green staging) to minimize downtime.

We treat the pipeline as code (YAML) under version control, so any change to it is reviewed. We also manage infrastructure-as-code for the database and R2 bucket (schema creation), so environments can be recreated if needed.

## Security and Compliance

Security is baked in at every stage. We will implement all OWASP Top 10 mitigations and beyond:

- **Authentication & Authorization:** Use secure password hashing (bcrypt/argon2), enforce strong password policy. Use HTTPS everywhere. Implement proper session or JWT handling with short lifetimes. Enforce RBAC on all endpoints (no direct object ID access without permission) to prevent IDOR.
- **Input Validation:** Quarantine uploads; allow-list and inspect content; cap size, 3MF expansion (500 MB) and entries (1,000); safely parse XML; re-save images; and never execute uploads. Failed checks block access unless an administrator logs an override. Staff use updated endpoint antivirus and slicers. Never send customer G-code/embedded settings to a printer or upload customer files to public scanning services. A dedicated ClamAV service is not used at launch.
- **CSRF/CORS:** Use CSRF tokens for state-changing forms or same-site cookies. Configure CORS to restrict API origins (only `3d.altinone.com`). Use security headers (Content-Security-Policy, X-Frame-Options, etc.).
- **Secrets Management:** All keys and credentials are environment secrets, not in code. Rotate keys periodically.
- **Dependency Management:** Regularly update third-party libraries. Use tools like Dependabot or npm audit. Maintain an SBOM (Software Bill of Materials) to track dependencies.
- **Logging & Auditing:** Log all security-relevant events (login, logout, password reset, failed logins, role changes). Store audit logs in write-once format if possible. Ensure logs do not contain sensitive PII (mask personal data in logs).
- **Data Privacy:** Comply with relevant data protection requirements and collect only necessary personal information. Use TLS in transit and appropriate protection at rest. Resend, Umami Cloud, Sentry and Better Stack must not receive customer names/contact data, addresses, payment data, filenames/content, tokens, signed URLs or tracking links. The [Privacy Policy draft](<../legal/Privacy Policy - Draft.md>) tracks provider, cross-border and retention disclosures requiring review.
- **Retention & Deletion:** When an order becomes `COMPLETED`, set each applicable customer file's `retention_due_at` to 60 days later. An idempotent scheduled job deletes due primary and backup objects, records outcomes, retries failures and skips authorized legal holds. Also define retention for invoices and audit logs per local regulations.
- **Incident Response:** Establish an incident response plan: who is notified on a breach or outage, how to communicate, how to restore service. We will simulate a disaster recovery drill (e.g. restore DB from backup) before launch.
- **Regulatory Compliance:** Complete and legally review the repository [Terms and Conditions draft](<../legal/Terms and Conditions - Draft.md>) and [Privacy Policy draft](<../legal/Privacy Policy - Draft.md>), plus Cancellation/Refund, Returns and delivery/collection policies. Display accepted payment methods and business contact details clearly. Use the [Sri Lankan Legal and Regulatory Readiness](<../decisions/Sri Lankan Legal and Regulatory Readiness.md>) checklist with qualified legal and accounting advice before go-live.

We will base our security controls on OWASP ASVS Level 1 (all apps) and selectively Level 2 for payments. For example, all uploads are served via signed URLs, and access to files is checked against the owner’s session.

## Data Migration, Backup, and Rollback

- **Initial Data:** We’ll seed the database with any necessary lookup data (materials, pre-set finishing options, etc.). Product catalog entries (printers, filament SKUs) will be loaded via admin UI or initial script.
- **Migrations:** Schema changes use Prisma Migrate. We follow an expand-contract pattern: add new columns with defaults, backfill data, then eventually make columns non-null if needed. Never drop or rename a column without a fallback. Version-control migrations.
- **Backups:** Neon Free is test-only. Before real data, enable usage-based Neon Launch with seven days of point-in-time recovery. Create encrypted exports every four hours in isolated B2, retaining four-hourly copies for two days and daily copies for 30 days. The confirmed RPO is 4 hours and RTO is 2 hours; prove both by timed restore.
- **File Backups:** Nightly copy new R2 objects to a private Backblaze B2 bucket under separate account keys and verify hashes. Test restore quarterly. The application deletion process removes due primary and backup objects after 60 days; configure B2 version lifecycle deliberately and disclose any short safety window in the Privacy Policy. Immutable revision keys preserve history but are not a backup.
- **Rollbacks:** For each deployment, ensure we can roll back code and schema. Keep previous container images or releases ready. If a migration is destructive and deployment fails, have manual rollback steps.
- **Data Integrity:** Since we track financial transactions and inventory, we will double-check that backup/restore preserves consistency (e.g. no orphaned payments). Use foreign keys and transactions in code for critical operations (e.g. payment + order status change are in one transaction).
- **Secret Revisions:** Store secrets separately per environment. If a secret is rotated (e.g. PayHere key compromised), pipeline can inject new secrets without code changes.

## Testing and Quality Assurance

In addition to automated tests, we will conduct:

- **Code Reviews:** Every pull request undergoes peer review. A senior developer or tech lead checks for adherence to standards, correct logic, security issues, and test coverage before merging.
- **Test Data:** Create comprehensive test data sets (sample 3D models, images, addresses) for use in automated and manual tests. Use anonymized but realistic data.
- **Load/Stress Testing:** Before launch, run stress tests (e.g. simulate many concurrent file uploads, or orders). Scale up resources if needed to meet response targets. Monitor DB CPU/memory under load.
- **Penetration Testing:** If budget permits, consider a professional pen test of the application, especially the payment and file upload areas. Otherwise, perform thorough code walkthroughs focusing on security.
- **Cross-Browser/Device Testing:** Ensure key pages work on major browsers (Chrome, Firefox, Safari) and basic mobile friendliness.
- **Usability Testing:** Have some users (or internally, friends) try the UI for obvious UX issues. Fix any confusing workflow points.
- **Acceptance Criteria:** We will verify that each SRS requirement is met, either by an automated test or documented manual test. The SRS’s “Acceptance Criteria” (if any) will be explicitly validated. All “must” requirements must pass; “should/could” are reviewed by priority.

## Deployment & Release

- **Staging Environment:** Mirror production as closely as possible (same DB version, same external endpoints but sandboxed). Use a subdomain (e.g. `staging-3d.altinone.com`). Test every release here first.
- **Release Candidate:** After staging tests pass, tag a release (e.g. `v1.0.0-rc1`). Perform a final review (security, performance).
- **Go/No-Go Checklist:** Before production deployment, ensure: no critical or high-severity bugs open, backups fresh, monitoring in place, DNS and SSL certificates ready, and marketing/ops are aligned.
- **Launch:** Deploy to production (3d.altinone.com and api.3d.altinone.com). Monitor logs and metrics closely for the first 24-48 hours (“hypercare”).
- **Rollback Plan:** Have a rollback procedure ready (e.g. redeploy previous release and DB backup) in case of catastrophic failure. Keep a watch on uptime.

## Operation and Maintenance

- **Support Procedures:** Define how customer inquiries are handled (support email, phone). Document escalation paths.
- **Monitoring and Alerts:** Set up alerts (e.g. webhook to Slack/email) for server errors, disk space, etc. Review application metrics daily/weekly.
- **Routine Tasks:** Schedule daily inventory reconciliations, weekly report generation. Staff must record print materials used. Finance team reconciles payments weekly.
- **Bug Tracking:** Use GitHub Issues or similar to track bugs and feature requests. Prioritize and fix in sprint cycles.
- **Patching and Upgrades:** Keep dependencies (NestJS, Next.js, database, etc.) up to date. Perform security updates in maintenance windows.
- **Disaster Recovery:** Restore database and object storage to a consistent point, re-apply only safe migrations and redeploy code. The confirmed targets are RPO 4 hours and RTO 2 hours; a timed launch rehearsal must prove the selected Neon/B2 process meets them.

## Printer & Production Readiness

Some activities depend on having the physical printers. We will do as much as possible in software before they arrive, and plan on-the-ground steps post-arrival:

- **Printer Verification:** Confirm exact Bambu Lab printer models (check serials, combo details). Update printer profiles in system (supported materials, bed size) once known.
- **Material Profiles:** Set up PLA+, PETG, ABS, ASA in inventory system with cost per unit (for cost calculation).
- **Slicing & Calibration:** Obtain slicer profiles for the Bambu printers. Test slice several sample models to validate weight and time estimates.
- **Benchmark Prints:** Once printers arrive, run test prints: calibration cubes, tolerance tests, and sample order items. Record actual material use and time to refine pricing formula. Verify quality procedures (e.g. what defects to look for).
- **Workflow Dry Run:** Perform a mock order from end to end (including printing and shipping) to validate the process and any system gaps. Adjust software if needed (e.g. add new statuses).
- **Safety & Training:** Ensure operators know safe use of FDM printers and wear masks/ventilation for ABS/ASA. Document safety protocols.
- **Go-Live Coordination:** Schedule the software launch close to the first incoming print jobs, so the team can handle physical orders via the new system without delay.

## Pre-Launch, Launch, and Post-Launch

- **Pilot Testing:** Before a full launch, consider a soft launch or beta with friendly customers. Use feedback to fix issues.
- **User Training:** Provide quick guides for staff (e.g. how to record a print job, how to log a shipment). For customers, make clear instructions on file requirements.
- **Marketing & Announcement:** Coordinate with marketing (if applicable) for a launch announcement. Update any domain and DNS records as needed (`3d.altinone.com`).
- **Launch Day:** Follow a runbook (checklist) on launch day: confirm backups, start services, smoke-test all functions (order a test with a dummy payment).
- **Post-Launch Support:** Have key team members on standby to quickly address any critical issues (bug fixes, server troubleshooting) during the first few days of live traffic.

## Risk Management

We maintain a **Risk Register** (live document) to track project risks. A few examples:

| Risk ID | Description                            | Likelihood/Impact | Mitigation                                                                                                   |
| ------- | -------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------------------ |
| R1      | Delay in printer arrival at site       | Medium/High       | Proceed with software work; schedule printer-related tasks flexibly. Communicate timeline to investors.      |
| R2      | Unanticipated technical debt or bugs   | High/Medium       | Enforce coding standards; peer review; allocate contingency in schedule. Early testing to catch issues.      |
| R3      | Payment gateway integration issues     | Low/High          | Create the sandbox and collect live documents in Week 1; submit the complete production site after Phase 07, keep bank transfer available, and verify callbacks. |
| R4      | Data loss or corruption                | Low/High          | Back up the database and important file objects separately, verify copies, and test coordinated recovery.    |
| R5      | Security breach (SQLi, XSS, etc.)      | Low/High          | Follow OWASP best practices; code review; security scan; use param queries.                                  |
| R6      | Project budget constraint (no revenue) | Medium/High       | Use free/minimal-cost services (Hobby plans); monitor costs monthly; defer non-critical features.            |

Per Atlassian guidance, the risk register is updated each sprint, discussed in stand-ups or reviews. Ownership is assigned for each risk (e.g. Dev Lead monitors R1). This living log helps ensure “no issues are overlooked” and allows informed decision-making as conditions change.

## KPIs and Acceptance Criteria

We define success metrics and acceptance criteria for each phase:

- **Functional Acceptance:** Every must-have FR and NFR is implemented and passes tests. For example, AC-001: *Guest can place an order and track it via email link*; AC-007: *Failed print attempts are recorded and subsequent success is captured* (from SRS). Each is verified via tests or UAT.
- **Performance Targets:** Page loads under 3s, API responses under 500ms on average, 95th percentile under 1s. Payment callback within 5s. These targets are placeholders and will be validated in load testing.
- **Reliability:** Deployment success rate 100% in CI and 99.5% monthly application availability. Test 100 simultaneous browsers, five concurrent 100 MB uploads and 20 orders/day. Alert after five minutes down, a payment callback failure, a 30-minute stuck job, backup failure or email outage. Verify the confirmed RPO 4 hours/RTO 2 hours through a timed restore.
- **Security:** Zero critical vulnerabilities in scans. 100% of OWASP Top 10 risks addressed or mitigated.
- **Business KPIs:** At launch, measurable goals such as “Platform can handle 100 concurrent users without error” or “First 10 orders processed end-to-end without issues”. Post-launch, track orders per month, cart conversion rate, etc.

Meeting these criteria (with evidence from test reports, performance logs, and user feedback) will constitute project completion.

## Documentation and Templates

We will produce and maintain the following documents (with ownership): SRS (business, final), architectural design doc, ERD and API spec, user manuals, admin manuals, test plan, deployment runbook, and incident reports. For example, ADRs and runbooks will be under version control.

**Example templates (for illustration):**

- *RTM:* As shown above, mapping each SRS requirement to tests.
- *WBS / Gantt Chart:* (A visual timeline can be created from the WBS above; not shown here).
- *Risk Register:* (Above table; will be maintained in a spreadsheet or Confluence).
- *Change Request Form:* If a requirement change is needed, document: Request ID, description, impact, approval.
- *Release Checklist:* (Pre-deploy items: PRs merged, all tests pass, backup done, smoke test plan ready, stakeholders notified).
- *Incident Report:* Template capturing issue, impact, resolution, lessons learned (for any production issue).
- *Operational Runbook:* Steps for routine tasks (e.g. “How to create a print job”, “How to process a bank payment confirmation”, “DB restore procedure”).

All documents are in Markdown or Confluence pages, and updated over time.

## Open Issues and Next Steps

Some decisions still require final inputs or verification:

- **Exact Printer Model:** Confirm Bambu Lab X2D Combo or similar. Update capabilities (e.g. supported nozzle sizes, firmware) in printer config.
- **Pricing Formula:** Finalize the exact formula for material+electricity+wear+margin. Decide on how to amortize printer cost (profit share vs expense). Document this clearly (perhaps in admin config).
- **`O-01` — Mixed-order payment sequence:** Confirm the proposed Phase 1 rule with operations: product-only orders can pay immediately; an order containing a custom service item remains a draft until its quotation is approved, then product prices and stock are revalidated and one full payment is collected for the whole order. Paid products are held until the custom items are ready because the finalized rule requires one shipment.
- **D-014 cancellation/refund details:** The ability to request cancellation is adopted, but the refund result still needs an approved policy for pre-payment, paid-but-not-started, work-in-progress, supplier failure, defective/damaged goods, delivery failure and mixed-order scenarios. Define partial-refund calculation, non-recoverable charges, exception authority and audit evidence with legal/accounting review.
- **D-015 minimum-printing-fee details:** There is no overall minimum order value. Approve the configurable minimum fee for each material and how it interacts with setup, multiple small parts, design labour, tax, delivery and staff overrides before publishing production prices.
- **Budget and Services:** Use Render Singapore with Docker: sleeping free web/API plus one five-minute cron task for staging, and two always-on production services for web and API/jobs. Use a USD 60 monthly infrastructure ceiling, excluding payment fees and GitHub seats. Neon Launch is usage-based; re-check every provider's official price and commercial terms before activation.
- **Support Model:** Decide who will handle live support and site maintenance (this may be the founding team or outsourced).

Address these before proceeding with development to avoid rework.

## Conclusion

By following this detailed plan, the ALT IN ONE team can build the 3D printing platform methodically, minimizing risks and ensuring quality. The approach emphasizes traceability (requirements to code to tests), security (OWASP practices), automated testing (test pyramid), and continuous delivery (short feedback cycles). With disciplined execution, we will have a robust, scalable system ready to accept customer orders before the printers arrive, and a solid foundation for future features in later phases. All required functional and non-functional requirements will be met, with a clear record of decisions, tests, and verifications along the way.

**Sources:** Industry best practices and standards (e.g. OWASP Top 10 for security, Martin Fowler on continuous delivery, Atlassian on risk registers, Perforce on traceability matrices, ThoughtWorks on testing, W3C/WAI on WCAG accessibility) informed this plan.
