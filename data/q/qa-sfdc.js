// qa-sfdc — generated from src/qa-sfdc-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Salesforce Tester. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["qa-sfdc"] = (QB["qa-sfdc"] || []).concat([
["Fundamentals", "What's specific about testing Salesforce?", "**Why they ask:** the opening question.\n\n**Answer:**\n\"Salesforce is a multi-tenant SaaS platform customized with configuration (objects, fields, page layouts, flows, validation rules) and code (Apex, Lightning Web Components). We test our customizations, integrations and business processes, plus security — profiles, permission sets, sharing rules. Salesforce ships three major releases a year, so regression is constant. Governor limits add technical constraints.\"\n\nTip: Three releases a year and governor limits are distinctive points.", "B", "M", null, {"t":1,"f":["What are the three Salesforce releases called?","Spring, Summer and Winter releases, each previewed in sandboxes ahead of production."]}],
["Security", "How do you test Salesforce security and sharing?", "**Why they ask:** data visibility is critical.\n\n**Answer:**\n\"Test with users of each profile and permission set: object and field access (create, read, edit, delete), record visibility through org-wide defaults, role hierarchy, sharing rules and teams, and field-level security. I log in as different users (Login As) to confirm they see only what they should — like a rep not seeing other territories' opportunities.\"\n\nTip: Testing as real users, not admin, is key.", "D", "M", null, {"t":1,"f":["What are org-wide defaults?","The baseline record access for each object — private, public read-only or public read/write — which sharing rules then open up."]}],
["Automation", "How do you test Salesforce Flows?", "**Why they ask:** Flow is the main automation tool now.\n\n**Answer:**\n\"Test each path and decision in the flow with data that triggers it, check record updates, created records and emails, test bulk updates (flows must handle many records), error handling and fault paths, and interactions with other automation on the same object — triggers, validation rules and other flows. Flow debug and test features help.\"\n\nTip: Bulk behavior and automation interactions are the big risks.", "D", "M", null, {"t":1,"f":["Why does order of automation matter?","Several flows and triggers can fire on the same save — unexpected order can cause wrong values or recursion."]}],
["Apex", "What do testers need to know about Apex testing?", "**Why they ask:** code quality on the platform.\n\n**Answer:**\n\"Developers must write Apex unit tests with at least 75% code coverage to deploy to production, but coverage alone doesn't prove quality — tests need real assertions. As a tester I review test scenarios, especially bulk (200 records), negative cases and different user contexts, and test triggers through the UI and data loads.\"\n\nTip: '75% coverage isn't quality' is the expert point.", "D", "M", null, {"f":["Why test with 200 records?","Triggers process records in batches of up to 200 — code that works for one record can hit governor limits in bulk."]}],
["Limits", "What are governor limits and how do they affect testing?", "**Why they ask:** platform-specific risk.\n\n**Answer:**\n\"Salesforce limits resources per transaction — like SOQL queries, DML statements, CPU time and heap size — to protect the shared platform. Code that exceeds limits fails. I test bulk operations, data loads, integrations sending many records, and complex automation chains to make sure limits aren't hit in real volumes.\"\n\nTip: Data loads are where limits often surface.", "D", "M", null, {"f":["What's a common limit error?","'Too many SOQL queries: 101' — usually from queries inside loops."]}],
["Environments", "What sandbox types exist and how do you use them?", "**Why they ask:** environment strategy.\n\n**Answer:**\n\"Developer and Developer Pro sandboxes copy metadata only — for building and unit testing. Partial Copy includes metadata plus a sample of data — good for QA. Full sandboxes copy all data — for UAT, performance and staging. Scratch orgs are temporary environments used with source-driven development.\"\n\nTip: Match sandbox type to testing purpose.", "B", "M", null, {"f":["What's a risk with full sandboxes?","They contain real customer data — masking with Data Mask is needed for privacy."]}],
["Releases", "How do you prepare for a Salesforce seasonal release?", "**Why they ask:** recurring regression.\n\n**Answer:**\n\"Read release notes for changes affecting our features, refresh or use a preview sandbox, run automated regression of key processes, test critical release updates before they're enforced, and check integrations and managed packages. Log issues early and plan fixes before the production upgrade date.\"\n\nTip: Critical release updates often break things if ignored.", "D", "M", null, {"t":1,"f":["What is a preview sandbox?","A sandbox upgraded to the next release weeks before production, so you can test early."]}],
["Tools", "Which tools do you use for Salesforce test automation?", "**Why they ask:** practical skills.\n\n**Answer:**\n\"Provar and Copado Robotic Testing are Salesforce-aware and handle Lightning's dynamic UI well. Tosca and ACCELQ also support Salesforce. Selenium or Playwright can work with careful locators. For APIs, Postman or code against the REST and Bulk APIs. Apex tests for unit level.\"\n\nTip: Salesforce-aware tools cope better with Lightning DOM changes.", "B", "M", null, {"f":["Why is Lightning hard for generic tools?","Shadow DOM in Lightning Web Components and dynamic IDs make locators unstable."]}],
["Processes", "How would you test the lead-to-opportunity process?", "**Why they ask:** core Sales Cloud flow.\n\n**Answer:**\n\"Lead capture from web forms and imports, assignment rules, duplicate rules, lead qualification and conversion into account, contact and opportunity, field mapping on conversion, opportunity stages and validation rules, products and price books, quotes, and closing as won or lost with any downstream integration to ERP.\"\n\nTip: Lead field mapping on conversion is often wrong.", "D", "M", null, {"t":1,"f":["What do duplicate rules do?","Warn or block users creating records that match existing ones based on matching rules."]}],
["Processes", "How would you test Service Cloud case management?", "**Why they ask:** another common cloud.\n\n**Answer:**\n\"Case creation from email, web and phone; assignment and escalation rules; entitlements and SLAs with milestones; queues and omni-channel routing; knowledge articles; case status changes and closure; customer notifications; and reports on service levels.\"\n\nTip: SLA milestone timing is easy to get wrong.", "D", "M", null, {"f":["How do you test escalation timing without waiting hours?","Configure short test time thresholds in the sandbox or adjust record dates in test data."]}],
["Data", "How do you test data loads in Salesforce?", "**Why they ask:** migrations and integrations.\n\n**Answer:**\n\"Use Data Loader or the Bulk API with test files: check record counts, field mapping, lookups and relationships (using external IDs), upserts, duplicates, validation rules and automation firing during load, and error files. Test with production-like volume for limits and timing.\"\n\nTip: External IDs make upserts and relationships reliable.", "D", "M", null, {"f":["Should automation run during migration loads?","Often it's bypassed to avoid emails or wrong updates — that decision must be tested and documented."]}],
["Integration", "How do you test Salesforce integrations?", "**Why they ask:** CRM connects to ERP and marketing.\n\n**Answer:**\n\"Check the integration type — REST/SOAP APIs, platform events, outbound messages, MuleSoft or middleware. Test create and update in both directions, mapping, error handling and retries, API limits, and sync timing. Verify integration users have the right permissions only.\"\n\nTip: Integration users with too much access is a security risk.", "D", "M", null, {"f":["What are platform events?","Salesforce's publish-subscribe messages for event-driven integrations."]}],
["Behavioral", "Tell me about a Salesforce bug you found.", "**Why they ask:** real experience.\n\n**Answer (example):**\n\"After a new flow on Opportunity, bulk updates from our ERP integration started failing. The flow worked for single records in the UI but hit SOQL limits on 200-record batches. I reproduced it with a Data Loader batch, developers bulkified the flow, and we added bulk tests to our release checklist.\"\n\nTip: Bulk issues make a classic Salesforce story.", "D", "M", null, {"t":1,"f":["How did you reproduce it?","Loaded 200 opportunity updates in one batch in the sandbox and checked the error log."]}],
["Closing", "Why Salesforce testing?", "**Why they ask:** motivation.\n\n**Answer:**\n\"Salesforce sits at the center of how companies sell and serve customers, and it changes constantly — new releases, new features and fast business changes. Testing it well needs platform knowledge and business process understanding, which I enjoy.\"\n\nTip: Mention any Salesforce certifications.", "B", "M", null, {"f":["Which certification is useful for testers?","Salesforce Administrator — it builds the platform knowledge testers need."]}]
]);

