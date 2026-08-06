# MEMORY — Analyze Requirements Output — v1.4 / module CMS_LDP

> Tạo bởi: skill analyze-requirements
> Cập nhật lần cuối: 2026-08-06 — REBUILD module LDP từ đầu vào thư mục riêng `cms_ldp/`, cấu trúc Screen/Block bám đúng nhóm TC user yêu cầu (Danh sách → Tạo mới 3 bước → Chỉnh sửa 2 bước)
> Parent version: v1.4 (cùng version — đây là bản làm lại của module LDP, KHÔNG phải delta version mới)

## 0. Version Context
- **Version:** v1.4
- **Parent:** v1.4 (bộ LDP cũ đã archive tại `02_analyze-requirements/v1.4/_archive/ldp-2026-08-06/`)
- **Delta type:** Major (rebuild toàn bộ module — ID SC đánh lại từ 001, KHÔNG tương thích ID bộ cũ)
- **Input folder:** `00_input/v1.4/CMS_LDP/`
- **Shared docs applied:** Không
- **Analysis mode:** INIT (dựng lại từ đầu trong scope module LDP)

## 1. Project Overview
- **Dự án:** ecp — kiểm thử Functional/Regression hệ sinh thái bán hàng FPT Telecom
- **Mô tả:** Module **LDP (Landing Page)** thuộc phân hệ CMS admin — cho phép đội vận hành tự dựng trang chiến dịch marketing độc lập bằng 5 template mẫu có sẵn hoặc tự lắp ghép section từ thư viện component dùng chung (Trang tùy chỉnh), cấu hình SEO/URL route/thời gian hiệu lực rồi xuất bản ra chuỗi website FPT.VN mà không cần can thiệp mã nguồn.
- **Môi trường:** STG — URL màn CMS admin thật **chưa xác nhận** (khác `ecp-stag.fpt.net` của Product Hub). Nguồn quan sát UI hiện có là bản demo HTML công khai `DOC-v1.4-20`.

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-18 | `00_input/v1.4/CMS_LDP/ISC_FPTvn_2.0_CMS_Channel_v1.3_PRD_v1.0 (1).docx` | PRD chính thức (PRD-CMS-01) | 2026-08-06 | ✅ Nguồn chuẩn duy nhất (authoritative) | CMS_LDP (+ TAG/USER/RBAC ngoài scope file này) |
| DOC-v1.4-16 | `00_input/v1.4/CMS_LDP/URD_Landing_Page_3_Templates_FPT_CMS_Bo_sung_Man_hinh_Danh_sach.docx` | URD quan sát demo (do QC khác soạn) | 2026-08-06 | ✅ Dùng cho màn Danh sách + field-level 3 template | CMS_LDP |
| DOC-v1.4-19 | `00_input/v1.4/CMS_LDP/List Section.xlsx` | Bảng mã Section + ghi chú chat | 2026-08-06 | ⚠️ Chỉ tham khảo (convention mã khác PRD, ghi chú đã lỗi thời — C-CMS-029) | CMS_LDP |
| DOC-v1.4-20 | `https://min-t-design.github.io/fptcms/FPT%20CMS%20Admin.dc.html` (snapshot 2026-08-06) | Demo HTML tương tác (khôi phục nguồn `DOC-v1.4-04` đã mất file) | 2026-08-06 | ⚠️ Tham khảo — dùng cho phần PRD/URD im lặng; **KHÔNG dùng tự sửa SC khi mâu thuẫn PRD** | CMS_LDP |

> **Cách lấy DOC-v1.4-20 trong phiên này:** extension Chrome không kết nối được nên đã tải thẳng file HTML về scratchpad và đọc trực tiếp mã nguồn React (`renderLdpListView`, `renderLdpForm`, `renderLdpStep1/2/3`, `renderLdpCustomBuilder`, `renderLdpSectionEditor`, `openLdpEditor`, `openLdpDetailDrawer`) — chính xác hơn screenshot vì đọc được cả nhãn, điều kiện hiển thị và nội dung dialog.

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| CMS_LDP | DOC-v1.4-18 (chuẩn) + DOC-v1.4-16 + DOC-v1.4-20 | 38 | 232 | 232 | 0 | 0 | 0 | 102 | 98 | 32 | High |

**Phân bổ SC theo Screen/Block (dùng làm nhóm dòng khi generate-tc):**

| Screen | Block | SC range | Số SC |
|--------|-------|----------|------:|
| Danh sách Landing Page (LDP) | Bảng danh sách & UI | 001–010 | 10 |
| Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | 011–022 | 12 |
| Danh sách Landing Page (LDP) | Nút Tạo LDP mới | 023–024 | 2 |
| Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị | 025–032 | 8 |
| Danh sách Landing Page (LDP) | Nút Chỉnh sửa (trên dòng) | 033–035 | 3 |
| Danh sách Landing Page (LDP) | Drawer chi tiết (click vào dòng) | 036–040 | 5 |
| Danh sách Landing Page (LDP) | Xóa Landing Page | 041–044 | 4 |
| Danh sách Landing Page (LDP) | Phân trang | 045–048 | 4 |
| Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | 049–060 | 12 |
| Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | 061–070 | 10 |
| Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | 071–090 | 20 |
| Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | 091–108 | 18 |
| Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung) | 109–118 | 10 |
| Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | 119–127 | 9 |
| Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | 128–138 | 11 |
| Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | 139–150 | 12 |
| Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | 151–160 | 10 |
| Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | 161–172 | 12 |
| Tạo LDP mới (Wizard 3 bước) | Sửa nội dung section — khung chung | 173–182 | 10 |
| Tạo LDP mới (Wizard 3 bước) | Sửa nội dung section — hành vi đặc thù theo loại | 183–200 | 18 |
| Tạo LDP mới (Wizard 3 bước) | Sửa nội dung section — validate trường | 201–208 | 8 |
| Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | 209–216 | 8 |
| Chỉnh sửa Landing Page (2 bước) | Vào màn chỉnh sửa & khóa template | 217–220 | 4 |
| Chỉnh sửa Landing Page (2 bước) | Load dữ liệu bản ghi cũ | 221–223 | 3 |
| Chỉnh sửa Landing Page (2 bước) | Sửa & lưu (case đặc thù của chỉnh sửa) | 224–229 | 6 |
| Chỉnh sửa Landing Page (2 bước) | Chuyển Nháp → Đang chạy & thoát không lưu | 230–232 | 3 |

