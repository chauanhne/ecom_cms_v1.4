# DOC-v1.0-CMS-01 — FPT CMS Admin: Landing Page (LDP) Management

> Nguồn: File HTML tĩnh (mockup CMS admin) do user cung cấp — trích xuất qua Chrome MCP.
> Ngày trích xuất: 2026-07-23

## Thông tin nguồn
- **File:** `FPT CMS Admin - Standalone.html` (thư mục `FPT CMS Content Management`)
- **Màn hình:** CMS → Cấu trúc Trang → **Landing Page (LDP)** — danh sách + wizard tạo/sửa 3 bước (Chọn Template → Thông tin trang → Nội dung sections)
- **Đối tượng:** Cấu hình admin phía sau, quyết định nội dung/trạng thái hiển thị của các trang LDP (bao gồm LDP SA) ở phía frontend — bổ sung cho DOC-v1.0-FIG-01 (chỉ có UI frontend tĩnh).

## 1. Danh sách Landing Page — cột dữ liệu
| Cột | Giá trị quan sát | Ghi chú |
|-----|-------------------|---------|
| Tên trang (Campaign) | vd "Sự kiện FPT Play 2026" | + loại campaign phụ (Lead Gen/Sự kiện-Branding/...) |
| Template | vd "LDP SA" (badge màu) | Gán 1 template cố định cho mỗi LDP |
| URL | vd `/fpt-play-2026` | Slug công khai |
| Thời gian hiệu lực | vd `01/01/26 – 31/01/26` | Khoảng ngày bắt đầu–kết thúc |
| Lần sửa cuối | ngày + người sửa | Audit |
| **Trạng thái** | `Đang chạy` (xanh) / `Hết hạn` (đỏ) / `Nháp` (xám) | Suy ra từ Thời gian hiệu lực + cờ publish, không phải field nhập tay trực tiếp (cần xác nhận) |
| **Hiển thị** | Toggle ON (chỉ có ở dòng `Đang chạy`) / `—` (dòng `Hết hạn`, `Nháp` không có toggle) | Cột riêng biệt với Trạng thái — ý nghĩa chính xác vs Trạng thái chưa rõ (Clarification) |

## 2. Wizard tạo/sửa LDP — Bước 2 "Thông tin trang"
- **URL Slug**: chọn Level 1 (danh mục) + nhập Level 2, preview `fpt.vn/<level1>/<level2>`
- **Tên chiến dịch*** (required), **Mục tiêu trang*** (required, vd Lead Gen/Bán gói cước)
- **Thời gian hiệu lực**: Ngày bắt đầu / Ngày kết thúc (date picker)
- **Redirect khi hết hạn**: URL nhập tay — trang sẽ redirect tới đây khi ngoài Thời gian hiệu lực
- **Màu nền toàn trang**: color picker + hex input (vd `#0a1628`)
- **SEO**: Meta Title, Meta Description, OG Image (upload ảnh 1200×630px) — có preview dạng Google search snippet

## 3. Wizard tạo/sửa LDP — Bước 3 "Nội dung sections" (riêng Template LDP SA)
Label hiển thị: "Template: LDP SA (FPT Play) (10 sections)" — nhưng danh sách hiển thị **9 section** có thể toggle (chênh lệch 1 so với label, cần xác nhận — có thể tính cả Header/Footer cố định là section thứ 10, hoặc lỗi label).

| # | Section | Nội dung tóm tắt | Loại (badge) |
|---|---------|-------------------|--------------|
| 01 | Hero Banner khuyến mãi | Ảnh nền fullscreen, Ảnh thiết bị, Nút CTA chính & phụ | Hero |
| 02 | Dải Countdown độc lập (Case 2) | Ưu đãi theo thời gian, bộ đếm giờ ngược, CTA | Countdown |
| 03 | Thể thao trực tiếp | Danh sách giải đấu, lịch thi đấu, poster | Sports |
| 04 | Trải nghiệm giải trí đỉnh cao | Tiêu đề, mô tả phụ, ảnh minh hoạ bên phải, 4 đặc điểm (icon, tiêu đề, mô tả ngắn) | Experience |
| 05 | Danh mục nội dung giải trí | 3 tab danh mục, upload banner & title mỗi tab | Categories |
| 06 | Bảng giá & Đăng ký | Giá gói, text khuyến mãi, điều kiện ưu đãi, nút đăng ký | Pricing |
| 07 | Bình luận viên & chuyên gia | Danh sách BLV, ảnh đại diện, tên, chức danh | Experts |
| 08 | FAQ & hỗ trợ thêm | Accordion câu hỏi, hotline, website, khung hỗ trợ | FAQ |
| 09 | Sticky ưu đãi cuối trang | Thanh ưu đãi màu cam, icon quà, tiêu đề, nút "Mua ngay" | Sticky |

