// tc-devrel — generated from src/tc-devrel-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Developer Advocate / DevRel. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["tc-devrel"] = (QB["tc-devrel"] || []).concat([
["Role", "What does a developer advocate actually do, and who do you serve?", "**Why they ask:** DevRel sits between engineering, product and marketing, and candidates often misunderstand the mandate.\n\n**Answer:**\n\"My job is to make developers successful with the product and to carry their voice back inside the company. In practice that's two directions: outward I create docs, demos, sample apps, talks and content that help developers get to their first success fast; inward I feed real developer pain back to product and engineering so the roadmap reflects what users actually hit. I serve the external developer community, but I'm accountable to the company — so I measure whether developers can adopt and succeed, not just whether a talk was popular.\"\n\nTip: Frame DevRel as a two-way bridge: help developers succeed, and bring their feedback home.", "B", "M", null, {"t":1,"f":["Which matters more, outbound content or inbound feedback?","Both, but the inbound feedback loop is what makes DevRel strategic rather than just marketing — it changes the product."]}],
["Metrics", "How do you measure the impact of DevRel without resorting to vanity metrics?", "**Why they ask:** DevRel is notoriously hard to measure, and they want to see rigor over applause counts.\n\n**Answer:**\n\"I separate activity from outcome. Talk attendance, GitHub stars and video views are activity — useful signals, not goals. The outcomes I care about are developer activation and retention: time-to-first-successful-call, the share of signups who complete a key integration, and whether developers come back. I'll tie content to a funnel where I can — a tutorial that measurably lifts the completion rate of a hard setup step is worth more than a viral tweet. I'm honest that some DevRel impact is leading and hard to attribute, so I pair quantitative funnel data with qualitative evidence like support-ticket themes and community sentiment.\"\n\nTip: Anchor on activation and retention outcomes; treat reach as a signal, not the scoreboard.", "D", "S", null, {"t":1,"f":["What's one outcome metric you'd put on a DevRel dashboard?","Time-to-first-successful-API-call, or the activation rate of new developers completing a core integration."]}],
["Content", "Walk me through how you'd write documentation that developers actually use.", "**Why they ask:** docs are the highest-leverage DevRel asset, and writing good ones is a real skill.\n\n**Answer:**\n\"I start from the developer's job, not the feature list. The fastest path to value is a quickstart that gets someone to a working result in a few minutes with copy-pasteable, runnable code. Then I layer: conceptual docs for the mental model, how-to guides for specific tasks, and reference for completeness. I test every snippet by actually running it, because nothing erodes trust like a broken example. I write for the reader who's frustrated at 11pm, so I lead with the answer, show full working code, and call out the common errors and how to fix them.\"\n\nTip: Quickstart first, runnable tested code, and lead with the answer rather than preamble.", "D", "M", null, {"t":1,"f":["Why is a quickstart more important than comprehensive reference docs?","Because the first few minutes decide whether a developer sticks — reference matters later, but a quick win earns the right to keep their attention."]}],
["DX", "A developer says your onboarding is 'confusing.' How do you turn that into action?", "**Why they ask:** improving developer experience is core, and vague feedback has to be made concrete.\n\n**Answer:**\n\"I'd reproduce it myself as a new user — fresh account, no insider knowledge — and literally time and screen-record where I get stuck. Friction logs are gold: every place I pause, guess, or copy a value from two pages back is a defect. Then I'd look at where real developers drop off in the signup funnel and cross-reference support tickets for the same step. That gives me a prioritized list of specific fixes — a missing API key step, an unclear error message — that I can bring to product with evidence, instead of relaying 'it's confusing.'\"\n\nTip: Keep a friction log by doing the onboarding yourself as a newcomer, then back it with funnel and ticket data.", "D", "S", null, {"f":["What's a 'friction log'?","A step-by-step record of every point of confusion or delay while you use the product as a new developer would."]}],
["Community", "How do you build and sustain a healthy developer community?", "**Why they ask:** community building is a long game and they want to see you understand it's about trust, not broadcasting.\n\n**Answer:**\n\"Communities grow on consistent presence and genuine help, not campaigns. I show up where developers already are — a Discord, a forum, GitHub discussions — and answer questions quickly and honestly, including when the answer is 'that's a real limitation, here's the workaround.' I highlight community members' work, not just my own, so it becomes their space. Over time I look for people who answer others' questions and support them, because a community that self-sustains is far stronger than one that depends on me. Trust compounds; the moment it feels like marketing, people leave.\"\n\nTip: Be consistently, genuinely helpful and amplify members; avoid making the space feel like a marketing channel.", "D", "M", null, {"f":["How do you spot an emerging community leader?","They answer other people's questions unprompted and help newcomers — I support and spotlight them rather than competing."]}],
["Feedback", "How do you turn community feedback into something product and engineering will act on?", "**Why they ask:** the inbound half of DevRel only works if feedback lands credibly with builders.\n\n**Answer:**\n\"Raw anecdotes rarely move a roadmap, so I aggregate and quantify. I tag recurring themes from forums, tickets and my own conversations, count how often each comes up, and tie it to impact — is this blocking adoption, or a nice-to-have? Then I bring product a tight brief: the problem, who it affects, how often, and a representative quote or repro. I speak engineering's language because I can read and often fix the code, which earns credibility. And I close the loop publicly when something ships, so developers see that feedback actually matters.\"\n\nTip: Aggregate and quantify themes, tie them to adoption impact, and close the loop when fixes ship.", "D", "S", null, {"t":1,"f":["Why close the loop publicly?","Because visibly acting on feedback is the single best way to keep a community engaged and giving you honest input."]}],
["Talks", "What makes a conference talk or demo effective for a developer audience?", "**Why they ask:** public speaking and live demos are a signature DevRel skill.\n\n**Answer:**\n\"Developers can smell a sales pitch, so I lead with a real problem they have and show, not tell. The best talks have a live or recorded demo where something actually runs, honest about trade-offs rather than claiming the product solves everything. I keep one clear takeaway and make the code available so people can try it immediately after. For live demos I always have a recorded fallback and pre-tested environment, because a demo that fails on stage costs more trust than skipping it. The goal is that someone leaves able to build something, not just impressed.\"\n\nTip: Show working code, be honest about trade-offs, one takeaway, and always have a demo fallback.", "D", "M", null, {"f":["How do you protect a live demo from failing on stage?","Pre-test the exact environment, cache or stub network calls, and keep a recorded version ready to switch to instantly."]}],
["Scenario", "Your company ships a breaking API change that will anger developers. What's your move?", "**Why they ask:** DevRel often absorbs the community's reaction to hard decisions and must handle it with integrity.\n\n**Answer:**\n\"First I'd push internally to soften the blow — a deprecation window, a migration guide, and tooling or a codemod if possible — because advocating for developers is literally my job. Once the decision stands, I communicate early, clearly and honestly: what's changing, why, the timeline, and exactly how to migrate, with working examples. I don't spin it or pretend it's painless; developers respect candor. Then I'm present in the community during the transition to answer questions and carry the frustration back inside. Handled with honesty and good tooling, a breaking change can actually build trust.\"\n\nTip: Advocate internally for a migration path, then communicate early and honestly with a real upgrade guide.", "D", "S", null, {"t":1,"f":["What's the minimum you'd want before a breaking change ships?","A deprecation window and a clear migration guide with working code — ideally an automated migration tool."]}],
["Content strategy", "How do you decide what content to create next?", "**Why they ask:** DevRel bandwidth is limited and prioritization separates strategic advocates from busy ones.\n\n**Answer:**\n\"I prioritize by developer impact and evidence of demand. Search queries, repeated support questions, and funnel drop-off points tell me where developers are stuck — content that unblocks a common hard step beats a flashy showcase nobody asked for. I also weigh strategic bets: a new feature product wants adopted needs enabling content. I keep a backlog scored roughly by reach and depth of impact, and I reuse formats — a strong tutorial becomes a talk, a video and a blog post — so one piece of research pays off multiple times.\"\n\nTip: Prioritize by evidence of developer pain and strategic need; repurpose one piece across formats.", "B", "M", null, {"f":["How do you get more mileage from one piece of content?","Repurpose it — a tutorial becomes a conference talk, a video, and a doc page from the same underlying work."]}],
["Code", "How technical does a developer advocate need to be?", "**Why they ask:** credibility with developers depends on real technical depth, and they want to gauge yours honestly.\n\n**Answer:**\n\"Technical enough to build real things with the product and to be credible when a senior engineer pushes back. I don't need to be the strongest engineer in the room, but I have to write working sample apps, read the source to answer hard questions, reproduce bugs, and often open a PR to fix a doc or a small issue myself. That depth is what lets me represent developers accurately to product and command respect in the community. If I can't actually use the thing I'm advocating for, developers will see through it instantly.\"\n\nTip: Deep enough to build real apps, read the source, and fix issues — credibility is earned by doing, not talking.", "B", "M", null, {"f":["What do you do when you can't answer a developer's hard technical question?","Say so honestly, find out from engineering, and follow up — guessing wrong once costs more credibility than admitting you'll check."]}],
["Cross-functional", "How do you work with product, marketing and engineering without stepping on toes?", "**Why they ask:** DevRel overlaps several functions and clear boundaries prevent friction.\n\n**Answer:**\n\"I treat each as a partner with a distinct lane. With product I'm the voice of the developer and a source of qualitative insight; I bring problems, they own prioritization. With marketing I help keep technical content authentic and credible rather than overclaiming, since my audience punishes hype. With engineering I collaborate on docs, samples and DX fixes, sometimes contributing code. The key is aligning on shared goals — usually developer adoption and success — so we're pulling the same direction, and being clear about who decides what so there's no turf war.\"\n\nTip: Be the developer's voice to product, the authenticity check for marketing, and a hands-on partner to engineering.", "B", "M", null, {"f":["Where does DevRel most often clash with marketing?","When marketing wants to overclaim; I push for accurate, credible messaging because a developer audience penalizes hype hard."]}],
["Sentiment", "How do you handle negative feedback or a pile-on about the product online?", "**Why they ask:** advocates are the public face and must manage criticism with composure and good faith.\n\n**Answer:**\n\"I engage calmly and don't get defensive. If the criticism is valid, I acknowledge it plainly, share what we're doing, and bring it back to the team — defensiveness just pours fuel on it. If it's a misunderstanding, I clarify respectfully with facts. I never argue to 'win'; the goal is to show the community a real human who listens. For a genuine pile-on I'd loop in the team quickly, respond once publicly and honestly, and follow through — because how a company handles criticism in public shapes its reputation more than the original issue.\"\n\nTip: Stay calm, acknowledge valid criticism, avoid defensiveness, and follow through visibly.", "D", "S", null, {"f":["What's the worst way to respond to public criticism?","Getting defensive or dismissive — it escalates the pile-on and signals the company doesn't listen."]}],
["Growth", "A new SDK launched but adoption is flat. How do you diagnose and fix it?", "**Why they ask:** a realistic adoption problem tests end-to-end DevRel thinking.\n\n**Answer:**\n\"I'd map the adoption funnel: are developers discovering it, starting it, and succeeding? I'd instrument or review where they drop — if lots start the quickstart but few finish, the onboarding is broken, so I fix the docs and sample. If few even start, it's an awareness or positioning problem, so I invest in content and getting it in front of the right audience. I'd talk to a handful of developers who tried and bailed, because five honest conversations often reveal the blocker faster than dashboards. Then I attack the biggest leak first and measure whether the fix moves activation.\"\n\nTip: Map the funnel, find whether it's awareness or activation that's broken, and fix the biggest leak first.", "D", "S", null, {"t":1,"f":["Quickstart completion is low — first move?","Do the quickstart yourself as a newcomer and fix the specific friction points before spending on more awareness."]}],
["Closing", "Why DevRel, and what makes someone great at it?", "**Why they ask:** motivation and self-awareness for a role that blends many skills.\n\n**Answer:**\n\"I like being at the intersection of building, teaching and community — helping a developer go from stuck to shipping is genuinely satisfying, and carrying their voice back to make the product better feels like real leverage. Great advocates are technically credible, genuinely empathetic to developer pain, strong communicators across writing, speaking and code, and honest to a fault because the audience rewards authenticity and punishes hype. It's part engineer, part teacher, part community builder, and I enjoy operating across all three.\"\n\nTip: Technical credibility, empathy, strong communication, and relentless authenticity.", "B", "M", null, {"f":["What's a red flag in a developer advocate?","Overclaiming or treating DevRel as pure marketing — developers detect it fast and trust evaporates."]}]
]);

