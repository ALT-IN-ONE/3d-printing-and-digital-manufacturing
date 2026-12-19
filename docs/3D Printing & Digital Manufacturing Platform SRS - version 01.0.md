# ALT IN ONE

# 3D Printing & Digital Manufacturing Platform

## Software Requirements Specification (SRS)

**Document version:** 1.0 – Proposed Requirements
**Business:** ALT IN ONE
**System:** 3D Printing & Digital Manufacturing Platform
**Document status:** Draft for requirements review

---

# 1. Introduction

## 1.1 Purpose

This document defines the functional and non-functional requirements for the ALT IN ONE 3D Printing & Digital Manufacturing Platform.

The platform will allow customers to request 3D printing and related design services online. It will also provide internal tools for ALT IN ONE staff to manage quotations, customer designs, orders, manufacturing jobs, inventory, payments, quality inspections and deliveries.

The system should support the business from its initial operation through future expansion, including AI-assisted design and printer automation.

## 1.2 Business objectives

The primary objectives are:

1. Allow customers to submit 3D printing and design requests online.
2. Allow customers to obtain estimated prices and confirmed quotations.
3. Allow customers to review and approve created or modified 3D models.
4. Manage customer orders from submission to completion.
5. Manage individual manufacturing jobs separately from customer orders.
6. Support online payments and payment tracking.
7. Provide customers with order and manufacturing progress information.
8. Manage printers, materials and inventory.
9. Manage delivery and courier arrangements.
10. Reduce manual administrative work through future automation.
11. Provide a scalable foundation for future AI-assisted design and smart manufacturing features.

## 1.3 Scope

The platform will initially support:

- Custom 3D printing requests.
- Existing 3D model submissions.
- Sketch, drawing, image and physical-object-based design requests.
- 3D model creation and modification management.
- Quotations and price estimation.
- Customer and guest ordering.
- Order and manufacturing management.
- Online payment management.
- Material inventory management.
- Order tracking and notifications.
- Quality inspection.
- Delivery management.
- Staff and administrator access management.

The system will be expanded in later phases to support AI-assisted 3D model generation, advanced printer integrations and manufacturing automation.

## 1.4 Definitions

| Term               | Definition                                                       |
| ------------------ | ---------------------------------------------------------------- |
| Customer           | A person or business requesting a service.                       |
| Guest customer     | A customer who submits a request without registering an account. |
| Order              | The customer's overall commercial transaction.                   |
| Order Item         | An individual product or component included in an order.         |
| Design             | A digital 3D model associated with an order item.                |
| Design Version     | A specific saved version of a design.                            |
| Quotation          | The official price and conditions offered to the customer.       |
| Print Job          | An internal manufacturing task.                                  |
| Print Attempt      | One execution attempt of a print job.                            |
| Printer            | A registered 3D printer used for manufacturing.                  |
| Material           | Filament, resin or another supported printing material.          |
| Inventory          | The available stock of materials and related supplies.           |
| Quality Inspection | The process of checking manufactured items before delivery.      |
| Courier            | An external delivery service provider.                           |

---

# 2. User Roles and Access Control

## 2.1 User roles

The system should support role-based access control (RBAC).

The proposed roles are:

| Role                | Description                                                                                                           |
| ------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Guest Customer      | A visitor who submits requests without registering.                                                                   |
| Registered Customer | A customer with an account.                                                                                           |
| Administrator       | Has access to all system administration and operational functions.                                                    |
| Order Manager       | Manages customer requests, quotations and orders.                                                                     |
| Design Engineer     | Manages CAD models, design modifications and customer design approvals.                                               |
| Production Operator | Manages print jobs, printers and manufacturing progress.                                                              |
| Inventory Manager   | Manages materials, stock movements and inventory records.                                                             |
| Finance Officer     | Manages quotations, payments, refunds and financial reports.                                                          |
| Delivery Manager    | Manages packaging, dispatch and courier information.                                                                  |
| Investor (Optional) | Has restricted, read-only access to approved business and financial reports, if required by the investment agreement. |

One staff member may have multiple roles when authorized by an administrator.

The system should support permissions assigned to roles rather than hardcoding access rules throughout the application.

## 2.2 Role permissions

| Function               | Customer         | Order Manager | Design Engineer     | Production Operator   | Inventory Manager | Finance Officer  | Delivery Manager | Administrator |
| ---------------------- | ---------------- | ------------- | ------------------- | --------------------- | ----------------- | ---------------- | ---------------- | ------------- |
| Submit requests        | Yes              | Yes           | Yes                 | No                    | No                | No               | No               | Yes           |
| View own orders        | Yes              | Yes           | Assigned orders     | Assigned jobs         | No                | Relevant records | Relevant records | Yes           |
| Manage quotations      | No               | Yes           | Provide design cost | No                    | No                | Yes              | No               | Yes           |
| Manage designs         | View/approve own | View          | Yes                 | View approved version | No                | No               | No               | Yes           |
| Manage print jobs      | No               | View          | View                | Yes                   | No                | No               | No               | Yes           |
| Manage printers        | No               | No            | No                  | Yes                   | No                | No               | No               | Yes           |
| Manage inventory       | No               | View          | No                  | Record consumption    | Yes               | View costs       | No               | Yes           |
| Manage payments        | Pay own          | View          | No                  | No                    | No                | Yes              | No               | Yes           |
| Manage deliveries      | View own         | View          | No                  | No                    | No                | No               | Yes              | Yes           |
| Manage users and roles | No               | No            | No                  | No                    | No                | No               | No               | Yes           |
| View financial reports | Own payments     | Limited       | No                  | No                    | Limited           | Yes              | No               | Yes           |

The Administrator should be able to configure more detailed permissions as the business grows.

## 2.3 Investor access

Investor access is optional and is not required for the initial release.

If introduced, an Investor role should:

- View approved revenue and expense summaries.
- View agreed profit-sharing reports.
- View agreed business performance indicators.
- Have no default access to customer personal information.
- Have no default access to customer design files.
- Have no permission to modify orders, quotations, payments or inventory.
- Have no permission to manage users or system configuration.

Investor access must follow the signed investment agreement.

---

# 3. Functional Requirements

## 3.1 Public Website and Service Catalogue

| ID     | Requirement                                                                                                                      | Priority | Phase |
| ------ | -------------------------------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-001 | The system shall provide a public homepage describing ALT IN ONE and its 3D printing services.                                   | Must     | P1    |
| FR-002 | The system shall display the available services, including 3D printing, design assistance, prototyping and custom manufacturing. | Must     | P1    |
| FR-003 | The system shall display supported printing technologies and materials.                                                          | Must     | P1    |
| FR-004 | The system shall display material descriptions and their intended applications.                                                  | Must     | P1    |
| FR-005 | The system shall display a portfolio or gallery of completed projects.                                                           | Should   | P1    |
| FR-006 | The system shall provide a contact page and customer enquiry facility.                                                           | Must     | P1    |
| FR-007 | The system shall display service availability, general turnaround information and applicable service conditions.                 | Should   | P1    |
| FR-008 | The system shall support ready-made products and direct product purchases.                                                       | Could    | P2    |

The available materials and services displayed to customers must reflect the actual capabilities of the business.

## 3.2 Customer Registration and Authentication

