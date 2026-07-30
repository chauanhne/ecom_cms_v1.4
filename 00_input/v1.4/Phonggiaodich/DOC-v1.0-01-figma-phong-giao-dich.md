# DOC-v1.0-01 — Figma Design: Trang Phòng Giao Dịch (Store Locator)

## Metadata

| Field | Value |
|---|---|
| Nguồn | Figma |
| Figma URL | https://www.figma.com/design/w8fUj5Kn7h1iZaB0LSPZQE/tongdaiwifi.com?node-id=21674-69647 |
| File key | `w8fUj5Kn7h1iZaB0LSPZQE` |
| Canvas | `21674:69647` — "Trang phòng giao dịch" |
| Section chính | `21674:70392` — "Trang phòng giao dịch_22/06/2026" |
| Ngày thiết kế (theo tên section) | 22/06/2026 |
| Sản phẩm | tongdaiwifi.com — FPT Telecom (Internet/Wifi service site) |
| Module đề xuất | `STORE-LOCATOR` (trang "Phòng giao dịch" — tìm kiếm/hiển thị danh sách cửa hàng/phòng giao dịch trên bản đồ) |
| Ghi chú version | Tên section gắn ngày 22/06/2026 trùng bối cảnh sáp nhập đơn vị hành chính VN — có modal "Địa chỉ hành chính cũ" liên quan trực tiếp đến việc này (xem §5) |

## 1. Tổng quan chức năng

Trang "Phòng giao dịch" cho phép người dùng tìm kiếm và xem danh sách phòng giao dịch/cửa hàng FPT Telecom theo Tỉnh/Thành phố và Phường/Xã, xem vị trí trên bản đồ (Google Map), xem chi tiết một cửa hàng (địa chỉ, SĐT, giờ mở/đóng cửa) và thực hiện hành động "Xem chỉ đường" / "Liên hệ tư vấn". Trang có một modal phụ "Địa chỉ hành chính cũ" xác nhận lại vị trí lắp đặt theo đơn vị hành chính mới.

Layout có 2 breakpoint: Desktop (1920px, 2 cột: danh sách trái + bản đồ phải) và Mobile (375px, xếp dọc: danh sách trên + bản đồ dưới).

## 2. Screen / State Inventory

| # | Node ID | Tên frame Figma | Device | Kích thước | Mô tả state |
|---|---|---|---|---|---|
| 1 | `21674:70393` | Phòng giao dịch_Default | Desktop | 1920×2014 | Trạng thái mặc định khi vào trang, chưa chọn bộ lọc |
| 2 | `21674:70658` | Phòng giao dịch_Typing & focus | Desktop | 1920×2014 | Dropdown Tỉnh/Thành đang focus, ô tìm kiếm + danh sách gợi ý hiển thị |
| 3 | `21674:70744` | Phòng giao dịch_valid | Desktop | 1920×2014 | Đã chọn Tỉnh/Thành phố (Hồ Chí Minh) |
| 4 | `21674:70803` | Pop_up - Địa chỉ cũ | Desktop | 1920×1080 | Modal "Địa chỉ hành chính cũ" hiển thị đè lên trang (nền mờ) |
| 5 | `21674:70888` | Phòng giao dịch_Default | Mobile | 375×3128 | Trạng thái mặc định, mobile, full page (search → list → map → trust badges → footer) |
| 6 | `21674:70948` | Phòng giao dịch_valid | Mobile | 375×3128 | Đã chọn Tỉnh/Thành phố, mobile |
| 7 | `21674:71008` | Phòng giao dịch_Typing & focus | Mobile | 375×3128 | Dropdown Tỉnh/Thành đang focus, mobile |
| 8 | `21674:71071` | Modal (store detail) | Mobile | 375×812 | Bottom-sheet chi tiết cửa hàng khi chọn 1 điểm trên map |
| 9 | `21674:71162` | Modal (địa chỉ cũ) | Mobile | 375×812 | Modal "Địa chỉ hành chính cũ", mobile |

Ngoài ra section `21674:70273` ("Component") chứa các component states dùng nội bộ (không phải screen thật): `Location Info` (Actived=No/Yes × Device=Desktop/Mobile) và `Map point` (Actived=No/Yes) — đây là các biến thể trạng thái của 1 item trong danh sách cửa hàng và của 1 pin trên bản đồ.

## 3. Desktop — Phòng giao dịch_Default (`21674:70393`)

