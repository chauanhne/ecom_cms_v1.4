# Test Scenario Map — v1.4 (module CMS — Content Management System) — ARCHIVE

> **📌 2026-07-30 — ARCHIVE, giữ nguyên làm lịch sử.** Nội dung đã tách theo module vào `../ldp/test_scenario_map.md`, `../tag/test_scenario_map.md`, `../user/test_scenario_map.md`, `../rbac/test_scenario_map.md` (đã verify 100% SC-ID khớp, không mất nội dung). File này không xoá — dùng cho tham chiếu lịch sử/tránh gãy link cũ. Xem `../MEMORY.md` đầu file để biết lý do tách.

## Tổng quan
- Tổng số scenarios: 282 (NEW: 280, MODIFIED: 2 [SC-LDP-024, SC-USER-003], CARRIED: 0 — v1.4 CMS là subsystem admin hoàn toàn mới, không đụng chạm nghiệp vụ khách hàng v1.0/v1.3; số 172 trước đây đã lag so với REQ-LDP-037/SC-LDP-129/130 — sửa đúng khi thêm đợt 2026-07-23 (8) dưới đây). **2026-07-23 (8): +8 REQ (REQ-LDP-038..045) + 108 SC mới (SC-LDP-131..238)** — user bổ sung ảnh UI thật LDP template Campaign Wi-Fi 7 (`DOC-v1.4-07`) + Internet (`DOC-v1.4-08`) đã publish trên kênh, yêu cầu mirror đúng 4 Block đã làm cho Camera AI (Data Accuracy P1/Long Content P2/Tương tác P2/CTA click P1) → +2 Screen mới "Channel Render — Template Campaign Wi-Fi 7" (sheet `LDP_Campaign`, 52 SC: 131-182) + "Channel Render — Template Internet" (sheet `LDP_Internet`, 56 SC: 183-238). Corroborate cấu trúc PRD (Campaign 9 section/Internet 10 section). +3 clarification OPEN mới: `C-CMS-022` (Internet mobile hiện nhầm tiêu đề Review của Campaign), `C-CMS-023` (Campaign compare modal chỉ có ảnh annotation, chưa xác nhận trigger — vẫn viết SC test động), `C-CMS-024` (field CTA cụ thể của 2 template mới chưa xác nhận). LDP 130→**238 SC**, v1.4 tổng 174→**282 SC** (37→**45 REQ** LDP, 63→**71 REQ** tổng). Chi tiết đầy đủ: `MEMORY.md` header + §4.1 REQ-LDP-038..045. 2026-07-20 (3): +7 SC mới (SC-LDP-054..059 gốc, SC-USER-015) từ 5 ảnh UI thật `DOC-v1.4-03` — gap PRD không spec màn danh sách LDP/User. 2026-07-20 (3): +7 SC mới (SC-LDP-054..059 gốc, SC-USER-015) từ 5 ảnh UI thật `DOC-v1.4-03` — gap PRD không spec màn danh sách LDP/User. 2026-07-20 (4): +5 SC mới (SC-LDP-061/062/063 gốc, SC-USER-016/017) — maxlength + XSS/Script injection cho field text tự do, gap chủ động (PRD không mô tả) theo yêu cầu user + tiền lệ BUG-001/006. **2026-07-21: tách 14 SC vi phạm nguyên tắc "1 SC = 1 Objective"** (SC đang gộp nhiều field/target độc lập vào 1 dòng — vd SC-LDP-061 gốc gộp 3 field khác nhau vào 1 scenario) thành 34 SC riêng biệt mỗi SC 1 objective, renumber tuần tự toàn bộ ID phía sau trong LDP/USER/RBAC (TAG không đổi). Chi tiết đối chiếu ID cũ↔mới: `MEMORY.md §10`. **2026-07-22 (3): +1 SC mới (SC-LDP-075)** — gap "dropdown/enum option-list completeness" phát hiện qua user recheck Block "Bộ lọc & Tìm kiếm" (dropdown "Tất cả template" chỉ có SC test hành vi filter [SC-LDP-061], chưa có SC verify bản thân dropdown đủ/đúng 5 template) — cùng lớp gap với BUG-004 (PROMO, thiếu cột bảng) nhưng ở dropdown thay vì cột; đã bổ sung rule mới vào `analyze-requirements`/`generate-tc`/`review-tc` skill để không lặp lại. **2026-07-23 (2): +1 SC mới (SC-LDP-076)** — 15 screenshot mới `DOC-v1.4-05` phát hiện tính năng "Xem chi tiết LDP qua Detail Drawer" hoàn toàn không có trong PRD → +Block "Xem chi tiết (Detail Drawer)" (Screen Danh sách LDP). Cùng đợt ảnh cũng enrich SC-LDP-023 (nguyên văn dialog xác nhận tắt Toggle) + phát hiện xung đột số section 3/5 template ở thẻ chọn template (giữ nguyên SC-LDP-043/044/045 theo PRD, xem `C-CMS-017` OPEN trong `MEMORY.md §6`). **2026-07-23 (3): +4 SC mới (SC-LDP-077..080, bản đơn)** — 3 ảnh UI thật `DOC-v1.4-06` (LDP template Camera AI trên KÊNH, khác các ảnh trước chụp màn admin) phát hiện gap "nội dung dài không vỡ layout trên kênh" chưa từng có SC test → +Screen "Hiển thị LDP trên kênh — Template Camera AI (Channel Render)". Cùng đợt ảnh phát hiện 2 anomaly UI/data (tab combo Trong nhà/Ngoài trời không filter đúng; 2 câu FAQ khác nhau hiển thị answer trùng nhau) → ghi `C-CMS-018`/`C-CMS-019` OPEN. **2026-07-23 (4): C-CMS-018/019 → RESOLVED** — user xác nhận ảnh chỉ minh họa, không suy diễn bug từ ảnh tĩnh. **2026-07-23 (5): SUPERSEDE toàn bộ — xóa 4 SC-LDP-077..080 bản đơn, thay bằng 42 SC (SC-LDP-077..118)** theo yêu cầu user: tách sheet TC riêng `LDP_Camera`, web/mobile tách 2 case riêng biệt (không gộp chung), viết đầy đủ case tương tác chuyển tab/chuyển trang → 3 Block mới "Data Accuracy" (16 SC, P1) + "Long Content không vỡ layout" (14 SC, P2) + "Tương tác UI" (12 SC, P2, gồm cả SC-LDP-111/112 test động tab filter — trả lời chính thức C-CMS-018 bằng SC thay vì chỉ ghi nhận resolved). LDP 76→**118 SC**. **2026-07-23 (6): +1 REQ (REQ-LDP-036) +10 SC mới (SC-LDP-119..128)** — user chỉ ra gap "chưa có TC kiểm tra điều hướng khi click CTA trên LDP" + xác nhận field CMS thật "CTA chính — Text/URL" tại Hero Banner → +Block "CTA chính — Điều hướng đúng URL" (5 vị trí × 2 viewport, P1). Chỉ Hero Banner xác nhận trực tiếp, 4 vị trí còn lại → `C-CMS-020` OPEN. LDP 118→**128 SC**.
- Phân bổ priority: P1: 76 | P2: 73 | P3: 23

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

**Analyst Note:** Gap PRD hoàn toàn (PRD text chỉ nói "hiển thị list danh sách LDP"), completeness cột phát hiện qua ảnh UI thật — cùng root-cause class với BUG-004 (thiếu cột "Loại gói" ở PROMO v1.3), nên chốt luôn thành 1 Block riêng để review-tc không bỏ sót cột.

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

