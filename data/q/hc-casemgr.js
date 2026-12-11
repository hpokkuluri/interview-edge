// hc-casemgr — generated from src/hc-casemgr-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// RN Case Manager / Utilization Review Nurse. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["hc-casemgr"] = (QB["hc-casemgr"] || []).concat([
["Role", "What does an RN case manager do, and how is it different from bedside nursing?", "**Why they ask:** the opener to see if you understand the coordination-and-oversight nature of the role.\n\n**Answer:**\n\"A case manager coordinates a patient's care across the whole episode rather than delivering hands-on care at the bedside. I assess needs, plan safe discharges, coordinate between physicians, therapies, payers and families, and manage utilization so the patient is in the right level of care. The clinical knowledge from bedside nursing is the foundation — I have to understand the diagnosis and trajectory — but the focus shifts from direct care to advocacy, resource coordination, and making sure care is both appropriate and reimbursable. It's nursing judgment applied to the system around the patient.\"\n\nTip: Frame it as coordinating the episode and advocating across the system, built on clinical nursing judgment.", "B", "M", null, {"t":1,"f":["What clinical skill transfers most directly from bedside nursing?","Assessment — reading a patient's clinical picture and trajectory is what lets you judge the right level of care and a safe discharge."]}],
["Utilization", "Explain utilization review and the criteria sets used for it.", "**Why they ask:** UR is a core function and they want to know you can apply medical necessity criteria.\n\n**Answer:**\n\"Utilization review is checking that the care a patient receives is medically necessary and delivered at the appropriate level — inpatient versus observation, continued stay versus ready for discharge. We apply evidence-based screening criteria; the two widely used commercial tools are InterQual and MCG. I compare the documented clinical picture against those criteria to support the level-of-care decision. Importantly, the criteria are screening guidelines — they don't replace physician judgment. If a patient doesn't clearly meet criteria but the physician believes inpatient care is warranted, that goes to a physician advisor for a secondary review rather than me overriding it.\"\n\nTip: Name InterQual/MCG as screening tools that support, not replace, physician judgment; escalate edge cases to a physician advisor.", "D", "S", null, {"t":1,"f":["What do you do when a patient doesn't meet InterQual/MCG criteria?","Refer it to the physician advisor for secondary review — a nurse doesn't override medical necessity, we escalate it."]}],
["Status", "What's the difference between inpatient and observation status, and why does it matter?", "**Why they ask:** status classification has big financial and clinical consequences and is a frequent source of error.\n\n**Answer:**\n\"Inpatient is for patients expected to need hospital care across an extended period; observation is an outpatient status for patients who need monitoring and a decision on whether they'll be admitted or can go home. It matters because it drives reimbursement and the patient's out-of-pocket costs — observation can leave Medicare patients with different cost-sharing and can affect whether a later skilled nursing stay is covered. For Medicare, the Two-Midnight rule guides the expectation: if the physician expects the patient to need hospital care spanning two midnights, inpatient is generally appropriate. Getting status right protects the patient financially and the hospital from denials.\"\n\nTip: Observation is outpatient monitoring; inpatient reflects an expected extended stay — and for Medicare the Two-Midnight rule guides it.", "D", "S", null, {"t":1,"f":["Why can observation status hurt a Medicare patient after discharge?","Time in observation doesn't count toward the qualifying inpatient stay Medicare requires to cover a subsequent skilled nursing facility stay."]}],
["Discharge", "Walk me through how you plan a safe discharge.", "**Why they ask:** discharge planning is central and tests whether you think about safety and the whole post-acute picture.\n\n**Answer:**\n\"Discharge planning starts at admission, not at the end. I assess where the patient is going, who's there to help, and what they'll need — equipment, home health, therapy, transportation, medications they can afford. I identify barriers early: lives alone, stairs, no caregiver, limited funds. Then I coordinate the pieces — arrange post-acute placement or services, confirm follow-up, ensure medication reconciliation and that the patient understands the plan. The goal is a discharge that's clinically safe and actually works in the patient's real life, which is how you prevent avoidable readmissions.\"\n\nTip: Start at admission, surface barriers early, and build a plan that's safe in the patient's actual home situation.", "D", "M", null, {"t":1,"f":["Why start discharge planning at admission?","Because post-acute placement, insurance authorization and caregiver arrangements take time — leaving them to the last day causes unsafe discharges and delays."]}],
["Post-acute", "What are the main post-acute levels of care, and how do you match a patient to one?", "**Why they ask:** choosing the right next setting is a core judgment call.\n\n**Answer:**\n\"The common options are home with or without home health, skilled nursing facility, inpatient rehab, long-term acute care, and hospice. I match based on the patient's medical needs, functional status and ability to participate. For example, inpatient rehab needs a patient who can tolerate several hours of therapy a day and has rehab potential; a skilled nursing facility suits someone needing skilled care but less intensive therapy; long-term acute care is for medically complex patients needing prolonged hospital-level care. I weigh clinical appropriateness, what insurance will authorize, bed availability, and the patient's and family's preference. Right-sizing the setting is both safer and more cost-effective.\"\n\nTip: Match medical and functional needs to the setting — e.g., inpatient rehab requires tolerance for intensive therapy.", "D", "S", null, {"f":["Who qualifies for inpatient rehab versus a skilled nursing facility?","Inpatient rehab needs a patient able to tolerate intensive daily therapy with rehab potential; SNF suits lower-intensity skilled needs."]}],
["Payers", "How do you work with insurance payers on authorizations and continued stay?", "**Why they ask:** payer interaction is a daily reality and they want to know you can do it effectively.\n\n**Answer:**\n\"I provide the clinical information payers need to authorize the admission and each continued stay — the documented severity of illness and intensity of service that justify the level of care. I know their review timelines and submit proactively so authorization doesn't lapse. When a payer's reviewer questions the stay, I present the clinical facts clearly and, if we disagree, escalate to peer-to-peer review between their physician and ours. I document every communication. The aim is to secure appropriate coverage for care the patient genuinely needs — not to game the system, but to make sure strong documentation supports a legitimate stay.\"\n\nTip: Submit clinical justification proactively, know payer timelines, and use peer-to-peer review when a reviewer pushes back.", "D", "S", null, {"f":["What's a peer-to-peer review?","A direct conversation between the payer's physician reviewer and the treating physician to resolve a disputed authorization — the case manager sets it up."]}],
["Denials", "A payer denies continued stay but the physician wants to keep the patient. How do you handle it?", "**Why they ask:** denial management requires both advocacy and process knowledge.\n\n**Answer:**\n\"First I make sure the clinical documentation actually supports the continued stay — often the care is justified but the chart doesn't capture the severity, so I'd work with the physician to document it clearly. Then I'd arrange a peer-to-peer review so our physician can make the case directly to theirs. If it's still denied, I understand the appeal process and escalate accordingly, and I make sure the patient isn't discharged unsafely just because of a payer decision — patient safety drives clinical decisions, reimbursement is a separate conversation. I keep the physician, the patient and utilization leadership informed throughout.\"\n\nTip: Strengthen documentation, pursue peer-to-peer and appeals, but never let a denial force an unsafe discharge.", "D", "S", null, {"t":1,"f":["What's often the real problem behind a continued-stay denial?","Under-documentation — the care is justified, but the chart doesn't capture the severity of illness and intensity of service that support it."]}],
["Documentation", "Why does clinical documentation matter so much in case management?", "**Why they ask:** documentation drives status, reimbursement and defensibility.\n\n**Answer:**\n\"Documentation is the evidence for every level-of-care and medical-necessity decision. If the physician's note doesn't reflect how sick the patient really is or the intensity of treatment, the stay can be denied even though it was appropriate — the care happened, but the record didn't prove it. So I review documentation against criteria and, when there's a gap, I query the physician to capture the clinical reality accurately and compliantly. I never put words in their mouth; I prompt them to document what's clinically true. Good documentation protects the patient's coverage, supports the hospital, and stands up in audit.\"\n\nTip: The chart is the proof — query physicians to document the true severity, never to fabricate it.", "B", "M", null, {"f":["What's the line between a compliant query and an inappropriate one?","A compliant query is non-leading and prompts the physician to document clinical truth; an inappropriate one suggests a diagnosis to boost reimbursement."]}],
["Ethics", "How do you balance the hospital's financial interests with patient advocacy?", "**Why they ask:** case managers sit at a genuine tension point and they want to see your ethical anchor.\n\n**Answer:**\n\"My clinical obligation is to the patient — a safe, appropriate plan of care — and I don't compromise that for cost. The good news is those interests align more than people assume: the right level of care, a safe discharge, and strong documentation are both good for the patient and financially sound, because unsafe discharges cause readmissions and denials cost everyone. When they genuinely conflict, patient safety wins and I escalate rather than cut corners. I won't discharge someone unsafely to save a bed, and I won't push an inappropriate status. Integrity here is non-negotiable because it's both ethical and compliant.\"\n\nTip: Patient safety is the anchor; appropriate care and good documentation usually serve both the patient and the finances.", "D", "S", null, {"f":["When the two genuinely conflict, what wins?","Patient safety — I escalate the conflict rather than discharge unsafely or push an inappropriate status to save cost."]}],
["Coordination", "How do you coordinate care across a complex multidisciplinary team?", "**Why they ask:** herding many providers toward one plan is the daily craft.\n\n**Answer:**\n\"I'm the hub that keeps everyone aligned on the same plan and discharge goal. I use interdisciplinary rounds to pull physicians, nursing, therapy, pharmacy and social work together, surface barriers, and agree on the next steps and estimated discharge date. I follow up relentlessly — chasing the consult that's holding up discharge, confirming the therapy eval happened, making sure orders are in. Communication is everything: I keep the patient and family informed so there are no surprises. When a dozen people touch one patient, someone has to own the whole picture, and that's me.\"\n\nTip: Own the whole picture — use interdisciplinary rounds, chase barriers, and keep the family informed.", "B", "M", null, {"f":["What's the value of interdisciplinary rounds?","They get the whole team aligned on the plan and discharge goal in one place, surfacing barriers early instead of in siloed hand-offs."]}],
["Scenario", "An elderly patient is medically ready for discharge but lives alone with no support. What do you do?", "**Why they ask:** a realistic, common dilemma testing safety judgment and resourcefulness.\n\n**Answer:**\n\"Medically ready doesn't mean safe to go home, so I wouldn't just discharge. I'd assess the real situation — can they manage activities of daily living, medications, meals, and get to follow-up? I'd explore options: home health services, arranging a caregiver, a short skilled nursing stay if they qualify, community resources like Meals on Wheels, or involving family. I'd loop in social work for support systems and benefits. If going home truly isn't safe, I advocate for the appropriate post-acute placement and document why. The patient's safety and dignity drive it; I don't force an unsafe discharge to free the bed.\"\n\nTip: Assess true home safety, mobilize home health and community resources, and advocate for post-acute placement if home isn't safe.", "D", "S", null, {"t":1,"f":["Who's your key partner for the social barriers here?","Social work — for support systems, benefits, caregiver and community resources that a purely clinical plan doesn't cover."]}],
["Metrics", "What metrics is a case management department measured on?", "**Why they ask:** they want to know you understand how the role's performance is judged.\n\n**Answer:**\n\"The big ones are length of stay and avoidable days — delays where the patient was ready but something held up discharge — plus the readmission rate, especially 30-day readmissions, which signal discharge quality. There's also denial rates and observation-to-inpatient conversion, and timeliness of authorizations. But I treat these as outcomes of doing the job well, not targets to chase at the patient's expense. A shorter length of stay achieved through an unsafe discharge just comes back as a readmission. The honest read is: good coordination and safe, well-planned discharges naturally improve these numbers.\"\n\nTip: Length of stay, avoidable days, readmissions and denials — driven by good coordination, not chased at the patient's expense.", "B", "M", null, {"f":["Why is a very short length of stay not automatically good?","If it's achieved by an unsafe or unsupported discharge, the patient bounces back as a costly readmission."]}],
["Closing", "Why case management, and what makes someone good at it?", "**Why they ask:** motivation and fit for a role that blends clinical, social and system skills.\n\n**Answer:**\n\"I moved toward case management because I wanted to influence the whole arc of a patient's care and make sure they land safely, not just the shift in front of me. What makes someone good at it is clinical judgment, genuine advocacy, strong communication to coordinate a lot of moving parts, and the organization to follow through relentlessly. You also need a backbone — to push a payer, query a physician, or insist on a safe discharge — paired with real empathy for patients navigating a confusing system. I like being the person who holds the whole picture and gets the patient a good outcome.\"\n\nTip: Clinical judgment, advocacy, coordination, organization and a backbone — with real empathy for the patient.", "B", "M", null, {"f":["What's a trait that trips up new case managers?","Avoiding the hard conversations — with payers, physicians or families — when advocacy requires standing firm."]}]
]);

