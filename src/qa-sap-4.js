// qa-sap — top-up
QB["qa-sap"] = (QB["qa-sap"] || []).concat([
[
"Transports",
"How do SAP transports affect testing?",
"**Why they ask:** change management.\n\n**Answer:**\n\"Changes move through transports from development to quality to production. I test in the quality system after transports, check dependencies and sequence, and confirm nothing is missing before production.\"\n\nTip: Transport sequence matters.",
"B",
"M",
null,
{
"f": [
"What happens if transports go in the wrong order?",
"Objects may be missing or overwritten, causing errors."
]
}
],
[
"Tools",
"Which tools do you use for SAP test automation?",
"**Why they ask:** automation.\n\n**Answer:**\n\"Tricentis Tosca, SAP's own test tools like eCATT and CBTA, and Worksoft. Tosca's model-based approach handles SAP GUI and Fiori well.\"\n\nTip: Name your tool.",
"B",
"M",
null,
{
"f": [
"What is eCATT?",
"SAP's built-in extended computer-aided test tool."
]
}
],
[
"Fiori",
"How is testing Fiori apps different from SAP GUI?",
"**Why they ask:** UI testing.\n\n**Answer:**\n\"Fiori is web-based, so I test across browsers and devices, check responsive behavior and roles, and use web automation tools. SAP GUI uses transaction codes and screen-based automation.\"\n\nTip: Browser and role testing.",
"B",
"M",
null,
{
"f": [
"What controls Fiori app access?",
"Roles and catalogs assigned to users."
]
}
],
[
"Integration",
"How do you test end-to-end SAP processes?",
"**Why they ask:** E2E.\n\n**Answer:**\n\"Test full flows like order to cash across SD, MM and FI, checking documents and accounting at each step, plus interfaces to external systems.\"\n\nTip: Check accounting at each step.",
"D",
"M",
null,
{
"f": [
"What document shows accounting in SAP?",
"The FI accounting document created from logistics transactions."
]
}
]
]);
