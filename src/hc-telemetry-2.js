// Telemetry / Cardiac Monitor Technician — part 2
QB["hc-telemetry"] = (QB["hc-telemetry"] || []).concat([
[
"PAC",
"What is a premature atrial contraction?",
"**Why they ask:** distinguishing atrial from ventricular ectopy.\n\n**Answer:**\n\"A PAC is an early beat that originates in the atria, so it has a P wave — often oddly shaped or hidden in the prior T wave — followed by a normal narrow QRS. Unlike a PVC, the QRS is narrow because conduction below the atria is normal. PACs are common and usually benign, but frequent ones can be a precursor to atrial fibrillation, so I note them.\"\n\nTip: Early beat with a P wave and narrow QRS = PAC.",
"D",
"M",
null,
{"f":["Key difference from a PVC?","A PAC has a P wave and narrow QRS; a PVC is wide with no preceding P wave."]}
],
[
"Junctional",
"What is a junctional rhythm?",
"**Why they ask:** tests understanding of the conduction system.\n\n**Answer:**\n\"A junctional rhythm comes from the AV junction when the SA node fails to lead. The P wave may be inverted, hidden in the QRS, or come right after it, and the QRS is narrow. The intrinsic junctional rate is slow, around 40 to 60. I recognize it by the absent or abnormal P with a normal narrow QRS and a slowish regular rate.\"\n\nTip: Absent/inverted P, narrow QRS, rate ~40-60.",
"D",
"M",
null,
{"f":["Why might the P wave be inverted?","The impulse travels backward into the atria from the junction, reversing the P wave direction."]}
],
[
"PEA Awareness",
"What is pulseless electrical activity, and how does it relate to your role?",
"**Why they ask:** the monitor can look fine while the patient is in arrest.\n\n**Answer:**\n\"PEA is when the monitor shows an organized rhythm but the patient has no pulse — electrical activity without effective pumping. This is the critical limitation of telemetry: a normal-looking tracing does not guarantee a pulse. That's why I rely on the team's clinical assessment and why any report that a monitored patient is unresponsive gets an immediate code, even if the rhythm looks okay.\"\n\nTip: A good-looking rhythm doesn't prove a pulse — PEA is still arrest.",
"D",
"S",
null,
{"t":1,"f":["Can you detect PEA from the monitor alone?","No — it needs a pulse check at the bedside; the monitor can't tell."]}
],
[
"Idioventricular",
"What is an idioventricular rhythm?",
"**Why they ask:** recognizing slow wide rhythms.\n\n**Answer:**\n\"It's a slow rhythm, typically 20 to 40, with wide QRS complexes and no P waves, arising from the ventricles as an escape mechanism when higher pacemakers fail. Accelerated idioventricular rhythm runs faster, around 40 to 100. A slow idioventricular rhythm is a dying-heart or escape pattern, so I treat it as high-acuity and escalate.\"\n\nTip: Slow, wide, no P waves — a ventricular escape rhythm.",
"D",
"S",
null,
{"f":["What does 'escape rhythm' mean?","A backup pacemaker takes over when the normal pacemaker fails."]}
],
[
"ST Changes",
"Can you comment on ST-segment changes, and what's your role there?",
"**Why they ask:** scope and ischemia awareness.\n\n**Answer:**\n\"Some monitors do ST-segment monitoring and I can see ST elevation or depression, which can indicate ischemia. I note and report significant ST changes with the same urgency as a rhythm change, because they may signal a developing heart attack. But I interpret within my scope — I report what I see; the clinical team diagnoses and orders a 12-lead ECG.\"\n\nTip: Report significant ST shifts promptly; diagnosis stays with the clinicians.",
"D",
"M",
null,
{"f":["What might prompt a 12-lead ECG?","New ST elevation or depression, or a new arrhythmia the team needs to evaluate."]}
],
[
"12-Lead vs Telemetry",
"How is continuous telemetry different from a 12-lead ECG?",
"**Why they ask:** clarifies what telemetry can and can't show.\n\n**Answer:**\n\"Telemetry continuously monitors one or two leads over time, which is great for watching rhythm and catching intermittent arrhythmias. A 12-lead is a snapshot from twelve angles that shows much more detail — ischemia location, axis, chamber enlargement. When something on telemetry needs fuller evaluation, the team orders a 12-lead. They're complementary: telemetry for trend, 12-lead for detail.\"\n\nTip: Telemetry = continuous rhythm; 12-lead = detailed snapshot.",
"B",
"M",
null,
{"f":["Why can't telemetry replace a 12-lead?","One or two leads can't localize ischemia or show the full cardiac picture."]}
],
[
"Electrolytes",
"How can electrolyte imbalances show up on the monitor?",
"**Why they ask:** connects rhythm to physiology.\n\n**Answer:**\n\"Potassium is the big one: high potassium can cause tall peaked T waves and widening QRS, and low potassium can flatten T waves and bring out U waves and ectopy. Calcium and magnesium affect the QT interval. I don't diagnose the lab value, but when I see these patterns I report them, because they can precede dangerous rhythms and the team may need to check labs.\"\n\nTip: Peaked T waves can signal high potassium — report it.",
"D",
"S",
null,
{"f":["What ECG sign suggests high potassium?","Tall, peaked T waves, and in severe cases a widening QRS."]}
],
[
"Patient Load",
"How do you stay focused watching many patients at once?",
"**Why they ask:** vigilance under sustained attention.\n\n**Answer:**\n\"I use a systematic scan — I don't just stare, I cycle through each patient's rhythm and rate on a rhythm, looking for change against their baseline, and I keep my strips and trends current. I minimize distractions at the station, take my breaks so I stay sharp, and never let a conversation pull my eyes off the screens for long. Knowing each patient's baseline helps me spot a change instantly.\"\n\nTip: Systematic scanning plus knowing each baseline beats passive staring.",
"B",
"M",
null,
{"t":1,"f":["Why learn each patient's baseline?","A change from their normal is easier and faster to catch than reading each strip cold."]}
],
[
"Handoff",
"What makes a good shift handoff at the monitor station?",
"**Why they ask:** continuity of safe monitoring.\n\n**Answer:**\n\"I give the oncoming tech each patient's baseline rhythm, any arrhythmias or trends during my shift, patients to watch closely, pacemaker patients, and any equipment issues like a patient who keeps losing signal. I confirm every patient on the board is actually being monitored and none were dropped. A clear handoff means nothing falls through the gap between shifts.\"\n\nTip: Baselines, watch-list patients, trends, and equipment issues.",
"B",
"M",
null,
{"f":["What's the biggest handoff risk?","A patient being admitted or transferred and not actually picked up on monitoring."]}
],
[
"Admit/Transfer",
"What do you do when a new patient is admitted to telemetry?",
"**Why they ask:** process and accountability.\n\n**Answer:**\n\"I make sure they're entered correctly on the monitoring system with the right name and bed, confirm I'm getting a clean signal, establish and document their baseline rhythm, and set appropriate alarm parameters with the clinical team. For a transfer off the unit, I confirm with the nurse before I discontinue monitoring so there's no gap where they're unwatched.\"\n\nTip: Confirm before discontinuing — never drop a patient prematurely.",
"B",
"M",
null,
{"f":["Why confirm before discontinuing monitoring?","To ensure the patient truly left the unit and isn't left unmonitored."]}
],
[
"HIPAA",
"How do you protect patient privacy at the monitor station?",
"**Why they ask:** confidentiality is non-negotiable.\n\n**Answer:**\n\"The station has a lot of identifiable health information on screen, so I keep screens angled away from public view, don't discuss patients where visitors can hear, log off or lock when I step away, and only share information with the care team who need it. Telemetry data is protected health information like anything else, and casual talk about a 'interesting rhythm' can still be a privacy breach.\"\n\nTip: Screens private, conversations discreet, access on a need-to-know basis.",
"B",
"E",
null,
{"f":["Is a patient's rhythm strip protected?","Yes — it's part of their protected health record."]}
],
[
"Equipment Check",
"How do you make sure the monitoring equipment is reliable?",
"**Why they ask:** the tech owns the tool.\n\n**Answer:**\n\"I check that batteries in the telemetry transmitters are charged and swapped before they die, that leads and electrodes are in good supply, that the central station and each patient's signal are displaying, and that alarms are audible and set. If a transmitter is faulty I take it out of service and report it. Equipment that silently fails is as dangerous as a missed rhythm.\"\n\nTip: A dead battery means an unmonitored patient — stay ahead of it.",
"B",
"E",
null,
{"f":["Why change batteries proactively?","A dead transmitter battery leaves the patient unmonitored without warning."]}
],
[
"Teamwork",
"Describe how you work with the nursing staff.",
"**Why they ask:** the role is a partnership.\n\n**Answer:**\n\"I'm the nurses' eyes on the rhythm while they're in rooms, so clear two-way communication is everything. I give them concise, accurate reports; I ask when I need to know a patient's symptoms or meds to interpret a change; and I build trust by not crying wolf and not sitting on real changes. When they trust my reports, they respond faster, which helps the patient.\"\n\nTip: Build trust with accurate, concise, timely reports.",
"B",
"M",
null,
{"f":["How do you build nurses' trust in your calls?","Be accurate and specific — don't over-alarm, and never downplay a real change."]}
],
[
"Scenario: Deterioration",
"You notice a patient's PVCs increasing over an hour, now with couplets. What do you do?",
"**Why they ask:** trend recognition and action.\n\n**Answer:**\n\"I treat the trend as a warning, not just individual beats. I document the progression with strips, note the increasing frequency and the couplets, and notify the nurse now rather than waiting for a run of V-tach — because increasing, more complex ectopy can precede it. I'd mention possible contributors I know to watch, like electrolyte issues, so the team can check. Catching the trend early is the whole point.\"\n\nTip: Rising, more complex ectopy is a pre-emptive escalation, not a wait-and-see.",
"D",
"S",
null,
{"t":1,"f":["Why not wait until it becomes V-tach?","Escalating on the worsening trend gives the team time to intervene before a lethal rhythm."]}
],
[
"Scenario: Flatline",
"A monitor shows a sudden flatline but the nurse says the patient is sitting up eating. What's going on?",
"**Why they ask:** artifact vs emergency judgment.\n\n**Answer:**\n\"If a reliable bedside report says the patient is awake and well, a true asystole is essentially impossible, so this is almost certainly a lead problem — a detached electrode or a dislodged transmitter. I'd have the leads checked and electrodes replaced. The lesson is to always correlate the monitor with the patient — but I confirm quickly rather than assume, because I never want to dismiss a real event.\"\n\nTip: Correlate with the patient — a talking patient isn't in asystole.",
"D",
"M",
null,
{"f":["What's the fix here?","Reconnect or replace the electrodes and check the transmitter."]}
],
[
"Scenario: Multiple Alarms",
"Two patients alarm at once — one V-tach, one a low-signal alarm. How do you prioritize?",
"**Why they ask:** triage under pressure.\n\n**Answer:**\n\"Life-threatening rhythm first, every time. The V-tach gets immediate escalation per protocol — that's a potential arrest. The low-signal alarm is almost certainly an electrode issue and can wait the extra moments. I handle the emergency, then address the signal problem. Clear priorities keep me from freezing when everything beeps at once.\"\n\nTip: Lethal rhythm outranks a technical alarm, always.",
"D",
"M",
null,
{"t":1,"f":["What if the low-signal patient is high-risk too?","Escalate the V-tach first, then get the signal patient's leads checked immediately after or hand it to a colleague."]}
],
[
"Strip Interpretation",
"Walk me through your systematic approach to reading any strip.",
"**Why they ask:** a repeatable method prevents errors.\n\n**Answer:**\n\"I go in order every time: rate — is it fast, slow, normal; rhythm — regular or irregular; P waves — present, upright, one per QRS; PR interval — normal, long, or variable; QRS width — narrow or wide; and then I put it together into a rhythm name. Doing the same five checks in the same order means I don't jump to a conclusion and miss a clue.\"\n\nTip: Rate, rhythm, P waves, PR, QRS — same order every time.",
"B",
"M",
null,
{"t":1,"f":["Why use the same sequence every time?","Consistency prevents anchoring on one feature and missing another."]}
],
[
"QRS Width",
"Why does QRS width matter so much in classifying a rhythm?",
"**Why they ask:** narrow vs wide is a key fork.\n\n**Answer:**\n\"QRS width tells me roughly where the rhythm comes from. A narrow QRS means conduction is coming through the normal pathway from above the ventricles — supraventricular. A wide QRS means the impulse started in or is being conducted abnormally through the ventricles, which includes the dangerous ventricular rhythms. So 'narrow vs wide' is one of the first forks I use to narrow down what I'm looking at.\"\n\nTip: Narrow = supraventricular origin; wide = ventricular or aberrant.",
"D",
"M",
null,
{"f":["What width defines a wide QRS?","Generally 0.12 seconds or greater — three or more small boxes."]}
],
[
"Continuing Education",
"How do you keep your rhythm-recognition skills sharp?",
"**Why they ask:** commitment to competence.\n\n**Answer:**\n\"Rhythm interpretation is a perishable skill, so I review practice strips, keep my basic arrhythmia or dysrhythmia certification current, and ask the nurses and cardiologists about the interesting cases on the unit. When I get a rhythm wrong or wasn't sure, I look it up afterward so I own it next time. Staying humble and curious is how you stay accurate.\"\n\nTip: Treat every unfamiliar rhythm as a learning case.",
"B",
"E",
null,
{"f":["What certification is common for this role?","A basic arrhythmia / dysrhythmia recognition course, and often BLS."]}
],
[
"Stress Handling",
"How do you stay calm when a patient codes on your watch?",
"**Why they ask:** composure is part of the job.\n\n**Answer:**\n\"I rely on the fact that I've already rehearsed the steps — recognize, confirm, escalate per protocol — so in the moment I follow the sequence instead of panicking. My job during a code is to keep providing accurate rhythm information to the team and document the timeline. Afterward I debrief, and if it was hard emotionally I use the support resources. Staying procedural is what lets me stay calm.\"\n\nTip: Lean on the rehearsed sequence; your calm helps the team.",
"B",
"M",
null,
{"f":["What's your job during the code itself?","Relay accurate rhythm information and document the event timeline."]}
],
[
"Why This Role",
"Why do you want to be a monitor tech?",
"**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I like that it's a focused, high-responsibility role where attention to detail directly saves lives — catching a rhythm early genuinely changes outcomes. It suits someone who's vigilant, calm and communicates clearly, and it's a strong foundation if I want to grow into nursing or cardiology later. The idea that my eyes on a screen can get help to a patient in time is what draws me to it.\"\n\nTip: Connect your vigilance and communication to patient outcomes.",
"B",
"E",
null,
{"f":["What personal trait matters most here?","Sustained attention — the ability to stay vigilant for hours without missing a change."]}
]
]);
