# Health Check Report — v1.4 (FULL)

> Generated: 2026-08-07
> Mode: **FULL** (parse Excel qua LibreOffice headless recalc, không chỉ MEMORY .md)
> Scope: **v1.4 — LOẠI TRỪ module INET-FULLFLOW/EXTRA** (theo yêu cầu user)
> Run #7 (trước đó: run #5 FULL 2026-08-03, run #6 targeted RTM 2026-08-03)

## Files checked

| Nhóm | File |
|---|---|
| Registry | `PIPELINE.md` · `CLAUDE.md` · `02_analyze-requirements/MASTER-MEMORY.md` (§1/§3/§6/§7/§8c) · `Project_rule.md` |
| Analyze v1.4 | `v1.4/cms_ldp/` · `v1.4/tag/` · `v1.4/user/` · `v1.4/rbac/` · `v1.4/phonggiaodich/` · `v1.4/fptid/` (mỗi folder 5 file) + `v1.4/_archive/ldp-2026-08-06/` |
| TC (Excel, recalc thật) | `03_test-cases/v1.4/ISC_ecp_v1.4_TC_v1_R1.xlsx` (707 TC) · `ISC_ecp_v1.4_TC_v2_R1.xlsx` (588 TC, mới 2026-08-07) · 5 fragment |
| Review | `11_tc-review/review-report-v1.4.md` (+ 3 report module) |
| Bug | `05_bug-reports/bug-index.md` |
| Không kiểm | `v1.4/internet-fullflow/` + sheet `INET_FULLFLOW` (user loại trừ) |

## Pipeline Status — v1.4 (MASTER-MEMORY §8c)

| Skill | Status | Ghi chú health-check |
|---|---|---|
| analyze-requirements | COMPLETED | ✅ 6 module v1.4 đều có đủ 5 file |
| generate-tc | **PARTIAL** (row 3s, 4) | ⚠️ row 3s ghi "chưa consolidate" — nay ĐÃ consolidate vào `v2_R1` nhưng §8c chưa cập nhật |
| review-tc | COMPLETED (row 3t) | ⚠️ 89/100 CONDITIONAL, 2 MAJOR chưa fix |
| vibe-test → test-report | NOT_STARTED | URL/route CMS admin STG chưa xác nhận (RISK-CMS-12) |

## Findings by Severity

### 🔴 CRITICAL (2)

#### [C-02] C1 — 174 TC của 3 sheet kênh mất traceability sau REBUILD `LDP` → `CMS_LDP`

- **Bộ analyze ACTIVE** (`v1.4/cms_ldp/requirement_traceability.md`): `REQ-LDP-033` = *"Cấu hình Popup Form tư vấn chung"*, `REQ-LDP-034` = *"Loại trang Custom HTML"*, `REQ-LDP-035..038` = Lưu nháp / Chỉnh sửa 2 bước / Lần sửa cuối / XSS.
- **Bộ ARCHIVE** (`v1.4/_archive/ldp-2026-08-06/requirement_traceability.md`): `REQ-LDP-033` = *"Data Accuracy trên kênh — 8 section template Camera AI × Web/Mobile"*, và giữ tiếp `REQ-LDP-039..045` (Campaign/Internet).
- **TC thực tế:** `LDP_Camera` dùng REQ-LDP-033..036 · `LDP_Campaign` dùng 038..041 · `LDP_Internet` dùng 042..045 — **toàn bộ đều là nghĩa của bộ ARCHIVE**.
- **Bộ active tuyên bố channel render NGOÀI phạm vi** (`cms_ldp/requirement_traceability.md §2`): *"kiểm thử hiển thị LDP trên kênh khách hàng ... chỉ giữ 3 SC ở mức integration (SC-LDP-214/215/216), phần còn lại tách sang đợt riêng"*.
- **Impact:** 174/588 TC (**30%** file mới `v2_R1`) không có REQ/SC active nào bảo trợ. Đồng thời mã `REQ-LDP-033..036` + `REQ-LDP-038` **tồn tại đồng thời 2 nghĩa** → mọi công thức RTM dùng wildcard `COUNTIF("*"&REQ&"*")` gộp chung nhóm admin + nhóm kênh sẽ **cộng nhầm**. (File `v2_R1` đã chặn tạm bằng cách khoá phạm vi đếm theo từng sheet — chỉ là workaround ở tầng Excel, gốc vẫn chưa xử lý.)
- **Fix:** `/analyze-requirements --update` — chọn 1 trong 2:
  (a) đưa channel-render thành module riêng với dải REQ không trùng (vd `REQ-LDPCH-001..013`) rồi regenerate cột Req ID của 3 sheet; hoặc
  (b) chính thức tuyên bố 3 sheet kênh thuộc bộ ARCHIVE, tách khỏi bộ TC giao hàng.