### 3.1 Header / Navigation (component dùng chung — "Header and Footer")
- Thanh trên cùng: `Khách hàng cá nhân` (tab đang active) | `Khách hàng doanh nghiệp`; bên phải: vị trí `📍 Hồ Chí Minh`, `👤 Đăng nhập`
- Thanh nav chính: logo `FPT Telecom`; menu `Sản phẩm dịch vụ ▾`, `Tin tức`, `Đặc quyền hội viên ▾`, `Thanh toán & hỗ trợ ▾`; ô tìm kiếm placeholder `Nhập thông tin tìm kiếm`
- Breadcrumb: `🏠 > Phòng giao dịch`

> **Lưu ý khác biệt breadcrumb:** ở state mobile "Typing & focus" (`21674:71008`), breadcrumb hiển thị là `Thanh toán & hỗ trợ > Phòng giao dịch` (3 cấp), trong khi ở các state khác breadcrumb chỉ có `🏠 > Phòng giao dịch` (2 cấp). Cần xác nhận với dev/design đâu là breadcrumb đúng — có khả năng "Phòng giao dịch" là trang con của mục menu "Thanh toán & hỗ trợ".

### 3.1a Header / Navigation (Mobile) — bổ sung 2026-07-22, quan sát từ `mobile_default_p1.png` (frame `21674:70888`, cùng ảnh chụp màn hình đã dùng để phân tích §3.2 mobile nhưng phần header trước đó chưa được ghi vào tài liệu này

> Ghi chú: phần này bị bỏ sót ở lần phân tích đầu (2026-07-21) dù đã có screenshot — bổ sung lại để đảm bảo coverage đầy đủ trước khi generate-tc.

- Status bar hệ thống: `9:41`, icon sóng/wifi/pin — thuộc OS chrome, KHÔNG phải phạm vi test của trang
- Thanh header mobile: icon `☰` (hamburger menu, mở menu điều hướng); logo `FPT Telecom`; ô tìm kiếm rút gọn `Tìm kiếm` (icon kính lúp); icon giỏ hàng `🛒` kèm badge số lượng (quan sát giá trị mẫu `5`)
- Ngay dưới thanh header: vị trí `📍 Hồ Chí Minh` (giữ nguyên vị trí hiển thị như desktop, căn phải)
- Breadcrumb: `🏠 > Phòng giao dịch` (khớp desktop ở state Default; xem lưu ý khác biệt ở state Typing & focus phía trên)

### 3.2 Khối tìm kiếm (trái)
- Tiêu đề: `Tìm kiếm cửa hàng`
- Dropdown 1 (placeholder): `Chọn Tỉnh/ Thành phố`
- Dropdown 2 (placeholder): `Chọn phường/ Xã`
- Khối `Kết quả hiển thị` — ẩn mặc định (`hidden=true`), dự kiến hiện dòng thông báo số lượng kết quả sau khi lọc (nội dung text thực tế chưa lộ ra ở state Default/valid vì bị ẩn — **cần xác nhận nội dung text và điều kiện hiển thị**).
- Danh sách cửa hàng (`Store list container`, có scroll bar riêng), mỗi item hiển thị:
  - Tên cửa hàng, vd: `FPT Telecom Quận 1`
  - Địa chỉ (icon pin), vd: `124 Sương Nguyệt Ánh, Phường Bến Thành, TP. Hồ Chí Minh`
  - SĐT (icon phone): `1900 6600`
  - Trạng thái giờ mở cửa (icon đồng hồ): 2 biến thể quan sát được:
    - `Đã đóng cửa` (màu đỏ) • `Mở cửa lúc 08:30`
    - `Đang mở` (màu xanh) • `Đóng cửa lúc 22:00`
  - 1 item có thể ở trạng thái "được chọn" (viền xanh, khớp với pin đang active trên map) — quan sát được ở item `FPT Telecom Quận 7`

### 3.3 Bản đồ (phải)
- Google Map nhúng (`Map`/`Satellite` toggle), nhiều pin cửa hàng
- Khi 1 pin được chọn: info-card nổi lên trên map gồm: Tên cửa hàng, địa chỉ, SĐT, trạng thái giờ mở cửa, và 2 nút hành động:
  - `Xem chỉ đường` (nút chính, nền xanh)
  - `Liên hệ tư vấn` (nút phụ, viền/nền nhạt)
  - Nút đóng `✕` trên info-card

