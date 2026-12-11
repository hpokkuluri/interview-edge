// fa-paymentsops — generated from src/fa-paymentsops-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Payments Operations Specialist. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["fa-paymentsops"] = (QB["fa-paymentsops"] || []).concat([
["Role", "What does a payments operations specialist do?", "**Why they ask:** the opener, to confirm you understand this is the back-office engine that moves and reconciles money across payment rails.\n\n**Answer:**\n\"I run the operational side of moving money — making sure payments send, receive, settle and reconcile correctly across the different rails a business uses: ACH, wires, cards, and increasingly instant payments. Day to day that's processing and releasing payment batches, monitoring settlement, reconciling what actually hit the bank against our records, researching and resolving exceptions and failed payments, handling returns and chargebacks, and applying fraud and compliance controls before money goes out. It's a control-heavy role because a payment error or a fraudulent wire can mean real, sometimes irreversible, loss. So I think of myself as the person who keeps the payment flows accurate, timely and safe, sitting between the business, the banks and the payment networks. It's less about accounting judgment and more about operational precision, controls, and knowing how each payment rail actually works.\"\n\nTip: Payments ops moves and reconciles money across rails (ACH, wire, card, instant) — processing batches, monitoring settlement, reconciling to the bank, resolving exceptions/returns/chargebacks, and applying fraud and compliance controls; it's a precision- and control-heavy role, not accounting judgment.", "B", "E", null, {"t":1,"f":["Why is payments operations considered a high-control function?","Because mistakes move real money and some payments — like wires — are effectively irreversible once sent; a processing error or a fraudulent release can cause immediate, hard-to-recover loss, so controls like dual approval and verification are built into every step."]}],
["Rails", "Walk me through the main payment rails and how they differ.", "**Why they ask:** fluency in the rails and their trade-offs is foundational to the role.\n\n**Answer:**\n\"The core US rails each behave differently. ACH — the Automated Clearing House — is a batch system governed by NACHA rules, used for payroll, vendor payments and bill pay; it's cheap, settles typically next business day with same-day options, and payments can be returned under defined rules, so it's not instant and not final on the spot. Wires — Fedwire domestically — are real-time, high-value, and critically irrevocable once sent, which makes them fast but dangerous if sent wrong or to a fraudster. Cards run through networks like Visa and Mastercard with authorization, clearing and settlement, interchange fees, and a chargeback dispute system. And newer instant rails — RTP from The Clearing House and the Fed's FedNow — settle in seconds, 24/7, and are also irrevocable. The key dimensions I keep in mind are speed, cost, finality (can it be reversed?), and the rulebook that governs disputes and returns, because those determine both how I process a payment and the fraud risk it carries.\"\n\nTip: ACH (batch, NACHA-governed, cheap, next-day/same-day, returnable), wire (real-time, high-value, irrevocable), cards (networks, interchange, chargeback disputes), instant rails RTP/FedNow (seconds, 24/7, irrevocable) — judge each by speed, cost, finality and its rulebook.", "D", "M", null, {"f":["Why does 'finality' — whether a payment can be reversed — matter so much operationally?","Because it defines your fraud and error exposure: an irrevocable rail like a wire or instant payment gives almost no recovery window if sent wrong or to a fraudster, so those demand stronger pre-send verification, whereas ACH has defined return rights that allow some recovery."]}],
["ACH", "What is NACHA, and what are some common ACH return reasons you deal with?", "**Why they ask:** ACH is the workhorse rail and the NACHA rulebook plus return handling is daily work.\n\n**Answer:**\n\"NACHA is the body that writes and enforces the rules governing the ACH network — who can originate, authorization requirements, return rights and timeframes, and the formats. Operationally I spend a lot of time on returns: when an ACH debit or credit can't be completed, it comes back with a return code. Common ones are R01, insufficient funds; R02, account closed; R03, no account or unable to locate; and R10, which signals the customer says the debit was unauthorized. The code drives what I do next — an R01 might be re-presented within the rules, while an R10 is a potential unauthorized-transaction issue I have to investigate rather than just retry. Timeframes matter: consumer unauthorized debits can be returned within 60 days, which affects how long I carry exposure on a transaction. Knowing the rules keeps us compliant and tells me exactly how to handle each exception instead of guessing, and getting authorization and formatting right up front prevents a lot of returns in the first place.\"\n\nTip: NACHA writes and enforces ACH rules (authorization, returns, timeframes, formats); common return codes include R01 (insufficient funds), R02 (account closed), R03 (no/invalid account), R10 (customer says unauthorized) — the code drives your action, and consumer unauthorized debits can return within 60 days.", "D", "S", null, {"t":1,"f":["How do you handle an R10 'unauthorized' return differently from an R01 'insufficient funds'?","An R01 is a funding problem you may re-present within the rules; an R10 means the customer disputes authorization, so you don't just retry — you investigate whether you had valid authorization, because re-debiting an unauthorized transaction compounds the problem and the NACHA/compliance exposure."]}],
["Wires", "Why are wire transfers considered high-risk, and what controls protect them?", "**Why they ask:** wire fraud is a leading cause of large operational losses and the controls are essential knowledge.\n\n**Answer:**\n\"Wires are high-risk precisely because they're fast and irrevocable — once a Fedwire goes out, the money is gone and recovery depends on luck and speed, not a right to reverse it. That makes them the favorite target of business email compromise and social-engineering fraud, where someone impersonates a vendor or executive and sends fake payment instructions. The controls are built around verifying before sending. Dual control — one person initiates, a second independently approves — so no single person can push a wire out alone. Callback verification on new or changed banking details using a known, independently sourced phone number, never the contact info on the request itself, because that's exactly what fraudsters spoof. Validating beneficiary details, watching for the classic red flags like urgency and secrecy, and OFAC sanctions screening before release. For example, a 'vendor' emailing new wire instructions with an urgent same-day request is a textbook fraud pattern, and the callback to a trusted number is what catches it. The whole philosophy is that with an irrevocable rail, prevention is the only real control.\"\n\nTip: Wires are fast and irrevocable, making them a top fraud target (business email compromise); protect them with dual control (separate initiator/approver), independent callback verification of new/changed bank details to a known number, red-flag awareness (urgency/secrecy), and OFAC screening — prevention is the only real control.", "D", "S", null, {"t":1,"f":["Why must the callback use an independently sourced phone number, not the one on the request?","Because fraudsters put their own number on the fraudulent request, so calling it just reaches the fraudster confirming their own fake instructions; verifying against a number you already have on file or sourced independently is what actually confirms the request is legitimate."]}],
["Cards", "How does card settlement work, and what are interchange and chargebacks?", "**Why they ask:** card economics and the dispute system are core to any card-accepting operation.\n\n**Answer:**\n\"A card payment runs in stages: authorization, where the issuer approves and holds the amount; clearing, where the transaction details are exchanged; and settlement, where the money actually moves and the merchant is funded, usually net of fees. Interchange is the fee that flows to the cardholder's issuing bank on each transaction, set by the networks and making up the bulk of what a merchant pays to accept cards — it varies by card type, with rewards and commercial cards costing more. Chargebacks are the dispute mechanism: a cardholder disputes a charge through their issuer, the funds are pulled back from the merchant, and the merchant can fight it by submitting evidence — called representment — with escalation to arbitration under the network rules and reason codes. Operationally I reconcile card settlement against our sales and our processor statements, make sure we're funded correctly net of fees, and manage the chargeback process — responding with compelling evidence and, more importantly, watching chargeback trends because a rising rate signals a fraud or service problem and can trigger network penalties.\"\n\nTip: Card flow is authorization → clearing → settlement (merchant funded net of fees); interchange is the fee to the cardholder's issuing bank (biggest cost, varies by card); chargebacks let cardholders dispute via their issuer, with representment and arbitration under network rules — reconcile settlement and manage chargeback trends.", "D", "S", null, {"f":["What is representment in the chargeback process?","It's the merchant's rebuttal to a chargeback — submitting evidence (receipts, delivery proof, authorization, terms accepted) to the issuer to show the charge was valid and get the funds restored; if the dispute continues it can escalate to arbitration decided under the network's rules."]}],
["Reconciliation", "How do you reconcile payments, and how do you handle a break?", "**Why they ask:** reconciliation is the daily control that catches errors, fraud and misposting, and they want to see rigor.\n\n**Answer:**\n\"Reconciliation is matching what actually happened at the bank and the networks against what our records say should have happened — bank statement and processor settlement reports versus our internal ledger and payment files. I do it on a regular cadence, ideally daily for active accounts, because the sooner a discrepancy surfaces the easier it is to resolve and the sooner you catch fraud or an error. When there's a break — the two sides don't agree — I don't just plug it; I investigate the cause. Is it timing, where a payment is in transit and will clear the next day? A fee or adjustment we didn't record? A return or chargeback? A duplicate or a misposted amount? Or something that shouldn't be there at all, which could be fraud or a bank error? For example, a credit in our books with no matching bank deposit might be a payment that failed and returned, or a settlement timing difference — and the resolution is completely different. I document the cause and the fix, and I escalate anything that looks like fraud or an unexplained loss immediately. Unexplained breaks are never 'close enough.'\"\n\nTip: Reconcile bank/processor records against internal ledger on a regular (ideally daily) cadence; on a break, find the cause — timing, fees, returns/chargebacks, duplicates, misposting, or fraud/bank error — resolve and document it, and escalate anything that looks like fraud or unexplained loss; never just plug a break.", "D", "S", null, {"t":1,"f":["Why is a daily reconciliation cadence better than monthly for payments?","Because discrepancies and fraud are far easier to investigate while the transactions are fresh and before more activity piles on top; daily recon shrinks the window of undetected error or loss and often catches fraudulent or failed payments in time to act, whereas a monthly catch may be too late to recover."]}],
["Fraud", "What fraud risks are specific to payments, and how do you control them?", "**Why they ask:** fraud prevention is central to the role and spans multiple rails and schemes.\n\n**Answer:**\n\"The risks vary by rail. On wires and instant payments, business email compromise and social engineering — fake vendor or executive payment instructions — are the big ones, controlled by dual approval, independent callback verification, and change-of-banking-detail procedures. On ACH, unauthorized debits and account-takeover, controlled by authorization discipline, ACH debit blocks and filters on accounts, and monitoring. On checks, forgery and alteration, controlled by positive pay, where the bank matches presented checks against a list of issued ones and flags mismatches. On cards, stolen-card and friendly fraud, controlled by authorization rules, fraud screening and chargeback monitoring. Across all of them, segregation of duties so no one person controls a payment end to end, sanctions and OFAC screening, and simply a culture where staff are trained to recognize urgency-and-secrecy pressure as a red flag rather than a reason to rush. The honest reality is fraudsters adapt, so controls can't be static — I pay attention to emerging schemes and tighten procedures when I see a new pattern, because the irreversible rails give you no second chance.\"\n\nTip: Match controls to the rail — wire/instant: dual approval, callback verification; ACH: authorization discipline, debit blocks/filters; check: positive pay; card: fraud screening, chargeback monitoring — plus segregation of duties, OFAC screening, and training staff to treat urgency/secrecy as a red flag.", "D", "S", null, {"f":["What is positive pay and what fraud does it stop?","Positive pay is a bank service where you send the bank a list of checks you've issued (number, amount, sometimes payee), and the bank only pays checks that match — flagging altered amounts, forged, or unissued check numbers; it's a primary control against check forgery and alteration."]}],
["Compliance", "What compliance obligations touch payments operations?", "**Why they ask:** payments sit squarely inside sanctions, AML and data-security regimes.\n\n**Answer:**\n\"Several regimes run through the payment flow. Sanctions screening under OFAC — I can't send or process a payment to a sanctioned party or country, so screening beneficiaries and originators before release is a hard requirement, and a hit stops the payment pending review rather than being overridden for convenience. Anti-money-laundering obligations under the BSA framework mean watching for and reporting suspicious patterns, since payment operations can be a conduit for laundering. For cards, PCI DSS governs how cardholder data is handled, stored and transmitted — I follow it to protect card data and reduce breach exposure. Depending on the organization and rails there are also NACHA rules for ACH, network rules for cards, and consumer-protection rules like Reg E for electronic consumer transactions. I'm not the compliance department, but payments is where a lot of this gets operationalized, so I know the obligations, build the screening and controls into the process, and escalate hits and suspicious activity to compliance rather than making those calls alone.\"\n\nTip: Payments touch OFAC sanctions screening (a hit stops the payment), BSA/AML suspicious-activity monitoring, PCI DSS for card data, plus NACHA/network rules and consumer rules like Reg E — operationalize the controls, screen before release, and escalate hits and suspicious activity to compliance.", "D", "S", null, {"f":["What happens when a payment hits an OFAC sanctions match?","You stop the payment and escalate it for review rather than releasing it — a potential match must be investigated to confirm or clear it, and confirmed matches may require blocking/rejecting the payment and reporting; it's never overridden just to meet a deadline."]}],
["Instant Payments", "How do real-time rails like RTP and FedNow change payments operations?", "**Why they ask:** instant payments are a major industry shift and test whether you're current.\n\n**Answer:**\n\"Instant rails — RTP from The Clearing House and the Fed's FedNow — settle in seconds, run 24/7/365, and are irrevocable, which changes the operational model in a few ways. There's no overnight batch window to catch and fix something before it settles, so controls and fraud screening have to happen in real time, up front, because there's no pulling it back after. The 24/7 nature means operations and support can't assume a nightly cutoff; money can move any time including weekends and holidays, so monitoring and liquidity management have to account for that. On the upside, settlement is immediate and final, which is great for the business and reduces some settlement risk, but it shifts the whole burden onto pre-send verification and fraud prevention, since the recovery mechanisms that exist for ACH don't apply. So I think of instant payments as raising the stakes on everything we already do — faster and better fraud controls, real-time monitoring, and good customer verification — rather than as just a faster version of ACH.\"\n\nTip: RTP and FedNow settle in seconds, run 24/7, and are irrevocable — so fraud screening and controls must be real-time and up front (no batch window to fix errors, no recovery after), monitoring and liquidity can't assume a nightly cutoff, and the burden shifts entirely to pre-send verification.", "D", "M", null, {"f":["Why is fraud prevention even more critical on instant rails than on ACH?","Because instant payments are irrevocable and settle immediately, there's no return mechanism or overnight window to catch and reverse a fraudulent or mistaken payment — once it's sent, it's gone, so prevention before sending is effectively the only control you have."]}],
["Scenario", "A large vendor payment didn't arrive and the vendor is escalating. How do you track it down?", "**Why they ask:** payment investigation is daily work and tests methodical tracing across the flow.\n\n**Answer:**\n\"I trace the payment through its lifecycle methodically rather than assuming where it went wrong. First I confirm the basics in our records: was it actually initiated, for the right amount, to the right account and routing details, on which rail, and what's its status in our system — pending, sent, returned, or failed? If it's ACH, I check whether it settled or came back with a return code; a wrong account number can bounce as an R03 or land in the wrong account. If it's a wire, I check the confirmation and, if it shows sent, work with our bank to trace it and get the beneficiary bank's status, since the money may be sitting unapplied on the receiving side. I verify the vendor's banking details against what we have — a recent change is a classic cause, and if the details were changed fraudulently that's a different and urgent problem. I keep the vendor informed with facts, not guesses, and I escalate to the bank's investigations and, if fraud is possible, to our fraud and compliance teams immediately, because on an irrevocable rail speed of recovery efforts matters. Then I document the root cause and fix whatever let it happen — a bad detail, a process gap — so it doesn't recur.\"\n\nTip: Trace through the lifecycle — confirm it was initiated correctly (amount, account, rail) and its status (sent/returned/failed), check ACH returns or wire confirmation, verify banking details (a recent change is a red flag for fraud), work with the bank's trace, keep the vendor factually informed, escalate fast on possible fraud, and fix the root cause.", "D", "X", null, {"t":1,"f":["Why is a recently changed vendor banking detail an urgent red flag in this scenario?","Because fraudulently changing a vendor's bank details to redirect payments is a common scheme — if the change wasn't properly verified, the payment may have gone to a fraudster; on irreversible rails you must act immediately to attempt recovery and investigate, rather than treating it as a routine misdirected payment."]}],
["Metrics", "What metrics or indicators tell you payment operations are healthy?", "**Why they ask:** they want to confirm you manage the function by meaningful operational measures.\n\n**Answer:**\n\"I watch accuracy, timeliness, exceptions and risk. On accuracy and timeliness: straight-through processing rate — how many payments go through without manual intervention — payments processed on time against cutoffs, and reconciliation completed on schedule with breaks resolved within target. On exceptions: return rates by type, especially unauthorized returns, which signal an authorization problem; chargeback rate and win rate on card disputes; and the volume and aging of open exceptions and unreconciled items, because aged breaks hide problems. On risk and control: fraud losses and attempts caught, OFAC/sanctions hits handled properly, and control-adherence like dual-approval compliance. A rising return or chargeback rate, growing unreconciled aging, or recurring exceptions are the early-warning signs I act on — they usually point to a process, data, or fraud issue upstream. The goal is high straight-through processing and clean, timely reconciliation with low, well-understood exceptions, because that combination means money is moving correctly and the controls are working.\"\n\nTip: Track straight-through processing rate, on-time processing and reconciliation, return and chargeback rates (and dispute win rate), open-exception volume and aging, and fraud losses/attempts caught plus control adherence — rising returns/chargebacks or aging breaks are early warnings of upstream process, data or fraud problems.", "D", "M", null, {"f":["Why is a rising ACH unauthorized-return rate an important warning sign?","Because it suggests you're debiting accounts without proper authorization or with stale/incorrect mandates — an upstream authorization or data problem that creates compliance exposure under NACHA rules and erodes customer trust, so it points to a process fix rather than just more retries."]}],
["Closing", "Why payments operations, and what makes someone strong at it?", "**Why they ask:** motivation and fit for a precise, control-oriented, continuously evolving function.\n\n**Answer:**\n\"I like that payments is concrete and consequential — money either moves correctly and safely or it doesn't, and the work rewards precision, good controls and clear thinking under time pressure. I enjoy understanding how the rails actually work and using that to prevent problems rather than just cleaning them up. The people who are strong at it combine real attention to detail with genuine knowledge of the rails and their rules, a control mindset that never cuts corners on verification even when someone's in a hurry, and calm, methodical investigation skills for when something goes wrong. You also need integrity and good judgment, because you're a line of defense against fraud and compliance failures, and the discipline to keep learning as rails and schemes evolve — instant payments and new fraud patterns mean the job keeps changing. It's detail-oriented, high-trust work where getting it right protects real money, and that's exactly the kind of responsibility I want.\"\n\nTip: Payments ops is concrete and consequential; strong specialists pair attention to detail and real rail/rules knowledge with an uncompromising control mindset, calm methodical investigation, integrity as a fraud/compliance line of defense, and a willingness to keep learning as rails and schemes evolve.", "B", "M", null, {"f":["What's the hardest part of the job?","Holding the line on controls under pressure — when someone urgently needs a wire released or a step skipped, the discipline to still verify is exactly what prevents the big, irreversible loss; resisting that pressure calmly, every time, is harder than it sounds."]}]
]);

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
