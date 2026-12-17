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

// ora-ppm-fc — top-up to 50+ (distinct from parts 1-4)
QB["ora-ppm-fc"] = (QB["ora-ppm-fc"] || []).concat([
[
"Structure",
"How do you decide between a flat project and a work breakdown structure with tasks?",
"**Why they ask:** foundational design.\n\n**Answer:**\n\"It depends on how finance and PMs need to see cost and bill. If they only need project-level numbers, a shallow structure is fine. When they need cost by phase or deliverable, or different billing on different tasks, I build a task WBS with lowest-level tasks as the charge points. I avoid over-engineering — every task level is something someone must charge and report on.\"\n\nTip: Only build task depth the business will actually use.",
"D",
"M",
null,
{"t":1,"f":["Where do transactions get charged?","To the lowest-level tasks, which roll up for reporting."]}
],
[
"Costing",
"Walk me through how a supplier invoice becomes project cost.",
"**Why they ask:** cost flow understanding.\n\n**Answer:**\n\"AP enters the invoice coded to a project, task and expenditure type. Import Costs brings it into Projects as an expenditure item, project cost accounting creates the accounting, and it posts to GL. The PM then sees it as actual cost on the task. If any step is missing — not imported, or no cost accounting run — the PM says 'my costs are missing'.\"\n\nTip: Charge needs project, task and expenditure type.",
"D",
"M",
null,
{"t":1,"f":["What's the single most common cause of missing cost?","The import or create-accounting process hasn't been run yet."]}
],
[
"Expenditure Items",
"What is an expenditure item versus an expenditure type?",
"**Why they ask:** core vocabulary.\n\n**Answer:**\n\"An expenditure type is the classification — like 'Consulting Labor' or 'Travel' — that drives accounting and whether it's labor, non-labor or burden. An expenditure item is the actual transaction: 8 hours charged on a date to a task, carrying that type. Types are setup; items are the day-to-day costs flowing in.\"\n\nTip: Type is the category; item is the transaction.",
"B",
"M",
null,
{"f":["What does the expenditure type control?","Its class, cost/revenue accounting, and which tasks it's allowed on."]}
],
[
"Rate Schedules",
"How do cost and bill rate schedules work for labor?",
"**Why they ask:** billing/costing mechanics.\n\n**Answer:**\n\"A cost rate schedule values labor hours at an internal cost rate for the person or job. A bill rate schedule — by job or employee — determines what the customer is charged on T&M. So the same 8 hours might cost 60 an hour internally and bill at 150. I keep schedules current and dated so rate changes apply from the right date.\"\n\nTip: Cost rates value effort; bill rates price it to the customer.",
"D",
"M",
null,
{"f":["What if someone's job has no bill rate?","Billing errors out on those lines until a rate or override exists."]}
],
[
"Contract Types",
"Compare how T&M and fixed-price contracts behave in Projects.",
"**Why they ask:** billing method depth.\n\n**Answer:**\n\"On T&M, revenue and invoice come from actual expenditures times bill rates, so billing tracks effort. On fixed-price, the invoice follows a milestone or billing schedule regardless of cost, and revenue is recognized by a method like percent-complete or milestone. The risk on fixed-price is margin: if cost overruns, revenue doesn't automatically follow.\"\n\nTip: T&M bills effort; fixed-price bills a schedule.",
"D",
"S",
null,
{"t":1,"f":["Which carries more delivery risk for the firm?","Fixed-price, because overruns eat margin without more revenue."]}
],
[
"Contracts Link",
"How do Enterprise Contracts and Project Billing fit together?",
"**Why they ask:** architecture of billing.\n\n**Answer:**\n\"The contract holds the commercial terms — bill plan, revenue plan, contract lines linked to projects and tasks, and funding. Project Billing uses that to generate invoices and recognize revenue from the project's expenditures and events. So you set up the deal once in Contracts, and billing executes against it.\"\n\nTip: Contract = terms; Project Billing = execution.",
"D",
"S",
null,
{"f":["What links a contract line to work?","The association to one or more projects and tasks."]}
],
[
"Funding",
"What is contract funding and why does it matter?",
"**Why they ask:** billing control.\n\n**Answer:**\n\"Funding allocates the contract's value to project/task so billing can't exceed what's funded. If a T&M project burns past its funded amount, invoices hold until the contract is re-funded or amended. It's the guardrail that stops you billing more than the customer authorized.\"\n\nTip: Funding caps how much you can bill.",
"D",
"M",
null,
{"f":["What happens when funding is exhausted?","New billing is held until funding is increased via amendment."]}
],
[
"Hard vs Soft Limit",
"What's the difference between a hard and soft funding limit?",
"**Why they ask:** configuration nuance.\n\n**Answer:**\n\"A hard limit stops billing from exceeding the funded amount — the system won't invoice over it. A soft limit warns but still lets it through for review. Customers who are strict on authorization get hard limits; internal or lower-risk work might use soft limits so billing isn't blocked unexpectedly.\"\n\nTip: Hard limit blocks; soft limit warns.",
"D",
"S",
null,
{"f":["Which would a government contract typically use?","A hard limit, since billing over authorization isn't allowed."]}
],
[
"Billing Events",
"What is a billing event and when do you use one?",
"**Why they ask:** fixed-price billing.\n\n**Answer:**\n\"An event is a billing or revenue transaction not tied to an expenditure — a milestone invoice, a deferred amount, a manual adjustment. On a fixed-price project I bill a 25% design-complete milestone as an event rather than from costs. Events give you billing and revenue independent of day-to-day charges.\"\n\nTip: Events bill or recognize outside of costs.",
"D",
"M",
null,
{"f":["Can an event be revenue-only?","Yes — events can be invoice-only, revenue-only or both."]}
],
[
"Revenue vs Invoice",
"How can revenue and invoice amounts differ in the same period?",
"**Why they ask:** accounting subtlety.\n\n**Answer:**\n\"They're separate processes. On a fixed-price job I might recognize revenue by percent-complete but invoice by milestone schedule, so in a month I could recognize revenue with no invoice, or invoice a milestone ahead of earned revenue. The gap shows up as unbilled receivable or deferred/unearned revenue.\"\n\nTip: Unbilled = earned-not-billed; deferred = billed-not-earned.",
"D",
"S",
null,
{"t":1,"f":["What is unbilled receivable?","Revenue recognized that hasn't been invoiced yet."]}
],
[
"Adjustments",
"How do you handle a cost charged to the wrong project or task?",
"**Why they ask:** day-to-day correction.\n\n**Answer:**\n\"I use an expenditure item transfer to move the cost to the correct project/task; Projects reverses the original accounting and re-accounts to the new one. If it already billed, I also handle the billing impact — a credit and rebill or adjustment. The key is correcting it through Projects so accounting and billing stay consistent, not a manual GL entry.\"\n\nTip: Transfer in Projects so accounting follows the move.",
"D",
"M",
null,
{"f":["Why not just fix it with a GL journal?","That desyncs the subledger; Projects and GL would no longer agree."]}
],
[
"Capitalization",
"How does cost move from a capital project to Fixed Assets?",
"**Why they ask:** capital project flow.\n\n**Answer:**\n\"On a capital project, costs accumulate as CIP against asset lines. When the asset is ready, I run Generate Asset Lines and the interface to Oracle Assets, which creates the asset from the capitalized cost. Timing matters — you capitalize when the asset's in service, and anything expensed stays as period cost.\"\n\nTip: CIP accumulates, then interfaces to Assets when in service.",
"D",
"S",
null,
{"f":["What stays as expense on a capital project?","Costs flagged as expense rather than capitalizable, like certain overheads."]}
],
[
"Burden Structure",
"Explain a burden schedule with an example.",
"**Why they ask:** indirect cost mechanics.\n\n**Answer:**\n\"Burden applies indirect cost on top of raw cost using multipliers — say fringe 30% and overhead 50% on labor. 1,000 of raw labor becomes 300 fringe plus 650 overhead on the burdened base, giving a burdened cost used for costing and sometimes billing. The schedule defines the cost bases, burden cost codes and multipliers, and effective dates.\"\n\nTip: Burden = raw cost times indirect multipliers.",
"D",
"S",
null,
{"f":["Can burden be billed to the customer?","Yes, on cost-plus contracts burden can be part of billable cost."]}
],
[
"Period Close",
"How do Projects accounting periods relate to GL periods?",
"**Why they ask:** close coordination.\n\n**Answer:**\n\"Projects has its own PA periods aligned to GL periods. During close I sweep unprocessed transactions, run cost and revenue processes, transfer to GL, reconcile the subledger to GL, then close the PA period before GL. If I close GL first with Projects entries pending, they strand — so sequence matters.\"\n\nTip: Close Projects before closing GL.",
"D",
"S",
null,
{"f":["What is a transaction sweep?","Moving unprocessed items to the next open period so you can close the current one."]}
],
[
"Reconciliation",
"How do you reconcile Projects to the General Ledger?",
"**Why they ask:** controllership.\n\n**Answer:**\n\"I confirm every Projects cost and revenue transaction created accounting and transferred to GL, then tie the subledger totals to the GL account balances — CIP, cost, unbilled, deferred. Differences usually mean unprocessed transactions, un-transferred accounting, or a manual GL entry that bypassed Projects. I chase the exceptions until they net to zero.\"\n\nTip: Untransferred accounting is the usual culprit.",
"D",
"S",
null,
{"f":["What report helps?","The unbilled/unearned and GL reconciliation reports plus subledger account analysis."]}
],
[
"Progress",
"How do PMs track physical percent complete and does it drive revenue?",
"**Why they ask:** project management link.\n\n**Answer:**\n\"PMs enter physical percent complete on tasks as a progress measure. Whether it drives revenue depends on setup — percent-complete revenue can use cost-based (cost incurred over budget) or a physical percent. I'm clear with finance which basis we use, because physical percent is judgmental and auditors will test it.\"\n\nTip: Cost-based vs physical percent-complete are different bases.",
"D",
"M",
null,
{"f":["Which is more objective?","Cost-based, since it's driven by recorded actuals, not judgment."]}
],
[
"Overrides",
"How do you handle a non-standard bill rate for one customer?",
"**Why they ask:** billing flexibility.\n\n**Answer:**\n\"I use a bill rate override at the contract or project level rather than changing the standard schedule everyone uses. Overrides can be by job, person or a negotiated rate, dated so they apply correctly. That keeps the enterprise schedule clean while honoring the one deal's rates.\"\n\nTip: Override at the contract, don't edit the shared schedule.",
"B",
"M",
null,
{"f":["Where can overrides live?","On the contract bill plan or project, by job or resource."]}
],
[
"Intercompany",
"When do you need cross-charge versus intercompany billing?",
"**Why they ask:** multi-org design.\n\n**Answer:**\n\"If a resource in one business unit works on a project owned by another, cross-charge moves the cost between them. When the units are separate legal entities, it becomes intercompany billing with real intercompany invoices and transfer pricing, which has tax and statutory implications. I confirm the legal-entity boundary before choosing.\"\n\nTip: Same LE = cross-charge; different LE = intercompany billing.",
"D",
"S",
null,
{"f":["Why does the legal entity matter?","Different entities need real intercompany invoices and transfer pricing."]}
],
[
"Templates II",
"What belongs in a project template so PMs aren't starting blank?",
"**Why they ask:** standardization.\n\n**Answer:**\n\"A good template carries the standard task structure, default expenditure types allowed, costing and billing defaults, burden schedule, and often a budget skeleton — so creating a project is consistent and controlled. I keep separate templates by project type (T&M, fixed-price, capital) because their setups genuinely differ.\"\n\nTip: One template per project type, not one for all.",
"B",
"M",
null,
{"f":["Why separate templates by type?","Billing, revenue and capitalization setups differ by contract type."]}
],
[
"Budgetary Control",
"How does budgetary control interact with project spending?",
"**Why they ask:** commitment control.\n\n**Answer:**\n\"With budgetary control enabled, requisitions, POs and invoices check funds against the project/control budget before they post, and can reserve or fail on insufficient funds. It stops overspend at the point of commitment rather than discovering it at close. I weigh it against the admin overhead and choose where tight control is actually needed.\"\n\nTip: It enforces funds at commitment, not after the fact.",
"D",
"S",
null,
{"f":["What's the trade-off?","Tighter control but more friction and setup to maintain."]}
],
[
"Scenario",
"A PM says a project shows a loss but they're sure it's profitable. Where do you look?",
"**Why they ask:** real triage.\n\n**Answer:**\n\"I compare cost and revenue transactions. Common causes: revenue not yet generated or recognized while costs are in, billing held by exhausted funding, a bill rate missing so billable lines didn't price, or burden applied to cost but not billed on a cost-plus deal. I isolate which side is understated rather than assuming the margin is wrong.\"\n\nTip: Usually revenue is lagging cost, not a true loss.",
"D",
"S",
null,
{"t":1,"f":["First thing to check?","Whether generate-revenue has run and funding isn't blocking billing."]}
],
[
"Reporting II",
"What OTBI or dashboard views do you build for project financials?",
"**Why they ask:** analytics delivery.\n\n**Answer:**\n\"PMs want cost vs budget, commitments, margin, and unbilled by project; finance wants revenue, WIP, and GL reconciliation. I build OTBI analyses on the Projects subject areas and expose them as dashboards with drill to transaction detail, so a variance leads to the actual expenditure item, not just a number.\"\n\nTip: Always give drill-to-transaction.",
"B",
"M",
null,
{"f":["Which subject areas?","Project costing, billing and revenue real-time subject areas in OTBI."]}
],
[
"Data Load",
"How do you load historical project costs during a conversion?",
"**Why they ask:** implementation practicality.\n\n**Answer:**\n\"I rarely bring every historical transaction. I load open projects with their structures, budgets, funding, and summarized or inception-to-date balances via FBDI, enough to continue billing and reporting. Fully reproducing years of detail is costly and risky; I agree the cutover basis with finance and reconcile loaded balances to the legacy system.\"\n\nTip: Convert balances and open work, not every old transaction.",
"D",
"S",
null,
{"f":["Why not load all history?","Cost and risk; summarized balances usually meet the need."]}
],
[
"Why Role II",
"What makes a strong Projects (PPM) consultant beyond the config?",
"**Why they ask:** maturity.\n\n**Answer:**\n\"Knowing the accounting and the delivery business, not just the screens. The hard part is translating how a firm wins, costs and bills work into contract and project setup that reconciles cleanly and gives PMs numbers they trust. I pair config skill with controllership thinking and clear communication with both PMs and finance.\"\n\nTip: Accounting fluency separates good PPM consultants.",
"B",
"M",
null,
{"f":["Who are your two main audiences?","Project managers for delivery and finance for accounting and billing."]}
]
]);
