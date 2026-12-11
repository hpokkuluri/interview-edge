// tl-avmaint — generated from src/tl-avmaint-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Aviation Maintenance Technician (A&P). Format: [topic, question, answer, 'B'|'D', level, null, { t, f }]
QB['tl-avmaint'] = (QB['tl-avmaint'] || []).concat([
['Role Overview', 'Tell me about yourself and your aviation maintenance background.', `**Why they ask:** a quick check of certificates, aircraft types and work environment.

**Answer:**
"I hold an FAA Airframe and Powerplant certificate and have worked on regional jets and turboprops in line and heavy maintenance. I've done scheduled checks, troubleshooting, component changes and return-to-service paperwork. I'm careful with manuals and sign-offs, and I like the problem-solving side, tracing a fault through the systems until it's fixed for good."

Tip: Name your certificate, aircraft types, shop type (line, base, MRO) and one fault you solved.`, 'B', 'M', null, {t:1, f:['Which aircraft types are you most comfortable on?', 'Name one or two types and the systems you know best on them, such as hydraulics or engines.']}],
['Certification', 'What does an A&P certificate allow you to do, and what does an IA add?', `**Why they ask:** basic regulatory knowledge.

**Answer:**
"The A&P lets me maintain, repair and alter airframes and powerplants and approve them for return to service after most work, within my ratings. It doesn't cover major repairs and alterations return-to-service or annual inspections — that needs Inspection Authorization. An IA can sign annuals and approve major repairs and alterations on Form 337."

Tip: Mention Form 337 for major repairs and alterations.`, 'B', 'M', null, {f:['Can an A&P perform a 100-hour inspection?', 'Yes, an A&P can perform and sign off a 100-hour inspection; an annual needs an IA.']}],
['Regulations', 'Which FAA regulations do you work with most?', `**Why they ask:** shows working knowledge of the rules.

**Answer:**
"Part 43 for how maintenance is done and recorded, Part 65 for mechanic privileges, Part 91 for operating and inspection rules like annuals and 100-hours, and Part 121 or 135 for airline and charter maintenance programs. At a repair station, Part 145. Airworthiness directives under Part 39 are mandatory, and I check AD compliance on every job."

Tip: Tie each part to real work you've done.`, 'B', 'M', null, {f:['What is an airworthiness directive?', 'A legally enforceable FAA rule requiring an inspection, repair or modification to correct an unsafe condition.']}],
['Documentation', 'What makes a maintenance record entry complete?', `**Why they ask:** paperwork errors ground aircraft and fail audits.

**Answer:**
"Under Part 43.9 the entry needs a description of the work, the date completed, the name of the person doing it and their signature, certificate number and type, plus references to approved data like the maintenance manual chapter. If it's a return to service, I state that. I write it so the next mechanic can understand exactly what was done."

Tip: Say "if it isn't written down, it wasn't done."`, 'B', 'M', null, {t:1, f:['What do you do if you find an incomplete entry from a previous shift?', 'Don\'t sign for work you didn\'t see; contact the mechanic or lead, verify the work, and correct the record properly.']}],
['Troubleshooting', 'Walk me through how you troubleshoot an intermittent electrical fault.', `**Why they ask:** tests a systematic approach.

**Answer:**
"I start with the pilot write-up and any fault codes, then check the wiring diagram and troubleshooting manual. I look for history — repeat write-ups point to a root cause. I check connectors, grounds and chafed wiring first, since intermittent faults are often physical. I use the manual's isolation steps, measure rather than guess, and avoid swapping parts without evidence. After the fix I run an operational check and document what I found."

Tip: Say you avoid 'shotgun' part swapping.`, 'D', 'M', null, {t:1, f:['How do you handle a repeat defect?', 'Review history, escalate to tech support or engineering if needed, and dig deeper into wiring and connectors rather than replacing the same part again.']}],
['Inspections', 'What is the difference between a 100-hour, annual and progressive inspection?', `**Why they ask:** core inspection knowledge.

**Answer:**
"An annual is required every 12 months for most general aviation aircraft and must be done by an IA. A 100-hour is required for aircraft used for hire or flight instruction and can be done by an A&P. A progressive inspection splits the annual's scope into phases done more often, so the aircraft isn't down for a long period. Airlines use continuous airworthiness programs with letter checks instead."

Tip: Mention A, C and D checks for airline programs.`, 'B', 'M', null, {f:['What are A and C checks?', 'Airline scheduled checks: A checks are lighter and frequent; C checks are heavy, detailed inspections done every year or two.']}],
['Safety', 'How do you prevent foreign object damage (FOD)?', `**Why they ask:** FOD costs airlines millions and is preventable.

**Answer:**
"Tool control first — shadow boards or tool inventories, checked before closing panels and before release. I clean up as I go, account for hardware, safety wire bits and rags, and do FOD walks on the ramp. Before closing an engine or panel I do a final look with a flashlight. If a tool goes missing, the aircraft doesn't leave until it's found."

Tip: Say "aircraft doesn't move until the tool is found."`, 'B', 'E', null, {t:1, f:['What do you do if a tool is missing at the end of a shift?', 'Stop, report it, search the aircraft and work area, and don\'t release the aircraft until it\'s found or cleared by procedure.']}],
['Human Factors', 'What are the "Dirty Dozen" in aviation maintenance?', `**Why they ask:** human factors training is standard.

**Answer:**
"They're twelve common causes of maintenance errors: lack of communication, complacency, lack of knowledge, distraction, lack of teamwork, fatigue, lack of resources, pressure, lack of assertiveness, stress, lack of awareness and norms. I watch for them in myself, especially pressure and fatigue at the end of a night shift, and I use checklists and speak up when something isn't right."

Tip: Pick one you actively manage and give an example.`, 'B', 'M', null, {f:['Which one is most dangerous on night shift?', 'Fatigue, because it lowers attention; I use checklists and double inspections on critical tasks.']}],
['Pressure', 'Operations wants the aircraft out in 20 minutes, but you are not done. What do you do?', `**Why they ask:** tests integrity under schedule pressure.

**Answer:**
"I tell the lead and maintenance control the real status and how long it will take. I don't skip steps or sign for incomplete work. If there's an approved deferral under the MEL, that's their decision with the correct paperwork. A delay costs money; an unsafe release can cost lives and my certificate."

Tip: Mention MEL deferral as the legitimate option.`, 'B', 'M', null, {t:1, f:['What is the MEL?', 'The Minimum Equipment List — approved items that can be inoperative for a limited time under specific conditions so the aircraft can still fly.']}],
['MEL', 'How do you defer an item using the MEL?', `**Why they ask:** practical line maintenance task.

**Answer:**
"I confirm the item is in the MEL and its category and limits, then follow the maintenance (M) procedures, such as pulling and collaring a breaker or securing a component. I placard the item, make the logbook entry with the MEL reference, and notify maintenance control so it's tracked to the repair deadline. Operations handles the operational (O) procedures."

Tip: Mention repair categories A, B, C, D and their time limits.`, 'D', 'M', null, {f:['What happens when the MEL deadline is reached?', 'The item must be repaired, or the aircraft can\'t fly unless an approved extension applies.']}],
['Engines', 'How do you perform a borescope inspection and what do you look for?', `**Why they ask:** a common powerplant task.

**Answer:**
"I follow the engine manual for access ports and limits. I look at compressor and turbine blades for nicks, dents, cracks, burns, coating loss and missing material, and at combustor liners for cracks and hot spots. I compare findings to manual limits, record images, and if something is out of limits or close, I report it to engineering for disposition."

Tip: Mention saving images for trend comparison.`, 'D', 'S', null, {f:['What triggers an unscheduled borescope?', 'Bird strike, foreign object ingestion, over-temperature, or abnormal trends in engine monitoring data.']}],
['Hydraulics', 'How do you troubleshoot a hydraulic leak?', `**Why they ask:** a common system task.

**Answer:**
"I clean the area, pressurize the system per the manual and locate the exact source — fitting, seal, line or component. I check leak limits; some static seals allow drops per minute. If it's out of limits I replace the seal or component with correct parts, torque fittings to spec, service the reservoir, bleed if required and do a leak check and operational check."

Tip: Mention leak rate limits from the manual.`, 'D', 'M', null, {f:['Why use only the specified hydraulic fluid?', 'Mixing fluids like phosphate ester and mineral-based damages seals and can cause system failure.']}],
['Parts', 'How do you make sure a part is airworthy before you install it?', `**Why they ask:** bogus parts are a real risk.

**Answer:**
"I check the part number and dash number against the IPC and effectivity, verify release paperwork like an FAA 8130-3 or EASA Form 1, check shelf life, condition and serviceable tags, and confirm traceability. If anything doesn't match or looks suspect, I quarantine it and report it as a suspected unapproved part."

Tip: Mention the 8130-3 tag by name.`, 'B', 'M', null, {t:1, f:['What is an unapproved part?', 'A part not produced or maintained to approved standards or without proper documentation; it must not be installed.']}],
['Torque', 'Why is correct torque important and how do you apply it?', `**Why they ask:** a basic but critical skill.

**Answer:**
"Under-torque can let fasteners loosen; over-torque can stretch bolts or crack parts. I use a calibrated wrench, check the manual value and whether it's dry or lubricated, account for extensions that change effective length, and use safety wire, cotter pins or lock nuts as required. Critical torques often get a second inspection."

Tip: Mention calibration due dates on tools.`, 'B', 'E', null, {f:['How do you calculate torque with an extension?', 'Use the formula that adjusts setting by wrench length over wrench length plus extension length, as given in the standard practices manual.']}],
['RII', 'What is a Required Inspection Item?', `**Why they ask:** airline maintenance control concept.

**Answer:**
"RIIs are tasks that, if done wrong, could endanger the aircraft — like flight controls or engine mounts. Under Part 121 they need an independent inspection by an authorized inspector who didn't do the work. The mechanic can't buy back their own RII."

Tip: Give a flight control rigging example.`, 'D', 'S', null, {f:['Why can\'t the mechanic inspect their own RII?', 'An independent check catches errors the person who did the work may not see.']}],
['Shift Turnover', 'How do you hand over unfinished work at shift change?', `**Why they ask:** many accidents trace to poor turnovers.

**Answer:**
"I write exactly what was done and what remains on the task card and turnover log, mark steps completed, and talk face to face with the incoming mechanic at the aircraft if possible. I note loose hardware, open panels and any deviations. I never assume the next person will know."

Tip: Mention a face-to-face turnover at the aircraft.`, 'B', 'M', null, {f:['What if no one is there to take the handover?', 'Leave detailed written notes, tag the work as incomplete, and inform the lead.']}],
['Composites', 'What experience do you have with composite repairs?', `**Why they ask:** modern aircraft use more composites.

**Answer:**
"I've done damage assessment with tap tests and repairs per the SRM: removing damage, scarfing, laying up plies with the right orientation, vacuum bagging and curing with controlled heat. I follow material shelf-life and cure records, and anything outside SRM limits goes to engineering."

Tip: Be honest about your level; offer training interest if limited.`, 'D', 'M', null, {f:['What is the SRM?', 'The Structural Repair Manual, which gives approved damage limits and repair methods.']}],
['Avionics Basics', 'How do you handle a write-up for a navigation display failure?', `**Why they ask:** line mechanics see avionics faults daily.

**Answer:**
"I review the write-up and maintenance messages, check for related faults, then follow the fault isolation manual. Often it's a reset, a connector or a line-replaceable unit. I swap LRUs only when isolation points to them, do the required operational and return-to-service tests, and document the part numbers and serials."

Tip: Mention following the fault isolation manual.`, 'B', 'M', null, {f:['What is an LRU?', 'A line-replaceable unit — a component designed to be swapped quickly on the flight line.']}],
['Ground Safety', 'What safety precautions do you take around running engines and fueling?', `**Why they ask:** ramp safety is life or death.

**Answer:**
"For engine runs: clear intake and exhaust hazard zones, chocks, fire guard, communication with the cockpit, hearing protection. For fueling: bonding and grounding, no ignition sources, fire extinguisher nearby, and following fuel quantity and type checks. I treat propellers as always live."

Tip: "Treat every prop as live" is a memorable line.`, 'B', 'E', null, {f:['What is the danger zone in front of a jet engine?', 'The intake suction zone; the manual specifies distances by power setting.']}],
['Weight and Balance', 'When do you need to update weight and balance?', `**Why they ask:** a common gap.

**Answer:**
"Whenever equipment is added, removed or relocated, after major repairs or alterations, after painting, or when required by the operator's program. I update the empty weight and CG, record it, and update the equipment list so the pilots have correct data."

Tip: Mention painting — people forget it adds weight.`, 'B', 'M', null, {f:['Why does CG matter?', 'An out-of-limits center of gravity affects stability and control and can make the aircraft unsafe.']}],
['Corrosion', 'How do you identify and treat corrosion?', `**Why they ask:** a major airframe issue.

**Answer:**
"I look for bubbling paint, powder, pitting and exfoliation, especially in wet areas like galleys, lavatories and wheel wells. I remove corrosion mechanically or chemically per the SRM, measure remaining material against limits, apply treatment and primer, and report anything beyond limits to engineering. Then I record the finding for trend tracking."

Tip: Name common hot spots — galleys and lavatories.`, 'D', 'M', null, {f:['What is dissimilar metal corrosion?', 'Galvanic corrosion when two different metals touch with moisture present; prevented with barriers and sealant.']}],
['Teamwork', 'Tell me about a time you disagreed with a lead about a repair.', `**Why they ask:** assertiveness and respect.

**Answer (STAR):**
"A lead wanted to sign off a minor dent without measuring. I showed him the SRM limits and suggested we measure. It turned out to be within limits, but we documented it properly. He thanked me later because it came up in an audit. I raised it respectfully and with data."

Tip: Show you used data, not emotion.`, 'B', 'M', null, {f:['What if the lead still disagrees?', 'Escalate to quality or inspection; airworthiness isn\'t a matter of opinion.']}],
['Safety Reporting', 'Have you used a safety reporting system, and why does it matter?', `**Why they ask:** safety culture.

**Answer:**
"Yes — our SMS and voluntary reporting like ASAP. I reported a near-miss where a work card step was unclear, and the card was revised. Reporting errors and hazards without fear lets the company fix systems before an accident."

Tip: Mention ASAP or your company's SMS by name.`, 'B', 'M', null, {f:['What is SMS?', 'Safety Management System — a formal approach to managing safety risk through policy, risk management, assurance and promotion.']}],
['Tools', 'How do you manage calibrated tools?', `**Why they ask:** using out-of-cal tools voids work.

**Answer:**
"I check the calibration sticker and due date before every use, never use a tool past due, and tag and turn in any dropped or damaged precision tool for recalibration. If I find I used an out-of-cal tool, I report it so prior work can be reviewed."

Tip: Report honestly if a tool was out of calibration.`, 'B', 'E', null, {f:['What happens to work done with an out-of-cal tool?', 'Quality reviews it and may require rework or re-inspection.']}],
['Scenario', 'During a walkaround you find a small fluid stain under the wing just before departure. What do you do?', `**Why they ask:** judgment on the line.

**Answer:**
"I identify the fluid — fuel, hydraulic or water — by color, smell and location, then trace the source. I check leak limits in the manual. If it's within limits, I document it; if not, or I can't find the source, the aircraft doesn't go until it's fixed or properly deferred. I tell maintenance control early so they can plan."

Tip: Communicate early to reduce delay impact.`, 'D', 'M', null, {f:['How can you tell jet fuel from hydraulic fluid?', 'Jet fuel smells of kerosene and evaporates; Skydrol-type hydraulic fluid is purple and slippery and irritates skin.']}],
['Why This Role', 'Why do you want to work here as a maintenance technician?', `**Why they ask:** motivation and fit.

**Answer:**
"I want to work on your fleet in a strong safety culture with good training. I enjoy keeping aircraft safe and getting them back in service, and I'm looking for a place where I can grow toward an inspector or lead role."

Tip: Research their fleet and maintenance base before the interview.`, 'B', 'E', null, {f:['Where do you see yourself in five years?', 'Earning an IA or type experience, and moving to inspector or lead technician.']}]
]);
