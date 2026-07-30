# Vibe Test Report — VR-005 — v1.3 — 2026-07-10

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/ (admin Product Hub — STG) — login `Test003@fpt.com`
> Module: PROMO — Quản lý nội dung > Ưu đãi gói bán (`/content/sales-package/promotion-content`)
> Scope: TC-PROMO-001~057 (danh sách + tạo mới + chỉnh sửa) — **partial run, không hết toàn bộ 53 TC active do giới hạn thời gian 1 phiên**

## ⚠️ Cập nhật quan trọng cho MEMORY

**RISK-PROMO-01 (chưa có URL admin Product Hub trên STG) nay đã RESOLVED** — user cung cấp `http://ecp-stag.fpt.net/` + account `Test003@fpt.com`, login thành công, menu "Quản lý nội dung > Ưu đãi gói bán" tồn tại và hoạt động. **Vibe-test PROMO khả thi từ nay.**

## ⚠️ Dữ liệu thật đã tạo trên STG

TC-PROMO-024 (happy path) đã **Lưu thật** 1 bản ghi mới lên DB STG để verify end-to-end:
- Gói bán: `combo giga 2` · Kênh bán: `tongdaiwifi` · 2 chu kỳ (1 tháng, 2 tháng) · Tag line "Ưu đãi vibe-test VR-005"
- Xuất hiện ở STT 1 trong danh sách (record mới nhất). **Đề nghị xoá/archive nếu không muốn giữ data test trên STG** (chưa rõ UI có chức năng Xoá — chỉ thấy Sửa).

## Summary (TC đã thực thi trong phiên này)

| Result | Count | TCs |
|--------|-------|-----|
| ✅ PASS | 20 | TC-002,003,005,006,007,009,010,011,012,013,014,015,016,019,023,024,025,028,032,033,046,054 (22 thực tế, xem chi tiết) |
| ⚠️ PARTIAL | 5 | TC-001,004,027,029,039 |
| ❌ FAIL (minor) | 1 | TC-018 (text message thiếu từ) |
| 🚫 BLOCKED (env/data) | 3 | TC-017,020,021 |
| ❓ NOT OBSERVED | 1 | TC-022 |
| ⏳ NOT TESTED (out of session) | ~24 | TC-026(partial),030,031,034(deprecated),035(deprecated),036,037(partial),038,040~045,047~053,055~057 |

**Tổng TC có touch trong phiên:** 29/53 active TC. **Chưa kịp:** ~24 TC còn lại (chủ yếu: rich-text mô tả, validation ký tự Tag line/Nội dung, giới hạn 36 chu kỳ thực tế, Chỉnh sửa đơn/nhiều đầy đủ luồng save, unique BR-06 trực tiếp, 2-tab giữ data, Tab "SKU" placeholder).

## Chi tiết theo TC

### Danh sách (TC-001~023)

