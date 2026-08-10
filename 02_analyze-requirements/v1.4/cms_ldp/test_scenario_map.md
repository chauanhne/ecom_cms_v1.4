# Test Scenario Map — v1.4 / module CMS_LDP

## Tổng quan
- Tổng số scenarios: 232 (NEW: 232, MODIFIED: 0, CARRIED: 0)
- Phân bổ priority: P1: 102 | P2: 98 | P3: 32
- Tổng số màn hình (Screen): 3 | Tổng số block: 26

> **Bối cảnh:** đây là bộ phân tích LDP **dựng lại từ đầu** (rebuild 2026-08-06) thay cho bộ cũ đã archive tại
> `02_analyze-requirements/v1.4/_archive/ldp-2026-08-06/` (51 REQ · 407 SC, lệch tài liệu/đứt truy vết).
> Cấu trúc Screen/Block dưới đây bám **đúng nhóm TC user yêu cầu** (Danh sách → Tạo mới 3 bước → Chỉnh sửa 2 bước),
> để generate-tc render thẳng thành nhóm dòng trong sheet mà không phải tự gom lại.

> **Quy ước Source Detail (ghi rõ để reviewer khỏi hiểu nhầm):** Source Quote + Source Location đặt **theo Block**
> (trong "Block Definitions" bên dưới), kèm dòng `Scenarios liên quan` liệt kê đầy đủ SC ID mà quote đó justify.
> Lý do: 232 SC dùng chung ~27 đoạn đặc tả gốc; quote per-SC sẽ lặp lại nguyên văn 232 lần mà không thêm thông tin.
> Mọi SC vẫn truy ngược được về đúng 1 quote + 1 vị trí tài liệu.

---

## Block Definitions (Screen → Block → Fields/Rules)

### CMS_LDP

#### Screen: Danh sách Landing Page (LDP)

##### Block: Bảng danh sách & UI

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Tiêu đề trang "Landing Page (LDP)" | Heading, xác định module đang thao tác |
| 2 | Cột "Tên Trang (Campaign)" | 2 dòng: tên chiến dịch (đậm) + Mục tiêu trang (phụ, nhỏ) |
| 3 | Cột "Template" | Badge có màu riêng theo template (6 giá trị gồm Custom HTML) |
| 4 | Cột "URL" | Hiển thị slug/đường dẫn, font monospace, màu accent |
| 5 | Cột "Thời gian hiệu lực" | `dd/mm/yy – dd/mm/yy` |
| 6 | Cột "Lần sửa cuối" | 2 dòng: ngày sửa + `— <người sửa>` |
| 7 | Cột "Trạng thái" | Badge 4 giá trị: Đang chạy / Tạm ẩn / Hết hạn / Nháp |
| 8 | Cột "Hiển thị" | Switch bật/tắt (chỉ Đang chạy/Tạm ẩn); Nháp + Hết hạn hiển thị `—` |
| 9 | Cột "Thao tác" | 2 nút icon: Sửa (`aria-label="Sửa"`), Xóa (`aria-label="Xóa"`) |
| 10 | Empty state | Không có bản ghi khớp → dòng "Không tìm thấy landing page nào." |

**Source Quote:**
> "| 7 | Bảng danh sách | TÊN TRANG (CAMPAIGN) | Table column | Hiển thị tên campaign và dòng mô tả/mục tiêu trang. | | 8 | Bảng danh sách | TEMPLATE | Table column | Hiển thị template của Landing Page. | | 9 | Bảng danh sách | URL | Table column | Hiển thị slug/đường dẫn Landing Page. | | 10 | Bảng danh sách | THỜI GIAN HIỆU LỰC | Table column | Hiển thị ngày bắt đầu – ngày kết thúc. | | 11 | Bảng danh sách | LẦN SỬA CUỐI | Table column | Hiển thị ngày sửa và người sửa. | | 12 | Bảng danh sách | TRẠNG THÁI | Table column | Giá trị quan sát: Đang chạy, Hết hạn, Nháp. | | 13 | Bảng danh sách | HIỂN THỊ | Switch / ký hiệu — | Switch có ở Landing Page đang cho phép bật/tắt; bản ghi Hết hạn/Nháp hiển thị dấu —. | | 14 | Bảng danh sách | THAO TÁC | Action buttons | Mỗi dòng có nút Sửa và Xóa. |"

**Source Location:** `DOC-v1.4-16 §10.1 "Thành phần và trường trên màn hình" · bảng · STT 7–14`

**Scenarios liên quan:** SC-LDP-001, SC-LDP-002, SC-LDP-003, SC-LDP-004, SC-LDP-005, SC-LDP-006, SC-LDP-007, SC-LDP-008, SC-LDP-009, SC-LDP-010

##### Block: Bộ lọc & Tìm kiếm

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Ô tìm kiếm "Tìm tên trang / URL..." | Text input, lọc theo Tên trang HOẶC URL |
| 2 | Dropdown template | 7 mục: Tất cả template · LDP Internet · LDP SA · LDP Camera AI · LDP Campaign Wi-Fi 7 · LDP Thu Lead · Custom HTML (C-CMS-016) |
| 3 | Dropdown trạng thái | 5 mục: Tất cả trạng thái · Đang chạy · Tạm ẩn · Hết hạn · Nháp (default "Tất cả trạng thái" — BR11) |
| 4 | Filter chip bar | Mỗi điều kiện đang áp hiện 1 chip có nút ✕ để gỡ nhanh |
| 5 | Kết hợp điều kiện | Search + template + trạng thái áp đồng thời (AND) |
| 6 | Reset trang | Đổi bất kỳ điều kiện lọc nào → quay về trang 1 |

**Source Quote:**
> "| 3 | Tìm kiếm | Tìm tên trang / URL... | Text input | Lọc danh sách theo tên trang hoặc URL. | | 4 | Bộ lọc template | Tất cả template | Dropdown | Các lựa chọn: Tất cả template, LDP Internet, LDP SA, LDP Camera AI, LDP Campaign Wi-Fi 7, LDP Thu Lead, Custom HTML. | | 5 | Bộ lọc trạng thái | Tất cả trạng thái | Dropdown | Các lựa chọn: Tất cả trạng thái, Đang chạy, Tạm ẩn, Hết hạn, Nháp. |"

**Source Location:** `DOC-v1.4-16 §10.1 "Thành phần và trường trên màn hình" · bảng · STT 3–5`

**Scenarios liên quan:** SC-LDP-011, SC-LDP-012, SC-LDP-013, SC-LDP-014, SC-LDP-015, SC-LDP-016, SC-LDP-017, SC-LDP-018, SC-LDP-019, SC-LDP-020, SC-LDP-021, SC-LDP-022

##### Block: Nút Tạo LDP mới

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Nút "Tạo LDP mới" | Primary button góc phải toolbar, icon `+` |
| 2 | Điều hướng | Click → wizard Bước 1 "Chọn Template" |
| 3 | Trạng thái khởi tạo | Vào wizard ở trạng thái sạch (không giữ template/dữ liệu form lần trước) |

**Source Quote:**
> "| 6 | Tạo LDP mới | Tạo LDP mới | Button | Đi tới luồng chọn template/tạo Landing Page. |"

**Source Location:** `DOC-v1.4-16 §10.1 "Thành phần và trường trên màn hình" · bảng · STT 6`

**Scenarios liên quan:** SC-LDP-023, SC-LDP-024

##### Block: Toggle Bật/Tắt hiển thị (cột HIỂN THỊ)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Switch bật/tắt | Chỉ có ở bản ghi Đang chạy (bật) / Tạm ẩn (tắt) |
| 2 | Popup xác nhận TẮT | Tiêu đề "Tắt Landing Page?" · nội dung "Trang "<tên>" sẽ bị tạm ẩn. Bạn có thể bật lại bất kỳ lúc nào." · nút Hủy / Xác nhận |
| 3 | Popup xác nhận BẬT | Tiêu đề "Bật Landing Page?" · nội dung xác nhận hiển thị lại · nút Hủy / Xác nhận |
| 4 | Kết quả tắt | Chuyển trạng thái → Tạm ẩn, ẩn LDP khỏi website |
| 5 | Kết quả bật (trong hiệu lực) | Chuyển → Đang chạy |
| 6 | Kết quả bật (ngoài hiệu lực) | Tự chuyển → Hết hạn (BR11) |
| 7 | Bản ghi Nháp / Hết hạn | KHÔNG có switch, hiển thị `—` |
| 8 | Tự động hết hạn | Tạm ẩn + quá End Date → hệ thống tự chuyển Hết hạn |

**Source Quote:**
> "Cấu trúc 4 trạng thái hoạt động của Landing Page: … - Đang chạy: … Trên danh sách hiển thị trạng thái "Đang chạy" và có nút Toggle bật/tắt trạng thái hoạt động (đang bật). Khi tắt toggle → Hiện popup thông báo xác nhận → Chuyển trạng thái về Tạm ẩn và ẩn LDP khỏi website. … - Nháp: … LDP không hiển thị ngoài website và không có nút Toggle bật/tắt trên danh sách. … * Hành vi bật lại: Trên danh sách hiển thị Toggle ở trạng thái tắt. Khi người dùng bật lại toggle → Hiện popup thông báo xác nhận bật lại. Sau khi xác nhận: Nếu thời gian hiện tại nằm trong khoảng hiệu lực → Chuyển sang Đang chạy; nếu thời gian hiện tại nằm ngoài khoảng hiệu lực → Tự chuyển sang Hết hạn. * Tự động hết hạn: Trong trường hợp LDP đang ở trạng thái "Tạm ẩn" nhưng thời gian trôi qua nằm ngoài khoảng hiệu lực → Hệ thống tự động chuyển sang trạng thái Hết hạn"

**Source Location:** `DOC-v1.4-18 §III.1.b "Quy tắc nghiệp vụ (Business Rules)" · BR11`

**Scenarios liên quan:** SC-LDP-025, SC-LDP-026, SC-LDP-027, SC-LDP-028, SC-LDP-029, SC-LDP-030, SC-LDP-031, SC-LDP-032

##### Block: Nút Chỉnh sửa (trên dòng)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Nút icon "Sửa" | `aria-label="Sửa"`, cột Thao tác |
| 2 | Bản ghi KHÁC Nháp | Mở wizard **2 bước** (Thông tin trang → Nội dung sections), template bị khóa |
| 3 | Bản ghi Nháp | Mở wizard **đủ 3 bước**, cho phép đổi template |
| 4 | Không kích hoạt hành vi dòng | Click Sửa KHÔNG đồng thời mở Drawer chi tiết |

**Source Quote:**
> "| Sửa | Nhấn nút có aria-label "Sửa" trên một dòng | Đi tới màn hình chỉnh sửa Landing Page tương ứng. |"

**Source Location:** `DOC-v1.4-16 §10.3 "Thao tác và điều hướng" · bảng · dòng "Sửa"` · bổ sung `DOC-v1.4-20 · hàm openLdpEditor()`

**Scenarios liên quan:** SC-LDP-033, SC-LDP-034, SC-LDP-035

##### Block: Drawer chi tiết (click vào dòng)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Trigger | Click vào vùng bất kỳ của dòng (trừ cột Hiển thị & Thao tác) |
| 2 | Header drawer | Tiêu đề = Tên chiến dịch; phụ đề = `<Template> · <Mục tiêu>`; badge template + badge trạng thái |
| 3 | Nội dung | 6 dòng: Tên chiến dịch · URL · Mục tiêu · Thời gian hiệu lực · Lần sửa cuối · Trạng thái |
| 4 | Giá trị rỗng | Hiển thị `—` |
| 5 | Footer | Nút "Chỉnh sửa" → đóng drawer + mở màn chỉnh sửa |
| 6 | Đóng drawer | Đóng lại, danh sách giữ nguyên bộ lọc/trang hiện tại |

**Source Quote:**
> "h('tr', { key: r.id, className: 'fpt-row-hover', style: { … cursor: 'pointer' }, onClick: () => this.openLdpDetailDrawer(r) }, … this.detailRow('Tên chiến dịch', h('strong', null, r.name)), this.detailRow('URL', …), this.detailRow('Mục tiêu', r.goal), this.detailRow('Thời gian hiệu lực', r.startDate + ' – ' + r.endDate), this.detailRow('Lần sửa cuối', …), this.detailRow('Trạng thái', stBadge(r.status))"

**Source Location:** `DOC-v1.4-20 "FPT CMS Admin.dc.html" · renderLdpListView() + openLdpDetailDrawer() · dòng ~5091 và ~5139`

**Scenarios liên quan:** SC-LDP-036, SC-LDP-037, SC-LDP-038, SC-LDP-039, SC-LDP-040

##### Block: Xóa Landing Page

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Nút icon "Xóa" | `aria-label="Xóa"`, màu cảnh báo, cột Thao tác |
| 2 | Popup xác nhận | Tiêu đề "Xóa Landing Page?" |
| 3 | Nội dung popup | "Trang "<tên>" sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." |
| 4 | Nút Hủy | Đóng popup, KHÔNG xóa dữ liệu |
| 5 | Nút Xác nhận | Thực hiện xóa + toast thành công + danh sách cập nhật |

**Source Quote:**
> "| Tiêu đề | Xóa Landing Page? | | Nội dung với bản ghi mẫu | Trang "Khuyến mãi Internet Tháng 5" sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác. | | Nút Hủy | Đóng popup, không xóa dữ liệu. | | Nút Xác nhận | Xác nhận thực hiện xóa Landing Page. |"

**Source Location:** `DOC-v1.4-16 §10.4 "Popup xác nhận Xóa Landing Page" · bảng · Hình 10.2`

**Scenarios liên quan:** SC-LDP-041, SC-LDP-042, SC-LDP-043, SC-LDP-044

##### Block: Phân trang

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Text tổng | "Hiển thị `<từ>`–`<đến>` / `<tổng>` landing page" |
| 2 | Dropdown số dòng/trang | 4 giá trị: 5 / 10 / 20 / 50 — default 10 |
| 3 | Đổi số dòng/trang | Áp đúng số bản ghi tối đa + quay về trang 1 |
| 4 | Previous / Next | Vô hiệu hóa khi không có trang tương ứng (chỉ 1 trang → cả 2 disable) |
| 5 | Số trang | Click số trang → chuyển đúng trang |

**Source Quote:**
> "| 15 | Thông tin tổng | Hiển thị 1–4 / 4 landing page | Text | Cho biết phạm vi bản ghi đang hiển thị và tổng số bản ghi. | | 16 | Số dòng/trang | 10 / trang | Dropdown | Các lựa chọn: 5 / trang, 10 / trang, 20 / trang, 50 / trang. | | 17 | Phân trang | Previous, Page 1, Next | Pagination | Previous và Next bị vô hiệu hóa khi chỉ có một trang. |"

**Source Location:** `DOC-v1.4-16 §10.1 "Thành phần và trường trên màn hình" · bảng · STT 15–17`

**Scenarios liên quan:** SC-LDP-045, SC-LDP-046, SC-LDP-047, SC-LDP-048

---

#### Screen: Tạo LDP mới (Wizard 3 bước)

##### Block: Bước 1 — Chọn Template

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Stepper 3 bước | 1 Chọn Template → 2 Thông tin trang → 3 Nội dung sections |
| 2 | Thẻ "Trang tùy chỉnh mới" | Khối riêng trên cùng, badge "MỚI", 3 bước hướng dẫn, nút "Bắt đầu" |
| 3 | Ô tìm nhanh template | Lọc theo tên HOẶC mô tả template |
| 4 | Thẻ template (5 mẫu) | Ảnh preview · tên · "<n> sections · <mô tả>" · danh sách 5 section đầu · nút "Chọn template này" |
| 5 | Chọn template | Click thẻ HOẶC nút → chuyển thẳng Bước 2; thẻ đã chọn có dấu ✓ + viền nhấn |
| 6 | Nút Hủy | Về màn danh sách |

**Source Quote:**
> "Bước 4: Người dùng chọn 1 trong các template có sẵn hoặc "Bắt đầu tạo" 1 LDP mới dựa vào các component dùng chung"

**Source Location:** `DOC-v1.4-18 §III.1.a "Workflow & Diễn giải các bước thực hiện" · Bước 4`

**Scenarios liên quan:** SC-LDP-049, SC-LDP-050, SC-LDP-051, SC-LDP-052, SC-LDP-053, SC-LDP-054, SC-LDP-055, SC-LDP-056, SC-LDP-057, SC-LDP-058, SC-LDP-059, SC-LDP-060

##### Block: Bước 2 — Thông tin trang (hiển thị & điều hướng)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | URL Slug | **Bắt buộc**. Level 1 = Select danh mục có sẵn; Level 2 = nhập tay; có dòng "Xem trước: fpt.vn/…" |
| 2 | Tên chiến dịch | **Bắt buộc**, Text |
| 3 | Mục tiêu trang | **Bắt buộc**, Text (VD Lead Gen, Bán gói cước, Branding) |
| 4 | Thời gian hiệu lực | Optional, Date Range (Ngày bắt đầu – Ngày kết thúc) |
| 5 | Redirect khi hết hạn | Optional, Text (URL), default `/` (trang chủ) |
| 6 | Màu nền toàn trang | Optional, Color picker + mã HEX, default `#ffffff`, có nút "Khôi phục mặc định" |
| 7 | Meta Title | Optional, Text, giới hạn 60 ký tự |
| 8 | OG Image | Optional, URL + nút Upload (JPEG/PNG/WEBP ≤ 2MB, gợi ý 1200×630px) |
| 9 | Meta Description | Optional, Textarea, giới hạn 150–160 ký tự |
| 10 | SEO Snippet Mockup | Đồng bộ **thời gian thực** theo URL Slug / Meta Title / Meta Description (BR03) |
| 11 | Nút điều hướng | "Quay lại Template" · "Hủy" · "Tiếp theo: Nội dung" |

