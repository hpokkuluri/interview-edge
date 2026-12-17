// trn-aircraftdispatch — generated from src/trn-aircraftdispatch-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Aircraft Dispatcher (Part 121). Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t, f:[fq,fa] }]
QB["trn-aircraftdispatch"] = (QB["trn-aircraftdispatch"] || []).concat([
[
"Role Overview",
"What does an aircraft dispatcher do under Part 121?",
"**Why they ask:** they want you to understand the gravity of the role.\n\n**Answer:**\n\"At a Part 121 air carrier I plan and release flights: I analyze weather, pick a route and altitude, calculate the fuel, check the aircraft and airports, and jointly with the captain I'm responsible for the operational control of that flight. I'm licensed by the FAA, and I monitor the flight from before pushback to arrival, ready to amend the plan if conditions change. The captain and I share authority for the safe conduct of the flight.\"\n\nTip: Stress shared operational control with the captain — that's the defining feature.",
"B",
"M",
null,
{"t":1,"f":["Who shares responsibility for the flight?","The dispatcher and the pilot-in-command jointly hold operational control under Part 121."]}
],
[
"Operational Control",
"Explain joint responsibility between the dispatcher and the captain.",
"**Why they ask:** the legal heart of Part 121 dispatch.\n\n**Answer:**\n\"Under Part 121 domestic rules, neither the dispatcher nor the captain can legally dispatch or continue a flight the other believes is unsafe — it takes both to go. I provide the plan and the information; the captain has final authority on the actual conduct of the flight. If I see weather or a problem developing, I can and must initiate an amendment or recommend diverting. It's a deliberate two-person check on every flight.\"\n\nTip: It takes both to go; either one can stop a flight.",
"D",
"S",
null,
{"t":1,"f":["Can a captain depart against the dispatcher's judgment?","No — under Part 121 both must concur that the flight can be conducted safely."]}
],
[
"Flight Planning",
"Walk me through building a flight plan.",
"**Why they ask:** the core daily task.\n\n**Answer:**\n\"I review the weather along the route and at the airports, choose a route and altitude balancing winds, turbulence, weather and airspace, then compute the fuel: trip fuel plus taxi, contingency, alternate and final reserve, plus any extra for known holding or weather. I verify the aircraft's performance, weight and balance limits, NOTAMs, and that departure, destination and alternates are legal, then I produce the release for the captain.\"\n\nTip: Route, altitude, fuel, performance, legality — then release.",
"D",
"M",
null,
{"t":1,"f":["What's the lowest-fuel route not always chosen?","If it routes through bad weather or turbulence, a slightly longer smoother route is better."]}
],
[
"Fuel Planning",
"What are the components of required fuel?",
"**Why they ask:** fuel is a safety and legal essential.\n\n**Answer:**\n\"Taxi fuel, trip fuel to the destination, contingency fuel for the unexpected, fuel to fly to the alternate when one is required, and a final reserve to hold for a set time. On top of that I add fuel for anything known — holding, weather, a longer expected routing, or a known approach. I never plan to the bare legal minimum if conditions suggest I'll need more; the captain can always ask for extra and I justify what I load.\"\n\nTip: Taxi, trip, contingency, alternate, reserve — plus known extras.",
"D",
"M",
null,
{"t":1,"f":["Why carry contingency fuel?","To cover unforeseen factors like winds worse than forecast or a reroute."]}
],
[
"Alternates",
"When is an alternate airport required, and how do you choose one?",
"**Why they ask:** a key regulatory decision.\n\n**Answer:**\n\"In general, if the destination weather within the arrival window is below defined ceiling and visibility criteria, I must file an alternate — the common rule of thumb people cite is the 'one-two-three' concept around a window and minimums. I choose an alternate that will have weather at or above its required alternate minimums, is suitable for the aircraft, has the services needed, and is reachable with the fuel aboard. Sometimes conditions require two alternates.\"\n\nTip: Marginal destination weather drives the alternate requirement.",
"D",
"S",
null,
{"t":1,"f":["What makes an airport unsuitable as an alternate?","Forecast weather below its alternate minimums, or inadequate runway/services for the aircraft."]}
],
[
"Weather: METAR",
"How do you use a METAR?",
"**Why they ask:** weather literacy is fundamental.\n\n**Answer:**\n\"A METAR is the current observed surface weather at an airport — wind, visibility, present weather, cloud layers and ceiling, temperature and dew point, and altimeter. I read it to know what's happening right now at departure, destination and alternates, and I compare it with the forecast. The ceiling and visibility especially drive whether an airport is legal for approach and whether I need an alternate.\"\n\nTip: METAR = observed now; ceiling and visibility are what you watch.",
"B",
"M",
null,
{"f":["What is a TAF versus a METAR?","A TAF is a forecast for the airport over a period; a METAR is the current observation."]}
],
[
"Weather: TAF",
"How does the TAF shape your planning?",
"**Why they ask:** forecasts drive legality at arrival.\n\n**Answer:**\n\"The TAF is the terminal forecast, and since the airplane arrives in the future, the forecast for the arrival window is what determines whether the destination is legal and whether I need an alternate — not just the current METAR. I read the forecast change groups carefully, because a TEMPO or a BECMG bringing the ceiling down during my arrival window can turn a no-alternate plan into one that needs an alternate and more fuel.\"\n\nTip: Plan arrival legality off the TAF for the arrival window.",
"D",
"M",
null,
{"f":["Why does a TEMPO group matter?","It signals temporary conditions that could drop you below minimums during arrival."]}
],
[
"Hazardous Weather",
"What hazardous weather products and phenomena do you watch?",
"**Why they ask:** avoiding dangerous conditions is central.\n\n**Answer:**\n\"Convective SIGMETs and SIGMETs for thunderstorms, severe turbulence and icing; AIRMETs for less severe but widespread conditions; PIREPs from aircraft actually in the air; and products for things like volcanic ash. I route around convection and significant turbulence and icing, plan altitudes to avoid them, and keep watching because thunderstorms especially develop and move fast. Avoidance up front beats reacting in the air.\"\n\nTip: SIGMETs and convective SIGMETs for the serious stuff; PIREPs for reality.",
"D",
"S",
null,
{"f":["Why value PIREPs?","They're real reports from aircraft, confirming or updating forecast conditions."]}
],
[
"Winds Aloft",
"How do winds aloft affect your altitude and route choice?",
"**Why they ask:** efficiency and time planning.\n\n**Answer:**\n\"Winds aloft change the groundspeed and fuel burn a lot, so I pick altitudes and routes that take advantage of a tailwind or minimize a headwind while staying clear of turbulence. Eastbound you often ride the jet stream; westbound you may go lower or offset to dodge a strong headwind. I balance the fuel and time savings against ride quality and the aircraft's optimum altitude for its weight.\"\n\nTip: Chase tailwinds, dodge headwinds — within ride and performance limits.",
"D",
"M",
null,
{"f":["Why might you not climb to the most efficient altitude?","Turbulence, a headwind that's stronger up high, or the aircraft's weight limiting its ceiling."]}
],
[
"NOTAMs",
"Why do NOTAMs matter in dispatch?",
"**Why they ask:** a legal and safety check.\n\n**Answer:**\n\"NOTAMs tell me about changes to airports and airspace — a closed runway, an out-of-service approach aid, construction, lighting outages, or temporary flight restrictions. Any of these can make an airport unsuitable or change the usable runway length and approaches I planned on. I review them for departure, destination and alternates every release, because a planned runway being closed can invalidate the whole plan.\"\n\nTip: NOTAMs can close the runway or approach you planned on — always check.",
"B",
"M",
null,
{"t":1,"f":["Give an example that would change your plan.","A destination's only ILS out of service when the weather needs it would force an alternate or hold."]}
],
[
"Weight and Balance",
"What's the dispatcher's role in weight and balance?",
"**Why they ask:** performance and legality.\n\n**Answer:**\n\"I make sure the planned flight stays within the aircraft's weight limits — takeoff, landing and zero-fuel weight — and that the loading keeps the center of gravity in limits, working with load planning. Weight affects takeoff performance, fuel burn and the aircraft's ceiling. If a flight is weight-limited for a short or obstacle-affected runway or hot-and-high conditions, I plan for that, which can mean restricting payload or fuel.\"\n\nTip: Stay within weight and CG limits; weight drives performance.",
"D",
"M",
null,
{"f":["What is zero-fuel weight?","The aircraft weight with payload but no usable fuel — a structural limit."]}
],
[
"Runway Performance",
"How do runway length, slope and conditions factor into your planning?",
"**Why they ask:** takeoff and landing safety.\n\n**Answer:**\n\"I confirm the runway available supports a legal, safe takeoff and landing at the planned weight for the conditions — a short runway, high elevation, high temperature, obstacles, or a wet or contaminated surface all reduce performance and may limit weight. A contaminated runway lengthens stopping distance. If performance is tight, I may limit payload or fuel, or plan a different runway or airport.\"\n\nTip: Hot, high, short, wet or obstacle-limited runways can cap your weight.",
"D",
"S",
null,
{"f":["Why does a wet or contaminated runway matter?","It lengthens stopping distance and can reduce the allowable landing or takeoff weight."]}
],
[
"MEL",
"How does the Minimum Equipment List affect a release?",
"**Why they ask:** dispatching with inoperative items.\n\n**Answer:**\n\"The MEL defines what inoperative equipment a flight can legally dispatch with and under what conditions or limitations. If maintenance defers an item under the MEL, I check the associated operational restrictions — maybe an altitude limit, a required working system, or a route restriction — and build the plan around them. I don't release a flight with an item that isn't MEL-allowed, and I make sure any limitations are reflected in the plan and told to the crew.\"\n\nTip: MEL says what you can go with, and the limits that come attached.",
"D",
"S",
null,
{"f":["What if an inoperative item isn't in the MEL?","Then it must be repaired before the flight can be dispatched."]}
],
[
"Flight Following",
"What does monitoring a flight in progress involve?",
"**Why they ask:** dispatch doesn't end at release.\n\n**Answer:**\n\"After release I keep watching the flight: updating weather at the destination and alternates, tracking the aircraft's progress and fuel against plan, and watching for developing hazards. If something changes — the destination goes below minimums, a thunderstorm blooms over the arrival, a mechanical issue — I proactively get information to the crew and, with them, amend the plan, add fuel options, or recommend a divert. I'm their partner on the ground the whole way.\"\n\nTip: Keep watching weather and fuel; be ready to amend or divert.",
"D",
"M",
null,
{"t":1,"f":["What triggers a dispatch amendment in flight?","A change that affects safety or legality — weather below minimums, a reroute, or an aircraft issue."]}
],
[
"Diversions",
"How do you support a crew that needs to divert?",
"**Why they ask:** real-time decision support under pressure.\n\n**Answer:**\n\"I quickly give the crew suitable divert options with current weather, runway and approach suitability, fuel required, and the services on the ground — especially if it's a medical or mechanical emergency where they need the best nearby airport. I coordinate with operations for handling at the new field. My job is to lighten the crew's workload by doing the ground legwork fast so they can focus on flying.\"\n\nTip: Hand the crew ready options with weather, fuel and ground support.",
"D",
"S",
null,
{"f":["What's your priority if it's a medical emergency?","The nearest suitable airport with the services the situation needs, communicated fast."]}
]
]);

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

