# Vibe Locators — MERGED (latest) — VR-001 (v1.0) + VR-002 (INET) + VR-003 (CAM) + VR-004 (COMMON+CO regression on Camera) + VR-005+VR-006+VR-007+VR-008 (PROMO admin) + VR-009 (PTTT admin, free-test) + VR-010 (Gói bán/PKG admin, free-test) + VR-011 (Extra module, Combo Giga checkout, free-test) + VR-018 (PROMO admin, targeted regression + GO/NO-GO) + VR-019 (module FPTID, PARTIAL — blocked bởi thiếu credential) — updated 2026-08-11

> ✅⚠️ VR-019 update (2026-08-11, FINAL): module **FPTID** (Đăng nhập/Đăng xuất qua FPT ID) — **8/8 TC PASS** sau 2 lượt chạy trên `https://uat.fpt.vn/`. Lượt 1: TC_10.2 FAIL 3/3 lần (login OTP hợp lệ nhưng callback trả về HTTP 500, `chrome-error://` title "staging.fpt.vn"), chặn 5 TC phụ thuộc. Đã thử `https://beta.fpt.vn/` nhưng SSO redirect sang `accounts.fpt.vn` (không phải `-stag`) khiến OTP test bị từ chối — không dùng. **Lượt 2 (rerun toàn bộ theo yêu cầu user, session mới): TC_10.2 PASS, cả 8 TC PASS** (login Account A "CAO VAN KHANG" + Account B "NGUYỄN VĂN VẬN", logout, reload, back đều đúng). **⚠️ Kết luận: HTTP 500 là lỗi FLAKY/transient, không phải deterministic** — khuyến nghị theo dõi thêm, không coi module đã ổn định tuyệt đối. Domain SSO thật = `accounts-stag.fpt.vn`. ⚠️ Base URL cuối = `uat.fpt.vn` (khác `staging.tongdaiwifi.vn` chính thức) — cần BA xác nhận domain đúng. Xem chi tiết cuối file.
> 🟡 VR-018 update (2026-07-17): recheck có mục tiêu module PROMO (Danh sách/Tạo mới/Sửa 1/Sửa nhiều) trên data MỚI (id=74,75) theo yêu cầu user. **BUG-001 và BUG-003 (cả 2 P1 Critical) confirmed vẫn Fixed lần 2** (retest độc lập, khác record so với VR-014). BUG-004 vẫn Fixed. **BUG-005 (P3) và BUG-013 (P2) vẫn Open, tái hiện y hệt.** Kết luận: 🟡 **GO có điều kiện lên production** — xem chi tiết cuối file.

