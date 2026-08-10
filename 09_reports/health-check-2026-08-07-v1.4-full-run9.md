# Health Check Report — v1.4 (FULL, toàn bộ version) — Run #9

> Generated: 2026-08-07
> Mode: **FULL + VERSION v1.4** — parse Excel thật qua LibreOffice headless recalc
> Scope: **TOÀN BỘ v1.4 — 9 module**
> TC-MASTER: **`03_test-cases/v1.4/TC-MASTER-v1.4-v2.xlsx`** (md5 `46e20bb1…`, 588 TC) — theo quyết định user 2026-08-07
> Run #9 (trước đó: run #8 + recheck cùng ngày · run #7 · run #5/#6 2026-08-03)

## Delta so với run #8 (kiểm bằng md5 + mtime, không tin log)

| Hạng mục | Thay đổi |
|---|---|
| md5 5 file TC (`LATEST`/`TC-MASTER-v1.4`/`-v2`/`v1_R1`/`v2_R1`) | **không đổi** — alias vẫn trỏ `v1_R1` |
| mtime 9 module analyze + 5 fragment + `CLAUDE.md` + `PIPELINE.md` | **không đổi** |
| `_archive/` của `03_test-cases/v1.4/` | **không đổi** (3 file cũ; `v1_R1` vẫn ở ngoài) |
| **Lock LibreOffice** | ✅ **ĐÃ GIẢI PHÓNG** — 4 `.~lock` không còn → **W10 run #8 RESOLVED** |
| MASTER-MEMORY.md | chỉ có 2 row §8c do chính health-check run #8 ghi |

→ **Không finding nào của run #8 được fix, trừ W10.** Run #9 vì vậy tập trung vào các nhóm check **chưa đào sâu ở run #7/#8**: Group D, Group E, Group F (F-01/F-03), B-06 (priority distribution per-SC), C-06/C-07.

## ✅ Re-verify file master — vẫn SẠCH (lần 2, độc lập)

| Kiểm tra | Kết quả |
|---|---|
| SC coverage `Cms_LDP` | 232/232 `SC-LDP-001..232` — 0 thiếu, 0 lạ ✅ |
| SC coverage 3 sheet kênh | 174/174 `SC-LDPCH-001..174` ✅ |
| Mã CN | `TC_01`→`TC_07` liên tục, không gap ✅ |
| Dashboard / Summary | 7 sheet = **588 = 588** ✅ |
| Công thức | 0 lỗi `#REF!`/`#NAME?`/`#VALUE!`/`#N/A` ✅ |
| RTM | 138 REQ, 138/138 có ≥1 TC ✅ |

## 🔴 CRITICAL (5) — 4 carry + **1 MỚI**

### [F-01] 🆕 C5 — `CMS_LDP_T45`: **cả 3 tài liệu nguồn KHÔNG tồn tại trên đĩa**

Module này (40 REQ · 109 SC) viện dẫn đúng 3 DOC — và không DOC nào có file:

| DOC ID | File viện dẫn | Trên đĩa? |
|---|---|---|
| `DOC-v1.4-21` | `DOC-v1.0-FIG-01-LDP-SA-wireframe.md` (Figma node 1:4 / frame 279:34194) | ❌ **không có** |
| `DOC-v1.4-22` | `DOC-v1.0-CMS-01-cms-ldp-admin.md` (`FPT CMS Admin - Standalone.html`) | ❌ **không có** |
| `DOC-v1.4-23` | `DOC-v1.0-FIG-02-LDP-ThuLead-wireframe.md` (Figma node 1:5 / frame 479:23222) | ❌ **không có** |

