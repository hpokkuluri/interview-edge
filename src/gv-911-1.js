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
