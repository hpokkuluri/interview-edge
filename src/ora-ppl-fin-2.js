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
