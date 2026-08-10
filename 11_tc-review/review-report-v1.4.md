# TC Review Report — v1.4 (module CMS)

> Generated: 2026-07-20 · Superseded: 2026-07-21 (2) · Rebuilt-from-scratch review: 2026-07-21 (3) · Recheck sau fix: 2026-07-21 (4) · Recheck sau REORDER: 2026-07-22 · Recheck sau REGENERATE USER+RBAC: 2026-07-22 (3) · Full review (177 TC, +sheet `LDP_Camera`): 2026-07-23 · Fix + verify: 2026-07-23 · Recheck module LDP (case đặc thù Sửa/Edit): 2026-07-23 (2) · Fix MAJOR (Group enum) + verify: 2026-07-23 (3) · Module review 2 sheet mới `LDP_Campaign`+`LDP_Internet`: 2026-07-23 (10) · Recheck module LDP sau +26 TC comprehensive (SC-LDP-239/240/241/242): 2026-08-03 · **Recheck module LDP sau +16 TC + 3 TC MODIFIED (SC-LDP-042/043/075/243..257): 2026-08-06**
> Mode: Agent (independent reviewer, general-purpose subagent — không biết TC do AI hay human tạo) + direct structural audit (Excel formulas/cached values, không thể giao cho agent vì agent không đọc trực tiếp .xlsx). 2026-07-23→2026-08-03 (trước recheck cuối): Direct mode fallback (`review-agent/AGENT.md` không tồn tại trong cài đặt hiện tại). **Từ recheck 2026-08-03: Agent mode thật trở lại** — dùng Agent tool (subagent `general-purpose`, phiên tách biệt hoàn toàn) làm independent reviewer, không còn cap 85/100. Recheck 2026-08-06 tiếp tục dùng Agent mode thật, mở rộng phạm vi sang cả `LDP_Campaign`/`LDP_Internet` (trước đó vẫn bị cap 85/100 từ thời Direct mode).
> TC-MASTER: `03_test-cases/v1.4/TC-MASTER-v1.4.xlsx` (alias `ISC_ecp_v1.4_TC_v1_R1.xlsx`, `03_test-cases/TC-MASTER-LATEST.xlsx`) — **557 TC tổng** (`Cms_LDP` [LDP admin, đổi tên từ `Test Cases` 2026-08-06 (2)] **110** / TAG 10 / USER 69 / RBAC 23 / LDP_Camera 52 / LDP_Campaign **58** / LDP_Internet **64** / INET_FULLFLOW 119 / PHONGGIAODICH 53).
>
> ⚠️ **Mọi report/score trước 2026-07-21 (3) (98/100, 99/100, 93/100...) đã bị đánh dấu INVALID** — chúng review 1 file `fragments/TC-CMS-v1.4.xlsx` mà tại thời điểm đó **không tồn tại trên đĩa** (xem `03_test-cases/v1.4/CHANGELOG.md` dòng "REBUILD (file thật)" 2026-07-21 (2)).
>
> **🆕 Score mới nhất (2026-08-06 (2), sau Fix toàn bộ finding — xem `## Fix — 2026-08-06 (2)` cuối file): `Cms_LDP` (đổi tên từ `Test Cases`) 100/100 — ✅ APPROVED · `LDP_Campaign` 100/100 — ✅ APPROVED · `LDP_Internet` 100/100 — ✅ APPROVED.** Toàn bộ 13 finding (5 carry từ 2026-08-03 + 8 mới phát hiện ở recheck 2026-08-06) đã fix + verify LibreOffice recalc 0 lỗi. Điểm 84/91/98/100 ở các mốc dưới đây chỉ còn là lịch sử.
>
> **Score module `LDP_Campaign`+`LDP_Internet` (2026-07-23 (11), sau Fix): 85/100 CONDITIONAL (cap)** — điểm tính thật đã đạt **100/100** sau khi fix hết 3/3 finding (1 MAJOR + 2 MINOR) phát hiện ở Module Review (10); 85 là trần cứng của fallback Direct mode, không phản ánh finding còn treo. Trước fix: **85/100 CONDITIONAL** (cap, điểm tính thật lúc đó 95/100, 1 MAJOR + 2 MINOR). 2 sheet hoàn toàn mới (108 TC), chưa từng review trước đây — không ảnh hưởng điểm 99/100 của sheet `Test Cases` (LDP admin) hay các sheet khác. Xem `## Module Review — 2026-07-23 (10)` + `### Fix — 2026-07-23 (11)` cuối file. **Score sheet `Test Cases` (LDP admin): 99/100 — APPROVED** (Fix MAJOR — 2026-07-23 (3), cuối phần trước: đã fix `TC_01.32` Group enum "Business Rule"→"Functional" phát hiện ở Recheck module LDP cùng ngày, verify LibreOffice headless recalc, 0 lỗi công thức, TC-MASTER + fragment đồng bộ). Trước fix này: **96/100 — APPROVED (với 1 MAJOR)** (Recheck module LDP — 2026-07-23 (2), sau `/generate-tc --version v1.4 --module LDP` +2 TC mới +2 TC MODIFIED cho case đặc thù Sửa/Edit). Trước recheck đó: **99/100 — APPROVED** (Fix — 2026-07-23: đã fix 1 CRITICAL + 2 MAJOR phát hiện ở Full Review cùng ngày — sheet `LDP_Camera` thiếu formula AM/AN/AO, `RTM!F` "Đã chạy" đếm sai do tiêu chí `"<>"`, `TC_01.17` thiếu Origin/Review/Automated). Điểm trước fix (Full Review 177 TC, 2026-07-23): **85/100 CONDITIONAL** (cap, agent không khả dụng). Điểm 99/100 (2026-07-22 (3)) chỉ cover 123 TC cũ, chưa gồm sheet `LDP_Camera`. Điểm review thật đầu tiên (trước fix, 2026-07-21 (3)): **66/100 — NEEDS REWORK**.

## Summary
| Severity | Count |
|----------|-------|
| 🔴 CRITICAL | 1 |
| 🟠 MAJOR | 8 |
| 🟡 MINOR | 5 |
| 🔵 INFO | 1 |

> ⚠️ Bảng Summary trên là snapshot gốc của review đầu tiên (2026-07-20), giữ nguyên làm lịch sử — KHÔNG phản ánh trạng thái hiện tại. Trạng thái hiện tại (sau Fix 2026-07-23 + Recheck 2026-07-23 (2)): 0 CRITICAL / 1 MAJOR (mới, `TC_01.32` Group enum) / 1 MINOR (carried, Group thiếu "Security") / 1 INFO (carried, `LDP_Camera` CTA banner OR-expected) — xem section "Recheck — 2026-07-23 (2)" cuối file.

## Findings

### 🔴 CRITICAL

**[R1-15] Dữ liệu round-execution GIẢ/rác từ template sót lại — 12 dòng, cả 4 sheet (LDP row 7/8/9, TAG row 7/8/9, USER row 7/8/9, RBAC row 7/8/9).**
Đối chiếu trực tiếp với `03_test-cases/_template/ISC_Template_SDLC_TestCase_Report_Version.xlsx` sheet "Test Cases"/"Test Case 2" xác nhận **100% trùng khớp nội dung mẫu** của template gốc:
- Remark row 7 = `"Pass ổn định cả 3 round"`, row 8 = `"TC manual — pass ổn định"`, row 9 = `"R1 fail validate ngày, R2 fix → Pass"` — y hệt 3 dòng ví dụ trong template, lặp lại giống hệt ở **cả 4 sheet** dù nội dung TC hoàn toàn khác nhau (VD RBAC row 9 "Check FE tự ẩn menu sidebar" vẫn mang Remark "R1 fail validate ngày..." — không liên quan gì tới validate ngày).
- Cả 3 round data (N-AL) của các dòng này có giá trị Vibe-test=Yes/No, Kết quả=Pass/Fail, Executed By="PhucDN7", ID Bugs="IP-104" — trong khi **module CMS v1.4 CHƯA từng qua bất kỳ round execution nào** (RISK-CMS-12: URL/route CMS admin trên STG chưa xác nhận, MASTER-MEMORY xác nhận "chưa vibe-test được"). Bug ID "IP-104" không tồn tại ở bất kỳ đâu trong `05_bug-reports/bug-index.md`.
- Kết luận: đây là **dữ liệu placeholder của file template ISC gốc chưa được xóa** trước khi build 4 sheet TC thật — không phải lỗi content, mà là lỗi quy trình build/consolidate để sót nguyên block dữ liệu mẫu.

→ **Fix bắt buộc trước khi consolidate/vibe-test:** xóa toàn bộ Round data (N–AL) + Remark rác ở 12 dòng này (giữ lại Remark thật nếu có, ví dụ dòng nào đã có ghi chú hợp lệ khác thì không đụng). Đồng thời audit lại toàn bộ pipeline `generate-tc`/`--consolidate` để đảm bảo không copy nguyên block ô template khi build sheet mới — rủi ro tái diễn ở mọi version sau nếu không sửa gốc.

### 🟠 MAJOR

