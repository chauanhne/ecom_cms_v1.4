# Risk Assessment — v1.4 (module RBAC — Phân quyền tính năng)

> Tách từ `risk_assessment.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30. Rủi ro cross-cutting toàn CMS (NFR gap, scope ngoài phạm vi, môi trường STG chưa xác nhận) giữ tại `../MEMORY.md` (index) thay vì lặp lại ở đây.
>
> **Structure-lock:** dùng DUY NHẤT 1 dạng bảng chi tiết hợp nhất bên dưới.

## Tổng quan
| Module | Risk Level | Rủi ro chính |
|--------|-----------|--------------|
| RBAC | High | Double-Gate Validation (BR02) là xương sống bảo mật toàn hệ thống CMS — lỗi ở lớp Backend (thiếu check 403) là lỗ hổng bảo mật nghiêm trọng (privilege escalation) |

## Chi tiết rủi ro
| Risk ID | Module/Area | Rủi ro | Severity | Why (Source) | Test Focus | REQ/SC |
|---------|-------------|--------|----------|--------------|------------|--------|
| RISK-CMS-07 | RBAC / Backend enforcement | BR02 Lớp 2 (Backend API check token + trả 403) là điểm yếu tiềm ẩn nhất nếu Dev chỉ làm Lớp 1 (ẩn UI) mà quên enforce Backend — dẫn tới privilege escalation qua API trực tiếp (Postman/curl) | High | DOC-v1.4-01 §III.4.b BR02 Lớp 2, page 16 | Security test: gọi trực tiếp API (bỏ qua UI) với token của role thiếu quyền Ghi trên từng module — bắt buộc PASS/FAIL rõ ràng theo mã 403 | SC-RBAC-005, REQ-RBAC-003 |
| RISK-CMS-23 | RBAC / Admin CMS quyền nhóm "Quản lý hệ thống" | Ảnh UI thật mới (`DOC-v1.4-14`) mâu thuẫn trực tiếp với REQ-RBAC-004 đã chốt (2 xác nhận BA độc lập trước đó) — nếu build thật đúng theo ảnh (Admin CMS CÓ quyền Sửa Quản lý Vai trò/Người dùng/Phân quyền tính năng), đây là lỗ hổng phân quyền nghiêm trọng (Admin CMS có thể tự leo thang tạo tài khoản Admin CMS khác hoặc sửa ma trận quyền) so với kỳ vọng BA ban đầu | High (nếu conflict xác nhận đúng theo ảnh) | Gap chủ động, phát hiện qua vibe-check ảnh UI mới — `C-CMS-027` OPEN | Vibe-test SC-RBAC-006/007/010/011/012 bằng account Admin CMS thật trên STG — verify chính xác quyền Sửa nhóm "Quản lý hệ thống" khớp REQ hiện tại (disabled) hay khớp ảnh mới (enabled), báo BA ngay nếu phát hiện sai lệch | SC-RBAC-006, SC-RBAC-007, SC-RBAC-010, SC-RBAC-011, SC-RBAC-012, REQ-RBAC-004 |

## Khuyến nghị tổng thể
> Danh sách đầy đủ (áp dụng chung, gốc cho cả 4 module CMS trước khi tách) — xem `../MEMORY.md` hoặc bản gốc trong git history. Trích các mục liên quan trực tiếp module này:

## Khuyến nghị tổng thể
1. **Clarifications (2026-07-20 update — 7/8 RESOLVED, 0 BLOCKER):** ✅ C-CMS-001 (version numbering — xác nhận bản chốt v1.4) · ✅ C-CMS-002 (scope 6 module — đã phát triển version trước, QC không join test) · ⏳ **C-CMS-003 vẫn OPEN** (định nghĩa "trang mẫu cha" — user note lại, confirm sau) · ✅ C-CMS-004 (mã component chuẩn = `timer-camp-countdown`) · ✅ C-CMS-005 (component riêng-template tra đúng bảng template, thư viện 17 khối chỉ tham khảo) · ✅ C-CMS-006 (Unique URL Check = chặn lưu + báo lỗi, message TBD) · ✅ C-CMS-007 (luồng Nháp→Đang chạy = bấm "Hoàn thành") · ✅ C-CMS-008 (Meta Title/Description = chặn cứng khi vượt giới hạn). Toàn bộ 118 SC (sau tách 2026-07-21, xem `MEMORY.md §10`) đủ điều kiện generate-tc ngay — C-CMS-003 còn OPEN nhưng không chặn (không ảnh hưởng khả năng viết SC-TAG-004/005, chỉ thiếu chi tiết định nghĩa loại trang cha).
2. **Ưu tiên test P1 high-risk:** RBAC Double-Gate Backend (SC-RBAC-005 — security-critical), USER revoke-session (SC-USER-009) + chặn sửa/khóa Super Admin (SC-USER-011..014), LDP 4-trạng-thái + URL Route (SC-LDP-007/008/023/024/026/027), TAG Override (SC-TAG-004/007).
3. **Cần môi trường trước khi vibe-test:** URL/route CMS admin trên STG cho LDP/TAG/USER/RBAC chưa xác nhận (RISK-CMS-12) — cần đủ 4 tài khoản test theo 4 role (SuperAdmin/Admin CMS/Biên tập viên/Viewer) để test RBAC + USER đầy đủ. Cần data PDH thật (gói/combo) để test đồng bộ LDP (RISK-CMS-03). Cần kho FAQ chung + danh mục URL Slug Prefix có sẵn.
4. **Security-focus (không thể chỉ test qua UI):** SC-RBAC-005 bắt buộc test bằng công cụ gọi API trực tiếp (Postman/curl) với token role thiếu quyền — đây là lỗ hổng privilege escalation nếu Dev chỉ làm Frontend gate mà quên Backend.
5. **ID/text cleanup phát hiện trong doc (non-blocking, verify khi automation gắn locator):** "Defalut" (=default, STT6 Redirect), "maxlenght" không xuất hiện ở doc này (khác v1.3-04) nhưng có "pusblish"/"hoàn thành" viết hoa-thường không nhất quán trong Workflow §III.1.a; mã `timer-cam-countdown` vs `timer-camp-countdown` (C-CMS-004); "Quyền lý hệ thống" = typo "Quản lý hệ thống" (§III.4 Pre-condition).
6. **Vibe-test kênh LDP Camera AI sau khi generate sheet `LDP_Camera` (2026-07-23 (5)):** 42 SC (SC-LDP-077..118, sheet TC riêng `LDP_Camera`) ưu tiên chạy P1 trước (Data Accuracy, SC-LDP-077..092) rồi tới P2 (Long Content 093..106, Tương tác 107..118) trên STG thật — đặc biệt SC-LDP-111/112 (Combo tab filter) trả lời dứt điểm nghi vấn C-CMS-018 bằng test động. Nếu phát hiện bug thật (đặc biệt tab filter/FAQ binding), khả năng cao lan sang cả 4 template LDP còn lại (Campaign Wi-Fi 7/Internet/SA-FPT Play/Thu Lead) vì cùng dùng chung component `combo-cam`/`faq-cam`. Nội dung content-quality (typo "ECXELLENCE", ảnh giải thưởng không khớp, combo trùng lặp — xem `MEMORY.md` DOC-v1.4-06) không phải gap yêu cầu, khuyến nghị báo trực tiếp content editor/BA, không cần QA xử lý qua pipeline.
6. **Regression:** Không có — v1.4 CMS là subsystem admin hoàn toàn mới (route/menu riêng), không sửa đổi bất kỳ block/luồng nào của COMMON/UF/INET/AP/CAM/PROMO/VOU/CO/CAM/PKG đã có. Không cần regression scope cho v1.0/v1.3.
