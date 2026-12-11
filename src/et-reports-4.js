// et-reports — deepen
QB["et-reports"] = (QB["et-reports"] || []).concat([
[
"Financial Reports",
"How do you make financial reports flexible for chart changes?",
"**Why they ask:** design.\n\n**Answer:**\n\"Use account hierarchies and parent values rather than hard-coded account ranges, so new accounts roll in automatically.\"\n\nTip: Hierarchies.",
"B",
"M",
null,
{
"f": [
"What happens when a hierarchy changes?",
"Publish the new tree version so reports reflect it."
]
}
],
[
"Distribution",
"How do you secure report distribution by email?",
"**Why they ask:** security.\n\n**Answer:**\n\"Send only to authorized recipients, use bursting with secure delivery where possible, and avoid sensitive data in emails.\"\n\nTip: Avoid sensitive data in email.",
"B",
"M",
null,
{
"f": [
"What's a safer alternative?",
"Delivering to a secure portal or content server."
]
}
],
[
"Requirements",
"How do you gather reporting requirements?",
"**Why they ask:** analysis.\n\n**Answer:**\n\"Ask what decisions the report supports, who uses it, how often, the data needed, filters and format, and check if a standard report exists.\"\n\nTip: Decision first.",
"B",
"E",
null,
{
"f": [
"Why check standard reports first?",
"Oracle provides many reports that save build time."
]
}
],
[
"Performance Testing",
"How do you test a report before release?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Compare totals to source reports, test with different security roles, check performance with large data, and get user sign-off.\"\n\nTip: Reconcile totals.",
"B",
"M",
null,
{
"f": [
"What if the report is slow in production but fine in test?",
"Production data volume is larger; tune filters and SQL."
]
}
]
]);
