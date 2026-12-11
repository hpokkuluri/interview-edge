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
