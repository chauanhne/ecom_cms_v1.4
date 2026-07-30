# MEMORY — Analyze Requirements Output — v1.3 / module VOU (Auto Voucher Checkout)

> Tạo bởi: skill analyze-requirements (DELTA — bổ sung module mới vào v1.3)
> Cập nhật lần cuối: 2026-06-29 — INIT phân tích module VOU (auto voucher + UI checkout voucher)
> Parent version: v1.3 (module PROMO) · v1.0 (checkout khách hàng)
> ⚠️ Đặt trong sub-folder `02_analyze-requirements/v1.3/voucher/` để KHÔNG ghi đè deliverables PROMO ở v1.3 root.

## 0. Version Context
- **Version:** v1.3 (project) — module **VOU** (tài liệu nguồn ghi "FCP Ver 1.1" / "Ecom ISC v1.1"; số 1.1 là versioning của feature line Evoucher Checkout, KHÔNG phải project version)
- **Parent:** v1.0 (luồng checkout khách hàng COMMON/UF/INET/AP/CAM) · đồng cấp v1.3 module PROMO (admin)
- **Delta type:** Minor (thêm tính năng tự động áp voucher vào luồng Checkout đã có)
- **Input folder:** 00_input/v1.3/auto_voucher/
- **Shared docs applied:** Không
- **Analysis mode:** DELTA (module mới — toàn bộ NEW; không MODIFIED/DEPRECATED so với v1.0/v1.3-PROMO)

## 1. Project Overview
- **Dự án:** ecp — E-Commerce Platform FPT Telecom
- **Mô tả:** Module **CO – Checkout / Auto Voucher**: hệ thống tự động chọn & áp 1 voucher (EVC) có giá trị giảm tối ưu vào luồng thanh toán, kết hợp luồng chọn/hủy voucher thủ công (manual apply UC-04/UC-05 hiện có). Mục tiêu: ~50% voucher phát hành nhưng không được dùng do rào cản UX → auto-apply giải quyết trực tiếp.
- **Môi trường:** STG — URL: https://staging.tongdaiwifi.vn/ (kênh khách hàng). ⚠️ Nền tảng tài liệu ghi là **FCP (Ftel Commerce Platform)** + phụ thuộc **QLCS API** (GetListEvoucher/GetEvoucherInfor/Recheck) — cần xác nhận URL/môi trường + dữ liệu EVC test trên STG (RISK-VOU-01).

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.3-02 | FCP_ver_v1.3_Auto Voucher_Checkout.docx | URD (Word — đặc tả nghiệp vụ auto-apply, 5 UC + ~22 AC, nguyên tắc hasManualVoucher) | 2026-06-29 | Analyzed | VOU (CO – Checkout) |
| DOC-v1.3-03 | Ecom_ISC_v1.1_ui_analysis.docx | UI Analysis (Word — tổng hợp Figma: 6 Frame, modal/popup, 10 Case, 4 Figma Note, 6 MISSING) | 2026-06-29 | Analyzed | VOU (UI Checkout/Voucher) |
| (ref) | AI_ISC_ecom-pdh_v1.1_TC_voucher_ui_v1.0.xlsx | Draft TC artifact (30 TC: TC_VOU.1–30) — KHÔNG phải requirement doc; dùng để đối chiếu coverage + nguồn clarification CLA-AUTO/CLA-FIGMA | 2026-06-29 | Referenced | VOU |
| DOC-v1.4-09 (ref) | `00_input/v1.4/CO_Internet/Mo_Ta_Luong_Dang_Ky_Internet_URD (1).md` | URD full-flow Internet (v1.4) — bổ sung 1 REQ/SC mới cho VOU (voucher text-input trực tiếp), phần còn lại corroborate module này. Đăng ký đầy đủ tại `v1.4/internet-fullflow/MEMORY.md §2` | 2026-07-23 | Analyzed (phần liên quan VOU) | VOU (+1 REQ/SC: REQ-VOU-027/SC-VOU-041) |

