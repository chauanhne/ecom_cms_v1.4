# Test Data Catalog — v1.3 (module CAM — Camera Install-Support Option)

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module.
> `req_notation: none` → cột Nguồn dùng `DOC-v1.3-05 · B<n> / Ảnh <n>`.
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |`.

## Module CAM — Radio hình thức lắp đặt (DOC-v1.3-05)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Hình thức lắp đặt (radio) | "Hỗ trợ lắp đặt" (default) / "Tôi muốn tự lắp đặt" | (không có state thứ 3; không thể chọn cả 2 / bỏ trống cả 2 — "chỉ được chọn 1 trong 2") | — | DOC-v1.3-05 · B2 · Ảnh 4 |
| Thời gian lắp đặt (chỉ khi "Hỗ trợ lắp đặt") | slot lịch hợp lệ (vd "Thứ 2, 02/01/2024 10:00-11:10") | (cơ chế nhập/bắt buộc chưa rõ — chờ C-CAM-003) | — (nguồn/format chờ C-CAM-003) | DOC-v1.3-05 · B2 + Ảnh 3 |
| Phí lắp đặt (chỉ khi "Hỗ trợ lắp đặt") | số tiền theo bảng phí (hiển thị block Thông tin thanh toán; ẩn Phí giao hàng) | (không cộng đồng thời Phí giao hàng) | — (giá cố định / theo khu vực / QLCS — chờ C-CAM-004) | DOC-v1.3-05 · B2 + tooltip |
| Phí giao hàng (chỉ khi "Tôi muốn tự lắp đặt") | số tiền theo bảng phí (hiển thị block Thông tin thanh toán; ẩn Phí lắp đặt) | (không cộng đồng thời Phí lắp đặt) | — (nguồn giá chờ C-CAM-004) | DOC-v1.3-05 · B2 |
| Cần thanh toán (tổng) | = tổng SPDV + (Phí lắp đặt HOẶC Phí giao hàng theo radio) | cộng cả 2 phí / không cập nhật khi toggle | — | DOC-v1.3-05 · B2 (row "Cần thanh toán") |

## Ghi chú chung
- Giá trị Phí lắp đặt / Phí giao hàng / Thời gian lắp đặt phụ thuộc nguồn dữ liệu chưa xác định (C-CAM-003/C-CAM-004) → xác nhận giá trị thực khi vibe-test/automation trên staging.tongdaiwifi.vn (Camera = camera-play-4), **sau khi tính năng radio deploy** (C-CAM-006).
- Tooltip verbatim (giữ typo doc để đối chiếu): Hỗ trợ lắp đặt = "Kỹ thuật viên FPT lắp đặt, kết nối và gướng dẫn sử dụng camera cho khách hàng tại địa chỉ đã đăng ký. (Chi phí lắp đặt có thể thay đổi tùy theo khu vực triển khai"; Tự lắp đặt = "FPT giao hàng đến địa chỉ đã đăng ký cho khách hàng. Hướng dẫn sử dung camera được gửi đính kèm."
- Phần luồng checkout Camera còn lại (B1/địa chỉ/PTTT/thẻ thanh toán test/B3) dùng chung test data v1.0 CAM + COMMON — xem `02_.../v1.0/test_data_catalog.md`.

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`.
- **Invalid:** `value (→ hệ quả/MSG)` — dự án không có mã MSG → mô tả hệ quả.
- **Boundary:** **bold** + (hợp lệ/chặn) — module này chủ yếu radio + trường hiển-thị-điều-kiện, không có input free-text nên phần lớn `—`.
- **Nguồn:** `req_notation: none` → `DOC-v1.3-05 · B<n> / Ảnh <n>`. KHÔNG bịa ID FR/VR.
- Set literal `{Hỗ trợ lắp đặt, Tôi muốn tự lắp đặt}`; `→` = hệ quả.