### 3.4 Khối USP / trust badges (4 cột, dưới khối tìm kiếm+map)
| Icon | Tiêu đề | Mô tả |
|---|---|---|
| ✅ | `Thương hiệu đảm bảo` | `Nhập khẩu bảo hành chính hãng` |
| 🔄 | `Đổi trả dễ dàng` | `Theo chính sách đổi trả tại FPT Telecom` |
| 🚚 | `Giao hàng tận nơi` | `Trên toàn quốc, miễn phí` |
| 🛡️ | `Sản phẩm chất lượng` | `Đảm bảo tương thích và độ bền cao` |

### 3.5 Footer (component dùng chung)
- Logo + thông tin pháp lý: `Giấy chứng nhận ĐKDN số 0101778163 do Sở Kế hoạch và Đầu tư Thành phố Hà Nội cấp ngày 28/07/2005`; `Giấy phép cung cấp dịch vụ viễn thông số 255/GP-CVT do Cục Viễn Thông cấp ngày 07/11/2022`
- `Công ty Cổ phần Viễn thông FPT` — địa chỉ, email `hotrokhachhang@fpt.com`, hotline `024 7300 2222`, người đại diện `Ông Hoàng Việt Anh`
- 3 cột sitemap: `Về FPT Telecom`, `Khách hàng FPT Telecom`, `Sản phẩm dịch vụ`
- Social icons + hotline `1900 6600`

> **Footer mobile (bổ sung 2026-07-22, `mobile_default_p3.png`):** trên mobile, các cột sitemap hiển thị dạng accordion có thể mở/đóng — quan sát mục `Về FPT Telecom` kèm icon mũi tên (`▲` khi mở), các mục `Giới thiệu chung`, `Liên kết - Thành viên`, `Khách hàng - Đối tác`, `Quan hệ cổ đông`, `Tập đoàn FPT`, `Tuyển dụng` hiển thị bên dưới khi mở. Chưa quan sát được state đóng (collapsed) trong ảnh chụp — giả định hành vi accordion chuẩn (click tiêu đề → toggle mở/đóng danh sách con).

## 4. State: Typing & focus (`21674:70658` desktop / `21674:71008` mobile)

- Khi user click vào Dropdown 1 (`Chọn Tỉnh/ Thành phố`), dropdown mở ra 1 ô input tìm kiếm con:
  - Placeholder: `Nhập thông tin`
  - Danh sách gợi ý bên dưới (autocomplete), quan sát được các giá trị mẫu: `Hồ Chí Minh`, `Hà Nội`, `Đà Nẵng`, `Lào Cai`, `Sơn La`
- Node phụ `Frame 2144771834 > Input text` xuất hiện dưới `Dropdown container` ở state này (chưa rõ nội dung/mục đích cụ thể — có thể là dòng gợi ý/no-result, **cần xác nhận**)
- Danh sách cửa hàng bên dưới bị dropdown gợi ý che một phần nhưng vẫn hiển thị (không bị ẩn hoàn toàn)

## 5. Modal: Địa chỉ hành chính cũ (`21674:70803` desktop / `21674:71162` mobile)

Modal hiển thị đè lên trang (nền trang bị làm mờ/tối — dimmed overlay), không cho thao tác nền cho đến khi đóng hoặc xác nhận.

- Tiêu đề: `Địa chỉ hành chính cũ`
- Mô tả: `Bạn vui lòng xác nhận vị trí lắp đặt để cập nhật vị trí hành chính mới`
- 3 dropdown xếp dọc (đều dạng placeholder, chưa chọn):
  1. `Chọn thành phố`
  2. `Chọn quận/ huyện`
  3. `Chọn phường/ xã`
- Nút chính: `Xác nhận` (full-width, nền xanh dương)
- Nút đóng `✕` ở góc trên phải tiêu đề

> **Ngữ cảnh nghiệp vụ suy luận:** Modal này khả năng cao phục vụ việc cập nhật địa chỉ khách hàng đã lắp đặt trước đó (theo đơn vị hành chính cũ) sang đơn vị hành chính mới (theo đợt sáp nhập tỉnh/thành 2025-2026 tại VN). **Cần xác nhận với BA/PO**: (a) modal này xuất hiện khi nào (lần đầu đăng nhập? khi vào trang Phòng giao dịch nếu tài khoản có địa chỉ cũ chưa cập nhật? mỗi lần vào trang?), (b) 3 dropdown có quan hệ cascading (chọn Thành phố mới hiện Quận/huyện tương ứng) hay độc lập, (c) có validate bắt buộc chọn đủ 3 cấp mới cho phép bấm `Xác nhận` không, (d) hành vi khi bấm `✕` đóng mà chưa xác nhận (có hỏi lại lần sau không), (e) có case lỗi (địa chỉ không tồn tại trong hệ thống mới, mất kết nối, v.v.) không thấy state lỗi trong Figma.

