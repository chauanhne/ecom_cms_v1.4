# Vibe Test Log — VR-004 — v1.0/v1.3 — 2026-07-06

> Full COMMON + CO regression on Camera checkout (single-page) · address 12, Nghĩa Thục, Phường An Đông, Hồ Chí Minh · order 0000JG730X34

## COMMON on Camera
| TC | Action | Result | Notes |
|----|--------|--------|-------|
| COMMON-002/007/010 | submit empty | ✅ PASS | "Vui lòng nhập họ tên." / "…số điện thoại." / "…chọn tỉnh/thành phố." |
| COMMON-003 | "Nguyen123" | ✅ PASS | "Họ tên không hợp lệ." |
| COMMON-008 | "1964633310" | ✅ PASS | "Số điện thoại không hợp lệ." |
| COMMON-004/009 | maxlength | ✅ PASS | name=100, phone=10 |
| COMMON-001/006 | valid values | ✅ PASS | no error, Clear icons present |
| COMMON-005 | clear icon | ✅ PASS | 3 Clear buttons present (behavior proven VR-002) |
| COMMON-011 | search "Hồ Chí" | ✅ PASS | filter → "Hồ Chí Minh" |
| COMMON-012/016/017 | ward/street cascade+search | ✅ PASS | "An Đông", "Nghĩa Thục" search+select OK |
| COMMON-013/014 | QLCS price | ⚠️ noted | giá tính qua QLCS (911k) OK; change/unchanged per-ward chưa isolate |
| COMMON-018 | Số nhà empty | ✅ PASS | "Vui lòng nhập số nhà." |
| COMMON-019 | Số nhà "12" + maxlen | ✅ PASS | maxlength=50 |
| COMMON-020 | Ghi chú placeholder | ✅ PASS | "Gọi cho tôi trước 30 phút nhé!" (BA), maxlen 100 |
| COMMON-024/025 | convert popup | ✅ PASS | popup "Địa chỉ hành chính cũ" + 4 dropdowns + Xác nhận [disabled] (full convert=VR-002) |
| COMMON-027 | X close popup | ✅ PASS | popup đóng |
| COMMON-021 | COD → completion | ✅ PASS | = CAM-007 (order completed) |
| COMMON-028 | mirror block | ✅ PASS | "Thông tin khách hàng": Nguyen Van A/0964633310/12, Nghĩa Thục, Phường An Đông, Hồ Chí Minh |
| COMMON-029 | payment block | ✅ PASS | FPTCameraPlay4 550k + phí 165k + storage 240k − voucher 44k = 911k |
| COMMON-022/023 | online gateway | 🚫 BLOCKED | cần sandbox gateway |

## CO on Camera
| TC | Action | Result | Notes |
|----|--------|--------|-------|
| CO-001 | radio + Số nhà | ✅ PASS | Nhà riêng default + Số nhà* |
| CO-002 | radio Chung cư | ✅ PASS | Số nhà ẩn; Tên chung cư*/Tòa nhà/Số tầng*/Số phòng* |
| CO-003/015 | toggle radio | ✅ PASS | Số nhà reappears, data cleared, no stuck errors |
| CO-004 | Tên chung cư empty | ⚠️ Deviation | default "Nơi khác" → required-empty unreachable (nhất quán VR-002) |
| CO-005/006 | Số tầng/phòng empty | ✅ PASS | "Vui lòng nhập số tầng." / "…số phòng." |
| CO-007 | Tòa nhà empty | ✅ PASS | no error (optional) |
| CO-008/009/010 | maxlength | ✅ PASS | Tòa nhà/Số tầng/Số phòng = 10 |
| CO-011 | dropdown Tên chung cư | ✅ PASS ⭐ | HCM An Đông có **danh sách chung cư thật** (~38: BCC Ngô Quyền, Windsor Plaza...); search "BCC"→5; chọn "BCC Ngô Quyền" OK |
| CO-012 | placeholder | ✅ PASS | "Gọi cho tôi trước 30 phút nhé!" |
| CO-016 | Số tầng/phòng chars | ✅ PASS | "12a!"/"1b#" accepted |
| CO-013 | Net cs KDDA | N/A | Camera non-net; cần INET + địa chỉ KDDA |
| CO-014 | non-net cs nhà phố | ✅ PASS ⭐ | giá QLCS 911k + **hoàn tất đơn COD** (order 0000JG730X34, "Chưa thanh toán") |
| CO-017 | no-policy | ✅ (VR-003) | dialog "Chưa hỗ trợ chính sách!" |

## Result
COMMON + CO regression trên Camera single-page = **PASS đồng nhất với INET**; không lỗi regression mới. 1 deviation cũ (CO-004). Wins: CO-011 full + CO-014/CAM-007 completed nhờ địa chỉ HCM An Đông có chính sách.
