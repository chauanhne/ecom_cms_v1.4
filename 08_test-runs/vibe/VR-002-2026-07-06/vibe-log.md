# Vibe Test Log — VR-002 — v1.3 — 2026-07-06

> Platform: web (Playwright MCP) · Scope: TC-CHECKOUT-FULL-v1.3.xlsx (46 TC)
> Entry: staging.tongdaiwifi.vn/internet/goi-giga → staging.fpt.vn/checkout/{id}/{register,payment}

## Block A — Thông tin cá nhân

| TC | Steps / Action | Result | Notes |
|----|----------------|--------|-------|
| TC-COMMON-002 | Tiếp tục with empty Họ tên | ✅ PASS | "Vui lòng nhập họ tên." + border đỏ (exact) |
| TC-COMMON-007 | Tiếp tục with empty SĐT | ✅ PASS | "Vui lòng nhập số điện thoại." (exact) |
| TC-COMMON-003 | type "Nguyen123" then "Nguyen@#" | ✅ PASS | both → "Họ tên không hợp lệ." (special chars accepted into field but flagged) |
| TC-COMMON-008 | type "1964633310" then "096463331a" | ✅ PASS | both → "Số điện thoại không hợp lệ." |
| TC-COMMON-001 | type "Nguyen Van A" | ✅ PASS | no error, Clear (x) icon appears |
| TC-COMMON-006 | type "0964633310" | ✅ PASS | no error, Clear (x) icon appears |
| TC-COMMON-004 | name maxlength | ✅ PASS | `maxLength=100` (MCP eval); over-length enforced (see phone test) |
| TC-COMMON-009 | "096463331" (9) then "09646333100" (11) | ✅ PASS | 9→"Số điện thoại không hợp lệ."; 11→truncated to 10 chars (behavioral, slowly-typed) |
| TC-COMMON-005 | click Clear (x) on phone | ✅ PASS | field emptied (value="") |

## Block B — Địa chỉ lắp đặt (dropdowns + validation)

| TC | Steps / Action | Result | Notes |
|----|----------------|--------|-------|
| TC-COMMON-010 | Tiếp tục, no province | ✅ PASS | "Vui lòng chọn tỉnh/thành phố." |
| TC-COMMON-011 | open dd → search "Tây" → select | ✅ PASS | contain-filter → only "Tây Ninh"; select reveals Phường/Xã + Tên đường + radio + Số nhà |
| TC-COMMON-012 | no ward selected | ✅ PASS | "Vui lòng chọn phường/xã." |
| TC-COMMON-016 | no street selected | ✅ PASS | "Vui lòng chọn tên đường." |
| TC-COMMON-017 | open street dd → search "Khu" | ✅ PASS | list scoped to ward; filter → 5 items all "Khu*"; select "Khu vực 3" |
| TC-COMMON-014 | select ward "Xã Hiệp Hòa" | ✅ PASS | Tạm tính **180.000đ → 195.000đ** (QLCS policy API updates price) |
| TC-COMMON-013 | (same select) expect price unchanged | ⚠️ PARTIAL | Mechanism confirmed but Hiệp Hòa **changes** price; need policy-neutral address to show "no change". TC data likely wrong. |
| TC-COMMON-015 | need no-policy address | 🚫 BLOCKED | Hiệp Hòa has policy; no seeded no-policy address → cannot trigger "Chưa hỗ trợ chính sách!"/homepage flow |

## Block C — Số nhà + CO v1.3 radio/apartment

