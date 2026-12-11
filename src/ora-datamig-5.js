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
