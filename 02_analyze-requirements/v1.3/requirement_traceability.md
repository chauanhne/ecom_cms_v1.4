# Requirement Traceability — v1.3

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.
>
> **Ghi chú req_notation (v1.3):** `Project_rule.md §9 = none` cho DOC v1.0. DOC-v1.3-01 có dùng nhãn **BR-xx** trong khối Business Rules NHƯNG BR-xx lặp lại (reset) trong từng chức năng (§1, §2, §3, §4) → KHÔNG phải ID toàn cục. Vì vậy cột "Maps (Ref DOC)" dùng định vị `§<chức năng> · BR-xx` hoặc `§<chức năng> · field STT <n>`. Không bịa ID toàn cục.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module PROMO — DOC-v1.3-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-PROMO-001 | §1 BR-05/BR-06 · Basic Flow b2 | §1 | SC-PROMO-001 | — |
| REQ-PROMO-002 | §1 BR-01/BR-02 · field STT 2 | §1 | SC-PROMO-002, SC-PROMO-003 | — |
| REQ-PROMO-003 | §1 BR-03 | §1 | SC-PROMO-004 | — |
| REQ-PROMO-004 | §1 BR-04 · Basic Flow b6 · fields STT 3,4,5,6,8 (rev.2: +Enter, +SKU cascade theo Service) | §1 | SC-PROMO-005, 006, 007, 008(MOD), 009(MOD) | C-PROMO-008 |
| REQ-PROMO-005 | §1 BR-05 · field STT 21 | §1 | SC-PROMO-010 | — |
| REQ-PROMO-006 | §1 BR-07 · fields STT 16-19 | §1 | SC-PROMO-023 (+ verify ở 024, 047) | — |
| REQ-PROMO-007 | §1 field STT 9 · Basic Flow b7 | §1 | SC-PROMO-011, 012, 013 | C-PROMO-007 |
| REQ-PROMO-008 | §1 fields STT 10, 11 | §1 | SC-PROMO-014 | — |
| REQ-PROMO-009 | §1 fields STT 7, 20 | §1 | SC-PROMO-015, 016 | — |
| REQ-PROMO-010 | §1 fields STT 12-19 | §1 | SC-PROMO-022, 023 | — |
| REQ-PROMO-011 | §1 Alternative Flow | §1 | SC-PROMO-017, 018, 019 | — |
| REQ-PROMO-012 | §1 Exception Flow | §1 | SC-PROMO-020, 021 | — |
| REQ-PROMO-013 | §2 Basic Flow b7 | §2 | SC-PROMO-024 | — |
| REQ-PROMO-014 | §2 fields STT 2,3 · BR-05 | §2 | SC-PROMO-025, 026 | C-PROMO-001, C-PROMO-003 |
| REQ-PROMO-015 | §2 field STT 4 · BR-01 (rev.2: Dropdown + ẩn kênh đã có content) | §2 | SC-PROMO-027(MOD), 054(NEW) | C-PROMO-009 |
| REQ-PROMO-016 | §2 Exception Flow | §2 | SC-PROMO-028 | — |
| REQ-PROMO-017 | §2 field STT 5 · block "Định nghĩa sản phẩm trong gói" (rev.2: gỡ đi kèm/Extra + tab SKU-trong-gói; tab đổi tên "SKU Main"; +2-tab-giữ-data; 07/07-3: load không phân biệt loại SKU) | §2 | SC-PROMO-029(MOD), 030(MOD), 055(NEW); ~~031~~ ~~052~~ DEPRECATED | C-PROMO-007, C-PROMO-010, C-PROMO-015 |
| REQ-PROMO-018 | §2 field "Gói tính cước" (07/07-3: confirmed luôn default Trả trước) | §2 | SC-PROMO-032 | C-PROMO-016 |
| REQ-PROMO-019 | §2 field STT 6 (rev.2: gỡ auto-cycle Dịch vụ bổ sung; 07/07-3: xác nhận là nguồn duy nhất cho rule chu kỳ trùng) | §2 | SC-PROMO-033; ~~035~~ DEPRECATED | C-PROMO-004, C-PROMO-014 |
| ~~REQ-PROMO-020~~ | §2 Exception Flow | §2 | ~~SC-PROMO-034~~ DEPRECATED (07/07-3) | C-PROMO-014 |
| REQ-PROMO-021 | §2 field STT 7 | §2 | SC-PROMO-036 | — |
| REQ-PROMO-022 | §2 field STT 8 | §2 | SC-PROMO-037, 038 | — |
| REQ-PROMO-023 | §2 field STT 9 (+ DOC-v1.3-06 đoạn 3, pending — gap ảnh) | §2 | SC-PROMO-039 | C-PROMO-013 |
| REQ-PROMO-024 | §2 field STT 10 | §2 | SC-PROMO-040 | — |
| REQ-PROMO-025 | §2 fields STT 11, 12 | §2 | SC-PROMO-041, 042 | C-PROMO-005 |
| REQ-PROMO-026 | §2 BR-06 (rev.2: +unique 1 bản ghi/cặp gói+kênh) | §2 | SC-PROMO-043(MOD), 053(NEW) | — |
| REQ-PROMO-027 | §2 field STT 13 · Exception Flow | §2 | SC-PROMO-044, 045 | — |
| REQ-PROMO-028 | §3 Basic Flow b1 · Business Rules (rev.2: gỡ "chỉ đọc" → doc khớp editable) | §3 | SC-PROMO-046 | C-PROMO-002 (doc-aligned) |
| REQ-PROMO-029 | §3 BR-01/BR-02 · Basic Flow b2-b5 | §3 | SC-PROMO-047 | — |
| REQ-PROMO-030 | §3 Alternative/Exception Flow | §3 | SC-PROMO-048, 049 | C-PROMO-006 |
| REQ-PROMO-031 | §4 Basic Flow b1-b2 · Business Rules | §4 | SC-PROMO-050 | C-PROMO-007 |
| REQ-PROMO-032 | §4 Business Rules | §4 | SC-PROMO-051 | C-PROMO-007 |
| REQ-PROMO-033 | §5 "API" · ảnh image5 | §5 | — (reference, ngoài scope test UI) | C-PROMO-005 |
| REQ-PROMO-034 | DOC-v1.3-06 đoạn 1 (✅ confirmed 07/07 — optional, overrides REQ-018/019 "Y") | — | SC-PROMO-056 | C-PROMO-011 |
| REQ-PROMO-035 | DOC-v1.3-06 đoạn 2 (✅ confirmed 07/07 — tab "SKU" để trống, phát triển sau) | — | SC-PROMO-057 | C-PROMO-010, C-PROMO-012 |

