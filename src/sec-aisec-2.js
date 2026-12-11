// sec-aisec — deepen
QB["sec-aisec"] = (QB["sec-aisec"] || []).concat([
[
"Prompt Injection",
"What is prompt injection and how do you defend against it?",
"**Why they ask:** top LLM risk.\n\n**Answer:**\n\"Prompt injection is when input text, from a user or from content the model reads, overrides the system's instructions — for example a web page telling an AI agent to send data elsewhere. Defenses include treating all external content as untrusted data, limiting tool permissions, requiring confirmation for sensitive actions, filtering outputs, and monitoring. There's no single complete fix, so you design for containment.\"\n\nTip: Design for containment.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What is indirect prompt injection?",
"Malicious instructions hidden in content the model reads, like documents or emails, rather than typed by the user."
]
}
],
[
"OWASP LLM",
"Which risks are in the OWASP Top 10 for LLM applications?",
"**Why they ask:** framework knowledge.\n\n**Answer:**\n\"Prompt injection, insecure output handling, training data poisoning, model denial of service, supply chain risks, sensitive information disclosure, insecure plugin design, excessive agency, overreliance and model theft. I use it as a checklist in design reviews.\"\n\nTip: Excessive agency matters for agents.",
"B",
"M",
null,
{
"f": [
"What is excessive agency?",
"Giving an AI system more permissions or autonomy than needed."
]
}
],
[
"Data Leakage",
"How do you prevent sensitive data leaking through AI tools?",
"**Why they ask:** data protection.\n\n**Answer:**\n\"Classify data, define what can be sent to which AI services, use enterprise agreements with no training on our data, redact sensitive fields, apply access controls on retrieval sources, and log usage.\"\n\nTip: Policy plus technical controls.",
"B",
"M",
null,
{
"f": [
"Why do RAG systems leak data?",
"They may retrieve documents the user shouldn't see unless permissions are enforced at retrieval."
]
}
],
[
"Red Teaming",
"How do you red-team an AI application?",
"**Why they ask:** testing.\n\n**Answer:**\n\"Define threats and misuse cases, test jailbreaks, prompt injection through every input channel, data extraction, harmful outputs and tool misuse, record results and retest after fixes. Combine manual creativity with automated attack suites.\"\n\nTip: Every input channel.",
"D",
"S",
null,
{
"f": [
"How often should you red-team?",
"Before launch and after significant model or prompt changes."
]
}
],
[
"Agents",
"What extra risks do AI agents with tools bring?",
"**Why they ask:** agentic security.\n\n**Answer:**\n\"Agents can take actions — send emails, change records, call APIs — so a manipulated agent causes real damage. Controls: least-privilege tools, human approval for high-impact actions, scoped credentials, rate limits, and audit logs of every action.\"\n\nTip: Human approval for high-impact actions.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What is a confused deputy problem?",
"When an agent with privileges is tricked into acting for an attacker."
]
}
],
[
"Governance",
"How do you set up AI security governance?",
"**Why they ask:** program building.\n\n**Answer:**\n\"Inventory AI use, risk-rate use cases, set policies for data and approved tools, require security reviews for new AI features, align with frameworks like NIST AI RMF, and train staff.\"\n\nTip: Inventory first.",
"B",
"S",
null,
{
"f": [
"What is NIST AI RMF?",
"A framework for managing AI risks: govern, map, measure and manage."
]
}
],
[
"Model Supply Chain",
"What are model supply chain risks?",
"**Why they ask:** supply chain.\n\n**Answer:**\n\"Downloaded models or datasets may contain malicious code, backdoors or poisoned data. Use trusted sources, scan model files, prefer safe formats, verify hashes and track versions.\"\n\nTip: Scan model files.",
"D",
"M",
null,
{
"f": [
"Why are pickle files risky?",
"They can execute code when loaded."
]
}
],
[
"Monitoring",
"What would you monitor in a production AI system?",
"**Why they ask:** detection.\n\n**Answer:**\n\"Unusual prompts and patterns, policy violations, tool calls, data access, cost spikes, and output filtering hits. Alerts route to the security team with context.\"\n\nTip: Tool calls and data access.",
"B",
"M",
null,
{
"f": [
"Why monitor cost?",
"Spikes can indicate abuse or denial-of-wallet attacks."
]
}
]
]);
