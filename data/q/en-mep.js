// en-mep — generated from src/en-mep-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// MEP / Building Systems Engineer. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["en-mep"] = (QB["en-mep"] || []).concat([
["Role", "What does an MEP engineer do?", "**Why they ask:** the opening question.\n\n**Answer:**\n\"I design the mechanical, electrical and plumbing systems that make a building livable and functional — heating and cooling, ventilation, power distribution, lighting, water supply and drainage, and often fire protection and controls. I take the architectural design and the building's use, calculate the loads, select and size equipment, lay out distribution, and produce coordinated drawings and specs. A big part of the job is making all these systems fit together in the available space and coordinate with structure and architecture, because they all compete for the same ceilings and shafts.\"\n\nTip: Cover M, E, and P, and stress coordination — fitting systems together is half the job.", "B", "M", null, {"t":1,"f":["Why is coordination such a big part of MEP?","Ducts, pipes, conduit, cable tray and structure all fight for limited ceiling space, so without careful coordination you get clashes that are expensive to fix in the field."]}],
["HVAC loads", "How do you calculate a building's heating and cooling load?", "**Why they ask:** load calc is foundational to HVAC.\n\n**Answer:**\n\"A cooling load is the sum of heat gains the system must remove: conduction through the envelope driven by the design temperature difference, solar gain through glazing, plus internal gains from people, lighting and equipment, and ventilation/infiltration air. Heating is similar but dominated by envelope and ventilation losses, usually without the internal and solar help. I use a method like the ASHRAE radiant time series, typically with software, against the design conditions for the location. For example, a space with lots of west-facing glass and dense occupancy can be driven far more by solar and people than by the wall conduction.\"\n\nTip: Envelope + solar + internal gains + ventilation; name ASHRAE methodology and design conditions.", "D", "S", null, {"t":1,"f":["Why size to design conditions rather than the record extreme?","Design conditions (say the 1% or 99% values) balance comfort against cost; sizing for the absolute record would oversize equipment that runs inefficiently almost all the time."]}],
["HVAC systems", "Compare a few common HVAC system types and when you'd use each.", "**Why they ask:** system selection is a core decision.\n\n**Answer:**\n\"A packaged rooftop unit with VAV is common and cost-effective for low-rise commercial — simple, but less efficient and flexible. A central chilled-water plant with air handlers suits larger buildings where efficiency and control justify the complexity and space. VRF (variable refrigerant flow) gives excellent zone control and efficiency, good for varied occupancies like hotels, but costs more. I pick based on building size, load diversity, zoning needs, energy goals, first cost versus operating cost, and available space. There's no universally best system — it's matching the system to the building and the owner's priorities.\"\n\nTip: Rooftop/VAV, central chilled water, VRF — match to size, zoning, energy goals and budget.", "D", "S", null, {"f":["What does VAV actually do?","Variable Air Volume throttles airflow to each zone to match its load instead of running constant volume, saving fan energy and giving better zone temperature control."]}],
["Ventilation", "How do you determine outdoor air ventilation requirements?", "**Why they ask:** IAQ and code compliance.\n\n**Answer:**\n\"I follow ASHRAE Standard 62.1 for commercial buildings, which sets minimum outdoor air based on both the number of people (a rate per person) and the floor area (a rate per square foot), summed and corrected for ventilation effectiveness. Different uses have different rates — a classroom needs more per person than an office. Outdoor air is essential for indoor air quality and controlling CO2 and contaminants, but it's also an energy cost because you condition it, so I balance adequate ventilation against energy, often using demand-controlled ventilation or energy recovery to cut the penalty.\"\n\nTip: ASHRAE 62.1 — people-based plus area-based rates; balance IAQ against the energy cost of conditioning OA.", "D", "M", null, {"f":["What is demand-controlled ventilation?","Using CO2 sensors as a proxy for occupancy to modulate outdoor air to actual need, so you don't over-ventilate (and over-condition) a partly occupied space."]}],
["Electrical", "Walk me through designing the electrical distribution for a building.", "**Why they ask:** the E in MEP.\n\n**Answer:**\n\"I start from the connected and demand loads — lighting, receptacles, HVAC, and special equipment — apply demand factors per the NEC, and build up to the service size. Then I design the distribution: service entrance, switchgear or panelboards, feeders and branch circuits, sizing conductors and overcurrent protection and checking voltage drop over the runs. I coordinate protective devices so a fault trips the nearest breaker, not the main (selective coordination). I also address grounding, and emergency/standby power for life-safety loads. Everything ties back to the NEC and the actual loads, not rules of thumb.\"\n\nTip: Loads + demand factors → service size → distribution, with voltage drop and coordination checked.", "D", "S", null, {"t":1,"f":["Why apply demand factors instead of summing all connected loads?","Not all loads run at full capacity simultaneously; demand factors reflect realistic diversity so the service isn't grossly oversized and uneconomical."]}],
["Plumbing", "How do you size a building's water supply and drainage?", "**Why they ask:** the P in MEP.\n\n**Answer:**\n\"For water supply I total the fixtures as water supply fixture units, convert that to a probable peak demand using the Hunter curve (since not all fixtures run at once), then size pipe to deliver that flow while keeping velocity and pressure in acceptable ranges, accounting for pressure loss from friction and elevation. For drainage I use drainage fixture units to size the sanitary piping, with proper slope for self-cleaning flow, and I design the vent system to protect trap seals from siphoning. I follow the applicable plumbing code (IPC or UPC) for the fixture-unit values and methods.\"\n\nTip: Fixture units → probable demand (Hunter curve) → pipe sizing; vents protect trap seals.", "D", "M", null, {"f":["Why do drains need venting?","Vents let air in behind flowing water so pressure changes don't siphon or blow out the trap seals that keep sewer gas out of the building."]}],
["Energy codes", "How do you ensure a building meets energy code?", "**Why they ask:** energy compliance is now central to MEP.\n\n**Answer:**\n\"The governing standard is usually ASHRAE 90.1 or the IECC, adopted locally. There are two main compliance paths: prescriptive, where each component meets a minimum (equipment efficiency, envelope, lighting power density, controls), and performance, where you model the whole building's energy and show it beats a code-baseline building. I use the performance path when a design trades off — say more glazing offset by better equipment — that the prescriptive path wouldn't allow. Controls matter a lot here: economizers, occupancy sensors, and setbacks are low-cost ways to hit the targets.\"\n\nTip: ASHRAE 90.1/IECC, prescriptive vs performance path; controls are cheap compliance wins.", "D", "S", null, {"f":["What's an economizer?","A control that uses cool outdoor air for free cooling when conditions allow, instead of running mechanical cooling — a big energy saver required by code in many climates."]}],
["Coordination", "How do you coordinate MEP systems with structure and architecture?", "**Why they ask:** clash-free design is a core deliverable.\n\n**Answer:**\n\"I coordinate early and continuously, increasingly in a BIM model where all trades' systems live in 3D and clash detection flags conflicts before construction. I reserve space for the systems — ceiling plenums, shafts, mechanical rooms — and negotiate routing where ducts, pipes, conduit and structure compete, respecting things like beam penetrations the structural engineer allows. Catching a duct running through a beam in the model costs minutes; catching it in the field costs a change order and schedule. So the discipline is resolving conflicts on screen, not on site.\"\n\nTip: Early BIM coordination and clash detection; reserve space and resolve conflicts before the field.", "D", "M", null, {"t":1,"f":["Why is BIM valuable for MEP coordination?","It puts every trade's geometry in one 3D model so clashes are found and fixed in design, where changes are cheap, instead of discovered during installation."]}],
["Sizing judgment", "The architect reduced the mechanical room size after you sized the equipment. How do you respond?", "**Why they ask:** real projects have these conflicts.\n\n**Answer:**\n\"I'd quantify what actually fits and what the shortfall means — whether the equipment, clearances for maintenance and code-required access still work in the smaller room. If it genuinely doesn't fit, I present the trade-offs: a different system type with a smaller footprint, splitting equipment, or the space the systems truly need. I push back with specifics, not just 'I need more room,' because service clearance and code access aren't optional. It's a negotiation, but some constraints are physics and safety, and I'm clear about which is which.\"\n\nTip: Quantify the real constraint, offer alternatives, and hold firm on code clearances and access.", "D", "S", null, {"f":["Why are maintenance clearances non-negotiable?","Equipment that can't be accessed can't be serviced or safely worked on, and code mandates minimum clearances; squeezing them out creates a long-term operational and safety problem."]}],
["Commissioning", "What is commissioning and why does it matter?", "**Why they ask:** design on paper isn't enough.\n\n**Answer:**\n\"Commissioning is the quality process that verifies the installed systems actually perform as designed and as the owner intended — functional testing of equipment and controls, confirming sequences of operation work, and documenting it. It matters because a well-designed system can be installed or programmed wrong, and problems that aren't caught at startup become the owner's headache for years. Many energy codes now require it. As the engineer I support it by writing clear sequences and design intent, and I value it because it closes the loop between what I drew and what got built.\"\n\nTip: Verifies systems perform as designed and intended; catches install/controls problems at startup.", "B", "M", null, {"f":["Why is commissioning the controls so important?","Modern buildings live or die on their control sequences; a system installed correctly but programmed wrong wastes energy and causes comfort complaints that look like design flaws."]}],
["Sustainability", "How do you make a building's systems more energy-efficient and sustainable?", "**Why they ask:** efficiency is a growing expectation.\n\n**Answer:**\n\"It starts with loads — a better envelope and good daylighting shrink the loads before I size any equipment, which is the cheapest efficiency. Then high-efficiency equipment, energy recovery on ventilation, variable-speed drives on pumps and fans so they modulate to load, LED lighting with controls, and good control sequences and economizers. Beyond energy, water-efficient fixtures and electrification where the grid supports it. I prioritize measures by payback and the owner's goals — reducing the load is almost always more effective than making oversized equipment slightly more efficient.\"\n\nTip: Reduce loads first, then efficient equipment, recovery, VSDs and smart controls — prioritize by payback.", "D", "M", null, {"f":["Why reduce loads before upsizing efficiency?","A smaller load lets you install smaller equipment that costs less and runs more efficiently, so load reduction compounds — it's cheaper and more effective than chasing equipment efficiency alone."]}],
["Troubleshooting", "A newly occupied space has constant hot-and-cold complaints. How do you diagnose it?", "**Why they ask:** practical field problem-solving.\n\n**Answer:**\n\"I'd treat it systematically. Is it a design issue — undersized or oversized equipment, poor zoning that lumps dissimilar spaces together, or diffuser layout — or an operational one? I'd check whether the system was balanced (airflows set to design), whether the controls and thermostats are located and calibrated right, whether sensors are reading correctly, and whether the sequences are actually running as intended. Often it's zoning or balancing, not capacity. I'd get data from the controls, verify in the field, and fix the actual root cause rather than just nudging setpoints.\"\n\nTip: Separate design vs operation; check balancing, zoning, sensor placement and control sequences before blaming capacity.", "D", "M", null, {"f":["Why is poor zoning a common comfort culprit?","If one thermostat controls spaces with very different loads — say a sunny perimeter and a shaded interior — satisfying one will always leave the other too hot or cold."]}],
["Behavioral", "Tell me about a complex MEP design you worked on.", "**Why they ask:** real experience.\n\n**Answer (example):**\n\"On a mixed-use building with retail, office and residential, each had very different load profiles, ventilation needs and operating hours. I evaluated system options and used a central plant serving the office with VRF for the residential units so each could run on its own schedule, which avoided conditioning empty spaces. Coordination was intense — tight ceilings over the retail — so I drove the BIM clash resolution hard. Commissioning confirmed the systems hit their targets, and the separate scheduling delivered the energy savings we promised the owner.\"\n\nTip: Pick a design with competing needs; show your system choice, coordination and verified outcome.", "D", "S", null, {"f":["How do you handle mixed occupancies with different schedules?","Zone or separate the systems so each use runs on its own schedule and controls, rather than forcing one system to serve conflicting load profiles and operating hours."]}],
["Closing", "Why MEP engineering?", "**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I like that MEP is what actually makes a building work — you can have beautiful architecture, but without good systems it's unusable. It's broad, touching thermodynamics, electrical, fluids and controls, so I'm always learning across disciplines. And the push toward efficient, healthy buildings makes the work feel current and consequential. The coordination puzzle of fitting it all together and making it perform is the part I genuinely enjoy.\"\n\nTip: Makes buildings work, multidisciplinary, and increasingly tied to efficiency and health.", "B", "M", null, {"f":["Which discipline — M, E or P — is your strongest?","Pick one honestly and give an example, while showing you can coordinate across all three."]}]
]);

