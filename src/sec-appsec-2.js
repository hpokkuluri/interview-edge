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
