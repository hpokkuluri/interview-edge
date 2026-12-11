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