## 2. Coverage Summary
- **Scenario active có REQ + DOC source:** 53/53 (100%) — cumulative 57, DEPRECATED 4 (SC-031/034/035/052). **0 BLOCKED** (SC-056/057 unblocked 2026-07-07).
- **REQ có ≥1 scenario active:** 33/35 (~94%) — tất cả REQ functional/validation/business-rule/permission còn active đều có SC.
- **REQ chưa có scenario (gap có chủ đích):** REQ-PROMO-033 (API Open API Product Hub) — tích hợp backend, ngoài phạm vi test UI v1.3. **REQ-PROMO-020 DEPRECATED (07/07-3)** — không còn scenario active (SC-PROMO-034 deprecated).
- **(Mốc cập nhật):** 2026-06-23 INIT delta v1.3 — 33 REQ / 51 SC / 8 clarification (2 BLOCKER). · 2026-06-23 UPDATE — +SC-PROMO-052 (OR+DISTINCT). · 2026-06-29 UPDATE — BA giải đáp C-PROMO-001/002/004/007 = RESOLVED → 0 BLOCKER; generate-tc 52 TC (APPROVED). · **2026-07-03 UPDATE (URD rev.2 `_03072026.docx`)** — DEPRECATE SC-031/035/052 (gỡ đi-kèm/Extra + auto-cycle + tab SKU-trong-gói); MODIFY SC-008/009/027/029/030/043; +NEW SC-053/054/055 (unique BR-06, ẩn kênh, giữ data tab); +C-PROMO-009 (Kênh bán Dropdown vs multi — OPEN), +C-PROMO-010 (tab 2 chưa rõ — OPEN); C-PROMO-002 doc-aligned; C-PROMO-003 RE-OPENED. **⚠️ 52 TC cần REGENERATE.** · **2026-07-07 (1) UPDATE (DOC-v1.3-06 `update ngay 0707.odt`, ghi chú rời — BA CHƯA đưa vào URD)** — +REQ-PROMO-034/035, +SC-PROMO-056/057 (🚫 BLOCKED); +C-PROMO-011 (BLOCKER), +C-PROMO-012, +C-PROMO-013 (gap non-blocking). · **2026-07-07 (2) UPDATE (QC xác nhận)** — **C-PROMO-011 RESOLVED** (Gói tính cước+Chu kỳ = optional, "Y" rev.2 sai) → SC-PROMO-056 unblocked; **C-PROMO-009 RESOLVED** (Kênh bán = multi-select) → SC-PROMO-027 sync; **C-PROMO-012 RESOLVED** (tab 1 = "Gói bán", KHÔNG đổi tên) + **C-PROMO-010 RESOLVED** (tab "SKU" để trống, phát triển sau) → SC-PROMO-030/057 sync; **C-PROMO-007 RESOLVED HOÀN TOÀN** (logic đa-gói Thiết bị Main = AND/intersection, đảo ngược answer OR+DISTINCT 2026-06-23) → SC-PROMO-029 sync. **PROMO trở lại 0 BLOCKER**, còn 3 CL non-blocking (C-PROMO-003/006/013). Màn Danh sách KHÔNG đổi. **⚠️ 52 TC hiện có cần SYNC lại 3 chỗ (SC-027/029/030) trước khi coi là hoàn toàn khớp** — không cần quay lại BA nhưng nên đối chiếu lại wording khi regenerate. · **2026-07-07 (3) UPDATE (QC bằng lời qua chat, 3 điểm mới)** — **C-PROMO-014 RESOLVED**: bỏ hẳn error message "Chu kỳ đã tồn tại..." → **REQ-PROMO-020/SC-PROMO-034 DEPRECATED**, hành vi chuẩn duy nhất = ẩn option chu kỳ đã chọn (REQ-PROMO-019/SC-PROMO-033). **C-PROMO-015 OPEN (non-blocking)**: load sản phẩm tab "Gói bán" không phân biệt Dịch vụ/Thiết bị/Phí → SC-PROMO-029 MODIFIED phần LOAD; còn hở phạm vi "Phí" + tương tác với AND/intersection (C-PROMO-007), cần QC/BA xác nhận thêm. **C-PROMO-016 RESOLVED (confirmed)**: Gói tính cước mặc định LUÔN LUÔN "Trả trước" — củng cố REQ-PROMO-018, SC-PROMO-032 không đổi expected. PROMO active 54→**53** (SC-PROMO-034 deprecated), cumulative vẫn 57, DEPRECATED 3→**4**. Còn 4 CL non-blocking (C-PROMO-003/006/013/015). **⚠️ 54 TC active cần sync: DEPRECATE TC-PROMO-034, MODIFY TC-PROMO-029 + TC-PROMO-032 (note).**

