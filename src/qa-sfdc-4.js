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
