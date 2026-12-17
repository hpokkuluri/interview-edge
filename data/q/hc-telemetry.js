// hc-telemetry — generated from src/hc-telemetry-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Telemetry / Cardiac Monitor Technician. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t, f:[fq,fa] }]
QB["hc-telemetry"] = (QB["hc-telemetry"] || []).concat([
[
"Role Overview",
"What does a telemetry / monitor technician actually do?",
"**Why they ask:** they want you to understand the scope and its limits.\n\n**Answer:**\n\"I continuously watch the cardiac rhythms of a group of monitored patients from a central station, recognize changes and arrhythmias, run and document rhythm strips, and immediately notify the nurse when something significant happens. I don't diagnose or treat — I'm the extra set of eyes that catches a dangerous rhythm early so the clinical team can act. Accuracy, attention and fast clear communication are the whole job.\"\n\nTip: Frame yourself as the early-warning system, not a diagnostician.",
"B",
"E",
null,
{"t":1,"f":["What's outside your scope?","Diagnosing, giving meds, or directing treatment — I report, the licensed staff decide."]}
],
[
"ECG Basics",
"Walk me through the normal ECG waveform.",
"**Why they ask:** the foundation of everything else.\n\n**Answer:**\n\"The P wave is atrial depolarization. The QRS complex is ventricular depolarization — it should be narrow. The T wave is ventricular repolarization. The PR interval, from the start of P to the start of QRS, is normally about 0.12 to 0.20 seconds — three to five small boxes. The QRS is normally under 0.12 seconds. If I know what normal looks like, abnormal jumps out.\"\n\nTip: Know the P-QRS-T story and the two key intervals cold.",
"B",
"E",
null,
{"t":1,"f":["What does each small box represent?","0.04 seconds on standard ECG paper at 25 mm/sec."]}
],
[
"Rate Calculation",
"How do you quickly estimate heart rate from a strip?",
"**Why they ask:** a core bedside skill.\n\n**Answer:**\n\"For a regular rhythm I use the 300 method: count large boxes between two R waves and divide into 300 — one box is 300, two is 150, three is 100, four is 75, five is 60. For an irregular rhythm like atrial fibrillation that doesn't work, so I count the QRS complexes in a 6-second strip and multiply by 10. That gives the average rate.\"\n\nTip: 300-method for regular, 6-second-strip for irregular.",
"B",
"E",
null,
{"f":["Why can't you use the 300 method on a-fib?","The R-R intervals vary, so there's no single consistent spacing."]}
],
[
"Lead Placement",
"Describe standard 5-lead placement.",
"**Why they ask:** bad placement creates false alarms.\n\n**Answer:**\n\"White on the right arm, black on the left arm, green on the right leg, red on the left leg, and brown on the chest at V1 — the memory aid is 'white on right, smoke over fire, chocolate in the middle.' Electrodes go on flat, prepped skin over bone where possible, not over muscle, so the signal is clean. Good placement is half the battle against artifact.\"\n\nTip: 'Smoke over fire, white on right, brown in the middle.'",
"B",
"E",
null,
{"f":["Why place electrodes over bone rather than muscle?","Muscle movement adds artifact; bony areas give a cleaner trace."]}
],
[
"Lead Selection",
"Which lead do you usually monitor and why?",
"**Why they ask:** monitoring choice affects detection.\n\n**Answer:**\n\"Lead II is the common default because it runs along the heart's axis and usually gives a tall, clear upright P wave and QRS, which makes rhythm and rate easy to read. MCL1 or V1 is useful when I need to see QRS morphology — for example to help distinguish wide-complex rhythms or bundle branch patterns. I pick the lead that shows the clearest P waves for the question at hand.\"\n\nTip: Lead II for rhythm, V1/MCL1 for QRS morphology.",
"D",
"M",
null,
{"f":["What makes Lead II good for rhythm?","It typically shows the most prominent, upright P wave."]}
],
[
"Sinus Rhythm",
"How do you recognize normal sinus rhythm?",
"**Why they ask:** your baseline reference.\n\n**Answer:**\n\"Rate 60 to 100, regular rhythm, a P wave before every QRS and a QRS after every P, a normal PR interval of 0.12 to 0.20, and a narrow QRS. Everything upright and consistent in Lead II. When all those boxes check, it's normal sinus rhythm, and anything that breaks one of them is what I investigate.\"\n\nTip: Rate, regularity, P before every QRS, normal intervals.",
"B",
"E",
null,
{"t":1,"f":["Sinus rhythm at 110 — what is that?","Sinus tachycardia; same features but rate over 100."]}
],
[
"Sinus Brady/Tachy",
"What are sinus bradycardia and sinus tachycardia, and when do they matter?",
"**Why they ask:** common, usually benign, sometimes not.\n\n**Answer:**\n\"Both are normal sinus rhythm by shape — P before every QRS, normal intervals — just slow or fast. Bradycardia is under 60, tachycardia over 100. They matter when the patient is symptomatic: a brady in the 30s with low blood pressure, or a sustained tach that's a sign of pain, fever, bleeding or dehydration. I report the rate with context, especially if it's a change from their baseline.\"\n\nTip: Report rate changes with symptoms and trend, not just the number.",
"B",
"E",
null,
{"f":["Sinus tach at 130 in a post-op patient — concern?","Could signal pain, bleeding or fever; worth flagging to the nurse."]}
],
[
"Atrial Fibrillation",
"How do you recognize atrial fibrillation?",
"**Why they ask:** one of the most common arrhythmias.\n\n**Answer:**\n\"Irregularly irregular rhythm with no discernible P waves — instead a wavy, chaotic baseline — and a narrow QRS. The hallmark is that the R-R intervals have no pattern at all. I report whether it's controlled or rapid; a-fib with a ventricular rate over about 100 is 'a-fib with RVR,' which I escalate because fast rates can cause symptoms and clots are a risk.\"\n\nTip: Irregularly irregular, no P waves — that's a-fib.",
"B",
"M",
null,
{"t":1,"f":["What's a-fib with RVR?","Atrial fibrillation with a rapid ventricular response, generally a rate over 100."]}
],
[
"Atrial Flutter",
"How does atrial flutter differ from a-fib?",
"**Why they ask:** tests pattern recognition.\n\n**Answer:**\n\"Flutter has organized, regular atrial activity — the classic sawtooth or 'F waves' — often around 250 to 350 atrial beats a minute, with the ventricles responding at a set ratio like 2-to-1 or 4-to-1, so the ventricular rhythm is often regular. A-fib is chaotic and irregular with no organized atrial waves. Flutter looks like a picket fence; a-fib looks like noise.\"\n\nTip: Flutter = sawtooth/regular; a-fib = chaotic/irregular.",
"D",
"M",
null,
{"f":["What does '2:1 flutter' mean?","Two flutter waves for each QRS — the ventricle responds to every second atrial impulse."]}
],
[
"SVT",
"What is SVT and how does it appear?",
"**Why they ask:** fast, narrow, and needs attention.\n\n**Answer:**\n\"Supraventricular tachycardia is a fast, regular, narrow-complex rhythm, often 150 to 250, where P waves are hidden or hard to see because the rate is so fast. It starts and stops abruptly. I flag it right away, especially if sustained or symptomatic, because the patient may need intervention like vagal maneuvers or medication.\"\n\nTip: Fast, regular, narrow, P waves buried — think SVT.",
"D",
"M",
null,
{"t":1,"f":["How might you tell SVT from sinus tach at 160?","Sinus tach usually has visible P waves and a gradual onset; SVT is abrupt with buried P waves."]}
],
[
"PVCs",
"What are PVCs and when do they concern you?",
"**Why they ask:** extremely common; context is everything.\n\n**Answer:**\n\"Premature ventricular contractions are early, wide, bizarre QRS complexes with no preceding P wave. An occasional PVC is usually benign. I pay attention when they get frequent, come in pairs (couplets) or runs, land on the T wave (R-on-T, which can trigger V-tach), or are multiform. I count and document them and tell the nurse when the pattern worsens.\"\n\nTip: Wide, early, no P wave — watch for runs and R-on-T.",
"D",
"M",
null,
{"t":1,"f":["Why is R-on-T dangerous?","A PVC landing on the T wave can trigger ventricular tachycardia or fibrillation."]}
],
[
"Bigeminy",
"What do bigeminy and trigeminy mean?",
"**Why they ask:** common documentation terms.\n\n**Answer:**\n\"Bigeminy is when every other beat is a PVC — normal, PVC, normal, PVC. Trigeminy is every third beat being a PVC. They describe a repeating pattern of ectopy. I document the pattern and the overall PVC burden, because a steady run of bigeminy means a lot of ectopic beats even if each one looks the same.\"\n\nTip: Bigeminy = every 2nd beat ectopic; trigeminy = every 3rd.",
"B",
"M",
null,
{"f":["Why does the pattern matter?","Frequent patterned ectopy means a high PVC burden worth reporting."]}
],
[
"V-Tach",
"How do you recognize ventricular tachycardia and what do you do?",
"**Why they ask:** this is life-threatening — the most important skill.\n\n**Answer:**\n\"V-tach is a run of three or more consecutive wide, regular QRS complexes at a fast rate, usually over 100, with no P waves. Monomorphic looks uniform; polymorphic varies. If I see sustained V-tach I treat it as an emergency — I call out to the nurse immediately and, per our protocol, a rapid response or code depending on whether the patient has a pulse. Speed matters; I don't sit on it.\"\n\nTip: Wide, fast, regular, no P waves, 3+ beats — escalate now.",
"D",
"S",
null,
{"t":1,"f":["Difference between a 4-beat run and sustained V-tach?","A short run is non-sustained; sustained V-tach lasts 30 seconds or causes instability and is an emergency."]}
],
[
"V-Fib",
"What does ventricular fibrillation look like and what's the response?",
"**Why they ask:** the deadliest rhythm to catch.\n\n**Answer:**\n\"V-fib is chaotic, irregular waves with no identifiable QRS — the heart is quivering, not pumping. It's a cardiac arrest rhythm. My response is instant: confirm it's not artifact by looking at the patient situation, then call a code immediately because the patient needs CPR and defibrillation right now. Every second counts in V-fib.\"\n\nTip: No real QRS, chaotic — call a code immediately.",
"D",
"S",
null,
{"t":1,"f":["How do you rule out that it's artifact?","Check lead integrity and whether staff report the patient is awake and well — but never delay a code for a true V-fib."]}
],
[
"Asystole",
"How do you handle asystole on the monitor?",
"**Why they ask:** must distinguish true arrest from a lead problem.\n\n**Answer:**\n\"Asystole is a flat or nearly flat line with no electrical activity. The first thing I do is confirm it's real and not a disconnected lead — I check the other lead and whether staff can see the patient — but I never delay. If it's genuine, it's a code. A detached electrode can mimic asystole, so confirming fast is the skill, but patient safety comes first.\"\n\nTip: Confirm lead vs true asystole fast — but err toward escalating.",
"D",
"S",
null,
{"t":1,"f":["What commonly mimics asystole?","A disconnected or displaced electrode producing a flat line."]}
],
[
"Heart Blocks",
"Explain the three degrees of AV block at a high level.",
"**Why they ask:** conduction disorders are a core topic.\n\n**Answer:**\n\"First-degree is a consistently long PR interval over 0.20 but every P conducts. Second-degree comes in two types: Mobitz I (Wenckebach), where the PR gradually lengthens until a beat drops, and Mobitz II, where PR is constant but beats drop suddenly — Mobitz II is more serious. Third-degree, or complete block, is total AV dissociation: P waves and QRS march independently. The higher the degree, the more I escalate.\"\n\nTip: 1st = long PR, 2nd = dropped beats, 3rd = P and QRS independent.",
"D",
"S",
null,
{"t":1,"f":["Why is Mobitz II more concerning than Mobitz I?","It's less predictable and more likely to progress to complete block."]}
],
[
"Wenckebach",
"Describe the pattern of Mobitz I (Wenckebach).",
"**Why they ask:** requires careful interval reading.\n\n**Answer:**\n\"The PR interval gets progressively longer beat after beat until a P wave fails to conduct and a QRS is dropped, then the cycle resets. So you see grouped beating with a pause. The clue is the lengthening PR before the dropped beat. It's usually more benign than Mobitz II, but I still document and report it.\"\n\nTip: Lengthening PR, then a dropped QRS, then reset.",
"D",
"S",
null,
{"f":["How does Mobitz II differ on the strip?","PR stays constant, then a beat suddenly drops with no warning lengthening."]}
],
[
"Complete Block",
"What makes third-degree AV block an emergency concern?",
"**Why they ask:** high-acuity recognition.\n\n**Answer:**\n\"In complete heart block the atria and ventricles beat independently — P waves at their own rate, QRS at a slower escape rate, with no relationship between them. The ventricular escape rhythm can be slow and unreliable, so the patient may become unstable and often needs pacing. I escalate it promptly as a significant, potentially unstable rhythm.\"\n\nTip: P-P regular, R-R regular, but no P-to-QRS relationship.",
"D",
"S",
null,
{"f":["Why do these patients often need a pacemaker?","The escape rhythm may be too slow and unreliable to sustain perfusion."]}
],
[
"Paced Rhythm",
"How do you identify a paced rhythm?",
"**Why they ask:** pacemakers are common on telemetry units.\n\n**Answer:**\n\"I look for pacer spikes — sharp vertical lines — before the complex they trigger. An atrial spike is followed by a P wave, a ventricular spike by a wide QRS. I check for capture (a spike that actually produces a beat) and sensing. Failure to capture — a spike with no beat after it — is something I'd report, because the pacemaker isn't doing its job.\"\n\nTip: Spike before the complex = pacing; spike with no beat = failure to capture.",
"D",
"M",
null,
{"f":["What is failure to capture?","A pacer spike that doesn't produce a corresponding P wave or QRS."]}
],
[
"Escalation",
"When and how do you escalate a rhythm change?",
"**Why they ask:** communication is the heart of the role.\n\n**Answer:**\n\"The instant I see a significant change — a new or worsening arrhythmia, a lethal rhythm, or a trend like rising ectopy — I notify the patient's nurse directly and clearly: patient name or room, the rhythm, and the rate. For lethal rhythms I follow the unit protocol, which may mean calling a rapid response or code, not just telling one nurse. I'd rather over-communicate than miss the window.\"\n\nTip: Clear, immediate, specific — room, rhythm, rate.",
"B",
"M",
null,
{"t":1,"f":["What do you include when you notify a nurse?","Patient location, the rhythm, the rate, and any symptoms you've been told about."]}
],
[
"Documentation",
"What and how do you document during your shift?",
"**Why they ask:** the legal and clinical record.\n\n**Answer:**\n\"I run and mount rhythm strips at set intervals per policy — often each shift and with any change — label them with patient, date, time, and the interpretation, and measure intervals like PR, QRS and QT. I document rhythm changes and the notifications I made, including who I told and when. Good documentation protects the patient and shows the rhythm's story over time.\"\n\nTip: Strip, label, measure, and record who you notified and when.",
"B",
"M",
null,
{"f":["Why record who you notified?","It establishes that the change was communicated and when — important clinically and legally."]}
],
[
"QT Interval",
"Why do you measure the QT interval?",
"**Why they ask:** QT prolongation is a real safety issue.\n\n**Answer:**\n\"The QT interval reflects ventricular repolarization, and a prolonged QT raises the risk of a dangerous polymorphic V-tach called torsades de pointes. Because QT varies with heart rate, a corrected QT (QTc) is used. Certain medications and electrolyte problems prolong it, so if I see the QT stretching out I document and report it, since it can precede a lethal rhythm.\"\n\nTip: Long QT risks torsades — report a lengthening trend.",
"D",
"S",
null,
{"f":["What is torsades de pointes?","A polymorphic V-tach associated with a prolonged QT, which can be life-threatening."]}
],
[
"Artifact",
"How do you tell artifact from a real arrhythmia?",
"**Why they ask:** false alarms waste time and real ones get missed.\n\n**Answer:**\n\"I look for clues that it's not physiologic: if I can march out normal QRS complexes through the 'chaos,' it's likely artifact. Shivering, teeth-brushing or a 60-cycle electrical pattern have telltale looks. I also consider the patient — if someone is sitting up talking during what looks like V-fib, it's almost certainly artifact. But I confirm quickly rather than assume, because dismissing a real rhythm is the worst error.\"\n\nTip: March out the underlying QRS and correlate with the patient.",
"D",
"M",
null,
{"t":1,"f":["What causes a wandering, fuzzy baseline?","Loose electrodes, dry gel, patient movement or poor skin prep."]}
],
[
"Troubleshooting",
"A patient's tracing suddenly looks noisy and keeps alarming. What do you do?",
"**Why they ask:** practical problem-solving.\n\n**Answer:**\n\"First I decide if it's a patient emergency or a signal problem by looking at whether a true rhythm is underneath. If it's signal, I have the nurse check the electrodes — replace dried-out pads, re-prep the skin, secure loose lead wires, and check the battery. Most noise is a mechanical fix. I don't just silence the alarm and move on, because the next real event could be hidden in that noise.\"\n\nTip: Rule out emergency first, then fix the electrodes/leads — never just silence.",
"B",
"M",
null,
{"f":["Common fixes for a noisy signal?","Fresh electrodes, better skin prep, secured leads and a charged battery."]}
],
[
"Alarm Management",
"How do you handle alarm fatigue safely?",
"**Why they ask:** alarm fatigue is a recognized patient-safety hazard.\n\n**Answer:**\n\"Alarm fatigue is when constant alarms get tuned out and a real one gets missed. The safe answer is not to silence alarms blindly but to reduce false ones at the source — good electrode care, appropriate patient-specific limits set by the clinical team, and daily electrode changes. I treat every alarm as real until I've confirmed otherwise, and I escalate anything I can't quickly explain.\"\n\nTip: Cut false alarms at the source; never assume an alarm is false.",
"D",
"M",
null,
{"t":1,"f":["Why not just widen all the alarm limits?","That can mask genuine deterioration; limits should be clinically appropriate per patient."]}
]
]);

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