**Analyst Note:** 3 control độc lập trên cùng thanh filter/search — mỗi cái có thể pass/fail riêng. **Update 2026-07-22 (3):** dropdown "Tất cả template" (#1) trước đây chỉ có SC test hành vi filter (SC-LDP-061) — bổ sung SC-LDP-075 verify bản thân dropdown hiển thị đủ/đúng danh sách giá trị (option-list completeness, gap phát hiện theo tiền lệ BUG-004 nhưng ở cấp dropdown thay vì cột bảng — xem rule mới ở `analyze-requirements/references/init.md`). **⚠️ Reverted 2026-07-23:** đã thử sửa 6→7 mục (thêm "Custom HTML") dựa trên design prototype `DOC-v1.4-04` (2026-07-22 (6)) nhưng user phát hiện chính design system đang có nhiều chỗ chưa cập nhật đúng (độ tin cậy thấp hơn ban đầu đánh giá) — **revert về nguyên trạng 6 mục**, không dùng design prototype làm căn cứ sửa expected result cho tới khi có nguồn đáng tin cậy hơn (BA xác nhận trực tiếp hoặc UI thật trên STG). Xem `C-CMS-016` (REVERTED) trong `MEMORY.md §6`.

**Scenarios liên quan:** SC-LDP-061, SC-LDP-062, SC-LDP-063, SC-LDP-075

##### Block: Phân trang

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Dropdown "10 / trang" | Đổi số dòng hiển thị/trang |
| 2 | Nút prev/next | Chuyển trang |
| 3 | Label "Hiển thị X–Y / Z landing page" | Cập nhật đúng theo trang/số dòng hiện tại |

**Source Quote:**
> `danh sach LDP.png`: footer "Hiển thị 1–4 / 4 landing page" + "10 / trang" + prev/next.

**Source Location:** `DOC-v1.4-03 danh sach LDP.png`

**Scenarios liên quan:** SC-LDP-064

##### Block: Trạng thái & Toggle hoạt động

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Trạng thái "Đang chạy" | Có Toggle bật; tắt → popup xác nhận → "Tạm ẩn" |
| 2 | Trạng thái "Hết hạn" | Cột HIỂN THỊ = "—", không có Toggle |
| 3 | Trạng thái "Nháp" | Không có Toggle |
| 4 | Trạng thái "Tạm ẩn" | Có Toggle tắt; bật lại → popup xác nhận → "Đang chạy" (nếu trong hiệu lực) hoặc tự "Hết hạn" (nếu ngoài hiệu lực) |

**Source Quote:**
> "BR11 Cấu trúc 4 trạng thái hoạt động của Landing Page: ... Đang chạy ... Hết hạn ... Nháp ... Tạm ẩn ... Hành vi bật lại ... Tự động hết hạn ..." (full quote xem SC-LDP-023..028 Source Detail phía dưới)

**Source Location:** `DOC-v1.4-01 §III.1.b BR11, page 7` + `DOC-v1.4-03 danh sach LDP.png` (cột HIỂN THỊ "—") + `DOC-v1.4-05 Screenshot From 2026-07-23 08-33-13.png/08-34-33.png` (nguyên văn dialog tắt Toggle + toast — enrichment 2026-07-23 (2), không đổi ý nghĩa SC)

**Scenarios liên quan:** SC-LDP-023, SC-LDP-024, SC-LDP-025, SC-LDP-026, SC-LDP-027, SC-LDP-028

##### Block: Xóa LDP

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Icon Xóa (cột THAO TÁC) | Áp dụng mọi trạng thái (không giới hạn Nháp/Hết hạn) |
| 2 | Dialog xác nhận | "Xóa Landing Page?" + "Trang '[Tên trang]' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." + nút Hủy/Xác nhận |

**Source Quote:**
> Dialog xóa (user confirm chat 2026-07-20 (3)): "Xóa Landing Page?" / "Trang '[Tên trang]' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." / nút Hủy + Xác nhận, áp dụng mọi trạng thái.

**Source Location:** `DOC-v1.4-03 danh sach LDP.png + user confirm chat 2026-07-20 (3)`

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

**Scenarios liên quan:** SC-LDP-016, SC-LDP-017, SC-LDP-018, SC-LDP-019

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

### Module TAG — Cấu hình thông tin hay

#### Screen: Form cấu trúc Trang (Quản lý Trang)

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể — chỉ 1 field "Tag tin tức" dropdown, không đủ 2 field để tách Block):** SC-TAG-001

#### Screen: Danh sách Cấu hình Thông tin hay

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể — chỉ 1 hành động "+Thêm Thông tin hay mới" dẫn sang màn khác):** SC-TAG-002

#### Screen: Trang cấu hình chi tiết Tag

##### Block: Quản lý SKU liên kết (Chips + Modal)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Danh sách SKU liên kết (Chips) | Nút xóa nhanh "×" trên từng chip |
| 2 | Nút "Quản lý SKUs" | Mở Advanced SKU Selector Modal (search + filter loại dịch vụ + tick chọn) |
| 3 | Nút "Lưu cấu hình" | Validate bắt buộc chọn ≥1 SKU |
| 4 | Giới hạn 1 Tag/Trang hoặc SKU (BR01) | Gán Tag thứ 2 → thay thế, không cộng dồn |
| 5 | Hoàn tác kế thừa khi gỡ SKU (BR04) | Gỡ SKU khỏi danh sách liên kết → tự quay lại thừa kế tag Trang cha |

**Source Quote #1 (workflow):**
> "Bước 4: Giao diện trang cấu hình chi tiết bao gồm 2 cột: -Hệ thống hiển thị danh sách các SKU đang liên kết dưới dạng Chips kèm nút xóa nhanh ✕. Vận hành nhấn nút "Quản lý SKUs" để mở modal chọn SKU nâng cao (Advanced SKU Selector Modal). Vận hành tìm kiếm, lọc theo loại dịch vụ và tick chọn các SKU muốn gán tag bài viết -> Nhấn "Xác nhận chọn" để đưa vào danh sách liên kết. Bước 5: Người dùng nhấn nút "Lưu cấu hình"... Hệ thống kiểm tra dữ liệu (bắt buộc chọn ít nhất 1 SKU)..."

**Source Location #1:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 4-5, page 11`

**Source Quote #2 (BR01 + BR04):**
> "BR01 Giới hạn số lượng Tag: Mỗi trang hoặc mỗi SKU chỉ cho phép ánh xạ đến duy nhất 01 Tag tin tức..." "BR04 Hoàn tác kế thừa khi gỡ SKU: Khi một SKU bị gỡ bỏ khỏi cấu hình Thông tin hay riêng biệt..., hệ thống sẽ tự động hoàn tác và cho SKU đó quay lại thừa kế..."

**Source Location #2:** `DOC-v1.4-01 §III.2.b BR01 & BR04, page 11`

**Scenarios liên quan:** SC-TAG-003, SC-TAG-007, SC-TAG-008, SC-TAG-009, SC-TAG-010

#### Screen: Trang chi tiết SKU (ngoài website)

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể — verify nội dung hiển thị theo cơ chế Override BR02, không phải 1 khu vực UI cấu hình cụ thể):** SC-TAG-004, SC-TAG-005

#### Screen: Quản lý Tin tức

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể):** SC-TAG-006

### Module USER — Quản lý Người dùng

#### Screen: Danh sách Người dùng

##### Block: Bảng danh sách

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Tên | — |
| 2 | Email | — |
| 3 | Vai trò | — |
| 4 | Trạng thái hoạt động | — |
| 5 | Thời điểm đăng nhập gần nhất | — |

**Source Quote:**
> "Bước 2: Hệ thống hiển thị bảng danh sách các tài khoản người dùng vận hành bao gồm các trường:Tên, Email, Vai trò, Trạng thái hoạt động, Thời điểm đăng nhập gần nhất."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 2, page 13`

**Scenarios liên quan:** SC-USER-001

##### Block: Tìm kiếm & Lọc

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Search Tên/Email | Free-text |
| 2 | Dropdown "Tất cả vai trò" | Lọc theo Vai trò, mặc định "Tất cả vai trò" |

**Source Quote #1 (PRD):**
> "Bước 3: Người dùng có thể tìm kiếm nhanh người dùng theo Tên/Email/hoặc lọc danh sách theo Vai trò, Trạng thái."

**Source Location #1:** `DOC-v1.4-01 §III.3.a Bước 3, page 13`

**Source Quote #2 (ảnh UI thật, MODIFIED):**
> `ds nguoi dung.png`: chỉ có 1 filter dropdown "Tất cả vai trò" — KHÔNG có filter Trạng thái riêng (user xác nhận PRD text thừa nhánh Trạng thái).

**Source Location #2:** `DOC-v1.4-03 ds nguoi dung.png + user confirm chat 2026-07-20 (3)`

**Scenarios liên quan:** SC-USER-002, SC-USER-003

##### Block: Cột Thao tác (giới hạn Super Admin)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Nút "✏ Sửa" | Disable/ẩn ở dòng Super Admin |
| 2 | Icon khóa (🔓/🔒) | Disable/ẩn ở dòng Super Admin |

**Source Quote:**
> "BR03 Giới hạn quyền thao tác: Chỉ Super Admin mới có quyền gán hoặc thay đổi người dùng: Admin, Biên tập viên, và Viewer. => Không được phép sửa đổi/khóa tài khoản của Super Admin."

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`

**Scenarios liên quan:** SC-USER-013, SC-USER-014

##### Block: Khóa/Mở khóa nhanh

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Icon khóa (🔓/🔒) | 1-click, đảo trạng thái ngay lập tức |
| 2 | Revoke session khi khóa | Session đang hoạt động bị thu hồi ngay (BR02) |

**Source Quote #1:**
> "Bước 6: Để khóa nhanh hoặc mở khóa nhanh một tài khoản, người dùng click trực tiếp vào nút biểu tượng ổ khóa ( 🔓 / 🔒 ) ở cột cuối dòng dữ liệu. Trạng thái tài khoản sẽ được đảo ngược lập tức và cập nhật lại giao diện bảng."

**Source Location #1:** `DOC-v1.4-01 §III.3.a Bước 6, page 13`

**Source Quote #2 (BR02):**
> "BR02 Logic Tạm khóa tài khoản: Khi tài khoản ở trạng thái "Tạm khóa" (locked)... Nếu họ đang trong một phiên đăng nhập (session), phiên làm việc đó sẽ bị hệ thống thu hồi (revoke token) lập tức..."

**Source Location #2:** `DOC-v1.4-01 §III.3.b BR02, page 13`

**Scenarios liên quan:** SC-USER-005, SC-USER-009

##### Block: Phân trang

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Dropdown "10 / trang" | Đổi số dòng/trang |
| 2 | Nút prev/next | Chuyển trang |
| 3 | Label "Hiển thị X–Y / Z người dùng" | Cập nhật đúng |

**Source Quote:**
> `ds nguoi dung.png`: footer "Hiển thị 1–4 / 4 người dùng" + dropdown "10 / trang" + prev/next.

**Source Location:** `DOC-v1.4-03 ds nguoi dung.png`

**Scenarios liên quan:** SC-USER-020

#### Screen: Kiểm soát truy cập menu Người dùng (Double-Gate: Lớp 1 Frontend + Lớp 2 Backend)

