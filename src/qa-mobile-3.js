// qa-mobile — top-up
QB["qa-mobile"] = (QB["qa-mobile"] || []).concat([
[
"Devices",
"How do you choose which devices to test on?",
"**Why they ask:** coverage.\n\n**Answer:**\n\"Use analytics on user devices and OS versions, cover top models, screen sizes and OS versions, and use device clouds for wider coverage.\"\n\nTip: Analytics-driven.",
"B",
"M",
null,
{
"f": [
"What is a device cloud?",
"A service with many real devices you can test on remotely."
]
}
],
[
"Network",
"How do you test apps under poor network conditions?",
"**Why they ask:** resilience.\n\n**Answer:**\n\"Use network throttling to simulate slow, lossy or offline conditions, check loading states, retries, offline caching and error messages.\"\n\nTip: Offline behavior.",
"B",
"M",
null,
{
"f": [
"What should happen offline?",
"Clear messages and saved data that syncs when online."
]
}
],
[
"Store",
"What do you check before an app store release?",
"**Why they ask:** release.\n\n**Answer:**\n\"Store guidelines compliance, permissions explanations, crash-free rate in beta, version numbers, screenshots and release notes, and staged rollout plans.\"\n\nTip: Staged rollout.",
"B",
"M",
null,
{
"f": [
"What is a staged rollout?",
"Releasing to a small percentage of users first."
]
}
]
]);
