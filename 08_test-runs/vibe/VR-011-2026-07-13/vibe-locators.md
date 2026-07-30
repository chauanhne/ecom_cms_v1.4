# Vibe Locators — v1.3 (free-test, no formal TC) — VR-011 — 2026-07-13

> Captured via Playwright MCP during this run.
> Mark legend: ✅ Verified · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md
> Platform: web (viewports 390x844 mobile + 1440x900 desktop)
> Scope: exploratory/free-test of "Extra" module on Combo Giga checkout — no TC-MASTER entries exist for this yet.

## Page: Combo Giga detail (/internet/combo-giga)

| Element | Action Used | Locator Strategy | Locator Value | Verified | MCP call ref |
|---------|------------|-----------------|---------------|----------|--------------|
| "Đăng ký ngay" button | click | role+name (accessibility) | button "Đăng ký ngay" (wrapped in link to checkout URL) | ✅ | mcp-log #5 |
| "Nhận thêm trong gói này" section | verify (visual) | accessibility text | heading "Nhận thêm trong gói này" | ✅ | mcp-log #4 |

## Page: Checkout — Đăng ký (staging.fpt.vn/checkout/{id}/register)

| Element | Action Used | Locator Strategy | Locator Value | Verified | MCP call ref |
|---------|------------|-----------------|---------------|----------|--------------|
| Họ tên input | type | role | textbox "Họ tên*" | ✅ | mcp-log #8 |
| Số điện thoại input | type | role | textbox "Số điện thoại*" | ✅ | mcp-log #9 |
| Chọn tỉnh thành phố button | click | role | button "Chọn tỉnh thành phố" | ✅ | mcp-log #10 |
| Tỉnh option "Hà Nội" | click | text (in dialog listbox) | paragraph "Hà Nội" | ✅ | mcp-log #10 |
| Chọn phường/xã button | click | role | button "Chọn phường/xã" | ✅ | mcp-log #11 |
| Phường option "Phường Cầu Giấy" | click | text (in dialog listbox) | paragraph "Phường Cầu Giấy" | ✅ | mcp-log #11 |
| Chọn tên đường button | click | role | button "Chọn tên đường" | ✅ | mcp-log #12 |
| Street option "Cầu Giấy" | click | text exact (in dialog listbox) | paragraph "Cầu Giấy" | ✅ | mcp-log #12 |
| Radio "Nhà riêng"/"Chung cư" | verify | role | radio "Nhà riêng" (checked by default) | ✅ | mcp-log #7 |
| Số nhà input | type | role | textbox "Số nhà*" | ✅ | mcp-log #13 |
| "Tiếp tục" submit button | click | role | button "Tiếp tục" (type=submit) | ✅ | mcp-log #14, #16 |
| Error dialog "Đồng ý" button | click | role | button "Đồng ý" | ✅ | mcp-log #15 |

## Page: Checkout — Thanh toán / Payment (staging.fpt.vn/checkout/{id}/payment)

| Element | Action Used | Locator Strategy | Locator Value | Verified | MCP call ref |
|---------|------------|-----------------|---------------|----------|--------------|
| "Thông tin sản phẩm" section container | verify (DOM) | css (evaluate) | `div[role="radiogroup"]` following `<p>Thông tin sản phẩm</p>` | 🚫 NOT FOUND (empty) | mcp-log #17, #22 — accordion inside has ZERO child items despite API returning extras data |
| Phương thức thanh toán radiogroup | verify | role | radiogroup "Phương thức thanh toán" (contains 4+ visible options + "Xem thêm") | ✅ | mcp-log #17 |
| Radio "Thẻ ATM" | verify default | role | radio "Thẻ ATM 1 khuyến mãi" (checked by default) | ✅ | mcp-log #17 |
| Radio "Ví MoMo" | click | role | radio "Ví MoMo 3 khuyến mãi" | ✅ | mcp-log #26 |
| "Cần thanh toán" total | verify | accessibility text | paragraph showing amount next to "Cần thanh toán" label | ✅ | mcp-log #17, #25 (295→299.000đ observed, see vibe-report) |
| Line item rows (Thông tin thanh toán) | verify | accessibility text | e.g. "Modem wifi 6 băng tần kép - 1 cái" / "FPT Play Box - 1 cái" | ✅ | mcp-log #17 |
| "Thanh toán" submit button | (not clicked — out of scope, would create real order) | role | button "Thanh toán" | ⏳ | not executed this run |

## Navigation Flow (only MCP-traversed flows)

| From | Trigger | To | MCP-verified |
|------|---------|-----|--------------|
| /internet/combo-giga | click "Đăng ký ngay" | staging.fpt.vn/checkout/register/combo-giga → redirects to /checkout/{id}/register | mcp-log #5 |
| /checkout/{id}/register | fill form + click "Tiếp tục" (2nd attempt, 1st timed out) | /checkout/{id}/payment | mcp-log #14–16 |
| /checkout/{id}/payment | click radio "Ví MoMo" | stays on /payment, background API refresh (POST /v1/checkout/payment → /v1/voucher/list [504] → /v1/voucher/apply [504] → /v1/checkout/get) | mcp-log #26–31 |

## API endpoints observed (not UI locators, but relevant for automation/API-level regression)

| Endpoint | Trigger | Result | Note |
|----------|---------|--------|------|
| `POST /ecp/public/v1.1/packages/get` | page load (combo-giga detail → checkout init) | 200 OK | Returns full product + Extra data (product_offering, product_offering_group) — proves Extra data exists server-side |
| `POST /ecp/ordering/public/v1/checkout/address` | click "Tiếp tục" step 1 | Timeout 20002ms (1st attempt) then implied success on retry | Flaky/slow endpoint |
| `POST /ecp/ordering/public/v1/checkout/customer` | click "Tiếp tục" step 1 | Timeout 20001ms (1st attempt) then 200 (retry) | Flaky/slow endpoint |
| `POST /ecp/ordering/public/v1/checkout/payment` | change PTTT radio | 200 OK, body `{"selected_payment_method":"Online","selected_online_method":"MOMO"}` | ✅ Confirms PTTT change DOES call API |
| `POST /ecp/ordering/public/v1/voucher/list` | fires automatically after every checkout/payment call | 504 Gateway Timeout (~15s) | Recurring — matches known VOU env limitation (MASTER-MEMORY C-VOU-011) |
| `POST /ecp/ordering/public/v1/voucher/apply` | fires automatically after every checkout/payment call | 504 Gateway Timeout (~15s) | Recurring — same as above |
| `POST /ecp/public/v1.1/packages/promotions/payment-method` | combo-giga detail page load | CORS blocked, net::ERR_FAILED | Fires on product detail page (before checkout), not on checkout itself |
