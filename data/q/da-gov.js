// da-gov — generated from src/da-gov-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Data Governance / Data Management Analyst. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["da-gov"] = (QB["da-gov"] || []).concat([
["Role", "What does a Data Governance Analyst do, and why does it matter?", "**Why they ask:** they want to know you understand governance as an enabler, not just policing.\n\n**Answer:**\n\"Data governance is about making sure an organization's data is trustworthy, well-understood, secure, and usable — so people can actually rely on it for decisions. As an analyst I work across data quality, metadata and the data catalog, data definitions and business glossary, data lineage, access and classification, and the policies and stewardship that tie it together. The outcome I'm after is that when someone pulls a number like 'active customers,' it means the same thing everywhere and they can trust it. I'm careful to frame governance as enablement, not bureaucracy — bad governance slows everyone down with rules, good governance makes the right data easy to find and trust. It matters because without it you get conflicting reports, compliance risk, duplicated effort, and decisions made on data no one's sure about. In the age of analytics and AI, garbage in really is garbage out, so governing the inputs is foundational.\"\n\nTip: Make data trustworthy, understood, secure, and usable — quality, metadata, lineage, access — framed as enablement, not bureaucracy.", "B", "M", null, {"t":1,"f":["How do you keep governance from being seen as bureaucratic red tape?","By tying every rule to a concrete benefit people feel — a catalog that helps them find data, definitions that stop reporting arguments, quality checks that prevent bad decisions — and by making the governed path the easy path rather than an extra hoop."]}],
["Quality", "How do you measure and improve data quality?", "**Why they ask:** data quality is the most tangible, high-impact area of governance.\n\n**Answer:**\n\"I measure quality along standard dimensions — completeness, accuracy, consistency, timeliness, uniqueness, and validity — and turn them into concrete rules I can test. For example, completeness: what percentage of customer records have a valid email; uniqueness: how many duplicate customers exist; validity: do state codes match an allowed list; consistency: does the revenue in the warehouse match the source system. I profile the data to find the actual problems, then prioritize by business impact — a quality issue in the field that drives billing matters more than one in a rarely-used column. To improve, I fix at the root where possible, like adding validation at data entry, not just cleaning downstream, because downstream cleanup is endless. I set up data-quality rules and monitoring so issues are caught continuously, and I assign ownership so someone's accountable for fixing them. As a concrete target, a team might set a rule that customer email completeness must stay above 95% and alert when it drops, which makes quality measurable and actionable rather than a vague complaint.\"\n\nTip: Six dimensions turned into testable rules, profile and prioritize by impact, fix at the root, and monitor continuously with owners.", "D", "S", null, {"t":1,"f":["Why fix data quality at the source rather than cleaning it downstream?","Because downstream cleanup has to be redone every time the bad data flows through, and multiple teams duplicate the effort; fixing the root cause — like validation at entry or a broken integration — stops the problem at the source so it doesn't keep reappearing."]}],
["Lineage", "What is data lineage and why is it important?", "**Why they ask:** lineage is central to trust, impact analysis, and compliance.\n\n**Answer:**\n\"Data lineage is the map of where data comes from and how it moves and transforms — from source system through pipelines and transformations to the report or model where it's consumed. It answers 'where did this number come from and what happened to it along the way.' It's important for a few concrete reasons. Trust and debugging: when a dashboard looks wrong, lineage lets me trace the metric back through its transformations to find where it broke, instead of guessing. Impact analysis: before changing a source table or a pipeline, lineage shows everything downstream that would be affected, so a change doesn't silently break twenty reports. Compliance and auditability: for regulations I can show exactly how a reported figure was derived. And it supports governance generally — understanding dependencies. For example, if finance disputes a revenue number, lineage lets me walk it from the GL source through the ETL logic to the dashboard and pinpoint whether a join or a filter changed the meaning.\"\n\nTip: The map of data's origin and transformations — critical for debugging trust issues, impact analysis before changes, and audit/compliance.", "D", "M", null, {"t":1,"f":["How does lineage help before you change a pipeline?","It shows every downstream consumer of that table or field, so you know in advance which reports, models, and teams a change will affect and can communicate or test rather than discovering breakage after the fact."]}],
["Catalog", "What is a data catalog and what makes one successful?", "**Why they ask:** the catalog is the flagship governance tool for discoverability.\n\n**Answer:**\n\"A data catalog is an organized inventory of an organization's data assets with their metadata — what tables and datasets exist, what they mean, who owns them, where they live, quality and sensitivity, and often lineage and usage. The goal is discoverability and understanding: someone should be able to find the right trustworthy dataset and understand it without hunting down a tribal expert. What makes one succeed is less the tool and more the content and adoption. It needs real, curated metadata — business definitions, ownership, and context — not just auto-harvested table names, because an empty catalog of cryptic column names helps no one. It needs the business glossary connected so terms are defined. It needs to be kept current, ideally with automated harvesting plus human curation by stewards. And it needs people to actually use it and contribute, which comes from it genuinely saving them time. A catalog that's populated but stale and ignored is a classic failed governance project.\"\n\nTip: An inventory of data assets with meaningful metadata and ownership; success is curated content, glossary links, freshness, and real adoption.", "D", "M", null, {"t":0,"f":["Why isn't auto-harvesting table metadata enough for a good catalog?","Because technical names and schemas don't tell a user what a dataset means, whether to trust it, or how to use it — the value is in the human context: business definitions, ownership, caveats, and quality, which stewards have to curate on top of the harvested structure."]}],
["Stewardship", "What is a data steward, and how do you work with them?", "**Why they ask:** stewardship is the operating model that makes governance actually happen.\n\n**Answer:**\n\"A data steward is a subject-matter owner, usually from the business, accountable for a data domain — they know what 'customer' or 'revenue' really means and own its definitions, quality, and issue resolution in their area. Governance can't be done by a central team alone because we don't have the domain knowledge; stewards are how it scales. In practice I partner with stewards: I provide the framework, tools, and facilitation, and they provide domain decisions — approving business definitions, prioritizing quality issues, deciding access and classification for their data. I help them by making it low-effort: clear responsibilities, good tooling, and bringing them real problems rather than abstract governance asks. A common failure is naming stewards on an org chart who have no time or mandate, so I push for the role to be real — recognized, resourced, and backed by a governance council for decisions and escalation. The relationship works when stewards see governance helping their own data headaches, not just adding meetings.\"\n\nTip: Domain owners accountable for definitions, quality, and access in their area; central team enables, stewards decide, backed by real mandate.", "D", "M", null, {"t":0,"f":["Why do stewardship programs often fail?","Because stewards get named without real time, authority, or incentive — it becomes a title on a slide — so the work doesn't happen; it only works when the role is genuinely resourced and the steward sees it solving their own data problems."]}],
["MDM", "What is master data management and when do you need it?", "**Why they ask:** MDM is a core data-management concept and a frequent governance project.\n\n**Answer:**\n\"Master data is the core shared entities a business runs on — customers, products, suppliers, employees, locations — the nouns that appear across many systems. Master data management is the discipline of maintaining a single, consistent, authoritative version of those entities so the same customer isn't three different records across CRM, billing, and support. You need it when the same entity lives in multiple systems and inconsistency causes real pain: duplicate customers inflating counts, a product with different attributes in different systems, or inability to get a single view of a customer. MDM involves matching and merging duplicates, defining a golden record and survivorship rules for which source wins on each attribute, and governing changes. It's as much governance as technology — you need agreement on definitions and ownership. I'd scope it to the entities where inconsistency actually hurts rather than trying to master everything, because MDM is expensive and only worth it where a single source of truth creates clear value.\"\n\nTip: One authoritative version of core shared entities (customer, product); needed when multi-system inconsistency causes real pain; golden records and survivorship rules.", "D", "S", null, {"t":0,"f":["What's a 'golden record' and a survivorship rule?","A golden record is the single trusted version of an entity assembled from multiple sources; survivorship rules decide which source wins for each attribute — for example, take the address from the billing system but the email from CRM — so the merged record is the best available truth rather than an arbitrary pick."]}],
["Privacy", "How does data governance intersect with privacy and compliance like GDPR or CCPA?", "**Why they ask:** governance underpins the ability to comply with data regulations.\n\n**Answer:**\n\"Privacy regulations are effectively impossible to comply with without governance, because you can't protect or report on data you can't find or classify. Concretely, governance supports privacy by: classifying data so you know what's personal or sensitive and where it lives — you can't honor a deletion request if you don't know every place a person's data sits; maintaining data inventories and lineage to support records of processing and data subject requests; and enforcing access controls and retention based on classification. For a GDPR data subject access or deletion request, the practical problem is finding all of someone's data across systems, which is exactly what a governed inventory and lineage enable. I work closely with privacy and security — I'm not the lawyer deciding policy, but I provide the data foundation: knowing what we have, where, how sensitive, and who can touch it. Honestly, many organizations discover during a privacy project that they lack this foundation, which is often what finally funds governance.\"\n\nTip: Governance provides the classification, inventory, lineage, and access control that make privacy compliance (DSARs, deletion, retention) actually possible.", "D", "S", null, {"t":1,"f":["Why is a data deletion request hard without governance?","Because a person's data is usually scattered across many systems, copies, and backups; without classification and lineage telling you everywhere it lives, you can't reliably find and delete all of it, so you can't honestly certify compliance."]}],
["Classification", "How do you approach data classification?", "**Why they ask:** classification drives security, access, and handling decisions.\n\n**Answer:**\n\"Classification is labeling data by sensitivity so handling, access, and protection can be applied consistently — typically a simple tiered scheme like public, internal, confidential, and restricted, plus flags for regulated categories like PII, PHI, or payment data. I keep the scheme simple, because an overly complex taxonomy no one can apply is useless. The hard part is applying it at scale: a mix of automated discovery — scanning for patterns like credit-card or SSN formats — and business input from stewards who know the context. Classification then drives real controls: restricted data gets encryption and tight access, PII triggers privacy obligations, and so on. I tie it to access management so sensitivity actually governs who can see what, rather than being a label that sits unused. The point is consistency and risk-appropriate protection — not everything needs locking down, and treating all data as top-secret is as broken as treating it all as public.\"\n\nTip: A simple sensitivity tiering plus regulated-data flags, applied via automated discovery and steward input, wired to real access and protection controls.", "D", "M", null, {"t":0,"f":["Why keep the classification scheme simple?","Because people have to apply it to thousands of assets, and a scheme with too many tiers or fuzzy boundaries leads to inconsistent or abandoned labeling — a few clear, well-defined levels get applied correctly, which is what actually makes classification useful."]}],
["Framework", "How would you stand up a data governance program from scratch?", "**Why they ask:** they want to see pragmatism and sequencing, not a boil-the-ocean plan.\n\n**Answer:**\n\"I'd start with a business problem, not a framework — governance funded for its own sake stalls, but governance that solves a felt pain like conflicting executive reports or a looming compliance need gets traction. So first I'd anchor to a priority use case and scope narrowly. Then establish the basics of an operating model: an executive sponsor, a lightweight governance council for decisions, and named stewards for the priority domains. I'd tackle a focused scope — say, govern the key metrics and critical data elements behind that priority report: define them in a glossary, assign ownership, profile and fix the worst quality issues, and catalog those assets. Deliver visible value quickly, then expand domain by domain. I'd avoid heavy policy documents no one reads early on; policies come as they're needed. The honest principle is that governance is a program, not a project — it's incremental and never 'done' — so I'd build momentum with wins rather than trying to govern everything at once.\"\n\nTip: Anchor to a real business pain, scope narrowly, set a light operating model and stewards, deliver visible wins, then expand incrementally.", "D", "S", null, {"t":1,"f":["Why start with a specific use case rather than a comprehensive framework?","Because comprehensive governance with no immediate payoff loses sponsorship and stalls; tying the first effort to a painful, visible problem proves value quickly, builds credibility and momentum, and earns the mandate to expand."]}],
["Scenario", "Two departments report different numbers for 'active customers.' How do you resolve it?", "**Why they ask:** inconsistent metrics are the classic governance problem.\n\n**Answer:**\n\"This is almost always a definition problem, not a data problem. First I'd get the two definitions on the table — one team might count anyone with a login in 90 days, another anyone with a paid subscription, another might include or exclude trials or churned accounts. Usually both numbers are 'correct' for their own definition; they just differ. I'd use lineage to confirm each number's actual logic and source so we're comparing real computations, not assumptions. Then the governance move: convene the stakeholders and the relevant steward to agree on an authoritative definition — or, if both are legitimately needed, name them distinctly, like 'active users' versus 'paying customers,' so they're never conflated again. I'd record the agreed definition in the business glossary, point the reports at consistent logic, and ideally centralize the metric in a governed layer so it's computed once. The lasting fix isn't just reconciling today's number — it's establishing the owned, documented definition so the argument doesn't recur next quarter.\"\n\nTip: It's usually a definition conflict — surface both definitions, confirm logic via lineage, agree an authoritative one (or name them distinctly), and record it in the glossary.", "D", "S", null, {"t":1,"f":["How do you prevent the disagreement from recurring?","Record the agreed definition in the business glossary with an owner, implement the metric once in a governed/semantic layer so everyone pulls the same logic, and distinguish genuinely different measures by name so they're never silently conflated again."]}],
["Adoption", "How do you drive governance adoption without direct authority?", "**Why they ask:** governance analysts influence rather than command.\n\n**Answer:**\n\"Governance lives or dies on adoption, and I rarely own the systems or the people, so it's all influence. My main lever is making governance obviously useful to the people I need — the catalog saves an analyst an afternoon of hunting, the agreed definition ends a recurring fight, the quality monitor catches an error before it hits a board deck. When governance solves their problem, they pull it instead of me pushing it. I also secure executive sponsorship so there's air cover and the expectation is set from the top, and I embed governance into existing workflows rather than bolting on separate steps — classification at ingestion, definitions where people already work. I celebrate and publicize wins to build momentum, and I find champions in each area. I avoid the pure-compliance posture of 'follow these rules because you must,' because that breeds workarounds. The honest answer is you earn adoption by delivering value and building relationships, backed by leadership support — not by mandate alone.\"\n\nTip: Make governance visibly useful so people pull it, secure executive sponsorship, embed into existing workflows, and publicize wins — influence over mandate.", "B", "M", null, {"t":0,"f":["What role does executive sponsorship play?","It sets the expectation from the top, provides air cover and resources, and resolves cross-functional disputes a working-level analyst can't — governance without a sponsor tends to stall the first time it needs someone to prioritize it over their day job."]}],
["Why", "Why data governance, and what makes someone good at it?", "**Why they ask:** they want genuine interest in an often-underappreciated discipline.\n\n**Answer:**\n\"I like data governance because it's foundational — every analytics and AI effort quietly depends on data being trustworthy, and I enjoy being the person who makes that true rather than assuming it. It's a satisfying mix of the technical and the organizational: understanding data and systems, but also working with people to reach agreement on definitions, ownership, and process. What makes someone good at it is exactly that blend — enough technical fluency to understand data, pipelines, SQL, and metadata, plus strong communication, facilitation, and influence, because most of the job is getting people aligned without authority. You need patience and pragmatism, since governance is incremental and never finished, and the discipline to focus on business value so it doesn't become bureaucracy for its own sake. Attention to detail and a genuine care that numbers are right round it out. I find real value in turning data chaos into something people can trust and use, which is why the field appeals to me.\"\n\nTip: Foundational work blending technical data fluency with facilitation and influence; good governors are pragmatic, patient, value-focused, and detail-oriented.", "B", "E", null, {"t":0,"f":["What's the most challenging part of the role?","Driving organizational change and alignment without authority — the technical pieces are tractable, but getting busy people across departments to agree on definitions, own their data, and change habits is the hard, people-centered work that determines whether governance actually succeeds."]}]
]);

