# Sri Lankan Legal and Regulatory Readiness

**Status:** Working checklist for qualified review

**Checked against official sources:** 28 December 2026

**Scope:** ALT IN ONE’s Sri Lankan e-commerce and custom-manufacturing platform

This document identifies implementation questions; it is not legal or tax advice. A Sri Lankan lawyer and accountant must confirm the final policies, registrations and effective dates before go-live. Recheck official sources because laws, commencement orders, tax thresholds and regulator guidance can change.

## 1. Decisions that affect implementation

| Area | What must be confirmed | System/document impact | Needed by |
| --- | --- | --- | --- |
| Personal data | Business legal name/controller, purposes and lawful bases; required versus optional data; retention; customer requests; breach response; processors; overseas providers (including Google sign-in); cookies/analytics; whether a Data Protection Officer is required. | Privacy notice, consent/notice records, customer-request workflow, deletion/legal hold, provider contracts, access controls, audit, incident runbook and data map. | Data model and provider selection; final approval before public launch. |
| Consumer terms | Required business/contact disclosures; price and delivery wording; returns, defects, delays, failed custom work, warranties, complaints and cancellation/refund outcomes for each D-014 scenario. | Terms, Returns, Cancellation/Refund and Delivery policies; checkout acknowledgement; immutable policy version on each order; support/refund workflow. | Before Phase 07 policies and live PayHere application. |
| Electronic contracts | When quotation acceptance and checkout become binding; how customer intent, policy version, price, timestamp and communications are proven; correction of input errors. | Acceptance event, terms version/hash, quote version, order confirmation and evidence retention. | Before quotation/checkout implementation. |
| Tax and accounting | Entity/TIN details, VAT/SSCL or other registrations, inclusive/exclusive display, required quotation/invoice/receipt fields, refund/credit records and financial retention. | Tax configuration and snapshots, numbering, documents, reports and append-only payment/refund ledger. | Before Phase 14 and production prices. |
| Payments | PayHere merchant eligibility/agreement, approved domains, callback security, permitted goods/services, refund handling and bank-transfer reconciliation. | Payment adapter, verified callback, credentials by environment, refund states, reconciliation/audit and public policies/contact details. | Sandbox early; live approval before go-live. |
| Customer files and IP | Customer warranty that they own or may manufacture the design; prohibited content; confidentiality; staff access; response to infringement/illegal-content complaints; ownership/licence for ALT IN ONE-created CAD; portfolio permission. | Upload terms/checkbox, acceptable-use/IP policy, restricted access, takedown/hold procedure, CAD contract wording and separate portfolio consent. | Before Phase 08 uploads and Phase 07 policies. |
| Security and computer misuse | Authorized staff actions, least privilege, logs, incident evidence, vulnerability reporting and safe handling of untrusted uploads. | RBAC, MFA decision, audit logs, quarantine/scanning, incident runbook and access reviews. | Security design and before go-live. |

## 2. Personal-data readiness

Sri Lanka’s Personal Data Protection Act No. 9 of 2022 was amended by Act No. 22 of 2025. The Data Protection Authority states that Sections 2 and 3, Part I (processing principles) and Part III (controllers/processors) commence on **1 January 2027**; this is not the commencement date for every part of the Act. The team must check the latest commencement orders and DPA instruments again before launch.

Prepare a short data inventory covering customers, guests, staff, delivery addresses, model files, payments, messages, analytics, logs and backups. For each item record purpose, access, provider/location, retention trigger and deletion/legal-hold behavior.

Before go-live, confirm:

- privacy notice identity and contact point;
- data-minimisation and lawful-purpose review for every form field;
- processor terms for hosting, database, R2/backup, email, monitoring, analytics, Google sign-in and PayHere;
- applicable cross-border transfer mechanism under the DPA’s 2026 directives;
- customer access/correction/deletion/objection workflow to the extent applicable on the launch date;
- incident assessment, containment, evidence and notification responsibility;
- cookie/analytics choice and consent requirements; and
- primary plus backup deletion behavior, including 60-day design retention and legal holds.

## 3. Consumer sales, custom work and refunds

The Consumer Affairs Authority Act No. 9 of 2003 covers both goods and services. Final policy wording needs legal review; the platform must not rely on “no refunds” as a complete rule.

Create and approve a D-014 scenario matrix for:

1. cancellation before quotation acceptance/payment;
2. cancellation after payment but before design/production cost is incurred;
3. cancellation after CAD work, material commitment or production begins;
4. ALT IN ONE rejection, inability to fulfil or significant delay;
5. defective, damaged, incorrectly described or missing products;
6. print quality failure or manufacturing outside the approved specification;
7. courier damage/loss and delivery refusal;
8. mixed orders where only one item is affected; and
9. gateway fees, courier fees and non-card/manual refunds.

For every row decide: allowed action, refundable components, calculation, evidence, deadline, customer message, approving role and accounting record. Do not encode a blanket no-refund result until legal review is complete.

Public pages should clearly show the registered/trading identity, physical/postal address, phone/email, real goods/services, price basis, delivery limitations, warranty/support and complaint route. PayHere separately expects a complete live site with Terms, Return and Privacy policies plus business contact details.

Working sources have now been started:

- [Terms and Conditions - Draft](<../legal/Terms and Conditions - Draft.md>)
- [Privacy Policy - Draft](<../legal/Privacy Policy - Draft.md>)

They are intentionally marked **not approved for publication**. Complete their publication-blocker checklists, D-014 cancellation/refund matrix and the provider/retention data map before legal review and Phase 07 publication.

## 4. Electronic quotations and contracts

