// tr-maintenance — generated from src/tr-maintenance-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Industrial Maintenance Tech / Millwright. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["tr-maintenance"] = (QB["tr-maintenance"] || []).concat([
["Role", "What does an industrial maintenance technician do?", "**Why they ask:** the opening question.\n\n**Answer:**\n\"I keep production equipment running — troubleshooting and repairing mechanical, electrical, hydraulic, pneumatic, and control systems, doing preventive maintenance, and responding fast when a line goes down. Downtime costs a plant huge money by the minute, so the job is part firefighting (getting a breakdown fixed fast) and part prevention (PMs and predictive maintenance so it doesn't break in the first place). I'm a generalist across many systems, which is what makes the work interesting — you never know what the next call will be.\"\n\nTip: 'Downtime costs by the minute' — speed and prevention both matter.", "B", "M", null, {"t":1,"f":["What's the difference between reactive and preventive maintenance?","Reactive is fixing it after it breaks; preventive is scheduled upkeep to stop failures before they happen — and predictive uses data to catch wear early."]}],
["Electrical", "How do you troubleshoot a machine that stopped running?", "**Why they ask:** the core daily task.\n\n**Answer:**\n\"I start safe — understand the machine, then check the obvious: E-stops, safety interlocks and guards (a tripped light curtain or door switch stops everything), power, and any fault on the HMI or PLC. I use the electrical prints and work the circuit: is the PLC getting its inputs, are outputs firing, are the sensors and relays working. I narrow mechanical vs electrical vs control. Modern machines show fault codes on the HMI, which point me to the area. Systematic troubleshooting from safety circuits through controls to the actual fault finds it fast, which is what matters when a line's down.\"\n\nTip: Check E-stops/interlocks and the HMI fault first — fastest wins.", "D", "M", null, {"t":1,"f":["Why check safety interlocks first on a dead machine?","A tripped interlock — a door switch, light curtain, or E-stop — will shut the machine down completely, and it's a quick, common cause to rule out first."]}],
["Controls", "What is a PLC and how do you work with one?", "**Why they ask:** PLCs run modern equipment.\n\n**Answer:**\n\"A Programmable Logic Controller is the industrial computer that controls the machine — it reads inputs (sensors, switches) and drives outputs (motors, valves, solenoids) based on its program, usually ladder logic. For troubleshooting I go online with the PLC to watch the logic live: which inputs are on, which rungs aren't making true, which output isn't firing — that tells me whether it's a failed sensor, a wiring problem, or the process itself. I can read ladder logic and force or monitor I/O to pinpoint faults. Understanding the PLC turns a mysterious stoppage into a traceable logic problem.\"\n\nTip: Going online to watch I/O and ladder logic live is the pro troubleshooting move.", "D", "S", null, {"t":1,"f":["How does watching the PLC I/O help?","You see exactly which input isn't coming in or output isn't firing, so you know whether it's a sensor, wiring, or logic issue — not guessing."]}],
["Mechanical", "How do you properly align a motor and pump coupling?", "**Why they ask:** misalignment is a top failure cause.\n\n**Answer:**\n\"Misalignment destroys bearings, seals, and couplings and wastes energy, so precision alignment matters. I check for soft foot first (an uneven base that rocks), then align both angular and parallel (offset) misalignment using dial indicators or a laser alignment tool to the manufacturer's tolerance, shimming the feet as needed. I don't eyeball it or use a straightedge for anything precise. Good alignment dramatically extends equipment life — a lot of 'bad bearing' repeat failures are really an alignment problem that was never fixed.\"\n\nTip: Laser/dial alignment, check soft foot, both angular and parallel.", "D", "S", null, {"f":["What is soft foot?","When a machine's base doesn't sit flat and one foot rocks, distorting the frame when bolted down — it must be corrected before aligning or the alignment won't hold."]}],
["Mechanical", "How do you diagnose a bearing that's failing?", "**Why they ask:** bearings are the most common mechanical failure.\n\n**Answer:**\n\"Early signs are noise (grinding, whining), vibration, and heat. I listen with a stethoscope or use vibration analysis, which can catch a bad bearing well before it fails catastrophically. I check for excessive play, lubrication issues (over- or under-greased both kill bearings), and look at the failure mode when I pull it — the wear pattern tells me why it failed (misalignment, contamination, overload, lubrication). Catching a bearing early with predictive methods lets me replace it on a planned basis instead of during an unplanned breakdown.\"\n\nTip: Vibration analysis to catch it early; read the failure mode to find the cause.", "D", "M", null, {"f":["Why read the bearing's failure pattern?","The wear marks reveal the root cause — misalignment, contamination, overload, or lubrication — so you fix that, not just replace the bearing and have it fail again."]}],
["Systems", "What's the difference between hydraulic and pneumatic systems?", "**Why they ask:** both are everywhere in a plant.\n\n**Answer:**\n\"Both transmit power with a fluid, but hydraulics use incompressible oil at high pressure for heavy force and precise control — presses, heavy actuators. Pneumatics use compressible air at lower pressure for faster, lighter, cleaner motion — clamps, light actuators, tooling. Hydraulics make big force; pneumatics make fast, simple motion. Troubleshooting differs: with air I check supply pressure, leaks (air leaks waste a lot of energy), water in the lines, and valves; with hydraulics, fluid condition, pressure, and internal leakage. Knowing which system and its behavior guides the diagnosis.\"\n\nTip: 'Hydraulics = high force/precision; pneumatics = fast/light/clean.'", "D", "M", null, {"f":["Why are air leaks a big deal in a plant?","Compressed air is expensive to produce, so leaks waste significant energy and money continuously — finding and fixing them is a real cost saver."]}],
["Safety", "What is lockout/tagout and why is it critical?", "**Why they ask:** it prevents deaths in industrial settings.\n\n**Answer:**\n\"LOTO is isolating and locking out every energy source — electrical, hydraulic, pneumatic, mechanical, stored (springs, capacitors, raised loads) — before working on equipment, so it can't start up or release energy while someone's in it. I apply my own lock and tag, verify zero energy (try to start it, check gauges), and only I remove my lock. People get crushed, electrocuted, or caught when a machine energizes unexpectedly during maintenance. LOTO is non-negotiable — I've seen the consequences of skipping it, and no repair is worth a life.\"\n\nTip: Isolate ALL energy sources (including stored), verify zero energy, your own lock.", "D", "M", null, {"t":1,"f":["Why verify zero energy after locking out?","To confirm the isolation actually worked and no stored or secondary energy remains — you try to start it and check gauges before trusting it's safe."]}],
["Prevention", "How does preventive and predictive maintenance reduce downtime?", "**Why they ask:** modern maintenance strategy.\n\n**Answer:**\n\"Preventive maintenance is scheduled service — lubrication, inspections, replacing wear parts on a schedule — so equipment doesn't fail unexpectedly. Predictive goes further, using data like vibration analysis, thermography, oil analysis, and current monitoring to detect wear early and fix it just in time, before failure but without wasting part life. Both beat reactive 'run to failure,' which causes unplanned downtime, collateral damage, and overtime. A good program catches problems during planned windows, which keeps the plant running and saves far more than it costs.\"\n\nTip: Predictive (vibration, thermography, oil analysis) catches failure before it happens.", "D", "S", null, {"f":["What is thermography in maintenance?","Using an infrared camera to find hot spots — loose electrical connections, overloaded circuits, bad bearings — before they fail, during normal operation."]}],
["Behavioral", "Tell me about a breakdown you solved under pressure.", "**Why they ask:** real experience with downtime stakes.\n\n**Answer (example):**\n\"A critical line went down mid-shift with the plant losing money every minute and everyone watching. I stayed methodical instead of panicking — checked the HMI fault, went online with the PLC, and found a failed proximity sensor that wasn't confirming a position, so the machine faulted. I verified it, replaced it, and had the line running in under an hour. Staying systematic under pressure found it fast, where thrashing would have taken much longer.\"\n\nTip: Show staying methodical under downtime pressure beats panic.", "D", "M", null, {"f":["Why stay methodical when everyone wants it fixed now?","Pressure tempts you to guess and swap parts, which wastes more time; systematic troubleshooting actually finds the fault fastest."]}],
["Electrical", "How do you troubleshoot a three-phase motor that won't run or trips?", "**Why they ask:** motors are everywhere in a plant.\n\n**Answer:**\n\"First the safe basics with power locked out where possible — check for obvious signs (burnt smell, tripped overload, blown fuse). I verify incoming voltage on all three phases (a lost phase, 'single-phasing,' overheats and trips a motor), check the overload relay and contactor, and megger or measure the windings for shorts, opens, or ground faults. I check it's not a mechanical load problem — a seized bearing or jammed driven equipment draws high current and trips it. Measuring current on each phase shows imbalance. I isolate whether it's supply, the starter, the motor, or the load, rather than just resetting the overload and hoping.\"\n\nTip: Check for a lost phase and measure winding/current — don't just reset the overload.", "D", "S", null, {"f":["What is single-phasing and why is it bad?","A three-phase motor losing one phase — it tries to run on two, drawing excessive current and overheating, which burns out the windings if the overload doesn't trip fast."]}],
["Mechanical", "How do you properly install and tension belts and chains?", "**Why they ask:** power transmission basics.\n\n**Answer:**\n\"For belts, correct tension is key — too loose slips and wears, too tight overloads bearings and shafts. I tension to spec (deflection or a tension gauge), make sure sheaves are aligned, and replace matched sets together. For chains, proper tension with a little slack, good lubrication, and sprocket alignment and wear checks — a worn sprocket chews up a new chain. Misalignment and wrong tension are the common causes of premature belt, chain, and bearing failure, so I take the time to align and tension correctly rather than eyeballing it, which pays off in far longer component life.\"\n\nTip: Align sheaves/sprockets and tension to spec — eyeballing causes early failures.", "D", "M", null, {"f":["Why replace belts in matched sets?","Belts stretch with use; mixing a new belt with old ones means the new one carries uneven load, so they're replaced as a matched set to share the load evenly."]}],
["Closing", "Why industrial maintenance?", "**Why they ask:** motivation.\n\n**Answer:**\n\"I like being a generalist problem-solver across mechanical, electrical, hydraulic, and controls — every day is different and there's real urgency and satisfaction in getting production back up. It's in-demand, pays well, can't be outsourced, and keeps getting more technical with automation and PLCs, so there's always more to learn. I take pride in keeping the plant running and in preventing the breakdowns before they happen.\"\n\nTip: Broad problem-solving, high stakes, strong demand.", "B", "E", null, {"f":["Where do you want to grow?","Toward lead/maintenance supervisor, controls and automation specialization, or reliability engineering — tailor to your interests and stage."]}]
]);

