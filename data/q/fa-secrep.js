// fa-secrep — generated from src/fa-secrep-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// SEC Reporting / Technical Accounting Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["fa-secrep"] = (QB["fa-secrep"] || []).concat([
["Role", "What does an SEC reporting / technical accounting manager do?", "**Why they ask:** to confirm you understand the dual mandate.\n\n**Answer:**\n\"Two linked jobs. SEC reporting is preparing the external filings — 10-K, 10-Q, 8-K, proxy and the financial statements and footnotes — accurately, on deadline, and in compliance with SEC and GAAP rules. Technical accounting is researching how to account for complex or new transactions — revenue arrangements, leases, business combinations, equity, new standards — and documenting the conclusion in a memo. I partner with the controller, legal, external auditors and FP&A, and I own that what we tell the market is right and well-supported.\"\n\nTip: External filings plus researching and documenting complex accounting — both tied to deadlines and auditors.", "B", "M", null, {"t":1,"f":["What's the difference between a 10-K and a 10-Q?","The 10-K is the audited annual report; the 10-Q is the lighter, reviewed (not audited) quarterly report. Both have strict SEC filing deadlines."]}],
["Filings", "Walk me through the quarterly close-to-file process for a 10-Q.", "**Why they ask:** execution under deadline is the core of the role.\n\n**Answer:**\n\"After the books close, I pull the trial balance and build the financial statements, then update footnotes and MD&A for the quarter's events. I run disclosure checklists to catch anything required, tie every number to support, and circulate drafts to the disclosure committee, auditors and legal. There's a tie-out process where every figure in the document traces to the financials or support. We clear auditor review comments, get sign-offs, and file through EDGAR before the deadline. It's a tightly choreographed few weeks with no room for a missed number.\"\n\nTip: Close → statements → footnotes/MD&A → disclosure checklist → tie-out → review → EDGAR, all on a deadline.", "D", "S", null, {"t":1,"f":["What is a tie-out?","Cross-checking every number and reference in the filing back to the underlying financials and support, so nothing in the document is unsupported or inconsistent."]}],
["Technical", "How do you research and document a technical accounting question?", "**Why they ask:** memo-writing is a defining skill.\n\n**Answer:**\n\"I start with the facts of the transaction, then go to the authoritative guidance — the FASB Accounting Standards Codification — and work through the relevant standard's criteria. I apply the guidance to our specific facts, consider alternatives, and reach a conclusion. I write it up in a technical memo: issue, facts, analysis citing the ASC, conclusion. That memo is what the auditors review and what defends the treatment later. The discipline is grounding every conclusion in the Codification and the actual facts, not in what's convenient.\"\n\nTip: Facts → ASC guidance → apply to facts → documented memo (issue/facts/analysis/conclusion).", "D", "S", null, {"t":1,"f":["What is the ASC?","The Accounting Standards Codification — the single authoritative source of US GAAP, organized by topic, that technical memos cite."]}],
["Standards", "Pick a recent accounting standard and explain its impact.", "**Why they ask:** to test real technical depth.\n\n**Answer:**\n\"Take ASC 842, leases. It requires lessees to put most leases on the balance sheet as a right-of-use asset and a corresponding lease liability, where operating leases used to be off-balance-sheet with just footnote disclosure. The practical impact was large: companies had to inventory every lease, gather terms, pick discount rates, and build systems to track them, and balance sheets grew. Income-statement treatment still differs between finance and operating leases. The lesson I'd stress is that adoption is as much a data and process project as a technical one.\"\n\nTip: Name a real standard (842 leases, 606 revenue) and explain both the technical change and the operational impact.", "D", "S", null, {"f":["What about ASC 606 revenue?","It's the five-step model for recognizing revenue — identify the contract and performance obligations, determine and allocate the price, recognize as obligations are satisfied — which standardized revenue recognition across industries."]}],
["Revenue", "Explain the five-step revenue model under ASC 606.", "**Why they ask:** revenue is the highest-risk area in SEC reporting.\n\n**Answer:**\n\"Step one, identify the contract with the customer. Two, identify the distinct performance obligations in it. Three, determine the transaction price, including variable consideration. Four, allocate that price to the obligations based on standalone selling prices. Five, recognize revenue as each obligation is satisfied — at a point in time or over time. The judgment-heavy parts are identifying distinct obligations and estimating variable consideration, and those are where auditors and the SEC focus, so the documentation has to be strong.\"\n\nTip: The five steps, and flag that distinct obligations and variable consideration are the judgment areas.", "D", "S", null, {"f":["What's variable consideration?","Amounts that can change — discounts, rebates, refunds, performance bonuses — which you estimate and constrain so you don't recognize revenue that may reverse."]}],
["Internal controls", "What do you know about SOX and internal controls over financial reporting?", "**Why they ask:** SEC reporting lives inside the SOX framework.\n\n**Answer:**\n\"Sarbanes-Oxley requires management to assess and certify the effectiveness of internal controls over financial reporting, and for larger filers the external auditor attests too. In reporting, that means my processes — the review and tie-out of filings, the approval of technical memos, the close controls — have to be designed, documented and operating effectively, with evidence. A control failure can become a deficiency, significant deficiency or, worst, a material weakness that has to be disclosed. So I build review and documentation into the process rather than bolting it on.\"\n\nTip: SOX 404 — design, document and evidence ICFR; failures escalate to disclosed material weaknesses.", "D", "S", null, {"t":1,"f":["What's a material weakness?","A control deficiency severe enough that there's a reasonable possibility a material misstatement wouldn't be prevented or detected — and it must be disclosed."]}],
["EPS", "How is diluted EPS different from basic EPS?", "**Why they ask:** EPS is a required, error-prone disclosure.\n\n**Answer:**\n\"Basic EPS is net income available to common shareholders divided by the weighted-average common shares outstanding. Diluted EPS also includes the effect of potentially dilutive securities — stock options, RSUs, convertible debt — as if they'd been exercised or converted, using methods like the treasury stock method for options. Diluted is always equal to or lower than basic. Anti-dilutive securities are excluded because you never report a higher EPS from dilution. It's a common area for restatement, so the share-count math gets careful review.\"\n\nTip: Diluted adds potentially dilutive securities; it's never higher than basic; anti-dilutive items are excluded.", "D", "S", null, {"f":["What's the treasury stock method?","It assumes option proceeds are used to buy back shares at the average price, so only the net new shares count as dilutive."]}],
["Non-GAAP", "What are non-GAAP measures and what are the rules around them?", "**Why they ask:** a frequent SEC comment-letter and enforcement area.\n\n**Answer:**\n\"Non-GAAP measures — like adjusted EBITDA or adjusted EPS — are metrics that adjust GAAP figures to show underlying performance. The SEC allows them but with rules: you can't give them more prominence than the GAAP measure, you must reconcile to the nearest GAAP figure, and you can't exclude normal recurring cash costs to make results look better. Misusing them is a common source of SEC comment letters. So I make sure every non-GAAP measure is clearly labeled, reconciled, and defensible as genuinely informative rather than cosmetic.\"\n\nTip: Allowed but regulated — reconcile, don't over-prominence, don't strip normal recurring costs.", "D", "S", null, {"f":["Why does the SEC scrutinize them?","Because they can mislead investors by hiding real costs — so Reg G and the related rules force reconciliation and limit how they're presented."]}],
["Judgment", "A business transaction could be accounted for two defensible ways. How do you decide?", "**Why they ask:** technical accounting is about judgment, not just rules.\n\n**Answer:**\n\"I'd research both under the ASC, document the arguments for each, and determine which best reflects the economic substance of the transaction — substance over form is a core principle. I'd consider precedent, industry practice, and consult the external auditors early rather than surprising them at year-end, since they have to agree. I'd write the memo laying out both and why we chose one. I never pick the treatment just because it's favorable; I pick the one best supported and get auditor alignment before it's locked.\"\n\nTip: Research both, pick economic substance, document, and align with auditors early.", "D", "S", null, {"f":["Why involve auditors early?","Because they must concur — surfacing a judgment call at year-end risks a last-minute disagreement that blows the filing timeline."]}],
["Deadlines", "The filing deadline is in two days and you find a potential error. What do you do?", "**Why they ask:** integrity under deadline pressure.\n\n**Answer:**\n\"I'd assess it immediately — what's the nature and magnitude, is it material, does it affect the numbers or just a disclosure. I'd quantify it, loop in the controller, CFO and auditors right away, because transparency fast is the only safe move. If it's material and can't be fixed accurately in time, filing a late or incorrect document isn't an option — you'd file a Form 12b-25 for a short extension rather than file something wrong. The deadline matters, but filing accurate information to the market matters more, and hiding an error is how people end up in real trouble.\"\n\nTip: Assess materiality, escalate immediately, never knowingly file wrong — extend (12b-25) if needed.", "D", "S", null, {"t":1,"f":["What's a 12b-25?","A notification of late filing that gives a short grace period (5 days for a 10-Q, 15 for a 10-K) if you can't file on time with a valid reason."]}],
["Collaboration", "How do you work with external auditors effectively?", "**Why they ask:** the auditor relationship can make or break the close.\n\n**Answer:**\n\"I treat them as a partner with a job to do, not an adversary. I give them clean, well-documented support and memos on time, flag judgment areas and unusual transactions early rather than letting them discover them, and respond to requests promptly. Early communication on the hard items prevents last-minute surprises that threaten the timeline. I'll defend a well-supported position, but I stay open — if they raise a valid point, better to resolve it now than restate later.\"\n\nTip: Partner, not adversary — clean support, early flags on judgment areas, prompt responses.", "B", "M", null, {"f":["What causes auditor friction near deadline?","Surprising them with a complex transaction or a weak memo late in the process, so they can't get comfortable in time."]}],
["Behavioral", "Tell me about a complex transaction you accounted for.", "**Why they ask:** they want proof of real technical work.\n\n**Answer (example):**\n\"We acquired a smaller company and I handled the purchase accounting under ASC 805. I worked through identifying and valuing the acquired assets and liabilities at fair value, including intangibles, with a valuation specialist, and recorded the residual as goodwill. I documented the measurement-period adjustments and the required business-combination disclosures. The tricky part was the contingent consideration — an earnout — which had to be fair-valued and remeasured. I wrote the memo, aligned with the auditors, and got the disclosures into the 10-Q cleanly.\"\n\nTip: Pick a real complex area (business combination, earnout) and show the ASC, the valuation work, and the disclosure.", "D", "S", null, {"f":["How is contingent consideration treated?","It's recorded at fair value at acquisition and, if classified as a liability, remeasured through earnings each period until settled."]}],
["Scenario", "Management wants an aggressive accounting treatment that boosts earnings. How do you respond?", "**Why they ask:** independence and ethics are non-negotiable here.\n\n**Answer:**\n\"I'd research it objectively and show whether the ASC and economic substance support it. If it's defensible, fine — I'll document it well. If it isn't, I'd explain clearly that it's not supportable, the audit and SEC risk it creates, and that the auditors won't pass it. I'd offer the supportable alternative. If management pressed for something I believed was wrong or misleading, I wouldn't put my name on it — the integrity of what we tell investors isn't negotiable, and that's ultimately what protects the company too.\"\n\nTip: Research objectively, support what's defensible, refuse the unsupportable, and name the risk.", "D", "S", null, {"f":["What if they overrule you?","I'd escalate through the controller/CFO and, if needed, the audit committee — and I'd never sign off on a treatment I believe misleads investors."]}],
["Closing", "Why SEC reporting and technical accounting?", "**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I like the combination of intellectual depth — digging into the Codification on a genuinely hard question — and the discipline of a hard deadline where accuracy is everything. There's satisfaction in a clean filing and a well-reasoned memo that stands up to auditors and regulators. And I value that it's a role built on integrity: what we publish, investors rely on. That mix of technical rigor, precision and real stakes is exactly what keeps me engaged.\"\n\nTip: Show you value technical depth, deadline discipline, and the integrity of public reporting.", "B", "M", null, {"f":["What's the hardest part of the role?","Balancing deep technical judgment against immovable deadlines — you can't let research drag, but you can't rush to a wrong conclusion either."]}]
]);

