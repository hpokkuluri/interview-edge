// en-structural — generated from src/en-structural-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Structural Engineer. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["en-structural"] = (QB["en-structural"] || []).concat([
["Role", "What does a structural engineer do?", "**Why they ask:** the opening question to frame the role.\n\n**Answer:**\n\"I design and check the load-carrying parts of a structure — foundations, columns, beams, slabs, connections, lateral systems — so it safely resists gravity, wind, seismic and other loads over its life. I take the architect's concept, work out the load paths, size members, detail connections, and produce structural drawings and calculations that a contractor can build and a reviewer can approve. The whole job is making sure forces have a clear, safe path from where they're applied down into the ground.\"\n\nTip: Lead with 'safe load path to the ground' — it's the core idea.", "B", "M", null, {"t":1,"f":["What do you mean by 'load path'?","The continuous route a load follows — say roof to beam to column to foundation to soil; if any link is missing or weak, the structure fails there."]}],
["Loads", "Walk me through the types of loads you design for.", "**Why they ask:** foundational competence.\n\n**Answer:**\n\"Dead loads are the permanent self-weight of the structure and finishes. Live loads are occupancy and movable loads — people, furniture, storage — with minimums set by code for each use. Then environmental loads: wind, snow, rain, seismic, and sometimes ice or flood. I also consider lateral earth pressure, thermal, and construction loads. I combine them using code load combinations, both strength (LRFD) and service, because the worst case isn't every load at its maximum at once — it's the governing combination.\"\n\nTip: Dead, live, environmental — then combinations, not just peaks.", "D", "M", null, {"t":1,"f":["Why use load combinations instead of adding all maxes?","Because loads like full live plus full seismic plus full wind rarely coincide; codes apply factors that give a realistic but conservative governing case."]}],
["Codes", "Which codes and standards do you work from?", "**Why they ask:** structural work is code-driven.\n\n**Answer:**\n\"In the US the building code (IBC) is the legal framework, and it references the material and loading standards. ASCE 7 gives loads and combinations. For steel I use AISC 360 and the Steel Construction Manual; for concrete, ACI 318; for wood, the NDS; for masonry, TMS 402. Local amendments and the authority having jurisdiction can override. I always confirm which code edition is adopted for the project jurisdiction, because that governs everything downstream.\"\n\nTip: Name IBC + ASCE 7 + the material standards; mention checking the adopted edition.", "D", "M", null, {"t":1,"f":["Why does the code edition matter?","Loads, seismic maps and detailing rules change between editions; designing to the wrong one can mean a rejected permit or an unsafe result."]}],
["Analysis", "How would you size a simply-supported steel beam?", "**Why they ask:** they want to see you actually do the engineering.\n\n**Answer:**\n\"Take a say 20-foot simply-supported beam with a uniform load w. The max moment is wL²/8 and max shear is wL/2. If w is 2 kips/ft, M = 2×20²/8 = 100 kip-ft. I pick a section whose design flexural strength φMn exceeds 100 kip-ft — for A992 steel φMn = 0.9×Fy×Zx, so I need Zx of about 100×12 / (0.9×50) ≈ 27 in³, which a W12×26 or W14×22 covers. Then I check shear, and critically deflection — often L/360 for live load governs over strength for longer spans.\"\n\nTip: Show wL²/8, pick a section, then check shear and deflection — deflection often governs.", "D", "S", null, {"t":1,"f":["Why does deflection often govern long spans?","Strength grows with section modulus but stiffness depends on moment of inertia; on long spans a beam strong enough can still sag past the L/360 serviceability limit."]}],
["Lateral", "How do buildings resist lateral loads from wind and earthquakes?", "**Why they ask:** lateral design is where many structures actually fail.\n\n**Answer:**\n\"Through a lateral force-resisting system that collects horizontal loads at the floors (acting as diaphragms) and carries them down to the foundation. Common systems are moment frames, braced frames, and shear walls. Wind is largely a pressure load you can estimate from ASCE 7; seismic is inertial — it depends on the building's mass and stiffness, so a heavier or stiffer building attracts more force. I make sure the diaphragms, collectors and the vertical system form a complete, continuous lateral load path.\"\n\nTip: Diaphragm → vertical system (frame/wall) → foundation; wind is pressure, seismic is inertial.", "D", "S", null, {"t":1,"f":["Why does a stiffer building attract more seismic force?","Seismic demand is tied to acceleration; stiffer, shorter-period buildings generally see higher accelerations, so the force isn't just about strength — ductility and detailing matter."]}],
["Seismic", "What is ductility and why does it matter in seismic design?", "**Why they ask:** core seismic concept.\n\n**Answer:**\n\"Ductility is a structure's ability to deform well beyond yield without losing much strength — to bend and absorb energy instead of snapping. In seismic design we generally don't design elastically for the full earthquake force; that would be wildly expensive. Instead we design for a reduced force using an R factor and detail the structure to yield in a controlled, ductile way at chosen locations. A special moment frame, detailed for ductility, can ride out a large quake with damage but no collapse — a brittle system might fail suddenly.\"\n\nTip: Ductility lets us design for reduced force and rely on controlled yielding, not brittle failure.", "D", "S", null, {"f":["What's the R factor?","A response modification factor that reduces the design seismic force to account for a system's ductility and overstrength — higher R for more ductile, better-detailed systems."]}],
["Concrete", "How is reinforced concrete designed to work, and what's a key failure mode to avoid?", "**Why they ask:** material fundamentals.\n\n**Answer:**\n\"Concrete is strong in compression but weak in tension, so steel rebar is placed where tension occurs — the bottom of a simple beam, the top over supports. We design the section so it fails in a ductile, tension-controlled way: the steel yields and gives warning before the concrete crushes. The failure mode to avoid is brittle shear failure, which is sudden, so I check shear carefully and provide stirrups. I also watch development length, so bars are anchored enough to actually reach yield.\"\n\nTip: Rebar takes tension; aim for ductile tension-controlled flexure, avoid brittle shear.", "D", "S", null, {"f":["Why is shear failure more dangerous than flexural?","Flexure gives warning through deflection and cracking; shear failure is sudden and brittle with little warning, so codes keep shear capacity comfortably above flexural."]}],
["Foundations", "How do you choose between a shallow and a deep foundation?", "**Why they ask:** foundations tie structure to the real site.\n\n**Answer:**\n\"It comes down to the loads and what the soil can safely carry. If competent bearing soil is near the surface and the allowable bearing pressure comfortably supports the column loads, I use shallow foundations — spread footings or a mat. If the surface soils are weak, compressible, or the loads are very high, I go deep — piles or drilled shafts that transfer load to stronger strata or through skin friction. I lean heavily on the geotechnical report for allowable bearing, settlement, and groundwater; I don't guess at soil capacity.\"\n\nTip: Match foundation type to soil capacity and loads; rely on the geotech report.", "B", "M", null, {"t":1,"f":["Why can't you just assume a bearing capacity?","Soil varies enormously site to site; an assumed value can be unconservative and cause settlement or failure, so a geotechnical investigation sets the real allowable values."]}],
["Connections", "Why are connections often the critical part of a steel design?", "**Why they ask:** connections are a common weak point.\n\n**Answer:**\n\"Because the members can be perfectly sized but the structure only works if the forces actually transfer between them. Connections are where load paths meet, and historically failures and collapses have traced to connections — bolts, welds, or the limit states around them like bolt shear, bearing, block shear, and weld capacity. They also have to match the design intent: a connection modeled as a pin must actually be flexible, and a moment connection must transfer moment. I detail them explicitly rather than leaving them to assumption.\"\n\nTip: Members can be fine but connections carry the load path — design them to match the assumed behavior.", "D", "S", null, {"f":["What's block shear?","A limit state where a block of material tears out at a bolted connection — rupture on the tension plane combined with shear on the perpendicular plane; it must be checked explicitly, not assumed."]}],
["Serviceability", "A beam passes strength checks but the client complains the floor feels bouncy. What's going on?", "**Why they ask:** real-world serviceability vs strength.\n\n**Answer:**\n\"Strength and serviceability are different. The beam can be strong enough and still feel bouncy because floor vibration is driven by stiffness, mass and damping — not ultimate capacity. Long, light, open floors have low natural frequencies that people's footfalls can excite. I'd evaluate it against a floor-vibration guide like AISC Design Guide 11, and if it's a problem, increase stiffness (deeper members), add mass, or adjust the framing layout. It's a classic case where meeting code strength isn't the whole job.\"\n\nTip: Vibration is a stiffness/mass/damping issue, separate from strength — check AISC DG11.", "D", "S", null, {"t":1,"f":["Why doesn't making the beam stronger fix bounce?","Strength and stiffness aren't the same; a high-strength shallow member can still be flexible — you need more moment of inertia or mass, not more capacity."]}],
["Review", "How do you check your own work and catch errors before drawings go out?", "**Why they ask:** structural errors have real consequences.\n\n**Answer:**\n\"I do independent sanity checks separate from the detailed calc — rough hand calcs, order-of-magnitude checks, and comparing to similar past projects to see if member sizes feel right. I verify the load path is continuous end to end. I have a second engineer do an independent review of calculations and drawings, because fresh eyes catch what you've become blind to. And I make sure the drawings actually match the calcs, since the contractor builds the drawings, not my spreadsheet.\"\n\nTip: Hand-check, independent review, and confirm drawings match the calcs.", "B", "M", null, {"f":["Why hand-check a computer model?","Software does exactly what you input, including your mistakes; a rough hand calc catches a bad input or a model that's giving an unreasonable answer."]}],
["Ethics", "You're asked to stamp a design you have concerns about to keep a project on schedule. What do you do?", "**Why they ask:** professional responsibility is central to a PE.\n\n**Answer:**\n\"My stamp means I take professional responsibility for public safety, and that obligation outranks the schedule. I wouldn't seal something I have genuine concerns about. I'd raise the specific issue clearly, do the analysis to resolve it, and if it checks out, fine — but if it doesn't, I won't sign off. I'd look for ways to keep the project moving that don't compromise safety, and document my position. Protecting the public is the whole point of licensure.\"\n\nTip: Public safety and the PE stamp outrank schedule — resolve the concern, don't seal doubt.", "D", "S", null, {"t":1,"f":["What does sealing a drawing actually mean?","That a licensed engineer takes legal and professional responsibility that the work meets the standard of care and applicable codes — it's not a formality."]}],
["Behavioral", "Tell me about a challenging structural problem you solved.", "**Why they ask:** real problem-solving.\n\n**Answer (example):**\n\"On a renovation we found an existing transfer beam was overloaded once new loads were added, but there was no room for a deeper member and the space had to stay open. I evaluated options, ran the numbers on each, and went with a steel plate reinforcement scheme that boosted capacity within the existing depth, detailing the connection to the existing beam so the new load actually engaged the reinforcement. I coordinated closely with the contractor on sequencing so the beam was never overstressed during installation.\"\n\nTip: Pick a real constraint, show the options you weighed and how you checked the fix.", "D", "S", null, {"f":["How do you handle unknowns in existing structures?","Field investigation, exposing conditions where you can, conservative assumptions where you can't, and sometimes material testing — never assume the original was built as drawn."]}],
["Closing", "Why structural engineering?", "**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I like that it combines physics and math with something physical and lasting — the buildings and bridges I work on are real and people rely on them being safe. There's a real weight of responsibility that I find motivating rather than daunting. And there's always a puzzle: every site, load and architecture is a little different, so the fundamentals stay the same but the problem is never quite the same twice.\"\n\nTip: Tangible, responsible, and intellectually varied — show genuine engagement.", "B", "M", null, {"f":["What area do you want to grow in?","Name one honestly — say seismic design, bridges, or forensic/existing-structure work — with why it interests you."]}]
]);

