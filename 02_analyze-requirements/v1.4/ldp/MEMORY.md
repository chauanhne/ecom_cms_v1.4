# MEMORY — Analyze Requirements Output — v1.4 (module LDP — Landing Page)

> Cập nhật lần cuối: 2026-08-03 (2) — `/health-check` run #4 fix drift: §3 Module Summary sửa lại đúng **47 REQ / 242 SC** (P1:114/P2:110/P3:18), trước đó ghi thiếu 1 đơn vị (46/241) do SC-LDP-239 chưa từng được cộng vào dòng tổng từ đợt update 2026-07-31. — **2026-08-03 (1)** — `/analyze-requirements --update` (DOC-v1.4-16, URD "3 Templates FPT CMS + Bổ sung Màn hình Danh sách") — +1 REQ (REQ-LDP-047) + 3 SC mới (SC-LDP-240/241/242), phần lớn còn lại CORROBORATE Block Definitions đã có. Chi tiết §2/§3/§4.1/§6 bên dưới.

> Tạo bởi: skill analyze-requirements (DELTA mode). **Tách từ `../MEMORY.md` (v1.4 root, CMS gộp 4 module LDP/TAG/USER/RBAC) — 2026-07-30**, theo yêu cầu user tách CMS thành folder module riêng, đối xứng `../phonggiaodich/`. Lịch sử phân tích đầy đủ theo mốc thời gian (2026-07-20 → 2026-07-27) trước khi tách: xem `../MEMORY.md` (giữ lại làm index CMS + Document Registry dùng chung + TC Generation Log của workbook chung `TC-MASTER-v1.4.xlsx`).

## 0. Version Context
- **Version:** v1.4
- **Subsystem:** CMS (Content Management System) — xem `../MEMORY.md` cho bối cảnh đầy đủ 4 module.

## 1. Project Overview
- **Dự án:** ecp — FPT Telecom. **Module LDP (Landing Page):** xây trang chiến dịch marketing độc lập theo 5 template chuẩn (Camera AI/Campaign Wi-Fi 7/Internet/SA-FPT Play/Thu Lead) hoặc component tùy biến; quản lý URL Route, trạng thái hiệu lực, SEO, danh sách/xóa/xem chi tiết, và hiển thị nội dung trên kênh khách hàng thật (3 template đã có ảnh publish thật: Camera AI/Campaign/Internet).
- **Môi trường:** STG — route/menu riêng cho CMS admin CHƯA xác nhận (RISK-CMS-12, xem `risk_assessment.md`).
- Bối cảnh đầy đủ subsystem CMS (4 module): xem `../MEMORY.md §1`.

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-01 | 00_input/v1.4/URD_CMS_v1.4.pdf | PRD (PDF, Microsoft Word gốc — 45 trang, mã hiệu nội bộ "PRD-CMS-01") | 2026-07-20 | Analyzed | LDP, TAG, USER, RBAC |
| DOC-v1.4-02 | 00_input/v1.4/URD_CMS_v1.4_update.docx | PRD (Word/Google-Docs export, cùng bản PRD-CMS-01, kèm 98 comment review Dev↔BA 2026-07-07..09) | 2026-07-20 (2) | **Verified — 0 delta nội dung** | LDP, TAG, USER, RBAC |
| DOC-v1.4-03 | 00_input/v1.4/`danh sach LDP.png` + `ds nguoi dung.png` + `then nguoi dung.png` + `chinh sua ng dung.png` + `phan quyen tinh nang.png` | 5 ảnh chụp UI thật (prototype HTML "FPT CMS Content Management") | 2026-07-20 (3) | Analyzed | LDP, USER, RBAC |
| DOC-v1.4-04 | `00_input/v1.4/FPT CMS Content Management/FPT CMS Content Management (1)/FPT CMS Admin.dc.html` (+ `design.md` + `CLAUDE.md` cùng thư mục) | Design prototype interactive đầy đủ (single-file HTML, React, 18 module/3 phân hệ) + tài liệu design system/UX rule đi kèm — nguồn của 5 ảnh DOC-v1.4-03 | 2026-07-22 (6) | Analyzed (chỉ phần liên quan LDP/TAG/USER/RBAC — user xác nhận KHÔNG mở rộng phân tích sang 14 module còn lại: Pages/Sections/Blocks/Menu/Banner/Popup/Tin tức-ngoài-Tag/FAQ + phân hệ Sản phẩm + Vai trò) | LDP, TAG, USER, RBAC |
| DOC-v1.4-05 | `00_input/v1.4/Screenshot From 2026-07-23 08-32-35.png` … `08-37-28.png` (15 ảnh) | 15 ảnh chụp UI thật màn Landing Page (LDP): danh sách, detail drawer, dialog tắt/xóa, dropdown filter Trạng thái/Template, wizard 3 bước (Chọn Template/Thông tin trang/Nội dung sections), thư viện Section, cấu hình Popup Form, toast Xuất bản/Lưu nháp — cùng giao diện "FPT CMS Content Management" như DOC-v1.4-03/04 | 2026-07-23 (2) | Analyzed | LDP |
| DOC-v1.4-06 | `00_input/v1.4/LDP/Templates 1_ Camera/Landingpage_FPT Camera_WEB.png` + `..._MOBILE.png` + `Screenshot From 2026-07-23 09-33-12.png` (3 ảnh) | 3 ảnh chụp UI thật LDP **template Camera AI đã publish trên kênh khách hàng** (khác DOC-v1.4-03/05 vốn chụp màn ADMIN CMS): full-page web + full-page mobile của 1 LDP thật dùng template Camera AI, + 1 ảnh popup "Form thu Lead" đối chiếu web/mobile side-by-side | 2026-07-23 (3) | Analyzed | LDP |
| DOC-v1.4-07 | `00_input/v1.4/LDP/Templates 2_ Campaign_ Review✅ _ 04/Templates 2_ Campaign_ In progress... 🔵.png` + `Mobile.png` + `Pasted image.png` (3 ảnh) | 3 ảnh chụp UI thật LDP **template Campaign Wi-Fi 7 đã publish trên kênh khách hàng** (cùng loại nguồn với DOC-v1.4-06, khác template) — full-page web + full-page mobile của 1 LDP thật dùng template Campaign Wi-Fi 7, + 1 ảnh chụp modal "So sánh WiFi 7 vs WiFi 6/6E vs WiFi 5" (fullscreen, kèm annotation công cụ design) | 2026-07-23 (8) | Analyzed | LDP |
| DOC-v1.4-08 | `00_input/v1.4/LDP/Templates 3_ Internet_ Review✅_ 08/Templates 3_ Internet_ Review✅.png` + `Mobile.png` (2 ảnh) | 2 ảnh chụp UI thật LDP **template Internet đã publish trên kênh khách hàng** (cùng loại nguồn với DOC-v1.4-06/07, khác template) — full-page web + full-page mobile của 1 LDP thật dùng template Internet | 2026-07-23 (8) | Analyzed | LDP |
| DOC-v1.4-15 | `00_input/v1.4/CMS_LDP/Screencast From 2026-07-31 11-08-19.webm` | Video screencast 81s thao tác thật trên HTML demo màn Landing Page (LDP) admin CMS: toggle tắt/bật trạng thái (+ dialog xác nhận verbatim), xóa LDP (+ dialog xác nhận verbatim), wizard "Tạo LDP mới" — cả 2 nhánh (5 template có sẵn kèm badge số section + luồng "Trang tùy chỉnh" chọn section từ thư viện 17 section), toggle "Hiển thị" riêng từng section trong danh sách cấu trúc LDP, màn cấu hình Popup Form, Lưu nháp/Hoàn thành (xuất bản) | 2026-07-31 | Analyzed | LDP |
| DOC-v1.4-16 | `00_input/v1.4/CMS_LDP/URD_Landing_Page_3_Templates_FPT_CMS_Bo_sung_Man_hinh_Danh_sach.docx` | URD (docx, do QC khác soạn bằng cách quan sát trực tiếp demo HTML "FPT CMS Admin - Standalone.html" qua Playwright) — phạm vi 3/5 template (Camera AI/Campaign Wi-Fi 7/Internet, KHÔNG gồm SA-FPT Play/Thu Lead, §9 ghi rõ ngoài phạm vi), mô tả field-level chi tiết từng section (8+9+10 section) + **§10 "Bổ sung" hoàn toàn mới**: màn Danh sách LDP đầy đủ (8 cột, 2 dropdown filter, search, phân trang, 2 popup xác nhận Xóa/Tắt verbatim, dữ liệu mẫu 4 dòng, quy tắc HIỂN THỊ theo trạng thái) | 2026-08-03 | Analyzed | LDP |

> Diễn giải chi tiết từng DOC (đặc điểm, phát hiện, corroborate/conflict) — xem `../MEMORY.md §2` (bản gộp CMS, giữ nguyên làm lịch sử tham chiếu).

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| LDP | DOC-v1.4-01 + DOC-v1.4-03 + DOC-v1.4-05 + DOC-v1.4-06 + DOC-v1.4-07 + DOC-v1.4-08 + DOC-v1.4-16 | 47 | 242 | 241 | 1 | — | 0 | 114 | 110 | 18 | **Critical** (XSS render ra site khách hàng thật) |

