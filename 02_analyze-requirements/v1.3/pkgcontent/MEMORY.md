# MEMORY — Analyze Requirements Output — v1.3 (module PKG — Quản lý nội dung gói bán)

> Tạo bởi: skill analyze-requirements (DELTA mode)
> Cập nhật lần cuối: 2026-07-07 — phân tích DOC-v1.3-07 (yêu cầu QC/dev bằng lời + ảnh "Banner Checkout" + TC excel v1.2 tham chiếu)
> Parent: không có parent version chính thức trong pipeline này (chức năng đã tồn tại production từ trước v1.0/v1.3, nhưng CHƯA từng được `/analyze-requirements` phân tích — chỉ có TC excel v1.2 rời rạc ngoài pipeline)

## 0. Version Context
- **Version:** v1.3
- **Parent:** — (lần đầu phân tích chính thức trong project)
- **Delta type:** Minor (bổ sung banner Checkout cho 1 chức năng admin đã tồn tại từ trước; phần còn lại của chức năng KHÔNG được viết lại REQ/SC mới, chỉ tham chiếu TC v1.2 baseline)
- **Input folder:** 00_input/v1.3/Content goi ban/
- **Shared docs applied:** Không
- **Analysis mode:** DELTA (chỉ phân tích phần thay đổi — banner)
- **Sub-folder note:** deliverables đặt tại `02_analyze-requirements/v1.3/pkgcontent/` để KHÔNG ghi đè PROMO (v1.3 root), VOU (`v1.3/voucher/`), CO (`v1.3/checkout/`), CAM (`v1.3/camera/`).

> ⚠️ **Phân biệt module (quan trọng — xác nhận bởi user 2026-07-07):** **PKG ("content gói bán")** và **PROMO ("content khuyến mãi/ưu đãi", `DOC-v1.3-01` "Product-Promotion Content")** là **2 chức năng admin hoàn toàn khác nhau** — 2 màn hình/menu riêng biệt (khác đường dẫn truy cập), không chồng lấn kỹ thuật. PKG quản lý Icon gói bán, Mô tả, Ảnh gói bán, Đặc tính, Đặc quyền, Banner... — **chức năng này đã tồn tại TỪ TRƯỚC v1.3** (baseline TC v1.2). PROMO quản lý Loại gói/Kênh bán/Chu kỳ/Tag line/Nội dung ưu đãi — **mới phát triển ở v1.3**. Lượt phân tích ban đầu (cùng ngày) đã NHẦM gộp banner này vào module PROMO (REQ-PROMO-036 + SC-PROMO-058..068) — đã revert hoàn toàn khỏi các file PROMO; nội dung đúng được ghi nhận tại đây (module PKG).

## 1. Project Overview
- **Dự án:** ecp — E-commerce Platform / Product Hub (admin).
- **Mô tả:** PKG = chức năng admin **"Quản lý nội dung gói bán"** — Mã chức năng nội bộ `TC_02` theo baseline TC v1.2 (`ISC_ECP_v1.2_TC_V1.0_R2.xlsx`, sheet "QL nội dung gói bán", 147 TC): Danh sách nội dung gói bán, Tạo mới, Chỉnh sửa — quản lý Icon gói bán, Mô tả card/ngắn/dài, Ảnh gói bán, Đặc tính gói bán, Đặc quyền, Link video, và **Banner** (đầu trang/giữa trang ở baseline v1.2). Chức năng này đã tồn tại trên production từ trước, nhưng **chưa từng được phân tích chính thức** trong pipeline analyze-requirements của project (chỉ có TC excel v1.2 rời rạc, ngoài phạm vi MEMORY/traceability).
- **Delta v1.3 (DOC-v1.3-07):** QC/dev yêu cầu cập nhật khu vực Banner — đổi từ "Banner đầu trang" (nhiều ảnh, không phân biệt Desktop/Mobile) + "Banner giữa trang" (bảng nhiều dòng, mỗi dòng 1 ảnh + toggle) ở baseline v1.2, sang cấu trúc mới: **3 khối cố định — "Banner header Checkout", "Banner footer Checkout", "Banner popup Checkout"** — mỗi khối gồm ảnh **Desktop** + ảnh **Mobile** (JPG/PNG, tối đa 1 ảnh/ô) + toggle **"Trạng thái"** (Hoạt động) điều khiển hiển thị banner đó trên kênh (web/mobile), trả qua **output API** cho kênh. Rule định dạng/dung lượng ảnh **tái sử dụng** rule upload hiện có (JPG/PNG ≤1MB — theo baseline v1.2). Phần còn lại của chức năng (Icon, Mô tả, Ảnh gói bán, Đặc tính, Đặc quyền...) **KHÔNG đổi**.
- **Môi trường:** STG — **chưa xác nhận URL màn "content gói bán"** (khác PROMO/VOU/CO/CAM — cần verify riêng khi vibe-test).

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.3-07 | 00_input/v1.3/Content goi ban/ (yêu cầu QC/dev bằng lời + ảnh `96a6a2e2-11f3-475d-8be6-a0b92f0d39ea.png` + `ISC_ECP_v1.2_TC_V1.0_R2.xlsx`) | Ghi chú update rời — KHÔNG chính thức (không có file URD; ảnh UI "Banner Checkout" + Excel TC baseline v1.2 tham chiếu rule format/dung lượng) — BA CHƯA viết URD chính thức cho chức năng này | 2026-07-07 | Analyzed (pending URD formalization) | PKG |

