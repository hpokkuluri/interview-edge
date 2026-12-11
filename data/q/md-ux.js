// md-ux — generated from src/md-ux-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// UX / Product Designer. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["md-ux"] = (QB["md-ux"] || []).concat([
["Role", "What does a UX / product designer do?", "**Why they ask:** the opening question.\n\n**Answer:**\n\"I design digital products so they're useful, usable, and enjoyable. That means understanding users and their problems through research, defining the experience and information architecture, creating wireframes and prototypes, designing the interface, and testing and iterating with real users. I work closely with product managers and engineers to ship designs that solve real user needs and business goals. The job isn't making things pretty — it's solving problems: understanding what users actually need, designing a flow that works for them, and validating it, so the product is something people can use easily and want to use.\"\n\nTip: Solve user problems through research, design, and testing — not just visuals.", "B", "M", null, {"t":1,"f":["What's the difference between UX and UI?","UX is the overall experience — research, flows, structure, usability; UI is the visual interface layer — layout, components, visual design. UX designers often do both, but UX is broader than UI."]}],
["Process", "Walk me through your design process.", "**Why they ask:** process shows how you think.\n\n**Answer:**\n\"I start by understanding the problem — the user need and the business goal — through research and talking to stakeholders, because designing the wrong thing beautifully is still failure. Then I define the problem clearly, explore solutions broadly (sketches, flows) before narrowing, build wireframes and prototypes, and test with users to validate and iterate. I design the detailed UI, hand off to engineering with clear specs, and stay involved through build. It's iterative, not linear — I expect to learn and revise. Grounding design in real user understanding and validating with testing, rather than assuming, is what makes the process reliable.\"\n\nTip: Understand → define → explore → prototype → test → iterate; ground it in research.", "D", "S", null, {"t":1,"f":["Why explore broadly before narrowing?","Jumping to the first solution misses better ones; diverging to explore many options, then converging on the strongest, produces better design than committing early to one idea."]}],
["Research", "How do you do user research?", "**Why they ask:** research grounds good UX.\n\n**Answer:**\n\"I use the right method for the question — interviews and contextual observation to understand needs and behaviors deeply, surveys for scale, usability testing to find problems in a design, and analytics to see what users actually do. I focus on behavior and underlying needs, not just what people say they want, since those differ. I synthesize findings into insights, personas, or journey maps that guide design decisions. Research keeps design grounded in reality rather than my assumptions or the loudest stakeholder's opinion. Even lightweight research beats guessing, so I advocate for it and make it practical within project constraints.\"\n\nTip: Match method to question; focus on behavior and needs; synthesize into actionable insight.", "D", "S", null, {"t":1,"f":["Why watch what users do, not just what they say?","People misreport their behavior and can't always articulate needs; observing actual use reveals real problems and needs that stated preferences miss or contradict."]}],
["Testing", "How do you run usability testing?", "**Why they ask:** testing validates designs.\n\n**Answer:**\n\"I give representative users realistic tasks on a prototype or product and observe where they struggle, get confused, or fail, without leading them. Even five users surface most major usability issues, so it doesn't have to be elaborate. I watch behavior and listen to their thinking, identify the patterns of problems, and prioritize fixes. Testing reveals the gap between how I think a design works and how real people experience it — and that gap is always bigger than you expect. I'd rather find problems in testing than after launch, so I test early and often, even informally.\"\n\nTip: Realistic tasks, representative users, observe don't lead; even 5 users find most issues.", "D", "M", null, {"f":["Why does testing with ~5 users work?","Research shows a handful of users uncovers the majority of serious usability problems; beyond that you hit diminishing returns, so small, frequent tests are efficient and effective."]}],
["Skills", "How do you design for accessibility?", "**Why they ask:** accessibility is essential and often required.\n\n**Answer:**\n\"I design so people with disabilities can use the product — sufficient color contrast, not relying on color alone, keyboard navigation, screen-reader support with proper semantics and labels, readable text, clear focus states, and accessible forms. I follow WCAG guidelines and consider accessibility from the start rather than bolting it on. Accessible design is a legal requirement in many contexts and the right thing to do, and it usually improves usability for everyone (clear contrast, good structure). Building it in from the beginning is far easier than retrofitting, so I treat it as a core part of good design, not an afterthought.\"\n\nTip: WCAG — contrast, keyboard, screen readers, semantics; design it in from the start.", "D", "S", null, {"f":["Why does accessibility help all users?","Features like good contrast, clear structure, and keyboard support improve usability for everyone — in bright sun, with a broken mouse, or just under stress — not only users with disabilities."]}],
["Skills", "What are design systems and why do they matter?", "**Why they ask:** design systems are standard in product work.\n\n**Answer:**\n\"A design system is a shared library of reusable components, patterns, and guidelines — buttons, forms, colors, typography, spacing — with the rules for using them. It matters because it keeps the product consistent, speeds up design and development (reuse instead of reinventing), and makes collaboration between designers and engineers smoother since everyone uses the same building blocks. I design within and contribute to design systems, balancing consistency with the need to solve novel problems. A good design system is a force multiplier — it frees designers to focus on harder problems instead of re-designing a dropdown, while ensuring a coherent experience.\"\n\nTip: Reusable components + guidelines → consistency, speed, and designer-engineer alignment.", "D", "M", null, {"f":["When would you design outside the system?","When a genuinely new problem isn't served by existing patterns — then you solve it well and consider contributing the new pattern back, rather than forcing a poor fit."]}],
["Collaboration", "How do you work with product managers and engineers?", "**Why they ask:** design is a team sport.\n\n**Answer:**\n\"I partner closely with PMs on the problem and priorities and with engineers on feasibility and implementation — involving engineering early so I'm not designing things that are impractical or hugely expensive to build. I communicate the why behind design decisions, provide clear specs and handoff, and stay available through the build to answer questions and handle trade-offs. I listen to their constraints and ideas; good solutions often come from the collaboration. Design doesn't happen in a silo — shipping great experiences requires tight, respectful collaboration across the triad, and I see engineers and PMs as partners, not just recipients of my designs.\"\n\nTip: Partner with PM on problem/priority and engineering on feasibility; involve them early.", "D", "M", null, {"f":["Why involve engineers early?","To catch feasibility and cost issues before investing in designs that can't ship practically, and because engineers often suggest better or simpler solutions you'd miss designing alone."]}],
["Scenario", "A stakeholder wants a design change you think hurts the user experience. How do you handle it?", "**Why they ask:** navigating opinions vs. evidence.\n\n**Answer:**\n\"I'd seek to understand their underlying goal or concern first — often there's a real need behind the specific request that I can solve better. Then I'd make the case with evidence: user research, usability principles, or a quick test, rather than just asserting my opinion versus theirs. If I can, I'll test both and let data decide. I pick my battles — not every point is worth fighting — and if they still want it after I've made the case, I may defer, since they may have context I lack. Advocating for users with evidence, while staying collaborative and humble, is the balance.\"\n\nTip: Understand the real goal, make the case with evidence/testing, pick battles, stay collaborative.", "D", "S", null, {"f":["Why use evidence rather than just your opinion?","Opinion-versus-opinion stalemates get resolved by hierarchy, not quality; research, principles, or a quick test move the discussion to what actually serves users, which is more persuasive and correct."]}],
["Skills", "How do you balance user needs with business goals?", "**Why they ask:** product design serves both.\n\n**Answer:**\n\"Great product design finds the overlap — solutions that genuinely help users and achieve the business goal, because long-term they reinforce each other (happy users drive the business). When they seem to conflict — say a revenue tactic that annoys users — I look for a way to meet the business need without harming the experience, and I'm honest about trade-offs and their long-term cost (dark patterns win short-term and lose trust). I keep the user's interest represented in product decisions while respecting that the business must succeed. Framing it as 'how do we serve both' rather than user-versus-business usually finds a better answer.\"\n\nTip: Find the overlap; avoid dark patterns; represent the user while respecting business needs.", "D", "M", null, {"f":["What's a dark pattern and why avoid it?","A design that tricks users into actions against their interest (hidden costs, hard-to-cancel) — it may boost a metric short-term but erodes trust and brand, costing more long-term."]}],
["Behavioral", "Tell me about a design project you're proud of.", "**Why they ask:** real work and impact.\n\n**Answer (example):**\n\"I redesigned a flow with a high drop-off rate. I researched where and why users were abandoning it, found the process was confusing and asked for too much too soon, redesigned it to be simpler and progressive, prototyped and tested with users to validate, and worked with engineering to ship it. Completion rate improved significantly. I'm proud because it was grounded in real user research, validated by testing rather than assumption, and delivered measurable impact — solving an actual user problem that also helped the business.\"\n\nTip: Show research-grounded, tested design with measurable user and business impact.", "D", "M", null, {"f":["How did you know the redesign worked?","The measured completion rate improved, and usability testing beforehand validated the new flow — evidence, not just that it looked better, confirmed it solved the problem."]}],
["Skills", "How do you give and receive design critique?", "**Why they ask:** critique is central to design craft.\n\n**Answer:**\n\"I give critique focused on the design against its goals and the user, not the person — specific, constructive, and asking about intent rather than just declaring preferences. Receiving it, I stay open and non-defensive, separate my ego from the work, and treat feedback as data to make the design better, probing for the underlying issue behind a comment. Good critique culture makes designs stronger, so I create safety for honest feedback. The best designers actively seek critique early and often rather than protecting their work, because the goal is the best outcome for users, not being right.\"\n\nTip: Critique the work against goals (not the person); receive it openly as data to improve.", "D", "M", null, {"f":["Why separate your ego from the work?","Design improves through feedback; taking critique personally makes you defensive and protects weak solutions — detachment lets you use feedback to reach the best outcome for users."]}],
["Closing", "Why UX / product design?", "**Why they ask:** motivation.\n\n**Answer:**\n\"I love solving problems for people and the blend of empathy, creativity, logic, and craft it takes — understanding users, figuring out the right solution, and making it real and usable. It's satisfying to take something confusing or frustrating and make it clear and delightful, and to see real people use what I designed more easily. I like that it's grounded in evidence and impact, not just taste, and that it sits between users, business, and technology. Making products genuinely work better for people is meaningful and endlessly interesting work.\"\n\nTip: Solving problems for people; empathy + creativity + craft + evidence and impact.", "B", "E", null, {"f":["Where do you want to grow?","Toward senior/lead designer, a specialty like research or design systems, or design management — tailor to your stage and interests."]}]
]);

