// Cash Management & Treasury — part 2: deeper setup, reconciliation, controls, integrations, scenarios.
QB['ora-mod-cm'] = (QB['ora-mod-cm'] || []).concat([
['Bank Accounts', 'What do you set on a bank account in Fusion, and which settings matter most for Finance?', `**Why they ask:** bank account setup drives payments, receipts and reconciliation.

**Answer:**
"The legal entity owner, currency, account use (Payables, Receivables, Payroll), GL cash and cash clearing accounts, reconciliation differences account, the rule set for autoreconciliation, statement parse rules, multi-currency allowed, and payment documents for checks. Account use controls which modules can see the account; the cash and clearing accounts drive accounting; and the rule set decides auto-match behavior."

Tip: Mention account use — a common reason an account is missing in AP or AR.`, 'B', 'M', null, {t:1, f:['Why can\'t AP see a new bank account?', 'Usually the account use for Payables isn\'t enabled or the business unit access isn\'t granted.']}],
['Bank Accounts', 'How do you secure who can see and use bank accounts?', `**Why they ask:** bank data is sensitive.

**Answer:**
"Bank account security in Fusion controls which users can view or use accounts, by granting access to specific accounts or by business unit. I combine it with segregation of duties: people who maintain bank accounts can't create payments or approve them, and changes to bank details are audited and reviewed."

Tip: Treat bank detail changes as a fraud risk.`, 'D', 'S', null, {f:['What report would you review monthly?', 'An audit report of bank account and supplier bank detail changes.']}],
['Statements', 'What is the difference between a previous-day and a current-day statement?', `**Why they ask:** shows treasury awareness.

**Answer:**
"A previous-day statement is the final statement of yesterday's activity, used for reconciliation. A current-day or intraday statement shows today's activity so far, used for cash positioning and liquidity decisions, not reconciliation. Fusion can load both, and keeps intraday data separate from reconciled statements."

Tip: Reconcile previous-day; manage liquidity with current-day.`, 'B', 'M', null, {f:['Which formats carry intraday data?', 'BAI2 intraday files and MT942 messages; previous-day usually comes as BAI2, MT940 or CAMT.053.']}],
['Statements', 'What are BAI2, MT940 and CAMT.053?', `**Why they ask:** bank format knowledge.

**Answer:**
"They're bank statement formats. BAI2 is common in the US, with type codes for each transaction. MT940 is the SWIFT statement format used widely outside the US. CAMT.053 is the ISO 20022 XML statement, richer in remittance data and becoming the global standard. Fusion supports all three, and the format affects how much detail parse rules can use."

Tip: Mention ISO 20022 as the direction of travel.`, 'B', 'M', null, {f:['Why does CAMT.053 help reconciliation?', 'It carries richer, structured references and remittance details, which improves auto-matching.']}],
['Statements', 'How do transaction codes map bank lines in Fusion?', `**Why they ask:** mapping drives matching and external transactions.

**Answer:**
"Each bank line has a code, like a BAI2 type code. In Fusion you map codes to a transaction type, such as ACH, check, wire, fee or interest, and a direction. Matching rules and transaction creation rules use those types. Unmapped codes cause lines to sit unreconciled, so I review new codes from banks after go-live."

Tip: New bank codes after go-live are a common surprise.`, 'D', 'M', null, {f:['What happens to a line with an unmapped code?', 'It loads but won\'t match rules that filter by transaction type, so it stays for manual reconciliation.']}],
['Reconciliation', 'Explain one-to-one, one-to-many, many-to-one and many-to-many matching.', `**Why they ask:** match types drive auto-reconciliation design.

**Answer:**
"One-to-one matches one statement line to one transaction, like a single check. One-to-many matches one bank line to several transactions, like a deposit made of many receipts. Many-to-one matches several lines to one transaction, like a wire split by the bank. Many-to-many matches groups on both sides, used carefully for things like card settlements. I put the most precise rules first in the rule set."

Tip: Order rules from most precise to most flexible.`, 'D', 'S', null, {t:1, f:['Why put precise rules first?', 'So exact matches are made confidently before looser rules could pair the wrong items.']}],
['Reconciliation', 'How do tolerance rules work, and what risk do they carry?', `**Why they ask:** tolerances can hide errors.

**Answer:**
"Tolerance rules let a match succeed with small date or amount differences, like a deposit a day late or a bank fee taken from a wire. Amount differences can be written off to a reconciliation differences account. The risk is hiding real errors, so I keep amount tolerances small, review the differences account monthly and exclude high-risk account types."

Tip: Review the reconciliation differences account every close.`, 'D', 'M', null, {f:['What is a typical date tolerance?', 'A few days, depending on bank posting behavior.']}],
['Reconciliation', 'How do you unreconcile and fix a wrong match?', `**Why they ask:** practical support skill.

**Answer:**
"In the reconciliation workspace I find the reconciled group and unreconcile it. The statement line and transactions return to unreconciled, and if accounting was created at reconciliation, like cash clearing, it's reversed. Then I match correctly and review why the rule matched wrongly, adjusting the rule if needed."

Tip: Always fix the rule, not just the match.`, 'B', 'M', null, {f:['Can you unreconcile in a closed period?', 'Accounting impacts land in an open period; coordinate with GL if the original period is closed.']}],
['Accounting', 'When does Cash Management create its own accounting?', `**Why they ask:** tests what CM posts versus AP and AR.

**Answer:**
"CM accounts external cash transactions like bank fees and interest, bank account transfers, and reconciliation of payments or receipts when cash clearing is used — moving amounts from clearing to cash at reconciliation. Payments and receipts themselves are accounted in Payables and Receivables. Accounting runs through SLA with Cash Management as the subledger."

Tip: Separate what CM posts from what AP and AR post.`, 'D', 'M', null, {t:1, f:['Why use a cash clearing account?', 'So GL cash only reflects what has actually cleared the bank.']}],
['External Transactions', 'How would you automate bank fees and interest postings?', `**Why they ask:** a common auto-reconciliation win.

**Answer:**
"Define transaction creation rules that match statement lines by transaction code and description, like 'SERVICE CHARGE', and create external cash transactions with the right account and description. Autoreconciliation then reconciles the line to the new transaction automatically. This removes manual journals for routine fees."

Tip: Give the auto-match rate you achieved.`, 'B', 'M', null, {f:['Where does the external transaction account come from?', 'The transaction creation rule specifies the offset account, often by bank account.']}],
['Cash Positioning', 'How would you set up daily cash positioning for treasury?', `**Why they ask:** treasury value.

**Answer:**
"Load intraday and previous-day statements, include expected flows from AP payments due, AR receipts expected, payroll and debt, and present balances by bank, currency and entity in the cash position. Treasury uses it each morning to decide transfers, investments or borrowing. I agree which sources count as forecast versus actual."

Tip: Mention morning cash meeting use.`, 'D', 'S', null, {f:['What sources feed a cash forecast?', 'AP payments, AR receipts, payroll, purchase orders, sales orders, and manual items like debt or tax.']}],
['Payments', 'How do payment files reach the bank, and how do you get status back?', `**Why they ask:** end-to-end payment flow.

**Answer:**
"Payments creates a payment file, often ISO 20022 pain.001, transmitted securely by host-to-host connection, SFTP or a bank connectivity partner. The bank returns acknowledgments like pain.002 for file and payment status, which Fusion can process to update payment status. Exceptions, like rejected payments, are investigated and voided or reissued."

Tip: Mention pain.001 and pain.002.`, 'D', 'S', null, {f:['What do you do with a rejected payment?', 'Find the reason, correct supplier bank data if needed, void and reissue, and confirm the invoice is open again.']}],
['Treasury', 'What is in-house banking or a payment factory, and how does Fusion support it?', `**Why they ask:** enterprise treasury design.

**Answer:**
"A payment factory centralizes payments for many entities through one hub and fewer bank connections. Fusion supports paying on behalf of other business units through shared service setups and payment process profiles, with intercompany settlement between entities. Full in-house banking with internal accounts and interest usually needs a treasury system."

Tip: Be honest about what needs a separate treasury system.`, 'D', 'X', null, {f:['What is the main benefit of a payment factory?', 'Fewer bank connections, standard controls, and better visibility and pricing.']}],
['Fraud', 'How do you protect against business email compromise and payment fraud?', `**Why they ask:** a top finance risk.

**Answer:**
"Verify any supplier bank change by calling a known number, not the one in the email; require approval for bank detail changes; hold first payments to new bank accounts for review; segregate who changes bank details from who pays; use positive pay; and monitor audit reports. Staff training is key, since most attacks are social engineering."

Tip: Call-back verification is the single best control.`, 'B', 'M', null, {t:1, f:['What is positive pay?', 'Sending the bank a list of issued checks so it rejects checks that don\'t match.']}],
['Period Close', 'What does a Cash Management period close look like?', `**Why they ask:** close discipline.

**Answer:**
"Load all statements for the period, run autoreconciliation, work the manual exceptions, create and account external transactions, run create accounting for CM, review the bank statement reconciliation report and the cash-to-GL reconciliation, then close the CM period."

Tip: Mention the cash to GL reconciliation report.`, 'B', 'M', null, {f:['What do you check in the reconciliation report?', 'Statement balance, unreconciled items, and GL cash balance reconciling with explanations.']}],
['Reporting', 'Which reports reconcile bank to GL cash?', `**Why they ask:** auditors want this.

**Answer:**
"The Bank Statement Reconciliation report shows statement balance, reconciled and unreconciled items. The Cash to General Ledger Reconciliation report compares CM and GL cash by account. OTBI cash management subject areas help analysis. I keep monthly reconciliations signed off with explanations for every open item."

Tip: Explain every open item older than a month.`, 'B', 'M', null, {f:['What are common reconciling items?', 'Outstanding checks, deposits in transit, bank errors and unposted fees.']}],
['Scenario', 'Auto-match rates dropped from 90% to 60% after a bank changed formats. What do you do?', `**Why they ask:** real troubleshooting.

**Answer:**
"Compare old and new statement files: new transaction codes, changed reference positions or descriptions. Update code mappings and parse rules, test with the new files, and reload or rerun autoreconciliation for affected days. Then add a step to the bank change process: test new formats before cutover."

Tip: Parse rules usually break when references move.`, 'D', 'S', null, {f:['How do you test a new bank format safely?', 'Load sample files in test, run autoreconciliation and compare results to production.']}],
['Scenario', 'A statement failed to load. How do you troubleshoot?', `**Why they ask:** daily support.

**Answer:**
"Check the import process output for the error, confirm the file format and bank account number match setup, check for duplicate statements already loaded, check transaction codes and the balance validation between opening and closing balances. Fix setup or ask the bank for a corrected file, then reload."

Tip: Duplicate statements are a common cause.`, 'B', 'M', null, {f:['What does balance validation check?', 'That opening balance plus lines equals the closing balance.']}],
['Implementation', 'What do you test for Cash Management in SIT and UAT?', `**Why they ask:** test coverage.

**Answer:**
"Statement load for every bank and format, parse rules, each matching rule, tolerances, external transaction creation, transfers, payment files and acknowledgments end to end with the bank, cash positioning, accounting and reconciliation reports. Bank testing needs early scheduling because banks have lead times."

Tip: Book bank test windows early.`, 'B', 'M', null, {f:['Why do banks slow projects down?', 'They need test file exchanges, certificates and onboarding that can take weeks.']}],
['Why CM', 'What would you say to a client who wants to reconcile banks in Excel instead of Fusion?', `**Why they ask:** value articulation.

**Answer:**
"Excel works but doesn't scale, has no audit trail and depends on individuals. Fusion autoreconciliation can match most lines automatically, creates fee and interest entries, gives a reconciliation report for auditors and frees staff for exceptions. I'd show the auto-match rate in a pilot to prove it."

Tip: Offer a pilot with real statements.`, 'B', 'M', null, {f:['What auto-match rate is realistic?', 'Often 80–95% with good references and rules, depending on bank data quality.']}]
]);
