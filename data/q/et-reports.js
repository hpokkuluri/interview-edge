// et-reports — generated from src/et-reports-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Oracle Fusion Reporting Developer (OTBI, BIP, FDI)
QB["et-reports"] = (QB["et-reports"] || []).concat([
[
"Role Overview",
"What reporting tools have you used in Oracle Fusion?",
"**Why they ask:** context.\n\n**Answer:**\n\"OTBI for self-service analyses and dashboards, BI Publisher for formatted reports with SQL data models, Financial Reporting and Smart View for GL, and Fusion Data Intelligence for cross-module analytics. I choose based on need.\"\n\nTip: Tool choice by need.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which do you use most?",
"Explain one tool with an example report."
]
}
],
[
"OTBI",
"How do you build an OTBI analysis?",
"**Why they ask:** OTBI skill.\n\n**Answer:**\n\"Pick the right subject area, select columns, add filters and prompts, format views like tables and charts, and save to the catalog with security. I check results against the application and avoid combining too many subject areas.\"\n\nTip: Pick the right subject area.",
"B",
"M",
null,
{
"f": [
"What is a subject area?",
"A set of related data from one business area, like AP Invoices."
]
}
],
[
"BIP",
"How do you build a BI Publisher report?",
"**Why they ask:** BIP skill.\n\n**Answer:**\n\"Create a data model with SQL against Fusion views, parameters and lists of values, then design a layout with RTF, Excel or Excel templates, and schedule or burst it. I test SQL performance and security.\"\n\nTip: SQL data model plus layout.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What is bursting?",
"Splitting a report output by a key and delivering each part to different recipients."
]
}
],
[
"Security",
"How is report security handled in Fusion?",
"**Why they ask:** security.\n\n**Answer:**\n\"OTBI respects users' roles and data security. BIP reports with SQL data models may bypass data security, so I add security filters or restrict who can run them, and store them in secured catalog folders.\"\n\nTip: BIP can bypass data security.",
"D",
"S",
null,
{
"f": [
"How do you secure a BIP report?",
"Restrict catalog permissions and add data security filters to SQL."
]
}
],
[
"Performance",
"A BIP report times out. How do you fix it?",
"**Why they ask:** performance.\n\n**Answer:**\n\"Tune SQL with filters, avoid unnecessary joins and functions on indexed columns, use bind parameters, limit date ranges, and schedule large reports instead of running online.\"\n\nTip: Schedule big reports.",
"D",
"M",
null,
{
"f": [
"How do you find slow SQL?",
"Test parts of the query and review the explain plan if available."
]
}
],
[
"FDI",
"What is Fusion Data Intelligence and when do you use it?",
"**Why they ask:** analytics.\n\n**Answer:**\n\"Oracle's packaged analytics on Fusion data, with prebuilt data pipelines, models and KPIs on Autonomous Data Warehouse. It's for cross-module, historical and combined analytics that OTBI can't do well.\"\n\nTip: Prebuilt pipelines and KPIs.",
"D",
"M",
null,
{
"f": [
"How is FDI different from OTBI?",
"OTBI is real-time on transactional data; FDI is a warehouse with history and cross-module models."
]
}
],
[
"Extracts",
"How do you extract large data from Fusion?",
"**Why they ask:** data extraction.\n\n**Answer:**\n\"BI Cloud Connector for bulk, incremental extracts to storage, BIP for formatted or filtered extracts, and REST APIs for small or real-time needs.\"\n\nTip: BICC for bulk.",
"B",
"M",
null,
{
"f": [
"What is incremental extraction?",
"Extracting only changed data since the last run."
]
}
],
[
"Scenario",
"Finance says an OTBI report doesn't match the GL. What do you do?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Check filters, period and ledger, whether the subject area uses accounting or transaction data, timing of postings, and security limiting data. Compare to a standard GL report and fix the analysis.\"\n\nTip: Check filters and data source.",
"B",
"M",
null,
{
"f": [
"Why might security cause differences?",
"Users may only see some business units or ledgers."
]
}
],
[
"Why Reporting",
"Why do you enjoy reporting work?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"Reports are where users see the value of the system. Turning data into clear, trusted information helps decisions and saves time.\"\n\nTip: Value for users.",
"B",
"E",
null,
{
"f": [
"What makes a report trusted?",
"It reconciles, has clear definitions and an owner."
]
}
]
]);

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

// et-reports — deepen
QB["et-reports"] = (QB["et-reports"] || []).concat([
[
"Data Models",
"How do you design reusable BIP data models?",
"**Why they ask:** design.\n\n**Answer:**\n\"Parameterize filters, keep SQL clean and commented, use bind variables, separate data model from layouts, and reuse data models for several reports.\"\n\nTip: Reuse.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What is a bind variable?",
"A parameter placeholder in SQL filled at run time."
]
}
],
[
"Layouts",
"Which BIP layout types do you use?",
"**Why they ask:** formatting.\n\n**Answer:**\n\"RTF templates in Word for documents, Excel templates for spreadsheets, and eText for fixed-format files like bank payments.\"\n\nTip: eText for bank files.",
"B",
"M",
null,
{
"f": [
"What is eText?",
"A BIP template type for fixed-width or delimited files."
]
}
],
[
"OTBI Tips",
"What are common OTBI mistakes?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Joining unrelated subject areas, missing filters on period or ledger, misunderstanding measures that aggregate, and not testing with real security roles.\"\n\nTip: Test with real roles.",
"B",
"M",
null,
{
"f": [
"What is a cross-subject area query?",
"An analysis using columns from multiple subject areas, which needs common dimensions."
]
}
],
[
"Alerts",
"Can you create alerts from reports?",
"**Why they ask:** proactive reporting.\n\n**Answer:**\n\"Yes, OTBI agents can run analyses on schedules and send results when conditions are met, like invoices on hold over 30 days.\"\n\nTip: Agents.",
"B",
"M",
null,
{
"f": [
"What is an OTBI agent?",
"A scheduled job that delivers analysis results or alerts."
]
}
]
]);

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
