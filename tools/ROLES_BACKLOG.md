# Interview Edge — daily new-roles backlog

This drives the "Interview Edge daily roles" scheduled task. Each run adds a batch of
new interview-question banks (roles) to the app and pushes them live. Pushing to `main`
auto-rebuilds the Android test APK via `.github/workflows/android.yml`.

## How to add ONE role

A "role" is a question bank shown under a field → cube on the home screen.

1. **Pick** the first unchecked role under `## Next`. Skip it if `src/<id>-1.js` already
   exists or `<id>` is already in `data/catalog.js`; take the next one instead.
2. **Catalog** (`data/catalog.js`): add the role as a `{ id, title, level, blurb }` object
   to the `positions` array of the named family (cube). If the backlog says to create a NEW
   cube, add a new family object to `window.CATALOG` (copy an existing one's shape: `id, field,
   name, short, glyph, color, tint, tag, positions: [...]`) and add its `id` to the right
   field's `families` array in `window.FIELDS`. Reuse the field's color/tint. If it says a NEW
   field, add a `window.FIELDS` entry too.
3. **Questions**: the standard is **~50 role-specific questions per role** (owner's directive —
   depth matters). 12 is only the validator's hard minimum. Split the questions across multiple
   source files — `src/<id>-1.js`, `src/<id>-2.js`, `src/<id>-3.js`, … — because `tools/merge.js`
   concatenates every `src/<id>-*.js` into the bank; keep each file around 35–40 questions for
   manageability. Write them in this exact tuple format — each file concats onto `QB["<id>"]`:
   ```js
   // <Role title>. Format: [topic, question, answer, 'B'|'D', 'E'|'M'|'S'|'X', source, { t: top, f: [follow-up q, a] }]
   QB["<id>"] = (QB["<id>"] || []).concat([
   ["Topic", "Question text?", "**Why they ask:** ...\n\n**Answer:**\n\"...\"\n\nTip: ...", "B", "M", null, {"t":1,"f":["Likely follow-up question?","Short spoken follow-up answer."]}],
   ...
   ]);
   ```
   - Tuple index 0 = topic, 1 = question, 2 = answer, 3 = `'B'` (basic) or `'D'` (in-depth),
     4 = level `'E'`/`'M'`/`'S'`/`'X'` (entry/mid/senior/exec), 5 = `null`, 6 = `{ t:1, f:[fq, fa] }`.
   - Every answer MUST start with `**Why they ask:**`, then `**Answer:**` written the way a
     strong candidate would say it out loud (use a worked example or numbers for technical
     topics), then a one-line `Tip:`. No outline-only bullets, no `[blanks]`.
   - Every question needs a follow-up `f: [question, answer]` (answer 1–2 sentences). Mark the
     ~4–6 most important questions as top with `"t":1`. Keep answers accurate and honest; present
     trade-offs; never invent facts, numbers or credentials.
   - Cover the real arc in depth: role overview, core skills, technical/domain depth, behavioral,
     several scenarios, and a closing "why this role". At ~50 questions, go deep across every
     sub-topic of the role without filler — distinct, genuinely useful questions only. Keep
     ~8–12 marked top (`"t":1`) and a follow-up on every question. No near-duplicate questions
     (the validator dedupes on question text, which can drop a bank below target — so write a few
     extra to land safely at 50+).
   - Non-module banks automatically also show the 50 shared "Interview Essentials" questions at
     runtime, so a 50-question bank shows ≈ 100+ to the user.
4. **Build:** `node tools/merge.js && node tools/build-sw.js`.
5. **Validate:** `node tools/check-bank.js <id>` must print `OK`. Fix every problem. Also run
   `node -e "global.window={};require('./data/catalog.js')"` to confirm the catalog still parses,
   and confirm the new id appears in `data/counts.js` with a count.

## Each daily run

The owner wants **every role to reach ~50 role-specific questions**, and wants the app to keep
growing with new roles. So each run does both, in this priority order:

1. **Top up existing thin banks first.** Work through the `## Top-up to 50` queue below, taking
   the lowest-count roles first. For each, read its existing `src/<id>-*.js`, then add new
   `src/<id>-N.js` files with enough distinct questions to reach **50+** (don't duplicate existing
   question text). Aim to fully top up **4–6 roles per run** (more if they only need a handful).
   Move each finished one to `## Topped up`.
2. **Then add new roles** if run capacity remains: take the first unchecked role under `## Next`
   (skip if `src/<id>-1.js` exists or `<id>` is already in the catalog), create its cube/field if
   needed, and build it at the **~50-question** standard. Move finished ones to `## Done`.
3. If `## Next` has fewer than 12 items left, add 20 more realistic, in-demand real job titles
   (good salaries) across varied verticals to `## Next` before finishing.

Quality first — a smaller number of genuinely strong, honest, non-redundant questions beats
padding to hit a number. Do roles one at a time, validating each with `node tools/check-bank.js
<id>` (must print `OK`).

- After the batch: `node tools/merge.js && node tools/build-sw.js`, confirm counts rose, then
  commit to `main` and push. Commit message summarizing what changed (e.g.
  `Daily roles: topped up hr-gen, hr-rec to 50; added <id> (+N roles)`). End commit messages with:
  `Co-Authored-By: Claude <noreply@anthropic.com>`
- Move each finished role to `## Done` (new roles) or `## Topped up` (existing roles) as
  `- [x] <id> — <title> — YYYY-MM-DD`.
- The app hides any catalog role whose bank isn't built yet, so a half-finished catalog entry
  never breaks the UI — but only push roles whose `check-bank.js` is `OK`.
- If a push is rejected because `main` moved, `git pull --rebase`, re-run merge + build-sw +
  checks, and push again.

## Repo

`hpokkuluri/interview-edge` (GitHub Pages at https://interview.arahasoft.com/ — custom domain via the CNAME file; the old github.io address redirects).
Attach with push access and clone, work on `main`. Pushing triggers the Android APK rebuild.

## Top-up to 50

Existing banks below the 50-question standard, lowest first — bring each to **50+** role-specific
questions by adding `src/<id>-N.js` files (don't duplicate existing question text). Prioritize
these before adding brand-new roles. The hw-* (Hardware Engineering, added 2026-11-04 at the owner's request) go first. (Module banks `ora-mod-*` aggregate questions from the Oracle
role banks automatically and are handled separately — not listed here.)

(None currently — the queue was fully cleared on 2026-12-17. Add any banks found below 50 here, lowest first.)

## Topped up
(Existing roles brought to 50+ get moved here by the daily task.)
- [x] fin-sys-po — Finance Systems Product Owner (ERP, EPM, BlackLine) — 2026-12-17 (30 → 52)
- [x] ora-ppm-fc — Oracle Fusion Projects (PPM) Consultant — 2026-12-17 (28 → 52)
- [x] et-oic — Oracle Integration Cloud (OIC) Developer — 2026-12-17 (30 → 52)
- [x] ora-ppl-fin — Oracle Financials Package Project Lead — 2026-12-17 (already 57, confirmed 50+; deepened hands-on depth)
- [x] ora-support — Oracle ERP Production Support Analyst — 2026-12-12 (24 → 52)
- [x] et-reports — Oracle Fusion Reporting Developer — 2026-12-12 (24 → 52)
- [x] ora-datamig — Oracle ERP Data Migration Lead — 2026-12-12 (25 → 52)
- [x] ora-pm — Oracle ERP Project Manager — 2026-12-12 (26 → 52)
- [x] ora-security — Oracle Fusion Security & SOD Consultant — 2026-12-12 (27 → 53)
- [x] ora-epm — Oracle EPM Cloud Consultant — 2026-12-12 (34 → 52)
- [x] qa-sfdc, qa-a11y, qa-sap, qa-mobile, qa-vp, qa-data, qa-api, qa-arch — topped up to 50 on 2026-12-11
- [x] it-meddev — Medical Device Software V&V Engineer — 2026-12-10 (40 → 53)
- [x] it-pay — Banking & Payments Tester — 2026-12-10 (40 → 52)
- [x] it-telecom — Telecom / Network Test Engineer — 2026-12-10 (40 → 52)
- [x] qa-uat — UAT Coordinator / Business Tester — 2026-12-10 (40 → 52)
- [x] it-csv — Computer System Validation (CSV/CSA) Engineer — 2026-12-10 (42 → 52)
- [x] qa-game — Game Tester / Game QA — 2026-12-10 (42 → 52)
- [x] ls-cpm — Clinical Project Manager / Clinical Ops Lead — 2026-12-01
- [x] ls-ctc — Clinical Trial Coordinator / Assistant — 2026-12-01
- [x] ls-cdm — Clinical Data Manager — 2026-12-01
- [x] it-ehr — Healthcare EHR Tester — 2026-12-01
- [x] it-embed — Automotive / Embedded Test Engineer — 2026-12-01
- [x] it-ins — Insurance Systems Tester (Guidewire) — 2026-12-01
- [x] ls-msl — Medical Science Liaison — 2026-11-24
- [x] ls-qc — QC Lab Analyst — 2026-11-24
- [x] ls-sales — Pharma Sales Rep / Key Account Manager — 2026-11-24
- [x] ls-sp — Statistical Programmer (SAS / R) — 2026-11-24
- [x] ls-val — Validation Engineer (Equipment, Process, Cleaning) — 2026-11-24
- [x] ls-bio — Biostatistician — 2026-11-24
- [x] sm-revops — Sales Operations / RevOps — 2026-11-22
- [x] sm-sdr — Sales Development Rep (SDR / BDR) — 2026-11-22
- [x] ls-hoq — Head of Quality / VP Quality — 2026-11-22
- [x] sec-pentest — Penetration Tester / Ethical Hacker — 2026-11-22
- [x] hr-hris — HRIS / People Systems Analyst — 2026-11-16
- [x] hr-ld — Learning & Development Manager — 2026-11-16
- [x] hr-payroll — Payroll Manager — 2026-11-16
- [x] hr-rec — Recruiter / Technical Recruiter — 2026-11-16
- [x] sm-content — Content & SEO Marketing Manager — 2026-11-16
- [x] sm-demandgen — Demand Generation Manager — 2026-11-16
- [x] en-env — Environmental Engineer — 2026-11-15
- [x] en-est — Construction Estimator — 2026-11-15
- [x] en-ind — Industrial Engineer — 2026-11-15
- [x] en-safety — Construction Safety / HSE Manager — 2026-11-15
- [x] en-super — Site Superintendent / Field Supervisor — 2026-11-15
- [x] hr-er — Employee Relations Manager — 2026-11-15
- [x] cs-pmo — Program Manager / PMO Lead — 2026-11-14
- [x] en-chem — Chemical / Process Engineer — 2026-11-14
- [x] hr-gen — HR Generalist — 2026-11-14
- [x] sm-pmm — Product Marketing Manager — 2026-11-14
- [x] lg-privacy — Privacy / Data Protection Officer — 2026-11-14
- [x] hw-test — Hardware Test Engineer — 2026-11-10
- [x] hw-si — Signal Integrity Engineer — 2026-11-10
- [x] hw-power — Power Electronics Engineer — 2026-11-10
- [x] hw-fw — Firmware Engineer — 2026-11-10
- [x] hw-pm — Hardware Product Manager — 2026-11-10
- [x] hw-design — Hardware Design Engineer — 2026-11-09
- [x] hw-pcb — PCB Layout Engineer — 2026-11-09
- [x] hw-fpga — FPGA Engineer — 2026-11-09
- [x] hw-asic — ASIC / Chip Design Engineer — 2026-11-09
- [x] hw-embed — Embedded Hardware Engineer — 2026-11-09
- [x] sm-se — Sales Engineer / Solutions Consultant — 2026-11-04
- [x] bk-credit — Credit Analyst / Credit Risk Analyst — 2026-11-04
- [x] bk-mortgage — Mortgage Loan Officer / Underwriter — 2026-11-04
- [x] bk-risk — Risk Manager (Enterprise / Financial) — 2026-11-04
- [x] cs-change — Change Management Consultant — 2026-11-04
- [x] bk-actuary — Actuary (Life / P&C / Health) — 2026-11-01
- [x] bk-agent — Insurance Agent / Broker — 2026-11-01
- [x] bk-pb — Personal Banker / Branch Manager — 2026-11-01
- [x] cs-strategy — Strategy / Business Analyst — 2026-11-01
- [x] lg-contracts — Contracts Manager / Commercial Counsel — 2026-11-01
- [x] lg-paralegal — Paralegal / Legal Assistant — 2026-11-01
- [x] ed-teacher — K-12 Teacher — 2026-10-29
- [x] ed-prof — Professor / Instructor — 2026-10-29
- [x] ed-principal — School Principal / Administrator — 2026-10-29
- [x] ed-counselor — School Counselor — 2026-10-29
- [x] ed-instrdesign — Instructional Designer — 2026-10-29
- [x] ed-sped — Special Education Teacher — 2026-10-29

## Next

> Note (2026-10-31): the older queue sections below (Finance/SCM/Healthcare/Tech `tc-*`,
> and the `gov`/`hosp`/`media` fields) are now largely **already built under different ids**
> — e.g. `fa-staff`≈`fa-acct`, `tc-ml`≈`da-ml`, `sc-warehouse`≈`sc-wh`, and every `gv-*`/`hs-*`/`md-*`
> item is live. Before building any of them, run the catalog/src novelty check and **skip
> semantic duplicates**. The **Fresh batch** below is verified not in the catalog as of 2026-10-31
> — prefer it.

> Note (2026-11-07): the entire older queue below (Finance Specialists II `fa-*`, Supply Chain
> Specialists II `sc-*`, Technology `tc-*`, and the `gov`/`hosp`/`media` fields) has been checked
> against the live catalog and is now **fully duplicated under other ids** (e.g. `fa-internal-audit`≈
> `fa-audit`, `fa-treasury`≈`fa-treas`, `fa-fpna`≈`fa-fpa`, `fa-controller`≈`fa-ctrl`, `sc-logistics`≈
> `sc-log`, `sc-quality-mfg`≈`sc-qual`, `sc-production`≈`sc-prod`, `sc-sourcing`≈`sc-cat`, `tc-platform`≈
> `cl-plat`, `tc-mobile-dev`≈`swe-mob`, `tc-dba`≈`inf-dba`, `tc-network`≈`inf-net`, `tc-scrum`≈`pd-sm`,
> `tc-tpm`≈ Technical Program/Project Manager). **Skip all of it** — build the Fresh batch (2026-11-07)
> below instead, which is verified NOT in the catalog.

### Fresh batch (added 2026-12-31) — in-demand real titles, good salaries across varied verticals; the clean buildable fresh queue had dropped to ~9 after this run's 6 new roles (sc-sqe, sm-mediaplanner, md-brandstrategist, hs-districtmgr, hs-cateringsales, trn-lastmile; sc-exportcompliance skipped as a duplicate of `ss-trade`), so this replenishes it with 20 more. Still run the catalog/src novelty check and skip any semantic duplicate before building.

Technology & Product (field `tech`) — cubes `sec` / `data`:
- [ ] sec-iam — Identity & Access Management (IAM) Engineer (SSO and SAML/OIDC/OAuth, provisioning and joiner-mover-leaver lifecycle, privileged access management, least privilege and Zero Trust, directory/IdP) — check vs `sec-appsec`/`inf-net`
- [ ] da-dataqual — Data Quality / Data Reliability Engineer (data contracts, validation tests and expectations, data observability and SLAs, anomaly detection, lineage and incident response) — check vs `da-gov`/`da-eng`

Finance & Accounting (field `fin`) — cubes `accops` / `finspec`:
- [ ] fa-creditmgr — Commercial Credit & Collections Manager (credit policy and limits, AR aging and DSO, bad-debt reserves, dunning and disputes, order-to-cash controls) — check vs `fa-ar`/`bk-credit`
- [ ] fs-equityresearch — Equity Research Associate (sell-side financial modeling, industry/company coverage, earnings and estimates, initiating coverage, buy/sell/hold ratings, Reg AC independence) — check vs `fin-valuation`

Banking & Insurance (field `bank`) — cube `bk-spec`:
- [ ] bk-claims — Insurance Claims Adjuster / Examiner (P&C) (FNOL, coverage analysis, investigation and estimating, reserves, settlement and negotiation, fraud referral, good-faith/unfair-claims-practices) — check vs `bk-agent`
- [ ] bk-aml — AML / BSA Investigator (transaction-monitoring alerts, SAR filing, KYC/CDD/EDD, sanctions screening, typologies and case narratives) — check vs the `bankins` AML/KYC roles

Healthcare & Allied Health (field `health`) — cube `health-clin`:
- [ ] hc-sterileproc — Sterile Processing Technician (SPD / CRCST) (decontamination, inspection and assembly of instrument sets, sterilization methods and autoclaves, tray tracking, sterility assurance and biological indicators) — check vs `hc-surgtech`
- [ ] hc-sleeptech — Sleep Technologist / Polysomnographer (PSG hookup and signals, sleep-stage and respiratory-event scoring, AHI, CPAP/BiPAP titration, patient safety) — check vs `hc-telemetry`

Engineering & Construction (field `eng`) — cube `en-spec`:
- [ ] en-fireprotection — Fire Protection Engineer (PE) (NFPA codes, suppression and alarm system design, egress and life safety, smoke control, hydraulic calcs, performance-based design) — check vs `tr-sprinklerfitter`/`en-mep`
- [ ] en-forensic — Forensic Engineer (structural/building failure investigation, root-cause analysis, site documentation, expert reports and testimony, standard of care) — check vs `en-struct`

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [ ] tr-millwright — Millwright (industrial machinery installation, precision and laser shaft alignment, rigging and leveling, bearings/couplings/gearboxes, vibration and setup) — check vs `tr-indelectrician`
- [ ] tr-craneop — Mobile Crane Operator (NCCCO) (load charts and capacity, setup and outriggers, rigging and signals, ground conditions and hazards, lift planning) — check vs `tr-rigger`

Government & Public Sector (field `gov`) — cube `gov-core`:
- [ ] gv-budget — Government Budget Analyst (the appropriations/budget cycle, fund accounting, baseline and forecasting, program and performance budgeting, legislative/fiscal-note analysis) — check vs `fa-fpna`/`gv-admin`
- [ ] gv-contractspecialist — Federal Contract Specialist (1102) (FAR/DFARS acquisition, acquisition planning, source selection, contract types, CORs and administration, modifications/closeout) — check vs `gv-procurement`

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [ ] hs-dosm — Hotel Director of Sales & Marketing (group and transient segments, leading the sales team to quota, RFPs and group blocks, revenue partnership, RevPAR index/market share) — check vs `hs-revmgr`/`hs-cateringsales`
- [ ] hs-regionalpropmgr — Regional / Multi-Site Property Manager (multifamily) (portfolio occupancy and NOI, leasing and marketing, on-site manager oversight, capital projects, owner reporting) — check vs `hs-property`/`hs-reassetmgr`

Media, Creative & Communications (field `media`) — cube `media-core`:
- [ ] md-3dartist — 3D Artist / Modeler (modeling, UVs and texturing, lighting and rendering, the production pipeline for games/film/product viz, tools like Blender/Maya/ZBrush) — check vs `md-motion`
- [ ] md-servicedesigner — Service Designer (end-to-end journey and experience design, service blueprints, front/backstage and touchpoints, co-design and research, cross-functional orchestration) — check vs `md-ux`/`sm-cx`

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core`:
- [ ] trn-rampops — Airport Ground / Ramp Operations Manager (aircraft turnaround, below-wing and GSE, ramp safety and FOD, on-time departures, de-icing, baggage handling) — check vs `trn-portops`
- [ ] trn-intermodal — Intermodal / Rail Yard Operations Manager (container and trailer lifts, yard and ramp throughput, drayage and gate, train building, cutoffs and dwell) — check vs `trn-portops`

### Fresh batch (added 2026-12-28) — in-demand real titles, good salaries across varied verticals; the clean buildable fresh queue had dropped to ~9 after this run's 6 new roles (gv-publicworks, gv-transitplanner, gv-housing, hs-reassetmgr, hs-fitnessdir, md-contentstrat), so this replenishes it. Each checked against the live catalog's 581 titles as of 2026-12-28; still run the catalog/src novelty check and skip any semantic duplicate before building.

Technology & Product (field `tech`) — cubes `swe` / `sec` / `data`:
- [x] tc-mainframe — Mainframe / COBOL Modernization Engineer — 2026-12-29 (built, 14 q — placed in `swe` cube; see Done)
- [x] tc-threatintel — Cyber Threat Intelligence Analyst — 2026-12-29 (built, 14 q — placed in `sec` cube; distinct from `sec-soc` triage and `sec-ir` response — adversary-focused intelligence; see Done)
- [x] tc-devsecops — DevSecOps Engineer — 2026-12-29 (built, 14 q — placed in `sec` cube; distinct from `sec-appsec` code-focused security — pipeline/automation focus; see Done)
- [x] da-datasteward — Data Steward — 2026-12-29 SKIPPED: semantic duplicate of existing `da-gov` "Data Governance / Data Management Analyst", whose blurb already covers stewardship, business glossary, data quality, metadata and lineage; too close to build as a distinct bank

Finance & Accounting (field `fin`) — cube `finspec` / `accops`:
- [x] fin-trustofficer — Trust Officer / Trust Administrator — 2026-12-29 (built, 14 q — placed in `finspec` cube; see Done)
- [x] fin-valuation — Business Valuation Analyst — 2026-12-29 (built, 14 q — placed in `finspec` cube; distinct from `hs-appraiser` real-estate appraisal — business/equity valuation; see Done)

Banking & Insurance (field `bank`) — cube `bk-spec`:
- [x] bk-subrogation — Subrogation Analyst / Specialist — 2026-12-29 (built, 14 q — placed in `bk-spec` cube; see Done)
- [x] bk-reinsurance — Reinsurance Analyst / Underwriter — 2026-12-30 (built, 14 q — placed in `bk-spec` cube; see Done)

Healthcare & Allied Health (field `health`) — cube `health-clin` / `hcare`:
- [x] hc-patientfinancial — Patient Financial Counselor / Financial Navigator — 2026-12-30 (built, 14 q — placed in `hcare` cube; distinct from `hc-patientaccess` front-door registration/eligibility — the empathetic cost-and-ability-to-pay financial counseling role; see Done)
- [x] hc-clinpharm — Clinical Pharmacist — 2026-12-30 (built, 13 q — placed in `health-clin` cube; distinct from `hc-pharmacist` retail/dispensing — inpatient, team-embedded clinical pharmacy; see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-hazmat — Hazardous Materials / Hazmat Response Technician — 2026-12-30 (built, 13 q — placed in `trades-core` cube; see Done)
- [x] tr-calibration — Calibration / Metrology Technician — 2026-12-30 (built, 13 q — placed in `trades-core` cube; see Done)
- [x] tr-fieldservice — Field Service Technician — 2026-12-30 (built, 12 q — placed in `trades-core` cube; distinct from `hc-bmet` biomedical-device tech — general industrial/commercial equipment field service; see Done)

Supply Chain & Manufacturing (field `scm`) — cube `scmspec` / `mfg`:
- [x] sc-sqe — Supplier Quality Engineer (SQE) — 2026-12-31 (built, 14 q — placed in `mfg` cube, field `scm`; distinct from `sc-qual` internal/QMS quality engineer — outward-facing supplier quality; see Done)
- [x] sc-exportcompliance — Export / Trade Compliance Specialist — 2026-12-31 SKIPPED: semantic duplicate of existing `ss-trade` "Trade Compliance Manager" (HTS classification, valuation, origin, tariffs, EAR/ITAR, sanctions) in the `scmspec` cube — same ITAR/EAR/ECCN/HTS/origin/screening scope; too close to build as a distinct bank

Sales & Marketing (field `sales`) — cube `sm-spec`:
- [x] sm-mediaplanner — Media Planner / Buyer — 2026-12-31 (built, 14 q — placed in `sm-spec` cube, field `sales`; distinct from `sm-ppc` auction-only digital — cross-channel planning/buying and negotiation; see Done)

Media, Creative & Communications (field `media`) — cube `media-core`:
- [x] md-brandstrategist — Brand Strategist — 2026-12-31 (built, 13 q — placed in `media-core` cube, field `media`; distinct from `sm-brand` brand manager and `sm-pmm` product marketer — upstream insight/positioning/architecture/naming/brief; see Done)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-districtmgr — District / Multi-Unit Retail Manager — 2026-12-31 (built, 12 q — placed in `hosp-core` cube, field `hosp`; distinct from `hs-retail` single-store manager — leading multiple stores through their managers; see Done)
- [x] hs-cateringsales — Catering Sales Manager — 2026-12-31 (built, 13 q — placed in `hosp-core` cube, field `hosp`; distinct from `hs-event` event planner and `hs-banquet` floor execution — the quota-carrying sales/booking role that hands off a BEO to ops; see Done)

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core`:
- [x] trn-lastmile — Last-Mile Delivery Operations Manager — 2026-12-31 (built, 12 q — placed in `trans-core` cube, field `trans`; the final depot-to-door leg — density, DSP/gig workforce, service/cost KPIs, failed deliveries, peak, safety; see Done)

### Fresh batch (added 2026-12-25) — in-demand real titles, good salaries across varied verticals; the clean buildable fresh queue had dropped to ~7 after this run's 6 new roles, so this replenishes it. Run the catalog/src novelty check and skip any semantic duplicate before building.

Technology & Product (field `tech`) — cubes `swe` / `hw` / `data`:
- [x] tc-embeddedlinux — Embedded Linux / BSP Engineer — 2026-12-26 (built, 14 q — placed in `swe` cube; distinct from `hw-fw` bare-metal firmware and `hw-embed` hardware — higher-level systems software: boot chain, device tree, kernel config, drivers, Yocto/Buildroot, flash — see Done)
- [x] da-streaming — Streaming / Real-Time Data Engineer — 2026-12-26 (built, 14 q — placed in `data` cube; distinct from `da-eng` general/batch data engineering — unbounded-data focus: Kafka, Flink vs Spark, delivery semantics, event-time windowing/watermarks, state/checkpointing — see Done)

Healthcare & Allied Health (field `health`) — cube `health-clin` / `hcare`:
- [x] hc-echosono — Echocardiographer / Cardiac Sonographer — 2026-12-26 (built, 14 q — placed in `health-clin` cube; distinct from `hc-sono` general sonographer — cardiac-specific: modes, views, EF by Simpson's, valve/continuity equation, strain, stress echo, TEE assist — see Done)
- [x] hc-ivtherapy — Infusion / IV Therapy Nurse — 2026-12-26 (built, 14 q — placed in `health-clin` cube; distinct from `hc-rn` staff nurse — vascular-access/infusion specialty: access types, CLABSI prevention, extravasation, reactions, pumps, compatibility, home infusion — see Done)
- [x] hc-surgsched — Surgery Scheduler / OR Coordinator — 2026-12-26 (built, 14 q — placed in `hcare` cube; the coordination-hub admin role: case posting/laterality, block/utilization, preference cards, authorizations, equipment/implants/vendors, add-ons/conflicts, cross-team communication — see Done)

Finance & Accounting (field `fin`) — cubes `finspec` / `accops`:
- [x] fs-tradingops — Investment / Trading Operations Analyst — 2026-12-26 (built, 14 q — placed in `finspec` cube; distinct from `fin-wealthops` client/brokerage ops — institutional post-trade: lifecycle, confirm/affirm, T+1 settlement, breaks/fails, corporate actions, derivatives/collateral, controls — see Done)
- [x] fa-indirecttax — Indirect / Sales & Use Tax Analyst (nexus and economic nexus post-Wayfair, taxability determinations, exemption certificates, multistate returns and filings, audits, use-tax accrual, tax engines like Avalara/Vertex) — check vs `fa-tax` — 2026-12-27 (built, 14 q — see Done)

Engineering & Construction (field `eng`) — cube `en-spec` / `engcore`:
- [x] en-powersystems — Power Systems Engineer (load flow and short-circuit studies, protection coordination and relaying, arc-flash studies, grid interconnection, transformers and switchgear, ETAP/SKM, NERC/IEEE standards) — check vs `en-elec` — 2026-12-27 (built, 14 q — see Done)
- [x] en-hydrology — Water Resources / Hydrology & Hydraulics Engineer (stormwater design, floodplain and FEMA mapping, H&H modeling (HEC-RAS/HEC-HMS), detention/retention, culvert and channel design, green infrastructure, NPDES/MS4) — check vs `en-water`/`en-civil` — 2026-12-27 (built, 14 q — see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-wellpump — Water Well Driller / Pump Installer (drilling methods, well construction and grouting, aquifers and yield, submersible and jet pumps, pressure tanks and controls, water testing, well codes and setbacks) — 2026-12-27 (built, 14 q — see Done)
- [x] tr-hydraulics — Hydraulic / Fluid Power Technician (pumps/valves/actuators/cylinders, reading hydraulic schematics (ISO symbols), pressure/flow diagnosis, contamination control and filtration, seals and hoses, troubleshooting, safety with stored energy) — 2026-12-27 (built, 14 q — see Done)
- [x] tr-commrefrig — Commercial Refrigeration Technician (refrigeration cycle, supermarket racks and walk-ins/reach-ins, superheat/subcooling and charging, EPA 608, compressors and metering devices, defrost, leak detection, controls) — check vs `tr-hvac` — 2026-12-27 (built, 14 q — see Done)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-publicworks — Public Works Director / Manager (infrastructure operations — roads/water/sewer/fleet, capital improvement programs, budgets, crews, procurement, emergency response, regulatory compliance) — check vs `gv-admin` — 2026-12-28 (built, 14 q — see Done)
- [x] gv-transitplanner — Transit / Transportation Planner (service and network planning, ridership analysis and modeling, GTFS, Title VI equity, NEPA, public engagement, grants (FTA), multimodal and complete streets) — check vs `en-transport`/`gv-planner` — 2026-12-28 (built, 14 q — see Done)
- [x] gv-housing — Affordable Housing / HUD Program Specialist (HUD programs (Section 8/HCV, CDBG, HOME, LIHTC basics), eligibility and income certification, compliance and inspections (HQS/NSPIRE), fair housing, waitlists, landlord relations) — 2026-12-28 (built, 14 q — see Done)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-reassetmgr — Real Estate Asset Manager (portfolio NOI and value optimization, business plans and hold/sell, leasing oversight, capital projects, budgets and reforecasts, lender/investor reporting, dispositions and refinancing) — check vs `hs-property`/`fin-reanalyst` — 2026-12-28 (built, 14 q — see Done)
- [x] hs-fitnessdir — Fitness / Health Club General Manager (membership sales and retention, group/personal-training programming, staff and trainers, facility and equipment, safety and liability, P&L, member experience) — 2026-12-28 (built, 14 q — see Done)

Media, Creative & Communications (field `media`) — cube `media-core`:
- [x] md-contentstrat — Content Strategist (content audits and gap analysis, voice and messaging frameworks, content modeling and taxonomy, editorial governance and workflows, SEO alignment, measurement) — check vs `sm-content`/`md-techwriter` — 2026-12-28 (built, 14 q — see Done)
- [ ] md-proposalmgr — Proposal / Bid Manager (RFP/RFI response management, capture planning, win themes and compliance matrices, orchestrating SMEs to deadline, color-team reviews, content library, government and commercial bids)

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core`:
- [ ] trn-railsignal — Railroad Signal Maintainer / Signal Technician (wayside signals and interlockings, track circuits and grade-crossing warning systems, relays and PLC-based vital logic, testing and FRA signal rules, troubleshooting, PTC components) — check vs `tl-rail`

### Fresh batch (added 2026-12-21) — in-demand real titles, good salaries across varied verticals; the clean buildable fresh queue was down to ~12 after this run's 6 new roles, so this replenishes it. Run the catalog/src novelty check and skip any semantic duplicate before building.

Technology & Product (field `tech`) — cube `sec`:
- [x] sec-detection — Detection & Response Engineer — 2026-12-22 (built, 14 q — placed in `sec` cube; distinct from `sec-soc` triage and `sec-ir` response — see Done)

Healthcare & Allied Health (field `health`) — cube `health-clin` / `hcare`:
- [x] hc-pct — Patient Care Technician / CNA — 2026-12-22 (built, 14 q — placed in `health-clin` cube; distinct from `hc-ma` outpatient rooming — see Done)
- [x] hc-wound — Wound, Ostomy & Continence (WOC) Nurse — 2026-12-22 (built, 14 q — placed in `health-clin` cube; distinct from `hc-rn` staff nurse — see Done)
- [x] hc-endotech — Endoscopy / GI Technician — 2026-12-22 (built, 14 q — placed in `health-clin` cube; distinct from `hc-surgtech` scrub tech — see Done)
- [x] hc-optician — Optician / Dispensing Optician — 2026-12-22 (built, 14 q — placed in `health-clin` cube; distinct from `hc-optometrist` doctor and `hc-ophthalmic` tech — see Done)

Finance & Accounting (field `fin`) — cube `accops` / `finspec`:
- [x] fa-propertyaccountant — Property / Real Estate Accountant — 2026-12-22 (built, 14 q — placed in `accops` cube; distinct from `fa-acct` general accountant — see Done)
- [x] fin-wealthops — Wealth Management / Brokerage Operations Specialist — 2026-12-23 (built, 14 q — placed in `finspec` cube; distinct from `bk-advisor` advisory and `fs-fund` NAV fund accounting — see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-genset — Standby / Backup Generator Technician — 2026-12-23 (built, 14 q — placed in `trades-core` cube; distinct from `tr-diesel` engines and `tr-indelectrician` — standby power focus: ATS, load banking, controllers, NFPA 110 — see Done)
- [x] tr-cabinetmaker — Cabinetmaker / Architectural Millwork — 2026-12-23 (built, 14 q — placed in `trades-core` cube; distinct from `tr-carpenter` framing/finish — shop fabrication, casework, veneer, CNC — see Done)
- [x] tr-firealarm — Fire Alarm Technician — 2026-12-23 (built, 14 q — placed in `trades-core` cube; distinct from `tr-lowvolt` structured cabling and `tr-sprinklerfitter` water-based suppression — see Done)
- [x] tr-smallengine — Small Engine / Outdoor Power Equipment Mechanic — 2026-12-23 (built, 14 q — placed in `trades-core` cube; distinct from `tr-auto` automotive — see Done)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-eligibility — Eligibility Specialist / Benefits Caseworker — 2026-12-24 (built, 14 q — placed in `gov-core` cube; distinct from `gv-social` casework/counseling — rules-based benefits determination — see Done)
- [x] gv-vitalrecords — Vital Records Registrar / Deputy Clerk — 2026-12-24 (built, 14 q — placed in `gov-core` cube; distinct from `gv-clerk` court/admin — legal life-event record stewardship — see Done)
- [x] gv-weights — Weights & Measures Inspector — 2026-12-24 (built, 14 q — placed in `gov-core` cube; distinct from `gv-inspector` building codes — commercial-measurement enforcement — see Done)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-camanager — Community Association / HOA Manager (CAM) — 2026-12-24 (built, 14 q — placed in `hosp-core` cube; distinct from `hs-property` rental property management — board-governed association management — see Done)
- [x] hs-visualmerch — Visual Merchandising Manager — 2026-12-24 (built, 14 q — placed in `hosp-core` cube; distinct from `hs-merchandiser` buyer — in-store product presentation to drive sales — see Done)

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core`:
- [x] trn-customsbroker — Licensed Customs Broker — 2026-12-24 (built, 15 q — placed in `trans-core` cube; distinct from `gv-cbp` enforcement officer — the licensed trade-compliance intermediary who files CBP entries — see Done)
- [x] trn-dotsafety — DOT / Fleet Safety & Compliance Manager — 2026-12-25 (built, 14 q — placed in `trans-core` cube; distinct from `tl-fleet` broad fleet operations — FMCSA regulatory compliance focus: CSA/SMS BASICs, HOS/ELDs, DQFs, DOT drug & alcohol + Clearinghouse, inspections/maintenance and OOS, CDL/medical, post-accident and crash register, audit/safety-rating readiness, safety culture and metrics — see Done)

Education & Training (field `edu`) — cube `edu-core`:
- [x] ed-earlychild — Early Childhood Educator / Preschool Teacher — 2026-12-23 (built, 14 q — placed in `edu-core` cube (field was under 12 roles); distinct from `ed-teacher` K-12 — birth-to-five DAP and play-based learning — see Done)

Media, Creative & Communications (field `media`) — cube `media-core`:
- [x] md-techwriter — Technical Writer / Documentation Specialist — 2026-12-25 (built, 14 q — placed in `media-core` cube; distinct from `md-copywriter` copy/voice/SEO generalist — pure technical documentation: audience analysis, task-based/minimalist writing, information architecture, DITA/structured authoring, docs-as-code (Markdown/Git/CI), API docs (OpenAPI), SME extraction, style guides/glossaries, single-sourcing, docs-quality metrics, release notes/versioning — see Done)

### Fresh batch (added 2026-12-17) — in-demand real titles, good salaries across varied verticals; the clean buildable fresh queue had dropped to ~10 after this run's 6 new roles, so this replenishes it. Run the catalog/src novelty check and skip any semantic duplicate before building.

Technology & Product (field `tech`) — cubes `cloud` / `prod` / `data`:
- [x] tc-finops — Cloud FinOps / Cloud Cost Engineer — 2026-12-19 (built, 51 q — placed in `cloud` cube; distinct from `cl-plat`/`da-analyst` — see Done)
- [x] tc-aigov — AI Governance / Responsible AI Lead — 2026-12-20 (built, 43 q — placed in `data`; distinct from `sec-aisec`/`da-gov` — see Done)

Healthcare & Allied Health (field `health`) — cube `health-clin`:
- [x] hc-orthotech — Orthopedic Technologist / Cast Technician — 2026-12-19 (built, 52 q — placed in `health-clin` cube — see Done)
- [x] hc-hyperbaric — Hyperbaric Technologist — 2026-12-20 (built, 33 q — placed in `health-clin`, distinct from `hc-rt` — see Done)
- [x] hc-navigator — Patient Navigator / Oncology Nurse Navigator — 2026-12-20 (built, 27 q — placed in `health-clin`, distinct from `hc-casemgr` — see Done)
- [x] hc-interpreter — Medical Interpreter — 2026-12-20 (built, 30 q — placed in `health-clin` — see Done)

Finance & Accounting (field `fin`) — cubes `accops` / `finspec`:
- [x] fa-transferpricing — Transfer Pricing Analyst — 2026-12-19 (built, 52 q — placed in `finspec` cube; distinct from `fa-tax` — see Done)
- [x] fa-ir — Investor Relations Analyst — skipped: semantic duplicate of existing `fs-ir` "Investor Relations Manager / Director" (earnings process, Reg FD, guidance, targeting, equity story), confirmed 2026-12-21

Engineering & Construction (field `eng`) — cube `en-spec` / `engcore`:
- [x] en-facade — Facade / Building Envelope Engineer — 2026-12-19 (built, 52 q — placed in `en-spec` cube; distinct from `en-mep` — see Done)
- [x] en-tunnel — Tunnel / Underground Engineer — 2026-12-21 (built, 27 q — placed in `en-spec` cube; distinct from `en-geotech` — see Done)
- [x] en-pavement — Pavement / Materials Engineer — 2026-12-21 (built, 27 q — placed in `en-spec` cube — see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-autobody — Auto Body / Collision Repair Technician — 2026-12-19 (built, 52 q — placed in `trades-core` cube — see Done)
- [x] tr-wwoperator — Water / Wastewater Treatment Plant Operator — 2026-12-21 (built, 21 q — placed in `trades-core` cube; distinct from `en-water` engineer — see Done)
- [x] tr-indelectrician — Industrial Electrician — 2026-12-21 (built, 23 q — placed in `trades-core` cube; distinct from `tr-instrument` I&C tech and `tr-electrician` — see Done)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-cbp — Customs & Border Protection Officer — 2026-12-19 (built, 52 q — placed in `gov-core` cube — see Done)
- [x] gv-phnurse — Public Health Nurse — 2026-12-21 (built, 20 q — placed in `gov-core` cube; distinct from `gv-epi` epidemiologist and `hc-rn` staff nurse — see Done)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-banquet — Banquet / Catering Operations Manager — 2026-12-25 (built, 14 q — placed in `hosp-core` cube; distinct from `hs-event` event planning/sales and `hs-fnb` multi-outlet F&B P&L — the floor-execution role: BEOs, room sets within fire-code capacity, guarantee counts/oversets and billing guarantee-or-actual, service styles (plated/buffet/French/Russian/stations), staffing/captains, pacing with the kitchen, allergens, final invoice, responsible alcohol/dram-shop, room turns, real-time recovery — see Done)
- [x] hs-themepark — Theme Park / Attractions Operations Manager — 2026-12-21 (built, 18 q — placed in `hosp-core` cube — see Done)

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core`:
- [x] trn-atc — Air Traffic Controller — 2026-12-25 — skipped: direct duplicate of the existing `tl-atc` "Air Traffic Controller" already live in the `trans-core` cube (separation, phraseology, traffic flow, emergencies, situational awareness under pressure), confirmed 2026-12-25
- [x] trn-railconductor — Railroad Conductor / Locomotive Engineer — skipped: semantic duplicate of existing `tl-rail` "Railroad Conductor / Engineer" (operations, signals, safety rules, switching), confirmed 2026-12-21

### Fresh batch (added 2026-12-12) — in-demand real titles, good salaries across varied verticals; run the catalog/src novelty check and skip any semantic duplicate before building (the clean buildable queue had dropped to 0 after this run's new roles, so this replenishes it)

Technology & Product (field `tech`) — cubes `swe` / `cloud` / `sec`:
- [x] tc-blockchain — Blockchain / Smart Contract Engineer — 2026-12-13 (built — placed in `swe`: Solidity/EVM, consensus PoW/PoS, gas/storage, key management, security (reentrancy etc.) and audits, oracles/flash-loans, token standards, L2 scaling, honest use cases — see Done)
- [x] tc-devex — Developer Experience / Platform DevEx Engineer — 2026-12-14 (built — placed in `swe` — see Done)

Healthcare & Allied Health (field `health`) — cubes `health-clin` / `hcare`:
- [x] hc-ophthalmic — Ophthalmic Technician / Technologist — 2026-12-13 (built — placed in `health-clin`: visual acuity/pinhole, tonometry/IOP, refraction/lensometry, pupils/RAPD, OCT and visual fields, diagnostic drops, infection control, patient care, scope within the eye-care team — see Done)
- [x] hc-patientaccess — Patient Access / Registration Specialist — 2026-12-14 (built — placed in `hcare` — see Done)
- [x] hc-mammography — Mammography Technologist — 2026-12-14 (built — placed in `health-clin`, distinct from `hc-radtech` — see Done)
- [x] hc-lactation — Lactation Consultant / IBCLC — 2026-12-14 (built — placed in `health-clin` — see Done)

Finance & Accounting (field `fin`) — cube `accops`:
- [x] fa-lease — Lease Accountant (ASC 842) — 2026-12-13 (built — placed in `accops`: ASC 842 principle, finance vs operating classification, ROU asset/liability measurement and discount rate, lease term judgment, ongoing entries, modifications/remeasurement, short-term and embedded leases, disclosures, systems/controls — see Done)
- [x] fa-fixedasset — Fixed Asset Accountant — 2026-12-14 (built — placed in `accops` — see Done)

Engineering & Construction (field `eng`) — cube `engcore` / `en-spec`:
- [x] en-mining — Mining Engineer — 2026-12-13 (built — placed in `engcore`: surface vs underground, mine planning/sequencing, ground control/rock mechanics, ventilation, drill-and-blast, haulage economics, resources vs reserves and cutoff grade, MSHA safety, environment/reclamation, project economics — see Done)
- [x] en-corrosion — Corrosion Engineer — 2026-12-14 (built — placed in `en-spec` — see Done)
- [x] en-acoustical — Acoustical Engineer — 2026-12-15 (built — placed in `en-spec` — see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-rigger — Rigger / Signal Person — 2026-12-15 (built — placed in `trades-core` — see Done)
- [x] tr-drywall — Drywall Finisher / Taper — 2026-12-15 (built — placed in `trades-core` — see Done)
- [x] tr-floorlayer — Floor Covering Installer — 2026-12-15 (built — placed in `trades-core`, distinct from `tr-tilesetter` (resilient/carpet/wood vs ceramic/stone) — see Done)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-elections — Elections Administrator / Clerk — 2026-12-13 (built — placed in `gov-core`: nonpartisan administration, voter rolls/NVRA, chain of custody, poll-worker training, physical/cyber security and paper records, mail-ballot verification, accessibility, canvass/certification, risk-limiting audits, public trust — see Done)
- [x] gv-animalcontrol — Animal Control Officer — 2026-12-15 (built — placed in `gov-core` — see Done)
- [x] gv-foia — Public Records / FOIA Officer — 2026-12-15 (built — placed in `gov-core` — see Done)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-pastry — Pastry Chef / Baker — 2026-12-16 (built — placed in `hosp-core`, distinct from `hs-chef` executive/savory — see Done)
- [x] hs-golfpro — Golf Professional / Director of Golf — 2026-12-16 (built — placed in `hosp-core`, distinct from `hs-clubmgr` club GM — see Done)

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core`:
- [x] trn-portops — Port / Terminal Operations Manager — 2026-12-13 (built — placed in `trans-core`: berth/stowage planning, container yard and stacking/rehandles, crane and gate throughput and bottlenecks, TOS, longshore labor, safety, drayage/truck turn times, dwell/productivity metrics, disruption and congestion handling — see Done)

### Fresh batch (added 2026-12-14) — in-demand real titles, good salaries across varied verticals; the clean buildable fresh queue had dropped below 12, so this replenishes it. Run the catalog/src novelty check and skip any semantic duplicate before building.

Healthcare & Allied Health (field `health`) — cubes `health-clin` / `hcare`:
- [x] hc-orthotist — Orthotist / Prosthetist (O&P) — 2026-12-16 (built — placed in `health-clin` — see Done)
- [x] hc-dosimetrist — Medical Dosimetrist — 2026-12-16 (built — placed in `health-clin`, distinct from `hc-radther` delivery — see Done)
- [x] hc-childlife — Child Life Specialist — 2026-12-16 (built — placed in `health-clin` — see Done)
- [x] hc-anesthtech — Anesthesia Technician — 2026-12-16 (built — placed in `health-clin`, distinct from `hc-crna` provider — see Done)
- [x] hc-telemetry — Telemetry / Cardiac Monitor Technician — 2026-12-17 (built, 52 q — placed in `health-clin` — see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-locksmith — Locksmith / Access Hardware Technician — 2026-12-17 (built, 52 q — placed in `trades-core` — see Done)
- [x] tr-appliance — Appliance Repair Technician — 2026-12-25 (built, 14 q — placed in `trades-core` cube — diagnostic method, multimeter testing (continuity/resistance/voltage), refrigerators (defrost/fans/controls and EPA 608 sealed-system limits), dryer no-heat/thermal-fuse and clogged-vent fire risk, washer drain/spin, dishwasher, gas safety/CO, microwave HV-capacitor discharge, schematics, honest repair-vs-replace, in-home service — see Done)
- [x] tr-poolspa — Pool & Spa Service Technician — 2026-12-25 (built, 14 q — placed in `trades-core` cube — water chemistry (pH, free/combined/total chlorine and breakpoint, total alkalinity, calcium hardness, CYA stabilizer) and the Langelier index, sanitizing/shocking, circulation/filtration (sand/cartridge/DE, turnover, filter pressure), pumps/motors, green/cloudy-water fix, chemical safety (never mix chlorine+acid), VGB drain-entrapment safety and CPO, salt chlorine generators — see Done)
- [x] tr-septic — Septic System Installer / Service Technician — 2026-12-25 (built, 14 q — placed in `trades-core` cube — how the tank + soil drainfield treat waste, soil evaluation/perc tests, components (baffles/tees, effluent filter, d-box, pump/dosing, laterals), alternative systems (mound/ATU/pressure dosing), pumping intervals, inspection, backup/surfacing-effluent diagnosis, why drainfields fail (biomat/overload/compaction), the additive myth, confined-space/H2S safety (never enter a tank), permits/setbacks/codes, honest homeowner guidance — see Done)
- [ ] tr-garagedoor — Garage Door Installer / Technician (springs and torsion safety, openers, tracks/rollers, balancing, repair, safety hazards)

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core`:
- [x] trn-aircraftdispatch — Aircraft Dispatcher (Part 121) — 2026-12-17 (built, 50 q — placed in `trans-core`, distinct from `tl-dispatch` trucking — see Done)
- [ ] trn-drone — Commercial Drone / UAS Pilot (Part 107, airspace, weather, mission planning, payload/sensors, maintenance, data capture)
- [ ] trn-marinesurvey — Marine Surveyor (hull/machinery survey, condition and valuation, damage/claims, standards, report writing)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-911 — 911 Dispatcher / Emergency Telecommunicator — 2026-12-17 (built, 51 q — placed in `gov-core`, distinct from `gv-emergency` emergency management — see Done)
- [ ] gv-parkranger — Park Ranger / Conservation Officer (visitor safety and education, resource protection, enforcement, search and rescue, interpretation)
- [ ] gv-librarian — Public Librarian (reference and readers' advisory, collection development, programming, information literacy, intellectual freedom, community)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-sommelier — Sommelier / Beverage Manager — 2026-12-17 (built, 51 q — placed in `hosp-core`, distinct from `hs-fnb` multi-outlet P&L — see Done)
- [ ] hs-cruisedirector — Cruise Director / Shipboard Entertainment Manager (guest experience, programming, staff, announcements, safety, logistics)

Engineering & Construction (field `eng`) — cube `en-spec` / `engcore`:
- [x] en-lighting — Lighting Designer / Illumination Engineer — 2026-12-17 (built, 51 q — placed in `en-spec` — see Done)
- [ ] en-elevatordesign — Vertical Transportation (Elevator) Consultant (traffic analysis, code A17.1/ASME, modernization, specs, due diligence) — check vs `tr-elevator`

### Fresh batch (added 2026-11-29) — in-demand real titles, good salaries across varied verticals; run the catalog/src novelty check and skip any semantic duplicate before building

Technology & Product (field `tech`) — cubes `prod` / `swe`:
- [x] pd-prodops — Product Operations Manager — 2026-11-30 (built — distinct from `pd-pmo` delivery/PMO and `cs-ops` general ops: three ProductOps pillars (process, tooling, insights), planning cadence, VoC synthesis, launch tiering, influence without authority — see Done)
- [x] sm-tam — Technical Account Manager — 2026-11-30 (built — distinct from `sm-csm` commercial CS and `sm-am` account mgmt: post-sales technical ownership, escalation management, adoption, health, renewals/expansion, multi-threading — see Done)
- [x] tc-localization — Localization / Globalization Manager — 2026-11-30 (built — distinct from `md-copywriter`: i18n vs l10n, TMS, translation memory/glossaries, in-context QA, MT/MTPE, vendor management, cultural adaptation — see Done)

Healthcare & Allied Health (field `health`) — cubes `hcare` / `health-clin`:
- [x] hc-him — Health Information Manager / HIM Director — 2026-11-30 (built — distinct from `hc-coder`/`hc-cdi` coding roles: record integrity/governance, HIPAA Privacy/Security, release of info, breach response, retention/destruction, EHR/interoperability — see Done)
- [x] hc-admin — Healthcare Administrator / Hospital Administrator — 2026-11-30 (built — distinct from `hc-practice-mgr` small-practice ops: hospital/service-line operations, budgets and reimbursement, value-based care, Joint Commission/CMS/EMTALA, patient flow, mission vs margin — see Done)

Sales & Marketing (field `sales`) — cube `sm-spec`:
- [x] sm-ppc — Paid Media / PPC Manager — 2026-11-30 (built — distinct from `sm-demandgen`/`sm-growth`: Google/Meta auction and Quality Score, match types/negatives, smart bidding, CPC/CPA/ROAS, creative testing, attribution/incrementality, budget allocation — see Done)
- [x] sm-influencer — Influencer Marketing Manager — 2026-12-02 (built — distinct from `sm-affiliate` performance/commission and `sm-community` owned community: creator sourcing/vetting, briefs vs scripts, FTC disclosure, whitelisting/usage rights, micro vs macro, EMV honesty, measurement — see Done)
- [x] sm-mktanalyst — Marketing Analyst — 2026-12-02 (built — distinct from `da-analyst` general analytics and `sm-mktops` ops: CAC/LTV, attribution models and incrementality, MMM, A/B test readout, dashboards, SQL for marketing — see Done)

HR & People (field `hr`) — cube `hr-ops`:
- [x] hr-talentmgmt — Talent Management / Succession Planning Manager — 2026-12-02 (built — distinct from `hr-ta` recruiting and `hr-od` org development: 9-box, succession coverage/readiness tiers, HiPo identification and bias, calibration, 70-20-10 development, metrics — see Done)
- [x] hr-dei — Diversity, Equity & Inclusion (DEI) Manager — 2026-12-02 (built — strategy/90-day diagnosis, representation vs inclusion metrics, bias-reduced hiring, EEO legal guardrails, ERGs, pay equity, honest view of bias training; evenhanded and legally grounded — see Done)

Engineering & Construction (field `eng`) — cube `en-spec` / `engcore`:
- [x] en-bim — BIM Manager / Coordinator — 2026-12-02 (built — BIM as process, LOD scale, clash detection/types, BEP, Revit model quality, shared coordinates, 4D/5D, CDE, IFC federation, coordination people-skills — see Done)
- [x] en-surveyor — Land Surveyor / Survey Manager — 2026-12-02 (built — survey types/ALTA, GNSS/RTK vs total station, datums/coordinate systems, boundary evidence hierarchy, legal descriptions, traverse closure, monuments, licensure, field safety — see Done)
- [x] en-commissioning — Commissioning Engineer (Cx) — 2026-12-03 (built — distinct from `en-mep` design: Cx process/ASHRAE Guideline 0, OPR/BOD, functional performance testing, BAS sequences, prefunctional checklists, LEED fundamental/enhanced Cx, retro-/re-Cx, systems manual — see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-sprinklerfitter — Fire Sprinkler Fitter — 2026-12-03 (built — distinct from `tr-plumber`/`en-fire`: NFPA 13/13R/13D, wet/dry/preaction/deluge, hydraulics, pipe joining/hanging, seismic bracing, hydrostatic testing, impairments — see Done)
- [x] tr-mason — Mason / Bricklayer — 2026-12-03 (built — brick/block/stone, mortar M-S-N-O, leads/coursing, bond, reinforcement/ties, moisture/flashing, joint tooling, repointing, silica safety — see Done)
- [x] tr-roofer — Roofer — 2026-12-03 (built — steep/low-slope, shingles and single-ply (TPO/EPDM/PVC), flashing, underlayment/ice-and-water shield, seam welding, drainage/ventilation, leak diagnosis, fall protection — see Done)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-inspector — Building Inspector / Code Enforcement Officer — 2026-12-03 (built — ICC model codes IBC/IRC/NEC, permits/plan review, staged inspections, life-safety/egress, zoning, violations and due process, unpermitted work, ICC certification, impartiality — see Done)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-crebroker — Commercial Real Estate Broker — 2026-12-03 (built — distinct from `hs-realestate` residential and `bk-cre` lending: tenant/landlord rep, office/retail/industrial/multifamily, gross vs NNN, NOI/cap rates, underwriting, negotiation, LOI-to-close, fiduciary duty — see Done)
- [x] hs-appraiser — Real Estate Appraiser — 2026-12-04 (built — three approaches to value, USPAP, comp adjustments/paired sales, highest and best use, GLA/ANSI, cost and income approaches, reconciliation, appraiser independence, URAR, licensure — see Done)
- [x] hs-lp — Loss Prevention / Asset Protection Manager — 2026-12-04 (built — shrink diagnosis, internal/external theft, exception reporting, non-coercive investigations, ORC, CCTV/EAS, audits, safety, shopkeeper's privilege, metrics — see Done)

### Fresh batch (added 2026-12-02) — in-demand real titles, good salaries across varied verticals; run the catalog/src novelty check and skip any semantic duplicate before building

Technology & Product (field `tech`) — cubes `swe` / `data` / `sec` / `prod`:
- [x] tc-prompteng — AI / Prompt Engineer — skipped: semantic duplicate of existing `da-llm` "AI / LLM Engineer" (RAG, agents, evaluation, guardrails, prompt injection, cost and latency), confirmed 2026-12-05
- [x] da-analyticseng — Analytics Engineer — skipped: semantic duplicate of existing `da-ae` "Analytics Engineer", confirmed 2026-12-04
- [x] sec-grc — Security GRC / Compliance Analyst — skipped: already in catalog as `sec-grc` "GRC Analyst", confirmed 2026-12-04
- [x] tc-salesforce-dev — Salesforce Developer / Administrator — skipped: semantic duplicate of existing `ea-sfadm` "Salesforce Administrator" + `ea-sfdev` "Salesforce Developer", confirmed 2026-12-04

Finance & Accounting (field `fin`) — cubes `accops` / `audit`:
- [x] fa-cost — Cost Accountant — skipped: semantic duplicate of existing `fs-cost` "Cost Accountant", confirmed 2026-12-04
- [x] fa-revacct — Revenue Accountant — skipped: semantic duplicate of existing `fs-rev` "Revenue Accountant (ASC 606)", confirmed 2026-12-04

Healthcare & Allied Health (field `health`) — cube `health-clin`:
- [x] hc-mri — MRI Technologist — 2026-12-04 (built — distinct from `hc-radtech`: magnet safety zones, ferromagnetic screening, MR Safe/Conditional/Unsafe implants, physics/TR-TE, T1/T2/FLAIR/DWI, gadolinium and NSF, SAR/acoustic noise, quench, artifacts, patient care — see Done)
- [x] hc-cathlab — Cardiovascular / Cath Lab Technologist — 2026-12-04 (built — scrub/monitor/circulate roles, coronary anatomy/dominance, hemodynamic waveforms, sterile field, PCI/stents, STEMI/door-to-balloon, VF emergency/ACLS, radiation ALARA, radial vs femoral access — see Done)
- [x] hc-histo — Histotechnologist — 2026-12-04 (built — accession-to-slide workflow, fixation (10% NBF), processing, embedding/orientation, microtomy troubleshooting, H&E, special stains, IHC/antigen retrieval, frozen sections, QC/specimen identity — see Done)

Sales & Marketing (field `sales`) — cube `sm-spec`:
- [x] sm-seo — SEO Specialist / Technical SEO Manager — 2026-12-05 (built — distinct from `sm-content` content/SEO marketing: technical SEO — crawl/render/index pipeline, robots vs noindex, canonicalization, Core Web Vitals, structured data, site architecture, JS SEO, migrations/301s, white-hat links, measurement — see Done)
- [x] sm-email — Email Marketing Manager — skipped: semantic duplicate of existing `sm-lifecycle` "Lifecycle / Retention Marketing Manager" (email/SMS, segmentation, automation, deliverability), confirmed 2026-12-05

HR & People (field `hr`) — cube `hr-ops`:
- [x] hr-comp — Compensation & Benefits Analyst / Total Rewards — skipped: already in catalog as `hr-comp` "Compensation & Benefits Manager", confirmed 2026-12-04
- [x] hr-ta — Talent Acquisition Manager / Recruiting Lead — skipped: already in catalog as `hr-ta` "Talent Acquisition Manager", confirmed 2026-12-04

Engineering & Construction (field `eng`) — cube `en-spec` / `engcore`:
- [x] en-controls-proj — Project Controls Engineer / Cost Engineer — 2026-12-04 (built — distinct from `en-est` estimating: baselines/change control, CPM and float, earned value (PV/EV/AC, CPI/SPI), EAC forecasting, trends, contingency vs risk, WBS/cost-coding, cash-flow S-curve, schedule quality, reporting — see Done)
- [x] en-hvac — HVAC / Mechanical Design Engineer — 2026-12-05 (built — distinct from `en-mep` multi-discipline generalist: deep HVAC design — cooling/heating load calcs, psychrometrics, ventilation (ASHRAE 62.1), VAV/VRF/DOAS selection, duct and hydronic sizing, energy codes, refrigerants, controls/sequences — see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-hvactech — HVAC Technician — skipped: semantic duplicate of existing `tr-hvac` "HVAC Technician", confirmed 2026-12-04
- [x] tr-glazier — Glazier — 2026-12-05 (built — glass types (annealed/tempered/laminated), storefront vs curtain wall, insulated units, sealants and setting blocks, water management and weeps, Low-E, measuring/cutting, shop drawings, safe handling and fall protection — see Done)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-planner — Urban / City Planner — skipped: already in catalog as `gv-planner` "Urban / City Planner", confirmed 2026-12-04

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-revmgr — Hotel Revenue Manager — 2026-12-05 (built — distinct from `hs-hotel` operations: ADR/occupancy/RevPAR, TRevPAR/GOPPAR, demand forecasting and booking pace, dynamic pricing and rate fences, OTA distribution mix, overbooking, segmentation/displacement, STR comp-set, length-of-stay controls, RMS — see Done)

Legal (field `biz`) — cube `legal`:
- [x] lg-compliance — Corporate Compliance Officer — skipped: semantic duplicate of existing `lg-comp` "Corporate Compliance Manager", confirmed 2026-12-04

### Fresh batch (added 2026-12-08) — in-demand real titles, good salaries across varied verticals; still run the catalog/src novelty check and skip any semantic duplicate before building (the clean fresh queue had dropped to ~3 buildable items, so this tops it up)

Healthcare & Allied Health (field `health`) — cube `health-clin`:
- [x] hc-perfusion — Perfusionist — skipped: already built and in catalog/src (Done 2026-11-17), duplicate queue entry, confirmed 2026-12-09
- [x] hc-surgassist — Surgical First Assistant — 2026-12-09 (built — distinct from `hc-surgtech` scrub/instrument role: operative-field assisting — exposure/retraction, tissue handling, hemostasis, suturing/closure, sterile technique, counts, positioning, anatomy, working under the surgeon — see Done)
- [x] hc-genetic — Genetic Counselor — skipped: already built and in catalog/src, duplicate queue entry, confirmed 2026-12-09
- [x] hc-audiologist — Audiologist — skipped: already built and in catalog/src, duplicate queue entry, confirmed 2026-12-09

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-painter — Industrial / Commercial Painter & Coatings Applicator — 2026-12-09 (built — protective coatings on steel/concrete: SSPC surface prep and abrasive blasting, coating systems (zinc/epoxy/urethane), WFT/DFT film thickness, airless vs HVLP spray, dew-point conditions, containment, CUI, confined-space tank work, safety — see Done)
- [x] tr-insulator — Mechanical Insulation Worker — 2026-12-09 (built — pipe/duct/equipment insulation: material selection by service temperature, fitting fabrication, vapor barriers and condensation control, jacketing to shed water, CUI prevention, energy/personnel protection, duct/acoustic, asbestos awareness — see Done)
- [x] tr-pipelayer — Underground Utility / Pipelayer — 2026-12-09 (built — distinct from `tr-plumber` building plumbing: trench safety and cave-in protection, line and grade for gravity pipe, bedding, joints and thrust, 811 utility locates, dewatering, compaction, acceptance testing, plan-and-profile — see Done)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-epidemiologist — Public Health Epidemiologist — skipped: semantic duplicate of existing `gv-epi` "Epidemiologist" (surveillance, study design, outbreak investigation, biostatistics, risk communication), confirmed 2026-12-09
- [x] gv-assessor — Property Assessor / Appraisal Specialist — 2026-12-09 (built — distinct from `hs-appraiser` single-property fee appraisal: mass appraisal for property tax — three approaches, CAMA models, ratio studies (median/COD/PRD), reappraisal and sales-chasing, exemptions and use-value, highest and best use, appeals, equity, impartiality — see Done)
- [x] gv-courtclerk — Court Clerk / Judicial Assistant — skipped: semantic duplicate of existing `gv-clerk` "Court / Administrative Clerk" (records, filings, procedures, public service, confidentiality), confirmed 2026-12-09

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-exechousekeeper — Executive Housekeeper / Director of Housekeeping — 2026-12-09 (built — running the housekeeping operation: scheduling labor to occupancy, cleanliness standards and inspection, linen/supply par levels, front-desk room-status coordination, safety/bloodborne, team leadership and retention, deep-clean rotation, department budget/cost-per-occupied-room — see Done)
- [x] hs-fnb — Food & Beverage Director — 2026-12-11 (built — distinct from `hs-restaurant`/`hs-chef`/`hs-event`: multi-outlet F&B P&L, food/beverage cost and pour control, menu engineering, banquets/BEOs, responsible alcohol service, purchasing, metrics — see Done)
- [x] hs-clubmgr — Private Club / Golf Club General Manager — 2026-12-11 (built — member-owned club: GM/COO governance with board and committees, membership retention, club finances and capital reserves, amenities through dept heads, member experience, seasonal staffing — see Done)

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core`:
- [x] trn-dispatcher — Truck / Fleet Dispatcher — skipped: semantic duplicate of existing `tl-dispatch` "Dispatcher" (and overlaps `tl-fleet` "Fleet Manager") — load assignment, driver communication, exceptions, on-time/cost, confirmed 2026-12-11
- [x] trn-avionics — Avionics Technician — 2026-12-11 (built — distinct from `tl-avmaint` general A&P maintenance: aircraft electrical/electronic systems — comm/nav/surveillance/ADS-B, systematic troubleshooting, EWIS wiring, 91.411/91.413 recurring certs, ESD/EMI/bonding, TSO/STC installs, documentation and return to service — see Done)
- [x] trn-loadplanner — Transportation / Load Planner — 2026-12-11 (built — distinct from `tl-logcoord` coordinator and `tl-dispatch`: analytical network optimization — cost vs service, consolidation and LTL-vs-TL, mode selection/intermodal, routing guides and capacity, driver HOS, load building (weight/cube/axle), backhauls/deadhead, TMS, cost-per-mile/OTIF — see Done)

Finance & Accounting (field `fin`) — cubes `accops` / `finspec`:
- [x] fa-paymentsops — Payments Operations Specialist — 2026-12-11 (built — placed in `accops`; distinct from `bk-*` lending/advisory: payment rails (ACH/NACHA/returns, wires and BEC fraud controls, cards/interchange/chargebacks, RTP/FedNow), settlement and reconciliation, fraud prevention, OFAC/AML/PCI compliance — see Done)
- [x] fa-billing — Billing / Invoicing Manager — 2026-12-11 (built — placed in `accops`; distinct from `fa-ar` AR/collections: the invoicing side of order-to-cash — billing accuracy and revenue leakage, billing models, ASC 606 rev-rec handoff and deferred revenue, disputes/short-pays, DSO, billing systems and migrations, controls over credits — see Done)

Engineering & Construction (field `eng`) — cube `en-spec` / `engcore`:
- [x] en-geotech — Geotechnical Engineer — skipped: already built and in catalog/src (Done 2026-11-18), duplicate queue entry, confirmed 2026-12-09

### Fresh batch (added 2026-12-04) — in-demand real titles, good salaries across varied verticals; all checked NOT in catalog as of 2026-12-04; still run the catalog/src novelty check and skip any semantic duplicate before building

Technology & Product (field `tech`) — cubes `swe` / `data` / `sec`:
- [x] tc-fde — Forward Deployed Engineer — 2026-12-05 (built — distinct from `inf-sa` pre-sales architecture and `sm-se` sales engineering: post-sale customer-embedded build, discovery/quick wins, messy-data integration, scope management, prototyping vs hardening, handoff/runbooks, product feedback loop, cross-system debugging — see Done)
- [x] sec-aisec — AI Security / ML Red Team Engineer — 2026-12-05 (built — distinct from `sec-appsec`: AI threat modeling, prompt injection (direct/indirect) and defenses, data/model poisoning, model data leakage, agentic/tool-use risk, guardrails and their limits, adversarial examples, AI red teaming, OWASP LLM Top 10 / NIST AI RMF / MITRE ATLAS — see Done)
- [x] da-dataqual — Data Quality / Data Reliability Engineer — 2026-12-07 (built — distinct from `da-eng` pipeline-building and `da-gov` governance/catalog: data quality dimensions, observability (freshness/volume/schema/distribution/lineage), SLAs/SLOs/error budgets, testing with dbt and Great Expectations, anomaly detection limits, incident response and root cause, data contracts, reconciliation — see Done)

Healthcare & Allied Health (field `health`) — cube `health-clin`:
- [x] hc-cyto — Cytotechnologist — 2026-12-07 (built — distinct from `hc-histo` tissue work: Pap test workflow and the Bethesda System, cell recognition and N:C ratio, koilocytes/HPV effect, non-gyn specimens (effusions, urine, FNA/ROSE), specimen adequacy, CLIA workload limits and rescreening QC, reactive vs malignant, false-negative humility — see Done)
- [x] hc-dialysis — Dialysis Technician — 2026-12-06 (built — kidney function and diffusion vs ultrafiltration, the hemodialysis circuit, fistula/graft/catheter access and assessment, dry weight and fluid removal, water treatment and AAMI/chloramine, monitoring, intradialytic complications, air embolism, infection control, long-term patient care — see Done)
- [x] hc-sleep — Polysomnographic (Sleep) Technologist — 2026-12-06 (built — PSG montage and the 10-20 system, AASM sleep staging, apnea vs hypopnea and the AHI, obstructive vs central, CPAP titration and PAP modes, oxygen/safety, artifact troubleshooting, anxious-patient care, split-night protocol, scoring standards — see Done)
- [x] hc-eeg — Neurodiagnostic / EEG Technologist — 2026-12-08 (built — placed in `health-clin`: 10-20 system and placement, bipolar vs referential montages and phase reversal, normal rhythms/posterior dominant rhythm, epileptiform discharges and seizures, artifact recognition, activation procedures (HV/photic/sleep), study types, evoked potentials, impedance, infection control, ICU cEEG and ECS/brain-death protocol — see Done)
- [x] hc-bmet — Biomedical Equipment Technician (BMET) — 2026-12-08 (built — placed in `health-clin`; distinct from `en-biomed` design: PM and repair, electrical safety testing/leakage (NFPA 99/IEC 62353), incoming inspection, troubleshooting, recalls/alerts (FDA/ECRI), work orders/CMMS, regulatory (Joint Commission/CMS/AAMI/AEM), networked-device cybersecurity, test-equipment calibration, device-incident response — see Done)

Finance & Accounting (field `fin`) — cubes `accops` / `finspec`:
- [x] fa-sysanalyst — Financial Systems Analyst — 2026-12-07 (built — placed in `accops`; distinct from `it-entapps` IT leadership: ERP finance modules and chart-of-accounts design, close automation and reconciliations, system integrations and mapping, SOX controls/segregation of duties, financial reporting, implementations and data migration, troubleshooting — see Done)
- [x] fa-loansvc — Loan Servicing / Portfolio Specialist — 2026-12-08 (built — placed in `finspec`; distinct from `bk-*` origination: payment application/waterfalls, escrow and the RESPA annual analysis, delinquency stages and loss mitigation (forbearance/modification/short sale/deed-in-lieu), investor reporting and remittance, payoffs and lien release, regulatory (RESPA/TILA/FDCPA/FCRA/SCRA/CFPB, dual-tracking), bankruptcy/automatic stay, portfolio metrics — see Done)

Sales & Marketing (field `sales`) — cube `sm-spec`:
- [x] sm-enable — Sales Enablement Manager — 2026-12-07 (built — distinct from `hr-ld` general L&D and `sm-revops` ops/systems: onboarding and ramp time, training and certification, playbooks, sales content usage, tool selection/adoption, launch enablement, the manager-coaching partnership and skill-decay, enablement metrics (quota attainment/win rate/cycle) — see Done)

HR & People (field `hr`) — cube `hr-ops`:
- [x] hr-leaves — Leave of Absence / Disability Specialist — 2026-12-07 (built — distinct from `hr-payroll`/`hr-er`: FMLA eligibility and notices, ADA accommodations and the interactive process, STD/LTD coordination, workers comp concurrency, intermittent-leave tracking, return-to-work, state/paid-leave patchwork, medical confidentiality, FMLA-cliff/ADA analysis — see Done)

Engineering & Construction (field `eng`) — cube `en-spec` / `engcore`:
- [x] en-cad — Design Drafter / CAD Designer — 2026-12-07 (built — placed in `engcore`: AutoCAD/Civil 3D/Revit, CAD and drawing standards (NCS), model vs paper space and scale, construction drawing sets and cross-referencing, detailing, blocks and xrefs, 2D vs BIM and clash detection, dimensioning, revisions and cross-discipline coordination — see Done)
- [x] en-qaqc — Construction QA/QC Manager — 2026-12-08 (built — placed in `en-spec`; distinct from `en-safety`/`en-super`: QA vs QC, inspection and test plans with hold/witness points, submittal control, materials testing (concrete slump/cylinders, Proctor compaction, welds/AWS D1.1), nonconformance reports and disposition, documentation, code special inspections (IBC Ch.17), punch/turnover, RFIs for document conflicts — see Done)

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-tilesetter — Tile & Marble Setter — 2026-12-08 (built — placed in `trades-core`: substrate prep and deflection (L/360 vs L/720), mortar selection (modified vs unmodified, medium-bed), wet-area waterproofing (ANSI A118.10) and shower detailing, layout and balanced cuts, mortar coverage and back-buttering, large-format/lippage control, movement joints (TCNA EJ171), grout types, natural stone, silica safety, failure diagnosis — see Done)
- [x] tr-lowvolt — Low Voltage / Telecom Technician — 2026-12-08 (built — placed in `trades-core`: structured cabling (TIA-568, 100m channel), copper categories and termination (T568A/B, untwist), fiber types (SM vs MM) and fusion/mechanical splicing, testing/certification (wire map, NEXT, insertion loss, OTDR/OLTS), pathways and rack dressing, TIA/BICSI/NEC standards, plenum vs riser ratings, safety — see Done)
- [x] tr-concrete — Concrete Finisher / Cement Mason — 2026-12-12 (built, ~52 q — see Done)

Government & Public Sector (field `gov`) — cube `gov-core`:
- [x] gv-gis — GIS Analyst / Specialist — 2026-12-06 (built — vector vs raster, projections/datums and define-vs-reproject, geoprocessing (buffer/overlay/spatial join), ArcGIS/QGIS/PostGIS/Python automation, data quality and topology, cartography and normalization, geocoding pitfalls, web maps/dashboards, ethics/privacy — see Done)
- [x] gv-correctional — Correctional Officer — 2026-12-12 (built, ~53 q — see Done)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core`:
- [x] hs-escrow — Escrow / Title Officer — 2026-12-12 (built, ~53 q — see Done)

### Fresh batch (added 2026-11-07) — verified NOT in catalog; build these first

Healthcare & Allied Health (field `health`) — cube `health-clin` "Clinical & Allied Health":
(All six fresh-batch clinical roles built — see Done.)

Finance & Accounting (field `fin`) — cube `finspec` "Finance Specialists" / `accops`:
(Both finance fresh-batch roles built — see Done.)

Legal (field `biz`) — cube `legal` "Legal & Compliance":
- [x] lg-legalops — Legal Operations Manager (built earlier — already in catalog/src, confirmed 2026-11-17)

Technology (field `tech`) — cubes `sec` / `data` / `swe` / existing tech families:
- [x] da-gov — Data Governance / Data Management Analyst (built earlier — already in catalog/src, confirmed 2026-11-17)
- [x] da-compvis — Computer Vision Engineer (built earlier — already in catalog/src, confirmed 2026-11-17)
- [x] tc-gamedev — Game Developer / Gameplay Engineer (built earlier — already in catalog/src, confirmed 2026-11-17)
- [x] tc-release — Release / Build Engineer (built earlier — already in catalog/src, confirmed 2026-11-17)

Sales & Marketing (field `sales`) — cube `salesmkt` / `sm-spec`:
- [x] sm-brand — Brand Manager (built earlier — already in catalog/src, confirmed 2026-11-17)

Business & Operations (field `biz`) — cube `consult` "Consulting & Operations":
(COO built — see Done.)

### Fresh batch (added 2026-11-11) — in-demand real titles, good salaries; run the catalog/src novelty check and skip any semantic duplicate before building

Healthcare & Allied Health (field `health`) — cube `health-clin` "Clinical & Allied Health":
(All four 2026-11-11 clinical roles built — see Done.)

Engineering & Construction (field `eng`) — cube `engcore` "Engineering & Construction":
(All four 2026-11-11 engineering roles built — see Done.)

Skilled Trades & Field Services (field `trades`) — cube `trades-core` "Skilled Trades":
- [x] tr-millwright — Millwright — skipped: semantic duplicate of existing `tr-maintenance` "Industrial Maintenance Tech / Millwright", confirmed 2026-11-29

Finance & Business (field `fin` / `biz`) — cubes `finspec` / `consult`:
- [x] biz-ma — Corporate Development / M&A Analyst — skipped: semantic duplicate of existing `fs-ib` "Corporate Development / Investment Analyst" (DCF/comps/LBO/accretion-dilution/diligence), confirmed 2026-11-19
- [x] biz-esg — ESG / Sustainability Manager — 2026-11-19 (built — see Done)
- [x] fin-reanalyst — Real Estate / Investment Analyst — 2026-11-19 (built — see Done)

Sales & Marketing (field `sales`) — cube `salesmkt` / `sm-spec`:
- [x] sm-growth — Growth Marketing Manager — 2026-11-19 (built — see Done)
- [x] sm-ecommerce — E-commerce Manager — 2026-11-19 (built — see Done)
- [x] sm-partner — Channel / Partnerships Manager — 2026-11-23 (built — see Done)

Media, Creative & Communications (field `media`) — cube `media-core` "Creative & Comms":
- [x] md-motion — Motion Designer / Animator — 2026-11-19 (built — see Done)

Government & Public Sector (field `gov`) — cube `gov-core` "Public Sector":
- [x] gv-parole — Probation / Parole Officer — 2026-11-23 (built — see Done)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core` "Hospitality & Retail":
- [x] hs-merchandiser — Retail Buyer / Merchandiser — 2026-11-19 (built — see Done)

### Fresh batch (added 2026-11-19) — in-demand real titles, good salaries; run the catalog/src novelty check and skip any semantic duplicate before building

Technology & Product (field `tech`) — cubes `prod` / `swe`:
- [x] ai-pm — AI Product Manager — 2026-11-23 (built — distinct from `pd-pm`: AI/ML strategy, model selection, RAG/fine-tune, evals, responsible AI — see Done)
- [x] tc-devrel — Developer Advocate / DevRel — 2026-11-21 (built — see Done)
- [x] pd-growthpm — Growth Product Manager — 2026-11-25 (built — distinct from `pd-pm`/`sm-growth`: AARRR, activation/retention, experiment rigor, growth loops, PLG — see Done)
- [x] pd-datapm — Data Product Manager — 2026-11-25 (built — distinct from `pd-pm`: data platforms, ETL/ELT, quality/SLAs, metrics governance, ML products — see Done)

Healthcare & Allied Health (field `health`) — cubes `hcare` / `health-clin`:
- [x] hc-casemgr — RN Case Manager / Utilization Review Nurse — 2026-11-21 (built — see Done)
- [x] hc-cno — Chief Nursing Officer — 2026-11-23 (built — see Done)
- [x] hc-infprev — Infection Preventionist — 2026-11-25 (built — distinct from `hc-rn`: HAI surveillance, bundles, isolation, outbreak response, NHSN/SIR — see Done)
- [x] hc-cdi — Clinical Documentation Integrity Specialist — 2026-11-25 (built — distinct from `hc-coder`: concurrent review, compliant queries, CC/MCC/DRGs, clinical validation — see Done)

Finance & Accounting / Banking (fields `fin` / `bank`) — cubes `audit`/`accops` / `bk-spec`:
- [x] fa-secrep — SEC Reporting / Technical Accounting Manager — 2026-11-25 (built — distinct from `fa-ctrl`: 10-K/10-Q/EDGAR, technical accounting memos, ASC 606/842/805, EPS, non-GAAP, SOX/ICFR — see Done)
- [x] bk-cre — Commercial Real Estate Lender / CRE Credit Analyst — 2026-11-28 (built — distinct from `bk-credit`/`fin-reanalyst`: CRE income underwriting, NOI, cap rates, DSCR, LTV/LTC, debt yield, sponsor/recourse analysis, loan structure, refi and construction risk — see Done)

Sales & Marketing (field `sales`) — cube `sm-spec`:
- [x] sm-lifecycle — Lifecycle / Retention Marketing Manager — 2026-11-23 (built — see Done)
- [x] sm-abm — Account-Based Marketing (ABM) Manager — 2026-11-21 (built — see Done)
- [x] sm-fieldmktg — Field & Events Marketing Manager — 2026-11-25 (built — events, webinars, regional pipeline, sales alignment, lead follow-up, event ROI — see Done)
- [x] sm-csops — Customer Success Operations Manager — 2026-11-28 (built — distinct from `sm-csm`/`sm-revops`: health scoring, playbooks, CS platform admin, renewal/churn forecasting, NRR/GRR, segmentation/coverage, data integration, CSM enablement — see Done)

HR & People (field `hr`) — cube `hr-ops`:
- [x] hr-peopleanalytics — People Analytics Manager — 2026-11-21 (built — see Done)
- [x] hr-od — Organizational Development Consultant — 2026-11-23 (built — see Done)

Legal (field `biz`) — cube `legal`:
- [x] lg-ediscovery — eDiscovery / Litigation Support Manager — 2026-11-21 (built — see Done)

Engineering & Construction (field `eng`) — cube `en-spec`:
- [x] en-water — Water / Wastewater Engineer — 2026-11-28 (built — distinct from `en-env`: drinking-water and wastewater treatment trains, activated sludge, nutrient removal, hydraulics/pumps, Clean Water Act/NPDES vs Safe Drinking Water Act, design flows, distribution/collection — see Done)
- [x] en-transport — Transportation / Traffic Engineer — 2026-11-21 (built — see Done)

Business & Operations (field `biz`) — cube `consult`:
- [x] biz-bizops — Business Operations (BizOps) Manager — 2026-11-29 (built — distinct from `cs-ops` general Operations/GM: cross-functional analytical problem solving, SQL/modeling, leverage/prioritization, OKRs, process, influence without authority — see Done)

### Fresh batch (added 2026-11-25) — in-demand real titles, good salaries across varied verticals; run the catalog/src novelty check and skip any semantic duplicate before building

Healthcare & Allied Health (field `health`) — cubes `hcare` / `health-clin`:
- [x] hc-phleb — Phlebotomist — 2026-11-26 (built — see Done)
- [x] hc-ma — Medical Assistant — 2026-11-27 (built — distinct from `hc-practice-mgr`: rooming, vitals, injections, EKG, CLIA-waived tests, phlebotomy, scope of practice — see Done)
- [x] hc-spd — Sterile Processing Technician — 2026-11-28 (built — distinct from `hc-surgtech` in-OR role: decontamination, one-directional flow, sterilization methods/monitoring (BI/CI/Bowie-Dick), IFU, Spaulding, tray assembly, tracking/recall — see Done)
- [x] hc-radther — Radiation Therapist — 2026-11-27 (built — distinct from `hc-radtech` diagnostic imaging: oncology linac delivery, IGRT, IMRT/VMAT, fractionation, ALARA — see Done)
- [x] hc-nucmed — Nuclear Medicine Technologist — 2026-11-26 (built — see Done)

Technology & Product (field `tech`) — cubes `prod` / `swe` / `cloud` / `data`:
- [x] tc-solarch — Solutions Architect — skipped: semantic duplicate of existing `inf-sa` "Solutions Architect", confirmed 2026-11-29
- [x] tc-observ — Observability / Monitoring Engineer — 2026-11-28 (built — distinct from `cl-sre`: three pillars (metrics/logs/traces), monitoring vs observability, SLOs/error budgets, RED/USE/golden signals, OpenTelemetry, distributed tracing, cardinality/cost, alert fatigue — see Done)
- [x] da-mlops — MLOps Engineer — 2026-11-26 (built — distinct from `da-ml`: deployment/serving, feature stores, CI/CD for ML, registry, drift monitoring, reproducibility, cost — see Done)

Finance & Business (field `fin` / `biz`) — cubes `accops` / `consult`:
- [x] fa-grant — Grant / Fund Accountant (Nonprofit & Government) — 2026-11-29 (built — distinct from `fs-fund` investment Fund Accountant and `gv-grants` Grants Manager: fund accounting, ASC 958 net assets, Uniform Guidance 2 CFR 200, allowable/indirect costs, time & effort, SF-425, Single Audit — see Done)
- [x] biz-tprisk — Third-Party / Vendor Risk Manager — 2026-11-26 (built — see Done)

Sales & Marketing (field `sales`) — cube `sm-spec`:
- [x] sm-cro — Conversion Rate Optimization Specialist — 2026-11-29 (built — distinct from `sm-growth`/`sm-ecommerce`: experimentation rigor, statistical significance/sample size, funnel diagnosis, qualitative research, hypothesis prioritization, guardrail metrics — see Done)
- [x] sm-community — Community Manager — 2026-11-26 (built — see Done)
- [x] sm-affiliate — Affiliate / Partner Marketing Manager — 2026-11-29 (built — distinct from `sm-partner` channel/partnerships: performance channel, commission models, tracking/attribution, incrementality, fraud and brand-bidding, FTC disclosure, program economics — see Done)
- [x] sm-cx — Customer Experience (CX) Manager — 2026-11-27 (built — journey mapping, VoC, NPS/CSAT/CES, cross-functional influence, omnichannel, CX ROI — see Done)

Legal (field `biz`) — cube `legal`:
- [x] lg-trademark — Trademark Attorney / Specialist — 2026-11-27 (built — distinct from `lg-patent`: distinctiveness, clearance, prosecution, oppositions, enforcement, licensing, international — see Done)
- [x] lg-employment — Labor & Employment Attorney — 2026-11-27 (built — distinct from `lg-litig`: at-will, discrimination, FLSA, FMLA/ADA, retaliation, NLRA, investigations, RIFs — see Done)

Engineering & Construction (field `eng`) — cube `en-spec` / `engcore`:
- [x] en-packaging — Packaging Engineer — 2026-11-26 (built — see Done)
- [x] en-reliability — Reliability / Maintenance Engineer — skipped: semantic duplicate of existing `ss-rel` "Maintenance / Reliability Engineer", confirmed 2026-11-29

Skilled Trades & Field Services (field `trades`) — cube `trades-core`:
- [x] tr-heavyequip — Heavy Equipment Operator — 2026-11-27 (built — distinct from `tr-crane`: excavators/loaders/dozers/graders, grade and GPS control, trenching/cave-in safety, utility strikes — see Done)
- [x] tr-sheetmetal — Sheet Metal Worker — 2026-11-28 (built — fabrication and layout/pattern development, HVAC ductwork, SMACNA, seams/connections, materials and gauge, installation and sealing, blueprints, safety — see Done)

### From contacts (added 2026-11-06) — verified NOT in catalog; build first

(All contact-added roles built — see Done.)

### Fresh batch (added 2026-10-31) — verified NOT in catalog; prefer these

Healthcare & Life Sciences (field `health`) — cube `health-clin` "Clinical & Allied Health":
(All fresh-batch clinical roles built — see Done.)

Skilled Trades & Field Services (field `trades`) — cube `trades-core` "Skilled Trades":
(All fresh-batch trades roles built — see Done.)

Engineering & Construction (field `eng`) — cube `engcore` "Engineering & Construction":
(All fresh-batch engineering roles built — see Done.)

Government & Public Sector (field `gov`) — cube `gov-core` "Public Sector":
(All fresh-batch government roles built — see Done.)

Media, Creative & Communications (field `media`) — cube `media-core` "Creative & Comms":
(All fresh-batch media roles built — see Done.)

Hospitality, Retail & Real Estate (field `hosp`) — cube `hosp-core` "Hospitality & Retail":
(All fresh-batch hospitality roles built — see Done.)

Transportation, Logistics & Aviation (field `trans`) — cube `trans-core` "Transportation & Aviation":
(All fresh-batch transportation roles built — see Done.)

### Older queue (verify novelty — many already built under other ids)

New cubes to create as you go (put the cube's field in parentheses):

### Finance & Accounting (field `fin`) — new cube `fin-more` "Finance Specialists II"
- [ ] fa-staff — Staff Accountant (record-to-report, journal entries, reconciliations, month-end)
- [ ] fa-ap — Accounts Payable Specialist / Manager (invoice processing, 3-way match, controls)
- [ ] fa-ar — Accounts Receivable / Collections Specialist (billing, aging, DSO, disputes)
- [ ] fa-tax — Tax Accountant / Manager (returns, provisions, compliance, planning)
- [ ] fa-internal-audit — Internal Auditor (SOX, controls testing, risk-based audits)
- [ ] fa-treasury — Treasury Analyst (cash management, liquidity, forecasting, FX, debt)
- [ ] fa-fpna — FP&A Analyst (budgeting, forecasting, variance, modeling, board decks)
- [ ] fa-controller — Controller (close, financial statements, controls, team, GAAP)

### Supply Chain & Manufacturing (field `scm`) — new cube `scm-more` "Supply Chain Specialists II"
- [ ] sc-buyer — Purchasing Agent / Buyer (POs, supplier negotiation, sourcing, cost)
- [ ] sc-logistics — Logistics / Transportation Coordinator (routing, carriers, freight, 3PL)
- [ ] sc-warehouse — Warehouse / Distribution Manager (WMS, picking, labor, safety, throughput)
- [ ] sc-demand — Demand Planner (forecasting, S&OP, inventory, statistical models)
- [ ] sc-quality-mfg — Manufacturing Quality Engineer (SPC, root cause, CAPA, ISO 9001)
- [ ] sc-production — Production Supervisor (scheduling, crews, OEE, safety, lean)
- [ ] sc-sourcing — Strategic Sourcing / Category Manager (RFx, TCO, supplier strategy)

### Healthcare (field `health`) — new cube `health-clin` "Clinical & Allied Health"
- [ ] hc-np — Nurse Practitioner (assessment, diagnosis, prescribing, scope, patient care)
- [ ] hc-pharmacist — Pharmacist (dispensing, interactions, counseling, MTM, compliance)
- [ ] hc-pt — Physical Therapist (evaluation, treatment plans, outcomes, documentation)
- [ ] hc-medtech — Medical Lab Technologist (testing, QC, CLIA, specimen handling)
- [ ] hc-radtech — Radiologic Technologist (imaging, positioning, safety, PACS)
- [ ] hc-coder — Medical Coder / Biller (ICD-10, CPT, compliance, denials)
- [ ] hc-practice-mgr — Medical Practice Manager (operations, staff, billing, compliance)

### Technology (field `tech`) — new cube `tech-more` "More Tech Roles"
- [ ] tc-ml — Machine Learning Engineer (training, deployment, MLOps, evaluation)
- [ ] tc-platform — Platform / Infrastructure Engineer (Kubernetes, IaC, reliability)
- [ ] tc-mobile-dev — Mobile Developer (iOS/Android, lifecycle, performance, releases)
- [ ] tc-dba — Database Administrator (tuning, backup/recovery, HA, security)
- [ ] tc-network — Network Engineer (routing, switching, firewalls, troubleshooting)
- [x] tc-tech-support — IT Support / Help Desk Technician (built 2026-11-06; placed in existing `infra` cube rather than a one-role `tech-more` cube)
- [ ] tc-scrum — Scrum Master / Agile Coach (ceremonies, impediments, metrics, coaching)
- [ ] tc-tpm — Technical Program Manager (cross-team delivery, dependencies, risk)

### New field `gov` "Government & Public Sector" (color #7C3AED, tint #EFE9FD) — cube `gov-core` "Public Sector"
- [ ] gv-analyst — Policy Analyst (research, briefs, stakeholders, evaluation)
- [ ] gv-admin — Public Administrator / City Manager (operations, budgets, services, council)
- [ ] gv-grants — Grants Manager (writing, compliance, reporting, federal funds)
- [ ] gv-social — Social Worker / Case Manager (assessment, caseload, resources, ethics)
- [ ] gv-emergency — Emergency Management Specialist (preparedness, response, FEMA, drills)
- [ ] gv-procurement — Government Procurement Officer (FAR, bids, contracts, compliance)

### New field `hosp` "Hospitality, Retail & Real Estate" (color #EA580C, tint #FCEEE2) — cube `hosp-core` "Hospitality & Retail"
- [ ] hs-hotel — Hotel / Hospitality Manager (operations, guest service, revenue, staff)
- [ ] hs-restaurant — Restaurant Manager (operations, cost, staff, service, safety)
- [ ] hs-retail — Retail Store Manager (sales, team, inventory, loss prevention, KPIs)
- [ ] hs-realestate — Real Estate Agent / Broker (listings, clients, negotiation, closing)
- [ ] hs-property — Property Manager (tenants, leasing, maintenance, budgets)
- [ ] hs-event — Event / Catering Manager (planning, vendors, logistics, budgets)
- [ ] hs-facilities — Facilities Manager (maintenance, vendors, safety, space, budgets)

### New field `media` "Media, Creative & Communications" (color #DB2777, tint #FCE7F1) — cube `media-core` "Creative & Comms"
- [ ] md-ux — UX / Product Designer (research, wireframes, prototypes, usability, design systems)
- [ ] md-graphic — Graphic Designer (brand, layout, tools, feedback, production)
- [ ] md-social — Social Media Manager (strategy, content, community, analytics)
- [ ] md-pr — PR / Communications Manager (media relations, messaging, crisis, press)
- [ ] md-copywriter — Copywriter / Technical Writer (clarity, audience, editing, voice)
- [ ] md-video — Video Producer / Editor (production, editing, storytelling, delivery)

## Done
(Finished roles get moved here by the daily task.)
- [x] sc-sqe — Supplier Quality Engineer (SQE) — 2026-12-31 (14 q; placed in `mfg` cube, field `scm` — the outward-facing supplier-quality role, distinct from `sc-qual` internal/QMS quality engineer: the role and influence-without-authority; PPAP (the 18 elements, PSW, submission levels 1–5) and APQP (the five phases, supplier side); 8D/SCAR corrective action with occurrence-vs-escape root cause and a worked burr example; Cpk/Ppk with the (mean-to-nearer-limit)/3σ formula, short- vs long-term sigma, a worked 1.33 Ppk example, and the ≥1.33/≥1.67 bars; MSA/Gage R&R (repeatability vs reproducibility, <10%/10–30%/>30% bars) as a gate on trusting data; supplier process audits done on the floor against the control plan; new-supplier qualification before award; PFMEA and its flow-down into the control plan; incoming-inspection strategy and earned dock-to-stock; the declining-sole-source scenario (contain + develop + second-source); special/critical characteristics and sub-tier flow-down; and why the role blends technical depth with influence)
- [x] sm-mediaplanner — Media Planner / Buyer — 2026-12-31 (14 q; placed in `sm-spec` cube, field `sales` — cross-channel media planning and buying, distinct from `sm-ppc` auction-only digital: the role vs PPC and plan/buy split; reach vs frequency and effective frequency; GRPs/CPM/CPP with a worked 200-GRP→impressions→cost conversion; continuity/flighting/pulsing scheduling and decay risk; linear TV vs connected TV/streaming buying; programmatic (open RTB/PMP/programmatic guaranteed) vs direct/IO buys; negotiating the whole package (bonus weight, positioning, make-goods) and the walk-away lever; pacing vs performance and in-flight optimization; measurement (brand lift, MMM, incrementality) and why last-click misleads; audience-first channel-mix allocation and concentration; make-goods and under-delivery; the data-targeting-vs-reach trade-off and why narrow targeting raises CPMs; a 30%-budget-cut scenario; and the left/right-brain skill blend)
- [x] md-brandstrategist — Brand Strategist — 2026-12-31 (13 q; placed in `media-core` cube, field `media` — upstream brand strategy, distinct from `sm-brand` brand manager and `sm-pmm` product marketer: the role and where it sits agency vs client side; positioning (the for-[target]/frame/benefit/reason-to-believe structure, the audience×brand-truth×competitor-weakness sweet spot, and the sacrifice it requires); developing insight by triangulating qual/quant/culture (fact vs finding vs insight); brand architecture on the branded-house↔house-of-brands spectrum (endorsed/sub-brands); the brand platform (purpose, values, personality, tone of voice, essence) and purpose-washing risk; naming from strategy with trademark/linguistic/domain screening and high attrition; differentiation in commoditized categories beyond features; brand-health measurement (tracking funnel, equity, share-of-voice vs share-of-market, brand lift) and honesty about lag; the single-minded creative brief; a legacy-relevance repositioning (evolve the core, don't chase youth by abandoning it); purpose/personality/voice as a ladder; when a rebrand is right vs a distraction; and reduction/synthesis as the hardest skill)
- [x] hs-districtmgr — District / Multi-Unit Retail Manager — 2026-12-31 (12 q; placed in `hosp-core` cube, field `hosp` — leading 8–15 stores through their managers, distinct from `hs-retail` single-store management: the role and the do-vs-develop shift; remote/field leadership (cadence, needs-weighted visits, data as eyes); reading a multi-store P&L store-by-store and the sales/labor/shrink levers; developing and coaching managers by asking not telling and building a bench; an underperforming-store turnaround by diagnosing root cause (manager/team/execution/external) incl. when to change the manager; driving consistent standards/merchandising across locations and consistency vs local variation; leading company rollouts by selling the why; proactive staffing/turnover as a diagnostic; shrink/loss prevention at scale matched to cause; KPI-driven coaching (comp sales and its drivers); the corporate-vs-field disagree-and-commit judgment; and leading-through-others as the core skill)
- [x] hs-cateringsales — Catering Sales Manager — 2026-12-31 (13 q; placed in `hosp-core` cube, field `hosp` — the quota-carrying sales/booking role, distinct from `hs-event` event planning and `hs-banquet` floor execution: the role and the BEO handoff to ops; the sales process lead-to-contract and speed-to-lead; pricing to cover food cost/labor and protect margin via packages, F&B minimums, and added-value over discounts; guarantees and guarantee-or-actual billing as the top dispute source; prospecting a pipeline and repeat/referral accounts; collaborating with culinary/banquet and selling only what ops can deliver; tasteful value-based upselling (beverage); the catering contract, deposits, and tiered cancellation terms; selling weddings vs corporate events; service recovery with a furious client; revenue/conversion/average-spend/utilization metrics; the revenue-vs-deliverability judgment; and the sales-drive-plus-execution blend)
- [x] trn-lastmile — Last-Mile Delivery Operations Manager — 2026-12-31 (12 q; placed in `trans-core` cube, field `trans` — the final depot-to-door leg: the role and why the last mile is the costliest/hardest; route density as the master cost lever with a worked stops-per-shift/cost-per-stop example and why dense cities are cheaper; managing a DSP/gig/contractor driver workforce through standards/scorecards/incentives; service/cost/quality/safety KPIs and why first-attempt success matters; reducing failed deliveries and returns by root cause (addresses, access, lockers/pickup); peak-surge planning to the busiest day; routing/tracking/telematics tech and its input-quality limits; safety as a non-negotiable under productivity pressure and the unrealistic-route-plan hazard; balancing cost vs customer experience with tiered options; diagnosing a falling-on-time/rising-cost crisis by stage before adding capacity; the promise-vs-deliverability judgment; and the analytics-plus-people-leadership blend)
- [x] bk-reinsurance — Reinsurance Analyst / Underwriter — 2026-12-30 (14 q; placed in `bk-spec` cube, field `bank` — insurance for insurers: what reinsurance is and the cedent/reinsurer relationship; treaty (automatic, portfolio) vs facultative (individual risk); proportional (quota share, surplus — share premium and loss from dollar one) vs non-proportional (excess-of-loss layers above a retention, with a worked split example); quota-share pricing via ceding commission and sliding-scale/profit commission; XoL layer pricing by burning-cost (trended losses into the layer) and exposure/cat methods, credibility-weighted (worked 70% technical-loss-ratio example); catastrophe models (AAL, return-period losses) and their honest limits — data quality, vendor divergence, non-modeled perils, climate shift; bordereaux (premium/loss) as the reinsurer's data window and the perennial data-quality problem; reinsurer credit/counterparty risk, ratings, and collateral (LOC/trust/funds-withheld) for balance-sheet credit; reinstatements and how they multiply exposure; the retention decision balancing ceded profit against capital protection; the hard/soft market cycle and cycle discipline, incl. alternative capital/ILS; adverse selection and guarding against it with aligned structures, full-book analysis, and conservative pricing; and why reinsurance underpins systemic catastrophe capacity)
- [x] hc-patientfinancial — Patient Financial Counselor / Financial Navigator — 2026-12-30 (14 q; placed in `hcare` cube, field `health`; distinct from `hc-patientaccess` front-door registration/eligibility — the empathetic cost-and-ability-to-pay counseling role: what a financial counselor does and the overlap with the revenue cycle; Good Faith Estimates and who's entitled (uninsured/self-pay) with a note to verify exact thresholds/timing against current guidance; the No Surprises Act — surprise-bill protection for emergency care and out-of-network providers at in-network facilities, and why protected patients can't be balance-billed; producing accurate out-of-pocket estimates from the allowed amount and benefit status with a worked deductible/coinsurance/OOP-max example; screening for financial assistance/charity care against FPL thresholds and sliding scales, plus Medicaid/marketplace; building sustainable payment plans off the correct net balance; defining copay/deductible/coinsurance/OOP-max and premium-vs-deductible; the costly-procedure-and-terrified-patient scenario (check coverage, GFE, discounts, assistance, plan); balancing collection with patient interest and the legal duty to screen before aggressive collection; prior authorization as a coverage gate that invalidates estimates if missing; explaining bills vs EOBs in plain language; investigating a disputed balance fairly; de-escalating embarrassed/hostile patients; and the empathy-plus-knowledge fit)
- [x] hc-clinpharm — Clinical Pharmacist — 2026-12-30 (13 q; placed in `health-clin` cube, field `health`; distinct from `hc-pharmacist` retail/dispensing — inpatient, team-embedded clinical pharmacy: the role vs retail and what rounding involves; renal dose adjustment (Cockcroft-Gault CrCl, dose vs interval, narrow-TI/nephrotoxic caution, reassessing in AKI); pharmacokinetic monitoring via vancomycin (AUC/MIC ~400–600, why it shifted from troughs, verify against institutional protocol); antimicrobial stewardship (de-escalation per cultures, IV-to-PO conversion, right-sizing dose/duration) and the pharmacist's central role; drug-interaction triage against alert fatigue (PK vs PD, severity, actionable recommendations, QT example); order verification and high-alert meds (catching decimal/weight/renal errors); the pharmacist's role in a code (ACLS doses and timing, real-time verification, drip prep); warfarin/INR management and why it's high-risk (delayed effect, modest adjustments, reversal); weight-based dosing in obesity (which body-weight descriptor, lipophilicity, dose caps); challenging an unsafe order collaboratively with reasoning and an alternative, escalating if needed; medication reconciliation at transitions (best-possible history from multiple sources, resolving discrepancies); staying current via maintained references and guidelines; and the verify-don't-assume safety mindset)
- [x] tr-hazmat — Hazardous Materials / Hazmat Response Technician — 2026-12-30 (13 q; placed in `trades-core` cube, field `trades` — safely controlling hazardous-material releases, safety-first throughout: the role and the discipline-over-speed mindset; identifying unknowns from a safe distance (placards, UN numbers, shipping papers, container shape, SDS, the Emergency Response Guidebook for isolation distances); hot/warm/cold control zones and why decon sits in the warm zone; EPA/OSHA PPE levels A–D and why a Level C air-purifying respirator fails in unknown/oxygen-deficient atmospheres; air monitoring (oxygen, LEL/flammables, toxics) and instrument limits; confinement (controlling spread — dike/dam/divert) vs containment (stopping the source), and when not to intervene; the decontamination corridor and why clothing removal is a high-value first step; the DOT/RCRA/EPA/HAZWOPER regulatory framework and 'cradle to grave'; confined-space entry hazards and why so many deaths are unprotected rescuers; the highway-chemical-leak size-up (upwind/uphill, ID before approach, perimeter, command); HAZWOPER tiers (awareness→operations→technician→specialist/IC); risk-based intervene-or-hold-back judgment ('don't risk a lot to save a little'); and the safety-first humility that keeps responders alive)
- [x] tr-calibration — Calibration / Metrology Technician — 2026-12-30 (13 q; placed in `trades-core` cube, field `trades` — keeping measuring and test equipment honest: the role and why unverified measuring equipment makes every measurement suspect; NIST traceability as an unbroken, uncertainty-stated chain to a national standard and what a broken chain costs; measurement uncertainty (GUM, combined → expanded, k=2 ~95%) and its role in pass/fail decisions near tolerance limits; the test uncertainty ratio (standard must be meaningfully better, ~4:1 traditional) driving standard selection and guard-banding when inadequate; the as-found/as-left calibration workflow and why as-found data matters; breadth across dimensional/electrical/pressure/temperature with each domain's standards and pitfalls (and honesty about one's own breadth); calibration intervals managed by reliability data and risk, not set once; out-of-tolerance handling as a quality event with reverse-traceability impact assessment, not a quiet fix; ISO/IEC 17025 and why accredited certificates are trusted; accuracy vs precision vs resolution (precise-but-wrong is dangerous); systematic troubleshooting of erratic readings (one variable at a time, often the setup not the unit); maintaining focus via structure/procedure to avoid silent errors; and the integrity the largely-unsupervised work demands)
- [x] tr-fieldservice — Field Service Technician — 2026-12-30 (12 q; placed in `trades-core` cube, field `trades`; distinct from `hc-bmet` biomedical-device tech — general industrial/commercial equipment field service as two jobs in one, technical plus customer-facing: the role vs bench/shop work; systematic troubleshooting (gather operator info and error codes, check basics first, isolate via signal/process flow, test before replace, verify and find the root cause); multimeter diagnostics (voltage for power/signal, continuity/resistance power-off for opens/shorts, clamp current for draw, with a motor example and category-rating/verify-dead safety); preventive maintenance as active inspection and why planned PM beats run-to-failure; de-escalating a frustrated customer with equipment down (acknowledge urgency, honest timeline over optimistic, workarounds, keep them updated); the no-part-on-the-truck scenario (confirm diagnosis and exact part, workaround, honest return timeline, document, consider stocking); lockout/tagout and lone-worker safety that doesn't bend under time pressure; installation and commissioning (site readiness, install to spec, verify to spec, document and hand over); thorough service documentation and how it speeds future diagnosis; admitting when a repair exceeds your training and getting help rather than guessing; prioritizing/routing a multi-call day with proactive communication; and the technical-plus-interpersonal fit the role uniquely demands)
- [x] tc-mainframe — Mainframe / COBOL Modernization Engineer — 2026-12-29 (14 q; placed in `swe` cube, field `tech` — systems of record on z/OS: the role as caretaker-plus-modernizer where the real risk is undocumented business logic; batch anatomy (JCL/JES, return codes, the nightly batch window, S0C7 abends); COBOL literacy (the four divisions, PIC clauses, COMP-3 packed decimal and why mainframe money math is exact); CICS online and pseudo-conversational transactions vs batch; VSAM (KSDS) vs DB2; modernization strategy (rehost/refactor/replace/encapsulate, why big-bang rewrites fail, the strangle pattern); safe COBOL-to-Java conversion via characterization/golden-master tests and parallel running; testing low-documentation systems; blown-batch-window diagnosis (DB2 access paths, RUNSTATS, I/O buffering, parallelism); API-enabling via z/OS Connect/MQ and why screen-scraping is fragile; RAS reliability and change-control culture; treating unknown logic as load-bearing; the ISPF/SDSF/REXX plus Zowe/DBB toolchain; and the skills-gap bridge motivation)
- [x] tc-threatintel — Cyber Threat Intelligence Analyst — 2026-12-29 (14 q; placed in `sec` cube, field `tech`; distinct from `sec-soc` alert triage and `sec-ir` incident response/forensics — proactive, adversary-focused intelligence production: what makes information 'intelligence'; IOCs vs TTPs and the Pyramid of Pain (detect on behavior, not atomic indicators); MITRE ATT&CK as shared language, coverage analysis and actor profiling; the intelligence lifecycle and why the direction/requirements phase is the common failure; avoiding analytic bias with ACH and disconfirming evidence; attribution done with humility (activity clusters vs nation-state, the Diamond Model, false flags, calibrated confidence); Diamond Model vs Cyber Kill Chain and pivoting; feeds vs finished intelligence; strategic/operational/tactical products and writing for the audience; good reporting (BLUF, observed-vs-assessed); using CTI to improve SOC signal-to-noise and seed hunts; sharing via ISACs and STIX/TAXII and the Traffic Light Protocol; critically assessing vendor APT claims; and measuring value by decisions changed, not vanity metrics)
- [x] tc-devsecops — DevSecOps Engineer — 2026-12-29 (14 q; placed in `sec` cube, field `tech`; distinct from `sec-appsec` code-focused application security — deliberately scoped to the pipeline/platform and automation: DevSecOps vs appsec and what 'shift left' means in practice; the secure CI/CD toolchain (SAST/SCA/secrets on PRs, IaC and container scanning, DAST against a test deploy — fast early, deep later) and SAST/DAST/SCA distinctions; risk-based build gating and why noisy gates get bypassed; secrets management (never in the repo, managers with short-lived/dynamic creds, OIDC federation over static keys); securing IaC (Checkov/tfsec, policy-as-code with OPA, hardened modules, drift); container security across build/registry/runtime (minimal non-root images, signing/SBOM, admission control, Falco); software supply-chain security (SBOM value post-Log4Shell, SLSA, signing); DevSecOps as culture — enabler not gatekeeper, paved roads and secure defaults; vulnerability prioritization by exploitability/reachability (KEV, EPSS) not raw CVSS; responding to developer friction as a tuning signal; extending into cloud posture (CSPM, least-privilege IAM, CNAPP and toxic combinations); frameworks (OWASP incl. CI/CD Top 10, NIST SSDF, CIS, SLSA); zero-day rapid response via SBOM and interim mitigations; and program maturity measured by outcomes)
- [x] fin-trustofficer — Trust Officer / Trust Administrator — 2026-12-29 (14 q; placed in `finspec` cube, field `fin` — administering trusts as a corporate fiduciary: the role vs a financial advisor; fiduciary duty and its components (loyalty/no self-dealing, prudence, impartiality between income and remainder beneficiaries, following the document/intent, duty to account); revocable vs irrevocable trusts and why giving up control removes estate tax; interpreting ambiguous trust language (intent, letters of wishes, state default law, counsel, petitioning for instructions); discretionary distributions and the HEMS/ascertainable standard, documenting the rationale; the Prudent Investor Rule (UPIA — portfolio-level prudence, diversification, process-not-results); income vs principal, the UPIA and unitrust/power-to-adjust for impartiality; trust settlement at death and step-up in basis; handling distressed beneficiaries and saying a reasoned 'no'; OCC Reg 9 oversight, account reviews, conflict/self-dealing limits, AML/BSA; successor-trustee duty to review a prior trustee's decisions; corporate vs individual trustee value (permanence, expertise, impartiality, accountability); the income-vs-remainder conflict in practice; and motivation/fit)
- [x] fin-valuation — Business Valuation Analyst — 2026-12-29 (14 q; placed in `finspec` cube, field `fin`; distinct from `hs-appraiser` real-estate fee appraisal and `fin-reanalyst` real-estate investment — valuing companies/equity interests: the role and purpose-specific contexts (409A, PPA, tax, litigation, M&A, ESOP) and why the same company has different values; the three approaches (income/market/asset) and when asset dominates; building and defending a DCF (free cash flow, terminal value via Gordon Growth or exit multiple, worked example, why terminal value dominates); the discount rate (WACC vs cost of equity, CAPM build-up, size and company-specific premiums for private firms, matching rate to cash flow); the guideline public company method (comparability, EV/EBITDA vs P/E, selecting and adjusting multiples, EV-to-equity bridge); standards of value (fair market vs investment vs fair value and why the wrong one is fatal); DLOM vs control premium/minority discount; 409A valuations (safe harbor, OPM/PWERM allocation across share classes, why common < preferred); purchase price allocation, intangibles (relief-from-royalty, excess earnings) and goodwill impairment; normalizing private financials (owner comp, non-recurring/non-operating items); defensibility via standards (USPAP/SSVS), documentation and reconciliation; reconciling divergent approaches without averaging; independence under client pressure; and motivation/fit)
- [x] bk-subrogation — Subrogation Analyst / Specialist — 2026-12-29 (14 q; placed in `bk-spec` cube, field `bank` — recovering paid losses from the at-fault party: what subrogation is and how it prevents double recovery; screening for recovery potential (responsible third party, provable liability, real source of recovery, judgment-proof defendants); comparative fault and how pure/modified/contributory rules scale recovery by state (worked 60%-fault example); the subrogation lifecycle (identify → investigate → demand → negotiate → arbitration/litigation → collect/close) against the SOL clock; the made-whole doctrine and limited-funds cases; waivers of subrogation in construction/lease/vendor contracts; negotiating from a documented liability-and-damages file; intercompany arbitration (Arbitration Forums) vs litigation; why the statute of limitations is the cardinal deadline and how to diary and file protectively; calculating recoverable damages (indemnity paid + deductible, ACV/depreciation, scaled by fault); collectability judgment when the at-fault party is uninsured (UM coverage); lien recovery in injury/health claims (ERISA self-funded plans, common-fund doctrine); salvaging a missed recoverable file; and why recoveries hit the bottom line)
- [x] gv-publicworks — Public Works Director / Manager — 2026-12-28 (14 q; placed in `gov-core` cube, field `gov`; distinct from `gv-admin` whole-municipality city manager — the infrastructure-operations role: streets and pavement management (PCI, preservation-first beats worst-first), water/sewer/stormwater, fleet and facilities; water-main-break response (isolate smallest section, boil-water trigger on pressure loss, document for asset planning); capital improvement programs risk-ranked with only year-one committed; budgets and the cost of deferred maintenance; public procurement and QBS for engineering; MS4/NPDES stormwater six minimum measures; snow/storm emergency ops with crew-safety limits; Lead & Copper Rule inventory/corrosion control; asset and lifecycle management; trenching/work-zone safety; constituent service; and incident command for a major failure)
- [x] gv-transitplanner — Transit / Transportation Planner — 2026-12-28 (14 q; placed in `gov-core` cube, field `gov`; distinct from `en-transport` traffic engineer and `gv-planner` land-use planner — public-transit service planning: the ridership-vs-coverage trade-off as a board values choice; ridership analysis (APC/farebox, boardings per revenue hour) and honest forecasting; GTFS static vs realtime powering trip planners; Title VI disparate-impact/burden analysis and LEP as the ethical core; FTA funding (5307/5339/CIG) and the MPO fiscally constrained plan; NEPA CE/EA/EIS and alternatives analysis; public engagement done early and in-language with the loop closed; first/last-mile and complete streets; network redesign; ADA fixed-route and the 3/4-mile paratransit obligation; and diagnosing ridership decline — reliability vs demand vs self-inflicted cuts)
- [x] gv-housing — Affordable Housing / HUD Program Specialist — 2026-12-28 (14 q; placed in `gov-core` cube, field `gov`; administering federal housing assistance — HCV/Section 8 tenant-based vs public housing unit-based vs CDBG/HOME block grants vs LIHTC (IRS/state, not HUD) and how they layer; eligibility and income certification (AMI limits, third-party verification, adjusted income with deductions, ~30% tenant share); NSPIRE replacing HQS/UPCS and pass-before-pay; Fair Housing Act protected classes, source-of-income protection, reasonable accommodations and affirmatively furthering fair housing; waitlists run on a written admissions policy with documented preferences; landlord recruitment/retention via reliable inspections and payment; annual/interim recertifications and overpayment-vs-fraud; HUD reporting (50058, SEMAP, IDIS); conflict-of-interest ethics; and compassionate casework)
- [x] hs-reassetmgr — Real Estate Asset Manager — 2026-12-28 (14 q; placed in `hosp-core` cube, field `hosp`; distinct from `hs-property` day-to-day property management and `fin-reanalyst` deal underwriting — the ownership-level value/return role: value ≈ NOI ÷ cap rate and the two levers (grow NOI, compress cap rate by de-risking); NOI buildup (GPR→EGI→NOI) and what sits below the line (debt service, capex, TI/LC); asset business plans and hold strategy; leasing oversight and net effective rent after concessions with staggered rollover; capital allocation split into necessary vs return-on-cost discretionary; investor reporting vs plan and lender covenant compliance (DSCR, LTV) with bad news early; hold/sell analysis and disposition timing; refinancing and refinance risk; major-tenant rollover; underperformance variance analysis vs underwriting; and the rate/cap-rate macro)
- [x] hs-fitnessdir — Fitness / Health Club General Manager — 2026-12-28 (14 q; placed in `hosp-core` cube, field `hosp`; distinct from `hs-clubmgr` board-governed member-owned private club — the commercial gym operator: owning the membership P&L, net member growth as the key number; a real sales funnel sold honestly; retention economics (keeping beats acquiring) driven by early usage and onboarding, catching drop-off before cancellation; group fitness for retention and PT as profit center off assessments; recruiting/certifying/developing trainers; safety and liability (CPR/AED and a drilled emergency action plan, equipment PM and tag-out, waivers, incident reports); facility cleanliness and equipment lifecycle reserve; P&L with payroll scheduled to traffic; billing/cancellation dispute handling and win-backs; health-club consumer/ADA compliance; and community as the moat price can't touch)
- [x] md-contentstrat — Content Strategist — 2026-12-28 (14 q; placed in `media-core` cube, field `media`; distinct from `sm-content` campaign/SEO content marketing and `md-techwriter` technical documentation — the upstream planning discipline (Halvorson framing): content audits (quantitative inventory + qualitative evaluation → keep/revise/consolidate/remove, surfacing ROT); gap analysis from user needs, search/support data and the journey into a prioritized roadmap; content modeling and structured content separating content from presentation for reuse/omnichannel; IA vs taxonomy vs metadata and controlled vocabulary for findability; voice (constant) vs tone (flexes) and messaging frameworks usable without you present; content governance, lifecycle and editorial workflows as the antidote to content rot; SEO alignment via intent/structure without keyword-stuffing; measurement tied to each content's goal (task success, deflection, conversion) over pageviews; CMS migrations (audit first, redirects for SEO); and advocating quality over publishing more)
- [x] fa-indirecttax — Indirect / Sales & Use Tax Analyst — 2026-12-27 (14 q; placed in `accops` cube, field `fin`; distinct from `fa-tax` general income-tax role — pure transaction-tax specialty: the role as transaction-level/multistate/documentation-heavy vs annual income tax, nexus as the connection that triggers a collection duty (physical presence — office/employees/inventory/3PL/FBA stock), the post-Wayfair economic-nexus shift (dollar/transaction thresholds, e.g. $100k/200, many states now dropping the transaction prong), taxability determination driven by jurisdiction + product/service + customer/use with SaaS as the inconsistent example, self-assessed use tax on untaxed taxable purchases found via the AP/purchase register, exemption/resale certificates collected valid-and-complete before exempting and retrievable in audit (missing cert = seller assessed), the monthly compliance cycle (pull by jurisdiction → reconcile to GL → file/pay by varying deadlines → document), audit defense (scope it, organize docs, know exposure — missing certs and unaccrued use tax are the top findings), tax engines (Avalara/Vertex) as only as right as product mapping and exemption data, combined state+local+district destination-based rates at address level not ZIP, a two-year-unregistered-state scenario (quantify from the nexus date, VDA to limit lookback and waive penalties), handling genuinely unclear rules (research authority, document the defensible position, PLR/outside advice when material), and an accuracy/detail fit)
- [x] en-powersystems — Power Systems Engineer — 2026-12-27 (14 q; placed in `en-spec` cube, field `eng`; distinct from `en-elec` general electrical/controls EE — the system-level studies-and-protection specialty: the four classic studies (load flow, short-circuit, protective-device coordination, arc-flash) run in ETAP/SKM/EasyPower, load flow as the steady-state voltages/power-flows solve that finds overloads and voltage problems (ANSI C84.1 Range A ±5%), short-circuit for verifying equipment interrupting ratings and feeding protection with three-phase for max duty, coordination as tripping the nearest device first while upstream holds shown on TCC plots trading selectivity against let-through energy, arc-flash incident energy per IEEE 1584 driving NFPA 70E labels/PPE and reduced by faster clearing, relay functions by ANSI number (50/51 overcurrent, 87 differential, 27/59, 81, 67, 21), transformer specification with impedance as the key voltage-regulation-vs-fault-duty trade-off and delta-wye for grounding/harmonics, grid interconnection (fault contribution, protection, anti-islanding per IEEE 1547, voltage impact), IEEE as technical guidance everywhere vs mandatory NERC standards for the bulk electric system, power factor correction with capacitors and the harmonic-resonance caveat, a new-load scenario (rerun load flow → short-circuit → coordination → arc-flash then recommend), model-trust discipline (verify utility data/nameplates/cable lengths/as-built one-line, sanity-check outputs), and an analytical-rigor-plus-real-safety-stakes fit)
- [x] en-hydrology — Water Resources / Hydrology & Hydraulics Engineer — 2026-12-27 (14 q; placed in `en-spec` cube, field `eng`; distinct from `en-water` treatment-process engineer and `en-civil` structural — surface-water/drainage/flood focus: hydrology (how much runoff) vs hydraulics (how it moves), runoff estimation (Rational Method Q=CiA for small sites vs NRCS curve-number hydrograph in HEC-HMS for larger watersheds), design storms as an annual-exceedance-probability event with rainfall from NOAA Atlas 14 and the 100-year = 1% annual chance (not once a century), detention (controls peak rate) vs retention (controls volume and infiltrates) sized so post-development doesn't worsen downstream, culvert sizing by the worse of inlet vs outlet control checking headwater and outlet velocity, HEC-HMS (runoff hydrographs) vs HEC-RAS (water-surface profiles, 1D vs 2D), FEMA concepts (base flood/100-yr SFHA, floodway that must stay clear within ~1-ft surcharge, flood fringe for elevated development) and CLOMR (conditional pre-construction) vs LOMR (post-construction map change) vs LOMA, green infrastructure/LID mimicking natural hydrology with the soils/groundwater limitation, MS4 as the NPDES municipal stormwater permit driving post-construction and construction (SWPPP) controls, time of concentration and why development shortens it and raises peaks, a subdivision-vs-worried-neighbors scenario (model pre/post, size detention to not worsen downstream, be honest about the design-storm limit and volume), defensible modeling (verify inputs, accepted methods, transparent assumptions, defend honest results not curve-fit), and an analytical-plus-public-safety fit)
- [x] tr-wellpump — Water Well Driller / Pump Installer — 2026-12-27 (14 q; placed in `trades-core` cube, field `trades` — drilling/completing water wells and installing pumps: the two linked jobs (construct the well, then make it deliver water), drilling methods by geology (mud rotary for unconsolidated, air rotary for hard rock, cable-tool slow but informative), annular grouting as the key sanitary seal keeping surface contamination from following the casing down, aquifers and confirming yield with a draw-down/pump test rather than promising a number, submersible (deep, efficient, standard) vs jet pumps with the shallow-jet ~25-ft suction-lift limit set by atmospheric pressure, pump sizing to required GPM and total dynamic head matched to the pump curve and never exceeding well yield (over-pumping runs it dry and destroys it), the pressure tank providing draw-down so the pump doesn't short-cycle with pre-charge ~2 psi below cut-in and the waterlogged-bladder failure, a bacteria-positive scenario (shock chlorinate and re-test; recurring contamination means find the entry path — bad cap/seal/grout — not just re-chlorinate), well codes and setbacks separating wells from septic/contamination plus casing-above-grade, systematic no-water troubleshooting (power/switch/tank before pulling the pump), safety (rotating drill steel, electrical, overhead power lines when raising the mast, heavy lifting), a sand-pumping scenario (under-development or wrong screen/pack — develop the well, fix the cause not just filter), and a skilled-essential-tangible-result fit)
- [x] tr-hydraulics — Hydraulic / Fluid Power Technician — 2026-12-27 (14 q; placed in `trades-core` cube, field `trades` — installing/maintaining/troubleshooting pressurized-fluid systems: contamination as the cause of most failures and the cleanliness discipline (micron clearances, filtration, sealed breathing reservoir, even filtering new oil, ISO cleanliness codes), the core concept that flow determines speed and pressure determines force with the pump making flow not pressure and the relief valve capping pressure, the component chain (reservoir → pump → relief → directional valves → cylinders/motors → filter → tank), reading ISO schematics by tracing flow pump-to-actuator-to-tank with valve envelopes as positions and dashed pilot/drain lines, pump types (gear rugged/cheap, piston high-pressure/efficient/variable, vane between) and why a variable piston pump saves energy/heat, diagnosing a slow cylinder as a flow problem (pump output, internal leakage past seals/valves, flow controls) and a cylinder-bypass test, overheating as flow across a pressure drop (relief dumping, internal leakage, failed cooler), hose/seal practice and the fluid-injection injury (never feel for a leak by hand, use cardboard), stored-energy safety (LOTO, relieve all pressure including accumulators, verify zero, mechanically block raised loads), accumulators storing energy (nitrogen charge) needing bleed-down before service, a noisy-sluggish-startup scenario (cavitation/aeration — check the suction side and prime, cavitation = vapor from poor inlet vs aeration = air leak), measure-under-load diagnosis over parts-swapping, and a rewards-real-understanding fit)
- [x] tr-commrefrig — Commercial Refrigeration Technician — 2026-12-27 (14 q; placed in `trades-core` cube, field `trades`; distinct from `tr-hvac` comfort cooling — commercial refrigeration specialty: same cycle but lower/sub-zero temps, year-round, with product/food-safety stakes and rack systems and defrost, the refrigeration cycle (compressor → condenser → metering device → evaporator, moving heat not making cold, phase changes at condenser/evaporator), superheat (protects the compressor from liquid slugging, shows evaporator feed) and subcooling (liquid charge/condenser performance) and charging a TXV system to subcooling, TXV (modulates to hold superheat across loads) vs fixed orifice, supermarket parallel-compressor racks on shared circuits staged to match load with remote condensers and oil management, freezer defrost (electric vs hot-gas with drain heat so meltwater doesn't refreeze) and an iced-coil diagnosis (failed heaters/timer/termination sensor or frozen drain), EPA 608 (no venting — recover; Type II for high-pressure commercial; fix leaks, keep records), proper evacuation with a micron-gauge vacuum decay test then charge by weight verified with superheat/subcooling, find-and-fix leaks rather than top off, a warm-reach-in diagnosis (airflow/coils/fans/gaskets first then gauge up), electronic case controllers running EEVs/defrost/alarms/temperature logging cross-checked against the fundamentals, safety (LOTO, frostbite/eye protection, don't trap liquid, ventilate for refrigerant, purge with nitrogen when brazing), using logged defrost history to catch an intermittent fault, and an essential-urgent-technically-deep fit)
- [x] tc-embeddedlinux — Embedded Linux / BSP Engineer — 2026-12-26 (14 q; placed in `swe` cube, field `tech`; distinct from `hw-fw` bare-metal firmware and `hw-embed` hardware — higher-level embedded systems software: the role as making Linux run on custom hardware and what a BSP contains, the staged ARM boot flow (boot ROM → SPL that inits DRAM → U-Boot → kernel + DTB → init) and reading which handoff failed, the device tree as a description of non-discoverable hardware letting one kernel serve many boards with driver binding by `compatible` string, kernel configuration from a defconfig with config tracked in VCS and changed incrementally, a silent-board bring-up method (check power/clocks/straps and console UART/baud before suspecting software), Yocto vs Buildroot trade-offs and layers, character vs block vs network drivers and building on subsystem frameworks (IIO/I2C/SPI), cross-compilation toolchains and matching the target libc/ABI, debugging a kernel oops/panic by reading PC and stack and symbolizing with vmlinux/addr2line plus earlycon for early hangs and KASAN for memory bugs, minimal root filesystems (BusyBox, musl, stripping, read-only root with overlay), flash storage handling (eMMC/SD as managed block devices vs raw NAND needing MTD/UBI/UBIFS and never a plain block FS on raw NAND), diagnosing a non-probing driver via dmesg → compatible → clocks/regulators/pinmux and EPROBE_DEFER, U-Boot customization and its shell/TFTP boot as a bring-up tool, and a close-to-hardware fit with disciplined top-to-bottom isolation of whether a bug is hardware or software)
- [x] da-streaming — Streaming / Real-Time Data Engineer — 2026-12-26 (14 q; placed in `data` cube, field `tech`; distinct from `da-eng` general/batch data engineering — unbounded-data real-time focus: the shift from bounded batch to never-complete unbounded streams and reasoning about time/state, Kafka fundamentals (topics/partitions as the ordering+parallelism unit and why the partition key drives ordering and load), delivery semantics (at-most-once vs at-least-once vs exactly-once and how exactly-once is really done via checkpointed state plus idempotent/transactional sinks, with at-least-once + idempotent sink as the pragmatic default), windowing (tumbling/sliding/session and event-time vs processing-time), watermarks as the wait-for-stragglers dial trading latency against completeness and late-event policies, stateful processing with embedded state checkpointed to durable storage, bounded with TTL and rescalable, Flink (true record-at-a-time, low latency, rich state) vs Spark Structured Streaming (micro-batch, great if already on Spark), backpressure as a symptom to trace to the slow stage with Kafka retention buying recovery time, schema evolution via a registry with Avro/Protobuf and backward/forward compatibility (additive changes safe), windowed stateful stream-stream vs stream-table joins, fault recovery by replaying offsets from a checkpoint, measuring end-to-end latency at p99 and watching consumer lag as the leading indicator, a design for real-time per-user hourly counts, and the judgment to use streaming only where low latency earns its heavier ops cost over batch)
- [x] hc-echosono — Echocardiographer / Cardiac Sonographer — 2026-12-26 (14 q; placed in `health-clin` cube, field `health`; distinct from `hc-sono` general diagnostic sonographer — cardiac-specific echo: the sonographer acquiring diagnostic images/measurements while the cardiologist interprets, 2D/M-mode/Doppler (PW vs CW) and color and when to use each, standard acoustic windows and views (parasternal/apical/subcostal/suprasternal) and patient positioning, ejection fraction by biplane Simpson's with good endocardial borders and contrast when borders are poor, standardized chamber quantification indexed to body size at the right cardiac phase, valve assessment integrating 2D morphology with CW velocity/mean gradient and continuity-equation valve area with attention to Doppler alignment, multi-parameter regurgitation grading by color (vena contracta/PISA) rather than jet area alone, global longitudinal strain by speckle-tracking detecting dysfunction before EF falls (cardio-oncology) with vendor dependence, the sonographer's role in stress echo with the brief post-exercise capture window and matched views, assisting physician-driven TEE, recognizing and escalating urgent findings (tamponade effusion, dissection flap, mass/thrombus, critically low EF) per critical-results protocol while staying in scope, getting diagnostic images on difficult studies via positioning/breathing/machine optimization/alternate windows/contrast and honest technical-limitation documentation, ensuring reproducible measurements for serial studies, and a technical-skill-plus-real-time-problem-solving-plus-patient-rapport fit)
- [x] hc-ivtherapy — Infusion / IV Therapy Nurse — 2026-12-26 (14 q; placed in `health-clin` cube, field `health`; distinct from `hc-rn` general staff nurse — vascular-access and infusion specialty RN: the role as deep vascular-access and infusion-safety expertise with high-alert drugs and dedicated monitoring time, access types (peripheral/midline vs central — PICC/tunneled/port) chosen by therapy duration and what's infused (pH/osmolarity/vesicant), difficult peripheral-IV technique including ultrasound guidance and limiting attempts before escalating, central-line care and CLABSI prevention via aseptic technique and 'scrub the hub' and the bundle, extravasation as an emergency (stop infusion, leave catheter to aspirate, follow the drug-specific protocol) vs infiltration, recognizing and managing infusion reactions up to anaphylaxis by stopping/slowing at first sign and escalating fast, safe infusion-pump use with smart-pump dose-error-reduction libraries and independent double-checks on high-alert drugs and line-first troubleshooting, drug/fluid compatibility (verify before co-administering, flush/separate lumens, involve pharmacy), hazardous-drug/chemo safe handling (certification, PPE, closed-system transfer devices, rigorous verification, central access for vesicants), home-infusion patient education with teach-back and red-flag recognition, verifying central-line patency and blood return before infusing and never forcing a flush, prioritizing multiple infusion patients by acuity/timing and speaking up when over safe capacity, de-escalating an anxious needle-averse patient with comfort measures and autonomy, and a hands-on-skill-plus-high-stakes-safety-plus-patient-relationship fit)
- [x] hc-surgsched — Surgery Scheduler / OR Coordinator — 2026-12-26 (14 q; placed in `hcare` cube, field `health`; the OR coordination-hub administrative role, distinct from clinical roles — turning a surgeon's decision to operate into a ready, scheduled case: the role as the communication hub whose failures cascade into day-long delays, complete and accurate case posting (procedure, correct laterality/side, realistic duration, anesthesia, special needs) as the root of day-of success, block scheduling and OR utilization economics with block release to keep pricey capacity full, surgeon preference cards as the per-procedure resource list the team pulls from and the cost of outdated cards, insurance authorization as a hard gate before surgery with authorized codes matching the actual procedure and early escalation of at-risk auths, coordinating equipment/implants/loaner trays/vendors with enough lead time for sterile processing to turn trays around, prioritizing add-ons and emergencies by clinical acuity with the charge nurse/anesthesia and communicating bumps fairly, serving as the single point of truth across surgeons/anesthesia/pre-op/PACU/SPD/materials, resolving room/time conflicts by block/policy and alternatives before escalating true standoffs while staying neutral, managing day-of delays by informing waiting (often NPO) patients and reworking options, keeping the schedule accurate (verify, one source of truth, double-check laterality/procedure since it feeds consent and the time-out), learning scheduling systems by understanding the workflow first, tracking metrics (utilization, on-time first starts, turnover, cancellation reasons) to fix root causes, and a detail-oriented-calm-diplomatic-anticipatory fit)
- [x] fs-tradingops — Investment / Trading Operations Analyst — 2026-12-26 (14 q; placed in `finspec` cube, field `fin`; distinct from `fin-wealthops` client/brokerage operations — institutional trading/back-and-middle-office post-trade: the role as the control layer ensuring executed trades settle correctly and the books match reality, the trade lifecycle end to end (capture → validate/match → confirm/affirm → clear → settle via delivery-versus-payment → reconcile → investigate breaks), confirmation (stating terms) vs affirmation (agreeing they match) done early to prevent fails, the settlement cycle and US equities' 2024 move to T+1 and the operational pressure it creates, reconciliation breaks investigated to root cause distinguishing timing from true economic differences, failed settlements caused by missing securities/bad SSIs/unmatched details and resolved by cause, daily position and cash reconciliation against custodians/counterparties as a core control, corporate actions (mandatory vs voluntary) with deadline discipline on voluntary elections, how OTC derivatives ops differ (long-lived bilateral ISDA contracts, lifecycle events, collateral, central clearing and reporting post-2008), collateral/margin management (initial vs variation margin) as a counterparty-risk control, operational-risk controls (segregation of duties, four-eyes/maker-checker, exception monitoring), straight-through processing automating the standard flow while humans handle exceptions, a systematic response to a large unexplained cash break with early escalation, and a precision-plus-systematic-problem-solving-under-deadline fit)
- [x] trn-dotsafety — DOT / Fleet Safety & Compliance Manager — 2026-12-25 (14 q; placed in `trans-core` cube, field `trans`; distinct from `tl-fleet` broad fleet operations — FMCSA regulatory safety-compliance management: the role as regulatory and crash-risk management not paperwork, the CSA program and its seven SMS BASICs weighted by severity/recency vs peers and clean inspections offsetting, the property-carrier hours-of-service limits worked through (11-hour drive inside a continuous 14-hour window, 30-min break after 8 hrs driving, 60/70 in 7/8 days, 34-hour restart) and that a long break doesn't extend the 14-hour window, the ELD mandate with exceptions (short-haul 150-air-mile, pre-2000 engines) and managing edits/unassigned time/malfunctions, the complete driver qualification file and the easy-to-miss annual MVR review and violation list, the DOT drug-and-alcohol program (Part 382/40, random rates set annually, MRO, return-to-duty) and the Clearinghouse full/annual queries and prohibited status, perpetual audit readiness with mock audits and the Satisfactory/Conditional/Unsatisfactory safety rating and DataQs, Part 396 vehicle maintenance (DVIRs, annual inspection, out-of-service brakes/tires/lights, PM program), CDL/medical-certificate tracking, post-accident steps and the accident register and crash preventability, building a coaching-not-punishing safety culture, a near-HOS-limit vs. key-customer scenario (stop at the limit, relay/another driver, honest ETA, fix the planning), leading vs lagging metrics, and a regulatory-command-plus-people-skills fit)
- [x] md-techwriter — Technical Writer / Documentation Specialist — 2026-12-25 (14 q; placed in `media-core` cube, field `media`; distinct from `md-copywriter` copy/voice/SEO generalist — pure technical documentation craft: the role as enabling task success (adoption, fewer tickets) and how it differs from marketing copy (enable vs persuade), audience analysis (role/level/task/prior knowledge) and splitting rather than half-serving two audiences plus using proxies like tickets and search terms, task-based minimalist instruction writing (numbered single-action imperative steps with visible results, failure paths), structuring a doc set around user tasks with separated concept/task/reference content and searchable standalone topics, topic-based/structured authoring and DITA (concept/task/reference) enabling single-sourcing, the docs-as-code workflow (Markdown/rST in Git, PR review, static-site generator, CI/CD, Vale linting), API documentation (OpenAPI-synced reference plus quickstart/auth/tutorials with tested runnable samples and honest errors), extracting from SMEs with prep and draft-then-correct and a final accuracy review, consistency via a style guide/glossary/templates/automated linting, single-sourcing to avoid duplication drift (content references, includes, variables, link-don't-copy), measuring by task success/ticket deflection/search analytics/in-doc feedback and the pageview vanity-metric trap, release notes and versioned docs with docs in the definition of done, a thin-info-tight-deadline-no-SME scenario (mine PRs/specs/tests, draft honestly, flag gaps, ship accurate-but-smaller not confident-but-wrong), and a reader-empathy-plus-fast-learning fit)
- [x] hs-banquet — Banquet / Catering Operations Manager — 2026-12-25 (14 q; placed in `hosp-core` cube, field `hosp`; distinct from `hs-event` catering/event planning-and-sales and `hs-fnb` multi-outlet F&B P&L — the floor-execution role that delivers what sales sold: the role vs catering sales (execute the BEO flawlessly on the day), the BEO as the single source of truth read and pre-conned with all departments, room sets and floor plans (rounds, theater, classroom, U-shape, reception) within fire-code capacity/egress and inspected before doors, guarantee counts and oversets (~5%) worked through with billing at guarantee-or-actual-whichever-is-higher, service styles (plated/buffet/family-style/French/Russian/action stations) chosen by budget/count/room/timing, staffing from style/count/standard with captain-led teams and pre-shift briefings and labor-cost discipline, pacing a plated dinner by working backward from the program and firing in sync by sections, partnering with the kitchen on counts/special meals/fire times and allergen handling, accurate event costing and the reconciled final invoice, responsible alcohol service and dram-shop liability, turning a room between functions by staging ahead, calm real-time problem recovery with quiet client communication, a 150-guaranteed-180-show scenario (confirm count, alert kitchen/captain, stretch plating/add seating within capacity, flag the client, bill on actual), and a detail-composure-leadership-hospitality fit)
- [x] tr-appliance — Appliance Repair Technician — 2026-12-25 (14 q; placed in `trades-core` cube, field `trades` — field diagnosis/repair of major home appliances with heavy in-home customer contact: the role as diagnose-accurately/fix-safely/be-a-professional-guest and misdiagnosis as the top callback cause, a methodical diagnostic process (interview the customer, verify the complaint and power/codes, reason from how the system works, isolate and confirm with a meter, test the fix through a full cycle), multimeter use (continuity/resistance to find opens like a blown thermal fuse reading OL vs an element's low resistance, voltage to confirm power, test de-energized where possible), sealed systems and the EPA 608 line (many 'not cooling' calls are defrost/fan/control/dirty-coil not sealed-system), refrigerator no-cool troubleshooting (simple checks, compressor/fans, failed defrost frosting the evaporator, sensors), dryer no-heat (element/burner through thermal fuse and thermostats, and a blown thermal fuse signaling a clogged vent that's also a fire hazard — fix the cause), washer drain/spin faults (clogged pump/filter, the lid-switch safety interlock, drive components, unbalanced load), dishwasher clean/drain (clean filter/spray arms and confirm hot water/use first, then pump/valve/float, the disposal knockout plug), gas-appliance safety (smell gas → shut off/ventilate/no sparks/evacuate, leak-test not with a flame, CO from bad combustion/venting), the microwave HV capacitor holding a lethal charge even unplugged, reading the model-specific wiring diagram to pick test points, honest repair-vs-replace guidance (repair nearing ~half of replacement on an old unit → replace), professional in-home conduct and callback handling, and a diagnostic-discipline-plus-honesty fit)
- [x] tr-poolspa — Pool & Spa Service Technician — 2026-12-25 (14 q; placed in `trades-core` cube, field `trades` — route maintenance plus equipment repair with water chemistry at the core: the role as keeping water clean/balanced/safe and servicing the equipment (balance protects health and the customer's plaster/equipment), the key parameters and ranges (pH ~7.2–7.8 ideal 7.4–7.6, free chlorine ~1–3 ppm, total alkalinity 80–120 ppm, calcium hardness ~200–400 ppm, CYA) balanced together because they interact, free vs combined vs total chlorine and chloramines as the 'chlorine smell'/irritation signal fixed by breakpoint chlorination (~10× combined), pH control (effectiveness and corrosive/scaling, acid down / soda ash up, alkalinity as buffer), cyanuric acid as UV sunscreen for chlorine (too little burns off, too much over-stabilizes, lower only by dilution), the Langelier saturation index (negative corrosive/etching, positive scaling), circulation and filtration (pump→filter/heater→return, turnover, sand/cartridge/DE, rising pressure = clean it), pump no-prime (suction-side air leak/clog, bad lid O-ring) and no-start (power, hum from seized bearing/start capacitor, tripped overload), diagnosing and fixing a green (algae) pool (test, balance pH, shock, brush, run filtration, clean filter, then root cause), chemical safety (never mix chlorine+acid → toxic gas, add chemical to water, store separated, PPE, SDS), drain-entrapment safety (VGB Act anti-entrapment covers, a cracked cover is urgent) and Certified Pool Operator/health-dept rules, salt chlorine generators (electrolyze salt to chlorine in-line, keep salt in range, clean cell scale, watch rising pH/CYA/LSI), a storm-plus-party cloudy-pool scenario (clear load and clean loaded filter, test, balance, shock to breakpoint, run filtration, clarifier, recheck), and a chemistry-understanding-plus-reliability fit)
- [x] tr-septic — Septic System Installer / Service Technician — 2026-12-25 (14 q; placed in `trades-core` cube, field `trades` — install/inspect/pump/repair onsite wastewater systems as regulated environmental work: the role and a septic system as a small treatment plant (tank + soil, not just storage), how a conventional system treats waste (gravity to tank, solids settle as sludge/scum floats/bacteria digest/baffles retain, effluent to the drainfield where the soil does final treatment), why soil evaluation and the perc test drive the whole design (drainage rate and depth to water table/bedrock size the field; too slow clogs, too fast doesn't treat), components (sewer line, tank, baffles/tees, risers, effluent filter, distribution box, pump/dosing chamber, laterals) and how each fails, alternative systems for bad sites (mound, pressure dosing/LPP, aerobic treatment unit, media filters — better treatment, more cost/maintenance), pumping intervals (commonly ~3–5 years, measure sludge/scum) and why skipping it clogs the field, what an inspection checks (sludge/scum, baffles, filter, liquid level, d-box, pump/floats/alarm, drainfield signs), diagnosing a backup house-outward (sewer clog, tank level, filter, baffles, d-box, pump, then failing field), why drainfields fail (biomat/solids carryover, hydraulic overload, compaction/roots, grease/chemicals, age), honest guidance that additives generally aren't needed and some harm, confined-space tank-gas safety (toxic H2S, explosive methane, oxygen deficiency — never enter, rescuers have died) plus trench/utility/biohazard safety, permits/approved-design/setbacks/inspection-before-cover and installer licensing, a surfacing-effluent scenario (secure the biohazard, diagnose before condemning the field, honest options), and an understanding-plus-honesty fit)
- [x] gv-eligibility — Eligibility Specialist / Benefits Caseworker — 2026-12-24 (14 q; placed in `gov-core` cube, field `gov`; distinct from `gv-social` casework/counseling — rules-based public-benefits determination (SNAP/Medicaid/TANF): the interview-verify-apply-decide role with human stakes, verification of what the program requires with acceptable proof and data matches, the non-judgmental eligibility interview, going by the current manual/bulletins not memory, caseload triage by deadline with expedited SNAP first, determination accuracy and overpayments/underpayments, case documentation and the basis for decisions, processing reported changes with proper written notice and appeal rights, suspected-fraud referral (clarify first, don't accuse), confidentiality and not browsing unassigned cases, de-escalating upset applicants and explaining appeal rights, an urgent-need-missing-verification scenario using expedited rules, eligibility-system accuracy, and detail-plus-empathy fit)
- [x] gv-vitalrecords — Vital Records Registrar / Deputy Clerk — 2026-12-24 (14 q; placed in `gov-core` cube, field `gov`; distinct from `gv-clerk` court/admin clerk — legal life-event record stewardship: the role as registering and safeguarding birth/death/marriage records and issuing certified copies, why accuracy is critical and errors follow people for life, determining entitlement to a certified copy as identity-theft protection, fraud risks (identity theft, forgery, deceased-identity) and safeguards, statutory amendments recorded-not-erased and sometimes needing a court order, confidentiality and no curiosity lookups, going by current statutes/state-registrar guidance, compassionate public service across grief and celebration, death registration and its time-sensitivity, electronic registration and entry accuracy, delayed registration and its extra scrutiny, certified vs informational copies, a distraught-widow-missing-registration scenario, and the precision-plus-care fit)
- [x] gv-weights — Weights & Measures Inspector — 2026-12-24 (14 q; placed in `gov-core` cube, field `gov`; distinct from `gv-inspector` building codes — commercial-measurement consumer protection: the role as ensuring accurate/fair measuring for consumers and honest businesses, NIST Handbook 44 tolerances and test procedures and acceptance vs maintenance tolerances, scale testing with certified weights across the range/shift tests, fuel-dispenser accuracy with a certified prover and why fuel is a priority, package net-content checking via HB133 sampling and tare, scanner price verification focused on overcharges, calibration and NIST traceability of the inspector's own standards, enforcement by removing/tagging non-conforming devices and when it escalates to penalties, the device/commodity range, impartiality and refusing favors as the program's whole value, documentation that withstands dispute, professional merchant interaction, a short-delivering-dispenser scenario, and the precision-plus-integrity fit)
- [x] hs-camanager — Community Association / HOA Manager (CAM) — 2026-12-24 (14 q; placed in `hosp-core` cube, field `hosp`; distinct from `hs-property` rental property management — board-governed association management: the manager-advises-board-decides relationship, the governing-document hierarchy (law/CC&Rs/articles/bylaws/rules) and higher controls on conflict, reserves and the reserve study and the cost of underfunding, building/managing the budget and the dues-vs-maintenance trade-off, consistent documented covenant enforcement with due process, board/member meeting support (notice/quorum/minutes), vendor oversight with license/insurance verification, the board's fiduciary duties and manager integrity/conflicts, handling angry owners and fixing genuine errors, association insurance (property/D&O/fidelity), CAM licensing, consistent delinquency collections, a furious-owners-special-assessment scenario tied back to reserves, and the finance/law/people-balance fit)
- [x] hs-visualmerch — Visual Merchandising Manager — 2026-12-24 (14 q; placed in `hosp-core` cube, field `hosp`; distinct from `hs-merchandiser` retail buyer — in-store product presentation to drive sales: VM as commercial not decoration, planograms and data-driven placement and eye-level value, store layout and customer flow (decompression/focal/destination-deep), effective windows with one clear idea, maintaining brand standards across stores with directives and a feedback loop, planning/executing seasonal resets and floor sets, using sell-through and sales-by-location to drive and measure, lighting for attention and true color rendering, cross-functional influence without authority over buyers/stores/marketing, impulse and cross-merchandising to grow basket, space productivity and avoiding over-crowding, trends filtered through brand fit with test-before-rollout, a poorly-selling-despite-prime-placement diagnostic scenario, and the eye-plus-commercial-discipline fit)
- [x] trn-customsbroker — Licensed Customs Broker — 2026-12-24 (15 q; placed in `trans-core` cube, field `trans`; distinct from `gv-cbp` enforcement officer — the licensed trade-compliance intermediary who files CBP entries: the broker role and why importers use one, the CBP license and responsible supervision and control, HTS classification via the GRIs with section/chapter notes and binding rulings, customs valuation (transaction value, assists, the fallback hierarchy), duties/tariffs/fees driven by classification and origin (AD/CVD, 301/232, MPF/HMF), partner government agencies (FDA/USDA/EPA) and their separate releases, the ACE single window and entry data accuracy, the entry lifecycle through liquidation and corrections/protests, recordkeeping (~5 years) and the reasonable-care standard, free-trade-agreement rules of origin and not over-claiming preference, resolving held/examined shipments fast and correctly, refusing client pressure to misclassify/under-value while offering legitimate duty savings (FTZ/drawback), a new-tariff advisory scenario, and the expertise-plus-integrity fit)
- [x] ed-earlychild — Early Childhood Educator / Preschool Teacher — 2026-12-23 (placed in `edu-core` cube, field `edu` — chosen because `edu` had only 9 roles, under the 12 threshold; distinct from `ed-teacher` K-12: the role as intentional play-based learning not babysitting, developmentally appropriate practice (NAEYC's age + individual + culture considerations and the just-right zone), play as the vehicle for academic skills and the teacher's extend-don't-script role, early literacy foundations (oral language, read-alouds, phonological awareness, print awareness) before decoding, early numeracy (one-to-one correspondence vs rote counting, cardinality, sorting/patterns/measurement), observation-based authentic assessment against milestones and knowing when to flag/refer not diagnose, strengths-based two-way family partnership including language barriers, behavior as communication with prevention/teach-the-skill guidance over punishment, social-emotional development and self-regulation and teacher modeling, active supervision and name-to-face counts and health/safety/CPR/mandated-reporting, state-set ratios as hard limits to respect and flag, inclusion and IFSP vs IEP and collaborating with specialists, a 'just plays all day' parent scenario (validate, make learning visible, cite evidence, give a home role), and an eyes-open motivation)
- [x] fin-wealthops — Wealth Management / Brokerage Operations Specialist — 2026-12-23 (placed in `finspec` cube, field `fin`; distinct from `bk-advisor` advisory and `fs-fund` NAV/capital-call fund accounting — brokerage back/middle-office operations: the role as operational accuracy not advice, trade settlement and the US T+1 cycle (since May 2024) and settlement fails, account opening with CIP/KYC and correct registration before funding, ACATS account transfers via DTCC and why most rejects are data mismatches (name/account#/SSN), corporate actions (mandatory vs voluntary, record vs ex-date, never miss an election deadline), daily reconciliation of books vs custodian/DTC and clearing breaks to root cause, cost-basis maintenance and 1099-B reporting and wash sales, settlement fails and buy-ins, operations as a real compliance control layer (AML/KYC, books-and-records, customer-asset protection, reporting), brokerage/clearing/reconciliation systems and data quality, a wrong-account error-correction scenario (contain, assess, correct through proper documented process with approvals, escalate, root-cause), speed-vs-accuracy balance, a missing-dividend troubleshooting scenario (eligibility/record-ex-date, action applied, fees/withholding/reinvestment, then correct), and a detailed-work motivation)
- [x] tr-genset — Standby / Backup Generator Technician — 2026-12-23 (placed in `trades-core` cube, field `trades`; distinct from `tr-diesel` general diesel/heavy-equipment engines and `tr-indelectrician` — standby/emergency power specialty: the install-to-service scope and PM centrality, genset fundamentals (engine + alternator, governor holds frequency via rpm/poles, AVR holds voltage, controller runs the sequence), the automatic transfer switch and its sequence (monitor, start, transfer, retransfer, cooldown) and open- vs closed-transition and interlocking, preventive maintenance with battery/charging emphasis and diesel fuel-quality/microbial concern, load-bank testing and wet stacking, a cranks-but-won't-start diagnosis (fuel/air/compression or ignition, read controller codes, simplest first), controller fault diagnosis and never clearing a protective shutdown without cause, diesel vs natural-gas fuel systems (on-site limited runtime with fuel-quality concerns vs utility-fed long runtime depending on supply), electrical fundamentals (single/three-phase, voltages, AVR, phase rotation, grounding), safety with the auto-start/backfeed hazard and disabling auto-start/LOTO first plus CO/exhaust, compliance (NFPA 110 testing/maintenance, NEC install, EPA/air permits limiting non-emergency run hours), install and commissioning with a simulated-outage transfer test, a hospital generator-failed-under-load scenario (life-safety and comms first, read fault log, triage, restore safely, documented root-cause), and an on-call motivation)
- [x] tr-cabinetmaker — Cabinetmaker / Architectural Millwork — 2026-12-23 (placed in `trades-core` cube, field `trades`; distinct from `tr-carpenter` framing/finish carpentry — custom shop fabrication and architectural woodwork: the role as custom build-to-spec not stock, working from shop drawings and verifying field dimensions and flagging conflicts before cutting, materials (veneer-core plywood for stable boxes, MDF for flat paint/veneer substrate but moisture-averse, particleboard/melamine for economy, solid wood for faces/edges) chosen by spec/finish/environment/cost, face-frame vs frameless (European 32mm) casework and the 32mm hole system, joinery matched to load/look/material (dado/rabbet/dowel/confirmat for boxes, mortise-tenon and cope-stick frame-and-panel, dovetails for drawers) and always allowing for wood movement, veneer layup with book/sequence-matching and balancing both faces to prevent warp, finishing systems (lacquer, conversion varnish/2K, water-based, stain/dye/glaze) and prep, CNC for precise repetitive machining and nesting while still needing setup/verification/handwork, hardware (European hinges, load-rated slides, 32mm layout, even reveals as a quality mark), measuring/layout off a single datum not cumulative with scribe allowance and dry-fitting, installation (level reference line off the high point of the floor, anchor into structure, shim and scribe to out-of-square walls, align faces/reveals), check-as-you-go QC and shop safety (table saw/jointer guards and push sticks, MDF/fine-dust respiratory hazard), a doesn't-fit-tight-against-an-out-of-square-wall scenario (diagnose, use scribe allowance, clean correction, don't force and rack the box), and a craft motivation)
- [x] tr-firealarm — Fire Alarm Technician — 2026-12-23 (placed in `trades-core` cube, field `trades`; distinct from `tr-lowvolt` structured cabling and `tr-sprinklerfitter` water-based suppression — the install/program/inspect/test/service scope as life-safety work, NFPA 72 as the governing code (placement, circuit types, testing frequency, documentation) and the AHJ's enforcement role, initiating devices (photoelectric vs ionization smoke, fixed/rate-of-rise heat, pull stations, duct/waterflow/tamper) placed to detect without nuisance trips, notification appliances and audible-above-ambient with Temporal-3 cadence and ADA strobes with candela/spacing and synchronization, the control panel (FACP) and its Normal/Alarm/Trouble/Supervisory states, addressable vs conventional (zone-level vs device-level location) and why addressable speeds troubleshooting, panel programming and cause-and-effect against the sequence of operations then testing every input/output, inspection and testing (coordinate and put on test with the monitoring station, visually inspect then functionally test each device to the panel, test notification and comms, document deficiencies, restore and confirm), a persistent ground-fault troubleshooting by isolation (divide the circuit, inspect the segment, meter to confirm, don't just reset), supervised circuits with EOL resistors and IDC/NAC/SLC and Class A vs B survivability, system integration (elevator recall, HVAC/smoke control, door-holder release, egress unlock, equipment shutdown, sprinkler monitoring/transmission) all tested, NICET certification (levels I–IV) plus manufacturer/state licensing and electrical/LOTO/ladder safety, a recurring-nuisance-alarm scenario (diagnose cause — dirty device/wrong environment/sensitivity/failing device/wiring — fix accordingly, never just disable, use impairment procedures), and a life-safety motivation with a NICET growth path)
- [x] tr-smallengine — Small Engine / Outdoor Power Equipment Mechanic — 2026-12-23 (placed in `trades-core` cube, field `trades`; distinct from `tr-auto` automotive — small 2- and 4-stroke engines and outdoor power equipment plus heavy customer contact: 2-stroke (fires every rev, oil mixed in fuel, seizes on straight gas) vs 4-stroke (oil sump) and lubrication as the key practical difference, a no-start diagnosis in fuel/spark/compression order with fuel most common and never skipping the safety/kill switches, why carburetors cause most problems (ethanol gas goes stale and varnishes tiny jets/passages) and how to service one (clean every passage with air not wire, inspect float/needle/diaphragm, rebuild, address fuel habits), magneto/solid-state ignition and testing plug then spark and suspecting coil/air-gap/grounded-kill-wire/sheared flywheel key, compression checking and the wet test to separate rings from valves/gasket and when an internal repair isn't worth it, valve-lash adjustment at TDC compression to exact spec and how wrong lash causes hard starting, routine tune-up (oil/filter, air filter as a common culprit, plug, carb/fuel, valves, belts/lines, blade sharpen-and-balance) and seasonal fuel-storage advice, mower blade sharpening to original angle and always balancing and replacing cracked blades as a safety issue, rider electrical (battery/charging, starter/solenoid, safety interlock circuit) diagnosed with a meter and never bypassing interlocks, fuel and storage advice (fresh fuel, stabilizer, correct 2-stroke mix, ethanol-free for gear that sits), safety (disconnect the plug wire first, fuel fire/CO hazards, eye protection, blades/chains/hot parts), an honest customer-service approach to cost and recurring problems including telling someone when not to repair, and a hands-on diagnostic motivation)
- [x] sec-detection — Detection & Response Engineer — 2026-12-22 (placed in `sec` cube, field `tech`; distinct from `sec-soc` alert triage and `sec-ir` incident response — detection engineering as building and tuning capability upstream of triage: the role vs a SOC analyst, detection-as-code (version control, PR review, CI testing, deployment pipeline, rollback), MITRE ATT&CK as a threat-informed coverage map rather than a checklist to fully color in, reducing false positives by tuning on context not blanket excludes and documenting every suppression as accepted risk, what makes a good detection (high-fidelity, resilient behavior over brittle IOCs, actionable with context/runbook), telemetry gaps and silently-broken log sources, hunting as hypothesis-driven work whose output is a productized detection, a concrete noisy-rule tuning walkthrough with back-testing against true positives, SOAR automation gated by blast radius (automate safe/reversible enrichment, gate host-isolation/account-disable on fidelity and approval), program metrics (fidelity/coverage/operational impact, not rule count) and alert fatigue as the unhealthy signal, validating detections via atomic tests and purple teaming, a behavioral catch, and a new-technique-in-the-news scenario (understand behavior, check existing coverage, hunt retroactively, build and communicate honestly))
- [x] hc-pct — Patient Care Technician / CNA — 2026-12-22 (placed in `health-clin` cube, field `health`; distinct from `hc-ma` outpatient rooming — bedside care under the nurse as the team's eyes and ears, scope of practice (trained + delegated, no meds/assessment/interpretation, speak up rather than exceed), vital-signs technique and comparing to baseline and reporting changes (discreet respiration counting), ADLs with dignity and promoting independence, fall prevention (bed low/locked, call light in reach, non-skid socks, proactive rounding, high-risk plan), safe transfers and body mechanics and getting help/lifts and repositioning for pressure injuries, infection control and hand-hygiene moments, real-time accurate documentation and I&O and never charting what you didn't do, phlebotomy/EKG basics with two identifiers and bedside labeling and no interpretation, specific-and-timely escalation to the nurse, caring for a confused/combative patient and treating new confusion as a medical sign, prioritizing a heavy assignment by safety, a 'small change I reported' behavioral, and why the role)
- [x] hc-wound — Wound, Ostomy & Continence (WOC) Nurse — 2026-12-22 (placed in `health-clin` cube, field `health`; distinct from `hc-rn` staff nurse — specialty RN across wounds/ostomy/continence as a consultative, program-driving, teaching role, systematic wound assessment plus whole-patient factors and consistent measurement, NPIAP pressure-injury staging (Stage 1–4, unstageable, deep tissue injury) and never reverse-staging, prevention as a reliably-executed bundle (risk assessment, reposition/offload, support surface, moisture/skin care, nutrition, inspection including under devices), moist-wound-healing dressing selection by moisture balance, debridement methods (autolytic/enzymatic/mechanical/biological/sharp/surgical) and scope tied to certification and state practice act plus when not to debride (stable dry ischemic eschar), colonization vs infection, ostomy stoma color as an emergency sign and peristomal skin protection and output differing by ostomy type, new-ostomy teaching with return demonstration, continence and incontinence-associated dermatitis vs pressure injury, the TIME framework plus re-checking the underlying cause (compression/offloading/perfusion) when a wound stalls, changing team practice through education, and an unstageable-sacral-wound scenario weighing goals of care)
- [x] hc-endotech — Endoscopy / GI Technician — 2026-12-22 (placed in `health-clin` cube, field `health`; distinct from `hc-surgtech` OR scrub tech — the two halves (procedural assisting and scope reprocessing), the full reprocessing sequence (bedside preclean → leak test → manual clean/brush → high-level disinfection in an AER → rinse → dry → vertical storage, with documentation/traceability) and why manual cleaning is the most important step, bedside precleaning to prevent dried soil and biofilm, why reprocessing is high-stakes (semicritical device, hard-to-clean channels, documented duodenoscope/elevator outbreaks, follow the IFU exactly), assisting EGD/colonoscopy with accessory anticipation (forceps, snares, hemoclips), specimen handling with correct container/preservative and two-identifier site labeling verified against the requisition, supportive sedation monitoring within scope (no meds) and equipment readiness, scope setup/testing and leak-test meaning, PPE and strict clean/dirty separation, common procedures (EGD, colonoscopy, ERCP, EUS, therapeutic), patient prep/time-out/NPO and bowel-prep adequacy, a stop-the-line behavioral, and a failed-leak-test scenario (immediately out of service, tag, document/report, repair))
- [x] hc-optician — Optician / Dispensing Optician — 2026-12-22 (placed in `health-clin` cube, field `health`; distinct from `hc-optometrist` doctor and `hc-ophthalmic` tech — turning the prescription into eyewear (no exams/diagnosis/prescribing), reading the Rx (OD/OS, sphere +/-, cylinder/axis for astigmatism, ADD, prism) and verifying transcription, PD and fitting/segment height and why wrong PD induces prism scaling with power, lens materials (CR-39 optics vs thickness, polycarbonate impact resistance for kids/safety/rimless with lower Abbe, Trivex, high-index 1.60/1.67/1.74 for strong Rx) and honest trade-offs, coatings and treatments honestly (AR, photochromic not darkening in cars, polarized and screen readability, blue-light's limited/mixed evidence), lens designs (single vision/bifocal/progressive and edge distortion), frame selection balancing style/fit/optics (smaller centered frames for strong minus, height for progressives), ANSI Z80.1 verification on a lensometer before dispensing, frame adjustment (temples/ear bends, pantoscopic tilt, vertex, nose pads), troubleshooting dizziness/non-adaptation (verify Rx/measurements/fit, coach adaptation, refer back to the doctor if it persists), managing strong Rx thickness, recommending-vs-overselling ethics, and a first-progressives non-adaptation scenario)
- [x] fa-propertyaccountant — Property / Real Estate Accountant — 2026-12-22 (placed in `accops` cube, field `fin`; distinct from `fa-acct` general staff accountant — full property-level books driven by lease terms, CAM/expense-recovery reconciliations (estimated vs actual true-up per each lease's recoverable pool, exclusions, caps, admin fees and pro-rata share, documented for tenant audit), straight-line rent recognition over the term and the straight-line (deferred) rent receivable from free rent/escalations, percentage rent above stated or natural breakpoints trued up to reported/audited sales, recoverable vs non-recoverable (capital/landlord) costs and the gross-up provision normalizing variable expenses to a target occupancy (~95%), property budgets driving tenant estimates and monthly variance analysis, NOI (operating revenue minus operating expenses, excluding debt/taxes/D&A/capex) and its role in valuation/DSCR, construction loan draws and CIP capitalization, lease abstraction and reading the actual lease (expense stop/base year), Yardi/MRI/RealPage platforms and verifying the setup against the lease, month-end close across a portfolio, a defensible complex-reconciliation behavioral, and a tenant CAM-dispute scenario (re-verify to lease, honor audit rights, fix genuine errors and reissue))
- [x] en-tunnel — Tunnel / Underground Engineer — 2026-12-21 (placed in `en-spec` cube, field `eng`; distinct from `en-geotech` geotechnical — the arc of underground engineering: planning a targeted site investigation and why investment there pays back, rock mass classification (RMR/Q/GSI, RQD and its limits), TBM selection (EPB vs slurry by groundwater, gripper vs single/double shield) and mixed-face difficulty, drill-and-blast vs TBM break-even and vibration (PPV) control, NATM/sequential excavation and the ground-reaction curve, precast segmental linings (jacking/handling loads, gaskets) and annular grouting, groundwater control (dewatering/grouting/freezing, drained vs tanked), settlement prediction (volume loss, Peck trough) and building-damage assessment and compensation grouting, face stability and cover-to-diameter and forepoling, instrumentation with traffic-light trigger levels, squeezing vs swelling ground and yielding support, cut-and-cover (top-down), immersed tube, microtunneling/pipe jacking and jacking force, construction and permanent ventilation (longitudinal vs transverse, fire-governed), fire life safety (egress/cross-passages, spalling and PP fibers, NFPA 502), portals and shafts, geotechnical baseline reports and dispute boards, underground safety (ground/atmosphere/fire/water, methane), convergence monitoring, shotcrete early-age strength, rock bolts, alignment/depth trade-offs, a water-inrush scenario, and sustainability (embodied carbon, spoil reuse))
- [x] en-pavement — Pavement / Materials Engineer — 2026-12-21 (placed in `en-spec` cube, field `eng`; whole-life pavement engineering — flexible vs rigid load mechanics, subgrade characterization (CBR, resilient modulus, k) and stabilization, structural design (AASHTO 93 structural number vs Mechanistic-Empirical/Pavement ME distress prediction), traffic and ESALs and the fourth-power law, asphalt mix design (Superpave, gyratory, volumetrics/air voids/VMA) and PG binder grading and grade-bumping, concrete pavement (flexural strength, joint spacing, dowels/tie bars, JPCP/CRCP) and curling, asphalt distress (rutting, fatigue/alligator, thermal, block, raveling) and rigid distress (faulting, pumping, spalling), IRI roughness as a ride outcome, compaction/density and why low density shortens life, QC vs QA and statistical percent-within-limits specs, FWD deflection testing and back-calculation, rehabilitation strategy and reflective cracking, recycling (RAP, CIR, FDR), drainage as the number-one enemy and freeze-thaw, pavement management systems and the preserve-early economics, PCI, life-cycle cost analysis and user costs, perpetual pavement and the fatigue endurance limit, warm-mix asphalt, aggregate properties, skid resistance (micro/macrotexture), an early-rutting diagnosis scenario, and the AASHTO/DOT standards framework)
- [x] tr-wwoperator — Water / Wastewater Treatment Plant Operator — 2026-12-21 (placed in `trades-core` cube, field `trades`; distinct from `en-water` engineer — meeting permit as public-health protection, the conventional drinking-water train (coagulation/flocculation/sedimentation/filtration/disinfection) and the multi-barrier concept, the wastewater train (preliminary/primary/activated-sludge secondary/disinfection/solids), activated-sludge control (F/M, MLSS, SRT and wasting, RAS, small steady changes), the jar test, chlorine disinfection and CT and distribution residual and byproducts, routine lab/sampling and turbidity, BOD and dissolved oxygen and protecting the receiving stream, biological nutrient removal (nitrification/denitrification and fragile nitrifiers), SVI/settleability and filamentous bulking, a cloudy-clarifier troubleshooting scenario and one-change-at-a-time, pumps and cavitation, SCADA with instrument verification, chemical feed and incompatibility/chlorine-gas safety, confined space and H2S, compliance (SDWA/MCLs, NPDES/DMR, data integrity), graded certification/licensing, biosolids (thicken/digest/dewater/dispose, biogas), distribution vs collection and I&I, process upsets and toxic slug loads)
- [x] tr-indelectrician — Industrial Electrician — 2026-12-21 (placed in `trades-core` cube, field `trades`; distinct from `tr-instrument` I&C tech (power vs instrumentation) and `tr-electrician` general — three-phase power (wye/delta, root-3 line-to-line), induction motors and slip, across-the-line starter and three-wire control with seal-in/low-voltage protection, overload vs short-circuit protection, VFDs (rectify/DC bus/invert PWM, constant V/Hz, affinity-law energy savings, harmonics and reflected-wave), PLC I/O (sinking/sourcing) and reading ladder logic in monitor mode to isolate field vs wiring vs logic, conduit and conductor sizing per NEC (ampacity/derating/fill, raceway selection), systematic motor-won't-start troubleshooting and single-phasing, insulation testing with a megger and discharging windings, transformers and separately derived system grounding, arc flash and NFPA 70E (de-energize first, arc-flash labels and arc-rated PPE), lockout-tagout and verify-zero-energy, MCCs and switchgear and the one-line, grounding vs bonding (the bonding path clears faults, not the rod), hazardous locations (explosion-proof, intrinsically safe, seals), preventive maintenance (infrared scanning), power quality (harmonics, power factor correction, sags), capacitor/stored-energy safety, reading prints and redlining, an intermittent-overload scenario, and codes (NEC/70E/OSHA/UL/NEMA))
- [x] gv-phnurse — Public Health Nurse — 2026-12-21 (placed in `gov-core` cube, field `gov`; distinct from `gv-epi` epidemiologist and `hc-rn` staff RN — the community as patient and the three core public health functions, the three levels of prevention with PHN examples, immunizations (schedules/catch-up, true vs false contraindications, cold chain, VIS, VFC, registries, hesitancy, herd immunity), reportable communicable-disease investigation and contact tracing with confidentiality, TB latent vs active and directly observed therapy against resistance, maternal-child health and evidence-based home visiting (safe sleep, WIC, developmental screening), social determinants and health equity (treating the housing not just the inhaler), effective health education and teach-back, community screening principles and referral pathways, outbreak response and points of dispensing, mandated reporting (abuse, reportable disease) and the confidentiality-vs-public-protection balance, home-visit safety and check-in systems, cultural humility and professional interpreters, population-level program evaluation (process vs outcome, reaching highest-need), emergency preparedness and ICS, individual vs policy advocacy, chronic disease (individual support plus upstream), and a concerning-newborn-home-visit scenario (support and report together))
- [x] hs-themepark — Theme Park / Attractions Operations Manager — 2026-12-21 (placed in `hosp-core` cube, field `hosp`; running daily park operations on the safety/guest-experience/efficiency hierarchy — ride safety (daily inspection and test cycles, operator certification and procedures, ASTM F24, height/health restrictions, stop-when-in-doubt culture), throughput (guests-per-hour, dispatch interval, full loads/single-rider) always bounded by safety, queue and wait-time management (virtual queue, accurate/conservative posted times, themed queues), forecast-driven staffing with ride-operator minimums as a hard safety floor, guest-experience drivers and empowered frontline service recovery, weather and the lightning-distance closure policy and high-wind ride closures, ride evacuations as the safety system working and practiced procedures, crowd flow/choke points/capacity and egress planning for show surges, metrics organized by safety/experience/efficiency, cross-department coordination (maintenance has final say on ride safety), ADA accessibility and return-time programs vs safety restrictions, seasonal/special events and night-operation considerations, medical/incident response, maintaining standards across a large young seasonal workforce through training/floor-presence/coaching, and a two-coasters-down busy-Saturday scenario)
- [x] tc-aigov — AI Governance / Responsible AI Lead — 2026-12-20 (placed in `data` cube, field `tech`; distinct from `sec-aisec` AI red-team and `da-gov` data governance — AI ethics vs responsible AI vs governance, NIST AI RMF (Govern/Map/Measure/Manage), EU AI Act risk tiers and GPAI, ISO/IEC 42001, model inventory and shadow AI, use-case risk triage, algorithmic impact assessments vs DPIA, bias sources and proxy discrimination, fairness-metric incompatibility, bias testing/mitigation and four-fifths screen, model cards and explainability (SHAP/LIME limits), meaningful human oversight and automation bias, GenAI risks and enterprise guardrails, third-party/foundation-model and agentic-AI governance, regulatory patchwork (EEOC/ECOA/FTC, NYC LL144, Colorado), accountability/RACI, metrics, ethics-washing, disclosure/provenance)
- [x] hc-hyperbaric — Hyperbaric Technologist — 2026-12-20 (placed in `health-clin` cube, distinct from `hc-rt` respiratory therapist; HBOT mechanism (Henry's law dissolved O2) and Boyle's law barotrauma, monoplace vs multiplace chambers, oxygen-fire safety and prohibited items, patient prep and diabetic glucose, absolute contraindication (untreated pneumothorax) and relative ones/med interactions, approved UHMS indications (CO, DCS, gas embolism, diabetic wounds Wagner 3+, radiation injury, etc.), treatment profiles (2-3 ATA, Navy Table 6), oxygen toxicity (VENTID/seizure) and air breaks, ear/sinus equalization, in-chamber seizure and fire/decompression emergencies, decompression/inside-attendant obligation, chamber pre-use checks, scope, evidence-based honesty vs wellness hype)
- [x] hc-navigator — Patient Navigator / Oncology Nurse Navigator — 2026-12-20 (placed in `health-clin` cube, distinct from `hc-casemgr` RN case manager and `gv-social` social worker; navigator vs case-manager/social-worker scope, barriers to care (financial toxicity, transportation, language, fear, system), care coordination and reducing diagnosis-to-treatment delay, the cancer continuum and tumor boards, psychosocial support vs therapy and distress screening/referral, health disparities (navigation's origin) and equity, health-literacy education and teach-back, financial/assistance-program connection within scope, cultural humility and professional interpreters, survivorship transition and care plans, multidisciplinary teamwork, no-show-as-barrier and system-failure scenarios, boundaries/advocacy, caseload triage, metrics, self-care)
- [x] hc-interpreter — Medical Interpreter — 2026-12-20 (placed in `health-clin` cube; interpreter vs translator, consecutive/simultaneous/sight-translation modes, NCIHC/IMIA code of ethics (accuracy/fidelity, confidentiality, impartiality, respect, cultural awareness, role boundaries), first-person technique and pre-session, HIPAA/confidentiality, impartiality and conflicts of interest, declining to explain/advise (scope), limited transparent cultural mediation, family-interpreter and child-interpreter risks, no off-the-record side-channel, handling unknown terminology without guessing, remote OPI/VRI, open self-correction, faithful rendering of bad news and disorganized speech, register preservation, advocacy as rare last resort, flow management, CMI/CHI certification, language access as a safety/civil-rights issue, gifts/boundaries)
- [x] tc-finops — Cloud FinOps / Cloud Cost Engineer — 2026-12-19 (placed in `cloud` cube; distinct from `cl-plat`/`da-analyst` — FinOps lifecycle (Inform/Optimize/Operate), cost allocation and showback vs chargeback, tagging strategy, rightsizing, commitments (RIs/Savings Plans/Spot) and coverage vs utilization, waste elimination and off-hours scheduling, storage tiering and egress/data-transfer cost, unit economics and cost-per-customer, forecasting and anomaly detection (crypto-mining red flag), Kubernetes allocation (requests vs usage), serverless crossover, amortized/blended rates, autoscaling, value vs cost, shift-left/design-time cost, guardrails and governance, multicloud, and the culture/influence work between engineering and finance)
- [x] hc-orthotech — Orthopedic Technologist / Cast Technician — 2026-12-19 (placed in `health-clin` cube; casting and splinting under the orthopedic provider — plaster vs fiberglass, exothermic curing and thermal burns, application technique and palm-molding, padding over bony prominences, splint-vs-cast and allowing for swelling, compartment syndrome (pain out of proportion / passive stretch), cast-saw safety (oscillating blade), pressure-sore detection, neurovascular checks (five P's), traction (skin vs skeletal), fracture-type literacy, assisting reductions, pediatric casting (greenstick/buckle), cast types (short/long arm, thumb spica, spica, body cast), stockinette/petaling/wedging/windowing/bivalving, weight-bearing terms, DVT and cast syndrome, removal technique, bracing, scope, infection control, patient education, documentation, and certification (OTC/NBCOT))
- [x] fa-transferpricing — Transfer Pricing Analyst — 2026-12-19 (placed in `finspec` cube; distinct from `fa-tax` — arm's-length principle, the five OECD methods (CUP, resale price, cost plus, TNMM, profit split) and 'most appropriate method', functional analysis (FAR) and tested-party selection, comparability factors and benchmarking (interquartile range, PLIs, Berry ratio), intangibles and DEMPE / legal vs economic ownership, HTVI, intragroup services and the benefit test and low-value safe harbor, financial transactions (loan pricing, implicit support), BEPS three-tier documentation (master/local file, CbCR), APAs and MAP / double taxation / corresponding and secondary adjustments, business restructurings and exit charges, limited-risk distributor and loss-making-entity red flags, cost contribution arrangements, US Section 482 vs OECD, Pillar Two awareness, TP-customs interplay, management fees, year-end true-ups and operational TP, audit defense, and tax-optimization-vs-defensibility ethics)
- [x] en-facade — Facade / Building Envelope Engineer — 2026-12-19 (placed in `en-spec` cube; distinct from `en-mep` — the four control layers (water/air/thermal/vapor) and continuity at transitions, rainscreen principle and pressure equalization, water-driving forces, air-barrier importance, thermal bridging and dew-point/condensation and interstitial condensation, climate-dependent vapor control, curtain wall vs window wall vs storefront and stick vs unitized, IGU/low-E/SHGC/VLT and glass types, structural silicone glazing vs captured, movement (thermal/drift/deflection, deflection heads) and deflection limits, wind loads (ASCE 7 C&C) and anchors, AAMA/ASTM testing (E283/E331/E1105/E330/501) and performance mockups, cladding materials (stone anchorage, metal rainscreen, precast joints), weeps/drainage, sealants and two-stage joints, parapet/roof-wall and punched-window/sill-pan detailing, fire safety (NFPA 285, perimeter barriers, post-Grenfell), energy codes, hygrothermal (WUFI) modeling, facade restoration/inspection (Local Law 11, rust jacking), galvanic corrosion, acoustics, spandrel/shadow-box heat, point-supported/cable-net and bird-safe glass, seismic drift, air-tightness testing, BIM coordination, maintenance access, sustainability/embodied carbon, warranties/responsibility, and leak diagnosis (water travels))
- [x] tr-autobody — Auto Body / Collision Repair Technician — 2026-12-19 (placed in `trades-core` cube; restoring crashed vehicles to safe pre-accident condition — unibody vs body-on-frame and crumple zones, blueprinting/hidden-damage assessment, frame/unibody measuring and controlled straightening (anchoring, overpull), welding (MIG/MIG-braze, STRSW replicating factory spot welds, aluminum) and panel bonding/rivet-bonding and OEM sectioning, repair-vs-replace, proper thin body filler and glazing putty, metal finishing and PDR/hail, refinishing (clean/prime (etch/epoxy/surfacer), block-sanding, color match via spray-out and variants, blending, tri-coat let-down, defects, cut-and-buff), ADAS calibration and windshield-as-structural, high-strength/boron steel (no heat) and aluminum isolation, corrosion protection (weld-through primer, seam sealer, cavity wax), suspension/alignment, estimating and supplements/total loss, I-CAR/OEM procedures, plastic/bumper repair, rust repair, EV/HV and airbag safety, isocyanate/respirator and hazardous-waste safety, pre/post diagnostic scans, QC, customer service, and the safety-over-appearance ethic including standing up to an unsafe insurer-requested method)
- [x] gv-cbp — Customs & Border Protection Officer — 2026-12-19 (placed in `gov-core` cube; distinct from Border Patrol (officers inspect at ports; agents patrol between) — primary vs secondary inspection, the border-search exception and its limits, admissibility and visa-vs-admission, Visa Waiver/ESTA and trusted-traveler programs, grounds of inadmissibility, expedited removal and withdrawal of application and asylum/credible-fear referral, interviewing and document-fraud/impostor detection, contraband/currency ($10k FinCEN 105)/counterfeit-IPR/forced-labor (WRO/UFLPA) and agriculture biosecurity interdiction, trade (HTS classification, valuation, ACE cargo, personal exemption/de minimis), targeting (ATS) and advance data (APIS), inspection technology (NII X-ray, biometrics, radiation/WMD detection, K-9/Beagle Brigade), use-of-force continuum and de-escalation, integrity/corruption resistance and reporting peer misconduct, human-trafficking indicators, inspection vs custodial (Miranda) questioning, seizures and chain of custody, report writing, outbound inspection, enforcing many agencies' laws, discretion, shift-work resilience, and professionalism/fairness without profiling)
- [x] hc-telemetry — Telemetry / Cardiac Monitor Technician — 2026-12-17 (placed in `health-clin` cube; continuous cardiac rhythm monitoring — ECG waveform/intervals, rate calculation, 5-lead placement and lead selection, rhythm recognition (sinus/brady/tachy, a-fib/flutter, SVT, PACs/PVCs/bigeminy, junctional, V-tach/V-fib, asystole, idioventricular, AV blocks 1st/Mobitz I/II/3rd, paced), QT and ST awareness, 12-lead vs telemetry, electrolyte ECG signs, artifact vs true arrhythmia and lead troubleshooting, alarm fatigue management, PEA limitation, escalation and clear communication, documentation, HIPAA, handoff/admit-transfer)
- [x] tr-locksmith — Locksmith / Access Hardware Technician — 2026-12-17 (placed in `trades-core` cube; pin tumbler mechanics and the shear line, rekeying and master keying (wafers, hierarchy, cross-keys), key origination/impressioning/decoding, non-destructive entry and picking, security pins/bumping/high-security cylinders and sidebars, wafer/disc-detainer locks, ANSI/BHMA grades and lock types (cylindrical/mortise/deadbolt/rim/cam), deadlatch and strike reinforcement, exit/panic hardware and fire-door egress, ADA operability, electronic access control (fail-safe vs fail-secure, electric strike vs maglock, REX, delayed egress), safes, automotive transponders, interchangeable cores, authorization ethics, key control, codes/AHJ)
- [x] trn-aircraftdispatch — Aircraft Dispatcher (Part 121) — 2026-12-17 (placed in `trans-core` cube; distinct from `tl-dispatch` trucking — joint operational control with the captain, flight planning, fuel (taxi/trip/contingency/alternate/reserve, redispatch, tankering), alternates and takeoff alternates, METAR/TAF/SIGMET/winds-aloft, NOTAMs/TFRs/SUA, weight and balance, runway performance/braking/density altitude, MEL, approach minimums and PBN/RNP, ETOPS and oceanic tracks, flight following and diversions, ATC flow/EDCT, Part 121/65 and OpSpecs, irregular ops, and abnormal-ops support)
- [x] gv-911 — 911 Dispatcher / Emergency Telecommunicator — 2026-12-17 (placed in `gov-core` cube; distinct from `gv-emergency` emergency management — location/callback first, ANI/ALI and cell vs confirmed location, call prioritization, calming callers, Emergency Medical Dispatch and pre-arrival CPR/choking/childbirth/overdose instructions, multitasking across call-taking/CAD/radio, officer-safety and radio discipline, de-escalation, domestic-violence/active-threat/mass-casualty calls, welfare checks, MVC/hazmat/missing-person/AMBER, staging EMS, Text-to-911/TTY/NG911, confidentiality, resilience, QA)
- [x] hs-sommelier — Sommelier / Beverage Manager — 2026-12-17 (placed in `hosp-core` cube; distinct from `hs-fnb` multi-outlet P&L — grape varieties, Old/New World, residual sugar/tannin/acidity, vintage/terroir/appellations, systematic and blind tasting, wine faults, food and cheese pairing, service (present/decant/temperature/glassware), by-the-glass/flights/list design, fortified/rosé/sparkling/organic, beverage cost % and wine pricing, inventory/storage/preservation tech/supplier allocations, upselling and staff training, responsible alcohol service and dram-shop, spirits/beer/no-alcohol, events, metrics, humility/etiquette)
- [x] en-lighting — Lighting Designer / Illumination Engineer — 2026-12-17 (placed in `en-spec` cube; lumens/lux/footcandles/candela, IES illuminance targets, CCT and CRI/TM-30, photometric calcs and IES files and light-loss factor, glare/UGR and uniformity, daylighting and controls (occupancy/daylight/DALI, dimming compatibility), energy codes (ASHRAE 90.1/Title 24, LPD methods), layers of light, beam/field angle, wall wash vs graze, LED technology/flicker/L70, emergency egress lighting, roadway/distribution types/light-trespass/dark-sky, retail/healthcare/museum/sports/office/facade, mounting height and voltage drop, commissioning, mockups, specs/submittals, group relamping, measurement/verification, accessibility)
- [x] hc-orthotist — Orthotist / Prosthetist (O&P) — 2026-12-16 (placed in `health-clin` cube; custom braces and artificial limbs — orthosis vs prosthesis, patient assessment with attention to skin/sensation, plaster casting vs 3D optical scanning and the real skill of model modification over tolerant vs sensitive areas, device/component selection by function and K-levels, fit troubleshooting and acceptable vs concerning red marks, gait analysis reading deviations back to alignment, materials (thermoplastics/carbon/silicone), the limb-maturation socket changes driving follow-up, team/scope, documentation of medical necessity, and abandonment as a problem to solve)
- [x] hc-dosimetrist — Medical Dosimetrist — 2026-12-16 (placed in `health-clin` cube; distinct from `hc-radther` delivery role — radiation treatment planning from CT sim to first treatment, GTV/CTV/PTV and organs at risk, 3D conformal vs IMRT vs VMAT and SBRT/SRS gradients, inverse-planning optimization with objectives and tuning structures, DVH and slice-by-slice plan evaluation, QUANTEC-style dose constraints and escalating unavoidable trade-offs, MRI/PET-to-CT image fusion, 4D/ITV/gating motion management, plan QA with the physicist including patient-specific QA, speaking up on odd contours/prescriptions, and TPS fluency)
- [x] hc-childlife — Child Life Specialist — 2026-12-16 (placed in `health-clin` cube; helping children cope with illness and hospitalization — developmental stage as the foundation (magical thinking, separation fear, teen autonomy), honest developmentally appropriate procedural preparation and why you don't say it won't hurt, therapeutic/medical/normative play as a clinical tool, real-time coping support with comfort positioning and chosen distraction, family-centered care coaching parents and including siblings, assessment and triage by stress/risk, scope within the team, grief and memory-making with boundaries and self-care, and child-advocacy ethics (assent vs consent))
- [x] hc-anesthtech — Anesthesia Technician — 2026-12-16 (placed in `health-clin` cube; distinct from `hc-crna` provider role — supporting anesthesia providers with the pre-use anesthesia machine check (gas/leak test/CO2 absorbent/ventilator/alarms/suction), airway equipment and the difficult-airway cart, standard and invasive monitoring and fast methodical troubleshooting, par-level supply stocking and the MH cart, sterile/aseptic technique, specialty-case equipment, emergency support with backup oxygen and a manual bag, alarm response, strict scope of practice, teamwork, and preventive maintenance/tagging faulty gear)
- [x] hs-pastry — Pastry Chef / Baker — 2026-12-16 (placed in `hosp-core` cube; distinct from `hs-chef` executive/savory — running a pastry program: baking as formula-driven chemistry (gluten/sugar/fat/egg/leavening roles), weighing and baker's percentages vs volume, lamination and keeping butter cold, mise en place for multi-component timing, working-backward production scheduling with lead times, recipe costing and food-cost percentage, service-friendly plating with flavor/texture balance, HACCP and bakery allergen cross-contact control, systematic defect troubleshooting (dense/sunken, oven-temp verification), and leading/training a team to consistency)
- [x] hs-golfpro — Golf Professional / Director of Golf — 2026-12-16 (placed in `hosp-core` cube; distinct from `hs-clubmgr` whole-club GM — running the golf operation: student-centered instruction prioritizing one or two changes, pro-shop merchandising and open-to-buy discipline, end-to-end tournament/event running (formats, shotgun starts, rulings, pace), visible member relations and engagement-driven retention, pace-of-play management and 'ready golf', golf-revenue levers (rounds/retail/instruction/events/pricing), PGA credentialing, agronomy coordination with the superintendent, hiring for service attitude, seasonal management, and consistent rules application with grace)
- [x] en-acoustical — Acoustical Engineer — 2026-12-15 (placed in `en-spec` cube; sound and vibration — decibels and how they combine, A-weighting/dBA and when to use spectra, room acoustics (RT60, Sabine equation, absorption coefficients/NRC), sound isolation (airborne vs impact, STC/IIC, mass law and decoupled mass-spring-mass, flanking), HVAC/mechanical noise (duct/breakout/structure-borne paths, NC/RC curves), environmental/community noise (ordinances, Leq/L90, propagation, barriers), vibration isolation (natural frequency/resonance), measurement (Type 1 meters, calibration, metrics), codes (IBC STC/IIC, ANSI S12.60, OSHA/NIOSH, ASTM/ASHRAE), and open-plan Absorb-Block-Cover)
- [x] tr-rigger — Rigger / Signal Person — 2026-12-15 (placed in `trades-core` cube; rigging and directing crane lifts — load weight determination and center of gravity, sling types (wire rope/alloy chain/synthetic) and selection, the three hitches and capacity effects, the sling-angle/load-angle factor, rigging hardware (shackles/hooks/eyebolts/hoist rings) and their failure modes, inspection and removal criteria, hand signals and radio communication rules (one signaler, anyone can stop), crane coordination, hazards (suspended loads, power lines, tip-over), OSHA 1926 Subpart CC and ASME B30 — distinct from `tr-crane` operator)
- [x] tr-drywall — Drywall Finisher / Taper — 2026-12-15 (placed in `trades-core` cube; taping and finishing gypsum board — hanging rules, fastener setting, paper vs mesh tape, setting-type vs drying-type compound, the GA-214 levels of finish (0–5) and when Level 5 is required, the three-coat process and feathering, inside/outside corners and corner bead, sanding with raking light and silica dust control, textures (knockdown/orange peel/popcorn with asbestos caution), and defect diagnosis (cracking, bubbling tape, fastener pops, joint photographing))
- [x] tr-floorlayer — Floor Covering Installer — 2026-12-15 (placed in `trades-core` cube; installing resilient, carpet and wood flooring, distinct from `tr-tilesetter` (ceramic/stone) — subfloor prep (flat/clean/dry/sound), concrete moisture testing (ASTM F2170 RH / F1869 calcium chloride) and mitigation, acclimation, LVT/LVP floating vs glue-down and expansion gaps, stretch-in carpet with tackless strip and power-stretching, hardwood nail/glue/float methods, adhesive and trowel-notch selection, layout (reference lines, balanced cuts, staggered joints, box mixing), transitions, silica/asbestos (9x9 tile) safety, and failure diagnosis)
- [x] gv-animalcontrol — Animal Control Officer — 2026-12-15 (placed in `gov-core` cube; enforcing animal laws for public safety and welfare — legal authority and its limits (Fourth Amendment/warrants/due process), safe humane capture (reading fear, catch pole/traps), dog-bite and rabies ~10-day observation protocol with the health department, cruelty/neglect investigation (education-first vs prosecutable, vet assessment, chain of custody), conduct-based dangerous-dog determinations, zoonotic-disease and scene safety, de-escalation with owners, impoundment/stray-hold and disposition realities, factual documentation, wildlife/rabies-vector calls, and court testimony)
- [x] gv-foia — Public Records / FOIA Officer — 2026-12-15 (placed in `gov-core` cube; administering public-records law (federal FOIA 5 U.S.C. 552 / state acts) — the presumption of openness, what counts as a record (any format, personal devices, existing records only), end-to-end request processing and statutory deadlines, the exemptions (privacy, law enforcement, deliberative-process/attorney-client, trade secrets) and the foreseeable-harm standard, the duty to segregate and proper redaction (actually removing text/metadata), privacy-vs-public-interest balancing, fees and waivers, writing defensible denials, administrative appeals and litigation (agency's burden, Vaughn index), records retention and legal holds, and transparency with impartiality)
- [x] tc-devex — Developer Experience / Platform DevEx Engineer — 2026-12-14 (placed in `swe` cube; distinct from `tc-devrel` DevRel and `cl-plat` platform infra — internal developer as customer, inner vs outer loop, golden paths, self-service, IDP/Backstage, CI speed, cognitive load, DORA/SPACE/DevEx metrics, onboarding time, prioritizing by leverage, earning adoption)
- [x] hc-patientaccess — Patient Access / Registration Specialist — 2026-12-14 (placed in `hcare` cube; front-end revenue cycle, distinct from `hc-rcm`/`hc-claims` — registration accuracy, eligibility (270/271), prior authorization, coordination of benefits/birthday rule, point-of-service collections and estimates, pre-registration, HIPAA, EMTALA in the ER, No Surprises Act good-faith estimate, front-end denial prevention)
- [x] hc-mammography — Mammography Technologist — 2026-12-14 (placed in `health-clin` cube; distinct from `hc-radtech` general radiography — CC/MLO positioning, compression, MQSA/EQUIP regulation and QC, 2D vs 3D tomosynthesis and synthesized 2D, image quality/artifacts, ALARA, breast density, diagnostic workup views (spot/magnification/Eklund), compassionate patient care)
- [x] hc-lactation — Lactation Consultant / IBCLC — 2026-12-14 (placed in `health-clin` cube; latch assessment, supply/demand physiology, sore nipples, tongue-tie assessed functionally, newborn intake/weight, pumping/flange fit, supplementation, LactMed/medications, NICU/preemie and multiples, non-judgmental counseling, scope and referral)
- [x] fa-fixedasset — Fixed Asset Accountant — 2026-12-14 (placed in `accops` cube; PP&E lifecycle, distinct from `fa-acct`/`fa-lease` — capitalize vs expense, depreciation methods, useful life/salvage changes, CIP and when depreciation starts, disposals/gain-loss/ghost assets, subledger-to-GL reconciliation and rollforwards, impairment, ROU/leasehold improvements, physical inventory, controls, systems)
- [x] en-corrosion — Corrosion Engineer — 2026-12-14 (placed in `en-spec` cube; electrochemistry (anode/cathode/electrolyte/path), forms of corrosion, galvanic series/area ratio, cathodic protection (sacrificial vs ICCP, −850 mV), coatings and surface prep, material selection (NACE MR0175), inspection/monitoring (RBI/UT/coupons), CUI, AMPP/NACE and API 510/570/653 standards, inhibitors, failure analysis, CP shielding)
- [x] trn-portops — Port / Terminal Operations Manager — 2026-12-13 (placed in `trans-core` cube)
- [x] tc-blockchain — Blockchain / Smart Contract Engineer — 2026-12-13 (placed in `swe` cube)
- [x] en-mining — Mining Engineer — 2026-12-13 (placed in `engcore` cube)
- [x] gv-elections — Elections Administrator / Clerk — 2026-12-13 (placed in `gov-core` cube)
- [x] fa-lease — Lease Accountant (ASC 842) — 2026-12-13 (placed in `accops` cube)
- [x] hc-ophthalmic — Ophthalmic Technician / Technologist — 2026-12-13 (placed in `health-clin` cube)
- [x] tr-concrete — Concrete Finisher / Cement Mason — 2026-12-12 (placed in `trades-core` cube; distinct from `tr-mason`/`tr-tilesetter` — concrete flatwork: slump/air entrainment, placement/consolidation, screeding/bull-floating, bleed-water timing, troweling and broom finish, control/construction/isolation joints and dowels, curing, flatness FF/FL, cold/hot-weather practice, defects (scaling/crazing/dusting/curling), decorative/polished, silica safety)
- [x] gv-correctional — Correctional Officer — 2026-12-12 (placed in `gov-core` cube — care/custody/control: counts and security checks, searches and contraband, de-escalation and the use-of-force continuum, PREA, report writing, classification, key/tool control, manipulation and professional boundaries, emergencies (fights/medical/riot/escape/hostage), restraints, cell extraction, inmate rights and discipline, mental health awareness, control room/perimeter, integrity)
- [x] hs-escrow — Escrow / Title Officer — 2026-12-12 (placed in `hosp-core` cube; distinct from `hs-realestate`/`hs-property` — title search/exam, chain of title, defects/clouds, title commitment Schedule A/B, owner vs lender title insurance, lien priority, easements, deed types, recording, neutral escrow role and instructions, earnest money, trust-account/three-way reconciliation, TRID/Closing Disclosure 3-day rule, settlement statement, prorations, good funds, funding/recording, payoffs, FIRPTA, HOA demand, CPL, gap coverage, wire-fraud and seller-impersonation prevention)
- [x] hs-fnb — Food & Beverage Director — 2026-12-11 (placed in `hosp-core` cube; distinct from `hs-restaurant`/`hs-chef`/`hs-event` — multi-outlet F&B P&L leadership, cost/pour control, menu engineering, banquets/BEOs, responsible alcohol service)
- [x] hs-clubmgr — Private Club / Golf Club General Manager — 2026-12-11 (placed in `hosp-core` cube — member-owned club GM/COO model, board/committee governance, membership retention, club finances/capital, amenities through dept heads)
- [x] trn-avionics — Avionics Technician — 2026-12-11 (placed in `trans-core` cube; distinct from `tl-avmaint` general A&P — aircraft electrical/electronic systems, EWIS wiring, 91.411/91.413 certs, ADS-B, ESD/EMI, TSO/STC installs, return to service)
- [x] trn-loadplanner — Transportation / Load Planner — 2026-12-11 (placed in `trans-core` cube; distinct from `tl-logcoord` coordinator and `tl-dispatch` — analytical network optimization, consolidation/LTL-vs-TL, mode selection, HOS, load building, backhauls, TMS, cost-per-mile/OTIF)
- [x] fa-paymentsops — Payments Operations Specialist — 2026-12-11 (placed in `accops` cube; distinct from `bk-*` lending/advisory — ACH/NACHA/returns, wires and BEC fraud controls, cards/interchange/chargebacks, RTP/FedNow, settlement/reconciliation, OFAC/AML/PCI)
- [x] fa-billing — Billing / Invoicing Manager — 2026-12-11 (placed in `accops` cube; distinct from `fa-ar` AR/collections — invoicing side of order-to-cash, billing accuracy/leakage, billing models, ASC 606 rev-rec handoff, disputes, DSO, systems/migrations, credit controls)
- [x] hc-surgassist — Surgical First Assistant — 2026-12-09 (placed in `health-clin` cube; distinct from `hc-surgtech`)
- [x] tr-painter — Industrial / Commercial Painter & Coatings Applicator — 2026-12-09 (placed in `trades-core` cube)
- [x] tr-insulator — Mechanical Insulation Worker — 2026-12-09 (placed in `trades-core` cube)
- [x] tr-pipelayer — Underground Utility / Pipelayer — 2026-12-09 (placed in `trades-core` cube; distinct from `tr-plumber`)
- [x] gv-assessor — Property Assessor / Appraisal Specialist — 2026-12-09 (placed in `gov-core` cube; distinct from `hs-appraiser`)
- [x] hs-exechousekeeper — Executive Housekeeper / Director of Housekeeping — 2026-12-09 (placed in `hosp-core` cube)
- [x] da-dataqual — Data Quality / Data Reliability Engineer — 2026-12-07 (placed in `data` cube)
- [x] hc-cyto — Cytotechnologist — 2026-12-07 (placed in `health-clin` cube)
- [x] fa-sysanalyst — Financial Systems Analyst — 2026-12-07 (placed in `accops` cube)
- [x] sm-enable — Sales Enablement Manager — 2026-12-07 (placed in `sm-spec` cube)
- [x] hr-leaves — Leave of Absence / Disability Specialist — 2026-12-07 (placed in `hr-ops` cube)
- [x] en-cad — Design Drafter / CAD Designer — 2026-12-07 (placed in `engcore` cube)
- [x] sm-seo — SEO Specialist / Technical SEO Manager — 2026-12-05 (placed in `sm-spec` cube)
- [x] en-hvac — HVAC / Mechanical Design Engineer — 2026-12-05 (placed in `en-spec` cube)
- [x] tr-glazier — Glazier — 2026-12-05 (placed in `trades-core` cube)
- [x] hs-revmgr — Hotel Revenue Manager — 2026-12-05 (placed in `hosp-core` cube)
- [x] tc-fde — Forward Deployed Engineer — 2026-12-05 (placed in `swe` cube)
- [x] sec-aisec — AI Security / ML Red Team Engineer — 2026-12-05 (placed in `sec` cube)
- [x] ed-teacher — K-12 Teacher — 2026-10-29
- [x] ed-prof — Professor / Instructor — 2026-10-29
- [x] ed-principal — School Principal / Administrator — 2026-10-29
- [x] ed-counselor — School Counselor — 2026-10-29
- [x] ed-instrdesign — Instructional Designer — 2026-10-29
- [x] ed-sped — Special Education Teacher — 2026-10-29
- [x] ed-psych — School Psychologist — 2026-10-31
- [x] bk-advisor — Financial Advisor / Wealth Manager — 2026-10-31
- [x] en-aero — Aerospace Engineer — 2026-10-31
- [x] hs-chef — Executive Chef / Culinary Director — 2026-10-31
- [x] tr-elevator — Elevator Installer / Mechanic — 2026-10-31
- [x] tl-marine — Marine / Ship Captain (Merchant Mariner) — 2026-10-31
- [x] en-biomed — Biomedical Engineer — 2026-11-02
- [x] gv-epi — Epidemiologist — 2026-11-02
- [x] md-creativedir — Creative Director — 2026-11-02
- [x] tr-wind — Wind Turbine Technician — 2026-11-02
- [x] hs-casino — Casino / Gaming Operations Manager — 2026-11-02
- [x] tl-marineeng — Marine Engineer / Ship's Engineer — 2026-11-02
- [x] gv-fire — Firefighter / Fire Captain — 2026-11-03
- [x] gv-revenue — Tax Examiner / Revenue Agent — 2026-11-03
- [x] md-uxr — UX Researcher — 2026-11-03
- [x] hc-pa — Physician Assistant — 2026-11-03
- [x] hc-ot — Occupational Therapist — 2026-11-03
- [x] hc-rt — Respiratory Therapist — 2026-11-03
- [x] hc-slp — Speech-Language Pathologist — 2026-11-05
- [x] hc-sono — Diagnostic Medical Sonographer — 2026-11-05
- [x] hc-crna — Nurse Anesthetist (CRNA) — 2026-11-05
- [x] tr-solar — Solar PV Installer — 2026-11-05
- [x] tr-ironworker — Ironworker — 2026-11-05
- [x] tr-instrument — Instrumentation & Controls Technician — 2026-11-05
- [x] bk-ib — Investment Banking Analyst / Associate — 2026-11-06
- [x] sm-am — Account Manager / Key Account Manager — 2026-11-06
- [x] cs-cos — Chief of Staff — 2026-11-06
- [x] lg-litig — Litigation Attorney / Trial Lawyer — 2026-11-06
- [x] en-petro — Petroleum Engineer — 2026-11-06
- [x] en-robotics — Robotics Engineer — 2026-11-06
- [x] inf-ea — Enterprise Architect — 2026-11-06
- [x] gv-evidence — Property & Evidence Technician — 2026-11-06
- [x] eng-svp — SVP / EVP of Software Engineering — 2026-11-06
- [x] hw-controls — Control Systems Engineer — 2026-11-06
- [x] hw-mech — Mechatronics Engineer — 2026-11-06
- [x] hw-rf — RF / Wireless Engineer — 2026-11-06
- [x] hc-claims — Medical Claims Examiner / Health Claims Analyst — 2026-11-06
- [x] tc-tech-support — IT Support / Help Desk Technician — 2026-11-06 (placed in `infra` cube)
- [x] hc-dh — Dental Hygienist — 2026-11-07 (placed in `health-clin` cube)
- [x] hc-rd — Registered Dietitian / Nutritionist — 2026-11-07 (placed in `health-clin` cube)
- [x] fs-quant — Quantitative Analyst (Quant) — 2026-11-07 (placed in `finspec` cube)
- [x] fa-forensic — Forensic Accountant — 2026-11-07 (placed in `audit` cube)
- [x] lg-patent — Patent Attorney / Patent Agent — 2026-11-07 (placed in `legal` cube)
- [x] sec-appsec — Application Security Engineer — 2026-11-07 (placed in `sec` cube)
- [x] hc-surgtech — Surgical Technologist — 2026-11-08 (placed in `health-clin` cube)
- [x] fs-pe — Private Equity Associate — 2026-11-08 (placed in `finspec` cube)
- [x] fs-fund — Fund Accountant — 2026-11-08 (placed in `finspec` cube)
- [x] lg-immig — Immigration Attorney — 2026-11-08 (placed in `legal` cube)
- [x] sec-ir — Incident Response / Digital Forensics Analyst — 2026-11-08 (placed in `sec` cube)
- [x] biz-coo — Chief Operating Officer (COO) — 2026-11-08 (placed in `consult` cube)
- [x] hc-paramedic — Paramedic / EMT — 2026-11-11 (placed in `health-clin` cube)
- [x] hc-pharmtech — Pharmacy Technician — 2026-11-11 (placed in `health-clin` cube)
- [x] hc-genetic — Genetic Counselor — 2026-11-11 (placed in `health-clin` cube)
- [x] hc-dentist — Dentist (General) — 2026-11-11 (placed in `health-clin` cube)
- [x] hc-optometrist — Optometrist — 2026-11-11 (placed in `health-clin` cube)
- [x] hc-vet — Veterinarian — 2026-11-11 (placed in `health-clin` cube)
- [x] sm-mktops — Marketing Operations Manager — 2026-11-17 (placed in `sm-spec` cube)
- [x] sm-pricing — Pricing Analyst / Manager — 2026-11-17 (placed in `sm-spec` cube)
- [x] hc-audiologist — Audiologist — 2026-11-17 (placed in `health-clin` cube)
- [x] hc-podiatrist — Podiatrist (DPM) — 2026-11-17 (placed in `health-clin` cube)
- [x] hc-midwife — Certified Nurse Midwife — 2026-11-17 (placed in `health-clin` cube)
- [x] hc-perfusion — Perfusionist — 2026-11-17 (placed in `health-clin` cube)
- [x] en-structural — Structural Engineer — 2026-11-18 (placed in `engcore` cube)
- [x] en-geotech — Geotechnical Engineer — 2026-11-18 (placed in `engcore` cube)
- [x] en-fire — Fire Protection Engineer — 2026-11-18 (placed in `engcore` cube)
- [x] en-mep — MEP / Building Systems Engineer — 2026-11-18 (placed in `engcore` cube)
- [x] tr-boilermaker — Boilermaker — 2026-11-18 (placed in `trades-core` cube)
- [x] tr-crane — Crane Operator — 2026-11-18 (placed in `trades-core` cube)
- [x] biz-esg — ESG / Sustainability Manager — 2026-11-19 (placed in `consult` cube)
- [x] fin-reanalyst — Real Estate / Investment Analyst — 2026-11-19 (placed in `finspec` cube)
- [x] sm-growth — Growth Marketing Manager — 2026-11-19 (placed in `sm-spec` cube)
- [x] sm-ecommerce — E-commerce Manager — 2026-11-19 (placed in `sm-spec` cube)
- [x] md-motion — Motion Designer / Animator — 2026-11-19 (placed in `media-core` cube)
- [x] hs-merchandiser — Retail Buyer / Merchandiser — 2026-11-19 (placed in `hosp-core` cube)
- [x] tc-devrel — Developer Advocate / DevRel — 2026-11-21 (placed in `swe` cube)
- [x] hc-casemgr — RN Case Manager / Utilization Review Nurse — 2026-11-21 (placed in `hcare` cube)
- [x] sm-abm — Account-Based Marketing (ABM) Manager — 2026-11-21 (placed in `sm-spec` cube)
- [x] hr-peopleanalytics — People Analytics Manager — 2026-11-21 (placed in `hr-ops` cube)
- [x] lg-ediscovery — eDiscovery / Litigation Support Manager — 2026-11-21 (placed in `legal` cube)
- [x] en-transport — Transportation / Traffic Engineer — 2026-11-21 (placed in `en-spec` cube)
- [x] sm-partner — Channel / Partnerships Manager — 2026-11-23 (placed in `sm-spec` cube)
- [x] sm-lifecycle — Lifecycle / Retention Marketing Manager — 2026-11-23 (placed in `sm-spec` cube)
- [x] ai-pm — AI Product Manager — 2026-11-23 (placed in `prod` cube)
- [x] hc-cno — Chief Nursing Officer — 2026-11-23 (placed in `hcare` cube)
- [x] gv-parole — Probation / Parole Officer — 2026-11-23 (placed in `gov-core` cube)
- [x] hr-od — Organizational Development Consultant — 2026-11-23 (placed in `hr-ops` cube)
- [x] pd-growthpm — Growth Product Manager — 2026-11-25 (placed in `prod` cube)
- [x] pd-datapm — Data Product Manager — 2026-11-25 (placed in `prod` cube)
- [x] hc-infprev — Infection Preventionist — 2026-11-25 (placed in `hcare` cube)
- [x] hc-cdi — Clinical Documentation Integrity Specialist — 2026-11-25 (placed in `health-clin` cube)
- [x] fa-secrep — SEC Reporting / Technical Accounting Manager — 2026-11-25 (placed in `accops` cube)
- [x] sm-fieldmktg — Field & Events Marketing Manager — 2026-11-25 (placed in `sm-spec` cube)
- [x] hc-phleb — Phlebotomist — 2026-11-26 (placed in `health-clin` cube)
- [x] hc-nucmed — Nuclear Medicine Technologist — 2026-11-26 (placed in `health-clin` cube)
- [x] da-mlops — MLOps Engineer — 2026-11-26 (placed in `data` cube)
- [x] biz-tprisk — Third-Party / Vendor Risk Manager — 2026-11-26 (placed in `consult` cube)
- [x] sm-community — Community Manager — 2026-11-26 (placed in `sm-spec` cube)
- [x] en-packaging — Packaging Engineer — 2026-11-26 (placed in `en-spec` cube)
- [x] hc-ma — Medical Assistant — 2026-11-27 (placed in `health-clin` cube)
- [x] hc-radther — Radiation Therapist — 2026-11-27 (placed in `health-clin` cube)
- [x] lg-trademark — Trademark Attorney / Specialist — 2026-11-27 (placed in `legal` cube)
- [x] lg-employment — Labor & Employment Attorney — 2026-11-27 (placed in `legal` cube)
- [x] tr-heavyequip — Heavy Equipment Operator — 2026-11-27 (placed in `trades-core` cube)
- [x] sm-cx — Customer Experience (CX) Manager — 2026-11-27 (placed in `sm-spec` cube)
- [x] hc-spd — Sterile Processing Technician — 2026-11-28 (placed in `health-clin` cube)
- [x] tr-sheetmetal — Sheet Metal Worker — 2026-11-28 (placed in `trades-core` cube)
- [x] bk-cre — Commercial Real Estate Lender / CRE Credit Analyst — 2026-11-28 (placed in `bk-spec` cube)
- [x] en-water — Water / Wastewater Engineer — 2026-11-28 (placed in `en-spec` cube)
- [x] sm-csops — Customer Success Operations Manager — 2026-11-28 (placed in `sm-spec` cube)
- [x] tc-observ — Observability / Monitoring Engineer — 2026-11-28 (placed in `cloud` cube)
- [x] biz-bizops — Business Operations (BizOps) Manager — 2026-11-29 (placed in `consult` cube)
- [x] fa-grant — Grant / Fund Accountant (Nonprofit & Government) — 2026-11-29 (placed in `accops` cube)
- [x] sm-cro — Conversion Rate Optimization (CRO) Specialist — 2026-11-29 (placed in `sm-spec` cube)
- [x] sm-affiliate — Affiliate / Partner Marketing Manager — 2026-11-29 (placed in `sm-spec` cube)
- [x] ed-advisor — Academic Advisor / Student Success Advisor — 2026-11-29 (placed in `edu-core` cube; grows under-12 `edu` field)
- [x] ed-dean — Academic Dean / Department Chair — 2026-11-29 (placed in `edu-core` cube; grows under-12 `edu` field)
- [x] pd-prodops — Product Operations Manager — 2026-11-30 (placed in `prod` cube)
- [x] tc-localization — Localization / Globalization Manager — 2026-11-30 (placed in `prod` cube)
- [x] hc-him — Health Information Manager / HIM Director — 2026-11-30 (placed in `hcare` cube)
- [x] hc-admin — Healthcare Administrator / Hospital Administrator — 2026-11-30 (placed in `hcare` cube)
- [x] sm-tam — Technical Account Manager — 2026-11-30 (placed in `sm-spec` cube)
- [x] sm-ppc — Paid Media / PPC Manager — 2026-11-30 (placed in `sm-spec` cube)
- [x] sm-influencer — Influencer Marketing Manager — 2026-12-02 (placed in `sm-spec` cube)
- [x] sm-mktanalyst — Marketing Analyst — 2026-12-02 (placed in `sm-spec` cube)
- [x] hr-talentmgmt — Talent Management / Succession Planning Manager — 2026-12-02 (placed in `hr-ops` cube)
- [x] hr-dei — Diversity, Equity & Inclusion (DEI) Manager — 2026-12-02 (placed in `hr-ops` cube)
- [x] en-bim — BIM Manager / Coordinator — 2026-12-02 (placed in `en-spec` cube)
- [x] en-surveyor — Land Surveyor / Survey Manager — 2026-12-02 (placed in `en-spec` cube)
- [x] en-commissioning — Commissioning Engineer (Cx) — 2026-12-03 (placed in `en-spec` cube)
- [x] tr-sprinklerfitter — Fire Sprinkler Fitter — 2026-12-03 (placed in `trades-core` cube)
- [x] tr-mason — Mason / Bricklayer — 2026-12-03 (placed in `trades-core` cube)
- [x] tr-roofer — Roofer — 2026-12-03 (placed in `trades-core` cube)
- [x] gv-inspector — Building Inspector / Code Enforcement Officer — 2026-12-03 (placed in `gov-core` cube)
- [x] hs-crebroker — Commercial Real Estate Broker — 2026-12-03 (placed in `hosp-core` cube)
- [x] hs-appraiser — Real Estate Appraiser — 2026-12-04 (placed in `hosp-core` cube)
- [x] hs-lp — Loss Prevention / Asset Protection Manager — 2026-12-04 (placed in `hosp-core` cube)
- [x] hc-mri — MRI Technologist — 2026-12-04 (placed in `health-clin` cube)
- [x] hc-cathlab — Cardiovascular / Cath Lab Technologist — 2026-12-04 (placed in `health-clin` cube)
- [x] hc-histo — Histotechnologist — 2026-12-04 (placed in `health-clin` cube)
- [x] en-controls-proj — Project Controls Engineer / Cost Engineer — 2026-12-04 (placed in `en-spec` cube)
- [x] hc-dialysis — Dialysis Technician — 2026-12-06 (placed in `health-clin` cube)
- [x] hc-sleep — Polysomnographic (Sleep) Technologist — 2026-12-06 (placed in `health-clin` cube)
- [x] gv-gis — GIS Analyst / Specialist — 2026-12-06 (placed in `gov-core` cube)
- [x] hc-eeg — Neurodiagnostic / EEG Technologist — 2026-12-08 (placed in `health-clin` cube)
- [x] hc-bmet — Biomedical Equipment Technician (BMET) — 2026-12-08 (placed in `health-clin` cube)
- [x] fa-loansvc — Loan Servicing / Portfolio Specialist — 2026-12-08 (placed in `finspec` cube)
- [x] en-qaqc — Construction QA/QC Manager — 2026-12-08 (placed in `en-spec` cube)
- [x] tr-tilesetter — Tile & Marble Setter — 2026-12-08 (placed in `trades-core` cube)
- [x] tr-lowvolt — Low Voltage / Telecom Technician — 2026-12-08 (placed in `trades-core` cube)
