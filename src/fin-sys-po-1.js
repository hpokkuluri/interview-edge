// Finance Systems Product Owner (ERP, EPM, BlackLine) — part 1
QB["fin-sys-po"] = (QB["fin-sys-po"] || []).concat([
[
"Role Overview",
"What does a product owner for finance systems do?",
"**Why they ask:** the opener; they want to see you understand the role beyond ticket handling.\n\n**Answer:**\n\"I own the finance technology products — the ERP, EPM and close tools like BlackLine — as products, not projects. That means a clear vision and roadmap tied to finance goals like a faster close and stronger controls, a prioritized backlog, well-written user stories with acceptance criteria, and accepting the delivered work. I'm the bridge between the Controller, FP&A and Accounting on one side and IT, vendors and implementation partners on the other.\"\n\nTip: Say 'products, not projects'.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How is this different from a business analyst?",
"A BA documents requirements; a product owner owns the value, the backlog priority and the decision to accept work."
]
}
],
[
"Vision",
"How do you build a product vision and roadmap for the finance systems landscape?",
"**Why they ask:** strategy.\n\n**Answer:**\n\"Start with finance's goals — close in five days, touchless AP, reliable forecasts, clean audits. Map current pain points and system capabilities, then group work into themes such as close automation, reconciliation, planning and reporting. I lay them out as now, next and later, with measurable outcomes, and review the roadmap quarterly with finance leadership.\"\n\nTip: Outcomes, not features.",
"D",
"S",
null,
{
"t": 1,
"f": [
"How do you handle a request that doesn't fit the roadmap?",
"Assess its value; if it's urgent or high-value, trade it against something else openly; otherwise park it."
]
}
],
[
"Backlog",
"How do you prioritize a finance systems backlog?",
"**Why they ask:** core PO skill.\n\n**Answer:**\n\"I score items on business value, compliance or audit risk, urgency like close or regulatory deadlines, effort, and dependencies, using WSJF or MoSCoW. SOX and close-critical items come first. I make the ranking visible to stakeholders so trade-offs are transparent.\"\n\nTip: Compliance and close first.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What is WSJF?",
"Weighted shortest job first — cost of delay divided by job size."
]
}
],
[
"User Stories",
"Write a user story for a finance system change.",
"**Why they ask:** practical skill.\n\n**Answer:**\n\"As an AP specialist, I want invoices from the OCR tool to match automatically to the PO and receipt within tolerance, so I only work exceptions. Acceptance criteria: invoices within 2% price and quantity tolerance validate without holds; exceptions route to the AP queue with the reason; a daily report shows the auto-match rate.\"\n\nTip: Include measurable acceptance criteria.",
"B",
"M",
null,
{
"f": [
"What does INVEST mean for stories?",
"Independent, Negotiable, Valuable, Estimable, Small and Testable."
]
}
],
[
"Acceptance",
"How do you accept or reject delivered work?",
"**Why they ask:** quality and ownership.\n\n**Answer:**\n\"I test against the acceptance criteria with real scenarios, including negative cases and accounting results, involve the business user who asked for it, and confirm SOX evidence exists. If it doesn't meet the criteria, it goes back with clear reasons; partial value can be split into a new story.\"\n\nTip: Accounting results, not just screens.",
"B",
"M",
null,
{
"f": [
"Who signs off on SOX-relevant changes?",
"The control owner and the product owner, with test evidence kept for audit."
]
}
],
[
"Stakeholders",
"How do you manage competing requests from the Controller, FP&A and Tax?",
"**Why they ask:** stakeholder management.\n\n**Answer:**\n\"I bring them together in a regular prioritization forum, tie each request to measurable value and risk, show capacity limits, and make trade-offs openly. When we can't agree, the finance leadership sponsor decides.\"\n\nTip: Open trade-offs.",
"B",
"S",
null,
{
"t": 1,
"f": [
"What if a senior leader bypasses the process?",
"Acknowledge the urgency, assess it quickly, and show what it displaces so they decide knowingly."
]
}
],
[
"Agile Ceremonies",
"How do you run agile ceremonies with an ERP team?",
"**Why they ask:** process.\n\n**Answer:**\n\"Backlog refinement weekly, sprint planning with clear goals, daily stand-ups run by the scrum master, sprint reviews with finance users seeing real results, and retrospectives. Around month-end, I protect the team from releasing risky changes during close.\"\n\nTip: Release freeze around close.",
"B",
"M",
null,
{
"f": [
"Why freeze releases during close?",
"To avoid disrupting critical accounting processes."
]
}
],
[
"Metrics",
"How do you measure the success of finance systems?",
"**Why they ask:** value measurement.\n\n**Answer:**\n\"Days to close, percentage of reconciliations auto-certified, auto-match rates, journal entries automated, touchless AP rate, forecast cycle time, audit findings, and user satisfaction. I report them on a simple dashboard to finance leadership.\"\n\nTip: Close days and automation rates.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which single metric matters most to a CFO?",
"Usually days to close with no audit issues."
]
}
],
[
"Release Management",
"How do you handle quarterly cloud updates as a product owner?",
"**Why they ask:** cloud operations.\n\n**Answer:**\n\"Review release notes for finance impact, decide which features to adopt, make sure regression tests run in test environments, communicate changes to users and plan adoption of valuable new features.\"\n\nTip: Adopt new features deliberately.",
"B",
"M",
null,
{
"f": [
"Who owns regression testing?",
"The delivery team, with business testers for key flows."
]
}
],
[
"Vendors",
"How do you manage SaaS vendors like Oracle and BlackLine?",
"**Why they ask:** vendor management.\n\n**Answer:**\n\"Know the contract, licenses and SLAs; hold regular account reviews; log and escalate support issues; influence the vendor roadmap through user groups and idea portals; and track renewals early.\"\n\nTip: Renewals early.",
"B",
"M",
null,
{
"f": [
"How do you prepare for a renewal?",
"Review usage, value delivered, issues and pricing options months before."
]
}
],
[
"Controls",
"How do you keep SOX compliance while moving fast?",
"**Why they ask:** controls.\n\n**Answer:**\n\"Build controls into the definition of done: approved stories, test evidence, segregation of duties in deployments, and change management tickets. Automated controls in the tools themselves reduce manual testing.\"\n\nTip: Controls in definition of done.",
"D",
"M",
null,
{
"f": [
"What is an ITGC?",
"An IT general control covering access, change management and operations."
]
}
],
[
"Data",
"How do you handle master data across ERP, EPM and BlackLine?",
"**Why they ask:** data governance.\n\n**Answer:**\n\"Agree a system of record for each data element — chart of accounts, entities, cost centers — govern changes through one process, ideally with EDM, and sync to EPM and BlackLine before the next load.\"\n\nTip: One change process.",
"D",
"M",
null,
{
"f": [
"What breaks when a new account isn't synced?",
"Loads fail or balances land unmapped in EPM and BlackLine."
]
}
]
]);
