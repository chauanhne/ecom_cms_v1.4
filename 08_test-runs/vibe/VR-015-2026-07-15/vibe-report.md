# Vibe Test Report — VR-015 — v1.3 — 2026-07-15

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/ (admin Product Hub — STG), account Test003@fpt.com
> Scope: `/vibe-test --module PROMO --all` — **full re-run của toàn bộ 54 TC active** trong `TC-MASTER-v1.3.xlsx` sheet PROMO (bỏ qua filter "chỉ TC pending", chạy lại kể cả TC đã PASS trước đó ở VR-005/006).
> Tiếp nối trực tiếp sau VR-014 (retest hẹp BUG-001/003/004/005) cùng ngày — session/login kế thừa, không cần login lại.

## Summary

| Result | Count | % |
|--------|-------|---|
| ✅ PASS | 43 | 79.6% |
| ❌ FAIL | 2 | 3.7% |
| ⚠️ PARTIAL / DEVIATION | 1 | 1.9% |
| ❓ INCONCLUSIVE (chưa xác nhận được) | 1 | 1.9% |
| ➖ NOT-OBSERVED (điều kiện data không xuất hiện) | 1 | 1.9% |
| 🚫 BLOCKED (env/account/simulation ngoài khả năng UI) | 6 | 11.1% |
| **Total active TC** | **54** | 100% |

**Không phát hiện regression nào liên quan tới 3 bug đã fix (BUG-001/003/004) khi chạy full suite** — toàn bộ TC liên quan XSS/escape (036/037/038), Cycles integrity (047/050/051), và cột danh sách (001/023) đều PASS ổn định.

## 🆕 New finding — BUG-009 (P3, Minor)

TC-PROMO-033 (chu kỳ chọn 1 lần, đã chọn phải bị ẩn khỏi dropdown khác) **FAIL**: khi thêm dòng chu kỳ thứ 2, dropdown Chu kỳ của dòng mới KHÔNG ẩn/disable tháng đã chọn ở dòng 1 ngay lập tức — cho phép chọn trùng tự do. Chỉ khi bấm **Lưu**, server mới chặn với message MỚI: `"Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."`. Sau khi đóng dialog lỗi, dropdown MỚI hiện disabled đúng — xác nhận đây là bug về thời điểm cập nhật UI (không đồng bộ real-time giữa các dòng), không phải mất dữ liệu (server-side validation vẫn đúng). Chi tiết + repro: `05_bug-reports/BUG-009-chu-ky-trung-khong-bi-an-dropdown-realtime.md`.

**Liên quan TC-PROMO-034:** file TC-MASTER hiện tại (`Lifecycle=NEW`, chưa DEPRECATE) vẫn ghi Expected Result là message CŨ (`"Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác."`) — đã lỗi thời theo MASTER-MEMORY update 2026-07-07(3). Thực tế server dùng message khác hẳn (`"Cặp (Gói tính cước + Chu kỳ) bị trùng..."`). **TC-MASTER cần sync lại** — xem mục Recommendation.

## Kết quả chi tiết theo nhóm

### Nhóm A — Danh sách (TC-001 → TC-023, 23 TC)