// en-mep — deepen
QB["en-mep"] = (QB["en-mep"] || []).concat([
[
"Coordination",
"How do you coordinate MEP systems in a building?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Use BIM models for clash detection, coordinate routing and clearances with architects and structure, hold coordination meetings and resolve conflicts before construction.\"\n\nTip: Clash detection.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is a hard clash?",
"Two elements occupying the same space."
]
}
],
[
"HVAC Design",
"How do you size an HVAC system?",
"**Why they ask:** mechanical design.\n\n**Answer:**\n\"Calculate heating and cooling loads with methods like ASHRAE, considering envelope, occupancy, equipment, ventilation and climate, then select equipment and duct sizes.\"\n\nTip: Load calculations.",
"D",
"M",
null,
{
"f": [
"Why not oversize equipment?",
"It short-cycles, wastes energy and controls humidity poorly."
]
}
],
[
"Electrical Design",
"What goes into electrical design for a building?",
"**Why they ask:** electrical design.\n\n**Answer:**\n\"Load calculations, service size, distribution, panel schedules, lighting and power layouts, emergency systems and code compliance.\"\n\nTip: Emergency systems.",
"D",
"M",
null,
{
"f": [
"What is a panel schedule?",
"A list of circuits, loads and breakers in a panel."
]
}
],
[
"Energy",
"How do you design for energy efficiency?",
"**Why they ask:** sustainability.\n\n**Answer:**\n\"Efficient equipment, controls, heat recovery, LED lighting, good envelope coordination, and meeting energy codes like ASHRAE 90.1 or LEED goals.\"\n\nTip: Energy codes.",
"B",
"M",
null,
{
"f": [
"What is LEED?",
"A green building rating system."
]
}
],
[
"Commissioning",
"Why is commissioning important?",
"**Why they ask:** quality.\n\n**Answer:**\n\"It verifies systems are installed and work as designed, finding issues before occupancy and improving energy performance.\"\n\nTip: Verify performance.",
"B",
"E",
null,
{
"f": [
"Who performs commissioning?",
"An independent commissioning agent, often."
]
}
]
]);
