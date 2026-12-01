## Source-to-ledger control and calibration — 1 December 2026

The proposed workflows now distinguish document completeness, named-entity routing, internal digitalisation/transfer integrity and commercial authorisation. Workflow 1: ShareFinance PDF → processing agent → company-specific SharePoint folder → existing Power Automate/Hubdoc route → PDF-versus-Hubdoc checkpoint (manual correction, authorised read or reviewer-confirmed snapshot) → finance publishes → Hubdoc-versus-Xero checkpoint (approved editable corrections and read-back). Workflow 2 starts with an actual recorded Xero invoice and matches independent Monday.com PO evidence; basic internal alerts do not attribute blame or send emails. Optional communication and follow-up are separately selected and human-approved; a reply is not verified evidence. No automatic PO changes, locked-record edits, external writes, emails or payments occur in the preview. Interactive cases cover clean processing, missing reference, duplicates, internal errors, locked Xero records, confirmed matches, missing PO, excess amount, company mismatch and no-PO route. A dedicated testing/calibration page proposes approximately 1,000 historical invoices subject to availability and authorisation, finance-verified expected outputs, separate held-out assessment, regression tests, shadow mode and finance acceptance. No claim of model fine-tuning, real data access or achieved accuracy. Core £12k–£15k and full scope £17.5k–£23k remain indicative; technical/user documentation, training and three months of in-scope support included. Earlier architecture and pricing notes are superseded where inconsistent.

## Agent execution & investment ranges — 30 November 2026

The interactive workspace now uses individual case-specific agent selection and execution, with explicit checks, possible outcomes, results, next actions and retained in-session history. The source document, proposed routing and replacement evidence are separate. A verified correction invalidates prior checks; Xero hand-off requires successful validation and finance review. Optional correspondence agents create editable professional email drafts requiring human approval; follow-up agents demonstrate bounded reminders, reply tracking and revalidation. All outputs are scripted fictional demonstrations, not live LLM or external system actions. The commercial proposal uses indicative ranges (£12k–£15k core; £17.5k–£23k with every optional agent selected), with detailed bespoke platform and integration deliverables, tailored agent rules, technical/user documentation, training and three months of in-scope maintenance and support. The speculative ROI block is removed. Final scope, access, fees and support terms must be agreed. Earlier price and UI notes are superseded.

## Production-value revision — 30 November 2026

The preview now shows a persistent in-session work queue with selected-record evidence, status metrics, review and optional correspondence actions and a contextual, scripted assistant. No live LLM or system connection exists. Production proposal: £6,500 platform and integration foundation, £4,500 invoice workflow, £2,500 PO matching (core total £13,500); optional supplier correction £1,500, invoice follow-up £2,000, PO resolution £1,250, PO follow-up £1,750 (all selected total £20,000). Includes technical/user documentation, training, handover and three months of incident correction, maintenance and minor in-scope adjustments at no additional SC-Analytics charge; agree support limits and access before contract. Delivery estimates and capacity calculations are indicative. Earlier prices and support periods are superseded.

## Meeting-first revision — 30 November 2026

The presentation now separates the requested core workflows from optional action agents. Core invoice processing includes correct-company Xero hand-off (subject to verified permitted write access); core PO matching includes Monday.com comparison and discrepancy alerts. The optional supplier correction, invoice follow-up, PO resolution and PO follow-up agents are separately selectable and priced. Both process pages show current versus proposed steps, explicit owner, output and a plain-English example. The guided simulation uses fictional evidence and no live writes or emails. The base estimate is £3,900 (foundation £1,000 + invoice processing £2,000 + PO matching £900), with add-ons from £600 to £1,000. The figures and time assumptions are indicative, not a quotation. This revision supersedes the earlier tier model.

## Commercial scope revision — 30 November 2026 (modular)

The initial proposal uses direct authorised operational integrations, with Rig not required or priced. Rig remains an optional future integration if Wigwam chooses it; this is a proposed architecture, not a confirmed change in their preference. Each of the two workstreams can be scoped as detection and alerts, assisted resolution with approved communications, or managed follow-up with evidence tracking, bounded reminders and revalidation. Controlled Xero publishing is an optional additional module. The quote configurator and time-release calculator use illustrative assumptions, excluding third-party fees and taxes; the confirmed monthly invoice volume range is approximately 100–150, and labour/timing assumptions require validation. Two months of post-launch support are proposed, subject to commercial agreement.

