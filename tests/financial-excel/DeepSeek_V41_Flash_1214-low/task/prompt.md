Act as a senior financial analyst. Build a complete, audit-ready, 3-year monthly financial model in Excel (.xlsx) for a hypothetical B2B SaaS or subscription-based business.

1. Structure & Tabs
Include clearly organized tabs:
- Executive Summary / Dashboard (key KPIs, annual summary table, and 2–3 relevant charts)
- Assumptions & Drivers (single source of truth for all hardcoded inputs)
- Income Statement (P&L)
- Cash Flow Statement (direct or indirect, showing monthly burn and runway)
- Balance Sheet (must balance every single month)
- Model Checks (automated sanity checks, e.g., Balance Sheet check = 0, cash never goes unflagged if negative)

2. Financial Logic & Dynamic Formulas
- Include realistic, interconnected drivers: customer acquisition, monthly churn, pricing/ARPU, COGS/gross margin, headcount-based OpEx, software/cloud costs, CapEx, depreciation, and basic working capital (AR/AP/deferred revenue).
- Every calculated cell MUST use dynamic Excel formulas (SUM, SUMIFS, IFERROR, INDEX/MATCH, etc.) linking back to the Assumptions tab—no hardcoded outputs inside financial statements.
- Include a basic scenario toggle (Base / Upside / Downside) on the Assumptions tab that dynamically updates the entire model.

3. Formatting & Best Practices
- Follow standard financial modeling color coding: Blue font for hardcoded inputs, Black for same-sheet formulas, Green for cross-sheet links.
- Use consistent number formatting (currency with no clutter, percentages to 1 decimal, negatives in parentheses).
- Freeze header panes, auto-fit column widths so nothing displays as "###", and ensure clean print/page layout.

4. Deliverable
Hand over the excel file 