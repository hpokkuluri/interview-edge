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
