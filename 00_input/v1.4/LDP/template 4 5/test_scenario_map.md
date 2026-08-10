# Test Scenario Map — v1.0

## Tổng quan
- Tổng số scenarios: 109 (NEW: 109, MODIFIED: 0, CARRIED: 0) — 61 LDP-SA + 48 LDP-THULEAD
- Phân bổ priority: P1: 29 | P2: 64 | P3: 16
- Trong đó 17 scenario nhóm CMS-integration (SC-LDPSA-CMS-001..017), nguồn DOC-v1.0-CMS-01 — bổ sung 2026-07-23 theo yêu cầu kiểm tra "setting trên CMS có làm frontend LDP SA load đúng không"
- Bổ sung thêm 6 scenario (SC-LDPSA-CMS-018..021, SC-LDPSA-UI-033..034) cùng ngày 2026-07-23 sau `/review-tc` — vá 4 gap coverage do independent reviewer phát hiện (Negative validation, boundary Pricing rỗng, boundary carousel Entertainment, boundary độ dài SEO)
- Bổ sung thêm 3 scenario Mobile (SC-LDPSA-UI-035..037) cùng ngày 2026-07-23 sau khi rà lại toàn bộ canvas Figma phát hiện breakpoint Mobile (375px) chưa từng khảo sát — chỉ chọn 3 khác biệt trọng điểm theo quyết định user (không nhân bản toàn bộ desktop sang mobile)
- Bổ sung module **LDP-THULEAD** (44 scenario: 36 SC-LDPTL-UI-*, 8 SC-LDPTL-CMS-*) cùng ngày 2026-07-23 — template "LDP Thu Lead" (Figma node 1:5, canonical frame `479:23222`), nguồn DOC-v1.0-FIG-02 + DOC-v1.0-CMS-01 §5. Phát hiện đáng chú ý: liên kết SKU/Product Hub (Tên gói sync read-only + Giá override độc lập) và mô hình CTA đa dạng (real-nav/anchor/popup/placeholder, khác hẳn LDP SA — xem C-LDPTL-4)
- Bổ sung +4 scenario LDP-THULEAD (SC-LDPTL-UI-037..040) cùng ngày 2026-07-23 sau khi user hỏi lại coverage cho Popup Form thu lead + Popup So sánh gói cước (desktop/mobile) — xác nhận qua Figma screenshot trực tiếp node 946:34217 (Form thu lead desktop), 946:42889 (Form thu lead mobile), 553:19415 (Popup so sánh mobile) → LDP-THULEAD tổng 48 scenario. Riêng frame "CTA Bar" (510:26055) không được viết TC vì đã xác định là bản draft/lỗi render, không phải nguồn canonical (C-LDPTL-1)
- Bổ sung +3 scenario LDP-SA (SC-LDPSA-UI-038..040) cùng ngày 2026-07-23 theo yêu cầu user áp dụng tương tự cho LDP SA — Popup Form thu lead layout (Desktop) + validation field bắt buộc + bản Mobile, xác nhận qua Figma screenshot node 946:40523 (desktop)/946:41414 (mobile), cùng component dùng chung với LDP Thu Lead → LDP-SA tổng 61 scenario

## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### LDP-SA

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-LDPSA-UI-001 | UI Smoke Check trang LDP SA | REQ-LDPSA-013 | DOC-v1.0-FIG-01 | User truy cập URL trang Landing Page template LDP SA | Trang load xong | Tất cả 9 block chính (Header, Hero, Countdown bar, Sports carousel, Entertainment, Pricing table, Privileges, BLV+FAQ+Contact, Promo strip, Footer) hiển thị đầy đủ, không lỗi vỡ layout/thiếu ảnh | P1 | UI | NEW |
| SC-LDPSA-UI-002 | Header hiển thị khi nhúng | REQ-LDPSA-001 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Quan sát khu vực header trên cùng | Header hiển thị đúng: top bar (Khách hàng cá nhân/doanh nghiệp, vị trí, Đăng nhập), main nav (logo FPT Telecom, Sản phẩm dịch vụ, Tin tức, Đặc quyền hội viên, Thanh toán & hỗ trợ) | P1 | UI | NEW |
| SC-LDPSA-UI-003 | Hero Banner hiển thị mặc định | REQ-LDPSA-002 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Trang load xong, chưa thao tác | Hero hiển thị headline "Deal ngày vàng 18.12", sub "Chốt Ngoại hạng Anh rinh cam", 2 nút CTA "Đăng ký ngay" và "Nhận tư vấn", ảnh nền cầu thủ + thiết bị FPT | P1 | UI | NEW |
| SC-LDPSA-UI-004 | Click CTA "Đăng ký ngay" ở Hero | REQ-LDPSA-002 | DOC-v1.0-FIG-01 | User đang ở Hero Banner | User click nút "Đăng ký ngay" | Hệ thống điều hướng/hiện form đăng ký (đích cụ thể chờ xác nhận — C-LDPSA-5) | P1 | Functional | NEW |
| SC-LDPSA-UI-005 | Click CTA "Nhận tư vấn" ở Hero | REQ-LDPSA-002 | DOC-v1.0-FIG-01 | User đang ở Hero Banner | User click nút "Nhận tư vấn" | Hệ thống hiện form/luồng yêu cầu tư vấn (đích cụ thể chờ xác nhận — C-LDPSA-5) | P2 | Functional | NEW |
| SC-LDPSA-UI-006 | Countdown bar hiển thị mặc định | REQ-LDPSA-003 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Trang load xong | Bar countdown hiển thị icon quà, title "Ưu đãi duy nhất 18.12", sub "Tận hưởng không gian giải trí đỉnh cao", đồng hồ đếm ngược định dạng Giờ:Phút:Giây, CTA "Đăng ký ngay" | P1 | UI | NEW |
| SC-LDPSA-UI-007 | Countdown đếm ngược đúng mỗi giây | REQ-LDPSA-003 | DOC-v1.0-FIG-01 | Bar countdown đang hiển thị giá trị ban đầu | Chờ qua 1-60 giây, không reload trang | Giá trị Giây giảm dần đúng theo thời gian thực; khi Giây về 0 thì Phút -1 và Giây reset 59 (carry-over đúng) | P2 | Functional | NEW |
| SC-LDPSA-UI-008 | Countdown về 00:00:00 | REQ-LDPSA-003 | DOC-v1.0-FIG-01 | Đồng hồ đếm ngược đang chạy, gần 00:00:00 | Countdown chạy tới đúng 00:00:00 | Hệ thống xử lý trạng thái hết hạn theo quy tắc đã xác nhận (ẩn bar / hiện thông báo hết ưu đãi / disable CTA) — cần BA/Dev xác nhận hành vi trước khi chốt kết quả mong đợi (C-LDPSA-1) | P3 | Boundary | NEW |
| SC-LDPSA-UI-009 | Click CTA "Đăng ký ngay" ở countdown bar | REQ-LDPSA-003 | DOC-v1.0-FIG-01 | User đang ở Countdown bar | User click nút "Đăng ký ngay" | Hệ thống điều hướng/hiện form đăng ký tương tự Hero CTA (C-LDPSA-5) | P1 | Functional | NEW |
| SC-LDPSA-UI-010 | Sports carousel hiển thị mặc định | REQ-LDPSA-004 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Trang load xong, chưa thao tác carousel | Section "Thể thao trực tiếp - Không bỏ lỡ một giây nào" hiển thị 4 card đầu (Ngoại hạng Anh 2025/26, V.League, FA Cup, NBA) đủ tiêu đề + 3 bullet feature mỗi card, nút prev ở trạng thái disabled/ẩn (đang ở đầu danh sách) | P1 | UI | NEW |
| SC-LDPSA-UI-011 | Click next arrow carousel thể thao | REQ-LDPSA-004 | DOC-v1.0-FIG-01 | Carousel thể thao đang ở slide đầu | User click nút next `>` | Carousel trượt sang hiển thị card kế tiếp, nút prev chuyển active | P2 | Functional | NEW |
| SC-LDPSA-UI-012 | Nút prev ở slide đầu (boundary) | REQ-LDPSA-004 | DOC-v1.0-FIG-01 | Carousel thể thao đang ở slide đầu tiên | User thử click nút prev `<` | Nút prev không phản hồi/không hiển thị (đã ở đầu danh sách), không lỗi console | P3 | Boundary | NEW |
| SC-LDPSA-UI-013 | Nút next ở slide cuối (boundary) | REQ-LDPSA-004 | DOC-v1.0-FIG-01 | Carousel thể thao đang ở slide cuối cùng (card NBA) | User thử click nút next `>` | Nút next không phản hồi/không hiển thị (đã ở cuối danh sách), không lỗi console | P3 | Boundary | NEW |
| SC-LDPSA-UI-014 | Entertainment hiển thị mặc định tab "Phim bộ hot" | REQ-LDPSA-005 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Trang load xong, chưa thao tác tab | Section "Giải trí toàn diện - Hơn cả thể thao" hiển thị tab "Phim bộ hot" ở trạng thái active (nút cam), carousel hiển thị 6 poster phim đúng danh sách mặc định, CTA "Đăng ký ngay" hiển thị cuối section | P1 | UI | NEW |
| SC-LDPSA-UI-015 | Click tab "Điện ảnh Âu Mỹ đỉnh cao" | REQ-LDPSA-005 | DOC-v1.0-FIG-01 | Tab "Phim bộ hot" đang active | User click tab "Điện ảnh Âu Mỹ đỉnh cao" | Tab "Điện ảnh Âu Mỹ đỉnh cao" chuyển active, tab cũ về trạng thái inactive, danh sách poster carousel cập nhật theo nội dung phim điện ảnh | P2 | Functional | NEW |
| SC-LDPSA-UI-016 | Click tab "Anime hot" | REQ-LDPSA-005 | DOC-v1.0-FIG-01 | 1 trong 2 tab còn lại đang active | User click tab "Anime hot" | Tab "Anime hot" chuyển active, danh sách poster carousel cập nhật theo nội dung anime | P2 | Functional | NEW |
| SC-LDPSA-UI-017 | Click next/prev carousel poster phim | REQ-LDPSA-005 | DOC-v1.0-FIG-01 | Carousel phim đang hiển thị 6 poster đầu của tab active | User click nút next `>` (hoặc prev `<`) | Carousel trượt hiển thị poster kế tiếp/trước đó trong cùng tab đang active | P2 | Functional | NEW |
| SC-LDPSA-UI-018 | Click CTA "Đăng ký ngay" dưới Entertainment | REQ-LDPSA-005 | DOC-v1.0-FIG-01 | User đang ở section Entertainment | User click nút "Đăng ký ngay" cuối section | Hệ thống điều hướng/hiện form đăng ký tương tự Hero CTA (C-LDPSA-5) | P2 | Functional | NEW |
| SC-LDPSA-UI-019 | Bảng giá gói cước hiển thị mặc định | REQ-LDPSA-006 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Trang load xong, chưa thao tác | Bảng hiển thị đủ 2 cột gói (V.VIP2 có badge "Gói phổ biến nhất" + giá 150.000đ, V.VIP1 giá 120.000đ) khớp đúng từng hàng tính năng (Giá/tháng, Xem Ngoại hạng Anh, Nền tảng hỗ trợ, Thể thao giải trí, Số kênh truyền hình, Kho phim, Chất lượng xem), mỗi cột có CTA "Đăng ký ngay" riêng | P1 | UI | NEW |
| SC-LDPSA-UI-020 | Click next/prev carousel bảng giá | REQ-LDPSA-006 | DOC-v1.0-FIG-01 | Bảng giá đang hiển thị 2 gói mặc định | User click nút next `>` (hoặc prev `<`) 2 bên bảng | Bảng trượt hiển thị gói khác (nếu có) — cần xác nhận tổng số gói thực tế trước khi chốt kết quả (C-LDPSA-7) | P2 | Functional | NEW |
| SC-LDPSA-UI-021 | Click CTA "Đăng ký ngay" gói V.VIP2 | REQ-LDPSA-006 | DOC-v1.0-FIG-01 | Bảng giá đang hiển thị cột V.VIP2 | User click nút "Đăng ký ngay" trong cột V.VIP2 | Hệ thống điều hướng/hiện form đăng ký gắn đúng thông tin gói V.VIP2 (C-LDPSA-5) | P1 | Functional | NEW |
| SC-LDPSA-UI-022 | Click CTA "Đăng ký ngay" gói V.VIP1 | REQ-LDPSA-006 | DOC-v1.0-FIG-01 | Bảng giá đang hiển thị cột V.VIP1 | User click nút "Đăng ký ngay" trong cột V.VIP1 | Hệ thống điều hướng/hiện form đăng ký gắn đúng thông tin gói V.VIP1 (C-LDPSA-5) | P1 | Functional | NEW |
| SC-LDPSA-UI-023 | Section Privileges hiển thị mặc định | REQ-LDPSA-007 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Trang load xong | Section "Trải nghiệm giải trí đỉnh cao" hiển thị đủ 4 feature card (120+ Kênh truyền hình, Chất lượng 4K-HDR, Kho phim độc quyền, Đa nền tảng) với icon + mô tả, ảnh minh hoạ bên phải hiển thị đủ | P2 | UI | NEW |
| SC-LDPSA-UI-024 | Section BLV hiển thị mặc định 8 card | REQ-LDPSA-008 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Trang load xong | Section "Thưởng thức trọn 380 trận đấu Ngoại hạng Anh" hiển thị đủ 8 card BLV (Anh Quân, Biên Cương, Hoàng Hải, Linh Nắng, Nguyễn Thông, Phương Huyền, Quang Long, Quý Long) với ảnh + tên, card "Biên Cương" hiển thị viền nổi bật khác biệt | P2 | UI | NEW |
| SC-LDPSA-UI-025 | FAQ accordion hiển thị mặc định | REQ-LDPSA-009 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | Trang load xong, chưa thao tác | Section "Câu hỏi thường gặp" hiển thị đủ 5 câu hỏi, đúng 2 câu đầu ("Xem Ngoại Hạng Anh ở đâu là chính thống?", "Combo Internet FPT + FPT Play VIP Ngoại Hạng Anh bao gồm những gì?") ở trạng thái mở (icon "−") kèm nội dung trả lời, 3 câu còn lại đóng (icon "+") | P1 | UI | NEW |
| SC-LDPSA-UI-026 | Click câu hỏi đóng → mở rộng | REQ-LDPSA-009 | DOC-v1.0-FIG-01 | 1 câu hỏi FAQ đang ở trạng thái đóng (icon "+") | User click vào câu hỏi đó | Câu hỏi mở rộng hiển thị nội dung trả lời, icon đổi "+" → "−" | P2 | Functional | NEW |
| SC-LDPSA-UI-027 | Click câu hỏi mở → thu gọn | REQ-LDPSA-009 | DOC-v1.0-FIG-01 | 1 câu hỏi FAQ đang ở trạng thái mở (icon "−") | User click lại vào câu hỏi đó | Câu hỏi thu gọn ẩn nội dung trả lời, icon đổi "−" → "+" | P2 | Functional | NEW |
| SC-LDPSA-UI-028 | Card hỗ trợ liên hệ hiển thị mặc định | REQ-LDPSA-010 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA, khu vực cạnh FAQ | Trang load xong | Card "Bạn cần hỗ trợ thêm" hiển thị đủ Hotline "1900 6600", Website "fpt.vn", nhãn "Hỗ trợ 24/7", ảnh nền | P2 | UI | NEW |
| SC-LDPSA-UI-029 | Click Hotline/Website trong card hỗ trợ | REQ-LDPSA-010 | DOC-v1.0-FIG-01 | User đang ở card hỗ trợ liên hệ | User click số Hotline (hoặc link Website) | Trên thiết bị hỗ trợ: click Hotline mở ứng dụng gọi điện (tel:1900 6600), click Website mở fpt.vn ở tab mới (hành vi cần xác nhận thêm nếu không phải hyperlink chuẩn) | P3 | Functional | NEW |
| SC-LDPSA-UI-030 | Promo strip cuối trang hiển thị mặc định | REQ-LDPSA-011 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA, cuộn tới cuối trang | Trang load xong | Promo strip hiển thị "Ưu đãi duy nhất 18.12 - Số lượng có hạn", "Tận hưởng không gian giải trí đỉnh cao", CTA "Đăng ký ngay" | P2 | UI | NEW |
| SC-LDPSA-UI-031 | Click CTA "Đăng ký ngay" ở promo strip cuối | REQ-LDPSA-011 | DOC-v1.0-FIG-01 | User đang ở promo strip cuối trang | User click nút "Đăng ký ngay" | Hệ thống điều hướng/hiện form đăng ký tương tự Hero CTA (C-LDPSA-5) | P2 | Functional | NEW |
| SC-LDPSA-UI-032 | Footer hiển thị khi nhúng | REQ-LDPSA-012 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA, cuộn tới cuối trang | Quan sát khu vực footer | Footer hiển thị đủ logo, social icons, hotline, thông tin pháp lý công ty, badge Bộ Công Thương, 3 cột link (Về FPT Telecom, Khách hàng FPT Telecom, Sản phẩm dịch vụ) | P2 | UI | NEW |
| SC-LDPSA-UI-033 | Entertainment carousel — nút prev ở slide đầu (boundary) | REQ-LDPSA-005 | DOC-v1.0-FIG-01 | Carousel poster phim (Entertainment) đang ở slide đầu tiên của tab đang active | User thử click nút prev "<" | Nút prev không phản hồi/không hiển thị (đã ở đầu danh sách), không lỗi console | P3 | Boundary | NEW |
| SC-LDPSA-UI-034 | Entertainment carousel — nút next ở slide cuối (boundary) | REQ-LDPSA-005 | DOC-v1.0-FIG-01 | Carousel poster phim (Entertainment) đang ở slide cuối cùng của tab đang active | User thử click nút next ">" | Nút next không phản hồi/không hiển thị (đã ở cuối danh sách), không lỗi console | P3 | Boundary | NEW |
| SC-LDPSA-UI-035 | [Mobile] Countdown bar vị trí độc lập | REQ-LDPSA-003 | DOC-v1.0-FIG-01 | User đang truy cập LDP SA trên thiết bị mobile (viewport ≤375px) | Trang load xong, cuộn qua khu vực giữa Sports carousel và Entertainment | Countdown Promo Bar hiển thị như 1 block độc lập (không overlay lên Hero như desktop), đủ nội dung title/countdown/CTA | P2 | UI | NEW |
| SC-LDPSA-UI-036 | [Mobile] Pricing carousel 1 card/lần | REQ-LDPSA-006 | DOC-v1.0-FIG-01 | User đang truy cập LDP SA trên thiết bị mobile, cuộn tới bảng giá gói cước | Quan sát carousel bảng giá | Carousel hiển thị trọn 1 card gói cước tại 1 thời điểm (không thấy đồng thời 2 cột như desktop), vuốt ngang để chuyển card | P2 | UI | NEW |
| SC-LDPSA-UI-037 | [Mobile] FAQ mặc định chỉ mở 1 câu | REQ-LDPSA-009 | DOC-v1.0-FIG-01 | User đang truy cập LDP SA trên thiết bị mobile, cuộn tới FAQ | Trang load xong, chưa thao tác | Chỉ câu hỏi đầu tiên ("Xem Ngoại Hạng Anh ở đâu là chính thống?") mở mặc định (khác desktop mở 2 câu), 4 câu còn lại đóng | P2 | UI | NEW |
| SC-LDPSA-UI-038 | Popup Form thu lead hiển thị đủ layout khi mở (Desktop) | REQ-LDPSA-021 | DOC-v1.0-FIG-01 | User đang ở trang LDP SA | User click 1 CTA "Đăng ký ngay"/"Nhận tư vấn" trigger popup Form thu lead | Popup hiển thị đủ tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ" + sub "Nhận ưu đãi tốt nhất hôm nay", 3 field (Nhập họ và tên*, Nhập số điện thoại*, Chọn khu vực* — dropdown), nút "Đăng ký tư vấn", nút đóng (X) | P2 | UI | NEW |
| SC-LDPSA-UI-039 | Validation trường bắt buộc trong Popup Form thu lead khi submit thiếu dữ liệu | REQ-LDPSA-021 | DOC-v1.0-FIG-01 | Popup Form thu lead đang mở, chưa nhập field nào | User để trống 1 hoặc nhiều field bắt buộc rồi click "Đăng ký tư vấn" | Hệ thống chặn submit, hiển thị thông báo lỗi yêu cầu nhập đủ field bắt buộc — hành vi cụ thể (inline error/toast) chờ xác nhận khi vibe-test | P2 | Negative | NEW |
| SC-LDPSA-UI-040 | [Mobile] Popup Form thu lead hiển thị đúng trên Mobile | REQ-LDPSA-021 | DOC-v1.0-FIG-01 | User đang truy cập LDP SA trên thiết bị/viewport Mobile (≤375px), đã trigger popup Form thu lead | Quan sát layout popup trên Mobile | Popup hiển thị dạng modal full-width căn giữa màn hình, nền overlay tối phía sau, đủ cùng nội dung/field như Desktop | P2 | UI | NEW |

#### Source Detail bổ sung (Popup Form thu lead — layout/validation/Mobile, phát hiện 2026-07-23 theo câu hỏi user về coverage)

