// bk-ib — generated from src/bk-ib-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Investment Banking Analyst / Associate. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["bk-ib"] = (QB["bk-ib"] || []).concat([
["Role", "What does an investment banking analyst actually do day to day?", "**Why they ask:** they want to know you understand the job beyond the prestige.\n\n**Answer:**\n\"The core of the job is building financial models, putting together pitch books and client presentations, running valuation analyses, and doing due diligence to support live deals — M&A, debt and equity raises. A lot of it is detail work: getting a model to tie out, formatting a pitch so it's client-ready, pulling comparable company data. Analysts support the deal team; associates manage the analysts' work product and own more of the client interaction. The hours are long and it's demanding, but you learn corporate finance deeply and fast.\"\n\nTip: Models, pitch books, valuation, due diligence — detail-heavy support work.", "B", "E", null, {"t":1,"f":["What's the difference between an analyst and an associate?","Analysts do the heavy modeling and production; associates review that work, manage the process, and interface more with clients and senior bankers."]}],
["Valuation", "Walk me through the main valuation methodologies.", "**Why they ask:** valuation is the technical foundation of the job.\n\n**Answer:**\n\"The three core ones are comparable companies, precedent transactions, and discounted cash flow. Comps value a company off the trading multiples of similar public companies — say EV/EBITDA. Precedent transactions use multiples paid in past M&A deals, which usually include a control premium so they run higher. DCF values the business off its own projected free cash flows discounted back at WACC, plus a terminal value. You triangulate across all three rather than trusting one — each has strengths and blind spots.\"\n\nTip: Comps, precedents, DCF — triangulate, don't rely on one.", "D", "M", null, {"t":1,"f":["Which method usually gives the highest valuation?","Often precedent transactions, because acquisition multiples include a control premium buyers pay to take over the company."]}],
["DCF", "Walk me through a DCF.", "**Why they ask:** the classic technical test — they want a clean, confident walk-through.\n\n**Answer:**\n\"You project the company's unlevered free cash flows for five to ten years — start from revenue, work down to EBIT, tax-effect it, add back D&A, subtract capex and changes in working capital. You discount those flows back at the weighted average cost of capital. Then you calculate a terminal value — either a perpetuity growth method or an exit multiple on the final year — and discount that back too. Sum the discounted cash flows and terminal value to get enterprise value, then bridge to equity value by subtracting net debt.\"\n\nTip: Project unlevered FCF, discount at WACC, add terminal value, bridge to equity.", "D", "M", null, {"t":1,"f":["Why do you use unlevered free cash flow in a DCF?","Because it's cash available to all capital providers; you discount it at WACC, which blends the cost of debt and equity."]}],
["Accounting", "If depreciation increases by $10, walk me through the three statements.", "**Why they ask:** the standard accounting linkage test; they want to see you know how the statements connect.\n\n**Answer:**\n\"On the income statement, $10 more depreciation lowers pre-tax income by $10; at, say, a 25% tax rate, net income falls by $7.50. On the cash flow statement, you start from net income down $7.50 but add back the full $10 of depreciation since it's non-cash, so cash actually rises by $2.50 — that's the tax shield. On the balance sheet, cash is up $2.50, PP&E is down $10 (net $7.50 down on assets), and retained earnings is down $7.50 on the other side, so it balances.\"\n\nTip: Net income down $7.50, cash up $2.50 (tax shield), balance sheet ties out.", "D", "M", null, {"t":1,"f":["Why does cash go up if depreciation went up?","Depreciation is tax-deductible but non-cash, so the only real cash effect is lower taxes paid — a positive cash impact."]}],
["Enterprise value", "What's the difference between enterprise value and equity value?", "**Why they ask:** a fundamental concept people often fumble.\n\n**Answer:**\n\"Equity value is what the shareholders own — market cap for a public company. Enterprise value is the value of the whole business's operations, regardless of how it's financed. You get from equity value to enterprise value by adding net debt, preferred stock, and minority interest. EV is capital-structure-neutral, which is why you pair it with operating metrics like EBITDA, while equity value pairs with net income, which is after interest.\"\n\nTip: EV = equity value + net debt + preferred + minority interest; EV is capital-structure-neutral.", "D", "M", null, {"f":["Why pair EV with EBITDA but equity value with net income?","EBITDA is before interest, so it's available to all capital holders (EV); net income is after interest, so it belongs to equity holders only."]}],
["M&A", "What's the difference between an accretive and a dilutive acquisition?", "**Why they ask:** core M&A analysis that drives deal decisions.\n\n**Answer:**\n\"An acquisition is accretive if it increases the acquirer's earnings per share and dilutive if it decreases EPS. The quick rule of thumb in an all-stock deal: if the acquirer's P/E is higher than the target's effective P/E (adjusted for the premium), the deal is accretive, because you're buying cheaper earnings than your own. Cash and debt financing bring in the after-tax cost of that cash or debt versus the earnings yield you're acquiring. EPS accretion isn't the same as value creation, though — a deal can be accretive and still destroy value if you overpay.\"\n\nTip: Accretive raises EPS; compare P/Es, but accretion isn't the same as value.", "D", "S", null, {"t":1,"f":["Can an accretive deal still be a bad deal?","Yes — accretion is just an EPS effect; if you overpay or the synergies don't materialize, you can boost EPS short-term and still destroy shareholder value."]}],
["Deal process", "Walk me through a typical sell-side M&A process.", "**Why they ask:** they want to know you understand how a live deal runs.\n\n**Answer:**\n\"It starts with preparation — building the model, the CIM or offering memo, and a target buyer list. Then you reach out to buyers under NDA, send the teaser and CIM, and solicit first-round indications of interest. You narrow to a shortlist for management presentations and data room access, then request second-round bids with markups of the purchase agreement. You negotiate with the best bidders, sign with the winner, and work to close through regulatory approvals and conditions. The banker runs the process to create competitive tension and maximize price for the seller.\"\n\nTip: Prep, outreach, first-round IOIs, management meetings, final bids, sign, close.", "D", "S", null, {"f":["Why does the banker try to run a broad auction?","Competitive tension among multiple bidders drives up the price and improves terms for the seller."]}],
["LBO", "At a high level, how does a leveraged buyout create returns?", "**Why they ask:** LBO logic is central to private equity and much of banking work.\n\n**Answer:**\n\"In an LBO, a sponsor buys a company using a lot of debt and a smaller slug of equity. Returns come from three levers: paying down that debt with the company's cash flow so equity grows, improving the business — growing EBITDA through operations or add-ons, and multiple expansion if you sell at a higher multiple than you bought. The leverage amplifies equity returns, but it also amplifies risk, so the target needs stable, predictable cash flows to service the debt.\"\n\nTip: Debt paydown, EBITDA growth, multiple expansion — leverage amplifies both returns and risk.", "D", "S", null, {"f":["What makes a company a good LBO candidate?","Stable, predictable cash flows, low existing debt, a defensible market position, and opportunities to improve margins or grow."]}],
["Markets", "A client asks whether to raise debt or equity. How do you think about it?", "**Why they ask:** capital structure advice is a core banking conversation.\n\n**Answer:**\n\"It depends on the company's current leverage, cash flow stability, cost of capital, and strategic goals. Debt is cheaper — interest is tax-deductible and you don't give up ownership — but it adds fixed obligations and financial risk, and there's a limit before credit ratings and covenants bite. Equity doesn't require repayment and strengthens the balance sheet, but it dilutes existing owners and is more expensive. I'd look at where they are versus peers on leverage, their ability to service debt in a downturn, and how the market would receive each. There's rarely one right answer — it's a trade-off.\"\n\nTip: Debt is cheaper but adds risk; equity dilutes but de-risks — weigh leverage, cash flow, and goals.", "D", "S", null, {"t":1,"f":["Why is debt generally cheaper than equity?","Debt holders take less risk — they get paid first and have a fixed claim — and interest is tax-deductible, so the required return is lower than equity's."]}],
["Attention to detail", "This job demands precision under time pressure. How do you avoid errors in your models?", "**Why they ask:** a single broken formula in a client model is a real problem; they're testing reliability.\n\n**Answer:**\n\"I build models with a clear structure — consistent formatting, inputs separated from calculations, and checks that flag if the balance sheet doesn't tie or if a sum is off. I sanity-check outputs against reality — does this margin or growth rate make sense? When I'm tired at 2am, I slow down on the critical numbers rather than speed up, and I'll re-verify the key figures before anything goes to a client. I'd rather flag a question than quietly guess. Errors compound, so catching them early matters.\"\n\nTip: Structure, built-in checks, sanity-checking outputs, and verifying before it goes out.", "B", "E", null, {"f":["What do you do if you find an error after the deck went to the client?","Flag it to the deal team immediately and honestly — hiding it is far worse; they decide how to correct it with the client."]}],
["Behavioral", "The hours in banking are notoriously long. Why do you still want this?", "**Why they ask:** they want to know you understand the lifestyle and are realistic about it.\n\n**Answer (example):**\n\"I'm clear-eyed about the hours — I've talked to analysts and know what I'm signing up for. I want it because of what you learn: you touch real transactions, build deep financial and valuation skill, and work with smart people on things that matter to companies. I'm the kind of person who'd rather be fully challenged than coast, and the apprenticeship early in a career is worth the intensity. I also protect my health where I can — sleep and exercise when possible — so I can sustain it rather than burn out.\"\n\nTip: Show you understand the cost and have genuine, grounded reasons.", "B", "E", null, {"t":1,"f":["How do you handle the stress and avoid burning out?","Prioritize ruthlessly, protect basics like sleep and exercise when you can, lean on the team, and keep perspective on what's truly urgent."]}],
["Teamwork", "Tell me about handling conflicting requests from two senior bankers.", "**Why they ask:** analysts constantly juggle competing demands; they want to see judgment and communication.\n\n**Answer (example):**\n\"I had two MDs each wanting work done 'first' on the same night. Rather than silently pick one and let the other down, I went to both, laid out exactly what each needed and the realistic timing, and asked them to help me prioritize. They agreed on the order in two minutes. The lesson was that transparency beats guessing — senior people would rather set the priority than discover at midnight that the wrong thing got done. I communicate early when I'm overloaded instead of quietly missing a deadline.\"\n\nTip: Surface the conflict early and let seniors prioritize — don't guess silently.", "D", "M", null, {"f":["Why not just work faster and try to do both?","Because something will slip anyway, and the risk is the wrong thing slips — aligning on priority first protects the most important work."]}],
["Why banking", "Why this bank and this group specifically?", "**Why they ask:** they want genuine interest, not a generic answer they've heard 50 times.\n\n**Answer (example):**\n\"I'm drawn to this group because of the sectors you focus on and the deals you've run recently — I followed a couple of them and found the strategic logic interesting. I've spoken with people here who described a culture that invests in juniors and gives real responsibility early, which matters to me. And I want to learn from a team with a strong franchise in this space rather than be a small part of something generic. I've done the homework on what you do, and it genuinely fits where I want to build skill.\"\n\nTip: Reference real deals or sectors and people you've spoken to — be specific.", "B", "E", null, {"f":["What recent deal of ours interested you and why?","Name a real, public transaction and explain the strategic rationale — shows you actually did the research."]}]
]);

