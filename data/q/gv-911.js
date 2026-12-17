// gv-911 — generated from src/gv-911-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// 911 Dispatcher / Emergency Telecommunicator. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t, f:[fq,fa] }]
QB["gv-911"] = (QB["gv-911"] || []).concat([
[
"Role Overview",
"What does a 911 dispatcher / emergency telecommunicator actually do?",
"**Why they ask:** they want to see you grasp the breadth and pressure.\n\n**Answer:**\n\"I answer emergency and non-emergency calls, quickly figure out what's happening and where, prioritize it, and dispatch the right police, fire or EMS units while giving the caller instructions until help arrives. I'm the calm voice in someone's worst moment, the information lifeline for responders, and often the one giving CPR or childbirth instructions over the phone. It's call-taking, radio dispatching, and multitasking under real stress, all at once.\"\n\nTip: Frame it as lifeline, coordinator, and calm under pressure.",
"B",
"E",
null,
{"t":1,"f":["Call-taker and dispatcher — same job?","Sometimes split: the call-taker gathers info, the dispatcher runs the radio; in many centers you do both."]}
],
[
"First Questions",
"What are the first things you need from any 911 caller?",
"**Why they ask:** location is the single most critical piece.\n\n**Answer:**\n\"Location first, always — 'Where is your emergency?' — because if the call drops, location is what lets me send help. Then a callback number, and what's happening. I confirm the address even if I have location data, because the data can be approximate, especially on cell phones. Everything else flows from knowing where and what, so I lock those down before anything else.\"\n\nTip: Location, callback number, nature of emergency — in that order.",
"B",
"E",
null,
{"t":1,"f":["Why ask location before the problem?","If the call disconnects, you can still send help if you have the location."]}
],
[
"Location on Cell",
"Why is pinpointing a cell caller's location harder, and how do you handle it?",
"**Why they ask:** a real daily challenge.\n\n**Answer:**\n\"Cell location data is an estimate — it can be a wide radius, and it may show the tower or an approximate point, not the exact spot. So I never rely on it alone: I ask the caller for an address, cross streets, landmarks, a business name, mile markers, anything. Newer location technology helps, but confirming verbally is the backstop. For someone who doesn't know where they are, I work landmarks and what they can see.\"\n\nTip: Treat cell location as approximate — always confirm verbally.",
"D",
"M",
null,
{"f":["A caller doesn't know where they are — what do you do?","Work landmarks, signs, businesses, cross streets and what they can see around them."]}
],
[
"Call Prioritization",
"How do you prioritize calls when several come in?",
"**Why they ask:** triage is the core skill.\n\n**Answer:**\n\"Life-threatening first — someone not breathing, an active violent threat, a structure fire with people inside outrank a minor fender-bender or a barking-dog complaint. I triage by immediate risk to life and the potential to get worse. In a busy center I'm constantly re-ranking as new calls land, making sure the most critical gets resources first while not losing track of the lower-priority ones holding.\"\n\nTip: Immediate threat to life always jumps the queue.",
"D",
"M",
null,
{"t":1,"f":["How do you handle lower-priority calls during a surge?","Hold or stack them, keep callers informed, and reassess as higher calls clear."]}
],
[
"Staying Calm",
"How do you keep a panicking caller calm enough to help?",
"**Why they ask:** emotional control drives information quality.\n\n**Answer:**\n\"I control my own voice first — steady, firm, lower tone — because panic is contagious and so is calm. I use the person's name, give short clear directives one at a time, and sometimes a firm 'I need you to listen to me so I can help' to break the spiral. I acknowledge their fear without getting pulled into it. A calm caller gives me the information and can follow the instructions that save a life.\"\n\nTip: Control your own voice; short, firm, one instruction at a time.",
"B",
"M",
null,
{"t":1,"f":["What phrase helps refocus a hysterical caller?","Something firm and directive like 'Listen to me — I can help you, but I need you to answer this.'"]}
],
[
"EMD",
"What is Emergency Medical Dispatch and how does it guide you?",
"**Why they ask:** protocol-driven medical help.\n\n**Answer:**\n\"EMD is a structured protocol system for medical calls: I ask scripted key questions to determine the problem and severity, which assigns a response level, and then I give pre-arrival instructions straight from the protocol — CPR, choking relief, bleeding control, childbirth. The protocols keep the help consistent and evidence-based, so I'm not improvising medical advice; I'm delivering a vetted script while responders are en route.\"\n\nTip: EMD protocols standardize the questions and the life-saving instructions.",
"D",
"M",
null,
{"t":1,"f":["Why follow a protocol instead of your own judgment on medical calls?","It's consistent, defensible, and evidence-based — not dependent on one dispatcher's knowledge."]}
],
[
"CPR Instructions",
"A caller's family member isn't breathing. Walk me through what you do.",
"**Why they ask:** the highest-stakes call type.\n\n**Answer:**\n\"I confirm location and that the person is unresponsive and not breathing normally, then I move fast to pre-arrival CPR instructions per protocol — get them flat on their back on a firm surface, and I coach hands-only compressions, counting the pace out loud to keep them going, while units are already rolling. I keep the caller with me, reassure and re-coach as they tire, and don't hang up until help is on scene. Early bystander CPR is what saves the person.\"\n\nTip: Dispatch first, then coach compressions and stay on the line.",
"D",
"S",
null,
{"t":1,"f":["Do you send units before or after starting CPR coaching?","Units are dispatched immediately; CPR coaching happens in parallel, not after."]}
],
[
"Multitasking",
"How do you handle talking to a caller while running the radio and typing?",
"**Why they ask:** the defining cognitive demand.\n\n**Answer:**\n\"It's constant parallel processing — I'm listening to a caller, entering the call details, and monitoring radio traffic from units all at once. I stay organized with the call-entry system, use standard formats so nothing's missed, and prioritize which channel needs me in the moment. It takes training and practice to build that divided attention, and I keep a clear mental picture of who's where so a radio call doesn't catch me flat-footed.\"\n\nTip: Parallel processing with disciplined use of the CAD and radio.",
"D",
"M",
null,
{"f":["What helps you not lose track?","Standardized call entry and situational awareness of every unit's status and location."]}
],
[
"CAD",
"What is CAD and how do you use it?",
"**Why they ask:** the central tool.\n\n**Answer:**\n\"Computer-aided dispatch is the system where I enter call details, it helps verify the address and recommends units, and I track every unit's status — dispatched, en route, on scene, clear — in real time. It time-stamps everything, which matters for response-time accountability and the legal record. I live in CAD; keeping it accurate is how everyone, including other dispatchers and supervisors, sees the true picture of what's happening.\"\n\nTip: CAD holds the call, the units, the timeline, and the record.",
"B",
"E",
null,
{"f":["Why keep CAD status current?","Responders and the whole center depend on it for an accurate real-time picture."]}
],
[
"Radio Discipline",
"What does good radio discipline sound like?",
"**Why they ask:** clear comms keep responders safe.\n\n**Answer:**\n\"Clear, concise, standardized — I speak plainly, use the agency's protocol and plain-language or code as required, confirm I heard units correctly, and keep traffic brief so the channel stays open for emergencies. I prioritize an officer calling for help over routine traffic instantly. Calm, professional radio work means responders get what they need without clutter, and an emergency transmission is never stepped on.\"\n\nTip: Brief, standardized, and always clear the channel for emergencies.",
"B",
"M",
null,
{"f":["What traffic always takes priority?","An officer or responder in distress calling for emergency help."]}
],
[
"Officer Safety",
"How do you support officer safety on the radio?",
"**Why they ask:** dispatchers are a lifeline for responders too.\n\n**Answer:**\n\"I track where every officer is and what they're on, pass along hazard information — a weapon, a prior violent history at an address, a caller's warning — and I listen for stress or silence. If an officer doesn't answer a status check, I escalate quickly. I'm their safety net: they're out there trusting that I know where they are and that I'll get them backup fast if something goes wrong.\"\n\nTip: Know each officer's location, relay hazards, and act on silence.",
"D",
"S",
null,
{"t":1,"f":["An officer misses a status check — what do you do?","Attempt contact, and if no answer, escalate and send backup rather than assume they're fine."]}
],
[
"De-escalation",
"How do you de-escalate a hostile or suicidal caller?",
"**Why they ask:** crisis communication.\n\n**Answer:**\n\"I slow down, lower my voice, listen, and acknowledge what they're feeling without judgment — 'It sounds like you're going through something really hard.' I keep them talking, build a little rapport, and avoid arguing or dismissing. For a suicidal caller I stay with them, keep them engaged, discreetly get help moving, and connect to crisis resources per our protocol. Keeping them on the line and feeling heard is often what buys the time help needs.\"\n\nTip: Listen, validate the emotion, keep them talking, get help moving quietly.",
"D",
"S",
null,
{"t":1,"f":["Why keep a suicidal caller talking?","Engagement buys time for responders and keeps the person connected and safer."]}
],
[
"Incomplete Info",
"The caller hangs up or can't talk. How do you proceed?",
"**Why they ask:** working with partial information.\n\n**Answer:**\n\"I try to call back, and if I have any location I send units to check regardless, because a hang-up or a silent open line can be a real emergency where someone can't speak — domestic violence, a medical collapse, a child. I listen to background sounds on an open line for clues. I never assume a disconnect is a mistake; I'd rather send someone to a false alarm than miss a person who couldn't talk.\"\n\nTip: Treat hang-ups and silent lines as potentially real — check them out.",
"D",
"M",
null,
{"t":1,"f":["Why can't you dismiss a silent 911 call?","The caller may be unable to speak due to danger or a medical emergency."]}
],
[
"Domestic Violence",
"What's your approach to a domestic violence call?",
"**Why they ask:** a common, dangerous, sensitive call.\n\n**Answer:**\n\"I treat it as high-risk for the caller and responders. I get location and whether weapons are involved, whether the suspect is still there, and injuries — fast, because the situation can turn. If the caller can't speak freely, I adapt, using yes/no questions they can answer safely. I pass every hazard to responding units. Safety of the victim and the officers drives every question, and I stay on the line as long as it helps.\"\n\nTip: Weapons, suspect location, and the caller's ability to speak safely.",
"D",
"S",
null,
{"f":["How do you question a caller who can't speak freely?","Use yes/no questions they can answer quietly, and interpret the answers carefully."]}
],
[
"Fire Calls",
"What do you need on a structure fire call?",
"**Why they ask:** fire dispatch specifics.\n\n**Answer:**\n\"Location, whether anyone is trapped or still inside, what's burning and how big, and any hazards like gas or chemicals. I get everyone out and keep them out — I tell callers not to go back in — and dispatch the fire response immediately. Whether people are inside drives the urgency and the resources, so I establish that fast while units are already being toned out.\"\n\nTip: Anyone inside? What's burning? Get them out and keep them out.",
"D",
"M",
null,
{"f":["Why tell callers not to re-enter a burning building?","People die going back in; responders will do the search with proper equipment."]}
],
[
"Documentation",
"Why is accurate call documentation so important?",
"**Why they ask:** the legal and operational record.\n\n**Answer:**\n\"Every call becomes a record used for the response, for investigations, in court, and for reviewing response times and quality. I enter accurate details, times and actions in CAD, because what I log may be scrutinized later and because the next person — a responding officer, a detective, a supervisor — relies on it. Calls are often recorded too, so professionalism and accuracy aren't optional.\"\n\nTip: Your CAD entry is evidence and the next responder's briefing.",
"B",
"M",
null,
{"f":["Who uses your call record later?","Responders, investigators, courts, and supervisors reviewing the response."]}
]
]);

