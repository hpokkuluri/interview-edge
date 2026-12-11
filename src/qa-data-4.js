// qa-data — top-up
QB["qa-data"] = (QB["qa-data"] || []).concat([
[
"Reconciliation",
"How do you reconcile source and target data in ETL testing?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Compare row counts, sums of key numeric fields, and sample records between source and target, with SQL or tools. Differences are investigated by transformation step.\"\n\nTip: Counts and sums.",
"B",
"M",
null,
{
"f": [
"What is a checksum test?",
"Comparing aggregated values to detect differences."
]
}
],
[
"Data Quality",
"Which data quality checks do you automate?",
"**Why they ask:** automation.\n\n**Answer:**\n\"Nulls in required fields, duplicates, referential integrity, valid ranges and formats, and freshness. Tools like Great Expectations or dbt tests help.\"\n\nTip: Mention dbt tests.",
"B",
"M",
null,
{
"f": [
"What is freshness?",
"Whether data is updated as often as expected."
]
}
]
]);
