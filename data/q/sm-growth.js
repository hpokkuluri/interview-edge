// sm-growth — generated from src/sm-growth-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Growth Marketing Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["sm-growth"] = (QB["sm-growth"] || []).concat([
["Role", "What does a growth marketing manager do, and how is it different from traditional marketing?", "**Why they ask:** the opener to see if you understand growth as a discipline.\n\n**Answer:**\n\"Growth marketing is experiment-driven and spans the whole funnel, not just the top. Instead of running brand campaigns and hoping, I run a continuous loop of hypotheses and tests across acquisition, activation, retention and monetization, measure the impact, and double down on what works. I work closely with product and data because activation and retention often live inside the product, not in ads. Traditional marketing leans on channels and creative; growth leans on data, experimentation and the full lifecycle.\"\n\nTip: Experiment-driven, full-funnel, data- and product-adjacent.", "B", "M", null, {"t":1,"f":["Why is retention part of growth, not just acquisition?","Because acquiring users who churn is wasted spend; retention compounds and is usually the cheapest growth lever."]}],
["Funnel", "Walk me through the growth funnel you think in.", "**Why they ask:** funnel fluency is foundational.\n\n**Answer:**\n\"I use the AARRR framework: Acquisition (how people find you), Activation (first meaningful experience of value), Retention (do they come back), Referral (do they bring others), and Revenue (do they pay). I diagnose where the biggest drop-off is and focus there, because fixing a leaky activation step often beats pouring more into acquisition. For each stage I define a clear metric and run experiments to improve the conversion between stages.\"\n\nTip: Name AARRR and stress fixing the biggest leak before adding more top-of-funnel.", "D", "M", null, {"t":1,"f":["If acquisition is strong but retention is weak, where do you focus?","Retention and activation — a leaky bucket wastes acquisition spend, so plug the leak first."]}],
["Metrics", "Explain CAC, LTV and why the ratio matters.", "**Why they ask:** unit economics are the backbone of sustainable growth.\n\n**Answer:**\n\"CAC is customer acquisition cost — total sales and marketing spend divided by customers acquired. LTV is the gross-margin value a customer delivers over their lifetime. A common rule of thumb is an LTV:CAC of about 3:1 and a CAC payback under about 12 months, though it varies by business. If I'm acquiring customers for $300 who deliver $900 of margin and pay back in under a year, growth is healthy. If CAC rises or payback stretches, I slow spend and fix retention or conversion before scaling.\"\n\nTip: Watch LTV:CAC (~3:1) and CAC payback; don't scale spend on broken economics.", "D", "S", null, {"t":1,"f":["Why is CAC payback period as important as LTV:CAC?","Because a great LTV:CAC that takes years to pay back strains cash flow; payback speed governs how fast you can reinvest."]}],
["Experimentation", "How do you design and run a growth experiment?", "**Why they ask:** experimentation rigor is the core craft.\n\n**Answer:**\n\"I start with a clear hypothesis tied to a metric: 'simplifying signup to one screen will raise activation.' I define the primary metric, the minimum effect worth detecting, and the sample size and duration needed for significance. I run a controlled A/B test, avoid peeking and calling it early, and check for novelty effects. Then I decide: ship, iterate, or kill. I keep a backlog of experiments prioritized by expected impact, confidence and ease, so the team always has the highest-value test running.\"\n\nTip: Hypothesis, primary metric, proper sample size, no peeking, then ship/iterate/kill.", "D", "S", null, {"t":1,"f":["What's the risk of ending an A/B test early when it looks significant?","Peeking inflates false positives — you may ship a 'winner' that was just noise, so pre-commit to sample size and duration."]}],
["Prioritization", "You have 30 experiment ideas. How do you prioritize?", "**Why they ask:** growth is about throughput of good tests.\n\n**Answer:**\n\"I use a scoring framework like ICE — Impact, Confidence, Ease — or a similar PIE/RICE score. I estimate the potential impact on the target metric, how confident I am it'll work based on evidence, and how much effort it takes. High-impact, high-confidence, low-effort tests go first. I also make sure I'm testing where the funnel leaks most, not just where ideas are easiest. The goal is maximizing learning and wins per unit of effort.\"\n\nTip: Score by impact, confidence and ease, and bias toward the biggest funnel leak.", "D", "M", null, {"f":["What does the 'C' in ICE guard against?","Confidence keeps you from over-investing in exciting but unsupported ideas; it weights evidence."]}],
["Channels", "How do you evaluate and scale acquisition channels?", "**Why they ask:** channel strategy drives efficient acquisition.\n\n**Answer:**\n\"I test channels small, measure CAC and the quality of users they bring — not just volume — and scale the ones with healthy economics and good downstream retention. I watch for saturation: a channel's CAC usually rises as you scale it, so I diversify rather than over-rely on one. I also distinguish paid from organic and viral loops, because compounding channels like referral or SEO have better long-run economics even if they're slower to build.\"\n\nTip: Test small, judge by CAC and retention quality, diversify, and build compounding channels.", "D", "M", null, {"f":["Why not just pour budget into the one channel with lowest CAC?","CAC rises with scale and concentration is risky; diversifying protects you when a channel saturates or changes."]}],
["Activation", "What is activation and how do you improve it?", "**Why they ask:** activation is often the highest-leverage, underrated stage.\n\n**Answer:**\n\"Activation is a new user reaching their first real 'aha' moment of value quickly. I identify the activation metric — the early action that correlates with retention, like a team inviting a second member or completing a first project — then I remove friction in onboarding to get more users to that moment: fewer steps, clearer guidance, faster time-to-value. Improving activation often lifts retention and the whole funnel, which is why I treat it as prime real estate.\"\n\nTip: Find the action that predicts retention, then reduce friction to reach it fast.", "D", "S", null, {"f":["How do you find the right activation metric?","Analyze which early behaviors most strongly separate retained users from churned ones in cohort data."]}],
["Analytics", "How do you use cohort analysis and attribution?", "**Why they ask:** growth decisions rest on measurement.\n\n**Answer:**\n\"Cohort analysis groups users by when they joined and tracks their retention and behavior over time, so I can see whether a product or marketing change actually improved retention for newer cohorts. Attribution tells me which channels and touches drive conversions — last-touch is simple but undercredits early awareness, so I use multi-touch or incrementality tests where it matters. I lean on holdout and geo experiments to measure true incremental lift, because correlation in attribution dashboards can be misleading.\"\n\nTip: Cohorts reveal real retention trends; prefer incrementality tests over naive last-touch attribution.", "D", "S", null, {"f":["Why is last-touch attribution often misleading?","It gives all credit to the final click, undervaluing channels that created awareness earlier in the journey."]}],
["North star", "What is a north star metric and how do you choose one?", "**Why they ask:** focus matters; a bad metric misdirects a whole team.\n\n**Answer:**\n\"A north star is the single metric that best captures the core value users get and predicts sustainable growth — for a messaging app it might be messages sent between active users, not just signups. I choose one that reflects real value delivered, not a vanity number, and that the team can influence. Then I break it into input metrics people own. The point is alignment: everyone pulling toward genuine value rather than optimizing a metric that looks good but doesn't translate to retention or revenue.\"\n\nTip: Pick a metric that reflects delivered value and predicts growth, then decompose it into inputs.", "D", "M", null, {"t":1,"f":["What's wrong with using total signups as a north star?","Signups ignore whether users get value or stay, so you can grow the number while the business quietly churns."]}],
["Retention", "How do you improve retention and reduce churn?", "**Why they ask:** retention is where durable growth is won or lost.\n\n**Answer:**\n\"I diagnose where and why users drop — cohort curves, usage patterns, and talking to churned users. Then I attack the causes: strengthen onboarding and early habit formation, build engagement loops and triggers that bring users back, deliver ongoing value, and for subscriptions, reduce involuntary churn from failed payments. I segment because reasons differ by user type. A flattening retention curve, where a stable base keeps using the product, is the signal that there's genuine product-market fit to scale.\"\n\nTip: Diagnose churn causes, strengthen early habits and engagement loops, and watch the retention curve flatten.", "D", "S", null, {"f":["What does a retention curve that never flattens tell you?","That you lack a core retained user base — a product-market-fit problem that more acquisition won't solve."]}],
["Collaboration", "How do you work with product and data teams?", "**Why they ask:** growth is cross-functional and can create friction.\n\n**Answer:**\n\"Growth lives at the intersection, so I partner tightly. With data, I agree on metric definitions, instrumentation and a trustworthy experimentation platform so results are credible. With product, I align on where growth experiments touch the product, respect the roadmap, and bring evidence rather than opinions. I share a prioritized experiment backlog openly and celebrate shared wins. Clear ownership and shared metrics prevent the classic growth-versus-product friction.\"\n\nTip: Align on metric definitions and instrumentation, and bring evidence into product decisions.", "B", "M", null, {"f":["What causes friction between growth and product teams?","Growth optimizing short-term metrics in ways product sees as hurting long-term experience — aligned metrics and respect for the roadmap reduce it."]}],
["Scenario", "A test shows a 5% signup lift but you suspect it hurts long-term retention. What do you do?", "**Why they ask:** tests whether you chase vanity wins or real value.\n\n**Answer:**\n\"I'd hold off on shipping it as a win until I understand the retention impact. A signup lift that brings in users who churn can look good on a dashboard while hurting the business. I'd extend the measurement window or run a longer cohort analysis to see downstream retention and revenue, not just the immediate conversion. If it truly trades short-term signups for worse retention, I kill or rework it. Optimizing a top-of-funnel number at the expense of the whole funnel is a classic growth trap.\"\n\nTip: Measure downstream retention before declaring a top-of-funnel lift a win.", "D", "S", null, {"t":1,"f":["Why can a signup lift actually be bad?","If the extra signups are low-intent and churn, you've increased cost and noise without adding real, retained value."]}],
["Ethics", "Where's the line between persuasive growth tactics and dark patterns?", "**Why they ask:** growth tactics can cross into manipulation and backfire.\n\n**Answer:**\n\"I'll optimize onboarding, nudges and clear value propositions, but I won't use dark patterns — hidden cancellation, forced continuity, misleading urgency, or tricking people into purchases. Besides the ethics, they damage trust and retention, draw regulatory attention, and inflate metrics that later collapse. Sustainable growth comes from genuine value and a good experience. If a tactic only works because it deceives the user, it's not a win I want.\"\n\nTip: Persuade with real value and clarity; avoid dark patterns that erode trust and invite regulation.", "D", "M", null, {"f":["Give an example of a dark pattern to avoid.","Making subscription cancellation deliberately hard, or pre-checking add-ons the user didn't ask for."]}],
["Closing", "Why growth marketing, and what makes someone good at it?", "**Why they ask:** motivation and self-awareness.\n\n**Answer:**\n\"I like that growth is measurable and intellectually honest — you form a hypothesis, test it, and the data tells you if you're right. A good growth marketer is curious and analytical, comfortable with experimentation and statistics, creative about where to find leverage, and disciplined about unit economics and real value over vanity metrics. It's a blend of marketing instinct, data rigor and product sense, and I enjoy operating across all three.\"\n\nTip: Curiosity, analytical rigor, experimentation and a focus on real value over vanity metrics.", "B", "M", null, {"f":["What's a vanity metric you'd push a team to stop celebrating?","Raw pageviews or signups with no connection to activation, retention or revenue."]}]
]);