QB["qa-sfdc"] = (QB["qa-sfdc"] || []).concat([
["Fundamentals", "What are standard and custom objects?", "**Why they ask:** data model basics.\n\n**Answer:**\n\"Standard objects come with Salesforce — Account, Contact, Lead, Opportunity, Case. Custom objects are created by the company for its own data, ending in __c. Relationships link them: lookup (loose) and master-detail (tight, with cascade delete and roll-up summaries). Testing covers fields, relationships and automation on each.\"\n\nTip: Master-detail cascade delete is a test case to mention.", "B", "M", null, {"f":["What happens when a master record is deleted?","All its detail records are deleted too — test that this is intended."]}],
["Fundamentals", "What are validation rules and how do you test them?", "**Why they ask:** common configuration.\n\n**Answer:**\n\"Formulas that block saving a record when data is invalid and show an error message. I test each rule's true and false conditions, boundaries, combinations of fields, the error message and location, bypass for integration users if designed, and effect on data loads and automation.\"\n\nTip: Data loads failing due to new validation rules is common.", "B", "M", null, {"t":1,"f":["Why might integration users bypass validation rules?","Legacy or partner data may not meet new rules — a custom permission can let integrations bypass carefully."]}],
["Fundamentals", "How do you test page layouts and Lightning record pages?", "**Why they ask:** UI configuration.\n\n**Answer:**\n\"Check each profile or app sees the right layout and fields, required fields, related lists, dynamic forms and visibility rules, buttons and actions, and record types assigning the right layouts. Test on desktop and the Salesforce mobile app.\"\n\nTip: Record types drive different layouts and picklists.", "B", "M", null, {"f":["What's a record type?","A way to offer different business processes, picklist values and layouts for the same object."]}],
["Fundamentals", "How do you test formula and roll-up summary fields?", "**Why they ask:** calculated fields.\n\n**Answer:**\n\"For formulas, test each branch with different values, nulls, dates and currencies, plus rounding. For roll-ups, add, update and delete child records and check the parent total updates, including filtered roll-ups. Check performance and limits on objects with many children.\"\n\nTip: Null handling in formulas is often wrong.", "B", "M", null, {"f":["What's the BLANKVALUE function for?","Returning a default when a field is blank, avoiding null errors in formulas."]}],
["Lightning", "How do you test Lightning Web Components?", "**Why they ask:** custom UI code.\n\n**Answer:**\n\"Developers write Jest unit tests for LWCs. I test the component in context: data displays correctly, inputs validate, actions call Apex correctly, errors show clearly, and it works for different users and permissions. Also performance with large data and accessibility.\"\n\nTip: Mention Jest for unit tests.", "D", "M", null, {"f":["What's a common LWC bug?","Not handling errors from Apex calls, leaving a spinner forever or a blank component."]}],
["CPQ", "How would you test Salesforce CPQ?", "**Why they ask:** CPQ is complex and high-value.\n\n**Answer:**\n\"Product bundles and options, product and price rules, discount schedules, approvals, quote templates and generated documents, amendments and renewals, multi-currency and tax. Then the order and contract flow downstream to billing or ERP. Price accuracy is the top risk.\"\n\nTip: Amendments and renewals are often under-tested.", "D", "S", null, {"t":1,"f":["What's a price rule?","Logic that automatically adjusts prices or fields on quote lines when conditions are met."]}],
["Experience Cloud", "How do you test Experience Cloud sites?", "**Why they ask:** external portals.\n\n**Answer:**\n\"Test external users' licenses and profiles, sharing sets and data visibility, self-registration and login, guest user access (very carefully), page performance, branding, mobile responsiveness, and that external users can't see internal data.\"\n\nTip: Guest user access is a well-known security risk area.", "D", "M", null, {"f":["Why are guest users risky?","Misconfigured sharing has exposed internal records to the public internet in real incidents."]}],
["Marketing", "What would you test in a Marketing Cloud or Account Engagement integration?", "**Why they ask:** cross-cloud flows.\n\n**Answer:**\n\"Data sync of leads and contacts, field mapping, consent and unsubscribe handling, campaign membership, email personalization, journey triggers, tracking data flowing back to Sales Cloud, and timing of syncs.\"\n\nTip: Consent and unsubscribe handling has legal impact.", "D", "M", null, {"f":["Why test unsubscribes end to end?","Sending emails to people who opted out can break anti-spam laws like CAN-SPAM or GDPR."]}],
["Reports", "How do you test Salesforce reports and dashboards?", "**Why they ask:** managers depend on them.\n\n**Answer:**\n\"Compare totals with known data, check filters and report types include the right records, test running user and dynamic dashboards so people see only their data, and check currency conversion and date ranges like fiscal quarters.\"\n\nTip: Dashboard running user can expose data — test it.", "B", "M", null, {"f":["What is a dashboard running user?","The user whose access determines what data a dashboard shows — if set to an admin, everyone viewing may see everything."]}],
["DevOps", "How does Salesforce DevOps affect testing?", "**Why they ask:** modern deployment.\n\n**Answer:**\n\"Changes move through source control and pipelines using Salesforce DX, DevOps Center, Copado, Gearset or similar. Testing includes Apex tests running during deployment, automated regression in each environment, and validation deployments before production. Metadata conflicts between developers are a common issue.\"\n\nTip: Validate-only deployments catch issues before release night.", "D", "M", null, {"f":["What's a validation deployment?","A deployment run with tests but not committed, to confirm it will succeed later."]}],
["Data", "How do you test duplicate management?", "**Why they ask:** data quality in CRM.\n\n**Answer:**\n\"Test matching rules with variations — case, spaces, typos, different email formats — and duplicate rule actions (alert or block) for each user type, plus behavior in imports and integrations. Check merge functions keep the right data.\"\n\nTip: Integrations creating duplicates is a frequent issue.", "D", "M", null, {"f":["Should integrations be blocked by duplicate rules?","Usually they need special handling — blocking can cause failed syncs, so define it explicitly."]}],
["Mobile", "How do you test the Salesforce mobile app?", "**Why they ask:** field users.\n\n**Answer:**\n\"Check mobile layouts and compact layouts, quick actions, offline briefcase if used, navigation, Lightning components supporting mobile, and performance on real devices. Field sales and service users often rely heavily on mobile.\"\n\nTip: Components not supported on mobile are a common gap.", "B", "M", null, {"f":["What is Briefcase Builder?","A tool to choose records available offline in the mobile app."]}],
["AI", "How would you test Salesforce AI features like Einstein or Agentforce?", "**Why they ask:** current topic.\n\n**Answer:**\n\"Check the data the AI uses is correct and permitted, outputs are accurate and appropriate on a set of test prompts or records, actions taken by agents follow guardrails and permissions, sensitive data is masked through the trust layer, and humans can review or override. Measure quality over a consistent evaluation set.\"\n\nTip: Permissions on AI actions are critical.", "D", "M", null, {"f":["What's a key risk with AI agents in CRM?","Taking actions — updating records or emailing customers — that the user shouldn't be allowed to do, or doing them based on wrong data."]}],
["Scenario", "After a release, sales reps can't see a new field. What do you check?", "**Why they ask:** common troubleshooting.\n\n**Answer:**\n\"Field-level security on their profile or permission sets, the page layout or dynamic form for their record type, Lightning page assignment, and whether the field was included in the deployment. Usually it's field-level security missing for their permission set.\"\n\nTip: Field-level security is the classic answer.", "B", "M", null, {"f":["How would you prevent this?","Include permission sets in the deployment and test with real user profiles before release."]}],
["Scenario", "A data load failed halfway. How do you handle it?", "**Why they ask:** practical issue.\n\n**Answer:**\n\"Review the success and error files, fix the cause (validation rules, missing lookups, limits), reload only failed rows using external IDs with upsert to avoid duplicates, and reconcile counts with the source.\"\n\nTip: Upsert by external ID makes reruns safe.", "B", "M", null, {"f":["Why not just rerun the whole file?","Successful rows would be inserted twice unless using upsert."]}],
["Scenario", "How would you test a territory management change?", "**Why they ask:** complex sharing.\n\n**Answer:**\n\"Check territory rules assign accounts correctly, users see the right accounts and opportunities, forecasts roll up correctly, and reassignment doesn't break ownership or reports. Test edge cases like accounts matching multiple territories.\"\n\nTip: Forecast roll-ups are often affected.", "D", "M", null, {"f":["What happens with overlapping territories?","Accounts can be assigned to more than one territory — confirm that's intended and access is correct."]}],
["Behavioral", "How do you work with Salesforce admins and developers?", "**Why they ask:** collaboration.\n\n**Answer:**\n\"Join story refinement to clarify configuration impacts, test changes in sandboxes early, report defects with user, profile, record IDs and steps, and share automated regression results. Admins often build fast with clicks, so I help add discipline around testing and release notes.\"\n\nTip: Record IDs in bugs make reproduction easy.", "B", "M", null, {"f":["What's a common gap in admin-led changes?","Missing testing for other profiles and bulk data — changes are often tested only as admin in the UI."]}],
["Process", "What's in your Salesforce regression suite?", "**Why they ask:** priorities.\n\n**Answer:**\n\"Lead conversion, opportunity lifecycle and quoting, case creation and routing, key flows and triggers, security checks for main profiles, integrations with ERP and marketing, key reports, and bulk operations. Automated where stable, run before each seasonal release and deployment.\"\n\nTip: Include security checks — often forgotten in regression.", "B", "M", null, {"f":["How long should it take?","The automated part should run in under an hour so it fits release cycles."]}],
["Behavioral", "Tell me about improving Salesforce release quality.", "**Why they ask:** impact.\n\n**Answer (example):**\n\"Releases often broke permissions for some profiles. I built automated checks logging in as five key personas and verifying access to critical objects and fields after each deployment. Permission-related incidents dropped to almost zero.\"\n\nTip: Persona-based checks are a strong idea.", "D", "M", null, {"f":["Which personas did you use?","Sales rep, sales manager, service agent, partner user and integration user."]}],
["Closing", "What would you improve first in our Salesforce testing?", "**Why they ask:** initiative.\n\n**Answer:**\n\"Review recent incidents and the release process, then build automated regression for core processes with persona-based security checks, use preview sandboxes for seasonal releases, and add bulk testing to the definition of done for automation changes.\"\n\nTip: Tie it to their clouds and incidents.", "B", "M", null, {"f":["How would you measure it?","Production incidents per release, time for regression, and seasonal release issues found before go-live."]}]
]);