// hc-casemgr — deepen
QB["hc-casemgr"] = (QB["hc-casemgr"] || []).concat([
[
"Assessment",
"How do you assess a new case management patient?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Review medical, functional, social and financial needs, insurance and support systems, identify risks for readmission, and set goals with the patient and family.\"\n\nTip: Readmission risk.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which tools predict readmission?",
"Scores like LACE or HOSPITAL that use length of stay, acuity and history."
]
}
],
[
"Discharge",
"How do you plan a safe discharge?",
"**Why they ask:** transitions of care.\n\n**Answer:**\n\"Start early, confirm the destination and services needed, arrange equipment, medications and follow-up appointments, educate the patient and family, and communicate with the next provider.\"\n\nTip: Start on day one.",
"B",
"M",
null,
{
"f": [
"What causes discharge delays?",
"Waiting for placement, insurance approvals or equipment."
]
}
],
[
"Utilization Review",
"What is utilization review?",
"**Why they ask:** payer process.\n\n**Answer:**\n\"Reviewing whether care is medically necessary and at the right level, using criteria like InterQual or MCG, and communicating with payers for authorization.\"\n\nTip: InterQual or MCG.",
"D",
"M",
null,
{
"f": [
"What is observation status?",
"Outpatient status for monitoring before deciding on admission."
]
}
],
[
"Advocacy",
"How do you advocate for a patient with limited resources?",
"**Why they ask:** social needs.\n\n**Answer:**\n\"Connect them to community resources, financial assistance, transportation and medication programs, and work with social workers.\"\n\nTip: Community resources.",
"B",
"E",
null,
{
"f": [
"What is a social determinant of health?",
"Non-medical factors like housing and income that affect health."
]
}
],
[
"Metrics",
"Which case management metrics do you track?",
"**Why they ask:** performance.\n\n**Answer:**\n\"Length of stay, readmission rates, avoidable days, discharge before noon and patient satisfaction.\"\n\nTip: Length of stay.",
"B",
"M",
null,
{
"f": [
"What is an avoidable day?",
"A hospital day that wasn't medically necessary."
]
}
]
]);
