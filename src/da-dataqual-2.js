// da-dataqual — deepen
QB["da-dataqual"] = (QB["da-dataqual"] || []).concat([
[
"Monitoring",
"How do you monitor data reliability?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Track freshness, volume, schema changes, distributions and lineage with automated checks and alerts, using tools like dbt tests or observability platforms.\"\n\nTip: Freshness and volume.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is data observability?",
"Monitoring data health across pipelines like application monitoring."
]
}
],
[
"Incidents",
"How do you handle a data incident?",
"**Why they ask:** incident response.\n\n**Answer:**\n\"Detect, assess impact on dashboards and users, communicate, fix the root cause, backfill data and do a post-mortem.\"\n\nTip: Communicate impact.",
"B",
"M",
null,
{
"f": [
"What is a data SLA?",
"An agreement on data freshness and quality."
]
}
],
[
"Contracts",
"What are data contracts?",
"**Why they ask:** prevention.\n\n**Answer:**\n\"Agreements between data producers and consumers on schema and quality, enforced in pipelines to stop breaking changes.\"\n\nTip: Producer ownership.",
"D",
"M",
null,
{
"f": [
"Why do data contracts help?",
"They catch breaking changes before they hit consumers."
]
}
],
[
"Culture",
"How do you get engineers to care about data quality?",
"**Why they ask:** culture.\n\n**Answer:**\n\"Show business impact, make checks easy, assign ownership and include data quality in definitions of done.\"\n\nTip: Ownership.",
"B",
"M",
null,
{
"f": [
"Who should own data quality?",
"The teams producing the data, with support from data teams."
]
}
]
]);
