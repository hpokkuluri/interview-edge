// sec-appsec — generated from src/sec-appsec-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Application Security Engineer (AppSec). Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["sec-appsec"] = (QB["sec-appsec"] || []).concat([
["Role", "What does an application security engineer do, and how is it different from a general security engineer?", "**Why they ask:** AppSec is a specialized discipline and they want to see you understand the focus.\n\n**Answer:**\n\"AppSec is about securing the software itself — the code, the way it's built, and the pipeline that ships it — rather than the network or infrastructure. Day to day that means threat modeling new features, reviewing code and architecture for security flaws, running and triaging SAST and DAST tools, managing dependency and software-supply-chain risk, working with developers to fix issues, and building security into the SDLC so problems get caught early. A general security engineer covers a broader surface — network controls, endpoints, identity, infrastructure hardening. The key distinction is that AppSec lives close to engineering: I'm most effective when I'm a partner to developers, making the secure way the easy way, not a gate that shows up at the end to say no. It's as much about enabling developers as finding bugs.\"\n\nTip: Secure the software and pipeline (not network/infra); partner with developers and shift security left into the SDLC.", "B", "E", null, {"t":1,"f":["What does 'shift left' mean in AppSec?","Moving security activities earlier in the development lifecycle — design and coding — instead of only testing at the end, because flaws are far cheaper and easier to fix before they're built and shipped."]}],
["Vulnerabilities", "Explain SQL injection: how it works, its impact, and how to prevent it.", "**Why they ask:** injection is a canonical, still-common flaw that tests practical depth.\n\n**Answer:**\n\"SQL injection happens when user input is concatenated into a SQL query so that the input can change the query's structure, not just its data. Classic example: a login that builds `SELECT * FROM users WHERE name = '` plus the input plus `'`. If an attacker enters `' OR '1'='1`, the query's WHERE clause is always true and they bypass authentication; worse payloads can dump or destroy data. The impact ranges from data theft to full database compromise. The real fix is parameterized queries or prepared statements — you send the query structure and the data separately, so the input is always treated as a value, never as code. That's the primary defense. Input validation and least-privilege database accounts are good defense-in-depth, but they're secondary — I'd never rely on blocklisting bad characters, because that's brittle and bypassable.\"\n\nTip: Input alters query structure; show the `' OR '1'='1` example; primary fix is parameterized queries, not input filtering.", "D", "M", null, {"t":1,"f":["Why are parameterized queries better than escaping or filtering input?","They separate code from data at the driver level, so the input can never be interpreted as SQL regardless of its content — whereas escaping and filtering are error-prone and have a long history of bypasses."]}],
["Web", "Walk through cross-site scripting (XSS) and how you'd defend against it.", "**Why they ask:** XSS is pervasive in web apps and tests understanding of context-aware output handling.\n\n**Answer:**\n\"XSS is when an attacker gets their script to run in another user's browser in the context of your site, letting them steal session cookies, act as the user, or deface the page. The main types: stored, where the payload is saved server-side and served to victims; reflected, bounced off a request like a search parameter; and DOM-based, where client-side JavaScript writes untrusted data unsafely into the page. The core defense is context-aware output encoding — encoding data correctly for where it lands, HTML body versus attribute versus JavaScript versus URL — so it's rendered as text, not executed. On top of that: a strong Content Security Policy to limit what scripts can run, using framework auto-escaping and safe APIs instead of innerHTML, and setting HttpOnly on session cookies so script can't read them. Validation helps, but correct output encoding in the right context is the backbone.\"\n\nTip: Stored/reflected/DOM types; defend with context-aware output encoding, CSP, framework escaping, and HttpOnly cookies.", "D", "S", null, {"t":1,"f":["Why isn't a Content Security Policy enough by itself?","CSP is a strong second layer that limits damage, but it can be misconfigured or bypassed and doesn't fix the underlying injection; correct output encoding addresses the root cause, so you want both."]}],
["Threat modeling", "How do you threat model a new feature or system?", "**Why they ask:** threat modeling is proactive AppSec and a core senior skill.\n\n**Answer:**\n\"Threat modeling is structured thinking about what could go wrong before you build it. I work through a few questions: what are we building, what can go wrong, what are we going to do about it, and did we do a good job. Concretely I diagram the system and its data flows, identify trust boundaries — where data crosses from less-trusted to more-trusted — and then enumerate threats, often using STRIDE as a prompt: spoofing, tampering, repudiation, information disclosure, denial of service, elevation of privilege. For each credible threat I assess impact and likelihood and decide on a mitigation, accept, or transfer. I keep it right-sized — a lightweight model for a small change, deeper for anything handling sensitive data or auth. The biggest value is doing it at design time, because fixing a design flaw after launch is enormously more expensive than catching it on a whiteboard.\"\n\nTip: Diagram data flows and trust boundaries, enumerate threats (e.g. STRIDE), mitigate by risk, do it at design time.", "D", "S", null, {"t":1,"f":["What is a trust boundary?","A point where data or control passes between components with different privilege or trust levels — like user input entering the server, or a service calling another — and it's exactly where you must validate and enforce security."]}],
["Supply chain", "How do you manage the risk from open-source dependencies and the software supply chain?", "**Why they ask:** most modern code is third-party, and supply-chain attacks are a top current threat.\n\n**Answer:**\n\"Most of an app's code is dependencies you didn't write, so that's a huge part of the attack surface. I use software composition analysis to inventory dependencies and flag ones with known vulnerabilities, and I maintain a software bill of materials so we actually know what's in our builds — which is what lets you respond fast when the next widely-used library has a critical flaw. I set policies to block or alert on high-severity vulnerable packages in the pipeline, and I keep dependencies updated rather than letting them rot. Beyond known CVEs, I worry about malicious packages — typosquatting, compromised maintainers — so I pin versions, verify integrity with lockfiles and hashes, and limit what the build system can do. I also secure the pipeline itself, since a compromised CI/CD system can inject code into everything it builds. It's inventory, patch, and protect the build.\"\n\nTip: SCA plus an SBOM to know what you ship; block known-vulnerable packages; defend against malicious packages; secure CI/CD.", "D", "S", null, {"t":0,"f":["Why is a software bill of materials so valuable?","When a critical vulnerability drops in a common library, an SBOM lets you instantly answer 'are we affected and where' instead of scrambling to search every codebase by hand."]}],
["Tools", "What's the difference between SAST, DAST, and IAST, and how do you use them together?", "**Why they ask:** knowing tool strengths and limits separates a real practitioner from a scanner-runner.\n\n**Answer:**\n\"They test from different angles. SAST — static analysis — reads the source code without running it, so it can find issues early and point to the exact line, but it tends to produce false positives and misses runtime and configuration issues. DAST — dynamic analysis — tests the running application from the outside like an attacker, so it finds real exploitable issues and runtime flaws but gives less insight into where in the code the problem is and needs a running environment. IAST instruments the app to combine inside-the-code visibility with runtime testing. In practice I layer them: SAST and dependency scanning in the pipeline for fast feedback to developers, DAST against running staging environments, and periodic manual testing and pen tests for the things tools miss, like business-logic flaws. The crucial human part is triage — tuning out false positives so developers trust the findings, because a noisy scanner that cries wolf gets ignored.\"\n\nTip: SAST (code, early, false positives), DAST (running app, real but opaque), IAST (hybrid); layer them and triage to keep signal high.", "D", "S", null, {"t":0,"f":["Why is triaging false positives so important?","Because if developers get flooded with noise they stop trusting and acting on findings, so curating accurate, prioritized issues is what actually gets vulnerabilities fixed."]}],
["Auth", "What are common authentication and session-management mistakes, and how do you avoid them?", "**Why they ask:** broken authentication is consistently among the most damaging web flaws.\n\n**Answer:**\n\"Lots of ways to get this wrong. Storing passwords poorly is a big one — they should be hashed with a strong, slow, salted algorithm like bcrypt, scrypt, or Argon2, never plain text, MD5, or unsalted SHA. Weak session handling: session tokens that are predictable, don't expire, aren't invalidated on logout, or ride over non-HTTPS. Missing protections against credential stuffing and brute force, like rate limiting and lockouts, and not offering multi-factor authentication. Flaws in password reset flows that let attackers take over accounts. Broken access control is related and often worse — checking who you are but not whether you're allowed to access this specific resource, which leads to users reading other users' data by changing an ID. I avoid these by leaning on well-tested frameworks and standards rather than rolling my own auth, enforcing MFA, and testing access control per-object, not just per-endpoint.\"\n\nTip: Strong salted hashing (bcrypt/Argon2), robust session handling, MFA and rate limiting, and per-object access-control checks; don't roll your own.", "D", "S", null, {"t":0,"f":["What's the difference between authentication and authorization?","Authentication proves who you are; authorization decides what you're allowed to do — and failing to check authorization per resource is how users end up able to access data that isn't theirs."]}],
["Scenario", "A critical vulnerability is found in production. Walk me through your response.", "**Why they ask:** incident handling under pressure reveals judgment and prioritization.\n\n**Answer:**\n\"First I assess severity and exposure realistically — is it actually exploitable, is it reachable by unauthenticated users, what data or systems are at risk — because that drives urgency and who I pull in. I'd check for signs it's already being exploited. Then I contain: if it's severe and under active attack, I'll push for an immediate mitigation — a WAF rule, a feature flag off, taking an endpoint offline — to stop the bleeding while a real fix is developed. I coordinate with the dev team on the proper code fix, get it tested and deployed through the fastest safe path, and verify it actually closes the hole. In parallel I loop in incident response if there's any sign of compromise, and respect disclosure and notification obligations. Afterward I run a blameless post-mortem: how did it get in, why didn't we catch it, and what in our process or tooling do we change so this class of bug doesn't recur.\"\n\nTip: Assess exploitability/exposure, contain fast (WAF/flag), fix and verify, involve IR if compromised, then blameless post-mortem for root cause.", "D", "S", null, {"t":1,"f":["Why a blameless post-mortem?","Because fear of blame makes people hide information, and you need honest facts to find the real systemic cause; the goal is fixing the process that let the bug through, not punishing a person."]}],
["Secure coding", "How do you get developers to actually write secure code?", "**Why they ask:** AppSec scales only through developers; a lone gatekeeper can't review everything.\n\n**Answer:**\n\"By making security part of how they already work instead of an obstacle. I provide secure defaults and hardened libraries so the easy path is the safe path — if the framework auto-escapes output and the standard DB layer parameterizes queries, developers get security for free. I integrate fast, low-noise checks into the pipeline so feedback comes at commit time in tools they already use, not weeks later. I do targeted, practical training tied to real bugs we've seen rather than generic slideware, and I run things like a security champions program to embed knowledge in each team. I pick my battles on findings so I'm not the person who always says no. And I treat developers as partners — explaining the why and the fix, not just flagging a problem. Culture and good defaults beat heroic manual review every time.\"\n\nTip: Secure defaults and libraries, pipeline feedback in their workflow, practical training, security champions, and partnering not gatekeeping.", "B", "M", null, {"t":0,"f":["What is a security champions program?","Designating and training a developer on each team as the local security point person, so security knowledge and advocacy scale across engineering instead of bottlenecking on the AppSec team."]}],
["Concepts", "What is CSRF, and how does it differ from XSS?", "**Why they ask:** these two are frequently confused, and distinguishing them shows real understanding.\n\n**Answer:**\n\"They're often mixed up but they're different attacks. XSS is injecting and running malicious script in a victim's browser in your site's context — it's an injection flaw. CSRF, cross-site request forgery, tricks a logged-in user's browser into sending an unwanted authenticated request to your site — say a hidden form that submits a 'transfer money' request while the user is authenticated — exploiting the fact that browsers automatically attach cookies. The attacker doesn't need to run script on your site or see the response; they just need the victim's browser to fire the request. Defenses differ accordingly: CSRF is countered with anti-CSRF tokens that an attacker can't guess, the SameSite cookie attribute, and checking origin; XSS is countered with output encoding and CSP. And note XSS can actually defeat CSRF protections, so you fix XSS first.\"\n\nTip: XSS runs script in the victim's browser; CSRF forges an authenticated request using auto-sent cookies; defend with tokens/SameSite vs. encoding/CSP.", "D", "S", null, {"t":0,"f":["How does the SameSite cookie attribute help against CSRF?","It tells the browser not to send the cookie on cross-site requests (or only on top-level navigations), so a forged request originating from the attacker's site won't carry the victim's session cookie."]}],
["Behavioral", "Tell me about a time you had to push back on shipping something insecure, or make a risk trade-off.", "**Why they ask:** AppSec constantly balances security against delivery pressure, and judgment matters.\n\n**Answer:**\n\"I'd describe a situation where a team wanted to ship on a deadline and I'd found a real security issue. The immature version of this job is to just block it; the effective version is to quantify the risk and work the trade-off. I'd explain concretely what the vulnerability allows and how likely exploitation is, so it's a business decision with real information, not FUD. For a genuinely critical, easily exploitable flaw exposing sensitive data, I'd hold firm and escalate if needed, because some risks aren't mine to accept alone. For a lower-severity issue, I might agree to ship with a tracked, time-boxed remediation and a compensating control in the meantime, so we don't block the business over something minor. The key is I bring options and clear risk framing, partner on the decision, and make sure whoever owns the risk is actually informed when they accept it.\"\n\nTip: Quantify the risk, offer options and compensating controls, hold firm on critical issues, and ensure risk acceptance is informed and owned.", "D", "M", null, {"t":0,"f":["Who should own the decision to accept a security risk?","The business or product owner accountable for that system — with AppSec clearly explaining the risk — because accepting residual risk is a business decision that shouldn't be made silently by engineering alone."]}],
["Why", "Why application security specifically, and why this role?", "**Why they ask:** they want genuine motivation for a field that blends adversarial thinking with engineering partnership.\n\n**Answer:**\n\"I like that AppSec sits right at the intersection of building and breaking — I get to think like an attacker but spend most of my energy helping teams build things that hold up, which is more satisfying to me than purely offensive work. I have a developer's mindset, so I'm comfortable in the code and in the pipeline, and I'd rather prevent whole classes of bugs through better defaults than play whack-a-mole with individual findings. For this role specifically, I'm drawn to [the scale of the engineering org / the product domain / the chance to build out the secure SDLC], because that's where I can have leverage. I also like that the field never stops moving — new frameworks, new attack techniques, now AI in the mix — so I'm always learning, and I take seriously that real users' data depends on getting this right.\"\n\nTip: Connect the build-and-break appeal and developer mindset to something specific about this org's engineering or product.", "B", "E", null, {"t":0,"f":["How are you thinking about AI's impact on AppSec?","It cuts both ways — AI helps attackers find and exploit flaws faster and introduces new risks in AI-powered features, but it also accelerates code review and triage; either way it raises the bar on building security in from the start."]}]
]);