// 911 Dispatcher / Emergency Telecommunicator — part 2
QB["gv-911"] = (QB["gv-911"] || []).concat([
[
"Text-to-911",
"How does Text-to-911 change how you handle a call?",
"**Why they ask:** modern access and its limits.\n\n**Answer:**\n\"Where it's available, texting 911 helps people who can't safely speak — a domestic violence or hostage situation — or who are deaf or hard of hearing. But text is slower, back-and-forth, and location can be less precise, so I keep messages short and clear, confirm location explicitly, and ask one question at a time. The guidance is 'call if you can, text if you can't,' and I adapt my pace and questions to the medium.\"\n\nTip: Text is for when a voice call isn't safe or possible — confirm location.",
"D",
"M",
null,
{"f":["Why confirm location more carefully on a text?","Text location data can be less reliable and the exchange is slower."]}
],
[
"Language Barrier",
"A caller doesn't speak English well. What do you do?",
"**Why they ask:** serving everyone under pressure.\n\n**Answer:**\n\"I bring in the language interpretation line quickly — most centers have one — and in the meantime I use simple words, listen for an address or key words, and stay calm so the caller does too. I never let a language barrier delay getting units moving if I can establish a location and that there's an emergency. The interpreter joins and we work it as a three-way call.\"\n\nTip: Use the interpretation line fast; don't let language delay dispatch.",
"B",
"M",
null,
{"f":["Can you dispatch before the interpreter connects?","Yes — if you have a location and know it's an emergency, start help moving."]}
],
[
"Children Callers",
"How do you handle a young child calling 911?",
"**Why they ask:** adapting technique to the caller.\n\n**Answer:**\n\"I get down to their level — simple words, a calm reassuring voice, praise them for calling. I ask easy concrete questions: 'Is someone hurt? Is mommy awake? What do you see?' and I work landmarks a child would know. Kids often can't give an address, so I'm patient and creative about location, and I keep them talking and reassured. Many lives have been saved by a child who called and a dispatcher who stayed gentle and clear.\"\n\nTip: Simple words, reassurance, concrete questions a child can answer.",
"D",
"M",
null,
{"f":["How might you get location from a child?","Ask what they see — nearby stores, their street name if they know it, who's around."]}
],
[
"Non-Emergency",
"How do you handle a non-emergency call on a 911 line?",
"**Why they ask:** keeping lines clear.\n\n**Answer:**\n\"I quickly confirm it's truly not an emergency, then help efficiently — give the non-emergency number or route them appropriately — without being dismissive, because people don't always know the difference. The goal is to free the 911 line fast for real emergencies while still treating the caller with respect. If there's any doubt it could be an emergency, I err toward handling it as one.\"\n\nTip: Redirect politely and fast, but err toward emergency if unsure.",
"B",
"E",
null,
{"f":["Why not just transfer every non-emergency instantly?","Some 'non-emergencies' turn out serious; confirm before dismissing."]}
],
[
"Mass Casualty",
"How does your role change in a mass-casualty or active-threat event?",
"**Why they ask:** high-stakes coordination.\n\n**Answer:**\n\"Call volume explodes with reports of the same event, so I quickly recognize duplicates, pull the critical new details — location, description, number of victims, weapons — and coordinate a large multi-agency response. I keep the radio tightly disciplined, relay a constant flow of information to responders, and support mutual aid. It's about managing chaos: separating signal from noise and keeping responders fed with accurate, current information.\"\n\nTip: Spot duplicate calls, extract new details, keep radio tight and info flowing.",
"D",
"S",
null,
{"t":1,"f":["Why is recognizing duplicate calls important?","Dozens may report one event; you need the new details, not the same report repeated."]}
],
[
"Active Shooter",
"What information is critical on an active-threat call?",
"**Why they ask:** responder safety and tactics.\n\n**Answer:**\n\"Location within the building, description of the suspect and any weapons, last-known direction, number of shooters, and the status of victims. I relay it continuously because it shapes how responders enter and move. I also coach callers on safety — how to stay hidden or get out if they can — per protocol, and I keep the line open for updates. Every detail I pass can protect a responder going in.\"\n\nTip: Suspect description, weapons, location and direction — relay continuously.",
"D",
"S",
null,
{"t":1,"f":["What safety guidance might you give a caller hiding?","Per protocol: stay quiet, silence the phone, barricade if possible, and report what they hear."]}
],
[
"Caller Safety",
"How do you balance getting information against the caller's immediate safety?",
"**Why they ask:** judgment in dangerous calls.\n\n**Answer:**\n\"Safety comes first. If asking the caller to speak or move would put them in danger — an intruder nearby — I adapt: yes/no questions, go quiet, or prioritize getting them somewhere safe over gathering details. I get the essentials to send help and let the rest come when it's safe. I never push a caller into danger for the sake of a complete report.\"\n\nTip: Essentials to dispatch, then safety — never endanger the caller for detail.",
"D",
"M",
null,
{"f":["When would you tell a caller to stop talking?","If speaking would reveal them to a nearby threat — switch to silent or yes/no methods."]}
],
[
"Stress Management",
"How do you cope with the emotional toll of this job?",
"**Why they ask:** burnout and resilience are real.\n\n**Answer:**\n\"I take the calls seriously in the moment but I've learned to process afterward rather than carry each one home — debriefing with colleagues, using peer support or critical-incident resources after a bad call, and keeping healthy habits outside work. You hear people on their worst day, including calls that don't end well, so acknowledging the toll and using support isn't weakness, it's how you stay in the job and stay good at it.\"\n\nTip: Use debriefs and peer support; processing beats bottling it up.",
"B",
"M",
null,
{"t":1,"f":["What helps after a traumatic call?","Debriefing, peer support, and critical-incident stress resources."]}
],
[
"Difficult Outcomes",
"How do you handle a call where someone dies despite your efforts?",
"**Why they ask:** emotional resilience and perspective.\n\n**Answer:**\n\"I remind myself I did everything right and gave them the best chance — early dispatch, correct instructions — and that the outcome was not in my control once I'd done my part. It's hard, especially coaching CPR that doesn't work. I use the support resources, talk it through, and don't let one outcome make me doubt doing the job right the next time. Carrying every loss alone isn't sustainable.\"\n\nTip: You control the response quality, not every outcome — and use support.",
"D",
"M",
null,
{"f":["What's the healthy mindset after a loss?","Focus on having given the best possible chance, and lean on support to process it."]}
],
[
"Protocols vs Judgment",
"When do protocols end and your judgment begin?",
"**Why they ask:** balancing structure and adaptability.\n\n**Answer:**\n\"Protocols are the backbone — they make the response consistent and defensible — and I follow them. But real calls are messy, so within the protocol I use judgment on how to communicate, how to adapt questions to a scared or non-verbal caller, and when a situation is escalating faster than the script anticipates. The protocol tells me what to deliver; judgment shapes how I get there with a real human on the line.\"\n\nTip: Follow the protocol's substance; use judgment in how you deliver it.",
"D",
"M",
null,
{"f":["Would you abandon a protocol?","Rarely — you follow it but adapt communication and escalate when the situation outpaces it."]}
],
[
"Shift Work",
"How do you stay sharp on long overnight shifts?",
"**Why they ask:** fatigue affects life-and-death work.\n\n**Answer:**\n\"I manage sleep around my schedule as best I can, stay hydrated, take my breaks, and stay engaged even during quiet stretches so I'm ready when a call comes at 3 a.m. — because that's often when the serious ones land. I double-check critical details like location rather than running on autopilot when tired. Treating alertness as part of the job keeps a slow night from catching me off guard.\"\n\nTip: Guard your alertness — the hardest calls come when you're most tired.",
"B",
"E",
null,
{"f":["Why is the quiet overnight stretch a risk?","Complacency can set in, then a critical call lands and you must be instantly sharp."]}
],
[
"Teamwork",
"How do you work with the other dispatchers and responders?",
"**Why they ask:** it's a team function.\n\n**Answer:**\n\"In the center we back each other up — picking up overflow calls, sharing information across positions, taking over a tough call if someone needs it. With responders, I build trust by being accurate, calm and reliable on the radio so they know my information is good. In a big event the whole team flexes together. Nobody runs a major incident solo; coordination is the job.\"\n\nTip: Back up teammates, share info, and earn responders' trust with accuracy.",
"B",
"E",
null,
{"f":["How do you earn responders' trust?","Consistent accuracy and calm on the radio so they rely on your information."]}
],
[
"Legal/Confidentiality",
"What are your confidentiality and legal obligations?",
"**Why they ask:** handling sensitive information.\n\n**Answer:**\n\"Call information — identities, medical details, criminal information — is confidential and shared only with those who need it for the response. I know calls are recorded and may be evidence, so I stay professional and accurate. I handle sensitive data like protected information and I'm aware that what I log and say can end up in court. Discretion and integrity are part of the public trust in this role.\"\n\nTip: Treat call data as confidential evidence; share only on a need-to-know basis.",
"B",
"M",
null,
{"f":["Why does it matter that calls are recorded?","They're part of the record and may be used as evidence, so accuracy and professionalism are essential."]}
],
[
"Technology/NG911",
"What is Next Generation 911 and why does it matter?",
"**Why they ask:** awareness of where the field is going.\n\n**Answer:**\n\"Next Generation 911 moves the system to an internet-protocol based platform that can handle text, images and eventually video and richer location data, and route calls more flexibly between centers. For me it means more information coming in and new tools, but the core skills — triage, calm communication, accurate dispatch — stay the same. It's about richer data and resilience, not replacing the human judgment at the center of the call.\"\n\nTip: NG911 adds text/media and better routing; the human skills still anchor it.",
"B",
"M",
null,
{"f":["What might NG911 let a caller send?","Text, photos and eventually video, plus more precise location data."]}
],
[
"Quality Assurance",
"How is your call handling reviewed, and how do you take feedback?",
"**Why they ask:** continuous improvement.\n\n**Answer:**\n\"Centers do quality assurance — reviewing recorded calls against protocol for accuracy, timing and professionalism. I welcome it, because feedback is how I get better at a job where mistakes have real consequences. If a review flags something I could have done faster or clearer, I take it as training, not criticism, and apply it. Being open to review is part of being a professional telecommunicator.\"\n\nTip: Treat QA review as training that sharpens a high-stakes skill.",
"B",
"E",
null,
{"f":["What does QA typically evaluate?","Protocol adherence, accuracy, response timing, and professionalism on recorded calls."]}
],
[
"Scenario: Two Emergencies",
"You're on a CPR call and an officer calls for emergency backup. How do you handle it?",
"**Why they ask:** split-second prioritization.\n\n**Answer:**\n\"An officer's emergency and a cardiac arrest are both life-threatening, so I use the team — ideally I alert a colleague to take one while I hold the other, since I can't give both my full attention. If I'm truly alone for a moment, the officer's 'backup now' call has to be acknowledged and units moved instantly because seconds decide it, while I keep the CPR caller coached. I get help to both and never drop either; leaning on teammates is exactly why we work as a center.\"\n\nTip: Pull in a teammate; both are life-threats — neither gets dropped.",
"D",
"S",
null,
{"t":1,"f":["Why can't you just finish one call first?","Both involve lives in immediate danger; you coordinate with the team so both get an instant response."]}
],
[
"Why This Role",
"Why do you want to be a 911 dispatcher?",
"**Why they ask:** motivation and fit for a demanding job.\n\n**Answer:**\n\"I want to help people in the moments that matter most, and I'm good at staying calm and organized under pressure. The idea that my voice and quick thinking can get help to someone in a crisis — sometimes talking a family through CPR until medics arrive — is deeply meaningful. It's a hard job emotionally, but being the steady person on the other end of the worst call of someone's life is exactly where I want to be.\"\n\nTip: Connect calm-under-pressure to being someone's lifeline.",
"B",
"E",
null,
{"f":["What trait matters most for this job?","Staying calm and clear-headed while everything around the call is chaos."]}
]
]);

