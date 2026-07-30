# Vibe Locators — v1.0/v1.3 — VR-004 — 2026-07-06

> Full COMMON+CO regression on Camera checkout (single-page). Locators identical to VR-002 (INET payment step) + VR-003 (camera) — re-verified on Camera. See those files for base set. This file = deltas/confirmations.
> Mark: ✅ Verified via Playwright MCP · address 12, Nghĩa Thục, Phường An Đông, Hồ Chí Minh (policy address).

## Confirmed on Camera single-page (`/checkout/{id}/payment`)
All COMMON+CO form locators from VR-002/VR-003 re-verified identical on Camera:
- Họ tên/Số điện thoại (placeholder), Clear buttons, error `<p>` texts
- Tỉnh/Phường/Đường dropdowns (role/button + `[role=dialog] input` search + `<p>` option)
- Radio `Nhà riêng`/`Chung cư`, Số nhà (maxlen 50), Tên chung cư/Tòa nhà/Số tầng/Số phòng (maxlen 10)
- Ghi chú placeholder `Gọi cho tôi trước 30 phút nhé!` (maxlen 100)
- Convert popup "Địa chỉ hành chính cũ" (4 dropdowns + Xác nhận + Close)
- PTTT radios, Thanh toán submit, mirror block `Thông tin khách hàng`

## ⭐ New/upgraded this run
| Element | Strategy | Value | Verified | TC |
|---------|----------|-------|----------|----|
| Tên chung cư dropdown — REAL list (HCM An Đông) | `[role=dialog]` `<p>` options | `BCC Ngô Quyền`, `BCC Sư Vạn Hạnh`, `CC An Bình`, `Windsor Plaza Hotel`, ~38 items (+ `Nơi khác`) | ✅ | CO-011 |
| Tên chung cư search | `[role=dialog] input` | `BCC` → 5 matches | ✅ | CO-011 |
| Camera completion (/completed) | text | `Hoàn tất đơn hàng` + `Chưa thanh toán` + `Mã đơn hàng: 0000JG730X34` + địa chỉ `12, Nghĩa Thục, Phường An Đông, Hồ Chí Minh` | ✅ | CAM-007/CO-014 |
| Payment breakdown (Camera, policy addr) | text | `FPTCameraPlay4 550.000đ` + `Phí triển khai/lắp đặt 165.000đ` + `3D FPT Camera Only 6 tháng x1 240.000đ` + voucher `-44.000đ` = `911.000đ` | ✅ | CO-014/CAM-006 |

## Note
- **Policy is per-service & per-address:** Camera checkout completes at HCM An Đông (cs nhà phố có) but no-policy at Tây Ninh/Bắc Ninh (VR-003 → "Chưa hỗ trợ chính sách!").
- Order clean this run (no session contamination) — but automation still should clear storage between tests (see VR-003).