// en-structural — deepen
QB["en-structural"] = (QB["en-structural"] || []).concat([
[
"Loads",
"What loads do you consider in structural design?",
"**Why they ask:** fundamentals.\n\n**Answer:**\n\"Dead loads, live loads, snow, wind, seismic, and special loads like equipment or impact, combined per code using load combinations like ASCE 7 with LRFD or ASD.\"\n\nTip: Load combinations.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What's the difference between LRFD and ASD?",
"LRFD uses factored loads and resistance factors; ASD uses allowable stresses with safety factors."
]
}
],
[
"Materials",
"When would you choose steel versus concrete?",
"**Why they ask:** design judgment.\n\n**Answer:**\n\"Steel for long spans, speed and lighter weight; concrete for fire resistance, mass, durability and cost in some markets. Often hybrid systems are used.\"\n\nTip: Trade-offs.",
"B",
"M",
null,
{
"f": [
"What is post-tensioned concrete?",
"Concrete with tendons tensioned after curing to reduce cracking and allow thinner slabs."
]
}
],
[
"Software",
"Which structural software have you used?",
"**Why they ask:** tools.\n\n**Answer:**\n\"ETABS, SAP2000, RAM, RISA and Revit for coordination, with hand calculations to check results.\"\n\nTip: Hand-check software.",
"B",
"E",
null,
{
"f": [
"Why check software results by hand?",
"Input errors can produce wrong designs that look right."
]
}
],
[
"Inspections",
"What do you look for during site inspections?",
"**Why they ask:** construction phase.\n\n**Answer:**\n\"Rebar size, spacing and cover, connections, bolts and welds, formwork, and compliance with drawings and specs. Document deviations and issue corrective instructions.\"\n\nTip: Rebar cover.",
"B",
"M",
null,
{
"f": [
"What is an RFI?",
"A request for information to clarify design documents."
]
}
],
[
"Licensing",
"Why is the PE license important?",
"**Why they ask:** career.\n\n**Answer:**\n\"It allows signing and sealing drawings and taking legal responsibility. Many states require an SE license for significant structures.\"\n\nTip: PE then SE.",
"B",
"E",
null,
{
"f": [
"What exams lead to a PE?",
"The FE exam, then the PE exam after experience."
]
}
]
]);
