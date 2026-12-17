// tr-locksmith — generated from src/tr-locksmith-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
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

// Locksmith / Access Hardware Technician — part 2
QB["tr-locksmith"] = (QB["tr-locksmith"] || []).concat([
[
"Access Control",
"How do electronic access control systems fit the modern locksmith's work?",
"**Why they ask:** the trade is going electronic.\n\n**Answer:**\n\"More and more doors use electronic access — card readers, keypads, fobs or mobile credentials — tied to electric strikes, maglocks or electrified locksets and a controller that decides who gets in when. I install and wire the hardware, integrate it with the door's mechanics, and make sure it fails safely. Mechanical knowledge still matters because the door still has to latch, close and allow egress; the electronics just control the unlock.\"\n\nTip: Electronics control access; the door's mechanics and egress still rule.",
"B",
"M",
null,
{"t":1,"f":["What's a credential in access control?","Anything that identifies the user — card, fob, PIN or phone — to the controller."]}
],
[
"Fail-Safe vs Fail-Secure",
"Explain fail-safe versus fail-secure, and when you use each.",
"**Why they ask:** a critical life-safety design choice.\n\n**Answer:**\n\"Fail-safe means the lock unlocks when power is lost; fail-secure means it stays locked when power is lost. The choice depends on the door's purpose. A door on an egress path or a maglock is typically fail-safe so people can get out if power fails, often tied into the fire alarm to release. A secure storage or exterior door is often fail-secure so a power loss doesn't leave it open. I always weigh egress and fire code first.\"\n\nTip: Fail-safe = unlocks on power loss; fail-secure = stays locked.",
"D",
"S",
null,
{"t":1,"f":["Which would you use on a stairwell egress door?","Fail-safe, so loss of power doesn't trap people — and tied to fire release."]}
],
[
"Electric Strike vs Maglock",
"When do you choose an electric strike versus a magnetic lock?",
"**Why they ask:** practical electronic hardware decision.\n\n**Answer:**\n\"An electric strike replaces the strike plate and releases the latch on signal while the door's own latch still holds it — it can be fail-safe or fail-secure. A maglock is a strong electromagnet that holds the door and is inherently fail-safe since it needs power to lock, so it must release on power loss, fire alarm and a request-to-exit. I lean to strikes where I want the latch to keep working and maglocks where I need high holding force, always respecting egress release requirements.\"\n\nTip: Strike keeps the mechanical latch; maglock needs power to lock and must release for egress.",
"D",
"S",
null,
{"f":["What must always release a maglock?","Loss of power, the fire alarm, and a request-to-exit device — for free egress."]}
],
[
"Request to Exit",
"What is a request-to-exit device and why does it matter?",
"**Why they ask:** egress integration on electronic doors.\n\n**Answer:**\n\"A request-to-exit, or REX, detects someone leaving — a motion sensor or a switch in the exit hardware — and releases the electronic lock or tells the system the exit is legitimate so it doesn't alarm. On a maglock door it's part of guaranteeing free egress. Getting egress right on electrified doors is the thing you cannot get wrong, so REX, fire release and a clearly marked manual means of egress all have to be there.\"\n\nTip: REX ensures people can always leave an electronically locked door.",
"D",
"S",
null,
{"f":["Why is REX essential on a maglock?","It guarantees the door releases for someone exiting, preserving egress."]}
],
[
"Safes",
"What do you need to know to service a safe?",
"**Why they ask:** a specialized, high-value skill.\n\n**Answer:**\n\"I need to know the lock type — mechanical dial, electronic keypad, or high-security — and the safe's rating. Common work is combination changes, lockouts from a dead keypad battery or a failed solenoid, and dial locks that are off or worn. I prefer non-destructive methods: often an electronic lock just needs a battery, and a surprising number of 'broken' safes are user error. Drilling a safe is a deliberate, last-resort, manufacturer-informed procedure.\"\n\nTip: Check the simple causes — dead battery, user error — before drilling.",
"D",
"S",
null,
{"f":["A frequent 'safe won't open' cause?","A dead keypad battery on an electronic safe lock."]}
],
[
"Automotive",
"What's involved in modern automotive key work?",
"**Why they ask:** a common service line with real complexity.\n\n**Answer:**\n\"Modern car keys usually have a transponder chip or are proximity fobs tied to the vehicle's immobilizer, so beyond cutting the mechanical blade I often have to program the key to the car with the right equipment and, increasingly, through secure manufacturer channels. Some makes are tightly locked down. I'm honest with customers that some vehicles may need the dealer, and I verify ownership before programming any key.\"\n\nTip: Cut the blade and program the transponder — and verify ownership.",
"D",
"M",
null,
{"f":["Why can't every car key just be copied?","Transponder and proximity keys must be electronically programmed to the vehicle's immobilizer."]}
],
[
"Door Closers",
"How do you adjust a door closer, and why does it matter?",
"**Why they ask:** everyday hardware with code implications.\n\n**Answer:**\n\"A closer has adjustment valves for sweep speed, latch speed and sometimes backcheck. I set it so the door closes fully and latches reliably but not so hard it slams or so slow it doesn't latch — and for accessibility, within the allowed closing force and time. On a fire door the closer is mandatory so it self-closes. A door that doesn't latch defeats both security and a fire rating, so closer adjustment isn't trivial.\"\n\nTip: Door must close and latch — tune sweep and latch speed, respect force limits.",
"B",
"M",
null,
{"f":["Why is a self-closer required on a fire door?","So the door returns to closed and latched to resist fire and smoke."]}
],
[
"Hinges and Alignment",
"A latch won't engage and the door drags. How do you diagnose it?",
"**Why they ask:** systematic troubleshooting.\n\n**Answer:**\n\"Usually it's alignment, not the lock. I check the hinges first — worn or loose hinges let the door sag, throwing the latch out of line with the strike. I look at the gap (the reveal) around the door, check for a misaligned strike, and whether the frame has shifted. Often it's tightening or shimming hinges and adjusting the strike, not replacing hardware. I fix the root cause instead of just filing the strike bigger.\"\n\nTip: Sagging hinges and reveal first — the lock is usually fine.",
"B",
"M",
null,
{"t":1,"f":["What is the 'reveal' on a door?","The gap between the door edge and the frame; uneven reveal signals misalignment."]}
],
[
"Combination Change",
"How do you change the combination on a mechanical pushbutton or dial lock?",
"**Why they ask:** a routine but exact task.\n\n**Answer:**\n\"For a mechanical pushbutton lock there's a defined procedure, often with a change key or a specific entry sequence, to set the new code. For a dial safe lock I use a change key through the back of the lock with the door open, dial the current combo, then the new one, and test it several times with the door open before closing. The rule is never lock up on an untested new combination.\"\n\nTip: Always test a new combination with the door open first.",
"D",
"M",
null,
{"f":["Why test with the door open?","So a mistake in setting the combo doesn't lock you out."]}
],
[
"High-Security Locks",
"What makes a high-security cylinder different?",
"**Why they ask:** premium product knowledge.\n\n**Answer:**\n\"High-security cylinders add pick and drill resistance — hardened inserts against drilling, security pins, and often a secondary locking element like a sidebar beyond the standard pins, plus restricted, patented keyways so keys can't be copied freely. Many carry a UL or similar rating for attack resistance. When a customer has a real security need, these are a genuine step up, not just a marketing label.\"\n\nTip: Drill resistance, a sidebar, and restricted keyways set them apart.",
"D",
"S",
null,
{"f":["What is a sidebar?","A secondary locking bar that must also align, independent of the pin stacks."]}
],
[
"Interchangeable Core",
"What's the advantage of an interchangeable core (IC) system?",
"**Why they ask:** commercial system design.\n\n**Answer:**\n\"An IC lets you pull the core out with a control key and drop in a rekeyed core in seconds, without disassembling the lock. For a business that turns over staff or loses keys, I can swap cores fast or keep pre-keyed spares, which slashes rekey downtime across a building. It's a maintenance and key-control advantage, and it fits neatly into master key planning.\"\n\nTip: IC cores let you rekey a door in seconds with a control key.",
"D",
"M",
null,
{"f":["What key removes an interchangeable core?","The control key, which operates the core-retaining mechanism."]}
],
[
"Authorization",
"Someone calls locked out of a property. How do you verify you should open it?",
"**Why they ask:** ethics are central to this trade.\n\n**Answer:**\n\"I verify the person has the right to the property before I touch the lock — photo ID matching the address, or proof like a lease, mortgage, utility bill or vehicle registration, and I document it. If something feels off — the story doesn't match, they can't show any connection — I don't open it. The ability to bypass locks comes with a duty not to help someone into a place they don't belong.\"\n\nTip: Verify right-of-access and document it before opening anything.",
"B",
"M",
null,
{"t":1,"f":["What if they can't prove they belong there?","I decline and suggest they obtain proof or involve the property owner or authorities."]}
],
[
"Ethics",
"How do you handle a request that feels like it could enable harm?",
"**Why they ask:** professional judgment and liability.\n\n**Answer:**\n\"I trust my read. If a request is to get into something that isn't theirs — an ex's house, a stranger's car, a business they can't prove a connection to — I decline, even if it costs me the job. Being able to defeat security means I could be the tool in a break-in or a domestic situation, so I'd rather lose a call than enable harm. Reputation and doing right outlast one ticket.\"\n\nTip: Walk away from any job that smells like unauthorized entry.",
"B",
"M",
null,
{"f":["Would you lose a job over this?","Yes — declining a questionable job is cheaper than the harm and liability of doing it."]}
],
[
"Lockout Technique",
"How do you avoid damaging a door during a residential lockout?",
"**Why they ask:** craftsmanship and customer trust.\n\n**Answer:**\n\"I pick or use the least invasive bypass that fits the lock, protect the door and finish with wedges and padding, and avoid aggressive tools that gouge the frame or finish. The whole value I offer over kicking a door is leaving the customer with intact, working hardware. If I truly can't open it without damage, I explain that up front and let them decide before I proceed.\"\n\nTip: Least-invasive method, protect the finish, explain before any damage.",
"B",
"E",
null,
{"f":["Why not just drill every lockout?","It costs the customer a new lock and signals poor skill when picking would work."]}
],
[
"Codes and Standards",
"Which codes and standards guide your commercial work?",
"**Why they ask:** compliance literacy.\n\n**Answer:**\n\"Life-safety and building codes drive egress and fire-door requirements, accessibility rules govern operability, and the hardware standards cover product grades and functions. I don't need every clause memorized, but I know which requirements are non-negotiable — free egress, fire-door integrity, accessible operation — and I confirm the local jurisdiction's adopted code, since they adopt editions and amendments differently. When in doubt I check with the AHJ.\"\n\nTip: Know the egress/fire/accessibility musts and confirm the local adopted code.",
"D",
"M",
null,
{"f":["Who is the AHJ?","The authority having jurisdiction — the local official who interprets and enforces the code."]}
],
[
"Tools",
"What's in your essential toolkit, and how do you maintain it?",
"**Why they ask:** practical readiness.\n\n**Answer:**\n\"Key machines for duplicating and originating, pinning kits and a pinning tray, picks and tension tools, plug followers, a drill with proper bits for last-resort entry, screwdrivers and door hardware tools, and programming equipment for electronic and auto work. I keep pins organized, blades sharp and calibrated, and my inventory of blanks and pins stocked. A disorganized rig costs time on every call.\"\n\nTip: Key machines, pinning kit, picks, and programming gear — kept calibrated and stocked.",
"B",
"E",
null,
{"f":["Why keep the key machine calibrated?","An out-of-spec machine cuts inaccurate keys that won't operate reliably."]}
],
[
"Customer Service",
"How do you handle a stressed customer locked out at night?",
"**Why they ask:** soft skills and trust.\n\n**Answer:**\n\"I stay calm and reassuring, give a clear honest estimate of time and cost before I start — no surprise fees — and verify their authorization even when they're frustrated, explaining why briefly. People remember being treated fairly during a stressful moment, and that's where repeat business and referrals come from. Transparency on price especially protects both of us.\"\n\nTip: Calm, upfront pricing, and verification even under pressure.",
"B",
"E",
null,
{"f":["What builds trust fastest in a lockout?","A clear price quoted before work starts, with no add-ons after."]}
],
[
"Why This Trade",
"Why did you get into locksmithing?",
"**Why they ask:** motivation and longevity.\n\n**Answer:**\n\"It's a hands-on, problem-solving trade where no two calls are identical — mechanical puzzles, electronics, and helping people in a bind. I like that it blends craft with a real duty of trust, and it keeps evolving toward electronic access, so there's always more to learn. The mix of skill, judgment and steady demand is what keeps me in it.\"\n\nTip: Tie puzzle-solving plus the trust duty to staying power.",
"B",
"E",
null,
{"f":["What's keeping the trade interesting?","The shift to electronic access control adds new skills on top of the mechanical craft."]}
]
]);

