// tr-hvac — generated from src/tr-hvac-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// HVAC Technician. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["tr-hvac"] = (QB["tr-hvac"] || []).concat([
["Fundamentals", "Explain the refrigeration cycle.", "**Why they ask:** it's the heart of the trade — you must know it cold.\n\n**Answer:**\n\"Four main components. The compressor pressurizes the refrigerant gas, raising its temperature. The condenser (outdoor coil) rejects that heat and the refrigerant condenses to a liquid. The metering device (TXV or orifice) drops the pressure, which drops the temperature. Then the evaporator (indoor coil) absorbs heat from the space as the refrigerant boils back to vapor, cooling the air. The vapor returns to the compressor and it repeats. Refrigerant just moves heat from inside to outside by changing state at different pressures.\"\n\nTip: Compressor → condenser → metering device → evaporator, and why each stage.", "D", "M", null, {"t":1,"f":["What does the metering device do?","It drops the refrigerant's pressure, which drops its temperature, so the cold refrigerant can absorb heat in the evaporator."]}],
["Diagnostics", "What are superheat and subcooling, and how do you use them?", "**Why they ask:** this is the core diagnostic skill that separates techs.\n\n**Answer:**\n\"Superheat is how much the vapor leaving the evaporator is heated above its boiling point — it tells you if the evaporator is getting the right amount of refrigerant. Subcooling is how much the liquid leaving the condenser is cooled below its condensing point — it indicates the charge on a TXV system. I measure them to diagnose: high superheat usually means undercharge or restriction; low superheat means overcharge or a flooding evaporator. Reading superheat and subcool is how you properly charge and troubleshoot a system instead of guessing.\"\n\nTip: 'High superheat = undercharge/restriction; subcool = charge on a TXV system.'", "D", "S", null, {"t":1,"f":["How do you charge a TXV system?","By subcooling — the TXV controls superheat, so you adjust charge to hit the manufacturer's target subcooling."]}],
["Certification", "What is EPA 608 certification and why does it matter?", "**Why they ask:** legally required to handle refrigerant.\n\n**Answer:**\n\"EPA Section 608 certification is legally required to purchase and handle refrigerants, because refrigerants are regulated for environmental reasons — venting them is illegal. There are types: Type I for small appliances, Type II for high-pressure systems, Type III for low-pressure, and Universal for all. I recover refrigerant rather than venting it, follow proper handling, and keep records. It's both the law and environmental responsibility, and newer low-GWP refrigerants add handling and safety considerations.\"\n\nTip: Know the types (I, II, III, Universal) and that venting is illegal.", "D", "M", null, {"t":1,"f":["Why can't you just vent refrigerant?","It's illegal under the Clean Air Act and harmful to the environment — you must recover it with a recovery machine and recycle or reclaim it."]}],
["Electrical", "How do you troubleshoot a unit that won't start?", "**Why they ask:** most HVAC calls are electrical.\n\n**Answer:**\n\"Most no-starts are electrical, so I work the circuit: confirm power and the disconnect, check the thermostat is calling, then at the unit check the contactor, capacitor, and relays. A failed run capacitor is one of the most common causes — I test it with a meter. I check the control voltage, safeties and limits (a tripped float switch or high-pressure switch stops it), and the compressor and motor windings. I use the wiring diagram and meter systematically from power through controls to loads, rather than swapping parts.\"\n\nTip: Capacitor is the classic culprit — mention testing it.", "D", "M", null, {"t":1,"f":["Why is a bad capacitor so common?","Capacitors degrade with heat and age, and they're essential to start and run the compressor and fan motors — a weak one causes hard starts or no-starts."]}],
["Diagnostics", "An AC runs but isn't cooling well. How do you diagnose it?", "**Why they ask:** very common complaint.\n\n**Answer:**\n\"I check the basics first: a dirty filter or dirty coils and airflow problems cause most 'weak cooling' calls. Then I check the charge with superheat/subcool, look for a dirty condenser coil (can't reject heat), a failing compressor, or a restriction like a plugged TXV or filter drier. I measure the temperature split across the evaporator — around 16–22°F on a healthy system. Airflow and dirty coils are the most common and cheapest fixes, so I rule those out before condemning the charge or compressor.\"\n\nTip: Check airflow and coils before touching the charge — it's the #1 cause.", "D", "M", null, {"t":1,"f":["What's a normal temperature split across the evaporator?","Roughly 16–22°F between return and supply air on a properly operating system — outside that range points to airflow or charge issues."]}],
["Heating", "How does a gas furnace work and how do you troubleshoot no-heat?", "**Why they ask:** heating is half the trade.\n\n**Answer:**\n\"On a call for heat, the sequence is: inducer motor runs and proves draft via the pressure switch, the igniter heats, the gas valve opens, the flame sensor proves flame, then the blower starts. For no-heat I follow that sequence to find where it stops — a dirty flame sensor is the single most common cause (it won't prove flame so the furnace locks out), then igniter, pressure switch, or gas valve. I read the control board's flash codes. Understanding the sequence of operation lets me pinpoint exactly which step failed.\"\n\nTip: 'Dirty flame sensor' is the most common no-heat fix — know the sequence.", "D", "S", null, {"t":1,"f":["Why does a dirty flame sensor cause lockout?","It can't detect the flame's tiny current signal, so the board assumes no ignition and shuts the gas valve for safety, locking out."]}],
["Safety", "What are the serious safety concerns in HVAC?", "**Why they ask:** gas, electrical, and refrigerant hazards.\n\n**Answer:**\n\"High-voltage electrical, refrigerant under high pressure (and risk of frostbite or asphyxiation), combustion safety on gas equipment — carbon monoxide is deadly, so I check heat exchangers for cracks and verify proper venting and combustion — plus working at heights and in hot attics. I test for CO, never bypass safety switches, recover refrigerant properly, and follow lockout on electrical. A cracked heat exchanger leaking CO can kill a family, so combustion safety is something I take very seriously.\"\n\nTip: Carbon monoxide / cracked heat exchanger is the standout HVAC hazard.", "D", "M", null, {"t":1,"f":["Why is a cracked heat exchanger dangerous?","It can leak carbon monoxide from the combustion side into the breathing air — CO is odorless and deadly, so a cracked exchanger means the furnace must be shut down."]}],
["Fundamentals", "What is a heat pump and how is it different from an AC?", "**Why they ask:** heat pumps are increasingly common.\n\n**Answer:**\n\"A heat pump is basically an AC that can run in reverse. A reversing valve lets it move heat either direction — cooling in summer, and in winter it extracts heat from outdoor air (even cold air has heat) and moves it inside. It's very efficient for heating because it moves heat rather than creating it. In very cold weather its capacity drops, so there's usually backup heat (electric strips or a furnace in a dual-fuel setup). The reversing valve and defrost cycle are the key extras a tech needs to understand.\"\n\nTip: 'An AC that can run backwards, via a reversing valve.'", "D", "M", null, {"f":["Why does a heat pump need a defrost cycle?","In heating, the outdoor coil gets cold and frosts up; the unit periodically reverses briefly to melt the frost so it keeps absorbing heat efficiently."]}],
["Practical", "How do you properly evacuate and charge a system after a repair?", "**Why they ask:** doing it right prevents comebacks.\n\n**Answer:**\n\"After repairs I pull a deep vacuum with a good micron gauge — down to around 500 microns or less — to remove air and moisture, because moisture forms acids and ice that destroy a system. I do a decay test to confirm it holds. Then I charge to the manufacturer's spec by weight if possible, and fine-tune with superheat or subcooling for the conditions. Skipping a proper evacuation is why a lot of systems fail early. Vacuum, verify, weigh in the charge, then verify by superheat/subcool.\"\n\nTip: Deep vacuum to ~500 microns with a decay test is the pro standard.", "D", "S", null, {"f":["Why does moisture in a system matter so much?","It combines with refrigerant and oil to form acids that corrode the compressor, and can freeze at the metering device — causing early failure."]}],
["Customer", "How do you handle a customer during a breakdown in extreme weather?", "**Why they ask:** service and empathy under pressure.\n\n**Answer:**\n\"I know a no-AC call in a heat wave or no-heat in winter is stressful, sometimes a health risk for elderly or kids, so I'm responsive, communicate clearly on timing, and prioritize getting them safe and comfortable. I explain the problem and options honestly without taking advantage of their urgency to oversell. If I can't fully fix it immediately, I find a temporary solution. Treating people fairly when they're desperate is what earns trust and referrals — and it's just the right thing.\"\n\nTip: Empathy plus honesty under pressure — don't exploit urgency.", "B", "M", null, {"f":["Would you upsell a new system during an emergency?","Only if it's genuinely the right call and I explain it honestly — exploiting someone's urgency to oversell destroys trust and reputation."]}],
["Practical", "How do you measure and set proper airflow?", "**Why they ask:** airflow problems cause most comfort and efficiency complaints.\n\n**Answer:**\n\"I verify airflow is around the design target — typically about 400 CFM per ton for cooling. I check static pressure across the system with a manometer; high static means restriction (undersized ducts, dirty filter or coil, closed dampers) that chokes the system and can freeze the coil or burn out the blower. I measure temperature rise on heating and the split on cooling to confirm airflow is right. A lot of 'low on refrigerant' calls are really airflow problems, so I check airflow before condemning the charge.\"\n\nTip: ~400 CFM/ton and static pressure — airflow masquerades as charge problems.", "D", "S", null, {"f":["What does high static pressure indicate?","Restricted airflow — undersized or blocked ducts, a dirty filter or coil, or closed dampers — which hurts performance and can damage equipment."]}],
["Closing", "Why HVAC?", "**Why they ask:** motivation.\n\n**Answer:**\n\"It's technical and varied — electrical, mechanical, refrigeration, airflow, controls — so it keeps me learning, and the diagnostic puzzle is satisfying. Demand is strong year-round, it pays well, and it can't be outsourced. I like that I'm keeping people comfortable and safe, and there's always more to master, from new refrigerants to smart controls. It's a trade with a real future.\"\n\nTip: Technical depth, strong demand, continuous learning.", "B", "E", null, {"f":["Where do you want to grow?","Toward lead/senior tech, commercial or controls specialization, or NATE certification and running service calls independently — tailor to your stage."]}]
]);

