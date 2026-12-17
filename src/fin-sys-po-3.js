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
