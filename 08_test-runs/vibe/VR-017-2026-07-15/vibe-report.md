# Vibe Test Report — VR-017 — v1.3 — 2026-07-15

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/content/sales-package/promotion-content (STG)
> Scope: **Recheck theo yêu cầu user** cho bug ticket ngoài hệ thống "TC_04 - QL_Nội dung Ưu đãi gói - Tạo mới/Chỉnh sửa: filter data khi chưa click tìm kiếm, không hỗ trợ tìm kiếm khi nhấn enter". Bug ticket này gồm 2 claim riêng biệt, đã tách và test độc lập từng phần.

## Verdict tổng quan

| Claim trong bug ticket | Verdict | Ghi chú |
|--------------------------|---------|---------|
| (1) "Thực hiện filter khi chưa click tìm kiếm chưa nhấn enter" (auto-filter khi chọn 1 trường bất kỳ) | ❌ **KHÔNG tái hiện được** | Test trên cả 5 loại trường lọc (Gói bán/Loại gói/Loại sản phẩm/Dịch vụ-Thiết bị/Nhóm dịch vụ) — không trường nào tự động lọc bảng trước khi bấm "Tìm kiếm". Có thể bug này đã được fix trước đó, hoặc mô tả gốc không khớp build hiện tại trên STG. |
| (2) "Không hỗ trợ tìm kiếm khi nhấn Enter" | ✅ **CONFIRMED — bug thật, đã log BUG-013** | Enter chỉ hoạt động khi con trỏ đang ở ô "Lọc theo gói bán" (free-text search). Với MỌI trường lọc dạng dropdown/multi-select khác (Loại gói, Loại sản phẩm, Dịch vụ/Thiết bị, Nhóm dịch vụ/SKU) — dù đã chọn giá trị xong — nhấn Enter (kể cả khi đã blur/click ra ngoài trước) **KHÔNG kích hoạt tìm kiếm**, bảng giữ nguyên không lọc. Chỉ bấm nút "Tìm kiếm" mới hoạt động đúng. |

## ⚠️ Tự sửa lại kết quả trước đó (self-correction)

Trong VR-015 (`/vibe-test --module PROMO --all`, 2026-07-15), TC-PROMO-009 ("Lọc kết hợp AND giữa bộ lọc + OR trong cùng bộ lọc + Enter") đã bị đánh giá **PASS** dựa trên việc nhấn Enter tại ô "Lọc theo gói bán" (rỗng) sau khi đã chọn các bộ lọc khác. Cách test đó **không đại diện đúng hành vi người dùng thật**: theo đúng kịch bản TC-009 (chọn Loại gói → Loại sản phẩm → Dịch vụ/Thiết bị → SKU, RỒI nhấn Enter), con trỏ tại thời điểm nhấn Enter tự nhiên sẽ đang ở trường **cuối cùng vừa tương tác** (Nhóm dịch vụ/SKU) — không phải quay lại ô "Lọc theo gói bán". Recheck lần này xác nhận: nhấn Enter tại trường SKU **KHÔNG hoạt động** (thậm chí có thể vô tình chọn nhầm 1 option trong dropdown thay vì submit search).

→ **TC-PROMO-009 cần đổi từ ✅ PASS sang ❌ FAIL** trong `v1.3/MEMORY.md`. Đã cập nhật.

## Các bước tái hiện (đã verify, phần Enter — BUG-013)

1. Đăng nhập `http://ecp-stag.fpt.net/` → Quản lý nội dung > Ưu đãi gói bán.
2. Mở dropdown "Loại gói" → chọn "AP". Dropdown đóng lại, chip "AP" hiển thị. Bảng KHÔNG tự lọc (vẫn "1-20 trên tổng 53") — xác nhận claim (1) không đúng.
3. Click vào 1 vùng trung lập (vd heading "Danh sách nội dung ưu đãi gói bán") để chắc chắn không còn field nào giữ focus.
4. Nhấn phím **Enter** (không click bất kỳ input nào trước đó).
5. Quan sát bảng: **vẫn "1-20 trên tổng 53"** — Enter không có tác dụng gì.
6. Bấm nút "Tìm kiếm" (sanity check) → bảng lọc đúng còn "1-7 trên tổng 7" — xác nhận logic filter bản thân hoạt động tốt, chỉ riêng cơ chế Enter bị thiếu.
7. Test thêm: click vào ô "Chọn nhóm dịch vụ" (rỗng) rồi nhấn Enter trực tiếp tại đó → KHÔNG submit search, mà vô tình **chọn nhầm option đầu tiên đang highlight** trong dropdown gợi ý (chip lạ xuất hiện) — hành vi càng khẳng định Enter không được bind đúng cho các trường multi-select này.
8. Đối chứng: nhấn Enter tại ô "Lọc theo gói bán" (free-text, không phải dropdown) → **hoạt động đúng**, kết quả giống hệt bấm "Tìm kiếm" (đã verify ở VR-015 TC-PROMO-009 và re-confirm gián tiếp lần này).

## Kết luận
- Bug ticket "TC_04" mô tả đúng **1 nửa** vấn đề thật: Enter không hoạt động nhất quán trên toàn bộ các trường lọc như URD mô tả — chỉ hoạt động ở đúng 1 trường (Lọc theo gói bán). Phần "auto-filter khi chưa click" không tái hiện được trên build hiện tại.
- Đã log **BUG-013** cho phần được xác nhận, kèm bằng chứng screenshot chi tiết từng bước.
- Đã tự sửa lại verdict sai của TC-PROMO-009 (VR-015) — bài học: khi test hành vi "nhấn Enter sau khi thao tác nhiều trường", phải nhấn Enter tại ĐÚNG trường cuối cùng người dùng thật sẽ đang thao tác, không phải trường thuận tiện nhất để test PASS.

## Đính kèm
- `screenshots/02_before_enter_loaigoi_AP_selected.png` — trước khi nhấn Enter, chip AP đã chọn, bảng chưa lọc.
- `screenshots/04_before_enter_blurred_desktop.png` — đã blur focus, chuẩn bị nhấn Enter.
- `screenshots/05_after_enter_blurred_still_53_BUG_CONFIRMED.png` — sau khi nhấn Enter, bảng VẪN chưa lọc (53 total) — bằng chứng chính.
- `screenshots/06_click_button_works_7_records.png` — bấm nút Tìm kiếm thì lọc đúng (7 total) — sanity check logic filter OK.
