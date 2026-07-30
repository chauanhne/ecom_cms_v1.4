# Vibe Test Report — VR-009 — v1.3 — 2026-07-10

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/content/checkout (STG, admin Product Hub)
> **Mode: FREE-TEST** — theo yêu cầu user: free test chức năng "Ưu đãi PTTT", test theo kinh nghiệm + bảo mật + validate. **Không có TC-MASTER** cho module này (module chưa qua `/analyze-requirements`).

## Phạm vi
Module **"Ưu đãi PTTT"** (menu Quản lý nội dung > Ưu đãi PTTT, `/content/checkout`) — khác hoàn toàn PROMO "Ưu đãi gói bán". Đây là **lần đầu tiên module này được test trong project** — chưa có REQ/SC/TC chính thức. Free-test bao trùm: danh sách + tìm kiếm (XSS/SQLi), Tạo mới, Chỉnh sửa, security spot-check, regression spot-check.

## Summary

| Result | Count | Note |
|--------|-------|------|
| ✅ PASS | 10 | Search injection an toàn, validate required-field hoạt động, record tự phục hồi, regression list OK, session cookie HttpOnly |
| ⚠️ PARTIAL | 1 | Record recoverable nhưng Mô tả gốc mất vĩnh viễn sau khi buộc phải Lưu lại |
| ❌ FAIL / 🔴 CRITICAL | 1 | **BUG-006** — HTML injection qua Mô tả PTTT vỡ `data-*` attribute, rò rỉ JSON, mất Kênh bán trên form Sửa |
| ⚠️ Gap (không phải bug mới) | 1 | Thiếu security headers (CSP/X-Frame-Options/HSTS/X-Content-Type-Options) — khớp gap đã ghi nhận ở VR-008 (PROMO), có vẻ là gap hạ tầng chung toàn site |

## 🔴 Finding chính: BUG-006 (Critical/P1)

**Trường Mô tả** của từng phương thức thanh toán không được HTML-attribute-encode khi server nhúng vào thuộc tính `data-initial-payment-methods='[...]'` (dấu nháy đơn). Giá trị chứa `'` làm vỡ attribute → JSON nội bộ rò rỉ công khai trên trang + các thuộc tính `data-initial-*` khác (bundle-id, channel-id, apply-all-packages...) bị mất khỏi DOM → form Sửa hiển thị **Kênh bán rỗng** dù đã lưu, chặn Lưu cho tới khi người dùng tự chọn lại (may mắn có validate required chặn silent-save cho Kênh bán, nhưng Gói bán không xác nhận được có validate tương đương).

**Khác biệt với BUG-001 (PROMO, cùng root-cause class):** record ở đây **tự phục hồi được** — Lưu lại với data sạch sẽ cập nhật đúng ID cũ, không tạo bản ghi trùng, không khoá vĩnh viễn. Tuy nhiên vẫn có mất dữ liệu Mô tả gốc + có 1 khoảng thời gian record ở trạng thái "rò rỉ" cho bất kỳ ai mở Sửa.

Chi tiết đầy đủ + repro steps: `05_bug-reports/BUG-006-html-injection-mo-ta-pttt-vo-attribute-lo-du-lieu.md`

## Locator Coverage

| Pages visited | Elements captured | Verified ✅ | Not found / N-A |
|--------------|------------------|------------|-------------------|
| 2 (Danh sách, Tạo mới/Sửa — chung template) | 15 | 12 | 3 (readonly field + 2 chưa tương tác) |

→ Chi tiết: `vibe-locators.md` (run này) + đã merge vào `08_test-runs/vibe/vibe-locators-latest.md`.

## Free-test khác (không phải bug)

| Hạng mục | Kết quả |
|----------|---------|
| Search box — XSS/SQLi payload | ✅ An toàn — urlencoded đúng, response escaped, không lỗi 500 |
| Session cookie | ✅ HttpOnly — giảm impact của XSS tìm thấy |
| Security response headers | ⚠️ Thiếu CSP/X-Frame-Options/X-Content-Type-Options/HSTS — khớp gap đã ghi ở VR-008 (site-wide, không riêng PTTT) |
| Regression — danh sách/phân trang/hiển thị multi Gói bán-Kênh bán | ✅ PASS |

## Recommendation

- **Báo Dev khẩn cấp:** BUG-006 (Critical) — cùng class với BUG-001, khả năng đây là **lỗi hệ thống ở component/template dùng chung** cho các module "Quản lý nội dung" (PROMO, PTTT, có thể cả PKG) — nên audit toàn bộ pattern `data-initial-*` render JSON chưa qua HTML-attribute-encode, không chỉ vá riêng field Mô tả PTTT.
- **Khuyến nghị QC/BA:** đưa module "Ưu đãi PTTT" vào `/analyze-requirements` chính thức — hiện đang là chức năng admin active (13 record thật trên STG, nhiều người dùng: huyennhk, Test003, Phạm Chí Hiếu, thanhvt58) nhưng chưa từng có REQ/SC/TC trong pipeline.
- **Chưa test (do thời gian/scope):** validate boundary các field (maxLength Tên cấu hình/Mô tả), hành vi nút "+" thêm dòng Mô tả, xóa/inactive Kênh bán đang được cấu hình dùng ở record khác, kiểm tra Gói bán cụ thể (không tick "áp dụng tất cả") có bị mất tương tự Kênh bán không khi dính payload này.
