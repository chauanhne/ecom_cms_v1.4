# Health Check Report — v1.4 ONLY (FULL)

> Generated: 2026-08-10 (run #11, sau run #10 cùng ngày + commit `941a35e` "Gỡ C5")
> Mode: **FULL + VERSION v1.4** — đọc trực tiếp MASTER-MEMORY/PIPELINE.md/CLAUDE.md/bug-index + toàn bộ 10 module `v1.4/` (cms_ldp, cms_ldp_channel, cms_ldp_t45, tag, user, rbac, internet-fullflow, phonggiaodich, fptid) + parse trực tiếp TC-MASTER v1.4 qua `openpyxl(data_only=True)` (không quy đổi qua LibreOffice vì file đã có cached value từ trước) + verify md5/git log.
> **Phạm vi: CHỈ v1.4** — theo yêu cầu, không kiểm v1.0/v1.3 (kể cả phần MASTER-MEMORY §1/§8/§8b liên quan 2 version đó).
> Đây là 1 lượt **verify độc lập** sau khi `09_reports/health-check-2026-08-10-v1.4-full-run10.md` (run #10, cùng ngày) đã tìm + fix phần lớn finding trước đó (C1/C2/C3/C4/C6/W1/W2/W3/W5/W7/W-A/W-B/W-C/W-D + phần nguồn của C5). Report này **không lặp lại nội dung run #10** trừ khi verify phát hiện claim "đã fix" KHÔNG khớp thực tế trên đĩa.

## Kết luận nhanh

Phần lớn các fix của run #10 **verify đúng là đã áp dụng thật lên đĩa** (không chỉ là log tự khai): TC-MASTER 594 TC/8 sheet với cached value đầy đủ, 0 lỗi công thức; sheet `FPTID` + RTM REQ-FPTID-001..005 tồn tại thật; `bug-index.md` BUG-007 đã dual-label v1.4; fragment kênh đã có banner đỏ STALE đúng như mô tả. **Tuy nhiên phát hiện 1 claim "đã fix" KHÔNG khớp thực tế** (C-NEW-01 dưới) và 1 lỗi data-integrity mới hoàn toàn chưa từng được ghi nhận ở bất kỳ run nào trước (C-NEW-02).

## Pipeline Status (snapshot, v1.4 only)

| Skill | MASTER-MEMORY §8c nói gì | Thực tế verify |
|---|---|---|
| analyze-requirements | Row #3 "Last Run" = 2026-08-03(2), nhưng sub-row `3r` = 2026-08-06(8) REBUILD CMS_LDP | Nội dung rebuild CÓ được ghi (ở sub-row riêng `3r`), chỉ row chính không cập nhật ngày — xem W-NEW-08 |
| generate-tc | Row #4 PARTIAL (FPTID chưa consolidate), sub-row `3s` = CMS_LDP 232 TC | **Cả 2 đều lỗi thời** — thực tế đã consolidate FPTID (8 TC) từ 2026-08-10, tổng 594 TC/8 sheet |
| review-tc | `Cms_LDP` 95/100 APPROVED (2026-08-10, agent recheck) | Đúng, nhưng 5 MINOR sau đó được fix tiếp (2026-08-10 (2), theo CLAUDE.md) **chưa có recheck độc lập lần 2** để xác nhận điểm mới |
| health-check | run #10 COMPLETED 2026-08-10 | Đúng — report `health-check-2026-08-10-v1.4-full-run10.md` tồn tại, nội dung khớp những gì tự claim (verify được phần lớn) |

## 🔴 CRITICAL (2 — cả 2 MỚI, chưa từng được run #10 hay bất kỳ run trước ghi nhận)

### C-NEW-01 — `PIPELINE.md §8` row `generate-tc` SAI, mâu thuẫn trực tiếp với claim "W7 FIXED" của chính run #10

**`PIPELINE.md` (đọc trực tiếp, dòng 61) nói:**
> "v1.4 hiện = **586 TC** trong TC-MASTER chính thức... — **7 sheet**: `Cms_LDP` 232 / `TAG` 10 / `LDP_Camera` 52 / `LDP_Campaign` 58 / `LDP_Internet` 64 / `INET_FULLFLOW` 119 / `PHONGGIAODICH` 51. ... `FPTID` (8 TC) + `CMS_LDP_T45` (0 TC, chặn bởi nguồn mất) **chưa consolidate**"

**Thực tế trên đĩa (`03_test-cases/TC-MASTER-LATEST.xlsx`, parse `data_only=True` trực tiếp, không qua bản scratch):**
- **8 sheet TC** (không phải 7): `Cms_LDP` 232, `TAG` 10, `LDP_Camera` 52, `LDP_Campaign` 58, `LDP_Internet` 64, `INET_FULLFLOW` 119, `PHONGGIAODICH` 51, **`FPTID` 8** — Dashboard!F34 = Summary!C17 = **594** (không phải 586).
- Sheet `FPTID` đã tồn tại thật trong file (không phải chỉ ở fragment), RTM có đủ 5 dòng `REQ-FPTID-001..005` (row 147-151, tổng 8 TC khớp).
- "`CMS_LDP_T45` (0 TC, **chặn bởi nguồn mất**)" — cụm "nguồn mất" cũng lỗi thời: nguồn đã được tìm lại và verify khớp 100% từ 2026-08-10 (2) (commit `941a35e`), 0 TC vẫn đúng nhưng lý do đã đổi (nay là 4 clarification blocker, không phải mất nguồn).

**Mâu thuẫn nghiêm trọng:** chính `health-check-2026-08-10-v1.4-full-run10.md` (mục "Fix — 2026-08-10 (2)") khẳng định:
> "✅ W7 FIXED — `PIPELINE.md §8`: Sync lại 3 dòng (analyze-requirements/generate-tc/review-tc) + dòng health-check phản ánh đúng trạng thái hiện tại (804 SC active, **594 TC** — đã gồm cả FPTID consolidate ở dưới, **7→8 sheet**, review score thật của từng sheet)."

Tức là báo cáo tự nhận đã sửa đúng những gì tôi vừa phát hiện còn sai. **Đọc trực tiếp file `PIPELINE.md` ngay bây giờ cho thấy fix đó KHÔNG có trên đĩa** — vẫn nguyên văn bản gốc trước fix (586 TC/7 sheet/FPTID chưa consolidate). `git log` xác nhận `PIPELINE.md` không nằm trong diff của bất kỳ commit nào sau commit rebuild CMS_LDP.

**Impact:** đây là **lần thứ 2 trong lịch sử project** xảy ra đúng 1 loại lỗi — "log/report tự nhận đã fix nhưng thay đổi không thực sự được lưu vào file" (lần 1 là chính C6 mà run #10 tìm ra, về cached formula value). Bất kỳ ai đọc `PIPELINE.md` để tra nhanh trạng thái (đúng mục đích của file này) sẽ nhận thông tin sai về số TC, số sheet, và tình trạng FPTID/CMS_LDP_T45.

**Fix:** sửa lại đúng 3 dòng #3/#4/#5 (và dòng #13 health-check) trong `PIPELINE.md §8` theo đúng số liệu đã verify ở trên (804 SC / 594 TC / 8 sheet / FPTID đã consolidate / CMS_LDP_T45 nguồn đã tìm lại nhưng còn 4 clarification blocker) — **verify lại bằng cách đọc trực tiếp file sau khi sửa**, không tin log của chính lần sửa đó.

### C-NEW-02 — `cms_ldp_t45/MEMORY.md` §4 Scenario Index: TC Status cột ghi SAI 100% ("✅ Đã tạo TC" cho toàn bộ 109 SC dù 0 TC tồn tại)

Đọc trực tiếp `02_analyze-requirements/v1.4/cms_ldp_t45/MEMORY.md` §4 — **cả 109/109 dòng SC** (SC-LDPSA-001..061, SC-LDPTL-001..048) đều có cột "TC Status" ghi **"✅ Đã tạo TC"**.

**Thực tế:** `find` trên toàn bộ `03_test-cases/` cho pattern `*ldpsa*`/`*ldp-sa*`/`*t45*`/`*thulead*` → **0 kết quả**. Không có sheet `Cms_LDP_T45`/`LDP_SA`/`LDP_ThuLead` nào trong TC-MASTER (đã verify 8 sheet TC hiện có ở C-NEW-01, không sheet nào thuộc module này). Không có fragment file riêng nào cho module này trong `03_test-cases/v1.4/fragments/`. `v1.4/cms_ldp_t45/test_scenario_map.md` (file "chính chủ" song song, cùng nội dung SC) — 0 lần xuất hiện chuỗi "Đã tạo TC" ở bất kỳ đâu, đúng thực tế 0 TC.

**Root cause:** module này được merge 2026-08-07 từ 1 bundle do 1 QC khác soạn **ngoài project ecp** (dùng project context giả định "landing-page v1.0" — tự khai trong chính `MEMORY.md §0 Provenance`). Bảng Scenario Index gốc của QC kia (cho project giả định của họ) đã có cột TC Status = "Đã tạo TC" (họ tự generate TC trong project riêng của họ), và khi merge nội dung sang ecp, cột này **bị copy nguyên văn mà không reset về trạng thái thật của ecp** (0 TC, vì generate-tc chưa từng chạy cho module này trong project ecp).

**Impact:** bất kỳ ai đọc `cms_ldp_t45/MEMORY.md` (kể cả AI agent ở phiên làm việc sau) để quyết định "còn việc gì phải làm" sẽ bị dẫn sai — thấy "Đã tạo TC" 109/109 và nghĩ chỉ còn thiếu review-tc, trong khi thực tế generate-tc còn CHƯA CHẠY LẦN NÀO cho module này (đúng, và đã bị chặn đúng bởi 4 clarification blocker theo C5 — nhưng thông tin trong chính bảng lại nói ngược lại).

**Fix:** đổi toàn bộ cột TC Status trong `cms_ldp_t45/MEMORY.md §4` từ "✅ Đã tạo TC" → "⏳ Chưa tạo TC" (hoặc tương đương, khớp quy ước cột này ở các module khác của ecp — vd `phonggiaodich/MEMORY.md` dùng gì thì theo đó) cho toàn bộ 109 dòng.

## 🟡 WARNING (8 — 1 mới + 7 carry, verify lại độc lập)

### W-NEW-01 — TC-MASTER Dashboard, dòng `FPTID` (row 11) thiếu 2/3 cột "nhập tay" (Mã CN + Function/Màn hình)

Đọc trực tiếp `TC-MASTER-LATEST.xlsx` sheet `Dashboard` (cả `data_only=True` và formula gốc): dòng 11 (FPTID) — cột C ("Mã CN") = **rỗng** (kỳ vọng `TC_10` theo đúng convention 7 sheet khác + đúng mã ghi trong `fptid/MEMORY.md`/fragment), cột E ("Function/Màn hình") = **rỗng** (7 sheet khác đều có mô tả, vd "7. Phòng giao dịch (Store Locator)"). Cột D ("Tên tab sheet") = `FPTID` đúng, cột F ("Tổng TC") = 8 đúng (vì formula chỉ phụ thuộc cột D, không phụ thuộc C/E) — nên **rollup tổng (594) không bị sai**, nhưng dòng này trông "thiếu" so với 7 dòng còn lại nếu mở file bằng Excel/LibreOffice.

**Fix:** điền `C11 = "TC_10"` + `E11 = "8. Header — Đăng nhập / Tài khoản (FPT ID SSO)"` (hoặc tên tương đương) cho khớp 7 dòng kia.

### W-02 (carry, verify lại đúng vẫn còn) — `Cms_LDP` review-tc: điểm 95/100 chưa được recheck sau đợt fix 5 MINOR cuối cùng

`review-report-v1.4.md` xác nhận **95/100 ✅ APPROVED** (2026-08-10, Agent mode độc lập, sau khi fix 2 MAJOR). Nhưng theo CLAUDE.md (mục cập nhật cuối), **cùng ngày** đã fix tiếp cả 5 MINOR còn lại ("95/100 → ước tính 100/100, **chưa recheck độc lập lần 2** để xác nhận chính thức"). Verify: không tìm thấy report/section nào sau mốc 95/100 xác nhận lại điểm — đúng như tự nhận.
**Fix:** `/review-tc --recheck --module CMS_LDP` khi cần điểm chính thức mới trước khi dùng làm cơ sở automation/vibe-test diện rộng.

### W-03 (carry, verify lại đúng vẫn còn) — `CMS_LDP_CHANNEL` (174 SC/TC, 3 sheet kênh) chưa từng review-tc dưới ID mới

`grep -c "CMS_LDP_CHANNEL\|LDPCH" review-report-v1.4.md` = 0. 3 report cũ (99/98/98 cho `LDP_Camera`/`LDP_Campaign`/`LDP_Internet`) đánh giá dưới ID `REQ-LDP-*` cũ (trước khi tách module 2026-08-07, đổi sang `REQ-LDPCH-*`/`SC-LDPCH-*`). Traceability đã đổi nhưng chưa có review nào verify lại dưới ID mới.
**Fix:** `/review-tc --module CMS_LDP_CHANNEL`.

### W-04 (carry, verify lại đúng vẫn còn) — `FPTID` (8 SC/TC) chưa từng qua review-tc

Xác nhận: không có report riêng cho FPTID trong `11_tc-review/`; 2 lần xuất hiện chuỗi "FPTID" trong `review-report-v1.4.md` đều thuộc ngữ cảnh khác (mô tả file TC-MASTER lúc review `Cms_LDP`, không phải review chính FPTID). §8c cũng không có row review-tc nào cho FPTID.
**Fix:** `/review-tc --version v1.4 --module FPTID`.

### W-05 (carry, verify lại — vẫn đúng theo thiết kế, không phải gap) — Fragment kênh `TC-CMS-v1.4.xlsx` vẫn stale (theo quyết định 2026-08-10)

Verify trực tiếp: 3 sheet `LDP_Camera`/`LDP_Campaign`/`LDP_Internet` trong fragment có tab màu đỏ (`FFCC0000`) + banner cảnh báo ở ô A1 đúng như run #10 mô tả đã fix (W3). Đây là quyết định có chủ đích ("flag thay vì sync" — rủi ro corruption nếu sync 461+457 merged cell), không phải finding mới cần action, chỉ liệt kê để đầy đủ bức tranh.

### W-06 (carry, verify lại đúng vẫn còn) — MASTER-MEMORY §1 Version Registry, cột "Tổng DOC" v1.4 vẫn ghi **17**, thiếu 6 DOC mới

§1 dòng v1.4, cột "Tổng DOC" = `17 (DOC-v1.4-01..17...)`. Nhưng §2 DOC ID Registry đã đăng ký đủ tới `DOC-v1.4-20` (18/19/20 — PRD update + List Section + demo HTML), và `cms_ldp_t45/MEMORY.md §2` tự đăng ký thêm `DOC-v1.4-21/22/23`. Tổng DOC thật ≥ 23, không phải 17. Cell này có 1 ghi chú APPEND ở cuối (fix 2026-08-10 C2) nhưng ghi chú đó chỉ đính chính lại **số SC** ("Tổng SC active v1.4 đúng = 804"), **không đả động gì tới số DOC** — nên riêng sub-value "17" này vẫn chưa được đính chính, dễ bị đọc nhầm nếu chỉ nhìn đầu cell.
**Fix:** thêm 1 câu đính chính DOC count (hoặc sửa thẳng "17" → "23") trong cùng đợt sync §1 tiếp theo.

### W-07 (carry, verify lại đúng vẫn còn) — BUG-007 (P1 Critical) vẫn Open, đã 28 ngày — vượt ngưỡng stale

`bug-index.md` xác nhận BUG-007 vẫn Status = Open, ngày phát hiện 2026-07-13 → nay 2026-08-10 = 28 ngày (ngưỡng E-04 là 14 ngày). Đã dual-label v1.4 đúng (verify W-B fix của run #10 áp dụng đúng), nhưng bug tự thân vẫn chưa fix — chặn thi hành 8 SC-EXTRA trong `INET_FULLFLOW`.

### W-08 (carry, hạ mức so với run #10 vì nội dung THẬT SỰ có, chỉ label ngày bị lệch) — `MASTER-MEMORY §8c` row chính "analyze-requirements" (#3) "Last Run" đứng ở 2026-08-03, không phản ánh rebuild CMS_LDP

Verify: nội dung rebuild 2026-08-06 CÓ được ghi nhận đầy đủ, nhưng ở **sub-row riêng `3r`** (dòng 368, "Last Run 2026-08-06 (8)"), không phải cập nhật tại chỗ vào row #3 chính. Người đọc lướt nhanh theo thứ tự bảng (thấy row #3 trước) dễ bỏ sót sub-row `3r` nằm cách đó ~15 dòng. Không phải mất dữ liệu, chỉ là UX-của-bảng kém — hạ xuống WARNING thay vì CRITICAL vì thông tin thật sự tồn tại trên đĩa.

## 🔵 INFO (5, không cần action gấp)

1. Pattern "số liệu đúng nằm ở cuối 1 cell rất dài, số liệu đầu cell là lịch sử/stale" tái diễn ở cả §1, §3, §6 MASTER-MEMORY (804/594/cdf0ceade... đều đúng, chỉ cần đọc hết cell) — đây là quy ước đã biết của project (đã từng bị flag I2/I3 ở các run trước), không phải lỗi mới, chỉ nhắc lại vì vẫn gây khó đọc.
2. `10_source-code/MEMORY.md`: 0 mention "v1.4" (grep xác nhận lại) — automation hiện chỉ cover v1.0/v1.3, Group D checks N/A cho v1.4 như các run trước đã ghi nhận.
3. Nguồn `cms_ldp_t45` (`DOC-v1.4-21/22/23`) trỏ tới file vật lý có tên `DOC-v1.0-FIG-01-LDP-SA-wireframe.md`/`DOC-v1.0-CMS-01-cms-ldp-admin.md`/`DOC-v1.0-FIG-02-LDP-ThuLead-wireframe.md` — tên file trên đĩa vẫn mang convention "ngoại lai" (`DOC-v1.0-*`, từ project giả định của QC khác), chỉ được re-label đúng convention ecp (`DOC-v1.4-2x`) bên trong MEMORY, không đổi tên file thật. Cosmetic, đã tự ghi nhận trong provenance note của module.
4. `PHONGGIAODICH`: verify độc lập lại con số 27 active + 6 DEPRECATED (33 cumulative, ID 001-033, deprecated = 003/004/018/019/020/028) — **khớp chính xác** với giá trị mà C2/W2 fix của run #10 đã chọn dùng để tính ra 804. Không phát hiện lệch nào ở đây (khác run #10 lúc đó còn phải "tự chọn tin số 27/6").
5. RTM `Tổng` (614) vẫn > tổng TC thật (594) — verify lại: chênh lệch +20 (không phải +21 như run #9 từng ghi) khớp đúng kỳ vọng "1 TC full-flow map nhiều REQ cùng lúc" mà run #10 (W-D) đã kết luận "không phải lỗi" — re-verify nhanh 2 dòng REQ-FPTID bất kỳ cho thấy tổng khớp đúng 8 TC mới, không có lạm phát bất thường phát sinh từ đợt consolidate FPTID.

## Cross-Reference Matrix (v1.4, verify lại)

| Module | Analyze (SC) | TC-MASTER | review-tc | Trạng thái |
|---|---|---|---|---|
| CMS_LDP | 232 | 232 ✅ | 95/100 (cần recheck sau 5 MINOR fix) | 🟡 W-02 |
| CMS_LDP_CHANNEL | 174 | 174 ✅ (3 sheet) | chưa review dưới ID mới | 🟡 W-03 |
| CMS_LDP_T45 | 109 | **0** (đúng, bị chặn C5) nhưng MEMORY tự ghi sai "Đã tạo TC" | — | 🔴 C-NEW-02 |
| TAG | 10 | 10 ✅ | 99/100 | 🟢 OK |
| USER | 23 | 0 trong master (69 ở fragment, quyết định PM) | 98/100 raw | 🟡 (đã ghi quyết định, không phải gap) |
| RBAC | 13 | 0 trong master (23 ở fragment, quyết định PM) | 98/100 raw | 🟡 (đã ghi quyết định, không phải gap) |
| PHONGGIAODICH | 27 active | 51 ✅ | 100/100 thật | 🟢 OK |
| FPTID | 8 | 8 ✅ (consolidate 2026-08-10) | ⏳ chưa review | 🟡 W-04 |
| INET-FULLFLOW (+EXTRA) | ~112 | 119 ✅ | ⏳ | 🟡 W-07 (BUG-007) |
| **Tổng SC active v1.4** | **804** (đúng, xem §1/§3 cuối cell) | **594 TC / 8 sheet** (đúng trên đĩa) | — | `PIPELINE.md` **chưa phản ánh** (C-NEW-01) |

## Recommendation (thứ tự ưu tiên)

1. **🔴 C-NEW-01** — sửa lại `PIPELINE.md §8` (3-4 dòng) theo đúng số liệu thật, verify bằng cách đọc lại file sau khi sửa (không tin log của chính lần sửa).
2. **🔴 C-NEW-02** — sửa cột TC Status trong `cms_ldp_t45/MEMORY.md §4` (109 dòng "Đã tạo TC" → "Chưa tạo TC").
3. **🟡 W-NEW-01** — điền 2 ô trống Dashboard!C11/E11 (Mã CN + Function của FPTID).
4. **🟡 W-06** — sửa "Tổng DOC = 17" → 23 ở MASTER-MEMORY §1.
5. Các WARNING carry còn lại (W-02/03/04/07/08) — theo đúng thứ tự đã khuyến nghị ở run #10, không đổi: recheck review-tc `Cms_LDP`, review-tc lần đầu cho `CMS_LDP_CHANNEL` + `FPTID`, xử lý BUG-007, và cân nhắc đưa nội dung sub-row `3r/3s/3t` lên row chính hoặc thêm con trỏ rõ ràng ở row #3.

---

**Summary run #11 (v1.4 only): 🔴 2 CRITICAL (mới) · 🟡 8 WARNING (1 mới + 7 carry) · 🔵 5 INFO · phần lớn fix của run #10 verify đúng là đã áp dụng thật (TC-MASTER 594 TC/8 sheet cached-value đầy đủ, bug-index, fragment banner).**