| ID     | Requirement                                                                                                                                 | Priority | Phase |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-009 | The system shall allow customers to register using their email address and required personal information.                                   | Must     | P1    |
| FR-010 | The system shall verify customer email addresses.                                                                                           | Must     | P1    |
| FR-011 | The system shall allow registered customers to log in and log out securely.                                                                 | Must     | P1    |
| FR-012 | The system shall provide a password reset facility.                                                                                         | Must     | P1    |
| FR-013 | The system shall allow customers to manage their profile and contact information.                                                           | Should   | P1    |
| FR-014 | The system shall allow customers to save and manage delivery addresses.                                                                     | Should   | P1    |
| FR-015 | The system shall support guest order submission without requiring registration.                                                             | Must     | P1    |
| FR-016 | The system shall verify the email address provided by a guest customer before allowing access to private order information.                 | Must     | P1    |
| FR-017 | The system shall allow a guest customer to claim previous orders after registering and verifying ownership of the associated email address. | Must     | P1    |
| FR-018 | The system shall prevent customers from accessing orders belonging to other customers.                                                      | Must     | P1    |

### Guest order ownership

A guest order must be associated with a guest customer record containing the customer's verified contact information.

When a guest later registers:

1. The customer verifies the email address.
2. The system identifies eligible guest orders associated with that verified address.
3. The customer confirms that they want to claim the orders.
4. The system associates those orders with the registered account.
5. The order history becomes available through the customer dashboard.

The system must not expose guest orders merely because someone enters another person's email address.

## 3.3 Customer Request and Order Submission

| ID     | Requirement                                                                                                                         | Priority | Phase |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-019 | The system shall allow customers to submit a request for 3D printing services.                                                      | Must     | P1    |
| FR-020 | The system shall allow customers to select the type of request: existing 3D model, sketch/drawing, physical object or idea/concept. | Must     | P1    |
| FR-021 | The system shall allow customers to upload supported 3D model files.                                                                | Must     | P1    |
| FR-022 | The system shall allow customers to upload sketches, technical drawings and reference images.                                       | Must     | P1    |
| FR-023 | The system shall allow customers to provide component dimensions and relevant technical information.                                | Must     | P1    |
| FR-024 | The system shall allow customers to describe the intended use of the component.                                                     | Must     | P1    |
| FR-025 | The system shall allow customers to specify the required quantity.                                                                  | Must     | P1    |
| FR-026 | The system shall allow customers to specify preferred materials and colours, where applicable.                                      | Must     | P1    |
| FR-027 | The system shall allow customers to specify finishing requirements.                                                                 | Should   | P1    |
| FR-028 | The system shall allow customers to provide a required completion date or deadline.                                                 | Should   | P1    |
| FR-029 | The system shall allow customers to select delivery or collection preferences.                                                      | Must     | P1    |
| FR-030 | The system shall allow customers to submit multiple distinct components within one order.                                           | Must     | P1    |
| FR-031 | The system shall generate a unique order reference for each submitted order.                                                        | Must     | P1    |
| FR-032 | The system shall display a submission confirmation to the customer.                                                                 | Must     | P1    |
| FR-033 | The system shall notify relevant staff when a new request is submitted.                                                             | Must     | P1    |
| FR-034 | The system shall allow staff to request additional information or clarification from customers.                                     | Must     | P1    |
| FR-035 | The system shall allow customers to view their submitted request and its current status.                                            | Must     | P1    |

A request submission does not automatically mean that the business has accepted the order or started manufacturing.

The order must pass through the quotation and approval process.

## 3.4 File Management

| ID     | Requirement                                                                                                | Priority | Phase |
| ------ | ---------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-036 | The system shall support configurable file upload limits.                                                  | Must     | P1    |
| FR-037 | The system shall validate uploaded file extensions, MIME types and file contents.                          | Must     | P1    |
| FR-038 | The system shall store uploaded files in private storage.                                                  | Must     | P1    |
| FR-039 | The system shall associate uploaded files with the relevant customer, order and order item.                | Must     | P1    |
| FR-040 | The system shall allow authorized staff to access submitted files.                                         | Must     | P1    |
| FR-041 | The system shall allow authorized staff to upload new design files and revised versions.                   | Must     | P1    |
| FR-042 | The system shall maintain the history of design versions.                                                  | Must     | P1    |
| FR-043 | The system shall generate short-lived signed download links for authorized file access.                    | Must     | P1    |
| FR-044 | The system shall allow customers to access files associated with their own orders, subject to permissions. | Must     | P1    |
| FR-045 | The system shall record relevant file operations, including uploads, replacements and downloads.           | Should   | P1    |
| FR-046 | The system shall support configurable file retention and deletion policies.                                | Must     | P1    |

Initially, supported upload formats should include the formats required by the actual printers and design workflow. Common formats to evaluate include STL, 3MF, OBJ, STEP, IGES, PDF and common image formats.

The system should not assume that every uploaded format can be directly printed.

## 3.5 3D Model Creation, Modification and Approval

| ID     | Requirement                                                                                                           | Priority | Phase |
| ------ | --------------------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-047 | The system shall allow authorized design staff to associate a created or modified model with an order item.           | Must     | P1    |
| FR-048 | The system shall maintain separate versions of a design.                                                              | Must     | P1    |
| FR-049 | The system shall allow design staff to upload preview images of a model.                                              | Must     | P1    |
| FR-050 | The system shall provide customers with an interactive 3D preview of supported models.                                | Should   | P1    |
| FR-051 | The 3D preview shall support rotation, zooming and viewing from different angles.                                     | Should   | P1    |
| FR-052 | The system shall display relevant design information, including dimensions where available.                           | Should   | P1    |
| FR-053 | The system shall allow customers to approve a submitted design version.                                               | Must     | P1    |
| FR-054 | The system shall allow customers to request modifications to a submitted design version.                              | Must     | P1    |
| FR-055 | The system shall record the approval status, customer and approval date.                                              | Must     | P1    |
| FR-056 | The system shall identify which design version has been approved for manufacturing.                                   | Must     | P1    |
| FR-057 | The system shall prevent manufacturing from proceeding using an unapproved design when customer approval is required. | Must     | P1    |
| FR-058 | The system shall notify customers when a new design version is available for review.                                  | Must     | P1    |

### Model approval workflow

A design may have the following statuses:

- DESIGN_PENDING
- DESIGN_IN_PROGRESS
- AWAITING_CUSTOMER_REVIEW
- MODIFICATION_REQUESTED
- APPROVED
- REJECTED
- ARCHIVED

Every new modification should create a new version rather than overwrite the previously approved model.

The customer should be able to identify which version they approved.

## 3.6 Price Estimation and Quotation Management

