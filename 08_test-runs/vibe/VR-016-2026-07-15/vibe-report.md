# Vibe Test Report — VR-016 — v1.3 — 2026-07-15

> Platform: web (Playwright MCP), 3 viewport (responsive)
> Environment: https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 (STG) — trang chi tiết sản phẩm Camera Play 4
> Scope: **Free-test** theo yêu cầu user — trang chi tiết sản phẩm hiện **chưa có REQ/SC/TC chính thức** trong pipeline (TC-CAM-001~016 hiện có chỉ cover luồng checkout, không cover trang chi tiết/product detail page). Test trên 3 viewport: Desktop (1440×900), Mobile (390×844), Tablet (768×1024).

## Summary

| Viewport | Console errors baseline | Layout issues | Chức năng chính hoạt động |
|----------|--------------------------|----------------|------------------------------|
| Desktop 1440×900 | 4-5 (CORS + video 404, không đổi theo viewport) | Không | Gói lưu trữ ✅, Chu kỳ ✅, Số lượng ⚠️ (xem BUG-010), Mua ngay ✅, FAQ accordion ✅, Modal thông số ✅ (nhưng nội dung lỗi, xem BUG-011) |
| Mobile 390×844 | Giống desktop | Không (no horizontal overflow), sticky CTA không đè nội dung | Giống desktop, bug giá tái hiện y hệt |
| Tablet 768×1024 | Giống desktop | Không (dùng layout 1-cột như mobile, không phải 2-cột như desktop — responsive hợp lý) | Giống desktop, bug giá tái hiện y hệt |

**3 bug mới phát hiện, đều tái hiện giống nhau trên cả 3 viewport (xác nhận không phải lỗi CSS/responsive riêng lẻ, mà là lỗi logic/data dùng chung):**

| Bug | Priority | Tóm tắt |
|-----|----------|---------|
| 🔴 **BUG-010** | P1 Critical | Giá "Tạm tính" tính SAI khi Số lượng > 1 — không tuyến tính, không theo quy luật rõ ràng (qty=3 ra số lẻ "2.199.999đ" — dấu hiệu lỗi floating-point). Giá thực tế ở checkout thật (1.386.000đ, qty=2) khác cả giá tuyến tính kỳ vọng (1.280.000đ) lẫn giá preview lỗi (1.100.000đ) — 3 con số khác nhau cho cùng 1 lựa chọn. |
| 🟠 **BUG-011** | P2 Major | Khối "Thông số nổi bật", modal "Thông số kỹ thuật", và tiêu đề khối Đặc quyền hiển thị **nguyên văn tên field CMS/placeholder** ("Đặc tính dropdown 1", "Giá trị đặc tính 1", "Đặc tính text: Text", "Tiêu đề chung đặc quyền") thay vì nội dung thật — dữ liệu chưa được admin cấu hình cho SKU này. |
| 🟡 **BUG-012** | P3 Minor | Video giới thiệu (slide 1/4 đầu gallery) là YouTube video đã bị gỡ ("removed by the uploader") — hiển thị lỗi ngay ấn tượng đầu tiên. |

**Điểm PASS đáng chú ý:**
- Toggle "Gói lưu trữ" (3D FPT Camera Only / 7D Only) và "Chu kỳ" (6 tháng / 12 tháng) cập nhật giá đúng, đồng bộ giữa khối giá chính và thanh CTA dính đáy.
- Nút "Mua ngay" điều hướng đúng sang checkout thật, giữ đúng session (khác với việc tự ý điều hướng bằng URL — sẽ bị chặn bởi dialog "Quý khách vui lòng chọn lại sản phẩm/dịch vụ", đây là behavior bảo vệ session hợp lý, không phải bug).
- FAQ accordion mở/đóng đúng.
- Responsive: không có tràn ngang (horizontal overflow) ở bất kỳ viewport nào; Tablet chuyển sang layout 1-cột hợp lý; sticky bottom CTA không đè lên nội dung ở mobile/tablet.
- Ban đầu nghi ngờ có header trùng lặp giữa trang khi xem full-page screenshot ở Tablet — đã **verify lại bằng scroll thực tế** và xác nhận đây chỉ là artifact của công cụ chụp full-page (không phải bug thật) — ghi nhận để tránh false-positive.

## Chi tiết theo viewport

