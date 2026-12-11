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
