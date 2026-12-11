// Planning, Manufacturing & Quality — part 2.
QB['ora-mod-plan'] = (QB['ora-mod-plan'] || []).concat([
['Planning Basics', 'What is the difference between independent and dependent demand?', `**Why they ask:** planning fundamentals.

**Answer:**
"Independent demand comes from customers or forecasts for finished goods. Dependent demand comes from the bill of materials — components needed to build those finished goods. Planning forecasts independent demand and calculates dependent demand through MRP."

Tip: Give a bike example: bikes independent, wheels dependent.`, 'B', 'E', null, {t:1, f:["Can a component have independent demand?", "Yes, if it's also sold as a spare part."]}],
['Planning Basics', 'What are lead times and how do they affect planning?', `**Why they ask:** key data quality topic.

**Answer:**
"Processing lead time is how long it takes to buy or make the item; preprocessing and postprocessing cover order prep and receiving. Planning offsets orders by lead times to meet need dates. Wrong lead times create late or early orders, so they must be reviewed regularly."

Tip: Bad lead times are a top cause of planning distrust.`, 'B', 'M', null, {f:["How do you keep lead times accurate?", "Compare planned versus actual lead times and update items periodically."]}],
['Planning Basics', 'What are planning time fences?', `**Why they ask:** stability versus responsiveness.

**Answer:**
"Time fences stop planning from changing orders too close to today. A demand time fence ignores forecasts inside it and uses only actual orders; a planning time fence stops automatic new orders or reschedules inside it, so near-term schedules stay stable."

Tip: Stability for the shop floor.`, 'D', 'M', null, {f:["Who sets time fences?", "Planning and operations together, based on lead times and flexibility."]}],
['Demand', 'How does statistical forecasting work in Demand Management?', `**Why they ask:** demand planning.

**Answer:**
"It analyzes history with several forecasting models, chooses the best fit per item and location, and produces a baseline forecast. Planners then adjust for promotions, new products or market knowledge. Forecast accuracy is measured and fed back."

Tip: Mention forecast accuracy measures like MAPE.`, 'D', 'M', null, {f:["What is MAPE?", "Mean absolute percentage error — a common forecast accuracy measure."]}],
['Supply', 'How does the planning engine decide between buy, make and transfer?', `**Why they ask:** sourcing logic.

**Answer:**
"Using sourcing rules, item attributes like make-or-buy, and assignment sets. For each item and org, it chooses suppliers, plants or transfers based on rule ranks and allocation percentages, then creates planned purchase orders, work orders or transfer orders."

Tip: Mention ranks and allocations.`, 'D', 'M', null, {f:["Can it split supply between two suppliers?", "Yes, with allocation percentages in sourcing rules."]}],
['Manufacturing', 'How do you release planned orders to execution?', `**Why they ask:** plan-to-execute.

**Answer:**
"Planners review recommendations and release them: planned buy orders become requisitions in Procurement, planned make orders become work orders in Manufacturing, and planned transfers become transfer orders. Release can be manual or automatic within rules."

Tip: Planned orders aren't real until released.`, 'B', 'M', null, {f:["Why not auto-release everything?", "Planners need to check exceptions before committing money and capacity."]}],
['Manufacturing', 'What is a work definition and how is it different from a work order?', `**Why they ask:** core manufacturing data.

**Answer:**
"A work definition is the recipe — operations, resources and materials for making an item. A work order is an instance of producing a quantity, created from the work definition, with actual transactions and status."

Tip: Recipe versus job.`, 'B', 'E', null, {f:["Can an item have several work definitions?", "Yes, with priorities for different production methods or plants."]}],
['Manufacturing', 'How do you report production on the shop floor?', `**Why they ask:** execution.

**Answer:**
"Operators report operation completions, material issues and resource usage through the production workstation, mobile or MES integration. Completions move quantity to the next step and finally to inventory. Accurate reporting drives WIP costing and variances."

Tip: Bad reporting means bad costs.`, 'B', 'M', null, {f:["What is backflush?", "Automatic material issue based on BOM when an operation or work order completes."]}],
['Quality', 'How do inspection plans work in Quality Management?', `**Why they ask:** quality setup.

**Answer:**
"Inspection plans define characteristics to check, sampling and acceptance criteria, and are triggered at receiving, in production or in inventory. Results accept or reject material; rejected material can be moved to quarantine and linked to an issue and corrective action."

Tip: Link failures to issues and actions.`, 'D', 'M', null, {f:["What is a nonconformance?", "A record that material or process didn't meet requirements, starting investigation and disposition."]}],
['Maintenance', 'How does Oracle Maintenance support asset reliability?', `**Why they ask:** maintenance planning.

**Answer:**
"Assets are defined with hierarchies and meters. Maintenance programs generate preventive work orders by time or meter readings. Corrective work orders handle breakdowns. Costs of materials and labor go to the asset, and history helps reliability analysis."

Tip: Mention meter-based maintenance.`, 'B', 'M', null, {f:["Can maintenance work orders link to fixed assets?", "Yes, maintainable assets can link to fixed assets for cost visibility."]}],
['Finance Link', 'How does planning affect finance?', `**Why they ask:** cross-functional value.

**Answer:**
"Plans drive purchase commitments, inventory levels and working capital, capacity and production costs, and supply for revenue. Finance uses supply plans for cash forecasting and inventory budgets, and S&OP links volumes to financial plans."

Tip: Mention working capital.`, 'B', 'M', null, {f:["How can planning reduce working capital?", "Better forecasts and safety stock settings lower excess inventory."]}],
['Scenario', 'Planners say the plan recommends too many orders. What do you check?', `**Why they ask:** troubleshooting.

**Answer:**
"Check demand inputs for duplicates or inflated forecasts, on-hand and open supply collected correctly, lot size and order modifiers, safety stock levels, lead times and sourcing rules. Compare a few items step by step through the plan's pegging."

Tip: Use pegging to trace demand to supply.`, 'D', 'M', null, {f:["What is pegging?", "Linking each supply to the demand it satisfies, up and down the bill of materials."]}],
['Scenario', 'A supplier delay will cause a production shortage. How do you use planning tools?', `**Why they ask:** real-world response.

**Answer:**
"Run a simulation with the delayed date, check pegging to see which orders and customers are affected, look for alternate suppliers or substitutes, expedite where possible, and communicate impacts to sales and customers early."

Tip: Simulation before action.`, 'D', 'M', null, {f:["What is a simulation set?", "A copy of data changes used to test scenarios without affecting the real plan."]}],
['Implementation', 'What data must be clean before a planning go-live?', `**Why they ask:** success factors.

**Answer:**
"Item planning attributes, lead times, BOMs and work definitions, sourcing rules, on-hand and open orders, calendars and capacities, and history for forecasting. I run data audits and pilot plans before go-live."

Tip: Planning is only as good as its data.`, 'B', 'M', null, {f:["How long should a parallel run last?", "Usually a few planning cycles so planners can compare and trust results."]}],
['AI', 'Where can AI help in supply chain planning?', `**Why they ask:** current trends.

**Answer:**
"Machine-learning forecasts using more signals, anomaly detection in demand, recommending safety stock, prioritizing exceptions and summarizing plan changes for planners. Planners still own decisions, and results must be explainable to be trusted."

Tip: Explainability builds trust.`, 'D', 'M', null, {f:["What is a risk of AI forecasts?", "They can be hard to explain and may react badly to unusual events."]}],
['Why It Matters', 'Why should a finance-focused consultant understand planning and manufacturing?', `**Why they ask:** value across modules.

**Answer:**
"Because manufacturing drives inventory valuation, WIP, variances and COGS, and planning drives commitments and working capital. Understanding them lets me design accounting that matches operations and explain numbers to finance."

Tip: Connect operations to accounting.`, 'B', 'M', null, {f:["What manufacturing report would finance want?", "WIP value and variances by work order and product."]}]
]);
