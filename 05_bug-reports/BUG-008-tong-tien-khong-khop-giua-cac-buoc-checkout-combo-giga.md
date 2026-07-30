---
bug_id: BUG-008
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P1
severity: Critical
components: [Checkout, Pricing, Combo Giga, internet]
affects_versions: [v1.3]
labels: [free-test, run-vr-011, pricing-mismatch, checkout, retracted]
environment: "https://staging.tongdaiwifi.vn/internet/combo-giga → https://staging.fpt.vn/checkout/{id}/payment (STG)"
status: Retracted
attachments: [08_test-runs/vibe/VR-011-2026-07-13/screenshots/02_checkout_mobile_initial.png, 08_test-runs/vibe/VR-011-2026-07-13/screenshots/04_payment_page_mobile.png]
last_synced:
---

# BUG-008 — Tổng tiền KHÔNG khớp giữa các bước checkout (195.000đ → 299.000đ) — gói chính tính 0đ, thiết bị quảng cáo "miễn phí" bị tính phí thay thế

| Field | Value |
|-------|-------|
| Bug ID | BUG-008 |
| Version | v1.3 |
| Severity / Priority | ~~Critical / P1~~ |
| Module | Checkout / Pricing engine — dịch vụ Internet, cụ thể test trên gói **Combo Giga** |
| Status | **❌ RETRACTED (2026-07-15, user xác nhận) — đây là rule nghiệp vụ, không phải bug** |
| Traceability | Không có TC-MASTER tương ứng — phát hiện qua vibe-test tự do (VR-011) |
| Environment | https://staging.tongdaiwifi.vn/internet/combo-giga → checkout tại staging.fpt.vn |
| Jira Key | — (chưa push) |

## ❌ RETRACTED (2026-07-15)

User xác nhận đây **không phải bug** mà là **rule nghiệp vụ có chủ đích**: khi Phương thức thanh toán = **Trả sau**, hệ thống **không tính phí dịch vụ (Combo Giga) tại thời điểm checkout** — thay vào đó thu **phí lắp đặt 299.000đ**. Dịch vụ (195.000đ/tháng) sẽ được tính vào chu kỳ billing sau (trả sau = hậu trả), không phải tại bước Thanh toán này. Vì vậy:
- Bước "Đăng ký" hiển thị 195.000đ = giá quảng cáo dịch vụ (đúng, chỉ để tham khảo, chưa phải số tiền thu ngay).
- Bước "Thanh toán" hiển thị 299.000đ = phí lắp đặt thực thu tại thời điểm đăng ký (đúng theo rule Trả sau).
- Dòng "Combo Giga" biến mất khỏi bước Thanh toán vì đúng bản chất **không thu phí dịch vụ lúc này** (amount=0 ẩn đi), không phải lỗi ẩn nhầm item.
- "FPT Play Box" bị tính 299.000đ thực chất là nhãn hiển thị cho "phí lắp đặt" bị gắn nhầm vào dòng thiết bị (có thể vẫn là 1 điểm UI dễ gây hiểu lầm — tên dòng "FPT Play Box: 299.000đ" đọc như đang tính phí thiết bị quảng cáo miễn phí, trong khi bản chất là phí lắp đặt) nhưng **con số tổng tiền là ĐÚNG theo rule**, không phải lỗi tính toán.

**Bài học:** vibe-test/free-test đã không tính đến biến "Phương thức thanh toán = Trả sau" ảnh hưởng cấu trúc line-item khi phân tích — lẽ ra cần verify rule billing (trả trước/trả sau) trước khi kết luận "tổng tiền không khớp" là lỗi. Không cần Dev fix logic tính tiền. Có thể cân nhắc riêng (không phải bug, chỉ là gợi ý UX) là đổi tên hiển thị dòng "FPT Play Box: 299.000đ" thành "Phí lắp đặt: 299.000đ" ở bước Thanh toán khi PTTT=Trả sau, để tránh gây hiểu lầm tương tự cho khách hàng thật/tester khác.

Giữ nguyên nội dung gốc bên dưới để tham khảo lịch sử điều tra.

## Tóm tắt (Summary)
Số tiền hiển thị cho khách hàng **không nhất quán giữa các màn hình** trong cùng 1 luồng đăng ký, và không khớp với giá quảng cáo trên trang chi tiết sản phẩm:

| Màn hình | Số tiền hiển thị | Line items |
|----------|------------------|------------|
| Trang chi tiết `/internet/combo-giga` | "Chỉ từ **195.000đ**/tháng" | — |
| Checkout bước 1 "Đăng ký" — Tạm tính | **195.000đ** | "Combo Giga - 1 tháng: 195.000đ" |
| Checkout bước 2 "Thanh toán" — Cần thanh toán | **299.000đ** | "Modem wifi 6 băng tần kép - 1 cái: 0đ" + "FPT Play Box - 1 cái: 299.000đ" (dòng "Combo Giga" biến mất hoàn toàn) |

Đối chiếu với response `POST /ecp/ordering/public/v1/checkout/get`, nguyên nhân là dữ liệu giá (pricelist `COMBO.26010013` — "MKT - Chính sách Combo FPT Play - Test Momo - bổ sung LUX - Thêm VIP 06.01") set:
- `"Gói Giga"` (gói chính, billing): `unit_price: 0`
- `"VIP"` (dịch vụ kèm, billing): `unit_price: 0`
- `"Modem wifi 6 băng tần kép"` (add-on, quảng cáo miễn phí ở trang chi tiết mục "Nhận thêm trong gói này"): `unit_price: 0` (đúng như quảng cáo)
- `"FPT Play Box"` (add-on, **cũng được quảng cáo miễn phí** ở "Nhận thêm trong gói này" trên trang chi tiết): `unit_price: 299000` ⚠️ — bị tính phí dù trang chi tiết quảng cáo là quà tặng kèm miễn phí.

