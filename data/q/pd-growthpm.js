// pd-growthpm — generated from src/pd-growthpm-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Growth Product Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["pd-growthpm"] = (QB["pd-growthpm"] || []).concat([
["Role", "What does a growth product manager do, and how is it different from a core PM?", "**Why they ask:** to see you understand the distinct mandate of growth.\n\n**Answer:**\n\"A core PM usually owns a product area and builds new value. A growth PM owns a metric across the funnel — like activation, retention or conversion — and runs experiments to move it, often by changing onboarding, pricing surfaces, emails and in-product nudges rather than shipping big new features. I work in fast cycles: form a hypothesis, build the smallest test, measure, and either scale or kill it. The job is as much analytics and psychology as it is product.\"\n\nTip: Say you own a metric and a loop, not a feature area.", "B", "M", null, {"t":1,"f":["So is growth just marketing?","No — growth works inside the product and the whole funnel; marketing usually owns acquisition channels. They overlap but growth optimizes the end-to-end experience."]}],
["Metrics", "Walk me through the AARRR pirate-metrics funnel.", "**Why they ask:** it's the standard mental model for growth.\n\n**Answer:**\n\"AARRR is Acquisition, Activation, Retention, Referral, Revenue. Acquisition is how people find you; activation is the first time they hit real value; retention is whether they keep coming back; referral is them bringing others; revenue is monetization. I use it to find the biggest leak — there's no point pouring traffic in at the top if activation is broken. Usually I find the stage with the steepest drop-off and attack that first.\"\n\nTip: Name all five and say you fix the biggest leak first.", "B", "M", null, {"t":1,"f":["Which stage do most teams neglect?","Retention — it's less visible than acquisition but compounds, and it's usually the real constraint on growth."]}],
["Activation", "How do you define and improve activation for a product?", "**Why they ask:** activation is the growth PM's bread and butter.\n\n**Answer:**\n\"Activation is the moment a new user first experiences the core value — the 'aha' moment. I define it with an observable event tied to retention: for a messaging app it might be 'sent 3 messages in week one'. I find it by comparing behaviors of users who stuck around versus those who churned. Then I shorten the path to it: cut signup friction, guide the first action, and remove steps that don't lead to value. A worked example: if only 40% of signups reach the aha event, moving that to 55% often lifts week-4 retention more than any acquisition spend.\"\n\nTip: Tie the activation event to retention with data, then shorten the path to it.", "D", "S", null, {"t":1,"f":["How do you find the aha moment?","Correlation analysis: look for the early action that best separates retained users from churned ones, then validate it isn't just a proxy for already-engaged users."]}],
["Experimentation", "How do you design a good growth experiment?", "**Why they ask:** running valid tests is the core craft.\n\n**Answer:**\n\"I start with a clear hypothesis: 'If we do X, then metric Y will improve because Z.' I pick one primary metric up front so I'm not fishing. I estimate the sample size and runtime needed for the effect I care about, define guardrail metrics so I don't win on one number and hurt another, and randomize properly. Then I run it long enough to reach significance and avoid peeking and stopping early. After, I document the result whether it won or lost — losses teach you about the user.\"\n\nTip: One hypothesis, one primary metric, pre-set sample size, guardrails.", "D", "S", null, {"t":1,"f":["Why not stop a test as soon as it looks significant?","Peeking inflates false positives — the number crosses the threshold by chance before the real effect settles. Pre-committing to a sample size avoids that."]}],
["Statistics", "A test shows a 3% lift with a p-value of 0.2. What do you do?", "**Why they ask:** to check you won't ship noise.\n\n**Answer:**\n\"A p-value of 0.2 means the result isn't statistically significant — there's a real chance the 3% lift is just noise. I wouldn't ship it as a win. I'd check whether the test had enough power: if the sample was too small to detect a 3% effect, the test was inconclusive, not negative, and I might run it longer or with more traffic. If it was well-powered and still flat, I treat it as a loss and move on. I never ship on an underpowered 'directional' result and call it a victory.\"\n\nTip: Not significant means inconclusive or no — distinguish underpowered from truly flat.", "D", "S", null, {"f":["What's statistical power?","The probability a test detects a real effect of a given size. Low power means you can miss real wins and also over-read noise."]}],
["Retention", "How do you diagnose and attack a retention problem?", "**Why they ask:** retention is the hardest and most valuable lever.\n\n**Answer:**\n\"First I plot retention curves by cohort to see if it's a day-one problem (bad onboarding or wrong users) or a flattening problem (value runs out). A healthy curve flattens into a stable 'smile' — if it decays to near zero, there's no lasting value or habit. I segment: which users stay, and what do they do differently? Then I test ways to build the habit — reasons to return, triggers, content freshness. A churn-reasons survey of lapsed users usually points at the top one or two causes to tackle.\"\n\nTip: Cohort curves first, then find what retained users do differently.", "D", "S", null, {"t":1,"f":["What does a flattening retention curve tell you?","That you've found a core group who get lasting value — the goal is to widen that group and raise where the curve flattens."]}],
["North star", "What is a north star metric and how do you pick one?", "**Why they ask:** growth teams need one aligning metric.\n\n**Answer:**\n\"A north star is the single metric that best captures the value customers get and predicts long-term business health — for example 'weekly active users completing the core action', not just revenue. A good one leads revenue rather than lagging it, and the team can actually influence it. I avoid vanity metrics like total signups. I pair it with a few input metrics the team moves directly, so people see how their work rolls up.\"\n\nTip: It should measure delivered value and lead revenue, not be a vanity count.", "B", "M", null, {"f":["Give an example of a bad north star.","Total registered users — it only goes up and hides churn and disengagement, so it doesn't guide decisions."]}],
["Growth loops", "What's a growth loop and why is it better than a funnel?", "**Why they ask:** modern growth thinking is loop-based.\n\n**Answer:**\n\"A funnel is linear — you pour traffic in and some converts. A growth loop is self-reinforcing: the output of one cycle feeds the input of the next. For example, a user creates content, that content gets indexed or shared, which brings new users, who create more content. Loops compound where funnels leak. I look for loops the product can own — viral, content, or paid loops where revenue funds more acquisition — because they scale without linearly adding spend.\"\n\nTip: Loops compound and feed themselves; funnels just leak.", "D", "S", null, {"f":["Name the main types of loops.","Viral (users invite users), content (user content attracts search traffic), and paid (revenue funds more acquisition)."]}],
["PLG", "What is product-led growth and when does it work?", "**Why they ask:** many growth roles are at PLG companies.\n\n**Answer:**\n\"Product-led growth means the product itself drives acquisition, conversion and expansion — through free trials or freemium, self-serve signup, and in-product upgrade prompts — rather than relying on a sales team. It works best when the product delivers value fast, is easy to adopt solo, and has natural expansion as usage grows. It struggles for complex, high-touch enterprise products where buyers need hand-holding. Often the answer is a hybrid: self-serve for the bottom, sales-assist for big accounts.\"\n\nTip: PLG needs fast time-to-value and self-serve adoption; enterprise often needs a hybrid.", "D", "M", null, {"f":["What's the risk of freemium?","Giving away too much value so no one upgrades, plus support and infra costs for free users. The free tier has to leave a clear reason to pay."]}],
["Prioritization", "You have 20 growth ideas. How do you decide what to test first?", "**Why they ask:** growth lives or dies on experiment velocity and sequencing.\n\n**Answer:**\n\"I score ideas on something like ICE — Impact, Confidence, Ease — to get a rough ranking fast, then sanity-check the top ones against where the biggest funnel leak is. I favor tests that are cheap to run and target the largest drop-off, because velocity matters: more shots on goal beats over-planning a few. I'm honest that ICE scores are estimates, so I use them to sequence, not to pretend precision.\"\n\nTip: Score with ICE for speed, but aim tests at the biggest leak.", "D", "M", null, {"f":["What's the weakness of ICE scoring?","It's subjective — people inflate scores for ideas they like. It's a conversation tool, not a formula, so I keep the inputs honest."]}],
["Analytics", "How do you use cohort analysis in growth work?", "**Why they ask:** cohorts are how growth PMs read the truth.\n\n**Answer:**\n\"Cohort analysis groups users by when they joined (or by a shared trait) and tracks their behavior over time. It stops new signups from masking that older users are churning — an aggregate number can look flat while every cohort is decaying. I use it to see whether a change actually improved retention for users who joined after it shipped, and to compare segments. Reading cohorts honestly is what keeps a growth team from fooling itself with topline numbers.\"\n\nTip: Cohorts reveal decay that aggregate metrics hide.", "D", "M", null, {"f":["Why can a flat DAU chart still be bad?","New signups can replace churning users one-for-one, so total looks stable while retention is quietly collapsing — only cohorts show it."]}],
["Behavioral", "Tell me about a growth experiment that failed. What did you learn?", "**Why they ask:** growth is mostly failed tests — they want maturity about it.\n\n**Answer (example):**\n\"I was confident a shorter signup form would lift conversions, so we cut it from six fields to two. Conversions to signup rose, but activation dropped — the extra fields had been qualifying and priming users. Net value was lower. I learned to always set guardrail metrics beyond the obvious one, and that friction isn't always bad; some of it is doing useful work. We shipped a middle version that kept the qualifying question.\"\n\nTip: Show a real loss, a guardrail lesson, and what you did next.", "D", "M", null, {"t":1,"f":["What's the broader lesson?","A local win can be a global loss — optimize the whole funnel, not one step, and keep guardrails on downstream metrics."]}],
["Scenario", "Signups are flat but the CEO wants 2x growth this quarter. How do you respond?", "**Why they ask:** to see judgment under pressure, not false promises.\n\n**Answer:**\n\"I'd be honest that doubling signups in a quarter purely through product experiments is unlikely, and I'd reframe around the real goal — probably revenue or active users. I'd map the funnel, find the stage with the most headroom, and show what's realistically movable with a few high-confidence bets, plus what acquisition channels could add. I'd set a stretch target with a plan and clear assumptions rather than agree to a number I can't defend. Over-promising burns trust fast.\"\n\nTip: Reframe to the real goal, show the funnel math, commit to a defensible plan.", "D", "S", null, {"f":["What if they insist on 2x?","I'd lay out exactly what it would take and the trade-offs — spend, discounting, risk to retention — so the decision is informed, then execute the agreed path."]}],
["Closing", "Why do you want to be a growth PM rather than a traditional PM?", "**Why they ask:** fit and motivation.\n\n**Answer:**\n\"I like the tight feedback loop — hypothesis to data in days, not quarters — and the mix of analytics, psychology and product. Growth forces you to be honest: the numbers tell you quickly whether you were right. I'm comfortable with most experiments failing because the few that win compound. And I enjoy that the whole funnel is my canvas, so I can have outsized impact without owning a huge feature area.\"\n\nTip: Show you're energized by fast loops, data honesty, and compounding wins.", "B", "M", null, {"f":["What part is hardest for you?","Staying disciplined about statistical rigor when there's pressure to call a shaky result a win — I lean on pre-set sample sizes to resist that."]}]
]);

