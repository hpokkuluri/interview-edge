// ora-datamig — generated from src/ora-datamig-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Oracle ERP Data Migration Lead
QB["ora-datamig"] = (QB["ora-datamig"] || []).concat([
[
"Role Overview",
"What does a data migration lead do on an Oracle program?",
"**Why they ask:** context.\n\n**Answer:**\n\"Plans the conversion strategy, scope and objects, works with business owners on data cleansing and mapping, builds load processes with FBDI or APIs, runs mock conversions, reconciles results and leads cutover loads.\"\n\nTip: Mocks and reconciliation.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which objects are hardest?",
"Open transactions with dependencies, like open POs, invoices and projects."
]
}
],
[
"Strategy",
"How do you decide what to convert?",
"**Why they ask:** scope decisions.\n\n**Answer:**\n\"Convert master data and open transactions needed to run the business; leave closed history in an archive or reporting store; convert GL balances by period as agreed. Less conversion means less risk.\"\n\nTip: Open items, not history.",
"B",
"M",
null,
{
"f": [
"How much GL history do you convert?",
"Usually opening balances plus current-year or a few years of period balances."
]
}
],
[
"Sequence",
"What order do you load objects in?",
"**Why they ask:** dependencies.\n\n**Answer:**\n\"Reference data first, then master data like customers and suppliers, then open transactions like POs, invoices and receipts, then balances. Dependencies drive the order.\"\n\nTip: Dependencies decide.",
"B",
"M",
null,
{
"f": [
"Why load suppliers before invoices?",
"Invoices need valid suppliers and sites to load."
]
}
],
[
"Cleansing",
"Who owns data cleansing?",
"**Why they ask:** ownership.\n\n**Answer:**\n\"The business owns the data and its cleansing; the migration team provides tools, reports and rules. Without business ownership, quality suffers.\"\n\nTip: Business owns data.",
"B",
"M",
null,
{
"f": [
"What cleansing is typical?",
"Removing duplicates, inactive records and fixing addresses or tax IDs."
]
}
],
[
"Mocks",
"Why run several mock conversions?",
"**Why they ask:** risk reduction.\n\n**Answer:**\n\"Each mock tests mapping, load times, errors and reconciliation, improving quality and timing. Usually three or more, with the last as a dress rehearsal for cutover.\"\n\nTip: Dress rehearsal.",
"B",
"M",
null,
{
"f": [
"What do you measure in mocks?",
"Error rates, load times and reconciliation differences."
]
}
],
[
"Reconciliation",
"How do you reconcile converted data?",
"**Why they ask:** validation.\n\n**Answer:**\n\"Record counts and totals by key fields, compare to source reports, sample record checks, and sign-off by data owners for financial balances.\"\n\nTip: Sign-off by owners.",
"B",
"M",
null,
{
"f": [
"What if totals don't match?",
"Find the failed or filtered records, fix and reload before sign-off."
]
}
],
[
"Tools",
"Which tools have you used for Oracle conversions?",
"**Why they ask:** tooling.\n\n**Answer:**\n\"FBDI templates, HDL for HCM, REST APIs, OIC for automation, spreadsheets and ADFdi, and ETL tools for transformation.\"\n\nTip: FBDI and HDL.",
"B",
"E",
null,
{
"f": [
"What is HDL?",
"HCM Data Loader for bulk HCM data."
]
}
],
[
"Cutover",
"How do you plan cutover loads?",
"**Why they ask:** cutover.\n\n**Answer:**\n\"Detailed hour-by-hour plan with dependencies, freeze dates in legacy, extraction and transformation timing, loads, reconciliations and go/no-go checkpoints.\"\n\nTip: Freeze dates.",
"D",
"M",
null,
{
"f": [
"What is a legacy freeze?",
"Stopping changes in the old system so data stays consistent."
]
}
],
[
"Why Migration",
"Why do you enjoy data migration work?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"It's where projects succeed or fail — clean, reconciled data builds trust in the new system from day one.\"\n\nTip: Trust from day one.",
"B",
"E",
null,
{
"f": [
"What is your biggest lesson from a migration?",
"Start cleansing early and get business ownership."
]
}
]
]);

// Data Migration — part 2
QB["ora-datamig"] = (QB["ora-datamig"] || []).concat([
[
"Mapping",
"How do you build data mapping documents?",
"**Why they ask:** design.\n\n**Answer:**\n\"For each object, list target fields, required flags, source fields, transformation rules, default values and validation, reviewed and signed off by business owners.\"\n\nTip: Signed-off mappings.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Who signs off mappings?",
"The business data owners for each object."
]
}
],
[
"Errors",
"How do you handle load errors?",
"**Why they ask:** execution.\n\n**Answer:**\n\"Review error reports, group by cause, fix data or mapping, and reload only failed records. Track error trends across mocks to improve quality.\"\n\nTip: Group by cause.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What causes most errors?",
"Missing reference data and invalid values."
]
}
],
[
"Validation",
"What validation reports do you build?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Pre-load validation for required fields, formats and references, and post-load reports comparing counts and totals by key attributes.\"\n\nTip: Pre and post load.",
"B",
"M",
null,
{
"f": [
"Why validate before loading?",
"It catches errors early and shortens load windows."
]
}
],
[
"Security",
"How do you protect sensitive data during migration?",
"**Why they ask:** security.\n\n**Answer:**\n\"Encrypt files, restrict access to migration folders, mask data in non-production loads where possible, and delete files after use.\"\n\nTip: Mask in non-production.",
"B",
"M",
null,
{
"f": [
"Which data is most sensitive?",
"Bank accounts, personal IDs and salaries."
]
}
]
]);

