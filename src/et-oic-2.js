// OIC Developer — part 2
QB["et-oic"] = (QB["et-oic"] || []).concat([
[
"Design",
"How do you decide between REST APIs and FBDI for loading data into Fusion?",
"**Why they ask:** core design choice.\n\n**Answer:**\n\"REST for low-volume, real-time needs like creating one supplier when it's approved elsewhere. FBDI for high-volume batch loads like thousands of journals or invoices. FBDI is faster and less likely to hit API limits for bulk data; REST gives immediate feedback per record.\"\n\nTip: Volume and timing decide.",
"D",
"M",
null,
{
"t": 1,
"f": [
"What about HDL?",
"HCM Data Loader is the bulk option for HCM data."
]
}
],
[
"Design",
"How do you design an integration for supplier invoices from a third-party OCR tool?",
"**Why they ask:** practical design.\n\n**Answer:**\n\"The OCR tool drops a file or calls an API; OIC maps fields to the Payables invoice import format, validates suppliers and POs using lookups or REST queries, loads through FBDI with a callback, and sends rejections back to the AP team with reasons.\"\n\nTip: Send rejections back with reasons.",
"D",
"S",
null,
{
"t": 1,
"f": [
"How do you avoid duplicate invoices?",
"Check supplier, invoice number and amount before loading and rely on Payables duplicate checks."
]
}
],
[
"Bank Integration",
"How do you integrate bank statements and payment files with OIC?",
"**Why they ask:** finance integrations.\n\n**Answer:**\n\"For payments, OIC picks up payment files from Fusion, encrypts them and sends them by SFTP or API to the bank, then returns acknowledgments. For statements, OIC gets files from the bank and loads them into Cash Management. Security and monitoring are critical.\"\n\nTip: Encrypt and monitor.",
"D",
"M",
null,
{
"f": [
"What is a common failure point?",
"Expired certificates or keys at the bank connection."
]
}
],
[
"Orchestration",
"What is the difference between basic routing and orchestration integrations?",
"**Why they ask:** OIC concepts.\n\n**Answer:**\n\"Basic routing maps one request to one target with little logic. Orchestration allows multiple steps, loops, conditions, parallel calls and fault handling. Most enterprise integrations use orchestration.\"\n\nTip: Orchestration for logic.",
"B",
"M",
null,
{
"f": [
"When is basic routing enough?",
"For simple one-to-one pass-through mappings."
]
}
],
[
"Process Automation",
"How does OIC Process Automation fit with integrations?",
"**Why they ask:** platform scope.\n\n**Answer:**\n\"Process Automation handles human workflows and approvals, like a supplier onboarding form with review steps, while integrations move data between systems. Together they support end-to-end processes.\"\n\nTip: People plus systems.",
"D",
"M",
null,
{
"f": [
"Give an example of combining them.",
"An onboarding form approved in Process Automation, then OIC creates the supplier in Fusion."
]
}
],
[
"Testing",
"How do you test an OIC integration?",
"**Why they ask:** quality.\n\n**Answer:**\n\"Unit test each step with sample payloads, test error paths, test with realistic volumes, and do end-to-end testing with business users checking results in target systems. Keep test data and results.\"\n\nTip: Test error paths too.",
"B",
"M",
null,
{
"f": [
"What tool helps test REST calls?",
"Postman or similar tools for calling APIs directly."
]
}
]
]);