> **req_notation (DOC-v1.3-02):** dùng nhãn **UCn + AC-0x** (UC1..UC5; AC-01..05 lặp theo từng UC → AC KHÔNG là ID toàn cục). Traceability định vị: `DOC-v1.3-02 §UCn · AC-0x`.
> **req_notation (DOC-v1.3-03):** không đánh số FR/VR; định vị `DOC-v1.3-03 §<mục> · Frame Fx / Case Cx / Note Nx / MISSING Mxx`. (Đã ghi addendum vào Project_rule §9.)

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| VOU | DOC-v1.3-02, DOC-v1.3-03, DOC-v1.4-09 | 27 | 41 | 41 | 0 | 0 | 0 | 20 | 19 | 2 | Medium *(hạ từ High sau giải đáp BA 2026-06-29; 3 BLOCKER/mâu thuẫn RESOLVED. +1 REQ/SC 2026-07-23 từ DOC-v1.4-09, non-blocking)* |

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-VOU-001 | UC1 auto-apply voucher DiscountVAT cao nhất | VOU | DOC-v1.3-02 §UC1 | P1 | Functional | NEW | ✅ TC-VOU-001 | — | — |
| SC-VOU-002 | UC1 không apply khi list rỗng → giá gốc, không lỗi | VOU | DOC-v1.3-02 §UC1 | P1 | Exception | NEW | ✅ TC-VOU-002 | — | — |
| SC-VOU-003 | UC1 không apply khi Recheck fail (0/-1) → giá gốc | VOU | DOC-v1.3-02 §UC1 | P1 | Exception | NEW | ✅ TC-VOU-003 | — | — |
| SC-VOU-004 | UC1 chỉ apply đúng 1 voucher, không stack combo | VOU | DOC-v1.3-02 §UC1 | P2 | Business Rule | NEW | ✅ TC-VOU-004 | — | — |
| SC-VOU-005 | UC2 đổi context (chỉ auto) → remove + apply best mới | VOU | DOC-v1.3-02 §UC2 | P1 | Functional | NEW | ✅ TC-VOU-005 | — | — |
| SC-VOU-006 | UC2 đổi context không còn voucher hợp lệ → giá gốc | VOU | DOC-v1.3-02 §UC2 | P2 | Exception | NEW | ✅ TC-VOU-006 | — | — |
| SC-VOU-007 | UC3 hasManualVoucher=true → CO không tự auto-apply | VOU | DOC-v1.3-02 §UC3 | P1 | Business Rule | NEW | ✅ TC-VOU-007 | — | — |
| SC-VOU-008 | UC3 giữ voucher còn valid sau context change | VOU | DOC-v1.3-02 §UC3 | P1 | Functional | NEW | ✅ TC-VOU-008 | — | — |
| SC-VOU-009 | UC3 remove voucher invalid + notify FE | VOU | DOC-v1.3-02 §UC3 | P1 | Exception | NEW | ✅ TC-VOU-009 | — | — |
| SC-VOU-010 | UC3 không auto-apply thay thế voucher bị remove | VOU | DOC-v1.3-02 §UC3 | P2 | Business Rule | NEW | ✅ TC-VOU-010 | — | — |
| SC-VOU-011 | UC4 user bỏ voucher auto → không auto-apply lại | VOU | DOC-v1.3-02 §UC4 | P1 | Business Rule | NEW | ✅ TC-VOU-011 | — | — |
| SC-VOU-012 | UC4 bỏ voucher manual → giữ auto, update flag | VOU | DOC-v1.3-02 §UC4 | P2 | Functional | NEW | ✅ TC-VOU-012 | — | — |
| SC-VOU-013 | UC4 sau khi bỏ + đổi context → KHÔNG auto-apply | VOU | DOC-v1.3-02 §UC4 | P1 | Business Rule | NEW | ✅ TC-VOU-013 | — | — |
| SC-VOU-014 | UC5 chỉ revalidate voucher manual, không auto mới | VOU | DOC-v1.3-02 §UC5 | P2 | Functional | NEW | ✅ TC-VOU-014 | — | — |
| SC-VOU-015 | UC5 remove voucher manual invalid + notify | VOU | DOC-v1.3-02 §UC5 | P2 | Exception | NEW | ✅ TC-VOU-015 | — | — |
| SC-VOU-016 | Recheck lúc "Thanh toán" result=0 (hết quota) → không tạo order | VOU | DOC-v1.3-02 §UC1 AC-03 + TC | P1 | Integration | NEW | ✅ TC-VOU-016 | — | — |
| SC-VOU-017 | Recheck result=-1 (lỗi hệ thống) lúc Thanh toán → giữ EVC, cho retry | VOU | DOC-v1.3-02 + TC | P2 | Exception | NEW | ✅ TC-VOU-017 | — | — |
| SC-VOU-018 | Recheck result=1 (valid) → điều hướng thanh toán thành công | VOU | DOC-v1.3-02 + TC | P1 | Functional | NEW | ✅ TC-VOU-018 | — | — |
| SC-VOU-019 | Cart — link "Nhập các mã ưu đãi của bạn" default | VOU | DOC-v1.3-03 §II.1.2 | P1 | UI | NEW | ✅ TC-VOU-019 | — | — |
| SC-VOU-020 | Checkout — section "Chọn ưu đãi"/"Áp dụng" default | VOU | DOC-v1.3-03 §II.2.6 | P1 | UI | NEW | ✅ TC-VOU-020 | — | — |
| SC-VOU-021 | Modal "Chọn ưu đãi" — 2 tab Mã giảm giá / Ưu đãi | VOU | DOC-v1.3-03 §III.4 | P1 | UI | NEW | ✅ TC-VOU-021 | — | — |
| SC-VOU-022 | Voucher Card Item — đủ 6 thành phần | VOU | DOC-v1.3-03 §III.4.2 | P2 | UI | NEW | ✅ TC-VOU-022 | — | — |
| SC-VOU-023 | Modal Empty State "Tất tiếc, ngay lúc này chưa có ưu đãi." | VOU | DOC-v1.3-03 §III.5 | P1 | UI | NEW | ✅ TC-VOU-023 | — | — |
| SC-VOU-024 | Màn Chi tiết Ưu đãi — đủ thông tin + Điều khoản | VOU | DOC-v1.3-03 §III.6 | P1 | UI | NEW | ✅ TC-VOU-024 | — | — |
| SC-VOU-025 | "Sử dụng ưu đãi" từ chi tiết → apply + về Checkout | VOU | DOC-v1.3-03 §III.6 / Case C6 | P1 | Functional | NEW | ✅ TC-VOU-025 | — | — |
| SC-VOU-026 | Mobile sticky bottom bar hiển thị voucher | VOU | DOC-v1.3-03 §II.3.6 / Case C9 | P2 | UI | NEW | ✅ TC-VOU-026 | — | — |
| SC-VOU-027 | Manual — chọn EVC hợp lệ + "Đồng ý" → cập nhật giá | VOU | DOC-v1.3-03 Case C4 + UC-04 | P1 | Functional | NEW | ✅ TC-VOU-027 | — | — |
| SC-VOU-028 | Manual — chọn EVC không hợp lệ → lỗi tiếng Việt, giá giữ nguyên | VOU | DOC-v1.3-03 + Recheck | P1 | Exception | NEW | ✅ TC-VOU-028 | — | — |
| SC-VOU-029 | Manual — hủy EVC (uncheck + Đồng ý) → reset giá gốc | VOU | DOC-v1.3-03 + UC-05 | P1 | Functional | NEW | ✅ TC-VOU-029 | — | — |
| SC-VOU-030 | Popup điều kiện EVC — Content1→Content6 đúng thứ tự | VOU | DOC-v1.3-03 §III.6.1 + TC | P2 | UI | NEW | ✅ TC-VOU-030 | — | — |
| SC-VOU-031 | Popup điều kiện — EVC rỗng content → "Không có thông tin điều kiện" | VOU | TC_VOU.14 (text chờ BA) | P2 | UI | NEW | ✅ TC-VOU-031 | — | — |
| SC-VOU-032 | Đóng popup EVC (X/click ngoài) không đổi state checkout | VOU | DOC-v1.3-03 §III.4 + TC | P2 | UI | NEW | ✅ TC-VOU-032 | — | — |
| SC-VOU-033 | Block CTKM hiển thị count EVC khả dụng khi load | VOU | DOC-v1.3-03 + TC | P2 | Functional | NEW | ✅ TC-VOU-033 | — | — |
| SC-VOU-034 | Block CTKM ẩn/disabled khi không có EVC | VOU | DOC-v1.3-03 + TC | P2 | UI | NEW | ✅ TC-VOU-034 | — | — |
| SC-VOU-035 | Popup EVC mở từ cache, không gọi lại GetListEvoucher | VOU | DOC-v1.3-02 §dependency + TC | P2 | Performance | NEW | ✅ TC-VOU-035 | — | — |
| SC-VOU-036 | Badge số EVC khả dụng trên nút "Chọn ưu đãi" | VOU | DOC-v1.3-03 + TC | P3 | UI | NEW | ✅ TC-VOU-036 | — | — |
| SC-VOU-037 | Filter voucher theo điều kiện địa chỉ+PTTT+chu kỳ *(C-VOU-001 ✅ RESOLVED 2026-06-29)* | VOU | DOC-v1.3-03 MISSING M01 / Note N1 | P2 | Functional | NEW | ✅ TC-VOU-037 | — | — |
| SC-VOU-038 | PTTT/điều kiện mismatch → auto-remove voucher đã áp *(C-VOU-002 ✅ RESOLVED 2026-06-29)* | VOU | DOC-v1.3-03 MISSING M04 / Note N4 | P2 | Exception | NEW | ✅ TC-VOU-038 | — | — |
| SC-VOU-039 | **[BLOCKED C-VOU-003]** Voucher card disabled/đã dùng/hết hạn | VOU | DOC-v1.3-03 MISSING M02 / Case C8 | P2 | UI | NEW | 🚫 BLOCKED (TC-VOU-039) | — | — |
| SC-VOU-040 | **[BLOCKED C-VOU-006]** Apply request field source="auto" khi auto-apply | VOU | DOC-v1.3-02 §thuật ngữ + TC | P3 | Integration | NEW | 🚫 BLOCKED (TC-VOU-040) | — | — |
| SC-VOU-041 | Nhập trực tiếp mã voucher (Text Input) + nút "Áp dụng" *(bổ sung 2026-07-23)* | VOU | DOC-v1.4-09 | P2 | Functional | NEW | ✅ | — | — |

