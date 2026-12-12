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

// ora-security — top up to 50+ (Oracle Fusion Security & SOD Consultant)
QB["ora-security"] = (QB["ora-security"] || []).concat([
[
"Function vs Data",
"Explain the difference between function security and data security in Fusion.",
"**Why they ask:** foundational.\n\n**Answer:**\n\"Function security controls what you can do — which pages, tasks and actions you can reach, granted through privileges in duty and job roles. Data security controls which rows you can act on — which business units, ledgers or people. A user can have the function to approve invoices but, through data security, only for one business unit. You need both right.\"\n\nTip: Function is what you can do; data is which records.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Where is data security actually defined?",
"In data security policies on database resources, plus data access sets and security profiles."
]
}
],
[
"Never Edit Seeded",
"Why should you never modify Oracle's seeded roles?",
"**Why they ask:** a cardinal rule.\n\n**Answer:**\n\"Seeded roles are owned by Oracle and get updated or overwritten by quarterly updates, so any change you make can be lost or cause unexpected behavior. The rule is always copy a seeded role to a custom role and modify the copy. That way your design survives updates and you can see exactly what you changed from standard.\"\n\nTip: Copy to custom, never edit seeded.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What happens to an edited seeded role on update?",
"Oracle may revert or alter it, breaking your changes."
]
}
],
[
"Role Hierarchy",
"How do job, duty roles and aggregate privileges fit together?",
"**Why they ask:** role structure.\n\n**Answer:**\n\"A job role inherits duty roles, which group the privileges needed to do a task; aggregate privileges bundle a single function privilege with its related data security. So a Payables job role inherits invoice and payment duties, which carry the page and action privileges. Understanding the inheritance is how you work out why a user can — or can't — do something.\"\n\nTip: Job inherits duties; duties and aggregate privileges carry the privileges.",
"D",
"S",
null,
{
"f": [
"What's an aggregate privilege?",
"A privilege plus its data security, meant to be inherited as-is."
]
}
],
[
"Data Security Policy",
"How does a data security policy actually restrict rows?",
"**Why they ask:** deep data security.\n\n**Answer:**\n\"A data security policy grants an action on a database resource for a set of rows defined by a condition — for example invoices where the business unit is in the user's assigned list. The condition plus the user's provisioned access determines the rows. For GL it's data access sets; for HCM it's security profiles. It's declarative row-level security driven by who the user is.\"\n\nTip: Policy = action + resource + a row condition tied to the user.",
"D",
"S",
null,
{
"f": [
"Where do you see a role's data security policies?",
"On the role's edit page under data security in the Security Console."
]
}
],
[
"HCM Security Profiles",
"How does HCM security differ from ERP security?",
"**Why they ask:** cross-pillar depth.\n\n**Answer:**\n\"HCM uses security profiles — person, organization, position, payroll, LDG — combined into HCM data roles, plus Areas of Responsibility for things like a regional HR rep. ERP leans on business unit access and data access sets. So an HR specialist sees people by their security profile, whereas an AP clerk sees invoices by business unit. The row-level mechanism differs by pillar.\"\n\nTip: HCM uses security profiles and AOR; ERP uses BU and data access sets.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What are Areas of Responsibility used for?",
"Granting access scoped to a region, department or set of people."
]
}
],
[
"Advanced Access Controls",
"What does Advanced Access Controls in Oracle Risk Management do?",
"**Why they ask:** the SOD toolset.\n\n**Answer:**\n\"Advanced Access Controls automates segregation-of-duties and sensitive-access analysis: you define rulesets of conflicting or sensitive privileges, and it scans users and roles for violations continuously, right down to the privilege level. It's far more reliable than spreadsheets because it understands the role hierarchy and finds conflicts hidden deep in inherited duties.\"\n\nTip: AAC scans the role hierarchy for SOD and sensitive-access violations.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why is it better than manual SOD checking?",
"It sees conflicts buried in inherited duties a spreadsheet misses."
]
}
],
[
"Access Certifications",
"How do access certification campaigns work and who should review?",
"**Why they ask:** periodic review.\n\n**Answer:**\n\"A certification campaign routes each user's access to a reviewer — usually their manager or the role owner — to confirm or revoke it on a schedule. The reviewer must be someone who actually knows whether the access is still needed. Rubber-stamp certifications are worthless, so I design campaigns with the right reviewers and real revocation follow-through.\"\n\nTip: The right reviewer and real follow-through, not rubber-stamping.",
"D",
"S",
null,
{
"f": [
"Who's the wrong person to certify access?",
"Someone with no visibility into what the user actually does."
]
}
],
[
"Mitigating Control",
"A small finance team can't remove a SOD conflict without blocking work. What do you do?",
"**Why they ask:** pragmatic GRC.\n\n**Answer:**\n\"When you can't remediate by splitting duties, you document a mitigating control — for example an independent review of all payments that user both creates and releases — and monitor it. The conflict is accepted with eyes open and a compensating check, approved by risk and audit. You never just ignore it; you make it visible and controlled.\"\n\nTip: If you can't remediate, mitigate with a documented, monitored control.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What makes a mitigating control credible to auditors?",
"It's independent, documented, and actually performed and evidenced."
]
}
],
[
"Remediate vs Mitigate",
"What's the difference between remediating and mitigating a SOD conflict?",
"**Why they ask:** GRC vocabulary.\n\n**Answer:**\n\"Remediation removes the conflict — you redesign roles or reassign duties so the user no longer has both sides. Mitigation leaves the conflict but adds a compensating control and monitoring because removing it isn't practical. Remediation is the goal; mitigation is the fallback for small teams or unavoidable overlaps.\"\n\nTip: Remediate removes it; mitigate controls it.",
"D",
"S",
null,
{
"f": [
"Which does audit prefer?",
"Remediation — it eliminates the risk rather than watching it."
]
}
],
[
"Sensitive Access",
"How is sensitive access different from a SOD conflict?",
"**Why they ask:** often confused.\n\n**Answer:**\n\"A SOD conflict is two duties that shouldn't combine, like create supplier and pay invoice. Sensitive access is a single powerful capability that needs restriction on its own — like managing bank accounts, changing security, or running mass data updates — even if it doesn't conflict with anything. Both need monitoring, but sensitive access is about one dangerous privilege, not a pair.\"\n\nTip: SOD is a conflicting pair; sensitive access is one powerful privilege.",
"D",
"S",
null,
{
"f": [
"Give an example of sensitive access.",
"The ability to create or modify supplier bank account details."
]
}
],
[
"Emergency Access",
"Fusion has no native firefighter model. How do you handle emergency privileged access?",
"**Why they ask:** real gap.\n\n**Answer:**\n\"I set up a controlled break-glass process: a temporary elevated role granted on approval for a defined window, with all activity logged and reviewed afterward, then removed. Advanced Access Controls monitors who holds sensitive access. It's not as automated as SAP's firefighter, so the discipline of approval, time limit and after-the-fact review carries the control.\"\n\nTip: Time-boxed, approved, logged, reviewed, then revoked.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What must happen after emergency access is used?",
"Review the logged activity and remove the elevated role."
]
}
],
[
"Role Design Method",
"What's your approach to designing roles from scratch?",
"**Why they ask:** methodology.\n\n**Answer:**\n\"Top-down from business processes and job functions, not bottom-up from privileges. I map each job to the tasks it performs, build or copy duties to match, check for SOD conflicts in the design before build, and apply least privilege. Designing around people's current access instead of their actual job is how you inherit a messy, over-provisioned model.\"\n\nTip: Design from job functions down, with SOD checked in the design.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why check SOD during design, not after go-live?",
"Fixing conflicts after users are live is disruptive and slow."
]
}
],
[
"OTBI Access",
"A user has the right job role but can't run OTBI reports. What's likely missing?",
"**Why they ask:** a classic gotcha.\n\n**Answer:**\n\"They probably lack the BI or transactional-analysis duty roles that grant access to the OTBI subject areas, even though their functional role lets them use the application. Reporting access in Fusion is granted through separate BI duties, so I check whether those are inherited and add them to the custom role as needed.\"\n\nTip: OTBI needs BI/analysis duty roles, separate from function access.",
"D",
"S",
null,
{
"f": [
"Why keep reporting duties explicit in role design?",
"So you control who can query data across subject areas."
]
}
],
[
"Least Privilege",
"How do you apply least privilege without drowning in role requests?",
"**Why they ask:** balance.\n\n**Answer:**\n\"I design a small set of well-scoped job roles that match real jobs, so most people fit a standard role rather than needing a bespoke grant. Least privilege doesn't mean a unique role per person — that's unmanageable. It means roles carry only what the job needs, with exceptions handled by request and approval, not by bloating the base roles.\"\n\nTip: Right-sized standard roles beat one bespoke role per person.",
"D",
"M",
null,
{
"f": [
"What's the downside of a role per person?",
"It's impossible to maintain, audit or update at scale."
]
}
],
[
"Access Creep",
"How do you deal with access creep over several years?",
"**Why they ask:** long-term hygiene.\n\n**Answer:**\n\"People change jobs and keep old roles, so access accumulates. I run periodic certifications and a movers process that removes access no longer needed, and I use Advanced Access Controls to spot users with more than their job warrants. Without active pruning, every mature system drifts toward over-provisioning and SOD violations.\"\n\nTip: Certifications plus a real movers process prune creep.",
"B",
"M",
null,
{
"f": [
"Which lifecycle event causes the most creep?",
"Movers — gaining new access without losing the old."
]
}
],
[
"Testing Security",
"How do you test a security role without impersonation in Fusion?",
"**Why they ask:** practical testing.\n\n**Answer:**\n\"Fusion doesn't let you log in as another user, so I use representative test accounts assigned exactly the role under test and have the tester walk the real tasks. I back that with the User and Role Access Audit Report to confirm what the role grants. Testing with a clean account catches privileges the designer forgot were inherited.\"\n\nTip: Representative test accounts plus the access audit report.",
"D",
"S",
null,
{
"f": [
"Why not test with your own admin account?",
"Your extra roles mask what the role under test actually grants."
]
}
],
[
"Access Audit Report",
"What does the User and Role Access Audit Report tell you?",
"**Why they ask:** tooling.\n\n**Answer:**\n\"It lists the function and data security a user or role actually has, resolved through the whole hierarchy, so you can verify what someone can really do versus what you think you granted. I use it to prove access for audits and to debug 'why can this user see that' questions. It's the authoritative view of effective access.\"\n\nTip: It shows effective access resolved through the hierarchy.",
"D",
"M",
null,
{
"f": [
"Why is effective access different from assigned roles?",
"Inherited duties grant more than the role name suggests."
]
}
],
[
"Role Mappings",
"How does autoprovisioning via role mappings work?",
"**Why they ask:** automation.\n\n**Answer:**\n\"Role mappings grant roles automatically based on assignment attributes — job, department, location, legal employer — so when HR hires someone as an AP clerk, they get the AP role without a manual request. It keeps provisioning consistent and timely. I design mappings carefully, because a too-broad mapping silently over-grants to everyone who matches.\"\n\nTip: Map roles to HR attributes, but keep conditions tight.",
"D",
"S",
null,
{
"f": [
"What's the risk of a broad role mapping?",
"It auto-grants sensitive access to anyone matching the condition."
]
}
],
[
"Deprovisioning",
"Why is timely deprovisioning of leavers a security priority?",
"**Why they ask:** a top audit finding.\n\n**Answer:**\n\"An active account for a terminated employee is a live risk — fraud, data theft, or a dormant foothold — and it's one of the most common audit findings. I tie deprovisioning to the HR termination so access is cut promptly, and I review for orphaned and generic accounts. Speed matters most for anyone with sensitive or financial access.\"\n\nTip: Cut leaver access promptly, driven by the HR event.",
"D",
"M",
null,
{
"t": 1,
"f": [
"How do you make deprovisioning reliable?",
"Trigger it from the HR termination, not a manual ticket."
]
}
],
[
"Migration",
"How do you move a security model from test to production?",
"**Why they ask:** release.\n\n**Answer:**\n\"Custom roles and their definitions are promoted through the security configuration between pods so production matches what was tested, rather than hand-rebuilding. I validate after promotion with the access audit report and a smoke test, and re-check data security references resolve. Rebuilding roles manually in production invites subtle differences from what passed UAT.\"\n\nTip: Promote the configuration; validate with the audit report after.",
"D",
"S",
null,
{
"f": [
"What do you verify after promoting roles?",
"That effective access matches what was tested, via the audit report."
]
}
],
[
"Audit Framework",
"How do you set up business-object auditing in Fusion?",
"**Why they ask:** audit configuration.\n\n**Answer:**\n\"I enable the Audit framework and select the business objects and attributes to track — supplier bank details, approval limits, role assignments — so changes are captured with who and when. I audit high-risk fields rather than everything, because over-auditing creates noise and performance cost. The audit report then answers 'who changed this' for sensitive data.\"\n\nTip: Audit high-risk objects and attributes, not everything.",
"D",
"S",
null,
{
"f": [
"Why not audit every attribute?",
"It creates noise and a performance and storage cost."
]
}
],
[
"PII in Test",
"How do you protect sensitive data in non-production environments?",
"**Why they ask:** data protection.\n\n**Answer:**\n\"Test pods get refreshed from production, so they carry real PII and bank data to a widely accessible environment. I mask or scramble sensitive fields after a refresh, restrict test access appropriately, and make sure data-protection rules apply to non-prod too. A test environment is a common and overlooked place for a breach.\"\n\nTip: Mask sensitive data after every production-to-test refresh.",
"D",
"S",
null,
{
"f": [
"Why is a test pod a breach risk?",
"It holds real data but usually has broader access than production."
]
}
],
[
"Ruleset Design",
"How do you build a SOD ruleset the business actually trusts?",
"**Why they ask:** credibility of controls.\n\n**Answer:**\n\"I start from a recognized SOD rule library, tune it to the organization's real processes, and validate each rule with process and audit owners so it reflects genuine risk — not noise. A ruleset full of false positives gets ignored. I prioritize the high-risk conflicts, confirm them, then expand, so the business believes a flagged violation is real.\"\n\nTip: Tune a standard library to real processes; kill false positives.",
"D",
"S",
null,
{
"f": [
"What kills trust in a SOD ruleset?",
"Too many false positives, so people ignore the flags."
]
}
],
[
"Documentation",
"Why document the security model, and what do you capture?",
"**Why they ask:** sustainability.\n\n**Answer:**\n\"A role catalog — each custom role, its purpose, the duties it inherits, its data scope, and the job it maps to — plus the SOD ruleset and mitigating controls. Without it, the model becomes a black box no one dares change, and audits take forever. Good documentation is what lets the next person maintain and defend the design.\"\n\nTip: A living role catalog keeps the model maintainable and auditable.",
"B",
"M",
null,
{
"f": [
"What goes stale fastest in security docs?",
"Which jobs map to which roles as the org changes."
]
}
],
[
"Acquisition",
"You're onboarding an acquired company into the existing Fusion security model. What's your approach?",
"**Why they ask:** real-world complexity.\n\n**Answer:**\n\"I map their job functions to existing roles where they fit, identify genuinely new requirements, and add their business units and data scopes to the data security. I re-run SOD analysis because a merged org often creates new conflicts, and I handle their leavers and movers through the standard processes. The aim is one coherent model, not two bolted together.\"\n\nTip: Map to existing roles, re-run SOD, extend data scope cleanly.",
"D",
"S",
null,
{
"f": [
"Why re-run SOD after a merger?",
"Combined duties and new business units create fresh conflicts."
]
}
],
[
"Why Security",
"What makes ERP security harder than people expect?",
"**Why they ask:** role reflection.\n\n**Answer:**\n\"It sits between IT, audit and every business team, and a mistake either blocks people from working or exposes the company to fraud — there's no quiet middle. The role hierarchy is deep, quarterly updates shift the ground, and the business often wants broad access while audit wants tight. Balancing enablement and control, continuously, is the real job.\"\n\nTip: It's a constant balance of enablement against control.",
"B",
"M",
null,
{
"f": [
"What's the cost of getting it wrong either way?",
"Too tight blocks work; too loose invites fraud and audit findings."
]
}
]
]);