##### SC-LDPSA-UI-038/039/040 — Popup Form thu lead (layout, Desktop + Mobile + Validation)

**Source Quote:**
> Desktop (`946:40523`): "NHẬN TƯ VẤN MIỄN PHÍ" / "Nhận ưu đãi tốt nhất hôm nay" / "Nhập họ và tên *" / "Nhập số điện thoại *" / "Chọn khu vực* *" / "Đăng ký tư vấn". Mobile (`946:41414`, 375×812): cùng nội dung, modal full-width.

**Source Location:** `DOC-v1.0-FIG-01 frame liên quan 946:40523 (desktop) / 946:41414 (mobile)`

**Analyst Note:** Bổ sung sau khi user hỏi lại coverage tương tự đã áp dụng cho LDP-THULEAD (SC-LDPTL-UI-037..039) — cùng 1 component Popup Form thu lead dùng chung giữa 2 template, chỉ khác ảnh nền phía sau theo từng trang. SC-LDPSA-UI-039 (validation) là suy luận theo pattern chuẩn (dấu `*` = required), hành vi lỗi cụ thể chưa có annotation trong wireframe tĩnh, cần vibe-test xác nhận.

#### Source Detail bổ sung (Mobile breakpoint, phát hiện 2026-07-23 sau khi rà lại toàn bộ canvas Figma)

##### SC-LDPSA-UI-035 — Countdown bar vị trí độc lập (Mobile)

**Source Quote:** *(Quan sát trực tiếp từ screenshot node 946:32943 — "Ưu đãi duy nhất 18.12" hiển thị thành block riêng giữa 2 section, không đè lên Hero)*

**Source Location:** `DOC-v1.0-FIG-01 node id 946:28659 "Mobile" · sub-frame 946:32943`

**Analyst Note:** Khác biệt layout thật giữa 2 breakpoint — không phải lỗi, là chủ đích thiết kế responsive.

##### SC-LDPSA-UI-036 — Pricing carousel 1 card/lần (Mobile)

**Source Quote:** *(Quan sát trực tiếp từ screenshot node 946:33440 — card V.VIP1 bị cắt cạnh phải trong khi V.VIP2 hiển thị trọn)*

**Source Location:** `DOC-v1.0-FIG-01 node id 946:28659 "Mobile" · sub-frame 946:33440`

**Analyst Note:** Cùng dữ liệu gói cước với desktop (REQ-LDPSA-006/017), chỉ khác cách hiển thị carousel do giới hạn viewport.

##### SC-LDPSA-UI-037 — FAQ mặc định chỉ mở 1 câu (Mobile)

**Source Quote:**
> Icon "−" (mở) chỉ xuất hiện ở câu "Xem Ngoại Hạng Anh ở đâu là chính thống?" trong node Mobile FAQ; 4 câu còn lại icon "+"

**Source Location:** `DOC-v1.0-FIG-01 node id 946:28659 "Mobile" · sub-frame 946:33985 (FAQ)`

**Analyst Note:** Khác trực tiếp với SC-LDPSA-UI-025 (desktop mặc định 2 câu mở) — cần automation/vibe-test phân biệt rõ theo breakpoint, không dùng chung 1 assertion.

#### Source Detail bổ sung (review-tc gap-fix, 2026-07-23)

##### SC-LDPSA-UI-033 / SC-LDPSA-UI-034 — Boundary carousel Entertainment

**Source Quote:** *(Implicit — suy luận đối xứng với boundary đã xác nhận ở Sports carousel SC-LDPSA-UI-012/013, cùng pattern UI 2 nút `<`/`>`)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383 (Entertainment carousel)`

**Analyst Note:** Phát hiện bởi `/review-tc` (R2-04) — `test_data_catalog.md` đã ghi nhận boundary "slide đầu/slide cuối" cho Entertainment carousel nhưng chưa có scenario/TC tương ứng, trong khi Sports carousel (cùng loại UI component) đã có đủ. Bổ sung cho nhất quán coverage giữa 2 carousel cùng dạng.

### LDP-SA — CMS Integration (nguồn DOC-v1.0-CMS-01)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-LDPSA-CMS-001 | Trạng thái "Đang chạy" trong hiệu lực | REQ-LDPSA-014 | DOC-v1.0-CMS-01 | LDP SA được cấu hình Trạng thái "Đang chạy", Thời gian hiệu lực bao gồm ngày hiện tại | User truy cập URL công khai của trang | Trang load đầy đủ nội dung như thiết kế, không redirect | P1 | UI | NEW |
| SC-LDPSA-CMS-002 | Trạng thái "Hết hạn" → redirect | REQ-LDPSA-014 | DOC-v1.0-CMS-01 | LDP SA có Thời gian hiệu lực đã qua ngày kết thúc (Trạng thái "Hết hạn"), đã cấu hình "Redirect khi hết hạn" = URL X | User truy cập URL công khai của trang | Trình duyệt redirect đúng tới URL X đã cấu hình, không hiển thị nội dung LDP SA gốc | P1 | Functional | NEW |
| SC-LDPSA-CMS-003 | Trạng thái "Nháp" → không public | REQ-LDPSA-014 | DOC-v1.0-CMS-01 | LDP SA đang ở Trạng thái "Nháp" (chưa publish) | User (chưa login CMS) truy cập URL công khai của trang | Trang không hiển thị công khai (404/chặn truy cập) — kết quả chính xác chờ xác nhận C-LDPSA-8 | P2 | Functional | NEW |
| SC-LDPSA-CMS-004 | Tắt Hiển thị 1 section → biến mất frontend | REQ-LDPSA-015 | DOC-v1.0-CMS-01 | Trang LDP SA đang "Đang chạy", section bất kỳ (vd Sports) đang bật Hiển thị | Admin tắt toggle "Hiển thị" của section đó trên CMS và lưu | Section đó không còn xuất hiện trên trang LDP SA frontend sau khi reload, các section còn lại vẫn hiển thị đúng | P1 | Functional | NEW |
| SC-LDPSA-CMS-005 | Bật lại Hiển thị → xuất hiện đúng vị trí | REQ-LDPSA-015 | DOC-v1.0-CMS-01 | Section đang ở trạng thái tắt Hiển thị (theo sau SC-CMS-004) | Admin bật lại toggle "Hiển thị" trên CMS và lưu | Section xuất hiện trở lại đúng vị trí thứ tự đã cấu hình trên frontend | P2 | Functional | NEW |
| SC-LDPSA-CMS-006 | Tắt Hiển thị toàn bộ section optional (boundary) | REQ-LDPSA-015 | DOC-v1.0-CMS-01 | Tất cả section trừ Hero đang tắt Hiển thị | User truy cập trang LDP SA | Trang vẫn load thành công, chỉ còn Header, Hero, Footer — không lỗi trắng trang/crash | P3 | Boundary | NEW |
| SC-LDPSA-CMS-007 | Đổi thứ tự section → frontend cập nhật | REQ-LDPSA-016 | DOC-v1.0-CMS-01 | 2 section liền kề (vd Sports vị trí 03, Experience vị trí 04) | Admin kéo-thả đổi thứ tự 2 section trên CMS và lưu | Trang LDP SA frontend hiển thị đúng thứ tự mới (Experience trước Sports) sau khi reload | P2 | Functional | NEW |
| SC-LDPSA-CMS-008 | Thêm/sửa/xoá tiêu chí Pricing | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | Section Pricing đang có 6 tiêu chí, gói V.VIP2/V.VIP1/FPT Play Basic đang hiển thị | Admin thêm 1 tiêu chí mới (vd "Hỗ trợ 24/7") trong "Quản lý tiêu chí" và lưu | Hàng tiêu chí mới xuất hiện đồng bộ trên TẤT CẢ card/cột gói cước đang hiển thị ở frontend, đúng vị trí đã sắp xếp | P1 | Functional | NEW |
| SC-LDPSA-CMS-009 | Đổi Phân loại nhập Text↔Yes/No | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | 1 tiêu chí đang ở Phân loại nhập "Text" với giá trị đã nhập | Admin đổi Phân loại nhập sang "Yes/No" và lưu | Ô giá trị tương ứng trên frontend đổi từ text tự do sang icon ✓/✗ đúng theo giá trị đã cấu hình | P2 | Functional | NEW |
| SC-LDPSA-CMS-010 | Thêm gói cước mới → xuất hiện đúng carousel | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | Pricing đang có N gói hiển thị | Admin thêm 1 gói cước mới, điền đủ Tên gói/Giá/Thứ tự vị trí, bật "Đang hiển thị" và lưu | Gói mới xuất hiện trên carousel bảng giá frontend đúng vị trí theo "Thứ tự vị trí" đã cấu hình | P1 | Functional | NEW |
| SC-LDPSA-CMS-011 | Tắt Đang hiển thị 1 gói → biến mất frontend | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | 1 gói cước đang bật "Đang hiển thị" trên Pricing | Admin tắt "Đang hiển thị" của gói đó và lưu | Gói đó không còn xuất hiện trên bảng giá frontend, carousel tự cập nhật đúng số lượng gói còn lại | P1 | Functional | NEW |
| SC-LDPSA-CMS-012 | Bật Badge nhãn 1 gói | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | 2 gói cước đang hiển thị, chưa gói nào bật Badge nhãn | Admin bật Badge nhãn (vd "PHỔ BIẾN") cho 1 gói cụ thể và lưu | Badge hiển thị đúng trên card của gói đó ở frontend; gói còn lại không có badge | P2 | Functional | NEW |
| SC-LDPSA-CMS-013 | Đổi Giá hiển thị + Text highlight | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | 1 gói cước đang hiển thị giá X | Admin đổi "Giá hiển thị" sang giá Y và "Text highlight" sang giá gạch ngang Z, lưu | Frontend hiển thị đúng giá Y mới và giá gạch ngang Z tương ứng cho gói đó | P1 | Functional | NEW |
| SC-LDPSA-CMS-014 | Đổi Thứ tự vị trí giữa 2 gói | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | 2 gói cước A (vị trí 1), B (vị trí 2) đang hiển thị | Admin đổi Thứ tự vị trí: A→2, B→1, lưu | Carousel bảng giá frontend hiển thị đúng thứ tự mới (B trước A) | P2 | Functional | NEW |
| SC-LDPSA-CMS-015 | Click "Nhận tư vấn" → đúng Popup cấu hình | REQ-LDPSA-018 | DOC-v1.0-CMS-01 | Popup Form tư vấn chung đã cấu hình tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ" trên CMS | User click CTA "Nhận tư vấn" ở Hero Banner | Popup Form hiện đúng tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ" đã cấu hình | P2 | Functional | NEW |
| SC-LDPSA-CMS-016 | Đổi Màu nền toàn trang | REQ-LDPSA-019 | DOC-v1.0-CMS-01 | Trang LDP SA đang có Màu nền toàn trang = `#0a1628` | Admin đổi Màu nền toàn trang sang giá trị hex khác và lưu | Nền tổng thể trang LDP SA frontend đổi đúng sang màu mới đã cấu hình | P3 | UI | NEW |
| SC-LDPSA-CMS-017 | Cấu hình SEO áp dụng lên trang | REQ-LDPSA-020 | DOC-v1.0-CMS-01 | Admin đã điền Meta Title/Meta Description/OG Image cho LDP SA trên CMS | User (hoặc tool kiểm tra SEO) xem view-source hoặc share link trang LDP SA | Thẻ `<title>`, `<meta name="description">`, `<meta property="og:image">` trong `<head>` đúng khớp giá trị đã cấu hình trên CMS | P3 | UI | NEW |
| SC-LDPSA-CMS-018 | Validation khi để trống Tên gói bắt buộc | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | Admin đang ở form thêm gói cước mới trong section "Bảng giá & Đăng ký" | Admin để trống "Tên gói" và click "Lưu section" | Hệ thống chặn lưu, hiển thị thông báo lỗi yêu cầu nhập Tên gói | P2 | Negative | NEW |
| SC-LDPSA-CMS-019 | Validation trường bắt buộc bước Thông tin trang | REQ-LDPSA-014 | DOC-v1.0-CMS-01 | Admin đang ở wizard bước 2 "Thông tin trang" | Admin để trống "Tên chiến dịch" hoặc "Mục tiêu trang" và click "Tiếp theo: Nội dung" | Hệ thống chặn chuyển bước, hiển thị thông báo lỗi yêu cầu nhập đủ trường bắt buộc | P2 | Negative | NEW |
| SC-LDPSA-CMS-020 | Tắt Đang hiển thị toàn bộ gói cước → Pricing rỗng | REQ-LDPSA-017 | DOC-v1.0-CMS-01 | Pricing đang có N gói, tất cả đang bật "Đang hiển thị" | Admin tắt "Đang hiển thị" của TẤT CẢ gói cước và lưu | Trang không lỗi trắng/crash; khu vực bảng giá hiển thị trạng thái rỗng hợp lý — hành vi cụ thể chờ xác nhận thêm | P2 | Boundary | NEW |
| SC-LDPSA-CMS-021 | SEO Meta Title/Description đúng giới hạn ký tự | REQ-LDPSA-020 | DOC-v1.0-CMS-01 | Admin đang nhập Meta Title/Meta Description trong wizard bước 2 | Admin nhập đúng giới hạn khuyến nghị (60/160 ký tự) và vượt quá 1 ký tự | Giá trị đúng giới hạn được lưu thành công; giá trị vượt giới hạn được cảnh báo/cắt bớt theo đúng hành vi hệ thống | P3 | Boundary | NEW |

