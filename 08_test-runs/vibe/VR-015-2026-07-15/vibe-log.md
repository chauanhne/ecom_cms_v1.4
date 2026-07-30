# Vibe Test Log — VR-015 — v1.3 — 2026-07-15

> Full re-run `--module PROMO --all`. Log này ghi chi tiết các luồng nhiều-bước quan trọng; kết quả tổng hợp từng TC xem `vibe-report.md`.

## Luồng 1 — Danh sách + bộ lọc (TC-001 → TC-023)

| # | Action | Result |
|---|--------|--------|
| 1 | navigate `/content/sales-package/promotion-content` | ✅ 46 bản ghi, sort desc |
| 2 | type "Combo" vào Lọc theo gói bán → snapshot popup | ✅ 20 gợi ý, chọn Combo Giga + Combo Sky | 
| 3 | click 2 option → snapshot chip area | ✅ 2 chip × + popup vẫn mở + bảng lọc còn 5/5 (OR) |
| 4 | click "Remove all items" → Tìm kiếm | ✅ về 46/46 |
| 5 | select Loại gói=AP → Tìm kiếm | ✅ 7/46 |
| 6 | select Loại sản phẩm=Dịch vụ → Tìm kiếm | ✅ 35/46 |
| 7 | multi-select Dịch vụ=Internet+FPT Play → Tìm kiếm | ✅ 29/46; click × đỏ → chip biến mất |
| 8 | select Dịch vụ=Internet → mở dropdown Nhóm dịch vụ | ✅ chỉ 7 option cascade (Basic Net, Đặt cọc thuê bao, Extra Net-*, Thiết bị Net) |
| 9 | chọn Nhóm dịch vụ=Basic Net → Tìm kiếm | ✅ 26/46 (chip xác nhận) |
| 10 | thêm Loại gói=Internet, nhấn Enter trong ô "Lọc theo gói bán" (rỗng) thay vì click nút | ✅ vẫn 26/46 — Enter hoạt động tương đương nút |
| 11 | reset filter, click page "2" | ⚠️ 502 Bad Gateway (transient, đa-tester STG) → dialog "Không thể tải dữ liệu..." — chụp evidence TC-021, click Thoát! |
| 12 | retry click page "2" rồi "3" | ✅ page 3 = "41-46 trên tổng 46" |
| 13 | đổi 20/Trang → 50/Trang | ✅ "1-46 trên tổng 46" |
| 14 | select 2 checkbox cùng Loại gói=Internet (sky f2 + goi ban 1.3 1) | ✅ nút "Chỉnh sửa (chung)" enable |
| 15 | thêm checkbox Loại gói khác (Gói VVIP1/FPT Play) | ✅ nút disable lại |
| 16 | click checkbox header (select-all) | ✅ toàn bộ 20 dòng trang hiện tại checked |
| 17 | type "zzzznotexistxyz" vào search | ✅ alert "Không tìm thấy kết quả" (❌ thiếu "phù hợp" — FAIL minor, TC-018) |
| 18 | chọn 1 chip → Tìm kiếm → xoá chip → Tìm kiếm lại | ✅ về 46/46 (TC-019) |

## Luồng 2 — Tạo mới happy-path + validation (TC-024 → TC-045)

| # | Action | Result |
|---|--------|--------|
| 1 | `/create`, chọn Loại gói=Internet | ✅ Gói bán* chuyển từ disabled → enabled (TC-025) |
| 2 | search+chọn "Combo sky f1" rồi "sky f2" (multi Gói bán cùng Loại gói) | ✅ 2 chip, cả 2 [selected] (TC-026) |
| 3 | mở Kênh bán | ✅ chỉ còn "fpt.vn"+"hifpt" (AND-intersection, tongdaiwifi bị loại vì sky f2 đã dùng — TC-027 + preview TC-054) |
| 4 | chọn hifpt, Gói tính cước, Chu kỳ=1 tháng | pristine Gói tính cước value="" xác nhận lại BUG-005 (đã biết) |
| 5 | Tag line = 108 ký tự | ✅ `el.value.length === 100 === el.maxLength` (TC-036) |
| 6 | Nội dung ưu đãi = 260+ ký tự (append test) | ✅ length chốt đúng 255 (TC-038) |
| 7 | click icon "Xóa dòng" (nội dung ưu đãi, chỉ còn 1 dòng) | ✅ dialog "Chu kỳ này chỉ còn 1 dòng nội dung ưu đãi. Bạn có muốn xóa luôn chu kỳ này không?" → Hủy giữ nguyên (TC-037) |
| 8 | click icon "Thu gọn chu kỳ" | ✅ không lỗi (TC-040) |
| 9 | fill 2 rich-text editor (Mô tả chi tiết + thanh toán) | ✅ content nhập được |
| 10 | click Lưu | ✅ redirect list, **id=64 → thực ra tạo 2 record mới id=65 (Combo sky f1/hifpt) + id=66 (sky f2/hifpt)** — xác nhận BR-06 (TC-024, TC-043) |
| 11 | mở `/edit/66`, đọc `__promotionContentEditModel` | ✅ `DetailDescription`/`PaymentDescription` = `<p>...</p>` đúng nội dung (TC-041/042), Cycles đúng, 0 console error |
| 12 | `/create` mới, để trống form, click Lưu | ✅ inline "Trường này là bắt buộc." × 3 + dialog tổng "Vui lòng kiểm tra lại các trường bắt buộc và chu kỳ ưu đãi." (TC-028) |
| 13 | chọn Internet + search "sky f2" | ✅ Kênh bán chỉ còn "fpt.vn" (hifpt+tongdaiwifi đều đã dùng bởi sky f2 qua id=64,66) — TC-053/054 |
| 14 | nhập data, click Hủy | ✅ dialog "Bạn có chắc muốn hủy? Dữ liệu chưa lưu sẽ bị mất." → Xác nhận → về danh sách, không lưu (TC-044) |

