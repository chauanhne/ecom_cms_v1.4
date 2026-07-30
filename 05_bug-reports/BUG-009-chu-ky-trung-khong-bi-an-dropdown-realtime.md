---
bug_id: BUG-009
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P3
severity: Minor
components: [PROMO, admin Product Hub]
affects_versions: [v1.3]
labels: [tc-promo-033, tc-promo-034, sc-promo-033, run-vr-015]
environment: "http://ecp-stag.fpt.net/ (admin Product Hub — STG)"
status: Closed (Won't Fix — By Design, BA chốt 2026-07-17)
attachments: [08_test-runs/vibe/VR-015-2026-07-15/screenshots/TC-PROMO-033_034_duplicate_cycle_finding.png]
last_synced:
---

# BUG-009 — Chu kỳ vừa chọn ở dòng khác KHÔNG bị ẩn/disable ngay trong dropdown của chu kỳ mới thêm (chỉ được chặn khi bấm Lưu)

| Field | Value |
|-------|-------|
| Bug ID | BUG-009 |
| Version | v1.3 |
| Severity / Priority | Minor / P3 — không mất dữ liệu (server chặn đúng trước khi lưu), nhưng UX gây nhầm lẫn |
| Module | PROMO (Quản lý nội dung ưu đãi gói bán — admin Product Hub) |
| Status | **Closed (Won't Fix — By Design)** — BA đồng ý giữ nguyên hành vi hiện tại (2026-07-17) |
| Traceability | TC-PROMO-033 (SC-PROMO-033, REQ-PROMO-019 — "chu kỳ đã chọn chỉ bị ẩn khỏi dropdown") + TC-PROMO-034 (message cũ đã deprecated theo MASTER-MEMORY 2026-07-07(3)) |
| Environment | http://ecp-stag.fpt.net/ (STG), account Test003@fpt.com |
| Phát hiện qua | `/vibe-test --module PROMO --all` (VR-015, full re-run) khi test TC-PROMO-033/034 trên màn Tạo mới |

## Tóm tắt (Summary)
Theo quyết định BA/QC 2026-07-07(3) (`MASTER-MEMORY.md`), rule đúng cho chu kỳ trùng là: **ẩn/disable option đã chọn khỏi dropdown của chu kỳ khác trong CÙNG sản phẩm**, không còn hiển thị error message "Chu kỳ đã tồn tại...". Thực tế trên STG: khi bấm "Thêm chu kỳ" để thêm dòng thứ 2, dropdown Chu kỳ của dòng MỚI **vẫn hiển thị đầy đủ mọi tháng, kể cả tháng đã chọn ở dòng 1** (không bị ẩn/disable) — cho phép user chọn trùng mà không có cảnh báo gì tại thời điểm chọn. Chỉ khi bấm **Lưu**, server mới trả về lỗi: `"Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."` — một message HOÀN TOÀN MỚI, khác cả message cũ đã deprecated lẫn hành vi "ẩn dropdown" mà BA đã chốt.

**Điểm tích cực:** không có mất dữ liệu / silent bug — server validation chặn đúng trước khi lưu, chỉ là lớp UI chưa đồng bộ với rule đã chốt.

## Các bước tái hiện (Steps to Reproduce)
1. Đăng nhập `http://ecp-stag.fpt.net/` → Quản lý nội dung > Ưu đãi gói bán → + Tạo mới.
2. Chọn Loại gói = Internet, Gói bán = 1 gói còn trống kênh (vd `Combo sky f1`), Kênh bán = 1 kênh trống.
3. Ở dòng chu kỳ đầu tiên: Gói tính cước = Trả trước, Chu kỳ = **1 tháng**.
4. Bấm "Thêm chu kỳ" để thêm dòng thứ 2.
5. Mở dropdown Chu kỳ của dòng 2 (KHÔNG chọn Lưu vội) — quan sát: option "1 tháng" **vẫn hiện đầy đủ, có thể click chọn được**, không có dấu hiệu disabled/ẩn.
6. Chọn "1 tháng" ở dòng 2 (trùng dòng 1) → không có cảnh báo/lỗi nào xuất hiện ngay lúc chọn.
7. Điền Tag line/Nội dung ưu đãi cho cả 2 dòng → bấm **Lưu**.
8. Quan sát dialog lỗi xuất hiện: "Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."
9. Bấm "Thoát!" đóng dialog → mở lại dropdown Chu kỳ của dòng 2 → **lần này "1 tháng" đã hiện disabled** (không còn chọn được), dropdown tự nhảy sang gợi ý "2 tháng".

## Kết quả mong đợi (Expected Result, theo REQ-PROMO-019 đã chốt 2026-07-07(3))
Ngay khi dòng 2 được thêm (bước 4-5), dropdown Chu kỳ của dòng 2 phải **đã ẩn/disable option "1 tháng"** (vì dòng 1 đã dùng) — không cho phép chọn trùng ngay từ đầu, không cần đợi tới bước Lưu mới phát hiện.

## Kết quả thực tế (Actual Result)
- Dropdown Chu kỳ của dòng mới KHÔNG cập nhật real-time theo lựa chọn ở dòng khác — vẫn hiện đủ 36 tháng, cho chọn trùng tự do.
- Việc "ẩn option đã chọn" **chỉ được áp dụng đúng SAU KHI** người dùng thử Lưu và nhận lỗi (tức là sau 1 vòng validate/re-render toàn form) — xác nhận qua bước 9: cùng dropdown đó, disabled xuất hiện đúng sau khi dialog lỗi đóng lại.
- Server-side validation hoạt động đúng (chặn lưu cặp trùng), nhưng dùng message **mới, khác** với cả message cũ (`"Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác."` — đã deprecated) lẫn kỳ vọng ban đầu (silent-hide, không có exception flow nào cả).

## Nghi vấn nguyên nhân (Root cause hypothesis — cần Dev xác nhận)
Logic "ẩn option đã chọn ở dòng khác" nhiều khả năng chỉ chạy ở bước **render lại toàn bộ form** (vd sau khi nhận response lỗi từ server, hoặc khi load trang), không có event listener lắng nghe thay đổi `change` trên các `<select class="js-cycle-period">` anh em để cập nhật lẫn nhau ngay lập tức.

## Đề xuất fix
1. Thêm listener: mỗi khi 1 dropdown Chu kỳ thay đổi giá trị, disable/ẩn giá trị đó ở TẤT CẢ dropdown Chu kỳ khác trong cùng sản phẩm (và ngược lại — bỏ chọn thì trả lại option).
2. Giữ nguyên validation server-side hiện có (đã hoạt động đúng) làm lớp bảo vệ cuối, không cần đổi.
3. Cân nhắc đồng bộ message lỗi hiện tại (`"Cặp (Gói tính cước + Chu kỳ) bị trùng..."`) vào tài liệu/TC-MASTER vì đây có vẻ là message chính thức mới (khác message cũ trong TC-PROMO-034 hiện tại) — QC/BA xác nhận lại text chuẩn.

## ✅ Resolution — BA chốt 2026-07-17
BA **đồng ý giữ nguyên hành vi hiện tại** (validate-on-Save với message `"Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."`, KHÔNG cần ẩn/disable option real-time ngay khi chọn ở dòng khác). Rule "ẩn dropdown real-time" trong REQ-PROMO-019 (chốt 2026-07-07(3)) coi như **KHÔNG triển khai theo đúng nghĩa đen** — hành vi validate-on-save hiện tại được chấp nhận là đủ, không cần Dev sửa thêm.

**Hệ quả cần đồng bộ (follow-up, không phải bug):**
1. `02_analyze-requirements/v1.3/MEMORY.md` — cập nhật REQ-PROMO-019/SC-PROMO-033 Expected Result để khớp hành vi thật: validate khi Lưu (không phải ẩn dropdown real-time), message chuẩn = `"Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."`.
2. **DEPRECATE TC-PROMO-034** (message cũ `"Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác."`) — message này không còn đúng, thay bằng message mới ở trên. Cần `/generate-tc --version v1.3 --module PROMO` để sync Excel (mục này đã ghi nhận từ trước trong CLAUDE.md nhưng chưa áp dụng — nay đã có quyết định BA để thực hiện).
3. SC-PROMO-033 Expected Result: đổi từ "ẩn/disable option ngay khi chọn ở dòng khác" thành "chặn khi Lưu, hiển thị dialog lỗi đúng message trên; dropdown chỉ disable lại option sau khi đóng dialog lỗi (re-render)".

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-015-2026-07-15/screenshots/TC-PROMO-033_034_duplicate_cycle_finding.png` (dialog lỗi + 2 dropdown "1 tháng" trùng)

## Ghi chú (Notes)
- Phát hiện qua `/vibe-test --module PROMO --all` (VR-015, 2026-07-15), khi thực thi đúng TC-PROMO-033 theo TC-MASTER.
- ~~TC-PROMO-034 ... cần Dev fix~~ **Đã chốt 2026-07-17 — xem mục Resolution ở trên, đây là quyết định giữ nguyên (Won't Fix), không phải chờ Dev.**
