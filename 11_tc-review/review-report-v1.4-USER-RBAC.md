# TC Review Report — v1.4 module USER + RBAC (comprehensive mode)

> Generated: 2026-07-30 18:51
> Mode: Direct (fallback — review-agent/AGENT.md không tồn tại trong project này)
> TC-MASTER: 03_test-cases/TC-MASTER-LATEST.xlsx
> Raw score: 66/100 — Hiển thị: 66/100 — NEEDS REWORK

## Summary
| Severity | Count |
|----------|-------|
| CRITICAL | 4 |
| MAJOR | 4 |
| MINOR | 2 |
| INFO | 3 |

**Bối cảnh:** USER (69 TC, TC_03.1–69) và RBAC (23 TC, TC_04.1–23) đều ở `mode = comprehensive`. Cấu trúc TC-level (Testcase ID formula, duplicate ID, Steps/Expected/Priority/Group/Origin/Review/Automated field-completeness, Round data N-AL) **rất sạch** — chỉ 2/92 TC lệch quy ước. Vấn đề nghiêm trọng nhất nằm ở **tầng tổng hợp** (Coverage Matrix / RTM / Dashboard→Summary) chứ không phải tầng từng dòng TC — đúng loại lỗi mà lịch sử review project này từng bắt được ("fabricated round-execution data").

## Findings

### CRITICAL

**C1 — Summary/Dashboard: chỉ số "Đã chạy" bị fabricate 100%, dù 0 round nào từng chạy**
- Sheet/field: `Summary!C19:F22` (nguồn từ `Dashboard!AB6:AD7` + `Dashboard!AB34:AD34`)
- Issue: `Summary` báo **High 164/164 (100%) đã chạy, Medium 144/144 (100%), Low 35/35 (100%)** — tức toàn bộ 343 TC (gồm cả 69 TC USER + 23 TC RBAC) được báo là đã thực thi. Nhưng Round data (cột N-AL) **rỗng hoàn toàn trên cả 2 sheet USER và RBAC** (đã verify không có 1 giá trị nào), và cột `Dashboard!K` ("Chưa chạy") của chính USER/RBAC lại đúng — báo 69/69 và 23/23 chưa chạy. Root cause: công thức `Dashboard!AB6` = `COUNTIFS(...,USER!$AO$7:$AO$500,"<>")` — tiêu chí `"<>"` trong Excel/LibreOffice khớp với MỌI ô có công thức (kể cả công thức trả về chuỗi rỗng `""`), không phải chỉ ô thật sự có giá trị Pass/Fail/Block. Vì cột AO (Status) của toàn bộ 92 TC USER+RBAC đều là công thức `=IFERROR(...,"")`, COUNTIFS đếm nhầm TẤT CẢ 92 dòng là "đã chạy".
- Failure scenario: PM/QC Lead mở `Summary` để ra quyết định GO/NO-GO trước khi test thật sự bắt đầu — thấy "100% đã chạy" và tin rằng USER+RBAC đã pass toàn bộ, trong khi thực tế **0 test case nào được thực thi**. Đây đúng dạng lỗi "fabricated round-execution data" đã từng bị bắt ở review trước của project.
- Suggested fix: sửa criteria COUNTIFS từ `"<>"` thành `"<>" & ""`  hoặc dùng `COUNTIF(range,"?*")` (khớp ký tự thật, loại trừ formula-blank) — áp dụng cho toàn bộ cột `Dashboard!AB:AD` (không riêng USER/RBAC, toàn bộ 7 sheet).

