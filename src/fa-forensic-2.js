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
