// fa-billing — generated from src/fa-billing-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Billing / Invoicing Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["fa-billing"] = (QB["fa-billing"] || []).concat([
["Role", "What does a billing manager own, and how is it different from accounts receivable and collections?", "**Why they ask:** the opener, to confirm you understand billing as the invoicing engine of order-to-cash, distinct from collections.\n\n**Answer:**\n\"A billing manager owns getting invoices out accurately and on time — turning what the company sold and delivered into correct, timely invoices that customers can pay without friction. That's the invoicing stage of the order-to-cash cycle. Accounts receivable and collections pick up after the invoice goes out: chasing payment, managing credit, and applying cash. They're closely linked — sloppy billing creates collections problems — but they're different jobs. My focus is accuracy and timeliness of billing, the billing systems and process, revenue leakage, and resolving billing disputes, while AR focuses on whether and when the money comes in. I sometimes own both in a smaller org, but the distinct value of billing is that an invoice that's wrong, late, or confusing is the single most common reason a customer doesn't pay on time — so I think of myself as making invoices correct, clear and prompt enough that collections has an easy job.\"\n\nTip: Billing owns accurate, timely invoicing — the invoicing stage of order-to-cash; AR/collections picks up after, chasing payment and applying cash. A wrong, late, or confusing invoice is the top reason customers pay late, so billing's job is to make collections easy.", "B", "E", null, {"t":1,"f":["How does poor billing create downstream collections problems?","A wrong amount, missing PO number, incorrect contact, or confusing format gives the customer a legitimate reason to withhold or dispute payment; every such error becomes a collections exception, so billing accuracy directly reduces the AR team's workload and shortens how long cash takes to arrive."]}],
["Order-to-Cash", "Walk me through the order-to-cash cycle and where billing sits in it.", "**Why they ask:** billing must be understood in the context of the whole O2C process it depends on and feeds.\n\n**Answer:**\n\"Order-to-cash is the end-to-end flow from a customer order to cash in the bank. Roughly: an order comes in and is captured, with pricing and terms; it's fulfilled or the service is delivered; billing generates the invoice; the customer pays; and finance applies the cash and reconciles. Billing sits in the middle, and it's a hinge — it depends entirely on accurate inputs from the front of the cycle, like the contract, pricing, what was actually delivered and the right customer and PO details, and it feeds everything downstream, including AR, cash application and revenue recognition. That's why billing problems usually trace back upstream: if the order, contract, or fulfillment data is wrong, the invoice will be wrong no matter how good my team is. So part of managing billing well is working with sales, order management and fulfillment to get clean data into billing, not just processing whatever lands on my desk. I think about the whole cycle because billing is only as good as what flows into it and only valuable if what flows out is clean.\"\n\nTip: Order-to-cash runs order capture → fulfillment → billing (invoice) → payment → cash application/reconciliation; billing is the hinge, depending on clean upstream data (contract, pricing, delivery, PO) and feeding AR, cash application and revenue recognition — so fixing billing often means fixing the data upstream.", "D", "M", null, {"f":["Why do many billing errors actually originate upstream of billing?","Because the invoice is only as accurate as its inputs — wrong pricing in the order, an incomplete contract, a fulfillment record that doesn't match what shipped, or a missing PO — so the billing team may process correctly but still produce a wrong invoice; fixing recurring errors means cleaning up the upstream order and contract data."]}],
["Accuracy", "How do you ensure billing accuracy and prevent revenue leakage?", "**Why they ask:** accuracy and capturing all billable revenue are the core value of the function.\n\n**Answer:**\n\"Accuracy works in two directions, and both cost money if wrong: over-billing erodes trust and creates disputes and credits, while under-billing is revenue leakage — real money the company earned but never invoiced. I prevent both with controls and good data. I make sure what we bill ties to the contract and to what was actually delivered — rates, quantities, terms and any escalators matching the signed agreement, and usage or milestones matching reality. I build validation and review into the process, reconcile billed amounts against what should have been billed, and watch for the classic leakage points: un-invoiced usage, contract renewals or price increases that never got applied, services delivered but never billed, and one-time charges that slip through. For example, a contract with an annual price escalator that nobody updates in the billing system quietly under-bills every month until someone catches it — that's pure leakage. So I treat completeness as seriously as correctness, because the invoices you forget to send never show up as an error, just as missing revenue.\"\n\nTip: Accuracy runs both ways — over-billing causes disputes/credits, under-billing is revenue leakage; tie billing to the contract and actual delivery, validate and reconcile billed vs should-have-billed, and chase leakage points (un-invoiced usage, unapplied escalators/renewals, delivered-but-unbilled services) — completeness matters as much as correctness.", "D", "S", null, {"t":1,"f":["What is revenue leakage and why is it easy to miss?","Revenue leakage is earned revenue that never gets invoiced — un-billed usage, an unapplied price increase, a delivered service that slipped through; it's easy to miss because, unlike an over-bill, no customer complains about an invoice they never received, so it only surfaces if you proactively reconcile what should have been billed against what was."]}],
["Billing Models", "What different billing models have you handled, and how do they differ operationally?", "**Why they ask:** modern businesses use several billing models, each with distinct mechanics.\n\n**Answer:**\n\"The common models each run differently. One-time or transactional billing is the simplest — a sale, an invoice. Recurring or subscription billing charges on a cycle, monthly or annually, so the operational challenges are managing the renewal, proration when a customer changes mid-cycle, and handling upgrades, downgrades and cancellations cleanly. Usage- or consumption-based billing charges on metered usage, so the challenge is capturing accurate usage data and rating it correctly — garbage usage data means wrong invoices. Milestone or project billing invoices as defined stages complete, common in services and construction, so it depends on confirming the milestone actually happened. And time-and-materials bills actual hours and costs, needing accurate time and expense capture. Each model has a different accuracy risk: subscriptions live and die on proration and renewals, usage on metering accuracy, milestones on verification. So I adapt the controls to the model rather than running one generic billing process, because the thing most likely to go wrong is specific to how the revenue is structured.\"\n\nTip: Models include one-time, recurring/subscription (proration, renewals, up/downgrades), usage/metered (accurate usage capture and rating), milestone/project (verify completion) and time-and-materials (accurate time/expense) — each has a distinct accuracy risk, so adapt controls to the model rather than one generic process.", "D", "M", null, {"f":["What's the main accuracy risk in subscription billing?","Proration and lifecycle changes — getting mid-cycle upgrades, downgrades, cancellations and renewals calculated and timed correctly; a missed renewal or a mis-prorated change silently produces wrong invoices and either leakage or over-billing, so subscription billing hinges on handling those lifecycle events precisely."]}],
["Revenue Recognition", "How does billing relate to revenue recognition, and why aren't they the same thing?", "**Why they ask:** conflating billing with revenue is a common mistake; they want to see you understand the distinction and your handoff to accounting.\n\n**Answer:**\n\"Billing and revenue recognition are related but genuinely different, and confusing them causes real errors. Billing is when you invoice the customer; revenue recognition is when accounting records the revenue as earned, which under ASC 606 happens as the performance obligation is satisfied — roughly, as you deliver the good or service. They often don't line up in time. The clearest example is an annual subscription billed up front: you invoice the full year on day one, but you can't recognize all that revenue immediately — it's recognized over the year as the service is delivered, and the un-earned portion sits as deferred revenue, a liability. Conversely, you might deliver and earn revenue before you've billed it, creating unbilled or accrued revenue. My role isn't to make the revenue-recognition calls — that's accounting's judgment under the standard — but billing feeds it critical data: what was billed, when, and against what contract terms. So I make sure billing data is accurate and well-structured enough that accounting can recognize revenue correctly, and I understand the distinction so I don't assume 'we billed it' means 'we earned it.'\"\n\nTip: Billing = when you invoice; revenue recognition (ASC 606) = when revenue is earned as the obligation is satisfied — often different timing (annual subscription billed up front sits in deferred revenue and is recognized over the year); billing feeds accurate data but the rev-rec judgment is accounting's.", "D", "S", null, {"t":1,"f":["What is deferred revenue and how does it arise from billing?","Deferred revenue is a liability for amounts billed and collected but not yet earned — for example, a year of subscription invoiced up front; it's drawn down into recognized revenue over time as the service is delivered, which is exactly why billing (invoiced) and revenue (earned) can differ significantly in timing."]}],
["Disputes", "How do you handle billing disputes and short-pays?", "**Why they ask:** disputes are a daily reality and how you handle them affects both cash and customer relationships.\n\n**Answer:**\n\"I treat a dispute as a signal to investigate, not a fight to win, because a customer short-paying or disputing usually has a reason — and if the invoice is actually wrong, arguing just delays cash and damages the relationship. My process: acknowledge it quickly, get the specifics of what they're disputing, and research it against the contract and the delivery record. If we're wrong — wrong price, wrong quantity, a charge for something not delivered — I correct it with a credit or corrected invoice promptly, because a fast, fair fix preserves the relationship and the rest of the payment. If we're right, I provide clear documentation showing why the charge is valid and work with them to resolve it, looping in sales or AR as needed. Either way I track disputes by root cause, because patterns are gold: if the same dispute keeps coming up, the fix isn't handling each one, it's correcting the upstream billing or contract problem causing them. The goal is fast, fair resolution and fewer disputes over time, not winning arguments.\"\n\nTip: Treat disputes as signals — acknowledge fast, research against contract and delivery; if wrong, correct promptly with a credit/corrected invoice; if right, document clearly and resolve; and track disputes by root cause so recurring patterns get fixed upstream rather than re-handled one by one.", "D", "M", null, {"f":["Why track disputes by root cause rather than just resolving each one?","Because recurring disputes point to a systemic problem — a pricing error, a contract-to-billing mismatch, a confusing invoice format — and fixing that upstream cause eliminates whole categories of future disputes, whereas resolving them one at a time just treats symptoms forever."]}],
["AR Aging", "What is DSO, and how does billing influence it?", "**Why they ask:** DSO is the headline cash-cycle metric and billing has a direct, often underappreciated, effect on it.\n\n**Answer:**\n\"DSO — days sales outstanding — measures the average number of days it takes to collect after a sale; roughly, accounts receivable divided by credit sales, times the number of days in the period. If annual credit sales are 3.65 million and average AR is 500,000, DSO is about 50 days — meaning on average it takes 50 days to get paid. People think of DSO as a collections metric, but billing drives a big chunk of it, and often earlier than collections can. Two levers: first, how fast you bill — every day between delivery and invoice is a day added to the cash cycle before the clock even starts for the customer, so billing promptly after delivery directly cuts DSO. Second, how clean the invoice is — a wrong or confusing invoice gets parked by the customer's AP department and ages, inflating DSO through disputes rather than slow payment. So I reduce DSO on the billing side by invoicing promptly and accurately, which is often faster and cheaper than squeezing it out of collections. The aging buckets — current, 30, 60, 90-plus days — then tell me whether invoices are moving or getting stuck.\"\n\nTip: DSO (≈ AR ÷ credit sales × days; e.g., 500k AR on 3.65M sales ≈ 50 days) measures collection speed — billing drives it by how fast you invoice (every day's delay adds to the cash cycle) and how clean the invoice is (errors get parked and age); prompt, accurate billing cuts DSO upstream of collections.", "D", "S", null, {"t":1,"f":["Why is reducing DSO through faster, cleaner billing often easier than through collections?","Because billing acts before the customer's clock even starts — invoicing promptly removes delay you fully control, and a clean invoice avoids the disputes that cause aging; collections can only chase what's already slow, so fixing billing prevents the problem rather than remedying it."]}],
["Systems", "What's your experience with billing systems, and what do you consider in a billing-system migration?", "**Why they ask:** billing runs on systems and migrations are high-risk, high-frequency projects for billing managers.\n\n**Answer:**\n\"Billing lives in systems — ERP billing modules, dedicated subscription or usage-billing platforms, and the handoffs from order management, CPQ and fulfillment that feed them. Using them well means configuring pricing, rules and automation so invoices generate accurately with minimal manual touch, and integrating cleanly with the systems upstream and with the GL downstream. On a migration, which is one of the riskiest things a billing team does, I focus on a few things. Data: cleaning and accurately mapping customers, contracts, pricing and open balances, because garbage migrated in produces wrong invoices out — and I reconcile the data before and after. Parallel validation: running old and new in parallel or thoroughly testing that the new system produces the same correct invoices on real cases before cutover. A cutover plan that doesn't drop or double-bill anything in flight. And heavy testing of edge cases — proration, mid-cycle changes, odd contract terms — because those are where new systems break. Billing errors at scale erode customer trust fast, so I'd rather move carefully and validate than hit a go-live date with a system that mis-bills thousands of customers.\"\n\nTip: Billing systems (ERP modules, subscription/usage platforms) must be configured for accurate automation and integrated with order/CPQ upstream and GL downstream; in a migration, prioritize clean data mapping and reconciliation, parallel/thorough validation on real cases, a safe cutover (no dropped or double-billed items), and edge-case testing (proration, mid-cycle changes).", "D", "S", null, {"f":["Why is clean data mapping the biggest risk in a billing-system migration?","Because the new system bills off the migrated data — if customers, contracts, pricing or open balances come over wrong or mismapped, the system faithfully produces wrong invoices at scale; so reconciling and validating the data before and after cutover is what prevents a mass mis-billing event."]}],
["Controls", "What internal controls belong in a billing function?", "**Why they ask:** billing touches revenue and credits, so controls prevent both error and fraud.\n\n**Answer:**\n\"Billing controls protect against both honest error and fraud, since the function can issue invoices and, more sensitively, credits and adjustments. Key ones: segregation of duties, so the same person can't both set up pricing or issue a credit and conceal it — credits and write-offs especially need independent approval, because an unauthorized credit is a way to steal or hide a problem. Approval thresholds on adjustments, so larger credits get more scrutiny. Reconciliation of billed amounts to orders and to the GL, so billing ties out and nothing is unbilled or double-billed. Review of billing before release for high-value or unusual invoices. An audit trail on who changed pricing, issued credits or adjusted invoices. And completeness controls to catch unbilled items. These also support SOX where applicable, since billing feeds revenue. I build them so they prevent problems without grinding billing to a halt — the point is accurate, trustworthy billing with no single person able to quietly create or erase an invoice or credit.\"\n\nTip: Key billing controls: segregation of duties and independent approval of credits/adjustments (unauthorized credits are a fraud/concealment risk), approval thresholds, reconciliation of billed-to-orders-to-GL, review of high-value invoices, an audit trail on pricing/credit changes, and completeness checks — supporting SOX where applicable without grinding billing to a halt.", "D", "M", null, {"f":["Why do credits and adjustments deserve especially tight approval?","Because issuing a credit reduces what a customer owes and can be used to conceal theft, cover an error, or improperly favor a customer; requiring independent approval and thresholds ensures someone other than the issuer validates it, so credits can't be used to quietly erase revenue or hide problems."]}],
["Scenario", "You discover a billing error has been under-charging a group of customers for months. What do you do?", "**Why they ask:** tests judgment, integrity, and handling a sensitive issue that affects revenue and customer trust.\n\n**Answer:**\n\"First I contain and quantify before acting — I stop the error from continuing by fixing the root cause in the system or process, and I determine the full scope: which customers, how far back, how much, and exactly why it happened. I don't quietly paper over it, because this is both a revenue and an integrity matter. Then I escalate with the facts to my manager and to finance and accounting, because recovering past under-billing has revenue-recognition, and possibly contract and customer-relationship, implications that aren't mine to decide alone — whether and how to bill back prior periods is a judgment that involves the contract terms, materiality and the customer relationship. For the go-forward, correcting the rate is clear and immediate. For the back-billing, I present options and let finance and leadership decide, and if we do recover it, we communicate with customers honestly and clearly rather than surprising them with a huge catch-up invoice. Finally I fix the control gap that let a months-long error go undetected — usually a missing reconciliation or validation — so it can't recur. The principles are: stop the bleeding, quantify honestly, escalate rather than hide, and close the control gap.\"\n\nTip: Contain and fix the root cause, quantify the full scope (who, how far back, how much, why), escalate with facts to finance/leadership rather than hiding it (back-billing has rev-rec, contract and relationship implications not yours alone), correct go-forward immediately, communicate honestly on any recovery, and close the control gap that hid it.", "D", "X", null, {"t":1,"f":["Why isn't the decision to bill customers for the past under-charges yours to make alone?","Because it involves contract terms (whether you can back-bill), revenue-recognition and materiality judgments, and the customer relationship and legal risk — those span finance, accounting, legal and leadership, so your job is to surface the facts and options and fix the process, not to unilaterally issue catch-up invoices."]}],
["Metrics", "What metrics tell you the billing operation is healthy?", "**Why they ask:** they want to confirm you manage billing by the right accuracy, timeliness and efficiency measures.\n\n**Answer:**\n\"I group them into accuracy, timeliness, efficiency and leakage. Accuracy: billing error rate and the volume and dollar value of credits and rebills — lots of credits means lots of wrong invoices. Timeliness: billing cycle time, meaning days from delivery or billable event to invoice issued, and on-time billing against the schedule, because speed here feeds DSO. Efficiency: the percentage of invoices generated straight-through without manual intervention, and the manual-touch or exception rate, since heavy manual work signals bad data or system gaps. Disputes: dispute rate and resolution time, and the root-cause mix. And leakage: unbilled revenue and recovered leakage, to make sure we're billing everything we earned. I'd also keep an eye on DSO and aging as the downstream read on whether billing quality is helping or hurting collections. The story I want these to tell is fast, clean, complete billing with few credits and disputes and high automation — and I watch trends, because a creeping error or dispute rate is an early warning of an upstream problem.\"\n\nTip: Track accuracy (error rate, credits/rebills volume and value), timeliness (billing cycle time, on-time billing — feeds DSO), efficiency (straight-through vs manual-touch/exception rate), disputes (rate, resolution time, root causes), and leakage (unbilled/recovered) — plus DSO/aging as the downstream read; watch trends as early warnings.", "D", "M", null, {"f":["Why is a high volume of credits and rebills a red flag even if customers aren't complaining?","Because every credit or rebill means an invoice went out wrong in the first place — it signals underlying accuracy problems, consumes team time, delays cash, and erodes customer trust; a rising credit rate points to an upstream data, pricing or process issue to fix, not just more corrections."]}],
["Closing", "Why billing management, and what makes someone strong at it?", "**Why they ask:** motivation and fit for a precise, cross-functional, process-driven role.\n\n**Answer:**\n\"I like that billing is where the business's promises turn into money, and that doing it well is quietly high-impact — accurate, prompt billing speeds up cash, reduces disputes, and makes the whole order-to-cash machine run, while sloppy billing costs real revenue and goodwill. I enjoy the mix of detail, systems and cross-functional problem-solving, because fixing billing usually means working with sales, order management, accounting and IT, not just processing invoices. The people who are strong at it combine genuine accuracy and process discipline with enough systems fluency to make billing automated and reliable, and enough business and accounting understanding to grasp contracts, revenue recognition and the whole O2C cycle. You need the integrity to handle errors and credits honestly, the people skills to resolve disputes and partner across functions, and the instinct to fix root causes upstream rather than re-process the same errors. It's precise, consequential work that connects to the whole company, and that's what draws me to it.\"\n\nTip: Billing turns the business's promises into cash, and doing it well speeds cash, cuts disputes and makes O2C run; strong billing managers pair accuracy and process discipline with systems fluency and business/accounting understanding, plus integrity on errors/credits, dispute-resolution people skills, and an instinct to fix root causes upstream.", "B", "M", null, {"f":["What's the hardest part of running billing well?","Getting clean, timely data from everyone upstream — billing's accuracy depends on sales, order management and fulfillment feeding it correct contract, pricing and delivery data, which you don't directly control; the hard, ongoing work is influencing those partners and building controls so bad data gets caught before it becomes a wrong invoice."]}]
]);

