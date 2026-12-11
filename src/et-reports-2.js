// Reporting Developer — part 2
QB["et-reports"] = (QB["et-reports"] || []).concat([
[
"Smart View",
"How do you use Smart View with Fusion GL?",
"**Why they ask:** finance reporting.\n\n**Answer:**\n\"Connect to the GL balances cube, build ad hoc grids by account, cost center and period, use member selection and drill-down to journal lines, and save templates for monthly use.\"\n\nTip: Real-time balances.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is a balances cube?",
"An Essbase cube updated when journals post, used for real-time reporting."
]
}
],
[
"Financial Reporting",
"How do you build a financial statement report in Fusion?",
"**Why they ask:** GL reporting.\n\n**Answer:**\n\"Use Financial Reporting Studio or Reports with rows from account hierarchies and columns for periods and actual versus budget. Use hierarchies so new accounts roll up automatically.\"\n\nTip: Use hierarchies, not account lists.",
"B",
"M",
null,
{
"f": [
"Why use hierarchies?",
"New accounts roll into the right lines automatically."
]
}
],
[
"Dashboards",
"What makes a good dashboard?",
"**Why they ask:** design.\n\n**Answer:**\n\"A few key metrics with targets, clear trends, filters for drill-down, and consistent definitions. It should answer a decision question, not just show data.\"\n\nTip: Answer a question.",
"B",
"M",
null,
{
"f": [
"How many metrics should a dashboard show?",
"Usually five to eight key ones."
]
}
],
[
"SQL",
"Which Fusion tables or views do you use most in BIP data models?",
"**Why they ask:** technical depth.\n\n**Answer:**\n\"Common ones are GL journal and balances tables, AP invoices and payments, AR transactions and receipts, and SLA headers and lines for accounting detail. I join through IDs and filter by ledger and period.\"\n\nTip: SLA tables for accounting detail.",
"D",
"M",
null,
{
"f": [
"Why use SLA tables?",
"They hold accounting lines linked to source transactions."
]
}
],
[
"Scheduling",
"How do you schedule and distribute reports?",
"**Why they ask:** delivery.\n\n**Answer:**\n\"Schedule BIP reports with parameters, deliver by email, FTP or to the content server, and use bursting to send each recipient only their data. Monitor scheduled jobs for failures.\"\n\nTip: Bursting.",
"B",
"M",
null,
{
"f": [
"What delivery channel is most secure?",
"Secure FTP or the content server rather than email for sensitive data."
]
}
],
[
"Governance",
"How do you manage hundreds of custom reports?",
"**Why they ask:** governance.\n\n**Answer:**\n\"Keep an inventory with owners and usage, retire unused reports, standardize naming and folders, and review security. Promote reusable data models.\"\n\nTip: Retire unused reports.",
"B",
"M",
null,
{
"f": [
"How do you find unused reports?",
"Review usage statistics in the catalog or audit data."
]
}
],
[
"AI",
"How could AI change Fusion reporting?",
"**Why they ask:** future.\n\n**Answer:**\n\"Natural-language questions over data, automated insights and anomaly explanations, and summaries for executives. Data quality and security remain the foundation.\"\n\nTip: Natural-language queries.",
"D",
"M",
null,
{
"f": [
"What is a risk?",
"Wrong answers from AI if definitions or data are unclear."
]
}
]
]);