> **Lifecycle:** 40 SC gốc = NEW (2026-06-29); +1 SC (SC-VOU-041, 2026-07-23, từ DOC-v1.4-09) = NEW. Tổng 41 SC = NEW. Module VOU độc lập, không MODIFIED/DEPRECATED so với v1.0 hay v1.3-PROMO. Tuy nhiên VOU **nằm trên cùng màn Checkout khách hàng** với COMMON v1.0 → khi vào automation/regression cần kết hợp (xem §Regression MASTER-MEMORY).

### 4.1. Source Detail (verbatim quotes per REQ — mandatory)

#### REQ-VOU-001 — Nguyên tắc cốt lõi: flag hasManualVoucher điều khiển auto-apply
**Source Quote:**
> "Toàn bộ logic auto-apply dựa trên 1 flag duy nhất trong Checkout model: hasManualVoucher … false → Chưa có voucher, hoặc chỉ có voucher auto → CO tự detect và chạy lại auto-apply … true → Có ít nhất 1 voucher manual trong checkout → FE chủ động apply=[] → getlistvoucher → apply lại. CO xử lý theo request"

**Source Location:** `DOC-v1.3-02 §B.II "Nguyên tắc xử lý cốt lõi" · bảng flag`
**Analyst Note:** Flag `hasManualVoucher` là trục quyết định toàn bộ 5 UC. `false` ⇒ CO chủ động auto-apply/re-apply; `true` ⇒ CO thụ động, chỉ xử lý theo request FE (apply=[] → getlist → apply lại) để tránh conflict với flow manual UC-04. → Mọi SC auto vs manual phải kiểm soát giá trị flag này như tiền đề. Liên quan [[C-VOU-006]] (giá trị field `source` phân biệt auto/manual).

#### REQ-VOU-002 — UC1: auto-apply voucher DiscountVAT cao nhất, đúng 1 voucher, ghi state auto
**Source Quote:**
> "AC-01 Auto-apply voucher có DiscountVAT cao nhất … Trả FE giá checkout đã giảm và áp dụng 1 voucher. AC-04 Chỉ apply đúng 1 voucher … CO chỉ apply 1 voucher có DiscountVAT cao nhất, không stack combo. AC-05 … Checkout có state của voucher dạng auto"

**Source Location:** `DOC-v1.3-02 §UC1 · AC-01/AC-04/AC-05`
**Analyst Note:** Khi lần đầu vào checkout và có ≥1 voucher hợp lệ, CO chọn voucher có `DiscountVAT` lớn nhất (so sánh từ GetEvoucherInfor) và áp đúng 1, không cộng dồn. Checkout đánh dấu voucher là loại "auto". → SC-VOU-001 (happy) + SC-VOU-004 (no-stack).

