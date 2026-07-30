# Vibe Test Log — VR-016 — v1.3 — 2026-07-15

> Free-test trang chi tiết Camera Play 4, 3 viewport. Không có TC-MASTER — log này ghi trình tự hành động + kết quả quan sát.

## Desktop (1440×900)

| # | Action | Result |
|---|--------|--------|
| 1 | `browser_resize(1440,900)` + navigate camera-play-4 | ✅ load OK, Page Title "Camera Play 4" |
| 2 | `browser_console_messages(error)` | 5 errors: CORS `payment-method` (đã biết VR-011), HTTP error cùng nguyên nhân, `ERR_FAILED` cùng request, YouTube thumbnail 404, Permissions-policy compute-pressure (YouTube player) |
| 3 | Screenshot baseline | Slide 1/4 = video YouTube lỗi "removed by the uploader" → ghi nhận BUG-012 |
| 4 | Click "7D Only" (Gói lưu trữ) | ✅ giá 640.000đ → 760.000đ |
| 5 | Click "12 tháng" (Chu kỳ) | ✅ giá 760.000đ → 1.020.000đ |
| 6 | Click "+" Số lượng (1→2) | ❌ giá → 2.000.000đ (kỳ vọng 2.040.000đ) |
| 7 | Click "+" (2→3) | ❌ giá → **2.199.999đ** (kỳ vọng 3.060.000đ) — số lẻ bất thường |
| 8 | Click "+" (3→4) | ❌ giá → 2.600.000đ (kỳ vọng 4.080.000đ) |
| 9 | Đọc URL "Đăng ký ngay" tại qty=4 | `products=2091:4&extras=1985:4:12` — qty truyền đúng trong URL, chỉ giá PREVIEW hiển thị sai |
| 10 | Navigate trực tiếp URL checkout (không qua click) | ⚠️ Dialog "Quý khách vui lòng chọn lại sản phẩm/dịch vụ" — session bảo vệ đúng cách, không phải bug, chỉ không dùng được để verify nhanh |
| 11 | Quay lại trang chi tiết, reset về qty=1, click "+" → qty=2 (combo 3D/6-tháng mặc định) | ❌ giá → 1.100.000đ (kỳ vọng 1.280.000đ) — xác nhận bug ở combo khác cũng vậy |
| 12 | Click button "Mua ngay" (real click, giữ session) tại qty=2 | ✅ điều hướng `/checkout/{orderId}/payment` thành công |
| 13 | Đọc breakdown "Thông tin thanh toán" ở checkout thật | `FPTCameraPlay4 - 2 cái: 800.000đ` + `3D FPT Camera Only - 6 tháng x2: 300.000đ` + `Phí triển khai/lắp đặt Camera - 2 cái: 330.000đ` + voucher tự động `-44.000đ` = **1.386.000đ** — khác cả 2 con số ở trang chi tiết (1.280.000 kỳ vọng, 1.100.000 preview lỗi) |
| 14 | Quay lại trang chi tiết, click FAQ accordion item 1 | ✅ expand đúng, nội dung hiển thị |
| 15 | Click "Xem tất cả thông số" | ✅ modal mở, nhưng nội dung toàn placeholder CMS ("Đặc tính dropdown 1" / "Giá trị đặc tính 1", v.v., kể cả "Đặc tính text: Text") → BUG-011 |
| 16 | Snapshot toàn trang (post-modal) | Ghi nhận phụ: 2 dialog xếp chồng trong DOM (không chắc do thao tác lặp của chính phiên test — không log bug riêng) |

## Mobile (390×844)

| # | Action | Result |
|---|--------|--------|
| 1 | `browser_resize(390,844)` + navigate | ✅ load OK, 4 console errors giống desktop |
| 2 | Screenshot top | Layout 1-cột sạch, sticky CTA đáy "Tạm tính: 640.000đ / Đăng ký ngay", video lỗi giống desktop |
| 3 | Click "+" Số lượng (1→2) | ❌ giá → 1.100.000đ — **giống hệt desktop** cho cùng combo (3D/6-tháng) |
| 4 | Scroll xuống khối Đặc quyền/Thông số | Placeholder giống desktop ("Đặc tính dropdown 1"...), sticky CTA vẫn đồng bộ giá đúng (nhưng là giá lỗi) 1.100.000đ, không đè nội dung |

## Tablet (768×1024)

| # | Action | Result |
|---|--------|--------|
| 1 | `browser_resize(768,1024)` + navigate | ✅ load OK, 4 console errors giống desktop/mobile |
| 2 | Screenshot top | Layout 1-cột (giống mobile, không phải 2-cột desktop) — breakpoint hợp lý ở 768px |
| 3 | Click "+" Số lượng (1→2) | ❌ giá → 1.100.000đ — **giống hệt desktop + mobile** |
| 4 | `browser_take_screenshot(fullPage=true)` | ⚠️ Thấy header "FPT Telecom" xuất hiện giữa trang (sau khối Thông số, trước heading "Camera Play 4") — nghi ngờ bug layout |
| 5 | `browser_evaluate(scrollTo(0,650))` rồi screenshot viewport thường (không full-page) | ✅ Xác nhận KHÔNG có header trùng lặp thật — chỉ header sticky ở top (bình thường) + CTA sticky ở đáy (bình thường). Kết luận: bước 4 là **artifact của cơ chế chụp full-page khi có sticky header**, không phải bug thật. |
| 6 | `browser_evaluate` check `scrollWidth`/`clientWidth` | `768 === 768` → không tràn ngang |

## Kết luận
3 bug mới (BUG-010/011/012) đều **tái hiện giống hệt trên cả 3 viewport** — xác nhận nguồn gốc là logic/data dùng chung (JS tính giá + CMS content), không phải lỗi CSS/responsive cục bộ. Layout responsive tự thân (không tính nội dung/giá) hoạt động tốt trên cả 3 kích thước màn hình.
