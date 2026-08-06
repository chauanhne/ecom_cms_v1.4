# Requirement Traceability — v1.4 (module FPTID)

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module FPTID — DOC-v1.4-17
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-FPTID-001 | — | Chat PM 2026-08-03 · gạch đầu dòng 1 | SC-FPTID-001, SC-FPTID-007 | C-FPTID-001, C-FPTID-004, C-FPTID-007 |
| REQ-FPTID-002 | — | Chat PM 2026-08-03 · gạch đầu dòng 2 | SC-FPTID-002, SC-FPTID-006 | C-FPTID-002, C-FPTID-003 |
| REQ-FPTID-003 | — | Chat PM 2026-08-03 · gạch đầu dòng 3 | SC-FPTID-003 | C-FPTID-006 |
| REQ-FPTID-004 | — | Chat PM 2026-08-03 · gạch đầu dòng 4 | SC-FPTID-004, SC-FPTID-005, SC-FPTID-008 | C-FPTID-003, C-FPTID-005, C-FPTID-006, C-FPTID-008 |
| REQ-FPTID-005 | — | Chat PM 2026-08-03 · derived (negative path) | SC-FPTID-007 | C-FPTID-007 |

> **Cột Maps (Ref DOC):** `req_notation: none` — không có tài liệu đánh số FR/VR/AC/UC, toàn bộ yêu cầu bằng lời qua chat. Dùng cột `DOC §section` (định vị theo gạch đầu dòng trong nội dung chat PM) để truy vết thay thế.

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 8/8 (100%).
- **REQ có ≥1 scenario:** 5/5 (100%) — mọi REQ đều có ≥1 scenario.
- **REQ chưa có scenario (gap có chủ đích):** Không có.
- **(Mốc cập nhật):** 2026-08-03 — khởi tạo lần đầu, 5 REQ / 8 SC, 0 BLOCKER (8 clarification non-blocking).

## 3. Clarifications — Source Quote (ambiguous text)

> Trích nguyên văn đoạn mơ hồ per clarification (quoting-guide EC6). Tóm tắt + status: xem `MEMORY.md §6`.

#### C-FPTID-001 — Vị trí nút "Đăng nhập" trên header (non-blocking)
**Source Quote (ambiguous):** *(ảnh, không phải text)* — screenshot `DOC-v1.4-17` chỉ chụp header ở trạng thái chưa đăng nhập, KHÔNG thấy rõ nút "Đăng nhập"/icon tài khoản trong vùng crop.

**Source Location:** `DOC-v1.4-17 — Screenshot From 2026-08-03 16-56-17.png`
**Analyst Note:** Có thể nút nằm ngoài vùng crop hoặc cần cuộn/tương tác mới hiện. Non-blocking — cần vibe-test STG xác nhận vị trí thật trước khi automate locator, không chặn việc viết TC draft.

#### C-FPTID-002 — Field cụ thể của "profile" hiển thị sau đăng nhập (non-blocking)
**Source Quote (ambiguous):**
> "hiển thị đúng profile của account đang login"

**Source Location:** `Chat trực tiếp với PM (user), 2026-08-03`
**Analyst Note:** Chưa liệt kê field cụ thể (tên/avatar/SĐT/email...). Non-blocking — SC-FPTID-002/006 viết theo tiêu chí "đúng/khớp account" generic.

#### C-FPTID-006 — Cơ chế lưu session (non-blocking)
**Source Quote (ambiguous):**
> "reload giữ login" / "logout thành công, văng seesion"

**Source Location:** `Chat trực tiếp với PM (user), 2026-08-03`
**Analyst Note:** Không rõ cơ chế lưu session (cookie/localStorage/JWT, thời hạn). Ảnh hưởng cách verify "văng session" thật sự (server-side invalidate vs client-only clear) khi automate — SC-FPTID-005/008 viết theo hành vi quan sát được (UI + reload/back), không giả định cơ chế kỹ thuật cụ thể.

(Các clarification còn lại — C-FPTID-003/004/005/007/008 — tóm tắt + status đầy đủ trong `MEMORY.md §6`, không trích riêng ở đây vì không có đoạn text gốc mơ hồ cụ thể, chỉ là điểm PM chưa đề cập tới.)