#### REQ-VOU-003 — UC1: không apply khi list rỗng hoặc Recheck fail (giá gốc, không báo lỗi user)
**Source Quote:**
> "AC-02 Không apply khi không có voucher hợp lệ … GetListEvoucher trả list rỗng … CO không apply, checkout hiển thị giá gốc, không báo lỗi user. AC-03 Không apply khi Recheck fail … Recheck trả result = 0 hoặc -1 … CO không apply, checkout hiển thị giá gốc, không báo lỗi user"

**Source Location:** `DOC-v1.3-02 §UC1 · AC-02/AC-03`
**Analyst Note:** 2 nhánh "không áp dụng" đều cho cùng kết cục: giá gốc, KHÔNG hiển thị lỗi cho user (auto-apply là tiện ích ngầm). Phân biệt trigger: list rỗng (AC-02) vs Recheck thất bại result∈{0,-1} (AC-03). → SC-VOU-002 + SC-VOU-003. Liên quan mã result Recheck [[C-VOU-009]].

#### REQ-VOU-004 — UC2: đổi context (chỉ voucher auto) → remove → tìm best → apply → calculate
**Source Quote:**
> "3 | CO | Get list voucher hợp lệ -> Remove voucher -> Tìm voucher có giảm giá tốt nhất -> Apply voucher -> Calculate … AC-01 Checkout remove voucher tự động đã áp dụng … AC-02 … áp dụng voucher có giá giảm tốt nhất theo context mới … AC-05 … state của voucher dạng auto"

**Source Location:** `DOC-v1.3-02 §UC2 · Workflow bước 3 + AC-01/02/04/05`
**Analyst Note:** Khi user đổi gói/PTTT/địa chỉ và chỉ có voucher auto (hasManualVoucher=false), CO tự detect: gỡ voucher cũ → tính lại danh sách hợp lệ context mới → chọn best → apply → tính giá. Voucher mới có thể KHÁC voucher cũ. → SC-VOU-005.

#### REQ-VOU-005 — UC2: không còn voucher hợp lệ với context mới → giá gốc
**Source Quote:**
> "AC-03 Checkout không áp dụng voucher khi không có danh sách voucher hợp lệ … Trả ra thông tin FE không có voucher được áp dụng"

**Source Location:** `DOC-v1.3-02 §UC2 · AC-03`
**Analyst Note:** Nhánh negative của UC2: sau đổi context, danh sách hợp lệ rỗng → checkout về giá gốc, FE nhận "không có voucher". → SC-VOU-006.

#### REQ-VOU-006 — UC3: hasManualVoucher=true → CO KHÔNG tự auto-apply khi đổi context
**Source Quote:**
> "AC-01 CO không tự auto-apply khi hasManualVoucher = true … CO không tự chạy auto-apply. Chờ FE gửi request apply lại"

**Source Location:** `DOC-v1.3-02 §UC3 · AC-01`
**Analyst Note:** Khi tồn tại voucher manual, CO nhường quyền cho FE (apply=[] → getlistvoucher → apply lại [auto+manual]). CO chỉ xử lý GetEvoucherInfor + Recheck theo request, KHÔNG tự khởi động auto-apply. → SC-VOU-007.

#### REQ-VOU-007 — UC3: giữ voucher còn valid / remove voucher invalid + notify FE
**Source Quote:**
> "AC-02 Giữ voucher còn valid sau context change … Voucher được giữ nguyên trong checkout, giá được tính với voucher đó. AC-03 Remove voucher invalid và notify FE … CO remove voucher, Calculate lại, trả FE thông báo 'Voucher X không còn phù hợp với lựa chọn hiện tại'"

**Source Location:** `DOC-v1.3-02 §UC3 · AC-02/AC-03`
**Analyst Note:** Sau khi FE apply lại, CO revalidate từng voucher: còn hợp lệ → giữ + tính giá; không hợp lệ (result=False) → remove + tính lại + trả thông báo. → SC-VOU-008 (giữ) + SC-VOU-009 (remove+notify). Text thông báo chính xác chờ [[C-VOU-005]].

#### REQ-VOU-008 — UC3/UC4: không auto-apply thay thế voucher bị remove
**Source Quote:**
> "AC-04 Không auto-apply thay thế voucher bị remove … CO không tự động tìm và apply voucher mới để thay thế. Checkout về giá theo voucher còn lại (hoặc giá gốc nếu tất cả bị remove)"

**Source Location:** `DOC-v1.3-02 §UC3 · AC-04`
**Analyst Note:** Sau revalidate có voucher bị gỡ, CO KHÔNG đôn voucher mới vào thay. Giá về theo phần voucher còn lại / giá gốc. → SC-VOU-010.

#### REQ-VOU-009 — UC4: user chủ động bỏ voucher → remove, update hasManualVoucher; bỏ manual giữ auto
**Source Quote:**
> "AC-01 Remove và không auto-apply lại … Checkout có voucher auto, không có voucher manual … User bỏ voucher auto … Dù hasManualVoucher = false, CO không auto-apply lại. AC-02 User bỏ voucher manual, voucher auto vẫn giữ … CO chỉ remove voucher manual. Voucher auto vẫn giữ nguyên. hasManualVoucher cập nhật theo số voucher manual còn lại"

**Source Location:** `DOC-v1.3-02 §UC4 · AC-01/AC-02`
**Analyst Note:** User bỏ voucher (FE gọi Apply=rỗng, UC-05). CO remove đúng voucher đó, KHÔNG auto-apply lại, dù flag về false (user đã quyết định không dùng). Bỏ manual chỉ gỡ manual, auto giữ; flag cập nhật theo số manual còn lại. → SC-VOU-011 + SC-VOU-012.

