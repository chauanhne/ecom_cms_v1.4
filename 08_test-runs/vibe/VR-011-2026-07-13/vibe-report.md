# Vibe Test Report — VR-011 — v1.3 (free-test) — 2026-07-13

> Platform: web (Playwright MCP) — mobile viewport 390x844 primary focus, desktop 1440x900 used for comparison
> Environment: https://staging.tongdaiwifi.vn/internet/combo-giga → https://staging.fpt.vn/checkout/{id}/... (STG)
> Scope: user-requested free-test of the new "Extra" module on Combo Giga checkout — no TC-MASTER entries exist for this yet (exploratory, similar precedent to VR-009/VR-010).
> Requested focus: (1) mobile UI, (2) Extra selection + quantity + per-extra pricing, (3) cross-screen total consistency, (4) API call on PTTT change.

## Summary

| Result | Count |
|--------|-------|
| ✅ PASS (PTTT → API call behavior) | 1 |
| 🔴 CRITICAL BUG found | 2 (BUG-007, BUG-008) |
| 🚫 BLOCKED (cannot test — no UI to interact with) | 1 (per-extra quantity/pricing verification) |
| ⚠️ Secondary/env observation (not newly filed — matches known VOU limitation) | 1 (voucher/list + voucher/apply 504 timeout) |

## Key Findings

### 🔴 BUG-007 (P1/Critical) — Extra selection UI hoàn toàn RỖNG
Section "Thông tin sản phẩm" trên bước Thanh toán (`/checkout/{id}/payment`) không hiển thị bất kỳ Extra nào để chọn, mặc dù API `packages/get` trả về đầy đủ dữ liệu: **FPT Play Box 650** (số lượng 1-4), **AccessPointAC1200C** (số lượng 1-3), và 3 nhóm dịch vụ bổ sung (Cảm biến khói Athena, Gói Ultra Fast SA, Gói V.VIP 1/V.VIP 2). Đã verify KHÔNG phải lỗi riêng mobile — tái hiện y hệt ở cả viewport mobile (390x844) và desktop (1440x900), cùng 1 checkout session. → **Chặn hoàn toàn** phần lớn phạm vi test user yêu cầu (chọn Extra, đổi số lượng, verify đơn giá×số lượng).
Chi tiết: `05_bug-reports/BUG-007-extra-selection-ui-rong-checkout-combo-giga.md`

### 🔴 BUG-008 (P1/Critical) — Tổng tiền không khớp giữa 2 bước checkout liên tiếp
- Trang chi tiết + bước "Đăng ký": 195.000đ ("Combo Giga - 1 tháng"), khớp quảng cáo "Chỉ từ 195.000đ/tháng".
- Bước "Thanh toán" (ngay bước kế tiếp, KHÔNG có thao tác chọn Extra nào của user vì UI rỗng): nhảy lên **299.000đ**. Dòng "Combo Giga" biến mất; thay bằng "Modem wifi 6 băng tần kép - 1 cái: 0đ" + "**FPT Play Box - 1 cái: 299.000đ**" — thiết bị vốn được quảng cáo là quà tặng miễn phí ("Nhận thêm trong gói này") bị tính phí, trong khi gói cước chính lại tính 0đ.
- Xác nhận qua API `checkout/get`: `sub_total_main=0, sub_total_required=299000, grand_total=299000`.
Chi tiết: `05_bug-reports/BUG-008-tong-tien-khong-khop-giua-cac-buoc-checkout-combo-giga.md`

### ✅ PTTT change → API call — CONFIRMED hoạt động đúng
Đổi phương thức thanh toán (Thẻ ATM → Ví MoMo) trên bước Thanh toán **có** gọi API: `POST /ecp/ordering/public/v1/checkout/payment` với body `{"selected_payment_method":"Online","selected_online_method":"MOMO"}`, trả 200 + token mới, sau đó tự động gọi `checkout/get` để refresh tổng tiền (không đổi trong trường hợp này vì không có khuyến mãi MoMo tự áp). Hành vi này đúng như kỳ vọng.

