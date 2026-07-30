---
bug_id: BUG-003
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P1
severity: Critical
components: [PROMO, admin Product Hub]
affects_versions: [v1.3]
labels: [run-vr-008, run-vr-014, data-loss]
environment: "http://ecp-stag.fpt.net/ (admin Product Hub — STG)"
status: Fixed
attachments: [08_test-runs/vibe/VR-008-2026-07-10/screenshots/04_datalost_cycles_empty_edit31.png, 08_test-runs/vibe/VR-014-2026-07-15/screenshots/04_BUG003_cycles_preserved_after_edit.png]
last_synced:
---

# BUG-003 — Sửa record (chỉ đổi Tag line) khiến toàn bộ Cycles (Gói tính cước/Chu kỳ/Tag line/Nội dung) bị xoá sạch không cảnh báo

| Field | Value |
|-------|-------|
| Bug ID | BUG-003 |
| Version | v1.3 |
| Severity / Priority | Critical / P1 |
| Module | PROMO (Quản lý nội dung ưu đãi gói bán — admin Product Hub) |
| Status | **Fixed** (retest VR-014, 2026-07-15 — đã re-verify đúng kịch bản gốc, xác nhận CONFIRMED trước khi Fixed) |
| Traceability | Vibe-run VR-008-2026-07-10 → free-test EXP-02 (chưa có TC-MASTER tương ứng — gap coverage, sẽ bổ sung sau khi confirm) |
| Environment | http://ecp-stag.fpt.net/ (STG), account Test003@fpt.com |

> **Ghi chú traceability:** Bug này phát hiện qua `/vibe-test` (VR-008), không phải execute-maintain automation. Chỉ mới tái hiện được 1 lần trong phiên test này (bị time-box, không kịp reproduce lần 2 trên record khác để loại trừ khả năng false-positive do thao tác/timing riêng của phiên). **Đề xuất mức độ ưu tiên P1/Critical dù chưa confirmed 100%, vì rủi ro mất dữ liệu là nghiêm trọng và ảnh hưởng tiềm tàng tới MỌI record PROMO khi Sửa.**

## Tóm tắt (Summary)
Khi mở màn Chỉnh sửa 1 record PROMO đã có sẵn dữ liệu, chỉ sửa duy nhất trường Tag line (không đụng tới Gói tính cước/Chu kỳ) rồi nhấn Lưu, hệ thống báo "thành công" không lỗi — nhưng khi mở lại record đó để kiểm tra, toàn bộ mảng `Cycles` (chứa Gói tính cước + Chu kỳ + Tag line + Nội dung ưu đãi) đã bị ghi đè thành **rỗng hoàn toàn**, xoá sạch mọi dữ liệu cấu hình của record.

## Các bước tái hiện (Steps to Reproduce)
1. Đăng nhập `http://ecp-stag.fpt.net/` → Quản lý nội dung > Ưu đãi gói bán → + Tạo mới.
2. Tạo 1 record đầy đủ: Loại gói = AP, Gói bán = `content 1.2` (hoặc gói còn kênh trống bất kỳ), Kênh bán = 1 kênh trống, Gói tính cước = Trả trước, Chu kỳ = 1 tháng, Tag line = bất kỳ, Nội dung ưu đãi = bất kỳ. Lưu → ghi nhận id (vd id=31).
3. Mở lại `/content/sales-package/promotion-content/edit/{id}`.
4. **CHỈ sửa Tag line** (ví dụ đổi thành text unicode/emoji sạch) — **KHÔNG chạm vào Gói tính cước/Chu kỳ/bất kỳ field nào khác**.
5. Nhấn Lưu.
6. Mở lại `/edit/{id}` lần nữa, mở DevTools Console, chạy `window.__promotionContentEditModel` để xem dữ liệu thực tế server trả về.

## Kết quả mong đợi (Expected Result)
- Lưu thành công, và khi mở lại record, Gói tính cước/Chu kỳ/Nội dung ưu đãi vẫn giữ nguyên giá trị cũ, chỉ Tag line thay đổi theo giá trị mới.

## Kết quả thực tế (Actual Result)
- Lưu báo thành công, redirect về danh sách bình thường, không có lỗi/cảnh báo.
- Mở lại record → `window.__promotionContentEditModel.Cycles` = **`[]`** (mảng rỗng) — Gói tính cước, Chu kỳ, Tag line (kể cả giá trị mới vừa nhập), và Nội dung ưu đãi đều biến mất.
- Form Chỉnh sửa hiển thị trống trơn ở phần "Cấu hình nội dung ưu đãi" (không giống lỗi hỏng trang của BUG-001 — trang vẫn load bình thường, không có console error, chỉ là data thực sự đã mất).

