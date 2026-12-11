// tc-release — deepen
QB["tc-release"] = (QB["tc-release"] || []).concat([
[
"Release Process",
"Walk me through a release process you've managed.",
"**Why they ask:** context.\n\n**Answer:**\n\"Code freeze or branch cut, build and automated tests, deployment to staging, regression and sign-off, change approval, production deployment in a window with a rollback plan, smoke tests, and post-release monitoring and communication.\"\n\nTip: Rollback plan always.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How do you decide go or no-go?",
"Based on test results, open critical defects and readiness checklist."
]
}
],
[
"Branching",
"Which branching strategies have you used?",
"**Why they ask:** version control.\n\n**Answer:**\n\"Trunk-based development with feature flags for frequent releases, and GitFlow with release branches for scheduled releases. Trunk-based reduces merge pain; release branches suit regulated or mobile releases.\"\n\nTip: Trade-offs.",
"B",
"M",
null,
{
"f": [
"What are feature flags?",
"Switches that turn features on or off without deploying new code."
]
}
],
[
"Deployment",
"What deployment strategies reduce release risk?",
"**Why they ask:** risk reduction.\n\n**Answer:**\n\"Blue-green deployments switch traffic between two environments; canary releases send a small share of traffic first; rolling updates replace instances gradually. Each allows fast rollback.\"\n\nTip: Canary for gradual exposure.",
"D",
"M",
null,
{
"f": [
"When would you use blue-green?",
"When you need instant switch and rollback with full capacity on both sides."
]
}
],
[
"Versioning",
"How do you use semantic versioning?",
"**Why they ask:** standards.\n\n**Answer:**\n\"MAJOR for breaking changes, MINOR for new backward-compatible features, PATCH for fixes. It tells consumers what changed and the risk of upgrading.\"\n\nTip: Breaking equals major.",
"B",
"E",
null,
{
"f": [
"What is a release candidate?",
"A build that may become the final release if testing passes."
]
}
],
[
"Coordination",
"How do you coordinate releases across many teams?",
"**Why they ask:** coordination.\n\n**Answer:**\n\"Release calendar, dependency tracking, readiness reviews, clear owners, and a release train for shared timelines. Communication channels keep everyone aligned.\"\n\nTip: Release train.",
"B",
"M",
null,
{
"f": [
"What is a release train?",
"A fixed schedule where teams ship what's ready on each train."
]
}
],
[
"Hotfix",
"How do you handle an urgent hotfix?",
"**Why they ask:** incident.\n\n**Answer:**\n\"Assess severity, branch from the production version, make the minimal fix, run targeted tests and quick review, deploy with approval through the emergency change process, then merge back to main.\"\n\nTip: Merge back to main.",
"B",
"M",
null,
{
"f": [
"What's the risk of hotfixes?",
"Skipping tests can introduce new problems."
]
}
],
[
"Metrics",
"Which release metrics do you track?",
"**Why they ask:** DORA metrics.\n\n**Answer:**\n\"Deployment frequency, lead time for changes, change failure rate and time to restore service — the DORA metrics — plus release delays and rollback count.\"\n\nTip: DORA metrics.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is change failure rate?",
"The share of deployments causing incidents or rollbacks."
]
}
]
]);
