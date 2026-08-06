# Health Check Report — v1.4 (FULL)

> Generated: 2026-08-03
> Mode: FULL (đã parse TC-MASTER Excel qua LibreOffice headless recalc, không chỉ đọc MEMORY .md)
> File kiểm tra: `03_test-cases/TC-MASTER-LATEST.xlsx` (= `03_test-cases/v1.4/ISC_ecp_v1.4_TC_v1_R1.xlsx` = `03_test-cases/v1.4/TC-MASTER-v1.4.xlsx`, md5 khớp 100% cả 3) + `fragments/TC-CMS-v1.4.xlsx` + toàn bộ MEMORY v1.4 (root + `ldp/`, `tag/`, `user/`, `rbac/`, `internet-fullflow/`, `phonggiaodich/`) + MASTER-MEMORY.md + PIPELINE.md + Project_rule.md + bug-index.md.

## 1. Danh sách sheet hiện có trong TC-MASTER v1.4

**19 sheet**, gồm 8 sheet khung ISC chuẩn + 9 sheet Test Case (function) + 2 sheet Coverage Matrix:

### Khung ISC chuẩn (8)
`Cover` · `Guideline` · `Revision History` · `Summary` · `Dashboard` · `Report Test` · `Bug Data` · `RTM`

### Sheet Test Case theo module (9 sheet, 541 TC)
| # | Sheet | Mã CN | Module/Nội dung | Tổng TC | Mode |
|---|-------|-------|------------------|---------|------|
| 1 | `Test Cases` | TC_01 | Landing Page (LDP) — màn admin CMS | **107** | **Mixed** (81 standard + 26 comprehensive cho SC-LDP-239/240/241/242) |
| 2 | `TAG` | TC_02 | Cấu hình thông tin hay | 10 | standard |
| 3 | `USER` | TC_03 | Quản lý Người dùng CMS | 69 | comprehensive |
| 4 | `RBAC` | TC_04 | Phân quyền tính năng | 23 | comprehensive |
| 5 | `LDP_Camera` | TC_05 | LDP hiển thị trên kênh — template Camera AI | 52 | standard |
| 6 | `LDP_Campaign` | TC_06 | LDP hiển thị trên kênh — template Campaign Wi-Fi 7 | 52 | standard |
| 7 | `LDP_Internet` | TC_07 | LDP hiển thị trên kênh — template Internet | 56 | standard |
| 8 | `INET_FULLFLOW` | TC_08 | Đăng ký Internet full-flow (carry COMMON+INET v1.0 + CO+VOU v1.3 + EXTRA mới) | 119 | standard |
| 9 | `PHONGGIAODICH` | TC_09 | Phòng giao dịch (Store Locator) | 53 | comprehensive |
| | **Tổng** | | | **541** | |

### Coverage Matrix (2 sheet, chỉ xuất hiện khi module dùng comprehensive/mixed mode)
- `Coverage Matrix` — dùng chung cho **USER + RBAC + module LDP (4 SC comprehensive)**.
- `Coverage Matrix - PHONGGIAODICH` — riêng cho PHONGGIAODICH (khác subsystem, không gộp chung).

> `LDP_Camera`/`LDP_Campaign`/`LDP_Internet`/`TAG`/`INET_FULLFLOW` là standard mode → đúng thiết kế là KHÔNG có Coverage Matrix riêng (check C-08 PASS).

## 2. Kết quả kiểm tra (đã parse Excel qua LibreOffice headless recalc)

