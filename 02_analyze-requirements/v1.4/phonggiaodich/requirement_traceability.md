# Requirement Traceability — v1.4 (module PHONGGIAODICH — Phòng giao dịch / Store Locator)

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §5.1`, per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.
>
> Nội dung ma trận này re-derive từ bản nháp của 1 QC khác (xem `MEMORY.md §0 Provenance`) — đã đối chiếu lại với `DOC-v1.4-10`, chỉ đổi prefix DOC ID (`DOC-v1.0-01` → `DOC-v1.4-10`), giữ nguyên toàn bộ mapping REQ→SC→Clarification.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module PHONGGIAODICH — DOC-v1.4-10 + DOC-v1.4-11 + DOC-v1.4-12
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-PHONGGIAODICH-001 | — | §3.2; DOC-v1.4-13 (MODIFIED — bỏ filter 2 cấp) | SC-PHONGGIAODICH-001, SC-PHONGGIAODICH-031 | — |
| REQ-PHONGGIAODICH-002 | — | §3.2; DOC-v1.4-11 §Wireframe field table; DOC-v1.4-12 (comment review); DOC-v1.4-13 (❌ DEPRECATED 2026-08-06) | ❌ DEPRECATED: SC-PHONGGIAODICH-003, SC-PHONGGIAODICH-004 | C-PHONGGIAODICH-3 (Superseded), C-PHONGGIAODICH-10 (Superseded) |
| REQ-PHONGGIAODICH-003 | — | §4 | SC-PHONGGIAODICH-002, SC-PHONGGIAODICH-005, SC-PHONGGIAODICH-006 | C-PHONGGIAODICH-6 (Resolved), C-PHONGGIAODICH-7 (Resolved) |
| REQ-PHONGGIAODICH-004 | — | §3.2 | SC-PHONGGIAODICH-007, SC-PHONGGIAODICH-008 | C-PHONGGIAODICH-2 |
| REQ-PHONGGIAODICH-005 | — | §3.2; DOC-v1.4-13 (MODIFIED — bổ sung Thứ) | SC-PHONGGIAODICH-009, SC-PHONGGIAODICH-010 | C-PHONGGIAODICH-8, C-PHONGGIAODICH-14 (Open, non-blocking) |
| REQ-PHONGGIAODICH-006 | — | §3.3 | SC-PHONGGIAODICH-011, SC-PHONGGIAODICH-029 | — |
| REQ-PHONGGIAODICH-007 | — | §3.3, §6; DOC-v1.4-11 §Wireframe field table; chat 2026-07-30 | SC-PHONGGIAODICH-012, SC-PHONGGIAODICH-013, SC-PHONGGIAODICH-014, SC-PHONGGIAODICH-033 (MỚI) | C-PHONGGIAODICH-4 (Resolved hoàn toàn, 2026-07-30) |
| REQ-PHONGGIAODICH-008 | — | §3.2 | SC-PHONGGIAODICH-015 | — |
| REQ-PHONGGIAODICH-009 | — | §1 | SC-PHONGGIAODICH-016, SC-PHONGGIAODICH-017 | — |
| REQ-PHONGGIAODICH-010 | — | §5 | ❌ DEPRECATED: SC-PHONGGIAODICH-018, SC-PHONGGIAODICH-019, SC-PHONGGIAODICH-020 | C-PHONGGIAODICH-5 (Resolved/Deprecated), C-PHONGGIAODICH-11 (Resolved/Deprecated) |
| REQ-PHONGGIAODICH-011 | — | §3.1; DOC-v1.4-12 (6 ảnh thật) | SC-PHONGGIAODICH-021 | C-PHONGGIAODICH-1 (Resolved, đã sửa lại 1 lần) |
| REQ-PHONGGIAODICH-012 | — | §3.4 | SC-PHONGGIAODICH-022 | — |
| REQ-PHONGGIAODICH-013 | — | §3.1 | SC-PHONGGIAODICH-023 | — |
| REQ-PHONGGIAODICH-014 | — | §3.1a | SC-PHONGGIAODICH-024 | C-PHONGGIAODICH-9a (Resolved) |
| REQ-PHONGGIAODICH-015 | — | §3.5 | SC-PHONGGIAODICH-025, SC-PHONGGIAODICH-026 | — |
| REQ-PHONGGIAODICH-016 | — | §3.2, §9; DOC-v1.4-13 (MODIFIED — bỏ bước Phường/Xã) | SC-PHONGGIAODICH-027; ❌ DEPRECATED: SC-PHONGGIAODICH-028 | C-PHONGGIAODICH-2 (Resolved/Deprecated), C-PHONGGIAODICH-9b (Resolved) |
| REQ-PHONGGIAODICH-017 | — | §3.2, §3.3, §3.4 | SC-PHONGGIAODICH-030 | — |
| REQ-PHONGGIAODICH-018 (MỚI) | — | Chat, 2026-07-30 | SC-PHONGGIAODICH-032 | C-PHONGGIAODICH-13 (Open, non-blocking) |

> **§2 Project Overview (không gắn REQ riêng):** DOC-v1.4-11 §Workflow Bước 1 xác nhận domain `beta.fpt.vn` — khác `staging.tongdaiwifi.vn` các module khác → C-PHONGGIAODICH-12 (new, BLOCKER cho vibe-test/automation).

> REQ-PHONGGIAODICH-006 (map, §3.3) có thêm scenario SC-PHONGGIAODICH-029 (toggle Map/Satellite) — không tạo REQ mới, xem `MEMORY.md §5.1`.

> **Cột Maps (Ref DOC):** DOC-v1.4-10 là bản transcription từ Figma, không có ký hiệu FR/VR/AC/UC đánh số (`req_notation: none`). Traceability dựa vào cột `DOC §section`.

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 33/33 (100%).
- **REQ có ≥1 scenario:** 18/18 (100%) — mọi REQ đều có ít nhất 1 scenario, các REQ business-critical (REQ-PHONGGIAODICH-002, 007) có cả positive + negative/validation. REQ-PHONGGIAODICH-010 DEPRECATED (modal không còn scope); **REQ-PHONGGIAODICH-002 DEPRECATED (2026-08-06, dropdown Phường/Xã bị bỏ khỏi UI theo `DOC-v1.4-13`).**
- **REQ chưa có scenario (gap có chủ đích):** Không có.
- **Cumulative:** 33 SC → **27 active + 6 DEPRECATED** (2026-08-06, +SC-003/004 vào nhóm DEPRECATED). 18 REQ → **17 active + 1 DEPRECATED** (REQ-010) — lưu ý REQ-002 nay cũng DEPRECATED nhưng vẫn tính "có scenario" vì 2 SC con của nó (003/004) tồn tại dạng DEPRECATED, không phải gap.
- **Screen/Popup completeness check:** Module chỉ còn 1 Screen active ("Trang Phòng giao dịch") sau khi Modal deprecated — SC-PHONGGIAODICH-030 (smoke check 3 block chính) đáp ứng yêu cầu "mỗi màn hình cần case kiểm tra giao diện tổng thể"; field-level completeness của từng block được cover riêng bởi SC-007/012/013/022/023/024/025/026/031 (đã audit Field/Column completeness khi generate-tc lần đầu, 0 gap).
- **(Mốc cập nhật):** 2026-07-21 — soạn thảo ban đầu (bởi QC khác, ngoài project ecp): 12 REQ + 22 SC từ doc gốc. 2026-07-22 — bổ sung 4 REQ (013-016) + 7 SC (023-029): rà soát coverage theo block UI phát hiện Header/Nav (desktop §3.1 + mobile §3.1a), Footer (§3.5), 2 phần tử UI ẩn có điều kiện (Address container, "Kết quả hiển thị"), Map toggle. 2026-07-22 (lần 2) — bổ sung REQ-PHONGGIAODICH-017 + SC-030/031 (smoke check 3 block chính + default state block Tìm kiếm cửa hàng). 2026-07-30 — merge chính thức vào pipeline ecp, đổi DOC ID `DOC-v1.0-01`→`DOC-v1.4-10`, đăng ký vào MASTER-MEMORY (xem `MEMORY.md §0`). 2026-07-30 (2) — UPDATE mode với `DOC-v1.4-11` (URD chính thức BA): resolve C-PHONGGIAODICH-1/3/4 — không thêm/xóa REQ/SC, chỉ làm rõ Expected Result SC-003/004/012/013/021. Phát hiện 3 clarification mới C-10/11/12. **2026-07-30 (3) — UPDATE mode với `DOC-v1.4-12` (8 ảnh UI + 3 comment review dev/BA):** RESOLVE C-PHONGGIAODICH-10 (dropdown Phường/Xã = empty list khi chưa chọn Tỉnh/Thành) + C-PHONGGIAODICH-12 (domain, qua chat user) + **SỬA LẠI C-PHONGGIAODICH-1** (kết luận lần đầu SAI — nhầm menu path với breadcrumb text; đúng = `🏠 > Phòng giao dịch` theo đa số ảnh thật, không phải biến thể "Thanh toán & Hỗ trợ"). C-PHONGGIAODICH-5/11 (modal) vẫn OPEN — 2 nguồn mới đều không đề cập. Vẫn 17 REQ/31 SC, chỉ làm rõ thêm Expected Result SC-004/021. **2026-07-30 (4) — trả lời qua chat trực tiếp (không doc mới), 0 BLOCKER còn lại:** modal "Địa chỉ hành chính cũ" xác nhận KHÔNG tồn tại → **REQ-PHONGGIAODICH-010 DEPRECATED**, SC-PHONGGIAODICH-018/019/020 DEPRECATED (C-5/11 Resolved). Match rule tìm kiếm resolved (không dấu + không phân biệt hoa/thường, không khớp = empty state — C-6/7 Resolved) → SC-002/006 cập nhật. Icon giỏ hàng mobile xác nhận KHÔNG thuộc scope (UI leftover — C-9a Resolved) → SC-024 cập nhật. Address container trigger xác nhận (hiện khi chọn Tỉnh/Thành, lọc thêm khi chọn Phường/Xã — C-9b Resolved) → SC-027 cập nhật. C-PHONGGIAODICH-2 ("Kết quả hiển thị") vẫn OPEN — user trả lời nhầm câu, cần hỏi lại. 31 SC cumulative → **28 active + 3 DEPRECATED**. **2026-07-30 (5) — trả lời qua chat, sau khi hỏi lại rõ hơn C-PHONGGIAODICH-2:** user xác nhận "Kết quả hiển thị" **không tồn tại** trên thiết kế thật → REQ-PHONGGIAODICH-016 thu hẹp scope, SC-PHONGGIAODICH-028 DEPRECATED, C-PHONGGIAODICH-2 Resolved. **+REQ-PHONGGIAODICH-018 + SC-PHONGGIAODICH-032 (MỚI)** — rule mặc định load danh sách/map khu vực Hồ Chí Minh khi chưa chọn Tỉnh/Thành (chat user, corroborate gián tiếp bởi ảnh Default sẵn có). +1 clarification non-blocking C-PHONGGIAODICH-13 (hardcoded HCM hay theo geolocation — chưa rõ). Re-verify toàn module theo yêu cầu "mỗi màn hình/popup cần case kiểm tra giao diện tổng thể" — xác nhận SC-PHONGGIAODICH-030 đã đáp ứng đủ cho Screen còn lại. **18 REQ / 32 SC cumulative → 28 active + 4 DEPRECATED. 0 BLOCKER.** **2026-07-30 (6) — SELF-CORRECTION:** user chỉ ra C-PHONGGIAODICH-4 (CTA "Xem chỉ đường") bị overclaim ở lần (2) — quote gốc chỉ nói "trong map", không xác định embedded/external, nhưng đã tự khẳng định "in-map, không mở app ngoài". Sửa lại: C-4 → Partially Resolved, phần "Xem chỉ đường" quay lại Open. **2026-07-30 (7) — user trả lời trực tiếp:** "Mở GG map trên tab mới. và chỉ đường từ vị trí user đến PGD, nếu lấy được location user thì điền không thì vị trí hiện tại để rỗng" → **C-PHONGGIAODICH-4 → Resolved hoàn toàn.** SC-012/013 cập nhật Expected Result (mở Google Maps tab mới). **+SC-PHONGGIAODICH-033 (MỚI, P2)** — case không lấy được vị trí user → điểm xuất phát để trống. **18 REQ / 33 SC cumulative → 29 active + 4 DEPRECATED.** **2026-08-06 — UPDATE mode với `DOC-v1.4-13` (3 ảnh UI thật, user upload):** (1) **Bỏ filter Phường/Xã** — dropdown không còn trên UI → **REQ-PHONGGIAODICH-002 DEPRECATED**, SC-PHONGGIAODICH-003/004 DEPRECATED; REQ-001/SC-027/SC-031 MODIFIED (bỏ phần Phường/Xã); C-PHONGGIAODICH-3/10 Superseded. (2) **Trạng thái "Đã đóng cửa" bổ sung Thứ trong tuần** sau giờ mở cửa — REQ-PHONGGIAODICH-005/SC-007/SC-010 MODIFIED (chỉ nhánh đóng cửa, không đổi SC-009). +C-PHONGGIAODICH-14 (mới, Open non-blocking — info-card chưa xác nhận cùng format). **18 REQ / 33 SC cumulative → 27 active + 6 DEPRECATED.** Next: `/generate-tc --regenerate --module PHONGGIAODICH`.

## 3. Clarifications — Source Quote (ambiguous text)

> Trích nguyên văn đoạn mơ hồ per clarification (quoting-guide EC6). Tóm tắt + status: xem `MEMORY.md §7`.

#### C-PHONGGIAODICH-3 — Cascading dropdown Tỉnh/Thành ↔ Phường/Xã + filter danh sách (⚠️ SUPERSEDED 2026-08-06 — REQ-002 deprecated, xem MEMORY.md §7)
**Source Quote (ambiguous, gốc):**
> "Dropdown 2 vẫn ở placeholder `Chọn phường/ Xã` (chưa chọn)" ... "danh sách cửa hàng: trong bản mock hiển thị cùng dữ liệu như state Default (không thấy filter khác biệt trực quan)"

**Source Location:** `DOC-v1.4-10 §7 "State: valid" · đoạn cuối`
**Analyst Note:** Không đủ bằng chứng khẳng định cơ chế cascading/filter thật — BLOCKER cho SC-PHONGGIAODICH-003/004, cần BA/dev xác nhận trước automation.

**Source Quote resolve (DOC-v1.4-11):**
> "Chỉ chọn Tỉnh/Thành phố: hiển thị tất cả phòng giao dịch trong khu vực tỉnh/thành phố đã chọn. Chọn Tỉnh/Thành phố và Phường/Xã, hiển thị tất cả phòng giao dịch trong khu vực phường/xã đã chọn."

**Source Location:** `DOC-v1.4-11 §Wireframe screen description · bảng field · dòng "Bản đồ"`
**Analyst Note:** BA xác nhận filter 2 cấp bằng văn bản rõ ràng. Chi tiết đầy đủ + residual câu hỏi (UI disable-state, phân trang): `MEMORY.md §5.1 REQ-PHONGGIAODICH-002`.

#### C-PHONGGIAODICH-5 — Modal "Địa chỉ hành chính cũ": trigger + validation + error state (✅ RESOLVED/DEPRECATED 2026-07-30)
**Source Quote (ambiguous, gốc):**
> "Bạn vui lòng xác nhận vị trí lắp đặt để cập nhật vị trí hành chính mới"

**Source Location:** `DOC-v1.4-10 §5 "Modal: Địa chỉ hành chính cũ" · mô tả modal`
**Analyst Note:** Thiếu điều kiện trigger, tính bắt buộc, cascading 3 dropdown, và state lỗi — business-critical (dữ liệu địa chỉ hành chính khách hàng). BLOCKER cho SC-PHONGGIAODICH-018/019/020, cần BA/PO xác nhận trước review-tc/automation. **DOC-v1.4-11 không đề cập modal này** → xem C-PHONGGIAODICH-11.

**✅ RESOLVED (chat, 2026-07-30):** User xác nhận trực tiếp modal "không" tồn tại/không còn scope. **REQ-PHONGGIAODICH-010 → DEPRECATED**, SC-PHONGGIAODICH-018/019/020 → DEPRECATED. Đây là lý do 2 nguồn mới (DOC-v1.4-11/12) không đề cập — modal đã bị loại khỏi thiết kế hiện hành.

#### C-PHONGGIAODICH-12 — Domain môi trường `beta.fpt.vn` (✅ RESOLVED 2026-07-30, qua chat)
**Source Quote:**
> "Bước 1: Truy cập vào website beta.fpt.vn."

**Source Location:** `DOC-v1.4-11 §Workflow · Diễn giải các bước thực hiện · Bước 1`
**Analyst Note:** Khác domain `staging.tongdaiwifi.vn` dùng cho mọi module khác trong ecp. User xác nhận trực tiếp qua chat 2026-07-30: "có nhiều site phục vụ nhiều mục đích" — bình thường. Chi tiết: `MEMORY.md §7.1`.

#### C-PHONGGIAODICH-10 — Mâu thuẫn "Bắt buộc=Y" vs BR cho phép chỉ chọn Tỉnh/Thành (⚠️ SUPERSEDED 2026-08-06 — REQ-002 deprecated, xem MEMORY.md §7)
**Source Quote:**
> "Trong TH chưa chọn tỉnh/thành phố, dropdown phường/xã hiển thị empty list" (comment review, dev/BA Sơn Lương, Figma)

**Source Location:** `DOC-v1.4-12 · "Screenshot From 2026-07-30 14-36-15.png" · sticky note gắn tại 2 dropdown`
**Analyst Note:** Chốt hành vi UI chính xác = empty list (không phải disable). Chi tiết: `MEMORY.md §5.1 REQ-PHONGGIAODICH-002`.

#### C-PHONGGIAODICH-1 — Breadcrumb (✅ RESOLVED — đã sửa lại 1 lần, 2026-07-30)
**Source Quote (correction cuối cùng, DOC-v1.4-12):**
> 5/6 ảnh thật (Desktop Default/valid/Typing&focus + Mobile Default/valid) = `🏠 > Phòng giao dịch`; chỉ 1 ảnh (Mobile Typing&focus) khác

**Source Location:** `DOC-v1.4-12 · 6 ảnh "Phòng giao dịch_*.png"`
**Analyst Note:** ⚠️ Kết luận resolve lần đầu (dựa trên DOC-v1.4-11, ưu tiên biến thể có "Thanh toán & Hỗ trợ") là suy luận sai — nhầm đường dẫn MENU điều hướng với text breadcrumb hiển thị trên trang. Đã sửa lại: breadcrumb đúng = `🏠 > Phòng giao dịch` theo đa số bằng chứng ảnh thật. Chi tiết: `MEMORY.md §5.1 REQ-PHONGGIAODICH-011`.

(Các clarification còn lại — C-PHONGGIAODICH-2 [✅ Resolved/Deprecated 2026-07-30 (5) — "Kết quả hiển thị" không tồn tại], 4/6/7/8/9/11 [Resolved], C-PHONGGIAODICH-13 [mới, Open non-blocking — hardcoded HCM hay geolocation] — tóm tắt + status trong `MEMORY.md §7`, không blocker cho việc viết TC draft. **0 BLOCKER còn lại trong toàn bộ module.**)
