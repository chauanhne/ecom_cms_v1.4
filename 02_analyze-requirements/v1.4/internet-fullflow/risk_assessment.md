# Risk Assessment — v1.4 (module INET-FULLFLOW)

> Tạo bởi: analyze-requirements. Đánh giá rủi ro per module + định hướng test focus cho generate-tc/vibe-test.
>
> **Structure-lock:** dùng DUY NHẤT 1 dạng bảng chi tiết hợp nhất bên dưới cho MỌI module.

## Tổng quan
| Module | Risk Level | Rủi ro chính |
|--------|-----------|--------------|
| EXTRA | High | BUG-007 (P1/Open) — UI chọn Extra hoàn toàn rỗng trên STG, chặn execution thật của mọi SC-EXTRA |
| INET (B3 ext.) | Low | "Xác nhận hợp đồng điện tử" thiếu định nghĩa điều kiện/cơ chế (C-INET-016) — rủi ro thấp vì optional |
| VOU (ext.) | Low | Ô nhập voucher trực tiếp chưa rõ quan hệ với modal đã phân tích (C-VOU-012) |
| INET-FULLFLOW (tích hợp) | Medium-High | Chưa từng có TC nào test đồng thời Chung cư (CO) + Extra + Voucher trong 1 luồng liên tục — rủi ro tương tác chéo khi tính tổng tiền |

## Chi tiết rủi ro (bảng hợp nhất — 1 dạng cho mọi module)
| Risk ID | Module/Area | Rủi ro | Severity | Why (Source) | Test Focus | REQ/SC |
|---------|-------------|--------|----------|--------------|------------|--------|
| RISK-EXTRA-01 | EXTRA / Checkout | Section "Thông tin sản phẩm" (Extra) render rỗng hoàn toàn trên STG dù API trả đủ data — BUG-007 (P1/Critical) vẫn Open tính đến 2026-07-23 | High | `05_bug-reports/BUG-007-extra-selection-ui-rong-checkout-combo-giga.md` + `08_test-runs/vibe/VR-011-2026-07-13/vibe-report.md` | Toàn bộ SC-EXTRA-001..008 sẽ BLOCKED khi vibe-test cho tới khi Dev fix; ưu tiên regression Extra ngay sau khi fix | SC-EXTRA-001..008, REQ-EXTRA-001..005 |
| RISK-EXTRA-02 | EXTRA / UI Control | Control type UI thật (checkbox vs quantity-stepper vs radiogroup) chưa chốt — doc mô tả đơn giản hơn cấu trúc kỹ thuật quan sát được | Medium | `DOC-v1.4-09 §BƯỚC 2 dòng 41-42` vs VR-011 API/DOM | Verify lại control type thật ngay khi BUG-007 fixed, trước khi finalize Step chi tiết trong TC | SC-EXTRA-002..005, C-EXTRA-001 |
| RISK-INETFULL-01 | INET-FULLFLOW / Tích hợp | Full-flow đồng thời Chung cư (CO) + Extra + Voucher CHƯA từng được test cùng lúc trên 1 đơn hàng — mỗi module trước đây chỉ test riêng lẻ. Nguy cơ: tổng tiền tính sai khi có ≥2 yếu tố cộng/trừ tiền đồng thời (Extra cộng, Voucher trừ, giá theo Chung cư/cs KDDA khác Nhà riêng) | Medium-High | Consolidate từ `v1.0/MEMORY.md`, `v1.3/checkout/MEMORY.md`, `v1.3/voucher/MEMORY.md` — mỗi file đều chỉ test độc lập module của mình | Thiết kế TC full-flow ưu tiên ít nhất 1 kịch bản end-to-end: Chung cư + ≥1 Extra + 1 Voucher hợp lệ trong CÙNG 1 đơn hàng, verify tổng tiền cuối khớp `calculation_detail` backend | SC-EXTRA-007, SC-CO-013/014, SC-VOU-001..018 |
| RISK-INETFULL-02 | INET / B3 e-contract | "Xác nhận hợp đồng điện tử" thiếu định nghĩa điều kiện hiển thị + cơ chế ký kết trực tuyến | Low | `DOC-v1.4-09 §BƯỚC 3 dòng 69` | Xác nhận với BA trước khi automation; TC hiện viết ở mức business rule tối thiểu (C-INET-016) | SC-INET-016, C-INET-016 |
| RISK-INETFULL-03 | VOU / Voucher text-input | Ô nhập mã voucher trực tiếp (Text Input + Button) mới xuất hiện trong doc full-flow — chưa rõ quan hệ với modal "Chọn ưu đãi" 2-tab đã phân tích trước (VOU) | Low | `DOC-v1.4-09 §BƯỚC 2 dòng 43-44` vs `DOC-v1.3-03 §III.4.1` | Xác nhận với BA/Dev entry point thật trước khi viết Step chi tiết cho SC-VOU-041 | SC-VOU-041, C-VOU-012 |

## Khuyến nghị tổng thể
1. **Resolve blocker clarifications trước generate-tc:** không có BLOCKER thật sự chặn generate-tc (cả 3 clarification C-EXTRA-001/C-INET-016/C-VOU-012 đều non-blocking) — có thể `/generate-tc` ngay.
2. **Ưu tiên test P1 high-risk:** SC-EXTRA-001, SC-EXTRA-002, SC-EXTRA-004, SC-EXTRA-006, SC-EXTRA-007 (Extra core) + ít nhất 1 kịch bản tích hợp full-flow (RISK-INETFULL-01) kết hợp Chung cư + Extra + Voucher.
3. **Performance / cần môi trường:** không phát sinh mới trong module này (thừa hưởng risk môi trường VOU đã có — QLCS/FCP, xem `v1.3/voucher/risk_assessment.md`).
4. **ID/text cleanup (non-blocking, cần trước automation):** không phát sinh — module mới, ID sạch từ đầu.
5. **Trước khi vibe-test SC-EXTRA-*:** kiểm tra trạng thái BUG-007 trên `05_bug-reports/bug-index.md` — nếu vẫn Open, đánh dấu toàn bộ TC-EXTRA là 🚫 BLOCKED thay vì chạy thử (tránh false-negative do lỗi đã biết).
