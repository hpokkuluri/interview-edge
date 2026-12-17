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
