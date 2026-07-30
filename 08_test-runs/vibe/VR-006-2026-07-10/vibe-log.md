# Vibe Test Log — VR-006 — v1.3 — 2026-07-10

Tiếp tục phiên VR-005 (đã login sẵn). Platform: web (Playwright MCP).

## TC-PROMO-026/027: Tạo mới multi-select Gói bán + Kênh bán

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Loại gói = Internet | click | Gói bán enable |
| 2 | Chọn Gói bán = "Combo Lux 500" + "Combo Sky" (cả 2 chưa từng có content) | click option x2 | 2 chip, popup vẫn mở |
| 3 | Quan sát Kênh bán | snapshot | Đủ 3/3 kênh (fpt.vn, hifpt, tongdaiwifi) — cả 2 gói đều available (026 PASS) |
| 4 | Chọn Kênh bán = hifpt + fpt.vn | click option x2 | 2 chip, "tongdaiwifi" vẫn còn trong list (027 PASS) |

## TC-PROMO-036/037/038/039: Validation ký tự + số dòng/chu kỳ

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Gõ 107 ký tự 'A' vào Tag line | type + evaluate | value.length=100, maxLength=100 → PASS (036) |
| 2 | Kiểm tra maxLength Nội dung ưu đãi | evaluate | maxLength=255 → PASS (038) |
| 3 | Điền dòng 1-2 Nội dung ưu đãi, click "+" (Thêm dòng) tới dòng thứ 6 | evaluate loop click | Dialog "Tối đa 5 dòng nội dung ưu đãi trên 1 chu kỳ." xuất hiện đúng lúc thêm dòng 6 → PASS (037) |
| 4 | Click "Thêm chu kỳ" 40 lần (evaluate loop) | evaluate loop click | cycleInputCount dừng ở 36; dialog "Đã hết chu kỳ khả dụng cho sản phẩm này." → PASS (039) |
| 5 | Click chevron collapse/expand | click | title đổi "Thu gọn chu kỳ" ↔ "Mở rộng chu kỳ", nội dung ẩn/hiện đúng → PASS (040) |

**Quan sát song song (không phải bước test riêng):** trong toàn bộ các lần mở màn Tạo mới ở bước trên, luôn chỉ có 1 dòng chu kỳ trống mặc định — không phải 13 dòng như rule cũ (BA 2026-06-29). **QC xác nhận 2026-07-10: rule "default 13 dòng" đã bị bỏ**, hành vi 1 dòng là ĐÚNG → TC-030 PASS, xem vibe-report.md.

Sau khi lấy đủ evidence, **bỏ draft này (không Lưu)** để tránh tạo 36 chu kỳ rác trên STG.

## TC-PROMO-041/042: Rich text mô tả

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Click vào "Mô tả ưu đãi gói trang chi tiết", gõ text | type | OK |
| 2 | Ctrl+A, click nút Bold | press+click | DOM xác nhận `<strong>...</strong>` → PASS (041 formatting) |
| 3 | Set 2100 ký tự qua evaluate (không qua Quill API thật) | evaluate | Không đáng tin cậy làm evidence max-length — ghi PARTIAL |

## TC-PROMO-044/048: Hủy

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Đã nhập data (mô tả), click "Hủy" | click | Dialog "Xác nhận — Bạn có chắc muốn hủy? Dữ liệu chưa lưu sẽ bị mất." (Xác Nhận/Quay Lại) |
| 2 | Click "Xác nhận" | click | → về `/content/sales-package/promotion-content`, không lưu → PASS (044+048) |

## TC-PROMO-047: Chỉnh sửa đơn — Lưu thật

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Vào `/edit/8` (Gói F-Safe), sửa Tag line = "321 - edited VR-006" | type | OK |
| 2 | Click Lưu | click | → về danh sách, record lên STT1, Thời gian cập nhật=10/07/2026 09:03, Người cập nhật=Test003 → PASS |

## TC-PROMO-050/051: Chỉnh sửa nhiều — Lưu thật

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Tick STT3+STT4 ("Internet giga" / tongdaiwifi, hifpt), click "Chỉnh sửa" | click | → `/edit-multiple?ids=18,17` |
| 2 | Quan sát form | snapshot | Toàn bộ field TRỐNG (Kênh bán, Gói tính cước, Chu kỳ, Tag line, Nội dung) — không load lại → PASS (050) |
| 3 | Chọn lại Kênh bán = hifpt+tongdaiwifi, Trả trước, 1 tháng, Tag line + Nội dung mới | type/click | OK |
| 4 | Click Lưu | click | → về danh sách: cả 2 record (STT1,STT2) cập nhật đúng Thời gian/Người, sort lên đầu; record thứ 3 (fpt.vn) không đổi → PASS (051) |

## TC-PROMO-053/055/057

| TC | Step | Result |
|----|------|--------|
| 053 | Không test trực tiếp race-condition | PASS gián tiếp qua TC-054 (UI chặn chọn kênh trùng từ đầu) |
| 055 | evaluate kiểm tra `button[disabled]` cho tab "SKU Require&Extra" | `disabled: true` — không thể click → BLOCKED |
| 057 | Cùng evidence với 055 | Tab không clickable (khác kỳ vọng TC "click → empty state") → DEVIATION |
