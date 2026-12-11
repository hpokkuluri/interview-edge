// Order Management — part 3
QB["ora-mod-om"] = (QB["ora-mod-om"] || []).concat([
[
"Returns",
"How are returns accounted across OM, inventory and AR?",
"**Why they ask:** finance flow.\n\n**Answer:**\n\"The return order receives goods back into inventory at cost, reversing COGS, and creates a credit memo in AR for the customer, reversing revenue and the receivable. Revenue Management also adjusts the contract if used.\"\n\nTip: Three modules, one return.",
"B",
"M",
null,
{
"f": [
"What if returned goods are damaged?",
"Receive them into a damaged subinventory and scrap or rework them."
]
}
],
[
"Drop Ship Accounting",
"What accounting happens in a drop shipment?",
"**Why they ask:** finance flow.\n\n**Answer:**\n\"A purchase order goes to the supplier, who ships directly to the customer. When the supplier confirms shipment, Fusion creates a logical receipt and logical sales issue, recognizing cost, and billing creates the AR invoice. Inventory is never physically touched.\"\n\nTip: Logical receipts and issues.",
"D",
"M",
null,
{
"f": [
"Why use logical transactions?",
"To record cost and ownership changes without physical inventory movement."
]
}
],
[
"Holds",
"What is the difference between a hold and a processing constraint?",
"**Why they ask:** control concepts.\n\n**Answer:**\n\"A hold stops an order or line from moving forward until released, like credit or compliance holds. A processing constraint stops users from making certain changes, like changing quantity after shipping.\"\n\nTip: Hold stops progress; constraint stops changes.",
"B",
"M",
null,
{
"f": [
"Who can release holds?",
"Users with the right role, often credit or compliance teams."
]
}
],
[
"Subscriptions",
"How does Fusion handle subscription orders?",
"**Why they ask:** modern business models.\n\n**Answer:**\n\"Subscription Management handles recurring billing, renewals, upgrades and usage, and integrates with Order Management, Receivables and Revenue Management. Order Management can capture the initial sale; subscriptions then bill on schedules.\"\n\nTip: Mention renewals and usage billing.",
"D",
"M",
null,
{
"f": [
"How is revenue recognized for subscriptions?",
"Usually ratably over the subscription period."
]
}
],
[
"Tax",
"How is tax calculated on sales orders?",
"**Why they ask:** tax flow.\n\n**Answer:**\n\"Fusion Tax or a partner engine calculates estimated tax on the order using ship-to, item tax classification and customer exemptions. Final tax is calculated on the AR invoice. Accurate item and customer tax data is key.\"\n\nTip: Estimated on order, final on invoice.",
"B",
"M",
null,
{
"f": [
"Why might tax on the order differ from the invoice?",
"Changes in address, dates or exemptions between order and invoice."
]
}
],
[
"Pricing Approvals",
"How do you control manual price overrides?",
"**Why they ask:** margin control.\n\n**Answer:**\n\"Restrict manual price adjustments by role, set limits, require reasons, and use approval rules for discounts beyond thresholds. Reporting on overrides helps sales and finance review margin leakage.\"\n\nTip: Mention margin leakage.",
"D",
"M",
null,
{
"f": [
"Where do you see override history?",
"On the order line's price breakdown and audit reports."
]
}
]
]);
