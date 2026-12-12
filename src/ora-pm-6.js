// ora-pm — top up to 50+ (Oracle ERP Project Manager)
QB["ora-pm"] = (QB["ora-pm"] || []).concat([
[
"SaaS Mindset",
"How is managing a Fusion Cloud implementation different from an on-premise ERP project?",
"**Why they ask:** cloud fundamentals.\n\n**Answer:**\n\"In SaaS you configure, you don't customize the core, and Oracle pushes mandatory quarterly updates you can't skip. So the project is about fit to standard functionality, extensions via PaaS like VBCS rather than core code, and building a team that can absorb continuous change. I kill the 'make it work like legacy' instinct early — that's where cloud projects go wrong.\"\n\nTip: Configure to standard; extend outside the core; plan for continuous updates.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why can't you defer a quarterly update?",
"Oracle applies them on a fixed schedule for all customers."
]
}
],
[
"Methodology",
"How do you run fit-gap and conference room pilots?",
"**Why they ask:** delivery approach.\n\n**Answer:**\n\"Fit-gap compares requirements to standard functionality to find true gaps. Conference room pilots show configured flows to users on their own data so they confirm fit and surface gaps hands-on rather than on paper. I run CRPs iteratively — each one tighter — so by the last pilot the design is proven before build and test.\"\n\nTip: CRPs prove fit on real flows, not slideware.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What do you do with a genuine gap?",
"Decide: change the process, configure around it, or build a PaaS extension."
]
}
],
[
"Config Migration",
"How do you manage configuration across Oracle environments?",
"**Why they ask:** setup control.\n\n**Answer:**\n\"Setups are built with Functional Setup Manager and moved between pods as configuration packages, so test and production match and nothing is hand-keyed twice. I keep a configuration workbook as the source of truth and control who can change setups. Config drift between environments is a classic cause of 'it worked in test' failures.\"\n\nTip: Move setups as config packages; keep one configuration workbook.",
"D",
"S",
null,
{
"f": [
"Why avoid manually re-entering setups in production?",
"It introduces drift and errors you can't easily trace."
]
}
],
[
"Test Phases",
"How do you sequence CRP, SIT and UAT?",
"**Why they ask:** test governance.\n\n**Answer:**\n\"CRP validates configuration and fit early. System integration testing proves end-to-end flows including integrations and conversions work together. UAT is the business confirming it meets their needs on realistic data, and it gates go-live. Each phase has entry and exit criteria; I don't let UAT start while SIT still has open critical defects.\"\n\nTip: SIT proves the system end to end; UAT is the business's gate.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What's the entry criterion for UAT?",
"SIT complete with no open critical or high defects."
]
}
],
[
"Workstreams",
"How do you coordinate functional, technical, data, security and reporting workstreams?",
"**Why they ask:** program coordination.\n\n**Answer:**\n\"I run them as linked streams with explicit dependencies: security design needs the org model, reporting needs the data model, conversions need masters configured. I use an integrated plan and a weekly cross-stream sync so a slip in one surfaces its impact on the others immediately. The hard part isn't any single stream, it's the handoffs.\"\n\nTip: Manage the handoffs between streams, not just the streams.",
"D",
"S",
null,
{
"f": [
"Which dependency is most often missed?",
"Security role design lagging and blocking UAT access."
]
}
],
[
"Integrations",
"How do you manage the integration workstream on an ERP project?",
"**Why they ask:** integrations cause slips.\n\n**Answer:**\n\"I inventory every interface early — banks, tax, payroll, legacy — with owner, direction, volume and the other side's readiness. OIC builds depend on the other systems being ready to test, which is often the real constraint. I track each integration to its own build-test-sign-off and watch third parties, because they rarely move at our pace.\"\n\nTip: Third-party readiness, not your build, is the usual bottleneck.",
"D",
"S",
null,
{
"f": [
"Why inventory integrations at the start?",
"They have long lead times and external dependencies."
]
}
],
[
"RAID",
"How do you use a RAID log?",
"**Why they ask:** control basics.\n\n**Answer:**\n\"Risks, Assumptions, Issues and Dependencies, reviewed every week with owners and due dates. Risks get mitigation plans before they become issues; dependencies get tracked to the responsible party. A RAID log only works if it's alive — reviewed and acted on — not a document written once and forgotten.\"\n\nTip: A RAID log earns its keep only if reviewed weekly.",
"B",
"M",
null,
{
"f": [
"What's the difference between a risk and an issue?",
"A risk might happen; an issue already has."
]
}
],
[
"Governance",
"How do you structure project governance and decision-making?",
"**Why they ask:** steering.\n\n**Answer:**\n\"A steering committee for direction, budget and major scope calls; a project board or working group for weekly delivery decisions; and a decision log so choices are recorded and not relitigated. I set the cadence and escalation thresholds up front so decisions happen at the right level without bottlenecking on me or the sponsor.\"\n\nTip: Right decisions at the right level, recorded in a decision log.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Why keep a decision log?",
"To stop settled decisions being reopened months later."
]
}
],
[
"Fixed Price",
"How does managing a fixed-price contract differ from time-and-materials?",
"**Why they ask:** commercial awareness.\n\n**Answer:**\n\"Fixed price shifts delivery risk to the partner but makes scope control critical — every change is a potential change order, and the partner may cut corners to protect margin. T&M gives flexibility but the client carries overrun risk. Either way I manage scope tightly and watch deliverable quality; the contract shape changes where the pressure shows up.\"\n\nTip: Fixed price moves risk to the vendor but makes scope discipline essential.",
"D",
"S",
null,
{
"f": [
"What's the risk of a partner protecting margin on fixed price?",
"Thin staffing or reduced quality to stay profitable."
]
}
],
[
"A-Team",
"The partner's senior consultants from the sales phase are being swapped for juniors. What do you do?",
"**Why they ask:** vendor reality.\n\n**Answer:**\n\"I address it directly against the SOW's named-resource and quality commitments, require proper handover and overlap, and assess the replacements' real capability rather than accepting titles. If quality drops I escalate through governance. The bait-and-switch of the A-team leaving after signature is common, so I watch for it and hold the partner to account.\"\n\nTip: Hold the partner to named-resource and quality terms.",
"D",
"S",
null,
{
"f": [
"How do you protect against this in the SOW?",
"Name key resources and set approval rights over replacements."
]
}
],
[
"Scope Creep",
"How do you handle 'but we did it this way in the old system' requests?",
"**Why they ask:** scope discipline.\n\n**Answer:**\n\"I treat it as a design question, not an automatic requirement: does the business outcome need it, or is it just habit? Often standard Fusion does it better a different way. Genuine needs go through change control; habits get re-trained. Letting legacy nostalgia drive gaps is the fastest way to blow a cloud budget.\"\n\nTip: Separate real needs from legacy habit before accepting a gap.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Why is legacy-replication dangerous in cloud?",
"It drives custom extensions that break on every update."
]
}
],
[
"Rollout Strategy",
"How do you decide between big-bang and phased rollout?",
"**Why they ask:** strategy.\n\n**Answer:**\n\"Big-bang is simpler to run and avoids temporary integrations between old and new, but concentrates risk on one weekend. Phased, by region or module, spreads risk but needs bridges between the new and remaining legacy. I weigh organizational risk appetite, integration complexity and business calendar — a global firm with weak change capacity often phases.\"\n\nTip: Big-bang concentrates risk; phasing spreads it but adds interim integrations.",
"D",
"S",
null,
{
"f": [
"What's the hidden cost of phasing?",
"Temporary integrations between new and legacy systems."
]
}
],
[
"Multi-Country",
"What's hard about a multi-country Fusion rollout?",
"**Why they ask:** global complexity.\n\n**Answer:**\n\"Localizations, statutory reporting, tax, language and local banking vary by country, and local stakeholders each think their requirements are special. I separate true legal localization from preference, design a global template with local variations, and sequence countries by complexity and readiness. Governing the global-vs-local tension is the core challenge.\"\n\nTip: Global template plus true local requirements; govern the tension.",
"D",
"S",
null,
{
"f": [
"How do you decide what's local vs global?",
"Legal and statutory needs are local; most process can be global."
]
}
],
[
"Estimation",
"How do you estimate effort and timeline for an ERP implementation?",
"**Why they ask:** planning credibility.\n\n**Answer:**\n\"I base it on scope — modules, business units, integrations, conversions, countries — using the partner's delivery model and past benchmarks, then add contingency for the unknowns. I'm honest that early estimates are ranges and tighten after fit-gap. Committing a hard date before scope is understood is how projects get set up to fail.\"\n\nTip: Range early, commit after fit-gap, always hold contingency.",
"D",
"M",
null,
{
"f": [
"What inflates ERP estimates most?",
"Integrations, conversions and the number of business units."
]
}
],
[
"Critical Defect",
"A critical defect is found in UAT two weeks before go-live. How do you respond?",
"**Why they ask:** pressure judgment.\n\n**Answer:**\n\"I assess impact and whether a workaround exists, drive the fix and retest through the partner and Oracle if it's a product bug, and feed it into the go/no-go call. If it can't be fixed or worked around safely, I'd rather move the date than go live knowing payments or close will break. I make that recommendation with facts, not optimism.\"\n\nTip: Fix, work around, or move the date — never hope it away.",
"D",
"S",
null,
{
"t": 1,
"f": [
"When is slipping go-live the right call?",
"When a defect would break a critical process with no workaround."
]
}
],
[
"Cutover Rehearsal",
"How do you coordinate mock cutovers from a PM seat?",
"**Why they ask:** cutover leadership.\n\n**Answer:**\n\"I own the cutover runbook — every task, owner, duration, dependency and checkpoint — and each mock rehearses it end to end, timed. I track which tasks ran long or failed and refine before the next. By the final rehearsal the team executes from the runbook with known timings and go/no-go gates. The PM makes cutover boring through rehearsal.\"\n\nTip: Rehearse the runbook until cutover is boring.",
"D",
"S",
null,
{
"f": [
"What's the PM's role during the real cutover?",
"Run the command center, track the runbook, and own the gates."
]
}
],
[
"Command Center",
"How do you run the go-live command center?",
"**Why they ask:** execution under pressure.\n\n**Answer:**\n\"A single war room, virtual or physical, with all workstream leads, a live task tracker, a clear escalation path, and scheduled checkpoints for go/no-go decisions. Issues get triaged and assigned on the spot, and I communicate status to leadership on a fixed rhythm. Everyone knows where to bring a problem and who decides.\"\n\nTip: One room, one tracker, fixed checkpoints, clear decider.",
"B",
"M",
null,
{
"f": [
"How often do you check go/no-go at cutover?",
"At predefined milestones in the runbook, not continuously."
]
}
],
[
"Training Strategy",
"How do you plan end-user training for a Fusion rollout?",
"**Why they ask:** adoption.\n\n**Answer:**\n\"Role-based training tied to real processes, delivered close to go-live so it's fresh, often train-the-trainer to scale, with job aids and a sandbox to practice. I measure readiness, not attendance — can users actually do their tasks. Training is where adoption is won or lost, so I resource it properly instead of treating it as an afterthought.\"\n\nTip: Train by role, near go-live, and measure capability not attendance.",
"B",
"M",
null,
{
"f": [
"Why deliver training close to go-live?",
"Skills decay fast if there's a long gap before use."
]
}
],
[
"Transition to AMS",
"How do you plan the handover from project to ongoing support?",
"**Why they ask:** sustainability.\n\n**Answer:**\n\"I plan the transition early: knowledge transfer to the support team, runbooks and configuration docs, and a defined hypercare exit when volumes and defects drop to steady state. The support team shadows during hypercare so they aren't starting cold. A clean handover is part of the project, not something that happens by accident after go-live.\"\n\nTip: Plan the support handover before go-live, not after.",
"B",
"M",
null,
{
"f": [
"What defines the hypercare exit?",
"Agreed criteria on ticket volume and open critical defects."
]
}
],
[
"Adoption Resistance",
"A key department is resisting the new system. How do you handle it?",
"**Why they ask:** people skills.\n\n**Answer:**\n\"I find the real reason — fear, extra work, unaddressed requirement, or just not being heard — and engage their leader and influencers directly. Sometimes it's a genuine gap I need to fix; sometimes it's change anxiety I address with involvement and training. Forcing adoption without understanding the resistance usually backfires at go-live.\"\n\nTip: Diagnose the real reason before pushing adoption.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Who's most useful in turning around a resistant team?",
"Their own respected leaders and power users."
]
}
],
[
"Contingency",
"How do you set and manage contingency on an ERP project?",
"**Why they ask:** financial control.\n\n**Answer:**\n\"I hold a management reserve sized to the project's risk and release it against identified risks, not to quietly absorb scope creep. I track budget consumption against progress — burning 60% of budget at 40% complete is a red flag I raise early. Contingency is for the unknowns we planned for, governed, not a slush fund.\"\n\nTip: Contingency covers risk, not scope creep.",
"D",
"S",
null,
{
"f": [
"What budget signal worries you most?",
"Spend outrunning progress — high burn, low completion."
]
}
],
[
"Phase Gates",
"How do you use phase-gate reviews?",
"**Why they ask:** quality control.\n\n**Answer:**\n\"At the end of each phase — design, build, test, deploy — I hold a gate with clear exit criteria and a formal go decision before the next phase starts. It stops a weak design being papered over in build. The sponsor and key stakeholders sign the gate, so there's shared accountability for moving forward.\"\n\nTip: Don't start the next phase until the current one's gate is passed.",
"B",
"M",
null,
{
"f": [
"What happens if a gate's criteria aren't met?",
"Fix the gaps or formally accept the risk before proceeding."
]
}
],
[
"Sponsor",
"How do you keep an executive sponsor genuinely engaged?",
"**Why they ask:** sponsorship is decisive.\n\n**Answer:**\n\"I give the sponsor specific asks, not just status — a decision to make, a blocker to clear, a message to send — and keep them informed enough to champion the project credibly. A disengaged sponsor is a top predictor of ERP failure, so I make their role concrete and easy, and flag early if their engagement is slipping.\"\n\nTip: Give the sponsor concrete asks, not just updates.",
"D",
"M",
null,
{
"f": [
"What's a sign of a disengaged sponsor?",
"Missed steering meetings and decisions that keep slipping."
]
}
],
[
"Benefits Realization",
"How do you make sure the business case benefits actually land?",
"**Why they ask:** outcome focus.\n\n**Answer:**\n\"I tie the design back to the benefits — if the case promised faster close or lower DSO, the process and metrics have to target that — and set a post-go-live measurement plan with owners. Benefits often need process change and adoption, not just the system, so I keep the business accountable for realizing them well after go-live.\"\n\nTip: Benefits need adoption and process change, not just the software.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why do promised ERP benefits often not materialize?",
"The system went live but the process and behavior didn't change."
]
}
],
[
"Red Recovery",
"You inherit a project rated red. What are your first moves?",
"**Why they ask:** turnaround skill.\n\n**Answer:**\n\"I get the real status fast — honest scope, schedule, budget and open issues, not the reported version — then stabilize: refocus on critical path, cut or defer non-essential scope, fix team and governance gaps, and reset realistic commitments with the sponsor. You can't recover a project on the fiction that got it into trouble.\"\n\nTip: Get the honest status first, then reset scope and commitments.",
"D",
"S",
null,
{
"f": [
"What's usually hidden on a red project?",
"The true schedule slip and the real open-defect count."
]
}
],
[
"Agile Hybrid",
"Do you run Oracle Cloud projects agile or waterfall?",
"**Why they ask:** delivery style.\n\n**Answer:**\n\"Usually a hybrid: iterative CRPs and sprint-like configuration cycles for design and build, with the waterfall discipline of defined test phases, cutover and a dated go-live. Pure agile struggles with a fixed go-live and conversions; pure waterfall misses the value of showing users working config early. I take the iteration from agile and the gates from waterfall.\"\n\nTip: Iterate the build, gate the testing and cutover.",
"D",
"M",
null,
{
"f": [
"Why not run a conversion-heavy ERP purely agile?",
"Cutover and conversions need a fixed, sequenced plan."
]
}
]
]);