- Đã `find` toàn bộ `00_input/`: **0 hit** cho `*FIG-01*`, `*CMS-01*`, `*FIG-02*`, `*Standalone*`.
- `00_input/v1.4/LDP/template 4 5/` chỉ chứa **5 file phân tích** của QC kia (`MEMORY.md`, `requirement_traceability.md`, `test_scenario_map.md`, `test_data_catalog.md`, `risk_assessment.md`) — **không có tài liệu nguồn nào**.
- Chính module tự khai `❌ KHÔNG có trên đĩa` cho cả 3 (`cms_ldp_t45/MEMORY.md` dòng 31-33 và §10 dòng 686-688) — tức là đã biết, nhưng chưa ai xử lý ở tầng pipeline.
- **Impact:** 109 SC (13.6% SC active v1.4) + 40 REQ **không thể verify verbatim quote, không thể re-analyze, không thể trả lời "rule này lấy từ đâu"** khi BA/Dev chất vấn. Nếu generate-tc 109 TC từ đây thì cả 109 TC thừa hưởng nguyên rủi ro đó.
- **⚠️ Đây đúng là lỗi đã khiến bộ `LDP` cũ bị archive** — `_archive/ldp-2026-08-06/README.md` ghi lý do gồm *"2 nguồn viện dẫn đã mất file"*. Module `cms_ldp_t45` đang lặp lại y hệt pattern đó.
- **Đối chiếu — các module khác đều OK:** `cms_ldp` (DOC-v1.4-18 ✅ `ISC_FPTvn_2.0_CMS_Channel_v1.3_PRD_v1.0 (1).docx` · 16 ✅ `URD_Landing_Page_3_Templates...docx` · 19 ✅ `List Section.xlsx` · 20 = URL demo, ghi rõ) · `cms_ldp_channel` (DOC-v1.4-06/07/08 ✅ ảnh trong `LDP/Templates 1_/2_/3_`) · `phonggiaodich` (DOC-v1.4-10 ✅) · `fptid` (DOC-v1.4-17 ✅).
- **Fix:** yêu cầu QC kia gửi lại 3 file nguồn (hoặc link Figma + bản HTML) rồi lưu vào `00_input/v1.4/LDP/template 4 5/`. **Nên làm TRƯỚC khi generate 109 TC** — nếu không sẽ phải regenerate.

### C1 — Alias + registry vẫn trỏ bản cũ (carry, chưa fix)

| Cần sửa | Hiện tại (md5 verify lại lần 2) | Phải thành |
|---|---|---|
| `03_test-cases/TC-MASTER-LATEST.xlsx` | `0618458a` = `v1_R1` (707 TC, `Cms_LDP` 259 bộ cũ) | `TC-MASTER-v1.4-v2.xlsx` |
| `03_test-cases/v1.4/TC-MASTER-v1.4.xlsx` | `0618458a` = `v1_R1` | file master đã chốt |
| `MASTER-MEMORY §6` | `ISC_ecp_v1.4_TC_v1_R1.xlsx`, 541 TC | file master, 588 TC, 7 sheet |
| `MASTER-MEMORY §7` | `ISC_ecp_v1.4_TC_v1_R1.xlsx (287 TC)` | file master (588 TC) |
| `ISC_ecp_v1.4_TC_v1_R1.xlsx` | còn ở `v1.4/` ngang hàng master | → `_archive/` |

Chi phí archive `v1_R1` (verify lại lần 2): chỉ mất 4 sheet `USER` (69 TC) · `RBAC` (23 TC) · `Coverage Matrix` · `Coverage Matrix - PHONGGIAODICH` — **cả 4 đều còn bản fragment** → an toàn.
**✅ Rào cản kỹ thuật đã hết:** lock LibreOffice trên `TC-MASTER-v1.4.xlsx` đã giải phóng, sửa alias được ngay.

### C2 — `MASTER-MEMORY §3` dòng Tổng + §1 stale (carry, drift lần 5)

§3 Tổng = **698 SC** / "LDP 407" · §1 = 333 REQ/290 SC. Đúng = **804 SC active** (200 lineage + 561 CMS + 8 EXTRA + 27 PHONGGIAODICH + 8 FPTID).

### C3 — `CMS_LDP_T45` không đăng ký ở registry nào + 0 TC (carry)

`MASTER-MEMORY` 0 mention · `v1.4/MEMORY.md` 0 · `CLAUDE.md` 0 · 0 TC. Nay chồng thêm C5 (mất nguồn) → **ưu tiên C5 trước C3**.

### C4 — 5 REQ orphan (carry)

`REQ-CO-013/014/015` + `REQ-COMMON-015/023`: có row RTM + 3 TC `INET_FULLFLOW` tham chiếu, không tồn tại trong bất kỳ file analyze nào (v1.3 max `REQ-CO-008`, v1.0 max `REQ-COMMON-011`).

