// tc-observ — deepen
QB["tc-observ"] = (QB["tc-observ"] || []).concat([
[
"Pillars",
"What are the three pillars of observability?",
"**Why they ask:** basics.\n\n**Answer:**\n\"Metrics for numeric trends like latency and error rates, logs for detailed events, and traces for following a request across services. Together they help find and explain problems.\"\n\nTip: Plus events and profiles in modern stacks.",
"B",
"E",
null,
{
"t": 1,
"f": [
"When are traces most useful?",
"Finding where latency comes from in microservices."
]
}
],
[
"SLOs",
"How do you define SLIs and SLOs?",
"**Why they ask:** reliability targets.\n\n**Answer:**\n\"An SLI is a measure of user experience, like percentage of successful requests under 300 ms. An SLO is the target, like 99.9% over 30 days. The error budget is what's left to spend on risk.\"\n\nTip: Error budget.",
"D",
"M",
null,
{
"f": [
"What happens when the error budget is spent?",
"Teams slow feature releases and focus on reliability."
]
}
],
[
"Alerting",
"How do you avoid alert fatigue?",
"**Why they ask:** alert design.\n\n**Answer:**\n\"Alert on symptoms users feel, like SLO burn rate, not every cause; make alerts actionable with runbooks; route to the right team; and review noisy alerts regularly.\"\n\nTip: Symptom-based alerts.",
"B",
"M",
null,
{
"f": [
"What is burn-rate alerting?",
"Alerting when the error budget is being used up too fast."
]
}
],
[
"OpenTelemetry",
"What is OpenTelemetry and why use it?",
"**Why they ask:** standards.\n\n**Answer:**\n\"An open standard and SDKs for collecting metrics, logs and traces, vendor-neutral. It avoids lock-in and gives consistent instrumentation across services.\"\n\nTip: Vendor-neutral.",
"B",
"M",
null,
{
"f": [
"What is a span?",
"A single operation within a trace, with timing and attributes."
]
}
],
[
"Cost",
"How do you control observability costs?",
"**Why they ask:** cost management.\n\n**Answer:**\n\"Sample traces, set log retention by value, drop noisy logs, aggregate metrics, and watch high-cardinality labels. Agree data value with teams.\"\n\nTip: Watch cardinality.",
"D",
"M",
null,
{
"f": [
"What is high cardinality?",
"Labels with many unique values, like user IDs, which explode metric storage."
]
}
],
[
"Dashboards",
"What makes a good service dashboard?",
"**Why they ask:** design.\n\n**Answer:**\n\"Golden signals — latency, traffic, errors and saturation — at the top, linked to SLOs, with drill-downs to dependencies and recent deployments.\"\n\nTip: Golden signals.",
"B",
"E",
null,
{
"f": [
"Why show deployments on dashboards?",
"Many incidents follow changes, so it speeds diagnosis."
]
}
]
]);