## 6. Modal: Chi tiết cửa hàng (mobile bottom-sheet) (`21674:71071`)

Khi user chọn 1 pin/marker trên bản đồ (mobile), hiện bottom-sheet đè phần dưới màn hình:
- Tên cửa hàng: `FPT Telecom Quận 7`
- Địa chỉ: `66 đường Hoàng Diệu 2, Khu Phố 3, Thủ Đức`
- SĐT: `1900 6600`
- Trạng thái: `Đang mở` (xanh) • `Đóng cửa lúc 22:00`
- 2 nút: `Xem chỉ đường` (chính) / `Liên hệ tư vấn` (phụ)
- Nút đóng `✕`

Đây là tương đương mobile của info-card nổi trên map ở desktop (§3.3).

## 7. State: valid (`21674:70744` desktop / `21674:70948` mobile)

- Dropdown 1 hiển thị giá trị đã chọn: `Hồ Chí Minh`
- Dropdown 2 vẫn ở placeholder `Chọn phường/ Xã` (chưa chọn)
- Danh sách cửa hàng: trong bản mock hiển thị cùng dữ liệu như state Default (không thấy filter khác biệt trực quan) — **cần xác nhận**: sau khi chọn Tỉnh/Thành, danh sách cửa hàng/pin trên map có được lọc theo lựa chọn không, và khối `Kết quả hiển thị` (ẩn) có hiện ra kèm text đếm số lượng (vd "Tìm thấy X cửa hàng") hay không.

## 8. Ghi nhận khác biệt dữ liệu mock giữa các frame (không chắc là behavior thật)

- Ở state Default (desktop, `21674:70393`), item `FPT Telecom Quận 1` hiển thị `Đã đóng cửa • Mở cửa lúc 08:30`; nhưng ở state Default (mobile, `21674:70888`) cùng item lại hiển thị `Đang mở • Đóng cửa lúc 22:00`. Đây có thể chỉ là dữ liệu mock không đồng bộ giữa 2 frame, không phản ánh business rule — QC cần lưu ý không suy diễn thành yêu cầu chức năng, nhưng nên hỏi lại BA/dev nếu muốn chắc chắn.

## 9. Danh sách câu hỏi mở (Open Questions) tổng hợp

1. Breadcrumb đúng là `🏠 > Phòng giao dịch` hay `... > Thanh toán & hỗ trợ > Phòng giao dịch`?
2. Nội dung & điều kiện hiển thị của khối `Kết quả hiển thị` (hidden by default) là gì?
3. Dropdown Tỉnh/Thành và Phường/Xã có quan hệ cascading không (chọn Tỉnh/Thành trước mới enable Phường/Xã)?
4. Chọn bộ lọc có filter lại danh sách cửa hàng + pin trên map không? Có phân trang / lazy-load khi danh sách dài không?
5. Modal "Địa chỉ hành chính cũ": điều kiện trigger, có bắt buộc xác nhận không (có thể đóng bỏ qua không), có cascading giữa 3 dropdown không, có case lỗi không.
6. Frame phụ `Frame 2144771834 > Input text` ở state Typing & focus dùng để làm gì (no-result message?).
7. Hành vi nút `Liên hệ tư vấn` — mở form, gọi hotline, hay chat?
8. Hành vi nút `Xem chỉ đường` — mở Google Maps app/tab mới với route tới cửa hàng?
9. Giới hạn/validate của ô tìm kiếm Tỉnh/Thành (`Nhập thông tin`) khi không có kết quả khớp?
10. Icon giỏ hàng `🛒` (badge `5`) ở header mobile — có thuộc phạm vi trang Phòng giao dịch không, hay là component giỏ hàng dùng chung toàn site (trang này không có "sản phẩm" để mua)? Số `5` có phải dữ liệu mock cố định hay động theo giỏ hàng thật?
11. Address container (icon + text label, ẩn mặc định trong Header container của khối tìm kiếm) hiển thị khi nào? (có thể là hiển thị địa chỉ đã chọn sau khi filter, tương tự vai trò của khối `Kết quả hiển thị`)
