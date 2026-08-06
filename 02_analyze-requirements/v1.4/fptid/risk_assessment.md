# Risk Assessment — v1.4 (module FPTID)

> Tạo bởi: analyze-requirements. Đánh giá rủi ro per module + định hướng test focus cho generate-tc/vibe-test.
>
> **Structure-lock:** dùng DUY NHẤT 1 dạng bảng chi tiết hợp nhất bên dưới cho MỌI module. KHÔNG đổi cột.

## Tổng quan
| Module | Risk Level | Rủi ro chính |
|--------|-----------|--------------|
| FPTID | Medium | Logout "giả" — session/token thực tế không bị hủy dù UI đã ẩn trạng thái đăng nhập, hoặc profile hiển thị sai/nhầm tài khoản do lỗi caching SSO |

## Chi tiết rủi ro (bảng hợp nhất — 1 dạng cho mọi module)
| Risk ID | Module/Area | Rủi ro | Severity | Why (Source) | Test Focus | REQ/SC |
|---------|-------------|--------|----------|--------------|------------|--------|
| RISK-FPTID-01 | FPTID / SSO integration | Profile hiển thị sai/nhầm tài khoản (stale cache) khi đăng nhập tài khoản khác sau khi đã đăng xuất tài khoản trước | Medium-High | Chat PM 2026-08-03 "hiển thị đúng profile" — lớp lỗi caching SSO đã từng gặp ở các module khác trong project (vd stale profile display) | SC-FPTID-002, SC-FPTID-006 | REQ-FPTID-002 |
| RISK-FPTID-02 | FPTID / Session security | Logout chỉ ẩn UI, không thực sự hủy session/token phía client hoặc server — session "giả logout" (bảo mật) | Medium-High | Chat PM 2026-08-03 "logout thành công, văng session" — PM nhấn mạnh rõ session phải "văng", không chỉ đổi UI | SC-FPTID-005, SC-FPTID-008 | REQ-FPTID-004 |
| RISK-FPTID-03 | FPTID / Documentation gap | Thiếu đặc tả UI chính xác (vị trí nút Đăng nhập/Đăng xuất, field profile hiển thị) — chỉ có 1 screenshot (không thấy rõ nút) + yêu cầu bằng lời qua chat | Medium | DOC-v1.4-17 (bộ tài liệu mỏng nhất project tính tới nay) + C-FPTID-001/002/003 | Toàn bộ 8 SC — cần vibe-test STG để cụ thể hóa assertion trước khi automate | REQ-FPTID-001, REQ-FPTID-002 |
| RISK-FPTID-04 | FPTID / External redirect flow | Luồng redirect sang FPT ID bị gián đoạn (hủy giữa chừng, lỗi xác thực) có thể khiến web ecp rơi vào trạng thái lỗi/kẹt (loading treo, không rõ trạng thái đăng nhập) | Low-Medium | Derived — chưa có case thực tế ghi nhận, chỉ là rủi ro tiềm ẩn của kiến trúc external SSO redirect | SC-FPTID-007 | REQ-FPTID-005 |
| RISK-FPTID-05 | FPTID / Test environment | Chưa có tài khoản FPT ID test cụ thể (Account A/B) — cần QC/BA cung cấp trước khi vibe-test | Medium | Test data catalog §Ghi chú chung | Toàn bộ 8 SC (blocker cho EXECUTION, không blocker cho viết TC) | — |

> Risk ID format: `RISK-<MODULE>-<NN>`. Severity = High / Medium / Low (có thể Medium-High).

## Khuyến nghị tổng thể
1. **Resolve blocker clarifications trước generate-tc:** không có BLOCKER — 8 clarification đều non-blocking, có thể `/generate-tc --version v1.4 --module FPTID` ngay.
2. **Ưu tiên test P1 high-risk:** SC-FPTID-002 (đúng profile), SC-FPTID-004/005 (đăng xuất + văng session thật sự) — đây là 3/4 tiêu chí nghiệm thu cốt lõi PM đã chốt, ưu tiên vibe-test trước tiên khi có tài khoản test.
3. **Performance / cần môi trường:** Không áp dụng — module không có tải nặng, chỉ cần môi trường STG + tài khoản FPT ID test thật (RISK-FPTID-05) trước khi vibe-test/automation.
4. **ID/text cleanup (non-blocking, cần trước automation):** cụ thể hóa field profile (C-FPTID-002), vị trí nút Đăng nhập/Đăng xuất (C-FPTID-001/003), và điểm redirect đích sau login/logout (C-FPTID-004/005) — nên hỏi PM/BA hoặc quan sát trực tiếp khi vibe-test lần đầu trên STG.
