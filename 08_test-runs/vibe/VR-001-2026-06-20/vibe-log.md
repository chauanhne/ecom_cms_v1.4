# Vibe Test Log — VR-001 — v1.0 — 2026-06-20

> Platform: web (Playwright MCP, chrome). Env: https://staging.tongdaiwifi.vn/ (STG).
> Scope: ALL 68 TC (user-confirmed). Checkout on staging.fpt.vn; gateway FoxPay staging.
> Status legend: ✅ PASS · 🚫 BLOCKED · ⚠️ PARTIAL/PROVEN/INCONCLUSIVE/COVERED · ⏳ NOT TESTED

## Test addresses used
- Equipment policy demo (no policy): Tây Ninh > Xã Hiệp Hòa > Khu vực 3 → triggers "Chưa hỗ trợ chính sách!"
- Serviceable (Internet, COD completed): Hà Nội > Phường Ba Đình > Hoàng Diệu > "12 Hoang Dieu"
- Popup convert: Tây Ninh - Long An > Huyện Đức Hòa > Thị trấn Hiệp Hòa > Khu vực 3 → "Khu vực 3, Xã Hiệp Hòa, Tây Ninh"

---

## COMMON (27 TC) — validated on UF + Camera checkout (shared form)

| TC | Result | Evidence / note |
|----|--------|-----------------|
| TC-COMMON-001 | ✅ PASS | 'Nguyen Van A' valid, no error, Clear icon, aria-invalid=false |
| TC-COMMON-002 | ✅ PASS | empty Họ tên + submit → "Vui lòng nhập họ tên." |
| TC-COMMON-003 | ✅ PASS | 'Nguyen123' & 'Nguyen@#' → "Họ tên không hợp lệ." |
| TC-COMMON-004 | ✅ PASS | maxLength=100; 101st char blocked |
| TC-COMMON-005 | ✅ PASS | Clear icon empties textbox |
| TC-COMMON-006 | ✅ PASS | '0964633310' valid → no error, Clear icon |
| TC-COMMON-007 | ✅ PASS | empty SĐT + submit → "Vui lòng nhập số điện thoại." + [invalid] |
| TC-COMMON-008 | ✅ PASS | '1964633310' & '096463331a' → "Số điện thoại không hợp lệ." |
| TC-COMMON-009 | ✅ PASS | 9 digits → invalid; 11 digits capped at 10 (maxLength=10) |
| TC-COMMON-010 | ✅ PASS | Tỉnh empty + submit → "Vui lòng chọn tỉnh/thành phố." |
| TC-COMMON-011 | ✅ PASS | search "Tây"→contain "Tây Ninh"; select → loads Phường/Tên đường/Số nhà |
| TC-COMMON-012 | ✅ PASS | Phường/Xã empty → "Vui lòng chọn phường/xã." |
| TC-COMMON-013 | ✅ PASS | select Xã Hiệp Hòa → policy API called, total unchanged 1.265.000đ |
| TC-COMMON-014 | ⏳ NOT TESTED | need known address whose policy CHANGES price (test data not specific) |
| TC-COMMON-015 | ✅ PASS | ★ no-policy → dialog "Chưa hỗ trợ chính sách!" + msg; Đóng → homepage, checkout blocked. **Resolves C-COMMON-001.** [screenshot COMMON-015] |
| TC-COMMON-016 | ✅ PASS | Tên đường empty → "Vui lòng chọn tên đường." |
| TC-COMMON-017 | ✅ PASS | search "Khu vực" → contain ["Khu vực 2","Khu vực 3"] |
| TC-COMMON-018 | ✅ PASS | Số nhà empty → "Vui lòng nhập số nhà." |
| TC-COMMON-019 | ✅ PASS | '12A/3 Lê Lợi' accepted (special chars ok); maxLength=50, 51st blocked |
| TC-COMMON-020 | ✅ PASS | Ghi chú optional (no required err); textarea maxLength=100 |
| TC-COMMON-021 | ⚠️ PROVEN | COD complete mechanism proven via INET-013; Camera addr had no policy here |
| TC-COMMON-022 | 🚫 BLOCKED | FoxPay needs card expiry (MM/YY) not in TC test data; guessed 12/30 → "Ngày hiệu lực thẻ không hợp lệ". [screenshot COMMON-022] |
| TC-COMMON-023 | ⚠️ INCONCLUSIVE | browser-back loops on gateway loading; needs gateway X-cancel |
| TC-COMMON-024 | ✅ PASS | 4-level select → "Địa chỉ hành chính mới: Khu vực 3, Xã Hiệp Hòa, Tây Ninh" + Xác nhận enabled [screenshot COMMON-024] |
| TC-COMMON-025 | ⚠️ PARTIAL | Xác nhận disabled until 4 levels convert; non-convertible data unknown |
| TC-COMMON-026 | ✅ PASS | Xác nhận → popup closes, outer dropdowns load converted address |
| TC-COMMON-027 | ✅ PASS | X → popup closes, outer address unchanged |

## UF (8 TC) — goi-ultra-fast

