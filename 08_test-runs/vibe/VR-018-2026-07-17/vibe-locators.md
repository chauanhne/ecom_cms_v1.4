# Vibe Locators — v1.3 — VR-018 — 2026-07-17

> Captured via Playwright MCP during this run.
> Mark legend: ✅ Verified (MCP find+action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md (audit trail)
> Platform: web

## Page: Danh sách nội dung ưu đãi gói bán (`/content/sales-package/promotion-content`)

| Element | Action Used | Locator Strategy | Locator Value | Verified | MCP call ref | TC/Bug refs |
|---------|------------|-------------------|----------------|----------|--------------|-------------|
| "+ Tạo mới" link | click | role+name | `link "+ Tạo mới"` → `/content/sales-package/promotion-content/create` | ✅ | browser_click | Create flow |
| Filter "Loại gói" (Select2) | click+select | role | `combobox` trigger id `#select2-packageTypeFilter-container`; option `role=option[name="Hyperfast"]` | ✅ | browser_click | BUG-013 recheck |
| Nút "Tìm kiếm" | click | role+name | `button "Tìm kiếm"` | ✅ | browser_click | BUG-013 recheck (sanity: filter 57→2 records đúng) |
| Checkbox chọn dòng | click | role (per-row) | `row[name~="…"] getByRole('checkbox')` | ✅ | browser_click | Bulk edit flow |
| Nút "Chỉnh sửa" (bulk, header) | click | role+name | `button " Chỉnh sửa"` (disabled khi <2 dòng cùng Loại gói được chọn, enable khi hợp lệ) | ✅ | browser_click | SC-PROMO-011/012/013 |
| Link edit từng dòng | navigate | href pattern | `/content/sales-package/promotion-content/edit/{id}` | ✅ | browser_navigate | Edit flow |

## Page: Tạo mới (`/content/sales-package/promotion-content/create`)

| Element | Action | Strategy | Value | Verified | MCP call ref |
|---------|--------|----------|-------|----------|--------------|
| Loại gói* (Select2) | click+select | css id | `#select2-packageTypeSelect-container` | ✅ | browser_click |
| Gói bán* (Select2 multi search) | click+type+select | role | `searchbox "Chọn gói bán"` → `option[name="<gói>"]` | ✅ | browser_click |
| Kênh bán* (Select2 multi) | click+select | role | `searchbox "Chọn kênh bán"` → `option[name="hifpt"\|"fpt.vn"\|"tongdaiwifi"]` | ✅ | browser_click |
| Gói tính cước (per-cycle-row) | click+select | role (cell-scoped) | `cell.filter({hasText:'Trả trướcTrả sau'}) → combobox` → option `"Trả trước"`/`"Trả sau"` (option rỗng = default) | ✅ | browser_click — **BUG-005 evidence: default option rỗng/không text** |
| Chu kỳ (per-cycle-row) | click+select | role (cell-scoped) | combobox trong ô Chu kỳ → option `"N tháng"` (N=1..36) | ✅ | browser_click |
| Tag line textbox | type | role+name | `textbox "Nhập tag line"` | ✅ | browser_type — dùng để test XSS payload (BUG-001 regression) |
| Nội dung ưu đãi textbox | type | role+name | `textbox "Nhập nội dung ưu đãi"` | ✅ | browser_type |
| Nút "Lưu" | click | role+name | `button "Lưu"` | ✅ | browser_click |
| Nút "Hủy" | (not exercised này run) | role+name | `button "Hủy"` | ⏳ | — |

## Page: Chỉnh sửa 1 (`/content/sales-package/promotion-content/edit/{id}`)

Cùng cấu trúc field với Tạo mới (Select2 Loại gói/Gói bán/Kênh bán readonly-select, bảng cycle-row Gói tính cước/Chu kỳ/Tag line/Nội dung ưu đãi). Locator giống hệt trang Tạo mới — verified lại độc lập trên record id=74 (2 lần: load ban đầu + load sau khi lưu XSS payload).

## Page: Chỉnh sửa nhiều (`/content/sales-package/promotion-content/edit-multiple?ids={id1},{id2}`)

| Element | Action | Strategy | Value | Verified | MCP call ref |
|---------|--------|----------|-------|----------|--------------|
| Loại gói* (readonly, pre-filled) | verify | textbox value | `textbox "Hyperfast"` disabled/readonly | ✅ | browser_snapshot |
| Gói bán* (multi, pre-filled từ selection) | verify | listbox selected options | 2 option selected: tên 2 gói đã tick ở danh sách | ✅ | browser_snapshot |
| Kênh bán* | click+select | role | giống trang Tạo mới | ✅ | browser_click |
| Cycle-row (Gói tính cước/Chu kỳ/Tag line/Nội dung ưu đãi) | fill | giống trang Tạo mới | mặc định **1 dòng trống** (không load lại data cũ của 2 record — đúng thiết kế SC-PROMO-050) | ✅ | browser_click/type |
| Nút "Lưu" (bulk) | click | role+name | `button "Lưu"` → redirect list, cả 2 record cùng cập nhật | ✅ | browser_click |

## Navigation Flow (chỉ ghi các luồng đã đi qua thật trong run này)

| From | Trigger | To | Verified by |
|------|---------|-----|------------|
| /content/sales-package/promotion-content | click "+ Tạo mới" | /create | Create record #74 |
| /create | click "Lưu" (happy path) | /content/sales-package/promotion-content (list, total 55→56) | record #74 |
| /content/sales-package/promotion-content | navigate edit/74 | /edit/74 | Edit + XSS payload test |
| /edit/74 | click "Lưu" | list (total vẫn 56, record #74 update, không duplicate) | BUG-001/BUG-003 regression pass |
| /content/sales-package/promotion-content | click "+ Tạo mới" | /create | Create record #75 |
| /create | click "Lưu" | list (total 56→57) | record #75 |
| /content/sales-package/promotion-content | tick 2 checkbox (id 74,75) → click "Chỉnh sửa" | /edit-multiple?ids=75,74 | Bulk edit flow |
| /edit-multiple | click "Lưu" | list (total vẫn 57, cả 2 record cập nhật đồng thời, sort đúng lên đầu) | SC-PROMO-050/051 regression pass |
| /content/sales-package/promotion-content | chọn filter Loại gói=Hyperfast, Enter (không click Tìm kiếm) | (stay, không lọc, vẫn tổng 57) | BUG-013 regression — vẫn tái hiện |
| /content/sales-package/promotion-content | chọn filter Loại gói=Hyperfast, click "Tìm kiếm" | (lọc đúng, tổng 2) | Sanity check: search button logic OK |
