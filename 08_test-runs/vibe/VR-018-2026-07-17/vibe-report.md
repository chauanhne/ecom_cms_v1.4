> **⚠️ Addendum (2026-07-17, cùng ngày):** BA đã chốt cả 3 bug P2/P3 còn tồn đọng bên dưới (BUG-005/009/013) là **Closed — Not a Bug / Won't Fix (By Design)**, không cần Dev sửa. Đánh giá GO/NO-GO ở cuối báo cáo này (🟡 GO có điều kiện) nay được nâng cấp thành **🟢 GO không điều kiện** — xem chi tiết trong `CLAUDE.md` mục cập nhật 2026-07-17(2) và từng file `05_bug-reports/BUG-005/009/013-*.md`. Nội dung gốc bên dưới giữ nguyên làm hồ sơ lịch sử tại thời điểm test.

# Vibe Test Report — VR-018 — v1.3 — 2026-07-17

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/content/sales-package/promotion-content (STG, admin Product Hub)
> Scope: Recheck theo yêu cầu user cho chức năng **"Danh sách nội dung ưu đãi gói bán"** (Danh sách / Tạo mới / Chỉnh sửa 1 / Chỉnh sửa nhiều), module PROMO — **KHÔNG phải full re-run 53 TC** (đã cover đủ qua VR-005~VR-017), mà là **regression check có mục tiêu** trên toàn bộ bug đã từng phát hiện + happy-path CRUD, để trả lời câu hỏi GO/NO-GO cho production.
> Ràng buộc: chỉ tạo/chỉnh sửa data MỚI (record id=74, id=75, prefix "VR018") — không đụng 55+ record cũ của team khác.

## Summary

| Result | Count |
|--------|-------|
| ✅ PASS | 6 checks (Tạo mới ×2, Chỉnh sửa 1 + XSS/Cycles regression, Chỉnh sửa nhiều, cột Loại gói, sanity nút Tìm kiếm) |
| ❌ FAIL (bug tái hiện) | 2 checks (BUG-005 Gói tính cước default, BUG-013 Enter không lọc) |
| 🚫 BLOCKED | 0 |

Console log: **0 error/warning** trong toàn bộ session.

## Bug Regression Matrix (đối chiếu với bug-index hiện có)

| Bug ID | Mô tả ngắn | Priority | Trạng thái trước VR-018 | Kết quả VR-018 | Trạng thái mới |
|--------|-----------|----------|--------------------------|-----------------|-----------------|
| BUG-001 | XSS/HTML injection Tag line → record hỏng vĩnh viễn | P1 Critical | Fixed (VR-014) | ✅ Retest PASS — payload nhập lại vào record MỚI (id=74), lưu OK, record load lại bình thường, HTML source đã escape đúng (`&lt;/script&gt;...`), 0 console error | **Vẫn Fixed — confirmed lần 2** |
| BUG-003 | Sửa 1 field → Cycles bị xóa sạch (silent data loss) | P1 Critical | Fixed (VR-014) | ✅ Retest PASS — sửa chỉ Tag line trên record #74, Gói tính cước/Chu kỳ/Nội dung ưu đãi vẫn nguyên | **Vẫn Fixed — confirmed lần 2** |
| BUG-004 | Danh sách thiếu cột "Loại gói" | P3 Minor | Fixed (VR-014) | ✅ Cột hiển thị đầy đủ | **Vẫn Fixed** |
| BUG-005 | Gói tính cước mặc định RỖNG (không phải "Trả trước" như SC-PROMO-032 kỳ vọng) | P3 Minor | Open (VR-014) | ❌ Tái hiện y hệt — verify pristine state trên form Tạo mới record mới, option `selected` là rỗng | **Vẫn Open — chưa fix** |
| BUG-009 | Chu kỳ trùng không bị ẩn real-time trong dropdown (nhưng server chặn đúng trước khi lưu) | P3 Minor | Open (VR-015) | *(không rocheck trực tiếp trong VR-018 — ngoài phạm vi các luồng đã test)* | **Không đổi — vẫn Open theo VR-015** |
| BUG-013 | Enter chỉ hoạt động ở ô "Lọc theo gói bán", không hoạt động ở 4 filter dropdown còn lại | P2 Major | Open (VR-017) | ❌ Tái hiện y hệt — chọn filter Loại gói, nhấn Enter không lọc (vẫn tổng 57), trong khi bấm nút "Tìm kiếm" lọc đúng | **Vẫn Open — chưa fix** |

## CRUD Flow Coverage (data mới, id=74 và id=75)

| Flow | Kết quả | Ghi chú |
|------|---------|---------|
| Danh sách — hiển thị, cột, sort theo Thời gian cập nhật | ✅ PASS | |
| Tạo mới — happy path | ✅ PASS ×2 | record id=74, id=75 |
| Chỉnh sửa 1 bản ghi | ✅ PASS | record id=74, sửa 2 lần (XSS payload retest + verify) |
| Chỉnh sửa nhiều (bulk edit, 2 gói cùng Loại gói) | ✅ PASS | Đúng thiết kế: màn CLEAR hoàn toàn (không load lại data cũ), Lưu ghi đè đồng thời cả 2 record, sort đúng lên đầu |
| Filter — nút "Tìm kiếm" | ✅ PASS | Lọc đúng 57→2 |
| Filter — phím Enter | ❌ FAIL | BUG-013, chỉ 1/5 field hoạt động |

