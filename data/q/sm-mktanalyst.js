// sm-mktanalyst — generated from src/sm-mktanalyst-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Marketing Analyst. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["sm-mktanalyst"] = (QB["sm-mktanalyst"] || []).concat([
["Role", "What does a marketing analyst do?", "**Why they ask:** to check you see the role as driving decisions, not just pulling numbers.\n\n**Answer:**\n\"I turn marketing data into decisions: measuring campaign and channel performance, building dashboards marketers actually use, running analyses like attribution and cohort retention, and telling the team where to put the next dollar. The value isn't the report — it's the recommendation. A good analyst connects spend to pipeline and revenue and helps the team stop doing what isn't working.\"\n\nTip: Emphasize decisions and recommendations, not just reporting.", "B", "E", null, {"t":1,"f":["How is this different from a general data analyst?","Same toolkit, but I live in marketing metrics — CAC, LTV, attribution, funnel and channel ROI — and partner closely with campaign owners."]}],
["Metrics", "Walk me through CAC and LTV and why the ratio matters.", "**Why they ask:** core unit economics every marketer should know.\n\n**Answer:**\n\"CAC is customer acquisition cost — total sales and marketing spend divided by new customers in that period. LTV is the gross profit you expect from a customer over their lifetime. The LTV:CAC ratio tells you if growth is healthy; a common rule of thumb people cite is around 3:1, meaning you earn roughly three times what it costs to acquire. For example, if LTV is $900 and CAC is $300, that's 3:1. Below 1:1 you're losing money on each customer; very high can mean you're underinvesting in growth.\"\n\nTip: Give the formula and a worked number, and flag the rule of thumb as a guideline.", "D", "M", null, {"t":1,"f":["Why can a very high LTV:CAC be a problem?","It can mean you're underspending and leaving growth on the table — you could acquire more customers profitably but aren't."]}],
["Attribution", "Explain the main attribution models and their trade-offs.", "**Why they ask:** attribution drives budget decisions and is widely misunderstood.\n\n**Answer:**\n\"First-touch credits the channel that started the journey — good for measuring awareness but ignores what closed the deal. Last-touch credits the final touch — simple but overcredits bottom-funnel channels like branded search. Linear splits credit evenly; time-decay weights recent touches more; position-based (U-shaped) gives most credit to first and last. Data-driven uses the actual conversion data to assign credit. Every model is a lens, not truth — I pick based on the question and usually look at more than one so I don't over-reward one channel.\"\n\nTip: Name the models, their biases, and say no single model is 'correct.'", "D", "S", null, {"t":1,"f":["Why does last-touch over-credit branded search?","People who already decided often search the brand name to find the site, so last-touch hands that channel credit for demand other channels created."]}],
["Measurement", "Attribution vs incrementality — what's the difference?", "**Why they ask:** senior measurement thinking.\n\n**Answer:**\n\"Attribution assigns credit for conversions that happened across touchpoints. Incrementality asks a harder question: would this conversion have happened anyway without the spend? You measure it with controlled tests — holdout groups or geo experiments where some audiences see the campaign and a comparable group doesn't. It matters because a channel can get lots of attributed credit while driving little true lift, especially retargeting and branded search. When budgets are big, I push for incrementality tests, not just attribution dashboards.\"\n\nTip: Attribution = credit; incrementality = causal lift, measured with a holdout.", "D", "S", null, {"t":1,"f":["How would you run a simple incrementality test?","Hold out a random or geographic control group from the campaign and compare conversion rates against the exposed group over the same window."]}],
["Statistics", "How do you read an A/B test result?", "**Why they ask:** experiment literacy prevents bad calls.\n\n**Answer:**\n\"I check the test was set up right first — a real hypothesis, one primary metric, adequate sample size calculated before launch, and a run length covering full business cycles. Then I look at statistical significance, usually a 95% confidence level, but also the effect size and confidence interval, because a 'significant' 0.2% lift may not be worth shipping. I watch for peeking — calling it early — and for the novelty effect. If it's underpowered or the interval is wide, I say it's inconclusive rather than forcing a winner.\"\n\nTip: Pre-set sample size and primary metric; significance AND effect size; don't peek.", "D", "S", null, {"t":1,"f":["What's 'peeking' and why is it a problem?","Repeatedly checking and stopping as soon as it looks significant inflates false positives — you'll declare winners that aren't real."]}],
["Technical", "What's your SQL comfort level, and how do you use it here?", "**Why they ask:** data pulling is daily work.\n\n**Answer:**\n\"Comfortable — joins, aggregations, window functions, CTEs. Day to day I'll join campaign spend data to conversion and CRM tables to build channel ROI, use window functions for running totals or first/last touch per user, and date functions for cohort and time-series views. I try to write queries others can reuse and document the logic so a 'conversion' means the same thing across reports. I treat clean, agreed definitions as half the job.\"\n\nTip: Name concrete SQL features and tie them to marketing questions.", "D", "M", null, {"f":["Why do metric definitions cause so much trouble?","If two teams define 'lead' or 'conversion' differently, their numbers never reconcile and people stop trusting the data."]}],
["Analysis", "What is marketing-mix modeling and when would you use it?", "**Why they ask:** distinguishes a senior analyst.\n\n**Answer:**\n\"MMM is a top-down, usually regression-based approach that estimates how different marketing channels and external factors (seasonality, price, promotions) contribute to sales over time, using aggregate data rather than user-level tracking. It's useful when user-level tracking is limited — think privacy changes and cookie loss — and for channels you can't click-track like TV or out-of-home. The trade-offs: it needs a lot of historical data, can't give real-time optimization, and correlation isn't always causation. I'd pair it with experiments to validate.\"\n\nTip: Top-down, privacy-resilient, good for untrackable channels; needs lots of data.", "D", "S", null, {"f":["Why is MMM getting more attention again?","Privacy changes and cookie deprecation have weakened user-level tracking, so teams lean more on aggregate, modeled approaches."]}],
["Dashboards", "What makes a dashboard actually useful?", "**Why they ask:** most dashboards get ignored.\n\n**Answer:**\n\"It answers a specific question for a specific audience and leads with the metric that drives a decision — not every number you can fit. I put the headline KPI and trend at the top, add context like targets and prior period so a number means something, and cut vanity metrics. For an executive it's a handful of outcome metrics; for a channel owner it's the operational detail. And I make sure the underlying definitions are trustworthy, because one wrong number kills confidence in the whole thing.\"\n\nTip: Audience-specific, decision-first, context next to every number.", "B", "M", null, {"f":["How do you decide what to leave off?","If a metric wouldn't change anyone's decision, it's clutter — I move it to a detail view or drop it."]}],
["Scenario", "Leads are up 30% but revenue is flat. How do you investigate?", "**Why they ask:** structured diagnosis of a funnel problem.\n\n**Answer:**\n\"I'd walk the funnel stage by stage. More leads but flat revenue usually means lead quality dropped or a later stage broke. I'd segment the new leads by source to see if one channel flooded low-intent leads, check conversion rates at each stage versus before, and look at sales cycle length and average deal size. Often a channel optimized for lead volume brought in people who don't convert. Then I'd recommend shifting toward sources that produce qualified, closing leads, not just more leads.\"\n\nTip: Segment by source and check stage-by-stage conversion, not just the top.", "D", "S", null, {"t":1,"f":["What metric would have caught this earlier?","Tracking lead-to-opportunity or lead-to-close rate by source, not just raw lead count, surfaces quality drops fast."]}],
["Data quality", "How do you handle messy or conflicting marketing data?", "**Why they ask:** real data is never clean.\n\n**Answer:**\n\"I trace it to the source. Common culprits are inconsistent UTM tagging, duplicate records, timezone and attribution-window mismatches between platforms, and bot or internal traffic. I'll standardize naming conventions, agree on a single source of truth, and document the known gaps so numbers are honest about their limits. If two platforms disagree — say ad platform vs analytics — I explain why (different attribution windows and models) rather than pretending one is simply right.\"\n\nTip: Fix at the source; standardize UTMs; be transparent about platform discrepancies.", "D", "M", null, {"f":["Why do an ad platform and web analytics never match exactly?","They use different attribution windows and models and count conversions differently, so some gap is expected — the goal is understanding it, not forcing them equal."]}],
["Communication", "How do you present analysis to non-technical marketers?", "**Why they ask:** influence depends on communication.\n\n**Answer:**\n\"I lead with the 'so what' — the decision or recommendation — then show just enough data to support it, and keep the methodology available but not front and center. I use plain language, one clear chart per point, and I state my confidence honestly, including caveats. The goal is for them to act, so I end with a specific recommendation like 'shift budget from X to Y' rather than leaving them with a wall of numbers to interpret.\"\n\nTip: Recommendation first, supporting data second, methodology on request.", "B", "M", null, {"f":["What do you do when the data contradicts a stakeholder's belief?","I present it neutrally with the evidence, acknowledge the uncertainty, and suggest a small test to settle it rather than arguing."]}],
["Behavioral", "Tell me about an analysis that changed a marketing decision.", "**Why they ask:** evidence of real impact.\n\n**Answer (example):**\n\"I found that a channel getting a large share of budget looked strong on last-touch but was mostly retargeting people who'd already convert. I ran a holdout test and the incremental lift was small. I presented it, we reallocated part of that budget to an upper-funnel channel that was underfunded, and overall acquisition improved for the same spend. It taught the team to question last-touch credit.\"\n\nTip: Show the insight, the test that validated it, and the business outcome.", "D", "S", null, {"f":["How did you get buy-in to cut a 'high-performing' channel's budget?","I didn't cut it blind — I proposed a controlled test first so the decision rested on measured lift, not my opinion."]}],
["Technical", "How do you forecast a marketing metric?", "**Why they ask:** planning and target-setting.\n\n**Answer:**\n\"It depends on the horizon and data. For something with seasonality and history, I'll use a time-series approach that captures trend and seasonal patterns and validate it by backtesting on past periods. For planning, I'll often build a driver-based model — spend by channel times expected conversion and deal size — so leadership can see assumptions and flex them. I always show a range, not a single number, and I'm clear about which assumptions move the forecast most.\"\n\nTip: Match method to data; backtest; present a range with key assumptions.", "D", "S", null, {"f":["Why present a range instead of a point estimate?","A single number implies false precision; a range with assumptions lets leaders plan for better and worse cases and see the risk."]}],
["Closing", "What makes a strong marketing analyst?", "**Why they ask:** self-awareness and role fit.\n\n**Answer:**\n\"Three things: technical skill to get and trust the data, business sense to ask the right question, and communication to turn it into a decision people act on. The trap is being a report factory — technically accurate but ignored. I try to be the person marketers come to before making a bet, because I'll tell them honestly what the data does and doesn't support, including when the answer is 'we don't know yet, let's test.'\"\n\nTip: Technical + business sense + communication, and intellectual honesty.", "B", "E", null, {"f":["What's a weakness you watch for in yourself?","Going too deep into analysis when the team needs a fast, good-enough answer — I try to match the rigor to the stakes of the decision."]}]
]);