> **Đặc điểm DOC-v1.3-07:** không có cấu trúc URD (không §/BR/field-table) — chỉ 1 yêu cầu bằng lời (QC/dev) + 1 ảnh UI + 1 file Excel TC baseline v1.2 (147 TC, dùng để suy ra rule format/dung lượng ảnh hiện có, KHÔNG phải REQ/SC mới). **req_notation:** none.
> **Quan hệ với baseline v1.2 (`ISC_ECP_v1.2_TC_V1.0_R2.xlsx`):** sheet "QL nội dung gói bán" (147 TC) mô tả **toàn bộ** chức năng PKG tính đến v1.2, bao gồm rule cũ cho Banner đầu trang (JPG/PNG ≤1MB, max 10 ảnh, không bắt buộc — TC_02.87-92) và Banner giữa trang (bảng dòng, mỗi dòng 1 ảnh + toggle mặc định ON, max 10 dòng — TC_02.93-101). Banner mới ở v1.3 (3 khối Header/Footer/Popup Checkout × Desktop/Mobile) **thay thế cấu trúc banner cũ** — dùng để tái sử dụng rule format (JPG/PNG) + dung lượng (≤1MB), KHÔNG tái sử dụng số lượng ảnh tối đa (baseline cho phép nhiều ảnh/dòng; banner mới giới hạn 1 ảnh/ô).

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| PKG (delta) | DOC-v1.3-07 | 1 | 11 | 11 | 0 | — | 0 | 7 | 4 | 0 | Medium |
| PKG (existing, ngoài scope pipeline) | ISC_ECP_v1.2_TC_V1.0_R2.xlsx | — | — | — | — | — | — | — | — | — | — |

> 11 SC NEW (REQ-PKG-001 — banner Checkout). Phần còn lại của chức năng PKG (Icon, Mô tả, Ảnh gói bán, Đặc tính, Đặc quyền — 136 TC khác trong baseline v1.2) **KHÔNG được đưa vào REQ/SC inventory của pipeline này** — vẫn là chức năng production hiện có, tham chiếu trực tiếp TC excel v1.2 khi cần, không viết lại thành SC-PKG mới (theo đúng phạm vi yêu cầu "còn lại giữ nguyên").

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-PKG-001 | Hiển thị 3 khối Banner Checkout (Header/Footer/Popup) — mỗi khối gồm Desktop + Mobile + toggle Trạng thái | PKG | DOC-v1.3-07 | P2 | UI | NEW | ✅ | ⏳ | — |
| SC-PKG-002 | Upload ảnh Banner (Desktop/Mobile) hợp lệ JPG/PNG ≤1MB → preview thành công | PKG | DOC-v1.3-07 | P1 | Validation | NEW | ✅ | ⏳ | — |
| SC-PKG-003 | Upload ảnh Banner sai định dạng (không phải JPG/PNG) → hệ thống từ chối | PKG | DOC-v1.3-07 | P1 | Validation | NEW | ✅ | ⏳ | — |
| SC-PKG-004 | Upload ảnh Banner vượt quá dung lượng cho phép (>1MB) → hệ thống từ chối | PKG | DOC-v1.3-07 | P1 | Validation | NEW | ✅ | ⏳ | — |
| SC-PKG-005 | Mỗi ô Desktop/Mobile chỉ nhận tối đa 1 ảnh — upload ảnh mới khi ô đã có ảnh (⚠️ cơ chế thay thế/từ chối cần xác nhận — C-PKG-001) | PKG | DOC-v1.3-07 | P2 | Business Rule | NEW | ✅ | ⏳ | — |
| SC-PKG-006 | Toggle "Trạng thái" — giá trị mặc định khi thêm banner mới (⚠️ cần xác nhận ON/OFF — C-PKG-002) | PKG | DOC-v1.3-07 | P2 | Business Rule | NEW | ✅ | ⏳ | — |
| SC-PKG-007 | Toggle OFF → banner (Desktop+Mobile) KHÔNG hiển thị trên kênh; trạng thái trả về qua output API cho kênh | PKG | DOC-v1.3-07 | P1 | Functional | NEW | ✅ | ⏳ | — |
| SC-PKG-008 | Toggle ON → banner (Desktop+Mobile) hiển thị trên kênh; ảnh trả đúng qua output API cho kênh | PKG | DOC-v1.3-07 | P1 | Functional | NEW | ✅ | ⏳ | — |
| SC-PKG-009 | Banner Checkout không bắt buộc — Lưu thành công khi để trống cả 3 khối Header/Footer/Popup | PKG | DOC-v1.3-07 | P2 | Business Rule | NEW | ✅ | ⏳ | — |
| SC-PKG-010 | Chỉnh sửa: load đúng dữ liệu Banner (ảnh Desktop/Mobile đã upload + trạng thái Toggle đã lưu) | PKG | DOC-v1.3-07 | P1 | Functional | NEW | ✅ | ⏳ | — |
| SC-PKG-011 | Chỉnh sửa: thêm/thay/xóa ảnh Banner + đổi Toggle → Lưu → kênh nhận đúng dữ liệu cập nhật | PKG | DOC-v1.3-07 | P1 | Functional | NEW | ✅ | ⏳ | — |

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-PKG-001 — Banner Checkout (Header/Footer/Popup): Desktop+Mobile ảnh + toggle "Trạng thái" quyết định hiển thị theo kênh