// Aircraft Dispatcher (Part 121) — part 3 (to reach 50+)
QB["trn-aircraftdispatch"] = (QB["trn-aircraftdispatch"] || []).concat([
[
"Takeoff Alternate",
"When do you need a takeoff alternate?",
"**Why they ask:** a commonly missed requirement.\n\n**Answer:**\n\"When the departure airport's weather is below the landing minimums for a return — so the aircraft could take off but couldn't come back and land if it had a problem right after departure — I file a takeoff alternate within a specified distance that has suitable weather. It covers the case where you're committed to the air but the departure field is socked in. People focus on the destination alternate and forget this one.\"\n\nTip: Departure below landing mins = you need a takeoff alternate.",
"D",
"S",
null,
{"t":1,"f":["Why does the takeoff alternate have a distance limit?","It must be reachable quickly if an immediate return isn't possible."]}
],
[
"Redispatch",
"What is a redispatch (reclearance) fuel strategy?",
"**Why they ask:** long-haul fuel optimization.\n\n**Answer:**\n\"On long flights, redispatch plans the flight initially to an intermediate point with its own release, carrying the reserves to that point, then at a decision point en route — if fuel and conditions allow — the flight is recleared to the final destination. It lets you carry less contingency fuel legally than planning the whole way nonstop, saving weight, while staying within the rules. It takes careful coordination and monitoring at the decision point.\"\n\nTip: Plan to an intermediate point, then reclear to destination to save fuel legally.",
"D",
"S",
null,
{"f":["What happens at the decision point?","The dispatcher and crew confirm fuel and weather, then reclear to the final destination or divert."]}
],
[
"Approach Minimums",
"How do approach categories like CAT II/III affect your planning?",
"**Why they ask:** low-visibility operations.\n\n**Answer:**\n\"Lower-visibility approaches like CAT II and III allow landings in worse ceiling and visibility but require the airport, the aircraft, and the crew to all be approved and equipped for them. When I plan to a field forecast to be low, I confirm the approach the aircraft can actually fly there and whether its minimums are met, and whether I need an alternate. I can't assume the lowest minimums are available unless everything qualifies.\"\n\nTip: Low-vis approaches need qualified airport, aircraft and crew together.",
"D",
"S",
null,
{"f":["Why can't you just plan the lowest minimums everywhere?","They require specific airport equipment and aircraft/crew authorization that may not be present."]}
],
[
"PBN/RNP",
"What does required navigation capability mean for routing?",
"**Why they ask:** modern airspace and approaches.\n\n**Answer:**\n\"Many routes and approaches require performance-based navigation — RNAV or RNP — meaning the aircraft must hold a navigation accuracy to fly them. I check that the planned tail is approved and equipped for the required navigation on the route and approaches, especially RNP approaches that may be the only option at some fields. If it's not capable, I plan a different route or approach.\"\n\nTip: Confirm the aircraft's nav capability matches the route and approaches.",
"D",
"M",
null,
{"f":["What if a field's only usable approach is RNP and the aircraft isn't approved?","Plan an alternate or a different field — you can't file an approach the aircraft can't fly."]}
],
[
"Braking Action",
"How do runway condition and braking action reports change your plan?",
"**Why they ask:** contaminated-runway safety.\n\n**Answer:**\n\"Snow, slush, ice or water degrade braking, so field condition reports and braking action affect the allowable landing and takeoff weights and whether the runway is usable at all. Poor braking means longer stopping distance, which can limit weight or require a different runway or airport. In winter ops I watch these closely and plan conservatively, because a 'good' plan on a dry runway can be illegal on a contaminated one.\"\n\nTip: Degraded braking lengthens stopping distance and can cap weight.",
"D",
"S",
null,
{"f":["Where do braking reports come from?","Airport field-condition reports and pilot braking-action reports."]}
],
[
"Density Altitude",
"Why does density altitude matter to a dispatcher?",
"**Why they ask:** performance fundamentals.\n\n**Answer:**\n\"Density altitude is how high the air 'feels' to the aircraft — high elevation plus high temperature plus low pressure makes thin air, which cuts engine and wing performance. At a hot, high airport, takeoff performance drops and the allowable weight falls, so a flight that's easy at sea level on a cool day may be weight-limited. I account for it when I plan payload and fuel out of those fields.\"\n\nTip: Hot and high = thin air = reduced performance and weight limits.",
"D",
"M",
null,
{"f":["Name the three ingredients of high density altitude.","High elevation, high temperature, and low atmospheric pressure."]}
],
[
"Terrain/Escape",
"How do you plan for terrain on a route — depressurization or engine-out?",
"**Why they ask:** mountainous-route safety.\n\n**Answer:**\n\"Over high terrain I consider whether the aircraft could, after an engine failure or a depressurization, descend to a safe altitude and still clear the terrain, which may require a special depressurization/driftdown route or escape procedure and extra fuel. Routes over big mountains sometimes have published escape routes. I make sure the plan has a safe way down and out if the aircraft can't hold altitude.\"\n\nTip: Over terrain, confirm a safe driftdown/escape and the fuel for it.",
"D",
"S",
null,
{"f":["Why does depressurization matter over terrain?","The aircraft must descend to a breathable altitude that still clears the mountains."]}
],
[
"ATC Flow",
"How do ground delay programs and EDCTs affect your flights?",
"**Why they ask:** real-world traffic management.\n\n**Answer:**\n\"When demand exceeds capacity — weather at a hub, say — ATC runs ground delay programs assigning expect-departure-clearance times, or ground stops. I plan around the assigned slots, adjust fuel if more taxi or airborne holding is likely, and coordinate the schedule impact with operations. I'd rather burn delay on the ground than send a flight airborne into holding it doesn't have fuel for, so I bake the program into the plan.\"\n\nTip: Build the assigned slot and extra holding fuel into the plan.",
"D",
"M",
null,
{"f":["What is an EDCT?","An expect-departure-clearance time — a controlled takeoff time from a traffic program."]}
],
[
"Flight Plan Filing",
"What's involved in filing the flight plan with ATC?",
"**Why they ask:** the ATC side of dispatch.\n\n**Answer:**\n\"I file the route, altitudes, aircraft type and equipment capability, speed, and timing with air traffic control, often using preferred routes or coded departure routes that ATC favors to keep traffic flowing. Filing a route ATC will actually accept reduces reroutes and delays. The equipment and navigation codes tell ATC what the aircraft can do, which affects what clearances it can be given.\"\n\nTip: File ATC-preferred routes with accurate equipment codes to avoid reroutes.",
"D",
"M",
null,
{"f":["Why use preferred/coded routes?","ATC is more likely to accept them, meaning fewer reroutes and delays."]}
],
[
"Tankering",
"What is fuel tankering and when is it justified?",
"**Why they ask:** cost-aware planning with limits.\n\n**Answer:**\n\"Tankering is carrying extra fuel from a cheaper station to avoid buying expensive fuel at the next one. It can save money, but carrying extra weight burns extra fuel, so it only pays when the price difference outweighs the burn penalty, and only within weight and performance limits. I treat it as an optimization that never overrides safety fuel or weight limits — economics above the safety floor, never into it.\"\n\nTip: Only tanker when price gap beats the burn penalty, within limits.",
"D",
"M",
null,
{"f":["Does tankering ever hurt?","Yes — the extra weight burns more fuel, so it loses money if the price gap is small."]}
],
[
"Cold Weather Altimetry",
"Why do very cold temperatures matter for altitudes near terrain?",
"**Why they ask:** a subtle safety item.\n\n**Answer:**\n\"In very cold air, a pressure altimeter reads higher than the aircraft truly is, so the real height above terrain on an approach can be lower than indicated. At cold-temperature-restricted airports, altitude corrections are applied on approach to keep terrain clearance. I'm aware of it when flights operate into very cold mountainous airports, and I make sure the crew has what they need for the corrected procedure.\"\n\nTip: Cold air makes the altimeter over-read — corrections protect terrain clearance.",
"D",
"S",
null,
{"f":["Which way does the error go in cold air?","The aircraft is actually lower than the altimeter indicates."]}
],
[
"Special Use Airspace",
"How do restricted areas and TFRs affect routing?",
"**Why they ask:** airspace awareness.\n\n**Answer:**\n\"Restricted, prohibited and warning areas, military operations areas, and temporary flight restrictions can block a route or require avoidance when active. I check their status — some are active only at certain times — and route around active ones or coordinate as needed. TFRs pop up for events, disasters or security, so I verify them each release because a route that was fine yesterday could be restricted today.\"\n\nTip: Check SUA status and TFRs every release — they change.",
"B",
"M",
null,
{"f":["Are restricted areas always active?","No — many are active only at scheduled times; status must be checked."]}
],
[
"Holding Fuel",
"When do you add holding fuel and how much?",
"**Why they ask:** anticipating delays.\n\n**Answer:**\n\"If I expect arrival delays — a busy destination, marginal weather that may need a wait to improve, or an active traffic program — I add fuel for the likely holding time on top of the normal reserve. The amount is judgment based on the specific situation and history at that airport. The reserve isn't meant to absorb expected holding, so if I know holding is likely, I plan it explicitly rather than eating into reserves.\"\n\nTip: Expected holding gets its own fuel, not the final reserve.",
"D",
"M",
null,
{"f":["Why not use reserve fuel for expected holding?","Reserves are for the unforeseen; known holding should be planned fuel."]}
],
[
"Datalink/ACARS",
"How does datalink support your work?",
"**Why they ask:** modern tools.\n\n**Answer:**\n\"Datalink like ACARS lets me and the crew exchange messages — I can send updated weather, revised plans, or alternates, and receive position, fuel and status — without tying up voice frequencies. It speeds coordination, especially over oceanic or remote areas, and creates a record of what was sent. It's a big help for keeping a flight and its dispatcher working off the same current picture.\"\n\nTip: Datalink keeps crew and dispatcher synced and creates a record.",
"B",
"M",
null,
{"f":["Advantage over voice radio?","Faster, less congestion, works over remote areas, and leaves a written record."]}
],
[
"Turbulence Planning",
"How do you plan around severe turbulence and the jet stream?",
"**Why they ask:** ride safety and injury prevention.\n\n**Answer:**\n\"I look at where turbulence is forecast — near jet-stream shears, over mountains, and around convection — and PIREPs confirming it, then plan altitudes and routes for a smoother ride, which also prevents injuries and damage. Sometimes a slightly less efficient altitude is worth a smooth ride. I pass relevant turbulence info to the crew so they can plan seatbelt-sign timing, especially around meal service.\"\n\nTip: Plan smooth altitudes; a good ride is a safety item, not just comfort.",
"D",
"M",
null,
{"f":["Where is clear-air turbulence common?","Near jet-stream wind shears and over mountainous terrain."]}
],
[
"Dangerous Goods",
"What's the dispatcher's awareness around hazardous materials on board?",
"**Why they ask:** safety and compliance.\n\n**Answer:**\n\"Hazardous materials must be handled and loaded per the dangerous-goods regulations, and certain items are forbidden or limited. While specialists and the loading process manage the details, I'm aware of what's aboard that could matter operationally, and it's part of the overall safe-flight picture. The key principle is that dangerous goods are tightly regulated and nothing noncompliant gets loaded.\"\n\nTip: Dangerous goods are tightly regulated — nothing noncompliant flies.",
"B",
"M",
null,
{"f":["Who ensures hazmat is loaded correctly?","Trained acceptance and loading staff, per the dangerous-goods regulations."]}
],
[
"Scenario: Medical Divert",
"A crew reports a passenger medical emergency en route. What do you do?",
"**Why they ask:** fast, calm support.\n\n**Answer:**\n\"I quickly identify the nearest suitable airports with the runway, weather and medical services the situation needs, give the crew the fuel and approach picture for each, and coordinate ground medical and handling at the chosen field. The crew, often with a medical advisory service, decides; I remove the ground workload from them so they can focus on the divert. Speed and clear options are everything here.\"\n\nTip: Nearest suitable field with medical services, options handed to the crew fast.",
"D",
"S",
null,
{"t":1,"f":["Who decides where to divert?","The captain, supported by your options and often a medical advisory service."]}
],
[
"Scenario: Mechanical En Route",
"The crew reports a system failure in cruise. How do you support them?",
"**Why they ask:** coordination under abnormal ops.\n\n**Answer:**\n\"I loop in maintenance control to help the crew work the issue, and in parallel I prepare options — suitable airports with the services and runway for the aircraft's condition, weather and fuel to each — in case they need to divert. I let the crew run their checklists without crowding them, feed them the information they ask for, and document the event. Being ready with options before they ask is the value I add.\"\n\nTip: Bring maintenance in, prep divert options, and don't crowd the crew.",
"D",
"S",
null,
{"f":["Why involve maintenance control immediately?","They can help the crew troubleshoot and advise on the aircraft's continued operation."]}
]
]);