// sm-mktanalyst — deepen
QB["sm-mktanalyst"] = (QB["sm-mktanalyst"] || []).concat([
[
"Analysis",
"How do you measure campaign ROI?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Track costs and attributed pipeline and revenue, use control groups where possible and compare to benchmarks.\"\n\nTip: Control groups.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is marketing-sourced pipeline?",
"Opportunities originating from marketing activity."
]
}
],
[
"Dashboards",
"Which dashboards do marketing leaders need?",
"**Why they ask:** reporting.\n\n**Answer:**\n\"Funnel metrics, pipeline by channel, CAC, conversion rates and campaign performance.\"\n\nTip: Funnel.",
"B",
"M",
null,
{
"f": [
"What is CAC?",
"Customer acquisition cost."
]
}
],
[
"Tools",
"Which analytics tools do you use?",
"**Why they ask:** tools.\n\n**Answer:**\n\"SQL, Excel, Google Analytics, BI tools and marketing automation reports.\"\n\nTip: SQL.",
"B",
"E",
null,
{
"f": [
"Why learn SQL?",
"To query data directly and answer questions faster."
]
}
],
[
"Forecasting",
"How do you forecast leads or pipeline?",
"**Why they ask:** forecasting.\n\n**Answer:**\n\"Use historical conversion rates and planned spend by channel, then track actuals.\"\n\nTip: Conversion rates.",
"D",
"M",
null,
{
"f": [
"What is a funnel model?",
"Working backward from revenue targets to required leads."
]
}
]
]);
