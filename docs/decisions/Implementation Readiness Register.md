# Implementation Readiness Register

**Status:** Draft for team review

**Date:** 27 December 2026

**Purpose:** One ordered list of unresolved decisions, conflicts, assumptions and external prerequisites that need attention before or during Release 1 implementation.

This register does not replace the SRS or finalized business decisions. It exists to prevent unresolved details scattered across the source documents from becoming hidden implementation assumptions.

## 1. Authority and decision rules

Use this order when documents disagree:

1. The SRS is authoritative for requirements and business rules.
2. D-001 to D-015 are adopted decisions. Reopen one only through an approved change that updates every affected document.
3. The architecture document is authoritative after its recommendations are formally approved.
4. The implementation plan controls delivery sequence; the execution plan provides the higher-level delivery method.
5. `CONTRIBUTING.md` is authoritative for branch and pull-request workflow.
6. This register is the working source for unresolved readiness items. Record the decision, owner and approval date here, then update the affected source documents.

## 2. Stop/go items before implementation starts

| ID | Attention required | Required outcome | Suggested owner | Due |
| --- | --- | --- | --- | --- |
| G-01 | Architecture status is still "Proposed for team approval", while the implementation plan treats it as the baseline. | Approve or amend the modular monolith, Next.js/NestJS, PostgreSQL/Prisma, R2, Resend, monitoring and CI/CD choices. Record the approval. | Product owner + technical lead | Before scaffolding |
| G-02 | Hosting and background jobs are not selected. The API and scheduled jobs need an always-running runtime. | Resolve O-11: choose web/API hosting, background-job execution, regions, scaling limits and monthly budget for development, staging and production. | Technical lead + finance | Phase 01 |
| G-03 | Database recovery capability and cost are not selected. | Resolve O-14: choose the database plan, point-in-time recovery window, backup retention, RPO, RTO and restore-test approach. | Technical lead + finance | Before Phase 03 |
| G-04 | The exact physical printer configuration is not verified. | Confirm the purchased Bambu Lab X2D Combo model, serial number, build volumes, nozzles, AMS/options, supported materials, power requirements, delivery date and warranty. Do not derive pricing or compatibility only from marketing specifications. | Operations | Phase 01 |
| G-05 | The 15-week schedule assumes about three full-time developers, one-day product-owner decisions and an available printer operator. | Name the people, confirm their allocation and decision response time, assign module owners, and re-estimate if any assumption is false. | Project manager | Before committing dates |
| G-06 | The schedule has no contingency and does not deduct Sri Lankan public/Poya holidays. Six listed weekday public holidays fall between 28 December 2026 and 9 April 2027: 15 and 22 January, 4 February, and 10, 22 and 26 March. | Rebuild the working-day calendar, add contingency and publish revised milestone dates or explicitly accept the schedule risk. | Project manager | Phase 01 |
| G-07 | Business-owned external accounts and DNS access are assumed. | Confirm control of `altinone.com`; create GitHub, hosting, database, Cloudflare, Resend, Sentry and analytics accounts under business ownership; define access and recovery contacts. | Business owner + technical lead | Phase 01 |
| G-08 | PayHere sandbox work and live approval have different prerequisites. A sandbox account cannot be converted to a live account, and live review expects a complete site with policies and business details. | Create the sandbox immediately. Gather live-application documents in Phase 01, but submit the production site/domain after Terms, Return/Cancellation, Privacy and contact pages are complete. Track domain-specific Merchant Secrets. | Business owner + finance + technical lead | Start Phase 01; live submission after Phase 07 |
| G-09 | Legal, accounting and operational approvers are not named. | Assign owners for Terms, privacy, cancellation/refund, tax, exceptional refunds, bank-transfer approval, retention holds and customer support. | Business owner | Phase 01 |
| G-10 | The repository documents contain broken relative links, and the decision document is titled "Open Decisions" even though D-001 to D-015 are finalized. | Repair the architecture-to-SRS and SRS-to-decisions links. Rename or restate the decision record so its status is unambiguous. | Documentation owner | Before document sign-off |

## 3. Product and technical decisions by deadline

These are not finalized unless an approved decision is recorded.