## Locator Coverage

| Pages visited | Elements captured | Verified ✅ |
|---------------|---------------------|--------------|
| 3 (Danh sách, Tạo mới, Chỉnh sửa 1, Chỉnh sửa nhiều — 4 thực tế) | ~25 | ~25 (100%) |

Chi tiết: `vibe-locators.md`. Không có locator NOT FOUND trong run này (không có màn hình/luồng nào bị chặn kỹ thuật).

## Vấn đề chưa có tính năng (không phải bug, nhưng ảnh hưởng vận hành)

- **Không có chức năng Xóa bản ghi** trên UI — đã ghi nhận từ VR-007. Vẫn đúng ở VR-018 (không thấy nút xóa nào trong danh sách hay chi tiết). Hệ quả: mọi record test (kể cả các record lỗi do BUG-001 trước khi fix) tồn tại vĩnh viễn trên STG, danh sách production sẽ tích lũy rác nếu không có công cụ dọn dẹp (DB trực tiếp).

---

## Tổng hợp bug tồn đọng của chức năng PROMO (tính đến 2026-07-17)

| Bug ID | Priority | Status | Tóm tắt |
|--------|----------|--------|---------|
| BUG-005 | P3 Minor | **Open** | Gói tính cước mặc định rỗng thay vì "Trả trước" — mâu thuẫn 2 câu trả lời QC cùng ngày 2026-07-07 (C-PROMO-011 "optional/rỗng" vs C-PROMO-016 "default luôn Trả trước") chưa từng được đối chiếu chéo. **Cần BA/QC chốt lại 1 trong 2 rule.** |
| BUG-009 | P3 Minor | **Open** | Dropdown Chu kỳ không ẩn real-time khi trùng, nhưng server đã chặn đúng trước khi lưu → không mất dữ liệu, chỉ là UX chưa mượt. |
| BUG-013 | P2 Major | **Open** | Enter chỉ hoạt động ở ô tìm theo tên gói bán (free-text), không hoạt động ở 4 filter dropdown/multi-select còn lại (Loại gói, Loại sản phẩm, Dịch vụ, Nhóm dịch vụ) — vi phạm kỳ vọng UX chuẩn "Enter = submit search" ở toàn bộ form filter. |

**Đã Fixed và confirmed ổn định qua 2 lần retest (VR-014 → VR-018):**
- BUG-001 (P1 Critical — XSS/record corruption)
- BUG-003 (P1 Critical — silent data loss khi sửa)
- BUG-004 (P3 Minor — thiếu cột Loại gói)

**Đã Retracted (không phải bug thật):** BUG-002 (field optional bị hiểu nhầm bắt buộc).

## Đánh giá tổng quan — có đủ điều kiện lên Production không?

**🟡 GO có điều kiện.**

Lý do GO:
- Cả 2 bug **P1 Critical** (mất dữ liệu vĩnh viễn qua XSS, mất dữ liệu âm thầm khi sửa) đã được fix và **confirmed ổn định qua 2 lần retest độc lập** (VR-014 và VR-018 hôm nay, cách nhau 2 ngày, trên cả data cũ lẫn data mới) — đây là 2 rủi ro nghiêm trọng nhất đã được loại bỏ.
- Toàn bộ luồng CRUD cốt lõi (Danh sách/Tạo mới/Sửa 1/Sửa nhiều) hoạt động đúng thiết kế trên data thật, không phát hiện lỗi mới, 0 console error.
- 3 bug còn tồn đọng đều **P2/P3, không gây mất dữ liệu, không chặn nghiệp vụ chính** — người dùng vẫn hoàn thành được tác vụ bằng cách bấm nút "Tìm kiếm" thay vì Enter, hoặc chọn tay "Trả trước" thay vì để mặc định.

Điều kiện đi kèm:
1. **BUG-013 (P2)** nên fix trước hoặc ngay sau khi lên production (không blocking nhưng là bug UX rõ ràng, dễ bị người dùng report lại).
2. **BUG-005 (P3)** cần BA/QC chốt lại rule đúng (rỗng hay "Trả trước") trước khi coi là closed — hiện tại là gap giữa 2 quyết định nghiệp vụ mâu thuẫn nhau, rủi ro thấp nhưng nên làm rõ để tránh nhầm lẫn về sau.
3. Cân nhắc bổ sung **chức năng Xóa bản ghi** vào backlog gần nhất — hiện không có cách dọn dữ liệu test/rác nào ngoài can thiệp DB trực tiếp.
4. Tiếp tục theo dõi rủi ro "nhiều tester dùng chung 1 session STG" (đã từng gây nhiễu kết quả ở VR-010) khi có nhiều team cùng test song song trước ngày release.

## Đính kèm
- `screenshots/01_BUG005_recheck_goi-tinh-cuoc_pristine_empty.png`
- `screenshots/02_create_happypath_before_save.png`
- `screenshots/03_edit_xss_payload_before_save.png`
- `screenshots/04_BUG001_BUG003_retest_record_intact_no_corruption.png`
- `screenshots/05_bulk_edit_before_save.png`
- `screenshots/06_BUG013_recheck_enter_not_filtering.png`
- `screenshots/07_search_button_works_2_records_filtered.png`
- `vibe-log.md`, `vibe-locators.md`, `mcp-session-log.md`
