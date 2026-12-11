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
