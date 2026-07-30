# Vibe Test Log — VR-010 — v1.3 — 2026-07-10

> **Mode: FREE-TEST** — theo yêu cầu user: free test chức năng "Quản lý gói bán" (danh sách, tạo, cập nhật), test theo kinh nghiệm + bảo mật + validate. **Không có TC-MASTER** cho module này.

## Free-test 1: Danh sách — search box XSS/SQLi probe

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Truy cập `/content/sales-package` | navigate → OK (sau 2 lần lỗi transient: ERR_CONNECTION_REFUSED, 502 Bad Gateway) | ✅ PASS | "Danh sách nội dung gói bán", 101 record |
| 2 | Nhập `<script>alert(1)</script>' OR '1'='1` vào ô Tìm kiếm | type → OK | ✅ PASS | Không thực thi, hiển thị nguyên văn trong input |
| 3 | Nhấn Tìm kiếm | click → OK | ✅ PASS | "Không tìm thấy kết quả phù hợp." — không lỗi 500 |
| 4 | Kiểm tra network request | inspect POST get-bundle-channel-list | ✅ PASS | Không có bất thường |

## Free-test 2: Xem cấu trúc record có sẵn (Combo Giga, id=44) — kiểm tra pattern data-initial-*

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở `/content/sales-package/edit/44` | navigate → OK | ✅ PASS | Form đầy đủ: Tag line, Đặc tính, Đặc quyền (4 rows), Mô tả card gói/ngắn/dài (rich text), banner/ảnh/video |
| 2 | Scan DOM cho `data-initial-*` JSON blob (pattern gây BUG-006 ở module PTTT) | evaluate | ℹ️ INFO | **Không tìm thấy pattern này** — module dùng `data-record-id`/`data-bundle-id`/`data-channel-id` (giá trị đơn giản, không phải JSON) → loại trừ vector tấn công giống BUG-006 ngay từ đầu |

## Free-test 3: Tạo mới — XSS payload trên toàn bộ text field

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Vào `+ Tạo mới`, chọn Gói bán = "combo giga 2" | select2 click+type+select → OK | ✅ PASS | Form tự động điền Tên hiển thị/Sản phẩm/Đặc tính từ data gói |
| 2 | Chọn Kênh bán = "fpt.vn" | select2 → OK | ✅ PASS | |
| 3 | Nhập Tag line = `<b>Tagline</b> "q" 'single' & <script>1</script>` | type → OK | ✅ PASS (input accepted) | |
| 4 | Nhập Tiêu đề chung đặc quyền = `Đặc quyền test 'single' "double" <b>bold</b>` | type → OK | ✅ PASS | |
| 5 | Thêm 1 dòng Đặc quyền, nhập Tiêu đề = `Tiêu đề 'test' <script>2</script>`, Nội dung = `Nội dung "test" 'single quote' <img src=x onerror=alert(1)>` | click "+ Thêm đặc quyền" + type → OK | ✅ PASS | |
| 6 | Nhập Mô tả card gói (rich text/Quill) = `Mo ta test <script>alert('richtext-xss')</script> "quote" 'single'` | click editor + type → OK | ✅ PASS | Hiển thị literal text trong editor, không bị interpret thành HTML |
| 7 | Nhấn Lưu | click → OK | ✅ PASS | Redirect về danh sách, record mới id=145, tổng record tăng 101→102 |

