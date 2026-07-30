# Vibe Locators — v1.0/v1.3 — VR-003 — 2026-07-06

> Captured via **Playwright MCP**. Module CAM (camera-play-4). Radix UI — match by role+name / placeholder; dropdown options = `<p>` in `[role=dialog]` clicked by text.
> Mark legend: ✅ Verified · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending · MCP log: mcp-session-log.md

## Page: Camera detail (`/thiet-bi-thong-minh/camera-play-4`)
| Element | Action | Strategy | Value | Verified | TC |
|---------|--------|----------|-------|----------|----|
| Gói lưu trữ buttons | click | role/button | `3D FPT Camera Only` / `7D Only` | ✅ (observed) | CAM-001 |
| Chu kỳ buttons | click | role/button | `6 tháng` / `12 tháng` | ✅ | CAM-001 |
| Số lượng + | click | button (next to qty `<p>`) | plus; minus `[disabled]` at 1 | ✅ | CAM-001 |
| Giá | verify | text (p) | `790.000đ` → `1.700.000đ` (12mo x2) | ✅ | CAM-001 |
| Mua ngay | click | role/button | `Mua ngay` → /checkout/{id}/payment | ✅ | CAM-001 |
| Đăng ký ngay (sticky) | verify | link href | `.../checkout/register/camera-play-4?...products=2091:{qty}&extras=1984:{qty}:{cycle}` | ✅ | CAM-001 |

## Page: Camera checkout — single page (`/checkout/{orderId}/payment`)
| Element | Action | Strategy | Value | Verified | TC |
|---------|--------|----------|-------|----------|----|
| Product block | verify | text | `Sản phẩm dịch vụ đã chọn (1)` + `Camera Play 4` + `3D FPT Camera Only` + `Chu kỳ: N tháng` + `xN` + price | ✅ | CAM-002 |
| Họ tên | type | placeholder | `Nhập họ tên` | ✅ | CAM-003 |
| Số điện thoại | type | placeholder | `Nhập số điện thoại` | ✅ | CAM-003 |
| Giao hàng label | verify | text | `Thời gian giao hàng dự kiến từ 3 đến 7 ngày` | ✅ | CAM-004 |
| Địa chỉ trước sáp nhập (convert popup) | click | text | `Địa chỉ trước sáp nhập` | ✅ (link present) | CAM-004 |
| Tỉnh/Phường/Đường dropdowns | click+search | role/button + `[role=dialog] input` + `<p>` | `Chọn tỉnh thành phố`/`Chọn phường/xã`/`Chọn tên đường` | ✅ | CAM-004 |
| Radio Nhà riêng/Chung cư (CO v1.3) | verify/click | role/radio | `Nhà riêng` (default) / `Chung cư` | ✅ | CO regression |
| Số nhà | type | placeholder | `Nhập Số nhà` | ✅ | CAM-004 |
| Ghi chú | type | placeholder | `Gọi cho tôi trước 30 phút nhé!` | ✅ | — |
| PTTT radios | click | role/radio | `Thẻ ATM` (default) / `Thanh toán khi triển khai` (COD) / `Ví MoMo` / `Thanh toán bằng VietQR` + `Xem thêm` | ✅ | CAM-005 |
| Mirror block | verify | text | `Thông tin khách hàng`: Họ tên / Số điện thoại / Địa chỉ | ✅ | CAM-003 |
| Thanh toán breakdown | verify | text | `FPTCameraPlay4 - N cái` + `Phí triển khai/lắp đặt Camera - N cái` + `3D FPT Camera Only - N tháng xN` | ✅ | CAM-002/006 |
| Voucher (VOU) | verify | placeholder | `Nhập mã ưu đãi` + `Chọn ưu đãi (N)` + auto-applied `-44.000đ` | ✅ | VOU (bonus) |
| Cần thanh toán | verify | text | `(Đã bao gồm VAT)` + total (=device+install+storage−voucher) | ✅ | CAM-006 |
| Thanh toán (submit) | click | role/button | `Thanh toán` (exact, last) | ✅ | CAM-006/007 |
| Quay lại | verify | link | `Quay lại` → tongdaiwifi homepage | ✅ | — |
| Required errors | verify | text | `Vui lòng nhập họ tên./số điện thoại./số nhà.` `Vui lòng chọn tỉnh/thành phố./phường/xã./tên đường.` | ✅ | CAM-006 |

## No-policy dialog (submit địa chỉ không có chính sách)
| Element | Action | Strategy | Value | Verified | TC |
|---------|--------|----------|-------|----------|----|
| Dialog | verify | role/dialog h2 | `Chưa hỗ trợ chính sách!` | ✅ | COMMON-015/CO-017 |
| Message | verify | text (p) | `Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn. Mọi thắc mắc, vui lòng liên hệ 1900 6600 để được giải đáp. Xin cảm ơn!` | ✅ | COMMON-015 |
| Đóng | click | role/button | `Đóng` → về homepage (staging.tongdaiwifi.vn) | ✅ | COMMON-015/CO-017 |
| Close (X) | verify | button | `Close` | ✅ | — |

## Navigation Flow (MCP-traversed)
| From | Trigger | To | TC |
|------|---------|-----|----|
| camera detail | Mua ngay | /checkout/{id}/payment (single-page) | CAM-001 |
| checkout (empty) | Thanh toán | stays + inline errors | CAM-006 |
| checkout (địa chỉ có policy) | select ward | giá cập nhật, nút Thanh toán enabled | CO-014 |
| checkout (địa chỉ no-policy) | Thanh toán | dialog "Chưa hỗ trợ chính sách!" | COMMON-015/CO-017 |
| no-policy dialog | Đóng | homepage (staging.tongdaiwifi.vn) | COMMON-015 |

🚫 Data/env gaps: địa chỉ có cs nhà phố cho Camera (CAM-007, CO-014 completion), sandbox gateway (CAM-008/009).
⚠️ Automation note: clear cookies/localStorage giữa test — session giữ cart/đơn cũ gây autofill sai + /checkout/create 400.
