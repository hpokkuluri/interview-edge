// ora-epm — generated from src/ora-epm-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Oracle EPM Cloud Consultant (Planning, FCCS, ARCS, EDM)
QB["ora-epm"] = (QB["ora-epm"] || []).concat([
[
"Role Overview",
"Tell me about your Oracle EPM Cloud experience.",
"**Why they ask:** sets context: which EPM modules and depth.\n\n**Answer:**\n\"I've implemented EPM Planning for financial planning and budgeting, built FCCS consolidations with intercompany eliminations, and set up Account Reconciliation for monthly close. I've designed dimensions, forms, business rules in Calculation Manager and Groovy, and data integrations from Fusion GL. I've also supported go-live and month-end cycles.\"\n\nTip: List modules, number of entities and integrations.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which EPM module do you know best?",
"Pick one and give a design example, like a driver-based revenue plan."
]
}
],
[
"Modules",
"What are the main Oracle EPM Cloud modules?",
"**Why they ask:** landscape knowledge.\n\n**Answer:**\n\"Planning (with Financials, Workforce, Capital, Projects and Strategic Modeling), Financial Consolidation and Close (FCCS), Tax Reporting, Account Reconciliation (ARCS), Narrative Reporting, Profitability and Cost Management (EPCM), and Enterprise Data Management (EDM). Data Integration connects them to sources like Fusion.\"\n\nTip: Group by planning, close and data.",
"B",
"E",
null,
{
"f": [
"Which modules support the financial close?",
"FCCS, ARCS, Tax Reporting and Narrative Reporting."
]
}
],
[
"Planning Design",
"How do you design dimensions for a Planning application?",
"**Why they ask:** core design skill.\n\n**Answer:**\n\"Start from reporting and planning needs. Standard dimensions are Account, Entity, Scenario, Version, Period, Years and Currency, plus custom ones like Product or Department. I keep custom dimensions few, align members to the GL chart where possible, and use attributes and alternate hierarchies for reporting instead of new dimensions.\"\n\nTip: Fewer dimensions perform better.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why not mirror every GL segment as a dimension?",
"It bloats the cube and slows calculations; plan at the level decisions are made."
]
}
],
[
"Cubes",
"What are BSO and ASO cubes and when do you use each?",
"**Why they ask:** Essbase fundamentals.\n\n**Answer:**\n\"BSO, block storage, supports input, calculations and allocations — used for planning input. ASO, aggregate storage, handles large, sparse data with fast aggregation — used for reporting. Many apps use BSO for input and ASO for reporting, with data pushed between them.\"\n\nTip: BSO for input, ASO for reporting.",
"D",
"M",
null,
{
"f": [
"What are dense and sparse dimensions?",
"Dense dimensions have data in most combinations, like Account and Period; sparse ones don't, like Product or Entity."
]
}
],
[
"Business Rules",
"How do you write business rules in Planning?",
"**Why they ask:** calculation skill.\n\n**Answer:**\n\"Using Calculation Manager with Essbase calc scripts or Groovy. I fix rules on the data being changed, use run-time prompts from forms, avoid calculating empty blocks, and test performance. Groovy is useful for dynamic logic and validating input before saving.\"\n\nTip: Focus calculations on changed data.",
"D",
"S",
null,
{
"f": [
"What is a FIX statement?",
"It limits a calculation to specific members so it runs faster."
]
}
],
[
"Groovy",
"What can you do with Groovy rules in EPM?",
"**Why they ask:** advanced skill.\n\n**Answer:**\n\"Validate data before save, calculate only edited cells, build dynamic calc scripts, call REST APIs, move data between cubes in real time, and show custom messages. It improves performance and user experience compared with full calc scripts.\"\n\nTip: Calculate only edited cells.",
"D",
"S",
null,
{
"f": [
"Do you need a special license for Groovy?",
"Groovy is available in EPM Enterprise Planning; some older licensing limited it."
]
}
],
[
"Forms",
"What makes a good planning form?",
"**Why they ask:** usability.\n\n**Answer:**\n\"Clear layout, only the members the user needs, suppressed missing rows, validation rules, attached business rules that run on save, and reasonable size for performance. I test with real users before go-live.\"\n\nTip: Keep forms small.",
"B",
"M",
null,
{
"f": [
"What is a smart form?",
"A form with Excel-like formulas saved in the form definition."
]
}
],
[
"Workflow",
"How does approval workflow work in Planning?",
"**Why they ask:** planning process.\n\n**Answer:**\n\"Approval units, usually entities or entity-by-scenario, move through promotional paths: preparer submits, reviewers approve, and ownership changes. Status shows where each unit is in the cycle.\"\n\nTip: Mention promotional path.",
"B",
"M",
null,
{
"f": [
"What happens when a unit is approved?",
"It's locked for editing by the preparer."
]
}
],
[
"FCCS",
"What does FCCS do out of the box?",
"**Why they ask:** consolidation knowledge.\n\n**Answer:**\n\"It translates currencies, eliminates intercompany, handles ownership and noncontrolling interest, calculates cash flow, carries forward balances and supports journals and audit trails. It comes with a prebuilt dimension structure and close tasks.\"\n\nTip: Mention prebuilt dimensions.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What are the main FCCS dimensions?",
"Account, Entity, Scenario, Period, Years, View, Currency, Consolidation, Data Source, Intercompany and Movement."
]
}
],
[
"Intercompany",
"How do intercompany eliminations work in FCCS?",
"**Why they ask:** consolidation depth.\n\n**Answer:**\n\"Intercompany balances are loaded with a partner in the Intercompany dimension. During consolidation, FCCS eliminates them at the first common parent and sends differences to a plug account. Matching reports show mismatches to fix before consolidation.\"\n\nTip: First common parent.",
"D",
"S",
null,
{
"f": [
"What is a plug account?",
"An account that captures intercompany elimination differences."
]
}
],
[
"Currency",
"How does currency translation work in FCCS?",
"**Why they ask:** consolidation.\n\n**Answer:**\n\"Balance sheet accounts translate at period-end rates, P&L at average rates, and historical accounts like equity at historical rates. The difference goes to the cumulative translation adjustment. Rates are loaded to the rates cube each period.\"\n\nTip: CTA.",
"D",
"M",
null,
{
"f": [
"What is CTA?",
"Cumulative translation adjustment, an equity account holding translation differences."
]
}
],
[
"ARCS",
"How does Account Reconciliation Compliance work?",
"**Why they ask:** close automation.\n\n**Answer:**\n\"Profiles define which accounts are reconciled, by whom, how often, with formats and risk ratings. Balances load from the GL; preparers attach support and explain differences; reviewers sign off. Auto-reconciliation handles low-risk accounts.\"\n\nTip: Risk-based frequency.",
"B",
"M",
null,
{
"f": [
"What is Transaction Matching?",
"An ARCS module that matches high-volume transactions like bank or intercompany automatically."
]
}
],
[
"Data Integration",
"How do you load Fusion GL actuals into EPM?",
"**Why they ask:** integration.\n\n**Answer:**\n\"Through Data Integration with Fusion as a direct source: initialize the source, map periods and categories, define the integration with ledger filters, map dimensions, then run and validate. Drill-through goes back to Fusion.\"\n\nTip: Validate against the trial balance.",
"D",
"M",
null,
{
"f": [
"How do you automate the load?",
"Schedule it with pipelines or EPM Automate after GL close tasks."
]
}
],
[
"EDM",
"What is Enterprise Data Management used for?",
"**Why they ask:** metadata governance.\n\n**Answer:**\n\"EDM governs hierarchies and master data, like chart of accounts and entity structures, across Fusion, EPM and other systems. Requests go through workflow and approvals, and changes are published to targets consistently.\"\n\nTip: One change, many targets.",
"D",
"S",
null,
{
"f": [
"What is a viewpoint in EDM?",
"A view of a hierarchy or list used for a specific application or purpose."
]
}
],
[
"Reporting",
"How do you build reports in EPM?",
"**Why they ask:** reporting.\n\n**Answer:**\n\"Using the Reports tool for formatted financial reports, Smart View for ad-hoc analysis in Excel, dashboards for KPIs, and Narrative Reporting for report packages combining numbers and commentary.\"\n\nTip: Smart View for ad hoc.",
"B",
"M",
null,
{
"f": [
"What is a report package?",
"A Narrative Reporting document assembling reports and narrative with workflow."
]
}
],
[
"Performance",
"A planning form takes two minutes to open. How do you fix it?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Reduce the members shown, suppress missing blocks, move dynamic calcs to stored where reasonable, check dense and sparse settings, limit large sparse dimension rows, and review rules attached on load. Test with application diagnostics.\"\n\nTip: Smaller forms first.",
"D",
"S",
null,
{
"f": [
"What tool helps diagnose performance?",
"Application Diagnostics and the Activity Report in EPM."
]
}
],
[
"Security",
"How do you secure EPM applications?",
"**Why they ask:** access control.\n\n**Answer:**\n\"Roles control functions, and dimension security on members like Entity controls data access. Use groups rather than individual users, and review access periodically.\"\n\nTip: Groups, not users.",
"B",
"M",
null,
{
"f": [
"What is a valid intersection?",
"A rule restricting which member combinations can be entered together."
]
}
],
[
"Implementation",
"How do you run an EPM implementation?",
"**Why they ask:** delivery.\n\n**Answer:**\n\"Discover requirements and current models, design dimensions and processes, build in iterations with frequent demos, load and reconcile history, test with parallel cycles, train users and support the first live cycle.\"\n\nTip: Parallel cycle before go-live.",
"B",
"S",
null,
{
"f": [
"Why do a parallel run?",
"To prove EPM matches existing results before retiring old tools."
]
}
],
[
"Monthly Updates",
"How do you handle EPM monthly updates?",
"**Why they ask:** cloud operations.\n\n**Answer:**\n\"Review readiness documents, test in the test environment, which updates two weeks earlier, run regression on key rules, forms and integrations, and inform users of changes.\"\n\nTip: Test pod updates first.",
"B",
"M",
null,
{
"f": [
"Can you defer an update?",
"You can request a limited deferral, but updates are mandatory."
]
}
],
[
"Scenario",
"FCCS consolidated net income doesn't match the sum of entity results. Why?",
"**Why they ask:** analysis.\n\n**Answer:**\n\"Check intercompany eliminations, ownership and minority interest, currency translation, consolidation journals, and any entities not consolidated or with incorrect ownership. Use the consolidation data source detail to trace.\"\n\nTip: Trace by Data Source dimension.",
"D",
"S",
null,
{
"f": [
"What is the Data Source dimension?",
"It tracks where data came from, like loaded data, journals or eliminations."
]
}
],
[
"EPM Automate",
"What do you use EPM Automate for?",
"**Why they ask:** automation.\n\n**Answer:**\n\"Scripting tasks like uploading files, running data loads, business rules, refreshing cubes, backups and exporting data, scheduled from a server or cloud function.\"\n\nTip: Automation and backups.",
"B",
"M",
null,
{
"f": [
"What is the alternative to EPM Automate?",
"REST APIs or pipelines inside Data Integration."
]
}
],
[
"Why EPM",
"Why do you want to work in Oracle EPM?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"I like sitting between finance and technology, helping finance teams plan, close and report faster with fewer spreadsheets. EPM work has visible impact on how leaders make decisions.\"\n\nTip: Tie it to finance outcomes.",
"B",
"E",
null,
{
"f": [
"How do you keep current with EPM?",
"Release readiness documents, Oracle community, and hands-on testing."
]
}
]
]);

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

