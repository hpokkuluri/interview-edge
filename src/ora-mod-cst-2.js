// Cost Management — part 2: setups, cost methods, accounting, manufacturing, close and troubleshooting.
QB['ora-mod-cst'] = (QB['ora-mod-cst'] || []).concat([
['Setup', 'How do inventory organizations map to cost organizations and cost books?', `**Why they ask:** foundational costing design.

**Answer:**
"Inventory organizations are grouped into cost organizations, which own costing policies. Each cost organization is assigned to one or more cost books — the primary book for the ledger, and optionally other books for different methods or currencies. Valuation structures and valuation units decide whether cost is held at cost-organization, inventory-organization or subinventory level."

Tip: Explain why you'd group orgs under one cost organization: shared cost across sites.`, 'D', 'S', null, {t:1, f:["When would you value at subinventory level?", "When the same item must carry different costs in different subinventories, such as consigned or quarantined stock."]}],
['Setup', 'What are cost profiles and default cost profiles?', `**Why they ask:** a key setup that confuses many.

**Answer:**
"A cost profile tells Fusion how to cost an item: the cost method (standard, perpetual average, actual), the valuation structure, and whether to use cost elements for material and overhead. Default cost profiles apply profiles by cost organization and item category, so new items get costed without manual setup."

Tip: Missing cost profiles are a common reason transactions don't cost.`, 'D', 'M', null, {f:["What happens if an item has no cost profile?", "Its transactions error in the cost processor until a profile or default profile is assigned."]}],
['Methods', 'Compare standard, perpetual average and actual (FIFO/LIFO) costing.', `**Why they ask:** method choice drives margins and variances.

**Answer:**
"Standard cost fixes item cost for a period and records differences as variances — good for manufacturers who want stable costs. Perpetual average recalculates unit cost with each receipt — simple for distributors. Actual costing with FIFO or LIFO layers values issues from specific receipt layers — needed where traceable actual cost matters. The choice depends on industry, controls and how finance wants to see margins."

Tip: Tie the method to business type.`, 'B', 'M', null, {t:1, f:["What is a cost layer?", "A quantity and cost from a specific receipt, consumed in FIFO or LIFO order under actual costing."]}],
['Overhead', 'How are overheads applied in Fusion Cost Management?', `**Why they ask:** full cost and margins.

**Answer:**
"Overhead rules apply overhead cost elements at receipt or in manufacturing, as a rate per unit, a percentage of material, or by resource. For example, a 5% material handling overhead on receipts. The absorbed overhead credits an absorption account, and finance compares absorbed versus actual overhead in GL."

Tip: Mention absorption accounts and the variance review.`, 'D', 'M', null, {f:["Where do you see over or under absorption?", "In GL, comparing overhead absorption accounts to actual overhead spend."]}],
['Manufacturing', 'How does work-in-process costing work for discrete manufacturing?', `**Why they ask:** manufacturing cost flow.

**Answer:**
"Material issues and resource charges to a work order build WIP value. On completion, finished goods are valued at standard or actual cost and WIP is relieved. Under standard cost, differences become variances at work order close — like material usage and resource efficiency. Accounting moves from inventory to WIP to finished goods."

Tip: Name the variances at work order close.`, 'D', 'S', null, {t:1, f:["Why close work orders promptly?", "So variances are recognized in the right period and WIP doesn't carry stale balances."]}],
['Manufacturing', 'What are the main manufacturing variances?', `**Why they ask:** explaining margins to finance.

**Answer:**
"Material usage variance when more or less material is used than standard; resource or labor efficiency variance when hours differ; resource rate variance when rates differ; overhead variances; and scrap variance. Each tells operations something different, so I report them separately by work order and product."

Tip: Link each variance to an operational cause.`, 'D', 'M', null, {f:["What causes a big material usage variance?", "Wrong bill of materials, scrap not reported, or wrong backflush settings."]}],
['Receipt Accounting', 'How does Receipt Accounting create accrual entries?', `**Why they ask:** the bridge between purchasing and AP.

**Answer:**
"When goods are received and delivered, Receipt Accounting debits inventory or expense and credits the receipt accrual (uninvoiced receipts). When the AP invoice is matched and accounted, AP debits the accrual and credits liability. Any price difference becomes invoice price variance. For period-end accrual items, the accrual is created only at period end."

Tip: Use the uninvoiced receipts term.`, 'B', 'M', null, {t:1, f:["How do you reconcile the accrual account?", "Use the Accrual Reconciliation report and clear aged or write-off items with review."]}],
['Receipt Accounting', 'How do you handle old balances in the accrual account?', `**Why they ask:** a common month-end mess.

**Answer:**
"Run the accrual reconciliation, group by PO and age, and find causes: receipts without invoices, invoices matched to the wrong PO, or quantity differences. Fix with corrections, matching or receipt adjustments. Items confirmed as not payable can be written off through the accrual clearing process with approval."

Tip: Mention write-off with approval.`, 'D', 'M', null, {f:["What causes accrual mismatches?", "Invoices matched to the wrong PO line, receipt corrections, or quantity and price differences."]}],
['Transfers', 'How are transfers between inventory organizations costed?', `**Why they ask:** multi-org cost flows.

**Answer:**
"Direct transfers move inventory and cost between orgs immediately. In-transit transfers keep the value in transit until receipt. Transfer price or cost can be used depending on whether the orgs are in different legal entities. Cross-entity transfers can include intercompany profit, which is eliminated at consolidation."

Tip: Mention in-transit valuation.`, 'D', 'S', null, {f:["When is a transfer price used?", "When moving goods between legal entities, so each entity books revenue and cost at the agreed price."]}],
['COGS', 'How is cost of goods sold recognized with revenue in Fusion?', `**Why they ask:** matching principle.

**Answer:**
"When goods ship, cost moves to deferred COGS. When Revenue Management or Receivables recognizes revenue, Cost Management recognizes the matching percentage of COGS. So cost and revenue land in the same period, including partial recognition."

Tip: Tie it to ASC 606.`, 'D', 'M', null, {f:["What happens if revenue is never recognized?", "COGS stays deferred, which shows up as an aged deferred COGS balance to investigate."]}],
['Scrap', 'How are scrap and cycle count adjustments costed?', `**Why they ask:** inventory adjustments.

**Answer:**
"Scrap and miscellaneous issues reduce inventory at current cost and debit the account on the transaction, like scrap expense. Cycle count adjustments post to an adjustment account set on the count. I make sure these accounts are controlled and reviewed, because they hide shrinkage."

Tip: Review adjustment accounts monthly.`, 'B', 'M', null, {f:["Who should approve large adjustments?", "Operations and finance, based on value thresholds."]}],
['Close', 'What prevents the cost period from closing?', `**Why they ask:** close troubleshooting.

**Answer:**
"Untransferred or uncosted transactions, errors in the cost processor, pending receipt accounting, work orders not processed, or accounting not created. I run the cost processor and create accounting, review the period close exceptions, fix errors and then close."

Tip: Name the exceptions report.`, 'B', 'M', null, {f:["Can you reopen a cost period?", "Some periods can be reopened per setup, but it affects reporting and should be controlled."]}],
['Troubleshooting', 'Costed transactions show a wrong account. Where do you look?', `**Why they ask:** practical skill.

**Answer:**
"Check the SLA rules for the cost accounting event class, the valuation structure, default accounts on the inventory organization and subinventory, and the account on the transaction itself. Run accounting in draft for a sample. Once the rule is fixed, future transactions are correct; past ones may need correction entries."

Tip: Distinguish fixing future versus past entries.`, 'D', 'M', null, {f:["Can you re-account a transaction already transferred to GL?", "Not simply; you correct with adjustments or manual entries through proper processes."]}],
['Pharma', 'What costing considerations matter for a pharmaceutical or regulated company?', `**Why they ask:** industry knowledge.

**Answer:**
"Lot-level traceability, quarantine and QA-hold inventory valued separately, expiry and write-offs, standard costs for planning with clear variance analysis, and sometimes actual costing for batches. Clinical or R&D inventory may be expensed instead of capitalized. Controls and audit trails matter for SOX and regulators."

Tip: Mention quarantine valuation and expiry write-offs.`, 'D', 'S', null, {f:["How do you handle expired inventory?", "Move it to a reject or scrap subinventory and write it off with approval."]}],
['Reporting', 'How do you report gross margin by product using cost data?', `**Why they ask:** business value.

**Answer:**
"Combine revenue from Receivables or Revenue Management with recognized COGS by item, using OTBI subject areas or Fusion Data Intelligence. Use item categories for product lines, and reconcile totals to GL. Standard cost variances can be reported separately or allocated, depending on how finance wants margins."

Tip: Decide whether variances go into product margin.`, 'B', 'M', null, {f:["Should variances be allocated to products?", "It depends; some companies keep them as a period cost, others allocate to show true product margin."]}],
['Scenario', 'Inventory valuation is 2 million higher than GL. How do you investigate?', `**Why they ask:** a classic problem.

**Answer:**
"Compare by period and account: check untransferred or unaccounted transactions, manual GL journals hitting inventory accounts, accounting errors, different cut-off timing, and wrong default accounts. Use the inventory valuation and GL account analysis reports, reconcile by subinventory and item category, then correct the cause."

Tip: Manual GL journals to inventory are a frequent cause.`, 'D', 'S', null, {f:["How do you stop manual journals to inventory accounts?", "Restrict those accounts with CVRs or security so only subledgers post there."]}],
['Implementation', 'What do you convert for Cost Management at go-live?', `**Why they ask:** cutover planning.

**Answer:**
"On-hand quantities with cost at each org and subinventory, lot and serial details, standard costs if used, open work orders with WIP value, and in-transit shipments. GL inventory balances must match converted valuation, so I reconcile after each mock conversion."

Tip: Reconcile converted valuation to GL each mock.`, 'B', 'M', null, {f:["How do you load opening cost?", "With the on-hand load carrying unit cost, or by loading standard costs first and then quantities."]}],
['Landed Cost', 'How do you account for freight and duty on inbound shipments?', `**Why they ask:** true product cost.

**Answer:**
"With Landed Cost Management, estimated charges like freight, duty and insurance are added at receipt, then trued up when actual invoices arrive. Without it, these costs may go to expense or a separate freight account, understating item cost. For importers, landed costs significantly affect margins."

Tip: Mention estimate-then-true-up.`, 'D', 'M', null, {f:["Where does the true-up go?", "To inventory if still on hand, or to COGS or variance if already sold."]}],
['Controls', 'Which SOX controls apply to cost management?', `**Why they ask:** compliance.

**Answer:**
"Approval of standard cost updates, review of large adjustments, monthly inventory-to-GL reconciliation, accrual reconciliation review, restricted access to cost setup, and review of variance accounts. Changes to cost profiles or SLA rules go through change management."

Tip: Standard cost update approval is a key control.`, 'B', 'M', null, {f:["Why is a standard cost update risky?", "It revalues all on-hand inventory and posts a revaluation entry immediately."]}],
['Why It Matters', 'Why should a finance lead understand Cost Management?', `**Why they ask:** cross-functional value.

**Answer:**
"Inventory and COGS are often the largest numbers on a manufacturer's balance sheet and P&L. Finance needs to know how costs are built, where variances come from and how inventory reconciles to GL, otherwise close and audits suffer. Understanding costing lets me partner with supply chain instead of just receiving numbers."

Tip: Make it about close and audit quality.`, 'B', 'M', null, {f:["What is the first cost report you check at close?", "Inventory valuation versus GL by account and organization."]}]
]);
