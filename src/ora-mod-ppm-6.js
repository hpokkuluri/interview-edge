// Part 6: repurposing the chart of accounts future segment to capture projects — GL, CVRs, cube, reports, SLA by module, cutover.
QB['ora-mod-ppm'] = (QB['ora-mod-ppm'] || []).concat([
['Future Segment', 'The business wants to repurpose the future segment to capture project. How do you respond?', `**Why they ask:** a real design decision; they want judgment, not a yes.

**Answer:**
"I'd say it's possible but it's a one-way door, so I start with the reporting need: a P&L by project, a trial balance by project, or a statutory or customer requirement. Then I compare options: Projects reporting plus SLA supporting references with balances gives project-level balances with no chart change; a segment gives project in every GL tool but brings value maintenance, CVRs, cube growth, report changes and SLA and defaulting changes in every subledger. If the segment still wins, I lay out the impacts and a controlled rollout."

Tip: Open with "not against it, but it's permanent" — it shows balance.`, 'D', 'S', null, {t:1, f:['What would make you agree a segment is the right answer?', 'A need for project in every GL tool — Smart View, FR, allocations, budgets, EPM — at a volume the cube can handle, or a statutory or contract need for balances by job.']}],
['Future Segment', 'What reporting need would justify using the future segment for projects instead of supporting references?', `**Why they ask:** tests whether you can tie design to requirements.

**Answer:**
"Supporting references give balances by project but only through SLA reports, not in the balances cube, Smart View, Financial Reporting, allocations, GL budgets or EPM mappings, and manual GL journals can't carry them. If finance needs project as a dimension across all GL tools, or controls budgets by project in GL, a segment does that. If they only need project P&L and project balances for reconciliation, supporting references and Projects reporting are enough."

Tip: List what supporting references can't do — that's the honest trade-off.`, 'D', 'S', null, {f:['Can supporting references feed EPM?', 'Not through the standard GL balance integration; EPM pulls segment balances, so project would need a custom extract.']}],
['Future Segment', 'Why is using the future segment considered a one-way decision?', `**Why they ask:** checks you understand long-term chart impact.

**Answer:**
"It's the only spare segment, kept for unknown needs like acquisitions or a new line of business. Once project values are posted, you can't really undo it: balances, combinations and history carry the values, and the chart structure can't be changed after use. So any future need would require a new chart or a re-implementation of the ledger."

Tip: Ask the business what else the future segment might be needed for.`, 'B', 'S', null, {f:['What if they need another dimension later?', 'Options are supporting references, DFFs or a new chart and ledger with conversion — all far harder than keeping the segment free.']}],
['Future Segment', 'What do you check first in the value set before repurposing the future segment?', `**Why they ask:** a technical blocker that's often missed.

**Answer:**
"Maximum length, format (numeric or character), whether it's validated or independent, whether it's shared with another segment, and any security on it. After the chart is used, those can't realistically change, so project numbers must fit as they are — if projects are 10 characters and the segment is 4, you need a mapping from project to a short code. I also check that the default value, often 0000, will mean 'no project'."

Tip: Value set length kills many of these proposals — check it first.`, 'D', 'S', null, {t:1, f:['What if project numbers don\'t fit the segment length?', 'Use a mapping set from project number to a shorter segment code, maintained when projects are created — which adds upkeep and a lookup to every report.']}],
['Future Segment', 'Does the future segment have any segment label, and why does it matter?', `**Why they ask:** labels change system behavior.

**Answer:**
"Segment labels like primary or second balancing, intercompany, cost center or management tell Fusion how to treat a segment. If the future segment carries one, using it for projects changes balancing, intercompany or security behavior. Usually it has none, but I confirm it, and I'd advise against making project a balancing segment unless they need self-balancing books by job, because GL would then create due-to and due-from lines between projects."

Tip: Mention second balancing segment as a deliberate option, not an accident.`, 'D', 'S', null, {f:['When would project as a second balancing segment make sense?', 'Joint ventures or contracts that need a balanced trial balance per job; otherwise it adds balancing lines and complexity.']}],
['Future Segment', 'How would segment values be created and closed as projects come and go?', `**Why they ask:** the hidden operational cost.

**Answer:**
"A value must exist before the first transaction, or accounting fails. Options: manual entry by GL admins, a regular load with Import Segment Values and Hierarchies, an OIC integration triggered by project creation, or EDM governing values for Fusion and EPM. Values are end-dated or disabled at project close so nothing new posts. I assign an owner, an SLA for creation, and a monthly reconciliation of projects to segment values."

Tip: Tie creation to the project lifecycle, not to someone remembering.`, 'D', 'S', null, {t:1, f:['What happens if a project is used before its value exists?', 'SLA accounting or GL entry fails with an invalid value, or defaults to 0000 if designed that way — either way, cost lands in the wrong place until fixed.']}],
['Future Segment', 'How many values per year is too many for a segment?', `**Why they ask:** volume drives every downstream impact.

**Answer:**
"There's no fixed limit, but every value multiplies code combinations, cube members and hierarchy maintenance. A few dozen long-running projects a year is manageable; hundreds of short jobs a year means constant upkeep, a growing balances cube and cluttered reports. I'd estimate yearly volume, project life and how long values stay active, then test cube and report performance with that volume."

Tip: Ask for the number of projects opened per year before discussing design.`, 'B', 'S', null, {f:['Would you ever reuse segment values for new projects?', 'No; reusing values mixes history from different projects and breaks year-over-year reporting.']}],
['CVRs', 'Which cross-validation rules would you add for a project segment?', `**Why they ask:** CVRs keep the new segment clean.

**Answer:**
"Project values should only combine with project-related accounts: project expense or COGS, WIP or CIP, revenue, unbilled, billings in excess and retention. Cash, AP and AR liabilities, equity, tax and most balance sheet accounts must use the default 0000. I'd also block project values with non-project cost centers if that's a rule. I review existing CVRs and segment value security rules that reference the future segment, and test that SLA-generated combinations pass, because a CVR failure stops accounting."

Tip: Say "project values on project accounts only."`, 'D', 'S', null, {t:1, f:['Why must cash and liabilities stay at 0000?', 'They aren\'t managed by project; project values there break reconciliations and spread one bank or supplier balance across many combinations.']}],
['CVRs', 'How do you control code combination growth after adding a project segment?', `**Why they ask:** combinations can explode with dynamic insertion.

**Answer:**
"Dynamic insertion creates a new combination for every new project-account-cost center mix. I limit it with CVRs, so projects only pair with a small set of accounts, monitor combination counts monthly, and disable combinations for closed projects. I'd also check whether existing combinations for 0000 stay valid, since they're the default for everything non-project."

Tip: Mention disabling combinations for closed projects.`, 'B', 'S', null, {f:['What problems do too many combinations cause?', 'Slower lookups and reports, larger cube, harder security and more risk of posting to wrong combinations.']}],
['Balances Cube', 'What is the impact of a project segment on the GL balances cube?', `**Why they ask:** cube impact is often underestimated.

**Answer:**
"Each segment is a dimension in the Essbase balances cube. Today the future segment has one member; with projects it gets one per value, plus hierarchy members. More members mean more data blocks, slower retrieves, longer cube refresh after hierarchy changes and larger Smart View queries. I'd test with a realistic number of values before go-live and plan when trees are published to the cube."

Tip: Ask for a performance test with expected volumes.`, 'D', 'S', null, {t:1, f:['When do new values appear in the cube?', 'New values appear as journals post; hierarchies need tree versions published to the cube for roll-ups to show correctly.']}],
['Reports', 'Which existing reports might break when the future segment starts carrying projects?', `**Why they ask:** the biggest silent risk.

**Answer:**
"Any Financial Reporting report, Smart View sheet, OTBI or BIP report that points at a specific future segment member, like 0000, will exclude project amounts and still look fine. Reports must use the top or 'All' member instead. I'd inventory every report and template, search for the default value, fix them before go-live, and compare totals before and after in test."

Tip: Say "silently wrong totals" — it gets attention.`, 'D', 'S', null, {t:1, f:['How do you find reports that reference 0000?', 'Search report definitions and saved Smart View grids, ask report owners, and compare trial balance totals by account before and after test postings.']}],
['Reports', 'Do you need a hierarchy for the project segment?', `**Why they ask:** roll-ups drive reporting.

**Answer:**
"Yes, to report by project type, region or portfolio and to give a clean total. I'd build a tree such as project, project type, All, with tree versions published to the cube. Someone must own adding each new value to the right parent, or new projects fall outside the roll-ups."

Tip: Mention tree publishing as a close-calendar step.`, 'B', 'S', null, {f:['What happens to values not placed in the hierarchy?', 'They post fine but are missing from hierarchy-based reports and roll-ups until added and republished.']}],
['History', 'How do you handle history when a project segment goes live?', `**Why they ask:** comparative reporting depends on it.

**Answer:**
"Past balances stay at 0000, so reports by project start from the go-live period. Options: accept a cut-over date and use Projects reporting for history; or reclassify open project balances, like WIP, CIP and unbilled, with a one-time journal from 0000 to each project value, reconciled to Projects. I'd go live at the start of a period, ideally a quarter or fiscal year."

Tip: Recommend reclassifying open balance sheet items only.`, 'D', 'S', null, {f:['Why not restate all prior P&L by project?', 'It\'s heavy, needs back-posting to closed periods, and Projects already holds that history for analysis.']}],
['Downstream', 'Which downstream objects must change besides reports?', `**Why they ask:** shows breadth.

**Answer:**
"Allocation rules and their point of view; revaluation account ranges; control budgets and budgetary control by segment; data access sets and segment value security; ADFdi journal templates; FBDI journal imports and integrations from payroll and external systems; BICC extracts and the data warehouse; and EPM or FCCS dimension mappings and metadata loads."

Tip: Group them: GL processes, security, integrations, analytics, EPM.`, 'D', 'S', null, {f:['What happens to inbound journals that don\'t send a value for the segment?', 'They fail validation or default to 0000, depending on the integration; each must be updated to map or default the value.']}],
['Downstream', 'How does a project segment affect EPM and FCCS?', `**Why they ask:** EPM depends on the chart.

**Answer:**
"Data Integration maps segments to EPM dimensions. If EPM doesn't need project, map the segment to a single member so loads keep working; if it does, add a project dimension or attribute, metadata loads and mappings for every new value. Either way, every new value must be handled before the next load, or loads kick out."

Tip: Ask EPM owners whether they need project before deciding.`, 'B', 'S', null, {f:['What is the risk of not updating EPM mappings?', 'Kickouts or loads into wrong members, so EPM actuals no longer match the Fusion trial balance.']}],
['Controls', 'How do you control manual GL journals once project is a segment?', `**Why they ask:** manual journals become the weak point.

**Answer:**
"Users must choose a project value on project-related lines, so CVRs restrict which accounts accept projects, values for closed projects are disabled, and segment value security can limit who uses them. I'd add a monthly review of manual journals with project values and reconcile project balances in GL to Projects, so differences from manual entries show up quickly."

Tip: Mention reconciling GL by project to Projects.`, 'B', 'S', null, {f:['Should manual GL journals ever carry project values?', 'Only for agreed adjustments; most project corrections should be done in Projects so both stay in sync.']}],
['SLA by Module', 'Where are accounts built in Fusion, and why does it matter for a project segment?', `**Why they ask:** separates document-time defaulting from accounting-time rules.

**Answer:**
"At document time, Procurement uses the Transaction Account Builder to build charge, accrual and variance accounts on requisitions and POs; Receivables uses AutoAccounting; Payables takes accounts from the PO, distribution sets or users. At accounting time, SLA rules build or override segments. If only SLA fills project, documents show 0000 while journals show the project, which confuses users and reconciliations. So decide where project is filled — ideally both, consistent."

Tip: Name TAB explicitly — it shows depth.`, 'D', 'S', null, {t:1, f:['What is the Transaction Account Builder?', 'Fusion Procurement\'s rule engine for deriving charge, accrual and variance accounts on requisitions and POs from document attributes.']}],
['SLA by Module', 'What SLA changes are needed in Payables for a project segment?', `**Why they ask:** AP is the highest-volume source.

**Answer:**
"Item expense, non-recoverable tax, freight and miscellaneous lines on project distributions should derive the project value from the distribution's project source; price variance depends on whether finance wants it on the job. Liability, payment, cash, discount and gain or loss lines stay 0000. Cancellations and credit memos must use the same rules so reversals match."

Tip: Say liability stays 0000 — it shows you know the CVR design.`, 'D', 'S', null, {f:['What about non-PO invoices with project details?', 'Same SLA rule from the distribution project source; if users enter accounts manually, the project segment should also be defaulted or validated.']}],
['SLA by Module', 'What changes in Procurement and Receipt Accounting?', `**Why they ask:** receipt accrual is often missed.

**Answer:**
"In Procurement, Transaction Account Builder rules fill the project segment on the PO charge account when the PO has a project, so receipts and AP inherit it. In Receipt Accounting, the receiving charge or expense line for expense destinations derives project; the accrual liability stays 0000. If encumbrance accounting is on, purchasing encumbrance lines need the same logic."

Tip: Mention encumbrance if budgetary control is in use.`, 'D', 'S', null, {f:['Why fill it in TAB if SLA can override?', 'So the PO and invoice show the same account as the journal, avoiding confusion and mismatched accrual reconciliations.']}],
['SLA by Module', 'What changes in Cost Management for a project segment?', `**Why they ask:** inventory and manufacturing touch projects too.

**Answer:**
"Issues to projects, project work orders and project inventory consumption should derive project on the expense or WIP side; inventory valuation stays 0000, and COGS too unless finance wants margin by project in GL. I'd confirm project is available as a source on those cost events and test each event class, including returns and cost adjustments."

Tip: Ask whether COGS by project is really needed in GL.`, 'D', 'S', null, {f:['What if the cost event has no project source?', 'Derive it from a related attribute or leave it at 0000 and rely on Projects for that detail; don\'t force a custom workaround.']}],
['SLA by Module', 'What changes in Project Costing, Project Billing and Receivables?', `**Why they ask:** the core project flows.

**Answer:**
"Projects already provides the project number as a source, so labor, burden, miscellaneous cost, revenue, unbilled and billings-in-excess lines derive project directly; labor clearing and overhead absorption stay 0000. For Receivables, project invoices come from Project Billing; I confirm whether AR exposes the project on those lines before deciding whether receivable or revenue lines get the value. Receipts and cash stay 0000."

Tip: Note AR as the open question to confirm.`, 'D', 'S', null, {f:['Should AR receivables carry project?', 'Usually not; collections are by customer. Project-level receivable detail is available from Project Billing.']}],
['SLA by Module', 'How do you build the SLA rule for the project segment?', `**Why they ask:** hands-on SLA skill.

**Answer:**
"Copy the seeded method or update the existing custom one. Create a segment rule for the future segment: if project is present, use the project number source, or a mapping set when values differ; otherwise use the constant 0000. Attach it to the journal line rules that need it in each event class's journal entry rule set, leaving liability and cash lines alone. Activate the rule sets and method, then test with Create Accounting in draft."

Tip: Mention the 'else 0000' condition — it prevents blanks.`, 'D', 'S', null, {t:1, f:['Segment rule or full account rule — which do you use?', 'A segment rule, so only the project segment changes and the rest of the account still comes from existing rules.']}],
['SLA by Module', 'What should happen when the project value doesn\'t exist or a CVR rejects it?', `**Why they ask:** error handling design.

**Answer:**
"Two choices. Fail accounting, which is strict but can delay close; or default to 0000, which keeps close moving but puts cost in the wrong place silently. I'd usually default with an exception report reviewed daily during close, and fix and re-account. Whatever we choose, it's agreed with the Controller and tested."

Tip: Present it as a choice with trade-offs.`, 'D', 'S', null, {f:['How do you find transactions that defaulted?', 'A report of project-related lines with 0000 where the source transaction had a project.']}],
['Cutover', 'How do reversals and transactions created before the change behave?', `**Why they ask:** the classic cutover trap.

**Answer:**
"Cancellations, returns, cost adjustments and project transfers create new events accounted with the current rules. A transaction accounted before the change at 0000 and reversed after would reverse to the project value, leaving both lines unmatched. I'd cover every reversal event class, account everything under old rules before switching, and either accept and reclass these differences or handle them with a cutover journal."

Tip: Name it a cutover trap — interviewers like that.`, 'D', 'S', null, {t:1, f:['How do you test this before go-live?', 'Create transactions under old rules, switch rules in test, then cancel or return them and compare the accounting.']}],
['Cutover', 'What is your go-live plan for a project segment?', `**Why they ask:** controlled rollout.

**Answer:**
"Start at a period beginning, ideally quarter or year start. Before: create values and hierarchies, update CVRs, TAB and SLA rules, reports, integrations and EPM mappings, and regression test. At cutover: account and close the prior period under old rules, activate new rules, reclassify open project balances if agreed. After: daily exception and unaccounted transaction reports in the first close, and reconciliation of GL by project to Projects."

Tip: Mention a rollback plan — reactivating the previous method.`, 'D', 'S', null, {f:['What is your rollback plan?', 'Keep the previous accounting method version and TAB rules ready to reactivate if accounting fails broadly, and correct entries already created.']}],
['Testing', 'What test scenarios would you cover?', `**Why they ask:** shows rigor.

**Answer:**
"Every event class with and without a project: PO, receipt, return, correction, invoice, credit memo, cancel, payment; inventory issue and return; labor, burden, misc cost, transfer; revenue and project invoice to AR; capital project to FA. Plus manual journals, allocations, revaluation, inbound integrations, reports and cube totals, EPM loads and CVR failures."

Tip: Include negative tests — CVR failures and missing values.`, 'B', 'S', null, {f:['Who signs off testing?', 'Module owners, the Controller and FP&A for reporting, and internal audit for control changes.']}],
['Governance', 'Who should sign off a change like this, and what documentation is needed?', `**Why they ask:** SOX and ownership.

**Answer:**
"Controller and FP&A for the reporting need and design; module owners for AP, Procurement, Costing, Projects and AR; the EPM owner; and internal audit for controls. Documentation: decision record with alternatives, design document for value sets, CVRs, hierarchy, TAB and SLA rules, test evidence, and change management tickets for SOX."

Tip: A decision record with alternatives protects you later.`, 'B', 'S', null, {f:['Why record the alternatives you rejected?', 'So auditors and future teams understand why the last free segment was used and what was considered.']}],
['Reconciliation', 'After go-live, how do you prove the project segment is correct?', `**Why they ask:** ongoing control.

**Answer:**
"Each period, compare GL balances by project value to Projects cost, revenue and balances, and to supporting reference balances if kept. Review lines at 0000 on project accounts, manual journals with project values, and values for closed projects with new activity. Differences are investigated before close."

Tip: Keeping supporting references as a cross-check is a strong answer.`, 'B', 'S', null, {f:['What usually causes differences?', 'Manual journals, defaults to 0000, missing values, or transactions reversed across the cutover.']}]
]);
