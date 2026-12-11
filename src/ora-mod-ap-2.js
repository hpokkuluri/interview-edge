// Payables, Payments & Expenses — part 2.
QB['ora-mod-ap'] = (QB['ora-mod-ap'] || []).concat([
['Accounting', 'What accounting does Payables create for an invoice and its payment?', `**Why they ask:** AP accounting fluency.

**Answer:**
"Invoice: debit expense, inventory accrual or asset clearing, plus recoverable tax; credit supplier liability. Payment: debit liability, credit cash clearing or cash. If cash clearing is used, Cash Management moves clearing to cash at reconciliation. Discounts and exchange gains or losses post at payment."

Tip: Explain cash clearing versus direct cash.`, 'B', 'M', null, {t:1, f:["What is invoice price variance?", "The difference between PO price and invoice price on matched invoices."]}],
['Accounting', 'How do accrual and cash basis accounting differ in Payables?', `**Why they ask:** basic accounting choice.

**Answer:**
"Under accrual, expense and liability are recorded when the invoice is accounted, and payment clears the liability. Under cash basis, expense is recorded only at payment. Most companies use accrual; cash basis may be used for a secondary ledger for tax or specific reporting."

Tip: Mention secondary ledger use.`, 'B', 'E', null, {f:["Can one ledger use both?", "Each ledger uses one method; a secondary ledger can use the other."]}],
['Foreign Currency', 'How does Payables handle foreign currency invoices?', `**Why they ask:** multi-currency handling.

**Answer:**
"The invoice is in supplier currency and converted to ledger currency at the invoice exchange rate. At payment, a different rate may apply, so Fusion records a realized gain or loss. At period end, open invoices can be revalued in GL for unrealized gains or losses."

Tip: Separate realized and unrealized.`, 'D', 'M', null, {f:["Where do you set the exchange rate type?", "In Payables and invoice options, defaulting to corporate or spot rates."]}],
['Holds', 'What are the most common invoice holds and their causes?', `**Why they ask:** daily operations.

**Answer:**
"Quantity ordered or received holds when billed quantity exceeds PO or receipt; price holds when invoice price exceeds tolerance; matching required holds; distribution variance holds when lines don't equal header; tax variance holds; and supplier or amount holds set manually. Each has a fix: correct the invoice, receive goods, adjust the PO or release with approval."

Tip: Give the fix for each hold.`, 'B', 'M', null, {t:1, f:["Who should release a price hold?", "Usually the buyer or requester after confirming the price, not AP alone."]}],
['Tolerances', 'How do invoice tolerances work?', `**Why they ask:** control versus efficiency.

**Answer:**
"Tolerance templates define allowed differences in price, quantity and amount for matched invoices, as percentages or amounts. Within tolerance, invoices pass validation; outside, they go on hold. Tight tolerances protect spend; loose ones increase touchless processing. I agree them with procurement and audit."

Tip: Balance control and touchless rate.`, 'D', 'M', null, {f:["Where are tolerance templates assigned?", "At supplier site or as defaults in Payables setup."]}],
['Withholding', 'How do you set up withholding tax in Fusion Payables?', `**Why they ask:** compliance.

**Answer:**
"Define withholding tax regimes, taxes, rates and thresholds in the tax setup, enable withholding at the supplier site with the right tax classification, and set whether withholding happens at invoice validation or payment. Withheld amounts create a liability to the tax authority, paid by a separate invoice."

Tip: Mention when withholding is calculated.`, 'D', 'M', null, {f:["Is backup withholding the same as 1099?", "No; backup withholding applies when a supplier's TIN is missing or wrong, and is reported separately."]}],
['Interest', 'How does Fusion handle late payment interest?', `**Why they ask:** prompt payment rules.

**Answer:**
"Automatic interest calculation can be enabled for suppliers; when invoices are paid late, Payables creates an interest invoice using a rate and the days late. This is common in public sector or where prompt payment laws apply."

Tip: Mention prompt payment acts.`, 'B', 'M', null, {f:["Can you turn interest off for some suppliers?", "Yes, at the supplier or site level."]}],
['Payments', 'What are payment process request templates and how do you schedule them?', `**Why they ask:** payment automation.

**Answer:**
"Templates define selection criteria — pay through date, business units, payment methods, currencies — plus processing options like auto-approval and payment process profile. Scheduling templates runs payment batches regularly, like every Tuesday and Friday, with review points for approval."

Tip: Mention review points before files are sent.`, 'B', 'M', null, {f:["What can stop a PPR?", "Validation errors on supplier bank data or invoices, or awaiting approval at a review point."]}],
['Payments', 'How do you handle stop payments and voids?', `**Why they ask:** exceptions.

**Answer:**
"A stop payment is first recorded as initiated with the bank, then confirmed as stopped or released. Voiding a payment reverses its accounting and reopens the invoices for payment, or cancels them if chosen. For electronic payments, voids depend on whether the bank has processed them."

Tip: Void reopens invoices by default.`, 'B', 'M', null, {f:["What happens to accounting when you void?", "The payment entries are reversed in the void date's period."]}],
['Supplier', 'How should supplier bank accounts be maintained?', `**Why they ask:** fraud prevention.

**Answer:**
"Only a supplier master team can add or change bank accounts, with verification by a call-back to a known contact, approval workflow, and audit reports. Suppliers can propose changes through the portal, but changes go through approval. First payments to new accounts get extra review."

Tip: Call-back verification.`, 'B', 'M', null, {f:["What is a common fraud scenario?", "A fake email from a supplier asking to change bank details before a big payment."]}],
['Close', 'What is the Payables period close process?', `**Why they ask:** close steps.

**Answer:**
"Complete invoice validation and approval, resolve holds, run create accounting, transfer to GL, review the Payables period close exceptions report, sweep or fix remaining items, reconcile the Payables trial balance to the GL liability account, then close the period."

Tip: Name the Payables to Ledger Reconciliation report.`, 'B', 'M', null, {t:1, f:["What does the Payables to Ledger Reconciliation report show?", "Differences between AP trial balance and GL liability, by cause."]}],
['Expenses', 'How do expense policies and audit rules work?', `**Why they ask:** expenses control.

**Answer:**
"Expense policies set limits by type, like meals per day by location, and warn or block violations. Audit rules select reports for audit based on risk, amount or random selection. Auditors review receipts and policy violations before payment."

Tip: Mention random selection.`, 'B', 'M', null, {f:["What happens with missing receipts?", "The report may require a missing receipt declaration or be held for audit."]}],
['Scenario', 'An invoice was paid to the wrong supplier. How do you fix it?', `**Why they ask:** practical recovery.

**Answer:**
"Stop the payment if possible or void it if not cleared; otherwise request a refund from the wrong supplier and record it when received. Then pay the right supplier. Find the root cause — wrong site, duplicate supplier, or data entry error — and fix the process."

Tip: Root cause matters.`, 'B', 'M', null, {f:["How do you record a supplier refund?", "As a refund against the original payment or a credit memo, linked to the cash receipt."]}],
['Scenario', 'AP liability in GL doesn\'t match the AP trial balance. How do you investigate?', `**Why they ask:** reconciliation skills.

**Answer:**
"Run the Payables to Ledger Reconciliation, check unaccounted transactions, manual GL journals on liability accounts, entries in the wrong period, and transactions accounted but not transferred. Fix each and document."

Tip: Manual GL journals are a top cause.`, 'D', 'M', null, {f:["How do you prevent manual journals to AP liability?", "Restrict the account with CVRs or security so only Payables posts there."]}],
['AI', 'How can AI agents help in Payables?', `**Why they ask:** current trends.

**Answer:**
"Reading invoices and matching them, answering supplier inquiries about payment status, recommending hold resolutions, spotting duplicates or anomalies, and summarizing exceptions for AP managers. Oracle provides AI features and AI Agent Studio for custom agents. Controls stay with human approval for payments."

Tip: Supplier inquiry agents are a quick win.`, 'D', 'M', null, {f:["Which AP task would you automate first?", "Supplier payment status inquiries, because they're high volume and low risk."]}],
['KPIs', 'Which AP KPIs would you track?', `**Why they ask:** performance management.

**Answer:**
"Cost per invoice, invoices per FTE, touchless rate, cycle time from receipt to approval, discounts captured, late payments, duplicate payments, and holds by reason. These show efficiency, control and supplier relationships."

Tip: Touchless rate is the headline KPI.`, 'B', 'M', null, {f:["What is a good touchless rate?", "Leading companies reach 70% or more, depending on PO coverage and supplier data."]}]
]);