// ora-epm — deepen
QB["ora-epm"] = (QB["ora-epm"] || []).concat([
[
"Scenario",
"Finance says Planning actuals don't match Fusion GL. How do you investigate?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Check the load period, ledger and currency filters, workbench kickouts for unmapped members, mapping changes, and journals posted in Fusion after the last load. Drill through to compare.\"\n\nTip: Kickouts and timing.",
"D",
"M",
null,
{
"t": 1,
"f": [
"How do you prevent timing differences?",
"Reload after GL close or lock periods first."
]
}
],
[
"Metadata",
"How do you add a new cost center to EPM?",
"**Why they ask:** maintenance.\n\n**Answer:**\n\"Add the member to the dimension through EDM or metadata load, set properties and parent, refresh the database, update mappings, then reload data.\"\n\nTip: Refresh after metadata.",
"B",
"M",
null,
{
"f": [
"What happens if you forget to refresh?",
"New members aren't available in the cube for data."
]
}
],
[
"Security Design",
"How do you design EPM security for 300 planners?",
"**Why they ask:** security.\n\n**Answer:**\n\"Use groups by function and entity, assign roles to groups, apply member-level access on Entity and other key dimensions, and audit regularly.\"\n\nTip: Groups.",
"B",
"M",
null,
{
"f": [
"What is inheritance in EPM security?",
"Access applied to a parent can pass down to its descendants."
]
}
],
[
"Backups",
"How are EPM applications backed up?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Oracle creates daily maintenance snapshots; teams also download snapshots with EPM Automate and keep them for recovery and audit.\"\n\nTip: Download snapshots.",
"B",
"E",
null,
{
"f": [
"How long are snapshots kept by Oracle?",
"Recent daily snapshots are kept for a limited period, so export important ones."
]
}
]
]);