### ⚠️ Quan sát phụ (không log bug mới — trùng hạn chế môi trường đã biết)
Mỗi lần đổi PTTT, hệ thống tự động gọi `voucher/list` + `voucher/apply` — cả 2 đều trả **504 Gateway Timeout** (~15 giây mỗi lần). Trùng khớp với hạn chế môi trường VOU đã ghi nhận trước đây (MASTER-MEMORY §C-VOU-011). Không ảnh hưởng tới luồng thanh toán chính (checkout/get vẫn refresh đúng ngay sau đó) nhưng khiến tính năng áp voucher tự động không hoạt động được trên STG hiện tại.

Ngoài ra, `POST /ecp/public/v1.1/packages/promotions/payment-method` trên trang chi tiết sản phẩm bị chặn bởi **CORS policy** (thiếu header `Access-Control-Allow-Origin`) — lỗi console, không chặn luồng chính nhưng đáng lưu ý.

## Locator Coverage

| Pages visited | Elements captured | Verified ✅ | Not found / empty 🚫 |
|--------------|------------------|------------|-------------|
| 3 (Combo Giga detail, Checkout-Đăng ký, Checkout-Thanh toán) | 14 | 12 | 1 (Extra section — confirmed empty, not a locator miss) |

→ implement-automation có thể dùng ngay 12 locators đã verified cho luồng "Đăng ký → Thanh toán" cơ bản (không gồm Extra vì chưa render được).

## Blocked scope — ⚠️ KHÔNG thể test tiếp cho tới khi Dev fix

| Yêu cầu gốc | Trạng thái | Lý do |
|-------------|-----------|-------|
| Chọn nhiều loại Extra + đổi số lượng | 🚫 BLOCKED | UI rỗng — không có gì để chọn (BUG-007) |
| Verify đơn giá × số lượng từng Extra | 🚫 BLOCKED | Phụ thuộc mục trên |
| Verify tổng tiền = gói chính + tổng Extra | 🚫 BLOCKED (partial) | Không chọn được Extra nên chưa test được công thức cộng; NHƯNG đã phát hiện tổng tiền sai ngay cả khi KHÔNG có Extra nào (BUG-008) |
| Đối chiếu tổng tiền giữa các màn hình | ✅ Tested → 🔴 FAIL | Phát hiện mismatch 195.000đ vs 299.000đ (BUG-008) |
| Đổi PTTT có gọi API không | ✅ Tested → PASS | Xác nhận gọi đúng API, đúng payload |

## Recommendation

- **Log bug ngay:** BUG-007, BUG-008 đã tạo trong `05_bug-reports/` + cập nhật `bug-index.md` (2 P1/Critical mới, tổng P1 hiện tại: 5).
- **Cần Dev fix trước khi test tiếp:** BUG-007 (hiển thị Extra) là điều kiện tiên quyết để hoàn thành phạm vi test Extra mà user yêu cầu ban đầu.
- **Cần Dev/BA xác nhận:** BUG-008 có phải do pricelist test/demo cấu hình sai trên STG (tên pricelist gợi ý "Test Momo") hay là lỗi logic thật — quan trọng vì ảnh hưởng trực tiếp số tiền khách hàng phải trả.
- **Khuyến nghị tiếp theo:** đưa module "Extra" (chọn thiết bị/dịch vụ bổ sung khi checkout) vào `/analyze-requirements` chính thức — hiện hoàn toàn chưa có REQ/SC/TC, chỉ phát hiện qua free-test, giống tiền lệ PTTT (BUG-006) và Gói bán content (VR-010).
- Sau khi BUG-007 được fix, chạy lại `/vibe-test` cho Combo Giga với các bước: chọn FPT Play Box 650 (số lượng 1-4), AccessPointAC1200C (số lượng 1-3), 1 trong mỗi nhóm Extra dịch vụ, verify từng dòng giá + tổng, đối chiếu qua Đăng ký → Thanh toán → Hoàn tất.
