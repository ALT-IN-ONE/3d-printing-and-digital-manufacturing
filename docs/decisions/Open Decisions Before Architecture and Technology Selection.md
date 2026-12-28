# 15. Adopted Business Decisions and Pending Policy Details

D-001 to D-015 record adopted business directions. They are not open architecture questions. D-014 and D-015 still require the policy details listed after the table; implementation must keep those values configurable until the business confirms them.

| ID    | Decision                                                                         | Why it matters                                                                  | Adopted direction                                                                                                                                                                             |
| ----- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| D-001 | Exact printer brands and models                                                  | Determines slicing, materials, file formats and integration capabilities.       | Bambu lab x2d combo (for the beginning, planning to expand)                                                                                                                                   |
| D-002 | FDM, resin or both                                                               | Determines manufacturing workflows and inventory requirements.                  | FDM for now                                                                                                                                                                                   |
| D-003 | Which materials will be offered initially                                        | Determines material catalogue and pricing configuration.                        | PLA+, PETG, ABS, ASA                                                                                                                                                                          |
| D-004 | Whether customers can purchase ready-made products                               | Determines whether a product catalogue and shopping cart are needed in Phase 1. | Yes                                                                                                                                                                                           |
| D-005 | Which file formats will be accepted                                              | Determines file validation and model conversion requirements.                   | STL, 3MF, OBJ                                                                                                                                                                                 |
| D-006 | Whether the business will provide CAD design and reverse engineering from launch | Determines design workflows and service pricing.                                | Yes                                                                                                                                                                                           |
| D-007 | How price estimation will be calculated                                          | Determines slicer integration and pricing rules.                                | Based on printer essential costs such as electricity, material cost, printer weariness costs + profit (investors + ours (agreed amount will be deducted until the printer’s price covered))  |
| D-008 | Whether full payment or an advance deposit is required                           | Determines payment and order confirmation rules.                                | full payment                                                                                                                                                                                  |
| D-009 | Which payment gateway will be used                                               | Determines payment integration.                                                 | Start with PayHere Lite plus direct bank transfer; keep PayHere plan limits configurable and offer bank transfer above the configured card limit                                                                                       |
| D-010 | Which courier providers will be used                                             | Determines delivery workflows and possible API integration.                     | Sri Lanka Post (Speed Post / Parcel)  and Koombiyo Delivery                                                                                                                                   |
| D-011 | Whether customer design files can be retained after order completion             | Determines retention and deletion policies.                                     | Retained for 60 days after order completion                                                                                                                                                   |
| D-012 | Whether investors require platform access                                        | Determines whether an investor reporting role is necessary.                     | No need                                                                                                                                                                                       |
| D-013 | Whether one order can be dispatched in multiple shipments                        | Determines delivery and order completion rules.                                 | No (Single shipment per order in Phase 1; all items in an order ship together once custom prints are complete).                                                                               |
| D-014 | Whether customers can cancel after payment or production begins                  | Determines cancellation, refund and manufacturing rules.                        | Customers may request cancellation. Refund eligibility depends on the published terms, order state, costs already incurred and any legal obligations; every decision and exceptional refund must be auditable. |
| D-015 | Whether a minimum order value or minimum printing fee will apply                 | Determines pricing and quotation rules.                                         | There is no minimum total order value initially. A configurable minimum printing fee may apply by material after the business approves the fee table.                                         |

## Pending policy details within adopted decisions

### D-014 — cancellation and refunds

The direction to allow cancellation requests is confirmed, but “no refund” is not yet a complete policy. Before checkout is implemented, the business and legal reviewer must decide what happens in each scenario:

- the customer cancels before quotation acceptance or payment;
- the customer cancels after payment but before material is committed or production begins;
- production has started or custom design work has already been performed;
- ALT IN ONE rejects or cannot fulfil the order;
- an item is defective, damaged, late, incorrectly described or lost in delivery;
- a mixed order contains both ready-made products and custom work; and
- PayHere, bank transfer, courier fees or non-card refunds create non-recoverable charges.

The final policy must define who may approve an exception, how partial refunds are calculated, which payment methods can be refunded automatically, customer notification, evidence retention and accounting treatment.

### D-015 — minimum charges

The absence of a minimum overall order value is confirmed. The following pricing details are still pending:

- whether every custom-print line has a base setup/handling fee;
- the minimum fee for each material and whether colour, nozzle or finishing changes it;
- whether multiple small parts in one build share the minimum fee;
- how design labour, failed-print allowance, tax and delivery interact with the minimum; and
- whether staff may override the minimum and how that override is audited.

Implementation may build a configurable pricing rule, but production fee values must not be guessed by developers.
