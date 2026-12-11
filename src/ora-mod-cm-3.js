// Cash Management — part 3
QB["ora-mod-cm"] = (QB["ora-mod-cm"] || []).concat([
[
"Bank Transfers",
"How do you set up and process bank account transfers in Fusion?",
"**Why they ask:** treasury operations.\n\n**Answer:**\n\"Bank account transfers move cash between internal accounts, like from a collection account to a disbursement account. You enter source and destination accounts, amount and date; Fusion can create a payment through Payments if a file is needed, and accounting for both sides through SLA. When the statements arrive, both legs reconcile automatically.\"\n\nTip: Mention that both legs reconcile automatically.",
"B",
"M",
null,
{
"f": [
"What about transfers between different legal entities?",
"They need intercompany accounting, since cash moves between entities."
]
}
],
[
"Cash Forecasting",
"How is cash forecasting different from cash positioning?",
"**Why they ask:** treasury concepts.\n\n**Answer:**\n\"Cash positioning shows today's cash by bank and currency for short-term decisions like funding or sweeping. Cash forecasting projects cash over days, weeks or months using AP, AR, payroll, orders and other sources. Positioning answers 'what do we have now'; forecasting answers 'what will we have'.\"\n\nTip: Now versus future.",
"B",
"M",
null,
{
"f": [
"Which sources make forecasts most accurate?",
"Scheduled payments and confirmed receipts, plus known items like payroll and debt."
]
}
],
[
"Netting",
"What is netting and why use it?",
"**Why they ask:** intercompany treasury.\n\n**Answer:**\n\"Netting offsets payables and receivables between entities or with trading partners, so only the net amount is paid. It cuts bank fees and FX costs. Fusion supports AP/AR netting agreements that select transactions and create net settlements.\"\n\nTip: Mention lower bank and FX costs.",
"D",
"S",
null,
{
"f": [
"What is needed for netting with a third party?",
"A netting agreement and both supplier and customer records for the same party."
]
}
],
[
"Multicurrency",
"How do you handle foreign currency bank accounts?",
"**Why they ask:** multi-currency treasury.\n\n**Answer:**\n\"Set the account currency, allow multi-currency payments or receipts if needed, and account for revaluation of the cash balance at period end through GL revaluation. Reconciliation compares in bank currency, and exchange differences are handled through gain or loss accounts.\"\n\nTip: Revalue foreign cash at period end.",
"D",
"M",
null,
{
"f": [
"Where do realized FX differences on reconciliation go?",
"To realized gain or loss accounts set in Cash Management or the subledger."
]
}
],
[
"Implementation",
"What data do you need from treasury before configuring Cash Management?",
"**Why they ask:** requirements gathering.\n\n**Answer:**\n\"A list of banks, branches and accounts with owners and uses; statement formats and delivery methods; reconciliation rules and tolerances they apply today; bank fees and interest patterns; payment formats; and cash positioning needs. Sample statements are essential for testing parse and matching rules.\"\n\nTip: Ask for real sample statements early.",
"B",
"M",
null,
{
"f": [
"Why do sample statements matter so much?",
"Rules depend on real references and codes, which only real files show."
]
}
],
[
"Scenario",
"Treasury says cash in Fusion doesn't match the bank. Where do you start?",
"**Why they ask:** practical troubleshooting.\n\n**Answer:**\n\"Confirm the statement balance loaded matches the bank, then check unreconciled items, reconciled items with wrong amounts, unaccounted CM transactions, and GL cash journals posted outside subledgers. Use the reconciliation report to list each difference and its cause.\"\n\nTip: Start with the statement balance.",
"B",
"M",
null,
{
"f": [
"What is a common cause of difference?",
"Manual GL journals to cash or unaccounted external transactions."
]
}
]
]);