| ID     | Requirement                                                                                                                     | Priority | Phase |
| ------ | ------------------------------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-059 | The system shall provide a price estimation facility for supported printing requests.                                           | Must     | P1    |
| FR-060 | The system shall allow staff to configure pricing rules and rates.                                                              | Must     | P1    |
| FR-061 | The system shall consider material type and estimated material consumption when calculating prices.                             | Must     | P1    |
| FR-062 | The system shall support machine-time-based pricing where applicable.                                                           | Should   | P1    |
| FR-063 | The system shall support design and CAD labour charges.                                                                         | Must     | P1    |
| FR-064 | The system shall support post-processing, finishing and assembly charges.                                                       | Must     | P1    |
| FR-065 | The system shall support quantity-based pricing and discounts.                                                                  | Should   | P1    |
| FR-066 | The system shall support delivery charges.                                                                                      | Must     | P1    |
| FR-067 | The system shall display an estimated price before the customer confirms a purchase, where sufficient information is available. | Must     | P1    |
| FR-068 | The system shall clearly identify preliminary estimates as non-final prices.                                                    | Must     | P1    |
| FR-069 | The system shall allow authorized staff to review and modify an estimated price.                                                | Must     | P1    |
| FR-070 | The system shall allow authorized staff to create a formal quotation.                                                           | Must     | P1    |
| FR-071 | The quotation shall contain item-level prices and the overall order total.                                                      | Must     | P1    |
| FR-072 | The quotation shall include the applicable material, quantity, design, finishing, delivery and payment information.             | Must     | P1    |
| FR-073 | The system shall allow customers to approve or reject a quotation.                                                              | Must     | P1    |
| FR-074 | The system shall record quotation versions and their approval history.                                                          | Must     | P1    |
| FR-075 | The system shall notify customers when a quotation is created or updated.                                                       | Must     | P1    |
| FR-076 | The system shall support quotation expiry dates.                                                                                | Should   | P1    |

### Pricing calculation

The pricing engine should be configurable and should not rely only on material weight.

A potential pricing structure is:

**Estimated total = Material cost + Machine time cost + Design cost + Finishing cost + Other charges + Delivery cost**

The business may also include:

- Setup and preparation.
- Support structures and material wastage.
- Expected failed-print allowance.
- Machine maintenance and depreciation.
- Packaging.
- Applicable taxes and service charges.

The system should distinguish between an estimate generated from incomplete information and a confirmed quotation reviewed by staff.

For complex models, unsupported materials, tight tolerances or engineering work, the system should allow a manual quotation.

## 3.7 Customer Order Management

| ID     | Requirement                                                                                                        | Priority | Phase |
| ------ | ------------------------------------------------------------------------------------------------------------------ | -------- | ----- |
| FR-077 | The system shall maintain a unique order ID for every customer order.                                              | Must     | P1    |
| FR-078 | The system shall support multiple order items within one order.                                                    | Must     | P1    |
| FR-079 | The system shall maintain separate records for orders, order items and print jobs.                                 | Must     | P1    |
| FR-080 | The system shall display an order summary containing all associated items.                                         | Must     | P1    |
| FR-081 | The system shall maintain the current status of each order.                                                        | Must     | P1    |
| FR-082 | The system shall maintain the status of each order item where separate progress is required.                       | Should   | P1    |
| FR-083 | The system shall allow authorized staff to update order information and statuses.                                  | Must     | P1    |
| FR-084 | The system shall record order status changes and their history.                                                    | Must     | P1    |
| FR-085 | The system shall allow authorized staff to place orders on hold, cancel or reject them with an appropriate reason. | Must     | P1    |
| FR-086 | The system shall allow customers to view their order history.                                                      | Must     | P1    |
| FR-087 | The system shall allow customers to request a repeat order based on an existing order.                             | Could    | P2    |

### Recommended order statuses

- REQUEST_SUBMITTED
- UNDER_REVIEW
- AWAITING_CUSTOMER_INFORMATION
- AWAITING_DESIGN
- AWAITING_DESIGN_APPROVAL
- AWAITING_QUOTATION_APPROVAL
- AWAITING_PAYMENT
- READY_FOR_PRODUCTION
- IN_PRODUCTION
- PARTIALLY_COMPLETED
- QUALITY_CHECK
- READY_FOR_DISPATCH
- OUT_FOR_DELIVERY
- COMPLETED
- ON_HOLD
- CANCELLED
- REJECTED

The system should validate status transitions. For example, an order should not become COMPLETED while required items remain unmanufactured or undelivered.

An order may contain multiple items with different manufacturing progress. The overall order status should reflect that situation rather than assuming all items always progress together.

## 3.8 Manufacturing and Print Job Management

| ID     | Requirement                                                                                   | Priority | Phase |
| ------ | --------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-088 | The system shall allow authorized staff to create print jobs from approved order items.       | Must     | P1    |
| FR-089 | The system shall generate a unique reference for every print job.                             | Must     | P1    |
| FR-090 | The system shall associate each print job with its originating order and order item.          | Must     | P1    |
| FR-091 | The system shall allow a print job to specify the required quantity.                          | Must     | P1    |
| FR-092 | The system shall allow staff to assign a suitable printer to a print job.                     | Must     | P1    |
| FR-093 | The system shall allow staff to specify the material and printing settings used for a job.    | Must     | P1    |
| FR-094 | The system shall record estimated and actual material consumption.                            | Must     | P1    |
| FR-095 | The system shall record estimated and actual printing time.                                   | Should   | P1    |
| FR-096 | The system shall support multiple print attempts for a single print job.                      | Must     | P1    |
| FR-097 | The system shall record the outcome of each print attempt.                                    | Must     | P1    |
| FR-098 | The system shall allow staff to record failed-print reasons.                                  | Must     | P1    |
| FR-099 | The system shall allow staff to record post-processing activities.                            | Should   | P1    |
| FR-100 | The system shall allow staff to update manufacturing progress.                                | Must     | P1    |
| FR-101 | The system shall support production scheduling and job prioritization.                        | Should   | P2    |
| FR-102 | The system shall allow staff to attach manufacturing photographs and relevant notes to a job. | Should   | P1    |

### Recommended print job statuses

- PENDING
- QUEUED
- PREPARATION
- READY_TO_PRINT
- PRINTING
- PRINT_FAILED
- REPRINT_REQUIRED
- PRINT_COMPLETED
- POST_PROCESSING
- QUALITY_CHECK
- PASSED
- FAILED
- CANCELLED

A print job must be separate from its print attempts.

For example, if a print fails twice and succeeds on the third attempt, the system should preserve all three attempts. The print job should not lose its history.

## 3.9 Printer Management

| ID     | Requirement                                                                                      | Priority | Phase |
| ------ | ------------------------------------------------------------------------------------------------ | -------- | ----- |
| FR-103 | The system shall allow administrators to register printers.                                      | Must     | P1    |
| FR-104 | The system shall store printer brand, model, serial/reference number and other relevant details. | Must     | P1    |
| FR-105 | The system shall record each printer's supported printing technology.                            | Must     | P1    |
| FR-106 | The system shall record printer build-volume limitations.                                        | Must     | P1    |
| FR-107 | The system shall record supported materials and relevant printing capabilities.                  | Must     | P1    |
| FR-108 | The system shall allow staff to update printer availability and operational status.              | Must     | P1    |
| FR-109 | The system shall allow staff to record printer maintenance activities.                           | Should   | P1    |
| FR-110 | The system shall allow staff to view jobs assigned to each printer.                              | Should   | P1    |
| FR-111 | The system shall support printer connectivity and automatic status retrieval where supported.    | Could    | P3    |
| FR-112 | The system shall support automatic print-job submission where supported and authorized.          | Could    | P3    |

Printer configuration should be data-driven. A new printer model should be registerable without requiring a complete redesign of the application.