// Application Security Engineer — part 2
QB["sec-appsec"] = (QB["sec-appsec"] || []).concat([
[
"OWASP",
"Walk me through the OWASP Top 10 categories you see most often.",
"**Why they ask:** core AppSec knowledge.\n\n**Answer:**\n\"Broken access control is the most common — users reaching data they shouldn't. Then cryptographic failures, injection like SQL injection, insecure design, security misconfiguration, vulnerable components, authentication failures, integrity failures, logging gaps and server-side request forgery. I prioritize access control and injection because they're common and high impact.\"\n\nTip: Lead with broken access control.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How do you test for broken access control?",
"Try accessing other users' objects by changing IDs, and check server-side authorization on every request."
]
}
],
[
"SAST/DAST",
"What's the difference between SAST, DAST and SCA?",
"**Why they ask:** tooling.\n\n**Answer:**\n\"SAST scans source code for flaws without running it; DAST tests the running app from outside, like an attacker; SCA checks third-party libraries for known vulnerabilities and licenses. Each catches different issues, so mature programs use all three in the pipeline.\"\n\nTip: Each finds different things.",
"B",
"M",
null,
{
"f": [
"Which gives the most false positives?",
"SAST often does, so tuning and triage are important."
]
}
],
[
"Threat Modeling",
"How do you run a threat modeling session?",
"**Why they ask:** secure design.\n\n**Answer:**\n\"Draw the data flow diagram with trust boundaries, then use a framework like STRIDE to identify threats at each element, rate risk, and agree mitigations with the team. Doing it at design time is far cheaper than fixing later.\"\n\nTip: STRIDE at design time.",
"D",
"M",
null,
{
"f": [
"What does STRIDE stand for?",
"Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege."
]
}
],
[
"DevSecOps",
"How do you integrate security into CI/CD without slowing developers?",
"**Why they ask:** shift-left.\n\n**Answer:**\n\"Run fast checks in pull requests, like secrets scanning and SCA, deeper scans in nightly builds, and block only on high-severity, confirmed issues. Give clear fix guidance in the developer's tools, and track fix times.\"\n\nTip: Block only on high, confirmed issues.",
"D",
"M",
null,
{
"f": [
"What is secrets scanning?",
"Detecting passwords or keys committed into code repositories."
]
}
],
[
"Auth",
"What are common mistakes with JWT and session handling?",
"**Why they ask:** authentication.\n\n**Answer:**\n\"Not validating signatures or algorithms, long-lived tokens, storing tokens insecurely in the browser, missing expiration and revocation, and putting sensitive data in tokens. Use short lifetimes, refresh tokens with rotation, and secure cookies where possible.\"\n\nTip: Validate algorithm and signature.",
"D",
"M",
null,
{
"f": [
"Why is 'alg none' dangerous?",
"It can let attackers forge tokens if the server accepts unsigned tokens."
]
}
],
[
"APIs",
"How do you secure APIs?",
"**Why they ask:** API security.\n\n**Answer:**\n\"Strong authentication like OAuth 2.0, authorization checks on every object, input validation, rate limiting, logging, and minimal data returned. The OWASP API Top 10 highlights broken object level authorization as the top risk.\"\n\nTip: Object-level authorization.",
"D",
"M",
null,
{
"f": [
"What is BOLA?",
"Broken object level authorization — accessing other users' objects via IDs."
]
}
],
[
"Vulnerability Management",
"How do you prioritize application vulnerabilities?",
"**Why they ask:** risk-based work.\n\n**Answer:**\n\"Combine severity, exploitability, exposure — internet-facing or internal — data sensitivity, and whether exploits exist. A medium bug on a public payment page can outrank a critical one on an internal tool.\"\n\nTip: Context over CVSS alone.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What is EPSS?",
"A score estimating the probability a vulnerability will be exploited."
]
}
],
[
"Developers",
"How do you build a security champions program?",
"**Why they ask:** culture.\n\n**Answer:**\n\"Pick motivated developers in each team, train them, give them time and recognition, share playbooks, and meet regularly. Champions spread secure coding and catch issues early, scaling the AppSec team.\"\n\nTip: Give them time and recognition.",
"B",
"M",
null,
{
"f": [
"How do you measure its success?",
"Fewer repeat vulnerabilities and faster fix times in champion teams."
]
}
],
[
"Supply Chain",
"How do you reduce software supply chain risk?",
"**Why they ask:** modern threats.\n\n**Answer:**\n\"Use SCA and an SBOM, pin dependencies, verify package integrity, limit who can publish, scan containers, and secure the build pipeline with signed artifacts.\"\n\nTip: SBOM and signing.",
"D",
"S",
null,
{
"f": [
"What is an SBOM?",
"A software bill of materials listing all components in an application."
]
}
],
[
"Scenario",
"A developer says fixing a vulnerability will delay the release. What do you do?",
"**Why they ask:** negotiation.\n\n**Answer:**\n\"Assess real risk; if it's exploitable and exposed, push for a fix or a compensating control like a WAF rule before release. If risk is low, agree a fix date and document risk acceptance by the product owner.\"\n\nTip: Formal risk acceptance.",
"B",
"M",
null,
{
"f": [
"Who should accept risk?",
"The business or product owner, not the security team."
]
}
],
[
"Pen Test",
"How do you work with penetration test results?",
"**Why they ask:** remediation.\n\n**Answer:**\n\"Validate findings, rate them in our context, assign owners and due dates, track fixes, and retest. I also look for patterns that point to training or framework fixes.\"\n\nTip: Look for root-cause patterns.",
"B",
"M",
null,
{
"f": [
"How often should apps be pen-tested?",
"At least annually and after major changes, based on risk."
]
}
],
[
"Why AppSec",
"Why application security?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"I like working with developers to prevent problems instead of cleaning up after breaches. AppSec combines coding, design and risk thinking, and improving how teams build software has a big impact.\"\n\nTip: Show developer empathy.",
"B",
"E",
null,
{
"f": [
"What's a recent AppSec trend you follow?",
"Software supply chain security and AI-generated code risks."
]
}
]
]);