#### Source Detail bổ sung (review-tc gap-fix, 2026-07-23)

##### SC-LDPSA-CMS-018 — Validation Tên gói bắt buộc

**Source Quote:**
> "TÊN GÓI*" (dấu `*` đánh dấu trường bắt buộc, quan sát trong editor "Bảng giá & Đăng ký")

**Source Location:** `DOC-v1.0-CMS-01 §4 Editor chi tiết section "Bảng giá & Đăng ký"`

**Analyst Note:** Phát hiện bởi `/review-tc` (R2-03) — dấu `*` xác nhận field bắt buộc nhưng chưa có TC Negative nào trong bộ gốc dù có căn cứ rõ trong nguồn.

##### SC-LDPSA-CMS-019 — Validation trường bắt buộc Thông tin trang

**Source Quote:**
> "Tên chiến dịch*" · "Mục tiêu trang*" (wizard bước 2 "Thông tin trang")

**Source Location:** `DOC-v1.0-CMS-01 §2 Wizard bước 2 "Thông tin trang"`

**Analyst Note:** Tương tự CMS-018, dấu `*` xác nhận required nhưng chưa có TC Negative tương ứng ở bộ gốc.

##### SC-LDPSA-CMS-020 — Tắt Đang hiển thị toàn bộ gói cước

**Source Quote:** *(Implicit — suy luận boundary case cực đoan từ cơ chế toggle "Đang hiển thị" độc lập từng gói)*

**Source Location:** `DOC-v1.0-CMS-01 §4`

**Analyst Note:** Bất đối xứng với case tương tự ở cấp section (SC-LDPSA-CMS-006 — tắt Hiển thị toàn bộ section optional đã có TC là TC-043) — bổ sung case tương đương ở cấp gói cước.

##### SC-LDPSA-CMS-021 — Boundary độ dài SEO

**Source Quote:**
> "Meta Title (Tiêu đề hiển thị trên Google (60 ký tự))" · "Meta Description (Mô tả ngắn hiển thị trên kết quả tìm kiếm (150-160 ký tự))"

**Source Location:** `DOC-v1.0-CMS-01 §2`

**Analyst Note:** Giá trị 60/150-160 là placeholder gợi ý trong form CMS — đã có trong `test_data_catalog.md` nhưng chưa có TC tương ứng.

#### Source Detail per Scenario (verbatim quotes — `references/quoting-guide.md`)

##### SC-LDPSA-UI-001 — UI Smoke Check trang LDP SA

**Source Quote:** *(Implicit — no direct quote)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:34194 (toàn frame)`

**Analyst Note:** Bắt buộc theo nguyên tắc UI coverage tối thiểu khi nguồn có Figma/wireframe — 1 scenario duy nhất cấp trang, không lặp theo block.

##### SC-LDPSA-UI-002 — Header hiển thị khi nhúng

**Source Quote:**
> "Khách hàng cá nhân · Khách hàng doanh nghiệp · Hồ Chí Minh · Đăng nhập"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:34195 "Header and Footer"`

**Analyst Note:** Given/When/Then dựa trực tiếp trên nội dung header quan sát được trong frame.

##### SC-LDPSA-UI-003 — Hero Banner hiển thị mặc định

**Source Quote:**
> "Deal ngày vàng 18.12 / Chốt Ngoại hạng Anh rinh cam"

**Source Location:** `DOC-v1.0-FIG-01 node id 901:20279`

**Analyst Note:** Trạng thái mặc định = trạng thái tĩnh duy nhất thể hiện trong wireframe (không có annotation state khác).

##### SC-LDPSA-UI-004 — Click CTA "Đăng ký ngay" ở Hero

**Source Quote:**
> "Đăng ký ngay" (nút cam trong Button Group, node 389:19322)

**Source Location:** `DOC-v1.0-FIG-01 node id 389:19321 "Button Group"`

**Analyst Note:** Wireframe chỉ thể hiện nút, không có annotation đích đến → Then diễn đạt ở mức khái quát, gắn Clarification C-LDPSA-5.

##### SC-LDPSA-UI-005 — Click CTA "Nhận tư vấn" ở Hero

**Source Quote:**
> "Nhận tư vấn" (nút xanh trong Button Group, node 389:19323)

**Source Location:** `DOC-v1.0-FIG-01 node id 389:19321 "Button Group"`

**Analyst Note:** Tương tự SC-004, đích đến chưa xác nhận (C-LDPSA-5).

##### SC-LDPSA-UI-006 — Countdown bar hiển thị mặc định

**Source Quote:**
> "Ưu đãi duy nhất 18.12 / 83 Giờ : 36 phút : 16 Giây"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:34423`

**Analyst Note:** Giá trị "83:36:16" là snapshot tại thời điểm thiết kế — TC chỉ verify format hiển thị đúng, không hard-code giá trị số cụ thể.

##### SC-LDPSA-UI-007 — Countdown đếm ngược đúng mỗi giây

**Source Quote:** *(Implicit — derived từ block "83 : 36 : 16" có 3 ô Giờ/Phút/Giây)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:34423`

**Analyst Note:** Wireframe tĩnh không thể hiện animation, suy luận hợp lý từ UI pattern countdown chuẩn (3 ô số cập nhật runtime). Cần xác nhận thực tế khi vibe-test trên môi trường thật.

##### SC-LDPSA-UI-008 — Countdown về 00:00:00

**Source Quote:** *(Implicit — no direct quote, xem C-LDPSA-1)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:34423`

**Analyst Note:** Kết quả mong đợi để ngỏ, chờ xác nhận BA/Dev trước khi hoàn thiện expected result chi tiết ở bước generate-tc.

##### SC-LDPSA-UI-009 — Click CTA "Đăng ký ngay" ở countdown bar

**Source Quote:**
> "Đăng ký ngay" (node trong Frame 2144772002)

**Source Location:** `DOC-v1.0-FIG-01 node id 279:34423`

**Analyst Note:** Cùng nhãn CTA với Hero — giả định cùng hành vi, chờ xác nhận C-LDPSA-5.

##### SC-LDPSA-UI-010 — Sports carousel hiển thị mặc định

**Source Quote:**
> "Ngoại hạng Anh 2025/26 · V.League - Giải bóng đá Việt Nam · FA Cup - Giải bóng đá Anh · NBA - Giải bóng rổ hàng đầu thế giới"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383 (4 card đầu Main Container)`

**Analyst Note:** Card thứ tự trái→phải theo x-coordinate trong node metadata, đúng thứ tự trên.

##### SC-LDPSA-UI-011 — Click next arrow carousel thể thao

**Source Quote:** *(Implicit — suy luận từ 2 nút mũi tên `<`/`>` quan sát trong screenshot)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383`

**Analyst Note:** Wireframe không có annotation hành vi carousel cụ thể (số card trượt mỗi lần) — TC verify hành vi chung, không giả định số lượng chính xác.

##### SC-LDPSA-UI-012 — Nút prev ở slide đầu (boundary)

**Source Quote:** *(Implicit — pattern chuẩn carousel boundary)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383`

**Analyst Note:** Suy luận theo UX pattern carousel phổ biến — cần xác nhận thực tế khi vibe-test.

##### SC-LDPSA-UI-013 — Nút next ở slide cuối (boundary)

**Source Quote:** *(Implicit — pattern chuẩn carousel boundary)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383`

**Analyst Note:** Tương tự SC-012.

##### SC-LDPSA-UI-014 — Entertainment hiển thị mặc định tab "Phim bộ hot"

**Source Quote:**
> "Phim bộ hot · Điện ảnh Âu Mỹ đỉnh cao · Anime hot" — tab "Phim bộ hot" có nền cam (active style) trong screenshot

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383 (Frame filter tabs)`

**Analyst Note:** Active style (nền cam) của tab đầu tiên quan sát trực tiếp từ screenshot.

##### SC-LDPSA-UI-015 — Click tab "Điện ảnh Âu Mỹ đỉnh cao"

