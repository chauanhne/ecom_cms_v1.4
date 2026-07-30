# TC Review Report — v1.3 / module CAM (Camera Install-Support Option)

> Generated: 2026-07-06
> Mode: Agent (independent reviewer) · standard mode (1-1)
> TC-MASTER: `03_test-cases/v1.3/TC-MASTER-v1.3.xlsx` — sheet **CAM** (7 TC: TC-CAM-010..016)
> Scope: module CAM delta only (radio hình thức lắp đặt — DOC-v1.3-05)
> **Score: 100/100 — APPROVED (Quality Gate G1: PASS)** — sau recheck 2026-07-06 (Major R2-08 đã fix). Điểm gốc: 97/100.

## Recheck 2026-07-06 (post-fix)
- **[R2-08] RESOLVED ✅** — TC-CAM-010 bổ sung bước 4 + expected 4: assert ở **default-load** (không toggle) block "Thông tin khách hàng" đã hiện "Thời gian lắp đặt" + block "Thông tin thanh toán" đã hiện "Phí lắp đặt" và ẩn "Phí giao hàng" → phủ nhánh render mặc định (chống deferred-render). Reviewer xác nhận Steps↔Expected 4↔4 khớp, 1:1 mapping, wording cụ thể, **0 regression**.
- 3 Info (R3-13, R4-06, R3-12) giữ nguyên (optional polish, không chặn sign-off).
- **Score: 97 → 100/100. Verdict: APPROVED (GO).**

## Summary (sau recheck)
| Severity | Count |
|----------|-------|
| 🔴 CRITICAL | 0 |
| 🟠 MAJOR | 0 (was 1 — R2-08 fixed) |
| 🟡 MINOR | 0 |
| 🔵 INFO | 3 |

## Findings

### 🟠 MAJOR

**[R2-08] Thiếu TC verify trạng thái mặc định khi LOAD** — TC-CAM-010, TC-CAM-013
- **Issue:** Không TC nào assert các trường điều kiện ở trạng thái load ban đầu. TC-010 xác nhận radio default = "Hỗ trợ lắp đặt" được chọn nhưng KHÔNG verify rằng ngay khi load, "Thời gian lắp đặt" + "Phí lắp đặt" đã hiển thị và "Phí giao hàng" đã ẩn. TC-013 chỉ verify bộ trường đó **sau khi toggle từ trạng thái khác** (precondition ép radio về "Tôi muốn tự lắp đặt" trước). → Một lỗi deferred-render (trường chỉ xuất hiện khi `change`, không xuất hiện ở default render) sẽ **lọt qua cả 7 TC** dù luồng default (đường đi chủ đạo của người dùng) bị hỏng.
- **Suggestion:** Thêm assertion vào Expected của TC-CAM-010 (hoặc 1 TC nhỏ riêng): khi load lần đầu với default = Hỗ trợ lắp đặt → "Thời gian lắp đặt" + "Phí lắp đặt" hiển thị, "Phí giao hàng" ẩn.

### 🔵 INFO (không trừ điểm — theo dõi khi vibe-test/sign-off)

**[R3-13] Tooltip text đã chuẩn hóa chính tả (drift vs Source Quote)** — TC-CAM-011, TC-CAM-012
- Expected tooltip đã sửa chính tả ("hướng dẫn", "sử dụng", thêm ngoặc đóng) trong khi doc gốc (DOC-v1.3-05 · B2) verbatim còn typo ("gướng dẫn", "sử dung", ngoặc "(" không đóng). Nếu app render verbatim theo doc → TC fail; nếu app đã sửa → pass. Đã ghi Notes cảnh báo → non-deducting. **Action:** khi vibe-test capture chuỗi thật + chốt với BA canonical (verbatim hay đã sửa).

