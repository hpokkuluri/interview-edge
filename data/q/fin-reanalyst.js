// fin-reanalyst — generated from src/fin-reanalyst-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Real Estate / Investment Analyst. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["fin-reanalyst"] = (QB["fin-reanalyst"] || []).concat([
["Role", "What does a real estate investment analyst do?", "**Why they ask:** the opening question to frame the role.\n\n**Answer:**\n\"I evaluate potential property investments — underwriting the cash flows, building financial models, analyzing the market, and sizing the debt and equity — so the investment team can decide whether and at what price to buy. I also support due diligence, help monitor assets we own against the business plan, and prepare investment committee memos. My job is to turn a property and a market into an honest view of risk and return.\"\n\nTip: Underwrite, model, analyze the market, and support the investment decision.", "B", "E", null, {"t":1,"f":["What's the single most important output you produce?","A defensible underwriting model and investment memo that frames the expected return and the key risks honestly."]}],
["Cap rate", "What is a cap rate and how is it used?", "**Why they ask:** the capitalization rate is the most fundamental real estate metric.\n\n**Answer:**\n\"Cap rate equals net operating income divided by property value. If a building produces $1M of NOI and sells for $20M, that's a 5% cap rate. It's essentially the unlevered yield in year one, and it's how the market prices assets — lower cap rates mean higher prices and usually lower perceived risk or higher growth. I use it to value a property (NOI divided by market cap rate) and to compare deals, but I'm careful that the NOI in the numerator is stabilized and realistic.\"\n\nTip: Cap rate = NOI / value; it's the unlevered year-one yield and a pricing tool.", "D", "M", null, {"t":1,"f":["Does a lower cap rate mean a better deal?","Not necessarily — it means a higher price; it may reflect lower risk or more growth, or just an expensive market."]}],
["NOI", "How do you calculate NOI, and what's excluded?", "**Why they ask:** NOI is the basis of valuation and errors here cascade.\n\n**Answer:**\n\"NOI is effective gross income minus operating expenses. Effective gross income is potential rent plus other income, less vacancy and credit loss. Operating expenses include property taxes, insurance, utilities, management, repairs and maintenance. Critically, NOI excludes debt service, capital expenditures, tenant improvements, leasing commissions, depreciation and income taxes — those sit below the NOI line. Keeping that clean matters because cap rates and valuations are built on NOI.\"\n\nTip: NOI excludes debt service, capex, TIs/LCs, depreciation and taxes.", "D", "M", null, {"t":1,"f":["Why exclude capital expenditures from NOI?","Capex is lumpy and financing-related; excluding it keeps NOI a clean measure of operating performance for valuation comparison."]}],
["Returns", "Walk me through IRR, equity multiple and cash-on-cash — how do they differ?", "**Why they ask:** candidates must know the core return metrics and their blind spots.\n\n**Answer:**\n\"Cash-on-cash is annual pre-tax cash flow divided by equity invested — a simple yearly yield. Equity multiple is total cash returned divided by cash invested, so a 2.0x means you doubled your money, but it ignores timing. IRR is the annualized, time-weighted return that accounts for when cash comes back, so it rewards early distributions. I look at all three together: a deal can have a high IRR but a low multiple if it's short, or a great multiple over a long hold with a mediocre IRR.\"\n\nTip: IRR = timing-sensitive annualized return; multiple = total return ignoring time; cash-on-cash = annual yield.", "D", "S", null, {"t":1,"f":["Why can a deal have a high IRR but low equity multiple?","A quick flip can post a high annualized IRR while only returning a small total multiple because the hold is short."]}],
["Financing", "Explain LTV, DSCR and how leverage affects returns.", "**Why they ask:** debt sizing is central to real estate returns.\n\n**Answer:**\n\"LTV is loan amount over property value — a lender might cap it at 65%. DSCR is NOI divided by annual debt service; a lender may require at least 1.25x so there's cushion. Leverage amplifies returns: if the property yields more than the cost of debt, levered equity returns rise, but it also amplifies losses and adds refinancing and covenant risk. So I size debt to what DSCR and LTV constraints allow, and I stress-test what happens if rates or NOI move against us.\"\n\nTip: LTV and DSCR size the loan; leverage magnifies both gains and losses.", "D", "S", null, {"f":["What's positive leverage?","When the property's unlevered yield exceeds the cost of debt, so adding debt increases the levered equity return."]}],
["Modeling", "How do you build a real estate pro forma / DCF?", "**Why they ask:** modeling is the daily craft of the job.\n\n**Answer:**\n\"I project cash flows over the hold period: start with the rent roll and lease terms, grow rents and expenses with assumptions, model vacancy, roll leases with downtime and re-leasing costs, and subtract capex and TIs/LCs to get to levered cash flow after debt service. I calculate a reversion value by applying an exit cap rate to forward NOI, net of selling costs. Then I discount or solve for IRR and equity multiple. The model is only as good as the assumptions, so I document and stress-test them.\"\n\nTip: Build cash flows from the rent roll, add a reversion at an exit cap, then solve returns.", "D", "S", null, {"f":["How do you estimate the exit value?","Apply an exit cap rate — usually slightly higher than going-in to be conservative — to forward 12-month NOI, less selling costs."]}],
["Market", "How do you analyze a market or submarket?", "**Why they ask:** real estate is intensely local.\n\n**Answer:**\n\"I look at supply and demand drivers: job and population growth, new construction pipeline, absorption, vacancy trends and current rents versus submarket comps. I study the specific location — access, demographics, competing properties, and the path of development. For an industrial deal I'd weight logistics access and e-commerce demand; for multifamily, employment and household formation. The point is to judge whether the rent and occupancy assumptions in my model are realistic for that specific submarket.\"\n\nTip: Tie supply, demand and comps back to whether your rent assumptions hold.", "D", "M", null, {"f":["What's the risk of a large construction pipeline?","New supply can push up vacancy and suppress rent growth, so my optimistic rent assumptions may not hold."]}],
["Due diligence", "What do you focus on during due diligence?", "**Why they ask:** diligence protects against buying a problem.\n\n**Answer:**\n\"I verify the numbers and the physical and legal condition. Financially, I review the actual rent roll, leases, trailing-twelve financials, and tax and expense history to confirm the seller's figures. Physically, I rely on property condition and environmental reports to flag deferred maintenance or contamination. Legally, title, zoning, survey and any litigation. The goal is to confirm my underwriting assumptions with evidence and surface anything that changes value or price before we're committed.\"\n\nTip: Confirm the rent roll and financials, and the physical, environmental and legal condition.", "D", "M", null, {"f":["What's a 'trailing twelve' and why use it?","The last twelve months of actual income and expenses — a current, real picture that validates the seller's stabilized pro forma."]}],
["Value-add", "What is a value-add strategy and how do you underwrite it?", "**Why they ask:** value-add is a common institutional strategy with specific risks.\n\n**Answer:**\n\"Value-add means buying a property with upside — below-market rents, high vacancy, deferred maintenance or weak management — and investing capital to improve NOI, then selling or refinancing at a higher value. I underwrite the renovation budget and timeline, the rent premium we expect to achieve with evidence from comps, the downtime and lease-up pace, and the exit. The returns are higher but so is the execution risk, so I stress the rent premium and construction cost, which are the two things that most often disappoint.\"\n\nTip: It's buying upside and executing a plan; stress the rent premium and the capex budget.", "D", "S", null, {"t":1,"f":["What's the biggest execution risk in value-add?","Overestimating achievable rent premiums or underestimating renovation cost and lease-up time."]}],
["Sensitivity", "How do you handle uncertainty in your assumptions?", "**Why they ask:** good analysts present ranges, not false precision.\n\n**Answer:**\n\"I run sensitivity and scenario analysis on the assumptions that move returns most — usually the exit cap rate, rent growth, and leverage cost. I'll show a return matrix across exit cap and rent growth so the committee sees how fragile or robust the deal is. I present a base, downside and upside case rather than a single IRR. If the deal only works in the optimistic case, that's a red flag I surface clearly rather than bury.\"\n\nTip: Sensitize exit cap, rent growth and rates; show base, downside and upside cases.", "D", "S", null, {"t":1,"f":["Which single assumption usually matters most to IRR?","The exit cap rate, because the reversion value is a large share of total return, especially on shorter holds."]}],
["Property types", "How does underwriting differ across property types?", "**Why they ask:** tests breadth beyond one asset class.\n\n**Answer:**\n\"Lease structure drives it. Multifamily has short leases that reprice annually, so it tracks the local economy quickly and is management-intensive. Office and retail often have long leases with specific terms — percentage rent in retail, big TIs and rollover risk in office. Industrial has benefited from logistics demand with relatively simple operations. Net-lease assets push expenses to tenants, so credit of the tenant matters more than operations. I adjust the assumptions and the risks I emphasize to the asset class.\"\n\nTip: Lease length and who pays expenses shape the risk profile of each property type.", "D", "M", null, {"f":["What is a triple-net (NNN) lease?","A lease where the tenant pays taxes, insurance and maintenance, so the landlord's income is more passive and tenant credit is key."]}],
["Scenario", "Your model shows a 15% IRR but the sponsor wants to assume higher rent growth to get to 20%. How do you respond?", "**Why they ask:** tests analytical integrity under pressure.\n\n**Answer:**\n\"I'd push back respectfully and keep the analysis honest. I'd ask what evidence supports higher rent growth — comps, absorption, the supply pipeline — and if there isn't any, I'd keep the base case grounded and show the higher-growth figure clearly labeled as an upside scenario, not the base. Manufacturing a return to clear a hurdle just moves the risk onto investors and onto me when it misses. My credibility depends on the committee trusting that my base case is realistic.\"\n\nTip: Keep the base case evidence-based; show aggressive assumptions as a labeled upside, never the base.", "D", "S", null, {"f":["Why not just present the number leadership wants?","Because overstated assumptions mislead the investment decision and damage your credibility when the deal underperforms."]}],
["Risk", "What are the biggest risks in a real estate investment?", "**Why they ask:** risk awareness separates strong analysts.\n\n**Answer:**\n\"Market risk — rents and occupancy falling with the economy or oversupply. Interest-rate and refinancing risk, which has hit hard when loans matured into higher rates. Leverage risk if DSCR gets tight. Tenant and credit risk, especially in office and single-tenant deals. Execution risk on value-add business plans. And liquidity — real estate can't be sold quickly in a downturn. I underwrite these explicitly rather than assuming the good times continue.\"\n\nTip: Market, rate/refinancing, leverage, tenant, execution and liquidity risk.", "D", "M", null, {"f":["Why has refinancing risk been so prominent recently?","Loans underwritten at low rates maturing into higher-rate environments can face higher payments and lower proceeds, squeezing equity."]}],
["Closing", "Why real estate investing, and what makes a good analyst?", "**Why they ask:** motivation and self-awareness.\n\n**Answer:**\n\"I like that real estate combines finance, markets and tangible assets — you can model a building but also walk it and understand its story. A good analyst is rigorous with the numbers, skeptical of rosy assumptions, strong on the local market, and clear in communicating risk and return to decision-makers. Precision plus honesty — building models people can trust and surfacing the risks rather than hiding them.\"\n\nTip: Combine rigorous modeling with market insight and honest risk communication.", "B", "E", null, {"f":["What's an analytical weakness you've worked on?","Pick a real one — e.g., tightening model documentation or being more disciplined about stress-testing — with how you improved."]}]
]);

