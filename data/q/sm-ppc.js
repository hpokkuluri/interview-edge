// sm-ppc — generated from src/sm-ppc-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Paid Media / PPC Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["sm-ppc"] = (QB["sm-ppc"] || []).concat([
["Role", "What does a Paid Media / PPC Manager do?", "**Why they ask:** the opening, to confirm you own the full paid acquisition engine.\n\n**Answer:**\n\"I run paid advertising across channels — Google, Meta, and often LinkedIn, Microsoft, TikTok and programmatic — to drive measurable business results efficiently. That means strategy and channel mix, campaign build and targeting, budget and bid management, ad creative and copy testing, landing page and conversion optimization, and relentless measurement against goals like CPA, ROAS and pipeline. I own the money and the outcome: turning ad spend into customers at a cost that works. The job is equal parts analytical optimization and creative testing.\"\n\nTip: Frame it as owning spend-to-result efficiency across channels — analytical plus creative.", "B", "M", null, {"t":1,"f":["How is paid media different from SEO?","SEO earns organic traffic over time for free clicks; paid media buys traffic instantly and scalably but you pay per click — paid is a controllable dial, SEO is a compounding asset."]}],
["Metrics", "Walk me through the key PPC metrics and how they connect.", "**Why they ask:** fluency in the metric chain is table stakes.\n\n**Answer:**\n\"They form a funnel. Impressions and click-through rate (CTR) measure how compelling the ad is. CPC is what you pay per click. Conversion rate turns clicks into actions. CPA — cost per acquisition — is spend divided by conversions, the efficiency of acquiring a customer. ROAS — return on ad spend — is revenue divided by spend. For example, $1,000 spend, 2,000 clicks is $0.50 CPC; at a 5% conversion rate that's 100 conversions, so $10 CPA; if each generates $40 revenue, that's $4,000 back, a 4:1 ROAS. I optimize the weak link in that chain, not a vanity number.\"\n\nTip: Show the full chain with numbers and say you fix the weakest link.", "D", "M", null, {"t":1,"f":["Is a high CTR always good?","Not necessarily — a high CTR with low conversion can mean the ad attracts clicks but the targeting or landing page doesn't convert; CTR only matters if it leads to efficient conversions."]}],
["Google Ads", "How does the Google Ads auction and Quality Score work?", "**Why they ask:** understanding the auction is core to Search performance.\n\n**Answer:**\n\"Google ranks ads by Ad Rank, which is roughly your bid times Quality Score plus expected impact of extensions. Quality Score — rated 1 to 10 — is Google's estimate of relevance based on expected CTR, ad relevance to the query, and landing page experience. The key insight is you don't just win by bidding more: a higher Quality Score lets you rank higher and pay less per click than a competitor with a worse score. So I optimize relevance — tight ad groups, matching ad copy to keywords, and good landing pages — because it directly lowers my costs.\"\n\nTip: Ad Rank ≈ bid × Quality Score; relevance lowers cost, so you don't just outbid.", "D", "S", null, {"t":1,"f":["How do you improve Quality Score?","Tighten keyword-to-ad relevance with granular ad groups, write copy that matches the query intent, and make landing pages fast and relevant to the ad — all three inputs."]}],
["Match types", "Explain keyword match types and how you'd use them.", "**Why they ask:** match-type strategy controls who sees your ads and wasted spend.\n\n**Answer:**\n\"Broad match reaches the widest set of related queries and relies heavily on Google's AI and your conversion signals — powerful with good data, wasteful without. Phrase match shows for queries containing your term's meaning in order. Exact match is tightest, for queries matching the term's intent closely. I typically pair tighter match types with a strong negative keyword list to cut irrelevant traffic, and test broad match with smart bidding where conversion tracking is solid. The negatives are as important as the keywords — they're how you stop paying for the wrong searches.\"\n\nTip: Pair match types with aggressive negative keywords — negatives control wasted spend.", "D", "S", null, {"f":["What's a negative keyword?","A term you exclude so your ad won't show for it — e.g., adding 'free' as a negative if you only want buyers, preventing wasted spend on non-converting searches."]}],
["Bidding", "When do you use automated vs manual bidding?", "**Why they ask:** smart bidding is now central and requires judgment on when to trust it.\n\n**Answer:**\n\"Automated bidding — Target CPA, Target ROAS, Maximize Conversions — uses signals I can't manually process and generally outperforms manual once it has enough conversion data to learn from. So my rule is: feed it accurate conversion tracking and enough volume, then let it optimize toward the right business target. I use manual or more conservative strategies for brand-new campaigns with no data, very low-volume accounts, or when I need tight control during a test. And I set the automated target based on real margin — a Target ROAS that ignores unit economics just scales losses efficiently.\"\n\nTip: Trust smart bidding with good data and volume; set targets from real margin, not vanity.", "D", "S", null, {"f":["What's the risk of Target ROAS set too high?","The algorithm restricts delivery to only the safest bets, so volume collapses — you hit the ROAS but lose scale; targets must balance efficiency and volume."]}],
["Structure", "How do you structure a paid search account?", "**Why they ask:** account structure drives relevance, control and performance.\n\n**Answer:**\n\"I'd organize campaigns by theme, budget or goal — often by product line, intent, or match-type strategy — so I can control budget and see performance cleanly. Within campaigns, tight ad groups around closely related keywords so the ads can be highly relevant to each. I separate brand from non-brand, because brand terms are cheap and convert well and shouldn't be averaged in with cold prospecting. Clean structure makes optimization and budget allocation possible; a messy account hides what's working and wastes money.\"\n\nTip: Theme campaigns, tight ad groups, and always separate brand from non-brand.", "D", "M", null, {"f":["Why separate brand and non-brand?","Brand terms are cheap and high-converting (people already know you); mixing them inflates overall performance and hides how prospecting is really doing."]}],
["Creative", "How do you approach ad creative and testing?", "**Why they ask:** creative is now the biggest performance lever, especially on social.\n\n**Answer:**\n\"On search, I test messaging angles, offers and CTAs within responsive ads and align copy tightly to the query. On social like Meta, creative is the single biggest driver of performance, so I test a steady stream of concepts — hooks, formats, angles, UGC-style versus polished — and let spend flow to winners. I test one meaningful variable at a time where possible so I learn what actually drove the result, and I refresh creative regularly to fight fatigue. The goal is a learning loop: every test teaches the next round.\"\n\nTip: Treat creative as the top social lever; run a disciplined, fatigue-aware testing loop.", "D", "S", null, {"f":["What is ad fatigue?","When your audience has seen an ad so often that CTR drops and costs rise; refreshing creative restores performance — a constant need on social."]}],
["Scenario", "Your top campaign's CPA suddenly doubled this week. How do you diagnose it?", "**Why they ask:** troubleshooting is the everyday reality of the job.\n\n**Answer:**\n\"I'd work the funnel systematically. First check tracking — a broken conversion tag can fake a CPA spike, so rule that out. Then look at each stage: did CTR drop (creative fatigue or a new competitor), did CPC rise (auction pressure, bid or budget change), did conversion rate fall (landing page issue, a broken form, a checkout change)? I'd check for external changes — seasonality, a competitor promotion, an algorithm or policy shift, or a change someone made in the account. Isolate the stage that moved, then fix that specific cause rather than blindly slashing bids.\"\n\nTip: Verify tracking first, then isolate which funnel stage moved before acting.", "D", "S", null, {"t":1,"f":["Why check tracking first?","Because a broken conversion tag makes CPA look catastrophic when performance is fine — you'd waste time and maybe cut a working campaign chasing a measurement error."]}],
["Attribution", "How do you think about attribution and measuring true impact?", "**Why they ask:** attribution is harder post-privacy-changes and separates strategic managers.\n\n**Answer:**\n\"Last-click is simple but over-credits bottom-funnel and brand terms while undervaluing channels that create demand. I prefer data-driven or multi-touch attribution where available, and I cross-check platform-reported conversions — which tend to be self-flattering and overlap across channels — against a source of truth like the CRM or back-end revenue. With privacy changes limiting tracking, I lean more on incrementality thinking: would this conversion have happened anyway? Geo-based or holdout tests are the gold standard for proving a channel's real lift. I optimize to real incremental business value, not inflated platform numbers.\"\n\nTip: Distrust self-reported platform numbers; validate with incrementality and a source of truth.", "D", "S", null, {"f":["What's an incrementality test?","A controlled test (e.g., holding out a region from ads) measuring conversions with vs without the ads — it reveals the lift the channel actually caused, not just what it claimed."]}],
["Budget", "How do you allocate budget across channels and campaigns?", "**Why they ask:** budget allocation is where a PPC manager creates or destroys ROI.\n\n**Answer:**\n\"I'd allocate to marginal efficiency — put the next dollar where it returns the most, not just where it historically performed. I protect proven high-ROAS campaigns, fund testing of new channels and audiences as a small deliberate slice, and pull back where efficiency is declining or I've saturated an audience. I also match channel to funnel stage — search captures existing demand, social and video can create it. And I keep headroom: if a campaign is hitting target and scaling, I feed it. It's active portfolio management against goals, reviewed on a regular cadence.\"\n\nTip: Allocate to marginal return, protect winners, fund a deliberate testing slice.", "D", "S", null, {"f":["What does 'saturating an audience' mean?","When you've reached most of a target audience and pushing more budget only raises frequency and cost without new conversions — a signal to expand targeting or shift spend."]}],
["Landing page", "How much does the landing page matter, and how do you optimize it?", "**Why they ask:** PPC managers who ignore post-click lose half the battle.\n\n**Answer:**\n\"It matters enormously — I can send perfect traffic and still fail if the page doesn't convert, and the page also affects Quality Score and cost. I optimize for message match (the page delivers what the ad promised), speed, a clear single CTA, mobile experience, and removing friction in the form or checkout. I'd A/B test headlines, offers and layouts. I think of the ad and landing page as one unit — the handoff has to be seamless. Often the fastest CPA win isn't in the account at all; it's fixing a leaky landing page.\"\n\nTip: Treat ad + landing page as one unit; message match and friction removal drive conversion.", "D", "S", null, {"t":1,"f":["What is 'message match'?","When the landing page headline and offer directly mirror the ad the user clicked — mismatched pages confuse users and tank conversion rate."]}],
["Judgment", "Leadership wants to cut PPC budget 30% but keep lead volume flat. How do you respond?", "**Why they ask:** tests honesty, prioritization and managing expectations with data.\n\n**Answer:**\n\"I'd be honest that you can't simply cut 30% and hold volume flat if the account is already efficient — but I'd show exactly how to minimize the damage. I'd rank campaigns by efficiency and cut the weakest spend first, protect the high-ROAS core, and find efficiency gains — better negatives, bids, creative and landing pages — to offset part of the loss. I'd model the realistic trade-off: 'here's the volume at the reduced budget, and here's what I can recover through optimization.' Setting a realistic expectation with data beats promising the impossible and missing.\"\n\nTip: Be honest about the trade-off, cut weakest spend first, offset with efficiency, model it.", "D", "S", null, {"f":["Why not just promise to hit the target?","Because if the account is already optimized, promising flat volume on 30% less spend sets you up to fail; credibility comes from an honest, data-backed plan."]}],
["Closing", "Why paid media / PPC?", "**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I love that it's measurable and fast — I can test an idea today and see real business results tomorrow, and directly connect my work to revenue. It's a rare blend of analytical rigor and creative experimentation: optimizing a bidding strategy one hour and testing a bold creative angle the next. And the platforms and privacy landscape keep changing, so it never gets stale. Turning a budget into customers efficiently, and continuously making that machine better, is genuinely satisfying work for me.\"\n\nTip: Highlight the measurable revenue impact and the analytical-plus-creative mix.", "B", "M", null, {"f":["What's your strongest PPC skill?","Pick one — analytical optimization, creative testing, or budget/strategy — and give a concrete example of a result."]}]
]);

