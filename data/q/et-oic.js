// et-oic — generated from src/et-oic-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Oracle Integration Cloud (OIC) Developer
QB["et-oic"] = (QB["et-oic"] || []).concat([
[
"Role Overview",
"Tell me about your Oracle Integration Cloud experience.",
"**Why they ask:** sets context.\n\n**Answer:**\n\"I've built OIC integrations between Fusion ERP and banks, CRM, payroll and legacy systems: scheduled FBDI loads, real-time REST services, file-based integrations over SFTP, and event-driven flows from Fusion business events. I handle error handling, monitoring and deployments across environments.\"\n\nTip: Give integration count and patterns.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What was your most complex integration?",
"Describe sources, volume, pattern and how you handled errors."
]
}
],
[
"Patterns",
"What integration patterns does OIC support?",
"**Why they ask:** design basics.\n\n**Answer:**\n\"App-driven orchestration triggered by an event or request, scheduled orchestration for batch jobs, file transfer, publish-subscribe with events, and synchronous request-response. The pattern depends on timing, volume and source.\"\n\nTip: Match pattern to timing and volume.",
"B",
"M",
null,
{
"f": [
"When do you choose scheduled over app-driven?",
"For batch loads at set times, like nightly file imports."
]
}
],
[
"Adapters",
"Which OIC adapters have you used?",
"**Why they ask:** tooling.\n\n**Answer:**\n\"The ERP Cloud adapter for FBDI imports, REST and SOAP calls and business events; the REST adapter for external APIs; FTP for files; database adapters through connectivity agent; and SaaS adapters like Salesforce.\"\n\nTip: ERP adapter capabilities.",
"B",
"M",
null,
{
"f": [
"What is the connectivity agent?",
"An on-premises agent letting OIC reach systems behind the firewall."
]
}
],
[
"FBDI",
"How do you load data into Fusion with FBDI through OIC?",
"**Why they ask:** common pattern.\n\n**Answer:**\n\"Build the CSV in the FBDI format, zip it, use the ERP Cloud adapter's import bulk data operation to upload to UCM and run the load and import jobs, then use a callback to get the job status and report errors.\"\n\nTip: Use callbacks.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Why use a callback instead of polling?",
"Fusion notifies OIC when the job finishes, which is more efficient."
]
}
],
[
"Business Events",
"How do you use Fusion business events?",
"**Why they ask:** event-driven design.\n\n**Answer:**\n\"Subscribe in OIC with the ERP Cloud adapter to events like invoice approved or supplier created, receive the payload, enrich with REST calls if needed, and send to the target system. Events enable near real-time integration.\"\n\nTip: Near real-time.",
"D",
"M",
null,
{
"f": [
"Do you need to enable events in Fusion?",
"Yes, some events must be enabled in setup."
]
}
],
[
"Error Handling",
"How do you design error handling in OIC?",
"**Why they ask:** reliability.\n\n**Answer:**\n\"Use scope-level fault handlers, log meaningful errors with business keys, send notifications to the support team, and support resubmission. For bulk loads, capture rejected records and send an error report back to the source owner.\"\n\nTip: Business keys in logs.",
"D",
"M",
null,
{
"f": [
"What is resubmission?",
"Running a failed instance again after fixing the cause."
]
}
],
[
"Mapping",
"How do you handle data transformations?",
"**Why they ask:** mapping skill.\n\n**Answer:**\n\"Use the visual mapper with XSLT functions, lookups for value translations like codes between systems, and JavaScript libraries for complex logic. Keep lookups maintainable by the business where possible.\"\n\nTip: Lookups for code translations.",
"B",
"M",
null,
{
"f": [
"What is a lookup in OIC?",
"A table that maps values between systems, like country codes."
]
}
],
[
"Security",
"How do you secure integrations?",
"**Why they ask:** security.\n\n**Answer:**\n\"Use OAuth or certificates rather than basic auth where possible, store credentials in connections, restrict integration user roles in Fusion, encrypt files with PGP, and avoid logging sensitive data.\"\n\nTip: Least-privilege integration user.",
"D",
"M",
null,
{
"f": [
"Why encrypt files with PGP?",
"To protect sensitive data like bank details in transit and at rest."
]
}
],
[
"Performance",
"How do you handle large volumes in OIC?",
"**Why they ask:** scale.\n\n**Answer:**\n\"Use bulk patterns like FBDI rather than record-by-record APIs, process files in stages, use parallel processing carefully, and respect Fusion API limits. Monitor message size limits.\"\n\nTip: Bulk over row-by-row.",
"D",
"S",
null,
{
"f": [
"What happens if you call Fusion REST APIs too fast?",
"You may hit throttling limits and get errors."
]
}
],
[
"Deployment",
"How do you move integrations between environments?",
"**Why they ask:** DevOps.\n\n**Answer:**\n\"Export and import integration archives or packages, update connection details per environment, and use version control and naming standards. Some teams use the OIC REST APIs and CI/CD pipelines.\"\n\nTip: Connections differ per environment.",
"B",
"M",
null,
{
"f": [
"How do you version integrations?",
"With version numbers in OIC and source control for exported archives."
]
}
],
[
"Monitoring",
"How do you monitor integrations in production?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Use the OIC monitoring dashboards, tracking instances, errors and runtimes, plus alerts by email or Slack. Reconciliation reports confirm records sent equal records loaded.\"\n\nTip: Reconcile counts.",
"B",
"M",
null,
{
"f": [
"What would you alert on?",
"Failures, long runtimes and missing scheduled runs."
]
}
],
[
"Scenario",
"An integration started failing after the Fusion quarterly update. What do you do?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Check the error details, release notes for API or payload changes, test the call in Postman, update the mapping or adapter configuration, and retest. Then add the integration to the pre-update regression list.\"\n\nTip: Regression before each update.",
"D",
"M",
null,
{
"f": [
"How do you prevent this?",
"Test integrations in the test pod when it gets the update first."
]
}
],
[
"REST APIs",
"How do you call Fusion REST APIs?",
"**Why they ask:** API skill.\n\n**Answer:**\n\"Use the REST resource endpoints with the right version, query parameters for filters and fields, pagination for large results, and a user with the right roles. For writes, follow the resource's payload structure and handle errors.\"\n\nTip: Pagination and fields.",
"B",
"M",
null,
{
"f": [
"What is the 'fields' parameter?",
"It limits returned attributes, improving performance."
]
}
],
[
"Why OIC",
"Why do you enjoy integration work?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"Integrations connect business processes end to end; when they work, users don't notice, and when they fail, everything stops. I like designing reliable flows and solving data problems between systems.\"\n\nTip: Reliability focus.",
"B",
"E",
null,
{
"f": [
"What makes a great integration developer?",
"Attention to data, error handling and clear documentation."
]
}
]
]);