## 3. Clarifications — Source Quote (ambiguous text)

> Trích nguyên văn đoạn mơ hồ per clarification (quoting-guide EC6). Tóm tắt + status: xem `MEMORY.md §6` & §6.1.

#### C-PROMO-001 — Loại gói (Tạo mới): chọn để filter vs auto theo Gói bán ✅ RESOLVED
**Source Quote (ambiguous):**
> "Loại gói | Dropdown (chọn 1) | Y | … Hệ thống lọc theo loại gói để lấy ra danh sách các gói bán có loại gói tương ứng" — đối lập — "BR-02: Loại gói hiển thị tự động theo Gói bán đã chọn, người dùng không chỉnh sửa."

**Source Location:** `DOC-v1.3-01 §2 · field STT 2 vs Business Rules BR-02`
**Analyst Note:** ✅ **RESOLVED (BA 2026-06-29):** đúng theo bảng field — Loại gói **chọn TRƯỚC để filter Gói bán**; BR-02 là BA chỉnh sót → bỏ. Unblock SC-PROMO-025.

#### C-PROMO-002 — Chỉnh sửa đơn: 3 trường readonly hay editable ✅ RESOLVED
**Source Quote (ambiguous):**
> "Gói bán, Loại gói, Kênh bán hiển thị chỉ đọc." — đối lập bảng field §3 — "Gói bán | … Cho phép người dùng chỉnh sửa", "Kênh bán | … Cho phép người dùng chỉnh sửa".

**Source Location:** `DOC-v1.3-01 §3 · Basic Flow b1 vs fields STT 2,3,4`
**Analyst Note:** ✅ **RESOLVED (BA 2026-06-29):** 3 trường = **Cho phép chỉnh sửa** (editable, theo bảng field §3). Câu "chỉ đọc" ở Basic Flow là sai → bỏ. Unblock SC-PROMO-046.

#### C-PROMO-004 — Tập giá trị Chu kỳ (1–13 vs 1–36 vs meta-data) ✅ RESOLVED
**Source Quote (ambiguous):**
> "Giá trị chu kỳ của sản phẩm dịch vụ: Từ 1 đến 36 tháng." — và — "mặc định hiển thị chung theo chu kỳ từ 1 đến 13 tháng"

