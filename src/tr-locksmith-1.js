// Locksmith / Access Hardware Technician. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t, f:[fq,fa] }]
QB["tr-locksmith"] = (QB["tr-locksmith"] || []).concat([
[
"Role Overview",
"What does a commercial locksmith / access hardware technician do day to day?",
"**Why they ask:** scope and breadth.\n\n**Answer:**\n\"I install, repair and service mechanical locks and door hardware, rekey and master-key systems, cut and originate keys, open locks when people are locked out, service safes, and increasingly work with electronic access control. On the commercial side a big part is life-safety and code-compliant exit hardware. I carry mechanical, electrical and code knowledge, plus a strong ethic around who I'll open a lock for.\"\n\nTip: Show the mechanical-plus-electronic-plus-code range.",
"B",
"E",
null,
{"t":1,"f":["Residential vs commercial focus?","Residential is homes and basic locks; commercial adds exit devices, master keying and code compliance."]}
],
[
"Pin Tumbler",
"Explain how a standard pin tumbler lock works.",
"**Why they ask:** the core mechanism of the trade.\n\n**Answer:**\n\"A pin tumbler cylinder has stacks of a key pin and a driver pin pushed down by springs across the shear line between the plug and the housing. The right key lifts each key pin so the gap between key and driver pin sits exactly at the shear line, freeing the plug to turn. The wrong key leaves pins crossing the shear line and the plug won't rotate. Everything in keying comes back to the shear line.\"\n\nTip: It's all about aligning every pin break at the shear line.",
"B",
"E",
null,
{"t":1,"f":["What is the shear line?","The gap between the plug and the housing where pins must align for the plug to turn."]}
],
[
"Rekeying",
"Walk me through rekeying a lock to a new key.",
"**Why they ask:** a bread-and-butter task.\n\n**Answer:**\n\"I disassemble the cylinder, remove the plug, take out the old key pins, then fit new key pins matched to the cuts of the new key so each pin's break lands at the shear line for that key. I reassemble, test with the new key, and confirm the old key no longer works. The skill is reading the key cuts and selecting the right pin sizes so it operates smoothly.\"\n\nTip: Rekeying swaps the key pins to match a new key — no new lock needed.",
"B",
"E",
null,
{"t":1,"f":["Why rekey instead of replacing the lock?","It's cheaper and faster, and reuses good hardware when only the key needs to change."]}
],
[
"Master Keying",
"How does a master key system work?",
"**Why they ask:** a defining commercial skill.\n\n**Answer:**\n\"I add a third pin — a master wafer — into the pin stack, which creates a second shear line in that chamber. Now two different key cuts will each align a break at the shear line: the change key for that one door, and the master key for the whole group. Designing a system is a keying schedule: deciding which keys open what, and picking pin combinations that give those shear points without creating unintended cross-keys.\"\n\nTip: Master wafers create extra shear points so more than one key works.",
"D",
"M",
null,
{"t":1,"f":["What's a cross-key or 'ghost' key?","An unplanned combination that opens a lock it shouldn't — a design error to avoid."]}
],
[
"Keying Hierarchy",
"Describe the levels in a master key system.",
"**Why they ask:** system design vocabulary.\n\n**Answer:**\n\"At the bottom are change keys that each open one lock. Above them a master key opens a group of locks. In larger systems a grand master opens multiple master groups, and a great-grand master sits above that. It's a tree: the higher the key, the more doors, and I design it so a building manager might hold a master while each tenant holds only their change key.\"\n\nTip: Change key → master → grand master → great-grand master.",
"D",
"M",
null,
{"f":["Why limit how many pins/levels you stack?","Too many master wafers weakens security and raises the chance of cross-keying."]}
],
[
"Key Origination",
"How do you make a key when there's no original to copy?",
"**Why they ask:** tests real skill beyond duplication.\n\n**Answer:**\n\"If there's no key to duplicate, I can originate one: read the lock by disassembling and measuring the pin stacks to determine the cuts, decode from a code if the lock has a blind or bitting code I can look up through legitimate channels, or impression the lock by marking a blank and filing to the marks. Which method I use depends on access, the lock, and what's fastest without damage.\"\n\nTip: Decode, disassemble-and-read, or impression when there's no original.",
"D",
"S",
null,
{"f":["What is impressioning?","Working a blank in the lock, reading the marks the pins leave, and filing cuts until it operates."]}
],
[
"Non-Destructive Entry",
"How do you prefer to open a lock during a lockout?",
"**Why they ask:** skill and professionalism.\n\n**Answer:**\n\"Non-destructive first, always — picking, using a bypass tool, or a specialty opener appropriate to the lock, so the customer keeps working hardware. Destructive methods like drilling are a last resort when the lock is too secure or seized and the customer accepts it. I explain the options and cost before I drill anything, and I only proceed after verifying authorization.\"\n\nTip: Non-destructive first; drilling is a last resort with consent.",
"B",
"M",
null,
{"t":1,"f":["When is drilling justified?","High-security or seized locks where picking fails and the customer agrees to the repair cost."]}
],
[
"Lock Picking",
"At a basic level, how does picking work?",
"**Why they ask:** fundamental manipulation knowledge.\n\n**Answer:**\n\"I apply light rotational tension to the plug with a tension wrench, which binds the pins slightly one at a time due to tiny manufacturing tolerances. Then I use a pick to set each binding pin at the shear line; as each sets, the plug turns a hair and the next pin binds. When all are set, the plug rotates. It's reading feedback through the tools, not force.\"\n\nTip: Tension binds pins one at a time; set each at the shear line.",
"D",
"M",
null,
{"f":["Why does only one pin bind at a time?","Manufacturing tolerances mean the plug contacts pins slightly unevenly under tension."]}
],
[
"Security Pins",
"What are security pins and how do they resist picking?",
"**Why they ask:** higher-security product knowledge.\n\n**Answer:**\n\"Spool, serrated and mushroom driver pins have shapes that give false feedback — under tension the plug catches on the pin's ledge, feeling like it's set when it isn't, causing a false set. They make picking much harder and slower. When a customer needs better pick resistance, upgrading to security pins or a higher-grade cylinder is a real improvement I can offer.\"\n\nTip: Spool/serrated pins create false sets to defeat picking.",
"D",
"S",
null,
{"f":["Name a common security pin shape.","Spool pins — the waisted shape is the classic anti-pick driver."]}
],
[
"Grades",
"What do ANSI/BHMA Grade 1, 2 and 3 mean?",
"**Why they ask:** spec and durability knowledge.\n\n**Answer:**\n\"They're durability and strength grades from the hardware standards. Grade 1 is the heaviest-duty, rated for the most cycles and highest strength — commercial and institutional. Grade 2 is medium-duty, light commercial or better residential. Grade 3 is basic residential. When I spec hardware I match the grade to the traffic and security need; a busy commercial entry needs Grade 1, not a builder-grade Grade 3.\"\n\nTip: Grade 1 = commercial heavy-duty; Grade 3 = basic residential.",
"D",
"M",
null,
{"f":["Where would you insist on Grade 1?","High-traffic commercial doors and anywhere security and cycle life matter.\""]}
],
[
"Door Hardware",
"What's the difference between a cylindrical lock, a mortise lock and a deadbolt?",
"**Why they ask:** core hardware identification.\n\n**Answer:**\n\"A cylindrical lock installs through a bored hole in the door and is common and economical. A mortise lock sits in a pocket cut into the door edge, is more robust and feature-rich, and is common in commercial and older buildings. A deadbolt is a separate throw bolt with no spring latch, giving added security — ideally a one-inch throw. I pick based on door prep, security level and whether it's a new install or a retrofit.\"\n\nTip: Cylindrical = bored, mortise = pocketed, deadbolt = dedicated throw bolt.",
"B",
"E",
null,
{"f":["Why is a mortise lock considered more durable?","Its heavier case and multi-function mechanism handle commercial cycles better."]}
],
[
"Key Blanks",
"Why does choosing the right key blank and keyway matter?",
"**Why they ask:** everyday accuracy.\n\n**Answer:**\n\"The blank has to match the lock's keyway — the shaped channel the key rides in — or it won't even enter the plug. Keyways also provide security through restricted or patented profiles that control who can cut copies. Grabbing the wrong blank wastes time and material, so identifying the keyway correctly is a basic but critical skill, especially across many manufacturers.\"\n\nTip: Match the keyway; restricted keyways control duplication.",
"B",
"M",
null,
{"f":["What is a restricted keyway?","A controlled or patented profile where blanks and cutting are limited to authorized dealers."]}
],
[
"Key Control",
"What is key control and why do commercial clients care?",
"**Why they ask:** security management, not just mechanics.\n\n**Answer:**\n\"Key control is managing who can get copies of keys and tracking who holds what. For a business, uncontrolled duplication is a security hole — a departing employee's copied key defeats the whole system. I offer restricted keyways and documented key records, and I keep my own records of the master systems I build so changes are traceable. It's as much about process as hardware.\"\n\nTip: Controlling duplication is half of real building security.",
"D",
"M",
null,
{"f":["How do restricted keys help key control?","Only authorized dealers can cut them, so copies can't be made at a hardware store."]}
],
[
"Exit Devices",
"What is panic/exit hardware and why is it code-critical?",
"**Why they ask:** life-safety is central to commercial work.\n\n**Answer:**\n\"Panic hardware — a push bar — lets people exit instantly under a single motion even in a crowd or a panic, without a key or knowledge of the latch. It's required on egress doors in many occupancies by building and fire codes. The non-negotiable rule is that egress must never require special knowledge, keys, or tight twisting to get out. I install and adjust exit devices so free egress is always preserved.\"\n\nTip: Free egress always wins — exit must need one motion, no key.",
"D",
"S",
null,
{"t":1,"f":["Can you lock an exit door against people leaving?","No — egress doors must allow free exit at all times under fire/life-safety codes."]}
],
[
"Fire Doors",
"What do you have to respect when working on a fire-rated door?",
"**Why they ask:** code and liability.\n\n**Answer:**\n\"Fire-rated door assemblies are certified as a system — door, frame, hardware and the clearances. I can't modify them in ways that void the rating: oversized holes, removing self-closers, or non-rated hardware are all problems. Fire doors generally need to be self-closing and positive-latching. If a job would compromise the rating, I use rated hardware and keep it within allowable modifications, because this is a life-safety and liability issue.\"\n\nTip: Don't void the rating — keep fire doors self-closing and positive-latching.",
"D",
"S",
null,
{"f":["Why must a fire door latch?","A positive latch keeps it closed against fire and smoke pressure."]}
],
[
"ADA",
"How does accessibility affect the hardware you choose?",
"**Why they ask:** code compliance on commercial jobs.\n\n**Answer:**\n\"Accessibility rules favor hardware operable without tight grasping, pinching or twisting of the wrist — so lever handles instead of knobs, and limits on how much force it takes to open a door. Mounting heights and the operation of latches matter too. When I spec or replace hardware on a public building, I choose compliant products so the door is usable by everyone and the owner stays on the right side of the code.\"\n\nTip: Levers over knobs; operable without tight grasping or twisting.",
"D",
"M",
null,
{"f":["Why are lever handles preferred over knobs?","They can be operated without grasping or twisting the wrist."]}
]
]);
