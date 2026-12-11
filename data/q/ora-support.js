// ora-support — generated from src/ora-support-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Oracle ERP Production Support Analyst
QB["ora-support"] = (QB["ora-support"] || []).concat([
[
"Role Overview",
"What does Oracle ERP production support involve?",
"**Why they ask:** context.\n\n**Answer:**\n\"Resolving user tickets, monitoring scheduled processes and integrations, supporting month-end close, managing quarterly updates and regression testing, handling small enhancements, and working with Oracle Support on bugs.\"\n\nTip: Close support and updates.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is your ticket volume?",
"Give numbers and the types of issues you handle."
]
}
],
[
"SR",
"How do you work with Oracle Support?",
"**Why they ask:** vendor support.\n\n**Answer:**\n\"Raise service requests with clear problem statements, steps to reproduce, screenshots, logs and business impact, and set severity correctly. Follow up regularly, and escalate through the duty manager if needed.\"\n\nTip: Clear repro steps.",
"B",
"M",
null,
{
"f": [
"When is Severity 1 appropriate?",
"When production is down or a critical business process is stopped with no workaround."
]
}
],
[
"SLAs",
"How do you manage support SLAs?",
"**Why they ask:** service management.\n\n**Answer:**\n\"Classify tickets by priority with response and resolution targets, track them in the ticketing tool, communicate status, and report SLA performance monthly.\"\n\nTip: Priority-based SLAs.",
"B",
"M",
null,
{
"f": [
"What do you do when an SLA will be missed?",
"Tell the user early and explain the plan."
]
}
],
[
"Root Cause",
"How do you reduce repeat tickets?",
"**Why they ask:** problem management.\n\n**Answer:**\n\"Analyze ticket trends, find root causes like training gaps, setup issues or bugs, fix them, update documentation and train users. Problem management turns many tickets into one fix.\"\n\nTip: Trends over individual tickets.",
"B",
"M",
null,
{
"f": [
"Give an example of a root-cause fix.",
"Fixing an approval rule that caused many stuck invoices."
]
}
],
[
"Close Support",
"What do you do during month-end close?",
"**Why they ask:** close support.\n\n**Answer:**\n\"Monitor jobs like create accounting and imports, react quickly to errors, prioritize close-critical tickets, and keep finance informed. A close calendar with system tasks helps.\"\n\nTip: Close-critical first.",
"B",
"M",
null,
{
"f": [
"What causes the most close-day tickets?",
"Accounting errors, interface failures and period status issues."
]
}
],
[
"Quarterly Updates",
"How do you prepare for quarterly updates?",
"**Why they ask:** change.\n\n**Answer:**\n\"Review release notes, decide features to enable, run regression testing in the test environment two weeks earlier, communicate changes to users, and monitor after the update.\"\n\nTip: Regression testing.",
"B",
"M",
null,
{
"f": [
"What do you include in regression?",
"Key business flows, integrations, reports and approvals."
]
}
],
[
"Knowledge",
"How do you document support knowledge?",
"**Why they ask:** sustainability.\n\n**Answer:**\n\"Knowledge articles for common issues with steps and screenshots, runbooks for jobs and integrations, and configuration documents. Linking articles to tickets helps the team respond faster.\"\n\nTip: Link articles to tickets.",
"B",
"E",
null,
{
"f": [
"Who maintains the knowledge base?",
"The support team, reviewed regularly."
]
}
],
[
"Scenario",
"A user says they can't see a business unit's invoices. What do you check?",
"**Why they ask:** access issue.\n\n**Answer:**\n\"Check their roles and data access for that business unit, whether the role was provisioned correctly, and recent security changes. Fix through the approved access process.\"\n\nTip: Data access sets and roles.",
"B",
"E",
null,
{
"f": [
"How do you check a user's data access?",
"Review their role assignments and data access in security console or reports."
]
}
],
[
"Why Support",
"Why production support?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"I like solving real problems quickly and keeping the business running. Support also gives deep system knowledge and a good path to solution architecture.\"\n\nTip: Business impact.",
"B",
"E",
null,
{
"f": [
"How do you handle stress during outages?",
"Stay calm, communicate clearly and follow the incident process."
]
}
]
]);

