// Oracle Fusion Projects (PPM) Functional Consultant
QB["ora-ppm-fc"] = (QB["ora-ppm-fc"] || []).concat([
[
"Role Overview",
"Tell me about your Fusion Projects (PPM) experience.",
"**Why they ask:** context.\n\n**Answer:**\n\"I've configured Project Costing, Billing and Contracts, set up project types, templates, expenditure types and rate schedules, designed burdening, integrated AP, Procurement and Time with Projects, and supported revenue and invoicing cycles and capital projects to Fixed Assets.\"\n\nTip: Name modules and industries.",
"B",
"M",
null,
{
"t": 1,
"f": [
"Which industry was it for?",
"Describe the client's project types, such as construction or services."
]
}
],
[
"Setup",
"What are the key Project Financial Management setups?",
"**Why they ask:** configuration.\n\n**Answer:**\n\"Project units and business unit assignments, accounting calendars, expenditure types and categories, project types and templates, rate schedules and labor costing rules, burden structures and schedules, contract types, bill plans and revenue methods, and SLA rules.\"\n\nTip: Project unit first.",
"B",
"M",
null,
{
"f": [
"What is a project unit?",
"An organizational unit that groups project setup and controls reference data."
]
}
],
[
"Templates",
"How do you design project templates?",
"**Why they ask:** standardization.\n\n**Answer:**\n\"One template per project type or business model, with standard tasks, transaction controls, organizations, billing settings and team roles. Templates make projects consistent and reduce setup errors.\"\n\nTip: Consistency.",
"B",
"M",
null,
{
"f": [
"What are transaction controls?",
"Rules that limit which expenditures can be charged to a project or task."
]
}
],
[
"Billing",
"How do you configure billing for a time and materials contract?",
"**Why they ask:** billing setup.\n\n**Answer:**\n\"Create a contract type and contract with lines linked to projects, a bill plan with a T&M method using bill rate schedules or markups, invoice format, and a revenue plan, usually as incurred. Then generate invoices and revenue on schedule.\"\n\nTip: Bill plan and revenue plan.",
"D",
"M",
null,
{
"t": 1,
"f": [
"How do you handle a fixed-price contract?",
"Use percent complete or milestone methods for billing and revenue."
]
}
],
[
"Revenue",
"How is percent-complete revenue configured?",
"**Why they ask:** revenue setup.\n\n**Answer:**\n\"Use a percent complete revenue method on the revenue plan, based on cost-to-cost or physical percent complete entered by project managers. Revenue equals contract value times percent complete minus revenue recognized before.\"\n\nTip: Forecast accuracy matters.",
"D",
"M",
null,
{
"f": [
"What drives cost-to-cost percent complete?",
"Actual cost divided by estimated total cost from the forecast."
]
}
],
[
"Integrations",
"How do costs from other modules reach Projects?",
"**Why they ask:** integration.\n\n**Answer:**\n\"Payables, Receipt Accounting, Cost Management, Time and Labor and Expenses send project-tagged transactions; Import Costs creates expenditure items. Third-party costs load through FBDI. Most of these costs are already accounted by the source.\"\n\nTip: Import Costs.",
"B",
"M",
null,
{
"f": [
"What happens if Import Costs fails?",
"Lines go to unprocessed costs with errors to correct."
]
}
],
[
"Labor",
"How do you set up labor costing?",
"**Why they ask:** labor.\n\n**Answer:**\n\"Create cost rate schedules by person or job, labor costing rules, and assign them to organizations by date. Hours from time cards are costed at the rate in effect on the work date.\"\n\nTip: Effective dates.",
"B",
"M",
null,
{
"f": [
"Can a project override rates?",
"Yes, with project-level rate overrides."
]
}
],
[
"Capital Projects",
"How do capital projects work with Fixed Assets?",
"**Why they ask:** capitalization.\n\n**Answer:**\n\"Costs accumulate as CIP, project assets are defined with FA category and book, the in-service date triggers Generate Asset Lines and transfer to FA Mass Additions, where FA posts the asset.\"\n\nTip: Projects to Mass Additions.",
"D",
"M",
null,
{
"f": [
"Which module owns asset categories?",
"Fixed Assets; Projects only references them."
]
}
],
[
"Testing",
"What do you test for Projects in SIT?",
"**Why they ask:** testing.\n\n**Answer:**\n\"Cost flows from each source, burdening, revenue and invoicing for each contract type, transfers and adjustments, capitalization, accounting to GL, and reports like WIP and margin.\"\n\nTip: All cost sources.",
"B",
"M",
null,
{
"f": [
"What's a common miss in testing?",
"Reversals and adjustments after invoicing."
]
}
],
[
"Scenario",
"A project manager says actual costs are missing. What do you check?",
"**Why they ask:** support.\n\n**Answer:**\n\"Check whether the source transaction had project details, whether Import Costs ran and its exceptions, transaction controls, task dates and project status. Then fix and re-import.\"\n\nTip: Start with import exceptions.",
"B",
"M",
null,
{
"f": [
"Can you load the missing costs manually?",
"Yes, as miscellaneous costs or by fixing and re-importing the source."
]
}
],
[
"Why PPM",
"Why Projects?",
"**Why they ask:** motivation.\n\n**Answer:**\n\"Projects connects every part of the business — procurement, HR, inventory, billing and finance — around jobs. It's challenging and valuable, especially for project-based companies.\"\n\nTip: Connects everything.",
"B",
"E",
null,
{
"f": [
"Which industries use Projects heavily?",
"Construction, engineering, professional services, government contractors and research."
]
}
]
]);