QB["qa-sfdc"] = (QB["qa-sfdc"] || []).concat([
["Security", "What's the difference between profiles and permission sets?", "**Why they ask:** core security model.\n\n**Answer:**\n\"Every user has one profile setting baseline permissions. Permission sets add extra access on top, and permission set groups bundle them. Salesforce recommends minimal profiles and granting access through permission sets. Testing must cover combinations users actually have.\"\n\nTip: Mention Salesforce's move toward permission sets.", "B", "M", null, {"f":["Can a permission set remove access?","No — they only add access. Muting permission sets in groups can suppress specific permissions within the group."]}],
["Security", "How do you test sharing rules?", "**Why they ask:** record visibility.\n\n**Answer:**\n\"Create records that meet and don't meet the rule criteria, owned by different users, then log in as users in the target groups or roles to confirm access level (read or read/write). Also test that changing a record's criteria field adds or removes access, and recalculation after rule changes.\"\n\nTip: Changing criteria fields should update access — test it.", "D", "M", null, {"f":["What's an owner-based versus criteria-based sharing rule?","Owner-based shares records owned by certain users; criteria-based shares records matching field values."]}],
["Automation", "How do you test approval processes?", "**Why they ask:** common workflow.\n\n**Answer:**\n\"Test entry criteria, each approval step and approver assignment (including delegated approvers), approve, reject and recall actions, field updates and record locking, email notifications, and parallel or unanimous approvals. Also test what happens when an approver leaves the company.\"\n\nTip: Inactive approvers break processes — a good edge case.", "D", "M", null, {"f":["Why does record locking matter?","Records under approval are locked so values can't be changed after submission — test that only admins or approvers can edit."]}],
["Integration", "How do you test API limits for integrations?", "**Why they ask:** orgs have daily API limits.\n\n**Answer:**\n\"Estimate daily API usage from integration volumes, test with realistic loads in a full sandbox, check bulk API use for large volumes, monitor the API usage in System Overview, and test behavior when limits are close — integrations should back off and alert, not fail silently.\"\n\nTip: Bulk API reduces API call usage dramatically.", "D", "M", null, {"f":["Where do you see API usage?","Setup → System Overview, or the REST API limits resource."]}],
["Fundamentals", "What's a managed package and how does it affect testing?", "**Why they ask:** AppExchange apps are common.\n\n**Answer:**\n\"A managed package is an app from a vendor installed in the org. We can't see or change its code, but we must test its configuration, how it interacts with our automation and data, and upgrades from the vendor. Package upgrades and Salesforce releases can both cause issues.\"\n\nTip: Test package upgrades in a sandbox first.", "B", "M", null, {"f":["Can managed package code break our automation?","Yes — its triggers and flows run in the same transaction and can affect limits or values."]}],
["Process", "How do you test in a Salesforce org with many teams making changes?", "**Why they ask:** large orgs.\n\n**Answer:**\n\"Use source control and a shared release calendar, integration sandboxes where changes merge before UAT, automated regression on each merge, and clear ownership of objects and automation. Conflicts on shared objects like Account and Opportunity are the main risk.\"\n\nTip: Shared objects need coordination.", "D", "M", null, {"f":["What's a sign of automation sprawl?","Many flows, triggers and process builders on one object — hard to predict and test. Consolidating helps."]}],
["Behavioral", "How do you explain a Salesforce security finding to a business owner?", "**Why they ask:** communication.\n\n**Answer:**\n\"In plain terms: 'All partner users can currently see every other partner's deals because of one sharing setting.' Then impact, how long it may have existed, the fix and whether data was actually accessed. Security findings need fast, clear escalation.\"\n\nTip: Speed and clarity matter for security.", "B", "M", null, {"f":["How can you check if data was accessed?","Event Monitoring or field audit logs, if the org has them enabled."]}],
["Fundamentals", "What is the order of execution in Salesforce?", "**Why they ask:** explains many automation bugs.\n\n**Answer:**\n\"When a record is saved: system validation, before-save flows and before triggers, custom validation rules, duplicate rules, save, after triggers, assignment and auto-response rules, after-save flows, workflow and escalation steps, roll-up summaries recalculated, then commit and post-commit actions like emails. Knowing it explains why a value isn't what you expect.\"\n\nTip: Before-save flows run before validation rules — useful to know.", "D", "S", null, {"f":["Why does it matter for testing?","An after-save update can trigger the whole sequence again, causing recursion or unexpected values."]}]
]);

