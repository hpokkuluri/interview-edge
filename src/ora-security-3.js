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