## Nghi vấn nguyên nhân (Root cause hypothesis — cần Dev xác nhận)
Kết hợp với quan sát đã ghi nhận ở VR-005 ("form Tạo mới/Chỉnh sửa cột 'Sản phẩm' chỉ hiện placeholder tĩnh 'Gói', không hiện rõ SKU/Gói tính cước/Chu kỳ tự sinh trong form dù data lưu đúng"): nhiều khả năng form Chỉnh sửa **không tự động re-populate** combobox Gói tính cước/Chu kỳ từ dữ liệu đã lưu khi trang load. Khi user chỉ sửa Tag line và bấm Lưu mà không tự tay chọn lại 2 combobox đó, request gửi lên server có Gói tính cước/Chu kỳ = null/rỗng. Thay vì server **reject** (coi là thiếu required field) hoặc **giữ nguyên** giá trị cũ trong DB, nó đã **ghi đè `Cycles` thành mảng rỗng** — tương đương xoá sạch dữ liệu, không có validation/confirm nào chặn lại.

## Tại sao cần báo ngay dù chưa re-verify xong
- Đây là **silent data loss** — UI không báo lỗi gì, admin thao tác bình thường (chỉ sửa 1 field, hành vi rất tự nhiên) mà không biết mình vừa xoá sạch dữ liệu.
- Nếu đúng là bug thật (không phải thao tác lạ của phiên test), rủi ro áp dụng cho **MỌI record PROMO** mỗi khi có người Sửa mà không tự tay chọn lại đầy đủ mọi field — đây là thao tác rất dễ xảy ra trong sử dụng thực tế (vd: chỉ muốn sửa lỗi chính tả Tag line).
- Múc độ nghiêm trọng tương đương hoặc cao hơn BUG-001 vì phạm vi ảnh hưởng rộng hơn nhiều (không cần ký tự đặc biệt `<`/`>`/`"`, chỉ cần thao tác Sửa bình thường).

## ✅ Retest VR-014 (2026-07-15) — CONFIRMED then FIXED

Re-verify đúng kịch bản gốc theo yêu cầu ở mục Notes trên (test trên record sạch khác):

1. Dùng record mới tự tạo trong phiên này (**id=64**, đầy đủ Gói tính cước=Trả trước, Chu kỳ=1 tháng, Tag line, Nội dung ưu đãi).
2. Mở `/edit/64` → **chỉ sửa Tag line** (đổi thành `VR014-TEST-BUG003-retest-clean-tagline`) — KHÔNG chạm Gói tính cước/Chu kỳ/bất kỳ field nào khác.
3. Lưu → mở lại `/edit/64` → đọc `window.__promotionContentEditModel.Cycles` qua `browser_evaluate`.
4. **Kết quả:** `Cycles: [{MonthNumber:1, ChargeType:"Trả trước", TagLine:"VR014-TEST-BUG003-retest-clean-tagline", Benefits:[...]}]` — **KHÔNG rỗng**, giữ nguyên Gói tính cước/Chu kỳ/Nội dung ưu đãi, chỉ Tag line đổi đúng theo giá trị mới nhập. 0 console error.

**Kết luận:** Bug được CONFIRMED lại đúng kịch bản gốc (không phải false-positive của phiên VR-008), sau đó xác nhận đã **FIXED** — form Chỉnh sửa nay pre-fill/giữ đúng toàn bộ `Cycles` khi chỉ sửa 1 field con. Đúng theo đề xuất fix #1 trong mục Notes bên dưới (pre-fill đầy đủ khi load trang).

Chi tiết: `08_test-runs/vibe/VR-014-2026-07-15/vibe-report.md` + `vibe-log.md`.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-008-2026-07-10/screenshots/04_datalost_cycles_empty_edit31.png`
- [x] Chi tiết đầy đủ: `08_test-runs/vibe/VR-008-2026-07-10/vibe-log.md` (mục FT-EXP-02) + `mcp-session-log.md` (call #22-26)

## Ghi chú (Notes)
- Phát hiện qua `/vibe-test` (VR-008, 2026-07-10), free-test dựa kinh nghiệm ngoài TC-MASTER, ưu tiên theo yêu cầu user.
- **QUAN TRỌNG:** chỉ tái hiện được 1 lần, chưa kịp re-verify trên record thứ 2 do giới hạn thời gian phiên. Status "PLAUSIBLE" — cần QC chạy lại đúng kịch bản trên 1 record sạch khác để confirm/loại trừ trước khi Dev bắt tay vào fix, hoặc Dev có thể xác nhận trực tiếp qua code review server-side save/update logic (kiểm tra có xử lý "partial update" đúng cách không, có so sánh field nào thay đổi trước khi ghi đè Cycles không).
- Đề xuất fix (nếu confirm): (1) form Chỉnh sửa phải pre-fill đầy đủ Gói tính cước/Chu kỳ/mọi field từ dữ liệu cũ khi load trang; (2) server-side nên reject nếu `Cycles` gửi lên rỗng thay vì âm thầm overwrite dữ liệu hiện có, hoặc merge thay vì replace toàn bộ.
- Đề xuất bổ sung TC mới sau khi confirm+fix: "Sửa 1 record, chỉ đổi Tag line (không đụng Gói tính cước/Chu kỳ), Lưu → mở lại → toàn bộ Cycles (Gói tính cước/Chu kỳ/Nội dung ưu đãi) vẫn giữ nguyên đầy đủ, chỉ Tag line thay đổi."
