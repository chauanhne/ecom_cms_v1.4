---
bug_id: BUG-010
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P1
severity: Critical
components: [Camera, Product Detail Page, Pricing]
affects_versions: [v1.3]
labels: [free-test, run-vr-016, pricing, camera-play-4, quantity]
environment: "https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 (STG) — reproduced trên Desktop 1440x900, Mobile 390x844, Tablet 768x1024"
status: Open
attachments: [08_test-runs/vibe/VR-016-2026-07-15/screenshots/01_desktop_top.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/02_desktop_qty2_selection_reset.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/03_desktop_qty3_price_bug.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/04_desktop_qty4_price_bug.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/08_mobile_qty2_price_bug.png, 08_test-runs/vibe/VR-016-2026-07-15/screenshots/11_tablet_qty2_price_bug.png]
last_synced:
---

# BUG-010 — Giá "Tạm tính" trên trang chi tiết Camera Play 4 tính SAI/không nhất quán khi tăng Số lượng > 1

| Field | Value |
|-------|-------|
| Bug ID | BUG-010 |
| Version | v1.3 |
| Severity / Priority | Critical / P1 |
| Module | Trang chi tiết sản phẩm (Camera Play 4) — Pricing display |
| Status | Open |
| Traceability | Không có TC-MASTER tương ứng (trang chi tiết chưa được `/analyze-requirements` chính thức) — phát hiện qua `/vibe-test` free-test (VR-016) theo yêu cầu user, test trên 3 viewport |
| Environment | https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 — **tái hiện giống hệt trên cả Desktop, Mobile, Tablet** (không phải lỗi riêng viewport nào) |
| Jira Key | — (chưa push) |

## Tóm tắt (Summary)
Khi tăng "Số lượng" ở trang chi tiết Camera Play 4, giá "Tạm tính" (và giá hiển thị trên thanh CTA dính đáy) **KHÔNG nhân tuyến tính theo đơn giá**, và không theo bất kỳ quy luật giảm giá rõ ràng nào (không phải % cố định, không phải bậc thang đều). Với 1 combo cụ thể (7D Only / 12 tháng, đơn giá 1.020.000đ):

| Số lượng | Giá hiển thị thực tế | Giá kỳ vọng (tuyến tính) | Chênh lệch |
|----------|----------------------|---------------------------|------------|
| 1 | 1.020.000đ | 1.020.000đ | 0đ (đúng) |
| 2 | 2.000.000đ | 2.040.000đ | -40.000đ |
| 3 | **2.199.999đ** | 3.060.000đ | -860.001đ |
| 4 | 2.600.000đ | 4.080.000đ | -1.480.001đ |

Lưu ý số tiền ở qty=3 kết thúc bằng "**999**" (2.199.999đ) — dấu hiệu điển hình của lỗi làm tròn số thực (floating-point) trong code tính giá, không phải chủ đích thiết kế (không có label "giảm giá"/"khuyến mãi số lượng" nào hiển thị kèm).

Bug **tái hiện giống hệt** ở combo khác (3D FPT Camera Only / 6 tháng, đơn giá 640.000đ): qty=2 hiển thị **1.100.000đ** (kỳ vọng 1.280.000đ, chênh -180.000đ) — xác nhận lỗi không phụ thuộc combo cụ thể, và giống hệt nhau trên cả 3 viewport (Desktop/Mobile/Tablet) — xác nhận đây là lỗi logic JS chung phía client, không phải lỗi CSS/layout riêng thiết bị.

## Các bước tái hiện (Steps to Reproduce)
1. Truy cập `https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4` (thử cả 3 kích thước màn hình: Desktop ≥1440px, Tablet 768px, Mobile 390px — bug giống nhau).
2. Quan sát giá mặc định (Gói lưu trữ = 3D FPT Camera Only, Chu kỳ = 6 tháng): **640.000đ**, Số lượng = 1.
3. Bấm nút "+" ở Số lượng để tăng lên 2 → quan sát giá "Tạm tính"/giá chính: nhảy thành **1.100.000đ** (kỳ vọng 1.280.000đ = 640.000 × 2).
4. Đổi Gói lưu trữ = "7D Only", Chu kỳ = "12 tháng" → quan sát đơn giá tại Số lượng=1: **1.020.000đ** (đúng).
5. Bấm "+" tăng dần Số lượng lên 2, 3, 4 → ghi nhận giá tại mỗi bước (xem bảng ở Tóm tắt) — không có bước nào khớp công thức nhân tuyến tính sau qty=1.
6. Đối chiếu với giá trị thực tế khi vào checkout thật (bấm nút "Mua ngay" tại Số lượng=2, combo 3D/6-tháng): trang `/checkout/{id}/payment` hiển thị breakdown khác hẳn — `FPTCameraPlay4 - 2 cái: 800.000đ` + `3D FPT Camera Only - 6 tháng x2: 300.000đ` + `Phí triển khai/lắp đặt Camera - 2 cái: 330.000đ` - voucher tự động `-44.000đ` = **1.386.000đ** — một con số THỨ BA, khác cả giá tuyến tính kỳ vọng (1.280.000đ) lẫn giá preview lỗi trên trang chi tiết (1.100.000đ).