#### REQ-VOU-010 — UC4: sau khi user bỏ + đổi context → KHÔNG auto-apply
**Source Quote:**
> "AC-03 User bỏ xong rồi đổi context … User vừa bỏ voucher, hasManualVoucher = false, sau đó đổi gói/PTTT/địa chỉ … CO KHÔNG auto-apply (user đã chủ động bỏ = quyết định không dùng voucher). Checkout giữ giá gốc"

**Source Location:** `DOC-v1.3-02 §UC4 · AC-03`
**Analyst Note:** Đây là ngoại lệ quan trọng so với UC2: cùng `hasManualVoucher=false` + đổi context, nhưng vì user vừa CHỦ ĐỘNG bỏ voucher nên CO KHÔNG auto-apply lại (khác UC2 vốn auto-apply). Cần state phân biệt "user đã chủ động bỏ". → SC-VOU-013. (Tiềm ẩn mâu thuẫn cách phân biệt state với UC2 — xem [[C-VOU-010]].)

#### REQ-VOU-011 — UC5: đổi context khi chỉ còn voucher manual → revalidate manual, không auto mới
**Source Quote:**
> "AC-01 Chỉ revalidate voucher manual, không auto-apply … CO GetEvoucherInfor + Recheck voucher manual. Không apply voucher auto mới. AC-02 Giữ voucher manual còn valid … AC-03 Remove voucher manual invalid và notify … CO remove voucher manual, Calculate lại giá gốc, trả FE thông báo phù hợp"

**Source Location:** `DOC-v1.3-02 §UC5 · AC-01/AC-02/AC-03`
**Analyst Note:** Sau khi user bỏ auto, chỉ còn manual (flag=true). Đổi context → FE apply lại [manual]; CO chỉ revalidate manual, giữ nếu valid, remove + notify nếu invalid, KHÔNG đưa voucher auto mới vào. → SC-VOU-014 + SC-VOU-015.

#### REQ-VOU-012 — Recheck lúc bấm "Thanh toán" (result 1/0/-1)
**Source Quote:**
> "QLCS API (GetListEvoucher, GetEvoucherInfor, Recheck) … AC-03 … Recheck trả result = 0 hoặc -1 … CO không apply" (FCP) + TC_VOU.17 "QLCS sẽ trả result=0 (hết quota) khi recheck", TC_VOU.18 "result=-1 (lỗi hệ thống)", TC_VOU.19 "result=1"

**Source Location:** `DOC-v1.3-02 §II Phụ thuộc / §UC1 AC-03` + draft TC `TC_VOU.17–19`
**Analyst Note:** Recheck được gọi lại khi xác nhận thanh toán. Quy ước mã: **1 = hợp lệ**, **0 = hết quota/không hợp lệ** (→ không tạo order, remove EVC, về giá gốc, thông báo), **-1 = lỗi hệ thống** (→ giữ EVC, thông báo lỗi hệ thống, cho retry). ⚠️ TC_VOU.19 ghi nhầm "result=1 (lỗi hệ thống)" — thực tế 1 = thành công. Mã result cần BA/Dev chốt [[C-VOU-009]]. → SC-VOU-016/017/018.

#### REQ-VOU-013 — Phụ thuộc QLCS API + field `source` (auto/manual) trong Apply request
**Source Quote:**
> "Phụ thuộc | QLCS API (GetListEvoucher, GetEvoucherInfor, Recheck); UC-04 Manual Apply EVC; UC-05 Cancel EVC … hasManualVoucher … CO dùng để quyết định có chạy auto-apply không … DiscountVAT … trả về từ GetEvoucherInfor"

**Source Location:** `DOC-v1.3-02 §A.II "Thông tin chung" (Phụ thuộc) + §A.V Thuật ngữ`
**Analyst Note:** VOU phụ thuộc 3 API QLCS + 2 UC manual (UC-04 apply / UC-05 cancel). `DiscountVAT` (từ GetEvoucherInfor) là tiêu chí so sánh chọn best. Apply request có field `source` phân biệt auto vs manual (giá trị chính xác chờ [[C-VOU-006]]). → SC-VOU-035 (cache GetListEvoucher) + SC-VOU-040 (source field).

#### REQ-VOU-014 — UI Cart: section nhập mã ưu đãi (default chưa áp)
**Source Quote:**
> "4 | Link nhập mã ưu đãi | Button/Link | Text: 'Nhập các mã ưu đãi của bạn' → mở modal"

**Source Location:** `DOC-v1.3-03 §II.1.2 "Thông tin thanh toán (Summary bên phải)" · STT 4`
**Analyst Note:** Trang Cart hiển thị link "Nhập các mã ưu đãi của bạn" dưới dòng Tạm tính; chưa áp voucher → không hiện tên/số tiền giảm; nút Tiếp tục vẫn active. → SC-VOU-019.

#### REQ-VOU-015 — UI Checkout: section Chọn ưu đãi / Áp dụng + hiển thị voucher đã áp
**Source Quote:**
> "3 | Voucher giảm giá | … Hiển thị voucher đã chọn, nếu có. 4 | Nút Chọn ưu đãi | Button/Link | Mở modal chọn voucher. 5 | Nút Áp dụng | Button small | Xanh lam. 6 | Cần thanh toán | Text highlight | font lớn, bold"

**Source Location:** `DOC-v1.3-03 §II.2.6 "Thông tin thanh toán (cột phải — Summary)"`
**Analyst Note:** Trên Checkout đầy đủ, section Thông tin thanh toán có nút "Chọn ưu đãi", nút "Áp dụng", dòng "Voucher giảm giá" (hiện khi có), "Cần thanh toán" = giá sau giảm. Default chưa áp → Áp dụng disabled/link, Cần thanh toán = giá gốc. → SC-VOU-020.