### Desktop (1440×900)
- Baseline: 5 console errors (CORS `packages/promotions/payment-method` — đã biết từ VR-011; YouTube-related 404/permissions-policy — mới, liên quan BUG-012).
- Test Gói lưu trữ: 3D→7D, giá 640.000đ→760.000đ ✅ đúng.
- Test Chu kỳ: 6 tháng→12 tháng (tại 7D), giá 760.000đ→1.020.000đ ✅ đúng.
- Test Số lượng 1→2→3→4 (tại 7D/12-tháng): 1.020.000 → 2.000.000 (❌ kỳ vọng 2.040.000) → 2.199.999 (❌ kỳ vọng 3.060.000) → 2.600.000 (❌ kỳ vọng 4.080.000) → **BUG-010**.
- Test modal "Xem tất cả thông số": mở đúng, nhưng nội dung toàn placeholder → **BUG-011**. Ghi nhận phụ: có lần mở ra 2 dialog xếp chồng (chưa đủ số lần re-verify để log riêng).
- Test "Mua ngay" (qty=2, combo 3D/6-tháng): vào thẳng `/checkout/{id}/payment`, breakdown thật: FPTCameraPlay4×2=800.000đ + 3D FPT Camera Only 6th×2=300.000đ + Phí lắp đặt×2=330.000đ − voucher tự động 44.000đ = **1.386.000đ** (khác cả 2 con số ở trang chi tiết) → củng cố BUG-010.
- FAQ accordion: PASS.

### Mobile (390×844)
- Console errors: giống desktop (4, không có URL video 404 lần 2 do cache).
- Layout: single-column, sticky CTA đáy, không tràn ngang, không đè nội dung.
- Reproduce BUG-010: qty=2 (combo 3D/6-tháng) → 1.100.000đ, giống hệt desktop.
- Reproduce BUG-011: khối "Thông số nổi bật" với placeholder giống desktop, chỉ đổi vị trí trong luồng cuộn (do responsive reflow, không phải bug).
- Reproduce BUG-012: video lỗi y hệt.

### Tablet (768×1024)
- Console errors: giống desktop/mobile.
- Layout: dùng breakpoint 1-cột (giống mobile hơn là desktop 2-cột) — hợp lý ở 768px, không phải bug.
- Reproduce BUG-010: qty=2 → 1.100.000đ, giống hệt desktop/mobile.
- Full-page screenshot ban đầu gây nghi ngờ có header lặp giữa trang — **đã verify lại bằng cuộn thực tế, xác nhận KHÔNG có bug**, chỉ là giới hạn công cụ chụp ảnh full-page với sticky header.
- Không tràn ngang (`scrollWidth === clientWidth === 768`).

## Locator Coverage

| Trang | Elements captured | Verified ✅ |
|-------|---------------------|------------|
| Trang chi tiết Camera Play 4 (3 viewport) | ~15 (gallery, toggle Gói lưu trữ/Chu kỳ, Số lượng stepper, Mua ngay, FAQ accordion, modal thông số) | 15 |

Chi tiết: `vibe-locators.md` + `mcp-session-log.md`.

## Recommendation

1. **BUG-010 (P1)** cần Dev fix khẩn — rủi ro khách hàng nhìn giá sai trên trang sản phẩm rồi bị tính tiền khác ở checkout, ảnh hưởng trực tiếp niềm tin/khiếu nại.
2. **BUG-011 (P2)** cần Content/BA rà soát nhập liệu Đặc tính/Đặc quyền cho Camera Play 4 (và audit thêm các SKU khác xem có bị chung tình trạng không).
3. **BUG-012 (P3)** content team thay video/ảnh khác.
4. **Khuyến nghị lớn hơn:** đưa "Trang chi tiết sản phẩm" (Product Detail Page — áp dụng chung Camera/AP/Internet/UF) vào `/analyze-requirements` chính thức, vì đây là trang khách hàng nhìn thấy đầu tiên và hiện hoàn toàn chưa có REQ/SC/TC coverage — 3 bug tìm được trong 1 phiên free-test ngắn cho thấy rủi ro coverage gap ở đây khá cao.
5. Nên test nhanh 1-2 sản phẩm Camera/Internet/AP khác bằng cùng kịch bản (đổi Số lượng) để xác định BUG-010 là lỗi cục bộ SKU này hay lỗi chung toàn bộ trang chi tiết sản phẩm — ảnh hưởng độ ưu tiên fix.
