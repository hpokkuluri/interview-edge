// ora-support — top up to 50+ (Oracle ERP Production Support Analyst)
QB["ora-support"] = (QB["ora-support"] || []).concat([
[
"Incident vs Problem",
"What is the difference between incident and problem management in support?",
"**Why they ask:** process maturity.\n\n**Answer:**\n\"An incident is a single disruption you restore service for quickly, even with a workaround. A problem is the underlying cause of one or more incidents, which you investigate and fix permanently. Example: ten tickets about a failing payment process are ten incidents; the root cause being an expired bank certificate is one problem. Fixing the problem stops the incidents.\"\n\nTip: Restore first, fix the cause after.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Where do you record a confirmed root cause?",
"In a known-error record or knowledge article linked to the related tickets."
]
}
],
[
"Major Incident",
"How do you run a major incident like a payment run failing on pay day?",
"**Why they ask:** calm under pressure.\n\n**Answer:**\n\"Declare it, open a bridge call, assign one incident lead and one person taking notes, confirm business impact, and work restore options in parallel while Oracle Support gets a Sev 1. I send short updates every 30 minutes to stakeholders and keep going until service is restored, then schedule the root-cause review.\"\n\nTip: One lead, regular updates.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Who should NOT be on the bridge?",
"Spectators — keep it to people who can act or decide."
]
}
],
[
"ESS Jobs",
"A scheduled process is stuck in a Blocked or Wait status. What do you check?",
"**Why they ask:** day-to-day reality.\n\n**Answer:**\n\"I open Scheduled Processes, look at the status detail, and check whether it is waiting on an incompatibility with another running job, a hold, or the process scheduler itself being backed up. Many Fusion jobs are self-incompatible, so a long-running instance blocks the next one. I confirm nothing is genuinely running, then cancel or resubmit as appropriate.\"\n\nTip: Check job incompatibilities first.",
"D",
"M",
null,
{
"f": [
"What if the whole scheduler looks stalled?",
"Check for a stuck long-running job hogging threads and raise an SR if needed."
]
}
],
[
"Integration Monitoring",
"How do you monitor and recover an OIC integration that moves invoices into Fusion?",
"**Why they ask:** integrations fail often.\n\n**Answer:**\n\"I watch the OIC monitoring dashboard for failed instances, read the fault message, and decide whether it is data, a connection, or a downstream Fusion error. For a transient connection failure I resubmit the failed instances; for bad data I fix the source or reject the record and tell the business. I also check the Fusion import process status to confirm records actually landed.\"\n\nTip: Confirm data landed, not just that the flow ran.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Why confirm on both sides?",
"A flow can report success while the Fusion import rejects rows."
]
}
],
[
"FBDI Errors",
"A finance user's FBDI journal import fails. How do you help?",
"**Why they ask:** common support request.\n\n**Answer:**\n\"I look at the Import Journals process, open the output and error report, and read the specific rows that failed. Usually it is a wrong ledger or period, an invalid code combination, or an unbalanced batch. I show the user the exact line and value, point to the fix in the template, and have them reload. I avoid touching data directly.\"\n\nTip: Read the row-level error, don't guess.",
"D",
"M",
null,
{
"f": [
"What causes most code-combination errors?",
"A disabled or cross-validation-blocked segment combination."
]
}
],
[
"Period Close",
"Finance says they cannot open the next GL period. What do you investigate?",
"**Why they ask:** close blockers.\n\n**Answer:**\n\"I check whether the prior period is still open in a subledger, because GL periods depend on subledger period status. Often Payables or Receivables has unaccounted or un-swept transactions. I run the Period Close Exceptions report, clear the blockers with the owners, then the period opens normally.\"\n\nTip: Subledger status drives GL period status.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What is the difference between Close and Open Next Period?",
"Closing stops new entries; opening the next lets users post forward."
]
}
],
[
"Payments",
"A payment process request completes but no payment file is produced. What do you check?",
"**Why they ask:** payments are high stakes.\n\n**Answer:**\n\"I review the Payment Process Request status and the document selection — often nothing was selected because of a pay-through date, payment method, or validation holds on the invoices. I check for format or template errors in the file step. If selection is right but the file step failed, it is usually a BI Publisher payment format issue, which I raise with the right team.\"\n\nTip: Selection criteria first, file format second.",
"D",
"M",
null,
{
"f": [
"Where do you see why an invoice wasn't selected?",
"In the PPR document selection results and the invoice's validation status."
]
}
],
[
"Approvals",
"Approval notifications are not reaching approvers. How do you troubleshoot?",
"**Why they ask:** workflow is fragile.\n\n**Answer:**\n\"I check BPM Worklist to see whether the task was actually created and who it is assigned to, then whether the approver's email and notification preferences are set, and whether the email channel is enabled. If the task exists but no email went out, it is usually a notification configuration or mail issue; if no task was created, it is an approval rule problem.\"\n\nTip: Task created vs notification sent are two different failures.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Where do you reassign a stuck approval?",
"From BPM Worklist as an administrator, with a note explaining why."
]
}
],
[
"Environment Refresh",
"What is a P2T refresh and why does it matter to support?",
"**Why they ask:** environment management.\n\n**Answer:**\n\"Production to Test copies production data into a test pod so testing is realistic. After a refresh, config done only in test is overwritten and integration endpoints and credentials point at production, so support has to re-point them and re-apply any test-only changes. We plan refreshes carefully to protect in-flight test cycles.\"\n\nTip: After P2T, fix endpoints before anyone tests.",
"D",
"M",
null,
{
"f": [
"What is the opposite direction used for?",
"T2P is rare and only for approved config promotion, with strong controls."
]
}
],
[
"Change Control",
"How do you handle an emergency change during an outage while staying SOX-compliant?",
"**Why they ask:** controls under pressure.\n\n**Answer:**\n\"I follow the emergency change process: get verbal or expedited approval from the change authority, make the fix, and document it fully within the agreed window — what changed, who approved, and the test evidence. The control is not skipping approval, it is capturing it fast and completing the record afterward.\"\n\nTip: Emergency change still needs an auditable record.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What evidence do SOX auditors expect for a change?",
"Request, approval, test results and who moved it to production."
]
}
],
[
"Metrics",
"Which support metrics do you report and why?",
"**Why they ask:** service management.\n\n**Answer:**\n\"MTTR for how fast we restore, first-contact resolution for efficiency, SLA attainment by priority, backlog and aging, reopened-ticket rate for quality, and ticket volume by category to find problem candidates. I watch trends, not single months — a rising reopen rate usually means we are closing tickets without really fixing them.\"\n\nTip: Trends over single numbers.",
"B",
"M",
null,
{
"f": [
"Which metric best shows hidden problems?",
"Repeat tickets by category — a cluster signals one root cause."
]
}
],
[
"On-Call",
"How do you handle an on-call rotation for a global ERP?",
"**Why they ask:** coverage reality.\n\n**Answer:**\n\"We set a clear rotation with a primary and a backup, a documented escalation path, and runbooks for the common overnight failures like payroll interfaces and bank files. A clean shift handover with open-issue notes matters most — the next person should not start cold.\"\n\nTip: Runbooks make on-call survivable.",
"B",
"M",
null,
{
"f": [
"What belongs in a shift handover?",
"Open incidents, anything watched overnight, and pending Oracle SRs."
]
}
],
[
"Data Privacy",
"A log or screenshot on a ticket contains bank account numbers. What do you do?",
"**Why they ask:** data protection.\n\n**Answer:**\n\"I treat it as sensitive: remove or mask the data from the ticket, store any needed evidence in a restricted location, and remind the requester not to paste sensitive values into tickets. Support tooling is widely visible, so personal and bank data should never sit in a ticket body.\"\n\nTip: Mask sensitive data in tickets.",
"B",
"M",
null,
{
"f": [
"Why is this especially important in logs?",
"Logs are copied into SRs and shared with the vendor."
]
}
],
[
"Diagnostic Logs",
"How do you use diagnostic logs to investigate a Fusion error?",
"**Why they ask:** technical depth.\n\n**Answer:**\n\"I reproduce the issue with diagnostic logging raised for that user or process, then pull the log through the Diagnostic Dashboard or the relevant ESS output. I look for the first real error, not the last cascading one, and attach the trimmed log to the SR. Clear logs cut Oracle's turnaround a lot.\"\n\nTip: Find the first error, not the last.",
"D",
"S",
null,
{
"f": [
"Why trim the log before attaching?",
"To highlight the failure window and protect sensitive data."
]
}
],
[
"Release Testing",
"Oracle's quarterly update changes a feature you rely on. How do you respond?",
"**Why they ask:** continuous change.\n\n**Answer:**\n\"I read the readiness and release notes, identify what changed and any new mandatory features, test the affected flows in the test pod before the production update, and tell users what will look or behave differently. For a breaking change I log an SR early and prepare a workaround for go-live week.\"\n\nTip: Watch for mandatory and controlled-availability features.",
"D",
"M",
null,
{
"t": 1,
"f": [
"How much lead time do you get on updates?",
"Test environments update roughly two weeks before production."
]
}
],
[
"Knowledge Transfer",
"How do you keep support running when a senior analyst leaves?",
"**Why they ask:** key-person risk.\n\n**Answer:**\n\"I make knowledge live, not personal: runbooks for every critical job and integration, documented configurations, and shadowing so more than one person can handle each area. A single point of failure in support is a risk I actively map and reduce.\"\n\nTip: No single point of failure.",
"B",
"M",
null,
{
"f": [
"How do you find key-person risks?",
"Map who is the only one who can handle each critical area."
]
}
],
[
"Prioritization",
"Two Sev 2 tickets arrive at once with limited staff. How do you decide?",
"**Why they ask:** judgment.\n\n**Answer:**\n\"I compare real business impact: number of users blocked, money or close at risk, and whether a workaround exists. A report that is slow but usable waits behind an interface that is holding up supplier payments. I tell the lower-priority user honestly when I will get to them.\"\n\nTip: Impact plus workaround decides order.",
"B",
"M",
null,
{
"f": [
"What if both are equally critical?",
"Split the team or pull in backup and escalate for help."
]
}
],
[
"Enhancement Sizing",
"How do you decide if a request is a break-fix or an enhancement?",
"**Why they ask:** scope discipline.\n\n**Answer:**\n\"Break-fix restores intended behavior that is broken; an enhancement adds new capability or changes agreed design. I classify honestly, because enhancements need prioritization, impact analysis and often a separate budget. Calling new work a bug to skip governance causes trouble later.\"\n\nTip: New behavior is an enhancement, not a fix.",
"B",
"M",
null,
{
"f": [
"Where do enhancements go?",
"Into a backlog that the business prioritizes."
]
}
],
[
"Sandboxes",
"How do you safely make a configuration change in production support?",
"**Why they ask:** safe change.\n\n**Answer:**\n\"I build and test the change in a test pod first. In Fusion, config like page or flexfield changes use a sandbox so I can validate before publishing, and I publish only after testing and approval. I never make untested changes straight into production.\"\n\nTip: Test pod and sandbox before publish.",
"D",
"M",
null,
{
"f": [
"What is the risk of publishing a sandbox too early?",
"It exposes half-done changes to all users."
]
}
],
[
"Tax",
"Invoices are calculating the wrong tax after a rate change. How do you investigate?",
"**Why they ask:** functional depth.\n\n**Answer:**\n\"I check the tax setup in the tax engine — the rate effective dates, the tax rules, and whether the new rate was created with the right start date rather than editing the old one. Often the issue is a rate dated wrong or a rule still pointing at the old rate. I test on a sample invoice before confirming.\"\n\nTip: Effective dates cause most tax surprises.",
"D",
"S",
null,
{
"f": [
"Why create a new rate instead of editing the old one?",
"To keep history correct for prior-dated transactions."
]
}
],
[
"Bank Statements",
"The automatic bank statement import failed overnight. What do you do?",
"**Why they ask:** cash operations.\n\n**Answer:**\n\"I check whether the file arrived, the format matches the parsing rules, and the Load and Process process errored on a specific statement or line. Common causes are a changed file format from the bank or a duplicate statement. I reprocess once fixed and confirm reconciliation can proceed, because cash positioning depends on it.\"\n\nTip: Confirm the file arrived before blaming the parser.",
"D",
"M",
null,
{
"f": [
"What if the bank changed its format?",
"Update the parsing rules in test, validate, then apply."
]
}
],
[
"Reprocessing",
"How do you safely reprocess a failed interface without creating duplicates?",
"**Why they ask:** data integrity.\n\n**Answer:**\n\"I first find out how far the original run got — what was already created in Fusion — then reprocess only the failed records, using the interface's reject or error handling rather than resending everything. Duplicate payments or invoices from careless reprocessing are far worse than the original delay.\"\n\nTip: Know what already posted before resending.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What protects against duplicate suppliers or invoices?",
"Fusion's duplicate checks plus a reconciliation after load."
]
}
],
[
"User Provisioning",
"A new hire cannot log in on day one. How do you resolve it?",
"**Why they ask:** access basics.\n\n**Answer:**\n\"I check whether the user account was created and active, whether roles were provisioned, and whether SSO maps their identity correctly. Often HR data synced late or a role request is still pending approval. I follow the approved access process rather than granting ad-hoc roles to unblock them.\"\n\nTip: Follow the access process even when rushing.",
"B",
"E",
null,
{
"f": [
"Why not just copy another user's roles?",
"It can over-grant access and break segregation of duties."
]
}
],
[
"Reconciliation Support",
"Subledger balances don't tie to GL. How do you support the investigation?",
"**Why they ask:** accounting depth.\n\n**Answer:**\n\"I run the subledger-to-GL reconciliation reports to find where they diverge, usually unposted journals, transactions stuck in the interface, or manual GL entries that bypassed the subledger. I give finance the specific transactions, because support's job is to locate the gap and the accountants explain it.\"\n\nTip: Locate the gap; let accounting interpret it.",
"D",
"S",
null,
{
"f": [
"What is a common cause of the GL being higher?",
"Manual journals posted directly in GL with no subledger source."
]
}
],
[
"Hypercare",
"You join a project in hypercare. How is support different right after go-live?",
"**Why they ask:** transition reality.\n\n**Answer:**\n\"Volumes are high, many tickets are really training or new-process confusion rather than defects, and the config is still fresh so fixes are frequent. I triage hard, separate how-to questions from true defects, and feed recurring confusion back into quick training. It settles as users learn the system.\"\n\nTip: Separate how-to from defect early.",
"B",
"M",
null,
{
"f": [
"When does a system move from hypercare to steady state?",
"When volumes drop and critical defects are cleared, per agreed exit criteria."
]
}
],
[
"BIP Bursting",
"A scheduled BI Publisher report that bursts emails to managers stopped delivering. What do you check?",
"**Why they ask:** reporting operations.\n\n**Answer:**\n\"I check the ESS job that runs the report for errors, the bursting definition and its email delivery settings, and whether the recipient data query is returning addresses. Often a changed email attribute or an empty burst key means no documents are generated. I rerun after confirming the delivery setup.\"\n\nTip: Empty burst key means no output.",
"D",
"S",
null,
{
"f": [
"Where do you see delivery-level failures?",
"In the scheduled process output and delivery history."
]
}
],
[
"Continuous Improvement",
"How do you turn a noisy support queue into a stable one over a year?",
"**Why they ask:** strategic view.\n\n**Answer:**\n\"I track categories, attack the top problem drivers one at a time with permanent fixes or training, automate monitoring so we catch failures before users do, and keep the knowledge base current. The goal is fewer tickets and faster resolution, measured — not just working harder on the same noise.\"\n\nTip: Attack the top driver, measure the drop.",
"B",
"S",
null,
{
"t": 1,
"f": [
"What proves improvement to leadership?",
"A falling ticket trend in the targeted categories with stable SLAs."
]
}
],
[
"Working with Oracle",
"An SR has stalled with Oracle for a week. How do you move it?",
"**Why they ask:** vendor management.\n\n**Answer:**\n\"I make sure the SR has everything they need — clear repro, logs, and the right severity for real impact. If it is genuinely urgent I request a severity increase and ask for a duty manager callback or escalation. I also check whether a known bug and patch already exist, which often resolves it faster than waiting.\"\n\nTip: Escalate on impact, and search for existing bugs.",
"B",
"M",
null,
{
"f": [
"What slows SRs down most?",
"Incomplete information forcing repeated back-and-forth."
]
}
]
]);
