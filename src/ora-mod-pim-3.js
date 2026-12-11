// Product Hub — part 3
QB["ora-mod-pim"] = (QB["ora-mod-pim"] || []).concat([
[
"UOM",
"How do units of measure and conversions work for items?",
"**Why they ask:** basic data.\n\n**Answer:**\n\"Each item has a primary UOM, and conversions define how other UOMs relate, like a box holds 12 each. Conversions can be standard, item-specific or between classes. Wrong conversions cause purchasing and inventory errors, so I validate them during item setup.\"\n\nTip: Item-specific conversions override standard ones.",
"B",
"E",
null,
{
"f": [
"What is a UOM class?",
"A group of related units, like quantity or weight, with a base unit."
]
}
],
[
"Lot and Serial",
"When do you enable lot or serial control on items?",
"**Why they ask:** traceability.\n\n**Answer:**\n\"Lot control for batches that need traceability, like pharma, food or chemicals, often with expiry dates. Serial control for individual units like equipment or devices. These are set at item creation, because changing them later with on-hand quantities is hard.\"\n\nTip: Decide before transactions exist.",
"B",
"M",
null,
{
"f": [
"Why is changing lot control later hard?",
"Existing on-hand and transactions don't have lot data, so changes need cleanup."
]
}
],
[
"Regulatory",
"How do you manage regulatory data like hazardous classifications on items?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"Use extensible attribute groups for regulatory data, like UN numbers, hazard class and country restrictions, owned by the regulatory team through NIR definition steps. Validation rules ensure required data is complete before items can be shipped or sold.\"\n\nTip: Ownership by regulatory team.",
"D",
"M",
null,
{
"f": [
"How does hazardous data reach shipping?",
"Through item attributes used by shipping documents and carrier integrations."
]
}
],
[
"Packaging",
"How do you model pack hierarchies like each, case and pallet?",
"**Why they ask:** logistics data.\n\n**Answer:**\n\"Use pack items or trading partner items with GTINs at each level, plus UOM conversions and dimensions. This supports barcode scanning, warehouse slotting and retail compliance.\"\n\nTip: Mention GTINs.",
"D",
"M",
null,
{
"f": [
"What is a GTIN?",
"A global trade item number used on barcodes for products and packs."
]
}
],
[
"Trading Partner Items",
"What are trading partner items and cross-references?",
"**Why they ask:** integration data.\n\n**Answer:**\n\"They map your item numbers to customer, supplier or manufacturer part numbers. This lets orders and invoices use partner numbers while Fusion uses internal items, and supports buying the same item from several manufacturers.\"\n\nTip: Useful for EDI.",
"B",
"M",
null,
{
"f": [
"Where are manufacturer part numbers used?",
"In purchasing and receiving to buy approved manufacturer parts."
]
}
],
[
"Item Import",
"How do you mass load or update items?",
"**Why they ask:** data operations.\n\n**Answer:**\n\"Use the item import FBDI template or spreadsheet import into an item batch, review errors, then process. For updates, include only changed attributes. Large loads are split into batches and tested in a lower environment first.\"\n\nTip: Batches and testing.",
"B",
"M",
null,
{
"f": [
"What causes most import errors?",
"Missing required attributes, wrong item class or invalid values."
]
}
],
[
"Governance",
"Who should own the item master in an organization?",
"**Why they ask:** operating model.\n\n**Answer:**\n\"A central master data team owns standards and approvals, with data owners for each attribute group from engineering, procurement, costing and regulatory. Clear RACI and SLAs keep items created quickly without losing control.\"\n\nTip: Central standards, distributed ownership.",
"B",
"S",
null,
{
"f": [
"What SLA is typical for new item creation?",
"Often one to three business days, depending on complexity."
]
}
]
]);
