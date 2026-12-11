// ora-ppm-fc — generated from src/ora-ppm-fc-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Oracle Fusion Projects (PPM) Functional Consultant
QB["ora-ppm-fc"] = (QB["ora-ppm-fc"] || []).concat([
[
"Role Overview",
"Tell me about your Fusion Projects (PPM) experience.",
"**Why they ask:** context.\n\n**Answer:**\n\"I've configured Project Costing, Billing and Contracts, set up project types, templates, expenditure types and rate schedules, designed burdening, integrated AP, Procurement and Time with Projects, and supported revenue and invoicing cycles and capital projects to Fixed Assets.\"\n\nTip: Name modules and industries.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which industry was it for?",
"Describe the client's project types, such as construction or services."
]
}
],
[
"Setup",
"What are the key Project Financial Management setups?",
"**Why they ask:** configuration.\n\n**Answer:**\n\"Project units and business unit assignments, accounting calendars, expenditure types and categories, project types and templates, rate schedules and labor costing rules, burden structures and schedules, contract types, bill plans and revenue methods, and SLA rules.\"\n\nTip: Project unit first.",
"B",
"M",
null,
{
"f": [
"What is a project unit?",
"An organizational unit that groups project setup and controls reference data."
]
}
],
[
"Templates",
"How do you design project templates?",
"**Why they ask:** standardization.\n\n**Answer:**\n\"One template per project type or business model, with standard tasks, transaction controls, organizations, billing settings and team roles. Templates make projects consistent and reduce setup errors.\"\n\nTip: Consistency.",
"B",
"M",
null,
{
"f": [
"What are transaction controls?",
"Rules that limit which expenditures can be charged to a project or task."
]
}
],
[
"Billing",
"How do you configure billing for a time and materials contract?",
"**Why they ask:** billing setup.\n\n**Answer:**\n\"Create a contract type and contract with lines linked to projects, a bill plan with a T&M method using bill rate schedules or markups, invoice format, and a revenue plan, usually as incurred. Then generate invoices and revenue on schedule.\"\n\nTip: Bill plan and revenue plan.",
"D",
"M",
null,
{
"t": 1,
"f": [
"How do you handle a fixed-price contract?",
"Use percent complete or milestone methods for billing and revenue."
]
}
],
[
"Revenue",
"How is percent-complete revenue configured?",
"**Why they ask:** revenue setup.\n\n**Answer:**\n\"Use a percent complete revenue method on the revenue plan, based on cost-to-cost or physical percent complete entered by project managers. Revenue equals contract value times percent complete minus revenue recognized before.\"\n\nTip: Forecast accuracy matters.",
"D",
"M",
null,
{
"f": [
"What drives cost-to-cost percent complete?",
"Actual cost divided by estimated total cost from the forecast."
]
}
],
[
"Integrations",
"How do costs from other modules reach Projects?",
"**Why they ask:** integration.\n\n**Answer:**\n\"Payables, Receipt Accounting, Cost Management, Time and Labor and Expenses send project-tagged transactions; Import Costs creates expenditure items. Third-party costs load through FBDI. Most of these costs are already accounted by the source.\"\n\nTip: Import Costs.",
"B",
"M",
null,
{
"f": [
"What happens if Import Costs fails?",
"Lines go to unprocessed costs with errors to correct."
]
}
],
[
"Labor",
"How do you set up labor costing?",
"**Why they ask:** labor.\n\n**Answer:**\n\"Create cost rate schedules by person or job, labor costing rules, and assign them to organizations by date. Hours from time cards are costed at the rate in effect on the work date.\"\n\nTip: Effective dates.",
"B",
"M",
null,
{
"f": [
"Can a project override rates?",
"Yes, with project-level rate overrides."
]
}
],
[
"Capital Projects",
"How do capital projects work with Fixed Assets?",
"**Why they ask:** capitalization.\n\n**Answer:**\n\"Costs accumulate as CIP, project assets are defined with FA category and book, the in-service date triggers Generate Asset Lines and transfer to FA Mass Additions, where FA posts the asset.\"\n\nTip: Projects to Mass Additions.",
"D",
"M",
null,
{
"f": [
"Which module owns asset categories?",
"Fixed Assets; Projects only references them."
]
}
],
[
"Testing",
"What do you test for Projects in SIT?",
"**Why they ask:** testing.\n\n**Answer:**\n\"Cost flows from each source, burdening, revenue and invoicing for each contract type, transfers and adjustments, capitalization, accounting to GL, and reports like WIP and margin.\"\n\nTip: All cost sources.",
"B",
"M",
null,
{
"f": [
"What's a common miss in testing?",
"Reversals and adjustments after invoicing."
]
}
],
[
"Scenario",
"A project manager says actual costs are missing. What do you check?",
"**Why they ask:** support.\n\n**Answer:**\n\"Check whether the source transaction had project details, whether Import Costs ran and its exceptions, transaction controls, task dates and project status. Then fix and re-import.\"\n\nTip: Start with import exceptions.",
"B",
"M",
null,
{
"f": [
"Can you load the missing costs manually?",
"Yes, as miscellaneous costs or by fixing and re-importing the source."
]
}
],
[
"Why PPM",
"Why Projects?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"Projects connects every part of the business — procurement, HR, inventory, billing and finance — around jobs. It's challenging and valuable, especially for project-based companies.\"\n\nTip: Connects everything.",
"B",
"E",
null,
{
"f": [
"Which industries use Projects heavily?",
"Construction, engineering, professional services, government contractors and research."
]
}
]
]);

