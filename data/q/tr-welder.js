// tr-welder — generated from src/tr-welder-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Welder / Fabricator. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["tr-welder"] = (QB["tr-welder"] || []).concat([
["Processes", "What are the main welding processes and when do you use each?", "**Why they ask:** foundational knowledge.\n\n**Answer:**\n\"The four common ones: Stick (SMAW) — versatile, works outdoors and on dirty or rusty metal, good for structural and field work. MIG (GMAW) — fast and easy, great for production and thinner material, but needs shielding gas so it's less good outdoors. TIG (GTAW) — the most precise and clean, for thin material, stainless, aluminum, and anything that has to look good, but it's slow. Flux-cored (FCAW) — like MIG but self-shielded or gas-shielded, good for thick structural and outdoor work. I pick based on material, position, location, and quality needed.\"\n\nTip: Name the process AND when it fits — that shows real experience.", "D", "M", null, {"t":1,"f":["Why is TIG used for aluminum and stainless?","It gives precise heat control and a clean weld with no spatter, which thin and corrosion-sensitive materials like stainless and aluminum need."]}],
["Processes", "Why can't you MIG weld outdoors easily?", "**Why they ask:** practical process knowledge.\n\n**Answer:**\n\"MIG uses a shielding gas (like CO2 or argon mix) flowing from the nozzle to protect the molten puddle from the air. Even a light breeze blows that gas away, so you get porosity — the weld fills with gas bubbles and is weak. Outdoors or in wind, stick or self-shielded flux-cored is better because their shielding comes from the electrode's flux, which isn't blown away. So I match the process to the environment — MIG indoors, stick or flux-core in the field.\"\n\nTip: 'Wind blows the shielding gas away — porosity.' Classic knowledge check.", "D", "M", null, {"t":1,"f":["What is porosity in a weld?","Gas bubbles trapped in the weld metal — it weakens the joint and usually means lost shielding, contamination, or moisture."]}],
["Quality", "What causes a weld to fail or be rejected?", "**Why they ask:** quality is everything in welding.\n\n**Answer:**\n\"Common defects: lack of fusion (the weld didn't melt into the base metal — often too little heat or bad technique), lack of penetration (didn't reach the root), porosity (lost shielding or contamination), cracks (from stress, fast cooling, or hydrogen), undercut (a groove that weakens the edge), and slag inclusions. Most trace back to wrong settings, poor prep, contamination, or technique. I prevent them with proper joint prep, correct amperage and travel speed, clean material, and the right procedure. A weld that looks okay but lacks fusion can fail catastrophically.\"\n\nTip: Lack of fusion/penetration and porosity are the big three — name causes.", "D", "S", null, {"t":1,"f":["What's the difference between lack of fusion and lack of penetration?","Lack of fusion is the weld not bonding to the base metal; lack of penetration is the weld not reaching deep enough into the joint root — both create weak, failure-prone joints."]}],
["Fundamentals", "What do welding positions 1G through 4G mean?", "**Why they ask:** certification and skill level.\n\n**Answer:**\n\"They describe the orientation of the weld. 1G is flat (easiest, gravity helps). 2G is horizontal. 3G is vertical. 4G is overhead (hardest — gravity fights you and you're managing a puddle above your head). G is groove welds; F positions (1F–4F) are fillet welds. Being certified for the harder positions, especially overhead, shows skill because controlling the molten puddle against gravity is the real test. I'm comfortable in all positions, which is what structural and pipe work demand.\"\n\nTip: Overhead (4G) is the hardest — being able to do it signals skill.", "D", "M", null, {"f":["Why is overhead welding the hardest?","Gravity pulls the molten puddle down toward you, so you must control heat and technique precisely to keep it from sagging or falling."]}],
["Blueprints", "How do you read a welding symbol on a blueprint?", "**Why they ask:** you build to the print.\n\n**Answer:**\n\"The welding symbol tells me the joint type, weld size, length and spacing, which side to weld, and the process or finish. The reference line with the arrow points to the joint; information below the line applies to the arrow side, above the line to the other side. The symbol shows fillet vs groove, the leg size, field weld and weld-all-around flags, and any supplementary requirements. Reading it correctly means I weld exactly what the engineer specified — wrong size or wrong side fails inspection and can fail structurally.\"\n\nTip: Arrow side below the line, other side above — the key to reading symbols.", "D", "M", null, {"f":["What does a flag on the welding symbol mean?","A flag at the bend of the reference line means it's a field weld (done on site, not in the shop)."]}],
["Safety", "What are the main safety hazards in welding?", "**Why they ask:** welding has serious hazards.\n\n**Answer:**\n\"Arc radiation that burns eyes ('flash burn') and skin, so proper shade lens and covered skin; fumes and gases that are toxic — especially galvanized (zinc, causes metal fume fever), stainless (hexavalent chromium), so ventilation and respirators; fire and explosion from sparks and from cutting near flammables or sealed/containers; burns; electric shock; and compressed gas cylinder handling. I use the right PPE, ventilate, keep a fire watch, check for flammables, and never weld on a sealed or previously-contained container without purging it. Welding fume and fire are the ones people underestimate.\"\n\nTip: Galvanized fume and fire/explosion risk are strong specifics.", "D", "M", null, {"t":1,"f":["Why is welding galvanized steel dangerous?","Burning the zinc coating releases fumes that cause 'metal fume fever' — flu-like illness — so it needs strong ventilation or a respirator."]}],
["Practical", "How do you prepare a joint before welding?", "**Why they ask:** prep determines weld quality.\n\n**Answer:**\n\"Preparation is most of a good weld. I clean the metal — remove rust, paint, mill scale, oil, and moisture, because contamination causes porosity and weak welds. I bevel or groove thick material so the weld can penetrate to the root, fit the joint tightly with the right gap, and tack it to hold alignment and control distortion. I check the joint matches the print. Good prep and fit-up prevent most defects; you can't fix bad prep with good welding.\"\n\nTip: 'You can't fix bad prep with good welding' — clean, bevel, fit, tack.", "D", "M", null, {"f":["Why bevel thick material?","So the weld can penetrate fully to the root of the joint — a square edge on thick metal leaves the center unfused and weak."]}],
["Quality", "How do you minimize distortion and warping?", "**Why they ask:** fabrication skill.\n\n**Answer:**\n\"Heat makes metal expand and contract, which warps the work. I control it with good fit-up, tack welds to hold position, welding in a balanced sequence (like skip or back-step welding to distribute heat), not overheating with too much amperage or dwell, clamping or fixturing, and sometimes pre-setting the parts to pull back into alignment. On a long seam I'll stitch rather than run it all at once. Managing heat input and sequence is how a fabricator keeps parts dimensionally accurate.\"\n\nTip: Skip/back-step welding and balanced sequence show fabrication know-how.", "D", "S", null, {"f":["What is back-step welding?","Welding short segments in the opposite direction of overall progress, so heat is distributed and the contraction of each segment offsets distortion."]}],
["Certification", "What is a welding certification and WPS?", "**Why they ask:** structural/code welding requires it.\n\n**Answer:**\n\"A welding certification is passing a test weld to a code (like AWS D1.1 for structural steel or ASME for pressure work) in a specific process, position, and material, verified by inspection or testing — it proves I can produce sound welds to that standard. A WPS, Welding Procedure Specification, is the approved recipe: process, filler, amperage, travel speed, preheat, and so on, qualified by a PQR. On code work I weld to the WPS and stay within my certifications. It's how quality and safety are guaranteed on critical structures.\"\n\nTip: Know AWS D1.1 / ASME and what a WPS is.", "D", "M", null, {"f":["What is a WPS?","A Welding Procedure Specification — the qualified, written recipe (process, filler, settings, preheat) that welders must follow on code work to ensure sound welds."]}],
["Behavioral", "How do you handle a weld that didn't pass inspection?", "**Why they ask:** integrity and quality mindset.\n\n**Answer:**\n\"I don't hide it or cover it up — I grind it out and redo it properly, and figure out why it failed so I don't repeat it, whether that's settings, prep, or technique. On structural or pressure work a bad weld can get someone killed, so there's no cutting corners. I'd rather take the time to fix it right. I take pride in welds that pass, and a rejected weld is feedback to improve, not something to argue about or disguise.\"\n\nTip: Own it, grind and redo, find the root cause — never disguise a bad weld.", "D", "M", null, {"f":["Why never grind to hide a bad weld instead of redoing it?","Grinding the surface hides a defect that's still structurally weak underneath — on critical work it can fail and kill someone. You cut it out and reweld."]}],
["Practical", "How do you set amperage and avoid burn-through or lack of penetration?", "**Why they ask:** dialing in settings is a daily skill.\n\n**Answer:**\n\"Amperage is set by material thickness, electrode size, and position — too hot burns through thin material and undercuts; too cold leaves lack of penetration and fusion. A rough guide for stick is roughly the electrode diameter in thousandths as the amperage range, then I fine-tune on a scrap or the actual joint by watching the puddle. Travel speed matters as much — too slow piles up and overheats, too fast leaves a thin, cold bead. I read the puddle and the bead profile and adjust until I get good wetting and penetration without burn-through.\"\n\nTip: Reading the puddle and adjusting on scrap is what dials it in.", "D", "M", null, {"f":["What does too-slow travel speed cause?","Excess heat and buildup — a wide, piled-up bead, possible burn-through on thin metal, and distortion from too much heat input."]}],
["Closing", "Why welding?", "**Why they ask:** motivation.\n\n**Answer:**\n\"I like making things with my hands and the skill and precision it takes — a good weld is part craft, part science. It's in demand across construction, manufacturing, pipelines, and more, pays well, especially for certified and specialized welders, and it can't be outsourced. There's real pride in building something that'll hold strong for decades. And there's always a harder material or position to master.\"\n\nTip: Craftsmanship, strong demand, pride in the result.", "B", "E", null, {"f":["What specialization interests you?","Tailor it — pipe welding, TIG/aerospace, underwater, pressure vessel — the specialized certs pay the most and are in demand."]}]
]);