## 🟡 WARNING (9) — 6 carry + **2 MỚI** + 1 resolved

### [B-06/C-06] 🆕 W-A — 2 TC lệch Priority giữa analyze và master

| TC | SC | `test_scenario_map.md` | Master (cột E) | Nội dung |
|---|---|---|---|---|
| `TC_04.41` | `SC-LDPCH-093` | **P2** | **High** ❌ | Compare modal "So sánh Wi-Fi" (**Web**): tương tác đúng dữ liệu |
| `TC_04.42` | `SC-LDPCH-094` | **P2** | **High** ❌ | Compare modal "So sánh Wi-Fi" (**Mobile**): tương tác đúng dữ liệu |

- Cả 2 thuộc Block "Tương tác UI — Campaign Wi-Fi 7", `REQ-LDPCH-007`, `DOC-v1.4-07`.
- Đã quét **per-SC toàn bộ 4 sheet có SC ID**: `Cms_LDP` 232/232 khớp ✅ · `LDP_Camera` 52/52 ✅ · `LDP_Internet` 64/64 ✅ · **`LDP_Campaign` 56/58 khớp, 2 lệch**.
- Giải thích được chênh lệch tổng: analyze-side Campaign P1 32/P2 26 vs Excel High 34/Med 24.
- **Fix:** chốt 1 chiều (nếu Compare modal thật sự là luồng chính → sửa SC lên P1; nếu không → sửa 2 TC về Medium) rồi sync.

### [E-02/E-04] 🆕 W-B — `bug-index.md` stale với BUG-007, module EXTRA thuộc v1.4

| Nội dung trong `bug-index.md` | Thực tế |
|---|---|
| cột Version = **`v1.3`** | module **EXTRA** được `MASTER-MEMORY §3` xếp **`v1.4 (INET-FULLFLOW)`** |
| ghi chú: *"module Extra chưa có REQ/SC/TC chính thức — phát hiện thuần qua free-test"* | **sai từ 2026-07-23**: EXTRA nay có **5 REQ (`REQ-EXTRA-001..005`) + 8 SC + TC trong sheet `INET_FULLFLOW`** (RTM có 5 row REQ-EXTRA) |
| Status **Open** từ **2026-07-13** | **25 ngày** → E-04 stale threshold (14 ngày) |

- **Impact:** BUG-007 (P1/Critical — UI chọn Extra rỗng hoàn toàn trên STG dù API trả đủ data) **chặn thi hành 8 SC EXTRA** trong sheet `INET_FULLFLOW` của chính bộ TC giao hàng v1.4. Vì bug-index gắn nhãn v1.3 nên mọi báo cáo lọc theo v1.4 sẽ **không thấy bug này** — trong khi nó là rào cản execution duy nhất đã biết của module EXTRA.
- `bug-index.md` hiện có **16 bug, 100% gắn nhãn v1.3, 0 bug v1.4** → con số "0 bug v1.4" là ảo, không phải sạch.
- **Fix:** `/log-bug --update` sửa Version của BUG-007 → v1.4 (hoặc ghi "v1.3 phát hiện / v1.4 scope"), xoá ghi chú "chưa có REQ/SC/TC", cập nhật liên kết `REQ-EXTRA-001..005` + 8 SC.

### Carry — chưa fix (6)

| # | Nội dung |
|---|---|
| **W1** | Sheet `PHONGGIAODICH` **trên chính master**: 53 TC vs fragment 51 TC (High 12/Med 17/Low 24 vs 11/17/23) + **1 regenerate còn treo** (2 TC mobile `TC_09.36`/`TC_09.38`, rule "mobile mở app chỉ đường"). **Lỗi duy nhất nằm trong file giao hàng.** |
| **W2** | SC count PHONGGIAODICH: module MEMORY 27 active + 6 DEPRECATED vs `MASTER-MEMORY §3` 29 active + 4 DEPRECATED (lệch 2). |
| **W3** | `fragments/TC-CMS-v1.4.xlsx`: 3 sheet kênh vẫn `REQ-LDP-*` (master đã `REQ-LDPCH-*`) + count cũ (Campaign 52 vs 58, Internet 56 vs 64). |
| **W-C** | **153 SC active không có TC trong master = 19% của 804** — USER 23 + RBAC 13 (deliberate, PM loại khỏi master → **cần ghi quyết định vào §3**) + `CMS_LDP_T45` 109 + FPTID 8 (pending). |
| **W5** | Master không có sheet `Coverage Matrix` dù `PHONGGIAODICH` sinh bằng comprehensive mode (27 SC → 53 TC). |
| **W7** | `PIPELINE.md` §8 stale (mtime 2026-08-03): row generate-tc 541 TC theo sheet cũ, review-tc "91/100", analyze dừng ở 2026-07-23. |
| **W9** | `review-tc` chưa chạy cho `CMS_LDP_CHANNEL` sau renumber — 3 report cũ (99/98/98) đánh giá bản `REQ-LDP-*`, STALE ở chiều traceability. |