> **Gộp 2026-07-22 (2)** theo tiêu chí 3 (chức năng tương tự cùng chủ đề — cùng REQ-USER-007, cùng cơ
> chế Double-Gate): trước đây 2 Screen riêng "CMS Sidebar (Menu 'Người dùng')" và "API Backend (Quản
> lý Người dùng)", mỗi Screen chỉ 1 Scenario — không phải 2 màn hình thật khác nhau mà là 2 lớp bảo vệ
> (Frontend/Backend) của CÙNG 1 cơ chế → gộp 1 Screen, 2 Block theo lớp (khớp cách xử lý RBAC bên dưới).

##### Block: Lớp 1 — Frontend (Ẩn menu Sidebar)

**Source Quote:** *(xem REQ-USER-007, Source Detail dưới SC-USER-011/012)*

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`

**Scenarios liên quan:** SC-USER-011

##### Block: Lớp 2 — Backend (API 403)

**Source Quote:** *(xem REQ-USER-007, Source Detail dưới SC-USER-011/012 — Backend Layer 2, không có UI)*

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`

**Scenarios liên quan:** SC-USER-012

#### Screen: Đăng nhập CMS

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể):** SC-USER-010

#### Screen: Modal Thêm/Sửa Người dùng

> **⚠️ Corroborate CONFLICT-01 (2026-07-22 (8)) — CHƯA sửa, chờ BA.** Sweep trước đó (`v1.4/coverage-gap-report.md` §CONFLICT-01, 2026-07-22 (5), verify code 2026-07-22 (6)) đã phát hiện: PRD gọi màn Sửa/Thêm User là "Modal", nhưng rule CRUD toàn cục của design prototype (`CLAUDE.md §1`: "Never use Drawer/Modal for Editing... Always use Inline Full-Page Editor") + code thật (`openUserDetail()` mở Right Drawer read-only → nút "Chỉnh sửa" → `renderUserEditor()` dùng `editorShell`, Inline Full-Page Editor) đều cho thấy UI thật KHÁC "Modal". Verify code trước đó còn tìm thấy hàm `userForm(r)` (kiểu Modal) tồn tại trong file nhưng **là dead code, không nơi nào gọi** — củng cố giả thuyết Modal đã bị thay bằng Inline Editor ở bản thiết kế cuối. Lần đọc lại source trong phiên này (2026-07-22, đọc trực tiếp `FPT CMS Admin.dc.html`) xác nhận lại đúng y kết luận trên, không phát hiện thêm gì mới. **Theo đúng nguyên tắc đã chốt ở Route fix của coverage-gap-report.md ("3 CONFLICT nên hỏi BA TRƯỚC khi chỉnh sửa bất kỳ REQ nào"), Screen name + Given/When của các SC dưới đây GIỮ NGUYÊN "Modal" cho tới khi có câu trả lời BA** — KHÔNG tự đổi sang Inline Editor. Xem CONFLICT-01 đầy đủ + khuyến nghị route fix trong `coverage-gap-report.md`.

##### Block: Form thông tin tài khoản

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Họ và tên | Bắt buộc (Y), Text |
| 2 | Email | Bắt buộc (Y), Text (ID tài khoản) |
| 3 | Vai trò | Bắt buộc (Y), Select: SuperAdmin (không hiển thị), Admin CMS, Biên tập viên, Viewer |
| 4 | Trạng thái | Bắt buộc (Y), Radio: Hoạt động / Tạm khóa |

**Source Quote #1 (workflow Sửa/Thêm):**
> "Bước 4: ... Hệ thống hiển thị Modal "Chỉnh sửa Profile & Tài khoản" chứa đầy đủ thông tin: Họ tên, Email, Vai trò, Trạng thái (Hoạt động / Tạm khóa)." "Bước 7: Để thêm tài khoản mới, người dùng click "+ Thêm người dùng mới"..., nhập thông tin đăng ký bắt buộc và gán quyền ban đầu, sau đó click "Lưu"."

**Source Location #1:** `DOC-v1.4-01 §III.3.a Bước 4 & Bước 7, page 13`

**Source Quote #2 (Screen Description User Modal + BR04):**
> "1 Họ và tên Y Text ..." "2 Email Y Text ..." "3 Vai trò Y Select Vai trò hệ thống: SuperAdmin (không hiển thị), Admin CMS, Biên tập viên, Viewer" "4 Trạng thái Y Radio ..." "BR04 Có 4 role cơ bản: • SuperAdmin: full quyền • Admin CMS... • Biên tập viên... • Viewer: chỉ được xem"

**Source Location #2:** `DOC-v1.4-01 §III.3.c "Bảng mô tả trường thông tin (Screen Description - User Modal)", STT1-4, page 14` + `§III.3.b BR04, page 13`

**Scenarios liên quan:** SC-USER-004, SC-USER-006, SC-USER-015, SC-USER-017, SC-USER-018, SC-USER-019, SC-USER-021, SC-USER-022

##### Block: Bảo mật tài khoản (Unique Email + Mật khẩu mặc định)

> **Gộp 2026-07-22 (2)** theo tiêu chí 3 (chức năng tương tự cùng chủ đề — bảo mật tài khoản trong
> cùng 1 form): trước đây tách 2 Block riêng "Validate Email trùng (Unique Email)" (2 SC) và "Mật khẩu
> mặc định" (1 SC) — Block sau chỉ có 1 Scenario. Cả 2 đều là rule bảo mật của cùng 1 tài khoản, nằm
> trong cùng Screen "Modal Thêm/Sửa Người dùng" → gộp chung 1 Block.

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Check trùng Email khi Tạo mới | Chặn tạo, báo lỗi unique constraint |
| 2 | Check trùng Email khi Sửa | Chặn lưu, báo lỗi unique constraint |
| 3 | Password khi tạo mới (không nhập) | Default "123456" |

**Source Quote #1 (Unique Email):**
> "BR01 Unique Email: Địa chỉ email của người dùng phải là duy nhất trên toàn bộ hệ thống (Unique constraint), không được trùng lặp."

**Source Location #1:** `DOC-v1.4-01 §III.3.b BR01, page 13`

**Source Quote #2 (Mật khẩu mặc định):**
> "BR05 Tạo tài khoản người dùng: - Superadmin tạo tài khoản người dùng, mặc định mật khẩu sẽ là 123456 - Người dùng có nhu cầu đổi mật khẩu sẽ vào phần profile thông tin cá nhân để đổi"

**Source Location #2:** `DOC-v1.4-01 §III.3.b BR05, page 14`

**Scenarios liên quan:** SC-USER-007, SC-USER-008, SC-USER-016

### Module RBAC — Phân quyền tính năng

#### Screen: Ma trận phân quyền

##### Block: Ma trận Xem/Sửa theo Role

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Checkbox Xem/Sửa theo Module × Role | Tick/bỏ tick để cấp/thu hồi quyền |
| 2 | Nút "Lưu phân quyền" | Validate, lưu DB, áp dụng ngay lập tức |
| 3 | Cột Super Admin | Khóa cứng (disabled), luôn Xem+Sửa mọi module |
| 4 | Hàng Landing Page (LDP) | Super Admin Y/Y, Admin Y/Y, Biên tập viên Y/Y, Viewer Y/N |
| 5 | Hàng Quản lý Tin tức | Super Admin Y/Y, Admin Y/Y, Biên tập viên Y/Y, Viewer Y/N |
| 6 | Hàng Quản lý Người dùng | Super Admin Y/Y, Admin N/N, Biên tập viên N/N, Viewer N/N |
| 7 | Hàng Phân quyền tính năng | Super Admin Y/Y, Admin N/N, Biên tập viên N/N, Viewer N/N |

**Source Quote #1 (workflow + BR01):**
> "Bước 3: Quản trị viên thực hiện tích chọn hoặc bỏ tích các checkbox... Bước 4: Người dùng nhấn nút "Lưu phân quyền"... Bước 5: Hệ thống validate dữ liệu, lưu cấu hình... Quyền hạn mới sẽ áp dụng lập tức..." "BR01 Super Admin: ... Các checkbox quyền thuộc cột Super Admin được tích chọn sẵn và khóa cứng (disabled), không cho phép thay đổi."

**Source Location #1:** `DOC-v1.4-01 §III.4.a Bước 3-5, page 15` + `§III.4.b BR01, page 15`

**Source Quote #2 (ma trận mặc định 4 hàng "Thuộc phạm vi 1.3"):**
> "Landing Page (LDP) | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Tin tức | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Người dùng | Y | Y | N | N | N | N | N | N | Thuộc phạm vi 1.3" · "Phân quyền tính năng | Y | Y | N | N | N | N | N | N | Thuộc phạm vi 1.3"

**Source Location #2:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`

**Scenarios liên quan:** SC-RBAC-001, SC-RBAC-002, SC-RBAC-008, SC-RBAC-009, SC-RBAC-010, SC-RBAC-011

#### Screen: Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend)

> **Gộp 2026-07-22 (2)** theo tiêu chí 3 (chức năng tương tự cùng chủ đề — cùng REQ-RBAC-003, cùng cơ
> chế Double-Gate; Source Detail sẵn có ở SC-RBAC-003/004/005 đã tự gọi đây là "2 lớp bảo vệ độc lập"):
> trước đây 2 Screen riêng "CMS Sidebar & Actions (theo module đích)" (5 SC) và "API Backend (Lớp 2 —
> Double-Gate)" (1 SC) — gộp 1 Screen, 2 Block theo lớp (khớp cách xử lý USER §Kiểm soát truy cập menu
> Người dùng ở trên, cùng pattern).

