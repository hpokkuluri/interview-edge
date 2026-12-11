// hc-him — generated from src/hc-him-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Health Information Manager / HIM Director. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["hc-him"] = (QB["hc-him"] || []).concat([
["Role", "What does a Health Information Manager do?", "**Why they ask:** the opening, to confirm you grasp the breadth of HIM.\n\n**Answer:**\n\"I'm responsible for the integrity, security, availability and governance of patient health information. That spans the medical record lifecycle: documentation standards, the health record system, release of information, coding oversight, data quality, retention and destruction, and privacy and security compliance under HIPAA. I lead the HIM department and partner with clinicians, IT, compliance and revenue cycle. The through-line is that accurate, complete, protected health information underpins patient care, billing, legal defensibility and reporting — my job is to make sure that record can be trusted.\"\n\nTip: Frame HIM as stewardship of the record's integrity, access and compliance.", "B", "M", null, {"t":1,"f":["What's the difference between HIM and health IT?","Health IT runs the systems and infrastructure; HIM owns the information itself — its quality, governance, privacy, release and lifecycle regardless of the system it lives in."]}],
["HIPAA", "Explain the HIPAA Privacy Rule and the Security Rule.", "**Why they ask:** HIPAA is the backbone of the role.\n\n**Answer:**\n\"The Privacy Rule governs how protected health information can be used and disclosed — it sets the 'minimum necessary' standard, patients' rights to access and amend their records, and when authorization is required versus permitted disclosures like treatment, payment and operations. The Security Rule applies specifically to electronic PHI and requires administrative, physical and technical safeguards — access controls, audit logs, encryption where appropriate, risk analysis. Privacy is about who can see and share information and why; Security is about protecting the electronic form of it.\"\n\nTip: Privacy = use and disclosure rules; Security = safeguards for electronic PHI.", "D", "S", null, {"t":1,"f":["What is 'minimum necessary'?","The principle that you use or disclose only the minimum PHI needed for the purpose — you don't share the whole record when a portion suffices."]}],
["ROI", "How do you manage release of information properly?", "**Why they ask:** ROI is a core HIM function with real legal exposure.\n\n**Answer:**\n\"Release of information has to be both responsive and compliant. I'd ensure every request is validated — the requester's identity and authority, a valid authorization where required, and the correct patient — before anything is released, and that we release only what's authorized under minimum necessary. I'd track turnaround against the access timelines patients are entitled to, log every disclosure for accounting purposes, and train staff to spot the tricky cases: psychotherapy notes, substance use records under 42 CFR Part 2, and minors, which have stricter rules. Speed matters, but a wrongful disclosure is the real risk.\"\n\nTip: Validate authority, apply minimum necessary, and watch the specially protected categories.", "D", "S", null, {"t":1,"f":["Why are substance use records treated differently?","42 CFR Part 2 gives federally-assisted substance use treatment records extra protection — generally requiring specific consent to disclose, stricter than standard HIPAA."]}],
["Breach", "How do you handle a suspected privacy breach?", "**Why they ask:** breach response is a defining HIM/compliance responsibility.\n\n**Answer:**\n\"I'd contain it first — stop ongoing exposure and secure the information. Then investigate: what was disclosed, to whom, how, and how many patients. I'd run the risk assessment the Breach Notification Rule requires to determine whether it's a reportable breach, document everything, and coordinate with compliance and legal. If reportable, there are notification obligations to affected individuals, HHS and sometimes media, within defined timeframes. Finally, root cause and corrective action so it doesn't recur. Calm, documented, by-the-rule response is what protects patients and the organization.\"\n\nTip: Contain, investigate, run the risk assessment, notify if required, then fix the root cause.", "D", "S", null, {"f":["Does every improper disclosure require notification?","No — a risk assessment determines the probability PHI was compromised; low-risk incidents may not be reportable, but the assessment and documentation are mandatory."]}],
["Data quality", "How do you ensure the integrity and quality of the health record?", "**Why they ask:** data quality is central to HIM and affects care and billing.\n\n**Answer:**\n\"I'd focus on completeness, accuracy, timeliness and consistency. Concretely: documentation standards and chart completion monitoring so records aren't left deficient, controls against copy-paste and note bloat that undermine accuracy, record reconciliation, and patient identity integrity — preventing duplicate medical record numbers and overlays that merge two patients' data. I'd audit regularly and work with clinical documentation and coding teams. Poor data quality isn't abstract: it causes wrong care decisions, denied claims and legal risk, so I'd make it measurable and own the metrics.\"\n\nTip: Name completeness, accuracy, patient identity integrity and documentation standards.", "D", "S", null, {"f":["What's a patient record 'overlay'?","When one patient's information is mistakenly recorded under another patient's record — a serious safety risk HIM works to prevent and correct."]}],
["Coding", "How does HIM oversee coding and its link to reimbursement?", "**Why they ask:** coding governance sits under HIM and drives revenue and compliance.\n\n**Answer:**\n\"HIM typically oversees the coding function that translates documentation into ICD-10 and CPT codes, which drive reimbursement and reporting. My role is governance: coding accuracy and productivity, coding audits, staying current with coding rules and payer requirements, and the coding compliance program — making sure codes are supported by documentation, never upcoded. I'd partner with clinical documentation integrity so the record supports the right code, and track metrics like coding accuracy and DNFB — discharged not final billed. Accurate coding is both a revenue and a compliance issue.\"\n\nTip: Governance of accuracy and compliance — coding must always be documentation-supported.", "D", "S", null, {"f":["What is DNFB?","Discharged Not Final Billed — accounts discharged but not yet billed, often stuck on incomplete documentation or coding; a key revenue-cycle and HIM metric."]}],
["Governance", "What is information governance in a healthcare setting?", "**Why they ask:** IG is a maturing HIM leadership domain.\n\n**Answer:**\n\"Information governance is the organization-wide framework for managing information as a strategic asset across its lifecycle — policies for data quality, privacy and security, retention and destruction, and appropriate use, with clear accountability. In healthcare it means treating patient and operational data consistently no matter which system or department holds it. HIM is a natural leader here because we already steward the record. Good IG reduces risk, improves data trustworthiness for analytics and reporting, and controls the cost of keeping information forever.\"\n\nTip: IG = managing information as an asset across its lifecycle, with HIM as a natural leader.", "D", "S", null, {"f":["Why does retention matter?","Keeping records too long raises risk and cost; destroying them too soon breaks legal and regulatory requirements — a defensible, consistent retention schedule balances both."]}],
["Retention", "How do you set and enforce a record retention policy?", "**Why they ask:** retention is a concrete HIM responsibility with legal stakes.\n\n**Answer:**\n\"I'd build a retention schedule grounded in the strictest applicable requirement — state law, federal rules, Medicare conditions, and legal or litigation hold needs often set longer periods than you'd expect, and minors' records run from the age of majority. The schedule covers how long each record type is kept and how it's destroyed securely when the period ends. I'd enforce it consistently and document destruction. The two failure modes are keeping everything forever, which raises risk and cost, and premature destruction, which can be legally catastrophic — so a defensible, followed schedule is the goal.\"\n\nTip: Base retention on the strictest applicable rule; document secure destruction.", "D", "S", null, {"f":["What's a legal hold?","A directive to preserve records relevant to anticipated or active litigation, overriding the normal retention schedule until the hold is released."]}],
["Scenario", "A physician asks you to delete a note they regret writing. What do you do?", "**Why they ask:** tests understanding of record integrity and the legal record.\n\n**Answer:**\n\"I wouldn't delete it. The medical record is a legal document and an entry that was part of care can't just be erased — that destroys integrity and can look like tampering. The correct path is an amendment or addendum: the original stays, and a corrected or clarifying entry is added with a reason, author and timestamp, so the record shows what happened and the correction. I'd explain this to the physician empathetically — the process protects them too. Audit trails exist precisely so changes are transparent, not hidden.\"\n\nTip: Never delete — use a documented amendment/addendum that preserves the original.", "D", "S", null, {"t":1,"f":["What's the difference between an amendment and a correction?","A correction fixes a clear error (e.g., wrong value) with the original still visible; an amendment adds clarifying information later — both preserve the original entry and are tracked."]}],
["Leadership", "How do you lead and develop an HIM department?", "**Why they ask:** the director-level role is about people and operations.\n\n**Answer:**\n\"I'd set clear standards and metrics — ROI turnaround, coding accuracy, chart completion, privacy incidents — and make performance visible. I'd invest in staff credentials and ongoing education, because coding rules and regulations change constantly, and cross-train for resilience. As the field shifts toward remote coding and more analytics, I'd support that transition and the technology behind it. And I'd build strong partnerships with clinical, IT, compliance and revenue cycle, because HIM only succeeds cross-functionally. My aim is a capable, compliant, respected department that's seen as a partner, not a records back office.\"\n\nTip: Set metrics, invest in credentials, and build cross-functional partnerships.", "D", "S", null, {"f":["Why emphasize ongoing education?","Coding systems, payer rules and regulations change continually; a team that isn't current makes errors that cost revenue and create compliance risk."]}],
["Tech", "How are EHRs and new technology changing HIM?", "**Why they ask:** to see you're forward-looking, not stuck in a paper-records mindset.\n\n**Answer:**\n\"The shift from paper to EHR moved HIM from filing records to governing electronic data — identity management, audit logs, interoperability and data exchange via standards like HL7 and FHIR, and patient access through portals. Analytics has made clean, well-governed data a strategic asset. And AI-assisted coding and documentation tools are emerging, which can boost productivity but need human oversight for accuracy and compliance. My posture is to embrace these tools where they genuinely help while keeping the guardrails — the technology changes, but the need for trustworthy, protected, well-governed information doesn't.\"\n\nTip: Embrace EHR, interoperability and AI tools while holding the governance guardrails.", "D", "S", null, {"f":["What is FHIR?","Fast Healthcare Interoperability Resources — a modern standard for exchanging healthcare data between systems via APIs, enabling interoperability and patient data access."]}],
["Judgment", "Release-of-information turnaround is slow and complaints are rising. How do you fix it?", "**Why they ask:** an operational problem-solving test under compliance constraints.\n\n**Answer:**\n\"I'd diagnose before reacting — pull the data on where requests stall: intake, validation, fulfillment, or a staffing gap. Often it's manual validation bottlenecks or volume outstripping staff. I'd streamline without cutting compliance corners: better request intake, clearer workflows, possibly technology to automate validation and tracking, and right-sizing staff or vendor support. I'd set and monitor turnaround targets against the access timelines patients are legally owed. The fix has to improve speed and keep every release compliant — I won't trade one for the other.\"\n\nTip: Diagnose the bottleneck with data; speed up without weakening compliance.", "D", "S", null, {"f":["Could you outsource ROI?","Yes — many organizations use ROI vendors to handle volume, but HIM still owns oversight, compliance and the vendor's performance."]}],
["Closing", "Why health information management?", "**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I'm drawn to the intersection of healthcare, data, law and ethics. The health record touches patient safety, privacy, revenue and legal defensibility all at once, and I like being the steward who makes sure it can be trusted. It's detail-oriented, compliance-heavy work, which suits me, but it's also increasingly strategic as data becomes central to care. Protecting patients' information and enabling it to be used well for their care is meaningful to me.\"\n\nTip: Connect motivation to stewardship, patient privacy and the growing strategic value of data.", "B", "M", null, {"f":["What's your strongest HIM strength?","Pick one — compliance/privacy expertise, data governance, or department leadership — and give a concrete example."]}]
]);

