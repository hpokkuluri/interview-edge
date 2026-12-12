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
