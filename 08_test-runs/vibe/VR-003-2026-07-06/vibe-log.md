# Vibe Test Log — VR-003 — v1.0/v1.3 — 2026-07-06

> Platform: web (Playwright MCP) · Scope: module CAM (camera-play-4) + CO regression + no-policy flow
> Entry: staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 → staging.fpt.vn/checkout/{id}/payment

## CAM module

| TC | Steps / Action | Result | Notes |
|----|----------------|--------|-------|
| TC-CAM-001 | chọn chu kỳ 12 tháng + SL=2 → Mua ngay | ✅ PASS | detail giá 790.000đ→1.700.000đ; checkout load đúng Camera Play 4/3D FPT Camera Only/12 tháng/x2/1.700.000đ |
| TC-CAM-002 | quan sát block SPDV đã chọn | ✅ PASS | tên/chu kỳ/SL/tiền đúng |
| TC-CAM-003 | nhập Họ tên/SĐT | ✅ PASS | validate OK; block "Thông tin khách hàng" mirror đúng |
| TC-CAM-004 | cascade địa chỉ + link địa chỉ cũ | ✅ PASS | Tỉnh→Phường→Đường hoạt động; link "Địa chỉ trước sáp nhập" hiện; popup mechanics đã proven VR-002 |
| TC-CAM-005 | quan sát PTTT | ✅ PASS | COD ("Thanh toán khi triển khai") + Online (Thẻ ATM/MoMo/VietQR/Xem thêm) |
| TC-CAM-006 | step1 SĐT trống→submit; step3 Cần thanh toán | ✅ PASS | step1: "Vui lòng nhập số điện thoại." chặn submit. step3: 2.445.000đ (=1.650.000+495.000+300.000) & 955.000đ (=550.000+165.000+240.000) math đúng. step2 policy-inactive → dialog no-policy (biến thể) |
| TC-CAM-007 | COD → completion "Chưa thanh toán" | 🚫 BLOCKED | mọi địa chỉ (Bắc Ninh/P.Gia Lộc/Xã Hiệp Hòa) → submit trả "Chưa hỗ trợ chính sách!"; Camera chưa có địa chỉ có chính sách trên STG. Không tạo được đơn hoàn tất. |
| TC-CAM-008 | Online success → "Đã thanh toán" | 🚫 BLOCKED | cần cổng thật + no-policy |
| TC-CAM-009 | Online fail → về thanh toán | 🚫 BLOCKED | cần cổng thật + no-policy |

## Cross-module (bonus)

| TC | Action | Result | Notes |
|----|--------|--------|-------|
| CO v1.3 radio (regression) | chọn Tỉnh trên checkout Camera | ✅ PASS | radio Nhà riêng/Chung cư + Số nhà xuất hiện (CO deploy áp device) |
| TC-COMMON-015 | submit địa chỉ no-policy → dialog → Đóng | ✅ PASS (unblock VR-002) | dialog "Chưa hỗ trợ chính sách!" + msg "…Nhân viên FPT sẽ liên hệ… 1900 6600…"; Đóng → homepage (2× confirmed) |
| TC-CO-017 | no-policy address (non-INET) → dialog | ✅ PASS (unblock VR-002) | reuse dialog COMMON-015; Nhà riêng address (chung-cư-specific variant vẫn cần no-policy chung cư nhưng cơ chế giống hệt) |
| TC-CO-014 | non-net Camera + địa chỉ → giá cs nhà phố | ⚠️ PARTIAL | giá QLCS tính được (Xã Hiệp Hòa → 955.000đ, nút enabled) nhưng completion no-policy → không verify được "đúng giá cs nhà phố" hoàn chỉnh |

## Incidents
- **Session cart persistence:** order 0000JG3KIQ3K load kèm dữ liệu cũ ("test"/Bắc Ninh/x3) không do tôi nhập → 1 lần autofill địa chỉ nhầm → `POST /v1/checkout/create` **400 Bad Request**. Fresh order 0000JG3ON7LS sạch. Không phải bug checkout form; là session/storage state. Automation cần clear storage giữa test.
- **Policy theo dịch vụ:** INET goi-giga hoàn tất COD tại Xã Hiệp Hòa (VR-002); Camera tại cùng địa chỉ = no-policy → xác nhận cs KDDA (Net) vs cs nhà phố (non-net) tách biệt, Camera chưa seed cs nhà phố.
