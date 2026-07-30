# Vibe Locators — v1.3 — VR-002 — 2026-07-06

> Captured via **Playwright MCP** during this run (browser_snapshot + browser_evaluate).
> Mark legend: ✅ Verified (MCP find+action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see `mcp-session-log.md` (audit trail)
> Platform: **web** · Checkout host: `staging.fpt.vn/checkout/{orderId}/register` and `/payment`

> ⚠️ **Note for implement-automation:** This app renders with Radix UI. Buttons/options are best matched by **role + accessible name** or **placeholder** text; the `f7e*`/`f9e*` refs are per-snapshot and NOT stable. Dropdowns are custom (Radix popover `[role=dialog]`), NOT native `<select>` — options are `<p>` elements clicked by text. Inputs are matched reliably by `placeholder`.

## Page: Checkout — Step 1 "Thông tin đăng ký" (`/{orderId}/register`)

### Block: Thông tin cá nhân
| Element | Action | Strategy | Value | Verified | MCP ref | TC refs |
|---------|--------|----------|-------|----------|---------|---------|
| Họ tên input | type | placeholder | `Nhập họ tên` (maxlength=100) | ✅ | log #10,16 | COMMON-001/002/003/004 |
| Họ tên Clear (x) | click | role/button | `Clear` (nth=0) | ✅ | log #23 | COMMON-005 |
| Số điện thoại input | type | placeholder | `Nhập số điện thoại` (maxlength=10) | ✅ | log #11,17,19,21 | COMMON-006/007/008/009 |
| Số điện thoại Clear (x) | click | role/button | `Clear` (nth=1) | ✅ | log #23 | COMMON-005 |
| Họ tên error | verify | text (p) | `Vui lòng nhập họ tên.` / `Họ tên không hợp lệ.` | ✅ | log #8,12 | COMMON-002/003 |
| SĐT error | verify | text (p) | `Vui lòng nhập số điện thoại.` / `Số điện thoại không hợp lệ.` | ✅ | log #8,12 | COMMON-007/008 |

### Block: Địa chỉ lắp đặt
| Element | Action | Strategy | Value | Verified | MCP ref | TC refs |
|---------|--------|----------|-------|----------|---------|---------|
| Địa chỉ trước sáp nhập (open convert popup) | click | text | `Địa chỉ trước sáp nhập` | ✅ | log #61,77 | COMMON-024~027 |
| Tỉnh/Thành phố dropdown | click | role/button | `Chọn tỉnh thành phố` | ✅ | log #25 | COMMON-010/011 |
| — dropdown search box | type | role/textbox | `Nhập thông tin` (in `[role=dialog]`) | ✅ | log #27 | COMMON-011 |
| — option | click | text in `[role=dialog]` | e.g. `Tây Ninh` | ✅ | log #29 | COMMON-011 |
| Tỉnh error | verify | text (p) | `Vui lòng chọn tỉnh/thành phố.` | ✅ | log #8 | COMMON-010 |
| Phường/Xã dropdown | click | role/button | `Chọn phường/xã` | ✅ | log #32 | COMMON-012 |
| — option | click | text in `[role=dialog]` | e.g. `Xã Hiệp Hòa` | ✅ | log #34 | COMMON-012 |
| Phường/Xã error | verify | text (p) | `Vui lòng chọn phường/xã.` | ✅ | log #30 | COMMON-012 |
| Tên đường dropdown | click | role/button | `Chọn tên đường` | ✅ | log #37 | COMMON-016/017 |
| — search + option | type/click | dialog textbox + text | `Khu` → `Khu vực 3` | ✅ | log #39,41 | COMMON-017 |
| Tên đường error | verify | text (p) | `Vui lòng chọn tên đường.` | ✅ | log #30 | COMMON-016 |
| Radio "Nhà riêng" | click | role/radio | `Nhà riêng` (default checked) | ✅ | log #57,81 | CO-001/003/015 |
| Radio "Chung cư" | click | role/radio | `Chung cư` | ✅ | log #44,59 | CO-002/015 |
| Số nhà input | type | placeholder | `Nhập Số nhà` (maxlength=50) | ✅ | log #42,82 | COMMON-018/019 |
| Số nhà error | verify | text (p) | `Vui lòng nhập số nhà.` | ✅ | log #30 | COMMON-018 |
| Tên chung cư dropdown | click | role/button | `Chọn tên chung cư` (default value shown: `Nơi khác`) | ✅ | log #54 | CO-004/011 |
| Tòa nhà input | type | placeholder | `Nhập tên tòa nhà` (maxlength=10, optional) | ✅ | log #49 | CO-007/008 |
| Số tầng input | type | placeholder | `Nhập số tầng` (maxlength=10) | ✅ | log #47 | CO-005/009/016 |
| Số phòng input | type | placeholder | `Nhập số phòng` (maxlength=10) | ✅ | log #48 | CO-006/010/016 |
| Số tầng error | verify | text (p) | `Vui lòng nhập số tầng.` | ✅ | log #52 | CO-005 |
| Số phòng error | verify | text (p) | `Vui lòng nhập số phòng.` | ✅ | log #52 | CO-006 |
| Ghi chú textarea | type | placeholder | `Gọi cho tôi trước 30 phút nhé!` (maxlength=100) — ✅ đúng (BA đổi REQ-CO-006 giữ v1.0) | ✅ | log #20 | CO-012 / COMMON-020 (PASS) |
| Tiếp tục (submit step 1) | click | role/button | `Tiếp tục` (nth=1 = bottom bar) | ✅ | log #7,51,95 | flow |

### Convert popup: "Địa chỉ hành chính cũ"
| Element | Action | Strategy | Value | Verified | MCP ref | TC refs |
|---------|--------|----------|-------|----------|---------|---------|
| Popup container | verify | role/dialog | heading `Địa chỉ hành chính cũ` | ✅ | log #62,78 | COMMON-024~027 |
| Tỉnh (old) | click | role/button | `Chọn tỉnh thành phố` (in dialog) | ✅ | log #63 | COMMON-024 |
| Quận/Huyện | click | role/button | `Chọn quận/huyện` | ✅ | log #65 | COMMON-024 |
| Phường/Xã (old) | click | role/button | `Chọn phường/xã` | ✅ | log #67 | COMMON-024 |
| Tên đường (old) | click | role/button | `Chọn tên đường` | ✅ | log #69 | COMMON-024 |
| Địa chỉ hành chính mới (result) | verify | text (p) | `Địa chỉ hành chính mới:` + converted value | ✅ | log #73 | COMMON-024 |
| Xác nhận | click | role/button | `Xác nhận` (disabled until convert OK) | ✅ | log #75 | COMMON-024/025/026 |
| Close (X) | click | button in dialog | `Close` | ✅ | log #79 | COMMON-027 |

## Page: Checkout — Step 2 "Thanh toán" (`/{orderId}/payment`)

| Element | Action | Strategy | Value | Verified | MCP ref | TC refs |
|---------|--------|----------|-------|----------|---------|---------|
| Product — Thanh toán trả sau | verify | text | `Gói Giga - 1 tháng` + `195.000đ` | ✅ | log #96 | COMMON-029 |
| Product — trả trước options | verify | role/radio | `Gói Giga - 3/6/13 tháng` (555k/1.110k/2.220k) | ✅ | log #96 | COMMON-029 |
| PTTT Thẻ ATM | verify | role/radio | `Thẻ ATM` (default checked) | ✅ | log #96 | COMMON-022 |
| PTTT COD | click | role/radio | `Thanh toán khi triển khai` | ✅ | log #98 | COMMON-021 |
| PTTT Ví MoMo | verify | role/radio | `Ví MoMo` | ✅ | log #96 | — |
| PTTT VietQR | verify | role/radio | `Thanh toán bằng VietQR` | ✅ | log #96 | — |
| PTTT Xem thêm | verify | role/button | `Xem thêm` | ✅ | log #96 | — |
| Mirror — Họ tên | verify | text (p) | `Nguyen Van A` | ✅ | log #96 | COMMON-028 |
| Mirror — Số điện thoại | verify | text (p) | `0964633310` | ✅ | log #96 | COMMON-028 |
| Mirror — Địa chỉ | verify | text (p) | `123 Khu vực 3, Khu vực 3, Xã Hiệp Hòa, Tây Ninh` | ✅ | log #96 | COMMON-028 |
| Voucher input (VOU) | verify | placeholder | `Nhập mã ưu đãi` + `Chọn ưu đãi` | ✅ | log #96 | (VOU module — out of scope) |
| Cần thanh toán | verify | text | `(Đã bao gồm VAT)` + amount (COD=299.000đ = phí lắp đặt Internet lần đầu) | ✅ | log #99 | COMMON-021 |
| Thanh toán (submit final) | click | role/button | `Thanh toán` (exact, last-in-DOM; enabled after PTTT selected) | ✅ | log #101 | COMMON-021 |

## Page: Checkout — Step 3 "Hoàn tất đơn hàng" (`/completed`)
| Element | Action | Strategy | Value | Verified | MCP ref | TC refs |
|---------|--------|----------|-------|----------|---------|---------|
| Completion status | verify | text | `Hoàn tất đơn hàng` + `Chưa thanh toán` (COD) | ✅ | log #102 | COMMON-021 |
| Mã đơn hàng | verify | text | `Mã đơn hàng: 0000JG1R75GG` | ✅ | log #102 | COMMON-021 |
| Phí breakdown | verify | text | `Modem wifi 6 - 1 cái 0đ` + `Phí lắp đặt 299.000đ` | ✅ | log #102 | COMMON-021/029 |

## Navigation Flow (MCP-traversed)
| From | Trigger | To | MCP-verified |
|------|---------|-----|--------------|
| tongdaiwifi goi-giga detail | link "Đăng ký ngay" (href) | staging.fpt.vn/checkout/{id}/register | pre-flight |
| /register (valid form) | click Tiếp tục | /payment | log #95 |
| /register (expired order) | click Tiếp tục | dialog "Đơn hàng đã hết hạn" → homepage | log #83,84 |
| /register (empty) | click Tiếp tục | stays /register + inline errors | log #7 |
| select province | (auto) | reveals Phường/Xã + Tên đường + radio + Số nhà | log #29 |
| select ward Xã Hiệp Hòa | (auto QLCS) | Tạm tính 180.000đ → 195.000đ | log #34 |
| /payment (COD selected) | click Thanh toán | /completed ("Chưa thanh toán") | log #101 |
