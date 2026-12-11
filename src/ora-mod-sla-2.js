// SLA, Tax & Accounting Hub — part 2.
QB['ora-mod-sla'] = (QB['ora-mod-sla'] || []).concat([
['SLA Basics', 'What is an accounting event, event class and event type?', `**Why they ask:** the vocabulary of SLA.

**Answer:**
"An accounting event is a business action that needs accounting, like validating an invoice. Events are grouped into event classes, like Invoices or Payments, and finer event types, like Invoice Validated or Invoice Adjusted. SLA rules are defined at the event class level, with conditions on event types when needed."

Tip: Give AP examples.`, 'B', 'M', null, {t:1, f:["Why do event classes matter for design?", "Rules are attached per event class, so you must update every class that needs the change."]}],
['SLA Basics', 'What is the difference between an account rule and a segment rule?', `**Why they ask:** design choice.

**Answer:**
"An account rule returns a full account combination, either a constant, from a source, or from a mapping set. A segment rule returns only one segment's value and overlays it on the account. Segment rules are preferred when you only need to change, say, the cost center, because the rest of the account still comes from defaults."

Tip: Segment rules reduce maintenance.`, 'D', 'M', null, {f:["Can you combine them?", "Yes, an account rule builds the account and segment rules override specific segments."]}],
['SLA Basics', 'How do conditions and priorities work in account rules?', `**Why they ask:** rule logic.

**Answer:**
"An account rule can have several lines, each with a condition, like supplier type = Employee. SLA evaluates lines by priority and uses the first whose condition is true. A final line without conditions is the default. Ordering mistakes are a common cause of wrong accounts."

Tip: Always have a default line.`, 'D', 'M', null, {f:["What happens if no condition is met and there's no default?", "Accounting fails for that line with an error."]}],
['Journal Line Rules', 'What does a journal line rule control?', `**Why they ask:** structure knowledge.

**Answer:**
"Whether the line is debit or credit, the accounting class, conditions on when the line is created, whether to merge matching lines, how to link to prior entries for reversals and applications, and the supporting references and descriptions attached. The account rule is then assigned to it in the journal entry rule set."

Tip: Mention accounting class.`, 'D', 'M', null, {f:["What is a link journal line rule?", "A rule that links a line to a prior entry, like payment clearing linking to the invoice liability."]}],
['Descriptions', 'How do description rules help users?', `**Why they ask:** usability.

**Answer:**
"Description rules build journal header and line descriptions from sources, like 'Invoice 12345 – Supplier ABC'. Good descriptions make GL inquiries and reconciliations much easier and reduce drill-down time."

Tip: Small change, big usability gain.`, 'B', 'E', null, {f:["Where do descriptions appear?", "On subledger and GL journal lines, and in reports."]}],
['Mapping Sets', 'Give an example of a mapping set you would build.', `**Why they ask:** practical design.

**Answer:**
"Mapping supplier type to liability account: Employee maps to the employee payables account, Intercompany to the intercompany payable account, and everything else to trade payables. The account rule uses the mapping set with supplier type as input, so finance can maintain mappings without changing rules."

Tip: Let finance maintain mappings.`, 'B', 'M', null, {t:1, f:["Can a mapping set have more than one input?", "Yes, multi-input mapping sets combine sources like business unit and supplier type."]}],
['Custom Sources', 'When do you need a custom source and how do you create it?', `**Why they ask:** extending SLA.

**Answer:**
"When the standard sources don't hold the value needed, like a DFF value transformed by logic. In Fusion you can use DFF attributes as sources once registered, or create custom sources based on functions using existing sources. I keep custom sources minimal to reduce upgrade risk."

Tip: Use DFF sources before custom logic.`, 'D', 'S', null, {f:["What is the risk of custom sources?", "More maintenance and testing at each quarterly update."]}],
['Accounting Methods', 'Why would a company use different accounting methods for different ledgers?', `**Why they ask:** multi-GAAP.

**Answer:**
"For example, the primary ledger uses US GAAP rules while a secondary ledger uses local GAAP or IFRS rules, like different revenue or capitalization treatments. Each ledger is assigned its own method, so one transaction creates different accounting per ledger."

Tip: Tie to secondary ledgers.`, 'D', 'S', null, {f:["Do reporting currency ledgers need a different method?", "No, reporting currencies convert the primary ledger's accounting; they don't have their own rules."]}],
['Troubleshooting', 'Create Accounting completed with errors. How do you troubleshoot?', `**Why they ask:** daily support.

**Answer:**
"Review the Create Accounting execution report for error messages, such as invalid account combinations, cross-validation failures, closed periods or missing mapping values. Use the subledger journal entry diagnostics if needed. Fix setup or source data, then rerun accounting."

Tip: CVR failures are a top cause.`, 'B', 'M', null, {f:["How do you turn on SLA diagnostics?", "Set the diagnostics profile option, run Create Accounting, then run the diagnostics report."]}],
['Manual Entries', 'When would you create manual subledger journal entries?', `**Why they ask:** correction approaches.

**Answer:**
"For corrections that should live in the subledger with traceability, like reclassifying an AP expense account without changing the invoice. Manual subledger entries are available for some subledgers and keep the audit trail in SLA, unlike GL journals."

Tip: Keep subledger-to-GL reconciliation clean.`, 'D', 'M', null, {f:["Why not use a GL journal?", "GL journals break the subledger-to-GL reconciliation and lose traceability."]}],
['Transfer to GL', 'What does Transfer to GL and summarization do?', `**Why they ask:** posting flow.

**Answer:**
"Final subledger entries are transferred to GL as journals. The ledger option decides whether lines are summarized by account and period or kept in detail. Summarization reduces GL volume; detail stays in SLA for drill-down."

Tip: Summarization doesn't lose detail.`, 'B', 'M', null, {f:["Can you post automatically?", "Yes, with the Post in GL option when running Create Accounting."]}],
['Tax', 'What are tax determination factors and rules?', `**Why they ask:** tax setup depth.

**Answer:**
"Determining factors are inputs like ship-to location, product classification, party classification and transaction type. Tax rules use them to decide place of supply, taxability, tax status, rate and recoverability. Rules are evaluated by priority, with defaults when none apply."

Tip: Explain defaults.`, 'D', 'S', null, {f:["What is place of supply?", "The location that decides which jurisdiction's tax applies."]}],
['Tax', 'How do you manage tax exemptions in Fusion?', `**Why they ask:** common US requirement.

**Answer:**
"Record customer exemptions with certificate numbers, jurisdictions and effective dates, and link them to tax rules so exempt transactions don't charge tax. With a partner engine like Vertex or Avalara, exemptions are often managed in the engine. I make sure certificates are tracked for audits."

Tip: Certificates must be audit-ready.`, 'B', 'M', null, {f:["What happens when a certificate expires?", "Tax should be charged again until a valid certificate is received."]}],
['Accounting Hub', 'How does Accounting Hub process external transactions?', `**Why they ask:** FAH design.

**Answer:**
"Register the source system and define the transaction objects, sources, event classes and accounting rules. External transactions are loaded into the transaction objects, Create Accounting runs with those rules, and journals go to GL with drill-down to the source data. It gives controlled, rule-based accounting for systems like billing or policy admin."

Tip: Mention insurance or banking as typical users.`, 'D', 'S', null, {f:["Why not just import GL journals?", "FAH keeps rules, detail and audit trail in Fusion rather than in the source system."]}],
['Testing', 'How do you test an SLA rule change before production?', `**Why they ask:** rigor.

**Answer:**
"Build an expected-entries matrix with finance for each scenario, including reversals. Create transactions in test, run Create Accounting in draft, compare to the matrix, then final. Check edge cases like cancelled invoices and mixed lines. Keep the matrix as evidence for SOX."

Tip: Include reversals in the matrix.`, 'D', 'M', null, {t:1, f:["Why test reversals specifically?", "They use link rules and can create unexpected accounts if not covered."]}],
['Scenario', 'Finance wants all freight on AP invoices to go to a single freight account by business unit. How do you do it?', `**Why they ask:** practical change.

**Answer:**
"Create a mapping set or account rule that sets the natural account to freight and takes company and cost center from the business unit or existing rules. Attach it to the freight journal line in the AP invoice event class, test in draft, and activate."

Tip: Use a segment rule for natural account only.`, 'B', 'M', null, {f:["What about freight already accounted?", "It stays; use manual subledger entries or GL reclasses for past items if needed."]}],
['Scenario', 'After a quarterly update, some accounting changed. What do you check?', `**Why they ask:** update risk.

**Answer:**
"Read the release notes for SLA or seeded rule changes, compare active method versions, check whether seeded rules we rely on changed, and run regression scenarios. Custom rules copied from seeded ones don't change automatically, but new sources or events can affect them."

Tip: Regression packs should include accounting.`, 'D', 'S', null, {f:["How do you protect custom rules?", "Keep copies documented and run accounting regression tests each quarter."]}],
['Controls', 'Which SLA controls matter for SOX?', `**Why they ask:** compliance.

**Answer:**
"Restricted access to accounting setup, change management with approval and testing evidence for rule changes, review of subledger period close exceptions, reconciliation of subledgers to GL, and monitoring manual subledger entries."

Tip: Rule changes need test evidence.`, 'B', 'M', null, {f:["Who should approve rule changes?", "The controller or accounting policy owner, plus IT change management."]}],
['Why It Matters', 'Why is SLA often called the heart of Fusion Financials?', `**Why they ask:** big picture.

**Answer:**
"Because every subledger — AP, AR, FA, Cost, Projects, Receipt Accounting — creates accounting through SLA. Its rules decide what lands in GL, so good SLA design gives accurate, consistent accounting with full drill-down, and bad design creates reconciliation problems everywhere."

Tip: One engine, every subledger.`, 'B', 'M', null, {f:["Is SLA used in EBS too?", "Yes, SLA was introduced in EBS R12 and carried into Fusion."]}]
]);
