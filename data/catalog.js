// The cubes on the home screen and the positions inside each one.
// Each position's questions live in data/q/<position id>.js (loaded when the position is opened).
// To add a position: add it here, create data/q/<id>.js, add the file to FILES in sw.js and bump VERSION.
window.CATALOG = [
  {
    id: 'oracle', field: 'tech', name: 'Oracle ERP', short: 'Oracle', color: '#C74634', tint: '#FBEAE7',
    tag: 'Fusion Cloud & E-Business Suite — functional, architecture and leadership',
    // A position with "tracks" has a Finance and an SCM question bank; each track id is its own data/q file.
    positions: [
      { title: 'Oracle Functional Consultant', level: '2–3 yrs', blurb: 'Core setups, transactions and day-to-day support across the modules.',
        tracks: [
          { id: 'ora-fc-fin', label: 'Finance', blurb: 'GL, AP, AR, FA, Cash Management, Expenses, Tax, SLA.' },
          { id: 'ora-fc-scm', label: 'SCM', blurb: 'Inventory, Purchasing, Order Management, Receiving, Costing, Product Hub.' } ] },
      { title: 'Oracle Senior Functional Consultant', level: '3–5 yrs', blurb: 'Owns module design, configuration, testing and end-to-end process flows.',
        tracks: [
          { id: 'ora-sfc-fin', label: 'Finance', blurb: 'Close, intercompany, revenue, assets, payments, SLA rules, reporting.' },
          { id: 'ora-sfc-scm', label: 'SCM', blurb: 'P2P, O2C, costing, planning basics, approvals, integrations with Finance.' } ] },
      { title: 'Lead Functional Consultant', level: '5–10 yrs', blurb: 'Leads a module workstream: design decisions, team guidance, client ownership.',
        tracks: [
          { id: 'ora-lead-fin', label: 'Finance', blurb: 'GL, AP, AR, FA, Cash, Subledger Accounting, close and SOX.' },
          { id: 'ora-lead-scm', label: 'SCM', blurb: 'Inventory, Order Management, Purchasing, Costing, Product Hub.' } ] },
      { title: 'Senior Solution Architect', level: '10–15 yrs', blurb: 'Cross-module solution design, integrations, data migration and trade-offs.',
        tracks: [
          { id: 'ora-arch-fin', label: 'Finance', blurb: 'Enterprise structures, multi-ledger, consolidation, OIC, EBS-to-Fusion.' },
          { id: 'ora-arch-scm', label: 'SCM', blurb: 'Supply chain design, manufacturing, planning, logistics, OIC, extensions.' } ] },
      { title: 'Staff, Oracle Applications', level: '15–20 yrs', blurb: 'Principal-level IC: sets standards, solves the hardest problems, guides architects.',
        tracks: [
          { id: 'ora-staff-fin', label: 'Finance', blurb: 'Finance platform strategy, global design, controls, M&A, performance.' },
          { id: 'ora-staff-scm', label: 'SCM', blurb: 'Supply chain platform strategy, global templates, complex flows, scale.' } ] },
      { id: 'ora-fin-principal', title: 'Oracle Cloud Finance Industry Principal', level: 'Principal', blurb: 'Consulting/SI role: Finance design (GL, AP, AR, FA, CM), EPM, configure-to-order and projects, CRPs, governance, margins and RFPs.' },
      { id: 'ora-epm', title: 'Oracle EPM Cloud Consultant', level: 'Mid → Senior', blurb: 'Planning, FCCS consolidation, Account Reconciliation, EDM, business rules and Groovy, Fusion GL integration.' },
      { id: 'ora-ppm-fc', title: 'Oracle Fusion Projects (PPM) Consultant', level: 'Mid → Senior', blurb: 'Project Costing, Billing, Contracts, labor and burdening, capital projects, integrations with Finance.' },
      { id: 'ora-support', title: 'Oracle ERP Production Support Analyst', level: 'Entry → Mid', blurb: 'Tickets, SLAs, Oracle SRs, month-end close support, quarterly updates and root-cause fixes.' },
      { id: 'ora-security', title: 'Oracle Fusion Security & SOD Consultant', level: 'Mid → Senior', blurb: 'Role design, data access, provisioning, segregation of duties, audits and access reviews.' },
      { id: 'ora-datamig', title: 'Oracle ERP Data Migration Lead', level: 'Senior', blurb: 'Conversion strategy, cleansing ownership, FBDI/HDL loads, mock conversions, reconciliation and cutover.' },
      { id: 'ora-pm', title: 'Oracle ERP Project Manager', level: 'Senior', blurb: 'Plans, risks, governance, vendor management, testing phases, go/no-go and budget control.' },
      { id: 'fin-sys-po', title: 'Finance Systems Product Owner (ERP, EPM, BlackLine)', level: 'Senior', blurb: 'Product vision and backlog for ERP, EPM and close tools: user stories, prioritization, BlackLine reconciliations, matching and close transformation.' },
      { id: 'ora-ppl-fin', title: 'Oracle Financials Package Project Lead (GL, AP, AR, Assets)', level: 'Lead', blurb: 'Hands-on lead consultant: delivery planning, CRPs, BPM invoice approvals, 1099, EBTax, Fixed Assets, integrations, conversions, OTBI/BIP/OAC.' },
      { id: 'ora-hcm', title: 'Oracle HCM Cloud Lead', level: '5–10 yrs', blurb: 'Core HR, Payroll, Absence, Talent, security and HDL.' },
      { id: 'ora-assoc-dir', title: 'Associate Director, ERP', level: 'Assoc. Director', blurb: 'Leads a functional team and workstreams; delivery, people and stakeholders.' },
      { id: 'ora-dir', title: 'Director, Oracle ERP', level: 'Director', blurb: 'Runs ERP delivery and support; programs, governance, vendors and team growth.' },
      { id: 'ora-sr-dir', title: 'Senior Director, ERP', level: 'Sr. Director', blurb: 'Owns the ERP portfolio and roadmap; multiple teams, budget, vendors.' },
      { id: 'ora-vp', title: 'VP, ERP Systems', level: 'VP', blurb: 'Enterprise systems strategy, transformation, exec and board partnership.' }
    ]
  },
  {
    id: 'oramod', field: 'tech', name: 'Oracle Modules', short: 'Modules', color: '#0F766E', tint: '#E3F4F1',
    tag: 'Module-by-module deep dives for Finance and SCM — built for contract roles',
    // Each module bank = its own questions (src/ora-mod-*) + matching questions from the Oracle role banks (see tools/modules.js).
    positions: [
      { id: 'ora-mod-gl', title: 'General Ledger, IFRS & FCCS', level: 'Finance', blurb: 'Fusion GL, multi-ledger, close, IFRS vs US GAAP, IFRS 16/18, FCCS consolidation.' },
      { id: 'ora-mod-ap', title: 'Payables, Payments & Expenses', level: 'Finance', blurb: 'Invoices, matching, holds, approvals, PPRs, bank formats, 1099, Expenses.' },
      { id: 'ora-mod-ar', title: 'Receivables, Collections & Revenue', level: 'Finance', blurb: 'AutoInvoice, receipts, lockbox, collections, credit, Revenue Management.' },
      { id: 'ora-mod-fa', title: 'Fixed Assets & Lease Accounting', level: 'Finance', blurb: 'Books, categories, depreciation, CIP, mass additions, IFRS 16 / ASC 842.' },
      { id: 'ora-mod-cm', title: 'Cash Management & Treasury', level: 'Finance', blurb: 'Bank statements, reconciliation rules, cash positioning, bank connectivity.' },
      { id: 'ora-mod-sla', title: 'SLA, Tax & Accounting Hub', level: 'Finance', blurb: 'Accounting rules, mapping sets, Fusion Tax, partner tax engines, FAH.' },
      { id: 'ora-mod-po', title: 'Procurement & Sourcing', level: 'SCM', blurb: 'Requisitions, POs, agreements, approvals, catalogs, suppliers, sourcing.' },
      { id: 'ora-mod-inv', title: 'Inventory, Receiving & Logistics', level: 'SCM', blurb: 'Orgs, transactions, lot/serial, counts, receiving, shipping, returns.' },
      { id: 'ora-mod-om', title: 'Order Management & Pricing', level: 'SCM', blurb: 'Orchestration, GOP, holds, drop ship, pricing strategies, SFO.' },
      { id: 'ora-mod-cst', title: 'Cost Management', level: 'SCM', blurb: 'Cost orgs and books, standard/average cost, receipt and cost accounting.' },
      { id: 'ora-mod-pim', title: 'Product Hub / Product Management', level: 'SCM', blurb: 'Item classes, templates, NIRs, change orders, item data governance.' },
      { id: 'ora-mod-plan', title: 'Planning, Manufacturing & Quality', level: 'SCM', blurb: 'Supply/demand planning, work orders, costing of production, inspections.' },
      { id: 'ora-mod-ppm', title: 'Projects Integration for Finance', level: 'Finance', blurb: 'Project Costing vs SCM costing, billing and revenue, construction and ETO, SLA, intercompany, allocations, ERP-to-EPM integration.' },
      { id: 'ora-mod-ai', title: 'Redwood, AI Agent Studio & Platform', level: 'Platform', blurb: 'Redwood pages, Visual Builder Studio, AI agents, events and APIs.' }
    ]
  },
  {
    id: 'sap', field: 'tech', name: 'SAP', short: 'SAP', color: '#0A6ED1', tint: '#E6F0FB',
    tag: 'S/4HANA functional, technical and program leadership',
    positions: [
      { id: 'sap-fico', title: 'SAP FICO Lead', level: 'Senior / Lead', blurb: 'Universal Journal, New GL, CO, AA, closing, S/4 Finance.' },
      { id: 'sap-log', title: 'SAP MM / SD Lead', level: 'Senior / Lead', blurb: 'Procure-to-pay, order-to-cash, pricing, inventory, integration with FI.' },
      { id: 'et-abap', title: 'SAP ABAP Developer', level: 'All levels', blurb: 'ABAP, RAP, CDS, OData, enhancements, IDocs, performance, clean core.' },
      { id: 'sap-basis', title: 'SAP Basis & Technical Architect', level: 'Principal', blurb: 'HANA, landscapes, transports, upgrades, performance, cloud.' },
      { id: 'sap-arch', title: 'SAP S/4HANA Solution Architect', level: 'Principal', blurb: 'Greenfield vs brownfield, Clean Core, BTP, Activate.' },
      { id: 'sap-dir', title: 'Director / VP, SAP Program', level: 'Director · VP', blurb: 'Transformation strategy, RISE, SI management, value delivery.' }
    ]
  },
  {
    id: 'java', field: 'tech', name: 'Java & Engineering', short: 'Java', color: '#E76F00', tint: '#FDF0E4',
    tag: 'From senior engineer to VP of Engineering',
    positions: [
      { id: 'java-senior', title: 'Senior Java Engineer', level: 'Senior', blurb: 'Core Java, concurrency, JVM, Spring Boot, data and testing.' },
      { id: 'java-arch', title: 'Principal Engineer / Java Architect', level: 'Principal', blurb: 'Distributed systems, microservices, system design, reliability.' },
      { id: 'eng-mgr', title: 'Engineering Manager', level: 'Manager', blurb: 'Teams, delivery, hiring, performance, technical judgment.' },
      { id: 'eng-dir', title: 'Director of Engineering', level: 'Director', blurb: 'Multiple teams, org design, planning, platform strategy.' },
      { id: 'eng-vp', title: 'VP of Engineering', level: 'VP', blurb: 'Engineering org at scale, exec partnership, budget, culture.' },
      { id: 'eng-svp', title: 'SVP / EVP of Software Engineering', level: 'SVP / EVP', blurb: 'Multi-org leadership, platform strategy at scale, board influence, org design, budgets and talent.' }
    ]
  },
  {
    id: 'hw', field: 'tech', name: 'Hardware Engineering', short: 'Hardware', glyph: 'HW', color: '#9A3412', tint: '#FBEDE6',
    tag: 'Circuit and board design, FPGA, chips, embedded, test, power and hardware products',
    positions: [
      { id: 'hw-design', title: 'Hardware Design Engineer', level: 'Mid → Senior', blurb: 'Schematics, component selection, bring-up, DFM, debugging boards.' },
      { id: 'hw-pcb', title: 'PCB Layout Engineer', level: 'Mid', blurb: 'Stack-up, placement, routing, impedance, DFM/DFA, Altium/Allegro.' },
      { id: 'hw-fpga', title: 'FPGA Engineer', level: 'Mid → Senior', blurb: 'RTL in Verilog/VHDL, timing closure, CDC, simulation, on-chip debug.' },
      { id: 'hw-asic', title: 'ASIC / Chip Design Engineer', level: 'Mid → Senior', blurb: 'RTL design, verification, synthesis, STA, low power, tape-out.' },
      { id: 'hw-embed', title: 'Embedded Hardware Engineer', level: 'Mid', blurb: 'Microcontroller boards, sensors, interfaces, low power, bring-up.' },
      { id: 'hw-test', title: 'Hardware Test Engineer', level: 'Entry → Mid', blurb: 'Test plans, fixtures, ATE, validation, failure analysis, yield.' },
      { id: 'hw-si', title: 'Signal Integrity Engineer', level: 'Senior', blurb: 'High-speed links, impedance, crosstalk, S-parameters, PDN, simulation.' },
      { id: 'hw-power', title: 'Power Electronics Engineer', level: 'Mid → Senior', blurb: 'Converters, magnetics, control loops, thermal, efficiency, safety.' },
      { id: 'hw-fw', title: 'Firmware Engineer', level: 'Mid', blurb: 'C on microcontrollers, RTOS, drivers, interrupts, bootloaders, debug.' },
      { id: 'hw-pm', title: 'Hardware Product Manager', level: 'Senior', blurb: 'Requirements, BOM cost, EVT/DVT/PVT, suppliers, NPI, launch.' },
      { id: 'hw-controls', title: 'Control Systems Engineer', level: 'Mid → Senior', blurb: 'Feedback/PID, state-space, Simulink/model-based design, PLC & embedded controls, tuning, V&V.' },
      { id: 'hw-mech', title: 'Mechatronics Engineer', level: 'Mid → Senior', blurb: 'Mechanical + electrical + controls integration, actuators, sensors, motion systems, prototyping.' },
      { id: 'hw-rf', title: 'RF / Wireless Engineer', level: 'Mid → Senior', blurb: 'RF circuits, antennas, transceivers, link budgets, S-parameters, EMC/compliance, wireless standards.' }
    ]
  },
  {
    id: 'itlead', field: 'tech', name: 'IT Leadership', short: 'IT Lead', color: '#3B3F9E', tint: '#ECECF8',
    tag: 'Enterprise applications, IT operations and the C-suite',
    positions: [
      { id: 'it-entapps', title: 'Director, Enterprise Applications', level: 'Director', blurb: 'ERP/CRM/HCM portfolio, support model, roadmap, SaaS governance.' },
      { id: 'it-pmo', title: 'Director, PMO & Transformation', level: 'Director', blurb: 'Portfolio, delivery methods, benefits, change management.' },
      { id: 'it-vp', title: 'VP of IT / Head of IT', level: 'VP', blurb: 'Infrastructure, apps, security, service delivery, budget.' },
      { id: 'it-cio', title: 'Chief Information Officer', level: 'C-suite', blurb: 'IT strategy, board, risk, AI, operating model, value.' },
      { id: 'it-cto', title: 'Chief Technology Officer', level: 'C-suite', blurb: 'Technology vision, architecture, product partnership, scale.' }
    ]
  },
  {
    id: 'erptech', field: 'tech', name: 'ERP Technical', short: 'ERP Tech', glyph: 'DEV', color: '#6D28D9', tint: '#EFE9FB',
    tag: 'Oracle Fusion and EBS developers, integration leads, technical architects and Apps DBAs',
    positions: [
      { title: 'Oracle Technical Consultant', level: '2–5 yrs', blurb: 'SQL, PL/SQL, reports, data loads and simple integrations.',
        tracks: [
          { id: 'et-tc-fus', label: 'Fusion', blurb: 'SQL on Fusion views, BIP, OTBI, FBDI, HDL, REST basics, OIC basics.' },
          { id: 'et-tc-ebs', label: 'EBS', blurb: 'PL/SQL, concurrent programs, interfaces, Oracle Reports/XML Publisher, Forms basics.' } ] },
      { title: 'Senior Oracle Technical Consultant', level: '5–10 yrs', blurb: 'Owns technical design and delivery of RICEW objects end to end.',
        tracks: [
          { id: 'et-stc-fus', label: 'Fusion', blurb: 'OIC, REST/SOAP, BICC, VBCS/VB Studio, ESS jobs, security, performance.' },
          { id: 'et-stc-ebs', label: 'EBS', blurb: 'APIs, workflow, OAF, performance tuning, conversions, AME, upgrades.' } ] },
      { id: 'et-oic', title: 'Oracle Integration Cloud (OIC) Developer', level: 'Mid → Senior', blurb: 'Integration patterns, ERP adapter, FBDI with callbacks, business events, error handling, security and monitoring.' },
      { id: 'et-reports', title: 'Oracle Fusion Reporting Developer', level: 'Mid → Senior', blurb: 'OTBI, BI Publisher data models and bursting, report security, FDI and BICC extracts.' },
      { id: 'et-lead', title: 'Oracle Technical Lead', level: '10–15 yrs', blurb: 'Leads a technical team: integration design, standards, reviews, delivery.' },
      { id: 'et-arch', title: 'Oracle Technical Architect', level: '15+ yrs', blurb: 'Integration and extension architecture, OCI, security, migration from EBS.' },
      { id: 'et-dba', title: 'Oracle EBS Apps DBA', level: 'All levels', blurb: 'EBS architecture, patching (adop), cloning, performance, upgrades, OCI.' }
    ]
  },
  {
    id: 'qa', field: 'tech', name: 'Software Testing & QA', short: 'QA', glyph: 'QA', color: '#0E7490', tint: '#E2F3F6',
    tag: 'The full testing ladder from first QA job to VP, plus automation, performance and specialist testers',
    positions: [
      { id: 'qa-assoc', title: 'Associate / Junior QA Tester', level: 'Entry', blurb: 'Testing basics, writing test cases, bug reports, SDLC, first-job questions.' },
      { id: 'qa-manual', title: 'QA Analyst / Manual Tester', level: 'Entry–Mid', blurb: 'Test design, test cases, defects, SDLC/STLC, SQL, agile testing.' },
      { id: 'qa-senior', title: 'Senior QA Analyst', level: 'Senior', blurb: 'Risk-based testing, test strategy for features, mentoring, release sign-off, metrics.' },
      { id: 'qa-auto', title: 'QA Automation Engineer', level: 'Mid–Senior', blurb: 'Selenium, Playwright, API testing, frameworks, CI, flaky tests.' },
      { id: 'qa-sdet', title: 'SDET', level: 'Senior', blurb: 'Coding, test architecture, contract tests, test data, shift-left quality.' },
      { id: 'qa-perf', title: 'Performance Test Engineer', level: 'Mid–Senior', blurb: 'JMeter, k6, LoadRunner, workload models, bottleneck analysis.' },
      { id: 'qa-erp', title: 'ERP / Oracle Cloud Tester', level: 'All levels', blurb: 'Business process testing, UAT, quarterly update regression, ERP automation.' },
      { id: 'qa-arch', title: 'Test Architect', level: 'Principal', blurb: 'Framework and test-platform design, test pyramid, environments, test data, tooling choices.' },
      { id: 'qa-mobile', title: 'Mobile App Tester', level: 'Mid → Senior', blurb: 'iOS/Android, device matrix, Appium, app store releases, offline, push, performance.' },
      { id: 'qa-api', title: 'API / Microservices Tester', level: 'Mid → Senior', blurb: 'REST/GraphQL, Postman, contract testing, auth, mocks, service virtualization.' },
      { id: 'qa-data', title: 'Data / ETL Tester', level: 'Mid → Senior', blurb: 'Source-to-target, SQL reconciliation, data quality, warehouse and BI report testing.' },
      { id: 'qa-a11y', title: 'Accessibility Tester', level: 'Mid → Senior', blurb: 'WCAG 2.2, screen readers, keyboard, contrast, ADA/Section 508, audits and fixes.' },
      { id: 'qa-uat', title: 'UAT Coordinator / Business Tester', level: 'Mid → Lead', blurb: 'UAT planning, business scripts, sign-off, defect triage with users, cutover readiness.' },
      { id: 'qa-sap', title: 'SAP Tester', level: 'Mid → Senior', blurb: 'O2C/P2P/R2R process testing, S/4HANA, Tricentis Tosca, transports, regression.' },
      { id: 'qa-sfdc', title: 'Salesforce Tester', level: 'Mid → Senior', blurb: 'Profiles and permissions, flows, Apex triggers, releases, sandboxes, Provar/Copado.' },
      { id: 'qa-game', title: 'Game Tester / Game QA', level: 'Entry → Lead', blurb: 'Gameplay, repro steps, compliance (TRC/XR), performance, multiplayer, live ops.' },
      { id: 'qa-lead', title: 'QA Lead / Test Manager', level: 'Lead', blurb: 'Test strategy, planning, metrics, team, release quality decisions.' },
      { id: 'qa-dir', title: 'Director of Quality Engineering', level: 'Director', blurb: 'QE strategy, org design, tooling, quality culture, AI in testing.' },
      { id: 'qa-vp', title: 'Head of QA / VP Quality Engineering', level: 'Executive', blurb: 'Quality as a business outcome, budget, org at scale, board-level risk, vendors.' }
    ]
  },
  {
    id: 'indtest', field: 'tech', name: 'Industry Testing & Validation', short: 'Industry QA', glyph: 'IV&V', color: '#0F766E', tint: '#E1F3F1',
    tag: 'Regulated and industry-specific testing: pharma, medical devices, healthcare, banking, insurance, automotive, telecom',
    positions: [
      { id: 'it-csv', title: 'Computer System Validation (CSV/CSA) Engineer', level: 'Mid → Lead', blurb: 'GxP, 21 CFR Part 11, GAMP 5, IQ/OQ/PQ, risk-based CSA, traceability, audits.' },
      { id: 'it-meddev', title: 'Medical Device Software V&V Engineer', level: 'Mid → Senior', blurb: 'IEC 62304, design controls, ISO 14971 risk, verification vs validation, FDA submissions.' },
      { id: 'it-ehr', title: 'Healthcare EHR Tester', level: 'Mid → Senior', blurb: 'Epic/Cerner workflows, HL7/FHIR interfaces, HIPAA test data, upgrades, clinical safety.' },
      { id: 'it-pay', title: 'Banking & Payments Tester', level: 'Mid → Senior', blurb: 'Cards, ACH, wires, ISO 20022, core banking, reconciliation, PCI, regulatory testing.' },
      { id: 'it-ins', title: 'Insurance Systems Tester (Guidewire)', level: 'Mid → Senior', blurb: 'Policy, billing and claims, rating, Guidewire, state forms, batch, integrations.' },
      { id: 'it-embed', title: 'Automotive / Embedded Test Engineer', level: 'Mid → Senior', blurb: 'HIL/SIL, CAN, ISO 26262, ASPICE, firmware, sensors, test benches, OTA updates.' },
      { id: 'it-telecom', title: 'Telecom / Network Test Engineer', level: 'Mid → Senior', blurb: '4G/5G, IMS/VoLTE, network functions, protocol testing, drive tests, OSS/BSS.' }
    ]
  },
  {
    id: 'accops', field: 'fin', name: 'Accounting & Close', short: 'Accounting', glyph: 'ACC', color: '#15803D', tint: '#E6F4EA',
    tag: 'General ledger, payables, receivables and controllership',
    positions: [
      { id: 'fa-acct', title: 'Staff / Senior Accountant (GL & Close)', level: 'Entry → Senior', blurb: 'Journals, accruals, reconciliations, month-end close, fixed assets.' },
      { id: 'fa-ap', title: 'Accounts Payable', level: 'Specialist → Manager', blurb: 'Invoice processing, 3-way match, vendor management, payments, 1099.' },
      { id: 'fa-ar', title: 'Accounts Receivable, Credit & Collections', level: 'Specialist → Manager', blurb: 'Billing, cash application, collections, credit, DSO, disputes.' },
      { id: 'fa-ctrl', title: 'Accounting Manager / Controller', level: 'Manager → Controller', blurb: 'Close leadership, reporting, controls, audit, policies, team.' },
      { id: 'fa-secrep', title: 'SEC Reporting / Technical Accounting Manager', level: 'Manager → Senior', blurb: '10-K/10-Q filings, EDGAR, technical accounting memos (ASC), ASC 606/842/805, EPS, non-GAAP, SOX/ICFR, auditor coordination.' },
      { id: 'fa-grant', title: 'Grant / Fund Accountant (Nonprofit & Government)', level: 'Entry → Senior', blurb: 'Fund accounting, donor-restricted net assets (ASC 958), Uniform Guidance (2 CFR 200), allowable and indirect costs, time and effort, drawdowns and SF-425 reporting, match, Single Audit, grant closeout.' },
      { id: 'fa-sysanalyst', title: 'Financial Systems Analyst', level: 'Mid → Senior', blurb: 'ERP finance modules, chart of accounts design, close automation and reconciliations, system integrations and mapping, SOX controls and segregation of duties, financial reporting, implementations and data migration, troubleshooting.' },
      { id: 'fa-paymentsops', title: 'Payments Operations Specialist', level: 'Entry → Mid', blurb: 'Moving and reconciling money across rails — ACH/NACHA and returns, wires and BEC fraud controls, cards/interchange/chargebacks, instant payments (RTP/FedNow), settlement and reconciliation, fraud prevention, and OFAC/AML/PCI compliance.' },
      { id: 'fa-billing', title: 'Billing / Invoicing Manager', level: 'Mid → Senior', blurb: 'The invoicing engine of order-to-cash — billing accuracy and revenue leakage, billing models (recurring/usage/milestone), the revenue-recognition handoff (ASC 606/deferred revenue), disputes and short-pays, DSO, billing systems and migrations, and controls over credits and adjustments.' },
      { id: 'fa-lease', title: 'Lease Accountant (ASC 842)', level: 'Mid → Senior', blurb: 'Lease accounting under ASC 842 — finance vs operating classification, right-of-use assets and lease liabilities, discount rates and lease term, modifications and remeasurement, short-term and embedded leases, disclosures, and lease software/controls.' },
      { id: 'fa-fixedasset', title: 'Fixed Asset Accountant', level: 'Entry → Senior', blurb: 'PP&E across its lifecycle — capitalization policy (capitalize vs expense), depreciation methods, useful life and salvage, construction-in-progress, disposals and gain/loss, subledger-to-GL reconciliation and rollforwards, impairment, ROU/leasehold improvements, physical inventories, controls and fixed-asset systems.' },
      { id: 'fa-propertyaccountant', title: 'Property / Real Estate Accountant', level: 'Entry → Senior', blurb: 'Property-level books driven by leases — CAM and expense-recovery reconciliations, straight-line rent and the SL receivable, percentage rent and breakpoints, recoverable vs non-recoverable costs and gross-ups, tenant billing, property budgets and NOI, construction draws/CIP, lease abstraction, and Yardi/MRI.' },
      { id: 'fa-pensionadmin', title: 'Retirement Plan / Pension Administrator', level: 'Mid → Senior', blurb: 'Operating and keeping employer retirement plans (401(k), 403(b), defined benefit) compliant — ERISA and tax-qualification basics, eligibility and entry, vesting schedules and forfeitures, contribution limits and the critical deposit-timing rules, ADP/ACP and top-heavy nondiscrimination testing and safe-harbor designs, Form 5500 filing and when an audit is required, distributions/rollovers and required minimum distributions, fiduciary duty and the ministerial line, data/recordkeeping discipline, and the EPCRS/VFCP correction programs.' }
    ]
  },
  {
    id: 'fpa', field: 'fin', name: 'FP&A & Treasury', short: 'FP&A', glyph: 'FPA', color: '#4D7C0F', tint: '#EEF5E2',
    tag: 'Budgeting, forecasting, analysis, cash and liquidity',
    positions: [
      { id: 'fa-analyst', title: 'Financial Analyst', level: 'Entry → Senior', blurb: 'Three statements, variance and margin analysis, models, NPV/DCF, KPIs, cases.' },
      { id: 'fa-fpa', title: 'FP&A Analyst / Manager', level: 'Analyst → Manager', blurb: 'Budgets, forecasts, variance analysis, models, business partnering.' },
      { id: 'fa-treas', title: 'Treasury Analyst / Manager', level: 'Analyst → Manager', blurb: 'Cash positioning, forecasting, banking, FX, debt, investments.' }
    ]
  },
  {
    id: 'audit', field: 'fin', name: 'Audit, Tax & Compliance', short: 'Audit & Tax', glyph: 'AUD', color: '#9A3412', tint: '#FBEEE6',
    tag: 'Internal audit, SOX, and corporate tax',
    positions: [
      { id: 'fa-audit', title: 'Internal Auditor / SOX Compliance', level: 'Staff → Manager', blurb: 'Risk-based audits, SOX controls testing, ITGCs, findings.' },
      { id: 'fa-tax', title: 'Tax Accountant / Tax Manager', level: 'Staff → Manager', blurb: 'Income tax provision, sales and use tax, VAT, compliance, planning.' },
      { id: 'fa-indirecttax', title: 'Indirect / Sales & Use Tax Analyst', level: 'Entry → Senior', blurb: 'Transaction taxes across states — nexus and economic nexus after Wayfair, taxability determinations, exemption and resale certificates, multistate returns and filings, self-assessed use tax accrual, audit defense and VDAs, and tax engines like Avalara and Vertex.' },
      { id: 'fa-forensic', title: 'Forensic Accountant', level: 'Mid → Senior', blurb: 'Fraud investigation, fraud triangle, data analytics, chain of custody, damages, expert testimony.' }
    ]
  },
  {
    id: 'finlead', field: 'fin', name: 'Finance Leadership', short: 'Finance Lead', glyph: 'CFO', color: '#1E3A8A', tint: '#E7ECF8',
    tag: 'Director of Finance, VP Finance and CFO',
    positions: [
      { id: 'fa-dir', title: 'Director of Finance', level: 'Director', blurb: 'Business finance, planning, close oversight, team leadership.' },
      { id: 'fa-vp', title: 'VP Finance', level: 'VP', blurb: 'Finance function strategy, capital, systems, investor and board support.' },
      { id: 'fa-cfo', title: 'Chief Financial Officer', level: 'C-suite', blurb: 'Strategy, capital allocation, investors, risk, finance transformation.' }
    ]
  },
  {
    id: 'proc', field: 'scm', name: 'Procurement & Sourcing', short: 'Procurement', glyph: 'BUY', color: '#B45309', tint: '#FBF0E3',
    tag: 'Buying, strategic sourcing and supplier management',
    positions: [
      { id: 'sc-buyer', title: 'Buyer / Procurement Specialist', level: 'Entry → Senior', blurb: 'POs, quotes, supplier follow-up, P2P, negotiation basics.' },
      { id: 'sc-cat', title: 'Category Manager / Strategic Sourcing', level: 'Mid → Senior', blurb: 'Category strategy, RFx, negotiation, TCO, supplier risk.' }
    ]
  },
  {
    id: 'plan', field: 'scm', name: 'Planning & Inventory', short: 'Planning', glyph: 'PLN', color: '#0369A1', tint: '#E3F0F8',
    tag: 'Demand planning, supply and materials planning, inventory control',
    positions: [
      { id: 'sc-demand', title: 'Demand Planner', level: 'Entry → Senior', blurb: 'Forecasting methods, accuracy, S&OP, consensus planning.' },
      { id: 'sc-supply', title: 'Supply / Materials Planner', level: 'Entry → Senior', blurb: 'MRP, safety stock, lead times, shortages, expediting.' },
      { id: 'sc-inv', title: 'Inventory Control Analyst / Manager', level: 'Analyst → Manager', blurb: 'Accuracy, cycle counts, ABC, E&O, valuation, KPIs.' }
    ]
  },
  {
    id: 'logi', field: 'scm', name: 'Logistics & Warehousing', short: 'Logistics', glyph: 'LOG', color: '#A16207', tint: '#F8F1DF',
    tag: 'Warehouse operations, transportation and distribution',
    positions: [
      { id: 'sc-wh', title: 'Warehouse Supervisor / Manager', level: 'Supervisor → Manager', blurb: 'Receiving, picking, shipping, WMS, labor, safety, KPIs.' },
      { id: 'sc-log', title: 'Logistics & Transportation Manager', level: 'Mid → Senior', blurb: 'Carriers, freight cost, routing, TMS, import/export, OTIF.' }
    ]
  },
  {
    id: 'mfg', field: 'scm', name: 'Manufacturing & Quality', short: 'Manufacturing', glyph: 'MFG', color: '#57534E', tint: '#F0EEEC',
    tag: 'Production, plant leadership, quality and continuous improvement',
    positions: [
      { id: 'sc-prod', title: 'Production Supervisor / Plant Manager', level: 'Supervisor → Plant Mgr', blurb: 'Safety, OEE, scheduling, people, cost, lean on the floor.' },
      { id: 'sc-qual', title: 'Quality Engineer / Quality Manager', level: 'Engineer → Manager', blurb: 'QMS, ISO 9001, CAPA, root cause, SPC, audits, supplier quality.' },
      { id: 'sc-sqe', title: 'Supplier Quality Engineer (SQE)', level: 'Mid → Senior', blurb: 'Owning quality across the supply base (distinct from internal QMS quality) — supplier qualification and on-site assessments, PPAP (the 18 elements, PSW, submission levels) and APQP, SCAR/8D corrective action with occurrence-vs-escape root cause, process capability (Cpk/Ppk and the centering penalty), MSA/Gage R&R gating, PFMEA and control-plan challenge, incoming inspection strategy and earned dock-to-stock, special/critical-characteristic flow-down to sub-tiers, supplier development, and driving change at suppliers you do not control.' },
      { id: 'sc-ci', title: 'Continuous Improvement / Lean Six Sigma', level: 'Analyst → Manager', blurb: 'Lean tools, DMAIC, kaizen, value stream mapping, sustainment.' }
    ]
  },
  {
    id: 'scmlead', field: 'scm', name: 'Supply Chain Leadership', short: 'SCM Lead', glyph: 'VP', color: '#312E81', tint: '#EAE9F6',
    tag: 'Director and VP of Supply Chain and Operations',
    positions: [
      { id: 'sc-dir', title: 'Director of Supply Chain', level: 'Director', blurb: 'End-to-end supply chain performance, S&OP, network, team.' },
      { id: 'sc-vp', title: 'VP Supply Chain / Operations', level: 'VP', blurb: 'Strategy, network design, resilience, cost, digital transformation.' }
    ]
  },
  {
    id: 'w1on1', field: 'work', name: 'Manager & Leader 1:1s', short: '1:1s', glyph: '1:1', color: '#0F766E', tint: '#E3F4F1',
    tag: 'What your manager, skip-level and VP will ask — and how to answer from your own role',
    positions: [
      { id: 'w-mgr', title: '1:1 with my manager', level: 'Weekly · biweekly', blurb: 'Priorities, progress, blockers, feedback, workload, growth.' },
      { id: 'w-skip', title: 'Skip-level with senior director', level: 'Quarterly', blurb: 'Team health, what\'s working, ideas, risks, your career — without throwing anyone under the bus.' },
      { id: 'w-vp', title: '1:1 with a VP', level: 'Executive', blurb: 'Business impact, strategy, risks, visibility — crisp and outcome-first.' },
      { id: 'w-newldr', title: 'First meeting with a new leader', level: 'Any level', blurb: 'Introduce yourself, your scope and value; learn their priorities.' }
    ]
  },
  {
    id: 'wcareer', field: 'work', name: 'Reviews, Promotion & Escalations', short: 'Career', glyph: 'UP', color: '#7C3AED', tint: '#F0E9FD',
    tag: 'Performance reviews, promotion and raise talks, status updates and escalating risks',
    positions: [
      { id: 'w-review', title: 'Performance review', level: 'Mid-year · annual', blurb: 'Self-assessment, results, feedback, development areas, rating.' },
      { id: 'w-promo', title: 'Promotion & raise conversation', level: 'Any level', blurb: 'Make the case with evidence, ask clearly, handle a "not yet".' },
      { id: 'w-status', title: 'Status update & escalating a risk', level: 'Any level', blurb: 'Red/amber/green, bad news early, options and asks.' }
    ]
  },
  {
    id: 'swe', field: 'tech', name: 'Software Engineering', short: 'Software', glyph: 'SWE', color: '#2563EB', tint: '#E7EEFD',
    tag: 'Frontend, backend, full-stack, mobile and staff/principal engineers',
    positions: [
      { id: 'swe-fe', title: 'Frontend Engineer (React)', level: 'Mid → Senior', blurb: 'JavaScript, TypeScript, React, Next.js, performance, accessibility, testing.' },
      { id: 'swe-be', title: 'Backend Engineer (Node / Python / .NET)', level: 'Mid → Senior', blurb: 'APIs, databases, caching, messaging, security, scalability, observability.' },
      { id: 'swe-fs', title: 'Full-Stack Engineer', level: 'Mid → Senior', blurb: 'End-to-end features, API contracts, auth, payments, deployment, monitoring.' },
      { id: 'swe-mob', title: 'Mobile Engineer (iOS / Android)', level: 'Mid → Senior', blurb: 'SwiftUI, Jetpack Compose, React Native, offline, performance, releases.' },
      { id: 'swe-staff', title: 'Staff / Principal Engineer', level: 'Staff · Principal', blurb: 'Technical strategy, cross-team architecture, influence, reliability, mentoring.' },
      { id: 'tc-gamedev', title: 'Game Developer / Gameplay Engineer', level: 'Mid → Senior', blurb: 'Game loop, delta time, frame budget, physics and collision, ECS, game feel, networking, optimization.' },
      { id: 'tc-devrel', title: 'Developer Advocate / DevRel', level: 'Mid → Senior', blurb: 'Developer experience, docs and demos, community, feedback loop to product, activation metrics, talks, authenticity.' },
      { id: 'tc-fde', title: 'Forward Deployed Engineer', level: 'Mid → Senior', blurb: 'Customer-embedded implementation and integrations, discovery and quick wins, messy-data ingestion, scope management, prototyping vs hardening, stakeholder judgment, handoff and runbooks, product feedback loop, and cross-system debugging.' },
      { id: 'tc-blockchain', title: 'Blockchain / Smart Contract Engineer', level: 'Mid → Senior', blurb: 'Smart contracts on EVM chains — Solidity, gas and storage, consensus (PoW/PoS), wallets and key management, contract security (reentrancy and common vulns), testing and audits, oracles, token standards, L2 scaling, and honest use cases.' },
      { id: 'tc-devex', title: 'Developer Experience / Platform DevEx Engineer', level: 'Mid → Senior', blurb: 'The internal developer as the customer — inner vs outer loop, golden paths and self-service, internal developer platforms (Backstage/IDP), CI/CD and build speed, cognitive load, DevEx and DORA metrics, onboarding time, prioritizing by leverage, and earning adoption.' },
      { id: 'tc-embeddedlinux', title: 'Embedded Linux / BSP Engineer', level: 'Mid → Senior', blurb: 'Making Linux run on custom hardware — board bring-up and the boot chain (boot ROM → SPL → U-Boot → kernel), device tree, kernel configuration and cross-compilation, writing and enabling drivers, Yocto vs Buildroot, flash storage (eMMC/MTD/UBIFS), root filesystems, and debugging panics and probe failures from JTAG to earlycon.' },
      { id: 'tc-mainframe', title: 'Mainframe / COBOL Modernization Engineer', level: 'Mid → Senior', blurb: 'Systems of record on z/OS — COBOL, JCL batch and the batch window, CICS online and pseudo-conversational transactions, VSAM and DB2, packed decimal and PIC clauses, abends (S0C7), and modernization — rehost/refactor/replace/encapsulate, characterization testing, API-enabling (z/OS Connect), and the undocumented business logic that is the real risk.' }
    ]
  },
  {
    id: 'data', field: 'tech', name: 'Data & AI', short: 'Data & AI', glyph: 'AI', color: '#7C3AED', tint: '#F0E9FD',
    tag: 'Analysts, data and analytics engineers, data scientists, ML and LLM engineers, BI, architects and data leaders',
    positions: [
      { id: 'da-analyst', title: 'Data Analyst', level: 'Entry → Senior', blurb: 'SQL, Excel, statistics, A/B tests, dashboards, storytelling.' },
      { id: 'da-eng', title: 'Data Engineer', level: 'Mid → Senior', blurb: 'Pipelines, ELT, CDC, Spark, streaming, dbt, lakehouse, data quality.' },
      { id: 'da-ae', title: 'Analytics Engineer', level: 'Mid → Senior', blurb: 'dbt, dimensional models, tests, semantic layer, metric consistency.' },
      { id: 'da-bi', title: 'BI Developer (Power BI / Tableau)', level: 'Entry → Senior', blurb: 'Data models, DAX, RLS, performance, dashboard design, governance.' },
      { id: 'da-sci', title: 'Data Scientist', level: 'Mid → Senior', blurb: 'ML models, statistics, experiments, causal inference, business impact.' },
      { id: 'da-ml', title: 'Machine Learning Engineer', level: 'Mid → Senior', blurb: 'MLOps, feature stores, serving, monitoring, scaling, LLM deployment.' },
      { id: 'da-llm', title: 'AI / LLM Engineer', level: 'Mid → Senior', blurb: 'RAG, agents, evaluation, guardrails, prompt injection, cost and latency.' },
      { id: 'da-arch', title: 'Data Architect', level: 'Principal', blurb: 'Platform architecture, modeling, governance, MDM, security, cost.' },
      { id: 'da-head', title: 'Head of Data & AI / CDO', level: 'Director · VP · CDO', blurb: 'Data and AI strategy, value, operating model, responsible AI, culture.' },
      { id: 'da-gov', title: 'Data Governance / Data Management Analyst', level: 'Mid → Senior', blurb: 'Data quality, metadata and catalog, lineage, business glossary, stewardship, MDM, classification, privacy.' },
      { id: 'da-compvis', title: 'Computer Vision Engineer', level: 'Mid → Senior', blurb: 'CNNs and transformers, detection and segmentation, IoU/mAP, data and augmentation, optimization, deployment.' },
      { id: 'da-mlops', title: 'MLOps Engineer', level: 'Mid → Senior', blurb: 'Model deployment and serving, CI/CD for ML, feature stores, model registry, drift monitoring, retraining, reproducibility, scaling and cost.' },
      { id: 'da-dataqual', title: 'Data Quality / Data Reliability Engineer', level: 'Mid → Senior', blurb: 'Data quality dimensions, observability (freshness/volume/schema/distribution/lineage), SLAs/SLOs, testing with dbt and Great Expectations, anomaly detection, incident response, data contracts, reconciliation.' },
      { id: 'tc-aigov', title: 'AI Governance / Responsible AI Lead', level: 'Senior · Principal', blurb: 'Responsible-AI frameworks (NIST AI RMF, EU AI Act, ISO 42001), model inventory and risk triage, impact assessments, bias and fairness, transparency and model cards, human oversight, GenAI guardrails, regulation.' },
      { id: 'da-streaming', title: 'Streaming / Real-Time Data Engineer', level: 'Mid → Senior', blurb: 'Processing unbounded data as it arrives — Kafka partitions and ordering, Flink vs Spark Structured Streaming, delivery semantics (at-least-once vs exactly-once), event-time windowing and watermarks, stateful processing and checkpointing, stream joins, backpressure, schema evolution with a registry, and knowing when batch is the better tool.' },
      { id: 'da-experimentation', title: 'Experimentation / A/B Testing Data Scientist', level: 'Mid → Senior', blurb: 'Trustworthy causal inference at scale — experiment design and power/sample-size, primary/secondary/guardrail metrics, randomization units and A/A tests, statistical vs practical significance and confidence intervals, the peeking problem and sequential testing, CUPED and variance reduction, network/interference effects and cluster/geo/switchback designs, sample-ratio-mismatch, the experimentation platform, observational causal methods when you cannot randomize, and the intellectual honesty to guard the learning process.' }
    ]
  },
  {
    id: 'cloud', field: 'tech', name: 'Cloud & DevOps', short: 'Cloud', glyph: 'OPS', color: '#0284C7', tint: '#E3F2FA',
    tag: 'Cloud engineers, DevOps, SRE, platform and Kubernetes engineers, cloud architects',
    positions: [
      { id: 'cl-eng', title: 'Cloud Engineer (AWS / Azure / GCP)', level: 'Mid → Senior', blurb: 'Networking, IAM, compute, storage, IaC, monitoring, cost, DR.' },
      { id: 'cl-devops', title: 'DevOps Engineer', level: 'Mid → Senior', blurb: 'CI/CD, GitOps, containers, IaC, DevSecOps, incidents, DORA.' },
      { id: 'cl-sre', title: 'Site Reliability Engineer (SRE)', level: 'Mid → Senior', blurb: 'SLOs, error budgets, incidents, observability, toil, resilience.' },
      { id: 'cl-plat', title: 'Platform Engineer', level: 'Mid → Senior', blurb: 'Internal developer platforms, golden paths, Backstage, multi-tenancy.' },
      { id: 'cl-k8s', title: 'Kubernetes Engineer', level: 'Mid → Senior', blurb: 'Architecture, networking, security, scaling, troubleshooting, upgrades.' },
      { id: 'cl-arch', title: 'Cloud Architect', level: 'Principal', blurb: 'Landing zones, security, resilience, migration, FinOps, governance.' },
      { id: 'tc-release', title: 'Release / Build Engineer', level: 'Mid → Senior', blurb: 'CI/CD pipelines, build systems, versioning, artifacts, reproducible builds, deployment strategies, rollback.' },
      { id: 'tc-observ', title: 'Observability / Monitoring Engineer', level: 'Mid → Senior', blurb: 'Metrics, logs and traces, SLOs and error budgets, alerting and alert fatigue, OpenTelemetry, distributed tracing, cardinality and cost, incident debugging.' },
      { id: 'tc-finops', title: 'Cloud FinOps / Cloud Cost Engineer', level: 'Mid → Senior', blurb: 'Cloud cost accountability — the FinOps lifecycle (Inform/Optimize/Operate), cost allocation and showback/chargeback, tagging strategy, rightsizing and waste elimination, commitments (RIs/Savings Plans/Spot), unit economics and cost per customer, forecasting and anomaly detection, Kubernetes and storage/egress cost, tooling (CUR/Cost Explorer/Kubecost), guardrails and governance, and the culture/influence work between engineering and finance.' }
    ]
  },
  {
    id: 'sec', field: 'tech', name: 'Cybersecurity', short: 'Security', glyph: 'SEC', color: '#B91C1C', tint: '#FBE9E9',
    tag: 'SOC, security engineering, cloud security, IAM, GRC, architecture and CISO',
    positions: [
      { id: 'sec-soc', title: 'SOC Analyst', level: 'Mid', blurb: 'SIEM, triage, phishing, EDR, incident response, ATT&CK, hunting.' },
      { id: 'sec-eng', title: 'Security Engineer', level: 'Mid → Senior', blurb: 'Zero trust, crypto, vuln management, AppSec, secrets, hardening.' },
      { id: 'sec-cloud', title: 'Cloud Security Engineer', level: 'Senior', blurb: 'Shared responsibility, IAM, CSPM/CNAPP, guardrails, cloud incidents.' },
      { id: 'sec-iam', title: 'IAM Engineer', level: 'Mid → Senior', blurb: 'SAML/OIDC, MFA, JML lifecycle, IGA, PAM, conditional access.' },
      { id: 'sec-pentest', title: 'Penetration Tester / Ethical Hacker', level: 'Mid → Senior', blurb: 'Scoping, rules of engagement, OWASP, AD attacks, reporting, retests, red vs blue.' },
      { id: 'sec-grc', title: 'GRC Analyst', level: 'Mid → Senior', blurb: 'ISO 27001, SOC 2, NIST, PCI, risk registers, audits, vendor risk.' },
      { id: 'sec-socmgr', title: 'SOC Manager', level: 'Manager', blurb: '24x7 staffing, metrics, MDR, playbooks, detection engineering, IR.' },
      { id: 'sec-arch', title: 'Security Architect', level: 'Principal', blurb: 'Zero trust design, threat modeling, data protection, AI security.' },
      { id: 'sec-appsec', title: 'Application Security Engineer', level: 'Mid → Senior', blurb: 'Secure SDLC, threat modeling, SAST/DAST, injection and XSS, supply chain, auth flaws, dev partnership.' },
      { id: 'sec-ir', title: 'Incident Response / Digital Forensics Analyst', level: 'Mid → Senior', blurb: 'IR lifecycle, containment, forensics, order of volatility, chain of custody, ransomware, root cause.' },
      { id: 'sec-ciso', title: 'CISO / Head of Security', level: 'Executive', blurb: 'Strategy, board reporting, budget, regulation, crisis leadership.' },
      { id: 'sec-aisec', title: 'AI Security / ML Red Team Engineer', level: 'Mid → Senior', blurb: 'AI threat modeling, prompt injection (direct and indirect) and defenses, data and model poisoning, model data leakage, agentic/tool-use risk, guardrails and their limits, adversarial examples, AI red teaming, and frameworks (OWASP LLM Top 10, NIST AI RMF, MITRE ATLAS).' },
      { id: 'sec-detection', title: 'Detection & Response Engineer', level: 'Mid → Senior', blurb: 'Detection engineering — SIEM/SOAR, detection-as-code and CI testing, MITRE ATT&CK coverage mapping, false-positive reduction and rule tuning, telemetry gaps, threat hunting and the hunt-to-detect loop, response automation, and program metrics.' },
      { id: 'tc-threatintel', title: 'Cyber Threat Intelligence Analyst', level: 'Mid → Senior', blurb: 'Adversary-focused intelligence — IOCs vs TTPs and the Pyramid of Pain, MITRE ATT&CK, the intelligence lifecycle and requirements, the Diamond Model and Kill Chain, attribution and false flags, strategic/operational/tactical products, finished reporting (BLUF, calibrated confidence), ISACs and STIX/TAXII, and measuring value by decisions changed.' },
      { id: 'tc-devsecops', title: 'DevSecOps Engineer', level: 'Mid → Senior', blurb: 'Security built into CI/CD — shift-left and pipeline gates, SAST/DAST/SCA and SBOMs, secrets management, IaC and container/image scanning, policy-as-code (OPA), supply-chain security, vulnerability triage and remediation SLAs, and the culture of making the secure path the easy path.' },
      { id: 'sec-ot', title: 'OT / ICS / SCADA Security Engineer', level: 'Mid → Senior', blurb: 'Securing industrial control systems — the Purdue model and IT/OT segmentation (zones and conduits), the safety/availability-first mindset (a PLC is not a laptop), industrial protocols (Modbus, DNP3) and their lack of security, passive monitoring, risk-based patching around maintenance windows, secure DMZ-brokered remote access, NERC CIP and IEC 62443, OT-aware incident response, asset inventory, and partnering with plant engineers.' }
    ]
  },
  {
    id: 'infra', field: 'tech', name: 'Infrastructure & Architecture', short: 'Infra', glyph: 'INF', color: '#475569', tint: '#EEF1F5',
    tag: 'Systems administrators, network engineers, DBAs and solutions architects',
    positions: [
      { id: 'inf-sys', title: 'Systems Administrator / Engineer', level: 'Mid → Senior', blurb: 'Linux, Windows, AD, virtualization, backups, patching, automation.' },
      { id: 'inf-net', title: 'Network Engineer', level: 'Mid → Senior', blurb: 'Subnetting, routing, BGP/OSPF, firewalls, SD-WAN, Wi-Fi, cloud networking.' },
      { id: 'inf-dba', title: 'Database Administrator (SQL Server / PostgreSQL)', level: 'Mid → Senior', blurb: 'Backups, HA/DR, tuning, indexes, locking, upgrades, migrations.' },
      { id: 'inf-sa', title: 'Solutions Architect', level: 'Senior → Principal', blurb: 'Requirements, NFRs, integration, build vs buy, cost, cloud, AI designs.' },
      { id: 'inf-ea', title: 'Enterprise Architect', level: 'Senior → Principal', blurb: 'TOGAF, business/IT strategy, capability maps, roadmaps, governance, stakeholder alignment.' },
      { id: 'tc-tech-support', title: 'IT Support / Help Desk Technician', level: 'Entry → Mid', blurb: 'Troubleshooting, ticketing/ITSM, SLAs, accounts, remote support, imaging, escalation, customer service.' }
    ]
  },
  {
    id: 'entapps', field: 'tech', name: 'Enterprise Apps (CRM, ITSM, HCM)', short: 'Ent Apps', glyph: 'APP', color: '#0E7490', tint: '#E2F4F7',
    tag: 'Salesforce, ServiceNow, Workday, Dynamics 365 and NetSuite roles',
    positions: [
      { id: 'ea-sfadm', title: 'Salesforce Administrator', level: 'Mid → Senior', blurb: 'Security model, Flow, data, reports, Service/Sales Cloud, Agentforce.' },
      { id: 'ea-sfdev', title: 'Salesforce Developer', level: 'Mid → Senior', blurb: 'Apex, governor limits, triggers, LWC, async, integrations, testing.' },
      { id: 'ea-snow', title: 'ServiceNow Developer / Admin', level: 'Mid → Senior', blurb: 'Business rules, GlideRecord, ACLs, Flow Designer, CMDB, catalog.' },
      { id: 'ea-wday', title: 'Workday HCM / Financials Consultant', level: 'Mid → Senior', blurb: 'Sup orgs, business processes, security, reports, EIB/Studio.' },
      { id: 'ea-d365', title: 'Dynamics 365 Consultant', level: 'Mid → Senior', blurb: 'F&O finance and SCM, Business Central, Dataverse, Power Platform.' },
      { id: 'ea-ns', title: 'NetSuite Administrator / Consultant', level: 'Mid → Senior', blurb: 'Saved searches, roles, SuiteFlow, SuiteScript, OneWorld, close.' }
    ]
  },
  {
    id: 'prod', field: 'tech', name: 'Product & Delivery', short: 'Product', glyph: 'PM', color: '#7C3AED', tint: '#F1EAFD',
    tag: 'Business analysts, product managers, Scrum Masters, TPMs and PMO leaders',
    positions: [
      { id: 'pd-ba', title: 'Business Analyst', level: 'Mid → Senior', blurb: 'Elicitation, user stories, process mapping, gap analysis, UAT, SQL.' },
      { id: 'pd-pm', title: 'Product Manager / Product Owner', level: 'Mid → Senior', blurb: 'Discovery, prioritization (RICE), metrics, A/B tests, roadmap, launch.' },
      { id: 'pd-sm', title: 'Scrum Master / Agile Coach', level: 'Mid → Senior', blurb: 'Scrum events, coaching, flow metrics, retros, SAFe, transformation.' },
      { id: 'pd-tpm', title: 'Technical Program / Project Manager', level: 'Senior', blurb: 'Critical path, risks, dependencies, EVM, migrations, ERP programs.' },
      { id: 'pd-pmo', title: 'PMO Director / Head of Delivery', level: 'Director', blurb: 'Portfolio prioritization, intake, capacity, governance, benefits.' },
      { id: 'ai-pm', title: 'AI Product Manager', level: 'Mid → Senior', blurb: 'AI/ML product strategy, model selection, RAG vs fine-tune, evals, hallucinations, responsible AI, cost and latency.' },
      { id: 'pd-growthpm', title: 'Growth Product Manager', level: 'Mid → Senior', blurb: 'AARRR funnel, activation and retention, experimentation, A/B test rigor, growth loops, PLG, north star metric, cohorts.' },
      { id: 'pd-datapm', title: 'Data Product Manager', level: 'Mid → Senior', blurb: 'Data platforms and pipelines (ETL/ELT), data quality and SLAs, metrics governance, lineage, privacy, ML products, cost.' },
      { id: 'pd-prodops', title: 'Product Operations Manager', level: 'Mid → Senior', blurb: 'Product ops pillars (process, tooling, insights), planning cadence, voice-of-customer synthesis, launch coordination, roadmap governance, influence without authority.' },
      { id: 'tc-localization', title: 'Localization / Globalization Manager', level: 'Mid → Senior', blurb: 'i18n vs l10n, translation management (TMS), translation memory and glossaries, in-context QA, machine translation and MTPE, vendor management, cultural adaptation.' }
    ]
  },
  {
    id: 'finspec', field: 'fin', name: 'Finance Specialists', short: 'Specialists', glyph: 'SPC', color: '#0F766E', tint: '#E3F4F2',
    tag: 'Revenue, cost, payroll, credit, M&A / investment, financial risk and investor relations',
    positions: [
      { id: 'fs-rev', title: 'Revenue Accountant (ASC 606)', level: 'Mid → Senior', blurb: 'Five steps, SSP allocation, variable consideration, deferred revenue.' },
      { id: 'fs-cost', title: 'Cost Accountant', level: 'Mid → Senior', blurb: 'Standard cost, variances, overhead, inventory reserves, margins.' },
      { id: 'fs-pay', title: 'Payroll Manager', level: 'Manager', blurb: 'Payroll cycle, taxes, FLSA, multi-state, controls, year-end.' },
      { id: 'fs-credit', title: 'Credit Analyst / Credit Manager', level: 'Mid → Manager', blurb: '5 Cs, ratios, limits, DSO, collections, CECL, bankruptcy.' },
      { id: 'fs-ib', title: 'Corporate Development / Investment Analyst', level: 'Mid → Senior', blurb: 'DCF, comps, WACC, LBO, accretion/dilution, due diligence.' },
      { id: 'fs-risk', title: 'Financial Risk Analyst', level: 'Mid → Senior', blurb: 'VaR, stress tests, PD/LGD/EAD, liquidity, Basel, model risk.' },
      { id: 'fs-ir', title: 'Investor Relations Manager / Director', level: 'Manager → Director', blurb: 'Earnings process, Reg FD, guidance, targeting, equity story, activism, proxy season.' },
      { id: 'fs-quant', title: 'Quantitative Analyst (Quant)', level: 'Mid → Senior', blurb: 'Pricing models, Black-Scholes, VaR, Monte Carlo, risk-neutral measure, Greeks, overfitting, coding.' },
      { id: 'fs-pe', title: 'Private Equity Associate', level: 'Mid → Senior', blurb: 'LBO modeling, IRR vs MOIC, due diligence, valuation, value creation, deal risk, portfolio monitoring.' },
      { id: 'fs-fund', title: 'Fund Accountant', level: 'Mid → Senior', blurb: 'NAV calculation, capital calls and distributions, investor allocations, valuation, reconciliations, controls.' },
      { id: 'fin-reanalyst', title: 'Real Estate / Investment Analyst', level: 'Entry → Senior', blurb: 'Underwriting, cap rates, NOI, DCF pro forma, IRR/equity multiple, LTV/DSCR, market analysis, value-add.' },
      { id: 'fa-loansvc', title: 'Loan Servicing / Portfolio Specialist', level: 'Entry → Senior', blurb: 'Post-close loan management — payment application and waterfalls, escrow accounts and the RESPA annual analysis, delinquency stages and loss mitigation (forbearance, modification, short sale), investor reporting and remittance, payoffs and lien release, regulatory framework (RESPA/TILA/FDCPA/FCRA/SCRA/CFPB), bankruptcy handling, and portfolio metrics.' },
      { id: 'fin-wealthops', title: 'Wealth Management / Brokerage Operations Specialist', level: 'Entry → Senior', blurb: 'Trade settlement (T+1), account opening and KYC/CIP, ACATS transfers, corporate actions, daily reconciliation and breaks, cost-basis maintenance, settlement fails and buy-ins, compliance and customer-asset protection, brokerage/clearing systems, error correction and exception handling.' },
      { id: 'fa-transferpricing', title: 'Transfer Pricing Analyst', level: 'Mid → Senior', blurb: 'Pricing cross-border related-party transactions at arm\'s length — the OECD methods (CUP, resale price, cost plus, TNMM, profit split), functional analysis (FAR), comparability and benchmarking (interquartile range, PLIs), intangibles and DEMPE, intragroup services and the benefit test, financing, BEPS three-tier documentation (master/local file, CbCR), APAs and MAP, business restructurings and exit charges, Pillar Two awareness, and audit defense.' },
      { id: 'fs-tradingops', title: 'Investment / Trading Operations Analyst', level: 'Entry → Senior', blurb: 'The post-trade control layer — the trade lifecycle, confirmation vs affirmation, settlement cycles (T+1) and delivery-versus-payment, investigating reconciliation breaks and failed settlements (SSIs), position and cash reconciliation, corporate actions (mandatory vs voluntary), OTC derivatives ops (ISDA, lifecycle, central clearing), collateral and margin (initial vs variation), operational-risk controls and segregation of duties, and straight-through processing.' },
      { id: 'fin-trustofficer', title: 'Trust Officer / Trust Administrator', level: 'Mid → Senior', blurb: 'Administering trusts as a corporate fiduciary — fiduciary duty (loyalty, prudence, impartiality, duty to account), revocable vs irrevocable trusts, interpreting the trust document and grantor intent, discretionary distributions and the HEMS standard, the Prudent Investor Rule, income vs principal and unitrust/power-to-adjust, trust settlement and step-up in basis, beneficiary relations, and OCC Reg 9 oversight.' },
      { id: 'fin-valuation', title: 'Business Valuation Analyst', level: 'Mid → Senior', blurb: 'Valuing companies and equity interests — the three approaches (income, market, asset), DCF and WACC, terminal value, comparable-company and precedent-transaction multiples, standards of value (fair market vs fair vs investment value), 409A and purchase price allocation, DLOM and control premiums/minority discounts, normalizing adjustments, USPAP/SSVS, and defensible expert reports.' },
      { id: 'fs-structured', title: 'Structured Finance / Securitization Analyst', level: 'Mid → Senior', blurb: 'Pooling and tranching cash-flow assets into ABS/MBS/CLOs — securitization mechanics, tranching and subordination, credit enhancement (subordination, overcollateralization, excess spread, reserves) and how to size it, cash-flow waterfalls and coverage-test triggers, SPVs with true sale and bankruptcy-remoteness, prepayment and extension risk, rating-agency criteria and stress, pool stratification and static-pool loss analysis, CLO active management, realistic stress testing, post-close surveillance, and the ethics lessons of 2008.' },
      { id: 'fs-equityresearch', title: 'Equity Research Associate', level: 'Entry → Senior', blurb: 'Sell-side equity research supporting a senior analyst across a sector — three-statement modeling, earnings previews and reviews, estimates vs consensus and variant perception, valuation (DCF, comps, EV/EBITDA, price targets), the investment thesis, buy/hold/sell ratings, initiating coverage, channel checks and mosaic theory, Reg AC and the research/banking wall, and communicating a call concisely to clients.' }
    ]
  },
  {
    id: 'scmspec', field: 'scm', name: 'Operations Specialists', short: 'Ops Specialists', glyph: 'OPX', color: '#B45309', tint: '#FBF0E3',
    tag: 'Supply chain analysts, S&OP, manufacturing engineers, EHS, trade compliance, reliability',
    positions: [
      { id: 'ss-analyst', title: 'Supply Chain Analyst', level: 'Mid', blurb: 'KPIs, safety stock, EOQ, forecast accuracy, OTIF, SQL and BI.' },
      { id: 'ss-sop', title: 'S&OP / IBP Manager', level: 'Manager', blurb: 'Monthly cycle, consensus demand, supply review, scenarios, bias.' },
      { id: 'ss-mfgeng', title: 'Manufacturing / Process Engineer', level: 'Mid → Senior', blurb: 'Lean, OEE, takt, SPC, Cpk, PFMEA, DMAIC, NPI, automation.' },
      { id: 'ss-ehs', title: 'EHS Manager', level: 'Manager', blurb: 'OSHA, TRIR, hierarchy of controls, LOTO, ISO 45001/14001, culture.' },
      { id: 'ss-trade', title: 'Trade Compliance Manager', level: 'Manager', blurb: 'HTS classification, valuation, origin, tariffs, EAR/ITAR, sanctions.' },
      { id: 'ss-rel', title: 'Maintenance / Reliability Engineer', level: 'Mid → Senior', blurb: 'MTBF, RCM, predictive maintenance, RCA, CMMS, TPM, spares.' }
    ]
  },
  {
    id: 'hrcore', field: 'hr', name: 'Human Resources', short: 'HR', glyph: 'HR', color: '#9333EA', tint: '#F3E8FD',
    tag: 'HRBP, talent acquisition, total rewards and CHRO',
    positions: [
      { id: 'hr-hrbp', title: 'HR Business Partner', level: 'Senior', blurb: 'Employee relations, investigations, org design, talent, retention, law.' },
      { id: 'hr-ta', title: 'Talent Acquisition Manager', level: 'Manager', blurb: 'Intake, sourcing, structured interviews, metrics, offers, compliance.' },
      { id: 'hr-comp', title: 'Compensation & Benefits Manager', level: 'Manager', blurb: 'Market pricing, ranges, merit, incentives, equity, pay equity, benefits.' },
      { id: 'hr-chro', title: 'HR Director / CHRO', level: 'Executive', blurb: 'People strategy, succession, culture, operating model, board, change.' }
    ]
  },
  {
    id: 'salesmkt', field: 'sales', name: 'Sales, Marketing & Customer Success', short: 'Sales & Mkt', glyph: 'S&M', color: '#DB2777', tint: '#FCE7F1',
    tag: 'B2B sales, sales leadership, growth marketing and customer success',
    positions: [
      { id: 'sm-ae', title: 'Account Executive (B2B / Enterprise)', level: 'Mid → Senior', blurb: 'MEDDICC, discovery, objections, pipeline, negotiation, closing.' },
      { id: 'sm-sdir', title: 'Sales Manager / Director', level: 'Manager → Director', blurb: 'Hiring, coaching, forecasting, quotas, territories, comp, culture.' },
      { id: 'sm-mkt', title: 'Digital / Growth Marketing Manager', level: 'Manager', blurb: 'Paid search/social, SEO, CAC/ROAS, attribution, testing, ABM.' },
      { id: 'sm-csm', title: 'Customer Success Manager', level: 'Mid → Senior', blurb: 'Onboarding, health scores, churn, NRR, QBRs, renewals, expansion.' },
      { id: 'sm-am', title: 'Account Manager / Key Account Manager', level: 'Mid → Senior', blurb: 'Retention, expansion, multi-threading, QBRs, renewals, NRR, saving at-risk accounts.' }
    ]
  },
  {
    id: 'hcare', field: 'health', name: 'Healthcare', short: 'Healthcare', glyph: 'RN', color: '#0891B2', tint: '#E0F4F8',
    tag: 'Nurses, nurse leaders, revenue cycle and Epic / clinical informatics',
    positions: [
      { id: 'hc-rn', title: 'Registered Nurse', level: 'Mid → Senior', blurb: 'Prioritization, SBAR, safety, sepsis, delegation, patient advocacy.' },
      { id: 'hc-nm', title: 'Nurse Manager / Director of Nursing', level: 'Manager → Director', blurb: 'Staffing, HPPD, quality, HCAHPS, retention, just culture, Joint Commission.' },
      { id: 'hc-rcm', title: 'Revenue Cycle Manager', level: 'Manager', blurb: 'Denials, AR days, coding, prior auth, payers, compliance, collections.' },
      { id: 'hc-epic', title: 'Epic Analyst / Clinical Informatics', level: 'Mid → Senior', blurb: 'Build, testing, upgrades, HL7/FHIR, CDS, alert fatigue, go-lives.' },
      { id: 'hc-claims', title: 'Medical Claims Examiner / Health Claims Analyst', level: 'Entry → Senior', blurb: 'Eligibility, benefits/coverage, CPT/ICD, EOBs, adjudication, denials & appeals, payer rules, compliance.' },
      { id: 'hc-casemgr', title: 'RN Case Manager / Utilization Review Nurse', level: 'Mid → Senior', blurb: 'Utilization review, InterQual/MCG, level of care, discharge planning, care coordination, payers, denials, documentation.' },
      { id: 'hc-cno', title: 'Chief Nursing Officer (CNO)', level: 'Executive', blurb: 'Nursing strategy, safe staffing, quality and patient safety, workforce and retention, budget, nurse leadership, just culture.' },
      { id: 'hc-infprev', title: 'Infection Preventionist', level: 'Mid → Senior', blurb: 'HAI surveillance (CLABSI/CAUTI/SSI), bundles, hand hygiene, isolation precautions, outbreak response, NHSN/SIR, stewardship.' },
      { id: 'hc-him', title: 'Health Information Manager / HIM Director', level: 'Manager → Director', blurb: 'Record integrity and governance, HIPAA Privacy/Security, release of information, breach response, coding oversight, retention and destruction, EHR/interoperability.' },
      { id: 'hc-admin', title: 'Healthcare Administrator / Hospital Administrator', level: 'Manager → Executive', blurb: 'Operations, budgets and reimbursement, value-based care, quality and patient safety, Joint Commission/CMS/EMTALA, staffing, patient flow, strategy, mission vs margin.' },
      { id: 'hc-patientaccess', title: 'Patient Access / Registration Specialist', level: 'Entry → Senior', blurb: 'The front door of the revenue cycle — registration accuracy, insurance eligibility and benefits (270/271), prior authorization, coordination of benefits, point-of-service collections and estimates, pre-registration, HIPAA privacy, EMTALA in the ER, and front-end denial prevention.' },
      { id: 'hc-surgsched', title: 'Surgery Scheduler / OR Coordinator', level: 'Entry → Senior', blurb: 'The coordination hub that gets surgical cases ready and on the schedule — complete and accurate case posting (procedure, laterality, duration), block scheduling and OR utilization, surgeon preference cards, insurance authorization as a hard gate, coordinating equipment/implants/loaner trays and vendors, add-ons and emergencies, resolving room/time conflicts, day-of changes, and communicating across surgeons, anesthesia, pre-op and sterile processing.' },
      { id: 'hc-patientfinancial', title: 'Patient Financial Counselor / Financial Navigator', level: 'Entry → Senior', blurb: 'The empathetic financial conversation around care — out-of-pocket estimates (deductible, coinsurance, copay, out-of-pocket max), Good Faith Estimates and the No Surprises Act, prior authorization as a coverage gate, screening for financial assistance/charity care and Medicaid/marketplace coverage, workable payment plans, explaining bills and EOBs, dispute handling, and balancing collection with the patient interest.' }
    ]
  },
  {
    id: 'health-clin', field: 'health', name: 'Clinical & Allied Health', short: 'Clinical', glyph: 'MD', color: '#0891B2', tint: '#E0F4F8',
    tag: 'Nurse practitioners, pharmacists, physical therapists, lab and imaging techs, coders and practice managers',
    positions: [
      { id: 'hc-np', title: 'Nurse Practitioner', level: 'Mid → Senior', blurb: 'Assessment, diagnosis, prescribing, scope of practice, patient care, collaboration.' },
      { id: 'hc-pharmacist', title: 'Pharmacist', level: 'Mid → Senior', blurb: 'Dispensing accuracy, interactions, counseling, MTM, compliance, verification.' },
      { id: 'hc-pt', title: 'Physical Therapist', level: 'Entry → Senior', blurb: 'Evaluation, treatment plans, outcomes, documentation, patient motivation.' },
      { id: 'hc-medtech', title: 'Medical Lab Technologist', level: 'Entry → Senior', blurb: 'Testing, QC, CLIA, specimen handling, accuracy, result integrity.' },
      { id: 'hc-radtech', title: 'Radiologic Technologist', level: 'Entry → Senior', blurb: 'Imaging, positioning, radiation safety, ALARA, PACS, patient care.' },
      { id: 'hc-coder', title: 'Medical Coder / Biller', level: 'Entry → Senior', blurb: 'ICD-10, CPT, compliance, denials, documentation, accuracy.' },
      { id: 'hc-cdi', title: 'Clinical Documentation Integrity Specialist', level: 'Mid → Senior', blurb: 'Concurrent record review, compliant provider queries, CC/MCC and DRGs, CMI/SOI/ROM, clinical validation, denials, compliance.' },
      { id: 'hc-practice-mgr', title: 'Medical Practice Manager', level: 'Mid → Senior', blurb: 'Operations, staff, billing, scheduling, compliance, patient experience.' },
      { id: 'hc-pa', title: 'Physician Assistant', level: 'Mid → Senior', blurb: 'Assessment, diagnosis, prescribing, scope, collaboration, patient care.' },
      { id: 'hc-ot', title: 'Occupational Therapist', level: 'Entry → Senior', blurb: 'Evaluation, treatment plans, ADLs, adaptation, outcomes, documentation.' },
      { id: 'hc-rt', title: 'Respiratory Therapist', level: 'Entry → Senior', blurb: 'Ventilators, ABGs, oxygen therapy, airway, critical care, education.' },
      { id: 'hc-slp', title: 'Speech-Language Pathologist', level: 'Entry → Senior', blurb: 'Speech, language, swallowing/dysphagia, aphasia, AAC, fluency, IEPs, documentation.' },
      { id: 'hc-sono', title: 'Diagnostic Medical Sonographer', level: 'Entry → Senior', blurb: 'Ultrasound physics, protocols, artifacts, Doppler, ALARA safety, ergonomics, image quality.' },
      { id: 'hc-crna', title: 'Nurse Anesthetist (CRNA)', level: 'Senior', blurb: 'Anesthesia plan, airway, pharmacology, monitoring, regional, crisis management, safety.' },
      { id: 'hc-dh', title: 'Dental Hygienist', level: 'Entry → Senior', blurb: 'Periodontal charting, prophylaxis vs. SRP, radiographs, infection control, patient education, scope.' },
      { id: 'hc-rd', title: 'Registered Dietitian / Nutritionist', level: 'Entry → Senior', blurb: 'Nutrition assessment, medical nutrition therapy, diabetes and renal diets, counseling, evidence.' },
      { id: 'hc-surgtech', title: 'Surgical Technologist', level: 'Entry → Senior', blurb: 'Sterile field, instrument passing, surgical counts, asepsis, specimens, OR workflow, time-out safety.' },
      { id: 'hc-paramedic', title: 'Paramedic / EMT', level: 'Entry → Senior', blurb: 'Primary assessment, airway, cardiac and trauma care, protocols and medical direction, scene safety, transport.' },
      { id: 'hc-pharmtech', title: 'Pharmacy Technician', level: 'Entry → Mid', blurb: 'Dispensing accuracy, compounding basics, inventory and controlled substances, insurance billing, counting and verification.' },
      { id: 'hc-genetic', title: 'Genetic Counselor', level: 'Mid → Senior', blurb: 'Risk assessment, pedigrees, test selection and interpretation, VUS, ethics, non-directive counseling.' },
      { id: 'hc-dentist', title: 'Dentist (General)', level: 'Entry → Senior', blurb: 'Diagnosis, restorations, treatment planning, radiographs, local anesthesia, ethics and informed consent.' },
      { id: 'hc-optometrist', title: 'Optometrist', level: 'Entry → Senior', blurb: 'Refraction, comprehensive eye exams, ocular disease, prescribing, co-management and referral.' },
      { id: 'hc-vet', title: 'Veterinarian', level: 'Entry → Senior', blurb: 'Diagnosis, surgery and anesthesia, client communication, euthanasia ethics, practice and antibiotic stewardship.' },
      { id: 'hc-audiologist', title: 'Audiologist', level: 'Mid → Senior', blurb: 'Audiogram interpretation, hearing loss types, hearing aids and real-ear verification, cochlear implants, balance, tinnitus.' },
      { id: 'hc-podiatrist', title: 'Podiatrist (DPM)', level: 'Entry → Senior', blurb: 'Foot and ankle care, diabetic foot and limb salvage, biomechanics and orthotics, wound care, surgery.' },
      { id: 'hc-midwife', title: 'Certified Nurse Midwife', level: 'Mid → Senior', blurb: 'Prenatal care, physiologic labor and birth, risk assessment and OB collaboration, emergencies, postpartum.' },
      { id: 'hc-perfusion', title: 'Perfusionist', level: 'Mid → Senior', blurb: 'Heart-lung machine and cardiopulmonary bypass, anticoagulation, cardioplegia, crisis management, safety.' },
      { id: 'hc-phleb', title: 'Phlebotomist', level: 'Entry → Mid', blurb: 'Venipuncture and capillary technique, order of draw and tubes, patient ID and labeling, hemolysis, safety, specimen handling.' },
      { id: 'hc-nucmed', title: 'Nuclear Medicine Technologist', level: 'Entry → Senior', blurb: 'Radiopharmaceuticals, imaging protocols, SPECT/PET, radiation safety and ALARA, QC, dose calculation, patient care.' },
      { id: 'hc-ma', title: 'Medical Assistant', level: 'Entry → Senior', blurb: 'Rooming, vitals, injections and EKGs, CLIA-waived tests, phlebotomy, EHR documentation, scheduling, scope of practice, infection control.' },
      { id: 'hc-radther', title: 'Radiation Therapist', level: 'Entry → Senior', blurb: 'Linac treatment delivery, patient positioning and immobilization, IGRT, IMRT/VMAT, fractionation, ALARA and radiation safety, QA, side-effect monitoring.' },
      { id: 'hc-spd', title: 'Sterile Processing Technician', level: 'Entry → Mid', blurb: 'Decontamination, sterilization cycles, instrument inspection and tray assembly, IFU, Spaulding classification, monitoring (BI/CI/Bowie-Dick), tracking and recall.' },
      { id: 'hc-mri', title: 'MRI Technologist', level: 'Entry → Senior', blurb: 'Magnet safety and zones, ferromagnetic screening, pulse sequences (T1/T2/FLAIR/DWI), contrast and NSF/eGFR, SAR and acoustic noise, implant/device compatibility, positioning, image quality and artifacts, patient care.' },
      { id: 'hc-cathlab', title: 'Cardiovascular / Cath Lab Technologist', level: 'Mid → Senior', blurb: 'Hemodynamics and waveforms, coronary anatomy and angiography, sterile field, scrub/monitor/circulate roles, PCI and stents, ACLS and emergencies, radiation safety, closure devices, STEMI activation.' },
      { id: 'hc-histo', title: 'Histotechnologist', level: 'Entry → Mid', blurb: 'Grossing support, fixation, processing, embedding, microtomy, H&E and special stains, IHC, frozen sections, QC and troubleshooting, specimen identification and CLIA.' },
      { id: 'hc-dialysis', title: 'Dialysis Technician', level: 'Entry → Mid', blurb: 'Hemodialysis machine setup and the dialysis circuit, water treatment and AAMI standards, vascular access (fistula/graft/catheter), cannulation, dry weight and fluid removal, intradialytic monitoring and complications, infection control, safety and alarms.' },
      { id: 'hc-sleep', title: 'Polysomnographic (Sleep) Technologist', level: 'Entry → Senior', blurb: 'PSG hookup and the 10-20 system, EEG/EOG/EMG/ECG channels, sleep staging and AASM scoring, apnea vs hypopnea and the AHI, CPAP/BiPAP titration, oxygen and safety, artifact troubleshooting, patient education.' },
      { id: 'hc-cyto', title: 'Cytotechnologist', level: 'Entry → Senior', blurb: 'Pap test screening and the Bethesda System, cell recognition and N:C ratio, HPV co-testing, non-gyn specimens (effusions, urine, FNA/ROSE), specimen adequacy, CLIA workload limits and rescreening QC, reactive vs malignant.' },
      { id: 'hc-eeg', title: 'Neurodiagnostic / EEG Technologist', level: 'Entry → Senior', blurb: 'The international 10-20 system and electrode placement, bipolar vs referential montages and phase reversal, normal rhythms and the posterior dominant rhythm, epileptiform discharges and seizures, artifact recognition, activation procedures (HV, photic, sleep), routine/ambulatory/LTM/ICU cEEG, evoked potentials, impedance and infection control, and seizure safety.' },
      { id: 'hc-bmet', title: 'Biomedical Equipment Technician (BMET)', level: 'Entry → Senior', blurb: 'Medical device preventive maintenance and repair, electrical safety testing and leakage current (NFPA 99/IEC 62353), incoming/acceptance inspection, systematic troubleshooting, recalls and hazard alerts (FDA/ECRI), work orders and the CMMS, regulatory framework (Joint Commission/CMS/AAMI/AEM), networked-device cybersecurity, test-equipment calibration, and device-incident response.' },
      { id: 'hc-surgassist', title: 'Surgical First Assistant', level: 'Mid → Senior', blurb: 'Operative-field assisting — exposure and retraction, tissue handling, hemostasis, suturing and closure; sterile technique, counts, positioning, anatomy, and working under the surgeon.' },
      { id: 'hc-ophthalmic', title: 'Ophthalmic Technician / Technologist', level: 'Entry → Senior', blurb: 'Eye-care clinical support — visual acuity, tonometry (IOP), refraction and lensometry, pupils and motility, OCT, visual fields and imaging, diagnostic drops, infection control and instrument care, patient care, and scope within the eye-care team.' },
      { id: 'hc-mammography', title: 'Mammography Technologist', level: 'Entry → Senior', blurb: 'Specialized breast imaging — CC/MLO positioning and compression, MQSA regulation and QC, 2D vs 3D tomosynthesis, image quality and artifacts, ALARA and dose, breast density, diagnostic workup views (spot/magnification/Eklund), and compassionate patient care.' },
      { id: 'hc-lactation', title: 'Lactation Consultant / IBCLC', level: 'Entry → Senior', blurb: 'Skilled breastfeeding support — latch and positioning assessment, milk supply and pumping, sore nipples, tongue-tie, newborn intake and weight, supplementation, medications in lactation, NICU/preemie and multiples, non-judgmental counseling, scope and referral.' },
      { id: 'hc-telemetry', title: 'Telemetry / Cardiac Monitor Technician', level: 'Entry → Mid', blurb: 'Continuous cardiac rhythm monitoring — ECG waveform and intervals, rate calculation, 5-lead placement and lead selection, rhythm recognition (sinus, a-fib/flutter, SVT, PVCs, V-tach/V-fib, asystole, AV blocks, paced and junctional), QT and ST awareness, artifact vs true arrhythmia, alarm management, escalation and clear communication, documentation, HIPAA, and the PEA limitation of the monitor.' },
      { id: 'hc-orthotech', title: 'Orthopedic Technologist / Cast Technician', level: 'Entry → Mid', blurb: 'Casting and splinting under the orthopedic provider — plaster vs fiberglass, application technique and molding, padding over bony prominences, splint-vs-cast and allowing for swelling, assisting fracture reduction, traction, bracing and appliance fitting, neurovascular checks, complications (compartment syndrome, pressure sores, thermal burns, DVT, cast syndrome), cast-saw safety and removal, pediatric casting, patient education, scope, and infection control.' },
      { id: 'hc-hyperbaric', title: 'Hyperbaric Technologist', level: 'Entry → Mid', blurb: 'Hyperbaric oxygen therapy — gas-law physiology (Boyle/Henry), monoplace vs multiplace chambers, treatment profiles (ATA, Navy tables), oxygen-fire safety and prohibited items, barotrauma and ear equalization, oxygen toxicity and air breaks, contraindications (untreated pneumothorax), patient monitoring, emergencies and scope.' },
      { id: 'hc-navigator', title: 'Patient Navigator / Oncology Nurse Navigator', level: 'Entry → Senior', blurb: 'Guiding patients through a complex system — barriers to care (financial, transportation, language, fear), care coordination and timeliness, the cancer continuum and tumor boards, psychosocial support within scope, health equity and disparities, patient education, survivorship, multidisciplinary teamwork, metrics and scope.' },
      { id: 'hc-interpreter', title: 'Medical Interpreter', level: 'Entry → Senior', blurb: 'Faithful spoken-language interpreting in healthcare — consecutive/simultaneous/sight translation, the ethics (accuracy/fidelity, confidentiality, impartiality, role boundaries), first-person technique and pre-session, cultural mediation, managing family interpreters and flow, terminology, remote (OPI/VRI), certification (CMI/CHI) and patient-safety stakes.' },
      { id: 'hc-orthotist', title: 'Orthotist / Prosthetist (O&P)', level: 'Entry → Senior', blurb: 'Custom braces and artificial limbs — patient assessment, casting and 3D scanning, device design and component selection, fitting and alignment, gait analysis, materials, follow-up care, team collaboration and scope.' },
      { id: 'hc-dosimetrist', title: 'Medical Dosimetrist', level: 'Mid → Senior', blurb: 'Radiation treatment planning — CT sim to first treatment, target volumes and organs at risk, 3D/IMRT/VMAT and SBRT techniques, plan optimization, DVH evaluation, dose constraints, image fusion, motion management, and plan QA with the physicist and oncologist.' },
      { id: 'hc-childlife', title: 'Child Life Specialist', level: 'Entry → Senior', blurb: 'Helping children cope with illness and hospitalization — developmental assessment, procedural preparation, therapeutic and medical play, real-time coping support, family-centered care for parents and siblings, grief support, scope and ethics.' },
      { id: 'hc-anesthtech', title: 'Anesthesia Technician', level: 'Entry → Mid', blurb: 'Supporting anesthesia providers — anesthesia machine setup and pre-use checks, airway and monitoring equipment, supplies and par levels, sterile technique, specialty and emergency carts, equipment troubleshooting, and scope of practice.' },
      { id: 'hc-pct', title: 'Patient Care Technician / CNA', level: 'Entry', blurb: 'Direct bedside care under the nurse — ADLs and dignity, vital signs and reporting changes, fall prevention and patient safety, safe transfers and mobility, infection control, I&O documentation, phlebotomy/EKG basics, and scope of practice.' },
      { id: 'hc-wound', title: 'Wound, Ostomy & Continence (WOC) Nurse', level: 'Mid → Senior', blurb: 'Specialty RN — wound assessment and NPIAP pressure-injury staging, prevention bundles, moist-wound-healing dressing selection, debridement types and scope, infection vs colonization, ostomy and peristomal skin care and teaching, continence, and the TIME/whole-patient approach.' },
      { id: 'hc-endotech', title: 'Endoscopy / GI Technician', level: 'Entry → Mid', blurb: 'Supporting endoscopy — the full scope reprocessing sequence and high-level disinfection, why it is high-stakes (biofilm, duodenoscope outbreaks), procedure assisting and accessories, specimen handling, sedation-monitoring support, equipment and leak testing, patient prep, and infection control.' },
      { id: 'hc-optician', title: 'Optician / Dispensing Optician', level: 'Entry → Senior', blurb: 'Turning the prescription into eyewear — reading the Rx (sphere/cylinder/axis/add/prism), PD and fitting-height measurement, lens materials and the Abbe/thickness trade-offs, coatings honestly, lens designs, frame selection and fitting, ANSI Z80.1 verification, adjustments and non-adaptation troubleshooting.' },
      { id: 'hc-echosono', title: 'Echocardiographer / Cardiac Sonographer', level: 'Entry → Senior', blurb: 'Imaging the heart with ultrasound — 2D/M-mode/Doppler/color/strain, standard acoustic windows and views, chamber quantification and wall thickness, ejection fraction by biplane Simpson\'s, valve assessment (continuity equation, gradients) and regurgitation grading, global longitudinal strain, stress echo and TEE assistance, recognizing and escalating urgent findings, and getting diagnostic images on difficult studies.' },
      { id: 'hc-ivtherapy', title: 'Infusion / IV Therapy Nurse', level: 'Entry → Senior', blurb: 'The specialty RN of vascular access and safe infusion — peripheral/midline vs central access (PICC, port, tunneled), ultrasound-guided sticks, central-line care and CLABSI prevention, infusion pharmacology including chemo and biologics, recognizing and managing reactions and extravasation, smart pumps and independent double-checks, drug/fluid compatibility, hazardous-drug safe handling, and home-infusion patient education.' },
      { id: 'hc-clinpharm', title: 'Clinical Pharmacist', level: 'Entry → Senior', blurb: 'The medication expert embedded in inpatient care — order verification and high-alert drugs, renal/weight-based dosing, pharmacokinetic monitoring (vancomycin AUC/MIC), antimicrobial stewardship and de-escalation, drug-interaction triage against alert fatigue, anticoagulation (warfarin/INR), medication reconciliation at transitions, code/emergency response, and challenging unsafe orders collaboratively.' }
    ]
  },
  {
    id: 'lifesci', field: 'health', name: 'Pharma & Life Sciences', short: 'Life Sciences', glyph: 'RX', color: '#4F46E5', tint: '#ECEBFD',
    tag: 'Clinical operations, data and statistics, medical affairs, regulatory, quality, validation, safety and commercial',
    positions: [
      { id: 'ls-ctc', title: 'Clinical Trial Coordinator / Assistant', level: 'Entry', blurb: 'Site coordination, ICH-GCP basics, consent, visit schedules, TMF, query resolution.' },
      { id: 'ls-cra', title: 'Clinical Research Associate / CTM', level: 'Mid → Senior', blurb: 'ICH-GCP, monitoring visits, consent, SDV, SAEs, deviations, TMF.' },
      { id: 'ls-cpm', title: 'Clinical Project Manager / Clinical Ops Lead', level: 'Senior → Director', blurb: 'Study timelines, budgets, CROs, enrollment, risk-based monitoring, inspection readiness.' },
      { id: 'ls-cdm', title: 'Clinical Data Manager', level: 'Mid → Senior', blurb: 'EDC build, CRFs, edit checks, data review, CDISC, database lock, reconciliation.' },
      { id: 'ls-sp', title: 'Statistical Programmer (SAS / R)', level: 'Mid → Senior', blurb: 'SDTM, ADaM, TLFs, define.xml, validation, double programming, submissions.' },
      { id: 'ls-bio', title: 'Biostatistician', level: 'Mid → Principal', blurb: 'Study design, sample size, SAP, estimands, missing data, interim analyses, regulators.' },
      { id: 'ls-msl', title: 'Medical Science Liaison', level: 'Mid → Senior', blurb: 'KOL engagement, scientific exchange, compliance, insights, congresses, territory plans.' },
      { id: 'ls-ra', title: 'Regulatory Affairs Specialist / Manager', level: 'Mid → Manager', blurb: 'IND/NDA/BLA, 510(k)/PMA, eCTD, labeling, change control, EU MDR.' },
      { id: 'ls-qa', title: 'GMP Quality Assurance', level: 'Mid → Manager', blurb: 'Deviations, CAPA, batch release, data integrity, validation, OOS, audits.' },
      { id: 'ls-qc', title: 'QC Lab Analyst', level: 'Entry → Senior', blurb: 'HPLC, method validation, OOS/OOT, stability, ALCOA+, lab investigations, LIMS.' },
      { id: 'ls-val', title: 'Validation Engineer (Equipment, Process, Cleaning)', level: 'Mid → Senior', blurb: 'IQ/OQ/PQ, process validation stages, cleaning validation, URS, change control.' },
      { id: 'ls-hoq', title: 'Head of Quality / VP Quality', level: 'Director → VP', blurb: 'Quality systems, inspections, FDA 483s and warning letters, culture, QP/release, metrics.' },
      { id: 'ls-pv', title: 'Pharmacovigilance / Drug Safety', level: 'Mid → Senior', blurb: 'ICSRs, seriousness, causality, timelines, MedDRA, signals, PBRER.' },
      { id: 'ls-sales', title: 'Pharma Sales Rep / Key Account Manager', level: 'Entry → Manager', blurb: 'Territory plans, HCP calls, on-label selling, compliance, access, launch, quota.' }
    ]
  },
  {
    id: 'engcore', field: 'eng', name: 'Engineering & Construction', short: 'Engineering', glyph: 'ENG', color: '#CA8A04', tint: '#FBF3DC',
    tag: 'Mechanical, electrical, civil/structural and construction PM',
    positions: [
      { id: 'en-mech', title: 'Mechanical Engineer', level: 'Mid → Senior', blurb: 'Stress, fatigue, GD&T, tolerances, FEA, thermal, fluids, DFM, testing.' },
      { id: 'en-elec', title: 'Electrical Engineer (Power / Controls)', level: 'Mid → Senior', blurb: 'Three-phase, NEC sizing, short circuit, arc flash, motors, PLCs, PID.' },
      { id: 'en-civil', title: 'Civil / Structural Engineer', level: 'Mid → Senior', blurb: 'ASCE 7 loads, steel and concrete design, seismic, foundations, stormwater.' },
      { id: 'en-cpm', title: 'Construction Project Manager', level: 'Senior', blurb: 'Delivery methods, CPM schedules, cost, change orders, RFIs, safety, closeout.' },
      { id: 'en-aero', title: 'Aerospace Engineer', level: 'Mid → Senior', blurb: 'Aerodynamics, lift, structures, factor of safety, propulsion, FEA/CFD, FAR 25.' },
      { id: 'en-biomed', title: 'Biomedical Engineer', level: 'Mid → Senior', blurb: 'Design controls (21 CFR 820.30), ISO 14971 risk, V&V, 510(k)/PMA, IEC 60601, ISO 10993.' },
      { id: 'en-petro', title: 'Petroleum Engineer', level: 'Mid → Senior', blurb: 'Reservoir drive, recovery stages, drilling and well control, production, decline curves, economics, HSE.' },
      { id: 'en-robotics', title: 'Robotics Engineer', level: 'Mid → Senior', blurb: 'Kinematics, PID control, perception and sensor fusion, SLAM, motion planning, integration, safety.' },
      { id: 'en-structural', title: 'Structural Engineer', level: 'Mid → Senior', blurb: 'Load paths, ASCE 7 loads, steel (AISC) and concrete (ACI) design, lateral systems, seismic ductility, foundations, connections, PE ethics.' },
      { id: 'en-geotech', title: 'Geotechnical Engineer', level: 'Mid → Senior', blurb: 'Soil mechanics, site investigation, bearing capacity, settlement, slope stability, retaining walls, liquefaction, foundations.' },
      { id: 'en-fire', title: 'Fire Protection Engineer', level: 'Mid → Senior', blurb: 'NFPA 13 sprinklers, egress and NFPA 101, fire alarm, smoke control, hydraulics, fire modeling, performance-based design.' },
      { id: 'en-mep', title: 'MEP / Building Systems Engineer', level: 'Mid → Senior', blurb: 'HVAC loads and systems, electrical distribution, plumbing design, energy codes (ASHRAE 90.1), ventilation, coordination, commissioning.' },
      { id: 'en-cad', title: 'Design Drafter / CAD Designer', level: 'Entry → Senior', blurb: 'AutoCAD, Civil 3D and Revit, CAD and drawing standards (NCS), model vs paper space and scale, construction drawing sets, detailing, blocks and xrefs, 2D vs BIM and clash detection, dimensioning, revisions and coordination.' },
      { id: 'en-mining', title: 'Mining Engineer', level: 'Mid → Senior', blurb: 'Safe, economic extraction — surface vs underground methods, mine planning and sequencing, ground control and rock mechanics, ventilation, drill-and-blast, haulage economics, reserves and cutoff grade, MSHA safety, and environment/reclamation.' }
    ]
  },
  {
    id: 'bankins', field: 'bank', name: 'Banking & Insurance', short: 'Banking', glyph: 'BNK', color: '#1E40AF', tint: '#E5EAFB',
    tag: 'Relationship managers, AML analysts, underwriters and claims',
    positions: [
      { id: 'bk-rm', title: 'Commercial Banker / Relationship Manager', level: 'Mid → Senior', blurb: 'Credit analysis, DSCR, CRE, structure, treasury, covenants, prospecting.' },
      { id: 'bk-aml', title: 'AML / KYC Compliance Analyst', level: 'Mid → Senior', blurb: 'BSA, CDD/EDD, red flags, alerts, SARs, OFAC, beneficial ownership.' },
      { id: 'bk-uw', title: 'Insurance Underwriter (Commercial P&C)', level: 'Mid → Senior', blurb: 'Loss ratios, COPE, pricing, loss runs, cyber, cat exposure, brokers.' },
      { id: 'bk-claims', title: 'Claims Adjuster / Claims Manager', level: 'Mid → Manager', blurb: 'Coverage, reserves, liability, negotiation, fraud, bad faith, subrogation.' }
    ]
  },
  {
    id: 'legal', field: 'biz', name: 'Legal & Compliance', short: 'Legal', glyph: 'LAW', color: '#7F1D1D', tint: '#F8E8E8',
    tag: 'Compliance managers and in-house counsel',
    positions: [
      { id: 'lg-comp', title: 'Corporate Compliance Manager', level: 'Manager', blurb: 'DOJ program elements, FCPA, third parties, hotline, investigations.' },
      { id: 'lg-counsel', title: 'Corporate Counsel (In-house)', level: 'Senior', blurb: 'Contracts, LoL and indemnity, employment, IP, privacy, litigation.' },
      { id: 'lg-paralegal', title: 'Paralegal / Legal Assistant', level: 'Entry → Senior', blurb: 'Drafting, filings, discovery, document management, deadlines, research.' },
      { id: 'lg-contracts', title: 'Contracts Manager / Commercial Counsel', level: 'Mid → Senior', blurb: 'Redlines, MSAs, SOWs, risk terms, playbooks, CLM, negotiation.' },
      { id: 'lg-privacy', title: 'Privacy / Data Protection Officer', level: 'Mid → Senior', blurb: 'GDPR, CCPA, DPIAs, breach response, DSARs, vendor data, records.' },
      { id: 'lg-litig', title: 'Litigation Attorney / Trial Lawyer', level: 'Entry → Senior', blurb: 'Case assessment, civil procedure, discovery, legal writing, advocacy, settlement, ethics.' },
      { id: 'lg-patent', title: 'Patent Attorney / Patent Agent', level: 'Entry → Senior', blurb: 'Patentability, claim drafting, office actions, prior art, freedom-to-operate, IPR, duty of candor.' },
      { id: 'lg-immig', title: 'Immigration Attorney', level: 'Entry → Senior', blurb: 'Visas and green cards, eligibility analysis, RFEs, removal defense, deadlines, candor, client counseling.' },
      { id: 'lg-legalops', title: 'Legal Operations Manager', level: 'Mid → Senior', blurb: 'CLM, outside counsel and spend management, e-billing, intake, legal tech, metrics, process and stewardship.' },
      { id: 'lg-ediscovery', title: 'eDiscovery / Litigation Support Manager', level: 'Mid → Senior', blurb: 'EDRM, legal holds, preservation, collection, processing, TAR, privilege, productions, proportionality, defensibility.' },
      { id: 'lg-trademark', title: 'Trademark Attorney / Specialist', level: 'Mid → Senior', blurb: 'Clearance and searches, distinctiveness, likelihood of confusion, prosecution and office actions, oppositions, enforcement, licensing, international portfolios.' },
      { id: 'lg-employment', title: 'Labor & Employment Attorney', level: 'Mid → Senior', blurb: 'At-will and wrongful termination, discrimination and harassment, FLSA wage-and-hour, FMLA/ADA leave, retaliation, NLRA, investigations, RIFs, restrictive covenants.' }
    ]
  },
  {
    id: 'consult', field: 'biz', name: 'Consulting & Operations', short: 'Consulting', glyph: 'MGT', color: '#334155', tint: '#EDF0F4',
    tag: 'Management consultants and operations / general managers',
    positions: [
      { id: 'cs-mc', title: 'Management Consultant', level: 'Mid → Manager', blurb: 'Case interviews, MECE, market sizing, profitability, synthesis.' },
      { id: 'cs-ops', title: 'Operations Manager / General Manager', level: 'Manager → Director', blurb: 'KPIs, P&L, labor planning, CI, people, crisis, capacity.' },
      { id: 'cs-strategy', title: 'Strategy / Business Analyst', level: 'Mid → Senior', blurb: 'Market sizing, business cases, financial models, synthesis, recommendations.' },
      { id: 'cs-pmo', title: 'Program Manager / PMO Lead', level: 'Senior → Director', blurb: 'Cross-functional delivery, dependencies, risks, governance, stakeholders, RAID.' },
      { id: 'cs-change', title: 'Change Management Consultant', level: 'Mid → Senior', blurb: 'ADKAR, stakeholder analysis, adoption, communications, training, resistance.' },
      { id: 'cs-cos', title: 'Chief of Staff', level: 'Senior', blurb: 'Priorities, operating cadence, influence without authority, advising leaders, execution, discretion.' },
      { id: 'biz-coo', title: 'Chief Operating Officer (COO)', level: 'Executive', blurb: 'Strategy into execution, CEO partnership, scaling, operating cadence, metrics, turnarounds, risk.' },
      { id: 'biz-esg', title: 'ESG / Sustainability Manager', level: 'Mid → Senior', blurb: 'Materiality, GRI/SASB/TCFD/CSRD, Scope 1/2/3 carbon, SBTi targets, assurance, ratings, greenwashing.' },
      { id: 'biz-tprisk', title: 'Third-Party / Vendor Risk Manager', level: 'Mid → Senior', blurb: 'Vendor due diligence, risk tiering, assessments and SOC 2, contracts and SLAs, continuous monitoring, concentration and fourth-party risk, incident response.' },
      { id: 'biz-bizops', title: 'Business Operations (BizOps) Manager', level: 'Mid → Senior', blurb: 'Cross-functional problem solving, data-driven diagnosis, SQL and modeling, prioritization and leverage, OKRs and planning, process improvement, influence without authority, executive recommendations.' }
    ]
  },
  {
    id: 'hr-ops', field: 'hr', name: 'Talent & People Operations', short: 'People Ops', glyph: 'POPS', color: '#9333EA', tint: '#F3E8FD',
    tag: 'Generalists, recruiters, HRIS, L&D, employee relations and payroll',
    positions: [
      { id: 'hr-gen', title: 'HR Generalist', level: 'Entry → Mid', blurb: 'Onboarding, policy, ER basics, HRIS, compliance, employee lifecycle.' },
      { id: 'hr-rec', title: 'Recruiter / Technical Recruiter', level: 'Mid → Senior', blurb: 'Sourcing, screening, pipelines, candidate experience, closing, metrics.' },
      { id: 'hr-hris', title: 'HRIS / People Systems Analyst', level: 'Mid → Senior', blurb: 'Workday/SuccessFactors, data integrity, reporting, security, integrations.' },
      { id: 'hr-ld', title: 'Learning & Development Manager', level: 'Manager', blurb: 'Needs analysis, ADDIE, training, leadership programs, LMS, evaluation.' },
      { id: 'hr-er', title: 'Employee Relations Manager', level: 'Mid → Senior', blurb: 'Investigations, performance, accommodations, terminations, policy, risk.' },
      { id: 'hr-payroll', title: 'Payroll Manager', level: 'Mid → Manager', blurb: 'Multi-state payroll, taxes, garnishments, audits, compliance, systems.' },
      { id: 'hr-peopleanalytics', title: 'People Analytics Manager', level: 'Mid → Senior', blurb: 'Workforce metrics, attrition modeling, engagement surveys, dashboards, data quality, ethics, workforce planning.' },
      { id: 'hr-od', title: 'Organizational Development Consultant', level: 'Mid → Senior', blurb: 'Diagnosis, change management, culture, team effectiveness, facilitation, resistance, OD models, measuring impact.' },
      { id: 'hr-talentmgmt', title: 'Talent Management / Succession Planning Manager', level: 'Mid → Senior', blurb: 'Talent reviews and calibration, 9-box, high-potential identification, succession planning and bench strength, development plans, key-role risk, retention of top talent, measuring talent-program impact.' },
      { id: 'hr-dei', title: 'Diversity, Equity & Inclusion (DEI) Manager', level: 'Mid → Senior', blurb: 'DEI strategy and roadmap, ERGs, inclusive hiring and pay-equity analysis, representation metrics and goals, training and accountability, inclusion surveys, legal guardrails, executive buy-in and ROI.' },
      { id: 'hr-leaves', title: 'Leave of Absence / Disability Specialist', level: 'Entry → Senior', blurb: 'FMLA eligibility and notices, ADA accommodations and the interactive process, STD/LTD coordination, workers comp concurrency, intermittent leave tracking, return-to-work, state/paid-leave laws, medical confidentiality.' }
    ]
  },
  {
    id: 'sm-spec', field: 'sales', name: 'Sales & Marketing Specialists', short: 'Specialists', glyph: 'SPC', color: '#DB2777', tint: '#FCE7F1',
    tag: 'SDRs, sales engineers, RevOps, product marketing, content and demand gen',
    positions: [
      { id: 'sm-sdr', title: 'Sales Development Rep (SDR / BDR)', level: 'Entry → Mid', blurb: 'Prospecting, cold outreach, qualification, cadences, booking meetings, SLAs.' },
      { id: 'sm-mediaplanner', title: 'Media Planner / Buyer', level: 'Mid → Senior', blurb: 'Turning objectives and budget into a cross-channel media plan and buying it (distinct from auction-only PPC) — reach vs frequency and effective frequency, channel mix and budget allocation, GRPs/CPM/CPP and converting across channels, scheduling (continuity/flighting/pulsing), linear TV vs connected TV/streaming, programmatic vs direct/IO buys (open RTB/PMP/programmatic guaranteed), negotiating rates and added value, pacing and in-flight optimization, make-goods and under-delivery, measurement (brand lift, MMM, incrementality, the limits of last-click), and the data-targeting-vs-reach trade-off.' },
      { id: 'sm-se', title: 'Sales Engineer / Solutions Consultant', level: 'Mid → Senior', blurb: 'Demos, discovery, POCs, technical objections, RFPs, value engineering.' },
      { id: 'sm-revops', title: 'Sales Operations / RevOps', level: 'Mid → Senior', blurb: 'Forecasting, CRM, territories, comp plans, funnel metrics, tooling.' },
      { id: 'sm-pmm', title: 'Product Marketing Manager', level: 'Mid → Senior', blurb: 'Positioning, messaging, launches, personas, enablement, competitive intel.' },
      { id: 'sm-content', title: 'Content & SEO Marketing Manager', level: 'Mid → Senior', blurb: 'Content strategy, SEO, editorial, distribution, analytics, brand voice.' },
      { id: 'sm-demandgen', title: 'Demand Generation Manager', level: 'Mid → Senior', blurb: 'Campaigns, lead funnel, MQL/SQL, nurture, attribution, marketing ops.' },
      { id: 'sm-brand', title: 'Brand Manager', level: 'Mid → Senior', blurb: 'Positioning, brand equity and health, strategy and planning, campaigns, pricing, agencies, consistency.' },
      { id: 'sm-mktops', title: 'Marketing Operations Manager', level: 'Mid → Senior', blurb: 'Martech stack, lead lifecycle and scoring, attribution, routing, reporting, sales alignment.' },
      { id: 'sm-pricing', title: 'Pricing Analyst / Manager', level: 'Mid → Senior', blurb: 'Pricing strategy, elasticity, margin and the price waterfall, packaging, discounting, willingness-to-pay.' },
      { id: 'sm-growth', title: 'Growth Marketing Manager', level: 'Mid → Senior', blurb: 'Experimentation, AARRR funnel, CAC/LTV, activation, retention, channels, cohorts, north star metric.' },
      { id: 'sm-ecommerce', title: 'E-commerce Manager', level: 'Mid → Senior', blurb: 'Conversion rate, merchandising, platform, promotions, AOV, cart abandonment, analytics, fulfillment.' },
      { id: 'sm-abm', title: 'Account-Based Marketing (ABM) Manager', level: 'Mid → Senior', blurb: 'Target account lists, ICP, intent data, tiering, sales alignment, multi-channel orchestration, account-level measurement.' },
      { id: 'sm-partner', title: 'Channel / Partnerships Manager', level: 'Mid → Senior', blurb: 'Partner recruitment, enablement, co-selling, deal registration, channel conflict, partner economics, mindshare.' },
      { id: 'sm-lifecycle', title: 'Lifecycle / Retention Marketing Manager', level: 'Mid → Senior', blurb: 'CRM, email/SMS, segmentation, lifecycle journeys, automation, churn and retention, LTV, deliverability.' },
      { id: 'sm-fieldmktg', title: 'Field & Events Marketing Manager', level: 'Mid → Senior', blurb: 'Trade shows, conferences, webinars, regional pipeline, sales alignment, lead follow-up, budget, event ROI and attribution.' },
      { id: 'sm-community', title: 'Community Manager', level: 'Entry → Senior', blurb: 'Community building and engagement, moderation and guidelines, platforms, advocacy and ambassadors, events, sentiment, metrics, product feedback loop.' },
      { id: 'sm-cx', title: 'Customer Experience (CX) Manager', level: 'Mid → Senior', blurb: 'Journey mapping, voice-of-the-customer, NPS/CSAT/CES, closing the loop, cross-functional influence, omnichannel, onboarding, CX ROI and customer-centric culture.' },
      { id: 'sm-csops', title: 'Customer Success Operations Manager', level: 'Mid → Senior', blurb: 'Health scores, playbooks, CS platform administration, renewal and churn analytics, NRR/GRR, segmentation and coverage, data integration, CSM enablement.' },
      { id: 'sm-cro', title: 'Conversion Rate Optimization (CRO) Specialist', level: 'Mid → Senior', blurb: 'A/B and multivariate testing, statistical significance and sample size, funnel and drop-off analysis, qualitative research (heatmaps, recordings, surveys), hypothesis prioritization (ICE/PIE), landing-page and checkout optimization, guardrail metrics.' },
      { id: 'sm-affiliate', title: 'Affiliate / Partner Marketing Manager', level: 'Mid → Senior', blurb: 'Performance partner channel, commission models (CPA/CPS/CPL), networks vs in-house, cookie and postback tracking, incrementality, partner recruitment and management, fraud and brand-bidding, FTC disclosure, program economics.' },
      { id: 'sm-tam', title: 'Technical Account Manager (TAM)', level: 'Mid → Senior', blurb: 'Post-sales technical ownership, onboarding and success plans, escalation management, adoption, health scores, renewals and expansion, multi-threading, internal bridge to engineering.' },
      { id: 'sm-ppc', title: 'Paid Media / PPC Manager', level: 'Mid → Senior', blurb: 'Google/Meta ads, CPC/CPA/ROAS, Quality Score and the auction, match types and negatives, smart bidding, creative testing, attribution and incrementality, budget allocation, landing-page optimization.' },
      { id: 'sm-influencer', title: 'Influencer Marketing Manager', level: 'Mid → Senior', blurb: 'Creator sourcing and vetting, briefs and contracts, FTC disclosure, whitelisting and usage rights, campaign ROI and EMV, micro vs macro creators, fraud and fake followers, measurement and attribution.' },
      { id: 'sm-mktanalyst', title: 'Marketing Analyst', level: 'Entry → Senior', blurb: 'Campaign and channel analytics, multi-touch attribution, marketing-mix modeling, dashboards and reporting, funnel and cohort analysis, A/B test readout, ROI and CAC/LTV, SQL and data storytelling.' },
      { id: 'sm-seo', title: 'SEO Specialist / Technical SEO Manager', level: 'Mid → Senior', blurb: 'Crawling, rendering, indexing and the search pipeline, robots.txt vs noindex, canonicalization, Core Web Vitals, structured data, site architecture and internal linking, keyword intent, migrations and 301s, JavaScript SEO, white-hat link building and measurement.' },
      { id: 'sm-enable', title: 'Sales Enablement Manager', level: 'Mid → Senior', blurb: 'Onboarding and ramp time, training and certification, playbooks, sales content management and usage, tool selection and adoption, launch enablement, manager coaching partnership, metrics (quota attainment, win rate, cycle).' }
    ]
  },
  {
    id: 'en-spec', field: 'eng', name: 'Engineering & Field Roles', short: 'Eng & Field', glyph: 'EFR', color: '#CA8A04', tint: '#FBF3DC',
    tag: 'Chemical, industrial, environmental engineers and construction field roles',
    positions: [
      { id: 'en-chem', title: 'Chemical / Process Engineer', level: 'Mid → Senior', blurb: 'Mass/energy balance, P&IDs, unit ops, scale-up, PHA/HAZOP, optimization.' },
      { id: 'en-powersystems', title: 'Power Systems Engineer', level: 'Mid → Senior', blurb: 'Power system studies — load flow, short-circuit, protective device coordination and relaying, arc-flash per IEEE 1584, grid interconnection, transformer and switchgear specification, ETAP/SKM modeling, and IEEE/NERC compliance.' },
      { id: 'en-hydrology', title: 'Water Resources / Hydrology & Hydraulics Engineer', level: 'Entry → Senior', blurb: 'Surface water and drainage — runoff estimation and design storms, stormwater detention/retention, culvert and channel hydraulics, H&H modeling (HEC-HMS/HEC-RAS), FEMA floodplain mapping and LOMR/CLOMR, green infrastructure, and NPDES/MS4 compliance.' },
      { id: 'en-ind', title: 'Industrial Engineer', level: 'Mid → Senior', blurb: 'Lean, time studies, line balancing, layout, throughput, ergonomics, OEE.' },
      { id: 'en-env', title: 'Environmental Engineer', level: 'Mid → Senior', blurb: 'Permits, air/water/waste, EPA/Clean Air Act, remediation, sampling, reporting.' },
      { id: 'en-est', title: 'Construction Estimator', level: 'Mid → Senior', blurb: 'Takeoffs, bids, unit costs, quantities, subcontractors, contingency, margins.' },
      { id: 'en-super', title: 'Site Superintendent / Field Supervisor', level: 'Mid → Senior', blurb: 'Scheduling, crews, subs, safety, quality, inspections, daily logs, closeout.' },
      { id: 'en-safety', title: 'Construction Safety / HSE Manager', level: 'Mid → Senior', blurb: 'OSHA, JHAs, incident investigation, training, audits, fall protection, culture.' },
      { id: 'en-transport', title: 'Transportation / Traffic Engineer', level: 'Mid → Senior', blurb: 'Roadway geometry, MUTCD, signal warrants and timing, traffic studies, level of service, safety analysis, multimodal.' },
      { id: 'en-packaging', title: 'Packaging Engineer', level: 'Entry → Senior', blurb: 'Materials and protective design, transit testing (ISTA/ASTM), distribution packaging, sustainability, cost, line fit and machinability, specs and supplier qualification.' },
      { id: 'en-water', title: 'Water / Wastewater Engineer', level: 'Entry → Senior', blurb: 'Drinking water and wastewater treatment processes, hydraulics and pumping, Clean Water Act / NPDES, design flows, nutrient removal, distribution and collection systems.' },
      { id: 'en-bim', title: 'BIM Manager / Coordinator', level: 'Mid → Senior', blurb: 'Revit and model authoring, clash detection (Navisworks), LOD and model standards, BIM execution plans, trade coordination, 4D/5D, common data environment, clash resolution workflow and handover.' },
      { id: 'en-surveyor', title: 'Land Surveyor / Survey Manager', level: 'Entry → Senior', blurb: 'Boundary and topographic surveys, GPS/GNSS and RTK, total stations, legal descriptions and plats, ALTA surveys, datums and coordinate systems, control networks, licensure (PLS) and liability.' },
      { id: 'en-commissioning', title: 'Commissioning Engineer (Cx)', level: 'Mid → Senior', blurb: 'Building systems commissioning, OPR and Basis of Design, functional performance testing, BAS and control sequences, prefunctional checklists, LEED fundamental/enhanced Cx, retro- and re-commissioning, systems manual and turnover.' },
      { id: 'en-controls-proj', title: 'Project Controls Engineer / Cost Engineer', level: 'Mid → Senior', blurb: 'Cost control and forecasting, CPM scheduling, earned value (CPI/SPI/EAC), baselines and change management, risk and contingency, cash flow, WBS, trending and reporting, claims support.' },
      { id: 'en-hvac', title: 'HVAC / Mechanical Design Engineer', level: 'Mid → Senior', blurb: 'Cooling and heating load calculations, psychrometrics, ventilation (ASHRAE 62.1), system selection (VAV/VRF/DOAS), duct and hydronic sizing, energy codes (ASHRAE 90.1/IECC), refrigerants, controls and sequences, and trade coordination.' },
      { id: 'en-qaqc', title: 'Construction QA/QC Manager', level: 'Mid → Senior', blurb: 'QA vs QC, inspection and test plans (ITPs) with hold/witness points, submittal and shop-drawing control, materials testing (concrete slump/cylinders, Proctor compaction, welds/AWS D1.1), nonconformance reports and disposition, documentation and photos, code special inspections (IBC Ch.17), punch list and turnover/closeout, and RFIs for document conflicts.' },
      { id: 'en-corrosion', title: 'Corrosion Engineer', level: 'Mid → Senior', blurb: 'Asset integrity and corrosion control — electrochemistry and forms of corrosion, galvanic series, cathodic protection (sacrificial and impressed current), protective coatings and surface prep, material selection, inspection and monitoring (RBI/UT/coupons), CUI, NACE/AMPP and API standards, inhibitors, and failure analysis.' },
      { id: 'en-acoustical', title: 'Acoustical Engineer', level: 'Mid → Senior', blurb: 'Sound and vibration — decibels and frequency, A-weighting and spectra, room acoustics (RT60/Sabine, absorption/NRC), sound isolation (STC/IIC, mass law, decoupling), HVAC and mechanical noise (NC/RC), environmental/community noise, vibration isolation, measurement (Type 1 meters, Leq/L90), codes (IBC, ANSI S12.60, OSHA/NIOSH) and open-plan Absorb-Block-Cover.' },
      { id: 'en-lighting', title: 'Lighting Designer / Illumination Engineer', level: 'Mid → Senior', blurb: 'Architectural and illumination design — lumens/lux/footcandles/candela, illuminance targets (IES), color temperature and CRI/TM-30, photometric calculations and IES files, glare (UGR) and uniformity, daylighting and controls (occupancy/daylight/DALI), energy codes (ASHRAE 90.1, Title 24, LPD), layers of light, LED technology/flicker/L70, emergency egress lighting, roadway and light-trespass/dark-sky, retail/healthcare, commissioning, mockups, specs/submittals, and verification.' },
      { id: 'en-facade', title: 'Facade / Building Envelope Engineer', level: 'Mid → Senior', blurb: 'Engineering the building enclosure — the water/air/thermal/vapor control layers, rainscreen principle and pressure equalization, curtain wall vs window wall vs storefront (stick vs unitized), glazing (IGU, low-E, SHGC, glass types, structural silicone), thermal bridging and condensation/dew point, wind loads (ASCE 7 C&C) and anchors, movement and deflection, AAMA/ASTM testing and performance mockups, cladding materials and detailing (stone, metal rainscreen, flashing, weeps), fire safety (NFPA 285, perimeter barriers), energy codes, restoration/inspection, and leak diagnosis.' },
      { id: 'en-tunnel', title: 'Tunnel / Underground Engineer', level: 'Mid → Senior', blurb: 'Underground works — ground investigation and rock mass classification (RMR/Q/GSI), TBM selection (EPB/slurry/gripper/shield) vs drill-and-blast, NATM/sequential excavation, segmental and sprayed-concrete linings, groundwater control (dewatering/grouting/freezing), settlement prediction (volume loss, Peck trough) and building protection, face stability, instrumentation and trigger levels, ventilation and fire life safety, portals and shafts, and geotechnical baseline risk sharing.' },
      { id: 'en-pavement', title: 'Pavement / Materials Engineer', level: 'Entry → Senior', blurb: 'Pavement design and materials — flexible vs rigid structure, subgrade characterization (CBR/resilient modulus/k), structural design (AASHTO 93 structural number and Mechanistic-Empirical/Pavement ME), traffic and ESALs (fourth-power law), asphalt mix design (Superpave, PG binder grading, volumetrics), concrete pavement (joints, dowels, flexural strength), distress diagnosis (rutting, fatigue/thermal cracking, faulting, pumping, IRI), compaction and QC/QA, FWD deflection testing, rehabilitation and recycling (mill-and-overlay, CIR, FDR, RAP), pavement management (PCI), and life-cycle cost.' },
      { id: 'en-forensic', title: 'Forensic Engineer', level: 'Mid → Senior', blurb: 'Investigating why structures, components and systems fail — the scientific method applied to failures, evidence preservation and spoliation, failure mode vs root cause, reading fracture surfaces (fatigue/overload/corrosion), structural-collapse and construction-defect/water-intrusion investigation, fire origin-and-cause (NFPA 921), standard of care vs hindsight, expert testimony (Daubert/Frye), defensible reports, and objectivity as the retained-but-not-advocate expert.' }
    ]
  },
  {
    id: 'bk-spec', field: 'bank', name: 'Banking, Risk & Insurance', short: 'Risk & Ins', glyph: 'RSK', color: '#1E40AF', tint: '#E5EAFB',
    tag: 'Credit, retail banking, mortgage, actuarial, risk and insurance sales',
    positions: [
      { id: 'bk-credit', title: 'Credit Analyst / Credit Risk Analyst', level: 'Entry → Senior', blurb: 'Financial spreading, ratios, DSCR, PD/LGD, credit memos, covenants, ratings.' },
      { id: 'bk-pb', title: 'Personal Banker / Branch Manager', level: 'Entry → Manager', blurb: 'Deposits, cross-sell, service, KYC, cash, branch goals, team, compliance.' },
      { id: 'bk-mortgage', title: 'Mortgage Loan Officer / Underwriter', level: 'Mid → Senior', blurb: 'DTI, LTV, income docs, AUS, conforming/FHA, TRID, conditions, pipeline.' },
      { id: 'bk-actuary', title: 'Actuary (Life / P&C / Health)', level: 'Entry → Senior', blurb: 'Reserving, pricing, exams, models, assumptions, loss triangles, capital.' },
      { id: 'bk-risk', title: 'Risk Manager (Enterprise / Financial)', level: 'Mid → Senior', blurb: 'Risk appetite, KRIs, market/credit/op risk, stress tests, controls, Basel.' },
      { id: 'bk-agent', title: 'Insurance Agent / Broker', level: 'Entry → Senior', blurb: 'Needs analysis, quoting, coverage, renewals, cross-sell, carriers, retention.' },
      { id: 'bk-advisor', title: 'Financial Advisor / Wealth Manager', level: 'Entry → Senior', blurb: 'Planning, fiduciary vs Reg BI, allocation, retirement, tax efficiency, fees.' },
      { id: 'bk-ib', title: 'Investment Banking Analyst / Associate', level: 'Entry → Mid', blurb: 'Valuation (comps, DCF, LBO), M&A process, accretion/dilution, modeling, deal execution.' },
      { id: 'bk-cre', title: 'Commercial Real Estate Lender / CRE Credit Analyst', level: 'Mid → Senior', blurb: 'CRE underwriting, NOI and cap rates, DSCR, LTV/LTC, debt yield, sponsor analysis, loan structure, refinance and construction risk.' },
      { id: 'bk-subrogation', title: 'Subrogation Analyst / Specialist', level: 'Entry → Senior', blurb: 'Recovering paid losses from the at-fault party — identifying recovery potential, proving liability and comparative fault, the subrogation lifecycle and demand, made-whole and waiver-of-subrogation limits, the statute of limitations, damages and deductible recovery, negotiation, intercompany arbitration, collectability judgment, and lien recovery in injury claims.' },
      { id: 'bk-surety', title: 'Surety Bond Underwriter', level: 'Mid → Senior', blurb: 'Guaranteeing contractors to owners — the three-party surety relationship and how it differs from insurance (a credit product underwritten to zero losses with indemnity recovery), contract bonds (bid/performance/payment) and the Miller Act, commercial surety, the three Cs (capital, capacity, character), contractor financial and work-in-progress analysis, single-job and aggregate work-on-hand limits and overextension, the general indemnity agreement and collateral, performance-bond claims handling, spotting contractor trouble early, and the producer/contractor relationship.' },
      { id: 'bk-tradefinance', title: 'Trade Finance Officer', level: 'Mid → Senior', blurb: 'Financing and de-risking trade — how trade finance bridges the trust/timing gap, documentary letters of credit and UCP 600, document examination and discrepancies, LCs vs documentary collections (D/P vs D/A), confirmation and issuing-bank/country risk, standby LCs and demand guarantees (ISP98/URDG 758), Incoterms and their effect on documents, supply-chain/reverse-factoring finance, sanctions and trade-based money-laundering controls, and the credit/country/fraud risks the bank manages.' },
      { id: 'bk-reinsurance', title: 'Reinsurance Analyst / Underwriter', level: 'Entry → Senior', blurb: 'Insurance for insurers — treaty vs facultative, proportional (quota share, surplus) vs non-proportional (excess-of-loss), ceding commissions and sliding scales, burning-cost and exposure pricing, catastrophe models and their limits, reinstatements, retention decisions, bordereaux, reinsurer credit and collateral, the hard/soft market cycle, and guarding against adverse selection.' }
    ]
  },
  {
    id: 'edu-core', field: 'edu', name: 'Education & Training', short: 'Education', glyph: 'EDU', color: '#0D9488', tint: '#DCF5F1',
    tag: 'K-12 and higher-ed teaching, school leadership, counseling and instructional design',
    positions: [
      { id: 'ed-teacher', title: 'K-12 Teacher', level: 'Entry → Senior', blurb: 'Lesson planning, classroom management, assessment, differentiation, families.' },
      { id: 'ed-prof', title: 'Professor / Instructor', level: 'Mid → Senior', blurb: 'Curriculum, teaching, research, advising, assessment, academic service.' },
      { id: 'ed-principal', title: 'School Principal / Administrator', level: 'Manager → Senior', blurb: 'Instructional leadership, staff, budgets, culture, data, families, compliance.' },
      { id: 'ed-counselor', title: 'School Counselor', level: 'Entry → Senior', blurb: 'Guidance, social-emotional support, college/career, caseload, confidentiality.' },
      { id: 'ed-instrdesign', title: 'Instructional Designer', level: 'Entry → Senior', blurb: 'ADDIE, e-learning, LMS, learning objectives, assessment, SME partnership.' },
      { id: 'ed-sped', title: 'Special Education Teacher', level: 'Entry → Senior', blurb: 'IEPs, accommodations, inclusion, IDEA compliance, data, co-teaching.' },
      { id: 'ed-psych', title: 'School Psychologist', level: 'Entry → Senior', blurb: 'Assessment, MTSS/RTI, IEP eligibility, FBA/BIP, counseling, crisis, ethics.' },
      { id: 'ed-advisor', title: 'Academic Advisor / Student Success Advisor', level: 'Entry → Senior', blurb: 'Developmental advising, degree planning and audits, registration and policies, retention and persistence, probation recovery, early alerts, caseload management, FERPA, referrals.' },
      { id: 'ed-dean', title: 'Academic Dean / Department Chair', level: 'Senior → Executive', blurb: 'Academic leadership and shared governance, program and curriculum oversight, accreditation and outcomes assessment, budget stewardship, faculty hiring, tenure and promotion, enrollment and student success, strategy, conflict resolution.' },
      { id: 'ed-earlychild', title: 'Early Childhood Educator / Preschool Teacher', level: 'Entry → Senior', blurb: 'Developmentally appropriate practice, play-based learning, early literacy and numeracy, observation-based assessment, social-emotional development, behavior guidance, family engagement, inclusion and IEP/IFSP, health, safety, ratios and licensing.' }
    ]
  },
  {
    id: 'trades-core', field: 'trades', name: 'Skilled Trades', short: 'Trades', glyph: 'TRD', color: '#C2410C', tint: '#FBECE3',
    tag: 'Electricians, plumbers, HVAC, welders, mechanics and industrial maintenance',
    positions: [
      { id: 'tr-electrician', title: 'Electrician', level: 'Apprentice → Master', blurb: 'NEC code, wiring, panels, troubleshooting, safety, lockout/tagout, inspections.' },
      { id: 'tr-plumber', title: 'Plumber / Pipefitter', level: 'Apprentice → Master', blurb: 'Supply/DWV, code, fixtures, soldering, backflow, leaks, troubleshooting.' },
      { id: 'tr-hvac', title: 'HVAC Technician', level: 'Entry → Senior', blurb: 'Refrigeration cycle, superheat/subcool, EPA 608, electrical, diagnostics, airflow.' },
      { id: 'tr-welder', title: 'Welder / Fabricator', level: 'Entry → Senior', blurb: 'MIG/TIG/stick, joints, positions, blueprints, inspection, metallurgy, safety.' },
      { id: 'tr-auto', title: 'Automotive Technician', level: 'Entry → Master', blurb: 'Diagnostics, OBD-II, brakes, engine, electrical, ASE, customer trust.' },
      { id: 'tr-diesel', title: 'Diesel / Heavy Equipment Technician', level: 'Entry → Senior', blurb: 'Diesel engines, hydraulics, DOT, air brakes, electrical, fleet uptime.' },
      { id: 'tr-machinist', title: 'CNC Machinist / Machinist', level: 'Entry → Senior', blurb: 'G-code, GD&T, tolerances, tooling, setup, measurement, quality.' },
      { id: 'tr-maintenance', title: 'Industrial Maintenance Tech / Millwright', level: 'Entry → Senior', blurb: 'PLCs, hydraulics, pneumatics, bearings, alignment, PM, downtime, safety.' },
      { id: 'tr-carpenter', title: 'Carpenter', level: 'Apprentice → Senior', blurb: 'Framing, finish, blueprints, layout, tools, code, measuring, safety.' },
      { id: 'tr-lineworker', title: 'Electrical Lineworker', level: 'Apprentice → Journeyman', blurb: 'High voltage, poles, transformers, PPE, grounding, storm response, safety.' },
      { id: 'tr-elevator', title: 'Elevator Installer / Mechanic', level: 'Apprentice → Journeyman', blurb: 'Traction vs hydraulic, governor & safeties, ASME A17.1, troubleshooting, LOTO.' },
      { id: 'tr-wind', title: 'Wind Turbine Technician', level: 'Entry → Journeyman', blurb: 'Climbing & fall arrest, LOTO, bolt tensioning, hydraulics, SCADA faults, troubleshooting.' },
      { id: 'tr-solar', title: 'Solar PV Installer', level: 'Entry → Senior', blurb: 'Racking & flashing, string vs microinverters, NEC 690, rapid shutdown, grounding, fall protection.' },
      { id: 'tr-ironworker', title: 'Ironworker', level: 'Apprentice → Journeyman', blurb: 'Structural steel erection, rigging, connecting, bolt-up, field welding, heights, blueprints.' },
      { id: 'tr-instrument', title: 'Instrumentation & Controls Technician', level: 'Entry → Senior', blurb: 'Calibration, 4-20mA/HART, PID loops, PLC/DCS, P&IDs, hazardous areas, SIS, troubleshooting.' },
      { id: 'tr-boilermaker', title: 'Boilermaker', level: 'Apprentice → Journeyman', blurb: 'Pressure vessels, ASME code welding, plate fabrication, boiler tube repair, rigging, confined space, outages.' },
      { id: 'tr-crane', title: 'Crane Operator', level: 'Entry → Journeyman', blurb: 'Load charts, setup and outriggers, rigging, hand signals, power-line clearance, inspection, NCCCO certification.' },
      { id: 'tr-heavyequip', title: 'Heavy Equipment Operator', level: 'Entry → Journeyman', blurb: 'Excavators, loaders, dozers and graders, grade and GPS machine control, trenching and cave-in safety, utility strikes, inspections, stability, loading.' },
      { id: 'tr-sheetmetal', title: 'Sheet Metal Worker', level: 'Entry → Journeyman', blurb: 'Fabrication and layout, pattern development, HVAC ductwork, SMACNA, seams and connections, materials and gauge, installation and sealing, blueprints.' },
      { id: 'tr-sprinklerfitter', title: 'Fire Sprinkler Fitter', level: 'Entry → Journeyman', blurb: 'Water-based fire protection, NFPA 13/13R/13D, wet/dry/preaction/deluge systems, hydraulics, pipe joining and hanging, seismic bracing, risers and valves, hydrostatic testing, impairments and safety.' },
      { id: 'tr-mason', title: 'Mason / Bricklayer', level: 'Entry → Journeyman', blurb: 'Brick, block and stone, mortar types, leads and coursing, bond patterns, reinforcement and ties, moisture management and flashing, joint tooling, repointing and restoration, scaffolding and silica safety.' },
      { id: 'tr-roofer', title: 'Roofer', level: 'Entry → Journeyman', blurb: 'Steep- and low-slope systems, shingles and single-ply membranes, flashing and details, underlayment and ice-and-water shield, seam welding, drainage and ventilation, leak diagnosis, fall protection.' },
      { id: 'tr-genset', title: 'Standby / Backup Generator Technician', level: 'Entry → Senior', blurb: 'Gensets and engines (diesel and natural gas), alternators, governors and AVR, automatic transfer switches, preventive maintenance, load-bank testing and wet stacking, controller diagnostics, fuel systems, emergency power compliance (NFPA 110/NEC), safety and backfeed, installation and commissioning.' },
      { id: 'tr-cabinetmaker', title: 'Cabinetmaker / Architectural Millwork', level: 'Apprentice → Senior', blurb: 'Shop drawings and field verification, sheet goods and solid wood, face-frame vs frameless (32mm) casework, joinery and wood movement, veneer layup and matching, finishing systems, CNC, cabinet hardware, measuring/layout and scribing, installation.' },
      { id: 'tr-firealarm', title: 'Fire Alarm Technician', level: 'Apprentice → Journeyman', blurb: 'NFPA 72, initiating devices (smoke/heat/pull), notification appliances and ADA strobes, control panels and states, addressable vs conventional, panel programming and cause-and-effect, inspection and testing (ITM), supervised circuits and Class A/B wiring, system integration (elevator recall, HVAC, door release), NICET certification.' },
      { id: 'tr-smallengine', title: 'Small Engine / Outdoor Power Equipment Mechanic', level: 'Entry → Senior', blurb: '2-stroke and 4-stroke engines, fuel systems and carburetor service, ethanol-fuel problems, ignition and spark testing, compression and valve adjustment, no-start diagnosis, tune-ups and maintenance, mower blades and sharpening/balancing, rider electrical and safety interlocks, fuel storage, safety and customer service.' },
      { id: 'tr-glazier', title: 'Glazier', level: 'Apprentice → Journeyman', blurb: 'Glass and glazing systems, annealed/tempered/laminated glass, storefronts and curtain walls, insulated units, sealants and setting blocks, water management and weeps, Low-E coatings, measuring and cutting, shop drawings, and safe handling and fall protection.' },
      { id: 'tr-tilesetter', title: 'Tile & Marble Setter', level: 'Apprentice → Journeyman', blurb: 'Substrate prep and flatness/deflection, thinset and mortar selection (modified vs unmodified, medium-bed), wet-area waterproofing (ANSI A118.10) and shower detailing, layout and balanced cuts, mortar coverage and back-buttering, large-format tile and lippage control, movement joints (TCNA EJ171), grout types, natural stone, silica safety, and failure diagnosis.' },
      { id: 'tr-lowvolt', title: 'Low Voltage / Telecom Technician', level: 'Apprentice → Journeyman', blurb: 'Structured cabling (TIA-568 subsystems and the 100m channel), copper categories and termination (T568A/B, minimizing untwist), fiber types (single-mode vs multimode) and fusion/mechanical splicing, testing and certification (wire map, NEXT, insertion loss; OTDR/OLTS), pathways and rack dressing, TIA/BICSI/NEC standards, plenum vs riser fire ratings, and safety.' },
      { id: 'tr-painter', title: 'Industrial / Commercial Painter & Coatings Applicator', level: 'Apprentice → Journeyman', blurb: 'Protective coatings on steel and concrete — surface prep and abrasive blasting (SSPC), coating systems, film thickness (WFT/DFT), spray application, containment, dew-point conditions, CUI, and safety.' },
      { id: 'tr-insulator', title: 'Mechanical Insulation Worker', level: 'Apprentice → Journeyman', blurb: 'Pipe, duct, and equipment insulation — material selection by service temperature, fitting fabrication, vapor barriers and condensation control, jacketing to shed water, CUI prevention, energy savings, and asbestos awareness.' },
      { id: 'tr-pipelayer', title: 'Underground Utility / Pipelayer', level: 'Apprentice → Journeyman', blurb: 'Water main, sewer, and storm pipe — trench safety and cave-in protection, line and grade, bedding, joints and thrust, utility locates, dewatering, compaction, testing, and reading plan-and-profile.' },
      { id: 'tr-concrete', title: 'Concrete Finisher / Cement Mason', level: 'Apprentice → Journeyman', blurb: 'Placing and finishing concrete flatwork — slump and air entrainment, placement and consolidation, screeding and bull-floating, timing the finish around bleed water, troweling and broom finish, control and construction joints, curing, flatness tolerances, cold-weather and hot-weather practice, and silica safety.' },
      { id: 'tr-rigger', title: 'Rigger / Signal Person', level: 'Apprentice → Journeyman', blurb: 'Rigging and directing crane lifts — load weight and center of gravity, sling types (wire rope/chain/synthetic) and hitches, the sling-angle effect and load-angle factor, rigging hardware (shackles/hooks/eyebolts/hoist rings), inspection and removal criteria, standard hand signals and radio communication, crane coordination, power-line and suspended-load hazards, and OSHA 1926 Subpart CC / ASME B30.' },
      { id: 'tr-drywall', title: 'Drywall Finisher / Taper', level: 'Apprentice → Journeyman', blurb: 'Taping and finishing gypsum board — hanging basics, fastening, paper vs mesh tape, setting-type vs drying-type compound, the GA levels of finish (0–5), the three-coat process, inside/outside corners and corner bead, sanding and silica dust control, textures (knockdown/orange peel/popcorn), and diagnosing cracking, bubbling, pops and joint photographing.' },
      { id: 'tr-floorlayer', title: 'Floor Covering Installer', level: 'Apprentice → Journeyman', blurb: 'Installing resilient, carpet and wood flooring — subfloor prep (flat/clean/dry/sound), concrete moisture testing (ASTM F2170/F1869) and mitigation, acclimation, LVT/LVP floating vs glue-down, stretch-in carpet and power-stretching, hardwood nail/glue/float methods and expansion gaps, adhesive and trowel selection, layout, transitions, silica/asbestos safety, and failure diagnosis.' },
      { id: 'tr-locksmith', title: 'Locksmith / Access Hardware Technician', level: 'Apprentice → Journeyman', blurb: 'Locks and door hardware — pin tumbler mechanics and the shear line, rekeying and master keying, key origination and impressioning, non-destructive entry and picking, security pins and high-security cylinders, ANSI/BHMA grades and lock types, electronic access control, fail-safe vs fail-secure, electric strikes vs maglocks and request-to-exit, panic/exit hardware and fire-door egress, ADA operability, safes, automotive keys, authorization ethics, and codes.' },
      { id: 'tr-autobody', title: 'Auto Body / Collision Repair Technician', level: 'Apprentice → Journeyman', blurb: 'Restoring crashed vehicles to safe, pre-accident condition — unibody vs body-on-frame, blueprinting and hidden-damage assessment, frame/unibody measuring and straightening, welding (MIG, STRSW, aluminum) and panel bonding/sectioning per OEM, metalwork and proper body filler, high-strength/boron steel and aluminum handling, corrosion protection, refinishing (prep, primer, color match, blending, tri-coat, defects), ADAS calibration, airbag/HV/EV safety, estimating and supplements, pre/post scans, I-CAR/OEM procedures, and quality control.' },
      { id: 'tr-wwoperator', title: 'Water / Wastewater Treatment Plant Operator', level: 'Entry → Senior', blurb: 'Running treatment plants — the drinking-water train (coagulation/flocculation/sedimentation/filtration/disinfection) and wastewater train (preliminary/primary/activated-sludge secondary/disinfection/solids), activated-sludge process control (F/M, MLSS, SRT, wasting, RAS), jar tests, disinfection and CT, lab and sampling (turbidity, chlorine residual, DO, BOD/TSS, coliform), nutrient removal (nitrification/denitrification), settleability/SVI and bulking, pumps and cavitation, SCADA, chemical feed and safety, confined space and H2S, compliance (SDWA/MCLs, NPDES/DMR), certification grades, and biosolids handling.' },
      { id: 'tr-indelectrician', title: 'Industrial Electrician', level: 'Apprentice → Journeyman', blurb: 'Plant electrical — three-phase power (wye/delta, root-3), induction motors and slip, motor control (contactors, across-the-line starters, three-wire control, overloads vs short-circuit protection), VFDs (rectify/DC bus/invert, V/Hz, energy savings), PLC I/O and reading ladder logic, conduit and conductor sizing per NEC (ampacity/derating/fill), systematic troubleshooting and single-phasing, insulation testing (megger), transformers and separately derived systems, arc flash and NFPA 70E, lockout-tagout, MCCs and switchgear, grounding vs bonding, hazardous locations, preventive maintenance (IR scanning), power quality (harmonics/power factor), and capacitor/stored-energy safety.' },
      { id: 'tr-appliance', title: 'Appliance Repair Technician', level: 'Entry → Senior', blurb: 'Diagnosing and repairing major home appliances in the field — systematic troubleshooting, multimeter testing (continuity/resistance/voltage), reading wiring schematics, refrigerators (defrost systems, fans, controls, sealed-system and EPA 608 limits), washers and dryers (no-heat/thermal fuse and clogged-vent fire risk, drain/spin faults), dishwashers, ranges and gas-appliance safety (leaks, CO), microwave high-voltage capacitor discharge, repair-vs-replace honesty, and professional in-home customer service.' },
      { id: 'tr-poolspa', title: 'Pool & Spa Service Technician', level: 'Entry → Senior', blurb: 'Servicing and repairing pools and spas — water chemistry (pH, free/combined/total chlorine and breakpoint, total alkalinity, calcium hardness, cyanuric acid stabilizer) and the Langelier saturation index, sanitizing and shocking, circulation and filtration (sand/cartridge/DE, turnover, filter pressure), pumps and motors, heaters and salt chlorine generators, green/cloudy-water diagnosis, chemical safety (never mixing chlorine and acid), drain-entrapment safety (VGB Act) and Certified Pool Operator basics.' },
      { id: 'tr-septic', title: 'Septic System Installer / Service Technician', level: 'Apprentice → Journeyman', blurb: 'Installing, inspecting, pumping and repairing onsite wastewater systems — how a septic tank and soil drainfield treat waste, soil evaluation and perc tests, components (baffles/tees, effluent filter, distribution box, pump/dosing chambers, laterals), alternative systems (mound, pressure dosing, aerobic treatment units), pumping intervals and maintenance, backup and surfacing-effluent diagnosis, why drainfields fail (biomat/overload/compaction), the additive myth, confined-space/H2S safety (never enter a tank), permits/setbacks/codes, and honest homeowner guidance.' },
      { id: 'tr-wellpump', title: 'Water Well Driller / Pump Installer', level: 'Entry → Senior', blurb: 'Drilling and completing water wells and installing pumps — drilling methods (mud/air rotary, cable-tool), casing and annular grouting for sanitary protection, aquifers and yield/draw-down testing, submersible vs jet pumps and sizing to well yield, pressure tanks and controls, water testing and shock chlorination, and well codes and setbacks.' },
      { id: 'tr-hydraulics', title: 'Hydraulic / Fluid Power Technician', level: 'Entry → Senior', blurb: 'Hydraulic systems — pumps, valves, cylinders and motors, pressure vs flow, reading ISO schematics, charging and sizing, contamination control and filtration (ISO cleanliness), seals and hoses, troubleshooting slow/weak/hot/noisy systems and cavitation, accumulators, and stored-energy safety.' },
      { id: 'tr-commrefrig', title: 'Commercial Refrigeration Technician', level: 'Entry → Senior', blurb: 'Commercial refrigeration — the cycle, supermarket parallel-compressor racks and walk-ins/reach-ins, superheat/subcooling and charging, TXV/EEV metering, electric and hot-gas defrost, EPA 608 recovery and leak repair, evacuation and vacuum decay testing, electronic case controllers, and food-safety stakes.' }
    ]
  },
  {
    id: 'gov-core', field: 'gov', name: 'Public Sector', short: 'Public Sector', glyph: 'GOV', color: '#7C3AED', tint: '#EFE9FD',
    tag: 'Policy analysts, public administrators, grants, social work, emergency management and procurement',
    positions: [
      { id: 'gv-analyst', title: 'Policy Analyst', level: 'Entry → Senior', blurb: 'Research, policy briefs, stakeholders, program evaluation, data, recommendations.' },
      { id: 'gv-admin', title: 'Public Administrator / City Manager', level: 'Mid → Exec', blurb: 'Operations, budgets, public services, council relations, staff, community.' },
      { id: 'gv-grants', title: 'Grants Manager', level: 'Mid → Senior', blurb: 'Grant writing, federal funds, compliance, reporting, budgets, audits.' },
      { id: 'gv-social', title: 'Social Worker / Case Manager', level: 'Entry → Senior', blurb: 'Assessment, caseload, resources, ethics, documentation, advocacy.' },
      { id: 'gv-emergency', title: 'Emergency Management Specialist', level: 'Mid → Senior', blurb: 'Preparedness, response, FEMA, drills, continuity, incident command.' },
      { id: 'gv-procurement', title: 'Government Procurement Officer', level: 'Mid → Senior', blurb: 'FAR, solicitations, bids, contracts, compliance, vendor management.' },
      { id: 'gv-planner', title: 'Urban / City Planner', level: 'Entry → Senior', blurb: 'Zoning, land use, development review, community input, long-range plans.' },
      { id: 'gv-publichealth', title: 'Public Health Administrator', level: 'Mid → Senior', blurb: 'Programs, population health, outbreaks, data, community, policy.' },
      { id: 'gv-budget', title: 'Government Budget Analyst', level: 'Mid → Senior', blurb: 'Budget development, forecasting, appropriations, analysis, oversight.' },
      { id: 'gv-clerk', title: 'Court / Administrative Clerk', level: 'Entry → Mid', blurb: 'Records, filings, procedures, public service, accuracy, confidentiality.' },
      { id: 'gv-epi', title: 'Epidemiologist', level: 'Mid → Senior', blurb: 'Surveillance, study design, outbreak investigation, biostatistics, bias, risk communication.' },
      { id: 'gv-fire', title: 'Firefighter / Fire Captain', level: 'Entry → Senior', blurb: 'Fire behavior, incident command, EMS, rescue, safety, prevention, leadership.' },
      { id: 'gv-revenue', title: 'Tax Examiner / Revenue Agent', level: 'Entry → Senior', blurb: 'Return examination, tax law, audits, integrity, documentation, fraud indicators.' },
      { id: 'gv-evidence', title: 'Property & Evidence Technician', level: 'Entry → Senior', blurb: 'Chain of custody, intake, storage, disposal, IAPE standards, testimony, inventory audits.' },
      { id: 'gv-parole', title: 'Probation / Parole Officer', level: 'Entry → Senior', blurb: 'Community supervision, risk-needs assessment, case management, violations and graduated sanctions, de-escalation, ethics, safety.' },
      { id: 'gv-inspector', title: 'Building Inspector / Code Enforcement Officer', level: 'Entry → Senior', blurb: 'ICC model codes (IBC/IRC/NEC), permits and plan review, staged construction inspections, life-safety and egress, zoning, violations and due process, unpermitted work, ICC certification, impartiality and documentation.' },
      { id: 'gv-gis', title: 'GIS Analyst / Specialist', level: 'Entry → Senior', blurb: 'Spatial data and geodatabases, ArcGIS Pro and QGIS, projections and datums, geoprocessing and spatial analysis, cartography and map design, geocoding and data quality, public-facing web maps, Python/SQL, metadata and governance.' },
      { id: 'gv-assessor', title: 'Property Assessor / Appraisal Specialist', level: 'Entry → Senior', blurb: 'Mass appraisal for property tax — three approaches to value, CAMA models, ratio studies (median/COD/PRD), reappraisal, exemptions and use-value, highest and best use, appeals, equity, and impartiality.' },
      { id: 'gv-correctional', title: 'Correctional Officer', level: 'Entry → Senior', blurb: 'Custody and supervision in jails and prisons — inmate counts, searches and contraband control, de-escalation and the use-of-force continuum, PREA, incident reports and documentation, emergency response, key and tool control, classification, ethics and professional boundaries, and officer safety.' },
      { id: 'gv-elections', title: 'Elections Administrator / Clerk', level: 'Entry → Senior', blurb: 'Nonpartisan election administration — voter rolls and NVRA, ballot chain of custody, poll-worker training, physical and cyber security, mail-ballot verification, accessibility, the canvass and certification, audits (risk-limiting), and public trust.' },
      { id: 'gv-animalcontrol', title: 'Animal Control Officer', level: 'Entry → Senior', blurb: 'Enforcing animal laws for public safety and welfare — legal authority and its limits, safe/humane capture and handling, dog-bite and rabies quarantine protocols, cruelty and neglect investigation, dangerous-dog determinations, zoonotic-disease and scene safety, de-escalation with owners and the public, impoundment and disposition, documentation, wildlife calls, and court testimony.' },
      { id: 'gv-foia', title: 'Public Records / FOIA Officer', level: 'Entry → Senior', blurb: 'Administering public-records law (federal FOIA / state acts) — the presumption of openness, what counts as a record, request processing and deadlines, the exemptions (privacy, law enforcement, deliberative/privilege, trade secrets) and foreseeable-harm standard, the duty to segregate and proper redaction, privacy-vs-public-interest balancing, fees and waivers, denials and appeals, records retention/legal holds, and transparency with integrity.' },
      { id: 'gv-911', title: '911 Dispatcher / Emergency Telecommunicator', level: 'Entry → Mid', blurb: 'Answering and triaging emergency calls — getting location and callback first, cell vs confirmed location, call prioritization, calming panicked callers, Emergency Medical Dispatch and pre-arrival CPR/choking/childbirth instructions, multitasking across call-taking, CAD and radio, officer-safety and radio discipline, de-escalation, domestic-violence and active-threat calls, Text-to-911 and NG911, confidentiality, stress and resilience, and quality assurance.' },
      { id: 'gv-cbp', title: 'Customs & Border Protection Officer', level: 'Entry → Mid', blurb: 'First-line inspection of people and goods at ports of entry — primary vs secondary inspection, the border-search authority and its limits, admissibility and immigration grounds, interviewing and document-fraud detection, contraband/currency/counterfeit/agriculture interdiction, trade enforcement (HTS classification, valuation, forced labor/IPR), targeting and inspection technology (X-ray, biometrics, K-9), use-of-force continuum and de-escalation, integrity and corruption resistance, human-trafficking and asylum handling, seizures and report writing, and professionalism with the traveling public.' },
      { id: 'gv-phnurse', title: 'Public Health Nurse', level: 'Entry → Senior', blurb: 'Population and community nursing — the community as patient and the core public health functions, levels of prevention, immunizations (schedules/catch-up, cold chain, VFC, hesitancy, herd immunity), communicable-disease investigation and contact tracing, TB case management and directly observed therapy, maternal-child health and home visiting (WIC, safe sleep, developmental screening), social determinants and health equity, health education and teach-back, community screening, outbreak response and points of dispensing, mandated reporting and confidentiality, home-visit safety, cultural humility and interpreters, program evaluation, emergency preparedness, and advocacy.' },
      { id: 'gv-eligibility', title: 'Eligibility Specialist / Benefits Caseworker', level: 'Entry → Senior', blurb: 'Determining eligibility for public assistance (SNAP, Medicaid, TANF) — interviewing and verification, applying current program rules and the policy manual, benefit calculation and accuracy (overpayments/underpayments), processing deadlines and expedited cases, redeterminations and reported changes with proper notice, case documentation, suspected-fraud referral, confidentiality, de-escalating upset applicants, and eligibility systems.' },
      { id: 'gv-vitalrecords', title: 'Vital Records Registrar / Deputy Clerk', level: 'Entry → Senior', blurb: 'Registering and safeguarding legal life-event records (birth/death/marriage) and issuing certified copies — record accuracy and the cost of errors, entitlement and who may obtain a copy, fraud prevention and identity-theft protection, statutory amendments and corrections, confidentiality, staying current with governing statutes, compassionate public service, death registration and its urgency, certified vs informational copies, delayed registration, and electronic records systems.' },
      { id: 'gv-weights', title: 'Weights & Measures Inspector', level: 'Entry → Senior', blurb: 'Ensuring commercial measurements are accurate and fair — NIST Handbook 44 tolerances and test procedures, scale testing with certified weights, fuel-dispenser accuracy with a certified prover, package net-content checking (HB133) and tare, scanner price verification, calibration and NIST traceability of standards, enforcement and removing non-conforming devices, device/commodity range, impartiality and integrity, documentation, and professional public interaction.' },
      { id: 'gv-publicworks', title: 'Public Works Director / Manager', level: 'Mid → Exec', blurb: 'Running municipal infrastructure and operations — streets and pavement management (PCI, preservation-first), water/sewer/stormwater, fleet and facilities; capital improvement programs and risk-ranked prioritization; budgets and the cost of deferred maintenance; public procurement and QBS; MS4/NPDES stormwater compliance; snow and storm emergency operations; lead service line and Lead & Copper Rule obligations; asset and lifecycle management; crew safety (trenching, work zones); and constituent service under pressure.' },
      { id: 'gv-transitplanner', title: 'Transit / Transportation Planner', level: 'Mid → Senior', blurb: 'Planning public transit service and networks — the ridership-vs-coverage trade-off, frequency and legibility; ridership analysis and forecasting (APC/farebox, boardings per revenue hour); GTFS static and realtime; Title VI disparate-impact/burden and LEP equity analysis; FTA funding (5307/5339/CIG) and the MPO fiscally constrained plan; NEPA (CE/EA/EIS) and alternatives analysis; public engagement; first/last-mile and complete streets; network redesign; ADA fixed-route and paratransit; and diagnosing ridership change.' },
      { id: 'gv-housing', title: 'Affordable Housing / HUD Program Specialist', level: 'Entry → Senior', blurb: 'Administering federal housing assistance — HCV/Section 8, public housing, CDBG, HOME and LIHTC basics and how they layer; eligibility and income certification (AMI limits, third-party verification, adjusted income, ~30% tenant share); NSPIRE inspections; fair housing, source-of-income protection, reasonable accommodations and affirmatively furthering fair housing; waitlists and admissions policy; landlord recruitment and retention; annual/interim recertifications and overpayments vs fraud; HUD reporting (50058, SEMAP, IDIS); conflict-of-interest ethics; and compassionate casework.' }
    ]
  },
  {
    id: 'hosp-core', field: 'hosp', name: 'Hospitality & Retail', short: 'Hospitality', glyph: 'HSP', color: '#EA580C', tint: '#FCEEE2',
    tag: 'Hotel, restaurant, retail, real estate, property, events and facilities managers',
    positions: [
      { id: 'hs-hotel', title: 'Hotel / Hospitality Manager', level: 'Mid → Senior', blurb: 'Operations, guest service, revenue, staff, occupancy, standards.' },
      { id: 'hs-restaurant', title: 'Restaurant Manager', level: 'Mid → Senior', blurb: 'Operations, food cost, labor, service, safety, scheduling, guests.' },
      { id: 'hs-retail', title: 'Retail Store Manager', level: 'Mid → Senior', blurb: 'Sales, team, inventory, loss prevention, KPIs, customer experience.' },
      { id: 'hs-districtmgr', title: 'District / Multi-Unit Retail Manager', level: 'Mid → Senior', blurb: 'Leading a group of stores through their store managers (distinct from single-store management) — leading through other leaders and resisting the fix-it-myself reflex, remote/field leadership (cadence, needs-weighted visits, data as your eyes), owning the multi-store P&L store-by-store (sales/comp and its drivers, labor, shrink, controllables), developing and coaching managers and building a promotable bench, turning around an underperforming store by diagnosing root cause, driving consistent standards/merchandising execution across locations, leading company rollouts (selling the why), proactive staffing and turnover, shrink/loss prevention at scale, KPI-driven coaching, and being the two-way corporate-field link.' },
      { id: 'hs-realestate', title: 'Real Estate Agent / Broker', level: 'Entry → Senior', blurb: 'Listings, buyers, negotiation, closing, market, contracts, clients.' },
      { id: 'hs-property', title: 'Property Manager', level: 'Mid → Senior', blurb: 'Tenants, leasing, maintenance, budgets, rent, vendors, compliance.' },
      { id: 'hs-event', title: 'Event / Catering Manager', level: 'Mid → Senior', blurb: 'Planning, vendors, logistics, budgets, clients, execution, timelines.' },
      { id: 'hs-cateringsales', title: 'Catering Sales Manager', level: 'Mid → Senior', blurb: 'Selling and booking events as a quota-carrying revenue role (the sales side, distinct from event planning and from banquet floor execution) — the sales process from lead to signed contract and deposit, speed-to-lead and consultative discovery, site tours and client trust, proposals and menu/package pricing to protect margin, guarantees and guarantee-or-actual billing, prospecting a pipeline and cultivating repeat/referral accounts, detailing into a complete BEO and partnering with culinary/banquet ops (selling only what ops can deliver), tasteful value-based upselling (beverage), service recovery with an upset client, managing to revenue/conversion/average-spend/utilization metrics, and the revenue-vs-deliverability judgment call.' },
      { id: 'hs-dosm', title: 'Hotel Director of Sales & Marketing', level: 'Mid → Exec', blurb: 'Leading a hotel\u2019s commercial effort to drive demand and revenue — the sales team and quota, group vs transient mix and displacement analysis, group RFPs and contracts (block, cutoff, attrition, cancellation), partnering with revenue management, RevPAR/RGI and STR comp-set share, direct vs OTA distribution and marketing, booking pace and forecasting, key-account and relationship selling, and turning around a soft/need period across every demand lever.' },
      { id: 'hs-regionalpropmgr', title: 'Regional / Multi-Site Property Manager', level: 'Mid → Exec', blurb: 'Running a multifamily portfolio through on-site managers (distinct from a single-site PM and from investment asset management) — driving NOI across several properties, owner/investor reporting and variance, developing and holding site managers accountable, leasing/marketing and retention across communities, delinquency/collections and turnover/make-ready, prioritizing capital across sites, fair-housing compliance at scale, property takeovers, and turning around an underperforming property.' },
      { id: 'hs-facilities', title: 'Facilities Manager', level: 'Mid → Senior', blurb: 'Maintenance, vendors, safety, space, budgets, systems, compliance.' },
      { id: 'hs-travel', title: 'Travel / Tourism Manager', level: 'Mid → Senior', blurb: 'Itineraries, bookings, clients, vendors, service, destinations.' },
      { id: 'hs-spa', title: 'Spa / Wellness Manager', level: 'Mid → Senior', blurb: 'Operations, services, staff, guest experience, retail, scheduling.' },
      { id: 'hs-frontoffice', title: 'Front Office / Guest Services Manager', level: 'Mid → Senior', blurb: 'Front desk, check-in, guest issues, upsell, staff, systems.' },
      { id: 'hs-chef', title: 'Executive Chef / Culinary Director', level: 'Mid → Senior', blurb: 'Menu engineering, food & prime cost, HACCP, brigade, labor, consistency.' },
      { id: 'hs-casino', title: 'Casino / Gaming Operations Manager', level: 'Mid → Senior', blurb: 'Floor ops, drop/hold/win, Title 31 AML, surveillance, responsible gaming, internal controls.' },
      { id: 'hs-merchandiser', title: 'Retail Buyer / Merchandiser', level: 'Mid → Senior', blurb: 'Assortment, open-to-buy, IMU and maintained margin, markdowns, vendors, sell-through, GMROI, allocation.' },
      { id: 'hs-crebroker', title: 'Commercial Real Estate Broker', level: 'Entry → Senior', blurb: 'Tenant and landlord rep, office/retail/industrial/multifamily, gross vs NNN leases, NOI and cap rates, deal underwriting, negotiation, LOI to closing, prospecting, licensing and fiduciary duty.' },
      { id: 'hs-appraiser', title: 'Real Estate Appraiser', level: 'Entry → Senior', blurb: 'Three approaches to value, USPAP, comparable selection and adjustments, highest and best use, GLA/ANSI measurement, cost and income approaches, reconciliation, appraiser independence, URAR forms and licensure.' },
      { id: 'hs-lp', title: 'Loss Prevention / Asset Protection Manager', level: 'Mid → Senior', blurb: 'Shrink reduction, internal vs external theft, investigations and interviews, organized retail crime, CCTV/EAS, inventory audits, safety, use of force and detention law, metrics.' },
      { id: 'hs-revmgr', title: 'Hotel Revenue Manager', level: 'Mid → Senior', blurb: 'ADR, occupancy and RevPAR, TRevPAR/GOPPAR, demand forecasting and booking pace, dynamic pricing and rate fences, distribution and OTA mix, overbooking, segmentation and displacement, comp-set/STR benchmarking, length-of-stay controls and RMS tools.' },
      { id: 'hs-exechousekeeper', title: 'Executive Housekeeper / Director of Housekeeping', level: 'Mid → Senior', blurb: 'Running the housekeeping operation — scheduling labor to occupancy, cleanliness standards and inspection, linen/supply par levels, front-desk room-status coordination, safety, team leadership and retention, and the department budget.' },
      { id: 'hs-fnb', title: 'Food & Beverage Director', level: 'Mid → Senior', blurb: 'Multi-outlet F&B P&L leadership — food and beverage cost and pour cost, menu engineering, labor and prime cost, banquets and BEOs, responsible alcohol service and liability, purchasing, service standards across outlets, metrics and team leadership.' },
      { id: 'hs-clubmgr', title: 'Private Club / Golf Club General Manager', level: 'Senior', blurb: 'Running a member-owned club — board and committee governance (GM/COO model), membership growth and retention, club finances (operating, dues, capital reserves), golf/F&B/events and amenities through department heads, member experience, compliance, and seasonal staffing.' },
      { id: 'hs-escrow', title: 'Escrow Officer / Title Officer', level: 'Entry → Senior', blurb: 'Closing real estate transactions — title search and examination, chain of title and clearing clouds, title insurance (owner vs lender policies), escrow instructions, TRID and the Closing Disclosure, settlement statements, trust/escrow accounting and reconciliation, prorations, disbursement and recording, and compliance.' },
      { id: 'hs-sommelier', title: 'Sommelier / Beverage Manager', level: 'Entry → Senior', blurb: 'Wine expertise and beverage-program management — grape varieties and Old/New World styles, systematic tasting and wine faults, food pairing principles, service (presenting, decanting, temperature, glassware), by-the-glass and list design, beverage cost % and wine pricing, inventory/storage and supplier allocations, upselling and staff training, responsible alcohol service and dram-shop liability, spirits/beer/no-alcohol, wine events, and metrics.' },
      { id: 'hs-pastry', title: 'Pastry Chef / Baker', level: 'Entry → Senior', blurb: 'Running a pastry program — baking science and formula ratios, weighing and baker’s percentages, lamination and technique, mise en place, production scheduling, recipe costing and pricing, plating, food safety and allergen control, troubleshooting, and leading the pastry team.' },
      { id: 'hs-golfpro', title: 'Golf Professional / Director of Golf', level: 'Mid → Senior', blurb: 'Running the golf operation — instruction, pro shop merchandising and open-to-buy, tournament and event programming, member relations and retention, pace of play, revenue growth, PGA credentialing, agronomy coordination with the superintendent, staff leadership and seasonal management.' },
      { id: 'hs-themepark', title: 'Theme Park / Attractions Operations Manager', level: 'Mid → Senior', blurb: 'Running park operations — the safety-first hierarchy, ride operations and safety (daily inspection, operator certification, ASTM F24, restraint checks, e-stops), throughput and guests-per-hour and dispatch intervals, queue and wait-time management (virtual queue, perceived wait), staffing and scheduling to attendance with operator minimums, guest experience and service recovery, weather and lightning closures, ride evacuations, crowd flow and capacity/egress, metrics across safety/experience/efficiency, cross-department coordination, accessibility (ADA), seasonal events, incident/medical response, and leading a large seasonal team.' },
      { id: 'hs-camanager', title: 'Community Association / HOA Manager (CAM)', level: 'Mid → Senior', blurb: 'Managing a homeowners/condo association for its board — board vs manager authority, the governing-document hierarchy (law/CC&Rs/articles/bylaws/rules), reserves and the reserve study, budgets and assessments, consistent covenant enforcement with due process, board/member meetings, vendor and maintenance oversight (license/insurance), fiduciary duty and conflicts, owner disputes, association insurance (property/D&O/fidelity), CAM licensing, delinquency collections, and handling special assessments.' },
      { id: 'hs-visualmerch', title: 'Visual Merchandising Manager', level: 'Mid → Senior', blurb: 'Presenting product to drive sales and express the brand — planograms and data-driven placement, store layout and customer flow, windows and feature displays, maintaining brand standards across stores, seasonal resets/floor sets, sell-through and sales data, lighting, cross-functional influence (buyers/stores/marketing), impulse and cross-merchandising, space productivity, trends vs brand fit, and diagnosing a poorly selling line.' },
      { id: 'hs-banquet', title: 'Banquet / Catering Operations Manager', level: 'Mid → Senior', blurb: 'Executing events flawlessly on the floor (distinct from catering/event sales) — working from the banquet event order (BEO), room sets and floor plans (rounds, theater, classroom, U-shape, reception) within fire-code capacity, guarantee counts and oversets and billing guarantee-or-actual, service styles (plated/buffet/family-style/French/Russian/action stations), staffing and captain-led teams, pacing and timing courses with the kitchen, special-meal and allergen handling, costing and the final invoice, responsible alcohol service and dram-shop liability, room turns, real-time problem recovery, and event metrics.' },
      { id: 'hs-reassetmgr', title: 'Real Estate Asset Manager', level: 'Mid → Exec', blurb: 'Maximizing an asset\u2019s value and return for ownership (distinct from day-to-day property management and from deal underwriting) — the value = NOI \u00f7 cap rate framework, NOI buildup and what sits below the line (debt service, capex, TI/LC); asset business plans and hold strategy; leasing oversight and net effective rent; capital allocation on return-on-cost; investor and lender reporting (DSCR, LTV, covenants); hold/sell and disposition analysis; refinancing and refinance risk; major-tenant rollover; underperformance diagnosis vs underwriting; and the rate/cap-rate macro.' },
      { id: 'hs-fitnessdir', title: 'Fitness / Health Club General Manager', level: 'Mid → Senior', blurb: 'Running a commercial gym/health club as a business (distinct from a board-governed private club) — membership sales funnel and conversion; retention economics and usage-driven onboarding; group fitness and personal-training programming as experience and profit; recruiting, certifying and developing trainers and staff; safety and liability (CPR/AED, emergency action plan, equipment PM and tag-out, waivers); facility cleanliness and equipment lifecycle; the club P&L and payroll scheduled to traffic; billing and cancellation disputes; health-club consumer/ADA compliance; and building community as the retention moat.' }
    ]
  },
  {
    id: 'media-core', field: 'media', name: 'Creative & Comms', short: 'Creative', glyph: 'MED', color: '#DB2777', tint: '#FCE7F1',
    tag: 'UX and graphic designers, social media, PR, copywriters and video producers',
    positions: [
      { id: 'md-ux', title: 'UX / Product Designer', level: 'Entry → Senior', blurb: 'Research, wireframes, prototypes, usability, design systems, Figma.' },
      { id: 'md-graphic', title: 'Graphic Designer', level: 'Entry → Senior', blurb: 'Brand, layout, typography, tools, feedback, production, consistency.' },
      { id: 'md-social', title: 'Social Media Manager', level: 'Entry → Senior', blurb: 'Strategy, content, community, analytics, calendar, platforms, growth.' },
      { id: 'md-pr', title: 'PR / Communications Manager', level: 'Mid → Senior', blurb: 'Media relations, messaging, crisis, press, campaigns, reputation.' },
      { id: 'md-copywriter', title: 'Copywriter / Technical Writer', level: 'Entry → Senior', blurb: 'Clarity, audience, editing, voice, structure, documentation, SEO.' },
      { id: 'md-video', title: 'Video Producer / Editor', level: 'Entry → Senior', blurb: 'Production, editing, storytelling, delivery, pacing, motion, assets.' },
      { id: 'md-artdir', title: 'Art Director', level: 'Mid → Senior', blurb: 'Creative vision, teams, concepts, brand, campaigns, review, direction.' },
      { id: 'md-photo', title: 'Photographer', level: 'Entry → Senior', blurb: 'Composition, lighting, shoots, editing, clients, style, delivery.' },
      { id: 'md-journalist', title: 'Journalist / Reporter', level: 'Entry → Senior', blurb: 'Reporting, sources, accuracy, ethics, deadlines, interviewing, writing.' },
      { id: 'md-podcast', title: 'Podcast / Audio Producer', level: 'Entry → Senior', blurb: 'Production, editing, sound, guests, storytelling, distribution, growth.' },
      { id: 'md-creativedir', title: 'Creative Director', level: 'Senior → Exec', blurb: 'Creative vision, brand system, critique, pitching, leading teams, cross-functional.' },
      { id: 'md-uxr', title: 'UX Researcher', level: 'Entry → Senior', blurb: 'Methods, usability, synthesis, influence, metrics, bias, ethics.' },
      { id: 'md-motion', title: 'Motion Designer / Animator', level: 'Entry → Senior', blurb: 'Motion graphics, After Effects, animation principles, easing, storyboards, kinetic type, sound, delivery.' },
      { id: 'md-techwriter', title: 'Technical Writer / Documentation Specialist', level: 'Entry → Senior', blurb: 'Producing technical documentation that enables users — audience analysis, task-based and minimalist writing, information architecture and separating concept/task/reference content, structured/topic-based authoring and DITA, docs-as-code (Markdown, Git, static-site generators, CI, Vale linting), API documentation (OpenAPI reference plus quickstarts and tested code samples), extracting and verifying information from SMEs, style guides and glossaries, single-sourcing and content reuse, measuring docs by task success/ticket deflection/search analytics, and release notes and versioning.' },
      { id: 'md-brandstrategist', title: 'Brand Strategist', level: 'Mid → Senior', blurb: 'Defining what a brand stands for and how it shows up (upstream of execution, distinct from brand manager and product marketer) — audience/category/competitor research and developing the insight, positioning (the one distinctive ownable idea and the sacrifice it requires), brand architecture (branded house vs house of brands, endorsed/sub-brands), the brand platform (purpose, values, personality, tone of voice, reasons to believe, essence), naming from strategy with legal/linguistic screening, differentiation in commoditized categories, brand-health measurement (tracking, equity, share of voice vs share of market, brand lift), writing single-minded creative briefs, repositioning a legacy brand, and judging when a rebrand is right vs a distraction.' },
      { id: 'md-contentstrat', title: 'Content Strategist', level: 'Mid → Senior', blurb: 'Planning the creation, delivery and governance of useful, findable content (distinct from campaign/SEO content marketing and from technical writing) — content audits and ROT, gap analysis from user needs and search/support data; content modeling and structured content (separating content from presentation for reuse/omnichannel); information architecture, taxonomy and metadata; voice-and-tone and messaging frameworks; content governance, lifecycle and editorial workflows; SEO alignment without keyword-stuffing; measurement tied to each content\u2019s goal; CMS migrations; and advocating quality over publishing more.' },
      { id: 'md-3dartist', title: '3D Artist / Modeler', level: 'Entry → Senior', blurb: 'Building 3D assets for games, film and visualization — the production pipeline (model, UV, texture, light, render), topology and edge flow, high-poly to low-poly and normal-map baking, UV unwrapping and texel density, PBR texturing (metal/roughness maps), sculpting vs poly modeling and retopology, real-time/game vs offline/film constraints (polycount, LODs, draw calls), lighting and materials, the main tools (Maya/Blender/ZBrush/Substance), optimization, portfolio and feedback, and serving the art direction.' }
    ]
  },
  {
    id: 'trans-core', field: 'trans', name: 'Transportation & Aviation', short: 'Transport', glyph: 'TRN', color: '#0369A1', tint: '#E0F0F9',
    tag: 'Pilots, air traffic control, truck drivers, fleet, aviation maintenance, flight crew, dispatch, transit and rail',
    positions: [
      { id: 'tl-pilot', title: 'Commercial Pilot', level: 'Mid → Senior', blurb: 'Flight safety, procedures, CRM, weather, decision-making, regulations.' },
      { id: 'trn-lastmile', title: 'Last-Mile Delivery Operations Manager', level: 'Mid → Senior', blurb: 'Running the final depot-to-door delivery leg (the costliest, hardest, most visible leg) — route density and sequencing as the master cost lever (stops per shift and cost per stop), managing a DSP/gig/contractor driver workforce through standards, scorecards and incentives, service and cost KPIs (on-time, first-attempt completion, cost per stop, vehicle utilization), reducing failed deliveries and returns by root cause (addresses, access, lockers/pickup), peak-surge planning to the busiest day, routing/tracking/telematics technology and its limits, safety under productivity pressure (realistic plans), balancing cost vs customer experience with tiered options, diagnosing a falling-on-time/rising-cost crisis by stage, and the promise-vs-deliverability judgment call.' },
      { id: 'trn-rampops', title: 'Airport Ground / Ramp Operations Manager', level: 'Mid → Senior', blurb: 'Running below-wing ground handling on the apron — the aircraft turnaround and its critical path, ramp safety (jet blast/ingestion, FOD, GSE and aircraft ground damage), on-time performance without cutting safety, loading and its role in weight and balance, ground support equipment, winter de-icing and holdover time, staffing crews to uneven flight banks, irregular operations, pushback coordination with the flight crew and ATC ground, and calm real-time triage under pressure.' },
      { id: 'tl-atc', title: 'Air Traffic Controller', level: 'Mid → Senior', blurb: 'Separation, communication, situational awareness, pressure, safety.' },
      { id: 'tl-cdl', title: 'Commercial Truck Driver (CDL)', level: 'Entry → Senior', blurb: 'Safety, HOS, inspections, logistics, DOT, defensive driving.' },
      { id: 'tl-fleet', title: 'Fleet Manager', level: 'Mid → Senior', blurb: 'Vehicles, maintenance, drivers, compliance, cost, routing, uptime.' },
      { id: 'tl-avmaint', title: 'Aviation Maintenance Technician', level: 'Entry → Senior', blurb: 'Airworthiness, FAA, inspections, troubleshooting, documentation, safety.' },
      { id: 'tl-flightatt', title: 'Flight Attendant', level: 'Entry → Senior', blurb: 'Safety, emergencies, service, procedures, passengers, composure.' },
      { id: 'tl-dispatch', title: 'Dispatcher', level: 'Entry → Senior', blurb: 'Coordination, routing, communication, prioritization, pressure, tracking.' },
      { id: 'tl-transit', title: 'Transit / Bus Operator', level: 'Entry → Mid', blurb: 'Safety, schedules, passengers, defensive driving, service, composure.' },
      { id: 'tl-rail', title: 'Railroad Conductor / Engineer', level: 'Entry → Senior', blurb: 'Operations, signals, safety rules, switching, communication, compliance.' },
      { id: 'tl-logcoord', title: 'Transportation / Logistics Coordinator', level: 'Entry → Mid', blurb: 'Scheduling, carriers, freight, tracking, problems, documentation.' },
      { id: 'tl-marine', title: 'Marine / Ship Captain (Merchant Mariner)', level: 'Mid → Senior', blurb: 'COLREGs, ECDIS/radar, BRM, SOLAS/MARPOL/STCW, stability (GM), emergencies.' },
      { id: 'tl-marineeng', title: "Marine Engineer / Ship's Engineer", level: 'Mid → Senior', blurb: 'Propulsion, auxiliaries, watchkeeping, MARPOL/OWS, blackout recovery, planned maintenance.' },
      { id: 'trn-avionics', title: 'Avionics Technician', level: 'Entry → Senior', blurb: "Aircraft electrical and electronic systems — comm/nav/surveillance (ADS-B), flight instruments and autopilots, systematic troubleshooting, EWIS wiring practices, 91.411/91.413 certifications, ESD handling, EMI/bonding, installations (TSO/STC), documentation and return to service." },
      { id: 'trn-loadplanner', title: 'Transportation / Load Planner', level: 'Entry → Mid', blurb: 'Network optimization of freight — cost vs service trade-offs, consolidation and LTL vs truckload, mode selection (intermodal), capacity and routing guides, driver hours-of-service, load building (weight/cube/axle), backhauls and deadhead, TMS, and cost-per-mile/OTIF metrics.' },
      { id: 'trn-portops', title: 'Port / Terminal Operations Manager', level: 'Mid → Senior', blurb: 'Running a marine terminal — vessel berth and stowage planning, container yard and stacking, crane and gate throughput, TOS systems, longshore labor, truck turn times and drayage, safety, and dwell/productivity metrics.' },
      { id: 'trn-aircraftdispatch', title: 'Aircraft Dispatcher (Part 121)', level: 'Entry → Senior', blurb: 'Airline flight planning and operational control — joint responsibility with the captain, route and altitude selection, fuel planning (taxi/trip/contingency/alternate/reserve), alternates and weather minimums, METARs/TAFs/SIGMETs and winds aloft, NOTAMs, weight and balance and runway performance, MEL, flight following and diversions, ETOPS and oceanic ops, Part 121/65 and OpSpecs, and irregular-operations decision-making.' },
      { id: 'trn-customsbroker', title: 'Licensed Customs Broker', level: 'Entry → Senior', blurb: 'Clearing imports through CBP as the licensed intermediary — the broker license and responsible supervision, HTS classification via the GRIs, customs valuation (transaction value, assists), duties/tariffs/fees (origin, AD/CVD, 301/232, MPF/HMF), partner government agencies (FDA/USDA/EPA), the ACE single window, the entry lifecycle through liquidation, recordkeeping and reasonable care, free-trade-agreement rules of origin, resolving holds, duty-saving strategies, and integrity under client pressure.' },
      { id: 'trn-dotsafety', title: 'DOT / Fleet Safety & Compliance Manager', level: 'Mid → Senior', blurb: 'Keeping a motor carrier legal and safe under FMCSA rules — the CSA Safety Measurement System and its seven BASICs, hours-of-service limits (11-hour drive, 14-hour window, 30-minute break, 60/70-hour, 34-hour restart) and ELDs, driver qualification files, the DOT drug-and-alcohol program and FMCSA Clearinghouse, vehicle inspection/maintenance (DVIRs, annual inspection, out-of-service), CDL/medical certification, post-accident procedures and the crash register, audit/compliance-review readiness and safety ratings, safety culture, and leading/lagging metrics.' },
      { id: 'tr-hazmat', title: 'Hazardous Materials / Hazmat Response Technician', level: 'Entry → Senior', blurb: 'Safely controlling hazardous-material releases — identifying unknowns (placards, UN numbers, shipping papers, the ERG), hot/warm/cold control zones, EPA/OSHA PPE levels A–D, air monitoring (oxygen, LEL, toxics), confinement vs containment, decontamination, confined-space entry, the DOT/RCRA/EPA/HAZWOPER framework, and risk-based decisions on whether to intervene — safety-first throughout.' },
      { id: 'tr-calibration', title: 'Calibration / Metrology Technician', level: 'Entry → Senior', blurb: 'Keeping measuring and test equipment honest — NIST traceability and the measurement chain, measurement uncertainty (GUM, k=2) and the test uncertainty ratio, as-found/as-left calibration across dimensional/electrical/pressure/temperature, accuracy vs precision vs resolution, calibration intervals, out-of-tolerance handling and reverse traceability, ISO/IEC 17025, and meticulous documentation.' },
      { id: 'tr-fieldservice', title: 'Field Service Technician', level: 'Entry → Senior', blurb: 'Installing, maintaining, and repairing equipment at customer sites — systematic troubleshooting (gather info, check basics, isolate the fault, test before replace), multimeter diagnostics, preventive maintenance, installation and commissioning, parts and return-trip logistics, lockout/tagout and lone-worker safety, service documentation, time/route management, and being the company\'s face to a frustrated customer.' }
    ]
  }
];

