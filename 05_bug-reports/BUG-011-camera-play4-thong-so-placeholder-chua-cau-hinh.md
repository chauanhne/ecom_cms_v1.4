---
bug_id: BUG-011
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P2
severity: Major
components: [Camera, Product Detail Page, Content/CMS]
affects_versions: [v1.3]
labels: [free-test, run-vr-016, content, camera-play-4, cms-placeholder]
environment: "https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 (STG) — tái hiện giống nhau trên Desktop/Mobile/Tablet"
status: Open
attachments: [08_test-runs/vibe/VR-016-2026-07-15/screenshots/01_desktop_top.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/06_desktop_specs_modal.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/09_mobile_privileges_section.png]
last_synced:
---

# BUG-011 — "Thông số nổi bật" + "Thông số kỹ thuật" (modal) + tiêu đề khối Đặc quyền hiển thị dữ liệu placeholder CMS chưa cấu hình

| Field | Value |
|-------|-------|
| Bug ID | BUG-011 |
| Version | v1.3 |
| Severity / Priority | Major / P2 |
| Module | Trang chi tiết sản phẩm (Camera Play 4) — Content/CMS (liên quan module "Gói bán"/PKG content quản lý Đặc tính/Đặc quyền) |
| Status | Open |
| Traceability | Không có TC-MASTER tương ứng — phát hiện qua `/vibe-test` free-test (VR-016) |
| Environment | https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 — tái hiện y hệt trên cả 3 viewport |

## Tóm tắt (Summary)
Nhiều khối nội dung trên trang chi tiết Camera Play 4 hiển thị **nguyên văn tên trường/kiểu dữ liệu CMS** và **giá trị placeholder mặc định**, thay vì nội dung thật đã được admin nhập — cho thấy các trường "Đặc tính" (product characteristics) và tiêu đề khối "Đặc quyền" (privileges) của sản phẩm này **chưa từng được cấu hình nội dung thật** trong CMS quản lý (module "Gói bán" — content page), nhưng hệ thống vẫn render ra thay vì ẩn/dùng fallback hợp lý.

**Vị trí 1 — "Thông số nổi bật" (ngay dưới ảnh sản phẩm):**
```
Đặc tính dropdown 1              → Giá trị đặc tính 1
Đặc tính multi select dropdown   → Giá trị đặc tính 1
Đặc tính multi select dropdown   → Giá trị đặc tính 2
```

**Vị trí 2 — Modal "Thông số kỹ thuật" (bấm "Xem tất cả thông số"):**
```
Đặc tính dropdown 1              → Giá trị đặc tính 1
Đặc tính multi select dropdown   → Giá trị đặc tính 1
Đặc tính multi select dropdown   → Giá trị đặc tính 2
Đặc tính multi select dropdown   → Giá trị đặc tính 3
Đặc tính text                    → Text
```

**Vị trí 3 — Tiêu đề khối 4 gạch-đầu-dòng đặc quyền (dưới phần chọn Số lượng):**
```
"Tiêu đề chung đặc quyền"   ← đây là placeholder, không phải tiêu đề thật
```

So sánh: các tên trường ("Đặc tính dropdown 1", "Đặc tính multi select dropdown", "Đặc tính text", "Giá trị đặc tính 1/2/3", "Text", "Tiêu đề chung đặc quyền") đọc y hệt **tên loại field/placeholder mặc định của 1 form CMS** (dropdown/multi-select/text input), không phải nội dung mô tả camera thật (trong khi phần mô tả text tự do phía dưới — "Thông tin sản phẩm" — LẠI có nội dung thật, chi tiết, đúng ngữ cảnh: độ phân giải 2K, góc xoay 355°, đèn hồng ngoại 10m...). Điều này khẳng định đây không phải do thiếu dữ liệu chung toàn hệ thống, mà do riêng khối "Đặc tính"/"Đặc quyền" của SKU Camera Play 4 này chưa được admin nhập liệu.

