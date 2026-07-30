# MEMORY — Analyze Requirements Output — v1.3 (module CAM — Camera Install-Support Option)

> Tạo bởi: skill analyze-requirements (DELTA mode)
> Cập nhật lần cuối: 2026-07-06 — phân tích DOC-v1.3-05 "Mô tả luồng checkout tongdaiwifi 0607.xlsx" (sheet "Đăng ký camera")
> Parent version: v1.0 (module CAM — Camera checkout, SC-CAM-001..009)

## 0. Version Context
- **Version:** v1.3
- **Parent:** v1.0
- **Delta type:** Minor (bổ sung 1 tính năng mới — radio hình thức lắp đặt — trên màn Checkout Camera; phần còn lại của luồng = CARRIED nguyên từ v1.0 CAM).
- **Input folder:** 00_input/v1.3/Checkout/
- **Shared docs applied:** Không (độc lập DOC-v1.3-01 PROMO / DOC-v1.3-02,03 VOU / DOC-v1.3-04 CO).
- **Analysis mode:** DELTA
- **Sub-folder note:** deliverables đặt tại `02_analyze-requirements/v1.3/camera/` để KHÔNG ghi đè PROMO (v1.3 root), VOU (`v1.3/voucher/`) và CO (`v1.3/checkout/`). Cùng vùng "màn Checkout khách hàng" với CO/VOU/COMMON nhưng module riêng (CAM).

## 1. Project Overview
- **Dự án:** ecp — FPT Telecom, luồng đăng ký dịch vụ + checkout khách hàng.
- **Mô tả:** DOC-v1.3-05 mô tả lại **toàn bộ luồng checkout dịch vụ Camera** (B1 chi tiết gói → B2 thanh toán → B3 hoàn tất). So với v1.0 CAM, điểm **mới duy nhất** là bổ sung trong block "Sản phẩm dịch vụ đã chọn" một cặp **radio hình thức lắp đặt**: **"Hỗ trợ lắp đặt"** (KTV FPT lắp đặt) vs **"Tôi muốn tự lắp đặt"** (FPT giao hàng), mỗi radio có icon info (tooltip), chỉ chọn 1 trong 2, và quyết định các trường điều kiện: *Thời gian lắp đặt* (block Thông tin khách hàng) + *Phí lắp đặt* vs *Phí giao hàng* (block Thông tin thanh toán).
- **Môi trường:** STG — URL: https://staging.tongdaiwifi.vn/ (kênh khách hàng; Camera = camera-play-4). ⚠️ Radio hình thức lắp đặt **chưa thấy** trong vibe-test Camera gần nhất (VR-003/VR-004, 2026-07-06) → nghi **chưa deploy trên STG** (C-CAM-006).

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.3-05 | 00_input/v1.3/Checkout/Mô tả luồng checkout tongdaiwifi 0607.xlsx | URD (Excel — 1 sheet "Đăng ký camera", ~30 dòng mô tả B1/B2/B3 + 4 ảnh UI) | 2026-07-06 | Analyzed | CAM (delta install-support); CO/COMMON (carried, cùng màn) |

> **Đặc điểm DOC-v1.3-05:** mô tả luồng checkout Camera dạng bảng "thao tác → kỳ vọng". **4 ảnh:** Ảnh 1 = màn chi tiết gói Camera (chu kỳ/số lượng/Mua ngay); Ảnh 2 = màn Hoàn tất (Online success — "Đã thanh toán"); Ảnh 3 = màn Checkout đầy đủ (SPDV + Thông tin cá nhân + Địa chỉ lắp đặt có radio Nhà riêng/Chung cư + Thông tin khách hàng có "Thời gian lắp đặt" + Thông tin thanh toán); **Ảnh 4 = cận cảnh block SPDV với 2 radio "Hỗ trợ lắp đặt" (selected) / "Tôi muốn tự lắp đặt" + icon ⓘ** (bằng chứng chính của tính năng mới).
> **Quan hệ với DOC-v1.0-01:** phần lớn nội dung DOC-v1.3-05 **trùng verbatim** với sheet "Đăng ký camera" của DOC-v1.0-01 (đã phân tích thành SC-CAM-001..009) — B1, block SPDV, Thông tin cá nhân, Địa chỉ lắp đặt + link "Địa chỉ trước sáp nhập", PTTT COD/Online, btn Thanh toán (3 guard gồm **kiểm tra chính sách còn active trên QLCS**), B3 ba trạng thái. → phần này = CARRIED, KHÔNG tạo SC mới. **Delta = radio hình thức lắp đặt.**
> **req_notation:** none (Excel không đánh số FR/VR/AC; định vị = `DOC-v1.3-05 · B<n>` hoặc `· Ảnh <n>`). Project_rule §9 addendum 2026-07-06.

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| CAM (delta) | DOC-v1.3-05 | 4 | 7 | 7 | 0 | — | 0 | 4 | 3 | 0 | Medium |
| CAM (carried) | DOC-v1.3-05 + v1.0 | — | 9 | 0 | 0 | 9 | 0 | 6 | 3 | 0 | — |
| COMMON (impacted) | DOC-v1.3-05 + v1.0 | — | 2 | 0 | 0 (impacted) | 2 | 0 | — | 2 | — | Medium |

