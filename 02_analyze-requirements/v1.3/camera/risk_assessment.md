# Risk Assessment — v1.3 (module CAM — Camera Install-Support Option)

> Tạo bởi: analyze-requirements. Đánh giá rủi ro per module + định hướng test focus.
>
> **Structure-lock:** dùng DUY NHẤT 1 dạng bảng chi tiết hợp nhất bên dưới cho MỌI module.

## Tổng quan
| Module | Risk Level | Rủi ro chính |
|--------|-----------|--------------|
| CAM (delta) | Medium | Radio hình thức lắp đặt điều khiển trường điều kiện (Thời gian lắp đặt / Phí lắp đặt / Phí giao hàng) → sai hiển thị hoặc sai cộng phí = tính sai tiền checkout; nguồn phí + cơ chế Thời gian lắp đặt chưa rõ; nghi chưa deploy STG. |

## Chi tiết rủi ro (bảng hợp nhất — 1 dạng cho mọi module)
| Risk ID | Module/Area | Rủi ro | Severity | Why (Source) | Test Focus | REQ/SC |
|---------|-------------|--------|----------|--------------|------------|--------|
| RISK-CAM-01 | CAM / Billing | Cặp phí loại trừ (Phí lắp đặt ⟷ Phí giao hàng) cộng sai vào "Cần thanh toán" (cộng cả 2 / không cập nhật khi toggle) = tính sai tiền checkout | Medium | DOC-v1.3-05 · B2 (2 nhánh radio) + row "Cần thanh toán" | Verify tổng "Cần thanh toán" đúng theo từng radio; toggle qua lại kiểm tra không cộng dồn; cần bảng giá phí (C-CAM-004) | SC-CAM-013, SC-CAM-014, SC-CAM-016, SC-COMMON-029 |
| RISK-CAM-02 | CAM / Data source | Nguồn/giá trị Phí lắp đặt + Phí giao hàng chưa xác định; tooltip nói phí lắp đặt "thay đổi tùy khu vực" → có thể phụ thuộc địa chỉ như billing CO nhưng chưa có bảng mapping | Medium | DOC-v1.3-05 · B2 + tooltip (C-CAM-004) | Xác nhận nguồn phí (cố định/khu vực/QLCS); test data theo địa chỉ; verify khi có env/BA cung cấp bảng phí | SC-CAM-016, REQ-CAM-009/010 |
| RISK-CAM-03 | CAM / UI State | Toggle radio không cập nhật đúng trường điều kiện (Thời gian lắp đặt / dòng phí không ẩn/hiện đúng, kẹt trạng thái cũ) | Medium | DOC-v1.3-05 · B2 (hiển thị/ẩn theo radio) | Toggle Hỗ trợ lắp đặt ↔ Tự lắp đặt nhiều lần; kiểm tra Thời gian lắp đặt + 2 dòng phí ẩn/hiện đồng bộ | SC-CAM-013, SC-CAM-014, SC-CAM-015 |
| RISK-CAM-04 | CAM / Requirement gap | Cơ chế "Thời gian lắp đặt" chưa rõ (khách chọn slot? auto? bắt buộc?) → thiếu coverage nhánh chọn thời gian + validation | Medium | DOC-v1.3-05 · B2 + Ảnh 3 (C-CAM-003) | Làm rõ với BA; nếu là picker → thêm TC chọn/bỏ trống/validate slot | SC-CAM-013, SC-COMMON-028 |
| RISK-CAM-05 | CAM / Deploy-Env | Radio hình thức lắp đặt nghi CHƯA deploy trên STG (VR-003/VR-004 2026-07-06 không thấy) → không vibe-test/automation được | Medium | DOC-v1.3-05 · Ảnh 4 vs VR-003/VR-004 (C-CAM-006) | Xác nhận deploy status với Dev; defer vibe-test SC-CAM-010..016 tới khi feature lên STG | SC-CAM-010..016 |
| RISK-CAM-06 | CAM / Scope-Regression | Chưa rõ radio áp cho dịch vụ nào (Camera vs AP đều giao device) → thiếu/thừa coverage + regression AP | Low | DOC-v1.3-05 (C-CAM-005) | Xác nhận phạm vi; nếu áp AP → thêm regression AP checkout | REQ-CAM-007 |

## Khuyến nghị tổng thể
1. **Blocker clarifications:** 0 BLOCKER. Non-blocking OPEN: C-CAM-002 (default), C-CAM-003 (cơ chế Thời gian lắp đặt), C-CAM-004 (nguồn phí — cần cho verify số tiền), C-CAM-005 (scope AP?), C-CAM-006 (deploy STG). 7/7 SC đủ điều kiện generate-tc (thiết kế TC UI/functional).
2. **Ưu tiên test P1:** SC-CAM-010 (radio + default), SC-CAM-013/014 (trường điều kiện theo radio), SC-CAM-015 (mutually exclusive). P2: SC-CAM-011/012 (tooltip), SC-CAM-016 (tổng tiền).
3. **Chặn verify số tiền:** SC-CAM-016 + RISK-CAM-01/02 cần bảng giá Phí lắp đặt/Phí giao hàng (C-CAM-004) → BA/Dev cung cấp hoặc verify trực tiếp khi có env.
4. **Deploy readiness (BLOCKING cho vibe-test):** xác nhận C-CAM-006 — nếu radio chưa lên STG thì SC-CAM-010..016 defer (giống VOU/PROMO chờ env). TC vẫn viết trước.
5. **Regression (khi tích hợp):** SC-COMMON-028 (block Thông tin khách hàng +Thời gian lắp đặt) + SC-COMMON-029 (block Thông tin thanh toán +dòng phí) — re-test sau khi thêm radio. Luồng SC-CAM-001..009 (đã PASS VR-003/VR-004) re-verify không vỡ.
6. **ID/text cleanup (non-blocking):** typo doc tooltip — "gướng dẫn" (=hướng dẫn), "sử dung" (=sử dụng), ngoặc "(" không đóng ở tooltip Hỗ trợ lắp đặt; verify text tooltip thật khi vibe-test.
