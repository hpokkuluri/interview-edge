// fin-sys-po — generated from src/fin-sys-po-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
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

// Finance Systems Product Owner — part 2: ERP, EPM, BlackLine, close transformation
QB["fin-sys-po"] = (QB["fin-sys-po"] || []).concat([
[
"ERP",
"What are typical ERP backlog themes for a finance product owner?",
"**Why they ask:** ERP depth.\n\n**Answer:**\n\"Close automation like auto-reversing journals and allocations, AP automation with OCR and matching, AR cash application, intercompany, SLA accounting fixes, reporting, security and SOD, and adopting quarterly features such as AI agents.\"\n\nTip: Themes, not tickets.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Give an example of a high-value ERP item.",
"Automating bank reconciliation in Cash Management to cut close time."
]
}
],
[
"ERP",
"How do you decide between configuring the ERP, extending it, or using another tool?",
"**Why they ask:** solution judgment.\n\n**Answer:**\n\"Prefer standard configuration first; use extensions on a platform like OIC or VBCS when needed, keeping the ERP core clean; and use specialist tools like BlackLine when they clearly do the job better and integrate well.\"\n\nTip: Clean core.",
"D",
"S",
null,
{
"f": [
"What's the risk of too many tools?",
"More integrations, licenses and reconciliation between systems."
]
}
],
[
"EPM",
"What does the EPM landscape typically include?",
"**Why they ask:** EPM knowledge.\n\n**Answer:**\n\"Planning for budgets and forecasts, FCCS or another consolidation tool, Account Reconciliation or BlackLine for reconciliations, Narrative Reporting for board packs, and EDM for metadata, all fed from the ERP general ledger.\"\n\nTip: Fed from GL.",
"B",
"M",
null,
{
"f": [
"Why do many companies use BlackLine with Oracle EPM?",
"They choose BlackLine for reconciliations and close tasks even when using EPM for planning and consolidation."
]
}
],
[
"EPM",
"How do you prioritize EPM enhancements?",
"**Why they ask:** prioritization.\n\n**Answer:**\n\"Based on impact on forecast accuracy and cycle time, consolidation reliability and reporting needs, balanced against user adoption and data quality fixes.\"\n\nTip: Forecast cycle time.",
"B",
"M",
null,
{
"f": [
"What common EPM pain point would you tackle first?",
"Long manual data loads and mapping issues."
]
}
],
[
"EPM",
"How does ERP data get to EPM and BlackLine?",
"**Why they ask:** integration knowledge.\n\n**Answer:**\n\"EPM pulls GL balances through Data Integration with direct Fusion connections; BlackLine receives trial balances and subledger data through its connectors, SFTP files or integration platforms like OIC, usually on a schedule during close.\"\n\nTip: Scheduled loads.",
"D",
"M",
null,
{
"f": [
"What do you check after each load?",
"That balances tie to the ERP trial balance."
]
}
],
[
"BlackLine",
"What is BlackLine and which modules have you used?",
"**Why they ask:** BlackLine knowledge.\n\n**Answer:**\n\"BlackLine is a cloud financial close platform. Key modules: Account Reconciliations, Transaction Matching, Task Management for close checklists, Journal Entry, Variance Analysis, Intercompany Hub, and AR Automation like cash application. It integrates with ERPs like Oracle and SAP.\"\n\nTip: Name modules you've used.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which module gives the fastest win?",
"Account Reconciliations with auto-certification of low-risk accounts."
]
}
],
[
"BlackLine",
"How do Account Reconciliations work in BlackLine?",
"**Why they ask:** module depth.\n\n**Answer:**\n\"GL balances load into BlackLine; each account has a preparer, reviewer, frequency, risk rating and template. Preparers attach support and explain differences; reviewers approve. Low-risk accounts that meet rules, like zero balance or no activity, can be auto-certified.\"\n\nTip: Auto-certification.",
"D",
"M",
null,
{
"f": [
"What is auto-certification?",
"Automatically completing reconciliations that meet defined low-risk criteria."
]
}
],
[
"BlackLine",
"How does Transaction Matching work?",
"**Why they ask:** module depth.\n\n**Answer:**\n\"It loads high-volume data like bank statements and GL cash, credit card or intercompany transactions, applies matching rules — one-to-one, one-to-many — and leaves exceptions for review. Matched results support reconciliations.\"\n\nTip: Rules plus exceptions.",
"D",
"M",
null,
{
"f": [
"Which processes benefit most?",
"Bank-to-book, card settlements and intercompany."
]
}
],
[
"BlackLine",
"How do you use Task Management for the close?",
"**Why they ask:** close management.\n\n**Answer:**\n\"Build a close checklist with tasks, owners, due dates and dependencies, link tasks to reconciliations and journals, and track status in dashboards so leaders see progress daily.\"\n\nTip: Dependencies.",
"B",
"M",
null,
{
"f": [
"How is it different from a spreadsheet checklist?",
"It's auditable, tracks timing and shows real-time status."
]
}
],
[
"BlackLine",
"What does Journal Entry in BlackLine add?",
"**Why they ask:** module depth.\n\n**Answer:**\n\"Creating, reviewing and approving journals with support in BlackLine, then posting them to the ERP through integration, with a full audit trail. Recurring journals can be automated.\"\n\nTip: Audit trail.",
"D",
"M",
null,
{
"f": [
"What's the risk with journal integrations?",
"Posting failures or duplicates if integration errors aren't monitored."
]
}
],
[
"BlackLine",
"How does the Intercompany Hub help?",
"**Why they ask:** module depth.\n\n**Answer:**\n\"It standardizes intercompany transactions with agreements between entities, creates matching entries on both sides, nets and settles balances, and reduces month-end mismatches.\"\n\nTip: Both sides at once.",
"D",
"M",
null,
{
"f": [
"Why do intercompany mismatches happen without it?",
"Each entity books separately at different times or amounts."
]
}
],
[
"BlackLine",
"How would you roll out BlackLine to a company that reconciles in Excel?",
"**Why they ask:** implementation.\n\n**Answer:**\n\"Start with an account inventory and risk rating, define templates and policies, set up integrations for balances, pilot with a few entities, train preparers and reviewers, then roll out in waves and add auto-certification and transaction matching.\"\n\nTip: Pilot then waves.",
"D",
"S",
null,
{
"t": 1,
"f": [
"How do you get adoption?",
"Show time saved and make the old Excel process unavailable after go-live."
]
}
],
[
"Close Transformation",
"How would you cut the close from 10 days to 5?",
"**Why they ask:** transformation.\n\n**Answer:**\n\"Map the close timeline and bottlenecks, move work before day one, automate journals and reconciliations, use transaction matching and auto-certification, standardize intercompany, manage the close with Task Management, and make reporting faster from EPM.\"\n\nTip: Move work before day one.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What is a continuous close?",
"Doing reconciliations and reviews throughout the month, not just at month-end."
]
}
],
[
"Scenario",
"Accounting wants BlackLine customized for every reconciliation. What do you do?",
"**Why they ask:** product judgment.\n\n**Answer:**\n\"Push for standard templates by account type, allow exceptions only where risk or regulation needs it, and explain the cost of customization in maintenance and training.\"\n\nTip: Standard templates.",
"B",
"M",
null,
{
"f": [
"How many templates is reasonable?",
"A small set by account type, like cash, accruals, prepaids and intercompany."
]
}
],
[
"Scenario",
"An integration failure means BlackLine shows old balances on day 2 of close. What do you do?",
"**Why they ask:** incident handling.\n\n**Answer:**\n\"Alert the close lead, find the cause with IT, reload the balances, tell preparers to pause certifications, and do a post-incident review with monitoring improvements.\"\n\nTip: Pause certifications.",
"B",
"M",
null,
{
"f": [
"How do you prevent it?",
"Automated checks that balances loaded match the ERP trial balance."
]
}
],
[
"AI",
"How do you see AI changing finance systems product ownership?",
"**Why they ask:** future.\n\n**Answer:**\n\"AI agents for reconciliations, variance explanations, journal suggestions and invoice processing are arriving in Oracle and BlackLine. The product owner decides where AI adds value safely, keeps humans approving key steps and ensures audit trails.\"\n\nTip: Human approval.",
"D",
"M",
null,
{
"f": [
"Which AI use case would you pilot first?",
"Variance commentary or reconciliation suggestions, because they're reviewable."
]
}
],
[
"Behavioral",
"Tell me about a time you said no to a stakeholder.",
"**Why they ask:** influence.\n\n**Answer:**\n\"Give a real example: what they asked, why it didn't fit priorities or controls, how you explained the trade-off, the alternative you offered, and how the relationship stayed strong.\"\n\nTip: Offer an alternative.",
"B",
"M",
null,
{
"f": [
"What did you learn?",
"Share one practice, like showing the backlog trade-off visually."
]
}
],
[
"Why This Role",
"Why do you want to be a finance systems product owner?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"I've spent my career in finance systems and enjoy owning outcomes: a faster close, cleaner controls and happier users. A product owner role lets me shape the roadmap across ERP, EPM and close tools rather than just delivering projects.\"\n\nTip: Owning outcomes.",
"B",
"E",
null,
{
"f": [
"Where do you see the role in five years?",
"Leading a finance technology portfolio or a broader digital finance team."
]
}
]
]);