// SEC Reporting / Technical Accounting — part 2
QB["fa-secrep"] = (QB["fa-secrep"] || []).concat([
[
"Filings",
"What is the difference between a 10-K, 10-Q and 8-K?",
"**Why they ask:** basic SEC knowledge.\n\n**Answer:**\n\"The 10-K is the annual report with audited financial statements, MD&A, risk factors and controls assessment. The 10-Q is the quarterly report with reviewed, condensed financials. The 8-K reports material events between periodic filings, like acquisitions, executive changes or earnings releases, usually within four business days.\"\n\nTip: Mention the four-day 8-K deadline.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What are filer categories?",
"Large accelerated, accelerated and non-accelerated filers, which have different deadlines."
]
}
],
[
"Deadlines",
"What are the 10-K and 10-Q filing deadlines?",
"**Why they ask:** planning awareness.\n\n**Answer:**\n\"For large accelerated filers, 60 days after year-end for the 10-K and 40 days after quarter-end for the 10-Q. Accelerated filers have 75 and 40 days; non-accelerated filers have 90 and 45 days.\"\n\nTip: Know your company's category.",
"B",
"M",
null,
{
"f": [
"What happens if you miss the deadline?",
"You can file a Form 12b-25 for a short extension, but repeated delays hurt credibility."
]
}
],
[
"MD&A",
"What goes into MD&A and how do you write it well?",
"**Why they ask:** disclosure quality.\n\n**Answer:**\n\"Management's view of results, liquidity, capital resources, critical accounting estimates and known trends. Good MD&A explains why numbers changed, quantifies drivers and links to the business, not just repeating the statements.\"\n\nTip: Explain 'why', with numbers.",
"D",
"S",
null,
{
"f": [
"What are critical accounting estimates?",
"Estimates with high uncertainty that could materially affect results, like reserves or impairments."
]
}
],
[
"XBRL",
"What is XBRL and what are common XBRL issues?",
"**Why they ask:** filing mechanics.\n\n**Answer:**\n\"XBRL tags financial data in filings so it's machine-readable. Inline XBRL embeds tags in the HTML filing. Common issues are wrong elements, inconsistent tagging between periods, sign errors and custom tags where standard ones exist. We review tags with the filing agent each quarter.\"\n\nTip: Consistency across periods.",
"D",
"M",
null,
{
"f": [
"Who reviews XBRL tagging?",
"The SEC reporting team with the filing agent, and sometimes auditors."
]
}
],
[
"Leases",
"Explain ASC 842 lessee accounting.",
"**Why they ask:** common standard.\n\n**Answer:**\n\"Lessees record a right-of-use asset and lease liability for most leases over 12 months. Finance leases show interest and amortization separately; operating leases show a single straight-line lease cost. Disclosures include maturity analysis, weighted-average terms and discount rates.\"\n\nTip: Separate finance and operating lease expense.",
"D",
"M",
null,
{
"f": [
"What discount rate do lessees use?",
"The rate implicit in the lease if known, otherwise the incremental borrowing rate."
]
}
],
[
"Business Combinations",
"How do you account for an acquisition under ASC 805?",
"**Why they ask:** technical depth.\n\n**Answer:**\n\"Identify the acquirer and acquisition date, measure consideration at fair value, recognize identifiable assets and liabilities at fair value, and record goodwill for the excess. Acquisition costs are expensed. There's a measurement period of up to a year to finalize values.\"\n\nTip: Mention the measurement period.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What is a bargain purchase?",
"When fair value of net assets exceeds consideration, creating a gain after reassessment."
]
}
],
[
"Goodwill",
"How does goodwill impairment testing work?",
"**Why they ask:** technical depth.\n\n**Answer:**\n\"Goodwill is tested at least annually at the reporting unit level. You can do a qualitative assessment first; if impairment is more likely than not, compare the reporting unit's fair value to carrying value and record impairment for the excess, limited to goodwill.\"\n\nTip: Qualitative first, then quantitative.",
"D",
"S",
null,
{
"f": [
"What triggers an interim test?",
"Events like a big share price drop, losses or loss of key customers."
]
}
],
[
"Stock Compensation",
"How is stock-based compensation accounted for?",
"**Why they ask:** common topic.\n\n**Answer:**\n\"Under ASC 718, measure awards at grant-date fair value, often with Black-Scholes for options, and recognize expense over the service period. Forfeitures can be estimated or recognized as they occur. Disclosures cover assumptions and unrecognized cost.\"\n\nTip: Grant-date fair value.",
"D",
"M",
null,
{
"f": [
"How do performance conditions affect expense?",
"Expense is recognized only if the condition is probable, and adjusted as probability changes."
]
}
],
[
"Income Taxes",
"What are the key ASC 740 topics SEC reporters handle?",
"**Why they ask:** tax accounting.\n\n**Answer:**\n\"Current and deferred taxes, valuation allowances on deferred tax assets, uncertain tax positions, the effective tax rate reconciliation, and disclosures. Coordination with tax teams on timing is key in the close.\"\n\nTip: Valuation allowances need judgment.",
"D",
"M",
null,
{
"f": [
"When do you need a valuation allowance?",
"When it's more likely than not that some deferred tax assets won't be realized."
]
}
],
[
"Segments",
"How are operating segments identified?",
"**Why they ask:** disclosure.\n\n**Answer:**\n\"Under ASC 280, segments are based on how the chief operating decision maker reviews results and allocates resources. Reportable segments meet quantitative thresholds. Recent updates require more disclosure of significant segment expenses.\"\n\nTip: Follow the CODM view.",
"D",
"S",
null,
{
"f": [
"Who is the CODM?",
"Usually the CEO or executive committee who allocates resources."
]
}
],
[
"Controls",
"What is the difference between a significant deficiency and a material weakness?",
"**Why they ask:** ICFR.\n\n**Answer:**\n\"A material weakness is a deficiency where there's a reasonable possibility a material misstatement won't be prevented or detected on time; it must be disclosed. A significant deficiency is less severe but important enough to tell the audit committee.\"\n\nTip: Material weakness must be disclosed.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What usually causes material weaknesses?",
"Lack of accounting resources, IT control failures or poor review controls."
]
}
],
[
"Disclosure Committee",
"What does a disclosure committee do?",
"**Why they ask:** governance.\n\n**Answer:**\n\"It reviews filings for accuracy and completeness, discusses significant judgments and events, and supports CEO and CFO certifications under SOX 302. Members usually include finance, legal, investor relations and business leaders.\"\n\nTip: Supports SOX 302 certification.",
"B",
"M",
null,
{
"f": [
"What is SOX 906?",
"A certification by CEO and CFO that filings fairly present the company's condition, with criminal penalties."
]
}
],
[
"SEC Comments",
"How do you respond to an SEC comment letter?",
"**Why they ask:** practical experience.\n\n**Answer:**\n\"Read carefully, involve legal and auditors, research the issue, draft a clear response with the company's position and support, and commit to future changes if needed. Respond within the requested time, usually ten business days, or ask for an extension.\"\n\nTip: Answer precisely; don't over-promise.",
"D",
"S",
null,
{
"f": [
"What areas get the most SEC comments?",
"Non-GAAP measures, MD&A, revenue recognition and segments."
]
}
],
[
"Earnings Release",
"How do you prepare an earnings release?",
"**Why they ask:** quarterly cycle.\n\n**Answer:**\n\"Finalize numbers, draft the release with GAAP results, non-GAAP reconciliations and key metrics, review with legal, IR, auditors and executives, and file it on an 8-K. Consistency with the 10-Q matters.\"\n\nTip: Non-GAAP reconciliations are required.",
"B",
"M",
null,
{
"f": [
"Can the earnings release differ from the 10-Q?",
"Numbers must match unless a subsequent event changes them, which must be explained."
]
}
],
[
"Systems",
"How do ERP and disclosure tools support SEC reporting?",
"**Why they ask:** systems awareness.\n\n**Answer:**\n\"The ERP and consolidation tools produce trial balances and consolidated statements; disclosure management tools like Workiva link numbers to the filing so updates flow through. Good chart of accounts and mapping reduce manual tie-outs.\"\n\nTip: Linked numbers reduce errors.",
"B",
"M",
null,
{
"f": [
"What is a tie-out?",
"Checking every number in the filing to supporting schedules."
]
}
],
[
"Scenario",
"You find a prior-period error. How do you assess it?",
"**Why they ask:** judgment.\n\n**Answer:**\n\"Quantify the error, assess materiality quantitatively and qualitatively under SAB 99, and decide between a revision (correcting in comparatives) and a restatement (reissuing prior statements) if material. Discuss with auditors and the audit committee, and assess control implications.\"\n\nTip: Mention SAB 99 and big-R vs little-r.",
"D",
"S",
null,
{
"f": [
"What is a little-r revision?",
"Correcting immaterial prior errors in comparative periods without reissuing old statements."
]
}
],
[
"New Standards",
"How do you implement a new accounting standard?",
"**Why they ask:** project management.\n\n**Answer:**\n\"Assess impact early, choose transition method, update policies, systems and controls, quantify effects, prepare disclosures including SAB 74 disclosures before adoption, and train teams.\"\n\nTip: Mention SAB 74 disclosures.",
"D",
"M",
null,
{
"f": [
"What is SAB 74?",
"SEC guidance requiring disclosure of the expected impact of standards issued but not yet adopted."
]
}
]
]);
