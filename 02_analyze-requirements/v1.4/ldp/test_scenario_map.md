# Test Scenario Map — v1.4 (module LDP — Landing Page)

> Tách từ `test_scenario_map.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30, theo yêu cầu user tách CMS thành các folder module riêng (LDP/TAG/USER/RBAC), đối xứng với `phonggiaodich/`. Lịch sử phân tích đầy đủ trước khi tách: xem `../MEMORY.md` (bản CMS gộp cũ, giữ lại làm index).

## Tổng quan
- Tổng số scenarios: 242 (NEW: 241, MODIFIED: 1 [SC-LDP-024], CARRIED: 0). Chi tiết lịch sử tăng trưởng qua từng đợt cập nhật: xem `../MEMORY.md` §Module Summary + §3 Module Summary (LDP row).
- Phân bổ priority: P1: 114 | P2: 110 | P3: 18
- **✅ Update 2026-08-03 (`/analyze-requirements --update`, DOC-v1.4-16):** +3 SC mới (SC-LDP-240/241/242) từ URD mới quan sát demo HTML qua Playwright — 1 gap hoàn toàn mới (Nền riêng theo Section, SC-LDP-240) + 2 gap Dropdown/Button completeness ở màn Danh sách LDP (SC-LDP-241/242). Phần còn lại của tài liệu (§4-9 field-level 3 template + §10 màn Danh sách) chủ yếu CORROBORATE mạnh cho Block Definitions đã có — xem ghi chú "Corroborated (DOC-v1.4-16)" rải rác trong các Block bên dưới. Chi tiết đầy đủ: `../ldp/MEMORY.md` §4.1 REQ-LDP-047 + §6 cập nhật C-CMS-016/017.
- **✅ Update 2026-08-03 (2, `/health-check` run #4 fix drift):** dòng tổng ở trên trước đây ghi 241/P2:109 — thiếu 1 đơn vị vì SC-LDP-239 (P2, thêm ở đợt 2026-07-31 DOC-v1.4-15) chưa từng được cộng vào. Đã sửa lại đúng 242/P2:110, khớp `requirement_traceability.md` + đếm trực tiếp ID range SC-LDP-001..242 (0 gap/trùng).

## Block Definitions (Screen → Block → Fields/Rules)

## Block Definitions (Screen → Block → Fields/Rules) — retrofit 2026-07-22, rule gộp cập nhật 2026-07-22 (2)

> **Mục đích:** Formalize đơn vị review nhỏ nhất mà QA dùng để check "TC đã đủ chưa" — thay vì chỉ
> phát hiện ad-hoc lúc generate-tc, Block được xác định NGAY tại bước phân tích, là 1 nguồn sự thật
> cố định mà generate-tc/review-tc dùng lại mọi lần. Mỗi Block = 1 khu vực chức năng riêng biệt trên
> 1 màn hình (vd: bảng danh sách, bộ lọc tìm kiếm, form tạo/sửa, khu vực actions, dialog xác nhận).
>
> **Khi nào tách 1 Block riêng:** gộp field/cột/action vào cùng 1 Block theo 1 trong 3 tiêu chí (ưu
> tiên gộp hơn tách nhỏ — hạn chế Block/Screen chỉ có 1 Scenario/TC): (1) field/cột liên quan chặt,
> gần nhau; (2) nút/action gần nhau hoặc cùng nhóm thao tác; (3) chức năng tương tự cùng chủ đề dù
> rải rác nhiều chỗ (vd Bảo mật, Phân quyền). 1 Block chỉ thuộc đúng 1 Screen — không gộp xuyên Screen;
> nếu nhiều Screen nhỏ cùng chủ đề thì sửa lại ranh giới Screen, không biến Screen thành Block (đầy đủ
> tại `analyze-requirements/references/init.md` §Xác định Screen/Block). Khu vực chỉ có 1 field/action
> đơn lẻ, không khớp tiêu chí nào → để `Block = —` (áp dụng chung cho cả Screen), ghi chú ngay dưới
> tiêu đề Screen. **Retrofit note:** section này được bổ sung 2026-07-22 theo yêu cầu update template
> skill 2026-07-21, KHÔNG đổi bất kỳ nội dung SC/REQ/Given/When/Then/Priority/Lifecycle nào đã có.
> **Update 2026-07-22 (2), `/analyze-requirements --update` theo rule gộp Block mới (3 tiêu chí trên):**
> rà lại toàn bộ Module tìm Block/Screen chỉ có 1 Scenario — 3 merge áp dụng (USER: Validate Email
> trùng + Mật khẩu mặc định → 1 Block "Bảo mật tài khoản"; USER: CMS Sidebar + API Backend (menu Người
> dùng) → 1 Screen Double-Gate 2 Block; RBAC: CMS Sidebar & Actions + API Backend Lớp 2 → 1 Screen
> Double-Gate 2 Block), lý do merge + case KHÔNG merge (LDP Bảng danh sách/Phân trang/Popup Form,
> TAG 3 Screen đơn lẻ, USER Đăng nhập CMS) — xem `MEMORY.md §11`. KHÔNG đổi nội dung SC/REQ/Given/
> When/Then/Priority/Lifecycle nào, chỉ đổi cột Screen/Block + cấu trúc Block Definitions.


### Module LDP — Landing Page

#### Screen: Danh sách LDP

##### Block: Bảng danh sách

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | TÊN TRANG (CAMPAIGN) | Tên chiến dịch LDP |
| 2 | TEMPLATE | Tên template đã chọn khi tạo (hoặc "Tùy chỉnh" nếu dựng từ component) |
| 3 | URL | URL Route đầy đủ (`fpt.vn/...`) |
| 4 | THỜI GIAN HIỆU LỰC | Khoảng Start–End Date, hoặc không giới hạn nếu để trống |
| 5 | LẦN SỬA CUỐI | Timestamp lần cập nhật gần nhất |
| 6 | TRẠNG THÁI | 1 trong 4: Đang chạy / Hết hạn / Nháp / Tạm ẩn |
| 7 | HIỂN THỊ | Toggle bật/tắt, hoặc "—" nếu trạng thái không có Toggle (Nháp/Hết hạn) |
| 8 | THAO TÁC | Icon Sửa + Icon Xóa |

**Source Quote:**
> `danh sach LDP.png`: bảng 8 cột TÊN TRANG (CAMPAIGN)/TEMPLATE/URL/THỜI GIAN HIỆU LỰC/LẦN SỬA CUỐI/TRẠNG THÁI/HIỂN THỊ/THAO TÁC.

**Source Location:** `DOC-v1.4-03 danh sach LDP.png`

**Analyst Note:** Gap PRD hoàn toàn (PRD text chỉ nói "hiển thị list danh sách LDP"), completeness cột phát hiện qua ảnh UI thật — cùng root-cause class với BUG-004 (thiếu cột "Loại gói" ở PROMO v1.3), nên chốt luôn thành 1 Block riêng để review-tc không bỏ sót cột. **✅ Corroborated (DOC-v1.4-16, 2026-08-03):** URD mới (quan sát demo qua Playwright) liệt kê ĐÚNG 8 cột cùng tên/thứ tự "TÊN TRANG (CAMPAIGN)/TEMPLATE/URL/THỜI GIAN HIỆU LỰC/LẦN SỬA CUỐI/TRẠNG THÁI/HIỂN THỊ/THAO TÁC" — nguồn độc lập thứ 2 (khác `danh sach LDP.png` DOC-v1.4-03), củng cố hoàn toàn completeness cột. Không đổi SC-LDP-060.

**Scenarios liên quan:** SC-LDP-060

##### Block: Bộ lọc & Tìm kiếm

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Dropdown "Tất cả template" | Lọc theo Template, mặc định "Tất cả template" |
| 2 | Dropdown "Tất cả trạng thái" | Lọc theo 1 trong 4 trạng thái, mặc định "Tất cả trạng thái" |
| 3 | Ô "Tìm tên trang / URL..." | Search theo Tên trang hoặc URL |

**Source Quote:**
> `danh sach LDP.png`: search "Tìm tên trang / URL...", dropdown "Tất cả template", dropdown "Tất cả trạng thái".

**Source Location:** `DOC-v1.4-03 danh sach LDP.png`

**Analyst Note:** 3 control độc lập trên cùng thanh filter/search — mỗi cái có thể pass/fail riêng. **Update 2026-07-22 (3):** dropdown "Tất cả template" (#1) trước đây chỉ có SC test hành vi filter (SC-LDP-061) — bổ sung SC-LDP-075 verify bản thân dropdown hiển thị đủ/đúng danh sách giá trị (option-list completeness, gap phát hiện theo tiền lệ BUG-004 nhưng ở cấp dropdown thay vì cột bảng — xem rule mới ở `analyze-requirements/references/init.md`). **⚠️ Reverted 2026-07-23:** đã thử sửa 6→7 mục (thêm "Custom HTML") dựa trên design prototype `DOC-v1.4-04` (2026-07-22 (6)) nhưng user phát hiện chính design system đang có nhiều chỗ chưa cập nhật đúng (độ tin cậy thấp hơn ban đầu đánh giá) — **revert về nguyên trạng 6 mục**, không dùng design prototype làm căn cứ sửa expected result cho tới khi có nguồn đáng tin cậy hơn (BA xác nhận trực tiếp hoặc UI thật trên STG). Xem `C-CMS-016` (REVERTED) trong `MEMORY.md §6`. **⚠️ Bổ sung bằng chứng 2026-08-03 (DOC-v1.4-16), KHÔNG tự sửa SC-LDP-075:** URD mới (quan sát demo qua Playwright, độc lập với DOC-v1.4-04) liệt kê nguyên văn "Các lựa chọn: Tất cả template, LDP Internet, LDP SA, LDP Camera AI, LDP Campaign Wi-Fi 7, LDP Thu Lead, Custom HTML" — TRÙNG với 7 mục design prototype đã bị revert. Đây vẫn là 1 quan sát khác của CÙNG demo HTML gốc (không phải STG/BA), nên theo đúng nguyên tắc đã chốt 2026-07-23 KHÔNG đủ điều kiện tự sửa SC-LDP-075 — nhưng đủ mạnh để cần BA/QC xác nhận sớm. Đã cập nhật `C-CMS-016` với bằng chứng mới, giữ nguyên status hiện có (giữ 6 mục) — xem `MEMORY.md §6`.

**Scenarios liên quan:** SC-LDP-061, SC-LDP-062, SC-LDP-063, SC-LDP-075

##### Block: Phân trang

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Dropdown "10 / trang" | Đổi số dòng hiển thị/trang — 4 giá trị: 5/10/20/50 |
| 2 | Nút prev/next | Chuyển trang; disable khi chỉ có 1 trang (không có trang trước/sau) |
| 3 | Label "Hiển thị X–Y / Z landing page" | Cập nhật đúng theo trang/số dòng hiện tại |

**Source Quote:**
> `danh sach LDP.png`: footer "Hiển thị 1–4 / 4 landing page" + "10 / trang" + prev/next.

**Source Location:** `DOC-v1.4-03 danh sach LDP.png`

**✅ Corroborated + bổ sung field mới (DOC-v1.4-16, 2026-08-03):** URD mới liệt kê rõ dropdown "Số dòng/trang" có đúng **4 giá trị: 5/10/20/50** (`10 / trang` mặc định) + xác nhận minh thị "Previous và Next bị vô hiệu hóa khi chỉ có một trang". SC-LDP-064 hiện có chỉ test hành vi đổi trang chung chung (Given giả định "nhiều bản ghi hơn 1 trang"), CHƯA từng verify (a) bản thân dropdown liệt kê đủ 4 giá trị (cùng lớp gap Dropdown/Enum option-list completeness đã áp dụng cho SC-LDP-075) và (b) trạng thái disable của Previous/Next khi chỉ có ĐÚNG 1 trang (Given ngược lại, cần data set khác) — 2 gap NEW độc lập với SC-LDP-064 (pass/fail không phụ thuộc nhau) → **+SC-LDP-241 (dropdown completeness) + SC-LDP-242 (disable state khi 1 trang)**.

**Scenarios liên quan:** SC-LDP-064, SC-LDP-241, SC-LDP-242

##### Block: Trạng thái & Toggle hoạt động

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Trạng thái "Đang chạy" | Có Toggle bật; tắt → popup xác nhận → "Tạm ẩn" |
| 2 | Trạng thái "Hết hạn" | Cột HIỂN THỊ = "—", không có Toggle |
| 3 | Trạng thái "Nháp" | Không có Toggle |
| 4 | Trạng thái "Tạm ẩn" | Có Toggle tắt; bật lại → popup xác nhận → "Đang chạy" (nếu trong hiệu lực) hoặc tự "Hết hạn" (nếu ngoài hiệu lực) |

**Source Quote:**
> "BR11 Cấu trúc 4 trạng thái hoạt động của Landing Page: ... Đang chạy ... Hết hạn ... Nháp ... Tạm ẩn ... Hành vi bật lại ... Tự động hết hạn ..." (full quote xem SC-LDP-023..028 Source Detail phía dưới)

**Source Location:** `DOC-v1.4-01 §III.1.b BR11, page 7` + `DOC-v1.4-03 danh sach LDP.png` (cột HIỂN THỊ "—") + `DOC-v1.4-05 Screenshot From 2026-07-23 08-33-13.png/08-34-33.png` (nguyên văn dialog tắt Toggle + toast — enrichment 2026-07-23 (2), không đổi ý nghĩa SC) + `DOC-v1.4-16 §10.1/10.5/10.6` (nguồn thứ 3 độc lập, corroborate 2026-08-03, xem note dưới)

**✅ Corroborated (DOC-v1.4-16, 2026-08-03):** Nguồn thứ 3 độc lập (URD quan sát demo qua Playwright) khớp verbatim với nội dung đã ghi cho SC-LDP-023: tiêu đề dialog "Tắt Landing Page?" + nội dung "Trang '[Tên trang]' sẽ bị tạm ẩn. Bạn có thể bật lại bất kỳ lúc nào." + nút Hủy/Xác nhận. Cũng xác nhận rõ "Landing Page Hết hạn và Nháp hiển thị dấu '—' tại cột HIỂN THỊ; demo không cung cấp switch cho các bản ghi này" — khớp đúng SC-LDP-024/025. Không đổi SC nào, chỉ củng cố độ tin cậy.

**Scenarios liên quan:** SC-LDP-023, SC-LDP-024, SC-LDP-025, SC-LDP-026, SC-LDP-027, SC-LDP-028

##### Block: Xóa LDP

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Icon Xóa (cột THAO TÁC) | Áp dụng mọi trạng thái (không giới hạn Nháp/Hết hạn) |
| 2 | Dialog xác nhận | "Xóa Landing Page?" + "Trang '[Tên trang]' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." + nút Hủy/Xác nhận |

**Source Quote:**
> Dialog xóa (user confirm chat 2026-07-20 (3)): "Xóa Landing Page?" / "Trang '[Tên trang]' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." / nút Hủy + Xác nhận, áp dụng mọi trạng thái.

**Source Location:** `DOC-v1.4-03 danh sach LDP.png + user confirm chat 2026-07-20 (3)` + `DOC-v1.4-16 §10.4/10.6` (nguồn thứ 2 độc lập, corroborate 2026-08-03)

**✅ Corroborated (DOC-v1.4-16, 2026-08-03):** URD mới khớp verbatim 100% với dialog xóa đã ghi: tiêu đề "Xóa Landing Page?" + nội dung "Trang 'Khuyến mãi Internet Tháng 5' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." (cùng dùng tên bản ghi mẫu "Khuyến mãi Internet Tháng 5" như test_data_catalog.md) + nút Hủy/Xác nhận. Cũng xác nhận minh thị "Demo quan sát được chỉ có hai action trên từng dòng là Sửa và Xóa. Không quan sát thấy action Xem trước, Nhân bản hoặc Xuất bản trực tiếp" — củng cố phạm vi 2 action đã giả định đúng ở REQ-LDP-029. Không đổi SC nào.

**Scenarios liên quan:** SC-LDP-065, SC-LDP-066, SC-LDP-067, SC-LDP-068

##### Block: Xem chi tiết (Detail Drawer)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Click vào dòng LDP (ngoài vùng icon Sửa/Xóa/Toggle) | Mở drawer chi tiết bên phải màn hình |
| 2 | Nội dung drawer (read-only) | 6 mục: Tên chiến dịch, URL, Mục tiêu, Thời gian hiệu lực, Lần sửa cuối (+ tên người sửa), Trạng thái (badge) |
| 3 | Nút "Chỉnh sửa" (cuối drawer) | Chuyển sang màn sửa LDP |

**Source Quote:**
> `Screenshot From 2026-07-23 08-33-00.png`: drawer chi tiết hiện đúng 6 mục TÊN CHIẾN DỊCH/URL/MỤC TIÊU/THỜI GIAN HIỆU LỰC/LẦN SỬA CUỐI/TRẠNG THÁI + nút "Chỉnh sửa".

**Source Location:** `DOC-v1.4-05 Screenshot From 2026-07-23 08-33-00.png`

**Analyst Note:** PRD hoàn toàn không nhắc tính năng này — 1 SC duy nhất (thấp rủi ro, read-only) nhưng vẫn tách Block riêng (không gộp vào "Bảng danh sách") vì đây là 1 khu vực UI/tương tác thật độc lập (drawer riêng, trigger riêng), giống case "Phân trang" đã giữ riêng ở trên.

**Scenarios liên quan:** SC-LDP-076

#### Screen: Tạo/Sửa LDP

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể):** SC-LDP-001, SC-LDP-002, SC-LDP-003 (workflow tạo/sửa tổng quát — SC-LDP-003 cụ thể hóa 2026-07-23 (7): preload đúng theo từng loại field, xem Source Detail), SC-LDP-012 (BR04 RTE không giới hạn ký tự — áp dụng mọi ô RTE, không riêng field nào), SC-LDP-020 (BR08 so sánh cấu trúc 3 component gói cước — cross-block), SC-LDP-021 (BR09 text editor tùy biến — áp dụng mọi ô nhập), SC-LDP-022 (BR10 sửa tên section trực tiếp), SC-LDP-029 (cho tạo trùng section), SC-LDP-074 (XSS Rich Text Editor — áp dụng nhiều field RTE khác nhau, không riêng 1 block), **SC-LDP-130 (MỚI, 2026-07-23 (7) — Sửa LDP đang "Đang chạy" không được mất cấu hình khác/không tự đổi trạng thái, gap chủ động theo tiền lệ BUG-003)**.

##### Block: Thông tin cơ bản & URL Route

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Tên chiến dịch | Bắt buộc (Y), Text, không giới hạn ký tự công bố |
| 2 | URL Slug (Subpath Prefix) | Bắt buộc (Y), Select — cấp 2 |
| 3 | URL Slug (level 3) | Bắt buộc (Y), Text nhập tay — cấp 3 |
| 4 | Mục tiêu trang | Bắt buộc (Y), Text |
| 5 | Cấu trúc URL Route | 1 cấp `fpt.vn/` (khi bỏ trống level 3) hoặc 2-3 cấp `fpt.vn/{subpath}/{slug}` |
| 6 | Chuẩn hóa URL khi lưu | Tự động loại bỏ ký tự `/` dư thừa |
| 7 | Unique URL Check | Chặn lưu nếu trùng (kiểm tra DB) + quy trình vận hành verify thủ công 404 |

**Source Quote #1 (Screen Description STT1-4):**
> "1 Tên chiến dịch Y Text Tên của chiến dịch Landing Page để quản lý nội bộ." "2 URL Slug (Subpath Prefix) Y Select Chọn nhóm đường dẫn cấp 2 tứ danh mục có sẵn trên Dropdown..." "3 URL Slug (level 3) Y Text Nhập tay phần đường dẫn chi tiết cấp 3 của Landing Page" "4 Mục tiêu trang Y Text Mục tiêu của Landing Page..."

**Source Location #1:** `DOC-v1.4-01 §III.1.c "Bảng mô tả trường thông tin", STT1-4, page 8`

**Source Quote #2 (BR01):**
> "BR01 Cấu trúc và tính duy nhất của URL Route LDP: - Landing Page hỗ trợ cấu trúc URL 1 cấp hoặc 2,3 cấp sau tên miền fpt.vn/... - Khi lưu, hệ thống tự động chuẩn hóa đường dẫn (loại bỏ ký tự / dư thừa). - Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu."

**Source Location #2:** `DOC-v1.4-01 §III.1.b BR01, page 5`

**Analyst Note:** Gộp 4 field bắt buộc của cùng khu vực "Thông tin chiến dịch" với rule URL Route (BR01) vì 2 trong 4 field (URL Slug Prefix + level 3) chính là input cấu thành URL Route — cùng 1 khu vực form, test "đủ/thiếu" như 1 đơn vị. Đây cũng là block rủi ro cao nhất (XSS/maxlength) vì render trực tiếp ra URL + trang khách hàng thật.

**Scenarios liên quan:** SC-LDP-004, SC-LDP-005, SC-LDP-006, SC-LDP-007, SC-LDP-030, SC-LDP-031, SC-LDP-032, SC-LDP-033, SC-LDP-069, SC-LDP-070, SC-LDP-071, SC-LDP-072, SC-LDP-073, **SC-LDP-129 (MỚI, 2026-07-23 (7) — self-exclusion Unique URL Check khi Sửa)**

##### Block: Thời gian hiệu lực & Redirect

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Thời gian hiệu lực (Start/End) | Optional (N), Date Range, End ≥ Start |
| 2 | Case 1: để trống cả 2 | LDP luôn chạy không giới hạn thời gian |
| 3 | Case 2: điền đủ cả 2 | Trước Start → Tạm ẩn; trong khoảng → hiển thị; sau End → tự Hết hạn + redirect |
| 4 | Case 3: chỉ điền Start | Trước Start → Tạm ẩn; từ Start trở đi → chạy vĩnh viễn |
| 5 | Case 4: chỉ điền End | Chạy ngay khi Xuất bản; tự dừng đúng End |
| 6 | Redirect khi hết hạn | Optional (N), Text (URL), default "/" nếu để trống |

**Source Quote #1 (BR02):**
> "BR02 Quản lý Trạng thái Hiệu lực (Validity & Expiration): - Ngày kết thúc (End Date) phải lớn hơn hoặc bằng ngày bắt đầu (Start Date). - Trạng thái kích hoạt... - Xử lý khi Hết hạn: ... hệ thống tự động chuyển hướng (301 Redirect) về đường dẫn đã được cấu hình tại trường "Redirect khi hết hạn" (mặc định là trang chủ / nếu để trống)."

**Source Location #1:** `DOC-v1.4-01 §III.1.b BR02, page 6`

**Source Quote #2 (STT5-6, 4 Case):**
> "5 Thời gian hiệu lực N Date Range ... Case 1: Để trống cả... Case 2: Điền đầy đủ cả... Case 3: Chỉ điền [Ngày bắt đầu]... Case 4: Để trống [Ngày bắt đầu], chỉ điền [Ngày kết thúc]..." "6 Redirect khi hết hạn N Text (URL) ... (Defalut chuyển hướng về trang chủ "/")."

**Source Location #2:** `DOC-v1.4-01 §III.1.c STT5-6, page 8-9`

**Scenarios liên quan:** SC-LDP-008, SC-LDP-009, SC-LDP-010, SC-LDP-034, SC-LDP-035, SC-LDP-036, SC-LDP-037, SC-LDP-038

##### Block: SEO & Chia sẻ mạng xã hội

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | SEO Snippet Mockup | Real-time sync theo URL/Meta Title/Meta Description |
| 2 | Meta Title | Optional (N), Text, giới hạn cứng 60 ký tự |
| 3 | Meta Description | Optional (N), Textarea, giới hạn cứng 150-160 ký tự |
| 4 | OG Image | Optional (N), Upload JPEG/PNG/WEBP, tối đa 2MB |

**Source Quote #1 (BR03):**
> "BR03 Xem trước Snippet SEO thời gian thực (Real-time SEO Preview): Hộp mockup Xem trước kết quả tìm kiếm Google (SEO Snippet Mockup) phải tự động đồng bộ hóa thời gian thực (Real-time sync) các giá trị tại các trường: URL, Meta Title và Meta Description."

**Source Location #1:** `DOC-v1.4-01 §III.1.b BR03, page 6`

**Source Quote #2 (BR05 + STT8/10):**
> "BR05 Tải ảnh chia sẻ OG Image: "Upload" để tải lên tệp ảnh định dạng (JPEG, PNG, WEBP), dung lượng tối đa 2MB." "8 Meta Title N Text ... (giới hạn 60 kí tự)." "10 Meta Description N Textarea ... (giới hạn 150-160 kí tự)."

**Source Location #2:** `DOC-v1.4-01 §III.1.b BR05, page 6` + `§III.1.c STT8 & STT10, page 9-10`

**Scenarios liên quan:** SC-LDP-011, SC-LDP-013, SC-LDP-014, SC-LDP-015, SC-LDP-039, SC-LDP-040

##### Block: Cấu hình hiển thị trang

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Màu nền toàn trang | Optional (N), Hex/Color Picker, default #FFFFFF, chỉ áp dụng Body (không ảnh hưởng Header/Footer) |
| 2 | Mobile Responsive (Grid) | Section Grid 3-4 cột → tự chuyển 1 cột hoặc Slider trên Mobile |
| 3 | Mobile Responsive (Hero Banner) | Có thể upload ảnh Mobile riêng, hoặc tự responsive từ ảnh Desktop |

**Source Quote #1 (BR07):**
> "BR07 Màu nền toàn trang (Page Background): - Hệ thống hỗ trợ cấu hình Màu nền toàn trang áp dụng cho phần thân (Body)... không ảnh hưởng đến Header và Footer. - Nếu bỏ trống thì tự lấy màu mặc định #FFFFFF"

**Source Location #1:** `DOC-v1.4-01 §III.1.b BR07, page 6`

**Source Quote #2 (BR06):**
> "BR06 Tối ưu hiển thị trên Thiết bị Di động (Mobile Responsive): - Giao diện LDP khi hiển thị trên Mobile tự động chuyển đổi các phần bố cục dạng lưới (Grid) 3-4 cột sang dạng 1 cột... - Riêng đối với các Banner lớn... hệ thống hỗ trợ trường tải lên ảnh riêng cho Mobile..."

**Source Location #2:** `DOC-v1.4-01 §III.1.b BR06, page 6`

**✅ Corroborated (DOC-v1.4-16, 2026-08-03):** §4 STT6 URD mới xác nhận field "Màu nền toàn trang (color picker và mã màu)" tồn tại đúng ở khu vực "Thông tin trang" dùng chung mọi template — khớp BR07. Không đổi SC. **⚠️ Xem thêm Block mới ngay dưới "Cấu trúc Template có sẵn"** — URD mới phát hiện field HOÀN TOÀN KHÁC: mỗi SECTION riêng lẻ (không phải toàn trang) cũng có "Nền section" (Màu nền + Ảnh nền) riêng, độc lập với BR07.

**Scenarios liên quan:** SC-LDP-016, SC-LDP-017, SC-LDP-018, SC-LDP-019

##### Block: Cấu hình Nền riêng theo Section (NEW 2026-08-03, gap chủ động qua URD mới DOC-v1.4-16)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Màu nền (per-section) | Color picker/Text, áp dụng riêng cho 1 section |
| 2 | Ảnh nền (per-section) | Upload, áp dụng riêng cho 1 section |
| 3 | Độc lập với Màu nền toàn trang (BR07) | 2 cơ chế riêng biệt, không xung đột/ghi đè nhau |

**Source Quote:** không có trong PRD.
> (gap) — quan sát lặp lại nhất quán ở gần như MỌI section nội dung (trừ Hero Banner và Sticky Bottom Bar, có nhóm "BACKGROUND & HÌNH ẢNH" riêng) trên cả 3 template: mỗi section đều mở đầu bằng nhóm "Nền section" gồm "Màu nền" (Color picker/Text) + "Ảnh nền" (Text input/Upload) — ví dụ §6.2 "Công nghệ nổi bật", §6.3 "Chi tiết FPT Camera AI", §6.4 "Các gói cước camera", §6.6 "Thương hiệu & Giải thưởng", §6.7/7.9/8.9 "FAQ Accordion", §7.2/8.2 "Dải Countdown độc lập", §7.3 "USP Công nghệ Wi-Fi 7", §7.4/8.4 "Các gói cước", §7.5 "Bảng so sánh thế hệ Wi-Fi", §7.6 "Đối tượng mục tiêu", §7.7/8.6 "Video Review", §8.3 "Ưu đãi, tiện ích", §8.7 "Hướng dẫn thủ tục đăng ký", §8.8 "Ưu đãi khuyến mãi" — tổng ~19 lần xuất hiện xuyên suốt cả 3 template, đều đúng 1 khuôn mẫu 2 field giống hệt nhau.

**Source Location:** `DOC-v1.4-16 §6.2-6.4/6.6-6.7, §7.2-7.7/7.9, §8.2-8.4/8.6-8.9 (danh sách đầy đủ xem Source Detail SC-LDP-240)`

**Analyst Note:** Khác hẳn BR07 "Màu nền toàn trang" (REQ-LDP-008, chỉ áp dụng phần thân Body của TOÀN TRANG, không ảnh hưởng Header/Footer, mặc định `#FFFFFF` khi trống) — đây là 1 lớp cấu hình nền THỨ HAI, phạm vi hẹp hơn (riêng từng section), hoàn toàn không được PRD (DOC-v1.4-01) nhắc tới ở bất kỳ mức nào. Vì đây là 1 pattern lặp lại đồng nhất (không phải field đặc thù riêng section nào), giữ 1 SC duy nhất theo đúng nguyên tắc đã áp dụng cho BR09 (SC-LDP-021 "áp dụng chung mọi ô nhập liệu") — test 1 section đại diện đủ để xác nhận cơ chế, không cần lặp lại cho cả 19 vị trí.

