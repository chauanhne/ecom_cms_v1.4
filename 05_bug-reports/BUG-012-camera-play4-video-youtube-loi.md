---
bug_id: BUG-012
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P3
severity: Minor
components: [Camera, Product Detail Page, Media]
affects_versions: [v1.3]
labels: [free-test, run-vr-016, media, camera-play-4, youtube]
environment: "https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 (STG) — tái hiện trên cả Desktop/Mobile/Tablet"
status: Open
attachments: [08_test-runs/vibe/VR-016-2026-07-15/screenshots/01_desktop_top.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/07_mobile_top.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/10_tablet_top.png]
last_synced:
---

# BUG-012 — Slide đầu tiên trong gallery ảnh/video sản phẩm Camera Play 4 là video YouTube đã bị xoá ("removed by the uploader")

| Field | Value |
|-------|-------|
| Bug ID | BUG-012 |
| Version | v1.3 |
| Severity / Priority | Minor / P3 |
| Module | Trang chi tiết sản phẩm (Camera Play 4) — Media/Gallery |
| Status | Open |
| Environment | https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 |

## Tóm tắt (Summary)
Slide đầu tiên (1/4) trong gallery ảnh/video ở đầu trang chi tiết Camera Play 4 là 1 video nhúng YouTube (video id `M6QBVKlGuE8`) đã bị **xoá khỏi YouTube bởi người upload** — hiển thị khung đen với thông báo lỗi "Video unavailable — This video has been removed by the uploader" thay vì nội dung giới thiệu sản phẩm. Kèm theo 2 lỗi console: `404 @ i.ytimg.com/vi/M6QBVKlGuE8/mqdefault.jpg` (thumbnail cũng không tồn tại) và `Permissions policy violation: compute-pressure` (cảnh báo từ YouTube player, vô hại).

## Các bước tái hiện (Steps to Reproduce)
1. Truy cập `https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4`.
2. Quan sát slide đầu tiên (1/4) trong khung ảnh/video lớn phía trên bên trái (hoặc trên cùng ở mobile/tablet).
3. Thấy khung đen với icon cảnh báo + "Video unavailable / This video has been removed by the uploader".

## Kết quả mong đợi (Expected Result)
Video giới thiệu sản phẩm phải phát được bình thường, hoặc nếu video gốc đã gỡ, cần thay bằng video khác/ảnh sản phẩm để tránh hiển thị lỗi công khai cho khách hàng.

## Kết quả thực tế (Actual Result)
Khung video hiển thị lỗi "removed by uploader" — đây là slide ĐẦU TIÊN khách hàng thấy khi vào trang, ảnh hưởng trực tiếp ấn tượng ban đầu.

## Đề xuất fix
- Content team: thay video YouTube khác hoặc gỡ slide video này (dùng ảnh sản phẩm thay thế, trang đã có sẵn 3 ảnh product-image khác trong cùng gallery).
- Nếu đây là link demo/test tạm thời trên STG, xác nhận với BA trước khi go-live production.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/01_desktop_top.png` / `07_mobile_top.png` / `10_tablet_top.png` — cả 3 viewport đều thấy lỗi này giống nhau.

## Ghi chú (Notes)
- Phát hiện qua `/vibe-test` free-test (VR-016, 2026-07-15).
- Phát hiện phụ (không log bug riêng, mức độ rất nhẹ, ngoài phạm vi module Camera): footer trang (xuất hiện toàn site, không riêng trang Camera) có 1 link trong mục "Về FPT Telecom" với text literally là **"test"**, trỏ tới `#` — là nội dung leftover/thử nghiệm chưa dọn trước khi lên STG. Khuyến nghị content team rà soát dọn dẹp footer.
