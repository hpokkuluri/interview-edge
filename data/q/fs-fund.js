// fs-fund — generated from src/fs-fund-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Fund Accountant. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["fs-fund"] = (QB["fs-fund"] || []).concat([
["Role", "What does a fund accountant do, and who relies on your work?", "**Why they ask:** they want to confirm you understand the purpose of the role and its stakeholders.\n\n**Answer:**\n\"A fund accountant maintains the books and records of an investment fund and produces its net asset value and investor reporting. Day to day that's recording the fund's transactions — trades, contributions, distributions, fees, expenses, income — reconciling cash and positions to the custodian and administrator, valuing the portfolio, and calculating the NAV on the required cycle. I prepare investor statements, capital account allocations, and support financial statements and audits. The people relying on me are the investors, who make decisions on the NAV I produce; the fund managers; auditors; and regulators. The core of the job is accuracy and timeliness, because if the NAV is wrong, investors transact at the wrong price, so the controls and reconciliations aren't bureaucracy — they're the whole point.\"\n\nTip: Books and records, NAV, reconciliations, investor reporting; stress that investors transact on your NAV.", "B", "M", null, {"t":1,"f":["What's the difference between the fund administrator and the fund accountant?","They overlap heavily — the administrator is the firm providing fund accounting and investor services; a fund accountant is the person doing the NAV, books, and investor reporting, often within that administrator or the manager."]}],
["NAV", "Walk me through how you calculate a fund's NAV.", "**Why they ask:** NAV calculation is the central deliverable of the job.\n\n**Answer:**\n\"NAV is the fund's net assets — total assets minus total liabilities — and per-share NAV is that divided by the units or shares outstanding. Concretely: I value every position at the appropriate price, add cash and receivables like dividends or interest accrued, then subtract liabilities — payables, accrued management and performance fees, and other expenses. Say a fund holds 100 million in securities, 5 million cash, 1 million of accrued income, and has 2 million of accrued fees and payables; net assets are 104 million. If there are 10 million shares, NAV per share is 10.40. Before I publish it, everything has to reconcile — positions to the custodian, cash to the bank, prices to an independent source — because that NAV is the price investors buy and sell at.\"\n\nTip: Assets minus liabilities, divided by shares; give the worked number and stress reconciliation before publishing.", "D", "S", null, {"t":1,"f":["What's the most common cause of a NAV error?","Pricing — a stale, wrong, or manually overridden security price — followed by missed accruals or an unreconciled cash break; that's why independent price verification and reconciliations are controls, not formalities."]}],
["Capital", "Explain capital calls and distributions in a private fund.", "**Why they ask:** in closed-end/PE-style funds, drawdowns and distributions are core accounting events.\n\n**Answer:**\n\"In a committed-capital fund, investors — the LPs — pledge a total commitment but don't fund it all upfront. When the fund needs money for an investment or expenses, the manager issues a capital call, or drawdown, and each LP contributes its pro-rata share. As investments are realized or produce income, the fund makes distributions back to LPs. My job is to calculate each LP's share accurately based on their commitment, track how much of each commitment has been called versus remains, and maintain each investor's capital account — contributions, distributions, allocated gains, losses, and fees. For example, on a 5 million call across LPs, an investor with 10% of commitments is called 500,000. Getting the allocations exactly right per investor is essential, because every LP is watching their own capital account.\"\n\nTip: Commitments drawn via calls, returned via distributions; you compute pro-rata shares and maintain capital accounts.", "D", "S", null, {"t":1,"f":["What is 'uncalled' or 'dry powder' in this context?","It's the committed capital that hasn't been drawn down yet — the difference between an LP's total commitment and what's been called — which the fund can still call for future investments."]}],
["Valuation", "How do you handle valuing securities, especially illiquid ones?", "**Why they ask:** valuation drives NAV, and hard-to-value assets are where judgment and risk concentrate.\n\n**Answer:**\n\"For liquid, listed securities it's straightforward — I use the official closing or last price from an independent market source and verify it. The challenge is level 2 and level 3 assets under the fair-value hierarchy: level 1 is quoted prices in active markets, level 2 uses observable inputs like comparable instruments or models fed by market data, and level 3 relies on significant unobservable inputs, like a private company valuation. For those, I follow the fund's valuation policy, use the valuation committee or manager's marks with supporting rationale, and make sure there's documentation and independent review rather than just taking a number. The key control is that the person valuing a hard asset shouldn't be unchecked — illiquid marks are exactly where NAV can be manipulated, so segregation of duties and an auditable basis matter most.\"\n\nTip: Independent prices for level 1; policy, documentation, and independent review for level 2/3 fair value.", "D", "S", null, {"t":0,"f":["Why are level 3 assets a governance concern?","Because their value depends on unobservable, judgment-based inputs, so they're the easiest to misstate or inflate — strong valuation policies, committees, and audit scrutiny exist specifically to control that risk."]}],
["Fees", "How do management and performance fees get calculated and accrued?", "**Why they ask:** fee math is a common source of errors and investor disputes.\n\n**Answer:**\n\"Management fees are usually a percentage of assets or committed capital — say 2% annually — accrued periodically so the NAV reflects them as they're earned, not just when paid. For a 100 million fund at 2%, that's about 2 million a year, roughly 167,000 a month accrued. Performance fees, or carried interest, are a share of profits — often around 20% — but typically only above a hurdle and subject to a high-water mark so the manager isn't paid twice for recovering prior losses. I accrue the estimated performance fee each period based on performance to date and true it up. The honest part of this job is that fee and allocation terms are spelled out in the fund documents, and I calculate strictly to the LPA — I don't improvise, because an LP will check it.\"\n\nTip: Management fee on AUM/commitments accrued over time; performance fee above a hurdle with a high-water mark; follow the LPA exactly.", "D", "S", null, {"t":0,"f":["What is a high-water mark?","It's the highest NAV the fund has previously reached on which performance fees were charged — the manager only earns performance fees on gains above it, so investors don't pay twice for the same recovered losses."]}],
["Reconciliation", "Why are reconciliations so central, and how do you handle a break?", "**Why they ask:** reconciliation is the backbone control that keeps the NAV trustworthy.\n\n**Answer:**\n\"Reconciliations are how I prove the fund's records match reality. I reconcile cash to the bank, positions and holdings to the custodian or prime broker, and often the NAV to the administrator in a shadow arrangement. When there's a break — the fund's record doesn't match the counterparty's — I investigate before signing off: is it timing, like a trade settling a day apart; a missed accrual; a fee; an FX difference; or an actual error? I trace it to the source document, correct the right side, and document it. I don't force a reconciliation or plug a difference to make it tie, because a plugged break hides a real problem that could be mispricing the NAV. Clearing breaks promptly is what keeps the whole set of numbers reliable.\"\n\nTip: Reconcile cash, positions, and NAV; investigate breaks to root cause, never plug them.", "D", "M", null, {"t":1,"f":["What does it mean to 'plug' a difference and why is it dangerous?","It means forcing an entry to make two sides balance without finding the real cause — it hides an underlying error that may be distorting the NAV, so investors could be transacting at a wrong price."]}],
["Process", "Describe a typical NAV close cycle and how you manage deadlines.", "**Why they ask:** fund accounting is deadline-driven and errors under time pressure are costly.\n\n**Answer:**\n\"A NAV cycle — daily, monthly, or quarterly depending on the fund — has a sequence: capture and book all transactions, apply prices, record income and expense accruals, run reconciliations, calculate and review the NAV, then release investor reporting. I work to a close calendar so each step has a cutoff, and I front-load what I can — clearing breaks and chasing prices early — so the actual NAV run isn't where surprises appear. I build in a review step, ideally a second set of eyes or a checklist of the usual error points, before anything goes out. When something threatens the deadline, I escalate early rather than quietly rushing, because the pressure to hit a time can't come at the cost of accuracy — a late NAV is bad, but a wrong one investors transacted on is worse.\"\n\nTip: Book, price, accrue, reconcile, review, release on a close calendar; front-load work and never trade accuracy for speed.", "D", "M", null, {"t":0,"f":["What do you do if you can't hit the NAV deadline?","I escalate immediately with the reason and an estimate, rather than publishing something unverified — stakeholders can manage a communicated delay far better than discovering an error after people transacted."]}],
["Investor reporting", "What goes into investor reporting and why does precision matter per investor?", "**Why they ask:** investor-level allocation errors directly affect what people are owed.\n\n**Answer:**\n\"Investors get statements showing their capital account — their contributions, distributions, allocated income or gains and losses, fees, and ending balance or NAV — plus performance figures and, periodically, financial statements. The precision matters because the fund's results get allocated across many investors with different entry dates, commitments, and fee terms, so a single allocation error means one investor is credited too much and another too little. For a new investor who came in at a later NAV, or one with a side-letter fee arrangement, the allocation has to reflect exactly their terms. I reconcile that the sum of all investor accounts equals the fund's total net assets as a check. Investors read these statements closely, so getting each one right maintains trust and avoids restatements.\"\n\nTip: Capital accounts and allocations per investor's terms; the sum of investor accounts must tie to total net assets.", "D", "S", null, {"t":0,"f":["How can different investors in the same fund have different returns?","Different entry points, fee terms or side letters, and timing of their contributions and distributions mean the same fund performance allocates differently across investors' capital accounts."]}],
["Controls", "What internal controls protect the integrity of the NAV?", "**Why they ask:** controls are what stop both honest errors and fraud, which is the fund accountant's core responsibility.\n\n**Answer:**\n\"The big ones are segregation of duties, independent price verification, and reconciliation. Segregation means the person who can move cash or input a trade isn't the same person who values positions and signs off the NAV, so no one can both create and conceal an error. Independent pricing means security prices come from a source outside the portfolio manager, so marks can't just be dictated. Daily or periodic reconciliations to the custodian and bank catch discrepancies early. Many funds also run a 'shadow' NAV — the manager and an independent administrator each calculate it and compare. There's a review and sign-off hierarchy, and an annual audit on top. Famous fund failures often trace back to one person controlling both the assets and their valuation with no independent check, which is exactly what these controls prevent.\"\n\nTip: Segregation of duties, independent pricing, reconciliations, shadow NAV, review hierarchy, and audit.", "D", "S", null, {"t":1,"f":["Why is independent pricing such a critical control?","Because if the portfolio manager can set the prices that determine the NAV and their own performance fee, they can inflate results or hide losses — an independent price source removes that conflict."]}],
["Technical", "How do you account for a fund's income and expenses between NAV dates?", "**Why they ask:** accrual accounting is fundamental to a fair NAV between cash events.\n\n**Answer:**\n\"I use accrual accounting so the NAV reflects economics as they're earned or incurred, not just when cash moves. Interest and dividends are accrued as they build up — if a bond pays semi-annually, I accrue the interest daily so each day's NAV includes the portion earned. Expenses like management fees, audit, and admin fees are accrued ratably over the period they relate to. That way an investor buying or selling mid-period transacts at a NAV that fairly includes earned income and incurred costs, rather than a NAV that lurches when a payment happens to hit. If I only recorded on a cash basis, the NAV would be unfair to whoever transacts right before a big accrual lands. Getting accruals complete and correct is a frequent source of NAV errors, so I check them every cycle.\"\n\nTip: Accrue income and expenses over the period earned/incurred so the NAV is fair to investors transacting between cash dates.", "D", "S", null, {"t":0,"f":["Why would cash-basis NAV be unfair to investors?","Because value would jump when cash is received or paid rather than as it's earned, so an investor redeeming just before an income payment or just before a fee charge would get an advantaged or disadvantaged price."]}],
["Behavioral", "Tell me about a time you caught an error others missed.", "**Why they ask:** attention to detail and the courage to flag problems are the heart of the role.\n\n**Answer:**\n\"I'd describe a reconciliation or NAV review where a number looked slightly off and, rather than assume it was a rounding or timing thing, I traced it to the source. Often it's something like a price that didn't update, a missed accrual, or an allocation applied to the wrong investor. The point I'd make is that I didn't let a small, unexplained difference slide — in fund accounting a 'small' difference can mean the NAV is wrong and investors are transacting on it. I confirmed the root cause, corrected it before the NAV was released, and where useful flagged a process gap so it wouldn't recur. The instinct to chase down anything that doesn't reconcile, instead of explaining it away, is exactly what keeps the fund's numbers trustworthy.\"\n\nTip: Show you investigate unexplained differences to root cause and fix them before publishing, not after.", "B", "M", null, {"t":0,"f":["Why not just let a tiny difference go to save time?","Because a small discrepancy can be the visible tip of a real error affecting the NAV, and once an incorrect NAV is published and transacted on, fixing it means restatements and investor remediation — far more costly than investigating up front."]}],
["Why", "Why fund accounting, and what makes someone good at it?", "**Why they ask:** they want genuine fit for a precise, controls-driven, deadline-heavy role.\n\n**Answer:**\n\"I like that fund accounting is exacting work with real consequences — the NAV I produce is the actual price investors buy and sell at, so accuracy isn't abstract, it's directly protecting people's money. What makes someone good at it is a combination of genuine attention to detail, discipline around controls and reconciliation, comfort with deadlines, and the integrity to never force a number or cut a corner under time pressure. You also have to understand the instruments and the fund terms well enough to know when something looks wrong. I'm drawn to this role because I want to own that reliability, keep building my technical knowledge across fund types and valuation, and be the person whose numbers people trust.\"\n\nTip: Connect precision and investor impact to your strengths; stress controls discipline and integrity under deadline pressure.", "B", "M", null, {"t":0,"f":["What part of the job would you find most challenging?","Holding the accuracy standard firmly during a tight close when everything wants to go fast — resisting the pull to rush the review is where the discipline really gets tested."]}]
]);

