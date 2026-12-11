// ai-pm — deepen
QB["ai-pm"] = (QB["ai-pm"] || []).concat([
[
"Discovery",
"How do you decide if a problem needs AI?",
"**Why they ask:** judgment.\n\n**Answer:**\n\"Start with the user problem and data. If rules or simple software solve it reliably, use them. AI fits when patterns are complex, data exists, and some errors are acceptable or can be handled by humans.\"\n\nTip: Not everything needs AI.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What's a sign AI is the wrong tool?",
"When you need 100% accuracy with no human review."
]
}
],
[
"Evaluation",
"How do you evaluate an LLM feature before launch?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Build an evaluation set from real use cases, define metrics like accuracy, helpfulness and safety, use human review plus automated graders, compare versions, and set launch thresholds.\"\n\nTip: Eval set first.",
"D",
"M",
null,
{
"f": [
"What is an LLM-as-judge?",
"Using a model to score outputs against criteria, checked with human samples."
]
}
],
[
"Metrics",
"Which metrics would you track after launch?",
"**Why they ask:** product metrics.\n\n**Answer:**\n\"Adoption, task success, user ratings, time saved, escalation or override rates, cost per request, latency and safety incidents.\"\n\nTip: Task success over usage.",
"B",
"M",
null,
{
"f": [
"Why track override rates?",
"They show when users don't trust or accept AI output."
]
}
],
[
"Cost",
"How do you manage the cost of an AI feature?",
"**Why they ask:** economics.\n\n**Answer:**\n\"Choose the smallest model that meets quality, cache results, limit context size, batch requests, and monitor cost per user. Price the feature to cover cost.\"\n\nTip: Smallest model that works.",
"D",
"M",
null,
{
"f": [
"How does context length affect cost?",
"More tokens per request means higher cost and latency."
]
}
],
[
"Trust",
"How do you design for user trust in AI?",
"**Why they ask:** UX.\n\n**Answer:**\n\"Show sources, express uncertainty, allow easy correction and feedback, keep humans in control for important actions, and explain limitations.\"\n\nTip: Show sources.",
"B",
"M",
null,
{
"f": [
"What is human-in-the-loop?",
"A design where people review or approve AI actions."
]
}
],
[
"Roadmap",
"How do you plan a roadmap when AI models change so fast?",
"**Why they ask:** strategy.\n\n**Answer:**\n\"Focus on user problems and data advantages, design model-agnostic architecture, run quick experiments, and revisit plans quarterly.\"\n\nTip: Model-agnostic.",
"D",
"S",
null,
{
"f": [
"What is a durable advantage in AI products?",
"Proprietary data, workflows and distribution, not the model alone."
]
}
]
]);
