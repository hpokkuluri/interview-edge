// hr-peopleanalytics — generated from src/hr-peopleanalytics-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// People Analytics Manager. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["hr-peopleanalytics"] = (QB["hr-peopleanalytics"] || []).concat([
["Role", "What does a people analytics manager do, and why does it matter?", "**Why they ask:** the opener to see if you frame analytics as decision support, not just reporting.\n\n**Answer:**\n\"People analytics uses workforce data to help leaders make better decisions about hiring, retention, performance and organizational design. Day to day that means building the metrics and dashboards HR and executives rely on, but the real value is answering questions — why is attrition spiking in this group, is our hiring process fair and effective, what actually drives engagement. I translate messy HR data into insight leaders can act on, and I push the function from gut-feel decisions toward evidence. It matters because people are usually the biggest cost and the biggest driver of results, and most HR decisions have historically been made without data.\"\n\nTip: Frame it as evidence-based decision support for people decisions, not just HR reporting.", "B", "M", null, {"t":1,"f":["What separates analytics from standard HR reporting?","Reporting tells you what happened; analytics explains why and informs a decision — the goal is action, not a dashboard."]}],
["Metrics", "What are the core workforce metrics you'd track, and what do they tell you?", "**Why they ask:** fluency in the standard metrics is table stakes.\n\n**Answer:**\n\"The staples are headcount and its movement, turnover broken into voluntary versus involuntary and regrettable versus not, time-to-fill and quality of hire for recruiting, internal mobility and promotion rates, span of control, and engagement scores. Each answers a question: regrettable voluntary attrition in a critical team is a retention alarm; a long time-to-fill with low quality of hire signals a sourcing problem. I always look at them segmented — an overall 12% turnover can hide 30% in one function. And I pair lagging metrics like turnover with leading ones like engagement or manager quality so I can act before people leave, not after.\"\n\nTip: Know the staples, always segment them, and pair lagging metrics with leading indicators.", "D", "S", null, {"t":1,"f":["Why distinguish regrettable from non-regrettable attrition?","Because losing high performers you wanted to keep is a real problem, while planned or low-performer exits may be healthy — the blended number hides both."]}],
["Attrition", "How would you build a model to predict and reduce attrition?", "**Why they ask:** attrition modeling is a flagship people-analytics use case.\n\n**Answer:**\n\"I'd start with the business question — who's at risk and why — and assemble features that plausibly relate: tenure, time since last promotion or pay change, manager, compensation versus market, engagement, commute, role. I'd build a model, often a classification model, to flag higher-risk groups, but I'd lead with interpretability over raw accuracy because leaders need to know the drivers, not just a score. The output isn't 'fire a prediction at a manager'; it's 'these conditions correlate with leaving, here's what we can change.' I'd validate it holds up out of sample and watch for ethical pitfalls — using a risk score to disadvantage someone would be both wrong and self-fulfilling.\"\n\nTip: Prioritize interpretable drivers over black-box accuracy, and use it to change conditions, not to label individuals.", "D", "S", null, {"t":1,"f":["Why favor interpretability over accuracy here?","Because leaders need to know which levers to pull; a highly accurate black box that can't explain drivers doesn't change any decision."]}],
["Causation", "Correlation vs. causation — give an example of how this trips people up in HR data.", "**Why they ask:** causal reasoning is where people analytics earns or loses credibility.\n\n**Answer:**\n\"A classic one: data shows employees who attend training stay longer, so someone concludes training reduces attrition and wants to mandate it. But it may be that already-engaged, committed people choose to attend training — the training didn't cause retention, a third factor drove both. If you mandated it based on that correlation, you'd waste money and see no effect. The fix is to be skeptical of simple correlations, look for confounders, and where it matters design something closer to an experiment — a pilot with a comparison group — before claiming a lever works. Honest analytics means saying 'this is correlation, not proof of cause.'\"\n\nTip: Watch for confounders, label correlation honestly, and test causal claims with a pilot or comparison group.", "D", "S", null, {"t":1,"f":["How would you test whether training actually causes retention?","Run it as a pilot with a comparable control group, or compare outcomes for similar employees who did and didn't attend."]}],
["Engagement", "How do you measure and act on employee engagement?", "**Why they ask:** engagement work is a core deliverable and often done badly.\n\n**Answer:**\n\"I measure it through surveys — a periodic census plus lighter pulse checks — using validated questions rather than a homemade list, and I segment the results by team, tenure and manager because the average hides everything. The hard part isn't measuring, it's acting: a survey with no visible follow-up actually lowers trust and lowers future response rates. So I help leaders focus on a couple of high-impact drivers for their group and actually change something, then measure whether it moved. I also protect confidentiality carefully — if people don't trust that their answers are anonymous and aggregated, the data is garbage.\"\n\nTip: Use validated, segmented surveys, close the loop with real action, and protect confidentiality or the data is worthless.", "D", "M", null, {"f":["What happens if you survey but never act on it?","Trust and response rates fall — people conclude it's theater, so you end up worse off than not asking."]}],
["Stakeholders", "How do you present analytics to executives who aren't data people?", "**Why they ask:** translation to non-technical leaders is make-or-break for impact.\n\n**Answer:**\n\"I lead with the decision and the 'so what,' not the methodology. Executives want to know what's happening, why it matters to the business, and what to do — so I start there and keep the statistics in the appendix. I translate into their language: tie regrettable attrition to the cost of replacing those people and the project risk, not just a percentage. I use clear visuals over dense tables, give a confident but honest read of what the data does and doesn't show, and bring a recommendation. The goal is a decision, so I earn trust by being accurate, plain-spoken about uncertainty, and relentlessly focused on what they can act on.\"\n\nTip: Lead with the decision and business impact; keep methodology in the appendix and bring a recommendation.", "B", "M", null, {"t":1,"f":["What's a common mistake analysts make presenting to execs?","Leading with method and detail instead of the insight and recommendation — burying the 'so what' loses the room."]}],
["Data quality", "HR data is famously messy. How do you handle data quality?", "**Why they ask:** garbage in, garbage out — and HR systems are notorious.\n\n**Answer:**\n\"I treat data quality as job one, because a confident analysis on bad data is worse than none. HR data is scattered across the HRIS, ATS, payroll and performance systems with inconsistent definitions — 'manager' or 'termination date' can mean different things in each. I invest in clean, agreed definitions and a reliable pipeline, validate against known totals, and profile for gaps and outliers before analyzing. When data is thin or suspect, I say so and scope the conclusion accordingly rather than overreaching. I also work upstream with the teams entering data, since a lot of quality problems are really process problems at the source.\"\n\nTip: Agree definitions, validate and profile before analyzing, and fix quality upstream at the source.", "B", "M", null, {"f":["Why is one clean definition of a metric so important?","Because if 'attrition' or 'manager' means different things in different systems, numbers won't reconcile and leaders lose trust in all of it."]}],
["Ethics", "What are the ethical and privacy considerations in people analytics?", "**Why they ask:** this field touches sensitive personal data and misuse is a real risk.\n\n**Answer:**\n\"This data is about real people, so ethics isn't optional. I follow privacy law and company policy on what we can collect and use, minimize to what's necessary for a legitimate question, and aggregate and anonymize wherever possible — individual surveillance erodes trust fast. I'm especially careful with anything that could enable discrimination: a model is only as fair as its data, and workforce data can encode historical bias, so I'd test for disparate impact before anything touches a people decision. And I'm transparent with employees about what's collected and why. The test I use: would employees feel this was fair if they saw exactly how we use their data?\"\n\nTip: Minimize and aggregate, guard against bias and disparate impact, follow privacy law, and stay transparent.", "D", "S", null, {"t":1,"f":["How do you check a people model for bias?","Test its outputs for disparate impact across protected groups before it informs any decision, and remember biased history produces biased models."]}],
["Scenario", "A VP insists a team's low performance is a 'bad hires' problem. The data disagrees. What do you do?", "**Why they ask:** tests intellectual honesty and the ability to challenge leadership with evidence.\n\n**Answer:**\n\"I'd present what the data actually shows, respectfully and without ego. If the numbers point to something else — say the team has high turnover driven by one manager, or they're understaffed, or the hiring bar is fine but onboarding is weak — I'd lay that out with the evidence and acknowledge the limits honestly. I wouldn't bend the analysis to confirm the VP's belief, because the whole value of the function is credibility. But I'd be collaborative, not combative: frame it as 'the data suggests the lever is here, let's look together,' and propose a way to test it. Telling leaders what they want to hear destroys the function's reason to exist.\"\n\nTip: Present the honest evidence respectfully, propose a way to test it, and never bend the analysis to confirm a belief.", "D", "S", null, {"f":["Why is bending analysis to please a leader so damaging here?","Because credibility is the function's only asset — once people suspect you shade the numbers, no analysis is trusted again."]}],
["DEI", "How is analytics used to support diversity and inclusion, and what are the traps?", "**Why they ask:** DEI measurement is a common and sensitive application.\n\n**Answer:**\n\"Analytics can show where representation drops off in the funnel — sourcing, screening, promotion, exit — so the organization can find and fix the actual leak rather than guessing. You can look at pay equity, promotion rates and attrition across groups to surface gaps. The traps are real: small sample sizes make any one cut noisy, so I'm careful not to over-interpret; privacy and legal rules constrain what you can analyze and how; and the point is understanding and improving systems, not labeling people. I'd present these findings soberly, focused on where processes may create inequity and what to change, with appropriate rigor and sensitivity.\"\n\nTip: Map where representation drops across the funnel; respect small samples, privacy and legal limits, and focus on fixing systems.", "D", "S", null, {"f":["Why is sample size a special concern in DEI analytics?","Because small groups make metrics noisy and individuals potentially identifiable — one or two moves can swing a percentage and mislead."]}],
["Tools", "What's in your technical toolkit for people analytics?", "**Why they ask:** they want to gauge hands-on capability without fetishizing tools.\n\n**Answer:**\n\"For most work, strong spreadsheet and SQL skills plus a BI tool like Tableau or Power BI cover the reporting and dashboards. For deeper analysis — predictive modeling, statistical testing — I use a language like Python or R. I know the HR systems the data comes from, an HRIS like Workday and an ATS, because understanding the source matters as much as the stats. But I lead with the question, then pick the lightest tool that answers it well; a clear SQL query and a good chart often beat an elaborate model. The craft is in framing the question, cleaning the data, and communicating the answer, not in the tool list.\"\n\nTip: SQL, spreadsheets and BI for the bulk; Python/R for deeper modeling — but question first, lightest tool that answers it.", "B", "M", null, {"f":["Why not reach for a complex model by default?","Because a clear query and a good chart often answer the question faster and more credibly than a model nobody can interpret."]}],
["Value", "How do you prove the ROI of the people analytics function itself?", "**Why they ask:** the function has to justify its own existence with business impact.\n\n**Answer:**\n\"I tie the work to decisions and dollars. If attrition analysis helped a team cut regrettable turnover, I'd quantify the saved replacement and ramp cost. If a hiring-funnel insight improved quality of hire or reduced time-to-fill, I'd estimate the productivity and cost impact. I focus the roadmap on the questions leaders actually care about so the output drives real decisions, and I track a few wins where analytics changed an action and the action paid off. Honestly, some value is indirect and I won't overclaim precise causation — but a handful of concrete, credible impact stories backed by numbers is what keeps the function funded and trusted.\"\n\nTip: Connect insights to decisions and quantify the saved cost or gained productivity — a few credible impact stories.", "B", "M", null, {"f":["What's the risk of overclaiming precise ROI?","It invites challenge and erodes trust — better to be honest about indirect value than to manufacture a false attribution."]}],
["Closing", "Why people analytics, and what makes someone great at it?", "**Why they ask:** motivation and fit for a role that blends data skill with HR judgment.\n\n**Answer:**\n\"I like sitting at the intersection of data and people — using evidence to make decisions that affect real careers better and fairer. What makes someone great is a blend: genuine analytical and statistical rigor, business and HR domain understanding so you ask the right questions, the communication skill to turn analysis into a decision, and a strong ethical compass because this data is personal and powerful. You also need the honesty to tell leaders inconvenient truths. It's rare to combine the technical and the human, and that's exactly what I enjoy about the work.\"\n\nTip: Analytical rigor, HR domain sense, communication, and a strong ethical compass — plus the honesty to tell hard truths.", "B", "M", null, {"f":["What's an underrated skill for this role?","Business judgment — knowing which question actually matters to leaders, so the analysis changes a decision instead of decorating a dashboard."]}]
]);

