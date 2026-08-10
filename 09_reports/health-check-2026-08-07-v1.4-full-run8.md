# Health Check Report — v1.4 (FULL, toàn bộ version)

> Generated: 2026-08-07
> Mode: **FULL + VERSION v1.4** — parse Excel thật qua LibreOffice headless recalc
> Scope: **TOÀN BỘ v1.4 — 9 module, KHÔNG loại trừ gì** (khác run #7 cùng ngày vốn loại INET-FULLFLOW/EXTRA)
> Run #8 (trước đó: run #7 FULL 2026-08-07 · run #5/#6 2026-08-03)

## Files checked

| Nhóm | File |
|---|---|
| Registry | `PIPELINE.md` §8 · `CLAUDE.md` · `MASTER-MEMORY.md` (§1/§3/§6/§7/§8c) · `Project_rule.md` |
| Analyze v1.4 (9 module) | `cms_ldp/` · **`cms_ldp_channel/`** · **`cms_ldp_t45/`** · `tag/` · `user/` · `rbac/` · `phonggiaodich/` · `fptid/` · `internet-fullflow/` (mỗi folder 5 file) + `v1.4/` root ARCHIVE + `_archive/ldp-2026-08-06/` |
| TC (Excel, recalc thật) | `ISC_ecp_v1.4_TC_v1_R1.xlsx` (707 TC) · `ISC_ecp_v1.4_TC_v2_R1.xlsx` (588 TC) · 5 fragment (đều recalc) · `TC-MASTER-LATEST.xlsx` (md5) |
| Review | `11_tc-review/review-report-v1.4*.md` (4 file) |
| Bug | `05_bug-reports/bug-index.md` |

> **2 module mới xuất hiện SAU run #7 cùng ngày:** `cms_ldp_channel/` (tách theo quyết định user, resolve C1 run #7) và `cms_ldp_t45/` (merge bộ QC ngoài project). Cả hai đều nằm trong scope lần này.

## Pipeline Status — v1.4 (MASTER-MEMORY §8c)

| Skill | Status ghi trong §8c | Đối chiếu thực tế |
|---|---|---|
| analyze-requirements | COMPLETED (row 3u, 2026-08-07 (2)) | ⚠️ 9 module đủ 5 file, nhưng **`cms_ldp_t45` chưa có row nào** trong §8c/§1/§3 → C3 |
| generate-tc | PARTIAL (row 3s, 4) | ⚠️ đúng là PARTIAL — `cms_ldp_t45` 0 TC, FPTID chưa consolidate |
| review-tc | COMPLETED (row 3t) | ⚠️ 89/100 CONDITIONAL cho `Cms_LDP`; 2 module mới chưa review |
| vibe-test → test-report | NOT_STARTED | URL/route CMS admin STG chưa xác nhận (RISK-CMSLDP-08) |

## Findings by Severity

### 🔴 CRITICAL (4)

#### [C-03/A-05] C1 — Alias `TC-MASTER-LATEST.xlsx` + `TC-MASTER-v1.4.xlsx` đang trỏ bản CŨ; bộ TC mới nhất nằm ở file khác

Bằng chứng md5 (đọc trực tiếp trên đĩa):

| File | md5 | Tổng TC | Sheet `Cms_LDP` |
|---|---|---|---|
| `03_test-cases/TC-MASTER-LATEST.xlsx` | `0618458a…` | **707** | **259 TC (bộ LDP CŨ đã archive)** |
| `03_test-cases/v1.4/TC-MASTER-v1.4.xlsx` | `0618458a…` (trùng) | 707 | 259 |
| `.../ISC_ecp_v1.4_TC_v1_R1.xlsx` | `0618458a…` (trùng) | 707 | 259 |
| `.../ISC_ecp_v1.4_TC_v2_R1.xlsx` | `46e20bb1…` | **588** | **232 TC (bộ `cms_ldp` hiện hành)** |
| `.../TC-MASTER-v1.4-v2.xlsx` | `46e20bb1…` (trùng) | 588 | 232 |

- **Impact trực tiếp:** mọi skill downstream (`vibe-test`, `execute-maintain`, `test-report`, `export-tc-rp`) đọc `TC-MASTER-LATEST.xlsx` theo §7 Downstream Path → nhận **259 TC của bộ LDP đã archive**, ID SC **không tương thích** với bộ `cms_ldp` 232 SC đang là nguồn chuẩn. Đồng thời nhận 3 sheet kênh **vẫn mang `REQ-LDP-*` nghĩa cũ** — tức là finding C1 của run #7 chỉ được fix trên `v2_R1`, còn file mà LATEST trỏ tới thì **vẫn nguyên lỗi "1 mã 2 nghĩa"**.
- **`MASTER-MEMORY §6`** chỉ đăng ký `ISC_ecp_v1.4_TC_v1_R1.xlsx` với con số **541 TC** — lệch cả với chính nó (707 thật) lẫn với bản mới (588). `v2_R1` **chưa được đăng ký** ở §6 (đúng như I2 run #7, vẫn chưa xử lý).
- **Fix:** chốt 1 file duy nhất là TC-MASTER v1.4, trỏ lại 2 alias (`TC-MASTER-LATEST.xlsx`, `TC-MASTER-v1.4.xlsx`) về file đó, rồi sync §6 + §7. Nếu `v2_R1` là bản chuẩn thì `v1_R1` phải chuyển vào `_archive/`.

#### [B-01] C2 — MASTER-MEMORY §3 dòng "Tổng" + §1 Version Registry vẫn dùng số của bộ LDP đã archive (drift lần thứ **5**)

| Nguồn | Ghi | Thực tế đếm được |
|---|---|---|
| `§3` dòng Tổng | **698 SC active**, trong đó "453 v1.4 CMS [**LDP 407** + TAG 10 + USER 23 + RBAC 13]" | CMS = **561** (`cms_ldp` 232 + `cms_ldp_channel` 174 + `cms_ldp_t45` 109 + TAG 10 + USER 23 + RBAC 13) |
| `§1` row v1.4 | 333 REQ / 290 SC | lệch ≥3 thế hệ |
| `§3` row PHONGGIAODICH | 29 active + 4 DEPRECATED | 27 active + 6 DEPRECATED (xem W2) |

- **Tổng đúng hiện tại = 804 SC active** = 200 (lineage v1.0-v1.3) + 561 (CMS) + 8 (EXTRA) + 27 (PHONGGIAODICH) + 8 (FPTID).
- Root cause không đổi qua 5 lần: dòng Tổng viết tay, không cộng lại từ các row module sau mỗi lần module thay đổi.

#### [B-02/F-02] C3 — Module `CMS_LDP_T45` (40 REQ · 109 SC) không được đăng ký ở BẤT KỲ registry nào

- `MASTER-MEMORY.md`: **0** lần xuất hiện (`CMS_LDP_T45`/`LDPSA`/`LDPTL`) → không có row §1, không có row §3 Scenario Lifecycle, không có row §8c.
- `v1.4/MEMORY.md` (router): **0**. `CLAUDE.md`: **0**.
- **0 TC** — chưa từng `/generate-tc`.
- Nội dung module tự nó **khớp 100%** (đã verify: `SC-LDPSA-001..061` + `SC-LDPTL-001..048` = 109 SC và 40 REQ xuất hiện đủ ở cả 3 file `MEMORY`/`test_scenario_map`/`requirement_traceability`, ID liên tục, không trùng) — vấn đề thuần ở tầng đăng ký.
- **Impact:** 109 SC (**13.6%** tổng SC active v1.4) vô hình với mọi downstream; đúng cái gap `RISK-LDPCH-01` mà module này ra đời để lấp thì lại không ai biết nó tồn tại.
- **Fix:** `/analyze-requirements --update` thêm row §1/§3/§8c + mục CLAUDE.md, rồi `/generate-tc --version v1.4 --module CMS_LDP_T45`.

#### [C-02] C4 — 5 REQ ID orphan trong TC-MASTER: không tồn tại trong bất kỳ file analyze nào

| REQ ID | Có row RTM | Được TC tham chiếu | Định nghĩa trong analyze |
|---|---|---|---|
| `REQ-CO-013` · `REQ-CO-014` · `REQ-CO-015` | ✅ | ✅ (sheet `INET_FULLFLOW`) | ❌ — `v1.3/checkout/` chỉ định nghĩa tới **`REQ-CO-008`** |
| `REQ-COMMON-015` · `REQ-COMMON-023` | ✅ | ✅ (sheet `INET_FULLFLOW`) | ❌ — `v1.0` chỉ định nghĩa tới **`REQ-COMMON-011`** |

- Đã quét toàn bộ `v1.0` + `v1.3` + `v1.4` (274 REQ ID unique): **5/138 REQ trong RTM không có nguồn**. 3 TC tham chiếu trực tiếp.
- Sinh ra ở đợt consolidate `INET-FULLFLOW` self-contained (2026-07-23 (2)) khi copy 101 SC CARRIED — REQ ID bị đặt mới thay vì dùng ID gốc.
- **Đây là lỗi cũ nhưng chưa từng được xử lý:** run #7 gạt sang "I4 — ngoài scope"; nay user yêu cầu toàn bộ v1.4 nên nó thuộc phạm vi.
- **Impact:** RTM khai 138 REQ đều có ≥1 TC (0 gap) — nhưng 5 dòng trong đó là **REQ tự bịa**, khiến báo cáo coverage đẹp hơn thực tế.
- **Fix:** `/analyze-requirements --update` — hoặc map 3 TC đó về REQ gốc thật (`REQ-CO-001..008` / `REQ-COMMON-001..011`), hoặc chính thức khai sinh 5 REQ này trong `v1.3/checkout/` + `v1.0/`.

### 🟡 WARNING (10)

| # | Check | Nội dung |
|---|---|---|
| **W1** | C-04 | **Sheet `PHONGGIAODICH` stale vs fragment** — fragment 51 TC (High 11/Med 17/Low 23, 2026-08-06) vs cả 2 workbook đều 53 TC (High 12/Med 17/Low 24, 2026-07-30). Ngoài ra `phonggiaodich/MEMORY.md` còn ghi **1 regenerate chưa chạy**: 2 TC mobile (`TC_09.36`/`TC_09.38`, rule "mobile mở app chỉ đường"). **Carry nguyên từ W1 run #7, chưa xử lý.** |
| **W2** | B-01/B-05 | **PHONGGIAODICH SC count lệch 2**: module MEMORY = 27 active + 6 DEPRECATED (33 cumulative) vs MASTER-MEMORY §3 = 29 active + 4 DEPRECATED. **Carry từ W2 run #7.** |
| **W3** | C-04 | **Fragment `TC-CMS-v1.4.xlsx` stale 2 mặt:** (a) 3 sheet kênh **vẫn dùng `REQ-LDP-*`**, chưa renumber sang `REQ-LDPCH-*` như đã làm ở `v2_R1` → fragment vẫn mang nguyên lỗi "1 mã 2 nghĩa"; (b) số TC cũ hơn master: `LDP_Campaign` 52 vs 58, `LDP_Internet` 56 vs 64. |
| **W4** | C-03 | **USER (69 TC) + RBAC (23 TC) bị loại khỏi `v2_R1`** nhưng 23 + 13 SC vẫn ACTIVE trong analyze và fragment vẫn còn TC. Không có ghi chú quyết định nào trong module MEMORY / MASTER-MEMORY / CHANGELOG. **Carry từ W4 run #7.** |
| **W5** | C-08 | **`v2_R1` không có sheet `Coverage Matrix`** dù còn chứa sheet sinh bằng comprehensive mode (`PHONGGIAODICH` 27 SC → 53 TC). `v1_R1` có 2 sheet matrix, fragment PHONGGIAODICH cũng có. Nếu là quyết định bỏ hẳn thì cần ghi vào MEMORY để không bị báo lại (đúng như W5 run #7 đề xuất, vẫn chưa ghi). |
| **W6** | A-04/C-03 | **§6 TC Files Registry + §7 Downstream Path stale**: §6 ghi 541 TC với danh sách sheet của 2 thế hệ trước (`Test Cases[LDP admin] 107 / USER 69 / RBAC 23`); §7 ghi **287 TC**. Chưa đăng ký `v2_R1`. |
| **W7** | A-04 | **`PIPELINE.md` §8 stale** (recurring, đã báo ở run #2/#4/#7): row generate-tc ghi 541 TC theo sheet cũ; row review-tc ghi "91/100" (nay `Cms_LDP` là 89/100 CONDITIONAL trên bộ mới); row analyze-requirements dừng ở 2026-07-23. |
| **W8** | C-01 | **FPTID chưa consolidate** — 8 SC / 8 TC (`fragments/TC-FPTID-v1.4.xlsx`, Mã CN `TC_10`, verify recalc: 8 TC High 5/Med 3, 5 REQ) không có mặt trong workbook nào. Module v1.4 **duy nhất** vắng khỏi bộ giao hàng. |
| **W9** | C-06/C-03 | **review-tc chưa chạy cho 2 module mới.** `CMS_LDP_CHANNEL`: 174 TC đã đổi sang `REQ-LDPCH-*` nhưng 3 report cũ (`LDP_Camera` 99/100, `LDP_Campaign` 98/100, `LDP_Internet` 98/100) đều đánh giá bản trước renumber → STALE ở chiều traceability. `CMS_LDP_T45`: chưa có TC nên chưa review được. Không report nào trong `11_tc-review/` nhắc `LDPCH`/`LDPSA`/`LDPTL`. |
| **W10** | — | **4 file Excel đang bị LibreOffice giữ lock** (`.~lock.` còn sống): `TC-MASTER-v1.4.xlsx`, `QC_review_ISC_ECP_v1.4_TC_v1_R1.xlsx`, `fragments/TC-CMS-v1.4.xlsx`, `fragments/TC-CMS_LDP-v1.4.xlsx`. Đúng tiền lệ sự cố 2026-07-22 (3) — nếu skill khác ghi vào các file này trong lúc GUI còn mở, thay đổi sẽ bị GUI ghi đè. Lần check này chỉ đọc bản copy nên không ảnh hưởng. |

### 🔵 INFO (5)

| # | Nội dung |
|---|---|
| I1 | `CLAUDE.md` chưa có mục cho `cms_ldp_channel` và `cms_ldp_t45` (mới chỉ có `CMS_LDP`) — cùng gốc với C3 nhưng ở tầng project context. |
| I2 | **RTM Tổng 609 vs 588 TC (chênh 21)** — đã verify KHÔNG phải lỗi mới: 1 TC map nhiều REQ nên bị cộng nhiều lần; `v1_R1` cũng chênh đúng 21 (728 vs 707). Pattern có sẵn từ trước. |
| I3 | **Verify Excel `v2_R1` sạch:** 0 lỗi công thức (`#REF!`/`#NAME?`/`#VALUE!`/`#N/A`) toàn workbook · Dashboard = Summary!C17 = 588 ✅ · `TC_01.1..TC_07.53` unique + liên tục · 138/138 REQ trong RTM có ≥1 TC · 0 công thức trỏ sheet đã xoá. |
| I4 | `bug-index.md`: 16 bug, **tất cả đều v1.3**, 0 bug v1.4 — đúng, vì v1.4 chưa từng execute/vibe-test (không phải gap). |
| I5 | `cms_ldp_t45` nội bộ khớp 100% (109 SC / 40 REQ đủ ở 3 file, ID liên tục) — đúng như §0 Provenance tự khai. Chất lượng nội dung tốt, chỉ thiếu đăng ký (C3). |

## Cross-Reference Matrix — toàn bộ v1.4

| Module | Analyze | TC `v2_R1` | TC `v1_R1` (= LATEST) | Fragment | Review | Trạng thái |
|---|---|---|---|---|---|---|
| CMS_LDP | 38 REQ / 232 SC | **232** ✅ | 259 ❌ (bộ cũ) | 232 ✅ | 🟡 89/100 CONDITIONAL | ⚠️ C1 |
| CMS_LDP_CHANNEL | 12 REQ / 174 SC | **174** ✅ (`REQ-LDPCH-*`) | 174 ❌ (`REQ-LDP-*`) | 160 ❌ (`REQ-LDP-*`, count cũ) | ⚠️ STALE | ⚠️ W3 · W9 |
| **CMS_LDP_T45** | **40 REQ / 109 SC** | ❌ **0** | ❌ 0 | ❌ 0 | ❌ chưa | 🔴 **C3** |
| TAG | 8 REQ / 10 SC | **10** ✅ | 10 ✅ | 10 ✅ | 99/100 APPROVED | 🟢 OK |
| USER | 12 REQ / 23 SC | ❌ đã xoá | 69 | 69 | 98/100 raw | ⚠️ W4 |
| RBAC | 6 REQ / 13 SC | ❌ đã xoá | 23 | 23 | 98/100 raw | ⚠️ W4 |
| PHONGGIAODICH | 18 REQ / 27 SC (33 cum, 6 dep) | 53 ❌ | 53 ❌ | **51** | 100/100 APPROVED | ⚠️ W1 · W2 |
| FPTID | 5 REQ / 8 SC | — | — | **8** | ⏳ chưa | ⚠️ W8 |
| INET-FULLFLOW (+EXTRA) | 7+5 REQ / 112 SC (11 NEW + 101 CARRIED) + 8 EXTRA | **119** ✅ | 119 ✅ | 119 ✅ | ⏳ chưa review | 🔴 C4 (5 REQ orphan) |
| **Tổng SC active v1.4** | **804** (MASTER-MEMORY ghi 698) | 588 TC | 707 TC | — | — | 🔴 C2 |

## Recommendation (thứ tự ưu tiên)

1. **🔴 C1 — chốt file nào là TC-MASTER v1.4 rồi trỏ lại alias.** Đây là finding nặng nhất: hiện tại `TC-MASTER-LATEST.xlsx` đưa downstream về bộ TC đã archive, tức là **công sức fix C1 của run #7 chưa có hiệu lực với bất kỳ skill nào đọc LATEST**. Chưa xong việc này thì đừng bắt đầu vibe-test.
2. **🔴 C3 — đăng ký `CMS_LDP_T45`** (§1/§3/§8c + CLAUDE.md) rồi `/generate-tc --version v1.4 --module CMS_LDP_T45` cho 109 SC. Module này sinh ra để lấp gap 2/5 template chưa có TC — để nguyên trạng thì gap vẫn còn.
3. **🔴 C2 + 🟡 W2 + W6 — 1 lượt `/analyze-requirements --update` sync MASTER-MEMORY** (§1 · §3 row PHONGGIAODICH + row CMS_LDP_T45 mới + dòng Tổng → 804 · §6 đăng ký file chuẩn · §7 Downstream Path). Gộp chung vì cùng file, cùng loại drift. Kèm `PIPELINE.md` §8 (W7).
4. **🔴 C4 — xử lý 5 REQ orphan** (`REQ-CO-013/014/015`, `REQ-COMMON-015/023`). Chỉ 3 TC bị ảnh hưởng nên rẻ, nhưng để lâu thì mọi báo cáo coverage của `INET_FULLFLOW` đều không kiểm chứng được.
5. **🟡 W1 + W3 — dọn drift fragment ↔ master**: chạy nốt regenerate PHONGGIAODICH (2 TC mobile) rồi sync; renumber 3 sheet kênh trong `fragments/TC-CMS-v1.4.xlsx` sang `REQ-LDPCH-*` cho khớp master.
6. **🟡 W4 + W8 — 2 quyết định phạm vi cần user chốt:** USER/RBAC (92 TC) có thuộc bộ giao hàng v1.4 không? FPTID (8 TC) có consolidate không? Cả 2 đều đang treo qua 2 lần health-check.
7. **🟡 W9 — `/review-tc --recheck` cho `CMS_LDP_CHANNEL`** sau khi xong mục 1 + 5.
8. **🟡 W10 — đóng LibreOffice** trước khi chạy bất kỳ skill ghi Excel.

> **Khuyến nghị chốt:** trạng thái dữ liệu v1.4 hiện **KHÔNG đủ tin cậy để bắt đầu vibe-test/automation** — không phải vì chất lượng TC (Excel sạch, 0 lỗi công thức, review 89-100/100), mà vì **không xác định được file nào là bộ TC chính thức** (C1) và **13.6% SC không ai biết tồn tại** (C3). Sau khi xong mục 1-3, sheet `Cms_LDP` (232 TC) + `TAG` (10 TC) là 2 sheet đủ điều kiện chạy trước.

---

**Summary (lần đầu): 🔴 4 CRITICAL · 🟡 10 WARNING · 🔵 5 INFO**

---

# Recheck — 2026-08-07 (user chốt TC-MASTER = `TC-MASTER-v1.4-v2.xlsx`)

> User xác nhận: **`03_test-cases/v1.4/TC-MASTER-v1.4-v2.xlsx`** (= `ISC_ecp_v1.4_TC_v2_R1.xlsx`, md5 `46e20bb1…`, **588 TC**) là TC-MASTER v1.4 chính thức.
> Đã recheck lại toàn bộ với tiền đề này. **C1 đổi bản chất** (không còn là "chọn sai file" mà là "alias/registry chưa theo"), đồng thời phát sinh 1 con số coverage phải chốt.

## ✅ Verify sâu trên file master đã chốt — SẠCH

| Kiểm tra | Kết quả |
|---|---|
| **SC coverage `Cms_LDP`** | 232 TC ↔ **`SC-LDP-001..232` đúng đủ 232/232** — 0 SC thiếu, 0 SC lạ ✅ |
| **SC coverage 3 sheet kênh** | 174 TC ↔ **`SC-LDPCH-001..174` đúng đủ 174/174** (52 + 58 + 64) — renumber đã áp dụng **hoàn chỉnh**, 0 sót ✅ |
| **Mã CN** | `TC_01`→`TC_07` **liên tục, không gap** sau khi bỏ USER/RBAC (Cms_LDP 01 · TAG 02 · LDP_Camera 03 · LDP_Campaign 04 · LDP_Internet 05 · INET_FULLFLOW 06 · PHONGGIAODICH 07) ✅ |
| **Dashboard** | 7 row đúng 7 sheet, nhãn Function rõ ràng, tổng **588 = Summary!C17 = 588** ✅ |
| **Công thức** | 0 lỗi `#REF!`/`#NAME?`/`#VALUE!`/`#N/A` toàn workbook · 0 công thức trỏ sheet đã xoá ✅ |
| **RTM** | 138 REQ, **138/138 đều có ≥1 TC** (0 gap) ✅ (trừ 5 REQ orphan — C4) |

→ **Bản thân file master không có lỗi nào.** Mọi finding còn lại nằm ở tầng alias/registry/module chưa generate.

## 🔴 C1 — REVISED: file đúng rồi, nhưng alias + registry vẫn trỏ bản cũ

Vẫn **CRITICAL** nhưng nay chỉ là việc cơ học (không còn cần quyết định):

| Cần sửa | Hiện tại | Phải thành |
|---|---|---|
| `03_test-cases/TC-MASTER-LATEST.xlsx` | md5 `0618458a` = `v1_R1` (707 TC, `Cms_LDP` 259 bộ cũ) | trỏ `TC-MASTER-v1.4-v2.xlsx` |
| `03_test-cases/v1.4/TC-MASTER-v1.4.xlsx` | md5 `0618458a` = `v1_R1` | trỏ file master đã chốt (hoặc bỏ alias này để tránh nhập nhằng tên `-v2`) |
| `MASTER-MEMORY §6` | đăng ký `ISC_ecp_v1.4_TC_v1_R1.xlsx`, **541 TC** | đăng ký file master, **588 TC**, 7 sheet |
| `MASTER-MEMORY §7` Downstream Path | `ISC_ecp_v1.4_TC_v1_R1.xlsx (287 TC)` | file master (588 TC) |
| `ISC_ecp_v1.4_TC_v1_R1.xlsx` | còn ở `03_test-cases/v1.4/` như file ngang hàng | chuyển `_archive/` |

**Chi phí archive `v1_R1` — đã verify chính xác, chỉ mất 4 sheet:**

| Sheet chỉ có ở `v1_R1` | Nội dung | Xử lý |
|---|---|---|
| `USER` | 69 TC | còn nguyên ở `fragments/TC-CMS-v1.4.xlsx` — không mất dữ liệu |
| `RBAC` | 23 TC | còn nguyên ở fragment — không mất dữ liệu |
| `Coverage Matrix` | matrix USER+RBAC comprehensive | còn ở fragment |
| `Coverage Matrix - PHONGGIAODICH` | matrix PHONGGIAODICH | còn ở `fragments/TC-PHONGGIAODICH-v1.4.xlsx` |

→ Ngoài 4 sheet trên, `v1_R1` **không chứa gì mà master không có**. Sheet `Cms_LDP` 259 TC của nó là bộ LDP đã archive (đã bị 232 TC thay thế), không phải dữ liệu cần giữ.

## 🟡 W-NEW (gộp W4 + W8 + phần C3) — 153 SC active không có TC trong master

Khi master = 588 TC thì con số coverage phải khai đúng như sau:

| Module | SC active | TC trong master | Lý do |
|---|---|---|---|
| USER | 23 | **0** | sheet bị loại khỏi master (quyết định PM) — 69 TC còn ở fragment |
| RBAC | 13 | **0** | như trên — 23 TC còn ở fragment |
| CMS_LDP_T45 | 109 | **0** | chưa `/generate-tc` (= C3) |
| FPTID | 8 | **0** | 8 TC ở fragment, chưa consolidate |
| **Tổng** | **153 SC** | **0 TC** | = **19% tổng SC active v1.4 (804)** |

- Phần **deliberate** (USER/RBAC, 36 SC): cần **ghi quyết định vào MEMORY + §3** để lần health-check sau không báo lại, và để report stakeholder không khai thiếu coverage một cách âm thầm.
- Phần **pending** (T45 109 + FPTID 8, 117 SC): là việc còn phải làm, không phải quyết định.

## 🔵 I-NEW — Traceability SC ID không đồng nhất giữa các sheet trong master

| Sheet | Có ghi SC ID trong TC không? |
|---|---|
| `Cms_LDP` | ✅ 232/232 (đầu cột Remark) |
| `LDP_Camera` / `LDP_Campaign` / `LDP_Internet` | ✅ 174/174 |
| `TAG` | ❌ 0 — chỉ truy vết được qua `REQ-TAG-*` |
| `PHONGGIAODICH` | ❌ 0 — chỉ qua `REQ-PHONGGIAODICH-*` |
| `INET_FULLFLOW` | ❌ 1/119 — gần như không có |

Không phải lỗi logic (RTM vẫn đủ qua REQ), nhưng `review-tc`/`vibe-test` map ngược TC→SC ở 3 sheet sau sẽ phải suy luận thủ công. Khuyến nghị bổ sung SC ID vào Remark khi có dịp regenerate 3 sheet đó.

## Findings sau recheck — không đổi

| # | Trạng thái |
|---|---|
| **C2** | ❌ chưa fix — §3 dòng Tổng vẫn 698 SC/"LDP 407"; đúng = **804 SC active** |
| **C3** | ❌ chưa fix — `CMS_LDP_T45` (40 REQ/109 SC) 0 đăng ký, 0 TC |
| **C4** | ❌ chưa fix — 5 REQ orphan `REQ-CO-013/014/015` + `REQ-COMMON-015/023` (3 TC `INET_FULLFLOW` tham chiếu) |
| **W1** | ❌ sheet `PHONGGIAODICH` master **53 TC** vs fragment **51 TC** + 1 regenerate treo (2 TC mobile) — nay là lỗi **trên chính file master đã chốt**, ưu tiên tăng lên |
| **W3** | ❌ fragment `TC-CMS-v1.4.xlsx` 3 sheet kênh vẫn `REQ-LDP-*` (master đã `REQ-LDPCH-*`) + count cũ 52/56 vs 58/64 |
| **W5** | ❌ master không có sheet Coverage Matrix dù `PHONGGIAODICH` là comprehensive mode |
| **W7** | ❌ `PIPELINE.md` §8 stale |
| **W9** | ❌ `review-tc` chưa chạy cho `CMS_LDP_CHANNEL` sau renumber |
| **W10** | ⚠️ 4 file Excel còn lock LibreOffice — **`TC-MASTER-v1.4.xlsx` (alias sắp phải trỏ lại) nằm trong số đó** → đóng trước khi sửa |
| I2/I3/I4/I5 | không đổi (I3 đã verify lại lần 2 ở trên) |

## Recommendation sau recheck (thứ tự mới)

1. **🔴 C1 (cơ học) — đóng LibreOffice, trỏ lại 2 alias về `TC-MASTER-v1.4-v2.xlsx`, chuyển `ISC_ecp_v1.4_TC_v1_R1.xlsx` vào `_archive/`, sync §6 (588 TC/7 sheet) + §7.** Đã verify chỉ mất 4 sheet và cả 4 đều còn bản fragment → an toàn.
2. **🟡 W1 — sửa sheet `PHONGGIAODICH` ngay trên master** (53 → 51 TC + 2 TC mobile regenerate). Đây giờ là lỗi duy nhất **nằm trong chính file giao hàng**.
3. **🔴 C3 — đăng ký `CMS_LDP_T45` + `/generate-tc` 109 TC.**
4. **🔴 C2 + W-NEW + W7 — 1 lượt `/analyze-requirements --update`**: §1 · §3 (row `CMS_LDP_T45` mới + row PHONGGIAODICH 27/6 + dòng Tổng 804) · ghi rõ quyết định USER/RBAC ngoài phạm vi master · `PIPELINE.md` §8.
5. **🔴 C4 — xử lý 5 REQ orphan.**
6. **🟡 W3 + W9 + W5** — dọn fragment, recheck review `CMS_LDP_CHANNEL`, chốt việc bỏ Coverage Matrix.

> **Kết luận sau recheck:** với TC-MASTER đã chốt, **`Cms_LDP` (232 TC) · `TAG` (10 TC) · 3 sheet kênh (174 TC) = 416 TC đã đủ tin cậy để vibe-test ngay** (SC coverage khớp tuyệt đối, 0 lỗi công thức, review 89-100/100). `PHONGGIAODICH` chờ mục 2. `INET_FULLFLOW` chờ mục 5. Rào cản còn lại là **alias trỏ sai** (mục 1) — sửa xong là downstream đọc đúng bộ TC.

---

**Summary sau recheck: 🔴 4 CRITICAL (C1 đổi bản chất, 3 giữ nguyên) · 🟡 9 WARNING (+1 gộp mới) · 🔵 6 INFO**