**Source Quote:**
> "| 1 | Tên chiến dịch | Y | Text | Tên của chiến dịch Landing Page để quản lý nội bộ. | | 2 | URL Slug(Subpath Prefix) | Y | Select | Chọn nhóm đường dẫn cấp 2 tứ danh mục có sẵn trên Dropdown (ví dụ: khuyen-mai, landing). | | 3 | URL Slug (level 3) | Y | Text | Nhập tay phần đường dẫn chi tiết cấp 3 của Landing Page | | 4 | Mục tiêu trang | Y | Text | … | | 5 | Thời gian hiệu lực | N | Date Range | … | | 6 | Redirect khi hết hạn | N | Text (URL) | … | | 7 | Màu nền toàn trang | N | Text (Hex) / Color Picker | … | | 8 | Meta Title | N | Text | … (giới hạn 60 kí tự). | | 9 | OG Image | N | Text (URL) / File | … | | 10 | Meta Description | N | Textarea | … (giới hạn 150-160 kí tự). |"

**Source Location:** `DOC-v1.4-18 §III.1.c "Bảng mô tả trường thông tin (Screen Description)" · bảng · STT 1–10`

**Scenarios liên quan:** SC-LDP-061, SC-LDP-062, SC-LDP-063, SC-LDP-064, SC-LDP-065, SC-LDP-066, SC-LDP-067, SC-LDP-068, SC-LDP-069, SC-LDP-070

##### Block: Bước 2 — Validate từng trường

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Tên chiến dịch | Bắt buộc · maxlength 255 (rule mặc định C-CMS-014) |
| 2 | Mục tiêu trang | Bắt buộc · maxlength 255 |
| 3 | URL Slug Level 1 / Level 2 | Bắt buộc cả 2 · maxlength 255 · tự chuẩn hóa ký tự `/` dư thừa (BR01) |
| 4 | Unique URL Check | URL trùng → **chặn lưu + báo lỗi** (C-CMS-006) |
| 5 | Thời gian hiệu lực | End Date ≥ Start Date (BR02) · 4 case tổ hợp trống/điền |
| 6 | Redirect khi hết hạn | Định dạng URL hợp lệ; để trống → mặc định `/` |
| 7 | Màu nền toàn trang | Mã HEX hợp lệ; để trống → `#FFFFFF` (BR07) |
| 8 | Meta Title | Chặn nhập vượt 60 ký tự (validate cứng — C-CMS-008) |
| 9 | Meta Description | Chặn nhập vượt 160 ký tự (validate cứng — C-CMS-008) |
| 10 | OG Image | JPEG/PNG/WEBP · tối đa 2MB (BR05) |
| 11 | Bảo mật input | Chuỗi HTML/script phải được escape, không thực thi |

**Source Quote:**
> "Cấu trúc và tính duy nhất của URL Route LDP:- Landing Page hỗ trợ cấu trúc URL 1 cấp hoặc 2,3 cấp sau tên miền fpt.vn/ bằng cách cho phép nhập tay tự do level 3… - Khi lưu, hệ thống tự động chuẩn hóa đường dẫn (loại bỏ ký tự / dư thừa).- Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu." + "Quản lý Trạng thái Hiệu lực (Validity & Expiration):- Ngày kết thúc (End Date) phải lớn hơn hoặc bằng ngày bắt đầu (Start Date)." + "Tải ảnh chia sẻ OG Image: "Upload" để tải lên tệp ảnh định dạng (JPEG, PNG, WEBP), dung lượng tối đa 2MB."

**Source Location:** `DOC-v1.4-18 §III.1.b · BR01 + BR02 + BR05` · bổ sung chat BA (C-CMS-006/008/014)

**Scenarios liên quan:** SC-LDP-071, SC-LDP-072, SC-LDP-073, SC-LDP-074, SC-LDP-075, SC-LDP-076, SC-LDP-077, SC-LDP-078, SC-LDP-079, SC-LDP-080, SC-LDP-081, SC-LDP-082, SC-LDP-083, SC-LDP-084, SC-LDP-085, SC-LDP-086, SC-LDP-087, SC-LDP-088, SC-LDP-089, SC-LDP-090

##### Block: Bước 3 — Trang tùy chỉnh (Custom Builder)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Bố cục | 2 pane: trái = "Thư viện Sections", phải = "Cấu trúc LDP" |
| 2 | Ô tìm section trong thư viện | Lọc theo tên / mô tả / loại section |
| 3 | Thêm section | Nhấn nút `+` trên item HOẶC kéo-thả item vào canvas |
| 4 | Cho phép trùng | Được phép thêm cùng 1 section nhiều lần (BR "cho tạo trùng các section"), item thư viện hiện badge `x<n>` |
| 5 | Canvas rỗng | Empty state "Chưa có section nào" + hướng dẫn kéo/nhấn + |
| 6 | Đánh số thứ tự | Tự đánh lại `01, 02, …` theo vị trí hiện tại |
| 7 | Badge đếm | "`<n>` sections đã chọn" cập nhật realtime |
| 8 | Kéo sắp xếp | Kéo-thả đổi thứ tự section trong canvas |
| 9 | Toggle Hiển thị | Bật/tắt từng section (cần Lưu/Hoàn thành mới áp dụng — C-CMS-028) |
| 10 | Nút Sửa | Mở màn "Sửa nội dung section" đúng section đang chọn |
| 11 | Nút Xóa | Gỡ section khỏi canvas (chỉ có ở Trang tùy chỉnh) |
| 12 | Drop zone cuối | "+ Kéo section vào đây để thêm vào cuối" |
| 13 | Cấu hình Popup Form | Khối riêng cuối canvas, nút "Cấu hình Popup" |

**Source Quote:**
> "Trường hợp 1: Bắt đầu tạo 1 LDP dựa vào các component dùng chung Bước 6.1: List component ở góc trái nhấn "+" hoặc kéo thả vào khung bên phải để hình thành 1 section mới Bước 6.2: Sắp xếp thứ tự các component hoặc chỉnh sửa/xóa component Bước 6.3: Sau khi chỉnh sửa hoàn tất nhấn "Lưu nháp" (lưu lại mà chưa pusblish ở trạng thái Draft) hoặc "Hoàn thành" (pushlish LDP) Lưu ý: cho tạo trùng các section"

**Source Location:** `DOC-v1.4-18 §III.1.a "Workflow & Diễn giải các bước thực hiện" · Trường hợp 1 · Bước 6.1–6.3`

**Scenarios liên quan:** SC-LDP-091, SC-LDP-092, SC-LDP-093, SC-LDP-094, SC-LDP-095, SC-LDP-096, SC-LDP-097, SC-LDP-098, SC-LDP-099, SC-LDP-100, SC-LDP-101, SC-LDP-102, SC-LDP-103, SC-LDP-104, SC-LDP-105, SC-LDP-106, SC-LDP-107, SC-LDP-108

##### Block: Bước 3 — Template có sẵn (hành vi chung 5 template)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Header | "Template: `<tên template>` (`<n>` sections)" |
| 2 | Hướng dẫn | "Nhấn ✏ Sửa nội dung để chỉnh text/ảnh/link từng section. Toggle hiển thị để bật/tắt section trên trang." |
| 3 | Danh sách section | Cố định theo template, đúng thứ tự STT của PRD |
| 4 | KHÔNG có nút Xóa | Section của template không xóa được (khác Trang tùy chỉnh) |
| 5 | Toggle Hiển thị | Bật/tắt từng section, cần Lưu/Hoàn thành mới áp dụng |
| 6 | Kéo sắp xếp | Đổi thứ tự section trong template |
| 7 | Nút "Đổi template" | Chỉ hiện khi template chưa bị khóa → quay lại Bước 1 |
| 8 | Cấu hình Popup Form | Khối riêng cuối trang |
| 9 | Custom HTML | Nếu loại = Custom HTML: textarea mã HTML + nút "Import HTML" / "Format HTML" |

**Source Quote:**
> "Trường hợp 2: Chọn các template có sẵn Bước 7.1: Người dùng nhấn tiếp tục và tự điều chỉnh thông tin section (sắp xếp vị trí, chỉnh sửa nội dung trong section). Bước 7.2: Người dùng nhấn nút "Hoàn thành"."

**Source Location:** `DOC-v1.4-18 §III.1.a · Trường hợp 2 · Bước 7.1–7.2`

**Scenarios liên quan:** SC-LDP-109, SC-LDP-110, SC-LDP-111, SC-LDP-112, SC-LDP-113, SC-LDP-114, SC-LDP-115, SC-LDP-116, SC-LDP-117, SC-LDP-118

##### Block: Template 1 — LDP Camera AI (8 sections)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Cấu trúc | Đúng 8 section, đúng thứ tự STT 1–8 |
| 2 | S1 `banner-cam-hero` | Ảnh nền 1920×800 + Mobile 768×800, URL ảnh, CTA chính/phụ (text+URL), bật/tắt 2 nút, Tên section |
| 3 | S2 `info-usp` | 4 công nghệ nổi bật (Tiêu đề, Mô tả ngắn, ảnh/icon), Màu nền, Ảnh bg, Tên section |
| 4 | S3 `detail-cam` | 2 dòng sản phẩm (Trong nhà & Ngoài trời) × 11 field mỗi dòng |
| 5 | S4 `combo-cam` | Combo đồng bộ PDH (≤100), Tên combo disable, thêm/xóa combo, checkbox Hiển thị/Ẩn |
| 6 | S5 `app-cam` | Tiêu đề H1, ảnh bg desktop&mobile, Link App Store, Link Google Play, danh sách tính năng |
| 7 | S6 `awards-cam` | Tối đa 10 giải, mỗi giải 4 field, thêm/xóa |
| 8 | S7 `faq-cam` | Câu hỏi đồng bộ từ kho FAQ chung (≤20), upload ảnh banner + Link URL |
| 9 | S8 `sticky-cam` | Ảnh nền banner cuối trang + Link URL (bắt buộc) + Tên section |

**Source Quote:**
> "### 1. Template: LDP Camera AI (8 Sections) Mục tiêu: Giới thiệu và thúc đẩy đăng ký/chọn mua thiết bị FPT Camera AI cùng các gói lưu trữ Cloud đi kèm."

**Source Location:** `DOC-v1.4-18 §VI.B.1 "Template: LDP Camera AI (8 Sections)" · bảng STT 1–8`

**Scenarios liên quan:** SC-LDP-119, SC-LDP-120, SC-LDP-121, SC-LDP-122, SC-LDP-123, SC-LDP-124, SC-LDP-125, SC-LDP-126, SC-LDP-127

##### Block: Template 2 — LDP Campaign Wi-Fi 7 (10 sections)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Cấu trúc | Đúng 10 section (tiêu đề PRD ghi "9 Sections" là phần bị lag — C-CMS-017 RESOLVED) |
| 2 | S1 `banner-cam-hero` | Hero 1920×800 + Countdown **Case 1** (dính chân Hero) |
| 3 | S2 `timer-camp-countdown` | Countdown **Case 2** độc lập, mặc định TẮT |
| 4 | S3 `info-camp-usp` | 4 đặc tính vượt trội |
| 5 | S4 `products-inet` | Gói cước đồng bộ PDH + Bật/tắt location |
| 6 | S5 `compare-camp` | Bảng so sánh Wi-Fi 7/6E/6/5 + nút bật fullscreen |
| 7 | S6 `info-compare` | 6 đặc tính + CTA (section MỚI theo DOC-v1.4-18) |
| 8 | S7 `targets-camp` | 4 card đối tượng + CTA chính |
| 9 | S8 `reviews-lead` | Danh sách video (thumbnail + URL), KHÔNG còn field "Tiêu đề video" (C-CMS-031) |
| 10 | S9 `sticky-cam` | Banner cuối trang + Link URL |
| 11 | S10 `faq-cam` | FAQ đồng bộ kho chung |
| 12 | Popup Form | `camp-form` — Headline, Subheadline, Submit text, Redirect URL |

**Source Quote:**
> "| 6 | Info - Công nghệ nổi bật | info-compare | - Tiêu đề H1- Cấu hình 6 đặc tính: Tiêu đề, Mô tả ngắn- CTA — Text - CTA — URL- Màu nền, Ảnh bg.- Tên section |"

**Source Location:** `DOC-v1.4-18 §VI.B.2 "Template: LDP Campaign Wi-Fi 7" · bảng STT 1–10 (dòng STT6 = section mới)`

**Scenarios liên quan:** SC-LDP-128, SC-LDP-129, SC-LDP-130, SC-LDP-131, SC-LDP-132, SC-LDP-133, SC-LDP-134, SC-LDP-135, SC-LDP-136, SC-LDP-137, SC-LDP-138

##### Block: Template 3 — LDP Internet (11 sections)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Cấu trúc | Đúng 11 section (tiêu đề PRD ghi "10 Sections" là phần bị lag — C-CMS-017 RESOLVED) |
| 2 | S1 `banner-cam-hero` | Hero 1920×600 + Countdown Case 1 |
| 3 | S2 `timer-camp-countdown` | Countdown Case 2 độc lập |
| 4 | S3 `info-usp` | Tiêu đề H1 + Từ khóa highlight + 4 chỉ số + Bật/tắt location |
| 5 | S4 `products-inet` | Tab (Tên tab, checkbox Mặc định, thêm/xóa tab) + gói cước + Bật/tắt location |
| 6 | S5 `playbox-inet` | Ảnh Play Box desktop&mobile, 4 tính năng, CTA Đăng ký + CTA Tư vấn |
| 7 | S6 `products-sa` | Card gói SA (không có Download/Upload/Icon tốc độ) — section MỚI theo DOC-v1.4-18 |
| 8 | S7 `reviews-lead` | Danh sách video |
| 9 | S8 `procedure-lead` | Các bước thủ tục + nút chính/phụ |
| 10 | S9 `promo-inet` | Slider khuyến mãi (≤12) |
| 11 | S10 `faq-cam` | FAQ |
| 12 | S11 `sticky-cam` | Banner cuối trang |
| 13 | Popup Form | `inet-popup-form` — có checkbox "Hiển thị Chọn dịch vụ" + danh sách dịch vụ đính kèm |

**Source Quote:**
> "| 6 | Khối Card gói cước tiêu chuẩn (SA) | products-sa | Khối card gói cước hiển thị được lấy data từ PDH (giới hạn 100 gói), - Tiêu đề H1- Mô tả phụ- Danh sách gói cước trong mỗi gói gồm: Ảnh banner gói (destop&mobile), Tên gói, (trường này không cho chỉnh sửa disable)Giá (VNĐ/tháng), Tính năng (textarea), CTA phụ (text/URL), CTA chính (text/URL), Hỗ trợ thêm/xóa gói…"

**Source Location:** `DOC-v1.4-18 §VI.B.3 "Template: LDP Internet" · bảng STT 1–11 (dòng STT6 = section mới)`

**Scenarios liên quan:** SC-LDP-139, SC-LDP-140, SC-LDP-141, SC-LDP-142, SC-LDP-143, SC-LDP-144, SC-LDP-145, SC-LDP-146, SC-LDP-147, SC-LDP-148, SC-LDP-149, SC-LDP-150

##### Block: Template 4 — LDP SA - FPT Play (9 sections)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Cấu trúc | Đúng 9 section, đúng thứ tự STT 1–9 |
| 2 | S1 `banner-cam-hero` | Hero fullscreen 1920×1080 + Countdown Case 1 |
| 3 | S2 `timer-camp-countdown` | Countdown Case 2 |
| 4 | S3 `experience-sa` | Tiêu đề, mô tả phụ, ảnh minh họa, 4 đặc điểm |
| 5 | S4 `categories-sa` | Tab danh mục + danh sách phim (Tên/Poster/URL), thêm/xóa phim & tab |
| 6 | S5 `pricing-sa` | Tiêu chí so sánh (dropdown Text / Yes-No) + gói (kéo thả thứ tự) + Ảnh + checkbox Hiển thị |
| 7 | S6 `sports-sa` | Danh sách giải đấu (Tên/Logo/URL/quyền lợi) |
| 8 | S7 `commentators-sa` | Danh sách BLV (Tên/Ảnh/Vai trò) |
| 9 | S8 `faq-cam` | FAQ |
| 10 | S9 `sticky-cam` | Banner cuối trang |
| 11 | Popup Form | `sa-popup-form` — Headline, Subheadline, Submit text, Redirect URL |

**Source Quote:**
> "| 5 | Products - Bảng giá gói cước | pricing-sa | - Tiêu đề H1 - Mô tả phụ - Danh sách Quản lý tiêu chí so sánh có thể thêm/xóa và cho chọn dropdown:-> Text: cho phép nhập text-> Yes/No: cho phép dòng tính năng đó có dấu tích hoặc dấu x (có: Tích, không: X) - Danh sách gói cước (Basic, Premium, VIP, có kéo thả sắp xếp vị trí)… - Giá trị tương ứng theo từng tiêu chí so sánh (data động load từ danh sách tiêu chí ở trên, khi ở trên xóa thì bên dưới thông tin gói cước cũng xóa)…"

**Source Location:** `DOC-v1.4-18 §VI.B.4 "Template: LDP SA - FPT Play (9 Sections)" · bảng STT 1–9`

**Scenarios liên quan:** SC-LDP-151, SC-LDP-152, SC-LDP-153, SC-LDP-154, SC-LDP-155, SC-LDP-156, SC-LDP-157, SC-LDP-158, SC-LDP-159, SC-LDP-160

