# Requirement Traceability — v1.3 / module VOU (Auto Voucher Checkout)

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **req_notation:** DOC-v1.3-02 dùng `UCn · AC-0x`; DOC-v1.3-03 không đánh số → định vị `§<mục> / Frame Fx / Case Cx / Note Nx / MISSING Mxx`. (Project_rule §9 addendum.)

## 1. Traceability Matrix (REQ → DOC → SC)

### Module VOU — DOC-v1.3-02 (FCP Auto Voucher — auto-apply logic)
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-VOU-001 | §B.II nguyên tắc cốt lõi (flag hasManualVoucher) | §B.II | (tiền đề cho SC-VOU-001..018) | C-VOU-010, C-VOU-011 |
| REQ-VOU-002 | UC1 · AC-01/04/05 | §C UC1 | SC-VOU-001, SC-VOU-004 | — |
| REQ-VOU-003 | UC1 · AC-02/03 | §C UC1 | SC-VOU-002, SC-VOU-003 | C-VOU-009 |
| REQ-VOU-004 | UC2 · Workflow b3 + AC-01/02/04/05 | §C UC2 | SC-VOU-005 | C-VOU-010 |
| REQ-VOU-005 | UC2 · AC-03 | §C UC2 | SC-VOU-006 | — |
| REQ-VOU-006 | UC3 · AC-01 | §C UC3 | SC-VOU-007 | — |
| REQ-VOU-007 | UC3 · AC-02/03 | §C UC3 | SC-VOU-008, SC-VOU-009 | C-VOU-005 |
| REQ-VOU-008 | UC3 · AC-04 | §C UC3 | SC-VOU-010 | — |
| REQ-VOU-009 | UC4 · AC-01/02 | §C UC4 | SC-VOU-011, SC-VOU-012 | — |
| REQ-VOU-010 | UC4 · AC-03 | §C UC4 | SC-VOU-013 | C-VOU-010 |
| REQ-VOU-011 | UC5 · AC-01/02/03 | §C UC5 | SC-VOU-014, SC-VOU-015 | — |
| REQ-VOU-012 | §A.II Phụ thuộc (Recheck) + UC1 AC-03 | §A.II / §C UC1 | SC-VOU-016, SC-VOU-017, SC-VOU-018 | C-VOU-009 |
| REQ-VOU-013 | §A.II Phụ thuộc + §A.V thuật ngữ (source/DiscountVAT) | §A.II / §A.V | SC-VOU-035, SC-VOU-040 | C-VOU-006 |

### Module VOU — DOC-v1.3-03 (Figma UI analysis)
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-VOU-014 | §II.1.2 · STT 4 | §II.1.2 | SC-VOU-019 | — |
| REQ-VOU-015 | §II.2.6 · STT 3-6 | §II.2.6 | SC-VOU-020 | — |
| REQ-VOU-016 | §III.4.1 | §III.4 | SC-VOU-021, SC-VOU-032 | — |
| REQ-VOU-017 | §III.4.2 | §III.4.2 | SC-VOU-022 | C-VOU-004 |
| REQ-VOU-018 | §III.5 | §III.5 | SC-VOU-023 | — |
| REQ-VOU-019 | §III.6 + §III.6.1 / Case C6 | §III.6 | SC-VOU-024, SC-VOU-025 | — |
| REQ-VOU-020 | Case C4 + DOC-v1.3-02 §A.II (UC-04/05) | §IV C4 | SC-VOU-027, SC-VOU-028, SC-VOU-029 | C-VOU-004 |
| REQ-VOU-021 | §III.6.1 (bullet điều khoản) | §III.6.1 | SC-VOU-030, SC-VOU-031 | C-VOU-008 |
| REQ-VOU-022 | §II.3.6 / Case C9 | §II.3.6 | SC-VOU-026 | — |
| REQ-VOU-023 | §III.4 + dependency GetListEvoucher | §III.4 | SC-VOU-033, SC-VOU-034, SC-VOU-035, SC-VOU-036 | C-VOU-007 |
| REQ-VOU-024 | §VI MISSING M01 / §V Note N1 | §VI / §V | SC-VOU-037 | C-VOU-001 ✅ RESOLVED |
| REQ-VOU-025 | §VI MISSING M02 / Case C8 | §VI / §IV | SC-VOU-039 | C-VOU-003 (OPEN) |
| REQ-VOU-026 | §VI MISSING M04 / §V Note N4 | §VI / §V | SC-VOU-038 | C-VOU-002 ✅ RESOLVED |