// 911 Dispatcher / Emergency Telecommunicator — part 3 (to reach 50+)
QB["gv-911"] = (QB["gv-911"] || []).concat([
[
"ANI/ALI",
"What are ANI and ALI and how do you use them?",
"**Why they ask:** foundational 911 technology.\n\n**Answer:**\n\"ANI is automatic number identification — the callback number — and ALI is automatic location information, the address or location data that comes with the call. They populate on my screen and give me a head start, especially on landlines where ALI is usually a precise address. But I still verify verbally, because data can be wrong or stale, and cell ALI is approximate. They're a tool, not a substitute for confirming with the caller.\"\n\nTip: ANI = number, ALI = location — use them but always confirm.",
"D",
"M",
null,
{"f":["Why is landline ALI usually more reliable than cell?","A landline maps to a fixed service address; a cell is an estimate from the network."]}
],
[
"Pre-Arrival Philosophy",
"Why give pre-arrival instructions instead of just saying help is coming?",
"**Why they ask:** the lifesaving core of the job.\n\n**Answer:**\n\"Those first minutes before responders arrive are often when outcomes are decided — bystander CPR, stopping bleeding, clearing an airway. If I just say 'help is on the way' and hang up, I waste the window where the caller could save the person. So per protocol I coach them through those actions and stay on the line. The dispatcher isn't passive; I'm the first responder on the phone.\"\n\nTip: The minutes before arrival are where lives are saved — coach, don't just reassure.",
"D",
"S",
null,
{"t":1,"f":["Are you a first responder?","Functionally yes — pre-arrival instructions make you the first link in the response."]}
],
[
"Choking",
"How do you handle a choking call?",
"**Why they ask:** a time-critical medical call.\n\n**Answer:**\n\"I determine fast whether the person can breathe, speak or cough — a partial obstruction where they can cough, I encourage them to keep coughing; a complete obstruction where they can't breathe, I move immediately to the protocol's back-blow and abdominal-thrust instructions, coaching the caller step by step, while units are dispatched. If the person goes unconscious I transition to CPR instructions. Speed matters because the brain doesn't have long without air.\"\n\nTip: Can they cough? Partial — encourage; complete — coach thrusts now.",
"D",
"S",
null,
{"f":["What if the choking victim goes unconscious?","Transition to CPR per protocol while help continues en route."]}
],
[
"Childbirth",
"A baby is coming and EMS isn't there yet. What do you do?",
"**Why they ask:** a dramatic but protocol-driven call.\n\n**Answer:**\n\"I stay calm and follow the childbirth protocol: confirm location, assess how imminent it is — contractions, crowning — and coach the caller through supporting the delivery, keeping the baby warm, and clearing the airway after birth, while EMS is en route. Most deliveries proceed normally; my job is to keep the caller calm and following the steps and to watch for complications the protocol flags for urgent response. Reassurance is half the job here.\"\n\nTip: Follow the protocol, keep the caller calm, and keep EMS coming.",
"D",
"M",
null,
{"f":["What do you do for the baby right after birth?","Per protocol: keep it warm and dry and ensure the airway is clear."]}
],
[
"Overdose",
"How do you handle a suspected overdose call?",
"**Why they ask:** a common, time-sensitive call.\n\n**Answer:**\n\"I get location, whether the person is breathing and responsive, and dispatch EMS immediately. Per protocol I coach the caller — rescue breathing or CPR if they're not breathing, recovery position if they are but unresponsive, and if naloxone is available and our protocol supports it, how to use it. I reassure the caller, including encouraging them to stay even if they're worried about getting in trouble, because the person needs help now.\"\n\nTip: Breathing check, dispatch, coach per protocol, and keep the caller there.",
"D",
"S",
null,
{"f":["Why reassure a caller worried about consequences?","Many places have protections to encourage calling; the priority is saving the person's life."]}
],
[
"Welfare Check",
"What's your approach to a welfare-check request?",
"**Why they ask:** judgment on ambiguous calls.\n\n**Answer:**\n\"I gather why the person is concerned, the subject's info and address, any medical or mental-health history, and whether there's reason to think of self-harm or danger, which raises the priority. I dispatch officers or EMS to physically check. I take them seriously because a welfare check can find someone who's had a medical emergency, fallen, or is in crisis — the request exists because someone couldn't reach a person they're worried about.\"\n\nTip: Get the reason for concern and any risk factors, then send someone to physically check.",
"B",
"M",
null,
{"f":["What raises a welfare check's priority?","Indications of a medical emergency, danger, or risk of self-harm."]}
],
[
"Motor Vehicle Crash",
"What do you need on a traffic collision call?",
"**Why they ask:** very common dispatch.\n\n**Answer:**\n\"Exact location and direction — highway, mile marker, which lanes — number of vehicles, injuries and whether anyone's trapped, any hazards like fire, fuel or downed lines, and whether it's blocking traffic. Injuries and entrapment drive EMS and fire response and the urgency. I also keep callers safe — stay in the vehicle with seatbelts on if traffic is a danger, or get well off the road — while I get the right mix of police, fire and EMS moving.\"\n\nTip: Location/direction, injuries, entrapment, and hazards.",
"D",
"M",
null,
{"f":["Why ask about entrapment?","It triggers fire/rescue with extrication tools, not just EMS and police."]}
],
[
"Hazmat",
"How do you handle a possible hazardous-materials call?",
"**Why they ask:** scene and public safety.\n\n**Answer:**\n\"I get the location, what the substance is if known, any placard numbers on a truck or container, how many people are affected, and the wind direction. I keep callers and bystanders away and upwind, tell them not to touch or approach it, and dispatch the appropriate hazmat-capable response. Those placard numbers and the substance identity are gold for responders deciding how to approach, so I push to get them safely from a distance.\"\n\nTip: Substance/placard, number affected, wind — keep people away and upwind.",
"D",
"S",
null,
{"f":["Why ask for placard numbers?","They identify the material so responders know the hazard and approach before arriving."]}
],
[
"Staging",
"Why might you stage EMS or fire away from a scene?",
"**Why they ask:** responder safety coordination.\n\n**Answer:**\n\"If a scene isn't safe — an active fight, a weapon, an unsecured violent situation — EMS and fire stage a safe distance away until law enforcement secures it, so they don't walk into danger. I relay that, track who's staged and where, and tell them when the scene is secured to move in. It's frustrating to hold help back, but a responder becoming a second victim helps no one. Scene safety governs.\"\n\nTip: Unsafe scene — stage EMS/fire until police secure it.",
"D",
"M",
null,
{"t":1,"f":["Who decides the scene is safe for EMS to enter?","Law enforcement on scene advises when it's secured; you relay that to staged units."]}
],
[
"Missing Person",
"What's critical on a missing-person or possible abduction call?",
"**Why they ask:** time-sensitive, sometimes AMBER-level.\n\n**Answer:**\n\"I get a full description — the person, what they were wearing, last-seen location and time, and for a possible abduction, the suspect and any vehicle with a plate and direction. Children, elderly with cognitive issues, and anyone at special risk get urgent response, and for a qualifying child abduction the AMBER Alert process may be initiated per policy. Fast, accurate description information is what lets responders and the public actually spot the person.\"\n\nTip: Detailed description, last seen, and vehicle/direction for abductions.",
"D",
"S",
null,
{"f":["What can trigger an AMBER Alert?","A qualifying child abduction meeting the criteria, initiated through the proper process."]}
],
[
"Transfer",
"The emergency is in another jurisdiction. How do you handle it?",
"**Why they ask:** inter-agency coordination.\n\n**Answer:**\n\"I don't just tell the caller to call someone else. I get the essential information first — location and nature — then transfer them to the correct center while staying on if needed to relay, so there's no gap. If it's immediately life-threatening and borders my area, I may start a response and coordinate. The caller should never be bounced around during an emergency; I bridge the handoff.\"\n\nTip: Get the essentials, warm-transfer, and don't make the caller re-dial.",
"B",
"M",
null,
{"f":["Why not just give them the other center's number?","In an emergency, re-dialing wastes time and risks the call failing — you bridge it."]}
],
[
"TTY/Deaf Callers",
"How do you communicate with a deaf or hard-of-hearing caller?",
"**Why they ask:** accessibility is required.\n\n**Answer:**\n\"911 systems support TTY/TDD, and Text-to-911 where available, plus relay services. On an open line with no voice, I follow protocol to check for TTY tones and respond in that mode. I'm trained to recognize a possible TTY call and switch methods rather than dismiss a silent line. Everyone has the right to reach 911, so I adapt to the technology the caller is using.\"\n\nTip: Recognize TTY tones, use text/relay — a silent line may be a deaf caller.",
"D",
"M",
null,
{"f":["What might a silent open line actually be?","A TTY/TDD caller, a text user, or someone who can't safely speak — never just assume a misdial."]}
],
[
"911 Abuse",
"How do you handle repeated non-emergency or prank calls?",
"**Why they ask:** protecting the system and patience.\n\n**Answer:**\n\"I stay professional — I still verify each call isn't a real emergency, because even a frequent caller can have a genuine one, and I document the pattern. Persistent misuse or prank 911 calls can be addressed through the agency and may have legal consequences, which I handle per policy rather than losing my temper on the line. The line has to stay open for real emergencies, but I never dismiss a caller without confirming.\"\n\nTip: Verify every time, document the pattern, and route misuse through policy.",
"B",
"M",
null,
{"f":["Why still screen a known prank caller?","Because even frequent misusers sometimes have a true emergency."]}
],
[
"Special Needs Registry",
"How does a special-needs or premise-alert registry help?",
"**Why they ask:** proactive information tools.\n\n**Answer:**\n\"Some jurisdictions let residents register information — a disability, a medical condition, a non-verbal person, or a hazard at an address — that pops up when a call comes from that location. It lets me and responders arrive informed, for example knowing someone is deaf or has autism, which changes how they're approached. I use that premise information to tailor the response and warn responders of anything relevant.\"\n\nTip: Premise alerts let responders arrive already knowing key details.",
"B",
"M",
null,
{"f":["How might a premise alert change a response?","Knowing a resident is non-verbal or has a condition shapes how responders communicate and approach."]}
],
[
"Weather Emergencies",
"What's your role during severe weather?",
"**Why they ask:** surge and coordination.\n\n**Answer:**\n\"Call volume spikes — downed lines, flooding, damage, injuries — so I prioritize life threats, relay weather warnings and road closures, and coordinate with responders and emergency management. I may help with mass notification to warn the public where that's part of our role. I keep callers safe with current guidance, like avoiding flooded roads, and I manage the flood of calls by triaging hard and not letting the volume bury a true life-threat.\"\n\nTip: Triage life-threats first, relay warnings, support mass notification.",
"D",
"M",
null,
{"f":["What guidance would you give during flooding?","Avoid driving through flooded roads and get to higher ground, per emergency management."]}
],
[
"Incident Command Support",
"How do you support responders during a prolonged major incident?",
"**Why they ask:** sustained operational coordination.\n\n**Answer:**\n\"On a long incident — a large fire, a barricade, a disaster — I support the incident command structure: tracking resources and personnel, logging the timeline, coordinating mutual aid and additional units, and keeping a clear communications flow. I anticipate what command will need next rather than just reacting. A well-run dispatch position is a force multiplier for the people on scene, keeping them organized and resourced while they manage the field.\"\n\nTip: Track resources and timeline and anticipate command's next need.",
"D",
"S",
null,
{"f":["Why log the timeline on a major incident?","It drives resource decisions in the moment and becomes the record for review afterward."]}
],
[
"Caller Won't Cooperate",
"A caller is yelling and won't answer your questions. How do you get control?",
"**Why they ask:** communication under resistance.\n\n**Answer:**\n\"I stay calm and assertive, interrupt the spiral with a firm directive tied to helping them — 'I am sending help, and I need your address right now to get them there.' Connecting my question to their need usually breaks through. I don't match their volume or argue. If they still can't engage, I work with whatever I have, like location data, to get units moving while I keep trying. Getting help started doesn't wait on perfect cooperation.\"\n\nTip: Tie each question to helping them; stay calm and send help with what you have.",
"B",
"M",
null,
{"f":["What if they still won't give information?","Dispatch on whatever location you have and keep working the caller for more."]}
],
[
"Continuing Education",
"How do you keep your skills and certifications current?",
"**Why they ask:** commitment to competence.\n\n**Answer:**\n\"I keep my required certifications current — things like CPR and the EMD protocol certification — and do the ongoing training the center provides on new protocols, technology like NG911, and difficult call types. I also learn from call reviews and from colleagues' experiences. The protocols and tools evolve, and a dispatcher who stops learning gets caught out, so I treat training as part of staying ready for the call that matters.\"\n\nTip: Keep certs current and treat every call review as learning.",
"B",
"E",
null,
{"f":["Name a certification common to the role.","CPR and an Emergency Medical Dispatch protocol certification are typical."]}
]
]);