// Telemetry / Cardiac Monitor Technician — part 3 (to reach 50+)
QB["hc-telemetry"] = (QB["hc-telemetry"] || []).concat([
[
"Skin Prep",
"How does skin prep affect signal quality?",
"**Why they ask:** most artifact is preventable at the skin.\n\n**Answer:**\n\"Good prep is the difference between a clean trace and constant alarms. The skin should be dry and clean; excess oil or lotion is wiped off, heavy hair at the site is clipped so the electrode sits flat, and the gel on the electrode should be moist, not dried out. Fresh electrodes placed on well-prepped skin cut down false alarms more than any setting change. I coach the nurses to re-prep when a signal degrades.\"\n\nTip: Dry, clean, clipped skin and fresh moist electrodes.",
"B",
"E",
null,
{"f":["Why clip rather than shave hair?","Shaving can nick the skin and raise infection risk; clipping is preferred."]}
],
[
"Measuring Intervals",
"How do you measure intervals accurately?",
"**Why they ask:** precision matters for PR, QRS and QT.\n\n**Answer:**\n\"I count boxes carefully — each small box is 0.04 seconds, each large box 0.20 — measuring from a consistent point, like the start of the P wave to the start of the QRS for PR. Many systems have on-screen calipers that make it precise. I measure the same way each time so my numbers are comparable across the shift, which is what lets me spot a QT or PR that's trending longer.\"\n\nTip: Measure from the same landmark each time for comparable trends.",
"B",
"M",
null,
{"f":["How long is one large box?","0.20 seconds — five small boxes.\""]}
],
[
"Lead Reversal",
"How might you spot reversed limb leads?",
"**Why they ask:** a technical error that mimics pathology.\n\n**Answer:**\n\"If the waveforms suddenly look upside-down or oddly oriented compared with the patient's prior tracing, and it happened right after electrodes were reapplied, I suspect the leads were swapped — for example arm electrodes reversed. It's a placement error, not a cardiac change. I have the placement checked against the correct color scheme rather than reporting it as a new abnormality.\"\n\nTip: A sudden flip after re-lead usually means a swapped electrode.",
"D",
"M",
null,
{"f":["What's the quick fix?","Verify and correct electrode placement against the standard color positions."]}
],
[
"Patient Education",
"What do you tell a patient about wearing telemetry?",
"**Why they ask:** patient cooperation improves monitoring.\n\n**Answer:**\n\"Within my role I keep it simple and reassuring: the box and wires let the team watch their heartbeat continuously from the station, they should keep the electrodes on and tell the nurse if one comes loose, and to avoid getting the transmitter wet. I don't interpret their rhythm for them or discuss diagnoses — that's the clinical team — but a patient who understands why it matters is less likely to pull leads off.\"\n\nTip: Explain the why, keep clinical interpretation with the nurse.",
"B",
"E",
null,
{"f":["Why not interpret their rhythm for them?","Diagnosis and clinical explanation are outside the monitor tech's scope."]}
],
[
"Defib Awareness",
"What do you expect to see on the monitor during defibrillation or cardioversion?",
"**Why they ask:** situational awareness during a code.\n\n**Answer:**\n\"During the shock the tracing shows a large transient artifact as the energy is delivered, then I watch for the post-shock rhythm — ideally an organized rhythm returns. My job is to keep providing the team the rhythm read before and after each shock and document the timeline. I understand the shock artifact is expected and not a true rhythm, so I focus on what the heart does immediately after.\"\n\nTip: Expect shock artifact; report the post-shock rhythm.",
"D",
"M",
null,
{"f":["What are you hoping to see after a shock?","A return to an organized, perfusing rhythm."]}
],
[
"Respiratory Artifact",
"What causes a baseline that drifts up and down with breathing?",
"**Why they ask:** distinguishing benign artifact.\n\n**Answer:**\n\"A slow wandering baseline that rises and falls is usually respiratory or movement artifact — the chest moving shifts the electrodes slightly. It's not a cardiac rhythm problem. I can still read the underlying complexes marching through it. If it's bad enough to obscure the rhythm, better electrode placement over a more stable area and secure leads usually fix it.\"\n\nTip: Slow baseline wander with breathing is movement artifact, not arrhythmia.",
"B",
"M",
null,
{"f":["Does respiratory artifact need escalation?","No — it's a signal-quality issue fixed with placement, not a clinical event."]}
]
]);
