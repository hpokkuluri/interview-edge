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