## 3.10 Inventory Management

| ID     | Requirement                                                                                              | Priority | Phase |
| ------ | -------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-113 | The system shall allow authorized staff to register inventory materials.                                 | Must     | P1    |
| FR-114 | The system shall store material type, brand, colour, unit of measurement and other relevant information. | Must     | P1    |
| FR-115 | The system shall record the available stock quantity of each material.                                   | Must     | P1    |
| FR-116 | The system shall allow authorized staff to record new stock purchases and additions.                     | Must     | P1    |
| FR-117 | The system shall record material consumption associated with print attempts.                             | Must     | P1    |
| FR-118 | The system shall record material wastage and failed-print consumption.                                   | Must     | P1    |
| FR-119 | The system shall provide inventory movement history.                                                     | Must     | P1    |
| FR-120 | The system shall support low-stock alerts.                                                               | Should   | P1    |
| FR-121 | The system shall allow staff to record material returns, adjustments and disposal.                       | Should   | P1    |
| FR-122 | The system shall support inventory reservation for confirmed manufacturing jobs.                         | Should   | P2    |

### Inventory rules

Inventory should distinguish between:

1. **Available stock:** Physical stock currently available.
2. **Reserved stock:** Stock allocated to confirmed jobs but not yet consumed.
3. **Consumed stock:** Material actually used in production.
4. **Wasted stock:** Material consumed or discarded due to failed prints, purging, supports or other production losses.

A failed print does not restore the material consumed.

For example:

- A print job is estimated to require 100 g of PLA.
- The job is scheduled and 100 g is reserved.
- The first attempt consumes 60 g but fails.
- The second attempt consumes 105 g and succeeds.

The inventory should record the actual 165 g consumed, not merely the estimated 100 g.

Unused reserved material should be released when a job is cancelled or completed.

The system should use actual consumption records for inventory and cost reporting wherever possible.

## 3.11 Quality Inspection

| ID     | Requirement                                                                                                    | Priority | Phase |
| ------ | -------------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-123 | The system shall allow authorized staff to perform quality inspections on manufactured items.                  | Must     | P1    |
| FR-124 | The system shall record inspection results.                                                                    | Must     | P1    |
| FR-125 | The system shall allow staff to record defects, dimensional issues and other inspection observations.          | Must     | P1    |
| FR-126 | The system shall allow inspection photographs to be attached to the relevant item or job.                      | Should   | P1    |
| FR-127 | The system shall record whether an item passed or failed inspection.                                           | Must     | P1    |
| FR-128 | The system shall support rework or reprint requests following a failed inspection.                             | Must     | P1    |
| FR-129 | The system shall prevent an item from being marked ready for dispatch before required inspection is completed. | Must     | P1    |

## 3.12 Payment Management

| ID     | Requirement                                                                                             | Priority | Phase |
| ------ | ------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-130 | The system shall display the amount payable to the customer.                                            | Must     | P1    |
| FR-131 | The system shall support online payments through an integrated payment gateway.                         | Must     | P1    |
| FR-132 | The system shall support configurable payment requirements, such as full payment or an advance deposit. | Should   | P1    |
| FR-133 | The system shall record payment references, amounts, dates and payment statuses.                        | Must     | P1    |
| FR-134 | The system shall support payment confirmation through verified gateway notifications.                   | Must     | P1    |
| FR-135 | The system shall support payment failure and retry handling.                                            | Must     | P1    |
| FR-136 | The system shall prevent duplicate payment processing for the same payment transaction.                 | Must     | P1    |
| FR-137 | The system shall allow authorized finance staff to record approved offline payments.                    | Should   | P1    |
| FR-138 | The system shall support refunds and refund tracking.                                                   | Should   | P2    |
| FR-139 | The system shall generate payment confirmations and receipts.                                           | Must     | P1    |
| FR-140 | The system shall maintain a history of payment transactions.                                            | Must     | P1    |

### Payment workflow

1. Customer approves the quotation.
2. System displays the payment amount and payment conditions.
3. Customer selects the available payment method.
4. System initiates payment through the payment provider.
5. Payment provider processes the transaction.
6. System receives and verifies the payment result.
7. System updates the payment record.
8. System updates the order's payment status.
9. Customer receives a payment confirmation.

The platform must not rely only on the customer's browser returning to a success page. Payment status must be confirmed through a trusted server-side mechanism.

The system must not store raw card details.

## 3.13 Delivery and Courier Management

| ID     | Requirement                                                                                  | Priority | Phase |
| ------ | -------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-141 | The system shall support customer collection and courier delivery.                           | Must     | P1    |
| FR-142 | The system shall store delivery addresses and relevant contact information.                  | Must     | P1    |
| FR-143 | The system shall allow staff to select or record a courier provider.                         | Must     | P1    |
| FR-144 | The system shall allow staff to record tracking numbers and shipment references.             | Must     | P1    |
| FR-145 | The system shall allow staff to update dispatch and delivery statuses.                       | Must     | P1    |
| FR-146 | The system shall allow customers to view delivery information.                               | Must     | P1    |
| FR-147 | The system shall notify customers when an order is dispatched.                               | Must     | P1    |
| FR-148 | The system shall support courier API integration where available.                            | Could    | P3    |
| FR-149 | The system shall support automatic delivery status updates from integrated courier services. | Could    | P3    |

### Courier integration approach

For the initial release, courier operations may be manual.

Staff can:

- Select a courier provider.
- Enter the shipment reference.
- Record the tracking URL.
- Update the dispatch status.

The system should keep courier information in a configurable structure so that different courier companies can be added later.

An API integration should be introduced only after selecting the actual courier provider and confirming its API capabilities.

## 3.14 Order Tracking and Notifications

| ID     | Requirement                                                                                                          | Priority | Phase |
| ------ | -------------------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-150 | The system shall provide an order tracking facility.                                                                 | Must     | P1    |
| FR-151 | Registered customers shall be able to track orders through their account.                                            | Must     | P1    |
| FR-152 | Guest customers shall be able to track orders through a secure tracking link and verification process.               | Must     | P1    |
| FR-153 | The system shall display relevant order status information.                                                          | Must     | P1    |
| FR-154 | The system shall display manufacturing progress at an appropriate level of detail.                                   | Must     | P1    |
| FR-155 | The system shall display delivery tracking information when available.                                               | Must     | P1    |
| FR-156 | The system shall send email notifications for important order events.                                                | Must     | P1    |
| FR-157 | The system shall send email notifications for quotation creation, design approval requests and payment confirmation. | Must     | P1    |
| FR-158 | The system shall notify customers when their order is ready for collection or dispatched.                            | Must     | P1    |
| FR-159 | The system shall maintain a notification history.                                                                    | Should   | P1    |
| FR-160 | The system shall support additional notification channels, such as SMS or WhatsApp, where appropriate.               | Could    | P3    |

The customer should not necessarily see every internal manufacturing detail.

For example, internal printer calibration notes or operator comments should remain private. The customer-facing tracking interface should show meaningful progress without exposing sensitive internal information.

## 3.15 Administration and Reporting