// pd-growthpm — deepen
QB["pd-growthpm"] = (QB["pd-growthpm"] || []).concat([
[
"Experiments",
"How do you prioritize growth experiments as a PM?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Use the funnel to find the biggest opportunities, estimate impact with data, use ICE or RICE scoring, and run fast A/B tests.\"\n\nTip: RICE.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is RICE?",
"Reach, Impact, Confidence and Effort scoring."
]
}
],
[
"Activation",
"How do you improve user activation?",
"**Why they ask:** onboarding.\n\n**Answer:**\n\"Define the aha moment, remove steps before it, add guided onboarding and measure time to value.\"\n\nTip: Aha moment.",
"B",
"M",
null,
{
"f": [
"How do you find the aha moment?",
"Analyze behaviors that correlate with retention."
]
}
],
[
"Pricing",
"How do you test pricing in a product?",
"**Why they ask:** monetization.\n\n**Answer:**\n\"Run careful experiments on new users, packaging tests and surveys like Van Westendorp, watching conversion and revenue.\"\n\nTip: New users only.",
"D",
"M",
null,
{
"f": [
"What is Van Westendorp?",
"A survey method for price sensitivity."
]
}
],
[
"Retention",
"What retention levers do you use?",
"**Why they ask:** engagement.\n\n**Answer:**\n\"Habit-building features, notifications, lifecycle emails, improving core value and reducing friction.\"\n\nTip: Core value.",
"B",
"M",
null,
{
"f": [
"Why are notifications risky?",
"Too many cause opt-outs and churn."
]
}
]
]);
