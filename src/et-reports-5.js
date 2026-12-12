// et-reports — top up to 50+ (Oracle Fusion Reporting Developer)
QB["et-reports"] = (QB["et-reports"] || []).concat([
[
"OTBI vs BIP",
"How do you decide between OTBI and BI Publisher for a new report?",
"**Why they ask:** core judgment.\n\n**Answer:**\n\"OTBI for real-time, ad-hoc or dashboard analytics where users slice and drill and where data security must apply automatically. BI Publisher for pixel-perfect documents, high-volume extracts, bursting, and anything scheduled to a file or email. A quick example: a manager's interactive AP aging dashboard is OTBI; a formatted remittance advice emailed to each supplier is BIP.\"\n\nTip: Interactive analytics OTBI, formatted or bulk documents BIP.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Which one enforces data security by default?",
"OTBI — it respects the user's data roles; BIP SQL does not."
]
}
],
[
"BIP Security Gap",
"Why is BI Publisher SQL a data-security risk, and how do you handle it?",
"**Why they ask:** governance maturity.\n\n**Answer:**\n\"A BIP SQL data model runs as a privileged query and does not automatically apply the user's data access, so a user could see business units they shouldn't. I handle it by building security into the SQL myself — joining to the user's data access or passing a secured parameter — or by sourcing the data model from an OTBI analysis, which carries security through.\"\n\nTip: Add security in the SQL or source from an OTBI analysis.",
"D",
"S",
null,
{
"t": 1,
"f": [
"How can you reuse OTBI security in BIP?",
"Use a BIP data model whose dataset is an OTBI analysis."
]
}
],
[
"Bind vs Lexical",
"What is the difference between bind and lexical parameters in a BIP data model?",
"**Why they ask:** technical depth.\n\n**Answer:**\n\"A bind parameter like :P_LEDGER substitutes a single value into the query safely. A lexical like &P_WHERE substitutes a piece of SQL text, so you can change the WHERE clause or even the columns dynamically. I use binds for values and lexicals when the query structure itself must change by parameter — for example an optional date filter.\"\n\nTip: Binds for values, lexicals for SQL fragments.",
"D",
"S",
null,
{
"f": [
"What is the risk with lexical parameters?",
"They can allow SQL injection if the value isn't controlled."
]
}
],
[
"eText",
"When do you use an eText template?",
"**Why they ask:** format knowledge.\n\n**Answer:**\n\"For outbound flat files with strict positioning or delimiters — EFT and other payment files, or a fixed-width file a bank or third party requires. The eText template maps each field to a position, length and format. It is not for anything a person reads; that is RTF or Excel.\"\n\nTip: eText for machine-read fixed or delimited files.",
"D",
"S",
null,
{
"f": [
"What commonly breaks an eText payment file?",
"A field length or padding that doesn't match the bank spec."
]
}
],
[
"Subtemplates",
"What are subtemplates and style templates in BI Publisher?",
"**Why they ask:** reuse and standards.\n\n**Answer:**\n\"A subtemplate is a reusable RTF component — a header, logo block or common function — that multiple reports import, so you fix it once. A style template centralizes fonts, colors and table styles so all reports look consistent. Both cut maintenance when you have hundreds of layouts.\"\n\nTip: Subtemplates for shared content, style templates for shared look.",
"B",
"M",
null,
{
"f": [
"Where are subtemplates stored?",
"In the BI catalog and referenced by their path in the layout."
]
}
],
[
"Layout Choice",
"A user wants the same report as a printed letter and as an Excel download. How do you build it?",
"**Why they ask:** practical layout.\n\n**Answer:**\n\"One data model, two layouts: an RTF layout for the pixel-perfect letter and an Excel template for the download. Users pick the output at run time. I avoid trying to force one layout to do both, which usually produces an ugly spreadsheet or a broken letter.\"\n\nTip: One data model can drive several layouts.",
"B",
"M",
null,
{
"f": [
"Why prefer an Excel template over RTF-to-Excel?",
"The Excel template gives real columns and formulas, not a flattened page."
]
}
],
[
"Large Extract",
"You need to extract several million GL rows nightly to a data warehouse. What is your approach?",
"**Why they ask:** scale.\n\n**Answer:**\n\"Not an OTBI analysis — it will hit governor limits. I use BI Cloud Connector, BICC, to extract the data to object storage or UCM for the warehouse to load, or a scheduled BIP SQL extract to CSV for a smaller feed. For very large BIP output I use CSV with scalable mode and avoid heavy formatting.\"\n\nTip: BICC for warehouse-scale extracts, not OTBI.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What does BICC produce?",
"Extract files plus metadata the target warehouse can incrementally load."
]
}
],
[
"BICC",
"What is BI Cloud Connector and when do you use it?",
"**Why they ask:** integration reporting.\n\n**Answer:**\n\"BICC extracts Fusion data from the view objects behind the application into files in cloud storage, with support for incremental extracts. It is how you feed an external data warehouse or Fusion Data Intelligence rather than querying the live transactional system. I pick the offering, the view objects, and schedule the extract.\"\n\nTip: BICC feeds warehouses; OTBI queries live data.",
"D",
"S",
null,
{
"f": [
"What makes BICC efficient for daily loads?",
"Incremental extracts based on a last-extract date."
]
}
],
[
"FDI vs OTBI",
"How is Fusion Data Intelligence different from OTBI?",
"**Why they ask:** modern stack.\n\n**Answer:**\n\"OTBI is real-time against the transactional data for operational reporting. Fusion Data Intelligence, the prebuilt warehouse on Autonomous Data Warehouse, gives historical trend analysis, cross-pillar analytics and prebuilt KPIs with a semantic model. I use OTBI for 'what is happening now' and FDI for 'how has this trended and why'.\"\n\nTip: OTBI for now, FDI for history and trends.",
"D",
"M",
null,
{
"f": [
"Why not run heavy historical analysis in OTBI?",
"It loads the transactional system and hits row and time limits."
]
}
],
[
"Bursting",
"Walk me through setting up bursting for supplier remittance advices.",
"**Why they ask:** a classic BIP task.\n\n**Answer:**\n\"I write a bursting query that returns one row per supplier with the burst key, the delivery channel, the email address, and the template and output format. BI Publisher splits the data by the burst key and sends each supplier only their own document. I test with a couple of suppliers before scheduling for all.\"\n\nTip: The bursting query defines split, delivery and format per group.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What happens if the burst key doesn't match the data?",
"Documents don't split correctly and some recipients get nothing."
]
}
],
[
"No Data",
"A BIP report returns no data in production but worked in test. How do you debug?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"I test the data model directly with the same parameters to see if SQL returns rows, then compare parameter values and LOVs between environments, and check data security differences. Usually it is a parameter defaulting differently, a missing value after a P2T refresh, or security filtering the rows. I isolate data model first, layout second.\"\n\nTip: Prove the data model returns rows before touching the layout.",
"D",
"M",
null,
{
"f": [
"Why check parameters after a refresh?",
"Default values and ledgers can change when data is copied."
]
}
],
[
"OTBI Subject Areas",
"How do you choose the right OTBI subject area?",
"**Why they ask:** data modeling in OTBI.\n\n**Answer:**\n\"I pick the subject area whose fact matches the grain I need — for example 'Payables Invoices Real Time' for invoice-level analysis — and avoid combining unrelated facts, which creates fan-out and wrong totals. If I need measures from two facts, I use two analyses or confirm there is a conformed subject area that supports it.\"\n\nTip: Match the subject area to the fact grain.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What goes wrong combining two unrelated facts?",
"Measures double-count because of the join fan-out."
]
}
],
[
"OTBI Prompts",
"How do you build dashboard prompts that drive multiple analyses?",
"**Why they ask:** dashboard skill.\n\n**Answer:**\n\"I create dashboard prompts bound to presentation columns and set the analyses to be prompted on those columns, with sensible defaults and constrained LOVs so one prompt narrows the next. I keep required prompts minimal so the dashboard loads without forcing ten selections first.\"\n\nTip: Constrain prompts so each narrows the next.",
"B",
"M",
null,
{
"f": [
"How do you give a prompt a default of current period?",
"Use a repository or SQL-based default expression for the period."
]
}
],
[
"Catalog Migration",
"How do you move reports from test to production?",
"**Why they ask:** release process.\n\n**Answer:**\n\"I archive the relevant catalog folder in test and unarchive it in production, or use the catalog export/import, keeping folder structure consistent. I then re-check data sources and any environment-specific connections, and validate a sample report. I never rebuild by hand in production — that invites drift.\"\n\nTip: Archive/unarchive the catalog, then re-point data sources.",
"D",
"M",
null,
{
"f": [
"What must you verify after migrating?",
"Data source connections and that security still resolves correctly."
]
}
],
[
"Financial Reporting Center",
"When do you use the Financial Reporting Center and Smart View instead of OTBI or BIP?",
"**Why they ask:** finance reporting fit.\n\n**Answer:**\n\"For GL balance reporting against the accounting cube — statements, account analysis and ad-hoc drilldowns by accounting flexfield. Smart View lets finance pull balances live into Excel and drill to detail. OTBI and BIP work off transactional data; the Financial Reporting Center works off the balances cube, which is the right tool for the trial balance and financial statements.\"\n\nTip: Balances cube for statements, transactional BI for details.",
"D",
"S",
null,
{
"f": [
"What is the balances cube built from?",
"Posted GL balances by accounting segment combination."
]
}
],
[
"Conditional Formatting",
"How do you highlight exceptions, like overdue invoices, in a report?",
"**Why they ask:** usable output.\n\n**Answer:**\n\"In OTBI I use conditional formatting on the column so overdue rows show red. In an RTF layout I use a conditional format or an if-region to shade or flag rows past due. I keep it to a few meaningful signals rather than coloring everything, so the exception actually stands out.\"\n\nTip: Flag the few exceptions, don't color the whole page.",
"B",
"E",
null,
{
"f": [
"Why limit how much you highlight?",
"If everything is colored, nothing reads as an exception."
]
}
],
[
"Calculated Columns",
"How do you add a calculation OTBI doesn't provide, like days outstanding?",
"**Why they ask:** analysis depth.\n\n**Answer:**\n\"I create a calculated column with a formula using the available measures and functions — for days outstanding, the difference between the current date and the invoice date. For reusable logic I push it into the data model or request a derived attribute rather than repeating a fragile formula in every analysis.\"\n\nTip: Centralize reusable calculations, don't copy formulas.",
"B",
"M",
null,
{
"f": [
"Why avoid repeating a formula across analyses?",
"One rule change means editing every copy."
]
}
],
[
"Performance SQL",
"A BIP SQL report is slow. What do you do beyond raising it?",
"**Why they ask:** tuning.\n\n**Answer:**\n\"I check the explain plan, make sure filters are on indexed columns, avoid SELECT * and unnecessary joins, and push filtering into the SQL rather than the template. I limit the rows at source, and for a big extract I use CSV scalable output instead of RTF. A report pulling 500,000 rows into a formatted layout will always struggle.\"\n\nTip: Filter at the source; don't format huge row sets.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why is formatting large output expensive?",
"The layout engine processes every row and cell."
]
}
],
[
"Multi-Dataset",
"How do you build a report that combines invoices and payments?",
"**Why they ask:** data model design.\n\n**Answer:**\n\"I use a data model with two datasets linked on a common key like invoice id, or a single well-written SQL join if the grain allows. Linking datasets keeps the structure clear and lets the layout group payments under each invoice. I pick based on volume and whether a clean join exists.\"\n\nTip: Link datasets on a key, or join in SQL when grain is clean.",
"D",
"S",
null,
{
"f": [
"When do you prefer linked datasets over one query?",
"When the sources differ or a single join would fan out rows."
]
}
],
[
"Translations",
"How do you deliver one report in multiple languages?",
"**Why they ask:** global rollout.\n\n**Answer:**\n\"For BIP I use XLIFF translation files against the layout so labels render in the user's language, and I make sure data values come localized from the source where needed. For OTBI, labels follow the user's language from the metadata. I test that numbers, dates and right-to-left layouts render correctly, not just the words.\"\n\nTip: Translate labels with XLIFF; verify dates and number formats too.",
"D",
"S",
null,
{
"f": [
"What besides words needs localizing?",
"Date, number and currency formats and layout direction."
]
}
],
[
"PII",
"A report would expose employee national IDs. How do you handle it?",
"**Why they ask:** data protection.\n\n**Answer:**\n\"I question whether that field is needed at all, mask or truncate it if the business only needs partial, restrict the report to an authorized role, and make sure scheduled output isn't emailed to broad distribution lists. Reporting is a common place sensitive data leaks, so I design for least exposure.\"\n\nTip: Default to least exposure for sensitive fields.",
"B",
"M",
null,
{
"f": [
"Why is scheduled delivery a particular risk?",
"Output lands in inboxes and shared folders outside the app's security."
]
}
],
[
"Drill Down",
"How do you let a user drill from a summary number to the transactions behind it?",
"**Why they ask:** analytical UX.\n\n**Answer:**\n\"In OTBI I set up drill via a navigation action from the summary analysis to a detail analysis passing the context, or use hierarchical drilling within the subject area. The user clicks a total and sees the underlying invoices with the filters carried over. It turns a static number into something they can investigate.\"\n\nTip: Pass the clicked context into the detail analysis.",
"B",
"M",
null,
{
"f": [
"What should the detail inherit from the summary?",
"The same filters and the drilled dimension value."
]
}
],
[
"Version Control",
"How do you manage report changes and versions over time?",
"**Why they ask:** maintainability.\n\n**Answer:**\n\"I keep a clear catalog folder structure separating delivered, shared custom, and personal reports, export catalog archives as backups before changes, and track requirements and changes in a register. BI tools have limited native versioning, so discipline around backups and a change log fills the gap.\"\n\nTip: Back up the catalog before each change.",
"B",
"M",
null,
{
"f": [
"Why keep custom reports out of the delivered folders?",
"Updates can overwrite anything placed in delivered paths."
]
}
],
[
"Scheduled Output",
"How do you deliver a report to a secure shared location instead of email?",
"**Why they ask:** delivery options.\n\n**Answer:**\n\"BI Publisher can deliver to UCM, a document repository, FTP/SFTP, or storage, not just email. For sensitive content I prefer a secured location where access is controlled by role, rather than email attachments that can be forwarded. I set the delivery channel in the schedule or bursting definition.\"\n\nTip: Secured repository over email for sensitive output.",
"B",
"M",
null,
{
"f": [
"What delivery channels does BIP support?",
"Email, FTP/SFTP, UCM/content server, printer and web service."
]
}
],
[
"Union Analyses",
"How do you combine two different result sets into one OTBI analysis?",
"**Why they ask:** advanced OTBI.\n\n**Answer:**\n\"I use the combine-with-similar-request (set) feature to union, intersect or subtract results, making sure the columns line up by data type and position. A typical use is unioning current and prior-period figures into one table. I keep the column mapping careful, because a mismatch silently misaligns the data.\"\n\nTip: Columns must align by type and order in a set operation.",
"D",
"S",
null,
{
"f": [
"What set operations are available?",
"Union, union all, intersect and minus."
]
}
],
[
"Requirements to Design",
"A user asks for 'a report of everything in AP.' How do you turn that into a buildable spec?",
"**Why they ask:** analyst skill.\n\n**Answer:**\n\"I ask what decision it supports, who reads it, how often, at what grain, which filters and totals matter, and the output format. 'Everything in AP' becomes, say, open invoices by business unit and aging bucket, run weekly, exported to Excel. A vague ask always hides a specific need.\"\n\nTip: Pin down decision, grain, filters and format.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Why ask what decision the report supports?",
"It tells you what to include and what to leave out."
]
}
],
[
"Testing Output",
"How do you validate a financial report's numbers before release?",
"**Why they ask:** accuracy.\n\n**Answer:**\n\"I reconcile the report's totals to a trusted source — the GL balance, a standard Oracle report, or a direct query — for a few periods and edge cases like a business unit with no activity. I check grouping doesn't double-count and that filters behave. Numbers that look reasonable but are wrong do real damage, so I tie out, not eyeball.\"\n\nTip: Reconcile to a trusted source, don't eyeball.",
"D",
"M",
null,
{
"f": [
"What edge cases catch the most bugs?",
"Empty sets, multi-currency, and period boundaries."
]
}
],
[
"Career",
"How do you keep your Fusion reporting skills current as Oracle changes the stack?",
"**Why they ask:** growth mindset.\n\n**Answer:**\n\"I read quarterly release notes for reporting changes, follow Oracle's direction from Financial Reporting toward Smart View and Fusion Data Intelligence, and build small proofs when a new capability lands. The toolset shifts, so I invest in understanding the data model, which transfers across tools.\"\n\nTip: Deep data-model knowledge outlasts any one tool.",
"B",
"M",
null,
{
"f": [
"Which skill transfers across every reporting tool?",
"Understanding the underlying data model and grain."
]
}
]
]);
