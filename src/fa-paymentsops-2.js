// Payments Operations — part 2
QB["fa-paymentsops"] = (QB["fa-paymentsops"] || []).concat([
[
"ACH",
"Walk me through the ACH process for outgoing vendor payments.",
"**Why they ask:** payments basics.\n\n**Answer:**\n\"The company creates a NACHA file of payments, sends it to its bank (the ODFI), which sends it through the ACH network to the receiving banks (RDFIs). Payments settle same day or next day depending on the service. Returns come back with reason codes if accounts are invalid.\"\n\nTip: Use ODFI and RDFI terms.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is Same Day ACH?",
"An ACH option settling the same business day, with per-payment limits."
]
}
],
[
"Prenotes",
"What is a prenote and is it still useful?",
"**Why they ask:** account validation.\n\n**Answer:**\n\"A prenote is a zero-dollar ACH entry sent to validate account details before the first live payment. Many companies now use account validation services instead, which are faster. Either helps prevent misdirected payments.\"\n\nTip: Mention account validation services.",
"B",
"M",
null,
{
"f": [
"How long does a prenote take?",
"A few business days, which delays the first payment."
]
}
],
[
"Wires",
"What controls apply to outgoing wire transfers?",
"**Why they ask:** high-risk payments.\n\n**Answer:**\n\"Dual approval, callback verification of new or changed bank details, limits by user, secure bank portals with tokens, templates for repeat beneficiaries, and daily review of wires. Wires are hard to reverse, so prevention matters most.\"\n\nTip: Hard to reverse — prevent errors.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Can you recall a wire?",
"You can request a recall, but recovery isn't guaranteed."
]
}
],
[
"Positive Pay",
"How does positive pay work for checks and ACH?",
"**Why they ask:** fraud control.\n\n**Answer:**\n\"For checks, the company sends issued check details to the bank, which flags non-matching checks for review. ACH positive pay or debit blocks let only approved companies debit the account. Exceptions are reviewed daily.\"\n\nTip: Review exceptions daily.",
"B",
"M",
null,
{
"f": [
"What happens if you don't review exceptions by the cutoff?",
"The bank applies the default decision, pay or return, which may be wrong."
]
}
],
[
"Reconciliation",
"How do you reconcile daily payments with bank activity?",
"**Why they ask:** core ops.\n\n**Answer:**\n\"Match payments sent to bank statement debits by amount, reference and date, using auto-matching where possible. Investigate breaks like returns, partial payments or fees the same day, and track aging.\"\n\nTip: Same-day break investigation.",
"B",
"M",
null,
{
"f": [
"What is a payment break?",
"A difference between expected and actual bank activity."
]
}
],
[
"Returns",
"How do you handle ACH returns?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Identify the return reason code, like R01 insufficient funds or R03 no account, update the payment record, contact the payee or vendor for corrected details, and reissue. Track return rates, since high rates can breach network rules.\"\n\nTip: Know common R codes.",
"B",
"M",
null,
{
"f": [
"What is R10?",
"Customer advises unauthorized debit, a serious return type with tight limits."
]
}
],
[
"Cards",
"What is the difference between authorization, clearing and settlement in card payments?",
"**Why they ask:** card knowledge.\n\n**Answer:**\n\"Authorization approves the transaction and holds funds; clearing sends final transaction details; settlement moves money between banks and the merchant. Fees like interchange are taken in the process.\"\n\nTip: Three steps.",
"D",
"M",
null,
{
"f": [
"Who sets interchange fees?",
"Card networks set the rates, paid by the merchant's bank to the card issuer."
]
}
],
[
"Chargebacks",
"How do you manage chargebacks as a merchant?",
"**Why they ask:** disputes.\n\n**Answer:**\n\"Respond within deadlines with evidence like receipts, delivery proof and customer communication; track reasons; and fix causes like unclear descriptors or fulfillment problems. High chargeback ratios can lead to fines.\"\n\nTip: Evidence and deadlines.",
"B",
"M",
null,
{
"f": [
"What is a chargeback ratio?",
"Chargebacks as a percentage of transactions, monitored by card networks."
]
}
],
[
"Cross-Border",
"What challenges do cross-border payments bring?",
"**Why they ask:** global payments.\n\n**Answer:**\n\"FX conversion, intermediary bank fees, different formats like SWIFT and local schemes, sanctions screening, and longer settlement. Using local payment rails through global banks or providers can reduce cost and time.\"\n\nTip: Local rails reduce cost.",
"D",
"M",
null,
{
"f": [
"What is SWIFT gpi?",
"A SWIFT service that tracks cross-border payments end to end."
]
}
],
[
"Sanctions",
"How does OFAC screening work in payments?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"Payees and payments are screened against sanctions lists before release. Matches are reviewed; true matches are blocked or rejected and reported to OFAC within required timeframes. False positives are documented and cleared.\"\n\nTip: Document false positives.",
"B",
"M",
null,
{
"f": [
"What is a false positive?",
"A screening alert that turns out not to be the sanctioned party."
]
}
],
[
"ISO 20022",
"What is ISO 20022 and why does it matter?",
"**Why they ask:** industry change.\n\n**Answer:**\n\"A global messaging standard with richer, structured data for payments, now used by SWIFT and many real-time systems. It improves screening, reconciliation and automation, but requires systems and file format updates.\"\n\nTip: Richer data, better automation.",
"D",
"M",
null,
{
"f": [
"What is pain.001?",
"The ISO 20022 message for customer credit transfer initiation."
]
}
],
[
"Treasury Link",
"How do payments operations work with treasury?",
"**Why they ask:** cross-team.\n\n**Answer:**\n\"Payments ops tells treasury about large outflows and timing so they can fund accounts; treasury sets cash positions, bank relationships and limits. Daily cash reporting connects both.\"\n\nTip: Share large payment forecasts.",
"B",
"M",
null,
{
"f": [
"What happens if an account isn't funded?",
"Payments may fail or create overdraft fees."
]
}
],
[
"Exceptions",
"How do you prioritize payment exceptions?",
"**Why they ask:** operations.\n\n**Answer:**\n\"By risk and deadline: fraud suspicions and sanctions first, then large-value payments and payroll, then vendor payments near due dates. Same-day cutoffs drive the order.\"\n\nTip: Fraud and payroll first.",
"B",
"M",
null,
{
"f": [
"What is a payment cutoff?",
"The latest time the bank accepts payments for same-day processing."
]
}
],
[
"Automation",
"What payment processes would you automate?",
"**Why they ask:** improvement.\n\n**Answer:**\n\"Payment file creation and transmission from ERP, bank acknowledgments, reconciliation matching, returns handling and vendor remittance emails. Automation reduces errors and frees time for exceptions.\"\n\nTip: Host-to-host connections.",
"B",
"M",
null,
{
"f": [
"What is host-to-host?",
"A direct, secure connection between company systems and the bank."
]
}
],
[
"Scenario",
"You receive an email from a vendor asking to change bank details before a big payment. What do you do?",
"**Why they ask:** fraud scenario.\n\n**Answer:**\n\"Don't act on the email. Call the vendor using a known phone number from the master file, verify the request, follow the approval process for bank changes, and hold the payment until verified. Report suspected fraud to security.\"\n\nTip: Call-back verification.",
"B",
"E",
null,
{
"f": [
"What if the call confirms it's legitimate?",
"Process the change through the approved workflow and watch the first payment."
]
}
],
[
"Metrics",
"Which payment ops metrics do you track?",
"**Why they ask:** performance.\n\n**Answer:**\n\"Payments on time, failed and returned payment rates, exceptions aged, fraud attempts stopped, cost per payment and straight-through processing rate.\"\n\nTip: STP rate.",
"B",
"M",
null,
{
"f": [
"What is STP?",
"Straight-through processing — payments completed without manual touch."
]
}
]
]);
