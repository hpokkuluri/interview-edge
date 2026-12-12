// hs-escrow — generated from src/hs-escrow-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Escrow Officer / Title Officer. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t, f:[q,a] }]
QB["hs-escrow"] = (QB["hs-escrow"] || []).concat([
[
"Role Overview",
"What's the difference between an escrow officer and a title officer?",
"**Why they ask:** baseline.\n\n**Answer:**\n\"The title officer examines the public record to determine the state of title and what has to be cleared, and underwrites the title insurance. The escrow officer is the neutral third party who holds funds and documents, follows the written instructions of all parties, and conducts the closing. In many shops one person touches both, but they're distinct functions.\"\n\nTip: Title examines and insures; escrow holds, instructs and closes.",
"B",
"E",
null,
{
"t": 1,
"f": [
"What single word describes the escrow officer's stance?",
"Neutral — serving all parties, not representing any one."
]
}
],
[
"Title Search",
"What is a title search and what are you looking for?",
"**Why they ask:** core title work.\n\n**Answer:**\n\"I examine the public records — deeds, mortgages, liens, judgments, tax records, easements — to trace ownership and find anything affecting title. I'm confirming the seller really owns what they're selling and identifying every encumbrance that has to be dealt with before a buyer gets clean title. Miss something and it becomes a claim later.\"\n\nTip: Confirm ownership and find every encumbrance in the record.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What records do you search?",
"Deeds, mortgages, liens, judgments, taxes and easements."
]
}
],
[
"Chain of Title",
"What is the chain of title and why does a break matter?",
"**Why they ask:** fundamental concept.\n\n**Answer:**\n\"The chain of title is the unbroken sequence of ownership transfers from the past up to the current seller. A break — a missing deed, an unprobated estate, an heir who never signed — means ownership can't be cleanly established, so the buyer's title is at risk. I have to resolve the break, often with corrective documents or a quiet title action, before closing.\"\n\nTip: An unbroken chain proves the seller can actually convey title.",
"D",
"S",
null,
{
"f": [
"What commonly breaks a chain of title?",
"An estate that never went through probate, or a missing heir's signature."
]
}
],
[
"Title Defects",
"What are common title defects or 'clouds'?",
"**Why they ask:** problem recognition.\n\n**Answer:**\n\"Outstanding mortgages, tax liens, mechanics liens, judgments against the owner, unreleased old loans, easements, encroachments, boundary disputes, and errors in prior deeds. Each is a cloud on title that can block a clean transfer. My job is to surface them in the commitment and clear or except them before the buyer takes title.\"\n\nTip: Clouds are anything that impairs clean ownership — clear or except each.",
"D",
"M",
null,
{
"f": [
"What's an 'unreleased' lien?",
"A paid-off loan or lien still showing of record because no release was filed."
]
}
],
[
"Title Commitment",
"Explain the title commitment and its Schedule A and B.",
"**Why they ask:** the core document.\n\n**Answer:**\n\"The commitment is the title company's promise to insure once conditions are met. Schedule A states the facts — who's insured, the amount, current owner, legal description. Schedule B has two parts: requirements, the things that must happen before closing like paying off a loan, and exceptions, the things the policy won't cover. Reading Schedule B is where the real work is.\"\n\nTip: Schedule A = the facts; Schedule B = requirements and exceptions.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What's the difference between a requirement and an exception?",
"A requirement must be satisfied to close; an exception is left uncovered."
]
}
],
[
"Title Insurance",
"How is title insurance different from other insurance?",
"**Why they ask:** product understanding.\n\n**Answer:**\n\"It's paid once at closing and it insures against defects that already exist in the past — a forged deed, a missed lien, an unknown heir — rather than future events. Other insurance covers future risks for ongoing premiums; title insurance covers the hidden past. That's why the thorough search up front is the real risk management.\"\n\nTip: One premium, insures the past, not future events.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Why is the search the main risk control?",
"Finding defects up front prevents the claims the policy would pay."
]
}
],
[
"Owner vs Lender Policy",
"What's the difference between an owner's and a lender's title policy?",
"**Why they ask:** who's protected.\n\n**Answer:**\n\"The lender's policy protects the lender's interest up to the loan balance and is almost always required with a mortgage. The owner's policy protects the buyer's equity for the purchase price. They're separate — a lender's policy does nothing for the buyer's own stake, which is why buyers are strongly advised to get an owner's policy too.\"\n\nTip: Lender's protects the loan; owner's protects the buyer's equity.",
"D",
"M",
null,
{
"f": [
"Does the lender's policy protect the buyer?",
"No — the buyer needs a separate owner's policy for their equity."
]
}
],
[
"Clearing Title",
"How do you clear a lien before closing?",
"**Why they ask:** practical resolution.\n\n**Answer:**\n\"I get a current payoff or demand statement from the lienholder, make sure the payoff is included in the settlement figures, pay it from closing funds, and then confirm the release or reconveyance is recorded. Clearing isn't done when it's paid — it's done when the release is of record, so the lien doesn't haunt the buyer.\"\n\nTip: Pay from closing funds and confirm the release is recorded.",
"D",
"S",
null,
{
"f": [
"Why isn't paying a lien enough?",
"Without a recorded release it still appears to encumber the title."
]
}
],
[
"Lien Priority",
"Why does lien priority matter and how is it generally determined?",
"**Why they ask:** underwriting judgment.\n\n**Answer:**\n\"Priority decides who gets paid first and which liens survive a sale or foreclosure. Generally it's 'first in time, first in right' by recording date, but there are exceptions — property tax liens usually jump ahead, and mechanics liens can relate back to when work began. A new first mortgage needs the prior loan paid and released to hold first position.\"\n\nTip: Generally recording order, but taxes and mechanics liens are exceptions.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why can a mechanics lien outrank a later mortgage?",
"It can relate back to when the work or materials began."
]
}
],
[
"Easements",
"How do easements affect a transaction?",
"**Why they ask:** encumbrance literacy.\n\n**Answer:**\n\"An easement gives someone else a right to use part of the property — a utility line, a shared driveway, a right of way. It usually stays with the land and passes to the buyer, so I disclose it as an exception and make sure the buyer understands it. Most are routine, but one that blocks the buyer's intended use is a real issue to flag.\"\n\nTip: Easements run with the land — disclose them so the buyer knows.",
"B",
"M",
null,
{
"f": [
"Does an easement go away when the property sells?",
"Usually no — it runs with the land to the new owner."
]
}
],
[
"Legal Description",
"Why rely on the legal description rather than the street address?",
"**Why they ask:** precision.\n\n**Answer:**\n\"The street address can be ambiguous or change; the legal description — lot and block, or metes and bounds — precisely defines the exact parcel being conveyed and insured. I make sure the legal description is correct and consistent across the deed, the policy and the loan docs, because an error there can convey the wrong land or create a defect.\"\n\nTip: The legal description, not the address, defines the parcel.",
"D",
"M",
null,
{
"f": [
"What are the two common legal description types?",
"Lot-and-block (platted) and metes-and-bounds."
]
}
],
[
"Survey",
"When does a survey matter and what does it reveal?",
"**Why they ask:** boundary issues.\n\n**Answer:**\n\"A survey shows the actual boundaries, improvements, easements and encroachments on the ground. It catches a fence over the line, a neighbor's shed on the parcel, or a structure in an easement — things the record alone won't show. Survey findings can drive extra title exceptions or require a fix, and a survey endorsement may be needed for coverage.\"\n\nTip: A survey finds on-the-ground encroachments the record misses.",
"D",
"S",
null,
{
"f": [
"Give an example of an encroachment.",
"A neighbor's fence or shed sitting over the boundary line."
]
}
],
[
"Deed Types",
"What's the difference between a warranty deed and a quitclaim deed?",
"**Why they ask:** conveyance basics.\n\n**Answer:**\n\"A general warranty deed conveys title with the seller guaranteeing clear title and defending against claims — the strongest protection for a buyer. A quitclaim conveys only whatever interest the grantor has, with no guarantees, often used between family or to fix a title issue. In a normal arm's-length sale a buyer expects a warranty deed, not a quitclaim.\"\n\nTip: Warranty deed guarantees title; quitclaim transfers only what's held.",
"D",
"M",
null,
{
"f": [
"When is a quitclaim appropriate?",
"Clearing a cloud, or transfers between parties who trust the title, like family."
]
}
],
[
"Recording",
"Why is recording the deed so important?",
"**Why they ask:** notice concept.\n\n**Answer:**\n\"Recording in the public land records gives constructive notice to the world that the buyer owns the property and the lender has a lien, establishing priority. An unrecorded deed can leave the buyer exposed to a later recorded interest. So promptly and correctly recording at closing is one of the most important things escrow does.\"\n\nTip: Recording gives public notice and sets priority.",
"D",
"M",
null,
{
"f": [
"What's 'constructive notice'?",
"The legal presumption that recorded documents put everyone on notice."
]
}
],
[
"Marketable Title",
"What does 'marketable title' mean?",
"**Why they ask:** standard of clean title.\n\n**Answer:**\n\"Marketable title is title a reasonable buyer would accept without fear of litigation — free of significant defects, undisclosed liens or serious doubt about ownership. It doesn't mean literally perfect; minor, standard exceptions are fine. My examination is aimed at delivering title that's marketable and insurable, which is the practical bar for closing.\"\n\nTip: Marketable = free of serious defects a reasonable buyer would reject.",
"D",
"S",
null,
{
"f": [
"Does marketable mean zero exceptions?",
"No — routine, standard exceptions are acceptable."
]
}
],
[
"Endorsements",
"What are title policy endorsements for?",
"**Why they ask:** coverage detail.\n\n**Answer:**\n\"Endorsements add or modify coverage for specific risks beyond the standard policy — things like survey matters, zoning, access, or covenant violations. Lenders often require particular endorsements. I identify which are needed for the deal and make sure the underwriter will issue them, because they tailor the policy to the transaction's real risks.\"\n\nTip: Endorsements tailor coverage to specific transaction risks.",
"D",
"S",
null,
{
"f": [
"Who usually drives endorsement requirements?",
"The lender, through its closing instructions."
]
}
],
[
"Underwriting Decision",
"When would you except an item from coverage rather than clear it?",
"**Why they ask:** judgment.\n\n**Answer:**\n\"If an item can't practically be cleared but doesn't realistically threaten the buyer's title — say an old easement that's long dormant — I may take exception to it so the policy simply doesn't insure that specific item, with disclosure. If it does threaten title, it has to be cleared, not excepted. It's a risk call made with the underwriter.\"\n\nTip: Except the low-risk uncleared items; clear the real threats.",
"D",
"S",
null,
{
"f": [
"Who makes the final call on a tricky risk?",
"The title underwriter, guided by the examiner's findings."
]
}
],
[
"Wire Fraud",
"Seller wiring instructions arrive by email with a last-minute account change. What do you do?",
"**Why they ask:** the industry's top fraud threat.\n\n**Answer:**\n\"I treat a changed wiring instruction as fraud until proven otherwise. I do not act on emailed changes — I call the party back on a known, independently verified phone number to confirm, never a number in the email. Business-email-compromise wire fraud has stolen huge sums at closing, so verification by a trusted channel is non-negotiable.\"\n\nTip: Verify any wire change by a known phone number, never by email.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why not call the number in the email?",
"A fraudster controls that number — use an independently known one."
]
}
]
]);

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

