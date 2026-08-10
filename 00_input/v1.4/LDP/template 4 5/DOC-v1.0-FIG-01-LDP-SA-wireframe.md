# DOC-v1.0-FIG-01 — LDP SA (Gói SA) Wireframe

> Nguồn: Figma — trích xuất qua Figma MCP (get_metadata / get_design_context / get_screenshot).
> Ngày trích xuất: 2026-07-23

## Thông tin nguồn
- **Figma URL:** https://www.figma.com/design/RGsSGB6Aeov2FpcYD18Fkz/CMS-Landing-Page-Templates?node-id=1-4
- **File key:** `RGsSGB6Aeov2FpcYD18Fkz`
- **Node ID (canvas):** `1:4` — "Templates 4: Gói SA_Review✅"
- **Node ID (frame chính):** `279:34194` — "Templates 4: Gói SA_In progress... 🔵" (1920 × 6413.81)
- **Đối tượng:** Landing Page template **LDP SA** (FPT Play — Gói SA / Ngoại hạng Anh), truy cập từ menu CMS **Cấu trúc Trang → Landing Page (LDP)** → template `LDP SA`.

## Cấu trúc block (theo thứ tự hiển thị top→bottom, x=0, width=1920)

| # | Block | Node ID | y (px) | height (px) | Loại |
|---|-------|---------|-------:|-------------:|------|
| 1 | Header & top nav | 279:34195 | 0 | 106 | Component dùng chung (instance) |
| 2 | Hero Banner "Deal ngày vàng 18.12" | 901:20279 | 106 | 906 | Static + 2 CTA |
| 3 | Countdown Promo Bar (overlay đáy Hero) | 279:34423 | 778 | 204 | Interactive (countdown + CTA) |
| 4 | Section "Thể thao trực tiếp" (carousel giải đấu) | 279:35383 | 1012 | 1464.2 | Interactive (carousel) |
| 5 | Section "Tận hưởng giải trí đỉnh cao" (bảng giá gói cước) | 1095:20497 | 2476.2 | 963 | Interactive (carousel + CTA) |
| 6 | Section "Trải nghiệm giải trí đỉnh cao" (privileges) | 279:35959 | 3439.2 | 689 | Static (feature cards) |
| 7 | Section "380 trận Ngoại hạng Anh" (BLV) + FAQ + Contact | 279:36009 | 4128.2 | 1464 | Interactive (accordion) |
| 8 | Promo strip cuối trang | 901:20280 | 5592.2 | 179.6 | Static + CTA |
| 9 | Footer | 279:34422 | 5771.8 | 642 | Component dùng chung (instance) |

## Nội dung trích xuất theo block

### 1. Header & top nav (shared component)
- Top bar: "Khách hàng cá nhân" (active) / "Khách hàng doanh nghiệp", location "Hồ Chí Minh", "Đăng nhập"
- Main nav: logo "FPT Telecom", "Sản phẩm dịch vụ" (dropdown), "Tin tức", "Đặc quyền hội viên" (dropdown), "Thanh toán & hỗ trợ" (dropdown)

### 2. Hero Banner
- Headline: "Deal ngày vàng 18.12"
- Sub-headline: "Chốt Ngoại hạng Anh rinh cam"
- CTA: "Đăng ký ngay" (primary, cam), "Nhận tư vấn" (secondary, xanh)
- Background: hình cầu thủ bóng đá + thiết bị FPT (Router, Camera, Box, Tablet)

### 3. Countdown Promo Bar (overlay đáy Hero)
- Icon quà tặng + Title: "Ưu đãi duy nhất 18.12"
- Sub: "Tận hưởng không gian giải trí đỉnh cao"
- Countdown: "83 : Giờ — 36 : phút — 16 : Giây" (3 ô số + label)
- CTA: "Đăng ký ngay"

### 4. Section "Thể thao trực tiếp - Không bỏ lỡ một giây nào"
- Sub: "Bản quyền trực tiếp — HD/4K — Bình luận tiếng Việt/Anh"
- Carousel 4 card (có nút prev/next `<` `>`):
  1. "Ngoại hạng Anh 2025/26" — Trực tiếp toàn bộ trận đấu 4K / Highlight sớm nhất / 20+ BLV chuyên nghiệp
  2. "V.League - Giải bóng đá Việt Nam" — (3 bullet tương tự)
  3. "FA Cup - Giải bóng đá Anh" — (3 bullet tương tự)
  4. "NBA - Giải bóng rổ hàng đầu thế giới" — Xem trực tiếp/xem lại/highlight, khoảnh khắc ấn tượng, "Full HD - Miễn phí"

