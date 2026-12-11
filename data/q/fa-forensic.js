// fa-forensic — generated from src/fa-forensic-*.js by tools/merge.js. Edit the src files, then run: node tools/merge.js
// Forensic Accountant. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
QB["fa-forensic"] = (QB["fa-forensic"] || []).concat([
["Role", "What does a forensic accountant do, and how is it different from a financial auditor?", "**Why they ask:** the roles are confused, and the distinction shapes how you approach evidence.\n\n**Answer:**\n\"A forensic accountant investigates — we examine financial records to find fraud, trace money, quantify losses, and produce findings that can stand up in court or in a dispute. A financial auditor is doing something fundamentally different: giving reasonable assurance that financial statements are fairly stated, working on a sampling basis and with a presumption of no fraud unless indicators arise. The mindset is the key difference. An auditor asks 'are these statements materially correct?'; a forensic accountant asks 'what actually happened here, and can I prove it?' We dig into specific transactions in detail rather than sampling, we expect our work may be challenged by opposing counsel, and we maintain evidence to an evidentiary standard. So it's investigative and often adversarial, versus assurance-oriented.\"\n\nTip: Investigation and proof vs. assurance and sampling; stress the 'what happened and can I prove it' mindset.", "B", "M", null, {"t":1,"f":["Why does the auditor's sampling approach matter for fraud?","Because audits sample and assume fair presentation, a well-concealed fraud can slip past an audit; forensic work targets the specific transactions and follows leads rather than sampling broadly."]}],
["Fraud", "Explain the fraud triangle and how you use it in an investigation.", "**Why they ask:** it's the foundational framework for understanding why and how fraud happens.\n\n**Answer:**\n\"The fraud triangle says three elements are typically present when occupational fraud occurs: pressure or incentive — a financial need or a target to hit; opportunity — weak controls or access that let it happen without detection; and rationalization — the mental justification, like 'I'll pay it back' or 'the company owes me.' In an investigation it's useful two ways. First, it helps me think about who had the means and motive, and where control weaknesses created opportunity, which focuses the inquiry. Second, it guides prevention recommendations — opportunity is the leg management can most directly attack through segregation of duties and controls. I'm careful, though, not to let it bias me into assuming guilt; it's a lens for generating hypotheses, which I then test against evidence rather than treating as proof.\"\n\nTip: Name pressure, opportunity, rationalization; use it to focus the inquiry and prevention, not to presume guilt.", "D", "M", null, {"t":1,"f":["Which leg of the triangle can a company control best?","Opportunity — through segregation of duties, approvals, reconciliations, and monitoring; you can't easily remove someone's personal pressure or rationalization, but you can close the gaps that let it happen."]}],
["Technique", "How would you investigate a suspected asset misappropriation, like skimming or false invoices?", "**Why they ask:** this is bread-and-butter forensic work and tests practical method.\n\n**Answer:**\n\"I start by understanding the process and where cash or value could leak, then gather and preserve evidence before anyone can alter it. For a false-vendor scheme, I'd analyze the vendor master for red flags — vendors with PO-box addresses, addresses matching an employee's, sequential or round-dollar invoices, vendors added right before payments, or missing tax IDs. I'd match invoices to receiving and to contracts, looking for payments with no goods received. For skimming, I'd compare recorded sales to expected based on inventory or register logs and look for unusual voids or refunds. I follow the money — trace payments to bank accounts. Throughout, I document the chain of custody and keep an open mind about innocent explanations, because my job is to establish facts, not to confirm a theory.\"\n\nTip: Understand the process, preserve evidence, run red-flag analytics (vendor master, three-way match), follow the money, stay objective.", "D", "S", null, {"t":1,"f":["What's a quick red flag in a vendor master file?","A vendor whose address or bank details match an employee's, or a PO-box-only vendor added just before a run of round-dollar payments with no supporting receiving documents."]}],
["Analytics", "What data-analysis techniques help you find anomalies in large transaction sets?", "**Why they ask:** modern forensic work is data-driven, and they want to see technical capability.\n\n**Answer:**\n\"I use a mix. Benford's Law is a classic first screen — in many natural financial datasets the leading digit 1 appears about 30% of the time, and a distribution that deviates sharply can flag fabricated or manipulated numbers, though it's an indicator, not proof. Beyond that: duplicate-payment testing, gap and sequence analysis on invoice or check numbers, round-number and just-under-threshold testing to catch amounts structured to avoid approval limits, and outlier detection on amounts, timing, or frequency per vendor or employee. I'll join datasets — payroll to the HR master to find ghost employees, vendors to the employee file. I use tools from Excel to SQL to specialized software depending on scale. The analytics narrow where to look; then I examine the actual transactions and documents, because a statistical flag is a starting point, not a conclusion.\"\n\nTip: Benford's Law (with the caveat it's an indicator), duplicate/gap tests, threshold analysis, data joins for ghosts; analytics flag, documents prove.", "D", "S", null, {"t":0,"f":["What is Benford's Law in one sentence?","In many real financial datasets the first digits aren't uniform — smaller digits lead far more often, with 1 about 30% — so a dataset that doesn't follow this pattern may contain fabricated figures."]}],
["Evidence", "Why does chain of custody matter, and how do you preserve evidence properly?", "**Why they ask:** mishandled evidence can be thrown out and sink an otherwise solid case.\n\n**Answer:**\n\"Because if the work might end up in litigation, evidence that can't be shown to be authentic and unaltered may be inadmissible or easily attacked by opposing counsel — and then the finding is worthless no matter how right it is. Chain of custody means I document who collected each item, when, from where, and everyone who handled it since, so I can demonstrate it wasn't tampered with. In practice I work from copies and preserve originals, image electronic data forensically rather than opening and changing files, log everything, and store it securely with restricted access. I coordinate with legal early so collection meets legal requirements and privilege is respected. The discipline feels tedious, but it's exactly what lets my analysis hold up under cross-examination.\"\n\nTip: Admissibility depends on it; document handling, preserve originals, image data forensically, coordinate with legal.", "D", "S", null, {"t":1,"f":["Why image electronic data rather than just copying files?","Opening files changes metadata like access timestamps; a forensic image is a bit-for-bit, verified copy that preserves the original state and metadata so it holds up as authentic evidence."]}],
["Damages", "How do you quantify financial damages or losses in a dispute?", "**Why they ask:** loss quantification is a major part of forensic engagements and must be defensible.\n\n**Answer:**\n\"It depends on the matter, but the principle is to measure the difference between what actually happened and what would have happened 'but for' the wrongful act — the but-for scenario. For lost profits, for example, I'd estimate the revenue the business would have earned absent the harm and subtract the costs it would have incurred to earn that revenue, so I'm measuring incremental profit, not gross revenue — a common error is forgetting avoided costs. I ground every assumption in evidence — historical performance, contracts, market data — and I'm transparent about them because each will be challenged. I'll often present a range and sensitivities rather than false precision. And I stay within my role: I quantify; I don't opine on legal liability. Defensibility and clearly supported assumptions matter more than a big headline number.\"\n\nTip: But-for vs. actual; incremental profit (subtract avoided costs); evidence-based assumptions, ranges, and staying in your lane.", "D", "S", null, {"t":0,"f":["Why subtract avoided costs when calculating lost profits?","Because if the sales didn't happen, the business also didn't incur the costs of making them; damages are the lost incremental profit, so ignoring avoided costs overstates the loss."]}],
["Scenario", "During an investigation you find evidence implicating a senior executive who hired your firm. What do you do?", "**Why they ask:** independence and integrity under pressure are the core of the profession.\n\n**Answer:**\n\"My obligation is to the facts and to objectivity, not to whoever's paying or their seniority. I'd continue following the evidence and document it exactly as I would for anyone. Practically, I'd be mindful of reporting lines — I'd make sure findings go to the right governance level, which often means the audit committee, the board, or outside counsel rather than back through the implicated executive. I'd consult my firm's leadership and the engagement's legal counsel about the proper channel and any obligations. I would not alter, soften, or bury findings because of who they implicate; doing so would destroy my professional credibility and could be illegal. If I were ever pressured to do so, I'd escalate and, if necessary, withdraw. Independence is the whole value of forensic work.\"\n\nTip: Stay objective, route findings to proper governance (audit committee/board/counsel), never soften for seniority, escalate or withdraw under pressure.", "D", "S", null, {"t":1,"f":["Who should findings go to if they implicate management?","Typically up to independent governance — the audit committee or board — and often through outside counsel, specifically to bypass the implicated individuals and protect the investigation's integrity."]}],
["Testimony", "What makes an effective expert witness, and how do you prepare to testify?", "**Why they ask:** many forensic engagements end in testimony, and credibility on the stand is decisive.\n\n**Answer:**\n\"Credibility is everything, and credibility comes from being right, prepared, and honest — including about limitations. I prepare by knowing my work cold: every assumption, source, and calculation, because opposing counsel will probe exactly the weak points. I make sure my report is clear and my opinions are supported by evidence I can point to. On the stand, I explain complex accounting in plain language a judge or jury can follow, I stay calm and don't get defensive or argumentative, and I concede points that are genuinely true rather than overreaching — an expert who won't admit anything loses the room. I never advocate; I'm there to help the trier of fact understand the finances, not to win for a side. Objectivity is what makes the testimony persuasive.\"\n\nTip: Know your work cold, explain plainly, stay objective and non-defensive, concede true points, don't advocate.", "D", "S", null, {"t":0,"f":["Why concede points to opposing counsel?","Refusing to admit anything obvious makes you look like a hired advocate and destroys credibility; conceding fair points shows objectivity and makes the judge or jury trust the opinions that matter."]}],
["Skills", "What financial-statement red flags might point to fraudulent reporting?", "**Why they ask:** financial-statement fraud is high-impact, and pattern recognition is a core skill.\n\n**Answer:**\n\"I look for things that don't reconcile with reality. Revenue growing far faster than cash flow from operations is a classic — it can mean revenue is being recognized aggressively or fictitiously while cash isn't actually coming in. Unusual spikes near period-end, round-tripping, or large adjusting entries booked by management override. Receivables or inventory growing out of line with sales, suggesting channel-stuffing or overstated assets. Margins that are implausibly stable or out of step with peers. Frequent related-party transactions, especially lacking business substance. Complex or opaque structures that seem designed to obscure. None of these alone proves fraud — there can be legitimate reasons — so each is a question to investigate. But the common thread is accrual-based results that the cash flows and the business reality don't support.\"\n\nTip: Revenue outrunning operating cash, receivable/inventory anomalies, period-end spikes, management overrides, related parties — each a lead, not proof.", "D", "S", null, {"t":0,"f":["Why focus on cash flow versus reported earnings?","Earnings rely on accruals and judgment that can be manipulated, whereas cash is harder to fake; a persistent gap between strong reported profits and weak operating cash flow is a warning sign."]}],
["Prevention", "After an investigation, how do you help a client prevent recurrence?", "**Why they ask:** forensic accountants add lasting value through prevention, not just catching the past fraud.\n\n**Answer:**\n\"Once I understand how the fraud happened, I trace it to the control weakness that allowed it and recommend specific, practical fixes rather than generic advice. Usually it's about attacking opportunity: strengthening segregation of duties so no one person controls a whole transaction cycle, improving approval thresholds and reconciliations, tightening the vendor and payroll onboarding process, and adding monitoring or data analytics to catch anomalies earlier. I also look at tone and oversight — whether there was a working whistleblower channel, since tips catch a large share of frauds, and whether management override was possible. I balance control cost against risk; you can over-control a small business into paralysis. The point is to close the specific gap that was exploited and raise the odds the next attempt gets caught quickly.\"\n\nTip: Trace fraud to the control gap, attack opportunity (segregation, approvals, monitoring), enable tips, balance cost vs. risk.", "B", "M", null, {"t":0,"f":["Why are whistleblower hotlines so effective?","Tips are consistently the most common way occupational frauds are detected — ahead of audits or controls — so an anonymous, trusted reporting channel materially raises detection."]}],
["Behavioral", "Tell me about a time you had to deliver a difficult or inconclusive finding.", "**Why they ask:** integrity means reporting what the evidence shows, even when it disappoints the client.\n\n**Answer:**\n\"I'd describe an engagement where the client was confident fraud had occurred and expected me to confirm it, but the evidence didn't support that conclusion — maybe it pointed to sloppy controls and errors rather than intentional wrongdoing, or the proof simply wasn't there. The hard part is telling a client that paid for an investigation that I can't give them the finding they wanted. I handle it by being clear and factual: here's what the evidence does and doesn't show, here's why I can't conclude fraud to the standard required, and here's what I'd need to go further. I don't stretch the evidence to please them, because an overstated finding would collapse under scrutiny and ruin my credibility. Clients ultimately respect that the same rigor protects them when a finding is in their favor.\"\n\nTip: Report what the evidence shows, distinguish error from fraud, don't overstate to please, explain what would be needed to go further.", "D", "M", null, {"t":0,"f":["How do you distinguish fraud from an honest error?","Intent — fraud requires a deliberate act of deception for gain; a pattern of concealment, falsified documents, or personal benefit points to intent, whereas isolated, transparent mistakes usually indicate error."]}],
["Why", "Why forensic accounting, and why this role?", "**Why they ask:** they want genuine fit for investigative, detail-intensive, sometimes adversarial work.\n\n**Answer:**\n\"I'm drawn to it because it combines accounting rigor with investigation — it's part analysis, part detective work, and the findings actually matter: they resolve disputes, recover losses, and hold people accountable. I like that there's a right answer grounded in evidence, and that the work rewards patience, skepticism, and attention to detail, which play to my strengths. I also value the integrity bar; being the objective, credible party in a contested situation is a role I take seriously. For this position specifically, I'm interested in [the mix of litigation support / fraud investigation / the industries you serve], because that's where I can build real depth. I know it can be high-pressure and that I'll have my work challenged, and that accountability is part of what makes it worth doing.\"\n\nTip: Connect the analysis-plus-investigation appeal and the integrity bar to the specific engagements this role involves.", "B", "E", null, {"t":0,"f":["What skill do you most want to develop in this field?","Sharpening my expert-testimony and report-writing — translating complex financial findings into something a court or non-financial audience can follow and trust is where forensic accountants earn their credibility."]}]
]);