// fin-reanalyst — deepen
QB["fin-reanalyst"] = (QB["fin-reanalyst"] || []).concat([
[
"Valuation",
"How do you value a commercial property?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Income approach with NOI and cap rates or DCF, sales comparison and cost approach, reconciled into a value.\"\n\nTip: NOI over cap rate.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is NOI?",
"Net operating income: revenue minus operating expenses, before debt service."
]
}
],
[
"Underwriting",
"What do you look at when underwriting a deal?",
"**Why they ask:** analysis.\n\n**Answer:**\n\"Rent roll and leases, market rents and vacancy, expenses, capex, financing terms, exit assumptions and returns like IRR and cash-on-cash.\"\n\nTip: Rent roll.",
"D",
"M",
null,
{
"f": [
"What is cash-on-cash return?",
"Annual pre-tax cash flow divided by cash invested."
]
}
],
[
"Debt",
"What debt metrics do lenders use?",
"**Why they ask:** financing.\n\n**Answer:**\n\"Loan-to-value, debt service coverage ratio and debt yield.\"\n\nTip: DSCR.",
"B",
"M",
null,
{
"f": [
"What is a typical minimum DSCR?",
"Often around 1.25x."
]
}
],
[
"Markets",
"How do interest rates affect real estate values?",
"**Why they ask:** macro.\n\n**Answer:**\n\"Higher rates raise borrowing costs and cap rates, usually lowering values unless rents grow.\"\n\nTip: Cap rates follow rates.",
"B",
"M",
null,
{
"f": [
"What is cap rate compression?",
"Falling cap rates that raise property values."
]
}
]
]);
