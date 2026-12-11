// Fixed Assets & Lease Accounting — part 2: setups, transactions, accounting, controls, scenarios.
QB['ora-mod-fa'] = (QB['ora-mod-fa'] || []).concat([
['Setup', 'What is the asset key flexfield and the location flexfield?', `**Why they ask:** core FA structures.

**Answer:**
"The category flexfield classifies assets, like Buildings.Office. The location flexfield records where assets are, like country, state and site. The asset key flexfield groups assets for other purposes, like a project or a program. Designing them well makes reporting and physical inventory easier."

Tip: Keep flexfields simple and useful for reporting.`, 'B', 'M', null, {f:["What goes in the asset key?", "Grouping not covered by category or location, like project or grant."]}],
['Setup', 'What do you define on an asset book?', `**Why they ask:** book controls accounting.

**Answer:**
"Ledger, calendar and prorate calendar, book class (corporate or tax), allowed transactions, default accounts like retirement gain and loss, depreciation and amortization options, and whether to allow mass changes. Each corporate book links to one ledger."

Tip: Mention book class.`, 'B', 'M', null, {f:["Can one ledger have several corporate books?", "Yes, a ledger can have more than one corporate book, but each book belongs to one ledger."]}],
['Depreciation', 'Explain straight-line, declining balance and MACRS.', `**Why they ask:** method knowledge.

**Answer:**
"Straight-line spreads cost evenly over life. Declining balance applies a rate to the net book value, so depreciation is higher early. MACRS is the US tax system with set recovery periods and tables, used in tax books. Fusion supports these as calculated, table-based or flat-rate methods."

Tip: MACRS belongs in tax books.`, 'B', 'M', null, {f:["Why do tax books differ from corporate books?", "Tax rules allow different methods and lives, often faster depreciation."]}],
['Depreciation', 'How do you handle a change in asset life?', `**Why they ask:** a common adjustment.

**Answer:**
"Change the remaining life in the asset's financial details. Under amortized treatment, the remaining net book value spreads over the new remaining life from now, which is the usual accounting for a change in estimate. Expensed treatment catches up depreciation in the current period, which is used for corrections."

Tip: Change in estimate means amortized.`, 'D', 'M', null, {t:1, f:["When would you expense the adjustment?", "When correcting an error in the original life rather than a change in estimate."]}],
['Mass Additions', 'What are mass additions queues and how do you work them?', `**Why they ask:** daily FA work.

**Answer:**
"Mass additions come from AP and Projects. Lines start in queues like New or On Hold; the asset accountant reviews them, merges or splits lines, assigns category, location and depreciation expense, and posts them. Lines can also be added to existing assets as cost adjustments."

Tip: Mention adding to existing assets.`, 'B', 'M', null, {t:1, f:["What does Post Mass Additions do?", "Creates assets or adjustments from posted lines."]}],
['Accounting', 'What entries does Fixed Assets create through the year?', `**Why they ask:** accounting fluency.

**Answer:**
"Additions: debit asset cost, credit clearing (AP or CIP clearing). Depreciation: debit depreciation expense, credit accumulated depreciation. Retirements: remove cost and accumulated depreciation, record proceeds and gain or loss. Transfers and reclassifications move balances between accounts. All go through SLA to GL."

Tip: Explain clearing accounts.`, 'B', 'M', null, {f:["Why use an AP clearing account for assets?", "AP debits clearing, and FA credits it at addition, so the clearing balance shows invoices not yet capitalized."]}],
['Reconciliation', 'How do you reconcile the AP asset clearing account?', `**Why they ask:** a common month-end task.

**Answer:**
"The clearing balance should equal invoice lines sent to FA but not yet added as assets. I compare the clearing account in GL to pending mass additions, investigate old items, and make sure lines aren't stuck on hold or deleted without accounting."

Tip: Aged clearing items are an audit red flag.`, 'D', 'M', null, {f:["What if a mass addition line was deleted?", "The clearing balance remains; it must be reclassified or expensed with approval."]}],
['Retirements', 'How do you reinstate a retired asset?', `**Why they ask:** correction handling.

**Answer:**
"If the retirement hasn't been processed by Calculate Gains and Losses, you can undo it. Once processed, use reinstatement in the same fiscal year, which reverses the retirement entries. Reinstatement in later years isn't allowed, so you'd re-add the asset."

Tip: Know the same-year limit.`, 'D', 'M', null, {f:["What does Calculate Gains and Losses do?", "Processes retirements and creates the gain or loss accounting."]}],
['Physical Inventory', 'How do you handle assets found missing during a physical count?', `**Why they ask:** controls.

**Answer:**
"Compare the count to the asset register, investigate missing items with the location owner, and if confirmed lost, retire them with approval. Found assets not in the register are reviewed and added if valid. I report results to management."

Tip: Retirements need documented approval.`, 'B', 'M', null, {f:["How often should you count assets?", "Typically yearly or on a cycle, with higher-risk assets more often."]}],
['Impairment', 'What triggers an impairment review?', `**Why they ask:** accounting judgment.

**Answer:**
"Events like damage, obsolescence, a big drop in market value, plans to dispose early, or declining performance. Under US GAAP, test recoverability with undiscounted cash flows, then write down to fair value. Under IFRS, compare carrying amount to recoverable amount. In Fusion, record the impairment against the asset."

Tip: Mention the GAAP versus IFRS difference.`, 'D', 'S', null, {f:["Can impairment be reversed?", "Under IFRS yes, in certain cases; under US GAAP no, for assets held and used."]}],
['Leases', 'How does ASC 842 lease accounting work in Fusion?', `**Why they ask:** lease accounting is common in FA roles.

**Answer:**
"Leases are recorded in Lease Accounting with terms, payments and discount rate. At commencement, Fusion books a right-of-use asset and lease liability at the present value of payments. Each period, it records interest and liability reduction, plus ROU amortization — or a straight-line single cost for operating leases under ASC 842. Payments flow to Payables."

Tip: Separate finance and operating lease expense patterns.`, 'D', 'S', null, {t:1, f:["How does IFRS 16 differ?", "IFRS 16 treats nearly all leases like finance leases, with separate interest and depreciation."]}],
['Leases', 'What happens at lease termination or purchase option exercise?', `**Why they ask:** lifecycle.

**Answer:**
"On early termination, the ROU asset and liability are removed and any difference is a gain or loss. If a purchase option is exercised, the ROU asset becomes an owned asset in Fixed Assets. Fusion supports these as lease amendments and terminations."

Tip: Mention transfer to Fixed Assets on purchase.`, 'D', 'M', null, {f:["What is a lease modification?", "A change to terms like payments or term that remeasures the liability and ROU asset."]}],
['Controls', 'Which SOX controls apply to Fixed Assets?', `**Why they ask:** compliance.

**Answer:**
"Approval of capitalization and capitalization thresholds, review of mass additions, depreciation run review, approval of retirements and impairments, reconciliation of FA to GL, physical inventory, and restricted access to setup changes like methods and lives."

Tip: Capitalization policy enforcement is key.`, 'B', 'M', null, {f:["What is a capitalization threshold?", "The minimum cost for an item to be capitalized instead of expensed."]}],
['Scenario', 'Depreciation is wrong for an asset because it was placed in service late. How do you fix it?', `**Why they ask:** common correction.

**Answer:**
"Change the date placed in service in the asset's financial details. Fusion recalculates depreciation from the correct date. Depending on settings, catch-up depreciation is booked in the current period. I document the reason and check whether other assets have the same issue."

Tip: Look for similar errors.`, 'B', 'M', null, {f:["Can you change the in-service date in a closed period?", "The change is processed in the current open period with catch-up."]}],
['Scenario', 'Finance wants FA reports by cost center. How do you deliver?', `**Why they ask:** reporting knowledge.

**Answer:**
"Cost center comes from the depreciation expense account on each asset assignment. Reports like Asset Register and depreciation reports can be grouped by expense account segments, or I build OTBI analyses on assignments. Accurate assignment at addition is key."

Tip: Assignments hold the cost center.`, 'B', 'M', null, {f:["What if an asset is shared by two cost centers?", "Split the assignment by units between the two expense accounts."]}],
['Implementation', 'What do you validate after converting fixed assets?', `**Why they ask:** conversion quality.

**Answer:**
"Asset counts, cost, accumulated depreciation and net book value by category and book, matching legacy and GL; depreciation for the first period compared to legacy; and sample asset checks for life, method and dates."

Tip: Run one depreciation period in test and compare.`, 'B', 'M', null, {f:["What is year-to-date depreciation in conversion?", "Depreciation already taken in the current year, loaded so annual totals stay correct."]}],
['Why It Matters', 'Why should finance leaders care about Fixed Assets setup?', `**Why they ask:** business value.

**Answer:**
"Assets are often a large part of the balance sheet, depreciation hits the P&L every month, and tax depreciation affects cash taxes. Wrong categories, lives or methods create audit findings and tax errors. Good FA design gives accurate numbers with little manual effort."

Tip: Link to tax cash impact.`, 'B', 'M', null, {f:["What is a common audit finding in FA?", "Assets still in service but fully depreciated or assets retired physically but still in the register."]}]
]);
