# MCP Session Log — VR-015 — 2026-07-15

## Session info
- Platform: web (Playwright MCP)
- Base URL: http://ecp-stag.fpt.net/ (admin Product Hub — STG)
- Pre-flight: `browser_navigate` to `/content/sales-package/promotion-content` succeeded directly — session inherited from VR-014 earlier in the same conversation (Test003@fpt.com), no re-login needed.
- Scope: `--module PROMO --all`, full re-run of 54 active TCs (TC-001~023, 024~045 minus 031/035 deprecated, 046~051, 053~057).

## Call volume (approximate, by category — this run alone, excluding VR-014's prior ~46 calls)

| Category | Approx. count | Notes |
|----------|---------------|-------|
| `browser_navigate` | ~15 | list ↔ create ↔ edit ↔ edit-multiple transitions |
| `browser_snapshot` (full or `target`-scoped) | ~70 | majority scoped via `target` param to specific subtrees for efficiency (adopted mid-run after Group A) |
| `browser_find` | ~60 | primary tool for locating elements without full-page dumps |
| `browser_click` | ~55 | dropdown opens, option selects, checkboxes, buttons |
| `browser_type` | ~20 | search boxes, tag line / nội dung ưu đãi / rich text fields |
| `browser_evaluate` | ~10 | maxLength/value boundary checks, `__promotionContentEditModel` reads, pristine `<select>` value reads |
| `browser_select_option` | 1 | pagination page-size dropdown |
| `browser_console_messages` | 3 | error-level checks on key page loads (all 0 errors except 1 transient 502 case) |
| `browser_take_screenshot` | 5 | TC-001 baseline, TC-002/004 multiselect, TC-005 filter, TC-011/012/013 bulk-button states, TC-033/034 duplicate-cycle finding |
| `browser_network_requests` / `browser_network_request` | 0 (not needed this run — network evidence came via console error observation instead) |

**Total MCP tool calls this run: ~240** (on top of VR-014's ~46 in the same session — combined session total ~286).

## Key milestones (chronological)

1. Pre-flight OK, baseline list snapshot (46 records) → TC-001.
2. Group A (list/filters/pagination/bulk-checkbox): TC-002→023, including one **real transient 502 Bad Gateway** on pagination click (shared-STG artifact, not a bug) — recovered on retry, doubled as live evidence for TC-021.
3. Group B (create form): built up a multi-package record (Combo sky f1 + sky f2) exercising TC-025→028, boundary-tested Tag line (maxLength=100) and Nội dung ưu đãi (maxLength=255) via `browser_evaluate`, saved → confirmed BR-06 (2 gói bán × 1 kênh = 2 separate records, id=65/66).
4. **Duplicate-cycle investigation** (TC-033/034): discovered dropdown for a freshly-added cycle row does not disable already-selected months in real time; only becomes disabled after a failed Save round-trip. Server correctly blocks with a new message ("Cặp (Gói tính cước + Chu kỳ) bị trùng..."). Logged as **BUG-009**.
5. Group C/D (edit single / bulk edit): reused id=64 (from VR-014) plus id=65/66; confirmed bulk-edit `/edit-multiple` loads fully cleared, and Save updates the same record IDs in place (no duplication) via `window.__promotionContentEditModel` diff before/after.
6. Group E: confirmed channel-hiding (TC-053/054) as a side effect of Group B setup; tested TC-056 (blank Gói tính cước/Chu kỳ → `MonthNumber:0, ChargeType:null`, whole-package content) with a dedicated record (id=68); TC-055/057 remain blocked (SKU tab still `disabled` in DOM across every snapshot this run).

## Efficiency note
After Group A, switched from full-page `browser_snapshot()` (very large payloads) to `browser_snapshot(target=<ref>)` scoped to specific subtrees, plus `browser_find` for quick element location. This significantly reduced payload size per call for the remainder of the run without any loss of MCP-verification rigor — every element interacted with was still located and acted on through MCP, never inferred from screenshots.

## Records created/modified this run (all test artifacts, no pre-existing records touched)

| ID | Action | Notes |
|----|--------|-------|
| 65 | Created (TC-024), then updated (TC-051 bulk-edit) | Combo sky f1 / hifpt |
| 66 | Created (TC-024), then updated (TC-051 bulk-edit) | sky f2 / hifpt |
| 67 | Created (TC-033/034 duplicate-cycle fix-and-save) | Combo sky f1 / tongdaiwifi, 2 cycles |
| 68 | Created (TC-056) | sky f2 / fpt.vn, whole-package content |

No record with id ≤ 63 (pre-existing, belonging to other testers/team members) was ever saved or modified in this run.
