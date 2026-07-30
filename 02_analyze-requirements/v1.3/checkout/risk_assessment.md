# Risk Assessment — v1.3 (module CO — Checkout Address Type)

> Tạo bởi: analyze-requirements. Đánh giá rủi ro per module + định hướng test focus.
>
> **Structure-lock:** dùng DUY NHẤT 1 dạng bảng chi tiết hợp nhất bên dưới cho MỌI module.

## Tổng quan
| Module | Risk Level | Rủi ro chính |
|--------|-----------|--------------|
| CO | Medium | Chính sách giá (cs KDDA / nhà phố) do QLCS trả về (C-CO-001 ✅ resolved) → verify giá đúng + luồng no-policy phụ thuộc QLCS/data; radio sửa block địa chỉ dùng chung → regression COMMON/INET/AP/CAM |

## Chi tiết rủi ro (bảng hợp nhất — 1 dạng cho mọi module)
| Risk ID | Module/Area | Rủi ro | Severity | Why (Source) | Test Focus | REQ/SC |
|---------|-------------|--------|----------|--------------|------------|--------|
| RISK-CO-01 | CO / Billing (QLCS) | Giá lấy từ chính sách QLCS (cs KDDA/nhà phố) → sai lookup/sai chính sách = tính sai tiền checkout (critical); phụ thuộc QLCS + data chính sách | Medium | DOC-v1.3-04 · ghi chú 2 & 3 + C-CO-001 ✅ RESOLVED 2026-07-02 (QLCS 2 loại cs) | Verify giá đúng từng cs (KDDA/nhà phố); nhánh no-policy → thông báo "không có chính sách" + chặn checkout; đối chiếu billingID; cần env QLCS + Dev seed cả 2 nhánh có/không chính sách | SC-CO-013, SC-CO-014, SC-CO-017, REQ-CO-007 |
| RISK-CO-02 | CO / Regression | Radio + đổi nhóm field sửa block "Địa chỉ lắp đặt" dùng chung → có thể vỡ luồng checkout v1.0 đã pass (COMMON/INET/AP/CAM) | Medium | DOC-v1.3-04 sửa block địa chỉ chung với v1.0 (Ảnh 1/2) | Regression required-fields + submit + popup convert ở INET/AP/CAM sau khi tích hợp radio | SC-COMMON-018/020 (MODIFIED), SC-INET-002/004, SC-AP-004, SC-CAM-004 |
| RISK-CO-03 | CO / Validation | Số tầng/Số phòng không rõ kiểu nhập (số vs bất kỳ) + maxlength 10 → có thể nhận dữ liệu rác gửi KTV | Medium | DOC-v1.3-04 · Ảnh 2 + ghi chú 1 (C-CO-003) | BVA 10/11 + kiểu ký tự (chữ/đặc biệt) 3 field chung cư | SC-CO-008/009/010/016 |
| RISK-CO-04 | CO / Data source | "Tên chung cư" dropdown nguồn danh sách chưa rõ; khu vực không có chung cư → có thể block khách chọn Chung cư | Medium | DOC-v1.3-04 · Ảnh 2 (C-CO-002) | Kiểm tra list theo Phường/Xã; hành vi khi không có chung cư; chọn từ list vs nhập tự do | SC-CO-011, REQ-CO-003 |
| RISK-CO-05 | CO / State | Toggle radio không clear data / kẹt validation cũ → submit dữ liệu sai nhóm | Low | DOC-v1.3-04 · Ảnh 1↔2 (C-CO-006) | Toggle qua lại nhiều lần, kiểm tra data + trạng thái lỗi | SC-CO-015, REQ-CO-008 |
| RISK-CO-06 | CO / Scope | Chưa rõ radio áp cho dịch vụ nào (UF không có địa chỉ) → thiếu/thừa coverage | Low | DOC-v1.3-04 (C-CO-007) | Xác nhận phạm vi service; UF = N/A | REQ-CO-001 |

## Khuyến nghị tổng thể
1. **Blocker clarifications:** ✅ C-CO-001 RESOLVED 2026-07-02 (QLCS 2 loại cs + luồng no-policy) → **0 BLOCKER còn lại**. 17/17 SC CO đủ điều kiện generate-tc.
2. **Ưu tiên test P1 high-risk:** SC-CO-001/002/003 (toggle nhóm field), SC-CO-004/005/006 (required Chung cư), SC-CO-013/014 (billing có chính sách), SC-CO-017 (no-policy chung cư).
3. **Performance / cần môi trường:** block Checkout CÓ trên STG → vibe-test khả thi ngay cho 14 SC UI/validation. Nhánh billing (SC-CO-013/014/017) phụ thuộc QLCS → cần địa chỉ/chung cư có + không chính sách (có thể Dev seed cs test, giống C-VOU-011).
4. **Regression (BLOCKING trước sign-off tích hợp):** chạy lại block địa chỉ COMMON + INET/AP/CAM (SC-COMMON-010..027, SC-INET-002/004, SC-AP-004, SC-CAM-004) sau khi thêm radio — RISK-CO-02.
5. **ID/text cleanup (non-blocking):** typo trong doc — "maxlenght" (=maxlength), "số phong" (=phòng), "bulingID" (=billingID); verify text lỗi thật ("Vui lòng nhập số tầng./số phòng.") + text required Tên chung cư khi vibe-test.
