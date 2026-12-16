// ora-ppl-fin — generated from src/ora-ppl-fin-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Oracle Financials Package Project Lead (Infosys Lead Consultant JD) — delivery and client skills
QB["ora-ppl-fin"] = (QB["ora-ppl-fin"] || []).concat([
[
"Role Fit",
"Tell me about yourself for a Package Project Lead role in Oracle Financials.",
"**Why they ask:** the opener; they want a hands-on lead who can also run delivery.\n\n**Answer:**\n\"I'm an Oracle Financials lead with deep hands-on experience in Fusion Cloud and EBS: GL, AP, AR, Fixed Assets, Cash Management and E-Business Tax. I've led consultants from onshore, run requirement workshops and CRPs, written functional designs and test strategies, and supported integrations, conversions and OTBI/BIP reporting through go-live. I like owning both the solution and the delivery plan, so this role fits how I work.\"\n\nTip: Lead with hands-on depth, then delivery.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which project best shows this?",
"Pick one with modules, team size, your lead role, and a measurable outcome."
]
}
],
[
"Delivery",
"How do you build and manage a project timeline for a Financials implementation?",
"**Why they ask:** the JD's first responsibility.\n\n**Answer:**\n\"I break work into phases — discovery, design, build, CRPs, SIT, UAT, cutover, hypercare — with workstreams for configuration, integrations, conversions, reports, testing and training. I map dependencies and the critical path, load resources by week, and baseline the plan. Every week I compare progress to plan, flag slips early and adjust resources before dates move.\"\n\nTip: Critical path and weekly tracking.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is usually on the critical path?",
"Integrations, data conversion cycles and UAT readiness."
]
}
],
[
"Resources",
"You find a resource gap — your AR consultant is overbooked. What do you do?",
"**Why they ask:** resource discrepancy handling.\n\n**Answer:**\n\"Confirm the gap with real numbers, re-sequence tasks if possible, borrow capacity from another workstream or offshore, and raise it with the delivery manager early with options and impact. I don't wait until a milestone slips.\"\n\nTip: Raise early with options.",
"B",
"M",
null,
{
"f": [
"How do you prevent this?",
"Weekly resource plans by person, compared with the timeline."
]
}
],
[
"Coordination",
"How do you keep technical teams and client stakeholders aligned?",
"**Why they ask:** coordination.\n\n**Answer:**\n\"Regular cadence: weekly status with the client, sprint planning and reviews with the team, design decisions logged with owners, and a shared RAID log. I translate business needs into clear specs for developers and explain technical constraints to the business in plain words.\"\n\nTip: Decision log.",
"B",
"M",
null,
{
"f": [
"What if the client and technical team disagree?",
"Bring both together with options, impacts and a recommendation."
]
}
],
[
"Quality",
"How do you make sure deliverables meet quality benchmarks?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Templates and review checklists for designs and test scripts, peer reviews, traceability from requirements to test cases, defect trends tracked per phase, and client sign-off at each gate.\"\n\nTip: Traceability.",
"B",
"M",
null,
{
"f": [
"What is a quality gate?",
"A checkpoint where deliverables must meet criteria before moving on."
]
}
],
[
"Economics",
"How do you balance project economics with client expectations?",
"**Why they ask:** commercial awareness.\n\n**Answer:**\n\"Track effort against estimate weekly, manage scope through change requests, use the right onshore-offshore mix, and protect quality while avoiding gold-plating.\"\n\nTip: Change requests.",
"B",
"S",
null,
{
"f": [
"What is gold-plating?",
"Adding features the client didn't ask for, which costs time and margin."
]
}
],
[
"Team Leadership",
"How do you lead a team of consultants from onshore?",
"**Why they ask:** leadership.\n\n**Answer:**\n\"Clear assignments and deadlines, daily touchpoints across time zones, design and configuration reviews, coaching on client communication, and recognition. I'm hands-on enough to review their work and unblock them.\"\n\nTip: Hands-on reviews.",
"B",
"M",
null,
{
"f": [
"How do you handle a weak consultant?",
"Coach with specific feedback, pair them with a stronger peer, and escalate if no improvement."
]
}
],
[
"Workshops",
"How do you run a requirement-gathering workshop?",
"**Why they ask:** core client skill.\n\n**Answer:**\n\"Prepare an agenda by process, start from Oracle's standard flows, use real examples from the client, capture requirements and decisions live, confirm fit or gap, and send a summary with action items within a day.\"\n\nTip: Standard flows first.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How do you handle a long list of wish-list requirements?",
"Prioritize by business value and push non-essentials to a later phase."
]
}
],
[
"CRPs",
"How do you run CRPs and pilots to showcase ERP Finance products?",
"**Why they ask:** CRP and demo skill.\n\n**Answer:**\n\"I prepare end-to-end scripts with client data — procure-to-pay, record-to-report, order-to-cash, acquire-to-retire — demo them in the configured system, collect feedback and decisions, and run a pilot with real users before wider rollout.\"\n\nTip: Client data in demos.",
"B",
"M",
null,
{
"f": [
"What makes a demo convincing?",
"Their own data and scenarios, not generic ones."
]
}
],
[
"Training",
"How do you train finance users?",
"**Why they ask:** the JD calls out training.\n\n**Answer:**\n\"Role-based training with short sessions, hands-on exercises in a training environment, quick reference guides and videos, and super users who support their teams after go-live.\"\n\nTip: Role-based.",
"B",
"E",
null,
{
"f": [
"How do you measure training success?",
"Fewer how-to tickets after go-live and user confidence surveys."
]
}
]
]);