**Source Quote:**
> "chức năng content gói bán có thay đổi, bổ sung đính kèm 3 loại ảnh cho web/mobile on thì kênh hiển thị, off kênh không hiển thị (trả cho kênh thông qua output api) -> còn lại giữ nguyên rule định dạng ảnh đính kèm, giới hạn dung lượng tương tự chức năng upload ảnh đang có" (yêu cầu QC/dev, 2026-07-07)
> Ảnh đính kèm: "Banner heaeder Checkout" (nguyên văn ảnh gốc, có lỗi chính tả "heaeder") / "Banner footer Checkout" / "Banner popup Checkout" — mỗi khối: cột "Desktop" ("JPG hoặc PNG, tối đa 1 ảnh") + cột "Mobile" ("JPG hoặc PNG, tối đa 1 ảnh") + cột "Trạng thái" → "Hoạt động" (toggle)

**Source Location:** `DOC-v1.3-07 (yêu cầu QC/dev 2026-07-07 + ảnh 96a6a2e2-11f3-475d-8be6-a0b92f0d39ea.png — màn Tạo mới/Chỉnh sửa, khu vực Banner)` + `ISC_ECP_v1.2_TC_V1.0_R2.xlsx · sheet "QL nội dung gói bán" · TC_02.87-101, TC_02.135-141` (baseline rule format/dung lượng ảnh banner v1.2, tái sử dụng)

**Analyst Note:** 3 khối = 3 vị trí banner trên màn Checkout khách hàng (header/footer/popup). Mỗi khối chỉ có **1 cột Trạng thái** (không tách riêng theo Desktop/Mobile) → 1 toggle điều khiển hiển thị cả 2 ảnh (Desktop+Mobile) của khối đó trên kênh; khi OFF, banner không hiển thị trên kênh và trạng thái được trả qua output API cho kênh (tên field API cụ thể chưa có ảnh xác nhận — tham khảo, không chặn test UI). Format = JPG/PNG (khớp ảnh); giới hạn dung lượng **tái sử dụng** rule upload ảnh hiện có (Icon gói bán, Ảnh gói bán, Banner đầu trang/giữa trang v1.2 đều dùng ngưỡng **≤1MB/ảnh** — TC_02.90/98/141) theo đúng yêu cầu "tương tự chức năng upload ảnh đang có". Còn 2 điểm mơ hồ non-blocking: (a) cơ chế khi upload ảnh thứ 2 vào ô đã có ảnh — thay thế tự động hay từ chối (→ **C-PKG-001**); (b) giá trị mặc định của toggle khi thêm banner mới (→ **C-PKG-002**). → SC-PKG-001..011.

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| PKG (delta) | DOC-v1.3-07 | Banner Checkout (Desktop/Mobile ảnh × Header/Footer/Popup), toggle Trạng thái | ~3 | ~3 | Có (dung lượng ảnh 1MB biên) |

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-PKG-001 | REQ-PKG-001 | DOC-v1.3-07 ảnh | Ảnh chỉ xác nhận số lượng tối đa (1 ảnh/ô Desktop hoặc Mobile), KHÔNG mô tả hành vi khi upload ảnh thứ 2 vào ô đã có ảnh — thay thế tự động (như Icon/Ảnh gói bán thường làm) hay bị từ chối (như "Banner giữa trang" v1.2 cũ chặn ảnh thứ 2/dòng, TC_02.96) | — | **OPEN (non-blocking)** | — | SC-PKG-005 cần BA/dev xác nhận cơ chế trước khi viết expected result chi tiết ở generate-tc |
| C-PKG-002 | REQ-PKG-001 | DOC-v1.3-07 ảnh | Ảnh chỉ minh họa 1 bản ghi mẫu có toggle "Trạng thái" đang ON — không xác nhận đây có phải giá trị MẶC ĐỊNH khi thêm banner Checkout mới (khác/giống pattern "Banner giữa trang" v1.2 cũ mặc định ON theo BR-B08, TC_02.94) | — | **OPEN (non-blocking)** | — | SC-PKG-006 tạm giả định mặc định ON theo tiền lệ v1.2; cần BA/dev xác nhận rõ cho banner Checkout |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-PKG-001 — Cơ chế thay thế vs từ chối khi upload ảnh thứ 2 vào ô Banner đã có ảnh (non-blocking)
**Source Quote:**
> "Desktop … JPG hoặc PNG, tối đa 1 ảnh" / "Mobile … JPG hoặc PNG, tối đa 1 ảnh" (DOC-v1.3-07 ảnh)