// qa-sfdc — top-up
QB["qa-sfdc"] = (QB["qa-sfdc"] || []).concat([
[
"Sandboxes",
"How do you choose Salesforce sandboxes for testing?",
"**Why they ask:** environment strategy.\n\n**Answer:**\n\"Developer sandboxes for unit work, Developer Pro for larger dev data, Partial Copy for integration testing with sample data, and Full sandboxes for UAT, performance and staging. Refresh schedules and data masking matter.\"\n\nTip: Full sandbox for UAT.",
"B",
"M",
null,
{
"f": [
"Why mask data in sandboxes?",
"To protect personal data copied from production."
]
}
],
[
"Releases",
"How do Salesforce seasonal releases affect testing?",
"**Why they ask:** release management.\n\n**Answer:**\n\"Salesforce releases three times a year. Sandboxes on preview get the release early, so I run regression on key flows, custom code and integrations before production upgrades, and review release notes for impacts.\"\n\nTip: Use preview sandboxes.",
"B",
"M",
null,
{
"f": [
"What breaks most often in releases?",
"Custom UI components and automation edge cases."
]
}
],
[
"Flows",
"How do you test Salesforce Flows?",
"**Why they ask:** automation testing.\n\n**Answer:**\n\"Test each path and decision with records that trigger them, check field updates, record creation and emails, test bulk updates of 200+ records for limits, and test error handling. Debug mode helps trace logic.\"\n\nTip: Bulk test for governor limits.",
"D",
"M",
null,
{
"f": [
"What are governor limits?",
"Salesforce limits on resources like SOQL queries per transaction."
]
}
],
[
"Security Testing",
"How do you test Salesforce security?",
"**Why they ask:** access testing.\n\n**Answer:**\n\"Log in as users of each profile and permission set, check object and field access, record sharing through roles and sharing rules, and make sure restricted data isn't visible.\"\n\nTip: Test as real profiles.",
"B",
"M",
null,
{
"f": [
"What is 'login as' useful for?",
"Seeing exactly what a user sees with their access."
]
}
],
[
"Integrations",
"How do you test Salesforce integrations?",
"**Why they ask:** integration testing.\n\n**Answer:**\n\"Test API calls in both directions, data mappings, error handling and retries, volumes, and authentication with connected apps. Check middleware logs and target records.\"\n\nTip: Both directions.",
"D",
"M",
null,
{
"f": [
"What tool helps test Salesforce APIs?",
"Postman or Workbench."
]
}
],
[
"Automation",
"Which tools automate Salesforce UI testing?",
"**Why they ask:** automation.\n\n**Answer:**\n\"Provar, Copado Robotic Testing, Selenium-based frameworks with Salesforce-aware locators, and Tosca. Dynamic IDs make generic tools harder, so Salesforce-specific tools help.\"\n\nTip: Dynamic IDs are the challenge.",
"B",
"M",
null,
{
"f": [
"Why is Lightning hard to automate?",
"Dynamic element IDs and shadow DOM."
]
}
],
[
"Apex Tests",
"What is Apex test coverage and why does it matter?",
"**Why they ask:** platform rules.\n\n**Answer:**\n\"Salesforce requires 75% code coverage from Apex unit tests to deploy to production. But coverage alone isn't quality; tests should assert results and cover bulk and negative cases.\"\n\nTip: Assertions, not just coverage.",
"B",
"M",
null,
{
"f": [
"Who writes Apex tests?",
"Developers, but QA reviews they cover real scenarios."
]
}
],
[
"Data",
"How do you manage test data in Salesforce?",
"**Why they ask:** data.\n\n**Answer:**\n\"Use data loaders or tools to seed consistent test data, anonymize copied data, and reset data between test cycles. Record types and validation rules must be considered.\"\n\nTip: Consistent seeded data.",
"B",
"M",
null,
{
"f": [
"Which tool loads test data?",
"Data Loader or data seeding tools."
]
}
]
]);