> **Merged file for implement-automation.** VR-002 (2026-07-06) section appended at bottom covers INET checkout register-step + CO v1.3 (radio Nhà riêng/Chung cư) + admin-convert popup + payment-step mirror. VR-001 section below is v1.0 (product detail + UF/CAM/AP checkout). VR-005+VR-006+VR-007+VR-008 (2026-07-10, bottom) cover **admin Product Hub — module PROMO** (khác domain/khác app hoàn toàn với customer checkout ở trên). VR-009 (2026-07-10) cover **admin Product Hub — module PTTT "Ưu đãi PTTT"** (`/content/checkout`) — free-test, module chưa có TC chính thức. VR-010 (2026-07-10, cuối file) cover **admin Product Hub — module "Gói bán" (PKG)** (`/content/sales-package`) — free-test, module chưa có TC chính thức. VR-011 (2026-07-13, cuối file) cover **customer checkout — module "Extra"** trên gói Combo Giga (`/internet/combo-giga`) — free-test, module chưa có TC chính thức.
> 🔴🔴🔴 VR-011 update: **1 CRITICAL bug — BUG-007 (Extra selection UI hoàn toàn rỗng, cả mobile lẫn desktop, dù API có đủ data).** Phần lớn phạm vi test Extra (chọn nhiều loại + đổi số lượng + verify đơn giá) BỊ CHẶN do BUG-007. PTTT change → API call đã CONFIRMED hoạt động đúng (`checkout/payment` fires correctly). ~~BUG-008 (tổng tiền không khớp 195.000đ → 299.000đ)~~ **❌ RETRACTED 2026-07-15** — user xác nhận đây là rule Trả sau (không tính phí dịch vụ, thu phí lắp đặt 299.000đ thay thế), không phải bug. Xem chi tiết cuối file.
> 🔴🔴🔴 VR-009 update: **CRITICAL — HTML injection (BUG-006)** qua trường Mô tả PTTT vỡ thuộc tính `data-initial-payment-methods='...'` (dấu nháy đơn) → rò rỉ JSON nội bộ + mất Kênh bán trên form Sửa. Cùng root-cause class với BUG-001 nhưng module khác + record **tự phục hồi được** (không như BUG-001). Xem chi tiết cuối file.
> 🟢 VR-010 update: **KHÔNG phát hiện bug injection** ở module Gói bán — trái ngược BUG-001/BUG-006. Toàn bộ Tag line/Đặc quyền/Mô tả card gói (rich-text Quill) xử lý payload XSS AN TOÀN (kể cả synthetic paste). Run bị cắt ngắn giữa chừng do dấu hiệu có phiên/tester khác dùng chung STG đồng thời (tab tự điều hướng sang module khác, 502/connection-refused transient). Xem chi tiết cuối file.
> ⚠️ VR-002 update: "Tây Ninh" province ward data **now populated** (VR-001's "use Hà Nội for INET" note is stale — Tây Ninh > Xã Hiệp Hòa > Khu vực 3 works).
> ⭐ VR-005 update: **RISK-PROMO-01 RESOLVED** — admin Product Hub URL xác nhận `http://ecp-stag.fpt.net/`, login + module "Ưu đãi gói bán" hoạt động.
> ✅ VR-006 update: TC-PROMO-030 re-checked — Chu kỳ mặc định chỉ 1 dòng trống (không phải 13 dòng như rule cũ). **QC xác nhận 2026-07-10: rule "default 13 dòng" đã bị BỎ** — hành vi "1 dòng, tự thêm" là ĐÚNG. SC-PROMO-030 = PASS.
> 🔴🔴🔴 VR-007 update: **CRITICAL — Stored XSS + hỏng record vĩnh viễn qua UI** khi Tag line/Nội dung ưu đãi chứa `<`, `>`, `"`. Record id=21 (STG) hiện hỏng không sửa được qua UI. Xem chi tiết cuối file — **KHÔNG dùng ký tự HTML đặc biệt trong test data automation cho tới khi Dev fix.**
> 🔴🔴🔴 VR-008 update (retest + free-test security/experience theo yêu cầu user): **BUG-001 (XSS) vẫn Open, KHÔNG fix**, phạm vi mở rộng ≥4 record hỏng (21,23,24,25). **MỚI phát hiện thêm 1 bug nghiêm trọng khác (PLAUSIBLE, cần re-verify): Sửa 1 record chỉ đổi Tag line (không đụng Gói tính cước/Chu kỳ) → Lưu "thành công" nhưng server âm thầm ghi đè `Cycles` thành mảng RỖNG — mất sạch Gói tính cước/Chu kỳ/Tag line/Nội dung, không cảnh báo gì.** Cũng phát hiện: thiếu HTTP security headers (X-Frame-Options/CSP/X-Content-Type-Options/HSTS); session cookie HttpOnly (positive); API list đòi hỏi auth đúng (401, positive); search box kháng SQLi/XSS (positive). ⚠️ **Correction:** claim ban đầu "Tag line/Nội dung ưu đãi required nhưng chấp nhận whitespace" đã bị **RETRACT** — 2 field này thực ra optional (REQ-PROMO-021/022), user đã chỉ ra lỗi phân tích này. Xem chi tiết `VR-008-2026-07-10/vibe-report.md`.

# ── VR-001 (v1.0) ──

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

---

# ── VR-002 (v1.3 checkout — INET goi-giga) ── 2026-07-06

> Captured via **Playwright MCP**. Checkout host `staging.fpt.vn/checkout/{orderId}/{register,payment}`. Radix UI — match by role+name / placeholder; dropdown options are `<p>` in `[role=dialog]` clicked by text. See `VR-002-2026-07-06/vibe-locators.md` for full detail.

## Page: Checkout Step 1 "Thông tin đăng ký" (`/register`)
| Element | Action | Strategy | Value | Verified | TC refs |
|---------|--------|----------|-------|----------|---------|
| Họ tên | type | placeholder | `Nhập họ tên` (maxlen 100) | ✅ | COMMON-001~005 |
| Số điện thoại | type | placeholder | `Nhập số điện thoại` (maxlen 10) | ✅ | COMMON-006~009 |
| Clear (x) icons | click | role/button name=`Clear` (nth by field) | — | ✅ | COMMON-005 |
| Tỉnh/Thành phố | click | role/button `Chọn tỉnh thành phố` | dialog + search `Nhập thông tin` + `<p>` option | ✅ | COMMON-010/011 |
| Phường/Xã | click | role/button `Chọn phường/xã` | dialog + `<p>` option | ✅ | COMMON-012 |
| Tên đường | click | role/button `Chọn tên đường` | dialog + `<p>` option (scoped to ward) | ✅ | COMMON-016/017 |
| Radio Nhà riêng | click | role/radio `Nhà riêng` (default checked) | — | ✅ | CO-001/003/015 |
| Radio Chung cư | click | role/radio `Chung cư` | — | ✅ | CO-002/015 |
| Số nhà | type | placeholder `Nhập Số nhà` (maxlen 50, Nhà riêng only) | — | ✅ | COMMON-018/019 |
| Tên chung cư | click | role/button `Chọn tên chung cư` (default value `Nơi khác`) | dialog + search | ✅ | CO-004/011 |
| Tòa nhà | type | placeholder `Nhập tên tòa nhà` (maxlen 10, optional) | — | ✅ | CO-007/008 |
| Số tầng | type | placeholder `Nhập số tầng` (maxlen 10) | — | ✅ | CO-005/009/016 |
| Số phòng | type | placeholder `Nhập số phòng` (maxlen 10) | — | ✅ | CO-006/010/016 |
| Ghi chú | type | placeholder `Gọi cho tôi trước 30 phút nhé!` (maxlen 100) — ✅ đúng (BA giữ v1.0, REQ-CO-006) | — | ✅ | CO-012/COMMON-020 (PASS) |
| Tiếp tục (submit) | click | role/button `Tiếp tục` (nth=1 bottom) | — | ✅ | flow |

Error texts (verify by `<p>` text): `Vui lòng nhập họ tên.` · `Họ tên không hợp lệ.` · `Vui lòng nhập số điện thoại.` · `Số điện thoại không hợp lệ.` · `Vui lòng chọn tỉnh/thành phố.` · `Vui lòng chọn phường/xã.` · `Vui lòng chọn tên đường.` · `Vui lòng nhập số nhà.` · `Vui lòng nhập số tầng.` · `Vui lòng nhập số phòng.`

## Convert popup "Địa chỉ hành chính cũ" (open via text `Địa chỉ trước sáp nhập`)
| Element | Action | Strategy | Verified | TC refs |
|---------|--------|----------|----------|---------|
| 4 cascading dd | click | role/button `Chọn tỉnh thành phố`/`Chọn quận/huyện`/`Chọn phường/xã`/`Chọn tên đường` (in dialog) | ✅ | COMMON-024 |
| Địa chỉ hành chính mới (result) | verify | `<p>` `Địa chỉ hành chính mới:` + value | ✅ | COMMON-024 |
| Xác nhận | click | role/button `Xác nhận` (disabled until convert OK) | ✅ | COMMON-024/025/026 |
| Close | click | button `Close` in dialog | ✅ | COMMON-027 |

## Page: Checkout Step 2 "Thanh toán" (`/payment`)
| Element | Action | Strategy | Verified | TC refs |
|---------|--------|----------|----------|---------|
| PTTT COD | click | role/radio `Thanh toán khi triển khai` | ✅ | COMMON-021 |
| PTTT Thẻ ATM (default) | verify | role/radio `Thẻ ATM` | ✅ | COMMON-022 |
| PTTT MoMo/VietQR/Xem thêm | verify | role/radio+button | ✅ | — |
| Product trả sau/trả trước | verify | role/radio `Gói Giga - {1,3,6,13} tháng` | ✅ | COMMON-029 |
| Mirror data | verify | `<p>` Họ tên/SĐT/Địa chỉ | ✅ | COMMON-028 |
| Voucher (VOU) | — | placeholder `Nhập mã ưu đãi` + `Chọn ưu đãi` | ✅ (out of scope) | VOU |
| Thanh toán (final submit) | click | role/button `Thanh toán` (exact, last-in-DOM) → /completed | ✅ | COMMON-021 |
| B3 completion (/completed) | verify | text `Hoàn tất đơn hàng` + `Chưa thanh toán` (COD) + `Mã đơn hàng` | ✅ | COMMON-021 |

## Navigation (VR-002)
- goi-giga detail → link "Đăng ký ngay" → `/checkout/{id}/register`
- select province → reveals ward/street/radio/Số nhà
- select ward Xã Hiệp Hòa → QLCS price 180.000đ→195.000đ (dynamic)
- valid form → Tiếp tục → `/payment`
- ⚠️ long session → order expires → dialog "Đơn hàng đã hết hạn" → homepage

🚫 Data/env gaps (VR-002): no-policy address (COMMON-015/CO-017), chung cư cs KDDA (CO-013), non-net service cs nhà phố (CO-014), sandbox payment gateway (COMMON-022/023), seeded apartment list for Tên chung cư (CO-011).

---

# ── VR-003 (module CAM — camera-play-4) ── 2026-07-06

> Camera = device → **single-page checkout** (`/checkout/{id}/payment` directly via "Mua ngay"). See `VR-003-2026-07-06/vibe-locators.md` for full detail.

## Camera detail (`/thiet-bi-thong-minh/camera-play-4`)
| Element | Strategy | Value | Verified |
|---------|----------|-------|----------|
| Gói lưu trữ | role/button | `3D FPT Camera Only` / `7D Only` | ✅ |
| Chu kỳ | role/button | `6 tháng` / `12 tháng` | ✅ |
| Số lượng +/- | button next to qty `<p>` | minus `[disabled]` at 1 | ✅ |
| Mua ngay | role/button | `Mua ngay` → /checkout/{id}/payment | ✅ |
| Đăng ký ngay href | link | `...checkout/register/camera-play-4?...products=2091:{qty}&extras=1984:{qty}:{cycle}` | ✅ |

## Camera checkout single-page
- Same COMMON/CO locators as VR-002 payment step (name/phone placeholder, Tỉnh/Phường/Đường dropdowns, radio Nhà riêng/Chung cư, Số nhà, PTTT radios).
- Mirror block heading = **`Thông tin khách hàng`** (device/UF/AP/CAM) — cf. INET `Thông tin lắp đặt`.
- Delivery label: `Thời gian giao hàng dự kiến từ 3 đến 7 ngày`.
- Breakdown: `FPTCameraPlay4 - N cái` + `Phí triển khai/lắp đặt Camera - N cái` + `3D FPT Camera Only - N tháng xN`.
- VOU auto-voucher active on Camera (`-44.000đ`, `Chọn ưu đãi (N)`).

## ⭐ No-policy dialog (verified VR-003 — unblocks COMMON-015/CO-017)
| Element | Strategy | Value | Verified |
|---------|----------|-------|----------|
| Dialog | role/dialog h2 | `Chưa hỗ trợ chính sách!` | ✅ |
| Message | text | `Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn. Mọi thắc mắc, vui lòng liên hệ 1900 6600 để được giải đáp. Xin cảm ơn!` | ✅ |
| Đóng | role/button `Đóng` → homepage | | ✅ |

Nav: camera detail → Mua ngay → /payment ; submit no-policy addr → dialog → Đóng → homepage.
🚫 gaps: địa chỉ có cs nhà phố cho Camera (CAM-007, CO-014 completion), sandbox gateway (CAM-008/009).
⚠️ Automation: clear cookies/localStorage giữa test — session giữ cart/đơn cũ → autofill sai + /checkout/create 400. Policy theo từng dịch vụ (Camera ≠ INET tại cùng địa chỉ).

---

# ── VR-004 (COMMON+CO regression on Camera @HCM An Đông) ── 2026-07-06

> Full COMMON+CO re-verified on Camera single-page with a **policy address** (12, Nghĩa Thục, Phường An Đông, Hồ Chí Minh). All locators identical to VR-002/VR-003. Deltas below.

- **CO-011 real apartment list** (address-dependent): `[role=dialog] <p>` options e.g. `BCC Ngô Quyền`, `BCC Sư Vạn Hạnh`, `CC An Bình`, `Windsor Plaza Hotel` (~38) + `Nơi khác`; search `[role=dialog] input` "BCC"→5. ✅
- **Camera COD completes** at policy address → `/completed`: `Hoàn tất đơn hàng` + `Chưa thanh toán` + `Mã đơn hàng: 0000JG730X34` + `12, Nghĩa Thục, Phường An Đông, Hồ Chí Minh`. ✅ (CAM-007/CO-014)
- Breakdown (policy addr): `FPTCameraPlay4 550.000đ` + `Phí triển khai/lắp đặt 165.000đ` + `3D FPT Camera Only 6 tháng x1 240.000đ` − voucher `44.000đ` = `911.000đ`.
- ⭐ **Policy = per-service + per-address:** Camera completes @HCM An Đông but no-policy @Tây Ninh/Bắc Ninh; INET completes @Tây Ninh Hiệp Hòa. Automation: pick address per service.

---

# ── VR-005 (admin Product Hub — module PROMO) ── 2026-07-10

> Domain hoàn toàn khác khách hàng: **`http://ecp-stag.fpt.net/`** (admin ECP, không phải staging.tongdaiwifi.vn). Login required (`Test003@fpt.com`). Framework: jQuery + select2 (multi-select dropdowns) — KHÔNG phải Radix UI như checkout khách hàng. Element lookup chủ yếu qua `role` + `name`; select2 chip-remove phải dùng `browser_evaluate` click `.select2-selection__choice__remove` (Escape/outside-click không luôn đóng được popup select2). Xem `VR-005-2026-07-10/vibe-locators.md` để có bảng đầy đủ.

## Login (`/login?ReturnUrl=%2F`)
| Element | Strategy | Value | Verified |
|---------|----------|-------|----------|
| Email/Username | role/textbox | `Enter your email or username` | ✅ |
| Password | role/textbox | `******` | ✅ |
| Login button | role/button | `login` | ✅ |

## Danh sách Ưu đãi gói bán (`/content/sales-package/promotion-content`)
| Element | Strategy | Value | Verified |
|---------|----------|-------|----------|
| Menu path | role/link | ` Quản lý nội dung` → ` Ưu đãi gói bán` | ✅ |
| Gói bán filter | role/searchbox | `Lọc theo gói bán` (select2 multi, realtime, popup stays open) | ✅ |
| Loại gói filter | role/combobox | `Tất cả loại gói` (single-select: AP/F-Safe/FPT Camera/FPT Medicare/FPT Play/FPT Smart Home/Hyperfast/Internet/Smart Tivi/Ultrafast) | ✅ |
| Loại sản phẩm filter | role/combobox | `Tất cả loại sản phẩm` (Dịch vụ/Thiết bị) | ✅ |
| Dịch vụ filter | role/searchbox | `Chọn dịch vụ` (20 services, multi) | ✅ |
| **Nhóm dịch vụ filter** | role/searchbox | `Chọn nhóm dịch vụ` — ⚠️ đây chính là field cascade-theo-Service mà TC gọi nhầm là "SKU" | ✅ |
| Tìm kiếm button | role/button | `Tìm kiếm` | ✅ |
| Header checkbox (select-all) | css | `#promotionCheckAll` | ✅ |
| Bulk "Chỉnh sửa" button | role/button | ` Chỉnh sửa` (disabled trừ khi tick ≥1 dòng cùng Loại gói) | ✅ |
| Row edit icon | role/link title | `Cập nhật` → `/edit/{id}` | ✅ |
| Page size | css | `#ddlPageSize` (10/20/50 Trang) | ✅ |
| "+ Tạo mới" | role/link | `+ Tạo mới` → `/create` | ✅ |

## Tạo mới / Chỉnh sửa (`/create`, `/edit/{id}`, `/edit-multiple?ids=...`)
| Element | Strategy | Value | Verified |
|---------|----------|-------|----------|
| Loại gói* | role/combobox | `Chọn loại gói sản phẩm` (6 options khi tạo mới) | ✅ |
| Gói bán* | role/searchbox | `Chọn gói bán` — **disabled cho tới khi chọn Loại gói**, cascade đúng theo Loại gói | ✅ |
| Kênh bán* | css | `#channelSelect` (native `<select multiple>` ẩn sau select2) — **disabled + 0 option nếu gói đã dùng hết mọi kênh (BR-06)**, enable + N option còn lại nếu chưa dùng hết | ✅ |
| Tab "SKU Main" / "SKU Require&Extra" | role/button (tablist) | tab 2 luôn `[disabled]` | ✅ — ⚠️ tên tab thực tế KHÁC MEMORY đã chốt ("Gói bán"/"SKU") |
| Sản phẩm cell (row config) | role/cell | text tĩnh `"Gói"` — không hiện chi tiết SKU dù data lưu đúng | ✅ (không tương tác được) |
| Gói tính cước combobox | role/combobox | rỗng → `Trả trước`/`Trả sau` (enable nếu Dịch vụ, disable nếu Thiết bị) | ✅ |
| Chu kỳ combobox | role/combobox | rỗng → `1 tháng`..`36 tháng`; option đã dùng ở dòng khác có `[disabled]` (không ẩn hẳn) | ✅ |
| Tag line | role/textbox | `Nhập tag line` | ✅ |
| Nội dung ưu đãi | role/textbox | `Nhập nội dung ưu đãi` | ✅ |
| "Thêm chu kỳ" | role/button | ` Thêm chu kỳ` (auto-default sang tháng kế tiếp chưa dùng) | ✅ |
| Lưu / Hủy | role/button | `Lưu` / `Hủy` | ✅ (Lưu verified end-to-end; Hủy chưa test) |
| Validation dialog | role/dialog | heading `Thông Báo` + text "Vui lòng kiểm tra lại các trường bắt buộc và chu kỳ ưu đãi." + button `Thoát!` | ✅ |
| Inline required error | text | `Trường này là bắt buộc.` (dưới mỗi field required) | ✅ |
| No-result popup (Gói bán search) | text | `Không tìm thấy kết quả` — ⚠️ thiếu chữ "phù hợp" so với TC | ✅ |

## Navigation (VR-005)
- `/login` → submit → `/` (Dashboard)
- `/` → click "Ưu đãi gói bán" → `/content/sales-package/promotion-content`
- list → "+ Tạo mới" → `/create`
- list → icon Chỉnh sửa dòng → `/edit/{id}`
- list → tick ≥2 dòng cùng Loại gói + "Chỉnh sửa" → `/edit-multiple?ids=x,y`
- `/create` → Lưu (hợp lệ) → list (record mới ở đầu, sort theo Thời gian cập nhật)

🚫 Chưa test / data gaps (VR-005): account thiếu quyền (TC-020), mock lỗi server (TC-021), xoá hết DB để test empty-state (TC-017), unique BR-06 trực tiếp bằng tạo trùng cặp gói+kênh (TC-053), 2-tab giữ data khi chuyển qua lại (TC-055), Tab "SKU"/"SKU Require&Extra" empty-state click-through (TC-057), giới hạn thực tế 36 chu kỳ/dịch vụ (TC-039), rich-text mô tả 2 khối (TC-041/042), Hủy có cảnh báo khi có thay đổi chưa lưu (TC-048), conflict update (TC-049).

---

# ── VR-006 (module PROMO — phần TC còn lại) ── 2026-07-10

> Tiếp tục session VR-005 (cùng domain/login). Xem `VR-006-2026-07-10/vibe-locators.md` đầy đủ.

## Element mới phát hiện (Cấu hình nội dung ưu đãi)
| Element | Strategy | Value | Verified |
|---------|----------|-------|----------|
| "Thêm dòng" (Nội dung ưu đãi) | css title | `button[title="Thêm dòng"]` | ✅ |
| "Xóa dòng" | css title | `button[title="Xóa dòng"]` (xoá dòng cuối → dialog "Xóa chu kỳ") | ✅ |
| Thu gọn/Mở rộng chu kỳ toggle | css title | `button[title="Thu gọn chu kỳ"]` ↔ `"Mở rộng chu kỳ"` | ✅ |
| Dialog max 5 dòng | text | "Tối đa 5 dòng nội dung ưu đãi trên 1 chu kỳ." | ✅ |
| Dialog max 36 chu kỳ | text | "Đã hết chu kỳ khả dụng cho sản phẩm này." | ✅ |
| Dialog "Xóa chu kỳ" | text | "Chu kỳ này chỉ còn 1 dòng nội dung ưu đãi. Bạn có muốn xóa luôn chu kỳ này không?" (Đồng ý/Hủy) | ✅ |
| Dialog Hủy | text | "Bạn có chắc muốn hủy? Dữ liệu chưa lưu sẽ bị mất." (Xác nhận/Quay lại) | ✅ |
| Tab "SKU Require&Extra" | evaluate | `button.disabled === true` (native, không thể click) | ✅ |
| Rich text Bold | css | `.ql-bold` (Quill) — DOM xác nhận `<strong>` | ✅ |
| Tag line maxLength | evaluate | `input[placeholder="Nhập tag line"].maxLength === 100` | ✅ |
| Nội dung ưu đãi maxLength | evaluate | `input[placeholder="Nhập nội dung ưu đãi"].maxLength === 255` | ✅ |

## ✅ Ghi chú cho automation (đã xác nhận, KHÔNG phải bug)
**Chu kỳ mặc định chỉ có 1 dòng trống** khi mở Tạo mới/Chỉnh sửa nhiều (không phải 13 dòng như rule cũ 2026-06-29). **QC xác nhận 2026-07-10: rule "default 13 dòng" đã bị BỎ** — hành vi hiện tại (1 dòng, người dùng tự "+ Thêm chu kỳ") là ĐÚNG theo thiết kế. Viết automation assertion theo **default = 1 dòng trống**, KHÔNG theo rule "13 dòng" cũ.

## Behavior xác nhận (Chỉnh sửa nhiều)
- Mở `/edit-multiple?ids=x,y` → toàn bộ field Kênh bán/Gói tính cước/Chu kỳ/Tag line/Nội dung **TRỐNG HOÀN TOÀN**, không load lại data cũ.
- Lưu → mỗi kênh đã chọn = 1 record được cập nhật riêng (Người/Thời gian đổi, sort lên đầu); record không được chọn giữ nguyên.

🚫 Chưa test / data gaps (VR-006): account thiếu quyền (TC-020), mock lỗi server (TC-021/045), xoá hết DB (TC-017), 2 session race-condition (TC-049), max-length 2000 rich-text qua gõ phím thật (TC-041/042 chỉ verify formatting).

---

# ── VR-007 (module PROMO — full re-run + free-test) ── 2026-07-10

> Xem `VR-007-2026-07-10/vibe-report.md` để có phân tích đầy đủ. Tóm tắt locator/hành vi mới bên dưới.

## 🔴🔴🔴 CRITICAL: Stored XSS + hỏng record vĩnh viễn (CWE-79)

**Root cause:** Server nhúng nguyên văn Tag line + Nội dung ưu đãi vào một khối `<script>` JSON init-data trên màn Chỉnh sửa, KHÔNG escape `<`, `>`, `"`.

**Reproduce:**
1. Tạo mới với Tag line = `<script>console.log('poc')</script>`, Nội dung = `<img src=x onerror="...">`.
2. Lưu OK → mở lại `/edit/{id}` → form TRỐNG HOÀN TOÀN, console 3 lỗi (1× network 404 từ `<img src="x">` được parse thành DOM thật, 2× "Invalid or unexpected token" từ JS bị `</script>` cắt ngang).
3. **KHÔNG thể sửa lại qua UI** — thử chọn lại field + Lưu → hệ thống tưởng nhầm là Tạo mới, sinh ra record DUPLICATE mới, record gốc vẫn hỏng y nguyên (Thời gian cập nhật không đổi).

**Impact:** Không chỉ là XSS (an ninh) mà còn là **data-integrity/reliability bug** — 1 record chứa ký tự `<`/`>`/`"` trong Tag line/Nội dung sẽ bị KẸT VĨNH VIỄN, không admin nào sửa được qua UI, và mỗi lần cố "sửa" sẽ đẻ thêm record rác.

**Automation note:** KHÔNG dùng `<`, `>`, `"`, `</script>` trong test data Tag line/Nội dung ưu đãi cho tới khi Dev fix escape. Record id=21 trên STG hiện đang ở trạng thái hỏng — không dùng ID này làm fixture.

## Findings khác (free-test)

| Kịch bản | Kết quả |
|----------|---------|
| `/edit/99999` (ID không tồn tại) | ✅ PASS — redirect êm, không crash |
| Gói tính cước/Chu kỳ "disable cho Thiết bị" (SC-032/033) | ⚠️ Chưa xác nhận được — mọi gói test (kể cả tên "Access Point") đều enable 2 field này. Cần BA xác nhận có gói Thiết bị thuần nào tồn tại để test, hoặc rule đã bị bỏ tương tự "13 dòng". |
| Kênh bán dropdown loại trừ nhầm kênh hiện tại của chính record đang sửa | ⚠️ Quan sát nghi vấn, tangled với record bị hỏng — cần test lại trên record sạch. |
| Regression search/filter/bulk-edit-button | ✅ PASS — không phát hiện regression |

---

# ── VR-008 (module PROMO — retest BUG-001 + free-test bảo mật/kinh nghiệm) ── 2026-07-10

> Xem `VR-008-2026-07-10/vibe-report.md` cho báo cáo đầy đủ + `vibe-log.md` cho chi tiết từng kịch bản.

## Retest BUG-001: vẫn Open, phạm vi mở rộng
- `/edit/21` vẫn y hệt VR-007 (form trống, 3 console error, Thời gian cập nhật không đổi).
- Phát hiện thêm 3 record khác cũng hỏng giống hệt: `/edit/23`, `/edit/24`, `/edit/25` (đều tạo giữa các phiên trước, nghi ai đó thử lại payload trên gói khác) → **≥4 record hỏng vĩnh viễn trên STG**, không phải chỉ 1 như báo cáo gốc.
- `window.__promotionContentEditModel` (đọc qua `browser_evaluate`) xác nhận: `DetailDescription`/`PaymentDescription` (rich text) **ĐÃ** escape đúng (`&lt;script&gt;`), chỉ `Cycles[].TagLine`/`Benefits` là KHÔNG escape → thu hẹp đúng phạm vi lỗi cho Dev fix.
- `/edit/26` (record sạch) → 0 lỗi, xác nhận baseline không bị ảnh hưởng toàn cục.

## 🔴 NEW FINDING: Sửa record → mất sạch dữ liệu Cycles (silent data loss, PLAUSIBLE)
- Tạo record mới sạch (`content 1.2`/tongdaiwifi, id=31) với đầy đủ Gói tính cước=Trả trước/Chu kỳ=1 tháng/Tag line/Nội dung (ban đầu whitespace, xem finding whitespace bên dưới).
- Mở lại `/edit/31`, CHỈ đổi Tag line (thành text unicode/emoji sạch), không đụng Gói tính cước/Chu kỳ, bấm Lưu → redirect thành công, không lỗi.
- Mở lại `/edit/31` lần nữa → `window.__promotionContentEditModel.Cycles` = **`[]`** (rỗng hoàn toàn) — Gói tính cước/Chu kỳ/Tag line/Nội dung đã mất sạch.
- Nghi vấn root cause: form Chỉnh sửa không tự pre-fill lại Gói tính cước/Chu kỳ từ data cũ (đã ghi nhận triệu chứng ở VR-005), nên khi Lưu mà không tự chọn lại 2 field đó, server nhận giá trị rỗng và **ghi đè Cycles thành `[]`** thay vì reject hoặc giữ nguyên.
- **Trạng thái: PLAUSIBLE — mới tái hiện 1 lần, CẦN re-verify trên record khác trước khi coi là CONFIRMED.** Automation/QC nên tránh "sửa 1 phần rồi Lưu" trên record PROMO cho tới khi Dev xác nhận.

## Free-test bảo mật khác
| Kịch bản | Kết quả |
|----------|---------|
| Response headers (X-Frame-Options/CSP/X-Content-Type-Options/HSTS) | ⚠️ Đều THIẾU — clickjacking/MIME-sniffing risk (Low/Medium, admin nội bộ) |
| `document.cookie` sau login | ✅ Rỗng — session cookie HttpOnly, giảm nhẹ impact của BUG-001 (không đánh cắp cookie qua XSS được) |
| Gọi thẳng API list với `credentials:'omit'` | ✅ 401 AUTH_401 — auth enforce đúng ở tầng API, không chỉ dựa UI |
| API `search-select-channel?allowUsedChannels=true` (client tự đổi param) | ⚠️ Trả về CẢ kênh đã dùng — server tin tưởng hoàn toàn param client gửi cho endpoint list này (chưa kiểm chứng được server có re-validate ở bước Lưu thật hay không) |
| SQLi/XSS payload (`' OR 1=1 -- <img src=x onerror=alert(1)>`) vào search box "Lọc theo gói bán" | ✅ PASS — escape đúng, không lỗi, "Không tìm thấy kết quả" |

## Free-test dựa kinh nghiệm khác
| Kịch bản | Kết quả |
|----------|---------|
| ~~Tag line/Nội dung ưu đãi = whitespace-only (3 space)~~ | ❌ RETRACTED — claim "required (*)" ban đầu SAI, 2 field này optional (REQ-PROMO-021/022). Whitespace-only là hành vi bình thường, không phải bug. |
| Bulk-edit checkbox 2 record cùng Gói bán | ✅ PASS — nút "Chỉnh sửa (chung)" enable đúng, không regression |

## API endpoints xác nhận qua `browser_network_requests`
| Endpoint | Method | Ghi chú |
|----------|--------|---------|
| `/content/sales-package/promotion-content/get-promotion-content-list` | POST | Requires auth (401 nếu thiếu credentials) |
| `/content/sales-package/search-select-bundle?...bundleTypeCode=` | GET | Search Gói bán theo Loại gói |
| `/content/sales-package/promotion-content/search-select-channel?...bundleId=&allowUsedChannels=` | GET | ⚠️ `allowUsedChannels` client-controlled, không re-validate server-side ở tầng list |

# ── VR-009 (2026-07-10) — admin Product Hub, module PTTT "Ưu đãi PTTT" (free-test) ──

> Captured via **Playwright MCP** during this run. Free-test mode — module chưa có TC-MASTER chính thức.
> Chi tiết đầy đủ: `VR-009-2026-07-10/vibe-locators.md`, `vibe-report.md`, `vibe-log.md`.

## Page: Danh sách nội dung PTTT (`/content/checkout`)

| Element | Action | Strategy | Value | Verified | TC/Note refs |
|---------|--------|----------|-------|----------|--------------|
| "+ Tạo mới" link | click | role+name | `getByRole('link', { name: '+ Tạo mới' })` → `/content/checkout/create` | ✅ | |
| Search textbox | type | role+name | `getByRole('textbox', { name: 'Tìm kiếm tên cấu hình' })` | ✅ | XSS/SQLi probe PASS |
| Tìm kiếm button | click | role+name | `getByRole('button', { name: 'Tìm kiếm' })` | ✅ | |
| Row edit link | nav | href pattern | `/content/checkout/edit/{id}` | ✅ | |
| List API | network | POST | `/content/checkout/get-checkout-content-list` (form-urlencoded `keyword`,`pageIndex`,`pageSize`) | ✅ | |

## Page: Tạo mới / Chỉnh sửa PTTT (`/content/checkout/create`, `/edit/{id}`)

| Element | Action | Strategy | Value | Verified | TC/Note refs |
|---------|--------|----------|-------|----------|--------------|
| Tên cấu hình input | type | role+name | `getByRole('textbox', { name: 'Nhập tên cấu hình' })` (name=`ConfigName`) | ✅ | |
| "Áp dụng cho tất cả các gói" checkbox | click | role+name | `getByRole('checkbox', { name: 'Áp dụng cho tất cả các gói' })` | ✅ | |
| Kênh bán searchbox + options | click/type/select | role+name | `getByRole('searchbox', { name: 'Chọn kênh bán' })` → `getByRole('option', { name: '<channel>' })` | ✅ | |
| Payment method row — Tên phương thức | — | name attr | `input[name="PaymentMethods[{i}].Name"]` — **readonly**, không sửa được | 🚫 by-design | |
| Payment method row — Mô tả | type | role+placeholder (scoped per row) | `getByPlaceholder('Nhập mô tả')` — name=`PaymentMethods[{i}].Descriptions[{j}].Description` | ✅ | **BUG-006 trigger field** |
| Lưu button | click | role+name | `getByRole('button', { name: 'Lưu' })` | ✅ | |
| Required-field error (Kênh bán) | verify | text | `"Vui lòng chọn kênh bán."` | ✅ | Safety net cho BUG-006 |
| Broken-attribute evidence | verify | DOM attr | `document.querySelector('[data-initial-bundle-id]')` (null khi bị vỡ) + `[data-initial-payment-methods]` (JSON, single-quote delimited) | ✅ | Root cause BUG-006 |

## 🔴 BUG-006 (Critical/P1) — HTML Injection qua Mô tả PTTT

Trường Mô tả không HTML-attribute-encode khi nhúng vào `data-initial-payment-methods='[...]'` (single-quote delimited). Giá trị chứa `'` làm vỡ attribute → JSON rò rỉ công khai + `data-initial-*` khác bị mất → form Sửa hiển thị Kênh bán rỗng, chặn Lưu tới khi chọn lại. Record **tự phục hồi** sau khi Lưu lại với data sạch (khác BUG-001 — không tạo duplicate, không khoá vĩnh viễn), nhưng Mô tả gốc mất vĩnh viễn. Chi tiết: `05_bug-reports/BUG-006-html-injection-mo-ta-pttt-vo-attribute-lo-du-lieu.md`.

## Free-test bảo mật khác

| Kịch bản | Kết quả |
|----------|---------|
| Search box XSS/SQLi payload | ✅ PASS — urlencoded đúng, response escaped, không lỗi 500 |
| `document.cookie` | ✅ Rỗng — session cookie HttpOnly |
| Response security headers | ⚠️ Thiếu CSP/X-Frame-Options/X-Content-Type-Options/HSTS — khớp gap đã ghi ở VR-008 (site-wide) |
| Đối chứng record sạch (`edit/15`, Mô tả plain text dài) | ✅ PASS — load đúng, không rò rỉ, xác nhận bug chỉ trigger bởi ký tự đặc biệt |
| Regression — danh sách/phân trang/multi Gói bán-Kênh bán "+N more" | ✅ PASS |

# ── VR-010 (2026-07-10) — admin Product Hub, module "Gói bán" (PKG) (free-test) ──

> Captured via **Playwright MCP** during this run. Free-test mode — module chưa có TC-MASTER chính thức. Run bị cắt ngắn giữa chừng do dấu hiệu concurrent session — xem `VR-010-2026-07-10/mcp-session-log.md`.

## Page: Danh sách nội dung gói bán (`/content/sales-package`)

| Element | Action | Strategy | Value | Verified | Note |
|---------|--------|----------|-------|----------|------|
| "+ Tạo mới" link | click | role+name | `getByRole('link', { name: '+ Tạo mới' })` → `/content/sales-package/create` | ✅ | |
| Search textbox | type | role+name | `getByRole('textbox', { name: 'Tìm kiếm gói bán' })` | ✅ | XSS/SQLi probe PASS |
| Row edit link | nav | href pattern | `/content/sales-package/edit/{id}` | ✅ | |
| List API | network | POST | `/content/sales-package/get-bundle-channel-list` | ✅ | |

## Page: Tạo mới / Chỉnh sửa nội dung gói bán (`/content/sales-package/create`, `/edit/{id}`)

| Element | Action | Strategy | Value | Verified | Note |
|---------|--------|----------|-------|----------|------|
| Gói bán select2 (create only) | click+type+select | css id | `#select2-bundleSelect-container` → searchbox → `getByRole('option', {name})` | ✅ | |
| Kênh bán select2 | click+select | role+name | `getByRole('searchbox', { name: 'Chọn kênh bán' })` → option | ✅ | |
| Tag line | type | role+name | `getByRole('textbox', { name: 'Nhập tag line' })` | ✅ | XSS payload safe |
| Tiêu đề chung đặc quyền | type | role+name | `getByRole('textbox', { name: 'Đặc quyền dành riêng cho bạn' })` | ✅ | XSS payload safe |
| "+ Thêm đặc quyền" | click | role+name | `getByRole('button', { name: '+ Thêm đặc quyền' })` | ✅ | |
| Đặc quyền row Tiêu đề/Nội dung | type | role+name | `getByRole('textbox', { name: 'Nhập tiêu đề đặc quyền' })` / `'Nhập nội dung đặc quyền'` | ✅ | XSS payload safe |
| Mô tả card gói (Quill) | click+type | css id | `#bundleCardDescriptionEditor .ql-editor` | ✅ | XSS payload safe (typed + synthetic paste) |
| Mô tả ngắn/dài (Quill, inferred) | — | css id | `#bundleShortDescriptionEditor` / `#bundleLongDescriptionEditor` (pattern, not directly tested) | ⚠️ Inferred | |
| Lưu button | click | role+name | `getByRole('button', { name: 'Lưu' })` | ✅ | |
| Required-field error (Kênh bán) | verify | text | `"Vui lòng chọn kênh bán."` | ✅ | |

## 🟢 Positive finding — no injection found (contrast BUG-001/BUG-006)

Tag line, Đặc quyền (Tiêu đề+Nội dung), và rich-text Quill editor "Mô tả card gói" đều HTML-entity-encode đúng chuẩn cả khi gõ trực tiếp lẫn synthetic paste (`<img onerror>` bị vô hiệu). Module này KHÔNG dùng pattern `data-initial-*` JSON blob (root cause BUG-006) — cấu trúc DOM khác. Record test id=145 (combo giga 2/fpt.vn) reload sạch 100%, 0 console error. Chi tiết: `VR-010-2026-07-10/vibe-report.md`.

## ⚠️ Chưa test (cắt ngắn do môi trường)

Duplicate Gói bán+Kênh bán, maxLength 4000 ký tự Mô tả card gói, giới hạn 10 đặc quyền/3 link video, upload ảnh/banner, sửa-thật-record-có-sẵn, Mô tả ngắn/dài chưa trực tiếp payload-test.

# ── VR-011 (2026-07-13, free-test) — customer checkout, module "Extra" trên Combo Giga ──

> Captured via **Playwright MCP**. Platform: **web**, viewports 390x844 (mobile, primary) + 1440x900 (desktop, comparison).
> Domain: `staging.tongdaiwifi.vn` (product detail) → `staging.fpt.vn/checkout/{id}/...` (checkout, same domain family as VR-001/VR-002).
> Full detail: `VR-011-2026-07-13/vibe-report.md` + `vibe-log.md` + `mcp-session-log.md`.

## Page: Combo Giga detail (/internet/combo-giga)

| Element | Action Used | Strategy | Value | Verified | MCP call ref | Note |
|---------|------------|----------|-------|----------|--------------|------|
| "Đăng ký ngay" button | click | role+name | `button "Đăng ký ngay"` (wraps link to checkout) | ✅ | mcp-log #5 | Navigates to staging.fpt.vn checkout |

## Page: Checkout — Đăng ký (staging.fpt.vn/checkout/{id}/register)

| Element | Action Used | Strategy | Value | Verified | MCP call ref |
|---------|------------|----------|-------|----------|--------------|
| Họ tên / Số điện thoại inputs | type | role | `textbox "Họ tên*"` / `textbox "Số điện thoại*"` | ✅ | mcp-log #8-9 |
| Tỉnh/Phường/Đường picker buttons + dialog options | click | role + text-in-dialog | `button "Chọn tỉnh thành phố"` etc. + `paragraph` option text | ✅ | mcp-log #10-12 |
| Radio Nhà riêng/Chung cư | verify | role | `radio "Nhà riêng"` (default checked) | ✅ | mcp-log #7 |
| Số nhà input | type | role | `textbox "Số nhà*"` | ✅ | mcp-log #13 |
| "Tiếp tục" submit | click | role | `button "Tiếp tục"` (type=submit) | ✅ | mcp-log #14,16 — 1st attempt timed out on `/v1/checkout/address` (20s), retry succeeded |

## Page: Checkout — Thanh toán (staging.fpt.vn/checkout/{id}/payment)

| Element | Action Used | Strategy | Value | Verified | MCP call ref |
|---------|------------|----------|-------|----------|--------------|
| **"Thông tin sản phẩm" (Extra) section** | verify (DOM) | css evaluate | `div[role="radiogroup"]` after `<p>Thông tin sản phẩm</p>` | 🚫 **CONFIRMED EMPTY** (BUG-007) | mcp-log #17,22 — 0 children despite API having Extra data; reproduced at both mobile+desktop viewport |
| Phương thức thanh toán radiogroup + radios | click | role | `radio "Ví MoMo 3 khuyến mãi"` etc. | ✅ | mcp-log #26 |
| "Cần thanh toán" total | verify | text | paragraph value next to label | ✅ | mcp-log #17,25 — **BUG-008**: 195.000đ (step 1) vs 299.000đ (step 2) mismatch |
| Line item rows | verify | text | e.g. "FPT Play Box - 1 cái" / amount | ✅ | mcp-log #17 |
| "Thanh toán" submit button | not clicked (out of scope — would create real order) | role | `button "Thanh toán"` | ⏳ Pending | — |

## API endpoints (relevant for automation/regression, not UI locators)

| Endpoint | Trigger | Result |
|----------|---------|--------|
| `POST /ecp/public/v1.1/packages/get` | page load | 200 — returns full Extra data (proves BUG-007 is FE-only, not missing data) |
| `POST /ecp/ordering/public/v1/checkout/payment` | PTTT radio change | 200, body `{"selected_payment_method":"Online","selected_online_method":"MOMO"}` — ✅ confirms API fires on PTTT change |
| `POST /ecp/ordering/public/v1/voucher/list` + `/voucher/apply` | auto-fires after every `checkout/payment` call | 504 Gateway Timeout (~15s) — recurring, matches known VOU env limitation (MASTER-MEMORY C-VOU-011) |
| `POST /ecp/public/v1.1/packages/promotions/payment-method` | product detail page load | CORS blocked, net::ERR_FAILED |

## 🔴 Critical findings this run
- **BUG-007**: Extra selection UI renders empty on both mobile+desktop despite valid API data → blocks Extra quantity/pricing test scope entirely.
- ~~BUG-008: Total mismatch across checkout screens (195.000đ → 299.000đ)~~ **RETRACTED 2026-07-15** — expected behavior for Trả sau (postpaid): service fee not charged at checkout, 299.000đ installation fee charged instead.
- PTTT-change → API call behavior: ✅ confirmed correct.

---

# VR-014 — 2026-07-15 — PROMO retest (free-test, BUG-001/003/004/005)

> Platform: web (Playwright MCP). Scope: retest bug đã biết trên `/content/sales-package/promotion-content`, không chạy full TC-MASTER. Full detail: `VR-014-2026-07-15/vibe-locators.md`.

## Page: Danh sách (/content/sales-package/promotion-content)

| Element | Action Used | Strategy | Value | Verified | Note |
|---------|------------|----------|-------|----------|------|
| Cột "Loại gói" trong bảng | verify | accessibility | columnheader "Loại gói" (vị trí sau "Gói bán") | ✅ | **BUG-004 FIXED** — cột trước đây thiếu, nay đã có |

## Page: Tạo mới / Chỉnh sửa (/content/sales-package/promotion-content/create, /edit/{id})

| Element | Action Used | Strategy | Value | Verified | Note |
|---------|------------|----------|-------|----------|------|
| `window.__promotionContentEditModel` (inline script init-data) | evaluate | JS global | in-page `<script>` | ✅ | **BUG-001 root-cause fix confirmed**: `<`/`>` trong TagLine/Benefits nay Unicode-escaped (`<`/`>`) thay vì raw — record cũ (21,23,24,25) và record mới (id=64, payload y hệt) đều load sạch, 0 console error |
| Gói tính cước select (pristine, chưa tương tác) | evaluate | css | `select.form-select.js-charge-type` | ✅ | **BUG-005 vẫn OPEN** — pristine value = `""`, không phải "Trả trước" |
| Tag line / Nội dung ưu đãi textboxes | type | role=textbox | placeholder "Nhập tag line" / "Nhập nội dung ưu đãi" | ✅ | Đã capture chi tiết ở VR-005~008, không đổi |

## Kết luận nhanh
- ✅ FIXED (retest VR-014): BUG-001, BUG-003 (Cycles không còn bị xoá rỗng khi chỉ sửa Tag line), BUG-004.
- ❌ STILL OPEN: BUG-005 (default Gói tính cước rỗng).
- Test artifact tạo trong phiên: record **id=64** ("sky f2"/tongdaiwifi, tiền tố `VR014-TEST-`) — không đụng record nào khác.

---

# VR-015 — 2026-07-15 — PROMO FULL re-run (`--module PROMO --all`, 54/54 TC active)

> Platform: web (Playwright MCP), tiếp nối session VR-014. Full detail: `VR-015-2026-07-15/vibe-locators.md` + `vibe-report.md`.

## Page: Danh sách — locator mới bổ sung

| Element | Strategy | Value | Verified | Note |
|---------|----------|-------|----------|------|
| Loại gói filter (select2) | css id | `#select2-packageTypeFilter-container` | ✅ | TC-005 |
| Loại sản phẩm filter (select2) | css id | `#select2-skuTypeFilter-container` | ✅ | TC-006 |
| Pagination page-size select | css id | `#ddlPageSize` | ✅ | TC-010 |
| Server-error dialog (real transient 502) | role=dialog | "Không thể tải dữ liệu. Vui lòng thử lại sau." | ✅ | TC-021 |

## Page: Tạo mới — locator mới bổ sung

| Element | Strategy | Value | Verified | Note |
|---------|----------|-------|----------|------|
| "Xóa dòng" icon (Nội dung ưu đãi) | title attr | `getByTitle('Xóa dòng')` → confirm dialog nếu là dòng cuối | ✅ | TC-037 |
| "Thu gọn chu kỳ" icon | title attr | `getByTitle('Thu gọn chu kỳ')` | ✅ | TC-040 |
| Duplicate-cycle save-block dialog | role=dialog | "Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần." | ✅ | **NEW message — TC-034 Expected Result trong TC-MASTER hiện SAI/cũ, cần sync** |
| `Cycles[].MonthNumber===0 && ChargeType===null` | JS global evaluate | whole-package content marker | ✅ | TC-056 |

## Page: Chỉnh sửa nhiều (/edit-multiple?ids=...)

| Element | Strategy | Value | Verified | Note |
|---------|----------|-------|----------|------|
| URL pattern | URL | `/edit-multiple?ids={id1},{id2}` | ✅ | TC-012 |
| Form pristine (all cleared despite source data) | browser_snapshot | Kênh bán + Cấu hình nội dung ưu đãi + rich-text đều rỗng | ✅ | TC-050 |
| Save updates in-place (no duplication) | evaluate diff | `Id` unchanged pre/post save | ✅ | TC-051 |

## Kết luận nhanh VR-015
- **54/54 TC active PROMO có kết quả**: 43 PASS / 2 FAIL / 1 DEVIATION / 1 INCONCLUSIVE / 1 NOT-OBSERVED / 6 BLOCKED.
- **🆕 BUG-009 (P3)**: dropdown Chu kỳ không ẩn chọn-trùng real-time giữa các dòng cùng sản phẩm — chỉ đúng sau khi Lưu thất bại 1 lần; server vẫn chặn đúng trước khi lưu (không mất dữ liệu).
- **Không phát hiện regression** nào liên quan BUG-001/003/004 (đã fix ở VR-014) khi chạy lại full suite.
- Test artifact tạo thêm trong phiên: id=65, 66 (Combo sky f1 / sky f2 × hifpt — TC-024/043, sau đó update qua TC-050/051), id=67 (Combo sky f1/tongdaiwifi — TC-033/034 investigation), id=68 (sky f2/fpt.vn — TC-056). Không đụng record có sẵn nào của team khác.

---

# VR-016 — 2026-07-15 — Trang chi tiết Camera Play 4 (free-test, 3 viewport)

> Platform: web (Playwright MCP), Desktop 1440×900 + Mobile 390×844 + Tablet 768×1024. URL: `https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4`. Module này **chưa có REQ/SC/TC chính thức** (TC-CAM hiện có chỉ cover checkout, không cover product detail page). Full detail: `VR-016-2026-07-15/vibe-report.md` + `vibe-log.md`.

## Page: Chi tiết sản phẩm (/thiet-bi-thong-minh/camera-play-4)

| Element | Strategy | Value | Verified | Note |
|---------|----------|-------|----------|------|
| "Gói lưu trữ" / "Chu kỳ" toggle | role=button | "3D FPT Camera Only"/"7D Only", "6 tháng"/"12 tháng" | ✅ | Cập nhật giá đúng khi đổi combo |
| "Số lượng" stepper (+/−) | role=button (unlabeled, trong container "Số lượng") | 2 nút cạnh paragraph số | ✅ | **BUG-010**: giá KHÔNG nhân tuyến tính theo qty (2.199.999đ ở qty=3 — dấu hiệu floating-point bug), tái hiện giống nhau trên cả 3 viewport |
| "Xem tất cả thông số" → modal | role=button → role=dialog | heading "Thông số kỹ thuật" | ✅ | **BUG-011**: nội dung modal + khối "Thông số nổi bật" + tiêu đề Đặc quyền đều là placeholder CMS chưa cấu hình |
| Gallery video slide 1/4 | role=iframe | "YouTube Video Player" | ✅ | **BUG-012**: video đã bị gỡ khỏi YouTube |
| Button "Mua ngay" | click (real, giữ session) | role=button | "Mua ngay" | ✅ | Điều hướng đúng `/checkout/{orderId}/payment`; **điều hướng bằng URL trực tiếp** (không qua click) bị chặn bởi dialog "chọn lại sản phẩm/dịch vụ" — session validation hợp lý, không phải bug |
| FAQ accordion | click | role=button trong heading level=3 | ✅ | Expand/collapse đúng |

## Kết luận nhanh VR-016
- **3 bug mới**: BUG-010 (P1, giá Số lượng tính sai — tái hiện y hệt cả 3 viewport, checkout thật cho ra con số thứ 3 khác cả 2), BUG-011 (P2, placeholder CMS lộ ra "Đặc tính dropdown 1"/"Giá trị đặc tính 1" — tái hiện cả 3 viewport), BUG-012 (P3, video YouTube giới thiệu bị gỡ).
- **Responsive tự thân OK**: không tràn ngang, sticky CTA không đè nội dung, breakpoint tablet dùng layout 1-cột hợp lý ở 768px.
- **False-positive đã loại trừ**: full-page screenshot ở Tablet ban đầu trông như có header lặp giữa trang — verify lại bằng scroll thực tế xác nhận đây chỉ là giới hạn công cụ chụp full-page với sticky header, KHÔNG phải bug thật.
- **Khuyến nghị**: đưa "Trang chi tiết sản phẩm" vào `/analyze-requirements` chính thức — hiện chưa có REQ/SC/TC coverage, 3 bug tìm được trong 1 phiên free-test ngắn.

# ── VR-018 (2026-07-17) — PROMO admin, targeted regression + GO/NO-GO ──

> Captured via **Playwright MCP** during this run. Platform: **web**.
> Scope: KHÔNG phải full 53-TC re-run — regression có mục tiêu trên bug đã biết (BUG-001/003/004/005/013) + happy-path CRUD, dùng data MỚI (record id=74, id=75, prefix "VR018") để không đụng data cũ team khác đang test.
> Chi tiết đầy đủ: `VR-018-2026-07-17/vibe-report.md` + `vibe-log.md` + `vibe-locators.md`.

## Page: Danh sách nội dung ưu đãi gói bán (`/content/sales-package/promotion-content`)

| Element | Action | Strategy | Value | Verified | TC/Bug refs |
|---------|--------|----------|-------|----------|-------------|
| "+ Tạo mới" | click | role+name | `link "+ Tạo mới"` | ✅ | Create flow |
| Filter "Loại gói" | click+select | css id | `#select2-packageTypeFilter-container` → option role | ✅ | BUG-013 |
| Nút "Tìm kiếm" | click | role+name | `button "Tìm kiếm"` | ✅ | Filter logic OK (chỉ Enter bị lỗi) |
| Checkbox chọn dòng | click | role, per-row | `row[name~=...] getByRole('checkbox')` | ✅ | Bulk edit |
| Nút "Chỉnh sửa" (bulk header) | click | role+name | `button " Chỉnh sửa"` (auto enable khi ≥2 dòng cùng Loại gói) | ✅ | SC-PROMO-011/012/013 |
| Link edit dòng | navigate | href pattern | `/content/sales-package/promotion-content/edit/{id}` | ✅ | |

## Page: Tạo mới / Chỉnh sửa 1 / Chỉnh sửa nhiều (form giống nhau)

| Element | Action | Strategy | Value | Verified | Note |
|---------|--------|----------|-------|----------|------|
| Loại gói* | click+select | css id | `#select2-packageTypeSelect-container` | ✅ | |
| Gói bán* | click+select | role | `searchbox "Chọn gói bán"` → option | ✅ | |
| Kênh bán* | click+select | role | `searchbox "Chọn kênh bán"` → option (fpt.vn/hifpt/tongdaiwifi) | ✅ | |
| Gói tính cước (cycle-row) | click+select | role, cell-scoped | `cell.filter({hasText:'Trả trướcTrả sau'})` → option | ✅ | **BUG-005**: option mặc định (pristine) là rỗng, không phải "Trả trước" |
| Chu kỳ (cycle-row) | click+select | role, cell-scoped | option "N tháng" | ✅ | |
| Tag line | type | role+name | `textbox "Nhập tag line"` | ✅ | Dùng test payload XSS — **BUG-001 vẫn Fixed** (escape đúng, record không hỏng) |
| Nội dung ưu đãi | type | role+name | `textbox "Nhập nội dung ưu đãi"` | ✅ | **BUG-003 vẫn Fixed** (Cycles không mất khi chỉ sửa Tag line) |
| Nút "Lưu" | click | role+name | `button "Lưu"` | ✅ | |

## Navigation Flow đã đi qua

| From | Trigger | To | Verified by |
|------|---------|-----|--------------|
| /content/sales-package/promotion-content | click "+ Tạo mới" | /create | record id=74, id=75 |
| /create | click "Lưu" | list (tổng +1 mỗi lần) | |
| list | tick 2 checkbox cùng Loại gói → click "Chỉnh sửa" | `/edit-multiple?ids=75,74` | bulk edit, màn CLEAR hoàn toàn |
| /edit-multiple | click "Lưu" | list (tổng không đổi, cả 2 record cập nhật) | SC-PROMO-050/051 PASS |
| list | chọn filter, nhấn Enter | (stay, không lọc) | BUG-013 vẫn tái hiện |
| list | chọn filter, click "Tìm kiếm" | (lọc đúng) | sanity check OK |

## Kết luận nhanh VR-018
- **P1 Critical đã fix, confirmed ổn định lần 2**: BUG-001 (XSS/record corruption), BUG-003 (silent data loss khi sửa) — retest trên record hoàn toàn mới, độc lập với record VR-014 đã test.
- **P3 Minor đã fix**: BUG-004 (thiếu cột Loại gói).
- **Vẫn Open, chưa fix**: BUG-005 (P3, Gói tính cước default rỗng — cần BA/QC chốt rule), BUG-013 (P2, Enter không hoạt động ở 4/5 filter field).
- 0 console error trong toàn bộ session.
- **Đánh giá tổng quan: 🟡 GO có điều kiện lên production** — 2 rủi ro mất dữ liệu nghiêm trọng nhất đã loại bỏ và confirmed ổn định; các bug còn lại là P2/P3 không chặn nghiệp vụ. Khuyến nghị fix BUG-013 sớm sau release + BA/QC chốt BUG-005 + cân nhắc bổ sung tính năng Xóa bản ghi (vẫn chưa có).

# ── VR-019 (2026-08-11, PARTIAL) — customer web, module FPTID (Đăng nhập/Đăng xuất qua FPT ID) ──

> Captured via **Playwright MCP**. Platform: **web**.
> ⚠️ Base URL đổi theo yêu cầu user giữa run: **`https://uat.fpt.vn/`** — KHÁC domain chính thức `https://staging.tongdaiwifi.vn/` ghi trong `07_environments/environments.md`. Pre-flight ban đầu chạy trên staging, user yêu cầu đổi ngay sau đó; toàn bộ TC đã chạy đều trên `uat.fpt.vn`. Cần BA/QC xác nhận domain chính thức cho module FPTID trước khi automate.
> Full detail: `VR-019-2026-08-11/vibe-report.md` + `vibe-log.md` + `mcp-session-log.md`.

## Page: Homepage (uat.fpt.vn/)

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Nút "Đăng nhập" (header) | click | role+name | `button "Đăng nhập"` | ✅ | TC_10.1, TC_10.7 |

## Page: Login FPT ID (uat.fpt.vn/login) — out-of-scope UI (black-box theo PM)

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Textbox "Nhập số điện thoại" | verify only | role+name | `textbox "Nhập số điện thoại"` | ✅ (verify visible) | TC_10.1 |

## Navigation Flow

| From | Trigger | To | Verified by |
|------|---------|-----|------------|
| uat.fpt.vn/ | click "Đăng nhập" | uat.fpt.vn/login | TC_10.1 |
| uat.fpt.vn/login | `browser_navigate_back` (chưa xác thực) | uat.fpt.vn/ (chưa đăng nhập, không lỗi) | TC_10.7 |

## Page: Modal "Chọn hình thức đăng nhập" (uat.fpt.vn/login, sau submit SĐT)

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Submit SĐT | click | role (2nd button sau textbox) | `button` nth=1 | ✅ | TC_10.2 |
| Nút "Tài khoản FPT ID" | click | role+name | `button "Tài khoản FPT ID"` | ✅ | TC_10.2 |
| Nút "Tài khoản định danh VNeID" | — | role+name | `button "Tài khoản định danh VNeID"` | ⚠️ Inferred | — |

## Page: FPT ID SSO thật (accounts-stag.fpt.vn/sso/Auth/Identifier?...) — domain khác thật sự

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Link "Tiếp tục" | click | role+name | `link "Tiếp tục"` | ✅ | TC_10.2 |
| OTP input (màn "Xác thực tài khoản") | type | css id | `#otp-input` (auto-submit đủ 6 số) | ✅ | TC_10.2 |

## ⚠️ FLAKY (không phải CRITICAL cố định) — HTTP 500 tại callback SSO, lượt 1 3/3 lần, lượt 2 rerun 0/1 lần (PASS)

Lượt 1: sau khi nhập đúng OTP (Account A: 0964633310, OTP staging=123456), redirect callback → `chrome-error://chromewebdata/`, title "staging.fpt.vn", HTTP ERROR 500 — reproducible 3/3 lần thử. Lượt 2 (rerun ~1.5h sau, session mới, theo yêu cầu user): **login thành công, không tái hiện lỗi** — 8/8 TC PASS (xem bảng locator "Homepage ĐÃ đăng nhập" bên dưới). **Kết luận: flaky/transient, không phải deterministic bug** — khuyến nghị theo dõi thêm ở các lần regression sau. Chi tiết: `VR-019-2026-08-11/vibe-report.md`.

## Page: Homepage ĐÃ đăng nhập (uat.fpt.vn/) — capture đầy đủ ở lượt rerun

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Nút tên tài khoản (thay "Đăng nhập") | verify+click | role+name (dynamic theo account) | `button "<TÊN TÀI KHOẢN>"` (vd "CAO VAN KHANG"/"NGUYỄN VĂN VẬN") — automate nên định vị theo VỊ TRÍ (cùng chỗ nút "Đăng nhập" cũ), không hardcode tên | ✅ | TC_10.2, TC_10.3, TC_10.6 |
| Dropdown menu tài khoản | click để mở | role dialog | `dialog` chứa paragraph tên + `button "Thông tin tài khoản"` + `button "Đăng xuất"` | ✅ | TC_10.4 |
| Nút "Đăng xuất" | click | role+name | `button "Đăng xuất"` | ✅ | TC_10.4 |
| Nút "Thông tin tài khoản" | — | role+name | `button "Thông tin tài khoản"` | ⚠️ Inferred (chưa test action) | — |

**Kết quả cuối: 8/8 TC PASS** (TC_10.1..10.8). Modal "Chọn hình thức đăng nhập" (VNeID/FPT ID) là phát hiện mới ngoài REQ gốc.