// Oracle Financials Package Project Lead — GL, AP, AR, Assets, Tax, integrations, reporting
QB["ora-ppl-fin"] = (QB["ora-ppl-fin"] || []).concat([
[
"General Ledger",
"Walk me through the key GL setups in Fusion.",
"**Why they ask:** core GL depth.\n\n**Answer:**\n\"Chart of accounts structure and value sets, hierarchies, cross-validation rules, accounting calendar, legal entities, primary and secondary ledgers, ledger options, journal sources and categories, approvals, allocations and revaluation.\"\n\nTip: Ledger 4 Cs.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What are the four Cs of a ledger?",
"Chart of accounts, calendar, currency and accounting method."
]
}
],
[
"General Ledger",
"How do you set up journal approvals in Fusion?",
"**Why they ask:** GL control.\n\n**Answer:**\n\"Enable journal approval on the ledger, set approval rules in BPM by amount, ledger or source, and define approvers by hierarchy or approval group. Test thresholds in UAT.\"\n\nTip: BPM rules.",
"B",
"M",
null,
{
"f": [
"Which journals usually need approval?",
"Manual journals above a threshold."
]
}
],
[
"General Ledger",
"How do allocations and revaluation work?",
"**Why they ask:** period-end.\n\n**Answer:**\n\"Allocations use Calculation Manager rules with source, basis, target and offset to distribute costs. Revaluation adjusts foreign currency balances to period-end rates, posting unrealized gains or losses.\"\n\nTip: Source, basis, target, offset.",
"D",
"M",
null,
{
"f": [
"Which accounts get revalued?",
"Foreign-currency monetary balances like AR, AP and cash."
]
}
],
[
"Payables",
"How do you configure Payables invoice processing end to end?",
"**Why they ask:** core AP.\n\n**Answer:**\n\"Payables options, invoice options like matching and tolerances, holds, distribution sets, payment terms, invoice approval with BPM, Intelligent Document Recognition for scanned invoices, and accounting via SLA.\"\n\nTip: Tolerances and holds.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is IDR?",
"Intelligent Document Recognition that captures invoice data from scans and emails."
]
}
],
[
"Payables",
"Explain BPM invoice approval workflow design.",
"**Why they ask:** the JD names BPM workflow.\n\n**Answer:**\n\"Approval rules in BPM use invoice attributes like amount, business unit and cost center, with approvers from supervisor hierarchy, approval groups or job levels. I define escalation, delegation and parallel or serial approvals, and test each path.\"\n\nTip: Test every path.",
"D",
"M",
null,
{
"f": [
"What happens if an approver is inactive?",
"The task can error or stall; you reassign and fix the hierarchy."
]
}
],
[
"Payments",
"How do you set up payments in Fusion?",
"**Why they ask:** payments.\n\n**Answer:**\n\"Bank accounts, payment methods, payment process profiles with formats and transmission, payment templates and schedules, positive pay, and payment approvals where needed.\"\n\nTip: Payment process profiles.",
"B",
"M",
null,
{
"f": [
"What format do US banks often use?",
"NACHA for ACH and ISO 20022 pain.001 for many banks."
]
}
],
[
"1099",
"How do you generate US 1099 forms in Fusion?",
"**Why they ask:** the JD names 1099.\n\n**Answer:**\n\"Mark suppliers as federal reportable with income tax types, set up the reporting entity, ensure invoice distributions carry income tax type, run exception reports during the year, then run the 1099 reports and electronic file at year end.\"\n\nTip: Exceptions during the year.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What report finds 1099 errors?",
"The 1099 Invoice Exceptions and Supplier Exceptions reports."
]
}
],
[
"E-Business Tax",
"How do you configure E-Business Tax for US sales and use tax?",
"**Why they ask:** the JD names EBTax.\n\n**Answer:**\n\"Set tax regimes, taxes, statuses, rates and jurisdictions, tax rules for taxability and place of supply, party and product tax profiles, and often a partner like Vertex for US rates.\"\n\nTip: Tax partner for US rates.",
"D",
"M",
null,
{
"f": [
"What is self-assessed use tax?",
"Tax accrued by the buyer when the supplier didn't charge it."
]
}
],
[
"Receivables",
"Walk me through AR setups and the receipt process.",
"**Why they ask:** core AR.\n\n**Answer:**\n\"Customers and sites, transaction types and sources, AutoAccounting, payment terms, receipt classes and methods, lockbox, AutoMatch rules and collections. Receipts are created, applied, remitted and cleared, then reconciled in Cash Management.\"\n\nTip: AutoAccounting.",
"B",
"M",
null,
{
"f": [
"What is AutoMatch?",
"Rules that suggest or apply receipts to invoices automatically."
]
}
],
[
"Assets",
"What is Oracle Asset Management Cloud in a Financials context?",
"**Why they ask:** the JD's skill 2 — clarify scope.\n\n**Answer:**\n\"In Financials it usually means Fusion Assets — asset books, categories, depreciation, additions, transfers, retirements and leases. Oracle also uses Asset Management for Maintenance or enterprise asset management, so I'd confirm with the interviewer which they mean and speak to both.\"\n\nTip: Ask which one they mean.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is Oracle Maintenance?",
"The SCM module for maintaining physical equipment with work orders and preventive schedules."
]
}
],
[
"Assets",
"Walk me through Fixed Assets setups and the asset lifecycle.",
"**Why they ask:** Assets depth.\n\n**Answer:**\n\"Asset key, category and location flexfields, books and calendars, depreciation methods, categories with default accounts and lives. Lifecycle: additions from AP or Projects through mass additions, depreciation runs, adjustments, transfers, retirements and reinstatements, with SLA accounting to GL.\"\n\nTip: Mass additions.",
"B",
"M",
null,
{
"f": [
"How do assets come from Payables?",
"AP lines marked track as asset go to Mass Additions for review and posting."
]
}
],
[
"Assets",
"How do you reconcile Fixed Assets to the GL?",
"**Why they ask:** period-end control.\n\n**Answer:**\n\"Compare asset cost and accumulated depreciation by category and book to GL balances, reconcile AP and CIP clearing accounts, and check depreciation journals posted.\"\n\nTip: Clearing accounts.",
"B",
"M",
null,
{
"f": [
"What causes asset-to-GL differences?",
"Manual GL journals or unposted asset entries."
]
}
],
[
"Integrations",
"Which integrations have you delivered on Financials modules?",
"**Why they ask:** the JD names integrations.\n\n**Answer:**\n\"Bank payment and statement files, supplier and invoice loads from OCR tools, AR invoice loads from billing systems, GL journal imports from payroll and legacy systems, and outbound extracts — using FBDI, REST APIs and OIC.\"\n\nTip: FBDI and OIC.",
"D",
"M",
null,
{
"f": [
"How do you handle integration errors?",
"Error reports with business keys sent to owners, with resubmission."
]
}
],
[
"Conversions",
"How do you convert Financials data?",
"**Why they ask:** the JD names conversions.\n\n**Answer:**\n\"Suppliers and customers, open AP and AR with clearing accounts, GL balances, assets with cost and depreciation, and bank accounts, through FBDI in mock cycles with reconciliation sign-off.\"\n\nTip: Clearing accounts.",
"D",
"M",
null,
{
"f": [
"How many mock conversions?",
"Usually three, the last as a dress rehearsal."
]
}
],
[
"Reporting",
"How do you choose between OTBI, BIP and OAC?",
"**Why they ask:** the JD names OTBI, BIP and OAC.\n\n**Answer:**\n\"OTBI for real-time self-service analyses on Fusion data; BIP for formatted documents, extracts and bursting; OAC or Fusion Data Intelligence for cross-system analytics, dashboards and history.\"\n\nTip: Audience and data source.",
"B",
"M",
null,
{
"t": 1,
"f": [
"When would you recommend OAC?",
"When finance needs dashboards combining Fusion with other data sources."
]
}
],
[
"Reporting",
"Give an example of an OTBI or BIP report you built.",
"**Why they ask:** hands-on proof.\n\n**Answer:**\n\"For example, a BIP AP aging report with bursting to business unit managers, using a SQL data model on Payables tables, or an OTBI dashboard of invoices on hold by reason and age for the AP manager.\"\n\nTip: Name tables or subject areas.",
"B",
"M",
null,
{
"f": [
"How do you secure a BIP report?",
"Catalog folder permissions and data security filters in SQL."
]
}
],
[
"Documentation",
"What documents do you produce on a Financials project?",
"**Why they ask:** the JD names functional design and test documents.\n\n**Answer:**\n\"Requirements and fit-gap, functional design documents, configuration workbooks, test strategy, scenarios and cases, user guides and training materials, and cutover plans.\"\n\nTip: Configuration workbooks.",
"B",
"E",
null,
{
"f": [
"What makes a good functional design?",
"Clear business rules, mappings, error handling and test scenarios."
]
}
],
[
"Testing",
"How do you write a test strategy for a Financials implementation?",
"**Why they ask:** testing.\n\n**Answer:**\n\"Scope and objectives, test phases with entry and exit criteria, environments and data, roles, defect process and severity, tools and traceability to requirements.\"\n\nTip: Entry and exit criteria.",
"B",
"M",
null,
{
"f": [
"What's the difference between SIT and UAT?",
"SIT tests integrated system flows by the project team; UAT confirms business readiness by users."
]
}
],
[
"Process Redesign",
"Give an example of business process redesign you led.",
"**Why they ask:** transformation.\n\n**Answer:**\n\"For example, moving from paper invoice approvals to IDR scanning, automatic matching and BPM approvals — cutting invoice cycle time and late payments, with clear metrics before and after.\"\n\nTip: Before and after metrics.",
"B",
"M",
null,
{
"f": [
"How do you get users to accept new processes?",
"Involve them early, show benefits and train well."
]
}
],
[
"Scenario",
"At UAT, AP users say invoices go on hold too often. What do you do?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Analyze holds by type, check tolerances, receipt timing and PO data quality, adjust tolerances with controls approval, and fix upstream receiving or PO issues.\"\n\nTip: Holds by type.",
"B",
"M",
null,
{
"f": [
"Which hold usually dominates?",
"Quantity received holds when receipts are late."
]
}
],
[
"Scenario",
"The client wants a custom approval rule that BPM can't support easily. What do you do?",
"**Why they ask:** solution judgment.\n\n**Answer:**\n\"Understand the real control need, propose a standard option like approval groups or attribute-based rules, and only build an extension if the value justifies it, with the cost explained.\"\n\nTip: Standard first.",
"D",
"M",
null,
{
"f": [
"What's the risk of custom workflow?",
"More maintenance and quarterly update testing."
]
}
],
[
"Closing",
"What questions would you ask the interviewer?",
"**Why they ask:** engagement.\n\n**Answer:**\n\"Which client and industry would I support? Is Asset Management here Fusion Assets or Maintenance? What does the team look like onshore and offshore? How is success measured for a Package Project Lead in the first six months?\"\n\nTip: Ask about Asset Management scope.",
"B",
"E",
null,
{
"f": [
"Why ask about the first six months?",
"It shows you think about delivering quickly."
]
}
]
]);

