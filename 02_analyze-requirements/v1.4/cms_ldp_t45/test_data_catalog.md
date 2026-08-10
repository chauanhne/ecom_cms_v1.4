# Test Data Catalog — v1.4 / module CMS_LDP_T45

> ⚠️ **Nguồn gốc:** bộ phân tích này do **1 QC khác soạn độc lập ngoài project ecp** (context giả định: dự án `landing-page`, version `v1.0`), để lại tại `00_input/v1.4/LDP/template 4 5/`. Merge chính thức vào ecp ngày **2026-08-07** theo quyết định user. Nội dung nghiệp vụ **giữ nguyên 100%** — chỉ đổi DOC ID, SC ID và context version. Chi tiết + cảnh báo: `MEMORY.md §0 Provenance`.

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module, trích từ tài liệu gốc **theo đúng ký hiệu của DOC dự án**. Input cho generate-tc (BVA/EP/...).
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |` cho mọi module. KHÔNG đổi cột.

## Module LDP-SA — Landing Page Gói SA (DOC-v1.4-21)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Countdown timer (Giờ:Phút:Giây) | giá trị đang đếm ngược, vd `83:36:16` (giảm dần đúng mỗi giây) | N/A (không phải input người dùng) | **`00:00:01` (còn 1 giây, hợp lệ), `00:00:00` (hết hạn, chặn/đổi trạng thái UI)** | §Countdown Promo Bar (node 279:34423) |
| Sports carousel — vị trí slide | slide giữa danh sách (nút prev + next đều active) | N/A | **slide đầu tiên (nút prev disabled/ẩn), slide cuối cùng (nút next disabled/ẩn)** | §Sports carousel (node 279:35383) |
| Entertainment — tab đang chọn | `Phim bộ hot` (default) / `Điện ảnh Âu Mỹ đỉnh cao` / `Anime hot` | tab không tồn tại (không applicable — chỉ 3 giá trị cố định) | N/A | §Entertainment tabs (node 279:35383) |
| Entertainment carousel — vị trí slide | slide giữa danh sách | N/A | **slide đầu / slide cuối trong tab đang active** | §Entertainment carousel (node 279:35383) |
| Pricing table — gói đang hiển thị | `V.VIP2` (badge "Gói phổ biến nhất"), `V.VIP1` | N/A | **slide đầu/cuối carousel bảng giá (nếu có >2 gói — chờ xác nhận C-LDPSA-7)** | §Pricing table (node 1095:20497) |
| FAQ accordion — trạng thái từng item | mở (icon "−") / đóng (icon "+") | N/A | **default state: item 1-2 mở, item 3-5 đóng (hợp lệ theo wireframe); mở đồng thời >2 item (chờ xác nhận C-LDPSA-4)** | §FAQ (node 279:36009) |
| CTA "Đăng ký ngay" — vị trí xuất hiện | Hero / Countdown bar / Entertainment / Pricing V.VIP2 / Pricing V.VIP1 / Promo strip cuối (6 vị trí) | N/A | N/A | §Toàn trang (7 vị trí CTA đăng ký + 1 CTA tư vấn) |
| Trạng thái LDP (CMS) | `Đang chạy` (trong Thời gian hiệu lực) | `Nháp` (chưa publish, chặn/404 — chờ xác nhận C-LDPSA-8) | **`Hết hạn` (ngoài Thời gian hiệu lực → redirect theo config)** | §1 Danh sách Landing Page (DOC-v1.4-22) |
| Toggle "Hiển thị" section (CMS) | Bật (section xuất hiện frontend) | N/A | **Tắt toàn bộ section trừ Hero (chỉ còn Header/Hero/Footer)** | §3 Wizard bước 3 (DOC-v1.4-22) |
| Thứ tự section (kéo-thả, CMS) | thứ tự bất kỳ trong 9 section | N/A | **section đầu tiên (Hero, không có toggle Hiển thị/không di chuyển được — cần xác nhận) / section cuối (Sticky)** | §3 Wizard bước 3 (DOC-v1.4-22) |
| Tiêu chí Pricing — Phân loại nhập (CMS) | `Text` (giá trị tự do) / `Yes/No` (render ✓/✗) | N/A | N/A | §4 Editor "Bảng giá & Đăng ký" (DOC-v1.4-22) |
| Gói cước — Tên gói (CMS, required `*`) | text bất kỳ, vd `FPT Play Basic` | rỗng (→ chặn lưu, báo lỗi yêu cầu nhập) | N/A | §4 Editor "Bảng giá & Đăng ký" (DOC-v1.4-22) |
| LDP wizard — Tên chiến dịch / Mục tiêu trang (CMS, required `*`) | text bất kỳ, vd `Sự kiện FPT Play 2026` / `Lead Gen` | rỗng (→ chặn qua bước 3, báo lỗi yêu cầu nhập đủ trường bắt buộc) | N/A | §2 Wizard bước 2 "Thông tin trang" (DOC-v1.4-22) |
| Gói cước — "Đang hiển thị" (CMS) | Bật (gói xuất hiện carousel Pricing) | N/A | **Tắt "Đang hiển thị" ở TẤT CẢ gói (carousel Pricing rỗng — case cực đoan, hành vi cụ thể chờ xác nhận khi vibe-test)** | §4 Editor "Bảng giá & Đăng ký" (DOC-v1.4-22) |
| Gói cước — Thứ tự vị trí (CMS) | số nguyên bất kỳ, không trùng | 2 gói cùng 1 giá trị Thứ tự vị trí (không applicable — chưa rõ hệ thống có chặn trùng không) | **giá trị 1 (đầu) / giá trị lớn nhất hiện có (cuối)** | §4 Editor "Bảng giá & Đăng ký" (DOC-v1.4-22) |
| Gói cước — Badge nhãn (CMS) | Bật với text tuỳ chỉnh (vd "PHỔ BIẾN") | rỗng khi bật toggle (không applicable — chưa rõ có required text không) | N/A | §4 Editor "Bảng giá & Đăng ký" (DOC-v1.4-22) |
| Màu nền toàn trang (CMS) | mã hex hợp lệ, vd `#0a1628` | mã hex sai định dạng (vd `#zzz`) → hệ quả chưa xác nhận | N/A | §2 Wizard bước 2 (DOC-v1.4-22) |
| SEO Meta Title/Description (CMS) | trong giới hạn khuyến nghị (Title ≤60 ký tự, Description 150-160 ký tự) | rỗng (→ fallback giá trị mặc định? chưa xác nhận) | **60 ký tự (Title, hợp lệ), 61 (vượt, chặn/cắt?) — chưa xác nhận** | §2 Wizard bước 2 (DOC-v1.4-22) |
| Breakpoint hiển thị | `Desktop` (1920px, mặc định) / `Mobile` (375px, node 946:28659) | N/A | N/A | §Toàn trang — 2 breakpoint quan sát được trong Figma |
| Popup Form tư vấn/đăng ký | Mở đúng modal "NHẬN TƯ VẤN MIỄN PHÍ" (3 field: Họ tên*, SĐT*, Khu vực**) khi click bất kỳ CTA "Đăng ký ngay"/"Nhận tư vấn" | để trống 1 trong 3 field required rồi submit (→ chặn, báo lỗi — hành vi cụ thể chưa xác nhận) | N/A | §Form thu lead (node 946:40523/946:41414) |

