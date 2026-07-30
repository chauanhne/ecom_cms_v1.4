# Vibe Test Log — VR-009 — v1.3 — 2026-07-10

> **Mode: FREE-TEST** (không theo TC-MASTER — module "Ưu đãi PTTT" chưa qua `/analyze-requirements`/`/generate-tc`).
> Yêu cầu user: free test chức năng "Ưu đãi PTTT" tại `http://ecp-stag.fpt.net/content/checkout`, test theo kinh nghiệm, test bảo mật, test validate.

## Free-test 1: Search box — XSS + SQLi injection probe

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Truy cập `/content/checkout` | navigate → OK | ✅ PASS | Title "Danh sách nội dung PTTT" |
| 2 | Nhập `<script>alert(1)</script>' OR '1'='1` vào ô Tìm kiếm | type → OK | ✅ PASS | Giá trị hiển thị nguyên văn trong input, KHÔNG thực thi |
| 3 | Nhấn Tìm kiếm | click → OK | ✅ PASS | Trả "Không tìm thấy kết quả phù hợp." — không lỗi 500, không crash |
| 4 | Kiểm tra request body/response | network inspect | ✅ PASS | Payload urlencoded đúng chuẩn form; response là HTML fragment đã escape entity (`Kh&#xF4;ng t&#xEC;m...`) |

**Kết luận:** Search endpoint an toàn với injection cơ bản.

## Free-test 2: Create form — trường Mô tả PTTT (payload đặc biệt)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Vào `+ Tạo mới` | navigate → OK | ✅ PASS | |
| 2 | Điền Tên cấu hình, tick "Áp dụng cho tất cả các gói", chọn Kênh bán = tongdaiwifi | type/click → OK | ✅ PASS | |
| 3 | Nhập `<img src=x onerror=alert(...)>` vào ô Tên phương thức (row VietQR) | type → **blocked** | ⚠️ N/A | Field `readonly` — không sửa được qua UI (giảm surface tấn công ở field này) |
| 4 | Nhập `<b>Vibe XSS probe</b> "quote" 'single' & <script>1</script>` vào ô Mô tả (row VietQR) | type → OK | ✅ PASS (input accepted) | |
| 5 | Nhấn Lưu | click → OK | ✅ PASS | Redirect về danh sách, record mới id=18 |

## Free-test 3: Edit page — hiển thị lại record chứa payload (🔴 CRITICAL FINDING)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở `/content/checkout/edit/18` | navigate → OK | ❌ FAIL | Trang load nhưng **hiển thị khối JSON thô công khai** phía trên heading "Chỉnh sửa" |
| 2 | Kiểm tra `document.querySelector('[data-initial-bundle-id]')` | evaluate | ❌ FAIL | trả `null` — attribute bị mất khỏi DOM |
| 3 | Kiểm tra raw attribute `data-initial-payment-methods` | evaluate | ❌ FAIL | Giá trị bị **cắt cụt đúng tại dấu `'`** đầu tiên trong payload (`'single'`) |
| 4 | Đối chứng raw HTML server trả về (`fetch().text()`) | evaluate | ℹ️ INFO | Server nhúng payload đầy đủ, chỉ escape `"` (JSON), KHÔNG escape `'`/`<`/`>` cho ngữ cảnh HTML attribute → root cause xác nhận |
| 5 | Kiểm tra ô Kênh bán trên form | snapshot | ❌ FAIL | Hiển thị rỗng (placeholder "Chọn kênh bán") dù đã lưu `tongdaiwifi` |
| 6 | Kiểm tra ô Mô tả (row VietQR) | snapshot | ❌ FAIL | Hiển thị rỗng dù đã lưu payload |
| 7 | Screenshot bằng chứng | take_screenshot | ✅ Captured | `03_edit18_broken_html_xss.png` |

**Result: ❌ FAIL — CRITICAL.** Logged as **BUG-006** (`05_bug-reports/BUG-006-html-injection-mo-ta-pttt-vo-attribute-lo-du-lieu.md`).

## Free-test 4: Thử Lưu ở trạng thái hỏng (kiểm tra safety net)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Nhấn Lưu ngay (không sửa gì) | click → OK | ✅ PASS (safety net hoạt động) | Bị chặn: "Vui lòng chọn kênh bán." — required-field validation ngăn silent-save cho Kênh bán |
| 2 | Chọn lại Kênh bán = tongdaiwifi, nhấn Lưu | click → OK | ✅ PASS | Lưu thành công, **cập nhật đúng record id=18 cũ** (không tạo trùng — khác BUG-001/PROMO) |
| 3 | Mở lại `/content/checkout/edit/18` | navigate → OK | ✅ PASS | Sạch — `data-initial-bundle-id` hiện diện lại, không còn JSON rò rỉ. **Record tự phục hồi sau khi Lưu lại với data sạch.** |

**Result: ⚠️ PARTIAL.** Record recoverable, nhưng Mô tả gốc đã bị mất vĩnh viễn khi Lưu lại (không giữ nguyên, ghi đè bằng rỗng) — vẫn là mất dữ liệu, chỉ khác BUG-001 ở chỗ record KHÔNG bị khoá vĩnh viễn.

## Free-test 5: Đối chứng record sạch (baseline — không dính payload)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở `/content/checkout/edit/15` ("qc test mô tả", plain text dài) | navigate + evaluate | ✅ PASS | Toàn bộ `Descriptions[]` load đúng giá trị, `hasBundleAttr=true`, không rò rỉ text | 

**Kết luận:** Xác nhận bug KHÔNG phải lỗi chung của toàn bộ trường Mô tả — chỉ trigger khi giá trị chứa `'`/`<`/`>`.

## Free-test 6: Security spot-check (headers, cookie)

| # | Check | Result | Notes |
|---|-------|--------|-------|
| 1 | Response security headers (`fetch().headers`) | ⚠️ Gap | Không có `Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Strict-Transport-Security` — khớp finding đã ghi nhận ở VR-008 (module PROMO), có vẻ là gap hạ tầng chung |
| 2 | `document.cookie` | ✅ PASS | Trả `""` — session cookie xác nhận `HttpOnly`, giảm impact của XSS (không thể đánh cắp session token qua `document.cookie`) |

## Free-test 7: Regression spot-check — list/filter chức năng cơ bản

| # | Step | Result | Notes |
|---|------|--------|-------|
| 1 | Danh sách hiển thị đúng 13 record, phân trang, cột đầy đủ | ✅ PASS | STT/Tên cấu hình/Gói bán/Kênh bán/Thời gian/Người tạo-cập nhật đều hiển thị đúng |
| 2 | Record với nhiều Gói bán/Kênh bán hiển thị dạng "+N more" | ✅ PASS | Quan sát ở record "Cấu hình 1", "qc test áp dụng tất cả edit" |
