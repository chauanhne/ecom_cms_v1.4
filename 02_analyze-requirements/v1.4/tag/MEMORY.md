# MEMORY — Analyze Requirements Output — v1.4 (module TAG — Cấu hình thông tin hay)

> Tạo bởi: skill analyze-requirements (DELTA mode). **Tách từ `../MEMORY.md` (v1.4 root, CMS gộp 4 module LDP/TAG/USER/RBAC) — 2026-07-30**, theo yêu cầu user tách CMS thành folder module riêng, đối xứng `../phonggiaodich/`. Lịch sử phân tích đầy đủ theo mốc thời gian (2026-07-20 → 2026-07-27) trước khi tách: xem `../MEMORY.md` (giữ lại làm index CMS + Document Registry dùng chung + TC Generation Log của workbook chung `TC-MASTER-v1.4.xlsx`).

## 0. Version Context
- **Version:** v1.4
- **Subsystem:** CMS (Content Management System) — xem `../MEMORY.md` cho bối cảnh đầy đủ 4 module.

## 1. Project Overview
- **Dự án:** ecp — FPT Telecom. **Module TAG (Cấu hình thông tin hay):** gán tag tin tức cho Trang/SKU, cơ chế override 2 lớp SKU>Trang cha + hoàn tác kế thừa khi gỡ SKU.
- **Môi trường:** STG — route/menu riêng cho CMS admin CHƯA xác nhận (xem `risk_assessment.md`).
- Bối cảnh đầy đủ subsystem CMS (4 module): xem `../MEMORY.md §1`.

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-01 | 00_input/v1.4/URD_CMS_v1.4.pdf | PRD (PDF, Microsoft Word gốc — 45 trang, mã hiệu nội bộ "PRD-CMS-01") | 2026-07-20 | Analyzed | LDP, TAG, USER, RBAC |
| DOC-v1.4-02 | 00_input/v1.4/URD_CMS_v1.4_update.docx | PRD (Word/Google-Docs export, cùng bản PRD-CMS-01, kèm 98 comment review Dev↔BA 2026-07-07..09) | 2026-07-20 (2) | **Verified — 0 delta nội dung** | LDP, TAG, USER, RBAC |
| DOC-v1.4-04 | `00_input/v1.4/FPT CMS Content Management/FPT CMS Content Management (1)/FPT CMS Admin.dc.html` (+ `design.md` + `CLAUDE.md` cùng thư mục) | Design prototype interactive đầy đủ (single-file HTML, React, 18 module/3 phân hệ) + tài liệu design system/UX rule đi kèm — nguồn của 5 ảnh DOC-v1.4-03 | 2026-07-22 (6) | Analyzed (chỉ phần liên quan LDP/TAG/USER/RBAC — user xác nhận KHÔNG mở rộng phân tích sang 14 module còn lại: Pages/Sections/Blocks/Menu/Banner/Popup/Tin tức-ngoài-Tag/FAQ + phân hệ Sản phẩm + Vai trò) | LDP, TAG, USER, RBAC |

> Diễn giải chi tiết từng DOC (đặc điểm, phát hiện, corroborate/conflict) — xem `../MEMORY.md §2` (bản gộp CMS, giữ nguyên làm lịch sử tham chiếu).

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| TAG | DOC-v1.4-01 | 8 | 10 | 10 | 0 | — | 0 | 4 | 5 | 1 | Medium |

