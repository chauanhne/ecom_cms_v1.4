# Vibe Test Report — VR-010 — v1.3 — 2026-07-10

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/content/sales-package (STG, admin Product Hub)
> **Mode: FREE-TEST** — theo yêu cầu user: free test chức năng "Quản lý gói bán" (danh sách/tạo/cập nhật), test theo kinh nghiệm + bảo mật + validate. **Không có TC-MASTER** cho module này.

## Phạm vi
Module **"Gói bán"** (menu Quản lý nội dung > Gói bán, `/content/sales-package`) — quản lý nội dung hiển thị của gói bán theo từng kênh (Tên hiển thị, Icon, Đặc tính, Tag line, Đặc quyền, Mô tả card/ngắn/dài dạng rich-text, banner, ảnh, video). Đây cũng là module **chưa có REQ/SC/TC chính thức** trong pipeline. Free-test bao trùm: danh sách + tìm kiếm, Tạo mới (toàn bộ text field với payload XSS), Chỉnh sửa (reload kiểm tra render lại), security spot-check.

## Summary

| Result | Count | Note |
|--------|-------|------|
| ✅ PASS | 14 | Toàn bộ payload XSS/HTML injection ở Tag line, Đặc quyền (title+content), Mô tả card gói (rich text Quill, cả typed lẫn synthetic-paste) đều được xử lý AN TOÀN |
| ⚠️ Gap (không phải bug mới) | 1 | Thiếu security headers (CSP/X-Frame-Options/HSTS/X-Content-Type-Options) — khớp gap site-wide đã ghi ở VR-008/VR-009 |
| ⏭ Cắt ngắn (môi trường) | 4 hạng mục | Duplicate validation, maxLength boundary, giới hạn đặc quyền/video, upload ảnh — chưa test do bất thường môi trường giữa run |

## 🟢 Kết quả chính: KHÔNG phát hiện bug injection nào — trái ngược BUG-001 (PROMO) và BUG-006 (PTTT)

Đây là module thứ 3 trong nhóm "Quản lý nội dung" (sau PROMO và PTTT) được free-test với cùng phương pháp: bơm payload `<script>`, `<img src=x onerror=...>`, `'`, `"`, `<b>` vào mọi trường text tự do (Tag line, Đặc quyền Tiêu đề/Nội dung, rich-text editor Mô tả card gói). **Kết quả: TẤT CẢ đều an toàn.**

- Các input field (Tag line, Đặc quyền) lưu payload trong `.value` attribute chuẩn — không có injection HTML/JS nào xảy ra khi render lại.
- Rich-text editor (Quill, `#bundleCardDescriptionEditor`) **HTML-entity-encode đúng chuẩn** cả khi gõ trực tiếp lẫn khi giả lập paste HTML clipboard (`<img onerror>` bị vô hiệu hóa, không chèn vào DOM).
- Trang Chỉnh sửa **không dùng pattern `data-initial-*` nhúng JSON thô vào HTML attribute** như module PTTT (root cause của BUG-006) — cấu trúc DOM khác biệt, loại trừ hẳn vector đó.
- Record test (id=145, "combo giga 2"/fpt.vn) load lại hoàn toàn sạch, không mất dữ liệu, 0 console error.

**Kết luận cho Dev/BA:** Module Gói bán (PKG) là một ví dụ TỐT về xử lý escape đúng cách — có thể dùng làm tham chiếu khi Dev fix BUG-001/BUG-006 ở 2 module kia.

## Locator Coverage

| Pages visited | Elements captured | Verified ✅ | Inferred ⚠️ |
|--------------|------------------|------------|--------------|
| 3 (Danh sách, Tạo mới, Chỉnh sửa) | 15 | 13 | 2 (Mô tả ngắn/dài — suy ra pattern, chưa test trực tiếp) |

→ Chi tiết: `vibe-locators.md` (run này) + đã merge vào `08_test-runs/vibe/vibe-locators-latest.md`.

## ⚠️ Bất thường môi trường (KHÔNG phải bug của module test)

Trong lúc chạy, ghi nhận nhiều dấu hiệu **có tester/phiên khác đang dùng chung session STG đồng thời**: 2 lỗi transient (`ERR_CONNECTION_REFUSED`, `502 Bad Gateway`) lúc đầu, tab browser tự điều hướng sang module PROMO rồi PTTT mà không có action nào từ phiên này, 1 lỗi "Target page has been closed", và record test cũ từ VR-009 (id=18) bị đổi tên bởi ai đó khác. → **Đã chủ động dừng test sớm hơn kế hoạch** để tránh kết quả sai lệch. Chi tiết đầy đủ: `mcp-session-log.md` + `vibe-log.md` mục "Bất thường môi trường".

## Free-test khác (không phải bug)

| Hạng mục | Kết quả |
|----------|---------|
| Search box XSS/SQLi payload | ✅ PASS — an toàn, không lỗi 500 |
| Session cookie | ✅ HttpOnly |
| Required-field validation (Kênh bán) | ✅ PASS — chặn đúng khi thiếu |
| Response security headers | ⚠️ Thiếu CSP/X-Frame-Options/X-Content-Type-Options/HSTS — site-wide gap (không riêng module này) |

## Recommendation

- **Không có bug mới cần báo Dev** cho module Gói bán qua đợt free-test này.
- **Khuyến nghị QC/BA:** đưa module "Gói bán" vào `/analyze-requirements` chính thức (giống khuyến nghị đã đưa cho PTTT ở VR-009) — đây cũng là chức năng admin active thật (102 record trên STG).
- **Cần test tiếp (chưa làm do môi trường bất ổn giữa run):**
  1. Duplicate validation — tạo lại đúng cặp Gói bán + Kênh bán đã tồn tại (vd "combo giga 2" + "fpt.vn", record id=145) → kỳ vọng có thông báo trùng.
  2. maxLength boundary — nhập >4000 ký tự vào Mô tả card gói.
  3. Giới hạn "Tối đa 10 đặc quyền" và "Tối đa 3 link video" — thêm quá số lượng cho phép.
  4. Upload ảnh/banner — sai định dạng, quá 1MB, quá số lượng "tối đa 10 ảnh".
  5. Chỉnh sửa THẬT một record có sẵn (không chỉ tạo-rồi-reload) — đổi Tag line của record đang active, Lưu, kiểm tra các field khác (Đặc tính, ảnh) có bị mất theo kiểu BUG-003 (PROMO) hay không.
  6. "Mô tả ngắn"/"Mô tả dài" — chưa trực tiếp test payload (chỉ test "Mô tả card gói"), nên re-verify riêng dù cùng pattern Quill.
- **Khuyến nghị vận hành:** nếu nhiều tester/automation cùng test trên STG đồng thời, nên có quy ước tránh cùng lúc thao tác trên cùng URL/record để tránh nhiễu kết quả (đã xảy ra ở run này).
