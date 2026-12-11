// hw-rf — deepen
QB["hw-rf"] = (QB["hw-rf"] || []).concat([
[
"Link Budget",
"How do you calculate a link budget?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Transmit power plus antenna gains minus path loss and other losses gives received power, compared against receiver sensitivity to find margin.\"\n\nTip: Margin.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What is free-space path loss?",
"Signal loss over distance in free space, increasing with frequency and distance."
]
}
],
[
"Impedance",
"Why is impedance matching important?",
"**Why they ask:** fundamentals.\n\n**Answer:**\n\"It maximizes power transfer and reduces reflections, measured with return loss or VSWR, using matching networks.\"\n\nTip: VSWR.",
"B",
"M",
null,
{
"f": [
"What is a Smith chart?",
"A tool to design and visualize impedance matching."
]
}
],
[
"Testing",
"Which RF test equipment do you use?",
"**Why they ask:** lab skills.\n\n**Answer:**\n\"Spectrum analyzers, vector network analyzers, signal generators and power meters.\"\n\nTip: VNA.",
"B",
"M",
null,
{
"f": [
"What does a VNA measure?",
"S-parameters like reflection and transmission."
]
}
],
[
"Noise",
"What is noise figure?",
"**Why they ask:** receiver design.\n\n**Answer:**\n\"How much a component degrades signal-to-noise ratio. The first stages dominate total noise figure, so a low-noise amplifier goes first.\"\n\nTip: LNA first.",
"D",
"M",
null,
{
"f": [
"What is the Friis formula?",
"A formula for total noise figure of cascaded stages."
]
}
],
[
"Compliance",
"How do you handle EMC and regulatory testing?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"Design with good grounding and shielding, pre-scan in the lab, and test for FCC or CE requirements.\"\n\nTip: Pre-scan.",
"B",
"M",
null,
{
"f": [
"What is FCC Part 15?",
"US rules for unintentional and intentional radio emissions."
]
}
]
]);