### Module VOU — DOC-v1.4-09 (bổ sung 2026-07-23, phát hiện qua consolidate `v1.4/internet-fullflow/`)
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-VOU-027 | — | §BƯỚC 2 · dòng 43-44, 56 | SC-VOU-041 | C-VOU-012 |

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 41/41 (100%).
- **REQ có ≥1 scenario:** 26/27 (~96%). REQ-VOU-001 là nguyên tắc cốt lõi (tiền đề, không có SC riêng — phủ gián tiếp qua SC-VOU-001..018).
- **REQ chưa có scenario riêng (gap có chủ đích):** REQ-VOU-001 (cross-cutting principle).
- **Scenario BLOCKED (chờ clarification):** 2 còn lại — SC-VOU-039 (C-VOU-003 UI state), SC-VOU-040 (C-VOU-006 source field + C-VOU-011 quyền API). *Đã mở khóa 2026-06-29:* SC-VOU-037 (C-VOU-001 ✅), SC-VOU-038 (C-VOU-002 ✅). → 39/41 SC viết TC được (SC-VOU-041 mới không blocked).
- **⚠️ Ràng buộc EXECUTE (C-VOU-011 PARTIAL):** viết TC đủ, nhưng các TC negative cần backend state (SC-VOU-002/003/016/017/028/040) chỉ chạy được khi Dev seed dữ liệu EVC / mock API.
- **Đối chiếu draft TC:** 30 TC_VOU.1–30 map đủ vào SC; SC-VOU mở rộng thêm các nhánh AC chưa có TC (UC2 AC-03 tách, UC3/4/5 AC chi tiết) để coverage đầy đủ. TC_VOU.5 = SC-VOU-009; TC_VOU.4 A/B = SC-VOU-005/006; TC_VOU.6 = SC-VOU-040; v.v.
- **(Mốc cập nhật):** 2026-06-29 INIT — 26 REQ / 40 SC / 11 CL (2 BLOCKER). · **2026-06-29 UPDATE (BA giải đáp):** C-VOU-001/002/010 ✅ RESOLVED, C-VOU-011 ⚠️ PARTIAL → còn 2 SC blocked (SC-VOU-039/040), 0 BLOCKER cứng. · **2026-07-23 UPDATE (consolidate full-flow Internet, DOC-v1.4-09):** +1 REQ (REQ-VOU-027) + 1 SC (SC-VOU-041, voucher text-input trực tiếp) + 1 clarification non-blocking (C-VOU-012). VOU 26→**27 REQ**, 40→**41 SC**.

## 3. Clarifications — Source Quote (ambiguous text)

#### C-VOU-001 — Quy tắc filter voucher (BLOCKER — chặn TC modal positive/negative)
**Source Quote (ambiguous):**
> "M01 | Quy tắc filter voucher: điều kiện nào để voucher appear / hidden trong list? … Impact đến QA: High — ảnh hưởng trực tiếp đến TC positive/negative của modal chọn voucher"

**Source Location:** `DOC-v1.3-03 §VI MISSING · M01` (+ §V Note N1 "lọc ưu đãi theo điều kiện từng voucher")
**Analyst Note:** URD/Figma không liệt kê điều kiện lọc cụ thể. ~~**BLOCKER**~~ → **✅ RESOLVED (BA 2026-06-29):** voucher được lọc theo **nhiều điều kiện do hệ thống khác (QLCS) trả về: địa chỉ + PTTT + chu kỳ**; voucher không thỏa → KHÔNG hiển thị trong danh sách. Giả định AND giữa 3 điều kiện (cần xác nhận nhẹ). Mở khóa SC-VOU-037.

