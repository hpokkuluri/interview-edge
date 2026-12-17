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