**C2 — RTM: công thức cột Fail (H) và %phủ (I) lệch 1 dòng cho TOÀN BỘ 18 Req USER+RBAC**
- Sheet/field: `RTM!H38:H63` và `RTM!I38:I63` (bao trùm đúng REQ-RBAC-001..006 hàng 38-43 và REQ-USER-001..012 hàng 52-63; hàng 44-51 là TAG cũng dính nhưng ngoài phạm vi review này)
- Issue: Công thức cột H (Fail count) tham chiếu `$B(row-1)` thay vì `$B(row)` — ví dụ `RTM!H42` (REQ-RBAC-005) đang dùng `COUNTIFS(...,"*"&$B41&"*",...)` (tức đang đếm Fail của REQ-RBAC-004, không phải REQ-RBAC-005). Cột I (`% phủ`) cũng lệch tương tự: `RTM!I42` = `=IFERROR(F41/E41,0)` thay vì `F42/E42`. Đã verify cột E/F/G (Số TC/Đã chạy/Pass) đều ĐÚNG (tham chiếu đúng dòng) — chỉ H và I bị lệch, và lệch đúng 26/26 dòng trong dải 38-63 (100% các Req USER+RBAC bị ảnh hưởng), trong khi dải LDP (hàng 6-37, 64-76) không bị lỗi này.
- Failure scenario: khi bắt đầu chạy test thật và có TC Fail, RTM sẽ hiển thị Fail count/% phủ SAI cho đúng Req đang cần theo dõi nhất (vd REQ-USER-005 Unique Email fail nhưng RTM báo Fail thuộc REQ-USER-004; REQ-RBAC-005 sai lệch tương tự) — gây nhầm lẫn khi debug/prioritize fix.
- Suggested fix: sửa lại `$B41`→`$B42` (và tương tự cho toàn dải 38-63) trong cả 2 công thức H và I; nên rà thêm dải TAG (44-51) vì cùng root cause copy-paste-down.

**C3 — TC_03.38: Steps 2 bước nhưng Expected chỉ có 1 dòng đánh số**
- Sheet/field: `USER!H56` (Steps) / `USER!I56` (Expected)
- Issue: Steps = "1. Chọn 'Biên tập viên'... / 2. Lưu" (2 bước đánh số) nhưng Expected chỉ có "1. Lưu thành công..." — không có dòng số 2. Toàn bộ 67/69 TC còn lại trong sheet USER tuân thủ chặt quy ước 1 Step = 1 Expected tương ứng (đã verify bằng script đối chiếu số thứ tự lớn nhất Steps vs Expected trên cả 92 dòng — chỉ 2 dòng lệch, cả 2 đều ở USER).
- Failure scenario: tester thực thi theo Steps sẽ không biết cần verify riêng kết quả của bước 1 ("dropdown đã đổi giá trị chưa") trước khi làm bước 2 — vi phạm nguyên tắc mỗi step có expected riêng để checkpoint từng bước (đúng gap mà `v1.4/MEMORY.md` từng nhắc tới ở update 2026-07-23 "thiếu checkpoint validate từng bước").
- Suggested fix: thêm dòng "2. Danh sách hiển thị đúng Vai trò 'Biên tập viên' cho tài khoản này" hoặc gộp lại Steps thành 1 dòng nếu chủ đích là 1 hành động.

**C4 — TC_03.39: cùng lỗi cấu trúc như C3**
- Sheet/field: `USER!H57` / `USER!I57`
- Issue: giống hệt C3, áp dụng cho case gán "Viewer".
- Failure scenario: tương tự C3.
- Suggested fix: tương tự C3.

### MAJOR

**M1 — Coverage Matrix: dòng tổng "Total TCs derived" sai số học (91 thay vì 92)**
- Sheet/field: `Coverage Matrix` (dòng ghi chú tổng, dưới bảng RBAC)
- Issue: ghi "Total TCs derived (baseline + comprehensive, cả 2 module): 91 (USER 69 + RBAC 23)" — nhưng 69+23 = **92**, không phải 91. Đếm trực tiếp trên sheet USER/RBAC xác nhận đúng 69 và 23 TC (=92 tổng).
- Failure scenario: ai đối chiếu nhanh con số tổng trên Coverage Matrix với Dashboard (đúng 69/23) sẽ thấy lệch 1, gây nghi ngờ không cần thiết hoặc bỏ sót thật sự khi tin vào con số sai.
- Suggested fix: sửa "91" → "92".

**M2 — Coverage Matrix: cột "Total TCs" của RBAC cộng ra 22, thiếu 1 TC so với thực tế 23**
- Sheet/field: `Coverage Matrix` (12 dòng SC-RBAC-001..012, cột L "Total TCs")
- Issue: tổng cột L cho 12 dòng SC-RBAC = 22 (3+1+3+3+5+1+1+1+1+1+1+1), nhưng sheet RBAC có 23 TC thật. TC bị thiếu là `TC_04.9` ("Check ma trận Phân quyền tính năng hiển thị đủ 4 hàng module thuộc phạm vi v1.4", Req=REQ-RBAC-005) — không được cộng vào bất kỳ dòng SC nào trong Coverage Matrix.
- Failure scenario: người đọc Coverage Matrix tin rằng RBAC coverage = 22/22 = 100% đầy đủ, không biết có thêm 1 TC nằm ngoài bảng theo dõi — làm giảm độ tin cậy của chính sheet dùng để chứng minh coverage.
- Suggested fix: thêm dòng hoặc cột ghi nhận TC_04.9, cộng lại tổng RBAC = 23 (đồng bộ với finding M1 luôn).

