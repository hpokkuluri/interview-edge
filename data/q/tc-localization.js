// tc-localization — generated from src/tc-localization-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Localization / Globalization Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["tc-localization"] = (QB["tc-localization"] || []).concat([
["Role", "What does a Localization Manager do?", "**Why they ask:** the opening, and to check you distinguish localization from translation.\n\n**Answer:**\n\"I own how a product and its content are adapted for different languages and markets. That's broader than translation — it covers the whole pipeline: making the product internationalization-ready, managing translation of strings and content, adapting formats, imagery and tone for each locale, running in-context quality checks, and managing vendors and timelines so localized versions ship alongside the source. My goal is that a user in Japan or Germany feels the product was built for them, at a quality and cost that scales.\"\n\nTip: Localization is adaptation to a market; translation is just one part of it.", "B", "M", null, {"t":1,"f":["What's the difference between i18n and l10n?","Internationalization (i18n) is engineering the product so it *can* be localized — externalized strings, Unicode, flexible layouts; localization (l10n) is actually adapting it for each locale."]}],
["i18n", "What makes a product internationalization-ready?", "**Why they ask:** i18n failures are expensive to fix late, so a good manager pushes for them early.\n\n**Answer:**\n\"Several things. Strings externalized into resource files, never hard-coded in code. Full Unicode (UTF-8) support so any script renders. No concatenating sentence fragments, because word order differs by language. Layouts that flex for text expansion — German runs 30% longer than English — and for right-to-left languages like Arabic. Locale-aware formatting for dates, numbers, currency and sorting. And support for pluralization rules, which vary by language. If these aren't built in, localization becomes a constant firefight.\"\n\nTip: Name externalized strings, Unicode, text expansion and RTL as the big four.", "D", "S", null, {"t":1,"f":["Why is concatenating strings a problem?","Because grammar and word order differ across languages; a fragment that reads correctly assembled in English becomes nonsense when the pieces are translated separately."]}],
["Process", "Walk me through your localization workflow.", "**Why they ask:** to see you can run a repeatable, scalable pipeline.\n\n**Answer:**\n\"Ideally it's continuous and automated. Source strings flow from the repo or CMS into a translation management system, ideally triggered on change. Translators work there with translation memory and a glossary for consistency, then translations route through review and in-context QA, and flow back automatically. I manage the TMS, the vendors, the schedule and the quality gates. The win is removing manual copy-paste handoffs so localization keeps pace with fast release cycles instead of being a bottleneck at the end.\"\n\nTip: Emphasize continuous/automated localization integrated with the dev pipeline.", "D", "S", null, {"f":["What's a TMS?","A Translation Management System — the platform that stores content, assigns it to translators, applies translation memory and glossaries, and manages the workflow."]}],
["Tools", "How do translation memory and glossaries improve localization?", "**Why they ask:** these are the core cost and consistency levers.\n\n**Answer:**\n\"Translation memory stores every previously translated segment, so when the same or a similar sentence comes up again it's reused — that cuts cost, speeds turnaround and keeps wording consistent across the product. A glossary (termbase) locks approved translations for key terms — product names, UI labels, brand terms — so 'dashboard' is rendered the same way everywhere. Together they're why localization gets cheaper and more consistent over time. On a product with lots of repetitive UI text, TM leverage can be substantial.\"\n\nTip: TM drives cost and speed; glossary drives terminology consistency.", "D", "M", null, {"f":["What's a 'fuzzy match'?","A TM segment that's similar but not identical to the new text — the translator edits it rather than starting from scratch, cheaper than a new translation."]}],
["Quality", "How do you measure and ensure localization quality?", "**Why they ask:** quality is hard to see in languages you don't speak.\n\n**Answer:**\n\"A few layers. In-context or linguistic QA where reviewers see translations in the actual UI, because a string that's fine in a spreadsheet can overflow a button or read wrong in context. A quality framework like a structured error scorecard — accuracy, fluency, terminology, style — so quality is measured, not just felt. Native in-market reviewers for tone and cultural fit. And a feedback loop from local users and support. I'd track issue rates by locale and vendor over time to hold quality accountable.\"\n\nTip: Stress in-context review — strings look fine in isolation and break in the UI.", "D", "S", null, {"t":1,"f":["Why is in-context review important?","Because length, placement and surrounding text change meaning and layout — a translation correct in isolation may truncate, overlap, or read ambiguously in the real screen."]}],
["Vendors", "How do you manage translation vendors?", "**Why they ask:** most localization runs through external language service providers.\n\n**Answer:**\n\"I treat them as partners with clear expectations: defined quality standards, a style guide and glossary so they know our voice, realistic timelines, and agreed rates and SLAs. I measure them — on-time delivery, quality scores, responsiveness — and give feedback so quality improves. For scale I might use multiple vendors or a hybrid of machine translation plus human post-editing where appropriate. The relationship matters: good linguists who know your product over time produce far better work than a churn of anonymous freelancers.\"\n\nTip: Manage vendors on clear standards and measured SLAs, and invest in continuity.", "D", "M", null, {"f":["Why keep the same linguists over time?","Because product and domain familiarity compounds — consistent translators internalize your terminology and voice, raising quality and cutting review cycles."]}],
["MT", "When should you use machine translation?", "**Why they ask:** MT and AI are reshaping the field and you need a balanced, current view.\n\n**Answer:**\n\"Machine translation has improved a lot and has real uses, but it's a judgment call by content type and risk. For high-volume, low-visibility content like support articles or user-generated content, MT — often with light human post-editing (MTPE) — is cost-effective and good enough. For brand, marketing, legal or safety-critical content, I'd keep human translation, because errors there carry real risk. I'd pilot MT on a safe content type, measure quality honestly, and expand only where it holds up. It's a tool to deploy selectively, not a blanket replacement.\"\n\nTip: Match MT to content risk — fine for support content, risky for brand/legal.", "D", "S", null, {"f":["What's MTPE?","Machine Translation Post-Editing — a human editor cleans up MT output, faster than translating from scratch but with a human quality check."]}],
["Culture", "What's an example of localization going beyond language?", "**Why they ask:** to see you understand cultural and functional adaptation.\n\n**Answer:**\n\"Plenty. Date formats — month/day/year in the US versus day/month/year most elsewhere — cause real errors if not localized. Currency, number separators, address and name formats. Imagery and color that carry different meanings across cultures. Payment methods that differ by market. Even content that's culturally appropriate in one place and off-putting in another. Good localization adapts the whole experience, not just the words — a form that won't accept a local phone number format feels broken no matter how good the translation is.\"\n\nTip: Give concrete examples — dates, currency, imagery, payment methods.", "D", "M", null, {"f":["Why is date format a classic pitfall?","Because 03/04 is March 4 in the US and April 3 in much of the world — an unlocalized date silently gives users the wrong information."]}],
["Scenario", "A new market launch is in six weeks and localization usually takes ten. What do you do?", "**Why they ask:** prioritization under a hard deadline is a real manager test.\n\n**Answer:**\n\"I'd scope to what must be localized for a credible launch versus what can follow. Core user-facing flows, legal and payment content, and key marketing get priority; deep help content can ship shortly after. I'd parallelize vendor work, lean on TM leverage, consider MTPE for lower-risk content, and set a realistic quality bar for launch with a fast-follow plan to raise it. I'd be transparent with stakeholders about the trade-off rather than silently cutting quality on everything.\"\n\nTip: Tier content by launch-critical vs fast-follow; be transparent about trade-offs.", "D", "S", null, {"t":1,"f":["What's the risk of rushing everything?","Uniformly rushed localization makes the whole product feel low-quality in the new market; better to fully localize the critical path and stage the rest."]}],
["Metrics", "How do you justify localization investment to leadership?", "**Why they ask:** localization is a cost center that must prove ROI.\n\n**Answer:**\n\"I tie it to revenue and reach. I'd show the market opportunity — the share of potential users who prefer or require their own language — and the correlation between localized experience and conversion, retention and support deflection in target markets. On the cost side, I'd show how TM, automation and smart MT use bring down per-word cost over time. The frame is: localization is how we unlock international revenue, and here's the efficiency that makes it scale. I'd back claims with our own market data where I have it rather than generic figures.\"\n\nTip: Frame localization as revenue enablement plus a falling unit cost over time.", "D", "S", null, {"f":["What metric best shows localization impact?","Conversion or retention lift in a localized market versus an unlocalized or English-only baseline — a direct link to revenue."]}],
["Collaboration", "How do you work with engineering and product teams?", "**Why they ask:** localization depends on upstream i18n and design decisions.\n\n**Answer:**\n\"I push i18n left — into design and development — because it's far cheaper to build localizable than to retrofit. I partner with engineering on externalizing strings, pseudo-localization testing, and the pipeline integration. I work with design on flexible layouts for text expansion and RTL. And I give product visibility into localization effort so market expansion is planned, not bolted on. I try to be the easy-to-work-with partner who provides clear requirements early rather than filing bugs at the end.\"\n\nTip: 'Shift i18n left' — bake localizability into design and dev, not after.", "D", "M", null, {"f":["What's pseudo-localization?","A test that replaces strings with accented, lengthened placeholder text to expose hard-coded strings, truncation and layout breaks before real translation."]}],
["Judgment", "A translated string overflows the UI on a key screen. How do you resolve it?", "**Why they ask:** text expansion conflicts are a daily reality to be handled pragmatically.\n\n**Answer:**\n\"I'd weigh accuracy against fit. First, ask the translator for a shorter natural equivalent — often there's a concise phrasing that keeps the meaning. If not, I'd work with design on whether the UI can flex — truncation with tooltip, a flexible container, abbreviation conventions. What I won't do is let a mistranslation or a broken layout ship. The right fix is usually a combination: slightly adapted copy plus a bit more layout tolerance. It's exactly why text expansion should be designed for upfront.\"\n\nTip: Solve with concise copy plus flexible design — never a mistranslation or a broken layout.", "D", "M", null, {"f":["How much expansion should design plan for?","A common rule of thumb is to allow roughly 30-35% extra space for UI text, more for very short strings that can expand proportionally far more."]}],
["Closing", "Why localization management?", "**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I'm drawn to the mix of language, culture, technology and operations — few roles combine all four. I like that it's directly tied to growth: good localization opens entire markets. And I enjoy the craft of making a product feel native to someone thousands of miles away who speaks a different language — when a user in another country can't tell it wasn't built for them, that's a real result. It's detailed, cross-functional, globally-minded work, which suits me.\"\n\nTip: Connect your motivation to growth impact and the craft of a native experience.", "B", "M", null, {"f":["What's your strongest localization skill?","Pick one — process/automation, vendor and quality management, or i18n engineering partnership — with an example."]}]
]);

