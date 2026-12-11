// Cost Management — part 3
QB["ora-mod-cst"] = (QB["ora-mod-cst"] || []).concat([
[
"Valuation",
"What is the difference between valuation and costing method?",
"**Why they ask:** costing vocabulary.\n\n**Answer:**\n\"The costing method decides how unit cost is calculated — standard, average or actual. Valuation decides where cost is held — at cost organization, inventory organization or subinventory level, through valuation structures. Together they decide what the inventory value is and at what level it's tracked.\"\n\nTip: Method is how; valuation is where.",
"B",
"M",
null,
{
"f": [
"Why value at a lower level?",
"When different locations need different costs, like consigned or quarantined stock."
]
}
],
[
"Consigned Inventory",
"How is supplier consigned inventory costed?",
"**Why they ask:** special inventory.\n\n**Answer:**\n\"Consigned stock is owned by the supplier until consumed, so it's not valued in inventory at receipt. When it's consumed or ownership changes, Fusion creates a transfer of ownership, values the inventory and creates the liability, usually invoiced through consumption advice.\"\n\nTip: Ownership change triggers valuation.",
"D",
"M",
null,
{
"f": [
"What is consumption advice?",
"A document summarizing consumed consigned goods, used to invoice and pay the supplier."
]
}
]
]);