**Source Location:** `DOC-v1.3-07 ảnh 96a6a2e2-11f3-475d-8be6-a0b92f0d39ea.png`
**Analyst Note:** Ảnh chỉ xác nhận số lượng tối đa (1 ảnh/ô), không mô tả hành vi khi upload ảnh thứ 2 vào ô đã có ảnh sẵn. Baseline v1.2 (`ISC_ECP_v1.2_TC_V1.0_R2.xlsx`, TC_02.96) cho "Banner giữa trang" cũ là **chặn** ảnh thứ 2/dòng, nhưng field "Icon gói bán"/"Ảnh gói bán" (upload đơn) thường có hành vi **thay thế**. Chưa đủ căn cứ chọn 1 trong 2 cho banner Checkout mới. **OPEN, non-blocking** — SC-PKG-005 giữ mô tả trung lập, cần BA/dev xác nhận trước generate-tc.

#### C-PKG-002 — Giá trị mặc định của toggle "Trạng thái" khi thêm banner Checkout mới (non-blocking)
**Source Quote:**
> "Trạng thái" → "Hoạt động" (toggle, hiển thị ON/xanh ở cả 3 khối trong ảnh mẫu) (DOC-v1.3-07 ảnh)

**Source Location:** `DOC-v1.3-07 ảnh 96a6a2e2-11f3-475d-8be6-a0b92f0d39ea.png`
**Analyst Note:** Ảnh chỉ minh họa 1 bản ghi mẫu đã có dữ liệu (toggle đang ON) — không xác nhận đây là giá trị mặc định khi TẠO MỚI banner (chưa có dữ liệu). Baseline v1.2 (TC_02.94, BR-B08) cho "Banner giữa trang" cũ mặc định = ON. **OPEN, non-blocking** — SC-PKG-006 tạm giả định ON theo tiền lệ, cần BA/dev xác nhận rõ cho banner Checkout.

## 7. Automation Context (nếu có)
- Chưa có (chưa có URL admin cho màn "content gói bán" trên STG — cần xác nhận riêng, khác PROMO/VOU/CO/CAM).

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.3/pkgcontent/requirement_traceability.md` | Ma trận truy vết REQ↔DOC↔SC↔CL |
| Test Scenario Map | `02_analyze-requirements/v1.3/pkgcontent/test_scenario_map.md` | Chi tiết scenarios + Source Quote per SC |
| Test Data Catalog | `02_analyze-requirements/v1.3/pkgcontent/test_data_catalog.md` | Dữ liệu test valid/invalid/boundary |
| Risk Assessment | `02_analyze-requirements/v1.3/pkgcontent/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.3-07 | 2026-07-07 | 11 | fragments/TC-PKG-v1.3.xlsx | P1:7, P2:4, P3:0 | standard | N/A | ⏳ |

> ✅ **2026-07-07 GENERATE hoàn tất:** 11 SC-PKG → 11 TC-PKG (standard 1-1 mapping), 0 blocked. Fragment ở `03_test-cases/v1.3/fragments/TC-PKG-v1.3.xlsx` (Overview + sheet PKG). **Chưa consolidate** vào TC-MASTER-v1.3.xlsx — chờ quyết định. **Next:** `/generate-tc --sync` (hoặc `--consolidate`) để gộp vào TC-MASTER, sau đó `/review-tc --version v1.3 --module PKG`.