## Free-test 4: Chỉnh sửa — reload kiểm tra render lại payload (🟢 KHÔNG có bug — trái ngược BUG-001/BUG-006)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở `/content/sales-package/edit/145` | navigate → OK, 0 console error | ✅ PASS | |
| 2 | Kiểm tra `document.body.innerText` đầu trang | evaluate | ✅ PASS | Không có JSON/text rò rỉ (khác hẳn BUG-006) |
| 3 | Kiểm tra Tag line | snapshot | ✅ PASS | Hiển thị đúng nguyên văn `<b>Tagline</b> "q" 'single' & <script>1</script>` trong input value — an toàn vì nằm trong `.value`, không render thành HTML |
| 4 | Kiểm tra Tiêu đề chung đặc quyền | snapshot | ✅ PASS | Đúng nguyên văn |
| 5 | Kiểm tra Đặc quyền row (Tiêu đề + Nội dung) | snapshot | ✅ PASS | Cả 2 field đúng nguyên văn, kể cả payload `<img onerror>` |
| 6 | Kiểm tra Mô tả card gói (rich text) | snapshot | ✅ PASS | Hiển thị literal text đúng nguyên văn trong `<p>`, không bị parse thành thẻ `<script>`/`<img>` thật |
| 7 | Kiểm tra `innerHTML` thực tế của Quill editor | evaluate | ✅ PASS | `<p>Mo ta test &lt;script&gt;alert('richtext-xss')&lt;/script&gt; "quote" 'single'</p>` — xác nhận HTML-entity-encode đúng chuẩn |

**Result: ✅ PASS toàn bộ — không phát hiện injection/data-loss nào ở module này.**

## Free-test 5: Paste-based XSS bypass attempt (nâng cao)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Dispatch synthetic `ClipboardEvent('paste')` với `text/html = <img src=x onerror="window.__pasteXssFired=true">` vào Quill editor | evaluate | ✅ PASS (an toàn) | `xssFired: false`, `innerHTML` của editor không đổi — Quill sanitize/reject payload paste |

**Lưu ý:** đây là test nâng cao mô phỏng qua JS `dispatchEvent`, không phải paste thật của trình duyệt (Ctrl+V) — có thể không phản ánh 100% hành vi paste thực tế do giới hạn của Clipboard API trong automation. Kết quả PASS nhưng nên coi là **indicative, không phải conclusive 100%** cho paste thật.

## Free-test 6: Validate required-field (form trống)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Vào `+ Tạo mới`, không chọn Gói bán, nhấn Lưu ngay | click → OK | ✅ PASS | Báo lỗi "Vui lòng chọn kênh bán." — các field khác (Tên hiển thị, Nhóm đặc tính, Tiêu đề đặc quyền...) chưa render vì phụ thuộc Gói bán được chọn trước, nên chưa test được validate của chúng ở bước này |

## Free-test 7: Security spot-check

| # | Check | Result | Notes |
|---|-------|--------|-------|
| 1 | Response security headers (`fetch().headers`) | ⚠️ Gap | Thiếu CSP/X-Frame-Options/X-Content-Type-Options/HSTS — khớp gap site-wide đã ghi ở VR-008/VR-009 |
| 2 | `document.cookie` | ✅ PASS | Rỗng — session cookie HttpOnly |

## ⚠️ Bất thường môi trường (không phải bug của module test)

| # | Hiện tượng | Ghi chú |
|---|-----------|---------|
| 1 | 2 lần lỗi transient khi navigate đầu run: `ERR_CONNECTION_REFUSED`, `502 Bad Gateway` | Tự phục hồi ở lần thử thứ 3 |
| 2 | Tab browser tự động điều hướng sang `/content/sales-package/promotion-content/create` (module PROMO) và sau đó `/content/checkout` (module PTTT) mà KHÔNG có action nào từ phiên test này | Mạnh mẽ gợi ý có **phiên/tester khác đang dùng chung session/browser trên STG đồng thời** |
| 3 | 1 lần lỗi "Target page, context or browser has been closed" khi click, theo sau bởi redirect `/login` rồi tự resolve về Dashboard (vẫn đã đăng nhập) | Transient, tự phục hồi |
| 4 | Record `id=18` (từ VR-009, BUG-006 test) đổi tên từ "VibeTest XSS Probe 2026-07-10" thành "â" | KHÔNG do phiên test này gây ra — nghi tester khác đã chỉnh sửa record đó song song |

→ Do các bất thường trên, **dừng test sớm hơn kế hoạch** để tránh kết quả không đáng tin cậy khi state bị thay đổi bởi actor khác ngoài kiểm soát. Các hạng mục validate boundary/duplicate/upload ảnh **chưa được test** — xem khuyến nghị trong vibe-report.md.