// tr-maintenance — deepen
QB["tr-maintenance"] = (QB["tr-maintenance"] || []).concat([
[
"PM",
"What is preventive maintenance and why does it matter?",
"**Why they ask:** reliability.\n\n**Answer:**\n\"Scheduled inspections and servicing to prevent failures — lubrication, filter changes, inspections — reducing downtime and repair costs.\"\n\nTip: Prevent failures.",
"B",
"E",
null,
{
"t": 1,
"f": [
"What is predictive maintenance?",
"Using condition data like vibration or temperature to predict failures."
]
}
],
[
"Troubleshooting",
"How do you troubleshoot a machine that stopped?",
"**Why they ask:** diagnostics.\n\n**Answer:**\n\"Talk to the operator, check alarms and safety interlocks, lock out if needed, test power, controls, sensors and mechanical parts in a logical order, fix the root cause and document.\"\n\nTip: Root cause.",
"B",
"M",
null,
{
"f": [
"What is a common hidden cause?",
"A faulty sensor or limit switch."
]
}
],
[
"Electrical",
"What electrical skills do maintenance techs need?",
"**Why they ask:** skills.\n\n**Answer:**\n\"Reading schematics, using multimeters, troubleshooting motors, starters, VFDs and PLC inputs and outputs, all with lockout and safety.\"\n\nTip: Schematics.",
"B",
"M",
null,
{
"f": [
"What is a VFD?",
"A variable frequency drive that controls motor speed."
]
}
],
[
"CMMS",
"How do you use a CMMS?",
"**Why they ask:** systems.\n\n**Answer:**\n\"Log work orders, record parts and labor, schedule PMs, and track equipment history to find repeat failures.\"\n\nTip: Equipment history.",
"B",
"E",
null,
{
"f": [
"Why record history?",
"To find patterns and improve reliability."
]
}
],
[
"Safety",
"What safety practices are most important?",
"**Why they ask:** safety.\n\n**Answer:**\n\"Lockout/tagout, PPE, confined space and hot work permits, fall protection, and never bypassing safety guards.\"\n\nTip: Never bypass guards.",
"B",
"E",
null,
{
"f": [
"When is a confined space permit needed?",
"When entering spaces with hazards like toxic air or engulfment."
]
}
]
]);
