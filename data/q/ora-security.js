// ora-security — generated from src/ora-security-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Oracle Fusion Security & SOD Consultant
QB["ora-security"] = (QB["ora-security"] || []).concat([
[
"Role Overview",
"What does an Oracle Fusion security consultant do?",
"**Why they ask:** context.\n\n**Answer:**\n\"Designs and builds role-based security: job roles, duty roles, data access by business unit or ledger, user provisioning, SOD controls, and audits. The goal is users get exactly the access they need, no more.\"\n\nTip: Least privilege.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which tools do you use?",
"Security Console, role provisioning rules, data security policies, and Risk Management Cloud for SOD."
]
}
],
[
"Role Model",
"Explain job, abstract, duty and data roles in Fusion.",
"**Why they ask:** core model.\n\n**Answer:**\n\"Job roles match job functions like AP Specialist; abstract roles cover general access like Employee; duty roles group privileges for tasks; data access defines what data a role sees, like specific business units. Users get job and abstract roles with data access assignments.\"\n\nTip: Job roles plus data access.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is a privilege?",
"The smallest unit of access, allowing a specific action."
]
}
],
[
"Custom Roles",
"When and how do you create custom roles?",
"**Why they ask:** design.\n\n**Answer:**\n\"When seeded roles give too much or too little access. Copy the seeded role, remove or add duty roles and privileges, keep naming standards, and document changes. Avoid editing seeded roles directly.\"\n\nTip: Copy, don't edit seeded.",
"D",
"M",
null,
{
"f": [
"Why copy instead of editing seeded roles?",
"Seeded roles change with updates; copies keep your design stable."
]
}
],
[
"Data Security",
"How do you give an AP clerk access to only one business unit?",
"**Why they ask:** data access.\n\n**Answer:**\n\"Assign the AP job role with a data access assignment for that business unit, using Manage Data Access for Users or auto-provisioning rules. Then test by logging in as the user.\"\n\nTip: Test as the user.",
"B",
"M",
null,
{
"f": [
"What is auto-provisioning?",
"Rules that assign roles automatically based on HR attributes like job or department."
]
}
],
[
"SOD",
"How do you manage segregation of duties?",
"**Why they ask:** controls.\n\n**Answer:**\n\"Define SOD rules, like create supplier versus pay supplier, analyze roles and users for conflicts with tools like Risk Management Cloud, redesign roles to remove conflicts, and use mitigating controls where conflicts remain.\"\n\nTip: Mitigating controls.",
"D",
"S",
null,
{
"f": [
"What is a mitigating control?",
"A review or monitoring control that reduces risk when an SOD conflict can't be removed."
]
}
],
[
"Audits",
"How do you prepare for a security audit?",
"**Why they ask:** SOX support.\n\n**Answer:**\n\"Provide user access lists, role definitions, change logs, access review evidence, and SOD reports. Quarterly access reviews with documented sign-off are key evidence.\"\n\nTip: Quarterly reviews.",
"B",
"M",
null,
{
"f": [
"What do auditors test most?",
"User access appropriateness and timely removal of leavers."
]
}
],
[
"Provisioning",
"How do you handle joiners, movers and leavers?",
"**Why they ask:** lifecycle.\n\n**Answer:**\n\"Automate with HR-driven provisioning where possible, require approvals for extra roles, remove access promptly for leavers, and review movers so they don't keep old access.\"\n\nTip: Movers keep old access.",
"B",
"M",
null,
{
"f": [
"What is access creep?",
"Users collecting more access over time as they change roles."
]
}
],
[
"Troubleshooting",
"A user can't see a menu item. What do you check?",
"**Why they ask:** support.\n\n**Answer:**\n\"Check their roles in Security Console, whether the role has the needed privilege, data access assignments, and whether the role was recently provisioned and needs a refresh. Then compare with a working user.\"\n\nTip: Compare with a working user.",
"B",
"E",
null,
{
"f": [
"What job refreshes user roles?",
"Import User and Role Application Security Data or a role sync process."
]
}
],
[
"Reports",
"Which security reports do you use?",
"**Why they ask:** reporting.\n\n**Answer:**\n\"User role membership reports, role hierarchy reports, data access reports, user audit history and SOD conflict reports.\"\n\nTip: Role membership.",
"B",
"M",
null,
{
"f": [
"How do you find who has a specific privilege?",
"Use the security reports or Security Console role analysis."
]
}
],
[
"Why Security",
"Why focus on ERP security?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"It protects the company's financial data and supports audits. Good security design is invisible to users but essential to trust in the numbers.\"\n\nTip: Trust in the numbers.",
"B",
"E",
null,
{
"f": [
"What makes security design hard?",
"Balancing control with users being able to do their jobs."
]
}
]
]);

