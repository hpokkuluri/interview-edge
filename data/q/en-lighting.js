// en-lighting — generated from src/en-lighting-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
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

// Lighting Designer / Illumination Engineer — part 2
QB["en-lighting"] = (QB["en-lighting"] || []).concat([
[
"Uniformity",
"Why does uniformity matter, not just average light level?",
"**Why they ask:** a common design oversight.\n\n**Answer:**\n\"Average illuminance can meet the target while the space has bright pools and dark gaps that cause visual discomfort and adaptation problems as eyes adjust moving between them. So I design to a uniformity ratio — max-to-min or average-to-min — appropriate to the task. A workspace needs fairly even light; a dramatic lobby can have more variation on purpose. Hitting the average but failing uniformity is a classic way a design looks and performs poorly despite the numbers.\"\n\nTip: Hit the uniformity ratio, not just the average footcandles.",
"D",
"M",
null,
{"f":["What does a poor uniformity ratio cause?","Uncomfortable bright and dark patches and constant eye re-adaptation."]}
],
[
"Light Trespass",
"How do you prevent light pollution and trespass in exterior design?",
"**Why they ask:** responsible outdoor lighting.\n\n**Answer:**\n\"I use full-cutoff or shielded fixtures that put light down where it's needed, not up into the sky or across property lines, choose appropriate mounting heights and aiming, and keep levels no higher than required. Dark-sky principles and many ordinances limit uplight, glare and trespass onto neighbors. Warmer color temperatures outdoors also reduce sky glow impact. The aim is to light the task — a road, a lot, a facade — without spilling light where it harms neighbors or the night sky.\"\n\nTip: Shielded/full-cutoff fixtures, right levels, minimal uplight and spill.",
"D",
"M",
null,
{"t":1,"f":["What is light trespass?","Unwanted light spilling beyond the target area, such as onto a neighboring property."]}
],
[
"Roadway Lighting",
"What's different about designing roadway or area lighting?",
"**Why they ask:** a distinct application with its own criteria.\n\n**Answer:**\n\"Roadway design often targets luminance — how bright the pavement appears to a driver — as much as illuminance, along with uniformity and glare control for safe visibility at speed. I follow the roadway lighting recommendations by road classification, consider pole spacing and height, pavement reflectance, and increasingly adaptive controls that dim late at night. Safety-critical visibility, uniformity to avoid dark patches between poles, and glare control for drivers drive the design.\"\n\nTip: Roadways care about pavement luminance, uniformity and driver glare.",
"D",
"S",
null,
{"f":["Why target luminance on roadways, not just illuminance?","It reflects what the driver actually perceives off the pavement at distance."]}
],
[
"Circadian/HCL",
"What is human-centric or circadian lighting?",
"**Why they ask:** a growing, sometimes over-hyped topic.\n\n**Answer:**\n\"It's designing light — intensity, spectrum and timing — to support people's circadian rhythms, for example cooler, brighter light during the day and warmer, dimmer in the evening, using tunable-white fixtures. There's real science that light affects alertness and sleep, especially in settings like healthcare and schools. I apply it where it genuinely helps and is evidence-supported, and I'm honest that it's an evolving field, not a magic cure — I avoid overselling it beyond what the research supports.\"\n\nTip: Tune spectrum and timing to circadian needs — evidence-based, not hype.",
"D",
"S",
null,
{"f":["What fixture capability enables circadian lighting?","Tunable-white fixtures that shift color temperature and intensity through the day."]}
],
[
"Reflectances",
"Why do room surface reflectances matter in your calculations?",
"**Why they ask:** often-missed accuracy factor.\n\n**Answer:**\n\"Light bounces off ceilings, walls and floors, so their reflectance strongly affects how much usable light ends up on the task and how bright the space feels. A dark room eats light and needs more fixtures or power than a light-colored one to hit the same level. I set realistic reflectances in the model and coordinate with the interior finishes, because a design calculated on bright surfaces will underperform if the room is actually finished in dark materials.\"\n\nTip: Surface reflectances change usable light — model them realistically.",
"D",
"M",
null,
{"f":["What happens if finishes are darker than assumed?","The installed space will be dimmer than the calculation predicted."]}
],
[
"Maintenance Factor",
"How do you design for the whole maintenance cycle, not just day one?",
"**Why they ask:** real-world performance over time.\n\n**Answer:**\n\"Light output drops as sources depreciate and dirt builds on fixtures and surfaces, so I apply a light loss factor and design so the level is still acceptable at the end of the maintenance cycle — meaning it's a bit higher than target when new. I also think about relamping access and group-replacement strategy. Designing only for initial output means the space falls below criteria within a couple of years, which is a classic rookie mistake.\"\n\nTip: Design to the maintained level using an LLF, not the day-one level.",
"D",
"S",
null,
{"f":["Why design above target when new?","So depreciation and dirt still leave the space at or above the required level later."]}
],
[
"Retail Lighting",
"How does lighting design differ for retail?",
"**Why they ask:** application-specific knowledge.\n\n**Answer:**\n\"Retail is about making merchandise look its best and guiding the shopper. I use high color rendering so products' colors are true, accent lighting and contrast to highlight displays and create visual draw, and a layered scheme that establishes hierarchy from entrance to feature walls. Energy codes still apply, so I balance drama with efficiency. The lighting directly affects sales and brand feel, so it's as much merchandising as engineering here.\"\n\nTip: High CRI and accent contrast to sell product and guide the eye.",
"D",
"M",
null,
{"f":["Why is high CRI important in retail?","So merchandise colors look accurate and appealing to shoppers."]}
],
[
"Healthcare Lighting",
"What's special about lighting a healthcare space?",
"**Why they ask:** demanding, code-heavy application.\n\n**Answer:**\n\"Healthcare needs high light levels and color accuracy for clinical tasks, patient comfort and rest in rooms, infection-control-friendly sealed fixtures, and often tunable or circadian approaches to support patients and staff. Exam and procedure areas have strict illuminance needs, while patient rooms balance clinical function with a calming, controllable environment. It's a place where getting color rendering, glare and controls right genuinely affects care and wellbeing, so the criteria are strict.\"\n\nTip: High levels and CRI for clinical tasks; comfort and control for patients.",
"D",
"S",
null,
{"f":["Why consider circadian lighting in healthcare?","It can support patient recovery and staff alertness on long shifts."]}
],
[
"Sustainability",
"Beyond energy code, how do you make a design sustainable?",
"**Why they ask:** holistic environmental thinking.\n\n**Answer:**\n\"I minimize connected load and lean on controls and daylight to cut energy in use, specify durable, serviceable, long-life products to reduce waste and replacements, consider embodied impacts and recyclability and proper disposal, and avoid over-lighting. Designing for maintainability and future adaptability — like controls that can be reprogrammed as use changes — extends useful life. Sustainability is using the least light, energy and material to achieve a genuinely good result, then making it last.\"\n\nTip: Cut load and hours, specify durable gear, avoid over-lighting.",
"D",
"M",
null,
{"f":["How do controls improve sustainability?","They cut operating hours and energy by matching light to actual occupancy and daylight."]}
],
[
"Commissioning",
"Why is lighting controls commissioning important?",
"**Why they ask:** designs fail if not set up right.\n\n**Answer:**\n\"A great controls design is worthless if it's installed and never properly set up — sensors mis-aimed, time delays wrong, daylight dimming not calibrated, so occupants get frustrated and defeat it. Commissioning verifies and tunes the controls to work as intended, and energy codes often require functional testing. I stay involved through commissioning because that's where energy savings and user satisfaction are actually realized or lost. Many 'bad controls' are really uncommissioned controls.\"\n\nTip: Commissioning tunes controls to actually deliver the savings and comfort.",
"D",
"S",
null,
{"t":1,"f":["What often goes wrong with uncommissioned controls?","Mis-set sensors and delays frustrate users, who then override or disable them."]}
],
[
"Mockups",
"When and why do you use lighting mockups?",
"**Why they ask:** validating before full install.\n\n**Answer:**\n\"For important or uncertain spaces I build a mockup — a sample of the actual fixtures in the real conditions — to verify the look, color, glare and levels before committing to hundreds of units. It catches issues calculations can't fully predict, like how a finish actually reflects or whether a fixture glares in person, and it aligns the client's expectations. It's cheaper to fix a selection at mockup than after the whole building is installed.\"\n\nTip: Mock up critical spaces to verify look and performance before full buy.",
"D",
"M",
null,
{"f":["What does a mockup catch that a calc can't?","Real-world appearance, glare, color and finish interactions you can't fully model."]}
],
[
"Coordination",
"How do you coordinate lighting with other trades?",
"**Why they ask:** real projects are multi-disciplinary.\n\n**Answer:**\n\"I coordinate with the architect on ceilings and the design intent, the electrical engineer on circuiting and controls wiring, mechanical on ceiling space and diffuser conflicts, structure on mounting, and the interior designer on finishes and fixture aesthetics. Clashes — a light where a duct or sprinkler wants to be — get resolved in coordination, often in a BIM model. Lighting touches every ceiling, so proactive coordination prevents field conflicts and change orders.\"\n\nTip: Coordinate ceilings and controls with architect, EE, mechanical and interiors.",
"B",
"M",
null,
{"f":["A common ceiling conflict for lighting?","A fixture location colliding with a duct, sprinkler head or structural member."]}
],
[
"Dimming Compatibility",
"Why is dimming compatibility a frequent problem, and how do you prevent it?",
"**Why they ask:** a notorious source of callbacks.\n\n**Answer:**\n\"Not every dimmer works with every LED driver — mismatches cause flicker, buzzing, limited dimming range, or dropout at low levels. I prevent it by checking the manufacturer's compatibility lists, matching the control protocol — forward/reverse phase, 0-10V, or DALI — to the driver, and specifying them as a coordinated system rather than mixing parts and hoping. Where it's critical I verify in a mockup. Treating the dimmer and driver as a matched pair avoids most dimming complaints.\"\n\nTip: Match dimmer protocol to driver and use compatibility lists.",
"D",
"M",
null,
{"f":["Name a dimming control protocol.","0-10V, phase dimming (forward/reverse), or DALI."]}
],
[
"Specifications",
"What goes into a lighting specification and schedule?",
"**Why they ask:** deliverables matter.\n\n**Answer:**\n\"The fixture schedule lists each type with the lamp/LED details, lumens, wattage, CCT, CRI, voltage, dimming, mounting, finish and the specified manufacturer and model with acceptable substitutions. The specification sets quality, performance and submittal requirements. Clear, complete documents mean I get what I designed — contractors bid and buy accurately and I can review submittals against real criteria. Vague specs invite cheap substitutions that undermine the design's performance and look.\"\n\nTip: A precise schedule and spec prevent cheap substitutions.",
"B",
"M",
null,
{"f":["Why specify acceptable substitutions explicitly?","To control quality while allowing competitive bidding — not just any product qualifies."]}
],
[
"Submittal Review",
"How do you review a contractor's fixture submittals?",
"**Why they ask:** protecting the design in construction.\n\n**Answer:**\n\"I check each proposed product against the specified performance — lumens, distribution, CCT, CRI, dimming, finish, ratings — not just that it's roughly similar. A substitution that's cheaper but has worse optics or color, or won't dim with the specified control, gets rejected or flagged. This is where a design is quietly degraded if no one checks, so I review carefully and hold the line on the criteria that actually matter to the result.\"\n\nTip: Verify substitutions against real performance, not just appearance.",
"D",
"M",
null,
{"f":["Why scrutinize 'equal' substitutions?","An 'or-equal' is often not equal in optics, color or dimming, degrading the design."]}
],
[
"Budget Trade-offs",
"The lighting budget gets cut. How do you respond?",
"**Why they ask:** real-world prioritization.\n\n**Answer:**\n\"I protect what matters most — the spaces and effects that define the project and the criteria that affect function and code — and find savings in less critical areas: simpler fixtures in back-of-house, value-engineered products that still meet the real requirements, or reduced accent where it's decorative. I give the client clear options with the trade-offs rather than quietly degrading everything evenly. The goal is to preserve the design's impact and compliance while hitting the number.\"\n\nTip: Protect the signature spaces and code; value-engineer the rest with clear options.",
"D",
"M",
null,
{"t":1,"f":["Where do you look for savings first?","Back-of-house and decorative accent, not the function- or code-critical areas."]}
],
[
"Measurement",
"How do you verify a finished installation meets the design?",
"**Why they ask:** closing the loop.\n\n**Answer:**\n\"I use a calibrated light meter to measure illuminance at points across the space and compare to the design grid and criteria, check uniformity, and visually assess glare, color consistency and the overall effect. I allow for the fact that a brand-new install reads higher than the maintained design level. Where readings fall short I investigate — wrong fixtures, dirty or mis-aimed units, finishes, or a controls setting — and get it corrected.\"\n\nTip: Measure illuminance against the grid with a calibrated meter, allow for new-vs-maintained.",
"D",
"M",
null,
{"f":["Why might a new install read higher than target?","It hasn't depreciated yet; the design target is the maintained, not initial, level."]}
],
[
"Why This Role",
"Why do you want to be a lighting designer?",
"**Why they ask:** motivation and fit.\n\n**Answer:**\n\"I love that lighting is where technical engineering meets human experience — the same space feels completely different well-lit versus badly lit, and I get to shape that with real calculation behind it. Balancing performance, energy, code and beauty is a satisfying puzzle, and the result is something people experience every day, usually without realizing why a space just feels right. That blend of science, art and impact on people is exactly what draws me.\"\n\nTip: Tie the science-plus-art blend to the everyday human experience of space.",
"B",
"M",
null,
{"f":["What's the mark of great lighting?","People feel comfortable and the space works without ever noticing the lighting itself."]}
]
]);