// tc-devrel — deepen
QB["tc-devrel"] = (QB["tc-devrel"] || []).concat([
[
"Role",
"What does a developer advocate do?",
"**Why they ask:** role.\n\n**Answer:**\n\"Helps developers succeed with the product through content, samples, talks and community, and brings developer feedback to product teams.\"\n\nTip: Two-way bridge.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How is success measured?",
"Developer adoption, activation, community engagement and feedback impact."
]
}
],
[
"Content",
"What makes great developer content?",
"**Why they ask:** content.\n\n**Answer:**\n\"Accurate, practical examples, working code, clear steps, and solving real problems developers have.\"\n\nTip: Working code.",
"B",
"M",
null,
{
"f": [
"Which content formats work best?",
"Tutorials, sample apps, videos and docs."
]
}
],
[
"Community",
"How do you build a developer community?",
"**Why they ask:** community.\n\n**Answer:**\n\"Provide forums and events, recognize contributors, respond quickly and create opportunities for developers to share.\"\n\nTip: Recognize contributors.",
"B",
"M",
null,
{
"f": [
"What is a champions program?",
"A program rewarding active community members."
]
}
],
[
"Feedback",
"How do you turn developer feedback into product changes?",
"**Why they ask:** influence.\n\n**Answer:**\n\"Collect and categorize feedback, quantify impact, and present prioritized requests to product teams.\"\n\nTip: Quantify.",
"B",
"M",
null,
{
"f": [
"What feedback matters most?",
"Friction in onboarding and common errors."
]
}
],
[
"Talks",
"How do you prepare a conference talk?",
"**Why they ask:** speaking.\n\n**Answer:**\n\"Know the audience, focus on one clear idea, use live demos with backups, and practice.\"\n\nTip: Demo backups.",
"B",
"E",
null,
{
"f": [
"What if a live demo fails?",
"Switch to a recorded backup and keep going."
]
}
]
]);
