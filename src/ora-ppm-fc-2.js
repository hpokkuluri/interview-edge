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
