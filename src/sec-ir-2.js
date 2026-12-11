// Incident Response — part 2
QB["sec-ir"] = (QB["sec-ir"] || []).concat([
[
"IR Lifecycle",
"Walk me through the incident response lifecycle.",
"**Why they ask:** framework knowledge.\n\n**Answer:**\n\"Following NIST: preparation, detection and analysis, containment, eradication and recovery, and post-incident activity. Preparation — playbooks, logging, contacts — decides how well the rest goes.\"\n\nTip: Preparation is everything.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which phase is most often skipped?",
"Post-incident lessons learned."
]
}
],
[
"Ransomware",
"How would you respond to a ransomware incident?",
"**Why they ask:** common scenario.\n\n**Answer:**\n\"Isolate affected systems quickly, preserve evidence, identify the strain and entry point, check backups, assess data exfiltration, involve legal, leadership and possibly law enforcement, and restore from clean backups after eradication. Communication is coordinated through the incident commander.\"\n\nTip: Isolate, preserve, assess exfiltration.",
"D",
"S",
null,
{
"f": [
"Should you pay the ransom?",
"It's a business and legal decision; payment doesn't guarantee recovery and may have sanctions risk."
]
}
],
[
"Triage",
"How do you triage an alert in the SIEM?",
"**Why they ask:** daily work.\n\n**Answer:**\n\"Check the alert details, enrich with context like asset criticality and user, look for related events, decide if it's a true positive, and escalate with a clear summary. Document decisions to tune rules.\"\n\nTip: Enrich and document.",
"B",
"E",
null,
{
"f": [
"What is a false positive rate problem?",
"Too many false alerts cause fatigue and missed real threats."
]
}
],
[
"Forensics",
"How do you preserve evidence during an incident?",
"**Why they ask:** forensics.\n\n**Answer:**\n\"Capture memory and disk images before shutting down where possible, record hashes, keep chain of custody, and collect logs centrally. Containment actions should be balanced against evidence loss.\"\n\nTip: Memory before shutdown.",
"D",
"M",
null,
{
"f": [
"Why capture memory?",
"Some malware lives only in memory and disappears on reboot."
]
}
],
[
"Communication",
"How do you communicate during a major incident?",
"**Why they ask:** leadership.\n\n**Answer:**\n\"Set an incident commander, a regular update cadence, a single source of truth, and tailored messages for executives, technical teams and legal. Be factual and clear about what's known and unknown.\"\n\nTip: Known versus unknown.",
"B",
"M",
null,
{
"f": [
"When do you involve legal?",
"Early, especially if personal data or regulatory notification may be involved."
]
}
],
[
"Playbooks",
"What makes a good IR playbook?",
"**Why they ask:** preparation.\n\n**Answer:**\n\"Clear triggers, roles, step-by-step actions, decision points, contacts and communication templates. Playbooks are tested with tabletop exercises and updated after incidents.\"\n\nTip: Test with tabletops.",
"B",
"M",
null,
{
"f": [
"What is a tabletop exercise?",
"A discussion-based simulation of an incident to test plans and roles."
]
}
],
[
"Cloud IR",
"How is incident response different in the cloud?",
"**Why they ask:** modern environments.\n\n**Answer:**\n\"Logs come from cloud services like CloudTrail; resources are short-lived so snapshots matter; identity is the main attack path; and the shared responsibility model decides what the provider covers. Automation helps isolate resources quickly.\"\n\nTip: Identity is the perimeter.",
"D",
"M",
null,
{
"f": [
"How do you isolate a compromised cloud VM?",
"Change its security group to block traffic and snapshot disks for analysis."
]
}
],
[
"BEC",
"How do you investigate a business email compromise?",
"**Why they ask:** common incident.\n\n**Answer:**\n\"Check mailbox rules, sign-in logs for unusual locations, MFA changes and OAuth apps; reset credentials and revoke sessions; find what emails were sent or read; and work with finance on any fraudulent payments.\"\n\nTip: Check forwarding rules.",
"D",
"M",
null,
{
"f": [
"What is a common BEC indicator?",
"New inbox rules forwarding or hiding emails."
]
}
],
[
"Metrics",
"Which IR metrics do you track?",
"**Why they ask:** performance.\n\n**Answer:**\n\"Mean time to detect, mean time to respond and contain, number of incidents by type, false positive rates and recurring root causes.\"\n\nTip: MTTD and MTTR.",
"B",
"M",
null,
{
"f": [
"How do you reduce MTTD?",
"Better logging coverage, tuned detections and threat hunting."
]
}
],
[
"Lessons Learned",
"How do you run a post-incident review?",
"**Why they ask:** improvement.\n\n**Answer:**\n\"Blameless discussion of the timeline, what worked, what didn't, root cause, and concrete actions with owners and dates. Track actions to completion.\"\n\nTip: Blameless with owners.",
"B",
"M",
null,
{
"f": [
"Why blameless?",
"People share facts openly, which reveals real system gaps."
]
}
],
[
"Why IR",
"Why incident response?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"I like high-pressure problem solving and protecting the organization when it matters most. Every incident teaches something, and improving defenses afterwards is rewarding.\"\n\nTip: Show calm under pressure.",
"B",
"E",
null,
{
"f": [
"How do you avoid burnout in IR?",
"Rotations, good handoffs and time off after major incidents."
]
}
]
]);