#### REQ-VOU-016 — UI Modal "Chọn ưu đãi": cấu trúc + 2 tab
**Source Quote:**
> "1 | Title | 'Chọn ưu đãi'. 2 | Nút đóng (X) … 3 | Tab/Section: Mã giảm giá … 4 | Tab/Section: Ưu đãi … 5 | Danh sách voucher … 6 | Button Xác nhận / Đồng ý"

**Source Location:** `DOC-v1.3-03 §III.4.1 "Cấu trúc modal"`
**Analyst Note:** Modal gồm: title "Chọn ưu đãi", nút X, 2 tab/section ("Mã giảm giá" = voucher giảm tiền trực tiếp, "Ưu đãi" = tặng camera/tháng...), danh sách voucher card, nút Xác nhận/Đồng ý. Tab active được highlight. → SC-VOU-021.

#### REQ-VOU-017 — UI Voucher Card Item: thành phần
**Source Quote:**
> "1 Icon/Thumbnail voucher … 2 Tên voucher (Text bold) … 3 Mô tả ngắn … 4 Ngày hết hạn … 5 Radio/Checkbox chọn … 6 Icon check (đã chọn) … 7 Link Điều kiện → mở màn chi tiết ưu đãi"

**Source Location:** `DOC-v1.3-03 §III.4.2 "Voucher Card Item"`
**Analyst Note:** Mỗi card: icon, tên (bold), mô tả ngắn, ngày hết hạn, control chọn (radio/checkbox — số lượng chọn chờ [[C-VOU-004]]), icon check khi select, link "Điều kiện". → SC-VOU-022.

#### REQ-VOU-018 — UI Modal Empty State
**Source Quote:**
> "Hiển thị khi không có voucher nào khả dụng cho KH … 4 | Text thông báo | 'Tất tiếc, ngay lúc này chưa có ưu đãi.'"

**Source Location:** `DOC-v1.3-03 §III.5 "Modal: Chọn ưu đãi — Empty State"`
**Analyst Note:** Khi list rỗng, modal hiện title + X + illustration empty + text "Tất tiếc, ngay lúc này chưa có ưu đãi." (giữ verbatim, gồm cả lỗi đánh máy "Tất tiếc"), không có nút Xác nhận. → SC-VOU-023. (Trùng ngữ nghĩa empty với auto-apply AC-02 nhưng đây là góc nhìn UI manual.)

#### REQ-VOU-019 — UI Màn Chi tiết Ưu đãi / Điều khoản
**Source Quote:**
> "Mở khi click link 'Điều kiện' … 1 Header voucher (banner) … 2 Hạn sử dụng … 3 Ưu đãi … 4 Áp dụng cho dịch vụ … 5 Thanh Toán … 7 Xem chi tiết / Điều khoản (Expandable, bullet) … 8 Button Sử dụng ưu đãi"

**Source Location:** `DOC-v1.3-03 §III.6 "Màn hình Chi tiết Ưu đãi / Điều khoản sử dụng" + §III.6.1`
**Analyst Note:** Màn chi tiết: banner (icon+tên+mô tả+HSD), Hạn sử dụng, mô tả Ưu đãi, Áp dụng cho dịch vụ, PTTT, section Xem chi tiết (bullet điều khoản), nút "Sử dụng ưu đãi". → SC-VOU-024 (hiển thị) + SC-VOU-025 (apply từ chi tiết).

#### REQ-VOU-020 — Manual apply / cancel voucher (UC-04 / UC-05)
**Source Quote:**
> "C4 KH chọn voucher thành công … Voucher card có icon tích xanh, hiển thị tên voucher trong ô thanh toán" + Phụ thuộc "UC-04 Manual Apply EVC; UC-05 Cancel EVC"

**Source Location:** `DOC-v1.3-03 §IV Case C4/C6 + DOC-v1.3-02 §A.II Phụ thuộc`
**Analyst Note:** Luồng thủ công hiện có: chọn EVC + "Đồng ý" → apply, cập nhật giá (UC-04); bỏ chọn + "Đồng ý" → cancel, reset giá gốc, CO xử lý nội bộ không call QLCS (UC-05). → SC-VOU-027 (apply) + SC-VOU-028 (apply invalid) + SC-VOU-029 (cancel).

#### REQ-VOU-021 — Nội dung điều kiện EVC: Content1–Content6 thứ tự
**Source Quote:**
> "Hiển thị các dòng content theo thứ tự Content1 → Content6 (bỏ qua dòng rỗng/null) … Thứ tự đúng (Content1 trước, Content6 sau)" (draft TC_VOU.13)

**Source Location:** `draft TC_VOU.13/14` (suy từ §III.6.1 bullet điều khoản) — *không có verbatim trong URD, dựa TC + §III.6.1*
**Analyst Note:** *(Implicit từ UI §III.6.1 + cụ thể hóa ở TC)* — popup điều kiện render Content1..Content6 theo thứ tự, bỏ qua rỗng; nếu tất cả rỗng → thông báo "Không có thông tin điều kiện" (text chờ [[C-VOU-008]]). → SC-VOU-030 + SC-VOU-031.

#### REQ-VOU-022 — Mobile sticky bottom bar hiển thị voucher
**Source Quote:**
> "3.6. Thông tin thanh toán (Mobile — sticky bottom) … 3 | Chọn ưu đãi / Áp dụng | Button combo … 4 | Cần thanh toán | Text lớn | 840,000đ" + Case "C9 Mobile: checkout với voucher áp dụng … Sticky bottom bar hiển thị: tên voucher, tổng sau giảm, button Tiếp tục"

**Source Location:** `DOC-v1.3-03 §II.3.6 + §IV Case C9`
**Analyst Note:** Trên mobile (≤768px), sticky bottom bar hiển thị tên/icon voucher + "Cần thanh toán" sau giảm + nút Tiếp tục active. → SC-VOU-026.