// Lighting Designer / Illumination Engineer — part 3 (to reach 50+)
QB["en-lighting"] = (QB["en-lighting"] || []).concat([
[
"Beam Angle",
"What's the difference between beam angle and field angle in accent lighting?",
"**Why they ask:** precise accent control.\n\n**Answer:**\n\"Beam angle is where the intensity is at least half its peak — the bright core — and field angle is the wider cone out to about ten percent, the usable spread including the soft edge. For accenting, a narrow beam concentrates light on a small object like a sculpture, while a wider beam covers a larger display. I pick the beam spread to match the target so the accent is crisp and intentional rather than spilling onto surrounding walls.\"\n\nTip: Beam = the bright core (50%); field = the usable spread (10%).",
"D",
"M",
null,
{"f":["Which beam for a small accented object?","A narrow spot to concentrate light and avoid spill."]}
],
[
"Wall Wash vs Graze",
"When do you wall wash versus wall graze?",
"**Why they ask:** a key architectural technique.\n\n**Answer:**\n\"Wall washing places fixtures far enough off the wall to light it evenly top to bottom — great for a smooth surface, artwork, or making a space feel bigger and brighter. Wall grazing puts them close to the wall so light skims across it, dramatizing texture like stone or brick by throwing shadows. So I wash a flat wall I want even and open, and graze a textured one I want to emphasize. The offset distance is the main lever.\"\n\nTip: Wash flat surfaces evenly; graze to dramatize texture.",
"D",
"M",
null,
{"f":["Which technique emphasizes a brick wall's texture?","Grazing — skimming light across it to cast shadows."]}
],
[
"Museum Lighting",
"What's special about lighting art and museum spaces?",
"**Why they ask:** conservation plus presentation.\n\n**Answer:**\n\"Two tensions: showing the work beautifully with high color rendering and careful accenting, while protecting it from light damage. Sensitive materials like works on paper and textiles have low illuminance limits and total-exposure budgets, and UV and infrared must be controlled — LEDs help since they emit little UV. I balance conservation limits with visibility, use adjustable accent optics and dimming, and work with conservators on exposure. It's precision accent lighting under strict preservation constraints.\"\n\nTip: High CRI and careful accent, but respect conservation exposure limits.",
"D",
"S",
null,
{"t":1,"f":["Why limit light on paper or textiles?","Light causes cumulative, irreversible fading and damage to sensitive materials."]}
],
[
"Sports Lighting",
"What drives the design of sports and field lighting?",
"**Why they ask:** a demanding specialty.\n\n**Answer:**\n\"High illuminance with tight uniformity so there are no dark spots on the field, strict glare control for players and spectators and so it doesn't blind someone tracking a fast ball, and increasingly broadcast requirements for camera levels and vertical illuminance. I deal with tall poles, aiming, and spill and light trespass onto neighbors. The level depends on the sport and the level of play — recreational to televised professional are very different criteria.\"\n\nTip: High level, tight uniformity, glare and spill control, plus broadcast needs.",
"D",
"S",
null,
{"f":["Why does vertical illuminance matter for sports?","It's needed to light players and the ball for visibility and television cameras."]}
],
[
"Office/Screen",
"How do you light offices to avoid screen reflections and eye strain?",
"**Why they ask:** the most common workplace complaint.\n\n**Answer:**\n\"I control luminaire brightness at high angles so fixtures don't reflect off monitors, aim for comfortable, fairly uniform ambient levels with task lighting where needed, and manage daylight glare with shading. Appropriate levels for screen-based work are moderate, not blasting, with low glare. Direct/indirect fixtures that bounce light off the ceiling reduce harsh reflections. The goal is comfortable visibility for both paper and screens without veiling reflections or glare.\"\n\nTip: Limit high-angle luminance; moderate, low-glare levels for screen work.",
"D",
"M",
null,
{"f":["What causes veiling reflections on a monitor?","Bright fixtures or windows reflecting off the screen into the viewer's eyes."]}
],
[
"Facade/Landscape",
"What do you consider in exterior facade and landscape lighting?",
"**Why they ask:** aesthetic exterior work with constraints.\n\n**Answer:**\n\"I shape the building's or landscape's nighttime appearance — grazing or washing facades, uplighting trees, lighting paths for safety — while controlling glare, spill and uplight per dark-sky and ordinance limits. Weather-rated fixtures, proper aiming hidden from view, color temperature that flatters the materials, and controls like photocells and timers all matter. It's where drama meets responsibility: a striking effect that doesn't pollute the sky or trespass onto neighbors.\"\n\nTip: Shape the night view with weather-rated gear, minimal spill and uplight.",
"B",
"M",
null,
{"f":["What controls suit exterior lighting?","Photocells and time clocks (often astronomical) to switch with daylight and schedule."]}
],
[
"Mounting Height",
"How does mounting height affect an area lighting layout?",
"**Why they ask:** fundamental exterior trade-off.\n\n**Answer:**\n\"Higher poles cover more area per fixture with better uniformity and fewer poles, but they can increase glare and spill and are more costly structurally. Lower mounting is more human-scaled and controls spill but needs more fixtures for the same coverage. I balance pole height, spacing and the fixtures' distribution to hit the illuminance and uniformity with good glare control, matched to the site — a parking lot differs from a pedestrian plaza.\"\n\nTip: Higher poles = fewer units, more uniformity, but watch glare and cost.",
"D",
"M",
null,
{"f":["Downside of very tall poles?","More glare and spill potential, higher structural cost."]}
],
[
"Distribution Types",
"What do roadway/area distribution types (Type I–V) mean?",
"**Why they ask:** area-fixture selection.\n\n**Answer:**\n\"They classify how a luminaire spreads light. Type V is symmetric, circular or square, good for a pole in the center of an area. Types II and III throw light forward and to the sides along roads and lot perimeters. Type I is a narrow two-way pattern for paths. I choose the type so fixtures at their locations give even coverage to the target without spilling off-site — picking the wrong type leaves dark gaps or wastes light past the property.\"\n\nTip: Type V symmetric for open areas; II/III for roadside throw.",
"D",
"M",
null,
{"f":["Which type suits a perimeter pole lighting inward?","A forward-throw type like II or III to push light onto the area, not behind."]}
],
[
"Track Lighting",
"When is track lighting the right choice?",
"**Why they ask:** application fit.\n\n**Answer:**\n\"Track shines where flexibility matters — galleries, retail, display areas where what's highlighted changes. You can add, move and re-aim heads with different beam spreads without rewiring, which is perfect for rotating exhibits or merchandising. The trade-off is a more visible, less architectural look than recessed fixtures. So I use it where the ability to reconfigure accents frequently outweighs wanting a clean, hidden ceiling.\"\n\nTip: Track = reconfigurable accenting for changing displays.",
"B",
"M",
null,
{"f":["Track's main advantage?","Heads can be added, moved and re-aimed without rewiring as displays change."]}
],
[
"Cove/Indirect",
"What role does cove and indirect lighting play?",
"**Why they ask:** architectural softening technique.\n\n**Answer:**\n\"Indirect lighting bounces off ceilings or walls to create soft, low-glare, uniform ambient light and can visually lift a ceiling or define architecture with a glow from a cove. It's flattering and comfortable but less efficient than direct light since it loses some output to the surface, so I combine it with task or accent light for the actual work. It's a tool for atmosphere and comfort more than for delivering high task levels alone.\"\n\nTip: Indirect/cove gives soft, comfortable glow — pair with task/accent.",
"B",
"M",
null,
{"f":["Why is indirect lighting less efficient?","Light is lost bouncing off the ceiling or wall before reaching the space."]}
],
[
"LPD Compliance Paths",
"How do you demonstrate lighting power compliance with the energy code?",
"**Why they ask:** practical code execution.\n\n**Answer:**\n\"Codes typically offer a building-area method — one allowance per square foot for the whole building type — or a more detailed space-by-space method giving each room type its own allowance, which usually yields a more generous, tailored budget. I tally the installed watts and show they're under the allowance, document the mandatory controls, and often the space-by-space method is worth the extra work on complex buildings. LED efficacy makes the power budget achievable; the controls documentation is the heavier lift.\"\n\nTip: Building-area vs space-by-space method; prove watts under the allowance.",
"D",
"S",
null,
{"f":["Why use the space-by-space method?","It tailors the allowance by room type, usually giving more usable budget on complex buildings."]}
],
[
"Voltage Drop",
"When does voltage drop matter in lighting, especially low-voltage?",
"**Why they ask:** a real installation failure mode.\n\n**Answer:**\n\"On long runs, especially low-voltage systems like 12V landscape or some LED tape, voltage drops over the wire so fixtures at the far end get dimmer or shift color. I size conductors for the load and distance, keep runs within limits, or use higher-voltage distribution and local drivers to avoid it. Ignoring it gives a client an install where half the path lights are noticeably dim — a classic avoidable callback on low-voltage work.\"\n\nTip: Size wire for load and distance; low-voltage runs are most vulnerable.",
"D",
"M",
null,
{"f":["What's a symptom of excessive voltage drop?","Fixtures at the end of a run are dimmer or color-shifted."]}
],
[
"Group Relamping",
"What is a group relamping strategy and why consider it?",
"**Why they ask:** lifecycle and maintenance economics.\n\n**Answer:**\n\"Group relamping replaces all sources at once near the end of their rated life rather than one at a time as each fails. It cuts labor cost per unit, especially for hard-to-access fixtures, keeps light levels and color consistent across the space, and avoids a patchwork of old and new. With long-life LEDs this is less frequent, but for high-mount or large installations it's still smart planning. I factor maintenance access and strategy into the design, not just day-one performance.\"\n\nTip: Replace in groups to cut labor and keep levels/color consistent.",
"D",
"M",
null,
{"f":["Why not just spot-replace failures?","High per-trip labor and a patchwork of mismatched age and color across the space."]}
],
[
"Tunable vs Color-Changing",
"What's the difference between tunable white and RGBW color-changing fixtures?",
"**Why they ask:** product capability clarity.\n\n**Answer:**\n\"Tunable white adjusts the shade of white — warm to cool CCT — for circadian support or mood while keeping good color rendering. RGBW adds red, green and blue to produce saturated colors for dramatic or themed effects, like a facade or entertainment. They serve different goals: tunable white for human-centric quality white light, color-changing for spectacle. I specify tunable white for workplaces and healthcare, and color-changing where dynamic color is the point.\"\n\nTip: Tunable white = warm/cool quality white; RGBW = saturated color effects.",
"D",
"M",
null,
{"f":["Which would you use in a healthcare patient room?","Tunable white, for circadian-supportive quality white light."]}
],
[
"Luminaire Efficacy",
"Why do you compare luminaire efficacy, not just lamp efficacy?",
"**Why they ask:** accurate efficiency evaluation.\n\n**Answer:**\n\"A bare source's efficacy in lumens per watt isn't what reaches the space — the fixture's optics, housing and driver lose some of it, so luminaire efficacy, the delivered lumens per watt of the whole fixture, is the honest comparison. Two products with the same LED chip can differ a lot once you account for optical and thermal losses. I evaluate the fixture as a system against the energy budget, because that's what actually determines installed performance and compliance.\"\n\nTip: Judge the whole fixture's delivered lumens per watt, not the raw chip.",
"D",
"S",
null,
{"f":["Where are the losses between source and luminaire output?","Optics, housing, thermal derating and driver inefficiency."]}
],
[
"Handling Complaints",
"Occupants say a finished space is too dim or glary. How do you respond?",
"**Why they ask:** real post-occupancy problem-solving.\n\n**Answer:**\n\"I take it seriously and investigate rather than defend. I measure the actual levels against the design, check whether the right fixtures and lamps were installed, whether controls are set correctly, and whether finishes or furniture differ from assumptions. 'Too glary' might be a fixture choice or aiming; 'too dim' might be dimming set low, a substitution, or dark finishes. I diagnose the real cause and propose a targeted fix — often it's a controls or commissioning issue, not the design.\"\n\nTip: Measure and diagnose the real cause before changing anything.",
"D",
"M",
null,
{"t":1,"f":["A frequent hidden cause of 'too dim'?","Dimming or controls set too low, or a cheaper substituted fixture."]}
],
[
"Accessibility/Low Vision",
"How does lighting support people with low vision or visual needs?",
"**Why they ask:** inclusive design.\n\n**Answer:**\n\"People with low vision generally need more light, higher contrast, and good uniformity without glare, which is disabling for them. I provide higher illuminance where appropriate, emphasize contrast on key surfaces like stair nosings and signage, minimize glare and harsh shadows, and ensure consistent levels so there aren't dark adaptation traps. Lighting is a real accessibility factor, not just aesthetics, so I design with the range of occupants' visual abilities in mind.\"\n\nTip: More light, higher contrast, strong uniformity, low glare.",
"D",
"M",
null,
{"f":["Why is glare especially harmful for low-vision users?","It's disabling, washing out their already-reduced ability to see contrast and detail."]}
]
]);
