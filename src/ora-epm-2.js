// ora-epm — deepen
QB["ora-epm"] = (QB["ora-epm"] || []).concat([
[
"Planning Modules",
"When do you use the prebuilt Financials, Workforce and Capital modules?",
"**Why they ask:** module choice.\n\n**Answer:**\n\"Use them when the client's process is close to the standard: Financials for driver-based revenue and expense planning, Workforce for headcount and compensation, Capital for asset purchases and depreciation. They speed delivery and bring best practices; custom cubes cover unique needs.\"\n\nTip: Start prebuilt, extend.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What does Workforce calculate?",
"Salaries, benefits and taxes by employee or job, with hiring and changes over time."
]
}
],
[
"Drivers",
"What is driver-based planning?",
"**Why they ask:** planning design.\n\n**Answer:**\n\"Instead of typing every number, planners enter drivers like volume, price or headcount, and rules calculate revenue and costs. It's faster to update and links plans to business activity.\"\n\nTip: Fewer inputs, more insight.",
"B",
"M",
null,
{
"f": [
"Give an example of a driver.",
"Units sold times price for revenue, or headcount times average salary for labor cost."
]
}
],
[
"Rolling Forecast",
"How do you set up a rolling forecast?",
"**Why they ask:** forecasting.\n\n**Answer:**\n\"Use a forecast scenario covering a fixed number of future periods, like 18 months, that moves forward each month, with actuals loaded for closed months. Substitution variables control the window.\"\n\nTip: Substitution variables.",
"D",
"M",
null,
{
"f": [
"What is a substitution variable?",
"A global variable like current month used in forms and rules."
]
}
],
[
"Data Maps",
"How do you move data between cubes?",
"**Why they ask:** architecture.\n\n**Answer:**\n\"Data maps or Smart Push move data from input cubes to reporting cubes, either on demand or when a form is saved. Mappings handle dimension differences.\"\n\nTip: Smart Push.",
"D",
"M",
null,
{
"f": [
"What is Smart Push?",
"Pushing changed data to a reporting cube when users save a form."
]
}
],
[
"FCCS Journals",
"When do you use journals in FCCS?",
"**Why they ask:** consolidation adjustments.\n\n**Answer:**\n\"For top-side adjustments that aren't in the source ledgers, like consolidation entries or reclassifications, with approval workflow and audit trail.\"\n\nTip: Approval and audit.",
"B",
"M",
null,
{
"f": [
"Why not make the adjustment in Fusion GL?",
"Some adjustments only apply at consolidated level."
]
}
],
[
"Close Manager",
"What does Task Manager do in FCCS?",
"**Why they ask:** close process.\n\n**Answer:**\n\"It schedules close tasks with owners, dependencies and due dates, tracks status and sends alerts, giving a single view of close progress.\"\n\nTip: Single view of close.",
"B",
"M",
null,
{
"f": [
"Can tasks trigger automation?",
"Yes, some tasks can run processes like data loads automatically."
]
}
],
[
"Narrative Reporting",
"How does Narrative Reporting help finance?",
"**Why they ask:** reporting.\n\n**Answer:**\n\"It combines financial reports and narrative into report packages with authoring, review and sign-off workflows, used for board books and management reports.\"\n\nTip: Workflow for authors.",
"B",
"M",
null,
{
"f": [
"What is a doclet?",
"A section of a report package owned by an author."
]
}
],
[
"Testing",
"How do you test an EPM application?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Unit test rules and forms, reconcile loaded data to sources, test security per role, run full planning and consolidation cycles in parallel, and get user acceptance.\"\n\nTip: Parallel cycles.",
"B",
"M",
null,
{
"f": [
"What do you reconcile in FCCS testing?",
"Consolidated results versus the existing tool and trial balances."
]
}
]
]);