// Fields: the top layer on the home screen. Each lists its families (cubes) in display order.
window.FIELDS = [
  { id: 'tech', name: 'Technology', glyph: 'IT', color: '#1B5CEB', tint: '#E6EEFD', tag: 'ERP functional and technical, SAP, engineering, hardware, testing and IT leadership',
    families: ['oracle', 'oramod', 'erptech', 'sap', 'java', 'swe', 'data', 'cloud', 'sec', 'infra', 'entapps', 'prod', 'qa', 'indtest', 'hw', 'itlead'] },
  { id: 'fin', name: 'Finance & Accounting', glyph: 'FIN', color: '#15803D', tint: '#E6F4EA', tag: 'Accounting, close, FP&A, treasury, audit, tax and finance leadership',
    families: ['accops', 'fpa', 'audit', 'finspec', 'finlead'] },
  { id: 'scm', name: 'Supply Chain & Manufacturing', glyph: 'SCM', color: '#B45309', tint: '#FBF0E3', tag: 'Procurement, planning, inventory, logistics, manufacturing, quality and leadership',
    families: ['proc', 'plan', 'logi', 'mfg', 'scmspec', 'scmlead'] },
  { id: 'hr', name: 'Human Resources', glyph: 'HR', color: '#9333EA', tint: '#F3E8FD', tag: 'HR business partners, talent acquisition, compensation and benefits, HR leadership',
    families: ['hrcore', 'hr-ops'] },
  { id: 'sales', name: 'Sales & Marketing', glyph: 'S&M', color: '#DB2777', tint: '#FCE7F1', tag: 'Account executives, sales leaders, digital marketing and customer success',
    families: ['salesmkt', 'sm-spec'] },
  { id: 'health', name: 'Healthcare & Life Sciences', glyph: 'MED', color: '#0891B2', tint: '#E0F4F8', tag: 'Nursing, healthcare operations, clinical informatics, clinical trials, biostatistics, medical affairs, regulatory, quality and drug safety',
    families: ['hcare', 'health-clin', 'lifesci'] },
  { id: 'eng', name: 'Engineering & Construction', glyph: 'ENG', color: '#CA8A04', tint: '#FBF3DC', tag: 'Mechanical, electrical, civil/structural engineers and construction project managers',
    families: ['engcore', 'en-spec'] },
  { id: 'bank', name: 'Banking & Insurance', glyph: 'BNK', color: '#1E40AF', tint: '#E5EAFB', tag: 'Commercial banking, AML/KYC compliance, underwriting and claims',
    families: ['bankins', 'bk-spec'] },
  { id: 'biz', name: 'Legal, Consulting & Operations', glyph: 'BIZ', color: '#475569', tint: '#EEF1F5', tag: 'Compliance, corporate counsel, management consulting and operations leadership',
    families: ['legal', 'consult'] },
  { id: 'work', name: 'At Work: 1:1s & Reviews', glyph: '1:1', color: '#0F766E', tint: '#E3F4F1', tag: 'Meetings with your manager, skip-level and VP, reviews and promotion — tailored to your saved role',
    families: ['w1on1', 'wcareer'] },
  { id: 'edu', name: 'Education & Training', glyph: 'EDU', color: '#0D9488', tint: '#DCF5F1', tag: 'K-12 and higher-ed teaching, school leadership, counseling and instructional design',
    families: ['edu-core'] },
  { id: 'trades', name: 'Skilled Trades & Field Services', glyph: 'TRD', color: '#C2410C', tint: '#FBECE3', tag: 'Electricians, plumbers, HVAC, welders, mechanics, machinists, maintenance and lineworkers',
    families: ['trades-core'] },
  { id: 'gov', name: 'Government & Public Sector', glyph: 'GOV', color: '#7C3AED', tint: '#EFE9FD', tag: 'Policy analysts, public administrators, grants, social work, emergency management and procurement',
    families: ['gov-core'] },
  { id: 'hosp', name: 'Hospitality, Retail & Real Estate', glyph: 'HSP', color: '#EA580C', tint: '#FCEEE2', tag: 'Hotel, restaurant, retail, real estate, property, events and facilities management',
    families: ['hosp-core'] },
  { id: 'media', name: 'Media, Creative & Communications', glyph: 'MED', color: '#DB2777', tint: '#FCE7F1', tag: 'UX and graphic design, social media, PR, copywriting and video production',
    families: ['media-core'] },
  { id: 'trans', name: 'Transportation, Logistics & Aviation', glyph: 'TRN', color: '#0369A1', tint: '#E0F0F9', tag: 'Pilots, air traffic control, truck drivers, fleet, aviation maintenance, flight crew, dispatch, transit and rail',
    families: ['trans-core'] }
];
// Shared bank shown in every role (and on the home screen).
window.ESSENTIALS = { id: 'common', name: 'Interview Essentials', short: 'Essentials', glyph: 'ESS', color: '#BE185D', tint: '#FBE7F0',
  tag: 'Questions every interview has: introduction, behavioral, salary and rate, contract roles, closing' };
// Question banks register themselves here as they load.
window.QB = window.QB || {};
