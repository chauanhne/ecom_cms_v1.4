# Vibe Test Log — VR-008 — v1.3 — 2026-07-10

> Module: PROMO. Scope: (1) retest BUG-001, (2) light regression spot-check, (3) free-test theo yêu cầu user — ưu tiên case không có trong TC-MASTER, case bảo mật, case dựa kinh nghiệm.

## Retest: BUG-001 (Stored XSS + hỏng record vĩnh viễn)

| # | Step | Result | Notes |
|---|------|--------|-------|
| 1 | Mở lại `/edit/21` (record đã báo cáo hỏng ở VR-007) | 🔴 Vẫn y hệt VR-007 | 3 console error (404 @ edit/x + 2× "Invalid or unexpected token"), form trống trơn, Thời gian cập nhật vẫn 09:55 (không đổi) |
| 2 | Mở thêm `/edit/25`, `/edit/24`, `/edit/23` (record mới tạo giữa các phiên trước, tên "Gói F-Safe"/"Access Point AC1200C test") | 🔴 CẢ 3 đều hỏng giống hệt id=21 | `window.__promotionContentEditModel` của id=25 xác nhận: `TagLine` chưa escape (`<script>console.log(...)`) trong khi `DetailDescription`/`PaymentDescription` (rich text) ĐÃ escape đúng (`&lt;script&gt;`) — thu hẹp phạm vi lỗi: chỉ `Cycles[].TagLine`/`Benefits`, không phải toàn bộ trường |
| 3 | Mở `/edit/26` (record sạch, không ai test payload) | ✅ PASS, 0 console error | Baseline xác nhận: lỗi không phải universal, chỉ xảy ra khi giá trị chứa `<script>`/HTML đặc biệt |

**Kết luận: BUG-001 vẫn Open, KHÔNG được fix từ VR-007. Phạm vi ảnh hưởng thực tế đã tăng từ 1 record (id=21) lên ít nhất 4 record (21, 23, 24, 25) — nhiều khả năng do người khác/phiên trước thử lại payload trên gói "sạch" khác (Gói F-Safe, Access Point AC1200C test) và cũng bị hỏng tương tự.**

---

## Free-test bảo mật (ưu tiên theo yêu cầu user)

### FT-SEC-01: HTTP security headers
- Fetch trang danh sách (`credentials:'include'`) → response headers: chỉ có `content-encoding`, `content-type`, `date`, `server`, `vary`, `x-proxy-cache`.
- **KHÔNG có**: `X-Frame-Options` / `Content-Security-Policy` (frame-ancestors), `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`, `Referrer-Policy`.
- **Kết quả: ⚠️ FINDING (Low/Medium)** — thiếu security header cơ bản, tăng rủi ro clickjacking (không có X-Frame-Options/CSP) và MIME-sniffing (không có X-Content-Type-Options). Mức độ tuỳ risk appetite vì đây là trang admin nội bộ, nhưng vẫn nên có defense-in-depth.

### FT-SEC-02: Session cookie exposure
- `document.cookie` trả về chuỗi rỗng `""` dù đã login.
- **Kết quả: ✅ PASS (positive)** — cookie phiên là HttpOnly, JS không đọc được → giảm nhẹ tác động của BUG-001 (XSS không thể trực tiếp đánh cắp session cookie qua `document.cookie`, dù vẫn có thể thực thi hành động khác trong ngữ cảnh trang).

### FT-SEC-03: Auth enforcement ở API level (không dựa vào UI)
- Gọi thẳng `fetch('/content/sales-package/promotion-content/get-promotion-content-list', {credentials:'omit', ...})` (loại bỏ cookie).
- **Kết quả: ✅ PASS** — trả về `401 AUTH_401` rõ ràng ("Bạn chưa đăng nhập hoặc phiên làm việc đã hết hạn"), không rò rỉ data khi thiếu credential.

### FT-SEC-04: Business-logic trust vào client-controlled query param
- API `search-select-channel` nhận param `allowUsedChannels` (client tự set).
- Với `allowUsedChannels=false` (mặc định UI dùng) → trả `data:[]` (đã lọc, đúng như kỳ vọng ẩn kênh đã dùng — BR-06).
- Với `allowUsedChannels=true` (tự đổi qua fetch trực tiếp, không qua UI) → trả về ĐẦY ĐỦ cả 3 kênh, kể cả kênh đã dùng.
- **Kết quả: ⚠️ FINDING (Informational/Low)** — server tin tưởng hoàn toàn giá trị client gửi lên để quyết định filter. Bản thân endpoint GET này chỉ là "gợi ý danh sách" nên rủi ro độc lập thấp, nhưng đây là dấu hiệu **thiếu server-side re-validate business rule (BR-06 unique kênh)** — cần kiểm tra thêm ở bước Lưu/Submit thật (không kiểm chứng được trong phiên này do giới hạn thời gian, xem FT-SEC-04b).

### FT-SEC-05: SQLi/XSS payload trong search box danh sách
- Nhập `' OR 1=1 -- <img src=x onerror=alert(1)>` vào ô "Lọc theo gói bán".
- **Kết quả: ✅ PASS** — 0 console error, hiển thị "Không tìm thấy kết quả", giá trị input hiển thị lại đúng dạng text (đã escape), không có injection/XSS xảy ra ở ô search này.

