// inf-ea — generated from src/inf-ea-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Enterprise Architect. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["inf-ea"] = (QB["inf-ea"] || []).concat([
["Role", "What does an enterprise architect actually do, and how is it different from a solution architect?", "**Why they ask:** the title is used loosely, and they want to know you understand the strategic scope.\n\n**Answer:**\n\"An enterprise architect works at the level of the whole organization's technology landscape, not one system. I connect business strategy to the IT estate — defining target-state architectures, roadmaps to get there, standards and principles, and governance that keeps projects aligned. A solution architect designs one system or project in depth; I set the guardrails and the direction that many solution architects then build within. A simple way to put it: the solution architect answers 'how do we build this project well?', and I answer 'what should our whole landscape look like in three years, and does this project move us toward it?'\"\n\nTip: EA = organization-wide target state, standards and roadmaps; SA = one solution in depth.", "B", "S", null, {"t":1,"f":["So are you hands-on with technology or purely strategic?","Both — I stay technically credible enough to make real trade-offs, but my deliverables are roadmaps, standards and decisions, not production code."]}],
["TOGAF", "Walk me through the TOGAF ADM at a high level.", "**Why they ask:** TOGAF is the most common EA framework and they want to see you can actually use it, not just name it.\n\n**Answer:**\n\"The Architecture Development Method is a cycle. It starts with a Preliminary phase to set up principles and the architecture capability, then Phase A, Architecture Vision, where you scope and get stakeholder buy-in. Phases B, C and D cover the four domains — Business, Data, Application and Technology architecture — where you define baseline and target states and gap analysis. Phase E is opportunities and solutions, Phase F is migration planning, so you turn gaps into a roadmap. Phase G is implementation governance, and Phase H is change management. Requirements Management sits in the center feeding every phase. In practice I treat it as a toolkit, not a rigid script — I tailor which phases get weight based on the problem.\"\n\nTip: Vision → the four domains (B/D/A/T) → opportunities → migration → governance → change, with requirements in the center.", "D", "S", null, {"t":1,"f":["Do you follow TOGAF strictly end to end?","No — I tailor it. The value is the structured thinking and vocabulary; forcing every phase formally on a small initiative wastes everyone's time."]}],
["Domains", "What are the four architecture domains and how do they relate?", "**Why they ask:** structuring the landscape into domains is foundational to the discipline.\n\n**Answer:**\n\"Business architecture covers capabilities, processes, organization and value streams — what the business does. Data architecture is the logical and physical data assets and how they're managed. Application architecture is the applications, their interactions and the services they expose. Technology architecture is the infrastructure, platforms and standards underneath. They cascade: business capabilities drive which applications you need, applications drive the data they produce and consume, and all of it runs on the technology layer. I always start from business architecture — if you lead with technology you end up with elegant systems that don't serve a real capability.\"\n\nTip: Business → Application → Data → Technology; lead with business capabilities, not tech.", "D", "S", null, {"f":["Which domain do you start with and why?","Business architecture — capabilities and value streams anchor everything else, so tech decisions trace back to a real business need."]}],
["Capability model", "What is a business capability map and why is it useful?", "**Why they ask:** capability-based planning is a core EA technique for cutting through org-chart and system noise.\n\n**Answer:**\n\"A capability map is a stable, hierarchical view of what a business is able to do — things like 'Order Management', 'Customer Onboarding', 'Claims Adjudication' — independent of who does it or which system supports it. Capabilities change slowly, while processes, org charts and applications churn constantly, so it's a durable backbone for planning. I use it as a heat map: overlay things like cost, strategic importance, redundancy, or system health onto each capability. For example, if 'Customer Onboarding' is strategically critical but supported by three overlapping legacy apps, that's a bright-red investment candidate. It turns a vague 'modernize IT' into a prioritized, business-anchored conversation.\"\n\nTip: Stable 'what the business can do' backbone; heat-map it to prioritize investment.", "D", "S", null, {"t":1,"f":["How is a capability different from a process?","A capability is the stable 'what' (the ability to onboard a customer); a process is the specific 'how' and sequence, which changes far more often."]}],
["Roadmap", "How do you build a technology roadmap that the business will actually fund?", "**Why they ask:** roadmaps that live in slide decks and never get funded are a classic EA failure.\n\n**Answer:**\n\"I start from business outcomes and the capability gaps that block them, not from a list of tech I'd like to buy. I sequence initiatives by dependency and value — some things are foundational, like an identity platform or an integration layer, and have to come first even though they're not glamorous. I phase it so each wave delivers visible value, not a three-year big bang. I attach rough cost and effort, call out risks and decision points, and tie every item back to a strategic objective the leadership already cares about. And I express it in business language — 'this lets us launch in a new market in nine months' lands far better than 'we'll upgrade the middleware'.\"\n\nTip: Outcome-driven, dependency-sequenced, phased for visible value, in business language.", "D", "S", null, {"t":1,"f":["How do you handle foundational work that delivers no immediate feature?","Frame it as an enabler with a concrete payoff — 'this unblocks the next five initiatives and cuts their delivery time' — and tie its cost to that downstream value."]}],
["Governance", "How do you run architecture governance without becoming a bottleneck or the 'department of no'?", "**Why they ask:** heavy-handed governance is the fastest way for EA to lose credibility; they want balance.\n\n**Answer:**\n\"I lean on clear principles and standards that teams can self-serve against, so most decisions never need me — a good architecture review board exists for the exceptions, not every change. I distinguish between decisions that are genuinely enterprise-significant — cross-cutting, hard to reverse, big spend — and the ones that are local to a team, and I only gate the first kind. When I do push back, I explain the trade-off and offer a path to yes, including a documented exception with a remediation date when the business reason is strong enough. Governance should feel like paved roads, not toll booths — make the compliant option the easy option.\"\n\nTip: Principles teams self-serve + a review board for real exceptions; be a paved road, not a toll booth.", "D", "S", null, {"f":["What do you do when a team wants to violate a standard for a good reason?","Grant a documented exception with a remediation date and owner — a transparent, time-boxed exception beats a hidden workaround or a flat no."]}],
["Legacy", "How do you approach modernizing a large legacy estate?", "**Why they ask:** most enterprises are mostly legacy, and reckless 'rip and replace' plans are a red flag.\n\n**Answer:**\n\"I resist the big-bang rewrite — it's the highest-risk option and usually overruns. I assess each system on two axes: business value and technical health, which gives you a classic tolerate/invest/migrate/eliminate grid. High-value, low-health systems are the migration priorities. I favor incremental patterns — a strangler-fig approach where you wrap the legacy system behind an interface and peel off capabilities one at a time, so the business keeps running while you modernize. I also separate what truly needs replacing from what just needs to be left alone because it works and nobody touches it. The goal is reducing risk and unlocking capability, not modernity for its own sake.\"\n\nTip: Tolerate/invest/migrate/eliminate grid; strangler-fig over big-bang rewrite.", "D", "S", null, {"f":["What is the strangler-fig pattern?","You put a facade in front of the legacy system and incrementally route functionality to new services, retiring the old system piece by piece instead of all at once."]}],
["Integration", "How do you think about integration architecture across many systems?", "**Why they ask:** integration sprawl is where enterprise landscapes rot; they want principled thinking.\n\n**Answer:**\n\"My default is loose coupling and well-defined contracts — APIs and events rather than point-to-point database links or batch file drops that create hidden dependencies. I push for an API-led or event-driven backbone so systems integrate through a managed layer instead of a tangle of direct connections, which is how you avoid the classic 'spaghetti' where one change breaks six systems. I standardize on a small number of patterns and tools rather than letting every team invent their own. For example, moving a dozen nightly point-to-point batch jobs to published events behind an integration platform cut a client's inter-system failures sharply and made onboarding a new consumer a config change, not a project.\"\n\nTip: Loose coupling, contracts, an API/event backbone — avoid point-to-point spaghetti.", "D", "S", null, {"f":["When is point-to-point integration actually fine?","For a simple, stable, low-volume link between two systems that won't grow — don't over-engineer a managed platform for something trivial."]}],
["Cloud", "How do you decide what moves to cloud, and build-vs-buy more generally?", "**Why they ask:** these are the highest-dollar recurring decisions an EA shapes.\n\n**Answer:**\n\"For cloud, I avoid dogma in both directions. I look at each workload's economics, data gravity, latency, compliance constraints and how much it benefits from elasticity — a spiky, stateless workload is an obvious cloud win; a steady, license-heavy legacy system might be cheaper where it is. For build-vs-buy, I buy when it's a commodity capability where no differentiation is possible — payroll, email, CRM — and build only where it's a genuine competitive differentiator. The trap is building commodity things because engineers find it interesting, or buying a differentiator and then crippling it with customization. I frame it as total cost of ownership and strategic value over five years, not the sticker price.\"\n\nTip: Buy commodities, build differentiators; judge cloud per-workload on economics, data gravity and compliance.", "D", "S", null, {"f":["When would you build rather than buy?","When the capability is a true competitive differentiator and no product does it the way your strategy needs — otherwise buying is usually cheaper and faster."]}],
["Stakeholders", "Enterprise architecture lives or dies on influence, not authority. How do you get alignment across competing stakeholders?", "**Why they ask:** EAs rarely own budget or teams, so persuasion is the core skill.\n\n**Answer (example):**\n\"I treat it as a relationship and translation job. I spend time understanding what each stakeholder is actually measured on — a business unit head cares about speed to market, the CISO about risk, the CFO about cost — and I frame the same architectural recommendation in each of their terms. I build coalitions before big decisions rather than ambushing people in a meeting. I bring options with clear trade-offs instead of a single mandate, so people feel ownership of the choice. And I pick my battles — I'll concede on things that don't matter architecturally to keep credibility for the ones that do. Influence comes from being consistently useful and honest, not from the org chart.\"\n\nTip: Understand each stakeholder's incentives, translate into their terms, build coalitions, bring options.", "B", "S", null, {"t":1,"f":["How do you handle a powerful stakeholder who wants a decision you think is wrong?","Make the trade-off and risk explicit and documented, offer alternatives, and if they still choose it, record the decision and risk rather than fighting endlessly — then help them succeed."]}],
["Principles", "What makes a good architecture principle, and can you give an example?", "**Why they ask:** principles are a primary EA governance tool, and vague ones are useless.\n\n**Answer:**\n\"A good principle is a short, memorable statement that guides decisions and has real teeth — it says what, why, and what it implies. The classic test is that a principle you'd never violate isn't guiding anything; a real principle forces trade-offs. An example I use is 'Buy before build for non-differentiating capabilities' — the rationale is focus and cost, and the implication is teams must justify any custom build of a commodity function. Another is 'Data is owned by the business, not the application' — which drives master data and integration decisions. Bad principles are motherhood statements like 'we value quality' that no one could ever act against.\"\n\nTip: Statement + rationale + implications; it must be able to force a real trade-off.", "D", "S", null, {"f":["Why isn't 'we value quality' a useful principle?","Because no one would ever argue against it — a principle only guides decisions if it rules something out and forces a genuine trade-off."]}],
["Measuring value", "How do you demonstrate that enterprise architecture is delivering value?", "**Why they ask:** EA is often seen as overhead, and they want to know you can justify the function.\n\n**Answer:**\n\"I tie EA to outcomes leaders already track rather than inventing architecture-only metrics nobody cares about. Concretely: reduction in redundant applications and the license savings that frees up, faster delivery because teams reuse shared services instead of rebuilding, fewer production incidents traced to integration sprawl, and the percentage of the roadmap that actually ships versus stalls. I also track leading indicators like reuse of standard patterns and how many projects pass review cleanly. I'm honest that some EA value is risk avoided, which is hard to quantify — so I anchor on the things that are measurable and let those build the credibility for the rest.\"\n\nTip: App rationalization savings, faster delivery via reuse, fewer integration incidents, roadmap throughput.", "D", "S", null, {"f":["How do you measure something like 'risk avoided'?","You can't cleanly — so I report it qualitatively with concrete examples and lean on the hard, measurable wins to carry the credibility for it."]}],
["Behavioral", "Tell me about an architecture decision you got wrong and what you learned.", "**Why they ask:** senior architects must show judgment and humility, not a flawless record.\n\n**Answer (example):**\n\"I once pushed a standard enterprise integration platform onto a team with a genuinely simple, isolated need. It was the 'correct' architecture on paper, but it added cost and ceremony they didn't need, and they rightly resented it. The lesson was that consistency is a means, not an end — the right architecture is the one that fits the context and risk, not the one that's most uniform. Since then I size governance to the stakes: heavy guardrails for enterprise-significant, cross-cutting decisions, and a light touch for local, low-risk ones. It made me a far more pragmatic architect and, honestly, far more trusted by delivery teams.\"\n\nTip: Show that you learned to match rigor to the stakes rather than enforcing uniformity for its own sake.", "B", "S", null, {"f":["How do you decide how much rigor a given decision needs?","By how cross-cutting, costly and irreversible it is — high stakes get full review, local and easily reversible decisions get principles and trust."]}]
]);

