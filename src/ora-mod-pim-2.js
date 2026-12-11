// Product Hub / Product Management — part 2: data model, governance, integration and scenarios.
QB['ora-mod-pim'] = (QB['ora-mod-pim'] || []).concat([
['Data Model', 'What is the item master organization and why does it matter?', `**Why they ask:** a foundational design choice.

**Answer:**
"The item master organization is where items are defined once with master-level attributes. Items are then assigned to child inventory organizations, where org-level attributes like planning and costing settings can differ. Getting master versus org control right avoids duplicates and inconsistent data."

Tip: Explain master-controlled versus org-controlled attributes.`, 'B', 'M', null, {t:1, f:["Which attributes are usually org-controlled?", "Planning settings, lead times and sometimes costing-related attributes."]}],
['Data Model', 'What are item attribute groups and how do you design them?', `**Why they ask:** extensible data design.

**Answer:**
"Extensible attribute groups hold extra data by item class, like voltage for electrical items or strength for drugs. Single-row groups hold one value set per item; multi-row groups hold repeating data, like multiple certifications. I design them by business need, inherit them through item classes, and avoid duplicating standard attributes."

Tip: Mention inheritance through the item class hierarchy.`, 'D', 'M', null, {f:["Why not use descriptive flexfields instead?", "Extensible attributes are designed for item data by class and scale better in Product Hub."]}],
['Item Classes', 'How do you design an item class hierarchy?', `**Why they ask:** drives numbering, attributes and workflows.

**Answer:**
"Start from how the business thinks about products — like raw materials, finished goods, services, then sub-classes. Each class carries numbering, description rules, attribute groups, templates, lifecycle phases and NIR workflows, inherited down the tree. I keep it shallow enough to maintain but specific enough for attribute differences."

Tip: Shallow, inherited and business-driven.`, 'D', 'S', null, {t:1, f:["Can you move an item to another class later?", "Yes, but attributes and rules may change, so it needs care and testing."]}],
['Templates', 'How do item templates speed up item creation?', `**Why they ask:** efficiency and consistency.

**Answer:**
"Templates hold predefined attribute values, like purchasable, stockable, lot-controlled and planning settings. Applying a template to a new item fills those values consistently. Templates can be tied to item classes so users choose the right one by default."

Tip: Templates reduce errors in operational attributes.`, 'B', 'E', null, {f:["What happens if the wrong template is used?", "Operational flags like stockable or purchasable may be wrong and transactions fail later."]}],
['Lifecycle', 'How do lifecycle phases and item statuses work together?', `**Why they ask:** controls what users can do with items.

**Answer:**
"Lifecycle phases, like Design, Production, Phase-Out and Obsolete, describe where the item is. Item statuses control transaction flags such as purchasable, orderable or stockable. Moving to a phase can change the status, which automatically restricts transactions — for example, obsolete items can't be ordered."

Tip: Status controls the operational flags.`, 'B', 'M', null, {f:["Why use status instead of changing flags manually?", "It's consistent, auditable and faster than updating each flag."]}],
['Workflows', 'How do approval rules work in New Item Requests?', `**Why they ask:** governance depth.

**Answer:**
"Each NIR workflow has stages — Open, Definition, Approval, Scheduled and Completed. In Definition, assigned people fill in their attribute groups, like costing or regulatory data. In Approval, approvers are set by rules on item class, organization or attributes. Once approved, the item is created or released automatically."

Tip: Mention parallel definition by different teams.`, 'D', 'M', null, {t:1, f:["Who usually defines data in an NIR?", "Engineering, procurement, costing, quality and regulatory teams for their own attributes."]}],
['Data Quality', 'How do you ensure item data quality?', `**Why they ask:** bad item data breaks every downstream process.

**Answer:**
"Mandatory attributes by class, validation rules, numbering and description rules, duplicate checks, templates, NIR workflows with data owners, and periodic data quality reports. I also limit who can edit which attribute groups so each team owns its data."

Tip: Ownership by attribute group is a strong point.`, 'B', 'M', null, {f:["What is a validation rule?", "A rule that prevents saving an item when data breaks a condition, like weight missing for shippable items."]}],
['Catalogs', 'What are catalogs and categories used for across Fusion?', `**Why they ask:** cross-module impact.

**Answer:**
"Catalogs group items into categories for different purposes: purchasing categories drive buyer assignment and spend reporting, inventory categories group stock, cost categories drive cost profiles, and sales catalogs drive ordering. Assigning the right categories in Product Hub feeds all those processes."

Tip: Explain functional area catalogs.`, 'B', 'M', null, {f:["What is a functional area catalog?", "A catalog assigned to a module, like Purchasing or Costing, which that module uses for its logic."]}],
['Structures', 'How do item structures relate to bills of materials?', `**Why they ask:** product versus manufacturing view.

**Answer:**
"An item structure lists components and quantities. Product Hub manages engineering or primary structures; Manufacturing uses them as bills of materials for work orders and costing. Changes go through change orders so revisions are controlled and effective-dated."

Tip: Mention effectivity dates and revisions.`, 'D', 'M', null, {f:["What is a revision?", "A version of an item or structure, effective from a date, that tracks controlled changes."]}],
['Integration', 'How do you bring items from PLM or external systems into Product Hub?', `**Why they ask:** integration patterns.

**Answer:**
"Use item import with FBDI or spoke system imports, REST APIs, or integration with Oracle PLM / Innovation Management. Imported items can go through batch rules, matching to prevent duplicates, and NIR or change orders for approval. Item batches let you review and fix errors before publishing."

Tip: Mention import batches and matching.`, 'D', 'S', null, {f:["What is a spoke system?", "An external system that supplies or receives item data, with its own cross-references in Product Hub."]}],
['Integration', 'How do you publish items to downstream systems?', `**Why they ask:** product data syndication.

**Answer:**
"Using publication jobs, events or REST APIs, often through OIC, to send new or changed items to e-commerce, WMS, CRM or partner systems. I define which items and attributes go to each system and track success and failures."

Tip: Define the payload per target system.`, 'D', 'M', null, {f:["What do you do when a publication fails?", "Check the error log, fix data or mapping, and republish."]}],
['Change Orders', 'When do you use a change order instead of editing an item directly?', `**Why they ask:** control.

**Answer:**
"For controlled attributes, structures and revisions that need approval and audit — especially in regulated industries. Direct edits are fine for low-risk attributes. Change orders show what changed, who approved it and when it takes effect."

Tip: Tie it to regulatory audit trails.`, 'B', 'M', null, {f:["Can change orders be scheduled?", "Yes, they can be effective on a future date."]}],
['Security', 'How do you control who can edit which item data?', `**Why they ask:** data ownership.

**Answer:**
"Item data security grants access by item class and organization, and privileges control actions like view, edit or maintain specific attribute groups. For example, costing users edit cost attributes only. This keeps ownership clear and supports audits."

Tip: Item class-based security is the key concept.`, 'D', 'M', null, {f:["What is an item class data security policy?", "A rule giving a role access to items in a class and its children."]}],
['Scenario', 'Users keep creating duplicate items. What do you do?', `**Why they ask:** a real issue.

**Answer:**
"Find why: unclear descriptions, missing search, or urgency. Then enforce description rules, mandatory attributes, matching rules on import, and route creation through NIRs with a data steward. Clean up existing duplicates by merging usage and making extras obsolete."

Tip: Fix the process, not just the data.`, 'B', 'M', null, {f:["How do you retire a duplicate item?", "Move open transactions and on-hand to the main item, then set the duplicate to obsolete."]}],
['Scenario', 'An item is not available in a new inventory organization. What do you check?', `**Why they ask:** common support ticket.

**Answer:**
"Check the item is assigned to that organization, the status allows transactions, required org-level attributes are set, and the user has access to that org and item class. Assign the item or fix attributes, then retest."

Tip: Assignment is the most common cause.`, 'B', 'E', null, {f:["Can you mass assign items to organizations?", "Yes, using mass update or import."]}],
['Redwood', 'What changes for users in Redwood Product Management?', `**Why they ask:** current product knowledge.

**Answer:**
"Redwood pages give a simpler, modern UI for searching, creating and editing items, with guided flows and better mobile use. Some flows also include AI assistance, like generating descriptions. Configuration and data model stay the same, so the impact is mainly on user experience and training."

Tip: Data model unchanged; UX changes.`, 'B', 'M', null, {f:["Do Redwood pages need new setup?", "Mostly enabling and configuring through Visual Builder Studio; core setup stays."]}],
['AI', 'How could AI help with product data?', `**Why they ask:** future direction.

**Answer:**
"Generating item descriptions from attributes, suggesting item classes, detecting duplicates, filling attributes from documents, and spotting incomplete data. In Fusion this can come from built-in AI features or custom AI agents. Human approval stays in the NIR workflow."

Tip: Keep humans approving AI suggestions.`, 'D', 'M', null, {f:["What is the risk with AI-generated item data?", "Wrong values entering the master, so review and validation rules remain essential."]}],
['Why It Matters', 'Why is the item master important to finance?', `**Why they ask:** cross-functional value.

**Answer:**
"Item attributes drive costing, accounting, revenue and tax: cost profiles from categories, COGS and inventory accounts, revenue rules, tax classifications. Bad item data creates wrong costs and accounting. Finance should own or approve finance-related attributes."

Tip: Link item data to accounting outcomes.`, 'B', 'M', null, {f:["Which item attributes does finance care most about?", "Costing enabled, inventory asset value, cost categories, and tax classification."]}]
]);
