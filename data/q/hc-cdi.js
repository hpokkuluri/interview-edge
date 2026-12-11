// hc-cdi — generated from src/hc-cdi-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Clinical Documentation Integrity Specialist. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["hc-cdi"] = (QB["hc-cdi"] || []).concat([
["Role", "What does a clinical documentation integrity specialist do?", "**Why they ask:** to confirm you understand where CDI sits.\n\n**Answer:**\n\"A CDI specialist reviews medical records — usually concurrently, while the patient is still admitted — to make sure the documentation accurately and completely reflects how sick the patient is and the care given. When the record is unclear, conflicting or missing a diagnosis the clinical picture supports, I send a compliant query to the provider. Accurate documentation drives correct coding, which affects reimbursement, severity and risk scores, quality metrics, and the integrity of the record. I bridge the clinical and coding worlds.\"\n\nTip: Concurrent record review plus compliant provider queries to make documentation match the clinical picture.", "B", "M", null, {"t":1,"f":["How is CDI different from coding?","Coders assign codes from the final documentation; CDI works concurrently to make sure the documentation itself is complete and accurate before and as it's coded."]}],
["Queries", "What makes a provider query compliant versus leading?", "**Why they ask:** this is the central compliance line in CDI.\n\n**Answer:**\n\"A compliant query presents the clinical indicators from the record and asks the provider to clarify or confirm a diagnosis, offering reasonable options including 'unable to determine.' A leading query steers the provider toward a specific answer — especially one that just raises reimbursement — without clinical support, or implies there's a 'right' answer. The rule of thumb from AHIMA/ACDIS guidance: the query must be supported by clinical evidence in the record and must not suggest the answer. If I can't point to indicators, I shouldn't be querying for that diagnosis.\"\n\nTip: Non-leading, clinically supported, with multiple options including 'unable to determine.'", "D", "S", null, {"t":1,"f":["Give an example of a leading query.","'Patient has a low H&H — please document acute blood loss anemia.' That names the answer. A compliant version lists the labs and symptoms and asks the provider to clarify the cause, if any."]}],
["Coding knowledge", "Explain the difference between a CC and an MCC and why it matters.", "**Why they ask:** CDI must understand DRG impact.\n\n**Answer:**\n\"In the MS-DRG system, a CC is a complication or comorbidity and an MCC is a major complication or comorbidity. Many DRGs come in tiers — with no CC/MCC, with a CC, or with an MCC — and each tier reflects higher severity and higher reimbursement. So whether a secondary diagnosis like acute respiratory failure is documented and supported can move the DRG and the payment. My job is to make sure legitimately present conditions are documented, not to manufacture them — the clinical support has to be real.\"\n\nTip: CC/MCC tiers raise DRG severity and payment — capture what's truly present, don't invent it.", "D", "S", null, {"t":1,"f":["What's a DRG?","A Diagnosis-Related Group — a classification that bundles an inpatient stay into a payment category based on diagnoses, procedures and severity."]}],
["Severity", "What's the difference between CMI, SOI and ROM?", "**Why they ask:** these are the metrics CDI moves.\n\n**Answer:**\n\"CMI is case mix index — the average DRG weight across cases, reflecting how resource-intensive and sick the patient population is. SOI is severity of illness and ROM is risk of mortality, both on a 1-to-4 scale in the APR-DRG system. Good documentation raises these appropriately so the data shows how sick patients actually were. That matters for reimbursement but also for quality scorecards and observed-versus-expected mortality — a hospital can look like it has worse outcomes simply because its patients were documented as less sick than they were.\"\n\nTip: CMI = average weight; SOI/ROM = 1–4 severity and mortality risk; they affect pay and quality scores.", "D", "S", null, {"f":["Why does under-documentation hurt quality scores?","If patients look less sick on paper, expected mortality drops, so actual deaths look worse than expected even when care was appropriate."]}],
["Clinical validation", "What is clinical validation and how is it different from a documentation query?", "**Why they ask:** it's a nuanced and growing part of CDI.\n\n**Answer:**\n\"A documentation query clarifies something unclear or missing. Clinical validation asks whether a diagnosis that IS documented is actually supported by the clinical evidence. For example, if 'sepsis' is documented but the labs, vitals and treatment don't support it, a clinical validation query — or a conversation — addresses whether it's clinically valid. This protects against denials, because payers increasingly deny codes they say aren't clinically supported. It's delicate: I'm not practicing medicine, I'm flagging a gap between the diagnosis and the evidence for the provider to resolve.\"\n\nTip: Validation questions whether a documented diagnosis is clinically supported, not just whether it's written down.", "D", "S", null, {"f":["Why do payers deny on clinical validity?","They argue a coded diagnosis like sepsis wasn't met by accepted clinical criteria, so they won't pay the higher-severity DRG — solid documentation defends against that."]}],
["Compliance", "How do you keep CDI ethical when it directly affects revenue?", "**Why they ask:** CDI sits on a real compliance fault line.\n\n**Answer:**\n\"The line I hold is that I document what's true, completely — never what pays more without support. Upcoding or querying without clinical indicators is fraud and risks the organization and patients. I follow AHIMA and ACDIS query practice, keep queries non-leading, and I'm just as willing to query in a way that lowers severity if that's what the record supports. If leadership ever pushed for revenue over accuracy, I'd push back, because accuracy is both the ethical and the legally safe position.\"\n\nTip: Accuracy over revenue — query both directions, follow query-practice standards, refuse unsupported upcoding.", "D", "S", null, {"t":1,"f":["Would you really query to lower a code?","Yes — if the documentation overstates severity without support, correcting it is part of integrity and protects against denials and audits."]}],
["Scenario", "A provider consistently ignores your queries. How do you handle it?", "**Why they ask:** query response rate is a real CDI challenge.\n\n**Answer:**\n\"First I'd make sure my queries are clear, timely and genuinely necessary — low response sometimes means too many low-value queries. Then I'd build the relationship: a quick in-person or message conversation explaining why a specific clarification matters for the patient's record and the hospital's data often works better than another portal query. If it persists, I track response rates and escalate through the CDI physician advisor, who can engage peer-to-peer. I lead with education and relationships before I escalate.\"\n\nTip: Check query quality, build relationships, use the physician advisor, escalate with data.", "D", "S", null, {"f":["What's a physician advisor's role in CDI?","A clinician who champions CDI with peers, resolves tough clinical-coding questions, and engages providers physician-to-physician when queries stall."]}],
["Clinical knowledge", "How do the documentation requirements for sepsis create challenges?", "**Why they ask:** sepsis is the classic CDI and denial battleground.\n\n**Answer:**\n\"Sepsis is contentious because definitions have shifted — older SIRS-based criteria versus the Sepsis-3 organ-dysfunction definition — and payers and providers don't always align on which applies. So a provider may document sepsis clinically while a payer applies stricter criteria to deny it. My role is to make sure the record clearly shows the clinical indicators and the provider's reasoning, so whichever criteria are applied, the documentation stands up. I don't adjudicate the medicine; I make sure the support is visible and the diagnosis is validated.\"\n\nTip: Definition disagreements make clear indicators and provider reasoning essential to survive denials.", "D", "S", null, {"f":["What is Sepsis-3?","The 2016 definition framing sepsis as life-threatening organ dysfunction from a dysregulated response to infection, using SOFA/qSOFA rather than the older SIRS criteria."]}],
["Metrics", "How is a CDI program's performance measured?", "**Why they ask:** you should know how your work is judged.\n\n**Answer:**\n\"Common metrics are query rate (how often we query), query response and agreement rates, CMI trends, CC/MCC capture rate, and reduction in coding-related denials. But I'd caution against chasing numbers — a high CMI driven by unsupported queries is a liability, not a success. The healthiest view pairs financial metrics with compliance and accuracy measures, so the program is judged on integrity of the record, not just revenue lift.\"\n\nTip: Query/response/agreement rates, CMI, CC/MCC capture — balanced against compliance, not revenue alone.", "D", "M", null, {"f":["What's a healthy query response rate?","Programs often target well above 80%, but the real goal is high agreement with clinically necessary queries, not volume for its own sake."]}],
["Tools", "What's your experience with the EHR and encoder tools in CDI work?", "**Why they ask:** CDI is tool-heavy.\n\n**Answer:**\n\"I work in the EHR to review the full record — notes, labs, meds, vitals, nursing documentation — not just the physician note, because the clinical indicators often live across all of it. I use an encoder or grouper to see how documentation maps to DRGs and where severity is being lost, and CDI software to manage queries, worklists and prioritization. Many programs now layer in computer-assisted documentation that flags potential gaps, which I treat as a prompt to review, not an answer to accept blindly.\"\n\nTip: Whole-record review in the EHR, encoder/grouper for DRG impact, CDI worklist tools, CAC as a prompt.", "B", "M", null, {"f":["Would you trust a CAC flag automatically?","No — it's a suggestion. I verify the clinical indicators myself before querying, because the tool can misread context."]}],
["Behavioral", "Tell me about a case where your review materially changed the record.", "**Why they ask:** they want concrete impact and judgment.\n\n**Answer (example):**\n\"Reviewing a pneumonia admission, I noticed documented confusion, low blood pressure and rising lactate with antibiotics started, but no documentation of sepsis or its organ effects. The clinical picture supported more than simple pneumonia. I sent a non-leading query listing the indicators and asking the provider to clarify. They documented sepsis with acute kidney injury, which was clinically accurate and also more completely reflected the patient's severity. The record then matched the care and survived coding review.\"\n\nTip: Show you spotted indicators across the record and queried compliantly — accuracy, not revenue, framing.", "D", "S", null, {"t":1,"f":["What if the provider had said no?","Then I'd accept it — I present indicators, the provider decides. A declined query is a valid outcome; I don't pressure for an answer."]}],
["Regulatory", "What do you know about the OIG and audit risk in documentation?", "**Why they ask:** CDI must understand the compliance stakes.\n\n**Answer:**\n\"Documentation and coding are audited by payers, RAC auditors and ultimately the OIG, and patterns like sudden CMI jumps, heavy MCC capture, or sepsis and malnutrition coding draw scrutiny. If diagnoses aren't supported in the record, codes get denied or clawed back, and systematic unsupported upcoding can become a False Claims Act issue. That's exactly why I keep queries clinically grounded and non-leading — defensible documentation is the best protection, and shortcuts that boost revenue create audit exposure.\"\n\nTip: Payer/RAC/OIG audits target unsupported high-severity coding — clean, supported documentation is the defense.", "D", "S", null, {"f":["What's a RAC?","A Recovery Audit Contractor — CMS-contracted auditors who review claims and recover improper payments, including documentation that doesn't support the codes billed."]}],
["Closing", "Why clinical documentation integrity?", "**Why they ask:** motivation and fit.\n\n**Answer:**\n\"It lets me use my clinical background in a way that protects the whole picture — the record, the data, the hospital's integrity and ultimately the patient's story being told accurately. I like the detective element of reading a chart and spotting what's missing, and the fact that accuracy serves everyone honestly, versus the temptation to just chase revenue. It's a role where doing it right and doing it ethically are the same thing, and that fits how I work.\"\n\nTip: Show you value accuracy, clinical reasoning, and ethics being aligned with the job.", "B", "M", null, {"f":["What background helps most in CDI?","A clinical one — nursing or similar — so you can read the whole record and recognize when documentation doesn't match the patient's actual condition."]}]
]);

