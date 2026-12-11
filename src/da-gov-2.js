// Data Governance — part 2
QB["da-gov"] = (QB["da-gov"] || []).concat([
[
"Frameworks",
"What is a data governance framework?",
"**Why they ask:** basics.\n\n**Answer:**\n\"Policies, roles, standards and processes that make data trustworthy and usable: data owners and stewards, data quality rules, metadata and catalog, access and privacy controls, and issue management. DAMA-DMBOK is a common reference.\"\n\nTip: Mention DAMA-DMBOK.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What's the difference between a data owner and data steward?",
"Owners are accountable for data in their domain; stewards manage quality and definitions day to day."
]
}
],
[
"Catalog",
"Why does a data catalog matter?",
"**Why they ask:** discoverability.\n\n**Answer:**\n\"It lets people find data, understand definitions, owners and lineage, and trust what they use. It also supports privacy by tagging sensitive data.\"\n\nTip: Find and trust data.",
"B",
"M",
null,
{
"f": [
"What is data lineage?",
"The path data takes from source through transformations to reports."
]
}
],
[
"Quality",
"How do you define data quality dimensions?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Accuracy, completeness, consistency, timeliness, validity and uniqueness. Each critical data element gets rules and thresholds, measured with dashboards.\"\n\nTip: Six dimensions.",
"B",
"M",
null,
{
"f": [
"What is a critical data element?",
"Data that's essential for key decisions, reporting or compliance."
]
}
],
[
"Privacy",
"How does data governance support privacy laws like GDPR?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"By classifying personal data, recording processing purposes, controlling access, handling retention and deletion, and supporting data subject requests.\"\n\nTip: Classification first.",
"D",
"M",
null,
{
"f": [
"What is data minimization?",
"Collecting and keeping only the data you need."
]
}
],
[
"Adoption",
"How do you get the business to care about data governance?",
"**Why they ask:** change management.\n\n**Answer:**\n\"Tie it to business pain — bad reports, rework, compliance risk — start with a few high-value data domains, show quick wins, and make stewardship part of roles.\"\n\nTip: Start small with value.",
"B",
"M",
null,
{
"f": [
"What's a quick win?",
"Fixing a key KPI definition that different teams calculated differently."
]
}
],
[
"MDM",
"How does master data management relate to governance?",
"**Why they ask:** related discipline.\n\n**Answer:**\n\"MDM creates a single, trusted version of key entities like customer, product and supplier. Governance sets the rules and ownership that MDM enforces.\"\n\nTip: Governance sets rules; MDM enforces.",
"D",
"M",
null,
{
"f": [
"What is a golden record?",
"The best, consolidated version of an entity from several sources."
]
}
],
[
"AI",
"How does data governance change with AI?",
"**Why they ask:** modern needs.\n\n**Answer:**\n\"Training data must be documented, licensed and checked for bias and privacy; model inputs and outputs need lineage; and policies cover what data can be sent to AI tools.\"\n\nTip: Policies on data sent to AI.",
"D",
"S",
null,
{
"f": [
"What is a data use policy for AI?",
"Rules on which data can be used for training or prompts."
]
}
],
[
"Metrics",
"How do you measure governance success?",
"**Why they ask:** value.\n\n**Answer:**\n\"Data quality scores on critical elements, issues resolved, catalog adoption, reduced report discrepancies, and audit findings.\"\n\nTip: Quality scores trend.",
"B",
"M",
null,
{
"f": [
"What's a sign governance isn't working?",
"Teams keep building their own data copies because they don't trust official data."
]
}
]
]);
