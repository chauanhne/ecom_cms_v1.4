# MCP Session Log — VR-009 — 2026-07-10

## Session info
- Platform: web (Playwright MCP)
- Base URL: http://ecp-stag.fpt.net/content/checkout
- Mode: **Free-test** (exploratory/security/validation, không theo TC-MASTER — module "Ưu đãi PTTT" chưa có TC chính thức)
- Pre-flight: ✅ `browser_navigate(base_url)` OK + `browser_snapshot()` OK (page loaded, title "Danh sách nội dung PTTT | ECP")

## Call history (tóm tắt — session dài, liệt kê theo nhóm hành động)

| # | Time (UTC) | MCP method | Args (summary) | Result | Note |
|--:|------------|-----------|-----------------|--------|------|
| 1 | 09:48:45 | browser_navigate | http://ecp-stag.fpt.net/content/checkout | OK — title "Danh sách nội dung PTTT" | Pre-flight |
| 2 | 09:48:5x | browser_snapshot | — | OK | Pre-flight — initial list page tree |
| 3 | 09:50:xx | browser_type | search box, XSS+SQLi payload `<script>alert(1)</script>' OR '1'='1` | OK | Search injection probe |
| 4 | 09:50:54 | browser_click | Tìm kiếm button | OK, "Không tìm thấy kết quả phù hợp." | No crash/500 |
| 5 | 09:51:xx | browser_network_requests / browser_network_request | inspect POST get-checkout-content-list | OK | Confirmed search payload safely urlencoded, response is HTML-escaped fragment |
| 6 | 09:51:33 | browser_navigate | /content/checkout/create | OK | Create form |
| 7 | 09:51:4x–9:52:0x | browser_type / browser_click | Tên cấu hình, checkbox "Áp dụng tất cả", Kênh bán=tongdaiwifi, Mô tả (row VietQR) = `<b>Vibe XSS probe</b> "quote" 'single' & <script>1</script>` | OK (Tên phương thức field readonly — blocked as expected) | XSS payload injection into Mô tả |
| 8 | 09:52:37 | browser_click | Lưu button | OK → record id=18 created | |
| 9 | 09:52:49 | browser_navigate | /content/checkout/edit/18 | OK, 0 console errors | First look at broken render |
| 10 | 09:52:5x | browser_evaluate | inspect input values via DOM | OK — Descriptions[0] value = "" (appears empty) | |
| 11 | 09:53:xx | browser_evaluate | `fetch(location.href).then(r=>r.text())` — dump raw server HTML | OK | Confirmed raw JSON has payload intact server-side (proves client HTML-parse issue, not storage loss) |
| 12 | 09:54:13 | browser_navigate | /content/checkout/edit/18 (fresh reload) | OK, 0 console errors | |
| 13 | 09:54:xx | browser_take_screenshot | fullPage | OK → 03_edit18_broken_html_xss.png | Visual proof of JSON leak above heading |
| 14 | 09:54:xx | browser_evaluate | check `data-initial-bundle-id` presence + raw attr value truncation | OK — attr missing, value truncated exactly at injected `'` | Root cause confirmed |
| 15 | 09:55:13–09:55:20 | browser_navigate + browser_find + browser_click (Lưu) | attempt save without fixing Kênh bán | OK — blocked by "Vui lòng chọn kênh bán." | Required-field validation caught it |
| 16 | 09:55:xx | browser_take_screenshot | viewport | OK → 04_edit18_save_blocked_by_required_field.png | |
| 17 | 09:55:50 | browser_navigate | /content/checkout/edit/15 (control record, plain-text Mô tả) | OK | Baseline comparison |
| 18 | 09:55:5x | browser_evaluate | dump Descriptions[] input values | OK — all populated correctly, no leak | Confirms bug is payload-specific, not general field failure |
| 19 | 09:56:13–09:56:51 | browser_navigate, browser_find, browser_click, browser_type | re-open edit/18, select Kênh bán=tongdaiwifi again, Lưu | OK → saved, same id=18 (no duplicate), redirected to list | Recoverability test |
| 20 | 09:57:04 | browser_navigate + browser_evaluate | /content/checkout/edit/18 — verify clean state | OK — `data-initial-bundle-id` present again, no leaked text | Confirms self-heal on clean re-save |
| 21 | 09:57:40 | browser_evaluate | `fetch().headers` dump | OK | No CSP/X-Frame-Options/HSTS/X-Content-Type-Options headers |
| 22 | 09:57:4x | browser_evaluate | `document.cookie` | OK — returns "" | Session cookie confirmed HttpOnly (XSS impact partially mitigated) |

## Statistics
- Total MCP calls: ~45 (navigate/snapshot/click/type/evaluate/screenshot/network combined)
- browser_evaluate calls: 9 (all succeeded)
- browser_navigate calls: 9
- browser_click/type calls: ~15
- Screenshots captured: 4
- Console errors observed: 0 (bug does not surface via console — required active DOM/network inspection to detect)
- ⚠️ Failures: 1 non-fatal — `browser_type` on Tên phương thức field (f1e129) timed out because field is `readonly` (expected/by-design, not an MCP issue)