**Scenarios liên quan:** SC-LDP-240

##### Block: Cấu trúc Template có sẵn

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Template LDP Camera AI | 8 section |
| 2 | Template LDP Campaign Wi-Fi 7 | 9 section |
| 3 | Template LDP Internet | 10 section |
| 4 | Template LDP SA - FPT Play | 9 section |
| 5 | Template LDP Thu Lead | 11 section |

**Source Quote:**
> "1. Template: LDP Camera AI (8 Sections)" · "2. Template: LDP Campaign Wi-Fi 7 (9 Sections)" · "3. Template: LDP Internet (10 Sections)" · "4. Template: LDP SA - FPT Play (9 Sections)" · "5. Template: LDP Thu Lead (11 Sections)"

**Source Location:** `DOC-v1.4-01 §VI.B.1-5, page 25-45`

**✅ Corroborated, củng cố thêm bằng chứng cho C-CMS-017 (DOC-v1.4-16, 2026-08-03, KHÔNG tự sửa SC):** URD mới đếm trực tiếp số section trong NỘI DUNG/EDITOR (không phải badge ở bước chọn template) cho cả 3 template trong phạm vi: Camera AI = 8 (khớp PRD), Campaign Wi-Fi 7 = 9 (khớp PRD), **Internet = 10 (khớp PRD, xem §8 "Tổng số section quan sát được: 10")** — đây là bằng chứng THỨ 2 (sau `DOC-v1.4-08`, trang Internet đã publish thật) cho thấy số section THẬT của Internet = 10 đúng như PRD, KHÁC với số 11 mà badge ở bước chọn template (`DOC-v1.4-05` + `DOC-v1.4-15`) hiển thị — càng củng cố giả thuyết "badge chọn template bị hard-code sai" hơn là "PRD sai". SA-FPT Play/Thu Lead ngoài phạm vi URD này (§9 ghi rõ) nên không có thêm bằng chứng. Vẫn GIỮ NGUYÊN SC-LDP-043/044/045 theo đúng quyết định 2026-07-31 (chỉ ghi nhận, không tự sửa) — xem `C-CMS-017` cập nhật trong `MEMORY.md §6`.

**Scenarios liên quan:** SC-LDP-041, SC-LDP-042, SC-LDP-043, SC-LDP-044, SC-LDP-045

##### Block: Component Card gói cước tiêu chuẩn

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Tên gói | Disable, không sửa được (đồng bộ PDH) |
| 2 | Giới hạn số gói | Tối đa 100 gói |
| 3 | Phân Tab | Ẩn thanh chọn Tab khi chỉ có 1 tab |

**Source Quote:**
> "Khối card gói cước hiển thị được lấy data từ PDH (giới hạn 100 gói) ... - Tên gói, (trường này không cho chỉnh sửa disable) ... Lưu ý: - Khi từ 2 tab trở lên mới hiển thị cả 2 tab trên web, còn 1 tab thì sẽ không hiển thị lên web chỉ hiển thị các gói"

**Source Location:** `DOC-v1.4-01 §VI.A STT3 (Internet) & STT4 (SA), page 18-20`

**Scenarios liên quan:** SC-LDP-046, SC-LDP-047, SC-LDP-048

##### Block: Component Card combo thiết bị

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Đồng bộ danh sách combo | 100% từ PDH, KHÔNG cho thêm thủ công |
| 2 | Tên combo | Disable; Badge/Ảnh/Giá/% giảm/CTA/Mô tả/Checkbox vẫn cho chỉnh |

**Source Quote:**
> "Danh sách Combo sản phẩm hiển thị đồng bộ từ PDH (không cho phép thêm gói/combo trống thủ công, chỉ hỗ trợ đồng bộ dữ liệu sản phẩm từ PDH). Mỗi combo gồm: - Tên combo (không chỉnh sửa), ..."

**Source Location:** `DOC-v1.4-01 §VI.A STT5, page 21-22`

**Scenarios liên quan:** SC-LDP-049, SC-LDP-050

##### Block: Component Bộ đếm ngược (Countdown)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Case 1 — dính Hero Banner | Checkbox trong section Banner Hero |
| 2 | Case 2 — độc lập giữa trang | Section riêng, mặc định TẮT |
| 3 | Bật đồng thời cả 2 | Cho phép, không xung đột |

**Source Quote:**
> "Khối Bộ đếm ngược ... Hỗ trợ 2 chế độ hiển thị: Dính liền chân Hero Banner (Case 1) hoặc Dải countdown độc lập giữa trang (Case 2)... Có thể bật tắt countdown cũng có thể hiển thị 2 countdown 1 lúc (mặc định sẽ tắt section này đi)"

**Source Location:** `DOC-v1.4-01 §VI.A STT6, page 22 + §VI.B.2 mục "Timer", page 29`

**✅ Corroborated (DOC-v1.4-16, 2026-08-03):** URD mới xác nhận đúng 2 cơ chế Countdown tách biệt ở cả 2 template Wi-Fi 7 và Internet — Case 1 "DẢI COUNTDOWN HẸN GIỜ (dính liền Hero)" nằm LỒNG trong section Hero Banner (checkbox "Bật dải Countdown dính liền Hero" + Tiêu đề/Nội dung/Thời gian kết thúc/CTA riêng, §7.1/8.1), Case 2 "Dải Countdown độc lập" là 1 section riêng biệt hoàn toàn (Tiêu đề* bắt buộc + Nội dung + Thời gian kết thúc + CTA, §7.2/8.2) — khớp đúng field-level với REQ-LDP-025. Không đổi SC-LDP-051/052/053.

**Scenarios liên quan:** SC-LDP-051, SC-LDP-052, SC-LDP-053

##### Block: Component FAQ Accordion

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Dropdown chọn câu hỏi | Liên kết ID từ kho FAQ chung, KHÔNG nhập text tự do |
| 2 | Giới hạn số câu | Tối đa 20 câu/section |

**Source Quote:**
> "Khối Accordion câu hỏi thường gặp (FAQ) ... Dropdown (Danh mục) liên kết trực tiếp theo ID từ kho FAQ chung của hệ thống (không nhập text trực tiếp ngoài CMS)" · "(tối đa 20 câu)"

**Source Location:** `DOC-v1.4-01 §VI.A STT10, page 23`

**Scenarios liên quan:** SC-LDP-054, SC-LDP-055

##### Block: Component giới hạn số lượng (Video/Đánh giá/Giải thưởng)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Bộ sưu tập Video | Tối đa 10 video |
| 2 | Slide đánh giá khách hàng | Tối đa 10 đánh giá |
| 3 | Khối Giải thưởng | Tối đa 10 giải |

**Source Quote:**
> "Khối Bộ sưu tập Video ... (tối đa 10 video)" · "Khối Slide trượt đánh giá khách hàng (tối đa 10 đánh giá)" · "Khối giải thưởng ... (Tối đa 10 giải)"

**Source Location:** `DOC-v1.4-01 §VI.A STT8/9/16, page 23-24`

**Scenarios liên quan:** SC-LDP-056, SC-LDP-057, SC-LDP-058

##### Block: Popup Form đăng ký/thu Lead

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Redirect URL / API thu Lead | Ô nhập link Thank-you page hoặc URL API thu Lead |

**Source Quote:**
> "Đường dẫn chuyển hướng sau submit (Redirect URL) / Trở về Lead: Ô nhập link trang cảm ơn (Thank You page) hoặc URL API thu thập Lead để phục vụ đo lường chuyển đổi và đồng bộ Lead."

**Source Location:** `DOC-v1.4-01 §VI.B.2/3/4 "Cấu hình Popup Form đăng ký tư vấn chung", page 32/36-37/40`

**Scenarios liên quan:** SC-LDP-059

##### Block: Toggle ẩn/hiện từng Section (NEW 2026-07-31, gap chủ động qua video demo)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Toggle "Hiển thị" trên từng dòng section (danh sách "Cấu trúc LDP") | Tắt → section không xuất hiện trên trang xuất bản nhưng KHÔNG bị xóa khỏi cấu trúc, giữ nguyên cấu hình để bật lại sau |

**Source Quote:** không có trong PRD.
> (gap) — quan sát trực tiếp qua video `DOC-v1.4-15`: mỗi dòng section trong "Cấu trúc LDP" (cả luồng "Trang tùy chỉnh" lẫn luồng sửa theo template có sẵn) đều có 1 toggle "Hiển thị" độc lập ngay cạnh nút Sửa/Xóa.

**Source Location:** `DOC-v1.4-15, video thao tác demo`

**Analyst Note:** Khác Toggle trạng thái CẢ TRANG (Block "Trạng thái & Toggle hoạt động", REQ-LDP-012) và Toggle riêng Countdown Case 1/2 (REQ-LDP-025) — đây là toggle hiển thị cấp TỪNG SECTION, áp dụng chung cho mọi loại section. Xem `C-CMS-028` (OPEN non-blocking) về 2 điểm chưa rõ cơ chế apply.

**Scenarios liên quan:** SC-LDP-239

#### Screen: Hiển thị LDP trên kênh — Template Camera AI (Channel Render, NEW 2026-07-23 (3), mở rộng (5) → sheet TC riêng `LDP_Camera`)

> Khác các Screen phía trên (đều thuộc màn ADMIN CMS "Tạo/Sửa LDP") — Screen này kiểm tra **output thật trên kênh khách hàng** sau khi LDP đã publish, đối chiếu với dữ liệu đã cấu hình trên CMS. Nguồn: `DOC-v1.4-06` (3 ảnh UI thật LDP Camera AI trên kênh, web+mobile). **Quyết định 2026-07-23 (5):** toàn bộ Screen này generate ra **1 sheet Excel riêng `LDP_Camera`** (không gộp chung sheet `LDP`) khi chạy `/generate-tc`; **mọi SC tách riêng Web/Mobile** (không gộp chung 1 Then cho cả 2 viewport).

##### Block: Data Accuracy (CMS ↔ Kênh)

| # | Section | Rule ngắn |
|---|---------|-----------|
| 1 | Hero Banner (banner-cam-hero) | Title/subtitle/description/ảnh/CTA hiển thị đúng y hệt giá trị đã set trên CMS |
| 2 | USP/Công nghệ nổi bật (info-usp) | Icon/title/bullet từng card đúng y hệt giá trị đã set trên CMS |
| 3 | Detail Camera — Trong nhà/Ngoài trời (detail-cam) | Ảnh/tên sản phẩm/giá/mô tả từng khối đúng y hệt giá trị đã set trên CMS |
| 4 | Combo — Chọn Camera phù hợp (combo-cam) | Tên combo/giá/% giảm/ảnh đúng y hệt giá trị đã set trên CMS |
| 5 | App/Ứng dụng FPT Camera (app-cam) | Bullet list/link store đúng y hệt giá trị đã set trên CMS |
| 6 | Awards/Giải thưởng (awards-cam) | Tên giải/ảnh/mô tả đúng y hệt giá trị đã set trên CMS |
| 7 | FAQ (faq-cam) | Câu hỏi + answer đúng y hệt nội dung đã cấu hình theo ID FAQ đã chọn |
| 8 | Sticky/Banner cuối trang (sticky-cam) | Text banner/CTA đúng y hệt giá trị đã set trên CMS |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-033.

**Source Location:** `DOC-v1.4-06 — user yêu cầu 2026-07-23 (3): "trên kênh cần check lại từng LDP có đúng theo dữ liệu đã set không?"`

**Analyst Note:** 8 section độc lập × 2 viewport (Web/Mobile tách riêng theo yêu cầu 2026-07-23 (5)) = 16 SC. Cách test: set 1 giá trị định danh riêng (VD text/số dễ nhận diện) cho từng field trên CMS, publish, rồi đối chiếu đúng y hệt trên kênh — không suy diễn từ ảnh tĩnh có sẵn (bài học từ C-CMS-018/019).

**Scenarios liên quan:** SC-LDP-077..092

##### Block: Long Content không vỡ layout

| # | Section | Rule ngắn |
|---|---------|-----------|
| 1 | Hero Banner | Title/subtitle/description dài phải wrap/truncate có kiểm soát, không tràn khỏi khung banner |
| 2 | USP/Feature card | Title/description dài không đẩy lệch layout carousel/card, không tràn khỏi card |
| 3 | Detail Camera | Text mô tả/caption dài không vỡ layout khối Trong nhà/Ngoài trời |
| 4 | Combo card | Tên combo dài không đẩy lệch giá/nút "Mua ngay", không tràn khỏi card |
| 5 | App/Ứng dụng | Bullet list dài không vỡ layout khối |
| 6 | Awards card | Tên giải thưởng dài không đẩy lệch layout card |
| 7 | FAQ answer | Answer dài không vỡ accordion, không đè lên câu hỏi kế tiếp |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-034.

**Source Location:** `DOC-v1.4-06 — gap chủ động, user yêu cầu 2026-07-23 (3): "dữ liệu dài có vỡ UI không?"`

**Analyst Note:** 7 section có field text tự do đáng kể (loại `sticky-cam` — chỉ 1 dòng banner ngắn, rủi ro thấp) × 2 viewport = 14 SC. Không giả định ngưỡng ký tự cụ thể (tương tự C-CMS-014) — test nội dung dài hợp lý (VD gấp 3-5 lần độ dài mẫu hiện tại), verify wrap/truncate/ellipsis có kiểm soát, KHÔNG tràn/đè lên phần tử khác.

**Scenarios liên quan:** SC-LDP-093..106

##### Block: Tương tác UI

| # | Control | Rule ngắn |
|---|---------|-----------|
| 1 | USP carousel/scroll | Cuộn/chuyển card → nội dung card hiển thị đúng dữ liệu tương ứng |
| 2 | Detail Camera gallery (1/4) | Bấm next/prev → ảnh + label đổi đúng theo đúng thứ tự cấu hình |
| 3 | Combo tab filter "Trong nhà"/"Ngoài trời" | Chọn 1 tab → danh sách combo hiển thị ĐÚNG loại đã chọn, khớp dữ liệu cấu hình |
| 4 | Combo pagination (1/3) | Bấm next/prev → trang combo đổi đúng, đúng dữ liệu combo trang đó |
| 5 | Awards pagination (1/3) | Bấm next/prev → trang giải thưởng đổi đúng, đúng dữ liệu giải trang đó |
| 6 | FAQ accordion | Bấm mở 1 câu hỏi → đúng answer của câu đó (không lẫn answer câu khác); bấm đóng → thu gọn đúng |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-035.

**Source Location:** `DOC-v1.4-06 (nhận diện control) + user yêu cầu 2026-07-23 (5): "các case chuyển tab filter lại đúng dữ liệu, chuyển trang cần viết đầy đủ"`

**Analyst Note:** 6 control tương tác đổi nội dung × 2 viewport = 12 SC. Khác cách tiếp cận C-CMS-018 (resolve bằng cách KHÔNG suy diễn bug từ ảnh tĩnh) — đây là SC test ĐỘNG thật (click/tap control trên kênh thật), không dựa vào 1 lần chụp ảnh. Riêng control #3 (tab filter) là SC quan trọng nhất trong Block này vì trực tiếp trả lời nghi vấn ban đầu ở C-CMS-018.

**Scenarios liên quan:** SC-LDP-107..118

##### Block: CTA chính — Điều hướng đúng URL

| # | Vị trí | Rule ngắn |
|---|--------|-----------|
| 1 | Hero Banner | Click nút CTA chính (VD "Mua ngay") → điều hướng đúng URL đã cấu hình field "CTA chính — URL" trên CMS |
| 2 | Detail Camera — Trong nhà | Click nút CTA khối → điều hướng đúng đích đã cấu hình cho khối này |
| 3 | Detail Camera — Ngoài trời | Click nút CTA khối → điều hướng đúng đích đã cấu hình cho khối này |
| 4 | Combo card | Click "Mua ngay" đúng combo → điều hướng đúng sản phẩm/URL tương ứng combo đó, không lẫn combo khác |
| 5 | Banner cuối trang (sticky-cam) | Click CTA → điều hướng đúng URL đã cấu hình (hoặc mở đúng Popup Form nếu đó là cơ chế thật) |

**Source Quote:** không có trong PRD — user mô tả trực tiếp field CMS thật qua chat.
> "nếu trường CTA chính — URL: có nhập url thì có thể điều hướng, còn tên btn cũng set trên cms mà. VD: CTA chính — Text là <Mua ngay>, URL là:https://fkit.onebot.meobeo.ai/ set tại Hero Banner + Nút CTA — thì trên ldp: click btn Mua ngay tại block tương ứng sẽ phải điều hướng đúng link"

**Source Location:** `User confirm chat 2026-07-23 (6)`
**Analyst Note:** Khác Block "Data Accuracy" (chỉ verify TEXT hiển thị đúng) — Block này verify HÀNH VI CLICK có thực sự điều hướng đúng đích đã cấu hình không. Chỉ Hero Banner được xác nhận trực tiếp dùng field "CTA chính — Text/URL"; 4 vị trí còn lại viết theo nguyên tắc chung (click đúng vị trí → điều hướng đúng đích tương ứng), cơ chế cụ thể chưa xác nhận — xem C-CMS-020 OPEN trong `MEMORY.md §6`. 5 vị trí × 2 viewport = 10 SC.

**Scenarios liên quan:** SC-LDP-119..128

#### Screen: Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render, NEW 2026-07-23 (8) → sheet TC riêng `LDP_Campaign`)

> Cùng loại Screen với "Channel Render — Template Camera AI" phía trên, áp dụng cho template Campaign Wi-Fi 7. Nguồn: `DOC-v1.4-07` (3 ảnh UI thật, web+mobile+1 ảnh modal so sánh). Generate ra sheet Excel riêng `LDP_Campaign`; mọi SC tách riêng Web/Mobile.

##### Block: Data Accuracy — Campaign Wi-Fi 7

