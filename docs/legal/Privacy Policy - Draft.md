# ALT IN ONE 3D Platform - Privacy Policy

**Status:** Working draft - not approved for publication
**Draft date:** 28 December 2026
**Drafting guidance updated:** 30 December 2026
**Owner:** Privacy/legal owner to be assigned

This draft describes the intended data handling of the Phase 1 platform. It must be completed from the real data map, provider contracts and Sri Lankan legal advice before publication. Text marked **[TO CONFIRM]** is unresolved.

The platform is still being implemented. References to data collection, providers, security and deletion describe the intended design rather than verified operating controls. Update this draft as decisions and deployed settings become known. Before publication, compare it with the actual data fields, provider accounts, cookies, logs, retention jobs and recovery process; disclose only processing that is enabled and verify every claimed control. Drafting can start before the complete application exists.

## 1. Who controls personal data

The intended data controller is **[TO CONFIRM: full legal/registered business name]**, trading as ALT IN ONE.

- Address: **[TO CONFIRM]**
- Privacy email: **[TO CONFIRM: privacy@altinone.com or final address]**
- Telephone: **[TO CONFIRM]**
- Data-protection contact or DPO, if required: **[TO CONFIRM]**

## 2. Data we collect

Depending on the customer's use, we may collect:

- account identity, verified email, password hash, Google identity reference (`sub`) and sign-in/security events;
- name, phone number, billing/delivery/collection address and saved profile details;
- guest verification and order-claim records;
- order requests, descriptions, dimensions, intended use, material/colour/finish preferences and deadlines;
- uploaded 3D models, drawings, images, receipts, design versions and approval history;
- quotation, price, payment status/reference, bank-transfer verification, receipt and refund records (not raw card details);
- product, stock, fulfilment, courier, tracking, support and complaint records;
- device/network and security information such as IP address, timestamps, browser details, session identifiers, rate-limit and audit events; and
- privacy-minimized website events and error/uptime information after configured redaction.

## 3. How data is obtained

Data comes from customers, authorized staff, Google sign-in, PayHere payment callbacks, banks through manual staff verification, couriers, security/monitoring systems and records created while quoting, designing, manufacturing, delivering and supporting an order.

## 4. Why we use data

We intend to use personal data to:

- create and secure accounts and verify identity/email;
- link sign-in methods safely and notify customers of security changes;
- receive requests, assess files, issue quotations and record approvals;
- manufacture, inspect, sell, deliver and support orders;
- process and reconcile payments, prevent duplicate/fraudulent approval and handle refunds;
- send service messages and respond to enquiries or complaints;
- operate, protect, debug, back up and recover the platform;
- meet accounting, consumer, legal, security and dispute obligations; and
- understand privacy-minimized product usage and service availability.

**[TO CONFIRM with legal adviser: map each purpose/category to the applicable Sri Lankan lawful basis and state when consent is used or withdrawn.]**

## 5. Google sign-in and account linking

Google sign-in is optional. We use the validated Google `sub` as the stable provider identifier and may receive name, email and email-verification/workspace claims. Automatic linking is limited to the approved authority rules; other addresses require ALT IN ONE email verification. Different emails require an already authenticated customer and explicit confirmation. We notify the customer when a sign-in method is added.

Google sign-in does not automatically claim guest orders, and customer Google linking is not used for staff accounts. Customers may continue using or set email/password credentials under the account rules.

Before production, the Google consent screen must link to the approved Privacy Policy. **[TO CONFIRM: exact Google scopes, retention and disconnect/deletion behavior.]**

## 6. Payments

PayHere processes card-payment information under its own notice and terms. ALT IN ONE does not store raw card details. We store the order/payment identifiers, amount, currency, status and verified callback/audit history needed to reconcile the transaction.

For bank transfer, a customer may upload a receipt. Authorized finance staff verify the transfer against the bank statement; screenshots are not treated as conclusive evidence. We record the minimum details needed to prevent transaction reuse and reconcile accounts.

## 7. Service providers and disclosures

The planned providers are:

