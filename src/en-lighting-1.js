// Lighting Designer / Illumination Engineer. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t, f:[fq,fa] }]
QB["en-lighting"] = (QB["en-lighting"] || []).concat([
[
"Role Overview",
"What does a lighting designer / illumination engineer do?",
"**Why they ask:** the role bridges art and engineering.\n\n**Answer:**\n\"I design how spaces are lit — figuring out the right light levels, fixture selection, layout, and controls to serve the task, the architecture, the energy code, and the people in the space. On the engineering side I run photometric calculations to prove the design meets criteria; on the design side I shape mood, hierarchy and visual comfort. It spans offices and schools to museums and streets, balancing performance, aesthetics, energy and budget.\"\n\nTip: Frame it as serving task, architecture, energy and people together.",
"B",
"M",
null,
{"t":1,"f":["Lighting designer vs electrical engineer?","The designer focuses on the lit effect and criteria; the EE handles circuiting and power — they coordinate closely."]}
],
[
"Light Units",
"Explain lumens, lux/footcandles, and candela.",
"**Why they ask:** the vocabulary of the trade.\n\n**Answer:**\n\"Lumens are the total light output of a source. Illuminance — how much lands on a surface — is measured in lux (metric) or footcandles (one footcandle is about 10.76 lux). Candela is luminous intensity, the light in a particular direction, which is what a fixture's photometric distribution describes. So a lamp emits lumens, the fixture aims them as a candela distribution, and I design to a target illuminance in lux or footcandles on the work plane.\"\n\nTip: Lumens out, candela aimed, lux/footcandles landing on the surface.",
"B",
"M",
null,
{"t":1,"f":["Roughly how many lux is one footcandle?","About 10.76 lux."]}
],
[
"Illuminance Targets",
"How do you decide the right light level for a space?",
"**Why they ask:** criteria-driven design.\n\n**Answer:**\n\"I start from the visual task and the recommended illuminance for it — the IES recommendations give target ranges by task and occupant age, since older eyes need more light. A corridor needs far less than a detailed-assembly workbench or an operating room. I consider the task difficulty, contrast, speed and accuracy needed, then set a target illuminance and uniformity, and design to hit it without over-lighting and wasting energy.\"\n\nTip: Match illuminance to the visual task per IES recommendations.",
"D",
"M",
null,
{"t":1,"f":["Why do older occupants need more light?","The aging eye lets in less light and loses contrast sensitivity."]}
],
[
"Color Temperature",
"What is correlated color temperature and how do you use it?",
"**Why they ask:** a core quality-of-light choice.\n\n**Answer:**\n\"CCT, in kelvin, describes the warmth or coolness of white light — around 2700K to 3000K is warm and inviting, 3500K neutral, 4000K and up cooler and crisper. I pick it for the space's purpose and feel: warm for hospitality and residential comfort, cooler for task-intensive or clinical environments. Consistency matters too — mismatched color temperatures across a space look like a mistake, so I coordinate CCT throughout.\"\n\nTip: Warm (2700-3000K) for comfort, cooler (4000K+) for task/clinical.",
"B",
"M",
null,
{"t":1,"f":["What CCT feels warm and residential?","Around 2700K to 3000K."]}
],
[
"Color Rendering",
"What is CRI, and what are its limits?",
"**Why they ask:** color quality beyond temperature.\n\n**Answer:**\n\"Color Rendering Index rates how accurately a light source shows colors compared to a reference, on a scale to 100. Higher is better — I'd want high CRI in retail, galleries, medical and anywhere color matters. But CRI is an average of a limited set of samples and can miss how a source renders saturated reds, so newer metrics like the IES TM-30 fidelity and gamut measures give a fuller picture. I use CRI as a baseline and lean on TM-30 for critical color work.\"\n\nTip: High CRI for color-critical spaces; TM-30 gives a fuller read.",
"D",
"S",
null,
{"f":["Why can CRI be misleading?","It's an average over a few samples and can overstate how well deep reds render."]}
],
[
"Photometric Calcs",
"Walk me through a photometric calculation.",
"**Why they ask:** the engineering backbone.\n\n**Answer:**\n\"I model the space in software, bring in the fixtures' photometric files — the IES files that describe their light distribution — set the room surfaces and reflectances, and the software computes the illuminance across a calculation grid. I check average level, uniformity, and point-by-point minimums against the criteria, plus glare. I also apply a light loss factor so the design still meets targets years later as lamps depreciate and surfaces get dirty, not just on day one.\"\n\nTip: Model with IES files and reflectances; check average, uniformity and LLF.",
"D",
"S",
null,
{"t":1,"f":["What is a light loss factor?","A derating for lamp depreciation and dirt so the design holds up over time, not just when new."]}
],
[
"IES Files",
"What's in a photometric (IES) file and why does it matter?",
"**Why they ask:** fundamental to accurate design.\n\n**Answer:**\n\"An IES file is the manufacturer's measured description of how a fixture distributes light — intensity in candela at every angle. It's what makes a calculation accurate, because two fixtures with the same lumens can throw light completely differently — a narrow spot versus a wide wash. I use the real photometric file for the specified product; swapping in a generic or a different fixture's file invalidates the calculation and can mean the installed result misses the criteria.\"\n\nTip: The IES file is the fixture's true light distribution — use the right one.",
"D",
"M",
null,
{"f":["Can two fixtures with equal lumens light a room differently?","Yes — distribution differs, so a spot and a wide wash give very different results."]}
],
[
"Glare",
"How do you control glare in a design?",
"**Why they ask:** visual comfort is central.\n\n**Answer:**\n\"Glare is excessive brightness or contrast that causes discomfort or disability. I control it by shielding sources and limiting the luminance in the field of view, using fixtures with good optics and cutoff, positioning them out of direct lines of sight, and watching reflections off screens and glossy surfaces. In offices I pay attention to the luminaire's high-angle brightness. Metrics like UGR help me evaluate it. Good lighting you don't notice as glare; you just see comfortably.\"\n\nTip: Shield sources, limit luminance in view, manage reflections.",
"D",
"M",
null,
{"t":1,"f":["What does UGR measure?","Unified Glare Rating — a predicted level of discomfort glare from the luminaires in view."]}
],
[
"Daylighting",
"How do you integrate daylight into a lighting design?",
"**Why they ask:** energy and occupant wellbeing.\n\n**Answer:**\n\"Daylight is free, high-quality light and good for occupants, so I design electric lighting to complement it, not fight it. I zone fixtures near windows separately and use daylight-responsive controls — dimming the electric light as daylight rises — to save energy while keeping levels steady. I also manage glare and heat from the sun with shading. The goal is a space that uses daylight when it's there and fills in seamlessly when it isn't.\"\n\nTip: Zone and dim electric light to daylight; manage glare and solar heat.",
"D",
"M",
null,
{"t":1,"f":["What control pairs with daylighting?","Daylight-responsive (photocell) dimming that reduces electric light as daylight increases."]}
],
[
"Energy Codes",
"How do energy codes shape your design?",
"**Why they ask:** compliance is mandatory.\n\n**Answer:**\n\"Energy codes like ASHRAE 90.1 and state codes such as California's Title 24 cap the lighting power you can install — a lighting power density budget in watts per square foot — and mandate controls like occupancy sensing, daylight response and automatic shutoff. LED technology makes hitting the power budgets easier than it used to be, but the controls requirements are substantial. I design to meet or beat the allowance and document compliance, because it's a legal requirement, not optional.\"\n\nTip: Meet the lighting power density budget and the mandatory controls.",
"D",
"S",
null,
{"t":1,"f":["What is lighting power density?","Installed lighting watts per unit floor area — the code's energy budget for lighting."]}
],
[
"Controls",
"What lighting controls do you specify and why?",
"**Why they ask:** controls are half of modern lighting.\n\n**Answer:**\n\"Occupancy and vacancy sensors so lights aren't on in empty rooms, daylight-responsive dimming near windows, time-based scheduling, task tuning to set appropriate levels, and dimming for flexibility and energy savings. Many are code-required. Networked and digital systems like DALI allow fixture-level control and scenes. I design controls that genuinely save energy and serve the users without being so complicated that occupants fight them or override them permanently.\"\n\nTip: Occupancy, daylight, scheduling and dimming — code-required and energy-saving.",
"D",
"M",
null,
{"f":["What is DALI?","A digital addressable lighting interface protocol for fixture-level control and feedback."]}
],
[
"Layers of Light",
"Explain ambient, task and accent lighting.",
"**Why they ask:** the design framework.\n\n**Answer:**\n\"Ambient is the general background illumination that lets you move around a space. Task lighting is focused light where detailed work happens — a desk, a counter. Accent lighting draws the eye to features, art or architecture for visual interest and hierarchy. A good design layers all three rather than blasting one uniform level everywhere; the interplay creates both function and atmosphere. I decide the balance based on the space's use and the feeling I'm after.\"\n\nTip: Layer ambient, task and accent — don't rely on one flat level.",
"B",
"M",
null,
{"f":["Why not just light everything uniformly?","It's flat and dull and wastes energy; layering gives function and visual interest."]}
],
[
"Fixture Selection",
"How do you select a luminaire for a project?",
"**Why they ask:** translating criteria to products.\n\n**Answer:**\n\"I match the photometric distribution to the job — a wide batwing for even office illuminance, a narrow spot for accent — then weigh efficacy in lumens per watt, color quality, glare control, dimming compatibility, the right ingress or damp rating for the environment, maintenance access, aesthetics, and budget. I also consider the manufacturer's reliability and warranty. The fixture has to deliver the lit result and the numbers, survive its environment, and be maintainable, not just look good in a catalog.\"\n\nTip: Match distribution to task, then efficacy, color, glare, rating and budget.",
"D",
"M",
null,
{"f":["Why does the fixture's IP rating matter?","It must suit the environment — wet, damp or dusty locations need the right ingress protection."]}
],
[
"LED Technology",
"What do you watch for when specifying LED lighting?",
"**Why they ask:** LEDs dominate but have pitfalls.\n\n**Answer:**\n\"Efficacy and the color quality and consistency — binning so fixtures match — plus the driver quality, which often fails before the LEDs do, and dimming compatibility to avoid flicker. I look at lumen maintenance, the L70 rating for how long before output drops to 70 percent, and thermal management, since heat kills LED life. Cheap LED products can flicker, shift color, or fail early, so I specify quality and verify the real performance data.\"\n\nTip: Color consistency, driver quality, dimming/flicker, and L70 lifetime.",
"D",
"S",
null,
{"t":1,"f":["What does L70 mean?","The hours until an LED's output falls to 70 percent of initial — a lumen-maintenance life metric."]}
],
[
"Flicker",
"Why does flicker matter and how do you avoid it?",
"**Why they ask:** a real health and quality issue.\n\n**Answer:**\n\"Flicker — rapid fluctuation in light output, often from cheap drivers or dimming incompatibility — can cause headaches, eyestrain, and even issues for sensitive people, and it ruins video on camera. I avoid it by specifying quality drivers with low flicker, confirming driver-and-dimmer compatibility, and checking flicker metrics. In spaces with cameras or vulnerable occupants I'm especially strict. Even when flicker isn't consciously visible, it can still affect people, so I treat it as a real criterion.\"\n\nTip: Low-flicker drivers and verified dimmer compatibility.",
"D",
"M",
null,
{"f":["Where is flicker especially unacceptable?","Spaces with video/cameras and for sensitive occupants like some with neurological conditions."]}
],
[
"Emergency Lighting",
"What do you need to know about emergency and egress lighting?",
"**Why they ask:** life-safety code compliance.\n\n**Answer:**\n\"Egress paths and exits need emergency lighting that comes on when normal power fails, meeting minimum illuminance along the path and at exits, with the required duration from a battery or generator, plus illuminated exit signs. The codes specify minimum levels and uniformity ratios along the egress route. I design and coordinate it as a code requirement, test provisions included, because when the power drops, people have to be able to see their way out safely.\"\n\nTip: Code-minimum illuminance on egress paths, backed up on power failure.",
"D",
"S",
null,
{"t":1,"f":["What triggers emergency lighting?","Loss of normal power — it must illuminate the egress path automatically."]}
]
]);