// Projects Consultant — part 2
QB["ora-ppm-fc"] = (QB["ora-ppm-fc"] || []).concat([
[
"Burdening",
"How do you configure burdening?",
"**Why they ask:** overhead.\n\n**Answer:**\n\"Define a burden structure with cost bases and burden cost codes, create a burden schedule with rates by organization and date, and assign it to project types with options for how burden appears — on the same item or separate lines. Then accounting rules for burden.\"\n\nTip: Structure, schedule, project type.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Where is burden accounted?",
"In Projects through SLA, crediting overhead absorption."
]
}
],
[
"Contracts",
"How do you handle contract amendments?",
"**Why they ask:** change control.\n\n**Answer:**\n\"Create a new contract version, update lines, funding and bill or revenue plans, and approve it. Billing and revenue use the latest active version; history stays for audit.\"\n\nTip: Versioned changes.",
"B",
"M",
null,
{
"f": [
"Does an amendment re-run revenue?",
"Revenue recalculates in the next generation based on the new terms."
]
}
],
[
"Retention",
"How do you set up retention billing?",
"**Why they ask:** construction billing.\n\n**Answer:**\n\"Add retention terms to the bill plan or contract line, with percentages and limits. Invoices withhold retention, creating retention receivable, and retention invoices are generated when released.\"\n\nTip: Retention receivable.",
"D",
"M",
null,
{
"f": [
"When is retention released?",
"Usually at project completion or a contract milestone."
]
}
],
[
"Reporting",
"What Projects reports do finance teams use?",
"**Why they ask:** reporting.\n\n**Answer:**\n\"Project performance, budget versus actual, commitments, unbilled and unearned revenue, WIP, margin by project, and capital project CIP. OTBI project subject areas and Project Performance Reporting support them.\"\n\nTip: WIP and margin.",
"B",
"M",
null,
{
"f": [
"What is unbilled receivable?",
"Revenue recognized but not yet invoiced."
]
}
],
[
"Security",
"How is project data secured?",
"**Why they ask:** access.\n\n**Answer:**\n\"Business unit access for finance roles, and project manager access by project role so managers see their projects. Project roles also control actions like approving invoices.\"\n\nTip: Project roles.",
"B",
"M",
null,
{
"f": [
"What is a project role?",
"A role on the project team, like project manager, linked to security."
]
}
],
[
"Conversion",
"How do you convert open projects?",
"**Why they ask:** cutover.\n\n**Answer:**\n\"Load projects, tasks, contracts, budgets and summarized cost and revenue to date, plus open invoices and commitments. Converted costs are flagged as accounted so they don't post again. Reconcile totals to legacy and GL.\"\n\nTip: Accounted costs don't repost.",
"D",
"M",
null,
{
"f": [
"How detailed should converted cost be?",
"Usually summarized by task and expenditure type."
]
}
],
[
"Close",
"What is the Projects month-end sequence?",
"**Why they ask:** close.\n\n**Answer:**\n\"Import all costs, run burdening, update forecasts, generate revenue and invoices, create accounting and transfer to GL, reconcile Projects to GL, then close the period.\"\n\nTip: Costs before revenue.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Why must costs come before revenue?",
"Percent-complete revenue uses cost to date."
]
}
]
]);