The Electronic Transactions Act No. 19 of 2006, as amended by Act No. 25 of 2017, recognizes electronic contracts and electronic methods showing identity and intention. Implementation should preserve reliable evidence rather than only a mutable `accepted=true` field.

Store:

- quotation version, item specification, price/tax/delivery breakdown and expiry;
- customer identity or verified guest email;
- acceptance timestamp, method and relevant request metadata;
- exact Terms/Privacy/Cancellation policy version accepted;
- payment and callback evidence; and
- later amendments, cancellations and notifications as append-only events.

Legal review should confirm when the contract forms: quotation acceptance, successful payment, staff verification of bank transfer or another event.

## 5. Tax, invoices and financial records

The Inland Revenue Department’s current VAT page states a general registration threshold of taxable supplies exceeding **LKR 15 million in a quarter or LKR 60 million in a 12-month period**, with voluntary registration possible; special rules can also apply. These figures are a current research note, not a decision that ALT IN ONE is or is not registrable.

An accountant must confirm before production:

- legal entity, TIN and relevant VAT/SSCL/other registration status;
- whether displayed prices are tax-inclusive and how rounding works;
- required quotation, invoice, receipt and credit/refund fields/numbering;
- treatment of delivery, discounts, custom design work and failed/cancelled jobs;
- recognition and reconciliation of PayHere versus bank-transfer payments; and
- financial record retention and accountant access.

Build taxes as effective-dated configuration copied onto each quotation/order; never recalculate historical documents from today’s rate.

## 6. Payments and PayHere

Use PayHere’s sandbox separately from live onboarding. The live application requires a valid business/proof, local bank account evidence and partner-bank review. A real website/app should be complete and show the actual offering, Terms, Return Policy, Privacy Policy and business contact details.

Implementation controls:

- separate sandbox and production credentials/secrets;
- domain-specific Merchant Secret and approved production domain;
- verified, idempotent server callback before marking payment successful;
- no card credentials stored by ALT IN ONE;
- append-only payment events and daily reconciliation;
- explicit handling for pending, duplicate, failed, reversed and late payments; and
- separate automatic/manual refund paths because payment methods may differ.

## 7. Customer models and intellectual property

The Intellectual Property Act No. 36 of 2003 is the core Sri Lankan IP statute. Because the platform manufactures customer-submitted designs and may provide CAD/reverse-engineering services, obtain legal wording for:

- customer representation that they own the file or have permission to reproduce/manufacture it;
- prohibited weapons, unlawful items, counterfeit goods and third-party IP infringement;
- limited licence allowing ALT IN ONE and authorized providers/staff to inspect, quote, modify where requested, manufacture and deliver;
- ownership and permitted use of CAD created by ALT IN ONE;
- confidentiality and restricted staff access;
- complaint/takedown, evidence preservation and legal-hold process; and
- separate, revocable permission before using a customer design/photo in the public portfolio.

## 8. Security and incident evidence

The Computer Crime Act No. 24 of 2007 addresses unauthorized access and related computer offences. The practical project response is to define authorization clearly and preserve trustworthy security evidence:

- unique staff accounts, least privilege and periodic access review;
- stronger staff authentication/MFA decision under O-12;
- audit logs for file access, exports, role changes, payments, refunds and deletions;
- quarantine and controlled processing of untrusted uploads;
- secret rotation and business-controlled recovery accounts;
- incident contacts, containment, evidence preservation and legal/DPA escalation; and
- a vulnerability-reporting contact and rule against unauthorized production testing.

## 9. Approval checklist

| Approval | Owner | Status |
| --- | --- | --- |
| Data map, [Privacy Policy draft](<../legal/Privacy Policy - Draft.md>), processor/cross-border review and retention schedule | Privacy/legal owner | Draft started; decisions/review pending |
| [Terms and Conditions draft](<../legal/Terms and Conditions - Draft.md>), Returns, Delivery and D-014 cancellation/refund matrix | Business + legal owner | Draft started; decisions/review pending |
| Electronic-contract formation point and evidence | Business + legal owner | Pending |
| Entity/TIN/tax status and document requirements | Accountant | Pending |
| PayHere live merchant/domain approval and refund operations | Finance + technical lead | Pending |
| Customer-upload/IP/CAD and prohibited-content terms | Business + legal owner | Pending |
| Security/incident responsibilities and staff access approval | Technical lead + business owner | Pending |

## 10. Official sources

- [Data Protection Authority — implementation status](https://dpa.gov.lk/background)
- [Data Protection Authority — Acts](https://dpa.gov.lk/DataProtectionAct)
- [Data Protection Authority — guidelines, gazettes and cross-border directives](https://dpa.gov.lk/guidelines)
- [Consumer Affairs Authority Act No. 9 of 2003](https://caa.gov.lk/web/images/Act/CAA_Act_E.pdf)
- [Electronic Transactions Act No. 19 of 2006](https://documents.gov.lk/view/acts/2006/5/19-2006_E.pdf)
- [Electronic Transactions (Amendment) Act No. 25 of 2017](https://documents.gov.lk/view/acts/2017/11/25-2017_E.pdf)
- [Inland Revenue Department — VAT](https://www.ird.gov.lk/en/Type%20of%20Taxes/SitePages/Value%20Added%20Tax%20%28VAT%29.aspx)
- [Central Bank — payment cards and mobile payment systems](https://www.cbsl.gov.lk/en/node/168)
- [PayHere application process](https://support.payhere.lk/application-process)
- [National Intellectual Property Office — Intellectual Property Act No. 36 of 2003](https://www.nipo.gov.lk/web/images/pdf_downloads/Intellectual_Property_Act_No_36_of_2003.pdf)
- [Computer Crime Act No. 24 of 2007](https://www.documents.gov.lk/view/acts/2007/7/24-2007_E.pdf)