// Escrow Officer / Title Officer — part 3 (reach ~50)
QB["hs-escrow"] = (QB["hs-escrow"] || []).concat([
[
"FIRPTA",
"A seller is a foreign person. What does FIRPTA require?",
"**Why they ask:** tax-withholding compliance.\n\n**Answer:**\n\"Under FIRPTA, the buyer must withhold a portion of the sale price on a foreign seller and remit it to the IRS, unless an exemption or reduced-rate certificate applies. In escrow I identify whether the seller is a foreign person, collect a non-foreign affidavit if they aren't, and handle the withholding if they are. Getting this wrong can leave the buyer liable, so I don't skip the determination.\"\n\nTip: Determine foreign status; withhold and remit if FIRPTA applies.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What document shows a seller isn't foreign?",
"A signed non-foreign (FIRPTA) affidavit of U.S. person status."
]
}
],
[
"HOA Demand",
"How do you handle an HOA when closing a condo or planned-community sale?",
"**Why they ask:** common lien source.\n\n**Answer:**\n\"I order an HOA demand or estoppel statement showing any unpaid dues, assessments, violations or transfer fees, because unpaid HOA amounts can be a lien that follows the property. I make sure those are paid or prorated at closing and that transfer requirements are met, so the buyer doesn't inherit the prior owner's HOA debt.\"\n\nTip: Get the HOA estoppel; clear unpaid dues so they don't follow the buyer.",
"D",
"M",
null,
{
"f": [
"Why can unpaid HOA dues matter at closing?",
"They can become a lien that passes to the new owner."
]
}
],
[
"Closing Protection Letter",
"What is a closing protection letter?",
"**Why they ask:** lender assurance.\n\n**Answer:**\n\"A CPL is issued by the title underwriter to the lender, protecting them against certain losses from the settlement agent's errors or fraud in following closing instructions. Lenders routinely require one. It reflects that I, as the settlement agent, am accountable for handling their funds and instructions correctly — another reason the good-funds and instruction discipline matters.\"\n\nTip: A CPL protects the lender against settlement-agent error or fraud.",
"D",
"S",
null,
{
"f": [
"Who requires the CPL?",
"The lender, as a condition of entrusting closing funds."
]
}
],
[
"Gap Risk",
"What is the 'gap' in title and how is it covered?",
"**Why they ask:** timing exposure.\n\n**Answer:**\n\"The gap is the short window between the last title search date and when the new deed and mortgage actually record — something could sneak in, like a lien recorded in between. A gap endorsement or gap coverage insures against intervening matters in that window. I also record promptly to shrink the gap. It's a real, if narrow, exposure every closing has.\"\n\nTip: The gap is between search and recording; cover it and record promptly.",
"D",
"S",
null,
{
"f": [
"How do you minimize gap risk operationally?",
"Record the documents as promptly as possible after closing."
]
}
],
[
"Affidavits",
"What affidavits commonly show up at a closing?",
"**Why they ask:** document literacy.\n\n**Answer:**\n\"A seller's affidavit covering things like no unpaid work that could create mechanics liens, no undisclosed parties in possession, and no bankruptcies; a non-foreign FIRPTA affidavit; sometimes an owner's affidavit for a gap endorsement. They let the underwriter rely on sworn statements to clear standard exceptions. I make sure they're accurate and signed, not just stacked in the file.\"\n\nTip: Affidavits let the underwriter clear standard exceptions on sworn facts.",
"D",
"S",
null,
{
"f": [
"Why does the underwriter want a mechanics-lien affidavit?",
"To confirm no recent unpaid work could create a lien relating back."
]
}
],
[
"Transfer Taxes",
"How do you handle transfer taxes and recording fees?",
"**Why they ask:** settlement accuracy.\n\n**Answer:**\n\"Many jurisdictions charge a documentary transfer tax or stamps on the deed and recording fees, and who pays is set by contract or local custom. I calculate them correctly, put them on the settlement statement, and make sure they're paid so recording isn't rejected. An under-calculated transfer tax can bounce the recording and blow the closing timeline.\"\n\nTip: Calculate transfer tax and fees right, or recording gets rejected.",
"D",
"M",
null,
{
"f": [
"What happens if the transfer tax is short?",
"The recorder may reject the deed, delaying the closing."
]
}
],
[
"Short Sale",
"What's different about closing a short sale?",
"**Why they ask:** transaction type.\n\n**Answer:**\n\"In a short sale the lender agrees to accept less than the mortgage balance. I work to the lender's short-sale approval letter — which dictates net proceeds, allowed costs, and often that no one gets a hidden credit — and make the settlement statement match it exactly. The approval terms govern; deviating from them can void the lender's agreement and the deal.\"\n\nTip: Match the settlement exactly to the short-sale approval letter.",
"D",
"S",
null,
{
"f": [
"What governs the numbers in a short sale?",
"The lender's written short-sale approval letter."
]
}
],
[
"REO Closing",
"What's different about closing a bank-owned (REO) or foreclosure sale?",
"**Why they ask:** transaction type.\n\n**Answer:**\n\"The seller is an institution with its own addenda that often control over the standard contract, title may need extra scrutiny after a foreclosure to confirm it was done properly, and there can be as-is terms and specific signing logistics. I pay close attention to the foreclosure's effect on title and any surviving liens, and follow the seller's required documents.\"\n\nTip: Scrutinize post-foreclosure title and the seller's controlling addenda.",
"D",
"S",
null,
{
"f": [
"Why extra title scrutiny after a foreclosure?",
"To confirm the foreclosure was valid and cleared junior interests properly."
]
}
],
[
"Licensing",
"What licensing, bonding or oversight applies to escrow and title work?",
"**Why they ask:** regulatory awareness.\n\n**Answer:**\n\"It varies by state — escrow and title professionals are typically licensed or registered, often bonded, and subject to regulator audits of their trust accounts. Underwriters also audit their agents. I keep my licensing current, cooperate fully with audits, and treat the trust-account rules as the thing regulators care about most. The oversight exists because we hold the public's money.\"\n\nTip: Stay licensed and audit-ready; trust-account compliance is watched closely.",
"B",
"M",
null,
{
"f": [
"What do trust-account audits focus on?",
"Reconciliation, no commingling, and funds used only for their file."
]
}
],
[
"Post-Closing",
"What happens after the closing is done?",
"**Why they ask:** full lifecycle.\n\n**Answer:**\n\"I confirm the documents actually recorded, issue the title policies to owner and lender, make sure all disbursements cleared and the file balances to zero, deliver final documents to the parties, and retain the file per record-keeping rules. A closing isn't truly finished until it's recorded, the policy is issued, and the file reconciles cleanly.\"\n\nTip: Confirm recording, issue policies, balance the file to zero.",
"D",
"M",
null,
{
"t": 1,
"f": [
"When is a file truly complete?",
"When recorded, policies issued, disbursed, and the ledger balances to zero."
]
}
],
[
"Prelim Report",
"What is a preliminary title report and how do parties use it?",
"**Why they ask:** early-stage document.\n\n**Answer:**\n\"The prelim (in some states the equivalent of the early commitment) sets out the current vesting, legal description, and the liens, easements and exceptions found in the search, so the buyer, seller and lender see what's on title early and what must be cleared. I review it with an eye to what needs action before closing, and I make sure the buyer actually reads the exceptions.\"\n\nTip: The prelim shows title's state early so issues get worked before closing.",
"D",
"M",
null,
{
"f": [
"Why urge the buyer to read the exceptions?",
"Those are the matters title won't insure, which may affect their use."
]
}
],
[
"Deed Preparation",
"Who prepares the deed, and what's your role with it?",
"**Why they ask:** scope and boundaries.\n\n**Answer:**\n\"Depending on state practice and whether an attorney is involved, the deed may be prepared by an attorney or under the parties' direction — escrow isn't practicing law. My role is to ensure the deed names the correct grantor and grantee, carries the right legal description and vesting, and is properly executed and notarized for recording. I flag errors but I don't give legal advice on how title should be held.\"\n\nTip: Ensure the deed is correct and recordable; don't give legal advice on vesting.",
"D",
"S",
null,
{
"f": [
"Can you advise a buyer how to take title?",
"No — that's legal/tax advice; refer them to an attorney or CPA."
]
}
]
]);