// ora-ppm-fc — deepen
QB["ora-ppm-fc"] = (QB["ora-ppm-fc"] || []).concat([
[
"Budgets",
"How do you set up project budgets and forecasts?",
"**Why they ask:** project control.\n\n**Answer:**\n\"Define financial plan types for budgets and forecasts, with planning resources like labor and material, versions and approvals. Integrate with EPM if planning happens there.\"\n\nTip: Plan types.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is a financial plan type?",
"A setup defining how budgets or forecasts are entered and approved."
]
}
],
[
"Commitments",
"How do commitments appear in Projects?",
"**Why they ask:** control.\n\n**Answer:**\n\"Requisitions, POs and supplier invoices not yet imported show as commitments, so project managers see committed cost against budget.\"\n\nTip: Committed cost.",
"B",
"M",
null,
{
"f": [
"Does a commitment create accounting?",
"No, only actual costs do."
]
}
],
[
"Cross-Charge",
"How do you set up cross-charges between business units?",
"**Why they ask:** intercompany.\n\n**Answer:**\n\"Define cross-charge options: borrowed and lent within a legal entity, or intercompany billing across legal entities, with transfer price rules for markups.\"\n\nTip: Transfer price rules.",
"D",
"S",
null,
{
"f": [
"When is intercompany billing needed?",
"When the provider and receiver are different legal entities."
]
}
],
[
"Grants",
"How does Grants Management differ from regular projects?",
"**Why they ask:** public sector and research.\n\n**Answer:**\n\"Grants track awards, sponsors, funding sources, allowable costs, indirect cost rates and sponsor billing and reporting, with strict compliance rules.\"\n\nTip: Sponsor compliance.",
"D",
"M",
null,
{
"f": [
"What is an indirect cost rate?",
"A negotiated rate for overhead charged to grants."
]
}
],
[
"Revenue Methods",
"Compare as-incurred, percent complete and milestone revenue.",
"**Why they ask:** revenue.\n\n**Answer:**\n\"As-incurred recognizes revenue as costs or hours occur, common for T&M. Percent complete recognizes based on progress for fixed price. Milestone recognizes when events are achieved.\"\n\nTip: Match method to contract.",
"B",
"M",
null,
{
"f": [
"Which fits construction?",
"Percent complete, often cost-to-cost."
]
}
],
[
"Invoice Review",
"How are project invoices reviewed?",
"**Why they ask:** billing control.\n\n**Answer:**\n\"Draft invoices are generated, reviewed by project managers or billing specialists, adjusted if needed, approved, then released and transferred to Receivables.\"\n\nTip: Review before release.",
"B",
"E",
null,
{
"f": [
"Can you edit an invoice line?",
"You can adjust or hold lines before approval."
]
}
]
]);

// ora-ppm-fc — deepen
QB["ora-ppm-fc"] = (QB["ora-ppm-fc"] || []).concat([
[
"Scenario",
"Revenue for a fixed-price project looks too high this month. What do you check?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Check the forecast cost, cost to date, percent complete calculation, contract value changes and any manual adjustments.\"\n\nTip: Forecast first.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What usually causes it?",
"An outdated or too-low estimate at completion."
]
}
],
[
"Accounting",
"What accounting does Project Billing create?",
"**Why they ask:** finance.\n\n**Answer:**\n\"Revenue debits unbilled receivable and credits revenue; invoices debit receivable and credit unbilled or unearned revenue.\"\n\nTip: Unbilled versus unearned.",
"D",
"M",
null,
{
"f": [
"What is unearned revenue?",
"Billing ahead of revenue — a liability."
]
}
],
[
"Expenditure Types",
"How do you design expenditure types?",
"**Why they ask:** design.\n\n**Answer:**\n\"Group by cost nature and accounting needs, link to categories and revenue categories, and keep the list manageable.\"\n\nTip: Keep it manageable.",
"B",
"M",
null,
{
"f": [
"Why do expenditure types matter for accounting?",
"They often drive the natural account."
]
}
],
[
"Reporting",
"How do project managers see financial performance?",
"**Why they ask:** reporting.\n\n**Answer:**\n\"Project performance dashboards, budget versus actual and forecast, commitments and margin, in Fusion or OTBI.\"\n\nTip: Dashboards.",
"B",
"E",
null,
{
"f": [
"What is cost variance?",
"The difference between budgeted and actual cost."
]
}
]
]);
