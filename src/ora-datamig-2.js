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
