# Test Data Catalog — v1.4 (module USER — Quản lý Người dùng)

> Tách từ `test_data_catalog.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30.
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |`. KHÔNG đổi cột.

## Module USER — Quản lý Người dùng (DOC-v1.4-01)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Họ và tên | text tự do, ≤255 ký tự | rỗng (→ chặn lưu, bắt buộc) | **255 ký tự** (hợp lệ) / **256 ký tự** (chặn/lỗi — maxlength, BA confirm 2026-07-30 rule chung "textbox không mô tả riêng = 255") | §III.3.c STT1 · C-CMS-026 |
| Email | địa chỉ email hợp lệ, chưa tồn tại trong hệ thống, ≤255 ký tự | rỗng (→ chặn); email đã tồn tại (→ "Unique Email" fail — BR01); sai định dạng email | **255 ký tự** (hợp lệ) / **256 ký tự** (chặn/lỗi — maxlength, BA confirm 2026-07-30, cùng rule 255) | §III.3.b BR01 · §III.3.c STT2 · C-CMS-026 |
| Vai trò | Admin CMS / Biên tập viên / Viewer (SuperAdmin KHÔNG hiển thị trong list chọn) | — | — | §III.3.c STT3 |
| Trạng thái | Hoạt động (Active) / Tạm khóa (Locked) — radio | — | — | §III.3.c STT4 |
| Filter danh sách "Tất cả vai trò" | 1 vai trò cụ thể đang tồn tại trên hệ thống (load động), hoặc "Tất cả vai trò" (mặc định) — **KHÔNG có filter Trạng thái riêng** (C-CMS-011 RESOLVED, PRD text thừa nhánh Trạng thái) | — | — | Ảnh `ds nguoi dung.png` + user confirm 2026-07-20 (3) |
| Search "Tìm tên / email..." | khớp Tên hoặc Email | — | — | Ảnh `ds nguoi dung.png` — lưu ý: placeholder UI có ghi thêm "SĐT" nhưng là UI dư (C-CMS-010 RESOLVED), KHÔNG test SĐT |
| Phân trang (số dòng/trang) | 10/trang (mặc định, quan sát được trong ảnh) | — | 4 bản ghi hiện đủ trong 1 trang (mẫu ảnh) — cần data >10 bản ghi để test chuyển trang thật | Ảnh `ds nguoi dung.png` |
| Mật khẩu (khi tạo mới) | mặc định `123456` (do Super Admin tạo) | — | — | §III.3.b BR05 |

## Ghi chú chung
## Ghi chú chung
- Giá trị "master data" (danh mục URL Slug prefix, kho FAQ chung, dữ liệu PDH đồng bộ combo/gói cước) phụ thuộc môi trường — xác nhận giá trị thực khi vibe-test/automation.
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc.
- Toàn bộ field trong tài liệu DOC-v1.4-01 dùng đơn vị đo lường ảnh theo px (VD 1920×800px Hero Banner Desktop, 768×800px Mobile) — ghi nhận nhưng KHÔNG kiểm thử pixel-perfect qua vibe-test tự động (ngoài khả năng UI-only), chỉ verify format+dung lượng file.

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`. **Invalid:** `value (→ hệ quả/MSG)`. **Boundary:** **bold** giá trị biên + (hợp lệ/chặn).
- **Nguồn:** `DOC-v1.4-01 §section · BRxx/STT` (req_notation: none — DOC dùng nhãn BR-xx reset theo từng chức năng, không phải ID toàn cục).
