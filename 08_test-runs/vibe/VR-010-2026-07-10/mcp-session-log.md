# MCP Session Log — VR-010 — 2026-07-10

## Session info
- Platform: web (Playwright MCP)
- Base URL: http://ecp-stag.fpt.net/content/sales-package
- Mode: **Free-test** (exploratory/security/validation, module "Quản lý gói bán" list+create+update — no TC-MASTER for this module)
- Pre-flight: ✅ `browser_navigate(base_url)` — first attempt hit `net::ERR_CONNECTION_REFUSED`, retry hit `502 Bad Gateway`, third attempt OK (transient env instability, see Notes)

## Call history (tóm tắt)

| # | Time (UTC) | MCP method | Args (summary) | Result | Note |
|--:|------------|-----------|-----------------|--------|------|
| 1 | 10:31:44 | browser_navigate | /content/sales-package | ERR_CONNECTION_REFUSED | Retry #1 |
| 2 | 10:31:48 | browser_navigate | /content/sales-package | 502 Bad Gateway | Retry #2, noticed leftover tab 1 (`/promotion-content/edit/45`) not opened by this session |
| 3 | 10:31:53 | browser_navigate | /content/sales-package | OK — "Danh sách nội dung gói bán" | Pre-flight OK |
| 4 | 10:31:5x | browser_snapshot | — | OK | List page tree, 101 records total |
| 5 | 10:32:0x | browser_type + browser_click | search box XSS/SQLi payload + Tìm kiếm | OK, "Không tìm thấy kết quả phù hợp." | No crash |
| 6 | 10:32:xx | browser_network_requests / request | inspect POST get-bundle-channel-list | OK | Safe |
| 7 | 10:32:21 | browser_navigate | /content/sales-package/edit/44 | OK | Inspect existing record structure (Combo Giga) — no data-initial-* JSON blob pattern found (different from PTTT module) |
| 8 | 10:32:5x | browser_evaluate | scan for data-* attrs | OK | Confirms simple IDs only, not JSON dump |
| 9 | 10:32:50 | browser_navigate | /content/sales-package/create | OK | Create form |
| 10 | 10:32:59–10:35:22 | browser_click/type (select2 Gói bán, Kênh bán) | select "combo giga 2" + "fpt.vn" | OK (multiple ref-stale retries due to select2 dynamic re-render) | |
| 11 | 10:35:35–10:35:54 | browser_type | Tag line, Tiêu đề chung đặc quyền, Đặc quyền row (title+content), Mô tả card gói (rich text) — all with XSS payloads (`<script>`, `<img onerror>`, `'`, `"`, `<b>`) | OK | |
| 12 | 10:36:12 | browser_click | Lưu | OK → record id=145 created | |
| 13 | 10:36:24 | browser_navigate | /content/sales-package/edit/145 | OK, 0 console errors | Reload check |
| 14 | 10:36:2x | browser_evaluate | check body leak + data-initial-bundle-id | OK — no leak, attribute pattern not used by this module | |
| 15 | 10:36:2x | browser_snapshot | — | OK | **All payload fields round-tripped correctly as literal text — no injection, no data loss** |
| 16 | 10:36:4x | browser_evaluate | dispatch synthetic ClipboardEvent (paste) with HTML `<img onerror>` into Quill editor | OK | Editor content unaffected, `xssFired: false` — paste sanitized/rejected |
| 17 | 10:37:23 | browser_navigate | /content/sales-package/create | OK | Validation test |
| 18 | 10:37:31 | browser_click | Lưu (empty form, no Gói bán selected) | OK | Only "Vui lòng chọn kênh bán." shown (expected — dependent fields not rendered without Gói bán selected) |
| 19 | 10:37:4x | browser_click | Gói bán combobox | **Error: Target page, context or browser has been closed** | Anomaly — see Notes |
| 20 | 10:37:50 | browser_navigate | /content/sales-package/create | Redirected to `/login?ReturnUrl=...` then auto-redirected to Dashboard (still logged in) | Transient session hiccup, self-recovered |
| 21 | 10:38:06 | browser_navigate | /content/sales-package/create | OK | Resumed |
| 22 | 10:38:2x | browser_click | Gói bán combobox | Ref stale, next snapshot showed **page had navigated to `/content/sales-package/promotion-content/create`** (different module — PROMO) | Confirms concurrent session/tab collision — see Notes |
| 23 | 10:38:39 | browser_navigate | /content/sales-package | OK | Recovered |
| 24 | 10:39:03 | browser_evaluate | fetch() headers + document.cookie | OK — page had again navigated on its own to `/content/checkout` (PTTT) by the time evaluate ran | Further confirms concurrent interference |

## Statistics
- Total MCP calls: ~40
- browser_evaluate calls: 6 (all succeeded)
- browser_navigate calls: ~12 (3 transient failures: 1 connection-refused, 1 502, 1 unexpected page-close)
- browser_click/type calls: ~20
- Screenshots captured: 0 (relied on snapshot + evaluate for evidence this run — all findings were structural/DOM-level, not visual)
- Console errors observed: 0

## Notes — environment instability / concurrent session
This run observed repeated evidence that **another active session (human tester or another automation instance) was using the same STG admin account/browser concurrently**:
- Tab 1 (`/content/sales-package/promotion-content/edit/45`) was already open at session start, not opened by this run.
- Transient `ERR_CONNECTION_REFUSED` and `502 Bad Gateway` on first 2 navigation attempts.
- Mid-session: main tab unexpectedly navigated to `/content/sales-package/promotion-content/create` (PROMO module) without any action from this session.
- Mid-session: main tab unexpectedly navigated to `/content/checkout` (PTTT module) without any action from this session.
- One `browser_click` call failed with "Target page, context or browser has been closed", immediately followed by a login-page redirect that self-resolved to an already-authenticated Dashboard on next navigation.
- A record from a **previous run (VR-009, BUG-006 test record id=18)** was observed with its name changed from "VibeTest XSS Probe 2026-07-10" to "â" — not caused by this session; consistent with another concurrent user/tester modifying shared STG data.

**Impact on this run:** testing was cut short before completing deeper validation checks (duplicate Gói bán+Kênh bán combination, maxLength boundaries, image/video upload limits) to avoid producing unreliable results while the shared session state was actively being modified by another actor. Core create/edit XSS + list search testing completed successfully before the interference began.
