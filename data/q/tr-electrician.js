// tr-electrician — generated from src/tr-electrician-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Electrician. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["tr-electrician"] = (QB["tr-electrician"] || []).concat([
["Safety", "Walk me through lockout/tagout before working on a circuit.", "**Why they ask:** electrical work kills people who skip this — it's the #1 safety habit.\n\n**Answer:**\n\"I identify every energy source, notify affected people, shut off the breaker, lock it out with my own lock and tag, then verify it's dead — test my meter on a known live source, test the circuit, then test the meter again on the known source to confirm the meter still works. I never trust a breaker label alone. Only after that verified-dead step do I touch a conductor. I treat every wire as live until I've personally proven it isn't.\"\n\nTip: The test-verify-test sequence on the meter is what separates a pro.", "D", "M", null, {"t":1,"f":["Why test the meter before and after?","So a dead meter doesn't fool you into thinking a live circuit is safe — you confirm the meter actually works both times."]}],
["Code", "What is the NEC and how do you use it?", "**Why they ask:** code knowledge is the foundation of the trade.\n\n**Answer:**\n\"The National Electrical Code (NFPA 70) is the standard for safe electrical installation, updated every three years and adopted (sometimes amended) by local jurisdictions. I use it for conductor sizing, overcurrent protection, grounding and bonding, box fill, clearances, and GFCI/AFCI requirements. I know the common articles cold and look up the rest — nobody memorizes the whole book, but you have to know how to find and apply it correctly, and follow the local amendments.\"\n\nTip: Knowing how to navigate the code beats trying to memorize all of it.", "D", "M", null, {"t":1,"f":["How often is the NEC updated?","Every three years — and you follow whichever edition your local jurisdiction has adopted, plus any local amendments."]}],
["Fundamentals", "Explain Ohm's law and how you use it on the job.", "**Why they ask:** core electrical theory.\n\n**Answer:**\n\"Voltage equals current times resistance — V = I × R. On the job I use it and the power formula (P = V × I) constantly: to figure the current a load draws, size conductors and breakers, calculate voltage drop on a long run, and troubleshoot. For example, a 240-volt, 4,800-watt water heater draws 20 amps (4,800 ÷ 240), so it needs a 25- or 30-amp circuit with the right wire. The math tells me if something's sized wrong or drawing too much.\"\n\nTip: Have a worked example ready — it proves you actually use it.", "D", "M", null, {"t":1,"f":["A 240V load draws 20A. What's its power?","4,800 watts — P = V × I = 240 × 20."]}],
["Fundamentals", "What's the difference between grounding and bonding?", "**Why they ask:** commonly confused, safety-critical.\n\n**Answer:**\n\"Grounding connects the system to earth, mainly for stabilizing voltage and lightning/surge. Bonding connects all the metal parts together so they're at the same potential and gives fault current a low-resistance path back to the source, so the breaker trips fast. People mix them up, but bonding is what actually protects you from a shock on a faulted enclosure — it ensures the overcurrent device opens. Both matter and the NEC treats them separately in Article 250.\"\n\nTip: 'Bonding trips the breaker; grounding stabilizes and handles surges.'", "D", "S", null, {"f":["Why does bonding trip the breaker?","It gives fault current a low-impedance path back to the source, so enough current flows to open the overcurrent device quickly."]}],
["Troubleshooting", "A circuit breaker keeps tripping. How do you diagnose it?", "**Why they ask:** troubleshooting is daily work.\n\n**Answer:**\n\"First I figure out which kind of trip: overload (too much load), short circuit (hot-to-neutral or hot-to-ground fault), or ground fault. I'd unplug/disconnect everything on the circuit and see if it still trips — if it holds, I add loads back one at a time to find the culprit; if it trips with nothing connected, it's a fault in the wiring. I use a meter to check for shorts and measure load current against the breaker rating. I also check for a failing breaker itself. Systematic isolation finds it faster than guessing.\"\n\nTip: Isolate load vs wiring first — that halves the problem immediately.", "D", "M", null, {"t":1,"f":["Breaker trips instantly with nothing plugged in — what's that?","A short circuit or ground fault in the wiring itself (or a bad breaker), not an overload — isolate and meter the circuit."]}],
["Code", "How do you size a conductor for a load?", "**Why they ask:** core competency.\n\n**Answer:**\n\"I start with the load's current, apply any continuous-load factor (125% for loads running 3+ hours), then pick a conductor from the NEC ampacity tables for that wire type and temperature rating, deratng for ambient temperature and for bundling if several conductors share a raceway. Then I check voltage drop on long runs and upsize if it exceeds about 3%. The overcurrent device protects the conductor, so breaker and wire have to match. For example, a 40-amp continuous load needs 50 amps of capacity (40 × 1.25).\"\n\nTip: Continuous loads at 125% and derating are what people forget.", "D", "S", null, {"f":["Why the 125% factor for continuous loads?","Conductors and breakers heat up over time; the 125% margin keeps them from overheating on loads running three hours or more."]}],
["Code", "Where are GFCI and AFCI protection required?", "**Why they ask:** very common code question and real safety.\n\n**Answer:**\n\"GFCI protects people from shock by tripping on small ground-fault currents — required in wet or damp areas: bathrooms, kitchens, garages, outdoors, basements, laundry, near sinks. AFCI protects against arcing faults that cause fires — required for most living-area circuits like bedrooms, living rooms and similar. The exact lists expand with each code cycle, so I check the current edition, but the logic is GFCI for shock in wet locations, AFCI for arc-fire in living spaces.\"\n\nTip: 'GFCI = shock in wet areas; AFCI = arc fires in living areas.'", "D", "M", null, {"t":1,"f":["What current makes a GFCI trip?","About 4–6 milliamps of imbalance between hot and neutral — enough to protect a person from a dangerous shock."]}],
["Practical", "How do you troubleshoot an outlet that's dead?", "**Why they ask:** everyday service call.\n\n**Answer:**\n\"I check the obvious first: is the breaker tripped, and is there a GFCI upstream that tripped (a common cause — one GFCI protects several outlets)? Then I verify with my tester whether there's voltage at the outlet. If no voltage, I work back — check the GFCI, then open the box and look for a loose connection or a failed back-stab connection, which are frequent culprits. I use my meter to find where voltage stops along the circuit. Most dead outlets are a tripped GFCI or a loose connection.\"\n\nTip: Check for an upstream tripped GFCI first — it saves a lot of time.", "D", "M", null, {"t":1,"f":["Why are back-stab connections a common failure?","The spring tension weakens over time and with heat from load, causing intermittent or lost contact — pros use the screw terminals instead."]}],
["Safety", "What PPE and precautions do you use for live work?", "**Why they ask:** arc flash can be fatal.\n\n**Answer:**\n\"First choice is to de-energize — the NFPA 70E rule is you don't work hot unless it's truly infeasible. If I must, I use rated gloves, arc-flash-rated clothing and face protection matched to the incident energy, insulated tools, and I follow the arc-flash boundary. I work within an energized-work permit and have a plan. Most electrocutions happen because someone assumed a circuit was dead or worked it hot to save time — I don't take that risk.\"\n\nTip: Lead with 'de-energize first' — that's the NFPA 70E mindset.", "D", "S", null, {"f":["What is NFPA 70E?","The standard for electrical safety in the workplace — it governs arc-flash protection, PPE, and safe work practices around live equipment."]}],
["Fundamentals", "What's the difference between single-phase and three-phase power?", "**Why they ask:** residential vs commercial/industrial knowledge.\n\n**Answer:**\n\"Single-phase is typical residential — two hots and a neutral giving 120/240 volts. Three-phase has three hot legs offset by 120 degrees, common in commercial and industrial because it delivers more power efficiently and runs motors smoothly. Three-phase can be wye (with a neutral, giving two voltages like 208/120) or delta. Big motors and heavy equipment want three-phase because the power delivery is constant rather than pulsing, so motors run cooler and start better.\"\n\nTip: 'Three-phase delivers constant power — better for motors and big loads.'", "D", "M", null, {"f":["Why does three-phase run motors better?","The three offset phases give continuous, smoother power delivery and rotating magnetic field, so motors start and run more efficiently with less vibration."]}],
["Behavioral", "Tell me about a time you caught a safety hazard.", "**Why they ask:** safety culture.\n\n**Answer (example):**\n\"On a remodel I found the previous work had a subpanel with no main bonding jumper removed and neutrals and grounds tied together downstream — a shock hazard. I stopped, explained the issue to the customer, and corrected it to code before continuing. It would have energized metal surfaces under a fault. I'd rather flag and fix a hazard than leave it, even if it adds time — that's the difference between doing it right and doing it fast.\"\n\nTip: Show you stop and fix hazards even under time pressure.", "D", "M", null, {"f":["Why is tying neutrals and grounds together downstream dangerous?","It puts normal neutral current on the ground path and metal enclosures, which can energize them and shock someone — they're only bonded at the main service."]}],
["Behavioral", "How do you handle a job that isn't going to pass inspection?", "**Why they ask:** integrity and code adherence.\n\n**Answer:**\n\"I do it to code the first time so it passes — cutting corners to save time means callbacks, failed inspections, and liability, and it can hurt someone. If I inherit work that won't pass or a customer wants something non-compliant, I explain clearly why it has to be done right and what the code requires. My license and reputation ride on the work, and more importantly a bad electrical job can burn a house down. I don't sign off on anything unsafe.\"\n\nTip: Code compliance and safety over speed — always.", "B", "M", null, {"f":["What if a customer pushes back on the cost of doing it right?","Explain the safety and code reasons plainly, and that non-compliant work risks their home and won't pass inspection — I won't do unsafe work."]}],
["Closing", "Why electrical work?", "**Why they ask:** motivation.\n\n**Answer:**\n\"I like solving problems with my hands and my head — electrical work is technical, every job's a bit different, and there's real satisfaction in making something work safely. It's a skilled, respected trade with strong demand and good pay, and the responsibility of doing it safely matters to me. I take pride in clean, code-compliant work that'll last.\"\n\nTip: Problem-solving, craftsmanship, and taking safety seriously.", "B", "E", null, {"f":["Where do you want to go in the trade?","Toward journeyman and master electrician, or running jobs/crews — tailor it to your license stage and goals."]}]
]);

