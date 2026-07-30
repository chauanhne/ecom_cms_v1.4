# MCP Session Log — VR-006 — 2026-07-10

## Session info
- Platform: web (Playwright MCP), tiếp tục session VR-005 (đã login, không cần pre-flight lại)
- Pre-flight: ✅ kế thừa từ VR-005 (browser_navigate xác nhận vẫn giữ session)

## Call summary

| Nhóm | MCP methods dùng | Số lần gọi (ước tính) | Kết quả |
|------|-------------------|------------------------|---------|
| Tạo mới — TC-026/027 multi-select | browser_click, browser_find, browser_snapshot, browser_press_key(Escape) | ~20 | OK |
| Validation ký tự/số dòng/chu kỳ (036-040) | browser_evaluate (loop click + maxLength check), browser_take_screenshot | ~10 | OK — 2 dialog "Tối đa 5 dòng..." + "Đã hết chu kỳ..." xác nhận qua screenshot |
| Rich text (041/042) | browser_click, browser_type, browser_press_key(Ctrl+A), browser_evaluate | ~6 | OK (Bold xác nhận qua innerHTML check) |
| Hủy (044/048) | browser_click, browser_take_screenshot, browser_find | ~6 | OK |
| Chỉnh sửa đơn Lưu thật (047) | browser_navigate, browser_find, browser_type, browser_click | ~5 | OK |
| Chỉnh sửa nhiều Lưu thật (050/051) | browser_click, browser_find, browser_snapshot, browser_type | ~20 | OK |
| Tab disabled check (055/057) | browser_evaluate | 1 | OK — xác nhận `disabled: true` |

**Tổng MCP calls ước tính: ~70**
**Failures:** 1 lần `browser_evaluate` loop xoá 35 dòng chu kỳ thất bại do modal xác nhận chặn vòng lặp đồng bộ ("Xóa chu kỳ" dialog) — khắc phục bằng cách bỏ draft thay vì cleanup thủ công.

## Ghi chú audit
- Draft 36-chu-kỳ test (TC-039) và multi-package test (TC-026) **KHÔNG được Lưu** — không tạo rác trên STG.
- 2 record thật đã sửa (không phải tạo mới): id=8 (TC-047), id=18+17 (TC-050/051) — xem cảnh báo trong vibe-report.md.
