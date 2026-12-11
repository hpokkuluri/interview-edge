// ora-security — deepen
QB["ora-security"] = (QB["ora-security"] || []).concat([
[
"Scenario",
"An auditor finds a user who can both create suppliers and approve payments. What do you do?",
"**Why they ask:** SOD remediation.\n\n**Answer:**\n\"Confirm the conflict and whether it was used, remove one of the duties or move it to another person, review transactions for misuse, and document the fix and any mitigating review.\"\n\nTip: Check whether it was used.",
"D",
"M",
null,
{
"f": [
"How do you check if it was misused?",
"Review suppliers created and paid by that user during the period."
]
}
],
[
"Design",
"How do you handle users who need access to many business units?",
"**Why they ask:** data access design.\n\n**Answer:**\n\"Use data access for each business unit needed, or roles granted for all business units if truly global, with approval and periodic review.\"\n\nTip: Avoid over-granting.",
"B",
"M",
null,
{
"f": [
"What is a risk of granting all business units?",
"Users see and act on data they don't need."
]
}
],
[
"Provisioning",
"How do you automate role provisioning from HR?",
"**Why they ask:** automation.\n\n**Answer:**\n\"Define role mapping rules based on job, department or location, so roles are added and removed automatically when HR data changes.\"\n\nTip: Role mappings.",
"D",
"M",
null,
{
"f": [
"What happens when someone changes jobs?",
"Mappings remove old roles and add new ones automatically."
]
}
],
[
"Monitoring",
"How do you monitor sensitive changes?",
"**Why they ask:** controls.\n\n**Answer:**\n\"Audit policies on key objects like supplier bank accounts and setups, with regular audit report reviews.\"\n\nTip: Audit policies.",
"B",
"M",
null,
{
"f": [
"Which objects should be audited?",
"Supplier bank details, payment setups and security changes."
]
}
],
[
"Integration Users",
"How do you secure integration users?",
"**Why they ask:** controls.\n\n**Answer:**\n\"Dedicated accounts with minimum roles for the specific APIs, strong authentication like OAuth, and monitoring of activity.\"\n\nTip: Minimum roles.",
"B",
"M",
null,
{
"f": [
"Why not use an admin for integrations?",
"If compromised, it exposes everything."
]
}
],
[
"Reporting Access",
"How do you control access to reports?",
"**Why they ask:** report security.\n\n**Answer:**\n\"Catalog folder permissions, report data security, and restricting BIP data models that bypass application security.\"\n\nTip: BIP bypass risk.",
"D",
"M",
null,
{
"f": [
"Why are BIP reports a risk?",
"SQL data models can show data outside the user's normal access."
]
}
]
]);