**Source Quote:**
> "Điện ảnh Âu Mỹ đỉnh cao"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383`

**Analyst Note:** Nội dung poster sau khi chuyển tab không thể hiện trong wireframe (chỉ 1 trạng thái tĩnh) — TC verify hành vi chuyển active state, nội dung cụ thể xác nhận khi vibe-test.

##### SC-LDPSA-UI-016 — Click tab "Anime hot"

**Source Quote:**
> "Anime hot"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383`

**Analyst Note:** Tương tự SC-015.

##### SC-LDPSA-UI-017 — Click next/prev carousel poster phim

**Source Quote:**
> "Bạch Nhật Đề Đăng · Gã Điên (phần 1) · Đệ Nhất Trạng Nguyên · Lính Mới (Phần 6) · Những Người Bạn - Mùa... · Lính Mới (Phần 5)" + nút `<` `>` 2 bên

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383`

**Analyst Note:** 6 poster quan sát được là trạng thái mặc định của tab "Phim bộ hot".

##### SC-LDPSA-UI-018 — Click CTA "Đăng ký ngay" dưới Entertainment

**Source Quote:**
> "Đăng ký ngay" (nút cam cuối section Entertainment)

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35383`

**Analyst Note:** Cùng nhãn CTA — chờ xác nhận C-LDPSA-5.

##### SC-LDPSA-UI-019 — Bảng giá gói cước hiển thị mặc định

**Source Quote:**
> "V.VIP2 — Gói phổ biến nhất — 150.000đ (Mua 3 tháng còn 133k/tháng)" / "V.VIP1 — 120.000đ (Mua 3 tháng còn 99k/tháng)"

**Source Location:** `DOC-v1.0-FIG-01 node id 1095:20497`

**Analyst Note:** Toàn bộ nhãn hàng + giá trích trực tiếp từ screenshot bảng giá.

##### SC-LDPSA-UI-020 — Click next/prev carousel bảng giá

**Source Quote:** *(Implicit — suy luận từ 2 nút mũi tên 2 bên bảng giá quan sát trong screenshot)*

**Source Location:** `DOC-v1.0-FIG-01 node id 1095:20497`

**Analyst Note:** Số gói thực tế đằng sau carousel chưa xác nhận — xem C-LDPSA-7.

##### SC-LDPSA-UI-021 — Click CTA "Đăng ký ngay" gói V.VIP2

**Source Quote:**
> "Đăng ký ngay" (nút trong cột V.VIP2, viền vàng nổi bật)

**Source Location:** `DOC-v1.0-FIG-01 node id 1095:20497`

**Analyst Note:** Chờ xác nhận đích đến C-LDPSA-5; kỳ vọng tối thiểu form/luồng đăng ký gắn đúng mã gói V.VIP2.

##### SC-LDPSA-UI-022 — Click CTA "Đăng ký ngay" gói V.VIP1

**Source Quote:**
> "Đăng ký ngay" (nút trong cột V.VIP1)

**Source Location:** `DOC-v1.0-FIG-01 node id 1095:20497`

**Analyst Note:** Tương tự SC-021, gắn đúng mã gói V.VIP1.

##### SC-LDPSA-UI-023 — Section Privileges hiển thị mặc định

**Source Quote:**
> "120+ Kênh truyền hình · Chất lượng 4K-HDR · Kho phim độc quyền · Đa nền tảng"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:35959`

**Analyst Note:** 4 card + mô tả trích trực tiếp từ screenshot.

##### SC-LDPSA-UI-024 — Section BLV hiển thị mặc định 8 card

**Source Quote:**
> "Anh Quân · Biên Cương · Hoàng Hải · Linh Nắng · Nguyễn Thông · Phương Huyền · Quang Long · Quý Long"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:36009 (Testimonial #1)`

**Analyst Note:** Thứ tự trái→phải theo screenshot; card "Biên Cương" (vị trí thứ 2) có viền vàng khác biệt.

##### SC-LDPSA-UI-025 — FAQ accordion hiển thị mặc định

**Source Quote:**
> "Xem Ngoại Hạng Anh ở đâu là chính thống? ... Combo Internet FPT + FPT Play VIP Ngoại Hạng Anh bao gồm những gì? ..." (2 câu mở, icon "−") / "Combo Internet FPT Play VIP phù hợp với những ai? / Lắp đặt Combo Internet FPT + FPT Play VIP mất bao lâu? / Xem Ngoại Hạng Anh trên Combo Internet FPT Play VIP được mấy thiết bị cùng lúc?" (3 câu đóng, icon "+")

**Source Location:** `DOC-v1.0-FIG-01 node id 279:36009 (FAQ)`

**Analyst Note:** Trạng thái mở/đóng quan sát trực tiếp qua icon +/− trong screenshot.

##### SC-LDPSA-UI-026 — Click câu hỏi đóng → mở rộng

**Source Quote:** *(Implicit — suy luận từ icon "+" trên 3 câu đóng)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:36009`

**Analyst Note:** Hành vi click chưa xác nhận có auto-collapse item khác không — C-LDPSA-4.

##### SC-LDPSA-UI-027 — Click câu hỏi mở → thu gọn

**Source Quote:** *(Implicit — suy luận từ icon "−" trên 2 câu mở)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:36009`

**Analyst Note:** Tương tự SC-026.

##### SC-LDPSA-UI-028 — Card hỗ trợ liên hệ hiển thị mặc định

**Source Quote:**
> "Bạn cần hỗ trợ thêm — Đội ngũ FPT sẵn sàng đồng hành cùng bạn — Hotline: 1900 6600 — Website: fpt.vn — Hỗ trợ 24/7"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:36009 (cạnh FAQ)`

**Analyst Note:** Trích trực tiếp từ screenshot.

##### SC-LDPSA-UI-029 — Click Hotline/Website trong card hỗ trợ

**Source Quote:** *(Implicit — suy luận từ hành vi chuẩn với số điện thoại/link hiển thị dạng text có style link)*

**Source Location:** `DOC-v1.0-FIG-01 node id 279:36009`

**Analyst Note:** Wireframe không xác nhận đây có phải hyperlink/tel: link thật hay chỉ text tĩnh — cần verify khi vibe-test.

##### SC-LDPSA-UI-030 — Promo strip cuối trang hiển thị mặc định

**Source Quote:**
> "Ưu đãi duy nhất 18.12 - Số lượng có hạn — Tận hưởng không gian giải trí đỉnh cao"

**Source Location:** `DOC-v1.0-FIG-01 node id 901:20280`

**Analyst Note:** Trích trực tiếp từ screenshot.

##### SC-LDPSA-UI-031 — Click CTA "Đăng ký ngay" ở promo strip cuối

**Source Quote:**
> "Đăng ký ngay" (nút trong Frame 2144772019)

**Source Location:** `DOC-v1.0-FIG-01 node id 901:20280`

**Analyst Note:** Chờ xác nhận C-LDPSA-5.

##### SC-LDPSA-UI-032 — Footer hiển thị khi nhúng

**Source Quote:**
> "Công ty Cổ phần Viễn thông FPT · Giấy chứng nhận ĐKDN số 0101778163 · Về FPT Telecom / Khách hàng FPT Telecom / Sản phẩm dịch vụ"

**Source Location:** `DOC-v1.0-FIG-01 node id 279:34422`

**Analyst Note:** Trích trực tiếp từ screenshot footer.

##### SC-LDPSA-CMS-001 — Trạng thái "Đang chạy" trong hiệu lực

**Source Quote:**
> "Trạng thái ... Đang chạy" (badge xanh, dòng "Khuyến mãi Internet Tháng 5" / "Camera AI Tháng 6" trong danh sách LDP)

**Source Location:** `DOC-v1.0-CMS-01 §1 Danh sách Landing Page`

**Analyst Note:** Trạng thái baseline "happy path" — đối chứng cho các case lệch trạng thái bên dưới.

##### SC-LDPSA-CMS-002 — Trạng thái "Hết hạn" → redirect

**Source Quote:**
> "Trạng thái ... Hết hạn" (badge đỏ, dòng "Sự kiện FPT Play 2026" — LDP SA, hiệu lực 01/01/26–31/01/26) · "Redirect khi hết hạn: [URL]" (field wizard bước 2)

**Source Location:** `DOC-v1.0-CMS-01 §1 + §2`

**Analyst Note:** Dòng LDP SA thực tế đang quan sát được ở trạng thái "Hết hạn" ngay trong danh sách CMS — nghĩa là kịch bản này có thể test trực tiếp trên chính campaign "Sự kiện FPT Play 2026" mà không cần dàn dựng dữ liệu mới.

##### SC-LDPSA-CMS-003 — Trạng thái "Nháp" → không public

**Source Quote:** *(Implicit — xem C-LDPSA-8, không có annotation hành vi cụ thể)*

**Source Location:** `DOC-v1.0-CMS-01 §1 (dòng "Wi-Fi 7 Launch", Trạng thái "Nháp")`

**Analyst Note:** Expected Result để ngỏ chờ xác nhận BA/Dev.

##### SC-LDPSA-CMS-004 — Tắt Hiển thị 1 section

**Source Quote:**
> "Toggle hiển thị để bật/tắt section trên trang"

**Source Location:** `DOC-v1.0-CMS-01 §3`

**Analyst Note:** Trực tiếp override giả định cũ ở SC-LDPSA-UI-001 (UI smoke check giả định luôn đủ 9 block).

##### SC-LDPSA-CMS-005 — Bật lại Hiển thị

**Source Quote:** *(Implicit — hành vi đối xứng của SC-CMS-004)*

**Source Location:** `DOC-v1.0-CMS-01 §3`

**Analyst Note:** Verify không có side-effect (vd mất nội dung đã nhập) khi bật lại sau khi tắt.

##### SC-LDPSA-CMS-006 — Tắt Hiển thị toàn bộ section optional (boundary)

**Source Quote:** *(Implicit — suy luận boundary case từ cơ chế toggle độc lập từng section)*

**Source Location:** `DOC-v1.0-CMS-01 §3`

**Analyst Note:** Trường hợp cực đoan kiểm tra trang không crash khi hầu hết nội dung bị ẩn — quan trọng vì Hero là block duy nhất không thấy toggle Hiển thị trong danh sách 9 dòng (có thể là mandatory, cần xác nhận thêm nếu có thời gian).

##### SC-LDPSA-CMS-007 — Đổi thứ tự section

**Source Quote:** *(Implicit — suy luận từ drag handle "⠿" đầu mỗi dòng section)*

**Source Location:** `DOC-v1.0-CMS-01 §3`

**Analyst Note:** Xem REQ-LDPSA-016 Analyst Note — chưa test thao tác kéo thả thực tế trên mockup tĩnh.

##### SC-LDPSA-CMS-008 — Thêm/sửa/xoá tiêu chí Pricing

**Source Quote:**
> "Quản lý tiêu chí — Các tiêu chí quyết định số dòng trong mục 'Thông tin gói cước' của mỗi gói bên dưới"

**Source Location:** `DOC-v1.0-CMS-01 §4`

**Analyst Note:** Tiêu chí là danh sách DÙNG CHUNG cho mọi gói — 1 thay đổi phải phản ánh đồng bộ trên tất cả cột/card gói ở frontend, đây là điểm rủi ro data-consistency chính (RISK-LDPSA-03 cập nhật).

##### SC-LDPSA-CMS-009 — Đổi Phân loại nhập Text↔Yes/No

**Source Quote:**
> "Phân loại nhập" dropdown: Text / Yes-No — quan sát "Thể thao giải trí" = Yes/No, "Xem ngoại hạng anh" = Text

**Source Location:** `DOC-v1.0-CMS-01 §4`

**Analyst Note:** Loại field ảnh hưởng trực tiếp cách render ô giá trị ở frontend (text tự do vs icon ✓/✗ đã thấy trong Figma REQ-LDPSA-006).

##### SC-LDPSA-CMS-010 — Thêm gói cước mới

**Source Quote:**
> Card "FPT Play Basic" — Tên gói, Giá hiển thị "90.000đ", Thứ tự vị trí "1", badge trạng thái "Đang hiển thị"

**Source Location:** `DOC-v1.0-CMS-01 §4`

**Analyst Note:** Gói này chính là bằng chứng thực tế cho C-LDPSA-7 — carousel Pricing frontend hỗ trợ nhiều hơn 2 gói.

##### SC-LDPSA-CMS-011 — Tắt Đang hiển thị 1 gói

**Source Quote:**
> Badge "Đang hiển thị" trên header của card gói cước

**Source Location:** `DOC-v1.0-CMS-01 §4`

**Analyst Note:** Suy luận có toggle ẩn/hiện riêng từng gói (tương tự badge trạng thái quan sát được), tương tự cơ chế Hiển thị cấp section.

##### SC-LDPSA-CMS-012 — Bật Badge nhãn 1 gói

**Source Quote:**
> "BADGE NHÃN (VD: PHỔ BIẾN, ĐỀ XUẤT)" — toggle, quan sát đang tắt (off) trên card "FPT Play Basic"

**Source Location:** `DOC-v1.0-CMS-01 §4`

**Analyst Note:** Trong Figma (REQ-LDPSA-006), gói V.VIP2 có badge "Gói phổ biến nhất" hiển thị sẵn — xác nhận đây là field điều khiển được, không phải style cố định theo gói cụ thể.

##### SC-LDPSA-CMS-013 — Đổi Giá hiển thị + Text highlight

**Source Quote:**
> "GIÁ HIỂN THỊ: 90.000đ" · "TEXT HIGHLIGHT: vd 120.000đ" (placeholder gợi ý giá gạch ngang so sánh)

**Source Location:** `DOC-v1.0-CMS-01 §4`

**Analyst Note:** "Text highlight" nhiều khả năng map với giá gạch ngang dạng khuyến mãi — chưa thấy ví dụ thực tế đã điền trong mockup, cần xác nhận khi vibe-test.

##### SC-LDPSA-CMS-014 — Đổi Thứ tự vị trí giữa 2 gói

**Source Quote:**
> "THỨ TỰ VỊ TRÍ: 1" (field số nguyên trên card gói cước)

**Source Location:** `DOC-v1.0-CMS-01 §4`

**Analyst Note:** Field số nguyên riêng biệt với drag-handle của card — có thể có 2 cách đổi thứ tự (kéo thả UI + nhập số), cần test cả 2 nếu cả 2 tồn tại thật.

##### SC-LDPSA-CMS-015 — Click "Nhận tư vấn" → đúng Popup

**Source Quote:**
> "Cấu hình Popup Form tư vấn chung — Tiêu đề Popup: 'NHẬN TƯ VẤN MIỄN PHÍ'"

**Source Location:** `DOC-v1.0-CMS-01 §3`

**Analyst Note:** Resolve 1 phần C-LDPSA-5 cho riêng CTA "Nhận tư vấn" — khác các CTA "Đăng ký ngay" vẫn còn open.

##### SC-LDPSA-CMS-016 — Đổi Màu nền toàn trang

**Source Quote:**
> "Màu nền toàn trang" — `#0a1628`