> 7 SC NEW (REQ-CAM-007..010 — radio hình thức lắp đặt). 9 SC CARRIED = SC-CAM-001..009 v1.0 (luồng checkout Camera không đổi). 2 SC IMPACTED = SC-COMMON-028 (block Thông tin khách hàng nay có thêm dòng điều kiện "Thời gian lắp đặt" khi Hỗ trợ lắp đặt) + SC-COMMON-029 (block Thông tin thanh toán nay có thêm dòng điều kiện "Phí lắp đặt"/"Phí giao hàng") → regression khi tích hợp, chưa rewrite (nội dung mirror cốt lõi giữ nguyên).

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-CAM-010 | Block SPDV hiển thị 2 radio hình thức lắp đặt + icon ⓘ; default "Hỗ trợ lắp đặt" | CAM | DOC-v1.3-05 · Ảnh 4 | P1 | UI | NEW | ✅ TC-CAM-010 | ⬜ | — |
| SC-CAM-011 | Hover ⓘ "Hỗ trợ lắp đặt" → tooltip KTV FPT lắp đặt | CAM | DOC-v1.3-05 · B2 | P2 | UI | NEW | ✅ TC-CAM-011 | ⬜ | — |
| SC-CAM-012 | Hover ⓘ "Tôi muốn tự lắp đặt" → tooltip FPT giao hàng | CAM | DOC-v1.3-05 · B2 | P2 | UI | NEW | ✅ TC-CAM-012 | ⬜ | — |
| SC-CAM-013 | Chọn "Hỗ trợ lắp đặt" → hiện Thời gian lắp đặt + Phí lắp đặt, ẩn Phí giao hàng | CAM | DOC-v1.3-05 · B2 | P1 | Functional | NEW | ✅ TC-CAM-013 | ⬜ | — |
| SC-CAM-014 | Chọn "Tôi muốn tự lắp đặt" → ẩn Thời gian lắp đặt, hiện Phí giao hàng, ẩn Phí lắp đặt | CAM | DOC-v1.3-05 · B2 | P1 | Functional | NEW | ✅ TC-CAM-014 | ⬜ | — |
| SC-CAM-015 | Chỉ chọn 1 trong 2 radio (mutually exclusive) | CAM | DOC-v1.3-05 · B2 | P1 | Business Rule | NEW | ✅ TC-CAM-015 | ⬜ | — |
| SC-CAM-016 | "Cần thanh toán"/Thông tin thanh toán đổi đúng khi toggle Phí lắp đặt ↔ Phí giao hàng | CAM | DOC-v1.3-05 · B2 | P2 | Business Rule | NEW | ✅ TC-CAM-016 | ⬜ | — |
| SC-CAM-001..009 | Luồng checkout Camera (B1/SPDV/địa chỉ/PTTT/btn Thanh toán+QLCS/B3) | CAM | DOC-v1.3-05 (= v1.0) | P1/P2 | Functional/BR | CARRIED | ✅ (v1.0) | ✅ VR-003/VR-004 | 2026-07-06 |
| SC-COMMON-028 | Block Thông tin khách hàng (nay +dòng "Thời gian lắp đặt" khi Hỗ trợ lắp đặt) | COMMON | DOC-v1.3-05 + v1.0 | P2 | Functional | CARRIED (IMPACTED) | ✅ (v1.0) | — | — |
| SC-COMMON-029 | Block Thông tin thanh toán (nay +dòng "Phí lắp đặt"/"Phí giao hàng" theo radio) | COMMON | DOC-v1.3-05 + v1.0 | P2 | Functional | CARRIED (IMPACTED) | ✅ (v1.0) | — | — |

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-CAM-007 — Radio hình thức lắp đặt (Hỗ trợ lắp đặt / Tôi muốn tự lắp đặt) — chọn 1 trong 2

