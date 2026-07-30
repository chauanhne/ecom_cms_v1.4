# MCP Session Log — VR-008 — 2026-07-10

## Session info
- Platform: web (Playwright MCP)
- Base URL: http://ecp-stag.fpt.net/ (admin Product Hub — STG)
- Pre-flight: initial `browser_navigate` failed with "Browser is already in use" — stale playwright-mcp/Chrome processes from an earlier same-day session held the lock on `user-data-dir=/home/giangdc2/.cache/ms-playwright-mcp/mcp-chrome-63c8ad6`. Killed orphan processes (PIDs 1501262/1501415/1501416 + chrome instances for that profile) via `pkill`, then pre-flight succeeded on retry.
- Login: Test003@fpt.com (previous session's login had expired — re-authenticated)

## Call history (chronological, condensed)

| # | Time | MCP method | Args (summary) | Result | Note |
|--:|------|-----------|----------------|--------|------|
| 1 | 14:01 | browser_navigate | http://ecp-stag.fpt.net/ | ERROR "Browser already in use" | Pre-flight fail |
| 2 | 14:01 | (Bash) pkill stale processes | mcp-chrome-63c8ad6 | OK | Recovery action |
| 3 | 14:01 | browser_navigate | http://ecp-stag.fpt.net/ | OK → /login?ReturnUrl=%2F | Pre-flight retry OK |
| 4 | 14:01 | browser_snapshot | — | OK, login form found | Pre-flight |
| 5 | 14:02 | browser_type ×2 + browser_click | email/password/login button | OK → Dashboard | Login success |
| 6 | 14:02 | browser_navigate | /content/sales-package/promotion-content | OK | Nav to PROMO list |
| 7 | 14:02 | browser_take_screenshot | 00_login_and_list.png | OK | Evidence |
| 8 | 14:02 | browser_snapshot | — | OK, 19 records at start | Baseline list |
| 9 | 14:02 | browser_navigate | /edit/21 | OK, 3 console errors (BUG-001 signature) | Retest BUG-001 |
| 10 | 14:02 | browser_console_messages | level=error | 404 @ edit/x + 2× "Invalid or unexpected token" | Confirms BUG-001 still open |
| 11 | 14:03 | browser_take_screenshot | 01_BUG001_still_open_edit21.png | OK | Evidence |
| 12 | 14:03 | browser_navigate + browser_network_requests | list page | OK | Discover API: get-promotion-content-list |
| 13 | 14:03 | browser_network_request #39 | request-body / response-headers | OK — no CSP/X-Frame-Options/X-Content-Type-Options/HSTS in response headers | Security finding: missing hardening headers |
| 14 | 14:04 | browser_evaluate | `document.cookie` | "" (empty — session cookie is HttpOnly) | Positive finding: cookie theft via XSS mitigated |
| 15 | 14:05 | browser_evaluate (fetch, credentials:'omit') | get-promotion-content-list | HTTP 401 AUTH_401 | PASS — API enforces auth independent of browser session |
| 16 | 14:05-14:07 | browser_navigate /create, browser_click/type (Loại gói=F-Safe, Gói bán=Gói F-Safe) | — | OK | Setup for BR-06 bypass test |
| 17 | 14:06 | browser_network_requests + browser_network_request | search-select-channel?...allowUsedChannels=false | data:[] total_items:3 | Confirms client-side hide of used channels |
| 18 | 14:06 | browser_evaluate (fetch) | search-select-channel?...allowUsedChannels=true | data: [fpt.vn, hifpt, tongdaiwifi] (all 3, incl. used) | Finding: client fully controls allowUsedChannels param — server trusts it blindly for this list endpoint |
| 19 | 14:06-14:07 | browser_navigate /edit/25, /edit/24, /edit/23, /edit/26 + console_messages | — | 25/24/23 = broken (BUG-001 signature); 26 = clean | Expands BUG-001 known-affected scope to 4 records |
| 20 | 14:08 | browser_take_screenshot | 02_BUG001_expanded_scope_edit25.png | OK | Evidence |
| 21 | 14:08 | browser_type (search box) | `' OR 1=1 -- <img src=x onerror=alert(1)>` into "Lọc theo gói bán" | 0 console errors, "Không tìm thấy kết quả", value escaped in UI | PASS — no injection/XSS in search box |
| 22 | 14:11-14:14 | browser_navigate /create, fill form (Loại gói=AP, Gói bán="content 1.2", Kênh=tongdaiwifi, Gói tính cước=Trả trước, Chu kỳ=1 tháng, Tag line="   ", Nội dung="   ") + browser_click Lưu | OK → saved as id=31 | Whitespace-only accepted | Finding: required-field validation bypassed by whitespace |
| 23 | 14:14-14:15 | browser_navigate /edit/31, browser_console_messages, browser_evaluate (form field value + `window.__promotionContentEditModel`) | 0 console errors; record loads fine with whitespace values | Confirms whitespace-only saved cleanly (no crash), but data is meaningless | |
| 24 | 14:15 | browser_type (Tag line = emoji/unicode "🎉 Ưu đãi 特別 テスト 😀👍") + browser_click Lưu | OK → saved, redirect to list | | Unicode/emoji edit attempt |
| 25 | 14:15 | browser_navigate /edit/31, browser_evaluate `window.__promotionContentEditModel` | `Cycles: []` (empty!) — ChargeType/MonthNumber/TagLine/Benefits all gone | 🔴 Finding: editing only Tag line (without re-selecting Gói tính cước/Chu kỳ, which are not pre-filled on edit) silently wipes the entire Cycles array on save. Reproduced once — PLAUSIBLE, not yet re-verified on a second record. | |
| 26 | 14:16 | browser_take_screenshot | 04_datalost_cycles_empty_edit31.png | OK | Evidence |
| 27 | 14:16-14:18 | browser_navigate /create (attempt 2nd clean reproduction, AP/content 1.2/hifpt) | Setup abandoned mid-way (unrelated nav happened after selecting hifpt option; no record created, hifpt channel confirmed still free via API) | Time-boxed — not completed | |
| 28 | 14:18 | browser_click ×2 (checkboxes, Combo Giga tongdaiwifi id14 + hifpt id15) | "Chỉnh sửa (chung)" button becomes enabled | PASS — bulk-edit checkbox regression unaffected | |
| 29 | 14:18 | browser_click ×2 (uncheck same checkboxes) | button disabled again | Cleanup, no bulk-edit submitted | |

## Statistics
- Total MCP calls (browser_*): ~55
- browser_navigate: 15
- browser_snapshot: ~18
- browser_click: ~20
- browser_type: 8
- browser_evaluate: 7
- browser_network_requests / browser_network_request: 6
- browser_console_messages: 5
- browser_take_screenshot: 4
- Failures: 1 (initial browser lock conflict, recovered via process cleanup); 2 minor ref-not-found retries (stale snapshot refs after DOM re-render, re-snapshotted and retried successfully)
