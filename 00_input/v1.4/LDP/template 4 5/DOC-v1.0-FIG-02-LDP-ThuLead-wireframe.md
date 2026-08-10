# DOC-v1.0-FIG-02 — LDP Thu Lead Wireframe

> Nguồn: Figma — trích xuất qua Figma MCP (get_metadata / get_screenshot).
> Ngày trích xuất: 2026-07-23

## Thông tin nguồn
- **Figma URL:** https://www.figma.com/design/RGsSGB6Aeov2FpcYD18Fkz/CMS-Landing-Page-Templates?node-id=1-5
- **File key:** `RGsSGB6Aeov2FpcYD18Fkz`
- **Node ID (canvas):** `1:5` — "Templates 5: Thu Lead_Gói SA_Review✅"
- **Node ID (frame chính, canonical):** `479:23222` — "Templates 5: Thu Lead_ In progress... ✅" (1920 × 6010.6) — chọn làm nguồn chính vì hiển thị đầy đủ nội dung khi screenshot (frame `510:26055` trong wrapper "CTA Bar" là bản draft thứ 2, cùng nội dung + thêm dải ticker khuyến mãi/live — xem Clarification C-LDPTL-1)
- **Đối tượng:** Landing Page template **LDP Thu Lead** (tối ưu chuyển đổi thu thập lead — CTA đăng ký/tư vấn dày đặc, có social proof), truy cập từ CMS menu Cấu trúc Trang → Landing Page (LDP) → template `LDP Thu Lead`.
- **Frame liên quan khác trong cùng section (`510:27303`):**
  - `946:34217` — Form thu lead (desktop, 1920×1080) — popup lead-capture, cùng mẫu với LDP SA
  - `946:42889` — Form thu lead (mobile, 375×812)
  - `946:43672` — Mobile (375×7215) — breakpoint mobile đầy đủ
  - `553:18974` — Pop_up "So sánh gói cước" (2533×1280) — popup bảng so sánh gói, có bản mobile con bên phải

## Cấu trúc block (theo thứ tự hiển thị top→bottom, canonical frame `479:23222`)