// md-ux — deepen
QB["md-ux"] = (QB["md-ux"] || []).concat([
[
"Process",
"Walk me through your design process.",
"**Why they ask:** core question.\n\n**Answer:**\n\"Understand users and goals through research, define the problem, explore ideas with sketches and wireframes, prototype, test with users, iterate, and work with developers through delivery and measure results.\"\n\nTip: Show iteration.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How do you handle little time for research?",
"Use quick methods like a few user interviews or existing data."
]
}
],
[
"Portfolio",
"How do you present a case study?",
"**Why they ask:** portfolio.\n\n**Answer:**\n\"Problem, my role, constraints, process with key decisions and why, the final design and measurable results. Show trade-offs and what I'd do differently.\"\n\nTip: Decisions and results.",
"B",
"M",
null,
{
"f": [
"How long should a case study presentation be?",
"About 10–15 minutes per project."
]
}
],
[
"Accessibility",
"How do you design for accessibility?",
"**Why they ask:** inclusive design.\n\n**Answer:**\n\"Follow WCAG: contrast, keyboard access, clear labels, readable text and alternatives for media. Include accessibility in reviews and test with assistive technologies.\"\n\nTip: WCAG.",
"B",
"M",
null,
{
"f": [
"What is the minimum contrast for normal text?",
"4.5:1 under WCAG AA."
]
}
],
[
"Collaboration",
"How do you work with developers?",
"**Why they ask:** teamwork.\n\n**Answer:**\n\"Involve them early, share design systems and specs, discuss feasibility, be available during build, and review implementation together.\"\n\nTip: Involve early.",
"B",
"E",
null,
{
"f": [
"What if developers say a design is too hard?",
"Understand the constraint and find a simpler solution together."
]
}
],
[
"Metrics",
"How do you measure design success?",
"**Why they ask:** impact.\n\n**Answer:**\n\"Task success rate, time on task, conversion, errors, satisfaction scores like SUS, and business metrics tied to the goal.\"\n\nTip: Tie to goals.",
"B",
"M",
null,
{
"f": [
"What is SUS?",
"System Usability Scale, a standard usability questionnaire."
]
}
]
]);
