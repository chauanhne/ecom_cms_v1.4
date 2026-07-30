# Vibe Test Report — VR-004 — v1.0/v1.3 — 2026-07-06

> **Platform:** web (Playwright MCP) · **Scope:** FULL regression **COMMON + CO** trên checkout **Camera** (device single-page)
> **Address:** 12, Nghĩa Thục, Phường An Đông, Hồ Chí Minh (địa chỉ CÓ chính sách Camera) · SL=1 · Camera Play 4
> **Order:** 0000JG730X34 (COD completed) · **QC:** GiangDC2

## Mục đích
Trả lời câu hỏi: bộ **COMMON + CO** (khối dùng chung do CO v1.3 sửa) có chạy đúng trên dịch vụ **Camera** (non-Net, single-page) không — trước đây chỉ verify trên INET (VR-002). Dùng địa chỉ HCM An Đông để có chính sách (cs nhà phố) → chạy được cả nhánh completion.

## Summary

| Nhóm | PASS | FAIL/Deviation | BLOCKED/N-A | Note |
|------|------|----------------|-------------|------|
| COMMON personal info (001-009) | 9 | 0 | 0 | text lỗi khớp INET |
| COMMON address (010-012,016,017) | 5 | 0 | 0 | cascade + search OK |
| COMMON Số nhà/Ghi chú (018,019,020) | 3 | 0 | 0 | maxlen 50/100 |
| COMMON convert popup (024,025,027) | 3 | 0 | 0 | popup+4dd+disabled+X (full convert=VR-002) |
| COMMON price QLCS (013,014) | — | — | ⚠️ noted | giá tính qua QLCS OK (911k) nhưng change/unchanged per-ward không isolate |
| COMMON payment/completion (021,028,029) | 3 | 0 | 022/023 BLOCKED | COD→completed; mirror+block đúng |
| COMMON clear icon (005) | 1 | 0 | 0 | icon present |
| CO radio/apartment (001,002,003,005,006,007,008,009,010,015,016) | 11 | 0 | 0 | giống INET |
| CO Tên chung cư dropdown (011) | 1 | 0 | 0 | ⭐ **real apartment list** (HCM) |
| CO placeholder (012) | 1 | 0 | 0 | "Gọi cho tôi trước 30 phút nhé!" (BA) |
| CO required Tên chung cư (004) | — | ⚠️ deviation | — | default "Nơi khác" → required-empty unreachable (giống VR-002) |
| CO billing (013,014,017) | 014✅, 017✅ | — | 013 N/A | 014 completed; 017 (VR-003); 013=Net-only, N/A Camera |

**Kết luận:** COMMON + CO chạy **đúng và nhất quán** trên checkout Camera (single-page) như trên INET. Không phát sinh lỗi regression mới. Chỉ 1 deviation cũ (CO-004 "Nơi khác").

## ⭐ Điểm mới so với VR-002/VR-003 (nhờ địa chỉ HCM An Đông có chính sách)
1. **CO-011 FULL PASS** — HCM An Đông có **danh sách chung cư thật** (BCC Ngô Quyền, BCC Sư Vạn Hạnh, CC An Bình, Windsor Plaza Hotel, ~38 mục); search "BCC" lọc đúng 5; chọn "BCC Ngô Quyền" điền field. (VR-002 Tây Ninh chỉ có "Nơi khác" → khi đó PARTIAL.)
2. **CO-014 FULL PASS** — Camera (non-Net) tại địa chỉ có cs nhà phố → giá tính qua QLCS (550k+165k+240k−44k voucher = **911.000đ**) + **hoàn tất đơn COD** (order 0000JG730X34, "Chưa thanh toán"). (VR-003 mọi địa chỉ no-policy → BLOCKED.)
3. **CAM-007 FULL PASS** — COD → "Hoàn tất đơn hàng / Chưa thanh toán" (VR-003 BLOCKED do no-policy).

## Deviation / Blocked
| TC | Trạng thái | Ghi chú |
|----|-----------|---------|
| CO-004 | ⚠️ Deviation | Tên chung cư default "Nơi khác" (không rỗng được) → nhánh required-empty không tồn tại. Nhất quán với VR-002. Cần BA clarify. |
| COMMON-013/014 (price) | ⚠️ Noted | QLCS pricing xác nhận hoạt động; chưa isolate "đổi vs không đổi" theo từng ward trên camera |
| CO-013 | N/A | cs KDDA chỉ áp dịch vụ CÓ Net → không áp Camera (non-net). Cần test trên INET + địa chỉ có KDDA. |
| CAM-008/009, COMMON-022/023 | 🚫 BLOCKED | cổng thanh toán online thật (sandbox) |

## Recommendation
- **COMMON + CO regression trên Camera: PASS** — khối dùng chung an toàn trên device single-page (RISK-CO-02 xử lý tốt).
- Còn lại: BA clarify CO-004 ("Nơi khác" default); Dev cấp sandbox gateway cho online (CAM-008/009); test CO-013 (cs KDDA) trên INET + địa chỉ KDDA.
- MEMORY: CO-011 PARTIAL→PASS; CO-014 PARTIAL→PASS.