// hc-him — deepen
QB["hc-him"] = (QB["hc-him"] || []).concat([
[
"Release of Information",
"How do you handle requests for medical records?",
"**Why they ask:** privacy.\n\n**Answer:**\n\"Verify the requester's identity and authorization, release only what's permitted under HIPAA, log disclosures and meet timelines.\"\n\nTip: Minimum necessary.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is the minimum necessary standard?",
"Using or disclosing only the information needed for the purpose."
]
}
],
[
"Record Integrity",
"How do you maintain record integrity in the EHR?",
"**Why they ask:** data quality.\n\n**Answer:**\n\"Correct patient identification, managing duplicate records, controlling amendments and late entries, and audit trails.\"\n\nTip: Duplicate records.",
"B",
"M",
null,
{
"f": [
"How do you fix a merged record error?",
"Unmerge carefully and correct both records with documentation."
]
}
],
[
"Retention",
"How long are medical records kept?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"Depends on state law and record type, often 6 to 10 years for adults and longer for minors. Policies define retention and destruction.\"\n\nTip: State law.",
"B",
"E",
null,
{
"f": [
"How are records destroyed?",
"Securely by shredding or certified destruction, with documentation."
]
}
],
[
"Coding Oversight",
"How does HIM support coding quality?",
"**Why they ask:** revenue cycle.\n\n**Answer:**\n\"Audits, education, query processes, and monitoring denials and productivity.\"\n\nTip: Audits.",
"B",
"M",
null,
{
"f": [
"What is DNFB?",
"Discharged not final billed — accounts waiting for coding or documentation."
]
}
],
[
"Interoperability",
"What does interoperability mean for HIM?",
"**Why they ask:** modern practice.\n\n**Answer:**\n\"Sharing health information safely between systems using standards like HL7 and FHIR and health information exchanges.\"\n\nTip: FHIR.",
"D",
"M",
null,
{
"f": [
"What is FHIR?",
"A modern standard for exchanging health data using APIs."
]
}
]
]);
