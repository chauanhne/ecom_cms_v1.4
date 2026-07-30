# TC Review Report — v1.4 / Module LDP (Comprehensive, fragment độc lập)

> Generated: 2026-07-27
> Mode: Direct (independent reviewer, self-contained review of Excel + source docs; no downstream-agent API call used for this pass)
> Scope: **`03_test-cases/v1.4/fragments/TC-LDP-COMPREHENSIVE-v1.4.xlsx`** — file fragment ĐỘC LẬP (comprehensive-mode test design techniques B1-B8 output cho module LDP "core", subsystem CMS v1.4). File này **CHƯA consolidate vào TC-MASTER** — chỉ có 2 sheet: `LDP_Comprehensive` (111 TC rows) + `Coverage Matrix` (78 SC × 8 technique). KHÔNG có 8 sheet workbook-level chuẩn (Cover/Guideline/Revision History/Summary/Dashboard/Report Test/Bug Data/RTM) — đây KHÔNG phải review của `ISC_ecp_v1.4_TC_v1_R1.xlsx` (TC-MASTER chính, đã có report riêng tại `review-report-v1.4.md`, không bị đụng tới bởi report này).
> Scope khóa cứng (theo MEMORY §9 dòng log 2026-07-27): 78 SC "LDP core" = SC-LDP-001..076, SC-LDP-129, SC-LDP-130 — KHÔNG gồm 3 sheet Channel Render `LDP_Camera`/`LDP_Campaign`/`LDP_Internet` (đã có TC riêng, ngoài phạm vi review này).
> Score: **93/100 — APPROVED**

## Summary
| Severity | Count |
|----------|-------|
| 🔴 CRITICAL | 0 |
| 🟠 MAJOR | 2 |
| 🟡 MINOR | 1 |
| 🔵 INFO | 4 |

**Tổng quan:** File đạt chất lượng cao. Toàn bộ 17 check R1 (structural) cốt lõi PASS (0 duplicate ID, 0 formula bị gõ tay, 0 STT nhảy số, 0 round-data bẩn — hạng mục Critical theo yêu cầu đặc biệt của lần review này). Toàn bộ 78 SC "LDP core" có REQ ID khớp 100% giữa `test_scenario_map.md` và file TC (33/33 REQ, không orphan/không thiếu). **Đối chiếu ĐẦY ĐỦ (không chỉ spot-check 15-20 mẫu như yêu cầu tối thiểu) toàn bộ 81/81 TC "baseline"** với `fragments/TC-CMS-v1.4.xlsx` sheet `LDP` xác nhận nội dung Req ID/DOC Source/Group/Priority/Title/Pre-condition/Steps/Expected khớp **100% byte-for-byte** — claim "copy nguyên văn" là ĐÚNG. 2 vấn đề Major phát hiện: (1) 18/81 TC baseline bị **mất nội dung cột Remark (AP)** gốc trong lúc copy (mất các cờ cảnh báo quan trọng như "chờ BA xác nhận message" C-CMS-006, "cần bổ sung test data" C-CMS-014); (2) 19/30 (63%) TC "derived" gộp 2-6 technique-partition độc lập vào 1 dòng TC duy nhất (nhiều Step/Expected đánh số), trái với quy ước "1 TC/partition" của `techniques.md` và tạo mơ hồ khi report kết quả từng round (chỉ có 1 ô Kết quả/TC/round).

## Findings

### 🔴 CRITICAL
(none)

### 🟠 MAJOR

