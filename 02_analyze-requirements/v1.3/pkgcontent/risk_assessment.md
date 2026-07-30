# Risk Assessment — v1.3 (module PKG — Quản lý nội dung gói bán)

> Tạo bởi: analyze-requirements. Đánh giá rủi ro per module + định hướng test focus cho generate-tc/vibe-test.
>
> **Structure-lock:** dùng DUY NHẤT 1 dạng bảng chi tiết hợp nhất bên dưới cho MỌI module.

## Tổng quan
| Module | Risk Level | Rủi ro chính |
|--------|-----------|--------------|
| PKG (delta) | Medium | Chức năng lần đầu phân tích chính thức (baseline chỉ có TC excel v1.2, không có URD); banner mới thay đổi cấu trúc so với v1.2 (3 khối cố định × Desktop/Mobile + toggle, thay vì nhiều-ảnh/nhiều-dòng cũ). 2 chi tiết hành vi còn mơ hồ (thay thế/từ chối ảnh đè, default toggle). Chưa xác nhận URL/môi trường test riêng cho màn "content gói bán" |

## Chi tiết rủi ro (bảng hợp nhất — 1 dạng cho mọi module)
| Risk ID | Module/Area | Rủi ro | Severity | Why (Source) | Test Focus | REQ/SC |
|---------|-------------|--------|----------|--------------|------------|--------|
| RISK-PKG-01 | PKG / Môi trường | Chưa xác nhận URL màn admin "content gói bán" trên STG (khác PROMO/VOU/CO/CAM — cần verify riêng) → chưa thể vibe-test/automation | High | §0 Project Overview, §1 Môi trường | Xác nhận URL + tài khoản quyền Admin trước khi execute; tới khi có env, chỉ review TC tĩnh | Toàn bộ SC-PKG |
| RISK-PKG-02 | PKG / Upload ảnh | Hành vi upload đè ảnh vào ô đã có ảnh chưa rõ (thay thế tự động hay từ chối) — nếu code thực tế khác kỳ vọng test → false positive/negative khi automation | Medium | DOC-v1.3-07 ảnh (C-PKG-001) | Xác nhận với BA/dev trước khi viết expected result chi tiết; test cả 2 khả năng nếu chưa chốt | REQ-PKG-001, SC-PKG-005 |
| RISK-PKG-03 | PKG / Business Rule | Giá trị mặc định toggle "Trạng thái" khi thêm banner mới chưa xác nhận (giả định ON theo tiền lệ v1.2, có thể sai) | Medium | DOC-v1.3-07 ảnh (C-PKG-002) | Xác nhận với BA/dev; test rõ cả trường hợp ON và OFF mặc định | REQ-PKG-001, SC-PKG-006 |
| RISK-PKG-04 | PKG / Tích hợp API | Toggle "Trạng thái" trả trạng thái hiển thị qua output API cho kênh (web/mobile) — chưa có tài liệu API cập nhật xác nhận tên field cụ thể; nếu API không đồng bộ đúng, kênh hiển thị sai banner | Medium | DOC-v1.3-07 (yêu cầu QC/dev) | Test kỹ luồng toggle OFF/ON → verify dữ liệu trả về đúng cho kênh thực tế; xác nhận field API khi có tài liệu cập nhật hoặc khi tích hợp | REQ-PKG-001, SC-PKG-007/008 |
| RISK-PKG-05 | PKG / Phạm vi phân tích | Baseline v1.2 (147 TC) chưa từng được đưa vào REQ/SC chính thức của pipeline — chỉ delta banner được phân tích; rủi ro coverage gap nếu sau này cần regression toàn bộ chức năng | Low | §3 Module Summary | Khi cần regression đầy đủ, cân nhắc `/analyze-requirements --sweep` hoặc phân tích bổ sung phần còn lại của baseline v1.2 | Toàn bộ chức năng PKG (ngoài banner) |

## Khuyến nghị tổng thể
1. **0 BLOCKER.** Non-blocking OPEN: C-PKG-001 (cơ chế thay thế/từ chối ảnh đè), C-PKG-002 (default toggle). 11/11 SC đủ điều kiện generate-tc.
2. **Ưu tiên test P1:** SC-PKG-002/003/004 (validation upload), SC-PKG-007/008 (toggle điều khiển hiển thị kênh — hành vi cốt lõi), SC-PKG-010/011 (Chỉnh sửa load/lưu).
3. **Môi trường:** cần xác nhận URL admin cho màn "content gói bán" trước khi vibe-test (RISK-PKG-01) — khác biệt với PROMO/VOU/CO/CAM, chưa được xác nhận trong session này.
4. **Trước automation:** xác nhận C-PKG-001/002 với BA/dev để tránh viết sai expected result trong TC.
5. **Phạm vi:** module PKG hiện chỉ có REQ/SC cho phần banner. Nếu cần coverage đầy đủ cho toàn bộ chức năng "content gói bán" (Icon, Mô tả, Ảnh, Đặc tính, Đặc quyền), cần yêu cầu phân tích bổ sung riêng — không tự ý mở rộng ngoài phạm vi user yêu cầu.
