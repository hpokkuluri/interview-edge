// sec-aisec — generated from src/sec-aisec-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// AI Security / ML Red Team Engineer. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["sec-aisec"] = (QB["sec-aisec"] || []).concat([
["Role", "What does an AI security / ML red team engineer do?", "**Why they ask:** the opening question to frame an emerging discipline.\n\n**Answer:**\n\"I help an organization build and deploy AI and machine-learning systems securely — finding and reducing the ways a model or an AI-powered application could be abused, manipulated, or made to leak or do harm. That spans threat modeling AI systems, testing deployed LLM applications for weaknesses like prompt injection, reviewing the model supply chain and data pipeline, and working with engineering to put guardrails and monitoring in place. The red-team side means thinking adversarially to find problems before a real attacker does, but always in-scope, authorized, and oriented toward fixing them. It blends traditional security with the new failure modes that come from probabilistic models.\"\n\nTip: Secure AI systems end to end — threat model, test adversarially in-scope, and build guardrails and monitoring with engineering.", "B", "M", null, {"t":1,"f":["How is this different from traditional application security?","Classic appsec still applies to the surrounding app, but AI adds new, probabilistic failure modes — a model can be manipulated by its inputs, leak training data, or behave unpredictably — that aren't covered by patching code or fixing injection in the usual sense."]}],
["Threat Model", "How would you threat model an LLM-powered application?", "**Why they ask:** structured threat modeling is the foundation of the role.\n\n**Answer:**\n\"I map the system: the model, its prompts and system instructions, the data sources it reads, the tools or actions it can take, who can send it input, and what it can affect. Then I reason about what an adversary could do at each boundary — can untrusted content reach the model and influence it, what's the blast radius if the model is manipulated, what sensitive data or privileged actions are reachable. The critical shift from normal threat modeling is that the model's inputs are a trust boundary: content it ingests, even indirectly, can act like instructions. So I focus hard on where untrusted data flows into the model and what the model is empowered to do with its output.\"\n\nTip: Map model, prompts, data, tools, and actors; treat model inputs as a trust boundary and minimize blast radius of manipulation.", "D", "S", null, {"t":1,"f":["Why treat model input as a trust boundary?","Because an LLM doesn't cleanly separate instructions from data — text it reads can influence its behavior. So any untrusted content reaching it, directly or via a document or webpage, must be treated as potentially adversarial."]}],
["Prompt Injection", "Explain prompt injection and why it's hard to fully solve.", "**Why they ask:** it's the signature vulnerability of LLM apps.\n\n**Answer:**\n\"Prompt injection is when untrusted input causes a model to ignore its intended instructions and follow the attacker's instead — because the model processes instructions and data in the same text stream and can't reliably tell which is which. Direct injection is a user typing it; indirect is more dangerous — malicious instructions hidden in a document, email, or web page the model later reads as part of a task. It's hard to fully solve because it's rooted in how these models work, not a bug you patch once. So the defense is architectural: don't rely on the model to resist it perfectly — limit what the model can do, isolate untrusted content, and gate consequential actions.\"\n\nTip: Injection exploits the model mixing instructions and data; indirect injection via ingested content is the real risk — defend architecturally, not by trusting the model.", "D", "S", null, {"t":1,"f":["Why is indirect prompt injection especially dangerous?","The payload rides in content the system fetches on the user's behalf — a webpage, a file, an email — so it can trigger without the legitimate user doing anything suspicious, and it scales to anyone whose agent reads that content."]}],
["Defense", "How do you actually defend against prompt injection in a deployed system?", "**Why they ask:** they want practical, layered mitigation, not despair.\n\n**Answer:**\n\"Layered defense, because no single control is sufficient. Architecturally: least privilege — give the model only the tools and data access it truly needs, so a manipulated model can't do much. Keep a human approval step on high-consequence actions like sending money or deleting data. Isolate and clearly delimit untrusted content, and don't let the model's output directly execute privileged operations without checks. Add input and output filtering as a layer, not the only layer. Monitor and log model interactions to detect abuse. And constrain the output — structured, validated responses rather than free-form commands. The mindset is assume injection can happen and ensure the damage is bounded.\"\n\nTip: Least privilege, human-in-the-loop for consequential actions, isolate untrusted content, validate outputs, and monitor — defense in depth, assume injection succeeds.", "D", "S", null, {"t":1,"f":["Why not just filter malicious prompts and be done?","Filters catch known patterns but attackers rephrase endlessly, so filtering alone is brittle. It's a useful layer, but the durable protection is limiting the model's privileges and gating its consequential actions."]}],
["Data Poisoning", "What is data or model poisoning?", "**Why they ask:** supply-chain and training-time risks are core AI security.\n\n**Answer:**\n\"Poisoning is corrupting what a model learns from. Data poisoning means tampering with training or fine-tuning data so the model learns wrong or malicious behavior — including backdoors, where the model behaves normally except on a specific trigger. It matters because models are often trained on large, scraped, or third-party datasets that are hard to fully vet. There's also model poisoning via a compromised pre-trained model or a tampered artifact from an untrusted source. Defenses lean on supply-chain hygiene: vet and track data provenance, control who can contribute to training data, validate datasets, pin and verify model artifacts, and test the model's behavior for anomalies before deploying.\"\n\nTip: Poisoning corrupts training data or model artifacts (including backdoors); defend with data provenance, supply-chain controls, and behavioral testing.", "D", "S", null, {"f":["What's a backdoor in a poisoned model?","A hidden behavior where the model acts normally until it sees a specific trigger input, then does what the attacker intended. It's dangerous because normal testing doesn't reveal it unless you know the trigger."]}],
["Data Leakage", "How can models leak sensitive data, and how do you prevent it?", "**Why they ask:** confidentiality is a top AI risk in practice.\n\n**Answer:**\n\"A few paths. A model can regurgitate sensitive content from its training or fine-tuning data. In RAG systems it can surface documents the current user shouldn't see if access control isn't enforced on retrieval. And system prompts or connected data can be extracted through clever queries. Prevention: don't train or fine-tune on sensitive data you can't afford to have surfaced; enforce the user's actual permissions at the retrieval layer so the model only ever sees what that user is entitled to; minimize sensitive data in prompts and context; and treat the system prompt as non-secret since it can leak. Output filtering for things like PII is a backstop, not the primary control.\"\n\nTip: Enforce per-user access at retrieval, avoid training on data you can't expose, minimize sensitive context, and don't rely on the system prompt staying secret.", "D", "S", null, {"t":1,"f":["Why enforce access control at the retrieval layer specifically?","Because the model will faithfully use whatever documents it's given. If retrieval hands it content the user isn't authorized for, the model may reveal it — so authorization has to happen before retrieval, not be left to the model's discretion."]}],
["Red Teaming", "How do you run an AI red team exercise?", "**Why they ask:** the adversarial-testing methodology is central.\n\n**Answer:**\n\"Like any red team, it starts with scope, rules of engagement, and authorization in writing — I only test systems I'm cleared to test. Then I define goals tied to the threat model: can I get the system to leak data, perform an unauthorized action, bypass safety guardrails, or be manipulated via ingested content. I probe systematically across those categories, document what works with reproducible steps, and rate impact and likelihood. Crucially I partner with the builders — the point is to improve the system, so findings come with concrete remediation and I retest fixes. I also watch for test-data safety and avoid generating genuinely harmful artifacts even while demonstrating a weakness.\"\n\nTip: Authorized scope first, goal-driven probing from the threat model, reproducible findings with impact ratings, remediation and retest — all to improve the system.", "D", "S", null, {"f":["Why is written authorization and scope so important here?","Testing AI systems can touch real data, real users, and production behavior. Clear authorization and scope keep the work legal, safe, and trusted — the same rules-of-engagement discipline as any penetration test."]}],
["Guardrails", "What are guardrails, and what are their limits?", "**Why they ask:** guardrails are oversold and understood poorly.\n\n**Answer:**\n\"Guardrails are controls around a model's inputs and outputs — content filters, classifiers that flag unsafe or off-policy requests and responses, allowlists for tools, output validators, and topic or policy constraints. They're valuable as a layer: they catch a lot of obvious abuse and policy violations. But their limit is that they're probabilistic and bypassable — determined attackers rephrase to evade classifiers, and over-tight guardrails hurt legitimate users with false positives. So I treat guardrails as one layer in defense-in-depth, not a security boundary I'd bet everything on. The hard architectural controls — least privilege, human approval, access control — are what bound the real damage.\"\n\nTip: Guardrails (filters, classifiers, validators) are a useful but bypassable layer — pair them with hard architectural controls; don't treat them as the boundary.", "D", "S", null, {"f":["How do you balance guardrail strictness against usability?","Tune by risk: tighter on high-consequence paths, looser on low-risk ones, and measure false-positive rates on real traffic. Over-blocking drives users to work around the system, which can be worse than the risk you're mitigating."]}],
["Agentic Risk", "What new risks do AI agents with tool access introduce?", "**Why they ask:** autonomous agents are the fastest-growing risk surface.\n\n**Answer:**\n\"When a model can take actions — call APIs, run code, browse, send messages, move money — the consequences of manipulating it go from 'bad text' to 'real-world action.' An indirect prompt injection in a document an agent reads could cause it to exfiltrate data or take an unauthorized action, all without the user noticing — the 'confused deputy' problem, where the agent acts with its privileges on the attacker's behalf. So for agents I'm strict about least privilege on tools, require confirmation for irreversible or sensitive actions, sandbox code execution, constrain what sites and data it can touch, and log every action for audit. The autonomy is exactly why the blast radius must be tightly bounded.\"\n\nTip: Tool-using agents turn manipulation into real actions (confused deputy) — enforce least privilege, confirm irreversible actions, sandbox, and log everything.", "D", "S", null, {"t":1,"f":["What's the 'confused deputy' problem for agents?","The agent has legitimate privileges and is tricked into misusing them on an attacker's behalf — so the action looks authorized because it technically is. Limiting the agent's privileges and gating sensitive actions is the mitigation."]}],
["Frameworks", "What standards or frameworks guide AI security work?", "**Why they ask:** grounding in recognized references shows maturity.\n\n**Answer:**\n\"A few I lean on. The OWASP Top 10 for LLM Applications catalogs the common risks — prompt injection, insecure output handling, data poisoning, excessive agency, and so on — and is a good checklist for app-level review. NIST's AI Risk Management Framework gives a broader governance structure for managing AI risk across the lifecycle. MITRE ATLAS maps adversarial techniques against ML systems, analogous to ATT&CK. And traditional standards still apply to the surrounding system. I use these to make sure I'm systematic and speaking a shared language with the team, while recognizing the field is young and evolving fast, so I don't treat any checklist as complete.\"\n\nTip: OWASP LLM Top 10, NIST AI RMF, and MITRE ATLAS — useful shared references, but the field is young so no checklist is complete.", "B", "M", null, {"f":["What is 'excessive agency' in the OWASP LLM list?","Giving an LLM system more capability, permissions, or autonomy than the task needs — so when it's manipulated, it can do disproportionate damage. The fix is least privilege and limiting the actions it can take unattended."]}],
["Adversarial ML", "What are adversarial examples and evasion attacks?", "**Why they ask:** classic ML security beyond LLMs.\n\n**Answer:**\n\"Adversarial examples are inputs crafted to fool a model into a wrong output while looking normal to a human — the textbook case is small, carefully chosen perturbations to an image that make a classifier misread it, or inputs designed to evade a spam or malware or fraud detector. Evasion happens at inference time against a deployed model. They matter wherever a model is making a security-relevant decision, because attackers will probe it. Defenses are imperfect but include adversarial training, input preprocessing, ensembles, confidence thresholds, and — importantly — not relying on a single model as the sole gate for a high-stakes decision. Defense in depth again.\"\n\nTip: Adversarial examples are crafted inputs that fool a model at inference; defend with adversarial training and by not making one model the sole high-stakes gate.", "D", "S", null, {"f":["Why not rely on a single model to detect fraud or malware?","Because a determined attacker can probe and craft evasive inputs against it. Layering the model with rules, other signals, and human review makes evasion much harder than beating one model."]}],
["Scenario", "Your company wants to ship an AI assistant that can read customer emails and take actions in their account. How do you approach securing it?", "**Why they ask:** a realistic end-to-end design question.\n\n**Answer:**\n\"This is high-risk because untrusted content — the emails — flows into a model that can act on accounts, a textbook indirect-injection setup. I'd threat model first, then design for bounded blast radius: least-privilege scoping so it can only perform a small set of actions, human confirmation for anything consequential or irreversible, and strict separation so email content is treated as untrusted data, never trusted instructions. Enforce the user's real permissions on anything it accesses, validate and constrain its outputs, log every action for audit and anomaly detection, and rate-limit. Then red team it against injection and data-leak goals before launch, and roll out gradually with monitoring. I'd push back on shipping unattended high-privilege actions early.\"\n\nTip: Treat emails as untrusted, scope least privilege, require confirmation on consequential actions, enforce permissions, log and monitor, red team, and roll out gradually.", "D", "S", null, {"t":1,"f":["Which single control helps most here?","Human-in-the-loop confirmation on consequential actions — it means even a successful injection can't silently cause irreversible harm. Combined with least privilege, it bounds the damage regardless of how the model is manipulated."]}],
["Collaboration", "How do you work with ML and product teams without being the 'department of no'?", "**Why they ask:** AI security only works if it's embedded, not bolted on.\n\n**Answer:**\n\"I try to be an enabler who helps ship safely, not a gate that says no at the end. That means engaging early in design when changes are cheap, framing risks in terms of business impact and realistic likelihood rather than theoretical fear, and bringing concrete, workable mitigations instead of just objections. I prioritize — not every risk is worth blocking a launch, so I'm clear about what's a must-fix versus a monitor-and-improve. I also help teams build secure patterns and reusable guardrail components so security scales. Credibility comes from being pragmatic and right, and from understanding the product goals, not from vetoing things.\"\n\nTip: Engage early, frame risk by real impact, bring workable mitigations, prioritize must-fix vs monitor — enable safe shipping, don't just veto.", "D", "M", null, {"f":["How do you prioritize which AI risks to fix before launch?","By impact and likelihood: a plausible path to data leakage or an unauthorized consequential action is a must-fix; a low-impact or highly theoretical issue can be monitored and improved post-launch. Tie the call to real blast radius."]}],
["Closing", "Why AI security, and what makes someone effective at it?", "**Why they ask:** motivation and fit for a fast-moving field.\n\n**Answer:**\n\"It sits at the intersection of two things I care about — security and the way AI is reshaping software — and the problems are genuinely new, which I find energizing. Effective people here combine solid security fundamentals with real understanding of how models actually work, so they neither hand-wave the ML nor over-trust it. You need adversarial curiosity balanced with a builder's pragmatism, because the goal is to ship useful AI safely, not to stop it. And intellectual humility: the field changes monthly, defenses are imperfect, and anyone claiming a silver bullet is wrong. Staying curious, current, and honest about limits is what makes someone good at it.\"\n\nTip: Security fundamentals + real ML understanding + adversarial curiosity + pragmatism and humility in a fast-changing field.", "B", "M", null, {"f":["How do you stay current in such a fast-moving area?","Follow the research and incident write-ups, track evolving references like the OWASP LLM list and MITRE ATLAS, test new attack and defense ideas hands-on in a lab, and share learnings with the community — treating knowledge as perishable."]}]
]);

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