// tr-welder — deepen
QB["tr-welder"] = (QB["tr-welder"] || []).concat([
[
"Processes",
"Which welding processes are you qualified in?",
"**Why they ask:** skills.\n\n**Answer:**\n\"SMAW stick for structural and field work, GMAW MIG for production, FCAW flux-core for heavy structural, and GTAW TIG for precise and stainless or aluminum work. I'm certified to AWS D1.1 for structural steel.\"\n\nTip: List processes and positions.",
"B",
"E",
null,
{
"t": 1,
"f": [
"What does a 3G or 4G certification mean?",
"Vertical (3G) or overhead (4G) plate welding positions."
]
}
],
[
"Symbols",
"How do you read welding symbols?",
"**Why they ask:** blueprints.\n\n**Answer:**\n\"The reference line, arrow side and other side, weld type like fillet or groove, size, length and pitch, and finish and contour symbols. Tail notes give process or specs.\"\n\nTip: Arrow side versus other side.",
"B",
"M",
null,
{
"f": [
"What does a flag on the symbol mean?",
"Field weld, done at the job site."
]
}
],
[
"Defects",
"What common weld defects do you watch for?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Porosity, undercut, incomplete fusion, lack of penetration, cracks and slag inclusions. Causes include wrong settings, contamination or technique, and I fix them by adjusting and preparing surfaces properly.\"\n\nTip: Prevention through prep.",
"B",
"M",
null,
{
"f": [
"What causes porosity?",
"Contamination, moisture or poor shielding gas coverage."
]
}
],
[
"Safety",
"What safety practices do you follow?",
"**Why they ask:** safety.\n\n**Answer:**\n\"PPE including helmet with correct shade, gloves and jacket, ventilation for fumes, fire watch and hot work permits, and checking cylinders and hoses.\"\n\nTip: Hot work permits.",
"B",
"E",
null,
{
"f": [
"Why is fire watch needed?",
"Sparks can ignite materials and smolder after work stops."
]
}
],
[
"Inspection",
"How are welds inspected?",
"**Why they ask:** quality control.\n\n**Answer:**\n\"Visual inspection first, then NDT like dye penetrant, magnetic particle, ultrasonic or radiography depending on the code and criticality.\"\n\nTip: Visual first.",
"B",
"M",
null,
{
"f": [
"What does UT find?",
"Internal defects like lack of fusion or cracks."
]
}
],
[
"Metals",
"How does welding stainless or aluminum differ from carbon steel?",
"**Why they ask:** materials.\n\n**Answer:**\n\"Stainless needs heat control to avoid distortion and loss of corrosion resistance; aluminum needs clean surfaces, AC TIG or spool gun MIG, and handles heat quickly with oxide layers.\"\n\nTip: Cleanliness for aluminum.",
"D",
"M",
null,
{
"f": [
"Why preheat some steels?",
"To reduce cracking risk in thick or high-carbon steels."
]
}
]
]);
