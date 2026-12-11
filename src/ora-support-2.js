// Production Support — part 2
QB["ora-support"] = (QB["ora-support"] || []).concat([
[
"Triage",
"How do you triage a new ticket?",
"**Why they ask:** daily work.\n\n**Answer:**\n\"Confirm the issue and impact, reproduce it if possible, check known issues and recent changes, classify priority, and assign. Clear notes speed up resolution.\"\n\nTip: Reproduce and check recent changes.",
"B",
"E",
null,
{
"t": 1,
"f": [
"What info do you ask the user for?",
"Steps, screenshots, transaction numbers and time it happened."
]
}
],
[
"Scheduled Processes",
"How do you monitor scheduled processes?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Review job statuses daily in the Scheduled Processes page or reports, investigate errors and warnings, check durations, and alert owners. Critical jobs like accounting and imports are watched during close.\"\n\nTip: Daily review.",
"B",
"E",
null,
{
"f": [
"What do you check when a job errors?",
"Its log and output files for the error message."
]
}
],
[
"Change Requests",
"How do you handle enhancement requests in support?",
"**Why they ask:** demand management.\n\n**Answer:**\n\"Log the request, understand the business need, estimate effort, get prioritization from the business owner, and follow change management for build, testing and deployment.\"\n\nTip: Business owner prioritizes.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What if many teams want enhancements at once?",
"Use governance to prioritize by business value."
]
}
],
[
"Communication",
"How do you communicate during a system outage?",
"**Why they ask:** incident communication.\n\n**Answer:**\n\"Notify users quickly with what's affected and the workaround, give regular updates, and confirm resolution. A short post-incident summary helps trust.\"\n\nTip: Regular updates.",
"B",
"E",
null,
{
"f": [
"What channel do you use?",
"Email, Teams or Slack, plus a status page if available."
]
}
],
[
"Data Fixes",
"How do you handle requests to fix data directly?",
"**Why they ask:** controls.\n\n**Answer:**\n\"In Fusion, direct database changes aren't possible, so fixes use the application, import tools or Oracle Support data fixes. All fixes need approval and documentation for audit.\"\n\nTip: Approved, documented fixes.",
"D",
"M",
null,
{
"f": [
"When do you need an Oracle data fix?",
"When data is corrupted by a bug and can't be fixed in the application."
]
}
],
[
"Training",
"How do you reduce tickets through training?",
"**Why they ask:** prevention.\n\n**Answer:**\n\"Identify common how-to questions, create short guides and videos, run refreshers before close or new features, and share tips in newsletters.\"\n\nTip: Short guides.",
"B",
"E",
null,
{
"f": [
"How do you measure training impact?",
"Fewer how-to tickets in that area."
]
}
],
[
"Career",
"How do you grow from support into a consultant or architect role?",
"**Why they ask:** career.\n\n**Answer:**\n\"Learn the end-to-end processes behind tickets, take on enhancements and projects, get certified, and document designs. Support experience gives strong troubleshooting skills.\"\n\nTip: Take on enhancements.",
"B",
"E",
null,
{
"f": [
"Which certification would you pursue?",
"An Oracle Cloud implementation certification in your module."
]
}
]
]);