// OIC Developer — part 2
QB["et-oic"] = (QB["et-oic"] || []).concat([
[
"Design",
"How do you decide between REST APIs and FBDI for loading data into Fusion?",
"**Why they ask:** core design choice.\n\n**Answer:**\n\"REST for low-volume, real-time needs like creating one supplier when it's approved elsewhere. FBDI for high-volume batch loads like thousands of journals or invoices. FBDI is faster and less likely to hit API limits for bulk data; REST gives immediate feedback per record.\"\n\nTip: Volume and timing decide.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What about HDL?",
"HCM Data Loader is the bulk option for HCM data."
]
}
],
[
"Design",
"How do you design an integration for supplier invoices from a third-party OCR tool?",
"**Why they ask:** practical design.\n\n**Answer:**\n\"The OCR tool drops a file or calls an API; OIC maps fields to the Payables invoice import format, validates suppliers and POs using lookups or REST queries, loads through FBDI with a callback, and sends rejections back to the AP team with reasons.\"\n\nTip: Send rejections back with reasons.",
"D",
"S",
null,
{
"t": 1,
"f": [
"How do you avoid duplicate invoices?",
"Check supplier, invoice number and amount before loading and rely on Payables duplicate checks."
]
}
],
[
"Bank Integration",
"How do you integrate bank statements and payment files with OIC?",
"**Why they ask:** finance integrations.\n\n**Answer:**\n\"For payments, OIC picks up payment files from Fusion, encrypts them and sends them by SFTP or API to the bank, then returns acknowledgments. For statements, OIC gets files from the bank and loads them into Cash Management. Security and monitoring are critical.\"\n\nTip: Encrypt and monitor.",
"D",
"M",
null,
{
"f": [
"What is a common failure point?",
"Expired certificates or keys at the bank connection."
]
}
],
[
"Orchestration",
"What is the difference between basic routing and orchestration integrations?",
"**Why they ask:** OIC concepts.\n\n**Answer:**\n\"Basic routing maps one request to one target with little logic. Orchestration allows multiple steps, loops, conditions, parallel calls and fault handling. Most enterprise integrations use orchestration.\"\n\nTip: Orchestration for logic.",
"B",
"M",
null,
{
"f": [
"When is basic routing enough?",
"For simple one-to-one pass-through mappings."
]
}
],
[
"Process Automation",
"How does OIC Process Automation fit with integrations?",
"**Why they ask:** platform scope.\n\n**Answer:**\n\"Process Automation handles human workflows and approvals, like a supplier onboarding form with review steps, while integrations move data between systems. Together they support end-to-end processes.\"\n\nTip: People plus systems.",
"D",
"M",
null,
{
"f": [
"Give an example of combining them.",
"An onboarding form approved in Process Automation, then OIC creates the supplier in Fusion."
]
}
],
[
"Testing",
"How do you test an OIC integration?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Unit test each step with sample payloads, test error paths, test with realistic volumes, and do end-to-end testing with business users checking results in target systems. Keep test data and results.\"\n\nTip: Test error paths too.",
"B",
"M",
null,
{
"f": [
"What tool helps test REST calls?",
"Postman or similar tools for calling APIs directly."
]
}
]
]);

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