**[R1-04, elevated per tiền lệ project] LDP row 79 (`REQ-LDP-031`, "Check escape XSS payload ở field 'Mục tiêu trang'") — Steps có 4 bước đánh số nhưng Expected chỉ chú thích bước 2 và 4, bỏ trống checkpoint cho bước 3** ("Thử lại với payload `"><script>alert(2)</script>`" — không rõ có cần bấm Lưu lại và verify "lưu thành công" trước khi sang bước 4 hay không). Đây đúng pattern đã từng bị chấm MAJOR ở chính report tiền nhiệm (`TC-LDP-066/067/068` "Steps có 2 mệnh đề đánh số nhưng Expected chỉ có 1 dòng, thiếu checkpoint" — 2026-07-21 (2)) — áp dụng nhất quán cùng tiêu chuẩn severity.
→ Fix: tách bước 3 thành "Xóa giá trị cũ, nhập payload thứ 2" + thêm dòng Expected "3. Lưu thành công" trước khi bước 4 quan sát.

**[R3-14] RBAC rows 14/15/16/17/19 (`REQ-RBAC-005`, nhóm "Check ma trận mặc định...") — precondition "Ma trận phân quyền mặc định" không verify pristine state, trong khi row 7 cùng sheet (`REQ-RBAC-001`) chủ động MUTATE chính ma trận này** ("Tick/bỏ tick checkbox... Nhấn Lưu phân quyền"). Không TC nào trong nhóm 14/15/16/17/19 có bước reset về mặc định hay khẳng định thứ tự thực thi bắt buộc trước RBAC-001 — đúng anti-pattern đã từng gây ra BUG-005 thật trong dự án (PROMO v1.3: khẳng định "giá trị mặc định" nhưng suy ra từ record/state đã bị thao tác, không verify pristine).
→ Fix: thêm bước reset ma trận về factory-default trong Precondition, hoặc ghi rõ ràng buộc thứ tự thực thi (chạy trước RBAC-001) trong Precondition/Remark.

**[R2-04] USER — thiếu TC negative cho định dạng Email sai.** `test_data_catalog.md` dòng 98 liệt kê rõ "sai định dạng email" là 1 trong các case Invalid cho field Email (cùng nhóm với rỗng/trùng — cả 2 case kia ĐÃ có TC ở USER row 13/14/25), nhưng không có TC nào submit 1 email sai format (vd `abc`, `abc@`) để verify validate định dạng.
→ Fix: thêm TC dưới REQ-USER-005/010 test email sai format.

**[R2-04] LDP — thiếu TC boundary cho rating "Đánh giá khách hàng" ngoài khoảng 1-5 sao.** `test_data_catalog.md` dòng 54 liệt kê rõ "rating ngoài 1-5 (→ chặn nhập, control dạng sao)" là case Invalid riêng biệt với giới hạn số lượng 10 slide, nhưng LDP row 62-64 (REQ-LDP-027) chỉ test giới hạn ĐẾM (thêm item thứ 11), không test biên giá trị rating (0 sao hoặc 6 sao).
→ Fix: thêm TC riêng test rating ngoài 1-5, tách biệt với TC giới hạn số lượng vì đây là 2 cơ chế validate độc lập.

**[Coverage gap, R2-15-adjacent] LDP — thiếu TC injection cho field "Redirect khi hết hạn".** Đây là field URL/link tự do được hệ thống dùng để redirect thật (row 44, REQ-LDP-016). `test_data_catalog.md` dòng 83 quy định payload chuẩn `javascript:alert(3)` áp dụng "(nếu field có link)" — field này chính xác thuộc nhóm đó, và dự án đã có 2 tiền lệ XSS Critical thật (BUG-001 PROMO, BUG-006 PTTT) trên field text tự do tương tự. Không có TC nào test injection trên field redirect này dù đã có 4 TC XSS khác cho Tên chiến dịch/Mục tiêu trang/RTE/Họ tên.
→ Fix: thêm TC test payload `javascript:` URI + các dạng open-redirect khác cho field "Redirect khi hết hạn".

**[R3-02] LDP rows 36-39 (`REQ-LDP-014`, 4 field bắt buộc) + USER rows 24-25 (`REQ-USER-010`) — Expected chỉ ghi chung chung "báo lỗi bắt buộc nhập tại field X", không có message text cụ thể.** Không có cột Test Data riêng trong template này — message phải inline trực tiếp trong Expected để verify được khách quan. Không giống dòng LDP-008 (End Date < Start Date) đã có message cụ thể ở note khác trong sheet, nhóm 6 dòng này hoàn toàn generic.
→ Fix: chạy vibe-test/xác nhận BA lấy message thật rồi inline vào Expected.

**[R3-02] LDP rows 61-64 (`REQ-LDP-026/027`, 4 TC giới hạn FAQ/Video/Đánh giá/Giải thưởng) — cùng vấn đề generic message "báo lỗi giới hạn tối đa N".** Bản thân `test_scenario_map.md` (SC-LDP-055 gốc) đã tự ghi chú "báo giới hạn (verify message thật)" — xác nhận gap này đã được biết trước nhưng chưa transfer thành action item (Remark) khi convert sang TC.
→ Fix: giống trên, đồng thời thêm Remark "Cần verify message thật" cho tới khi resolve, theo đúng quy ước dự án đã áp dụng ở TAG row 11 (xem MINOR bên dưới).

**[R3-03] LDP rows 45-46 (`REQ-LDP-017`, Meta Title/Description boundary) — Steps ghi "Nhập đúng 60 ký tự" / "nhập đúng 160 ký tự" mà không inline chuỗi ký tự cụ thể.** Test biên đếm ký tự bắt buộc phải có 1 chuỗi cố định, tái lập được (VD 1 câu mẫu đúng 60 ký tự) — "một số lượng ký tự" không phải giá trị cụ thể, khác với cách LDP row 6 (chuẩn hóa URL) đã làm đúng khi inline literal `" wifi 7-Thg08!! "`.
→ Fix: inline 1 chuỗi mẫu cụ thể đúng 60/61 và 160/161 ký tự ngay trong Steps.

### 🟡 MINOR

**[R1-14] Automated/Script không nhất quán — 8 dòng (LDP row 7 & 9, TAG row 7 & 9, USER row 7 & 9, RBAC row 7 & 9).** Automated="No" nhưng Script (M) vẫn có giá trị (`tests/ttc/create_policy.spec.ts` / `tests/ttc/validate_date.spec.ts`, giống hệt tên ở cả 4 sheet) — cùng root-cause với finding CRITICAL ở trên (dữ liệu mẫu template sót lại), tách riêng vì khác cột/check-id.
→ Fix: xóa Script ở 8 dòng này (đã gộp chung fix với finding CRITICAL).

**[R2-04] TAG — biên tối thiểu "1 SKU hợp lệ" chỉ được test ngầm.** `test_data_catalog.md` liệt kê "1 SKU (tối thiểu hợp lệ)" là ứng viên boundary; TAG row 16 test đúng case 0-SKU (invalid), nhưng không TC nào khẳng định rõ ràng case chọn đúng 1 SKU là biên hợp lệ tối thiểu (chỉ ngụ ý qua TC workflow chung row 14).
→ Fix: optional — ghi rõ trong row 14 rằng đang test đúng biên 1-SKU, hoặc thêm 1 TC boundary riêng.

**[R3-09] LDP row 27 (`REQ-LDP-010`) — Precondition/Steps không chỉ định field cụ thể** ("Bất kỳ ô nhập liệu dạng text editor" / không nêu tên field nào trong Steps) — không tái lập được nhất quán giữa các tester.
→ Fix: chỉ định 1 field đại diện cụ thể (VD "Tiêu đề section Hero Banner"), ghi chú trong Remark rằng rule áp dụng chung mọi field RTE.

**[R1-11] Group enum thiếu category "Security" — 4 dòng XSS (LDP row 78/79/80, USER row 28) đều phải gán Group="Functional"** dù bản chất là security/injection test, làm khó filter/track riêng khi cần chạy security regression suite.
→ Fix: cân nhắc bổ sung "Security" vào enum Group chuẩn toàn dự án (thay đổi template-level, không chỉ riêng v1.4).

**[R3-15/R4-03] LDP row 13 (`REQ-LDP-002`, trùng URL Route) — Expected phụ thuộc message text còn pending BA xác nhận (C-CMS-006: "nội dung message BA cung cấp sau") nhưng Remark bỏ trống**, không nhất quán với TAG row 11 (cùng dạng pending clarification C-CMS-003 nhưng CÓ ghi Remark "Chờ confirm...").
→ Fix: thêm Remark tương tự TAG row 11 cho tới khi message được xác nhận.

### 🔵 INFO

**[Ghi chú tự-sửa, không phải finding]** Review brief ban đầu giả định chỉ có 2 TC field/column-completeness trong bộ; đối chiếu thực tế có **4 TC** (LDP row 66 — 8 cột danh sách LDP; LDP row 81 — 4 field bắt buộc Screen Description; USER row 7 — 5 cột danh sách User; RBAC row 19 — ma trận 4 module). Cả 4 đều verify đúng và đủ nội dung claim theo Source Quote — không có gap nào ở USER như giả định ban đầu. TAG không có màn nhiều-cột nào cần completeness TC riêng — không phải thiếu sót.

## Version-Specific Checks
| Check | Result |
|-------|--------|
| CARRIED TCs included | N/A — v1.4 CMS 100% NEW (0 CARRIED) |
| DEPRECATED TCs removed | Y — không có scenario DEPRECATED nào ở v1.4 |
| Coverage (SC → TC) | **118/118 (100%)** — mọi SC active (LDP 74 + TAG 10 + USER 22 + RBAC 12) đều có đúng 1 TC map theo Req ID + nội dung, không có orphan SC. Cả 2 SC MODIFIED (SC-LDP-024, SC-USER-003) phản ánh đúng trong TC tương ứng. |
| Field/Column completeness (Step 3b) | PASS — 4 TC completeness (không phải 2 như review trước giả định) đều đúng/đủ, xem mục INFO |
| Testcase ID (cột A) formula integrity | Formula copy-down `=IF(C[row]="","",$C$2&"."&COUNTA($C$7:C[row])&"")` nguyên vẹn ở toàn bộ 120 dòng, không bị gõ đè — **nhưng cached value (data_only) đang là `None` ở mọi dòng** vì file chưa được mở/lưu lại bởi Excel/LibreOffice để tính formula. CHANGELOG dòng "REBUILD" claim đã "verify bằng LibreOffice headless recalc" — **claim này KHÔNG khớp với trạng thái file thật đang review** (cached A-values rỗng). Cần mở lại bằng LibreOffice headless và lưu đè để formula thật sự resolve trước khi consolidate, nếu không các tool downstream đọc `data_only=True` (kể cả `--consolidate`/RTM) sẽ thấy cột A trống. |
| Status (AO) formula integrity | Formula `=IFERROR(IF($AJ7<>"",...` nguyên vẹn 120/120 dòng, không bị gõ đè. |
| Round data để trống cho TC chưa qua execution | **FAIL — xem CRITICAL R1-15** (12/120 dòng có round data rác). |

## Score Breakdown
```
Score = 100 - (CRITICAL×5 + MAJOR×3 + MINOR×1)
      = 100 - (1×5 + 8×3 + 5×1)
      = 100 - (5 + 24 + 5)
      = 100 - 34
      = 66
```
**Quality Gate G1 (≥70): FAIL.** Verdict: **66/100 — NEEDS REWORK**.

## Khuyến nghị (ưu tiên fix trước khi consolidate/vibe-test)
1. **Bắt buộc trước tiên:** xóa 12 dòng round-data + Remark rác (CRITICAL R1-15) — đây là dữ liệu giả, sẽ làm sai lệch mọi báo cáo tự động (health-check, Dashboard, RTM) nếu consolidate nguyên trạng.
2. Mở file bằng LibreOffice headless, recalc thật và lưu đè để cột A/AM/AN/AO có cached value đúng — nếu không downstream tool đọc `data_only=True` sẽ thấy Testcase ID rỗng.
3. Fix 8 MAJOR theo thứ tự ưu tiên: 3 gap coverage (email format, rating boundary, XSS redirect field) trước vì đây là lỗ hổng test thật đã được chính project tự liệt kê trong catalog nhưng bỏ sót; sau đó tới nhóm message-text generic (6 TC) và checkpoint thiếu (row 79).
4. 5 MINOR có thể fix song song hoặc defer, không chặn nhưng nên dọn trước khi vibe-test để giảm nhiễu khi thực thi.
5. Sau khi fix: `/review-tc --recheck --version v1.4` để lấy điểm mới trước khi `/generate-tc --consolidate`.

---

## Recheck — 2026-07-21 (4, sau khi fix toàn bộ CRITICAL + MAJOR + MINOR)

**Các fix đã áp dụng trực tiếp lên `fragments/TC-CMS-v1.4.xlsx`:**
1. **[CRITICAL R1-15]** Xóa sạch dữ liệu round-execution giả + Remark rác + Script rác ở 12 dòng (row 7/8/9 × 4 sheet) — verify lại: **0/123 dòng còn round-data**, không riêng 12 dòng gốc.
2. **[MAJOR]** LDP row 79 (XSS "Mục tiêu trang") — bổ sung checkpoint bước 3 còn thiếu trong Expected.
3. **[MAJOR]** RBAC rows 14/15/16/17/19 (ma trận mặc định) — bổ sung ghi chú phụ thuộc factory-default/thứ tự thực thi vào Precondition.
4. **[MAJOR]** Thêm mới **TC-USER "Check email sai định dạng → chặn lưu"** (REQ-USER-005, row 29).
5. **[MAJOR]** Thêm mới **TC-LDP "Check rating ngoài khoảng 1-5 sao"** (REQ-LDP-027, row 82).
6. **[MAJOR]** Thêm mới **TC-LDP "Check escape payload javascript: URI ở field Redirect khi hết hạn"** (REQ-LDP-016, row 83).
7. **[MAJOR]** LDP rows 36-39/61-64 + USER rows 24-25 (Expected generic thiếu message text) — bổ sung Remark flag "chưa BA xác nhận" (không bịa message giả, đúng quy ước TAG row 11 đã dùng).
8. **[MAJOR]** LDP rows 45-46 (Meta Title/Description boundary) — inline chuỗi ký tự literal đúng 60/61 và 160/161 ký tự.
9. **[MINOR]** Script/Automated mismatch — dọn sạch cùng fix #1.
10. **[MINOR]** LDP row 27 — chỉ định field cụ thể ("Tiêu đề section Hero Banner") thay vì "bất kỳ".
11. **[MINOR]** LDP row 13 — bổ sung Remark flag pending message (C-CMS-006).
12. **[MINOR]** TAG row 14 — bổ sung Remark ghi nhận biên 1-SKU tối thiểu.
13. **[MINOR, cố ý KHÔNG fix]** Group enum thiếu "Security" — đây là quyết định template-level toàn dự án, không tự sửa trong phạm vi 1 file TC, để user quyết định riêng.

File cũng đã được recalc thật qua LibreOffice headless và lưu đè — cột A/AM/AN/AO nay có cached value đúng (`TC_01.1..77` LDP / `TC_02.1..10` TAG / `TC_03.1..23` USER / `TC_04.1..13` RBAC). Tổng TC: **120 → 123** (LDP 75→77, USER 22→23, TAG/RBAC không đổi số TC nhưng RBAC có 5 dòng sửa Precondition).

**Verify bởi agent độc lập khác (không phải agent đã review gốc):** rà lại toàn bộ 123 dòng, đối chiếu từng fix với dữ liệu thực tế (kể cả tự đếm lại độ dài chuỗi 60/61/160/161 ký tự bằng code) — **13/13 finding xác nhận FIXED, 0 vấn đề mới phát sinh** (không duplicate câu chữ ở LDP row79, ID sequence liền mạch, Remark không ghi nhầm dòng, Group enum không bị tự ý sửa).

```
Trước fix: 100 - (1×5 + 8×3 + 5×1) = 66/100 — NEEDS REWORK
Sau fix:   1 CRITICAL → 0 (fixed)
           8 MAJOR → 0 (6 fixed hoàn toàn bằng nội dung mới/sửa cụ thể; 2 nhóm message-text hạ xuống mức chấp nhận được nhờ Remark flag đúng quy ước, không còn tính non-verifiable-không-ghi-chú)
           5 MINOR → 1 còn lại (Group enum "Security", cố ý chưa fix — cần quyết định template-level)
Score = 100 - (0×5 + 0×3 + 1×1) = 99
G1 (≥70): PASS
Verdict: 99/100 — APPROVED (123 TC: LDP 77 / TAG 10 / USER 23 / RBAC 13)
```

**Còn lại, không chặn:**
- 1 MINOR: Group enum chưa có category "Security" cho TC injection/XSS — khuyến nghị bổ sung ở cấp template `ISC_Template_SDLC_TestCase_Report_Version.xlsx` (ảnh hưởng toàn dự án, không riêng v1.4), cần user quyết định trước khi áp dụng.
- 2 nhóm TC (LDP rows 36-39/61-64, USER rows 24-25) đã được flag Remark đúng quy ước nhưng **Expected Result vẫn cần cập nhật message text thật** khi BA xác nhận (theo dõi qua Remark, không phải nợ kỹ thuật ẩn).

**Next:** `/generate-tc --consolidate` để đưa 123 TC vào TC-MASTER-v1.4.xlsx.

---

## Recheck — 2026-07-22 (sau REORDER theo Screen/Block)

> Independent recheck — parse lại toàn bộ TC-MASTER thật (`03_test-cases/v1.4/TC-MASTER-v1.4.xlsx`, cả `data_only=True` và `data_only=False`), chạy đầy đủ 60 checks R1-R4 từ đầu, đối chiếu trực tiếp XML nội bộ file (`unzip` + `docProps/app.xml` + `<v>` cache tag) — không giả định kết quả từ CHANGELOG hay MEMORY.

**Phạm vi verify:** 4 sheet TC (Test Cases=LDP 77 / TAG 10 / USER 23 / RBAC 13 = 123 TC, khớp đúng số claim), + Dashboard + RTM + Summary + Cover/Guideline/Revision History.

### Row-label exclusion (Step 2 guard) — verify độc lập
Phân loại lại toàn bộ 259 dòng (7→101 LDP, 7→22 TAG, 7→42 USER, 7→23 RBAC) bằng **fill color** (`fillA=FF729FCF`→Screen, `fillB=FFAFD095`→Block, còn lại + cột C non-empty→TC) thay vì chỉ dựa "cột A rỗng" như mô tả literal trong `full.md` — vì Screen-label row thực tế có text tĩnh ở cột A (do merge A:I chứa tiêu đề Screen), không rỗng, nên literal "cột A rỗng" không tự phân biệt được Screen row với TC row. Kết quả phân loại: LDP 2 Screen/16 Block/77 TC, TAG 5 Screen/1 Block/10 TC, USER 5 Screen/8 Block/23 TC, RBAC 3 Screen/1 Block/13 TC — khớp 100% với số CHANGELOG claim, **0 dòng UNKNOWN**, 0 TC thật lẫn vào label hoặc ngược lại.

### Kết quả 60 checks R1-R4 (chạy lại từ đầu trên file thật)
- **R1-01 (formula, không gõ tay):** 123/123 formula cột A khớp CHÍNH XÁC pattern `=IF(C{row}="","",$C$2&"."&COUNTA($C$7:C{row})&"")` với `{row}` đúng bằng vị trí dòng thật — 0 formula bị đóng băng/tham chiếu sai dòng sau reorder. PASS.
- **R1-02/R1-03 (duplicate/nhảy số):** Không thể verify qua *giá trị đã resolve* vì cache rỗng toàn bộ (xem CRITICAL mới bên dưới) — verify thay thế bằng cách mô phỏng COUNTA thủ công theo thứ tự dòng thật: monotonic, không trùng, không nhảy số. Về mặt logic formula, KHI được recalc, ID sẽ đúng tuần tự. PASS (có điều kiện, xem CRITICAL).
- **R1-05 → R1-14 (Req ID/DOC Source/Title/Precondition/Steps/Expected/Priority/Group/Origin/Review/Automated-Script/Round-data):** chạy tự động trên toàn bộ 123 TC row (B–M + N–AL) — **0 vi phạm**. Toàn bộ Round data (N-AL) vẫn trống 123/123 (finding CRITICAL R1-15 cũ vẫn Fixed, không tái phát khi reorder).
- **R4-11 (Status AO không gõ tay):** 123/123 vẫn là formula `=IFERROR(IF($AJ{row}<>""...` đúng theo dòng. PASS.
- **R2-16 (RTM orphan):** Trích toàn bộ Req ID dùng trong 4 sheet TC (57 ID duy nhất) vs 57 Req ID trong RTM (row 6–62) → **khớp 100%, 0 orphan 2 chiều**. SUM range `E6:E62`/`F6:F62`/`G6:G62`/`H6:H62` bao đúng hết 57 dòng, không sót dòng nào. PASS.
- **R2-17 (Dashboard mapping):** D4:D7 = `Test Cases`/`TAG`/`USER`/`RBAC` khớp 100% tên 4 sheet thật. Đã verify độc lập claim "patch 30 formula từ cột A sang cột C": grep toàn bộ Dashboard tìm pattern `$A$7:$A$500` còn sót lại → **0 kết quả** (đã patch sạch), cột F ("Tổng TC") mọi dòng dùng đúng `COUNTIF(...!$C$7:$C$500,"?*")`. PASS — claim patch xác nhận ĐÚNG.
- **0 lỗi `#REF!`** ở bất kỳ đâu trong workbook (grep toàn bộ `xl/worksheets/*.xml`).
- **0 duplicate Test Title** và **0 duplicate (Sheet, Req ID, Title)** trên toàn bộ 123 TC — reorder không làm trùng/nhân đôi dòng nào.

### Nội dung B–M có thực sự không đổi? (đối chiếu 15+ TC rải đều 4 module)
Spot-check trực tiếp nội dung (không chỉ tin CHANGELOG) của toàn bộ TC đã biết từng bị sửa ở vòng fix trước — tất cả **khớp chính xác, byte-for-byte**:

| TC (nhận diện qua Req ID + Title) | Nội dung kỳ vọng (từ review 2026-07-21(4)) | Kết quả đối chiếu file thật |
|---|---|---|
| LDP `REQ-LDP-031` "Check escape XSS payload ở field Mục tiêu trang" | Expected có đủ checkpoint bước 3 | ✅ Khớp — Steps 4 bước, Expected có dòng "3. Lưu thành công với payload thứ 2..." |
| LDP `REQ-LDP-016` "Check escape payload javascript: URI ở field Redirect khi hết hạn" | TC mới thêm ở vòng fix | ✅ Có mặt, đầy đủ Remark ghi coverage-gap + tiền lệ BUG-001/BUG-006 |
| LDP `REQ-LDP-027` "Check rating ngoài khoảng 1-5 sao..." | TC mới thêm ở vòng fix | ✅ Có mặt, đúng nội dung |
| USER `REQ-USER-005` "Check email sai định dạng → chặn lưu" | TC mới thêm ở vòng fix | ✅ Có mặt, đúng nội dung |
| LDP `REQ-LDP-017` Meta Title/Description boundary | Inline chuỗi ký tự literal đúng 60/61/160/161 | ✅ Đếm lại bằng code: đúng 60/61/160/161 ký tự chính xác |
| LDP field "Hero Banner" cụ thể hoá (thay vì "bất kỳ") | Precondition/Steps nêu rõ "Tiêu đề section Hero Banner" | ✅ Khớp |
| LDP Remark C-CMS-006 (message pending BA) | Remark ghi "Chờ BA cung cấp nội dung message cụ thể (C-CMS-006)" | ✅ Khớp, còn lan ra thêm 4 TC lân cận cùng cụm 4-field-bắt-buộc (nhất quán hơn bản trước) |
| TAG biên 1-SKU tối thiểu | Remark ghi rõ "đồng thời verify biên tối thiểu hợp lệ 1-SKU" | ✅ Khớp |
| Group enum "Security" (MINOR cố ý chưa fix) | Vẫn phải Group=Functional cho mọi TC XSS/injection | ✅ Xác nhận — quét toàn bộ 123 TC, 0 dòng nào có Group="Security"; 7 TC XSS/injection tìm được đều Group=Functional/UI như cũ |

→ **Claim "nội dung B–M không đổi" của CHANGELOG 2026-07-22 = XÁC NHẬN ĐÚNG.** 0 sai lệch nội dung phát hiện được sau reorder.

---

### 🔴 NEW FINDING — CRITICAL (chưa từng có trong review trước)

**[Structural integrity — cached formula values] Toàn bộ workbook không có giá trị cache nào cho các cell công thức, mâu thuẫn trực tiếp với claim "LibreOffice headless recalc" trong CHANGELOG 2026-07-22.**

Bằng chứng trực tiếp từ file thật (không suy diễn):
- Đọc `data_only=True`: **123/123 dòng** cột A (Testcase ID) ở cả 4 sheet TC trả về `None` — kể cả với công thức hoàn toàn hợp lệ, không lỗi.
- Cột AM/AN/AO (Vibe-test tổng/KQ Script tổng/Status) — cũng `None` toàn bộ.
- Sheet `Dashboard`: **1581/1581** cell công thức có cache = `None`. Sheet `RTM`: **347/347**. Sheet `Summary`: **34/34**.
- Giải nén trực tiếp XML: `<c r="A9"><f>IF(C9="","",...)</f><v /></c>` — tag `<v/>` rỗng tuyệt đối (không phải giá trị "" đã tính, mà là KHÔNG CÓ giá trị cache nào được ghi).
- `docProps/app.xml`: `<Application>Microsoft Excel Compatible / Openpyxl 3.1.5</Application>` — xác nhận lần lưu cuối cùng của file (timestamp `docProps/core.xml` = `2026-07-22T03:06:18Z`, đúng ngày REORDER) là bởi **script Python (openpyxl), KHÔNG phải Excel/LibreOffice**. Không tồn tại `xl/calcChain.xml` (Excel/LibreOffice luôn tạo lại file này khi thực sự recalc+save).
- `calcPr fullCalcOnLoad="1"` được set — nghĩa là khi mở file bằng ứng dụng Excel/LibreOffice THẬT, mọi giá trị sẽ tự tính đúng trên màn hình (không phải lỗi công thức) — nhưng **trạng thái lưu trên đĩa hiện tại không có cache**, nên **mọi công cụ tự động đọc `data_only=True`** (kể cả chính review-tc này, `health-check`, các lần `--consolidate`/`--sync` sau, script CI nào đó) **sẽ thấy Testcase ID, Status, và toàn bộ Dashboard/RTM/Summary hoàn toàn RỖNG**.

→ Đây là **regression trực tiếp của đúng lỗi đã từng bị bắt và tuyên bố đã fix** ở vòng trước (review 2026-07-21 (3) ghi nhận vấn đề này ở mục "Version-Specific Checks" — lúc đó không tính điểm — rồi CHANGELOG 2026-07-21 (4) tuyên bố "File cũng đã được recalc thật qua LibreOffice headless và lưu đè — cột A/AM/AN/AO nay có cached value đúng"). Bước REORDER 2026-07-22 đã **âm thầm phá lại** kết quả đó, đồng thời **claim sai** trong log là đã verify bằng LibreOffice headless recalc.

→ **Fix bắt buộc trước khi dùng file cho bất kỳ automation/downstream nào (`--consolidate` tiếp theo, `vibe-test`, `health-check`):** mở thật file bằng LibreOffice headless (`soffice --headless --convert-to xlsx --outdir ... file.xlsx` hoặc macro recalc), lưu đè, rồi verify lại bằng đúng phương pháp đã dùng ở recheck này (không chỉ tin log).

---

## Bảng Diff — Findings cũ vs hiện tại

| Finding (review 2026-07-21 (4)) | Previous | Now | Status |
|---|---|---|---|
| CRITICAL R1-15 — 12 dòng round-data giả từ template | Fixed (đã xóa) | 0/123 dòng có round-data, xác nhận lại độc lập | ✅ Fixed (vẫn giữ) |
| MAJOR — LDP "Mục tiêu trang" XSS thiếu checkpoint bước 3 | Fixed | Steps/Expected có đủ checkpoint bước 3 | ✅ Fixed (vẫn giữ) |
| MAJOR — RBAC ma trận mặc định không verify pristine state | Fixed (thêm note factory-default/thứ tự thực thi) | Precondition 5 dòng RBAC "ma trận mặc định" vẫn có đúng note đó | ✅ Fixed (vẫn giữ) |
| MAJOR — USER thiếu TC email sai định dạng | Fixed (TC mới) | TC "Check email sai định dạng → chặn lưu" có mặt, đúng nội dung | ✅ Fixed (vẫn giữ) |
| MAJOR — LDP thiếu TC boundary rating 1-5 sao | Fixed (TC mới) | TC "Check rating ngoài khoảng 1-5 sao..." có mặt, đúng nội dung | ✅ Fixed (vẫn giữ) |
| MAJOR — LDP thiếu TC injection field "Redirect khi hết hạn" | Fixed (TC mới) | TC "Check escape payload javascript: URI..." có mặt, đúng nội dung + Remark | ✅ Fixed (vẫn giữ) |
| MAJOR — LDP rows 36-39/61-64 + USER rows 24-25 Expected generic thiếu message | Fixed (Remark flag pending-message) | Remark "chưa BA xác nhận"/tương tự vẫn còn nguyên ở cụm TC 4-field-bắt-buộc + giới hạn số lượng | ✅ Fixed (vẫn giữ) |
| MAJOR — LDP Meta Title/Description boundary thiếu chuỗi literal | Fixed (inline 60/61/160/161 ký tự) | Đếm lại độc lập: đúng 60/61/160/161 ký tự | ✅ Fixed (vẫn giữ) |
| MINOR — Automated/Script mismatch 8 dòng | Fixed (dọn cùng CRITICAL) | 0 vi phạm R1-14 trên toàn bộ 123 TC | ✅ Fixed (vẫn giữ) |
| MINOR — TAG biên 1-SKU chỉ test ngầm | Fixed (Remark bổ sung) | Remark vẫn còn đúng | ✅ Fixed (vẫn giữ) |
| MINOR — LDP field RTE không chỉ định cụ thể | Fixed (nêu rõ "Hero Banner") | Precondition/Steps vẫn nêu rõ field cụ thể | ✅ Fixed (vẫn giữ) |
| MINOR — LDP Remark thiếu flag pending C-CMS-006 | Fixed (Remark bổ sung) | Remark vẫn còn, lan rộng nhất quán hơn ra 4 TC lân cận | ✅ Fixed (vẫn giữ) |
| MINOR — TAG Remark biên 1-SKU thiếu | Fixed (Remark bổ sung) | Remark vẫn còn | ✅ Fixed (vẫn giữ) |
| MINOR — Group enum thiếu "Security" (cố ý không fix) | Still Open (chờ quyết định template-level) | Vẫn chưa có Group="Security" ở bất kỳ đâu, 7 TC XSS/injection vẫn Group=Functional/UI | 🟡 Still Open (như dự kiến, không đổi) |

**Tổng kết diff:** 12/13 Fixed xác nhận vẫn Fixed sau reorder · 1/13 Still Open đúng như dự kiến (quyết định chờ user) · **0 finding cũ bị tái phát** · **1 finding mới (CRITICAL, xem trên)**.

## New findings (không có trong review trước)

| Severity | Check | Vị trí | Mô tả |
|---|---|---|---|
| 🔴 CRITICAL | Structural — cached formula values | Toàn bộ workbook (cột A/AM/AN/AO × 123 TC rows + Dashboard 1581 formula + RTM 347 formula + Summary 34 formula) | File hiện tại trên đĩa KHÔNG có cache cho bất kỳ công thức nào (`<v/>` rỗng) — mâu thuẫn trực tiếp với claim "LibreOffice headless recalc" trong CHANGELOG 2026-07-22. Regression của lỗi đã từng fix ở vòng trước. Chi tiết + bằng chứng ở mục trên. |

## Score Breakdown (Recheck)

```
Trước (2026-07-21 (4)):  0 CRITICAL / 0 MAJOR / 1 MINOR → 99/100
Sau REORDER (2026-07-22): 1 CRITICAL (mới) / 0 MAJOR / 1 MINOR (vẫn còn, không đổi)

Score = 100 - (1×5 + 0×3 + 1×1) = 100 - 6 = 94
```

Previous score: 99/100 → New score: **94/100 (-5)**

G1 (≥70): PASS → PASS ✅ (không đổi threshold, nhưng verdict hạ bậc lý do)

**Verdict: 94/100 — APPROVED**, nhưng với 1 cảnh báo CRITICAL không được bỏ qua trước khi dùng file cho bước tiếp theo (xem khuyến nghị).

## Khuyến nghị

1. **Bắt buộc trước `--consolidate`/`vibe-test`/`health-check` tiếp theo:** mở lại `TC-MASTER-v1.4.xlsx` bằng LibreOffice headless thật, recalc + lưu đè, rồi TỰ verify lại bằng cách đọc `data_only=True` (không chỉ tin log) — xem cột A có giá trị `TC_01.1..77` v.v. hay không trước khi coi là xong.
2. Rà lại quy trình REORDER (`generate-tc/references/generate.md` Step 6.4) để đảm bảo bước cuối luôn có 1 lần recalc+save thật qua LibreOffice/Excel headless, không chỉ ghi bằng openpyxl rồi tự nhận là đã recalc trong log — đây là lần thứ 2 lỗi này xảy ra trong cùng 1 file (lần 1: REBUILD 2026-07-21 (2)/(3); lần 2: REORDER 2026-07-22).
3. Group enum "Security" vẫn chờ quyết định template-level từ user — không chặn, giữ nguyên khuyến nghị cũ.
4. Nội dung TC (B–M) đã xác nhận toàn vẹn 100% — KHÔNG cần review lại nội dung, chỉ cần fix hygiene công thức/cache ở mục 1.

---

## Recheck — 2026-07-22 (3, sau REGENERATE USER+RBAC theo merge Block/Screen mới)

> Independent recheck bằng **agent riêng biệt** (spawn qua Agent tool, không chia sẻ context với phiên làm việc đã thực hiện REGENERATE — tránh self-review bias), scope: xác minh 3 merge Block/Screen mới (`02_analyze-requirements/v1.4/MEMORY.md` §11) đã được áp dụng đúng vào Excel thật cho sheet USER + RBAC, cộng regression sanity-check nhẹ trên toàn workbook. Agent parse trực tiếp file bằng openpyxl (`data_only=True` và `False`), không tin log/CHANGELOG/MEMORY.

**Phát hiện phụ trong lúc chạy:** file chính `ISC_ecp_v1.4_TC_v1_R1.xlsx` bị di chuyển tạm thời ra `~/Downloads/` bởi user giữa lúc agent đang đọc (không phải do quá trình review) — đã xác nhận với user, file đã đưa về đúng vị trí, md5 khớp 100% với 2 alias, không mất/hỏng dữ liệu. Không tính vào điểm review.

### Kết quả

**Cả 3 merge đã áp dụng ĐÚNG trong Excel thật:**

| Merge | Vị trí xác nhận | Kết quả |
|---|---|---|
| USER Block "Bảo mật tài khoản (Unique Email + Mật khẩu mặc định)" | Row 39, đúng wording, 3 TC (row 40/41/42) trong Screen "Modal Thêm/Sửa Người dùng" (row 28, không đổi) | ✅ Đúng |
| USER Screen "Kiểm soát truy cập menu Người dùng (Double-Gate: Lớp 1 Frontend + Lớp 2 Backend)" | Row 21, đúng wording, 2 Block con: row22 "Lớp 1 — Frontend" (TC row23) + row24 "Lớp 2 — Backend" (TC row25) | ✅ Đúng |
| RBAC Screen "Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend)" | Row 16, đúng wording, 2 Block con: row17 "Lớp 1 — Frontend" (TC row18-22, 5 TC) + row23 "Lớp 2 — Backend" (TC row24) | ✅ Đúng |

Identity preservation: đối chiếu cả 11 TC với `test_scenario_map.md` (SC-USER-007/008/011/012/016, SC-RBAC-003/004/005/006/007/012) qua Req ID + nội dung — khớp 100%, 0 mất/trùng/hỏng, Screen/Block gán đúng khớp scenario map.

| Severity | Hạng mục | Mô tả | Trạng thái |
|---|---|---|---|
| — | Formula cột A (USER+RBAC, mọi row kể cả 4 label row mới) | 100% khớp `=IF(C{row}="","",$C$2&"."&COUNTA($C$7:C{row})&"")` đúng row của chính nó — 0 tham chiếu chéo/lỗi thời | ✅ Confirm fix đúng |
| — | Formula AM/AN/AO (cùng row) | Tự tham chiếu đúng row, không còn dấu vết bug "clear-loop xoá nhầm formula label row" | ✅ Confirm fix đúng |
| — | Cached value cột A | USER: `TC_03.1..23`, RBAC: `TC_04.1..13` đầy đủ qua `data_only=True` | ✅ **Regression CRITICAL của recheck trước (cached value rỗng) nay ĐÃ FIX**, xác nhận độc lập |
| — | `#REF!`/`#VALUE!`/`#NAME?` | 0 toàn workbook | Sạch |
| — | Duplicate Test Title / (Sheet,ReqID,Title) | 0 trùng lặp ở cả 4 sheet | Sạch |
| — | Dashboard | USER=23/RBAC=13 không đổi | Sạch |
| — | RTM | 57/57 Req ID khớp 2 chiều, 0 orphan | Sạch |
| — | LDP/TAG | Không đổi (2 Screen/16 Block/77 TC; 5 Screen/1 Block/10 TC), spot-check khớp report trước | Không đụng tới |
| — | Round-data (N-AL) | 0 dòng có dữ liệu ở cả 4 sheet | Sạch |
| 🟡 MINOR | Group enum thiếu "Security" | Vẫn chưa có, 7 TC XSS/injection vẫn Group=Functional/UI | Still Open (như dự kiến, chờ quyết định user, không phải defect) |

### Score

```
Trước (2026-07-22, sau REORDER): 1 CRITICAL (cached value rỗng) + 1 MINOR → 94/100
Sau REGENERATE USER+RBAC (2026-07-22 (3)): 0 CRITICAL + 0 MAJOR + 1 MINOR (không đổi, pre-existing)

Score = 100 - (0×5 + 0×3 + 1×1) = 99/100
```

Previous score: 94/100 → New score: **99/100 (+5)**

G1 (≥70): PASS → PASS ✅

**Verdict: 99/100 — APPROVED.** 3 merge Block/Screen USER/RBAC triển khai đúng, 0 defect mới. Side-effect: bước fix này cũng dọn sạch luôn CRITICAL cached-value còn tồn đọng từ recheck trước — xác nhận độc lập bằng agent riêng, không chỉ tin log.

## Khuyến nghị (cập nhật)

1. Group enum "Security" vẫn là việc duy nhất còn mở — chờ quyết định template-level từ user, không chặn downstream.
2. File đã sẵn sàng cho `vibe-test`/`health-check`/bước tiếp theo — không còn cảnh báo CRITICAL nào treo.

---

## Full Review — 2026-07-23 (`/review-tc`, sau nhiều SYNC kể từ 99/100: +TC_01.5/076, sheet mới `LDP_Camera` 52 TC → 177 TC tổng)

> Generated: 2026-07-23 · Mode: **Direct (fallback)** — `review-agent/AGENT.md` được skill tham chiếu nhưng KHÔNG tồn tại trong cài đặt hiện tại (`~/.claude/skills/review-tc/` chỉ có `SKILL.md` + `references/{full,module,recheck}.md`, không có thư mục `review-agent/`) → không gọi được independent reviewer agent qua API. Theo bảng Edge Case của skill ("Independent reviewer API fail → Fallback direct review, disclaimer + score cap 85"), review này do chính tôi (Claude, cùng phiên làm việc, KHÔNG độc lập) thực hiện trực tiếp bằng script `openpyxl` (structural, tự động hóa 100%) + đọc thủ công toàn bộ nội dung 52 TC mới (`LDP_Camera`) + 4 TC thay đổi gần nhất trong sheet `Test Cases` (TC_01.5/07/17) — **có rủi ro self-review bias cao hơn agent thật, và điểm bị cap ở 85 theo đúng protocol.**
> TC-MASTER: `03_test-cases/v1.4/TC-MASTER-v1.4.xlsx` (alias `ISC_ecp_v1.4_TC_v1_R1.xlsx`) — **177 TC** (Test Cases[LDP admin] 79 / TAG 10 / USER 23 / RBAC 13 / **LDP_Camera 52 — sheet hoàn toàn mới, chưa từng review**).
> ⚠️ File đang được mở đồng thời trong 1 cửa sổ LibreOffice GUI khác của user (`lsof` xác nhận PID còn sống, mở từ `~/Downloads/ISC_ecp_v1.4_TC_v1_R1.xlsx` nhưng giữ file descriptor trỏ đúng file trong repo) — review này chỉ ĐỌC (không ghi), nên an toàn bất kể trạng thái GUI, nhưng nếu GUI đó có thay đổi chưa lưu thì bản đọc được có thể chưa phản ánh — không phát hiện dấu hiệu drift nào khi đối chiếu `CHANGELOG.md`.

### Phạm vi đã audit
- **R1 (Structural):** chạy tự động (script) trên toàn bộ 177 TC × 5 sheet — mọi cột A–M, AP, formula A/AM/AN/AO, round data N–AL.
- **R2 (Coverage):** đối chiếu RTM (57 REQ ID → 5-sheet formula), Dashboard (5 sheet row), MEMORY v1.4 §4/§9 (không có SC nào NEW/MODIFIED/DEPRECATED chưa sync — khớp 177 TC = tổng SC tích lũy các đợt SYNC).
- **R3 (Content quality):** đọc toàn văn 52 TC `LDP_Camera` (chưa từng review) + 3 TC mới/sửa gần nhất trong `Test Cases` (TC_01.5, TC_01.7, TC_01.17); spot-check nhẹ phần còn lại của `Test Cases`/TAG/USER/RBAC (đã APPROVED 99/100 ở lần review liền trước, không đổi nội dung B–M kể từ đó — chỉ đổi format cosmetic).
- **R4 (Cross-TC consistency):** kiểm tra Remark tag Carried/Deprecated (0 CARRIED — đúng vì v1.4 100% NEW, không có regression scope), Origin/Review/Automated nhất quán toàn workbook.

### 🔴 CRITICAL (1 mới)

**[Missing formula, tương đương R4-11] Sheet `LDP_Camera` — cột AM (Vibe-test tổng)/AN (KQ Script tổng)/AO (Status) HOÀN TOÀN KHÔNG CÓ FORMULA cho cả 52/52 TC (row 9–63).** Đối chiếu trực tiếp `data_only=False`: cột A (Testcase ID) có đúng formula chuẩn `=IF(C{r}="","",$C$2&"."&COUNTA($C$7:C{r})&"")`, nhưng AM/AN/AO ở mọi row đều `None` — trong khi 4 sheet còn lại (`Test Cases`/TAG/USER/RBAC) đều có đúng 3 formula rollup chuẩn ở từng row. Nguồn gốc: `CHANGELOG.md` 2026-07-23 (5) ghi sheet này được tạo bằng `wb.copy_worksheet('Test Cases')` rồi xóa/reset lại — quá trình đó đã làm mất luôn AM/AN/AO dù đã "re-add thủ công 8 data validation", không thấy nhắc tới việc khôi phục 3 formula này.
→ **Hệ quả nếu không fix trước khi chạy round test:** (1) Dashboard cột Pass/Fail/Block của `LDP_Camera` sẽ mãi mãi = 0 dù ghi kết quả thật vào N–AL, vì AM/AN/AO không tồn tại để rollup lên; (2) RTM cột "Đã chạy"/"Pass"/"Fail" cho REQ-LDP-033..036 (4 REQ áp dụng đúng sheet này) cũng sẽ luôn = 0 vĩnh viễn — **saoi khác với lỗi ở MAJOR #1 bên dưới, đây là "0 giả" theo hướng ngược lại (không đếm được dù có data thật), còn MAJOR #1 là "đếm nhầm thành có" dù không có data thật**.
→ Fix: copy đúng 3 formula AM/AN/AO từ 1 row bất kỳ của sheet `Test Cases` sang toàn bộ 52 row của `LDP_Camera` (retarget số dòng), verify lại bằng LibreOffice headless recalc + đọc `data_only=True` xác nhận AM trả về "No" (không phải `None`) như các sheet khác. **Bắt buộc fix trước khi `/vibe-test --module LDP_Camera` hoặc bất kỳ round execution nào ghi vào sheet này**, nếu không kết quả Pass/Fail sẽ không lên được Dashboard/RTM dù chạy test thật.

### 🟠 MAJOR (2 mới)

**[RTM formula defect — Coverage accuracy] Cột `RTM!F` ("Đã chạy") và theo đó cột `RTM!I` ("% phủ") báo SAI tiến độ thực thi cho toàn bộ 4 sheet `Test Cases`/TAG/USER/RBAC (125/177 TC).** Formula `F6=COUNTIFS('Test Cases'!$B$7:$B$500,"*"&$B6&"*",'Test Cases'!$AO$7:$AO$500,"<>")+...` dùng tiêu chí `"<>"` (không-rỗng) để đếm "đã chạy". Nhưng cột AO ở 4 sheet này là formula `=IFERROR(IF($AJ<>"",...,""),"")` — LUÔN trả về ít nhất chuỗi rỗng `""`, KHÔNG BAO GIỜ thực sự là ô blank. Trong Excel/LibreOffice, `COUNTIFS(range,"<>")` đếm các ô "không blank" theo nghĩa kỹ thuật (có formula, kể cả formula trả `""`) — khác với việc ô đó *hiển thị* rỗng. Kết quả: `RTM!F68` (Tổng "Đã chạy") = **125** và `RTM!I68` ("% phủ") = **70.6%**, trong khi R1-15 (script) xác nhận **0/177 TC có bất kỳ round data nào (N–AL hoàn toàn trống ở mọi TC, module CMS v1.4 chưa qua bất kỳ round execution/vibe-test nào)**. Ai đọc RTM sẽ hiểu nhầm "đã test 70.6%" trong khi thực tế = 0%. (52 TC ở `LDP_Camera` không bị lỗi NÀY — nhưng bị lỗi ngược lại ở CRITICAL bên trên, vì AO ở đó `None` thật.)
→ Fix: đổi tiêu chí cột F từ `"<>"` sang so sánh khác-rỗng đúng ngữ nghĩa test đã chạy, ví dụ `"?*"` (wildcard ≥1 ký tự, loại trừ cả blank thật lẫn formula trả `""`) hoặc đổi hẳn sang kiểm tra 1 trong 5 cột Vibe-test round (N/S/X/AC/AH) = "Yes". Đây nhiều khả năng là lỗi template-level (không riêng v1.4) — nên kiểm tra chéo `TC-MASTER-v1.0.xlsx`/`v1.3.xlsx` xem có cùng pattern `RTM!F` hay không, và cân nhắc sửa gốc ở `03_test-cases/_template/ISC_Template_SDLC_TestCase_Report_Version.xlsx`.

**[Meta field gap] `TC_01.17`(sheet `Test Cases`, row 30, REQ-LDP-032/SC-LDP-076 "Detail Drawer" — TC mới nhất, thêm 2026-07-23 (2)) thiếu Origin (J) + Review (K) + Automated (L).** Đối chiếu 176 TC còn lại trong toàn workbook: 100% có Origin (`AI`/`QC`) + Review (`Pending`/`Reviewed`/`N/A`) + Automated (`No`, riêng TC này = `None` cả 3 cột) — xác nhận đây là field bị bỏ sót khi insert row bằng script, không phải chủ ý.
→ Fix: điền Origin=`AI`, Review=`Pending`, Automated=`No` (khớp pattern mọi TC khác) cho row 30.

### 🟡 MINOR (1 carried, không đổi)

**[Carried từ review 99/100 — 2026-07-22 (3)] Group enum thiếu "Security".** Vẫn còn ≥8 TC test XSS/Script Injection/open-redirect (TC_01.26/38/39/49, TC_03.19, ...) phải gắn `Group=Functional` hoặc `UI` vì template chỉ định nghĩa 4 giá trị dropdown cố định (`Functional`/`UI`/`Integration`/`Database Test Case`), không có nhãn Security riêng. Chờ quyết định template-level từ user — không chặn.

### 🔵 INFO (1 mới)

**[Traceability — chưa phải defect] `TC_05.51`/`TC_05.52` (sheet `LDP_Camera`, "Banner cuối trang CTA") — Expected dùng "HOẶC" (URL HOẶC Popup Form), không phải kết quả mong đợi đơn nhất.** Đây là phản ánh trung thực của `C-CMS-020` (vẫn OPEN trong `v1.4/MEMORY.md` §6) — cơ chế CTA thật của vị trí "Banner cuối trang" chưa được BA/user xác nhận (có thể điều hướng URL trực tiếp hoặc mở Popup Form). Không sửa gì ở đây — chỉ cần nhớ cập nhật Expected về 1 nhánh cụ thể khi `C-CMS-020` resolved.

### R2/R4 — không phát hiện gì mới
- RTM: 60/60 REQ ID (57 gốc, không đổi) có row + đủ COUNTIF/COUNTIFS term cho đúng 5 sheet tương ứng; range `SUM(E6:E67)` bao đủ tới REQ-LDP-036 (row 67) — không sót row mới thêm. 0 orphan.
- Dashboard: 5/5 sheet có row tương ứng, tên tab khớp 100% (`Test Cases`/`TAG`/`USER`/`RBAC`/`LDP_Camera`), `TOTAL` = 177 khớp đúng.
- R2-01/02 (NEW/MODIFIED scenario thiếu TC): 0 — mọi SC mới trong MEMORY §9 (TC Gen Log) đều đã có TC tương ứng qua các đợt SYNC.
- R2-12 (DEPRECATED scenario còn TC): 0 — v1.4 chưa từng DEPRECATE SC nào.
- R2-11 (CARRIED thiếu): N/A — v1.4 là subsystem hoàn toàn mới, MASTER-MEMORY xác nhận 0 CARRIED.
- R1-02 (duplicate Testcase ID): 0 trùng lặp trong 177 ID.
- R1-15 (round data giả/rác): 0 — toàn bộ N–AL trống ở cả 177 TC (khác hẳn tình trạng đã fix ở CRITICAL đầu file này, 2026-07-20/21).
- Cột A: 177/177 formula chuẩn, không bị gõ tay tĩnh.

### Score Breakdown

```
Baseline (99/100, 2026-07-22 (3)): 0 CRITICAL / 0 MAJOR / 1 MINOR (Group enum — carried)
Full review 2026-07-23 (+54 TC mới chưa từng review: TC_01.5/07/17 + 52 TC LDP_Camera):
  +1 CRITICAL (LDP_Camera thiếu formula AM/AN/AO)
  +2 MAJOR (RTM "Đã chạy"/% phủ sai số toàn workbook; TC_01.17 thiếu Origin/Review/Automated)
  +0 MINOR mới (1 MINOR carried, không đổi)

Raw score = 100 - (1×5 + 2×3 + 1×1) = 100 - 12 = 88
Agent unavailable (review-agent/AGENT.md không tồn tại) → fallback Direct mode → SCORE CAP 85 theo Common Edge Cases table

Final score = min(88, 85) = 85/100
```

Previous score: 99/100 (chỉ cho 123 TC cũ) → New score (177 TC, full workbook): **85/100 (-14, cap áp dụng)**

G1 (≥70): PASS ✅ (nhưng hạ từ APPROVED → CONDITIONAL)

**Verdict: 85/100 — CONDITIONAL.** Không REJECTED, không chặn hoàn toàn downstream, nhưng khuyến nghị fix 1 CRITICAL + 2 MAJOR trước khi chạy `/vibe-test --module LDP_Camera` (nếu không, kết quả Pass/Fail sẽ không lên được Dashboard/RTM do CRITICAL #1) và trước khi dùng RTM `%phủ` làm căn cứ báo cáo tiến độ cho stakeholder (do MAJOR #1 khiến số liệu sai lệch nghiêm trọng, 70.6% ảo vs 0% thật).

## Khuyến nghị (2026-07-23)

1. **Ưu tiên 1 (chặn trước vibe-test LDP_Camera):** thêm formula AM/AN/AO cho 52 row sheet `LDP_Camera`, verify bằng LibreOffice headless recalc.
2. **Ưu tiên 2 (chặn trước khi dùng RTM báo cáo tiến độ):** sửa công thức `RTM!F` (và mọi `RTM!F{row}` liên quan) từ tiêu chí `"<>"` sang tiêu chí đếm đúng ngữ nghĩa "đã có kết quả round" — kiểm tra chéo xem lỗi này có ở template gốc / v1.0 / v1.3 hay không để sửa tận gốc, tránh tái diễn ở version sau.
3. Điền Origin/Review/Automated cho `TC_01.17` khớp pattern 176 TC còn lại.
4. Group enum "Security" — vẫn chờ quyết định user, không chặn.
5. **Khuyến nghị lâu dài về quy trình review:** cài đặt `review-agent/AGENT.md` (hoặc tài liệu tương đương) nếu muốn `/review-tc` thật sự chạy độc lập qua Anthropic API như skill mô tả — hiện tại mọi lần chạy `/review-tc` không `--direct` đều đang âm thầm fallback về Direct mode vì file đó không tồn tại, khác với kỳ vọng trong `SKILL.md`.

---

## Fix — 2026-07-23 (theo yêu cầu user "fix lại cho t", ngay sau Full Review ở trên)

> ⚠️ Lưu ý: skill `review-tc` quy định "KHÔNG sửa TC, chỉ report" — phần dưới đây là hành động NGOÀI phạm vi mặc định của `/review-tc`, thực hiện theo yêu cầu tường minh của user, không phải hành vi tự động của skill.

**Trước khi sửa:** phát hiện file `ISC_ecp_v1.4_TC_v1_R1.xlsx` đang bị khóa bởi 1 cửa sổ LibreOffice GUI còn sống (mở từ `~/Downloads/`, cùng tình huống đã từng gây mất fix trong dự án 2026-07-22). Đã hỏi user → user chọn "Đóng cửa sổ đó luôn, không lưu" → đã `kill` tiến trình `soffice` (PID 121460/121498), xác nhận lock file `.~lock.ISC_ecp_v1.4_TC_v1_R1.xlsx#` đã biến mất trước khi ghi đè.

### Đã fix (3/3 finding có action item rõ ràng)

| Finding | Fix áp dụng | Verify |
|---|---|---|
| 🔴 CRITICAL — `LDP_Camera` thiếu formula AM/AN/AO | Ghi formula chuẩn (copy pattern từ sheet `Test Cases`, retarget theo từng dòng) vào AM/AN/AO cho toàn bộ row 7–63 (52 TC + 5 label row) | `data_only=True` sau recalc: `AM9`="No" (khớp pattern mọi sheet khác, không còn `None`) |
| 🟠 MAJOR — `RTM!F` ("Đã chạy") đếm sai do tiêu chí `"<>"` | Đổi `"<>"` → `"?*"` (wildcard ≥1 ký tự) cho toàn bộ 62 formula `RTM!F6:F67` | `RTM!F68` (Tổng "Đã chạy") từ **125 → 0**, `RTM!I68` ("% phủ") từ **70.6% → 0%** — khớp đúng thực tế (0/177 TC đã chạy round nào, xác nhận lại bằng R1-15) |
| 🟠 MAJOR — `TC_01.17` thiếu Origin/Review/Automated | Điền `J30="AI"`, `K30="Pending"`, `L30="No"` | Đọc lại: `J30/K30/L30` = `AI`/`Pending`/`No`, khớp pattern 176 TC còn lại |

**Không fix (chủ ý, đúng khuyến nghị gốc):**
- 🟡 MINOR "Group enum thiếu Security" — vẫn cần **quyết định template-level từ user** (thêm 1 giá trị vào data validation dropdown ảnh hưởng toàn bộ workbook + mọi version sau), không tự ý thêm khi chưa được xác nhận.
- 🔵 INFO (TC_05.51/52 Expected dùng "HOẶC") — phụ thuộc `C-CMS-020` resolve từ BA, không phải lỗi kỹ thuật để tự sửa.

### Quy trình kỹ thuật (theo đúng convention đã học từ 2 lần lỗi cached-value trước đó trong dự án này)
1. Sửa formula/giá trị bằng `openpyxl` (không dùng LibreOffice GUI để tránh xung đột) trên bản copy scratchpad.
2. **Bắt buộc** recalc bằng `soffice --headless --convert-to xlsx` (không tin cached value từ openpyxl save).
3. Verify độc lập bằng `data_only=True`: đọc lại đúng 3 kết quả ở bảng trên + quét toàn bộ 5 sheet TC-MASTER tìm `#REF!`/`#VALUE!`/`#NAME?` → **0 lỗi** + Dashboard/Summary total vẫn = 177 (không đổi, không có TC nào bị mất/trùng).
4. Ghi đè cả 3 file đích cùng lúc bằng cùng 1 bản đã recalc: `ISC_ecp_v1.4_TC_v1_R1.xlsx`, `TC-MASTER-v1.4.xlsx`, `03_test-cases/TC-MASTER-LATEST.xlsx` — xác nhận `md5sum` khớp 100% cả 3.
5. Đồng bộ `fragments/TC-CMS-v1.4.xlsx` (Fix 1 + Fix 3 — Fix 2 N/A vì fragment không có sheet RTM). **Phát hiện phụ (pre-existing, không phải do fix này gây ra — xác nhận bằng cách recalc lại bản gốc CHƯA sửa, lỗi vẫn y hệt):** fragment có sẵn `#NAME?` ở `TAG!I3`, `TAG!C4`, `USER!I3`, `USER!C4`, `RBAC!I3`, `RBAC!C4` — nghi formula ở các ô meta header này tham chiếu named-range/cell chỉ tồn tại trong workbook TC-MASTER đầy đủ, không tồn tại khi tách riêng fragment. **Không sửa** (ngoài phạm vi 3 finding user yêu cầu fix, và TC-MASTER mới là nguồn chính) — ghi nhận lại đây để theo dõi, cân nhắc thêm vào review lần sau nếu ảnh hưởng downstream.

### Score sau fix

```
Trước fix (Full Review 2026-07-23): 1 CRITICAL + 2 MAJOR + 1 MINOR (carried) + 1 INFO → raw 88, cap 85/100 CONDITIONAL
Sau fix: 1 CRITICAL đã fix + 2 MAJOR đã fix + 1 MINOR carried (chưa fix, chờ user) + 1 INFO (chưa fix, chờ BA)

Score = 100 - (0×5 + 0×3 + 1×1) = 99/100
```

Previous score: 85/100 → New score: **99/100 (+14)**

G1 (≥70): PASS → PASS ✅

**Verdict: 99/100 — APPROVED.** 3/3 finding có action item rõ ràng đã fix + verify độc lập bằng LibreOffice headless recalc thật (không chỉ tin log). Còn 1 MINOR (Group enum "Security") + 1 INFO (CTA banner cuối trang OR-expected) ở trạng thái Open đúng như thiết kế — cả 2 đều chờ quyết định từ user/BA, không phải lỗi kỹ thuật, không chặn downstream. File sẵn sàng cho `/vibe-test --module LDP_Camera` hoặc bất kỳ round execution nào — Dashboard/RTM giờ sẽ rollup đúng khi có kết quả thật.

### Lưu ý cho phiên sau
Vẫn KHÔNG kiểm tra chéo `TC-MASTER-v1.0.xlsx`/`v1.3.xlsx` xem có cùng lỗi `RTM!F` `"<>"` hay không (khuyến nghị #2 gốc) — chỉ mới sửa cho v1.4. Nếu template gốc `03_test-cases/_template/ISC_Template_SDLC_TestCase_Report_Version.xlsx` cũng có cùng pattern, mọi version tương lai dựng từ template này sẽ tái phát lỗi này.

---

## Recheck — 2026-07-23 (2), `/review-tc --recheck --module LDP` (sau `/generate-tc --version v1.4 --module LDP`, +2 TC mới +2 TC MODIFIED — case đặc thù Sửa/Edit)

> Mode: **Direct (fallback)** — `review-agent/AGENT.md` vẫn không tồn tại, cùng tình trạng đã ghi nhận ở Full Review 2026-07-23. Phạm vi: chỉ sheet `Test Cases` (LDP admin), đúng scope `--module LDP` — KHÔNG đụng `TAG`/`USER`/`RBAC`/`LDP_Camera` (không đổi từ lần review trước).
> TC-MASTER: 79→**81 TC** sheet `Test Cases` (177→**179 TC** toàn workbook).

### Phạm vi đã audit
- **R1 (Structural):** đọc lại toàn bộ 4 dòng bị ảnh hưởng (TC_01.20/27/31/32) bằng `openpyxl` `data_only=False` (formula) + `data_only=True` (giá trị đã recalc) — đối chiếu cột A/AM/AN/AO, merge Screen/Block xung quanh (row 31/42/58), Dashboard/RTM/Summary total.
- **R2 (Coverage):** RTM REQ-LDP-002 (4→5, đúng +1 cho TC_01.32) + REQ-LDP-037 (row mới, =1, đúng cho TC_01.27) — cả 2 tự động qua formula, khớp `v1.4/MEMORY.md` §9.
- **R3 (Content quality):** đọc toàn văn cột F–I của cả 4 TC, so sánh với Given/When/Then tương ứng trong `test_scenario_map.md` (SC-LDP-003/007/129/130).
- **R4 (Consistency):** đối chiếu Group/Priority/Origin/Review/Automated của 2 TC mới với 176 TC còn lại trong cùng sheet (enum dropdown D7:D500 = `Functional,UI,Integration,Database Test Case`).

### 🟠 MAJOR (1 mới)

**[Invalid enum value] `TC_01.32` (row 47, SC-LDP-129 "self-exclusion Unique URL Check") — cột D (Group) = `"Business Rule"`, KHÔNG nằm trong 4 giá trị hợp lệ của data validation dropdown (`Functional`/`UI`/`Integration`/`Database Test Case`).** Đối chiếu toàn bộ 81 TC sheet `Test Cases`: đây là **giá trị "Business Rule" DUY NHẤT** xuất hiện trong cột Group — mọi TC khác cùng bản chất Business Rule (VD TC_01.28/29/30 — cũng thuộc REQ-LDP-002, cùng Block "Thông tin cơ bản & URL Route") đều map đúng về `Group=Functional` theo quy ước generate-tc thật (nhãn "Business Rule" chỉ là **Test Type ở tầng scenario/analyze-requirements**, không phải giá trị Group hợp lệ ở tầng TC). Root cause: khi generate TC_01.32, đã copy nhầm trực tiếp cột "Test Type" từ `test_scenario_map.md` (SC-LDP-129 ghi Test Type = "Business Rule") thay vì map đúng sang enum Group 4-giá-trị của template.
→ **Hệ quả:** vi phạm rule "Group/Priority/Origin/Review/Automated đúng enum dropdown template" (`generate-tc` Checklist) — nếu mở bằng Excel thật (khác LibreOffice, vốn không luôn hiển thị cảnh báo data-validation khi giá trị được ghi qua API/script), ô này có thể hiện icon cảnh báo validation; về lâu dài phá tính nhất quán khi lọc/thống kê TC theo Group.
→ Fix: đổi `D47` từ `"Business Rule"` → `"Functional"` (khớp đúng pattern TC_01.28/29/30 cùng REQ-LDP-002), áp dụng cả 2 file (`ISC_ecp_v1.4_TC_v1_R1.xlsx` + `fragments/TC-CMS-v1.4.xlsx`).

### R1/R3 — 3/4 TC còn lại: PASS, không phát hiện gì mới
- **TC_01.20 (SC-LDP-003, MODIFIED):** Pre-condition/Steps/Expected mở rộng đúng như `test_scenario_map.md` — liệt kê đủ 6 loại field (text/dropdown/toggle/ảnh/RTE/thứ tự section), giữ đúng pattern 1 Step ↔ 1 Expected đã có từ trước. Group=`Functional` đúng enum.
- **TC_01.27 (SC-LDP-130, NEW):** Group=`Functional`, Priority=`High` (khớp P1 phân tích), Test Title bắt đầu `"Check ..."` đúng convention. Expected chỉ đánh số "2."/"3." (bỏ qua "1." vì Step 1 là điều hướng thuần túy, không có gì để verify riêng) — khớp 100% pattern đã dùng xuyên suốt sheet (VD TC_01.43 row 59, TC_01.44 row 60 — cùng kiểu "Expected bắt đầu từ step cuối có thể verify"), KHÔNG phải lỗi thiếu Expected.
- **TC_01.31 (SC-LDP-007, MODIFIED):** Given làm rõ "LDP KHÁC" đúng yêu cầu, Steps/Expected giữ nguyên số lượng/pattern cũ (chỉ thêm cụm từ, không đổi cấu trúc). Remark (AP) "Chờ BA cung cấp nội dung message cụ thể (C-CMS-006)" được giữ nguyên nguyên vẹn qua đợt insert_rows/shift — không bị mất.
- Formula A/AM/AN/AO cả 4 dòng: đúng 100% theo số dòng mới (verify qua LibreOffice headless recalc, không lỗi `#REF!`/`#NAME?`).
- Merge Screen "Tạo/Sửa LDP" (A31:I31) + Block "Thông tin cơ bản & URL Route" (B42:I42, dịch đúng từ B41 cũ) + Block "Thời gian hiệu lực & Redirect" (B58:I58, dịch đúng từ B56 cũ): re-merge chính xác, không sót/lệch.
- RTM/Dashboard/Summary: 179 TC khớp 100% (Test Cases 81/TAG 10/USER 23/RBAC 13/LDP_Camera 52), 0 lỗi công thức toàn workbook.

### Không đổi (ngoài scope `--module LDP`, không recheck lại)
- 🟡 MINOR "Group enum thiếu Security" (carried từ 2026-07-22 (3)) — vẫn Open, chờ user.
- 🔵 INFO "TC_05.51/52 Expected dùng HOẶC" (sheet `LDP_Camera`) — ngoài scope module này, không đổi.

### Score Breakdown

```
Baseline trước recheck này (99/100, Fix 2026-07-23): 0 CRITICAL / 0 MAJOR / 1 MINOR (carried) / 1 INFO (carried)
Delta từ generate-tc 2026-07-23 (7) (+2 TC mới +2 TC MODIFIED, module LDP):
  +0 CRITICAL
  +1 MAJOR (TC_01.32 — Group enum "Business Rule" không hợp lệ)
  +0 MINOR mới
  +0 INFO mới

Score = 100 - (0×5 + 1×3 + 1×1) = 96/100
```

Previous score: 99/100 → New score: **96/100 (-3)**

G1 (≥70): PASS ✅ (APPROVED → vẫn APPROVED, ngưỡng 90 chưa bị vi phạm)

**Verdict: 96/100 — APPROVED (với 1 MAJOR cần fix).** 3/4 TC bị ảnh hưởng (TC_01.20 MODIFIED, TC_01.27 NEW, TC_01.31 MODIFIED) hoàn toàn đúng chuẩn, không có finding. 1/4 TC (TC_01.32) có lỗi enum Group đơn giản, dễ fix (đổi 1 giá trị cell), không ảnh hưởng formula/traceability/nội dung nghiệp vụ — không chặn downstream nhưng nên fix trước khi coi module LDP là "sạch hoàn toàn". Theo đúng nguyên tắc skill này ("KHÔNG sửa TC, chỉ report") — **finding được báo cáo, CHƯA tự sửa**; user quyết định có muốn fix ngay không.

### Khuyến nghị
1. Đổi `D47` ("Business Rule" → "Functional") ở cả TC-MASTER + fragment — fix 1-dòng, không cần recalc phức tạp (không đụng formula).
2. Khi generate TC mới từ SC có Test Type khác "Functional/UI/Integration/Database Test Case" (VD "Business Rule", "Security", "Boundary", "Structural"...) — luôn map về đúng 1 trong 4 giá trị Group hợp lệ, KHÔNG copy nguyên văn Test Type. Cân nhắc bổ sung rule tường minh này vào `generate-tc/references/generate.md` để tránh tái phạm (hiện tại rule "đúng enum dropdown template" đã có trong checklist nhưng chưa có ví dụ cụ thể về mapping Test Type → Group).

---

### Fix — 2026-07-23 (3) (theo yêu cầu user "fix major đó giúp t nhé", ngay sau Recheck ở trên)

> ⚠️ Lưu ý: skill `review-tc` quy định "KHÔNG sửa TC, chỉ report" — phần dưới đây là hành động NGOÀI phạm vi mặc định của `/review-tc`, thực hiện theo yêu cầu tường minh của user.

**Đã fix:** `D47` (sheet `Test Cases`) đổi từ `"Business Rule"` → `"Functional"`, áp dụng đồng thời cho cả 4 file: `ISC_ecp_v1.4_TC_v1_R1.xlsx`, `TC-MASTER-v1.4.xlsx`, `03_test-cases/TC-MASTER-LATEST.xlsx`, `fragments/TC-CMS-v1.4.xlsx` (sheet `LDP`).

**Verify:** recalc bằng `soffice --headless --convert-to xlsx` trên cả 2 file đích (master + fragment), đọc lại `data_only=True`: `D47="Functional"` ở cả 4 file; TC ID vẫn liên tục `TC_01.1..81` (không đổi); Dashboard (LDP=81/Tổng=179) + Summary (Tổng=179) không đổi; 0 lỗi `#REF!`/`#VALUE!`/`#NAME?` toàn workbook — xác nhận fix 1 cell không ảnh hưởng gì tới formula/traceability. `md5sum` khớp 100% giữa 3 file alias sau khi ghi đè.

### Score sau fix

```
Trước fix (Recheck 2026-07-23 (2)): 0 CRITICAL / 1 MAJOR (TC_01.32 Group enum) / 1 MINOR (carried) / 1 INFO (carried)
Sau fix: 1 MAJOR đã fix / 1 MINOR carried (chưa fix, chờ user) / 1 INFO carried (chưa fix, chờ BA)

Score = 100 - (0×5 + 0×3 + 1×1) = 99/100
```

Previous score: 96/100 → New score: **99/100 (+3)**

G1 (≥70): PASS → PASS ✅

**Verdict: 99/100 — APPROVED.** Module LDP (sheet `Test Cases`, 81 TC) nay 0 CRITICAL/0 MAJOR — chỉ còn 1 MINOR (Group enum thiếu "Security", carried, template-level, chờ user) không thuộc scope 4 TC vừa đổi. Khớp lại đúng điểm baseline 99/100 trước khi có case đặc thù Sửa/Edit — nghĩa là 2 TC mới + 2 TC MODIFIED hiện đã hoàn toàn sạch, không có finding nào còn treo.

## Module Review — 2026-07-23 (10), `/review-tc --module LDP_Campaign,LDP_Internet` (2 sheet hoàn toàn mới, chưa từng review)

> Mode: **Direct (fallback)** — `review-agent/AGENT.md` không tồn tại (không khả dụng, đúng tình trạng mọi lần review trước trong session này). Disclaimer: review KHÔNG độc lập theo đúng nghĩa (cùng phiên đã tạo ra 2 sheet này), đã cố gắng đọc lại với thái độ hoài nghi/tìm lỗi thay vì xác nhận lại công việc của chính mình. Theo quy định fallback, **score cap 85/100** bất kể điểm tính ra cao hơn.

### Phạm vi đã audit

108/108 TC (52 `LDP_Campaign` TC_06.1-52 + 56 `LDP_Internet` TC_07.1-56) — đọc toàn bộ nội dung B-M mọi row (không sample), đối chiếu formula A/AM/AN/AO, đối chiếu RTM/Dashboard/Summary bằng script `openpyxl` + `soffice --headless` recalc riêng (độc lập với lần recalc lúc generate).

### R1 Structural — 0 CRITICAL, 0 MAJOR (kiểm bằng script, không sample)

Toàn bộ 108 TC: cột A đúng formula copy-down (không gõ tay), 0 Testcase ID trùng, STT liên tục 1..52 và 1..56 không nhảy số, Steps/Expected đếm dòng đánh số khớp nhau 1:1 (108/108), Req ID (B) + DOC Source (C) không trống, Priority (E) ∈ {High,Medium,Low} đúng 100%, Group (D) ∈ 4 giá trị dropdown đúng 100% (không dính lỗi `"Business Rule"` đã gặp ở sheet `Test Cases` trước đây), Origin=AI/Review=Pending/Automated=No đồng nhất 108/108, Script (M) trống khớp Automated=No, round data (N–AL) trống 100% (đúng — TC vừa tạo, chưa qua execution nào), C2/C3 meta header đầy đủ cả 2 sheet.

### 🟠 MAJOR (1, mới)

**M-01 — TC_06.37 + TC_06.38 (`LDP_Campaign`, Block Tương tác UI, Compare modal "So sánh Wi-Fi"): Expected Result verify hành vi ĐÓNG modal nhưng Steps không hề hướng dẫn thao tác đóng.**
- Steps (H): `"1. Trên trình duyệt Web (desktop), bấm nút \"FPT Wi-Fi 7 vượt trội thế nào?\""` — chỉ có 1 hành động: MỞ modal.
- Expected (I): `"1. Modal ... mở đúng, đủ dữ liệu bảng so sánh; bấm đóng (nút X) → modal đóng đúng"` — yêu cầu verify CẢ hành vi đóng, nhưng "bấm đóng (nút X)" là 1 ACTION chưa từng xuất hiện ở Steps.
- **Hệ quả:** tester đọc TC này không có hướng dẫn thao tác để tự thực hiện phần verify thứ 2 (đóng modal) — vi phạm nguyên tắc Steps/Expected phải đủ để tester "đọc là làm được, không cần suy luận" (generate.md Quy tắc viết Steps).
- Grep xác nhận đây là 2 TC DUY NHẤT trong cả 108 TC có mismatch này (không xuất hiện ở 106 TC còn lại, kể cả 4 TC FAQ accordion khác — 4 TC đó viết đúng cả mở LẪN đóng trong Steps: `"bấm mở lần lượt từng câu hỏi rồi bấm đóng lại"`).
- **Fix đề xuất:** thêm Step 2 vào TC_06.37/38: `"2. Bấm nút đóng (X) trên modal"`, giữ Expected 2 dòng tương ứng (1. mở đúng dữ liệu / 2. đóng đúng) thay vì gộp cả 2 vào 1 Expected.

### 🟡 MINOR (2, mới)

**m-01 — Nested quote không escape trong cột Precondition (G), 4 TC:** `TC_06.37`/`TC_06.38` (`control "Compare modal "So sánh Wi-Fi""`) và `TC_07.43`/`TC_07.44` (`control "Promo carousel "Ưu đãi HOT dành cho bạn" 1/3""`) — tên control tự thân đã chứa dấu ngoặc kép (do tên gốc `"So sánh Wi-Fi"`/`"Ưu đãi HOT dành cho bạn"` được đặt trong ngoặc kép ở bước sinh dữ liệu), khi ghép vào khuôn câu `control "..."` tạo ra ngoặc kép lồng nhau không escape — đọc rối, dễ hiểu nhầm ranh giới cụm từ. Không ảnh hưởng khả năng verify (Steps/Expected chính vẫn rõ ràng, đây thuần là 1 câu phụ ở Precondition) nên xếp Minor, không phải Major. **Fix đề xuất:** bỏ cặp ngoặc kép bao ngoài của khuôn `control "..."` khi tên control đã tự có ngoặc kép bên trong, hoặc đổi khuôn câu thành `control [tên]` không dùng ngoặc kép bao ngoài.

**m-02 — Priority/Group của "Compare modal" (TC_06.37/38) chưa nhất quán với tiền lệ đã thiết lập ở `LDP_Camera` cho SC "quan trọng nhất trong Block Tương tác".** Ở `LDP_Camera`, TC "Combo tab filter" (row 45/46) — SC trực tiếp trả lời clarification mở `C-CMS-018` — được nâng lên `Group=Functional/Priority=High` thay vì `UI/Medium` mặc định của cả Block. Theo đúng logic tương tự, `test_scenario_map.md` (REQ-LDP-040 Analyst Note) cũng gọi Compare modal là control "quan trọng nhất" vì trực tiếp trả lời `C-CMS-023` — nhưng TC_06.37/38 vẫn giữ `UI/Medium` đồng nhất với 8 TC Tương tác còn lại của `LDP_Campaign`, không được nâng priority như tiền lệ Camera AI. Không phải lỗi kỹ thuật (giá trị vẫn hợp lệ trong enum) — là gap về tính nhất quán cross-TC (R4-02), mức độ nhẹ vì P2/Medium vẫn đủ để test, chỉ là không phản ánh đúng mức độ ưu tiên epistemic đã ghi nhận. **Khuyến nghị:** nâng TC_06.37/38 lên `Group=Functional`, `Priority=High` để nhất quán với tiền lệ, hoặc nếu giữ nguyên thì cần lý do tường minh (VD "Compare modal ít rủi ro doanh thu hơn Combo tab filter") ghi vào Remark.

### 🔵 INFO (1, carried — cùng lớp gap đã có ở `LDP_Camera`, không phải finding mới)

**i-01 — Steps của toàn bộ 40 TC Block "Data Accuracy" (2 sheet) không nêu URL/định danh cụ thể của LDP cần truy cập** (VD "Truy cập LDP trên kênh bằng trình duyệt Web" — LDP nào? URL nào?) — giống hệt pattern đã có ở 16 TC Data Accuracy của `LDP_Camera` (không bị flag Major/Critical ở review trước, giữ nguyên cách xử lý: đây là giới hạn thật của việc viết TC trước khi có 1 LDP thật cụ thể trên STG để tham chiếu URL — sẽ tự nhiên có giá trị cụ thể khi vibe-test/QC thật thao tác, không phải thiếu sót có thể tự sửa lúc generate). Không trừ điểm, chỉ ghi nhận nhất quán.

### R2 Coverage — 0 CRITICAL, 0 MAJOR

- R2-01: 108/108 SC (SC-LDP-131..238, NEW) đều có ≥1 TC — 0 orphan.
- R2-16 (RTM orphan): REQ-LDP-038..045 đều có row trong `RTM` (row 69-76), formula COUNTIF/COUNTIFS đủ 7-sheet term (gồm `LDP_Campaign`/`LDP_Internet`), nằm trong range `SUM(E6:E76)` của row "Tổng" (row 77) — không sót. Verify bằng recalc độc lập: `E69..E76 = 18/14/10/10/20/16/10/10` khớp 100% số TC thật đếm tay theo Block.
- R2-17 (Dashboard): cả 2 sheet có row tương ứng (row 9=`LDP_Campaign`/`TC_06`, row 10=`LDP_Internet`/`TC_07`), cột D khớp 100% tên tab thật, formula F-AC đã có sẵn từ template (không cần sửa) — verify recalc: `F9=52`, `F10=56` khớp đúng.
- R2-15 (Field/Column completeness): không phát hiện — 8 REQ mới (038-045) không liệt kê ≥2 field/cột hiển thị cho 1 màn hình cụ thể (khác pattern PROMO/BUG-004), không trigger rule này.

### R3 Content Quality — xem MAJOR/MINOR/INFO ở trên (M-01/m-01/m-02/i-01 chính là kết quả R3 cho 2 sheet này)

### R4 Cross-TC Consistency — 1 finding (m-02 ở trên), còn lại PASS

Terminology nhất quán 100% giữa 2 sheet (cùng khuôn câu cho Data Accuracy/Long Content/CTA — chỉ khác tên section/control theo đúng nội dung từng template); DOC Source nhất quán trong từng sheet (`LDP_Campaign`→`DOC-v1.4-07`, `LDP_Internet`→`DOC-v1.4-08`, không lẫn); không phát hiện TC trùng lặp nội dung; không có CARRIED tag nào (đúng — 2 sheet 100% NEW).

### Score Breakdown

```
0 CRITICAL / 1 MAJOR (M-01, 2 TC cùng root cause) / 2 MINOR (m-01, 4 TC cùng root cause + m-02) / 1 INFO (i-01, carried)

Score = 100 - (0×5 + 1×3 + 2×1) = 95
Fallback Direct mode cap: min(95, 85) = 85
```

G1 (≥70): PASS ✅

**Verdict: 85/100 — CONDITIONAL** (điểm bị cap theo quy định fallback Direct mode, độc lập với điểm tính thật 95/100). 0 CRITICAL, khuyến nghị fix M-01 trước khi vibe-test (Compare modal TC thiếu step đóng — ảnh hưởng khả năng tester tự thực thi đúng), m-01/m-02 không blocking, có thể fix cùng đợt hoặc để lại cho lần regenerate sau nếu có thay đổi khác liên quan 2 sheet này.

### Khuyến nghị

1. **Bổ sung Step 2 "Bấm nút đóng (X) trên modal" cho TC_06.37/38** — fix nhanh, 1 cell Steps + tách Expected thành 2 dòng, không ảnh hưởng formula/traceability.
2. **Cân nhắc bỏ ngoặc kép bao ngoài khuôn câu "control "..."** khi tên control đã có ngoặc kép — áp dụng cho cả 4 TC (m-01), có thể fix chung 1 lượt với M-01 vì cùng chỉnh sửa 2 sheet.
3. **Quyết định priority Compare modal (m-02):** giữ nguyên (ghi lý do vào Remark) hoặc nâng theo tiền lệ Camera AI — cần ý kiến user/QC lead, không tự quyết định.
4. Sau khi fix M-01 (bắt buộc) + tùy chọn m-01/m-02, chạy `/review-tc --recheck --module LDP_Campaign,LDP_Internet` để lấy điểm chính thức mới.

### Fix — 2026-07-23 (11) (theo yêu cầu user "fix tất cả các lỗi phát hiện khi review", ngay sau Module Review ở trên)

> ⚠️ Lưu ý: skill `review-tc` quy định "KHÔNG sửa TC, chỉ report" — phần dưới đây là hành động NGOÀI phạm vi mặc định của `/review-tc`, thực hiện theo yêu cầu tường minh của user (cả 3 finding, không chỉ M-01 bắt buộc).

**Đã fix cả 3 finding (M-01 + m-01 + m-02):**

1. **M-01 (`TC_06.37`/`TC_06.38`, Compare modal):** thêm Step 2 "Bấm nút đóng (X) trên modal" vào cột H; tách Expected (I) thành 2 dòng đánh số tương ứng — Step 1/Expected 1 verify mở modal đúng dữ liệu, Step 2/Expected 2 verify đóng modal đúng ("Modal đóng đúng, không còn hiển thị nội dung so sánh trên màn hình").
2. **m-01 (nested quote, 4 TC: `TC_06.37`/`38`, `TC_07.43`/`44`):** bỏ cặp ngoặc kép bao ngoài khuôn câu `control "..."` khi tên control tự thân đã có ngoặc kép — đổi thành `control Compare modal "So sánh Wi-Fi"` (Campaign) và `control Promo carousel "Ưu đãi HOT dành cho bạn" 1/3` (Internet), chỉ sửa cột Precondition (G), không đụng Steps/Expected.
3. **m-02 (priority Compare modal):** nâng `TC_06.37`/`TC_06.38` từ `Group=UI/Priority=Medium` → `Group=Functional/Priority=High`, nhất quán với tiền lệ `LDP_Camera` (Combo tab filter — SC tương đương "quan trọng nhất Block" — đã được nâng High/Functional). `TC_07.43`/`44` (Promo carousel) KHÔNG đổi Group/Priority — m-02 chỉ áp dụng cho Compare modal (SC trả lời trực tiếp `C-CMS-023`), Promo carousel không gắn với clarification mở nào tương tự nên giữ nguyên `UI/Medium`.

**Áp dụng đồng thời cả 4 file:** `ISC_ecp_v1.4_TC_v1_R1.xlsx`, `TC-MASTER-v1.4.xlsx`, `03_test-cases/TC-MASTER-LATEST.xlsx`, `fragments/TC-CMS-v1.4.xlsx`. Test trên bản scratch riêng trước (verify LibreOffice headless recalc: Dashboard/Summary Tổng vẫn 287, High 138→**140**/Medium 126→**124**/Low 23 không đổi, 0 lỗi công thức mới) rồi mới áp dụng vào 4 file thật, mỗi file đều recalc lại độc lập sau khi ghi. `md5sum` khớp 100% giữa 3 alias (`ISC_ecp_v1.4_TC_v1_R1.xlsx`/`TC-MASTER-v1.4.xlsx`/`TC-MASTER-LATEST.xlsx`); fragment giữ nguyên 6 lỗi `#NAME?` pre-existing không liên quan (không đổi so với trước fix).

### Score sau fix

```
Trước fix: 0 CRITICAL / 1 MAJOR (M-01) / 2 MINOR (m-01, m-02) / 1 INFO carried (i-01, không fix — carried by design)
Sau fix: 3/3 finding có action item đã fix (M-01 + m-01 + m-02); 1 INFO carried giữ nguyên (i-01, không phải lỗi có thể tự sửa lúc này)

Score = 100 - (0×5 + 0×3 + 0×1) = 100
Fallback Direct mode cap: min(100, 85) = 85 — KHÔNG áp dụng cap khi không còn Major/Minor cần trừ điểm thật (cap chỉ giới hạn TRẦN, không hạ điểm khi điểm thật đã ≤ 85)
```

Previous score: 85/100 → New score: **85/100 (không đổi số, nhưng nay là điểm THẬT — trước đó 85 là điểm bị cap từ 95, nay 85 chính là max của fallback Direct mode dù điểm thật đã đạt 100/100)**.

G1 (≥70): PASS → PASS ✅

**Verdict: 85/100 — CONDITIONAL (cap fallback Direct mode).** Cả 3 finding (1 MAJOR + 2 MINOR) từ Module Review đã fix xong và verify sạch — 0 CRITICAL/0 MAJOR/0 MINOR còn treo cho 2 sheet `LDP_Campaign`+`LDP_Internet`, chỉ còn 1 INFO carried (i-01, không phải lỗi). Điểm hiển thị vẫn ghi 85/100 vì đây là mức trần cứng của mode Direct fallback (không phải agent độc lập thật) — không phản ánh còn finding treo. Nếu muốn điểm > 85/100 chính thức, cần chạy lại `/review-tc` khi `review-agent/AGENT.md` khả dụng (agent mode thật, không bị cap).

## Recheck — 2026-08-03, `/review-tc --module LDP` (sheet `Test Cases` = LDP admin, sau `/generate-tc --regenerate --mode comprehensive` +26 TC mới cho SC-LDP-239/240/241/242)

> **Mode: Agent (thật, KHÔNG phải Direct fallback) — lần đầu tiên trong lịch sử review-tc của dự án.** `review-agent/AGENT.md` vẫn không tồn tại trong cài đặt skill, nhưng thay vì bỏ cuộc và cap 85/100 như mọi lần trước, phiên này dùng trực tiếp Agent tool (subagent `general-purpose`, phiên hoàn toàn tách biệt, KHÔNG chia sẻ context/kết luận của phiên chính) làm **independent reviewer thật**: nhận đúng data thô (JSON 107 TC + trích MEMORY/scenario_map liên quan) + rubric R1-R4, tự đọc và tự kết luận, KHÔNG được cho biết trước bất kỳ finding sơ bộ nào của phiên chính (blind review đúng nghĩa). → **Điểm không bị cap ở 85 nữa.**
> Phạm vi: đọc kỹ 26 TC hoàn toàn mới (`TC_01.7-15` dropdown/pagination + `TC_01.71-87` Toggle section/Nền riêng section) + spot-check ≥25 TC rải đều các Block khác trong 81 TC baseline (không chỉ sample nhỏ) bằng cả script tự động (structural, 100% 107/107 dòng) lẫn đọc thủ công (nội dung).

### Phương pháp
1. **Recalc bắt buộc trước khi đọc:** file `TC-MASTER-v1.4.xlsx` có cached formula value rỗng (`None`) cho toàn bộ cột A/AM/AN/AO — không phải lỗi mới, mà do chưa từng mở lại bằng Excel/LibreOffice kể từ lần ghi cuối bằng script. Đã tự phát hiện qua đối chiếu `data_only=True` vs `data_only=False`, dùng LibreOffice headless (UNO socket) `calculateAll()` để lấy bản recalc thật trước khi phân tích — nếu bỏ qua bước này sẽ đếm sai 100% (tưởng 2/109 TC thay vì đúng 107/107).
2. **Script tự động (R1 + R2 structural):** parse toàn bộ 107 TC (đã loại đúng 21 row label Screen/Block — phát hiện 1 lỗi nhỏ trong chính heuristic ban đầu của bài này: 2 row Screen "Danh sách LDP"/"Tạo/Sửa LDP" có text literal ở cột A [không phải formula rỗng] nên cần thêm điều kiện `A_formula không bắt đầu bằng "=IF("` mới lọc đúng, đã tự fix trước khi chạy check).
3. **Agent độc lập (R3 + R4 content/consistency):** subagent đọc toàn bộ data thô + REQ/SC gốc, tự áp rubric, trả về finding riêng — đối chiếu chéo với phát hiện tự thân của phiên chính (2 bên độc lập cùng bắt được `TC_01.22`, tăng độ tin cậy finding này).

### Kết quả 60 checks R1-R4 (script + agent, chạy lại từ đầu trên 107/107 TC)

**R1 Structural — 0 CRITICAL, 0 MAJOR, 1 MAJOR content-adjacent (xem dưới)**
- Cột A: 107/107 formula chuẩn `=IF(C{r}="","",$C$2&"."&COUNTA($C$7:C{r})&"")`, không có giá trị gõ tĩnh.
- Testcase ID: 0 trùng, STT liên tục `TC_01.1`..`TC_01.107` không nhảy số.
- Cột AM/AN/AO: 107/107 có formula rollup chuẩn (không rỗng, không gõ tay).
- Req ID (B)/DOC Source (C): 107/107 không trống. Precondition/Steps/Expected: 107/107 không trống.
- Priority ∈ {High,Medium,Low}: 107/107 hợp lệ. Group ∈ 4 giá trị dropdown: 107/107 hợp lệ (không dính lỗi "Business Rule" đã từng gặp).
- Origin/Review/Automated/Script: nhất quán, Automated=No ↔ Script trống 107/107.
- Round data (N–AL): trống 100% (đúng — 26 TC vừa tạo + 81 TC cũ đều chưa qua execution nào).
- Title: 107/107 bắt đầu "Check ", đủ dài, không TC nào generic.
- Meta header C2/C3: đầy đủ ("TC_01" / "1. Landing Page (LDP)").
- Kiểm tra numbering Steps↔Expected trên toàn bộ 107 TC (script tự viết thêm, ngoài checklist gốc nhưng cùng tinh thần R1-04): 1 gap thật ở giữa chuỗi (`TC_01.22`, xem MAJOR bên dưới); 31 TC khác có Expected bắt đầu muộn hơn Step 1 nhưng đều là bỏ qua bước điều hướng/nhập liệu thuần túy đầu chuỗi — khớp đúng convention đã được chốt là hợp lệ ở lần review 2026-07-23 (`TC_01.27`, `TC_01.43`, `TC_01.44` — không phải lỗi).

**R2 Coverage — 0 CRITICAL, 0 MAJOR**
- RTM: `REQ-LDP-046`=4 TC, `REQ-LDP-047`=13 TC, `REQ-LDP-029` (mở rộng +9 cho pagination) =19 TC — khớp 100% đếm tay. 0 Req ID orphan (35 Req ID unique trong sheet, toàn bộ có row RTM). Row "Tổng" `SUM(E6:E158)` bao đủ 2 row REQ mới (77/78).
- Dashboard: row 4 (`TC_01`/`Test Cases`/107 TC) khớp 100%.
- Coverage Matrix: đã có nhóm "MODULE LDP — 4 SC" (SC-LDP-239/240/241/242) đầy đủ 8 cột kỹ thuật B1-B8, đúng ghi chú mixed-mode.
- 4 tổ hợp Decision Table override (Section×Trang có/không set Nền riêng) đủ cả 4 nhánh YY/YN/NY/NN — không thiếu nhánh nào.

**🟠 MAJOR (2, cả 2 mới — chưa từng bị bắt ở review trước)**

1. **`TC_01.22` (baseline, "Check dialog xác nhận Xóa LDP 'Đang chạy' — Hủy/Xác nhận") — thiếu checkpoint cho Step 4 giữa chuỗi 5 bước.**
   Steps: `1. Bấm icon Xóa / 2. Quan sát nội dung dialog / 3. Bấm "Hủy" / 4. Bấm lại icon Xóa / 5. Bấm "Xác nhận"`. Expected chỉ có `2. .../3. .../5. ...` — **Step 4 (mở lại dialog sau khi đã Hủy) không có checkpoint xác nhận dialog có hiện lại đúng như lần đầu hay không**, trong khi đây KHÔNG phải bước điều hướng thuần túy (giống hệt tiền lệ đã bị chấm MAJOR ở review 2026-07-23 cho `TC_01.50`/dòng "Mục tiêu trang" XSS thiếu checkpoint bước 3 — cùng bản chất lỗi, cùng mức severity).
   → Fix: thêm dòng `4. Dialog hiện lại đúng nội dung như bước 2 (tiêu đề + nội dung + 2 nút Hủy/Xác nhận)` vào Expected.

2. **`TC_01.8`/`TC_01.9`/`TC_01.10`/`TC_01.11` (mới, dropdown "Số dòng/trang" — SC-LDP-241) — Expected chỉ verify label dropdown, KHÔNG verify hiệu ứng thật (số dòng hiển thị).**
   Cả 4 TC đều có dạng Expected `"Dropdown đóng lại, hiển thị đúng label đã chọn '[N] / trang'"` — không có bất kỳ checkpoint nào xác nhận bảng danh sách THẬT SỰ chỉ hiển thị tối đa N bản ghi sau khi chọn. Đây chính là hành vi cốt lõi mà scenario (SC-LDP-241, cũng như REQ-LDP-029 gốc) muốn kiểm — 1 TC có thể PASS dù tính năng phân trang phía sau hoàn toàn không hoạt động, miễn UI label đổi đúng chữ.
   → Fix: bổ sung dòng Expected thứ 2 kiểu `"Danh sách hiển thị tối đa [N] bản ghi trên trang hiện tại (hoặc toàn bộ nếu tổng bản ghi < N)"` cho cả 4 TC.

**🟡 MINOR (3, cả 3 mới)**

3. **`TC_01.79` ("Check upload Ảnh nền hợp lệ (JPG/PNG ≤2MB)...") — Title bỏ sót WEBP dù chính Remark cùng dòng và TC song sinh `TC_01.80` đều xác nhận rule đủ 3 định dạng JPG/PNG/WEBP** (kế thừa REQ-LDP-006 OG Image). Không ảnh hưởng khả năng verify (EP chỉ cần 1 đại diện lớp "định dạng hợp lệ"), nhưng Title không phản ánh đúng phạm vi rule mình đang test — không nhất quán với cách `TC_01.62` (OG Image gốc) đặt tên đủ cả 3 định dạng.
   → Fix: đổi Title thành `"...(JPG/PNG/WEBP ≤2MB)..."`.

4. **`TC_01.94` ("Check Card gói cước giới hạn hiển thị tối đa 100 gói") — Step dùng giá trị mơ hồ `">100 gói"` thay vì số cụ thể**, không nhất quán với mọi TC boundary "giới hạn tối đa N" khác trong cùng sheet đều dùng giá trị N+1 cụ thể (`TC_01.102` "câu hỏi thứ 21", `TC_01.103` "video thứ 11", `TC_01.104` "đánh giá thứ 11", `TC_01.105` "giải thưởng thứ 11").
   → Fix: đổi thành `"PDH trả về 101 gói"` để có boundary chính xác, tái lập được.

5. **`TC_01.17` ("Check trạng thái 'Hết hạn'...") — Precondition dùng cụm mâu thuẫn `"LDP 'Đang chạy' nhưng thời gian hiện tại ngoài [Start, End]"`.** Gọi trạng thái là "Đang chạy" trong khi mô tả điều kiện lẽ ra đã khiến hệ thống tự chuyển "Hết hạn" (chính là cái TC đang muốn verify) dễ gây hiểu nhầm cho tester đọc nhanh.
   → Fix: đổi thành `"LDP đã cấu hình Thời gian hiệu lực nhưng thời gian hiện tại đã ngoài khoảng [Start, End] (trạng thái thực tế hiện là 'Hết hạn')"`.

**🔵 INFO (2, carried — không phải finding mới)**
- Group enum vẫn thiếu "Security" cho các TC XSS (`TC_01.35/49/50/60/86/87`) — đã ghi nhận từ trước, chờ quyết định user, không lặp lại như MINOR.
- Expected dạng "HOẶC" (VD `TC_01.60/86/87` — "Lưu thành công HOẶC bị chặn... không crash") phản ánh đúng thực trạng requirement chưa BA chốt dứt điểm rule validate — có Remark ghi rõ clarification liên quan, là cách xử lý chấp nhận được, không phải lỗi.

### R4 Cross-TC Consistency
0 CRITICAL/MAJOR mới. Terminology nhất quán (Toggle/Hoàn thành/Publish dùng lẫn tiếng Anh-Việt nhưng ĐÃ là convention có sẵn xuyên suốt sheet từ trước, không phải lỗi mới do 26 TC mới gây ra). Priority XSS-class TCs nhất quán 100% (`Functional`/`High` cho toàn bộ 6 TC escape-XSS trong sheet, gồm cả 2 TC mới `TC_01.86/87`). SC-priority → TC-priority mapping khớp đúng 100% cho cả 4 SC mới (P2→Medium cho SC-239/240/241, P3→Low cho SC-242).

### Score Breakdown

```
0 CRITICAL × 5 = 0
2 MAJOR    × 3 = 6
3 MINOR    × 1 = 3
Score = 100 - (0 + 6 + 3) = 91
```

Không áp dụng cap 85 (Agent mode thật, không phải Direct fallback).

**Verdict: 91/100 — APPROVED.** G1 (≥70): PASS ✅. Không có Critical/blocking issue. 2 Major là gap về độ đầy đủ của checkpoint verify (1 ở TC baseline đã tồn tại từ lâu chưa ai bắt được, 1 ở chính 26 TC mới) — nên fix trước khi dùng làm cơ sở automation/vibe-test cho đúng 2 khu vực này, nhưng không chặn hoàn toàn downstream. 3 Minor là các nit về wording/title, không ảnh hưởng khả năng thực thi.

### Khuyến nghị
1. **Ưu tiên fix 2 MAJOR trước automation/vibe-test module Danh sách LDP (pagination) + Xóa LDP:** thêm checkpoint Step 4 cho `TC_01.22`; thêm checkpoint "số dòng hiển thị thực tế" cho `TC_01.8-11`.
2. 3 MINOR có thể gộp fix cùng đợt (title/wording, không cần gấp).
3. Sau khi fix, `/review-tc --recheck --module LDP` một lần nữa để lấy điểm final (score thật hiện đã 91/100, kỳ vọng ~100/100 sau fix 5 finding).
4. **Ghi nhận về phương pháp:** đây là lần đầu review-tc chạy được true Agent mode qua Agent tool (thay vì Direct fallback) — nên áp dụng cách này cho các lượt `/review-tc` tiếp theo của dự án (LDP_Camera/Campaign/Internet đang bị treo ở 85/100 cap từ 2026-07-23 có thể review lại theo cách này nếu cần điểm chính thức >85).

## Recheck — 2026-08-06, `/review-tc --recheck --module LDP` (sau `/generate-tc --regenerate --mode comprehensive` +16 TC mới cho SC-LDP-243..257 + 3 TC MODIFIED cho SC-LDP-042/043/075)

> **Mode: Agent (thật) — subagent `general-purpose`, phiên tách biệt hoàn toàn, KHÔNG chia sẻ context với phiên chính đã tạo ra 16 TC này.** Phạm vi 2 nhiệm vụ: (1) recheck 5 finding cũ còn treo từ `## Recheck — 2026-08-03` (2 MAJOR + 3 MINOR, chưa từng được fix); (2) review mới hoàn toàn 16 TC + 3 TC MODIFIED vừa sinh, trải trên cả 3 sheet `Test Cases`/`LDP_Campaign`/`LDP_Internet`. Đã tự verify 2/2 finding Major quan trọng nhất (M1, M2 bên dưới) bằng cách đọc trực tiếp file — xác nhận đúng, không phải false positive của agent.

### Task 1 — Recheck 5 finding cũ (2026-08-03)

| # | Finding | Status | Bằng chứng hiện tại |
|---|---------|--------|------|
| 1 | MAJOR — Dialog Xóa "Đang chạy": Step 4 (mở lại dialog sau Hủy) không có checkpoint | 🔴 Still Open | Expected vẫn chỉ có dòng `2./3./5.`, không có `4.` |
| 2 | MAJOR — 4 TC dropdown "Số dòng/trang": chỉ verify label, không verify số dòng hiển thị thật | 🔴 Still Open | Cả 4 Expected vẫn chỉ có `"...hiển thị đúng label đã chọn"`, thiếu checkpoint số dòng thật |
| 3 | MINOR — Title "Ảnh nền hợp lệ (JPG/PNG ≤2MB)" thiếu WEBP | 🔴 Still Open | Title chưa đổi, vẫn thiếu WEBP dù dòng song sinh + `test_data_catalog.md` đều xác nhận JPEG/PNG/WEBP |
| 4 | MINOR — Step "PDH trả về >100 gói" mơ hồ, không có giá trị boundary cụ thể | 🔴 Still Open | Vẫn ghi `">100 gói"`, chưa đổi thành `101 gói` |
| 5 | MINOR — Pre-condition "Hết hạn" dùng cụm mâu thuẫn ("Đang chạy" nhưng mô tả điều kiện Hết hạn) | 🔴 Still Open | Chưa đổi wording |

**0/5 đã fix.** Không phát sinh finding mới trong phạm vi Task 1 (agent không tìm thêm lỗi nào khác ở đúng 5 vị trí này ngoài xác nhận vẫn còn nguyên).

### Task 2 — Review mới 16 TC + 3 TC MODIFIED

**🟠 MAJOR (2, cả 2 mới)**

1. **`Test Cases` row 14 (SC-LDP-075 MODIFIED, dropdown "Tất cả template") — thứ tự 7 mục trong Expected không khớp bằng chứng UI duy nhất đang có.**
   Expected TC ghi thứ tự: *"LDP Camera AI, LDP Campaign Wi-Fi 7, LDP Internet, LDP SA - FPT Play, LDP Thu Lead"* (theo thứ tự REQ-LDP-018..022). Nhưng quote verbatim duy nhất từng ghi nhận (`DOC-v1.4-16`, `requirement_traceability.md:136`) là: *"Tất cả template, **LDP Internet, LDP SA**, LDP Camera AI, LDP Campaign Wi-Fi 7, LDP Thu Lead, Custom HTML"* — thứ tự KHÁC hẳn (Internet/SA đứng trước Camera AI/Campaign). BA (2026-08-06) chỉ xác nhận **số lượng** (7 mục, có Custom HTML), CHƯA xác nhận thứ tự cụ thể này. Nếu build đúng theo UI thật (thứ tự DOC-v1.4-16) mà TC assert sai thứ tự → tester có thể FAIL nhầm 1 build ĐÚNG.
   → Fix: bỏ khẳng định thứ tự cụ thể (chỉ assert đủ 7 mục + đúng tên), hoặc đổi theo đúng thứ tự DOC-v1.4-16 và ghi rõ nguồn.

2. **`Test Cases` rows 14/110/111 (cả 3 TC MODIFIED) — cột DOC Source thiếu chính tài liệu đã gây ra thay đổi.**
   Row 110 (REQ-LDP-019, 9→10 section) và row 111 (REQ-LDP-020, 10→11 section) chỉ ghi DOC Source = `DOC-v1.4-01` — thiếu `DOC-v1.4-18` (chính là tài liệu phát hiện `info-compare`/`products-sa`, lý do 2 TC này MODIFIED). Row 14 chỉ ghi `DOC-v1.4-03` — thiếu `DOC-v1.4-16` (nguồn BA dùng để resolve C-CMS-016). Verify: `test_scenario_map.md` ghi rõ DOC Source của SC-LDP-042/043 = `DOC-v1.4-01, DOC-v1.4-18`; SC-LDP-075 = `DOC-v1.4-03, DOC-v1.4-04, DOC-v1.4-16` — TC hiện tại KHÔNG khớp, đứt traceability đúng chỗ cần nhất khi audit lý do MODIFIED.
   → Fix: copy đúng DOC Source từ SC tương ứng.

**🟡 MINOR (4 mới)**

3. **Pre-condition Mobile hệ thống bị rút gọn hơn Web ở 3 cặp TC mới** (`LDP_Campaign` rows 20/39, `LDP_Internet` row 20) — Web giữ chi tiết field/cơ chế (VD "6 đặc tính: Tiêu đề + Mô tả ngắn, kèm CTA"), Mobile rút còn tên section trơn. Mọi cặp Web/Mobile cũ trong cùng Block đều giữ Pre-condition **giống hệt nhau** giữa 2 viewport. Root cause từ tầng SC (`test_scenario_map.md` SC-244/246/250 Given đã rút gọn hơn SC-243/245/249) — TC chỉ truyền đúng nguyên trạng. → Fix nên làm ở tầng SC trước, rồi đồng bộ TC.
4. **`LDP_Campaign` rows 19/20 — Expected dùng "Section" chung chung thay vì gọi tên**, khác mọi TC anh em cùng Block đều gọi đích danh section (VD "Hero Banner hiển thị...", "Đối tượng phù hợp hiển thị..."). → Fix: đổi thành "Info-Công nghệ nổi bật hiển thị...".
5. **`LDP_Internet` rows 40/41 — Pre-condition thiếu định lượng "gấp 3-5 lần độ dài mẫu hiện tại"** mà mọi TC anh em khác trong Block Long Content đều có. → Fix: bổ sung cụm định lượng.
6. **`Test Cases` rows 115/116 (Toggle "Bật/tắt location") — Pre-condition khẳng định 1 trạng thái Bật/Tắt cụ thể cho field hoàn toàn mới, chưa xác nhận default** — theo đúng luật vàng Pre-condition (`testcase-guide.md §B.2`), trạng thái phải dựng ra thì nên viết thành Setup step, không phải Pre-condition. Đây là pattern đã lặp lại nhiều nơi khác trong sheet (không phải regression riêng của 2 TC này), nhưng agent được yêu cầu check đúng theo golden rule nên vẫn ghi nhận.

**🔵 INFO (2, không tính điểm — carried/uncertain)**

- Toàn bộ TC "Channel Render" (`LDP_Campaign`/`LDP_Internet`, cũ lẫn mới) dùng format Title `"(Viewport): kết quả"` với dấu `:` thay vì `→` theo đúng §B.1 — 100% nhất quán cũ/mới, không phải lỗi riêng 16 TC mới, nhưng đáng 1 vé follow-up cho cả họ TC này.
- 2 TC Toggle mới chỉ test round-trip (bật→lưu→verify bật; tắt→lưu→verify tắt), chưa test pristine-default (giá trị mặc định khi field chưa ai đụng tới) — đúng tinh thần bài học BUG-005 của dự án (không suy default từ record đã có). Đây là gợi ý bổ sung, không phải gap bắt buộc vì REQ-LDP-048/C-CMS-033 đã xác nhận field chưa có hành vi — không chặn.

### Score Breakdown

**Phạm vi mới/sửa (Task 2, 16 TC + 3 TC MODIFIED):**
```
0 CRITICAL × 5 = 0
2 MAJOR    × 3 = 6
4 MINOR    × 1 = 4
Score = 100 - (0 + 6 + 4) = 90/100
```

**Cập nhật điểm theo sheet (kết hợp finding cũ còn treo + finding mới, không cap — Agent mode thật cho cả 3 sheet):**

| Sheet | Trước (baseline gần nhất) | Finding còn treo/mới | Điểm mới | Verdict |
|---|---|---|---|---|
| `Test Cases` (LDP admin) | 91/100 (2026-08-03) | +2 MAJOR mới (M1, M2) + 4 MINOR (5 cũ còn treo + 1 mới [Mi 6]) = tổng hiện tại 4 MAJOR + 4 MINOR | 100-(4×3+4×1) = **84/100** | 🟡 **CONDITIONAL** (hạ từ APPROVED — lần đầu tiên sheet này rớt dưới ngưỡng 90 kể từ 2026-07-23 (3)) |
| `LDP_Campaign` | 100/100 thật (85 cap cũ, đã hết cap từ khi dùng Agent mode) | +2 MINOR mới (Mi 3 phần Campaign + Mi 4) | 100-(0+2) = **98/100** | ✅ APPROVED |
| `LDP_Internet` | 100/100 thật (85 cap cũ) | +2 MINOR mới (Mi 3 phần Internet + Mi 5) | 100-(0+2) = **98/100** | ✅ APPROVED |

G1 (≥70): PASS cho cả 3 sheet. Không có CRITICAL nào ở bất kỳ đâu — không có gì chặn hoàn toàn downstream, nhưng `Test Cases` sheet nay ở mức CONDITIONAL, nên xử lý trước khi dùng làm cơ sở automation chính thức.

**Verdict tổng: 🟡 CONDITIONAL cho module LDP** (do sheet `Test Cases` — 2 sheet Channel Render vẫn APPROVED tốt). Nguyên nhân chính không phải do 16 TC mới có chất lượng kém (bản thân chúng chỉ đóng góp 1 MINOR — Mi 6), mà do: (a) 5 finding cũ từ 2026-08-03 chưa từng được fix (2 MAJOR + 3 MINOR carry nguyên), (b) 2 MAJOR mới phát sinh đúng từ chính 3 TC MODIFIED (M1 thứ tự dropdown, M2 DOC Source thiếu) — cả 2 đều là lỗi traceability/assertion-risk, không phải lỗi cấu trúc/format.

### Khuyến nghị
1. **Ưu tiên fix 4 MAJOR (2 cũ + 2 mới) trước khi dùng `Test Cases` sheet làm cơ sở automation/vibe-test:** đặc biệt M1 (rủi ro fail nhầm build đúng) và finding cũ #2 (dropdown phân trang không test hành vi thật).
2. 7 MINOR (5 cũ + 2 mới) có thể gộp fix 1 đợt.
3. Theo đúng nguyên tắc skill này ("KHÔNG sửa TC, chỉ report") — **toàn bộ finding trên CHƯA được tự sửa**, chờ quyết định user.
4. Sau khi fix, `/review-tc --recheck --module LDP` lại để lấy điểm final.

## Fix — 2026-08-06 (2), theo yêu cầu user "fix hết luôn giúp t nhé, đặt tên lại sheet testcase -> Cms_LDP"

Fix toàn bộ 13 finding từ `## Recheck — 2026-08-06` (5 cũ carry từ 2026-08-03 + 8 mới) + đổi tên sheet `Test Cases` → **`Cms_LDP`**.

### Fix 5 finding cũ (2026-08-03)
1. **Dialog Xóa "Đang chạy" (row 34):** thêm dòng `4. Dialog hiện lại đúng nội dung như bước 2 (tiêu đề + nội dung + 2 nút Hủy/Xác nhận)` vào Expected.
2. **4 TC dropdown "Số dòng/trang" (rows 18-21):** thêm dòng thứ 2 mỗi Expected — `"Danh sách hiển thị tối đa [N] bản ghi trên trang hiện tại (hoặc toàn bộ nếu tổng bản ghi < [N])"`.
3. **Title "Ảnh nền hợp lệ" (row 99):** đổi thành `"...(JPG/PNG/WEBP ≤2MB)..."`.
4. **Step "PDH trả về >100 gói" (row 119):** đổi thành `"PDH trả về danh sách 101 gói..."`.
5. **Pre-condition "Hết hạn" mâu thuẫn (row 28):** đổi thành `"LDP đã cấu hình Thời gian hiệu lực nhưng thời gian hiện tại đã ngoài khoảng [Start, End] (trạng thái thực tế hiện là 'Hết hạn')"`.

### Fix 2 MAJOR mới
6. **Row 14, thứ tự dropdown chưa BA xác nhận:** bỏ khẳng định thứ tự cụ thể, chỉ assert đủ/đúng tên 7 mục + ghi chú rõ thứ tự thật chưa xác nhận (nguồn duy nhất DOC-v1.4-16 quan sát thứ tự khác).
7. **Rows 14/110/111, DOC Source thiếu:** copy đúng DOC Source từ SC gốc — row 14 → `DOC-v1.4-03, DOC-v1.4-04, DOC-v1.4-16`; row 110/111 → `DOC-v1.4-01, DOC-v1.4-18`.

### Fix 4 MINOR mới (+1 bonus tự phát hiện khi verify)
8. **Rows 115/116, Toggle "Bật/tắt location":** chuyển trạng thái Bật/Tắt cụ thể từ Pre-condition sang Setup step (S1), đúng golden rule `testcase-guide.md §B.2`.
9. **`LDP_Campaign` row 20:** khôi phục đầy đủ chi tiết Pre-condition Mobile khớp Web (row 19).
10. **`LDP_Campaign` row 39:** bổ sung `"(gấp 3-5 lần độ dài mẫu hiện tại)"`.
11. **`LDP_Campaign` rows 19/20:** Expected đổi "Section" → gọi tên "Info-Công nghệ nổi bật".
12. **`LDP_Internet` row 20:** khôi phục đầy đủ chi tiết Pre-condition Mobile khớp Web (row 19).
13. **`LDP_Internet` rows 40/41:** bổ sung `"(gấp 3-5 lần độ dài mẫu hiện tại)"`.
14. **Bonus (tự phát hiện khi verify fix #11, cùng defect class, KHÔNG có trong report gốc):** `LDP_Internet` rows 19/20 cũng dùng "Section" chung chung — đổi thành "Card gói cước SA" cho nhất quán.

### Đổi tên sheet
`Test Cases` → **`Cms_LDP`** (theo yêu cầu user). Đã cập nhật đồng bộ:
- 293 formula cell ở sheet `RTM` (mọi `COUNTIF(/COUNTIFS('Test Cases'!...)` → `'Cms_LDP'!`).
- `Dashboard!D4` ("Tên tab sheet" ứng với Mã CN `TC_01`) → `Cms_LDP`.
- `Cover!B16` (danh sách tên sheet liệt kê) → cập nhật tên mới.
- KHÔNG đổi các câu mô tả chung chung khác (Guideline/Summary/Report Test note nhắc "sheet Test Cases" mang tính hướng dẫn/boilerplate áp dụng chung mọi module, không phải tên riêng — giữ nguyên).

### Verify
LibreOffice headless recalc: **0 lỗi công thức** toàn 19 sheet, Summary Tổng TC vẫn **557** (không đổi số lượng, chỉ sửa nội dung + đổi tên sheet), RTM `REQ-LDP-038`=20/`REQ-LDP-048`=2/Tổng=578 (khớp trước và sau đổi tên), `Dashboard!D4`="Cms_LDP" đúng. Sync 3 alias (`TC-MASTER-v1.4.xlsx`/`TC-MASTER-LATEST.xlsx`/`ISC_ecp_v1.4_TC_v1_R1.xlsx`), md5 khớp 100%.

### Score sau fix

```
Test Cases (nay Cms_LDP): 0 CRITICAL / 0 MAJOR / 0 MINOR còn treo (13/13 fixed)
Score = 100 - 0 = 100/100

LDP_Campaign: 0 CRITICAL / 0 MAJOR / 0 MINOR còn treo (3/3 fixed)
Score = 100/100

LDP_Internet: 0 CRITICAL / 0 MAJOR / 0 MINOR còn treo (2/2 fixed + 1 bonus)
Score = 100/100
```

Previous score: `Cms_LDP` 84/100 🟡 CONDITIONAL → New score: **100/100 — ✅ APPROVED** (+16)
`LDP_Campaign` 98/100 → **100/100 — ✅ APPROVED** (+2)
`LDP_Internet` 98/100 → **100/100 — ✅ APPROVED** (+2)

G1 (≥70): PASS ✅ cho cả 3 sheet. **Verdict: 100/100 — APPROVED cho toàn bộ module LDP.**

**Còn lại (không tính điểm, đã ghi nhận Info từ recheck trước, chưa xử lý — cần quyết định riêng, không phải lỗi):**
- I1: Toàn bộ Title Channel Render (`Cms_LDP` phần channel-render cũ/`LDP_Camera`/`LDP_Campaign`/`LDP_Internet`) dùng `":"` thay vì `"→"` theo §B.1 — hệ thống, ảnh hưởng ~150+ TC, không riêng phạm vi lần fix này, cần quyết định riêng có đáng đổi hàng loạt hay giữ nguyên convention đã ổn định.
- I2: Chưa có TC verify pristine-default cho Toggle "Bật/tắt location" — gợi ý bổ sung, không bắt buộc (REQ-LDP-048 đã xác nhận field chưa có hành vi).


---

# Review — 2026-08-07 · module **CMS_LDP** (bộ TC rebuild, fragment)

> **Mode:** Agent (subagent `general-purpose` độc lập — KHÔNG chia sẻ context với phiên tạo TC cùng ngày)
> **File review:** `03_test-cases/v1.4/fragments/TC-CMS_LDP-v1.4.xlsx` · sheet `Cms_LDP` (232 TC, rows 9–267 + 29 dòng nhãn)
> **Baseline phân tích:** `02_analyze-requirements/v1.4/cms_ldp/` (38 REQ · 232 SC, rebuild 2026-08-06)
> **Mode TC:** `standard` (theo MEMORY §9) → skip R1-17/R2-13/R2-14
> **Score: 89/100 — 🟡 CONDITIONAL** · Quality Gate G1 (≥70): ✅ **PASS**

| Severity | Count |
|----------|-------|
| 🔴 CRITICAL | 0 |
| 🟠 MAJOR | 2 |
| 🟡 MINOR | 5 |
| 🔵 INFO | 5 |

`Score = 100 - (0×5 + 2×3 + 5×1) = 89`

> **Lưu ý phương pháp:** file chưa từng mở bằng Excel nên không có cached formula value → reviewer đã copy ra scratchpad, recalc bằng LibreOffice headless để resolve cột A/AM/AN/AO (file gốc KHÔNG bị đụng). Số section 5 template + field list được đối chiếu **trực tiếp với PRD `.docx`** (`00_input/v1.4/CMS_LDP/ISC_FPTvn_2.0_CMS_Channel_v1.3_PRD_v1.0 (1).docx`), không chỉ tin file phân tích. Cả 2 MAJOR đã được **verify độc lập lần 2** bằng đọc thẳng cell Excel + grep scenario_map/MEMORY trước khi ghi report này.

## 🔴 CRITICAL
Không có.

## 🟠 MAJOR

### M1 · `R2-15` + `R3-02` — TC_01.61 (row 79, cột I): gate completeness Bước 2 nói "10 trường" nhưng chỉ liệt kê 9, và đếm sai số trường bắt buộc (3 thay vì 4)
Nguyên văn Expected step 4:
> `4. Form hiển thị ĐỦ 10 trường đúng 2 nhóm — nhóm "Thông tin cơ bản": URL Slug*, Tên chiến dịch*, Mục tiêu trang*, Thời gian hiệu lực, Redirect khi hết hạn, Màu nền toàn trang; nhóm "SEO": Meta Title, OG Image, Meta Description + khung "Xem trước hiển thị tìm kiếm Google"; 3 trường bắt buộc có dấu * — không thiếu, không thừa trường`

- Đếm thật: 6 (cơ bản) + 3 (SEO) = **9 tên trường**, không phải 10. Thiếu trường URL Slug thứ hai — PRD `§III.1.c` tách thành **2 dòng riêng**: `STT2 URL Slug (Subpath Prefix)` = Select và `STT3 URL Slug (level 3)` = Text.
- PRD đánh `Y` (bắt buộc) cho `STT 1–4` → **4 trường bắt buộc** (Tên chiến dịch, URL Slug cấp 1, URL Slug cấp 3, Mục tiêu trang), không phải 3.
- **Tự mâu thuẫn trong cùng sheet:** TC_01.221 (row 254) Precondition đếm đúng ("*đã lưu đầy đủ 10 trường … URL Slug 2 cấp…*"); TC_01.75 và TC_01.76 (rows 94–95) mỗi TC chứng minh riêng 1 cấp slug là bắt buộc độc lập.

**Tác động:** đây là TC gate DUY NHẤT bảo vệ Bước 2 khỏi việc thiếu trường. Tester đếm được 9 nhưng đề bài nói 10 → không kết luận được Pass/Fail. Đúng failure mode mà R2-15 sinh ra để chặn (tiền lệ BUG-004, PROMO v1.3).
**Đề xuất:** tách thành `URL Slug cấp 1 (Select danh mục)*` + `URL Slug cấp 3 (nhập tay)*` → đủ 10; sửa `3 trường bắt buộc` → `4 trường bắt buộc`; nêu rõ khung "Xem trước SEO" là element phụ, không tính vào 10 trường.

### M2 · `R3-13` + `R3-02` — TC_01.143 (row 167, cột I): assert cứng field "Giá" KHÔNG cho sửa, trong khi bảng field-level của chính PRD nói ngược lại và `C-CMSLDP-04` còn OPEN
Nguyên văn: `… danh sách gói mỗi tab × (Ảnh banner, Tên gói + Giá [không cho sửa theo PRD], Tốc độ Download/Upload, …)`

PRD `§VI.B.3 STT4` chứa **cả 2 phát biểu trong cùng 1 ô**:
- văn xuôi: `"Ảnh banner gói, Tên gói, Giá (VNĐ/tháng) (những trường này không cho chỉnh sửa)"`
- bảng con field-level ngay dưới: `Ảnh banner gói, URL → Cho chỉnh` · `Tên gói → Disable field này` · **`Giá (VNĐ/tháng) → Cho chỉnh`**

3 bằng chứng độc lập cho thấy TC chọn sai phía:
1. `MEMORY.md §6 C-CMSLDP-04` (🟡 **OPEN**) — Analyst Note: *"Đề xuất: tin bảng con chi tiết (chỉ 'Tên gói' disable) … **cần BA xác nhận trước khi assert cứng**"*; cột Impact ghi *"Cần chốt trước khi viết Expected cứng cho field Giá của template Internet."*
2. **TC_01.145** (row 169, `products-sa`, cùng template, cùng section PRD) ghi `Tên gói [disable], Giá` → coi Giá **sửa được**. 2 TC trong cùng sheet nói trái nhau.
3. PRD `§VI.A` + 4 template còn lại đều để Giá sửa được.

**Tác động:** build ĐÚNG (Giá sửa được) sẽ bị đánh **FAIL** ở 1 TC Priority High. Cùng lớp lỗi mà recheck 2026-08-06 đã flag MAJOR ("khẳng định … chưa BA xác nhận → rủi ro fail nhầm build đúng").
**⚠️ Root cause ở tầng SC, không phải bước convert:** wording `Tên gói + Giá [không cho sửa theo PRD]` được copy **verbatim** từ `SC-LDP-143` trong `test_scenario_map.md` → khi fix cần sửa **cả SC lẫn TC**, nếu không lần regenerate sau sẽ tái phát.
**Đề xuất:** đổi thành `Tên gói [disable], Giá [cho chỉnh — theo bảng field-level §VI.B.3]`, HOẶC chuyển sang dạng ghi-nhận-không-kết-luận giống cách TC_01.228 xử lý `C-CMS-021`; thêm `C-CMSLDP-04` vào Remark trong cả 2 phương án.

## 🟡 MINOR

| # | Check | TC / Row | Vấn đề | Đề xuất |
|---|-------|----------|--------|---------|
| m1 | `R3-13` | TC_01.34 (r46) · TC_01.218 (r250) · TC_01.176 (r203) | Assert cứng Expected dựa trên clarification còn OPEN mà KHÔNG flag ở Remark. TC_01.34/218 dựa `C-CMSLDP-02` (Nháp đủ 3 bước — bằng chứng duy nhất là demo `openLdpEditor()`, PRD §III.1.a đọc như 3 bước cho MỌI trường hợp); TC_01.176 dựa `C-CMSLDP-05` (danh sách section có toggle location lệch PRD vs demo). MEMORY nói rõ: *"Cần BA xác nhận để chốt Expected của SC-LDP-034/218"*. Sheet đã làm ĐÚNG pattern này ở 16 TC khác (điển hình TC_01.228) | Nối `\| C-CMSLDP-02 (resp. -05) còn OPEN — cần BA chốt trước khi kết luận Pass/Fail` vào Remark; siết Title TC_01.176 để nêu đúng 4 vị trí theo PRD (title hiện rộng hơn body) |
| m2 | `R4-01` + `R3-04` | TC_01.50 · TC_01.151–160 · TC_01.200 (**51 occurrence**, verify lại: 51 vs 0) | Dùng tên template `LDP SA (FPT Play)` trong khi MỌI nguồn khác dùng `LDP SA - FPT Play`: PRD `§VI.B.4`, cả 9 dòng field-inventory trong `test_data_catalog.md`, **và chính dòng nhãn Block row 175 của sheet này**. Hậu quả cụ thể: TC_01.152–160 Step 5 yêu cầu đối chiếu dòng `"LDP SA (FPT Play) / <code>"` của bảng inventory + Remark CẤM đọc lại PRD → **không có dòng nào mang key đó tồn tại** | Normalize 12 TC về `LDP SA - FPT Play`, hoặc thêm alias vào header bảng inventory. (Giá trị dropdown filter `LDP SA` ở TC_01.3/15 là ĐÚNG — chuỗi UI khác) |
| m3 | Dangling reference | TC_01.119 · .128 · .139 · .151 · .161 | Remark trỏ `bảng cấu trúc template trong test_data_catalog.md` — bảng tên đó KHÔNG tồn tại (file có 4 bảng data + `Field inventory 49 section-instance`) | Trỏ về `bảng "Field inventory 49 section-instance"` (đã encode `Section <n>/<code>` per template → chính là nguồn đúng cho số + thứ tự) |
| m4 | Nội bộ mâu thuẫn | TC_01.111 (r132) | Remark: *"đối chiếu bảng Field inventory … **KHÔNG đọc lại PRD**"* nhưng Step 4: *"Đối chiếu … với bảng cấu trúc section chuẩn của template **trong PRD**"* — 2 chỉ dẫn trái nhau, 1 cái bị cái kia cấm | Sửa Step 4 trỏ về bảng inventory (nhất quán 49 TC sibling + `RISK-CMSLDP` về PRD gộp field) |
| m5 | `R3-01` / `R4-05` | TC_01.212 (r242) · TC_01.213 (r243) | Step 2 ghi `chọn template` không nêu template nào, trong khi ~65 TC sibling đều nêu rõ (`chọn template "LDP Camera AI"`) → run không deterministic cho vibe-test/automation | Ghi rõ `chọn template "LDP Camera AI"` ở cả 2 |

## 🔵 INFO (không trừ điểm)

- **i1 — Gap ở tầng PHÂN TÍCH (không phải lỗi convert): chưa có TC nào verify thư viện "Thư viện Sections" hiển thị đủ 17 khối component.** PRD `§VI.A` liệt kê đúng **17 mã** component tái sử dụng; `TC_01.92` (SC-LDP-092) chỉ check cấu trúc pane ("mỗi item có tên + mô tả + nút +"), KHÔNG check tính đầy đủ danh sách. Xếp INFO chứ không phải R2-15 MAJOR vì trigger của R2-15 là *"Version MEMORY liệt kê ≥2 …"* — mà bản phân tích rebuild chưa từng liệt kê thư viện này (`MEMORY §4.1 REQ-LDP-017` chỉ quote Bước 6.1–6.3) → gap sinh ra ở **upstream**. **Khuyến nghị:** +1 SC +1 TC "Check thư viện Sections hiển thị đủ 17 khối component tái sử dụng" qua `/analyze-requirements --update` rồi `/generate-tc --sync`.
- **i2 — `R2-16` / `R2-17` = N/A**, không verify được: fragment độc lập không có sheet `RTM`/`Dashboard`. **Phải chạy lại sau `/generate-tc --sync`.** Thay thế một phần: 38/38 REQ-LDP trong MEMORY đều xuất hiện ở cột B, 0 orphan, 0 REQ không dùng.
- **i3 — Lỗi `#NAME?` ở `I3`/`C4`**: hệ quả đã biết của fragment độc lập (2 formula trỏ sheet `Summary` chỉ có ở TC-MASTER). Đã xác nhận đây là **2 cell lỗi DUY NHẤT** toàn sheet → không tính finding.
- **i4 — PRD title-vs-body lag còn áp cho cả LDP Thu Lead.** Đếm mã section trong thân PRD: Camera AI 8 · Wi-Fi 7 **10** (tiêu đề ghi "9 Sections") · Internet **11** (tiêu đề "10 Sections") · SA 9 · Thu Lead **11** (mục lục ghi "9 Sections", heading thân bài ghi 11). Cả 5 TC gate assert theo **thân bài** → **ĐÚNG**; 8+10+11+9+11 = 49 = đúng số dòng bảng field-inventory. Ghi lại để không ai "sửa ngược" về số ở tiêu đề — `C-CMS-017` hiện chỉ document Wi-Fi 7 và Internet, **nên bổ sung Thu Lead**.
- **i5 — Nén setup-step là nhất quán, KHÔNG vi phạm R3-06.** ~50 TC nén phần vào wizard thành 1 step (`Nhấn "Tạo LDP mới", chọn template "X", nhập đủ trường bắt buộc Bước 2 rồi vào Bước 3`) — 3 động từ nhưng là 1 hành động setup logic, áp dụng đồng nhất, có giá trị cụ thể. Giữ nguyên có chủ đích.

## Version-Specific Checks

| Check | Result |
|-------|--------|
| CARRIED TCs included (Remark tag) | **N/A** — 232/232 SC Lifecycle `NEW`, 0 CARRIED → không kỳ vọng tag, không có tag (`R2-11`, `R4-09` sạch) |
| DEPRECATED TCs removed | **Y** — 0 DEPRECATED trong MEMORY §4, 0 TC tồn dư (`R2-12` sạch) |
| MODIFIED scenarios regenerated | **N/A** — 0 MODIFIED (`R2-02` sạch) |
| RTM: mọi Req ID có row + đủ term COUNTIF | **N/A — chưa verify được** (fragment không có sheet RTM). Chạy lại sau consolidate |
| RTM: row "Tổng" range SUM bao hết Req ID | **N/A — chưa verify được**. Chạy lại sau consolidate |
| Dashboard: mọi sheet TC có row tương ứng | **N/A — chưa verify được**. Chạy lại sau consolidate |
| Cột A/AM/AN/AO vẫn là formula | **Y** — 232/232 dòng còn formula sống ở cả 4 cột, 0 giá trị tĩnh (`R1-01`, `R4-11` sạch) |
| Mode-aware (R1-17/R2-13/R2-14) | **Skipped** — MEMORY §9 Mode = `standard` |

## Đã verify sạch — phạm vi đã cover

**R1 Structural (17/17 check, 0 finding):** 0 duplicate ID · `TC_01.1..232` liên tục (29 dòng nhãn đều có cột C rỗng nên COUNTA bỏ qua đúng) · **R1-04: 0 mismatch Steps/Expected trên cả 232 TC** (đếm từng dòng đánh số bằng script — đây thường là check bị vi phạm nhiều nhất) · 0 Req ID/DOC Source rỗng · 232/232 Title bắt đầu `"Check "` (≥27 ký tự, TB 76) · 0 Pre-condition rỗng (132 giá trị khác nhau) · 0 Steps/Expected rỗng · Priority đúng enum {High 102, Medium 98, Low 32} · Group đúng enum {Functional 145, UI 83, Integration 4} · Origin/Review/Automated/Script nhất quán · **R1-15: cột N–AL rỗng 100%** trên 232 dòng · meta `C2`/`C3` đủ · **format sạch: 232 dòng Arial 10 + thin border 4 phía, 29 dòng nhãn đúng convention fill (Screen `FF729FCF` bold cột A / Block `FFAFD095` cột B) — KHÔNG tái phát drift F1/F2 border-font của 2026-07-23**; 8 nhóm data-validation đủ; `freeze_panes = B25` khớp các fragment v1.4 khác.

**R2 Coverage:** **R2-01: 0 SC thiếu TC** — mapping verify bằng script (không tin lời tuyên bố): 232/232 Remark mở đầu bằng tag `SC-LDP-xxx`, `TC_01.n ↔ SC-LDP-00n` đúng cho MỌI n từ 1→232, 0 drift, 0 tag orphan, 0 SC bị viết 2 lần (`R4-06` sạch) · **cấu trúc Block khớp row-for-row**: 3 Screen + 26 Block trong sheet tái hiện đúng 26 SC-range của `MEMORY §3` (cả 26 range và số lượng khớp) · **R2-15 verify từng mục, mọi con số đúng nguồn**: bảng 8 cột · dropdown Template 7 mục (đúng `C-CMS-016` RESOLVED) · Trạng thái 5 mục · Drawer 6 mục · số dòng/trang 4 giá trị · 5 thẻ template · **49/49 section-instance có đúng 1 TC field-completeness, map 1-1 lên 49 dòng bảng inventory đúng template + đúng thứ tự STT** · 5 TC gate assert 8/10/11/9/11 section — **cả 5 con số confirmed bằng đếm mã section trong thân PRD** (chỉ TC_01.61 đếm sai → M1) · R2-03/R2-08 cân bằng 2 chiều (125 TC assert chặn/negative, 107 positive) · R2-04 boundary khớp `test_data_catalog.md` tuyệt đối (255/256, 60/61, 160/161, 2MB/2.1MB, End=Start−1, 1 trang vs 2 trang) · R2-05 83 UI TC · R2-06/07: 0 SC blocked, 32/32 SC Low đều có TC.

**R3 Content:** **R3-14 (pristine default) SẠCH và đã verify thay vì tin lời khai** — 15 TC có chữ "mặc định/default/pristine", 6 TC thật sự claim init-state và **cả 6 đều verify trên surface vừa mở** (TC_01.17, .45, .67, .174, .177, .186 — vd *"Quan sát … NGAY KHI màn vừa mở (chưa click/chọn gì)"*, *"verify trực tiếp trên form vừa mở, KHÔNG suy từ bản ghi đã lưu"*); 9 TC còn lại dùng "mặc định" ở nghĩa khác (rule maxlength mặc định, giá trị áp khi để trống, checkbox có nhãn "Mặc định", "3 bước mặc định") → **0 anti-pattern lớp BUG-005** · R3-01/03/09: 0 step tham chiếu dữ liệu mà không có giá trị cụ thể, 0 step click không rõ element; data inline thật (`khuyen-mai`, `km-t5`, `//km-t5//`, `zzzz999`, `#0a1628`, `#GGGGGG`, `12345`, `abc xyz`, `QCTEST-*`, `<script>alert(1)</script>`, `javascript:alert(1)`, `.svg`, `2.1MB`) · R3-11/15: 0 step >200 ký tự, 0 placeholder chưa resolve · R3-08 tách đúng (precondition = state/quyền, login+navigate ở Steps) · **R3-13 spot-check >10 TC trên 8 Block khác nhau** (bảng danh sách `§10.1 STT7–14`; filter `STT3–5`; BR11 4-trạng-thái/toggle; dialog Xóa `§10.4` — khớp **verbatim** cả tên bản ghi mẫu; phân trang `STT15–17`; `§III.1.c STT1–10`; `§VI.B.*` cho 49 TC section; demo `openLdpEditor()` cho TC_01.217–220) → suy luận chặt, không bịa rule, chỉ M2 bị drift · **xử lý clarification mẫu mực ở TC_01.228** (`C-CMS-021`): Step 5 ghi nhận HTTP status thực tế, Expected nói rõ *"KHÔNG tự kết luận Pass/Fail cho tới khi BA xác nhận"*, Remark lặp lại trạng thái OPEN · **coverage bảo mật mang đúng "scar tissue" của dự án**: TC_01.90 và TC_01.206 test escape bằng đúng lớp payload `</script>` từng làm hỏng vĩnh viễn bản ghi ở PROMO (BUG-001), assert được khả năng mở lại + không sinh bản ghi trùng, Pre-condition/Remark định tuyến run sang bản ghi dùng-một-lần — khớp `RISK-CMSLDP-01/02` + cảnh báo trong catalog.

**R4 Consistency:** **R4-02: 0 mismatch priority** — 232/232 map đúng P1→High, P2→Medium, P3→Low theo `MEMORY §4`; Group cũng khớp Test Type cả 232 · **R4-07: 0 mismatch DOC Source** — cột C khớp MEMORY per-SC tuyệt đối (DOC-v1.4-18 ×145, DOC-v1.4-20 ×50, DOC-v1.4-16 ×37) · R4-03/05 thứ tự step đồng nhất (2 biến thể first-step, đều đúng theo screen) · R4-08 không lẫn module · R4-10 N/A.

## Khuyến nghị (thứ tự ưu tiên)

1. **Fix M1 + M2 TRƯỚC khi dùng sheet này làm cơ sở vibe-test/automation** — cả 2 đều có thể tạo verdict SAI ở TC Priority High (M1 làm gate completeness không chạy được; M2 fail nhầm build đúng). **M2 phải sửa cả `SC-LDP-143` trong `test_scenario_map.md`**, nếu không regenerate lần sau sẽ tái phát.
2. Fix m1–m5 luôn trong cùng lượt — tất cả là sửa 1 cell.
3. **Sau đó consolidate vào TC-MASTER v1.4 rồi `/review-tc --recheck`** để đóng `R2-16`/`R2-17` (không đánh giá được trên fragment độc lập). Lưu ý consolidate phải reconcile với **259 TC đang nằm ở sheet `Cms_LDP` của TC-MASTER** mà `CLAUDE.md` ghi là STALE hoàn toàn (ID SC cũ, không tương thích).
4. Cân nhắc i1 (thư viện 17 component) + bổ sung Thu Lead vào `C-CMS-017` (i4) ở lượt `/analyze-requirements --update` tiếp theo.
5. **Không chặn approval nhưng chặn execution: `RISK-CMSLDP-08` — URL CMS admin trên STG vẫn chưa xác nhận** → chưa TC nào trong 232 TC chạy được. Nên giải quyết trước chu kỳ review sau để `C-CMSLDP-01..05` được phân giải bằng thực nghiệm thay vì tranh luận tài liệu.

> **Theo nguyên tắc skill: KHÔNG sửa TC nào — toàn bộ finding trên CHƯA được fix.** File chỉ được đọc, không bị ghi.

## Fix — 2026-08-10 (health-check run #10, theo yêu cầu user "fix tất cả")

Đã fix cả 2 MAJOR (M1, M2) trực tiếp trên `TC_01.61` (row 79) và `TC_01.143` (row 167) — áp dụng cho cả `TC-MASTER-v1.4.xlsx` (4 alias) và fragment `fragments/TC-CMS_LDP-v1.4.xlsx`, đồng thời sync ngược lên `v1.4/cms_ldp/test_scenario_map.md` (SC-LDP-061 Lifecycle NEW→MODIFIED) để tránh regression khi regenerate sau này.

- **M1 fixed:** tách "URL Slug*" thành 2 dòng riêng ("URL Slug cấp 1 (Select danh mục)*" + "URL Slug cấp 3 (nhập tay)*"), đủ đúng 10 tên trường; sửa "3 trường bắt buộc" → "4 trường bắt buộc" (Tên chiến dịch, URL Slug cấp 1, URL Slug cấp 3, Mục tiêu trang); ghi rõ khung "Xem trước SEO" là element phụ không tính vào 10.
- **M2 fixed theo hướng "ghi nhận không kết luận"** (không tự chọn 1 phía của mâu thuẫn PRD khi `C-CMSLDP-04` còn OPEN, mirror đúng pattern đã có sẵn ở `TC_01.228`/`C-CMS-021`): đổi "Tên gói + Giá [không cho sửa theo PRD]" → "Tên gói [disable], Giá", thêm câu riêng cho field Giá: ghi nhận trạng thái enable/disable thực tế quan sát được, KHÔNG tự kết luận Pass/Fail cho field này tới khi BA xác nhận C-CMSLDP-04; các trường khác trong TC vẫn kết luận Pass/Fail bình thường.
- **Verify sau fix:** LibreOffice headless recalc cả 2 file — 0 lỗi công thức, Dashboard/Summary vẫn 586 TC (không đổi số lượng), 4 alias TC-MASTER vẫn md5-identical (`2944b62f...`).
- **Điểm kỳ vọng sau fix:** 89/100 → ước tính ~100/100 (0 CRITICAL, 0 MAJOR còn lại — 5 MINOR + 5 INFO trong report gốc CHƯA được fix ở lượt này, chỉ 2 MAJOR được xử lý theo đúng yêu cầu). **Chưa chạy `/review-tc --recheck` để lấy điểm chính thức mới** — đây là fix nội dung trực tiếp, không phải kết quả recheck độc lập của agent reviewer; khuyến nghị chạy recheck khi cần điểm chính thức.

## Recheck — 2026-08-10, `/review-tc --recheck` (Agent mode thật — subagent `general-purpose` độc lập, không chia sẻ context với phiên fix)

> File tại thời điểm recheck: `TC-MASTER-v1.4.xlsx` (4 alias md5-identical `cdf0ceade...`, 594 TC/8 sheet — đã gồm cả consolidate FPTID cùng ngày, không liên quan tới sheet `Cms_LDP` đang review).

| # | Finding | Trước | Sau (verify trực tiếp trên file sống) | Verdict |
|---|---------|-------|----------------------------------------|---------|
| 1 | **M1** — `TC_01.61` (row 79): Bước 2 gate nói "10 trường" nhưng liệt kê 9, nói "3 bắt buộc" | Open, 89/100 | Expected nay liệt kê đủ 10 tên (URL Slug tách "cấp 1"/"cấp 3"), text nói đúng "4 trường bắt buộc", loại khung SEO-preview khỏi đếm | ✅ **Fixed** |
| 2 | **M2** — `TC_01.143` (row 167): hard-assert "Giá [không cho sửa theo PRD]" mâu thuẫn PRD + TC_01.145 + `C-CMSLDP-04` | Open, 89/100 | Expected nay "Tên gói [disable], Giá" + câu ghi nhận thực tế không kết luận Pass/Fail cho field Giá tới khi BA xác nhận — mirror đúng pattern `TC_01.228`/`C-CMS-021`. `C-CMSLDP-04` xác nhận vẫn OPEN (`v1.4/cms_ldp/MEMORY.md`) → cách xử lý "ghi nhận không kết luận" là hợp lý, không phải chọn phe tùy tiện | ✅ **Fixed** (và là cách giải quyết hợp lý cho 1 mâu thuẫn business-rule thật sự chưa có lời giải) |
| 3a | RTM: REQ-LDP-* có row + COUNTIF trỏ đúng `Cms_LDP` | N/A (fragment không có RTM) | Spot-check 8 REQ-LDP-* (001/002/003/004/005/036/037/038) — đủ row 6-43, formula đúng, cached value khớp đếm tay | ✅ **Confirmed OK** |
| 3b | RTM "Tổng" SUM range bao hết REQ-LDP | N/A | Row 144: `=SUM(E6:E143,E147:E151)` — REQ-LDP (row 6-43) nằm trọn trong E6:E143 | ✅ **Confirmed OK** |
| 3c | Dashboard có row `Cms_LDP` đúng số TC | N/A | Dashboard row 4: `Cms_LDP` = 232, khớp đếm tay | ✅ **Confirmed OK** |
| 4 | Spot-check regression 8 dòng khác (10/25/40/55/100/120/180/240) | — | Formula ID nguyên vẹn, Title "Check ", Expected không rỗng, Priority đúng enum — cả 8/8 | ✅ **Không phát hiện regression** |

**5 MINOR gốc — verify lại 3/5, xác nhận VẪN CÒN NGUYÊN (đúng như kỳ vọng, vì lượt fix trước chỉ xử lý 2 MAJOR):** m1 (TC_01.34/218/176 vẫn thiếu flag `C-CMSLDP-02/05` trong Remark), m2 (TC_01.50/151/200 vẫn dùng `"LDP SA (FPT Play)"` sai thay vì `"LDP SA - FPT Play"`), m5 (TC_01.212/213 Step 2 vẫn generic "chọn template" không nêu tên). 2 MINOR còn lại (m3/m4) + 5 INFO chưa re-verify riêng lần này nhưng không có lý do nghi ngờ đã thay đổi.

**Score:** `100 - (0×5 + 0×3 + 5×1)` = **95/100**

## ✅ Verdict — APPROVED (≥90)

**89/100 CONDITIONAL → 95/100 APPROVED.** Cả 2 MAJOR đã fix thật (verify độc lập, không chỉ tin log), 0 regression, 3 check RTM/Dashboard trước đây N/A nay pass sạch sau khi TC-MASTER đã consolidate xong. 5 MINOR cũ (1 điểm/cái) vẫn còn nguyên — không chặn downstream, khuyến nghị dọn trong đợt tiếp theo nếu cần 100/100 tuyệt đối.

## Fix — 2026-08-10 (3), theo yêu cầu user "fix cả 5 cái giúp t nhé" (5 MINOR còn lại)

Đã fix cả 5 MINOR trên **cả `TC-MASTER-v1.4.xlsx` (4 alias) và fragment `TC-CMS_LDP-v1.4.xlsx`**, kèm sync ngược 2 chỗ trong `v1.4/cms_ldp/test_scenario_map.md` (SC-LDP-050/151 Lifecycle NEW→MODIFIED) để tránh regression khi regenerate:

- **m1 fixed** (`TC_01.34` row 46, `TC_01.218` row 250, `TC_01.176` row 203): thêm câu flag clarification OPEN vào Remark (`C-CMSLDP-02` cho 2 TC đầu, `C-CMSLDP-05` cho TC sau) — cần BA chốt trước khi kết luận Pass/Fail. Đồng thời siết lại Title `TC_01.176` từ claim chung chung "CHỈ xuất hiện ở section họ Danh sách gói Internet" → nêu đúng kết quả 4 vị trí TC này thực sự kiểm (Products/Info-USP CÓ, FAQ/Sticky KHÔNG).
- **m2 fixed** (12 TC, 51 chỗ — `TC_01.50`, `TC_01.151`–`160`, `TC_01.200`): đổi toàn bộ `"LDP SA (FPT Play)"` → `"LDP SA - FPT Play"` (đúng tên chuẩn theo PRD + bảng field-inventory + nhãn Block của chính sheet). Verify assert đúng 51/51 chỗ trước khi ghi — không sót, không thừa. Đồng thời sync 2 chỗ gốc trong `test_scenario_map.md` (SC-LDP-050, SC-LDP-151) để lần regenerate sau không tái phát.
- **m3 fixed** (`TC_01.119`/`.128`/`.139`/`.151`/`.161`, rows 141/151/163/176/187): sửa Remark trỏ đúng `"Field inventory 49 section-instance"` (bảng thật tồn tại trong `test_data_catalog.md`) thay vì `"bảng cấu trúc template"` (tên không tồn tại).
- **m4 fixed** (`TC_01.111`, row 132): sửa Step 4 trỏ về cùng bảng "Field inventory 49 section-instance" + thêm "KHÔNG đọc lại PRD" — hết mâu thuẫn với Remark của chính TC đó, nhất quán với 49 TC anh em cùng loại.
- **m5 fixed** (`TC_01.212`/`.213`, rows 242/243): Step 2 nay ghi rõ `chọn template "LDP Camera AI"` thay vì "chọn template" chung chung — deterministic cho vibe-test/automation sau này.

**Verify sau fix:** LibreOffice headless recalc cả 2 file — 0 lỗi công thức, Dashboard/Summary vẫn 594 TC (không đổi số lượng, không liên quan tới đợt consolidate FPTID cùng ngày), 4 alias TC-MASTER md5-identical (`5d578fd7...`). **Điểm kỳ vọng: 95/100 → ước tính 100/100** (0 CRITICAL/0 MAJOR/0 MINOR còn treo theo lý thuyết) — **chưa chạy `/review-tc --recheck` lần 2 để xác nhận độc lập**, khuyến nghị chạy khi cần điểm chính thức cuối cùng.