**Source Quote:**
> "Radio btn: Hỗ trợ lắp đặt & icon info"
> "Radio Tôi muốn tự lắp đặt & icon info"
> "*  chỉ được chọn 1 trong 2"

**Source Location:** `DOC-v1.3-05 · sheet "Đăng ký camera" · B2 (block Sản phẩm dịch vụ đã chọn) · Ảnh 4`

**Analyst Note:** Bổ sung MỚI so với v1.0: trong block "Sản phẩm dịch vụ đã chọn" hiển thị 2 radio hình thức lắp đặt, mỗi radio kèm icon info (ⓘ). Đây là radio group loại trừ lẫn nhau ("chỉ được chọn 1 trong 2"). Ảnh 4 cho thấy "Hỗ trợ lắp đặt" ở trạng thái selected (chấm xanh) → giả định default = "Hỗ trợ lắp đặt" (cần confirm — C-CAM-002). Lựa chọn quyết định các trường điều kiện ở block Thông tin khách hàng + Thông tin thanh toán (REQ-CAM-009/010).

#### REQ-CAM-008 — Tooltip icon info của 2 radio

**Source Quote:**
> "hover icon ⓘ ở Radio button Hỗ trợ lắp đăt: Tooltip hiển thị nội dung: \"Kỹ thuật viên FPT lắp đặt, kết nối và gướng dẫn sử dụng camera cho khách hàng tại địa chỉ đã đăng ký. (Chi phí lắp đặt có thể thay đổi tùy theo khu vực triển khai\""
> "hover icon ⓘ ở Radio button Tôi muốn tự lắp đăt: Tooltip hiển thị nội dung: \"FPT giao hàng đến địa chỉ đã đăng ký cho khách hàng. Hướng dẫn sử dung camera được gửi đính kèm.\""

**Source Location:** `DOC-v1.3-05 · sheet "Đăng ký camera" · B2`

**Analyst Note:** Hover icon ⓘ hiển thị tooltip mô tả từng hình thức. Text tooltip trích **verbatim** (giữ nguyên typo doc: "gướng dẫn", "sử dung", dấu ngoặc "(...)" không đóng ở tooltip Hỗ trợ lắp đặt) → khi vibe-test verify text thực tế (khả năng app đã sửa chính tả + đóng ngoặc). Tooltip Hỗ trợ lắp đặt còn hàm ý **Phí lắp đặt biến động theo khu vực** ("Chi phí lắp đặt có thể thay đổi tùy theo khu vực triển khai") → liên quan C-CAM-004 (nguồn phí).

#### REQ-CAM-009 — Chọn "Hỗ trợ lắp đặt" → trường điều kiện: Thời gian lắp đặt + Phí lắp đặt (ẩn Phí giao hàng)

**Source Quote:**
> "Check click Radio button Hỗ trợ lắp đặt
> Hệ thống ghi nhận giá trị đã chọn
> - Hiển thị trường Thời gian lắp đặt ở block Thông tin khách hàng
> - Hiển thị trường Phí lắp đặt ở block Thông tin thanh toán, không hiển thị Phí giao hàng"

**Source Location:** `DOC-v1.3-05 · sheet "Đăng ký camera" · B2 · Ảnh 3 (Thông tin khách hàng: "Thời gian lắp đặt: Thứ 2, 02/01/2024 10:00-11:10")`

