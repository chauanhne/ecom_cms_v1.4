# MCP Session Log — VR-003 — 2026-07-06

## Session info
- **Platform:** web (Playwright MCP)
- **Entry:** https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 (module CAM)
- **Checkout host:** https://staging.fpt.vn/checkout/{orderId}/payment (device = single-page checkout)
- **Orders (session):** 0000JG3GJ274 (clean, address anomaly→400), 0000JG3KIQ3K (session-contaminated cart "test"/Bắc Ninh→no-policy), 0000JG3ON7LS (clean, Tây Ninh Hiệp Hòa→no-policy on submit)
- **Pre-flight:** ✅ browser_navigate(camera-play-4) OK + browser_snapshot OK
- **Scope:** module CAM (9 TC) + CO v1.3 regression on camera + no-policy flow (COMMON-015/CO-017) + CO-014 (non-net cs nhà phố)

## Call history (summary)
| # | MCP method | Args | Result | TC/purpose |
|--:|-----------|------|--------|-----------|
| 1 | browser_navigate | camera-play-4 detail | OK | pre-flight |
| 2 | browser_snapshot | — | OK | map detail |
| 3 | browser_tabs close ×3 | idx 3,2,1 | OK | cleanup leftover tabs |
| 4 | browser_click | Chu kỳ 12 tháng | OK | TC-CAM-001 |
| 5 | browser_click | Số lượng + | OK | qty→2 |
| 6 | browser_evaluate | read price/qty/href | OK | 790k→1.700.000đ, qty2, href products=2091:2 extras 12 |
| 7 | browser_click | Mua ngay | OK → /checkout/0000JG3GJ274/payment | TC-CAM-001 |
| 8 | browser_wait_for/snapshot | — | OK | checkout single-page loaded |
| 9 | browser_take_screenshot | checkout_loaded | OK | TC-CAM-001/002/005 evidence |
| 10 | browser_click | Thanh toán (empty) | OK | TC-CAM-006 step1 |
| 11 | browser_evaluate | read errors | OK | "Vui lòng nhập số điện thoại." +họ tên+tỉnh |
| 12-13 | browser_type | name/phone | OK | TC-CAM-003 |
| 14 | browser_click+type | province Tây Ninh | OK | reveals ward/street/radio/Số nhà |
| 15 | browser_snapshot | — | OK | TC-CAM-003 mirror + CO radio regression + address cascade |
| 16 | browser_click | Chọn phường/xã | OK | TC-CAM-004 |
| 17 | (session autofill) | Phường Gia Lộc etc | — | anomaly: persistent-cart autofill |
| 18 | browser_console_messages | — | OK | found POST /v1/checkout/create 400 |
| 19 | browser_snapshot | — | OK | order 0000JG3KIQ3K contaminated cart ("test"/Bắc Ninh/x3) |
| 20 | browser_take_screenshot | priced_valid_address | OK | TC-CAM-006 step3 + CO-014 (2.445.000đ math) |
| 21 | browser_type/click | name→"Nguyen Van A", COD | OK | clean data |
| 22 | browser_click | Thanh toán | OK → dialog | no-policy |
| 23 | browser_snapshot | — | OK | dialog "Chưa hỗ trợ chính sách!" (Bắc Ninh no-policy) |
| 24 | browser_take_screenshot | no_policy_dialog | OK | TC-COMMON-015/CO-017 evidence |
| 25 | browser_click | Đóng | OK → homepage | COMMON-015 |
| 26 | browser_navigate | camera detail (fresh) | OK | clean retry |
| 27 | browser_click | Mua ngay | OK → 0000JG3ON7LS | fresh clean order |
| 28 | browser_evaluate | verify clean (empty) | OK | no contamination |
| 29-40 | type/click ×~10 | name/phone + Tây Ninh>Xã Hiệp Hòa>Khu vực 3>Số nhà 123 | OK | deliberate address (TC-CO-014) |
| 41 | browser_evaluate | price/button | OK | Cần thanh toán 955.000đ, button ENABLED (policy priced) |
| 42 | browser_click | COD + Thanh toán | OK → dialog | TC-CAM-007 attempt |
| 43 | browser_evaluate | — | OK | dialog "Chưa hỗ trợ chính sách!" (camera no-policy even at Hiệp Hòa) |
| 44 | browser_click | Đóng | OK → homepage | COMMON-015 re-confirm |

## Statistics
- **Total MCP calls:** ~55 (navigate ×3, snapshot ×8, evaluate ×12, click ×20, type ×8, tabs ×3, screenshot ×3, console ×1)
- **Outward actions (user-authorized STG):** 2 COD submit attempts — both returned no-policy dialog (no order created; camera has no valid policy at tested addresses). INET COD (VR-002) DID complete → policy is service-specific.
- **Anomaly:** persistent session cart state (leftover "test"/Bắc Ninh order) contaminated order 0000JG3KIQ3K; fresh order 0000JG3ON7LS was clean. `POST /v1/checkout/create` returned 400 for an invalid/no-policy address.
