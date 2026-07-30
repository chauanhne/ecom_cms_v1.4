# Vibe Test Report — VR-002 — v1.3 — 2026-07-06

> **Platform:** web (Playwright MCP)
> **Environment:** STG · entry `https://staging.tongdaiwifi.vn/internet/goi-giga` → checkout `https://staging.fpt.vn/checkout/{orderId}/{register|payment}`
> **Scope:** `03_test-cases/v1.3/fragments/TC-CHECKOUT-FULL-v1.3.xlsx` (46 TC — module COMMON checkout + CO v1.3 address type)
> **Service under test:** INET — Gói Giga (net-only), base 180.000đ
> **QC:** GiangDC2

## Summary

| Result | Count | % |
|--------|-------|---|
| ✅ PASS | 36 | 78% |
| ❌ FAIL | 1 | 2% |
| ⚠️ PARTIAL | 3 | 7% |
| 🚫 BLOCKED | 6 | 13% |
| **Total** | **46** | 100% |

> **Update 1:** TC-COMMON-021 (COD) đã submit thật (user-authorized, STG) → PASS: order `0000JG1R75GG` → `/completed` "Chưa thanh toán". Phí lắp đặt Internet lần đầu = 299.000đ.
> **Update 2 (2026-07-06):** TC-CO-012 + TC-COMMON-020 (placeholder Ghi chú) FAIL → **PASS** — **BA đổi REQ-CO-006**: giữ placeholder v1.0 "Gọi cho tôi trước 30 phút nhé!" (bỏ placeholder v1.3 mới). App đúng; TC expected đã sync (3 xlsx + scenario_map + MEMORY).

**Headline:** Checkout form + **CO v1.3 (radio Nhà riêng/Chung cư) IS deployed and works** on STG. All personal-info/address validation, apartment fields, maxlengths, admin-convert popup, dynamic QLCS pricing, and payment-step mirror data verified. 1 open defect (Tên chung cư required-empty unreachable — "Nơi khác" default). Ghi chú placeholder "FAIL" resolved by BA (REQ-CO-006 giữ placeholder v1.0). Integration/no-policy/online-gateway TCs blocked by missing seeded data / real-gateway constraint.

## Locator Coverage

| Pages visited | Elements captured | Verified ✅ | Not found 🚫 | Action withheld ⚠️ |
|--------------|------------------|------------|-------------|---------------------|
| 2 (register, payment) + convert popup | 45+ | 44 | 0 | 1 (final Thanh toán submit) |

→ implement-automation can start immediately — see `vibe-locators.md` / `vibe-locators-latest.md`. NB: Radix UI, match by role+name / placeholder, not by ref.

## ❌ Failed TCs — cần fix app hoặc sửa TC

| TC ID | Failed at | Expected | Actual |
|-------|-----------|----------|--------|
| TC-CO-004 | Tên chung cư bỏ trống → lỗi bắt buộc | border đỏ + "Vui lòng chọn tên chung cư." | Field **defaults to "Nơi khác"** and cannot be emptied → required-error path **unreachable**. Submit with default = no error. App/TC mismatch — clarify whether "Nơi khác" default is intended (if yes, TC-CO-004 is invalid). |

> ✅ **Resolved (2026-07-06):** TC-CO-012 + TC-COMMON-020 trước báo FAIL (placeholder) — **BA đổi REQ-CO-006** giữ placeholder v1.0 "Gọi cho tôi trước 30 phút nhé!" → nay PASS, đã sync expected.

## ⚠️ Partial TCs — cơ chế đúng, sub-case cần data

| TC ID | Verified | Gap |
|-------|----------|-----|
| TC-COMMON-013 | QLCS price API works (price updates per address) | Sample data (Xã Hiệp Hòa) actually **changes** price 180k→195k, so "giá KHÔNG đổi" not demonstrated. Need a policy-neutral address, OR correct the TC data. |
| TC-COMMON-025 | Xác nhận disabled in initial (pre-convert) state | Specific "4 levels selected but non-convertible → still disabled" case not reproduced (no known non-convertible old-address). |
| TC-CO-011 | Dropdown opens + search box present + selection works | For test address only option is "Nơi khác" (no registered apartments). Real apartment list (e.g. "BCC 35 Hồ Học Lãm") is address-dependent — need an address with seeded chung cư data. |

## 🚫 Blocked TCs — ⚠️ KHÔNG automate được lúc này

