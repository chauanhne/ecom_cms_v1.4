---
bug_id: BUG-004
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P3
severity: Minor
components: [PROMO, admin Product Hub]
affects_versions: [v1.3]
labels: [req-promo-010, sc-promo-022, sc-promo-023, run-vr-008, run-vr-014, coverage-gap]
environment: "http://ecp-stag.fpt.net/ (admin Product Hub — STG)"
status: Fixed
attachments: [08_test-runs/vibe/VR-008-2026-07-10/screenshots/05_list_missing_loaigoi_column.png]
last_synced:
---

# BUG-004 — Bảng danh sách thiếu cột "Loại gói" so với phân tích yêu cầu

| Field | Value |
|-------|-------|
| Bug ID | BUG-004 |
| Version | v1.3 |
| Severity / Priority | Minor / P3 — **⚠️ cần BA/QC xác nhận trước khi coi là bug thật (xem "Điểm chưa chắc chắn" bên dưới)** |
| Module | PROMO (Quản lý nội dung ưu đãi gói bán — admin Product Hub) |
| Status | **Fixed** (retest VR-014, 2026-07-15 — cột đã xuất hiện, phương án 1 trong "Điểm chưa chắc chắn" được chọn) |
| Traceability | REQ-PROMO-010 (`02_analyze-requirements/v1.3/MEMORY.md`) → SC-PROMO-022/023 (chỉ test 2 hành vi hẹp, KHÔNG có SC nào test "đủ cột") → **gap coverage, không có TC-MASTER nào phát hiện được** |
| Environment | http://ecp-stag.fpt.net/ (STG), account Test003@fpt.com |
| Phát hiện qua | User trực tiếp chỉ ra khi review báo cáo VR-008 (không phải do vibe-test tự phát hiện — xem mục "Vì sao không phát hiện" trong `CLAUDE.md` update 2026-07-10) |

## Tóm tắt (Summary)
Bảng kết quả tại màn "Danh sách nội dung ưu đãi gói bán" hiện chỉ có 8 cột dữ liệu: **STT, Gói bán, SKU, Kênh bán, Thời gian cập nhật, Người cập nhật, Thời gian tạo, Người tạo** (+ icon Chỉnh sửa). REQ-PROMO-010 (`02_analyze-requirements/v1.3/MEMORY.md` §Analyst Note) ghi nhận danh sách cột kỳ vọng bao gồm thêm **"Loại gói"** — cột này KHÔNG xuất hiện trên UI thực tế.

## Các bước tái hiện (Steps to Reproduce)
1. Đăng nhập `http://ecp-stag.fpt.net/` → Quản lý nội dung > Ưu đãi gói bán.
2. Quan sát header của bảng kết quả.

## Kết quả mong đợi (Expected Result, theo REQ-PROMO-010)
Header bảng gồm: STT, Gói bán, Kênh bán, SKU, **Loại gói**, Thời gian cập nhật, Người cập nhật, Thời gian tạo, Người tạo, icon Chỉnh sửa.

## Kết quả thực tế (Actual Result)
Header bảng (xác nhận qua `browser_snapshot` — accessibility tree, không phải đoán từ ảnh chụp màn hình):
```
STT | Gói bán | SKU | Kênh bán | Thời gian cập nhật | Người cập nhật | Thời gian tạo | Người tạo | (icon)
```
Không có cột "Loại gói" ở bất kỳ vị trí nào.

## ⚠️ Điểm chưa chắc chắn — cần BA/QC xác nhận trước khi fix
Source Quote gốc trong REQ-PROMO-010 chỉ trích dẫn verbatim từ field STT **13 trở đi** ("13 | Gói bán | … 14 | Kênh bán … 15 | SKU … 16 | Thời gian cập nhật"). Chữ "Loại gói" xuất hiện trong **Analyst Note** (diễn giải của bước phân tích yêu cầu trước đây), không có trong Source Quote trực tiếp — nghĩa là có khả năng:
1. **BA gốc có định nghĩa field STT 12 = "Loại gói" cho cột bảng**, và Source Quote khi trích dẫn đã bỏ sót field 12 (chỉ trích từ 13) → khi đó đây là **bug thật**, cần bổ sung cột.
2. **Analyst Note đã nhầm** — "Loại gói" trên thực tế chỉ là **bộ lọc** (combobox phía trên bảng, đã có và hoạt động đúng — xác nhận qua REQ-PROMO-004/BR-04), bị lẫn vào danh sách cột bảng do suy diễn sai ở bước phân tích trước → khi đó **không phải bug**, chỉ cần sửa lại MEMORY/SC-PROMO-022/023 cho khớp thực tế.

**Cần đối chiếu lại bản gốc DOC-v1.3-01 §1 (fields STT 12-19) để xác định phương án đúng — KHÔNG tự fix code cho tới khi có xác nhận.**

## Vì sao vibe-test không tự phát hiện ra (root cause của gap)
- REQ-PROMO-010 sinh ra 2 SC hẹp: SC-PROMO-022 (cột SKU hiện "—" khi rỗng), SC-PROMO-023 (định dạng datetime) — **không có SC/TC nào kiểm tra tính đầy đủ của danh sách cột**. Đây là gap ở bước `generate-tc`: requirement liệt kê nhiều field nhưng chỉ 2 hành vi hẹp được chuyển thành test case.
- Vibe-test (VR-005 → VR-008) đã chụp `browser_snapshot` của bảng này ít nhất 5 lần (dữ liệu cột đầy đủ luôn có sẵn trong accessibility tree mỗi lần), nhưng **chưa từng đối chiếu thủ công danh sách cột thực tế với danh sách cột kỳ vọng trong tài liệu phân tích** — dù đây đúng là dạng "case không có trong TC-MASTER" mà free-test lẽ ra nên chủ động rà soát.

## ✅ Retest VR-014 (2026-07-15) — FIXED

`browser_snapshot()` header bảng danh sách nay: `checkbox, STT, Gói bán, **Loại gói**, SKU, Kênh bán, Thời gian cập nhật, Người cập nhật, Thời gian tạo, Người tạo, (icon)` — cột "Loại gói" đã xuất hiện đúng vị trí (ngay sau "Gói bán"), khớp Expected Result. Xác nhận phương án 1 trong mục "Điểm chưa chắc chắn": đây đúng là bug thật (thiếu field 12 trong danh sách cột), không phải suy diễn sai của Analyst Note.

Chi tiết: `08_test-runs/vibe/VR-014-2026-07-15/vibe-report.md`.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-008-2026-07-10/screenshots/05_list_missing_loaigoi_column.png`

## Ghi chú (Notes)
- Phát hiện qua phản biện trực tiếp của user khi review báo cáo VR-008, KHÔNG phải do vibe-test tự phát hiện trong quá trình chạy.
- Đề xuất: (1) BA/QC đối chiếu lại DOC-v1.3-01 §1 field STT 12 để xác định "Loại gói" có đúng là cột bảng kỳ vọng hay chỉ là filter; (2) nếu đúng là cột thiếu → bổ sung TC mới "verify đầy đủ 9 cột trong bảng danh sách" và báo Dev bổ sung cột; (3) nếu là lỗi phân tích → sửa lại Analyst Note REQ-PROMO-010 trong MEMORY, đóng bug này là "không phải bug".