| # | Section | Rule ngắn |
|---|---------|-----------|
| 1 | Hero Banner (banner-cam-hero) | Title/subtitle/ảnh/CTA hiển thị đúng y hệt giá trị đã set trên CMS |
| 2 | USP "Vì sao chọn SpeedX" (info-camp-usp) | Icon/title/mô tả từng card đúng y hệt giá trị đã set trên CMS |
| 3 | Countdown khuyến mãi (timer-camp-countdown) | Text khuyến mãi + đồng hồ đếm ngược đúng thời điểm đã cấu hình |
| 4 | Bảng giá gói cước (products-inet) | Tên gói/giá/tốc độ/tính năng từng gói đúng y hệt giá trị đã set trên CMS |
| 5 | Công nghệ nổi bật / So sánh Wi-Fi (compare-camp) | Nội dung 6 card công nghệ + dữ liệu bảng so sánh đúng y hệt CMS |
| 6 | Đối tượng phù hợp (targets-camp) | Tên/mô tả từng nhóm đối tượng đúng y hệt CMS |
| 7 | Review có gì HOT (reviews-lead) | Tiêu đề section + video/thumbnail đúng y hệt CMS (đối chiếu `C-CMS-022`) |
| 8 | FAQ (faq-cam) | Câu hỏi + answer đúng y hệt nội dung đã cấu hình theo ID FAQ đã chọn |
| 9 | Banner cuối trang (sticky-cam) | Text banner/CTA đúng y hệt giá trị đã set trên CMS |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-038.

**Source Location:** `DOC-v1.4-07`
**Analyst Note:** 9 section × 2 viewport = 18 SC: SC-LDP-131..148.

**Scenarios liên quan:** SC-LDP-131..148

##### Block: Long Content — Campaign Wi-Fi 7

| # | Section | Rule ngắn |
|---|---------|-----------|
| 1 | Hero Banner | Title/subtitle dài phải wrap/truncate có kiểm soát, không tràn khỏi khung banner |
| 2 | USP card | Title/description dài không đẩy lệch layout card |
| 3 | Bảng giá gói cước | Tên gói/mô tả tính năng dài không vỡ layout card giá |
| 4 | Công nghệ nổi bật / So sánh Wi-Fi | Text mô tả dài không vỡ layout card/bảng so sánh |
| 5 | Đối tượng phù hợp | Title/description dài không vỡ layout card |
| 6 | Review có gì HOT | Tiêu đề video dài không vỡ layout carousel |
| 7 | FAQ answer | Answer dài không vỡ accordion, không đè câu hỏi kế tiếp |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-039.

**Source Location:** `DOC-v1.4-07`
**Analyst Note:** 7 section (loại `timer-camp-countdown`/`sticky-cam`) × 2 viewport = 14 SC: SC-LDP-149..162.

**Scenarios liên quan:** SC-LDP-149..162

##### Block: Tương tác UI — Campaign Wi-Fi 7

| # | Control | Rule ngắn |
|---|---------|-----------|
| 1 | Pricing tab filter | Chọn 1 tab → danh sách gói cước hiển thị ĐÚNG loại đã chọn |
| 2 | Pricing pagination (1/3) | Bấm next/prev → trang gói cước đổi đúng, đúng dữ liệu trang đó |
| 3 | Compare modal (So sánh Wi-Fi) | Bấm nút "FPT Wi-Fi 7 vượt trội thế nào?" → modal mở đúng đủ dữ liệu; đóng → đóng đúng (verify động, xem `C-CMS-023`) |
| 4 | Reviews video carousel (1/3) | Bấm next/prev → video/thumbnail đổi đúng theo đúng thứ tự cấu hình |
| 5 | FAQ accordion | Bấm mở 1 câu hỏi → đúng answer của câu đó; bấm đóng → thu gọn đúng |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-040.

**Source Location:** `DOC-v1.4-07 (gồm ảnh modal kèm annotation công cụ design — không suy diễn hành vi, verify động khi vibe-test)`
**Analyst Note:** 5 control × 2 viewport = 10 SC: SC-LDP-163..172.

**Scenarios liên quan:** SC-LDP-163..172

##### Block: CTA chính — Campaign Wi-Fi 7

| # | Vị trí | Rule ngắn |
|---|--------|-----------|
| 1 | Hero Banner | Click nút CTA chính → điều hướng đúng đích đã cấu hình cho khối này |
| 2 | Countdown banner | Click "Nâng cấp ngay" → điều hướng đúng đích đã cấu hình |
| 3 | Pricing card | Click CTA đúng gói cước → điều hướng đúng đích tương ứng gói đó, không lẫn gói khác |
| 4 | Compare/tech section | Click "Nâng cấp ngay" → điều hướng đúng đích đã cấu hình |
| 5 | Banner cuối trang (sticky-cam) | Click CTA → điều hướng đúng đích đã cấu hình |

**Source Quote:** không có trong PRD — mirror REQ-LDP-036, xem REQ-LDP-041.

**Source Location:** `DOC-v1.4-07 + nguyên tắc field "CTA chính" user confirm chat 2026-07-23 (6)`
**Analyst Note:** 5 vị trí × 2 viewport = 10 SC: SC-LDP-173..182. Chưa có xác nhận field cụ thể cho từng vị trí (khác Hero Banner Camera AI) — xem `C-CMS-024` OPEN.

**Scenarios liên quan:** SC-LDP-173..182

#### Screen: Hiển thị LDP trên kênh — Template Internet (Channel Render, NEW 2026-07-23 (8) → sheet TC riêng `LDP_Internet`)

> Cùng loại Screen với "Channel Render — Template Camera AI"/"Template Campaign Wi-Fi 7" phía trên, áp dụng cho template Internet. Nguồn: `DOC-v1.4-08` (2 ảnh UI thật, web+mobile). Generate ra sheet Excel riêng `LDP_Internet`; mọi SC tách riêng Web/Mobile.

##### Block: Data Accuracy — Internet

| # | Section | Rule ngắn |
|---|---------|-----------|
| 1 | Hero Banner (banner-cam-hero) | Title/subtitle/ảnh/CTA hiển thị đúng y hệt giá trị đã set trên CMS |
| 2 | Countdown khuyến mãi (timer-camp-countdown) | Text khuyến mãi + đồng hồ đếm ngược đúng thời điểm đã cấu hình |
| 3 | Bảng giá gói cước (products-inet) | Tên gói/giá/tốc độ/tính năng từng gói đúng y hệt giá trị đã set trên CMS |
| 4 | Tiện ích (info-usp) | Icon/title/mô tả từng card tiện ích đúng y hệt CMS |
| 5 | FPT Play Box / Truyền hình giải trí (playbox-inet) | Nội dung khối FPT Play Box + 3 gói TV (V.VIP1/V.VIP2/Premium) đúng y hệt CMS |
| 6 | Review có gì HOT (reviews-lead) | Tiêu đề section ("Review Internet FPT có gì HOT") + video/thumbnail đúng y hệt CMS (đối chiếu `C-CMS-022`) |
| 7 | Hướng dẫn thủ tục (procedure-lead) | Nội dung 3 bước thủ tục đúng y hệt CMS |
| 8 | Ưu đãi HOT dành cho bạn (promo-inet) | Nội dung banner ưu đãi đúng y hệt CMS |
| 9 | FAQ (faq-cam) | Câu hỏi + answer đúng y hệt nội dung đã cấu hình theo ID FAQ đã chọn |
| 10 | Banner cuối trang (sticky-cam) | Text banner/CTA đúng y hệt giá trị đã set trên CMS |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-042.

**Source Location:** `DOC-v1.4-08`
**Analyst Note:** 10 section × 2 viewport = 20 SC: SC-LDP-183..202. SC section #6 viewport Mobile trực tiếp trả lời `C-CMS-022`.

**Scenarios liên quan:** SC-LDP-183..202

##### Block: Long Content — Internet

| # | Section | Rule ngắn |
|---|---------|-----------|
| 1 | Hero Banner | Title/subtitle dài phải wrap/truncate có kiểm soát, không tràn khỏi khung banner |
| 2 | Bảng giá gói cước | Tên gói/mô tả tính năng dài không vỡ layout card giá |
| 3 | Tiện ích | Title/description dài không vỡ layout card |
| 4 | FPT Play Box / Truyền hình giải trí | Text mô tả dài không vỡ layout khối |
| 5 | Review có gì HOT | Tiêu đề video dài không vỡ layout carousel |
| 6 | Hướng dẫn thủ tục | Mô tả bước dài không vỡ layout card |
| 7 | Ưu đãi HOT dành cho bạn | Text banner dài không vỡ layout carousel |
| 8 | FAQ answer | Answer dài không vỡ accordion, không đè câu hỏi kế tiếp |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-043.

**Source Location:** `DOC-v1.4-08`
**Analyst Note:** 8 section (loại `timer-camp-countdown`/`sticky-cam`) × 2 viewport = 16 SC: SC-LDP-203..218.

**Scenarios liên quan:** SC-LDP-203..218

##### Block: Tương tác UI — Internet

| # | Control | Rule ngắn |
|---|---------|-----------|
| 1 | Pricing tab filter | Chọn 1 tab → danh sách gói cước hiển thị ĐÚNG loại đã chọn |
| 2 | Pricing pagination (1/4) | Bấm next/prev → trang gói cước đổi đúng, đúng dữ liệu trang đó |
| 3 | Reviews video carousel (1/3) | Bấm next/prev → video/thumbnail đổi đúng theo đúng thứ tự cấu hình |
| 4 | Promo carousel ("Ưu đãi HOT dành cho bạn") | Bấm next/prev → banner đổi đúng theo đúng thứ tự cấu hình |
| 5 | FAQ accordion | Bấm mở 1 câu hỏi → đúng answer của câu đó; bấm đóng → thu gọn đúng |

**Source Quote:** không có trong PRD — gap chủ động, xem REQ-LDP-044.

**Source Location:** `DOC-v1.4-08`
**Analyst Note:** 5 control × 2 viewport = 10 SC: SC-LDP-219..228.

**Scenarios liên quan:** SC-LDP-219..228

##### Block: CTA chính — Internet

| # | Vị trí | Rule ngắn |
|---|--------|-----------|
| 1 | Hero Banner | Click nút CTA chính → điều hướng đúng đích đã cấu hình cho khối này |
| 2 | Countdown banner | Click "Giảm thêm 50k" → điều hướng đúng đích đã cấu hình |
| 3 | Pricing card | Click CTA đúng gói cước → điều hướng đúng đích tương ứng gói đó, không lẫn gói khác |
| 4 | FPT Play Box block | Click "Đăng ký ngay"/"Nhận tư vấn" → điều hướng đúng đích đã cấu hình |
| 5 | Banner cuối trang (sticky-cam) | Click CTA → điều hướng đúng đích đã cấu hình |

**Source Quote:** không có trong PRD — mirror REQ-LDP-036, xem REQ-LDP-045.

**Source Location:** `DOC-v1.4-08 + nguyên tắc field "CTA chính" user confirm chat 2026-07-23 (6)`
**Analyst Note:** 5 vị trí × 2 viewport = 10 SC: SC-LDP-229..238. Dùng chung `C-CMS-024` OPEN (chưa có xác nhận field cụ thể).

**Scenarios liên quan:** SC-LDP-229..238


## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### Module LDP — Landing Page

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-LDP-001 | Tạo LDP từ template có sẵn | Tạo/Sửa LDP | — | REQ-LDP-001 | DOC-v1.4-01 | Đã đăng nhập CMS, menu "Landing Page (LDP)" | Nhấn "+ Tạo LDP mới" → chọn 1 trong 5 template có sẵn → nhập thông tin chiến dịch → điều chỉnh section → nhấn "Hoàn thành" | Hệ thống ghi nhận, tạo đường dẫn route độc lập, LDP xuất hiện trong danh sách | P1 | Functional | NEW |
| SC-LDP-002 | Tạo LDP từ component tự dựng | Tạo/Sửa LDP | — | REQ-LDP-001 | DOC-v1.4-01 | Đã ở màn tạo LDP mới, chọn "Bắt đầu tạo" từ component dùng chung | Kéo thả/click "+" thêm section từ list component bên trái, sắp xếp thứ tự, nhấn "Lưu nháp" | Lưu lại LDP ở trạng thái Nháp, chưa publish, hiển thị trong danh sách | P1 | Functional | NEW |
| SC-LDP-003 | Sửa LDP đã tồn tại — preload đúng theo từng loại field | Tạo/Sửa LDP | — | REQ-LDP-001 | DOC-v1.4-01 | Danh sách LDP có ≥1 chiến dịch với đầy đủ loại field đã cấu hình (text, dropdown, toggle, ảnh đã upload, Rich Text Editor, ≥2 section đã sắp xếp lại thứ tự) | Chọn "Sửa" trên chiến dịch đó | Vào đúng màn chỉnh sửa; PRELOAD đúng giá trị đã lưu cho từng loại field cụ thể: text/URL Slug hiển thị đúng chuỗi đã lưu; dropdown (VD Mục tiêu trang, URL Slug Prefix) chọn đúng option đã lưu; toggle/trạng thái đúng giá trị hiện tại; ảnh đã upload (VD OG Image) hiển thị đúng preview file đã lưu (không rỗng/không placeholder); Rich Text Editor giữ đúng nội dung + định dạng đã lưu; thứ tự section đúng như đã sắp xếp trước đó — KHÔNG field/section nào bị reset về mặc định hoặc rỗng, cho phép cập nhật bình thường | P2 | Functional | NEW (2026-07-23 (7), cụ thể hóa preload theo field — gap Edit-specific) |
| SC-LDP-004 | URL 1 cấp = domain hiện hữu | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-002 | DOC-v1.4-01 | Tạo LDP, không nhập level 3 | Lưu | URL Route = `fpt.vn/` (domain hiện hữu), không lỗi | P2 | Business Rule | NEW |
| SC-LDP-005 | URL 2-3 cấp fpt.vn/{subpath}/{slug} | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-002 | DOC-v1.4-01 | Chọn URL Slug Prefix (cấp 2) + nhập URL Slug level 3 | Lưu | URL Route = `fpt.vn/{subpath}/{slug}` chính xác | P1 | Business Rule | NEW |
| SC-LDP-006 | Chuẩn hóa đường dẫn khi lưu | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-002 | DOC-v1.4-01 | Nhập URL Slug level 3 có ký tự đặc biệt/khoảng trắng dư thừa | Lưu | Hệ thống tự động chuẩn hóa (loại bỏ ký tự / dư thừa) trước khi tạo route | P2 | Business Rule | NEW |
| SC-LDP-007 | Trùng URL level 3 với LDP KHÁC → chặn + báo lỗi (Tạo mới hoặc Sửa) | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-002 | DOC-v1.4-01 | Đã có 1 LDP KHÁC (không phải bản ghi đang thao tác) dùng URL Route X | Tạo LDP mới với cùng URL Route X, HOẶC Sửa 1 LDP khác rồi đổi URL Route sang trùng X, bấm Lưu | Hệ thống CHẶN lưu (kiểm tra DB), hiển thị thông báo lỗi (nội dung message BA cung cấp sau) + quy trình vận hành verify thủ công qua truy cập thử (404 = khả dụng) vẫn áp dụng song song | P1 | Business Rule | NEW (C-CMS-006 RESOLVED 2026-07-20; Given làm rõ "LDP KHÁC" 2026-07-23 (7) để phân biệt với self-exclusion SC-LDP-129) |
| SC-LDP-008 | End Date < Start Date → chặn | Tạo/Sửa LDP | Thời gian hiệu lực & Redirect | REQ-LDP-003 | DOC-v1.4-01 | Tạo/sửa LDP, nhập Thời gian hiệu lực | Nhập End Date nhỏ hơn Start Date | Hệ thống chặn lưu, báo lỗi | P1 | Business Rule | NEW |
| SC-LDP-009 | Đang chạy + trong hiệu lực → hiển thị web | Tạo/Sửa LDP | Thời gian hiệu lực & Redirect | REQ-LDP-003 | DOC-v1.4-01 | LDP trạng thái "Đang chạy", thời gian hiện tại trong [Start,End] | Truy cập URL Route ngoài website | LDP hiển thị bình thường | P1 | Functional | NEW |
| SC-LDP-010 | Hết hạn → auto redirect | Tạo/Sửa LDP | Thời gian hiệu lực & Redirect | REQ-LDP-003 | DOC-v1.4-01 | LDP "Đang chạy" nhưng thời gian hiện tại > End Date | Truy cập URL Route | Tự động chuyển hướng 301 tới URL cấu hình ở "Redirect khi hết hạn" (mặc định trang chủ nếu để trống) | P1 | Business Rule | NEW |
| SC-LDP-011 | SEO Snippet preview real-time | Tạo/Sửa LDP | SEO & Chia sẻ mạng xã hội | REQ-LDP-004 | DOC-v1.4-01 | Đang ở form cấu hình LDP, có hộp mockup SEO Snippet | Thay đổi URL/Meta Title/Meta Description | Mockup preview Google cập nhật đồng bộ ngay (real-time) | P2 | UI | NEW |
| SC-LDP-012 | Rich Text Editor không giới hạn ký tự | Tạo/Sửa LDP | — | REQ-LDP-005 | DOC-v1.4-01 | Ô nhập tiêu đề/tên section dùng Rich Text Editor | Nhập text rất dài (VD >1000 ký tự) | Không bị chặn/cắt, editor chấp nhận | P3 | Business Rule | NEW |
| SC-LDP-013 | Upload OG Image hợp lệ | Tạo/Sửa LDP | SEO & Chia sẻ mạng xã hội | REQ-LDP-006 | DOC-v1.4-01 | Form cấu hình LDP, trường OG Image | Upload file JPEG/PNG/WEBP ≤2MB | Upload thành công, ảnh hiển thị preview | P2 | Business Rule | NEW |
| SC-LDP-014 | Upload OG Image sai định dạng → chặn | Tạo/Sửa LDP | SEO & Chia sẻ mạng xã hội | REQ-LDP-006 | DOC-v1.4-01 | Form cấu hình LDP, trường OG Image | Upload file định dạng khác JPEG/PNG/WEBP (VD SVG/GIF) | Hệ thống chặn upload, báo lỗi sai định dạng (chỉ chấp nhận JPEG/PNG/WEBP) | P2 | Business Rule | NEW |
| SC-LDP-015 | Upload OG Image quá dung lượng → chặn | Tạo/Sửa LDP | SEO & Chia sẻ mạng xã hội | REQ-LDP-006 | DOC-v1.4-01 | Form cấu hình LDP, trường OG Image | Upload file JPEG/PNG/WEBP nhưng dung lượng >2MB | Hệ thống chặn upload, báo lỗi vượt dung lượng tối đa 2MB | P2 | Business Rule | NEW |
| SC-LDP-016 | Mobile responsive Grid→1 cột/Slider | Tạo/Sửa LDP | Cấu hình hiển thị trang | REQ-LDP-007 | DOC-v1.4-01 | LDP có section dạng lưới 3-4 cột (VD Đặc tính nổi bật) | Xem trên viewport Mobile | Tự động chuyển 1 cột (Single Column) hoặc Slider vuốt ngang (Swipeable Carousel) | P2 | UI | NEW |
| SC-LDP-017 | Hero Banner mobile tự responsive khi chỉ upload Desktop | Tạo/Sửa LDP | Cấu hình hiển thị trang | REQ-LDP-007 | DOC-v1.4-01 | Hero Banner chỉ upload ảnh Desktop, không upload ảnh Mobile riêng | Xem trên viewport Mobile | Ảnh Desktop tự động responsive cho Mobile, không méo/mất chi tiết chữ | P2 | UI | NEW |
| SC-LDP-018 | Màu nền default #FFFFFF khi để trống | Tạo/Sửa LDP | Cấu hình hiển thị trang | REQ-LDP-008 | DOC-v1.4-01 | Form cấu hình LDP, để trống Màu nền toàn trang | Lưu và publish | Trang hiển thị nền trắng #FFFFFF | P3 | Business Rule | NEW |
| SC-LDP-019 | Màu nền chỉ áp dụng Body | Tạo/Sửa LDP | Cấu hình hiển thị trang | REQ-LDP-008 | DOC-v1.4-01 | Đã cấu hình Màu nền khác #FFFFFF | Xem LDP ngoài website | Chỉ phần thân (Body) đổi màu; Header/Footer không bị ảnh hưởng | P3 | UI | NEW |
| SC-LDP-020 | 3 Component gói cước tách biệt theo bố cục | Tạo/Sửa LDP | — | REQ-LDP-009 | DOC-v1.4-01 | 3 loại LDP dùng Card gói cước (Internet-standard/SA-standard/Combo thiết bị) | So sánh cấu trúc field mỗi loại | Mỗi loại có field/cấu trúc riêng biệt đúng đặc thù (download/upload cho Internet; không download/upload cho SA; combo thiết bị cho Camera) | P2 | Structural | NEW |
| SC-LDP-021 | Text editor tùy biến màu/cỡ chữ mọi ô nhập | Tạo/Sửa LDP | — | REQ-LDP-010 | DOC-v1.4-01 | Bất kỳ ô nhập liệu dạng text editor | Chọn text → đổi màu/cỡ chữ | Áp dụng thành công, không giới hạn cấu hình | P3 | UI | NEW |
| SC-LDP-022 | Sửa tên section trực tiếp trong section | Tạo/Sửa LDP | — | REQ-LDP-011 | DOC-v1.4-01 | Đang ở màn dựng trang, có ≥1 section | Sửa "Tên section" ngay trong khối section đó | Cập nhật tên, không cần mở form riêng | P3 | UI | NEW |
| SC-LDP-023 | Toggle tắt "Đang chạy" → "Tạm ẩn" | Danh sách LDP | Trạng thái & Toggle hoạt động | REQ-LDP-012 | DOC-v1.4-01 + DOC-v1.4-05 | LDP trạng thái "Đang chạy", có nút Toggle đang bật trên danh sách | Tắt Toggle | Dialog "Tắt Landing Page?" / "Trang '[Tên trang]' sẽ bị tạm ẩn. Bạn có thể bật lại bất kỳ lúc nào." hiện ra → Xác nhận → chuyển "Tạm ẩn", LDP ẩn khỏi website, toast "Đã tắt" hiện ra | P1 | Business Rule | NEW |
| SC-LDP-024 | Trạng thái "Hết hạn" (không có Toggle) | Danh sách LDP | Trạng thái & Toggle hoạt động | REQ-LDP-012 | DOC-v1.4-01 + DOC-v1.4-03 | LDP "Đang chạy" nhưng thời gian hiện tại ngoài [Start,End] | Xem danh sách LDP | Trạng thái hiển thị "Hết hạn", LDP không hiển thị ngoài website, cột HIỂN THỊ hiện "—" (KHÔNG có nút Toggle, giống Nháp) | P1 | Business Rule | MODIFIED |
| SC-LDP-025 | Trạng thái "Nháp" không có Toggle | Danh sách LDP | Trạng thái & Toggle hoạt động | REQ-LDP-012 | DOC-v1.4-01 | LDP được lưu dưới dạng "Lưu nháp" | Xem danh sách LDP | Trạng thái "Nháp", LDP không hiển thị website, KHÔNG có nút Toggle bật/tắt | P2 | UI | NEW (C-CMS-007) |
| SC-LDP-026 | Bật lại Toggle khi trong hiệu lực → "Đang chạy" | Danh sách LDP | Trạng thái & Toggle hoạt động | REQ-LDP-012 | DOC-v1.4-01 | LDP trạng thái "Tạm ẩn", Toggle đang tắt, thời gian hiện tại đang TRONG khoảng hiệu lực | Bật lại Toggle, xác nhận popup | LDP chuyển sang "Đang chạy" | P1 | Business Rule | NEW |
| SC-LDP-027 | Bật lại Toggle khi ngoài hiệu lực → tự "Hết hạn" | Danh sách LDP | Trạng thái & Toggle hoạt động | REQ-LDP-012 | DOC-v1.4-01 | LDP trạng thái "Tạm ẩn", Toggle đang tắt, thời gian hiện tại đã NGOÀI khoảng hiệu lực | Bật lại Toggle, xác nhận popup | LDP tự động chuyển sang "Hết hạn" | P1 | Business Rule | NEW |
| SC-LDP-028 | Tự động hết hạn từ "Tạm ẩn" | Danh sách LDP | Trạng thái & Toggle hoạt động | REQ-LDP-012 | DOC-v1.4-01 | LDP "Tạm ẩn", thời gian trôi qua ngoài khoảng hiệu lực | Không thao tác gì, chỉ chờ thời gian trôi | Hệ thống tự động chuyển trạng thái sang "Hết hạn" | P2 | Business Rule | NEW |
| SC-LDP-029 | Cho phép tạo trùng section | Tạo/Sửa LDP | — | REQ-LDP-013 | DOC-v1.4-01 | Đang dựng trang từ component | Thêm 2 section cùng loại (VD 2 khối FAQ) vào cùng 1 LDP | Hệ thống cho phép, không báo lỗi trùng | P3 | Functional | NEW |
| SC-LDP-030 | Bỏ trống "Tên chiến dịch" → chặn lưu | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-014 | DOC-v1.4-01 | Form cấu hình LDP, các field bắt buộc khác đã điền đủ | Bỏ trống "Tên chiến dịch", nhấn Lưu | Chặn lưu, báo lỗi bắt buộc nhập tại field Tên chiến dịch | P1 | Business Rule | NEW |
| SC-LDP-031 | Bỏ trống "URL Slug (Subpath Prefix)" → chặn lưu | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-014 | DOC-v1.4-01 | Form cấu hình LDP, các field bắt buộc khác đã điền đủ | Bỏ trống "URL Slug (Subpath Prefix)", nhấn Lưu | Chặn lưu, báo lỗi bắt buộc chọn tại field URL Slug Prefix | P1 | Business Rule | NEW |
| SC-LDP-032 | Bỏ trống "URL Slug (level 3)" → chặn lưu | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-014 | DOC-v1.4-01 | Form cấu hình LDP, các field bắt buộc khác đã điền đủ | Bỏ trống "URL Slug (level 3)", nhấn Lưu | Chặn lưu, báo lỗi bắt buộc nhập tại field URL Slug level 3 | P1 | Business Rule | NEW |
| SC-LDP-033 | Bỏ trống "Mục tiêu trang" → chặn lưu | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-014 | DOC-v1.4-01 | Form cấu hình LDP, các field bắt buộc khác đã điền đủ | Bỏ trống "Mục tiêu trang", nhấn Lưu | Chặn lưu, báo lỗi bắt buộc nhập tại field Mục tiêu trang | P1 | Business Rule | NEW |
| SC-LDP-034 | Case 1 Thời gian hiệu lực — để trống cả 2 | Tạo/Sửa LDP | Thời gian hiệu lực & Redirect | REQ-LDP-015 | DOC-v1.4-01 | Để trống cả Ngày bắt đầu và Ngày kết thúc | Publish LDP | LDP luôn chạy/hiển thị (ở trạng thái Đang chạy) không giới hạn thời gian | P1 | Business Rule | NEW |
| SC-LDP-035 | Case 2 Thời gian hiệu lực — điền đủ cả 2 | Tạo/Sửa LDP | Thời gian hiệu lực & Redirect | REQ-LDP-015 | DOC-v1.4-01 | Điền đủ Ngày bắt đầu + Ngày kết thúc | Thời gian hiện tại trước Start / trong khoảng / sau End | Trước Start → "Tạm ẩn"; trong khoảng → hiển thị; sau End → tự Hết hạn + redirect | P1 | Business Rule | NEW |
| SC-LDP-036 | Case 3 Thời gian hiệu lực — chỉ điền Start | Tạo/Sửa LDP | Thời gian hiệu lực & Redirect | REQ-LDP-015 | DOC-v1.4-01 | Chỉ điền Ngày bắt đầu, để trống Ngày kết thúc | Thời gian hiện tại trước/sau Start | Trước Start → "Tạm ẩn"; đến/sau Start → chạy liên tục vĩnh viễn (không bao giờ hết hạn) | P2 | Business Rule | NEW |
| SC-LDP-037 | Case 4 Thời gian hiệu lực — chỉ điền End | Tạo/Sửa LDP | Thời gian hiệu lực & Redirect | REQ-LDP-015 | DOC-v1.4-01 | Chỉ điền Ngày kết thúc, để trống Ngày bắt đầu | Publish rồi chờ tới đúng End Date | Chạy ngay lập tức khi Xuất bản; tự dừng/hết hạn đúng ngày giờ kết thúc | P2 | Business Rule | NEW |
| SC-LDP-038 | Redirect khi hết hạn để trống → default "/" | Tạo/Sửa LDP | Thời gian hiệu lực & Redirect | REQ-LDP-016 | DOC-v1.4-01 | Để trống trường "Redirect khi hết hạn" | LDP hết hạn, truy cập URL | Chuyển hướng về trang chủ "/" | P3 | Business Rule | NEW |
| SC-LDP-039 | Meta Title boundary 60/61 ký tự | Tạo/Sửa LDP | SEO & Chia sẻ mạng xã hội | REQ-LDP-017 | DOC-v1.4-01 | Nhập Meta Title | Nhập đúng 60 ký tự, rồi thử nhập thêm ký tự thứ 61 | 60 ký tự OK; hệ thống CHẶN không cho nhập ký tự thứ 61 (validation cứng) | P3 | Business Rule | NEW (C-CMS-008 RESOLVED 2026-07-20) |
| SC-LDP-040 | Meta Description boundary 160/161 ký tự | Tạo/Sửa LDP | SEO & Chia sẻ mạng xã hội | REQ-LDP-017 | DOC-v1.4-01 | Nhập Meta Description | Nhập đúng 160 ký tự, rồi thử nhập thêm ký tự thứ 161 | 160 ký tự OK; hệ thống CHẶN không cho nhập ký tự thứ 161 (validation cứng) | P3 | Business Rule | NEW (C-CMS-008 RESOLVED 2026-07-20) |
| SC-LDP-041 | Template Camera AI đúng 8 section | Tạo/Sửa LDP | Cấu trúc Template có sẵn | REQ-LDP-018 | DOC-v1.4-01 | Chọn template "LDP Camera AI" khi tạo mới | Xem cấu trúc trang được dựng sẵn | Đúng 8 section theo thứ tự: Banner Hero, Info-USP, Detail Camera, Combo Camera, App, Awards, FAQ, Sticky | P1 | Structural | NEW |
| SC-LDP-042 | Template Campaign Wi-Fi 7 đúng 9 section | Tạo/Sửa LDP | Cấu trúc Template có sẵn | REQ-LDP-019 | DOC-v1.4-01 | Chọn template "LDP Campaign Wi-Fi 7" | Xem cấu trúc trang | Đúng 9 section theo thứ tự (Banner+Timer1, Timer2, Info-USP, Products, Compare, Targets, Video, Sticky, FAQ) | P1 | Structural | NEW (C-CMS-005) |
| SC-LDP-043 | Template Internet đúng 10 section | Tạo/Sửa LDP | Cấu trúc Template có sẵn | REQ-LDP-020 | DOC-v1.4-01 | Chọn template "LDP Internet" | Xem cấu trúc trang | Đúng 10 section theo thứ tự (Banner+Timer1, Timer2, Info-USP, Products, Playbox, Video, Procedure, Promo, FAQ, Sticky) | P1 | Structural | NEW |
| SC-LDP-044 | Template SA - FPT Play đúng 9 section | Tạo/Sửa LDP | Cấu trúc Template có sẵn | REQ-LDP-021 | DOC-v1.4-01 | Chọn template "LDP SA - FPT Play" | Xem cấu trúc trang | Đúng 9 section theo thứ tự (Banner+Timer1, Timer2, Experience, Categories, Products/Pricing, Sports, Commentators, FAQ, Sticky) | P1 | Structural | NEW (C-CMS-005) |
| SC-LDP-045 | Template Thu Lead đúng 11 section | Tạo/Sửa LDP | Cấu trúc Template có sẵn | REQ-LDP-022 | DOC-v1.4-01 | Chọn template "LDP Thu Lead" | Xem cấu trúc trang | Đúng 11 section theo thứ tự (Banner, Runner, Pricing, Compare, Info, Procedure, Video, Feedback, Top header khuyến mãi, FAQ, Sticky) | P1 | Structural | NEW (C-CMS-005) |
| SC-LDP-046 | Card gói cước: Tên gói luôn disable | Tạo/Sửa LDP | Component Card gói cước tiêu chuẩn | REQ-LDP-023 | DOC-v1.4-01 | Component Card gói cước (Internet/SA) đã đồng bộ data PDH | Mở form chỉnh sửa 1 gói trong danh sách | Trường "Tên gói" disable, không sửa được; các field khác cho chỉnh | P1 | Business Rule | NEW |
| SC-LDP-047 | Card gói cước giới hạn 100 gói | Tạo/Sửa LDP | Component Card gói cước tiêu chuẩn | REQ-LDP-023 | DOC-v1.4-01 | Đồng bộ data PDH cho Card gói cước | PDH trả về danh sách gói | Hệ thống chỉ hiển thị/đồng bộ tối đa 100 gói | P2 | Boundary | NEW |
| SC-LDP-048 | Ẩn thanh chọn Tab khi chỉ có 1 tab | Tạo/Sửa LDP | Component Card gói cước tiêu chuẩn | REQ-LDP-023 | DOC-v1.4-01 | Cấu hình Card gói cước chỉ 1 Tab (VD chỉ "Cá nhân") | Xem ngoài website | Không hiển thị thanh chọn Tab, chỉ hiển thị trực tiếp các gói của tab đó | P2 | UI | NEW |
| SC-LDP-049 | Combo thiết bị đồng bộ 100% từ PDH | Tạo/Sửa LDP | Component Card combo thiết bị | REQ-LDP-024 | DOC-v1.4-01 | Component Card combo thiết bị (Camera) | Cố gắng thêm 1 combo/gói trống thủ công | Hệ thống KHÔNG cho phép thêm thủ công, chỉ hỗ trợ đồng bộ dữ liệu sản phẩm từ PDH | P1 | Business Rule | NEW |
| SC-LDP-050 | Combo thiết bị: Tên combo disable | Tạo/Sửa LDP | Component Card combo thiết bị | REQ-LDP-024 | DOC-v1.4-01 | Danh sách Combo đã đồng bộ từ PDH | Mở form chỉnh sửa 1 combo | Trường "Tên combo" disable; Badge/Ảnh/Giá/% giảm/CTA/Mô tả/Checkbox hiển thị cho chỉnh sửa | P2 | Business Rule | NEW |
| SC-LDP-051 | Countdown Case 1 dính chân Hero Banner | Tạo/Sửa LDP | Component Bộ đếm ngược (Countdown) | REQ-LDP-025 | DOC-v1.4-01 | Section Hero Banner, bật checkbox Countdown Case 1 | Cấu hình Ảnh/Tiêu đề/Thời gian kết thúc/CTA | Countdown hiển thị dính liền chân Hero Banner ngoài website | P2 | UI | NEW |
| SC-LDP-052 | Countdown Case 2 độc lập, mặc định tắt | Tạo/Sửa LDP | Component Bộ đếm ngược (Countdown) | REQ-LDP-025 | DOC-v1.4-01 | Section Countdown độc lập riêng (Case 2) | Không thao tác gì (mặc định) | Section này mặc định tắt (không hiển thị) cho tới khi user chủ động bật checkbox | P2 | UI | NEW |
| SC-LDP-053 | Bật đồng thời cả 2 Countdown | Tạo/Sửa LDP | Component Bộ đếm ngược (Countdown) | REQ-LDP-025 | DOC-v1.4-01 | Đã bật Countdown Case 1 (Hero) | Bật thêm Countdown Case 2 (độc lập) | Cả 2 countdown hiển thị đồng thời trên trang, không xung đột | P3 | UI | NEW |
| SC-LDP-054 | FAQ liên kết ID từ kho chung, không nhập tự do | Tạo/Sửa LDP | Component FAQ Accordion | REQ-LDP-026 | DOC-v1.4-01 | Section FAQ Accordion | Mở Dropdown chọn câu hỏi | Chỉ chọn được câu hỏi có sẵn trong kho FAQ chung (theo ID); KHÔNG có tùy chọn nhập text câu hỏi mới trực tiếp trong LDP | P2 | Business Rule | NEW |
| SC-LDP-055 | FAQ giới hạn 20 câu/section | Tạo/Sửa LDP | Component FAQ Accordion | REQ-LDP-026 | DOC-v1.4-01 | Section FAQ đã có 20 câu hỏi | Thử thêm câu hỏi thứ 21 | Hệ thống chặn thêm, báo giới hạn (verify message thật) | P3 | Boundary | NEW |
| SC-LDP-056 | Giới hạn Bộ sưu tập Video tối đa 10 | Tạo/Sửa LDP | Component giới hạn số lượng (Video/Đánh giá/Giải thưởng) | REQ-LDP-027 | DOC-v1.4-01 | Bộ sưu tập Video đã có đủ 10 video | Thêm video thứ 11 | Hệ thống chặn thêm, báo giới hạn tối đa 10 video | P3 | Boundary | NEW |
| SC-LDP-057 | Giới hạn Slide đánh giá khách hàng tối đa 10 | Tạo/Sửa LDP | Component giới hạn số lượng (Video/Đánh giá/Giải thưởng) | REQ-LDP-027 | DOC-v1.4-01 | Slide đánh giá khách hàng đã có đủ 10 đánh giá | Thêm đánh giá thứ 11 | Hệ thống chặn thêm, báo giới hạn tối đa 10 đánh giá | P3 | Boundary | NEW |
| SC-LDP-058 | Giới hạn khối Giải thưởng tối đa 10 | Tạo/Sửa LDP | Component giới hạn số lượng (Video/Đánh giá/Giải thưởng) | REQ-LDP-027 | DOC-v1.4-01 | Khối Giải thưởng đã có đủ 10 giải | Thêm giải thưởng thứ 11 | Hệ thống chặn thêm, báo giới hạn tối đa 10 giải | P3 | Boundary | NEW |
| SC-LDP-059 | Popup Form submit → redirect/API Lead | Tạo/Sửa LDP | Popup Form đăng ký/thu Lead | REQ-LDP-028 | DOC-v1.4-01 | LDP Campaign/Internet/SA/Thu Lead có cấu hình Popup Form + Redirect URL/API thu Lead | Điền form và bấm nút Submit | Chuyển hướng tới Thank-you page hoặc gọi API thu Lead theo cấu hình | P2 | Integration | NEW |
| SC-LDP-060 | Danh sách LDP đủ 8 cột hiển thị | Danh sách LDP | Bảng danh sách | REQ-LDP-029 | DOC-v1.4-03 | Đang ở màn danh sách LDP, có ≥1 LDP | Quan sát bảng danh sách | Hiển thị đủ 8 cột: TÊN TRANG (CAMPAIGN), TEMPLATE, URL, THỜI GIAN HIỆU LỰC, LẦN SỬA CUỐI, TRẠNG THÁI, HIỂN THỊ, THAO TÁC | P2 | UI | NEW |
| SC-LDP-061 | Filter danh sách LDP theo Template | Danh sách LDP | Bộ lọc & Tìm kiếm | REQ-LDP-029 | DOC-v1.4-03 | Danh sách LDP có nhiều template khác nhau | Chọn 1 template cụ thể ở dropdown "Tất cả template" | Danh sách chỉ hiển thị LDP dùng đúng template đã chọn | P2 | Functional | NEW |
| SC-LDP-062 | Filter danh sách LDP theo Trạng thái, mặc định "Tất cả trạng thái" | Danh sách LDP | Bộ lọc & Tìm kiếm | REQ-LDP-029 | DOC-v1.4-03 | Danh sách LDP có đủ 4 trạng thái | Mở màn danh sách MỚI (chưa thao tác gì); sau đó chọn 1 trạng thái cụ thể | Mặc định dropdown = "Tất cả trạng thái" (hiển thị mọi LDP); sau khi chọn 1 trạng thái cụ thể, danh sách chỉ hiển thị LDP đúng trạng thái đó | P2 | Business Rule | NEW |
| SC-LDP-063 | Tìm kiếm LDP theo tên trang/URL | Danh sách LDP | Bộ lọc & Tìm kiếm | REQ-LDP-029 | DOC-v1.4-03 | Danh sách LDP có nhiều bản ghi | Nhập từ khóa vào ô "Tìm tên trang / URL..." | Danh sách lọc đúng kết quả khớp tên trang hoặc URL | P3 | Functional | NEW |
| SC-LDP-064 | Phân trang danh sách LDP | Danh sách LDP | Phân trang | REQ-LDP-029 | DOC-v1.4-03 | Danh sách LDP có nhiều bản ghi hơn 1 trang | Đổi số dòng/trang ở dropdown "10 / trang"; bấm next/prev | Số dòng hiển thị đổi đúng theo lựa chọn; chuyển trang đúng, label "Hiển thị X–Y / Z landing page" cập nhật đúng | P3 | UI | NEW |
| SC-LDP-065 | Xóa LDP trạng thái "Đang chạy" — dialog xác nhận + Hủy/Xác nhận | Danh sách LDP | Xóa LDP | REQ-LDP-029 | DOC-v1.4-03 | Có ≥1 LDP trạng thái "Đang chạy" | Bấm icon Xóa → quan sát nội dung dialog → bấm "Hủy" → bấm lại icon Xóa → bấm "Xác nhận" | Dialog "Xóa Landing Page?" hiện đúng nội dung "Trang '[Tên trang]' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." + nút Hủy/Xác nhận; bấm Hủy → LDP KHÔNG bị xóa, vẫn còn trong danh sách; bấm Xác nhận → LDP "Đang chạy" bị xóa vĩnh viễn, biến mất khỏi danh sách | P1 | Business Rule | NEW |
| SC-LDP-066 | Xóa LDP trạng thái "Hết hạn" | Danh sách LDP | Xóa LDP | REQ-LDP-029 | DOC-v1.4-03 | Có 1 LDP trạng thái "Hết hạn" | Bấm icon Xóa, bấm Xác nhận | LDP bị xóa vĩnh viễn, biến mất khỏi danh sách | P2 | Business Rule | NEW |
| SC-LDP-067 | Xóa LDP trạng thái "Nháp" | Danh sách LDP | Xóa LDP | REQ-LDP-029 | DOC-v1.4-03 | Có 1 LDP trạng thái "Nháp" | Bấm icon Xóa, bấm Xác nhận | LDP bị xóa vĩnh viễn, biến mất khỏi danh sách | P2 | Business Rule | NEW |
| SC-LDP-068 | Xóa LDP trạng thái "Tạm ẩn" | Danh sách LDP | Xóa LDP | REQ-LDP-029 | DOC-v1.4-03 | Có 1 LDP trạng thái "Tạm ẩn" | Bấm icon Xóa, bấm Xác nhận | LDP bị xóa vĩnh viễn, biến mất khỏi danh sách | P2 | Business Rule | NEW |
| SC-LDP-069 | Maxlength "Tên chiến dịch" = 255 ký tự | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-030 | (gap, không PRD — BA chốt rule default 2026-07-31) | Đang ở form cấu hình LDP, trường "Tên chiến dịch" | Nhập đúng 255 ký tự → Lưu; nhập 256 ký tự → Lưu | 255 ký tự: lưu thành công. 256 ký tự: hệ thống CHẶN nhập/hiển thị lỗi rõ ràng (không cho vượt quá 255 ký tự) — KHÔNG crash/lỗi 500/mất dữ liệu khác trên trang | P2 | Validation | NEW |
| SC-LDP-070 | Maxlength "Mục tiêu trang" = 255 ký tự | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-030 | (gap, không PRD — BA chốt rule default 2026-07-31) | Đang ở form cấu hình LDP, trường "Mục tiêu trang" | Nhập đúng 255 ký tự → Lưu; nhập 256 ký tự → Lưu | 255 ký tự: lưu thành công. 256 ký tự: hệ thống CHẶN nhập/hiển thị lỗi rõ ràng (không cho vượt quá 255 ký tự) — KHÔNG crash/lỗi 500 | P2 | Validation | NEW |
| SC-LDP-071 | Maxlength "URL Slug (level 3)" = 255 ký tự | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-030 | (gap, không PRD — BA chốt rule default 2026-07-31) | Đang ở form cấu hình LDP, trường "URL Slug (level 3)" | Nhập đúng 255 ký tự → Lưu; nhập 256 ký tự → Lưu | 255 ký tự: lưu thành công. 256 ký tự: hệ thống CHẶN nhập/hiển thị lỗi rõ ràng (không cho vượt quá 255 ký tự) — KHÔNG crash, kể cả khi kết hợp với BR01 chuẩn hóa URL | P2 | Validation | NEW |
| SC-LDP-072 | XSS/Script injection — field "Tên chiến dịch" | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-031 | (gap, không PRD) | Đang ở form cấu hình LDP, trường "Tên chiến dịch" | Nhập payload `<script>alert(1)</script>`, nhấn Lưu, mở lại LDP quan sát | Lưu thành công (không crash, không alert popup); giá trị hiển thị lại đúng dạng text đã escape (`&lt;script&gt;...`) ở cả form lẫn bảng danh sách | P1 | Security | NEW |
| SC-LDP-073 | XSS/Script injection — field "Mục tiêu trang" | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-031 | (gap, không PRD) | Đang ở form cấu hình LDP, trường "Mục tiêu trang" | Nhập payload `<img src=x onerror=alert(1)>` và `"><script>alert(2)</script>`, nhấn Lưu, mở lại quan sát | Lưu thành công (không crash, không alert popup); cả 2 payload đều bị escape đúng khi hiển thị lại ở form lẫn bảng danh sách, không script nào thực thi | P1 | Security | NEW |
| SC-LDP-074 | XSS/Script injection — Rich Text Editor field render ra site khách hàng thật | Tạo/Sửa LDP | — | REQ-LDP-031 | (gap, không PRD) | Đang ở 1 field Rich Text Editor (VD tiêu đề section, nội dung component), đã publish LDP | Nhập cùng payload XSS như SC-LDP-072/073 (kèm định dạng RTE hợp lệ như bold/color), publish, truy cập LDP ngoài website | Định dạng RTE hợp lệ (bold/color/size) vẫn áp dụng đúng; thẻ/script nguy hiểm (`<script>`, `onerror`, `onload`...) bị loại bỏ/escape — khi xem trang LDP thật ngoài website, KHÔNG có script nào thực thi (không alert, không network call lạ, view-source không thấy `<script>` chưa escape) | P1 | Security | NEW |
| SC-LDP-075 | Dropdown "Loại template" hiển thị đủ/đúng danh sách giá trị | Danh sách LDP | Bộ lọc & Tìm kiếm | REQ-LDP-029 | DOC-v1.4-03 + REQ-LDP-018..022 | Đang ở màn danh sách LDP, chưa thao tác gì với dropdown | Mở dropdown "Tất cả template" (chưa chọn) | Hiển thị đủ 6 mục: "Tất cả template" (mặc định) + đúng 5 template (Camera AI/Campaign Wi-Fi 7/Internet/SA-FPT Play/Thu Lead), đúng tên, đúng thứ tự | P2 | UI | NEW (gap — dropdown/enum option-list completeness, xem `analyze-requirements/references/init.md` §Dropdown/Enum option-list completeness) |
| SC-LDP-076 | Xem chi tiết LDP qua Detail Drawer (read-only) + nút "Chỉnh sửa" | Danh sách LDP | Xem chi tiết (Detail Drawer) | REQ-LDP-032 | DOC-v1.4-05 | Đang ở màn danh sách LDP, có ≥1 LDP | Click vào 1 dòng LDP (ngoài vùng icon Sửa/Xóa/Toggle) | Drawer chi tiết mở bên phải, hiển thị đúng 6 mục (Tên chiến dịch/URL/Mục tiêu/Thời gian hiệu lực/Lần sửa cuối/Trạng thái) khớp dữ liệu dòng đã chọn + nút "Chỉnh sửa" chuyển sang màn sửa | P3 | UI | NEW |
| SC-LDP-077 | Hero Banner (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP template Camera AI đã cấu hình Hero Banner (title/subtitle/description/ảnh/CTA) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Hero Banner hiển thị đúng y hệt title/subtitle/description/ảnh/CTA đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-078 | Hero Banner (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP template Camera AI đã cấu hình Hero Banner (title/subtitle/description/ảnh/CTA) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng viewport Mobile | Hero Banner hiển thị đúng y hệt title/subtitle/description/ảnh/CTA đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-079 | USP/Công nghệ nổi bật (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình 4 USP card (icon/title/bullet) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web | Cả 4 USP card hiển thị đúng y hệt icon/title/bullet đã cấu hình, đúng thứ tự | P1 | Functional | NEW |
| SC-LDP-080 | USP/Công nghệ nổi bật (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình 4 USP card (icon/title/bullet) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng viewport Mobile | Cả 4 USP card hiển thị đúng y hệt icon/title/bullet đã cấu hình, đúng thứ tự | P1 | Functional | NEW |
| SC-LDP-081 | Detail Camera Trong nhà/Ngoài trời (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình khối Detail Camera (ảnh/tên sản phẩm/giá/mô tả) cho cả 2 khối Trong nhà + Ngoài trời với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web | Cả 2 khối hiển thị đúng y hệt ảnh/tên sản phẩm/giá/mô tả đã cấu hình | P1 | Functional | NEW |
| SC-LDP-082 | Detail Camera Trong nhà/Ngoài trời (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình khối Detail Camera (ảnh/tên sản phẩm/giá/mô tả) cho cả 2 khối Trong nhà + Ngoài trời với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng viewport Mobile | Cả 2 khối hiển thị đúng y hệt ảnh/tên sản phẩm/giá/mô tả đã cấu hình | P1 | Functional | NEW |
| SC-LDP-083 | Combo — Chọn Camera phù hợp (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình danh sách combo (tên/giá/% giảm/ảnh) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web | Combo hiển thị đúng y hệt tên/giá/% giảm/ảnh đã cấu hình | P1 | Functional | NEW |
| SC-LDP-084 | Combo — Chọn Camera phù hợp (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình danh sách combo (tên/giá/% giảm/ảnh) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng viewport Mobile | Combo hiển thị đúng y hệt tên/giá/% giảm/ảnh đã cấu hình | P1 | Functional | NEW |
| SC-LDP-085 | App/Ứng dụng FPT Camera (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình bullet list + link store khối App với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web | Bullet list + link store hiển thị đúng y hệt đã cấu hình | P1 | Functional | NEW |
| SC-LDP-086 | App/Ứng dụng FPT Camera (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình bullet list + link store khối App với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng viewport Mobile | Bullet list + link store hiển thị đúng y hệt đã cấu hình | P1 | Functional | NEW |
| SC-LDP-087 | Awards/Giải thưởng (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình danh sách giải thưởng (tên/ảnh/mô tả) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web | Giải thưởng hiển thị đúng y hệt tên/ảnh/mô tả đã cấu hình | P1 | Functional | NEW |
| SC-LDP-088 | Awards/Giải thưởng (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình danh sách giải thưởng (tên/ảnh/mô tả) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng viewport Mobile | Giải thưởng hiển thị đúng y hệt tên/ảnh/mô tả đã cấu hình | P1 | Functional | NEW |
| SC-LDP-089 | FAQ (Web): hiển thị đúng câu hỏi/answer đã cấu hình theo ID | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình ≥2 câu hỏi FAQ, mỗi câu chọn 1 ID khác nhau từ kho FAQ chung với answer khác nhau rõ rệt, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web, mở lần lượt từng câu hỏi | Mỗi câu hỏi hiển thị đúng y hệt answer khớp ID đã chọn — KHÔNG lẫn answer câu khác | P1 | Functional | NEW |
| SC-LDP-090 | FAQ (Mobile): hiển thị đúng câu hỏi/answer đã cấu hình theo ID | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình ≥2 câu hỏi FAQ, mỗi câu chọn 1 ID khác nhau từ kho FAQ chung với answer khác nhau rõ rệt, đã publish | Truy cập LDP trên kênh bằng viewport Mobile, mở lần lượt từng câu hỏi | Mỗi câu hỏi hiển thị đúng y hệt answer khớp ID đã chọn — KHÔNG lẫn answer câu khác | P1 | Functional | NEW |
| SC-LDP-091 | Sticky/Banner cuối trang (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình text banner + CTA khối sticky-cam với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web | Banner + CTA hiển thị đúng y hệt đã cấu hình | P2 | Functional | NEW |
| SC-LDP-092 | Sticky/Banner cuối trang (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Data Accuracy (CMS ↔ Kênh) | REQ-LDP-033 | DOC-v1.4-06 | LDP đã cấu hình text banner + CTA khối sticky-cam với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng viewport Mobile | Banner + CTA hiển thị đúng y hệt đã cấu hình | P2 | Functional | NEW |
| SC-LDP-093 | Hero Banner (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình title/subtitle/description Hero Banner dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web, quan sát Hero Banner | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung banner, không đè ảnh/nút CTA | P2 | UI | NEW |
| SC-LDP-094 | Hero Banner (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình title/subtitle/description Hero Banner dài bất thường | Truy cập LDP trên kênh bằng viewport Mobile, quan sát Hero Banner | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung banner, không đè ảnh/nút CTA | P2 | UI | NEW |
| SC-LDP-095 | USP card (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình title/description 1 USP card dài bất thường | Truy cập LDP trên kênh bằng trình duyệt Web, quan sát carousel USP | Nội dung wrap/truncate có kiểm soát, không tràn khỏi card, card khác vẫn đúng kích thước | P2 | UI | NEW |
| SC-LDP-096 | USP card (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình title/description 1 USP card dài bất thường | Truy cập LDP trên kênh bằng viewport Mobile, quan sát carousel USP | Nội dung wrap/truncate có kiểm soát, không tràn khỏi card, card khác vẫn đúng kích thước | P2 | UI | NEW |
| SC-LDP-097 | Detail Camera (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình mô tả/caption khối Detail Camera (Trong nhà hoặc Ngoài trời) dài bất thường | Truy cập LDP trên kênh bằng trình duyệt Web, quan sát khối Detail Camera | Nội dung wrap/truncate có kiểm soát, không vỡ layout khối | P2 | UI | NEW |
| SC-LDP-098 | Detail Camera (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình mô tả/caption khối Detail Camera dài bất thường | Truy cập LDP trên kênh bằng viewport Mobile, quan sát khối Detail Camera | Nội dung wrap/truncate có kiểm soát, không vỡ layout khối | P2 | UI | NEW |
| SC-LDP-099 | Combo card (Web): tên dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình tên 1 combo dài bất thường | Truy cập LDP trên kênh bằng trình duyệt Web, quan sát card Combo | Tên dài wrap/truncate có kiểm soát, KHÔNG đẩy lệch giá/nút "Mua ngay" | P2 | UI | NEW |
| SC-LDP-100 | Combo card (Mobile): tên dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình tên 1 combo dài bất thường | Truy cập LDP trên kênh bằng viewport Mobile, quan sát card Combo | Tên dài wrap/truncate có kiểm soát, KHÔNG đẩy lệch giá/nút "Mua ngay" | P2 | UI | NEW |
| SC-LDP-101 | App/Ứng dụng (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình bullet list khối App dài bất thường (nhiều dòng, câu dài) | Truy cập LDP trên kênh bằng trình duyệt Web, quan sát khối App | Bullet list wrap có kiểm soát, không vỡ layout khối | P2 | UI | NEW |
| SC-LDP-102 | App/Ứng dụng (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình bullet list khối App dài bất thường | Truy cập LDP trên kênh bằng viewport Mobile, quan sát khối App | Bullet list wrap có kiểm soát, không vỡ layout khối | P2 | UI | NEW |
| SC-LDP-103 | Awards card (Web): tên dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình tên 1 giải thưởng dài bất thường | Truy cập LDP trên kênh bằng trình duyệt Web, quan sát card Award | Tên dài wrap/truncate có kiểm soát, không tràn khỏi card | P2 | UI | NEW |
| SC-LDP-104 | Awards card (Mobile): tên dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình tên 1 giải thưởng dài bất thường | Truy cập LDP trên kênh bằng viewport Mobile, quan sát card Award | Tên dài wrap/truncate có kiểm soát, không tràn khỏi card | P2 | UI | NEW |
| SC-LDP-105 | FAQ answer (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình answer 1 câu FAQ dài bất thường (nhiều đoạn văn) | Truy cập LDP trên kênh bằng trình duyệt Web, mở accordion câu FAQ đó | Accordion mở rộng đúng chiều cao nội dung, KHÔNG vỡ layout, không đè câu hỏi kế tiếp | P2 | UI | NEW |
| SC-LDP-106 | FAQ answer (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Long Content không vỡ layout | REQ-LDP-034 | DOC-v1.4-06 | LDP cấu hình answer 1 câu FAQ dài bất thường | Truy cập LDP trên kênh bằng viewport Mobile, mở accordion câu FAQ đó | Accordion mở rộng đúng chiều cao nội dung, KHÔNG vỡ layout, không đè câu hỏi kế tiếp | P2 | UI | NEW |
| SC-LDP-107 | USP carousel/scroll (Web): chuyển card đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có 4 USP card đã cấu hình dữ liệu khác nhau, đã publish | Trên trình duyệt Web, cuộn/chuyển qua từng USP card | Mỗi card hiển thị đúng dữ liệu tương ứng, không lệch/trộn nội dung giữa các card | P2 | UI | NEW |
| SC-LDP-108 | USP carousel/scroll (Mobile): chuyển card đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có 4 USP card đã cấu hình dữ liệu khác nhau, đã publish | Trên viewport Mobile, vuốt/scroll qua từng USP card | Mỗi card hiển thị đúng dữ liệu tương ứng, không lệch/trộn nội dung giữa các card | P2 | UI | NEW |
| SC-LDP-109 | Detail Camera gallery (Web): chuyển ảnh đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có gallery ảnh khối Detail Camera (4 ảnh, mỗi ảnh 1 label khác nhau), đã publish | Trên trình duyệt Web, bấm next/prev trên gallery (1/4) | Ảnh + label đổi đúng theo đúng thứ tự đã cấu hình, chỉ số trang (VD "2/4") cập nhật đúng | P2 | Functional | NEW |
| SC-LDP-110 | Detail Camera gallery (Mobile): chuyển ảnh đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có gallery ảnh khối Detail Camera (4 ảnh, mỗi ảnh 1 label khác nhau), đã publish | Trên viewport Mobile, vuốt/bấm next-prev trên gallery (1/4) | Ảnh + label đổi đúng theo đúng thứ tự đã cấu hình, chỉ số trang cập nhật đúng | P2 | Functional | NEW |
| SC-LDP-111 | Combo tab filter "Trong nhà"/"Ngoài trời" (Web): chọn tab hiển thị đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có combo đã cấu hình rõ loại "Trong nhà" và "Ngoài trời" riêng biệt, đã publish | Trên trình duyệt Web, bấm chọn lần lượt từng tab "Camera trong nhà" / "Camera ngoài trời" | Danh sách combo hiển thị ĐÚNG loại đã chọn (tab "Trong nhà" chỉ hiện combo Trong nhà, tab "Ngoài trời" chỉ hiện combo Ngoài trời), khớp dữ liệu cấu hình | P1 | Functional | NEW |
| SC-LDP-112 | Combo tab filter "Trong nhà"/"Ngoài trời" (Mobile): chọn tab hiển thị đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có combo đã cấu hình rõ loại "Trong nhà" và "Ngoài trời" riêng biệt, đã publish | Trên viewport Mobile, bấm chọn lần lượt từng tab "Camera trong nhà" / "Camera ngoài trời" | Danh sách combo hiển thị ĐÚNG loại đã chọn, khớp dữ liệu cấu hình | P1 | Functional | NEW |
| SC-LDP-113 | Combo pagination 1/3 (Web): chuyển trang đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có ≥3 trang combo (đủ data để phân trang 1/3), mỗi trang combo khác nhau, đã publish | Trên trình duyệt Web, bấm next/prev pagination combo | Trang combo đổi đúng, đúng dữ liệu combo của trang đó, chỉ số trang (VD "2/3") cập nhật đúng | P2 | Functional | NEW |
| SC-LDP-114 | Combo pagination 1/3 (Mobile): chuyển trang đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có ≥3 trang combo, mỗi trang combo khác nhau, đã publish | Trên viewport Mobile, bấm next/prev pagination combo | Trang combo đổi đúng, đúng dữ liệu combo của trang đó, chỉ số trang cập nhật đúng | P2 | Functional | NEW |
| SC-LDP-115 | Awards pagination 1/3 (Web): chuyển trang đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có ≥3 trang giải thưởng, mỗi trang khác nhau, đã publish | Trên trình duyệt Web, bấm next/prev pagination awards | Trang giải thưởng đổi đúng, đúng dữ liệu giải của trang đó, chỉ số trang cập nhật đúng | P2 | Functional | NEW |
| SC-LDP-116 | Awards pagination 1/3 (Mobile): chuyển trang đúng dữ liệu | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có ≥3 trang giải thưởng, mỗi trang khác nhau, đã publish | Trên viewport Mobile, bấm next/prev pagination awards | Trang giải thưởng đổi đúng, đúng dữ liệu giải của trang đó, chỉ số trang cập nhật đúng | P2 | Functional | NEW |
| SC-LDP-117 | FAQ accordion (Web): mở/đóng đúng nội dung | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có ≥2 câu FAQ với answer khác nhau rõ rệt, đã publish | Trên trình duyệt Web, bấm mở lần lượt từng câu hỏi rồi bấm đóng lại | Mỗi lần mở hiển thị ĐÚNG answer của câu đó (không lẫn answer câu khác); bấm đóng → thu gọn đúng, không còn hiển thị answer | P2 | Functional | NEW |
| SC-LDP-118 | FAQ accordion (Mobile): mở/đóng đúng nội dung | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | Tương tác UI | REQ-LDP-035 | DOC-v1.4-06 | LDP có ≥2 câu FAQ với answer khác nhau rõ rệt, đã publish | Trên viewport Mobile, bấm mở lần lượt từng câu hỏi rồi bấm đóng lại | Mỗi lần mở hiển thị ĐÚNG answer của câu đó (không lẫn answer câu khác); bấm đóng → thu gọn đúng | P2 | Functional | NEW |
| SC-LDP-119 | Hero Banner CTA chính (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | CMS đã cấu hình field "CTA chính" khối Hero Banner với Text cụ thể (VD "Mua ngay") + URL cụ thể, LDP đã publish | Trên trình duyệt Web, click nút CTA chính tại Hero Banner | Trình duyệt điều hướng đúng tới URL đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-120 | Hero Banner CTA chính (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | CMS đã cấu hình field "CTA chính" khối Hero Banner với Text cụ thể + URL cụ thể, LDP đã publish | Trên viewport Mobile, click nút CTA chính tại Hero Banner | Trình duyệt điều hướng đúng tới URL đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-121 | Detail Camera Trong nhà CTA (Web): click điều hướng đúng đích đã cấu hình | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | CMS đã cấu hình CTA khối "Camera Trong nhà" với đích điều hướng cụ thể, LDP đã publish | Trên trình duyệt Web, click nút CTA (VD "Mua ngay") tại khối "Camera Trong nhà" | Điều hướng đúng tới đích đã cấu hình cho khối này, không sai/không lỗi | P1 | Functional | NEW |
| SC-LDP-122 | Detail Camera Trong nhà CTA (Mobile): click điều hướng đúng đích đã cấu hình | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | CMS đã cấu hình CTA khối "Camera Trong nhà" với đích điều hướng cụ thể, LDP đã publish | Trên viewport Mobile, click nút CTA tại khối "Camera Trong nhà" | Điều hướng đúng tới đích đã cấu hình cho khối này, không sai/không lỗi | P1 | Functional | NEW |
| SC-LDP-123 | Detail Camera Ngoài trời CTA (Web): click điều hướng đúng đích đã cấu hình | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | CMS đã cấu hình CTA khối "Camera Ngoài trời" với đích điều hướng cụ thể, LDP đã publish | Trên trình duyệt Web, click nút CTA tại khối "Camera Ngoài trời" | Điều hướng đúng tới đích đã cấu hình cho khối này, không sai/không lỗi | P1 | Functional | NEW |
| SC-LDP-124 | Detail Camera Ngoài trời CTA (Mobile): click điều hướng đúng đích đã cấu hình | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | CMS đã cấu hình CTA khối "Camera Ngoài trời" với đích điều hướng cụ thể, LDP đã publish | Trên viewport Mobile, click nút CTA tại khối "Camera Ngoài trời" | Điều hướng đúng tới đích đã cấu hình cho khối này, không sai/không lỗi | P1 | Functional | NEW |
| SC-LDP-125 | Combo card CTA (Web): click "Mua ngay" điều hướng đúng combo tương ứng | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | ≥2 combo khác nhau trong khối "Chọn Camera phù hợp", mỗi combo có đích điều hướng riêng, LDP đã publish | Trên trình duyệt Web, click "Mua ngay" của 1 combo cụ thể | Điều hướng đúng tới sản phẩm/URL tương ứng ĐÚNG combo đã click, KHÔNG lẫn sang combo khác | P1 | Functional | NEW |
| SC-LDP-126 | Combo card CTA (Mobile): click "Mua ngay" điều hướng đúng combo tương ứng | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | ≥2 combo khác nhau trong khối "Chọn Camera phù hợp", mỗi combo có đích điều hướng riêng, LDP đã publish | Trên viewport Mobile, click "Mua ngay" của 1 combo cụ thể | Điều hướng đúng tới sản phẩm/URL tương ứng ĐÚNG combo đã click, KHÔNG lẫn sang combo khác | P1 | Functional | NEW |
| SC-LDP-127 | Banner cuối trang CTA (Web): click điều hướng/mở đúng theo cấu hình | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | CMS đã cấu hình CTA khối banner cuối trang (sticky-cam) với đích cụ thể, LDP đã publish | Trên trình duyệt Web, click nút CTA tại banner cuối trang | Điều hướng đúng URL đã cấu hình HOẶC mở đúng Popup Form theo đúng cơ chế thật, không rơi vào trường hợp sai/không phản hồi | P1 | Functional | NEW |
| SC-LDP-128 | Banner cuối trang CTA (Mobile): click điều hướng/mở đúng theo cấu hình | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | CTA chính — Điều hướng đúng URL | REQ-LDP-036 | User confirm chat | CMS đã cấu hình CTA khối banner cuối trang (sticky-cam) với đích cụ thể, LDP đã publish | Trên viewport Mobile, click nút CTA tại banner cuối trang | Điều hướng đúng URL đã cấu hình HOẶC mở đúng Popup Form theo đúng cơ chế thật, không rơi vào trường hợp sai/không phản hồi | P1 | Functional | NEW |
| SC-LDP-129 | Sửa LDP KHÔNG đổi URL Route của chính nó → Lưu PASS, không tự báo trùng (self-exclusion) | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-002 | (gap, không PRD — suy luận trực tiếp từ BR01 Unique URL Check, PRD không nói rõ cơ chế loại trừ bản ghi đang sửa) | 1 LDP đã tồn tại với URL Route X (record đang sửa chính là chủ sở hữu hợp lệ của URL X) | Sửa LDP đó, KHÔNG thay đổi URL Route (giữ nguyên X), chỉ sửa field khác rồi bấm Lưu | Lưu THÀNH CÔNG, KHÔNG bị chặn/báo lỗi "trùng URL" — Unique URL Check phải tự loại trừ chính bản ghi đang sửa khỏi phép so sánh trùng lặp | P1 | Business Rule | NEW (2026-07-23 (7), gap Edit-specific — rủi ro lỗi self-exclusion kinh điển nếu unique check so cả với chính nó) |
| SC-LDP-130 | Sửa 1 LDP đang "Đang chạy", chỉ đổi 1 field nhỏ → Lưu KHÔNG được mất cấu hình khác / KHÔNG tự đổi trạng thái | Tạo/Sửa LDP | — | REQ-LDP-037 | (gap, không PRD — PRD không mô tả hành vi Lưu khi Sửa 1 LDP đã publish) | 1 LDP trạng thái "Đang chạy" đã cấu hình đầy đủ: ≥3 section (đã sắp xếp thứ tự cụ thể), Thời gian hiệu lực (Start/End cụ thể), SEO (Meta Title/Description/OG Image), Màu nền tùy chỉnh | Vào màn Sửa LDP đó, CHỈ đổi 1 field nhỏ không liên quan (VD "Tên chiến dịch"), KHÔNG động vào section/thời gian hiệu lực/SEO, bấm Lưu (hoặc "Hoàn thành") | Field "Tên chiến dịch" cập nhật đúng giá trị mới; TOÀN BỘ cấu hình khác (section + thứ tự, Thời gian hiệu lực, SEO, Màu nền) giữ NGUYÊN VẸN không bị mất/reset/rỗng; trạng thái LDP vẫn là "Đang chạy" (KHÔNG tự động chuyển về "Nháp" hay trạng thái khác) | P1 | Business Rule | NEW (2026-07-23 (7), gap chủ động — mirror pattern BUG-003 PROMO: sửa 1 field nhỏ → server âm thầm xóa sạch Cycles/cấu hình khác. Đây là gap Edit-specific quan trọng nhất, LDP module này chưa từng có SC test silent-data-loss khi Sửa) |
| SC-LDP-131 | Hero Banner (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Hero Banner (`banner-cam-hero`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Hero Banner hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-132 | Hero Banner (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Hero Banner (`banner-cam-hero`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Hero Banner hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-133 | USP "Vì sao chọn SpeedX" (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình USP "Vì sao chọn SpeedX" (`info-camp-usp`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | USP "Vì sao chọn SpeedX" hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-134 | USP "Vì sao chọn SpeedX" (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình USP "Vì sao chọn SpeedX" (`info-camp-usp`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | USP "Vì sao chọn SpeedX" hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-135 | Countdown khuyến mãi (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Countdown khuyến mãi (`timer-camp-countdown`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Countdown khuyến mãi hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-136 | Countdown khuyến mãi (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Countdown khuyến mãi (`timer-camp-countdown`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Countdown khuyến mãi hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-137 | Bảng giá gói cước (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Bảng giá gói cước (`products-inet`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Bảng giá gói cước hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-138 | Bảng giá gói cước (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Bảng giá gói cước (`products-inet`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Bảng giá gói cước hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-139 | Công nghệ nổi bật / So sánh Wi-Fi (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Công nghệ nổi bật / So sánh Wi-Fi (`compare-camp`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Công nghệ nổi bật / So sánh Wi-Fi hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-140 | Công nghệ nổi bật / So sánh Wi-Fi (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Công nghệ nổi bật / So sánh Wi-Fi (`compare-camp`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Công nghệ nổi bật / So sánh Wi-Fi hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-141 | Đối tượng phù hợp (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Đối tượng phù hợp (`targets-camp`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Đối tượng phù hợp hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-142 | Đối tượng phù hợp (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Đối tượng phù hợp (`targets-camp`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Đối tượng phù hợp hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-143 | Review có gì HOT (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Review có gì HOT (`reviews-lead`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Review có gì HOT hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-144 | Review có gì HOT (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Review có gì HOT (`reviews-lead`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Review có gì HOT hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-145 | FAQ (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình FAQ (`faq-cam`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | FAQ hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-146 | FAQ (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình FAQ (`faq-cam`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | FAQ hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-147 | Banner cuối trang (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Banner cuối trang (`sticky-cam`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Banner cuối trang hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-148 | Banner cuối trang (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Data Accuracy — Campaign Wi-Fi 7 | REQ-LDP-038 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã cấu hình Banner cuối trang (`sticky-cam`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Banner cuối trang hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-149 | Hero Banner (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Hero Banner (`banner-cam-hero`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Hero Banner | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-150 | Hero Banner (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Hero Banner (`banner-cam-hero`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Hero Banner | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-151 | USP "Vì sao chọn SpeedX" (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của USP "Vì sao chọn SpeedX" (`info-camp-usp`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát USP "Vì sao chọn SpeedX" | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-152 | USP "Vì sao chọn SpeedX" (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của USP "Vì sao chọn SpeedX" (`info-camp-usp`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát USP "Vì sao chọn SpeedX" | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-153 | Bảng giá gói cước (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Bảng giá gói cước (`products-inet`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Bảng giá gói cước | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-154 | Bảng giá gói cước (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Bảng giá gói cước (`products-inet`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Bảng giá gói cước | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-155 | Công nghệ nổi bật / So sánh Wi-Fi (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Công nghệ nổi bật / So sánh Wi-Fi (`compare-camp`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Công nghệ nổi bật / So sánh Wi-Fi | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-156 | Công nghệ nổi bật / So sánh Wi-Fi (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Công nghệ nổi bật / So sánh Wi-Fi (`compare-camp`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Công nghệ nổi bật / So sánh Wi-Fi | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-157 | Đối tượng phù hợp (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Đối tượng phù hợp (`targets-camp`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Đối tượng phù hợp | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-158 | Đối tượng phù hợp (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Đối tượng phù hợp (`targets-camp`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Đối tượng phù hợp | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-159 | Review có gì HOT (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Review có gì HOT (`reviews-lead`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Review có gì HOT | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-160 | Review có gì HOT (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của Review có gì HOT (`reviews-lead`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Review có gì HOT | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-161 | FAQ (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của FAQ (`faq-cam`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát FAQ | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-162 | FAQ (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Long Content — Campaign Wi-Fi 7 | REQ-LDP-039 | DOC-v1.4-07 | LDP cấu hình nội dung text tự do của FAQ (`faq-cam`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát FAQ | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-163 | Pricing tab filter (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "Pricing tab filter" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Chọn 1 tab lọc gói ("Internet có mạng"/"Internet gia đình"/"Combo Internet truyền hình") | Danh sách gói cước hiển thị ĐÚNG loại đã chọn, khớp dữ liệu cấu hình | P2 | UI | NEW |
| SC-LDP-164 | Pricing tab filter (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "Pricing tab filter" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Chọn 1 tab lọc gói ("Internet có mạng"/"Internet gia đình"/"Combo Internet truyền hình") | Danh sách gói cước hiển thị ĐÚNG loại đã chọn, khớp dữ liệu cấu hình | P2 | UI | NEW |
| SC-LDP-165 | Pricing pagination (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "Pricing pagination" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Bấm next/prev chuyển trang gói cước (1/3) | Trang gói cước đổi đúng, đúng dữ liệu gói của trang đó | P2 | UI | NEW |
| SC-LDP-166 | Pricing pagination (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "Pricing pagination" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Bấm next/prev chuyển trang gói cước (1/3) | Trang gói cước đổi đúng, đúng dữ liệu gói của trang đó | P2 | UI | NEW |
| SC-LDP-167 | Compare modal (So sánh Wi-Fi) (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "Compare modal (So sánh Wi-Fi)" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Bấm nút "FPT Wi-Fi 7 vượt trội thế nào?" | Modal "So sánh WiFi 7 vs WiFi 6/6E vs WiFi 5" mở đúng, đủ dữ liệu bảng so sánh; bấm đóng → modal đóng đúng | P2 | UI | NEW |
| SC-LDP-168 | Compare modal (So sánh Wi-Fi) (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "Compare modal (So sánh Wi-Fi)" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Bấm nút "FPT Wi-Fi 7 vượt trội thế nào?" | Modal "So sánh WiFi 7 vs WiFi 6/6E vs WiFi 5" mở đúng, đủ dữ liệu bảng so sánh; bấm đóng → modal đóng đúng | P2 | UI | NEW |
| SC-LDP-169 | Reviews video carousel (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "Reviews video carousel" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Bấm next/prev chuyển video review (1/3) | Video/thumbnail đổi đúng theo đúng thứ tự cấu hình | P2 | UI | NEW |
| SC-LDP-170 | Reviews video carousel (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "Reviews video carousel" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Bấm next/prev chuyển video review (1/3) | Video/thumbnail đổi đúng theo đúng thứ tự cấu hình | P2 | UI | NEW |
| SC-LDP-171 | FAQ accordion (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "FAQ accordion" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Bấm mở 1 câu hỏi | Đúng answer của câu đó (không lẫn answer câu khác); bấm đóng → thu gọn đúng | P2 | UI | NEW |
| SC-LDP-172 | FAQ accordion (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | Tương tác UI — Campaign Wi-Fi 7 | REQ-LDP-040 | DOC-v1.4-07 | LDP template Campaign Wi-Fi 7 đã publish, control "FAQ accordion" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Bấm mở 1 câu hỏi | Đúng answer của câu đó (không lẫn answer câu khác); bấm đóng → thu gọn đúng | P2 | UI | NEW |
| SC-LDP-173 | Hero Banner CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại khối Hero Banner với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại khối Hero Banner | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-174 | Hero Banner CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại khối Hero Banner với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại khối Hero Banner | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-175 | Countdown banner CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại khối Countdown ("Nâng cấp ngay") với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại khối Countdown ("Nâng cấp ngay") | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-176 | Countdown banner CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại khối Countdown ("Nâng cấp ngay") với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại khối Countdown ("Nâng cấp ngay") | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-177 | Pricing card CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại 1 gói cước cụ thể trong khối Bảng giá với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại 1 gói cước cụ thể trong khối Bảng giá | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-178 | Pricing card CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại 1 gói cước cụ thể trong khối Bảng giá với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại 1 gói cước cụ thể trong khối Bảng giá | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-179 | Compare/tech section CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại khối "Công nghệ nổi bật" (nút "Nâng cấp ngay") với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại khối "Công nghệ nổi bật" (nút "Nâng cấp ngay") | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-180 | Compare/tech section CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại khối "Công nghệ nổi bật" (nút "Nâng cấp ngay") với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại khối "Công nghệ nổi bật" (nút "Nâng cấp ngay") | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-181 | Banner cuối trang (sticky-cam) CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại banner cuối trang với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại banner cuối trang | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-182 | Banner cuối trang (sticky-cam) CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | CTA chính — Campaign Wi-Fi 7 | REQ-LDP-041 | DOC-v1.4-07 | CMS đã cấu hình nút CTA tại banner cuối trang với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại banner cuối trang | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-183 | Hero Banner (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Hero Banner (`banner-cam-hero`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Hero Banner hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-184 | Hero Banner (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Hero Banner (`banner-cam-hero`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Hero Banner hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-185 | Countdown khuyến mãi (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Countdown khuyến mãi (`timer-camp-countdown`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Countdown khuyến mãi hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-186 | Countdown khuyến mãi (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Countdown khuyến mãi (`timer-camp-countdown`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Countdown khuyến mãi hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-187 | Bảng giá gói cước (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Bảng giá gói cước (`products-inet`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Bảng giá gói cước hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-188 | Bảng giá gói cước (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Bảng giá gói cước (`products-inet`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Bảng giá gói cước hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-189 | Tiện ích (Giá ưu đãi, nhiều tiện ích) (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Tiện ích (Giá ưu đãi, nhiều tiện ích) (`info-usp`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Tiện ích (Giá ưu đãi, nhiều tiện ích) hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-190 | Tiện ích (Giá ưu đãi, nhiều tiện ích) (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Tiện ích (Giá ưu đãi, nhiều tiện ích) (`info-usp`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Tiện ích (Giá ưu đãi, nhiều tiện ích) hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-191 | FPT Play Box / Truyền hình giải trí (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình FPT Play Box / Truyền hình giải trí (`playbox-inet`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | FPT Play Box / Truyền hình giải trí hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-192 | FPT Play Box / Truyền hình giải trí (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình FPT Play Box / Truyền hình giải trí (`playbox-inet`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | FPT Play Box / Truyền hình giải trí hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-193 | Review có gì HOT (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Review có gì HOT (`reviews-lead`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Review có gì HOT hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-194 | Review có gì HOT (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Review có gì HOT (`reviews-lead`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Review có gì HOT hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-195 | Hướng dẫn thủ tục (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Hướng dẫn thủ tục (`procedure-lead`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Hướng dẫn thủ tục hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-196 | Hướng dẫn thủ tục (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Hướng dẫn thủ tục (`procedure-lead`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Hướng dẫn thủ tục hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-197 | Ưu đãi HOT dành cho bạn (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Ưu đãi HOT dành cho bạn (`promo-inet`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Ưu đãi HOT dành cho bạn hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-198 | Ưu đãi HOT dành cho bạn (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Ưu đãi HOT dành cho bạn (`promo-inet`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Ưu đãi HOT dành cho bạn hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-199 | FAQ (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình FAQ (`faq-cam`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | FAQ hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-200 | FAQ (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình FAQ (`faq-cam`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | FAQ hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-201 | Banner cuối trang (Web): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Banner cuối trang (`sticky-cam`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Web (desktop) | Banner cuối trang hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-202 | Banner cuối trang (Mobile): hiển thị đúng dữ liệu đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Data Accuracy — Internet | REQ-LDP-042 | DOC-v1.4-08 | LDP template Internet đã cấu hình Banner cuối trang (`sticky-cam`) với giá trị cụ thể, đã publish | Truy cập LDP trên kênh bằng trình duyệt Mobile | Banner cuối trang hiển thị đúng y hệt nội dung (text/ảnh/giá/số liệu...) đã cấu hình trên CMS, không thiếu/sai/lệch | P1 | Functional | NEW |
| SC-LDP-203 | Hero Banner (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Hero Banner (`banner-cam-hero`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Hero Banner | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-204 | Hero Banner (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Hero Banner (`banner-cam-hero`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Hero Banner | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-205 | Bảng giá gói cước (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Bảng giá gói cước (`products-inet`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Bảng giá gói cước | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-206 | Bảng giá gói cước (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Bảng giá gói cước (`products-inet`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Bảng giá gói cước | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-207 | Tiện ích (Giá ưu đãi, nhiều tiện ích) (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Tiện ích (Giá ưu đãi, nhiều tiện ích) (`info-usp`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Tiện ích (Giá ưu đãi, nhiều tiện ích) | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-208 | Tiện ích (Giá ưu đãi, nhiều tiện ích) (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Tiện ích (Giá ưu đãi, nhiều tiện ích) (`info-usp`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Tiện ích (Giá ưu đãi, nhiều tiện ích) | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-209 | FPT Play Box / Truyền hình giải trí (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của FPT Play Box / Truyền hình giải trí (`playbox-inet`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát FPT Play Box / Truyền hình giải trí | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-210 | FPT Play Box / Truyền hình giải trí (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của FPT Play Box / Truyền hình giải trí (`playbox-inet`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát FPT Play Box / Truyền hình giải trí | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-211 | Review có gì HOT (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Review có gì HOT (`reviews-lead`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Review có gì HOT | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-212 | Review có gì HOT (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Review có gì HOT (`reviews-lead`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Review có gì HOT | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-213 | Hướng dẫn thủ tục (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Hướng dẫn thủ tục (`procedure-lead`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Hướng dẫn thủ tục | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-214 | Hướng dẫn thủ tục (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Hướng dẫn thủ tục (`procedure-lead`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Hướng dẫn thủ tục | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-215 | Ưu đãi HOT dành cho bạn (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Ưu đãi HOT dành cho bạn (`promo-inet`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát Ưu đãi HOT dành cho bạn | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-216 | Ưu đãi HOT dành cho bạn (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của Ưu đãi HOT dành cho bạn (`promo-inet`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát Ưu đãi HOT dành cho bạn | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-217 | FAQ (Web): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của FAQ (`faq-cam`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Web (desktop), quan sát FAQ | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-218 | FAQ (Mobile): nội dung dài không vỡ layout | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Long Content — Internet | REQ-LDP-043 | DOC-v1.4-08 | LDP cấu hình nội dung text tự do của FAQ (`faq-cam`) dài bất thường (VD gấp 3-5 lần độ dài mẫu hiện tại) | Truy cập LDP trên kênh bằng trình duyệt Mobile, quan sát FAQ | Nội dung wrap/truncate có kiểm soát, KHÔNG tràn khỏi khung/đè lên phần tử khác, không vỡ bố cục | P2 | UI | NEW |
| SC-LDP-219 | Pricing tab filter (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "Pricing tab filter" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Chọn 1 tab lọc gói ("Internet có mạng"/"Internet gia đình"/"Combo Internet truyền hình") | Danh sách gói cước hiển thị ĐÚNG loại đã chọn, khớp dữ liệu cấu hình | P2 | UI | NEW |
| SC-LDP-220 | Pricing tab filter (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "Pricing tab filter" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Chọn 1 tab lọc gói ("Internet có mạng"/"Internet gia đình"/"Combo Internet truyền hình") | Danh sách gói cước hiển thị ĐÚNG loại đã chọn, khớp dữ liệu cấu hình | P2 | UI | NEW |
| SC-LDP-221 | Pricing pagination (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "Pricing pagination" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Bấm next/prev chuyển trang gói cước (1/4) | Trang gói cước đổi đúng, đúng dữ liệu gói của trang đó | P2 | UI | NEW |
| SC-LDP-222 | Pricing pagination (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "Pricing pagination" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Bấm next/prev chuyển trang gói cước (1/4) | Trang gói cước đổi đúng, đúng dữ liệu gói của trang đó | P2 | UI | NEW |
| SC-LDP-223 | Reviews video carousel (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "Reviews video carousel" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Bấm next/prev chuyển video review (1/3) | Video/thumbnail đổi đúng theo đúng thứ tự cấu hình | P2 | UI | NEW |
| SC-LDP-224 | Reviews video carousel (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "Reviews video carousel" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Bấm next/prev chuyển video review (1/3) | Video/thumbnail đổi đúng theo đúng thứ tự cấu hình | P2 | UI | NEW |
| SC-LDP-225 | Promo carousel ("Ưu đãi HOT dành cho bạn") (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "Promo carousel ("Ưu đãi HOT dành cho bạn")" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Bấm next/prev chuyển banner ưu đãi (1/3) | Banner đổi đúng theo đúng thứ tự cấu hình | P2 | UI | NEW |
| SC-LDP-226 | Promo carousel ("Ưu đãi HOT dành cho bạn") (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "Promo carousel ("Ưu đãi HOT dành cho bạn")" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Bấm next/prev chuyển banner ưu đãi (1/3) | Banner đổi đúng theo đúng thứ tự cấu hình | P2 | UI | NEW |
| SC-LDP-227 | FAQ accordion (Web): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "FAQ accordion" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Web (desktop), Bấm mở 1 câu hỏi | Đúng answer của câu đó (không lẫn answer câu khác); bấm đóng → thu gọn đúng | P2 | UI | NEW |
| SC-LDP-228 | FAQ accordion (Mobile): tương tác đúng dữ liệu | Hiển thị LDP trên kênh — Template Internet (Channel Render) | Tương tác UI — Internet | REQ-LDP-044 | DOC-v1.4-08 | LDP template Internet đã publish, control "FAQ accordion" có ≥2 giá trị/trang/tab dữ liệu khác nhau đã cấu hình | Trên trình duyệt Mobile, Bấm mở 1 câu hỏi | Đúng answer của câu đó (không lẫn answer câu khác); bấm đóng → thu gọn đúng | P2 | UI | NEW |
| SC-LDP-229 | Hero Banner CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại khối Hero Banner với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại khối Hero Banner | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-230 | Hero Banner CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại khối Hero Banner với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại khối Hero Banner | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-231 | Countdown banner CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại khối Countdown ("Giảm thêm 50k") với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại khối Countdown ("Giảm thêm 50k") | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-232 | Countdown banner CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại khối Countdown ("Giảm thêm 50k") với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại khối Countdown ("Giảm thêm 50k") | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-233 | Pricing card CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại 1 gói cước cụ thể trong khối Bảng giá với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại 1 gói cước cụ thể trong khối Bảng giá | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-234 | Pricing card CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại 1 gói cước cụ thể trong khối Bảng giá với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại 1 gói cước cụ thể trong khối Bảng giá | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-235 | PlayBox block CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại khối "Giải trí không giới hạn FPT Play Box" (nút "Đăng ký ngay"/"Nhận tư vấn") với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại khối "Giải trí không giới hạn FPT Play Box" (nút "Đăng ký ngay"/"Nhận tư vấn") | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-236 | PlayBox block CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại khối "Giải trí không giới hạn FPT Play Box" (nút "Đăng ký ngay"/"Nhận tư vấn") với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại khối "Giải trí không giới hạn FPT Play Box" (nút "Đăng ký ngay"/"Nhận tư vấn") | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-237 | Banner cuối trang (sticky-cam) CTA (Web): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại banner cuối trang với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Web (desktop), click nút CTA tại banner cuối trang | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-238 | Banner cuối trang (sticky-cam) CTA (Mobile): click điều hướng đúng URL đã cấu hình CMS | Hiển thị LDP trên kênh — Template Internet (Channel Render) | CTA chính — Internet | REQ-LDP-045 | DOC-v1.4-08 | CMS đã cấu hình nút CTA tại banner cuối trang với Text + URL/đích cụ thể, LDP đã publish | Trên trình duyệt Mobile, click nút CTA tại banner cuối trang | Trình duyệt điều hướng đúng tới đích đã cấu hình trên CMS, không sai/không lỗi 404/không mở nhầm trang khác | P1 | Functional | NEW |
| SC-LDP-239 | Toggle ẩn/hiện 1 section riêng lẻ — không xóa cấu hình | Tạo/Sửa LDP | Toggle ẩn/hiện từng Section | REQ-LDP-046 | DOC-v1.4-15 | Đang ở màn cấu hình LDP (Cấu trúc LDP), có ≥2 section trong danh sách, LDP đã publish | Tắt Toggle "Hiển thị" của 1 section bất kỳ, lưu/hoàn thành, kiểm tra trang đã xuất bản; sau đó bật lại Toggle, lưu lại | Sau khi tắt: section đó KHÔNG hiển thị trên trang xuất bản (kênh khách hàng), nhưng vẫn còn nguyên trong danh sách "Cấu trúc LDP" trên CMS (không bị xóa, cấu hình/nội dung giữ nguyên); các section khác không đổi vị trí/nội dung. Sau khi bật lại: section hiển thị trở lại đúng vị trí cũ + đúng nội dung đã cấu hình trước đó (không bị reset) | P2 | Functional | NEW |
| SC-LDP-240 | Cấu hình Nền riêng cho 1 Section (Màu nền + Ảnh nền), độc lập với Màu nền toàn trang | Tạo/Sửa LDP | Cấu hình Nền riêng theo Section | REQ-LDP-047 | DOC-v1.4-16 | Đang sửa 1 section bất kỳ (VD "Công nghệ nổi bật"), LDP đã set sẵn Màu nền toàn trang khác mặc định (BR07) | Mở nhóm "Nền section", set Màu nền + Ảnh nền riêng khác với Màu nền toàn trang, Lưu section, publish | Section đó hiển thị ĐÚNG Màu nền/Ảnh nền riêng đã set (không bị Màu nền toàn trang ghi đè); các section khác KHÔNG bị ảnh hưởng, vẫn theo Màu nền toàn trang (nếu chưa set riêng) | P2 | UI | NEW |
| SC-LDP-241 | Dropdown "Số dòng/trang" hiển thị đủ/đúng 4 giá trị (5/10/20/50) | Danh sách LDP | Phân trang | REQ-LDP-029 | DOC-v1.4-16 | Đang ở màn danh sách LDP, chưa thao tác gì với dropdown "Số dòng/trang" | Mở dropdown "10 / trang" (chưa chọn) | Hiển thị đủ 4 giá trị: 5 / trang, 10 / trang (mặc định), 20 / trang, 50 / trang, đúng thứ tự | P2 | UI | NEW (gap — dropdown/enum option-list completeness, cùng lớp SC-LDP-075) |
| SC-LDP-242 | Nút Previous/Next bị disable khi danh sách chỉ có 1 trang | Danh sách LDP | Phân trang | REQ-LDP-029 | DOC-v1.4-16 | Đang ở màn danh sách LDP, số bản ghi hiện có ≤ số dòng/trang đang chọn (chỉ đủ 1 trang duy nhất) | Quan sát nút Previous và Next | Cả 2 nút Previous và Next đều ở trạng thái disable (không bấm được) | P3 | UI | NEW |

#### Source Detail per Scenario (verbatim quotes — `references/quoting-guide.md`)

##### SC-LDP-001 / SC-LDP-002 / SC-LDP-003 — Workflow tạo/sửa LDP
**Source Quote:**
> "Bước 4: Người dùng chọn 1 trong các template có sẵn hoặc "Bắt đầu tạo" 1 LDP mới dựa vào các component dùng chung ... Trường hợp 1: Bắt đầu tạo 1 LDP dựa vào các component dùng chung ... Bước 6.3: Sau khi chỉnh sửa hoàn tất nhấn "Lưu nháp" (lưu lại mà chưa pusblish ở trạng thái Draft) hoặc "Hoàn thành" (pushlish LDP) ... Trường hợp 2: Chọn các template có sẵn ... Bước 7.2: Người dùng nhấn nút "Hoàn thành". Bước 8: Hệ thống ghi nhận, tạo đường dẫn route độc lập và lưu trữ thông tin chiến dịch."

**Source Location:** `DOC-v1.4-01 §III.1.a "Workflow & Diễn giải các bước thực hiện", page 4-5`
**Analyst Note:** 2 nhánh workflow rõ ràng: (1) tự dựng từ component (Bước 6.1-6.3, có "Lưu nháp"/"Hoàn thành"), (2) chọn template có sẵn (Bước 7.1-7.2, chỉ có "Hoàn thành"). SC-LDP-003 (sửa) suy từ Bước 2 "chọn 'Sửa' một chiến dịch LDP trên danh sách".

**✅ SC-LDP-003 cụ thể hóa (2026-07-23 (7), UPDATE theo yêu cầu user):** PRD chỉ nói chung chung "chọn Sửa một chiến dịch" (Bước 2), không mô tả chi tiết hành vi preload từng loại field — đây là khoảng trống PRD im lặng, không phải mâu thuẫn. Trước đây SC-LDP-003 chỉ verify "vào đúng màn + hiển thị đầy đủ dữ liệu hiện có" ở mức khái quát, không đủ để bắt lỗi preload sai từng loại field cụ thể (dropdown chọn nhầm option, ảnh preload rỗng, RTE mất định dạng...). Đã mở rộng Expected Result liệt kê rõ từng loại field cần verify riêng — cùng bài học đã ghi nhận ở dự án này (BUG-005 PROMO: không được suy diễn "đúng" từ 1 câu chung chung, phải verify giá trị pristine/preload cụ thể).

##### SC-LDP-129 — Unique URL Check self-exclusion khi Sửa (gap Edit-specific)
**Source Quote:**
> không có trong PRD — suy luận trực tiếp từ BR01 (xem Source Quote SC-LDP-004..007 ngay dưới): PRD chỉ nói "Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu", không nói rõ khi SỬA một bản ghi đã tồn tại thì phép so sánh trùng lặp có tự loại trừ chính bản ghi đó hay không.

**Source Location:** `DOC-v1.4-01 §III.1.b BR01, page 5 (suy luận, không có câu riêng cho trường hợp Sửa)`
**Analyst Note:** Gap Edit-specific phát hiện qua user recheck (2026-07-23): SC-LDP-007 (unique check) từ trước tới nay chỉ test theo hướng Tạo mới/đổi sang URL của LDP KHÁC — chưa từng có case "Sửa mà giữ nguyên URL của chính mình". Đây là lỗi kinh điển trong implementation unique-check (so sánh trùng lặp thường quên loại trừ chính record đang update) — nếu không tự loại trừ, mọi thao tác Sửa (không đổi URL) sẽ bị false-positive chặn nhầm. Đã làm rõ lại Given của SC-LDP-007 (thêm chữ "KHÁC") để 2 SC không chồng lấn phạm vi test.

##### SC-LDP-130 — Sửa LDP "Đang chạy" không mất cấu hình / không tự đổi trạng thái (gap Edit-specific, mirror BUG-003)
**Source Quote:**
> không có trong PRD — PRD (Workflow §III.1.a + BR11 §III.1.b) chỉ mô tả luồng Tạo mới (Bước 1-8) và luồng chuyển "Nháp"→"Đang chạy" qua nút "Hoàn thành" (C-CMS-007), KHÔNG mô tả hành vi Lưu khi Sửa một LDP ĐÃ ở trạng thái "Đang chạy" — cụ thể là có giữ nguyên cấu hình các phần không bị đụng tới hay không.

**Source Location:** `DOC-v1.4-01 — gap chủ động, không có §section cụ thể cho trường hợp này`
**Analyst Note:** Đây là gap quan trọng nhất trong đợt rà soát Edit-specific case (2026-07-23 (7), theo yêu cầu user). Project đã ghi nhận 1 bug Critical CÙNG PATTERN ở module khác — **BUG-003 (PROMO, v1.3):** "Sửa 1 record chỉ đổi Tag line (không đụng Gói tính cước/Chu kỳ) → Lưu 'thành công' nhưng server âm thầm ghi đè `Cycles` thành mảng RỖNG, xoá sạch Gói tính cước/Chu kỳ/Tag line/Nội dung — silent data loss, không cảnh báo, rủi ro áp dụng cho MỌI record khi Sửa." LDP có cấu trúc dữ liệu phức tạp tương tự (nhiều section + field rời rạc lưu chung 1 record) nên rủi ro cùng root-cause class là có thật, dù chưa có bằng chứng cụ thể trên LDP — đưa vào diện test chủ động (P1) thay vì chờ phát hiện qua vibe-test. Đã tạo **REQ-LDP-037** mới (gap-driven, không PRD) để trace SC này, tương tự cách REQ-LDP-030/031 (maxlength/XSS) đã được tạo cho các gap chủ động khác của LDP.

##### SC-LDP-004 / SC-LDP-005 / SC-LDP-006 / SC-LDP-007 — BR01 URL Route
**Source Quote:**
> "BR01 Cấu trúc và tính duy nhất của URL Route LDP: - Landing Page hỗ trợ cấu trúc URL 1 cấp hoặc 2,3 cấp sau tên miền fpt.vn/ bằng cách cho phép nhập tay tự do level 3: + Cấu trúc 1 cấp: fpt.vn/ (là domain hiện hữu) + Cấu trúc 2,3 cấp: fpt.vn/{subpath}/{slug} (khi nhập tay level 3). - Khi lưu, hệ thống tự động chuẩn hóa đường dẫn (loại bỏ ký tự / dư thừa). - Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu. Việc đảm bảo đường dẫn (level 3) không bị trùng lặp là quy trình kiểm tra thủ công (Vận hành tự truy cập thử đường dẫn mong muốn ngoài website, nếu trả về trang lỗi 404 thì đường dẫn đó khả dụng và có thể sử dụng để cấu hình)."

**Source Location:** `DOC-v1.4-01 §III.1.b BR01, page 5`
**Analyst Note:** 4 SC bám sát 4 mệnh đề của BR01: cấu trúc 1 cấp (004), 2-3 cấp (005), chuẩn hóa khi lưu (006), unique check 2 lớp DB+thủ công 404 (007, gắn C-CMS-006 vì 2 câu hơi mâu thuẫn mức tự động hóa).

**✅ C-CMS-006 RESOLVED (2026-07-20):** User xác nhận hệ thống CHẶN lưu khi URL trùng, kèm thông báo lỗi (nội dung message BA cung cấp sau). SC-LDP-007 expected result đã cập nhật theo hướng "chặn + báo lỗi" (không còn "verify hành vi thật"). **2026-07-23 (7):** Given của SC-LDP-007 làm rõ thêm "LDP KHÁC" (phân biệt với self-exclusion) — case "Sửa không đổi URL của chính mình" tách riêng thành SC-LDP-129 (xem Source Detail riêng ngay trên §"SC-LDP-129").

##### SC-LDP-008 / SC-LDP-009 / SC-LDP-010 — BR02 Trạng thái hiệu lực
**Source Quote:**
> "BR02 Quản lý Trạng thái Hiệu lực (Validity & Expiration): - Ngày kết thúc (End Date) phải lớn hơn hoặc bằng ngày bắt đầu (Start Date). - Trạng thái kích hoạt: LDP chỉ hiển thị ngoài website khi ở trạng thái "Đang chạy" (Publish) và thời gian hiện tại nằm trong khoảng hiệu lực [Start Date, End Date]. - Xử lý khi Hết hạn: Khi thời gian hiện tại vượt quá ngày kết thúc (End Date), hệ thống tự động chuyển hướng (301 Redirect) về đường dẫn đã được cấu hình tại trường "Redirect khi hết hạn" (mặc định là trang chủ / nếu để trống)."

**Source Location:** `DOC-v1.4-01 §III.1.b BR02, page 6`
**Analyst Note:** 3 SC theo 3 mệnh đề: validate End≥Start (008), điều kiện hiển thị kép trạng thái+khoảng thời gian (009), auto-redirect 301 khi hết hạn (010).

##### SC-LDP-011 — BR03 SEO Snippet real-time
**Source Quote:**
> "BR03 Xem trước Snippet SEO thời gian thực (Real-time SEO Preview): Hộp mockup Xem trước kết quả tìm kiếm Google (SEO Snippet Mockup) phải tự động đồng bộ hóa thời gian thực (Real-time sync) các giá trị tại các trường: URL, Meta Title và Meta Description."

**Source Location:** `DOC-v1.4-01 §III.1.b BR03, page 6`
**Analyst Note:** Yêu cầu đồng bộ real-time 3 field vào MỘT mockup preview (không phải 3 rule độc lập — cùng 1 cơ chế sync duy nhất phản ứng theo mọi field nguồn) — test bằng cách đổi từng field và quan sát mockup cập nhật ngay không cần reload/save. Giữ nguyên 1 SC (không tách theo field) vì đây là 1 cơ chế kỹ thuật duy nhất (data binding real-time), khác các case tách field ở SC-LDP-030..033/069..071/072..073 (mỗi field có logic validate/escape ĐỘC LẬP, pass/fail không liên quan nhau).

##### SC-LDP-012 — BR04 Rich Text Editor
**Source Quote:**
> "BR04 Trình soạn thảo editor: - Trình soạn thảo văn bản (Text Editor): Đối với các trường sử dụng Trình soạn thảo văn bản định dạng (Rich Text Editor / WYSIWYG) để soạn thảo văn bản định dạng (như tiêu đề, tên section,...), hệ thống sẽ không áp dụng giới hạn số lượng ký tự nhập vào để đảm bảo tính linh hoạt khi cấu hình.."

**Source Location:** `DOC-v1.4-01 §III.1.b BR04, page 6`
**Analyst Note:** Rule minh thị "không áp dụng giới hạn số lượng ký tự" cho các trường dùng WYSIWYG — test nhập rất dài để xác nhận không bị chặn.

##### SC-LDP-013 / SC-LDP-014 / SC-LDP-015 — BR05 Upload OG Image
**Source Quote:**
> "BR05 Tải ảnh chia sẻ OG Image: "Upload" để tải lên tệp ảnh định dạng (JPEG, PNG, WEBP), dung lượng tối đa 2MB. Khuyến nghị kích thước chuẩn hiển thị mạng xã hội là 1200×630px."

**Source Location:** `DOC-v1.4-01 §III.1.b BR05, page 6`
**Analyst Note:** Positive (013: đúng định dạng+dung lượng) và 2 negative TÁCH RIÊNG theo 2 rule khác nhau của cùng field: sai định dạng (014) và quá dung lượng (015) — 2 cơ chế validate độc lập (mime-type check vs size check), mỗi cái có thể pass/fail riêng biệt nên tách SC (2026-07-21, trước đây gộp chung 1 SC-LDP-014 vi phạm 1-SC-1-objective). BVA ứng viên cho generate-tc (2MB/2.1MB).

##### SC-LDP-016 / SC-LDP-017 — BR06 Mobile Responsive
**Source Quote:**
> "BR06 Tối ưu hiển thị trên Thiết bị Di động (Mobile Responsive): - Giao diện LDP khi hiển thị trên Mobile tự động chuyển đổi các phần bố cục dạng lưới (Grid) 3-4 cột sang dạng 1 cột (Single Column) hoặc dạng Slider cuộn ngang vuốt tay (Swipeable Carousel) để tối ưu trải nghiệm đọc và tránh cuộn trang quá dài. - Riêng đối với các Banner lớn (như Hero Banner), hệ thống hỗ trợ trường tải lên ảnh riêng cho Mobile (Ảnh nền Mobile) để tránh bị méo hoặc mất chi tiết chữ - Trường hợp hero banner chỉ cần upload Destop cũng sẽ tự động responsive cho mobile (có thể linh hoạt upload Destop&Mobile)"

**Source Location:** `DOC-v1.4-01 §III.1.b BR06, page 6`
**Analyst Note:** 2 hành vi tách biệt: chuyển layout Grid→1cột/Slider cho section thường (016), và Hero Banner có thể dùng ảnh Mobile riêng HOẶC tự responsive từ ảnh Desktop (017).

##### SC-LDP-018 / SC-LDP-019 — BR07 Page Background
**Source Quote:**
> "BR07 Màu nền toàn trang (Page Background): - Hệ thống hỗ trợ cấu hình Màu nền toàn trang áp dụng cho phần thân (Body) của Landing Page, không bao gồm và không ảnh hưởng đến Header và Footer. - Nếu bỏ trống thì tự lấy màu mặc định #FFFFFF"

**Source Location:** `DOC-v1.4-01 §III.1.b BR07, page 6`
**Analyst Note:** 2 mệnh đề riêng: default khi trống (018), phạm vi áp dụng chỉ Body (019).

##### SC-LDP-020 — BR08 Tách biệt 3 Component gói cước
**Source Quote:**
> "BR08 Tách biệt các Component Gói cước theo Bố cục (Decoupled Product Components): - Do các template LDP có sự khác biệt về cấu trúc hiển thị và các trường cấu hình đặc thù của card gói cước ... - Danh sách 3 Component gói cước độc lập gồm: 1. Khối Card gói cước tiêu chuẩn (Internet) ... 2. Khối Card combo thiết bị (dùng cho LDP Camera AI...) 3. Khối Card gói cước tiêu chuẩn (SA) (Giống internet nhưng không có download/upload, Icon tốc độ)"

**Source Location:** `DOC-v1.4-01 §III.1.b BR08, page 6-7`
**Analyst Note:** Verify đúng 3 component tách biệt, mỗi loại có cấu trúc field riêng theo mô tả (Internet có download/upload+icon; SA không có; Combo dành cho thiết bị vật lý Camera). Giữ 1 SC (không tách theo component) vì objective duy nhất là tính CHẤT SO SÁNH giữa 3 component — không thể verify "tách biệt" chỉ nhìn 1 component đơn lẻ, khác các case tách field độc lập khác trong file này.

##### SC-LDP-021 — BR09 Text editor mọi ô nhập
**Source Quote:**
> "BR9 Các ô nhập liệu đều sử dụng text editor để có thể tùy biến chỉnh sửa màu sắc, cỡ chữ,... của văn bản"

**Source Location:** `DOC-v1.4-01 §III.1.b BR09, page 7`
**Analyst Note:** Rule ngắn gọn, áp dụng chung mọi ô nhập liệu — test 1 ô đại diện có tùy biến màu/cỡ chữ thành công.

##### SC-LDP-022 — BR10 Tên section
**Source Quote:**
> "BR10 Tên section sẽ được điều chỉnh trực tiếp trong từng section."

**Source Location:** `DOC-v1.4-01 §III.1.b BR10, page 7`
**Analyst Note:** Xác nhận không có form riêng để đổi tên section, sửa trực tiếp tại chỗ.

##### SC-LDP-023 / SC-LDP-024 / SC-LDP-025 / SC-LDP-026 / SC-LDP-027 / SC-LDP-028 — BR11 4 trạng thái hoạt động
**Source Quote:**
> "BR11 Cấu trúc 4 trạng thái hoạt động của Landing Page: ... - **Đang chạy:** LDP ở trạng thái "Đang chạy" và thời gian nằm trong hiệu lực. Trên danh sách hiển thị trạng thái "Đang chạy" và có nút Toggle bật/tắt trạng thái hoạt động (đang bật). Khi tắt toggle → Hiện popup thông báo xác nhận → Chuyển trạng thái về Tạm ẩn và ẩn LDP khỏi website. - **Hết hạn:** LDP ở trạng thái "Đang chạy" nhưng thời gian hiện tại nằm ngoài khoảng hiệu lực [Start Date, End Date]. LDP không hiển thị trên website. - **Nháp:** Khi khởi tạo LDP chọn lưu dưới dạng "Lưu nháp" (chưa xuất bản hoặc chưa hoàn tất điều chỉnh). LDP không hiển thị ngoài website và không có nút Toggle bật/tắt trên danh sách. - **Tạm ẩn:** LDP bị tắt hoạt động chủ động bởi người vận hành (tắt toggle từ trạng thái Đang chạy). LDP không hiển thị ngoài website. *Hành vi bật lại:* Trên danh sách hiển thị Toggle ở trạng thái tắt. Khi người dùng bật lại toggle → Hiện popup thông báo xác nhận bật lại. Sau khi xác nhận: Nếu thời gian hiện tại nằm trong khoảng hiệu lực → Chuyển sang Đang chạy; nếu thời gian hiện tại nằm ngoài khoảng hiệu lực → Tự chuyển sang Hết hạn. *Tự động hết hạn:* Trong trường hợp LDP đang ở trạng thái "Tạm ẩn" nhưng thời gian trôi qua nằm ngoài khoảng hiệu lực thì Hệ thống tự động chuyển sang trạng thái Hết hạn"

**Source Location:** `DOC-v1.4-01 §III.1.b BR11, page 7`
**Analyst Note:** 6 SC bám sát từng nhánh trạng thái + 3 hành vi chuyển tiếp. **2026-07-21:** SC "bật lại từ Tạm ẩn" tách thành 2 (026 trong hiệu lực→Đang chạy / 027 ngoài hiệu lực→tự Hết hạn) vì đây là 2 nhánh kết quả khác nhau của cùng 1 hành động, mỗi nhánh cần data/kịch bản chuẩn bị khác nhau và có thể pass/fail độc lập (VD hệ thống có thể đúng khi trong-hiệu-lực nhưng sai khi ngoài-hiệu-lực). Luồng Nháp→Đang chạy không mô tả tường minh → C-CMS-007 (SC-LDP-025 chỉ test khía cạnh "không có Toggle").

**✅ C-CMS-007 RESOLVED (2026-07-20):** User xác nhận: vào record "Nháp" → chỉnh sửa → bấm "Hoàn thành" (thay vì "Lưu nháp") → chuyển trạng thái sang "Đang chạy". Khớp giả định Bước 7.2 Workflow §III.1.a. SC-LDP-025 giữ nguyên phạm vi test hiện tại (không có Toggle ở Nháp); luồng chuyển tiếp Nháp→Đang chạy nay đã rõ, tham chiếu chung với SC-LDP-001..003 (Workflow), không cần SC riêng.

**✅ Corroborated — enrichment SC-LDP-023 (2026-07-23 (2), DOC-v1.4-05):** Ảnh UI thật (`Screenshot From 2026-07-23 08-33-13.png` + `08-34-33.png`) cho thấy đúng nguyên văn dialog xác nhận mà BR11 chỉ mô tả chung ("Hiện popup thông báo xác nhận"): tiêu đề **"Tắt Landing Page?"**, nội dung **"Trang '[Tên trang]' sẽ bị tạm ẩn. Bạn có thể bật lại bất kỳ lúc nào."**, nút Hủy/Xác nhận; sau Xác nhận → toast **"Đã tắt — Landing Page '[Tên trang]' đã được tạm ẩn."**. Bổ sung nguyên văn vào expected result SC-LDP-023 (không đổi ý nghĩa/kết quả — cùng cách xử lý đã áp dụng cho dialog Xóa ở Block "Xóa LDP").

##### SC-LDP-029 — Cho tạo trùng section
**Source Quote:**
> "Lưu ý: cho tạo trùng các section"

**Source Location:** `DOC-v1.4-01 §III.1.a Bước 6.2 (Lưu ý), page 5`
**Analyst Note:** Ghi chú ngắn nhưng minh thị — verify hệ thống không chặn khi thêm 2 section cùng loại.

##### SC-LDP-030 / SC-LDP-031 / SC-LDP-032 / SC-LDP-033 — Field bắt buộc Screen Description
**Source Quote:**
> "1 | Tên chiến dịch | Y | Text | ..." · "2 | URL Slug (Subpath Prefix) | Y | Select | ..." · "3 | URL Slug (level 3) | Y | Text | ..." · "4 | Mục tiêu trang | Y | Text | ..."

**Source Location:** `DOC-v1.4-01 §III.1.c "Bảng mô tả trường thông tin", STT1-4, page 8`
**Analyst Note:** 4 field có cột "Bắt buộc?" = Y, mỗi field có message lỗi + implementation validate riêng biệt độc lập → 4 SC riêng (2026-07-21, trước đây gộp chung 1 SC-LDP-028 vi phạm 1-SC-1-objective — field A pass không đảm bảo field B pass).

##### SC-LDP-034 / SC-LDP-035 / SC-LDP-036 / SC-LDP-037 — 4 Case Thời gian hiệu lực
**Source Quote:**
> "5 | Thời gian hiệu lực | N | Date Range | ... **Case 1**: Để trống cả [Ngày bắt đầu] và [Ngày kết thúc] → Logic: Landing Page luôn luôn chạy/hiển thị ... mà không giới hạn thời gian. **Case 2:** Điền đầy đủ cả [Ngày bắt đầu] và [Ngày kết thúc] (Độ ưu tiên kiểm tra cao nhất) → Logic: ... Nếu thời gian hiện tại chưa đến Ngày bắt đầu LDP hiển thị trạng thái "Tạm ẩn". Nếu thời gian hiện tại đã vượt quá Ngày kết thúc LDP tự động hết hiệu lực và chuyển hướng (Redirect 301 về trang chủ). **Case 3:** Chỉ điền [Ngày bắt đầu], để trống [Ngày kết thúc] → Logic: Landing Page sẽ bắt đầu chạy khi thời gian hiện tại đạt đến Ngày bắt đầu (lúc này sẽ ở trạng thái "Tạm ẩn" vì đã chỉnh sửa xong hoàn toàn) và luôn chạy liên tục từ đó về sau (không bao giờ hết hạn vì không có ngày kết thúc). **Case 4**: Để trống [Ngày bắt đầu], chỉ điền [Ngày kết thúc] → Logic: Landing Page sẽ chạy ngay lập tức khi được Xuất bản và tự động dừng/hết hạn vào đúng ngày giờ kết thúc được cấu hình."

**Source Location:** `DOC-v1.4-01 §III.1.c STT5, page 8-9`
**Analyst Note:** 4 SC = 4 case đúng nguyên văn logic — GIỮ NGUYÊN gộp theo case (không tách thêm) vì mỗi case là 1 tổ hợp input duy nhất (kết hợp Start+End cụ thể) với 1 chuỗi hành vi liên tục theo thời gian trên CÙNG 1 LDP, không phải nhiều field/target độc lập. Case 3 dùng câu "lúc này sẽ ở trạng thái Tạm ẩn" cho giai đoạn TRƯỚC Start — hơi khó hiểu ("đã chỉnh sửa xong hoàn toàn") nhưng suy ra: LDP publish trước ngày Start → hiển thị "Tạm ẩn" chờ tới Start.

##### SC-LDP-038 — Redirect khi hết hạn default
**Source Quote:**
> "6 | Redirect khi hết hạn | N | Text (URL) | Đường dẫn URL chuyển hướng tự động khi truy cập LDP đã quá thời gian hiệu lực (Defalut chuyển hướng về trang chủ "/")."

**Source Location:** `DOC-v1.4-01 §III.1.c STT6, page 9`
**Analyst Note:** "Defalut" = typo default. Optional field (N), default trang chủ khi trống.

##### SC-LDP-039 / SC-LDP-040 — Meta Title/Description giới hạn ký tự
**Source Quote:**
> "8 | Meta Title | N | Text | Tiêu đề tối ưu hóa tìm kiếm (SEO)... (giới hạn 60 kí tự)." · "10 | Meta Description | N | Textarea | Đoạn mô tả ngắn nội dung Landing Page phục vụ SEO... (giới hạn 150-160 kí tự)."

**Source Location:** `DOC-v1.4-01 §III.1.c STT8 & STT10, page 9-10`
**Analyst Note:** Cả 2 optional (N), "giới hạn" chưa rõ cứng hay khuyến nghị → C-CMS-008, SC ghi rõ cần verify thật.

**✅ C-CMS-008 RESOLVED (2026-07-20):** User xác nhận validation CỨNG — hệ thống chặn không cho nhập vượt quá giới hạn ký tự. Expected result SC-LDP-039/040 đã cập nhật theo hướng "chặn nhập", bỏ nhánh "cảnh báo SEO không chặn".

##### SC-LDP-041 / SC-LDP-042 / SC-LDP-043 / SC-LDP-044 / SC-LDP-045 — Cấu trúc 5 Template
**Source Quote:**
> "1. Template: LDP Camera AI (8 Sections)" · "2. Template: LDP Campaign Wi-Fi 7 (9 Sections)" · "3. Template: LDP Internet (10 Sections)" · "4. Template: LDP SA - FPT Play (9 Sections)" · "5. Template: LDP Thu Lead (11 Sections)" *(tiêu đề + bảng danh sách section từng mục, kèm STT/Tên Section/Mã Section)*

**Source Location:** `DOC-v1.4-01 §VI.B.1-5, page 25-45`
**Analyst Note:** Mỗi SC verify đúng số lượng + tên + mã + thứ tự section theo bảng chi tiết từng template (xem `test_data_catalog.md` bảng "5 LDP Template — số lượng section chuẩn" để có đầy đủ danh sách mã).

**✅ C-CMS-004/005 RESOLVED (2026-07-20):** Mã component chuẩn = `timer-camp-countdown` (C-CMS-004); component riêng-template (Compare/Experience/Categories/Sports/Commentators...) tra đúng bảng chi tiết từng template, bảng "Thư viện 17 khối" §VI.A chỉ là tham khảo bổ sung cho khối dùng chung (C-CMS-005). Đã đồng bộ `test_data_catalog.md`.

##### SC-LDP-046 / SC-LDP-047 / SC-LDP-048 — Card gói cước tiêu chuẩn
**Source Quote:**
> "Khối card gói cước hiển thị được lấy data từ PDH (giới hạn 100 gói) ... - Tên gói, (trường này không cho chỉnh sửa disable) ... - Hỗ trợ cấu hình phân Tab: có tên tab có thể chỉnh sửa ... Lưu ý: - Khi từ 2 tab trở lên mới hiển thị cả 2 tab trên web, còn 1 tab thì sẽ không hiển thị lên web chỉ hiển thị các gói"

**Source Location:** `DOC-v1.4-01 §VI.A STT3 (Khối Card gói cước tiêu chuẩn Internet) & STT4 (SA), page 18-20`
**Analyst Note:** 3 SC: disable Tên gói (046), giới hạn 100 gói (047), ẩn thanh tab khi 1 tab (048) — rule lặp lại giống nhau ở cả STT3 và STT4, đại diện test 1 lần đủ (áp dụng cả Internet lẫn SA).

##### SC-LDP-049 / SC-LDP-050 — Card combo thiết bị Camera
**Source Quote:**
> "Danh sách Combo sản phẩm hiển thị đồng bộ từ PDH (không cho phép thêm gói/combo trống thủ công, chỉ hỗ trợ đồng bộ dữ liệu sản phẩm từ PDH). Mỗi combo gồm: - Tên combo (không chỉnh sửa), ..."

**Source Location:** `DOC-v1.4-01 §VI.A STT5, page 21-22`
**Analyst Note:** Rule cấm thêm thủ công (049) tách biệt rule disable Tên combo (050, các field khác vẫn cho chỉnh).

##### SC-LDP-051 / SC-LDP-052 / SC-LDP-053 — Bộ đếm ngược 2 Case
**Source Quote:**
> "Khối Bộ đếm ngược ... Hỗ trợ 2 chế độ hiển thị: Dính liền chân Hero Banner (Case 1) hoặc Dải countdown độc lập giữa trang (Case 2). Cấu hình: - Bật dải Countdown hẹn giờ độc lập (Checkbox) ... Lưu ý: - Section này hiển thị độc lập hoàn toàn (Case 2)... - Có thể bật tắt countdown cũng có thể hiển thị 2 countdown 1 lúc (mặc định sẽ tắt section này đi)"

**Source Location:** `DOC-v1.4-01 §VI.A STT6, page 22 + §VI.B.2 mục "Timer", page 29`
**Analyst Note:** Case 1 (051) gắn liền Hero Banner (checkbox riêng trong section Banner Hero); Case 2 (052) mặc định tắt (explicit "mặc định sẽ tắt section này đi"); có thể bật cả 2 (053).

##### SC-LDP-054 / SC-LDP-055 — FAQ Accordion
**Source Quote:**
> "Khối Accordion câu hỏi thường gặp (FAQ) ... Cấu hình: Tiêu đề H1, Dropdown (Danh mục) liên kết trực tiếp theo ID từ kho FAQ chung của hệ thống (không nhập text trực tiếp ngoài CMS)" · "(tối đa 20 câu)"

**Source Location:** `DOC-v1.4-01 §VI.A STT10, page 23`
**Analyst Note:** Rule liên kết ID kho chung (054) tách biệt giới hạn số lượng (055, tối đa 20 câu).

##### SC-LDP-056 / SC-LDP-057 / SC-LDP-058 — Giới hạn số lượng item các khối khác
**Source Quote:**
> "Khối Bộ sưu tập Video ... (tối đa 10 video)" · "Khối Slide trượt đánh giá khách hàng (tối đa 10 đánh giá)" · "Khối giải thưởng ... (Tối đa 10 giải)"

**Source Location:** `DOC-v1.4-01 §VI.A STT8/9/16, page 23-24`
**Analyst Note:** 3 khối UI khác nhau (Video/Đánh giá/Giải thưởng), mỗi khối có component/counter riêng biệt trên UI thật, pass/fail độc lập nhau → 3 SC riêng (2026-07-21, trước đây gộp chung 1 SC-LDP-051 vi phạm 1-SC-1-objective).

##### SC-LDP-059 — Popup Form đăng ký
**Source Quote:**
> "Đường dẫn chuyển hướng sau submit (Redirect URL) / Trở về Lead: Ô nhập link trang cảm ơn (Thank You page) hoặc URL API thu thập Lead để phục vụ đo lường chuyển đổi và đồng bộ Lead."

**Source Location:** `DOC-v1.4-01 §VI.B.2/3/4 "Cấu hình Popup Form đăng ký tư vấn chung", page 32/36-37/40`
**Analyst Note:** Cấu hình chung cho popup đăng ký ở 4/5 template (trừ Camera AI không có popup lead riêng) — verify submit trigger đúng redirect hoặc API theo cấu hình.

##### SC-LDP-060 / SC-LDP-061 / SC-LDP-062 / SC-LDP-063 / SC-LDP-064 / SC-LDP-065 / SC-LDP-066 / SC-LDP-067 / SC-LDP-068 — Danh sách LDP (filter/search/phân trang/xóa)
**Source Quote:** (ảnh UI, không phải PRD text)
> `danh sach LDP.png`: search "Tìm tên trang / URL...", dropdown "Tất cả template", dropdown "Tất cả trạng thái", bảng 8 cột, nút Xóa ở cột THAO TÁC, footer "Hiển thị 1–4 / 4 landing page" + "10 / trang" + prev/next. Dialog xóa (user confirm chat): "Xóa Landing Page?" / "Trang '[Tên trang]' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." / nút Hủy + Xác nhận, áp dụng mọi trạng thái.

**Source Location:** `DOC-v1.4-03 danh sach LDP.png + user confirm chat 2026-07-20 (3)`
**Analyst Note:** REQ-LDP-029 — gap hoàn toàn không có trong PRD text (PRD chỉ nói "Hệ thống hiển thị list danh sách LDP", không spec cột/filter/search/phân trang/xóa). 9 SC bám sát từng phần tử UI quan sát được: completeness cột (060), filter Template (061), filter Trạng thái + default (062, khớp BR11 "mặc định bộ lọc là Tất cả trạng thái"), search (063), phân trang (064), xóa. **2026-07-21:** SC xóa tách thành 4 (065 dialog Hủy/Xác nhận + xóa trạng thái "Đang chạy" — case rủi ro cao nhất theo RISK-CMS-13; 066/067/068 xóa các trạng thái Hết hạn/Nháp/Tạm ẩn còn lại — mỗi trạng thái là 1 record độc lập, pass/fail không phụ thuộc nhau) — trước đây gộp chung 1 SC-LDP-059 test cả dialog lẫn 4 trạng thái, vi phạm 1-SC-1-objective.

##### SC-LDP-069 / SC-LDP-070 / SC-LDP-071 — Maxlength field text tự do = 255 ký tự
**Source Quote:** không có trong PRD.
> (gap) — Meta Title/Description [REQ-LDP-017] có giới hạn công bố rõ (60/150-160), nhưng Tên chiến dịch/Mục tiêu trang/URL Slug level 3 thì KHÔNG — bảng field §III.1.c chỉ ghi Format "Text", không có con số giới hạn.

**Source Location:** `Gap chủ động (REQ-LDP-030), user yêu cầu bổ sung 2026-07-20 (4)` + `BA chốt rule maxlength default qua chat 2026-07-31`
**Analyst Note:** **✅ 2026-07-31, C-CMS-014 RESOLVED:** BA chốt rule toàn cục — UI/URD không mô tả maxlength → textbox thường = 255 ký tự (RTE = 1000, không áp dụng ở đây vì cả 3 field đều là textbox thường). Đổi từ hướng robustness (10.000+ ký tự, không hard-code số) sang **BVA boundary test đúng 255/256 ký tự**, assert cứng hành vi chặn. **2026-07-21:** tách thành 3 SC theo 3 field độc lập (069 Tên chiến dịch/070 Mục tiêu trang/071 URL Slug level 3) — mỗi field có implementation validate/lưu trữ riêng, field A đúng không đảm bảo field B cũng vậy (VD field B có thể tương tác thêm với BR01 chuẩn hóa URL). Trước đây gộp chung 1 SC-LDP-061, vi phạm 1-SC-1-objective — đây chính là case ví dụ user chỉ ra ban đầu khi phát hiện lỗi này.

##### SC-LDP-072 / SC-LDP-073 / SC-LDP-074 — XSS/Script Injection (field thường + Rich Text Editor)
**Source Quote:** không có trong PRD.
> (gap) — BR04 chỉ nói "không áp dụng giới hạn số lượng ký tự" cho Rich Text Editor, không nói gì về việc có escape/sanitize thẻ HTML nguy hiểm hay không.

**Source Location:** `Tiền lệ BUG-001 (PROMO v1.3, Tag line/Nội dung ưu đãi không escape → Stored XSS + record hỏng vĩnh viễn) + BUG-006 (PTTT, Mô tả không HTML-attribute-encode). User yêu cầu bổ sung 2026-07-20 (4), lý do: field text tự do PHẢI test injection dù tài liệu không mô tả.`
**Analyst Note:** LDP rủi ro CAO NHẤT trong 4 module vì nội dung render trực tiếp ra trang khách hàng thật (fpt.vn/...), khác PROMO/PTTT (chỉ admin). **2026-07-21:** field thường tách thành 2 SC theo 2 field độc lập (072 Tên chiến dịch/073 Mục tiêu trang, mỗi field escape độc lập, field A an toàn không đảm bảo field B cũng vậy) — trước đây gộp chung 1 SC-LDP-062, vi phạm 1-SC-1-objective. SC-LDP-074 (Rich Text Editor, khác cơ chế — cho phép định dạng hợp lệ, chỉ chặn thẻ/script nguy hiểm) giữ nguyên riêng biệt vì đã luôn là 1 SC độc lập từ đầu — verify cả ở admin lẫn khi render ra site thật, đúng root-cause pattern đã từng xảy ra ở BUG-001/006.

##### SC-LDP-076 — Xem chi tiết LDP qua Detail Drawer (NEW 2026-07-23 (2))
**Source Quote:** (ảnh UI, không phải PRD text)
> `Screenshot From 2026-07-23 08-33-00.png`: click vào dòng "Khuyến mãi Internet Tháng 5" → drawer chi tiết mở bên phải, hiển thị TÊN CHIẾN DỊCH/URL/MỤC TIÊU/THỜI GIAN HIỆU LỰC/LẦN SỬA CUỐI/TRẠNG THÁI (khớp đúng dữ liệu dòng đã chọn) + nút "Chỉnh sửa".

**Source Location:** `DOC-v1.4-05 Screenshot From 2026-07-23 08-33-00.png`
**Analyst Note:** PRD không nhắc tính năng này — thuần bổ sung từ ảnh UI thật, không xung đột nội dung nào đã có (khác C-CMS-017 là trường hợp xung đột, cần hỏi BA). Rủi ro thấp (read-only, P3) nên không cần thêm case negative/edge — chỉ verify đúng field + đúng dữ liệu.

##### SC-LDP-077..092 — Data Accuracy trên kênh, template Camera AI (NEW 2026-07-23 (5), thay thế bản đơn 2026-07-23 (3))
**Source Quote:** không có trong PRD — gap chủ động.
> (không áp dụng — bộ SC hiện có chỉ verify field lưu đúng ở ADMIN, chưa từng verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với CMS")

**Source Location:** `DOC-v1.4-06 — user yêu cầu 2026-07-23 (3): "trên kênh cần check lại từng LDP có đúng theo dữ liệu đã set không?"; chốt scope sheet riêng + tách web/mobile 2026-07-23 (5)`
**Analyst Note:** 8 section × 2 viewport (Web/Mobile TÁCH RIÊNG theo yêu cầu 2026-07-23 (5), không gộp chung 1 Then) = 16 SC. Đây là nhóm P1 duy nhất trong 3 Block Channel Render vì là điều kiện tiên quyết — nếu data sai thì mọi kiểm tra khác (long content/tương tác) đều vô nghĩa.

##### SC-LDP-093..106 — Long Content không vỡ layout trên kênh, template Camera AI (NEW 2026-07-23 (3), tách web/mobile 2026-07-23 (5))
**Source Quote:** không có trong PRD — gap chủ động.
> (không áp dụng — 3 ảnh `DOC-v1.4-06` chỉ chứa nội dung mẫu ngắn/vừa, không có case nào test nội dung dài; PRD cũng không mô tả hành vi hiển thị khi nội dung vượt độ dài thường gặp)

**Source Location:** `DOC-v1.4-06 — gap chủ động, user yêu cầu 2026-07-23 (3): "dữ liệu dài có vỡ UI không?"`
**Analyst Note:** 7 section (loại `sticky-cam`) × 2 viewport = 14 SC. Mỗi khu vực có CSS/layout riêng, có thể pass ở khu vực này nhưng fail ở khu vực khác — đúng nguyên tắc 1-SC-1-objective. Không giả định ngưỡng ký tự cụ thể (tương tự C-CMS-014/REQ-LDP-030) vì PRD không công bố.

##### SC-LDP-107..118 — Tương tác UI đúng dữ liệu trên kênh, template Camera AI (NEW 2026-07-23 (5))
**Source Quote:** không có trong PRD — gap chủ động, phát sinh từ C-CMS-018 (RESOLVED — không suy diễn bug từ ảnh tĩnh, nhưng user xác nhận vẫn cần SC test ĐỘNG chính thức).
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của tab/pagination/carousel/accordion)

**Source Location:** `DOC-v1.4-06 (nhận diện control) + user yêu cầu 2026-07-23 (5): "các case chuyển tab filter lại đúng dữ liệu, chuyển trang cần viết đầy đủ"`
**Analyst Note:** 6 control tương tác đổi nội dung × 2 viewport = 12 SC. SC-LDP-111/112 (Combo tab filter) là SC quan trọng nhất — trả lời trực tiếp nghi vấn ban đầu ở C-CMS-018 bằng test ĐỘNG (click tab thật, quan sát danh sách combo có đổi đúng theo tab hay không) thay vì suy diễn từ 1 ảnh tĩnh.

##### SC-LDP-119..128 — CTA chính click phải điều hướng đúng URL đã cấu hình CMS (NEW 2026-07-23 (6))
**Source Quote:** không có trong PRD — user mô tả trực tiếp field CMS thật qua chat, không phải trích tài liệu.
> "nếu trường CTA chính — URL: có nhập url thì có thể điều hướng, còn tên btn cũng set trên cms mà. VD: CTA chính — Text là <Mua ngay>, URL là:https://fkit.onebot.meobeo.ai/ set tại Hero Banner + Nút CTA — thì trên ldp: click btn Mua ngay tại block tương ứng sẽ phải điều hướng đúng link"

**Source Location:** `User confirm chat 2026-07-23 (6) — field CMS thật "CTA chính — Text/URL" tại Hero Banner`
**Analyst Note:** 5 vị trí CTA (Hero/Detail Trong nhà/Detail Ngoài trời/Combo/Sticky) × 2 viewport = 10 SC. Khác Data Accuracy (REQ-LDP-033, chỉ verify TEXT hiển thị) — nhóm này verify HÀNH VI CLICK có điều hướng đúng đích cấu hình không. Chỉ Hero Banner (SC-LDP-119/120) được xác nhận trực tiếp field "CTA chính"; 4 vị trí còn lại (121-128) viết theo nguyên tắc chung, cơ chế cụ thể chưa xác nhận — xem C-CMS-020 OPEN.

##### SC-LDP-131..148 — Data Accuracy trên kênh, template Campaign Wi-Fi 7 (NEW 2026-07-23 (8))
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-033.
> (không áp dụng — bộ SC hiện có chỉ verify field lưu đúng ở ADMIN, chưa từng verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với CMS" cho template Campaign)

**Source Location:** `DOC-v1.4-07 — user yêu cầu 2026-07-23 (8): "làm tương tự với template đã phân tích và viết TC trước đó"`
**Analyst Note:** 9 section × 2 viewport (Web/Mobile tách riêng) = 18 SC. Cùng vai trò P1 tiên quyết như REQ-LDP-033 (Camera AI) — nếu data sai thì mọi kiểm tra Long Content/Tương tác/CTA khác đều vô nghĩa. SC-LDP-14x (section `reviews-lead`, cả 2 viewport) đối chiếu chéo với anomaly `C-CMS-022` phát hiện ở template Internet (tiêu đề Review có thể bị lẫn giữa 2 template).

##### SC-LDP-149..162 — Long Content không vỡ layout trên kênh, template Campaign Wi-Fi 7 (NEW 2026-07-23 (8))
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-034.
> (không áp dụng — 3 ảnh `DOC-v1.4-07` chỉ chứa nội dung mẫu ngắn/vừa, không có case nào test nội dung dài)

**Source Location:** `DOC-v1.4-07 — gap chủ động, cùng lý do đã áp dụng cho Camera AI`
**Analyst Note:** 7 section (loại `timer-camp-countdown`/`sticky-cam`) × 2 viewport = 14 SC. Không giả định ngưỡng ký tự cụ thể — cùng cách tiếp cận REQ-LDP-034.

##### SC-LDP-163..172 — Tương tác UI đúng dữ liệu trên kênh, template Campaign Wi-Fi 7 (NEW 2026-07-23 (8))
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-035.
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của tab/pagination/carousel/modal)

**Source Location:** `DOC-v1.4-07 (nhận diện control qua ảnh, gồm 1 ảnh riêng cho modal so sánh kèm annotation công cụ design)`
**Analyst Note:** 5 control × 2 viewport = 10 SC. SC-LDP-167/168 (Compare modal) là SC quan trọng nhất trong nhóm này — verify ĐỘNG bằng click thật trên kênh (không suy diễn từ ảnh có annotation), trả lời trực tiếp nghi vấn `C-CMS-023`.

##### SC-LDP-173..182 — CTA chính click phải điều hướng đúng URL đã cấu hình CMS, template Campaign Wi-Fi 7 (NEW 2026-07-23 (8))
**Source Quote:** không có trong PRD — mirror REQ-LDP-036, áp dụng nguyên tắc chung "CTA chính — Text/URL" cho template Campaign.

**Source Location:** `DOC-v1.4-07 (nhận diện vị trí CTA qua ảnh) + nguyên tắc field "CTA chính" user confirm chat 2026-07-23 (6)`
**Analyst Note:** 5 vị trí CTA (Hero/Countdown/Pricing card/Compare section/Sticky) × 2 viewport = 10 SC. Khác Camera AI, CHƯA có xác nhận trực tiếp field cụ thể cho vị trí nào của Campaign — viết theo nguyên tắc chung, xem `C-CMS-024` OPEN.

##### SC-LDP-183..202 — Data Accuracy trên kênh, template Internet (NEW 2026-07-23 (8))
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-033.
> (không áp dụng — bộ SC hiện có chỉ verify field lưu đúng ở ADMIN, chưa từng verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với CMS" cho template Internet)

**Source Location:** `DOC-v1.4-08 — user yêu cầu 2026-07-23 (8): "làm tương tự với template đã phân tích và viết TC trước đó"`
**Analyst Note:** 10 section × 2 viewport = 20 SC. SC-LDP-19x (section `reviews-lead`, viewport Mobile) trực tiếp trả lời anomaly `C-CMS-022` — tiêu đề section trên kênh phải đúng "Review Internet FPT có gì HOT", KHÔNG được hiện tiêu đề template Campaign.

##### SC-LDP-203..218 — Long Content không vỡ layout trên kênh, template Internet (NEW 2026-07-23 (8))
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-034.
> (không áp dụng — 2 ảnh `DOC-v1.4-08` chỉ chứa nội dung mẫu ngắn/vừa, không có case nào test nội dung dài)

**Source Location:** `DOC-v1.4-08 — gap chủ động, cùng lý do đã áp dụng cho Camera AI/Campaign`
**Analyst Note:** 8 section (loại `timer-camp-countdown`/`sticky-cam`) × 2 viewport = 16 SC. Không giả định ngưỡng ký tự cụ thể.

##### SC-LDP-219..228 — Tương tác UI đúng dữ liệu trên kênh, template Internet (NEW 2026-07-23 (8))
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDP-035.
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của tab/pagination/carousel)

**Source Location:** `DOC-v1.4-08 (nhận diện control qua ảnh)`
**Analyst Note:** 5 control × 2 viewport = 10 SC (Pricing tab filter/Pricing pagination/Reviews carousel/Promo carousel/FAQ accordion).

##### SC-LDP-229..238 — CTA chính click phải điều hướng đúng URL đã cấu hình CMS, template Internet (NEW 2026-07-23 (8))
**Source Quote:** không có trong PRD — mirror REQ-LDP-036, áp dụng nguyên tắc chung "CTA chính — Text/URL" cho template Internet.

**Source Location:** `DOC-v1.4-08 (nhận diện vị trí CTA qua ảnh) + nguyên tắc field "CTA chính" user confirm chat 2026-07-23 (6)`
**Analyst Note:** 5 vị trí CTA (Hero/Countdown/Pricing card/PlayBox/Sticky) × 2 viewport = 10 SC. Cùng lưu ý như Campaign — dùng chung `C-CMS-024` OPEN, chưa có xác nhận field cụ thể.

##### SC-LDP-239 — Toggle ẩn/hiện từng section riêng lẻ (NEW 2026-07-31, gap chủ động qua video demo)
**Source Quote:** không có trong PRD.
> (gap) — quan sát trực tiếp qua video `DOC-v1.4-15` (mốc ~00:16-00:24 luồng "Trang tùy chỉnh" + ~00:59-01:16 luồng sửa theo template "LDP Camera AI"): mỗi dòng section trong "Cấu trúc LDP" có 1 toggle "Hiển thị" độc lập.

**Source Location:** `DOC-v1.4-15, video thao tác demo`
**Analyst Note:** Cùng lớp phát hiện "gap chủ động qua bằng chứng UI thật" như REQ-LDP-030/037 (không PRD nhưng có rủi ro/giá trị thật rõ ràng). 2 điểm chưa rõ cơ chế (apply ngay vs cần lưu; ảnh hưởng preview vs live) → `C-CMS-028` OPEN non-blocking, SC viết đủ tổng quát để không phụ thuộc câu trả lời.

##### SC-LDP-240 — Nền riêng theo Section, độc lập Màu nền toàn trang (NEW 2026-08-03, gap chủ động qua DOC-v1.4-16)
**Source Quote:** không có trong PRD.
> (gap) — mẫu lặp lại nhất quán "Nền section | Nhóm cấu hình" → "Màu nền | Color picker / Text" → "Ảnh nền | Text input / Upload" xuất hiện ở gần như mọi section nội dung của cả 3 template: §6.2 (Công nghệ nổi bật), §6.3 (Chi tiết FPT Camera AI), §6.4 (Các gói cước camera), §6.6 (Thương hiệu & Giải thưởng), §6.7 (FAQ Accordion Camera AI), §7.2 (Dải Countdown độc lập Wi-Fi7), §7.3 (USP Công nghệ Wi-Fi 7), §7.4 (Các gói cước Wi-Fi 7), §7.5 (Bảng so sánh thế hệ Wi-Fi), §7.6 (Đối tượng mục tiêu), §7.7 (Video Review Wi-Fi7), §7.9 (FAQ Wi-Fi7), §8.2 (Dải Countdown độc lập Internet), §8.3 (Ưu đãi, tiện ích), §8.4 (Danh sách gói Internet), §8.6 (Video Review Internet), §8.7 (Hướng dẫn thủ tục đăng ký), §8.8 (Ưu đãi khuyến mãi), §8.9 (FAQ Internet).

**Source Location:** `DOC-v1.4-16, xem danh sách §section đầy đủ ở Source Quote trên`
**Analyst Note:** PRD (DOC-v1.4-01) chỉ mô tả "Màu nền toàn trang" ở cấp TOÀN TRANG (BR07/REQ-LDP-008, chỉ Body, mặc định `#FFFFFF`) — hoàn toàn không nhắc tới khả năng mỗi SECTION có Màu nền/Ảnh nền RIÊNG. Đây là phát hiện có tần suất xuất hiện cao nhất (~19 lần) trong toàn bộ URD mới, đủ nhất quán để tin là 1 field thật (không phải lỗi quan sát 1 lần). Giữ 1 SC duy nhất (không nhân theo từng section) vì đây là 1 cơ chế/pattern kỹ thuật lặp lại giống hệt nhau, cùng cách xử lý đã áp dụng cho BR09 (SC-LDP-021).

##### SC-LDP-241 / SC-LDP-242 — Dropdown "Số dòng/trang" completeness + Previous/Next disable khi 1 trang (NEW 2026-08-03, gap chủ động qua DOC-v1.4-16)
**Source Quote:**
> "16 | Số dòng/trang | 10 / trang | Dropdown | Các lựa chọn: 5 / trang, 10 / trang, 20 / trang, 50 / trang." · "17 | Phân trang | Previous, Page 1, Next | Pagination | Previous và Next bị vô hiệu hóa khi chỉ có một trang." (§10.1) + "Đổi số dòng/trang | Chọn 5/10/20/50 dòng mỗi trang | Cập nhật số lượng bản ghi tối đa hiển thị trên mỗi trang." · "Phân trang | Nhấn Previous, số trang hoặc Next | Điều hướng giữa các trang; nút bị disabled khi không có trang tương ứng." (§10.3)

**Source Location:** `DOC-v1.4-16 §10.1 STT16-17 + §10.3`
**Analyst Note:** SC-LDP-064 (đã có từ trước) chỉ test hành vi ĐỔI trang/số dòng chung chung, KHÔNG từng verify (a) bản thân dropdown liệt kê đủ 4 giá trị cụ thể — cùng lớp gap "Dropdown/Enum option-list completeness" đã áp dụng cho SC-LDP-075 (`analyze-requirements/references/init.md`); (b) trạng thái disable của Previous/Next khi CHỈ CÓ 1 trang — 1 Given hoàn toàn khác (cần ít bản ghi hơn thay vì nhiều hơn), pass/fail độc lập với SC-LDP-064. Tách 2 SC riêng theo đúng nguyên tắc 1-SC-1-objective (2 cơ chế/precondition độc lập).

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| — | — | — | — | — | — | — | Không có scenario CARRIED — CMS là subsystem admin hoàn toàn mới (Landing Page/Cấu hình Tin tức/Quản lý Người dùng/RBAC), không kế thừa/trùng lặp module nào của v1.0/v1.3 |


## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | Không có scenario nào bị xóa ở v1.4 |
