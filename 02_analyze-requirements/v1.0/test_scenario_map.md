# Test Scenario Map — v1.0

## Tổng quan
- Tổng số scenarios: 70 (NEW: 70, MODIFIED: 0, CARRIED: 0)
- Phân bổ priority: P1: 49 | P2: 17 | P3: 4
- Update 2026-07-03: +SC-COMMON-028 (Block Thông tin lắp đặt/khách hàng mirror) + SC-COMMON-029 (Block Thông tin thanh toán) — tách từ REQ tổng hợp per-module (REQ-UF-002/INET-003/AP-002/CAM-002) lên REQ-COMMON-010/011; vá gap block-content không có TC riêng ở UF/AP/CAM.

## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### COMMON — Rule chung (validation + PTTT + popup)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-COMMON-001 | Họ tên | REQ-COMMON-001 | DOC-v1.0-01 | Đang ở form có trường Họ tên | Nhập "Nguyen Van A" (chỉ chữ, ≤100) | Chấp nhận, không báo lỗi, hiện icon x cuối textbox | P2 | Functional | NEW |
| SC-COMMON-002 | Họ tên | REQ-COMMON-001 | DOC-v1.0-01 | Trường Họ tên trống | Submit/blur không nhập | Báo lỗi "Vui lòng nhập họ tên." + border đỏ | P1 | Business Rule | NEW |
| SC-COMMON-003 | Họ tên | REQ-COMMON-001 | DOC-v1.0-01 | Trường Họ tên | Nhập có số/ký tự đặc biệt ("Nguyen123") | Báo lỗi "Họ tên không hợp lệ." + border đỏ textbox | P1 | Business Rule | NEW |
| SC-COMMON-004 | Họ tên | REQ-COMMON-001 | DOC-v1.0-01 | Trường Họ tên | Nhập 100 ký tự (biên), rồi thử 101 | 100 hợp lệ; >100 bị chặn không nhập thêm | P2 | Business Rule | NEW |
| SC-COMMON-005 | Icon clear | REQ-COMMON-001/006 | DOC-v1.0-01 | Textbox có data | Click icon x cuối textbox | Xóa toàn bộ data đã nhập | P3 | UI | NEW |
| SC-COMMON-006 | SĐT | REQ-COMMON-002 | DOC-v1.0-01 | Trường SĐT | Nhập "0964633310" (10 số, đầu 0) | Chấp nhận, không lỗi | P2 | Functional | NEW |
| SC-COMMON-007 | SĐT | REQ-COMMON-002 | DOC-v1.0-01 | Trường SĐT trống | Submit không nhập | Báo lỗi "Vui lòng nhập số điện thoại." + border đỏ | P1 | Business Rule | NEW |
| SC-COMMON-008 | SĐT | REQ-COMMON-002 | DOC-v1.0-01 | Trường SĐT | Nhập "1964633310" (không đầu 0) / có chữ | Báo lỗi "Số điện thoại không hợp lệ." + border đỏ | P1 | Business Rule | NEW |
| SC-COMMON-009 | SĐT | REQ-COMMON-002 | DOC-v1.0-01 | Trường SĐT | Nhập 9 số / 11 số (biên) | 9 số → lỗi không hợp lệ; chặn nhập quá 10 số | P2 | Business Rule | NEW |
| SC-COMMON-010 | Tỉnh/TP | REQ-COMMON-003 | DOC-v1.0-01 | Dropdown Tỉnh/TP chưa chọn | Submit không chọn | Báo lỗi "Vui lòng chọn tỉnh/thành phố." + border đỏ | P1 | Business Rule | NEW |
| SC-COMMON-011 | Tỉnh/TP | REQ-COMMON-003 | DOC-v1.0-01 | Mở dropdown Tỉnh/TP | Gõ search contain 1 phần tên tỉnh → chọn | Lọc đúng theo contain; chọn xong load Phường/Xã + Tên đường | P2 | Functional | NEW |
| SC-COMMON-012 | Phường/Xã | REQ-COMMON-004 | DOC-v1.0-01 | Đã chọn Tỉnh, Phường/Xã chưa chọn | Submit không chọn | Báo lỗi "Vui lòng chọn phường/xã." + border đỏ | P1 | Business Rule | NEW |
| SC-COMMON-013 | Phường/Xã | REQ-COMMON-004 | DOC-v1.0-01 | Đã chọn Tỉnh + có gói trong giỏ | Chọn Phường/Xã có chính sách giá không đổi | Gọi API chính sách; giữ nguyên giá tại Tạm tính | P1 | Integration | NEW |
| SC-COMMON-014 | Phường/Xã | REQ-COMMON-004 | DOC-v1.0-01 | Đã chọn Tỉnh + có gói | Chọn Phường/Xã có chính sách giá khác | Gọi API chính sách; cập nhật lại giá tại Tạm tính | P1 | Integration | NEW |
| SC-COMMON-015 | Phường/Xã | REQ-COMMON-004 | DOC-v1.0-01 | Đã chọn Tỉnh + có gói | Chọn Phường/Xã KHÔNG có chính sách | Hiện dialog "Chưa hỗ trợ chính sách!" + body "Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn. Mọi thắc mắc, vui lòng liên hệ 1900 6600 để được giải đáp. Xin cảm ơn!" (✅ C-COMMON-001 chốt 2026-07-06) + đẩy KHTN → Đóng về homepage, chặn checkout | P1 | Business Rule | NEW |
| SC-COMMON-016 | Tên đường | REQ-COMMON-005 | DOC-v1.0-01 | Đã chọn Phường/Xã, Tên đường chưa chọn | Submit không chọn | Báo lỗi "Vui lòng chọn tên đường." + border đỏ | P1 | Business Rule | NEW |
| SC-COMMON-017 | Tên đường | REQ-COMMON-005 | DOC-v1.0-01 | Mở dropdown Tên đường | Search contain | Lọc danh sách Tên đường theo Phường/Xã đã chọn | P2 | Functional | NEW |
| SC-COMMON-018 | Số nhà | REQ-COMMON-006 | DOC-v1.0-01 | Trường Số nhà trống | Submit không nhập | Báo lỗi "Vui lòng nhập số nhà." + border đỏ | P1 | Business Rule | NEW |
| SC-COMMON-019 | Số nhà | REQ-COMMON-006 | DOC-v1.0-01 | Trường Số nhà | Nhập ký tự bất kỳ; thử 50 ký tự rồi 51 | Cho nhập mọi ký tự; 50 hợp lệ; >50 bị chặn | P2 | Business Rule | NEW |
| SC-COMMON-020 | Ghi chú | REQ-COMMON-007 | DOC-v1.0-01 | Trường Ghi chú (optional) | Bỏ trống / nhập 100 ký tự / 101 | Bỏ trống vẫn submit OK; 100 hợp lệ; >100 chặn | P3 | Business Rule | NEW |
| SC-COMMON-021 | PTTT COD | REQ-COMMON-008 | DOC-v1.0-01 | Checkout, chọn PTTT = COD | Click btn Thanh toán | Về màn hoàn tất "Chưa thanh toán" (bước hoàn tất xanh lá) + luồng hậu kỳ tạo HĐ, đẩy khoản thu vào PTC | P1 | Functional | NEW |
| SC-COMMON-022 | PTTT Online | REQ-COMMON-008 | DOC-v1.0-01 | Checkout, chọn PTTT Online (ATM/Visa) | Thanh toán thành công ở cổng bên thứ 3 | Về màn hoàn tất "Đã thanh toán" (xanh lá) + tạo HĐ KHÔNG đẩy khoản thu vào PTC | P1 | Functional | NEW |
| SC-COMMON-023 | PTTT Online | REQ-COMMON-008 | DOC-v1.0-01 | Đang ở cổng thanh toán bên thứ 3 | Hủy thanh toán / back về | Quay về màn thanh toán; chỉ được đổi PTTT, các thông tin còn lại disable | P1 | Functional | NEW |
| SC-COMMON-024 | Popup convert | REQ-COMMON-009 | DOC-v1.0-01 | Mở popup Địa chỉ hành chính cũ | Chọn đủ 4 cấp (Tỉnh>Quận>Phường>Đường) convert thành công | Hiện field "Địa chỉ hành chính mới"; btn Xác nhận enable | P1 | Functional | NEW |
| SC-COMMON-025 | Popup convert | REQ-COMMON-009 | DOC-v1.0-01 | Mở popup, đang nhập 4 cấp | Convert không thành công (địa chỉ không map được) | btn Xác nhận vẫn disable | P2 | Business Rule | NEW |
| SC-COMMON-026 | Popup convert | REQ-COMMON-009 | DOC-v1.0-01 | Convert thành công, btn Xác nhận enable | Click btn Xác nhận | Dropdown địa chỉ bên ngoài load theo data tại "Địa chỉ hành chính mới" | P1 | Functional | NEW |
| SC-COMMON-027 | Popup convert | REQ-COMMON-009 | DOC-v1.0-01 | Popup đang mở | Click icon X | Tắt popup, không thay đổi địa chỉ ngoài | P3 | UI | NEW |
| SC-COMMON-028 | Block Thông tin lắp đặt/khách hàng | REQ-COMMON-010 | DOC-v1.0-01 | Đã nhập Thông tin cá nhân + Địa chỉ lắp đặt; ở màn/bước Thanh toán | Quan sát Block Thông tin lắp đặt (INET) / Thông tin khách hàng (UF/AP/CAM) | Load đúng Họ tên, SĐT, Địa chỉ theo data đã nhập (UF: chỉ SĐT, no địa chỉ) | P2 | Functional | NEW |
| SC-COMMON-029 | Block Thông tin thanh toán | REQ-COMMON-011 | DOC-v1.0-01 | Đã chọn gói/SPDV; ở màn/bước Thanh toán | Quan sát Block Thông tin thanh toán | Load đúng tên gói/chu kỳ/SL/số tiền tại SPDV đã chọn; (INET) số tiền động theo địa chỉ từ QLCS | P1 | Business Rule | NEW |

