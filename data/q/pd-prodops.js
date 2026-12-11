// pd-prodops — generated from src/pd-prodops-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Product Operations Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["pd-prodops"] = (QB["pd-prodops"] || []).concat([
["Role", "What does a Product Operations Manager do?", "**Why they ask:** they want to know you understand a role that's still being defined at many companies.\n\n**Answer:**\n\"Product Ops is the connective tissue for the product organization. I make product managers more effective by owning the systems, processes and data they rely on. Concretely that means running the operating cadence — roadmap and planning rituals, QBRs — administering the product stack like the roadmapping tool, analytics and feedback tools, standardizing how we gather and synthesize customer insight, and coordinating launches across product, marketing, sales and support. I don't own the roadmap; I make the machine that produces and executes it run smoothly and consistently.\"\n\nTip: Position yourself as the enabler of the PM team, not a PM.", "B", "M", null, {"t":1,"f":["How is Product Ops different from a PM?","A PM decides what to build and why; Product Ops builds the processes, tooling and data that let all PMs do that well and consistently."]}],
["Scope", "What are the main pillars of Product Ops?", "**Why they ask:** to see if you have a structured view of a broad role.\n\n**Answer:**\n\"I think of it in three pillars. First, process and operations: the planning cadence, roadmap governance, prioritization frameworks, launch coordination. Second, tooling and data: owning the product tech stack and making sure product metrics and feedback are accessible and trustworthy. Third, insights: turning customer feedback, usage data and research into synthesized inputs PMs can act on. Different companies weight these differently, so early on I'd clarify which pillar the org needs most and start there.\"\n\nTip: Name the three pillars, then say you'd confirm the priority order with the team.", "D", "M", null, {"f":["Which pillar usually comes first?","Usually process — companies hire Product Ops when planning and launches feel chaotic, so standardizing the cadence delivers the fastest visible value."]}],
["Insights", "How do you build a voice-of-the-customer process?", "**Why they ask:** synthesizing feedback at scale is a core Product Ops job.\n\n**Answer:**\n\"The problem is feedback arrives scattered — support tickets, sales calls, NPS verbatims, community posts — and PMs can't drink from that firehose. I'd centralize it into one repository, tag it to themes and product areas, and produce a regular synthesis: top themes by frequency and by revenue or segment impact. The goal isn't to count mentions; it's to give PMs a trustworthy, weighted signal. I'd pair the loudest themes with usage data so we don't over-index on whoever complains most.\"\n\nTip: Stress weighting feedback by impact, not just volume.", "D", "S", null, {"t":1,"f":["Why weight by revenue or segment?","Because the loudest customers aren't always the most valuable; weighting prevents a vocal minority from distorting the roadmap."]}],
["Tooling", "How do you decide whether to add a new tool to the product stack?", "**Why they ask:** Product Ops owns tooling and tool sprawl is a real risk.\n\n**Answer:**\n\"I start with the job to be done and whether an existing tool already covers it — consolidation usually beats adding. If there's a genuine gap, I'd define must-have requirements, run a short trial with the team who'll actually use it, check integration with our existing stack and data model, and weigh cost against adoption risk. A tool nobody adopts is worse than no tool. I'd also plan the rollout and training, because Product Ops owns adoption, not just procurement.\"\n\nTip: Lead with 'can an existing tool do this?' before buying anything new.", "D", "M", null, {"f":["What's the most common tooling mistake?","Buying a tool to fix a process problem — if the underlying process is broken, the tool just automates the chaos."]}],
["Process", "A PM says your planning process is bureaucratic overhead. How do you respond?", "**Why they ask:** Product Ops can easily become process for its own sake.\n\n**Answer:**\n\"I take it seriously — that feedback is a warning sign. I'd ask which specific steps feel like overhead and what outcome they're protecting. Every ritual should earn its place by producing a decision or alignment that wouldn't happen otherwise. If a step doesn't, I cut it. My job is to add just enough process to keep teams aligned and no more. Good Product Ops is invisible when it works; if PMs feel friction, I've over-engineered it.\"\n\nTip: Show you'd cut process, not defend it — lightweight is the goal.", "D", "S", null, {"t":1,"f":["How do you keep process lightweight over time?","I review rituals periodically and sunset any that stopped producing a real decision — process should be pruned, not just added to."]}],
["Launch", "How do you coordinate a product launch across teams?", "**Why they ask:** launch coordination is a defining Product Ops responsibility.\n\n**Answer:**\n\"I'd run it from a launch checklist tiered by launch size — not every feature needs a full go-to-market motion. For a major launch I'd align product, marketing, sales enablement, support, docs and legal with clear owners and a timeline working back from the date. I'd run a readiness check before go-live: is sales trained, are support macros ready, is the feature flag tested. The point is no team gets surprised and the customer experience is consistent. Afterward I'd capture what to improve for next time.\"\n\nTip: Mention tiering launches by size so you don't over-process small ones.", "D", "M", null, {"f":["What's a launch tier?","A classification — say T1 major, T2 standard, T3 minor — that sets how much cross-functional coordination and GTM a launch needs."]}],
["Metrics", "How do you measure whether Product Ops is adding value?", "**Why they ask:** the role's ROI is often questioned, so you need an answer.\n\n**Answer:**\n\"I'd measure both the health of the system and PM-felt outcomes. System metrics: planning cycle time, launch on-time rate, data and tool adoption. Outcome metrics: PM time freed from admin, faster time-to-decision, and qualitative — do PMs feel more effective, which I'd check via a short internal survey. I'm honest that Product Ops impact is partly indirect, so I'd tie my work to a problem leadership already feels, like messy launches, and show that specific metric improving.\"\n\nTip: Combine hard system metrics with an internal PM-satisfaction signal.", "D", "S", null, {"t":1,"f":["Why survey PMs internally?","Because Product Ops serves PMs — their perception of whether they're more effective is a direct measure of the role's value."]}],
["Data", "A dashboard shows two conflicting numbers for the same metric. What do you do?", "**Why they ask:** data trust is foundational and Product Ops often owns it.\n\n**Answer:**\n\"I'd stop and reconcile before anyone makes a decision on it. Usually it's a definition difference — different date filters, one counting trials the other excluding them, or two sources with different logic. I'd trace each number to its query and source, find the discrepancy, then agree on a single canonical definition and document it. Then I'd fix whichever dashboard is wrong. Conflicting numbers quietly destroy trust in all the data, so I treat it as urgent, not cosmetic.\"\n\nTip: Emphasize a single documented definition as the fix, not just correcting one chart.", "D", "M", null, {"f":["What's a metric definition doc?","A shared source of truth defining exactly how each key metric is calculated, so everyone references the same logic."]}],
["Scenario", "Leadership wants roadmap visibility; PMs feel it's surveillance. How do you handle it?", "**Why they ask:** Product Ops sits between leadership and PMs and must balance both.\n\n**Answer:**\n\"I'd find the version that serves both. Leadership legitimately needs to see priorities and bets to allocate resources; PMs legitimately fear being micromanaged on dates. I'd give leadership a themes-and-outcomes view — the bets and why — rather than a date-by-date Gantt that invites nitpicking. That satisfies the real need for visibility while protecting PMs from false-precision commitments. I'd be transparent with both sides about what the view is for.\"\n\nTip: Solve it by changing the level of the roadmap view, not by picking a side.", "D", "S", null, {"t":1,"f":["Why show themes instead of dates?","Themes communicate strategy and let teams adapt; a date-level roadmap invites micromanagement and sets commitments that shift anyway."]}],
["Stakeholders", "How do you influence PMs when you don't manage them?", "**Why they ask:** Product Ops works entirely through influence without authority.\n\n**Answer:**\n\"By making the right thing the easy thing. If I want PMs to use a template or follow a process, it has to save them time, not add work. I build credibility by solving a real pain they have first — then they trust the next thing I bring. I co-design processes with a few respected PMs so it's theirs, not imposed. And I let the data and outcomes do the persuading rather than mandating. Influence here is earned through usefulness.\"\n\nTip: 'Make the right thing the easy thing' is the core Product Ops philosophy.", "B", "M", null, {"f":["How do you earn credibility fast?","Pick one painful, visible problem PMs already feel and fix it well — a quick, real win buys trust for everything after."]}],
["Prioritization", "How do you help a team choose between competing priorities?", "**Why they ask:** Product Ops often stewards the prioritization framework.\n\n**Answer:**\n\"I own the framework, not the decision. I'd make sure we use a consistent, lightweight method — RICE or a simple value-vs-effort scoring — so comparisons are apples to apples, and that the inputs like reach and impact are grounded in real data where possible. My job is to make trade-offs explicit and visible, surface the data, and facilitate the conversation. The PM and leadership still decide; I just make sure the decision is informed and the reasoning is captured.\"\n\nTip: Clarify you steward the framework but PMs own the actual call.", "D", "M", null, {"f":["What does RICE stand for?","Reach, Impact, Confidence, Effort — a scoring model to rank initiatives, where score is Reach times Impact times Confidence divided by Effort."]}],
["Judgment", "How do you avoid Product Ops becoming a dumping ground for miscellaneous tasks?", "**Why they ask:** the role's fuzzy boundaries are a real career risk.\n\n**Answer:**\n\"I'd anchor to a clear charter tied to the three pillars and to outcomes leadership cares about, and say no — or 'not now' — to requests that don't ladder up. It's easy to become the team that does every orphaned task, which dilutes impact and burns you out. I'd be transparent about my priorities and trade-offs, and push genuinely unowned work back to a clear owner. Focus on a few high-leverage things beats being everyone's catch-all.\"\n\nTip: Show you'd protect focus with a charter and the discipline to say no.", "D", "S", null, {"f":["How do you say no gracefully?","I tie it to priorities — 'I can take that, but it would push X; which matters more?' — so the trade-off is explicit, not a flat refusal."]}],
["Closing", "Why Product Operations?", "**Why they ask:** motivation and fit for a behind-the-scenes role.\n\n**Answer:**\n\"I like being the force multiplier. I get energy from seeing a messy process become smooth, from PMs saying they can finally focus on strategy instead of wrangling spreadsheets, from launches that don't melt down. I'm equally comfortable with data, tooling and people, and Product Ops is where those meet. I don't need to own the product vision to feel impact — making the whole product org run better is genuinely satisfying to me.\"\n\nTip: Embrace the enabler identity — it's the right fit signal for this role.", "B", "M", null, {"f":["What's your strongest Product Ops skill?","Pick one — process design, data/analytics, or tooling — and back it with a concrete example of impact."]}]
]);

