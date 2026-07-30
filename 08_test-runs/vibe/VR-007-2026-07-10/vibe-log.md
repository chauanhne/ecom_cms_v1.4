# Vibe Test Log — VR-007 — v1.3 — 2026-07-10

Tiếp tục session VR-005/006 (đã login). Platform: web (Playwright MCP).

## TC-PROMO-030 regression re-check

| # | Step | Result |
|---|------|--------|
| 1 | Mở `/create`, chọn Loại gói=AP | Chu kỳ mặc định vẫn 1 dòng trống (không phải 13) → khớp expected mới đã sync 2026-07-10 ✅ |

## Exploratory: Thiết bị vs Dịch vụ Gói tính cước/Chu kỳ (SC-PROMO-032/033)

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Loại gói=AP, Gói bán="Access Point AX3000 CV2 test" | select | Kênh bán hiện "tongdaiwifi" (1 available) |
| 2 | evaluate check `<select>` disabled state | evaluate | Gói tính cước combobox `disabled: false` |
| 3 | Click Gói tính cước | click | Dropdown mở với "Trả trước"/"Trả sau" — KHÔNG disabled |
| 4 | Click Chu kỳ | click | Dropdown mở với 1-36 tháng — KHÔNG disabled |
| 5 | Check record thật `/edit/20` (Access Point AC1200T test) | evaluate | Gói tính cước="Trả trước", Chu kỳ có data (tháng 1, 2) — xác nhận field này CÓ áp dụng thật cho gói AP |
| → | Kết luận | Không tìm được gói Thiết bị nào có 2 field này disable. Ghi nhận là finding cần BA xác nhận, không phải bug chắc chắn. |

## Exploratory: Invalid edit ID

| # | Step | Result |
|---|------|--------|
| 1 | Navigate `/edit/99999` | Redirect êm về `/content/sales-package/promotion-content`, 0 console error → PASS |

## 🔴 CRITICAL: XSS injection Tag line / Nội dung ưu đãi

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Tạo mới: Internet → Combo Sky → hifpt → Trả trước → 1 tháng | click/select | OK |
| 2 | Tag line = `<script>console.log('xss-tagline-poc')</script>` | type | Field chấp nhận (không validate ký tự đặc biệt) |
| 3 | Nội dung ưu đãi = `<img src=x onerror="console.log('xss-img-poc')"> ' OR '1'='1 -- ` | type | Field chấp nhận |
| 4 | Click Lưu | click | Thành công → về danh sách, record mới id=21 |
| 5 | Navigate `/edit/21` | navigate | Console: 3 errors (1× 404 `.../edit/x`, 2× "Invalid or unexpected token"). Form HOÀN TOÀN TRỐNG (Loại gói/Gói bán/Kênh bán/Tag line/Nội dung) |
| 6 | evaluate: check `img[src="x"]` trong DOM | evaluate | `imgTagsInDOM: 1` — xác nhận `<img>` được parse thành DOM thật, không phải text escaped |
| 7 | evaluate: check `body.innerHTML` chứa script injection | evaluate | Tìm thấy nguyên văn JSON không escape: `"TagLine":"<script>console.log(...)</script>","Benefits":["<img src=\"x\" onerror=\"...\">...` |
| 8 | Screenshot trang lỗi | screenshot | `SECURITY_XSS_edit21_broken_page.png` — form trắng trơn, phía dưới lộ text JSON vỡ ra màn hình |
| 9 | Thử SỬA LẠI record 21 (chọn lại Loại gói=Internet, Gói bán=Combo Sky, Kênh bán=fpt.vn, Tag line/Nội dung sạch) → Lưu | click | Redirect về danh sách như thành công |
| 10 | Mở lại `/edit/21` để kiểm tra | navigate | **VẪN Y HỆT LỖI CŨ** — vẫn 3 console error, vẫn trống, Thời gian cập nhật KHÔNG đổi (09:55) |
| 11 | Check danh sách | snapshot | Phát hiện record MỚI id=22 (Combo Sky/fpt.vn, tạo 10:04) — xác nhận bước 9 đã tạo RECORD MỚI thay vì update record 21 (do trang mất hoàn toàn context "đang sửa ID nào") |

**Kết luận: record id=21 bị hỏng VĨNH VIỄN qua UI, không có cách khắc phục ngoại trừ can thiệp DB trực tiếp hoặc thêm tính năng Xoá.**

## Regression spot-check khác

| # | Step | Result |
|---|------|--------|
| 1 | Search "Sky" trong ô Lọc theo gói bán | 7 gợi ý case-insensitive đúng, không lỗi |
| 2 | Tick 2 record "Combo Sky" (id=21, id=22, cùng Gói bán) | Nút "Chỉnh sửa (chung)" enable đúng |
