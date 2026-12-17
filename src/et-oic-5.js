// et-oic — top-up to 50+ (distinct from parts 1-4)
QB["et-oic"] = (QB["et-oic"] || []).concat([
[
"OIC 3",
"What changed moving from OIC Gen 2 to OIC 3 (Gen 3)?",
"**Why they ask:** currency with the platform.\n\n**Answer:**\n\"OIC 3 reorganizes work into Projects, so a related set of integrations, connections and lookups live together with their own roles and lifecycle instead of one flat list plus packages. The designer and runtime were modernized, and there's tighter OCI integration. The core concepts — connections, triggers, invokes, mappings — carry over, so the skill transfers; it's mostly better organization and governance.\"\n\nTip: Projects group related artifacts and their access.",
"B",
"M",
null,
{"t":1,"f":["Why are Projects useful for a large team?","You can scope access and deployment to one project instead of the whole instance."]}
],
[
"Lookups",
"How do you decide between an OIC lookup (DVM) and querying Fusion for a value?",
"**Why they ask:** maintainability vs accuracy.\n\n**Answer:**\n\"A lookup is a static value map — say, mapping a legacy cost-center code to the Fusion segment value. It's fast and business-maintainable, but someone has to keep it current. If the mapping is large or changes often, I query the source of truth at runtime instead, for example looking up the supplier by tax ID through REST. Small, stable translations go in a lookup; volatile or large sets get a live query.\"\n\nTip: Lookups for small, stable code maps.",
"D",
"M",
null,
{"f":["Who should own lookup values?","Ideally the business, since they know when codes change."]}
],
[
"Connectivity Agent",
"How do you make the connectivity agent resilient?",
"**Why they ask:** on-prem reliability.\n\n**Answer:**\n\"Install more than one agent in the same agent group — OIC load-balances across them, so if one host goes down the other keeps the on-prem connections working. I size the host for the volume, keep the agent patched, and monitor it, because if the whole group is down any integration that reaches a system behind the firewall will fail.\"\n\nTip: Two agents in a group for high availability.",
"D",
"S",
null,
{"f":["What traffic flows through the agent?","Calls to on-prem systems like databases, file servers and internal APIs."]}
],
[
"OAuth",
"Which OAuth grant types do you use for OIC connections?",
"**Why they ask:** secure authentication.\n\n**Answer:**\n\"For server-to-server calls I prefer client credentials — no user password stored. Resource owner password is a fallback when a system only supports it. For calling Fusion I often use an OAuth client or a JWT assertion for the integration user rather than basic auth. The goal is tokens over stored passwords, and a dedicated integration identity with least privilege.\"\n\nTip: Client credentials for machine-to-machine.",
"D",
"M",
null,
{"t":1,"f":["Why avoid basic auth?","Passwords get stored and rotated manually; tokens are shorter-lived and safer."]}
],
[
"REST Trigger",
"How do you expose an OIC integration as an API for another team to call?",
"**Why they ask:** inbound integration design.\n\n**Answer:**\n\"I build an app-driven integration with a REST adapter trigger: define the resource URI, verb, and request/response JSON schema. OIC publishes an endpoint secured with OAuth; the caller sends the payload and gets a response. I version the URI, validate input, and return clear error codes so the consumer can handle failures.\"\n\nTip: Define the request/response schema up front.",
"D",
"M",
null,
{"f":["Sync or async for a trigger?","Sync if the caller needs an immediate result; async with a callback for long work."]}
],
[
"Data Extract",
"You need to pull 500,000 GL balances out of Fusion nightly. What pattern?",
"**Why they ask:** high-volume outbound.\n\n**Answer:**\n\"Not record-by-record REST — that would hammer the API. I'd run a BI Publisher report through the ERP adapter's extract/bulk-export operation, let Fusion generate the file, pick it up from UCM, then stage and process it in chunks. BIP extraction is built for bulk outbound the way FBDI is built for bulk inbound.\"\n\nTip: BIP extract for bulk out, FBDI for bulk in.",
"D",
"S",
null,
{"t":1,"f":["Where does the extract file land?","In UCM; OIC downloads it with the ERP adapter."]}
],
[
"ESS Jobs",
"How do you run and monitor a Fusion scheduled (ESS) job from OIC?",
"**Why they ask:** orchestrating Fusion processes.\n\n**Answer:**\n\"The ERP adapter can submit an ESS job — for example to run Import Payables Invoices after I've loaded the file — passing the job parameters. Then I poll or use the callback to get the request status and the output/log, and branch on success or failure so AP gets told what loaded and what didn't.\"\n\nTip: Submit the job, then check its request status.",
"D",
"M",
null,
{"f":["Why submit the import job from OIC at all?","So the whole load-and-process flow is one controlled, monitored integration."]}
],
[
"Incremental",
"How do you design an incremental extract so you only pull changed records?",
"**Why they ask:** efficiency.\n\n**Answer:**\n\"I store the last successful run time as a schedule parameter, then filter the source query with a last-updated-date greater than that watermark. After a clean run I advance the watermark. I also handle the first run and re-runs carefully so I don't miss records in a gap or double-process on overlap.\"\n\nTip: Keep a last-updated watermark.",
"D",
"M",
null,
{"f":["What if a run fails midway?","Don't advance the watermark until the run fully succeeds, so the next run re-covers it."]}
],
[
"Encryption",
"How do you exchange encrypted files with a bank in OIC?",
"**Why they ask:** secure file transfer.\n\n**Answer:**\n\"We exchange PGP keys: I encrypt outbound payment files with the bank's public key and sign with ours; inbound files I decrypt with our private key. OIC's stage file and FTP actions support PGP. Keys and SFTP credentials live in the connection, and I track expiry dates because an expired key or cert is the classic silent failure.\"\n\nTip: Track key and certificate expiry.",
"D",
"S",
null,
{"f":["Public or private key to encrypt outbound?","The recipient's public key; they decrypt with their private key."]}
],
[
"Fault Handling",
"How do scope-level and global fault handlers differ in an orchestration?",
"**Why they ask:** robust design.\n\n**Answer:**\n\"A scope fault handler catches errors from the steps inside that scope — so I can retry just a target call or compensate locally. The global fault handler is the catch-all for anything not handled, where I log the error with business keys and notify support. I use scopes for recoverable, step-specific failures and the global handler as the safety net.\"\n\nTip: Scope handlers for local recovery, global as the net.",
"D",
"S",
null,
{"f":["What is a re-throw?","Handling an error locally then passing it up so the global handler also sees it."]}
],
[
"Tracking",
"What are business identifiers (tracking fields) and why do they matter?",
"**Why they ask:** supportability.\n\n**Answer:**\n\"They're up to three fields — one primary — that you tag on the integration so each instance is searchable by a meaningful value like invoice number or PO. When AP asks 'what happened to invoice 12345', I search the monitoring console by that identifier instead of scrolling instances. Without them, triage is painful.\"\n\nTip: Tag the primary identifier with a real business key.",
"B",
"M",
null,
{"t":1,"f":["How many business identifiers can you set?","Up to three, with one marked primary."]}
],
[
"Routing",
"How do you handle conditional branching in an orchestration?",
"**Why they ask:** flow logic.\n\n**Answer:**\n\"I use a switch action with routing expressions — for example route domestic vs international payments to different targets, or send high-value invoices for extra approval. Each branch has its own mapping and target call, with an otherwise branch for the default so nothing falls through silently.\"\n\nTip: Always include the default branch.",
"B",
"M",
null,
{"f":["What drives the branch?","An expression on the payload, like amount or country code."]}
],
[
"Loops",
"When do you use a for-each loop, and what's the risk?",
"**Why they ask:** performance awareness.\n\n**Answer:**\n\"For-each is fine for small collections — looping a handful of lines to call a target per line. The risk is volume: a loop calling an API per record across thousands of rows is slow and can hit throttling. At scale I switch to a bulk pattern or batch the calls. Sequential vs parallel for-each also matters for order and load.\"\n\nTip: Don't loop API calls over large sets.",
"D",
"M",
null,
{"f":["Parallel or sequential for-each?","Parallel is faster but watch ordering and target rate limits."]}
],
[
"Stage File",
"How do you build a CSV with a header and totals using the stage file action?",
"**Why they ask:** file construction.\n\n**Answer:**\n\"I define the output structure with a schema (NXSD) describing the delimiter and columns, write detail rows as I process, and write a header and a trailer with the record count or control total. Writing in segments keeps memory down for big files, and the trailer lets the receiver reconcile what they got.\"\n\nTip: Add a control total so the receiver can reconcile.",
"D",
"M",
null,
{"f":["What is NXSD?","A native-format schema that tells OIC how to read or write delimited/fixed files."]}
],
[
"Notifications",
"How do you design notifications so support isn't flooded?",
"**Why they ask:** operational sanity.\n\n**Answer:**\n\"I notify on actionable events only — a failed run with the error and business key, or a reconciliation mismatch — not on every success. I group rejected records into one summary email rather than one per record, and route alerts to the right queue. Noise trains people to ignore alerts, so each one should mean 'do something'.\"\n\nTip: One summary beats a hundred per-record emails.",
"B",
"M",
null,
{"f":["Would you alert on a successful run?","Usually no — only on failures, mismatches or missed schedules."]}
],
[
"Mapping",
"How do you handle optional or missing elements in the mapper?",
"**Why they ask:** avoids runtime errors.\n\n**Answer:**\n\"I check whether a node exists before mapping it so I don't emit empty or invalid elements, use default values where the target needs something, and respect nillable vs optional rules. A lot of 'bad data' tickets are really a missing optional field the mapping didn't guard, so I test with sparse payloads deliberately.\"\n\nTip: Test with a sparse payload, not just the happy one.",
"D",
"M",
null,
{"f":["Why test with missing fields?","Real source data is often incomplete; the mapping must not break on it."]}
],
[
"SOAP",
"When would you still use the SOAP adapter?",
"**Why they ask:** legacy reality.\n\n**Answer:**\n\"When the system only offers SOAP web services — many older on-prem and some Oracle services are WSDL-based. I import the WSDL, configure the operation and security, and map XML. I prefer REST where available, but I don't rewrite a working SOAP endpoint just for style; I use what the target actually exposes.\"\n\nTip: Use the interface the target actually provides.",
"B",
"M",
null,
{"f":["What defines a SOAP service's contract?","The WSDL, which describes operations, messages and types."]}
],
[
"Async",
"When do you design an integration as asynchronous?",
"**Why they ask:** pattern selection.\n\n**Answer:**\n\"When the work takes time and the caller shouldn't wait — a bulk load, a long external process. The caller gets an acknowledgment immediately, and I return the real result later via a callback or by having them query status. Sync is for quick request-response where the caller needs the answer now, like a validation lookup.\"\n\nTip: Async for long work, sync for immediate answers.",
"D",
"M",
null,
{"f":["How does the caller get an async result?","Through a callback endpoint or by polling a status resource."]}
],
[
"Limits",
"How do you handle OIC payload and message size limits?",
"**Why they ask:** scale design.\n\n**Answer:**\n\"There are documented runtime limits on in-memory message size, so I don't pass huge payloads through variables. Instead I stage large data to files and process in chunks, paginate REST results, and move big content as file references rather than inline. Designing for files up front avoids hitting a wall when volumes grow.\"\n\nTip: Stage big data to files, don't hold it in memory.",
"D",
"S",
null,
{"f":["Why not just raise the limit?","Limits protect the shared service; the fix is a streaming/file pattern, not bigger payloads."]}
],
[
"Recovery",
"A batch of 200 invoices failed; 5 are bad, 195 are fine. How do you recover?",
"**Why they ask:** real operations.\n\n**Answer:**\n\"I don't want to reload all 200 and risk duplicates. I isolate the 5 rejects from the error output, fix or return them to the source owner, and reprocess only those — either by resubmitting the failed instances or a targeted re-load. Idempotent keys protect the 195 already loaded if anything overlaps.\"\n\nTip: Reprocess only the failures, not the whole batch.",
"D",
"S",
null,
{"t":1,"f":["What protects you from duplicating the 195?","Idempotency — key checks or upserts so a reload doesn't create duplicates."]}
],
[
"CI/CD",
"How do you automate OIC deployments across environments?",
"**Why they ask:** DevOps maturity.\n\n**Answer:**\n\"OIC exposes REST APIs to export an integration or project, import it to the next environment, update connection properties, and activate it. I wire those into a pipeline with version control for the exported archives, so promotion from test to prod is repeatable and auditable instead of someone clicking through the UI.\"\n\nTip: Connections are environment-specific — update them on import.",
"D",
"S",
null,
{"f":["What stays different per environment?","Connection endpoints and credentials, lookups, and schedule settings."]}
],
[
"Tracing",
"An integration gives the wrong output but no error. How do you debug it?",
"**Why they ask:** diagnostic skill.\n\n**Answer:**\n\"I enable detailed/verbose tracing on a test activation and run a known payload, then walk the activity stream to see each step's input and output and find where the data went wrong — usually a mapping or a lookup miss. I compare against the expected value, fix the mapping, and turn verbose tracing back off in production since it's heavy.\"\n\nTip: Verbose tracing shows each step's payload; disable it after.",
"D",
"M",
null,
{"f":["Why disable verbose tracing in prod?","It adds overhead and can log sensitive data."]}
]
]);