**Source Location:** `DOC-v1.0-CMS-01 §2`

**Analyst Note:** Giá trị mặc định trùng khớp nền tối quan sát trong Figma — xác nhận field này điều khiển đúng nền tổng thể.

##### SC-LDPSA-CMS-017 — Cấu hình SEO áp dụng lên trang

**Source Quote:**
> "Meta Title" · "OG Image — ảnh share mạng xã hội" · "Meta Description" · preview "XEM TRƯỚC HIỂN THỊ TÌM KIẾM GOOGLE (SEO SNIPPET MOCKUP)"

**Source Location:** `DOC-v1.0-CMS-01 §2`

**Analyst Note:** TC nên verify bằng view-source/social debugger, không chỉ tin vào preview trong CMS (có thể lệch so với render thật — xem Analyst Note ở REQ-LDPSA-020).

### LDP-THULEAD (nguồn DOC-v1.0-FIG-02 + DOC-v1.0-CMS-01, bổ sung 2026-07-23)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-LDPTL-UI-001 | UI Smoke Check toàn trang LDP Thu Lead | REQ-LDPTL-015 | DOC-v1.0-FIG-02 | User truy cập URL trang Landing Page template LDP Thu Lead | Trang load xong | Tất cả 14 block chính (Top Header, Header, Hero, Social Proof, Danh sách gói, Giá ưu đãi, Hướng dẫn thủ tục, Video Review, Đánh giá KH, FAQ, Contact card, Sticky Bar, Footer) hiển thị đầy đủ, không lỗi vỡ layout/thiếu ảnh | P1 | UI | NEW |
| SC-LDPTL-UI-002 | Header hiển thị khi nhúng vào LDP Thu Lead | REQ-LDPTL-001 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead | Quan sát khu vực header | Header hiển thị đúng: logo FPT Telecom, nav (Sản phẩm dịch vụ, Tin tức, Đặc quyền hội viên, Thanh toán & hỗ trợ) — cùng component dùng chung với LDP SA | P2 | UI | NEW |
| SC-LDPTL-UI-003 | Top Header dải khuyến mãi hiển thị mặc định | REQ-LDPTL-002 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead | Trang load xong | Dải Top Header hiển thị icon quà + nội dung ưu đãi + link CTA đúng theo cấu hình CMS hiện tại (không rỗng) | P2 | UI | NEW |
| SC-LDPTL-UI-004 | Click link CTA trong Top Header | REQ-LDPTL-002 | DOC-v1.0-FIG-02 | User đang ở Top Header | User click link CTA trong dải Top Header | Hệ thống điều hướng/mở đúng đích đã cấu hình cho link đó trên CMS | P2 | Functional | NEW |
| SC-LDPTL-UI-005 | Hero Banner hiển thị mặc định | REQ-LDPTL-003 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead | Trang load xong, chưa thao tác | Hero hiển thị đủ headline + text phụ ưu đãi đúng theo cấu hình CMS hiện tại (không rỗng), 2 nút CTA "Đăng ký ngay" và "Nhận tư vấn", ảnh nền | P1 | UI | NEW |
| SC-LDPTL-UI-006 | Click CTA chính "Đăng ký ngay" ở Hero (điều hướng /dang-ky) | REQ-LDPTL-003 | DOC-v1.0-FIG-02 | User đang ở Hero Banner | User click nút CTA chính "Đăng ký ngay" | Trình duyệt điều hướng sang trang thật theo URL đã cấu hình (`/dang-ky`), không phải mở popup | P1 | Functional | NEW |
| SC-LDPTL-UI-007 | Click CTA phụ "Nhận tư vấn" ở Hero (anchor scroll) | REQ-LDPTL-003 | DOC-v1.0-FIG-02 | User đang ở Hero Banner | User click nút CTA phụ "Nhận tư vấn" | Trang cuộn mượt tới đúng section đích theo anchor đã cấu hình (`#cac-goi-cuoc` → section Danh sách gói), không điều hướng sang trang khác | P2 | Functional | NEW |
| SC-LDPTL-UI-008 | Social Proof ticker hiển thị mặc định, chạy liên tục | REQ-LDPTL-004 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead | Trang load xong | Dải ticker "🟢 Live" hiển thị và tự cuộn ngang liên tục, không dừng, không lỗi giật hình | P2 | UI | NEW |
| SC-LDPTL-UI-009 | Số điện thoại trong ticker được ẩn 1 phần | REQ-LDPTL-004 | DOC-v1.0-FIG-02 | Ticker Social Proof đang hiển thị các dòng đăng ký gần đây | Quan sát nội dung từng dòng ticker | Không có dòng nào hiển thị số điện thoại đầy đủ/thông tin định danh nhạy cảm — chỉ tên (có thể viết tắt) + khu vực + tên gói | P2 | Validation | NEW |
| SC-LDPTL-UI-010 | Danh sách gói Internet hiển thị mặc định | REQ-LDPTL-005 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, cuộn tới section Danh sách gói | Trang load xong, chưa thao tác tab/carousel | Section hiển thị tiêu đề + 3 tab danh mục (tab đầu active) + carousel 4 gói đầu của tab active, mỗi card đủ ảnh/tên/giá/tốc độ/bullet feature/2 CTA | P1 | UI | NEW |
| SC-LDPTL-UI-011 | Click chuyển tab danh mục gói khác | REQ-LDPTL-005 | DOC-v1.0-FIG-02 | 1 tab danh mục đang active | User click 1 tab danh mục khác | Tab được click chuyển active, tab cũ về inactive, carousel cập nhật đúng danh sách gói của danh mục mới | P2 | Functional | NEW |
| SC-LDPTL-UI-012 | Điều hướng carousel gói cước next/prev | REQ-LDPTL-005 | DOC-v1.0-FIG-02 | Carousel gói cước đang hiển thị 4 card đầu của tab active | User click nút next `>` (hoặc prev `<`) | Carousel trượt hiển thị card kế tiếp/trước đó trong cùng tab đang active | P2 | Functional | NEW |
| SC-LDPTL-UI-013 | Boundary carousel gói cước đầu/cuối | REQ-LDPTL-005 | DOC-v1.0-FIG-02 | Carousel gói cước đang ở slide đầu (hoặc cuối) của tab active | User thử click nút prev `<` khi ở đầu (hoặc next `>` khi ở cuối) | Nút tương ứng không phản hồi/không hiển thị (đã ở biên danh sách), không lỗi console | P3 | Boundary | NEW |
| SC-LDPTL-UI-014 | Click "Mua ngay" 1 gói cước cụ thể | REQ-LDPTL-005 | DOC-v1.0-FIG-02 | User đang xem 1 card gói cước cụ thể trong carousel | User click nút "Mua ngay" trên card đó | Hệ thống điều hướng/mở đúng đích đã cấu hình cho nút "Mua ngay" (đích cụ thể chờ xác nhận — C-LDPTL-4), gắn đúng thông tin gói đã chọn nếu có | P1 | Functional | NEW |
| SC-LDPTL-UI-015 | Click "Nhận tư vấn" trên 1 gói cước | REQ-LDPTL-005 | DOC-v1.0-FIG-02 | User đang xem 1 card gói cước cụ thể trong carousel | User click text link "Nhận tư vấn" trên card đó | Popup Form tư vấn chung hiện đúng tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ" đã cấu hình (suy luận theo REQ-LDPTL-017 — chờ xác nhận thêm C-LDPTL-4) | P2 | Functional | NEW |
| SC-LDPTL-UI-016 | Click "Bảng so sánh gói cước" mở popup so sánh | REQ-LDPTL-006 | DOC-v1.0-FIG-02 | User đang ở section Danh sách gói | User click link "Bảng so sánh gói cước" | Popup "So sánh các gói Internet phổ biến" mở lên, che phủ trang chính | P2 | Functional | NEW |
| SC-LDPTL-UI-017 | Popup So sánh gói cước hiển thị đủ khi mở | REQ-LDPTL-006 | DOC-v1.0-FIG-02 | Popup So sánh gói cước đang mở | Quan sát nội dung popup | Bảng hiển thị đủ 5 gói × 6 hàng tiêu chí, ghi chú giá thay đổi theo khu vực/thời gian + hotline, mỗi cột gói có nút "Mua ngay" | P2 | UI | NEW |
| SC-LDPTL-UI-018 | Click "Mua ngay" trong popup so sánh gói cước | REQ-LDPTL-006 | DOC-v1.0-FIG-02 | Popup So sánh gói cước đang mở, hiển thị 1 cột gói cụ thể | User click nút "Mua ngay" trong cột gói đó | Hệ thống điều hướng/mở đúng đích đã cấu hình cho nút "Mua ngay" (đích cụ thể chờ xác nhận — C-LDPTL-4), gắn đúng thông tin gói đã chọn nếu có | P2 | Functional | NEW |
| SC-LDPTL-UI-019 | Đóng popup So sánh gói cước | REQ-LDPTL-006 | DOC-v1.0-FIG-02 | Popup So sánh gói cước đang mở | User click nút đóng (X) hoặc click vùng overlay ngoài popup | Popup đóng lại, quay về trang chính, không còn overlay che phủ | P3 | Functional | NEW |
| SC-LDPTL-UI-020 | Section "Giá ưu đãi, nhiều tiện ích" hiển thị mặc định | REQ-LDPTL-007 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, cuộn tới section | Trang load xong | Section hiển thị đủ số feature card đang cấu hình trên CMS hiện tại (không rỗng — số lượng chờ xác nhận thêm, xem C-LDPTL-3), mỗi card đủ icon + tiêu đề + mô tả | P2 | UI | NEW |
| SC-LDPTL-UI-021 | Section "Hướng dẫn thủ tục" hiển thị mặc định | REQ-LDPTL-008 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, cuộn tới section | Trang load xong | Section hiển thị đủ 3 step card ("Chuẩn bị giấy tờ", "Thanh toán", "Lắp đặt dịch vụ") với icon + mô tả đúng cấu hình CMS hiện tại, 2 CTA cuối section | P2 | UI | NEW |
| SC-LDPTL-UI-022 | Click CTA cuối section "Hướng dẫn thủ tục" | REQ-LDPTL-008 | DOC-v1.0-FIG-02 | User đang ở section Hướng dẫn thủ tục | User click 1 trong 2 CTA cuối section ("Đăng ký ngay" hoặc "Nhận tư vấn") | Hệ thống điều hướng/mở đúng đích đã cấu hình tương ứng với CTA đã click | P2 | Functional | NEW |
| SC-LDPTL-UI-023 | Section Video Review hiển thị mặc định | REQ-LDPTL-009 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, cuộn tới section Video Review | Trang load xong | Carousel video hiển thị đủ thumbnail + nút play + pagination "1/3", nút prev ở trạng thái đầu | P2 | UI | NEW |
| SC-LDPTL-UI-024 | Click play video trong section Review | REQ-LDPTL-009 | DOC-v1.0-FIG-02 | User đang xem 1 thumbnail video trong carousel Review | User click nút play trên thumbnail | Video mở/phát đúng theo link đã cấu hình trên CMS (embed hoặc mở tab mới tới YouTube) | P2 | Functional | NEW |
| SC-LDPTL-UI-025 | Điều hướng carousel Video Review next/prev | REQ-LDPTL-009 | DOC-v1.0-FIG-02 | Carousel Video Review đang hiển thị nhóm thumbnail đầu | User click nút next `>` (hoặc prev `<`) | Carousel trượt hiển thị thumbnail kế tiếp/trước đó, pagination cập nhật đúng | P3 | Functional | NEW |
| SC-LDPTL-UI-026 | Section "Đánh giá khách hàng" hiển thị mặc định | REQ-LDPTL-010 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, cuộn tới section Đánh giá khách hàng | Trang load xong | Carousel testimonial hiển thị đủ tên KH + khu vực + review text + rating sao đúng cấu hình CMS hiện tại (không rỗng), pagination "1/3" | P2 | UI | NEW |
| SC-LDPTL-UI-027 | Điều hướng carousel Đánh giá khách hàng next/prev | REQ-LDPTL-010 | DOC-v1.0-FIG-02 | Carousel testimonial đang hiển thị nhóm đầu | User click nút next `>` (hoặc prev `<`) | Carousel trượt hiển thị testimonial kế tiếp/trước đó, pagination cập nhật đúng | P3 | Functional | NEW |
| SC-LDPTL-UI-028 | FAQ accordion hiển thị mặc định (2 mở/3 đóng) | REQ-LDPTL-011 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, cuộn tới FAQ | Trang load xong, chưa thao tác | Section "Câu hỏi thường gặp" hiển thị đủ 5 câu hỏi, đúng 2 câu đầu ở trạng thái mở (icon "−") kèm nội dung trả lời, 3 câu còn lại đóng (icon "+") | P1 | UI | NEW |
| SC-LDPTL-UI-029 | Mở câu hỏi FAQ đang đóng | REQ-LDPTL-011 | DOC-v1.0-FIG-02 | 1 câu hỏi FAQ đang ở trạng thái đóng (icon "+") | User click vào câu hỏi đó | Câu hỏi mở rộng hiển thị nội dung trả lời, icon đổi "+" → "−" | P2 | Functional | NEW |
| SC-LDPTL-UI-030 | Thu gọn câu hỏi FAQ đang mở | REQ-LDPTL-011 | DOC-v1.0-FIG-02 | 1 câu hỏi FAQ đang ở trạng thái mở (icon "−") | User click lại vào câu hỏi đó | Câu hỏi thu gọn ẩn nội dung trả lời, icon đổi "−" → "+" | P2 | Functional | NEW |
| SC-LDPTL-UI-031 | Card hỗ trợ liên hệ hiển thị mặc định | REQ-LDPTL-012 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, khu vực cạnh FAQ | Trang load xong | Card "Bạn cần hỗ trợ thêm" hiển thị đủ Hotline/Website/nhãn "Hỗ trợ 24/7" đúng theo cấu hình CMS hiện tại (không rỗng) | P2 | UI | NEW |
| SC-LDPTL-UI-032 | Sticky Bottom Bar hiển thị mặc định | REQ-LDPTL-013 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, đã cuộn qua Hero | Quan sát vùng đáy màn hình | Thanh sticky hiển thị cố định ở đáy, đủ nội dung ưu đãi + CTA "Đăng ký nhận ưu đãi" đúng cấu hình CMS hiện tại | P2 | UI | NEW |
| SC-LDPTL-UI-033 | Click CTA "Đăng ký nhận ưu đãi" ở Sticky Bar | REQ-LDPTL-013 | DOC-v1.0-FIG-02 | Sticky Bottom Bar đang hiển thị | User click nút "Đăng ký nhận ưu đãi" | Hệ thống điều hướng/mở đúng đích đã cấu hình cho CTA này | P2 | Functional | NEW |
| SC-LDPTL-UI-034 | Footer hiển thị khi nhúng vào LDP Thu Lead | REQ-LDPTL-014 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead, cuộn tới cuối trang | Quan sát khu vực footer | Footer hiển thị đủ logo, social icons, hotline, thông tin pháp lý, 3 cột link — cùng component dùng chung với LDP SA | P2 | UI | NEW |
| SC-LDPTL-UI-035 | [Mobile] Nhãn tab danh mục gói khác desktop | REQ-LDPTL-005 | DOC-v1.0-FIG-02 | User đang truy cập LDP Thu Lead trên thiết bị mobile (viewport ≤375px), cuộn tới Danh sách gói | Quan sát nhãn + thứ tự tab danh mục | Tab hiển thị "Internet cá nhân" (active), "Internet gia đình", "Combo Internet truyền hình" — khác nhãn/thứ tự so với desktop (ghi nhận đúng thực tế quan sát, không so sánh phải khớp desktop — xem C-LDPTL-2) | P3 | UI | NEW |
| SC-LDPTL-UI-036 | [Mobile] Carousel gói cước hiển thị 1 card/lần | REQ-LDPTL-005 | DOC-v1.0-FIG-02 | User đang truy cập LDP Thu Lead trên thiết bị mobile, cuộn tới Danh sách gói | Quan sát carousel gói cước | Carousel hiển thị trọn 1 card gói cước tại 1 thời điểm, pagination "1/4", vuốt ngang để chuyển card | P2 | UI | NEW |
| SC-LDPTL-CMS-001 | Đổi Giá cước override → frontend cập nhật, giá SKU gốc không đổi | REQ-LDPTL-016 | DOC-v1.0-CMS-01 | 1 gói cước trong Danh sách gói đang hiển thị Giá cước override X (khác giá SKU gốc Y trong Product Hub) | Admin đổi Giá cước override sang Z trong editor "Danh sách gói Internet" và lưu | Frontend LDP Thu Lead cập nhật đúng giá Z cho gói đó; giá SKU gốc Y trong Product Hub KHÔNG đổi (2 field độc lập) | P1 | Functional | NEW |
| SC-LDPTL-CMS-002 | Đổi Tên SKU gốc → Tên gói landing page tự đồng bộ (read-only) | REQ-LDPTL-016 | DOC-v1.0-CMS-01 | 1 gói cước trên LDP Thu Lead đang hiển thị Tên gói đồng bộ từ SKU "Internet Giga" | Admin đổi Tên SKU gốc trong Product Hub (module "Thông tin sản phẩm") sang tên mới | Tên gói trên LDP Thu Lead frontend tự động cập nhật đúng theo tên SKU mới (field "Tên gói" trên editor landing page vẫn hiển thị khoá 🔒 read-only, không sửa được trực tiếp) | P1 | Functional | NEW |
| SC-LDPTL-CMS-003 | Check/uncheck SKU hiển thị trong tab → frontend cập nhật danh sách | REQ-LDPTL-016 | DOC-v1.0-CMS-01 | 1 tab danh mục đang hiển thị N gói đã check "hiển thị" | Admin uncheck 1 SKU khỏi danh sách hiển thị của tab đó và lưu | Gói tương ứng không còn xuất hiện trong carousel của tab đó trên frontend, các gói còn lại vẫn hiển thị đúng | P1 | Functional | NEW |
| SC-LDPTL-CMS-004 | Kéo-thả đổi thứ tự gói trong tab → carousel đổi đúng thứ tự | REQ-LDPTL-016 | DOC-v1.0-CMS-01 | 2 gói liền kề trong cùng tab (gói A vị trí 1, gói B vị trí 2) | Admin kéo-thả đổi thứ tự: B lên vị trí 1, A xuống vị trí 2, lưu | Carousel gói cước frontend hiển thị đúng thứ tự mới (B trước A) | P2 | Functional | NEW |
| SC-LDPTL-CMS-005 | Đổi tab Mặc định → frontend hiển thị đúng tab active mặc định | REQ-LDPTL-005 | DOC-v1.0-CMS-01 | Tab "Internet gia đình" đang là tab Mặc định (active khi load trang) | Admin đổi tab Mặc định sang "Combo Internet truyền hình" trên CMS và lưu | Khi user load lại trang LDP Thu Lead, tab "Combo Internet truyền hình" hiển thị active mặc định thay vì "Internet gia đình" | P2 | Functional | NEW |
| SC-LDPTL-CMS-006 | Verify Popup Form tư vấn áp dụng đúng khi mở từ LDP Thu Lead | REQ-LDPTL-017 | DOC-v1.0-CMS-01 | Popup Form tư vấn chung đã cấu hình tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ" trên CMS (dùng chung mọi template) | User click 1 CTA "Nhận tư vấn" trên trang LDP Thu Lead | Popup Form hiện đúng tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ" + 3 field (Họ và tên*, Số điện thoại*, Chọn khu vực**) đã cấu hình — giống hành vi đã xác nhận trên LDP SA | P2 | Functional | NEW |
| SC-LDPTL-CMS-007 | Tắt Hiển thị Top Header → không hiện trên frontend | REQ-LDPTL-018 | DOC-v1.0-CMS-01 | Trang LDP Thu Lead đang "Đang chạy", Top Header đang bật Hiển thị | Admin tắt toggle "Hiển thị" của Top Header trên CMS và lưu | Dải Top Header không còn xuất hiện trên frontend sau khi reload, các block còn lại vẫn hiển thị đúng vị trí | P2 | Functional | NEW |
| SC-LDPTL-CMS-008 | Tắt Hiển thị 1 section bất kỳ → section biến mất frontend | REQ-LDPTL-018 | DOC-v1.0-CMS-01 | Trang LDP Thu Lead đang "Đang chạy", 1 section bất kỳ (vd Video Review) đang bật Hiển thị | Admin tắt toggle "Hiển thị" của section đó trên CMS và lưu | Section đó không còn xuất hiện trên frontend sau khi reload, các section còn lại vẫn hiển thị đúng thứ tự | P1 | Functional | NEW |
| SC-LDPTL-UI-037 | Popup Form thu lead hiển thị đủ layout khi mở (Desktop) | REQ-LDPTL-019 | DOC-v1.0-FIG-02 | User đang ở trang LDP Thu Lead | User click 1 CTA "Nhận tư vấn"/"Đăng ký ngay" trigger popup Form thu lead | Popup hiển thị đủ tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ" + sub "Nhận ưu đãi tốt nhất hôm nay", 3 field (Nhập họ và tên*, Nhập số điện thoại*, Chọn khu vực* — dropdown), nút "Đăng ký tư vấn", nút đóng (X) | P2 | UI | NEW |
| SC-LDPTL-UI-038 | Validation trường bắt buộc trong Popup Form thu lead khi submit thiếu dữ liệu | REQ-LDPTL-019 | DOC-v1.0-FIG-02 | Popup Form thu lead đang mở, chưa nhập field nào | User để trống 1 hoặc nhiều field bắt buộc (Họ và tên*/Số điện thoại*/Khu vực*) rồi click "Đăng ký tư vấn" | Hệ thống chặn submit, hiển thị thông báo lỗi yêu cầu nhập đủ field bắt buộc — hành vi cụ thể (inline error/toast) chờ xác nhận khi vibe-test | P2 | Negative | NEW |
| SC-LDPTL-UI-039 | [Mobile] Popup Form thu lead hiển thị đúng trên Mobile | REQ-LDPTL-019 | DOC-v1.0-FIG-02 | User đang truy cập LDP Thu Lead trên thiết bị/viewport Mobile (≤375px), đã trigger popup Form thu lead | Quan sát layout popup trên Mobile | Popup hiển thị dạng modal full-width căn giữa màn hình, nền overlay tối phía sau, đủ cùng nội dung/field như Desktop (tiêu đề, sub, 3 field, CTA submit, nút đóng) | P2 | UI | NEW |
| SC-LDPTL-UI-040 | [Mobile] Popup So sánh gói cước hiển thị đúng trên Mobile (cuộn ngang) | REQ-LDPTL-006 | DOC-v1.0-FIG-02 | User đang truy cập LDP Thu Lead trên thiết bị/viewport Mobile (≤375px), Popup So sánh gói cước đang mở | Quan sát bảng so sánh trong popup, thử vuốt ngang | Bảng hiển thị đủ tiêu đề + cột "Tên gói" cố định bên trái, các cột gói còn lại cuộn ngang được (không vỡ layout/cắt chữ), đủ 5 gói khi cuộn hết, ghi chú giá cuối bảng vẫn hiển thị | P3 | UI | NEW |