**[Remark/AP integrity] 18/81 (22%) TC "baseline" mất nội dung Remark gốc khi copy từ `fragments/TC-CMS-v1.4.xlsx` sheet LDP.**
- **Testcase ID (file đang review):** TC_01.1, TC_01.5, TC_01.31, TC_01.42, TC_01.44, TC_01.45, TC_01.46, TC_01.47, TC_01.48, TC_01.49, TC_01.50, TC_01.53, TC_01.70, TC_01.103, TC_01.104, TC_01.105, TC_01.106, TC_01.107
- **Sheet/module:** `LDP_Comprehensive`
- **Field:** Cột AP (Remark)
- **Vấn đề:** Đối chiếu song song với bản gốc (`TC-CMS-v1.4.xlsx` sheet `LDP`), 18 TC nói trên có Remark KHÔNG rỗng ở nguồn (VD TC gốc mapping title "Check trùng URL Route level 3 → chặn lưu + báo lỗi": Remark = `"Chờ BA cung cấp nội dung message cụ thể (C-CMS-006) — verify cơ chế chặn lưu (block+error) là chính, chưa verify wording"`; "Check nhập chuỗi rất dài vào 'Tên chiến dịch'": Remark = `"Cần bổ sung test data trong catalog (chưa rõ con số giới hạn cụ thể — C-CMS-014)"`) nhưng ở file đang review, cột AP của đúng 18 TC này (matched 1-1 theo Title/Req ID/Steps/Expected giống hệt nhau) là **RỖNG HOÀN TOÀN**. Đây là mất dữ liệu, không phải cố ý bỏ — `full.md` (schema cột AP) quy định rõ: *"Downstream skills PHẢI nối thêm (` | `), không ghi đè"* — quá trình build sheet `LDP_Comprehensive` đã build lại Remark từ đầu (chỉ ghi `Technique: ... (auto)` cho 30 TC derived) thay vì giữ nguyên/nối thêm vào Remark gốc của 81 TC baseline.
- **Tác động:** Tester/BA đọc file này sẽ KHÔNG biết rằng 18 TC đó có message text/giới hạn ký tự chưa được BA xác nhận chính thức (C-CMS-006, C-CMS-014) — rủi ro assert sai "cứng" một nội dung message/con số chưa chốt khi thực thi test, hoặc khi so sánh 2 file (baseline vs comprehensive) tưởng nhầm 2 nguồn đã đồng bộ hoàn toàn trong khi thực ra lệch ở đúng phần traceability quan trọng nhất.
- **Suggestion:** Regenerate cột AP cho 18 TC baseline bị ảnh hưởng: copy lại Remark gốc từ `fragments/TC-CMS-v1.4.xlsx`, giữ nguyên rule "nối thêm không ghi đè" cho các lần build tiếp theo (kể cả các file comprehensive khác nếu sẽ tạo cho module khác).