| ID | Decision required | Current proposal | Owner | Needed by |
| --- | --- | --- | --- | --- |
| O-01 | How mixed service/product orders reach payment | Keep one draft order. Wait for the service quotation, revalidate product price and stock, then take one full payment and ship everything together. If operations cannot hold paid stock, disallow mixed orders in Release 1. | Product owner + operations | Phase 04 |
| O-02 | How preliminary estimates work before manual slicing | Estimate from model volume, material density and a configurable fill factor; staff enter actual sliced grams and hours for the quotation. | Product owner + operator | Phase 04 |
| O-03 | How investor cost recovery affects pricing | Treat it as an allocation from profit that stops at the agreed amount, not a second customer charge on top of printer wear. | Business owner + accountant | Phase 13 |
| O-04 | Exact pricing inputs and worked examples | Supply electricity tariff, machine power, material cost, printer life/wear, labour, finishing, packaging, failure allowance, margin and minimum fee per material. Approve at least five worked examples. | Product owner + operator + accountant | Before Phase 13 |
| O-05 | Delivery and collection pricing | Approve courier, weight and area rules, surcharges, free-collection rule, service areas and handling of unavailable delivery options. | Operations + finance | Before Phase 17 |
| O-06 | Saleable-stock reservation duration | Proposed: 30 minutes for PayHere and 48 hours for bank transfer. Define expiry, late-payment and manual-extension handling. | Product owner + finance | Before Phase 16 |
| O-07 | Retention for cancelled, rejected and unverified requests | Proposed: delete 60 days after closure; delete unverified guest uploads after 48 hours; retain non-file audit evidence and hashes. Obtain privacy/legal approval. | Product owner + legal/privacy owner | Before Phase 08 |
| O-08 | Upload limits | Proposed: 100 MB per file and 10 files per item, configurable. Validate against hosting, R2, malware scanning and expected customer models. | Technical lead + operations | Before Phase 08 |
| O-09 | Quotation validity | Proposed: 14 days. Define expiry notifications, price/stock revalidation and requoting. | Product owner + finance | Before Phase 14 |
| O-10 | Units for STL and OBJ | Proposed: assume millimetres, display interpreted dimensions and require customer confirmation. | Product owner + operator | Before Phase 09 |
| O-11 | Production hosting | Select an always-running API/job host, frontend host, deployment regions, resource limits, scaling and budget. | Technical lead + finance | Phase 01 |
| O-12 | Authentication/session method | Proposed: server-side sessions in secure HTTP-only cookies. Confirm CSRF, expiry, revocation, staff MFA and guest-link controls. | Technical lead + security reviewer | Phase 04 |
| O-13 | Tax treatment | Confirm whether and how tax appears on quotations, invoices, receipts, refunds and reports. | Accountant + finance | Before Phase 14 |
| O-14 | Database recovery plan | Proposed: point-in-time recovery meeting a 4-hour RPO, 2-hour RTO and at least 30 days of backup retention. Approve cost or replace these targets consistently. | Technical lead + finance | Before Phase 03 |
| O-15 | Object-backup target | Select the separate restricted bucket, account or provider; define copy frequency, hash verification, encryption, restore steps, costs and deletion propagation. | Technical lead + privacy owner | Before Phase 27; design before uploads |
| O-16 | Email, analytics and monitoring providers | Confirm sending subdomain, SPF/DKIM/DMARC, reply handling, analytics privacy choice, Sentry/log retention and prohibited sensitive data. | Technical lead + privacy owner | Before Phase 03/07 |
| O-17 | Malware scanning approach | Select a scanner and hosting method, or formally accept an alternative controlled staff-download process if scanning is not feasible. | Security reviewer + technical lead | Before Phase 08 |
| O-18 | Service levels and launch load | Approve availability/SLOs, alert thresholds, expected upload/order volume and the 100-concurrent-user load-test assumption. The SRS 2-second API requirement remains the release gate. | Product owner + technical lead | Before Phase 28 |

## 4. Source conflicts requiring correction

| ID | Conflict | Required correction | Affected sources |
| --- | --- | --- | --- |
| C-01 | Refund wording differs: the execution plan says "after production start" while BR-022 applies after payment or production begins. | Use BR-022 everywhere: cancellation is permitted subject to terms, but is non-refundable by default after payment or production begins; authorized exceptions must be recorded. Obtain legal review. | Execution plan, SRS, public terms |
| C-02 | The execution plan promises a 4-hour RPO while also describing daily snapshots, which alone can lose up to 24 hours. | Resolve O-14 and align the architecture, execution plan, implementation plan and operations runbook with the purchased capability. | Architecture and both plans |
| C-03 | The execution plan mentions reserving production filament for approved jobs, but FR-122 is P2 and the implementation plan defers it. | Remove manufacturing-material reservation from Release 1. Keep actual consumption records. Do not remove required saleable-product reservation under FR-191. | Execution plan and architecture wording |
| C-04 | The architecture is proposed, but the implementation plan treats its stack as approved. | Complete G-01 and change both documents to the same approval status and date. | Architecture and implementation plan |
| C-05 | The decision record says decisions "must be clarified", while the SRS calls D-001 to D-015 finalized. | Treat D-001 to D-015 as adopted and correct the decision-record title/introduction. | Decision record and SRS link text |
| C-06 | Early PayHere application wording can be read as applying for live approval before the required website and policies exist. | Separate early sandbox/account preparation from live merchant/domain submission after Phase 07 readiness. | Execution and implementation plans |

## 5. Assumptions to validate and monitor

