# MCP Session Log — VR-007 — 2026-07-10

## Session info
- Platform: web (Playwright MCP), tiếp tục session VR-005/006 (đã login)
- Pre-flight: ✅ kế thừa, xác nhận qua browser_navigate + browser_snapshot đầu phiên

## Call summary

| Nhóm | MCP methods dùng | Số lần gọi (ước tính) | Kết quả |
|------|-------------------|------------------------|---------|
| Regression spot-check (list/create) | browser_navigate, browser_click, browser_find, browser_snapshot | ~15 | OK |
| Thiết bị vs Dịch vụ investigation | browser_click, browser_find, browser_evaluate | ~15 | OK |
| Invalid ID test | browser_navigate, browser_console_messages | 2 | OK |
| XSS injection + evidence gathering | browser_click, browser_type, browser_find, browser_navigate, browser_evaluate, browser_console_messages, browser_take_screenshot | ~35 | OK — phát hiện CRITICAL finding |
| Remediation attempt (thất bại) | browser_click, browser_type, browser_find | ~15 | Lưu "thành công" nhưng thực chất tạo record mới (id=22), không sửa được record 21 |
| Regression spot-check khác | browser_click, browser_type, browser_snapshot | ~8 | OK |

**Tổng MCP calls ước tính: ~90**
**Failures:** 0 MCP call thất bại kỹ thuật; nhưng phát hiện **1 lỗi ứng dụng nghiêm trọng** (XSS + hỏng record vĩnh viễn qua UI) không phải lỗi MCP.

## Ghi chú audit

- Đã tạo 2 record thật trên STG: id=21 (Combo Sky/hifpt — **HỎNG, cần Dev xử lý**) và id=22 (Combo Sky/fpt.vn — duplicate ngoài ý muốn, an toàn để xoá).
- Không có destructive action nào khác ngoài việc tạo test data phục vụ phát hiện lỗi (theo đúng phạm vi free-test được yêu cầu).