// tc-localization — deepen
QB["tc-localization"] = (QB["tc-localization"] || []).concat([
[
"i18n",
"What is the difference between internationalization and localization?",
"**Why they ask:** fundamentals.\n\n**Answer:**\n\"Internationalization prepares code to support many languages and regions — externalized strings, Unicode, date and number formats. Localization adapts content for each market.\"\n\nTip: i18n first.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is pseudo-localization?",
"Testing with fake translated text to find i18n problems early."
]
}
],
[
"Workflow",
"How do you manage a localization workflow?",
"**Why they ask:** process.\n\n**Answer:**\n\"Extract strings, send to a translation management system, use translation memory and glossaries, review, then integrate and test.\"\n\nTip: Translation memory.",
"B",
"M",
null,
{
"f": [
"What is a TMS?",
"A translation management system."
]
}
],
[
"Quality",
"How do you ensure translation quality?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Glossaries, style guides, in-context review, native reviewers and linguistic testing.\"\n\nTip: In-context review.",
"B",
"M",
null,
{
"f": [
"What is linguistic QA?",
"Checking translations in the actual product."
]
}
],
[
"AI",
"How does machine translation fit?",
"**Why they ask:** modern practice.\n\n**Answer:**\n\"Use machine translation with human post-editing for scale, keeping human review for high-visibility content.\"\n\nTip: Post-editing.",
"B",
"M",
null,
{
"f": [
"What is MTPE?",
"Machine translation post-editing by human linguists."
]
}
]
]);
