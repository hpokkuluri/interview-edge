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