// Data Governance — part 2
QB["da-gov"] = (QB["da-gov"] || []).concat([
[
"Frameworks",
"What is a data governance framework?",
"**Why they ask:** basics.\n\n**Answer:**\n\"Policies, roles, standards and processes that make data trustworthy and usable: data owners and stewards, data quality rules, metadata and catalog, access and privacy controls, and issue management. DAMA-DMBOK is a common reference.\"\n\nTip: Mention DAMA-DMBOK.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What's the difference between a data owner and data steward?",
"Owners are accountable for data in their domain; stewards manage quality and definitions day to day."
]
}
],
[
"Catalog",
"Why does a data catalog matter?",
"**Why they ask:** discoverability.\n\n**Answer:**\n\"It lets people find data, understand definitions, owners and lineage, and trust what they use. It also supports privacy by tagging sensitive data.\"\n\nTip: Find and trust data.",
"B",
"M",
null,
{
"f": [
"What is data lineage?",
"The path data takes from source through transformations to reports."
]
}
],
[
"Quality",
"How do you define data quality dimensions?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Accuracy, completeness, consistency, timeliness, validity and uniqueness. Each critical data element gets rules and thresholds, measured with dashboards.\"\n\nTip: Six dimensions.",
"B",
"M",
null,
{
"f": [
"What is a critical data element?",
"Data that's essential for key decisions, reporting or compliance."
]
}
],
[
"Privacy",
"How does data governance support privacy laws like GDPR?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"By classifying personal data, recording processing purposes, controlling access, handling retention and deletion, and supporting data subject requests.\"\n\nTip: Classification first.",
"D",
"M",
null,
{
"f": [
"What is data minimization?",
"Collecting and keeping only the data you need."
]
}
],
[
"Adoption",
"How do you get the business to care about data governance?",
"**Why they ask:** change management.\n\n**Answer:**\n\"Tie it to business pain — bad reports, rework, compliance risk — start with a few high-value data domains, show quick wins, and make stewardship part of roles.\"\n\nTip: Start small with value.",
"B",
"M",
null,
{
"f": [
"What's a quick win?",
"Fixing a key KPI definition that different teams calculated differently."
]
}
],
[
"MDM",
"How does master data management relate to governance?",
"**Why they ask:** related discipline.\n\n**Answer:**\n\"MDM creates a single, trusted version of key entities like customer, product and supplier. Governance sets the rules and ownership that MDM enforces.\"\n\nTip: Governance sets rules; MDM enforces.",
"D",
"M",
null,
{
"f": [
"What is a golden record?",
"The best, consolidated version of an entity from several sources."
]
}
],
[
"AI",
"How does data governance change with AI?",
"**Why they ask:** modern needs.\n\n**Answer:**\n\"Training data must be documented, licensed and checked for bias and privacy; model inputs and outputs need lineage; and policies cover what data can be sent to AI tools.\"\n\nTip: Policies on data sent to AI.",
"D",
"S",
null,
{
"f": [
"What is a data use policy for AI?",
"Rules on which data can be used for training or prompts."
]
}
],
[
"Metrics",
"How do you measure governance success?",
"**Why they ask:** value.\n\n**Answer:**\n\"Data quality scores on critical elements, issues resolved, catalog adoption, reduced report discrepancies, and audit findings.\"\n\nTip: Quality scores trend.",
"B",
"M",
null,
{
"f": [
"What's a sign governance isn't working?",
"Teams keep building their own data copies because they don't trust official data."
]
}
]
]);