## Scope revision — 30 November 2026

The public meeting presentation now focuses exclusively on supplier invoice processing (including correct company allocation and posting) and matching supplier invoices to Monday.com purchase orders. Rig-native delivery is preferred where supported; direct approved adapters are reserved for missing operational capabilities. Investor reporting and bank reconciliation are excluded from the initial commercial scope because Wigwam is exploring them in Rig. Finance retains approval and payment authority. The new commercial page is an indicative planning proposal, not a binding quotation; all examples are fictional and no live actions are performed. Earlier notes below are historical and superseded where inconsistent.

# Wigwam Storage — finance operations demo

## Post-meeting revision (27 November 2026)
The client-facing route is now a six-stage finance solution presentation, not a discovery questionnaire. Confirmed current AP workflow: ShareFinance intake → manual legal-entity and coding review → SharePoint → Power Automate → relevant Hubdoc account → Xero, with manual ApprovalMax approval for invoices without a PO. Three entities are now confirmed; example names and records remain fictional. AP is the first delivery phase. Bank reconciliation targets the month-end Excel comparison of bank transactions against SpaceManager, preserving existing customer-payment automation. Investor reporting and monitoring will integrate the central data warehouse; details and access remain pending. Card controls are optional later scope. Proposed agents prepare correction communications for review, track evidence, and retain human approval and payment authority. The managed API option uses minimised pseudonymised payloads; private inference is an alternative, not a selected architecture. The exact private meeting notes and operational baseline are retained in restricted Drive rather than published. The earlier section below is historical context and does not override confirmed post-meeting facts.


## Source basis (23 November 2026)
From the discussion transcribed by the user, Nick Grant asked for practical **implementation**, not only ongoing coaching, to assist the bookkeeper and enable her to become proficient with AI tools. He identified an accounts-payable logjam:

> Shared email inbox PDF → Hubdoc → Xero → ApprovalMax; manual hand-offs, missing POs and wrong-company details.

Nick subsequently confirmed the current systems: **Xero, Hubdoc, ApprovalMax, Power Automate, SharePoint, Stripe, GoCardless and Space Manager**; purchase orders in **Monday.com**.

Four priorities expressed by Nick:
1. Supplier invoice processing including correct company allocation.
2. Bank reconciliations across payment systems.
3. Quarterly reporting to investors.
4. Purchase orders and card spending controls.

He asked for implementation alongside Financial Controller Sarah Shaw and stipulated that **people remain in control of approvals and payments**.

Luke Finance referred Nick to an implementation partner and proposed discovery with Nick and Sarah. Do not imply the scope or pricing was agreed, or that all systems have accessible APIs. This demonstration uses synthetic entities and transaction amounts to illustrate workflow options.

## Source fidelity and non-negotiable discovery framing

**This is a first-call exploratory concept. It is not an audit of Wigwam's internal systems.**

### What Nick actually confirmed
- Supplier PDFs arrive in a **shared inbox** (provider not specified); invoices then move through **Hubdoc, Xero and ApprovalMax**. He described manual work and fragmented hand-offs, but **did not say** data are re-keyed at each step.
- Problems include **missing purchase orders** and **incorrect company information**. Nick confirmed **Monday.com** is used for PO management; he did not provide the actual PO exceptions, purchasing policy or connection to Xero.
- Other possible improvement areas: bank reconciliations across payment systems, quarterly investor reporting, card expenditure control.
- Tools in use: **Xero, Hubdoc, ApprovalMax, Power Automate, SharePoint, Stripe, GoCardless and Space Manager**, plus Monday.com for POs.
- He seeks **practical implementation alongside the Financial Controller**. People must remain in charge of approvals and payments.

### Do not present these design assumptions as facts
- No evidence the shared inbox is **Outlook**.
- No evidence the bookkeeper **re-enters identical data** across all systems.
- No evidence **all invoice types require a PO**. The demonstration has a **sample PO-required policy** only.
- No evidence Wigwam has exactly **three entities**; the Operating A, Property B and Services C entities are fictional.
- No verified company-level invoice counts, accounting figures, amounts, revenue, cash, occupancy, suppliers or acceptance tolerances.
- Sarah is the Financial Controller, but **her precise authority, duties and approval thresholds are not known**.
- No evidence actual invoices, reports or card receipts are stored in **SharePoint**, nor that **Space Manager provides occupancy for investor reporting**.
- The **seven specialist agents are optional conceptual capabilities**, not an agreed client requirement. They are deterministic simulated functions, not deployed agents.
- Other than the described AP sequence, **cross-tool data mappings, active integrations, API permissions and automation configuration are unverified**.
- A proposed supplier master-data lookup or supplier email follow-up agent is a potentially useful **hypothesis**, not a confirmed pain point and not a live functionality.