// Investment Banking Analyst — part 2
QB["bk-ib"] = (QB["bk-ib"] || []).concat([
[
"Accounting",
"Walk me through the three financial statements and how they link.",
"**Why they ask:** the most common technical question.\n\n**Answer:**\n\"The income statement shows revenue, expenses and net income. Net income flows to the top of the cash flow statement, which adjusts for non-cash items like depreciation and changes in working capital, then adds investing and financing flows to get the change in cash. Ending cash and net income flow to the balance sheet, through cash and retained earnings, and the balance sheet must balance.\"\n\nTip: Start with net income linking all three.",
"B",
"E",
null,
{
"t": 1,
"f": [
"Which statement would you use to judge a company's health?",
"Cash flow statement, because it shows real cash generation."
]
}
],
[
"Valuation",
"What are trading comparables and precedent transactions, and why do they give different values?",
"**Why they ask:** valuation basics.\n\n**Answer:**\n\"Trading comps value a company using multiples of similar public companies, like EV/EBITDA. Precedent transactions use multiples paid in past acquisitions. Precedents are usually higher because they include a control premium and reflect deal-time market conditions.\"\n\nTip: Mention control premium.",
"B",
"M",
null,
{
"f": [
"How do you pick comparable companies?",
"Similar industry, size, growth, margins and geography."
]
}
],
[
"Valuation",
"How do you calculate WACC?",
"**Why they ask:** DCF input.\n\n**Answer:**\n\"WACC equals the cost of equity times equity weight plus after-tax cost of debt times debt weight. Cost of equity usually comes from CAPM: risk-free rate plus beta times the equity risk premium. Use market values for weights.\"\n\nTip: After-tax cost of debt.",
"D",
"M",
null,
{
"f": [
"Why is debt cheaper than equity?",
"Debt holders have priority and interest is tax-deductible."
]
}
],
[
"Valuation",
"How do you calculate terminal value?",
"**Why they ask:** DCF depth.\n\n**Answer:**\n\"Either the perpetuity growth method — final year cash flow times one plus growth, divided by WACC minus growth — or the exit multiple method, applying an EBITDA multiple to the final year. I cross-check them, because terminal value is often most of the DCF value.\"\n\nTip: Cross-check both methods.",
"D",
"M",
null,
{
"f": [
"What growth rate is reasonable?",
"Usually close to long-term GDP or inflation, around 2–3%."
]
}
],
[
"M&A",
"How do you check if an acquisition is accretive or dilutive?",
"**Why they ask:** deal analysis.\n\n**Answer:**\n\"Compare the buyer's EPS after the deal to before. Add the target's net income and synergies, subtract lost interest on cash used, new interest on debt, and new share issuance effects. If pro forma EPS rises, it's accretive.\"\n\nTip: Quick rule: compare P/E ratios and cost of financing.",
"D",
"M",
null,
{
"f": [
"Can a dilutive deal still make sense?",
"Yes, if it creates long-term value, like strategic growth or synergies."
]
}
],
[
"Modeling",
"What makes a financial model good?",
"**Why they ask:** practical skill.\n\n**Answer:**\n\"Clear structure — inputs, calculations, outputs — consistent formatting, no hard-codes in formulas, checks that the balance sheet balances, and simple logic someone else can follow. Sensitivity tables show how value changes with key assumptions.\"\n\nTip: Inputs in blue, formulas in black.",
"B",
"E",
null,
{
"f": [
"What is a circular reference in models?",
"Often interest depending on cash, solved with iteration or an average balance."
]
}
],
[
"Debt",
"What's the difference between senior debt, high-yield bonds and mezzanine?",
"**Why they ask:** capital structure.\n\n**Answer:**\n\"Senior debt is secured, cheaper and has covenants; high-yield bonds are unsecured, longer and pricier; mezzanine sits below, often with equity kickers and the highest cost. Seniority determines repayment order in bankruptcy.\"\n\nTip: Explain risk and cost tradeoff.",
"D",
"M",
null,
{
"f": [
"What are covenants?",
"Lender rules like maximum leverage that, if broken, can trigger default."
]
}
],
[
"Markets",
"Tell me about a recent deal you followed.",
"**Why they ask:** market interest.\n\n**Answer:**\n\"Pick a deal, describe buyer, target, value and multiple, why it happened, how it was financed, and what you think of it. Showing your own view matters more than repeating news.\"\n\nTip: Have one deal ready with numbers.",
"B",
"E",
null,
{
"f": [
"What did the market think of it?",
"Mention the share price reaction and why."
]
}
],
[
"Behavioral",
"Tell me about a time you made a mistake under pressure.",
"**Why they ask:** self-awareness.\n\n**Answer:**\n\"In a model for a class project, I linked a wrong cell and overstated revenue. I caught it when checks didn't tie, fixed it, told the team and added extra checks. Now I always build reconciliation checks into models.\"\n\nTip: Show learning and a new habit.",
"B",
"E",
null,
{
"f": [
"How do you double-check your work?",
"Run checks, review outputs for reasonableness, and get a second look on key numbers."
]
}
],
[
"Pitch Books",
"What goes into a pitch book?",
"**Why they ask:** banker work.\n\n**Answer:**\n\"Market overview, company positioning, valuation ranges, potential buyers or targets, financing options and the bank's credentials. Analysts build the comps, charts and pages, and accuracy and formatting matter a lot.\"\n\nTip: Precision on every page.",
"B",
"E",
null,
{
"f": [
"Who reviews your pages?",
"Associates, then VPs and MDs, often with many turns."
]
}
],
[
"Enterprise Value",
"Why do you add debt and subtract cash to get enterprise value?",
"**Why they ask:** conceptual.\n\n**Answer:**\n\"Enterprise value is the value of the operating business to all capital providers. Debt holders have a claim, so you add debt; cash could pay down debt or isn't part of operations, so you subtract it.\"\n\nTip: Think of buying the whole business.",
"B",
"E",
null,
{
"f": [
"Where do preferred stock and minority interest go?",
"Add them, because they're also claims on the business."
]
}
],
[
"Leveraged Finance",
"How do lenders decide how much debt a company can take?",
"**Why they ask:** credit view.\n\n**Answer:**\n\"Mostly by leverage and coverage: total debt to EBITDA, interest coverage, and free cash flow to repay debt. Industry stability and asset quality matter too.\"\n\nTip: Debt/EBITDA is key.",
"D",
"M",
null,
{
"f": [
"What is a typical leverage multiple?",
"Varies by market and sector, often 4–6x EBITDA for LBOs."
]
}
]
]);