> **✅ Drift đã fix (2026-08-03, `/health-check` run #4 → fix theo yêu cầu user):** bảng trên trước đây ghi 46 REQ/241 SC (P1:114/P2:109/P3:18) — thiếu 1 đơn vị so với ground-truth vì baseline dùng trước lần update DOC-v1.4-16 thực ra đã là 239 SC (không phải 238 như bảng cũ ghi, do SC-LDP-239/P2 — thêm ở đợt update 2026-07-31 DOC-v1.4-15 — chưa từng được cộng vào dòng tổng này). Đã đối chiếu trực tiếp `test_scenario_map.md` (242 dòng SC-LDP, ID liên tục SC-LDP-001..242, 0 gap/trùng) + `requirement_traceability.md` (242/242, 47 REQ, đã đúng từ trước) → sửa lại đúng **47 REQ / 242 SC**, P2 109→**110** (bù SC-LDP-239).

## 4. Scenario Index
> Xem `test_scenario_map.md` (cùng folder) cho danh sách đầy đủ Given/When/Then.

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-LDP-001 — Workflow tạo mới/sửa LDP (2 nhánh: component tùy biến / template có sẵn)
**Source Quote:**
> "Bước 4: Người dùng chọn 1 trong các template có sẵn hoặc "Bắt đầu tạo" 1 LDP mới dựa vào các component dùng chung... Trường hợp 1: Bắt đầu tạo 1 LDP dựa vào các component dùng chung... Trường hợp 2: Chọn các template có sẵn... Bước 8: Hệ thống ghi nhận, tạo đường dẫn route độc lập và lưu trữ thông tin chiến dịch."

**Source Location:** `DOC-v1.4-01 §III.1.a "Workflow & Diễn giải các bước thực hiện", page 4-5`
**Analyst Note:** 8 bước tổng quát + 2 nhánh con (6.1-6.3 tự dựng / 7.1-7.2 từ template). Full quote xem `test_scenario_map.md` SC-LDP-001/002/003. **2026-07-23 (7):** PRD chỉ nói chung chung "chọn Sửa" cho nhánh Edit (Bước 2), không mô tả chi tiết hành vi preload — SC-LDP-003 đã cụ thể hóa Expected Result theo từng loại field (không phát sinh SC mới, cùng REQ này).

#### REQ-LDP-002 — BR01 Cấu trúc & tính duy nhất URL Route
**Source Quote:**
> "Landing Page hỗ trợ cấu trúc URL 1 cấp hoặc 2,3 cấp sau tên miền fpt.vn/... Khi lưu, hệ thống tự động chuẩn hóa đường dẫn... Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu. Việc đảm bảo đường dẫn (level 3) không bị trùng lặp là quy trình kiểm tra thủ công."

**Source Location:** `DOC-v1.4-01 §III.1.b BR01, page 5`
**Analyst Note:** 2 câu hơi mâu thuẫn mức tự động hóa unique check → C-CMS-006. Full quote `test_scenario_map.md` SC-LDP-004..007. **2026-07-23 (7):** PRD không nói rõ Unique URL Check có tự loại trừ chính bản ghi đang Sửa hay không (gap Edit-specific) → **+SC-LDP-129** (self-exclusion khi Sửa không đổi URL); SC-LDP-007 Given làm rõ thêm "LDP KHÁC" để tách phạm vi 2 SC.

#### REQ-LDP-037 — Sửa LDP không được làm mất dữ liệu cấu hình khác / không tự đổi trạng thái (gap chủ động, mirror BUG-003)
**Source Quote:**
> không có trong PRD — gap chủ động. PRD (Workflow §III.1.a + BR11 §III.1.b) chỉ mô tả luồng Tạo mới và luồng Nháp→Đang chạy (C-CMS-007), không mô tả hành vi Lưu khi Sửa 1 LDP ĐÃ ở trạng thái "Đang chạy".

**Source Location:** `DOC-v1.4-01 — gap, không có §section cụ thể`
**Analyst Note:** REQ mới tạo theo yêu cầu user (2026-07-23 (7), rà soát case đặc thù Edit của Screen "Tạo/Sửa LDP" dùng chung Tạo/Sửa). Rủi ro cụ thể: LDP lưu nhiều section + field rời rạc trong 1 record (cấu trúc dữ liệu phức tạp tương tự PROMO Cycles) — cùng root-cause class với **BUG-003 (PROMO v1.3, Critical):** sửa 1 field nhỏ (Tag line) không đụng Gói tính cước/Chu kỳ → server âm thầm ghi đè `Cycles` thành rỗng, silent data loss. LDP module chưa từng có SC test hành vi này khi Sửa → SC-LDP-130 (P1), gap chủ động, chưa có bằng chứng bug thật trên LDP nhưng đưa vào diện test phòng ngừa thay vì chờ phát hiện qua vibe-test.

#### REQ-LDP-003 — BR02 Quản lý Trạng thái Hiệu lực
**Source Quote:**
> "Ngày kết thúc (End Date) phải lớn hơn hoặc bằng ngày bắt đầu (Start Date)... LDP chỉ hiển thị ngoài website khi ở trạng thái "Đang chạy" (Publish) và thời gian hiện tại nằm trong khoảng hiệu lực... hệ thống tự động chuyển hướng (301 Redirect) về đường dẫn đã được cấu hình tại trường "Redirect khi hết hạn"."

**Source Location:** `DOC-v1.4-01 §III.1.b BR02, page 6`
**Analyst Note:** Full quote `test_scenario_map.md` SC-LDP-008..010.

#### REQ-LDP-004 — BR03 SEO Snippet Preview real-time
**Source Quote:**
> "Hộp mockup Xem trước kết quả tìm kiếm Google (SEO Snippet Mockup) phải tự động đồng bộ hóa thời gian thực (Real-time sync) các giá trị tại các trường: URL, Meta Title và Meta Description."

**Source Location:** `DOC-v1.4-01 §III.1.b BR03, page 6`
**Analyst Note:** SC-LDP-011.

#### REQ-LDP-005 — BR04 Rich Text Editor không giới hạn ký tự
**Source Quote:**
> "Đối với các trường sử dụng Trình soạn thảo văn bản định dạng (Rich Text Editor / WYSIWYG)... hệ thống sẽ không áp dụng giới hạn số lượng ký tự nhập vào để đảm bảo tính linh hoạt khi cấu hình."

**Source Location:** `DOC-v1.4-01 §III.1.b BR04, page 6`
**Analyst Note:** SC-LDP-012.

#### REQ-LDP-006 — BR05 Upload OG Image (JPEG/PNG/WEBP ≤2MB)
**Source Quote:**
> "Tải ảnh chia sẻ OG Image: "Upload" để tải lên tệp ảnh định dạng (JPEG, PNG, WEBP), dung lượng tối đa 2MB. Khuyến nghị kích thước chuẩn hiển thị mạng xã hội là 1200×630px."

**Source Location:** `DOC-v1.4-01 §III.1.b BR05, page 6`
**Analyst Note:** SC-LDP-013/014/015.

#### REQ-LDP-007 — BR06 Mobile Responsive
**Source Quote:**
> "Giao diện LDP khi hiển thị trên Mobile tự động chuyển đổi các phần bố cục dạng lưới (Grid) 3-4 cột sang dạng 1 cột (Single Column) hoặc dạng Slider cuộn ngang vuốt tay... Riêng đối với các Banner lớn... hệ thống hỗ trợ trường tải lên ảnh riêng cho Mobile... Trường hợp hero banner chỉ cần upload Destop cũng sẽ tự động responsive cho mobile."

**Source Location:** `DOC-v1.4-01 §III.1.b BR06, page 6`
**Analyst Note:** SC-LDP-016/017.

#### REQ-LDP-008 — BR07 Page Background
**Source Quote:**
> "Hệ thống hỗ trợ cấu hình Màu nền toàn trang áp dụng cho phần thân (Body)... không ảnh hưởng đến Header và Footer. Nếu bỏ trống thì tự lấy màu mặc định #FFFFFF"

**Source Location:** `DOC-v1.4-01 §III.1.b BR07, page 6`
**Analyst Note:** SC-LDP-018/019.

#### REQ-LDP-009 — BR08 Tách biệt 3 Component gói cước theo bố cục
**Source Quote:**
> "Danh sách 3 Component gói cước độc lập gồm: 1. Khối Card gói cước tiêu chuẩn (Internet)... 2. Khối Card combo thiết bị (dùng cho LDP Camera AI...) 3. Khối Card gói cước tiêu chuẩn (SA) (Giống internet nhưng không có download/upload, Icon tốc độ)"

**Source Location:** `DOC-v1.4-01 §III.1.b BR08, page 6-7`
**Analyst Note:** SC-LDP-020.

#### REQ-LDP-010 — BR09 Text editor mọi ô nhập liệu
**Source Quote:**
> "Các ô nhập liệu đều sử dụng text editor để có thể tùy biến chỉnh sửa màu sắc, cỡ chữ,... của văn bản"

**Source Location:** `DOC-v1.4-01 §III.1.b BR09, page 7`
**Analyst Note:** SC-LDP-021.

#### REQ-LDP-011 — BR10 Tên section chỉnh trực tiếp
**Source Quote:**
> "Tên section sẽ được điều chỉnh trực tiếp trong từng section."

**Source Location:** `DOC-v1.4-01 §III.1.b BR10, page 7`
**Analyst Note:** SC-LDP-022.

#### REQ-LDP-012 — BR11 Cấu trúc 4 trạng thái hoạt động
**Source Quote:**
> "Đang chạy: LDP ở trạng thái "Đang chạy" và thời gian nằm trong hiệu lực... Hết hạn: LDP ở trạng thái "Đang chạy" nhưng thời gian hiện tại nằm ngoài khoảng hiệu lực... Nháp: Khi khởi tạo LDP chọn lưu dưới dạng "Lưu nháp"... không có nút Toggle bật/tắt trên danh sách. Tạm ẩn: LDP bị tắt hoạt động chủ động bởi người vận hành..."

**Source Location:** `DOC-v1.4-01 §III.1.b BR11, page 7`
**Analyst Note:** Full quote (6 nhánh + 3 hành vi chuyển tiếp, "bật lại" tách 2 SC theo kết quả) xem `test_scenario_map.md` SC-LDP-023..028. Luồng Nháp→Đang chạy chưa mô tả tường minh → C-CMS-007.

**✅ SC-LDP-024 MODIFIED (2026-07-20 (3), DOC-v1.4-03 `danh sach LDP.png`):** Ảnh UI thật cho thấy dòng "Hết hạn" ở cột HIỂN THỊ cũng hiện "—" (không có Toggle) giống hệt "Nháp" — trong khi BR11 text chỉ nói rõ "Nháp ... không có nút Toggle", không nói rõ Hết hạn. Bổ sung expected result SC-LDP-024: ngoài "Trạng thái Hết hạn + không hiển thị website", còn phải verify KHÔNG có nút Toggle trên dòng đó.

**✅ Corroborated — enrichment (2026-07-23 (2), DOC-v1.4-05 `Screenshot From 2026-07-23 08-33-13.png` + `08-34-33.png`):** Ảnh UI thật cho thấy đúng nguyên văn dialog xác nhận khi tắt Toggle "Đang chạy"→"Tạm ẩn" mà BR11 chỉ mô tả chung chung ("Hiện popup thông báo xác nhận"): tiêu đề **"Tắt Landing Page?"**, nội dung **"Trang '[Tên trang]' sẽ bị tạm ẩn. Bạn có thể bật lại bất kỳ lúc nào."**, nút Hủy + Xác nhận; sau khi Xác nhận → toast **"Đã tắt — Landing Page '[Tên trang]' đã được tạm ẩn."**. Bổ sung nguyên văn này vào expected result SC-LDP-023 (không đổi ý nghĩa/kết quả, chỉ cụ thể hóa nội dung dialog — cùng cách xử lý đã áp dụng cho dialog Xóa ở REQ-LDP-029).

#### REQ-LDP-013 — Cho phép tạo trùng section
**Source Quote:**
> "Lưu ý: cho tạo trùng các section"

**Source Location:** `DOC-v1.4-01 §III.1.a Bước 6.2, page 5`
**Analyst Note:** SC-LDP-029.

#### REQ-LDP-014 — Field bắt buộc Screen Description (Tên chiến dịch/URL Slug ×2/Mục tiêu trang)
**Source Quote:**
> "1 | Tên chiến dịch | Y | Text..." · "2 | URL Slug (Subpath Prefix) | Y | Select..." · "3 | URL Slug (level 3) | Y | Text..." · "4 | Mục tiêu trang | Y | Text..."

**Source Location:** `DOC-v1.4-01 §III.1.c STT1-4, page 8`
**Analyst Note:** SC-LDP-030..033 (4 field tách riêng, 2026-07-21 — trước đây gộp 1 SC-LDP-028, vi phạm 1-SC-1-objective).

#### REQ-LDP-015 — 4 Case logic Thời gian hiệu lực
**Source Quote:**
> "Case 1: Để trống cả... → luôn chạy... Case 2: Điền đầy đủ cả... (Độ ưu tiên kiểm tra cao nhất)... Case 3: Chỉ điền [Ngày bắt đầu]... chạy liên tục... không bao giờ hết hạn... Case 4: Để trống [Ngày bắt đầu], chỉ điền [Ngày kết thúc] → chạy ngay lập tức khi được Xuất bản và tự động dừng/hết hạn."

**Source Location:** `DOC-v1.4-01 §III.1.c STT5, page 8-9`
**Analyst Note:** Full quote `test_scenario_map.md` SC-LDP-034..037.

#### REQ-LDP-016 — Redirect khi hết hạn (default "/")
**Source Quote:**
> "Đường dẫn URL chuyển hướng tự động khi truy cập LDP đã quá thời gian hiệu lực (Defalut chuyển hướng về trang chủ "/")."

**Source Location:** `DOC-v1.4-01 §III.1.c STT6, page 9`
**Analyst Note:** SC-LDP-038. "Defalut" = typo.

#### REQ-LDP-017 — Meta Title (60 ký tự) / Meta Description (150-160 ký tự) giới hạn
**Source Quote:**
> "Meta Title... (giới hạn 60 kí tự)." · "Meta Description... (giới hạn 150-160 kí tự)."

**Source Location:** `DOC-v1.4-01 §III.1.c STT8/STT10, page 9-10`
**Analyst Note:** SC-LDP-039/040. Chưa rõ cứng/mềm → C-CMS-008.

#### REQ-LDP-018..022 — 5 Template chuẩn (Camera AI/Campaign Wi-Fi 7/Internet/SA-FPT Play/Thu Lead)
**Source Quote:**
> "1. Template: LDP Camera AI (8 Sections)" · "2. Template: LDP Campaign Wi-Fi 7 (9 Sections)" · "3. Template: LDP Internet (10 Sections)" · "4. Template: LDP SA - FPT Play (9 Sections)" · "5. Template: LDP Thu Lead (11 Sections)"

**Source Location:** `DOC-v1.4-01 §VI.B.1-5, page 25-45`
**Analyst Note:** SC-LDP-041..045. Chi tiết mã Section từng template: `test_data_catalog.md` bảng "5 LDP Template". C-CMS-005 (component riêng-template không trong thư viện chung). **Bổ sung 2026-08-03 (DOC-v1.4-16):** nguồn thứ 2 độc lập đếm trực tiếp số section trong nội dung/editor (không phải badge wizard) — Internet = 10 khớp PRD, củng cố C-CMS-017 (xem §6).

#### REQ-LDP-023 — Component Card gói cước (Internet/SA): disable Tên gói, giới hạn 100 gói, ẩn tab khi n=1
**Source Quote:**
> "Khối card gói cước hiển thị được lấy data từ PDH (giới hạn 100 gói)... - Tên gói, (trường này không cho chỉnh sửa disable)... Lưu ý: - Khi từ 2 tab trở lên mới hiển thị cả 2 tab trên web, còn 1 tab thì sẽ không hiển thị lên web chỉ hiển thị các gói"

**Source Location:** `DOC-v1.4-01 §VI.A STT3/4, page 18-20`
**Analyst Note:** SC-LDP-046..048.

#### REQ-LDP-024 — Component Combo thiết bị Camera: đồng bộ 100% PDH, cấm thêm thủ công
**Source Quote:**
> "Danh sách Combo sản phẩm hiển thị đồng bộ từ PDH (không cho phép thêm gói/combo trống thủ công, chỉ hỗ trợ đồng bộ dữ liệu sản phẩm từ PDH). Mỗi combo gồm: - Tên combo (không chỉnh sửa)..."

**Source Location:** `DOC-v1.4-01 §VI.A STT5, page 21-22`
**Analyst Note:** SC-LDP-049/050.

#### REQ-LDP-025 — Component Bộ đếm ngược: 2 Case hiển thị
**Source Quote:**
> "Hỗ trợ 2 chế độ hiển thị: Dính liền chân Hero Banner (Case 1) hoặc Dải countdown độc lập giữa trang (Case 2)... Có thể bật tắt countdown cũng có thể hiển thị 2 countdown 1 lúc (mặc định sẽ tắt section này đi)"

**Source Location:** `DOC-v1.4-01 §VI.A STT6, page 22`
**Analyst Note:** SC-LDP-051..053. Mã component nghi typo (C-CMS-004).

#### REQ-LDP-026 — Component FAQ: liên kết ID kho chung, tối đa 20 câu
**Source Quote:**
> "Dropdown (Danh mục) liên kết trực tiếp theo ID từ kho FAQ chung của hệ thống (không nhập text trực tiếp ngoài CMS)... (tối đa 20 câu)"

**Source Location:** `DOC-v1.4-01 §VI.A STT10, page 23`
**Analyst Note:** SC-LDP-054/055.

#### REQ-LDP-027 — Giới hạn số lượng item (Video/Đánh giá/Giải thưởng ≤10)
**Source Quote:**
> "Khối Bộ sưu tập Video... (tối đa 10 video)" · "Khối Slide trượt đánh giá khách hàng (tối đa 10 đánh giá)" · "Khối giải thưởng... (Tối đa 10 giải)"

**Source Location:** `DOC-v1.4-01 §VI.A STT8/9/16, page 23-24`
**Analyst Note:** SC-LDP-056..058 (3 khối UI độc lập tách riêng, 2026-07-21 — trước đây gộp 1 SC-LDP-051, vi phạm 1-SC-1-objective).

#### REQ-LDP-028 — Cấu hình Popup Form đăng ký (Redirect/Thank-you/API Lead)
**Source Quote:**
> "Đường dẫn chuyển hướng sau submit (Redirect URL) / Trở về Lead: Ô nhập link trang cảm ơn (Thank You page) hoặc URL API thu thập Lead để phục vụ đo lường chuyển đổi và đồng bộ Lead."

**Source Location:** `DOC-v1.4-01 §VI.B.2/3/4, page 32/36-37/40`
**Analyst Note:** SC-LDP-059.

#### REQ-LDP-029 — Danh sách LDP: cột hiển thị, filter Template/Trạng thái, tìm kiếm, phân trang, xóa (NEW 2026-07-20 (3))
**Source Quote:** (ảnh UI, không phải PRD text)
> `danh sach LDP.png`: search box "Tìm tên trang / URL...", dropdown "Tất cả template", dropdown "Tất cả trạng thái", nút "+ Tạo LDP mới", bảng 8 cột (TÊN TRANG (CAMPAIGN)/TEMPLATE/URL/THỜI GIAN HIỆU LỰC/LẦN SỬA CUỐI/TRẠNG THÁI/HIỂN THỊ/THAO TÁC — cột THAO TÁC có icon Sửa + icon Xóa), footer "Hiển thị 1–4 / 4 landing page" + dropdown "10 / trang" + prev/next. Dialog xóa (user xác nhận qua chat): tiêu đề "Xóa Landing Page?", nội dung "Trang '[Tên trang]' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác.", nút Hủy + Xác nhận, áp dụng cho **mọi trạng thái** LDP.

**Source Location:** `DOC-v1.4-03 danh sach LDP.png + user confirm chat 2026-07-20 (3)` + `DOC-v1.4-16 §10 (nguồn thứ 2 độc lập, corroborate 2026-08-03)`
**Analyst Note:** PRD text (DOC-v1.4-01/02) chỉ nói "Hệ thống hiển thị list danh sách LDP" (Bước 3, §III.1.a), hoàn toàn không spec cột/filter/search/phân trang/xóa — toàn bộ REQ này derive từ ảnh UI thật + user confirm, KHÔNG suy diễn. 10 SC: SC-LDP-060 (completeness 8 cột) · SC-LDP-061 (filter Template, hành vi) · SC-LDP-062 (filter Trạng thái, default "Tất cả trạng thái" — khớp BR11) · SC-LDP-063 (search tên trang/URL) · SC-LDP-064 (phân trang) · SC-LDP-065..068 (xóa — dialog Hủy/Xác nhận + trạng thái "Đang chạy" tách riêng khỏi 3 trạng thái Hết hạn/Nháp/Tạm ẩn còn lại, 2026-07-21, trước đây gộp 1 SC-LDP-059, vi phạm 1-SC-1-objective) · **SC-LDP-075 (2026-07-22 (3)) — dropdown "Tất cả template" đủ/đúng danh sách giá trị (5 template, định nghĩa ở REQ-LDP-018..022), tách riêng khỏi SC-LDP-061 vì 2 cái pass/fail độc lập (dropdown có thể thiếu 1 template nhưng hành vi filter của các template còn lại vẫn đúng) — gap phát hiện qua user recheck, cùng lớp với BUG-004 nhưng ở dropdown thay vì cột bảng, đã hóa rule vào skill `analyze-requirements` §Dropdown/Enum option-list completeness.** **✅ Update 2026-08-03 (DOC-v1.4-16 — corroborate mạnh + 2 SC mới cùng lớp gap):** §10 URD mới khớp verbatim 8 cột/2 dialog Xóa+Tắt/quy tắc HIỂN THỊ "—" cho Hết hạn+Nháp — củng cố toàn bộ SC-LDP-060/062/065-068 không cần sửa gì. Đồng thời phát hiện thêm evidence tương tự lớp gap SC-LDP-075 nhưng ở dropdown "Số dòng/trang" (5/10/20/50, chưa từng verify completeness) + trạng thái disable Previous/Next khi 1 trang (chưa từng verify) → **+SC-LDP-241, +SC-LDP-242** (Block "Phân trang"). "Custom HTML" (7 giá trị dropdown Template) tái xuất hiện — xem C-CMS-016 cập nhật bên dưới, KHÔNG tự sửa SC-LDP-075.

#### REQ-LDP-030 — Giới hạn ký tự (maxlength) cho field text tự do KHÔNG có giới hạn công bố (NEW 2026-07-20 (4))
**Source Quote:** không có trong PRD — đây là gap chủ động phát hiện, không phải trích dẫn tài liệu.
> (không áp dụng — PRD hoàn toàn im lặng về giới hạn ký tự cho Tên chiến dịch/Mục tiêu trang/URL Slug level 3/Tên section/Tên combo... trong khi Meta Title/Meta Description [REQ-LDP-017] LẠI có giới hạn công bố rõ 60/150-160 ký tự)

**Source Location:** `Nguyên tắc QA chung — user yêu cầu bổ sung 2026-07-20 (4), lý do: "kiểu dữ liệu sẽ có giới hạn cụ thể, nhập quá dài lưu không được/báo lỗi code/sập hệ thống thì không tốt"`
**Analyst Note:** Mọi field DB đều có giới hạn kiểu dữ liệu vật lý (VD VARCHAR(n)) dù PRD không nói ra — nếu FE/BE không validate trước, input cực dài có thể gây lỗi 500/crash thay vì thông báo rõ ràng. **2026-07-21:** tách 3 SC theo 3 field độc lập — SC-LDP-069 (Tên chiến dịch) · SC-LDP-070 (Mục tiêu trang) · SC-LDP-071 (URL Slug level 3) — mỗi field nhập chuỗi rất dài (VD 10.000+ ký tự) → hệ thống PHẢI xử lý hợp lý (validate + báo lỗi rõ ràng, HOẶC lưu thành công không lỗi) — TUYỆT ĐỐI KHÔNG được crash/500/mất dữ liệu khác. Trước đây gộp chung 1 SC-LDP-061, vi phạm 1-SC-1-objective (đây chính là case ví dụ ban đầu phát hiện lỗi này). **✅ C-CMS-014 RESOLVED (2026-07-31, BA chốt qua chat — rule maxlength toàn cục, cùng rule đã áp dụng cho USER 2026-07-30):** "Nếu UI hoặc URD có mô tả maxlength thì theo mô tả đó; nếu không mô tả thì textbox thường = **255 ký tự**, riêng Rich Text Editor = **1000 ký tự**." Áp dụng cho cả 3 field (đều là textbox thường, không phải RTE, và PRD hoàn toàn im lặng) → **Tên chiến dịch/Mục tiêu trang/URL Slug (level 3) đều = maxlength 255 ký tự** — SC-LDP-069/070/071 đổi từ hướng "không crash, không giả định số cụ thể" sang assert cứng 255/256. **Lưu ý:** rule này KHÔNG áp dụng cho REQ-LDP-005 (Rich Text Editor) vì PRD đã có mô tả tường minh khác ("không giới hạn ký tự") — URD/UI mô tả rõ thì ưu tiên mô tả đó, không dùng default 1000.

#### REQ-LDP-031 — An toàn XSS/Script Injection cho field render ra trang khách hàng thật (NEW 2026-07-20 (4), P1/Critical)
**Source Quote:** không có trong PRD — gap chủ động phát hiện dựa trên tiền lệ bug thật của chính dự án.
> (không áp dụng — PRD không đề cập cơ chế escape/sanitize cho bất kỳ field text nào, kể cả Rich Text Editor ở BR04 "không áp dụng giới hạn số lượng ký tự" — chỉ nói về SỐ LƯỢNG ký tự, không nói gì về loại ký tự/thẻ HTML được phép)

**Source Location:** `Tiền lệ BUG-001 (05_bug-reports/, PROMO v1.3 — Tag line/Nội dung ưu đãi không escape trước khi nhúng vào <script> JSON init-data → Stored XSS + record hỏng vĩnh viễn) + BUG-006 (PTTT — Mô tả không HTML-attribute-encode → vỡ attribute, rò rỉ JSON). User yêu cầu bổ sung 2026-07-20 (4).`
**Analyst Note:** LDP là module RỦI RO CAO NHẤT cho lớp lỗi này — nội dung (Tên chiến dịch, component field, đặc biệt Rich Text Editor theo BR04) render TRỰC TIẾP ra trang khách hàng thật (fpt.vn/...), khác PROMO/PTTT (chỉ render trong admin). 3 SC: SC-LDP-072 (field "Tên chiến dịch": nhập `<script>alert(1)</script>` → PHẢI escape 100%) · SC-LDP-073 (field "Mục tiêu trang": nhập `<img src=x onerror=alert(1)>`, `"><script>...` → PHẢI escape 100%, không thực thi được ở cả màn admin lẫn khi render ra site) · SC-LDP-074 (Rich Text Editor field — tiêu đề/nội dung section: cùng payload, nhưng RTE cho phép 1 số thẻ HTML định dạng hợp lệ [bold/color/size] nên rule là "cho phép thẻ định dạng, CHẶN/loại bỏ thẻ script/event-handler nguy hiểm" — verify kỹ khi render ra trang khách hàng thật, đúng root-cause pattern BUG-001). **2026-07-21:** field thường tách 072/073 theo 2 field độc lập, trước đây gộp chung 1 SC-LDP-062, vi phạm 1-SC-1-objective; SC-LDP-074 (RTE) giữ nguyên vì luôn đã là 1 SC độc lập.

#### REQ-LDP-032 — Xem chi tiết LDP qua Detail Drawer (read-only) (NEW 2026-07-23 (2))
**Source Quote:** (ảnh UI, không phải PRD text)
> `Screenshot From 2026-07-23 08-33-00.png`: click vào 1 dòng LDP trên bảng danh sách (ngoài vùng icon Sửa/Xóa/Toggle) → mở drawer chi tiết ở bên phải màn hình, hiển thị read-only 6 mục: TÊN CHIẾN DỊCH, URL, MỤC TIÊU, THỜI GIAN HIỆU LỰC, LẦN SỬA CUỐI (kèm tên người sửa), TRẠNG THÁI (badge màu theo trạng thái) — cộng nút "Chỉnh sửa" ở góc dưới phải drawer để chuyển sang màn sửa.

**Source Location:** `DOC-v1.4-05 Screenshot From 2026-07-23 08-33-00.png`
**Analyst Note:** PRD (DOC-v1.4-01/02) hoàn toàn không mô tả tính năng xem chi tiết dạng drawer — giống pattern REQ-LDP-029 (Danh sách LDP), REQ này derive 100% từ ảnh UI thật, không xung đột với nội dung PRD nào đã có (thuần bổ sung, không phải sửa giá trị cũ) nên thêm trực tiếp không cần chờ BA — khác trường hợp C-CMS-017 (xung đột số liệu, phải hỏi BA trước). Chỉ 1 SC (SC-LDP-076, P3/UI, read-only) — không suy diễn thêm hành vi nào ngoài những gì thấy trực tiếp trong ảnh (VD không giả định drawer có filter/pagination riêng).

#### REQ-LDP-033 — Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS (NEW 2026-07-23 (5), P1 — sheet LDP_Camera)
**Source Quote:** không có trong PRD — gap chủ động, user yêu cầu 2026-07-23 (3): "trên kênh cần check lại từng LDP có đúng theo dữ liệu đã set không?"
> (không áp dụng — PRD đặc tả field nhập liệu ở admin (§VI.A/VI.B) nhưng không có SC nào trong bộ hiện có verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với dữ liệu đã set trên CMS", tách biệt khỏi việc verify field lưu đúng ở admin)

**Source Location:** `DOC-v1.4-06 (3 ảnh UI thật LDP Camera AI trên kênh, dùng làm baseline cấu trúc) — user chốt scope 2026-07-23 (5): tách sheet LDP_Camera riêng, web/mobile tách case, viết đầy đủ case tương tác (tab/pagination)`
**Analyst Note:** 8 section của template Camera AI (`banner-cam-hero/info-usp/detail-cam/combo-cam/app-cam/awards-cam/faq-cam/sticky-cam`), mỗi section 1 SC Data Accuracy × 2 viewport (web/mobile tách riêng theo yêu cầu user, KHÔNG gộp chung 1 Then) = **16 SC: SC-LDP-077..092** (xem bảng đầy đủ trong `test_scenario_map.md` Block "Data Accuracy"). Test bằng cách set 1 giá trị cụ thể, dễ nhận diện (VD text có định danh riêng) ở từng field trên CMS rồi đối chiếu đúng y hệt (text/ảnh/giá/số lượng) khi publish ra kênh.

#### REQ-LDP-034 — Nội dung dài không được vỡ layout khi hiển thị trên kênh (NEW 2026-07-23 (3), P2 — sheet LDP_Camera)
**Source Quote:** không có trong PRD — gap chủ động phát hiện khi đối chiếu ảnh UI thật trên kênh với bộ SC hiện có.
> (không áp dụng — PRD mô tả field nhập liệu nhưng không nói gì về giới hạn hiển thị/wrap/truncate khi nội dung dài render ra trang khách hàng thật; REQ-LDP-030/031 đã có chỉ test hành vi lúc NHẬP LIỆU ở form admin — không test hành vi HIỂN THỊ đã lưu trên kênh)

**Source Location:** `DOC-v1.4-06 — gap chủ động, user yêu cầu kiểm tra 2026-07-23 (3), lý do: "dữ liệu dài có vỡ UI không?"`
**Analyst Note:** 7/8 section có field text tự do đáng kể (loại trừ `sticky-cam` — chỉ 1 dòng banner text ngắn, rủi ro thấp) × 2 viewport = **14 SC: SC-LDP-093..106**. Không giả định ngưỡng ký tự cụ thể (tương tự C-CMS-014) — test theo hướng "nội dung dài hợp lý (VD gấp 3-5 lần độ dài mẫu hiện tại) phải wrap/truncate/ellipsis có kiểm soát, KHÔNG tràn ra ngoài khung/đè lên phần tử khác/vỡ bố cục".

#### REQ-LDP-035 — Tương tác chuyển tab/chuyển trang/carousel phải hiển thị đúng dữ liệu tương ứng (NEW 2026-07-23 (5), P2 — sheet LDP_Camera)
**Source Quote:** không có trong PRD — gap chủ động, phát sinh từ C-CMS-018 (RESOLVED — không suy diễn bug từ ảnh tĩnh) nhưng user xác nhận 2026-07-23 (5) vẫn cần viết SC chính thức test ĐỘNG (click thật, không suy diễn từ ảnh) cho mọi control tương tác đổi nội dung trong template Camera AI.
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của các control này, chỉ mô tả field cấu hình data nguồn)

**Source Location:** `DOC-v1.4-06 (baseline nhận diện control) + user yêu cầu 2026-07-23 (5): "các case chuyển tab filter lại đúng dữ liệu, chuyển trang cần viết đầy đủ"`
**Analyst Note:** 6 control tương tác đổi nội dung xác định được trong template Camera AI × 2 viewport = **12 SC: SC-LDP-107..118**: USP carousel/scroll (107/108), Detail Camera gallery chuyển ảnh 1/4 (109/110), Combo tab filter "Trong nhà"/"Ngoài trời" (111/112), Combo pagination 1/3 (113/114), Awards pagination 1/3 (115/116), FAQ accordion mở/đóng (117/118). Riêng combo tab filter (111/112) — test ĐỘNG bằng click tab thật trên kênh (không dựa vào ảnh tĩnh, khác cách tiếp cận đã dùng cho C-CMS-018 RESOLVED) — Given/When/Then chi tiết: `test_scenario_map.md` Block "Tương tác UI".

#### REQ-LDP-036 — CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS (NEW 2026-07-23 (6), P1 — sheet LDP_Camera)
**Source Quote:** không có trong PRD — user mô tả trực tiếp field CMS thật qua chat, không phải trích tài liệu.
> "nếu trường CTA chính — URL: có nhập url thì có thể điều hướng, còn tên btn cũng set trên cms mà. VD: CTA chính — Text là <Mua ngay>, URL là:https://fkit.onebot.meobeo.ai/ set tại Hero Banner + Nút CTA — thì trên ldp: click btn Mua ngay tại block tương ứng sẽ phải điều hướng đúng link"

**Source Location:** `User confirm chat 2026-07-23 (6) — mô tả field CMS thật "CTA chính — Text/URL" tại block Hero Banner, xác nhận nguyên tắc áp dụng chung "tại block tương ứng"`
**Analyst Note:** Data Accuracy (REQ-LDP-033/SC-LDP-077/078) đã verify TEXT của CTA hiển thị đúng, nhưng CHƯA từng verify hành vi CLICK có điều hướng đúng URL đã cấu hình không — đây là dimension hoàn toàn khác (hiển thị đúng ≠ hoạt động đúng). Xác định 5 vị trí có nút CTA dạng nút bấm rõ ràng trong template Camera AI (qua ảnh `DOC-v1.4-06`): Hero Banner (field "CTA chính" xác nhận trực tiếp bởi user), Detail Camera khối Trong nhà, Detail Camera khối Ngoài trời, Combo card (mỗi combo trong khối "Chọn Camera phù hợp"), Banner cuối trang (sticky-cam). 5 vị trí × 2 viewport (Web/Mobile) = **10 SC: SC-LDP-119..128**. **Lưu ý quan trọng:** chỉ Hero Banner được user xác nhận trực tiếp dùng đúng field "CTA chính — Text/URL"; cơ chế điều hướng của 4 vị trí còn lại (đặc biệt Combo — có thể là URL riêng theo combo hoặc link sản phẩm tự động từ đồng bộ PDH theo REQ-LDP-024, không hẳn cùng 1 field "CTA chính") CHƯA được xác nhận — xem `C-CMS-020` OPEN. SC vẫn viết theo nguyên tắc chung "click đúng vị trí → điều hướng đúng đích cấu hình tương ứng", không cứng nhắc giả định tên field cụ thể ngoài Hero Banner.

#### REQ-LDP-038 — Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS — Template Campaign Wi-Fi 7 (NEW 2026-07-23 (8), P1 — sheet LDP_Campaign)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-033 (đã áp dụng cho Camera AI), áp dụng cho template Campaign Wi-Fi 7 theo yêu cầu user "làm tương tự với template đã phân tích và viết TC trước đó".
> (không áp dụng — PRD đặc tả field nhập liệu ở admin §VI.B.2 nhưng không có SC nào verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với dữ liệu đã set trên CMS")

**Source Location:** `DOC-v1.4-07 (3 ảnh UI thật LDP Campaign Wi-Fi 7 trên kênh, dùng làm baseline cấu trúc)`
**Analyst Note:** 9 section của template Campaign Wi-Fi 7 (`banner-cam-hero/info-camp-usp/timer-camp-countdown/products-inet/compare-camp/targets-camp/reviews-lead/faq-cam/sticky-cam`, đúng thứ tự render quan sát được), mỗi section 1 SC Data Accuracy × 2 viewport (Web/Mobile tách riêng, theo đúng quy ước đã chốt cho Camera AI) = **18 SC: SC-LDP-131..148** (xem bảng đầy đủ `test_scenario_map.md` Block "Data Accuracy — Campaign"). Test bằng cách set 1 giá trị định danh riêng ở từng field trên CMS rồi đối chiếu đúng y hệt khi publish ra kênh.

#### REQ-LDP-039 — Nội dung dài không được vỡ layout khi hiển thị trên kênh — Template Campaign Wi-Fi 7 (NEW 2026-07-23 (8), P2 — sheet LDP_Campaign)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-034.
> (không áp dụng — PRD mô tả field nhập liệu nhưng không nói gì về giới hạn hiển thị/wrap/truncate khi nội dung dài render ra trang khách hàng thật)

**Source Location:** `DOC-v1.4-07 — gap chủ động, cùng lý do đã áp dụng cho Camera AI: 3 ảnh chỉ dùng data mẫu ngắn/vừa, không chứng minh khả năng chịu nội dung dài`
**Analyst Note:** 7/9 section có field text tự do đáng kể — loại trừ `timer-camp-countdown` (chỉ số đếm ngược, không có text tự do đáng kể) và `sticky-cam` (1 dòng banner ngắn, rủi ro thấp), cùng logic loại trừ đã áp dụng cho Camera AI × 2 viewport = **14 SC: SC-LDP-149..162**. Không giả định ngưỡng ký tự cụ thể — test nội dung dài hợp lý (gấp 3-5 lần độ dài mẫu hiện tại) phải wrap/truncate/ellipsis có kiểm soát, KHÔNG tràn ra ngoài khung/đè lên phần tử khác/vỡ bố cục.

#### REQ-LDP-040 — Tương tác chuyển tab/carousel/modal phải hiển thị đúng dữ liệu tương ứng — Template Campaign Wi-Fi 7 (NEW 2026-07-23 (8), P2 — sheet LDP_Campaign)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-035.
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của các control này, chỉ mô tả field cấu hình data nguồn)

**Source Location:** `DOC-v1.4-07 (nhận diện control qua ảnh, gồm cả 1 ảnh riêng cho modal so sánh có annotation công cụ design — xem C-CMS-023 §6)`
**Analyst Note:** 5 control tương tác đổi nội dung xác định được trong template Campaign Wi-Fi 7 × 2 viewport = **10 SC: SC-LDP-163..172**: Pricing tab filter "Internet có mạng"/"Internet gia đình"/"Combo Internet truyền hình" (163/164), Pricing pagination 1/3 (165/166), Compare modal "So sánh WiFi 7 vs WiFi 6/6E vs WiFi 5" mở/đóng (167/168 — verify ĐỘNG bằng click nút "FPT Wi-Fi 7 vượt trội thế nào?" thật trên kênh, không suy diễn từ ảnh annotation, xem `C-CMS-023`), Reviews video carousel 1/3 (169/170), FAQ accordion mở/đóng (171/172).

#### REQ-LDP-041 — CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS — Template Campaign Wi-Fi 7 (NEW 2026-07-23 (8), P1 — sheet LDP_Campaign)
**Source Quote:** không có trong PRD — mirror REQ-LDP-036 (nguyên tắc field "CTA chính — Text/URL" user đã xác nhận qua chat cho Hero Banner, áp dụng chung cho mọi block có CTA).

**Source Location:** `DOC-v1.4-07 (nhận diện vị trí CTA qua ảnh) + nguyên tắc field "CTA chính" user confirm chat 2026-07-23 (6)`
**Analyst Note:** Khác Block Data Accuracy (chỉ verify TEXT hiển thị đúng) — verify HÀNH VI CLICK có điều hướng đúng đích đã cấu hình không. 5 vị trí có nút CTA rõ ràng trong template Campaign Wi-Fi 7 (qua ảnh `DOC-v1.4-07`): Hero Banner, Countdown banner ("Nâng cấp ngay"), Pricing card (mỗi gói cước trong khối "Các gói cước FPT Wi-Fi 7"), Compare/tech section ("Nâng cấp ngay" dưới khối "Công nghệ nổi bật"), Banner cuối trang (sticky-cam). 5 vị trí × 2 viewport = **10 SC: SC-LDP-173..182**. **Lưu ý:** khác Camera AI (Hero Banner được user xác nhận trực tiếp field CMS thật), template Campaign CHƯA có xác nhận field cụ thể cho vị trí nào — SC viết theo nguyên tắc chung "click đúng vị trí → điều hướng đúng đích cấu hình tương ứng", không giả định tên field cụ thể. → +1 clarification OPEN **C-CMS-024** (non-blocking): field CMS thật cho từng vị trí CTA của Campaign chưa được xác nhận (khác Hero Banner Camera AI).

#### REQ-LDP-042 — Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS — Template Internet (NEW 2026-07-23 (8), P1 — sheet LDP_Internet)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-033, áp dụng cho template Internet.
> (không áp dụng — PRD đặc tả field nhập liệu ở admin §VI.B.3 nhưng không có SC nào verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với dữ liệu đã set trên CMS")

**Source Location:** `DOC-v1.4-08 (2 ảnh UI thật LDP Internet trên kênh, dùng làm baseline cấu trúc)`
**Analyst Note:** 10 section của template Internet (`banner-cam-hero/timer-camp-countdown/products-inet/info-usp/playbox-inet/reviews-lead/procedure-lead/promo-inet/faq-cam/sticky-cam`, đúng thứ tự render quan sát được — section `playbox-inet` gồm 2 khối "FPT Play Box" + "Truyền hình giải trí đặc sắc", cùng cấu trúc 2-khối-trong-1-section đã thấy ở `detail-cam`) × 2 viewport = **20 SC: SC-LDP-183..202** (xem bảng đầy đủ `test_scenario_map.md` Block "Data Accuracy — Internet"). SC-LDP-19x (section `reviews-lead`, viewport Mobile) trực tiếp trả lời anomaly `C-CMS-022` — tiêu đề section trên kênh phải đúng "Review Internet FPT có gì HOT", không được lẫn nội dung template khác.

#### REQ-LDP-043 — Nội dung dài không được vỡ layout khi hiển thị trên kênh — Template Internet (NEW 2026-07-23 (8), P2 — sheet LDP_Internet)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-034.
> (không áp dụng — PRD mô tả field nhập liệu nhưng không nói gì về giới hạn hiển thị/wrap/truncate khi nội dung dài render ra trang khách hàng thật)

**Source Location:** `DOC-v1.4-08 — gap chủ động, cùng lý do đã áp dụng cho Camera AI/Campaign: 2 ảnh chỉ dùng data mẫu ngắn/vừa`
**Analyst Note:** 8/10 section có field text tự do đáng kể — loại trừ `timer-camp-countdown` và `sticky-cam` (cùng logic Campaign) × 2 viewport = **16 SC: SC-LDP-203..218**. Không giả định ngưỡng ký tự cụ thể — test nội dung dài hợp lý phải wrap/truncate/ellipsis có kiểm soát, KHÔNG tràn ra ngoài khung/đè lên phần tử khác/vỡ bố cục.

#### REQ-LDP-044 — Tương tác chuyển tab/carousel phải hiển thị đúng dữ liệu tương ứng — Template Internet (NEW 2026-07-23 (8), P2 — sheet LDP_Internet)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-035.
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của các control này, chỉ mô tả field cấu hình data nguồn)

**Source Location:** `DOC-v1.4-08 (nhận diện control qua ảnh)`
**Analyst Note:** 5 control tương tác đổi nội dung xác định được trong template Internet × 2 viewport = **10 SC: SC-LDP-219..228**: Pricing tab filter "Internet có mạng"/"Internet gia đình"/"Combo Internet truyền hình" (219/220), Pricing pagination 1/4 (221/222), Reviews video carousel 1/3 (223/224), Promo carousel "Ưu đãi HOT dành cho bạn" 1/3 (225/226), FAQ accordion mở/đóng (227/228).

#### REQ-LDP-045 — CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS — Template Internet (NEW 2026-07-23 (8), P1 — sheet LDP_Internet)
**Source Quote:** không có trong PRD — mirror REQ-LDP-036/041.

**Source Location:** `DOC-v1.4-08 (nhận diện vị trí CTA qua ảnh) + nguyên tắc field "CTA chính" user confirm chat 2026-07-23 (6)`
**Analyst Note:** 5 vị trí có nút CTA rõ ràng trong template Internet (qua ảnh `DOC-v1.4-08`): Hero Banner, Countdown banner ("Giảm thêm 50k"), Pricing card, Khối "Giải trí không giới hạn FPT Play Box" (nút "Đăng ký ngay"/"Nhận tư vấn"), Banner cuối trang (sticky-cam). 5 vị trí × 2 viewport = **10 SC: SC-LDP-229..238**. Cùng lưu ý như Campaign — chưa có xác nhận field cụ thể cho vị trí nào của template Internet, SC viết theo nguyên tắc chung. Dùng chung clarification **C-CMS-024** (đã mở ở REQ-LDP-041) thay vì tạo thêm 1 clarification riêng — cùng bản chất "field CMS thật CTA của template Campaign/Internet chưa xác nhận".

#### REQ-LDP-046 — Toggle ẩn/hiện từng section riêng lẻ trong cấu trúc LDP (NEW 2026-07-31, gap chủ động qua video demo)
**Source Quote:** không có trong PRD — gap chủ động, phát hiện qua video thao tác demo `DOC-v1.4-15`, KHÔNG phải trích dẫn tài liệu.
> (không áp dụng — PRD chỉ mô tả toggle "Hiển thị" ở 2 cấp: cấp TRANG (REQ-LDP-012 BR11 — Đang chạy/Tạm ẩn) và cấp riêng component Countdown (REQ-LDP-025 — Case 1/Case 2). Video cho thấy CÒN 1 cấp thứ 3: mỗi section bất kỳ trong danh sách "Cấu trúc LDP" — cả 2 luồng tạo mới (component tùy biến lẫn template có sẵn) — đều có 1 toggle "Hiển thị" độc lập ngay trên dòng section đó.)

**Source Location:** `DOC-v1.4-15, video thao tác demo — mốc ~00:16-00:24 (luồng "Trang tùy chỉnh", 4-10 section, mỗi dòng có toggle riêng) và ~00:59-01:16 (luồng sửa LDP theo template "LDP Camera AI", 8 section, cùng cơ chế toggle mỗi dòng)`
**Analyst Note:** Cho phép admin tạm ẩn 1 section khỏi trang xuất bản mà KHÔNG cần xóa hẳn — giữ nguyên cấu hình/nội dung để bật lại sau, khác hẳn hành động Xóa (REQ-LDP-029, vĩnh viễn không hoàn tác). Video KHÔNG cho thấy rõ tắt Toggle có yêu cầu bấm "Lưu/Hoàn thành" mới áp dụng hay áp dụng ngay lập tức, và không cho thấy hành vi trên trang đã xuất bản thật (chỉ thao tác trên CMS) — 2 điểm này để SC verify khi có STG thật, không giả định. → **+SC-LDP-239**.

#### REQ-LDP-047 — Nền riêng cho từng Section (Màu nền + Ảnh nền), độc lập với Màu nền toàn trang BR07 (NEW 2026-08-03, gap chủ động qua DOC-v1.4-16)
**Source Quote:** không có trong PRD — gap chủ động, phát hiện qua URD mới `DOC-v1.4-16` (quan sát demo HTML qua Playwright), KHÔNG phải trích dẫn PRD chính (`DOC-v1.4-01`).
> (không áp dụng — PRD chỉ mô tả "Màu nền toàn trang" ở BR07 §III.1.b, áp dụng phần thân [Body] của TOÀN TRANG, mặc định `#FFFFFF` khi trống. URD mới cho thấy MỖI SECTION riêng lẻ cũng có nhóm "Nền section" [Màu nền + Ảnh nền] riêng — lặp lại đồng nhất ở ~19 vị trí xuyên suốt cả 3 template trong phạm vi tài liệu, xem danh sách §section đầy đủ ở `test_scenario_map.md` Source Detail SC-LDP-240)

**Source Location:** `DOC-v1.4-16 §6.2-6.4/6.6-6.7, §7.2-7.7/7.9, §8.2-8.4/8.6-8.9`
**Analyst Note:** Phát hiện HOÀN TOÀN MỚI, không xung đột nội dung nào đã có (PRD chưa từng nhắc field này ở bất kỳ mức nào) — khác trường hợp C-CMS-016/017 (xung đột trực tiếp với PRD/nguồn trước, phải hỏi BA), nên thêm trực tiếp không cần chờ BA, giống pattern REQ-LDP-032/046 (thuần bổ sung). 1 SC duy nhất (SC-LDP-240, P2/UI) — không nhân theo từng section vì đây là 1 pattern/cơ chế kỹ thuật lặp lại giống hệt nhau (cùng cách xử lý BR09/SC-LDP-021).

Long quote (>500 chars): không phát sinh sidecar file — tất cả quote trong file này đã được rút gọn/cắt bằng "..." theo rule EC1 quoting-guide, full text tham chiếu `test_scenario_map.md` khi cần.


## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| LDP | DOC-v1.4-01 + DOC-v1.4-03 | Tên chiến dịch, URL Slug (×2), Mục tiêu trang, Thời gian hiệu lực (4 case), Redirect, Màu nền, Meta Title/Description, OG Image, ~17 component field-set × 5 template, **danh sách LDP (8 cột, filter Template/Trạng thái, search, phân trang, xóa)**, **maxlength/XSS field text tự do** | 4 case Thời gian hiệu lực; 5 template structure | required trống, URL trùng, ảnh sai định dạng/quá dung lượng, **payload XSS (`<script>`, `<img onerror>`), chuỗi cực dài (10.000+ ký tự)** | Có (OG Image 2MB; Meta Title 60/Meta Description 160; component limits 10/20/100 item) |

> Chi tiết đầy đủ field/valid/invalid/boundary: xem `test_data_catalog.md` (cùng folder).

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-CMS-004 | REQ-LDP-025 | §VI.A STT6 vs §VI.B.2/3/4 | Mã component `timer-cam-countdown` (thư viện) khác `timer-camp-countdown` (dùng thực tế 4 template) | User xác nhận mã chuẩn = `timer-camp-countdown` (đúng như dùng thực tế trong 4 template) — bảng Thư viện §VI.A STT6 ghi `timer-cam-countdown` là lỗi typo (thiếu chữ "p") | RESOLVED | 2026-07-20 | Automation locator/Section ID mapping dùng thống nhất `timer-camp-countdown`; đã đồng bộ `test_data_catalog.md` |
| C-CMS-005 | REQ-LDP-018..022 | §VI.A vs §VI.B.2/4/5 | Component riêng-template (Compare/Experience/Categories/Sports/Commentators...) không có trong bảng Thư viện tái sử dụng 17 mục | User xác nhận cách hiểu đúng: bảng "Thư viện 17 khối" (§VI.A) chỉ là ghi chú/tham khảo bổ sung cho khối DÙNG CHUNG ≥2 template — component riêng theo từng template phải tra chi tiết đúng ở phần mô tả của template đó (§VI.B), không phải thiếu sót | RESOLVED | 2026-07-20 | Test data catalog — quy ước tra cứu giữ nguyên: field spec riêng-template tra ở đúng bảng template, KHÔNG tìm ở §VI.A |
| C-CMS-006 | REQ-LDP-002 | §III.1.b BR01 | Unique URL Check: câu 1 nói "hệ thống kiểm tra" (tự động), câu 2 nói "quy trình thủ công" | User xác nhận: hệ thống CHẶN lưu (block) khi URL trùng, kèm thông báo lỗi — nội dung message cụ thể BA sẽ cung cấp sau | RESOLVED (mechanism) — message text pending | 2026-07-20 | SC-LDP-007 expected result đổi từ "verify hành vi thật" → "chặn lưu + hiển thị lỗi" (nội dung message TBD, cập nhật lại khi BA cung cấp) |
| C-CMS-007 | REQ-LDP-012 | §III.1.b BR11 | Luồng chuyển "Nháp" → "Đang chạy" chưa mô tả tường minh | User xác nhận: vào record Nháp → chỉnh sửa → bấm "Hoàn thành" (thay vì "Lưu nháp") → hệ thống chuyển trạng thái sang "Đang chạy" (đúng theo Workflow §III.1.a Bước 7.2) | RESOLVED | 2026-07-20 | SC-LDP-025 (ID cập nhật sau tách 2026-07-21, trước đây SC-LDP-024) + Workflow SC-LDP-001..003 — xác nhận luồng, không cần SC riêng bổ sung |
| C-CMS-008 | REQ-LDP-017 | §III.1.c STT8/10 | Meta Title/Description "giới hạn X ký tự" — validation cứng hay khuyến nghị SEO? | User xác nhận: validation CỨNG — hệ thống CHẶN không cho nhập vượt quá giới hạn (Meta Title 60 ký tự, Meta Description 150-160 ký tự) | RESOLVED | 2026-07-20 | SC-LDP-039/040 (ID cập nhật sau tách 2026-07-21, trước đây SC-LDP-034/035) expected result đổi từ "verify hành vi thật (chặn hay cảnh báo)" → "chặn nhập ký tự vượt ngưỡng" |
| C-CMS-014 | REQ-LDP-030, REQ-USER-012 | Gap chủ động, không PRD | PRD im lặng về giới hạn ký tự (maxlength) cho hầu hết field text tự do (Tên chiến dịch, Mục tiêu trang, URL Slug level 3, Họ và tên...) — chỉ Meta Title/Description có số cụ thể | **✅ RESOLVED HOÀN TOÀN (2026-07-31, BA chốt qua chat):** rule toàn cục — "UI/URD có mô tả maxlength thì theo mô tả; không mô tả thì textbox thường = 255 ký tự, Rich Text Editor = 1000 ký tự". Phần USER (SC-USER-021/023) đã áp dụng từ 2026-07-30; phần LDP (SC-LDP-069/070/071) áp dụng bổ sung 2026-07-31 | RESOLVED | 2026-07-20 (4) → 2026-07-31 (chốt số liệu) | SC-LDP-069/070/071 (Tên chiến dịch/Mục tiêu trang/URL Slug level 3) đổi expected result từ "không crash, không giả định số cụ thể" → **assert cứng maxlength = 255 ký tự** (chặn nhập/báo lỗi rõ ràng khi vượt quá). REQ-LDP-005 (Rich Text Editor) KHÔNG đổi — PRD đã nói rõ "không giới hạn ký tự", rule default không áp dụng khi tài liệu đã mô tả tường minh |
| C-CMS-016 | REQ-LDP-029 (SC-LDP-075) | Design prototype `DOC-v1.4-04`, dropdown filter Template màn danh sách LDP | SC-LDP-075 giả định dropdown có 6 mục (Tất cả + 5 template), design prototype code cho thấy 7 mục (thêm giá trị "Custom HTML") | Ban đầu định sửa thẳng theo code (không cần hỏi BA) — nhưng user (2026-07-23) phát hiện chính design system đang có nhiều chỗ CHƯA cập nhật đúng, nên KHÔNG còn đủ tin cậy để dùng làm căn cứ sửa expected result | **REVERTED (2026-07-23)** — quay lại 6 mục như cũ. **Bổ sung bằng chứng 2026-08-03 (DOC-v1.4-16), status GIỮ NGUYÊN REVERTED:** URD mới (quan sát demo qua Playwright — cách tiếp cận khác design prototype) liệt kê nguyên văn 7 giá trị TRÙNG với `DOC-v1.4-04`: "Tất cả template, LDP Internet, LDP SA, LDP Camera AI, LDP Campaign Wi-Fi 7, LDP Thu Lead, **Custom HTML**". Đây là quan sát ĐỘC LẬP thứ 2 của CÙNG 1 demo HTML gốc (không phải STG/BA — vẫn dưới ngưỡng tin cậy đã chốt 2026-07-23), nên KHÔNG tự sửa SC-LDP-075 — nhưng 2/2 nguồn quan sát demo đều thấy "Custom HTML" là tín hiệu đáng lưu tâm, cần BA/QC ưu tiên xác nhận sớm hơn các clarification non-blocking khác. | 2026-07-23 (revert) → 2026-08-03 (bổ sung bằng chứng) | SC-LDP-075 expected result giữ nguyên 6 mục. KHÔNG regenerate TC. Khuyến nghị: ưu tiên hỏi BA/verify STG cho riêng item này trước các clarification khác của LDP (2/2 nguồn UI độc lập đồng thuận) |
| C-CMS-017 | REQ-LDP-018..022 (SC-LDP-041/043/044/045) | DOC-v1.4-05 `Screenshot From 2026-07-23 08-34-46.png`, thẻ chọn template bước 1 wizard "Tạo LDP mới" | Thẻ template ghi số section khác PRD cho 3/5 template: Internet ảnh=11 vs PRD=10 (+1); SA-FPT Play ảnh=10 vs PRD=9 (+1); Thu Lead ảnh=10 vs PRD=11 (−1). 2/5 khớp đúng (Camera AI=8, Campaign Wi-Fi 7=9) | Chưa hỏi — theo đúng nguyên tắc vừa chốt 2026-07-23 (không dùng ảnh/prototype tự sửa khi xung đột trực tiếp PRD), GIỮ NGUYÊN SC-LDP-043/044/045 theo số PRD (10/9/11), chỉ ghi nhận OPEN | OPEN (non-blocking) — **theo yêu cầu user 2026-07-31: giữ OPEN, chỉ bổ sung bằng chứng, KHÔNG tự sửa SC-LDP-043/044/045** | — | Không sửa SC-LDP-041/043/044/045. Case Thu Lead trùng đúng vị trí đã từng nghi typo TOC ở DOC-v1.4-02 (mục lục ghi "9 Sections" nhưng nội dung thật 11) — củng cố nghi ngờ nguồn ảnh/prototype không đồng bộ đúng số section thật của template này, cần BA/QC xác nhận trên STG thật. **Bổ sung 2026-07-23 (8):** trang Internet ĐÃ PUBLISH thật (`DOC-v1.4-08`) đếm đúng **10 section** khớp PRD (không phải 11 như badge wizard) — bằng chứng gián tiếp ủng hộ số PRD đúng hơn badge; badge vẫn là 1 UI element khác chưa có ảnh đối chiếu trực tiếp, KHÔNG tự resolve clarification này. **Bổ sung 2026-07-31 (video `DOC-v1.4-15`, cùng badge wizard "Chọn Template", nguồn ĐỘC LẬP với ảnh DOC-v1.4-05):** đọc lại đúng 5 badge — Camera AI=8 (khớp PRD), Campaign Wi-Fi 7=9 (khớp PRD), **Internet=11** (khớp ảnh cũ, KHÔNG khớp PRD=10), **SA-FPT Play=10** (khớp ảnh cũ, KHÔNG khớp PRD=9), **Thu Lead=10** (khớp ảnh cũ, KHÔNG khớp PRD=11) — 2 nguồn UI độc lập (ảnh tĩnh 2026-07-23 + video thao tác thật 2026-07-31, cách nhau 8 ngày, rõ ràng không phải cùng 1 lần chụp) nay khớp nhau tuyệt đối. Kết hợp với bằng chứng Internet-đã-publish=10 (khớp PRD) → giả thuyết khả dĩ nhất: **chính badge số trên thẻ chọn template bị hard-code sai/lỗi hiển thị cố định** (không phải PRD sai, không phải nội dung thật sai) — nhưng đây vẫn là suy luận gián tiếp, CHƯA đủ căn cứ để tự sửa SC theo quyết định user 2026-07-31 (chỉ ghi nhận, KHÔNG tự sửa SC-LDP-043/044/045). **Cần BA/QC xác nhận dứt điểm: (a) số section thật của SA-FPT Play/Thu Lead khi publish trên kênh (hiện chỉ có Internet có ảnh publish đối chiếu), (b) badge trên thẻ chọn template có đang hard-code sai hay không.** **Bổ sung 2026-08-03 (DOC-v1.4-16, nguồn thứ 3 — KHÁC LOẠI, đếm section trong NỘI DUNG/EDITOR thay vì badge wizard):** §6/§7/§8 URD mới ghi "Tổng số section quan sát được" cho cả 3 template trong phạm vi — Camera AI=8 (khớp PRD), Campaign Wi-Fi 7=9 (khớp PRD), **Internet=10 (khớp PRD, KHÔNG khớp badge=11)**. Đây là bằng chứng thứ 2 (cùng chiều với Internet-đã-publish `DOC-v1.4-08`) cho thấy số section THẬT (nội dung/editor/kênh publish) của Internet = 10 đúng PRD — càng thu hẹp nghi vấn về phía "badge chọn template bị lỗi hiển thị", không phải PRD sai. SA-FPT Play/Thu Lead vẫn ngoài phạm vi DOC-v1.4-16 (§9 ghi rõ), chưa có thêm bằng chứng. Vẫn GIỮ NGUYÊN SC-LDP-043/044/045, không tự sửa. |
| C-CMS-018 | REQ-LDP-024 | DOC-v1.4-06 `Landingpage_FPT Camera_WEB.png` + `..._MOBILE.png`, section "Chọn Camera phù hợp cho gia đình bạn" | Tab "Camera trong nhà"/"Camera ngoài trời" — khi tab "Camera trong nhà" đang active, 4 combo hiển thị vẫn lẫn combo "3 Camera Ngoài trời" (card đầu tiên), y hệt trên cả web+mobile → nghi tab không filter đúng theo lựa chọn, hoặc tab chỉ là nhãn/anchor không có chức năng filter | User xác nhận (2026-07-23 (4)): ảnh chỉ là **minh họa** (illustrative), KHÔNG lấy trạng thái/hành vi tab trong 1 ảnh tĩnh làm căn cứ bug. Phạm vi test thật chỉ cần "CMS set gì thì content hiển thị đúng như vậy" (data accuracy) — không cần verify riêng logic filter theo tab | RESOLVED (không tạo SC riêng) | 2026-07-23 (4) | Không thêm SC filter-tab. Hành vi hiển thị combo (đúng/đủ theo config CMS) đã cover chung trong SC "Data Accuracy" (per-section, sẽ formalize khi user chốt scope sheet Channel Render) — không cần SC riêng cho hành vi tab |
| C-CMS-019 | REQ-LDP-026 | DOC-v1.4-06 `Landingpage_FPT Camera_WEB.png` + `..._MOBILE.png`, section "Câu hỏi thường gặp" | 2 câu hỏi khác nhau ("FPT Camera AI là gì, khác gì camera thường?" và "Lắp đặt mất bao lâu? Có mất thêm phí gì không?") hiển thị answer TRÙNG HỆT nhau từng chữ khi mở đồng thời, tái hiện y hệt trên web+mobile | User xác nhận (2026-07-23 (4)): tương tự C-CMS-018 — ảnh chỉ minh họa, không suy diễn bug từ 1 lần chụp tĩnh. Chỉ cần verify "CMS set answer gì cho câu hỏi nào thì kênh hiển thị đúng answer đó" (data accuracy theo ID), không cần điều tra riêng vì sao 2 answer trong ảnh mẫu giống nhau | RESOLVED (không tạo SC riêng) | 2026-07-23 (4) | Không thêm SC riêng cho "phát hiện trùng lặp". Yêu cầu "answer đúng theo ID đã cấu hình" đã cover chung trong SC "Data Accuracy" của section FAQ (per-section, sẽ formalize khi user chốt scope sheet Channel Render) |
| C-CMS-020 | REQ-LDP-036 | User confirm chat 2026-07-23 (6) | User xác nhận field CMS "CTA chính — Text/URL" tại Hero Banner, click nút phải điều hướng đúng URL đã cấu hình. Chưa rõ 4 vị trí CTA còn lại (Detail Camera Trong nhà/Ngoài trời, Combo card, Banner cuối trang) có dùng CÙNG field "CTA chính" hay cơ chế khác (VD Combo "Mua ngay" có thể tự động theo URL sản phẩm đồng bộ PDH — REQ-LDP-024 — thay vì field CTA riêng; Banner cuối trang có thể mở Popup Form thay vì điều hướng URL trực tiếp) | Chưa hỏi — SC-LDP-119..128 viết theo nguyên tắc chung "click đúng vị trí → điều hướng đúng đích cấu hình tương ứng" không cứng nhắc tên field, nhưng cần verify cơ chế thật của từng vị trí khi vibe-test trên STG | OPEN (non-blocking) | — | Không chặn generate-tc/SC hiện có — expected result đã viết đủ tổng quát để verify đúng khi có STG thật; nếu vibe-test phát hiện cơ chế khác (VD Combo không có field URL riêng mà tự sinh từ SKU), cập nhật Analyst Note tương ứng, không cần sửa lại SC |
| C-CMS-021 | REQ-LDP-002 | Gap chủ động, không PRD | Khi Sửa 1 LDP đã publish (trạng thái "Đang chạy") và ĐỔI URL Route sang giá trị khác (khác case self-exclusion SC-LDP-129 — case này URL KHÔNG đổi) — URL cũ đã có thể được index bởi Google/chia sẻ ra ngoài. PRD không mô tả có tự động 301 redirect từ URL cũ sang URL mới không, hay URL cũ chết hẳn (404) | Chưa hỏi — mức ưu tiên P3, không chặn generate-tc/vibe-test các SC hiện có | OPEN (non-blocking) | — | Không tạo SC mới cho case này ở lượt cập nhật này (2026-07-23 (7)) — nếu BA xác nhận có cơ chế redirect, cân nhắc thêm 1 SC riêng dưới REQ-LDP-002/REQ-LDP-037 sau |
| C-CMS-022 | REQ-LDP-042 (SC-LDP-19x, section `reviews-lead` mobile) | DOC-v1.4-08 `Templates 3_ Internet_ Review✅.png` (web) vs `Mobile.png` (mobile) | LDP template Internet: bản WEB hiển thị đúng tiêu đề section "Review **Internet FPT** có gì HOT 🔥", nhưng bản MOBILE **cùng 1 trang** lại hiển thị "Review **SpeedX – Wi-Fi 7** có gì HOT 🔥" — verbatim đúng tiêu đề của template Campaign Wi-Fi 7, không phải Internet | Chưa hỏi — theo đúng nguyên tắc "không suy diễn bug từ 1 lần chụp ảnh tĩnh" (tiền lệ C-CMS-018/019), nhưng SC Data Accuracy (SC-LDP-19x) đã viết đủ để verify động khi có STG thật | OPEN (non-blocking) | — | Không tự sửa expected result — nếu vibe-test xác nhận tái hiện, đây là bug ứng viên (nghi copy nhầm data demo giữa 2 template khi khai báo nội dung mobile, hoặc lỗi binding nội dung theo viewport) |
| C-CMS-023 | REQ-LDP-040 (SC-LDP-167/168, control Compare modal) | DOC-v1.4-07 `Pasted image.png` | Ảnh chụp modal "So sánh WiFi 7 vs WiFi 6/6E vs WiFi 5" kèm chú thích công cụ design ("Bấm 'button' để hiện... - fullscreen", bong bóng comment) — không phải ảnh chụp thao tác click thật trên kênh, nên chưa chắc chắn 100% nút "FPT Wi-Fi 7 vượt trội thế nào?" (quan sát ở ảnh web chính) có đúng là element trigger modal này không | Chưa hỏi — theo nguyên tắc đã áp dụng cho C-CMS-018 (không suy diễn hành vi từ ảnh tĩnh/annotation) | OPEN (non-blocking) | — | SC-LDP-167/168 vẫn viết đầy đủ, verify trực tiếp trên kênh thật khi vibe-test (không tin vào annotation ảnh) — nếu trigger thật khác, cập nhật lại Analyst Note/Given, không cần sửa Then |
| C-CMS-024 | REQ-LDP-041/045 (SC-LDP-173..182, 229..238) | Gap chủ động, không PRD | Khác Hero Banner của Camera AI (user xác nhận trực tiếp field "CTA chính — Text/URL" qua chat 2026-07-23 (6)), field CMS thật cho từng vị trí CTA của 2 template Campaign Wi-Fi 7 và Internet CHƯA được user/BA xác nhận cụ thể (có thể mỗi vị trí 1 field riêng, hoặc dùng chung 1 field theo section) | Chưa hỏi — mức ưu tiên P1 nhưng không chặn viết SC (nguyên tắc chung "click đúng vị trí → điều hướng đúng đích cấu hình tương ứng" đủ tổng quát để verify khi có STG thật) | OPEN (non-blocking) | — | Không chặn generate-tc — nếu vibe-test/BA xác nhận field cụ thể từng vị trí, cập nhật Analyst Note tương ứng, không cần sửa lại SC |
| C-CMS-028 | REQ-LDP-046 (SC-LDP-239) | DOC-v1.4-15, video thao tác demo | Toggle "Hiển thị" riêng từng section (mới phát hiện qua video) — 2 điểm chưa rõ: (a) tắt Toggle áp dụng NGAY LẬP TỨC hay cần bấm "Lưu/Hoàn thành" mới apply; (b) hành vi thật trên trang ĐÃ XUẤT BẢN (video chỉ quay thao tác trên CMS, không đối chiếu kênh khách hàng) | Chưa hỏi — SC-LDP-239 viết theo nguyên tắc chung (tắt → ẩn khỏi kênh, không mất cấu hình; bật lại → hiện đúng vị trí/nội dung cũ), đủ tổng quát để verify khi có STG thật | OPEN (non-blocking) | 2026-07-31 | Không chặn generate-tc — khi vibe-test/BA xác nhận cơ chế thật (apply ngay vs cần lưu; ảnh hưởng preview vs live), cập nhật Analyst Note/Given tương ứng, không cần sửa lại Then |

### 6.1. Clarification Source Detail
> Xem `requirement_traceability.md §3` (cùng folder).

## 7. Automation Context
- **Framework:** Playwright + TypeScript (xem `10_source-code/`) — CMS là admin subsystem mới, chưa có Page Object nào cho LDP/TAG/USER/RBAC.
- **POM path:** `10_source-code/src/pages/` (cần tạo mới khi implement-automation, sau khi xác nhận URL/route CMS admin trên STG — RISK-CMS-12).
- **Naming convention:** Playwright `getByRole`/`getByLabel`/placeholder theo convention hiện có của project.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.4/ldp/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_analyze-requirements/v1.4/ldp/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_analyze-requirements/v1.4/ldp/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_analyze-requirements/v1.4/ldp/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
> TC được sinh vào **1 workbook chung** `03_test-cases/v1.4/ISC_ecp_v1.4_TC_v1_R1.xlsx` (alias `TC-MASTER-v1.4.xlsx`, `TC-MASTER-LATEST.xlsx`), nhiều sheet theo module — **không tách theo folder module**. Lịch sử generate/review/fix đầy đủ (tất cả module, vì cùng 1 file): xem `../MEMORY.md §9` + `03_test-cases/v1.4/CHANGELOG.md`.

| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.4-15, DOC-v1.4-16 | 2026-08-03 | 26 (SC-LDP-239:4, SC-LDP-240:13, SC-LDP-241:5, SC-LDP-242:4) | `ISC_ecp_v1.4_TC_v1_R1.xlsx` sheet `Test Cases` (TC_01) — Test cũ TC_01.1..81 → nay TC_01.1..107 (26 TC mới chèn giữa theo đúng nhóm Screen/Block, không append cuối) | High:2 (2 TC EG-XSS của SC-240), Medium:20 (SC-239 toàn bộ 4 + SC-240 EP/BVA/DT 11 + SC-241 toàn bộ 5), Low:4 (SC-242 toàn bộ) | **comprehensive (CHỈ 4 SC mới — SC-LDP-239/240/241/242; toàn bộ 238 TC còn lại của LDP KHÔNG đụng, vẫn standard 1-1 mapping — module MIXED-MODE đầu tiên của dự án, xem ghi chú dưới)** | B1 (EP: SC-240 hex 4 + SC-241 dropdown 5 = 9), B2 (BVA: SC-240 upload = 3), B3 (DT: SC-240 override 4 + SC-242 pagination 4 = 8), B4 (ST: SC-239 toggle = 4), B6 (EG: SC-240 XSS = 2) | ✅ 91/100 (2026-08-03) |

**✅ Update 2026-08-03 (2), `/review-tc --module LDP` (Agent mode thật — lần đầu dự án không cap 85/100, xem `11_tc-review/review-report-v1.4.md` §"Recheck — 2026-08-03"):** đọc kỹ toàn bộ 26 TC mới + spot-check ≥25 TC baseline rải đều các Block. 0 CRITICAL. **2 MAJOR mới:** (1) `TC_01.22` ("Xóa LDP Đang chạy — Hủy/Xác nhận", baseline, chưa ai bắt trước đây) thiếu checkpoint cho Step 4 "Bấm lại icon Xóa" (không verify dialog có hiện lại đúng hay không); (2) `TC_01.8-11` (dropdown "Số dòng/trang", mới) Expected chỉ verify label dropdown đổi đúng chữ, KHÔNG verify hiệu ứng thật (số dòng hiển thị) — hành vi cốt lõi mà SC-LDP-241 muốn kiểm. **3 MINOR mới:** `TC_01.79` Title bỏ sót WEBP dù Remark/TC song sinh đều xác nhận rule đủ 3 định dạng; `TC_01.94` dùng giá trị mơ hồ ">100 gói" thay vì boundary cụ thể "101 gói" (không nhất quán với các TC boundary N+1 khác cùng sheet); `TC_01.17` Precondition mâu thuẫn ("LDP 'Đang chạy' nhưng ngoài hiệu lực" — lẽ ra phải là "Hết hạn"). Score = 100-(0×5+2×3+3×1) = **91/100 APPROVED**. **Khuyến nghị:** fix 2 MAJOR trước automation/vibe-test khu vực Danh sách LDP (pagination) + Xóa LDP.

**⚠️ MIXED-MODE — đọc kỹ trước khi review/health-check lần sau:** đây là **module LDP đầu tiên và duy nhất trong dự án ở trạng thái mixed-mode** — sheet `Test Cases` (TC_01) chứa 107 TC gồm 81 TC standard (1-1 mapping, SC-LDP-001..238 phần core admin, KHÔNG đổi trong lần generate này) **+ 26 TC comprehensive** (derived từ 4 SC mới nhất SC-LDP-239/240/241/242, dùng techniques B1/B2/B3/B4/B6 theo rubric riêng). Sheet `Coverage Matrix` (dùng chung với USER+RBAC) nay có thêm 1 nhóm `MODULE LDP — 4 SC` — **chỉ 4 SC này**, KHÔNG phải toàn bộ 242 SC của module LDP. Khi review-tc/health-check chạy sau, KHÔNG được hiểu nhầm "LDP = comprehensive toàn bộ" hay ngược lại "LDP = standard toàn bộ" — phải xét đúng theo từng SC.

**✅ Downstream RESOLVED (2026-08-03, `/generate-tc --version v1.4 --module LDP --regenerate --mode comprehensive`):** 4 SC mới (SC-LDP-239/240/241/242, REQ-LDP-046/047 + REQ-LDP-029 mở rộng) nay đã có đủ 26 TC trong TC-MASTER (sheet `Test Cases`, RTM +2 row cho REQ-LDP-046/047, Coverage Matrix +1 nhóm LDP). Kỹ thuật: unmerge toàn bộ 38 merge trước khi `insert_rows` (2 điểm chèn: trước row17 trong Block "Phân trang" cho SC-241/242, trước row80 cho 2 Block mới "Toggle ẩn/hiện từng Section" + "Cấu hình Nền riêng theo Section" trước Block "Cấu trúc Template có sẵn") rồi remerge theo vị trí mới; regenerate formula cột A/AM/AN/AO cho MỌI dòng bị dịch (kể cả dòng cũ không đổi nội dung) — phát hiện + tự fix 1 lỗi giữa chừng (quy trình blanket-regenerate ban đầu ghi đè nhầm text literal 2 dòng Screen label "Danh sách LDP"/"Tạo/Sửa LDP" bằng formula rỗng, đã khôi phục lại đúng text). **Phát hiện + tự fix 1 lỗi thứ 2, nghiêm trọng hơn, ở sheet RTM:** `insert_rows` tại RTM cũng không tự dịch formula tự tham chiếu (self-reference row-number) cho MỌI dòng REQ phía dưới điểm chèn (row77+) — ban đầu làm sai lệch counts của ~55 REQ ID hoàn toàn KHÔNG liên quan (REQ-CO/COMMON/INET/VOU/EXTRA/PHONGGIAODICH, do các dòng đó nằm sau REQ-LDP-045 trong RTM) dù không hề đụng tới các sheet TC tương ứng — phát hiện qua diff 2 lần recalc LibreOffice (bản gốc chưa sửa vs bản đã sửa), đã fix bằng regex thay thế token self-reference `$B{old_row}`/`F{old_row}`/`E{old_row}` → `$B{new_row}`/... cho toàn bộ dòng bị dịch (79→158), verify lại diff = 0 sai khác ngoài 3 REQ cố ý thay đổi (LDP-029/046/047). Verify LibreOffice headless recalc thật (2 lần độc lập, đối chiếu bản gốc chưa sửa): Dashboard `Test Cases`=107 (81→107), Summary!C17=541 (515→541), RTM Tổng=562 (536→562, đúng = +9 LDP-029 + 4 LDP-046 + 13 LDP-047), 0 lỗi `#REF!`/`#NAME?`/`#VALUE!` MỚI phát sinh toàn workbook (fragment `TC-CMS-v1.4.xlsx` giữ nguyên 6 lỗi `#NAME?` pre-existing ở TAG/USER/RBAC I3/C4, không liên quan), 0 duplicate Testcase ID (541/541 unique). Đã sync cả 4 file: `ISC_ecp_v1.4_TC_v1_R1.xlsx`, `TC-MASTER-v1.4.xlsx`, `03_test-cases/TC-MASTER-LATEST.xlsx` (md5 khớp 100% cả 3), `fragments/TC-CMS-v1.4.xlsx`. **Next:** `/review-tc --recheck --module LDP` cho riêng 26 TC mới (99/100 hiện có STALE đúng phần này, phần 238 TC còn lại không cần review lại vì không đổi nội dung).

## 10. ID Renumber Log (2026-07-21 — 1-SC-1-Objective split)
**Lý do:** phát hiện 14 SC (và TC tương ứng, standard mode 1-1 mapping) gộp nhiều field/target độc lập vào 1 dòng, vi phạm nguyên tắc "1 SC/TC = 1 Objective" — mỗi field/target có validate/escape/kết quả độc lập, có thể pass/fail riêng biệt nhưng bị gộp chung 1 kết quả tổng. Ví dụ điển hình: SC-LDP-061 (cũ) "Nhập chuỗi 10.000 ký tự vào field Tên chiến dịch/Mục tiêu trang/URL Slug level 3" gộp 3 field khác nhau vào 3 step của 1 SC — nay tách thành SC-LDP-069/070/071, mỗi SC 1 field. Đã tách 14 SC → 34 SC, renumber tuần tự toàn bộ ID phía sau trong LDP/USER/RBAC. TAG không đổi (không có vi phạm).

**Nguyên tắc tách áp dụng:** tách khi các field/target là **độc lập** (implementation/validate/escape riêng, pass/fail không phụ thuộc nhau — vd nhiều field text khác nhau, nhiều trạng thái dữ liệu khác nhau, nhiều lớp bảo vệ FE/BE khác nhau). KHÔNG tách khi cùng 1 cơ chế/đối tượng test theo nhiều input chỉ để chứng minh 1 tính chất chung (vd SC-LDP-011 real-time sync 1 mockup phản ứng nhiều field nguồn — giữ nguyên vì đó là 1 cơ chế kỹ thuật duy nhất; SC-LDP-034..037 4 Case thời gian hiệu lực — giữ nguyên theo case vì mỗi case là 1 tổ hợp input duy nhất trên cùng 1 LDP, không phải nhiều target độc lập; SC-RBAC-006 3 role non-SuperAdmin — giữ gộp vì cùng 1 assertion "ẩn hẳn", đúng equivalence class).

### LDP (61 SC → 74 SC, +13)
| ID cũ | ID mới | Ghi chú |
|-------|--------|---------|
| SC-LDP-001..013 | SC-LDP-001..013 | Không đổi |
| SC-LDP-014 | SC-LDP-014, SC-LDP-015 | Tách: sai định dạng / quá dung lượng |
| SC-LDP-015..024 | SC-LDP-016..025 | Dịch +1 |
| SC-LDP-025 | SC-LDP-026, SC-LDP-027 | Tách: bật lại trong hiệu lực / ngoài hiệu lực |
| SC-LDP-026..027 | SC-LDP-028..029 | Dịch +2 |
| SC-LDP-028 | SC-LDP-030, 031, 032, 033 | Tách: 4 field bắt buộc riêng |
| SC-LDP-029..052 | SC-LDP-034..059 | Dịch +5 (051 tách bên dưới nằm trong range này) |
| SC-LDP-051 (nằm trong range trên) | SC-LDP-056, 057, 058 | Tách: Video / Đánh giá / Giải thưởng — 3 khối UI độc lập |
| SC-LDP-054..058 | SC-LDP-060..064 | Dịch +6 |
| SC-LDP-059 | SC-LDP-065, 066, 067, 068 | Tách: dialog+xóa "Đang chạy" / xóa "Hết hạn" / xóa "Nháp" / xóa "Tạm ẩn" |
| SC-LDP-061 | SC-LDP-069, 070, 071 | Tách: 3 field maxlength độc lập (case ví dụ gốc phát hiện lỗi) |
| SC-LDP-062 | SC-LDP-072, 073 | Tách: XSS Tên chiến dịch / XSS Mục tiêu trang |
| SC-LDP-063 | SC-LDP-074 | Dịch +11 |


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
- **LDP** Block "Bảng danh sách" (1 SC), "Phân trang" (1 SC), "Popup Form đăng ký/thu Lead" (1 SC) — mỗi Block là 1 khu vực UI thật, độc lập, tái sử dụng được (list header/pagination/popup form là pattern phổ biến tách riêng) — không có Block/chủ đề nào phù hợp để gộp mà không gây gượng ép.