Mỗi section có: **drag handle** (kéo thả đổi thứ tự) · **toggle "Hiển thị"** (bật/tắt riêng từng section) · **icon "Sửa nội dung"** (mở editor chi tiết).

Cuối danh sách có khối **"Cấu hình Popup Form tư vấn chung"** — Tiêu đề Popup mặc định: **"NHẬN TƯ VẤN MIỄN PHÍ"** — áp dụng khi user click CTA "Nhận tư vấn" trên frontend.

## 4. Editor chi tiết section "Bảng giá & Đăng ký" (Pricing)
- **Màu nền section** (hex, vd `#111112`)
- **Tiêu đề section**: text (vd "Tận hưởng không gian giải trí đỉnh cao")
- **Mô tả section**: textarea (tuỳ chọn)
- **Quản lý tiêu chí** (6 tiêu chí quan sát được — danh sách hàng "Thông tin gói cước" dùng chung cho MỌI gói cước bên dưới):
  - Mỗi tiêu chí có: **Tên tiêu chí** (text, kéo thả đổi thứ tự) + **Phân loại nhập** (dropdown: `Text` / `Yes/No`) + xoá
  - Quan sát: "Xem ngoại hạng anh" (Text), "Nền tảng hỗ trợ" (Text), "Thể thao giải trí" (Yes/No), "Gần 100 kênh truyền hình" (Text), "Kho phim đa dạng" (Yes/No, suy luận), + 1 tiêu chí nữa (tổng 6, chưa cuộn hết)
- **Card từng gói cước** (collapsible, kéo thả đổi thứ tự, có badge trạng thái "Đang hiển thị"):
  - **Tên gói*** (required) — quan sát được: "FPT Play Basic" (gói thứ 3, KHÔNG có trong wireframe Figma DOC-v1.0-FIG-01 chỉ có V.VIP2/V.VIP1)
  - **Badge nhãn** (vd "PHỔ BIẾN", "ĐỀ XUẤT") — toggle bật/tắt riêng từng gói
  - **Giá hiển thị** (text, vd "90.000đ")
  - **Text highlight** (giá gạch ngang/so sánh, vd "120.000đ")
  - **Thứ tự vị trí** (số nguyên — quyết định thứ tự cột/slide trên carousel frontend)
  - **Thông tin gói cước**: 1 dòng giá trị cho mỗi tiêu chí đã khai báo ở "Quản lý tiêu chí" — ô nhập text (nếu tiêu chí = Text) hoặc toggle Có/Không (nếu tiêu chí = Yes/No)

## 5. Template LDP Thu Lead — bổ sung 2026-07-23 (phục vụ phân tích module LDP-THULEAD)

### 5.1 Danh sách section (wizard bước 3, "Template: LDP Thu Lead (10 sections)" — nhãn lệch 1 so với 11 dòng thực tế, cùng kiểu lệch đã thấy ở LDP SA)

| # | Section | Nội dung tóm tắt | Badge |
|---|---------|-------------------|-------|
| 01 | Top Header - Khuyến mãi | Dải thông báo trên cùng trang: icon, nội dung ưu đãi, nút CTA | TopHeader |
| 02 | Hero banner + CTA | Title ưu đãi độc quyền, Subtitle, Form điền thông tin nhanh nhận quà | Hero |
| 03 | Social Proof chạy chữ | Chạy chữ ngang thông tin khách hàng vừa đăng ký thành công (ẩn SĐT) | Social |
| 04 | Danh sách gói Internet | Hiển thị danh sách gói cước Internet theo tab, kéo sắp xếp | Products |
| 05 | So sánh các gói Internet | Bảng so sánh gói theo tiêu chí: tốc độ, thiết bị, ưu đãi, số thiết bị... + hàng nút đăng ký | PkgCompare |
| 06 | Ưu đãi, tiện ích | 6 chỉ số: icon + text (tốc độ, số khách hàng, đánh giá sao...) | Stats |
| 07 | Video Review FPT Internet | Tiêu đề section, danh sách video (thumbnail + link YouTube) | Media |
| 08 | Đánh giá khách hàng | Khách hàng nói gì sau khi lắp đặt? (Slider) | Rating |
| 09 | Hướng dẫn thủ tục đăng ký | Các bước đăng ký FPT Internet | Steps |
| 10 | FAQ Accordion | Giải đáp thắc mắc về điều kiện hưởng khuyến mãi, cam kết sử dụng | FAQ |
| 11 | Sticky Bottom Bar | Thông điệp khuyến mãi kèm nút đăng ký nhanh dưới chân trang | Sticky |

