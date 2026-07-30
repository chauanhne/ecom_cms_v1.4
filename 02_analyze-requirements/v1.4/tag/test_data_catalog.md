# Test Data Catalog — v1.4 (module TAG — Cấu hình thông tin hay)

> Tách từ `test_data_catalog.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30.
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |`. KHÔNG đổi cột.

## Module TAG — Cấu hình thông tin hay (DOC-v1.4-01)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tên Tag | readonly, đã chọn sẵn từ danh sách Tag tin tức có sẵn | — (không sửa được, readonly) | — | §III.2.c STT1 |
| SKUs liên kết | chọn ≥1 SKU qua Advanced SKU Selector Modal (tìm kiếm + lọc theo loại dịch vụ) | chưa chọn SKU nào khi "Lưu cấu hình" (→ chặn, bắt buộc tối thiểu 1 SKU) | **1 SKU (tối thiểu hợp lệ)** | §III.2.b BR01 · §III.2.c STT2 |
| Số Tag / trang hoặc SKU | 1 tag duy nhất | chọn tag thứ 2 cho cùng 1 trang/SKU (→ thay thế, không cộng dồn — BR01) | — | §III.2.b BR01 |

## Ghi chú chung
## Ghi chú chung
- Giá trị "master data" (danh mục URL Slug prefix, kho FAQ chung, dữ liệu PDH đồng bộ combo/gói cước) phụ thuộc môi trường — xác nhận giá trị thực khi vibe-test/automation.
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc.
- Toàn bộ field trong tài liệu DOC-v1.4-01 dùng đơn vị đo lường ảnh theo px (VD 1920×800px Hero Banner Desktop, 768×800px Mobile) — ghi nhận nhưng KHÔNG kiểm thử pixel-perfect qua vibe-test tự động (ngoài khả năng UI-only), chỉ verify format+dung lượng file.

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`. **Invalid:** `value (→ hệ quả/MSG)`. **Boundary:** **bold** giá trị biên + (hợp lệ/chặn).
- **Nguồn:** `DOC-v1.4-01 §section · BRxx/STT` (req_notation: none — DOC dùng nhãn BR-xx reset theo từng chức năng, không phải ID toàn cục).
