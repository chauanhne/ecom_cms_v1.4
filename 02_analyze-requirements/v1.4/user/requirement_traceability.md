# Requirement Traceability — v1.4 (module USER (Quản lý Người dùng))

> Tách từ `requirement_traceability.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30, theo yêu cầu user tách CMS thành folder module riêng, đối xứng `phonggiaodich/`. Lịch sử tiến hóa REQ/SC đầy đủ (mốc cập nhật 1-15): xem `../MEMORY.md`.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1` (nay `MEMORY.md` trong chính folder module này), per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module USER (Quản lý Người dùng) — DOC-v1.4-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-USER-001 | — | §III.3.a Bước 2/3 | SC-USER-001, SC-USER-002, SC-USER-003 | C-CMS-010, C-CMS-011, C-CMS-012 |
| REQ-USER-002 | — | §III.3.a Bước 4/5 | SC-USER-004 | C-CMS-025 (RESOLVED — CONFLICT-01 Modal→Inline Editor) |
| REQ-USER-003 | — | §III.3.a Bước 6 | SC-USER-005 | — |
| REQ-USER-004 | — | §III.3.a Bước 7 | SC-USER-006 | C-CMS-025 (RESOLVED) |
| REQ-USER-005 | — | §III.3.b BR01 | SC-USER-007, SC-USER-008 | — |
| REQ-USER-006 | — | §III.3.b BR02 | SC-USER-009, SC-USER-010 | — |
| REQ-USER-007 | — | §III.3.b BR03 | SC-USER-011, SC-USER-012, SC-USER-013, SC-USER-014 | — |
| REQ-USER-008 | — | §III.3.b BR04 | SC-USER-015 | C-CMS-012 (RESOLVED, corroborated 2026-07-30) |
| REQ-USER-009 | — | §III.3.b BR05 | SC-USER-016 | — |
| REQ-USER-010 | — | §III.3.c (Screen Description) | SC-USER-017, SC-USER-018, SC-USER-019 | — |
| REQ-USER-011 | — | DOC-v1.4-03 (ảnh UI, ngoài PRD text) | SC-USER-020 | — |
| REQ-USER-012 | — | Gap chủ động, tiền lệ BUG-001/006 (ngoài PRD text) | SC-USER-021, SC-USER-022, SC-USER-023 | C-CMS-014, C-CMS-026 (RESOLVED — maxlength 255) |


> **Cột Maps (Ref DOC):** `req_notation: none`. DOC-v1.4-01 dùng nhãn "BR-xx" trong khối Business Rules NHƯNG reset theo từng chức năng (§III.1/2/3/4 mỗi mục có BR01 riêng) → KHÔNG phải ID toàn cục, không dùng làm khóa duy nhất. Định vị dùng `§section · BRxx` hoặc `§section · STT<n>`. Xem `Project_rule.md §9` addendum 2026-07-20.


## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 23/23 (100%).
- **REQ có ≥1 scenario:** 12/12 (100%).
- Mốc cập nhật chính: 2026-07-20 (3) +REQ-USER-011 (SC-USER-020, phân trang) + SC-USER-003 MODIFIED (bỏ filter Trạng thái); 2026-07-20 (4) +REQ-USER-012 (SC-USER-021/022, maxlength+XSS); 2026-07-21 tách 5 SC vi phạm 1-SC-1-Objective (17→22 SC, xem `../MEMORY.md §10`); **2026-07-30 (11) +DOC-v1.4-13 (8 ảnh UI thật) → CONFLICT-01 RESOLVED (Modal→Inline Full-Page Editor, C-CMS-025) + BA confirm maxlength rule (C-CMS-026, SC-USER-021 MODIFIED + SC-USER-023 NEW) → 22→23 SC.**

## 3. Clarifications — Source Quote (ambiguous text)

> Không có clarification nào có bản Source Quote đầy đủ riêng cho module này trong file gốc — xem tóm tắt bảng ở `MEMORY.md §6` (C-CMS-010/011/012/014/025/026 liên quan USER) + `../coverage-gap-report.md` (CONFLICT-01 nay RESOLVED/GAP-A-03, liên quan USER).
