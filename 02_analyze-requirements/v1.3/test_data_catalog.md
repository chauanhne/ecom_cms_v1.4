# Test Data Catalog — v1.3

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module, trích từ tài liệu gốc theo §section (DOC-v1.3-01 không đánh số ID toàn cục — xem `requirement_traceability.md` ghi chú req_notation). Input cho generate-tc (BVA/EP/...).
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |` cho mọi module. KHÔNG đổi cột.

## Module PROMO — Quản lý nội dung Ưu đãi gói bán (DOC-v1.3-01)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Loại gói (Tạo mới) | 1 giá trị từ {Internet, FPT Play, FPT Camera, FPT Smart Home, FPT Medicare, Smart Tivi, AP, Ultrafast, Hyperfast, F-Safe} | rỗng (→ "Trường này là bắt buộc"); chọn nhiều (UI chỉ cho chọn 1) | **chọn đúng 1 (hợp lệ)** | §2 field STT 2 |
| Gói bán (Tạo mới) | ≥1 gói đang hoạt động cùng Loại gói đã chọn | rỗng (→ "Trường này là bắt buộc"); gói khác Loại gói (→ không cho chọn — BR-05); gói không hoạt động | **1 gói (min); nhiều gói (không giới hạn — C-PROMO-003)** | §2 field STT 3, BR-05 |
| Kênh bán | 1 hoặc nhiều kênh CHUNG của tất cả gói đã chọn (fpt.vn, Hifpt, Tongdaiwifi…) — **multi-select xác nhận (C-PROMO-009 RESOLVED 07/07)** | rỗng (→ "Trường này là bắt buộc"); kênh không chung mọi gói (→ không hiển thị — logic AND); **kênh đã có content cho gói (→ ẩn khỏi dropdown — rev.2)** | **giao kênh của N gói (AND); kênh đã dùng bị ẩn** | §2 field STT 4, BR-01 (multi-select + ẩn kênh đã dùng — C-PROMO-009 RESOLVED) |
| Cặp (Gói bán + Kênh bán) — unique | cặp chưa có bản ghi content | **cặp (gói X + kênh Y) đã tồn tại content → tạo mới bị chặn (rev.2 BR-06 unique)** | **1 bản ghi/cặp (không cho tạo trùng)** | §2 BR-06 (rev.2) |
| Bộ lọc SKU (cascade) | SKU thuộc Service đã chọn ở bộ lọc Dịch vụ/Thiết bị | chọn SKU khi chưa chọn Service (→ danh sách SKU trống/không liên quan) | **SKU lọc theo Subservice của Service đã chọn (rev.2)** | §1 field STT 6 (rev.2 cascade) |
| Chu kỳ | 1 giá trị trong {1..36} tháng, mỗi chu kỳ chọn 1 lần; **HOẶC để trống (optional, C-PROMO-011 RESOLVED) → nội dung áp dụng cho cả gói bán** | trùng chu kỳ trong cùng sản phẩm (→ "Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác."); chọn cho SKU Thiết bị (disable) | **1 tháng (min), 36 tháng (max), 37 (chặn); default load 13 dòng, max 36 chu kỳ — C-PROMO-004 RESOLVED; để trống (hợp lệ, KHÔNG phải "Y" bắt buộc) — C-PROMO-011 RESOLVED** | §2 field STT 6 + DOC-v1.3-06 đoạn 1 (optional, không phải "Y") |
| Gói tính cước | Trả trước (default) / Trả sau — với SKU Dịch vụ billing/SA; **HOẶC để trống (optional, C-PROMO-011 RESOLVED) → nội dung áp dụng cho cả gói bán** | đổi giá trị với SKU Thiết bị đi kèm/lẻ (disable) | **default Trả trước; để trống (hợp lệ, KHÔNG phải "Y" bắt buộc) — C-PROMO-011 RESOLVED** | §2 field "Gói tính cước" + DOC-v1.3-06 đoạn 1 (optional, không phải "Y") |
| Tag line | chuỗi ≤ 100 ký tự (vd "Đề xuất") | > 100 ký tự (→ chặn/cắt) | **100 ký tự (hợp lệ), 101 (chặn)** | §2 field STT 7 |
| Nội dung ưu đãi (1 dòng) | chuỗi ≤ 255 ký tự | rỗng khi là dòng bắt buộc; > 255 ký tự (→ chặn/cắt) | **255 ký tự (hợp lệ), 256 (chặn)** | §2 field STT 8 |
| Nội dung ưu đãi (số dòng/chu kỳ) | 1..5 dòng | xóa khi chỉ còn 1 dòng (→ giữ tối thiểu 1); thêm dòng thứ 6 (→ chặn) | **1 dòng (min, không xóa được), 5 dòng (max), 6 (chặn)** | §2 field STT 8 |
| Số chu kỳ / Dịch vụ | 1..36 chu kỳ | thêm chu kỳ thứ 37 (→ chặn) | **36 chu kỳ (max), 37 (chặn)** | §2 field STT 9 |
| Mô tả ưu đãi gói trang chi tiết (rich text) | rich text ≤ 2000 ký tự (đậm/nghiêng/gạch chân/căn lề/danh sách/màu/cỡ) | > 2000 ký tự (→ chặn) | **2000 ký tự (hợp lệ), 2001 (chặn)** | §2 field STT 11 |
| Mô tả thông tin thanh toán (rich text) | rich text ≤ 2000 ký tự | > 2000 ký tự (→ chặn) | **2000 ký tự (hợp lệ), 2001 (chặn)** | §2 field STT 12 |
| Ô tìm kiếm gói bán (danh sách) | từ khóa khớp tên gói (không phân biệt hoa/thường), chọn nhiều | từ khóa không khớp (→ "Không tìm thấy kết quả phù hợp") | **"COMBO" = "combo" (case-insensitive)** | §1 BR-01, field STT 2 |
| Bộ lọc Loại sản phẩm | 1 giá trị {Dịch vụ, Thiết bị} | — (chọn 1, có "Tất cả") | **default "Tất cả"** | §1 field STT 4, C-PROMO-008 |
| Bộ lọc Dịch vụ/Thiết bị | nhiều giá trị (Internet, FPT Play, Camera…) — OR | — | **0 chọn = không lọc; nhiều = OR** | §1 field STT 5 |
| Bộ lọc SKU | nhiều SKU — OR | — | **0 chọn = không lọc; nhiều = OR** | §1 field STT 6 |
| Phân trang | 20/trang (default); tùy chọn số bản ghi/trang | — | **trang 1 default; biên trang đầu/cuối** | §1 field STT 21, BR-05 |
| Quyền truy cập | user có quyền xem/tạo/sửa | user không quyền (→ "Bạn không có quyền truy cập chức năng này.") | — | §1 Exception Flow |

## Ghi chú chung
- Giá trị "master data" (Loại gói, Gói bán, Kênh bán, SKU, danh sách Chu kỳ) là dữ liệu danh mục từ Product Hub — phụ thuộc môi trường; xác nhận giá trị thực khi vibe-test/automation (đặc biệt tập Chu kỳ — C-PROMO-004 meta-data).
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc: Tag line 100, Nội dung 255 & 5 dòng, Mô tả 2000, Chu kỳ 1/36/37, số chu kỳ 36/37.
- ⚠️ Cần dữ liệu test đặc thù: gói bán nhiều SKU với cấu hình Main khác nhau, đủ 3 kịch bản AND/intersection (cho SC-PROMO-029 — **C-PROMO-007 RESOLVED 07/07: logic AND/intersection tuyệt đối**, không phải OR+DISTINCT): (a) 3 gói hoàn toàn khác SKU → kỳ vọng rỗng; (b) 2/3 gói chung 1 SKU (gói còn lại không có) → kỳ vọng rỗng; (c) cả 3 gói cùng có 1 SKU chung → kỳ vọng chỉ SKU đó. Bulk edit (SC-050/051) enable chỉ khi **cùng Loại gói VÀ cùng config** (không đổi). ≥2 gói cùng Loại gói nhưng khác kênh bán (cho logic AND kênh — SC-PROMO-027, multi-select); gói không có SKU (SC-PROMO-022); **gói+kênh đã có sẵn content (cho unique BR-06 SC-053 + ẩn kênh SC-054)**; **SKU gắn theo Service cụ thể (cho cascade SKU filter SC-008)**.
- ⚠️ **rev.2 (03/07):** đã gỡ nhu cầu data cho nhóm Thiết bị đi kèm/Extra bổ sung (SC-031/035/052 DEPRECATED).
- ✅ **DOC-v1.3-06 (07/07, đã resolve):** cần data cho dòng "cả gói bán" (Gói tính cước + Chu kỳ để trống, optional — C-PROMO-011 RESOLVED) cho SC-PROMO-056; cần verify tab "SKU" hiển thị đúng empty state khi click (SC-PROMO-057).

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`. **Invalid:** `value (→ hệ quả/MSG)`. **Boundary:** **bold** + (hợp lệ/chặn). **Nguồn:** `§section` (DOC-v1.3-01 không đánh số ID toàn cục).
- Set literal `{…}`; `→` = hệ quả.