### First-call narrative
Lead with a short, useful summary of what Nick described; label the example company policies, role permissions and integrations as **illustrative** and invite corrections from the finance team. Do not present seven agents or an entire multi-module platform as the project's agreed scope. Ask Sarah which step creates real manual effort, what Hubdoc and ApprovalMax already automate, which expenses require POs, how company allocation works, and who reviews or approves exceptions.

The public concept should help the prospect say **"that is close, but our process differs here"** without feeling contradicted or audited.

## Live route
https://sastree14.github.io/AI-Demonstration/demos/wigwam-finance/

This route is independent of all other client demo pages, without links between client workspaces. The simple existence of a route is NOT an authentication control; do not load confidential customer material here.

## Guided release — end-to-end client-story workflow

The new **Guided AP walkthrough** in the first sidebar group is the recommended commercial starting point. It uses **shared application state** so updates propagate to Supplier invoices, the dashboard, audit trail and CSV export.

1. Open Command centre in Director view to explain the **business-value hypothesis**, not validated savings.
2. Click **Run guided AP walkthrough**. Choose **Receive a new sample invoice** to generate fictional invoice \`NS-DEMO-6041\` (subsequent clicks create separate numbered samples).
3. Inspect the visually rendered fictional invoice — document legal entity B, proposed accounting entity A, and a PO belonging to entity B. Fields are synthetic test values, not actual PDF extraction.
4. In Director view the corrections are disabled. Click **Switch to Controller**, correct the legal entity and run the validation. Wrong-company, duplicate and PO-supplier/PO-entity mismatches are **hard stops**, regardless of justification notes.
5. Check that the invoice moves to **Awaiting human approval**. Click **Record human approval** from the simulated Controller perspective.
6. Only after approval, click **Download approved invoice CSV**. The local review file includes the flag **NOT SENT TO XERO**. The demo records staging in local state and updates its dashboard. It neither posts accounts nor initiates payments.
7. Open Supplier invoices to inspect this case and all others; correct the deliberately problematic \`NS-7421\` for a second example.
8. Explore reconciliations and record a documented difference review. An investigation note does not change or force reconciliation of source ledger balances.
9. Open investor reporting and customise the fictional quarterly pack. Controller can record a review note of at least 20 characters; changes to period, report sections or financial-case state invalidate that review. PDF is always an illustrative draft (never a factual investor statement).
10. Inspect PO and card policy checks, integrations, explainability guide and implementation priorities. In the guide ask for a particular invoice ID or “explain this invoice” for a deterministic context-aware answer.
11. Click **Reset scenario** to clear local financial-case decisions before another sales presentation.

The Director perspective focuses on commercial value and oversight. Financial Controller perspective permits **simulated** edits, exception notes, invoice approvals and report review. This selector is not real authentication.

### Quality and integrity acceptance checks
- Entity, supplier/PO and duplicate problems cannot be waived by free-text note.
- Only eligible missing-PO or overspend exceptions can proceed with Controller justification and separate final approval.
- Approved or staged invoice fields cannot be silently changed.
- Xero-staging export is available only to Controller after approval and cannot be repeated for an already staged case.
- Card spending checks existence, PO entity, amount and receipt evidence.
- Quarterly pack remains clearly fictional and any changed underlying status invalidates its simulated review.
- All steps are local browser interactions; none sends emails, bank instructions, Xero writes or approval requests.
- Tests run in TypeScript, Node unit tests and desktop/mobile Playwright smoke tests. The same smoke suite checks the existing Awais and Kenny demos for regressions.

## Suggested discovery walkthrough (12–18 minutes)
1. **Command centre:** show the first AP pilot and visible exceptions. Four workstreams mirror the supplied conversation.
2. **Supplier invoices:** review synthetic wrong-company invoice NS-7421, missing PO WR-2319, possible duplicate, PO overspend and Controller sign-off. A separate approved-only CSV staging step never posts to Xero. Switch simulated perspective from Director to Financial Controller. Explain that no payment or Xero posting occurs.
3. **Bank reconciliations:** sample Stripe / GoCardless references and value discrepancies. Record a human investigation note.
4. **Quarterly investor pack:** show historical sample quarters vs an explicitly labelled Q4 forecast; export PDF using browser Print and CSV.
5. **POs and card spending:** view Monday.com PO placeholders and receipt/PO exceptions.
6. **Workflow blueprint:** describe proposed integrations and approval gates; simulate batch validation to route records to review or human sign-off, never auto-approval.
7. **Connected ecosystem:** show systems explicitly named by Nick, all labelled NOT CONNECTED.
8. **Finance AI guide:** rules-based explanatory chat only, not an LLM.
9. **Implementation plan:** propose evidence-gathering and a focused AP pilot, followed by expansion to reconciliation, reporting and spend controls. Adjust illustrative ROI assumptions only for discussion.

## Safety and implementation boundaries
- NO live Gmail, Outlook, SharePoint, Xero, Stripe, GoCardless, Hubdoc, ApprovalMax, Monday.com, Space Manager, or Power Automate connections.
- NO real document uploads, stored bank credentials, external email, ledger posting, payment execution, or autonomous approval. The synthetic invoice preview is rendered in HTML, not parsed from a genuine PDF.
- ALL invoices, legal entities (A/B/C), supplier names, POs, card spends, reconciliations, quarterly balances, percentages and ROI numbers are invented.
- A “Financial Controller view” in this public demo does NOT authenticate as Sarah. Production needs server-side accounts, least-privilege permissions, audit logs, API permission review and secure storage.
- State changes persist only in localStorage in the current browser and are resettable. Exception overrides are documented separately from approval.
- AI guidance consists of deterministic response logic, not a production agent. Do not claim autonomous source-aware reasoning.
- Investor-pack PDF is browser print-to-PDF. It is not a verified investor statement.

## Pre-implementation questions
- Number of legal entities, their bookkeeping identifiers and which invoices belong to whom?
- Weekly invoice volume, manual handling time, document format and exceptions?
- Existing Hubdoc/Xero/ApprovalMax routing configuration and actual API permissions?
- Monday.com PO authorisation and supplier reference rules?
- Card policy: available feed, thresholds and receipt requirements?
- Reconciliation source-of-truth across Stripe, GoCardless, bank and Space Manager?
- Quarterly board-pack templates, sign-offs, KPIs and data quality?
- Exact human roles for invoice, PO and payment approvals; do not bypass.
- Security/data-retention requirements and scope of the first pilot.

## Validation
`npm run typecheck`
`node --experimental-strip-types --test tests/wigwam-finance.test.mjs`
`GITHUB_PAGES=true npm run build`

Existing Finance Intelligence and AI Transformation routes are unchanged.

## Meeting route (12 minutes)
- 0–2: Open Command centre as Director. Compare today's inbox/Hubdoc/Xero/ApprovalMax hand-offs with one controlled AP pilot. Open the assumptions behind annual hours released. Ask Nick which manual step consumes most time.
- 2–7: Receive a new sample in Guided AP walkthrough. Inspect the PDF, extracted company and Monday.com PO. Show that the Director cannot approve. As Controller, correct the company, run checks and explicitly sign off. Download the staging CSV, then open the updated command centre.
- 7–9: Open Connected ecosystem and FIRST clarify confirmed software versus proposed integration. Then inspect the settlement comparison. In Finance specialists run the reconciliation sample STR-1029; open its workflow and document the difference. The source amounts never change.
- 9–11: Inspect a missing card receipt, then select a quarter in Investor reporting. Show Xero, collections, occupancy and the review note before printing the fictional pack.
- 11–12: In Implementation plan, ask Sarah for sample invoice volume, handling time, actual PO rules and who owns each approval. Use those inputs to scope the first AP pilot. Dates, scope and costs require separate agreement.

The seven OPTIONAL specialist examples read the same fictional selected invoice, settlement, card or reporting quarter as their linked workspaces. Running a specialist changes no financial record. The nine-stage evidence trail can be inspected in any order; actual mutations still require the workflow controls. Sample PO checks compare against the authorised value without an implicit tolerance.
