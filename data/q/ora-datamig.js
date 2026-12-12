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

// ora-datamig — top up to 50+ (Oracle ERP Data Migration Lead)
QB["ora-datamig"] = (QB["ora-datamig"] || []).concat([
[
"Load Methods",
"When do you use FBDI, ADFdi, HDL and REST for loading data?",
"**Why they ask:** tool fit.\n\n**Answer:**\n\"FBDI for high-volume ERP conversions through interface tables and import programs. ADFdi, the desktop Excel integration, for smaller interactive loads and corrections like journals. HDL, HCM Data Loader, for HCM objects like workers. REST or web services for small real-time or integration loads. For converting a million invoices I use FBDI, not a spreadsheet.\"\n\nTip: FBDI for bulk ERP, HDL for HCM, ADFdi for small interactive.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why not use REST for a bulk conversion?",
"It is slow and throttled compared with FBDI's bulk import."
]
}
],
[
"FBDI Flow",
"Walk me through how an FBDI load actually works end to end.",
"**Why they ask:** hands-on knowledge.\n\n**Answer:**\n\"I download the template, fill the data, generate the CSV and zip it. The 'Load Interface File for Import' job uploads it to UCM and populates the interface tables. Then I run the product import — say Import Payables Invoices — which validates and creates records, rejecting bad rows to an error report. I correct and reload only the rejects.\"\n\nTip: File to UCM, to interface tables, to import, with rejects to fix.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Where do rejected rows stay?",
"In the interface tables with an error, until corrected and reprocessed."
]
}
],
[
"Control Totals",
"How do you build reconciliation control totals for a conversion?",
"**Why they ask:** the heart of migration.\n\n**Answer:**\n\"For each object I capture three numbers: record count, sum of a key amount, and often a hash or count by a control dimension like business unit. I compare legacy extract, loaded-to-interface, and created-in-Fusion at each stage. If 10,000 invoices worth 5.2 million go in, exactly that must appear in Fusion, or I find the gap before signing off.\"\n\nTip: Count and amount must tie at every stage.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What does a gap between interface and created usually mean?",
"Rows rejected during import that weren't reconciled back."
]
}
],
[
"History Scope",
"How much transaction history do you convert, and why limit it?",
"**Why they ask:** scoping discipline.\n\n**Answer:**\n\"Usually only open transactions plus opening balances, and perhaps a year or two of summarized balances for comparatives. Full transaction history is expensive to convert and reconcile and clutters the new system; it stays archived in legacy or a data warehouse for lookups. The business almost never needs ten years of closed detail live in the new ERP.\"\n\nTip: Open items plus balances, not full history.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Where does old closed history live after go-live?",
"In an archived legacy system or reporting warehouse."
]
}
],
[
"Opening Balances",
"How do you load opening GL balances into Fusion?",
"**Why they ask:** GL conversion.\n\n**Answer:**\n\"I load the opening trial balance as a journal via Import Journals, balanced by ledger and period, mapped to the new chart of accounts. I reconcile the loaded trial balance to the legacy trial balance to the penny before anyone transacts. The conversion journal is the audit trail for where the balances came from.\"\n\nTip: Load as a balanced journal and tie to the legacy trial balance.",
"D",
"S",
null,
{
"f": [
"Why load balances as a journal rather than direct balances?",
"It keeps a reviewable, reversible audit trail."
]
}
],
[
"COA Mapping",
"How do you map a legacy chart of accounts to the new Fusion COA?",
"**Why they ask:** the hardest GL task.\n\n**Answer:**\n\"I build a crosswalk from each legacy account to the new segment combination, working with finance on one-to-many and many-to-one cases. Many-to-one loses detail, so I confirm the business accepts it. I validate every legacy value maps to a valid, enabled Fusion combination before loading balances.\"\n\nTip: A validated crosswalk, with finance owning the judgment calls.",
"D",
"S",
null,
{
"f": [
"What is the risk in a many-to-one mapping?",
"Detail is permanently merged and can't be split later."
]
}
],
[
"Cross-Validation",
"Cross-validation rules are rejecting your balance load. How do you handle it?",
"**Why they ask:** real GL load issue.\n\n**Answer:**\n\"First I check whether the rejected combinations are genuinely invalid — sometimes the conversion exposes legacy combinations the business doesn't want anymore. If they are legitimately needed, I correct the mapping. If CVRs are blocking valid historical combinations, I may load with controlled timing and re-enable rules, with finance sign-off, never silently bypassing a control.\"\n\nTip: Decide if the combination is wrong or the rule is too tight.",
"D",
"S",
null,
{
"f": [
"Why not just disable all CVRs for the load?",
"It can create invalid combinations that break future postings."
]
}
],
[
"ID Mapping",
"How do you keep a cross-reference between legacy and Fusion IDs?",
"**Why they ask:** traceability.\n\n**Answer:**\n\"I maintain a mapping table of legacy key to new Fusion identifier for each object — supplier, customer, item. It lets me load dependent objects correctly, reconcile, and answer 'where did this come from' after go-live. I often store the legacy id in a reference field on the record so it's visible in Fusion.\"\n\nTip: Keep a legacy-to-new key map for every object.",
"D",
"M",
null,
{
"f": [
"Where can you store the legacy id on the Fusion record?",
"In a descriptive flexfield or a reference/source field."
]
}
],
[
"Dependencies",
"Why does load order matter, and what breaks if you get it wrong?",
"**Why they ask:** sequencing.\n\n**Answer:**\n\"Objects depend on their masters: suppliers before AP invoices, customers before AR, items before POs and inventory, COA and ledgers before balances. Load an invoice before its supplier exists and it rejects. The sequence is a dependency graph, and I load masters fully and reconcile them before any transactions that reference them.\"\n\nTip: Masters first, transactions after, reconciled in between.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What do you reconcile before loading transactions?",
"That all referenced masters loaded and match counts."
]
}
],
[
"Partial Payments",
"How do you convert an invoice that is partially paid in legacy?",
"**Why they ask:** open-item accuracy.\n\n**Answer:**\n\"I convert only the remaining open balance, not the original gross, so the new system shows what is actually still owed. The paid portion stays in legacy history. I reconcile converted open AP to the legacy aging so total payables matches exactly at cutover.\"\n\nTip: Convert the open balance, reconcile to the aging.",
"D",
"S",
null,
{
"f": [
"Why not convert the gross and the payment?",
"It re-creates closed history you intentionally left behind."
]
}
],
[
"Multi-Currency",
"How do you handle multi-currency open items at cutover?",
"**Why they ask:** FX accuracy.\n\n**Answer:**\n\"I convert foreign-currency open items with their original entered amount and the correct conversion rate so the accounted amount matches legacy. At or just after cutover, finance may run revaluation. I reconcile both entered and accounted amounts, because a right entered amount with a wrong rate still misstates the ledger.\"\n\nTip: Reconcile both entered and accounted amounts.",
"D",
"S",
null,
{
"f": [
"What causes small FX differences on load?",
"Rounding and rate-date mismatches between systems."
]
}
],
[
"Dry Run Cutover",
"How does a mock conversion rehearse the actual cutover?",
"**Why they ask:** cutover readiness.\n\n**Answer:**\n\"Each mock runs the full load sequence against a production-like environment, timed, so I learn the real duration, find errors, and refine the runbook. By the final mock the loads should run clean within the cutover window with known timings. A mock isn't just data quality — it's a rehearsal of the schedule.\"\n\nTip: Mocks prove timing and the runbook, not just data.",
"D",
"M",
null,
{
"t": 1,
"f": [
"How many mocks are typical?",
"Usually three to four, each cleaner and faster than the last."
]
}
],
[
"Cutover Window",
"How do you fit all loads into a limited cutover weekend?",
"**Why they ask:** execution.\n\n**Answer:**\n\"I know each load's duration from mocks, run independent objects in parallel, sequence the dependent ones tightly, and build in checkpoints with go/no-go decisions. If something slips, the runbook says what can be deferred versus what blocks go-live. I never discover timings for the first time on the real weekend.\"\n\nTip: Parallelize independent loads, checkpoint the dependent ones.",
"D",
"S",
null,
{
"f": [
"What goes at the end of the cutover?",
"Final reconciliation and the business data sign-off before go-live."
]
}
],
[
"Legacy Freeze",
"Why and how do you freeze the legacy system before extraction?",
"**Why they ask:** data consistency.\n\n**Answer:**\n\"I freeze legacy so the extract is a stable point-in-time snapshot — otherwise balances move while I load and reconciliation never ties. I agree a cut-off time, stop transactions, take the final extract, and reconcile the legacy trial balance at that instant. Any late legacy activity has to be handled as a manual post-cutover entry.\"\n\nTip: A stable snapshot is what makes reconciliation possible.",
"D",
"M",
null,
{
"f": [
"What if a transaction hits legacy after the freeze?",
"Handle it as a documented manual entry in the new system."
]
}
],
[
"Data Sign-off",
"Who signs off that converted data is correct, and on what basis?",
"**Why they ask:** accountability.\n\n**Answer:**\n\"The business data owners — finance for balances and open AP/AR, procurement for suppliers and POs — sign off against reconciliation reports and a sample review in UAT. IT proves the load was complete and accurate; the business confirms it reflects reality. I never let a conversion go live on IT's say-so alone.\"\n\nTip: Business owners sign off, backed by reconciliation.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Why can't IT sign off data correctness alone?",
"IT can prove completeness, not business accuracy."
]
}
],
[
"Cleansing Tools",
"What approaches do you use to cleanse and dedupe master data before loading?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Profiling to find nulls, bad formats and duplicates; dedup logic on name, tax id and address for suppliers and customers; and standardizing values like country and currency codes. I do this in the extract and staging layer, not after loading, because fixing duplicates in Fusion after go-live is painful. The business owns the merge decisions.\"\n\nTip: Cleanse in staging; merge decisions belong to the business.",
"D",
"M",
null,
{
"f": [
"Why dedupe suppliers before loading?",
"Duplicate suppliers split spend and cause duplicate payments."
]
}
],
[
"Sensitive Data",
"How do you protect supplier and employee bank details during migration?",
"**Why they ask:** data protection.\n\n**Answer:**\n\"I treat bank accounts and personal data as restricted: encrypt files at rest and in transit, limit who can see the staging data, mask it in non-production copies, and purge working files after cutover. Migration staging is a classic place sensitive data leaks, so access is tight and logged.\"\n\nTip: Encrypt, mask in non-prod, and purge staging after.",
"D",
"S",
null,
{
"f": [
"Why mask bank data in test environments?",
"Test pods are widely accessible and often refreshed with real data."
]
}
],
[
"Incremental Delta",
"Between the final mock and cutover, legacy keeps changing. How do you handle the delta?",
"**Why they ask:** real timing problem.\n\n**Answer:**\n\"The cutover load uses a fresh extract at the freeze, so it already includes the latest data — mocks are rehearsals, not the data that goes live. Where a staged early load is unavoidable, I run a delta load of only changes since the staged extract, reconciled again. I don't assume mock data is production data.\"\n\nTip: Cutover uses a fresh frozen extract, not the mock's data.",
"D",
"S",
null,
{
"f": [
"Why re-extract at cutover rather than reuse the mock extract?",
"The mock data is stale by the time you go live."
]
}
],
[
"UAT Validation",
"How do you validate converted data in UAT beyond counts?",
"**Why they ask:** functional correctness.\n\n**Answer:**\n\"Counts and amounts prove completeness; UAT proves usability. Users transact on converted data — pay a converted invoice, receive against a converted PO, run a trial balance — to confirm the records behave, not just exist. A supplier can load with the right total but a wrong payment term that breaks the first real payment.\"\n\nTip: Transact on converted data, don't just count it.",
"D",
"M",
null,
{
"f": [
"Give an example of data that counts right but behaves wrong.",
"A supplier with a wrong payment term or site assignment."
]
}
],
[
"Items Conversion",
"What is tricky about converting items into Product Information Management?",
"**Why they ask:** SCM depth.\n\n**Answer:**\n\"Items carry a lot: item class, attributes, organization assignments, categories, UOM, and status. You must load the item master then assign it to the right inventory organizations, and get category and attribute mapping right or downstream SCM processes misbehave. Deciding which legacy items are still active is as important as loading them.\"\n\nTip: Load item then org assignments; prune dead items first.",
"D",
"S",
null,
{
"f": [
"Why assign items to organizations separately?",
"An item must be enabled in each org that transacts it."
]
}
],
[
"Hierarchies",
"How do you convert account or organization hierarchies?",
"**Why they ask:** structure matters for reporting.\n\n**Answer:**\n\"Hierarchies load as trees and tree versions over the loaded value sets, and must be flattened and audited so reporting rolls up correctly. I validate the hierarchy after load — every value parented once, no orphans or loops — because a broken tree quietly breaks financial reports even when balances are right.\"\n\nTip: Audit the tree for orphans and loops after loading.",
"D",
"S",
null,
{
"f": [
"What step is easy to forget with trees?",
"Flattening and publishing the active tree version."
]
}
],
[
"Automation",
"How do you make conversions repeatable across multiple mock cycles?",
"**Why they ask:** efficiency.\n\n**Answer:**\n\"I script the whole pipeline — extract, transform to FBDI format, upload, import, pull error reports, and reconcile — so each mock is a button-push, not manual steps. Automation removes human error between cycles and lets me focus on genuine data issues. By the final mock the run is fully scripted and timed.\"\n\nTip: Script extract-to-reconcile so each mock is identical.",
"D",
"M",
null,
{
"f": [
"What should automation produce every run?",
"The same reconciliation report, comparable across cycles."
]
}
],
[
"Go/No-Go",
"What are your data go/no-go criteria at cutover?",
"**Why they ask:** decision discipline.\n\n**Answer:**\n\"Reconciliation ties within agreed tolerance, no open critical defects, all mandatory objects loaded and business-signed-off, and the loads completed in the window. If a non-critical object fails, we may go with a documented follow-up; if balances don't tie, that's a no-go. The criteria are agreed in advance so the call isn't made on emotion at 2 a.m.\"\n\nTip: Agree criteria before the weekend, decide against them.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What single failure is always a no-go?",
"GL balances not reconciling to legacy."
]
}
],
[
"Rollback",
"What is your rollback plan if a conversion goes badly wrong at cutover?",
"**Why they ask:** risk management.\n\n**Answer:**\n\"Legacy stays frozen but intact as the fallback until go-live is confirmed stable, so if data is unrecoverable we can postpone and reschedule rather than operate on bad data. In Fusion I can reverse a conversion journal or purge an object and reload within the window. The real rollback is not committing the business to a broken system.\"\n\nTip: Keep legacy as the fallback until go-live is proven.",
"D",
"S",
null,
{
"f": [
"Why keep legacy available after go-live?",
"For fallback and for historical lookups you didn't convert."
]
}
],
[
"Attachments",
"How do you handle converting document attachments like scanned invoices?",
"**Why they ask:** scope edge case.\n\n**Answer:**\n\"Attachments are usually out of scope for bulk conversion because of volume and effort; most programs keep them accessible in legacy or a content archive and link by reference. If the business truly needs them in Fusion, they load into content management tied to the record, but I challenge the requirement first — it's often a 'nice to have' that costs a lot.\"\n\nTip: Challenge attachment conversion; archive and link is usually enough.",
"B",
"M",
null,
{
"f": [
"Why is bulk attachment conversion costly?",
"High volume, large storage, and fragile record linking."
]
}
],
[
"Status Reporting",
"How do you report conversion readiness to the steering committee?",
"**Why they ask:** leadership communication.\n\n**Answer:**\n\"A simple dashboard per object: load status, reconciliation result, open defects, and sign-off state, trending across mocks. Leaders want to know are we on track for a clean cutover, not row-level detail. I flag risks early — a supplier dedup still unresolved two weeks out is a steering-committee item.\"\n\nTip: Object-level readiness and trend, not row detail.",
"B",
"M",
null,
{
"f": [
"What trend reassures a steering committee most?",
"Fewer errors and faster loads across successive mocks."
]
}
],
[
"Why Lead",
"What makes a good data migration lead versus a good developer?",
"**Why they ask:** role fit.\n\n**Answer:**\n\"A developer loads an object well; a lead owns the whole data outcome — scope, sequence, reconciliation framework, business sign-off and cutover timing. It's as much coordination and judgment as technical: knowing what not to convert, who must sign off, and when to call no-go. The reconciliation discipline is what separates a clean go-live from a painful one.\"\n\nTip: The lead owns the outcome and the no-go call.",
"B",
"S",
null,
{
"f": [
"What is the lead's most underrated skill?",
"Getting the business to own data quality and sign-off."
]
}
]
]);