// Production Support — part 2
QB["ora-support"] = (QB["ora-support"] || []).concat([
[
"Triage",
"How do you triage a new ticket?",
"**Why they ask:** daily work.\n\n**Answer:**\n\"Confirm the issue and impact, reproduce it if possible, check known issues and recent changes, classify priority, and assign. Clear notes speed up resolution.\"\n\nTip: Reproduce and check recent changes.",
"B",
"E",
null,
{
"t": 1,
"f": [
"What info do you ask the user for?",
"Steps, screenshots, transaction numbers and time it happened."
]
}
],
[
"Scheduled Processes",
"How do you monitor scheduled processes?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Review job statuses daily in the Scheduled Processes page or reports, investigate errors and warnings, check durations, and alert owners. Critical jobs like accounting and imports are watched during close.\"\n\nTip: Daily review.",
"B",
"E",
null,
{
"f": [
"What do you check when a job errors?",
"Its log and output files for the error message."
]
}
],
[
"Change Requests",
"How do you handle enhancement requests in support?",
"**Why they ask:** demand management.\n\n**Answer:**\n\"Log the request, understand the business need, estimate effort, get prioritization from the business owner, and follow change management for build, testing and deployment.\"\n\nTip: Business owner prioritizes.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What if many teams want enhancements at once?",
"Use governance to prioritize by business value."
]
}
],
[
"Communication",
"How do you communicate during a system outage?",
"**Why they ask:** incident communication.\n\n**Answer:**\n\"Notify users quickly with what's affected and the workaround, give regular updates, and confirm resolution. A short post-incident summary helps trust.\"\n\nTip: Regular updates.",
"B",
"E",
null,
{
"f": [
"What channel do you use?",
"Email, Teams or Slack, plus a status page if available."
]
}
],
[
"Data Fixes",
"How do you handle requests to fix data directly?",
"**Why they ask:** controls.\n\n**Answer:**\n\"In Fusion, direct database changes aren't possible, so fixes use the application, import tools or Oracle Support data fixes. All fixes need approval and documentation for audit.\"\n\nTip: Approved, documented fixes.",
"D",
"M",
null,
{
"f": [
"When do you need an Oracle data fix?",
"When data is corrupted by a bug and can't be fixed in the application."
]
}
],
[
"Training",
"How do you reduce tickets through training?",
"**Why they ask:** prevention.\n\n**Answer:**\n\"Identify common how-to questions, create short guides and videos, run refreshers before close or new features, and share tips in newsletters.\"\n\nTip: Short guides.",
"B",
"E",
null,
{
"f": [
"How do you measure training impact?",
"Fewer how-to tickets in that area."
]
}
],
[
"Career",
"How do you grow from support into a consultant or architect role?",
"**Why they ask:** career.\n\n**Answer:**\n\"Learn the end-to-end processes behind tickets, take on enhancements and projects, get certified, and document designs. Support experience gives strong troubleshooting skills.\"\n\nTip: Take on enhancements.",
"B",
"E",
null,
{
"f": [
"Which certification would you pursue?",
"An Oracle Cloud implementation certification in your module."
]
}
]
]);

// ora-support — deepen
QB["ora-support"] = (QB["ora-support"] || []).concat([
[
"Monitoring",
"What do you monitor daily in a Fusion environment?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Failed scheduled processes, integration errors, interface tables, approval backlogs and stuck workflows, and performance complaints.\"\n\nTip: Daily checklist.",
"B",
"E",
null,
{
"t": 1,
"f": [
"Where do you see stuck approvals?",
"In BPM worklist administration or approval reports."
]
}
],
[
"Workflow",
"How do you fix a stuck approval?",
"**Why they ask:** common ticket.\n\n**Answer:**\n\"Check the approval history and task status in BPM, find who it's assigned to and why it's stuck — inactive approver, missing supervisor or rule error — reassign or fix the rule, and resubmit if needed.\"\n\nTip: Check assignee first.",
"B",
"M",
null,
{
"f": [
"What if the approver left the company?",
"Reassign the task and fix the hierarchy or rule."
]
}
],
[
"Patching",
"How do you manage Oracle monthly patches and updates?",
"**Why they ask:** maintenance.\n\n**Answer:**\n\"Review what's included, test critical flows in test environments, coordinate downtime windows and inform users.\"\n\nTip: Test critical flows.",
"B",
"M",
null,
{
"f": [
"Can you skip quarterly updates?",
"No, quarterly updates are mandatory in Fusion Cloud."
]
}
],
[
"Performance",
"A user says a page is slow. What do you check?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Whether it's one user or many, browser and network, specific searches with broad criteria, and system status. Gather details and raise an SR if it's system-wide.\"\n\nTip: One user or many.",
"B",
"E",
null,
{
"f": [
"What helps Oracle diagnose performance?",
"Screenshots, timestamps and HAR files."
]
}
]
]);

// ora-support — deepen
QB["ora-support"] = (QB["ora-support"] || []).concat([
[
"Root Cause",
"Give an example of a recurring ticket you eliminated.",
"**Why they ask:** impact.\n\n**Answer:**\n\"AP users kept getting invoices stuck in approval because of an outdated approval group. I fixed the group, added a monthly check of approver status, and tickets dropped sharply.\"\n\nTip: Problem management.",
"B",
"M",
null,
{
"f": [
"How did you measure the result?",
"Ticket counts for that category before and after."
]
}
],
[
"Escalation",
"When do you escalate an issue to management?",
"**Why they ask:** judgment.\n\n**Answer:**\n\"When it affects close, payments, payroll or compliance, impacts many users, or needs decisions beyond support.\"\n\nTip: Business impact.",
"B",
"E",
null,
{
"f": [
"How do you escalate?",
"With a short summary of impact, cause and options."
]
}
],
[
"Quarterly Testing",
"How do you build a regression test pack?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Pick critical business flows, integrations and reports, write repeatable scripts, run them each quarter and automate where possible.\"\n\nTip: Critical flows.",
"B",
"M",
null,
{
"f": [
"Which tools automate Oracle testing?",
"Tools like Opkey, Tricentis or Selenium-based frameworks."
]
}
],
[
"Users",
"How do you build good relationships with finance users?",
"**Why they ask:** service.\n\n**Answer:**\n\"Respond quickly, explain clearly, learn their processes and be visible during close.\"\n\nTip: Visible during close.",
"B",
"E",
null,
{
"f": [
"How do you handle a user who escalates everything?",
"Understand their concerns and agree priorities together."
]
}
]
]);