#### C-VOU-002 — PTTT không match voucher (BLOCKER)
**Source Quote (ambiguous):**
> "M04 | Luồng xử lý khi PTTT không match voucher (VD: chọn Momo nhưng voucher chỉ cho COD)? … open question trong Figma note N4" + N4 (uConn_Nam): "Áp dụng ưu đãi kể cả ưu đãi COC thì hệ thống thực hiện thay đổi voucher như thế nào?"

**Source Location:** `DOC-v1.3-03 §VI MISSING · M04` + `§V Note N4 (uConn_Nam, Fri Oct 10 2025)`
**Analyst Note:** ~~**BLOCKER**~~ → **✅ RESOLVED (BA 2026-06-29):** voucher đã apply mà không còn thỏa điều kiện (vd đổi PTTT/địa chỉ/chu kỳ) → hệ thống **tự XÓA voucher đó** + tính lại giá; danh sách voucher reload **chỉ load voucher thỏa điều kiện** (không load voucher không thỏa). Khớp REQ-VOU-007 (UC3-AC03 remove invalid + notify) + Note N1 (không chuyển màn). Mở khóa SC-VOU-038. Text thông báo gỡ voucher vẫn chờ [[C-VOU-005]].

#### C-VOU-003 — UI state voucher disabled/đã dùng/hết hạn
**Source Quote (ambiguous):**
> "M02 | Voucher state: disabled/expired/used — UI thể hiện ra sao (mờ, text 'Đã dùng',...)?" + "C8 … [MISSING] — Figma chưa show rõ state này"

**Source Location:** `DOC-v1.3-03 §VI MISSING · M02` + `§IV Case C8`
**Analyst Note:** Figma chưa thiết kế trạng thái voucher không khả dụng. Cần Designer/BA chốt: dimmed? text "Đã dùng"? strike-through? disable click? Chặn expected của SC-VOU-039 (non-blocker tới luồng chính nhưng cần trước khi viết TC negative state).

#### C-VOU-004 — Giới hạn chọn voucher (1 vs nhiều — radio vs checkbox)
**Source Quote (ambiguous):**
> "M03 | Giới hạn chọn voucher: KH chỉ được chọn 1 voucher hay nhiều? … quyết định Radio vs Checkbox trong modal" + (Card) "Radio / Checkbox chọn"

**Source Location:** `DOC-v1.3-03 §VI MISSING · M03` + `§III.4.2 · STT 5`
**Analyst Note:** Figma mô tả control "radio/checkbox" lưỡng nghĩa. FCP §UC1 AC-04 nói auto chỉ apply 1 voucher (không stack) — nhưng manual có thể cho chọn nhiều (voucher + ưu đãi 2 tab)? Cần chốt để xác định control + logic stacking manual. Ảnh hưởng SC-VOU-022/027.

#### C-VOU-005 — Text thông báo khi remove voucher sau context change
**Source Quote (ambiguous):**
> "trả FE thông báo 'Voucher X không còn phù hợp với lựa chọn hiện tại'" (FCP) + (draft TC_VOU.5) "(text chính xác cần confirm — CLA-AUTO-002)"

**Source Location:** `DOC-v1.3-02 §UC3 · AC-03` + `draft TC_VOU.5`
**Analyst Note:** Câu thông báo trong URD có thể là mô tả minh hoạ, chưa phải copy chính thức. Cần BA chốt text + có chèn tên/mã voucher X không. Ảnh hưởng expected SC-VOU-009/015.