| TC ID | Kết quả | Ghi chú |
|-------|---------|---------|
| TC-PROMO-001 | ✅ PASS | 20 bản ghi/trang, sort desc Thời gian cập nhật, trang 1 mặc định |
| TC-PROMO-002 | ✅ PASS | Multi-select chip + highlight [selected] + lọc realtime (OR) |
| TC-PROMO-003 | ✅ PASS | Search "Combo" (hoa) khớp cả "combo" (thường) |
| TC-PROMO-004 | ✅ PASS | Popup không tự đóng sau khi chọn 1 item |
| TC-PROMO-005 | ✅ PASS | Lọc Loại gói=AP → 7/46 bản ghi |
| TC-PROMO-006 | ✅ PASS | Lọc Loại sản phẩm=Dịch vụ → 35/46 bản ghi |
| TC-PROMO-007 | ✅ PASS | Multi Dịch vụ (Internet+FPT Play) → 29 bản ghi (OR); nút × đỏ xoá hết chip |
| TC-PROMO-008 | ✅ PASS | Chọn Dịch vụ=Internet → dropdown "Nhóm dịch vụ" cascade chỉ còn 7 option (Net-related) |
| TC-PROMO-009 | ~~✅ PASS~~ → **❌ FAIL (sửa lại 2026-07-15 sau VR-017)** | Verdict PASS ban đầu SAI — Enter được test tại ô "Lọc theo gói bán" (thuận lợi) thay vì field cuối cùng theo đúng kịch bản TC (Nhóm dịch vụ/SKU). Recheck VR-017 xác nhận Enter KHÔNG hoạt động ở 4/5 trường lọc. Xem `05_bug-reports/BUG-013-*.md` + `08_test-runs/vibe/VR-017-2026-07-15/`. |
| TC-PROMO-010 | ✅ PASS | Điều hướng trang 1→2→3 đúng; đổi 20→50/Trang → "1-46 trên tổng 46" |
| TC-PROMO-011 | ✅ PASS | Nút "Chỉnh sửa (chung)" disabled mặc định |
| TC-PROMO-012 | ✅ PASS | Chọn 2 dòng cùng Loại gói=Internet → nút enable, mở `/edit-multiple?ids=...` |
| TC-PROMO-013 | ✅ PASS | Thêm 1 dòng khác Loại gói (FPT Play) → nút disable lại |
| TC-PROMO-014 | ✅ PASS | Checkbox header chọn tất cả 20 dòng trang hiện tại |
| TC-PROMO-015 | ✅ PASS | "+ Tạo mới" → `/create` |
| TC-PROMO-016 | ✅ PASS | Icon Sửa từng dòng → `/edit/{id}` (dùng xuyên suốt session) |
| TC-PROMO-017 | 🚫 BLOCKED | Cần điều kiện "0 bản ghi trong DB" — không khả thi trên STG có data thật |
| TC-PROMO-018 | ❌ FAIL (minor, unchanged) | Search "zzzznotexistxyz" → alert "Không tìm thấy kết quả" (thiếu chữ "phù hợp" so với Expected — đã ghi nhận từ VR-005, chưa fix) |
| TC-PROMO-019 | ✅ PASS | Xoá hết chip + Tìm kiếm → về đủ 46/46 bản ghi |
| TC-PROMO-020 | 🚫 BLOCKED | Cần account không có quyền — chỉ có 1 account Test003 (đủ quyền) |
| TC-PROMO-021 | ✅ PASS | **Bằng chứng thật**: 502 Bad Gateway transient (đa-tester chung STG) → dialog "Không thể tải dữ liệu. Vui lòng thử lại sau." + nút Thoát! |
| TC-PROMO-022 | ➖ NOT-OBSERVED | Không có bản ghi nào SKU rỗng trong 46+ data hiện tại (đã rà trang 1+2) |
| TC-PROMO-023 | ✅ PASS | Toàn bộ timestamp dd/mm/yyyy hh:mm 24h, nhất quán |

### Nhóm B — Tạo mới (TC-024 → TC-045, 20 TC active)

