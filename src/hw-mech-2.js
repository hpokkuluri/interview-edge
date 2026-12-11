// hw-mech — deepen
QB["hw-mech"] = (QB["hw-mech"] || []).concat([
[
"Design",
"Walk me through a mechanical design process.",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Requirements, concepts, analysis and calculations, CAD models, design reviews, prototypes, testing and release with drawings and tolerances.\"\n\nTip: Requirements first.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What do design reviews check?",
"Requirements, manufacturability, cost, risks and test plans."
]
}
],
[
"Tolerances",
"How do you perform a tolerance stack-up?",
"**Why they ask:** analysis.\n\n**Answer:**\n\"Identify the dimension chain, add worst-case or statistical tolerances, and check fit and function at the limits.\"\n\nTip: Worst-case versus RSS.",
"D",
"M",
null,
{
"f": [
"When use statistical stack-up?",
"For high-volume parts where worst case is too conservative."
]
}
],
[
"Materials",
"How do you choose materials?",
"**Why they ask:** selection.\n\n**Answer:**\n\"Consider strength, stiffness, weight, thermal properties, corrosion, cost and manufacturability.\"\n\nTip: Trade-offs.",
"B",
"M",
null,
{
"f": [
"When choose aluminum over steel?",
"When weight matters more than strength per size and cost."
]
}
],
[
"Thermal",
"How do you handle thermal design for electronics enclosures?",
"**Why they ask:** thermal.\n\n**Answer:**\n\"Estimate heat loads, use conduction, convection and heat sinks or fans, simulate with CFD and test temperatures.\"\n\nTip: Simulate and test.",
"D",
"M",
null,
{
"f": [
"What is thermal resistance?",
"How much temperature rises per watt through a path."
]
}
],
[
"DFM",
"What is design for manufacturing?",
"**Why they ask:** manufacturability.\n\n**Answer:**\n\"Designing parts to be easy and cheap to make: simple geometry, standard features, reasonable tolerances and fewer parts.\"\n\nTip: Fewer parts.",
"B",
"M",
null,
{
"f": [
"Who do you involve for DFM?",
"Manufacturing engineers and suppliers early."
]
}
]
]);