// hr-peopleanalytics — deepen
QB["hr-peopleanalytics"] = (QB["hr-peopleanalytics"] || []).concat([
[
"Attrition",
"How would you build an attrition analysis?",
"**Why they ask:** core analytics.\n\n**Answer:**\n\"Define attrition clearly — voluntary versus involuntary, regretted or not — calculate rates by team, tenure, manager and pay band, look for drivers with statistical models, and present findings with actions, not just charts.\"\n\nTip: Define it first.",
"D",
"M",
null,
{
"t": 1,
"f": [
"Which factors often predict attrition?",
"Manager changes, pay compared to market, promotion gaps and engagement scores."
]
}
],
[
"Data Privacy",
"How do you protect employee data in analytics?",
"**Why they ask:** ethics and privacy.\n\n**Answer:**\n\"Use only needed data, aggregate results, apply minimum group sizes to avoid identifying people, control access, and follow privacy laws and company policy.\"\n\nTip: Minimum group sizes.",
"B",
"M",
null,
{
"f": [
"What is a minimum reporting threshold?",
"Not showing results for groups smaller than, say, five people."
]
}
],
[
"Pay Equity",
"How do you run a pay equity analysis?",
"**Why they ask:** compensation analytics.\n\n**Answer:**\n\"Group comparable roles, use regression controlling for legitimate factors like level, location and performance, identify unexplained gaps by gender or race, and work with legal and HR on remediation.\"\n\nTip: Work with legal.",
"D",
"S",
null,
{
"f": [
"Why involve legal?",
"To protect privilege and handle sensitive findings properly."
]
}
],
[
"Dashboards",
"Which HR metrics belong on an executive dashboard?",
"**Why they ask:** reporting.\n\n**Answer:**\n\"Headcount and growth, attrition and regretted attrition, time to fill, diversity representation, engagement, internal mobility and labor cost.\"\n\nTip: Keep it short.",
"B",
"M",
null,
{
"f": [
"What is internal mobility rate?",
"The share of roles filled by internal candidates."
]
}
],
[
"Tools",
"Which tools do you use?",
"**Why they ask:** technical skills.\n\n**Answer:**\n\"SQL, Python or R for analysis, HRIS data like Workday, BI tools like Tableau or Power BI, and survey platforms. Clean HR data is often the biggest challenge.\"\n\nTip: Data cleanliness.",
"B",
"E",
null,
{
"f": [
"What makes HR data messy?",
"Inconsistent job codes, org changes and manual entries."
]
}
],
[
"Storytelling",
"How do you get leaders to act on people data?",
"**Why they ask:** influence.\n\n**Answer:**\n\"Start with the business question, show a clear insight and its cost, recommend actions, and follow up on results.\"\n\nTip: Insight plus action.",
"B",
"M",
null,
{
"f": [
"Give an example of a recommendation.",
"Targeted retention for high performers in a team with rising attrition."
]
}
]
]);