// fin-sys-po — top-up to 50+ (distinct from parts 1-2)
QB["fin-sys-po"] = (QB["fin-sys-po"] || []).concat([
[
"Discovery",
"How do you run discovery for a new finance system requirement?",
"**Why they ask:** requirements rigor.\n\n**Answer:**\n\"I start from the business problem and the process, not the feature. I sit with the accountants who do the work, watch the current steps, find where the pain and the risk are, then write the problem statement and success measure. Only then do I decide whether it's a config, an extension, or a different tool. Jumping to a solution before understanding the process is how you build the wrong thing well.\"\n\nTip: Understand the process before choosing a solution.",
"B",
"M",
null,
{"t":1,"f":["Who do you talk to first?","The people who perform the process daily, not just their managers."]}
],
[
"Prioritization",
"Walk me through a prioritization framework you actually use.",
"**Why they ask:** backlog decisions.\n\n**Answer:**\n\"I weigh value against effort, but in finance I add two lenses: compliance/risk and the close calendar. A SOX gap or a fix that shortens the close jumps the queue even if the raw value is modest, because the downside is audit findings or late reporting. I keep it transparent with a simple scored view so stakeholders see why their item ranks where it does.\"\n\nTip: Add risk and close-impact to value/effort.",
"D",
"M",
null,
{"f":["What beats a high-value feature?","A compliance or control gap, because the risk is asymmetric."]}
],
[
"Scope",
"How do you keep a finance systems project from scope creep?",
"**Why they ask:** delivery control.\n\n**Answer:**\n\"I anchor to the agreed outcome and a defined MVP, then every new ask goes through the backlog with a value/effort/risk view rather than quietly into the current sprint. I say yes to the goal and 'next, not now' to the nice-to-haves. A visible backlog is the best defense — people accept waiting when they can see it's prioritized, not dropped.\"\n\nTip: New asks go to the backlog, not the sprint in flight.",
"B",
"M",
null,
{"f":["How do you say no gracefully?","Acknowledge the value, show where it sits, and commit to revisiting it."]}
],
[
"Testing",
"What does good UAT look like for a finance system change?",
"**Why they ask:** quality ownership.\n\n**Answer:**\n\"Real users running real scenarios with realistic data, not the team clicking happy paths. For a close or reporting change I want a dry run against a prior period so we can tie the new output to the known answer. I define acceptance criteria up front, track defects by severity, and don't sign off on a reconciliation change until it reconciles.\"\n\nTip: Tie a reporting change back to a known prior-period result.",
"D",
"M",
null,
{"t":1,"f":["Who signs off UAT?","The business process owner who'll live with it, not IT."]}
],
[
"Integrations",
"How do you own integrations between ERP, EPM and BlackLine as a PO?",
"**Why they ask:** systems-of-systems thinking.\n\n**Answer:**\n\"I treat the data flows as first-class backlog items with their own owners and monitoring, because most finance pain lives between systems — balances landing late in EPM or stale in BlackLine. I make sure there's reconciliation and alerting on each feed, and a clear runbook for when one fails during close, so a broken feed is caught before an accountant builds on bad numbers.\"\n\nTip: Monitor and reconcile every cross-system feed.",
"D",
"S",
null,
{"f":["What's the close-time risk?","A silent integration failure leaves one system showing old balances."]}
],
[
"Master Data",
"How do you govern the chart of accounts and master data across the landscape?",
"**Why they ask:** data integrity.\n\n**Answer:**\n\"I push for one source of truth — usually the ERP COA — and controlled mappings into EPM and BlackLine, with a change process so a new cost center or account is added everywhere consistently. Ungoverned master data is how you get reconciliations that never tie and reports that disagree. I'd rather spend on governance than on chasing differences forever.\"\n\nTip: One source of truth, controlled mappings outward.",
"D",
"S",
null,
{"f":["What breaks when master data drifts?","Reconciliations and cross-system reports stop agreeing."]}
],
[
"Reconciliation Design",
"A team wants every account auto-certified in BlackLine. How do you respond?",
"**Why they ask:** control judgment.\n\n**Answer:**\n\"Auto-certification is great for low-risk, zero-balance or system-matched accounts — it frees people for the hard ones. But I won't auto-certify high-risk or judgmental accounts; that defeats the control. I'd risk-rank accounts, auto-certify the safe tier with clear rules, and keep real review on the rest. The point is to focus effort, not remove the control.\"\n\nTip: Auto-certify low-risk accounts, keep review on the rest.",
"D",
"S",
null,
{"t":1,"f":["What qualifies for auto-certification?","Low-risk accounts like matched or zero-balance, under defined thresholds."]}
],
[
"Transaction Matching",
"Where does BlackLine Transaction Matching add the most value?",
"**Why they ask:** tool fit.\n\n**Answer:**\n\"High-volume, two-sided reconciliations — bank-to-GL, intercompany, suspense, credit-card clearing — where humans can't match thousands of lines by hand. You configure matching rules, let it auto-match the bulk, and people only touch exceptions. The win is both speed and a documented, repeatable match instead of an analyst's spreadsheet.\"\n\nTip: Best for high-volume, rules-based two-sided matches.",
"D",
"M",
null,
{"f":["What's left for people to do?","Investigate the unmatched exceptions the rules couldn't clear."]}
],
[
"Close Metrics",
"What metrics tell you the close is actually improving?",
"**Why they ask:** outcome focus.\n\n**Answer:**\n\"Days to close and the trend, percentage of reconciliations completed on time, number and age of open items, manual journal volume, and post-close adjustments. I watch adjustments especially — a 'faster' close that produces more corrections afterward isn't faster, it's just moved the work. Real improvement is fewer days with equal or better accuracy.\"\n\nTip: Watch post-close adjustments, not just day count.",
"D",
"M",
null,
{"f":["Why track post-close adjustments?","A fast close that needs rework later isn't truly faster."]}
],
[
"EPM Planning",
"How do you prioritize EPM planning and forecasting enhancements with FP&A?",
"**Why they ask:** EPM ownership.\n\n**Answer:**\n\"I prioritize by the forecasting pain: where are planners stuck in spreadsheets, where are the models slow or unauditable, where does actuals-to-plan reconciliation break. Driver-based modeling, faster calc, and reliable actuals loads usually beat cosmetic requests. I keep FP&A close because they feel the pain that generic 'make it better' tickets hide.\"\n\nTip: Chase the planning pain, not cosmetic asks.",
"D",
"M",
null,
{"f":["A common EPM pain?","Actuals not reconciling to the ERP source, undermining variance analysis."]}
],
[
"Consolidation",
"What do you consider when the business wants a change to financial consolidation?",
"**Why they ask:** high-stakes area.\n\n**Answer:**\n\"Consolidation changes — new entities, intercompany eliminations, currency translation, ownership — touch the reported numbers, so I treat them as high-risk: parallel-run against the prior method, reconcile to known results, and get controller and audit sign-off before go-live. I'm conservative here; a wrong consolidation is a restatement risk, not a sprint bug.\"\n\nTip: Parallel-run and reconcile before changing consolidation.",
"D",
"S",
null,
{"f":["Why parallel run?","To prove the new method reproduces the known consolidated result."]}
],
[
"Cloud Updates",
"How do you handle a quarterly Oracle update that changes a feature finance relies on?",
"**Why they ask:** release management.\n\n**Answer:**\n\"I read the release notes early, flag anything touching our processes or integrations, and build a regression test list of the critical flows — close, billing, key reports, feeds. We test in the preview/test pod before it hits production, decide whether to adopt, defer or configure any opt-in feature, and communicate changes to users ahead of time so nothing surprises them at close.\"\n\nTip: Regression-test critical flows in the test pod first.",
"D",
"S",
null,
{"t":1,"f":["What do you prioritize testing?","Close, billing, statutory reports and every integration."]}
],
[
"Reporting Strategy",
"How do you decide where a given report should live — ERP, EPM or BI?",
"**Why they ask:** landscape clarity.\n\n**Answer:**\n\"Operational and transactional reporting with drill to detail stays in the ERP's reporting tools. Management, planning and consolidated/variance reporting belongs in EPM where the models and hierarchies live. Cross-source analytics or blended data go to the BI/data platform. Putting a report in the wrong layer means constant data copying and reconciliation headaches.\"\n\nTip: Transactional in ERP, management/plan in EPM, blended in BI.",
"D",
"M",
null,
{"f":["Why not build everything in BI?","You lose the ERP's live drill-to-transaction and duplicate logic."]}
],
[
"Automation",
"How do you evaluate automating a manual finance process?",
"**Why they ask:** value discipline.\n\n**Answer:**\n\"I quantify the current effort and error rate, then ask whether the process should even exist before automating it — automating waste just makes faster waste. If it's sound, I prefer native platform capability (rules, matching, workflow) over bolt-on scripts for supportability. I measure the result against the baseline so we know the automation actually paid off.\"\n\nTip: Fix or kill the process before automating it.",
"D",
"M",
null,
{"f":["Risk of automating a bad process?","You scale the errors and make them harder to see."]}
],
[
"SOX",
"How do system changes stay compliant with SOX change control?",
"**Why they ask:** controls ownership.\n\n**Answer:**\n\"Every production change follows documented change control — requirement, approval, testing evidence, and segregation between who builds and who deploys. For anything touching a key control (approvals, access, automated calculations) I involve internal audit early and keep the evidence trail. Moving fast and SOX aren't in conflict if the controls are built into the delivery process rather than bolted on at audit time.\"\n\nTip: Build the evidence trail during delivery, not at audit.",
"D",
"S",
null,
{"f":["Who shouldn't deploy their own build?","The developer — segregation of duties requires a separate deployer."]}
],
[
"Access",
"How do you handle segregation-of-duties conflicts raised during a rollout?",
"**Why they ask:** security partnership.\n\n**Answer:**\n\"I treat SoD as a design input, not a post-go-live cleanup. Working with security, we define roles around actual job duties, run SoD analysis before granting access, and where a conflict is unavoidable in a small team, document a mitigating control — a review or report — rather than ignoring it. Auditors accept a mitigated conflict; they don't accept an unmanaged one.\"\n\nTip: Mitigate unavoidable conflicts with a documented compensating control.",
"D",
"S",
null,
{"f":["What if a small team can't avoid a conflict?","Add a compensating control like independent review and document it."]}
],
[
"Vendor Roadmap",
"How do you align your backlog with Oracle's and BlackLine's product roadmaps?",
"**Why they ask:** build-vs-wait judgment.\n\n**Answer:**\n\"Before I build a custom solution I check whether the vendor is shipping it soon — building something they'll release in two quarters wastes effort and creates tech debt. I track roadmaps, join advisory/user groups, and time our work around theirs. Sometimes the right move is a light interim fix and wait for the native feature.\"\n\nTip: Don't custom-build what the vendor ships next quarter.",
"D",
"M",
null,
{"f":["Downside of building ahead of the roadmap?","Duplicate, unsupported functionality you later rip out."]}
],
[
"Stakeholder Conflict",
"Tax and the Controller want opposite changes to the same process. What do you do?",
"**Why they ask:** stakeholder management.\n\n**Answer:**\n\"I get them in the same room with the facts rather than shuttling messages. I make each side's need and the trade-off explicit, look for a design that serves both — often it's a sequencing or a configurable option, not a true either/or — and if it genuinely is a conflict, I escalate to the finance leader who owns the priority. I don't quietly pick a side.\"\n\nTip: Surface the trade-off; escalate the priority call, don't make it alone.",
"D",
"M",
null,
{"f":["When do you escalate?","When it's a real either/or that only the process owner can arbitrate."]}
],
[
"Change Adoption",
"How do you make sure finance actually adopts a new system capability?",
"**Why they ask:** value realization.\n\n**Answer:**\n\"Delivery isn't done at go-live — it's done when people use it. I involve users in design so it fits their work, provide training and job aids, and track adoption (are reconciliations really being done in the tool, or still in Excel on the side?). Where adoption lags I find out why — usually a gap or a trust issue — and fix that rather than mandating harder.\"\n\nTip: Measure adoption, then fix the reason it's low.",
"B",
"M",
null,
{"f":["Sign of poor adoption?","People keep a parallel spreadsheet instead of using the system."]}
],
[
"Roadmap Comms",
"How do you communicate the finance systems roadmap to leadership?",
"**Why they ask:** executive communication.\n\n**Answer:**\n\"In their language: outcomes and risk reduction, not feature lists. I frame it as themes — faster close, stronger controls, better forecasting — with the few initiatives under each and the business value, plus what we're explicitly not doing. Leaders fund outcomes they understand; a backlog of technical tickets doesn't get sponsorship.\"\n\nTip: Sell outcomes and themes, not a ticket list.",
"B",
"M",
null,
{"f":["Why show what you're not doing?","It makes the prioritization and trade-offs credible."]}
],
[
"Data Migration",
"What's your approach when a finance system change requires migrating data?",
"**Why they ask:** implementation risk.\n\n**Answer:**\n\"Migration is where projects quietly fail. I profile the source early for quality, agree what's in scope (open items and balances vs full history), map and transform with business validation, and do mock loads with reconciliation back to the source. Go-live sign-off depends on the migrated balances tying out, not just the load completing without errors.\"\n\nTip: Sign-off requires reconciled balances, not just a clean load.",
"D",
"S",
null,
{"f":["Common migration mistake?","Assuming source data is clean and skipping profiling."]}
],
[
"Behavioral",
"Tell me about a finance system project that didn't go to plan.",
"**Why they ask:** learning and honesty.\n\n**Answer:**\n\"I describe a real one — say an integration that passed test but failed at month-end volume — own my part (we tested functionally but not at close scale), explain how we recovered and what I changed after: load-scale testing and close-time monitoring became standard. I don't blame the vendor or the team; the interviewer wants to see ownership and a concrete lesson applied.\"\n\nTip: Own your part and show the lesson you now apply.",
"B",
"M",
null,
{"f":["What's the wrong way to answer?","Blaming others or claiming nothing ever went wrong."]}
]
]);