**M3 — TC_04.9 không có SC gốc trong `rbac/test_scenario_map.md` — orphan ở tầng truy vết kịch bản**
- Sheet/field: `RBAC!row17` (`TC_04.9`) so với `02_analyze-requirements/v1.4/rbac/test_scenario_map.md` (chỉ có SC-RBAC-001..012)
- Issue: TC_04.9 là 1 "Field/column completeness check" hợp lệ về nội dung (đúng tinh thần rule R2-15 project đã thêm sau BUG-004/gap "dropdown filter Template" — xem `CLAUDE.md` mục 2026-07-22 (5)), nhưng KHÔNG có SC ID tương ứng nào được thêm vào `rbac/MEMORY.md`/`test_scenario_map.md` trước khi generate — khác với tiền lệ chính project này đã tự đặt ra (case SC-LDP-075 luôn được thêm SC formal trước khi sinh TC hoàn chỉnh). USER's TC_03.1 (cùng dạng remark) may mắn map đúng vào SC-USER-001 sẵn có nên không bị vấn đề này.
- Failure scenario: TC_04.9 hiện chỉ truy vết được tới REQ-RBAC-005 (qua RTM), không truy vết được tới 1 Scenario cụ thể trong test_scenario_map.md — nếu sau này REQ-RBAC-005 bị sửa/xóa hoặc audit lại theo SC, TC_04.9 dễ bị bỏ sót vì không nằm trong danh sách 12 SC chính thức.
- Suggested fix: thêm `SC-RBAC-013` (Field/dropdown-row completeness — ma trận đủ 4 hàng module) vào `rbac/MEMORY.md` + `test_scenario_map.md` + Coverage Matrix, theo đúng quy trình đã dùng cho SC-LDP-075.

**M4 — Coverage Matrix: ghi chú "Most-applied technique" tính sai số lượng B6 EG và B1 EP**
- Sheet/field: `Coverage Matrix` (dòng "Most-applied technique")
- Issue: ghi "Most-applied technique: B6 EG (USER 17 TC + RBAC 2 TC = 19); B1 EP (USER 12 + RBAC 4 = 16)". Đếm trực tiếp remark `Technique: EG-*` trên sheet USER = **24** (không phải 17: TC_03.4/5/6/7/8/9, 42/43/44/45/46/47, 49/50/51/52/53/54/55, 59/60/61, 65/67), RBAC = 2 (đúng) → tổng EG thật = **26**, không phải 19. Tương tự B1 EP: USER = 12 (đúng), RBAC = **6** (TC_04.11/12/14/15/20/21), không phải 4 → tổng EP thật = **18**, không phải 16.
- Failure scenario: check R2-14 (over-application 1 technique >70%) dựa trên số liệu sai này sẽ ra kết luận sai — may mắn %thật (26/56 derived ≈ 46%) vẫn dưới ngưỡng 70% nên không đổi verdict, nhưng số liệu công bố trên chính sheet dùng để tự-audit lại sai.
- Suggested fix: tính lại và sửa dòng ghi chú tổng hợp kỹ thuật.

### MINOR

**N1 — Priority không nhất quán giữa các TC cùng kỹ thuật EG-sql (SQL meta-character)**
- Sheet/field: `USER!E17` (TC_03.8, Priority=Medium) vs `USER!E63` (TC_03.45) và `USER!E70` (TC_03.52) (Priority=High)
- Issue: cả 3 TC đều gắn `Technique: EG-sql`, cùng test SQL meta-character injection, nhưng TC_03.8 (ô tìm kiếm, read-only) = Medium trong khi TC_03.45/52 (field Họ tên/Email, ghi vào DB) = High. Có thể có lý do hợp lý (write-path rủi ro cao hơn read-path), nhưng KHÔNG có ghi chú nào trong Remark giải thích sự khác biệt này, nên không phân biệt được đây là chủ ý hay sai sót.
- Suggested fix: bổ sung 1 dòng note ngắn trong Remark của TC_03.8 giải thích lý do Medium (read-only, không ghi DB) để tránh hiểu nhầm khi review sau này.

