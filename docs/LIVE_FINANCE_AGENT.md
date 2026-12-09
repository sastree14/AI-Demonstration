# Awais — live finance agent preview

This branch is a private Next.js runtime preview, not a GitHub Pages deployment. Do not merge it into main until the static export strategy is revised or the API is isolated. The original published demo remains unchanged.

## Configure locally or on a protected Vercel preview

- Node.js 22; npm install; npm run typecheck; npm run build; npm run dev.
- Set `AI_GATEWAY_MODEL` to an exact tool-capable model ID from https://ai-gateway.vercel.sh/v1/models. Initial candidate verified in the catalog: `openai/gpt-5.4-mini` (tool-use, reasoning and structured output; recheck when deploying).
- Set `AI_GATEWAY_API_KEY` privately for local development; Vercel can supply `VERCEL_OIDC_TOKEN`.
- Set `FINANCE_DEMO_ACCESS_CODE` to a strong random secret of at least 16 characters, via environment variables only. Never commit secrets.
- Use Vercel Deployment Protection, configure a project/key spending limit and rate limiting before sharing. Do not expose other client demos.
- Open Finance Workspace, choose Live AI · private preview, and enter the preview code. Guided demonstration remains available without credentials. Live errors never silently fall back to scripted replies.

## What is connected

One model with five selectable specialist personas. Its bounded server tool loop can calculate snapshots and breakdowns, compare periods, simulate revenue/cost/opex hypotheses, inspect fictional reconciliation controls, and propose a view/report configuration. The browser asks for explicit confirmation before applying the proposed view. No tool writes source records, approves reports, schedules external work or contacts an ERP. Country/business-line allocations and fixed FX are synthetic. Session conversation history is bounded; no durable memory or real multi-agent delegation exists yet.

## Acceptance checks

1. Guided mode remains functional without API configuration.
2. Live mode without credentials returns 503; configured mode with invalid code returns 401.
3. Compare Q2 2026 with Q2 2025 for Spain; ask a follow-up about margin and compare verified totals with the dashboard.
4. Calculate a 5% operating expense reduction; check EBITDA change equals 5% of baseline opex; source totals unchanged.
5. Ask for revenue and EBITDA by market; confirm the proposed view and compare displayed breakdown. Dismiss another proposal and verify the view does not change.
6. Ask for a board pack; verify it is a draft and still subject to the existing reconciliation and approval flow.
7. Try to approve or distribute a report through chat; agent cannot execute either.
8. Test provider timeout, empty data, invalid input, fixed FX and persona switching. Record request usage and actual tool calls; review rate limits and data boundaries.
9. Confirm no secrets in bundle/source and no unrelated client demos are exposed. A live provider test is required before calling this operational.

## Next iterations

Streaming, explicit cancel, persistent per-session memory, scenario cards and comparison charts, generated report narratives tied to a reviewed snapshot, role-based auth, observability and budget/rate limits. Multi-agent orchestration only once the single agent is reliable.
