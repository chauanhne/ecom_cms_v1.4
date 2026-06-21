# Vibe Locators — v1.0 — VR-001 — 2026-06-20

> Captured via **Playwright MCP** (chrome channel) during this run.
> Mark legend: ✅ Verified (MCP snapshot/find + action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see `mcp-session-log.md` (audit trail). Platform: **web**.
> Domains: entry `staging.tongdaiwifi.vn` → checkout `staging.fpt.vn` → gateway `portal-v2-staging.foxpay.vn` (FoxPay).
>
> ⚠️ Implement-automation note: this SPA uses **Ant-Design-style custom dropdowns** — options are virtualized `<p>` rows inside `div[role="dialog"]`, NOT native `<select>`. Province/ward/street pickers open a dialog with a search `<input>`; type to filter (contain), then click the `<p>` whose text === option. Most form inputs are best located by **placeholder** (stable) since `id`s are generated (`_r_o_-form-item` style).

## Page: Product detail (e.g. /thiet-bi-thong-minh/camera-play-4, /dich-vu-so/goi-ultra-fast)

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| Mua ngay button (equipment/digital) | click | getByRole button | name="Mua ngay" | ✅ | click #UF, evaluate #CAM/AP | TC-UF-001, TC-CAM-001, TC-AP-001 |
| Đăng ký ngay (Internet) | click | getByRole button/link | name="Đăng ký ngay" | ✅ | evaluate (INET) | TC-INET-001 |
| Chu kỳ buttons | click | getByRole button | name="1 tháng"/"6 tháng"/"12 tháng"/"13 tháng" | ✅ | snapshot e86/e144 | TC-UF-001, TC-CAM-001 |
| Số lượng + (increment) | click | (button next to qty `<p>`) | qty +/- buttons; minus `[disabled]` at 1 | ✅ | click e157 (CAM) | TC-CAM-001, TC-AP-001 |

## Page: Checkout — single page (UF/CAM/AP) `staging.fpt.vn/checkout/{id}/payment`

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| Họ tên field | type | css placeholder | `input[placeholder="Nhập họ tên"]` (maxLength=100) | ✅ | type e96 (CAM) | COMMON-001/002/003/004, CAM-003 |
| Số điện thoại field | type | css placeholder | `input[placeholder="Nhập số điện thoại"]` (maxLength=10, inputMode=numeric) | ✅ | type e31 (UF) | COMMON-006/007/008/009 |
| Clear icon (per field) | click | getByRole button | name="Clear" | ✅ | click e108 (UF) | COMMON-005 |
| Tỉnh/Thành phố dropdown trigger | click | getByRole button | name="Chọn tỉnh thành phố" (→ shows selected, e.g. "Tây Ninh") | ✅ | click e116 | COMMON-010/011 |
| Province/ward/street search box | type | css | `div[role="dialog"] input` (placeholder "Nhập thông tin") | ✅ | type e205 | COMMON-011/017 |
| Province/ward/street option | click | text match | `div[role="dialog"] p` where text === option (e.g. "Tây Ninh","Xã Hiệp Hòa","Khu vực 3") | ✅ | evaluate selects | COMMON-011/013/017 |
| Phường/Xã dropdown trigger | click | getByRole button | name="Chọn phường/xã" | ✅ | click e254 | COMMON-012/013 |
| Tên đường dropdown trigger | click | getByRole button | name="Chọn tên đường" | ✅ | evaluate | COMMON-016/017 |
| Số nhà field | type | css placeholder | `input[placeholder="Nhập Số nhà"]` (name="detailAddress", maxLength=50) | ✅ | type | COMMON-018/019 |
| Ghi chú field | type | css placeholder | `textarea[placeholder^="Gọi cho tôi trước 30 phút"]` (maxLength=100, optional) | ✅ | evaluate | COMMON-020 |
| "Địa chỉ trước sáp nhập" link (opens popup) | click | text | p/div text="Địa chỉ trước sáp nhập" | ✅ | evaluate | COMMON-024, INET-003, AP-004 |
| Giao hàng label | verify | text | "Thời gian giao hàng dự kiến từ 3 đến 7 ngày" | ✅ | evaluate | CAM-004, AP-004 |
| PTTT radios | click | input[type=radio] by sibling text | "Thẻ ATM" / "Thanh toán khi triển khai" (COD) / "Ví MoMo" / "Thanh toán bằng VietQR" | ✅ | evaluate | COMMON-021, CAM-005, AP-005, INET-010 |
| Tiếp tục / Thanh toán (submit) | click | getByRole button | name="Tiếp tục" (UF/CAM/AP) | ✅ | click e94/e188 | COMMON-007, UF-004, CAM-006, AP-006 |
| Cần thanh toán total | verify | text | `p` "Cần thanh toán" sibling price (e.g. "1.265.000đ") | ✅ | evaluate | CAM-001, AP-001 |
| No-policy dialog | verify | div[role=dialog] | title "Chưa hỗ trợ chính sách!" + body msg | ✅ | snapshot e462 | COMMON-015 |
| No-policy "Đóng" button | click | getByRole button | name="Đóng" (→ redirect homepage) | ✅ | click e470 | COMMON-015 |

## Page: Checkout — Internet 3-step `staging.fpt.vn/checkout/{id}/register` (B1) → `/payment` (B2) → `/completed` (B3)

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| B1 Họ tên / SĐT / address cascade | type/click | (same placeholders as single-page) | — | ✅ | evaluate | INET-002 |
| B1 Tiếp tục | click | getByRole button | name="Tiếp tục" (→ B2 if valid, stays if invalid) | ✅ | evaluate | INET-006/007 |
| B2 payment-plan radio (Trả sau/Trả trước) | click | by text | "Gói Giga - 1 tháng" (trả sau) / "Gói Giga - 3/6/13 tháng" (trả trước) | ✅ | evaluate | INET-008/009 |
| B2 Quay lại | click | text | "Quay lại" (→ B1, keeps data) | ✅ | evaluate | INET-011 |
| B2 Thanh toán (submit COD) | click | getByRole button | name="Thanh toán" (→ B3) | ✅ | evaluate | INET-013 |
| B3 completion status | verify | text | "Hoàn tất đơn hàng" / "Chưa thanh toán" / "Mã đơn hàng: …" | ✅ | evaluate | INET-013 |

## Page: Address-conversion popup "Địa chỉ hành chính cũ" (div[role=dialog])

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| Tỉnh (old) trigger | click | getByRole button (in dialog) | name="Chọn tỉnh thành phố" → "Tây Ninh - Long An" | ✅ | evaluate e153 | COMMON-024 |
| Quận/Huyện trigger | click | getByRole button | name="Chọn quận/huyện" → "Huyện Đức Hòa" | ✅ | evaluate e158 | COMMON-024 |
| Phường/Xã (old) trigger | click | getByRole button | name="Chọn phường/xã" → "Thị trấn Hiệp Hòa" | ✅ | evaluate e163 | COMMON-024 |
| Tên đường (old) trigger | click | getByRole button | name="Chọn tên đường" → "Khu vực 3" | ✅ | evaluate e168 | COMMON-024 |
| "Địa chỉ hành chính mới" (converted) | verify | text in dialog | "Khu vực 3, Xã Hiệp Hòa, Tây Ninh" | ✅ | snapshot e307 | COMMON-024 |
| Xác nhận button | click | getByRole button | name="Xác nhận" ([disabled] until 4 levels convert OK) | ✅ | click e308 | COMMON-024/025/026 |
| Close (X) button | click | getByRole button | aria/text "Close" | ✅ | evaluate | COMMON-027 |

## Page: FoxPay gateway `portal-v2-staging.foxpay.vn/payment/domestic/card`

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| Số thẻ field | type | getByRole textbox | name="Số thẻ" (placeholder "0000 ●●●● ●●00 0000") | ✅ | type e41 | COMMON-022 |
| Tên in trên thẻ field | type | getByRole textbox | name="Tên in trên thẻ" | ✅ | type e54 | COMMON-022 |
| Ngày hiệu lực thẻ field | type | getByRole textbox | name="Ngày hiệu lực thẻ" (MM/YY) — **required, NOT in TC test data** | ✅ | type e82 | COMMON-022 (blocked) |
| Thanh toán {amount} VNĐ button | click | getByRole button | name="Thanh toán 39.900 VNĐ" | ✅ | click e86 | COMMON-022 |
| Invalid-expiry error | verify | text | "Ngày hiệu lực thẻ không hợp lệ" | ✅ | grep snapshot | COMMON-022 (data gap) |

## Navigation Flow (MCP-traversed)

| From | Trigger | To | Verified by |
|------|---------|-----|------------|
| tongdaiwifi product page | MCP click Mua ngay/Đăng ký ngay | staging.fpt.vn checkout | UF/CAM/AP/INET-001 |
| UF/CAM/AP checkout | MCP click Tiếp tục (invalid) | stay (required errors) | UF-004, CAM-006, AP-006, COMMON-007/010 |
| UF checkout | MCP click Tiếp tục (valid) | FoxPay gateway | UF-006 |
| CAM checkout (no-policy addr) | MCP click Tiếp tục | "Chưa hỗ trợ chính sách!" dialog | COMMON-015 |
| No-policy dialog | MCP click Đóng | tongdaiwifi homepage (checkout blocked) | COMMON-015 |
| INET B1 | MCP click Tiếp tục (valid) | INET B2 /payment | INET-007 |
| INET B2 | MCP click Quay lại | INET B1 (data kept) | INET-011 |
| INET B2 | MCP click Thanh toán (COD) | INET B3 /completed ("Chưa thanh toán") | INET-013 |

🚫 NOT FOUND / data gaps:
- FoxPay valid card expiry — not present in TC test data (only card number + OTP) → online-success path uncompletable (COMMON-022, INET-014, AP-008, CAM-008).
- Internet ward data for "Tây Ninh" province → "Không có dữ liệu" (use Hà Nội for INET).