## 4. Scenario Index
> Xem `test_scenario_map.md` (cùng folder) cho danh sách đầy đủ Given/When/Then.

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-TAG-001 — Logic 1: cấu hình tag chung cho Trang
**Source Quote:**
> "Logic 1: Cấu hình thông tin hay trong Trang chung (apply các bài viết gắn cùng tag trong Trang)... Hệ thống hiển thị Dropdown cho phép chọn duy nhất 01 Tag từ danh sách các tag tin tức đã có trong hệ thống."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 1, page 10`
**Analyst Note:** SC-TAG-001.

#### REQ-TAG-002 — Logic 2: cấu hình riêng theo SKU (ghi đè)
**Source Quote:**
> "Logic 2: Cấu hình riêng cho từng gói cước (Ghi đè trang mẫu cha)... Nhấn nút "+ Thêm Thông tin hay mới" -> Hệ thống hiển thị Modal nhỏ yêu cầu chọn một Tag có sẵn từ dropdown -> Nhấn "Xác nhận". Hệ thống thực hiện chuyển hướng giao diện và vào thẳng Trang cấu hình chi tiết của Tag đó."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2, page 10`
**Analyst Note:** SC-TAG-002.

**✅ Corroborated (2026-07-22 (6), design prototype `DOC-v1.4-04`, hàm `renderTagMapping()`/`renderTagMappingEditor()`):** Code thật khớp đúng workflow PRD — màn hình sống ở **tab "Cấu hình Thông tin hay" (tab thứ 5, icon `stars-01-line`) trong menu "Quản lý Tin tức"** (cùng cấp với tab "Danh sách Bài viết"/"Chuyên mục"/"Quản lý Tác giả"/"Quản lý Tags"). Nút "+ Thêm Thông tin hay mới" mở đúng **Modal nhỏ** chọn 1 Tag (`DS.Select`, options: internet/camera/wifi7/khuyen-mai) → "Xác nhận" → chuyển sang **Inline Full-Page Editor** (`editorShell`, title "Cấu hình Thông tin hay" / subtitle "Tag #<tag>", nút back + "Lưu cấu hình") — đúng pattern Inline Editor toàn hệ thống, KHÔNG phải Modal cho cả màn cấu hình (chỉ Modal cho bước CHỌN Tag ban đầu). "Quản lý SKUs" mở đúng **Advanced SKU Selector Modal** (search + filter theo `s.group` + checkbox grid + "Chọn tất cả"/"Bỏ chọn") — khớp SC-TAG-008. Chips SKU có nút "×" xóa nhanh không cần mở modal — khớp SC-TAG-009. Label field "SKUs liên kết (≥ 1)" xác nhận rule bắt buộc ≥1 SKU — khớp SC-TAG-010. Data model có field `fallback: true/false` (kế thừa Trang cha / tùy chỉnh riêng) — corroborate cơ chế override BR02/BR04, dù bảng danh sách Tag Mapping KHÔNG hiển thị badge trực quan phân biệt inherit/custom (khác cách hiển thị Global/Tùy chỉnh của module "Thông tin checkout" — ghi nhận như 1 điểm UI chưa nhất quán trong chính prototype, không tạo SC mới vì không ảnh hưởng khả năng test BR02/BR04 hiện có). Không có thay đổi SC-TAG nào cần thiết — 10 SC hiện tại vẫn đúng.

#### REQ-TAG-003 — BR01 Giới hạn 1 Tag/trang hoặc SKU
**Source Quote:**
> "Mỗi trang hoặc mỗi SKU chỉ cho phép ánh xạ đến duy nhất 01 Tag tin tức để tối ưu hóa truy vấn hiển thị 5 bài mới nhất."

**Source Location:** `DOC-v1.4-01 §III.2.b BR01, page 11`
**Analyst Note:** SC-TAG-003.

#### REQ-TAG-004 — BR02 Cơ chế ghi đè (Override)
**Source Quote:**
> "Độ ưu tiên hiển thị tag trên trang chi tiết gói ngoài website: Tag gán riêng cho SKU (thiết lập tại Tags Mapping - Độ ưu tiên 1) > Tag trang mẫu <product-type>/detail (thừa kế trang mẫu - Độ ưu tiên 2)."

**Source Location:** `DOC-v1.4-01 §III.2.b BR02, page 11`
**Analyst Note:** SC-TAG-004/005. "Trang mẫu <product-type>/detail" chưa định nghĩa rõ → C-CMS-003.