### ✅ Resolved từ run #8

| # | Trạng thái |
|---|---|
| ~~W10~~ | ✅ **RESOLVED** — 4 `.~lock` LibreOffice đã giải phóng, không còn rủi ro ghi đè. |

## 🔵 INFO (8)

| # | Nội dung |
|---|---|
| I1 | `CLAUDE.md` chưa có mục cho `cms_ldp_channel` + `cms_ldp_t45` (cùng gốc C3). |
| I2 | RTM Tổng 609 vs 588 TC — **verified lần 2 không phải lỗi**: TC map nhiều REQ nên cộng trùng; `v1_R1` cũng chênh đúng 21. |
| I3 | Excel master sạch (đã verify 2 lần độc lập, xem bảng đầu report). |
| I4 | 🆕 **Cột SC ID nằm ở `AP` (col 42)** — ngoài 16 cột chuẩn của template ISC. `Cms_LDP` + 3 sheet kênh có đủ (406/406); `TAG` 0/10 · `PHONGGIAODICH` 0/53 · `INET_FULLFLOW` 1/119 → **B-06/C-06 không chạy được** cho 3 sheet sau (giới hạn kiểm tra, không phải lỗi). |
| I5 | 🆕 **C-06 + C-07 = N/A** — template ISC không có cột `Lifecycle` lẫn `Version Origin` (cột J/K/L = Origin `AI` / Review `Pending` / Automated `No`). Không phải gap. |
| I6 | 🆕 **Group D = N/A** — `10_source-code/MEMORY.md` **0 mention v1.4** (đúng: `implement-automation` v1.4 = NOT_STARTED). Locator Registry §9/§12 chỉ phục vụ v1.0/v1.3 → D-01..D-04 không áp dụng. |
| I7 | 🆕 **F-03 cosmetic** — file nguồn của `phonggiaodich` vẫn giữ tên ID cũ `DOC-v1.0-01-figma-phong-giao-dich.md` dù đã re-derive thành `DOC-v1.4-10`; `phonggiaodich/*.md` còn 9 chỗ nhắc `DOC-v1.0-`. Không ảnh hưởng logic (mapping đã ghi rõ ở §0 Provenance). |
| I8 | `cms_ldp_t45` nội bộ khớp 100% (109 SC = 61 LDPSA + 48 LDPTL, 40 REQ, đủ ở cả 3 file, ID liên tục) — chất lượng nội dung tốt; vấn đề nằm ở **nguồn** (C5) và **đăng ký** (C3), không ở nội dung. |

## Cross-Reference Matrix — toàn bộ v1.4