| Provider/category | Intended purpose | Data-control rule |
| --- | --- | --- |
| Render (Singapore) | Web/API hosting and scheduled work | Application requests and operational logs; redact unnecessary personal data |
| Neon | PostgreSQL database and point-in-time recovery | Account, order and operational records |
| Cloudflare R2 | Primary private object storage | Customer files under non-identifying keys where practical |
| Backblaze B2 | Encrypted database exports and private file backup | Separate credentials; retention-aware deletion and tested restore |
| Resend | Transactional email | Only recipient and message data required for delivery |
| Google | Optional sign-in | Minimum OpenID Connect claims/scopes |
| PayHere | Card payment | Payment/order fields required by the gateway; no analytics reuse by us |
| Umami Cloud | Product analytics | Privacy-minimized events with no customer/contact/file/payment data |
| Sentry | Error monitoring | Redacted technical errors; no sensitive URLs, tokens or customer content |
| Better Stack | Uptime monitoring | Availability/health data; no customer content |
| Couriers | Delivery | Minimum recipient, address, phone and shipment details |

We must not send names, email addresses, phone numbers, postal addresses, payment details, customer filenames/content, authentication tokens, signed URLs or tracking links to analytics, error or uptime tools. Sensitive query parameters must be removed before logging or reporting.

**[TO CONFIRM before publication: provider legal entities, processing locations, subprocessors, contracts, international-transfer mechanism and customer-facing links.]**

We may disclose information when required by law, to protect people/platform rights, or during a properly controlled business transaction. **[TO CONFIRM final wording and procedure.]**

## 8. Cookies, sessions and analytics

Secure HTTP-only cookies are used for server-side sign-in sessions and security. Umami Cloud is selected for privacy-minimized analytics and should be configured without customer identifiers or sensitive URLs. **[TO CONFIRM from the final deployment: complete cookie/storage list, durations, whether consent is legally required and the preference/withdrawal mechanism.]**

## 9. Retention and deletion

Current retention baseline:

| Data | Intended period/action |
| --- | --- |
| Completed-order customer design files | Delete from primary and backup storage 60 days after order completion, unless an authorized legal hold applies |
| B2 older/hidden file versions | Configure lifecycle deliberately; **[TO CONFIRM whether a disclosed short safety window such as seven days is retained]** |
| Independent database exports | Four-hourly copies for 2 days; one daily copy for 30 days, encrypted |
| Unverified guest/cancelled/rejected uploads | **[TO CONFIRM O-07 before publication]** |
| Account, order, quotation, approval, payment, invoice, audit and tax records | **[TO CONFIRM per legal/accounting retention schedule]** |
| Email, analytics, error and uptime provider data | **[TO CONFIRM configured/provider retention]** |

Deletion jobs are idempotent and audited. A legal hold must be authorized, limited and recorded. Minimal metadata or hashes may remain where law, fraud prevention, security or dispute records require them; the final schedule must state those categories and periods.

## 10. Security

Controls include access by role, secure HTTP-only sessions, password hashing, verified account linking, encryption in transit, private object storage, short-lived signed links, quarantined uploads, separate environment credentials, audit records, monitoring, isolated backups and restore tests. No online system can guarantee absolute security.

**[TO CONFIRM: incident/breach contact process, notification assessment and response time required by applicable law.]**

## 11. Customer choices and rights

Subject to applicable law, customers may ask to access, correct, export or delete their information, object to or restrict some processing, withdraw consent where consent is relied on, or complain to the relevant authority. Some data may need to remain for orders, payments, legal obligations, security or disputes.

Requests should be sent to **[TO CONFIRM privacy email]**. We will verify identity before releasing or changing protected data. **[TO CONFIRM response period, request log, authorized-agent rules and appeal/complaint route.]**

## 12. Children

The service is not intentionally designed for young children. **[TO CONFIRM minimum age, guardian-consent process and deletion procedure with legal advice.]**

## 13. Changes to this policy

The published policy will show an effective date and version. Material changes will be communicated through the platform or customer contact details where appropriate. Accepted policy versions will be recorded where consent or contract evidence requires it.

## 14. Contact and complaints

Privacy questions or requests may be sent to **[TO CONFIRM privacy email, phone and postal address]**. **[TO CONFIRM the Sri Lankan supervisory/complaint details applicable at launch.]**

## Publication blockers

- [ ] Verify the described data handling and security controls against the actual release and provider configuration; remove claims about features or controls that are not operating.
- [ ] Complete the controller identity, privacy contact and data map.
- [ ] Confirm lawful bases, individual-right workflow, age rules and breach procedure.
- [ ] Confirm every provider contract, region, subprocessor and cross-border safeguard.
- [ ] Decide O-07 and the B2 version safety window; configure lifecycle to match this policy.
- [ ] Approve statutory/accounting, audit, support and provider retention periods.
- [ ] Inventory actual cookies/local storage and confirm the analytics consent approach.
- [ ] Obtain qualified Sri Lankan legal review and record approver/effective date/version.
