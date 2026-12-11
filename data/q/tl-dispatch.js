// tl-dispatch — generated from src/tl-dispatch-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Dispatcher (trucking, field service and emergency-style dispatch). Format: [topic, question, answer, 'B'|'D', level, null, { t, f }]
QB['tl-dispatch'] = (QB['tl-dispatch'] || []).concat([
['Role Overview', 'Tell me about your dispatching experience.', `**Why they ask:** context on the type of dispatch and volume.

**Answer:**
"I've dispatched a fleet of about 40 trucks for regional deliveries. I assigned loads, planned routes, tracked drivers through the TMS and ELD data, and handled breakdowns, late pickups and customer updates. My focus was on-time delivery, driver hours compliance and keeping empty miles low."

Tip: Give fleet size, freight type and one metric you improved.`, 'B', 'M', null, {t:1, f:['What metric did you improve?', 'For example, on-time delivery from 92% to 97% by planning pickups around customer dock hours.']}],
['Prioritization', 'You have five problems at once — a breakdown, a late load, an angry customer, a driver out of hours and a new rush order. How do you prioritize?', `**Why they ask:** the core of dispatching.

**Answer:**
"Safety first: the breakdown — make sure the driver is safe and call roadside service. Next, compliance: the driver out of hours must stop, so I find a replacement or reschedule. Then I update the angry customer and the late-load customer together with realistic times. Finally, I plan the rush order with the capacity left. I keep notes so nothing drops."

Tip: Safety, compliance, customers, new work — in that order.`, 'D', 'M', null, {t:1, f:['What if a customer insists the rush order goes first?', 'Explain what\'s possible honestly and escalate to the manager if it needs a trade-off with other commitments.']}],
['Hours of Service', 'Explain hours-of-service rules for truck drivers.', `**Why they ask:** compliance is non-negotiable.

**Answer:**
"For property-carrying drivers: up to 11 hours driving after 10 hours off; no driving beyond the 14th hour after coming on duty; a 30-minute break after 8 hours of driving; and 60 hours in 7 days or 70 in 8 days, reset with 34 hours off. ELDs record it, and I plan loads so drivers can finish legally."

Tip: Say you never pressure drivers to break HOS.`, 'D', 'M', null, {t:1, f:['What if a driver will run out of hours an hour from delivery?', 'They must stop; I call the customer, reschedule or send another driver.']}],
['Communication', 'How do you keep drivers and customers informed?', `**Why they ask:** communication is most of the job.

**Answer:**
"Clear, short updates: drivers get load details, addresses, appointment times and special instructions in writing through the TMS or app. Customers get proactive updates when something changes, not after they call. I confirm key information back to avoid mistakes."

Tip: "Proactive, not reactive" updates.`, 'B', 'E', null, {f:['How do you handle a driver who doesn\'t answer?', 'Check ELD and GPS location, try again, and follow the safety check procedure if there\'s no response.']}],
['Routing', 'How do you plan efficient routes?', `**Why they ask:** cost and service.

**Answer:**
"I consider appointment windows, distance, traffic, truck restrictions like low bridges and hazmat routes, driver hours and backhaul opportunities. Routing software helps, but I check results against local knowledge. I group nearby stops and avoid empty miles."

Tip: Mention backhauls to cut empty miles.`, 'B', 'M', null, {f:['What is deadhead?', 'Driving without a load — it costs fuel and time with no revenue.']}],
['Technology', 'Which dispatch and tracking systems have you used?', `**Why they ask:** tool familiarity.

**Answer:**
"TMS platforms for load planning and billing, ELDs for hours, GPS tracking, and load boards for finding freight. I'm comfortable learning new systems quickly and keeping data accurate, because billing and payroll depend on it."

Tip: Name the specific tools you've used.`, 'B', 'E', null, {f:['What is a TMS?', 'A transportation management system for planning, executing, tracking and billing shipments.']}],
['Breakdowns', 'A driver breaks down on the highway with a time-sensitive load. Walk me through your response.', `**Why they ask:** real-time problem solving.

**Answer:**
"First, confirm the driver is safe and the truck is visible with triangles out. Call roadside assistance or our maintenance vendor. Estimate the repair time. If it's long, arrange a recovery truck or a relay driver to transfer the load. Inform the customer with a new ETA right away. Document everything for maintenance and billing."

Tip: Driver safety first, then the load.`, 'D', 'M', null, {f:['When would you transfer the load?', 'When repair time would miss the delivery and the load is time-critical, if a trailer swap is possible.']}],
['Drivers', 'How do you build good relationships with drivers?', `**Why they ask:** dispatcher-driver trust drives retention.

**Answer:**
"I'm honest about loads, respect their hours and home time, give clear information, and back them up when problems happen. I listen to their concerns about routes or customers. Drivers who trust dispatch stay longer and work better."

Tip: Mention driver retention — it's a big cost issue.`, 'B', 'M', null, {f:['How do you handle a driver who refuses a load?', 'Understand why, address valid concerns, and follow company policy if the refusal isn\'t justified.']}],
['Stress', 'How do you stay calm when everything goes wrong at once?', `**Why they ask:** dispatch is high pressure.

**Answer:**
"I slow down to think, list the issues, handle the most urgent safety items first and communicate as I go. I don't take angry calls personally. After the rush, I review what went wrong to prevent it next time."

Tip: Give a real example of a hard day.`, 'B', 'E', null, {f:['What do you do after a bad shift?', 'Review problems, write notes for the next shift, and switch off properly to recharge.']}],
['Documentation', 'Why is accurate dispatch documentation important?', `**Why they ask:** billing, compliance and claims.

**Answer:**
"Load records drive billing, driver pay and customer reports. Delay notes support detention charges. Incident records matter for insurance claims and compliance audits. I enter information as it happens, not at the end of the shift."

Tip: Mention detention billing.`, 'B', 'E', null, {f:['What is detention?', 'A charge to the customer when a truck is held at their facility beyond free time.']}],
['Scenario', 'A customer calls angry because a load is two hours late. How do you respond?', `**Why they ask:** service under pressure.

**Answer:**
"Apologize, give the facts — where the truck is and why it's late — and a realistic new ETA. Offer what I can, like priority unloading coordination. Then follow up when the truck arrives. Afterwards I look at why it was late and fix the cause."

Tip: Facts and a realistic ETA beat excuses.`, 'B', 'E', null, {f:['What if the delay was our planning mistake?', 'Own it, apologize and explain what you\'ll change.']}],
['Metrics', 'What KPIs matter in dispatching?', `**Why they ask:** results orientation.

**Answer:**
"On-time pickup and delivery, empty miles percentage, revenue or loaded miles per truck, driver utilization, hours compliance, cost per mile and customer complaints. I track them weekly and look for patterns."

Tip: Pick two you've improved.`, 'D', 'M', null, {f:['How would you reduce empty miles?', 'Plan backhauls, use load boards, and group outbound and inbound freight by lane.']}],
['Why This Role', 'Why do you want to be a dispatcher with us?', `**Why they ask:** motivation and fit.

**Answer:**
"I like fast-paced problem solving and being the link between drivers and customers. Your company has a strong reputation with drivers and a growing customer base, and I want to help keep things running smoothly while growing toward a lead or planning role."

Tip: Mention something specific about their operation.`, 'B', 'E', null, {f:['What are your long-term goals?', 'Senior dispatcher, fleet manager or transportation planner.']}]
]);

// tl-dispatch — deepen
QB["tl-dispatch"] = (QB["tl-dispatch"] || []).concat([
[
"Emergency Dispatch",
"How is 911 dispatch different from freight dispatch?",
"**Why they ask:** context.\n\n**Answer:**\n\"911 dispatch prioritizes life safety with protocols like EMD, rapid call-taking and coordinating police, fire and EMS. Freight dispatch focuses on loads, routes and drivers.\"\n\nTip: Protocols.",
"B",
"E",
null,
{
"t": 1,
"f": [
"What is EMD?",
"Emergency medical dispatch protocols for caller instructions."
]
}
],
[
"Multitasking",
"How do you handle multiple radio channels and calls?",
"**Why they ask:** skills.\n\n**Answer:**\n\"Prioritize by urgency, use short clear communication, document as you go, and ask for help when overloaded.\"\n\nTip: Document as you go.",
"B",
"M",
null,
{
"f": [
"How do you avoid missing a call?",
"Use CAD alerts and stay organized."
]
}
]
]);
