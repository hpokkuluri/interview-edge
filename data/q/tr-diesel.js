// tr-diesel — generated from src/tr-diesel-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Diesel / Heavy Equipment Technician. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["tr-diesel"] = (QB["tr-diesel"] || []).concat([
["Fundamentals", "How does a diesel engine differ from a gas engine?", "**Why they ask:** foundational knowledge.\n\n**Answer:**\n\"A diesel ignites fuel by compression, not a spark — it compresses air so much that it gets hot enough to ignite the fuel injected at the top of the stroke, so there are no spark plugs. Diesels run higher compression, make more low-end torque, are more efficient, and are built heavier for durability and high mileage. That's why they power trucks and heavy equipment. The big diagnostic differences are the high-pressure fuel injection system, glow plugs or intake heaters for cold starts, and turbocharging — understanding compression ignition drives how you troubleshoot them.\"\n\nTip: 'Compression ignition, no spark, high torque' — the core difference.", "D", "M", null, {"t":1,"f":["Why do diesels have glow plugs?","To preheat the combustion chamber so there's enough heat to ignite fuel on a cold start, when compression alone may not get hot enough."]}],
["Systems", "How do you diagnose a diesel that cranks but won't start?", "**Why they ask:** everyday diagnosis.\n\n**Answer:**\n\"A diesel needs clean air, fuel at the right pressure and timing, and good compression. I check fuel first — is it getting fuel, is there air in the lines (a common no-start, especially after running out or a filter change), fuel filters plugged, the lift pump and high-pressure pump, and injector function. Cold weather, I check glow plugs and fuel gelling. I scan for codes on modern electronic engines. No-starts on diesels are most often fuel delivery or air in the system, so I work that before compression.\"\n\nTip: Air in the fuel system is the classic diesel no-start — mention it.", "D", "M", null, {"t":1,"f":["Why does air in the fuel lines stop a diesel?","The injection system needs solid, incompressible fuel at high pressure; air compresses and disrupts injection, so the engine won't fire until it's bled out."]}],
["Systems", "What are common causes of black, white, or blue exhaust smoke?", "**Why they ask:** smoke color is a key diagnostic clue.\n\n**Answer:**\n\"Black smoke is unburned fuel — too much fuel or not enough air: a clogged air filter, bad injectors, turbo problems, or overfueling. White smoke is unburned fuel from incomplete combustion (cold engine, low compression, bad glow plugs) or coolant (head gasket) — it's raw fuel or steam. Blue smoke is burning oil — worn rings, valve seals, or turbo seals. Reading the smoke tells me which system to investigate, so it's one of the first things I note.\"\n\nTip: Black = fuel/air, white = unburned fuel or coolant, blue = oil.", "D", "M", null, {"t":1,"f":["What usually causes black smoke?","Too much fuel relative to air — a restricted air filter, failing injectors, turbo issues, or overfueling — leaving fuel unburned."]}],
["Systems", "How do you troubleshoot a hydraulic system on heavy equipment?", "**Why they ask:** hydraulics run the equipment.\n\n**Answer:**\n\"I start with the symptom — slow, weak, or no movement. I check fluid level and condition first (low or contaminated fluid causes many problems), then pressures with a gauge at test ports against spec, the pump, relief valves, cylinders for internal leakage, and control valves. Air or water in the fluid, a worn pump, or a stuck relief valve are common. I use the hydraulic schematic and pressure-test methodically. Hydraulics are high-pressure and dangerous, so I relieve pressure before opening anything and never check for leaks with my hand.\"\n\nTip: Fluid condition and pressure testing first; respect the high pressure.", "D", "S", null, {"f":["Why never check a hydraulic leak with your hand?","A pinhole leak can inject fluid through your skin at high pressure — a serious injury that can cost a limb. You use cardboard, never bare skin."]}],
["Compliance", "What DOT and air brake knowledge is important?", "**Why they ask:** fleet/truck work is regulated.\n\n**Answer:**\n\"Commercial vehicles follow DOT regulations with required periodic inspections, and brakes are a big focus. Air brakes work opposite to what people expect — air pressure holds the brakes off, and springs apply them, so a loss of air applies the brakes (fail-safe). I check pushrod travel, slack adjusters, air pressure build and leak-down rates, and the whole system to DOT standards. Keeping trucks DOT-compliant keeps them legal and safe on the road, and air brake work has to be exactly right because a failure at highway speed is catastrophic.\"\n\nTip: Air brakes fail-safe (air holds off, springs apply) — a classic knowledge point.", "D", "M", null, {"t":1,"f":["Why are air brakes designed to apply when air is lost?","It's fail-safe — if the system loses pressure, spring force applies the brakes and stops the vehicle rather than leaving it with no brakes."]}],
["Fundamentals", "How does a turbocharger work and what causes failures?", "**Why they ask:** turbos are on nearly every diesel.\n\n**Answer:**\n\"A turbo uses exhaust gas to spin a turbine that drives a compressor, forcing more air into the engine so it can burn more fuel and make more power. It spins extremely fast and runs hot, lubricated and cooled by engine oil. Failures usually come from oil problems — dirty oil, oil starvation, or not letting a hot engine idle before shutdown so the turbo cooks the oil — plus debris damage or worn seals (blue smoke). I always stress oil quality and proper warm-up/cool-down because that's what keeps turbos alive.\"\n\nTip: Oil starvation / not cooling down the turbo is the classic killer.", "D", "M", null, {"f":["Why let a turbo-diesel idle before shutdown?","So the turbo, spinning fast and very hot, cools and keeps oil flowing — shutting off immediately bakes the oil in the bearing and destroys the turbo."]}],
["Practical", "How do you perform preventive maintenance to maximize uptime?", "**Why they ask:** fleets live and die on uptime.\n\n**Answer:**\n\"I follow the manufacturer's PM schedule — oil and filters, fuel filters, air filters, coolant, DEF system, belts, and inspections — and I do thorough inspections to catch small issues before they become roadside breakdowns. For a fleet, a planned shop repair is far cheaper than a truck down on the highway with a load. I document everything, watch for patterns, and catch wear early. Good PM is what keeps equipment making money, so I take inspections seriously rather than just doing the minimum.\"\n\nTip: 'A planned repair beats a roadside breakdown' — uptime is the business.", "D", "M", null, {"f":["What's the DEF system?","Diesel Exhaust Fluid — part of modern emissions control (SCR) that injects urea to reduce NOx; it needs maintenance and its own diagnostics."]}],
["Safety", "What safety concerns are specific to heavy equipment work?", "**Why they ask:** this work has serious hazards.\n\n**Answer:**\n\"Crush hazards from heavy components and raised equipment — I block and crib anything raised, never rely on hydraulics alone to hold a load up. High-pressure hydraulics and fuel, hot exhaust and DPF regeneration temperatures, battery and electrical, stored energy in springs and accumulators, and heavy lifting. I lock out and relieve stored energy before working, use proper lifting, and follow confined-space rules on tanks. Heavy equipment kills people who trust a hydraulic cylinder or a jack to hold a load — I always mechanically secure it.\"\n\nTip: Blocking/cribbing raised equipment and relieving stored energy are the key specifics.", "D", "M", null, {"f":["Why block up raised equipment instead of trusting hydraulics?","A hydraulic cylinder or hose can fail and drop the load instantly — mechanical blocking or safety stands physically prevent it from crushing you."]}],
["Behavioral", "Tell me about a difficult breakdown you fixed.", "**Why they ask:** real experience.\n\n**Answer (example):**\n\"A fleet truck had an intermittent power loss that two shops couldn't find. I logged data and found the fuel pressure dropping under load — traced to a failing lift pump that tested fine at idle but couldn't keep up at full fuel demand. Replaced it and the truck ran strong. Reproducing the condition under load, not just at idle, found what bench-testing missed. That truck got back to earning instead of sitting.\"\n\nTip: Show reproducing the fault under real load conditions.", "D", "M", null, {"f":["Why test under load, not just at idle?","Many failures only show up under the real demand of load — a component can test fine at idle but fail when the engine actually needs full output."]}],
["Systems", "How do modern emissions systems (DPF, SCR) work and what goes wrong?", "**Why they ask:** emissions systems cause a lot of modern diesel issues.\n\n**Answer:**\n\"Modern diesels use a DPF (diesel particulate filter) to trap soot, which is burned off periodically in a regeneration cycle, and SCR with DEF (diesel exhaust fluid) to reduce NOx. Common problems: a DPF that won't regen and plugs up (often from lots of short-trip idling that never gets hot enough), DEF quality or sensor faults, and clogged EGR. These throw codes and can derate the engine to protect itself. I diagnose with the scanner, check regen history and sensor data, and address the root cause rather than just clearing codes. Emissions faults are a big share of modern diesel downtime.\"\n\nTip: DPF regen failures from short-trip idling is the classic modern issue.", "D", "M", null, {"t":1,"f":["Why does lots of idling plug a DPF?","Regeneration needs high exhaust temperature to burn off soot; constant idling and short trips never get hot enough, so soot accumulates and clogs the filter."]}],
["Fundamentals", "What's the difference between common-rail and older injection systems?", "**Why they ask:** injection is central to diesels.\n\n**Answer:**\n\"Older diesels used mechanical injection pumps with set timing. Modern engines use common-rail — a high-pressure fuel rail feeds electronically controlled injectors that the computer fires precisely, often multiple times per combustion event, at very high pressure. That gives better power, efficiency, and lower emissions, but it's electronic and high-pressure, so diagnosis relies on the scanner and understanding the control system, and the components are precision parts sensitive to fuel contamination. Clean fuel and proper filtration matter even more on common-rail.\"\n\nTip: Common-rail = electronic, high-pressure, precise — and fuel-quality sensitive.", "D", "M", null, {"f":["Why is fuel cleanliness critical on common-rail?","The injectors are precision parts at extreme pressure; tiny contaminants or water cause injector damage and expensive failures, so filtration must be maintained."]}],
["Closing", "Why diesel and heavy equipment?", "**Why they ask:** motivation.\n\n**Answer:**\n\"I like working on big, powerful machines and the mix of mechanical, hydraulic, and electronic systems — it's a real diagnostic challenge and very hands-on. The industry runs on trucks and equipment, so demand and pay are strong and it can't be outsourced. There's satisfaction in getting a down machine back making money and keeping a fleet rolling. And modern diesels keep getting more technical, so there's always more to learn.\"\n\nTip: Powerful machines, strong demand, diagnostic challenge.", "B", "E", null, {"f":["Where do you want to grow?","Toward master/lead tech, specialization in hydraulics, electronics or a specific equipment line, or shop foreman — tailor to your stage."]}]
]);

