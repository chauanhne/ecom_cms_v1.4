# Test Data Catalog — v1.4 (module RBAC — Phân quyền tính năng)

> Tách từ `test_data_catalog.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30.
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |`. KHÔNG đổi cột.

## Module RBAC — Phân quyền tính năng (DOC-v1.4-01)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Checkbox quyền Xem/Thay đổi (per module × per role) | tick/bỏ tick tự do (trừ cột Super Admin) | cột Super Admin cố gắng bỏ tick (→ chặn, khóa cứng disabled — BR01); role khác Super Admin cố sửa nhóm "Quản lý hệ thống" (→ disable — BR03) | — | §III.4.b BR01/BR03 |
| Ma trận mặc định (10 module tham chiếu) | Super Admin: Xem=Y/Sửa=Y toàn bộ · Admin: Xem=Y/Sửa=Y trừ Quản lý Người dùng + Phân quyền tính năng (N/N) · Biên tập viên: theo bảng riêng từng module · Viewer: Xem=Y toàn bộ/Sửa=N toàn bộ | — | — | §III.4.c (bảng Ma trận phân quyền mặc định) |

## Ghi chú chung
## Ghi chú chung
- Giá trị "master data" (danh mục URL Slug prefix, kho FAQ chung, dữ liệu PDH đồng bộ combo/gói cước) phụ thuộc môi trường — xác nhận giá trị thực khi vibe-test/automation.
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc.
- Toàn bộ field trong tài liệu DOC-v1.4-01 dùng đơn vị đo lường ảnh theo px (VD 1920×800px Hero Banner Desktop, 768×800px Mobile) — ghi nhận nhưng KHÔNG kiểm thử pixel-perfect qua vibe-test tự động (ngoài khả năng UI-only), chỉ verify format+dung lượng file.

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`. **Invalid:** `value (→ hệ quả/MSG)`. **Boundary:** **bold** giá trị biên + (hợp lệ/chặn).
- **Nguồn:** `DOC-v1.4-01 §section · BRxx/STT` (req_notation: none — DOC dùng nhãn BR-xx reset theo từng chức năng, không phải ID toàn cục).
