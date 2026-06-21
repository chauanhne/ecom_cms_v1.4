# Test Data Catalog — v1.0

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module, trích từ DOC-v1.0-01 (req_notation: none → cột Nguồn dùng `sheet · row`). Input cho generate-tc (BVA/EP/...).
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |` cho mọi module.

## Module COMMON — Rule chung (DOC-v1.0-01 sheet "Rule common")

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Họ tên | `Nguyen Van A` (chỉ chữ) | rỗng (→ "Vui lòng nhập họ tên." + border đỏ); `Nguyen123`, `Nguyen@` (→ "Họ tên không hợp lệ.") | **100 ký tự (hợp lệ), 101 (chặn)** | sheet "Rule common" · row 2 |
| Số điện thoại | `0964633310` (10 số, đầu 0) | rỗng (→ "Vui lòng nhập số điện thoại."); `1964633310` (không đầu 0), `096463331a` (có chữ) (→ "Số điện thoại không hợp lệ.") | **10 số (hợp lệ); 9 số (→lỗi), chặn nhập >10** | sheet "Rule common" · row 3; sheet "Data test" row 2 |
| Tỉnh/Thành phố | chọn từ dropdown (cấu trúc mới), search contain | không chọn (→ "Vui lòng chọn tỉnh/thành phố.") | — (master data — xác nhận khi vibe-test) | sheet "Rule common" · row 4 |
| Phường/Xã | chọn theo Tỉnh đã chọn | không chọn (→ "Vui lòng chọn phường/xã."); địa chỉ không có chính sách (→ thông báo TBD + về homepage) | — (phụ thuộc API chính sách) | sheet "Rule common" · row 5 |
| Tên đường | chọn theo Phường/Xã, search contain | không chọn (→ "Vui lòng chọn tên đường.") | — (master data) | sheet "Rule common" · row 6 |
| Số nhà | ký tự bất kỳ (`12A/3 Lê Lợi`) | rỗng (→ "Vui lòng nhập số nhà.") | **50 ký tự (hợp lệ), 51 (chặn)** | sheet "Rule common" · row 7 |
| Ghi chú | rỗng (optional) hoặc ký tự bất kỳ | — (không bắt buộc) | **100 ký tự (hợp lệ), 101 (chặn)** | sheet "Rule common" · row 8 |
| PTTT (online) | Thẻ ATM `9704 0000 0000 0018`, Tên `Nguyen van A`, hiệu lực `2026-03-07`, OTP `otp` | thẻ sai / OTP sai (→ thanh toán thất bại → về màn thanh toán) | — | sheet "Data test" row 7-10 |
| PTTT (thẻ quốc tế) | Số `4000000000001091`, Tên `Nguyen van A`, hết hạn `2026-12-26`, CVV `111`, code `1234` | thẻ/CVV sai (→ thất bại) | — | sheet "Data test" row 11-15 |

## Module UF — UltraFast (DOC-v1.0-01 sheet "Đăng ký UltraFast")

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Chu kỳ | chọn 1 chu kỳ bất kỳ tại màn chi tiết | không chọn (nếu bắt buộc) | — | sheet "Đăng ký UltraFast" · row 28 |
| PTTT | chỉ Online (theo QLCS) | chọn COD (không tồn tại với UltraFast) | — (danh sách động QLCS) | sheet "Đăng ký UltraFast" · row 35 |
| Số tiền checkout | = số tiền + chu kỳ tại màn chi tiết | lệch chu kỳ/số tiền | — | sheet "Đăng ký UltraFast" · row 29, 32 |

## Module INET — Internet (DOC-v1.0-01 sheet "Đăng ký internet")

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Mô hình thanh toán | Trả sau (chỉ phí lắp đặt) / Trả trước (phí dịch vụ + lắp đặt) | — | — | sheet "Đăng ký internet" · row 35-36 |
| Địa chỉ lắp đặt | refer COMMON (Tỉnh/Phường/Đường/Số nhà) | refer COMMON invalid | refer COMMON boundary | sheet "Đăng ký internet" · row 24-29 |
| PTTT | Online + COD (theo QLCS) | PTTT không khai báo QLCS | — | sheet "Đăng ký internet" · row 40 |
| Giá 1 tháng | theo QLCS, đổi theo địa chỉ | giá không khớp địa chỉ | — (data động QLCS) | sheet "Đăng ký internet" · row 31, 38 |

## Module AP — AP (DOC-v1.0-01 sheet "Đăng ký AP")

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Số lượng | số nguyên ≥ 1 | 0 / âm / rỗng (nếu áp dụng) | **1 (min); max theo policy (xác nhận vibe-test)** | sheet "Đăng ký AP" · row 18 |
| Số tiền (so khớp) | số tiền chi tiết = số tiền checkout | lệch giữa 2 màn (→ defect) | — (thành phần chờ C-AP-001) | sheet "Đăng ký AP" · row 19 |
| Địa chỉ lắp đặt | refer COMMON + label giao hàng 3-7 ngày | refer COMMON invalid | refer COMMON boundary | sheet "Đăng ký AP" · row 25-31 |
| PTTT | COD + Online | — | — | sheet "Đăng ký AP" · row 32 |

## Module CAM — Camera (DOC-v1.0-01 sheet "Đăng ký camera")

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Chu kỳ | chọn 1 chu kỳ bất kỳ | không chọn (nếu bắt buộc) | — | sheet "Đăng ký camera" · row 29 |
| Số lượng | số nguyên ≥ 1 | 0 / âm / rỗng | **1 (min); max theo policy** | sheet "Đăng ký camera" · row 29 |
| Địa chỉ lắp đặt | refer COMMON | refer COMMON invalid | refer COMMON boundary | sheet "Đăng ký camera" · row 36-41 |
| PTTT | COD + Online | — | — | sheet "Đăng ký camera" · row 42 |

## Ghi chú chung
- Giá trị "master data" (danh mục tỉnh/phường/đường, danh sách gói, danh sách PTTT theo QLCS, giá theo chính sách) phụ thuộc môi trường — xác nhận giá trị thực khi vibe-test/automation.
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc: Họ tên 100, SĐT 10, Số nhà 50, Ghi chú 100, Số lượng AP/CAM (min 1).
- Bộ dữ liệu thanh toán (thẻ ATM/quốc tế + OTP/CVV) ở sheet "Data test" dùng cho luồng PTTT online; chỉ ATM/Visa test trực tiếp trên web (các PTTT online khác cần app mobile).
- Địa chỉ convert mẫu (sheet Data test): 3 cấp "Tây Ninh - Long An> Huyện Đức Hòa>Trị Trấn Hiệp hòa > Khu Vực 3" → 2 cấp "Khu vực 3, Xã Hiệp Hòa, Tây Ninh".

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`.
- **Invalid:** `value (→ hệ quả/MSG)` — dùng message verbatim của doc khi có.
- **Boundary:** **bold** giá trị biên + (hợp lệ/chặn).
- **Nguồn:** `DOC-v1.0-01 sheet "..." · row N` (req_notation: none — doc không đánh số FR/VR).