| ID     | Requirement                                                                                                             | Priority | Phase |
| ------ | ----------------------------------------------------------------------------------------------------------------------- | -------- | ----- |
| FR-161 | The system shall provide an administrative dashboard.                                                                   | Must     | P1    |
| FR-162 | The dashboard shall display important operational information, including new requests, active orders and pending tasks. | Must     | P1    |
| FR-163 | The system shall allow administrators to manage staff accounts and roles.                                               | Must     | P1    |
| FR-164 | The system shall allow authorized staff to manage services, materials and pricing configuration.                        | Must     | P1    |
| FR-165 | The system shall provide order and manufacturing reports.                                                               | Should   | P1    |
| FR-166 | The system shall provide inventory reports.                                                                             | Should   | P1    |
| FR-167 | The system shall provide payment and revenue reports.                                                                   | Should   | P1    |
| FR-168 | The system shall provide job failure and production performance reports.                                                | Could    | P2    |
| FR-169 | The system shall provide investor-specific financial summaries if authorized.                                           | Could    | P2    |
| FR-170 | The system shall maintain an audit log of important administrative and financial actions.                               | Must     | P1    |

---

# 4. Non-Functional Requirements

Non-functional requirements define the quality attributes and operational constraints of the system.

## 4.1 Performance

| ID      | Requirement                                                                                                                                        | Priority |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| NFR-001 | Normal website pages should load within 3 seconds under expected operating conditions.                                                             | Must     |
| NFR-002 | Normal API requests should complete within 2 seconds under expected operating conditions, excluding external services and long-running operations. | Must     |
| NFR-003 | File uploads shall provide progress feedback to users.                                                                                             | Must     |
| NFR-004 | Large file processing, model conversion and other long-running operations should not block normal application requests.                            | Must     |
| NFR-005 | The system should support pagination for large lists of orders, files, payments and other records.                                                 | Must     |
| NFR-006 | The system should optimize images and 3D previews for efficient browser loading.                                                                   | Should   |
| NFR-007 | Price calculations should return results promptly for supported files and configurations.                                                          | Should   |

## 4.2 Security

| ID      | Requirement                                                                                                                                                         | Priority |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| NFR-008 | The system shall enforce authentication and authorization for protected resources.                                                                                  | Must     |
| NFR-009 | The system shall enforce role-based access control on the server side.                                                                                              | Must     |
| NFR-010 | The system shall protect against unauthorized access to customer orders and files.                                                                                  | Must     |
| NFR-011 | Uploaded files shall be stored privately and accessed through short-lived signed links.                                                                             | Must     |
| NFR-012 | The system shall validate uploaded files and apply configurable upload restrictions.                                                                                | Must     |
| NFR-013 | Passwords shall be stored using a suitable secure password-hashing algorithm.                                                                                       | Must     |
| NFR-014 | Sensitive information shall be transmitted over encrypted connections.                                                                                              | Must     |
| NFR-015 | Payment credentials and sensitive card information shall not be stored by the application.                                                                          | Must     |
| NFR-016 | Payment notifications and callbacks shall be verified before updating payment records.                                                                              | Must     |
| NFR-017 | The system shall protect against common web application vulnerabilities, including injection, cross-site scripting and cross-site request forgery where applicable. | Must     |
| NFR-018 | The system shall apply rate limits to sensitive endpoints, including authentication, verification and file-upload operations.                                       | Should   |
| NFR-019 | Administrative and financial actions shall be auditable.                                                                                                            | Must     |
| NFR-020 | Secrets and credentials shall not be stored in source code or publicly accessible files.                                                                            | Must     |

## 4.3 Reliability and Availability

| ID      | Requirement                                                                                                                                     | Priority |
| ------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| NFR-021 | The system shall preserve order, quotation and payment records during normal failures and restarts.                                             | Must     |
| NFR-022 | The system shall maintain consistent records when external payment, email or courier services are unavailable.                                  | Must     |
| NFR-023 | The system shall support automated database backups.                                                                                            | Must     |
| NFR-024 | The system shall support restoration of database and important file data from backups.                                                          | Must     |
| NFR-025 | The system shall prevent duplicate processing of payment callbacks and other retryable external events.                                         | Must     |
| NFR-026 | The system should provide a clear error message when an operation fails.                                                                        | Must     |
| NFR-027 | The initial production target should be at least 99.5% monthly application availability, excluding planned maintenance and third-party outages. | Should   |

## 4.4 Scalability

| ID      | Requirement                                                                                                                                                              | Priority |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------- |
| NFR-028 | The system shall support an increasing number of customers, orders, files and manufacturing jobs without requiring a complete redesign.                                  | Must     |
| NFR-029 | The system shall support adding new printers and materials through configuration and data management.                                                                    | Must     |
| NFR-030 | The system shall support additional staff roles and permissions.                                                                                                         | Must     |
| NFR-031 | The system should support increased application capacity through additional application instances or infrastructure resources.                                           | Should   |
| NFR-032 | Future integrations, including AI services, courier APIs and printer management systems, should be possible without redesigning the core order-management functionality. | Must     |
| NFR-033 | The system should support expansion to multiple manufacturing locations in the future.                                                                                   | Could    |

## 4.5 Maintainability and Extensibility

| ID      | Requirement                                                                                                                    | Priority |
| ------- | ------------------------------------------------------------------------------------------------------------------------------ | -------- |
| NFR-034 | The system shall be organized into clearly separated functional modules.                                                       | Must     |
| NFR-035 | Business rules shall be separated from presentation and infrastructure-specific code.                                          | Must     |
| NFR-036 | Common business rules, such as pricing and order status transitions, shall be implemented consistently.                        | Must     |
| NFR-037 | The system shall support configuration of pricing, materials and printer capabilities without unnecessary source-code changes. | Must     |
| NFR-038 | The system shall maintain clear API and data contracts for integrations.                                                       | Should   |
| NFR-039 | The system shall include automated tests for critical business workflows.                                                      | Must     |
| NFR-040 | The system shall maintain technical documentation for important modules and integrations.                                      | Should   |

## 4.6 Usability and Accessibility

| ID      | Requirement                                                                                                          | Priority |
| ------- | -------------------------------------------------------------------------------------------------------------------- | -------- |
| NFR-041 | The customer-facing website shall be responsive across desktop, tablet and mobile devices.                           | Must     |
| NFR-042 | The customer request process shall use clear labels and understandable instructions.                                 | Must     |
| NFR-043 | The system shall provide useful validation messages and error feedback.                                              | Must     |
| NFR-044 | Technical material and printing terms shall be explained in language understandable to non-technical customers.      | Must     |
| NFR-045 | The system should follow recognized accessibility practices, including keyboard accessibility and adequate contrast. | Should   |
| NFR-046 | The order tracking interface shall present progress in a clear and understandable manner.                            | Must     |

## 4.7 Compatibility

| ID      | Requirement                                                                                                                     | Priority |
| ------- | ------------------------------------------------------------------------------------------------------------------------------- | -------- |
| NFR-047 | The customer website shall support current versions of commonly used desktop and mobile browsers.                               | Must     |
| NFR-048 | The 3D viewer shall support the selected browser-compatible model formats.                                                      | Must     |
| NFR-049 | Printer-specific functionality shall only be enabled for compatible printer models and supported integrations.                  | Must     |
| NFR-050 | The system shall not assume that all printers support the same materials, file formats, slicing settings or network operations. | Must     |