**Analyst Note:** Khi chọn "Hỗ trợ lắp đặt": (1) block **Thông tin khách hàng** hiển thị thêm trường **"Thời gian lắp đặt"** (Ảnh 3 minh họa giá trị "Thứ 2, 02/01/2024 10:00-11:10" — cơ chế nhập/chọn/nguồn chưa rõ → C-CAM-003); (2) block **Thông tin thanh toán** hiển thị dòng **"Phí lắp đặt"** và **KHÔNG** hiển thị "Phí giao hàng". → tác động SC-COMMON-028 (thêm dòng Thời gian lắp đặt) + SC-COMMON-029 (thêm dòng phí). Nguồn/giá trị Phí lắp đặt chưa nêu → C-CAM-004.

#### REQ-CAM-010 — Chọn "Tôi muốn tự lắp đặt" → trường điều kiện: Phí giao hàng (ẩn Thời gian lắp đặt + Phí lắp đặt)

**Source Quote:**
> "Radio Tôi muốn tự lắp đặt & icon info (...) Hệ thống ghi nhận giá trị đã chọn
> - Không hiển thị trường Thời gian lắp đặt ở block Thông tin khách hàng
> - Hiển thị trường Phí giao hàng ở block Thông tin thanh toán, không hiển thị phí lắp đặt"

**Source Location:** `DOC-v1.3-05 · sheet "Đăng ký camera" · B2`

**Analyst Note:** Chiều nghịch của REQ-CAM-009: chọn "Tôi muốn tự lắp đặt" → **ẩn** "Thời gian lắp đặt" (block Thông tin khách hàng) + block Thông tin thanh toán hiển thị **"Phí giao hàng"** thay cho **"Phí lắp đặt"** (2 dòng phí loại trừ lẫn nhau theo radio). Số tiền "Cần thanh toán" thay đổi theo dòng phí đang áp (SC-CAM-016).

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| CAM (delta) | DOC-v1.3-05 | Radio hình thức lắp đặt {Hỗ trợ lắp đặt, Tôi muốn tự lắp đặt}, Thời gian lắp đặt, Phí lắp đặt, Phí giao hàng | 1 (mỗi hình thức) | (không có state thứ 3; không thể bỏ trống — chọn 1 trong 2) | Không (radio + trường hiển-thị-điều-kiện, không phải input free-text) |

> Chi tiết → `test_data_catalog.md`. Giá trị Phí lắp đặt / Phí giao hàng / Thời gian lắp đặt phụ thuộc nguồn dữ liệu chưa xác định (C-CAM-003/004) → xác nhận khi vibe-test/có env.

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-CAM-002 | REQ-CAM-007 | DOC-v1.3-05 · Ảnh 4 | Default radio = "Hỗ trợ lắp đặt"? Trạng thái ban đầu khi vào màn checkout Camera? | Giả định "Hỗ trợ lắp đặt" (Ảnh 4 selected) | OPEN | — | SC-CAM-010 |
| C-CAM-003 | REQ-CAM-009 | DOC-v1.3-05 · B2 + Ảnh 3 | "Thời gian lắp đặt" nhập/chọn thế nào? (khách chọn slot lịch? hệ thống auto? read-only?) Nguồn + format? (Ảnh 3: "Thứ 2, 02/01/2024 10:00-11:10") | — | OPEN | — | SC-CAM-013, SC-COMMON-028 (impacted) |
| C-CAM-004 | REQ-CAM-009/010 | DOC-v1.3-05 · B2 + tooltip Hỗ trợ lắp đặt | Nguồn & giá trị "Phí lắp đặt" / "Phí giao hàng"? Cố định hay biến động theo khu vực (tooltip: "chi phí lắp đặt có thể thay đổi tùy khu vực triển khai") / QLCS? | — | OPEN | — | SC-CAM-013/014/016 + số tiền "Cần thanh toán" |
| C-CAM-005 | REQ-CAM-007 | DOC-v1.3-05 | Radio hình thức lắp đặt chỉ áp cho Camera hay cả AP (AP cũng có giao hàng — SC-AP-004 label "giao hàng dự kiến 3-7 ngày")? INET/UF = N/A (không giao hàng device)? | — | OPEN | — | Scope module + regression AP |
| C-CAM-006 | REQ-CAM-007 | DOC-v1.3-05 · Ảnh 4 vs VR-003/VR-004 | Tính năng radio hình thức lắp đặt đã DEPLOY trên STG chưa? (vibe-test Camera 2026-07-06 VR-003/VR-004 KHÔNG thấy radio này) | — | OPEN | — | Vibe-test readiness (SC-CAM-010..016) |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-CAM-003 — Cơ chế "Thời gian lắp đặt"

