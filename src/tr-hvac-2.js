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
