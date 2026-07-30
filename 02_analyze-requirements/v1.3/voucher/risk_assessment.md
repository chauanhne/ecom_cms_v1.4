# Risk Assessment — v1.3 / module VOU (Auto Voucher Checkout)

> Tạo bởi: analyze-requirements. Đánh giá rủi ro module VOU + định hướng test focus.
> **Structure-lock:** 1 dạng bảng hợp nhất cho mọi area.

## Tổng quan
| Module | Risk Level | Rủi ro chính |
|--------|-----------|--------------|
| VOU | Medium *(hạ từ High sau giải đáp BA 2026-06-29)* | 2 BLOCKER (filter rule, PTTT mismatch) + mâu thuẫn state đã RESOLVED. Rủi ro còn lại: tính tiền khi remove/re-apply (RISK-VOU-05), Recheck @payment (RISK-VOU-06), và **EXECUTE bị giới hạn** do tester thiếu API để dựng state negative (RISK-VOU-01 PARTIAL). |

> **Cập nhật 2026-06-29 (BA giải đáp):** RISK-VOU-02/03/04 → RESOLVED/Low; RISK-VOU-01 → Medium (env có nhưng thiếu API seed data).

## Chi tiết rủi ro (bảng hợp nhất)
| Risk ID | Module/Area | Rủi ro | Severity | Why (Source) | Test Focus | REQ/SC |
|---------|-------------|--------|----------|--------------|------------|--------|
| RISK-VOU-01 | VOU / Môi trường | Tính năng CÓ trên STG (test UI/manual được) nhưng tester **thiếu quyền/API** để dựng state backend (Recheck=0/-1, list rỗng, EVC hết quota/hết hạn) → các TC negative không EXECUTE được nếu thiếu Dev seed data/mock | Medium *(hạ từ High)* | DOC-v1.3-02 §A.II; C-VOU-011 (PARTIAL) | Yêu cầu Dev seed bộ EVC test (xem test_data_catalog §Ghi chú) / mock API cho TC negative | SC-VOU-002/003/016/017/028/040 · C-VOU-011 |
| RISK-VOU-02 | VOU / Logic state | ~~`hasManualVoucher=false` không đủ phân biệt UC2 vs UC4-AC03~~ → **RESOLVED**: FE xử lý opt-out, CO auto-apply theo request. Còn rủi ro nhẹ: FE trigger sai | Low *(hạ từ High, C-VOU-010 RESOLVED)* | DOC-v1.3-02 §UC2/§B.II ⟷ §UC4 AC-03; C-VOU-010 ✅ | Test cặp đối chiếu SC-VOU-005 (auto) vs SC-VOU-013 (không auto) xác nhận FE trigger đúng | SC-VOU-005, SC-VOU-013 · REQ-VOU-004/010 |
| RISK-VOU-03 | VOU / Filter rule | ~~Không có quy tắc lọc voucher~~ → **RESOLVED**: lọc theo địa chỉ + PTTT + chu kỳ (QLCS). Rủi ro nhẹ: 3 điều kiện AND chưa xác nhận tuyệt đối | Low *(hạ từ High, C-VOU-001 RESOLVED)* | DOC-v1.3-03 §VI M01 / Note N1; C-VOU-001 ✅ | Test list lọc đúng theo từng/đa điều kiện; đổi PTTT/địa chỉ/chu kỳ → list cập nhật | SC-VOU-037 · REQ-VOU-024 |
| RISK-VOU-04 | VOU / PTTT mismatch | ~~Chưa rõ xử lý PTTT mismatch~~ → **RESOLVED**: voucher đã áp không thỏa → auto-remove + reload list chỉ voucher thỏa | Low *(hạ từ High, C-VOU-002 RESOLVED)* | DOC-v1.3-03 §VI M04 / Note N4; C-VOU-002 ✅ | Test auto-remove + tính lại giá + reload list khi đổi PTTT/địa chỉ/chu kỳ | SC-VOU-038 · REQ-VOU-026 |
| RISK-VOU-05 | VOU / Tính tiền | Sai số học khi remove/re-apply voucher (giá gốc − discount, nhiều voucher còn lại) → lệch "Cần thanh toán" | High | DOC-v1.3-02 §UC2/UC3 Calculate; DOC-v1.3-03 §II.2.6 | Verify "Cần thanh toán" chính xác sau apply/cancel/đổi context; round-off; nhiều voucher | SC-VOU-005/009/016/027/029 |
| RISK-VOU-06 | VOU / Recheck @payment | Recheck lúc bấm Thanh toán fail (hết quota/lỗi hệ thống) phải chặn tạo order + reset/giữ đúng → rủi ro tạo order với giá sai | High | DOC-v1.3-02 §UC1 AC-03; TC_VOU.17/18/19; C-VOU-009 | Test 3 nhánh result {1/0/-1}; verify order KHÔNG tạo khi 0/-1; mapping mã result | SC-VOU-016/017/018 · REQ-VOU-012 |
| RISK-VOU-07 | VOU / Thông báo | Text thông báo voucher bị remove + lỗi tiếng Việt chưa chốt; nguy cơ lộ info kỹ thuật nội bộ (service/error code) | Medium | DOC-v1.3-02 §UC3 AC-03; TC_VOU.11/14; C-VOU-005/008 | Verify message tiếng Việt thân thiện, không lộ kỹ thuật; chốt copy với BA | SC-VOU-009/015/028/031 |
| RISK-VOU-08 | VOU / UI state | State voucher disabled/đã dùng/hết hạn chưa thiết kế Figma; control chọn 1 vs nhiều chưa chốt (radio/checkbox) | Medium | DOC-v1.3-03 §VI M02/M03; Case C8; C-VOU-003/004 | Chặn SC-VOU-039; làm rõ control trước khi viết TC select/multi | SC-VOU-022/039 · REQ-VOU-017/025 |
| RISK-VOU-09 | VOU / Performance cache | Mở popup gọi lại GetListEvoucher (không dùng cache) → chậm + tải QLCS | Medium | DOC-v1.3-02 dependency; TC_VOU.9 | Verify không double-call API khi mở popup; đo độ trễ mở popup | SC-VOU-035 · REQ-VOU-023 |
| RISK-VOU-10 | VOU / Tích hợp Checkout v1.0 | VOU nằm chung màn Checkout khách hàng với COMMON v1.0 → thay đổi voucher có thể tác động luồng đăng ký/checkout đã pass | Medium | CLAUDE.md (v1.0 COMMON checkout); kiến trúc dùng chung CheckoutPage | Regression COMMON v1.0 (giá tạm tính, summary, PTTT) khi tích hợp voucher | COMMON v1.0 (regression) |
| RISK-VOU-11 | VOU / Mobile | Sticky bottom bar mobile + responsive ≤768px hiển thị voucher có thể lệch | Low | DOC-v1.3-03 §II.3.6 / Case C9 | Test sticky bar mobile hiển thị voucher + tổng sau giảm | SC-VOU-026 · REQ-VOU-022 |

