// Aircraft Dispatcher (Part 121) — part 2
QB["trn-aircraftdispatch"] = (QB["trn-aircraftdispatch"] || []).concat([
[
"ETOPS",
"At a high level, what is ETOPS and what does it add to planning?",
"**Why they ask:** extended-range operations knowledge.\n\n**Answer:**\n\"ETOPS is extended operations on routes where the aircraft is a long way from a suitable diversion airport, like over oceans. Planning adds adequate en route alternates within the approved diversion time, checking their weather and suitability for the whole window, extra fuel scenarios like an engine-out drift-down or depressurization, and confirming the aircraft and crew are ETOPS-approved. It's more conservative because help is far away.\"\n\nTip: ETOPS requires suitable en route alternates within the diversion time.",
"D",
"S",
null,
{"f":["Why plan for drift-down fuel?","An engine failure forces a lower altitude with higher burn; the fuel must still reach a suitable field."]}
],
[
"Oceanic/Track Systems",
"What's involved when a flight uses oceanic tracks?",
"**Why they ask:** long-haul specifics.\n\n**Answer:**\n\"Oceanic track systems like the North Atlantic Tracks are organized routes published to match the day's winds and traffic flow. I plan the flight onto an appropriate track at an efficient altitude, respecting the required navigation and separation standards and the entry points and times. Coordination and accurate flight planning matter because there's no radar in the traditional sense over the ocean, so the plan and position reporting carry more weight.\"\n\nTip: Pick the track and level that fit the winds and the required standards.",
"D",
"S",
null,
{"f":["Why do tracks change daily?","They're built around the current winds aloft and demand to optimize flow."]}
],
[
"FARs",
"Which regulations govern your work most directly?",
"**Why they ask:** regulatory grounding.\n\n**Answer:**\n\"Part 121 is the operating rule for domestic and flag air carriers and spells out dispatch, operational control, fuel, alternate and weather requirements. Part 65 covers my dispatcher certificate. On top of the regulations, the company's FAA-approved operations specifications and manuals tailor how we apply them. I work to the stricter of the regulation or the company policy, never looser.\"\n\nTip: Part 121 for ops, Part 65 for the certificate, plus company OpSpecs.",
"D",
"M",
null,
{"f":["What are OpSpecs?","Operations specifications — FAA-approved authorizations and limits specific to the carrier."]}
],
[
"Certificate",
"What does it take to hold an aircraft dispatcher certificate?",
"**Why they ask:** credential awareness.\n\n**Answer:**\n\"You earn an FAA aircraft dispatcher certificate by meeting the age and knowledge requirements, completing approved training covering meteorology, navigation, regulations, aircraft systems and flight planning, and passing the knowledge and practical exams. After that, carriers provide their own initial and recurrent training on their aircraft and procedures. It's a licensed, recurrent-training role because the responsibility is real.\"\n\nTip: FAA certificate plus carrier-specific initial and recurrent training.",
"B",
"M",
null,
{"f":["Is recurrent training required?","Yes — carriers run recurrent training to keep dispatchers current."]}
],
[
"Thunderstorms",
"How do you handle a line of thunderstorms across the route?",
"**Why they ask:** a classic operational challenge.\n\n**Answer:**\n\"I plan around it — a route and altitude that keep the aircraft clear of the convection, extra fuel for the deviation and possible holding, and an alternate if the destination is affected. Since storms move and build, I keep watching radar and convective SIGMETs and stay in contact with the crew to update. I'd rather plan a longer path and carry more fuel than send a flight toward a line hoping for a gap.\"\n\nTip: Route around, fuel for deviation and holding, and keep updating.",
"D",
"M",
null,
{"t":1,"f":["Why not plan through an expected gap in the line?","Gaps close fast; planning through convection risks the flight having nowhere to go."]}
],
[
"Icing",
"How does the threat of icing factor into planning?",
"**Why they ask:** a serious performance hazard.\n\n**Answer:**\n\"I look at where icing is forecast — AIRMETs, SIGMETs, PIREPs and the freezing levels with moisture — and plan altitudes and routes to minimize exposure, knowing the aircraft has anti-ice systems but that severe icing is to be avoided. On the ground, if conditions call for deicing, that affects timing and holdover, which I factor into the plan. Climb and descent through icing layers get special attention.\"\n\nTip: Avoid severe icing; plan altitudes around the freezing level and moisture.",
"D",
"S",
null,
{"f":["Why care about ground deicing timing?","Holdover time limits how long after deicing the aircraft can safely take off."]}
],
[
"Volcanic Ash",
"Why is volcanic ash a hard no for routing?",
"**Why they ask:** tests hazard prioritization.\n\n**Answer:**\n\"Volcanic ash can severely damage engines and is abrasive to the airframe and systems — it's a well-known cause of engine flameouts. So I treat ash plumes and forecast ash areas, published through volcanic ash advisories, as airspace to route entirely around, not through or near. There's no 'thread the needle' with ash; the plan avoids it completely.\"\n\nTip: Route completely around ash — no exceptions.",
"D",
"S",
null,
{"f":["What product warns of ash?","Volcanic ash advisories from the volcanic ash advisory centers, plus SIGMETs."]}
],
[
"Communication",
"How do you communicate a plan change to a crew already airborne?",
"**Why they ask:** clarity under time pressure.\n\n**Answer:**\n\"Concisely and unambiguously, usually via datalink messaging or radio patch through the company: what's changed, why, and the recommended action with the supporting data — new weather, the fuel picture, the alternate. I give them what they need to make the decision with me, not vague worry. And since it's joint control, I frame it as a shared decision, confirm they received and understood it, and document the amendment.\"\n\nTip: Clear, data-backed, confirmed, and documented.",
"B",
"M",
null,
{"f":["Why confirm receipt of an amendment?","Because operational control is joint — both must be working off the same plan."]}
],
[
"Irregular Operations",
"How do you manage during a major IROP like a big storm shutting an airport?",
"**Why they ask:** resilience and prioritization.\n\n**Answer:**\n\"I triage across my flights: which are airborne and need immediate divert support, which haven't departed and can be delayed or rerouted, and where the fuel and alternates are getting tight. I prioritize safety first, then coordinate with the operations center on the recovery. It's high-workload, so I stay methodical — handle the most time-critical safety decisions first and don't let the volume push me into a rushed call.\"\n\nTip: Airborne and fuel-critical flights first; stay methodical under volume.",
"D",
"S",
null,
{"t":1,"f":["What's the first thing you protect in an IROP?","Safety of airborne flights — adequate fuel and a suitable place to land."]}
],
[
"Fuel Conservation",
"How do you balance fuel savings against carrying extra?",
"**Why they ask:** cost vs safety judgment.\n\n**Answer:**\n\"Carrying fuel costs fuel, so there's pressure to be efficient, but I never shave below what safety and the conditions call for. I plan accurately — good winds data, realistic routing — so I'm not padding blindly, but when weather, holding risk or a marginal alternate warrant it, I load more and can justify exactly why. Safety sets the floor; efficiency optimizes above it, never below.\"\n\nTip: Plan accurately, but safety sets the fuel floor — never shave it.",
"D",
"M",
null,
{"f":["Does carrying extra fuel have a downside?","Yes — extra weight burns more fuel, so you optimize, but not at the cost of safety margins."]}
],
[
"Payload vs Fuel",
"A flight is weight-limited — you can't carry full fuel and full payload. How do you decide?",
"**Why they ask:** a real trade-off dispatchers face.\n\n**Answer:**\n\"Required fuel is non-negotiable, so safety-required fuel comes first. Then I work with the load and the crew: maybe a tanker-fuel plan isn't possible, so I plan the minimum safe fuel and let commercial decide on payload, or I look at a fuel stop. I present the options and the limits clearly; I don't quietly trim safety fuel to fit more payload. The captain and I have to be comfortable with the fuel aboard.\"\n\nTip: Required fuel first; payload yields to the safe fuel load.",
"D",
"S",
null,
{"t":1,"f":["Would you reduce reserve fuel to add payload?","No — required reserves are a safety minimum, not a lever for payload."]}
],
[
"Equipment Suitability",
"How do you confirm an aircraft is suitable for a planned flight?",
"**Why they ask:** matching tail to mission.\n\n**Answer:**\n\"I check the specific tail's range and performance for the route and conditions, its approved operations like ETOPS or required navigation capability, any MEL items and their restrictions, and that it meets the destination and alternate approach requirements. A route might be fine for one variant and marginal for another at the day's weight and winds, so I plan to the actual aircraft, not a generic one.\"\n\nTip: Plan to the specific tail's performance and approvals.",
"D",
"M",
null,
{"f":["Why does the specific tail matter, not just the type?","MEL items, equipment fit, and performance can vary between individual aircraft."]}
],
[
"Documentation",
"What's in the dispatch release and why keep records?",
"**Why they ask:** legal recordkeeping.\n\n**Answer:**\n\"The release documents the flight: aircraft, route, altitudes, fuel, weather, alternates, and any applicable restrictions, signed by the dispatcher and accepted by the captain. The carrier retains it and the supporting weather and planning data. It's the legal record that the flight was planned and released per the rules, and if anything is questioned later, it shows the basis for every decision. Good records protect everyone.\"\n\nTip: The release is the legal record of a properly planned flight.",
"B",
"M",
null,
{"f":["Who signs off the release?","The dispatcher issues it and the pilot-in-command accepts it — joint control again."]}
],
[
"Human Factors",
"How do you stay sharp across a long, busy shift?",
"**Why they ask:** fatigue and workload management.\n\n**Answer:**\n\"Dispatch is sustained concentration with periodic high-pressure spikes, so I manage my workload — stay ahead on routine releases so I have capacity when weather turns — use checklists and standard procedures so fatigue doesn't cause a miss, and take breaks. I double-check critical numbers like fuel and alternates rather than trusting memory late in a shift. Discipline and good habits are what keep errors out when I'm tired.\"\n\nTip: Stay ahead on routine work to reserve capacity for the spikes.",
"B",
"M",
null,
{"f":["Why rely on checklists even when experienced?","They catch the critical item fatigue or distraction might otherwise skip."]}
],
[
"Coordination",
"Who do you coordinate with besides the flight crew?",
"**Why they ask:** the dispatcher is a hub.\n\n**Answer:**\n\"Maintenance control on MEL and mechanical issues, the operations or system control center on schedule and recovery, meteorology, air traffic flow management on routings and delays, load planning on weight and balance, and station operations on the ground. I'm a coordination hub, pulling the pieces together into a safe, workable plan and keeping everyone aligned, especially when things go sideways.\"\n\nTip: Maintenance, ops center, ATC flow, load planning, weather — you tie it together.",
"B",
"M",
null,
{"f":["Why coordinate with ATC flow management?","To plan around traffic programs, ground stops and reroutes that affect timing and fuel."]}
],
[
"Scenario: Deteriorating Destination",
"Mid-flight the destination forecast drops below minimums with no alternate filed. What now?",
"**Why they ask:** tests joint decision-making.\n\n**Answer:**\n\"I'd immediately reassess: look at updated weather and the trend, identify a suitable alternate now and the fuel to reach it, and contact the crew to amend the dispatch jointly — maybe add an alternate, plan holding if the weather might lift, or divert. I give them the full picture and options rather than a single order, since we share control. The goal is to never let the flight arrive with no safe option, and I act early, not at the last minute.\"\n\nTip: Reassess, find an alternate and fuel, amend jointly — act early.",
"D",
"S",
null,
{"t":1,"f":["Why act early rather than wait to see if weather improves?","So the flight always retains enough fuel to reach a safe alternative."]}
],
[
"Why This Role",
"Why do you want to be an aircraft dispatcher?",
"**Why they ask:** motivation and temperament.\n\n**Answer:**\n\"I'm drawn to a role where careful analysis directly keeps people safe — I like weather, planning, and solving multi-variable problems under real responsibility. The shared operational control appeals to me: I'm a genuine safety partner to the crew, not just support. It rewards being thorough, calm and decisive, and knowing a flight went safely partly because of my plan is a real sense of purpose.\"\n\nTip: Tie analytical work plus real responsibility to safety outcomes.",
"B",
"M",
null,
{"f":["What trait matters most in dispatch?","Thoroughness paired with calm decision-making when conditions change."]}
]
]);