**Source Location:** `DOC-v1.3-01 §2 · field STT 6`
**Analyst Note:** ✅ **RESOLVED (BA 2026-06-29):** load init mặc định **13 dòng (13 chu kỳ)**, chọn thêm tới **tối đa 36 chu kỳ**; giá trị tháng 1–36. 1–13 = số dòng khởi tạo, không phải trần.

#### C-PROMO-005 — Banner & 2 mô tả ưu đãi (Figma/API có, URD không mô tả) ✅ CLOSED (out of scope)
**Source Quote (ambiguous):**
> "trong figma còn có banner, trong đây không mô tả ??? … 1 hình trong figma áp dụng cho cả desktop và mobile" (CMT#8); API image5 liệt kê "Banner header/popup/footer Checkout Desktop/Mobile".

**Source Location:** `DOC-v1.3-01 §2 · fields STT 11,12 (CMT#8/#25) + §5 API image5`
**Analyst Note:** ✅ **CLOSED (QC GiangDC2 chốt 2026-06-29):** banner = **bỏ qua, ngoài scope v1.3** → không sinh REQ/SC. 2 editor mô tả vẫn test (SC-PROMO-041/042).

#### C-PROMO-007 — Gộp cấu hình khi chọn nhiều gói / định nghĩa "cùng Loại gói" ✅ RESOLVED
**Source Quote (ambiguous):**
> "Nếu gói A có config 1,2,3 - gói B có config 1,2,4,5 - gói C có config 1,2,3 - gói D có config 1,5,6 >>> load lên ra sao? sao phân biệt config…" (CMT#48); "Chọn gói A thì danh sách sản phẩm load theo A - Nếu chọn sang B có danh sách sản phẩm khác A thì sao?" (CMT#13)

**Source Quote (BA bổ sung 2026-06-23 — giải quyết phần hiển thị/gộp):**
> "Thiết bị đi kèm + Dịch vụ/Thiết bị bổ sung được hiển thị theo điều kiện OR của tất cả các gói. Distinct loại bỏ những SKU trùng nhau chỉ lấy 1 SKU đại diện cho các gói để hiển thị. nếu các SKU khác nhau thì hiển thị tất cả."

**Source Location:** `DOC-v1.3-01 §2 block "Định nghĩa sản phẩm trong gói" + §4 Business Rules` + BA bổ sung (khớp ghi chú image5)
**Analyst Note (✅ RESOLVED 2026-06-29, SỬA LẠI 2026-07-07):** ~~Phần gộp/hiển thị SKU đa-gói = OR (union) + DISTINCT~~ — **❌ answer này đã bị đảo ngược** (xem Resolution 07/07 dưới). Phần **định nghĩa "cùng Loại gói"** (BA 2026-06-29) = **cùng Loại gói VÀ cùng config** → unblock SC-PROMO-050/051 — phần này KHÔNG đổi.
**✅ Resolution mới (QC 2026-07-07 — thay OR+DISTINCT bằng AND/intersection):**
> "Gói A có sku1, sku2 || Gói B có sku3, sku4 || Gói C có sku5, sku6 → Load rỗng" ; "Gói A có sku1, sku2 || Gói B có sku3, sku4 || Gói C có sku1, sku6 → Load rỗng" ; "Gói A có sku1, sku2 || Gói B có sku1, sku4 || Gói C có sku1, sku6 → Load sku1"

Logic hiển thị Thiết bị Main khi chọn nhiều gói = **AND/intersection tuyệt đối** — chỉ SKU có mặt ở TẤT CẢ gói đã chọn mới hiện; không có SKU chung nào → rỗng. **RESOLVED HOÀN TOÀN → SC-PROMO-029 cập nhật.**

#### C-PROMO-009 — Kênh bán (Tạo mới): Dropdown vs multi-select ✅ RESOLVED
**Source Quote (mâu thuẫn rev.2):**
> "4 | Kênh bán | **Dropdown** | Y | … Chọn 1 **hoặc nhiều** kênh bán của gói bán; **Tag có nút ×** để bỏ chọn kênh bán đã chọn"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 4`
**Analyst Note:** rev.2 đổi cột kiểu control thành "Dropdown" (thường = chọn 1) nhưng mô tả vẫn "chọn 1 hoặc nhiều" + chip/Tag × (đặc trưng multi-select).
**✅ Resolution (QC xác nhận 2026-07-07):** *"multi nhé"* — kiểu control = **multi-select**; chữ "Dropdown" ở rev.2 là ghi chưa chính xác. **RESOLVED → SC-PROMO-027/054 giữ hành vi multi-select.**

#### C-PROMO-010 — Tab thứ 2 của "Sản phẩm" là gì ✅ RESOLVED
**Source Quote (thiếu định nghĩa rev.2):**
> "5 | Sản phẩm | … **Chuyển đổi giữa 2 Tab** vẫn phải giữ nguyên được Data đã điền. **Tab SKU Main** | … Hiển thị danh sách SKU là Dịch vụ Main - chính hoặc Thiết bị Main - chính"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 5` + `DOC-v1.3-06 đoạn 2`
**Analyst Note:** rev.2 nhắc "2 Tab" nhưng đã gỡ block "Tab SKU trong gói" → chỉ còn định nghĩa 1 tab "SKU Main". Ảnh 07/07 cho thấy tab 2 tên "SKU" (stub/placeholder).
**✅ Resolution (QC xác nhận 2026-07-07):** *"tab sku để trống chưa làm (phát triển sau)"* — tab 2 = "SKU", để trống có chủ đích, phát triển ở version/sprint sau. **RESOLVED → SC-PROMO-057 unblocked.**

#### C-PROMO-011 — Gói tính cước + Chu kỳ: "Y" bắt buộc (rev.2) vs để trống = cả gói bán (note 0707) ✅ RESOLVED
**Source Quote (mâu thuẫn):**
> "Gói tính cước | Dropdown | **Y** | Mặc định trả trước | …" + "Chu kỳ | Dropdown (chọn 1) | **Y** | …" (DOC-v1.3-01 rev.2)
> — đối lập với — "Nếu không chọn gói tính cước và chu kì thì hiểu là nhập content cho cả gói bán" (DOC-v1.3-06 đoạn 1)

**Source Location:** `DOC-v1.3-01 rev.2 §2 field "Gói tính cước" + field STT 6` vs `DOC-v1.3-06 đoạn 1`
**Analyst Note:** URD chính đánh dấu 2 trường bắt buộc "Y"; ghi chú UI mới cho phép để trống với ý nghĩa nghiệp vụ riêng.
**✅ Resolution (QC xác nhận 2026-07-07):** *"rule mới không bắt buộc nhé"* — Gói tính cước + Chu kỳ = **optional**, cột "Y" ở rev.2 là sai. **RESOLVED → SC-PROMO-056 unblocked, sẵn sàng generate-tc.**

#### C-PROMO-012 — Tên tab 1 UI thực tế ("Gói bán") vs URD rev.2 ("SKU Main") ✅ RESOLVED
**Source Quote (mâu thuẫn):**
> "Tab SKU Main | … Hiển thị danh sách SKU là Dịch vụ Main - chính hoặc Thiết bị Main - chính" (DOC-v1.3-01 rev.2 §2 field STT 5)
> — đối lập với ảnh — tab 1 hiển thị "Gói bán" (active), tab 2 hiển thị "SKU" (DOC-v1.3-06 ảnh đính kèm)

**Source Location:** `DOC-v1.3-01 rev.2 §2 field STT 5` vs `DOC-v1.3-06 ảnh đính kèm`
**Analyst Note:** URD rev.2 nói tab đổi tên "SKU Main"; ảnh UI 07/07 lại cho thấy tên "Gói bán".
**✅ Resolution (QC xác nhận 2026-07-07):** *"hiện tại sẽ có 2 tab Gói bán/tab SKU (tab này để trống)"* — tab 1 = "Gói bán" (KHÔNG đổi tên); câu "SKU Main" ở rev.2 sai. **RESOLVED → SC-PROMO-030 sửa tên tab; SC-PROMO-057 unblocked.**

#### C-PROMO-013 — Hành vi thêm dòng per-chu-kỳ qua nút "+" — thiếu ảnh "màn tiếp theo" (gap, non-blocking)
**Source Quote:**
> "Muốn thêm content cho từng chu kì, thì add thêm dòng, xem ở màn tiếp theo" (DOC-v1.3-06 đoạn 3)

**Source Location:** `DOC-v1.3-06 đoạn 3`
**Analyst Note:** File chỉ có 1 ảnh (minh họa đoạn 1/2) — không có ảnh "màn tiếp theo" như note dẫn chiếu. Non-blocking; không chặn 52 SC hiện có. Cần BA bổ sung ảnh/mô tả.

> Các clarification còn lại (C-PROMO-003 giới hạn số gói — **RE-OPENED rev.2**; C-PROMO-006 đồng bộ config khi đang sửa — OPEN; C-PROMO-008 nhầm Loại sản phẩm vs bộ lọc Dịch vụ/Thiết bị — RESOLVED): tóm tắt + status đầy đủ trong `MEMORY.md §6` và §6.1.