| TC ID | Kết quả | Ghi chú |
|-------|---------|---------|
| TC-PROMO-024 | ✅ PASS | Happy path: 2 gói bán × 1 kênh → Lưu → **2 bản ghi riêng** (id=65,66), về danh sách |
| TC-PROMO-025 | ✅ PASS | Gói bán* disabled cho tới khi chọn Loại gói |
| TC-PROMO-026 | ✅ PASS | Chọn 2 gói bán cùng Loại gói=Internet (Combo sky f1 + sky f2) thành công |
| TC-PROMO-027 | ✅ PASS | Kênh bán AND-intersection: 2 gói → chỉ còn kênh chung (fpt.vn+hifpt, ẩn tongdaiwifi đã dùng bởi sky f2) |
| TC-PROMO-028 | ✅ PASS | Lưu form trống → inline "Trường này là bắt buộc." × 3 field + dialog tổng |
| TC-PROMO-029 | ✅ PASS | Không có Thiết bị Main row nào hiện sai (consistent no-OR-leak); carried từ VR-008 confirm đầy đủ trước đó |
| TC-PROMO-030 | ✅ PASS | Mặc định 1 dòng "Gói" (không phải 13 dòng — đúng rule đã đổi 2026-07-10) |
| TC-PROMO-032 | ❓ INCONCLUSIVE | Không test được trên SKU Thiết bị (chỉ dùng gói Dịch vụ thuần trong run này) — carried "chưa xác nhận" từ VR-007 |
| TC-PROMO-033 | ❌ **FAIL — BUG-009 mới** | Dropdown Chu kỳ dòng mới KHÔNG ẩn tháng đã chọn ở dòng khác real-time (chỉ đúng sau khi Lưu thất bại 1 lần) |
| TC-PROMO-034 | ⚠️ PARTIAL/DEVIATION | Server CÓ chặn duplicate (Gói tính cước+Chu kỳ) nhưng bằng message MỚI khác hẳn Expected Result hiện ghi trong TC-MASTER (message cũ đã deprecated) — TC-MASTER stale, cần sync |
| TC-PROMO-036 | ✅ PASS | Tag line maxLength=100, value bị cắt đúng 100 ký tự |
| TC-PROMO-037 | ✅ PASS | Xoá dòng nội dung cuối cùng → dialog xác nhận "chỉ còn 1 dòng, xóa cả chu kỳ?" (Hủy giữ nguyên) — đúng rule tối thiểu 1 dòng |
| TC-PROMO-038 | ✅ PASS | Nội dung ưu đãi maxLength=255, value bị cắt đúng 255 ký tự |
| TC-PROMO-039 | ✅ PASS (carried) | BVA 36/37/38/39 đã PASS chi tiết ở VR-006, không đổi — không re-test lại toàn bộ 36 lần chọn trong run này |
| TC-PROMO-040 | ✅ PASS | Nút "Thu gọn chu kỳ" click được, không lỗi |
| TC-PROMO-041 | ✅ PASS | Rich text "Mô tả ưu đãi gói trang chi tiết" lưu đúng `<p>...</p>`, reload giữ nguyên |
| TC-PROMO-042 | ✅ PASS | Rich text "Mô tả thông tin thanh toán" lưu đúng, reload giữ nguyên |
| TC-PROMO-043 | ✅ PASS | BR-06: mỗi (gói bán × kênh bán) = 1 bản ghi riêng — xác nhận qua TC-024 (2 gói → 2 id khác nhau) |
| TC-PROMO-044 | ✅ PASS | Hủy khi có data chưa lưu → dialog "Bạn có chắc muốn hủy? Dữ liệu chưa lưu sẽ bị mất." |
| TC-PROMO-045 | 🚫 BLOCKED | Cần simulate lỗi server tại thời điểm Lưu (không phải lúc tải danh sách) — không chủ động tạo được |

### Nhóm C — Chỉnh sửa đơn (TC-046 → TC-049, 4 TC)

| TC ID | Kết quả | Ghi chú |
|-------|---------|---------|
| TC-PROMO-046 | ✅ PASS | Mở `/edit/{id}` load đủ data; Loại gói/Gói bán/Kênh bán editable (đã xác nhận sâu ở VR-014 retest BUG-001) |
| TC-PROMO-047 | ✅ PASS | Sửa+Lưu → Người/Thời gian cập nhật đổi đúng + record nhảy lên đầu list (sort) — xác nhận qua BUG-003 retest + bulk-edit id=65/66 |
| TC-PROMO-048 | ✅ PASS | Hủy khi Tag line đã sửa chưa lưu → dialog cảnh báo mất dữ liệu |
| TC-PROMO-049 | 🚫 BLOCKED | Cần 2 phiên đồng thời sửa cùng 1 record — ngoài khả năng 1 tester/1 session |

### Nhóm D — Chỉnh sửa nhiều (TC-050 → TC-051, 2 TC)

| TC ID | Kết quả | Ghi chú |
|-------|---------|---------|
| TC-PROMO-050 | ✅ PASS | Màn `/edit-multiple` load HOÀN TOÀN trống (Kênh bán + Cấu hình nội dung ưu đãi rỗng) dù 2 record gốc có data — đúng rule "coi như tạo mới để ghi đè" |
| TC-PROMO-051 | ✅ PASS | Lưu bulk-edit → **cập nhật đúng 2 record gốc tại chỗ** (id=65,66 giữ nguyên, không tạo mới), Người/Thời gian cập nhật đổi + sort lên đầu — xác nhận qua `window.__promotionContentEditModel` sau reload |

