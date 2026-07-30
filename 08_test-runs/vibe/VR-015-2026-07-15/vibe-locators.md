# Vibe Locators — v1.3 — VR-015 — 2026-07-15

> Captured via Playwright MCP during this run (`--module PROMO --all` full re-run).
> Mark legend: ✅ Verified (MCP find+action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md
> Platform: web
> Đa số locator form Tạo mới/Chỉnh sửa đã capture đầy đủ ở VR-005~008/014 (`vibe-locators-latest.md`) — file này chỉ bổ sung locator MỚI/khác biệt phát hiện trong full re-run.

## Page: Danh sách (/content/sales-package/promotion-content)

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Loại gói filter (select2) | click+select | css id | `#select2-packageTypeFilter-container` | ✅ | TC-005 |
| Loại sản phẩm filter (select2) | click+select | css id | `#select2-skuTypeFilter-container` | ✅ | TC-006 |
| Dịch vụ multi-select searchbox | click+type | role=searchbox | "Chọn dịch vụ" | ✅ | TC-007 |
| Nhóm dịch vụ multi-select searchbox (cascade) | click+type | role=searchbox | "Chọn nhóm dịch vụ" | ✅ | TC-008 |
| "Lọc theo gói bán" searchbox — Enter submit | type+submit | role=searchbox | "Lọc theo gói bán", `.press('Enter')` | ✅ | TC-009 |
| Pagination page-size select | select_option | css id | `#ddlPageSize` | ✅ | TC-010 |
| Header select-all checkbox | click | role=columnheader→checkbox (first columnheader) | — | ✅ | TC-014 |
| Server-error dialog (SweetAlert2) | verify+dismiss | role=dialog / button "Thoát!" | text "Không thể tải dữ liệu. Vui lòng thử lại sau." | ✅ | TC-021 (real transient 502) |
| "Remove all items" (×) per multi-select | click | title attr | `getByTitle('Remove all items')` | ✅ | TC-007/019 |

## Page: Tạo mới (/content/sales-package/promotion-content/create)

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Loại gói select2 | click | css id | `#select2-packageTypeSelect-container` | ✅ | TC-025 |
| Gói tính cước pristine value | evaluate | css | `select.form-select.js-charge-type` (value="" pristine) | ✅ | BUG-005 confirm |
| Chu kỳ select (per-row) | click+select | role=combobox nested in cell, native `select.js-cycle-period` | option text "1 tháng" etc | ✅ | TC-033/034/039 |
| "Xóa dòng" icon (Nội dung ưu đãi) | click | title attr | `getByTitle('Xóa dòng')` → triggers confirm dialog if last line | ✅ | TC-037 |
| "Thu gọn chu kỳ" icon | click | title attr | `getByTitle('Thu gọn chu kỳ')` | ✅ | TC-040 |
| "Thêm chu kỳ" button | click | role=button | " Thêm chu kỳ" (leading icon char) | ✅ | TC-033/039 |
| Duplicate-cycle save-block dialog | verify | role=dialog | text "Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần." | ✅ | TC-034 — **NEW message, capture for TC-MASTER sync** |
| Required-field inline error | verify | text sibling of combobox | "Trường này là bắt buộc." | ✅ | TC-028 |
| Hủy-confirm dialog | verify | role=dialog | "Bạn có chắc muốn hủy? Dữ liệu chưa lưu sẽ bị mất." + button "Xác nhận" | ✅ | TC-044/048 |
| `window.__promotionContentEditModel.Cycles[].MonthNumber===0` | evaluate | JS global | whole-package content marker | ✅ | TC-056 |
| Tab "SKU" | verify (still blocked) | role=button | `button "SKU" [disabled]` | ✅ (confirmed still disabled) | TC-055/057 |

## Page: Chỉnh sửa nhiều (/content/sales-package/promotion-content/edit-multiple?ids=...)

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| URL pattern | verify | URL | `/edit-multiple?ids={id1},{id2}` | ✅ | TC-012 |
| Form pristine state (all cleared) | verify | browser_snapshot | Kênh bán + Cấu hình nội dung ưu đãi + 2 rich-text editors all empty despite source records having data | ✅ | TC-050 |
| Lưu → update in-place | verify | evaluate on reload | `Id` unchanged post-save, no new record created | ✅ | TC-051 |

## Navigation Flow (MCP-traversed this run)

| From | Trigger | To | Verified by |
|------|---------|-----|--------------|
| Danh sách | click checkbox ×2 (same Loại gói) + click "Chỉnh sửa (chung)" | /edit-multiple?ids=66,65 | TC-012 |
| /create | Lưu with 2 Gói bán selected | Danh sách, 2 new records created | TC-024/043 |
| /create (empty form) | Lưu | stays /create, inline errors + dialog | TC-028 |
| /create (unsaved changes) | Hủy → Xác nhận | Danh sách, no record created | TC-044 |
| /edit/{id} (duplicate cycle attempt) | Lưu | stays /edit, dialog "Cặp...bị trùng" | TC-034/BUG-009 |

## API/network evidence

| Endpoint | Trigger | Result |
|----------|---------|--------|
| `POST .../get-promotion-content-list` | pagination page-2 click (transient) | 502 Bad Gateway once, recovered on retry — confirms TC-021 real-world error handling |