#### C-VOU-006 — Schema field `source` trong Apply request
**Source Quote (ambiguous):**
> "[BLOCKED – CLA-AUTO-001: Dev cần xác nhận schema field source trong Apply request — giá trị khi auto-apply là 'auto' hay dùng enum khác?]" (draft TC_VOU.6)

**Source Location:** `draft TC_VOU.6` (suy từ DOC-v1.3-02 §A.V thuật ngữ "Apply voucher")
**Analyst Note:** Cần Dev xác nhận giá trị enum field `source` ("auto"/"manual"/khác). Ảnh hưởng SC-VOU-040 (API verify). Non-blocking với luồng UI.

#### C-VOU-007 — Badge count khi N=0
**Source Quote (ambiguous):**
> "[BLOCKED – CLA-AUTO-003: cần BA confirm text/badge khi N=0 — ẩn hay hiển thị '0'?]" (draft TC_VOU.3)

**Source Location:** `draft TC_VOU.3`
**Analyst Note:** Badge số EVC khả dụng trên nút "Chọn ưu đãi" khi N=0: ẩn badge hay hiện "0". Ảnh hưởng SC-VOU-036 (P3).

#### C-VOU-008 — Text khi EVC không có content điều kiện
**Source Quote (ambiguous):**
> "Hiển thị thông báo 'Không có thông tin điều kiện' (text chính xác cần BA confirm)" (draft TC_VOU.14)

**Source Location:** `draft TC_VOU.14` (suy từ §III.6.1)
**Analyst Note:** Cần BA chốt text khi voucher không có content. Ảnh hưởng SC-VOU-031.

#### C-VOU-009 — Mã Recheck result {1/0/-1}
**Source Quote (ambiguous):**
> "Recheck trả result = 0 hoặc -1" (FCP UC1 AC-03) vs draft TC_VOU.19 "QLCS sẽ trả result=1 (lỗi hệ thống) khi recheck" → mâu thuẫn nhãn

**Source Location:** `DOC-v1.3-02 §UC1 AC-03` + `draft TC_VOU.17/18/19`
**Analyst Note:** Cần chốt bảng mã result: kỳ vọng 1=hợp lệ, 0=hết quota/không hợp lệ, -1=lỗi hệ thống. TC_VOU.19 ghi nhầm "result=1 (lỗi hệ thống)" — cần sửa. Ảnh hưởng SC-VOU-003/016/017/018.

#### C-VOU-010 — Tuyên bố "1 flag duy nhất" (§B.II) không đủ phân biệt 2 ngữ cảnh cùng `hasManualVoucher=false`
**Source Quote (ambiguous):**
> "Toàn bộ logic auto-apply dựa trên 1 flag duy nhất trong Checkout model: hasManualVoucher" (§B.II) — đối chiếu: "hasManualVoucher = false … CO tự detect và chạy lại auto-apply" (§B.II / UC2) **vs** "AC-03 User bỏ xong rồi đổi context … hasManualVoucher = false … CO KHÔNG auto-apply (user đã chủ động bỏ = quyết định không dùng voucher)" (UC4)

**Source Location:** `DOC-v1.3-02 §B.II bảng flag` ⟷ `§UC1 / §UC2` ⟷ `§UC4 AC-03`

**Analyst Note:** Vấn đề KHÔNG nằm ở việc flag chuyển giá trị, mà ở chỗ **giá trị `false` mang ≥2 ngữ nghĩa cần xử lý NGƯỢC nhau** mà §B.II ("1 flag duy nhất") không phân biệt được. Bảng đối chiếu 3 ca (tại thời điểm xét):

| Ca | Voucher đang áp? | hasManualVoucher | Sự kiện | Auto-apply kỳ vọng |
|----|------------------|------------------|---------|--------------------|
| UC1 (lần đầu) | Không | false | vào checkout | ✅ CÓ |
| UC2 (đang có auto) | Có (auto) | false | đổi context | ✅ CÓ |
| UC4-AC03 (user vừa bỏ) | Không | false | đổi context | ❌ KHÔNG |