#### Source Detail bổ sung (Form thu lead + Popup So sánh Mobile, phát hiện 2026-07-23 theo câu hỏi user về coverage)

##### SC-LDPTL-UI-037/038/039 — Popup Form thu lead (layout, Desktop + Mobile)

**Source Quote:**
> Desktop (`946:34217`): "NHẬN TƯ VẤN MIỄN PHÍ" / "Nhận ưu đãi tốt nhất hôm nay" / "Nhập họ và tên *" / "Nhập số điện thoại *" / "Chọn khu vực* *" / "Đăng ký tư vấn". Mobile (`946:42889`, 375×812): cùng nội dung, modal full-width.

**Source Location:** `DOC-v1.0-FIG-02 frame liên quan 946:34217 (desktop) / 946:42889 (mobile)`

**Analyst Note:** Xác nhận qua Figma screenshot trực tiếp (2026-07-23) sau khi user hỏi lại coverage — trước đó chỉ test popup mở đúng tiêu đề (SC-LDPTL-UI-015/CMS-006), thiếu TC layout/field riêng và thiếu hẳn bản Mobile. SC-LDPTL-UI-038 (validation) là suy luận theo pattern chuẩn (dấu `*` = required) — hành vi lỗi cụ thể (message/vị trí hiển thị) chưa có annotation trong wireframe tĩnh, cần vibe-test xác nhận.

