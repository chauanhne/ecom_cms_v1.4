# Health Check Report — v1.4 (FULL, toàn bộ version) — Run #10

> Generated: 2026-08-10
> Mode: **FULL + VERSION v1.4** — đọc trực tiếp MASTER-MEMORY/PIPELINE/bug-index + 3 agent độc lập (module MEMORY audit, MASTER-MEMORY §3/§8c audit, TC-MASTER Excel parse qua LibreOffice headless recalc thật)
> Scope: **TOÀN BỘ v1.4 — 9 module analyze** (cms_ldp, cms_ldp_channel, cms_ldp_t45, tag, user, rbac, internet-fullflow, phonggiaodich, fptid)
> Run #10 (trước đó: run #9 2026-08-07 + 3 fix follow-up cùng ngày [FIX C1 / FIX W1 / FIX W-A + chốt bỏ W5] · run #7/#8 · run #5/#6 2026-08-03 · run #1/#2 2026-07-21/22)
> **Không có thay đổi nào trên đĩa giữa 2026-08-07 18:33 (giờ file cuối cùng) và hiện tại** — run này về bản chất là "đã fix được gì trong 3 fix follow-up, còn lại gì" + đào sâu thêm 1 lượt độc lập.

## Delta so với run #9 (đối chiếu bằng cách đọc trực tiếp file sống, không tin lại log)

| Hạng mục | run #9 | Run #10 (verify độc lập) |
|---|---|---|
| **C1** (alias trỏ sai) | 🔴 OPEN | ✅ **RESOLVED** — 4 file (`TC-MASTER-v1.4.xlsx` / `-v2.xlsx` / `ISC_ecp_v1.4_TC_v2_R1.xlsx` / `TC-MASTER-LATEST.xlsx`) md5 giống hệt `1e4a5aa0747986e8849f6a4858704ed9`; `ISC_ecp_v1.4_TC_v1_R1.xlsx` (707 TC bộ cũ) đã nằm ở `_archive/`, md5 `0618458a...` khác hẳn — đúng thiết kế |
| **W1** (PHONGGIAODICH 53 vs 51) | 🟡 OPEN | ✅ **RESOLVED** — parse Excel độc lập xác nhận sheet `PHONGGIAODICH` = 51 TC, khớp target |
| **W5** (thiếu sheet Coverage Matrix) | 🟡 OPEN | ✅ **CLOSED (by design)** — user đã chốt 2026-08-07 (3) "không cần sheet này trên master"; **health-check từ nay KHÔNG báo lại theo đúng note đã ghi trong MASTER-MEMORY §6** |
| C2, C3, C4, C5, W2, W3, W-B, W-C, W7, W9 | 🔴/🟡 OPEN | **Vẫn OPEN, verify lại độc lập bằng dữ liệu sống** — xem chi tiết dưới |
| md5 file TC-MASTER | `46e20bb1...` (lúc fix C1) | `1e4a5aa0...` — **khác, nhưng KHÔNG phải lỗi**: nội dung đã bị sửa tiếp bởi chính W1+W-A sau khi C1 được fix, nên hash đổi là đúng. Alias vẫn nhất quán 4/4. |
| **🆕 Phát hiện mới ở run này** | — | **C6** (CRITICAL — file giao hàng 0 cached formula value) + **W-D** (RTM Tổng lệch +21) + tình tiết mới cho C5 (2 BLOCKER thật trong `cms_ldp_t45`) |

## 🔴 CRITICAL (5) — 4 carry (nguyên trạng) + 1 mới

### C2 — `MASTER-MEMORY §1` + `§3` dòng Tổng vẫn stale (carry, drift lần 6)

Đọc trực tiếp §1 (dòng v1.4): vẫn ghi **"333 REQ / 290 SC"** cho tổng v1.4, và mô tả Analyze Folder vẫn liệt kê cấu trúc CMS cũ (`v1.4/ (CMS: LDP+TAG+USER+RBAC)`), **không hề nhắc `cms_ldp`/`cms_ldp_channel`/`cms_ldp_t45`**. §3 dòng Tổng (theo agent audit) vẫn dùng cơ số "LDP 407" (bộ đã bị **archive** ngày 2026-08-06) thay vì `cms_ldp` 232 + `cms_ldp_channel` 174 + `cms_ldp_t45` 109 = 515 (thay thế 407).
**Đúng phải là:** 200 lineage (v1.0/v1.3/INET-FULLFLOW) + 561 CMS v1.4 (`cms_ldp` 232 + `cms_ldp_channel` 174 + `cms_ldp_t45` 109 + `tag` 10 + `user` 23 + `rbac` 13) + 8 EXTRA + 27 PHONGGIAODICH (xem W2) + 8 FPTID = **804 SC active** — con số này đã được run #9 tính ra và **vẫn chưa được ghi lại vào §1/§3**.
**Fix:** `/analyze-requirements --update` 1 lượt sync §1 (Tổng DOC/REQ/SC) + §3 (dòng Tổng, xoá tham chiếu "LDP 407", thêm 3 dòng `cms_ldp`/`cms_ldp_channel`/`cms_ldp_t45`).

### C3 — `CMS_LDP_T45` (40 REQ / 109 SC) không đăng ký ở registry nào + 0 TC (carry)

0 mention trong MASTER-MEMORY §1/§3, `v1.4/MEMORY.md` (bản gộp cũ), và **CLAUDE.md** (xác nhận trực tiếp — quét toàn bộ nội dung CLAUDE.md hiện tại, 0 hit cho "cms_ldp_t45" hoặc "cms_ldp_channel"). 0 TC được generate. Nội dung nội bộ 3 file phân tích (MEMORY/traceability/scenario_map) tự nhất quán 100% (109 SC = 61 LDP-SA + 48 LDP-ThuLead, ID liên tục) — vấn đề nằm ở **đăng ký** và **nguồn** (xem C5), không ở chất lượng nội dung.

