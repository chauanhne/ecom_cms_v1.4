# MCP Session Log — VR-005 — 2026-07-10

## Session info

- Platform: web (Playwright MCP)
- Base URL: http://ecp-stag.fpt.net/
- Pre-flight: ✅ browser_navigate + browser_snapshot đều OK ngay từ lần gọi đầu

## Call summary (theo nhóm chức năng)

| Nhóm | MCP methods dùng | Số lần gọi (ước tính) | Kết quả |
|------|-------------------|------------------------|---------|
| Pre-flight + Login | browser_navigate, browser_snapshot, browser_type, browser_click | 6 | OK |
| Danh sách — filter/search/pagination | browser_click, browser_type, browser_select_option, browser_find, browser_snapshot, browser_press_key(Enter) | ~40 | OK |
| Danh sách — bulk edit/checkbox | browser_click, browser_find, browser_take_screenshot | ~15 | OK |
| Danh sách — navigation (Tạo mới/edit icon) | browser_click, browser_navigate, browser_take_screenshot | ~6 | OK |
| Tạo mới — form fill + validation | browser_click, browser_type, browser_find, browser_snapshot, browser_press_key(Escape), browser_evaluate | ~45 | OK (1 lần Escape không đóng được popup select2 — dùng evaluate JS click `.select2-selection__choice__remove` thay thế) |
| Debug Kênh bán disabled | browser_console_messages, browser_network_requests, browser_evaluate | 4 | Xác nhận API 200 OK, field disabled do 0 option khả dụng (BR-06), không phải lỗi JS |
| Screenshots (evidence) | browser_take_screenshot | 13 | Tất cả OK, lưu `screenshots/*.png` |

**Tổng MCP calls ước tính: ~130**
**find_element / snapshot calls: ~75** (success: 100%, NOT FOUND: 0 — trừ 2 lần ref stale do page re-render, đã snapshot lại và retry thành công)
**Action calls (click/type/select): ~55**
**Failures:** 2 lần `ref not found` (stale reference sau khi DOM re-render) → khắc phục bằng snapshot lại; 1 lần Escape không đóng popup select2 → khắc phục bằng `browser_evaluate` gọi trực tiếp DOM click.

## Ghi chú audit

- Không dùng ADB/coordinate-tap — toàn bộ tương tác qua Playwright MCP role/ref selectors hoặc `browser_evaluate` (khi UI framework select2 chặn click chuẩn).
- 1 bản ghi thật đã được tạo trên STG qua thao tác Lưu hợp lệ (TC-PROMO-024) — xem cảnh báo trong vibe-report.md.
