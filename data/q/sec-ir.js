// sec-ir — generated from src/sec-ir-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Incident Response / Digital Forensics Analyst. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["sec-ir"] = (QB["sec-ir"] || []).concat([
["Role", "What does an incident response analyst do, and how is it different from a SOC analyst?", "**Why they ask:** they want to confirm you understand where IR sits in the security lifecycle.\n\n**Answer:**\n\"A SOC analyst mostly does detection and triage — monitoring alerts, deciding what's a false positive, and escalating real threats. Incident response takes over once something is confirmed: I lead the structured handling of an actual breach from start to finish. That means scoping how far the attacker got, containing the threat, eradicating it, recovering systems, and doing the forensics and the lessons-learned. So the SOC asks 'is this real?' and IR asks 'it's real — now how bad is it, how did they get in, how do we stop it, and how do we make sure they're gone?' Digital forensics is the investigative side: preserving and analyzing evidence — disk, memory, logs — to reconstruct exactly what happened. In a smaller team one person does both; the mindset shift is from alerting to full investigation and remediation.\"\n\nTip: SOC = detect/triage; IR = handle the confirmed incident end to end; forensics = evidence-based reconstruction.", "B", "M", null, {"t":1,"f":["What's the difference between an event, an alert, and an incident?","An event is any observed occurrence, an alert is an event flagged as potentially suspicious, and an incident is a confirmed violation or imminent threat to security — IR engages at the incident stage."]}],
["Framework", "Walk me through the phases of the incident response lifecycle.", "**Why they ask:** a structured methodology is what keeps a chaotic incident under control.\n\n**Answer:**\n\"I follow the standard lifecycle — the common frameworks are SANS's six steps and NIST's four. The SANS version is preparation, identification, containment, eradication, recovery, and lessons learned. Preparation is everything you do before: tooling, logging, playbooks, and the IR plan. Identification is confirming and scoping the incident. Containment stops the bleeding — isolating affected systems so it doesn't spread — often in short-term and long-term stages. Eradication removes the root cause: the malware, the backdoor, the compromised account. Recovery restores systems to normal and monitors to be sure the threat's actually gone. Lessons learned is the post-incident review that feeds back into preparation. NIST collapses these into preparation, detection and analysis, containment/eradication/recovery, and post-incident activity. The discipline matters because under pressure it's easy to skip to 'rebuild it' and miss that the attacker still has access.\"\n\nTip: Name the SANS six (or NIST four), and stress that structure prevents skipping containment or eradication under pressure.", "D", "S", null, {"t":1,"f":["Why separate containment from eradication?","Containment quickly limits damage and spread even before you fully understand the threat, while eradication removes the root cause — rushing straight to 'clean it' risks acting before you've scoped how far the attacker reached."]}],
["Containment", "A workstation is actively compromised with suspected malware spreading. What are your first moves?", "**Why they ask:** they want to see you contain quickly without destroying evidence.\n\n**Answer:**\n\"First, contain to stop spread: I isolate the host from the network — network containment or an EDR isolate action — rather than yanking it offline blindly. Critically, I think about evidence before I power anything off, because shutting down loses volatile data like running processes and the memory image. So where possible I capture volatile data first — memory, active connections, logged-in users — then isolate. I identify scope: is this one host or is the malware lateral-moving, and what account or credential is involved? If credentials may be compromised, I move to disable or reset those so the attacker can't just hop elsewhere. I keep a timeline and notify the right people per the IR plan. The balance is speed to contain versus preserving what I'll need to understand how it happened — I don't nuke the host and lose the story.\"\n\nTip: Isolate (not just unplug), capture volatile data before shutdown, scope lateral movement, handle credentials, document.", "D", "S", null, {"t":1,"f":["Why isolate via the network instead of just shutting the machine down?","Shutting down destroys volatile evidence in RAM — running malware, injected code, encryption keys, network connections — so network isolation stops spread while preserving the memory you may need for forensics."]}],
["Forensics", "Explain the order of volatility and why it matters in evidence collection.", "**Why they ask:** collecting evidence in the wrong order destroys the most fragile data first.\n\n**Answer:**\n\"Order of volatility means you collect the most fleeting evidence first, because some data vanishes the moment you act. The rough hierarchy: CPU registers and cache are the most volatile, then RAM and running state — processes, network connections, memory — then temporary files and swap, then the disk, then remote logging and archival data, and finally things like physical configuration. The practical rule is to capture memory before you power off, because a reboot or shutdown wipes RAM, where a lot of malware actually lives, including fileless threats that never touch disk. If I grab the disk image first and then the machine gets rebooted, I may have lost the single best evidence of what was running. So I sequence collection from most to least volatile, and I document each step for integrity.\"\n\nTip: Collect most-volatile first (RAM before disk); a shutdown destroys memory where fileless malware lives.", "D", "S", null, {"t":0,"f":["Why is memory analysis so valuable against modern malware?","Because fileless and in-memory malware may never write to disk — the evidence of injected code, decrypted payloads, and live connections exists only in RAM, so a memory capture is often the only place to find it."]}],
["Chain of custody", "What is chain of custody and why do you maintain it even if a case won't go to court?", "**Why they ask:** evidence integrity underpins both legal admissibility and investigative trust.\n\n**Answer:**\n\"Chain of custody is the documented, unbroken record of who collected each piece of evidence, when, how it was handled, stored, and transferred — so you can prove it wasn't altered. In forensics I also preserve integrity technically: I work from a forensic image, not the original, and I hash the evidence — say with SHA-256 — at collection and verify the hash matches later to prove nothing changed. I maintain this even when I don't expect litigation, for two reasons: you often don't know at the start whether an incident becomes a legal or regulatory matter, insurance claim, or HR case, and even internally, conclusions carry weight only if the evidence is demonstrably trustworthy. It's cheap insurance — sloppy handling can make solid findings worthless if they're ever challenged.\"\n\nTip: Documented, unbroken custody plus working from hashed forensic images; maintain it because any incident can become legal.", "D", "S", null, {"t":1,"f":["Why work from a forensic image and hash rather than the original drive?","So the original is preserved untouched as the authoritative source and all analysis happens on a verified copy — the matching hash proves the image is identical and that your work didn't alter the evidence."]}],
["Analysis", "How do you investigate how an attacker got in and what they did — the root cause?", "**Why they ask:** without root cause, you'll remediate symptoms and the attacker returns.\n\n**Answer:**\n\"I reconstruct the attack as a timeline by correlating evidence from multiple sources: endpoint telemetry and EDR, system and security logs, authentication logs, firewall and proxy logs, and the forensic artifacts on the host. I'm looking for the initial access vector — phishing, an exposed service, stolen credentials — then the sequence: execution, persistence mechanisms, privilege escalation, lateral movement, and whether data was accessed or exfiltrated. Mapping observed behaviors to a framework like MITRE ATT&CK helps me structure it and spot gaps. Indicators of compromise — malicious hashes, IPs, domains, odd scheduled tasks — let me hunt for the same activity elsewhere. The goal is a defensible story: here's patient zero, here's how they got in, here's everywhere they went, here's what they touched. If I can't explain the initial access, I'm not done, because I can't be sure I've closed the door.\"\n\nTip: Build a timeline by correlating logs and artifacts, find initial access and the full kill chain, map to ATT&CK, hunt IOCs.", "D", "S", null, {"t":1,"f":["Why is finding 'patient zero' and initial access so important?","Because if you don't know how they first got in, you can clean every known host and still leave the original vulnerability or backdoor open, letting the attacker walk right back in."]}],
["Scenario", "You get a ransomware detection across multiple servers. Walk me through your response.", "**Why they ask:** ransomware is the highest-impact common incident and tests the whole process under pressure.\n\n**Answer:**\n\"Speed and structure both matter. First containment: isolate affected systems and, given lateral spread, I may need to segment broadly to stop encryption from reaching more hosts and backups — attackers often target backups first. I identify scope: which systems are hit, which are still clean, and whether it's still actively spreading. I preserve evidence — a sample of the ransomware, affected system images, and logs — both for analysis and because it may be a reportable, possibly criminal matter. I work to find the initial access and whether data was exfiltrated, since modern ransomware often steals data and threatens to leak it, which changes the legal and notification picture. In parallel, the business side assesses recovery from backups. I would not advise on paying — that's a business and legal decision with no guarantee — my job is to contain, investigate, preserve, and support clean recovery. And I follow the IR plan's notification steps: leadership, legal, possibly regulators and law enforcement.\"\n\nTip: Contain fast (protect backups), scope, preserve evidence, find initial access and exfiltration, support clean recovery, follow notification plan.", "D", "X", null, {"t":1,"f":["Why does data exfiltration change the ransomware response?","Because 'double extortion' means the data was stolen as well as encrypted, so even if you restore from backup you may face a breach-notification obligation and leak threat — it becomes a data-breach case, not just an availability problem."]}],
["Communication", "How do you communicate during an active incident to technical and non-technical stakeholders?", "**Why they ask:** poor communication during an incident causes panic, bad decisions, and legal exposure.\n\n**Answer:**\n\"I tailor it to the audience and stick to facts. For executives and the business, I give clear, honest status without jargon: what we know, what we don't yet know, business impact, what we're doing, and what decisions I need from them — and I'm careful to distinguish confirmed facts from working hypotheses, because early incident information is often wrong. For the technical team, I coordinate tasks and share indicators and findings precisely. I keep a running incident log with timestamps, which doubles as documentation. I'm deliberate about channels — if the normal environment may be compromised, I use out-of-band communication so the attacker isn't reading our response. And I involve legal early on anything touching notification or privilege. The failure mode is either a black box that leaves leadership guessing or speculation presented as fact that triggers a premature public statement.\"\n\nTip: Audience-appropriate, fact-based, separate confirmed from hypothesis, keep a timestamped log, use out-of-band channels, involve legal early.", "D", "S", null, {"t":0,"f":["Why use out-of-band communication during an incident?","If the attacker is in your email or chat, discussing your containment plan on those systems tips them off — a separate, trusted channel keeps your response private."]}],
["Prevention", "After an incident, how do you turn it into improvement — and why is the post-incident review so important?", "**Why they ask:** the whole point of IR is a learning loop that makes the next incident less likely.\n\n**Answer:**\n\"The lessons-learned phase is where an incident pays dividends, so I treat it as mandatory, not optional. Soon after recovery, I run a blameless post-incident review: a factual timeline of what happened, how we detected it, how we responded, what worked, and what slowed us down. Then concrete, owned action items — a patch or configuration gap that enabled it, a detection we lacked, a playbook step that was unclear, a logging blind spot that made investigation hard. Blameless matters because if people fear punishment, they hide information and you lose the real root cause. I also feed the technical IOCs and TTPs back into detections so we'd catch a repeat faster. An organization that handles an incident and learns nothing is just waiting to handle the same one again, so closing that loop is the measure of a mature program.\"\n\nTip: Blameless review, factual timeline, owned action items on real gaps, feed IOCs/TTPs into detection; the learning loop is the point.", "D", "S", null, {"t":0,"f":["Why insist the post-incident review be blameless?","Because fear of blame makes people conceal mistakes and details, which buries the true root cause — a blameless culture gets you the honest information you need to actually fix the systemic gap."]}],
["Technical", "What are indicators of compromise versus indicators of attack, and how do you use them?", "**Why they ask:** it tests whether you think in artifacts or in attacker behavior.\n\n**Answer:**\n\"Indicators of compromise are the forensic breadcrumbs that something bad happened or is present — a malicious file hash, a known-bad IP or domain, a suspicious registry key or scheduled task. They're concrete and great for hunting the same threat across the environment and for sharing threat intel. Indicators of attack are about behavior and intent — the pattern of actions, like a process spawning a command shell that then reaches out to the internet and starts enumerating accounts, regardless of the specific file involved. IOAs are more resilient because attackers easily change a hash or IP but can't as easily change the underlying technique. In practice I use both: IOCs to quickly scope and find known-bad, and IOA/behavioral detection, often mapped to ATT&CK, to catch novel threats that don't match any known indicator. Relying only on IOCs means you only catch yesterday's attack.\"\n\nTip: IOCs = artifacts for hunting/known-bad; IOAs = resilient behavioral patterns; use both, lean on behavior for novel threats.", "D", "S", null, {"t":0,"f":["Why are IOAs considered more durable than IOCs?","Because an attacker can trivially change a file hash, IP, or domain to evade IOC matching, but the underlying behavior — the technique they must perform to achieve their goal — is much harder to alter."]}],
["Behavioral", "Tell me about a high-pressure situation and how you kept a clear head.", "**Why they ask:** IR is defined by pressure, and composure drives good decisions.\n\n**Answer:**\n\"I'd describe a real incident where the pressure was high and information was incomplete, and emphasize how I managed myself and the process. The key habits: fall back on the methodology rather than reacting ad hoc, because structure is what keeps you from skipping containment or jumping to conclusions; separate what I actually know from what I'm guessing; and prioritize — contain the active damage first, investigate thoroughly second. I delegate clearly if there's a team, keep the timeline updated, and communicate calmly so I'm not amplifying panic around me. I also know when to pause and think for thirty seconds rather than act on adrenaline, and when to call for help or escalate. The attackers want defenders to be rushed and sloppy; staying methodical under pressure is genuinely the skill.\"\n\nTip: Lean on methodology, separate fact from hypothesis, contain first then investigate, communicate calmly, know when to escalate.", "B", "S", null, {"t":0,"f":["How do you avoid tunnel vision during a stressful incident?","By sticking to the structured process, periodically stepping back to re-scope rather than fixating on one host, and using a second analyst or checklist to challenge assumptions I might be locked onto."]}],
["Why", "Why incident response and forensics specifically, and what makes someone good at it?", "**Why they ask:** they want durable motivation for a demanding, on-call discipline.\n\n**Answer:**\n\"I'm drawn to IR because it's the sharp end of security — it's investigative, puzzle-driven work where you reconstruct what really happened from fragments of evidence, under real stakes and time pressure. I like that it rewards both technical depth and clear thinking, and that a good investigation materially reduces harm and makes the whole organization more resilient. What makes someone good at it is a mix: deep curiosity to keep digging until the story is complete, methodical discipline so you don't cut corners, calm under pressure, strong documentation habits, and the honesty to say 'I don't know yet' instead of guessing. I'm realistic that it can mean being on call and handling bad days, but that's exactly when the work matters most. I want to keep deepening my forensic and detection skills and be someone a team trusts in a crisis.\"\n\nTip: Connect investigative, high-stakes work to your strengths: curiosity, methodical discipline, composure, documentation, and honesty.", "B", "M", null, {"t":0,"f":["What's the hardest part of IR for you?","The on-call unpredictability and the need to stay rigorous on a long, stressful incident when you're tired — maintaining the discipline not to cut corners late in a response is where it's genuinely tested."]}]
]);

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