| # | Block | Nội dung tóm tắt | Loại |
|---|-------|-------------------|------|
| 1 | Top Header — dải khuyến mãi | "🎁 Tặng ngay Modem Wi-Fi 6 trị giá 2.000.000đ + Miễn phí lắp đặt · Đăng ký ngay" (link) | Static + CTA link |
| 2 | Header & Nav (component dùng chung) | Giống Header LDP SA: logo, Sản phẩm dịch vụ / Tin tức / Đặc quyền hội viên / Thanh toán & hỗ trợ | Shared component |
| 3 | Hero Banner + CTA | "GIẢM NGAY 50K — THANH TOÁN ONLINE TẠI FPT.VN VÀ HI FPT / ÁP DỤNG KHI MUA GÓI INTERNET VÀ CAMERA FPT", CTA chính "ĐĂNG KÝ NGAY", text phụ "ƯU ĐÃI ÁP DỤNG ĐẾN HẾT 31/05" | Static + 2 CTA |
| 4 | Social Proof chạy chữ (Live ticker) | Dải cuộn ngang liên tục: "🟢 Live · Trần Phương Tuấn (HCM) vừa đăng ký gói Sky 1Gbps · Đào Duy Tèo (HN)... · Nguyễn Hoàng Long (HCM)... · Minh Khanh (Đà Nẵng)..." (ẩn 1 phần SĐT theo mô tả CMS) | Dynamic ticker |
| 5 | Danh sách gói Internet | "Chọn gói phù hợp giá tốt tại [Chọn khu vực]" + 3 tab ("Internet gia đình" active, "Combo Internet truyền hình", "Internet doanh nghiệp") + carousel 4 gói (FPT Speed X2/X2 Pro/X10/X10 Pro), mỗi card: ảnh, tên gói, giá/tháng, tốc độ Down/Up, 3-4 bullet feature, 2 CTA ("Nhận tư vấn" text link + "Mua ngay" button). Link "Bảng so sánh gói cước" (mở popup #6) | Interactive (tab + carousel) |
| 6 | Popup So sánh gói cước | Modal "So sánh các gói Internet phổ biến" — bảng 5 gói (Internet GIGA, GIGA F1, SKY, SKY F1, Combo F-Game) × 6 hàng tiêu chí (Tốc độ, Thiết bị đi kèm, Ưu đãi cước, Số thiết bị, Ưu điểm/phù hợp, nút Đăng ký "Mua ngay"), ghi chú giá thay đổi theo khu vực/thời gian + hotline 1900.6600 | Modal, interactive |
| 7 | Giá ưu đãi, nhiều tiện ích | 4 feature card: "Tốc độ băng thông lên đến 1Gbps", "Wi-Fi 6 phủ sóng toàn ngôi nhà bạn", "Độ trễ cực thấp chỉ khoảng 0,016s", "Hỗ trợ kỹ thuật 24/7 tận nơi" (icon + tiêu đề + mô tả) | Static |
| 8 | Hướng dẫn thủ tục | 3 step card: "Chuẩn bị giấy tờ", "Thanh toán 299.000đ", "Lắp đặt dịch vụ" (icon + tiêu đề + mô tả) + 2 CTA cuối ("Đăng ký ngay" + "Nhận tư vấn") | Static + CTA |
| 9 | Review Internet FPT có gì HOT | Carousel video (4-5 thumbnail có nút play + pagination "1/3", nút prev/next) | Interactive carousel |
| 10 | Khách hàng nói gì sau khi lắp đặt | Carousel testimonial (tên KH + khu vực + review text + rating sao, pagination "1/3", nút prev/next) | Interactive carousel |
| 11 | FAQ Accordion | "Câu hỏi thường gặp" — 5 câu hỏi, mặc định 2 câu đầu mở ("Wi-Fi 7 trên hạ tầng XGS-PON là gì?", "Wi-Fi 7 có phù hợp cho nhu cầu gia đình và doanh nghiệp không?"), 3 câu đóng | Interactive accordion |
| 12 | Card hỗ trợ liên hệ | "Bạn cần hỗ trợ thêm" — Hotline 1900 6600, Website fpt.vn, "Hỗ trợ 24/7" (cạnh FAQ, cùng mẫu LDP SA) | Static |
| 13 | Sticky Bottom Bar (Promo cuối) | "Giảm thêm 50k khi thanh toán online! / Số lượng có hạn - Mua ngay để nhận ưu đãi", CTA "Đăng ký nhận ưu đãi" | Static + CTA |
| 14 | Footer (component dùng chung) | Giống Footer LDP SA: logo, social icons, hotline, pháp lý, 3 cột link | Shared component |

## Popup Form thu lead (chung với LDP SA)
- Tiêu đề: "NHẬN TƯ VẤN MIỄN PHÍ", sub "Nhận ưu đãi tốt nhất hôm nay"
- 3 field: Họ và tên*, Số điện thoại*, Chọn khu vực**
- CTA submit: "Đăng ký tư vấn"

## Khác biệt Mobile vs Desktop (breakpoint 375px, node `946:43672`)
| Điểm | Desktop | Mobile |
|------|---------|--------|
| Tiêu đề section Danh sách gói | "Chọn gói phù hợp giá tốt tại [khu vực]" | "Gói cước ưu đãi FPT Internet tại [khu vực]" (khác chuỗi) |
| Tab danh mục gói | "Internet gia đình" (active), "Combo Internet truyền hình", "Internet doanh nghiệp" | "Internet cá nhân" (active), "Internet gia đình", "Combo Internet truyền hình" (khác nhãn + thứ tự) |
| Carousel gói cước | 4 card cùng lúc | 1 card/lần, pagination "1/4" |
| Ảnh Hero | 1920×774px | 375×732px (xác nhận qua CMS editor) |

> Khác biệt tab labels desktop/mobile — xem Clarification C-LDPTL-2 (chưa rõ có phải lỗi đồng bộ giữa 2 breakpoint hay chủ đích).

## Điểm chưa rõ (Clarifications)
- **C-LDPTL-1:** Có 2 frame desktop cùng nội dung trong Figma (`479:23222` canonical đã chọn, `510:26052`/`510:26055` bản draft "CTA Bar" thêm dải ticker) — tương tự tình huống đã gặp ở LDP SA (C-LDPSA-12).
- **C-LDPTL-2:** Nhãn tab danh mục gói khác nhau giữa desktop và mobile ("Internet gia đình" active desktop vs "Internet cá nhân" active mobile) — chưa rõ chủ đích hay lỗi đồng bộ thiết kế.
- **C-LDPTL-3:** CMS mô tả section "Ưu đãi, tiện ích" hỗ trợ "6 chỉ số" nhưng wireframe chỉ hiển thị 4 card — chưa rõ giới hạn thực tế (4 cố định hay tối đa 6, hiện chỉ cấu hình 4).
- **C-LDPTL-4:** CTA "Đăng ký ngay"/"Mua ngay" có field URL riêng biệt trên CMS (vd Hero CTA chính = `/dang-ky`, CTA phụ = `#cac-goi-cuoc` anchor scroll, gói cước CTA chính = `#` placeholder) — KHÁC với giả định "luôn mở Popup Form tư vấn chung" đã áp dụng cho LDP SA. Cần xác nhận: CTA nào mở popup, CTA nào điều hướng trang thật `/dang-ky`, CTA nào chỉ scroll anchor trong trang.