## Khuyến nghị tổng thể *(cập nhật 2026-06-29 sau giải đáp BA)*
1. **✅ Đủ điều kiện viết test case** cho 38/40 SC (C-VOU-001/002/010 RESOLVED). 2 SC còn chờ: SC-VOU-039 (C-VOU-003 UI state disabled), SC-VOU-040 (C-VOU-006 source field) — giữ placeholder.
2. **Ưu tiên test P1:** SC-VOU-001 (auto-apply best), SC-VOU-005 vs SC-VOU-013 (cặp auto vs không-auto), SC-VOU-009/038 (remove+notify / auto-remove khi mismatch), SC-VOU-016 (Recheck quota @payment), SC-VOU-027/029 (manual apply/cancel + tính tiền), SC-VOU-037 (filter địa chỉ+PTTT+chu kỳ).
3. **⚠️ EXECUTE — cần Dev hỗ trợ:** các TC negative cần backend state (SC-VOU-002/003/016/017/028/040) chỉ chạy được khi Dev seed dữ liệu EVC (hết quota/hết hạn/list rỗng) hoặc mock Recheck. **Yêu cầu bộ test data trước khi vibe-test** (C-VOU-011 PARTIAL).
4. **Còn cần chốt (non-blocking, có thể viết TC với placeholder):** C-VOU-003 (UI state voucher đã dùng/hết hạn), C-VOU-004 (chọn 1 hay nhiều voucher — radio/checkbox), C-VOU-005 (text thông báo gỡ voucher), C-VOU-007 (badge N=0), C-VOU-008 (text empty content), C-VOU-009 (mã Recheck — sửa nhãn TC_VOU.19 result=1 là thành công). Lỗi đánh máy "Tất tiếc" (Figma) giữ verbatim, verify khớp app.
