# BÁO CÁO MÔ TẢ LUỒNG NGHIỆP VỤ ĐĂNG KÝ INTERNET (URD)

---

## 1. TỔNG QUAN LUỒNG NGHIỆP VỤ
Màn hình đăng ký dịch vụ Internet được thiết kế theo dạng **Step-by-step Wizard** gồm 3 bước chính:
1. **Thông tin đăng ký**: Thu thập thông tin cá nhân và địa chỉ lắp đặt của khách hàng.
2. **Thanh toán**: Cho phép chọn chu kỳ cước, mua thêm dịch vụ phụ trợ, nhập voucher ưu đãi và chọn kênh thanh toán.
3. **Hoàn tất đơn hàng**: Hiển thị kết quả thanh toán thành công và mã đơn hàng tra cứu.

---

## 2. CHI TIẾT TỪNG BƯỚC VÀ QUY TẮC DỮ LIỆU (URD)

### BƯỚC 1: THÔNG TIN ĐĂNG KÝ (INFORMATION INPUT)

#### 1. Các trường dữ liệu đầu vào (Input Fields):
* **Thông tin cá nhân:**
  * **Họ tên** (`Text Input`): Bắt buộc. Chuỗi ký tự tên đầy đủ của khách hàng (VD: `asd u`).
  * **Số điện thoại** (`Text Input`): Bắt buộc. Chuỗi 10 chữ số hợp lệ (VD: `0964833310`).
* **Địa chỉ lắp đặt:**
  * **Tỉnh/Thành phố** (`Dropdown Select`): Bắt buộc. Cho phép chọn danh mục Tỉnh/Thành phố (VD: `Hồ Chí Minh`).
  * **Phường/Xã** (`Dropdown Select`): Bắt buộc. Tải danh sách theo Tỉnh/Thành phố đã chọn (VD: `Phường An Đông`).
  * **Loại địa chỉ** (`Radio Option`): Bắt buộc. Gồm 2 tùy chọn: `Nhà riêng` hoặc `Chung cư`.
  * **Tên đường** (`Combobox / Text Input`): Bắt buộc. Chọn hoặc nhập tên đường (VD: `Yết Kiêu`).
  * **Số nhà** (`Text Input`): Bắt buộc. Nhập số nhà cụ thể (VD: `111`).
  * **Ghi chú** (`Text Area`): Không bắt buộc. Thông tin lưu ý thêm cho kỹ thuật viên.

#### 2. Quy tắc thay đổi giao diện/dữ liệu (Business & Trigger Rules):
* Khi chọn **Tỉnh/Thành phố**, dropdown **Phường/Xã** sẽ cập nhật dữ liệu tương ứng.
* Khi chọn/nhập đầy đủ địa chỉ lắp đặt hợp lệ, widget **Thông tin thanh toán** bên cột phải tự động tính toán chi phí ban đầu và hiển thị nút **Tiếp tục**.

---

### BƯỚC 2: THANH TOÁN VÀ CẤU HÌNH GÓI CƯỚC (CHECKOUT & PAYMENT)

#### 1. Các trường dữ liệu đầu vào (Input Fields):
* **Gói cước & Chu kỳ thanh toán** (`Radio Box List`):
  * **Trả sau từng tháng**: Phát sinh thêm Phí lắp đặt/hòa mạng.
  * **Trả trước 3 tháng / 6 tháng / 13 tháng**: Tùy chọn đi kèm ưu đãi tặng tháng cước hoặc miễn phí lắp đặt.
* **Dịch vụ/Thiết bị bổ sung** (`Checkbox List`):
  * Tùy chọn đăng ký thêm các dịch vụ gia tăng (VD: *Gói Ultra Fast SA* tăng tốc chơi game).
* **Mã ưu đãi (Voucher)** (`Text Input + Button`):
  * Nhập mã voucher (VD: `CA45720AM5KPMFHOAM4ND`) và nhấn nút **Áp dụng** hoặc chọn từ danh sách voucher khả dụng.
* **Phương thức thanh toán** (`Radio Selector`):
  * `VietQR` (Quét mã QR qua app Ngân hàng)
  * `Ví MoMo`
  * `Chuyển khoản nhanh`
  * `Ví ZaloPay`
  * `Thẻ ATM`
  * `Thẻ Quốc tế (Visa / Mastercard / JCB)`

#### 2. Quy tắc thay đổi giao diện/dữ liệu (Business & Trigger Rules):
* **Khi thay đổi Chu kỳ cước**: Tổng tiền gói cước và phí lắp đặt tại panel "Thông tin thanh toán" tự động recalculate.
* **Khi tích chọn Dịch vụ bổ sung**: Số tiền tương ứng của dịch vụ phụ trợ được cộng trực tiếp vào tổng tiền cần thanh toán.
* **Khi áp dụng Voucher thành công**: Dòng tiền giảm giá hiển thị màu hồng/đỏ và giá trị **Cần thanh toán (Đã bao gồm VAT)** tự động trừ bớt.
* **Nhấn nút Thanh toán**: Chuyển hướng người dùng sang Cổng thanh toán tương ứng (Foxpay / MoMo / ZaloPay / Banking).

---

### BƯỚC 3: HOÀN TẤT ĐƠN HÀNG (ORDER COMPLETED)

#### 1. Dữ liệu hiển thị (Output Data):
* **Trạng thái đơn hàng**: Thông báo "Thanh toán thành công" / "Hoàn tất đơn hàng".
* **Mã đơn hàng**: Mã định danh đơn hàng tự động sinh từ hệ thống (VD: `0000KTWFE9MO`).
* **Tóm tắt thông tin**: Hiển thị lại toàn bộ Họ tên, Số điện thoại, Địa chỉ lắp đặt, Gói cước đã chọn, Dịch vụ bổ sung và Tổng tiền thanh toán thực tế.

#### 2. Hành động của người dùng (User Actions):
* Bấm **Xác nhận hợp đồng điện tử** (nếu có nhu cầu ký kết trực tuyến).
* Bấm **Đóng** để hoàn tất toàn bộ quy trình.