**[Technique convention] 19/30 (63%) TC "derived" gộp 2-6 technique-partition/pattern độc lập vào 1 dòng TC duy nhất qua nhiều cặp Step/Expected đánh số, trái quy ước "1 TC/partition" của `techniques.md`.**
- **Testcase ID:** TC_01.6 (3× EP), TC_01.7 (4× EP), TC_01.8 (3× EG), TC_01.9 (6× PW), TC_01.11 (2× BVA), TC_01.37 (3× EG), TC_01.38 (2× EG), TC_01.57 (3× EG), TC_01.58 (2× EG), TC_01.59 (3× EG), TC_01.61 (2× EG), TC_01.71 (2× BVA), TC_01.72 (2× BVA), TC_01.79 (2× EP + 1× BVA), TC_01.80 (2× EP), TC_01.94 (2× BVA), TC_01.108 (3× BVA), TC_01.109 (2× BVA), TC_01.111 (3× EG)
- **Sheet/module:** `LDP_Comprehensive`
- **Vấn đề:** `techniques.md` quy định rõ từng kỹ thuật sinh **1 TC/partition** — B1 EP: *"Generate 1 TC per partition"*; B2 BVA: *"Generate 6 TC: min-1 · min · min+1 · max-1 · max · max+1"*; B6 EG: *"Generate 1 TC per pattern applicable"*; B5 PW: *"1 TC per row in output"*. File đang review lại gộp nhiều partition/pattern/boundary vào 1 TC row bằng cách đánh số nhiều Step + Expected tương ứng (VD TC_01.9 — 1 TC nhưng chứa 6 tổ hợp Pairwise riêng biệt ở 6 cặp Step/Expected). Bản thân mỗi cặp Step-N/Expected-N vẫn rõ ràng, có data cụ thể, verify được (không vi phạm R3-06/R3-07 ở cấp độ từng cặp) — nhưng việc gộp nhiều partition độc lập dưới 1 Testcase ID duy nhất khiến: (a) Coverage Matrix cột L ("Total TCs") phải dùng khái niệm "credit ghi nhận" (66) khác số dòng vật lý thật (30) — tự file đã phải chú thích riêng ở footer để tránh hiểu nhầm; (b) khi thực thi (cột N-AL, mỗi round chỉ có 1 ô "Kết quả" duy nhất/TC) không thể ghi nhận trường hợp 1 trong N cặp Step/Expected fail còn các cặp khác pass — mất khả năng phân biệt partial-fail, đúng loại vấn đề mà chính dự án này đã tốn 1 đợt cải tổ lớn để xử lý (2026-07-21, tách 14 SC → 34 SC vì lý do tương tự "nhiều target độc lập gộp 1 kết quả").
- **Tác động:** Không giảm giá trị nội dung test (mỗi partition vẫn được test đúng, đủ, có data cụ thể) nhưng làm sai lệch số liệu "TC count" báo cáo lên stakeholder và gây khó khăn khi tester cần ghi nhận kết quả từng round nếu chỉ 1 phần TC fail.
- **Suggestion:** Với các lần generate comprehensive tiếp theo, cân nhắc tách các TC gộp >1 partition/pattern thành TC riêng theo đúng quy ước `techniques.md` (đặc biệt các trường hợp Pairwise TC_01.9 — 6 tổ hợp — và các cặp EG kết hợp 2-3 pattern), HOẶC nếu chủ động giữ cách gộp để tiết kiệm dòng, cần: (a) đổi tên cột "Total TCs" trong Coverage Matrix template rõ ràng hơn (VD "Technique-dimension credits") để không nhầm với đếm dòng vật lý, (b) cân nhắc bổ sung ghi chú execution-level rằng TC nhiều-step có thể cần ghi Kết quả "Partial" kèm chi tiết ở Remark khi có 1 step fail.

### 🟡 MINOR

**[R1-14] 13/111 TC (12%) có Script (cột M) = `tests/ttc/create_policy.spec.ts` trong khi Automated (cột L) = "No" — dữ liệu mẫu template sót lại, MỚI phát sinh trong file này (không có trong nguồn baseline).**
- **Testcase ID:** TC_01.3, TC_01.4, TC_01.5, TC_01.7, TC_01.8, TC_01.10, TC_01.12, TC_01.13, TC_01.15, TC_01.16, TC_01.17, TC_01.19, TC_01.20
- **Vấn đề:** Cùng lớp lỗi "dữ liệu mẫu template ISC sót lại" đã từng bị flag Minor ở `review-report-v1.4.md` (8 dòng, row 7 & 9 của mỗi sheet TC-MASTER chính) — NHƯNG đã xác minh (đối chiếu trực tiếp `fragments/TC-CMS-v1.4.xlsx` sheet `LDP`, cột M hoàn toàn rỗng ở cả 111 dòng nguồn) rằng 13 dòng bẩn này **KHÔNG được kế thừa từ baseline** — chúng phát sinh MỚI trong quá trình dựng sheet `LDP_Comprehensive`, phạm vi rộng hơn hẳn (13 dòng liền một khối trong 1 sheet, so với 2 dòng/sheet ở TC-MASTER chính).
- **Suggestion:** Xóa giá trị cột M ở 13 dòng trên (giữ nguyên Automated="No", Script để trống, khớp đúng rule R1-14).

### 🔵 INFO (không trừ điểm)