- Section con "Giải trí toàn diện - Hơn cả thể thao"
  - Sub: "Cả gia đình đều có nội dung yêu thích - chỉ một gói duy nhất xem trọn vẹn"
  - Tabs filter: "Phim bộ hot" (active mặc định), "Điện ảnh Âu Mỹ đỉnh cao", "Anime hot"
  - Carousel poster phim (6 hiển thị + nút prev/next): Bạch Nhật Đề Đăng, Gã Điên (phần 1), Đệ Nhất Trạng Nguyên, Lính Mới (Phần 6), Những Người Bạn - Mùa..., Lính Mới (Phần 5)
  - CTA: "Đăng ký ngay"

### 5. Section bảng giá gói cước
- Headline: "Tận hưởng không gian giải trí đỉnh cao, sắc nét với FPT Play"
- Sub: "Từ Ngoại hạng Anh đến các giải đấu thể thao hàng hàng đầu thế giới"
- Bảng so sánh (carousel, có nút prev/next), cột trái = "Thông tin gói cước" (label hàng): Giá gói/tháng, Xem Ngoại hạng Anh, Nền tảng hỗ trợ, Thể thao giải trí, Gần 100 kênh truyền hình, Kho phim đa dạng, Chất lượng xem (1080p/4K thử nghiệm)
- Cột gói **V.VIP2** (badge "Gói phổ biến nhất"): 150.000đ (Mua 3 tháng còn 133k/tháng), xem đồng thời 2 thiết bị, TV/Box/Mobile/Web, đồng thời 5 thiết bị (✓✓), CTA "Đăng ký ngay"
- Cột gói **V.VIP1**: 120.000đ (Mua 3 tháng còn 99k/tháng), xem trên 1 thiết bị, TV/Box/Mobile/Web, đồng thời 5 thiết bị (✓✗), CTA "Đăng ký ngay"
- Có nút `<` `>` hai bên bảng → gợi ý còn gói khác ngoài 2 gói hiển thị (số lượng thực tế chưa xác nhận được từ node metadata — xem Clarification).

### 6. Section "Trải nghiệm giải trí đỉnh cao" (privileges)
- Sub: "Không gian giải trí bất tận, sắc nét từng khung hình ngay tại ngôi nhà bạn"
- 4 feature card: "120+ Kênh truyền hình", "Chất lượng 4K-HDR" (viền màu khác — nổi bật hơn 3 card còn lại), "Kho phim độc quyền", "Đa nền tảng" — mỗi card có icon + mô tả ngắn
- Ảnh minh hoạ bên phải (cầu thủ + thiết bị, cùng asset với Hero)

### 7. Section BLV + FAQ + Contact
- Headline: "Thưởng thức trọn 380 trận đấu Ngoại hạng Anh"
- Sub: "Cùng dàn BLV đẳng cấp từ FPT Play"
- 8 card BLV: Anh Quân, **Biên Cương** (viền vàng nổi bật — khác các card còn lại), Hoàng Hải, Linh Nắng, Nguyễn Thông, Phương Huyền, Quang Long, Quý Long
- FAQ "Câu hỏi thường gặp" — accordion 5 câu hỏi, mặc định 2 câu đầu mở (icon `-`), 3 câu sau đóng (icon `+`):
  1. "Xem Ngoại Hạng Anh ở đâu là chính thống?" (mở)
  2. "Combo Internet FPT + FPT Play VIP Ngoại Hạng Anh bao gồm những gì?" (mở)
  3. "Combo Internet FPT Play VIP phù hợp với những ai?" (đóng)
  4. "Lắp đặt Combo Internet FPT + FPT Play VIP mất bao lâu?" (đóng)
  5. "Xem Ngoại Hạng Anh trên Combo Internet FPT Play VIP được mấy thiết bị cùng lúc?" (đóng)
- Card hỗ trợ "Bạn cần hỗ trợ thêm" — "Đội ngũ FPT sẵn sàng đồng hành cùng bạn": Hotline 1900 6600, Website fpt.vn, "Hỗ trợ 24/7"

### 8. Promo strip cuối trang
- "Ưu đãi duy nhất 18.12 - Số lượng có hạn" / "Tận hưởng không gian giải trí đỉnh cao" / CTA "Đăng ký ngay"

### 9. Footer (shared component)
- Logo "FPT Telecom" + social icons (Hi, YouTube, Instagram, Zalo, Facebook) + Hotline 1900 6600
- Giấy chứng nhận ĐKDN, giấy phép viễn thông, thông tin công ty (địa chỉ, email, điện thoại, người đại diện), badge "Đã thông báo Bộ Công Thương"
- 3 cột link: "Về FPT Telecom", "Khách hàng FPT Telecom", "Sản phẩm dịch vụ"

## Cập nhật 2026-07-23 — phát hiện thêm sau khi rà lại toàn bộ canvas (section 376:8500)

