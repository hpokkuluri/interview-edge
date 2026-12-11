// et-oic — deepen
QB["et-oic"] = (QB["et-oic"] || []).concat([
[
"Monitoring",
"An integration silently stopped sending data. How do you catch that?",
"**Why they ask:** reliability.\n\n**Answer:**\n\"Add scheduled checks that compare expected and actual record counts, alert on missing runs, and track last successful runtime per integration.\"\n\nTip: Alert on absence.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What is a heartbeat check?",
"A scheduled test confirming the integration ran and processed data."
]
}
],
[
"Large Payloads",
"How do you handle very large JSON payloads?",
"**Why they ask:** performance.\n\n**Answer:**\n\"Stream or stage files, paginate REST calls and split processing into chunks.\"\n\nTip: Pagination.",
"D",
"M",
null,
{
"f": [
"What is pagination in Fusion REST?",
"Using limit and offset parameters to fetch results in pages."
]
}
],
[
"Versioning",
"How do you change a live integration safely?",
"**Why they ask:** change management.\n\n**Answer:**\n\"Create a new version, test in lower environments, deactivate the old version and activate the new one in a planned window, keeping rollback ready.\"\n\nTip: Rollback ready.",
"B",
"M",
null,
{
"f": [
"Can two versions run at once?",
"Generally only one version of an integration is active at a time."
]
}
],
[
"Agents",
"How does OIC work with AI agents?",
"**Why they ask:** modern use.\n\n**Answer:**\n\"Integrations can be exposed as tools for AI agents, letting agents call business processes safely with defined inputs and permissions.\"\n\nTip: Defined inputs.",
"D",
"M",
null,
{
"f": [
"Why control agent access to integrations?",
"To prevent unintended actions in business systems."
]
}
]
]);