| Check | Kết quả |
|---|---|
| **md5 3 file alias** (`TC-MASTER-LATEST.xlsx` / `ISC_ecp_v1.4_TC_v1_R1.xlsx` / `TC-MASTER-v1.4.xlsx`) | ✅ Khớp 100% |
| **Lỗi công thức** (`#REF!`/`#NAME?`/`#VALUE!`/`#DIV/0!`) toàn workbook | ✅ 0 lỗi |
| **Duplicate Testcase ID** (541 TC, quét cả 9 sheet) | ✅ 0 trùng — 541/541 unique |
| **Dashboard/Summary — "Đã chạy"** (C1, finding cũ của review USER+RBAC) | ✅ Đúng 0/0/0 cho toàn bộ 9 sheet (không còn fabricate 100% như trước fix 2026-07-31) |
| **Summary tổng** | Total TC 541 = High 246 + Medium 224 + Low 71 ✅; Group Functional 371 + UI 151 + Integration 19 + Database 0 = 541 ✅ |
| **RTM — Tổng REQ rows** | 153 REQ rows, khớp đúng 153 REQ ID atomic (đã tách các ô Req ID gộp nhiều REQ của TC End-to-End) tham chiếu từ 9 sheet TC ✅ |
| **RTM — orphan REQ ID (C-02)** | 5 REQ ID không tồn tại trong bất kỳ file `analyze-requirements` nào: `REQ-CO-013/014/015`, `REQ-COMMON-015/023` — **đã biết từ trước** (2026-07-31 consolidate), RTM đã có sẵn row đánh dấu rõ `"[Không xác định... cần BA/QC xác nhận]"`, không phải orphan âm thầm → **INFO, không phải finding mới** |
| **RTM — dòng Tổng (row 159)** | E=562 TC-mapping (562 = 536 gốc + 9 LDP-029 + 4 LDP-046 + 13 LDP-047, khớp log generate-tc 2026-08-03), H(Fail)=0 ✅ |
| **Coverage Matrix sheet missing (C-08)** | ✅ PASS — cả 2 sheet Coverage Matrix cần thiết đều có mặt đúng module |
| **Fragment `TC-CMS-v1.4.xlsx` (C-04, non-authoritative)** | 🔵 INFO (không mới) — sheet `LDP`/`TAG`/`USER`/`RBAC` trong fragment dùng công thức khác cấu trúc main workbook và **chưa từng được recalc** (cached value rỗng) → fragment SAI/LỆCH so với TC-MASTER thật, nhưng đây là file phái sinh non-authoritative đã ghi rõ trong MASTER-MEMORY §6.1, downstream (vibe-test/execute/report) không dùng file này |

## 3. Đối chiếu MEMORY ↔ TC-MASTER (Group B/C)

- **LDP:** `v1.4/ldp/MEMORY.md` = 47 REQ/242 SC ↔ `Test Cases`+`LDP_Camera`+`LDP_Campaign`+`LDP_Internet` = 107+52+52+56 = 267 TC (comprehensive expansion cho 4 SC + channel-render mirror 3 template — khớp đúng thiết kế mixed/derived, không phải mismatch).
- **TAG:** 10 SC ↔ 10 TC (1-1 chuẩn) ✅.
- **USER:** 23 SC ↔ 69 TC (comprehensive, +46 derived, đã log đủ trong §9 TC Gen Log) ✅.
- **RBAC:** 13 SC (sau khi sync SC-RBAC-013, xem mục 4 dưới) ↔ 23 TC (comprehensive, +10 derived) ✅.
- **INET_FULLFLOW:** 112 SC áp dụng (11 NEW + 101 CARRIED) ↔ 119 TC ✅ (khớp log 2026-07-23, +2 TC completeness bổ sung sau).
- **PHONGGIAODICH:** 29 SC active ↔ 53 TC (comprehensive) ✅.

## 4. Trạng thái so với lần kiểm tra trước (2026-08-03, phiên trước)

✅ Toàn bộ finding CRITICAL/WARNING của lần Quick health-check trước đã được xử lý xong trong phiên này:
- USER+RBAC review-tc: verify lại lần 2 (độc lập, qua LibreOffice recalc thay vì chỉ openpyxl) — **vẫn xác nhận đã fix đúng, G1 PASS, không hồi quy.**
- MASTER-MEMORY.md / PIPELINE.md header + snapshot: đã sync ở phiên trước, verify lại vẫn đúng.
- RBAC SC count (12→13, do SC-RBAC-013): đã sync `rbac/MEMORY.md` + `test_scenario_map.md` + `requirement_traceability.md`, verify lại khớp đúng 23 TC RBAC ↔ 13 SC.

## 5. Findings còn tồn (không mới, mức độ thấp)

| # | Finding | Severity | Ghi chú |
|---|---------|----------|---------|
| 1 | Fragment `TC-CMS-v1.4.xlsx` lệch cấu trúc + chưa recalc | 🔵 INFO | Non-authoritative, không ảnh hưởng downstream — có thể bỏ qua hoặc xoá nếu không còn dùng |
| 2 | 5 REQ ID không xác định trong `INET_FULLFLOW` (3 TC End-to-End) | 🔵 INFO | Đã tracked rõ ràng trong RTM, chờ BA/QC xác nhận — không phải data-loss risk |
| 3 | CLAUDE.md — bộ đếm SC riêng module LDP tự mâu thuẫn (74→75→76→77→78 SC) vs ID thật SC-LDP-001..242 | 🟡 WARNING (carried từ phiên trước, chưa fix) | Chỉ ảnh hưởng đọc-hiểu tài liệu, không ảnh hưởng Excel/pipeline thật |

