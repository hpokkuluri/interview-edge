// Escrow Officer / Title Officer — part 2 (escrow, closing, trust accounting, compliance, behavioral)
QB["hs-escrow"] = (QB["hs-escrow"] || []).concat([
[
"Neutral Party",
"What does it mean that escrow is a neutral third party?",
"**Why they ask:** the heart of the role.\n\n**Answer:**\n\"I hold the funds and documents and act only on the written, mutual instructions of the parties — I don't take sides between buyer, seller, lender or agents, and I don't give legal advice. My loyalty is to the instructions and to disbursing correctly. Staying neutral is what lets all parties trust me with their money and documents.\"\n\nTip: Act on mutual written instructions; take no side.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Can you give one party legal advice?",
"No — that breaks neutrality; I refer them to their own attorney."
]
}
],
[
"Escrow Instructions",
"What are escrow instructions and why do they govern everything you do?",
"**Why they ask:** authority to act.\n\n**Answer:**\n\"They're the written directions, agreed by the parties, telling me exactly what conditions must be met and how to disburse and deliver documents. I act only within them — I can't improvise or accept a verbal change from one side. If the parties want something different, they amend the instructions in writing. They're my authority and my protection.\"\n\nTip: Written instructions define and limit everything escrow does.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What if one party wants a change by phone?",
"It must be a written amendment signed by the parties."
]
}
],
[
"Earnest Money",
"How do you handle the earnest money deposit?",
"**Why they ask:** funds handling.\n\n**Answer:**\n\"I deposit it into the escrow trust account per instructions and hold it — it's the buyer's good-faith money and it's not mine to release on one party's say-so. At closing it's credited to the buyer. If the deal falls apart and the parties dispute who gets it, I don't just hand it over; I follow instructions or the dispute process.\"\n\nTip: Hold earnest money in trust; release only per instructions.",
"D",
"M",
null,
{
"f": [
"What if both sides claim the earnest money?",
"I hold it until they resolve it or a process like interpleader decides."
]
}
],
[
"Trust Account",
"What are the rules around the escrow trust account?",
"**Why they ask:** the cardinal integrity rule.\n\n**Answer:**\n\"Client funds are held separate from company money — never commingled — and each file's funds are only ever used for that file. The account is reconciled regularly to the penny. Misusing or borrowing from trust funds, even temporarily, is a serious crime and license-ending. Trust accounting discipline is the absolute core of being trusted with other people's money.\"\n\nTip: Never commingle; reconcile to the penny; a file's funds are only its own.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why is 'borrowing' from trust, even briefly, so serious?",
"It's theft of client funds — criminal and license-ending."
]
}
],
[
"Reconciliation",
"How do you reconcile the trust account and what are you guarding against?",
"**Why they ask:** controls.\n\n**Answer:**\n\"I do a three-way reconciliation — bank balance, book balance, and the sum of individual file ledgers all agreeing. Any difference gets found and fixed immediately. It guards against error, a file going negative by paying out more than it holds, and fraud. A trust account that doesn't reconcile is an emergency, not a loose end.\"\n\nTip: Three-way reconciliation; a mismatch is an emergency.",
"D",
"S",
null,
{
"f": [
"What does it mean if a file ledger goes negative?",
"You paid out more than that file held — using other files' money."
]
}
],
[
"TRID",
"What is TRID and the Closing Disclosure three-day rule?",
"**Why they ask:** key compliance.\n\n**Answer:**\n\"TRID, the TILA-RESPA Integrated Disclosure rule, governs mortgage disclosures. The borrower must receive the Closing Disclosure at least three business days before closing so they can review final terms and costs, and certain changes restart that waiting period. I coordinate with the lender to get an accurate CD out on time, because a late or wrong CD delays closing.\"\n\nTip: Borrower gets the CD at least 3 business days before closing.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What kind of change restarts the 3-day clock?",
"A changed APR beyond tolerance, a loan product change, or adding a prepayment penalty."
]
}
],
[
"Settlement Statement",
"What is the settlement statement and what does it show?",
"**Why they ask:** the money map.\n\n**Answer:**\n\"It's the itemized accounting of the transaction — the price, loan amounts, deposits, prorations, payoffs, fees and commissions — showing exactly what each party pays and receives and the seller's net and buyer's cash to close. I prepare it accurately and make sure it ties to the lender's Closing Disclosure. Every dollar in and out of escrow appears there.\"\n\nTip: It accounts for every dollar and each party's bottom line.",
"D",
"M",
null,
{
"f": [
"What must the settlement statement tie to?",
"The lender's Closing Disclosure figures."
]
}
],
[
"Prorations",
"How do you handle prorations at closing?",
"**Why they ask:** everyday calculation.\n\n**Answer:**\n\"I split ongoing costs between seller and buyer as of the closing date — property taxes, HOA dues, sometimes interest or rent. For example, if annual taxes are 3,650 and the buyer owns for the last 100 days of the tax year, the buyer's share is roughly 1,000 and the seller is credited or debited accordingly. Accuracy here keeps both parties whole to the day.\"\n\nTip: Allocate taxes, HOA and interest to the day of closing.",
"D",
"M",
null,
{
"f": [
"What's commonly prorated?",
"Property taxes, HOA dues, and sometimes prepaid interest or rents."
]
}
],
[
"Good Funds",
"What is the 'good funds' rule and why does it matter?",
"**Why they ask:** disbursement safety.\n\n**Answer:**\n\"Good funds laws require that money be actually collected and available before I disburse from escrow — I don't pay out against funds that haven't truly cleared. It protects the trust account from paying real money out on a deposit that later bounces. So I confirm wires are received and funds are good before recording and disbursing.\"\n\nTip: Only disburse against funds that are actually collected.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why not disburse the moment a check is deposited?",
"It may not clear — paying against it risks a trust shortage."
]
}
],
[
"Wet vs Dry",
"What's the difference between a wet and a dry closing?",
"**Why they ask:** process variation.\n\n**Answer:**\n\"In a wet-funding state, funds must be disbursed at or right after signing, so everything has to be ready. In a dry closing, documents are signed but funds disburse a bit later once conditions and funding are confirmed. Which applies depends on state law. Either way I only disburse once all conditions and good funds are in place.\"\n\nTip: Wet funds at signing; dry funds shortly after, per state law.",
"D",
"S",
null,
{
"f": [
"What still must be true before any disbursement?",
"All closing conditions met and funds confirmed good."
]
}
],
[
"Closing Conditions",
"How do you make sure all conditions are met before you close?",
"**Why they ask:** checklist discipline.\n\n**Answer:**\n\"I work a file checklist: signed documents, lender funding authorization, title cleared or excepted, payoffs confirmed, funds received and good, and all instructions satisfied. I don't record or disburse until every condition is checked off. One missed item — an unmet loan condition or an uncleared lien — can unwind a closing, so the discipline is non-negotiable.\"\n\nTip: Close only when every instruction and condition is satisfied.",
"D",
"M",
null,
{
"f": [
"What's a common last-minute hold-up?",
"The lender's funding conditions not yet all cleared."
]
}
],
[
"Funding and Recording",
"Walk me through funding and recording at closing.",
"**Why they ask:** the mechanics.\n\n**Answer:**\n\"Once documents are signed, the lender wires loan funds, and I confirm all funds are good. Then the deed and mortgage are recorded to establish the buyer's ownership and lender's lien, and I disburse — payoffs, seller proceeds, commissions, fees — per the settlement statement. Recording and disbursing in the right order protects everyone's position.\"\n\nTip: Confirm funds, record, then disburse per the statement.",
"D",
"S",
null,
{
"f": [
"Why confirm funds before recording?",
"So you don't vest title and lien on money that isn't actually there."
]
}
],
[
"Payoffs",
"How do you handle the seller's existing mortgage payoff?",
"**Why they ask:** common closing task.\n\n**Answer:**\n\"I order a written payoff statement from the seller's lender good through the expected closing date, including per-diem interest, include it in the settlement figures, pay it from closing proceeds, and then track that the lender releases the lien of record. I use a current payoff, not an old statement, because interest accrues daily and a short payoff leaves a balance.\"\n\nTip: Use a current dated payoff with per-diem; confirm the release records.",
"D",
"M",
null,
{
"f": [
"Why does the payoff include a per-diem?",
"Interest accrues daily, so the exact figure depends on the payoff date."
]
}
],
[
"Power of Attorney",
"A buyer wants to close using a power of attorney. What do you check?",
"**Why they ask:** authority verification.\n\n**Answer:**\n\"I confirm the POA is valid, specific enough to authorize this transaction, not revoked, and acceptable to the lender and title underwriter — many require a specific POA and sometimes confirmation the principal is still living and competent at closing. I don't just accept a document labeled 'power of attorney'; I verify it actually authorizes what's being signed.\"\n\nTip: Verify the POA is valid, specific, unrevoked and lender-approved.",
"D",
"S",
null,
{
"f": [
"Why confirm the principal is still living at closing?",
"A POA generally dies with the principal, voiding the authority."
]
}
],
[
"Remote Notarization",
"How do you handle signing and notarization, including remote online notarization?",
"**Why they ask:** modern closings.\n\n**Answer:**\n\"Signatures that need acknowledgment are notarized — identity verified, signer willing and aware. Remote online notarization, where allowed, does this over audiovisual tech with identity proofing and a recorded session. I make sure the method is legally valid in the jurisdiction and acceptable to the lender and underwriter, because a bad notarization can void recording.\"\n\nTip: Verify identity and that the notarization method is legally accepted.",
"D",
"S",
null,
{
"f": [
"What does the notary actually confirm?",
"The signer's identity and that they're signing willingly and knowingly."
]
}
],
[
"Disputes",
"The deal collapses and buyer and seller both demand the earnest money. How do you respond?",
"**Why they ask:** neutrality under pressure.\n\n**Answer:**\n\"I stay neutral and don't release funds to either side on demand. I follow the escrow instructions and the contract's terms, encourage the parties to resolve it in writing, and if they can't, I can hold the funds or use an interpleader to let a court decide. Picking a side and releasing funds would expose me to liability and breach my neutrality.\"\n\nTip: Hold the funds; let the parties or a court resolve it, not you.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What is interpleader?",
"Depositing the disputed funds with a court to decide who gets them."
]
}
],
[
"Confidentiality",
"How do you handle the sensitive financial information in a file?",
"**Why they ask:** data protection.\n\n**Answer:**\n\"Files are full of Social Security numbers, bank details and financials, so I protect them — secure systems, limited access, careful handling, and never sharing one party's private financials with another beyond what the transaction requires. Escrow is trusted with highly sensitive data, and safeguarding it is both a legal duty and core to the trust in the role.\"\n\nTip: Guard the file's sensitive financial data; share only what's required.",
"B",
"M",
null,
{
"f": [
"Would you share the seller's payoff details with the buyer?",
"Only as the settlement requires, not their private account information."
]
}
],
[
"Coordination",
"How do you keep a transaction with many parties on track to close?",
"**Why they ask:** project management.\n\n**Answer:**\n\"I quarterback the timeline: coordinating buyer, seller, both agents, the lender, and any payoff lenders, tracking contingency and funding deadlines, and chasing the missing item before it becomes a delay. I communicate proactively so nobody's waiting on a surprise. Most late closings trace to one piece someone didn't flag early — my job is to flag it first.\"\n\nTip: Track every party's deadlines and chase the missing item early.",
"B",
"M",
null,
{
"f": [
"What most often delays a closing?",
"A late lender condition or a title item surfaced too close to the date."
]
}
],
[
"Error Handling",
"You discover after closing that a disbursement was short. What do you do?",
"**Why they ask:** integrity and accountability.\n\n**Answer:**\n\"I address it immediately — identify the shortage, make the affected party whole, never let the trust account cover it from other files, and escalate per company procedure. I document exactly what happened. Errors happen; hiding one or papering it with another file's funds turns a mistake into misconduct. Fix it honestly and fast.\"\n\nTip: Fix the shortage honestly and fast; never cover it with other files' funds.",
"D",
"S",
null,
{
"f": [
"Why not quietly cover a shortage from the trust balance?",
"That's commingling and misuse of other clients' funds — misconduct."
]
}
],
[
"1031 Awareness",
"A seller mentions a 1031 exchange. What's your role?",
"**Why they ask:** awareness of adjacent process.\n\n**Answer:**\n\"A 1031 lets an investor defer capital gains by exchanging into a like-kind property through a qualified intermediary who must hold the proceeds — the seller can't touch the funds. My role is to coordinate so the proceeds go to the intermediary per their instructions and the deed and documents reflect the exchange. I'm not the intermediary and I don't give tax advice, but I close it correctly.\"\n\nTip: Direct proceeds to the qualified intermediary; don't let the seller receive them.",
"D",
"S",
null,
{
"f": [
"Why can't the seller receive the proceeds directly?",
"Touching the funds disqualifies the tax-deferred exchange."
]
}
],
[
"Rush Requests",
"An agent pressures you to disburse early to save a deal. How do you respond?",
"**Why they ask:** holding the line.\n\n**Answer:**\n\"I'm empathetic but firm: I can't disburse until funds are good and all conditions are met, because those rules protect everyone including them. I explain what's outstanding and work hard to clear it fast, but I don't cut the good-funds or recording steps under pressure. Breaking the process to please someone is exactly how escrow officers get into real trouble.\"\n\nTip: Move fast within the rules; never skip good funds or conditions.",
"D",
"M",
null,
{
"f": [
"What's the risk of disbursing to beat a deadline?",
"Paying on funds that don't clear, creating a trust shortage and liability."
]
}
],
[
"Fraud Alertness",
"Beyond wire fraud, what other fraud do you watch for?",
"**Why they ask:** gatekeeper role.\n\n**Answer:**\n\"Seller impersonation on vacant or free-and-clear land, where a fraudster poses as the owner to sell a property they don't own; forged signatures and notarizations; and identity fraud. I verify identity carefully, watch for red flags like a rushed out-of-area seller insisting on all proceeds by wire, and slow down when something feels off. Escrow and title are the last line against these.\"\n\nTip: Watch for seller impersonation and forged docs; slow down on red flags.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What's a red flag for seller-impersonation fraud?",
"A remote 'owner' of vacant, free-and-clear land rushing an all-cash sale."
]
}
],
[
"Why This Career",
"Why do you want to work in escrow and title?",
"**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I like being the trusted, detail-driven person who makes a huge, stressful transaction close cleanly and safely for everyone. It rewards precision, integrity and calm coordination, and a home purchase is one of the biggest moments in people's lives. Getting it exactly right — the funds, the title, the documents — is genuinely satisfying work.\"\n\nTip: Precision, integrity and helping big transactions close cleanly.",
"B",
"E",
null,
{
"f": [
"What trait matters most in this role?",
"Meticulous accuracy paired with unbending integrity."
]
}
]
]);