| Module | Analyze | DOC nguồn trên đĩa | TC master (588) | Fragment | Review | Trạng thái |
|---|---|---|---|---|---|---|
| CMS_LDP | 38 REQ / 232 SC | ✅ 18/16/19 (+20 URL) | **232** ✅ SC khớp 100% | 232 ✅ | 🟡 89/100 | 🟢 OK |
| CMS_LDP_CHANNEL | 12 REQ / 174 SC | ✅ 06/07/08 | **174** ✅ SC khớp 100% | 160 ❌ | ⚠️ STALE | ⚠️ W-A · W3 · W9 |
| **CMS_LDP_T45** | 40 REQ / 109 SC | ❌ **0/3 DOC** | ❌ 0 | ❌ 0 | ❌ | 🔴 **C5 · C3** |
| TAG | 8 REQ / 10 SC | ✅ 01 | **10** ✅ (prio 4/5/1 khớp) | 10 ✅ | 99/100 | 🟢 OK |
| USER | 12 REQ / 23 SC | ✅ 01/13 | ❌ 0 (PM loại) | 69 | 98/100 | ⚠️ W-C |
| RBAC | 6 REQ / 13 SC | ✅ 01/14 | ❌ 0 (PM loại) | 23 | 98/100 | ⚠️ W-C |
| PHONGGIAODICH | 18 REQ / 27 SC | ✅ 10/11/12/13 | 53 ❌ | **51** | 100/100 | ⚠️ W1 · W2 |
| FPTID | 5 REQ / 8 SC | ✅ 17 | ❌ 0 | **8** ✅ (prio 5/3 khớp) | ⏳ | ⚠️ W-C |
| INET-FULLFLOW (+EXTRA) | 12 REQ / 112 SC | ✅ 09 | **119** ✅ | 119 ✅ | ⏳ | 🔴 C4 · ⚠️ W-B (BUG-007) |
| **Tổng SC active** | **804** (MASTER ghi 698) | — | 588 TC | — | — | 🔴 C2 |

## Recommendation (thứ tự ưu tiên run #9)

1. **🔴 C1 — làm ngay, rào cản kỹ thuật đã hết.** LibreOffice đã đóng → trỏ lại 2 alias về `TC-MASTER-v1.4-v2.xlsx`, chuyển `ISC_ecp_v1.4_TC_v1_R1.xlsx` vào `_archive/`, sync §6 (588 TC/7 sheet) + §7. Đã verify 2 lần: chỉ mất 4 sheet, cả 4 còn fragment.
2. **🟡 W1 — sửa sheet `PHONGGIAODICH` trên master** (53 → 51 + 2 TC mobile regenerate). Lỗi duy nhất trong file giao hàng.
3. **🔴 C5 — xin lại 3 file nguồn của `CMS_LDP_T45` TRƯỚC khi generate 109 TC.** Nếu generate trước, 109 TC sẽ thừa hưởng rủi ro "không truy được nguồn" — đúng lỗi đã khiến bộ LDP cũ phải archive. Sau khi có nguồn → C3 (đăng ký registry) → generate.
4. **🟡 W-A — chốt priority `SC-LDPCH-093/094`** (P2 hay P1) rồi sync 1 chiều. Nhỏ nhưng làm nhanh, tránh review-tc lần sau lại bắt.
5. **🔴 C2 + W-C + W2 + W7 — 1 lượt `/analyze-requirements --update`**: §1 · §3 (dòng Tổng → 804 · row PHONGGIAODICH 27/6 · row `CMS_LDP_T45` mới · ghi rõ quyết định USER/RBAC ngoài master) · `PIPELINE.md` §8.
6. **🟡 W-B — `/log-bug --update` BUG-007**: đổi Version → v1.4, xoá ghi chú "chưa có REQ/SC/TC", link `REQ-EXTRA-001..005` + 8 SC. Cần trước khi làm test-report v1.4, không thì report khai "0 bug v1.4" sai sự thật.
7. **🔴 C4 — 5 REQ orphan** (`REQ-CO-013/014/015`, `REQ-COMMON-015/023`).
8. **🟡 W3 + W9 + W5** — dọn fragment, recheck review `CMS_LDP_CHANNEL`, chốt việc bỏ Coverage Matrix.

> **Kết luận run #9:** master file vẫn sạch (verify độc lập lần 2). **416 TC đủ tin cậy để vibe-test ngay** — `Cms_LDP` 232 + `TAG` 10 + 3 sheet kênh 174 (SC coverage khớp 100%, chỉ 2 TC lệch priority = W-A, không chặn thi hành). `PHONGGIAODICH` chờ mục 2; `INET_FULLFLOW` chờ mục 6/7 + Dev fix BUG-007. Rào cản lớn nhất còn lại vẫn là **alias trỏ sai** (mục 1) — nay không còn lý do trì hoãn vì lock đã hết.

---

**Summary run #9: 🔴 5 CRITICAL (4 carry + 1 mới) · 🟡 9 WARNING (6 carry + 2 mới, 1 resolved) · 🔵 8 INFO**