---

## Free-test dựa trên kinh nghiệm (data quality / edge case)

### FT-EXP-01: Tag line/Nội dung ưu đãi — whitespace-only — ❌ RETRACTED (không phải bug)
- Tạo mới: Loại gói=AP, Gói bán="content 1.2" (gói sạch), Kênh=tongdaiwifi, Gói tính cước=Trả trước, Chu kỳ=1 tháng, **Tag line = "   " (3 space)**, **Nội dung ưu đãi = "   " (3 space)**.
- Nhấn Lưu → Lưu thành công (record id=31).
- **Ban đầu tôi ghi nhận đây là "bug bypass required-field (*)"** — **claim này SAI**, đã bị user chỉ ra và retract. Kiểm tra lại `02_analyze-requirements/v1.3/MEMORY.md` (REQ-PROMO-021/022) xác nhận Tag line/Nội dung ưu đãi được BA định nghĩa **optional** (cột "N" trong bảng field, Analyst Note "Tùy chọn"), KHÔNG phải required. Dấu `*` tôi thấy trên UI là của nhóm field khác (Loại gói*/Gói bán*/Kênh bán*), tôi đã tự suy diễn nhầm sang 2 field này mà không kiểm tra lại column header thực tế (snapshot tự chụp cũng không có `*` ở "Tag line"/"Nội dung ưu đãi").
- **Kết quả: KHÔNG PHẢI BUG** — whitespace-only là hành vi hoàn toàn bình thường đối với field optional. BUG-002 đã bị xoá khỏi bug-index.

### FT-EXP-02: Unicode/Emoji trong Tag line + phát hiện phụ: mất dữ liệu Cycles khi Sửa
- Mở lại `/edit/31`, sửa Tag line thành `🎉 Ưu đãi 特別 テスト 😀👍` (emoji + tiếng Nhật + tiếng Việt có dấu), giữ nguyên các field khác, nhấn Lưu.
- Lưu "thành công" (redirect về danh sách, record vẫn hiện trong list, Thời gian cập nhật đổi đúng).
- **Nhưng** mở lại `/edit/31` lần nữa để verify → `window.__promotionContentEditModel.Cycles` = **`[]` (mảng RỖNG)** — toàn bộ Gói tính cước/Chu kỳ/Tag line/Nội dung ưu đãi của record đã **biến mất hoàn toàn**, dù Lưu báo thành công không lỗi.
- **Kết quả: 🔴 FINDING nghiêm trọng (PLAUSIBLE — mới phát hiện 1 lần, chưa re-verify lần 2 do hết thời gian phiên)** — nghi vấn: màn Chỉnh sửa không tự động re-populate combobox "Gói tính cước"/"Chu kỳ" từ data cũ khi load (đã ghi nhận triệu chứng tương tự ở VR-005 — "form chỉ hiện placeholder tĩnh"), nên khi user chỉ sửa Tag line và bấm Lưu mà không tự tay chọn lại Gói tính cước/Chu kỳ, submit body gửi lên có 2 field đó rỗng → server (thay vì reject hoặc giữ giá trị cũ) đã **ghi đè Cycles thành mảng rỗng, xoá sạch dữ liệu**, không có confirm/warning nào cho user. Đây là **rủi ro mất dữ liệu âm thầm (silent data loss)** khi Sửa bất kỳ record nào nếu form không pre-fill đúng.
- **Khuyến nghị**: Dev cần xác nhận + fix gấp: (1) form Sửa phải pre-fill đúng Gói tính cước/Chu kỳ/mọi field từ data cũ, (2) server nên reject/giữ nguyên nếu Cycles gửi lên rỗng thay vì âm thầm overwrite, (3) QC cần re-verify lại trên 1 record khác để confirm không phải false positive do thao tác riêng của phiên này.

### FT-EXP-03: Regression — bulk-edit checkbox
- Chọn 2 record cùng Gói bán "Combo Giga" (kênh tongdaiwifi id=14 + kênh hifpt id=15) → nút "Chỉnh sửa (chung)" chuyển từ disabled → enabled đúng như kỳ vọng.
- **Kết quả: ✅ PASS** — không phát hiện regression so với VR-006.

---

## Ghi chú môi trường
- STG tiếp tục là môi trường DÙNG CHUNG: phát hiện thêm admin "Phạm Chí Hiếu" đang active-edit song song (record Combo Giga id=14 có Thời gian cập nhật đổi liên tục trong lúc tôi đang test), và có thêm các gói bán mới xuất hiện giữa phiên ("Bộ cảm biến CT-302" id=27/28/29, "goi ban 1.3 1" id=30, "Gói bán recheck bug"/"goi ban recheck bug 2" trong danh mục AP — tên gợi ý Dev/QA khác đang test song song, có thể liên quan retest BUG-001) — không do phiên VR-008 này tạo ra.
- Danh sách tăng từ 19 → 24 record trong phiên (thêm record id=31 do tôi tạo cho free-test whitespace/unicode).
