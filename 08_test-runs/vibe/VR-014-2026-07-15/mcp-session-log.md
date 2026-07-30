# MCP Session Log — VR-014 — 2026-07-15

## Session info
- Platform: web (Playwright MCP)
- Base URL: http://ecp-stag.fpt.net/ (admin Product Hub — STG)
- Pre-flight: `browser_navigate` to `/content/sales-package/promotion-content` redirected to `/login?ReturnUrl=...` (session expired from previous run) — no stale-process issue this time.
- Login: `Test003@fpt.com` (credentials read from local gitignored `07_environments/accounts.local.json`, user pointed to this file directly).
- **Constraint honored this run:** no existing record (id ≤ 63) was ever saved/overwritten. All "Lưu" actions in this session targeted only record **id=64**, created fresh in this session for the retest.

## Call history (chronological, condensed)

| # | Time | MCP method | Args (summary) | Result | Note |
|--:|------|-----------|----------------|--------|------|
| 1 | 04:08 | browser_navigate | /content/sales-package/promotion-content | → redirected /login | Pre-flight: session expired |
| 2 | 04:17 | browser_snapshot | — | OK, login form found | Pre-flight |
| 3 | 04:17 | browser_type ×2 + browser_click | email/password/login button | OK → Dashboard | Login success (Test003@fpt.com) |
| 4 | 04:17 | browser_navigate | /content/sales-package/promotion-content | OK | Nav to PROMO list |
| 5 | 04:17 | browser_take_screenshot | 00_login_and_list.png | OK | Evidence |
| 6 | 04:17 | browser_snapshot | — | OK — 45 records, list header now includes "Loại gói" column | Baseline list — first sign BUG-004 may be fixed |
| 7 | 04:18 | browser_navigate + browser_console_messages | /edit/21 | OK, 0 console errors | **BUG-001 retest (read-only)** — previously 3 console errors + broken form |
| 8 | 04:18 | browser_evaluate | document.body.innerText check for raw script/JSON leak | hasRawScript=false, hasVisibleJson=false | Confirms no leak on record 21 |
| 9 | 04:18 | browser_evaluate | inline `<script>` content with TagLine | `<script>...` — properly Unicode-escaped | **Root-cause fix confirmed**: server now escapes `<`/`>` in JSON embedded in script block |
| 10 | 04:18 | browser_navigate + browser_console_messages | /edit/23 | OK, 0 console errors | BUG-001 retest (read-only) |
| 11 | 04:19 | browser_navigate + browser_console_messages | /edit/24 | OK, 0 console errors | BUG-001 retest (read-only) |
| 12 | 04:19 | browser_navigate + browser_console_messages | /edit/25 | OK, 0 console errors | BUG-001 retest (read-only) |
| 13 | 04:19 | browser_take_screenshot | 01_BUG001_edit25_now_clean.png | OK | Evidence |
| 14 | 04:19 | browser_navigate | /create | OK | Setup new record for write-path test |
| 15 | 04:19 | browser_evaluate | read pristine `<select>` values before any interaction | `js-charge-type` select value="" | **BUG-005 retest confirmed still open** — default Gói tính cước is empty, not "Trả trước" |
| 16 | 04:19-04:21 | browser_click/browser_type ×N | Loại gói=Internet, Gói bán="sky f2" (all 3 channels free), Kênh bán=tongdaiwifi, Gói tính cước=Trả trước, Chu kỳ=1 tháng, Tag line=`VR014-TEST-<script>console.log('xss-retest-vr014')</script>`, Nội dung=`VR014-TEST-<img src=x onerror=...> ' OR '1'='1 --` | OK | Building new test record (write-path XSS retest) |
| 17 | 04:21 | browser_take_screenshot | 02_BUG001_newrecord_form_filled.png | OK | Evidence before save |
| 18 | 04:21 | browser_click | Lưu | OK → saved as **id=64**, redirect to list | New record created (46 total) |
| 19 | 04:21 | browser_navigate | /edit/64 | OK | Open just-created record |
| 20 | 04:21 | browser_console_messages | level=error | 0 errors | **BUG-001 write-path retest PASS** |
| 21 | 04:21 | browser_snapshot | — | Form fully populated, Tag line/Nội dung ưu đãi show payload as literal text | Confirms no injection |
| 22 | 04:21 | browser_take_screenshot | 03_BUG001_edit64_write_path_fixed.png | OK | Evidence |
| 23 | 04:22 | browser_type | Tag line only → `VR014-TEST-BUG003-retest-clean-tagline` (Gói tính cước/Chu kỳ untouched) | OK | **BUG-003 retest setup** — exact repro steps from bug report, on our own new record |
| 24 | 04:22 | browser_click | Lưu | OK → redirect to list, no error | |
| 25 | 04:22 | browser_navigate | /edit/64 | OK | Reopen to verify |
| 26 | 04:22 | browser_evaluate | `window.__promotionContentEditModel` | `Cycles: [{MonthNumber:1, ChargeType:"Trả trước", TagLine:"VR014-TEST-BUG003-retest-clean-tagline", Benefits:[...]}]` | **BUG-003 retest PASS** — Cycles NOT wiped, only TagLine changed as intended |
| 27 | 04:22 | browser_console_messages | level=error | 0 errors | |
| 28 | 04:22 | browser_take_screenshot | 04_BUG003_cycles_preserved_after_edit.png | OK | Evidence |
| 29 | 04:22 | browser_navigate | /content/sales-package/promotion-content | OK | Free-test: re-verify list header columns (BUG-004) |
| 30 | 04:23 | browser_network_requests + browser_network_request | get-promotion-content-list, response-headers | No CSP/X-Frame-Options/X-Content-Type-Options/HSTS | Security header gap unchanged from VR-008 (not in scope to fix this run, noted only) |

## Statistics
- Total MCP calls: ~46 (Playwright MCP `browser_*` tool invocations)
- `browser_navigate`: 11
- `browser_console_messages`: 7 (all 0 errors)
- `browser_evaluate`: 4
- `browser_snapshot`: 8
- `browser_click`/`browser_type`: ~14 (all on record id=64 only, or on Create form before save)
- `browser_take_screenshot`: 5
- `browser_network_requests`/`browser_network_request`: 2
- Failures: 1 transient (`browser_click` on native multi-select `<option>` intercepted by overlay — recovered by clicking the visible select2 searchbox instead, no data impact)
- **Records touched by Lưu (save) this session: only id=64 (created fresh in this run).** No pre-existing record (id ≤ 63) was saved/modified.
