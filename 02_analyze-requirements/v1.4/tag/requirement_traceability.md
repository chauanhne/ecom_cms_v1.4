# Requirement Traceability — v1.4 (module TAG (Cấu hình thông tin hay))

> Tách từ `requirement_traceability.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30, theo yêu cầu user tách CMS thành folder module riêng, đối xứng `phonggiaodich/`. Lịch sử tiến hóa REQ/SC đầy đủ (mốc cập nhật 1-15): xem `../MEMORY.md`.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1` (nay `MEMORY.md` trong chính folder module này), per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module TAG (Cấu hình thông tin hay) — DOC-v1.4-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-TAG-001 | — | §III.2.a Logic 1 | SC-TAG-001 | — |
| REQ-TAG-002 | — | §III.2.a Logic 2 | SC-TAG-002 | — |
| REQ-TAG-003 | — | §III.2.b BR01 | SC-TAG-003 | — |
| REQ-TAG-004 | — | §III.2.b BR02 | SC-TAG-004, SC-TAG-005 | C-CMS-003 |
| REQ-TAG-005 | — | §III.2.b BR03 | SC-TAG-006 | — |
| REQ-TAG-006 | — | §III.2.b BR04 | SC-TAG-007 | — |
| REQ-TAG-007 | — | §III.2.a Logic 2 Bước 4 | SC-TAG-008, SC-TAG-009 | — |
| REQ-TAG-008 | — | §III.2.a Logic 2 Bước 5 | SC-TAG-010 | — |


> **Cột Maps (Ref DOC):** `req_notation: none`. DOC-v1.4-01 dùng nhãn "BR-xx" trong khối Business Rules NHƯNG reset theo từng chức năng (§III.1/2/3/4 mỗi mục có BR01 riêng) → KHÔNG phải ID toàn cục, không dùng làm khóa duy nhất. Định vị dùng `§section · BRxx` hoặc `§section · STT<n>`. Xem `Project_rule.md §9` addendum 2026-07-20.


## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 10/10 (100%).
- **REQ có ≥1 scenario:** 8/8 (100%).
- Không có mốc cập nhật nào riêng cho TAG — module ổn định từ lần phân tích đầu (2026-07-20), corroborated lại 2026-07-22 (6) qua design prototype, không đổi SC nào.

## 3. Clarifications — Source Quote (ambiguous text)

#### C-CMS-003 — BR02 (Cấu hình thông tin hay): "Trang tổng hợp" vs "Trang mẫu <product-type>/detail" chưa rõ ranh giới (non-blocking)
**Source Quote (ambiguous):**
> "Cơ chế ghi đè (Override): Độ ưu tiên hiển thị tag trên trang chi tiết gói ngoài website:
> Tag gán riêng cho SKU (thiết lập tại Tags Mapping - Độ ưu tiên 1) > Tag trang mẫu <product-type>/detail (thừa kế trang mẫu - Độ ưu tiên 2)."

**Source Location:** `DOC-v1.4-01 §III.2.b BR02, page 11`
**Analyst Note:** BR02 nhắc "Trang mẫu <product-type>/detail" như 1 loại trang cha kế thừa, nhưng không định nghĩa rõ đây có phải cùng khái niệm "Trang tổng hợp dịch vụ/Trang loại sản phẩm" nêu ở phần Description (§III.2 đầu mục) hay là 1 loại trang riêng thứ 3. Cấu trúc/quản lý các "Trang" này thuộc module "Quản lý Trang" ngoài phạm vi phân tích (xem C-CMS-002). Non-blocking — không chặn viết SC cho cơ chế override (đã đủ rõ về THỨ TỰ ưu tiên), chỉ chưa rõ chi tiết loại trang cha.

**✅ Resolution (2026-07-20):** User: đã note lại, sẽ confirm sau — chưa có câu trả lời cụ thể. Status: vẫn **OPEN (non-blocking)**, không thay đổi SC-TAG-004/005.