**Source Quote (ambiguous):**
> "- Hiển thị trường Thời gian lắp đặt ở block Thông tin khách hàng" *(Ảnh 3: "Thời gian lắp đặt  Thứ 2, 02/01/2024 10:00-11:10")*

**Source Location:** `DOC-v1.3-05 · B2 + Ảnh 3`

**Analyst Note:** Doc chỉ nói "hiển thị trường Thời gian lắp đặt" nhưng không mô tả: khách hàng tự chọn khung giờ (date/time picker) hay hệ thống tự gán / read-only hiển thị lịch hẹn? Có validate bắt buộc khi Hỗ trợ lắp đặt? Ảnh 3 hiển thị 1 giá trị mẫu ("Thứ 2, 02/01/2024 10:00-11:10") gợi ý là trường có thể chọn slot. Ảnh hưởng thiết kế SC-CAM-013 + SC-COMMON-028 (block khách hàng). Non-blocking (UI verify khi vibe-test khi feature deploy).

#### C-CAM-004 — Nguồn & giá trị Phí lắp đặt / Phí giao hàng

**Source Quote (ambiguous):**
> "- Hiển thị trường Phí lắp đặt ở block Thông tin thanh toán, không hiển thị Phí giao hàng" / "- Hiển thị trường Phí giao hàng ở block Thông tin thanh toán, không hiển thị phí lắp đặt" + tooltip "(Chi phí lắp đặt có thể thay đổi tùy theo khu vực triển khai"

**Source Location:** `DOC-v1.3-05 · B2 (2 nhánh radio) + tooltip Hỗ trợ lắp đặt`

**Analyst Note:** Giá trị 2 dòng phí (Phí lắp đặt / Phí giao hàng) lấy từ đâu (cố định / theo khu vực / QLCS như cs KDDA của CO)? Tooltip khẳng định phí lắp đặt biến động theo khu vực → có thể phụ thuộc địa chỉ (giống billing CO — C-CO-001). Cần bảng giá test để verify "Cần thanh toán" (SC-CAM-016). Non-blocking cho thiết kế TC UI/functional; blocking cho verify số tiền chính xác → cần env/BA cung cấp bảng phí.

## 7. Automation Context (nếu có)
- **Framework:** Playwright + TypeScript (xem `10_source-code/`). Camera dùng chung `CheckoutPage` (single-page) + Service Registry (`services.config.ts` — CAMERA descriptor). Radio hình thức lắp đặt = thêm locator `getByRole('radio', {name:/Hỗ trợ lắp đặt|Tôi muốn tự lắp đặt/})` + assertion hiển-thị-điều-kiện (Thời gian lắp đặt / Phí lắp đặt / Phí giao hàng).
- **POM path:** `10_source-code/src/pages/`
- **Naming convention:** Playwright `getByRole`/`getByLabel`/`getByText`. Tooltip: hover `getByRole('img'|'button')` icon ⓘ rồi assert `getByRole('tooltip')`/text.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_.../v1.3/camera/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_.../v1.3/camera/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_.../v1.3/camera/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_.../v1.3/camera/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.3-05 | 2026-07-06 | 7 (TC-CAM-010..016) | fragments/TC-CAM-v1.3.xlsx → consolidated TC-MASTER-v1.3.xlsx (118 TC) | P1:4 P2:3 P3:0 | standard | N/A | ✅ **100/100 APPROVED** (recheck post-fix; gốc 97 → R2-08 fixed) · 0C/0Major/0Minor/3Info · `11_tc-review/review-report-CAM-v1.3.md` |

> **Consolidated 2026-07-06:** 7 TC-CAM → TC-MASTER-v1.3.xlsx (sheet CAM; 111→118 TC). LATEST re-synced. **Next:** `/review-tc` cho module CAM (7 TC). Regression SC-COMMON-028/029 (impacted) khi tích hợp. Vibe-test chờ C-CAM-006 (deploy STG).
