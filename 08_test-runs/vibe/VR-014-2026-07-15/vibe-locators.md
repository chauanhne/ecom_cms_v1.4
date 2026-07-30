# Vibe Locators — v1.3 — VR-014 — 2026-07-15

> Captured via Playwright MCP during this run.
> Mark legend: ✅ Verified (MCP find+action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md (audit trail)
> Platform: web
> Scope: free-test retest, không chạy full TC-MASTER — chỉ capture locator mới/khác so với `vibe-locators-latest.md` hiện có (VR-005~VR-008 đã capture phần lớn form Tạo mới/Chỉnh sửa PROMO).

## Page: Danh sách (/content/sales-package/promotion-content)

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| Cột "Loại gói" trong bảng danh sách | verify | accessibility | columnheader "Loại gói" (vị trí thứ 3, sau "Gói bán") | ✅ | mcp-log #6 | Retest BUG-004 |

## Page: Tạo mới (/content/sales-package/promotion-content/create)

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| Gói bán search dropdown | click+type | role=searchbox | "Chọn gói bán" | ✅ | mcp-log #16 | Retest BUG-001 write-path |
| Kênh bán search dropdown | click | role=searchbox | "Chọn kênh bán" (lưu ý: click trực tiếp option `<option>` native bị overlay chặn — phải click vào searchbox trước để mở dropdown select2) | ✅ | mcp-log #16 | — |
| Gói tính cước select (pristine) | evaluate | css | `select.form-select.js-charge-type` | ✅ | mcp-log #15 | Retest BUG-005 |
| Chu kỳ select | click+select | role=combobox (select2 wrapper của `select.js-cycle-period`) | option "1 tháng" | ✅ | mcp-log #16 | — |
| Tag line textbox | type | role=textbox | placeholder "Nhập tag line" | ✅ | mcp-log #16 | Retest BUG-001/003 |
| Nội dung ưu đãi textbox | type | role=textbox | placeholder "Nhập nội dung ưu đãi" | ✅ | mcp-log #16 | Retest BUG-001 |
| Lưu button | click | role=button | "Lưu" | ✅ | mcp-log #18 | — |

## Page: Chỉnh sửa (/content/sales-package/promotion-content/edit/{id})

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| `window.__promotionContentEditModel` | evaluate | JS global | in-page inline `<script>` init-data | ✅ | mcp-log #9, #26 | Retest BUG-001/003 — confirms Unicode-escaping fix (`<`/`>`) and Cycles persistence |

## Navigation Flow (only MCP-traversed flows this run)

| From | Trigger | To | MCP-verified |
|------|---------|-----|--------------|
| /content/sales-package/promotion-content | click "+ Tạo mới" equivalent (direct navigate) | /create | Retest BUG-001 write-path |
| /create | click Lưu (valid form) | /content/sales-package/promotion-content (id=64 created) | Retest BUG-001 |
| /edit/64 | click Lưu (Tag line only changed) | /content/sales-package/promotion-content (no error) | Retest BUG-003 |

**Note:** Đa số locator form Tạo mới/Chỉnh sửa PROMO đã được capture chi tiết ở các run trước (VR-005~VR-008, xem `vibe-locators-latest.md`). Run này chỉ bổ sung locator mới liên quan retest (cột "Loại gói", init-data script global) — không lặp lại toàn bộ registry cũ.
