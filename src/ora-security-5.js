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
