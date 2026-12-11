// et-oic — deepen
QB["et-oic"] = (QB["et-oic"] || []).concat([
[
"Connections",
"How do you configure an ERP Cloud connection in OIC?",
"**Why they ask:** setup.\n\n**Answer:**\n\"Provide the Fusion URL, security policy like basic auth or OAuth, and an integration user with roles for the services used. Test the connection and keep credentials per environment.\"\n\nTip: Least-privilege user.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which role does the integration user need?",
"Roles for the specific services, like Integration Specialist and object-level roles."
]
}
],
[
"Scheduling",
"How do you schedule integrations?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Use OIC schedules with simple or iCal rules, avoid overlapping runs, and pass parameters like last run time for incremental loads.\"\n\nTip: Incremental with last run time.",
"B",
"M",
null,
{
"f": [
"What is a schedule parameter?",
"A value stored between runs, like the last successful timestamp."
]
}
],
[
"Files",
"How do you handle large files in OIC?",
"**Why they ask:** file handling.\n\n**Answer:**\n\"Use stage file actions to read in segments, process records in chunks, and write outputs incrementally to avoid memory limits.\"\n\nTip: Read in segments.",
"D",
"M",
null,
{
"f": [
"What is the stage file action?",
"An OIC action for reading, writing, zipping and transforming files."
]
}
],
[
"Idempotency",
"How do you avoid duplicate records when an integration reruns?",
"**Why they ask:** reliability.\n\n**Answer:**\n\"Check if the record already exists using a key before creating it, use upsert operations, and track processed IDs.\"\n\nTip: Idempotent design.",
"D",
"S",
null,
{
"f": [
"What is idempotency?",
"Running the same operation more than once produces the same result."
]
}
],
[
"Callbacks",
"How do you set up FBDI callbacks?",
"**Why they ask:** ERP integration.\n\n**Answer:**\n\"Use the ERP adapter's import bulk data operation with callback enabled, create an app-driven integration to receive the callback, and parse job status and output files for errors.\"\n\nTip: Separate callback integration.",
"D",
"M",
null,
{
"f": [
"What does the callback contain?",
"Job statuses and links to output and log files."
]
}
],
[
"Documentation",
"What do you document for each integration?",
"**Why they ask:** support.\n\n**Answer:**\n\"Purpose, source and target, trigger and schedule, mappings, error handling, contacts and runbook steps for common failures.\"\n\nTip: Runbook steps.",
"B",
"E",
null,
{
"f": [
"Who uses the documentation?",
"Support teams and future developers."
]
}
]
]);
