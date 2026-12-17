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