## 6. Kết luận (đợt kiểm tra đầu — trước khi user báo lỗi RTM)

🟢 TC-MASTER v1.4 lúc đó có vẻ sạch — 0 CRITICAL, 0 lỗi công thức, 0 trùng ID, 3 alias khớp 100%. **Tuy nhiên đợt kiểm tra FULL này KHÔNG audit style/formatting của sheet RTM** (chỉ audit formula errors + count consistency) — đây là gap khiến bỏ sót finding dưới đây.

## 7. RTM style fix (2026-08-03, run #6 — theo yêu cầu user "sheet RTM từ dòng 65 trở xuống đang lỗi")

User báo sheet RTM từ dòng ~65 trở xuống bị lỗi khi mở file. Audit trực tiếp style (border/font/fill/number_format) từng ô — phát hiện **🔴 CRITICAL, đã fix ngay**:

| # | Vị trí | Lỗi | Nguyên nhân |
|---|--------|-----|-------------|
| 1 | RTM row 68-158 (91 dòng), cột B-I | Mất border thin toàn bộ; font đổi Arial 10 → Calibri 11 (mặc định); number_format cột E/F/G/H "0"→"General", cột I "0.0%"→"General" (❗ % phủ REQ sẽ hiển thị số thập phân thô thay vì %); mất fill cột B | `insert_rows()` (dùng qua nhiều lượt generate-tc 2026-07-23→2026-08-03: LDP_Campaign/Internet, INET_FULLFLOW/PHONGGIAODICH, LDP-046/047) không copy style hàng lân cận cho dòng mới chèn — lỗi cộng dồn qua nhiều lần chèn |
| 2 | RTM row 37 (REQ-LDP-032), cột H/I | Cùng lỗi như trên nhưng chỉ 2 cột, 1 dòng lẻ | Cùng nguyên nhân, từ lượt insert_rows 2026-07-23 (2) |
| 3 | RTM row 68 (REQ-LDP-037), cột E | Công thức thừa 1 term `+COUNTIF(LDP_Camera!...)` không khớp F/G/H (chỉ 4 sheet) — dormant (LDP_Camera hiện 0 TC map REQ này nên chưa lộ số sai) | Copy-paste sót lại từ thao tác trước, chưa từng bị phát hiện vì không ảnh hưởng số hiển thị hiện tại |

**Đã fix cả 3:** copy full style (font/border/fill/alignment/number_format) từ row 67 (dòng chuẩn cuối cùng chưa bị lỗi) sang row 68-158 toàn bộ cột B-I; copy style H/I từ row 38 sang row 37; xóa term `LDP_Camera` thừa khỏi công thức `E68`.

**Verify sau fix:**
- LibreOffice headless recalc: 0 lỗi công thức mới (`#REF!/#NAME?/#VALUE!`), RTM Tổng (row 159) vẫn `E=562/H(Fail)=0`, Dashboard Total vẫn 541 TC — số liệu KHÔNG đổi, chỉ style + 1 latent formula bug.
- Script kiểm tra độc lập: 0 sheet-set mismatch, 0 ô thiếu border, 0 ô lệch font trên toàn RTM (row 6-159).
- Áp dụng cả 3 file alias, md5 khớp 100%.

## 8. Kết luận cuối cùng

🟢 **TC-MASTER v1.4 hiện sạch cả về logic (formula/count) lẫn style (RTM border/font/number-format)**. Sẵn sàng cho `/vibe-test` hoặc `/execute-maintain`. Còn lại 2 việc không blocking: CLAUDE.md tự mâu thuẫn bộ đếm SC module LDP (WARNING, carried) + 5 REQ ID chưa xác định trong `INET_FULLFLOW` (INFO, đã tracked). **Bài học rút ra:** health-check Mode FULL nên bổ sung 1 check mới — audit style consistency (border/font/number_format) cho các dòng bị `insert_rows()` chèn, không chỉ audit công thức/số liệu, vì đây là lớp lỗi khác (visual, không phá logic) mà Group C hiện tại chưa cover.