+ khối "Cấu hình Popup Form tư vấn chung" (dùng CHUNG với LDP SA — cùng 1 config toàn hệ thống, tiêu đề mặc định "NHẬN TƯ VẤN MIỄN PHÍ").

Màu nền toàn trang mặc định: `#ffffff` (khác LDP SA `#0a1628`).

### 5.2 Editor "Hero banner + CTA" — phát hiện quan trọng về hành vi CTA

- **Ảnh Desktop (1920×774px)** + **Ảnh Mobile (375×732px)** — 2 field riêng biệt theo breakpoint (khớp đúng kích thước quan sát trong Figma Mobile)
- **NÚT HÀNH ĐỘNG (CTA)** — toggle Hiển thị riêng
- **CTA chính — Text:** "Đăng ký ngay" · **CTA chính — URL:** `/dang-ky` (đường dẫn trang thật, KHÔNG phải cấu hình "mở popup")
- **CTA phụ — Text:** "Nhận tư vấn" · **CTA phụ — URL:** `#cac-goi-cuoc` (anchor scroll tới section Danh sách gói Internet trong cùng trang)
- **Quan trọng:** Không có Title/Subtitle text field nào lộ ra trong editor này dù mô tả section ghi "Title ưu đãi độc quyền, Subtitle" — có thể do đây là mockup rút gọn.

### 5.3 Editor "Danh sách gói Internet" — liên kết trực tiếp module SKU (Product Hub)

- **Nền section:** chọn Màu nền / Ảnh nền (palette màu có sẵn + hex tuỳ chỉnh, mặc định `#fffbeb`)
- **Tiêu đề section:** "Chọn gói phù hợp với bạn" (khác chuỗi quan sát trên wireframe Figma "Chọn gói phù hợp giá tốt tại...")
- **CÁC TAB GÓI CƯỚC:** nhiều tab (quan sát "Tab: Cá nhân" bật Mặc định, "Tab: Gia đình" tắt Mặc định), mỗi tab có Tên tab riêng
- **GÓI HIỂN THỊ mỗi tab:** danh sách gói dạng checkbox, **tham chiếu trực tiếp mã SKU thật** từ module "Thông tin sản phẩm" (Product Hub) — quan sát `G1 Internet Giga / INT-GIGA`, `G2 Internet Sky / INT-SKY` (khớp đúng SKU đã thấy ở màn "Thông tin sản phẩm (SKUs)"). Kéo-thả sắp xếp thứ tự gói trong tab.
- **Khi chọn 1 gói để sửa, field hiển thị:**
  - Ảnh Desktop/Mobile riêng cho card gói
  - **"🔒 Tên gói đồng bộ tự động từ Product Hub - Chỉ đọc"** — Tên gói KHÔNG sửa được trực tiếp ở đây, đồng bộ 1 chiều từ SKU catalog
  - **Giá cước:** field TỰ DO chỉnh sửa (quan sát "165.000đ/tháng" cho Internet Giga — LỆCH so với giá gốc SKU "215.000đ" trong "Thông tin sản phẩm" → xác nhận đây là giá khuyến mãi riêng cho landing page, override giá SKU gốc, không đồng bộ tự động)
  - Tốc độ Download/Upload, Icon Tốc độ (%) — tự do chỉnh
  - CTA chính/phụ Text + URL riêng từng gói (quan sát CTA chính "Đăng ký ngay" → URL `#` placeholder, chưa cấu hình)

## 6. Phát hiện quan trọng (ảnh hưởng phân tích trước đó)
- **Xác nhận một phần C-LDPSA-7**: Pricing section KHÔNG chỉ giới hạn 2 gói như wireframe Figma thể hiện — CMS hỗ trợ N gói cước (đã thấy gói thứ 3 "FPT Play Basic" 90.000đ chưa từng xuất hiện trong Figma). Carousel prev/next trên frontend nhiều khả năng có thật ≥3 gói, không chỉ 2.
- **Điều chỉnh giả định cũ (RISK-LDPSA-03 / TC-033/036)**: Chưa quan sát được liên kết trực tiếp giữa Pricing section và module "Thông tin sản phẩm (SKUs)" (màn hình CMS khác) — dữ liệu gói cước có vẻ nhập tay độc lập ngay trong LDP builder, KHÔNG chắc chắn đồng bộ tự động từ SKU catalog. Cần xác nhận thêm (Clarification mới).
- **Resolve một phần C-LDPSA-5**: CTA "Nhận tư vấn" mở Popup Form có tiêu đề cấu hình sẵn "NHẬN TƯ VẤN MIỄN PHÍ" — xác nhận đây là action "mở popup", không phải điều hướng trang khác. Các CTA "Đăng ký ngay" (7 vị trí) vẫn CHƯA rõ đích đến cụ thể trong phạm vi các màn hình đã xem.
