# Vibe Test Report — VR-003 — v1.0/v1.3 — 2026-07-06

> **Platform:** web (Playwright MCP)
> **Environment:** STG · entry `https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4` → checkout `https://staging.fpt.vn/checkout/{orderId}/payment` (device = single-page)
> **Scope:** module **CAM** (9 TC) + CO v1.3 regression + no-policy flow (COMMON-015/CO-017) + CO-014 (non-net cs nhà phố)
> **Service:** Camera Play 4 (non-Net device), base 790.000đ
> **QC:** GiangDC2

## Summary (CAM module — 9 TC)

| Result | Count | TCs |
|--------|-------|-----|
| ✅ PASS | 6 | CAM-001, 002, 003, 004, 005, 006 |
| 🚫 BLOCKED | 3 | CAM-007 (no camera-policy addr), CAM-008/009 (online gateway + no policy) |

**Cross-module (bonus, không nằm trong 9 CAM TC):**
| TC | Result | Note |
|----|--------|------|
| CO v1.3 radio (regression) | ✅ PASS | radio Nhà riêng/Chung cư xuất hiện trên checkout Camera (CO deploy áp cả device) |
| **TC-COMMON-015** (no-policy → homepage) | ✅ **PASS (UNBLOCK từ VR-002)** | dialog "Chưa hỗ trợ chính sách!" + Đóng → homepage |
| **TC-CO-017** (no-policy address → dialog) | ✅ **PASS (UNBLOCK từ VR-002)** | reuse dialog COMMON-015 trên dịch vụ non-INET |
| **TC-CO-014** (non-net → cs nhà phố price) | ⚠️ PARTIAL | giá tính được qua QLCS (955.000đ, nút enabled) nhưng completion bị no-policy chặn |

## ✅ Passed (6 CAM)

| TC | Kết quả |
|----|---------|
| TC-CAM-001 | Detail: chọn chu kỳ 12 tháng + SL=2 → giá 790.000đ→**1.700.000đ**; Mua ngay → checkout load đúng "Camera Play 4 / 3D FPT Camera Only / Chu kỳ 12 tháng / x2 / 1.700.000đ" |
| TC-CAM-002 | Block "Sản phẩm dịch vụ đã chọn (1)" load đúng tên/chu kỳ/SL/tiền |
| TC-CAM-003 | Nhập Họ tên/SĐT → validate OK; block "Thông tin khách hàng" mirror đúng (Nguyen Van A / 0964633310 / địa chỉ) |
| TC-CAM-004 | Cascade địa chỉ Tỉnh→Phường→Đường hoạt động; link "Địa chỉ trước sáp nhập" hiện diện (popup mechanics đã proven ở VR-002 INET) |
| TC-CAM-005 | PTTT có cả **COD** ("Thanh toán khi triển khai") + **Online** (Thẻ ATM/Ví MoMo/VietQR/Xem thêm) |
| TC-CAM-006 | step1: bỏ trống SĐT → "Vui lòng nhập số điện thoại." chặn thanh toán ✅. step3: "Cần thanh toán" đúng (1.650.000+495.000+300.000 = **2.445.000đ**; hoặc 550.000+165.000+240.000 = **955.000đ**) ✅. step2 (policy inactive): quan sát dialog no-policy "Chưa hỗ trợ chính sách!" (biến thể) |

**Bonus detail:** VOU auto-voucher chạy trên Camera checkout — "CA4521GAIMTTT44KK -44.000đ" auto-applied, "Chọn ưu đãi (3)".

## 🚫 Blocked (3 CAM)

| TC | Blocked at | Reason |
|----|-----------|--------|
| TC-CAM-007 | COD → completion "Chưa thanh toán" | **Không có địa chỉ có chính sách cho Camera** trên STG — MỌI địa chỉ thử (Bắc Ninh, P.Gia Lộc, Xã Hiệp Hòa) đều trả "Chưa hỗ trợ chính sách!" khi submit. (INET goi-giga tại Hiệp Hòa hoàn tất COD được ở VR-002 → chính sách theo từng dịch vụ; Camera cs nhà phố chưa seed.) Cần Dev seed 1 địa chỉ có cs nhà phố cho Camera. |
| TC-CAM-008 | Online success → "Đã thanh toán" | Cần cổng thanh toán bên thứ 3 thật + thẻ test + OTP; ngoài ra cũng vướng no-policy |
| TC-CAM-009 | Online fail → về thanh toán | Cần vào cổng thật rồi hủy + no-policy |

## Key findings

1. **Device checkout = single-page** (`/payment` trực tiếp), khác INET 3-bước (register→payment→completed). "Mua ngay" tạo order ngay.
2. **CO v1.3 deploy áp cả Camera** — radio Nhà riêng/Chung cư + Số nhà xuất hiện sau khi chọn Tỉnh (regression COMMON/CAM OK — RISK-CO-02 giảm).
3. **Chính sách QLCS theo dịch vụ:** INET có chính sách tại Xã Hiệp Hòa (hoàn tất COD ở VR-002); Camera KHÔNG có chính sách tại cùng địa chỉ → no-policy. Xác nhận cơ chế cs KDDA (Net) vs cs nhà phố (non-net) là tách biệt (TC-CO-013/014).
4. **⭐ No-policy flow UNBLOCK:** VR-002 để BLOCKED (thiếu no-policy data). VR-003 tình cờ trúng địa chỉ Camera no-policy → xác nhận **dialog "Chưa hỗ trợ chính sách!"** + message "Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn... 1900 6600..." + **Đóng → về homepage** (đúng C-COMMON-001 RESOLVED + TC-COMMON-015 + TC-CO-017).
5. **Anomaly (không phải bug app):** state giỏ hàng/đơn persist trong session (đơn cũ "test"/Bắc Ninh/x3) làm 1 order bị autofill nhầm địa chỉ → `POST /v1/checkout/create` 400. Fresh order sạch. → Automation cần clear session/storage giữa các test.

## Recommendation
- **Automate now:** 6 CAM PASS (locators trong vibe-locators.md).
- **Cần Dev seed data:** 1 địa chỉ có **cs nhà phố cho Camera** → unblock CAM-007 + đóng TC-CO-014 (verify đúng giá cs nhà phố).
- **Cần sandbox gateway:** CAM-008/009 (+ COMMON-022/023).
- **Automation note:** clear cookies/localStorage giữa test (tránh cart persist).
- **MEMORY updates:** SC-COMMON-015 + SC-CO-017 vibe status BLOCKED→PASS; SC-CO-014 BLOCKED→PARTIAL.