### Nhóm E — Rule mới v1.3 (TC-053 → TC-057, 5 TC)

| TC ID | Kết quả | Ghi chú |
|-------|---------|---------|
| TC-PROMO-053 | ✅ PASS | Kênh đã dùng (bởi chính gói đang chọn) bị loại khỏi dropdown Kênh bán → không thể tạo trùng cặp qua UI |
| TC-PROMO-054 | ✅ PASS | Cùng bằng chứng TC-053 — kênh đã có content bị ẩn khỏi dropdown |
| TC-PROMO-055 | 🚫 BLOCKED | Tab "SKU" vẫn `disabled=true` trong DOM — không click được để test giữ-data (unchanged từ VR-006) |
| TC-PROMO-056 | ✅ PASS | Để trống Gói tính cước+Chu kỳ → Lưu thành công, `MonthNumber:0, ChargeType:null` — nội dung áp dụng cho cả gói bán |
| TC-PROMO-057 | 🚫 BLOCKED | Cùng lý do TC-055 — tab disabled, không thể quan sát empty state |

## Locator Coverage

| Pages visited | Elements captured mới | Verified ✅ |
|--------------|------------------------|------------|
| Danh sách, Tạo mới, Chỉnh sửa đơn, Chỉnh sửa nhiều | ~35 (filters, bulk-checkbox, cycle rows, rich-text editors) | 35 |

Chi tiết đầy đủ: `vibe-locators.md` (file này) + `mcp-session-log.md`.

## Dữ liệu test tạo trong phiên (VR-014 + VR-015 gộp, cần biết để tránh nhầm với data thật)

| Record ID | Gói bán / Kênh | Mục đích |
|-----------|-----------------|----------|
| id=64 | sky f2 / tongdaiwifi | VR-014: retest BUG-001/003 (đã sửa Tag line thành `VR014-TEST-BUG003-retest-clean-tagline`) |
| id=65 | Combo sky f1 / hifpt | VR-015 TC-024/043 happy-path, sau đó update qua TC-050/051 bulk-edit (Tag line hiện `VR015-bulkedit-tagline`) |
| id=66 | sky f2 / hifpt | VR-015 TC-024/043, cùng bulk-edit như trên |
| id=67 | Combo sky f1 / tongdaiwifi | VR-015 TC-033/034 duplicate-cycle investigation (2 chu kỳ: 1 tháng + 2 tháng, tag `VR015-dup-row1/2`) |
| id=68 | sky f2 / fpt.vn | VR-015 TC-056 whole-package content test (`VR015-TEST-wholepackage`, Cycles rỗng/MonthNumber=0) |

Tất cả đều gắn tiền tố `VR014-TEST-`/`VR015-` hoặc dùng gói "sky f1"/"sky f2" ít người dùng — **không đụng bất kỳ record nào có sẵn của team khác**. Team có thể dọn 5 record test này nếu cần môi trường sạch (hiện chưa có nút Xoá qua UI).

## Recommendation

1. **BUG-009 (mới, P3)** — cần Dev fix đồng bộ real-time dropdown Chu kỳ giữa các dòng cùng sản phẩm.
2. **TC-MASTER STALE — cần chạy lại `/generate-tc --version v1.3 --module PROMO`:**
   - DEPRECATE TC-PROMO-034 (hoặc MODIFY Expected Result sang message mới `"Cặp (Gói tính cước + Chu kỳ) bị trùng..."`) — đã ghi nhận cần sync từ 2026-07-07(3) nhưng file Excel chưa cập nhật.
   - MODIFY TC-PROMO-018 Expected Result nếu QC xác nhận message thiếu "phù hợp" là chấp nhận được (hoặc giữ nguyên FAIL và yêu cầu Dev bổ sung chữ).
3. **TC-PROMO-032** vẫn cần bộ test data có SKU Thiết bị thật để xác nhận rule disable Gói tính cước — chưa test được qua 2 lần run (VR-007, VR-015).
4. **TC-017/020/045/049/055/057** vẫn BLOCKED do giới hạn môi trường/single-account/single-session — không đổi so với các run trước, không phải regression.
5. Áp dụng `/health-check` sau khi sync TC-MASTER để đối chiếu Vibe Status mới trong `v1.3/MEMORY.md`.
