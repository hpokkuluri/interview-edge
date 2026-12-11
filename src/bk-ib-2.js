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
