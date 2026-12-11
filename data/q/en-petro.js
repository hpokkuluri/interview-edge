// en-petro — generated from src/en-petro-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Petroleum Engineer. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["en-petro"] = (QB["en-petro"] || []).concat([
["Role", "What does a petroleum engineer do, and what are the main disciplines?", "**Why they ask:** they want to see you understand the breadth of the field.\n\n**Answer:**\n\"Petroleum engineers design and optimize the recovery of oil and gas from reservoirs. The field splits roughly into three disciplines: reservoir engineering, which studies how fluids move through the rock and estimates how much can be recovered; drilling engineering, which plans and executes wells safely and economically; and production engineering, which optimizes how wells and surface facilities produce over their life. There's a lot of overlap, and the common thread is maximizing economic recovery safely, balancing subsurface physics against cost, risk, and increasingly environmental impact.\"\n\nTip: Reservoir, drilling, and production — all aimed at safe, economic recovery.", "B", "E", null, {"t":1,"f":["Which discipline interests you most and why?","Pick one — reservoir, drilling, or production — and tie it to what draws you, e.g. the subsurface modeling in reservoir or the real-time problem-solving in drilling."]}],
["Reservoir", "What drives oil and gas to flow to a wellbore?", "**Why they ask:** reservoir drive mechanisms are foundational.\n\n**Answer:**\n\"Reservoirs produce because of a pressure difference between the reservoir and the wellbore, and natural energy — the 'drive mechanism' — pushes fluids toward the well. The main ones are solution gas drive, where gas coming out of solution expands and pushes oil; gas cap drive, where an overlying gas cap expands; water drive, where an aquifer pushes up from below; and gravity drainage. Water drive and gas cap drive generally give higher recovery than solution gas drive, which depletes quickly. Identifying the drive mechanism early shapes how you develop and manage the field.\"\n\nTip: Pressure plus a natural drive — water and gas-cap drives recover more than solution-gas drive.", "D", "M", null, {"t":1,"f":["Why does solution gas drive give lower recovery?","Reservoir pressure drops quickly as gas comes out of solution and is produced, so without pressure support recovery factors are often only around 5–30% without intervention."]}],
["Recovery", "What's the difference between primary, secondary, and tertiary recovery?", "**Why they ask:** understanding recovery stages is core reservoir knowledge.\n\n**Answer:**\n\"Primary recovery uses the reservoir's natural energy — the drive mechanisms — and typically recovers a modest fraction of the oil in place. Secondary recovery adds energy to maintain pressure and sweep oil toward producers, most commonly waterflooding or gas injection. Tertiary, or enhanced oil recovery, changes the fluid properties or rock interactions to mobilize oil that waterflooding leaves behind — thermal methods like steam, chemical floods, or CO2 injection. Each stage costs more per barrel, so you pursue it when the incremental recovery justifies the economics.\"\n\nTip: Primary (natural energy), secondary (pressure support/sweep), tertiary (EOR to mobilize trapped oil).", "D", "M", null, {"t":1,"f":["Why can't you recover most of the oil with primary and secondary methods?","Capillary forces trap residual oil in the pore spaces; EOR methods target that trapped oil by altering viscosity, interfacial tension, or wettability."]}],
["Drilling", "At a high level, how is a well drilled and completed?", "**Why they ask:** a production or reservoir engineer still needs to understand drilling basics.\n\n**Answer:**\n\"You drill in sections, each with a smaller bit, and run and cement steel casing to isolate formations and protect groundwater before drilling deeper. Drilling fluid, or mud, cools the bit, carries cuttings up, and — critically — provides hydrostatic pressure to keep formation fluids from flowing in uncontrolled. Once at target depth, you complete the well: run production casing or a liner, perforate the pay zone, and install the tubing and wellhead. In low-permeability rock you often hydraulically fracture the formation to create flow paths. Then the well is brought on production.\"\n\nTip: Drill and case in sections, control pressure with mud, then complete and perforate the pay zone.", "D", "M", null, {"f":["What is the primary purpose of drilling mud's weight?","To provide hydrostatic pressure that balances formation pressure and prevents an influx of formation fluids — the first line of well control."]}],
["Well control", "What is a kick and how is well control maintained?", "**Why they ask:** well control is the single most safety-critical topic in drilling.\n\n**Answer:**\n\"A kick is an unplanned influx of formation fluid into the wellbore, which happens when formation pressure exceeds the mud's hydrostatic pressure — if not controlled, it can escalate to a blowout. The primary barrier is correct mud weight keeping the well balanced. The secondary barrier is the blowout preventer, which can seal the well so you can circulate the kick out and increase mud weight. Crews monitor for warning signs like pit gain or a flow increase and are trained to shut in the well fast. Well control is non-negotiable — it's the lesson of every major blowout.\"\n\nTip: Kick = influx when formation pressure beats mud weight; mud is the primary barrier, the BOP the secondary.", "D", "S", null, {"t":1,"f":["What are early warning signs of a kick?","A gain in pit volume, an increase in flow out with the pumps steady, a drilling break, or the well flowing when pumps are off."]}],
["Production", "How do you optimize an oil well's production over its life?", "**Why they ask:** production engineering is about keeping wells producing economically.\n\n**Answer:**\n\"Early on, many wells flow naturally, but as reservoir pressure declines you add artificial lift — rod pumps, ESPs, gas lift — matched to the well's rate, depth, and fluid. I manage the inflow and outflow together: nodal analysis helps find where the well is constrained, whether in the reservoir, the tubing, or at surface. I watch for problems like scale, paraffin, sand, or water breakthrough and treat them before they kill the well. The goal is to maximize economic production while managing decline, water handling, and operating cost.\"\n\nTip: Add artificial lift as pressure declines; use nodal analysis and manage scale, sand, and water.", "D", "S", null, {"f":["What is nodal analysis used for?","It models the pressure drop from the reservoir through the wellbore to surface to find the production bottleneck and predict how changes affect the well's rate."]}],
["Decline", "What is a decline curve and how is it used?", "**Why they ask:** decline curve analysis underpins forecasting and reserves.\n\n**Answer:**\n\"A decline curve plots a well's production rate over time, which typically falls as the reservoir depletes. By fitting the observed decline — exponential, hyperbolic, or harmonic — you forecast future production and estimate the remaining recoverable volume, or estimated ultimate recovery. It's a practical, data-driven tool that complements reservoir simulation. The caution is that it assumes conditions stay similar to the past, so a change in operations, like adding lift or a workover, breaks the trend and you have to re-evaluate. It's foundational for both forecasting and reserves estimation.\"\n\nTip: Fit the historical rate decline to forecast production and estimate ultimate recovery.", "D", "S", null, {"f":["What's a limitation of decline curve analysis?","It extrapolates past behavior, so it's unreliable if operating conditions change or for new wells with little production history."]}],
["Economics", "How do you evaluate whether a well or project is economically worthwhile?", "**Why they ask:** petroleum engineering decisions are ultimately economic.\n\n**Answer:**\n\"I build a cash flow from the production forecast, expected prices, operating costs, capital costs, and taxes or royalties, then look at net present value, internal rate of return, and payout time. Because commodity prices and recovery are uncertain, I run sensitivities and sometimes probabilistic cases rather than trusting a single number — a project that only works at high prices is risky. I also weigh it against other opportunities for the same capital. The best technical plan isn't worth pursuing if it doesn't earn an adequate return given the risk, so engineering and economics go hand in hand.\"\n\nTip: NPV, IRR, and payout from a risked cash flow — stress-test against price and recovery uncertainty.", "D", "S", null, {"t":1,"f":["Why run price sensitivities on an oil project?","Oil and gas prices are volatile and outside your control, so you need to know whether the project survives a downturn, not just whether it works at today's price."]}],
["HSE", "How do you approach safety and environmental responsibility in this industry?", "**Why they ask:** oil and gas is high-hazard, and HSE culture is scrutinized heavily.\n\n**Answer:**\n\"Safety comes first, genuinely — this industry has high-consequence hazards, and the big disasters trace back to cutting corners or ignoring warning signs. I follow and enforce procedures, respect barriers like well control and process safety, and support a culture where anyone can stop the job if something's unsafe without fear. On the environmental side I take spill prevention, emissions, water handling, and well integrity seriously, both because it's required and because it's right. I'd rather lose time or money than take a shortcut that risks people or the environment — that judgment defines a professional engineer here.\"\n\nTip: Safety first, respect barriers, support stop-work authority, and take environmental impact seriously.", "B", "S", null, {"t":1,"f":["What does 'stop-work authority' mean?","Any worker can halt an operation they believe is unsafe, no matter their rank, without blame — a cornerstone of a strong safety culture."]}],
["Data", "How do you use data and modeling in reservoir or production work?", "**Why they ask:** modern petroleum engineering is increasingly data-driven.\n\n**Answer:**\n\"I integrate many data sources — well logs, core, pressure and production data, seismic — into models, whether a reservoir simulation, a material balance, or a nodal model, to understand the system and test scenarios before spending money in the field. Simulation lets me compare development options, like well spacing or injection schemes. But I treat models as decision tools, not truth: they're only as good as the data and assumptions, so I history-match them to actual performance and update them as new data comes in. Combining engineering judgment with data beats either alone.\"\n\nTip: Integrate logs, pressure, and production into models; history-match and treat models as decision tools.", "D", "S", null, {"f":["Why history-match a reservoir model?","Matching the model to actual production and pressure history validates its assumptions and makes its forecasts far more credible before you base decisions on it."]}],
["Energy transition", "How do you see the role of petroleum engineering amid the energy transition?", "**Why they ask:** they want a realistic, thoughtful view, not a defensive or naive one.\n\n**Answer:**\n\"Oil and gas will be part of the energy mix for years, so producing it as safely, efficiently, and cleanly as possible matters — reducing emissions, methane leaks, and flaring, and improving efficiency. At the same time, the skills petroleum engineers have — subsurface modeling, drilling, fluid flow — transfer directly to growing areas like carbon capture and storage, geothermal, and hydrogen storage. I try to stay technically strong and adaptable rather than assume the industry stays static. I think the field is evolving, not disappearing, and engineers who embrace lower-carbon work will have plenty to do.\"\n\nTip: Produce cleaner today; subsurface skills transfer to CCS, geothermal, and hydrogen.", "B", "S", null, {"f":["How do petroleum skills transfer to carbon capture and storage?","Characterizing reservoirs, modeling fluid flow, drilling and well integrity are exactly what's needed to inject and permanently store CO2 underground."]}],
["Behavioral", "Tell me about a time you solved a difficult technical problem in the field or on a project.", "**Why they ask:** they want evidence of practical problem-solving, not just theory.\n\n**Answer (example):**\n\"A well's production dropped off sharply and the obvious assumption was reservoir depletion. Rather than accept that, I pulled the production and pressure data and ran the diagnostics, which pointed to scale buildup restricting flow, not the reservoir. We did a targeted chemical treatment and the well recovered most of its rate at a fraction of the cost of a workover. The lesson was to diagnose from the data before jumping to the expensive conclusion — the easy explanation isn't always right, and good engineering saved real money.\"\n\nTip: Show data-driven diagnosis that avoided a costly wrong assumption.", "D", "M", null, {"f":["Why not just assume it was reservoir decline and move on?","Acting on an unverified assumption would have meant either abandoning a good well or an expensive unnecessary workover — the data revealed a cheap fix instead."]}]
]);