| TC | Kết quả | Ghi chú |
|----|---------|---------|
| TC-PROMO-001 | ⚠️ PARTIAL | Mặc định trang 1, 20/trang, sort giảm dần theo Thời gian cập nhật — đúng. Nhưng DB chỉ có 11 bản ghi (< ≥21 theo precondition) — giới hạn dữ liệu môi trường, không phải bug |
| TC-PROMO-002 | ✅ PASS | Multi-select "Combo" → chip ×2, popup real-time filter bảng, popup không tự đóng |
| TC-PROMO-003 | ✅ PASS | "Combo" (hoa) trả về cả gói "combo..." (thường) — case-insensitive đúng |
| TC-PROMO-004 | ⚠️ PARTIAL | Xác nhận "chọn" không đóng popup. Chưa test riêng "bỏ chọn" và "click ra ngoài đóng popup" |
| TC-PROMO-005 | ✅ PASS | Loại gói=Internet → 10/11 bản ghi |
| TC-PROMO-006 | ✅ PASS | + Loại sản phẩm=Dịch vụ → vẫn 10/10 (AND, không lỗi) |
| TC-PROMO-007 | ✅ PASS | Dịch vụ=Internet multi-select, chip × |
| TC-PROMO-008 | ⚠️ DEVIATION | Cascade lọc đúng logic (chỉ 7 nhóm Internet-related khi chọn Dịch vụ=Internet) nhưng **field tên thực tế là "Nhóm dịch vụ", không phải "SKU"** như mô tả trong TC/URD — cần đối chiếu BA/Dev xem đây có phải cùng 1 field hay đã đổi tên |
| TC-PROMO-009 | ✅ PASS | Nhấn Enter kích hoạt search tương đương click "Tìm kiếm", giữ nguyên kết hợp AND các bộ lọc |
| TC-PROMO-010 | ✅ PASS | Đổi 20→10/trang → 2 trang; next page hiện đúng bản ghi còn lại |
| TC-PROMO-011 | ✅ PASS | Nút "Chỉnh sửa" disable mặc định |
| TC-PROMO-012 | ✅ PASS | Tick 2 dòng "Internet giga" (cùng Loại gói) → nút enable → click → mở `/edit-multiple?ids=18,17` |
| TC-PROMO-013 | ✅ PASS | Tick "Internet giga" + "Gói F-Safe" (khác Loại gói) → nút giữ disable |
| TC-PROMO-014 | ✅ PASS | Checkbox header chọn tất cả / bỏ tất cả hoạt động đúng |
| TC-PROMO-015 | ✅ PASS | "+ Tạo mới" → `/content/sales-package/promotion-content/create` |
| TC-PROMO-016 | ✅ PASS | Icon Chỉnh sửa dòng 11 (Gói F-Safe) → đúng `/edit/8`, data khớp |
| TC-PROMO-017 | 🚫 BLOCKED | Không thể xoá hết 11 bản ghi trên môi trường thật để test empty state |
| TC-PROMO-018 | ❌ FAIL (minor) | Popup gợi ý hiện **"Không tìm thấy kết quả"** — thiếu chữ **"phù hợp"** so với expected "Không tìm thấy kết quả phù hợp". Screenshot: `TC-PROMO-018_no_result_text.png` |
| TC-PROMO-019 | ✅ PASS | Xoá hết chip → bảng về đủ 11/11 |
| TC-PROMO-020 | 🚫 BLOCKED | Không có account thiếu quyền để test |
| TC-PROMO-021 | 🚫 BLOCKED | Không thể mock lỗi server trên môi trường thật |
| TC-PROMO-022 | ❓ NOT OBSERVED | Toàn bộ 11 bản ghi hiện có đều có SKU — không có case rỗng để verify "—" |
| TC-PROMO-023 | ✅ PASS | Format "09/07/2026 22:50" — đúng dd/mm/yyyy hh:mm 24h |

### Tạo mới (TC-024~057, phần đã test)

| TC | Kết quả | Ghi chú |
|----|---------|---------|
| TC-PROMO-024 | ✅ PASS | Happy path: Internet → combo giga 2 → tongdaiwifi → Trả trước → chu kỳ 1&2 tháng → Lưu → thành công → về danh sách, record mới ở STT 1 với SKU đúng (Gói Giga, VIP) |
| TC-PROMO-025 | ✅ PASS | Gói bán + Kênh bán disabled cho tới khi chọn Loại gói; chọn Loại gói=Internet → Gói bán chỉ hiện đúng gói Internet |
| TC-PROMO-026 | ⏳ PARTIAL/CHƯA TEST ĐỦ | Chưa test chọn ĐA gói bán cùng lúc trong 1 lần Tạo mới (chỉ test single-select) |
| TC-PROMO-027 | ⚠️ PARTIAL | Kênh bán bắt buộc xác nhận (inline "Trường này là bắt buộc"); nhưng chỉ có đúng 1 kênh khả dụng cho "combo giga 2" nên chưa test multi-select 2+ kênh cùng lúc |
| TC-PROMO-028 | ✅ PASS | Click Lưu khi trống → dialog "Thông Báo: Vui lòng kiểm tra lại các trường bắt buộc và chu kỳ ưu đãi." + inline "Trường này là bắt buộc." dưới Loại gói/Gói bán/Kênh bán |
| TC-PROMO-029 | ✅ PASS (gián tiếp) | Form Tạo mới chỉ hiện placeholder tĩnh **"Gói"** ở cột Sản phẩm (không hiện rõ list SKU) — nhưng sau khi Lưu, danh sách xác nhận SKU tự sinh đúng ("Gói Giga", "VIP" cho combo giga 2). **Ghi nhận UX gap**: form không hiển thị rõ SKU sẽ áp dụng trước khi lưu, user phải lưu xong mới biết |
| TC-PROMO-032 | ✅ PASS | Gói tính cước enable (vì combo giga 2 = Dịch vụ/Internet), chọn "Trả trước" thành công |
| TC-PROMO-033 | ✅ PASS (có note) | Sau khi chọn chu kỳ "1 tháng" cho dòng 1, dòng 2 mới (Thêm chu kỳ) auto-default "2 tháng"; mở dropdown dòng 2 → "1 tháng" hiện **disabled** (không phải ẩn hoàn toàn khỏi list) — chặn chọn trùng đúng như rule đã update 2026-07-07(3), chỉ khác cách thể hiện "disabled" vs "ẩn" |
| TC-PROMO-039 | ⚠️ PARTIAL | Xác nhận dropdown chu kỳ đủ dải 1–36 tháng; chưa test giới hạn thực tế "tối đa 36 chu kỳ/Dịch vụ" (cần thêm hết 36 dòng) |
| TC-PROMO-046 | ✅ PASS | Mở `/edit/8` (Gói F-Safe) load đúng data; Loại gói/Gói bán/Kênh bán đều có nút × (editable) |
| TC-PROMO-054 | ✅ PASS | "Combo Giga" đã dùng hết 3/3 kênh (tongdaiwifi, hifpt, fpt.vn) → dropdown Kênh bán rỗng + disabled khi chọn gói này trong Tạo mới. "combo giga 2" mới dùng 2/3 kênh → dropdown chỉ hiện đúng 1 kênh còn lại ("tongdaiwifi") — xác nhận cascade "kênh đã có content bị ẩn" hoạt động đúng, kể cả trường hợp biên (0 kênh còn lại) |

