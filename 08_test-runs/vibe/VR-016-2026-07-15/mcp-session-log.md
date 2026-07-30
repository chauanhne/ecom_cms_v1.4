# MCP Session Log — VR-016 — 2026-07-15

## Session info
- Platform: web (Playwright MCP)
- Base URL: https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 (customer-facing, STG) + 1 lượt sang https://staging.fpt.vn/checkout/{orderId}/payment để đối chiếu giá thật
- Scope: Free-test theo yêu cầu user — trang chi tiết sản phẩm Camera Play 4, test trên 3 viewport (Desktop/Mobile/Tablet) bằng `browser_resize`
- Pre-flight: `browser_resize(1440,900)` + `browser_navigate` thành công ngay lần đầu, không cần login (trang public, khách vãng lai)

## Call history (chronological, condensed)

| # | Viewport | MCP method | Args (summary) | Result | Note |
|--:|----------|-----------|----------------|--------|------|
| 1 | Desktop | browser_resize | 1440×900 | OK | Pre-flight |
| 2 | Desktop | browser_navigate | camera-play-4 | OK, Console: 5 errors | Pre-flight |
| 3 | Desktop | browser_console_messages(error) | — | 5 errors: CORS, HTTP error, ERR_FAILED (cùng 1 request payment-method — đã biết VR-011), YouTube 404, permissions-policy | |
| 4 | Desktop | browser_take_screenshot | 01_desktop_top.png | OK | Baseline evidence — phát hiện video lỗi (BUG-012) |
| 5 | Desktop | browser_snapshot | — | OK, full tree | Đọc toàn bộ nội dung trang — phát hiện placeholder "Đặc tính dropdown 1" (BUG-011) |
| 6 | Desktop | browser_click | "7D Only" | OK | Giá 640k→760k đúng |
| 7 | Desktop | browser_click | "12 tháng" | OK | Giá 760k→1.020k đúng |
| 8-10 | Desktop | browser_click ×3 | Số lượng "+" ×3 (1→2→3→4) | OK (UI phản hồi) nhưng giá SAI mỗi bước | **BUG-010 phát hiện tại đây** — 2.000.000/2.199.999/2.600.000đ |
| 11 | Desktop | browser_find | "Đăng ký ngay" | OK | Đọc URL params, xác nhận qty truyền đúng dù giá preview sai |
| 12 | Desktop | browser_navigate | URL checkout trực tiếp (không qua click) | Dialog "chọn lại sản phẩm/dịch vụ" | Không phải bug — session validation |
| 13 | Desktop | browser_navigate | quay lại camera-play-4 | OK | Reset |
| 14 | Desktop | browser_click | Số lượng "+" (1→2), combo mặc định 3D/6-tháng | OK, giá → 1.100.000đ (❌ kỳ vọng 1.280.000) | Xác nhận bug ở combo khác |
| 15 | Desktop | browser_click | button "Mua ngay" (real click) | OK → `/checkout/{orderId}/payment` | Session giữ đúng lần này |
| 16 | Desktop | browser_wait_for | 2s | OK | Chờ trang checkout load |
| 17 | Desktop | browser_find + browser_snapshot(target) | "Cần thanh toán" / region "Thông tin thanh toán" | OK | Đọc breakdown thật: 1.386.000đ — 3 con số khác nhau cho cùng lựa chọn |
| 18 | Desktop | browser_navigate | quay lại camera-play-4 | OK | Reset |
| 19 | Desktop | browser_click | FAQ accordion item 1 | OK, expanded | PASS |
| 20 | Desktop | browser_click | "Xem tất cả thông số" | OK, modal mở | Nội dung placeholder xác nhận lần 2 (BUG-011) |
| 21 | Desktop | browser_take_screenshot | 06_desktop_specs_modal.png | OK | Evidence |
| 22 | Mobile | browser_resize | 390×844 | OK | |
| 23 | Mobile | browser_navigate | camera-play-4 | OK, 4 console errors (giống desktop) | |
| 24 | Mobile | browser_take_screenshot | 07_mobile_top.png | OK | |
| 25 | Mobile | browser_click | Số lượng "+" (1→2) | OK, giá → 1.100.000đ | Giống hệt desktop — xác nhận không phải lỗi viewport |
| 26 | Mobile | browser_take_screenshot | 08_mobile_qty2_price_bug.png | OK | |
| 27 | Mobile | browser_evaluate + browser_take_screenshot | scrollTo 35% height | 09_mobile_privileges_section.png | Placeholder content giống desktop |
| 28 | Tablet | browser_resize | 768×1024 | OK | |
| 29 | Tablet | browser_navigate | camera-play-4 | OK, 4 console errors | |
| 30 | Tablet | browser_take_screenshot | 10_tablet_top.png | OK | |
| 31 | Tablet | browser_click | Số lượng "+" (1→2) | OK, giá → 1.100.000đ | Giống hệt desktop+mobile |
| 32 | Tablet | browser_take_screenshot | 11_tablet_qty2_price_bug.png | OK | |
| 33 | Tablet | browser_take_screenshot(fullPage=true) | 12_tablet_fullpage.png | OK, nhưng thấy header lặp giữa trang | Nghi ngờ bug — cần verify thêm |
| 34 | Tablet | browser_evaluate | scrollTo(0,650) | scrollY=1257 | |
| 35 | Tablet | browser_take_screenshot (viewport thường) | 13_tablet_scroll_check.png | OK, KHÔNG có header lặp | Xác nhận bước 33 là artifact công cụ full-page, không phải bug thật |
| 36 | Tablet | browser_evaluate | scrollWidth/clientWidth | 768===768 | Không tràn ngang |

## Statistics
- Total MCP calls: ~40
- `browser_navigate`: 6 (3 viewport × camera page + 1 checkout attempt qua URL + 1 checkout qua click + 1 reset)
- `browser_resize`: 3 (1 mỗi viewport)
- `browser_click`: ~10
- `browser_snapshot`/`browser_find`: ~15
- `browser_take_screenshot`: 9 (bao gồm 1 fullPage)
- `browser_evaluate`: 3 (scroll + overflow check)
- `browser_console_messages`: 1 (baseline desktop, error levels giống nhau ở mobile/tablet quan sát qua page header "Console: N errors" mỗi lần navigate)
- `browser_wait_for`: 1

## Ghi chú quan trọng
- **Không có tài khoản/login nào cần thiết** — trang chi tiết sản phẩm là public.
- **Không có record/data nào bị tạo hay sửa đổi** trên hệ thống PROMO/admin — phiên này chỉ tương tác với trang khách hàng (customer-facing) và 1 lần tạo đơn checkout thật (`orderId` xuất hiện trong URL `/checkout/{orderId}/payment`) nhưng KHÔNG bấm nút "Thanh toán" cuối cùng — đơn ở trạng thái nháp/chưa hoàn tất, không phát sinh giao dịch thật.
