# Requirement Traceability — v1.3 (module PKG — Quản lý nội dung gói bán)

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module PKG (delta) — DOC-v1.3-07
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-PKG-001 | — | DOC-v1.3-07 (ảnh + yêu cầu QC/dev) | SC-PKG-001, 002, 003, 004, 005, 006, 007, 008, 009, 010, 011 | C-PKG-001, C-PKG-002 |

> **Cột Maps (Ref DOC):** `req_notation: none` (DOC-v1.3-07 là yêu cầu bằng lời, không có ID FR/VR/AC) → để `—`, truy vết dựa cột `DOC §section` (ảnh + baseline TC v1.2).

### Module PKG (existing, ngoài scope pipeline) — ISC_ECP_v1.2_TC_V1.0_R2.xlsx
> Phần còn lại của chức năng "content gói bán" (Icon gói bán, Mô tả card/ngắn/dài, Ảnh gói bán, Đặc tính, Đặc quyền, Link video — 136 TC khác trong baseline v1.2, TC_02.1-86/102-134/142-147) **KHÔNG có REQ/SC chính thức trong pipeline analyze-requirements**. Tham chiếu trực tiếp `ISC_ECP_v1.2_TC_V1.0_R2.xlsx · sheet "QL nội dung gói bán"` khi cần — theo đúng phạm vi yêu cầu "còn lại giữ nguyên", KHÔNG viết REQ/SC mới cho phần này.

## 2. Coverage Summary
- **Scenario NEW có REQ + DOC source:** 11/11 (100%) — SC-PKG-001..011.
- **REQ delta có ≥1 scenario:** 1/1 (REQ-PKG-001).
- **REQ chưa có scenario (gap có chủ đích):** không, trong phạm vi delta banner. Phần còn lại của chức năng (baseline v1.2) cố ý KHÔNG có REQ/SC (ngoài phạm vi yêu cầu).
- **SC blocked (chờ clarification):** không có BLOCKER. 11/11 SC đủ điều kiện generate-tc — 2 clarification non-blocking (C-PKG-001, C-PKG-002) chỉ ảnh hưởng chi tiết expected result của SC-PKG-005/006, không chặn viết TC.
- **(Mốc cập nhật):** 2026-07-07 — tạo module PKG lần đầu (11 SC NEW) từ DOC-v1.3-07. **Lưu ý sửa sai:** lượt phân tích trước cùng ngày đã nhầm gộp nội dung này vào module PROMO (REQ-PROMO-036 + SC-PROMO-058..068) — đã revert hoàn toàn, nội dung đúng chuyển sang module PKG này.

## 3. Clarifications — Source Quote (ambiguous text)

#### C-PKG-001 — Cơ chế thay thế vs từ chối khi upload ảnh thứ 2 vào ô Banner đã có ảnh (non-blocking)
**Source Quote (ambiguous):**
> "Desktop … JPG hoặc PNG, tối đa 1 ảnh" / "Mobile … JPG hoặc PNG, tối đa 1 ảnh" (DOC-v1.3-07 ảnh)

**Source Location:** `DOC-v1.3-07 ảnh 96a6a2e2-11f3-475d-8be6-a0b92f0d39ea.png`
**Analyst Note:** Ảnh chỉ xác nhận số lượng tối đa (1 ảnh/ô), không mô tả hành vi khi upload ảnh thứ 2 vào ô đã có ảnh sẵn. Baseline v1.2 (`ISC_ECP_v1.2_TC_V1.0_R2.xlsx`, TC_02.96 — "Banner giữa trang") là **chặn** ảnh thứ 2/dòng; nhưng field upload đơn khác (Icon/Ảnh gói bán) thường có hành vi **thay thế**. Non-blocking — cần BA/dev xác nhận trước khi viết expected result chi tiết cho SC-PKG-005 ở generate-tc.

#### C-PKG-002 — Giá trị mặc định của toggle "Trạng thái" khi thêm banner Checkout mới (non-blocking)
**Source Quote (ambiguous):**
> "Trạng thái" → "Hoạt động" (toggle, hiển thị ON/xanh ở cả 3 khối trong ảnh mẫu) (DOC-v1.3-07 ảnh)

**Source Location:** `DOC-v1.3-07 ảnh 96a6a2e2-11f3-475d-8be6-a0b92f0d39ea.png`
**Analyst Note:** Ảnh chỉ minh họa 1 bản ghi mẫu đã có dữ liệu (toggle đang ON) — không xác nhận đây là giá trị mặc định khi TẠO MỚI banner (chưa có dữ liệu). Baseline v1.2 (TC_02.94, BR-B08 — "Banner giữa trang") mặc định = ON. Non-blocking — SC-PKG-006 tạm giả định ON theo tiền lệ, cần BA/dev xác nhận rõ cho banner Checkout.
