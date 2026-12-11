// hc-infprev — generated from src/hc-infprev-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Infection Preventionist. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["hc-infprev"] = (QB["hc-infprev"] || []).concat([
["Role", "What does an infection preventionist do?", "**Why they ask:** to confirm you understand the breadth of the role.\n\n**Answer:**\n\"An infection preventionist protects patients and staff from healthcare-associated infections. Day to day that's surveillance — tracking infections against standard definitions — plus auditing practices like hand hygiene and isolation, educating staff, investigating clusters or outbreaks, writing and updating policy, and reporting required data to public health and bodies like the CDC's NHSN. I work across the whole facility, so a lot of the job is influencing people who don't report to me to follow evidence-based practice.\"\n\nTip: Surveillance, auditing, education, outbreak response, and reporting — across the whole facility.", "B", "M", null, {"t":1,"f":["What's an HAI?","A healthcare-associated infection — one a patient acquires while receiving care that wasn't present on admission, like a CLABSI, CAUTI, SSI, or C. diff."]}],
["Surveillance", "What are the common HAIs you track, and why those?", "**Why they ask:** these are the core surveillance targets.\n\n**Answer:**\n\"The big ones are CLABSI (central line-associated bloodstream infections), CAUTI (catheter-associated urinary tract infections), SSI (surgical site infections), ventilator-associated events, and C. difficile and MRSA. They're tracked because they're common, often preventable, cause real harm and cost, and are publicly reported and tied to reimbursement. I use standardized NHSN definitions so our rates are comparable and defensible, rather than judging infections subjectively case by case.\"\n\nTip: Name the device- and procedure-related HAIs and say you use standardized definitions.", "D", "S", null, {"t":1,"f":["Why use standardized definitions instead of clinical judgment?","So data is consistent, comparable between facilities, and defensible for public reporting — clinical judgment varies and would make rates meaningless to compare."]}],
["Prevention", "How do you reduce central line infections (CLABSI)?", "**Why they ask:** bundle-based prevention is central to the job.\n\n**Answer:**\n\"CLABSI prevention is a bundle: hand hygiene and full barrier precautions at insertion, chlorhexidine skin prep, choosing the best insertion site, and — critically — daily review of whether the line is still needed so it comes out as soon as possible. The single biggest lever is removing unnecessary lines, because a line that isn't there can't get infected. I audit bundle compliance and feed the data back to units, because knowing you're measured changes behavior. A unit that drove line-days down usually drops its CLABSI rate with it.\"\n\nTip: Insertion bundle plus daily necessity review — remove the line early.", "D", "S", null, {"t":1,"f":["What's the most important single step?","Getting unnecessary lines out promptly — minimizing line-days — because it removes the risk entirely rather than just lowering it."]}],
["Hand hygiene", "Hand hygiene compliance is stuck at 60%. What do you do?", "**Why they ask:** it's the most important and most ignored measure.\n\n**Answer:**\n\"First I'd check how we measure — direct observation is the gold standard but is prone to the Hawthorne effect, so I'd see if electronic monitoring or more observers gives a truer baseline. Then I'd find the barriers: dispensers empty or badly placed, workflow, culture where no one speaks up. I'd fix the practical barriers, give unit-level feedback, enlist respected clinicians as champions, and make it safe for anyone to remind anyone. Shaming doesn't work; making the right thing easy and socially expected does.\"\n\nTip: Verify the measurement, remove barriers, give unit feedback, use peer champions.", "D", "S", null, {"f":["What's the Hawthorne effect here?","People wash their hands more when they know they're being watched, so observed compliance overstates real compliance."]}],
["Isolation", "Explain the main types of transmission-based precautions.", "**Why they ask:** correct isolation prevents spread.\n\n**Answer:**\n\"On top of standard precautions for everyone, there are three: contact precautions (gown and gloves) for things like MRSA and C. diff; droplet precautions (mask) for things spread by respiratory droplets like influenza; and airborne precautions (N95 and a negative-pressure room) for things like TB, measles and chickenpox. Picking the right one depends on how the organism spreads. A key nuance: C. diff spores aren't killed by alcohol gel, so you wash with soap and water and clean with a sporicidal agent.\"\n\nTip: Contact, droplet, airborne — matched to how the organism spreads; C. diff needs soap and water.", "D", "S", null, {"f":["Why soap and water for C. diff instead of hand gel?","C. diff forms spores that alcohol-based sanitizer doesn't kill — mechanical washing physically removes them."]}],
["Outbreak", "How do you investigate a suspected outbreak?", "**Why they ask:** outbreak response is a defining skill.\n\n**Answer:**\n\"I'd confirm it's a true outbreak first — cases above the expected baseline — then define a case definition, find all cases, and build a line list with time, place and person. I look for commonalities: same unit, same equipment, same procedure, same staff, overlapping dates. I implement control measures early rather than waiting for certainty — reinforce precautions, cohort patients, audit practices — and involve lab, the care teams and public health. It's methodical epidemiology, but you act on the leading hypothesis while confirming it.\"\n\nTip: Confirm, case definition, line list, find the common link, control early.", "D", "S", null, {"t":1,"f":["What's a line list?","A table of every case with key variables — dates, location, symptoms, exposures — used to spot the common source or link between them."]}],
["Reporting", "What do you know about NHSN reporting?", "**Why they ask:** mandatory reporting is a big part of the job.\n\n**Answer:**\n\"NHSN is the CDC's National Healthcare Safety Network, the system facilities use to report HAIs. Data is risk-adjusted into a Standardized Infection Ratio — observed infections over predicted — so a SIR above 1 means more infections than expected for your case mix. It feeds public reporting and CMS payment programs, so accuracy matters both clinically and financially. I'm careful with the protocol definitions because misapplying them skews the SIR and can misrepresent the facility.\"\n\nTip: Know SIR (observed/predicted, >1 is worse than expected) and that it drives payment.", "D", "S", null, {"f":["What does a SIR of 1.5 mean?","50% more infections than predicted for your facility's patient mix and device use — a signal to investigate and improve."]}],
["Sterilization", "What's the difference between cleaning, disinfection and sterilization?", "**Why they ask:** reprocessing errors cause real harm.\n\n**Answer:**\n\"Cleaning physically removes soil and must come first — you can't disinfect dirty instruments. Disinfection kills most microorganisms but not necessarily all spores; sterilization kills everything including spores. The level needed follows Spaulding's classification: critical items entering sterile tissue must be sterilized, semi-critical items touching mucous membranes need high-level disinfection, and non-critical items touching intact skin need low-level disinfection. Getting this wrong — like high-level disinfecting something that should be sterilized — is a patient-safety event.\"\n\nTip: Cleaning first, then match the level to Spaulding — critical/semi-critical/non-critical.", "D", "S", null, {"f":["What's a critical item?","One that enters sterile tissue or the vascular system — surgical instruments, implants — and must be sterilized, not just disinfected."]}],
["Antimicrobial stewardship", "What is your role in antimicrobial stewardship?", "**Why they ask:** IPs partner on resistance prevention.\n\n**Answer:**\n\"Stewardship means using antibiotics only when needed, with the right drug, dose and duration, to slow resistance and reduce harms like C. diff. As an IP I partner with pharmacy and ID physicians: I track resistance patterns in an antibiogram, flag inappropriate or prolonged use, and tie infection trends to prescribing. I don't own prescribing, but I bring the surveillance data and the infection-prevention lens that make stewardship work.\"\n\nTip: Partner with pharmacy/ID, use the antibiogram, connect prescribing to infection and resistance trends.", "D", "S", null, {"f":["What's an antibiogram?","A periodic summary of local resistance patterns showing which antibiotics still work against common organisms — it guides empiric therapy."]}],
["Influence", "You see a surgeon breaking sterile technique. How do you handle it?", "**Why they ask:** IPs must challenge senior clinicians diplomatically.\n\n**Answer:**\n\"If it's an active patient-safety risk, I speak up in the moment — respectfully but clearly, because a patient's safety outranks anyone's ego. I frame it around the shared goal and the evidence, not blame: 'I noticed X — can we correct it to protect the patient?' Afterward I'd follow up privately, look at whether it's a pattern or a system issue, and use data rather than anecdote if it needs escalation. The culture I want is that anyone can stop the line for safety.\"\n\nTip: Speak up in the moment for active risk, frame around the patient and evidence, follow up on patterns.", "D", "S", null, {"t":1,"f":["What if the surgeon dismisses you?","Document it, escalate through the proper chain with data, and work with leadership — a persistent safety breach can't be left unaddressed because of hierarchy."]}],
["Education", "How do you make infection-control education actually stick?", "**Why they ask:** education is a core duty and most of it fails.\n\n**Answer:**\n\"One-off annual lectures don't change behavior. I make it practical, role-specific and tied to real local data — showing a unit its own infection and compliance numbers lands harder than generic rules. I use short just-in-time teaching at the point of care, hands-on practice for things like donning and doffing PPE, and I close the loop by auditing and feeding results back. I also explain the 'why' so staff own the practice rather than just comply when watched.\"\n\nTip: Role-specific, data-driven, just-in-time, with audit feedback — not annual lectures.", "B", "M", null, {"f":["Why show units their own data?","It makes the risk concrete and personal, creates healthy accountability, and motivates change far more than abstract national statistics."]}],
["Behavioral", "Tell me about a time you improved an infection rate or process.", "**Why they ask:** they want evidence of real impact.\n\n**Answer (example):**\n\"A unit had rising CAUTI rates. I audited and found catheters staying in without a documented reason. I worked with nursing to add a daily necessity check and nurse-driven removal protocol, educated the staff on alternatives, and fed weekly catheter-day data back to the unit. Over the following months catheter-days and the CAUTI rate both dropped. The win came from targeting the root cause — unnecessary device-days — and keeping the data visible, not from a one-time push.\"\n\nTip: Show a root-cause fix (fewer device-days) plus sustained data feedback.", "D", "S", null, {"f":["How did you sustain it?","Built the necessity check into daily workflow and kept the feedback loop running, so it became routine rather than a temporary campaign."]}],
["Scenario", "A nurse refuses to wear a mask for a droplet-precaution patient. What do you do?", "**Why they ask:** real-world compliance and safety conflict.\n\n**Answer:**\n\"First I'd make sure the immediate situation is safe and understand why — is it a supply issue, a fit problem, a misunderstanding of the precaution, or genuine refusal? I'd correct any practical barrier on the spot and re-educate on the risk to them and other patients. If it's outright refusal of a required safety practice, that's a performance and safety issue I'd escalate to their manager, because it endangers people. I lead with understanding but I don't negotiate on required protection.\"\n\nTip: Understand the cause, fix practical barriers, educate — but escalate genuine refusal of required safety.", "D", "S", null, {"f":["What if it's a PPE supply shortage?","Then it's a system problem — I'd escalate supply immediately and help prioritize/conserve per guidance rather than blame the nurse."]}],
["Closing", "Why infection prevention?", "**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I like that the work is both scientific and preventive — you stop harm before it happens, often to patients who'll never know you protected them. It combines epidemiology, data, education and real influence across a whole facility. I'm comfortable being the person who holds the line on evidence-based practice even when it's inconvenient, because the stakes are patients' lives. The measurable impact — watching a rate fall because of a change you drove — is deeply satisfying.\"\n\nTip: Show you value prevention, evidence, and facility-wide impact.", "B", "M", null, {"f":["What's hardest about the role?","Driving change in people who don't report to you — it takes data, relationships and persistence rather than authority."]}]
]);

