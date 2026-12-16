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