// en-petro — deepen
QB["en-petro"] = (QB["en-petro"] || []).concat([
[
"Reservoir",
"What do petroleum engineers do in reservoir management?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Estimate reserves, model fluid flow, design development plans and recovery methods, and monitor production to optimize recovery.\"\n\nTip: Reserves.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is recovery factor?",
"The share of oil or gas in place that can be produced."
]
}
],
[
"Drilling",
"What are key drilling risks?",
"**Why they ask:** safety.\n\n**Answer:**\n\"Well control and kicks, stuck pipe, lost circulation and wellbore instability, managed with mud weight, blowout preventers and monitoring.\"\n\nTip: Well control.",
"D",
"M",
null,
{
"f": [
"What is a kick?",
"An influx of formation fluid into the wellbore."
]
}
],
[
"Production",
"How do you improve production from a declining well?",
"**Why they ask:** optimization.\n\n**Answer:**\n\"Analyze decline, consider artificial lift, stimulation like acidizing or fracturing, and fix mechanical issues.\"\n\nTip: Artificial lift.",
"D",
"M",
null,
{
"f": [
"What are artificial lift methods?",
"Rod pumps, ESPs and gas lift."
]
}
],
[
"Energy Transition",
"How do petroleum engineering skills apply to the energy transition?",
"**Why they ask:** future.\n\n**Answer:**\n\"Carbon capture and storage, geothermal and hydrogen storage use reservoir and drilling knowledge.\"\n\nTip: CCS.",
"B",
"M",
null,
{
"f": [
"What is CCS?",
"Capturing CO2 and storing it underground."
]
}
]
]);
