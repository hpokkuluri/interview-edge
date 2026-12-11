// ora-epm — deepen
QB["ora-epm"] = (QB["ora-epm"] || []).concat([
[
"Scenario",
"Finance says Planning actuals don't match Fusion GL. How do you investigate?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"Check the load period, ledger and currency filters, workbench kickouts for unmapped members, mapping changes, and journals posted in Fusion after the last load. Drill through to compare.\"\n\nTip: Kickouts and timing.",
"D",
"M",
null,
{
"t": 1,
"f": [
"How do you prevent timing differences?",
"Reload after GL close or lock periods first."
]
}
],
[
"Metadata",
"How do you add a new cost center to EPM?",
"**Why they ask:** maintenance.\n\n**Answer:**\n\"Add the member to the dimension through EDM or metadata load, set properties and parent, refresh the database, update mappings, then reload data.\"\n\nTip: Refresh after metadata.",
"B",
"M",
null,
{
"f": [
"What happens if you forget to refresh?",
"New members aren't available in the cube for data."
]
}
],
[
"Security Design",
"How do you design EPM security for 300 planners?",
"**Why they ask:** security.\n\n**Answer:**\n\"Use groups by function and entity, assign roles to groups, apply member-level access on Entity and other key dimensions, and audit regularly.\"\n\nTip: Groups.",
"B",
"M",
null,
{
"f": [
"What is inheritance in EPM security?",
"Access applied to a parent can pass down to its descendants."
]
}
],
[
"Backups",
"How are EPM applications backed up?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Oracle creates daily maintenance snapshots; teams also download snapshots with EPM Automate and keep them for recovery and audit.\"\n\nTip: Download snapshots.",
"B",
"E",
null,
{
"f": [
"How long are snapshots kept by Oracle?",
"Recent daily snapshots are kept for a limited period, so export important ones."
]
}
]
]);
