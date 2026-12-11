// Receivables, Collections & Revenue — part 2.
QB['ora-mod-ar'] = (QB['ora-mod-ar'] || []).concat([
['Transactions', 'What is the difference between an invoice, a debit memo, a credit memo and a chargeback?', `**Why they ask:** basic AR document types.

**Answer:**
"An invoice bills a customer for goods or services. A debit memo adds charges, like late fees or price corrections. A credit memo reduces what the customer owes, like for returns or pricing errors. A chargeback is created during receipt application when a customer short-pays and you want to track the difference as a new debit item to collect."

Tip: Mention that chargebacks come from receipt applications.`, 'B', 'E', null, {t:1, f:["When would you create a chargeback instead of an adjustment?", "When you still expect to collect the short-paid amount and want it tracked separately."]}],
['Transactions', 'How do transaction sources and numbering work?', `**Why they ask:** setup detail.

**Answer:**
"Transaction sources define how transactions are created — manual or imported — and control numbering, validation and defaults. Imported sources like those used by AutoInvoice decide what data must be supplied and how it's validated. Automatic numbering by source keeps sequences clean for audits."

Tip: Mention gapless numbering requirements in some countries.`, 'B', 'M', null, {f:["Why separate sources for each integration?", "So you can control validation, numbering and reporting by origin."]}],
['Accounting', 'How does AutoAccounting work in Fusion Receivables?', `**Why they ask:** AR account derivation.

**Answer:**
"AutoAccounting builds default revenue, receivable, freight, tax and unbilled accounts by taking each segment from sources like transaction type, salesperson, customer site or standard memo line. For example, company from transaction type and natural account from memo line. SLA can then override if needed. I keep AutoAccounting simple and use SLA for complex rules."

Tip: Say AutoAccounting works segment by segment.`, 'D', 'M', null, {t:1, f:["Why might revenue go to the wrong cost center?", "AutoAccounting takes it from a source, like salesperson, that isn't set correctly."]}],
['Receipts', 'What is the receipt lifecycle in Fusion?', `**Why they ask:** cash application flow.

**Answer:**
"Receipts are created manually, by lockbox or by automatic receipts, then applied to transactions. Depending on the receipt class, they may need remittance and clearance before they're confirmed as cash. Accounting moves from unapplied or on-account to applied, and from remitted to cleared cash. Reversals undo the receipt when payment fails."

Tip: Mention the receipt class controlling remittance and clearance.`, 'B', 'M', null, {f:["When do you need remittance?", "For receipts like checks or direct debits that must be sent to the bank before they clear."]}],
['Refunds', 'How do you refund a customer in Fusion?', `**Why they ask:** cross-module process.

**Answer:**
"For a credit balance or on-account cash, create a refund from AR, which sends a payment request to Payables. Payables pays it by check or electronic payment to the customer as a party. Accounting clears the credit in AR and creates the AP liability and payment."

Tip: Mention the AR-to-AP payment request.`, 'D', 'M', null, {f:["Can you refund a credit card receipt?", "Yes, through a credit card refund processed with the payment processor."]}],
['Write-offs', 'How do you handle small balance write-offs?', `**Why they ask:** efficiency with control.

**Answer:**
"Use receivables activities for write-offs with an approval limit by user. For small remaining balances on receipts, automatic write-off within a tolerance during application. For larger write-offs, adjustments with approval. I review write-off accounts monthly."

Tip: Approval limits are a SOX point.`, 'B', 'M', null, {f:["What are adjustment approval limits?", "Maximum amounts each user can adjust without higher approval."]}],
['Bad Debt', 'How is bad debt expense handled?', `**Why they ask:** accounting judgment.

**Answer:**
"Estimate an allowance for doubtful accounts based on aging and risk, usually as a GL journal or through a defined process. When a specific invoice is uncollectible, write it off against the allowance using an adjustment with the right activity. Recoveries reverse the write-off."

Tip: Separate estimate from specific write-off.`, 'D', 'M', null, {f:["What is CECL?", "Current Expected Credit Loss, a US standard requiring expected losses be estimated over the life of receivables."]}],
['Customers', 'How do you manage customer data quality?', `**Why they ask:** bad data breaks billing and collections.

**Answer:**
"Duplicate checks at creation, mandatory fields like bill-to and tax data, approval for new customers, regular duplicate merges, and ownership by a data team. For integrations, define the source of truth, like CRM, and sync to Fusion."

Tip: Name the source of truth.`, 'B', 'M', null, {f:["What happens when you merge two customers?", "Transactions and sites move to the surviving customer, with history preserved."]}],
['Statements', 'How do balance forward billing and consolidated invoices work?', `**Why they ask:** common customer request.

**Answer:**
"Balance forward billing sends one bill per period with the previous balance, payments, new transactions and the amount due, instead of separate invoices. It's set on the customer site with a billing cycle. Customers like it for fewer documents to pay."

Tip: Mention billing cycles.`, 'D', 'M', null, {f:["Who uses balance forward billing?", "Utilities, telecom and B2B customers with many small invoices."]}],
['Revenue', 'How does Revenue Management create contracts and allocate prices?', `**Why they ask:** ASC 606 implementation.

**Answer:**
"Source documents like sales orders and invoices are imported; contract identification rules group them into customer contracts; performance obligation rules group lines into obligations; standalone selling prices are used to allocate the transaction price; then revenue is recognized when obligations are satisfied, at a point in time or over time."

Tip: Use the five steps of ASC 606 in order.`, 'D', 'S', null, {t:1, f:["What are standalone selling prices?", "Prices at which you'd sell each item separately, used to allocate a bundle's price."]}],
['Collections', 'How do collection strategies work in Advanced Collections?', `**Why they ask:** collections design.

**Answer:**
"Customers are scored and assigned strategies based on risk. A strategy is a sequence of tasks, like a reminder email at 5 days past due, a call at 15, and a letter at 30. Collectors work tasks from their work queue. I tune strategies by customer segment and measure results like DSO and promise-to-pay rates."

Tip: Segment by risk.`, 'D', 'M', null, {f:["What is a promise to pay?", "A recorded commitment from the customer to pay by a date, tracked and followed up."]}],
['Reporting', 'How do you reconcile AR to the GL?', `**Why they ask:** close control.

**Answer:**
"Run the Receivables to Ledger Reconciliation report, comparing aging totals to GL receivable accounts. Investigate differences like unaccounted transactions, manual GL journals on receivable accounts and timing. Make sure all AR accounting is created and transferred before close."

Tip: Restrict manual journals to receivable accounts.`, 'B', 'M', null, {f:["What causes AR-GL differences most often?", "Manual GL journals and transactions not accounted or transferred."]}],
['Scenario', 'A customer pays one check for 30 invoices with no remittance. What do you do?', `**Why they ask:** real cash application.

**Answer:**
"Create the receipt and leave it unapplied or on account, then contact the customer for remittance details or use AutoMatch suggestions based on amounts and open items. Once identified, apply to the invoices. Longer term, ask the customer to send remittance electronically."

Tip: Fix the root cause with the customer.`, 'B', 'M', null, {f:["What is AutoMatch?", "A Fusion feature that recommends or applies receipts to transactions using matching rules."]}],
['Scenario', 'AutoInvoice rejected 500 lines at month-end. How do you handle it?', `**Why they ask:** pressure troubleshooting.

**Answer:**
"Group errors by type from the interface errors report — often one setup issue, like a missing customer site, inactive memo line or closed period. Fix the root cause, then resubmit. Communicate expected timing to finance. After close, add validation earlier in the integration."

Tip: Fix the root cause, not 500 lines one by one.`, 'D', 'M', null, {f:["Can you correct data in the interface?", "Yes, through the correction spreadsheet or by fixing source data and reimporting."]}],
['Controls', 'Which SOX controls matter in Receivables?', `**Why they ask:** compliance.

**Answer:**
"Approval of credit memos and adjustments, credit limits and credit checks, customer master changes, segregation of cash application from invoicing, AR to GL reconciliation, review of unapplied cash and write-offs, and revenue recognition reviews."

Tip: Separate cash application from billing.`, 'B', 'M', null, {f:["Why separate cash application from billing?", "So one person can't create and clear fake credits or hide stolen cash."]}],
['Why It Matters', 'How does a good AR setup improve cash flow?', `**Why they ask:** business value.

**Answer:**
"Accurate, timely invoices; electronic delivery; clear payment terms; automated cash application; targeted collections; and quick dispute resolution all reduce DSO. I'd measure DSO, unapplied cash, dispute aging and auto-match rate before and after."

Tip: Name DSO as the main KPI.`, 'B', 'M', null, {f:["What is DSO?", "Days Sales Outstanding — how long, on average, customers take to pay."]}]
]);
