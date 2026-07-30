# Vibe Test Log — VR-018 — v1.3 — 2026-07-17

> Module: PROMO — Danh sách/Tạo mới/Chỉnh sửa 1/Chỉnh sửa nhiều nội dung ưu đãi gói bán
> URL: http://ecp-stag.fpt.net/content/sales-package/promotion-content
> Ràng buộc theo yêu cầu user: **chỉ tạo/chỉnh sửa trên data mới tự tạo (id=74, id=75) — không đụng 55 record cũ của team khác đang test.**
> Mục tiêu: regression check các bug đã biết (BUG-001/003/004/005/009/013) + happy-path Tạo mới/Chỉnh sửa 1/Chỉnh sửa nhiều + tổng hợp đánh giá GO/NO-GO cho production.

---

## Check 1 — BUG-004 (cột "Loại gói" thiếu trong danh sách) — regression

| # | Step | Result | Notes |
|---|------|--------|-------|
| 1 | Load danh sách | ✅ PASS | Cột "Loại gói" hiển thị đầy đủ giữa "Gói bán" và "SKU" — fix từ VR-014 vẫn giữ vững |

**Result: ✅ PASS — BUG-004 vẫn Fixed.**
Screenshot: (không cần chụp riêng — thấy trong snapshot đầu run)

---

## Check 2 — BUG-005 (Gói tính cước mặc định rỗng, không phải "Trả trước") — regression, pristine-state verify

| # | Step | Result | Notes |
|---|------|--------|-------|
| 1 | Mở /create, chọn Loại gói=Hyperfast, Gói bán="Gói Hyperfast" | ✅ | Form load, dòng cycle-1 xuất hiện |
| 2 | Click dropdown "Gói tính cước" (chưa từng tương tác — pristine) | ❌ FAIL (bug tái hiện) | `option[selected]` là option rỗng, không phải "Trả trước" |

**Result: ❌ BUG-005 vẫn tái hiện y hệt VR-014.**
Screenshot: `01_BUG005_recheck_goi-tinh-cuoc_pristine_empty.png`

---

## Check 3 — Tạo mới happy path (record #1, id=74)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Loại gói = Hyperfast | select2 | ✅ PASS | |
| 2 | Gói bán = "Gói Hyperfast" | select2 search | ✅ PASS | |
| 3 | Kênh bán = "hifpt" | select2 multi | ✅ PASS | |
| 4 | Gói tính cước = "Trả trước" | select | ✅ PASS | |
| 5 | Chu kỳ = "12 tháng" | select | ✅ PASS | |
| 6 | Tag line = "VR018 QC test - Hyperfast tag line" | type | ✅ PASS | |
| 7 | Nội dung ưu đãi = "VR018 QC test - Noi dung uu dai Hyperfast" | type | ✅ PASS | |
| 8 | Click "Lưu" | click | ✅ PASS | Redirect list, tổng 55→56, record mới id=74 hiển thị đúng vị trí top (sort theo cập nhật) |

**Result: ✅ PASS (8/8 steps)**
Screenshot: `02_create_happypath_before_save.png`

---

## Check 4 — BUG-001 (XSS/HTML injection Tag line → record hỏng vĩnh viễn) — regression trên record MỚI (id=74)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Mở /edit/74 | navigate | ✅ PASS | Load đúng data vừa tạo |
| 2 | Sửa Tag line = `VR018 XSS retest </script><img src=x onerror=alert(1)> "quote' end` | type | ✅ | Payload nhập được, không lỗi UI |
| 3 | Click "Lưu" | click | ✅ PASS | Redirect list, không lỗi 500, không duplicate record (vẫn tổng 56) |
| 4 | Mở lại /edit/74 | navigate | ✅ PASS | **Record KHÔNG hỏng — form load đầy đủ data, khác hẳn hành vi BUG-001 gốc (record id=21 hỏng vĩnh viễn ở VR-007)** |
| 5 | Kiểm tra console log | browser_console_messages | ✅ PASS | 0 error |
| 6 | Kiểm tra HTML source (`document.documentElement.outerHTML`) tại vị trí value Tag line | browser_evaluate | ✅ PASS | Giá trị đã HTML-entity-encode đúng: `&lt;/script&gt;&lt;img src=x onerror=alert(1)&gt; &quot;quote' end` — không có injection sống |

**Result: ✅ PASS — BUG-001 vẫn Fixed, record tự phục hồi tốt trên data mới.**
Screenshot: `03_edit_xss_payload_before_save.png`, `04_BUG001_BUG003_retest_record_intact_no_corruption.png`

---

## Check 5 — BUG-003 (Sửa 1 field → Cycles bị xóa sạch, silent data loss) — regression (đồng thời với Check 4)