## 4.8 Privacy and Data Management

| ID      | Requirement                                                                                  | Priority |
| ------- | -------------------------------------------------------------------------------------------- | -------- |
| NFR-051 | Customer design files and personal information shall only be accessible to authorized users. | Must     |
| NFR-052 | Customer files shall not be publicly displayed or used in marketing without permission.      | Must     |
| NFR-053 | The system shall maintain defined file retention and deletion policies.                      | Must     |
| NFR-054 | The system shall maintain appropriate records of customer approvals and consent.             | Must     |
| NFR-055 | The system should support export and retrieval of customer order information where required. | Should   |
| NFR-056 | The system shall avoid collecting unnecessary personal information.                          | Must     |

## 4.9 Auditability

| ID      | Requirement                                                                                    | Priority |
| ------- | ---------------------------------------------------------------------------------------------- | -------- |
| NFR-057 | Important changes to orders, quotations, payments and inventory shall be recorded.             | Must     |
| NFR-058 | Audit records shall identify the user or system process responsible for an action.             | Must     |
| NFR-059 | Audit records shall include timestamps and relevant before-and-after values where appropriate. | Should   |
| NFR-060 | Audit records shall be protected from unauthorized modification.                               | Must     |

---

# 5. Printer-Dependent Requirements

Some platform functionality depends directly on the actual printers and their capabilities.

The platform should be designed to accommodate different printers rather than being developed around assumptions about one particular machine.

## 5.1 Printer information that must be configured

For every printer, the system should record:

- Manufacturer and model.
- Printing technology.
- Build volume (X, Y and Z dimensions).
- Supported materials.
- Supported nozzle sizes, where applicable.
- Supported layer heights and relevant print settings.
- Maximum operating temperatures where applicable.
- Supported file formats and slicer profiles.
- Connectivity method.
- Printer management software, if available.
- Maintenance requirements.
- Current operational status.

## 5.2 FDM printer requirements

If the business uses FDM printers, the system should support the relevant configuration and operational information.

Examples include:

- Filament type.
- Filament brand and colour.
- Filament diameter.
- Nozzle temperature.
- Bed temperature.
- Nozzle size.
- Layer height.
- Infill percentage.
- Print speed.
- Support requirements.
- Estimated filament consumption.
- Estimated print duration.

## 5.3 Resin printer requirements

If resin printers are used, the workflow must account for different manufacturing requirements.

Examples include:

- Resin type and properties.
- Resin colour.
- Layer exposure settings.
- Build volume.
- Support structures.
- Washing requirements.
- UV curing requirements.
- Resin consumption.
- Cleaning supplies and protective equipment.

Resin workflows require additional safety and post-processing procedures.

## 5.4 Printer-dependent functionality matrix

| Feature                  | FDM                        | Resin/SLA                  | Depends on printer model? |
| ------------------------ | -------------------------- | -------------------------- | ------------------------- |
| Material inventory       | Filament                   | Resin                      | Yes                       |
| Material consumption     | Filament usage             | Resin usage                | Yes                       |
| Build-volume validation  | Yes                        | Yes                        | Yes                       |
| Slicing                  | FDM slicer                 | Resin slicer               | Yes                       |
| Print-time estimation    | Yes                        | Yes                        | Yes                       |
| Automatic file transfer  | Supported on some printers | Supported on some printers | Yes                       |
| Remote monitoring        | Supported on some printers | Supported on some printers | Yes                       |
| Print progress retrieval | Supported on some printers | Supported on some printers | Yes                       |
| Automatic print control  | Supported on some printers | Supported on some printers | Yes                       |
| Post-processing workflow | Support removal/finishing  | Washing/curing/finishing   | Yes                       |

The exact supported features must be confirmed after identifying the printer models.

---

# 6. Business Rules

The following rules should be enforced consistently throughout the system.

## BR-001 — Order and manufacturing separation

An order represents the customer's overall transaction. An order item represents an individual component. A print job represents a manufacturing operation.

One order may contain multiple order items, and one order item may require multiple print jobs.

## BR-002 — Unique references

Every order, order item, quotation, payment, print job and print attempt must have its own unique identifier.

## BR-003 — Design approval

Where design creation or modification is required, the customer must approve the relevant design version before manufacturing begins.

## BR-004 — Quotation approval

Manufacturing must not begin until the quotation has been approved and the required payment conditions have been satisfied.

## BR-005 — Payment verification

An order must not be marked as paid until the payment has been verified through an authorized payment confirmation process.

## BR-006 — Print job attempts

Every print attempt must be recorded separately. Failed attempts must not be deleted or overwritten.

## BR-007 — Inventory consumption

Actual material consumption must be recorded against the relevant print attempt. Failed prints must be recorded as material consumption and wastage.

## BR-008 — Quality inspection

An item must pass the required quality inspection before it can be marked ready for dispatch.

## BR-009 — Order completion

An order can be completed only after all required order items have passed the relevant manufacturing and delivery requirements.

## BR-010 — Guest order access

Guest customers must verify ownership before accessing private order information. Previous guest orders can be claimed after registration and ownership verification.

## BR-011 — Customer file privacy

Customer files must not be publicly accessible or reused without appropriate authorization.

## BR-012 — Pricing consistency

A confirmed quotation must preserve the prices and conditions that were approved by the customer. Changes must create a new quotation version or an explicitly approved adjustment.

## BR-013 — Printer compatibility

A print job can only be assigned to a printer that supports the required material, process and build dimensions.

## BR-014 — Role permissions

Every protected operation must be authorized according to the user's role and permissions.

---

# 7. System Workflows

## 7.1 Customer order workflow

1. Customer visits the website.
2. Customer selects a service.
3. Customer submits a 3D model, sketch, drawing or idea.
4. Customer provides component specifications and contact information.
5. System creates an order with a unique reference.
6. Staff reviews the request.
7. If required, staff creates or modifies the 3D model.
8. Customer reviews and approves the design.
9. Staff prepares a quotation.
10. Customer reviews and approves the quotation.
11. Customer completes the required payment.
12. Staff prepares the manufacturing jobs.
13. Items are printed and post-processed.
14. Staff performs quality inspections.
15. Approved items are packaged.
16. Items are collected or dispatched through a courier.
17. Customer receives the order.
18. System marks the order as completed.

## 7.2 Order and manufacturing relationship

Example:

```text
Customer
   |
   v
Order: ALT-000125
   |
   +---- Order Item 01: Enclosure
   |          |
   |          +---- Print Job PJ-001
   |                     |
   |                     +---- Attempt 01 (Failed)
   |                     |
   |                     +---- Attempt 02 (Successful)
   |
   +---- Order Item 02: Bracket
   |          |
   |          +---- Print Job PJ-002
   |                     |
   |                     +---- Attempt 01 (Successful)
   |
   +---- Order Item 03: Cable Holder
              |
              +---- Print Job PJ-003
                         |
                         +---- Attempt 01 (Successful)
```

The customer still has one order and one overall quotation.

The manufacturing team has three jobs and four recorded attempts.

## 7.3 Guest customer workflow

```text
Guest visits website
        |
        v
Submits request
        |
        v
Verifies email
        |
        v
Order is created
        |
        v
Receives confirmation email
        |
        v
Uses secure tracking link
        |
        v
Later registers an account
        |
        v
Verifies the same email
        |
        v
Claims previous guest orders
        |
        v
Views order history
```

