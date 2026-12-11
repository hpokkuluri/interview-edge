// ai-pm — generated from src/ai-pm-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// AI Product Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["ai-pm"] = (QB["ai-pm"] || []).concat([
["Role", "How is an AI Product Manager different from a traditional PM?", "**Why they ask:** they want to know you understand what's genuinely different about building AI products.\n\n**Answer:**\n\"The core PM job is the same — understand the user, define the problem, prioritize, ship value. What's different is that AI products are probabilistic, not deterministic: the model gives a likely answer, not a guaranteed one, so I have to design for being wrong some of the time. I work closely with data and ML, and the product's quality depends on data and evaluation, not just code. Timelines are fuzzier because you don't know if a model will hit the bar until you try. And I own new concerns — evals, hallucinations, bias, cost per query, latency, and trust. So it's traditional product thinking applied to a system that's statistical and data-dependent rather than rule-based.\"\n\nTip: Same PM fundamentals, but designing for probabilistic output, data dependence, evals, and trust.", "B", "M", null, {"t":1,"f":["What's the biggest mindset shift from traditional PM?","Accepting the product is probabilistic — you design for graceful failure and measure quality statistically, not pass/fail."]}],
["Scoping", "How do you decide whether a problem actually needs AI or ML?", "**Why they ask:** over-applying AI is a classic failure, and they want disciplined judgment.\n\n**Answer:**\n\"I start from the user problem, not the technology. AI is the right tool when the task involves patterns too complex or varied for explicit rules — understanding language, images, recommendations, prediction from messy data — and when you have the data to learn from and can tolerate some error. If a problem can be solved with simple rules, a lookup, or deterministic logic, that's usually cheaper, more reliable, and more explainable, so I'd do that. I also weigh whether the cost and risk of being wrong are acceptable, and whether there's enough quality data. 'We should use AI' is never a reason; 'this problem has patterns we can't hand-code and data to learn them, and users can tolerate occasional errors' is.\"\n\nTip: Use AI for pattern problems with data and error tolerance — not where simple deterministic logic works.", "D", "S", null, {"t":1,"f":["What's a sign you're forcing AI where it doesn't belong?","The task has clear rules or needs guaranteed correctness — then a deterministic solution is cheaper and more trustworthy."]}],
["Build vs buy", "How do you decide between using a foundation model API, fine-tuning, or building your own model?", "**Why they ask:** this is a central, high-stakes decision for modern AI products.\n\n**Answer:**\n\"I default to the simplest thing that meets the bar. For most language or generative use cases, calling a strong foundation model API with good prompting and retrieval gets you far, fast, with no training. If the base model lacks specific knowledge, I'd add retrieval-augmented generation to ground it in our data before anything heavier. I'd consider fine-tuning when I need a consistent style, format, or a narrow task the base model does inconsistently, and I have quality examples. Training a model from scratch is rarely justified — only when the domain is truly specialized, no good model exists, and you have the data and ML depth. I weigh cost, latency, data privacy, control, and how much differentiation the model itself provides versus the product around it.\"\n\nTip: Start with an API plus prompting/RAG; fine-tune for consistency; train from scratch only in rare specialized cases.", "D", "S", null, {"t":1,"f":["When does RAG beat fine-tuning?","When the gap is missing knowledge or freshness — retrieval grounds the model in your current data, while fine-tuning mainly shapes behavior and style."]}],
["Evaluation", "How do you evaluate an AI feature's quality before and after launch?", "**Why they ask:** evals are the defining discipline of AI PM, and weak evaluation is where products fail.\n\n**Answer:**\n\"Evaluation is the backbone. Before launch I build an eval set — a representative collection of inputs with known good outputs or clear quality criteria — and score the model against it, so I can compare prompts, models, and versions objectively instead of by vibes. For generative tasks where there's no single right answer, I use a mix: human rating on dimensions like accuracy, helpfulness, and safety; automated checks; and increasingly LLM-as-judge for scale, validated against human judgment. After launch I monitor real usage — thumbs up/down, task success, escalations, and sampling outputs for review. For example, before changing a prompt I'd run it against a few hundred eval cases and only ship if quality holds or improves. Without evals you're flying blind, because a change that helps one case can quietly break ten others.\"\n\nTip: Build a representative eval set, score objectively before shipping, and monitor real outputs after — never ship on vibes.", "D", "S", null, {"t":1,"f":["What's 'LLM-as-judge' and its limitation?","Using a model to score outputs at scale — fast and cheap, but you must validate its judgments against human raters, as it has its own biases."]}],
["Hallucination", "How do you design a product to handle hallucinations and model errors?", "**Why they ask:** managing being wrong is the hardest part of shipping AI responsibly.\n\n**Answer:**\n\"I start by accepting the model will sometimes be confidently wrong, and design so that's not catastrophic. Technically, grounding with retrieval and citing sources reduces fabrication and lets users verify. In the UX, I set expectations — present output as a draft or suggestion, make it easy to check and edit, and show sources or confidence where honest to do so. I match the autonomy to the stakes: in high-stakes domains I keep a human in the loop and don't let the model act unchecked, while in low-stakes cases more automation is fine. I give users an easy way to correct or flag bad output, and I monitor error rates. The goal is a product that's useful despite imperfection and fails gracefully, rather than pretending the model is always right.\"\n\nTip: Ground and cite, set draft-not-truth expectations, match autonomy to stakes, and make correction easy.", "D", "S", null, {"t":1,"f":["How does the stakes of a task change your design?","High-stakes tasks need human review and verifiable output; low-stakes ones can be more automated — autonomy should scale with the cost of being wrong."]}],
["Metrics", "What metrics do you use for an AI product beyond accuracy?", "**Why they ask:** accuracy alone is a poor guide, and they want a fuller picture.\n\n**Answer:**\n\"Accuracy or task quality matters, but I pair it with the business and experience metrics any product has: does the feature actually drive engagement, retention, task success, or efficiency for the user. Then AI-specific operational metrics: latency, because slow AI feels broken; cost per query, because generative calls add up and can wreck margins at scale; and reliability. I watch user trust signals — acceptance or edit rates, thumbs up/down, how often people fall back to doing it manually. And safety metrics — rate of harmful or policy-violating outputs. I resist optimizing a single model score in isolation; the real question is whether the product delivers value reliably, affordably, and safely, so I balance quality against cost, speed, and trust.\"\n\nTip: Balance task quality with engagement, latency, cost-per-query, trust signals, and safety — not accuracy alone.", "D", "S", null, {"f":["Why track cost per query so closely?","Generative calls cost real money per use, so a feature that's great but expensive can be unprofitable at scale — cost shapes what's viable."]}],
["Data", "What's the AI PM's responsibility around data?", "**Why they ask:** data quality and governance make or break AI products, and PMs own more of this than they expect.\n\n**Answer:**\n\"Data is the product's raw material, so I care about it a lot. I make sure we have the right data to build and evaluate the feature, that it's representative of real users so the model doesn't fail for whole segments, and that its quality is good, because garbage in means garbage out. I'm responsible for the governance side too: are we allowed to use this data, is it handled per privacy rules and consent, are we exposing anything sensitive, and what's our policy on using customer data to improve models. I also think about the data flywheel — can the product generate feedback data that makes it better over time. I partner with data teams and legal, but I own making sure the data foundation is sound, representative, and compliant.\"\n\nTip: Own data fitness, representativeness, privacy/consent, and the feedback flywheel — garbage in, garbage out.", "D", "M", null, {"f":["What's a data flywheel?","When product usage generates feedback or labeled data that improves the model, which improves the product, which attracts more usage — a compounding loop."]}],
["Responsible AI", "How do you think about bias, fairness, and responsible AI in a product?", "**Why they ask:** responsible AI is now core to the role, and they want principled, practical thinking.\n\n**Answer:**\n\"I treat it as a real product requirement, not a checkbox. Bias creeps in through training data that underrepresents or skews against groups, so I check that the model performs acceptably across segments, not just on average, and that failures don't land disproportionately on one group. I think about harms the feature could cause — misleading people, unfair decisions, enabling misuse — and design guardrails, such as restricting high-risk uses, adding human review for consequential decisions, and being transparent that it's AI. I'd involve diverse perspectives in testing and set clear policies for what the product won't do. I'm honest that you can't make a model perfectly unbiased, so the responsible path is to measure, mitigate, keep humans in the loop for high-stakes calls, and be transparent about limitations.\"\n\nTip: Measure performance across segments, design guardrails and human review for high-stakes uses, and be transparent.", "D", "S", null, {"t":1,"f":["Where does bias usually enter?","Mostly through training data that's unrepresentative or reflects historical skew — the model learns and can amplify those patterns."]}],
["Prototyping", "How do you prototype and validate an AI feature quickly?", "**Why they ask:** AI feasibility is uncertain, so fast validation is a key skill.\n\n**Answer:**\n\"Because you don't know if the model will hit the bar until you try, I de-risk feasibility early and cheaply. I'd start with prompt-based prototypes against a foundation model on real examples to see if the quality is even in the ballpark before committing to a build. I use 'Wizard of Oz' or human-in-the-loop prototypes to test the experience and demand before the AI is fully built — sometimes a human stands in for the model to validate that users want the outcome. I test against my eval set to get an honest read on quality, and I put early versions in front of a few real users. The aim is to answer two questions fast: can the model actually do this well enough, and do users want it — before spending heavily.\"\n\nTip: Prompt prototypes and Wizard-of-Oz tests answer feasibility and demand cheaply before a full build.", "D", "M", null, {"f":["What's a Wizard-of-Oz prototype?","One where a human secretly performs the task the AI eventually will, so you test the experience and demand before building the model."]}],
["Collaboration", "How do you work with ML engineers and data scientists as a PM?", "**Why they ask:** AI PMs succeed or fail on this cross-functional relationship.\n\n**Answer:**\n\"I bring the problem, the user, the quality bar, and the business framing; they bring how to model it. I don't need to write the model, but I do need enough literacy to have a real conversation — understand what's feasible, what a metric means, and where the risks are. I define success in terms the team can optimize against — a clear eval and acceptance criteria — and I protect time for the research uncertainty that AI work involves, because you can't always commit to a date. I translate between the technical team and the business, setting honest expectations about what the model can and can't do. The relationship works when I'm a credible partner on the tradeoffs, not just handing over a spec and a deadline.\"\n\nTip: Own problem, quality bar, and business framing; bring enough ML literacy to partner on tradeoffs, not dictate.", "B", "M", null, {"f":["How much ML depth does an AI PM need?","Enough to understand feasibility, metrics, and risks and converse credibly — you don't build models, but you can't be clueless about them."]}],
["Cost", "A feature works great in testing but is too expensive and slow at scale. What do you do?", "**Why they ask:** cost and latency are real constraints that separate demos from products.\n\n**Answer:**\n\"This is common with large models. I'd look at levers in order of impact and effort. Often you can use a smaller or cheaper model for most requests and reserve the expensive one for hard cases — a routing or cascade approach. Caching repeated or similar queries cuts both cost and latency. Tightening prompts and limiting output length reduces token cost. Techniques like distillation or fine-tuning a smaller model can match quality on your specific task more cheaply. I'd also question whether every request needs the full AI treatment, or whether some can be handled with cheaper logic. And I'd weigh the cost against the value the feature delivers — sometimes the right answer is to limit it to where it pays off. The goal is to get quality within a cost and latency budget the business can sustain.\"\n\nTip: Route to smaller models, cache, trim prompts/outputs, distill — fit quality into a sustainable cost and latency budget.", "D", "S", null, {"f":["What's a model cascade?","Try a cheap, fast model first and only escalate to the expensive model when the cheap one's confidence or quality is insufficient."]}],
["Roadmap", "How do you build an AI product roadmap given how fast the field moves?", "**Why they ask:** planning amid rapid change tests strategic judgment.\n\n**Answer:**\n\"I anchor on durable user problems rather than specific models, because the problem outlasts whatever model is best this quarter. I separate the stable product vision from the fast-moving implementation, and I build so I can swap models as better ones arrive — avoiding hard lock-in to one provider where I can. I keep a near-term roadmap that's concrete and a longer-term one that's directional, and I revisit frequently because a capability that's impossible today may be trivial in a few months. I place some bets on emerging capabilities while keeping the core reliable. The discipline is staying obsessed with the user problem and treating the AI as a fast-evolving means to solve it, so I ride improvements instead of being whipsawed by them.\"\n\nTip: Anchor on durable user problems, keep models swappable, and revisit often as capabilities jump.", "D", "S", null, {"f":["How do you avoid over-committing to one model or vendor?","Design an abstraction layer so you can swap models, and avoid building deep dependencies that are costly to change when a better option appears."]}],
["Behavioral", "Tell me about an AI feature you shipped and what you learned.", "**Why they ask:** they want evidence of real AI product judgment, including honest lessons.\n\n**Answer:**\n\"I'd describe it concretely: the user problem, why AI was the right fit, how I validated feasibility and quality with evals, the key tradeoffs — like cost versus quality or autonomy versus safety — and the measured outcome in user and business terms. Then the honest lessons: maybe users trusted it less than expected and I had to redesign for transparency, or edge cases needed more guardrails, or cost forced a model change. The structure is problem, approach, tradeoffs, outcome, and what I'd do differently. What I want to show is that I treated it as a product grounded in evaluation and user trust, learned from how it behaved in the real world, and adapted — not that it was flawless.\"\n\nTip: Problem → why AI → evals and tradeoffs → outcome → honest lessons on trust, cost, or edge cases.", "B", "M", null, {"f":["What's a common surprise when AI features hit real users?","Users trust and use them differently than in testing — real inputs are messier and trust must be earned, so you often redesign for transparency and control."]}],
["Closing", "Why AI product management, and what makes someone good at it?", "**Why they ask:** motivation and fit for a role blending product, data, and emerging tech.\n\n**Answer:**\n\"I'm drawn to it because AI genuinely changes what products can do, and the PM sits right at the intersection of real user problems and a fast-moving, powerful technology. A good AI PM pairs solid product fundamentals — user empathy, prioritization, judgment — with enough technical literacy to reason about models, data, and evals, plus comfort with ambiguity and probabilistic systems. You need rigor about measurement, because it's easy to be fooled by a good demo, and a strong sense of responsibility, because these systems can cause real harm if built carelessly. I like building things that are genuinely useful under uncertainty, earning user trust in a system that isn't perfect, and doing it thoughtfully. That mix of product craft, technical depth, and responsibility is exactly what I enjoy.\"\n\nTip: Product fundamentals plus technical literacy, measurement rigor, comfort with ambiguity, and responsibility.", "B", "M", null, {"f":["What separates a great AI PM from an average one?","Not being fooled by a slick demo — insisting on evals, real-world validation, and honest handling of failure and trust."]}]
]);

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
