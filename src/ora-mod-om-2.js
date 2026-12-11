// Order Management & Pricing — part 2.
QB['ora-mod-om'] = (QB['ora-mod-om'] || []).concat([
['Order Capture', 'What are the main parts of a sales order in Fusion?', `**Why they ask:** basic structure.

**Answer:**
"The header with customer, bill-to, ship-to, currency, payment terms and order type; order lines with items, quantities, prices and requested dates; and fulfillment lines that orchestration manages for scheduling, shipping and billing. Charges, adjustments and attachments sit on lines."

Tip: Distinguish order lines from fulfillment lines.`, 'B', 'E', null, {t:1, f:["Why can one order line have several fulfillment lines?", "Because it may be split across warehouses or ship dates."]}],
['Orchestration', 'How do orchestration processes and steps work?', `**Why they ask:** core OM concept.

**Answer:**
"An orchestration process is a sequence of steps, like Schedule, Reserve, Ship, Invoice, assigned to orders by rules on order type or item. Each step calls a fulfillment system through task layers, like shipping or billing, and waits for status. Planning data and jeopardy track whether steps are late."

Tip: Explain process assignment rules.`, 'D', 'M', null, {f:["What is a task layer?", "The service that sends requests to fulfillment systems like shipping or billing."]}],
['Scheduling', 'How does order scheduling work?', `**Why they ask:** promising.

**Answer:**
"Global Order Promising checks supply and sourcing rules to find the warehouse and date that can meet the requested date, then schedules the fulfillment line. It can split lines, use substitute items or suggest alternatives based on setup."

Tip: Mention sourcing rules.`, 'B', 'M', null, {f:["What if no supply is available?", "The line stays unscheduled or gets a later date, depending on backorder settings."]}],
['Shipping', 'What happens between scheduling and shipping?', `**Why they ask:** fulfillment flow.

**Answer:**
"Reservations hold inventory; shipment requests go to Shipping or a WMS; picking, packing and ship confirm happen; on ship confirm, inventory is issued, cost moves to deferred COGS, and the billing step sends lines to Receivables."

Tip: Ship confirm triggers inventory, cost and billing.`, 'B', 'M', null, {t:1, f:["Where is the COGS recognized?", "Deferred at shipment, then recognized with revenue."]}],
['Billing', 'How do sales order lines become AR invoices?', `**Why they ask:** O2C integration.

**Answer:**
"After shipment or fulfillment, orchestration sends billing lines to Receivables through the AutoInvoice interface. AutoInvoice creates invoices using transaction type, payment terms and accounting rules. Revenue Management may also receive lines for ASC 606."

Tip: Name AutoInvoice.`, 'B', 'M', null, {f:["Why wouldn't an order line invoice?", "The billing step hasn't run, AutoInvoice errors, or it's waiting for a dependency like shipment."]}],
['Pricing', 'What are price lists, discount lists and pricing strategies?', `**Why they ask:** pricing setup.

**Answer:**
"Price lists hold base prices by item and UOM. Discount lists apply adjustments. Pricing strategies bundle price lists, discount lists and other rules and are assigned to customers or segments through strategy assignments. Pricing algorithms apply them at order time."

Tip: Mention segments and strategy assignment.`, 'D', 'M', null, {f:["How do you price for a specific customer?", "Create a strategy for that customer or segment and assign it."]}],
['Credit', 'How does credit checking work for sales orders?', `**Why they ask:** risk control.

**Answer:**
"When the order is submitted or before shipping, Fusion checks the customer's credit limit and exposure through Credit Management. If the limit is exceeded, the order goes on credit hold until a credit analyst releases it or the customer pays."

Tip: Mention credit holds.`, 'B', 'M', null, {f:["What is credit exposure?", "Open AR plus open orders not yet invoiced."]}],
['Changes', 'How do order revisions work?', `**Why they ask:** real-world changes.

**Answer:**
"Changes create a new order revision. Orchestration compares it to the previous version and compensates — canceling, rescheduling or updating fulfillment steps — depending on the step reached. Processing constraints may block changes after shipping."

Tip: Explain compensation.`, 'D', 'M', null, {f:["What is a change compensation pattern?", "Rules that decide how orchestration reacts to changes at each step."]}],
['Integration', 'How do you integrate external order sources with Fusion OM?', `**Why they ask:** omnichannel.

**Answer:**
"Use the Order Import REST service or FBDI with a source system registered, and cross-references for customers and items. OIC usually maps and sends orders, then returns status updates. Order validations catch errors early."

Tip: Mention source system cross-references.`, 'D', 'M', null, {f:["How do you send order status back to the e-commerce site?", "Use business events or REST queries through OIC."]}],
['Reporting', 'Which OM metrics would you report?', `**Why they ask:** business value.

**Answer:**
"Order cycle time, on-time shipping, backorders, order holds by reason, order value by channel, returns rate, and orders in jeopardy. OTBI subject areas and dashboards give these to operations daily."

Tip: Jeopardy reporting is a strong point.`, 'B', 'M', null, {f:["What causes long order cycle times?", "Holds, missing supply and manual approvals."]}],
['Scenario', 'An order is stuck awaiting shipping. What do you check?', `**Why they ask:** support.

**Answer:**
"Check the fulfillment line status and orchestration step, any holds, whether the shipment request reached Shipping or the WMS, reservation and on-hand availability, and errors in the task layer. Fix the cause and let orchestration continue."

Tip: Start with holds and the orchestration view.`, 'B', 'M', null, {f:["Where do you see orchestration errors?", "In the order's orchestration process view and error messages."]}],
['Finance Link', 'What should finance understand about Order Management?', `**Why they ask:** cross-functional value.

**Answer:**
"How orders drive revenue, COGS and receivables timing; pricing and discount controls that affect margin; credit checks; returns and credit memos; and how order data flows to AR and Revenue Management. Most revenue issues start in order setup."

Tip: Revenue issues often start upstream.`, 'B', 'M', null, {f:["Which OM settings affect revenue?", "Order type, payment terms, accounting rules and item attributes."]}]
]);