## Module LDP-THULEAD — Landing Page Thu Lead (DOC-v1.4-23)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tab danh mục gói — đang chọn | `Internet gia đình` (default desktop) / `Combo Internet truyền hình` / `Internet doanh nghiệp` (desktop); `Internet cá nhân` (default mobile — khác desktop, C-LDPTL-2) | tab không tồn tại (N/A — chỉ giá trị cố định) | N/A | §Danh sách gói (node 479:23222 block #5) |
| Carousel gói cước — vị trí slide | slide giữa danh sách (desktop 4 card/lần) | N/A | **slide đầu (nút prev disabled/ẩn), slide cuối (nút next disabled/ẩn); Mobile 1-card/lần (`946:43672`)** | §Danh sách gói (node 479:23222 block #5) |
| Carousel Video Review — vị trí slide | slide giữa danh sách, pagination `x/3` | N/A | **slide đầu / slide cuối** | §Video Review (node 479:23222 block #9) |
| Carousel Đánh giá khách hàng — vị trí slide | slide giữa danh sách, pagination `x/3` | N/A | **slide đầu / slide cuối** | §Đánh giá khách hàng (node 479:23222 block #10) |
| FAQ accordion — trạng thái từng item | mở (icon "−") / đóng (icon "+") | N/A | **default state: item 1-2 mở, item 3-5 đóng** | §FAQ (node 479:23222 block #11) |
| CTA — loại đích (URL type) | `real-nav` (Hero chính→`/dang-ky`) / `anchor-scroll` (Hero phụ→`#cac-goi-cuoc`) / `popup` (Nhận tư vấn, suy luận) | N/A | **`placeholder #` (nút "Mua ngay" trên card/popup so sánh — đích thật chưa xác nhận, C-LDPTL-4)** | §Toàn trang — nhiều vị trí CTA (xem REQ-LDPTL-003/005/006) |
| Social Proof ticker — dòng hiển thị | `Tên (khu vực) vừa đăng ký gói X` — SĐT KHÔNG hiển thị đầy đủ | dòng hiển thị SĐT đầy đủ/không ẩn (→ vi phạm quy tắc ẩn PII, bug) | N/A | §Social Proof (node 479:23222 block #4) |
| Giá cước — Giá override (CMS) vs Giá SKU gốc (Product Hub) | override khác giá SKU gốc, độc lập không đồng bộ (vd override 165.000đ, SKU gốc 215.000đ) | N/A | **override = 0 hoặc rỗng (→ hệ quả hiển thị chưa xác nhận)** | §5.3 Editor "Danh sách gói Internet" (DOC-v1.4-22) |
| Tên gói (CMS, đồng bộ từ SKU) | tự động theo Tên SKU trong Product Hub, field khoá 🔒 read-only trên editor landing page | N/A (không sửa trực tiếp được) | N/A | §5.3 Editor "Danh sách gói Internet" (DOC-v1.4-22) |
| SKU hiển thị trong tab (checkbox, CMS) | checked (gói xuất hiện carousel của tab) | N/A | **uncheck TẤT CẢ SKU trong 1 tab (carousel rỗng — case cực đoan)** | §5.3 Editor "Danh sách gói Internet" (DOC-v1.4-22) |
| Thứ tự gói trong tab (kéo-thả, CMS) | số nguyên bất kỳ, không trùng | N/A | **giá trị 1 (đầu) / giá trị lớn nhất hiện có (cuối)** | §5.3 Editor "Danh sách gói Internet" (DOC-v1.4-22) |
| Tab Mặc định (CMS) | 1 trong 3 tab được đánh dấu Mặc định (active khi load trang) | N/A | N/A | §5.3 Editor "Danh sách gói Internet" (DOC-v1.4-22) |
| Toggle "Hiển thị" Top Header / section (CMS) | Bật (xuất hiện frontend) | N/A | **Tắt Top Header riêng lẻ; tắt 1 section bất kỳ** | §5.1 Wizard bước 3, LDP Thu Lead (DOC-v1.4-22) |
| Số feature card "Ưu đãi, tiện ích" (CMS) | 4 card đang cấu hình (hiện trạng quan sát) | N/A | **giới hạn tối đa "6 chỉ số" theo mô tả CMS — chưa xác nhận (C-LDPTL-3)** | §5.1 (DOC-v1.4-22) + block #7 (DOC-v1.4-23) |
| Breakpoint hiển thị | `Desktop` (1920px, node 479:23222) / `Mobile` (375px, node 946:43672) | N/A | N/A | §Toàn trang — 2 breakpoint quan sát được trong Figma |
| Popup So sánh gói cước | Mở đúng modal "So sánh các gói Internet phổ biến" (5 gói × 6 tiêu chí) khi click link "Bảng so sánh gói cước" | N/A | N/A | §Popup So sánh gói cước (node 553:18974) |
| Popup Form thu lead — field bắt buộc | Nhập đủ Họ và tên/Số điện thoại/Khu vực hợp lệ | để trống 1 trong 3 field bắt buộc rồi submit (→ chặn, thông báo lỗi — hành vi cụ thể chưa xác nhận) | N/A | §Form thu lead (node 946:34217 desktop / 946:42889 mobile) |
| Popup So sánh gói cước — breakpoint | Desktop: 5 cột hiển thị đồng thời | N/A | **Mobile: chỉ 1-2 cột hiển thị/lần, cần cuộn ngang để xem hết 5 gói** | §Popup So sánh gói cước (node 553:18974, sub-node 553:19415 mobile) |

## Ghi chú chung
- Giá trị "master data" (danh mục từ hệ thống nguồn) phụ thuộc môi trường — xác nhận giá trị thực khi vibe-test/automation.
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc.
- Đây là màn hình hiển thị nội dung (display-heavy), không có form nhập liệu → không có cột Invalid áp dụng cho phần lớn field (đánh dấu N/A theo quy ước).

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)` — vd `slide giữa danh sách (nút prev + next đều active)`.
- **Invalid:** `value (→ hệ quả/MSG)` — N/A cho field không phải input người dùng.
- **Boundary:** **bold** giá trị biên + (hợp lệ/chặn) — vd `**slide đầu tiên (nút prev disabled/ẩn)**`.
- **Nguồn:** dùng `§<tên block>` do `req_notation: auto` không phát hiện ký hiệu FR/VR/AC/UC trong nguồn Figma (xem `Project_rule.md` §DOC Notation).
- Set literal `{0=…, 1=…}`; `→` = hệ quả; `⟷` = quan hệ 2 chiều; `[…]` = ID pattern.