> **Nguyên tắc dedupe đã áp dụng (lý do 232 SC thay vì 407 như bộ cũ):** 49 section-instance vẫn có đủ 49 SC "load đúng/đủ field" (Tier A, SC-120..127 · 129..138 · 140..150 · 152..160 · 162..172) vì mã section dùng lại giữa các template nhưng **field list khác nhau**; ngược lại các **rule hành vi + validate dùng chung** (maxlength, upload ảnh, URL, XSS, giới hạn 10 video / 20 FAQ / 100 gói, tab, PDH…) chỉ viết **1 lần** ở Block "hành vi đặc thù theo loại" và "validate trường" thay vì lặp 49 lần — vì demo cho thấy các section này dùng CHUNG một form editor theo loại (`extraByType[section.type]`).

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-LDP-001 | Danh sách LDP — Chọn menu "Landing Page (LDP)" | CMS_LDP | DOC-v1.4-16 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-002 | Danh sách LDP — Quan sát cột "Tên Trang (Campaign)" | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-003 | Danh sách LDP — Quan sát cột "Template" | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-004 | Danh sách LDP — Quan sát cột "URL" | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-005 | Danh sách LDP — Quan sát cột "Thời gian hiệu lực" | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-006 | Danh sách LDP — Quan sát cột "Lần sửa cuối" | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-007 | Danh sách LDP — Quan sát cột "Trạng thái" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-008 | Danh sách LDP — Quan sát cột "Hiển thị" | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-009 | Danh sách LDP — Quan sát cột "Thao tác" | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-010 | Danh sách LDP — Áp bộ lọc/từ khóa không khớp bản ghi nào | CMS_LDP | DOC-v1.4-20 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-011 | Bộ lọc & Tìm kiếm — Nhập một phần tên trang vào ô "Tìm tên trang / URL..." | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-012 | Bộ lọc & Tìm kiếm — Nhập một phần URL (VD "km-internet") vào ô tìm kiếm | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-013 | Bộ lọc & Tìm kiếm — Nhập từ khóa viết HOA/thường khác với dữ liệu gốc (VD "KHUY… | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-014 | Bộ lọc & Tìm kiếm — Nhập từ khóa chắc chắn không tồn tại (VD "zzzz999") | CMS_LDP | DOC-v1.4-16 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-015 | Bộ lọc & Tìm kiếm — Mở dropdown "Tất cả template" | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-016 | Bộ lọc & Tìm kiếm — Chọn 1 template cụ thể trong dropdown | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-017 | Bộ lọc & Tìm kiếm — Mở dropdown "Tất cả trạng thái" | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-018 | Bộ lọc & Tìm kiếm — Chọn 1 trạng thái cụ thể trong dropdown | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-019 | Bộ lọc & Tìm kiếm — Nhập từ khóa + chọn template + chọn trạng thái cùng lúc | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-020 | Bộ lọc & Tìm kiếm — Áp 1 hoặc nhiều điều kiện lọc | CMS_LDP | DOC-v1.4-20 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-021 | Bộ lọc & Tìm kiếm — Nhấn nút gỡ (✕) trên 1 chip | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-022 | Bộ lọc & Tìm kiếm — Đổi bất kỳ điều kiện lọc/tìm kiếm nào | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-023 | Tạo LDP mới — Nhấn nút "Tạo LDP mới" | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-024 | Tạo LDP mới — Nhấn lại "Tạo LDP mới" | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-025 | Bật/Tắt LDP — Tắt switch tại cột "Hiển thị" của bản ghi đó | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-026 | Bật/Tắt LDP — Nhấn "Xác nhận" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-027 | Bật/Tắt LDP — Nhấn "Hủy" | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-028 | Bật/Tắt LDP — Bật switch tại cột "Hiển thị" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-029 | Bật/Tắt LDP — Xác nhận bật lại | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-030 | Bật/Tắt LDP — Xác nhận bật lại | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-031 | Bật/Tắt LDP — Quan sát/thử thao tác tại cột "Hiển thị" của 2 bản ghi này | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-032 | Bật/Tắt LDP — Tải lại màn danh sách sau khi vượt End Date | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-033 | Chỉnh sửa LDP — Nhấn nút "Sửa" trên dòng | CMS_LDP | DOC-v1.4-20 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-034 | Chỉnh sửa LDP — Nhấn nút "Sửa" trên dòng | CMS_LDP | DOC-v1.4-20 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-035 | Chỉnh sửa LDP — Nhấn nút "Sửa" trên dòng | CMS_LDP | DOC-v1.4-20 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-036 | Chi tiết LDP — Click vào vùng nội dung của 1 dòng | CMS_LDP | DOC-v1.4-20 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-037 | Chi tiết LDP — Quan sát phần đầu drawer | CMS_LDP | DOC-v1.4-20 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-038 | Chi tiết LDP — Nhấn nút "Chỉnh sửa" ở chân drawer | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-039 | Chi tiết LDP — Đóng drawer | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-040 | Chi tiết LDP — Click vào switch cột "Hiển thị" hoặc nút trong cột "Thao tác" | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-041 | Xóa LDP — Nhấn nút "Xóa" trên dòng | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-042 | Xóa LDP — Nhấn "Hủy" | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-043 | Xóa LDP — Nhấn "Xác nhận" | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-044 | Xóa LDP — Xóa bản ghi đó | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-045 | Phân trang — Mở dropdown số dòng/trang | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-046 | Phân trang — Chọn "5 / trang" | CMS_LDP | DOC-v1.4-16 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-047 | Phân trang — Quan sát vùng phân trang | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-048 | Phân trang — Nhấn Next rồi nhấn số trang cụ thể | CMS_LDP | DOC-v1.4-16 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-049 | Wizard tạo LDP — Quan sát thanh tiến trình đầu màn | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-050 | Chọn template — Quan sát danh sách lựa chọn | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-051 | Chọn template — Quan sát 1 thẻ template bất kỳ | CMS_LDP | DOC-v1.4-20 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-052 | Chọn template — Nhập tên template vào ô "Tìm nhanh template..." (VD "Camera") | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-053 | Chọn template — Nhập từ khóa chỉ xuất hiện trong phần mô tả template (VD "t… | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-054 | Chọn template — Nhập từ khóa không khớp template nào | CMS_LDP | DOC-v1.4-20 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-055 | Chọn template — Click vào thân thẻ 1 template mẫu | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-056 | Chọn template — Nhấn nút "Chọn template này" trên thẻ | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-057 | Chọn template — Quan sát thẻ template đã chọn | CMS_LDP | DOC-v1.4-20 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-058 | Trang tùy chỉnh — Nhấn nút "Bắt đầu" ở khối "Trang tùy chỉnh mới" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-059 | Wizard tạo LDP — Nhấn nút "Hủy" | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-060 | Chọn template — Đối chiếu con số section ghi trên thẻ template với số secti… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-061 | Thông tin trang — Quan sát form | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-062 | Thông tin trang — Mở dropdown URL Slug cấp 1 | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-063 | Thông tin trang — Quan sát ô nhập slug cấp dưới | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-064 | Thông tin trang — Đổi sang danh mục cấp 1 khác | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-065 | Thông tin trang — Nhập/đổi giá trị URL Slug | CMS_LDP | DOC-v1.4-16 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-066 | SEO — Lần lượt thay đổi URL Slug, Meta Title, Meta Description | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-067 | Thông tin trang — Quan sát trường "Màu nền toàn trang" rồi đổi màu và nhấn "K… | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-068 | Wizard tạo LDP — Nhấn "Quay lại Template" | CMS_LDP | DOC-v1.4-16 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-069 | Wizard tạo LDP — Nhấn "Hủy" | CMS_LDP | DOC-v1.4-16 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-070 | Wizard tạo LDP — Nhấn "Tiếp theo: Nội dung" | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-071 | Validate Bước 2 — Để trống "Tên chiến dịch" rồi bấm sang bước tiếp / Hoàn thành | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-072 | Validate Bước 2 — Nhập "Tên chiến dịch" đúng 255 ký tự, sau đó thử nhập ký tự… | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-073 | Validate Bước 2 — Để trống "Mục tiêu trang" rồi bấm sang bước tiếp | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-074 | Validate Bước 2 — Nhập "Mục tiêu trang" 255 ký tự rồi thử ký tự thứ 256 | CMS_LDP | DOC-v1.4-18 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-075 | Validate Bước 2 — Không chọn danh mục URL Slug cấp 1 rồi bấm sang bước tiếp | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-076 | Validate Bước 2 — Để trống ô slug nhập tay rồi bấm sang bước tiếp | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-077 | Validate Bước 2 — Nhập slug nhập tay 255 ký tự rồi thử ký tự thứ 256 | CMS_LDP | DOC-v1.4-18 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-078 | URL Route — Nhập slug có ký tự "/" dư thừa (VD "//km-t5//") rồi lưu | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-079 | URL Route — Tạo LDP mới với URL trùng y hệt rồi lưu | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-080 | Thời gian hiệu lực — Chọn Ngày kết thúc NHỎ HƠN Ngày bắt đầu | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-081 | Thời gian hiệu lực — Để trống CẢ Ngày bắt đầu và Ngày kết thúc rồi Hoàn thành | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-082 | Thời gian hiệu lực — Điền đầy đủ cả Ngày bắt đầu và Ngày kết thúc rồi Hoàn thành | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-083 | Thời gian hiệu lực — Chỉ điền Ngày bắt đầu, để trống Ngày kết thúc rồi Hoàn thành | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-084 | Thời gian hiệu lực — Để trống Ngày bắt đầu, chỉ điền Ngày kết thúc rồi Hoàn thành | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-085 | Validate Bước 2 — Nhập "Redirect khi hết hạn" là chuỗi không phải URL hợp lệ … | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-086 | Validate Bước 2 — Nhập mã màu nền sai định dạng HEX (VD "12345", "#GGGGGG") | CMS_LDP | DOC-v1.4-18 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-087 | SEO — Nhập Meta Title đúng 60 ký tự, sau đó thử nhập ký tự thứ 61 | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-088 | SEO — Nhập Meta Description đúng 160 ký tự, sau đó thử nhập ký tự… | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-089 | SEO — Upload OG Image lần lượt: file đúng định dạng ≤2MB, file sa… | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-090 | Bảo mật input — Nhập chuỗi mã độc dạng <script>alert(1)</script> và </scrip… | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-091 | Trang tùy chỉnh — Vào Bước 3 | CMS_LDP | DOC-v1.4-20 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-092 | Trang tùy chỉnh — Quan sát pane "Thư viện Sections" | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-093 | Trang tùy chỉnh — Nhập từ khóa vào ô tìm của thư viện (theo tên hoặc loại sec… | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-094 | Trang tùy chỉnh — Nhập từ khóa không khớp section nào | CMS_LDP | DOC-v1.4-20 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-095 | Trang tùy chỉnh — Quan sát pane "Cấu trúc LDP" | CMS_LDP | DOC-v1.4-20 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-096 | Trang tùy chỉnh — Nhấn nút "+" trên 1 section trong thư viện | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-097 | Trang tùy chỉnh — Kéo 1 section từ thư viện thả vào khung "Cấu trúc LDP" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-098 | Trang tùy chỉnh — Thêm tiếp đúng section loại A lần thứ 2 | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-099 | Trang tùy chỉnh — Thêm/xóa/kéo sắp xếp lại section | CMS_LDP | DOC-v1.4-20 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-100 | Trang tùy chỉnh — Thêm rồi xóa section | CMS_LDP | DOC-v1.4-20 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-101 | Trang tùy chỉnh — Kéo section ở vị trí 3 lên vị trí 1 | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-102 | Trang tùy chỉnh — Tắt toggle "Hiển thị" của 1 section rồi Lưu/Hoàn thành | CMS_LDP | DOC-v1.4-20 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-103 | Trang tùy chỉnh — Nhấn nút "Sửa" trên 1 section | CMS_LDP | DOC-v1.4-20 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-104 | Trang tùy chỉnh — Nhấn nút "Xóa" trên 1 section | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-105 | Trang tùy chỉnh — Xóa section cuối cùng | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-106 | Trang tùy chỉnh — Kéo 1 section từ thư viện thả vào vùng "+ Kéo section vào đ… | CMS_LDP | DOC-v1.4-20 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-107 | Popup Form — Nhấn nút "Cấu hình Popup" ở khối Popup Form tư vấn chung | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-108 | Wizard tạo LDP — Nhấn "Quay lại Thông tin" rồi quay lại Bước 3 | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-109 | Template có sẵn — Vào Bước 3 | CMS_LDP | DOC-v1.4-20 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-110 | Template có sẵn — Quan sát dòng hướng dẫn đầu danh sách section | CMS_LDP | DOC-v1.4-20 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-111 | Template có sẵn — Quan sát danh sách section | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-112 | Template có sẵn — Quan sát vùng thao tác của từng dòng section | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-113 | Template có sẵn — Tắt toggle "Hiển thị" của 1 section, KHÔNG bấm Lưu, tải lại… | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-114 | Template có sẵn — Kéo thả đổi vị trí 2 section | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-115 | Template có sẵn — Nhấn nút "Đổi template" | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-116 | Template có sẵn — Quay lại Bước 1, chọn template B rồi vào lại Bước 3 | CMS_LDP | DOC-v1.4-20 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-117 | Popup Form — Nhấn "Cấu hình Popup" | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-118 | Custom HTML — Vào Bước 3 | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-119 | Template Camera AI — Đối chiếu danh sách section trên màn với đặc tả PRD | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-120 | Template Camera AI — Nhấn "Sửa" ở section 1 "Banner Hero" (banner-cam-hero) | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-121 | Template Camera AI — Nhấn "Sửa" ở section 2 "Info - Công nghệ nổi bật" (info-usp) | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-122 | Template Camera AI — Nhấn "Sửa" ở section 3 "Detail - Chi tiết FPT Camera AI" (d… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-123 | Template Camera AI — Nhấn "Sửa" ở section 4 "Combo - Chọn mua Camera" (combo-cam) | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-124 | Template Camera AI — Nhấn "Sửa" ở section 5 "App - Ứng dụng FPT Camera" (app-cam) | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-125 | Template Camera AI — Nhấn "Sửa" ở section 6 "Awards - Thương hiệu & Giải thưởng"… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-126 | Template Camera AI — Nhấn "Sửa" ở section 7 "FAQ - Accordion" (faq-cam) | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-127 | Template Camera AI — Nhấn "Sửa" ở section 8 "Sticky - Bottom Banner CTA" (sticky… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-128 | Template Campaign Wi-Fi 7 — Đối chiếu danh sách section với đặc tả PRD | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-129 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 1 "Banner Hero (kèm Countdown Case 1)"… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-130 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 2 "Timer - Dải Countdown độc lập (Case… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-131 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 3 "Info - Vì sao chọn công nghệ" (info… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-132 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 4 "Products - Các gói cước Wi-Fi 7" (p… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-133 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 5 "Compare - Bảng so sánh thế hệ Wi-Fi… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-134 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 6 "Info - Công nghệ nổi bật" (info-com… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-135 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 7 "Targets - Đối tượng mục tiêu" (targ… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-136 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 8 "Video - Video Review thực tế" (revi… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-137 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 9 "Sticky - Bottom Banner CTA" (sticky… | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-138 | Template Campaign Wi-Fi 7 — Nhấn "Sửa" ở section 10 "FAQ - Accordion" (faq-cam) | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-139 | Template Internet — Đối chiếu danh sách section với đặc tả PRD | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-140 | Template Internet — Nhấn "Sửa" ở section 1 "Hero Banner (kèm Countdown Case 1)"… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-141 | Template Internet — Nhấn "Sửa" ở section 2 "Timer - Dải Countdown độc lập (Case… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-142 | Template Internet — Nhấn "Sửa" ở section 3 "Info - Ưu đãi tiện ích" (info-usp) | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-143 | Template Internet — Nhấn "Sửa" ở section 4 "Products - Danh sách gói Internet" … | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-144 | Template Internet — Nhấn "Sửa" ở section 5 "Detail - Chi tiết FPT Play Box" (pl… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-145 | Template Internet — Nhấn "Sửa" ở section 6 "Khối Card gói cước tiêu chuẩn (SA)"… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-146 | Template Internet — Nhấn "Sửa" ở section 7 "Video - Video Review" (reviews-lead) | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-147 | Template Internet — Nhấn "Sửa" ở section 8 "Procedure - Hướng dẫn thủ tục" (pro… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-148 | Template Internet — Nhấn "Sửa" ở section 9 "Promo - Danh sách ưu đãi (Slider)" … | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-149 | Template Internet — Nhấn "Sửa" ở section 10 "FAQ - Accordion" (faq-cam) | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-150 | Template Internet — Nhấn "Sửa" ở section 11 "Sticky - Bottom Banner CTA" (stick… | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-151 | Template SA - FPT Play — Đối chiếu danh sách section với đặc tả PRD | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-152 | Template SA - FPT Play — Nhấn "Sửa" ở section 1 "Hero Banner (kèm Countdown Case 1)"… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-153 | Template SA - FPT Play — Nhấn "Sửa" ở section 2 "Timer - Dải Countdown độc lập (Case… | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-154 | Template SA - FPT Play — Nhấn "Sửa" ở section 3 "Experience - Trải nghiệm đỉnh cao" … | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-155 | Template SA - FPT Play — Nhấn "Sửa" ở section 4 "Categories - Danh mục nội dung giải… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-156 | Template SA - FPT Play — Nhấn "Sửa" ở section 5 "Products - Bảng giá gói cước" (pric… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-157 | Template SA - FPT Play — Nhấn "Sửa" ở section 6 "Sports - Thể thao trực tiếp" (sport… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-158 | Template SA - FPT Play — Nhấn "Sửa" ở section 7 "Commentators - Dàn bình luận viên" … | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-159 | Template SA - FPT Play — Nhấn "Sửa" ở section 8 "FAQ - Accordion" (faq-cam) | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-160 | Template SA - FPT Play — Nhấn "Sửa" ở section 9 "Sticky - Bottom Banner CTA" (sticky… | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-161 | Template Thu Lead — Đối chiếu danh sách section với đặc tả PRD | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-162 | Template Thu Lead — Nhấn "Sửa" ở section 1 "Banner Hero + Nút CTA" (banner-cam-… | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-163 | Template Thu Lead — Nhấn "Sửa" ở section 2 "Runner - Social Proof chạy chữ" (ru… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-164 | Template Thu Lead — Nhấn "Sửa" ở section 3 "Products - Bảng giá" (pricing-lead) | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-165 | Template Thu Lead — Nhấn "Sửa" ở section 4 "Compare - So sánh" (compare-lead) | CMS_LDP | DOC-v1.4-18 | P1 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-166 | Template Thu Lead — Nhấn "Sửa" ở section 5 "Info - Lợi ích nổi bật" (info-usp) | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-167 | Template Thu Lead — Nhấn "Sửa" ở section 6 "Procedure - Hướng dẫn thủ tục" (pro… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-168 | Template Thu Lead — Nhấn "Sửa" ở section 7 "Video - Video Review thực tế" (revi… | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-169 | Template Thu Lead — Nhấn "Sửa" ở section 8 "Feedback - Đánh giá khách hàng" (fe… | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-170 | Template Thu Lead — Nhấn "Sửa" ở section 9 "Top header khuyến mãi" (promo-lead) | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-171 | Template Thu Lead — Nhấn "Sửa" ở section 10 "FAQ - Accordion" (faq-cam) | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-172 | Template Thu Lead — Nhấn "Sửa" ở section 11 "Sticky - Bottom Banner CTA" (stick… | CMS_LDP | DOC-v1.4-18 | P3 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-173 | Sửa nội dung section — Nhấn "Sửa" trên 1 section | CMS_LDP | DOC-v1.4-20 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-174 | Sửa nội dung section — Quan sát trường "Tên section" | CMS_LDP | DOC-v1.4-18 | P2 | UI | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-175 | Sửa nội dung section — Nhập tên mới vào "Tên section" rồi Lưu section | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-176 | Bật/tắt location — Mở màn sửa lần lượt 2 loại section | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-177 | Bật/tắt location — Quan sát trạng thái mặc định, sau đó bật toggle, Lưu sectio… | CMS_LDP | DOC-v1.4-18 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-178 | Sửa nội dung section — Nhấn "Lưu section" | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-179 | Sửa nội dung section — Nhấn "Hủy" (hoặc "Quay lại") | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-180 | Nền section — Đổi Màu nền và/hoặc Ảnh nền của riêng section đó rồi Lưu | CMS_LDP | DOC-v1.4-16 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-181 | Sửa nội dung section — Nhấn nút "Upload" cạnh trường ảnh | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-182 | Rich text editor — Nhập nội dung rất dài (>1000 ký tự) và định dạng màu chữ/cỡ… | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-183 | Hero Banner — Upload ảnh Desktop và ảnh Mobile riêng, cấu hình 2 nút CTA … | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-184 | Hero Banner — Chỉ upload ảnh Desktop, để trống ảnh Mobile rồi xem trang t… | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-185 | Countdown — Bật checkbox Countdown trong section Hero, nhập đủ Tiêu đề/… | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-186 | Countdown — Mở màn sửa section Countdown độc lập lần đầu | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-187 | Countdown — Bật đồng thời cả 2 countdown rồi Lưu | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-188 | Countdown — Nhập "Thời gian Countdown kết thúc" là thời điểm trong QUÁ … | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-189 | Products (PDH) — Thử thêm 1 gói/combo trống thủ công | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-190 | Products (PDH) — Thử sửa trường "Tên gói" (và "Tên combo" ở Combo camera) | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-191 | Products (PDH) — Thêm gói tới ngưỡng 100 và thử thêm gói thứ 101 | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-192 | Products (PDH) — Thêm tab mới, đổi tên tab, tick "Mặc định" cho 1 tab, xóa 1… | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-193 | Products (PDH) — Cấu hình lần lượt 1 tab rồi ≥2 tab và xem trang ngoài web | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-194 | Combo camera — Thêm/xóa combo và bỏ tick "Checkbox Hiển thị/Ẩn" của 1 comb… | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-195 | FAQ — Thêm câu hỏi qua Dropdown danh mục từ kho FAQ chung và thử … | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-196 | Video — Thêm video tới ngưỡng 10 và thử thêm video thứ 11 | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-197 | Feedback — Thêm đánh giá tới ngưỡng 10, thử thêm đánh giá thứ 11 và đặ… | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-198 | Awards — Thêm giải thưởng tới ngưỡng 10 và thử thêm giải thứ 11 | CMS_LDP | DOC-v1.4-18 | P3 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-199 | Compare Wi-Fi 7 — Cấu hình các hàng tiêu chí so sánh, Lưu rồi ra trang ngoài … | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-200 | pricing-sa — Thêm tiêu chí kiểu Text và kiểu Yes/No, nhập giá trị cho cá… | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-201 | Validate section — Nhập 255 ký tự vào 1 trường text thường (VD Tiêu đề section… | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-202 | Validate section — Nhập >1000 ký tự vào trường Rich Text | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-203 | Validate section — Upload file sai định dạng (VD .txt, .exe, .svg) | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-204 | Validate section — Upload file ảnh vượt dung lượng tối đa cho phép | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-205 | Validate section — Nhập URL không hợp lệ ("abc def") và chuỗi "javascript:aler… | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-206 | Bảo mật input — Nhập chuỗi <script>alert(1)</script> và </script> vào Tên s… | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-207 | Validate section — Nhập chữ cái, số âm hoặc giá trị vượt ngưỡng hợp lý | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-208 | Validate section — Để trống trường "Link URL banner" (được đánh dấu bắt buộc) … | CMS_LDP | DOC-v1.4-16 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-209 | Lưu nháp — Nhấn "Lưu nháp" | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-210 | Hoàn thành — Nhấn "Hoàn thành" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-211 | Hoàn thành — Nhấn "Hoàn thành" ở Bước 3 | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-212 | Hoàn thành — Nhấn "Hoàn thành" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-213 | Hoàn thành — Nhấn "Hoàn thành" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-214 | URL Route — Truy cập đường dẫn fpt.vn/<cấp 1>/<slug> ngoài website | CMS_LDP | DOC-v1.4-18 | P1 | Integration | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-215 | Trạng thái Nháp — Truy cập URL của LDP đó ngoài website | CMS_LDP | DOC-v1.4-18 | P1 | Integration | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-216 | Redirect hết hạn — Truy cập URL của LDP đó ngoài website | CMS_LDP | DOC-v1.4-18 | P1 | Integration | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-217 | Chỉnh sửa LDP — Mở màn chỉnh sửa LDP đó | CMS_LDP | DOC-v1.4-20 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-218 | Chỉnh sửa LDP — Mở màn chỉnh sửa LDP đó | CMS_LDP | DOC-v1.4-20 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-219 | Chỉnh sửa LDP — Quan sát khu vực header template | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-220 | Chỉnh sửa LDP — Nhấn nút quay lại | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-221 | Chỉnh sửa LDP — Mở màn chỉnh sửa và quan sát bước Thông tin trang | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-222 | Chỉnh sửa LDP — Mở màn chỉnh sửa, vào bước Nội dung sections | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-223 | Chỉnh sửa LDP — Mở màn "Sửa nội dung section" của section đó | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-224 | Chỉnh sửa LDP — Sửa nội dung bất kỳ rồi lưu, sau đó quay về danh sách | CMS_LDP | DOC-v1.4-16 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-225 | Chỉnh sửa LDP — Sửa nội dung rồi nhấn Hoàn thành/Lưu | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-226 | URL Route — Giữ nguyên URL cũ, chỉ sửa trường khác rồi lưu | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-227 | URL Route — Đổi URL của LDP đang sửa thành đúng URL X rồi lưu | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-228 | URL Route — Đổi URL sang giá trị mới rồi lưu và truy cập lại URL CŨ | CMS_LDP | DOC-v1.4-18 | P2 | Integration | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-229 | Thời gian hiệu lực — Sửa Ngày kết thúc về quá khứ rồi lưu | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-230 | Chuyển trạng thái — Mở chỉnh sửa và nhấn "Hoàn thành" | CMS_LDP | DOC-v1.4-18 | P1 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-231 | Chuyển trạng thái — Mở chỉnh sửa, sửa nội dung rồi nhấn "Lưu nháp" | CMS_LDP | DOC-v1.4-18 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |
| SC-LDP-232 | Chỉnh sửa LDP — Nhấn "Hủy" rồi mở lại bản ghi đó | CMS_LDP | DOC-v1.4-20 | P2 | Functional | NEW | ✅ đã generate | ⏳ chưa vibe | — |

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

> **Quy ước áp dụng cho bộ này:** Source Detail đặt **per REQ** tại đây, và **per Block** tại `test_scenario_map.md`
> (mỗi Block có Source Quote + Source Location + danh sách đầy đủ SC ID mà quote đó justify). 232 SC dùng chung
> ~26 đoạn đặc tả gốc nên quote per-SC sẽ lặp nguyên văn mà không thêm thông tin truy vết.

#### REQ-LDP-001 — Bảng danh sách LDP (8 cột)

**Source Quote:**
> "| 7 | Bảng danh sách | TÊN TRANG (CAMPAIGN) | Table column | Hiển thị tên campaign và dòng mô tả/mục tiêu trang. | … | 14 | Bảng danh sách | THAO TÁC | Action buttons | Mỗi dòng có nút Sửa và Xóa. |"

**Source Location:** `DOC-v1.4-16 §10.1 "Thành phần và trường trên màn hình" · bảng · STT 7–14`

**Analyst Note:** Bảng danh sách gồm đúng 8 cột. Cột "Hiển thị" là switch có điều kiện (chỉ Đang chạy/Tạm ẩn), Nháp/Hết hạn hiển thị "—" (khớp BR11 của PRD). Cột "Thao tác" chỉ có Sửa + Xóa — demo và URD đều xác nhận KHÔNG có Xem trước/Nhân bản/Xuất bản. Empty state lấy từ `DOC-v1.4-20`.

#### REQ-LDP-002 — Bộ lọc & tìm kiếm danh sách

**Source Quote:**
> "| 4 | Bộ lọc template | Tất cả template | Dropdown | Các lựa chọn: Tất cả template, LDP Internet, LDP SA, LDP Camera AI, LDP Campaign Wi-Fi 7, LDP Thu Lead, Custom HTML. |"

**Source Location:** `DOC-v1.4-16 §10.1 · bảng · STT 3–5`

**Analyst Note:** 3 điều kiện lọc áp đồng thời (AND). Dropdown template **7 mục** đã được BA chốt (C-CMS-016, un-revert quyết định 2026-07-23) — đây là điểm từng gây tranh cãi giữa PRD (5 template) và UI (thêm "Custom HTML"). Dropdown trạng thái 5 mục, default "Tất cả trạng thái" theo BR11. Filter chip + reset trang lấy từ `DOC-v1.4-20`.

#### REQ-LDP-003 — Vào luồng tạo LDP mới

**Source Quote:**
> "| 6 | Tạo LDP mới | Tạo LDP mới | Button | Đi tới luồng chọn template/tạo Landing Page. |"

**Source Location:** `DOC-v1.4-16 §10.1 · bảng · STT 6`

**Analyst Note:** Entry point duy nhất tạo mới. SC-LDP-024 (state sạch) là gap chủ động — demo cho thấy nút reset đủ 7 biến state; nếu triển khai thật không reset sẽ gây lỗi "dính" template/dữ liệu lần trước.

#### REQ-LDP-004 — 4 trạng thái hoạt động & toggle bật/tắt (BR11)

**Source Quote:**
> "Cấu trúc 4 trạng thái hoạt động của Landing Page: … Khi tắt toggle → Hiện popup thông báo xác nhận → Chuyển trạng thái về Tạm ẩn và ẩn LDP khỏi website. … * Hành vi bật lại: … Nếu thời gian hiện tại nằm trong khoảng hiệu lực → Chuyển sang Đang chạy; nếu thời gian hiện tại nằm ngoài khoảng hiệu lực → Tự chuyển sang Hết hạn. * Tự động hết hạn: … → Hệ thống tự động chuyển sang trạng thái Hết hạn"

**Source Location:** `DOC-v1.4-18 §III.1.b · BR11`

**Analyst Note:** Đây là rule phức tạp nhất của màn danh sách — 4 trạng thái × điều kiện thời gian. **Lưu ý test:** demo hiện chỉ set thẳng `publish` khi bật lại (không kiểm tra hiệu lực) → SC-LDP-030 là điểm rủi ro cao khi đối chiếu hệ thống thật (xem `RISK-CMSLDP-03`).

#### REQ-LDP-005 — Vào màn chỉnh sửa từ danh sách

**Source Quote:**
> "openLdpEditor(r) { … const lockTpl = effStatus !== 'draft'; this.setState({ ldpView: 'form', ldpStep: lockTpl ? 2 : 1, …, ldpLockTemplate: lockTpl }); }"

**Source Location:** `DOC-v1.4-20 · openLdpEditor() · dòng ~5134`

**Analyst Note:** Nguồn PRD/URD KHÔNG mô tả việc màn chỉnh sửa có mấy bước — user yêu cầu "chỉnh sửa gồm 2 bước". Demo giải thích chính xác cơ chế: **khóa template khi bản ghi KHÁC Nháp** → wizard rút còn 2 bước; bản ghi Nháp vẫn đủ 3 bước. Đây là quy tắc suy ra từ demo, cần BA xác nhận lại trên hệ thống thật (`C-CMSLDP-02`).

#### REQ-LDP-006 — Drawer xem nhanh chi tiết LDP

**Source Quote:**
> "onClick: () => this.openLdpDetailDrawer(r) … this.detailRow('Tên chiến dịch', …), this.detailRow('URL', …), this.detailRow('Mục tiêu', r.goal), this.detailRow('Thời gian hiệu lực', …), this.detailRow('Lần sửa cuối', …), this.detailRow('Trạng thái', stBadge(r.status))"

**Source Location:** `DOC-v1.4-20 · renderLdpListView() + openLdpDetailDrawer() · dòng ~5091, ~5139`

**Analyst Note:** PRD/URD im lặng hoàn toàn về tính năng này (URD §10.6 ghi rõ chỉ quan sát được 2 action Sửa/Xóa). User liệt kê "click vào dòng hiển thị chi tiết" như 1 nhóm TC bắt buộc → giữ trong phạm vi, nguồn = demo. Cần BA xác nhận drawer có tồn tại trên hệ thống thật không (`C-CMSLDP-01`).

#### REQ-LDP-007 — Xóa Landing Page (có xác nhận)

**Source Quote:**
> "| Tiêu đề | Xóa Landing Page? | | Nội dung với bản ghi mẫu | Trang "Khuyến mãi Internet Tháng 5" sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác. |"

**Source Location:** `DOC-v1.4-16 §10.4 · bảng · Hình 10.2`

**Analyst Note:** Thao tác phá hủy dữ liệu, luôn cần xác nhận. Đây cũng là tính năng module PROMO (v1.3) từng THIẾU và gây rủi ro rác dữ liệu STG — LDP có sẵn nên phải test kỹ cả nhánh Hủy.

#### REQ-LDP-008 — Phân trang danh sách

**Source Quote:**
> "| 16 | Số dòng/trang | 10 / trang | Dropdown | Các lựa chọn: 5 / trang, 10 / trang, 20 / trang, 50 / trang. | | 17 | Phân trang | Previous, Page 1, Next | Pagination | Previous và Next bị vô hiệu hóa khi chỉ có một trang. |"

**Source Location:** `DOC-v1.4-16 §10.1 · bảng · STT 15–17`

**Analyst Note:** Áp rule "dropdown/enum option-list completeness" — phải verify đủ 4 giá trị của dropdown, không chỉ verify hành vi lọc (tiền lệ BUG-004 module PROMO).

#### REQ-LDP-009 — Wizard 3 bước & điều hướng

**Source Quote:**
> "1. Mở menu Landing Page (LDP). 2. Chọn Tạo LDP mới. 3. Chọn một template mẫu. 4. Nhập Thông tin trang. 5. Chọn Tiếp theo: Nội dung. 6. Mở từng section bằng nút Sửa, cấu hình và Lưu section. 7. Cấu hình Popup Form tư vấn chung. 8. Lưu nháp hoặc Hoàn thành."

**Source Location:** `DOC-v1.4-16 §3 "Luồng tổng quát tạo Landing Page"`

**Analyst Note:** Khung 3 bước Chọn Template → Thông tin trang → Nội dung sections. Điều hướng lùi giữ dữ liệu là gap chủ động (SC-LDP-068/108) — rủi ro mất dữ liệu người dùng đã nhập.

#### REQ-LDP-010 — Chọn template mẫu hoặc Trang tùy chỉnh

**Source Quote:**
> "Bước 4: Người dùng chọn 1 trong các template có sẵn hoặc "Bắt đầu tạo" 1 LDP mới dựa vào các component dùng chung"

**Source Location:** `DOC-v1.4-18 §III.1.a · Bước 4`

**Analyst Note:** 2 nhánh rẽ quyết định toàn bộ Bước 3 (template cố định vs tự dựng). SC-LDP-060 xử lý riêng vấn đề badge số section trên thẻ template từng lệch PRD (C-CMS-017): **chốt theo số PRD** (8/10/11/9/11); nếu badge lệch thì báo lỗi hiển thị badge, không sửa kỳ vọng cấu trúc.

#### REQ-LDP-011 — Bộ trường màn Thông tin trang (10 trường)

**Source Quote:**
> "| 1 | Tên chiến dịch | Y | Text | … | 10 | Meta Description | N | Textarea | Đoạn mô tả ngắn nội dung Landing Page phục vụ SEO hiển thị trên Google (giới hạn 150-160 kí tự). |"

**Source Location:** `DOC-v1.4-18 §III.1.c "Bảng mô tả trường thông tin (Screen Description)" · bảng · STT 1–10`

**Analyst Note:** 4 trường bắt buộc (Tên chiến dịch, URL Slug 2 cấp, Mục tiêu trang), 6 optional. Áp rule "field completeness" → SC-LDP-061 verify đủ 10 trường chứ không chỉ test từng trường rời rạc.

#### REQ-LDP-012 — Cấu trúc & tính duy nhất URL Route (BR01)

**Source Quote:**
> "Cấu trúc và tính duy nhất của URL Route LDP:- Landing Page hỗ trợ cấu trúc URL 1 cấp hoặc 2,3 cấp sau tên miền fpt.vn/ … - Khi lưu, hệ thống tự động chuẩn hóa đường dẫn (loại bỏ ký tự / dư thừa).- Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu."

**Source Location:** `DOC-v1.4-18 §III.1.b · BR01`

**Analyst Note:** BR01 tự mâu thuẫn (vừa nói hệ thống kiểm tra, vừa nói quy trình thủ công) — đã được BA chốt: **hệ thống CHẶN lưu + báo lỗi** (C-CMS-006, nội dung message BA cấp sau). Demo đặt tên 2 cấp là "Level 1 / Level 2" trong khi PRD gọi "Subpath Prefix / level 3" — chỉ khác cách gọi, cùng cơ chế (Select + nhập tay). Self-exclusion khi sửa (SC-LDP-226) và đổi URL đã publish (SC-LDP-228, `C-CMS-021` OPEN) là 2 case bổ sung.

#### REQ-LDP-013 — Thời gian hiệu lực, hết hạn & redirect (BR02)

**Source Quote:**
> "- Ngày kết thúc (End Date) phải lớn hơn hoặc bằng ngày bắt đầu (Start Date).- Trạng thái kích hoạt: LDP chỉ hiển thị ngoài website khi ở trạng thái "Đang chạy" (Publish) và thời gian hiện tại nằm trong khoảng hiệu lực [Start Date, End Date].- Xử lý khi Hết hạn: … hệ thống tự động chuyển hướng (301 Redirect) về đường dẫn đã được cấu hình tại trường "Redirect khi hết hạn" (mặc định là trang chủ / nếu để trống)."

**Source Location:** `DOC-v1.4-18 §III.1.b · BR02` + `§III.1.c · STT5 (4 Case tổ hợp ngày)`

**Analyst Note:** 4 case tổ hợp trống/điền ngày được PRD đặc tả tường minh → mỗi case 1 SC (081–084). Lưu ý mâu thuẫn nhỏ trong PRD: Case 2 nói "chưa đến Ngày bắt đầu → hiển thị trạng thái Tạm ẩn", trong khi BR11 định nghĩa "Tạm ẩn" là do người vận hành chủ động tắt — cùng nhãn trạng thái cho 2 nguyên nhân khác nhau (`C-CMSLDP-03`).

#### REQ-LDP-014 — Màu nền toàn trang (BR07)

**Source Quote:**
> "Màu nền toàn trang (Page Background):- Hệ thống hỗ trợ cấu hình Màu nền toàn trang áp dụng cho phần thân (Body) của Landing Page, không bao gồm và không ảnh hưởng đến Header và Footer.- Nếu bỏ trống thì tự lấy màu mặc định #FFFFF"

**Source Location:** `DOC-v1.4-18 §III.1.b · BR07`

**Analyst Note:** Chỉ áp Body, không đụng Header/Footer — điểm cần verify riêng khi vibe-test. Phân biệt rõ với "Nền section" (REQ-LDP-025) là cấu hình cấp section. Giá trị mặc định trong PRD viết thiếu ký tự ("#FFFFF") — hiểu là #FFFFFF.

#### REQ-LDP-015 — SEO: Meta Title/Description, OG Image, preview realtime (BR03/BR05)

**Source Quote:**
> "Xem trước Snippet SEO thời gian thực (Real-time SEO Preview): Hộp mockup Xem trước kết quả tìm kiếm Google (SEO Snippet Mockup) phải tự động đồng bộ hóa thời gian thực (Real-time sync) khi người dùng thay đổi giá trị tại các trường: URL Slug, Meta Title và Meta Description." + "Tải ảnh chia sẻ OG Image: "Upload" để tải lên tệp ảnh định dạng (JPEG, PNG, WEBP), dung lượng tối đa 2MB."

**Source Location:** `DOC-v1.4-18 §III.1.b · BR03 + BR05`

**Analyst Note:** BR03 chỉ đích danh 3 trường nguồn → SC-LDP-066 test đủ cả 3. Giới hạn 60/150-160 ký tự là **validate cứng** (C-CMS-008). BR05 nêu đủ 3 định dạng + 2MB → SC-LDP-089 test cả 3 nhánh (hợp lệ / sai định dạng / vượt dung lượng), lưu ý bao gồm cả **WEBP** (điểm từng bị bỏ sót ở bộ TC cũ).

#### REQ-LDP-016 — Validate & giới hạn ký tự mặc định

**Source Quote:** *(Implicit — no direct quote; rule do BA chốt qua chat 2026-07-31)*

**Source Location:** `Chat BA 2026-07-31 (C-CMS-014)` — PRD im lặng về maxlength của hầu hết trường text

**Analyst Note:** Rule toàn cục: "UI/URD có mô tả maxlength thì theo mô tả; không mô tả thì **textbox thường = 255**, **Rich Text Editor = 1000**". Riêng LDP, BR04 nói rõ Rich Text **không giới hạn ký tự** → khi tài liệu đã mô tả tường minh thì rule mặc định KHÔNG áp dụng (xem REQ-LDP-030). Vì vậy SC-LDP-202 được viết để bắt đúng lỗi "áp nhầm 255 cho editor".

#### REQ-LDP-017 — Trang tùy chỉnh: thư viện section & builder kéo thả

**Source Quote:**
> "Bước 6.1: List component ở góc trái nhấn "+" hoặc kéo thả vào khung bên phải để hình thành 1 section mới Bước 6.2: Sắp xếp thứ tự các component hoặc chỉnh sửa/xóa component … Lưu ý: cho tạo trùng các section"

**Source Location:** `DOC-v1.4-18 §III.1.a · Trường hợp 1 · Bước 6.1–6.3`

**Analyst Note:** Đây là nhóm user yêu cầu tách riêng ("chọn, xóa, bật tắt, btn edit điều hướng"). Lưu ý "cho tạo trùng các section" là rule tường minh → SC-LDP-098 test dương tính (được phép trùng), KHÔNG viết TC kỳ vọng chặn trùng. Nút **Xóa section chỉ có ở Trang tùy chỉnh** (demo) — khác template có sẵn (SC-LDP-112).

#### REQ-LDP-018 — Template có sẵn: cấu trúc cố định & thao tác chung

**Source Quote:**
> "Trường hợp 2: Chọn các template có sẵn Bước 7.1: Người dùng nhấn tiếp tục và tự điều chỉnh thông tin section (sắp xếp vị trí, chỉnh sửa nội dung trong section). Bước 7.2: Người dùng nhấn nút "Hoàn thành"."

**Source Location:** `DOC-v1.4-18 §III.1.a · Trường hợp 2`

**Analyst Note:** Template cho phép **sắp xếp lại vị trí** và sửa nội dung, nhưng KHÔNG cho thêm/xóa section (suy ra từ "section cố định theo template" + demo không render nút Xóa). Đổi template giữa chừng (SC-LDP-116) là case rủi ro mất dữ liệu section đã cấu hình.

#### REQ-LDP-019 — Cấu trúc & field-set template LDP Camera AI (8 section)

**Source Quote:**
> "### 1. Template: LDP Camera AI (8 Sections) Mục tiêu: Giới thiệu và thúc đẩy đăng ký/chọn mua thiết bị FPT Camera AI cùng các gói lưu trữ Cloud đi kèm."

**Source Location:** `DOC-v1.4-18 §VI.B.1 · bảng STT 1–8`

**Analyst Note:** 8 section, số section khớp mọi nguồn (không tranh cãi). Field list verbatim từng section xem bảng **Field inventory 49 section-instance** trong `test_data_catalog.md` — bắt buộc đối chiếu bằng bảng đó, KHÔNG đọc lại PRD khi chạy TC (rủi ro sót field do PRD gộp nhiều field trong 1 ô bảng).

#### REQ-LDP-020 — Cấu trúc & field-set template LDP Campaign Wi-Fi 7 (10 section)

**Source Quote:**
> "| 6 | Info - Công nghệ nổi bật | info-compare | - Tiêu đề H1- Cấu hình 6 đặc tính: Tiêu đề, Mô tả ngắn- CTA — Text - CTA — URL- Màu nền, Ảnh bg.- Tên section |"

**Source Location:** `DOC-v1.4-18 §VI.B.2 · bảng STT 1–10`

**Analyst Note:** Thân bài liệt kê **10 section** trong khi tiêu đề PRD vẫn ghi "(9 Sections)" — BA đã xác nhận **thân bài đúng, tiêu đề bị lag** (C-CMS-017 RESOLVED). `info-compare` là section thật mới thêm. Đối chiếu chéo: mảng section trong demo `DOC-v1.4-20` cũng đúng 10 mục → 2 nguồn độc lập khớp nhau.

#### REQ-LDP-021 — Cấu trúc & field-set template LDP Internet (11 section)

**Source Quote:**
> "| 6 | Khối Card gói cước tiêu chuẩn (SA) | products-sa | Khối card gói cước hiển thị được lấy data từ PDH (giới hạn 100 gói)… Tên gói, (trường này không cho chỉnh sửa disable)…"

**Source Location:** `DOC-v1.4-18 §VI.B.3 · bảng STT 1–11`

**Analyst Note:** Thân bài **11 section** (tiêu đề ghi "10 Sections" — cùng lỗi lag như Wi-Fi 7, BA đã chốt). `products-sa` là section thật mới thêm, khác `products-inet` ở chỗ KHÔNG có Tốc độ Download/Upload và Icon tốc độ → SC-LDP-145 assert đúng điểm khác biệt này. **Rủi ro kỹ thuật:** template này có 2 section cùng lấy dữ liệu PDH và đều có Tab riêng (`products-inet` STT4 + `products-sa` STT6) — khả năng dùng chung state/tab-index (`RISK-CMSLDP-06`).

#### REQ-LDP-022 — Cấu trúc & field-set template LDP SA - FPT Play (9 section)

**Source Quote:**
> "| 5 | Products - Bảng giá gói cước | pricing-sa | … - Giá trị tương ứng theo từng tiêu chí so sánh (data động load từ danh sách tiêu chí ở trên, khi ở trên xóa thì bên dưới thông tin gói cước cũng xóa)…"

**Source Location:** `DOC-v1.4-18 §VI.B.4 · bảng STT 1–9`

**Analyst Note:** `pricing-sa` là section phức tạp nhất toàn module: tiêu chí động 2 kiểu (Text / Yes-No) + ràng buộc xóa tiêu chí kéo theo xóa data trong từng gói + kéo thả thứ tự → tách riêng SC-LDP-200 cho hành vi này thay vì gộp vào SC field-completeness.

#### REQ-LDP-023 — Cấu trúc & field-set template LDP Thu Lead (11 section)

**Source Quote:**
> "| 4 | Compare - So sánh | compare-lead | … Lưu ý:- Cố định 6 cột (không thêm cột)- Cho chỉnh sửa text cột/hàng…"

**Source Location:** `DOC-v1.4-18 §VI.B.5 · bảng STT 1–11`

**Analyst Note:** Ràng buộc "cố định 6 cột, không thêm cột" là rule âm tính rõ ràng → SC-LDP-165 phải verify cả việc KHÔNG cho thêm cột. Section `pricing-lead` có toggle Bật/tắt location (1 trong 4 vị trí theo PRD).

#### REQ-LDP-024 — Màn "Sửa nội dung section": khung chung & lưu phạm vi section

**Source Quote:**
> "| Lưu section | Màn hình sửa section có nút "Lưu section" và "Hủy". Nội dung thay đổi được lưu ở phạm vi section. |"

**Source Location:** `DOC-v1.4-16 §5 "Thông báo và hành vi quan sát được" · bảng`

**Analyst Note:** Mọi section dùng chung khung này: header + Tên section + (tùy loại) toggle Vị trí + nhóm Nền section + phần field riêng theo loại. Lưu ở phạm vi section (không phải lưu cả trang) → cần test riêng nhánh Hủy để chắc chắn không ghi đè.

#### REQ-LDP-025 — Nền riêng theo section (Màu nền + Ảnh nền)

**Source Quote:**
> "| 1 | Nền section | Nhóm cấu hình | Tiêu đề nhóm, dùng để gom các trường bên dưới. | | 2 | Màu nền | Color picker / Text | … | | 3 | Ảnh nền | Text input / Upload | … |"

**Source Location:** `DOC-v1.4-16 §6.2 "Công nghệ nổi bật" · bảng · STT 1–3` (lặp lại ở ~19 vị trí xuyên 3 template)

**Analyst Note:** Khác hoàn toàn BR07 (màu nền TOÀN TRANG). PRD chỉ ghi rải rác "Màu nền, Ảnh bg" trong field list từng section; URD gom thành nhóm "Nền section" tường minh → dùng URD làm nguồn đặt tên nhóm. Test focus: đổi nền section KHÔNG được ảnh hưởng nền trang/section khác.

#### REQ-LDP-026 — Hero Banner & responsive ảnh Desktop/Mobile (BR06)

**Source Quote:**
> "Riêng đối với các Banner lớn (như Hero Banner), hệ thống hỗ trợ trường tải lên ảnh riêng cho Mobile (Ảnh nền Mobile) để tránh bị méo hoặc mất chi tiết chữ- Trường hợp hero banner chỉ cần upload Destop cũng sẽ tự động responsive cho mobile (có thể linh hoạt upload Destop&Mobile)"

**Source Location:** `DOC-v1.4-18 §III.1.b · BR06`

**Analyst Note:** Rule tường minh cho phép upload chỉ Desktop → SC-LDP-184 verify fallback tự responsive, KHÔNG được viết TC kỳ vọng "bắt buộc upload cả 2 ảnh". Spec kích thước ảnh Hero KHÁC nhau theo template (1920×800 Camera/Wi-Fi7, 1920×600 Internet, 1920×1080 SA & Thu Lead) → đã tách vào SC field-completeness từng template.

#### REQ-LDP-027 — Countdown 2 chế độ (Case 1 dính Hero / Case 2 độc lập)

**Source Quote:**
> "Khối đồng hồ đếm ngược. Hỗ trợ 2 chế độ hiển thị: Dính liền chân Hero Banner (Case 1) hoặc Dải countdown độc lập giữa trang (Case 2)." + "Có thể bật tắt countdown cũng có thể hiển thị 2 countdown 1 lúc (mặc định sẽ tắt section này đi)"

**Source Location:** `DOC-v1.4-18 §VI.A · bảng STT 6` + `§VI.B.2 · bảng STT 2 (Lưu ý)`

**Analyst Note:** 2 case có thể bật ĐỒNG THỜI (rule tường minh) → SC-LDP-187. Case 2 **mặc định tắt** → SC-LDP-186 phải verify pristine default state, KHÔNG suy từ bản ghi đã lưu (bài học BUG-005 module PROMO). Mã component chuẩn = `timer-camp-countdown` (C-CMS-004).

#### REQ-LDP-028 — Đồng bộ sản phẩm từ PDH, tab & field disable (BR08)

**Source Quote:**
> "Danh sách gói cước hiển thị đồng bộ từ PDH (không cho phép thêm gói cước trống thủ công, chỉ hỗ trợ đồng bộ dữ liệu sản phẩm từ PDH)… Lưu ý:- Khi từ 2 tab trở lên mới hiển thị cả 2 tab trên web, còn 1 tab thì sẽ không hiển thị lên web chỉ hiển thị các gói"

**Source Location:** `DOC-v1.4-18 §VI.B.2 · bảng STT 4` + `§III.1.b · BR08`

**Analyst Note:** 3 rule âm tính quan trọng: (a) không thêm gói trống thủ công; (b) "Tên gói"/"Tên combo" **disable**; (c) 1 tab thì ẩn thanh tab ngoài web. Giới hạn 100 gói/combo, 3 component gói cước tách biệt theo bố cục (BR08). Lưu ý mâu thuẫn nhỏ giữa 2 chỗ trong PRD về việc "Giá" của Internet có disable hay không (`C-CMSLDP-04`).

#### REQ-LDP-029 — Component dạng danh sách & giới hạn số lượng

**Source Quote:**
> "Khối hiển thị video dạng Grid (tối đa 10 video)." + "Khối slider nhận xét của khách hàng (tối đa 10 đánh giá)." + "Khối câu hỏi thường gặp dạng đóng/mở (tối đa 20 câu)… liên kết trực tiếp theo ID từ kho FAQ chung của hệ thống (không nhập text trực tiếp ngoài CMS)" + "Khối slider banner trượt (tối đa 12)."

**Source Location:** `DOC-v1.4-18 §VI.A · bảng STT 8, 9, 10, 14, 16`

**Analyst Note:** Nhóm giới hạn số lượng dùng chung cho mọi template → viết 1 lần ở Block "hành vi đặc thù theo loại" (SC-195..198), không lặp 49 lần. Ứng viên BVA rõ ràng (10/11, 20/21, 12/13, 100/101). FAQ có rule âm tính đặc biệt: KHÔNG cho nhập text tự do, chỉ chọn theo ID từ kho chung.

#### REQ-LDP-030 — Rich Text Editor & đặt Tên section (BR04/BR9/BR10)

**Source Quote:**
> "BR04 | Trình soạn thảo editor:- … hệ thống sẽ không áp dụng giới hạn số lượng ký tự nhập vào để đảm bảo tính linh hoạt khi cấu hình.." + "BR9 | Các ô nhập liệu đều sử dụng text editor để có thể tùy biến chỉnh sửa màu sắc, cỡ chữ,... của văn bản" + "BR10 | Tên section sẽ được điều chỉnh trực tiếp trong từng section."

**Source Location:** `DOC-v1.4-18 §III.1.b · BR04, BR9, BR10`

**Analyst Note:** BR04 là ngoại lệ tường minh của rule maxlength 255 (xem REQ-LDP-016). BR10 giải thích vì sao MỌI section trong demo đều có trường "Tên section" ở đầu form.

#### REQ-LDP-031 — Toggle "Bật/tắt location" trong section gói cước

**Source Quote:**
> "- Tên section- Bật/tắt location"

**Source Location:** `DOC-v1.4-18 §VI.B.2 STT4 · §VI.B.3 STT3, STT4 · §VI.B.5 STT3`

**Analyst Note:** PRD liệt kê field nhưng KHÔNG mô tả ý nghĩa/hành vi. BA đã chốt: **hiện chưa có tác động gì, chỉ cần verify lưu đúng trạng thái** (C-CMS-033) → SC-LDP-177 structural-only + verify pristine default. **Lưu ý lệch nguồn:** PRD nêu 4 vị trí (Wi-Fi7 Products · Internet Info-USP + Products · Thu Lead Pricing) trong khi demo gắn toggle cho `inet-products`, `camp-products`, `lead-pricing`, `lead-pkg-compare` (Thu Lead Compare thay vì Internet Info-USP) → `C-CMSLDP-05`, giữ theo PRD.

#### REQ-LDP-032 — Toggle Hiển thị / ẩn từng section

**Source Quote:**
> "Nhấn ✏ Sửa nội dung để chỉnh text/ảnh/link từng section. Toggle hiển thị để bật/tắt section trên trang." + "| Hiển thị | Một số section/CTA có switch "Hiển thị" để bật hoặc tắt. |"

**Source Location:** `DOC-v1.4-20 · renderLdpStep3()` + `DOC-v1.4-16 §5 · bảng`

**Analyst Note:** Khác Toggle bật/tắt CẢ TRANG ở màn danh sách (BR11) và khác checkbox bật Countdown. BA đã chốt cơ chế: **phải bấm Lưu/Hoàn thành mới áp dụng**, tắt mà không lưu + F5 sẽ mất (C-CMS-028) → SC-LDP-113 test đúng chiều này.

#### REQ-LDP-033 — Cấu hình Popup Form tư vấn chung

**Source Quote:**
> "Cấu hình Popup Form đăng ký tư vấn chung: Mã hiệu (ID): camp-form (Được thiết kế hiển thị dạng modal popup đè trên màn hình khi click các nút CTA trên trang trỏ liên kết về #register-form). Các trường thông tin cấu hình trong CMS: Tiêu đề trên Form (Headline)… Mô tả phụ (Subheadline)… Nút gửi (Submit text)… Đường dẫn chuyển hướng sau submit (Redirect URL)"

**Source Location:** `DOC-v1.4-18 §VI.B.2 (cuối mục) · tương tự §VI.B.3, §VI.B.4, §VI.B.5`

**Analyst Note:** Mỗi template có 1 popup form riêng, khác nhau ở phần cuối: Internet có thêm checkbox "Hiển thị Chọn dịch vụ" + danh sách dịch vụ đính kèm; các template khác dùng Redirect URL. Template Camera AI KHÔNG được PRD mô tả popup (demo vẫn có) → phạm vi test giữ mức cấu hình được + lưu được.

#### REQ-LDP-034 — Loại trang Custom HTML

**Source Quote:**
> "{ id: 'customhtml-code', name: 'Mã HTML tùy chỉnh', desc: 'Dán mã HTML, inline CSS và JS tùy chỉnh trực tiếp vào trang', type: 'Code' … }"

**Source Location:** `DOC-v1.4-20 · LDP_SECTION_DATA() · dòng ~2931`

**Analyst Note:** PRD §II mô tả LDP "theo 5 LDP template mẫu **hoặc HTML tùy biến**" nhưng KHÔNG đặc tả chi tiết. Giá trị "Custom HTML" đã được BA xác nhận có trong dropdown filter (C-CMS-016) → loại trang này tồn tại thật. Phạm vi test giữ ở mức cơ bản (nhập/lưu/nhúng) vì thiếu đặc tả; **rủi ro bảo mật cao** (cho dán JS tùy ý) — xem `RISK-CMSLDP-07`.

#### REQ-LDP-035 — Lưu nháp / Hoàn thành & vòng đời trạng thái

**Source Quote:**
> "Bước 6.3: Sau khi chỉnh sửa hoàn tất nhấn "Lưu nháp" (lưu lại mà chưa pusblish ở trạng thái Draft) hoặc "Hoàn thành" (pushlish LDP)" + "Bước 8: Hệ thống ghi nhận, tạo đường dẫn route độc lập và lưu trữ thông tin chiến dịch."

**Source Location:** `DOC-v1.4-18 §III.1.a · Bước 6.3, Bước 8`

**Analyst Note:** Trạng thái sau Hoàn thành phụ thuộc thời gian hiệu lực (BR02/BR11) → 3 nhánh SC-212/213 + case Nháp→Đang chạy (SC-230, C-CMS-007). Thông báo "Đã lưu nháp – Landing Page đã được lưu nháp." lấy verbatim từ URD §5.

#### REQ-LDP-036 — Màn chỉnh sửa 2 bước & prefill dữ liệu

**Source Quote:**
> "Bước 2: Người dùng nhấn nút "+ Tạo LDP mới" hoặc chọn "Sửa" một chiến dịch LDP trên danh sách."

**Source Location:** `DOC-v1.4-18 §III.1.a · Bước 2` + `DOC-v1.4-20 · openLdpEditor()`

**Analyst Note:** PRD gộp chung tạo mới và chỉnh sửa vào 1 workflow, không tách case đặc thù. User yêu cầu "liệt kê các case đặc thù của chỉnh sửa, tránh trùng lặp như tạo" → Screen "Chỉnh sửa" chỉ giữ 16 SC KHÔNG lặp lại phần validate/field-set (đã cover ở Screen Tạo mới): khóa template, prefill, cập nhật lần sửa cuối, giữ trạng thái, self-exclusion URL, chuyển Nháp→Đang chạy, thoát không lưu.

#### REQ-LDP-037 — Cập nhật "Lần sửa cuối" & bảo toàn trạng thái khi sửa

**Source Quote:**
> "| 11 | Bảng danh sách | LẦN SỬA CUỐI | Table column | Hiển thị ngày sửa và người sửa. |"

**Source Location:** `DOC-v1.4-16 §10.1 · bảng · STT 11`

**Analyst Note:** Gap chủ động — PRD không nói rõ sửa xong thì trạng thái publish có bị reset không. Tiền lệ **BUG-003 module PROMO** (sửa 1 trường làm server ghi đè rỗng toàn bộ Cycles — silent data loss) khiến đây là điểm bắt buộc test (`RISK-CMSLDP-02`).

#### REQ-LDP-038 — Escape input & chống XSS/HTML injection

**Source Quote:** *(Implicit — no direct quote; PRD §IV ghi "Bảo mật: NA")*

**Source Location:** `DOC-v1.4-18 §IV "CÁC YÊU CẦU PHI CHỨC NĂNG"` — không đặc tả bảo mật

**Analyst Note:** Gap chủ động dựa trên tiền lệ thật của chính dự án: **BUG-001** (PROMO — Tag line/Nội dung ưu đãi không escape trước khi nhúng vào khối `<script>` → Stored XSS + **hỏng vĩnh viễn bản ghi**, không sửa lại được qua UI) và **BUG-006** (PTTT — Mô tả không HTML-attribute-encode → vỡ attribute, rò rỉ JSON nội bộ). LDP có rất nhiều trường text tự do + Rich Text + Custom HTML nên rủi ro cùng lớp là cao nhất toàn module (`RISK-CMSLDP-01`).

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| CMS_LDP | DOC-v1.4-18 §III.1.c + §VI.B | Tên chiến dịch, URL Slug (2 cấp), Mục tiêu trang, Thời gian hiệu lực, Redirect, Màu nền, Meta Title, Meta Description, OG Image | 9 | 14 | ✅ (255/256 · 60/61 · 160/161 · 2MB · 10/11 video · 20/21 FAQ · 100/101 gói · 12/13 banner) |
| CMS_LDP (section-level) | DOC-v1.4-18 §VI.B | 49 section-instance × field list riêng | 49 (bảng Field inventory) | — | ✅ (maxlength 255 áp chung cho field text section) |

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-CMSLDP-01 | REQ-LDP-006 | DOC-v1.4-20 vs DOC-v1.4-16 §10.6 | Drawer chi tiết khi click vào dòng: demo có, nhưng URD §10.6 ghi rõ "chỉ có hai action trên từng dòng là Sửa và Xóa" và không nhắc drawer; PRD im lặng hoàn toàn | Chưa hỏi — user liệt kê "click vào dòng hiển thị chi tiết" trong yêu cầu nhóm TC nên vẫn viết SC theo demo | 🟡 OPEN (non-blocking) | — | SC-LDP-036..040 (5 SC). Nếu BA xác nhận hệ thống thật không có drawer → DEPRECATE cả 5 SC |
| C-CMSLDP-02 | REQ-LDP-005, REQ-LDP-036 | DOC-v1.4-20 `openLdpEditor()` | Quy tắc "chỉnh sửa = 2 bước" thực chất là **khóa template khi bản ghi khác Nháp**; bản ghi Nháp vẫn đủ 3 bước. PRD/URD không mô tả điều này | Chưa hỏi — lấy theo demo vì đây là nguồn duy nhất giải thích được yêu cầu "chỉnh sửa gồm 2 bước" của user | 🟡 OPEN (non-blocking) | — | SC-LDP-033/034/217/218/219. Nếu BA nói mọi bản ghi (kể cả Nháp) đều 2 bước → sửa SC-LDP-034/218 |
| C-CMSLDP-03 | REQ-LDP-013, REQ-LDP-004 | DOC-v1.4-18 §III.1.c STT5 Case 2 vs §III.1.b BR11 | Nhãn "Tạm ẩn" được dùng cho 2 nguyên nhân khác nhau: (a) chưa tới Ngày bắt đầu (tự động, Case 2) và (b) người vận hành chủ động tắt toggle (BR11). Không rõ danh sách có phân biệt 2 case này không (badge/tooltip) | Chưa hỏi | 🟡 OPEN (non-blocking) | — | SC-LDP-082, SC-LDP-212. Ảnh hưởng cách viết Expected: hiện chỉ assert nhãn "Tạm ẩn", chưa assert lý do |
| C-CMSLDP-04 | REQ-LDP-028 | DOC-v1.4-18 §VI.B.3 STT4 vs §VI.A STT3 | Section `products-inet` của template Internet: §VI.B.3 ghi "Tên gói, Giá (VNĐ/tháng) (những trường này không cho chỉnh sửa)" — gộp cả Giá vào nhóm disable; nhưng bảng §VI.A và các template khác ghi rõ "Giá (VNĐ/tháng) — Cho chỉnh" | Chưa hỏi — SC-LDP-143 viết theo bảng chi tiết §VI.B.3 (ghi rõ cả 2 khả năng khi test) | 🟡 OPEN (non-blocking) | — | SC-LDP-143. Cần chốt trước khi viết Expected cứng cho field Giá của template Internet |
| C-CMSLDP-05 | REQ-LDP-031 | DOC-v1.4-18 (4 vị trí) vs DOC-v1.4-20 `LDP_LOCATION_TOGGLE_IDS()` | Danh sách section có toggle "Bật/tắt location" lệch nhau: PRD = Wi-Fi7 Products · Internet Info-USP · Internet Products · Thu Lead Pricing; demo = Wi-Fi7 Products · Internet Products · Thu Lead Pricing · **Thu Lead Compare** | Chưa hỏi — giữ theo PRD (nguyên tắc không dùng demo tự sửa khi mâu thuẫn PRD) | 🟡 OPEN (non-blocking) | — | SC-LDP-176. Ảnh hưởng danh sách section cần verify có/không có toggle |
| C-CMS-021 | REQ-LDP-012 | Gap chủ động (kế thừa từ bộ cũ) | Sửa LDP đã publish và ĐỔI URL Route → URL cũ (đã index/chia sẻ) sẽ 301 redirect sang URL mới hay chết 404? PRD không mô tả | Chưa hỏi (carry-over, vẫn OPEN từ 2026-07-23) | 🟡 OPEN (non-blocking) | — | SC-LDP-228 — Expected ghi "ghi nhận hành vi thực tế + đối chiếu BA", KHÔNG assert cứng |
| C-CMS-022 | REQ-LDP-021 | DOC-v1.4-08 (ảnh publish, file cũ) | LDP Internet: bản WEB hiển thị tiêu đề section review đúng, bản MOBILE cùng trang lại hiển thị verbatim tiêu đề của template Campaign Wi-Fi 7 | Chưa hỏi (carry-over, vẫn OPEN) | 🟡 OPEN (non-blocking) | — | Nhắc khi vibe-test `reviews-lead` của Internet trên mobile; hiện KHÔNG có SC riêng (ngoài scope 3 màn hình admin lần này) |
| C-CMS-006 | REQ-LDP-012 | DOC-v1.4-18 BR01 | Unique URL Check: "hệ thống kiểm tra" hay "quy trình thủ công"? | ✅ Hệ thống **CHẶN lưu + báo lỗi**; nội dung message BA cấp sau | ✅ RESOLVED (cơ chế) | 2026-07-20 | SC-LDP-079/227 — assert chặn lưu, chưa assert nội dung message |
| C-CMS-007 | REQ-LDP-035 | DOC-v1.4-18 BR11 | Luồng chuyển Nháp → Đang chạy chưa mô tả tường minh | ✅ Vào record Nháp → sửa → bấm **"Hoàn thành"** | ✅ RESOLVED | 2026-07-20 | SC-LDP-230 |
| C-CMS-008 | REQ-LDP-015 | DOC-v1.4-18 §III.1.c STT8/10 | Meta Title 60 / Meta Description 150-160 ký tự: validate cứng hay khuyến nghị SEO? | ✅ Validate **CỨNG** — chặn nhập vượt giới hạn | ✅ RESOLVED | 2026-07-20 | SC-LDP-087/088 |
| C-CMS-014 | REQ-LDP-016, REQ-LDP-030 | Gap chủ động | PRD im lặng về maxlength của hầu hết field text tự do | ✅ Rule toàn cục: textbox thường **255**, Rich Text Editor **1000**; nếu tài liệu đã mô tả rõ thì theo tài liệu (LDP: BR04 nói Rich Text KHÔNG giới hạn → giữ nguyên) | ✅ RESOLVED | 2026-07-31 | SC-LDP-072/074/077/201/202 |
| C-CMS-016 | REQ-LDP-002 | Dropdown filter Template | Dropdown có 6 hay 7 mục (có "Custom HTML" không)? | ✅ **7 mục**, có "Custom HTML" | ✅ RESOLVED | 2026-08-06 | SC-LDP-015 |
| C-CMS-017 | REQ-LDP-020, REQ-LDP-021 | DOC-v1.4-18 tiêu đề vs thân bài | Campaign Wi-Fi 7 và Internet: tiêu đề PRD ghi 9/10 sections nhưng thân bài liệt kê 10/11 | ✅ **Thân bài đúng** (content update thật), tiêu đề PRD bị lag | ✅ RESOLVED | 2026-08-06 | SC-LDP-128/139 chốt 10 và 11 section. Bằng chứng độc lập bổ sung: mảng section trong demo `DOC-v1.4-20` cũng đúng 10/11 |
| C-CMS-023 | REQ-LDP-029 | DOC-v1.4-18 §VI.B.2 STT5 | Nút nào trigger modal fullscreen bảng so sánh Wi-Fi 7? | ✅ PRD mới ghi tường minh: nhấn nút "FPT Wi-Fi 7 Vượt trội như thế nào?" | ✅ RESOLVED | 2026-08-06 | SC-LDP-199 |
| C-CMS-028 | REQ-LDP-032 | Gap từ video demo | Toggle Hiển thị từng section áp dụng ngay hay cần Lưu? | ✅ Cần bấm **Lưu/Hoàn thành** mới áp dụng; tắt không lưu + F5 sẽ mất | ✅ RESOLVED | 2026-08-06 | SC-LDP-102/113 |
| C-CMS-031 | REQ-LDP-020 | DOC-v1.4-18 §VI.B.2 STT8 | `reviews-lead` của Wi-Fi7 mất field "Tiêu đề video" so với bản cũ | ✅ Cố ý bỏ field này | ✅ RESOLVED | 2026-08-06 | SC-LDP-136 — field list KHÔNG có "Tiêu đề video" |
| C-CMS-033 | REQ-LDP-031 | DOC-v1.4-18 (4 vị trí) | Field "Bật/tắt location" không được mô tả ý nghĩa/hành vi | ✅ Hiện chưa có tác động gì, chỉ cần verify lưu đúng trạng thái | ✅ RESOLVED | 2026-08-06 | SC-LDP-177 (structural-only) |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-CMSLDP-01 — Drawer chi tiết: demo có, URD nói không

**Source Quote (ambiguous):**
> "Demo quan sát được chỉ có hai action trên từng dòng là Sửa và Xóa. Không quan sát thấy action Xem trước, Nhân bản hoặc Xuất bản trực tiếp trên màn hình danh sách."

**Source Location:** `DOC-v1.4-16 §10.6 "Quy tắc và giới hạn quan sát được" · gạch đầu dòng 5`

**Analyst Note:** URD chỉ liệt kê **action trên từng dòng** nên câu này không trực tiếp phủ nhận drawer (drawer mở bằng click vào dòng, không phải nút action) — nhưng URD cũng không hề mô tả drawer dù có mục riêng cho popup Xóa/Tắt. Trong khi đó mã demo có hàm `openLdpDetailDrawer()` đầy đủ 6 dòng thông tin + nút Chỉnh sửa. Đề xuất: giữ 5 SC, đánh dấu rõ nguồn = demo, xác nhận với BA khi có môi trường STG thật. Không chặn generate-tc.

#### C-CMSLDP-02 — "Chỉnh sửa 2 bước" thực chất là khóa template theo trạng thái

**Source Quote (ambiguous):**
> "Bước 2: Người dùng nhấn nút "+ Tạo LDP mới" hoặc chọn "Sửa" một chiến dịch LDP trên danh sách. Bước 3: Hệ thống hiển thị list danh sách LDP. Bước 4: Người dùng chọn 1 trong các template có sẵn…"

**Source Location:** `DOC-v1.4-18 §III.1.a · Bước 2–4`

**Analyst Note:** PRD mô tả workflow gộp chung tạo/sửa và vẫn để bước chọn template sau khi nhấn "Sửa" — tức đọc theo PRD thì sửa cũng có 3 bước, mâu thuẫn với yêu cầu "chỉnh sửa gồm 2 bước" của user. Demo giải thích được cả hai: bản ghi Nháp → 3 bước (khớp PRD), bản ghi đã publish → 2 bước (khớp user). Đã chọn cách hiểu của demo vì bao trùm cả 2 phát biểu. Cần BA xác nhận để chốt Expected của SC-LDP-034/218.

#### C-CMSLDP-04 — Field "Giá" của template Internet: disable hay cho chỉnh?

**Source Quote (ambiguous):**
> "Mỗi gói gồm: Ảnh banner gói, Tên gói, Giá (VNĐ/tháng) (những trường này không cho chỉnh sửa), Tốc độ Download, Tốc độ Upload, Icon tốc độ, Tính năng (textarea), CTA phụ (text/URL), CTA chính (text/URL), Hỗ trợ thêm/xóa gói"

**Source Location:** `DOC-v1.4-18 §VI.B.3 "Template: LDP Internet" · bảng · STT 4`

**Analyst Note:** Cụm "(những trường này không cho chỉnh sửa)" đặt sau 3 field (Ảnh banner, Tên gói, Giá) — số nhiều "những trường" hàm ý ≥2 field bị disable. Nhưng bảng con "Các trường thông tin trong gói" ngay bên dưới CÙNG ô đó lại ghi "Ảnh banner gói, URL — Cho chỉnh · Tên gói — Disable field này · Giá (VNĐ/tháng) — Cho chỉnh". Hai phát biểu trong cùng 1 ô mâu thuẫn nhau. Đề xuất: tin bảng con chi tiết (chỉ "Tên gói" disable) vì nhất quán với 4 template còn lại; cần BA xác nhận trước khi assert cứng.

## 7. Automation Context (nếu có)
- **Framework:** chưa áp dụng cho module CMS_LDP (dự án ecp hiện là Manual testing — xem CLAUDE.md §Test Plan v1.0 "Approach: Manual toàn bộ")
- **POM path:** —
- **Naming convention:** — (nếu automate sau này: locator ưu tiên `aria-label` "Sửa"/"Xóa" trên dòng, mã section dùng `banner-cam-hero`, `timer-camp-countdown`, `products-inet`, `products-sa`, `combo-cam`, `faq-cam`, `sticky-cam`, … theo PRD §VI)

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.4/cms_ldp/requirement_traceability.md` | Ma trận truy vết 38 REQ ↔ DOC ↔ 232 SC |
| Test Scenario Map | `02_analyze-requirements/v1.4/cms_ldp/test_scenario_map.md` | Block Definitions (3 Screen × 26 Block) + 232 SC chi tiết Given/When/Then |
| Test Data Catalog | `02_analyze-requirements/v1.4/cms_ldp/test_data_catalog.md` | Dữ liệu valid/invalid/boundary + **Field inventory 49 section-instance** |
| Risk Assessment | `02_analyze-requirements/v1.4/cms_ldp/risk_assessment.md` | Đánh giá rủi ro + test focus |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.4-18 + DOC-v1.4-16 + DOC-v1.4-20 | 2026-08-07 | 232 | `fragments/TC-CMS_LDP-v1.4.xlsx` (sheet `Cms_LDP`, Mã CN `TC_01`) | High:102, Medium:98, Low:32 | standard | N/A | 🟡 89/100 CONDITIONAL (2026-08-07, Agent mode) |

> **Mapping SC↔TC:** 1-1 tuyệt đối — `SC-LDP-001..232` ↔ `TC_01.1..TC_01.232` theo đúng thứ tự dòng. Template ISC không có cột SC ID nên mỗi TC ghi `SC-LDP-xxx` ở đầu cột Remark (AP) để truy vết ngược.
> Cấu trúc sheet: 3 Screen-label + 26 Block-label (29 dòng nhãn) bám đúng `test_scenario_map.md`.
> **Chưa consolidate vào TC-MASTER v1.4** — sheet `Cms_LDP` hiện tại trong TC-MASTER vẫn là 259 TC của bộ LDP cũ (STALE).