#### REQ-VOU-023 — Hiển thị count EVC khả dụng + cache GetListEvoucher
**Source Quote:**
> "Block CTKM / Ưu đãi hiển thị tự động với số lượng EVC khả dụng (số nguyên > 0) … Network tab KHÔNG có API request mới (GetListEvoucher không được gọi lại)" (draft TC_VOU.7/9)

**Source Location:** `draft TC_VOU.7/8/9 + §III.4` (cụ thể hóa hành vi load list)
**Analyst Note:** *(Implicit — hành vi suy từ phụ thuộc GetListEvoucher + TC)* — khi load Checkout, GetListEvoucher gọi 1 lần; block CTKM hiển thị count > 0 (hoặc ẩn/disabled khi 0); mở popup dùng cache, không gọi lại API. Badge số trên nút "Chọn ưu đãi" hiển thị N (N=0 chờ [[C-VOU-007]]). → SC-VOU-033/034/035/036.

#### REQ-VOU-024 — [GAP] Quy tắc filter voucher xuất hiện/ẩn trong list
**Source Quote:**
> "M01 Quy tắc filter voucher: điều kiện nào để voucher appear / hidden trong list? … Impact đến QA: High" + Note N1 "lọc ưu đãi theo điều kiện từng voucher"

**Source Location:** `DOC-v1.3-03 §VI MISSING M01 + §V Note N1`
**Analyst Note:** URD/Figma KHÔNG nêu rõ điều kiện lọc (theo PTTT? dịch vụ? khách hàng? đơn tối thiểu?). Chặn thiết kế TC positive/negative cho modal. → SC-VOU-037 (BLOCKED) + [[C-VOU-001]] BLOCKER.

#### REQ-VOU-025 — [GAP] UI state voucher disabled / đã dùng / hết hạn
**Source Quote:**
> "M02 Voucher state: disabled/expired/used — UI thể hiện ra sao (mờ, text 'Đã dùng',...)?" + "C8 … [MISSING] — Figma chưa show rõ state này"

**Source Location:** `DOC-v1.3-03 §VI MISSING M02 + §IV Case C8`
**Analyst Note:** Figma chưa thiết kế state voucher không khả dụng (dimmed? text? strike-through? không cho click?). → SC-VOU-039 (BLOCKED) + [[C-VOU-003]].

#### REQ-VOU-026 — [GAP] Xử lý khi PTTT không match điều kiện voucher
**Source Quote:**
> "M04 Luồng xử lý khi PTTT không match voucher (VD: chọn Momo nhưng voucher chỉ cho COD)?" + Note N4 (uConn_Nam) "Áp dụng ưu đãi kể cả ưu đãi COC thì hệ thống thực hiện thay đổi voucher như thế nào?"

**Source Location:** `DOC-v1.3-03 §VI MISSING M04 + §V Note N4`
**Analyst Note:** Open question chưa có lời giải (popup? snackbar? auto-remove?). Ảnh hưởng nhiều TC negative về tương thích PTTT↔voucher. → SC-VOU-038 (BLOCKED) + [[C-VOU-002]] BLOCKER.

