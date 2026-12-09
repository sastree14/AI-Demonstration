# Awais — single-assistant reporting workspace

The private Vercel build is separate from the public GitHub Pages demo. Do not merge this branch into main without separating the server API from the static export.

## Workspace
- Presentation tabs AI agents and Feasibility & security remain in source but are hidden, including from Previous / Next navigation.
- Three visible workspace tabs: Live dashboard, Reports, Data & integrations.
- One Finance assistant, no scripted responses and no preset/template report generation. Reports are empty until an AI-authored draft is confirmed. Figures and chart rendering are calculated locally, and the draft can be printed/saved as A4 PDF.
- Up to four independently configured charts; dates, market and business line are shared filters.
- Upload CSV or XLSX (first sheet), max 3 MB, 1,500 rows, 60 months, 50 countries and 50 business lines. The first row contains headers. Required mapped fields: month (YYYY-MM or Excel date), country, division, revenue, budget, cost, opex, cash. One row per month/country/business line, monthly closing cash. Numeric values must use a decimal point and no currency symbol. Choose source currency; no FX conversion. Example CSV is downloadable.
- Upload replaces dataset and resets report/chat context. The source file stays in the browser; explicit opt-in permits sending normalized data to the server for calculations. The model receives relevant computed results and labels rather than raw workbook bytes. Use only authorized, non-confidential data.
- PDF/DOCX extraction, multiple sheets and arbitrary KPIs are not supported.

## Live AI setup (disabled by default)
The model is fixed at openai/gpt-5.4-mini, low reasoning, 4 calls/request, 1,100 completion tokens/call, 6 history messages, 48 KB serialized context/call, 40 requests and estimated USD 1 threshold per browser session (not a global billing limit). The session cost is an estimate; failed/cancelled requests can still incur charges. Use Vercel project OIDC; local development may use a private AI_GATEWAY_API_KEY.

1. Configure a non-renewing USD 20 AI Gateway budget for this isolated project and verify it is active. Account connector previously returned 403; configure in Vercel with billing/budget management permission. Gateway budgets are soft caps and require margin.
2. Keep Vercel deployment protection enabled. Set FINANCE_DEMO_ACCESS_CODE to a strong random secret (16+ characters), then FINANCE_DEMO_LIVE_ENABLED=true in the intended environment and redeploy. Do not commit credentials.
3. Test provider request, budget attribution, and actual cost before sharing with the client. Never turn on live mode before confirming the budget.

## Acceptance checks
1. Upload the example CSV and an XLSX with equivalent rows; verify each chart and dropdown changes, and compare totals against original file.
2. Upload custom headers; verify column mapping, invalid numerics, duplicate row rejection and no accidental replacement when validation fails.
3. Without AI configured, Reports is empty and no model request is allowed.
4. With authorized live AI, ask about the selected chart, add an EBITDA chart, compare periods, draft an A4 report and revise it to remove a section. Verify execution trace, correct figures, no source changes, and report PDF.
5. For imported data, opt in before making any model request; check actual usage, limits and cancellation. Confirm disabled budget state prevents use.
