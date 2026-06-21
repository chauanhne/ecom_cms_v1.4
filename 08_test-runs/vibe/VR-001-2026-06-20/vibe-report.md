# Vibe Test Report — VR-001 — v1.0 — 2026-06-20

> Platform: **web** (Playwright MCP, chrome channel)
> Environment: STG — https://staging.tongdaiwifi.vn/ → checkout staging.fpt.vn → gateway FoxPay staging
> Total TCs: **68** (ALL, user-confirmed scope) · QC: GiangDC2
> Pre-flight MCP: ✅ PASS · MCP responsive entire run (~98 calls, no disconnects)

## Summary

| Result | Count | % |
|--------|------:|--:|
| ✅ PASS | 47 | 69% |
| ⚠️ PARTIAL / PROVEN / INCONCLUSIVE / COVERED | 14 | 21% |
| 🚫 BLOCKED | 4 | 6% |
| ⏳ NOT TESTED | 3 | 4% |

By module: COMMON 22✅/2🚫/2⚠️/1⏳ · UF 5✅/1⚠️/2⏳ · INET 10✅/3⚠️/1🚫/1⚠️ · AP 6✅/2⚠️/1🚫 · CAM 4✅/4⚠️/1🚫

## ★ Key findings (high value)

1. **BLOCKER C-COMMON-001 RESOLVED** — the TC-COMMON-015 "no policy" message (was "(bổ sung sau)") now exists on staging:
   - Dialog title: **"Chưa hỗ trợ chính sách!"**
   - Body: *"Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn. Mọi thắc mắc, vui lòng liên hệ 1900 6600 để được giải đáp. Xin cảm ơn!"*
   - Behavior: "Đóng" → redirect homepage, checkout blocked. → **analyze-requirements should update SC-COMMON-015 expected** + close C-COMMON-001.

2. **COD completion message captured** (SC-INET-013): *"Đơn hàng đã đăng ký thành công. Kỹ thuật viên FPT Telecom sẽ liên hệ triển khai dịch vụ trong 8h - 12h. Mọi thắc mắc, vui lòng liên hệ 19006600 để được giải đáp, Xin cám ơn."*

3. **Test-data gaps to fix (block 4 P1 TCs):**
   - **Online card payment** (COMMON-022, INET-014, AP-008, CAM-008): FoxPay gateway requires a **card expiry MM/YY** that the TC test data omits (only card 9704000000000018 + OTP given). → add a valid staging test-card expiry to `test_data_catalog.md`.
   - **Internet ward coverage**: province "Tây Ninh" → "Không có dữ liệu" for Giga wards. Use **Hà Nội** addresses for INET test data.
   - **COMMON-014** needs a documented address whose policy *changes* the price (none specified).

4. **Possible defects / watch items:**
   - Camera qty bundle pricing: 1 unit 640.000đ, 2 units 1.100.000đ (2nd unit +460k, not +640k) — confirm intended.
   - Transient toast "Hệ thống đang gặp sự cố. Vui lòng thử lại sau." on INET B3 completed page (order still created).
   - A stray 2nd browser tab (Google/Gemini sign-in) opened during the session — origin unclear; worth checking for an unexpected redirect/popup on checkout.

## Locator Coverage

| Pages visited | Element groups captured | Verified ✅ | Data gaps 🚫 |
|---------------|------------------------|------------|-------------|
| 6 (product, single-checkout, INET B1/B2/B3, popup, FoxPay) | ~35 elements | ~33 | 2 (card expiry, Tây Ninh wards) |

→ implement-automation can start from `vibe-locators-latest.md`. Note the **custom dialog-based dropdowns** (not native select) — see locator file header.

## Blocked TCs — ⚠️ cần test data / app state

| TC ID | Blocked at | Reason | Action |
|-------|-----------|--------|--------|
| COMMON-022 / INET-014 / AP-008 / CAM-008 | FoxPay gateway | Missing valid card expiry (MM/YY) in test data | Add expiry to test_data_catalog |
| COMMON-014 | ward select | No address with price-changing policy documented | Provide test address |
| UF-005 / INET-012 (policy branch) | Thanh toán | Needs policy-inactive backend state | Backend setup |
| UF-008 | — | Navigation TC not exercised | Quick follow-up |

## Inconclusive (online-fail / cancel) — need gateway X-cancel

COMMON-023, INET-015, AP-009, CAM-009 — browser-back loops on gateway loading; retest via gateway's own cancel/X.

## Passed TCs — ready for implement-automation (47)

All COMMON validation (name/phone/address/popup), UF flow + online-only PTTT, INET 3-step incl COD completion, AP/CAM detail→checkout + amount reconciliation + COD/Online PTTT. Locators captured & MCP-verified.

## Recommendation

- **Automate now:** 47 PASS TCs — locators ready in `vibe-locators-latest.md`.
- **Fix test data first (4 P1):** add staging card expiry → unblocks all 4 online-success TCs. Switch INET test addresses to Hà Nội.
- **Update requirements:** apply captured TC-COMMON-015 + SC-INET-013 messages; close blocker C-COMMON-001.
- **Verify with BA/dev:** Camera 2-unit bundle price; INET B3 transient error toast.