`calculation_detail`: `sub_total_main: 0, sub_total_required: 299000, sub_total_extra: 0, grand_total: 299000`.

## Các bước tái hiện (Steps to Reproduce)

1. Truy cập `https://staging.tongdaiwifi.vn/internet/combo-giga` → quan sát giá "Chỉ từ 195.000đ/tháng" và mục "Nhận thêm trong gói này": Modem wifi 6 băng tần kép, FPT Play Box, AccessPointAC1200C (ngụ ý đây là quà tặng kèm, không tính phí riêng).
2. Click "Đăng ký ngay" → vào checkout bước "Đăng ký" (`/checkout/{id}/register`).
3. Quan sát section "Thông tin thanh toán": hiển thị **"Combo Giga - 1 tháng: 195.000đ"**, "Tạm tính: 195.000đ" — khớp với trang chi tiết.
4. Điền đầy đủ form (Họ tên, SĐT, địa chỉ Hà Nội/Phường Cầu Giấy/Cầu Giấy/Số nhà 123) → click "Tiếp tục".
5. Ở bước "Thanh toán" (`/checkout/{id}/payment`), quan sát lại section "Thông tin thanh toán":
   → Dòng "Combo Giga - 1 tháng" đã **biến mất**, thay bằng 2 dòng mới: "Modem wifi 6 băng tần kép - 1 cái: 0đ" và "**FPT Play Box - 1 cái: 299.000đ**".
   → "Cần thanh toán" hiển thị **299.000đ** — khác hoàn toàn 195.000đ ở bước trước.
6. Đối chiếu network response `POST .../ecp/ordering/public/v1/checkout/get` (bất kỳ lần gọi nào ở bước Thanh toán) → xác nhận `line_items` như mô tả ở Tóm tắt, `calculation_detail.grand_total: 299000.00`.

## Kết quả mong đợi (Expected Result)
- Số tiền phải **nhất quán giữa mọi màn hình** trong cùng 1 luồng đăng ký (trang chi tiết → bước Đăng ký → bước Thanh toán → bước Hoàn tất), trừ khi có thay đổi rõ ràng do người dùng chọn thêm Extra/khuyến mãi (và khi đó phải hiển thị breakdown rõ ràng lý do tăng/giảm).
- Các thiết bị được quảng cáo là "Nhận thêm trong gói này" (miễn phí, đi kèm) phải có `unit_price = 0` nhất quán ở mọi nơi, không được tính phí ẩn.

## Kết quả thực tế (Actual Result)
- Tổng tiền nhảy từ 195.000đ → 299.000đ giữa 2 bước liên tiếp của cùng 1 luồng, không có bất kỳ thao tác nào của người dùng (không chọn Extra — xem [[BUG-007]], Extra UI rỗng nên chắc chắn không phải do user chọn thêm) gây ra thay đổi này.
- "FPT Play Box" — thiết bị được quảng cáo miễn phí ở trang chi tiết — bị tính phí 299.000đ ở bước Thanh toán, trong khi gói cước chính "Combo Giga"/"Gói Giga" lại bị tính **0đ** (ngược hoàn toàn với quảng cáo 195.000đ/tháng).
- Khách hàng thực tế phải trả 299.000đ cho một đơn hàng được quảng cáo giá 195.000đ/tháng — rủi ro nghiêm trọng về trải nghiệm/khiếu nại nếu không được Dev/BA xác nhận đây là hành vi có chủ đích của chính sách giá test trên STG.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-011-2026-07-13/screenshots/02_checkout_mobile_initial.png` (bước Đăng ký, 195.000đ)
- [x] Screenshot: `08_test-runs/vibe/VR-011-2026-07-13/screenshots/04_payment_page_mobile.png` (bước Thanh toán, 299.000đ)
- [ ] Video
- [x] Log/evidence: raw API response (`checkout/get`) ghi trong `08_test-runs/vibe/VR-011-2026-07-13/vibe-log.md`

## Ghi chú (Notes)
- Có khả năng đây là do **pricelist test/demo trên STG bị cấu hình sai** ("MKT - Chính sách Combo FPT Play - Test Momo - bổ sung LUX - Thêm VIP 06.01" — tên gợi ý đây là 1 policy test/nháp), không phải lỗi code — cần Dev/BA xác nhận lại pricelist chuẩn cho Combo Giga trên STG trước khi kết luận đây là bug logic hay chỉ là data test sai.
- Dù nguyên nhân là data hay code, **hành vi quan sát được (tổng tiền không khớp giữa 2 bước liên tiếp)** vẫn là điều user yêu cầu kiểm tra kỹ và xác nhận có vấn đề thật — nên vẫn log lại để Dev/BA/PM cùng xác minh nguồn gốc.
- Liên quan [[BUG-007]] — vì Extra UI rỗng nên không loại trừ được khả năng bug này và BUG-007 cùng 1 root cause (ví dụ: logic phân loại "Main" vs "Extra" bị lẫn lộn trong response, khiến FE vừa không hiển thị Extra thật, vừa hiển thị nhầm 1 item Main thành đối tượng tính phí).
- Đề xuất Dev kiểm tra: (1) pricelist `COMBO.26010013` có đúng cấu hình mong muốn không; (2) logic FE tại sao dòng "Combo Giga" (billing chính) biến mất khỏi UI thay vì hiển thị đúng amount (dù amount=0) — có thể FE đang ẩn item có `amount=0` một cách không nhất quán (Modem cũng amount=0 nhưng vẫn hiển thị, chỉ riêng Combo Giga biến mất) → cần xem code điều kiện hiển thị dòng line-item.