#### [B-01] C2 — MASTER-MEMORY §3 dòng "Tổng" + §1 Version Registry vẫn dùng số của bộ LDP đã archive

| Nguồn | Ghi | Thực tế |
|---|---|---|
| `MASTER-MEMORY §3` dòng Tổng | **698 SC active**, trong đó "453 v1.4 CMS [**LDP 407** + TAG 10 + USER 23 + RBAC 13]" | CMS thực tế = **278** (CMS_LDP **232** + TAG 10 + USER 23 + RBAC 13) |
| `MASTER-MEMORY §1` row v1.4 (dòng 31) | 333 REQ / 290 SC | lệch 2 thế hệ (trước cả đợt +150 SC section-level 2026-08-06) |
| `MASTER-MEMORY §3` row `CMS_LDP` | "**⏳ Chưa generate-tc**" | đã generate 232 TC (2026-08-07) **và** đã review 89/100 |

- **Tổng đúng** (loại INET-FULLFLOW/EXTRA) = 200 (lineage v1.0-v1.3) + 278 (CMS) + 27~29 (PHONGGIAODICH — xem W2) + 8 (FPTID) = **513 hoặc 515 SC**.
- **Đây là drift TÁI PHÁT lần thứ 4** (run #1 2026-07-21 C1/C2 · run #2 2026-07-22 W1 · run #4 2026-08-03 · nay). Root cause không đổi: dòng Tổng viết tay, không cộng lại từ 4 module con sau mỗi lần module thay đổi.
- **Fix:** `/analyze-requirements --update` sync §1 + §3 (row CMS_LDP + dòng Tổng).

### 🟡 WARNING (6)

#### [C-04] W1 — Sheet `PHONGGIAODICH` trong TC-MASTER STALE so với fragment

| Nguồn | TC | Priority | Ngày |
|---|---|---|---|
| `fragments/TC-PHONGGIAODICH-v1.4.xlsx` (mới nhất) | **51** | High 11 / Medium 17 / Low 23 | 2026-08-06 |
| Sheet trong `ISC_ecp_v1.4_TC_v1_R1.xlsx` | 53 | High 12 / Medium 17 / Low 24 | 2026-07-30 |
| Sheet trong `ISC_ecp_v1.4_TC_v2_R1.xlsx` (file mới) | **53** ❌ | — | kế thừa bản cũ |

- File `v2_R1` vừa dựng **kế thừa nguyên bản 53 TC cũ**, chưa lấy fragment 51 TC.
- Ngoài ra `phonggiaodich/MEMORY.md` header còn ghi **1 lần regenerate NỮA chưa chạy** (2026-08-06 (3)): *"Next: `/generate-tc --regenerate --module PHONGGIAODICH` (chỉ 2 TC mobile bị ảnh hưởng: TC_09.36/TC_09.38)"* — rule "mobile mở app chỉ đường" thay vì tab mới.
- Drift phụ trong chính `§10 TC Generation Log`: dòng 2026-08-06 ghi `Medium:16, Low:24` nhưng fragment thật là `Medium:17, Low:23`.
- **Fix:** chạy regenerate còn treo → rồi `/generate-tc --sync` cho riêng sheet này.

#### [B-01/B-05] W2 — PHONGGIAODICH: SC count lệch giữa module MEMORY và MASTER-MEMORY

| Nguồn | Ghi |
|---|---|
| `v1.4/phonggiaodich/MEMORY.md §4` Module Summary | 33 cumulative · **6 DEPRECATED** · P1 11 + P2 10 + P3 6 = **27 active** |
| `MASTER-MEMORY §3` row PHONGGIAODICH | **29 active + 4 DEPRECATED** |

- Lệch **2 SC**. Nguyên nhân: đợt 2026-08-06 deprecate thêm SC-PHONGGIAODICH-003/004 (bỏ filter Phường/Xã) — module MEMORY đã cập nhật, MASTER-MEMORY chưa.
- Ảnh hưởng trực tiếp con số Tổng ở C2.

#### [C-03/A-04] W3 — MASTER-MEMORY §6 + §7 ghi TC count cũ 2 thế hệ

| Nguồn | Ghi | Thực tế (recalc thật) |
|---|---|---|
| §6 TC Files Registry v1.4 | **541** — `LDP_Camera 52 / LDP_Campaign 52 / LDP_Internet 56` | file `v1_R1` = **707** — `52 / 58 / 64` |
| §7 Downstream Path Registry | "287 TC, consolidated 2026-07-23 (9)" | 707 |
| §6 | chưa có dòng nào cho `ISC_ecp_v1.4_TC_v2_R1.xlsx` (588 TC, 2026-08-07) | — |

#### W4 — Quyết định PM bỏ **USER + RBAC** chưa được ghi vào bất kỳ MEMORY nào

- File `v2_R1` (2026-08-07) đã xoá 2 sheet theo PM confirm, ghi lại ở `03_test-cases/v1.4/CHANGELOG.md`.
- Nhưng `MASTER-MEMORY §3` vẫn liệt kê **USER 23 SC / 69 TC** và **RBAC 13 SC / 23 TC** là active, `§8c` không có row nào ghi quyết định này.
- **36 SC + 92 TC** nay nằm ngoài bộ TC giao hàng nhưng vẫn "active" trên giấy tờ → mọi report/GO-NO-GO đọc MASTER-MEMORY sẽ tính nhầm.
- **Fix:** `/analyze-requirements --update` đánh dấu 2 module DEPRECATED/OUT-OF-SCOPE kèm lý do + ngày PM confirm.

#### [C-08] W5 — Bỏ 2 sheet `Coverage Matrix` va chạm rule mode-aware

- `PHONGGIAODICH` ở mode **`comprehensive`** (`§10`: `B1, B2, B3(giảm), B6`) → theo rule generate-tc, sheet `Coverage Matrix` là **mandatory**.
- File `v2_R1` đã bỏ cả `Coverage Matrix` lẫn `Coverage Matrix - PHONGGIAODICH` theo yêu cầu user.
- **Đây là deviation CÓ CHỦ ĐÍCH**, không phải lỗi — nhưng cần ghi vào MEMORY để `/review-tc` lần sau không báo lại (finding R2-16/R2-17), và để `/generate-tc --consolidate` không tự sinh lại.

#### W6 — 232 TC `Cms_LDP` được consolidate nguyên trạng khi review vẫn còn 2 MAJOR chưa fix

- `§8c row 3t` (2026-08-07): **🟡 89/100 CONDITIONAL** — 0 CRITICAL / **2 MAJOR** / 5 MINOR / 5 INFO.
  - **M1** `TC_01.61` — gate completeness Bước 2 nói "10 trường" nhưng liệt kê 9 (thiếu URL Slug cấp 2) + đếm sai số trường bắt buộc (3 vs 4). Đây là gate **DUY NHẤT** bảo vệ Bước 2.
  - **M2** `TC_01.143` — assert cứng `Giá [không cho sửa theo PRD]` trong khi PRD `§VI.B.3` ghi `Giá → Cho chỉnh` và `C-CMSLDP-04` còn OPEN; sibling `TC_01.145` nói ngược lại → rủi ro FAIL nhầm build đúng. **Root cause ở tầng SC** (`SC-LDP-143`) → fix phải sửa cả SC lẫn TC, nếu không regenerate sau sẽ tái phát.
  - MINOR đáng chú ý: **51 occurrence** tên template `LDP SA (FPT Play)` vs `LDP SA - FPT Play` → phá key tra bảng "Field inventory 49 section-instance" mà chính Remark bắt tester dùng.
- Cả 7 finding này **đã theo file `v2_R1` vào bộ TC giao hàng**.

### 🔵 INFO (4)

| ID | Finding |
|---|---|
| I1 | **FPTID** — 8 TC ở `fragments/TC-FPTID-v1.4.xlsx`, review status `⏳`, chưa consolidate vào workbook nào. Đúng theo phạm vi user chọn cho `v2_R1`, nhưng đây là module v1.4 **duy nhất** không có mặt trong bộ TC giao hàng. |
| I2 | `MASTER-MEMORY §8c` chưa có row cho việc dựng `ISC_ecp_v1.4_TC_v2_R1.xlsx` (2026-08-07); §6 chưa đăng ký file. Chỉ mới ghi ở `03_test-cases/v1.4/CHANGELOG.md`. |
| I3 | `rbac/MEMORY.md` dùng ký hiệu dải (`SC-RBAC-003/004/005`, `SC-RBAC-008..011`) nên script quét ID đơn lẻ báo thiếu 4 SC — **đã verify: KHÔNG phải gap thật**. Ghi nhận để lần check sau không báo lại. |
| I4 | 5 REQ ID "không xác định" (`REQ-CO-013/014/015`, `REQ-COMMON-015/023`) — thuộc `INET_FULLFLOW`, **ngoài scope** lần check này. |

## Cross-Reference Matrix — v1.4 (trừ INET-FULLFLOW)

| Module | Analyze (SC active) | TC-MASTER `v2_R1` | Fragment | Review | Trạng thái |
|---|---|---|---|---|---|
| CMS_LDP | 232 (38 REQ) | **232** ✅ | 232 ✅ | 🟡 89/100, 2 MAJOR chưa fix | ⚠️ W6 |
| TAG | 10 (8 REQ) | **10** ✅ | 10 ✅ | 99/100 APPROVED | 🟢 OK |
| USER | 23 (12 REQ) | ❌ đã xoá (PM) | 69 | 98/100 raw | ⚠️ W4 — MEMORY chưa ghi |
| RBAC | 13 (6 REQ) | ❌ đã xoá (PM) | 23 | 98/100 raw | ⚠️ W4 — MEMORY chưa ghi |
| LDP_Camera | **0 active** (archive) | 52 | — | 99/100 | 🔴 C1 orphan |
| LDP_Campaign | **0 active** (archive) | 58 | — | 98/100 | 🔴 C1 orphan |
| LDP_Internet | **0 active** (archive) | 64 | — | 98/100 | 🔴 C1 orphan |
| PHONGGIAODICH | 27 (18 REQ) | 53 ❌ | **51** | 100/100 APPROVED | ⚠️ W1 stale |
| FPTID | 8 (5 REQ) | — (ngoài scope file) | 8 | ⏳ chưa review | 🔵 I1 |

## Verify Excel (LibreOffice headless recalc thật)

| Kiểm tra | `v1_R1` | `v2_R1` |
|---|---|---|
| Lỗi công thức (`#REF!`/`#NAME?`/`#VALUE!`) | 0 | **0** ✅ |
| Dashboard tổng = Summary!C17 | 707 = 707 ✅ | 588 = 588 ✅ |
| Testcase ID unique + liên tục | ✅ | ✅ `TC_01.1..TC_07.53` |
| RTM REQ có 0 TC (gap) | — | **0** ✅ (138/138 REQ) |
| Công thức trỏ sheet đã xoá | — | **0** ✅ |

## Recommendation (thứ tự ưu tiên)

1. **🔴 C1 — quyết định số phận 3 sheet kênh** (174 TC, 30% bộ TC). Đây là finding nặng nhất và chặn mọi báo cáo coverage đáng tin. Cần user/BA chốt hướng (a) hay (b) trước khi làm gì khác.
2. **🔴 C2 + 🟡 W2 + W3 + W4 — 1 lượt `/analyze-requirements --update` sync MASTER-MEMORY** (§1 Version Registry · §3 row CMS_LDP + row PHONGGIAODICH + dòng Tổng · §6 TC Files Registry + đăng ký `v2_R1` · §7 Downstream Path · §8c row mới cho USER/RBAC out-of-scope + row dựng `v2_R1`). Gộp chung vì cùng 1 file, cùng 1 loại drift.
3. **🟡 W1 — chạy nốt regenerate PHONGGIAODICH còn treo** (2 TC mobile) rồi `/generate-tc --sync` sheet `PHONGGIAODICH` vào `v2_R1` (53 → 51+).
4. **🟡 W6 — fix M1 + M2 của CMS_LDP** (kèm sửa `SC-LDP-143` ở tầng phân tích, nếu không sẽ tái phát) + chuẩn hoá 51 occurrence tên template, rồi `/review-tc --recheck --module CMS_LDP`.
5. **🟡 W5 — ghi nhận quyết định bỏ Coverage Matrix** vào MEMORY để không bị sinh lại / báo lại.
6. **🔵 I1 — quyết định có đưa FPTID (8 TC) vào bộ giao hàng không.**

> **Khuyến nghị chốt:** KHÔNG dùng `ISC_ecp_v1.4_TC_v2_R1.xlsx` làm cơ sở vibe-test/automation cho tới khi xong mục 1 + 3. Riêng sheet `Cms_LDP` (232 TC) và `TAG` (10 TC) đã đủ tin cậy để bắt đầu, với điều kiện chấp nhận 2 MAJOR ở mục 4 sẽ được fix song song.