// ora-datamig — deepen
QB["ora-datamig"] = (QB["ora-datamig"] || []).concat([
[
"Supplier Conversion",
"What are the challenges converting suppliers?",
"**Why they ask:** object depth.\n\n**Answer:**\n\"Duplicates, sites and addresses, bank accounts, tax data and 1099 flags, and site assignments to business units. Bank data needs special protection and validation.\"\n\nTip: Bank data protection.",
"D",
"M",
null,
{
"t": 1,
"f": [
"How do you deduplicate suppliers?",
"Match on tax ID, name and address, and agree merges with procurement."
]
}
],
[
"Open AP",
"How do you convert open AP invoices?",
"**Why they ask:** transactions.\n\n**Answer:**\n\"Load unpaid invoices with remaining amounts, using a conversion clearing account so GL balances aren't doubled, and reconcile the AP trial balance to legacy and GL.\"\n\nTip: Clearing account.",
"D",
"M",
null,
{
"f": [
"Why use a clearing account?",
"GL opening balances already include the liability."
]
}
],
[
"Customers",
"How do you convert customers and open AR?",
"**Why they ask:** O2C conversion.\n\n**Answer:**\n\"Load parties, accounts, sites and contacts, then open invoices and credits with a clearing account, and reconcile aging to legacy.\"\n\nTip: Reconcile aging.",
"D",
"M",
null,
{
"f": [
"What about unapplied receipts?",
"Convert as on-account credits or unapplied receipts."
]
}
],
[
"Fixed Assets",
"How do you convert fixed assets?",
"**Why they ask:** FA conversion.\n\n**Answer:**\n\"Load assets with cost, accumulated depreciation, life, method and dates, by book, and validate net book value and next depreciation run against legacy.\"\n\nTip: Run depreciation in test.",
"D",
"M",
null,
{
"f": [
"What is YTD depreciation?",
"Depreciation already taken in the current fiscal year."
]
}
]
]);

// ora-datamig — deepen
QB["ora-datamig"] = (QB["ora-datamig"] || []).concat([
[
"GL Balances",
"How do you convert GL balances?",
"**Why they ask:** finance conversion.\n\n**Answer:**\n\"Map legacy accounts to the new chart, load balances by period with journal import, reconcile trial balances by entity and account, and get controller sign-off.\"\n\nTip: Account mapping.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Do you convert balances or journals?",
"Usually balances by period; detail stays in legacy or archive."
]
}
],
[
"Open POs",
"How do you convert open purchase orders?",
"**Why they ask:** SCM conversion.\n\n**Answer:**\n\"Load open PO lines with remaining quantities and amounts, partially received status, and correct accounts and suppliers. Coordinate with AP and receiving cutoff.\"\n\nTip: Remaining quantities.",
"D",
"M",
null,
{
"f": [
"What about partially received POs?",
"Load the open quantity only, keeping accruals consistent."
]
}
],
[
"Inventory",
"How do you convert inventory?",
"**Why they ask:** SCM conversion.\n\n**Answer:**\n\"Load items, then on-hand quantities by organization, subinventory, locator, lot and serial with unit cost, after a physical count, and reconcile value to GL.\"\n\nTip: Count first.",
"D",
"M",
null,
{
"f": [
"Why count before conversion?",
"To start with accurate quantities in the new system."
]
}
],
[
"Archive",
"What do you do with data that isn't converted?",
"**Why they ask:** history.\n\n**Answer:**\n\"Keep it in an archive, data warehouse or read-only legacy system so users and auditors can access history.\"\n\nTip: Read-only access.",
"B",
"M",
null,
{
"f": [
"How long must history be kept?",
"Based on legal and tax retention requirements."
]
}
],
[
"Lessons",
"What is the most common data migration mistake?",
"**Why they ask:** experience.\n\n**Answer:**\n\"Starting data cleansing too late and underestimating effort, which squeezes testing and causes go-live delays.\"\n\nTip: Start early.",
"B",
"E",
null,
{
"f": [
"How do you avoid it?",
"Profile data in the first weeks and assign business owners."
]
}
]
]);

// ora-datamig — deepen
QB["ora-datamig"] = (QB["ora-datamig"] || []).concat([
[
"Scenario",
"Two days before cutover, the AP conversion fails reconciliation by $50,000. What do you do?",
"**Why they ask:** pressure.\n\n**Answer:**\n\"Find the difference by supplier and invoice, check failed or filtered records and currency issues, fix and reload, and inform the cutover lead with impact and timing.\"\n\nTip: Communicate early.",
"D",
"M",
null,
{
"t": 1,
"f": [
"When would you consider a no-go?",
"If the difference can't be explained before the deadline."
]
}
],
[
"Tools",
"How do you automate repeated mock loads?",
"**Why they ask:** efficiency.\n\n**Answer:**\n\"Script extraction and transformation, use OIC or scripts for loads, and keep reusable validation reports.\"\n\nTip: Automation.",
"B",
"M",
null,
{
"f": [
"Why automate?",
"Faster, repeatable and less error-prone mocks."
]
}
],
[
"Communication",
"How do you report migration status?",
"**Why they ask:** communication.\n\n**Answer:**\n\"Dashboard by object with counts, errors, reconciliation and sign-off status.\"\n\nTip: Dashboard.",
"B",
"E",
null,
{
"f": [
"Who needs migration status?",
"Project leads and business data owners."
]
}
]
]);
