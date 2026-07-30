# Test Data Catalog — v1.3 (module PKG — Quản lý nội dung gói bán)

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module.
> `req_notation: none` → cột Nguồn dùng `DOC-v1.3-07` (ảnh + yêu cầu QC/dev) hoặc `ISC_ECP_v1.2_TC_V1.0_R2.xlsx · TC_02.xx` (baseline).
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |`.

## Module PKG — Banner Checkout (DOC-v1.3-07)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Banner Checkout — ảnh Desktop/Mobile (Header/Footer/Popup) | file JPG hoặc PNG, dung lượng ≤1MB (tái dùng rule upload ảnh hiện có); tối đa 1 ảnh/ô | sai định dạng (không phải JPG/PNG → hệ thống từ chối); dung lượng >1MB (→ từ chối); để trống cả 3 khối (→ vẫn lưu được, không bắt buộc) | **1MB (hợp lệ biên), >1MB (chặn); 1 ảnh/ô (max) — ⚠️ hành vi upload ảnh thứ 2 vào ô đã có ảnh chưa xác nhận (C-PKG-001)** | DOC-v1.3-07 ảnh + `ISC_ECP_v1.2_TC_V1.0_R2.xlsx` TC_02.88-90, 97-98, 141 |
| Banner Checkout — toggle "Trạng thái" (Header/Footer/Popup) | Hoạt động (ON) → kênh hiển thị banner; Tắt (OFF) → kênh không hiển thị, trả trạng thái qua output API | — | **giá trị mặc định khi thêm banner mới chưa xác nhận (C-PKG-002) — tạm giả định ON theo tiền lệ v1.2 (BR-B08)** | DOC-v1.3-07 (yêu cầu QC/dev 2026-07-07) + `ISC_ECP_v1.2_TC_V1.0_R2.xlsx` TC_02.94 |

## Ghi chú chung
- Cần bộ file ảnh test cho Banner Checkout: JPG/PNG hợp lệ ≤1MB (valid), file .gif/.bmp (invalid format), JPG/PNG >1MB (invalid size), file đúng biên 1MB. Cần 1 file JPG/PNG thứ 2 để test upload đè vào ô đã có ảnh (C-PKG-001). Cần bản ghi đã có banner (ảnh + toggle) để test load ở Chỉnh sửa (SC-PKG-010/011).
- Phần còn lại của chức năng PKG (Icon, Mô tả, Ảnh gói bán, Đặc tính, Đặc quyền) dùng chung test data baseline v1.2 — xem `ISC_ECP_v1.2_TC_V1.0_R2.xlsx` khi cần, không lặp lại ở đây (ngoài scope delta).

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`. **Invalid:** `value (→ hệ quả/MSG)`. **Boundary:** **bold** + (hợp lệ/chặn). **Nguồn:** `DOC-v1.3-07` hoặc `ISC_ECP_v1.2_TC_V1.0_R2.xlsx · TC_02.xx`.
- `→` = hệ quả.