Lần trích xuất đầu chỉ khảo sát frame `279:34194` (frame desktop đầu tiên tìm thấy). Section `376:8500` thực tế còn 3 frame khác chưa khảo sát:

| Node ID | Tên | Width | Ghi chú |
|---------|-----|-------|---------|
| `901:26035` | "Templates 4: Gói SA_In progress... 🔵" | 1920 | Bản nháp/iteration khác của desktop, cấu trúc tương tự `279:34194` nhưng khác chiều cao từng block — **chưa xác nhận đây là bản cũ hay bản song song đang thử nghiệm**, chưa dùng làm nguồn phân tích (rủi ro 2 bản desktop không đồng nhất — xem Clarification mới) |
| `946:28659` | **Mobile** | 375 | Breakpoint mobile đầy đủ, mirror nội dung desktop nhưng có khác biệt layout thật sự — xem bảng dưới |
| `946:40523` | Form thu lead (desktop) | 1920×1080 | Modal popup hiện ra khi click CTA — **resolve Clarification C-LDPSA-5** |
| `946:41414` | Form thu lead (mobile) | 375×812 | Cùng nội dung, layout mobile |

### Nội dung "Form thu lead" (giải Clarification C-LDPSA-5)
Modal overlay (nền mờ phía sau), không phải điều hướng sang trang khác:
- Tiêu đề: "NHẬN TƯ VẤN MIỄN PHÍ", sub "Nhận ưu đãi tốt nhất hôm nay"
- 3 field: "Nhập họ và tên *" (required), "Nhập số điện thoại *" (required), "Chọn khu vực **" (dropdown, required)
- CTA submit: "Đăng ký tư vấn"
- Icon đóng (X) góc trên phải
- Khớp đúng với "Cấu hình Popup Form tư vấn chung" đã thấy trong CMS (DOC-v1.0-CMS-01 §3) — cùng 1 popup dùng chung cho khả năng cao TẤT CẢ CTA "Đăng ký ngay" lẫn "Nhận tư vấn" trên trang (chưa xác nhận 100% có phân biệt CTA nào mở popup nào riêng, nhưng không có bằng chứng ngược lại — coi là resolved cho mục đích viết TC hiện tại).

### Khác biệt Mobile vs Desktop (breakpoint 375px, node `946:28659`)
| Block | Desktop | Mobile |
|-------|---------|--------|
| Countdown Promo Bar | Overlay đè lên đáy Hero Banner | Block độc lập, nằm GIỮA Sports carousel và Entertainment (không đè lên Hero) |
| Sports + Entertainment | 2 section carousel riêng biệt | Gộp trong 1 khối cuộn dọc, mỗi carousel con vẫn cuộn ngang riêng |
| Pricing table | Nhiều cột cạnh nhau + nút prev/next 2 bên | Card cuộn ngang, chỉ thấy trọn 1 card/lần (V.VIP1 bị cắt cạnh phải khi V.VIP2 đang active) |
| FAQ accordion | Mặc định 2 câu đầu mở | Mặc định **chỉ 1 câu đầu mở** (khác desktop) |
| Các block còn lại (Header, Hero, Privileges, BLV, Promo strip cuối, Footer) | — | Nội dung tương đương, chỉ đổi layout 1 cột |

## Điểm chưa rõ (đưa vào Clarifications ở MEMORY.md §6)
- Hành vi countdown khi về 00:00:00 (ẩn bar / hiện thông báo hết hạn / disable CTA?) — wireframe tĩnh không thể hiện.
- Border nổi bật khác màu ở card "Chất lượng 4K-HDR" (privileges) và card "Biên Cương" (BLV) — style tĩnh "featured" hay trạng thái tương tác (hover/selected)?
- FAQ accordion: mở nhiều item cùng lúc được hay mở 1 item tự đóng item khác?
- Đích đến khi click các CTA "Đăng ký ngay" / "Nhận tư vấn" (điều hướng trang nào, mở modal, hay form khác)?
- Bảng giá gói cước: tổng số gói thực tế đằng sau carousel (chỉ thấy 2/nhiều gói qua node metadata).
- Wireframe chỉ có breakpoint desktop (1920px) — chưa có mobile/tablet. **[Cập nhật 2026-07-23: SAI — có breakpoint Mobile (375px) tại node 946:28659, đã bổ sung phân tích ở trên]**
- Có 2 frame desktop trùng tên "Templates 4: Gói SA_In progress... 🔵" (`279:34194` đã dùng làm nguồn phân tích, và `901:26035` chưa khảo sát) với chiều cao từng block hơi khác nhau — chưa xác nhận bản nào là canonical hiện tại, chưa loại trừ khả năng 2 bản lệch nhau do 1 bản là draft cũ.