#### Source Detail per Scenario

##### SC-COMMON-001..005 — Validation Họ tên + icon clear
**Source Quote:** see `MEMORY.md §4.1 REQ-COMMON-001` (verbatim rule Họ tên).
**Analyst Note:** Positive (001) / required (002) / format (003) / boundary 100 (004) / icon clear (005) derive trực tiếp từ 4 dòng rule. Định nghĩa "chữ" hợp lệ phụ thuộc C-COMMON-002.

##### SC-COMMON-006..009 — Validation Số điện thoại
**Source Quote:** see `MEMORY.md §4.1 REQ-COMMON-002`.
**Analyst Note:** Valid 10 số đầu 0 (006) / required (007) / format sai (008) / boundary 9-11 số (009). Đầu số nhà mạng phụ thuộc C-COMMON-003.

##### SC-COMMON-010..017 — Cascade địa chỉ (Tỉnh → Phường/Xã → Tên đường) + API chính sách
**Source Quote:** see `MEMORY.md §4.1 REQ-COMMON-003 / -004 / -005`.
**Analyst Note:** Cascade 3 cấp + search contain. SC-013/014/015 là 3 nhánh API chính sách giá (không đổi / đổi / không có). SC-015 expected message ✅ đã chốt (C-COMMON-001 RESOLVED 2026-07-06 — dialog "Chưa hỗ trợ chính sách!"); hành vi về homepage + chặn checkout đều test được.