## Luồng 3 — 🆕 Duplicate cycle investigation → BUG-009 (TC-033/034)

| # | Action | Result |
|---|--------|--------|
| 1 | `/create`, Internet + "Combo sky f1" + tongdaiwifi | setup |
| 2 | dòng 1: Chu kỳ = 1 tháng | ✅ |
| 3 | click "Thêm chu kỳ" → dòng 2 tự có Gói tính cước=Trả trước (pre-fill), Chu kỳ=2 tháng (auto-next) | ⚠️ auto-suggest đúng nhưng… |
| 4 | mở dropdown Chu kỳ dòng 2 | ❌ **"1 tháng" vẫn hiện đầy đủ, KHÔNG disabled** (kỳ vọng: phải ẩn/disable) |
| 5 | chọn "1 tháng" ở dòng 2 (cố tình trùng) | ❌ chấp nhận ngay, không cảnh báo — `browser_evaluate` xác nhận `select.value` cả 2 dòng đều `"1"` |
| 6 | fill Tag line/Nội dung 2 dòng, Gói tính cước dòng 1 = Trả trước, click Lưu | ✅ server chặn: dialog "Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần." — **message MỚI, khác Expected Result hiện có trong TC-PROMO-034** |
| 7 | đóng dialog, mở lại dropdown Chu kỳ dòng 2 | ✅ giờ "1 tháng" đã hiện `disabled` — xác nhận cơ chế ẩn CÓ tồn tại nhưng chỉ chạy SAU 1 vòng validate/re-render, không real-time |
| 8 | sửa dòng 2 → Chu kỳ=2 tháng, Lưu lại | ✅ thành công, record mới id=67 (2 cycles: 1 tháng + 2 tháng) |

→ **BUG-009 logged**, evidence: `screenshots/TC-PROMO-033_034_duplicate_cycle_finding.png`.

## Luồng 4 — Chỉnh sửa đơn (TC-046 → TC-049)

Tái sử dụng bằng chứng từ VR-014 (retest BUG-001/003 trên record id=64) + record id=66/67 vừa tạo — cả hai đều load đủ data, editable, Người/Thời gian cập nhật đổi đúng khi Lưu. Bổ sung riêng TC-048:

| # | Action | Result |
|---|--------|--------|
| 1 | `/edit/64`, sửa Tag line | ✅ |
| 2 | click Hủy | ✅ dialog "Bạn có chắc muốn hủy? Dữ liệu chưa lưu sẽ bị mất." → Xác nhận → về danh sách |

TC-049 (concurrent edit) — 🚫 BLOCKED, cần 2 session đồng thời.

## Luồng 5 — Chỉnh sửa nhiều (TC-050/051)

| # | Action | Result |
|---|--------|--------|
| 1 | check id=65 (Combo sky f1) + id=66 (sky f2), cùng Loại gói=Internet | ✅ nút Chỉnh sửa (chung) enable |
| 2 | click → `/edit-multiple?ids=66,65` | ✅ TC-012 nhắc lại |
| 3 | snapshot toàn form | ✅ Kênh bán + Cấu hình nội dung ưu đãi + 2 rich-text editor **HOÀN TOÀN TRỐNG** dù 2 record gốc có data → TC-050 PASS |
| 4 | chọn Kênh bán=hifpt (trùng kênh gốc, hợp lệ vì đang sửa chính 2 record đó), Gói tính cước=Trả trước, Chu kỳ=1 tháng, Tag line="VR015-bulkedit-tagline", Nội dung="VR015 bulk edit content" | setup |
| 5 | click Lưu | ✅ redirect list, tổng bản ghi 48→49 (+1, nhưng +1 này là do record id=67 tạo ở Luồng 3, KHÔNG phải từ bulk-edit) |
| 6 | kiểm tra list: id=65 và id=66 cùng "Thời gian cập nhật" mới nhất, nhảy lên đầu (sort) | ✅ |
| 7 | mở `/edit/66`, đọc `__promotionContentEditModel` | ✅ `Id:66` giữ nguyên (không tạo record mới), TagLine/Benefits = data bulk-edit vừa nhập → **TC-051 PASS xác nhận update tại chỗ, không duplicate** |

## Luồng 6 — TC-056 (whole-package content, chu kỳ để trống)

| # | Action | Result |
|---|--------|--------|
| 1 | `/create`, Internet + "sky f2" + fpt.vn (kênh cuối còn trống) | setup |
| 2 | **KHÔNG chọn** Gói tính cước/Chu kỳ, chỉ nhập Tag line="VR015-TEST-wholepackage" + Nội dung | setup |
| 3 | click Lưu | ✅ thành công, record mới id=68 |
| 4 | mở `/edit/68`, đọc `__promotionContentEditModel` | ✅ `Cycles:[{"MonthNumber":0,"ChargeType":null,"TagLine":"VR015-TEST-wholepackage","Benefits":[...]}]` — đúng behavior "áp dụng cho cả gói bán" |

## Luồng 7 — Tab "SKU" vẫn disabled (TC-055/057)

Mọi lần mở `/create`, `/edit/{id}`, `/edit-multiple` trong suốt run, `browser_snapshot` đều cho thấy `button "SKU" [disabled]` — không có cách nào click được để test giữ-data (055) hoặc empty-state (057). Không đổi so với VR-006.
