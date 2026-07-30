# Test Data Catalog — v1.4 (module INET-FULLFLOW)

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) — chỉ module **NEW** của full-flow Internet (EXTRA + B3 e-contract). Dữ liệu COMMON/INET-baseline/CO/VOU (CARRIED) xem `v1.0/test_data_catalog.md` + `v1.3/checkout/test_data_catalog.md` + `v1.3/voucher/test_data_catalog.md`.
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |` cho mọi module. KHÔNG đổi cột.

## Module EXTRA — Dịch vụ/Thiết bị bổ sung (DOC-v1.4-09)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Thiết bị đi kèm — FPT Play Box 650 (số lượng) | 1-4 (trong giới hạn max_quantity=4) | 0 (bỏ chọn, không tính vào tổng) | **4 (hợp lệ), 5 (chặn)** | §BƯỚC 2 · dòng 41-42 + VR-011 API `packages/get` |
| Thiết bị đi kèm — AccessPointAC1200C (số lượng) | 1-3 (max_quantity=3) | 0 (bỏ chọn) | **3 (hợp lệ), 4 (chặn)** | §BƯỚC 2 · dòng 41-42 + VR-011 API `packages/get` |
| Nhóm dịch vụ bổ sung (VD "Cảm biến khói Athena" / "Gói Ultra Fast SA" / "Gói V.VIP 1"/"Gói V.VIP 2") | chọn đúng 1 lựa chọn/nhóm (mô tả VD chính thức "Gói Ultra Fast SA") | chọn 2 lựa chọn cùng 1 nhóm cùng lúc — theo thiết kế single-select, lựa chọn sau tự thay lựa chọn trước (không phải lỗi validation, là hành vi tự động) | **0 lựa chọn (hợp lệ, optional), 1 lựa chọn (hợp lệ)** | §BƯỚC 2 · dòng 41-42 + VR-011 vibe-log dòng 16 |
| Tổng tiền Extra cộng vào "Cần thanh toán" | Σ(đơn giá × số lượng) mỗi Extra đã chọn, cộng đúng thời điểm real-time | (không có invalid — trường tính toán, không phải input trực tiếp) | 0đ khi không chọn Extra nào (baseline SC-EXTRA-008) | §BƯỚC 2 · dòng 55 |

## Module INET (bổ sung B3 — DOC-v1.4-09)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| btn "Xác nhận hợp đồng điện tử" | Có nhu cầu ký online → bấm → xử lý ký kết (cơ chế cụ thể chờ C-INET-016) | (chưa xác định — điều kiện hiển thị chưa chốt) | — | §BƯỚC 3 · dòng 69 |
| btn "Đóng" | Bấm → thoát màn hình hoàn tất, kết thúc luồng | — | — | §BƯỚC 3 · dòng 70 |

## Ghi chú chung
- Giá trị `max_quantity` (4 cho FPT Play Box 650, 3 cho AccessPointAC1200C) lấy từ dữ liệu API thật quan sát trên gói **Combo Giga** (VR-011, 2026-07-13) — có thể khác theo từng gói Internet cụ thể; xác nhận lại giá trị thật khi vibe-test/automation cho gói được chọn viết TC.
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc.
- **Lưu ý thực thi (không phải test data, mà là trạng thái môi trường):** BUG-007 (P1/Open) khiến toàn bộ UI chọn Extra hiện RỖNG trên STG — mọi data trên chỉ dùng được để viết SC/TC theo intended behavior; execution thật (vibe-test) sẽ BLOCKED cho tới khi Dev fix. Xem `risk_assessment.md` RISK-EXTRA-01.

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`.
- **Invalid:** `value (→ hệ quả/MSG)`.
- **Boundary:** **bold** giá trị biên + (hợp lệ/chặn).
- **Nguồn:** `DOC-v1.4-09 §section · dòng N` (req_notation: none) hoặc kèm ref vibe-test khi data là bằng chứng kỹ thuật bổ sung (không phải verbatim doc).
