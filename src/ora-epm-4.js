// ora-epm — top up to 50+ (Oracle EPM Cloud Consultant)
QB["ora-epm"] = (QB["ora-epm"] || []).concat([
[
"Hybrid Cubes",
"What is a hybrid BSO cube and why is it recommended for Planning now?",
"**Why they ask:** current best practice.\n\n**Answer:**\n\"Hybrid gives you a BSO cube — with write-back, member formulas and supporting detail — but uses dynamic upper-level aggregation like ASO, so you get speed without pre-aggregating everything into stored blocks. It largely removes the old trade-off where BSO was flexible but slow to consolidate. I default to hybrid for new Planning cubes unless something specific rules it out.\"\n\nTip: Hybrid = BSO flexibility with ASO-like aggregation speed.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What problem did hybrid solve from classic BSO?",
"Slow aggregation and heavy pre-calculation of upper levels."
]
}
],
[
"Dense Sparse",
"How do dense and sparse dimensions affect a BSO application?",
"**Why they ask:** Essbase fundamentals.\n\n**Answer:**\n\"Dense dimensions, usually Account and Period, make up each data block; sparse ones, like Entity and Scenario, define which blocks exist. Poor dense/sparse choices create huge sparse combinations and block explosion, hurting performance and size. I design the configuration so blocks are reasonably dense and the number of potential blocks stays controlled.\"\n\nTip: Dense defines the block; sparse defines how many blocks exist.",
"D",
"S",
null,
{
"f": [
"What's the symptom of a bad sparse design?",
"Block explosion — slow calcs and a bloated database."
]
}
],
[
"Substitution Variables",
"How do you use substitution variables in Planning?",
"**Why they ask:** maintainability.\n\n**Answer:**\n\"I define variables like current month and current year once, then reference them in forms, rules and reports, so rolling the application forward each period is a single update instead of editing dozens of objects. For example, a form showing the current forecast month just reads the variable. It's basic hygiene that saves a lot of monthly rework.\"\n\nTip: Set period variables once; reference them everywhere.",
"B",
"M",
null,
{
"t": 1,
"f": [
"What breaks if you hardcode the month instead?",
"You edit every form and rule at each period roll."
]
}
],
[
"Valid Intersections",
"What problem do valid intersections solve on a form?",
"**Why they ask:** data quality.\n\n**Answer:**\n\"They stop users entering data into combinations that make no sense — say, a revenue account against a cost-center-only entity — by greying out or hiding invalid cells. It keeps the data clean at entry rather than cleaning it up later. I define them from the business rules about which combinations are meaningful.\"\n\nTip: Block nonsensical combinations at entry with valid intersections.",
"D",
"M",
null,
{
"f": [
"Why enforce this at entry instead of fixing later?",
"Bad intersections distort rollups and are hard to trace."
]
}
],
[
"Data Maps",
"How do you move data from a Planning BSO cube to a reporting ASO cube?",
"**Why they ask:** multi-cube design.\n\n**Answer:**\n\"I use a Data Map to define the mapping between the cubes and Smart Push to move the relevant slice automatically when a user saves a form, so reporting is near real-time. For bulk moves I run the data map on a schedule. It lets planners work in BSO while reporting runs fast on ASO.\"\n\nTip: Data Map plus Smart Push pushes the form's data to the ASO cube on save.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why keep a separate ASO cube for reporting?",
"ASO aggregates large reporting queries much faster."
]
}
],
[
"Data Integration",
"How does Data Integration differ from EPM Automate?",
"**Why they ask:** tool clarity.\n\n**Answer:**\n\"Data Integration, formerly Data Management, is the mapping-and-loading engine — it maps source members like Fusion GL accounts to EPM members and loads actuals. EPM Automate is the automation client that scripts tasks: run the integration, run rules, take snapshots, import and export. One maps and loads data; the other orchestrates jobs unattended.\"\n\nTip: Data Integration maps and loads; EPM Automate scripts the jobs.",
"D",
"S",
null,
{
"f": [
"What loads Fusion GL actuals into EPM?",
"Data Integration with a mapping, often triggered by EPM Automate."
]
}
],
[
"Groovy Use Cases",
"Give concrete examples of where Groovy adds value over a standard business rule.",
"**Why they ask:** real Groovy understanding.\n\n**Answer:**\n\"Calculating only the cells a user actually changed on save instead of the whole cube, enforcing data validations with a clear message, building dynamic run-time prompts, and integrating — like calling a REST service. A classic win is a save-time rule that recalculates just the edited rows, turning a two-minute calc into a couple of seconds.\"\n\nTip: Groovy shines at edited-cell calcs, validation and dynamic logic.",
"D",
"S",
null,
{
"t": 1,
"f": [
"Why is calculating only changed cells valuable?",
"It cuts calc time dramatically on large forms."
]
}
],
[
"ARCS Types",
"What's the difference between Reconciliation Compliance and Transaction Matching in ARCS?",
"**Why they ask:** ARCS depth.\n\n**Answer:**\n\"Reconciliation Compliance manages the period-end process — preparers reconcile accounts, reviewers approve, with risk ratings and aging. Transaction Matching matches high-volume transactions, like intercompany or bank items, automatically to clear them. You use Compliance for the sign-off workflow and Matching to handle the volume behind reconciliations like suspense or clearing accounts.\"\n\nTip: Compliance is the sign-off workflow; Matching clears high volume automatically.",
"D",
"S",
null,
{
"f": [
"When would you add Transaction Matching?",
"For accounts with thousands of items to match, like bank or intercompany."
]
}
],
[
"ARCS Formats",
"How do reconciliation formats and auto-reconciliation work in ARCS?",
"**Why they ask:** configuration.\n\n**Answer:**\n\"A format defines what a reconciliation looks like — balance comparison versus account analysis — and what the preparer must provide. Auto-reconciliation can complete low-risk recs automatically when, say, the balance is zero or unchanged, so people focus on the ones that matter. I set risk ratings so high-risk accounts always get manual review.\"\n\nTip: Formats shape the rec; auto-rec clears the low-risk ones.",
"D",
"S",
null,
{
"f": [
"Why auto-reconcile zero-balance accounts?",
"To free preparers for genuinely risky reconciliations."
]
}
],
[
"FCCS Methods",
"How does FCCS handle different consolidation methods and partial ownership?",
"**Why they ask:** consolidation depth.\n\n**Answer:**\n\"Ownership management drives the method: full consolidation for controlled subsidiaries, equity method for associates, proportional where applicable, with non-controlling interest calculated for partial ownership. You set ownership percentages and FCCS applies the right treatment and NCI. Getting ownership and method right is what makes the consolidated result correct.\"\n\nTip: Ownership percentages drive method and NCI in FCCS.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What is non-controlling interest?",
"The share of a subsidiary not owned by the parent."
]
}
],
[
"Currency Translation Adjustment",
"What is CTA and how does FCCS produce it?",
"**Why they ask:** multi-currency consolidation.\n\n**Answer:**\n\"CTA, the cumulative translation adjustment, is the balancing amount from translating a subsidiary's balance sheet at closing rates while income statement items use average rates. FCCS calculates it automatically so the translated balance sheet still balances, and posts it to equity. If CTA looks wrong, I check the rates and the account type settings driving which rate applies.\"\n\nTip: CTA balances the books when rates differ across statements.",
"D",
"S",
null,
{
"f": [
"Where does CTA land?",
"In equity, as a separate translation reserve."
]
}
],
[
"Scenario Version",
"How do you use the Scenario and Version dimensions in Planning?",
"**Why they ask:** model structure.\n\n**Answer:**\n\"Scenario separates the kind of data — Actual, Budget, Forecast — usually with its own time span and assumptions. Version separates iterations within a scenario — Working versus Final, or best-versus-worst case. So Forecast/Working is where planners iterate, and you copy to Forecast/Final when locked. Keeping them distinct keeps the model clean and comparisons meaningful.\"\n\nTip: Scenario = type of plan; Version = iteration of it.",
"B",
"M",
null,
{
"f": [
"Why keep a Working and a Final version?",
"So you can iterate freely without touching the locked numbers."
]
}
],
[
"Approvals",
"How does the approvals process work in Planning?",
"**Why they ask:** planning workflow.\n\n**Answer:**\n\"You define approval units — typically entity by scenario and version — and a promotional path of owners and reviewers. A planner submits their unit up the path; each reviewer approves or sends it back. It gives finance control and an audit trail over who signed off on which part of the plan, and it locks data once promoted.\"\n\nTip: Approval units move up a promotional path of owners and reviewers.",
"B",
"M",
null,
{
"f": [
"What does promoting an approval unit do to the data?",
"It passes ownership upward and locks it from the planner."
]
}
],
[
"LCM Snapshots",
"How do you migrate or back up an EPM application?",
"**Why they ask:** operations.\n\n**Answer:**\n\"Lifecycle Management snapshots capture the application artifacts and data; there's a nightly maintenance snapshot, and I can export a snapshot and import it into another environment to migrate or restore. EPM Automate scripts this so backups and promotions run unattended. Before a risky change I take an on-demand snapshot so I can roll back.\"\n\nTip: LCM snapshots back up and migrate; automate them with EPM Automate.",
"D",
"M",
null,
{
"f": [
"What do you do before a risky metadata change?",
"Take an on-demand snapshot so you can restore."
]
}
],
[
"Smart View Ad Hoc",
"How do power users analyze EPM data in Smart View?",
"**Why they ask:** end-user tool.\n\n**Answer:**\n\"They do ad-hoc analysis in Excel — retrieving a grid, then pivoting, zooming in and out of the hierarchy, and keeping only or removing members to drill into variances. Where the connection allows, they can submit data back. It gives finance the familiarity of Excel with live EPM data, which is why adoption is high.\"\n\nTip: Smart View is live EPM data with Excel's flexibility.",
"B",
"E",
null,
{
"f": [
"What's the risk of heavy ad-hoc Smart View use?",
"Huge retrievals that strain the cube if members aren't limited."
]
}
],
[
"Time Balance",
"What are time balance settings and why do they matter?",
"**Why they ask:** account behavior.\n\n**Answer:**\n\"Time balance tells the cube how an account rolls up over periods. A flow account like revenue sums across months to a quarter; a balance account like headcount or cash should show the last period's value, not a sum. Setting this wrong makes a balance account like inventory add up twelve months into a nonsense annual figure.\"\n\nTip: Flow accounts sum; balance accounts take the ending value.",
"D",
"S",
null,
{
"t": 1,
"f": [
"What time balance would you set for cash?",
"Balance — last/ending, not a sum of the periods."
]
}
],
[
"Rule Debugging",
"A business rule runs but produces wrong numbers. How do you debug it?",
"**Why they ask:** troubleshooting.\n\n**Answer:**\n\"I check the POV and FIX scope first — rules often calculate the wrong slice. Then I verify the calculation order and dependencies, whether blocks exist for the target cells, and test on a small isolated intersection where I can hand-check the math. Wrong numbers are usually scope or missing blocks, not the formula itself.\"\n\nTip: Check the FIX scope and block existence before the formula.",
"D",
"S",
null,
{
"f": [
"Why can a calc skip cells entirely?",
"The target blocks don't exist, so there's nothing to calculate on."
]
}
],
[
"PCMCS",
"When would you bring in Profitability and Cost Management?",
"**Why they ask:** module breadth.\n\n**Answer:**\n\"When finance needs to allocate costs and see true profitability by product, customer or channel — spreading shared costs through driver-based allocations with full traceability of how a cost reached a result. Planning and FCCS don't do multi-stage allocation modeling well; PCMCS is built for that cost-to-profit transparency and 'what drove this margin' analysis.\"\n\nTip: PCMCS is for driver-based cost allocation and profitability by dimension.",
"D",
"S",
null,
{
"f": [
"What makes PCMCS allocations defensible?",
"Full traceability of how each cost flowed to a result."
]
}
]
]);