// hc-infprev — deepen
QB["hc-infprev"] = (QB["hc-infprev"] || []).concat([
[
"Surveillance",
"How do you conduct infection surveillance?",
"**Why they ask:** core skill.\n\n**Answer:**\n\"Monitor lab results and clinical data for healthcare-associated infections using NHSN definitions, calculate rates, compare to benchmarks and investigate clusters.\"\n\nTip: NHSN definitions.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is a CLABSI?",
"Central line-associated bloodstream infection."
]
}
],
[
"Hand Hygiene",
"How do you improve hand hygiene compliance?",
"**Why they ask:** prevention.\n\n**Answer:**\n\"Make sanitizer accessible, train staff, audit and give feedback, involve leaders and use reminders.\"\n\nTip: Audit and feedback.",
"B",
"E",
null,
{
"f": [
"When is soap and water required?",
"When hands are visibly soiled or with C. difficile."
]
}
],
[
"Outbreaks",
"How do you manage an outbreak in a hospital?",
"**Why they ask:** response.\n\n**Answer:**\n\"Confirm the outbreak, define cases, implement isolation and control measures, communicate with staff and health departments, and investigate sources.\"\n\nTip: Isolation first.",
"D",
"M",
null,
{
"f": [
"What is cohorting?",
"Grouping patients with the same infection together."
]
}
],
[
"Isolation",
"Explain contact, droplet and airborne precautions.",
"**Why they ask:** basics.\n\n**Answer:**\n\"Contact for organisms spread by touch like MRSA, needing gown and gloves; droplet for flu, needing a mask; airborne for TB or measles, needing an N95 and negative-pressure room.\"\n\nTip: Match precaution to spread.",
"B",
"E",
null,
{
"f": [
"What is a negative-pressure room?",
"A room that pulls air in to keep airborne germs from escaping."
]
}
],
[
"Education",
"How do you educate staff on infection prevention?",
"**Why they ask:** training.\n\n**Answer:**\n\"Short, practical training, observations with coaching, visual reminders and sharing data on infections.\"\n\nTip: Share data.",
"B",
"E",
null,
{
"f": [
"Why share infection rates with staff?",
"It shows impact and motivates practice change."
]
}
]
]);
