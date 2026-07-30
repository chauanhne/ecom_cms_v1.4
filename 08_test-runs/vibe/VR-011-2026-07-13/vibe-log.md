# Vibe Test Log — VR-011 — v1.3 (free-test, no formal TC) — 2026-07-13

> Scope: user-requested free-test of new "Extra" module on Combo Giga checkout — focus on mobile UI, per-extra pricing, cross-screen total consistency, and API call on PTTT change. No TC-MASTER entries exist for this module yet.

## Free-test flow: Combo Giga detail → Checkout → Payment (mobile-first)

| # | Step | Action | Result | Notes |
|---|------|--------|--------|-------|
| 1 | Set mobile viewport 390x844 + navigate `/internet/combo-giga` | browser_resize + browser_navigate | ✅ PASS | Page loads, title "Combo Giga" |
| 2 | Inspect detail page for Extra selection UI | browser_snapshot | ⚠️ OBSERVATION | No Extra selection UI on detail page itself — only static "Nhận thêm trong gói này" list (Modem wifi 6 băng tần kép, FPT Play Box, AccessPointAC1200C), advertised as free bundled items. Base price shown: "Chỉ từ 195.000đ/tháng" |
| 3 | Click "Đăng ký ngay" | browser_click | ✅ PASS | Navigates to staging.fpt.vn checkout, creates checkout_id `0000JP5R2AW0` |
| 4 | Fill Họ tên + Số điện thoại | browser_type ×2 | ✅ PASS | — |
| 5 | Select Tỉnh (Hà Nội) → Phường/Xã (Phường Cầu Giấy) → Tên đường (Cầu Giấy) → Số nhà (123) | browser_click / browser_type | ✅ PASS | Radio "Nhà riêng" default-checked (CO module confirmed present) |
| 6 | Verify "Thông tin thanh toán" (step 1) | browser_snapshot | ✅ PASS | Shows "Combo Giga - 1 tháng: 195.000đ", "Tạm tính: 195.000đ" — matches detail page |
| 7 | Click "Tiếp tục" | browser_click | ⚠️ FAIL then retry PASS | 1st attempt: `POST /v1/checkout/address` timed out (20002ms) → error dialog "Đã có lỗi trong quá trình xử lý...". Dismissed dialog, retried "Tiếp tục" → succeeded, navigated to `/checkout/{id}/payment` |
| 8 | Inspect "Thông tin sản phẩm" (Extra) section on payment page | browser_snapshot + browser_evaluate (DOM) | 🔴 **FAIL — BUG-007** | `radiogroup` renders completely empty (`<div data-slot="accordion">` with 0 children), despite `packages/get` API returning full Extra data (FPT Play Box 650 max-qty 4, AccessPointAC1200C max-qty 3, + 3 extra service groups: Cảm biến khói Athena, Gói Ultra Fast SA, Gói V.VIP 1/2) |
| 9 | Verify "Cần thanh toán" total vs step-1 "Tạm tính" | browser_snapshot + browser_network_request #112 | 🔴 **FAIL — BUG-008** | Step 1 showed 195.000đ ("Combo Giga - 1 tháng"); step 2 shows **299.000đ**, line items now "Modem wifi 6 băng tần kép - 1 cái: 0đ" + "FPT Play Box - 1 cái: 299.000đ" — Combo Giga line item vanished, FPT Play Box (advertised free) charged 299.000đ, base package priced 0đ. `calculation_detail`: sub_total_main=0, sub_total_required=299000, sub_total_extra=0, grand_total=299000 |
| 10 | Repeat steps 8-9 at desktop viewport 1440x900 (same checkout session) | browser_resize + browser_snapshot + browser_take_screenshot | 🔴 CONFIRMED same bug | Empty Extra section + 299.000đ total reproduced identically at desktop size → **not mobile-specific** |
| 11 | Change PTTT: Thẻ ATM (default) → Ví MoMo | browser_click radio | ✅ PASS | — |
| 12 | Verify API call fires on PTTT change | browser_network_requests + browser_network_request #113 | ✅ PASS | `POST /ecp/ordering/public/v1/checkout/payment` fires with body `{"selected_payment_method":"Online","selected_online_method":"MOMO"}`, returns 200 + new token. Followed automatically by `voucher/list` + `voucher/apply` (both 504 Gateway Timeout, ~15s each — recurring known VOU env issue) then `checkout/get` refresh (confirms `selected_online_method` persisted, total re-calculated, unchanged at 299.000đ since no MoMo-specific discount applied in this data) |
| 13 | Final evidence screenshot (mobile, MoMo selected) | browser_take_screenshot | ✅ PASS | `06_payment_momo_selected_mobile.png` |

**Result: 2 CRITICAL bugs found (BUG-007, BUG-008); PTTT→API behavior CONFIRMED WORKING correctly; per-extra quantity/pricing test BLOCKED (cannot be executed — no Extra UI to interact with).**

**Screenshots:** 01_combo-giga_mobile_initial.png · 02_checkout_mobile_initial.png · 03_checkout_step2_mobile.png · 04_payment_page_mobile.png · 05_payment_page_desktop_compare.png · 06_payment_momo_selected_mobile.png

**Locators captured:** see vibe-locators.md (12 web elements ✅ Verified, 1 section 🚫 confirmed-empty, 1 button ⏳ not executed — "Thanh toán" submit, out of scope to avoid creating a real order)

---

## Why the originally requested test scope could not be fully executed

User asked to: (1) chọn nhiều loại Extra + đổi số lượng, (2) verify đơn giá × số lượng từng Extra, (3) verify tổng tiền = gói chính + tổng Extra, (4) đối chiếu tổng tiền giữa các màn hình, (5) verify đổi PTTT có gọi API không.

- (5) was fully testable and PASSED — API confirmed firing correctly on PTTT change.
- (4) was testable without any Extra selected, and revealed a mismatch (BUG-008) — 195.000đ (step 1) vs 299.000đ (step 2), unrelated to Extra selection since none could be made.
- (1), (2), (3) could NOT be executed at all — the Extra selection UI itself never renders (BUG-007), so there is no UI to select extras, change quantities, or verify per-extra amounts. This is documented as the primary blocker.

**Recommendation:** Once Dev fixes BUG-007 (renders the Extra section), re-run vibe-test to complete items (1)-(3) — select multiple Extra types (FPT Play Box 650 qty 1-4, AccessPointAC1200C qty 1-3, plus the 3 single-select extra groups), verify unit_price × quantity per extra in `checkout/get` response, and verify grand_total = sub_total_main + sub_total_required + sub_total_extra matches UI across all screens.