// Forensic Accountant — part 2
QB["fa-forensic"] = (QB["fa-forensic"] || []).concat([
[
"Data Analytics",
"How do you use Benford's Law in investigations?",
"**Why they ask:** analytics technique.\n\n**Answer:**\n\"Benford's Law describes the expected frequency of leading digits in natural data sets. Large deviations, like too many invoices starting with 4 just under a 5,000 approval limit, can point to manipulation. It's a screening tool, not proof.\"\n\nTip: Screening, not proof.",
"D",
"M",
null,
{
"t": 1,
"f": [
"When doesn't Benford's apply?",
"On assigned numbers or data with fixed ranges, like invoice numbers or prices."
]
}
],
[
"Interviews",
"How do you conduct an interview with a suspected fraudster?",
"**Why they ask:** investigation skill.\n\n**Answer:**\n\"Plan the interview, start with non-threatening questions, build rapport, ask open questions, then move to specific evidence. Have a witness, document carefully, and follow legal guidance. Never threaten or promise.\"\n\nTip: Plan, rapport, evidence.",
"D",
"S",
null,
{
"f": [
"What is an admission-seeking interview?",
"A structured interview aimed at getting a confession after evidence is gathered."
]
}
],
[
"Payroll Fraud",
"What are common payroll fraud schemes and how do you detect them?",
"**Why they ask:** fraud types.\n\n**Answer:**\n\"Ghost employees, inflated hours, unauthorized pay rate changes and commission manipulation. Detection includes matching payroll to HR records, duplicate bank accounts, employees without tax withholding or benefits, and review of changes.\"\n\nTip: Duplicate bank accounts are a red flag.",
"B",
"M",
null,
{
"f": [
"What is a ghost employee?",
"A fake or terminated person kept on payroll with pay going to the fraudster."
]
}
],
[
"Vendor Fraud",
"How do you detect shell vendor schemes?",
"**Why they ask:** fraud types.\n\n**Answer:**\n\"Look for vendors with PO box addresses, matching employee addresses or bank accounts, no tax ID, round-dollar invoices, sequential invoice numbers, and payments just below approval limits.\"\n\nTip: Match vendor to employee data.",
"B",
"M",
null,
{
"t": 1,
"f": [
"How do you prevent shell vendors?",
"Vendor onboarding checks and segregation of vendor setup from payments."
]
}
],
[
"Financial Statement Fraud",
"How would you detect revenue manipulation?",
"**Why they ask:** reporting fraud.\n\n**Answer:**\n\"Look for revenue spikes at quarter-end, rising receivables faster than sales, unusual credit memos after period end, side agreements, bill-and-hold arrangements, and journal entries to revenue by unusual users or times.\"\n\nTip: Quarter-end patterns.",
"D",
"S",
null,
{
"f": [
"What is channel stuffing?",
"Pushing excess inventory to distributors to inflate sales, often with return rights."
]
}
],
[
"Journal Entries",
"How do you test journal entries for fraud?",
"**Why they ask:** audit analytics.\n\n**Answer:**\n\"Filter for manual entries, entries by unusual users, at odd times or weekends, round amounts, entries just below thresholds, and unusual account combinations. Then review support for the selected entries.\"\n\nTip: Risk-based filters.",
"D",
"M",
null,
{
"f": [
"Why focus on manual entries?",
"Because they bypass system controls and are easier to manipulate."
]
}
],
[
"Digital Evidence",
"How do you handle digital evidence?",
"**Why they ask:** evidence handling.\n\n**Answer:**\n\"Use forensic imaging tools to copy data without changing it, calculate hash values to prove integrity, document chain of custody, and analyze copies, not originals. Work with IT forensics specialists.\"\n\nTip: Hash values prove integrity.",
"D",
"M",
null,
{
"f": [
"What is a hash value?",
"A digital fingerprint that changes if data is altered."
]
}
],
[
"Reports",
"What makes a strong investigation report?",
"**Why they ask:** communication.\n\n**Answer:**\n\"Clear scope, procedures performed, factual findings with evidence references, quantified loss, and limitations. It avoids conclusions about guilt, which are for courts. It's written for non-experts.\"\n\nTip: Facts, not opinions on guilt.",
"B",
"M",
null,
{
"f": [
"Why avoid saying someone is guilty?",
"Determining guilt is a legal decision; the report presents facts."
]
}
],
[
"Standards",
"Which professional standards guide forensic accountants?",
"**Why they ask:** professional knowledge.\n\n**Answer:**\n\"AICPA forensic and valuation services standards, ACFE guidance and code of ethics, and legal rules for expert testimony like Daubert in US courts. Independence and objectivity are central.\"\n\nTip: Mention Daubert.",
"D",
"M",
null,
{
"f": [
"What is the Daubert standard?",
"A rule courts use to decide whether expert testimony is reliable and relevant."
]
}
],
[
"Anti-Corruption",
"How do you investigate potential FCPA violations?",
"**Why they ask:** compliance.\n\n**Answer:**\n\"Review payments to third parties and government officials, commissions, consulting fees without clear services, expense reports with gifts or travel, and books-and-records accuracy. Coordinate with legal for privilege.\"\n\nTip: Third-party payments are high risk.",
"D",
"S",
null,
{
"f": [
"What are the FCPA's two main parts?",
"Anti-bribery provisions and books-and-records and internal controls provisions."
]
}
],
[
"Litigation Support",
"What is your role in litigation support?",
"**Why they ask:** engagement types.\n\n**Answer:**\n\"Analyze financial records, calculate damages, review opposing experts' reports, help lawyers with document requests and depositions, and testify if needed.\"\n\nTip: Objectivity even when hired by one side.",
"B",
"M",
null,
{
"f": [
"Why must an expert stay objective?",
"Courts and opposing counsel test credibility; bias weakens the case."
]
}
],
[
"Business Valuation",
"How does valuation relate to forensic accounting?",
"**Why they ask:** related skill.\n\n**Answer:**\n\"In disputes like shareholder disagreements or divorces, forensic accountants value businesses using income, market or asset approaches, and may adjust for hidden income or assets.\"\n\nTip: Three approaches.",
"D",
"M",
null,
{
"f": [
"What is normalization?",
"Adjusting financials for unusual or owner-related items to show true earnings."
]
}
],
[
"Tools",
"Which tools do you use in forensic work?",
"**Why they ask:** tooling.\n\n**Answer:**\n\"Excel and SQL for analysis, data analytics tools like IDEA or ACL, Python for larger data, e-discovery platforms for documents, and visualization tools for presenting patterns.\"\n\nTip: Name what you've used.",
"B",
"E",
null,
{
"f": [
"Why use IDEA or ACL?",
"They handle large data with audit trails of analysis steps."
]
}
],
[
"Scenario",
"You find a pattern of invoices just under the approval limit from one vendor. What next?",
"**Why they ask:** practical investigation.\n\n**Answer:**\n\"Pull all invoices and payments for that vendor, check the vendor setup and links to employees, verify goods or services were received, interview the approvers and requesters, and preserve evidence. Escalate per protocol.\"\n\nTip: Verify receipt of goods or services.",
"B",
"M",
null,
{
"f": [
"What control would prevent this?",
"Monitoring split invoices and requiring higher approval for cumulative spend."
]
}
],
[
"Ethics",
"What would you do if the client asks you to change a finding?",
"**Why they ask:** integrity.\n\n**Answer:**\n\"Explain that findings are based on evidence and can only change with new evidence. If pressured, document the request and escalate within my firm. Independence is non-negotiable.\"\n\nTip: Evidence-based findings only.",
"B",
"M",
null,
{
"f": [
"What if the client offers new evidence?",
"Review it objectively and update the finding if it changes the conclusion."
]
}
],
[
"Certifications",
"Which certifications matter in forensic accounting?",
"**Why they ask:** credentials.\n\n**Answer:**\n\"CFE (Certified Fraud Examiner), CPA, CFF (Certified in Financial Forensics), and sometimes CIA or CISA for audit and IT backgrounds.\"\n\nTip: Mention what you hold or are pursuing.",
"B",
"E",
null,
{
"f": [
"What does CFE cover?",
"Fraud prevention and deterrence, financial transactions and fraud schemes, investigation, and law."
]
}
]
]);