// Security — part 2
QB["ora-security"] = (QB["ora-security"] || []).concat([
[
"Design",
"How do you design roles for a new Fusion implementation?",
"**Why they ask:** design approach.\n\n**Answer:**\n\"Start from job functions and processes, map them to seeded job roles, decide where custom copies are needed, define data access by business unit and ledger, check SOD early, and test with real users in UAT.\"\n\nTip: Map jobs to seeded roles.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Why check SOD early?",
"Fixing conflicts after go-live is harder and creates audit findings."
]
}
],
[
"Privileged Access",
"How do you control administrator access?",
"**Why they ask:** high-risk access.\n\n**Answer:**\n\"Few admins, named accounts, approval and time limits for elevated access, logging and review of admin actions, and separation between configuration and transaction roles.\"\n\nTip: Time-limited elevated access.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What is break-glass access?",
"Emergency elevated access with strict logging and review."
]
}
],
[
"Reviews",
"How do you run quarterly access reviews?",
"**Why they ask:** SOX control.\n\n**Answer:**\n\"Send managers lists of their users' roles, ask them to confirm or remove access, track completion, remove rejected access promptly and keep evidence.\"\n\nTip: Evidence of removal.",
"B",
"M",
null,
{
"f": [
"What if a manager doesn't respond?",
"Escalate and, per policy, suspend access until reviewed."
]
}
],
[
"Updates",
"How do quarterly updates affect security?",
"**Why they ask:** maintenance.\n\n**Answer:**\n\"New privileges or changes to seeded roles may change access. Review release notes, compare role changes, and update custom roles if new features need privileges.\"\n\nTip: Compare role changes.",
"D",
"M",
null,
{
"f": [
"Do custom roles get new privileges automatically?",
"No, copies don't change, so you add new privileges manually if needed."
]
}
]
]);

// ora-security — deepen
QB["ora-security"] = (QB["ora-security"] || []).concat([
[
"Risk Management",
"What does Oracle Risk Management Cloud provide?",
"**Why they ask:** tooling.\n\n**Answer:**\n\"Advanced Access Controls for SOD analysis and continuous monitoring, Advanced Financial Controls for transaction monitoring, and Financial Reporting Compliance for SOX control documentation and testing.\"\n\nTip: Three modules.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What does Advanced Financial Controls detect?",
"Unusual transactions like duplicate payments or changes to bank details."
]
}
],
[
"Data Roles",
"How do data access sets work for GL?",
"**Why they ask:** GL security.\n\n**Answer:**\n\"Data access sets control which ledgers and balancing segment values users can see or post to, assigned with GL job roles.\"\n\nTip: Ledger and BSV access.",
"D",
"M",
null,
{
"f": [
"What is a balancing segment value?",
"Usually the company code in the chart of accounts."
]
}
],
[
"Users",
"How do you handle shared or generic accounts?",
"**Why they ask:** controls.\n\n**Answer:**\n\"Avoid them; every user should have a named account for accountability. Integration accounts are separate, restricted and monitored.\"\n\nTip: Named accounts.",
"B",
"E",
null,
{
"f": [
"Why avoid shared accounts?",
"You can't tell who did what."
]
}
],
[
"Testing",
"How do you test security in UAT?",
"**Why they ask:** testing.\n\n**Answer:**\n\"Create test users with production-like roles, have business users test their daily tasks, and test negative cases where access should be denied.\"\n\nTip: Negative tests.",
"B",
"M",
null,
{
"f": [
"What is a negative test?",
"Checking a user cannot do something they shouldn't."
]
}
]
]);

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

// ora-security — deepen
QB["ora-security"] = (QB["ora-security"] || []).concat([
[
"Scenario",
"After go-live, many users can't see their data. What happened?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Often data access assignments were missing or role provisioning didn't run. Check data access, run the user and role sync, and fix provisioning rules.\"\n\nTip: Data access.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How do you prevent it?",
"Test with real user accounts in UAT."
]
}
],
[
"SOD Rules",
"Give three common Finance SOD conflicts.",
"**Why they ask:** controls.\n\n**Answer:**\n\"Create supplier and pay supplier; enter invoices and approve payments; create journal entries and approve or post them.\"\n\nTip: Examples.",
"B",
"M",
null,
{
"f": [
"How do you handle small teams with conflicts?",
"Use mitigating reviews by a manager."
]
}
],
[
"Audit Trail",
"How do you enable audit trails in Fusion?",
"**Why they ask:** audit.\n\n**Answer:**\n\"Configure audit policies for business objects in Manage Audit Policies and review with audit reports.\"\n\nTip: Audit policies.",
"B",
"M",
null,
{
"f": [
"Does auditing affect performance?",
"Heavy auditing can add overhead, so audit what matters."
]
}
]
]);
