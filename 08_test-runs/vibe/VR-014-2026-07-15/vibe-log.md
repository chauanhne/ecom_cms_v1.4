# Vibe Test Log — VR-014 — v1.3 — 2026-07-15

> Free-test retest của module PROMO "Ưu đãi gói bán" theo yêu cầu user ("tối đã điều chỉnh thông tin"). Mục tiêu: retest BUG-001/BUG-003/BUG-005/BUG-004, không đụng record của người khác đang test chung STG.

## Retest BUG-001 — Stored XSS (CWE-79) + hỏng record vĩnh viễn qua /edit/{id}

### Bước 1 — Read-only re-check 4 record đã biết hỏng (id=21,23,24,25)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở `/edit/21` | navigate | ✅ PASS | Trang load bình thường, KHÔNG trắng trơn như trước |
| 2 | Check console errors | browser_console_messages(level=error) | ✅ PASS | 0 errors (trước đây: 404 + 2× "Invalid or unexpected token") |
| 3 | Check DOM có leak JSON không | browser_evaluate `document.body.innerText` | ✅ PASS | `hasRawScript=false`, `hasVisibleJson=false` |
| 4 | Đọc raw inline `<script>` chứa init-data | browser_evaluate | ✅ PASS | `TagLine` chứa `<script>...` — server đã Unicode-escape `<`/`>` trong JSON, thay vì nhúng raw |
| 5 | Form có populate đủ data không | browser_snapshot | ✅ PASS | Loại gói=Internet, Gói bán=Combo Sky (đã chọn), Kênh bán=hifpt (đã chọn), Gói tính cước=Trả trước, Chu kỳ=1 tháng, Tag line/Nội dung ưu đãi hiện payload cũ dạng text an toàn |
| 6-9 | Lặp lại bước 1-2 cho id=23, 24, 25 | navigate + console_messages | ✅ PASS ×3 | 0 console errors cho cả 3 record |

**Kết luận bước 1:** Cả 4 record cũ từng bị hỏng (21, 23, 24, 25) nay load sạch hoàn toàn — server-side fix đã áp dụng ngược cho data cũ (không chỉ record mới).

### Bước 2 — Write-path retest: tạo record MỚI với đúng payload cũ

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở `/create` | navigate | ✅ PASS | — |
| 2 | Chọn Loại gói=Internet, Gói bán="sky f2" (còn cả 3 kênh trống), Kênh bán=tongdaiwifi | click/select | ✅ PASS | Chọn gói mới, tránh động vào gói người khác đang dùng |
| 3 | Gói tính cước=Trả trước, Chu kỳ=1 tháng | select | ✅ PASS | — |
| 4 | Nhập Tag line = `VR014-TEST-<script>console.log('xss-retest-vr014')</script>` | type | ✅ PASS | Payload y hệt BUG-001 repro steps, thêm tiền tố `VR014-TEST-` để đánh dấu data test |
| 5 | Nhập Nội dung ưu đãi = `VR014-TEST-<img src=x onerror="console.log('xss-img-vr014')"> ' OR '1'='1 --` | type | ✅ PASS | — |
| 6 | Nhấn Lưu | click | ✅ PASS | Thành công, redirect list, record mới **id=64** (tổng 46 record) |
| 7 | Mở lại `/edit/64` | navigate | ✅ PASS | — |
| 8 | Check console errors | browser_console_messages(level=error) | ✅ PASS | 0 errors |
| 9 | Check form populate | browser_snapshot | ✅ PASS | Toàn bộ field hiện đúng, Tag line/Nội dung ưu đãi hiện payload dạng text (KHÔNG bị thực thi) |

**Result: ✅ PASS — BUG-001 FIXED** (cả record cũ đã tồn tại lẫn ghi mới đều an toàn)
**Screenshot:** 01_BUG001_edit25_now_clean.png, 02_BUG001_newrecord_form_filled.png, 03_BUG001_edit64_write_path_fixed.png
**Evidence:** `window.__promotionContentEditModel` script block giờ escape `<`→`<`, `>`→`>` đúng chuẩn JSON-in-HTML.

