---
bug_id: BUG-013
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P2
severity: Major
components: [PROMO, admin Product Hub, Danh sách]
affects_versions: [v1.3]
labels: [tc-promo-009, sc-promo-009, run-vr-017, filter, enter-key, external-ticket-TC_04]
environment: "http://ecp-stag.fpt.net/content/sales-package/promotion-content (STG)"
status: Closed (Won't Fix — By Design, system-wide, BA chốt 2026-07-17)
attachments: [08_test-runs/vibe/VR-017-2026-07-15/screenshots/02_before_enter_loaigoi_AP_selected.png, 08_test-runs/vibe/VR-017-2026-07-15/screenshots/04_before_enter_blurred_desktop.png, 08_test-runs/vibe/VR-017-2026-07-15/screenshots/05_after_enter_blurred_still_53_BUG_CONFIRMED.png, 08_test-runs/vibe/VR-017-2026-07-15/screenshots/06_click_button_works_7_records.png]
last_synced:
---

# BUG-013 — Nhấn Enter KHÔNG kích hoạt tìm kiếm ở màn Danh sách PROMO, trừ ô "Lọc theo gói bán"

| Field | Value |
|-------|-------|
| Bug ID | BUG-013 |
| Version | v1.3 |
| Severity / Priority | Major / P2 |
| Module | PROMO (Quản lý nội dung ưu đãi gói bán — admin Product Hub) — màn Danh sách |
| Status | **Closed (Won't Fix — By Design, system-wide)** — BA đồng ý giữ nguyên hành vi hiện tại cho toàn hệ thống, không riêng PROMO (2026-07-17) |
| Traceability | TC-PROMO-009 (SC-PROMO-009, REQ-PROMO §1) — **kết quả VR-015 trước đó (PASS) đã bị sửa lại thành FAIL sau recheck này** |
| Environment | http://ecp-stag.fpt.net/content/sales-package/promotion-content (STG), account Test003@fpt.com |
| Phát hiện qua | User cung cấp 1 bug ticket ngoài hệ thống ("TC_04 - QL_Nội dung Ưu đãi gói - Tạo mới/Chỉnh sửa") yêu cầu recheck — `/vibe-test` recheck (VR-017, 2026-07-15) xác nhận đúng 1 phần của ticket đó |

## Tóm tắt (Summary)
Theo URD: "người quản trị chọn thêm các bộ lọc Loại sản phẩm, Dịch vụ/Thiết bị, SKU → Người dùng click nút Tìm kiếm **hoặc nhấn Enter** hệ thống lọc kết hợp các điều kiện." Thực tế, phím Enter **chỉ hoạt động khi con trỏ đang ở trong ô "Lọc theo gói bán"** (free-text search) — với MỌI trường lọc dạng dropdown/multi-select khác (**Loại gói, Loại sản phẩm, Dịch vụ/Thiết bị, Nhóm dịch vụ/SKU**), dù đã chọn xong giá trị và bấm Enter (dù đã click ra vùng trung lập trước hay bấm Enter ngay trong chính ô đó), hệ thống **KHÔNG kích hoạt tìm kiếm** — bảng dữ liệu giữ nguyên không lọc. Chỉ bấm nút "Tìm kiếm" mới hoạt động đúng ở mọi trường hợp.

Ngoài ra, nhấn Enter khi con trỏ đang ở trong ô multi-select "Chọn nhóm dịch vụ" (rỗng, dropdown gợi ý đang mở) gây tác dụng phụ ngoài ý muốn: **tự động chọn nhầm option đầu tiên đang highlight** trong danh sách gợi ý, thay vì submit tìm kiếm hay không làm gì cả.

## Các bước tái hiện (Steps to Reproduce)
1. Đăng nhập `http://ecp-stag.fpt.net/` → Quản lý nội dung > Ưu đãi gói bán.
2. Mở dropdown "Loại gói" → chọn 1 giá trị bất kỳ (vd "AP"). Dropdown đóng, chip hiển thị đúng. Bảng KHÔNG tự lọc (đúng — không phải bug, đây là behavior đúng theo URD "chỉ lọc khi bấm Tìm kiếm hoặc Enter").
3. Click ra 1 vùng trung lập trên trang (vd heading "Danh sách nội dung ưu đãi gói bán") để đảm bảo không còn field nào giữ focus.
4. Nhấn phím **Enter**.
5. Quan sát: bảng **KHÔNG lọc** — vẫn hiển thị toàn bộ (46-53 bản ghi tuỳ thời điểm), không phải 7 bản ghi (kết quả đúng khi lọc Loại gói=AP).
6. (Sanity check) Bấm nút "Tìm kiếm" → bảng lọc đúng còn 7 bản ghi — xác nhận logic filter/API hoạt động bình thường, chỉ riêng cơ chế lắng nghe Enter bị thiếu ở bước 4.
7. Lặp lại bước 2-5 nhưng thay "Loại gói" bằng "Loại sản phẩm", "Dịch vụ/Thiết bị" (multi-select), "Nhóm dịch vụ/SKU" (multi-select) — kết quả giống hệt, Enter không có tác dụng ở cả 3 trường này.
8. Riêng với ô "Chọn nhóm dịch vụ": click vào ô (dropdown gợi ý tự mở), nhấn Enter ngay khi ô đang rỗng/focus → dropdown tự chọn nhầm 1 option đầu tiên đang highlight (vd "Basic"), tạo ra 1 chip lọc ngoài ý muốn của người dùng.
9. Đối chứng: click vào ô "Lọc theo gói bán" (free-text), gõ hoặc để trống, nhấn Enter → **hoạt động đúng**, kết quả giống hệt bấm nút "Tìm kiếm".

## Kết quả mong đợi (Expected Result, theo URD)
Sau khi chọn bất kỳ tổ hợp bộ lọc nào (Gói bán/Loại gói/Loại sản phẩm/Dịch vụ-Thiết bị/Nhóm dịch vụ), nhấn phím Enter (bất kể đang ở trường nào, hoặc đã click ra ngoài) phải kích hoạt tìm kiếm **tương đương hệt** với bấm nút "Tìm kiếm".

## Kết quả thực tế (Actual Result)
Enter chỉ hoạt động đúng khi thao tác cuối cùng của người dùng là gõ/focus vào ô "Lọc theo gói bán". Với 4 trường lọc còn lại, Enter hoàn toàn không có tác dụng submit search (và ở riêng multi-select có thể gây chọn nhầm option).

## ⚠️ Ghi chú quan trọng — tự sửa lại 1 kết quả test trước đó
TC-PROMO-009 đã được đánh giá **PASS** ở VR-015 (2026-07-15) do khi đó Enter được nhấn tại đúng ô "Lọc theo gói bán" (không đại diện đúng hành vi người dùng thật theo đúng trình tự bước của TC — lẽ ra phải nhấn Enter ngay tại trường SKU vừa chọn xong ở bước cuối). Recheck lần này (VR-017) dùng đúng kịch bản thực tế hơn và phát hiện ra bug. **`v1.3/MEMORY.md` — Vibe Status của SC-PROMO-009 đã được sửa lại từ ✅ PASS → ❌ FAIL.**

## ✅ Resolution — BA chốt 2026-07-17
BA xác nhận: đây là hành vi **nhất quán trên toàn hệ thống** — các màn hình/chức năng admin khác cũng chỉ hỗ trợ Enter ở ô free-text search, không hỗ trợ Enter ở dropdown/multi-select filter. **Đồng ý giữ nguyên hiện trạng** (Won't Fix), không coi đây là defect riêng của PROMO cần Dev sửa.

Ngoại lệ vẫn đáng lưu ý (không phải lý do reopen, chỉ là note kỹ thuật): hành vi phụ ở bước 8 (Enter tại multi-select rỗng vô tình chọn nhầm option đầu tiên đang highlight) — vẫn tồn tại, nhưng nằm trong phạm vi "hành vi hệ thống hiện tại" mà BA đã chấp nhận chung, không tách riêng ra fix.

**Hệ quả cần đồng bộ (follow-up, không phải bug):**
1. `02_analyze-requirements/v1.3/MEMORY.md` — cập nhật SC-PROMO-009 Expected Result: bỏ kỳ vọng "Enter ở bất kỳ trường nào cũng submit search", thay bằng "Enter chỉ submit search khi ở ô 'Lọc theo gói bán'; các trường dropdown/multi-select khác cần bấm nút 'Tìm kiếm'" — khớp hành vi chuẩn toàn hệ thống.
2. TC-PROMO-009: sync lại Expected Result theo trên, giữ nguyên ✅ PASS (không phải FAIL) sau khi đổi kỳ vọng — hành vi thực tế không đổi, chỉ đổi baseline đúng.
3. ~~Đề xuất fix Dev~~ không còn áp dụng — đã chốt Won't Fix.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-017-2026-07-15/screenshots/02_before_enter_loaigoi_AP_selected.png`
- [x] Screenshot: `08_test-runs/vibe/VR-017-2026-07-15/screenshots/04_before_enter_blurred_desktop.png`
- [x] Screenshot: `08_test-runs/vibe/VR-017-2026-07-15/screenshots/05_after_enter_blurred_still_53_BUG_CONFIRMED.png` (bằng chứng chính — bảng vẫn 53/53, chưa lọc, sau khi nhấn Enter)
- [x] Screenshot: `08_test-runs/vibe/VR-017-2026-07-15/screenshots/06_click_button_works_7_records.png` (sanity check — nút Tìm kiếm hoạt động đúng, 7/7)

## Ghi chú (Notes)
- Đây là recheck theo yêu cầu user cho 1 bug ticket ngoài hệ thống ("TC_04"), mô tả gồm 2 claim: (1) "filter khi chưa click tìm kiếm" — **KHÔNG tái hiện được** trên build hiện tại (test đủ cả 5 loại trường lọc, không trường nào tự động lọc trước khi bấm Tìm kiếm/Enter — đây là hành vi ĐÚNG, không phải bug); (2) "không hỗ trợ tìm kiếm khi nhấn Enter" — **CONFIRMED**, chính là bug này.
- Chỉ test trên viewport Desktop theo yêu cầu user ("recheck bug chỉ recheck logic được, không cần check mobile/tablet") — đây là bug logic JS phía admin, không phụ thuộc kích thước màn hình.