## Kết quả mong đợi (Expected Result)
- Giá "Tạm tính" trên trang chi tiết phải phản ánh đúng — hoặc chính xác bằng đơn giá × số lượng (nếu trang chi tiết chỉ hiển thị giá thiết bị/dịch vụ đơn thuần), hoặc nếu có breakdown phí lắp đặt/dịch vụ như ở checkout thật thì phải nhất quán với số tiền thực tế sẽ thu ở bước Thanh toán — không được là một con số thứ ba không khớp với cả hai.
- Không có giá trị nào nên kết thúc bằng số lẻ bất thường như "...999" trừ khi có lý do nghiệp vụ rõ ràng (và khi đó phải hiển thị breakdown/lý do).

## Kết quả thực tế (Actual Result)
- Giá preview trên trang chi tiết SAI ngay từ Số lượng=2 trở lên, với công thức không xác định được (không tuyến tính, không phần trăm cố định).
- Giá trị tại Số lượng=3 (2.199.999đ) có dấu hiệu lỗi floating-point rõ rệt.
- Giá preview (1.100.000đ cho qty=2) khác hẳn giá thực tế thu tại checkout (1.386.000đ cho cùng qty=2, cùng combo) — khách hàng nhìn thấy 1 con số trên trang sản phẩm nhưng bị tính tiền khác hẳn ở bước sau, rủi ro cao về khiếu nại/mất niềm tin.
- Thanh CTA dính đáy (sticky bar) đồng bộ đúng với giá lỗi trên phần nội dung chính (ít nhất 2 nơi hiển thị giá không bị lệch nhau) — nghĩa là lỗi nằm ở logic tính toán dùng chung, không phải lỗi hiển thị cục bộ.

## Nghi vấn nguyên nhân (Root cause hypothesis — cần Dev xác nhận)
- Rất có thể trang chi tiết đang cố gắng mô phỏng lại công thức tính giá thực (đơn giá thiết bị + phí dịch vụ + phí lắp đặt, có thể trừ voucher) ngay trên client, nhưng công thức/hệ số dùng để mô phỏng bị sai hoặc thiếu đồng bộ với logic thực ở backend checkout — dẫn đến 2 nguồn tính giá khác nhau cho cùng 1 combo.
- Số "2.199.999đ" gợi ý phép tính có liên quan đến chia/nhân với số thập phân không tròn (vd `Math.round` áp dụng sai chỗ, hoặc 1 hệ số giảm giá dạng phần trăm bị tính nhầm lũy thừa theo số lượng).
- Không loại trừ khả năng đây là bug tồn tại từ trước (không phải mới trong v1.3) vì trang chi tiết sản phẩm chưa từng được test chính thức qua pipeline `/analyze-requirements` → `/generate-tc` → `/vibe-test`.

## Đề xuất fix
1. Dev kiểm tra lại hàm tính giá preview trên trang chi tiết sản phẩm (client-side) cho trường hợp Số lượng > 1 — đối chiếu trực tiếp với logic tính giá thật ở checkout (`checkout/get` API) thay vì tính lại độc lập trên FE.
2. Ưu tiên phương án: trang chi tiết CHỈ hiển thị đơn giá (Số lượng=1) và ghi rõ "giá cuối cùng sẽ được tính ở bước Thanh toán" — tránh hiển thị 1 con số preview có thể sai và gây hiểu lầm, cho tới khi công thức được đồng bộ đúng.
3. Bổ sung TC mới vào pipeline (khi trang chi tiết CAM được đưa vào `/analyze-requirements`): "Tăng Số lượng 1→2→3→4 → giá Tạm tính phải bằng đơn giá × số lượng (hoặc breakdown rõ ràng nếu có phí khác), và phải khớp với giá thực tại bước Thanh toán."

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/01_desktop_top.png` (baseline qty=1)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/03_desktop_qty3_price_bug.png` (2.199.999đ)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/04_desktop_qty4_price_bug.png` (2.600.000đ)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/08_mobile_qty2_price_bug.png` (mobile, giống desktop)
- [x] Screenshot: `08_test-runs/vibe/VR-016-2026-07-15/screenshots/11_tablet_qty2_price_bug.png` (tablet, giống desktop)
- [x] Evidence checkout thật (qty=2, 1.386.000đ với breakdown đầy đủ): `08_test-runs/vibe/VR-016-2026-07-15/vibe-log.md`

## Ghi chú (Notes)
- Phát hiện qua `/vibe-test` free-test (VR-016, 2026-07-15) theo yêu cầu user test trang chi tiết Camera trên 3 viewport — module trang chi tiết sản phẩm (Product Detail Page) hiện **chưa có REQ/SC/TC chính thức** trong pipeline, khuyến nghị đưa vào `/analyze-requirements` (tương tự khuyến nghị đã đưa cho module Extra/PTTT/Gói bán content trước đây).
- Liên quan gián tiếp tới [[BUG-008]] (đã Retracted) — cả 2 đều cho thấy giá hiển thị ở các bước khác nhau của luồng mua Camera/Internet không nhất quán, nhưng BUG-008 được xác nhận là RULE nghiệp vụ đúng (Trả sau), còn BUG-010 này là lỗi tính toán thực sự (số liệu vô lý, không theo quy luật nào) — không nên nhầm lẫn 2 case.