1. **Meta header formula lỗi `#NAME?` ở I3 (Version) và C4 (Execution)** — do 2 formula (`=summary!$c$8` và `=TEXT(summary!$c$10,...)`) tham chiếu sheet `summary` không tồn tại trong file fragment độc lập này. Đây là hạn chế đã biết/được chấp nhận cho mọi file fragment tách rời trong dự án (đã ghi nhận tương tự cho sheet TAG/USER/RBAC trong `TC-CMS-v1.4.xlsx` — "fragment thiếu sheet Summary — không liên quan, không sửa vì ngoài phạm vi"). Không cần fix trước khi consolidate.
2. **Coverage Matrix cột L ("Total TCs") không phải đếm dòng vật lý** — tổng cột L (66) khác số TC derived vật lý thật (30) vì cột này ghi nhận "credit" theo từng SC mà 1 TC có thể substantiate nhiều SC cùng lúc (VD 1 TC Pairwise cho cả filter Template lẫn filter Trạng thái). File đã tự chú thích rõ ở dòng 85 (footer) nên không gây hiểu nhầm nghiêm trọng, nhưng lệch so với định nghĩa cột trong `coverage-matrix-template.md` ("Sum TCs derived from scenario across techniques" dễ đọc nhầm thành đếm dòng). Xem thêm finding MAJOR #2 ở trên.
3. **86 dòng trống hoàn toàn ở cuối sheet `LDP_Comprehensive` (row 137-222)** — vượt quá nội dung thật (kết thúc ở row 136), có thể là leftover từ việc copy khung sheet có sẵn nhiều dòng hơn cần thiết. Không ảnh hưởng chức năng/formula, chỉ là dọn dẹp thẩm mỹ.
4. **Group = "Functional" cho các TC Security (XSS/SQLi/injection, VD TC_01.34/51/52/60/61/70/111)** — do enum Group hiện tại (Functional/UI/Integration/Database Test Case) chưa có giá trị "Security". Đây là vấn đề đã biết, xuyên suốt toàn bộ v1.4 (ghi nhận là "1 MINOR cố ý chưa fix, chờ user quyết định" trong nhiều report trước của `review-report-v1.4.md`) — file đang review xử lý nhất quán với cách làm hiện tại của dự án (map về Functional), không phải lỗi mới, không tính điểm.

## Coverage Check (R2) — chi tiết

- **REQ-level:** 33/33 REQ ID trong 78 SC "LDP core" (SC-LDP-001..076, 129, 130) đều có ≥1 TC trong file, và với mọi REQ, số TC ≥ số SC map tới REQ đó (không REQ nào thiếu TC). 0 REQ orphan (REQ có TC nhưng không có SC nào trong scope 78 SC core tương ứng).
- **SC-level (baseline 1-1):** 81 TC baseline khớp 100% nội dung với `TC-CMS-v1.4.xlsx` sheet LDP (đã verify toàn bộ 81/81, không chỉ mẫu) — vốn đã là bộ TC chuẩn 1-1 cho 78 SC core (+3 TC bổ sung field/dropdown-completeness không map 1-1 SC, hợp lệ theo tiền lệ BUG-004/SC-LDP-075).
- **Technique coverage:** B1 EP/B2 BVA/B3 DT/B4 ST/B5 PW/B6 EG/B7 CRUD đều có ≥1 TC áp dụng; B8 CEG N/A toàn module (xác nhận qua Coverage Matrix cột K 100% N/A, khớp đúng lý do "không Decision Table nào vượt 16 rule" ghi trong log). Phân phối technique theo dòng (dedupe family/TC): EG 9/31 (29%), EP 7/31 (23%), BVA 7/31 (23%), ST 3, DT 3, PW 1, CRUD 1 — **không có technique nào chiếm >70%** → R2-14 PASS.
- **R1-17:** 30/30 TC derived có Remark chứa đúng format `Technique: <tag> (auto)` → PASS.
- **R2-13:** Sheet `Coverage Matrix` tồn tại, đúng schema 13 cột (SC ID/Scenario Title/Source Hint/B1-B8/Total TCs/Coverage %) khớp `coverage-matrix-template.md`, 78 dòng SC + 5 dòng footer summary → PASS.