// Locksmith / Access Hardware Technician — part 3 (to reach 50+)
QB["tr-locksmith"] = (QB["tr-locksmith"] || []).concat([
[
"Wafer Locks",
"How does a wafer lock differ from a pin tumbler?",
"**Why they ask:** identifying lock types.\n\n**Answer:**\n\"A wafer lock uses flat spring-loaded wafers instead of stacked pins; the right key lifts each wafer so none protrudes into the housing, freeing the plug. They're common in cabinets, desks and some automotive. They're generally lower security and easier to pick or impression than a good pin tumbler, so I'd flag them when a customer thinks a cabinet wafer lock is protecting something valuable.\"\n\nTip: Wafers are simpler, lower-security than pin tumblers.",
"B",
"M",
null,
{"f":["Where do you commonly find wafer locks?","Cabinets, desks, mailboxes and older automotive locks."]}
],
[
"Disc Detainer",
"What's a disc detainer lock and why is it considered high security?",
"**Why they ask:** premium lock knowledge.\n\n**Answer:**\n\"Instead of spring-loaded pins, it uses rotating discs that the key turns to specific angles to align a sidebar gate. With no springs and a sidebar, standard picking doesn't work and it resists many common attacks, which is why brands using this design are respected for high-security padlocks and cylinders. They need specialized tools even for legitimate service.\"\n\nTip: Rotating discs plus a sidebar, no springs — strong pick resistance.",
"D",
"S",
null,
{"f":["Why can't you pick it like a pin lock?","There are no spring-loaded pins to set; discs must be rotated to exact angles."]}
],
[
"Deadlatch",
"What is a deadlatch and why does it matter for security?",
"**Why they ask:** anti-shim fundamentals.\n\n**Answer:**\n\"A deadlatch has a small secondary plunger beside the main latch that, when the door is closed, is depressed and locks the latch against being pushed back — defeating the credit-card 'loiding' shim attack. If that plunger isn't landing on the strike properly, the latch can be slipped. So part of a good install is making sure the deadlatch plunger rests on the strike plate, not in the strike hole.\"\n\nTip: The deadlatch plunger must land on the strike to block shimming.",
"D",
"M",
null,
{"t":1,"f":["What attack does a deadlatch prevent?","Loiding — slipping a card or shim to push the spring latch back."]}
],
[
"Strike Reinforcement",
"How do you make a door more resistant to being kicked in?",
"**Why they ask:** practical hardening.\n\n**Answer:**\n\"The weak point is usually the strike and jamb, not the lock. I install a reinforced strike plate with long screws — three-inch screws that bite into the wall framing behind the jamb, not just the trim — add a one-inch-throw deadbolt, and consider a strike box or jamb reinforcement. Most forced entries split the jamb; anchoring the strike to the framing is the biggest, cheapest improvement.\"\n\nTip: Long screws into the framing behind the jamb beat any fancy lock.",
"B",
"M",
null,
{"f":["Why do short screws fail?","They only hold the trim, which splits away under a kick."]}
],
[
"Broken Key",
"How do you extract a key broken off in a lock?",
"**Why they ask:** a routine service call.\n\n**Answer:**\n\"I use a key extractor tool — a thin hooked or barbed blade — slid along the key's cut groove to grab the broken piece and pull it straight out, while keeping the plug from turning. I avoid gouging the cylinder. If the break is clean and I can realign the pins, often the lock is fine afterward; if the lock was failing and caused the break, I'll recommend service.\"\n\nTip: Extractor tool along the blade groove; pull straight out.",
"B",
"E",
null,
{"f":["What often causes a key to snap?","A worn key, a sticking lock, or forcing a stiff cylinder."]}
],
[
"Lubrication",
"What's the right way to lubricate a sticky lock?",
"**Why they ask:** a common mistake damages locks.\n\n**Answer:**\n\"I use a dry lubricant like graphite or a PTFE/Teflon-based product, not oil or standard spray lubricants. Oil attracts dust and grit that gums up the pin chambers and makes the lock worse over time. A quick shot of dry lube and cycling the key usually frees a sticky cylinder. If it's still rough, the problem may be wear or misalignment, not lubrication.\"\n\nTip: Dry graphite/PTFE, never oil, in pin cylinders.",
"B",
"E",
null,
{"t":1,"f":["Why avoid oil in a lock?","It collects dust and grit that eventually jams the pins."]}
],
[
"Bumping",
"What is lock bumping and how do you defend against it?",
"**Why they ask:** a well-known attack.\n\n**Answer:**\n\"Bumping uses a specially cut 'bump key' tapped while turning to momentarily knock the driver pins above the shear line so the plug turns. Standard pin locks can be vulnerable. Defenses include security pins that resist the bump, tighter tolerances, and higher-security cylinders with sidebars. When a customer is worried about it, upgrading the cylinder is the real fix.\"\n\nTip: Security pins and high-security cylinders resist bumping.",
"D",
"M",
null,
{"f":["Does a deadbolt help against bumping?","Only if its cylinder has anti-bump features; a basic cylinder can still be bumped."]}
],
[
"Padlocks",
"What should a customer consider when choosing a padlock?",
"**Why they ask:** matching product to threat.\n\n**Answer:**\n\"Shackle size and hardened material against cutting, body strength against prying, the quality of the cylinder against picking, and weather resistance for outdoor use. A boron or hardened-steel shackle and a shrouded body resist bolt cutters and leverage. I also note whether they want it keyed alike with others or rekeyable, and I'm honest that any padlock is only as strong as what it's locking to.\"\n\nTip: Hardened shackle, shrouded body, and a solid anchor point.",
"B",
"M",
null,
{"f":["Why does the hasp/anchor matter as much as the lock?","A strong padlock on a weak hasp just gets the hasp defeated instead."]}
],
[
"Rim vs Mortise Cylinder",
"What's the difference between a rim and a mortise cylinder?",
"**Why they ask:** parts identification.\n\n**Answer:**\n\"A rim cylinder mounts through the door and connects to surface-mounted hardware like a rim exit device or a surface deadlock, held by a back plate with a tailpiece. A mortise cylinder is threaded and screws into mortise locks and many access-control strikes, driving a cam. They're not interchangeable, so identifying which the hardware takes — and the right cam or tailpiece and length — is key when ordering.\"\n\nTip: Rim = tailpiece through the door; mortise = threaded with a cam.",
"D",
"M",
null,
{"f":["What drives the lock on a mortise cylinder?","A cam at the back that the cylinder rotates."]}
],
[
"Cam Locks",
"Where are cam locks used and what should you check?",
"**Why they ask:** common low-security hardware.\n\n**Answer:**\n\"Cam locks are in cabinets, mailboxes, lockers, vending and panel doors — a cylinder turning a flat cam that catches behind the frame. I check the cam length and offset for the material thickness and the rotation needed. They're convenient and cheap but low security, so for anything valuable I'd steer the customer to better hardware.\"\n\nTip: Match cam length/offset to the panel; it's convenience, not high security.",
"B",
"E",
null,
{"f":["Why are cam locks low security?","Simple mechanism, often wafer-based, and easy to defeat or bypass."]}
],
[
"Smart Locks",
"What do you tell customers about residential smart locks?",
"**Why they ask:** balanced modern advice.\n\n**Answer:**\n\"They add real convenience — codes, remote access, logs — but they're only as secure as their mechanical lock and their software, and they depend on batteries and connectivity. I install them properly, keep a mechanical key override where available, and remind customers to update firmware, use strong unique codes, and know what happens when the battery dies. I don't oversell them as more secure than a good deadbolt; they're mostly a convenience and access-management upgrade.\"\n\nTip: Convenience and logs, but the mechanics and batteries still matter.",
"D",
"M",
null,
{"f":["A practical smart-lock failure mode?","Dead batteries locking someone out — hence a mechanical override and alerts."]}
],
[
"Delayed Egress",
"What is delayed egress and when is it allowed?",
"**Why they ask:** a code exception that's easy to get wrong.\n\n**Answer:**\n\"Delayed egress hardware holds a door for a short, code-defined delay after someone pushes to exit, used where codes permit it — like certain healthcare or retail settings to deter elopement or theft — but only with the specific signage, alarm, and fire-alarm release the code requires, and only in allowed occupancies. It's a narrow, regulated exception to the free-egress rule, so I install it strictly to code and confirm with the AHJ.\"\n\nTip: A regulated exception to free egress — only where code allows, with release on alarm.",
"D",
"S",
null,
{"f":["Must delayed egress release in a fire?","Yes — it must release on fire-alarm activation and power loss."]}
],
[
"Exit Device Types",
"What are the main types of panic exit devices?",
"**Why they ask:** commercial hardware specification.\n\n**Answer:**\n\"Rim devices with a surface latch, mortise-lock exit devices, and vertical rod devices — surface or concealed — that latch at the top and bottom, used on pairs of doors. I pick based on the door type, whether it's a single or a pair, fire rating, and aesthetics. The common requirement across all of them is a single push motion to exit and reliable latching.\"\n\nTip: Rim, mortise, and surface/concealed vertical rod — chosen by door and rating.",
"D",
"M",
null,
{"f":["When do you use vertical rod devices?","On pairs of doors where you need latching at top and bottom.\""]}
],
[
"Access Control Wiring",
"What electrical basics matter when wiring access control hardware?",
"**Why they ask:** the electronic side needs sound wiring.\n\n**Answer:**\n\"Right voltage and current for the device, correctly sized and rated cable for the run length so there's no voltage drop, a properly sized power supply, and often a backup battery and a relationship to the fire alarm for release. I keep low-voltage and data runs away from interference, label everything, and make sure the fail-safe/fail-secure behavior is wired to protect egress. Clean, documented wiring saves hours of future troubleshooting.\"\n\nTip: Correct voltage, cable sizing for the run, and egress wired to release.",
"D",
"S",
null,
{"f":["Why does cable length matter?","Long runs cause voltage drop that can starve a strike or maglock."]}
],
[
"Sliding/Window Locks",
"How do you improve security on sliding doors and windows?",
"**Why they ask:** common residential weak points.\n\n**Answer:**\n\"Sliding doors benefit from a secondary bar or pin in the track to stop forcing and lifting, plus an anti-lift device since many can be lifted off the track. Windows get keyed sash locks, pins, or stops that limit opening. These are cheap additions that close off easy entry points people forget about, and I point them out because the best door lock doesn't help if a window slides open.\"\n\nTip: Track bars and anti-lift for sliders; sash locks and pins for windows.",
"B",
"E",
null,
{"f":["Why add an anti-lift device to a slider?","Many sliders can be lifted off their track even when latched."]}
],
[
"Master System Design",
"A new office building needs a master key system. How do you plan it?",
"**Why they ask:** systems thinking and consultation.\n\n**Answer:**\n\"I start with a keying schedule from the floor plan and the org's access needs: who must get where, which doors group together, and the hierarchy of change keys, masters and a grand master. I choose a keyway — restricted for key control — and assign pin combinations that deliver those access levels without cross-keying. I document the whole bitting securely and plan for growth so adding doors later doesn't force a redesign.\"\n\nTip: Keying schedule first, restricted keyway, and plan for expansion.",
"D",
"S",
null,
{"t":1,"f":["Why plan for expansion up front?","A system designed with headroom avoids rekeying everything when doors are added."]}
],
[
"Records Security",
"Why is securing your key records and bitting data important?",
"**Why they ask:** liability and trust.\n\n**Answer:**\n\"If I keep the bitting lists and master schedules for a client's building, that data could let someone cut keys to the whole facility, so I protect it like the keys themselves — access-controlled, not left in a van or a shared file. Good key records are valuable for service, but they're also a security asset, and losing control of them is a serious breach of the trust the client placed in me.\"\n\nTip: Bitting records are as sensitive as the keys — guard them.",
"D",
"M",
null,
{"f":["What could someone do with your bitting list?","Cut working keys to every door in the system."]}
],
[
"Frozen Lock",
"How do you service a frozen or seized outdoor lock?",
"**Why they ask:** seasonal troubleshooting.\n\n**Answer:**\n\"If it's literally frozen, I warm the cylinder gently and use a de-icer rather than forcing the key, which snaps keys. For a seized lock from corrosion or grit, I work a dry lubricant in and gently cycle it, and if internal corrosion is bad I service or replace the cylinder. Forcing a stuck lock is how you turn a five-minute fix into a drill-out, so patience and the right product first.\"\n\nTip: Warm or de-ice and dry-lube — never force the key.",
"B",
"E",
null,
{"f":["Why not force the key in a frozen lock?","It usually breaks the key off, making the job much worse."]}
]
]);