// sm-ppc — deepen
QB["sm-ppc"] = (QB["sm-ppc"] || []).concat([
[
"Bidding",
"How do you choose a bidding strategy?",
"**Why they ask:** paid search.\n\n**Answer:**\n\"Depends on goals and data: manual CPC for control, target CPA or ROAS for conversion goals once there's enough data, and maximize clicks for awareness.\"\n\nTip: Data volume matters.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is ROAS?",
"Return on ad spend — revenue divided by ad cost."
]
}
],
[
"Quality Score",
"What is Quality Score and how do you improve it?",
"**Why they ask:** Google Ads.\n\n**Answer:**\n\"A measure of ad relevance, expected click-through rate and landing page experience. Improve with tight keyword groups, relevant ads and good landing pages.\"\n\nTip: Relevance.",
"B",
"M",
null,
{
"f": [
"Why does Quality Score matter?",
"Higher scores lower costs and improve ad position."
]
}
],
[
"Negative Keywords",
"Why use negative keywords?",
"**Why they ask:** efficiency.\n\n**Answer:**\n\"They stop ads showing for irrelevant searches, saving budget and improving conversion rates. I review search term reports regularly.\"\n\nTip: Search term reports.",
"B",
"E",
null,
{
"f": [
"Give an example.",
"Adding 'free' for a paid product."
]
}
],
[
"Testing",
"How do you test ads?",
"**Why they ask:** optimization.\n\n**Answer:**\n\"Test one variable at a time — headlines, descriptions, landing pages — with enough traffic for significance, and keep winners.\"\n\nTip: One variable.",
"B",
"M",
null,
{
"f": [
"What are responsive search ads?",
"Ads that mix headlines and descriptions automatically to find the best combination."
]
}
]
]);
