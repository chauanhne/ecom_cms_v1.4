# Test Data Catalog — v1.4 (module PHONGGIAODICH — Phòng giao dịch / Store Locator)

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module.
> `req_notation: none` → cột Nguồn dùng `§section` của `DOC-v1.4-10`.
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |`.

## Module PHONGGIAODICH — Store Locator "Phòng giao dịch" (DOC-v1.4-10)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tỉnh/Thành phố (dropdown 1) | `Hồ Chí Minh` (có trong danh sách gợi ý) | từ khóa không khớp bất kỳ tỉnh/thành nào, vd `xyz123` (→ báo không có kết quả, cần xác nhận UI — C-PHONGGIAODICH-7) | N/A (select từ danh mục, không có giới hạn ký tự công bố) | §4 |
| ~~Phường/Xã (dropdown 2)~~ ❌ DEPRECATED 2026-08-06 | ~~1 Phường/Xã hợp lệ thuộc Tỉnh/Thành đã chọn~~ | ~~chọn Phường/Xã khi chưa chọn Tỉnh/Thành~~ | ~~N/A~~ | ~~§3.2~~ → dropdown đã bị bỏ khỏi UI, xem `DOC-v1.4-13` |
| Ô tìm kiếm autocomplete (`Nhập thông tin`) | `Hà` (prefix khớp "Hà Nội") | rỗng + submit, hoặc ký tự đặc biệt (`@#$%`) | **1 ký tự (hợp lệ, hiển thị gợi ý lọc), rỗng (hiển thị full danh sách mặc định)** | §4 |
| Modal địa chỉ cũ — Chọn thành phố | `Hồ Chí Minh` (có trong danh mục) | bỏ trống rồi bấm Xác nhận (→ chặn submit, cần xác nhận — C-PHONGGIAODICH-5) | N/A (select từ danh mục) | §5 |
| Modal địa chỉ cũ — Chọn quận/huyện | 1 quận/huyện hợp lệ thuộc thành phố đã chọn | chọn khi chưa chọn Thành phố (→ kỳ vọng disable, cần xác nhận — C-PHONGGIAODICH-5) | N/A (select từ danh mục) | §5 |
| Modal địa chỉ cũ — Chọn phường/xã | 1 phường/xã hợp lệ thuộc quận/huyện đã chọn | bấm "Xác nhận" khi thiếu cấp này (→ chặn submit, BLOCKER — C-PHONGGIAODICH-5) | N/A (select từ danh mục) | §5, §9 mục 5 |
| Trạng thái giờ hoạt động (đọc, không phải input) | `Đang mở • Đóng cửa lúc 22:00` (xanh, KHÔNG có Thứ) | `Đã đóng cửa • Mở cửa lúc 08:30 Thứ Hai` (đỏ, **CÓ Thứ trong tuần**, MODIFIED 2026-08-06) — cả 2 đều là giá trị hợp lệ hiển thị, không phải "invalid"; ghi ở đây để phân biệt 2 nhánh test | N/A | §3.2, DOC-v1.4-13 |

## Ghi chú chung
- Giá trị "master data" (danh mục từ hệ thống nguồn) phụ thuộc môi trường — xác nhận giá trị thực khi vibe-test/automation trên `https://staging.tongdaiwifi.vn/`. Danh sách 5 tỉnh/thành mẫu (`Hồ Chí Minh`, `Hà Nội`, `Đà Nẵng`, `Lào Cai`, `Sơn La`) chỉ là dữ liệu mock quan sát trong Figma, KHÔNG phải danh mục đầy đủ 63 tỉnh/thành thật (và có thể đã thay đổi theo đợt sáp nhập hành chính 2025-2026, xem C-PHONGGIAODICH-5 liên quan modal "Địa chỉ hành chính cũ").
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc. Module PHONGGIAODICH hầu hết là dropdown/select nên không có boundary theo độ dài chuỗi ngoại trừ ô tìm kiếm autocomplete.
- Trạng thái giờ mở/đóng cửa (đỏ/xanh) là output tính toán từ giờ hệ thống + giờ hoạt động cấu hình cho từng cửa hàng — không phải input trực tiếp của user, nên không có cột "Invalid" theo nghĩa input sai; 2 cột Valid/Invalid ở dòng này dùng để phân biệt 2 nhánh hiển thị (mở/đóng) cần test riêng.

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`. **Invalid:** `value (→ hệ quả/MSG)`. **Boundary:** **bold** + (hợp lệ/chặn). **Nguồn:** `DOC-v1.4-10 §section`.
- `→` = hệ quả.