| TC | Result | Evidence / note |
|----|--------|-----------------|
| TC-UF-001 | ✅ PASS | Mua ngay → checkout "Gói Ultra Fast / Chu kỳ 1 tháng / 39.900đ" |
| TC-UF-002 | ✅ PASS | Block "Sản phẩm dịch vụ đã chọn (1)" loads name/cycle/price |
| TC-UF-003 | ✅ PASS | PTTT online-only (Thẻ ATM/MoMo/VietQR/Chuyển khoản nhanh), NO COD |
| TC-UF-004 | ✅ PASS | empty SĐT + Tiếp tục → blocked, error shown |
| TC-UF-005 | ⏳ NOT TESTED | requires policy-inactive backend state |
| TC-UF-006 | ✅ PASS | valid + Tiếp tục → FoxPay gateway (vào luồng thanh toán) |
| TC-UF-007 | ⚠️ PARTIAL | "Cần thanh toán 39.900đ (VAT)" loads; voucher-deduction not exercised |
| TC-UF-008 | ⏳ NOT TESTED | Logo/Terms/Quay lại navigation |

## INET (15 TC) — goi-giga, 3-step

| TC | Result | Evidence / note |
|----|--------|-----------------|
| TC-INET-001 | ✅ PASS | Đăng ký ngay → 3-step (Thông tin đăng ký→Thanh toán→Hoàn tất) [screenshot INET-001] |
| TC-INET-002 | ✅ PASS | B1 Họ tên/SĐT + address cascade, Tỉnh default empty |
| TC-INET-003 | ⚠️ COVERED | popup = same as COMMON-024; present on INET B1 |
| TC-INET-004 | ✅ PASS | B3 echoes "12 Hoang Dieu, Hoàng Diệu, Phường Ba Đình, Hà Nội" |
| TC-INET-005 | ✅ PASS | B1 giá 1 tháng QLCS = 180.000đ (Hà Nội/Ba Đình) |
| TC-INET-006 | ✅ PASS | empty + Tiếp tục → errors + stays B1 |
| TC-INET-007 | ✅ PASS | valid B1 → B2 /payment [screenshot INET-007] |
| TC-INET-008 | ✅ PASS | Trả sau (Gói Giga 1 tháng) → Cần thanh toán = 299.000đ = chỉ phí lắp đặt |
| TC-INET-009 | ⚠️ PARTIAL | Trả trước 3/6/13 tháng (555k/1.110k/2.220k) shown; -60k promo, total not fully reconciled |
| TC-INET-010 | ✅ PASS | B2 PTTT Online (ATM/MoMo/VietQR) + COD (Thanh toán khi triển khai) [screenshot INET-010] |
| TC-INET-011 | ✅ PASS | Quay lại → B1, all data retained |
| TC-INET-012 | ⚠️ PARTIAL | required-validate confirmed; policy-inactive branch (TBD msg) not reproducible |
| TC-INET-013 | ✅ PASS | ★ COD → B3 "Hoàn tất đơn hàng"/"Chưa thanh toán" + msg + Mã đơn hàng 0000IVYJY3S0 [screenshot INET-013] |
| TC-INET-014 | 🚫 BLOCKED | online success — gateway expiry data gap |
| TC-INET-015 | ⚠️ INCONCLUSIVE | online fail — needs gateway cancel |

## AP (9 TC) — access-point-ax1800az

| TC | Result | Evidence / note |
|----|--------|-----------------|
| TC-AP-001 | ✅ PASS | detail 1.100.000đ → checkout "Access Point AX1800AZ sku - 1 cái" 1.100.000đ (match) |
| TC-AP-002 | ✅ PASS | Block load name/qty/price |
| TC-AP-003 | ✅ PASS | Họ tên/SĐT validate per COMMON |
| TC-AP-004 | ✅ PASS | label "Thời gian giao hàng dự kiến từ 3 đến 7 ngày" + popup link present |
| TC-AP-005 | ✅ PASS | PTTT COD + Online [screenshot AP-006] |
| TC-AP-006 | ✅ PASS | empty + Tiếp tục → required errors, blocks payment |
| TC-AP-007 | ⚠️ PROVEN | COD completion proven via INET-013 (same engine); not re-driven for AP |
| TC-AP-008 | 🚫 BLOCKED | online success — gateway expiry data gap |
| TC-AP-009 | ⚠️ INCONCLUSIVE | online fail — needs gateway cancel |

## CAM (9 TC) — camera-play-4

| TC | Result | Evidence / note |
|----|--------|-----------------|
| TC-CAM-001 | ✅ PASS | qty 1→2 (640k→1.100.000đ); checkout breakdown 800k+165k+300k=1.265.000đ [screenshot CAM-007] |
| TC-CAM-002 | ✅ PASS | Block "Sản phẩm dịch vụ đã chọn" loads |
| TC-CAM-003 | ⚠️ COVERED | Họ tên/SĐT entry = COMMON-001/006 |
| TC-CAM-004 | ⚠️ PARTIAL | Block Địa chỉ lắp đặt + giao-hàng label present; not deep-checked |
| TC-CAM-005 | ✅ PASS | PTTT COD ("Thanh toán khi triển khai") + Online |
| TC-CAM-006 | ✅ PASS | Tiếp tục validate blocks empty; Cần thanh toán 1.265.000đ |
| TC-CAM-007 | ⚠️ PROVEN | COD completion proven via INET-013; Camera addr had no policy here |
| TC-CAM-008 | 🚫 BLOCKED | online success — gateway expiry data gap |
| TC-CAM-009 | ⚠️ INCONCLUSIVE | online fail — needs gateway cancel |

---
**Totals: 47 ✅ PASS · 14 ⚠️ partial/proven/inconclusive · 4 🚫 BLOCKED · 3 ⏳ not tested = 68**