// tr-hvac — deepen
QB["tr-hvac"] = (QB["tr-hvac"] || []).concat([
[
"Refrigeration",
"Explain the refrigeration cycle.",
"**Why they ask:** fundamentals.\n\n**Answer:**\n\"The compressor raises refrigerant pressure and temperature; the condenser rejects heat and turns it to liquid; the metering device drops pressure; the evaporator absorbs heat from the space as refrigerant boils back to vapor, which returns to the compressor.\"\n\nTip: Four components.",
"B",
"E",
null,
{
"t": 1,
"f": [
"What does superheat tell you?",
"How much the vapor is heated above boiling point; it helps check charge on fixed-orifice systems."
]
}
],
[
"Charging",
"How do you check refrigerant charge?",
"**Why they ask:** diagnostics.\n\n**Answer:**\n\"Measure pressures and temperatures, calculate superheat for fixed orifice systems and subcooling for TXV systems, and compare with manufacturer charts and conditions.\"\n\nTip: Superheat versus subcooling.",
"D",
"M",
null,
{
"f": [
"Why not charge by pressure alone?",
"Pressure changes with conditions; superheat and subcooling show the actual charge."
]
}
],
[
"EPA",
"What does EPA 608 certification cover?",
"**Why they ask:** regulation.\n\n**Answer:**\n\"Rules for handling refrigerants: recovery, recycling, leak repair, and venting prohibition. Types I, II and III cover small appliances, high-pressure and low-pressure systems; Universal covers all.\"\n\nTip: Universal certification.",
"B",
"E",
null,
{
"f": [
"Can you vent refrigerant?",
"No, intentional venting is illegal."
]
}
],
[
"Airflow",
"Why does airflow matter and how do you check it?",
"**Why they ask:** performance.\n\n**Answer:**\n\"Low airflow causes freezing coils, poor comfort and efficiency. Check filters, static pressure, blower settings, duct leaks and temperature split across the coil.\"\n\nTip: Static pressure.",
"D",
"M",
null,
{
"f": [
"What is a normal temperature split in cooling?",
"Often around 16–22°F, depending on conditions."
]
}
],
[
"Troubleshooting",
"A customer says the AC runs but doesn't cool. What do you check?",
"**Why they ask:** diagnostics.\n\n**Answer:**\n\"Thermostat settings, filter and airflow, outdoor unit running and condenser coil clean, capacitor and contactor, refrigerant pressures, and for leaks.\"\n\nTip: Start with airflow and condenser.",
"B",
"M",
null,
{
"f": [
"What does a frozen evaporator mean?",
"Low airflow or low refrigerant charge."
]
}
],
[
"Electrical",
"Which electrical components fail most in HVAC?",
"**Why they ask:** electrical knowledge.\n\n**Answer:**\n\"Capacitors, contactors, fan motors, relays and control boards. I test with a multimeter and capacitance meter and check wiring and voltage.\"\n\nTip: Capacitors fail often.",
"B",
"M",
null,
{
"f": [
"How do you test a capacitor?",
"Discharge it safely, then measure capacitance against its rating."
]
}
]
]);