**N2 — Remark của 2 TC "completeness check" (TC_03.1, TC_04.9) không theo format `Technique: <tag>` chuẩn của comprehensive-mode**
- Sheet/field: `USER!AP9` (TC_03.1), `RBAC!AP17` (TC_04.9)
- Issue: cả 2 TC đều là dạng "derived" (gap-check R2-15), Remark ghi "Field/column completeness check — auto-derived (xem generate.md Step 3b)" thay vì literal `Technique: <tag>` như 46/23 TC derived khác trong 2 sheet này.
- Suggested fix: chuẩn hoá thành `Technique: FieldCompleteness` (hoặc tag tương đương) để nhất quán với toàn bộ Remark column, hỗ trợ script/report tự động lọc theo kỹ thuật.

### INFO

**I1 — RTM dòng "Tổng" (row 77) cột H (Fail) chỉ SUM(H6:H67), bỏ sót 9 dòng REQ-LDP-037..045 (row 68-76)**
- Cùng root-cause class với C2 (lỗi copy-down dải công thức RTM) nhưng KHÔNG ảnh hưởng USER/RBAC (các dòng đó nằm trong 6-67, đã được cộng đủ) — chỉ ảnh hưởng module LDP, ngoài phạm vi review này. Ghi nhận để người phụ trách LDP biết.

**I2 — RTM dòng "Tổng" (row 77) cột I (%phủ) dùng `F68/E68` thay vì `F77/E77`**
- Tương tự I1, công thức % phủ tổng của toàn workbook đang tính nhầm bằng số liệu của 1 Req đơn lẻ (REQ-LDP-037) thay vì tổng thật — không ảnh hưởng trực tiếp USER/RBAC nhưng làm sai chỉ số "RTM total coverage %" toàn workbook (R2-10).

**I3 — R2-09/R2-10 (%phủ RTM theo module, tổng coverage) hiện = 0% cho USER/RBAC**
- Đây là trạng thái ĐÚNG kỳ vọng (chưa có round nào chạy thật — xem C1), không phải defect, chỉ ghi nhận theo checklist.

## Version-Specific Checks
| Check | Result |
|-------|--------|
| Coverage Matrix sheet present + covers both modules | Y (có mặt, có dòng cho toàn bộ 23 SC-USER + 12 SC-RBAC — nhưng xem M1/M2/M4 về sai số liệu tổng hợp) |
| RTM: every Req ID has a row + COUNTIF term for USER/RBAC sheets | Y (đủ 6 REQ-RBAC + 12 REQ-USER, cột E/F/G đều có term `USER!...` và `RBAC!...`) |
| RTM Tổng SUM range includes USER/RBAC rows | Y (E77/F77/G77 = SUM(...6:76) bao trùm dòng 38-63; riêng H77 bỏ sót dòng 68-76 nhưng đó là LDP, xem I1 — không ảnh hưởng USER/RBAC) |
| Dashboard: USER + RBAC rows present, tab names match exactly | Y (row6 "USER"→69 TC, row7 "RBAC"→23 TC, tên tab khớp 100% với tên sheet thật) |
| Column A/AM/AN/AO still formulas (not overwritten) | Y (xác nhận trên toàn bộ 92 dòng TC, không có static value nào) |
| Round data (N-AL) empty everywhere (no premature execution) | Y (0 giá trị non-empty trên cả 92 dòng × 25 cột round) |
| Remark (AP) has `Technique:` tag on every derived TC | N một phần (xem N2 — TC_03.1/TC_04.9 dùng remark khác format; 100% TC derived còn lại đều đúng format) |

## Score Breakdown
Score = 100 - (CRITICAL×5 + MAJOR×3 + MINOR×1) = 100 - (4×5 + 4×3 + 2×1) = 100 - (20 + 12 + 2) = **66**
Quality Gate G1: **FAIL** (threshold ≥70)

**Ghi chú đánh giá:** phần lớn điểm bị trừ đến từ tầng **tổng hợp/dashboard** (Coverage Matrix, RTM, Summary) chứ không phải nội dung từng TC — nội dung Steps/Expected/test data của cả 92 TC USER+RBAC nhìn chung chất lượng tốt, bám sát `test_data_catalog.md`, có precondition pristine-state rõ ràng cho các case "mặc định" (đúng bài học BUG-005 đã rút ra trước đó). Ưu tiên fix trước khi APPROVED: **C1** (fabricated 100% execution — rủi ro cao nhất cho quyết định GO/NO-GO) và **C2** (RTM Fail/%phủ lệch dòng) vì cả 2 sẽ âm thầm cho số liệu sai ngay khi bắt đầu chạy test thật.