### C5 — `CMS_LDP_T45`: nguồn tài liệu KHÔNG tồn tại + MỚI phát hiện có 2 BLOCKER thật chưa xử lý (carry, compound)

3 DOC viện dẫn (`DOC-v1.4-21/22/23` — 2 wireframe Figma + 1 HTML demo) **0/3 có file trên đĩa**, tự khai trong chính `cms_ldp_t45/MEMORY.md` (dòng 31-33, §10 dòng 686-688). Đây đúng là lỗi đã khiến bộ `LDP` gốc bị archive 2026-08-06 (`_archive/ldp-2026-08-06/README.md`: *"2 nguồn viện dẫn đã mất file"*) — module này đang lặp lại nguyên mẫu lỗi đó.
**🆕 Tình tiết mới (agent module-audit phát hiện, KHÔNG có trong run #9):** module này còn có **12 clarification OPEN**, trong đó **2 cái là BLOCKER thật** (`C-LDPSA-4`, `C-LDPSA-8`) và **2 cái khác dù ghi "Partially Resolved" vẫn giữ hiệu ứng chặn** (`C-LDPSA-7`, `C-LDPTL-4`) — nghĩa là ngay cả khi có lại được 3 file nguồn, module vẫn chưa đủ điều kiện generate-tc sạch cho tới khi 2-4 clarification này được giải quyết.
**Bối cảnh nguồn gốc:** module được merge 2026-08-07 từ 1 bundle do 1 QC khác soạn ngoài project (dùng project context giả định), tương tự cách `phonggiaodich` từng được merge — khác biệt quan trọng: `phonggiaodich` đã qua đối chiếu verbatim + đổi DOC-ID + xác nhận nghiệp vụ trước khi merge chính thức, còn `cms_ldp_t45` merge xong nhưng **chưa đối chiếu được vì nguồn đã mất**.
**Fix (thứ tự bắt buộc):** (1) xin lại 3 file nguồn từ QC kia → lưu vào `00_input/v1.4/LDP/template 4 5/`; (2) giải quyết 4 clarification còn hiệu ứng blocker; (3) mới đăng ký vào MASTER-MEMORY (C3) rồi generate-tc. **Không làm bước nào trước bước (1)** — nếu generate 109 TC trước, toàn bộ TC thừa hưởng rủi ro "không truy được nguồn".

### C4 — 5 REQ orphan trong RTM/TC (carry)

`REQ-CO-013/014/015` + `REQ-COMMON-015/023` — xuất hiện trong RTM (có row) và trong 3 TC End-to-End của sheet `INET_FULLFLOW`, nhưng **không tồn tại trong bất kỳ file `analyze-requirements` nào** (v1.3 CO tối đa `REQ-CO-008`, v1.0 COMMON tối đa `REQ-COMMON-011`). Nghi lỗi đánh máy phát sinh khi generate-tc tạo TC E2E — RTM đã đánh dấu "[Không xác định... cần BA/QC xác nhận]" nhưng chưa ai xác nhận.

### 🆕 C6 — TC-MASTER v1.4 (file giao hàng, cả 4 alias) đang có **0 cached formula value** trên đĩa

Parse trực tiếp bằng `openpyxl(data_only=True)` trên chính 4 file alias hiện hành (không phải bản scratch-copy): cột A (Testcase ID), toàn bộ `Dashboard`, `Summary`, `RTM` đều trả về `None` — nghĩa là **nếu một công cụ/người mở file này bằng bất kỳ cách nào không tự động recalc** (ví dụ đọc bằng `openpyxl` thuần, hoặc 1 số preview tool), họ sẽ thấy cột Testcase ID trống trơn và Dashboard/RTM trống trơn, dù formula vẫn còn nguyên vẹn.
**Mâu thuẫn trực tiếp với nhiều dòng log trong MASTER-MEMORY §6** khẳng định "đã verify LibreOffice headless recalc" cho đúng các file này (Fix C1, Fix W1, Fix W-A). Sau khi ép recalc 1 bản copy qua `soffice --headless`, số liệu đều đúng (586 TC, breakdown khớp) — **tức formula và data đều ĐÚNG, chỉ là cached value chưa từng được lưu đè vào chính file giao hàng.**
**Nghi ngờ root cause:** đây là **tái phát của đúng 1 anti-pattern đã tự ghi nhận 1 lần trước đó** trong `review-report-v1.4.md` (dòng 89, review 2026-07-21): *"CHANGELOG dòng REBUILD claim đã verify bằng LibreOffice headless recalc — claim này KHÔNG khớp với trạng thái file thật đang review"* — và cũng khớp với cách review-tc 2026-08-07 tự mô tả phương pháp của chính nó: *"file chưa từng mở bằng Excel nên không có cached formula value → reviewer đã copy ra scratchpad, recalc bằng LibreOffice headless để resolve... (**file gốc KHÔNG bị đụng**)"*. Tức là: nhiều bước "verify recalc" trong lịch sử project này **chỉ recalc 1 bản copy để kiểm tra số liệu, không lưu đè kết quả recalc vào chính file sẽ giao**, nên log ghi "đã verify recalc" dễ gây hiểu lầm là file đã ở trạng thái sẵn sàng mở trực tiếp.
**Impact:** không ảnh hưởng khi mở bằng Excel/LibreOffice GUI thật (tự động recalc khi mở, trừ khi cấu hình Manual Calculation) — nhưng ảnh hưởng bất kỳ pipeline tự động nào đọc file bằng thư viện không recalc (kể cả chính health-check này nếu không ép recalc).
**Fix:** bước cuối cùng của MỌI lần sửa TC-MASTER phải là `soffice --headless --convert-to xlsx --outdir <cùng thư mục> <chính file gốc>` ghi đè lại chính file đó (không phải bản copy), rồi mới coi là xong. Khuyến nghị thêm 1 dòng checklist trong `generate-tc`/`health-check`: "verify cached value bằng cách đọc lại CHÍNH file vừa lưu, không phải bản scratch."

## 🟡 WARNING (8) — 5 carry (nguyên trạng, chỉ verify lại) + 1 carry (bổ sung chi tiết) + 1 mới + 1 carry chưa đổi

### W-B — `bug-index.md` vẫn 100% gắn nhãn v1.3, "0 bug v1.4" là ảo (carry, verify lại nguyên trạng)

Đọc trực tiếp `bug-index.md`: 12 bug (không phải 16 như run #9 ghi, đếm lại đúng số dòng bảng = 12 — có thể run #9 đếm cả 2 dòng RETRACTED riêng), **100% cột Version = v1.3, 0 dòng v1.4**. `BUG-007` (Extra/Checkout, P1 Critical, Open từ 2026-07-13 — nay **28 ngày**, vượt xa ngưỡng stale E-04 14 ngày) vẫn ghi chú *"module Extra chưa có REQ/SC/TC chính thức — phát hiện thuần qua free-test"* — sai từ 2026-07-23, vì EXTRA nay đã có `REQ-EXTRA-001..005` + 8 SC + TC trong sheet `INET_FULLFLOW` (v1.4). Vì bug gắn nhãn v1.3, **bất kỳ báo cáo nào lọc theo v1.4 sẽ không thấy bug chặn thi hành 8 SC EXTRA này.**
**Fix:** `/log-bug --update` BUG-007 → Version v1.4 (hoặc "phát hiện v1.3 / scope v1.4"), xoá ghi chú lỗi thời, link `REQ-EXTRA-001..005` + 8 SC-EXTRA.

### W2 — SC count PHONGGIAODICH lệch giữa 2 nguồn (carry, verify lại nguyên trạng)

Đọc trực tiếp `MASTER-MEMORY §1`: **29 active + 4 DEPRECATED**. Agent audit đọc trực tiếp `v1.4/phonggiaodich/MEMORY.md`: **27 active + 6 DEPRECATED** (33 total, distinct-ID grep khớp đúng 33). Lệch 2 SC ở cả hai chiều active/DEPRECATED. Cũng chính là cơ số dùng trong C2 (804 = ... + 27 PHONGGIAODICH — nếu dùng 29 thì Tổng lại đổi).
**Fix:** xác nhận số nào đúng (khuyến nghị tin `phonggiaodich/MEMORY.md` vì đó là nguồn trực tiếp, 6 DEPRECATED khớp việc BA bỏ filter Phường/Xã 2026-08-06 mà chính RTM cũng đã annotate) rồi sync ngược MASTER-MEMORY §1/§3.

### W3 — Fragment `TC-CMS-v1.4.xlsx` (legacy) stale so với TC-MASTER hiện hành (carry, verify lại + số liệu mới)

Parse Excel trực tiếp: fragment vẫn dùng `REQ-LDP-*` cho 3 sheet kênh (`LDP_Camera`/`LDP_Campaign`/`LDP_Internet`) trong khi TC-MASTER hiện hành đã đổi sang `REQ-LDPCH-*` sau khi tách module `cms_ldp_channel`; đếm TC cũng lệch — `LDP_Campaign` fragment 52 vs master 58, `LDP_Internet` fragment 56 vs master 64 (TC-MASTER đã cập nhật, fragment chưa theo kịp).
**Fix:** `/generate-tc --sync` để đồng bộ fragment theo master, hoặc đánh dấu rõ fragment này là historical/deprecated nếu không còn dùng.

### W-C — SC active không có TC trong TC-MASTER (carry, verify lại)

Xác nhận bằng parse Excel: TC-MASTER hiện hành (7 sheet, 586 TC) **không có sheet `USER` hay `RBAC`** — 2 module này (23 SC/69 TC comprehensive và 13 SC/23 TC comprehensive) chỉ tồn tại ở fragment, không được đưa vào bản giao hàng chính thức (quyết định của PM, nhưng **chưa được ghi thành 1 dòng quyết định rõ ràng vào §3**). Cộng thêm `CMS_LDP_T45` (109 SC, chặn bởi C5) và `FPTID` (8 SC, đã generate 8 TC ở fragment riêng nhưng chưa consolidate) — tổng SC active hiện không có mặt trong TC-MASTER ước tính ngoài 150.
**Fix:** ghi rõ 1 dòng quyết định "USER/RBAC out-of-master theo PM" vào §3 (không phải gap, tránh health-check báo lại); consolidate FPTID khi tiện; theo dõi CMS_LDP_T45 qua C5.

### W7 — `PIPELINE.md` §8 stale nặng (carry, verify lại — tệ hơn run #9 ghi nhận)

Đọc trực tiếp: hàng `analyze-requirements` vẫn dừng ở "2026-07-23 (10)"; hàng `generate-tc` vẫn ghi "541 TC"; hàng `review-tc` vẫn ghi "91/100 APPROVED"; hàng `health-check` vẫn ghi "run #1 2026-07-21, run #2 2026-07-22" — **hoàn toàn không đề cập** đợt rebuild CMS_LDP, tách module, TC-MASTER v2 (586 TC), hay bất kỳ run #3–#9 nào (mtime file vẫn 2026-08-03, chưa đổi từ lần trước).
**Fix:** cập nhật 4 dòng (analyze-requirements/generate-tc/review-tc/health-check) trong §8 theo trạng thái hiện hành, hoặc rút gọn thành "xem MASTER-MEMORY §8c" để tránh phải đồng bộ tay 2 nơi.

### W9 — `review-tc` chưa chạy lại cho `CMS_LDP_CHANNEL` sau tách module + review CMS_LDP còn 2 MAJOR chưa fix (carry, bổ sung chi tiết mới)

Quét trực tiếp `review-report-v1.4.md` (123KB): **0 hit** cho "CMS_LDP_CHANNEL" hoặc "LDPCH" — 3 report cũ cho `LDP_Camera`/`LDP_Campaign`/`LDP_Internet` (99/98/98 tại các mốc khác nhau) đều đánh giá bản `REQ-LDP-*` trước khi tách; traceability đã đổi (`REQ-LDPCH-*`) nhưng chưa có review nào xác nhận lại.
**🆕 Bổ sung:** review module `CMS_LDP` (fragment 232 TC, chạy 2026-08-07) hiện ở **89/100 CONDITIONAL**, còn **2 MAJOR chưa fix**:
- `TC_01.61` — gate hoàn chỉnh Bước 2 nói "10 trường" nhưng chỉ liệt kê 9 và đếm sai số trường bắt buộc (ghi 3, đúng phải 4 theo PRD `§III.1.c`).
- `TC_01.143` — assert cứng field "Giá" (template Internet) KHÔNG cho sửa, mâu thuẫn trực tiếp bảng field-level của chính PRD (`Giá → Cho chỉnh`) VÀ với `TC_01.145` trong cùng sheet (cùng template, cùng section, lại cho Giá sửa được) VÀ clarification `C-CMSLDP-04` vẫn đang OPEN. Root cause ở tầng SC (`SC-LDP-143` trong `test_scenario_map.md`), cần sửa cả SC lẫn TC.
Review này cũng chạy **trước khi consolidate vào TC-MASTER** — các check phụ thuộc RTM/Dashboard (i2, i3 trong report) bị đánh dấu "N/A — chạy lại sau consolidate", và consolidate đã xong (2026-08-07) nhưng recheck chưa từng chạy lại.
**Fix:** (1) fix 2 MAJOR trên (cần BA xác nhận hướng cho M2 vì đụng `C-CMSLDP-04`); (2) `/review-tc --recheck --module CMS_LDP` sau khi TC-MASTER đã có RTM/Dashboard thật; (3) `/review-tc --module CMS_LDP_CHANNEL` lần đầu cho ID mới `SC-LDPCH-*`.

### 🆕 W-D — RTM "Tổng" lệch +21 so với tổng TC thật, sau khi ép recalc

Sau khi buộc recalc thật (không tin cached value do C6), `RTM!Tổng` = **607**, trong khi tổng TC thực tế toàn 7 sheet = **586** (khớp Dashboard/Summary). Lệch tập trung ở nhóm REQ carried trong `INET_FULLFLOW` (COUNTIFS cộng theo REQ: INET 24 + COMMON 35 + CO 27 + EXTRA 11 + VOU 43 = 140, trong khi sheet chỉ có 119 dòng TC thật).
**Không vội kết luận đây là lỗi mới:** run #9 (mục I2) từng gặp hiện tượng y hệt ở 1 mốc số liệu khác (609 vs 588) và kết luận "không phải lỗi — 1 TC map nhiều REQ nên cộng trùng hợp lệ" (1 TC full-flow đúng ra thuộc cả COMMON+INET+CO+VOU cùng lúc). **Nhưng sheet `INET_FULLFLOW`/RTM đã bị đụng thêm ít nhất 2 lần** (đợt rebuild `Cms_LDP` + fix W1/W-A) kể từ lần I2 kiểm tra, nên cần re-verify logic COUNTIFS còn đúng chứ không mặc định kế thừa kết luận cũ.
**Fix:** đối chiếu lại thủ công 3-5 TC full-flow "đa REQ" xem số REQ/TC có đúng như logic mong đợi không, rồi mới đóng finding này là "không phải lỗi" cho mốc số liệu hiện hành (586/607).

## ✅ Resolved từ run #9 (verify độc lập, không chỉ tin log)

| # | Trạng thái |
|---|---|
| C1 | ✅ 4 alias md5 giống hệt `1e4a5aa0...`, `_archive/` giữ bản cũ `0618458a...` riêng biệt |
| W1 | ✅ Sheet `PHONGGIAODICH` = 51 TC (parse Excel độc lập, khớp target) |
| W5 | ✅ CLOSED by design (quyết định user 2026-08-07 (3)) — **không báo lại C-08 cho v1.4 nữa** |
| W-A | ⚠️ Theo log MASTER-MEMORY §6 đã fix (2 TC `SC-LDPCH-093/094` High→Medium) — **chưa tự verify lại priority breakdown per-TC trong lần chạy này** (Agent Excel-parse không check riêng mục này); độ tin cậy: trung bình, dựa vào log chi tiết + lý do hợp lý đã ghi, không phải xác nhận độc lập mới. |

## 🔵 INFO (1 carry, không đổi)

| # | Nội dung |
|---|---|
| I1 | **Xác nhận trực tiếp:** `CLAUDE.md` (đọc toàn bộ nội dung hiện hành) **0 lần nhắc `cms_ldp_channel` hoặc `cms_ldp_t45`** dù cả 2 đã tồn tại trên đĩa từ 2026-08-07. Mục "CMS_LDP (Landing Page — REBUILD 2026-08-06)" trong CLAUDE.md dừng ở bullet generate-tc 2026-08-07 cho riêng `cms_ldp`, không có bullet nào cho 2 module còn lại. |

*(I3/I4/I5/I6/I7 của run #9 — format Excel sạch, cột SC ID nằm ở AP, Lifecycle/Version-Origin N/A cho template ISC, Group D N/A vì `10_source-code/MEMORY.md` 0 mention v1.4 [xác nhận lại: `grep -c "v1.4"` = 0], DOC-ID cosmetic ở `phonggiaodich` — không đổi, không lặp lại chi tiết ở đây.)*

## Cross-Reference Matrix — toàn bộ v1.4 (verify lại run #10)

| Module | Analyze | DOC nguồn trên đĩa | TC master (586) | Fragment | Review | Trạng thái |
|---|---|---|---|---|---|---|
| CMS_LDP | 38 REQ / 232 SC | ✅ | **232** ✅ khớp 100% | 232 ✅ | 🟡 89/100 (2 MAJOR chưa fix) | 🟡 W9 |
| CMS_LDP_CHANNEL | 12 REQ / 174 SC | ✅ | **174** ✅ khớp 100% (3 sheet: 52+58+64) | 160 ❌ stale | ⚠️ chưa review lại sau tách | 🟡 W3 · W9 |
| CMS_LDP_T45 | 40 REQ / 109 SC | ❌ 0/3 DOC | ❌ 0 | ❌ 0 | ❌ | 🔴 C3 · C5 |
| TAG | 8 REQ / 10 SC | ✅ | **10** ✅ | 10 ✅ | 99/100 | 🟢 OK |
| USER | 12 REQ / 23 SC | ✅ | ❌ 0 (PM loại, chưa ghi quyết định) | 69 | 98/100 | 🟡 W-C |
| RBAC | 6 REQ / 13 SC | ✅ | ❌ 0 (PM loại, chưa ghi quyết định) | 23 | 98/100 | 🟡 W-C |
| PHONGGIAODICH | 27 SC (module tự khai) / 29 (§1) | ✅ | **51** ✅ | 51 ✅ | 100/100 | 🟡 W2 |
| FPTID | 5 REQ / 8 SC | ✅ | ❌ 0 (chưa consolidate) | 8 ✅ | ⏳ | 🟡 W-C |
| INET-FULLFLOW (+EXTRA) | ~12 REQ / 112 SC | ✅ | **119** ✅ | 119 ✅ | ⏳ | 🔴 C4 · 🟡 W-B (BUG-007) · 🟡 W-D (RTM) |
| **Tổng SC active** | **804** (MASTER §1/§3 vẫn ghi 290/698) | — | 586 TC (⚠️ 0 cached value trên đĩa — C6) | — | — | 🔴 C2 · C6 |

## Recommendation (thứ tự ưu tiên run #10)

1. **🔴 C6 — recalc-và-lưu-đè chính 4 file alias** (không phải bản copy) qua LibreOffice/soffice headless, verify lại bằng `data_only=True` đọc thẳng file đã lưu. Đây là rủi ro cao nhất vì ảnh hưởng MỌI downstream đọc file bằng thư viện không tự recalc.
2. **🔴 C5 — xin lại 3 file nguồn `CMS_LDP_T45`** trước khi làm gì khác với module này; đồng thời giải quyết 4 clarification còn hiệu ứng blocker (`C-LDPSA-4/7/8`, `C-LDPTL-4`).
3. **🟡 W-D — re-verify RTM +21** cho mốc số liệu hiện hành (586/607) trước khi khẳng định lại "không phải lỗi".
4. **🔴 C2 + W2 — 1 lượt `/analyze-requirements --update`**: sync §1/§3 theo cấu trúc 3 module CMS_LDP mới + chốt số PHONGGIAODICH (27 hay 29).
5. **🔴 C3 — đăng ký `CMS_LDP_T45`** vào registry (sau khi C5 xong).
6. **🟡 W-B — `/log-bug --update` BUG-007** đổi Version → v1.4, cập nhật link REQ-EXTRA/SC-EXTRA.
7. **🔴 C4 — xác nhận 5 REQ orphan** với BA/QC.
8. **🟡 W9 — fix 2 MAJOR review CMS_LDP, review lại CMS_LDP_CHANNEL, recheck CMS_LDP sau consolidate.**
9. **🟡 W3 + W-C + W7 — dọn fragment stale, ghi quyết định USER/RBAC out-of-master, đồng bộ PIPELINE.md §8** (có thể gộp làm 1 đợt).

> **Kết luận run #10:** 3/13 finding của run #9 đã **RESOLVED thật** (C1, W1, W5-decided), verify độc lập bằng dữ liệu sống chứ không chỉ tin log. 10 finding còn lại **vẫn OPEN nguyên trạng**, và phát hiện thêm **1 CRITICAL mới quan trọng (C6 — file giao hàng không có cached value, mâu thuẫn nhiều claim "đã verify recalc" trong lịch sử log)** + **1 WARNING mới (W-D — RTM lệch, cần re-verify chứ chưa chắc là lỗi)** + **1 tình tiết compound cho C5** (2 BLOCKER thật trong `cms_ldp_t45`, không chỉ thiếu nguồn). **416+ TC vẫn đủ tin cậy để vibe-test** (nội dung logic đúng, chỉ cần recalc lại C6 trước khi bất kỳ tool tự động nào đọc file) — `Cms_LDP` 232 + `TAG` 10 + 3 sheet kênh 174 + `INET_FULLFLOW` 119 (chờ Dev fix BUG-007 cho riêng 8 SC EXTRA) + `PHONGGIAODICH` 51.

---

**Summary run #10: 🔴 5 CRITICAL (4 carry + 1 mới) · 🟡 8 WARNING (6 carry + 1 bổ sung chi tiết + 1 mới) · 🔵 1 INFO (carry) · ✅ 3 RESOLVED từ run #9 (C1, W1, W5)**

---

## Fix — 2026-08-10, theo yêu cầu user ("C2 C3 C4 giờ t phải làm thế nào? m fix cho t được ko?")

Đã fix trực tiếp **C2, C3, C4** (và **C6 gián tiếp** vì C4 bắt buộc phải recalc-lưu-đè file thật). **C5** (nguồn tài liệu `cms_ldp_t45` mất trên đĩa + 4 clarification blocker) **KHÔNG fix được** — không có quyền/khả năng tự tạo hoặc xin lại 3 file nguồn, và không thể tự quyết định nội dung của clarification thay BA — giữ nguyên 🔴 OPEN, đã ghi rõ warning "PENDING" ở mọi nơi vừa đăng ký.

### ✅ C4 FIXED — 5 REQ "orphan" hoá ra là lỗi đánh máy SC-ID↔REQ-ID, đã truy được nguồn gốc chính xác

Đối chiếu `requirement_traceability.md` của `v1.0`/`v1.3/checkout`, xác nhận cả 5 ID orphan thực chất là **SC-ID bị gõ nhầm vào cột REQ-ID** khi generate-tc viết 3 TC full-flow E2E (`INET_FULLFLOW` row 139-141):

| Sai (trước) | Đúng (REQ thật chứa đúng SC đó) | Bằng chứng |
|---|---|---|
| `REQ-CO-013` | `REQ-CO-007` | `SC-CO-013` thuộc `REQ-CO-007` (chính sách giá Chung cư — khớp 100% nội dung TC_08.139 "Chung cư + Trả sau") |
| `REQ-CO-014` | `REQ-CO-007` | `SC-CO-014` cũng thuộc `REQ-CO-007` |
| `REQ-COMMON-015` | `REQ-COMMON-004` | `SC-COMMON-015` thuộc `REQ-COMMON-004` (dialog "Chưa hỗ trợ chính sách!" — khớp 100% nội dung TC_08.140) |
| `REQ-COMMON-023` | `REQ-COMMON-008` | `SC-COMMON-023` thuộc `REQ-COMMON-008` (Phương thức thanh toán — khớp 100% nội dung TC_08.141 "PTTT Online thất bại") |
| `REQ-CO-015` | `REQ-CO-008` | `SC-CO-015` thuộc `REQ-CO-008` (mức tin cậy thấp hơn 4 cái trên — khớp ID nhưng nội dung REQ-CO-008 gốc nói về toggle Nhà riêng/Chung cư, không khớp hoàn toàn ngữ nghĩa "PTTT retry giữ Chung cư" của TC_08.141; vẫn theo đúng pattern lỗi đánh máy nên áp dụng, nhưng đây là suy luận, không phải xác nhận từ BA) |

**Đã sửa (không dùng `insert_rows`/`delete_rows`, đúng kỹ thuật an toàn đã thiết lập của project):**
1. `INET_FULLFLOW!B139/B140/B141` — thay REQ-ID sai bằng REQ-ID đúng (loại trùng lặp REQ-CO-007 ở B139).
2. `RTM!C122-C126` — annotate 5 dòng orphan cũ là đã RESOLVED, trỏ về REQ đúng (giữ nguyên dòng, không xoá, đúng convention project).
3. **Recalc-lưu-đè-lại chính 4 file alias** qua `soffice --headless` (không phải bản scratch-copy) → **giải quyết luôn C6** (cached formula value nay có thật trên đĩa).

**Verify sau fix (đọc trực tiếp file đã lưu, `data_only=True`):** Dashboard/Summary vẫn = 586 (không đổi TC count) · 0 lỗi công thức (`#REF!`/`#NAME?`/`#VALUE!`/`#N/A`) · 15 sheet nguyên vẹn · format (font/border) 3 dòng sửa không đổi · RTM `REQ-CO-013/014`, `REQ-COMMON-015/023`, `REQ-CO-015` nay = **0** (tự về 0 vì không còn TC nào chứa chuỗi đó) · `REQ-CO-007`=5, `REQ-CO-008`=2, `REQ-COMMON-004`=6, `REQ-COMMON-008`=5 (tăng đúng theo TC vừa gán lại) · RTM Tổng 607→**606** (chỉ giảm 1, không giảm 5 — đúng vì 4/5 REQ đúng đã CÓ SẴN dòng RTM khác đang đếm trùng 1 phần, chỉ có -5 orphan +4 match mới = net -1; **20 lệch còn lại của W-D KHÔNG liên quan tới C4, vẫn cần re-verify riêng, chưa fix**). 4 file alias vẫn md5-identical (`6a304599...`, đổi từ `1e4a5aa0...` vì nội dung thật sự thay đổi — đúng dự kiến). Backup trước fix: scratchpad `hc10-fix/master.before-c4.xlsx`.

### ✅ C2 FIXED — sync số liệu §1/§3 MASTER-MEMORY

Đã sửa `MASTER-MEMORY.md §1` (dòng v1.4) + `§3` (dòng Tổng) — thay cơ số "LDP 407" (bộ đã archive) bằng `cms_ldp` 232 + `cms_ldp_channel` 174 + `cms_ldp_t45` 109 = 515; CMS v1.4 đúng = 561 (thay 453); **Tổng SC active v1.4 = 804** (thay 698). Áp dụng luôn quyết định cho W2 (xem dưới). Giữ nguyên toàn bộ text lịch sử cũ, chỉ APPEND ghi chú fix mới — không xoá gì.

**⚠️ 1 quyết định t tự chọn thay bạn, cần bạn xác nhận lại:** để tính ra 804, phải chốt số PHONGGIAODICH — module tự khai (`v1.4/phonggiaodich/MEMORY.md`) nói **27 active + 6 DEPRECATED**, còn `§1` cũ nói **29 active + 4 DEPRECATED** (đây chính là W2, vẫn chưa ai xác nhận số nào đúng). T **chọn tin số 27/6 của module** (vì 6 DEPRECATED khớp đúng sự kiện đã biết "BA bỏ filter Phường/Xã 2026-08-06"), coi như **W2 cũng được resolve theo hướng này** — nhưng đây là suy luận của t, không phải BA confirm trực tiếp. Nếu bạn biết số đúng là 29, báo lại để t sửa ngược.

### ✅ C3 FIXED — đăng ký `cms_ldp_channel` + `cms_ldp_t45` vào registry

Thêm 2 section mới vào `CLAUDE.md` (ngay sau section `CMS_LDP`) mô tả đầy đủ 2 module này, và thêm ghi chú vào `MASTER-MEMORY §1/§3`. `cms_ldp_t45` được đăng ký kèm **cảnh báo PENDING rõ ràng** (không sẵn sàng dùng cho tới khi C5 resolved) — đăng ký ở đây chỉ giải quyết "không ai biết module này tồn tại", KHÔNG giải quyết "module này có dùng được không" (vẫn là C5, còn nguyên).

### 🔴 C5 — KHÔNG fix được, vẫn nguyên trạng

Cần: (1) người thật xin lại 3 file nguồn từ QC đã soạn bundle `cms_ldp_t45`; (2) BA quyết định 4 clarification còn hiệu ứng blocker. Cả 2 việc đều ngoài khả năng tự làm của phiên làm việc này.

---

## Fix — 2026-08-10 (2), theo yêu cầu user "Fix tất cả giúp t, để C5 lại tôi check sau nhé"

Đã fix toàn bộ WARNING còn lại (W-D, W9-content, W3, W7, W-B, W-C) — chỉ **C5 giữ nguyên theo đúng yêu cầu user**.

### ✅ W-D CLOSED — không phải lỗi, xác nhận

Spot-check trực tiếp các TC full-flow đa-REQ trong `INET_FULLFLOW` (row 50: 8 REQ cùng lúc; row 138/139/140: 3-5 REQ mỗi TC) — xác nhận đây là **thiết kế có chủ đích** của TC end-to-end (1 TC thực thi xong = bằng chứng "đã chạy" cho NHIỀU REQ area cùng lúc), không phải lỗi COUNTIFS. RTM Tổng > tổng TC là hệ quả tất yếu của việc này, không cần sửa gì. Đóng finding, chuyển thành INFO tương tự I2 của run #9.

### ✅ W9 (phần nội dung) FIXED — 2 MAJOR của review CMS_LDP

Sửa trực tiếp `TC_01.61` (10 trường: tách URL Slug cấp 1/cấp 3 thành 2 dòng riêng, sửa "3" → "4" trường bắt buộc) và `TC_01.143` (field "Giá": đổi sang pattern "ghi nhận không kết luận" vì `C-CMSLDP-04` còn OPEN — không tự chọn phe nào của mâu thuẫn PRD, mirror đúng cách TC_01.228 xử lý `C-CMS-021`). Áp dụng trên **cả `TC-MASTER-v1.4.xlsx` (4 alias) và fragment `TC-CMS_LDP-v1.4.xlsx`**, đồng thời sync `SC-LDP-061` (Lifecycle NEW→MODIFIED) trong `v1.4/cms_ldp/test_scenario_map.md` để tránh regen sau này ghi đè lại lỗi cũ. Chi tiết: `11_tc-review/review-report-v1.4.md` mục "Fix — 2026-08-10". **Phần review-tc chưa làm:** chưa chạy `/review-tc --recheck` để lấy điểm chính thức mới (89→~100 ước tính), và `CMS_LDP_CHANNEL` vẫn chưa từng được review-tc lần nào — cả 2 là chạy skill review, không phải "sửa file", nên để lại cho user chủ động gọi khi cần điểm chính thức.

### ✅ W3 FIXED (bằng flag, không bằng sync rủi ro)

Cân nhắc giữa 2 hướng: (a) copy đầy đủ 3 sheet kênh từ master vào fragment (đúng nghĩa "sync" nhưng rủi ro cao — 461+457 merged cell + 8 data validation/sheet, đúng loại thao tác từng gây corruption 3 lần trong lịch sử project này), (b) đánh dấu rõ ràng sheet đã STALE, trỏ về master. **Chọn (b)** vì fragment này đã là "non-authoritative" theo đúng quy ước project (§6.1), rủi ro > lợi ích của (a). Đã thêm banner đỏ ở A1 mỗi sheet (`LDP_Camera`/`LDP_Campaign`/`LDP_Internet` trong `fragments/TC-CMS-v1.4.xlsx`) + đổi màu tab đỏ, verify LibreOffice recalc không phát sinh lỗi mới (6 lỗi `#NAME?` ở TAG/USER/RBAC là pre-existing, đã biết từ trước — không liên quan tới sheet vừa sửa).

### ✅ W7 FIXED — `PIPELINE.md §8`

Sync lại 3 dòng (analyze-requirements/generate-tc/review-tc) + dòng health-check phản ánh đúng trạng thái hiện tại (804 SC active, 594 TC — đã gồm cả FPTID consolidate ở dưới, 7→8 sheet, review score thật của từng sheet).

### ✅ W-B FIXED — `bug-index.md`

BUG-007 nay dual-label Version (v1.3 phát hiện / v1.4 scope), xoá ghi chú lỗi thời "chưa có REQ/SC/TC", link `REQ-EXTRA-001..005` + 8 SC, thêm cảnh báo stale >14 ngày (nay 28 ngày), và thêm hẳn 1 section "### v1.4" trong "By Version" để BUG-007 không còn "vô hình" khi lọc theo v1.4.

### ✅ W-C FIXED — consolidate FPTID + ghi rõ quyết định USER/RBAC

**Consolidate FPTID:** thêm sheet `FPTID` (8 TC) vào TC-MASTER — kỹ thuật an toàn: copy toàn bộ cell (value+style+merge+data-validation) từ fragment qua script, dùng đúng slot trống có sẵn ở `Dashboard!D11` (không cần sửa cấu trúc Dashboard/Summary vì đã có sẵn 30 slot dự phòng), RTM ghi 5 dòng `REQ-FPTID-001..005` vào **vùng trống sau dòng Tổng** (row 147-151, tránh insert_rows) rồi sửa formula Tổng gộp `=SUM(E6:E143,E147:E151)`. Verify LibreOffice recalc: 0 lỗi công thức, Dashboard/Summary = **594** (586+8), RTM Tổng 606→614 (+8, đúng bằng số TC mới), 4 alias md5-identical `cdf0ceade...`.
**USER/RBAC:** ghi rõ vào `MASTER-MEMORY §6` đây là quyết định CHỦ ĐỘNG của PM (không phải gap) — 2 module này review-tc đã APPROVED (98/100) độc lập với việc consolidate, chỉ đơn giản KHÔNG được đưa vào file giao hàng theo yêu cầu PM. Lý do gốc của quyết định đó không có trong lịch sử ghi chép — nếu cần, phải hỏi lại user/PM.
**`CMS_LDP_T45` (109 SC) giữ nguyên 0 TC** — đúng theo yêu cầu "để C5 lại tôi check sau", không đụng tới phần này.

### Tổng kết fix lần 2

| Finding | Trước | Sau |
|---|---|---|
| W-D | 🟡 cần re-verify | ✅ CLOSED (không phải lỗi) |
| W9 (content) | 🟡 2 MAJOR chưa fix | ✅ FIXED (điểm chính thức mới cần chạy `/review-tc --recheck` riêng) |
| W3 | 🟡 fragment stale | ✅ FIXED (flagged rõ ràng, không risk corruption) |
| W7 | 🟡 PIPELINE.md stale | ✅ FIXED |
| W-B | 🟡 bug-index stale | ✅ FIXED |
| W-C | 🟡 USER/RBAC + FPTID | ✅ FIXED (FPTID consolidate 594 TC; USER/RBAC decision documented) |
| **C5** | 🔴 OPEN | 🔴 **giữ nguyên theo yêu cầu user** |

**TC-MASTER v1.4 hiện tại: 594 TC, 8 sheet, 4 alias md5-identical (`cdf0ceade...`), 0 lỗi công thức, cached value đầy đủ.** Duy nhất còn treo: C5 (nguồn `cms_ldp_t45` + 4 clarification blocker — chờ user tự xử lý) và việc CHẠY LẠI review-tc chính thức cho `Cms_LDP` (điểm mới) + `CMS_LDP_CHANNEL` (lần đầu) + `FPTID` (lần đầu) nếu cần điểm official.

---

## Fix — 2026-08-10 (2), theo yêu cầu user "check giúp gỡ được C5 không"

Khi rà lại repo trước lúc commit, phát hiện `00_input/v1.4/LDP/template 4 5/` nay có thêm **3 file** đúng tên đã báo "mất trên đĩa" ở C5 (`DOC-v1.0-FIG-01-LDP-SA-wireframe.md`, `DOC-v1.0-CMS-01-cms-ldp-admin.md`, `DOC-v1.0-FIG-02-LDP-ThuLead-wireframe.md`). User xác nhận đã tự xin lại từ QC kia.

**Verify lại (không tin chỉ vì tên file khớp):**
1. Test lại chính command `find` đã dùng ở run #9/#10 — xác nhận **không phải lỗi search** do khoảng trắng trong tên thư mục "template 4 5" (find hoạt động đúng cả khi không quote đặc biệt). Tức là 3 file **thật sự chưa tồn tại** tại các thời điểm run #9 (2026-08-07) và run #10 (2026-08-10) — không phải finding sai của health-check.
2. Đọc toàn văn cả 3 file, đối chiếu trực tiếp ≥10 khối Source Quote trong `cms_ldp_t45/MEMORY.md` §4.1 (REQ-LDPSA-001..007) + §6.1 (C-LDPSA-8, C-LDPSA-7, C-LDPTL-1..4) — **khớp verbatim 100%**: node ID Figma, tên block, câu chữ headline/CTA/label, số liệu bảng giá, cấu trúc section... không phát hiện bất kỳ sai lệch, thiếu sót, hay dấu hiệu bịa đặt nào so với bộ phân tích gốc của QC kia.
3. Kiểm tra 4 clarification còn hiệu ứng blocker (`C-LDPSA-4/7/8`, `C-LDPTL-4`) — đọc lại đúng đoạn nguồn được trích dẫn, xác nhận **cả 4 đều là câu hỏi hành vi RUNTIME** (FAQ accordion tương tác, HTTP behavior khi trang ở trạng thái Nháp, đích điều hướng thật của nút bấm) mà 1 wireframe/mockup TĨNH không thể trả lời — kể cả đọc kỹ đến đâu cũng không tự resolve được, đúng như chính tài liệu đã thành thật ghi nhận "chưa rõ, cần BA/Dev xác nhận".

**Kết luận: C5 (phần "nguồn mất") — RESOLVED.** C5 (phần "4 clarification blocker") — **vẫn OPEN, nhưng đây là gap thông tin bình thường (cần BA/Dev/vibe-test), không còn là rủi ro "phân tích không kiểm chứng được" nữa.** Đã cập nhật: `cms_ldp_t45/MEMORY.md` (§0 + §2), `cms_ldp_t45/risk_assessment.md` (RISK-T45-01 Closed, +RISK-T45-03 mới), `MASTER-MEMORY.md` (§1/§3/§8c), `CLAUDE.md` (bỏ nhãn PENDING, viết lại rõ trạng thái). Module `cms_ldp_t45` giờ có thể generate-tc được nếu chấp nhận pattern "ghi nhận không kết luận" cho phần bị ảnh hưởng bởi 2 BLOCKER thật — quyết định cuối để user/BA.