// tr-electrician — deepen
QB["tr-electrician"] = (QB["tr-electrician"] || []).concat([
[
"Safety",
"Explain lockout/tagout and why it matters.",
"**Why they ask:** the most important electrical safety practice.\n\n**Answer:**\n\"Before working on equipment, I shut it off, isolate all energy sources, apply my own lock and tag, release stored energy, and verify zero energy with a tested meter. Only I remove my lock. It prevents equipment from being energized while someone's working on it.\"\n\nTip: Test before touch.",
"B",
"E",
null,
{
"t": 1,
"f": [
"What is 'live-dead-live' testing?",
"Test your meter on a known live source, test the circuit, then retest on a live source to confirm the meter works."
]
}
],
[
"Code",
"How do you use the NEC on the job?",
"**Why they ask:** code knowledge.\n\n**Answer:**\n\"The National Electrical Code sets minimum safety rules for wiring. I use it for conductor sizing, overcurrent protection, grounding and bonding, box fill and GFCI/AFCI requirements, and check local amendments and inspector interpretations.\"\n\nTip: Local amendments matter.",
"B",
"M",
null,
{
"f": [
"Where are GFCIs required?",
"Bathrooms, kitchens near sinks, outdoors, garages and other wet or damp locations, per code."
]
}
],
[
"Troubleshooting",
"How do you troubleshoot a tripping breaker?",
"**Why they ask:** diagnostics.\n\n**Answer:**\n\"Find out when it trips — immediately, under load or randomly. Check for short circuits or ground faults with insulation resistance tests, measure load current for overloads, inspect connections and the breaker itself.\"\n\nTip: Immediately versus under load.",
"D",
"M",
null,
{
"f": [
"What does an immediate trip usually mean?",
"A short circuit or ground fault."
]
}
],
[
"Conduit",
"What's your experience bending conduit?",
"**Why they ask:** practical skill.\n\n**Answer:**\n\"I bend EMT with hand and mechanical benders: 90s, offsets, saddles and kicks, using multipliers and shrink for offsets. Neat, accurate bends save time and look professional.\"\n\nTip: Know offset multipliers.",
"B",
"M",
null,
{
"f": [
"What is the multiplier for a 30-degree offset?",
"2, so the distance between bends is twice the offset depth."
]
}
],
[
"Arc Flash",
"What is arc flash and how do you protect against it?",
"**Why they ask:** electrical hazards.\n\n**Answer:**\n\"An arc flash is an explosive release of energy from an electrical fault. Protection: de-energize whenever possible, follow NFPA 70E, use labeled incident energy and PPE categories, keep approach boundaries, and use proper tools.\"\n\nTip: NFPA 70E.",
"D",
"M",
null,
{
"f": [
"What does an arc flash label show?",
"Incident energy or PPE category and approach boundaries."
]
}
],
[
"Prints",
"How do you read electrical drawings?",
"**Why they ask:** plans.\n\n**Answer:**\n\"I read single-line diagrams, panel schedules, floor plans with symbols and notes, and specs. I check revisions and raise RFIs when something conflicts.\"\n\nTip: RFIs for conflicts.",
"B",
"E",
null,
{
"f": [
"What is a single-line diagram?",
"A simplified drawing showing power distribution from source to loads."
]
}
]
]);