| ID | Assumption | Evidence or action needed | Impact if false |
| --- | --- | --- | --- |
| A-01 | About three developers work full time in the assumed skill mix. | Confirm names, allocation and leave; re-estimate after the Phase 04 proofs. | The 15-week dates will not hold. |
| A-02 | The product owner answers within one working day. | Agree a decision SLA and a delegate. | Business-rule decisions block phases. |
| A-03 | An experienced operator is available for pricing, compatibility, QC and workflow decisions. | Name the operator and schedule review/calibration sessions. | Pricing and manufacturing behavior will be guessed. |
| A-04 | The X2D Combo arrives before acceptance testing. | Confirm purchase, delivery date and contingency printer. | Calibration, dry run and launch move. |
| A-05 | STL/OBJ/3MF preview, dimension and volume extraction work acceptably in the browser. | Complete the Phase 04 proof with representative and malformed files; keep static preview images as fallback. | Preview scope or schedule changes. |
| A-06 | A 100 MB upload limit is affordable and reliable across client, API, signed upload, scanner and background jobs. | Run the signed-upload proof and cost/load test. | Upload UX and infrastructure must change. |
| A-07 | Manual slicing, courier booking and printer operation are operationally sustainable for Release 1. | Run a timed end-to-end rehearsal and document staffing limits. | Automation or lower launch volume may be required. |
| A-08 | One-shipment mixed orders can hold paid product stock while custom work completes. | Operations must approve O-01 and test a delayed-print scenario. | Mixed orders should be disabled initially. |
| A-09 | Bank transfer is a workable fallback if PayHere approval is late. | Confirm bank account, reference format, proof requirements, verification owner, response time and reconciliation process. | Launch payments may be blocked. |
| A-10 | The business can supply final pricing, courier rates, catalogue, opening stock and policy content on schedule. | Assign owners and delivery dates now. | Feature completion will not make the system launch-ready. |
| A-11 | The cut list is acceptable if the project falls two phases behind. | Product owner approves the order and confirms no Must requirement is cut. | Scope disputes occur during delivery. |
| A-12 | Product, payment, file and personal-data handling complies with applicable Sri Lankan requirements. | Obtain legal/accounting review; do not treat the documents as legal advice. | Policies, flows or launch timing may change. |

## 6. Operational inputs required before go-live

- Approved Terms, Privacy, Cancellation/Refund, Returns and delivery/collection policies.
- PayHere live merchant approval, production-domain approval, live Merchant Secret and verified callback test.
- Bank-transfer account details, verification permissions, reconciliation routine and exceptional-refund authority.
- Courier service areas, rates, weight rules, contacts, tracking/reference process and collection procedure.
- Final product catalogue, prices, warranty data, opening saleable stock and production-material stock.
- Verified printer profiles, slicer profiles, material brands/colours/costs, benchmark prints and pricing calibration.
- Written quality-inspection criteria, rework rules, packaging standards and staff safety procedures, especially for ABS/ASA ventilation.
- Production DNS, TLS, email authentication, CORS origins, secrets, monitoring, alerts and incident contacts.
- Tested database and object restore, deletion dry run, legal-hold process, approved RPO/RTO and rollback rehearsal.
- Staff guides and named owners for orders, quotations, payments, printing, stock, shipping, support, incidents and release approval.
- Traceability evidence for all Must requirements and all 21 Phase 1 acceptance criteria.

## 7. Recommended resolution order

1. At kickoff, approve the source-of-truth hierarchy, architecture baseline, owners and revised working calendar.
2. Resolve hosting, database recovery, account ownership, DNS and PayHere sandbox preparation.
3. Before schema design, decide O-01, O-02 and O-12 and correct C-01 to C-06 in the source documents.
4. Before uploads and customer-facing work, decide O-07, O-08, O-10, O-16 and O-17 and complete the technical proofs.
5. Before pricing and checkout, approve O-03 to O-06, O-09 and O-13 with worked business examples.
6. Before release, approve O-14, O-15 and O-18 and complete legal, physical-printer, restore and operational rehearsals.
7. After each approval, record the decision, owner and date here and update every affected source document in the same pull request.

## 8. Sources reviewed

- [Project Foundation and Technical Architecture](<../architecture/Project Foundation and Technical Architecture.md>)
- [Finalized business-decision source](<Open Decisions Before Architecture and Technology Selection.md>)
- [Implementation Plan](<../planning/ALT IN ONE – 3D Printing Platform - Implementation Plan.md>)
- [Project Execution Plan](<../planning/ALT IN ONE – 3D Printing Platform - Project Execution Plan.md>)
- [Software Requirements Specification](<../requirements/3D Printing & Digital Manufacturing Platform SRS.md>)
- [`CONTRIBUTING.md`](<../../CONTRIBUTING.md>)
- [Bambu Lab X2D announcement](https://blog.bambulab.com/xcellence-made-simple-bambu-lab-presents-the-x2d/)
- [PayHere application process](https://support.payhere.lk/application-process)
- [PayHere sandbox and testing](https://support.payhere.lk/sandbox-and-testing)
- [PayHere Checkout API and domain approval](https://support.payhere.lk/api-%26-mobile-sdk/checkout-api)
- [Sri Lanka 2027 official desk calendar](https://documents.gov.lk/api/content-file-proxy?file=%2Fdesk-calendar-content%2F2027+%28E%29_1793874668.pdf)