// Enterprise Architect — part 2
QB["inf-ea"] = (QB["inf-ea"] || []).concat([
[
"Frameworks",
"Which enterprise architecture frameworks do you use?",
"**Why they ask:** EA basics.\n\n**Answer:**\n\"TOGAF for the architecture development method and governance, ArchiMate for modeling, and business capability maps for strategy alignment. I use them pragmatically, not as paperwork.\"\n\nTip: Pragmatic use.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is the TOGAF ADM?",
"The Architecture Development Method — phases for developing and governing architecture."
]
}
],
[
"Capability Maps",
"What is a business capability map and how do you use it?",
"**Why they ask:** strategy alignment.\n\n**Answer:**\n\"A hierarchy of what the business does, independent of org structure or systems. I map applications, costs and maturity to capabilities to find duplication, gaps and investment priorities.\"\n\nTip: Capabilities, not org charts.",
"D",
"S",
null,
{
"f": [
"How do you build one?",
"Start with a standard reference and tailor with business leaders."
]
}
],
[
"Roadmaps",
"How do you build a technology roadmap?",
"**Why they ask:** planning.\n\n**Answer:**\n\"Start from business strategy, assess current state, define target state, identify gaps and dependencies, and sequence initiatives by value, risk and capacity. Review it regularly as priorities change.\"\n\nTip: Business strategy first.",
"B",
"S",
null,
{
"f": [
"How long should a roadmap look ahead?",
"Usually two to three years in detail, longer in themes."
]
}
],
[
"Application Rationalization",
"How do you rationalize an application portfolio?",
"**Why they ask:** cost reduction.\n\n**Answer:**\n\"Inventory apps, assess business value, technical fit, cost and risk, then decide to tolerate, invest, migrate or eliminate. Retiring duplicates saves license and support costs.\"\n\nTip: TIME model.",
"D",
"S",
null,
{
"f": [
"What is the TIME model?",
"Tolerate, Invest, Migrate, Eliminate — a way to classify applications."
]
}
],
[
"Governance",
"How do you run architecture governance without slowing projects?",
"**Why they ask:** governance.\n\n**Answer:**\n\"Clear principles and standards, lightweight reviews early in projects, reusable patterns, and an architecture review board for big decisions only. Track exceptions with expiry dates.\"\n\nTip: Lightweight and early.",
"B",
"S",
null,
{
"f": [
"What is an architecture decision record?",
"A short document capturing a decision, context and consequences."
]
}
],
[
"Cloud",
"How do you set a cloud strategy as an enterprise architect?",
"**Why they ask:** cloud.\n\n**Answer:**\n\"Decide principles like cloud-first or SaaS-first, landing zone standards, workload placement criteria, security and cost governance, and the migration approach per application.\"\n\nTip: Workload placement criteria.",
"D",
"S",
null,
{
"f": [
"What are the 6 Rs of migration?",
"Rehost, replatform, refactor, repurchase, retire and retain."
]
}
],
[
"Integration",
"What integration architecture do you prefer and why?",
"**Why they ask:** integration.\n\n**Answer:**\n\"API-led and event-driven patterns with an integration platform, avoiding point-to-point sprawl. Reusable APIs for core data and events for real-time updates.\"\n\nTip: Avoid point-to-point.",
"D",
"S",
null,
{
"f": [
"When are events better than APIs?",
"When many systems need to react to a change in near real time."
]
}
],
[
"ERP",
"What is the EA role in an ERP modernization?",
"**Why they ask:** ERP strategy.\n\n**Answer:**\n\"Define the target ERP landscape, keep the core clean with extensions in platforms, design integrations and data ownership, plan decommissioning of legacy systems, and align with business process owners.\"\n\nTip: Clean core.",
"D",
"S",
null,
{
"f": [
"What is a clean core?",
"Keeping ERP close to standard and putting custom logic outside it."
]
}
],
[
"Stakeholders",
"How do you influence without authority?",
"**Why they ask:** leadership.\n\n**Answer:**\n\"Tie recommendations to business outcomes, use data, build relationships with key leaders, and make the right path the easy path with templates and patterns.\"\n\nTip: Make the right way easy.",
"B",
"S",
null,
{
"f": [
"What if a project ignores standards?",
"Escalate through governance with the risks and costs of the deviation."
]
}
],
[
"Why EA",
"Why enterprise architecture?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"I enjoy seeing the whole picture and connecting business strategy to technology decisions, reducing complexity and cost while enabling change.\"\n\nTip: Business and technology bridge.",
"B",
"M",
null,
{
"f": [
"What makes a great enterprise architect?",
"Business understanding, communication and practical technical depth."
]
}
]
]);