## 7.4 Design approval workflow

```text
Customer submits idea or sketch
        |
        v
Design staff creates model
        |
        v
Model version is uploaded
        |
        v
Customer receives notification
        |
        v
Customer views 3D preview
        |
        v
     Approved?
       /   \
     No     Yes
     |       |
     v       v
Request   Mark version
changes   as approved
     |       |
     v       v
New version  Continue to quotation/
created      manufacturing
```

---

# 8. Development Phases and Priorities

The system should be implemented incrementally. Each phase should deliver usable business functionality.

## Phase 1 — Core Business and Order Management Platform

**Objective:** Launch the initial digital 3D printing service and support real customer orders.

### Customer-facing features

| Feature                              | Priority |
| ------------------------------------ | -------- |
| Public website and service catalogue | Must     |
| Materials and printing information   | Must     |
| Customer registration and login      | Must     |
| Guest customer ordering              | Must     |
| Email verification                   | Must     |
| File and image upload                | Must     |
| Multi-item order submission          | Must     |
| Customer order dashboard             | Must     |
| Secure guest order tracking          | Must     |
| Order status tracking                | Must     |
| Design preview and approval          | Should   |
| Email notifications                  | Must     |
| Price estimation                     | Must     |
| Confirmed quotations                 | Must     |
| Online payment                       | Must     |
| Delivery and collection options      | Must     |

### Internal administration features

| Feature                      | Priority |
| ---------------------------- | -------- |
| Administrative dashboard     | Must     |
| Customer management          | Must     |
| Order management             | Must     |
| Order item management        | Must     |
| File management              | Must     |
| Design version management    | Must     |
| Quotation management         | Must     |
| Payment management           | Must     |
| Print job management         | Must     |
| Print attempt history        | Must     |
| Manual printer assignment    | Must     |
| Printer registration         | Must     |
| Material inventory           | Must     |
| Material consumption records | Must     |
| Quality inspection           | Must     |
| Manual courier management    | Must     |
| Role-based access control    | Must     |
| Audit logging                | Must     |
| Basic business reports       | Should   |

### Manufacturing operations

- Manual model inspection.
- Manual model repair and modification.
- Manual slicing.
- Manual G-code or printer-file transfer.
- Manual printer operation.
- Manual print monitoring.
- Manual post-processing.
- Manual quality inspection.
- Manual courier booking and tracking updates.

### Phase 1 exclusions

The following features are not necessary for the initial launch:

- AI chatbot.
- AI-generated 3D models.
- Automatic printer control.
- Real-time printer telemetry.
- Automatic courier API integration.
- Fully automated CAD generation.
- Complex production scheduling.
- Advanced business intelligence.

The first release should prioritize the complete order-to-delivery workflow.

## Phase 2 — AI-Assisted Design and Advanced Customer Experience

**Objective:** Reduce manual design work and provide additional value to customers.

| Feature                                   | Priority |
| ----------------------------------------- | -------- |
| AI chatbot for customer assistance        | Should   |
| AI text-to-3D generation                  | Should   |
| AI sketch/image-to-3D generation          | Should   |
| Interactive 3D model preview improvements | Must     |
| Model validation and repair assistance    | Must     |
| Customer design revision management       | Must     |
| Dimension-based parametric CAD generation | Should   |
| AI material recommendations               | Should   |
| Automated printability analysis           | Should   |
| Automated quotation assistance            | Should   |
| Advanced customer communication           | Could    |
| Ready-made product marketplace            | Could    |

AI-generated models must be reviewed and approved before manufacturing.

The chatbot should initially assist customers with service information, file requirements, material selection, order questions and navigation. It should not independently approve engineering designs, guarantee printability or make binding price commitments.

## Phase 3 — Smart Manufacturing and Business Expansion

**Objective:** Improve manufacturing efficiency and support additional printers, locations and business customers.

| Feature                                    | Priority |
| ------------------------------------------ | -------- |
| Printer management integration             | Must     |
| Printer status monitoring                  | Must     |
| Automatic print-job file transfer          | Should   |
| Supported remote print controls            | Should   |
| Automatic print progress updates           | Should   |
| Production scheduling                      | Must     |
| Multi-printer management                   | Must     |
| Advanced inventory forecasting             | Should   |
| Courier API integration                    | Should   |
| Automated production reporting             | Should   |
| Predictive maintenance                     | Could    |
| Multiple manufacturing locations           | Could    |
| B2B customer accounts and recurring orders | Should   |
| Advanced analytics                         | Could    |

The availability of printer automation depends on the actual printer hardware, firmware and supported management software.

---

# 9. Customer Access and Permissions

## 9.1 Non-logged-in customers

A non-logged-in customer should be able to:

- Browse the website.
- View services and materials.
- View the portfolio.
- View pricing information.
- Use available price estimation tools.
- Submit an order request.
- Upload models and reference files.
- Receive a quotation.
- Approve a quotation through a secure link.
- Make payments.
- Track an order using secure guest access.
- Contact support.

Registration should not be a mandatory condition for placing an order.

## 9.2 Logged-in customers

A registered customer should have all guest capabilities, plus:

- Manage their profile.
- Manage delivery addresses.
- View all their orders.
- View quotations and payment history.
- Review and approve designs.
- View manufacturing and delivery progress.
- Download permitted design files.
- Access previously completed orders.
- Claim eligible guest orders.
- Request repeat orders.
- Manage account security.

## 9.3 Staff access

Staff members should see only the information needed to perform their assigned duties.

For example, a production operator should be able to access the approved design, print settings, assigned printer and manufacturing instructions. They should not automatically have access to customer payment credentials or investor financial information.

---

# 10. Data Requirements

The following are the proposed major data entities. This is a conceptual starting point, not a finalized database schema.

| Entity            | Purpose                                             |
| ----------------- | --------------------------------------------------- |
| User              | Registered customers and staff accounts             |
| Role              | System roles                                        |
| Permission        | Individual access permissions                       |
| UserRole          | User-to-role assignments                            |
| CustomerProfile   | Customer-specific information                       |
| CustomerAddress   | Delivery addresses                                  |
| GuestCustomer     | Guest customer contact and verification information |
| Service           | Available business services                         |
| Order             | Customer's main order                               |
| OrderItem         | Individual components in an order                   |
| UploadedFile      | Customer and staff-uploaded files                   |
| Design            | Logical design associated with an order item        |
| DesignVersion     | Individual model revisions                          |
| DesignApproval    | Customer approval records                           |
| Quotation         | Official quotation                                  |
| QuotationItem     | Item-level quotation details                        |
| Payment           | Payment transaction                                 |
| Refund            | Refund records                                      |
| Printer           | Registered printer information                      |
| PrinterCapability | Printer-supported technologies and materials        |
| Material          | Material information                                |
| InventoryStock    | Available material stock                            |
| InventoryMovement | Stock additions, consumption and adjustments        |
| PrintJob          | Manufacturing task                                  |
| PrintAttempt      | Individual printing attempt                         |
| QualityInspection | Inspection records                                  |
| Delivery          | Delivery and collection information                 |
| CourierProvider   | Courier provider configuration                      |
| Notification      | Email and other notification records                |
| AuditLog          | Important system activity records                   |