| # | Step | Result | Notes |
|---|------|--------|-------|
| 1 | Sau khi sửa CHỈ Tag line (không đụng Gói tính cước/Chu kỳ) và Lưu | ✅ PASS | Mở lại /edit/74: Gói tính cước="Trả trước", Chu kỳ="12 tháng" **vẫn nguyên vẹn**, Nội dung ưu đãi cũng không đổi |

**Result: ✅ PASS — BUG-003 vẫn Fixed, không còn silent data loss.**

---

## Check 6 — Tạo mới happy path (record #2, id=75, chuẩn bị cho bulk edit)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1-7 | Loại gói=Hyperfast, Gói bán="gói hyperfast 2", Kênh bán=hifpt, Gói tính cước=Trả trước, Chu kỳ=6 tháng, Tag line/Nội dung ưu đãi = "VR018 QC test 2..." | tương tự Check 3 | ✅ PASS | |
| 8 | Lưu | click | ✅ PASS | Tổng 56→57, record id=75 |

**Result: ✅ PASS (8/8 steps)**

---

## Check 7 — Chỉnh sửa nhiều (Bulk edit) — SC-PROMO-011/012/013/050/051 — regression trên 2 record MỚI (id=74, 75)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Tick checkbox record id=75 và id=74 (cùng Loại gói=Hyperfast) | click | ✅ PASS | Nút "Chỉnh sửa" (header) chuyển từ disabled → enabled |
| 2 | Click "Chỉnh sửa" | click | ✅ PASS | Điều hướng `/edit-multiple?ids=75,74`, Loại gói + Gói bán (2 gói) pre-filled đúng |
| 3 | Verify màn cycle-config | snapshot | ✅ PASS | **Chỉ 1 dòng trống, KHÔNG load lại nội dung cũ của 2 record** — đúng thiết kế đã chốt (SC-PROMO-030/050, QC xác nhận 2026-07-10) |
| 4 | Chọn Kênh bán=hifpt, Gói tính cước=Trả trước, Chu kỳ=9 tháng, Tag line="VR018 bulk edit tag line", Nội dung ưu đãi="VR018 bulk edit noi dung uu dai" | type/select | ✅ PASS | |
| 5 | Click "Lưu" | click | ✅ PASS | Redirect list, tổng vẫn 57 (không tạo thêm record) |
| 6 | Mở lại /edit/74 | navigate | ✅ PASS | Data = giá trị bulk-edit vừa nhập |
| 7 | Mở lại /edit/75 | navigate | ✅ PASS | Data = giá trị bulk-edit vừa nhập, giống hệt record 74 |
| 8 | Verify sort trên danh sách | snapshot | ✅ PASS | Cả 2 record cùng "Thời gian cập nhật" mới nhất, nằm ở vị trí đầu (STT 1, 2) |

**Result: ✅ PASS (8/8 steps) — Bulk edit hoạt động đúng thiết kế, ghi đè đồng thời cả 2 record chính xác, không mất data, sort đúng.**
Screenshot: `05_bulk_edit_before_save.png`

---

## Check 8 — BUG-013 (Enter không hoạt động ở filter dropdown trừ ô "Lọc theo gói bán") — regression

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Chọn filter "Loại gói" = Hyperfast | select2 | ✅ | Chip hiển thị, bảng chưa lọc (đúng behavior, không phải auto-filter) |
| 2 | Blur focus, nhấn Enter (không click "Tìm kiếm") | press_key | ❌ FAIL (bug tái hiện) | Bảng **KHÔNG lọc**, vẫn "1-20 trên tổng 57" |
| 3 | Sanity check: click nút "Tìm kiếm" | click | ✅ PASS | Bảng lọc đúng "1-2 trên tổng 2" (đúng 2 record Hyperfast mới tạo) — xác nhận logic filter tự thân hoạt động tốt, chỉ riêng cơ chế Enter bị thiếu |

**Result: ❌ BUG-013 vẫn tái hiện y hệt VR-017 — chưa fix.**
Screenshot: `06_BUG013_recheck_enter_not_filtering.png`, `07_search_button_works_2_records_filtered.png`

---

## Tổng kết console/network

- `browser_console_messages(level=error, all=true)` chạy cuối run: **0 error, 0 warning** trong toàn bộ session — không phát hiện lỗi JS mới nào phát sinh trong các luồng đã test.

## Data test tạo ra trong run này

| ID | Gói bán | Loại gói | Kênh bán | Trạng thái cuối |
|----|---------|----------|----------|------------------|
| 74 | Gói Hyperfast | Hyperfast | hifpt | Tag line/Nội dung = "VR018 bulk edit ..." (đã bulk-edit) |
| 75 | gói hyperfast 2 | Hyperfast | hifpt | Tag line/Nội dung = "VR018 bulk edit ..." (đã bulk-edit) |

Không có tính năng Xóa bản ghi trên UI → 2 record này sẽ tồn tại lâu dài, đã đặt tên có tiền tố "VR018" để team khác dễ nhận diện là data test.
