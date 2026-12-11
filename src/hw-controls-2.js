// hw-controls — deepen
QB["hw-controls"] = (QB["hw-controls"] || []).concat([
[
"PID",
"Explain PID control and how you tune it.",
"**Why they ask:** core concept.\n\n**Answer:**\n\"Proportional responds to current error, integral removes steady-state error, derivative dampens changes. I tune by starting with P, adding I to remove offset, then D if overshoot is a problem, using methods like Ziegler-Nichols or model-based tuning, then testing on the real system.\"\n\nTip: P, then I, then D.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What causes integral windup?",
"The integral term growing when the actuator is saturated; anti-windup limits it."
]
}
],
[
"Stability",
"How do you check a control system is stable?",
"**Why they ask:** analysis.\n\n**Answer:**\n\"Using Bode plots for gain and phase margins, root locus, or step response tests, with enough margin for model uncertainty.\"\n\nTip: Gain and phase margin.",
"D",
"S",
null,
{
"f": [
"What is a good phase margin?",
"Often 45 to 60 degrees."
]
}
],
[
"PLC",
"What PLC experience do you have?",
"**Why they ask:** industrial controls.\n\n**Answer:**\n\"Ladder logic and structured text on platforms like Allen-Bradley and Siemens, I/O configuration, HMI integration and safety interlocks.\"\n\nTip: Name platforms.",
"B",
"M",
null,
{
"f": [
"What is a safety PLC?",
"A PLC designed for safety functions with redundancy and certification."
]
}
],
[
"Modeling",
"How do you model a system for control design?",
"**Why they ask:** modeling.\n\n**Answer:**\n\"Derive physics-based equations or identify models from test data, validate with measurements, and simulate in tools like MATLAB/Simulink.\"\n\nTip: Validate the model.",
"D",
"M",
null,
{
"f": [
"What is system identification?",
"Building models from measured input-output data."
]
}
],
[
"Testing",
"How do you test controls safely?",
"**Why they ask:** safety.\n\n**Answer:**\n\"Simulation and hardware-in-the-loop first, then staged testing on hardware with limits and emergency stops.\"\n\nTip: HIL.",
"B",
"M",
null,
{
"f": [
"What is HIL testing?",
"Testing real controllers against simulated plants."
]
}
]
]);