**[R4-06] Notes TC-CAM-015 vượt phạm vi Expected** — TC-CAM-015
- Notes ghi "Kèm kiểm tra ẩn/hiện trường điều kiện đồng bộ khi toggle" nhưng Expected chỉ assert trạng thái chọn radio (đúng-1-selected); phần kiểm tra ẩn/hiện đã thuộc TC-013/014. **Action:** hoặc bỏ mệnh đề visibility khỏi Notes TC-015 (giữ nó là pure mutual-exclusivity BR), hoặc thêm assertion visibility vào Expected.

**[R3-12] "Cần thanh toán" là công thức, chưa có số cụ thể** — TC-CAM-016
- Expected dùng công thức (tiền gói + Phí lắp đặt / + Phí giao hàng) vì nguồn/giá phí chưa chốt (C-CAM-004 OPEN). Xử lý đúng bằng công thức + Notes → non-deducting. **Action:** khi C-CAM-004 resolve, backfill số tiền cụ thể vào Test Data + Expected của TC-013/014/016.

## Domain-concern verdicts (reviewer)
- **"Mutually exclusive ⇒ never empty":** Logic đúng. TC-015 bước 4 assert đúng "luôn 1 radio; không chọn cả 2 / không bỏ trống cả 2"; với default luôn được chọn thì bất biến never-empty giữ vững.
- **SC-015 (P1) overlap 013/014:** chỉ overlap qua *Notes* của TC-015 (R4-06). Expected TC-015 KHÔNG lặp assertion visibility → là BR test độc lập, chấp nhận được, không phải duplicate.
- **Negative/robustness:** Vắng mặt là ĐÚNG. Tính năng thuần display-logic (radio + conditional show/hide + tooltip + tính lại tổng), radio luôn có default, không có input free-text/validation → không có nhánh negative/boundary thật. R2-03/R2-04 = N/A (không phải finding).
- **Priority P1/P2:** cả 7 khớp scenario_map (P1: 010/013/014/015; P2: 011/012/016) — không R4-02 mismatch. Ghi chú BA: SC-016 (BR tiền) để P2 — defensible nhưng là rule đúng-tiền; TC phản ánh đúng priority analyze nên không phải TC defect.

## Structural/consistency confirmations (clean)
- ID TC-CAM-010..016 tuần tự, nối tiếp v1.0 TC-CAM-009, **0 dup / 0 gap**.
- Steps↔Expected count khớp cả 7 (3/3, 2/2, 2/2, 3/3, 3/3, 4/4, 3/3).
- SC/REQ/DOC đầy đủ + traceable; REQ-CAM-007..010 map đúng traceability.
- Lifecycle = NEW khớp MASTER-MEMORY §3. Coverage = **7/7 NEW SC = 100%**; 0 orphan scenario, 0 orphan TC.

## Version-Specific Checks
| Check | Result |
|-------|--------|
| NEW scenarios có TC | 7/7 (100%) |
| CARRIED TCs included | N/A (SC-CAM-001..009 = v1.0 master, không gộp) |
| DEPRECATED TCs removed | N/A (0 deprecated) |
| Version Origin filled | Y (v1.3) |
| Lifecycle matches MASTER-MEMORY | Y (NEW) |

## Score Breakdown
```
Gốc:      Score = 100 - (0×5 + 1×3 + 0×1) = 97
Recheck:  Score = 100 - (0×5 + 0×3 + 0×1) = 100   (R2-08 fixed)
```
**Quality Gate G1: PASS. Verdict: APPROVED (100/100).**

## Recommendation
1. ✅ **DONE (Major R2-08):** đã thêm assertion trạng thái default-load vào TC-CAM-010 (recheck PASS).
2. **Chờ vibe-test/BA:** chốt tooltip verbatim-vs-sửa (R3-13); resolve C-CAM-004 → backfill số tiền (R3-12); dọn Notes TC-015 (R4-06).
3. **Execution:** feature bị chặn execute bởi câu hỏi deploy STG (C-CAM-006 / RISK-CAM-05) — xác nhận với Dev trước khi vibe-test.