## Version-Specific Checks
| Check | Result |
|-------|--------|
| Baseline 81 TC copy verbatim (Req/DOC/Group/Priority/Title/Pre/Steps/Expected) khớp 100% với `TC-CMS-v1.4.xlsx` sheet LDP | ✅ 81/81 (100%) — verify toàn bộ, không chỉ mẫu |
| Remark (AP) của 81 TC baseline được giữ nguyên/nối thêm (không ghi đè) | ❌ 63/81 (78%) — 18/81 mất Remark gốc (xem MAJOR #1) |
| 30 TC derived có tag `Technique: <B-ID>-<subtype> (auto)` ở Remark (R1-17) | ✅ 30/30 |
| Technique distribution không lệch >70% 1 loại (R2-14) | ✅ EG cao nhất 29% (theo dòng) / 35% (theo instance) |
| Coverage Matrix sheet tồn tại + đúng schema (R2-13) | ✅ |
| 78/78 SC core có mặt trong Coverage Matrix, 0 trùng | ✅ |
| 33/33 REQ ID khớp giữa `test_scenario_map.md` (78 SC core) và file TC | ✅ |
| Round data (N–AL) hoàn toàn trống — v1.4 CMS chưa qua vibe-test/execute-maintain nào (R1-15, Critical nếu vi phạm) | ✅ 0 vi phạm/111 TC |
| Cột A/AM/AN/AO vẫn là formula (không bị gõ đè) | ✅ 111/111 |
| Duplicate Testcase ID (R1-02) | ✅ 0 |
| STT liên tục 1..111 không nhảy số (R1-03) | ✅ |
| Steps/Expected — số thứ tự Expected luôn tham chiếu đúng số Step tồn tại (R1-04, kiểm bằng cross-reference số thứ tự, không chỉ đếm số dòng) | ✅ 0 lệch |
| RTM: mọi Req ID có row + đủ term COUNTIF | N/A — file fragment độc lập, chưa consolidate, không có sheet RTM (xem `generate-tc` Step 6 fragment format) |
| RTM: row "Tổng" range SUM bao hết Req ID | N/A — lý do như trên |
| Dashboard: mọi sheet TC có row tương ứng | N/A — file fragment độc lập, không có sheet Dashboard |
| CARRIED/DEPRECATED tag | N/A — module LDP v1.4 có 0 SC DEPRECATED, không áp dụng khái niệm CARRIED cho comprehensive fragment (baseline dùng "copy verbatim", không dùng tag "Carried từ") |

## Score Breakdown
```
Score = 100 - (CRITICAL×5 + MAJOR×3 + MINOR×1)
      = 100 - (0×5 + 2×3 + 1×1)
      = 100 - 7
      = 93
```
**Quality Gate G1: PASS (≥70)**
**Verdict: 93/100 — APPROVED**

## Khuyến nghị tiếp theo (không blocking)
1. Fix MAJOR #1 (khôi phục Remark 18 TC baseline) — ưu tiên cao nhất vì mất traceability quan trọng (C-CMS-006/C-CMS-014).
2. Fix MINOR (xóa Script sai ở 13 dòng).
3. Cân nhắc MAJOR #2 khi có đợt generate comprehensive tiếp theo cho module khác — áp dụng đúng quy ước "1 TC/partition" của `techniques.md`, hoặc chính thức hóa cơ chế "gộp có credit" bằng cách cập nhật `coverage-matrix-template.md`.
4. File hiện KHÔNG được consolidate vào TC-MASTER (đúng thiết kế, theo MEMORY §9) — nếu sau này quyết định đưa vào TC-MASTER, cần fix 2 MAJOR trước khi `/generate-tc --consolidate`.