##### Block: Lớp 1 — Frontend (Sidebar & Actions, theo module đích)

> Không riêng 1 khu vực UI cố định — kiểm tra menu/nút trên NHIỀU module đích khác nhau (theo hướng
> dẫn template về scenario xuyên nhiều module).

**Scenarios liên quan:** SC-RBAC-003, SC-RBAC-004, SC-RBAC-006, SC-RBAC-007, SC-RBAC-012

##### Block: Lớp 2 — Backend (API 403)

> Backend Layer 2, không có UI — security test độc lập, bypass Frontend gọi thẳng API.

**Scenarios liên quan:** SC-RBAC-005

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
| SC-LDP-069 | Maxlength "Tên chiến dịch" (không giới hạn công bố) — không crash | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-030 | (gap, không PRD) | Đang ở form cấu hình LDP, trường "Tên chiến dịch" | Nhập chuỗi ~10.000+ ký tự, nhấn Lưu | Hệ thống xử lý hợp lý: validate + báo lỗi rõ ràng (nếu có giới hạn thật), HOẶC lưu thành công không lỗi — TUYỆT ĐỐI KHÔNG crash/lỗi 500/mất dữ liệu khác trên trang | P2 | Validation | NEW |
| SC-LDP-070 | Maxlength "Mục tiêu trang" (không giới hạn công bố) — không crash | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-030 | (gap, không PRD) | Đang ở form cấu hình LDP, trường "Mục tiêu trang" | Nhập chuỗi ~10.000+ ký tự, nhấn Lưu | Hệ thống xử lý hợp lý: validate + báo lỗi rõ ràng, HOẶC lưu thành công không lỗi — TUYỆT ĐỐI KHÔNG crash/lỗi 500 | P2 | Validation | NEW |
| SC-LDP-071 | Maxlength "URL Slug (level 3)" (không giới hạn công bố) — không crash | Tạo/Sửa LDP | Thông tin cơ bản & URL Route | REQ-LDP-030 | (gap, không PRD) | Đang ở form cấu hình LDP, trường "URL Slug (level 3)" | Nhập chuỗi ~10.000+ ký tự, nhấn Lưu | Hệ thống xử lý hợp lý: validate + báo lỗi rõ ràng, HOẶC lưu thành công không lỗi — TUYỆT ĐỐI KHÔNG crash, kể cả khi kết hợp với BR01 chuẩn hóa URL | P2 | Validation | NEW |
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

##### SC-LDP-069 / SC-LDP-070 / SC-LDP-071 — Maxlength field text tự do (không giới hạn công bố)
**Source Quote:** không có trong PRD.
> (gap) — Meta Title/Description [REQ-LDP-017] có giới hạn công bố rõ (60/150-160), nhưng Tên chiến dịch/Mục tiêu trang/URL Slug level 3 thì KHÔNG — bảng field §III.1.c chỉ ghi Format "Text", không có con số giới hạn.

**Source Location:** `Gap chủ động (REQ-LDP-030), user yêu cầu bổ sung 2026-07-20 (4)`
**Analyst Note:** Test theo hướng robustness (không crash), không hard-code số ký tự cụ thể vì chưa có BA xác nhận — C-CMS-014 non-blocking. **2026-07-21:** tách thành 3 SC theo 3 field độc lập (069 Tên chiến dịch/070 Mục tiêu trang/071 URL Slug level 3) — mỗi field có implementation validate/lưu trữ riêng, field A không crash không đảm bảo field B cũng vậy (VD field B có thể tương tác thêm với BR01 chuẩn hóa URL). Trước đây gộp chung 1 SC-LDP-061, vi phạm 1-SC-1-objective — đây chính là case ví dụ user chỉ ra ban đầu khi phát hiện lỗi này.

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