## Các bước tái hiện (Steps to Reproduce)
1. Truy cập `https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4`.
2. Quan sát khối "Thông số nổi bật" ngay dưới ảnh sản phẩm (không cần thao tác gì) → thấy 3 dòng với tên field CMS thay vì tên thông số thật (vd "Độ phân giải", "Góc quay"...).
3. Bấm nút "Xem tất cả thông số" → modal "Thông số kỹ thuật" mở ra → thấy đầy đủ 5 dòng đều là placeholder, kể cả dòng cuối "Đặc tính text: **Text**" (giá trị literally là chữ "Text").
4. Cuộn xuống khối 4 gạch-đầu-dòng "Dữ liệu an toàn tuyệt đối...", "Đội ngũ kỹ thuật viên FPT...", v.v. → quan sát tiêu đề của khối này: **"Tiêu đề chung đặc quyền"** thay vì 1 tiêu đề thật (vd "Đặc quyền khi sử dụng dịch vụ").

## Kết quả mong đợi (Expected Result)
- "Thông số nổi bật"/"Thông số kỹ thuật" phải hiển thị tên + giá trị thông số THẬT của Camera Play 4 (độ phân giải, góc xoay, tầm nhìn hồng ngoại, kết nối, v.v. — các nội dung này đã có sẵn dạng văn bản tự do ở phần mô tả bên dưới, chỉ cần được nhập đúng field CMS).
- Khối đặc quyền phải có tiêu đề thật mô tả nội dung (không phải placeholder).
- Nếu admin CHƯA kịp nhập liệu, hệ thống nên ẩn hẳn khối/field đó thay vì hiển thị tên field CMS ra ngoài — tránh lộ chi tiết cấu trúc backend + trông thiếu chuyên nghiệp trước khách hàng thật.

## Kết quả thực tế (Actual Result)
Toàn bộ 3 vị trí nêu trên hiển thị nguyên văn tên field CMS/placeholder mặc định, publicly visible trên môi trường STG, tái hiện giống hệt trên cả Desktop/Mobile/Tablet (không phải lỗi responsive, xác nhận đây là vấn đề dữ liệu, không phải logic hiển thị).

## Nghi vấn nguyên nhân (Root cause hypothesis — cần Dev/BA xác nhận)
- SKU Camera Play 4 nhiều khả năng được tạo/import nhanh trong module quản lý nội dung "Gói bán" (content page — xem `CLAUDE.md` mục "Module Gói bán/PKG content") nhưng phần "Đặc tính" (characteristics, dropdown/multi-select/text) và tiêu đề "Đặc quyền" chưa được điền, hệ thống dùng nhãn field làm text mặc định thay vì để trống/ẩn.
- Không loại trừ đây là behavior chung của module PKG content khi field trống — cần kiểm tra thêm 1-2 sản phẩm khác (vd Access Point, Internet packages) xem có bị y hệt không để xác định phạm vi ảnh hưởng (1 SKU hay toàn hệ thống).

## Đề xuất fix
1. BA/Content team rà soát và nhập đầy đủ "Đặc tính"/"Đặc quyền" thật cho Camera Play 4 trong CMS (module Gói bán content).
2. Dev: khi field "Đặc tính"/"Tiêu đề đặc quyền" rỗng/chưa cấu hình, ẩn hẳn khối tương ứng (hoặc dùng fallback hợp lý) thay vì render tên field CMS ra giao diện công khai — áp dụng chung cho mọi SKU, không riêng Camera Play 4.
3. Audit nhanh các SKU khác đang publish trên STG xem có bị tình trạng tương tự không.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/01_desktop_top.png` (Thông số nổi bật)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/06_desktop_specs_modal.png` (modal Thông số kỹ thuật đầy đủ)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/09_mobile_privileges_section.png` (khối đặc quyền + "Tiêu đề chung đặc quyền" trên mobile)

## Ghi chú (Notes)
- Phát hiện qua `/vibe-test` free-test (VR-016, 2026-07-15) theo yêu cầu user test trang chi tiết Camera trên 3 viewport.
- Cùng phiên test, phát hiện thêm modal "Xem tất cả thông số" có lúc mở ra **2 dialog xếp chồng** (duplicate) khi bấm — mức độ nhẹ, không chặn chức năng, ghi nhận để Dev kiểm tra thêm nếu có thời gian (không log bug riêng do chưa re-verify đủ số lần để loại trừ thao tác lạ của phiên test).