// sm-growth — deepen
QB["sm-growth"] = (QB["sm-growth"] || []).concat([
[
"Experiments",
"How do you run growth experiments?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Form a hypothesis tied to a metric, prioritize with a framework like ICE, design an A/B test with enough sample size, run it, analyze and roll out winners.\"\n\nTip: ICE scoring.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is ICE?",
"Impact, confidence and ease — a prioritization score."
]
}
],
[
"Funnel",
"How do you find the biggest growth opportunity?",
"**Why they ask:** analysis.\n\n**Answer:**\n\"Map the funnel from acquisition to retention, find the biggest drop-offs and opportunities by segment, and focus there first.\"\n\nTip: Biggest drop-off.",
"B",
"M",
null,
{
"f": [
"What is the AARRR framework?",
"Acquisition, activation, retention, referral and revenue."
]
}
],
[
"Retention",
"Why is retention key to growth?",
"**Why they ask:** economics.\n\n**Answer:**\n\"Retained users compound growth and lower acquisition cost per active user. Cohort analysis shows if retention improves.\"\n\nTip: Cohorts.",
"B",
"M",
null,
{
"f": [
"What is a cohort analysis?",
"Tracking groups of users who started at the same time."
]
}
],
[
"Channels",
"How do you choose acquisition channels?",
"**Why they ask:** channel strategy.\n\n**Answer:**\n\"Test channels with small budgets, measure CAC and payback by channel, scale what works and keep testing new ones.\"\n\nTip: Payback period.",
"B",
"M",
null,
{
"f": [
"What is CAC payback?",
"Months to recover acquisition cost from gross margin."
]
}
]
]);
