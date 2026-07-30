# Vibe Locators — v1.3 — VR-006 — 2026-07-10

> Bổ sung cho VR-005 (cùng module PROMO, admin `http://ecp-stag.fpt.net/`). Chỉ liệt kê element MỚI phát hiện trong VR-006.

## Tạo mới / Chỉnh sửa — Cấu hình nội dung ưu đãi (bổ sung)

| Element | Action | Strategy | Value | Verified | TC refs |
|---------|--------|----------|-------|----------|---------|
| Nội dung ưu đãi — "Thêm dòng" | click | css title | `button[title="Thêm dòng"]` | ✅ | TC-037 |
| Nội dung ưu đãi — "Xóa dòng" | click | css title | `button[title="Xóa dòng"]` (xoá dòng cuối cùng → trigger dialog "Xóa chu kỳ") | ✅ | TC-037, xóa chu kỳ |
| Chu kỳ — Thu gọn/Mở rộng toggle | click | css title | `button[title="Thu gọn chu kỳ"]` ↔ `button[title="Mở rộng chu kỳ"]` (title đổi theo state) | ✅ | TC-040 |
| Max-5-dòng dialog | verify | role/dialog | heading "Thông Báo" + text "Tối đa 5 dòng nội dung ưu đãi trên 1 chu kỳ." + button "Thoát!" | ✅ | TC-037 |
| Max-36-chu-kỳ dialog | verify | role/dialog | heading "Thông Báo" + text "Đã hết chu kỳ khả dụng cho sản phẩm này." + button "Thoát!" | ✅ | TC-039 |
| "Xóa chu kỳ" confirm dialog | verify | role/dialog | heading "Xóa chu kỳ" + text "Chu kỳ này chỉ còn 1 dòng nội dung ưu đãi. Bạn có muốn xóa luôn chu kỳ này không?" + button "Đồng ý"/"Hủy" | ✅ | xóa dòng cuối |
| "Hủy" confirm dialog | verify | role/dialog | heading "Xác nhận" + text "Bạn có chắc muốn hủy? Dữ liệu chưa lưu sẽ bị mất." + button "Xác nhận"/"Quay lại" | ✅ | TC-044, TC-048 |
| Tab "SKU Require&Extra" | evaluate | css | `button` với textContent chứa "SKU Require" — `.disabled === true` (native, KHÔNG thể click qua UI) | ✅ | TC-055, TC-057 |
| Rich text Bold button | click | css | `.ql-bold` (Quill editor — xác nhận qua `.ql-editor` innerHTML có `<strong>`) | ✅ | TC-041 |
| Tag line input | evaluate | css | `input[placeholder="Nhập tag line"]` — `maxLength=100` (native enforced) | ✅ | TC-036 |
| Nội dung ưu đãi input | evaluate | css | `input[placeholder="Nhập nội dung ưu đãi"]` — `maxLength=255` (native enforced) | ✅ | TC-038 |

## Danh sách — Chỉnh sửa nhiều (bổ sung, xác nhận behavior)

| Hành vi | Verified |
|---------|----------|
| Mở `/edit-multiple?ids=x,y` → Kênh bán/Gói tính cước/Chu kỳ/Tag line/Nội dung **hoàn toàn trống** (không load lại data cũ của record cũ) | ✅ TC-050 |
| Lưu bulk-edit → mỗi kênh đã chọn = 1 record riêng được cập nhật (Người/Thời gian cập nhật đổi, sort lên đầu); record KHÔNG được chọn giữ nguyên | ✅ TC-051 |

## ✅ Ghi chú cho implement-automation

- **Chu kỳ mặc định chỉ 1 dòng trống** khi mở Tạo mới cho gói Dịch vụ (không phải 13 dòng như rule cũ). **QC xác nhận 2026-07-10: rule "default 13 dòng" đã bị bỏ** — viết automation assertion theo default = 1 dòng trống.