### Module TAG — Cấu hình thông tin hay

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-TAG-001 | Logic 1 — Tag chung cho Trang | Form cấu trúc Trang (Quản lý Trang) | — | REQ-TAG-001 | DOC-v1.4-01 | Đang sửa cấu trúc 1 Trang, tìm field "Tag tin tức" | Chọn 1 Tag từ Dropdown → nhấn Lưu | Trang lưu thành công + website cập nhật hiển thị bài viết gắn tag đó | P1 | Functional | NEW |
| SC-TAG-002 | Logic 2 — Cấu hình riêng theo SKU | Danh sách Cấu hình Thông tin hay | — | REQ-TAG-002 | DOC-v1.4-01 | Ở menu "Quản lý Tin tức" > "Cấu hình Thông tin hay" | Nhấn "+ Thêm Thông tin hay mới" → chọn Tag có sẵn từ dropdown → "Xác nhận" | Chuyển hướng vào thẳng Trang cấu hình chi tiết của Tag đó | P1 | Functional | NEW |
| SC-TAG-003 | Giới hạn 1 Tag/trang hoặc SKU | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-003 | DOC-v1.4-01 | 1 trang/SKU đã có 1 Tag được ánh xạ | Cố gán thêm Tag thứ 2 cho cùng trang/SKU | Hệ thống chỉ cho phép duy nhất 1 Tag (thay thế, không cộng dồn) | P2 | Business Rule | NEW |
| SC-TAG-004 | Override: SKU có tag riêng ưu tiên | Trang chi tiết SKU (ngoài website) | — | REQ-TAG-004 | DOC-v1.4-01 | SKU X đã được gán tag riêng qua Tags Mapping (Logic 2) | Xem trang chi tiết gói SKU X ngoài website | Hiển thị bài viết theo tag riêng của SKU X, KHÔNG theo tag trang mẫu cha | P1 | Business Rule | NEW |
| SC-TAG-005 | Không override: SKU thừa kế trang cha | Trang chi tiết SKU (ngoài website) | — | REQ-TAG-004 | DOC-v1.4-01 | SKU Y KHÔNG có tag riêng nào được gán | Xem trang chi tiết gói SKU Y ngoài website | Hiển thị bài viết theo tag của trang mẫu <product-type>/detail (thừa kế) | P2 | Business Rule | NEW |
| SC-TAG-006 | Tự động liên kết bài viết mới theo tag | Quản lý Tin tức | — | REQ-TAG-005 | DOC-v1.4-01 | Trang/SKU đã cấu hình tag X | Tạo bài viết mới ở "Quản lý Tin tức", gán tag X | Bài viết tự động xuất hiện trên trang/SKU liên kết tag X, theo thời gian mới nhất lên đầu (trong 5 bài mới nhất) | P2 | Functional | NEW |
| SC-TAG-007 | Hoàn tác kế thừa khi gỡ SKU | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-006 | DOC-v1.4-01 | SKU Z đang có cấu hình tag riêng (ghi đè tag trang cha #internet bằng #khuyen-mai) | Gỡ SKU Z khỏi danh sách liên kết của tag #khuyen-mai | SKU Z tự động hoàn tác, quay lại hiển thị theo tag của Trang cha (#internet) | P1 | Business Rule | NEW |
| SC-TAG-008 | Advanced SKU Selector Modal | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-007 | DOC-v1.4-01 | Trang cấu hình chi tiết Tag, nhấn "Quản lý SKUs" | Modal mở → tìm kiếm/lọc theo loại dịch vụ → tick chọn SKU → "Xác nhận chọn" | SKU được thêm vào danh sách liên kết dạng Chips | P2 | Functional | NEW |
| SC-TAG-009 | Xóa nhanh SKU khỏi danh sách bằng chip | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-007 | DOC-v1.4-01 | Danh sách SKU liên kết hiển thị dạng Chips | Bấm nút "×" trên 1 chip | SKU đó bị gỡ khỏi danh sách liên kết ngay | P3 | Functional | NEW |
| SC-TAG-010 | Lưu cấu hình chưa chọn SKU → chặn | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-008 | DOC-v1.4-01 | Trang cấu hình chi tiết Tag, chưa chọn SKU nào | Nhấn "Lưu cấu hình" | Hệ thống kiểm tra dữ liệu, chặn lưu, báo lỗi bắt buộc chọn ≥1 SKU | P2 | Business Rule | NEW |

#### Source Detail per Scenario

##### SC-TAG-001 — Logic 1
**Source Quote:**
> "Logic 1: Cấu hình thông tin hay trong Trang chung (apply các bài viết gắn cùng tag trong Trang) Bước 1: Vận hành chọn menu "Quản lý Trang". Bước 2: Nhấn nút tạo mới hoặc chọn chỉnh sửa trang Bước 3: Tại Form cấu trúc trang, tìm đến trường cấu hình "Tag tin tức". Bước 4: Hệ thống hiển thị Dropdown cho phép chọn duy nhất 01 Tag từ danh sách các tag tin tức đã có trong hệ thống (Tags). Bước 5: Người dùng chọn Tag và nhấn "Lưu". Hệ thống lưu thông tin trang và cập nhật ngoài website."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 1, page 10`
**Analyst Note:** Workflow 5 bước rõ ràng cho cấu hình tag cấp Trang — "duy nhất 01 Tag" khẳng định BR01 ngay trong workflow.

##### SC-TAG-002 — Logic 2
**Source Quote:**
> "Logic 2: Cấu hình riêng cho từng gói cước (Ghi đè trang mẫu cha) Bước 1: Vận hành chọn menu "Quản lý Tin tức", chọn "Cấu hình Thông tin hay. Bước 2: Nhấn nút "+ Thêm Thông tin hay mới" -> Hệ thống hiển thị Modal nhỏ yêu cầu chọn một Tag có sẵn từ dropdown -> Nhấn "Xác nhận". Bước 3: Hệ thống thực hiện chuyển hướng giao diện và vào thẳng Trang cấu hình chi tiết của Tag đó."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 1-3, page 10`
**Analyst Note:** Modal nhỏ chọn Tag trước → chuyển hướng vào trang chi tiết riêng của Tag (khác Logic 1 cấu hình trực tiếp trong form Trang).

##### SC-TAG-003 — BR01 giới hạn 1 tag
**Source Quote:**
> "BR01 Giới hạn số lượng Tag: Mỗi trang hoặc mỗi SKU chỉ cho phép ánh xạ đến duy nhất 01 Tag tin tức để tối ưu hóa truy vấn hiển thị 5 bài mới nhất."

**Source Location:** `DOC-v1.4-01 §III.2.b BR01, page 11`
**Analyst Note:** Rule tường minh "duy nhất 01 Tag" — SC test gán tag thứ 2 phải thay thế chứ không cộng dồn.

##### SC-TAG-004 / SC-TAG-005 — BR02 Override
**Source Quote:**
> "BR02 Cơ chế ghi đè (Override): Độ ưu tiên hiển thị tag trên trang chi tiết gói ngoài website: Tag gán riêng cho SKU (thiết lập tại Tags Mapping - Độ ưu tiên 1) > Tag trang mẫu <product-type>/detail (thừa kế trang mẫu - Độ ưu tiên 2)."

**Source Location:** `DOC-v1.4-01 §III.2.b BR02, page 11`
**Analyst Note:** 2 nhánh đối lập từ 1 rule: SKU có tag riêng → ưu tiên 1 thắng (004); SKU không có → fallback ưu tiên 2 thừa kế trang cha (005). "Trang mẫu <product-type>/detail" chưa định nghĩa rõ ràng loại trang → C-CMS-003.

##### SC-TAG-006 — BR03 Tự động liên kết
**Source Quote:**
> "BR03 Tự động liên kết: Những bài viết mới tạo trong module "Quản lý Tin tức" nếu được gán tag trùng với tag đã cấu hình tại các trang hoặc SKU sẽ tự động xuất hiện trên các trang đó theo thời gian mới nhất lên đầu."

**Source Location:** `DOC-v1.4-01 §III.2.b BR03, page 11`
**Analyst Note:** Test tạo bài viết mới trùng tag → tự xuất hiện, verify thứ tự sort mới nhất lên đầu (kết hợp BR01 giới hạn hiển thị 5 bài mới nhất).

##### SC-TAG-007 — BR04 Hoàn tác kế thừa
**Source Quote:**
> "BR04 Hoàn tác kế thừa khi gỡ SKU: Khi một SKU bị gỡ bỏ khỏi cấu hình Thông tin hay riêng biệt (Logic 2 - xóa SKU khỏi danh sách liên kết của tag đặc thù), hệ thống sẽ tự động hoàn tác và cho SKU đó quay lại thừa kế (ăn theo) cấu hình tag tin tức của Trang chứa block hiển thị SKU đó. Ví dụ: Trang được gắn tag #internet và section có chứa block hiển thị SKU. SKU này trước đó được gán ghi đè tag #khuyen-mai. Sau khi gỡ tag #khuyen-mai khỏi SKU, khối bài viết liên quan hiển thị cho SKU này sẽ tự động chuyển về hiển thị theo tag #internet của trang."

**Source Location:** `DOC-v1.4-01 §III.2.b BR04, page 11`
**Analyst Note:** Ví dụ cụ thể trong doc dùng thẳng làm test data cho SC-TAG-007 (tag #internet / #khuyen-mai).

##### SC-TAG-008 / SC-TAG-009 — Advanced SKU Selector Modal
**Source Quote:**
> "Hệ thống hiển thị danh sách các SKU đang liên kết dưới dạng Chips kèm nút xóa nhanh ×. Vận hành nhấn nút "Quản lý SKUs" để mở modal chọn SKU nâng cao (Advanced SKU Selector Modal). Vận hành tìm kiếm, lọc theo loại dịch vụ và tick chọn các SKU muốn gán tag bài viết -> Nhấn "Xác nhận chọn" để đưa vào danh sách liên kết."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 4, page 11`
**Analyst Note:** Modal có search+filter+multi-tick (008); Chips có nút xóa nhanh riêng biệt không cần mở modal (009).

##### SC-TAG-010 — Validate khi Lưu
**Source Quote:**
> "Bước 5: Người dùng nhấn nút "Lưu cấu hình" ở đầu form. Hệ thống kiểm tra dữ liệu (bắt buộc chọn ít nhất 1 SKU), lưu cấu hình, hiển thị thông báo thành công và chuyển hướng quay trở lại trang danh sách tab "Cấu hình Thông tin hay"."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 5, page 11`
**Analyst Note:** Rule "bắt buộc chọn ít nhất 1 SKU" nêu tường minh trong workflow bước 5.

### Module USER — Quản lý Người dùng

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-USER-001 | Danh sách đủ cột thông tin | Danh sách Người dùng | Bảng danh sách | REQ-USER-001 | DOC-v1.4-01 | Đăng nhập Super Admin, vào menu "Người dùng" | Xem bảng danh sách | Hiển thị đủ cột: Tên, Email, Vai trò, Trạng thái hoạt động, Thời điểm đăng nhập gần nhất | P2 | UI | NEW |
| SC-USER-002 | Tìm kiếm theo Tên/Email | Danh sách Người dùng | Tìm kiếm & Lọc | REQ-USER-001 | DOC-v1.4-01 + DOC-v1.4-03 | Danh sách có nhiều tài khoản | Nhập từ khóa Tên/Email vào ô search | Danh sách lọc đúng kết quả theo từ khóa Tên/Email | P3 | Functional | NEW |
| SC-USER-003 | Lọc danh sách theo Vai trò | Danh sách Người dùng | Tìm kiếm & Lọc | REQ-USER-001 | DOC-v1.4-01 + DOC-v1.4-03 | Danh sách có nhiều tài khoản với nhiều Vai trò khác nhau | Chọn 1 vai trò cụ thể ở dropdown "Tất cả vai trò" | Dropdown Vai trò load đúng "Tất cả vai trò" + từng vai trò đang tồn tại trên hệ thống, chọn đúng lọc đúng | P3 | Functional | MODIFIED |
| SC-USER-004 | Sửa tài khoản qua modal | Modal Thêm/Sửa Người dùng | Form thông tin tài khoản | REQ-USER-002 | DOC-v1.4-01 | Danh sách có 1 tài khoản | Click "✏ Sửa" → modal hiện đủ Họ tên/Email/Vai trò/Trạng thái → sửa → "Lưu" | Hệ thống validate hợp lệ, lưu DB, cập nhật danh sách + hiển thị Toast thành công | P1 | Functional | NEW |
| SC-USER-005 | Khóa/mở khóa nhanh | Danh sách Người dùng | Khóa/Mở khóa nhanh | REQ-USER-003 | DOC-v1.4-01 | 1 tài khoản đang "Hoạt động" | Click trực tiếp icon khóa ở cuối dòng dữ liệu | Trạng thái tài khoản đảo ngược ngay lập tức ("Tạm khóa"), giao diện bảng cập nhật lại | P1 | Functional | NEW |
| SC-USER-006 | Thêm tài khoản mới | Modal Thêm/Sửa Người dùng | Form thông tin tài khoản | REQ-USER-004 | DOC-v1.4-01 | Đăng nhập Super Admin | Click "+ Thêm người dùng mới" → nhập thông tin bắt buộc + gán quyền ban đầu → "Lưu" | Tài khoản mới được tạo thành công, xuất hiện trong danh sách | P1 | Functional | NEW |
| SC-USER-007 | Unique Email — trùng email khi Tạo mới → chặn | Modal Thêm/Sửa Người dùng | Bảo mật tài khoản (Unique Email + Mật khẩu mặc định) | REQ-USER-005 | DOC-v1.4-01 | Email X đã tồn tại trong hệ thống | Tạo tài khoản mới dùng lại Email X | Hệ thống chặn tạo mới, báo lỗi trùng (unique constraint) | P1 | Business Rule | NEW |
| SC-USER-008 | Unique Email — trùng email khi Sửa → chặn | Modal Thêm/Sửa Người dùng | Bảo mật tài khoản (Unique Email + Mật khẩu mặc định) | REQ-USER-005 | DOC-v1.4-01 | Email X đã tồn tại trong hệ thống | Sửa 1 tài khoản khác, đổi Email sang Email X | Hệ thống chặn lưu, báo lỗi trùng (unique constraint) | P1 | Business Rule | NEW |
| SC-USER-009 | Tạm khóa → revoke session ngay | Danh sách Người dùng | Khóa/Mở khóa nhanh | REQ-USER-006 | DOC-v1.4-01 | Tài khoản A đang có phiên đăng nhập (session) hoạt động | Super Admin khóa tài khoản A | Session của A bị thu hồi (revoke token) ngay lập tức, A bị đẩy ra trang đăng nhập ở lần tương tác tiếp theo | P1 | Business Rule | NEW |
| SC-USER-010 | Tài khoản Tạm khóa không đăng nhập được | Đăng nhập CMS | — | REQ-USER-006 | DOC-v1.4-01 | Tài khoản B ở trạng thái "Tạm khóa" | B cố đăng nhập lại | Hệ thống chặn ngay, không cho vào CMS | P2 | Business Rule | NEW |
| SC-USER-011 | FE ẩn menu "Người dùng" khi không phải Super Admin | Kiểm soát truy cập menu Người dùng (Double-Gate: Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Ẩn menu Sidebar) | REQ-USER-007 | DOC-v1.4-01 | User đăng nhập với role Admin CMS/Biên tập viên/Viewer | Quan sát sidebar, cố truy cập menu "Người dùng" | Không thấy menu "Người dùng" (Frontend gate ẩn) | P1 | Business Rule | NEW |
| SC-USER-012 | BE trả 403 khi gọi API quản lý người dùng không phải Super Admin | Kiểm soát truy cập menu Người dùng (Double-Gate: Lớp 1 Frontend + Lớp 2 Backend) | Lớp 2 — Backend (API 403) | REQ-USER-007 | DOC-v1.4-01 | User đăng nhập với role Admin CMS/Biên tập viên/Viewer, có token hợp lệ | Gọi trực tiếp API quản lý người dùng (bỏ qua UI) | Backend trả về mã lỗi 403 Forbidden (Backend gate chặn) | P1 | Security | NEW |
| SC-USER-013 | Không thể Sửa tài khoản Super Admin | Danh sách Người dùng | Cột Thao tác (giới hạn Super Admin) | REQ-USER-007 | DOC-v1.4-01 | Danh sách có tài khoản role Super Admin | Cố mở hành động Sửa trên dòng Super Admin | Nút Sửa disable/ẩn hoặc bị chặn ở backend, không cho phép sửa | P1 | Business Rule | NEW |
| SC-USER-014 | Không thể Khóa tài khoản Super Admin | Danh sách Người dùng | Cột Thao tác (giới hạn Super Admin) | REQ-USER-007 | DOC-v1.4-01 | Danh sách có tài khoản role Super Admin | Cố click icon khóa trên dòng Super Admin | Icon khóa disable/ẩn hoặc bị chặn ở backend, không cho phép khóa | P1 | Business Rule | NEW |
| SC-USER-015 | Verify 4 role cơ bản | Modal Thêm/Sửa Người dùng | Form thông tin tài khoản | REQ-USER-008 | DOC-v1.4-01 | Dropdown "Vai trò" khi thêm/sửa tài khoản | Mở dropdown | Có đúng các role: SuperAdmin (không hiển thị để chọn), Admin CMS, Biên tập viên, Viewer | P2 | Structural | NEW |
| SC-USER-016 | Default password 123456 | Modal Thêm/Sửa Người dùng | Bảo mật tài khoản (Unique Email + Mật khẩu mặc định) | REQ-USER-009 | DOC-v1.4-01 | Super Admin tạo tài khoản mới, không nhập mật khẩu | Lưu | Tài khoản tạo thành công với mật khẩu mặc định "123456"; user đăng nhập lần đầu được bằng mật khẩu này | P2 | Business Rule | NEW |
| SC-USER-017 | Dropdown Vai trò ẩn SuperAdmin | Modal Thêm/Sửa Người dùng | Form thông tin tài khoản | REQ-USER-010 | DOC-v1.4-01 | Modal thêm/sửa tài khoản | Mở dropdown "Vai trò" | Danh sách KHÔNG có lựa chọn "SuperAdmin" | P2 | UI | NEW |
| SC-USER-018 | Bỏ trống Họ tên khi thêm mới → chặn lưu | Modal Thêm/Sửa Người dùng | Form thông tin tài khoản | REQ-USER-010 | DOC-v1.4-01 | Modal "+ Thêm người dùng mới", các field khác đã điền đủ | Bỏ trống "Họ tên", nhấn Lưu | Chặn lưu, báo lỗi bắt buộc nhập tại field Họ tên | P3 | Business Rule | NEW |
| SC-USER-019 | Bỏ trống Email khi thêm mới → chặn lưu | Modal Thêm/Sửa Người dùng | Form thông tin tài khoản | REQ-USER-010 | DOC-v1.4-01 | Modal "+ Thêm người dùng mới", các field khác đã điền đủ | Bỏ trống "Email", nhấn Lưu | Chặn lưu, báo lỗi bắt buộc nhập tại field Email | P3 | Business Rule | NEW |
| SC-USER-020 | Phân trang danh sách người dùng | Danh sách Người dùng | Phân trang | REQ-USER-011 | DOC-v1.4-03 | Danh sách người dùng có nhiều bản ghi hơn 1 trang | Đổi số dòng/trang ở dropdown "10 / trang"; bấm next/prev | Số dòng hiển thị đổi đúng theo lựa chọn; chuyển trang đúng, label "Hiển thị X–Y / Z người dùng" cập nhật đúng | P3 | UI | NEW |
| SC-USER-021 | Maxlength Họ và tên (không giới hạn công bố) — không crash | Modal Thêm/Sửa Người dùng | Form thông tin tài khoản | REQ-USER-012 | (gap, không PRD) | Modal Thêm/Sửa người dùng, trường Họ và tên | Nhập chuỗi ~10.000+ ký tự | Hệ thống xử lý hợp lý (validate + báo lỗi rõ ràng, hoặc lưu thành công) — KHÔNG crash/lỗi 500 | P2 | Validation | NEW |
| SC-USER-022 | XSS/Script injection — Họ và tên | Modal Thêm/Sửa Người dùng | Form thông tin tài khoản | REQ-USER-012 | (gap, không PRD) | Modal Thêm/Sửa người dùng, trường Họ và tên | Nhập payload `<script>alert(1)</script>`, `<img src=x onerror=alert(1)>` | Lưu thành công (không crash); khi hiển thị lại trong danh sách người dùng, giá trị được escape/encode đúng — KHÔNG có script thực thi khi admin khác xem danh sách | P1 | Security | NEW |

#### Source Detail per Scenario

##### SC-USER-001 / SC-USER-002 / SC-USER-003 — Workflow xem/lọc danh sách
**Source Quote:**
> "Bước 2: Hệ thống hiển thị bảng danh sách các tài khoản người dùng vận hành bao gồm các trường:Tên, Email, Vai trò, Trạng thái hoạt động, Thời điểm đăng nhập gần nhất. Bước 3: Người dùng có thể tìm kiếm nhanh người dùng theo Tên/Email/hoặc lọc danh sách theo Vai trò, Trạng thái."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 2-3, page 13`
**Analyst Note:** 5 cột danh sách (001) tách riêng khỏi search/filter. **2026-07-21:** search theo Tên/Email (002) và filter theo Vai trò (003) tách thành 2 SC — đây là 2 cơ chế UI độc lập (free-text search box vs dropdown filter), có thể pass/fail riêng biệt (VD search hoạt động đúng nhưng dropdown load sai danh sách role). Trước đây gộp chung 1 SC-USER-002, vi phạm 1-SC-1-objective.

**✅ SC-USER-003 MODIFIED (2026-07-20 (3), DOC-v1.4-03 `ds nguoi dung.png` + user confirm chat):** Ảnh UI thật chỉ có 1 filter dropdown "Tất cả vai trò" (options load động = "Tất cả vai trò" + từng vai trò đang tồn tại) — KHÔNG có filter Trạng thái riêng như PRD text ngụ ý. User xác nhận PRD text thừa nhánh Trạng thái. Search box UI có thêm "SĐT" nhưng user xác nhận là UI dư (mockup thừa) — không test SĐT. Role "Người duyệt" thấy trong ảnh cũng là UI dư, không phải role thứ 5 thật — giữ nguyên 4 role theo BR04.

##### SC-USER-004 — Sửa tài khoản
**Source Quote:**
> "Bước 4: Để chỉnh sửa một tài khoản, người dùng click nút "✏ Sửa" trên dòng dữ liệu -> Hệ thống hiển thị Modal "Chỉnh sửa Profile & Tài khoản" chứa đầy đủ thông tin: Họ tên, Email, Vai trò,  Trạng thái (Hoạt động / Tạm khóa). Bước 5: Người dùng thực hiện cập nhật thông tin và nhấn "Lưu". Hệ thống kiểm tra hợp lệ thông tin (Validate), thực hiện lưu vào database, cập nhật danh sách và hiển thị Toast thông báo thành công."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 4-5, page 13`
**Analyst Note:** Workflow đầy đủ 2 bước Sửa — modal + validate + Toast.

##### SC-USER-005 — Khóa/mở khóa nhanh
**Source Quote:**
> "Bước 6: Để khóa nhanh hoặc mở khóa nhanh một tài khoản, người dùng click trực tiếp vào nút biểu tượng ổ khóa ( 🔓 / 🔒 ) ở cột cuối dòng dữ liệu. Trạng thái tài khoản sẽ được đảo ngược lập tức và cập nhật lại giao diện bảng."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 6, page 13`
**Analyst Note:** Hành động 1-click, đảo ngược ngay không qua modal (khác Bước 4-5 Sửa).

##### SC-USER-006 — Thêm tài khoản mới
**Source Quote:**
> "Bước 7: Để thêm tài khoản mới, người dùng click "+ Thêm người dùng mới" (hoặc nút tương ứng), nhập thông tin đăng ký bắt buộc và gán quyền ban đầu, sau đó click "Lưu"."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 7, page 13`
**Analyst Note:** Workflow thêm mới độc lập bước 7, gắn liền BR05 (default password).

##### SC-USER-007 / SC-USER-008 — BR01 Unique Email
**Source Quote:**
> "BR01 Unique Email: Địa chỉ email của người dùng phải là duy nhất trên toàn bộ hệ thống (Unique constraint), không được trùng lặp."

**Source Location:** `DOC-v1.4-01 §III.3.b BR01, page 13`
**Analyst Note:** Rule constraint rõ ràng. **2026-07-21:** tách thành 2 SC theo 2 luồng thao tác khác nhau (007 Tạo mới / 008 Sửa) — đây là 2 code path/API endpoint khác nhau (POST vs PUT), pass/fail độc lập nhau. Trước đây gộp chung 1 SC-USER-006, vi phạm 1-SC-1-objective.

##### SC-USER-009 / SC-USER-010 — BR02 Logic tạm khóa
**Source Quote:**
> "BR02 Logic Tạm khóa tài khoản: Khi tài khoản ở trạng thái "Tạm khóa" (locked), người dùng sở hữu tài khoản này sẽ lập tức không thể đăng nhập vào CMS. Nếu họ đang trong một phiên đăng nhập (session), phiên làm việc đó sẽ bị hệ thống thu hồi (revoke token) lập tức và đẩy ra trang đăng nhập ở lần tương tác tiếp theo."

**Source Location:** `DOC-v1.4-01 §III.3.b BR02, page 13`
**Analyst Note:** 2 nhánh: revoke session đang hoạt động (009), chặn đăng nhập mới (010).

##### SC-USER-011 / SC-USER-012 / SC-USER-013 / SC-USER-014 — BR03 Giới hạn quyền thao tác
**Source Quote:**
> "BR03 Giới hạn quyền thao tác: Chỉ Super Admin mới có quyền gán hoặc thay đổi người dùng: Admin, Biên tập viên, và Viewer. => Không được phép sửa đổi/khóa tài khoản của Super Admin."

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`
**Analyst Note:** 2 vế: chỉ Super Admin được thao tác module này (011 FE gate, 012 BE gate — tách theo 2 lớp bảo vệ độc lập, đúng pattern Double-Gate Validation đã áp dụng nhất quán ở RBAC); Super Admin cũng KHÔNG thể tự sửa/khóa tài khoản Super Admin khác (013 nút Sửa, 014 icon khóa — 2 hành động UI độc lập trên cùng dòng dữ liệu). **2026-07-21:** tách từ 2 SC gốc (SC-USER-009/010) thành 4 SC, vi phạm 1-SC-1-objective trước đây (mỗi SC gốc gộp 2 cơ chế bảo vệ khác nhau vào 1 dòng).

##### SC-USER-015 — BR04 4 role cơ bản
**Source Quote:**
> "BR04 Có 4 role cơ bản: • SuperAdmin: full quyền • Admin CMS: cho phép xem, thay đổi nội dung (trừ Quản lý hệ thống) • Biên tập viên: cho phép xem, thay đổi nội dung theo bảng phân quyền • Viewer: chỉ được xem"

**Source Location:** `DOC-v1.4-01 §III.3.b BR04, page 13`
**Analyst Note:** Danh sách 4 role cố định, verify đúng tên hiển thị (loại trừ SuperAdmin khỏi dropdown chọn theo bảng field STT3).

##### SC-USER-016 — BR05 Default password
**Source Quote:**
> "BR05 Tạo tài khoản người dùng: - Superadmin tạo tài khoản người dùng, mặc định mật khẩu sẽ là 123456 - Người dùng có nhu cầu đổi mật khẩu sẽ vào phần profile thông tin cá nhân để đổi"

**Source Location:** `DOC-v1.4-01 §III.3.b BR05, page 14`
**Analyst Note:** Password mặc định cố định "123456" — test đăng nhập lần đầu bằng password này thành công.

##### SC-USER-017 / SC-USER-018 / SC-USER-019 — Field validation User Modal
**Source Quote:**
> "3 | Vai trò | Y | Select | Vai trò hệ thống: SuperAdmin (không hiển thị), Admin CMS, Biên tập viên, Viewer" · "1 | Họ và tên | Y | Text | ..." · "2 | Email | Y | Text | ..."

**Source Location:** `DOC-v1.4-01 §III.3.c "Bảng mô tả trường thông tin (Screen Description - User Modal)", STT1-3, page 14`
**Analyst Note:** SuperAdmin có ghi chú "(không hiển thị)" ngay trong cột Format — xác nhận rõ ràng, không phải suy diễn (017). Họ tên/Email đều Y (bắt buộc) → **2026-07-21:** tách thành 2 SC riêng theo field (018 Họ tên/019 Email) — mỗi field có validate độc lập, trước đây gộp chung 1 SC-USER-014, vi phạm 1-SC-1-objective.

##### SC-USER-020 — Phân trang danh sách người dùng
**Source Quote:** (ảnh UI, không phải PRD text)
> `ds nguoi dung.png`: footer "Hiển thị 1–4 / 4 người dùng" + dropdown "10 / trang" + prev/next.

**Source Location:** `DOC-v1.4-03 ds nguoi dung.png`
**Analyst Note:** REQ-USER-011 — PRD text không nhắc phân trang cho màn Người dùng, gap phát hiện qua ảnh UI thật.

##### SC-USER-021 / SC-USER-022 — Maxlength + XSS cho Họ và tên
**Source Quote:** không có trong PRD.
> (gap) — bảng field User Modal §III.3.c chỉ ghi "Text", không nói giới hạn ký tự hay cơ chế escape.

**Source Location:** `Gap chủ động (REQ-USER-012), tiền lệ BUG-001/006. User yêu cầu bổ sung 2026-07-20 (4).`
**Analyst Note:** Rủi ro thấp hơn LDP (chỉ hiển thị lại trong admin, không customer-facing) nhưng vẫn cần test baseline — stored XSS nội bộ có thể ảnh hưởng admin khác xem danh sách User. Giữ nguyên 1 SC mỗi loại (không tách thêm) vì chỉ có 1 field liên quan (Họ và tên).

### Module RBAC — Phân quyền tính năng

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-RBAC-001 | Cấu hình + Lưu ma trận phân quyền | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-001 | DOC-v1.4-01 | Đăng nhập Super Admin, vào "Phân quyền tính năng" | Tick/bỏ tick checkbox Xem/Thay đổi cho 1 role trên 1 module → nhấn "Lưu phân quyền" | Hệ thống validate, lưu DB, Toast thành công, quyền áp dụng ngay cho toàn bộ tài khoản thuộc role đó | P1 | Functional | NEW |
| SC-RBAC-002 | Super Admin luôn khóa cứng full quyền | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-002 | DOC-v1.4-01 | Bảng ma trận phân quyền | Xem cột "Super Admin" | Checkbox Xem+Sửa mọi module đều tích sẵn và disabled, không thể bỏ tích | P1 | Business Rule | NEW |
| SC-RBAC-003 | FE tự ẩn menu khi thiếu quyền Xem | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-003 | DOC-v1.4-01 | Role X không có quyền "Xem" module Y | User role X đăng nhập | Menu sidebar của module Y tự động ẩn | P1 | Business Rule | NEW |
| SC-RBAC-004 | FE ẩn/vô hiệu hóa nút khi thiếu quyền Sửa | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-003 | DOC-v1.4-01 | Role X có quyền Xem nhưng không có quyền "Thay đổi" module Y | User role X vào module Y | Các nút Thêm mới/Chỉnh sửa/Xóa/Lưu/Kích hoạt bị ẩn hoặc vô hiệu hóa | P1 | Business Rule | NEW |
| SC-RBAC-005 | BE trả 403 khi gọi API thiếu quyền | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 2 — Backend (API 403) | REQ-RBAC-003 | DOC-v1.4-01 | Role X không có quyền Ghi module Y | Gọi trực tiếp API POST/PUT/DELETE của module Y (bỏ qua UI) | Backend trả về mã lỗi 403 Forbidden | P1 | Security | NEW |
| SC-RBAC-006 | Non-SuperAdmin (Admin CMS/Biên tập viên/Viewer) không thấy menu nhóm "Quản lý hệ thống" | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-004 | DOC-v1.4-01 | Đăng nhập lần lượt Admin CMS / Biên tập viên / Viewer | Quan sát sidebar có menu nhóm "Quản lý hệ thống" (Quản lý Người dùng + Phân quyền tính năng) hay không | Cả 3 role đều KHÔNG thấy menu nhóm này (ẩn hẳn) | P1 | Business Rule | NEW |
| SC-RBAC-007 | Super Admin thấy đầy đủ + có quyền Xem+Sửa menu nhóm "Quản lý hệ thống" | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-004 | DOC-v1.4-01 | Đăng nhập Super Admin | Quan sát sidebar + mở màn Quản lý Người dùng và Phân quyền tính năng | Super Admin thấy đầy đủ menu nhóm "Quản lý hệ thống", có quyền Xem + Sửa cả 2 module | P1 | Business Rule | NEW |
| SC-RBAC-008 | Verify ma trận mặc định — hàng Landing Page (LDP) | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Ma trận phân quyền mặc định | Xem hàng "Landing Page (LDP)", đối chiếu Y/N từng cột | Super Admin Xem=Y/Sửa=Y, Admin Xem=Y/Sửa=Y, Biên tập viên Xem=Y/Sửa=Y, Viewer Xem=Y/Sửa=N | P2 | Structural | NEW |
| SC-RBAC-009 | Verify ma trận mặc định — hàng Quản lý Tin tức | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Ma trận phân quyền mặc định | Xem hàng "Quản lý Tin tức", đối chiếu Y/N từng cột | Super Admin Xem=Y/Sửa=Y, Admin Xem=Y/Sửa=Y, Biên tập viên Xem=Y/Sửa=Y, Viewer Xem=Y/Sửa=N | P2 | Structural | NEW |
| SC-RBAC-010 | Verify ma trận mặc định — hàng Quản lý Người dùng | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Ma trận phân quyền mặc định | Xem hàng "Quản lý Người dùng", đối chiếu Y/N từng cột | Super Admin Xem=Y/Sửa=Y, Admin Xem=N/Sửa=N, Biên tập viên Xem=N/Sửa=N, Viewer Xem=N/Sửa=N | P2 | Structural | NEW |
| SC-RBAC-011 | Verify ma trận mặc định — hàng Phân quyền tính năng | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Ma trận phân quyền mặc định | Xem hàng "Phân quyền tính năng", đối chiếu Y/N từng cột | Super Admin Xem=Y/Sửa=Y, Admin Xem=N/Sửa=N, Biên tập viên Xem=N/Sửa=N, Viewer Xem=N/Sửa=N | P2 | Structural | NEW |
| SC-RBAC-012 | Admin CMS không thấy menu Phân quyền | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-006 | DOC-v1.4-01 | Đăng nhập role Admin CMS | Xem sidebar nhóm "Phân quyền" | Menu con "Phân quyền tính năng" KHÔNG hiển thị (chỉ Super Admin thấy) | P2 | UI | NEW |

#### Source Detail per Scenario

##### SC-RBAC-001 — Workflow cấu hình ma trận
**Source Quote:**
> "Bước 3: Quản trị viên thực hiện tích chọn hoặc bỏ tích các checkbox tương ứng để cấp hoặc thu hồi quyền của từng vai trò trên từng module cụ thể. Bước 4: Người dùng nhấn nút "Lưu phân quyền" ở chân trang. Bước 5: Hệ thống validate dữ liệu, lưu cấu hình ma trận phân quyền mới vào database và hiển thị Toast thông báo lưu thành công. Quyền hạn mới sẽ áp dụng lập tức cho toàn bộ tài khoản thuộc vai trò đó."

**Source Location:** `DOC-v1.4-01 §III.4.a Bước 3-5, page 15`
**Analyst Note:** Workflow lưu ma trận + áp dụng ngay lập tức (không cần user logout/login lại) — điểm quan trọng để test.

##### SC-RBAC-002 — BR01 Super Admin khóa cứng
**Source Quote:**
> "BR01 Super Admin: Vai trò **Super Admin** luôn có toàn quyền (Xem và Thay đổi) trên tất cả các module. Các checkbox quyền thuộc cột Super Admin được tích chọn sẵn và **khóa cứng (disabled)**, không cho phép thay đổi."

**Source Location:** `DOC-v1.4-01 §III.4.b BR01, page 15`
**Analyst Note:** Rule tường minh "khóa cứng (disabled)" — test cố click checkbox cột Super Admin phải không phản hồi/không đổi trạng thái.

##### SC-RBAC-003 / SC-RBAC-004 / SC-RBAC-005 — BR02 Double-Gate Validation
**Source Quote:**
> "BR02 Phân quyền hai lớp (Double-Gate Validation): *Lớp 1 (Frontend):* Dựa trên ma trận phân quyền, giao diện CMS sẽ tự động ẩn menu sidebar của module nếu người dùng không có quyền **Xem**, và ẩn/vô hiệu hóa các nút bấm hành động (Thêm mới, Chỉnh sửa, Xóa, Lưu, Kích hoạt) nếu người dùng không có quyền **Thay đổi**. *Lớp 2 (Backend API):* Mọi API tương tác với dữ liệu (GET, POST, PUT, DELETE) bắt buộc phải giải mã Token để kiểm tra đối chiếu quyền Xem/Ghi trên database trước khi xử lý. Trả về mã lỗi 403 Forbidden nếu vi phạm."

**Source Location:** `DOC-v1.4-01 §III.4.b BR02, page 15-16`
**Analyst Note:** 2 lớp bảo vệ độc lập — FE (003 ẩn menu, 004 ẩn/disable nút) và BE (005, security test bypass UI gọi thẳng API). SC-RBAC-005 là security-relevant, ưu tiên P1.

##### SC-RBAC-006 / SC-RBAC-007 — BR03 Chỉ Super Admin sửa quyền hệ thống
**Source Quote:**
> "BR03 Chỉ duy nhất Super Admin là được chỉnh sửa thông tin quyền ở phần "Quản lý hệ thống", còn lại các quyền khác sẽ disable đi không cho chỉnh sửa (bao gồm Admin CMS)"

**Source Location:** `DOC-v1.4-01 §III.4.b BR03, page 16`
**Analyst Note:** Rule minh thị "bao gồm Admin CMS" — ngay cả Admin CMS (quyền cao thứ 2) cũng không được sửa nhóm "Quản lý hệ thống" (gồm Quản lý Người dùng + Phân quyền tính năng theo ma trận §III.4.c). **2026-07-21:** tách thành 2 SC theo 2 nhánh kết quả đối lập (006 = 3 role KHÔNG thấy, dùng chung 1 SC vì cả 3 role đều verify CÙNG 1 assertion "ẩn hẳn" — equivalence class hợp lệ, không phải 3 rule độc lập; 007 = Super Admin THẤY ĐẦY ĐỦ, nhánh kết quả hoàn toàn khác) — trước đây gộp cả 4 role + 2 loại kết quả đối lập vào 1 SC-RBAC-006, vi phạm 1-SC-1-objective.

**✅ Resolved (2026-07-20, phát hiện qua review-tc R4-03 + user xác nhận):** Ban đầu suy diễn BR03 "disable đi không cho chỉnh sửa" nghĩa là Admin CMS VẪN VÀO ĐƯỢC màn Phân quyền tính năng (chỉ checkbox bị khóa) — mâu thuẫn với SC-RBAC-012 (Admin CMS không thấy menu này luôn) vì ma trận mặc định cho Admin Xem=N ở 2 module này. User xác nhận: Admin CMS **KHÔNG thấy menu** nhóm "Quản lý hệ thống" (ẩn hẳn, đúng theo BR02 Frontend gate + ma trận Xem=N); Biên tập viên/Viewer cũng như Admin CMS (đều không thấy); chỉ Super Admin thấy đầy đủ. BR03 "disable" chỉ là mô tả phòng hờ, không áp dụng cho ma trận mặc định hiện tại. Đã sửa SC-RBAC-006 (Then) + TC-RBAC-006 khớp thống nhất với SC/TC-RBAC-012.

##### SC-RBAC-008 / SC-RBAC-009 / SC-RBAC-010 / SC-RBAC-011 — Ma trận mặc định tham chiếu
**Source Quote:**
> "Landing Page (LDP) | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Tin tức | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Người dùng | Y | Y | N | N | N | N | N | N | Thuộc phạm vi 1.3" · "Phân quyền tính năng | Y | Y | N | N | N | N | N | N | Thuộc phạm vi 1.3" *(cột: Super Admin Xem/Sửa, Admin Xem/Sửa, Biên tập viên Xem/Sửa, Viewer Xem/Sửa)*

**Source Location:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`
**Analyst Note:** Chỉ verify 4 hàng có ghi chú "Thuộc phạm vi 1.3" (đúng scope phân tích). 6 hàng còn lại (Pages/Sections/Blocks/Menu/Banner/FAQ) đánh dấu "Ngoài phạm vi 1.3" → không viết SC riêng, xem C-CMS-002. **2026-07-21:** tách thành 4 SC theo 4 module/hàng độc lập (008 LDP/009 Quản lý Tin tức/010 Quản lý Người dùng/011 Phân quyền tính năng) — mỗi hàng là 1 module có ma trận Y/N riêng biệt, pass/fail không liên quan tới hàng khác (VD hàng LDP đúng không đảm bảo hàng Quản lý Người dùng cũng đúng). Trước đây gộp cả 4 hàng vào 1 SC-RBAC-007, vi phạm 1-SC-1-objective.

**✅ C-CMS-002 RESOLVED (2026-07-20):** User xác nhận 6 module kia đã phát triển ở version trước, QC không join test — SC-RBAC-008..011 giữ nguyên phạm vi 4 hàng "Thuộc phạm vi 1.3".

##### SC-RBAC-012 — Admin CMS ẩn menu Phân quyền
**Source Quote:**
> "Pre-condition | Người dùng đã đăng nhập hệ thống dưới tài khoản có quyền cấu hình phân quyền (Super Admin full quyền), Admin có thể phân quyền cho các menu khác (trừ phần Quyền lý hệ thống) thì không hiển thị"

**Source Location:** `DOC-v1.4-01 §III.4 Pre-condition, page 14`
**Analyst Note:** "Quyền lý hệ thống" = typo "Quản lý hệ thống" — xác nhận Admin CMS không thấy nhóm menu "Phân quyền tính năng" (thuộc nhóm Quản lý hệ thống) dù có thể thấy/sửa các menu nội dung khác.

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| — | — | — | — | — | — | — | Không có scenario CARRIED — CMS là subsystem admin hoàn toàn mới (Landing Page/Cấu hình Tin tức/Quản lý Người dùng/RBAC), không kế thừa/trùng lặp module nào của v1.0/v1.3 |

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | Không có scenario nào bị xóa ở v1.4 |