##### SC-COMMON-018..020 — Số nhà + Ghi chú
**Source Quote:** see `MEMORY.md §4.1 REQ-COMMON-006 / -007`.
**Analyst Note:** Số nhà required max 50, ký tự bất kỳ; Ghi chú optional max 100. Boundary là ứng viên BVA.

##### SC-COMMON-021..023 — Phương thức thanh toán (COD / Online success / Online cancel)
**Source Quote:** see `MEMORY.md §4.1 REQ-COMMON-008`.
**Analyst Note:** 3 nhánh PTTT chính. Lưu ý môi trường: chỉ ATM/Visa test trực tiếp web; PTTT online khác cần app mobile (Risk R2).

##### SC-COMMON-024..027 — Popup convert địa chỉ hành chính cũ
**Source Quote:** see `MEMORY.md §4.1 REQ-COMMON-009`.
**Analyst Note:** Enable/disable btn Xác nhận theo kết quả convert; data test convert 3→2 cấp ("Tây Ninh - Long An>..." → "Khu vực 3, Xã Hiệp Hòa, Tây Ninh").

##### SC-COMMON-028 — Block Thông tin lắp đặt / khách hàng (mirror)
**Source Quote:**
> INET: "Block Thông tin lắp đặt — Gồm các trường: Họ tên, số điện thoại, địa chỉ — Load theo thông tin đã nhập tại block Block Thông tin cá nhân || Block Địa chỉ lắp đặt"
> UF: "Block Thông tin khách hàng — Load data theo thông tin cá nhân, thông tin lắp đặt (nếu có)"
> AP/CAM: "Block Thông tin khách hàng — Gồm: Họ tên, Số điện thoại, Địa chỉ => Load data đã nhập tại Thông tin cá nhân, Địa chỉ lắp đặt"
**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 30/37 · sheet "Đăng ký UltraFast" · row 36 · sheet "Đăng ký AP" · row 33 · sheet "Đăng ký camera" · row 43`
**Analyst Note:** Block mirror (read-only) load lại Họ tên/SĐT/Địa chỉ đã nhập. Áp dụng cả 4 module (INET gọi "Thông tin lắp đặt"; UF/AP/CAM gọi "Thông tin khách hàng" — cùng bản chất). UF không có địa chỉ lắp đặt → chỉ mirror SĐT. INET đã có TC riêng TC-INET-004 (override). Trước đây bị gộp vào REQ tổng hợp per-module → nay nâng lên REQ-COMMON-010.

##### SC-COMMON-029 — Block Thông tin thanh toán
**Source Quote:**
> UF/AP/CAM: "Block Thông tin thanh toán — Load đúng thông tin tại Sản phẩm dịch vụ đã chọn"
> INET: "Block Thông tin thanh toán — Load đúng thông tin tại Sản phẩm dịch vụ đã chọn + số tiền tương ứng (data động theo địa chỉ từ QLCS, mỗi địa chỉ có thể có giá khác nhau)"
**Source Location:** `DOC-v1.0-01 sheet "Đăng ký UltraFast" · row 37 · sheet "Đăng ký internet" · row 31/38 · sheet "Đăng ký AP" · row 34 · sheet "Đăng ký camera" · row 44`
**Analyst Note:** Block hiển thị thông tin SPDV đã chọn (tên gói/chu kỳ/số lượng/số tiền). Áp dụng cả 4 module. INET có biến thể số tiền động theo địa chỉ (QLCS) → override TC-INET-005. Trước đây chỉ được phủ gián tiếp qua SC "Cần thanh toán" (SC-*-…); nay có SC/TC block-content riêng, nâng lên REQ-COMMON-011.

### UF — Đăng ký UltraFast

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-UF-001 | Chi tiết → checkout | REQ-UF-001 | DOC-v1.0-01 | Màn chi tiết gói UltraFast | Chọn chu kỳ bất kỳ → click "Mua ngay" | Điều hướng checkout, load đúng chu kỳ + số tiền | P1 | Functional | NEW |
| SC-UF-002 | Block SPDV | REQ-UF-002 | DOC-v1.0-01 | Tại checkout UltraFast | Quan sát Block Sản phẩm dịch vụ đã chọn | Load đúng tên gói, chu kỳ, số lượng, số tiền đã chọn | P1 | Functional | NEW |
| SC-UF-003 | PTTT online only | REQ-UF-003 | DOC-v1.0-01 | Checkout UltraFast | Quan sát Block Phương thức thanh toán | Chỉ hiện PTTT online (không COD), đúng danh sách QLCS | P1 | Business Rule | NEW |
| SC-UF-004 | btn Thanh toán | REQ-UF-004 | DOC-v1.0-01 | Còn trường bắt buộc chưa nhập | Click btn Thanh toán | Không thực hiện thanh toán (chặn) | P1 | Business Rule | NEW |
| SC-UF-005 | btn Thanh toán | REQ-UF-004 | DOC-v1.0-01 | Chính sách gói hết active trên QLCS | Click btn Thanh toán | Báo lỗi, không thực hiện thanh toán | P1 | Business Rule | NEW |
| SC-UF-006 | btn Thanh toán | REQ-UF-004 | DOC-v1.0-01 | Tất cả data hợp lệ, chính sách active | Click btn Thanh toán | Thực hiện theo luồng thanh toán (REQ-COMMON-008) | P1 | Functional | NEW |
| SC-UF-007 | Cần thanh toán | REQ-UF-004 | DOC-v1.0-01 | Checkout có/không có voucher | Quan sát "Cần thanh toán" | Load đúng tổng tiền, đã trừ voucher nếu áp | P2 | Functional | NEW |
| SC-UF-008 | Navigation | REQ-UF-005 | DOC-v1.0-01 | Tại checkout UltraFast | Click Logo FPT / link điều khoản / btn Quay lại | Logo→fpt.vn; điều khoản→fpt.vn/shop/privacy-policy; Quay lại→màn chi tiết | P3 | UI | NEW |

#### Source Detail per Scenario
##### SC-UF-001..008 — UltraFast checkout (online-only)
**Source Quote:** see `MEMORY.md §4.1 REQ-UF-001..005`.
**Analyst Note:** UltraFast đặc thù: chỉ chọn chu kỳ (no số lượng), PTTT chỉ online, Thông tin cá nhân chỉ SĐT (no địa chỉ lắp đặt). btn Thanh toán 3 guard (required / policy active / valid→flow).

### INET — Đăng ký Internet (3 bước)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-INET-001 | Vào checkout | REQ-INET-001 | DOC-v1.0-01 | Màn chi tiết gói Internet | Scroll → click "Đăng ký ngay" | Điều hướng checkout 3 bước (Thông tin → Thanh toán → Hoàn tất) | P1 | Functional | NEW |
| SC-INET-002 | B1 nhập thông tin | REQ-INET-002 | DOC-v1.0-01 | B1 Thông tin đăng ký | Nhập Họ tên, SĐT + chọn địa chỉ lắp đặt (refer common) | Các trường nhận data, validate theo Rule common | P1 | Functional | NEW |
| SC-INET-003 | Link địa chỉ cũ | REQ-INET-002 | DOC-v1.0-01 | B1 Block Địa chỉ lắp đặt | Click link "Địa chỉ trước sáp nhập" | Hiện popup Địa chỉ hành chính cũ (REQ-COMMON-009) | P2 | Functional | NEW |
| SC-INET-004 | Block lắp đặt | REQ-INET-003 | DOC-v1.0-01 | Đã nhập cá nhân + địa chỉ | Quan sát Block Thông tin lắp đặt | Load đúng Họ tên, SĐT, địa chỉ đã nhập | P2 | Functional | NEW |
| SC-INET-005 | Giá theo địa chỉ | REQ-INET-003 | DOC-v1.0-01 | Đã chọn địa chỉ | Quan sát Block Thông tin thanh toán | Load giá 1 tháng theo QLCS; đổi địa chỉ → giá có thể đổi | P1 | Integration | NEW |
| SC-INET-006 | btn Tiếp tục | REQ-INET-004 | DOC-v1.0-01 | Còn trường bắt buộc trống | Click "Tiếp tục" | Không điều hướng qua B2 | P1 | Business Rule | NEW |
| SC-INET-007 | btn Tiếp tục | REQ-INET-004 | DOC-v1.0-01 | Tất cả data B1 hợp lệ | Click "Tiếp tục" | Điều hướng qua B2 Thanh toán | P1 | Functional | NEW |
| SC-INET-008 | Trả sau | REQ-INET-005 | DOC-v1.0-01 | B2, gói trả sau | Quan sát Block Thông tin trả sau | Chỉ tính tiền Phí lắp đặt lúc thanh toán | P1 | Business Rule | NEW |
| SC-INET-009 | Trả trước | REQ-INET-005 | DOC-v1.0-01 | B2, gói trả trước | Quan sát Block Thông tin trả trước | Tính tiền phí dịch vụ + lắp đặt | P1 | Business Rule | NEW |
| SC-INET-010 | PTTT đầy đủ | REQ-INET-006 | DOC-v1.0-01 | B2 Block PTTT | Quan sát danh sách PTTT | Hiện đầy đủ Online + COD theo QLCS | P1 | Functional | NEW |
| SC-INET-011 | Quay lại | REQ-INET-006 | DOC-v1.0-01 | Đang ở B2 | Click "Quay lại" | Về B1, data đã nhập B1 vẫn giữ | P2 | Functional | NEW |
| SC-INET-012 | btn Thanh toán | REQ-INET-006 | DOC-v1.0-01 | B2, thiếu trường / chính sách hết active | Click "Thanh toán" | Chặn (thiếu trường) / báo lỗi (policy inactive); hợp lệ → luồng thanh toán | P1 | Business Rule | NEW |
| SC-INET-013 | B3 COD | REQ-INET-007 | DOC-v1.0-01 | PTTT = COD | Hoàn tất thanh toán | Màn "Hoàn tất đơn hàng / Chưa thanh toán" + message KTV liên hệ 8h-12h | P1 | Functional | NEW |
| SC-INET-014 | B3 Online success | REQ-INET-007 | DOC-v1.0-01 | PTTT = Online, thanh toán thành công | Quay lại từ cổng | Màn "Hoàn tất đơn hàng / Đã thanh toán" (header xanh lá) + message | P1 | Functional | NEW |
| SC-INET-015 | B3 Online fail | REQ-INET-007 | DOC-v1.0-01 | PTTT = Online, thanh toán thất bại | Quay lại từ cổng | Về màn thanh toán giữ data; chỉ đổi PTTT + nhập mã ưu đãi, còn lại disable | P1 | Functional | NEW |

#### Source Detail per Scenario
##### SC-INET-001..015 — Internet 3-step checkout
**Source Quote:** see `MEMORY.md §4.1 REQ-INET-001..007`.
**Analyst Note:** Internet đặc thù: luồng 3 bước, có địa chỉ lắp đặt, trả trước/trả sau (khác model phí), PTTT đầy đủ COD+Online, B3 ba trạng thái. Giá biến động theo địa chỉ (liên kết API chính sách common).

### AP — Đăng ký AP

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-AP-001 | Số lượng → checkout | REQ-AP-001 | DOC-v1.0-01 | Màn chi tiết gói AP | Chọn số lượng → "Mua ngay" | Checkout load SL + số tiền; số tiền chi tiết = số tiền checkout | P1 | Functional | NEW |
| SC-AP-002 | Block SPDV | REQ-AP-002 | DOC-v1.0-01 | Checkout AP | Quan sát Block Sản phẩm dịch vụ | Load đúng tên gói, số lượng, số tiền theo màn chi tiết | P1 | Functional | NEW |
| SC-AP-003 | TT cá nhân | REQ-AP-002 | DOC-v1.0-01 | Checkout AP | Nhập Họ tên, SĐT (refer common) | Validate theo Rule common | P2 | Functional | NEW |
| SC-AP-004 | Địa chỉ + giao hàng | REQ-AP-003 | DOC-v1.0-01 | Block Địa chỉ lắp đặt | Quan sát label + link địa chỉ cũ | Hiện label cố định "Thời gian giao hàng dự kiến từ 3 đến 7 ngày."; link → popup convert | P2 | UI | NEW |
| SC-AP-005 | PTTT COD + Online | REQ-AP-004 | DOC-v1.0-01 | Checkout AP | Quan sát Block PTTT | Có cả COD và Online (refer common) | P1 | Functional | NEW |
| SC-AP-006 | btn Thanh toán | REQ-AP-004 | DOC-v1.0-01 | Thiếu trường / policy inactive / hợp lệ | Click "Thanh toán" | Chặn / báo lỗi / vào luồng theo PTTT; "Cần thanh toán" = tổng đúng | P1 | Business Rule | NEW |
| SC-AP-007 | B3 COD | REQ-AP-005 | DOC-v1.0-01 | PTTT = COD | Hoàn tất | Màn "Hoàn tất / Chưa thanh toán" + message KTV | P1 | Functional | NEW |
| SC-AP-008 | B3 Online success | REQ-AP-005 | DOC-v1.0-01 | PTTT = Online success | Quay lại từ cổng | Màn "Hoàn tất / Đã thanh toán" (xanh lá) | P1 | Functional | NEW |
| SC-AP-009 | B3 Online fail | REQ-AP-005 | DOC-v1.0-01 | PTTT = Online fail | Quay lại từ cổng | Về thanh toán; chỉ đổi PTTT + mã ưu đãi, còn lại disable | P1 | Functional | NEW |

#### Source Detail per Scenario
##### SC-AP-001..009 — AP checkout (có số lượng + giao hàng)
**Source Quote:** see `MEMORY.md §4.1 REQ-AP-001..006`.
**Analyst Note:** AP đặc thù: chọn số lượng (no chu kỳ), label giao hàng 3-7 ngày, yêu cầu so khớp số tiền chi tiết vs checkout (SC-AP-001 — tiêu chí phụ thuộc C-AP-001). PTTT COD+Online, B3 ba trạng thái.

### CAM — Đăng ký Camera

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-CAM-001 | Chu kỳ + SL → checkout | REQ-CAM-001 | DOC-v1.0-01 | Màn chi tiết gói Camera | Chọn chu kỳ + số lượng → "Mua ngay" | Checkout load đúng chu kỳ + SL + số tiền | P1 | Functional | NEW |
| SC-CAM-002 | Block SPDV | REQ-CAM-002 | DOC-v1.0-01 | Checkout Camera | Quan sát Block Sản phẩm dịch vụ | Load đúng tên gói, chu kỳ, số lượng, số tiền | P1 | Functional | NEW |
| SC-CAM-003 | TT cá nhân | REQ-CAM-002 | DOC-v1.0-01 | Checkout Camera | Nhập SĐT (refer common) | Validate theo Rule common (lưu ý C-CAM-001 — trường Họ tên?) | P2 | Functional | NEW |
| SC-CAM-004 | Địa chỉ lắp đặt | REQ-CAM-003 | DOC-v1.0-01 | Block Địa chỉ lắp đặt | Quan sát + click link địa chỉ cũ | Trường địa chỉ refer common; link → popup convert | P2 | Functional | NEW |
| SC-CAM-005 | PTTT COD + Online | REQ-CAM-004 | DOC-v1.0-01 | Checkout Camera | Quan sát Block PTTT | Có cả COD và Online (refer common) | P1 | Functional | NEW |
| SC-CAM-006 | btn Thanh toán | REQ-CAM-004 | DOC-v1.0-01 | Thiếu trường / policy inactive / hợp lệ | Click "Thanh toán" | Chặn / báo lỗi / vào luồng theo PTTT; "Cần thanh toán" đúng | P1 | Business Rule | NEW |
| SC-CAM-007 | B3 COD | REQ-CAM-005 | DOC-v1.0-01 | PTTT = COD | Hoàn tất | Màn "Hoàn tất / Chưa thanh toán" + message KTV | P1 | Functional | NEW |
| SC-CAM-008 | B3 Online success | REQ-CAM-005 | DOC-v1.0-01 | PTTT = Online success | Quay lại từ cổng | Màn "Hoàn tất / Đã thanh toán" (xanh lá) | P1 | Functional | NEW |
| SC-CAM-009 | B3 Online fail | REQ-CAM-005 | DOC-v1.0-01 | PTTT = Online fail | Quay lại từ cổng | Về thanh toán; chỉ đổi PTTT + mã ưu đãi, còn lại disable | P1 | Functional | NEW |

#### Source Detail per Scenario
##### SC-CAM-001..009 — Camera checkout (chu kỳ + số lượng)
**Source Quote:** see `MEMORY.md §4.1 REQ-CAM-001..006`.
**Analyst Note:** Camera đặc thù: chọn CẢ chu kỳ + số lượng. Doc lặp 2 dòng "Số điện thoại" ở Block cá nhân → C-CAM-001 (nghi 1 dòng là Họ tên). PTTT COD+Online, B3 ba trạng thái.

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Origin Version | Priority | Reference |
|-------------|----------|--------|---------------|----------|-----------|
| — | (version đầu tiên — chưa có CARRIED) | — | — | — | — |

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | (version đầu tiên — chưa có DEPRECATED) | — | — | — |