// hc-cdi — deepen
QB["hc-cdi"] = (QB["hc-cdi"] || []).concat([
[
"Role",
"What does a clinical documentation integrity specialist do?",
"**Why they ask:** role overview.\n\n**Answer:**\n\"Reviews patient records concurrently, identifies gaps or unclear documentation, sends compliant queries to providers, and educates them so records reflect the patient's true severity and care. This supports quality scores, coding accuracy and appropriate reimbursement.\"\n\nTip: Severity and quality, not just money.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What background do CDI specialists have?",
"Often nursing or coding, with clinical knowledge."
]
}
],
[
"Metrics",
"Which CDI metrics do you track?",
"**Why they ask:** performance.\n\n**Answer:**\n\"Review rate, query rate, query response and agreement rates, CMI changes, CC/MCC capture rates, and severity of illness and risk of mortality scores.\"\n\nTip: Query agreement rate.",
"B",
"M",
null,
{
"f": [
"What is CMI?",
"Case Mix Index — the average DRG weight of patients."
]
}
],
[
"Quality",
"How does CDI affect quality measures?",
"**Why they ask:** quality link.\n\n**Answer:**\n\"Accurate documentation of comorbidities improves risk adjustment, so expected mortality and complication rates reflect patient severity. Poor documentation can make outcomes look worse than they are.\"\n\nTip: Risk adjustment.",
"D",
"M",
null,
{
"f": [
"What is SOI/ROM?",
"Severity of illness and risk of mortality scores in APR-DRGs."
]
}
],
[
"Education",
"How do you educate physicians on documentation?",
"**Why they ask:** influence.\n\n**Answer:**\n\"Short, specialty-specific sessions with real examples, tip sheets, feedback on their own records, and focusing on patient care accuracy rather than revenue.\"\n\nTip: Specialty-specific.",
"B",
"M",
null,
{
"f": [
"What if a physician ignores queries?",
"Escalate through physician advisors and medical leadership."
]
}
],
[
"Outpatient CDI",
"How is outpatient CDI different?",
"**Why they ask:** expanding scope.\n\n**Answer:**\n\"It focuses on risk adjustment with HCC capture, accurate problem lists and chronic conditions documented each year, often in physician practices and Medicare Advantage settings.\"\n\nTip: HCC capture.",
"D",
"M",
null,
{
"f": [
"What is an HCC?",
"Hierarchical Condition Category used for risk-adjusted payments."
]
}
],
[
"Technology",
"How do CDI tools and AI help?",
"**Why they ask:** technology.\n\n**Answer:**\n\"They prioritize records with likely gaps, suggest queries from clinical indicators and NLP, and track workflow. Specialists still validate and write compliant queries.\"\n\nTip: Prioritization.",
"B",
"M",
null,
{
"f": [
"What's a risk of AI-suggested queries?",
"Leading or unsupported queries if not reviewed."
]
}
]
]);