#### REQ-VOU-027 — Nhập trực tiếp mã voucher (Text Input) + nút Áp dụng *(bổ sung 2026-07-23, từ DOC-v1.4-09)*
**Source Quote:**
> "**Mã ưu đãi (Voucher)** (`Text Input + Button`): Nhập mã voucher (VD: `CA45720AM5KPMFHOAM4ND`) và nhấn nút **Áp dụng** hoặc chọn từ danh sách voucher khả dụng."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · mục 1 · dòng 43-44`
**Analyst Note:** Doc full-flow Internet mới mô tả 1 ô nhập mã trực tiếp, tách biệt "chọn từ danh sách" (modal đã có, REQ-VOU-016). Xem [[C-VOU-012]] (non-blocking — quan hệ với modal chưa rõ). → SC-VOU-041.

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| VOU | DOC-v1.3-02, DOC-v1.3-03 | EVC voucherCode, DiscountVAT, Recheck result {1/0/-1}, hasManualVoucher {true/false}, context (gói/PTTT/địa chỉ), số lượng EVC khả dụng N | 6 | 7 | Có (N=0/1/≥2, DiscountVAT max, content rỗng) |

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-VOU-001 | REQ-VOU-024 | DOC-v1.3-03 M01/N1 | Quy tắc filter voucher (appear/hidden) theo PTTT/dịch vụ/KH/đơn tối thiểu? | **Filter theo nhiều điều kiện do hệ thống khác (QLCS) trả về: địa chỉ + PTTT + chu kỳ. Voucher không thỏa → KHÔNG hiển thị trong list.** | ✅ RESOLVED | 2026-06-29 | Mở khóa SC-VOU-037 |
| C-VOU-002 | REQ-VOU-026 | DOC-v1.3-03 M04/N4 | PTTT không match voucher đã áp → popup? snackbar? auto-remove? | **Nếu voucher ĐÃ apply không còn thỏa điều kiện (vd đổi PTTT) → hệ thống tự XÓA voucher đó + tính lại giá. Danh sách voucher chỉ load voucher thỏa điều kiện mới (không load voucher không thỏa).** | ✅ RESOLVED | 2026-06-29 | Mở khóa SC-VOU-038 |
| C-VOU-003 | REQ-VOU-025 | DOC-v1.3-03 M02/C8 | UI state voucher disabled/đã dùng/hết hạn (dimmed/text/strike?) | — | OPEN | — | Chặn SC-VOU-039 |
| C-VOU-004 | REQ-VOU-017 | DOC-v1.3-03 M03 | Giới hạn chọn voucher: 1 hay nhiều (radio vs checkbox)? | — | OPEN | — | SC-VOU-022/027 (control + multi-select) |
| C-VOU-005 | REQ-VOU-007 | DOC-v1.3-02 UC3 AC-03 | Text thông báo chính xác khi remove voucher sau context change ("Voucher X không còn phù hợp với lựa chọn hiện tại"?) | — | OPEN | — | SC-VOU-009/015 (expected message) |
| C-VOU-006 | REQ-VOU-013 | DOC-v1.3-02 §thuật ngữ | Schema field `source` trong Apply request: giá trị khi auto = "auto" hay enum khác? | — | OPEN | — | SC-VOU-040 |
| C-VOU-007 | REQ-VOU-023 | draft TC_VOU.3 | Badge count khi N=0: ẩn hay hiển thị "0"? | — | OPEN | — | SC-VOU-036 |
| C-VOU-008 | REQ-VOU-021 | draft TC_VOU.14 | Text khi EVC không có content điều kiện ("Không có thông tin điều kiện"?) | — | OPEN | — | SC-VOU-031 |
| C-VOU-009 | REQ-VOU-012 | DOC-v1.3-02 + TC | Mã Recheck result {1=valid, 0=quota/fail, -1=system}? (TC_VOU.19 ghi nhầm result=1 là lỗi) | — | OPEN | — | SC-VOU-003/016/017/018 |
| C-VOU-010 | REQ-VOU-010 | DOC-v1.3-02 §B.II vs UC1/UC4 | "1 flag duy nhất" (§B.II) không đủ phân biệt UC1 (auto-apply CÓ) vs UC4-AC03 (KHÔNG) khi cùng `hasManualVoucher=false` | **Khi user bỏ voucher → `hasManualVoucher=false` và CO KHÔNG auto-apply lại; phần "user đã chủ động bỏ" do FE xử lý (FE không trigger auto-apply lại). CO chỉ auto-apply theo request FE.** Hành vi observable đã rõ → QA test theo kết quả nhìn thấy. | ✅ RESOLVED | 2026-06-29 | SC-VOU-005 (auto) vs SC-VOU-013 (không auto) |
| C-VOU-011 | REQ-VOU-001 | DOC-v1.3-02 §A.II + môi trường | FCP + QLCS có trên STG? Có dữ liệu EVC test? | **Có trên staging → test UI/manual được. NHƯNG tester không đủ quyền/API để tự dựng các state backend (Recheck=0/-1, list rỗng, EVC hết quota/hết hạn) → cần Dev hỗ trợ seed dữ liệu cho các TC negative.** | ⚠️ PARTIAL | 2026-06-29 | Viết TC được; EXECUTE các TC negative cần Dev seed data/API |
| C-VOU-012 | REQ-VOU-027 | DOC-v1.4-09 dòng 43-44 | Ô "Text Input + Button Áp dụng" nhập mã voucher trực tiếp — cùng field với tab "Mã giảm giá" (modal) hay entry point khác? | — | OPEN (non-blocking) | — | SC-VOU-041 |

### 6.1. Clarification Source Detail
> Trích nguyên văn đoạn mơ hồ — xem `requirement_traceability.md §3`. Tóm tắt + status: bảng §6 trên.

## 7. Automation Context
- **Framework:** Playwright + TypeScript (kế thừa scaffold v1.0 — `10_source-code/`)
- **POM path:** `10_source-code/src/pages/` — VOU dùng chung màn Checkout khách hàng (CheckoutPage) với COMMON v1.0; cần thêm VoucherModalPage / VoucherDetailPage.
- **Naming convention:** Playwright `getByRole`/`getByText`/`page.locator()`; reuse `08_test-runs/vibe/vibe-locators-latest.md` nếu có.
- **Vibe-test/automation (cập nhật 2026-06-29):** tính năng CÓ trên STG → test UI/manual luồng chính chạy được. ⚠️ TC negative cần state backend (Recheck=0/-1, list rỗng, EVC hết quota/hết hạn) cần **Dev seed dữ liệu/mock API** ([[C-VOU-011]] PARTIAL). 2 BLOCKER C-VOU-001/002 đã RESOLVED.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.3/voucher/requirement_traceability.md` | Ma trận truy vết REQ↔DOC↔SC + Clarification quotes |
| Test Scenario Map | `02_analyze-requirements/v1.3/voucher/test_scenario_map.md` | Chi tiết 40 scenarios Given/When/Then + Source Detail |
| Test Data Catalog | `02_analyze-requirements/v1.3/voucher/test_data_catalog.md` | Dữ liệu test EVC / Recheck / context |
| Risk Assessment | `02_analyze-requirements/v1.3/voucher/risk_assessment.md` | Đánh giá rủi ro module VOU |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.3-02/03 | 2026-06-29 | 40 (38 active + 2 placeholder BLOCKED) | 03_test-cases/v1.3/fragments/TC-VOU-v1.3.xlsx | P1:20, P2:18, P3:2 | standard | N/A | ✅ 88→94/100 APPROVED (G1 PASS) — 11_tc-review/review-report-VOU-v1.3.md |
| DOC-v1.4-09 | 2026-07-23 | 1 (TC_08.9, trong sheet `INET_FULLFLOW`) | `03_test-cases/v1.4/fragments/TC-INET-FULLFLOW-v1.4.xlsx` | Medium:1 | standard | N/A | ⏳ 94/100 hiện có STALE đúng phần SC-VOU-041 — cần `/review-tc --module INET_FULLFLOW` (SC-VOU-041 generate cùng đợt `/generate-tc --version v1.4 --module INET-FULLFLOW`, TC vật lý nằm ở sheet mới, KHÔNG ở sheet VOU riêng — do đây là 1 SC của full-flow consolidation, không phải TC-VOU riêng lẻ) |
