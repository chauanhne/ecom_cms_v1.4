# MCP Session Log — VR-011 — 2026-07-13

## Session info
- Platform: web (Playwright MCP)
- Browser: Chromium (headless MCP-controlled)
- Viewports used: 390x844 (mobile, primary focus) + 1440x900 (desktop, comparison check)
- Pre-flight: ✅ `browser_navigate` + `browser_snapshot` both OK on first load of https://staging.tongdaiwifi.vn/internet/combo-giga

## Call history (key calls)

| # | Time (approx) | MCP method | Args (summary) | Result | Note |
|--:|------|-----------|----------------|--------|------|
| 1 | 08:02 | browser_resize | 390x844 | OK | Pre-flight mobile viewport |
| 2 | 08:02 | browser_navigate | combo-giga detail URL | OK | Pre-flight |
| 3 | 08:02 | browser_take_screenshot | 01_combo-giga_mobile_initial.png | OK | Evidence |
| 4 | 08:02 | browser_snapshot | — | OK | Accessibility tree — no Extra section on detail page |
| 5 | 08:03 | browser_click | "Đăng ký ngay" (ref e145) | OK → navigated to staging.fpt.vn checkout | — |
| 6 | 08:03 | browser_take_screenshot | 02_checkout_mobile_initial.png | OK | — |
| 7 | 08:03 | browser_snapshot | — | OK | Step 1 "Đăng ký" form found |
| 8 | 08:03 | browser_type | Họ tên = "Nguyen Van Test" | OK | — |
| 9 | 08:03 | browser_type | Số điện thoại = "0987654321" | OK | — |
| 10 | 08:03 | browser_click | Chọn tỉnh thành phố → Hà Nội | OK | — |
| 11 | 08:03 | browser_click | Chọn phường/xã → Phường Cầu Giấy | OK | — |
| 12 | 08:04 | browser_click | Chọn tên đường → Cầu Giấy | OK | — |
| 13 | 08:04 | browser_type | Số nhà = "123" | OK | — |
| 14 | 08:04 | browser_click | "Tiếp tục" (ref f7e131) | Timed out first attempt (dialog overlay/API timeout), retried | POST /v1/checkout/address timed out 20002ms |
| 15 | 08:04 | browser_click | "Đồng ý" dismiss error dialog | OK | Error dialog: "Đã có lỗi trong quá trình xử lý..." |
| 16 | 08:05 | browser_click | "Tiếp tục" retry | OK → navigated to /payment step | Succeeded on retry |
| 17 | 08:05 | browser_snapshot | — | OK | Payment step — "Thông tin sản phẩm" radiogroup EMPTY |
| 18 | 08:05 | browser_take_screenshot | 04_payment_page_mobile.png | OK | Evidence of empty Extra section + price 299.000đ |
| 19 | 08:05 | browser_network_requests | static=false | OK | Captured API call list |
| 20 | 08:05 | browser_network_request #112 | response-body | OK | checkout/get full payload — confirms line_items/pricing |
| 21 | 08:06 | browser_network_request #69 | response-body | OK | packages/get — confirms Extra data EXISTS server-side (FPT Play Box 650 max 4, AccessPointAC1200C max 3, 3 extra service groups) |
| 22 | 08:06 | browser_evaluate | DOM innerHTML of "Thông tin sản phẩm" container | OK | Confirmed empty `<div role="radiogroup">` with empty accordion — 0 items rendered |
| 23 | 08:06 | browser_resize | 1440x900 (desktop) | OK | Compare viewport |
| 24 | 08:06 | browser_take_screenshot | 05_payment_page_desktop_compare.png | OK | Confirms bug NOT mobile-specific |
| 25 | 08:07 | browser_snapshot | — | OK | Re-confirm empty radiogroup at desktop size |
| 26 | 08:07 | browser_click | Radio "Ví MoMo 3 khuyến mãi" (ref f7e480) | OK | PTTT change |
| 27 | 08:07 | browser_wait_for | 2s | OK | — |
| 28 | 08:07 | browser_network_requests | filter=checkout\|payment | OK | New call #113 checkout/payment appeared after PTTT change |
| 29 | 08:07 | browser_network_request #113 | request-body + response-body | OK | Confirms body `{"selected_payment_method":"Online","selected_online_method":"MOMO"}`, 200 OK |
| 30 | 08:08 | browser_network_requests | static=false | OK | Confirms follow-up chain: checkout/payment → voucher/list [504] → voucher/apply [504] → checkout/get |
| 31 | 08:08 | browser_network_request #116 | response-body | OK | Confirms `selected_online_method:"MOMO"` persisted, grand_total recalculated (unchanged 299.000đ, no MoMo promo auto-applied) |
| 32 | 08:08 | browser_resize | 390x844 (back to mobile) | OK | — |
| 33 | 08:08 | browser_take_screenshot | 06_payment_momo_selected_mobile.png | OK | Final evidence |
| 34 | 08:08 | browser_console_messages | level=error, all=true | OK | 10 errors captured (CORS, timeouts, 504s) |

## Statistics
- Total MCP calls: 34 (interactive) + several network_request detail pulls
- find/snapshot calls: 8 (all successful)
- Action calls (click/type/select): 12 (all successful)
- Network inspection calls: 6 (browser_network_requests / browser_network_request)
- ⚠️ Failures: none at MCP layer. App-layer failures observed: `/v1/checkout/address` timeout (20s, first attempt), `/v1.1/packages/promotions/payment-method` CORS-blocked, `/v1/voucher/list` + `/v1/voucher/apply` → 504 Gateway Timeout (recurring, ~15s upstream latency each) — all logged in vibe-report.md as findings, not MCP tooling issues.