### Important relationships

- One customer can have multiple orders.
- One order can contain multiple order items.
- One order item can have multiple design versions.
- One order item can have multiple print jobs.
- One print job can have multiple print attempts.
- One print job is assigned to a suitable printer.
- One print attempt can have multiple inventory consumption records.
- One order can have one or more payment transactions.
- One order can have one or more delivery records, if items are dispatched separately.
- One user can have multiple roles.

---

# 11. External System Integrations

The system may communicate with external services.

| Integration                 | Purpose                                              | Phase             |
| --------------------------- | ---------------------------------------------------- | ----------------- |
| Payment gateway             | Online payment processing                            | P1                |
| Email service               | Verification, quotations, order updates and receipts | P1                |
| Object storage              | Private storage for customer models and images       | P1                |
| 3D viewer/rendering library | Browser-based model previews                         | P1                |
| Slicing software            | Preparing models for manufacturing                   | Manual P1         |
| Printer management software | Printer monitoring and control                       | P3                |
| Courier provider            | Shipment creation and tracking                       | Manual P1, API P3 |
| AI 3D generation API        | Sketch/image/text-to-3D                              | P2                |
| AI chatbot service          | Customer assistance                                  | P2                |

All integrations should be isolated behind suitable application interfaces so that one provider can be replaced without rewriting unrelated business functionality.

---

# 12. Assumptions and Constraints

1. ALT IN ONE will initially operate a limited number of printers.
2. Actual printer models have not yet been finalized.
3. The business will initially manage slicing and printing manually.
4. Available materials and services will depend on the actual printer capabilities.
5. A staff member will review customer requests before confirming manufacturing.
6. Customers may submit incomplete or unsuitable models.
7. Not all uploaded designs will be suitable for 3D printing.
8. Some customers will require CAD design or reverse engineering before printing.
9. Design creation and modification may require additional charges.
10. Customers must approve the relevant design and quotation before production.
11. Payment and courier providers will be selected after their availability, fees and API capabilities are evaluated.
12. The investor agreement may introduce additional financial reporting requirements.
13. AI-generated designs will require human review.
14. Customer files and business designs must be handled confidentially.

---

# 13. Out of Scope for the Initial Release

The following are explicitly excluded from Phase 1:

- Training a custom AI 3D generation model.
- Fully automatic sketch-to-CAD conversion.
- Automatic mechanical design validation.
- Automatic control of all printers.
- Real-time video streaming from printers.
- Predictive printer maintenance.
- Automatic courier booking across multiple providers.
- Full accounting and tax management software.
- Multi-location manufacturing management.
- A public marketplace for third-party sellers.

These features may be introduced later if they provide measurable business value.

---

# 14. Acceptance Criteria for Phase 1

Phase 1 should not be considered complete merely because the website is deployed.

The following end-to-end scenarios must work.

## AC-001 — Guest customer submits an order

A guest customer can submit a request, verify their email and receive a unique order reference without creating an account.

## AC-002 — Multiple components in one order

A customer can submit three different components within one order. The system creates one order with three order items.

## AC-003 — Design review and approval

A customer can view a created or modified model, review its available preview and approve the correct design version.

## AC-004 — Quotation approval

Staff can create a quotation containing item-level charges. The customer can review and approve or reject it.

## AC-005 — Payment

A customer can pay through the integrated payment gateway. The order's payment status is updated only after verified payment confirmation.

## AC-006 — Manufacturing management

Staff can create separate print jobs for the three order items and record their manufacturing progress independently.

## AC-007 — Failed print handling

A failed print attempt is recorded, including the reason and material consumed. A subsequent successful attempt is recorded without deleting the failed attempt.

## AC-008 — Inventory updates

Inventory records reflect actual material consumption, including failed prints and wastage.

## AC-009 — Quality inspection

Staff can record inspection results and prevent failed items from being dispatched.

## AC-010 — Order tracking

The customer can see the relevant progress of all items under the same order.

## AC-011 — Delivery

Staff can record courier information and tracking references. The customer can view dispatch and delivery information.

## AC-012 — Guest order claim

A guest customer can register later, verify ownership of the same email address and access previously submitted orders.

## AC-013 — Authorization

Customers cannot access other customers' orders or files. Staff members cannot perform operations outside their assigned permissions.

## AC-014 — Notifications

The system sends appropriate emails for request submission, design approval, quotation, payment and delivery events.

## AC-015 — Audit and recovery

Important operational actions are recorded, and the system can recover relevant records from backups.

---

# 15. Open Decisions Before Architecture and Technology Selection

The following business decisions must be clarified before finalizing the detailed design.
(check [docs\decisions\Open Decisions Before Architecture and Technology Selection.md](<docs\decisions\Open Decisions Before Architecture and Technology Selection.md>) for Clarified decisions)

| ID    | Decision                                                                         | Why it matters                                                                  |
| ----- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| D-001 | Exact printer brands and models                                                  | Determines slicing, materials, file formats and integration capabilities.       |
| D-002 | FDM, resin or both                                                               | Determines manufacturing workflows and inventory requirements.                  |
| D-003 | Which materials will be offered initially                                        | Determines material catalogue and pricing configuration.                        |
| D-004 | Whether customers can purchase ready-made products                               | Determines whether a product catalogue and shopping cart are needed in Phase 1. |
| D-005 | Which file formats will be accepted                                              | Determines file validation and model conversion requirements.                   |
| D-006 | Whether the business will provide CAD design and reverse engineering from launch | Determines design workflows and service pricing.                                |
| D-007 | How price estimation will be calculated                                          | Determines slicer integration and pricing rules.                                |
| D-008 | Whether full payment or an advance deposit is required                           | Determines payment and order confirmation rules.                                |
| D-009 | Which payment gateway will be used                                               | Determines payment integration.                                                 |
| D-010 | Which courier providers will be used                                             | Determines delivery workflows and possible API integration.                     |
| D-011 | Whether customer design files can be retained after order completion             | Determines retention and deletion policies.                                     |
| D-012 | Whether investors require platform access                                        | Determines whether an investor reporting role is necessary.                     |
| D-013 | Whether one order can be dispatched in multiple shipments                        | Determines delivery and order completion rules.                                 |
| D-014 | Whether customers can cancel after payment or production begins                  | Determines cancellation, refund and manufacturing rules.                        |
| D-015 | Whether a minimum order value or minimum printing fee will apply                 | Determines pricing and quotation rules.                                         |

---

# 16. Final Recommendation

The first release should focus on a reliable order-to-delivery process rather than attempting to automate every part of 3D manufacturing.

The most important design decisions are:

1. Keep orders, order items, print jobs and print attempts separate.
2. Support guest and registered customers.
3. Allow customers to review and approve design versions.
4. Separate estimated pricing from confirmed quotations.
5. Keep payments, inventory and manufacturing records consistent.
6. Use configurable printer and material information.
7. Support manual manufacturing operations initially.
8. Protect customer files through private storage and short-lived access links.
9. Keep roles and permissions configurable.
10. Design the system so future AI, courier and printer integrations can be added without replacing the core platform.

**The target is a simple, modular and maintainable system that supports the real business today and can grow with ALT IN ONE tomorrow.**
