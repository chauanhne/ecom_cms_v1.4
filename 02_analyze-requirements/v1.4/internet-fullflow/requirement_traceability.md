# Requirement Traceability — v1.4 (module INET-FULLFLOW)

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
> Chỉ liệt kê REQ **NEW** của module này (EXTRA + INET B3-ext + VOU voucher-text-input). REQ CARRIED (COMMON/INET-baseline/CO/VOU) xem traceability gốc: `v1.0/requirement_traceability.md` + `v1.3/checkout/requirement_traceability.md` + `v1.3/voucher/requirement_traceability.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module EXTRA — DOC-v1.4-09
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-EXTRA-001 | — | §BƯỚC 2 · dòng 41-42 | SC-EXTRA-001 | C-EXTRA-001 |
| REQ-EXTRA-002 | — | §BƯỚC 2 · dòng 41-42 | SC-EXTRA-002, SC-EXTRA-003 | C-EXTRA-001 |
| REQ-EXTRA-003 | — | §BƯỚC 2 · dòng 41-42 | SC-EXTRA-004, SC-EXTRA-005 | C-EXTRA-001 |
| REQ-EXTRA-004 | — | §BƯỚC 2 · dòng 55 | SC-EXTRA-007 | — |
| REQ-EXTRA-005 | — | §BƯỚC 2 · dòng 41-42, 55 | SC-EXTRA-006, SC-EXTRA-008 | — |

### Module INET (bổ sung B3 e-contract) — DOC-v1.4-09
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-INET-008 | — | §BƯỚC 3 · dòng 68-70 | SC-INET-016, SC-INET-017 | C-INET-016 |

### Module VOU (bổ sung Voucher text-input) — DOC-v1.4-09
> Ghi chú: REQ/SC này áp dụng full traceability đầy đủ tại `v1.3/voucher/requirement_traceability.md` (module ownership). Liệt kê rút gọn ở đây chỉ để không mất dấu vết trong phạm vi full-flow Internet.

| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-VOU-027-ext *(xem `v1.3/voucher/`)* | — | §BƯỚC 2 · dòng 43-44, 56 | SC-VOU-041 | C-VOU-012 |

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 11/11 NEW (100%).
- **REQ có ≥1 scenario:** 100% (7/7 REQ NEW của module này).
- **REQ chưa có scenario (gap có chủ đích):** không có — toàn bộ nội dung mới phát hiện từ DOC-v1.4-09 đều đã có SC tương ứng.
- **CARRIED coverage (tham chiếu, không tính vào % trên):** 101 SC (COMMON 29 + INET-baseline 15 + CO 17 + VOU 40) áp dụng đầy đủ cho luồng Internet, xem traceability gốc tại 3 file parent tương ứng.
- **(Mốc cập nhật):** 2026-07-23 — khởi tạo module INET-FULLFLOW, consolidate 4 nguồn cũ + 3 điểm NEW từ DOC-v1.4-09.

## 3. Clarifications — Source Quote (ambiguous text)

#### C-EXTRA-001 — Control type UI của Extra (Checkbox vs quantity-stepper/radiogroup) (non-blocking)
**Source Quote (ambiguous):**
> "**Dịch vụ/Thiết bị bổ sung** (`Checkbox List`): Tùy chọn đăng ký thêm các dịch vụ gia tăng (VD: *Gói Ultra Fast SA* tăng tốc chơi game)."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · dòng 41-42`
**Analyst Note:** Doc mô tả đơn giản "Checkbox List" nhưng bằng chứng kỹ thuật (API + DOM, VR-011) cho thấy cấu trúc thật gồm quantity-stepper (thiết bị) + radiogroup single-select (nhóm dịch vụ). Non-blocking — không ảnh hưởng khả năng viết SC business-rule; ảnh hưởng cách viết Step chi tiết ở generate-tc (chờ verify UI thật khi BUG-007 được fix).

#### C-INET-016 — Điều kiện + cơ chế "Xác nhận hợp đồng điện tử" (non-blocking)
**Source Quote (ambiguous):**
> "Bấm **Xác nhận hợp đồng điện tử** (nếu có nhu cầu ký kết trực tuyến)."

**Source Location:** `DOC-v1.4-09 §BƯỚC 3 · dòng 69`
**Analyst Note:** Chưa rõ điều kiện hiển thị nút (luôn có hay theo dịch vụ/PTTT) và cơ chế ký kết (redirect bên thứ 3? OTP?). Non-blocking — không chặn hoàn tất đơn hàng (nút "Đóng" độc lập).

#### C-VOU-012 — Ô nhập voucher trực tiếp vs modal "Chọn ưu đãi" (non-blocking)
**Source Quote (ambiguous):**
> "**Mã ưu đãi (Voucher)** (`Text Input + Button`): Nhập mã voucher (VD: `CA45720AM5KPMFHOAM4ND`) và nhấn nút **Áp dụng** hoặc chọn từ danh sách voucher khả dụng."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · dòng 43-44`
**Analyst Note:** Chưa rõ đây là cùng 1 field với tab "Mã giảm giá" trong modal "Chọn ưu đãi" (REQ-VOU-016, DOC-v1.3-03) hay 1 entry point độc lập bên ngoài modal. Chi tiết đầy đủ + resolution status tại `v1.3/voucher/requirement_traceability.md` §3 (C-VOU-012).
