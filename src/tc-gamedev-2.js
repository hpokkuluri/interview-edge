// tc-gamedev — deepen
QB["tc-gamedev"] = (QB["tc-gamedev"] || []).concat([
[
"Game Loop",
"Explain the game loop.",
"**Why they ask:** fundamentals.\n\n**Answer:**\n\"Each frame the game processes input, updates game state and physics, then renders. Using delta time keeps movement consistent across frame rates.\"\n\nTip: Delta time.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Why use fixed timestep for physics?",
"For stable, deterministic physics."
]
}
],
[
"Performance",
"How do you optimize game performance?",
"**Why they ask:** optimization.\n\n**Answer:**\n\"Profile first, reduce draw calls, use LOD and culling, pool objects to avoid garbage collection spikes, and optimize hot code.\"\n\nTip: Profile first.",
"D",
"M",
null,
{
"f": [
"What is object pooling?",
"Reusing objects instead of creating and destroying them."
]
}
],
[
"Engines",
"Which engines have you used?",
"**Why they ask:** tools.\n\n**Answer:**\n\"Unity with C# and Unreal with C++ and Blueprints, choosing based on project needs.\"\n\nTip: Know both.",
"B",
"E",
null,
{
"f": [
"When choose Unreal?",
"High-end 3D graphics and large teams."
]
}
],
[
"Collaboration",
"How do you work with designers?",
"**Why they ask:** teamwork.\n\n**Answer:**\n\"Build tools and parameters so designers can tune gameplay without code changes, and iterate on feedback.\"\n\nTip: Designer tools.",
"B",
"M",
null,
{
"f": [
"What is a gameplay prototype?",
"A quick build to test if a mechanic is fun."
]
}
]
]);
