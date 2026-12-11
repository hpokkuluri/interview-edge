// et-reports — deepen
QB["et-reports"] = (QB["et-reports"] || []).concat([
[
"Data Models",
"How do you design reusable BIP data models?",
"**Why they ask:** design.\n\n**Answer:**\n\"Parameterize filters, keep SQL clean and commented, use bind variables, separate data model from layouts, and reuse data models for several reports.\"\n\nTip: Reuse.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What is a bind variable?",
"A parameter placeholder in SQL filled at run time."
]
}
],
[
"Layouts",
"Which BIP layout types do you use?",
"**Why they ask:** formatting.\n\n**Answer:**\n\"RTF templates in Word for documents, Excel templates for spreadsheets, and eText for fixed-format files like bank payments.\"\n\nTip: eText for bank files.",
"B",
"M",
null,
{
"f": [
"What is eText?",
"A BIP template type for fixed-width or delimited files."
]
}
],
[
"OTBI Tips",
"What are common OTBI mistakes?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Joining unrelated subject areas, missing filters on period or ledger, misunderstanding measures that aggregate, and not testing with real security roles.\"\n\nTip: Test with real roles.",
"B",
"M",
null,
{
"f": [
"What is a cross-subject area query?",
"An analysis using columns from multiple subject areas, which needs common dimensions."
]
}
],
[
"Alerts",
"Can you create alerts from reports?",
"**Why they ask:** proactive reporting.\n\n**Answer:**\n\"Yes, OTBI agents can run analyses on schedules and send results when conditions are met, like invoices on hold over 30 days.\"\n\nTip: Agents.",
"B",
"M",
null,
{
"f": [
"What is an OTBI agent?",
"A scheduled job that delivers analysis results or alerts."
]
}
]
]);