| TC | Steps / Action | Result | Notes |
|----|----------------|--------|-------|
| TC-CO-001 | observe radio + field under it | ✅ PASS | 2 radio "Nhà riêng"(checked default)/"Chung cư"; Số nhà* placeholder "Nhập Số nhà". **CO v1.3 deployed.** |
| TC-COMMON-018 | Số nhà empty (Nhà riêng) | ✅ PASS | "Vui lòng nhập số nhà." |
| TC-COMMON-019 | Số nhà "12A/3 Lê Lợi" + maxlen | ✅ PASS | any chars accepted, no format err, `maxLength=50` |
| TC-CO-002 | select radio "Chung cư" | ✅ PASS | Số nhà hides; appear Tên chung cư*/Tòa nhà/Số tầng*/Số phòng* |
| TC-CO-016 | Số tầng "12a!", Số phòng "1b#" | ✅ PASS | any chars accepted; maxlen=10 applies (C-CO-003 = accept-any branch) |
| TC-CO-008 | Tòa nhà maxlen | ✅ PASS | `maxLength=10` |
| TC-CO-009 | Số tầng maxlen | ✅ PASS | `maxLength=10` |
| TC-CO-010 | Số phòng maxlen | ✅ PASS | `maxLength=10` |
| TC-CO-005 | empty Số tầng + submit | ✅ PASS | "Vui lòng nhập số tầng." |
| TC-CO-006 | empty Số phòng + submit | ✅ PASS | "Vui lòng nhập số phòng." |
| TC-CO-007 | Tòa nhà empty + submit | ✅ PASS | no error on Tòa nhà (optional confirmed) |
| TC-CO-004 | empty Tên chung cư + submit | ❌ FAIL | Tên chung cư **defaults to "Nơi khác"**, no required error. Empty-state unreachable. |
| TC-CO-011 | open Tên chung cư dd, search, select | ⚠️ PARTIAL | dd opens + search present + selectable; but only "Nơi khác" for this address (no seeded apartments) |
| TC-CO-003 | select radio "Nhà riêng" | ✅ PASS | Số nhà reappears; apartment group hidden; no stuck errors; data cleared on toggle |
| TC-CO-015 | toggle radio multiple times | ✅ PASS | hide/show correct; no stuck old errors; data cleared (C-CO-006 = clear) |
| TC-CO-012 | Ghi chú placeholder | ✅ PASS | actual = "Gọi cho tôi trước 30 phút nhé!" — **BA đổi REQ-CO-006 (2026-07-06)** giữ placeholder v1.0, expected đã sync. (Trước đó FAIL vì TC expect placeholder v1.3.) |
| TC-COMMON-020 | Ghi chú placeholder + boundary | ✅ PASS | placeholder = "Gọi cho tôi trước 30 phút nhé!" (**BA đổi REQ-CO-006**, expected synced); maxlength=100 ✓ + optional ✓ |

## Block D — Convert popup "Địa chỉ hành chính cũ"

| TC | Steps / Action | Result | Notes |
|----|----------------|--------|-------|
| TC-COMMON-024 | select 4 levels: Tây Ninh-Long An > Đức Hòa > TT Hiệp Hòa > Khu vực 3 | ✅ PASS | "Địa chỉ hành chính mới: **Khu vực 3, Xã Hiệp Hòa, Tây Ninh**" (exact); Xác nhận **enabled** |
| TC-COMMON-025 | 4 levels non-convertible → stay disabled | ⚠️ PARTIAL | initial disabled state verified; non-convertible-4-level data not available to reproduce |
| TC-COMMON-026 | click Xác nhận | ✅ PASS | popup closes; outer dropdowns applied (Tây Ninh/Xã Hiệp Hòa/Khu vực 3) |
| TC-COMMON-027 | reopen → click X | ✅ PASS | popup closes; address unchanged |

## Block E — Payment step (/payment)

| TC | Steps / Action | Result | Notes |
|----|----------------|--------|-------|
| TC-COMMON-028 | observe "Thông tin lắp đặt" block | ✅ PASS | Họ tên "Nguyen Van A", SĐT "0964633310", Địa chỉ "123 Khu vực 3, Khu vực 3, Xã Hiệp Hòa, Tây Ninh" — mirror OK |
| TC-COMMON-029 | observe product/amount block | ✅ PASS | Gói Giga 1th=195k (trả sau) + 3/6/13th trả trước; 195k = dynamic QLCS price by address |
| TC-COMMON-021 | select COD → click Thanh toán | ✅ PASS | (user-authorized submit on STG) → `/completed`: "Hoàn tất đơn hàng", status **"Chưa thanh toán"** (đúng), Mã đơn hàng 0000JG1R75GG, mirror data đúng. Chi tiết phí: Modem wifi 6=0đ + **Phí lắp đặt 299.000đ** (Internet lần đầu). |
| TC-COMMON-022 | Online (Thẻ ATM) → gateway → success | 🚫 BLOCKED | cần cổng thanh toán thật + thẻ test + OTP |
| TC-COMMON-023 | Online cancel/back → return | 🚫 BLOCKED | cần vào cổng thật rồi hủy |

## Incidents
- **Order expiry:** order `0000JG11URA8` expired mid-run (~22 min of testing) → dialog "Đơn hàng đã hết hạn, vui lòng đặt lại đơn hàng" → Đồng ý → homepage. Recovered by creating fresh order `0000JG1R75GG` and re-filling to reach /payment. (Session-timeout behavior — not a checkout-form defect. Worth noting: long checkout sessions time out.)