##### SC-LDPTL-UI-040 — Popup So sánh gói cước trên Mobile

**Source Quote:** *(Quan sát trực tiếp từ screenshot node `553:19415` "Pop_up - So sánh gói cước" 375×818 — bảng hiển thị đủ cột "Tên gói" bên trái + cột "Internet GIGA" trọn vẹn, cột kế tiếp bị cắt ở mép phải màn hình, thanh cuộn ngang xuất hiện ở đáy bảng)*

**Source Location:** `DOC-v1.0-FIG-02 node id 553:18974, sub-node 553:19415 (Mobile, "bản mobile con bên phải")`

**Analyst Note:** Khác Desktop (hiển thị đủ 5 cột cùng lúc, SC-LDPTL-UI-017), Mobile chỉ hiển thị 1-2 cột/lần và cần cuộn ngang để xem hết 5 gói — bổ sung sau khi user hỏi lại vì bản đầu chỉ test Desktop.

#### Source Detail (LDP-THULEAD, verbatim quotes)

> Source Quote / Source Location / Analyst Note đầy đủ cho từng `REQ-LDPTL-*` đã ghi tại `MEMORY.md` §4.1 (mục "Module LDP-THULEAD") — mỗi scenario ở trên map trực tiếp 1-1 hoặc N-1 vào đúng 1 REQ, xem REQ ID tương ứng trong cột "Req ID" của bảng GWT. Không lặp lại quote ở đây để tránh trùng lặp/lệch nguồn khi cập nhật.

##### Ghi chú riêng theo nhóm scenario đặc biệt

- **SC-LDPTL-UI-006/007/014/015/018 (đích CTA):** Xem `MEMORY.md` §6.1 C-LDPTL-4 — đích CTA đã xác nhận 1 phần qua CMS (Hero chính=`/dang-ky`, Hero phụ=`#cac-goi-cuoc`), còn "Mua ngay" trên card/popup so sánh CHƯA xác nhận trực tiếp — Expected Result viết ở mức "đúng đích đã cấu hình" để tránh false-negative.
- **SC-LDPTL-UI-020 (số card "Ưu đãi, tiện ích"):** Xem `MEMORY.md` §6.1 C-LDPTL-3 — CMS mô tả "6 chỉ số" nhưng wireframe chỉ cấu hình 4, Expected Result verify theo số lượng đang cấu hình thực tế (Rule K, không hardcode "4" cứng).
- **SC-LDPTL-UI-035 (nhãn tab Mobile):** Xem `MEMORY.md` §6.1 C-LDPTL-2 — khác biệt nhãn tab Mobile/Desktop ghi nhận là hiện trạng quan sát được, KHÔNG coi là bug mặc định vì chưa xác nhận chủ đích.
- **SC-LDPTL-CMS-001/002 (SKU/Product Hub linkage):** Nguồn trực tiếp từ thao tác CMS `DOC-v1.0-CMS-01 §5.3` — phát hiện mới, độ tin cậy cao hơn tương tác tương đương ở LDP SA (còn open ở C-LDPSA-10).

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Origin Version | Priority | Reference |
|-------------|----------|--------|---------------|----------|-----------|

_(Không có — v1.0 là version đầu tiên.)_

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|

_(Không có.)_
