# MCP Session Log — VR-002 — 2026-07-06

## Session info
- **Platform:** web (Playwright MCP)
- **Browser backend:** Playwright MCP (chromium)
- **Base URL (entry):** https://staging.tongdaiwifi.vn/internet/goi-giga
- **Checkout host:** https://staging.fpt.vn/checkout/{orderId}/register → /payment
- **Orders created (session):** 0000JG11URA8 (register, expired mid-run), 0000JG1R75GG (register → payment)
- **Pre-flight:** ✅ `browser_navigate` (goi-giga) OK + `browser_snapshot` accessibility tree OK
- **Scope:** TC-CHECKOUT-FULL-v1.3.xlsx (46 TC — COMMON + CO)

## Pre-flight result
| Check | MCP call | Result |
|-------|----------|--------|
| Load base | browser_navigate(goi-giga) | ✅ Title "Gói Giga" |
| Accessibility tree | browser_snapshot | ✅ full tree returned |
| Reach checkout | browser_navigate(checkout register) | ✅ redirected to /checkout/{id}/register |

## Call history (summary — chronological)
| # | MCP method | Args (summary) | Result | TC / purpose |
|--:|-----------|----------------|--------|--------------|
| 1 | browser_navigate | goi-giga detail | OK | pre-flight |
| 2 | browser_snapshot | — | OK | pre-flight tree |
| 3 | browser_navigate | checkout register | OK → /0000JG11URA8/register | reach checkout |
| 4 | browser_snapshot | — | OK | map checkout form |
| 5 | browser_click | Đồng ý (cookie) | OK | dismiss cookie |
| 6 | browser_take_screenshot | 00_checkout_initial | OK | evidence |
| 7 | browser_click | Tiếp tục (empty) | OK | TC-COMMON-002/007/010 trigger |
| 8 | browser_snapshot | — | OK | 3 required errors verified |
| 9 | browser_take_screenshot | empty_required | OK | evidence |
| 10 | browser_type | Họ tên="Nguyen123" | OK | TC-COMMON-003 |
| 11 | browser_type | SĐT="1964633310" | OK | TC-COMMON-008 |
| 12 | browser_snapshot | — | OK | invalid errors verified |
| 13-14 | browser_type | "Nguyen@#" / "096463331a" | OK | TC-COMMON-003/008 variant 2 |
| 15 | browser_snapshot | — | OK | invalid errors verified |
| 16-17 | browser_type | "Nguyen Van A" / "0964633310" | OK | TC-COMMON-001/006 valid |
| 18 | browser_snapshot | — | OK | no-error verified |
| 19 | browser_type | SĐT="096463331" (9) | OK | TC-COMMON-009 |
| 20 | browser_evaluate | read maxLength/value | OK | maxlen name=100 phone=10 note=100 |
| 21 | browser_type slowly | "09646333100" (11) | OK | TC-COMMON-009 truncation |
| 22 | browser_evaluate | read phone value | OK | capped at 10 chars |
| 23 | browser_click | Clear (phone) | OK | TC-COMMON-005 |
| 24 | browser_evaluate | read phone value | OK | emptied |
| 25 | browser_click | Chọn tỉnh thành phố | OK | open province dd |
| 26 | browser_snapshot | — | OK | province list |
| 27 | browser_type | search "Tây" | OK | TC-COMMON-011 filter |
| 28 | browser_snapshot | — | OK | filtered → Tây Ninh |
| 29 | browser_click | Tây Ninh | OK | select province → reveals Phường/Đường/radio/Số nhà |
| 30 | browser_snapshot | — | OK | TC-CO-001 radio + TC-COMMON-012/016/018 errors |
| 31 | browser_take_screenshot | address_fields_revealed | OK | evidence |
| 32 | browser_click | Chọn phường/xã | OK | open ward dd |
| 33 | browser_snapshot | — | OK | ward list |
| 34 | browser_click | Xã Hiệp Hòa | OK | select ward → price 180k→195k |
| 35 | browser_evaluate | read prices/dialogs | OK | price=195k, no policy dialog |
| 36 | browser_take_screenshot | price_changed_195k | OK | TC-COMMON-014 |
| 37 | browser_click | Chọn tên đường | OK | open street dd |
| 38 | browser_snapshot | — | OK | street list scoped to ward |
| 39 | browser_type | search "Khu" | OK | TC-COMMON-017 filter |
| 40 | browser_evaluate | read filtered items | OK | 5 items all "Khu*" |
| 41 | browser_click | Khu vực 3 | OK | select street |
| 42 | browser_type | Số nhà="12A/3 Lê Lợi" | OK | TC-COMMON-019 |
| 43 | browser_evaluate | read Số nhà maxLength | OK | maxlen=50, any chars OK |
| 44 | browser_click | radio Chung cư | OK | TC-CO-002 |
| 45 | browser_snapshot | — | OK | apartment fields shown, Số nhà gone |
| 46 | browser_take_screenshot | apartment_fields | OK | evidence |
| 47-48 | browser_type | Số tầng="12a!" / Số phòng="1b#" | OK | TC-CO-016 |
| 49 | browser_evaluate | read maxLengths | OK | toà/tầng/phòng all maxlen=10 |
| 50 | browser_evaluate | clear tầng/phòng (native) | OK | prep validation |
| 51 | browser_click | Tiếp tục | OK | TC-CO-004/005/006/007 |
| 52 | browser_evaluate | read errors + Tên chung cư | OK | tầng/phòng errors; Tên CC="Nơi khác" (no error) |
| 53 | browser_take_screenshot | apartment_validation | OK | evidence |
| 54 | browser_click | Tên chung cư dropdown | OK | TC-CO-011 |
| 55 | browser_evaluate | read dd items | OK | search present, only "Nơi khác" |
| 56 | browser_click | Nơi khác | OK | select |
| 57 | browser_click | radio Nhà riêng | OK | TC-CO-003 |
| 58 | browser_evaluate | read fields | OK | Số nhà back, apt hidden, no stuck err, data cleared |
| 59 | browser_click | radio Chung cư | OK | TC-CO-015 |
| 60 | browser_evaluate | read fields | OK | apt re-shown, data cleared, no stuck err |
| 61 | browser_click | Địa chỉ trước sáp nhập | OK | open convert popup |
| 62 | browser_snapshot | — | OK | popup 4 dd + Xác nhận disabled |
| 63-72 | browser_click ×5 + evaluate ×4 | select Tây Ninh-Long An > Đức Hòa > TT Hiệp Hòa > Khu vực 3 | OK | TC-COMMON-024 |
| 73 | browser_snapshot | — | OK | "Địa chỉ hành chính mới: Khu vực 3, Xã Hiệp Hòa, Tây Ninh" + Xác nhận enabled |
| 74 | browser_take_screenshot | convert_popup_success | OK | evidence |
| 75 | browser_click | Xác nhận | OK | TC-COMMON-026 |
| 76 | browser_evaluate | popup closed + outer applied | OK | verified |
| 77 | browser_click | Địa chỉ trước sáp nhập (reopen) | OK | prep TC-COMMON-027 |
| 78 | browser_evaluate | popup open | OK | verified |
| 79 | browser_click | Close (X) | OK | TC-COMMON-027 |
| 80 | browser_evaluate | popup closed, addr unchanged | OK | verified |
| 81 | browser_click | radio Nhà riêng | OK | prep valid submit |
| 82 | browser_type | Số nhà="123 Khu vực 3" | OK | valid data |
| 83 | browser_click | Tiếp tục | OK → **order expired dialog** | session timeout |
| 84 | browser_click | Đồng ý (expiry) | OK → homepage | recover |
| 85 | browser_navigate | checkout register (fresh) | OK → /0000JG1R75GG/register | new order |
| 86 | browser_fill_form | name + phone | OK | refill |
| 87-94 | browser_click ×6 | Tây Ninh > Xã Hiệp Hòa > Khu vực 3 + Số nhà | OK | refill address |
| 95 | browser_click | Tiếp tục | OK → **/payment** | reach payment step |
| 96 | browser_snapshot | — | OK | TC-COMMON-028 mirror + TC-COMMON-029 product block |
| 97 | browser_take_screenshot | payment_step | OK | evidence |
| 98 | browser_click | radio COD (Thanh toán khi triển khai) | OK | TC-COMMON-021 |
| 99 | browser_evaluate | read buttons/amount | OK | Thanh toán enabled, Cần thanh toán=299k |
| 100 | browser_take_screenshot | COD_selected | OK | evidence |
| 101 | browser_click | Thanh toán (final submit) | OK → /completed | TC-COMMON-021 (user-authorized STG submit) |
| 102 | browser_evaluate | read completion page | OK | "Chưa thanh toán", order 0000JG1R75GG, phí lắp đặt 299k |
| 103 | browser_take_screenshot | COD_completed | OK | evidence |

## Statistics
- **Total MCP calls:** ~103 (navigate ×4, snapshot ×15, evaluate ×22, click ×41, type ×12, fill_form ×1, screenshot ×9)
- **find/verify via snapshot+evaluate:** all locators MCP-confirmed (accessibility tree + DOM eval)
- **Failures:** 1 non-MCP event — checkout order session **expired** mid-run (order 0000JG11URA8) after ~22 min; recovered by creating fresh order 0000JG1R75GG.
- **Outward action executed (user-authorized, STG):** final "Thanh toán" COD submit → created order `0000JG1R75GG` → /completed "Chưa thanh toán". Staging env — no production impact (per user).