#### REQ-TAG-005 — BR03 Tự động liên kết bài viết mới theo tag
**Source Quote:**
> "Những bài viết mới tạo trong module "Quản lý Tin tức" nếu được gán tag trùng với tag đã cấu hình tại các trang hoặc SKU sẽ tự động xuất hiện trên các trang đó theo thời gian mới nhất lên đầu."

**Source Location:** `DOC-v1.4-01 §III.2.b BR03, page 11`
**Analyst Note:** SC-TAG-006.

#### REQ-TAG-006 — BR04 Hoàn tác kế thừa khi gỡ SKU
**Source Quote:**
> "Khi một SKU bị gỡ bỏ khỏi cấu hình Thông tin hay riêng biệt... hệ thống sẽ tự động hoàn tác và cho SKU đó quay lại thừa kế (ăn theo) cấu hình tag tin tức của Trang chứa block hiển thị SKU đó."

**Source Location:** `DOC-v1.4-01 §III.2.b BR04, page 11`
**Analyst Note:** SC-TAG-007. Ví dụ cụ thể (#internet/#khuyen-mai) dùng làm test data.

#### REQ-TAG-007 — Advanced SKU Selector Modal
**Source Quote:**
> "Vận hành nhấn nút "Quản lý SKUs" để mở modal chọn SKU nâng cao (Advanced SKU Selector Modal). Vận hành tìm kiếm, lọc theo loại dịch vụ và tick chọn các SKU muốn gán tag bài viết -> Nhấn "Xác nhận chọn""

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 4, page 11`
**Analyst Note:** SC-TAG-008/009.

#### REQ-TAG-008 — Validate ≥1 SKU khi Lưu cấu hình
**Source Quote:**
> "Hệ thống kiểm tra dữ liệu (bắt buộc chọn ít nhất 1 SKU), lưu cấu hình, hiển thị thông báo thành công..."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 5, page 11`
**Analyst Note:** SC-TAG-010.

Long quote (>500 chars): không phát sinh sidecar file — tất cả quote trong file này đã được rút gọn/cắt bằng "..." theo rule EC1 quoting-guide, full text tham chiếu `test_scenario_map.md` khi cần.


## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| TAG | DOC-v1.4-01 | Tên Tag, SKUs liên kết | 1 tag/trang·SKU; override 2 nhánh | chưa chọn SKU khi Lưu | Có (tối thiểu 1 SKU) |

> Chi tiết đầy đủ: xem `test_data_catalog.md` (cùng folder).

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-CMS-003 | REQ-TAG-004 | §III.2.b BR02 | "Trang mẫu <product-type>/detail" chưa định nghĩa rõ ranh giới với "Trang tổng hợp" | User: đã note lại, sẽ confirm sau (chưa có câu trả lời cụ thể) | OPEN (non-blocking) | — | Chi tiết SC-TAG-005 — giữ nguyên hiện trạng, chờ confirm bổ sung |

### 6.1. Clarification Source Detail
> Xem `requirement_traceability.md §3` (cùng folder).

## 7. Automation Context
- **Framework:** Playwright + TypeScript (xem `10_source-code/`) — CMS là admin subsystem mới, chưa có Page Object nào cho LDP/TAG/USER/RBAC.
- **POM path:** `10_source-code/src/pages/` (cần tạo mới khi implement-automation, sau khi xác nhận URL/route CMS admin trên STG — RISK-CMS-12).
- **Naming convention:** Playwright `getByRole`/`getByLabel`/placeholder theo convention hiện có của project.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.4/tag/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_analyze-requirements/v1.4/tag/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_analyze-requirements/v1.4/tag/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_analyze-requirements/v1.4/tag/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
> TC được sinh vào **1 workbook chung** `03_test-cases/v1.4/ISC_ecp_v1.4_TC_v1_R1.xlsx` (alias `TC-MASTER-v1.4.xlsx`, `TC-MASTER-LATEST.xlsx`), nhiều sheet theo module — **không tách theo folder module**. Lịch sử generate/review/fix đầy đủ (tất cả module, vì cùng 1 file): xem `../MEMORY.md §9` + `03_test-cases/v1.4/CHANGELOG.md`.

## 10. ID Renumber Log (2026-07-21 — 1-SC-1-Objective split)
**Lý do:** phát hiện 14 SC (và TC tương ứng, standard mode 1-1 mapping) gộp nhiều field/target độc lập vào 1 dòng, vi phạm nguyên tắc "1 SC/TC = 1 Objective" — mỗi field/target có validate/escape/kết quả độc lập, có thể pass/fail riêng biệt nhưng bị gộp chung 1 kết quả tổng. Ví dụ điển hình: SC-LDP-061 (cũ) "Nhập chuỗi 10.000 ký tự vào field Tên chiến dịch/Mục tiêu trang/URL Slug level 3" gộp 3 field khác nhau vào 3 step của 1 SC — nay tách thành SC-LDP-069/070/071, mỗi SC 1 field. Đã tách 14 SC → 34 SC, renumber tuần tự toàn bộ ID phía sau trong LDP/USER/RBAC. TAG không đổi (không có vi phạm).

**Nguyên tắc tách áp dụng:** tách khi các field/target là **độc lập** (implementation/validate/escape riêng, pass/fail không phụ thuộc nhau — vd nhiều field text khác nhau, nhiều trạng thái dữ liệu khác nhau, nhiều lớp bảo vệ FE/BE khác nhau). KHÔNG tách khi cùng 1 cơ chế/đối tượng test theo nhiều input chỉ để chứng minh 1 tính chất chung (vd SC-LDP-011 real-time sync 1 mockup phản ứng nhiều field nguồn — giữ nguyên vì đó là 1 cơ chế kỹ thuật duy nhất; SC-LDP-034..037 4 Case thời gian hiệu lực — giữ nguyên theo case vì mỗi case là 1 tổ hợp input duy nhất trên cùng 1 LDP, không phải nhiều target độc lập; SC-RBAC-006 3 role non-SuperAdmin — giữ gộp vì cùng 1 assertion "ẩn hẳn", đúng equivalence class).

### TAG — không đổi (10 SC, không có vi phạm)

## 11. Block/Screen Consolidation Log (2026-07-22 — rule gộp Block cập nhật)
**Bối cảnh:** User nhận xét TC-MASTER v1.4 (4 sheet LDP/TAG/USER/RBAC) có quá nhiều Block/Screen chỉ
có 1 Scenario/TC → nhìn rối. Đã sửa rule gộp Block trong `analyze-requirements/references/init.md` +
`assets/scenario-map-template.md` §Xác định Screen/Block (3 tiêu chí: field/cột liên quan chặt · nút/
action gần nhau · chức năng tương tự cùng chủ đề, vd Bảo mật/Phân quyền), sau đó chạy
`/analyze-requirements --update` áp dụng rule mới cho v1.4 (version duy nhất đã có Block Definitions
retrofit tại thời điểm này — v1.0/v1.3 chưa retrofit, không thuộc scope lần update này).

**3 merge đã áp dụng** (chỉ sửa cột Screen/Block + cấu trúc Block Definitions trong
`test_scenario_map.md` — KHÔNG đổi SC/REQ/Given/When/Then/Priority/Lifecycle nào):


**Cân nhắc nhưng KHÔNG merge:**
- **TAG** 3 Screen chỉ 1 SC (Form cấu trúc Trang, Danh sách Cấu hình Thông tin hay, Quản lý Tin tức) — đây là 3 trang/menu THẬT khác nhau trong CMS (không phải bị tách quá nhỏ từ 1 màn hình), gộp sẽ sai lệch cấu trúc UI thật.