**Chưa test (out of session, cần vibe-test tiếp):** TC-PROMO-030, 031(deprecated), 034(deprecated — xác nhận gián tiếp qua 033 rằng không còn dialog lỗi trùng chu kỳ), 035(deprecated), 036, 037(chỉ test 1 dòng, chưa test max 5), 038, 040~045 (rich text mô tả, Hủy, lỗi hệ thống), 047~051 (lưu sửa đơn thật, hủy có cảnh báo, conflict update, chỉnh sửa nhiều thật), 053 (unique BR-06 trực tiếp — thử tạo trùng cặp gói+kênh đã tồn tại), 055~057 (2-tab giữ data, Tab "SKU" placeholder).

## Findings quan trọng (cần BA/Dev xác nhận)

1. **Tên tab "Cấu hình nội dung ưu đãi"** thực tế trên UI là **"SKU Main"** / **"SKU Require&Extra"** (tab 2 disabled/grayed) — KHÔNG khớp với MEMORY đã chốt 2026-07-07 ("2 tab = 'Gói bán' + 'SKU'"). Cần đối chiếu lại: có phải BA/Dev đã đổi tên tab sau ngày chốt, hay MEMORY cần update theo UI thật.
2. **TC-PROMO-018**: text thông báo no-result thực tế "Không tìm thấy kết quả" thiếu từ "phù hợp" so với TC hiện tại.
3. **TC-PROMO-008**: field lọc cascade thực tế tên "Nhóm dịch vụ", TC/URD gọi là "SKU" — khả năng nhầm lẫn thuật ngữ giữa các phiên bản tài liệu.
4. **TC-PROMO-029**: Form Tạo mới/Chỉnh sửa không hiển thị rõ danh sách SKU sẽ áp dụng (chỉ hiện placeholder "Gói") — logic backend đúng (verified qua list sau khi lưu) nhưng trải nghiệm nhập liệu thiếu minh bạch, khuyến nghị dev hiển thị chip SKU ngay trong form.

## Locator Coverage

| Pages visited | Elements captured (MCP-verified) | Not found |
|--------------|------------------------------------|-----------|
| Login, Dashboard, Danh sách Ưu đãi gói bán, Tạo mới, Chỉnh sửa đơn, Chỉnh sửa nhiều | ~45 | 0 |

→ Xem `vibe-locators.md` (run này) + `vibe-locators-latest.md` (merged).

## Recommendation

- **Tiếp tục vibe-test PROMO** để phủ hết ~24 TC còn lại (đặc biệt TC-047~053, 055~057 — luồng lưu/sửa/hủy thật + unique constraint + 2-tab).
- **Regenerate/update MEMORY**: RISK-PROMO-01 RESOLVED, cập nhật §8 Pipeline Status.
- **Xác nhận với BA/Dev** 3 finding ở trên trước khi review-tc lại.
- **Cân nhắc dọn dữ liệu test** (combo giga 2 / tongdaiwifi) trên STG nếu cần môi trường sạch cho review tiếp theo.