// Fund Accountant — part 2
QB["fs-fund"] = (QB["fs-fund"] || []).concat([
[
"Fund Types",
"How does accounting differ for hedge funds and private equity funds?",
"**Why they ask:** fund knowledge.\n\n**Answer:**\n\"Hedge funds trade liquid securities, calculate NAV daily or monthly, and manage subscriptions and redemptions. PE funds hold illiquid investments valued quarterly, work with capital calls and distributions, and calculate carried interest with waterfalls.\"\n\nTip: Liquid versus illiquid.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is an open-ended fund?",
"A fund that allows ongoing subscriptions and redemptions."
]
}
],
[
"Waterfall",
"Explain a distribution waterfall.",
"**Why they ask:** PE fund accounting.\n\n**Answer:**\n\"Distributions go first to return LP capital, then a preferred return like 8%, then a GP catch-up, then a split like 80/20 between LPs and GP. European waterfalls apply to the whole fund; American waterfalls are deal by deal.\"\n\nTip: European versus American.",
"D",
"M",
null,
{
"f": [
"What is clawback?",
"GP repaying carry if later losses mean it was overpaid."
]
}
],
[
"Fair Value",
"How does ASC 820 fair value hierarchy work?",
"**Why they ask:** valuation.\n\n**Answer:**\n\"Level 1 uses quoted prices in active markets; Level 2 uses observable inputs like similar securities; Level 3 uses unobservable inputs like models. Level 3 needs the most judgment and disclosure.\"\n\nTip: Level 3 needs judgment.",
"B",
"M",
null,
{
"f": [
"Give an example of a Level 3 asset.",
"A private company investment valued with a DCF."
]
}
],
[
"Expenses",
"How are fund expenses allocated?",
"**Why they ask:** operations.\n\n**Answer:**\n\"According to the fund documents: some expenses go to the fund, some to the manager. Shared expenses across funds are allocated fairly, often by assets or commitments, and documented. Regulators focus on correct allocation.\"\n\nTip: Follow the LPA.",
"D",
"M",
null,
{
"f": [
"What is the LPA?",
"The limited partnership agreement that defines fund terms."
]
}
],
[
"Systems",
"Which systems do fund accountants use?",
"**Why they ask:** tools.\n\n**Answer:**\n\"Fund accounting platforms like Investran, Geneva or eFront, Excel for reconciliations, and administrator portals. Data flows from custodians, prime brokers and pricing vendors.\"\n\nTip: Name the ones you've used.",
"B",
"E",
null,
{
"f": [
"What is a fund administrator?",
"A third party that handles fund accounting and investor services for the manager."
]
}
],
[
"Audit",
"How do you prepare for a fund audit?",
"**Why they ask:** year-end.\n\n**Answer:**\n\"Prepare financial statements and schedules of investments, support valuations, reconcile cash and positions, document capital activity and fees, and respond to auditor requests quickly.\"\n\nTip: Valuation support is key.",
"B",
"M",
null,
{
"f": [
"What do auditors focus on in funds?",
"Valuations, fees and capital activity."
]
}
],
[
"Regulation",
"What regulatory filings affect funds?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"In the US, Form PF for private fund advisers, Form ADV, and for some funds Form N-PORT. Newer SEC private fund rules also cover reporting and fee transparency.\"\n\nTip: Mention Form PF.",
"D",
"M",
null,
{
"f": [
"Who files Form PF?",
"Registered investment advisers to private funds above certain thresholds."
]
}
],
[
"Scenario",
"The NAV is off from the administrator's by a small amount. What do you do?",
"**Why they ask:** reconciliation.\n\n**Answer:**\n\"Compare positions, prices, cash, accruals and fees line by line to find the break, agree on the right figure with evidence, correct it before release, and record the cause.\"\n\nTip: Break down by component.",
"B",
"M",
null,
{
"f": [
"What causes most NAV breaks?",
"Pricing differences, missing trades or accrual timing."
]
}
]
]);
