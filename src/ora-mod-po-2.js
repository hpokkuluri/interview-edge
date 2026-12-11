// Procurement & Sourcing — part 2.
QB['ora-mod-po'] = (QB['ora-mod-po'] || []).concat([
['Receiving', 'What are the receipt routing options and when do you use them?', `**Why they ask:** receiving design.

**Answer:**
"Standard receipt receives and delivers in one step or two; inspection required adds an inspection step before delivery; direct delivery receives and delivers at once. Inspection suits regulated or high-value items; direct delivery suits low-risk goods."

Tip: Link routing to quality needs.`, 'B', 'M', null, {f:["Where is routing set?", "On the item, supplier, PO line schedule or receiving parameters."]}],
['Receiving', 'How do receipt corrections and returns to supplier work?', `**Why they ask:** exception handling.

**Answer:**
"Corrections adjust received quantities for errors. Returns send goods back to the supplier, reducing received quantity and creating a debit memo in AP if set up. Both update receipt accounting and matching."

Tip: Mention automatic debit memos.`, 'B', 'M', null, {f:["What is a debit memo for returns?", "A negative invoice automatically created to recover money for returned goods."]}],
['Matching', 'How do you decide 2-way, 3-way or 4-way matching for each PO?', `**Why they ask:** control design.

**Answer:**
"Services or low-risk items often use 2-way (PO and invoice). Goods use 3-way, adding receipt. Inspected goods use 4-way, adding inspection acceptance. The match level can default from item, supplier or category and be set on PO schedules."

Tip: Match level by risk.`, 'B', 'M', null, {t:1, f:["Why not 3-way for services?", "There's often no physical receipt; some companies still require a service receipt for control."]}],
['Approvals', 'How do you design PO approval rules in BPM?', `**Why they ask:** approvals design.

**Answer:**
"Define approval rules by amount, category, business unit, project or requester, using hierarchies like supervisor or position, or approval groups. Keep the number of rules manageable, include delegation and escalation, and test every path with a matrix."

Tip: Test with an approval matrix.`, 'D', 'M', null, {f:["What is an approval group?", "A defined list of approvers used for specific rules, like IT purchases."]}],
['Budgetary Control', 'How does budgetary control work in procurement?', `**Why they ask:** spend control.

**Answer:**
"Control budgets are defined by account or project. Requisitions and POs check funds when submitted; if funds aren't available, they're blocked or warned based on control level. Funds are reserved as commitments and obligations, then consumed as actuals on invoice."

Tip: Mention control levels: absolute versus advisory.`, 'D', 'S', null, {f:["What happens when a PO is canceled?", "The reserved funds are released back to the budget."]}],
['Suppliers', 'What is supplier qualification and how does it reduce risk?', `**Why they ask:** supplier risk.

**Answer:**
"Supplier Qualification uses questionnaires and initiatives to assess suppliers on quality, compliance, financial and ESG criteria. Results set qualification status, which can control whether a supplier can be used for certain categories. It's important for regulated industries."

Tip: Tie to regulated industries.`, 'B', 'M', null, {f:["How often should suppliers be requalified?", "Based on risk, often yearly for critical suppliers."]}],
['Sourcing', 'How do you run an RFQ in Fusion Sourcing?', `**Why they ask:** sourcing skills.

**Answer:**
"Create the negotiation with lines, requirements and scoring, invite suppliers, publish, receive responses, evaluate with scoring teams, award, and create purchase agreements or POs from the award. Everything is recorded for audit."

Tip: Mention creating agreements from award.`, 'B', 'M', null, {f:["What is a reverse auction?", "A negotiation where suppliers bid prices down in real time."]}],
['Contracts', 'How does Procurement Contracts help compliance?', `**Why they ask:** contract management.

**Answer:**
"It stores contract terms, clauses and deliverables on agreements, with approval workflows and templates from a clause library. Deliverables track obligations like insurance certificates or reports. This keeps legal terms tied to purchasing documents."

Tip: Mention the clause library.`, 'D', 'M', null, {f:["What is a contract deliverable?", "A task or document a party must provide by a date, tracked in the system."]}],
['Self Service', 'How do you improve user adoption of self-service procurement?', `**Why they ask:** change management.

**Answer:**
"Make buying easy: good catalogs and punchouts, smart forms for common services, clear categories, fast approvals and mobile access. Train with short videos, measure off-catalog spend and improve the catalog based on what people search for."

Tip: Use search data to improve catalogs.`, 'B', 'M', null, {f:["What is a punchout catalog?", "A link to a supplier's website where users shop and return the cart to Fusion as a requisition."]}],
['Accounting', 'How do purchase orders affect accounting?', `**Why they ask:** finance view.

**Answer:**
"POs don't create accounting by themselves unless encumbrance is enabled. Receipts create accruals through Receipt Accounting, and invoices clear them in Payables. With encumbrance, requisitions and POs create commitments and obligations entries for budget control."

Tip: Separate encumbrance from accruals.`, 'B', 'M', null, {f:["Which accounts does a PO carry?", "Charge, accrual and variance accounts, built by the Transaction Account Builder."]}],
['Close', 'What procurement tasks happen at month end?', `**Why they ask:** close support.

**Answer:**
"Review uninvoiced receipts and accruals, close or finally close completed POs, ensure receipts are recorded, run period-end accruals for expense items, and review open commitments for budgets."

Tip: Closing old POs reduces accrual noise.`, 'B', 'M', null, {f:["What is final close?", "A permanent close that prevents further receipts or invoices."]}],
['Scenario', 'Users complain requisitions take too long to become POs. What do you check?', `**Why they ask:** process improvement.

**Answer:**
"Measure each step: approval time, buyer queue time, sourcing steps. Increase automatic PO creation with agreements and catalogs, fix buyer assignment rules, simplify approvals, and track backlog by buyer."

Tip: Automatic PO creation is the biggest lever.`, 'B', 'M', null, {f:["What prevents automatic PO creation?", "No agreement or price, missing supplier site, or settings requiring buyer review."]}],
['Scenario', 'A PO was approved but the supplier never received it. What do you check?', `**Why they ask:** communication issues.

**Answer:**
"Check the communication method on the supplier site — email, fax, EDI or portal — the address, and the PO communication status and errors. Resend the PO and fix the supplier contact data."

Tip: Supplier site communication setup is key.`, 'B', 'E', null, {f:["Where do you see communication errors?", "On the PO's communication history or error report."]}],
['AI', 'How can AI help procurement in Fusion?', `**Why they ask:** current trends.

**Answer:**
"Suggesting suppliers and categories on requisitions, summarizing supplier responses in sourcing, contract clause analysis, answering policy questions for requesters, and spotting maverick spend. Oracle offers AI features and AI Agent Studio for custom agents."

Tip: Guided buying is a strong use case.`, 'D', 'M', null, {f:["What is maverick spend?", "Buying outside agreed contracts or processes."]}],
['Why It Matters', 'Why should finance care about procurement design?', `**Why they ask:** cross-functional value.

**Answer:**
"Procurement drives spend control, accruals, matching and AP efficiency. Good catalogs and agreements improve pricing and touchless invoices; good receiving drives accurate accruals. Finance problems often start in procurement."

Tip: Tie to touchless AP.`, 'B', 'M', null, {f:["Which procurement metric matters most to finance?", "Spend under management or PO compliance."]}]
]);