---

## Retest BUG-003 — Sửa chỉ Tag line → Cycles bị xoá rỗng

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Dùng chính record id=64 vừa tạo (đầy đủ Gói tính cước=Trả trước, Chu kỳ=1 tháng, Tag line, Nội dung ưu đãi) | — | — | Tái sử dụng record của phiên này, không đụng record người khác |
| 2 | Mở `/edit/64` | navigate | ✅ PASS | — |
| 3 | **CHỈ sửa Tag line** = `VR014-TEST-BUG003-retest-clean-tagline` — KHÔNG chạm Gói tính cước/Chu kỳ | type | ✅ PASS | Đúng kịch bản repro BUG-003 |
| 4 | Nhấn Lưu | click | ✅ PASS | Redirect list, không lỗi |
| 5 | Mở lại `/edit/64` | navigate | ✅ PASS | — |
| 6 | Đọc `window.__promotionContentEditModel.Cycles` | browser_evaluate | ✅ PASS | `Cycles: [{MonthNumber:1, ChargeType:"Trả trước", TagLine:"VR014-TEST-BUG003-retest-clean-tagline", Benefits:["VR014-TEST-<img...>"]}]` — **KHÔNG rỗng**, giữ nguyên Gói tính cước/Chu kỳ/Nội dung ưu đãi cũ, chỉ Tag line đổi theo giá trị mới |
| 7 | Check console errors | browser_console_messages(level=error) | ✅ PASS | 0 errors |

**Result: ✅ PASS — BUG-003 FIXED** (retest 1 lần, đúng kịch bản gốc — nâng từ PLAUSIBLE lên CONFIRMED FIXED)
**Screenshot:** 04_BUG003_cycles_preserved_after_edit.png

---

## Retest BUG-005 — Default Gói tính cước pristine value

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở `/create` (form sạch, chưa tương tác gì) | navigate | ✅ PASS | — |
| 2 | Đọc pristine value của tất cả `<select>` trên trang | browser_evaluate | — | `js-charge-type` (Gói tính cước) select `value=""`, `selectedText=""` |

**Result: ❌ STILL OPEN — BUG-005 CONFIRMED, chưa fix** — default vẫn RỖNG, không phải "Trả trước" như C-PROMO-016 khẳng định. Không nằm trong phạm vi các bug user báo đã sửa tối qua.
**Note:** Đây là bài kiểm tra read-only thuần (chỉ đọc DOM pristine state), không tạo/sửa record nào.

---

## Retest BUG-004 — Bảng danh sách thiếu cột "Loại gói"

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở danh sách `/content/sales-package/promotion-content` | navigate | ✅ PASS | — |
| 2 | Đọc header bảng qua browser_snapshot | browser_snapshot | ✅ PASS | Header: `checkbox, STT, Gói bán, Loại gói, SKU, Kênh bán, Thời gian cập nhật, Người cập nhật, Thời gian tạo, Người tạo, (icon)` — **cột "Loại gói" đã xuất hiện**, đúng vị trí ngay sau "Gói bán" |

**Result: ✅ PASS — BUG-004 FIXED** (cột đã được bổ sung đúng theo Analyst Note REQ-PROMO-010)
**Note:** Phát hiện tình cờ khi lấy baseline list ở đầu phiên (không phải trọng tâm user yêu cầu, nhưng đáng ghi nhận vì đã Open trước đó).

---

## Free-test bổ sung — Security headers (spot-check, read-only)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Lấy response headers của API `get-promotion-content-list` | browser_network_request(response-headers) | ⚠️ UNCHANGED | Vẫn thiếu CSP / X-Frame-Options / X-Content-Type-Options / HSTS — như đã ghi nhận ở VR-008, chưa có dấu hiệu được fix (không nằm trong phạm vi user báo tối qua) |