// Billing / Invoicing Manager — part 2
QB["fa-billing"] = (QB["fa-billing"] || []).concat([
[
"Billing Models",
"How do you set up usage-based billing?",
"**Why they ask:** modern billing.\n\n**Answer:**\n\"Capture usage from source systems, rate it against the pricing plan with tiers or overages, validate totals, then invoice on a schedule. Controls check usage completeness, and customers get usage detail to reduce disputes.\"\n\nTip: Completeness of usage is the key control.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What causes usage billing disputes?",
"Missing usage detail or unclear pricing tiers."
]
}
],
[
"Billing Calendar",
"How do you manage the billing calendar and cut-offs?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Set cut-off dates aligned to the close, communicate them to sales and operations, run billing in planned cycles, and review exceptions before release. Late changes go to the next cycle unless approved.\"\n\nTip: Align with month-end close.",
"B",
"M",
null,
{
"f": [
"What happens with late orders?",
"Bill in the next cycle or as an approved off-cycle invoice."
]
}
],
[
"Pre-Billing Review",
"What checks do you do before sending invoices?",
"**Why they ask:** accuracy.\n\n**Answer:**\n\"Compare invoice totals to expected billing, check high-value invoices, verify pricing and taxes, review new customers and contract changes, and check for duplicates. Exception reports highlight unusual amounts.\"\n\nTip: Review the outliers, not everything.",
"B",
"M",
null,
{
"f": [
"Which invoices get manual review?",
"High-value, first invoices for new customers and those with contract changes."
]
}
],
[
"Contracts",
"How do you keep billing in sync with contracts?",
"**Why they ask:** revenue leakage prevention.\n\n**Answer:**\n\"Contract terms, like pricing, escalators and billing schedules, must be set up accurately in the billing system and reviewed when contracts change. A contract-to-billing reconciliation catches missed escalators or expired discounts.\"\n\nTip: Escalators are often missed.",
"D",
"M",
null,
{
"f": [
"What is a price escalator?",
"A contract clause increasing price at set times, like 3% each year."
]
}
],
[
"Credit Memos",
"How do you control credit memos?",
"**Why they ask:** controls.\n\n**Answer:**\n\"Require reasons and approvals by amount, track credits by reason and requester, and review trends monthly. Frequent credits point to upstream problems like wrong pricing or shipping errors.\"\n\nTip: Analyze credits by reason.",
"B",
"M",
null,
{
"f": [
"Who should approve large credit memos?",
"Finance leadership above set thresholds."
]
}
],
[
"Taxes",
"How do you handle sales tax in billing?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"Use a tax engine with correct product tax codes and customer addresses, manage exemption certificates, and reconcile tax billed to tax returns. Wrong tax codes create liabilities or customer complaints.\"\n\nTip: Exemption certificates matter.",
"B",
"M",
null,
{
"f": [
"What happens if you don't collect tax you should have?",
"The company may owe the tax plus penalties."
]
}
],
[
"E-Invoicing",
"What is e-invoicing and why does it matter?",
"**Why they ask:** global trends.\n\n**Answer:**\n\"Electronic invoicing in structured formats sent through networks or government portals. Many countries mandate it for B2B, and large customers often require portals or EDI. It speeds payment and reduces errors.\"\n\nTip: Mention country mandates.",
"D",
"M",
null,
{
"f": [
"How do customer portals affect billing?",
"Invoices must be uploaded to each portal with required data, adding work."
]
}
],
[
"Automation",
"How would you automate a manual billing process?",
"**Why they ask:** improvement.\n\n**Answer:**\n\"Map the process, standardize data like contracts and price lists, move invoice generation into the billing system with scheduled runs, add validation rules and exception reports, and send invoices electronically. Measure cycle time and error rate.\"\n\nTip: Standardize data first.",
"B",
"M",
null,
{
"f": [
"What do you measure after automation?",
"Billing cycle time, error rate and DSO."
]
}
],
[
"Systems",
"Which billing systems have you used?",
"**Why they ask:** tools.\n\n**Answer:**\n\"ERP billing like Oracle Receivables and Project Billing, subscription billing platforms, and CPQ integration. The key is clean data flowing from contracts or orders to invoices and to revenue.\"\n\nTip: Name tools and integrations.",
"B",
"E",
null,
{
"f": [
"What is CPQ?",
"Configure, price, quote — sales software that generates quotes and contracts."
]
}
],
[
"Team",
"How do you manage a billing team through month-end?",
"**Why they ask:** leadership.\n\n**Answer:**\n\"Clear calendar and owner for each task, daily huddles during close, cross-training, and a queue for exceptions. I track errors and celebrate improvements.\"\n\nTip: Cross-training avoids bottlenecks.",
"B",
"M",
null,
{
"f": [
"How do you handle a team member making repeated errors?",
"Coach privately, adjust training and add checks until accuracy improves."
]
}
],
[
"Scenario",
"A big customer disputes three months of invoices. What do you do?",
"**Why they ask:** dispute management.\n\n**Answer:**\n\"Gather the contract, orders, usage and invoices, meet the customer to understand the issue, correct what's wrong quickly with credit and rebill, and explain what's right with evidence. Then fix the root cause.\"\n\nTip: Fix fast, explain clearly.",
"B",
"M",
null,
{
"f": [
"How do you prevent the dispute from hurting cash flow?",
"Agree to pay undisputed amounts while resolving the disputed part."
]
}
],
[
"Revenue Link",
"How do you work with revenue accounting?",
"**Why they ask:** cross-team.\n\n**Answer:**\n\"Share contract changes, billing schedules and credits, reconcile billings to revenue and deferred revenue monthly, and flag unusual terms like acceptance clauses that affect revenue timing.\"\n\nTip: Monthly billing-to-revenue reconciliation.",
"B",
"M",
null,
{
"f": [
"Why can billing exceed revenue?",
"Billing in advance creates deferred revenue until earned."
]
}
],
[
"Metrics",
"Which billing KPIs do you report?",
"**Why they ask:** performance.\n\n**Answer:**\n\"Invoice accuracy rate, billing cycle time, number and value of credit memos, unbilled revenue, disputes, and DSO. These show quality and cash impact.\"\n\nTip: Accuracy is the headline KPI.",
"B",
"M",
null,
{
"f": [
"What is unbilled revenue?",
"Revenue earned but not yet invoiced."
]
}
],
[
"AI",
"How could AI improve billing?",
"**Why they ask:** future.\n\n**Answer:**\n\"Detecting anomalies before invoices go out, reading contracts to set up billing terms, answering customer billing questions, and predicting disputes. Controls and review remain essential.\"\n\nTip: Pre-billing anomaly checks.",
"D",
"M",
null,
{
"f": [
"What is the risk?",
"Wrong AI-extracted terms creating billing errors, so human review is needed."
]
}
],
[
"Collections Link",
"How does billing quality affect collections?",
"**Why they ask:** impact.\n\n**Answer:**\n\"Accurate, clear invoices sent on time to the right contact get paid faster. Errors cause disputes and delays. Billing and collections should share dispute data to fix causes.\"\n\nTip: Clear invoices get paid faster.",
"B",
"E",
null,
{
"f": [
"What makes an invoice clear?",
"Correct PO number, contact, line detail and payment instructions."
]
}
],
[
"Global",
"What changes when billing customers in many countries?",
"**Why they ask:** complexity.\n\n**Answer:**\n\"Currencies, tax rules like VAT, invoice language and legal content, e-invoicing mandates, and local payment methods. Centralized billing needs local compliance knowledge.\"\n\nTip: VAT and e-invoicing.",
"D",
"M",
null,
{
"f": [
"What is a VAT invoice requirement?",
"Specific data like VAT numbers, rates and amounts must appear on the invoice."
]
}
]
]);