// Oracle Financials Package Project Lead — part 3: hands-on GL, AP, AR, Assets, Cash, SLA, tax, 1099, reporting
QB["ora-ppl-fin"] = (QB["ora-ppl-fin"] || []).concat([
[
"General Ledger",
"How do you design cross-validation rules, and how do they differ from security rules?",
"**Why they ask:** GL control design.\n\n**Answer:**\n\"Cross-validation rules stop invalid account combinations from being created, for example a balance sheet account with a cost center. Segment value security rules control which values a user can see or use. I define CVRs early, test them against SLA-generated combinations, and keep error messages clear for users.\"\n\nTip: CVRs block combinations; security limits users.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What happens if a CVR blocks a combination SLA tries to create?",
"Create Accounting errors for that transaction until the rule or the SLA mapping is fixed."
]
}
],
[
"General Ledger",
"What are secondary ledgers and reporting currencies, and when do you use each?",
"**Why they ask:** multi-ledger design.\n\n**Answer:**\n\"A secondary ledger keeps a different chart, calendar or accounting method, like local GAAP or IFRS, fed at subledger or journal level. A reporting currency keeps the same accounting in another currency for reporting. Use a reporting currency when only currency differs.\"\n\nTip: Method differs = secondary.",
"D",
"M",
null,
{
"f": [
"What conversion levels exist for secondary ledgers?",
"Subledger, journal and balance levels."
]
}
],
[
"General Ledger",
"Walk me through the GL period close in Fusion.",
"**Why they ask:** close process.\n\n**Answer:**\n\"Close subledgers in order — Payables, Receivables, Assets, Cash Management — create and transfer accounting, run recurring and auto-reverse journals, allocations and revaluation, translate if needed, review the trial balance and reconciliations, then close the GL period.\"\n\nTip: Subledgers first.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which reports check subledger completeness?",
"Subledger Period Close Exceptions and the unaccounted transactions reports."
]
}
],
[
"General Ledger",
"How do you load journals from external systems?",
"**Why they ask:** journal integration.\n\n**Answer:**\n\"Use the Journal Import FBDI template or the ERP integration REST service, with a journal source and category for the system, then run Import Journals and post. Errors show in the import report and can be corrected in ADFdi.\"\n\nTip: Source and category.",
"B",
"M",
null,
{
"f": [
"What is ADFdi used for in GL?",
"Creating and correcting journals in Excel connected to Fusion."
]
}
],
[
"Payables",
"How do you handle prepayments in Payables?",
"**Why they ask:** AP depth.\n\n**Answer:**\n\"Create a prepayment invoice, pay it, then apply it to the standard invoice when goods or services arrive. Temporary prepayments are applied; permanent ones stay until used. Accounting moves from the prepayment asset to the expense or liability.\"\n\nTip: Temporary versus permanent.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What happens if you forget to apply a prepayment?",
"The supplier gets paid twice and the prepayment sits on the balance sheet."
]
}
],
[
"Payables",
"How does Payables matching work with POs and receipts?",
"**Why they ask:** matching depth.\n\n**Answer:**\n\"Invoices match to POs, receipts or consumption advice. Two-way compares invoice to PO; three-way adds receipt; four-way adds inspection. Tolerances on price, quantity and amount decide if holds apply. The match option on the PO schedule — order or receipt — controls how users match.\"\n\nTip: Match option.",
"D",
"M",
null,
{
"f": [
"When would you set the match option to receipt?",
"When partial receipts need specific invoice-to-receipt matching."
]
}
],
[
"Payables",
"How do you handle withholding tax and backup withholding on suppliers?",
"**Why they ask:** US withholding.\n\n**Answer:**\n\"Enable withholding on the supplier site with the right withholding tax group, set thresholds and rates, and decide whether it's calculated at validation or payment. Backup withholding applies when a supplier has no valid TIN, and is reported on 1099 forms.\"\n\nTip: TIN validation.",
"D",
"M",
null,
{
"f": [
"How do you prevent backup withholding issues?",
"Collect W-9 forms and validate TINs at supplier onboarding."
]
}
],
[
"Payables",
"How do Payables reconcile to the GL?",
"**Why they ask:** AP close control.\n\n**Answer:**\n\"Run the Payables to Ledger Reconciliation report, comparing the Payables trial balance to the liability account in GL, and investigate unaccounted items, manual journals and timing differences.\"\n\nTip: Trial balance versus GL.",
"B",
"M",
null,
{
"f": [
"What is the Payables Trial Balance report?",
"A report of open liability by supplier as of a date."
]
}
],
[
"Receivables",
"How does AutoInvoice work?",
"**Why they ask:** AR integration.\n\n**Answer:**\n\"Source systems load lines into the AutoInvoice interface; AutoInvoice validates them against transaction source rules, groups lines into invoices by grouping rules, applies AutoAccounting, and creates transactions. Rejected lines are reviewed and corrected.\"\n\nTip: Grouping rules.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What are AutoInvoice grouping rules?",
"Rules deciding which interface lines become one invoice."
]
}
],
[
"Receivables",
"How do you set up lockbox?",
"**Why they ask:** cash application.\n\n**Answer:**\n\"Define the lockbox with the bank's file format, receipt source and matching rules, then import the bank file, validate, and post receipts, applying them by invoice, PO or customer number.\"\n\nTip: Matching numbers.",
"B",
"M",
null,
{
"f": [
"What happens to receipts that don't match?",
"They stay unapplied or on account for manual application."
]
}
],
[
"Receivables",
"How do you handle customer refunds and credit balances?",
"**Why they ask:** AR depth.\n\n**Answer:**\n\"Credit balances from overpayments or credit memos can be refunded through AR, which creates a payment request in Payables, or applied to future invoices.\"\n\nTip: Payment request to AP.",
"B",
"M",
null,
{
"f": [
"Who approves refunds?",
"Usually AR management under approval limits."
]
}
],
[
"Assets",
"How does depreciation work in Fusion Assets, and what does a depreciation run do?",
"**Why they ask:** Assets depth.\n\n**Answer:**\n\"Each asset has a method, life and prorate convention from its category. Running depreciation calculates the period amount for all assets in a book, and Create Accounting posts debit depreciation expense and credit accumulated depreciation. Rollback is possible before the period closes.\"\n\nTip: Prorate conventions.",
"D",
"M",
null,
{
"f": [
"What is a prorate convention?",
"A rule for when depreciation starts, like full month or half year."
]
}
],
[
"Assets",
"How do you handle asset transfers and reclassifications?",
"**Why they ask:** Assets transactions.\n\n**Answer:**\n\"Transfers change location, employee or expense account assignments, moving depreciation expense to the new cost center. Reclassifications move the asset to another category, which can change accounts and depreciation rules.\"\n\nTip: Assignment versus category.",
"B",
"M",
null,
{
"f": [
"Which changes affect depreciation going forward?",
"Category changes, and adjustments to life or method."
]
}
],
[
"Assets",
"How do you manage tax books and Mass Copy?",
"**Why they ask:** tax books.\n\n**Answer:**\n\"Tax books are associated with a corporate book. Mass Copy brings additions, adjustments and retirements from the corporate book each period, while the tax book uses its own methods like MACRS.\"\n\nTip: Mass Copy each period.",
"D",
"M",
null,
{
"f": [
"Why keep a separate tax book?",
"Tax depreciation rules differ from book rules."
]
}
],
[
"Assets",
"How do capital projects reach Fixed Assets?",
"**Why they ask:** Projects integration.\n\n**Answer:**\n\"Capital project costs collect as CIP in Projects; when the asset is placed in service, Generate Asset Lines groups costs and Transfer to Fixed Assets sends them to Mass Additions, where they're reviewed and posted.\"\n\nTip: CIP to Mass Additions.",
"D",
"M",
null,
{
"f": [
"Who owns asset categories and books?",
"Fixed Assets; Projects only references them."
]
}
],
[
"Cash Management",
"How do you set up bank statement reconciliation?",
"**Why they ask:** CE depth.\n\n**Answer:**\n\"Define banks, branches and accounts, statement formats like BAI2, transaction codes, and reconciliation rule sets with matching rules and tolerances. Autoreconciliation matches lines to payments, receipts and journals, and exceptions are worked manually.\"\n\nTip: Rule sets.",
"B",
"M",
null,
{
"f": [
"What are external cash transactions?",
"Bank-originated items like fees and interest created and accounted in CM."
]
}
],
[
"SLA",
"How do you change default accounting with Subledger Accounting?",
"**Why they ask:** SLA depth.\n\n**Answer:**\n\"Copy the seeded accounting method or update a custom one, create account rules or segment rules using sources like supplier type or cost center, attach them to the journal line rules in the right event class, activate, and test in draft.\"\n\nTip: Copy seeded.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Why copy instead of editing seeded rules?",
"Seeded rules can't be edited and may change with updates."
]
}
],
[
"E-Business Tax",
"How is tax calculated on a Payables invoice in Fusion?",
"**Why they ask:** tax flow.\n\n**Answer:**\n\"Fusion Tax uses the regime and tax rules, the ship-to and ship-from locations, product and party classifications, and the tax classification on the line to determine tax, rate and recoverability. Non-recoverable tax goes to the expense; recoverable tax goes to a tax account.\"\n\nTip: Recoverable versus non-recoverable.",
"D",
"M",
null,
{
"f": [
"How does self-assessed use tax get recorded?",
"Fusion calculates it when the supplier didn't charge tax and records a liability."
]
}
],
[
"1099",
"How do you correct 1099 data after year end?",
"**Why they ask:** 1099 depth.\n\n**Answer:**\n\"Update supplier and invoice income tax data, rerun the 1099 reports and file, and submit corrected 1099 forms and electronic corrections to the IRS per its rules.\"\n\nTip: Corrected forms.",
"D",
"M",
null,
{
"f": [
"Which forms are typical for suppliers now?",
"1099-NEC for nonemployee compensation and 1099-MISC for other income like rent."
]
}
],
[
"Reporting",
"Which OTBI subject areas would you use for Payables and Assets?",
"**Why they ask:** OTBI depth.\n\n**Answer:**\n\"Payables Invoices – Transactions Real Time and Payables Payments for AP; Fixed Assets – Asset Transactions and Asset Depreciation subject areas for Assets; and General Ledger – Balances for GL comparisons.\"\n\nTip: Name subject areas.",
"D",
"M",
null,
{
"f": [
"How do you report across AP and GL in OTBI?",
"Use common dimensions or build a BIP report with SQL."
]
}
],
[
"Reporting",
"When would you build a BIP report instead of OTBI?",
"**Why they ask:** tool choice.\n\n**Answer:**\n\"When I need a fixed format like a check or statement, complex SQL across many objects, bursting to many recipients, or a scheduled extract file.\"\n\nTip: Format, SQL, bursting.",
"B",
"M",
null,
{
"f": [
"What layouts does BIP support?",
"RTF, Excel, eText, PDF and others."
]
}
],
[
"Security",
"How do you set up Financials security for a shared service center?",
"**Why they ask:** security design.\n\n**Answer:**\n\"Use job roles like Accounts Payable Specialist, with data access to the business units they serve, and service provider relationships so one business unit processes for others. Check SoD conflicts before go-live.\"\n\nTip: Service provider model.",
"D",
"M",
null,
{
"f": [
"What is a service provider relationship?",
"A setup where one business unit performs functions like payables for others."
]
}
],
[
"Quarterly Updates",
"How do you handle Oracle quarterly updates on a Financials project?",
"**Why they ask:** cloud operations.\n\n**Answer:**\n\"Review readiness documents, plan regression testing of GL, AP, AR, Assets and integrations in the test environment two weeks before production, adopt useful features, and communicate changes to users.\"\n\nTip: Regression testing.",
"B",
"M",
null,
{
"f": [
"What breaks most often after updates?",
"Custom reports, integrations and approval workflows."
]
}
],
[
"Scenario",
"After go-live, invoices are not reaching Fixed Assets. What do you check?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Check the track-as-asset flag and asset clearing account on the distribution, whether Create Accounting ran in Payables, whether Create Mass Additions ran, and the Mass Additions queue for holds or errors.\"\n\nTip: Create Mass Additions.",
"B",
"M",
null,
{
"f": [
"Which process sends AP lines to Assets?",
"Create Mass Additions from Payables."
]
}
],
[
"Scenario",
"The month-end trial balance shows a suspense balance. How do you investigate?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Find the journals hitting suspense by source and category, check missing account mappings or invalid combinations in imports, correct the source or SLA rules, and reclassify the balance.\"\n\nTip: Find the source.",
"B",
"M",
null,
{
"f": [
"How do you prevent suspense postings?",
"Validate mappings before import and fix CVR gaps."
]
}
]
]);