##### Block: Template 5 — LDP Thu Lead (11 sections)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Cấu trúc | Đúng 11 section, đúng thứ tự STT 1–11 |
| 2 | S1 `banner-cam-hero` | Hero 1920×1080 + Mobile 768×1024, 2 nút CTA fix cuối màn hình, bật/tắt được |
| 3 | S2 `runner-lead-proof` | Danh sách KH ảo (Tên/Khu vực/Nội dung) + tốc độ chạy |
| 4 | S3 `pricing-lead` | Tab + gói cước + Bật/tắt location; 1 tab → ẩn thanh tab ngoài UI |
| 5 | S4 `compare-lead` | Bảng so sánh **cố định 6 cột**, không thêm cột; nút mở modal |
| 6 | S5 `info-usp` | 6 mục Lợi ích nổi bật |
| 7 | S6 `procedure-lead` | 3 bước mặc định + nút chính/phụ |
| 8 | S7 `reviews-lead` | Danh sách video |
| 9 | S8 `feedback-lead` | Slider đánh giá (Avatar, Tên, Khu vực, Tiêu đề, Rating 1–5, Nội dung) |
| 10 | S9 `promo-lead` | Top header khuyến mãi (Nội dung, Icon, CTA) |
| 11 | S10 `faq-cam` | FAQ |
| 12 | S11 `sticky-cam` | Banner cuối trang |

**Source Quote:**
> "| 4 | Compare - So sánh | compare-lead | … Lưu ý:- Cố định 6 cột (không thêm cột)- Cho chỉnh sửa text cột/hàng- Cac cột đặc biệt sẽ set theo màu cố định như trên figma- Khi bấm vào nút "Bảng so sánh gói cước" sẽ hiển thị modal |"

**Source Location:** `DOC-v1.4-18 §VI.B.5 "Template: LDP Thu Lead (11 Sections)" · bảng STT 1–11`

**Scenarios liên quan:** SC-LDP-161, SC-LDP-162, SC-LDP-163, SC-LDP-164, SC-LDP-165, SC-LDP-166, SC-LDP-167, SC-LDP-168, SC-LDP-169, SC-LDP-170, SC-LDP-171, SC-LDP-172

##### Block: Màn "Sửa nội dung section" — khung chung

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Header | Tiêu đề "Sửa nội dung section" + phụ đề "`<Template>` · `<Loại section>`" |
| 2 | Field "Tên section" | Có ở MỌI section; placeholder = tên mặc định; đổi tên → cập nhật nhãn ngoài danh sách (BR10) |
| 3 | Toggle "Vị trí" | CHỈ có ở section họ "Danh sách gói Internet" (4 vị trí); pristine default = TẮT (C-CMS-033) |
| 4 | Nhóm "Nền section" | Màu nền + Ảnh nền riêng cho từng section (khác BR07 màu nền toàn trang) |
| 5 | Ô nhập liệu | Dùng text editor, cho tùy biến màu/cỡ chữ (BR9); Rich Text KHÔNG giới hạn ký tự (BR04) |
| 6 | Media picker | 2 tab: "Thư viện media" / "Tải lên" |
| 7 | Nút "Lưu section" | Lưu phạm vi section + toast xác nhận + quay lại danh sách section |
| 8 | Nút "Hủy" / "Quay lại" | Thoát không lưu thay đổi |

**Source Quote:**
> "| Lưu section | Màn hình sửa section có nút "Lưu section" và "Hủy". Nội dung thay đổi được lưu ở phạm vi section. |" + "BR10 | Tên section sẽ được điều chỉnh trực tiếp trong từng section." + "BR9 | Các ô nhập liệu đều sử dụng text editor để có thể tùy biến chỉnh sửa màu sắc, cỡ chữ,... của văn bản"

**Source Location:** `DOC-v1.4-16 §5 "Thông báo và hành vi quan sát được" · bảng` + `DOC-v1.4-18 §III.1.b · BR9, BR10`

**Scenarios liên quan:** SC-LDP-173, SC-LDP-174, SC-LDP-175, SC-LDP-176, SC-LDP-177, SC-LDP-178, SC-LDP-179, SC-LDP-180, SC-LDP-181, SC-LDP-182

##### Block: Màn "Sửa nội dung section" — hành vi đặc thù theo loại

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Hero Banner | Ảnh Desktop + Ảnh Mobile riêng; chỉ upload Desktop vẫn tự responsive (BR06); bật/tắt độc lập 2 nút CTA |
| 2 | Countdown Case 1 | Checkbox bật, dính chân Hero, đủ 7 field |
| 3 | Countdown Case 2 | Section độc lập, **mặc định tắt**; có thể bật đồng thời cả 2 countdown |
| 4 | Products (PDH) | Đồng bộ từ PDH, giới hạn 100 gói, KHÔNG cho thêm gói trống thủ công; "Tên gói" disable |
| 5 | Tab trong Products | Tên tab sửa được, checkbox Mặc định, thêm/xóa tab; ≥2 tab mới hiện thanh tab ngoài web, 1 tab → ẩn |
| 6 | Combo camera | Đồng bộ PDH, thêm/xóa combo, checkbox Hiển thị/Ẩn, "Tên combo" disable |
| 7 | FAQ | Chọn câu hỏi từ kho FAQ chung theo Dropdown danh mục (≤20 câu), chỉ thêm/bớt, không nhập text |
| 8 | Video | Tối đa 10 video, thêm/xóa, scroll ngang |
| 9 | Feedback | Tối đa 10 đánh giá, Rating 1–5 sao |
| 10 | Awards | Tối đa 10 giải, thêm/xóa |
| 11 | Compare (Wi-Fi 7) | Bảng tiêu chí; nút "FPT Wi-Fi 7 Vượt trội như thế nào?" bật fullscreen (C-CMS-023) |
| 12 | pricing-sa | Tiêu chí Text/Yes-No; xóa tiêu chí ở trên → xóa data tương ứng ở gói dưới; kéo thả thứ tự gói |
| 13 | Promo slider | Tối đa 12 banner |

**Source Quote:**
> "Khối card gói cước hiển thị được lấy data từ PDH (giới hạn 100 gói)… - Tên gói, (trường này không cho chỉnh sửa disable)… Lưu ý:- Khi từ 2 tab trở lên mới hiển thị cả 2 tab trên web, còn 1 tab thì sẽ không hiển thị lên web chỉ hiển thị các gói" + "Khối Accordion câu hỏi thường gặp (FAQ) | faq-cam | Khối câu hỏi thường gặp dạng đóng/mở (tối đa 20 câu)… liên kết trực tiếp theo ID từ kho FAQ chung của hệ thống (không nhập text trực tiếp ngoài CMS)"

**Source Location:** `DOC-v1.4-18 §VI.A "Thư viện Khối Component Tái sử dụng" · bảng STT 3, 4, 6, 8, 9, 10, 14, 16`

**Scenarios liên quan:** SC-LDP-183, SC-LDP-184, SC-LDP-185, SC-LDP-186, SC-LDP-187, SC-LDP-188, SC-LDP-189, SC-LDP-190, SC-LDP-191, SC-LDP-192, SC-LDP-193, SC-LDP-194, SC-LDP-195, SC-LDP-196, SC-LDP-197, SC-LDP-198, SC-LDP-199, SC-LDP-200

##### Block: Màn "Sửa nội dung section" — validate trường

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Field text thường trong section | maxlength 255 (rule mặc định C-CMS-014) |
| 2 | Field Rich Text Editor | KHÔNG giới hạn ký tự (BR04) — không được áp nhầm 255 |
| 3 | Upload ảnh | Đúng định dạng ảnh cho phép; file sai định dạng → chặn |
| 4 | Upload ảnh | Vượt dung lượng tối đa → chặn + báo lỗi |
| 5 | Field URL (CTA/banner/video) | URL không hợp lệ hoặc `javascript:` → chặn |
| 6 | Field bắt buộc trong section | VD "Link URL banner*" (Sticky) bỏ trống → chặn lưu section |
| 7 | Field số (Giá, Thứ tự, Rating) | Ký tự chữ / số âm → chặn hoặc chuẩn hóa |
| 8 | Bảo mật input | Chuỗi `<script>` / HTML trong field section phải được escape khi lưu và khi render |

**Source Quote:**
> "Trình soạn thảo editor:- Trình soạn thảo văn bản (Text Editor): Đối với các trường sử dụng Trình soạn thảo văn bản Rich Text (Rich Text Editor / WYSIWYG) để soạn thảo văn bản định dạng (như tiêu đề, tên section,...), hệ thống sẽ không áp dụng giới hạn số lượng ký tự nhập vào để đảm bảo tính linh hoạt khi cấu hình.."

**Source Location:** `DOC-v1.4-18 §III.1.b · BR04` · bổ sung rule maxlength toàn cục (C-CMS-014, BA chat 2026-07-31)

**Scenarios liên quan:** SC-LDP-201, SC-LDP-202, SC-LDP-203, SC-LDP-204, SC-LDP-205, SC-LDP-206, SC-LDP-207, SC-LDP-208

##### Block: Lưu nháp / Hoàn thành (xuất bản)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Nút "Lưu nháp" | Lưu ở trạng thái Nháp, chưa publish; về danh sách + thông báo "Đã lưu nháp" |
| 2 | Nút "Hoàn thành" | Publish LDP; hệ thống tạo route độc lập + lưu chiến dịch |
| 3 | Trạng thái sau Hoàn thành | Trong hiệu lực → Đang chạy; chưa đến Start Date → Tạm ẩn; quá End Date → Hết hạn |
| 4 | Chặn khi thiếu dữ liệu | Thiếu field bắt buộc → chặn Hoàn thành + chỉ rõ field lỗi |
| 5 | LDP Nháp | Không hiển thị ngoài website, không có toggle trên danh sách |
| 6 | Redirect khi hết hạn | Quá End Date → 301 redirect về URL đã cấu hình (mặc định `/`) |

**Source Quote:**
> "Bước 8: Hệ thống ghi nhận, tạo đường dẫn route độc lập và lưu trữ thông tin chiến dịch." + "Xử lý khi Hết hạn: Khi thời gian hiện tại vượt quá ngày kết thúc (End Date), hệ thống tự động chuyển hướng (301 Redirect) về đường dẫn đã được cấu hình tại trường "Redirect khi hết hạn" (mặc định là trang chủ / nếu để trống)."

**Source Location:** `DOC-v1.4-18 §III.1.a · Bước 8` + `§III.1.b · BR02`

**Scenarios liên quan:** SC-LDP-209, SC-LDP-210, SC-LDP-211, SC-LDP-212, SC-LDP-213, SC-LDP-214, SC-LDP-215, SC-LDP-216

---

#### Screen: Chỉnh sửa Landing Page (2 bước)

##### Block: Vào màn chỉnh sửa & khóa template

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Stepper | Chỉ 2 bước: "Thông tin trang" → "Nội dung sections" (không có bước Chọn Template) |
| 2 | Điều kiện khóa template | Bản ghi KHÁC Nháp (Đang chạy / Tạm ẩn / Hết hạn) → khóa |
| 3 | Bản ghi Nháp | Vẫn đủ 3 bước, được đổi template |
| 4 | Nút "Đổi template" | Bị ẩn khi template đã khóa |
| 5 | Điều hướng lùi | Ở bước Nội dung có nút "Quay lại Thông tin" |

**Source Quote:**
> "openLdpEditor(r) { const effStatus = …; const lockTpl = effStatus !== 'draft'; this.setState({ ldpView: 'form', ldpStep: lockTpl ? 2 : 1, ldpEditRow: r, ldpTpl: r.tplId, ldpForm2: {}, ldpLockTemplate: lockTpl }); }"

**Source Location:** `DOC-v1.4-20 "FPT CMS Admin.dc.html" · openLdpEditor() · dòng ~5134`

**Scenarios liên quan:** SC-LDP-217, SC-LDP-218, SC-LDP-219, SC-LDP-220

##### Block: Load dữ liệu bản ghi cũ

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Bước Thông tin trang | Prefill đúng toàn bộ 10 field đã lưu (URL slug, tên, mục tiêu, hiệu lực, redirect, màu nền, SEO) |
| 2 | Bước Nội dung sections | Giữ đúng danh sách section, thứ tự đã sắp xếp, trạng thái toggle Hiển thị |
| 3 | Nội dung từng section | Mở "Sửa nội dung section" → prefill đúng giá trị đã lưu (kể cả Tên section đã đổi) |

**Source Quote:**
> "Bước 2: Người dùng nhấn nút "+ Tạo LDP mới" hoặc chọn "Sửa" một chiến dịch LDP trên danh sách."

**Source Location:** `DOC-v1.4-18 §III.1.a "Workflow & Diễn giải các bước thực hiện" · Bước 2`

**Scenarios liên quan:** SC-LDP-221, SC-LDP-222, SC-LDP-223

##### Block: Sửa & lưu (case đặc thù của chỉnh sửa)

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Cập nhật "Lần sửa cuối" | Sau khi lưu → cột Lần sửa cuối đổi ngày + tên người sửa hiện tại |
| 2 | Giữ nguyên trạng thái | LDP Đang chạy sửa xong vẫn Đang chạy (không tự về Nháp) |
| 3 | Unique URL self-exclusion | Giữ nguyên URL của chính bản ghi → KHÔNG báo trùng |
| 4 | Đổi URL sang giá trị đã tồn tại | Chặn lưu + báo lỗi (BR01) |
| 5 | Đổi URL của LDP đã publish | Hành vi với URL cũ (redirect hay 404) — **C-CMS-021 OPEN**, ghi nhận khi test |
| 6 | Sửa thời gian hiệu lực | Trạng thái tự tính lại theo 4 case của BR02 |

**Source Quote:**
> "Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu."

**Source Location:** `DOC-v1.4-18 §III.1.b · BR01`

**Scenarios liên quan:** SC-LDP-224, SC-LDP-225, SC-LDP-226, SC-LDP-227, SC-LDP-228, SC-LDP-229

##### Block: Chuyển Nháp → Đang chạy & thoát không lưu

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Nháp + "Hoàn thành" | Chuyển trạng thái Nháp → Đang chạy (C-CMS-007) |
| 2 | Nháp + "Lưu nháp" | Vẫn giữ trạng thái Nháp |
| 3 | Hủy giữa chừng | Thoát không lưu → thay đổi không được ghi nhận |

**Source Quote:**
> "Bước 6.3: Sau khi chỉnh sửa hoàn tất nhấn "Lưu nháp" (lưu lại mà chưa pusblish ở trạng thái Draft) hoặc "Hoàn thành" (pushlish LDP)"

**Source Location:** `DOC-v1.4-18 §III.1.a · Bước 6.3` · bổ sung chat BA (C-CMS-007)

**Scenarios liên quan:** SC-LDP-230, SC-LDP-231, SC-LDP-232

---

## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### CMS_LDP

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-LDP-001 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-16 | Đã đăng nhập CMS, có quyền Xem module LDP | Chọn menu "Landing Page (LDP)" | Màn danh sách hiển thị tiêu đề "Landing Page (LDP)" và bảng đủ 8 cột đúng thứ tự: Tên Trang (Campaign) · Template · URL · Thời gian hiệu lực · Lần sửa cuối · Trạng thái · Hiển thị · Thao tác | P1 | UI | NEW |
| SC-LDP-002 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-16 | Danh sách có ≥1 bản ghi | Quan sát cột "Tên Trang (Campaign)" | Mỗi dòng hiển thị 2 dòng: tên chiến dịch (in đậm) ở trên và Mục tiêu trang (chữ nhỏ, màu phụ) ở dưới, đúng dữ liệu đã lưu | P2 | UI | NEW |
| SC-LDP-003 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-16 | Danh sách có bản ghi thuộc nhiều template khác nhau | Quan sát cột "Template" | Mỗi dòng hiển thị badge tên template đúng loại của bản ghi (LDP Internet / LDP SA / LDP Camera AI / LDP Campaign Wi-Fi 7 / LDP Thu Lead / Custom HTML), mỗi loại có màu nhận diện riêng | P2 | UI | NEW |
| SC-LDP-004 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-16 | Danh sách có ≥1 bản ghi | Quan sát cột "URL" | Hiển thị đúng slug/đường dẫn đã cấu hình của LDP (VD /km-internet-t5), định dạng monospace, dễ phân biệt với text thường | P2 | UI | NEW |
| SC-LDP-005 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-16 | Bản ghi có cấu hình Thời gian hiệu lực | Quan sát cột "Thời gian hiệu lực" | Hiển thị đúng định dạng "ngày bắt đầu – ngày kết thúc" (VD 01/05/26 – 31/05/26) khớp dữ liệu đã lưu | P2 | UI | NEW |
| SC-LDP-006 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-16 | Bản ghi đã từng được chỉnh sửa | Quan sát cột "Lần sửa cuối" | Hiển thị 2 dòng: ngày sửa gần nhất và "— <tên người sửa>", khớp lần chỉnh sửa cuối cùng | P2 | UI | NEW |
| SC-LDP-007 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-18 | Danh sách có bản ghi ở cả 4 trạng thái | Quan sát cột "Trạng thái" | Mỗi dòng hiển thị đúng 1 trong 4 badge trạng thái: Đang chạy / Tạm ẩn / Hết hạn / Nháp, đúng trạng thái thực tế của bản ghi | P1 | Functional | NEW |
| SC-LDP-008 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-16 | Danh sách có bản ghi Đang chạy, Tạm ẩn, Hết hạn, Nháp | Quan sát cột "Hiển thị" | Bản ghi Đang chạy/Tạm ẩn có switch bật/tắt; bản ghi Hết hạn và Nháp hiển thị ký hiệu "—" (không có switch) | P1 | Functional | NEW |
| SC-LDP-009 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-16 | Danh sách có ≥1 bản ghi | Quan sát cột "Thao tác" | Mỗi dòng có đúng 2 nút icon: Sửa và Xóa (không có Xem trước/Nhân bản/Xuất bản) | P2 | UI | NEW |
| SC-LDP-010 | Danh sách LDP | Danh sách Landing Page (LDP) | Bảng danh sách & UI | REQ-LDP-001 | DOC-v1.4-20 | Đang ở màn danh sách | Áp bộ lọc/từ khóa không khớp bản ghi nào | Bảng hiển thị dòng thông báo rỗng "Không tìm thấy landing page nào." thay vì bảng trắng, các thành phần khác (toolbar, phân trang) vẫn hiển thị bình thường | P2 | UI | NEW |
| SC-LDP-011 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-16 | Danh sách có nhiều bản ghi tên khác nhau | Nhập một phần tên trang vào ô "Tìm tên trang / URL..." | Danh sách chỉ còn các bản ghi có tên chứa từ khóa; số bản ghi ở dòng tổng cập nhật tương ứng | P1 | Functional | NEW |
| SC-LDP-012 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-16 | Danh sách có nhiều bản ghi URL khác nhau | Nhập một phần URL (VD "km-internet") vào ô tìm kiếm | Danh sách chỉ còn các bản ghi có URL chứa từ khóa | P1 | Functional | NEW |
| SC-LDP-013 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-20 | Có bản ghi tên "Khuyến mãi Internet Tháng 5" | Nhập từ khóa viết HOA/thường khác với dữ liệu gốc (VD "KHUYẾN MÃI") | Kết quả lọc vẫn khớp (tìm kiếm không phân biệt hoa thường) | P3 | Functional | NEW |
| SC-LDP-014 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-16 | Đang ở màn danh sách | Nhập từ khóa chắc chắn không tồn tại (VD "zzzz999") | Bảng không còn bản ghi nào và hiển thị thông báo rỗng; không văng lỗi | P2 | Functional | NEW |
| SC-LDP-015 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-16 | Đang ở màn danh sách | Mở dropdown "Tất cả template" | Dropdown hiển thị đủ 7 mục: Tất cả template · LDP Internet · LDP SA · LDP Camera AI · LDP Campaign Wi-Fi 7 · LDP Thu Lead · Custom HTML | P2 | UI | NEW |
| SC-LDP-016 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-16 | Danh sách có bản ghi thuộc nhiều template | Chọn 1 template cụ thể trong dropdown | Danh sách chỉ hiển thị các LDP thuộc đúng template đã chọn | P1 | Functional | NEW |
| SC-LDP-017 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-16 | Đang ở màn danh sách | Mở dropdown "Tất cả trạng thái" | Dropdown hiển thị đủ 5 mục: Tất cả trạng thái · Đang chạy · Tạm ẩn · Hết hạn · Nháp; giá trị mặc định là "Tất cả trạng thái" | P2 | UI | NEW |
| SC-LDP-018 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-16 | Danh sách có bản ghi ở nhiều trạng thái | Chọn 1 trạng thái cụ thể trong dropdown | Danh sách chỉ hiển thị các LDP có đúng trạng thái đã chọn | P1 | Functional | NEW |
| SC-LDP-019 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-16 | Danh sách có đủ dữ liệu đa dạng | Nhập từ khóa + chọn template + chọn trạng thái cùng lúc | Danh sách chỉ hiển thị bản ghi thỏa mãn ĐỒNG THỜI cả 3 điều kiện (AND) | P1 | Functional | NEW |
| SC-LDP-020 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-20 | Đang ở màn danh sách | Áp 1 hoặc nhiều điều kiện lọc | Thanh chip hiển thị đúng từng điều kiện đang áp (Tìm: … / Template: … / Trạng thái: …), mỗi chip có nút gỡ nhanh | P3 | UI | NEW |
| SC-LDP-021 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-20 | Đang áp ≥2 điều kiện lọc | Nhấn nút gỡ (✕) trên 1 chip | Chỉ điều kiện đó bị gỡ, các điều kiện còn lại giữ nguyên và danh sách lọc lại tương ứng | P3 | Functional | NEW |
| SC-LDP-022 | Bộ lọc & Tìm kiếm | Danh sách Landing Page (LDP) | Bộ lọc & Tìm kiếm | REQ-LDP-002 | DOC-v1.4-20 | Danh sách đang ở trang 2 trở đi | Đổi bất kỳ điều kiện lọc/tìm kiếm nào | Danh sách quay về trang 1 và áp đúng bộ lọc mới (không giữ trang cũ gây hiển thị rỗng) | P2 | Functional | NEW |
| SC-LDP-023 | Tạo LDP mới | Danh sách Landing Page (LDP) | Nút Tạo LDP mới | REQ-LDP-003 | DOC-v1.4-16 | Đang ở màn danh sách, có quyền Thay đổi | Nhấn nút "Tạo LDP mới" | Hệ thống chuyển sang wizard Bước 1 "Chọn Template" | P1 | Functional | NEW |
| SC-LDP-024 | Tạo LDP mới | Danh sách Landing Page (LDP) | Nút Tạo LDP mới | REQ-LDP-003 | DOC-v1.4-20 | Trước đó đã vào wizard, chọn template rồi thoát ra danh sách | Nhấn lại "Tạo LDP mới" | Wizard mở ở trạng thái sạch: chưa chọn template nào, form Thông tin trang trống, bộ lọc/tìm kiếm template reset | P2 | Functional | NEW |
| SC-LDP-025 | Bật/Tắt LDP | Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị (cột HIỂN THỊ) | REQ-LDP-004 | DOC-v1.4-16 | Có bản ghi trạng thái Đang chạy | Tắt switch tại cột "Hiển thị" của bản ghi đó | Popup xác nhận mở với tiêu đề "Tắt Landing Page?" và nội dung 'Trang "<tên>" sẽ bị tạm ẩn. Bạn có thể bật lại bất kỳ lúc nào.' kèm 2 nút Hủy / Xác nhận; trạng thái CHƯA đổi | P1 | Functional | NEW |
| SC-LDP-026 | Bật/Tắt LDP | Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị (cột HIỂN THỊ) | REQ-LDP-004 | DOC-v1.4-18 | Popup xác nhận tắt đang mở | Nhấn "Xác nhận" | LDP chuyển sang trạng thái Tạm ẩn, switch về vị trí tắt, hệ thống hiển thị thông báo thành công và LDP không còn hiển thị ngoài website | P1 | Functional | NEW |
| SC-LDP-027 | Bật/Tắt LDP | Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị (cột HIỂN THỊ) | REQ-LDP-004 | DOC-v1.4-16 | Popup xác nhận tắt đang mở | Nhấn "Hủy" | Popup đóng, LDP giữ nguyên trạng thái Đang chạy và switch vẫn ở vị trí bật | P1 | Functional | NEW |
| SC-LDP-028 | Bật/Tắt LDP | Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị (cột HIỂN THỊ) | REQ-LDP-004 | DOC-v1.4-18 | Có bản ghi trạng thái Tạm ẩn | Bật switch tại cột "Hiển thị" | Popup xác nhận bật lại mở với tiêu đề "Bật Landing Page?" kèm 2 nút Hủy / Xác nhận; trạng thái CHƯA đổi | P1 | Functional | NEW |
| SC-LDP-029 | Bật/Tắt LDP | Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị (cột HIỂN THỊ) | REQ-LDP-004 | DOC-v1.4-18 | LDP Tạm ẩn có thời gian hiện tại NẰM TRONG khoảng hiệu lực | Xác nhận bật lại | LDP chuyển sang trạng thái Đang chạy và hiển thị lại ngoài website | P1 | Functional | NEW |
| SC-LDP-030 | Bật/Tắt LDP | Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị (cột HIỂN THỊ) | REQ-LDP-004 | DOC-v1.4-18 | LDP Tạm ẩn có thời gian hiện tại NẰM NGOÀI khoảng hiệu lực | Xác nhận bật lại | Hệ thống KHÔNG chuyển sang Đang chạy mà tự chuyển sang trạng thái Hết hạn; LDP không hiển thị ngoài website | P1 | Functional | NEW |
| SC-LDP-031 | Bật/Tắt LDP | Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị (cột HIỂN THỊ) | REQ-LDP-004 | DOC-v1.4-18 | Có bản ghi trạng thái Nháp và bản ghi Hết hạn | Quan sát/thử thao tác tại cột "Hiển thị" của 2 bản ghi này | Cả 2 chỉ hiển thị ký hiệu "—", không có switch để bật/tắt | P2 | Functional | NEW |
| SC-LDP-032 | Bật/Tắt LDP | Danh sách Landing Page (LDP) | Toggle Bật/Tắt hiển thị (cột HIỂN THỊ) | REQ-LDP-004 | DOC-v1.4-18 | LDP đang ở trạng thái Tạm ẩn, End Date đã trôi qua | Tải lại màn danh sách sau khi vượt End Date | Hệ thống tự động chuyển LDP sang trạng thái Hết hạn mà không cần thao tác thủ công | P2 | Functional | NEW |
| SC-LDP-033 | Chỉnh sửa LDP | Danh sách Landing Page (LDP) | Nút Chỉnh sửa (trên dòng) | REQ-LDP-005 | DOC-v1.4-20 | Có bản ghi trạng thái Đang chạy | Nhấn nút "Sửa" trên dòng | Mở màn chỉnh sửa với stepper chỉ 2 bước "Thông tin trang → Nội dung sections", vào thẳng bước Thông tin trang, template bị khóa | P1 | Functional | NEW |
| SC-LDP-034 | Chỉnh sửa LDP | Danh sách Landing Page (LDP) | Nút Chỉnh sửa (trên dòng) | REQ-LDP-005 | DOC-v1.4-20 | Có bản ghi trạng thái Nháp | Nhấn nút "Sửa" trên dòng | Mở màn chỉnh sửa với đủ 3 bước, bắt đầu từ bước Chọn Template và cho phép đổi template | P1 | Functional | NEW |
| SC-LDP-035 | Chỉnh sửa LDP | Danh sách Landing Page (LDP) | Nút Chỉnh sửa (trên dòng) | REQ-LDP-005 | DOC-v1.4-20 | Đang ở màn danh sách | Nhấn nút "Sửa" trên dòng | Chỉ mở màn chỉnh sửa; KHÔNG đồng thời mở Drawer chi tiết của dòng đó | P3 | UI | NEW |
| SC-LDP-036 | Chi tiết LDP | Danh sách Landing Page (LDP) | Drawer chi tiết (click vào dòng) | REQ-LDP-006 | DOC-v1.4-20 | Danh sách có ≥1 bản ghi | Click vào vùng nội dung của 1 dòng | Drawer chi tiết mở bên phải, hiển thị đủ 6 mục: Tên chiến dịch · URL · Mục tiêu · Thời gian hiệu lực · Lần sửa cuối · Trạng thái, đúng dữ liệu bản ghi | P1 | Functional | NEW |
| SC-LDP-037 | Chi tiết LDP | Danh sách Landing Page (LDP) | Drawer chi tiết (click vào dòng) | REQ-LDP-006 | DOC-v1.4-20 | Drawer chi tiết đang mở | Quan sát phần đầu drawer | Tiêu đề = tên chiến dịch, phụ đề = "<Template> · <Mục tiêu>", kèm badge template và badge trạng thái đúng loại | P2 | UI | NEW |
| SC-LDP-038 | Chi tiết LDP | Danh sách Landing Page (LDP) | Drawer chi tiết (click vào dòng) | REQ-LDP-006 | DOC-v1.4-20 | Drawer chi tiết đang mở | Nhấn nút "Chỉnh sửa" ở chân drawer | Drawer đóng lại và hệ thống mở màn chỉnh sửa đúng LDP đang xem | P2 | Functional | NEW |
| SC-LDP-039 | Chi tiết LDP | Danh sách Landing Page (LDP) | Drawer chi tiết (click vào dòng) | REQ-LDP-006 | DOC-v1.4-20 | Drawer chi tiết đang mở, danh sách đang áp bộ lọc và ở trang 2 | Đóng drawer | Quay lại danh sách giữ nguyên bộ lọc và trang hiện tại | P3 | Functional | NEW |
| SC-LDP-040 | Chi tiết LDP | Danh sách Landing Page (LDP) | Drawer chi tiết (click vào dòng) | REQ-LDP-006 | DOC-v1.4-20 | Danh sách có ≥1 bản ghi Đang chạy | Click vào switch cột "Hiển thị" hoặc nút trong cột "Thao tác" | Chỉ hành động tương ứng được thực hiện, Drawer chi tiết KHÔNG mở kèm | P2 | Functional | NEW |
| SC-LDP-041 | Xóa LDP | Danh sách Landing Page (LDP) | Xóa Landing Page | REQ-LDP-007 | DOC-v1.4-16 | Danh sách có ≥1 bản ghi | Nhấn nút "Xóa" trên dòng | Popup xác nhận mở với tiêu đề "Xóa Landing Page?" và nội dung 'Trang "<tên>" sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác.' kèm 2 nút Hủy / Xác nhận; bản ghi CHƯA bị xóa | P1 | Functional | NEW |
| SC-LDP-042 | Xóa LDP | Danh sách Landing Page (LDP) | Xóa Landing Page | REQ-LDP-007 | DOC-v1.4-16 | Popup xác nhận xóa đang mở | Nhấn "Hủy" | Popup đóng, bản ghi vẫn còn nguyên trong danh sách | P1 | Functional | NEW |
| SC-LDP-043 | Xóa LDP | Danh sách Landing Page (LDP) | Xóa Landing Page | REQ-LDP-007 | DOC-v1.4-16 | Popup xác nhận xóa đang mở | Nhấn "Xác nhận" | Bản ghi bị xóa khỏi danh sách, hệ thống hiển thị thông báo xóa thành công, tổng số bản ghi giảm 1 | P1 | Functional | NEW |
| SC-LDP-044 | Xóa LDP | Danh sách Landing Page (LDP) | Xóa Landing Page | REQ-LDP-007 | DOC-v1.4-20 | Trang cuối của danh sách chỉ còn đúng 1 bản ghi | Xóa bản ghi đó | Danh sách tự lùi về trang trước đó và hiển thị dữ liệu đúng, không hiển thị trang trắng | P3 | Functional | NEW |
| SC-LDP-045 | Phân trang | Danh sách Landing Page (LDP) | Phân trang | REQ-LDP-008 | DOC-v1.4-16 | Đang ở màn danh sách | Mở dropdown số dòng/trang | Dropdown hiển thị đủ 4 giá trị: 5 / trang · 10 / trang · 20 / trang · 50 / trang, mặc định đang chọn 10 / trang | P2 | UI | NEW |
| SC-LDP-046 | Phân trang | Danh sách Landing Page (LDP) | Phân trang | REQ-LDP-008 | DOC-v1.4-16 | Danh sách có nhiều hơn 5 bản ghi | Chọn "5 / trang" | Bảng chỉ hiển thị tối đa 5 dòng, dòng tổng cập nhật thành "Hiển thị 1–5 / <tổng> landing page" và danh sách về trang 1 | P2 | Functional | NEW |
| SC-LDP-047 | Phân trang | Danh sách Landing Page (LDP) | Phân trang | REQ-LDP-008 | DOC-v1.4-16 | Tổng số bản ghi ít hơn số dòng/trang (chỉ có 1 trang) | Quan sát vùng phân trang | Cả nút Previous và Next đều ở trạng thái vô hiệu hóa (disabled) | P2 | UI | NEW |
| SC-LDP-048 | Phân trang | Danh sách Landing Page (LDP) | Phân trang | REQ-LDP-008 | DOC-v1.4-16 | Danh sách có ≥2 trang | Nhấn Next rồi nhấn số trang cụ thể | Bảng hiển thị đúng nhóm bản ghi của trang đó và dòng tổng cập nhật đúng khoảng "Hiển thị <từ>–<đến> / <tổng> landing page" | P2 | Functional | NEW |
| SC-LDP-049 | Wizard tạo LDP | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-009 | DOC-v1.4-16 | Vừa nhấn "Tạo LDP mới" | Quan sát thanh tiến trình đầu màn | Stepper hiển thị đủ 3 bước theo thứ tự: 1 Chọn Template · 2 Thông tin trang · 3 Nội dung sections, bước 1 đang active | P2 | UI | NEW |
| SC-LDP-050 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-18 | Đang ở Bước 1 | Quan sát danh sách lựa chọn | Hiển thị khối "Trang tùy chỉnh mới" (có nút "Bắt đầu") và đủ 5 thẻ template mẫu: LDP Camera AI · LDP Campaign Wi-Fi 7 · LDP Internet · LDP SA - FPT Play · LDP Thu Lead | P1 | UI | MODIFIED |
| SC-LDP-051 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-20 | Đang ở Bước 1 | Quan sát 1 thẻ template bất kỳ | Thẻ hiển thị ảnh preview, tên template, dòng "<n> sections · <mô tả mục tiêu>", danh sách tên vài section đầu và nút "Chọn template này" | P2 | UI | NEW |
| SC-LDP-052 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-20 | Đang ở Bước 1 | Nhập tên template vào ô "Tìm nhanh template..." (VD "Camera") | Chỉ còn các thẻ template có tên khớp từ khóa | P3 | Functional | NEW |
| SC-LDP-053 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-20 | Đang ở Bước 1 | Nhập từ khóa chỉ xuất hiện trong phần mô tả template (VD "thu lead") | Thẻ template có mô tả khớp vẫn được hiển thị (tìm theo cả tên và mô tả) | P3 | Functional | NEW |
| SC-LDP-054 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-20 | Đang ở Bước 1 | Nhập từ khóa không khớp template nào | Khu vực thẻ template rỗng, khối "Trang tùy chỉnh mới" vẫn hiển thị để người dùng còn lối đi tiếp | P3 | UI | NEW |
| SC-LDP-055 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-18 | Đang ở Bước 1 | Click vào thân thẻ 1 template mẫu | Template được chọn và hệ thống chuyển sang Bước 2 "Thông tin trang" | P1 | Functional | NEW |
| SC-LDP-056 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-20 | Đang ở Bước 1 | Nhấn nút "Chọn template này" trên thẻ | Kết quả tương đương click thẻ: template được chọn và chuyển sang Bước 2 | P2 | Functional | NEW |
| SC-LDP-057 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-20 | Đã chọn 1 template rồi quay lại Bước 1 | Quan sát thẻ template đã chọn | Thẻ đó được đánh dấu đã chọn (dấu ✓ + viền nhấn) và nút đổi thành "✓ Đã chọn template này" | P3 | UI | NEW |
| SC-LDP-058 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-18 | Đang ở Bước 1, KHÔNG chọn template mẫu nào | Nhấn nút "Bắt đầu" ở khối "Trang tùy chỉnh mới" | Hệ thống chuyển sang Bước 2 với loại trang = Trang tùy chỉnh; đến Bước 3 sẽ là màn tự dựng section từ thư viện (danh sách section khởi tạo rỗng) | P1 | Functional | NEW |
| SC-LDP-059 | Wizard tạo LDP | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-009 | DOC-v1.4-20 | Đang ở Bước 1 | Nhấn nút "Hủy" | Quay về màn danh sách LDP, không tạo bản ghi nào | P2 | Functional | NEW |
| SC-LDP-060 | Chọn template | Tạo LDP mới (Wizard 3 bước) | Bước 1 — Chọn Template | REQ-LDP-010 | DOC-v1.4-18 | Đang ở Bước 1 | Đối chiếu con số section ghi trên thẻ template với số section thật khi vào Bước 3 | Số section thật của từng template đúng theo PRD (Camera AI 8 · Campaign Wi-Fi 7 10 · Internet 11 · SA-FPT Play 9 · Thu Lead 11); nếu badge trên thẻ lệch số thật thì ghi nhận lỗi hiển thị badge (C-CMS-017) | P2 | UI | NEW |
| SC-LDP-061 | Thông tin trang | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-011 | DOC-v1.4-18 | Đã chọn template, đang ở Bước 2 | Quan sát form | Form hiển thị đủ 10 trường chia 2 nhóm — "Thông tin cơ bản": URL Slug cấp 1 (Select danh mục)*, URL Slug cấp 3 (nhập tay)*, Tên chiến dịch*, Mục tiêu trang*, Thời gian hiệu lực, Redirect khi hết hạn, Màu nền toàn trang; "SEO": Meta Title, OG Image, Meta Description (khung Xem trước SEO là element phụ, không tính vào 10 trường); 4 trường bắt buộc có dấu * (Tên chiến dịch, URL Slug cấp 1, URL Slug cấp 3, Mục tiêu trang) — [fix 2026-08-10 health-check run #10 M1: đếm lại đúng theo PRD §III.1.c, URL Slug tách 2 dòng riêng, 4 không phải 3 trường bắt buộc] | P1 | UI | MODIFIED |
| SC-LDP-062 | Thông tin trang | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-012 | DOC-v1.4-18 | Đang ở Bước 2 | Mở dropdown URL Slug cấp 1 | Dropdown hiển thị đủ danh mục đường dẫn có sẵn của hệ thống (VD Khuyến mãi, Internet – Wifi, Truyền hình & Giải trí, Thiết bị thông minh, Dịch vụ số, Tin tức, Liên hệ) | P2 | UI | NEW |
| SC-LDP-063 | Thông tin trang | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-012 | DOC-v1.4-20 | Đang ở Bước 2, chưa chọn danh mục cấp 1 | Quan sát ô nhập slug cấp dưới | Ô nhập slug cấp dưới ở trạng thái disable cho tới khi chọn xong cấp 1 | P2 | Functional | NEW |
| SC-LDP-064 | Thông tin trang | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-012 | DOC-v1.4-20 | Đã nhập slug cấp dưới với danh mục cấp 1 đang chọn | Đổi sang danh mục cấp 1 khác | Ô slug cấp dưới được bật lên và giá trị cũ bị reset để tránh ghép sai đường dẫn | P3 | Functional | NEW |
| SC-LDP-065 | Thông tin trang | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-012 | DOC-v1.4-16 | Đang ở Bước 2 | Nhập/đổi giá trị URL Slug | Dòng "Xem trước" cập nhật ngay đường dẫn đầy đủ dạng fpt.vn/<cấp 1>/<cấp dưới> | P2 | UI | NEW |
| SC-LDP-066 | SEO | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-015 | DOC-v1.4-18 | Đang ở Bước 2 | Lần lượt thay đổi URL Slug, Meta Title, Meta Description | Khung "Xem trước hiển thị tìm kiếm Google (SEO Snippet Mockup)" đồng bộ THỜI GIAN THỰC theo cả 3 trường, không cần bấm nút nào (BR03) | P1 | Functional | NEW |
| SC-LDP-067 | Thông tin trang | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-014 | DOC-v1.4-18 | Đang ở Bước 2, chưa chỉnh màu nền | Quan sát trường "Màu nền toàn trang" rồi đổi màu và nhấn "Khôi phục mặc định" | Giá trị mặc định là màu trắng #FFFFFF; sau khi đổi màu thì nút khôi phục xuất hiện và đưa giá trị về đúng mặc định | P2 | Functional | NEW |
| SC-LDP-068 | Wizard tạo LDP | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-009 | DOC-v1.4-16 | Đang ở Bước 2 (tạo mới, template chưa khóa) | Nhấn "Quay lại Template" | Quay về Bước 1, template đang chọn vẫn được đánh dấu và dữ liệu đã nhập ở Bước 2 không bị mất khi quay lại | P2 | Functional | NEW |
| SC-LDP-069 | Wizard tạo LDP | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-009 | DOC-v1.4-16 | Đang ở Bước 2 | Nhấn "Hủy" | Quay về màn danh sách, LDP không được tạo | P2 | Functional | NEW |
| SC-LDP-070 | Wizard tạo LDP | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Thông tin trang (hiển thị & điều hướng) | REQ-LDP-009 | DOC-v1.4-16 | Đã nhập đủ các trường bắt buộc ở Bước 2 | Nhấn "Tiếp theo: Nội dung" | Hệ thống chuyển sang Bước 3 "Nội dung sections" đúng loại trang đã chọn ở Bước 1 | P1 | Functional | NEW |
| SC-LDP-071 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-016 | DOC-v1.4-18 | Đang ở Bước 2 | Để trống "Tên chiến dịch" rồi bấm sang bước tiếp / Hoàn thành | Hệ thống chặn, báo lỗi bắt buộc nhập tại trường Tên chiến dịch và không chuyển bước | P1 | Functional | NEW |
| SC-LDP-072 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-016 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập "Tên chiến dịch" đúng 255 ký tự, sau đó thử nhập ký tự thứ 256 | 255 ký tự được chấp nhận; ký tự thứ 256 bị chặn nhập hoặc bị báo lỗi vượt giới hạn (rule maxlength mặc định 255) | P2 | Functional | NEW |
| SC-LDP-073 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-016 | DOC-v1.4-18 | Đang ở Bước 2 | Để trống "Mục tiêu trang" rồi bấm sang bước tiếp | Hệ thống chặn và báo lỗi bắt buộc nhập tại trường Mục tiêu trang | P1 | Functional | NEW |
| SC-LDP-074 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-016 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập "Mục tiêu trang" 255 ký tự rồi thử ký tự thứ 256 | 255 ký tự hợp lệ, ký tự thứ 256 bị chặn/báo lỗi | P3 | Functional | NEW |
| SC-LDP-075 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-012 | DOC-v1.4-18 | Đang ở Bước 2 | Không chọn danh mục URL Slug cấp 1 rồi bấm sang bước tiếp | Hệ thống chặn và báo lỗi bắt buộc chọn danh mục đường dẫn | P1 | Functional | NEW |
| SC-LDP-076 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-012 | DOC-v1.4-18 | Đã chọn danh mục cấp 1 | Để trống ô slug nhập tay rồi bấm sang bước tiếp | Hệ thống chặn và báo lỗi bắt buộc nhập phần đường dẫn chi tiết | P1 | Functional | NEW |
| SC-LDP-077 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-016 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập slug nhập tay 255 ký tự rồi thử ký tự thứ 256 | 255 ký tự hợp lệ, ký tự thứ 256 bị chặn/báo lỗi | P3 | Functional | NEW |
| SC-LDP-078 | URL Route | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-012 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập slug có ký tự "/" dư thừa (VD "//km-t5//") rồi lưu | Hệ thống tự chuẩn hóa đường dẫn, loại bỏ ký tự "/" dư và lưu URL sạch (BR01) | P2 | Functional | NEW |
| SC-LDP-079 | URL Route | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-012 | DOC-v1.4-18 | Hệ thống đã có 1 LDP dùng URL "fpt.vn/khuyen-mai/km-t5" | Tạo LDP mới với URL trùng y hệt rồi lưu | Hệ thống CHẶN lưu và hiển thị thông báo lỗi trùng đường dẫn; LDP mới không được tạo (C-CMS-006) | P1 | Functional | NEW |
| SC-LDP-080 | Thời gian hiệu lực | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-013 | DOC-v1.4-18 | Đang ở Bước 2 | Chọn Ngày kết thúc NHỎ HƠN Ngày bắt đầu | Hệ thống chặn và báo lỗi; không cho lưu cấu hình thời gian không hợp lệ (BR02) | P1 | Functional | NEW |
| SC-LDP-081 | Thời gian hiệu lực | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-013 | DOC-v1.4-18 | Đang ở Bước 2 | Để trống CẢ Ngày bắt đầu và Ngày kết thúc rồi Hoàn thành | LDP được lưu và chạy/hiển thị không giới hạn thời gian khi ở trạng thái Đang chạy (Case 1) | P1 | Functional | NEW |
| SC-LDP-082 | Thời gian hiệu lực | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-013 | DOC-v1.4-18 | Đang ở Bước 2 | Điền đầy đủ cả Ngày bắt đầu và Ngày kết thúc rồi Hoàn thành | LDP chỉ hiển thị ngoài website trong đúng khoảng thời gian đó; trước Ngày bắt đầu hiển thị trạng thái Tạm ẩn, sau Ngày kết thúc tự hết hiệu lực và redirect 301 (Case 2) | P1 | Functional | NEW |
| SC-LDP-083 | Thời gian hiệu lực | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-013 | DOC-v1.4-18 | Đang ở Bước 2 | Chỉ điền Ngày bắt đầu, để trống Ngày kết thúc rồi Hoàn thành | LDP bắt đầu chạy khi tới Ngày bắt đầu và chạy liên tục về sau, không bao giờ tự hết hạn (Case 3) | P2 | Functional | NEW |
| SC-LDP-084 | Thời gian hiệu lực | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-013 | DOC-v1.4-18 | Đang ở Bước 2 | Để trống Ngày bắt đầu, chỉ điền Ngày kết thúc rồi Hoàn thành | LDP chạy ngay khi xuất bản và tự động dừng/hết hạn đúng thời điểm kết thúc đã cấu hình (Case 4) | P2 | Functional | NEW |
| SC-LDP-085 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-013 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập "Redirect khi hết hạn" là chuỗi không phải URL hợp lệ (VD "abc xyz") | Hệ thống báo lỗi định dạng URL; nếu để trống thì áp mặc định "/" (trang chủ) | P2 | Functional | NEW |
| SC-LDP-086 | Validate Bước 2 | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-014 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập mã màu nền sai định dạng HEX (VD "12345", "#GGGGGG") | Hệ thống báo lỗi/không nhận giá trị; để trống thì áp mặc định #FFFFFF (BR07) | P3 | Functional | NEW |
| SC-LDP-087 | SEO | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-015 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập Meta Title đúng 60 ký tự, sau đó thử nhập ký tự thứ 61 | 60 ký tự được chấp nhận; ký tự thứ 61 bị CHẶN NHẬP (validate cứng — C-CMS-008) | P1 | Functional | NEW |
| SC-LDP-088 | SEO | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-015 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập Meta Description đúng 160 ký tự, sau đó thử nhập ký tự thứ 161 | 160 ký tự được chấp nhận; ký tự thứ 161 bị CHẶN NHẬP (validate cứng — C-CMS-008) | P1 | Functional | NEW |
| SC-LDP-089 | SEO | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-015 | DOC-v1.4-18 | Đang ở Bước 2 | Upload OG Image lần lượt: file đúng định dạng ≤2MB, file sai định dạng (VD .gif/.svg), file >2MB | File hợp lệ upload thành công; file sai định dạng và file vượt 2MB bị chặn kèm thông báo lỗi rõ ràng (BR05) | P1 | Functional | NEW |
| SC-LDP-090 | Bảo mật input | Tạo LDP mới (Wizard 3 bước) | Bước 2 — Validate từng trường | REQ-LDP-038 | DOC-v1.4-18 | Đang ở Bước 2 | Nhập chuỗi mã độc dạng <script>alert(1)</script> và </script> vào Tên chiến dịch / Mục tiêu trang / Meta Title / Meta Description rồi lưu và mở lại bản ghi | Giá trị được escape và lưu nguyên văn dạng text; không thực thi script, không vỡ giao diện danh sách/khung SEO preview, mở lại bản ghi vẫn đọc/sửa được bình thường | P1 | Functional | NEW |
| SC-LDP-091 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Bước 1 chọn "Bắt đầu" (Trang tùy chỉnh), đã qua Bước 2 | Vào Bước 3 | Màn hiển thị bố cục 2 pane: trái "Thư viện Sections", phải "Cấu trúc LDP", kèm nhãn loại trang là "Trang tùy chỉnh" | P1 | UI | NEW |
| SC-LDP-092 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-18 | Đang ở Bước 3 Trang tùy chỉnh | Quan sát pane "Thư viện Sections" | Thư viện liệt kê các khối component dùng chung, mỗi item có tên + mô tả ngắn + nút "+"; chân pane hiển thị tổng số section và hướng dẫn "Kéo hoặc nhấn + để thêm" | P1 | UI | NEW |
| SC-LDP-093 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Đang ở Bước 3 Trang tùy chỉnh | Nhập từ khóa vào ô tìm của thư viện (theo tên hoặc loại section) | Thư viện chỉ còn các section khớp từ khóa | P2 | Functional | NEW |
| SC-LDP-094 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Đang ở Bước 3 Trang tùy chỉnh | Nhập từ khóa không khớp section nào | Thư viện hiển thị thông báo "Không tìm thấy section nào." | P3 | UI | NEW |
| SC-LDP-095 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Vừa vào Bước 3 Trang tùy chỉnh, chưa thêm section | Quan sát pane "Cấu trúc LDP" | Hiển thị empty state "Chưa có section nào" kèm hướng dẫn kéo section từ thư viện hoặc nhấn "+"; badge đếm hiển thị 0 sections đã chọn | P2 | UI | NEW |
| SC-LDP-096 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-18 | Đang ở Bước 3 Trang tùy chỉnh | Nhấn nút "+" trên 1 section trong thư viện | Section được thêm vào cuối danh sách "Cấu trúc LDP", hiển thị đúng tên/mô tả và được đánh số thứ tự tiếp theo | P1 | Functional | NEW |
| SC-LDP-097 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-18 | Đang ở Bước 3 Trang tùy chỉnh | Kéo 1 section từ thư viện thả vào khung "Cấu trúc LDP" | Section được thêm vào cấu trúc, kết quả tương đương thao tác nhấn "+" | P1 | Functional | NEW |
| SC-LDP-098 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-18 | Trong cấu trúc đã có sẵn 1 section loại A | Thêm tiếp đúng section loại A lần thứ 2 | Hệ thống CHO PHÉP trùng (theo lưu ý "cho tạo trùng các section"); cấu trúc có 2 mục loại A độc lập nhau và item trong thư viện hiển thị badge số lần đã thêm | P2 | Functional | NEW |
| SC-LDP-099 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Cấu trúc đang có ≥3 section | Thêm/xóa/kéo sắp xếp lại section | Số thứ tự hiển thị (01, 02, 03…) luôn được đánh lại liên tục theo vị trí hiện tại, không bị nhảy số | P2 | UI | NEW |
| SC-LDP-100 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Đang ở Bước 3 Trang tùy chỉnh | Thêm rồi xóa section | Badge "<n> sections đã chọn" cập nhật đúng số lượng ngay sau mỗi thao tác | P3 | UI | NEW |
| SC-LDP-101 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-18 | Cấu trúc đang có ≥3 section | Kéo section ở vị trí 3 lên vị trí 1 | Thứ tự section thay đổi đúng như thao tác kéo thả và được giữ nguyên khi lưu (Bước 6.2) | P1 | Functional | NEW |
| SC-LDP-102 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-032 | DOC-v1.4-20 | Cấu trúc đang có ≥2 section | Tắt toggle "Hiển thị" của 1 section rồi Lưu/Hoàn thành | Section đó không hiển thị ngoài trang nhưng cấu hình vẫn được giữ; bật lại thì hiển thị lại đúng vị trí và nội dung cũ (C-CMS-028: cần lưu mới áp dụng) | P1 | Functional | NEW |
| SC-LDP-103 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Cấu trúc đang có ≥2 section khác loại | Nhấn nút "Sửa" trên 1 section | Mở màn "Sửa nội dung section" đúng section vừa chọn (tên + loại section khớp) | P1 | Functional | NEW |
| SC-LDP-104 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-18 | Cấu trúc đang có ≥2 section | Nhấn nút "Xóa" trên 1 section | Section bị gỡ khỏi cấu trúc, các section còn lại giữ nguyên thứ tự tương đối và được đánh số lại | P1 | Functional | NEW |
| SC-LDP-105 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Cấu trúc chỉ còn đúng 1 section | Xóa section cuối cùng | Cấu trúc quay về empty state "Chưa có section nào", badge đếm về 0 | P3 | Functional | NEW |
| SC-LDP-106 | Trang tùy chỉnh | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-017 | DOC-v1.4-20 | Cấu trúc đang có ≥1 section | Kéo 1 section từ thư viện thả vào vùng "+ Kéo section vào đây để thêm vào cuối" | Section mới được thêm vào cuối danh sách, không chèn giữa | P3 | Functional | NEW |
| SC-LDP-107 | Popup Form | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-033 | DOC-v1.4-20 | Đang ở Bước 3 Trang tùy chỉnh | Nhấn nút "Cấu hình Popup" ở khối Popup Form tư vấn chung | Mở màn cấu hình popup với các trường Tiêu đề popup, Mô tả phụ, Text nút gửi và cho phép lưu lại | P2 | Functional | NEW |
| SC-LDP-108 | Wizard tạo LDP | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Trang tùy chỉnh (Custom Builder) | REQ-LDP-009 | DOC-v1.4-20 | Đã thêm vài section ở Bước 3 | Nhấn "Quay lại Thông tin" rồi quay lại Bước 3 | Danh sách section đã dựng vẫn còn nguyên (thứ tự, toggle hiển thị, nội dung đã sửa) | P2 | Functional | NEW |
| SC-LDP-109 | Template có sẵn | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-018 | DOC-v1.4-20 | Đã chọn 1 template mẫu và qua Bước 2 | Vào Bước 3 | Header hiển thị "Template: <tên template> (<n> sections)" đúng template đã chọn | P2 | UI | NEW |
| SC-LDP-110 | Template có sẵn | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-018 | DOC-v1.4-20 | Đang ở Bước 3 với template mẫu | Quan sát dòng hướng dẫn đầu danh sách section | Hiển thị hướng dẫn thao tác: nhấn "Sửa nội dung" để chỉnh text/ảnh/link từng section và dùng toggle hiển thị để bật/tắt section trên trang | P3 | UI | NEW |
| SC-LDP-111 | Template có sẵn | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-018 | DOC-v1.4-18 | Đang ở Bước 3 với template mẫu | Quan sát danh sách section | Danh sách hiển thị ĐỦ và ĐÚNG THỨ TỰ các section cố định của template đó theo đặc tả PRD, mỗi dòng có tên section + mô tả + nhãn loại | P1 | Functional | NEW |
| SC-LDP-112 | Template có sẵn | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-018 | DOC-v1.4-20 | Đang ở Bước 3 với template mẫu | Quan sát vùng thao tác của từng dòng section | Chỉ có toggle "Hiển thị" và nút "Sửa"; KHÔNG có nút Xóa section (khác Trang tùy chỉnh) | P2 | Functional | NEW |
| SC-LDP-113 | Template có sẵn | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-032 | DOC-v1.4-20 | Đang ở Bước 3 với template mẫu | Tắt toggle "Hiển thị" của 1 section, KHÔNG bấm Lưu, tải lại trang | Thay đổi không được áp dụng (toggle trở lại trạng thái cũ) — xác nhận cơ chế phải bấm Lưu/Hoàn thành mới ghi nhận (C-CMS-028) | P2 | Functional | NEW |
| SC-LDP-114 | Template có sẵn | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-018 | DOC-v1.4-18 | Đang ở Bước 3 với template mẫu | Kéo thả đổi vị trí 2 section | Thứ tự section trong template được thay đổi theo thao tác và giữ đúng sau khi lưu (Bước 7.1 "sắp xếp vị trí") | P1 | Functional | NEW |
| SC-LDP-115 | Template có sẵn | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-018 | DOC-v1.4-20 | Đang tạo mới (template chưa khóa), ở Bước 3 | Nhấn nút "Đổi template" | Quay về Bước 1 để chọn template khác | P2 | Functional | NEW |
| SC-LDP-116 | Template có sẵn | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-018 | DOC-v1.4-20 | Đã ở Bước 3 với template A | Quay lại Bước 1, chọn template B rồi vào lại Bước 3 | Danh sách section được thay bằng đúng cấu trúc section của template B (không lẫn section của template A) | P1 | Functional | NEW |
| SC-LDP-117 | Popup Form | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-033 | DOC-v1.4-18 | Đang ở Bước 3 với template mẫu | Nhấn "Cấu hình Popup" | Mở màn cấu hình Popup Form tư vấn chung của template đó với các trường Tiêu đề, Mô tả phụ, Text nút gửi và trường chuyển hướng/đính kèm dịch vụ tùy template | P2 | Functional | NEW |
| SC-LDP-118 | Custom HTML | Tạo LDP mới (Wizard 3 bước) | Bước 3 — Template có sẵn (hành vi chung 5 template) | REQ-LDP-034 | DOC-v1.4-20 | Loại trang là Custom HTML | Vào Bước 3 | Hiển thị ô nhập mã HTML (textarea) kèm nút "Import HTML" và "Format HTML" thay cho danh sách section; mã nhập vào được lưu và nhúng vào trang | P2 | Functional | NEW |
| SC-LDP-119 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Chọn template "LDP Camera AI", đang ở Bước 3 | Đối chiếu danh sách section trên màn với đặc tả PRD | Hiển thị đúng 8 section, đúng thứ tự: Banner Hero · Info Công nghệ nổi bật · Detail Chi tiết Camera AI · Combo Chọn mua Camera · App Ứng dụng · Awards Giải thưởng · FAQ · Sticky Bottom Banner | P1 | Functional | NEW |
| SC-LDP-120 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Đang ở Bước 3 template Camera AI | Nhấn "Sửa" ở section 1 "Banner Hero" (banner-cam-hero) | Màn sửa section load đủ/đúng field theo Field inventory: Ảnh nền 1920×800, Ảnh nền Mobile 768×800, URL ảnh nền, Text+URL CTA chính, Text+URL CTA phụ, công tắc bật/tắt 2 nút, Tên section — không thiếu, không thừa | P1 | UI | NEW |
| SC-LDP-121 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Đang ở Bước 3 template Camera AI | Nhấn "Sửa" ở section 2 "Info - Công nghệ nổi bật" (info-usp) | Load đủ/đúng field: 4 công nghệ nổi bật × (Tiêu đề, Mô tả ngắn, upload ảnh/icon), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-122 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Đang ở Bước 3 template Camera AI | Nhấn "Sửa" ở section 3 "Detail - Chi tiết FPT Camera AI" (detail-cam) | Load đủ/đúng field: 2 dòng sản phẩm (Trong nhà & Ngoài trời) × (Tên sản phẩm, Mô tả phụ, Ảnh sản phẩm chính, Giá bán lẻ, Nhãn ưu đãi, Text+URL nút CTA, 4 Ảnh tính năng phụ), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-123 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Đang ở Bước 3 template Camera AI | Nhấn "Sửa" ở section 4 "Combo - Chọn mua Camera" (combo-cam) | Load đủ/đúng field: Tiêu đề H1, Mô tả phụ, danh sách Combo đồng bộ PDH × (Tên combo [disable], Badge nhãn, Ảnh minh họa/URL, Giá khuyến mãi, Giá gốc, Phần trăm giảm, Badge ưu đãi phụ, Text+URL nút CTA, Mô tả ngắn, Checkbox Hiển thị/Ẩn), thêm/xóa combo, Màu nền, Ảnh bg, Tên section | P1 | UI | NEW |
| SC-LDP-124 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Đang ở Bước 3 template Camera AI | Nhấn "Sửa" ở section 5 "App - Ứng dụng FPT Camera" (app-cam) | Load đủ/đúng field: Tiêu đề H1, Ảnh bg desktop & mobile, Link App Store, Link Google Play, Danh sách tính năng App (textarea nhiều dòng), Tên section | P2 | UI | NEW |
| SC-LDP-125 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Đang ở Bước 3 template Camera AI | Nhấn "Sửa" ở section 6 "Awards - Thương hiệu & Giải thưởng" (awards-cam) | Load đủ/đúng field: Tiêu đề H1, danh sách giải (tối đa 10) × (Nhãn giải, Tên giải/Danh hiệu, Ảnh cúp/Chứng nhận, Mô tả ngắn), thêm/xóa giải, Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-126 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Đang ở Bước 3 template Camera AI | Nhấn "Sửa" ở section 7 "FAQ - Accordion" (faq-cam) | Load đủ/đúng field: Tiêu đề H1, danh sách câu hỏi chọn từ kho FAQ chung qua Dropdown danh mục (chỉ thêm/bớt, không nhập text), Upload ảnh banner bên phải + Link URL, Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-127 | Template Camera AI | Tạo LDP mới (Wizard 3 bước) | Template 1 — LDP Camera AI (8 sections) | REQ-LDP-019 | DOC-v1.4-18 | Đang ở Bước 3 template Camera AI | Nhấn "Sửa" ở section 8 "Sticky - Bottom Banner CTA" (sticky-cam) | Load đủ/đúng field: Ảnh nền banner cuối trang (Desktop + Mobile), Link URL banner (bắt buộc), Tên section | P2 | UI | NEW |
| SC-LDP-128 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Chọn template "LDP Campaign Wi-Fi 7", đang ở Bước 3 | Đối chiếu danh sách section với đặc tả PRD | Hiển thị đúng 10 section đúng thứ tự: Banner Hero (kèm Countdown Case 1) · Timer Countdown độc lập · Info Vì sao chọn công nghệ · Products Gói Wi-Fi 7 · Compare Bảng so sánh · Info Công nghệ nổi bật (info-compare) · Targets Đối tượng · Video Review · Sticky · FAQ | P1 | Functional | NEW |
| SC-LDP-129 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 1 "Banner Hero (kèm Countdown Case 1)" (banner-cam-hero) | Load đủ/đúng field: Ảnh nền Desktop 1920×800, Ảnh nền Mobile 768×800, URL ảnh nền, Text+URL CTA chính/phụ, bật tắt 2 nút, Tên section, và nhóm Dải Countdown Case 1 (Checkbox bật, Tiêu đề dải, Nội dung, Thời gian kết thúc, Text+URL CTA Countdown, Upload ảnh desktop&mobile) | P1 | UI | NEW |
| SC-LDP-130 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 2 "Timer - Dải Countdown độc lập (Case 2)" (timer-camp-countdown) | Load đủ/đúng field: Checkbox bật Countdown độc lập, Upload ảnh desktop&mobile, Tiêu đề dải, Nội dung ưu đãi, Thời gian kết thúc (datetime-local), Text+URL CTA Countdown, Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-131 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 3 "Info - Vì sao chọn công nghệ" (info-camp-usp) | Load đủ/đúng field: Tiêu đề H1, 4 đặc tính vượt trội × (Tiêu đề, Mô tả ngắn), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-132 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 4 "Products - Các gói cước Wi-Fi 7" (products-inet) | Load đủ/đúng field: Tiêu đề H1, danh sách gói đồng bộ PDH × (Ảnh banner gói, Tên gói [disable], Giá, Tốc độ Download, Tốc độ Upload, Icon tốc độ, Tính năng, CTA phụ, CTA chính), thêm/xóa gói, Màu nền, Ảnh bg, Tên section, toggle Bật/tắt location | P1 | UI | NEW |
| SC-LDP-133 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 5 "Compare - Bảng so sánh thế hệ Wi-Fi" (compare-camp) | Load đủ/đúng field: Tiêu đề H1, Mô tả phụ, CTA chính (text/URL), CTA phụ (text/URL), danh sách tiêu chí so sánh dạng bảng × (Tính năng/Tiêu chí, Wi-Fi 7, Wi-Fi 6E, Wi-Fi 6, Wi-Fi 5), Màu nền, Ảnh bg, Tên section | P1 | UI | NEW |
| SC-LDP-134 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 6 "Info - Công nghệ nổi bật" (info-compare — section MỚI) | Load đủ/đúng field: Tiêu đề H1, 6 đặc tính × (Tiêu đề, Mô tả ngắn), CTA Text, CTA URL, Màu nền, Ảnh bg, Tên section | P1 | UI | NEW |
| SC-LDP-135 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 7 "Targets - Đối tượng mục tiêu" (targets-camp) | Load đủ/đúng field: Tiêu đề H1 mục tiêu, CTA chính (text/URL), danh sách nhóm đối tượng × (Ảnh đối tượng, Tiêu đề, Mô tả), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-136 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 8 "Video - Video Review thực tế" (reviews-lead) | Load đủ/đúng field: Tiêu đề H1, danh sách video × (Ảnh thumbnail, URL Video), thêm/xóa video, Màu nền, Ảnh bg, Tên section — KHÔNG còn field "Tiêu đề video" (C-CMS-031) | P2 | UI | NEW |
| SC-LDP-137 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 9 "Sticky - Bottom Banner CTA" (sticky-cam) | Load đủ/đúng field: Ảnh nền banner cuối trang, Link URL, Tên section | P3 | UI | NEW |
| SC-LDP-138 | Template Campaign Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Template 2 — LDP Campaign Wi-Fi 7 (10 sections) | REQ-LDP-020 | DOC-v1.4-18 | Đang ở Bước 3 template Campaign Wi-Fi 7 | Nhấn "Sửa" ở section 10 "FAQ - Accordion" (faq-cam) | Load đủ/đúng field: Tiêu đề H1, danh sách câu hỏi đồng bộ kho FAQ chung, Upload ảnh banner + Link URL, Màu nền, Ảnh bg, Tên section | P3 | UI | NEW |
| SC-LDP-139 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Chọn template "LDP Internet", đang ở Bước 3 | Đối chiếu danh sách section với đặc tả PRD | Hiển thị đúng 11 section đúng thứ tự: Hero Banner (Countdown Case 1) · Timer Countdown độc lập · Info Ưu đãi tiện ích · Products Danh sách gói Internet · Detail FPT Play Box · Card gói cước SA (products-sa) · Video Review · Procedure Thủ tục · Promo Slider ưu đãi · FAQ · Sticky | P1 | Functional | NEW |
| SC-LDP-140 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 1 "Hero Banner (kèm Countdown Case 1)" (banner-cam-hero) | Load đủ/đúng field: Ảnh nền 1920×600, Ảnh nền Mobile 768×800, URL ảnh nền, Text+URL CTA chính/phụ, bật tắt 2 nút, Tên section, nhóm Countdown Case 1 đầy đủ 7 field | P1 | UI | NEW |
| SC-LDP-141 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 2 "Timer - Dải Countdown độc lập (Case 2)" (timer-camp-countdown) | Load đủ/đúng field giống spec Countdown Case 2 (Checkbox bật, Upload ảnh desktop&mobile, Tiêu đề, Nội dung, Thời gian kết thúc, Text+URL CTA, Màu nền, Ảnh bg, Tên section) | P2 | UI | NEW |
| SC-LDP-142 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 3 "Info - Ưu đãi tiện ích" (info-usp) | Load đủ/đúng field: Tiêu đề H1, Từ khóa highlight (in đậm), 4 chỉ số × (Icon/Ảnh, Số/Tiêu đề, Mô tả), Màu nền, Ảnh bg, Tên section, toggle Bật/tắt location | P2 | UI | NEW |
| SC-LDP-143 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 4 "Products - Danh sách gói Internet" (products-inet) | Load đủ/đúng field: Tiêu đề H1, cấu hình Tab × (Tên tab, Checkbox Mặc định, nút Thêm/Xóa tab), danh sách gói mỗi tab × (Ảnh banner, Tên gói + Giá [không cho sửa theo PRD], Tốc độ Download/Upload, Icon tốc độ, Tính năng, CTA phụ, CTA chính), thêm/xóa gói, Màu nền, Ảnh bg, Tên section, Bật/tắt location | P1 | UI | NEW |
| SC-LDP-144 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 5 "Detail - Chi tiết FPT Play Box" (playbox-inet) | Load đủ/đúng field: Tiêu đề H1, Mô tả ngắn, Ảnh sản phẩm Play Box (desktop&mobile), 4 tính năng nổi bật × (Tiêu đề, Mô tả), Nút CTA Đăng ký (Text, URL), Nút CTA Tư vấn (Text, Số điện thoại/Link), Tên section, Màu nền, Ảnh bg | P2 | UI | NEW |
| SC-LDP-145 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 6 "Khối Card gói cước tiêu chuẩn (SA)" (products-sa — section MỚI) | Load đủ/đúng field: Tiêu đề H1, Mô tả phụ, danh sách gói × (Ảnh banner gói desktop&mobile, Tên gói [disable], Giá, Tính năng, CTA phụ, CTA chính), thêm/xóa gói, cấu hình Tab, Màu nền, Ảnh bg, Tên section — KHÔNG có Tốc độ Download/Upload và Icon tốc độ | P1 | UI | NEW |
| SC-LDP-146 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 7 "Video - Video Review" (reviews-lead) | Load đủ/đúng field: Tiêu đề H1, danh sách video × (Thumbnail, Link Video), thêm/xóa video, Màu nền, Ảnh bg, Tên section | P3 | UI | NEW |
| SC-LDP-147 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 8 "Procedure - Hướng dẫn thủ tục" (procedure-lead) | Load đủ/đúng field: Tiêu đề H1, danh sách bước × (Tiêu đề bước, Mô tả, Icon bước), Nút chính (Text, Link URL), Nút phụ (Text, Số điện thoại/Link), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-148 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 9 "Promo - Danh sách ưu đãi (Slider)" (promo-inet) | Load đủ/đúng field: Tiêu đề H1, danh sách khuyến mãi × (Tiêu đề, Ảnh banner, Link URL), thêm/xóa khuyến mãi, Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-149 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 10 "FAQ - Accordion" (faq-cam) | Load đủ/đúng field FAQ: Tiêu đề H1, danh sách câu hỏi đồng bộ kho chung, Upload ảnh banner + Link URL, Màu nền, Ảnh bg, Tên section | P3 | UI | NEW |
| SC-LDP-150 | Template Internet | Tạo LDP mới (Wizard 3 bước) | Template 3 — LDP Internet (11 sections) | REQ-LDP-021 | DOC-v1.4-18 | Đang ở Bước 3 template Internet | Nhấn "Sửa" ở section 11 "Sticky - Bottom Banner CTA" (sticky-cam) | Load đủ/đúng field: Ảnh nền banner cuối trang, Link URL, Tên section | P3 | UI | NEW |
| SC-LDP-151 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Chọn template "LDP SA - FPT Play", đang ở Bước 3 | Đối chiếu danh sách section với đặc tả PRD | Hiển thị đúng 9 section đúng thứ tự: Hero Banner (Countdown Case 1) · Timer Countdown độc lập · Experience Trải nghiệm · Categories Danh mục giải trí · Products Bảng giá gói cước · Sports Thể thao trực tiếp · Commentators Bình luận viên · FAQ · Sticky | P1 | Functional | MODIFIED |
| SC-LDP-152 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 1 "Hero Banner (kèm Countdown Case 1)" (banner-cam-hero) | Load đủ/đúng field: Ảnh Banner Hero Fullscreen 1920×1080, Ảnh nền Mobile 768×800, URL ảnh nền, Text+URL CTA chính/phụ, bật tắt 2 nút, Tên section, nhóm Countdown Case 1 | P1 | UI | NEW |
| SC-LDP-153 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 2 "Timer - Dải Countdown độc lập (Case 2)" (timer-camp-countdown) | Load đủ/đúng field Countdown Case 2 (9 field theo spec chung) | P3 | UI | NEW |
| SC-LDP-154 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 3 "Experience - Trải nghiệm đỉnh cao" (experience-sa) | Load đủ/đúng field: Tiêu đề H1, Mô tả phụ, Ảnh minh họa bên phải, 4 đặc điểm giải trí × (Icon/Ảnh, Tiêu đề, Mô tả ngắn), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-155 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 4 "Categories - Danh mục nội dung giải trí" (categories-sa) | Load đủ/đúng field: Tiêu đề H1, Mô tả phụ, Nút Đăng ký ngay (Text, URL), danh sách tab × (Tiêu đề tab, danh sách phim × (Tên phim, Poster, URL Phim), thêm/xóa phim, xóa tab), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-156 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 5 "Products - Bảng giá gói cước" (pricing-sa) | Load đủ/đúng field: Tiêu đề H1, Mô tả phụ, Quản lý tiêu chí so sánh (thêm/xóa + dropdown Text hoặc Yes/No), danh sách gói cước (kéo thả sắp xếp) × (Ảnh, Tên gói, switch mode Badge nhãn, Giá hiển thị, Text highlight, Thứ tự vị trí, Giá trị theo từng tiêu chí, Nút CTA Text+URL, Checkbox Hiển thị gói), Màu nền, Ảnh bg, Tên section | P1 | UI | NEW |
| SC-LDP-157 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 6 "Sports - Thể thao trực tiếp" (sports-sa) | Load đủ/đúng field: Tiêu đề H1, Mô tả phụ, danh sách giải đấu × (Tên giải, Ảnh/Logo card, Link URL ảnh, Gạch đầu dòng quyền lợi), thêm/xóa giải đấu, Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-158 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 7 "Commentators - Dàn bình luận viên" (commentators-sa) | Load đủ/đúng field: Tiêu đề H1, Mô tả phụ, danh sách BLV × (Tên BLV, Ảnh đại diện, Vai trò), thêm/xóa BLV, Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-159 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 8 "FAQ - Accordion" (faq-cam) | Load đủ/đúng field FAQ theo spec chung | P3 | UI | NEW |
| SC-LDP-160 | Template SA - FPT Play | Tạo LDP mới (Wizard 3 bước) | Template 4 — LDP SA - FPT Play (9 sections) | REQ-LDP-022 | DOC-v1.4-18 | Đang ở Bước 3 template SA - FPT Play | Nhấn "Sửa" ở section 9 "Sticky - Bottom Banner CTA" (sticky-cam) | Load đủ/đúng field: Ảnh nền banner cuối trang, Link URL, Tên section | P3 | UI | NEW |
| SC-LDP-161 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Chọn template "LDP Thu Lead", đang ở Bước 3 | Đối chiếu danh sách section với đặc tả PRD | Hiển thị đúng 11 section đúng thứ tự: Banner Hero · Runner Social Proof · Products Bảng giá · Compare So sánh · Info Lợi ích nổi bật · Procedure Thủ tục · Video Review · Feedback Đánh giá · Top header khuyến mãi · FAQ · Sticky | P1 | Functional | NEW |
| SC-LDP-162 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 1 "Banner Hero + Nút CTA" (banner-cam-hero) | Load đủ/đúng field: Ảnh nền Desktop 1920×1080, Ảnh nền Mobile 768×1024, URL ảnh nền, Text+URL CTA chính, Text+URL CTA phụ (2 nút fix cuối màn hình, bật tắt được), Tên section | P1 | UI | NEW |
| SC-LDP-163 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 2 "Runner - Social Proof chạy chữ" (runner-lead-proof) | Load đủ/đúng field: danh sách khách hàng đăng ký ảo × (Tên KH, Khu vực, Nội dung), Tốc độ chạy, Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-164 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 3 "Products - Bảng giá" (pricing-lead) | Load đủ/đúng field: Tiêu đề H1, cấu hình Tab × (Tên tab, Checkbox Mặc định, Thêm/Xóa tab), danh sách gói × (Ảnh banner desktop&mobile, Tên gói [disable], Giá bán, Tốc độ Download/Upload, Icon tốc độ, Tính năng, CTA phụ, CTA chính), thêm/xóa gói, Màu nền, Ảnh bg, Tên section, Bật/tắt location | P1 | UI | NEW |
| SC-LDP-165 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 4 "Compare - So sánh" (compare-lead) | Load đủ/đúng field: Tiêu đề H1 bảng so sánh, bảng cố định 6 cột (Tốc độ, Thiết bị đi kèm, Ưu đãi cước, Số thiết bị, Ưu điểm/Phù hợp, Đăng ký với CTA text/URL từng cột), cho sửa text cột/hàng, KHÔNG cho thêm cột, Màu nền, Ảnh bg, Tên section | P1 | UI | NEW |
| SC-LDP-166 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 5 "Info - Lợi ích nổi bật" (info-usp) | Load đủ/đúng field: Tiêu đề H1, 6 mục Lợi ích nổi bật × (Tiêu đề lợi ích, Mô tả chi tiết), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-167 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 6 "Procedure - Hướng dẫn thủ tục" (procedure-lead) | Load đủ/đúng field: Tiêu đề H1, 3 bước mặc định × (Icon bước, Tiêu đề bước, Mô tả), Nút chính (Text, Link URL), Nút phụ (Text, Số điện thoại/Link), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-168 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 7 "Video - Video Review thực tế" (reviews-lead) | Load đủ/đúng field: Tiêu đề H1, danh sách video × (Ảnh thumbnail, URL Video), thêm/xóa video, Màu nền, Ảnh bg, Tên section | P3 | UI | NEW |
| SC-LDP-169 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 8 "Feedback - Đánh giá khách hàng" (feedback-lead) | Load đủ/đúng field: Tiêu đề H1, danh sách đánh giá (Slider) × (Avatar, Tên khách hàng, Khu vực/Phụ đề, Tiêu đề nhận xét, Rating 1–5 sao, Nội dung nhận xét), thêm/xóa đánh giá, Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-170 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 9 "Top header khuyến mãi" (promo-lead) | Load đủ/đúng field: Nội dung khuyến mãi, Icon, CTA chính (text/URL), Màu nền, Ảnh bg, Tên section | P2 | UI | NEW |
| SC-LDP-171 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 10 "FAQ - Accordion" (faq-cam) | Load đủ/đúng field FAQ theo spec chung | P3 | UI | NEW |
| SC-LDP-172 | Template Thu Lead | Tạo LDP mới (Wizard 3 bước) | Template 5 — LDP Thu Lead (11 sections) | REQ-LDP-023 | DOC-v1.4-18 | Đang ở Bước 3 template Thu Lead | Nhấn "Sửa" ở section 11 "Sticky - Bottom Banner CTA" (sticky-cam) | Load đủ/đúng field: Ảnh nền banner cuối trang, Link URL, Tên section | P3 | UI | NEW |
| SC-LDP-173 | Sửa nội dung section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-024 | DOC-v1.4-20 | Đang ở Bước 3 (template hoặc trang tùy chỉnh) | Nhấn "Sửa" trên 1 section | Mở màn "Sửa nội dung section" với phụ đề "<Tên template> · <Loại section>", chip đầu form hiển thị đúng tên + mô tả + nhãn loại của section đang sửa | P2 | UI | NEW |
| SC-LDP-174 | Sửa nội dung section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-030 | DOC-v1.4-18 | Đang mở màn sửa 1 section bất kỳ | Quan sát trường "Tên section" | MỌI section đều có trường "Tên section" ở đầu form, mặc định trống với placeholder là tên gốc của section (BR10) | P2 | UI | NEW |
| SC-LDP-175 | Sửa nội dung section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-030 | DOC-v1.4-18 | Đang mở màn sửa 1 section | Nhập tên mới vào "Tên section" rồi Lưu section | Quay lại danh sách section, dòng section đó hiển thị theo tên mới vừa đặt | P2 | Functional | NEW |
| SC-LDP-176 | Bật/tắt location | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-031 | DOC-v1.4-18 | Có LDP dùng section họ "Danh sách gói Internet" và section khác loại | Mở màn sửa lần lượt 2 loại section | Toggle "Bật/tắt location" CHỈ xuất hiện ở section thuộc họ Danh sách gói Internet (Products Internet/Wi-Fi 7, Bảng giá Thu Lead, Info-USP Internet theo PRD); các section khác không có | P2 | Functional | NEW |
| SC-LDP-177 | Bật/tắt location | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-031 | DOC-v1.4-18 | Mở màn sửa section có toggle location, chưa từng thao tác | Quan sát trạng thái mặc định, sau đó bật toggle, Lưu section rồi mở lại | Mặc định pristine là TẮT; sau khi bật và lưu thì mở lại vẫn giữ trạng thái BẬT (hiện tại chỉ yêu cầu lưu đúng trạng thái, chưa có tác động hành vi — C-CMS-033) | P3 | Functional | NEW |
| SC-LDP-178 | Sửa nội dung section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-024 | DOC-v1.4-16 | Đang mở màn sửa section và đã chỉnh vài trường | Nhấn "Lưu section" | Thay đổi được lưu ở phạm vi section, hệ thống hiển thị thông báo lưu thành công và quay lại danh sách section | P1 | Functional | NEW |
| SC-LDP-179 | Sửa nội dung section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-024 | DOC-v1.4-16 | Đang mở màn sửa section và đã chỉnh vài trường | Nhấn "Hủy" (hoặc "Quay lại") | Quay lại danh sách section, các thay đổi vừa nhập KHÔNG được lưu | P1 | Functional | NEW |
| SC-LDP-180 | Nền section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-025 | DOC-v1.4-16 | Đang mở màn sửa 1 section có nhóm "Nền section" | Đổi Màu nền và/hoặc Ảnh nền của riêng section đó rồi Lưu | Chỉ nền của section đó thay đổi; màu nền toàn trang (BR07) và nền các section khác không bị ảnh hưởng | P2 | Functional | NEW |
| SC-LDP-181 | Sửa nội dung section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-024 | DOC-v1.4-20 | Đang mở màn sửa section có trường ảnh | Nhấn nút "Upload" cạnh trường ảnh | Mở trình chọn ảnh với 2 tab: chọn từ thư viện media có sẵn và tải ảnh mới lên; chọn xong ảnh được gán vào đúng trường | P2 | Functional | NEW |
| SC-LDP-182 | Rich text editor | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — khung chung | REQ-LDP-030 | DOC-v1.4-18 | Đang mở màn sửa section có trường dùng Rich Text Editor | Nhập nội dung rất dài (>1000 ký tự) và định dạng màu chữ/cỡ chữ rồi Lưu | Không bị chặn bởi giới hạn ký tự (BR04) và định dạng màu/cỡ chữ được lưu đúng (BR9) | P2 | Functional | NEW |
| SC-LDP-183 | Hero Banner | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-026 | DOC-v1.4-18 | Đang mở màn sửa section Hero Banner | Upload ảnh Desktop và ảnh Mobile riêng, cấu hình 2 nút CTA rồi tắt riêng 1 nút | Ảnh Desktop/Mobile lưu độc lập; 2 nút CTA bật/tắt độc lập nhau, nút bị tắt không hiển thị ngoài trang | P1 | Functional | NEW |
| SC-LDP-184 | Hero Banner | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-026 | DOC-v1.4-18 | Đang mở màn sửa section Hero Banner | Chỉ upload ảnh Desktop, để trống ảnh Mobile rồi xem trang trên viewport mobile | Hệ thống tự responsive ảnh Desktop cho mobile, không lỗi/không vỡ ảnh (BR06) | P2 | Functional | NEW |
| SC-LDP-185 | Countdown | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-027 | DOC-v1.4-18 | Template có Countdown Case 1 (dính chân Hero) | Bật checkbox Countdown trong section Hero, nhập đủ Tiêu đề/Nội dung/Thời gian kết thúc/CTA rồi Lưu | Dải Countdown hiển thị dính liền chân Hero Banner với đúng nội dung đã cấu hình | P1 | Functional | NEW |
| SC-LDP-186 | Countdown | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-027 | DOC-v1.4-18 | Template có section Countdown độc lập (Case 2) | Mở màn sửa section Countdown độc lập lần đầu | Checkbox "Bật dải Countdown hẹn giờ độc lập" ở trạng thái pristine mặc định TẮT (section này mặc định tắt) | P2 | Functional | NEW |
| SC-LDP-187 | Countdown | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-027 | DOC-v1.4-18 | Template có cả Countdown Case 1 và Case 2 | Bật đồng thời cả 2 countdown rồi Lưu | Trang hiển thị được cả 2 countdown cùng lúc (Case 1 dính Hero + Case 2 dải độc lập giữa trang) | P2 | Functional | NEW |
| SC-LDP-188 | Countdown | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-027 | DOC-v1.4-18 | Đang mở màn sửa section Countdown | Nhập "Thời gian Countdown kết thúc" là thời điểm trong QUÁ KHỨ rồi Lưu | Hệ thống xử lý nhất quán (chặn kèm cảnh báo hoặc hiển thị countdown đã kết thúc/00:00), không văng lỗi và không hiển thị số âm | P2 | Functional | NEW |
| SC-LDP-189 | Products (PDH) | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-028 | DOC-v1.4-18 | Đang mở màn sửa section Products/Combo lấy data PDH | Thử thêm 1 gói/combo trống thủ công | Hệ thống KHÔNG cho phép thêm gói/combo trống; chỉ cho chọn/đồng bộ sản phẩm từ PDH | P1 | Functional | NEW |
| SC-LDP-190 | Products (PDH) | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-028 | DOC-v1.4-18 | Đang mở màn sửa section Products đã có gói đồng bộ từ PDH | Thử sửa trường "Tên gói" (và "Tên combo" ở Combo camera) | Trường bị disable, không cho chỉnh sửa; các trường còn lại (Giá, Tốc độ, Tính năng, CTA…) vẫn sửa được | P1 | Functional | NEW |
| SC-LDP-191 | Products (PDH) | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-028 | DOC-v1.4-18 | Đang mở màn sửa section Products (giới hạn 100 gói) | Thêm gói tới ngưỡng 100 và thử thêm gói thứ 101 | Cho phép tối đa 100 gói; gói thứ 101 bị chặn kèm thông báo giới hạn | P2 | Functional | NEW |
| SC-LDP-192 | Products (PDH) | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-028 | DOC-v1.4-18 | Đang mở màn sửa section Products có cấu hình Tab | Thêm tab mới, đổi tên tab, tick "Mặc định" cho 1 tab, xóa 1 tab | Tab được thêm/đổi tên/xóa đúng; chỉ 1 tab được đặt mặc định tại một thời điểm và tab mặc định là tab focus khi hiển thị ngoài web | P1 | Functional | NEW |
| SC-LDP-193 | Products (PDH) | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-028 | DOC-v1.4-18 | Section Products đã cấu hình | Cấu hình lần lượt 1 tab rồi ≥2 tab và xem trang ngoài web | Với 1 tab: ẩn hoàn toàn thanh chọn tab, hiển thị thẳng danh sách gói; với ≥2 tab: hiển thị thanh chọn tab cho khách hàng chuyển đổi | P1 | Functional | NEW |
| SC-LDP-194 | Combo camera | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-028 | DOC-v1.4-18 | Đang mở màn sửa section Combo - Chọn mua Camera | Thêm/xóa combo và bỏ tick "Checkbox Hiển thị/Ẩn" của 1 combo rồi Lưu | Combo được thêm/xóa đúng; combo bị bỏ tick không hiển thị ngoài trang nhưng cấu hình vẫn còn trong CMS | P2 | Functional | NEW |
| SC-LDP-195 | FAQ | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-029 | DOC-v1.4-18 | Đang mở màn sửa section FAQ | Thêm câu hỏi qua Dropdown danh mục từ kho FAQ chung và thử nhập text câu hỏi trực tiếp | Chỉ cho chọn/bỏ câu hỏi từ kho FAQ chung theo ID, KHÔNG cho nhập text tự do; tối đa 20 câu hỏi | P1 | Functional | NEW |
| SC-LDP-196 | Video | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-029 | DOC-v1.4-18 | Đang mở màn sửa section Video (Bộ sưu tập Video) | Thêm video tới ngưỡng 10 và thử thêm video thứ 11 | Cho phép tối đa 10 video; video thứ 11 bị chặn kèm thông báo giới hạn | P2 | Functional | NEW |
| SC-LDP-197 | Feedback | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-029 | DOC-v1.4-18 | Đang mở màn sửa section Feedback/Đánh giá khách hàng | Thêm đánh giá tới ngưỡng 10, thử thêm đánh giá thứ 11 và đặt Rating ngoài khoảng 1–5 | Tối đa 10 đánh giá; Rating chỉ nhận giá trị 1–5 sao, giá trị ngoài khoảng bị chặn | P2 | Functional | NEW |
| SC-LDP-198 | Awards | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-029 | DOC-v1.4-18 | Đang mở màn sửa section Awards/Giải thưởng | Thêm giải thưởng tới ngưỡng 10 và thử thêm giải thứ 11 | Cho phép tối đa 10 giải thưởng; giải thứ 11 bị chặn kèm thông báo giới hạn | P3 | Functional | NEW |
| SC-LDP-199 | Compare Wi-Fi 7 | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-029 | DOC-v1.4-18 | LDP Campaign Wi-Fi 7 đã cấu hình section Compare | Cấu hình các hàng tiêu chí so sánh, Lưu rồi ra trang ngoài nhấn nút "FPT Wi-Fi 7 Vượt trội như thế nào?" | Bảng so sánh hiển thị đúng tiêu chí đã cấu hình và nút bật bảng so sánh ở chế độ fullscreen (C-CMS-023) | P2 | Functional | NEW |
| SC-LDP-200 | pricing-sa | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — hành vi đặc thù theo loại | REQ-LDP-029 | DOC-v1.4-18 | Đang mở màn sửa section "Products - Bảng giá gói cước" (pricing-sa) | Thêm tiêu chí kiểu Text và kiểu Yes/No, nhập giá trị cho các gói, sau đó XÓA 1 tiêu chí và kéo thả đổi thứ tự gói | Tiêu chí Yes/No hiển thị dạng tích/X; khi xóa tiêu chí ở danh sách trên thì dữ liệu tương ứng ở từng gói bên dưới cũng bị xóa theo; thứ tự gói thay đổi đúng theo kéo thả | P1 | Functional | NEW |
| SC-LDP-201 | Validate section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — validate trường | REQ-LDP-016 | DOC-v1.4-18 | Đang mở màn sửa 1 section | Nhập 255 ký tự vào 1 trường text thường (VD Tiêu đề section, Tên section, Badge) rồi thử ký tự thứ 256 | 255 ký tự hợp lệ, ký tự thứ 256 bị chặn/báo lỗi (rule maxlength mặc định 255 — C-CMS-014) | P2 | Functional | NEW |
| SC-LDP-202 | Validate section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — validate trường | REQ-LDP-030 | DOC-v1.4-18 | Đang mở màn sửa section có cả trường text thường và trường Rich Text | Nhập >1000 ký tự vào trường Rich Text | Trường Rich Text KHÔNG bị áp giới hạn 255 (BR04) — xác nhận rule maxlength không bị áp nhầm cho editor | P2 | Functional | NEW |
| SC-LDP-203 | Validate section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — validate trường | REQ-LDP-016 | DOC-v1.4-18 | Đang mở màn sửa section có trường upload ảnh | Upload file sai định dạng (VD .txt, .exe, .svg) | Hệ thống chặn upload và hiển thị thông báo sai định dạng | P1 | Functional | NEW |
| SC-LDP-204 | Validate section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — validate trường | REQ-LDP-016 | DOC-v1.4-18 | Đang mở màn sửa section có trường upload ảnh | Upload file ảnh vượt dung lượng tối đa cho phép | Hệ thống chặn upload và hiển thị thông báo vượt dung lượng | P1 | Functional | NEW |
| SC-LDP-205 | Validate section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — validate trường | REQ-LDP-016 | DOC-v1.4-18 | Đang mở màn sửa section có trường URL (CTA/banner/video) | Nhập URL không hợp lệ ("abc def") và chuỗi "javascript:alert(1)" rồi Lưu | Hệ thống chặn/báo lỗi định dạng URL; chuỗi javascript: không được lưu thành link thực thi được | P1 | Functional | NEW |
| SC-LDP-206 | Bảo mật input | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — validate trường | REQ-LDP-038 | DOC-v1.4-18 | Đang mở màn sửa 1 section | Nhập chuỗi <script>alert(1)</script> và </script> vào Tên section / Tiêu đề / Mô tả rồi Lưu section, quay lại và mở lại section | Giá trị được escape, lưu nguyên văn dạng text; không thực thi script, section mở lại vẫn load đủ dữ liệu (không bị hỏng bản ghi) | P1 | Functional | NEW |
| SC-LDP-207 | Validate section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — validate trường | REQ-LDP-016 | DOC-v1.4-18 | Đang mở màn sửa section có trường số (Giá, Thứ tự vị trí, Phần trăm giảm) | Nhập chữ cái, số âm hoặc giá trị vượt ngưỡng hợp lý | Hệ thống chặn/chuẩn hóa giá trị, không lưu dữ liệu số không hợp lệ | P2 | Functional | NEW |
| SC-LDP-208 | Validate section | Tạo LDP mới (Wizard 3 bước) | Màn "Sửa nội dung section" — validate trường | REQ-LDP-016 | DOC-v1.4-16 | Đang mở màn sửa section Sticky Bottom Banner | Để trống trường "Link URL banner" (được đánh dấu bắt buộc) rồi nhấn Lưu section | Hệ thống chặn lưu và báo lỗi bắt buộc nhập tại đúng trường | P2 | Functional | NEW |
| SC-LDP-209 | Lưu nháp | Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | REQ-LDP-035 | DOC-v1.4-16 | Đang ở Bước 3, đã cấu hình một phần nội dung | Nhấn "Lưu nháp" | Hệ thống quay về danh sách LDP, hiển thị thông báo "Đã lưu nháp – Landing Page đã được lưu nháp." và bản ghi mới xuất hiện với trạng thái Nháp | P1 | Functional | NEW |
| SC-LDP-210 | Hoàn thành | Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | REQ-LDP-035 | DOC-v1.4-18 | Đã nhập đủ dữ liệu bắt buộc, đang ở Bước 3 | Nhấn "Hoàn thành" | Hệ thống ghi nhận, tạo đường dẫn route độc lập, lưu chiến dịch, quay về danh sách kèm thông báo xuất bản thành công | P1 | Functional | NEW |
| SC-LDP-211 | Hoàn thành | Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | REQ-LDP-035 | DOC-v1.4-18 | Bỏ trống ít nhất 1 trường bắt buộc ở Bước 2 | Nhấn "Hoàn thành" ở Bước 3 | Hệ thống chặn xuất bản, đưa người dùng về đúng bước/trường còn thiếu và hiển thị lỗi cụ thể | P1 | Functional | NEW |
| SC-LDP-212 | Hoàn thành | Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | REQ-LDP-013 | DOC-v1.4-18 | LDP cấu hình Ngày bắt đầu ở TƯƠNG LAI | Nhấn "Hoàn thành" | LDP được lưu ở trạng thái Tạm ẩn (chưa tới ngày bắt đầu), không hiển thị ngoài website cho tới Ngày bắt đầu | P1 | Functional | NEW |
| SC-LDP-213 | Hoàn thành | Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | REQ-LDP-013 | DOC-v1.4-18 | LDP có thời gian hiện tại nằm trong khoảng hiệu lực (hoặc để trống thời gian) | Nhấn "Hoàn thành" | LDP chuyển trạng thái Đang chạy và hiển thị đúng tại URL route đã cấu hình | P1 | Functional | NEW |
| SC-LDP-214 | URL Route | Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | REQ-LDP-012 | DOC-v1.4-18 | LDP vừa Hoàn thành với URL đã cấu hình | Truy cập đường dẫn fpt.vn/<cấp 1>/<slug> ngoài website | Trang LDP hiển thị đúng nội dung đã dựng tại route độc lập đó | P1 | Integration | NEW |
| SC-LDP-215 | Trạng thái Nháp | Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | REQ-LDP-035 | DOC-v1.4-18 | LDP đang ở trạng thái Nháp | Truy cập URL của LDP đó ngoài website | LDP KHÔNG hiển thị ngoài website (chưa xuất bản) | P1 | Integration | NEW |
| SC-LDP-216 | Redirect hết hạn | Tạo LDP mới (Wizard 3 bước) | Lưu nháp / Hoàn thành (xuất bản) | REQ-LDP-013 | DOC-v1.4-18 | LDP đã quá Ngày kết thúc, có cấu hình "Redirect khi hết hạn" | Truy cập URL của LDP đó ngoài website | Hệ thống chuyển hướng 301 về đúng đường dẫn đã cấu hình (mặc định trang chủ "/" nếu để trống) | P1 | Integration | NEW |
| SC-LDP-217 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Vào màn chỉnh sửa & khóa template | REQ-LDP-036 | DOC-v1.4-20 | Có LDP trạng thái Đang chạy | Mở màn chỉnh sửa LDP đó | Wizard chỉ hiển thị 2 bước "Thông tin trang → Nội dung sections", KHÔNG có bước Chọn Template và vào thẳng bước Thông tin trang | P1 | Functional | NEW |
| SC-LDP-218 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Vào màn chỉnh sửa & khóa template | REQ-LDP-036 | DOC-v1.4-20 | Có LDP trạng thái Nháp | Mở màn chỉnh sửa LDP đó | Wizard hiển thị đủ 3 bước, bắt đầu từ Chọn Template và cho phép đổi sang template khác | P1 | Functional | NEW |
| SC-LDP-219 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Vào màn chỉnh sửa & khóa template | REQ-LDP-036 | DOC-v1.4-20 | Đang chỉnh sửa LDP KHÁC Nháp, ở bước Nội dung sections | Quan sát khu vực header template | Nút "Đổi template" bị ẩn (template đã khóa), chỉ hiển thị tên template hiện tại | P2 | Functional | NEW |
| SC-LDP-220 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Vào màn chỉnh sửa & khóa template | REQ-LDP-036 | DOC-v1.4-20 | Đang chỉnh sửa LDP ở bước Nội dung sections | Nhấn nút quay lại | Quay về bước "Thông tin trang" của chính LDP đó, KHÔNG quay về bước Chọn Template | P2 | Functional | NEW |
| SC-LDP-221 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Load dữ liệu bản ghi cũ | REQ-LDP-036 | DOC-v1.4-18 | Có LDP đã lưu đầy đủ thông tin trang | Mở màn chỉnh sửa và quan sát bước Thông tin trang | Toàn bộ trường được prefill đúng dữ liệu đã lưu: URL Slug (cả 2 cấp), Tên chiến dịch, Mục tiêu trang, Thời gian hiệu lực, Redirect, Màu nền, Meta Title, OG Image, Meta Description | P1 | Functional | NEW |
| SC-LDP-222 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Load dữ liệu bản ghi cũ | REQ-LDP-036 | DOC-v1.4-18 | LDP đã lưu có section được sắp xếp lại thứ tự và có section bị tắt hiển thị | Mở màn chỉnh sửa, vào bước Nội dung sections | Danh sách section giữ đúng thứ tự đã sắp xếp và đúng trạng thái toggle Hiển thị đã lưu | P1 | Functional | NEW |
| SC-LDP-223 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Load dữ liệu bản ghi cũ | REQ-LDP-036 | DOC-v1.4-18 | LDP đã lưu có section được đổi tên và nhập nội dung | Mở màn "Sửa nội dung section" của section đó | Các trường prefill đúng nội dung đã lưu, kể cả "Tên section" đã đổi trước đó | P1 | Functional | NEW |
| SC-LDP-224 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Sửa & lưu (case đặc thù của chỉnh sửa) | REQ-LDP-037 | DOC-v1.4-16 | Đang chỉnh sửa 1 LDP | Sửa nội dung bất kỳ rồi lưu, sau đó quay về danh sách | Cột "Lần sửa cuối" của bản ghi cập nhật ngày hiện tại và tên người dùng đang thao tác | P1 | Functional | NEW |
| SC-LDP-225 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Sửa & lưu (case đặc thù của chỉnh sửa) | REQ-LDP-037 | DOC-v1.4-18 | LDP đang ở trạng thái Đang chạy | Sửa nội dung rồi nhấn Hoàn thành/Lưu | LDP vẫn giữ trạng thái Đang chạy (không tự chuyển về Nháp/Tạm ẩn) và nội dung mới được cập nhật ra website | P1 | Functional | NEW |
| SC-LDP-226 | URL Route | Chỉnh sửa Landing Page (2 bước) | Sửa & lưu (case đặc thù của chỉnh sửa) | REQ-LDP-012 | DOC-v1.4-18 | Đang chỉnh sửa 1 LDP đã có URL | Giữ nguyên URL cũ, chỉ sửa trường khác rồi lưu | Hệ thống KHÔNG báo lỗi trùng URL với chính bản ghi đang sửa (self-exclusion) và lưu thành công | P1 | Functional | NEW |
| SC-LDP-227 | URL Route | Chỉnh sửa Landing Page (2 bước) | Sửa & lưu (case đặc thù của chỉnh sửa) | REQ-LDP-012 | DOC-v1.4-18 | Hệ thống đang có LDP khác dùng URL X | Đổi URL của LDP đang sửa thành đúng URL X rồi lưu | Hệ thống chặn lưu và báo lỗi trùng đường dẫn (BR01) | P1 | Functional | NEW |
| SC-LDP-228 | URL Route | Chỉnh sửa Landing Page (2 bước) | Sửa & lưu (case đặc thù của chỉnh sửa) | REQ-LDP-012 | DOC-v1.4-18 | LDP đã publish và URL cũ đã được chia sẻ/index | Đổi URL sang giá trị mới rồi lưu và truy cập lại URL CŨ | Ghi nhận hành vi thực tế của URL cũ (301 redirect sang URL mới hay trả 404) — **C-CMS-021 còn OPEN**, cần đối chiếu kết luận với BA trước khi chốt kết quả pass/fail | P2 | Integration | NEW |
| SC-LDP-229 | Thời gian hiệu lực | Chỉnh sửa Landing Page (2 bước) | Sửa & lưu (case đặc thù của chỉnh sửa) | REQ-LDP-013 | DOC-v1.4-18 | LDP đang ở trạng thái Đang chạy | Sửa Ngày kết thúc về quá khứ rồi lưu | LDP tự chuyển sang trạng thái Hết hạn và ngừng hiển thị ngoài website theo BR02/BR11 | P1 | Functional | NEW |
| SC-LDP-230 | Chuyển trạng thái | Chỉnh sửa Landing Page (2 bước) | Chuyển Nháp → Đang chạy & thoát không lưu | REQ-LDP-035 | DOC-v1.4-18 | LDP đang ở trạng thái Nháp, nội dung đã hoàn tất | Mở chỉnh sửa và nhấn "Hoàn thành" | LDP chuyển từ Nháp sang Đang chạy (nếu trong hiệu lực) và hiển thị ngoài website (C-CMS-007) | P1 | Functional | NEW |
| SC-LDP-231 | Chuyển trạng thái | Chỉnh sửa Landing Page (2 bước) | Chuyển Nháp → Đang chạy & thoát không lưu | REQ-LDP-035 | DOC-v1.4-18 | LDP đang ở trạng thái Nháp | Mở chỉnh sửa, sửa nội dung rồi nhấn "Lưu nháp" | Nội dung được lưu nhưng LDP vẫn giữ trạng thái Nháp, chưa xuất bản | P2 | Functional | NEW |
| SC-LDP-232 | Chỉnh sửa LDP | Chỉnh sửa Landing Page (2 bước) | Chuyển Nháp → Đang chạy & thoát không lưu | REQ-LDP-036 | DOC-v1.4-20 | Đang chỉnh sửa 1 LDP và đã thay đổi vài trường | Nhấn "Hủy" rồi mở lại bản ghi đó | Các thay đổi chưa lưu KHÔNG được ghi nhận; bản ghi giữ nguyên dữ liệu trước khi sửa | P2 | Functional | NEW |

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| — | Không có (bộ phân tích dựng lại từ đầu, không kế thừa SC cũ) | — | — | — | — | — | Bộ SC cũ tham chiếu tại `_archive/ldp-2026-08-06/test_scenario_map.md` (chỉ để đối chiếu chống rơi coverage, KHÔNG dùng làm baseline) |

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| SC-LDP-001..407 (bộ cũ) | Toàn bộ SC của bộ phân tích LDP cũ | CMS (v1.4 root/ldp) | v1.4 — rebuild 2026-08-06 | Bộ cũ tích lũy qua ~10 lượt update trên 8 nguồn, lệch tài liệu (59 TC còn bám URD PDF đã superseded), đứt truy vết (chỉ 152/433 TC map được SC ID), 2 nguồn viện dẫn đã mất file. Thay bằng bộ mới 232 SC dựng trên `DOC-v1.4-18` + `DOC-v1.4-16` + `DOC-v1.4-20`. ID SC bộ mới đánh lại từ 001, KHÔNG tương thích ID bộ cũ |