| TC ID | Blocked at | Reason | Impact |
|-------|-----------|--------|--------|
| TC-COMMON-015 | No-policy address → homepage | Xã Hiệp Hòa HAS policy; no seeded **no-policy** address available | Cần Dev seed 1 địa chỉ no-policy trên QLCS |
| TC-CO-013 | Net + cs KDDA price | Cần env QLCS + seed chung cư có cs KDDA | Cùng blocker C-CO-001/C-VOU-011 |
| TC-CO-014 | Non-net service → cs nhà phố | Entry point là INET (có Net); cần dịch vụ Camera/AP + QLCS | Chạy lại với entry Camera/AP + QLCS |
| TC-CO-017 | No-policy chung cư → dialog "Chưa hỗ trợ chính sách!" | Cần chung cư no-policy trên QLCS | Reuse luồng no-policy COMMON-015 |
| TC-COMMON-022 | Online success → "Đã thanh toán" | Cần **cổng thanh toán bên thứ 3 thật** + thẻ test 9704... + OTP | Không giao dịch cổng thật; cần sandbox gateway |
| TC-COMMON-023 | Online cancel/back → về thanh toán | Cần vào cổng thật rồi hủy | Cùng lý do 022 |

> **TC-COMMON-021 (COD)** → ✅ PASS (đã submit thật, user-authorized STG): PTTT "Thanh toán khi triển khai" → nút Thanh toán → `/completed` "Hoàn tất đơn hàng" status **"Chưa thanh toán"**, Mã đơn `0000JG1R75GG`, mirror data đúng. "Cần thanh toán 299.000đ" = **Phí lắp đặt Internet lần đầu** (Modem wifi 6 = 0đ).

## ✅ Passed TCs (36) — sẵn sàng implement automation

**Thông tin cá nhân (9):** TC-COMMON-001, 002, 003, 004, 005, 006, 007, 008, 009
**Địa chỉ — dropdown/validation (8):** TC-COMMON-010, 011, 012, 014, 016, 017, 018, 019
**Convert popup (3):** TC-COMMON-024, 026, 027
**Ghi chú placeholder (2):** TC-CO-012, TC-COMMON-020 (BA đổi → placeholder v1.0)
**Payment + completion (3):** TC-COMMON-028 (mirror data), 029 (product/amount block, dynamic QLCS price), **021 (COD → hoàn tất "Chưa thanh toán")**
**CO v1.3 address type (11):** TC-CO-001, 002, 003, 005, 006, 007, 008, 009, 010, 015, 016

### Key verified facts
- Error messages match TC expected **exactly**: "Vui lòng nhập họ tên/số điện thoại/số nhà/số tầng/số phòng.", "Vui lòng chọn tỉnh/thành phố|phường/xã|tên đường.", "Họ tên/Số điện thoại không hợp lệ."
- Maxlengths: Họ tên=100, SĐT=10, Số nhà=50, Tòa nhà/Số tầng/Số phòng=10, Ghi chú=100 (all HTML `maxLength`, behaviorally enforced).
- **CO v1.3 radio deployed:** Nhà riêng default → Số nhà*; Chung cư → Tên chung cư*/Tòa nhà/Số tầng*/Số phòng*; toggle hides/shows + clears data + resets validation (C-CO-006 = clear).
- **Dynamic QLCS pricing confirmed:** Xã Hiệp Hòa → 180.000đ → 195.000đ; carried to payment step; COD "Cần thanh toán" 299.000đ.
- **Admin-convert popup** ("Địa chỉ trước sáp nhập"): 4-level old→new convert → "Khu vực 3, Xã Hiệp Hòa, Tây Ninh", Xác nhận enable/apply, X close preserves address.

## Recommendation

- **Automate now:** 33 TCs — locators ready in `vibe-locators.md`.
- **Clarify BA (1 FAIL):**
  - TC-CO-004 → "Nơi khác" là default của Tên chung cư → clarify C-CO (required-empty có tồn tại không?). Nếu default hợp lệ → TC-CO-004 invalid, cần rewrite.
  - ✅ TC-CO-012 / TC-COMMON-020 → đã resolve: BA đổi REQ-CO-006 giữ placeholder v1.0; expected đã sync.
- **Cần data/env (6 BLOCKED + 3 partial):** Dev seed QLCS (no-policy addr, chung cư cs KDDA, chung cư có danh sách), sandbox payment gateway. Re-run TC-CO-013/014 với entry Camera/AP.
- **✅ Đã đóng:** TC-COMMON-021 COD submit thật trên STG (order 0000JG1R75GG) — user-authorized.

## Notes for TC-MASTER sync
- TC-CO-001: placeholder Số nhà thực = "Nhập Số nhà" (TC ghi "Nhập số nhà" — chỉ khác hoa/thường).
- COD label thực = **"Thanh toán khi triển khai"** (TC gọi "COD").
- Payment có thêm gói **trả trước** 3/6/13 tháng (không nêu trong TC) + block voucher VOU.
