# Test Data Catalog — v1.3 (module CO — Checkout Address Type)

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module.
> `req_notation: none` → cột Nguồn dùng `DOC-v1.3-04 · Ảnh <n> / ghi chú <n>`.
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |`.

## Module CO — Checkout Address Type (DOC-v1.3-04)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Loại địa chỉ (radio) | "Nhà riêng" (default) / "Chung cư" | (không có state thứ 3) | — | DOC-v1.3-04 · Ảnh 1/2 |
| Số nhà (Nhà riêng) | "12A Bùi Hữu Diện" (ký tự bất kỳ) | rỗng (→ "Vui lòng nhập số nhà." + border đỏ) | **50 ký tự (hợp lệ), 51 (chặn) — giữ v1.0, chờ C-CO-004** | DOC-v1.3-04 · Ảnh 1 + v1.0 REQ-COMMON-006 |
| Tên chung cư (Chung cư) | "BCC 35 Hồ Học Lãm" (chọn từ dropdown) | rỗng (→ báo lỗi bắt buộc — text verify khi vibe-test) | — (danh sách master, nguồn chờ C-CO-002) | DOC-v1.3-04 · Ảnh 2 |
| Tòa nhà (Chung cư) | "A1" (optional) | (không required — bỏ trống hợp lệ) | **10 ký tự (hợp lệ), 11 (chặn)** | DOC-v1.3-04 · Ảnh 2/3 + ghi chú 1 |
| Số tầng (Chung cư) | "12" | rỗng (→ "Vui lòng nhập số tầng." + border đỏ); chữ/ký tự đặc biệt (→ chờ C-CO-003) | **10 ký tự (hợp lệ), 11 (chặn)** | DOC-v1.3-04 · Ảnh 2/3 + ghi chú 1 |
| Số phòng (Chung cư) | "1203" | rỗng (→ "Vui lòng nhập số phòng." + border đỏ); chữ/ký tự đặc biệt (→ chờ C-CO-003) | **10 ký tự (hợp lệ), 11 (chặn)** | DOC-v1.3-04 · Ảnh 2/3 + ghi chú 1 |
| Ghi chú | rỗng (optional) / "Tầng 12, phòng 1203, 80m2" | (không required) | **100 ký tự (hợp lệ), 101 (chặn) — giữ v1.0** | DOC-v1.3-04 · Ảnh 1/2 (placeholder mới) + v1.0 REQ-COMMON-007 |
| Chính sách giá (billing) | có Net + địa chỉ CÓ trong cs KDDA → trả giá KDDA; khác net + CÓ trong cs nhà phố → billingID + giá nhà phố (QLCS) | địa chỉ/Chung cư KHÔNG có trong cs → "không có chính sách" (dialog "Chưa hỗ trợ chính sách!" → chặn checkout) | — (2 loại cs khai báo trên QLCS, giá khác nhau; cần Dev seed chính sách test) | DOC-v1.3-04 · ghi chú 2 & 3 + C-CO-001 (BA 2026-07-02) |

## Ghi chú chung
- Giá trị "master data" ("Tên chung cư", Tỉnh/Phường/Đường) phụ thuộc môi trường — xác nhận giá trị thực khi vibe-test/automation trên staging.tongdaiwifi.vn.
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc: 3 field chung cư = 10 ký tự; Số nhà = 50; Ghi chú = 100.
- **Env thuận lợi:** block Checkout khách hàng CÓ trên STG → test data CO có thể verify trực tiếp bằng vibe-test (khác PROMO/VOU cần env riêng). Nhánh billing (SC-CO-013/014/017) phụ thuộc **QLCS** (tool thứ 3, cùng hệ voucher VOU) → cần địa chỉ/chung cư có-chính-sách + không-chính-sách để test cả 2 nhánh (giống C-VOU-011: có thể cần Dev seed chính sách EVC/cs test).

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`.
- **Invalid:** `value (→ hệ quả/MSG)` — dự án không có mã MSG → mô tả hệ quả (message verbatim từ Ảnh 3 khi có).
- **Boundary:** **bold** + (hợp lệ/chặn).
- **Nguồn:** `req_notation: none` → `DOC-v1.3-04 · Ảnh <n> / ghi chú <n>` (fallback §section). KHÔNG bịa ID FR/VR.
- Set literal `{Nhà riêng, Chung cư}`; `→` = hệ quả; `⟷` = quan hệ 2 chiều.