→ **UC1 vs UC4-AC03**: trạng thái checkout y hệt (không voucher + flag=false) nhưng kết quả ngược nhau. Cả `hasManualVoucher` lẫn "hiện có voucher đang áp" đều KHÔNG đủ phân biệt; chỉ phân biệt được bằng **lịch sử "user đã chủ động bỏ voucher trong phiên"** — điều UC4-AC03 mô tả bằng văn xuôi nhưng không đưa vào bảng flag.

**✅ RESOLVED (BA 2026-06-29):** Khi user thao tác bỏ voucher → `hasManualVoucher=false` và CO **KHÔNG auto-apply lại**; phần phân biệt "user đã chủ động bỏ" **do FE xử lý** (FE không gọi trigger auto-apply lại — CO chỉ auto-apply theo request FE, đúng nguyên tắc §B.II "CO xử lý theo request"). → Từ góc QA, hành vi quan sát được đã rõ: sau khi user bỏ + đổi context = KHÔNG có voucher auto mới (SC-VOU-013); còn UC2 (user không bỏ, chỉ đổi context) = auto-apply (SC-VOU-005). Logic phân biệt nằm ở FE nên 2 SC test theo kết quả hiển thị, không cần soi state nội bộ. **Lưu ý kiểm thử:** vẫn nên test cặp SC-VOU-005 vs SC-VOU-013 để xác nhận FE trigger đúng (RISK-VOU-02 hạ Low).

#### C-VOU-011 — Môi trường FCP/QLCS + dữ liệu EVC test trên STG
**Source Quote (ambiguous):**
> "Module CO – Checkout … nền tảng FCP (Ftel Commerce Platform) … Phụ thuộc QLCS API (GetListEvoucher, GetEvoucherInfor, Recheck)"

**Source Location:** `DOC-v1.3-02 §A.I/A.II + §A.V thuật ngữ`
**Analyst Note:** **⚠️ PARTIAL (BA 2026-06-29):** Tính năng **CÓ trên staging** → test UI/manual luồng chính (auto-apply hiển thị, chọn/hủy voucher, modal, chi tiết) chạy được. **NHƯNG** tester **không đủ quyền/API** để tự dựng các state backend cho TC negative: Recheck=0 (hết quota) / Recheck=-1 (lỗi hệ thống) / GetListEvoucher trả rỗng / EVC hết hạn / mã `source` request. → Các SC negative (SC-VOU-002/003/016/017/028/040) **viết TC được** nhưng **EXECUTE cần Dev hỗ trợ seed dữ liệu EVC hoặc mock API**. Đề xuất: yêu cầu Dev cung cấp bộ tài khoản KH + EVC test theo `test_data_catalog.md §Ghi chú chung`.

#### C-VOU-012 — Ô nhập voucher trực tiếp vs modal "Chọn ưu đãi" (non-blocking, bổ sung 2026-07-23)
**Source Quote (ambiguous):**
> "**Mã ưu đãi (Voucher)** (`Text Input + Button`): Nhập mã voucher (VD: `CA45720AM5KPMFHOAM4ND`) và nhấn nút **Áp dụng** hoặc chọn từ danh sách voucher khả dụng."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · dòng 43-44`
**Analyst Note:** Doc full-flow Internet mới (2026-07-23) mô tả 1 ô "Text Input + Button" nhập mã voucher trực tiếp, tách biệt với "chọn từ danh sách voucher khả dụng" (modal "Chọn ưu đãi" 2-tab, REQ-VOU-016 đã phân tích trước). Chưa rõ: (1) đây là field riêng nằm ngoài modal, hay tương đương ô tìm kiếm trong tab "Mã giảm giá" của modal; (2) hành vi khi mã không hợp lệ (thông báo gì, có giống SC-VOU-028 không). Non-blocking — SC-VOU-041 viết theo happy-path tối thiểu, chờ BA/Dev xác nhận entry point thật trước khi automation.