// tr-diesel — deepen
QB["tr-diesel"] = (QB["tr-diesel"] || []).concat([
[
"Diagnostics",
"How do you diagnose a diesel engine with low power?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Check codes and data, fuel supply and pressure, air intake and turbo boost, exhaust restrictions like DPF, injectors and compression.\"\n\nTip: Fuel, air, exhaust.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is a DPF?",
"Diesel particulate filter that traps soot."
]
}
],
[
"Emissions",
"How do diesel emission systems work?",
"**Why they ask:** systems.\n\n**Answer:**\n\"EGR recirculates exhaust to reduce NOx, DPF traps soot and regenerates, and SCR uses DEF to convert NOx.\"\n\nTip: DEF and SCR.",
"D",
"M",
null,
{
"f": [
"What happens with bad DEF?",
"The truck may derate to reduced power."
]
}
],
[
"Preventive Maintenance",
"What's in a truck PM service?",
"**Why they ask:** maintenance.\n\n**Answer:**\n\"Oil and filters, fluid checks, brakes and air system, tires, lights, belts and hoses, and DOT inspection items.\"\n\nTip: DOT items.",
"B",
"E",
null,
{
"f": [
"What is a DOT annual inspection?",
"A required yearly safety inspection for commercial vehicles."
]
}
],
[
"Air Brakes",
"How do you troubleshoot air brakes?",
"**Why they ask:** safety.\n\n**Answer:**\n\"Check air pressure build-up, leaks, governor settings, slack adjusters and brake components.\"\n\nTip: Leak test.",
"D",
"M",
null,
{
"f": [
"What is a slack adjuster?",
"A part that keeps brake shoes adjusted correctly."
]
}
]
]);
