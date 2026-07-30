# Vibe Test Log — VR-005 — v1.3 — 2026-07-10

Platform: web (Playwright MCP) · Base URL: http://ecp-stag.fpt.net/ · Login: Test003@fpt.com

## Pre-flight

| # | Action | Result |
|---|--------|--------|
| 1 | browser_navigate(http://ecp-stag.fpt.net/) | → redirect `/login?ReturnUrl=%2F` OK |
| 2 | browser_snapshot() | Login form: email/username textbox + password textbox + login button |
| 3 | type email `Test003@fpt.com`, type password, click login | → `/` Dashboard (title "Dashboard - Analytics") ✅ |
| 4 | click "Quản lý nội dung" → "Ưu đãi gói bán" | → `/content/sales-package/promotion-content` (title "Danh sách nội dung ưu đãi gói bán") ✅ |

## TC-PROMO-001: Tải danh sách mặc định

| # | Step | Result |
|---|------|--------|
| 1 | Snapshot danh sách mặc định | 11 bản ghi, trang 1, 20/Trang selected, sort giảm dần Thời gian cập nhật (22:50→08/07 15:22) |

**Result: ⚠️ PARTIAL** — logic đúng, data <21 bản ghi (môi trường).

## TC-PROMO-002/003/004: Search multi-select gói bán

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Click ô "Lọc theo gói bán", gõ "Combo" | type | Popup mở, gợi ý case-insensitive (Combo Giga, combo giga 2, camcombo test...) |
| 2 | Click "Combo Giga" | click option | Chip "× Combo Giga" xuất hiện, popup KHÔNG đóng, bảng lọc còn 3 dòng |
| 3 | Click "Combo Giga Lite" | click option | Chip 2 "× Combo Giga Lite" thêm, popup vẫn mở, bảng vẫn 3 dòng (Combo Giga Lite chưa có bản ghi) |
| 4 | Click "Remove all items" (×) | click | Cả 2 chip mất, bảng về 11/11 (= TC-019) |

**Result: ✅ PASS** (002,003) / ⚠️ PARTIAL (004 — chưa test riêng "bỏ chọn 1 item" và "click ra ngoài đóng popup")

## TC-PROMO-005/006/007/008/009: Filter kết hợp

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Chọn Loại gói = Internet, click Tìm kiếm | select + click | 10/11 bản ghi (loại trừ "Gói F-Safe") |
| 2 | Chọn Loại sản phẩm = Dịch vụ, Tìm kiếm | select + click | Vẫn 10/10 (AND, không lỗi) |
| 3 | Chọn Dịch vụ = Internet | click option | Chip "× Internet", "Nhóm dịch vụ" cascade còn 7 option (Basic Net, Đặt cọc thuê bao, Extra Net -*, Thiết bị Net) — field tên "Nhóm dịch vụ" không phải "SKU" |
| 4 | Chọn Nhóm dịch vụ = Basic Net, nhấn Enter | keyboard Enter | Search kích hoạt (tương đương click Tìm kiếm), 10/10 |

**Result:** 005 ✅ · 006 ✅ · 007 ✅ · 008 ⚠️ deviation tên field · 009 ✅

## TC-PROMO-010: Pagination

| # | Step | Result |
|---|------|--------|
| 1 | Đổi page size 20→10/Trang | 1-10/11 (2 trang) |
| 2 | Click trang "2" | 11-11/11 (đúng bản ghi còn lại) |

**Result: ✅ PASS**

## TC-PROMO-011/012/013/014: Bulk edit button + checkbox

| # | Step | Result |
|---|------|--------|
| 1 | Quan sát nút "Chỉnh sửa" chưa tick gì | disabled ✅ (011) |
| 2 | Tick dòng 1 ("Internet giga") | nút Chỉnh sửa → enabled (012) |
| 3 | Tick thêm dòng 11 ("Gói F-Safe", khác Loại gói) | nút → disabled lại (013) |
| 4 | Reload, tick checkbox header | tất cả 11 dòng checked (014), nút vẫn disabled (mixed Loại gói toàn bảng — đúng) |
| 5 | Bỏ tick header | tất cả uncheck, nút disabled |
| 6 | Tick dòng 1+2 (cùng "Internet giga"), click "Chỉnh sửa" | → `/edit-multiple?ids=18,17` (012 hoàn tất) |

**Result: ✅ PASS** cả 4 TC

## TC-PROMO-015/016: Navigation

| # | Step | Result |
|---|------|--------|
| 1 | Click "+ Tạo mới" | → `/create` (title "Tạo mới nội dung ưu đãi gói bán") |
| 2 | Click icon Chỉnh sửa dòng 11 (id=8) | → `/edit/8`, data đúng (Loại gói=F-Safe, Gói bán=Gói F-Safe, Kênh bán=fpt.vn, Chu kỳ=1 tháng, Gói tính cước=Trả trước, Tag line=321, Nội dung=321321) |

**Result: ✅ PASS**

## TC-PROMO-017/018/019/020/021/022/023

| TC | Step | Result |
|----|------|--------|
| 017 | — | 🚫 BLOCKED (không xoá được hết DB) |
| 018 | Gõ "zzznotexist123" vào ô Lọc gói bán | Popup: "Không tìm thấy kết quả" (thiếu "phù hợp") → ❌ FAIL minor |
| 019 | Xoá hết chip | Về 11/11 → ✅ PASS |
| 020 | — | 🚫 BLOCKED (không có account thiếu quyền) |
| 021 | — | 🚫 BLOCKED (không mock được lỗi server) |
| 022 | Xem cột SKU 11 dòng | Không có dòng nào SKU rỗng → ❓ NOT OBSERVED |
| 023 | Xem cột Thời gian tạo/cập nhật | "09/07/2026 22:50" — dd/mm/yyyy hh:mm 24h → ✅ PASS |

---

## TC-PROMO-024/025/026/027/028/029/032/033/039: Tạo mới (happy path + validation)

| # | Step | Action | Result |
|---|------|--------|--------|
| 1 | Vào `/create` | navigate | Loại gói/Gói bán/Kênh bán trống, Gói bán+Kênh bán **disabled** (025) |
| 2 | Click Lưu (trống hết) | click | Dialog "Thông Báo: Vui lòng kiểm tra lại các trường bắt buộc và chu kỳ ưu đãi." + inline "Trường này là bắt buộc." dưới 3 field (028) ✅ |
| 3 | Đóng dialog, chọn Loại gói = Internet | click option | Gói bán **enable**, dropdown chỉ hiện gói Internet (025) ✅ |
| 4 | Chọn Gói bán = "Combo Giga" | click option | Kênh bán enable nhưng dropdown RỖNG + disabled (network: search-select-channel trả 200 OK, 0 option) — vì Combo Giga đã dùng hết 3/3 kênh (054) |
| 5 | Bỏ chọn Combo Giga, chọn "combo giga 2" | click | Kênh bán enable, dropdown chỉ hiện đúng 1 option "tongdaiwifi" (2/3 kênh đã dùng) — xác nhận cascade BR-06 (054) ✅ |
| 6 | Chọn Kênh bán = tongdaiwifi | click option | Chip thêm |
| 7 | Chọn Gói tính cước = Trả trước | click option | Enable vì Dịch vụ (032) ✅ |
| 8 | Chọn Chu kỳ = 1 tháng | click option | Dropdown đủ 1-36 tháng (039 range OK) |
| 9 | Nhập Tag line, Nội dung ưu đãi dòng 1 | type | OK |
| 10 | Click "Thêm chu kỳ" | click | Dòng 2 mới, Chu kỳ auto-default "2 tháng" |
| 11 | Mở dropdown Chu kỳ dòng 2 | click | "1 tháng" hiện **disabled** trong list (không hẳn ẩn hoàn toàn) — chặn chọn trùng (033) ✅ |
| 12 | Nhập Nội dung ưu đãi dòng 2 | type | OK |
| 13 | Click "Lưu" | click | → về `/content/sales-package/promotion-content`, record mới "combo giga 2" ở STT 1, SKU = "Gói Giga, VIP" (đúng, dù form Tạo mới chỉ hiện placeholder "Gói" không rõ SKU — 029 gap) (024) ✅ |

**Result:** 024 ✅ · 025 ✅ · 026 ⏳ (chưa test multi-gói) · 027 ⚠️ partial · 028 ✅ · 029 ✅ (gián tiếp) · 032 ✅ · 033 ✅ · 039 ⚠️ partial (chỉ verify range, chưa verify max 36 dòng)

## TC-PROMO-046: Chỉnh sửa đơn — load + 3 trường editable

Đã thực hiện tại bước TC-016 (`/edit/8`): Loại gói, Gói bán, Kênh bán đều có nút × (removable/editable). **Result: ✅ PASS**

---

## Screenshots captured

- 00_after_login.png
- 01_promo_list_default.png
- TC-PROMO-002_multiselect_chips.png
- TC-PROMO-012_bulk_edit_enabled.png / TC-PROMO-012_edit_multiple_screen.png
- TC-PROMO-014_select_all.png
- TC-PROMO-016_edit_single_screen.png
- TC-PROMO-015_create_screen.png
- TC-PROMO-018_no_result_text.png
- TC-PROMO-028_required_validation.png
- TC-PROMO-029_single_pkg_sku.png / _v2 / _v3
- TC-PROMO-024_form_filled_channel.png
- TC-PROMO-024_save_success.png
