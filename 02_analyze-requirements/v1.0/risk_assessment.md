# Risk Assessment — v1.0

> Tạo bởi: analyze-requirements. Đánh giá rủi ro per module + định hướng test focus cho generate-tc/vibe-test.
>
> **Structure-lock:** dùng DUY NHẤT 1 dạng bảng chi tiết hợp nhất bên dưới cho MỌI module.

## Tổng quan
| Module | Risk Level | Rủi ro chính |
|--------|-----------|--------------|
| COMMON | High | API chính sách giá theo địa chỉ + luồng PTTT online (cổng bên thứ 3) + convert địa chỉ hành chính |
| UF | Medium | Checkout online-only, đồng bộ chu kỳ/số tiền chi tiết→checkout |
| INET | High | Luồng 3 bước phức tạp, trả trước/sau khác model phí, giá động theo địa chỉ |
| AP | Medium-High | Yêu cầu so khớp số tiền chi tiết vs checkout (tiêu chí chưa rõ — C-AP-001) |
| CAM | Medium | Chu kỳ + số lượng đồng thời; doc lỗi copy trường cá nhân (C-CAM-001) |

## Chi tiết rủi ro (bảng hợp nhất — 1 dạng cho mọi module)
| Risk ID | Module/Area | Rủi ro | Severity | Why (Source) | Test Focus | REQ/SC |
|---------|-------------|--------|----------|--------------|------------|--------|
| RISK-COMMON-01 | COMMON / API chính sách giá | ✅ Nhánh "không có chính sách": message ĐÃ CHỐT (C-COMMON-001 RESOLVED 2026-07-06 — dialog "Chưa hỗ trợ chính sách!"); còn cơ chế đẩy KHTN backend (C-COMMON-004, non-blocking) | ~~High~~ → Low | sheet "Rule common" row 5 (C-COMMON-001 ✅, C-COMMON-004) | Message verify verbatim; behavior về homepage + chặn checkout đã pass VR-001 | SC-COMMON-015, REQ-COMMON-004 |
| RISK-COMMON-02 | COMMON / PTTT online | Cổng thanh toán bên thứ 3 không ổn định trên STG; PTTT online ngoài ATM/Visa cần app mobile → khó tự động/manual web | High | sheet "Rule common" row 13 (cột Ghi chú) | Ưu tiên test ATM/Visa trực tiếp web; nhánh hủy/back (disable trừ PTTT) | SC-COMMON-021/022/023, REQ-COMMON-008 |
| RISK-COMMON-03 | COMMON / convert địa chỉ | Convert 3→2 cấp sai → btn Xác nhận sai trạng thái → đổ địa chỉ ngoài sai | Medium | sheet "Rule common" row 14 | Verify enable/disable theo convert; data convert mẫu (Data test) | SC-COMMON-024/025/026, REQ-COMMON-009 |
| RISK-COMMON-04 | COMMON / cascade địa chỉ | Master data tỉnh/phường/đường "cấu trúc mới" (sau sáp nhập) thiếu/sai → cascade fail giả | Medium | sheet "Rule common" row 4-6 | Dùng địa chỉ mẫu đã xác nhận; verify search contain + cascade reload | SC-COMMON-011/013/014/017 |
| RISK-COMMON-05 | COMMON / validation field | Định nghĩa hợp lệ Họ tên & SĐT chưa chốt → EP/BVA mơ hồ | Medium | sheet "Rule common" row 2-3 (C-COMMON-002/003) | Chốt charset Họ tên + rule SĐT trước generate-tc; test message verbatim | SC-COMMON-001..009 |
| RISK-UF-01 | UF / đồng bộ dữ liệu | Số tiền/chu kỳ màn chi tiết không đồng bộ checkout | Medium | sheet "Đăng ký UltraFast" row 29, 32 | So khớp chu kỳ + số tiền chi tiết→checkout | SC-UF-001/002, REQ-UF-001/002 |
| RISK-UF-02 | UF / PTTT QLCS | Danh sách PTTT load động QLCS, lọt COD (đáng lẽ online-only) | Medium | sheet "Đăng ký UltraFast" row 35 | Verify chỉ online; danh sách khớp chính sách khai báo | SC-UF-003, REQ-UF-003 |
| RISK-INET-01 | INET / luồng 3 bước | Mất data khi back B2→B1; điều hướng bước sai | High | sheet "Đăng ký internet" row 33, 39 | Verify giữ data Quay lại; guard chuyển bước | SC-INET-006/007/011, REQ-INET-004/006 |
| RISK-INET-02 | INET / trả trước-sau | Tính sai thành phần phí (trả sau chỉ phí lắp đặt vs trả trước phí dv+lắp đặt) | High | sheet "Đăng ký internet" row 35-36 | Verify công thức phí 2 model; giá theo QLCS/địa chỉ | SC-INET-008/009, REQ-INET-005 |
| RISK-INET-03 | INET / B3 trạng thái | Hiển thị sai trạng thái hoàn tất (COD/online success/fail) hoặc không disable đúng khi fail | Medium | sheet "Đăng ký internet" row 42-45 | Verify 3 nhánh B3 + disable trừ PTTT/mã ưu đãi khi fail | SC-INET-013/014/015, REQ-INET-007 |
| RISK-AP-01 | AP / so khớp số tiền | Tiêu chí "số tiền chi tiết = checkout" chưa rõ thành phần (VAT/ship) → khó xác định pass/fail | Medium-High | sheet "Đăng ký AP" row 19 (C-AP-001) | Chốt thành phần số tiền với BA; test so khớp theo nhiều SL | SC-AP-001, REQ-AP-001 |
| RISK-AP-02 | AP / số lượng + giao hàng | Số lượng biên (min/max) + tính tiền theo SL; label giao hàng cố định | Medium | sheet "Đăng ký AP" row 18, 26 | BVA số lượng; verify label "3 đến 7 ngày" cố định | SC-AP-001/004, REQ-AP-001/003 |
| RISK-CAM-01 | CAM / doc lỗi copy | Block cá nhân Camera ghi 2 dòng "Số điện thoại" — thiếu Họ tên? | Medium | sheet "Đăng ký camera" row 34-35 (C-CAM-001) | Confirm trường cá nhân Camera với BA trước generate-tc | SC-CAM-003, REQ-CAM-002 |
| RISK-CAM-02 | CAM / chu kỳ + SL | Đồng thời chu kỳ + số lượng → tính tiền/đồng bộ checkout phức tạp | Medium | sheet "Đăng ký camera" row 29-30 | Verify load đúng chu kỳ+SL+số tiền checkout | SC-CAM-001/002, REQ-CAM-001/002 |

## Khuyến nghị tổng thể
1. **Resolve blocker clarifications trước generate-tc** — ✅ C-COMMON-001 RESOLVED 2026-07-06 (message SC-COMMON-015 đã chốt, hết BLOCKER). Các C non-blocking còn lại (C-COMMON-002/003/004, C-UF-001, C-AP-001; C-CAM-001 ✅ resolved) nên chốt sớm để định nghĩa expected chính xác.
2. **Ưu tiên test P1 high-risk:** SC-COMMON-013/014/015 (API giá), SC-COMMON-021/022/023 (PTTT), SC-INET-008/009/013/014/015 (phí + B3), SC-AP-001 (so khớp tiền).
3. **Performance / cần môi trường:** luồng PTTT online (cổng bên thứ 3) — defer/giới hạn tới khi có STG URL + cổng test ổn định; PTTT online ≠ ATM/Visa cần app mobile (ngoài phạm vi web v1.0, cân nhắc).
4. **ID/text cleanup (non-blocking, cần trước automation):** chốt nội dung message lỗi verbatim (đã trích trong catalog), xác nhận master data địa chỉ "cấu trúc mới", thành phần số tiền AP.