// pd-prodops — deepen
QB["pd-prodops"] = (QB["pd-prodops"] || []).concat([
[
"Role",
"What does product operations do?",
"**Why they ask:** role.\n\n**Answer:**\n\"Builds the systems that help product teams work well: planning processes, tools, data and insights, launch processes and feedback loops.\"\n\nTip: Enable product teams.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How is it different from a PMO?",
"Product ops focuses on product insights and processes, not just project tracking."
]
}
],
[
"Launches",
"How do you run a product launch process?",
"**Why they ask:** process.\n\n**Answer:**\n\"Readiness checklists, cross-team coordination with marketing, sales and support, launch tiers by impact, and post-launch reviews.\"\n\nTip: Launch tiers.",
"B",
"M",
null,
{
"f": [
"What are launch tiers?",
"Levels of launch effort based on feature impact."
]
}
],
[
"Feedback",
"How do you manage customer feedback at scale?",
"**Why they ask:** insights.\n\n**Answer:**\n\"Centralize feedback from sales, support and users, tag and quantify themes, and share insights with product teams.\"\n\nTip: Quantify themes.",
"B",
"M",
null,
{
"f": [
"Which tools help?",
"Feedback tools like Productboard or tagging in support systems."
]
}
],
[
"Tools",
"How do you choose product tools?",
"**Why they ask:** tooling.\n\n**Answer:**\n\"Understand team needs, standardize where it helps, integrate tools and avoid tool sprawl.\"\n\nTip: Avoid sprawl.",
"B",
"E",
null,
{
"f": [
"Why standardize tools?",
"Shared data and less overhead."
]
}
]
]);
