# Vibe Locators — v1.3 — VR-010 — 2026-07-10

> Captured via Playwright MCP during this run (free-test, module "Gói bán" — list/Tạo mới/Chỉnh sửa — chưa có TC-MASTER chính thức cho module này).
> Mark legend: ✅ Verified · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md (audit trail — includes note on environment instability mid-run)
> Platform: web (Playwright MCP)

## Page: Danh sách nội dung gói bán (`/content/sales-package`)

| Element | Action Used | Locator Strategy | Locator Value | Verified | MCP call ref |
|---------|------------|--------------------|-----------------|----------|---------------|
| "+ Tạo mới" link | click/nav | role+name | `getByRole('link', { name: '+ Tạo mới' })` → `/content/sales-package/create` | ✅ | mcp-log #9 |
| Search textbox | type | role+name | `getByRole('textbox', { name: 'Tìm kiếm gói bán' })` | ✅ | mcp-log #5 |
| Tìm kiếm button | click | role+name | `getByRole('button', { name: 'Tìm kiếm' })` | ✅ | mcp-log #5 |
| Row edit link | click/nav | href pattern | `/content/sales-package/edit/{id}` | ✅ | mcp-log #7, #13 |
| List API | network | POST | `/content/sales-package/get-bundle-channel-list` (form-urlencoded) | ✅ | mcp-log #6 |

## Page: Tạo mới / Chỉnh sửa nội dung gói bán (`/content/sales-package/create`, `/edit/{id}`)

| Element | Action Used | Strategy | Value | Verified | MCP call ref |
|---------|------------|----------|-------|----------|---------------|
| Gói bán select2 (create only) | click+type+select | css id | `#select2-bundleSelect-container` trigger → searchbox inside expanded listbox → `getByRole('option', { name: '<bundle>' })` | ✅ | mcp-log #10 |
| Tên hiển thị trên kênh | type | role+name | `getByRole('textbox', { name: 'Nhập tên hiển thị trên kênh' })` (auto-filled from Gói bán selection, editable) | ✅ | mcp-log #10 |
| Kênh bán select2 | click+select | role+name | `getByRole('searchbox', { name: 'Chọn kênh bán' })` → `getByRole('option', { name: '<channel>' })` | ✅ | mcp-log #10 |
| Tag line | type | role+name | `getByRole('textbox', { name: 'Nhập tag line' })` | ✅ | mcp-log #11 — XSS payload safe |
| Tiêu đề chung đặc quyền | type | role+name | `getByRole('textbox', { name: 'Đặc quyền dành riêng cho bạn' })` | ✅ | mcp-log #11 — XSS payload safe |
| "+ Thêm đặc quyền" button | click | role+name | `getByRole('button', { name: '+ Thêm đặc quyền' })` | ✅ | mcp-log #11 |
| Đặc quyền row — Tiêu đề | type | role+name (scoped per row) | `getByRole('textbox', { name: 'Nhập tiêu đề đặc quyền' })` | ✅ | mcp-log #11 — XSS payload safe |
| Đặc quyền row — Nội dung | type | role+name (scoped per row) | `getByRole('textbox', { name: 'Nhập nội dung đặc quyền' })` | ✅ | mcp-log #11 — XSS payload safe |
| Mô tả card gói (rich text, Quill) | click+type | css id | `#bundleCardDescriptionEditor .ql-editor` (contenteditable, role=paragraph inside) | ✅ | mcp-log #11, #16 — XSS payload safe (typed + synthetic paste both sanitized) |
| Mô tả ngắn (rich text) | (not tested with payload) | css id | `#bundleShortDescriptionEditor .ql-editor` (inferred from pattern, not directly verified this run) | ⚠️ Inferred | — |
| Mô tả dài (rich text) | (not tested with payload) | css id | `#bundleLongDescriptionEditor .ql-editor` (inferred from pattern, not directly verified this run) | ⚠️ Inferred | — |
| Lưu button | click | role+name | `getByRole('button', { name: 'Lưu' })` | ✅ | mcp-log #12, #18 |
| Required-field error (Kênh bán) | verify | text | `"Vui lòng chọn kênh bán."` | ✅ | mcp-log #18 |

## Navigation Flow (only MCP-traversed flows, this run)

| From | Trigger | To | MCP-verified |
|------|---------|-----|---------------|
| /content/sales-package | MCP click "+ Tạo mới" | /content/sales-package/create | mcp-log #9 |
| /content/sales-package/create | MCP click Lưu (valid form) | /content/sales-package (list, new row id=145) | mcp-log #12 |
| /content/sales-package/create | MCP click Lưu (Kênh bán empty) | stays + inline error | mcp-log #18 |

## ✅ Positive Security Finding (contrast with BUG-001/BUG-006)

Unlike the sibling modules PROMO (`BUG-001`) and PTTT (`BUG-006`), this module's rich-text/free-text fields (Tag line, Đặc quyền title/content, and Quill-based Mô tả card gói) **correctly HTML-entity-encode all tested payloads** (`<script>`, `<img onerror>`, `'`, `"`, `<b>`) both on typed input and via a synthetic paste event. No stored XSS, no HTML/attribute-breaking, no data loss observed on reload of record id=145. No `data-initial-*` JSON-blob-in-attribute pattern is used by this module's edit page (confirmed via DOM scan on record id=44), which structurally rules out the BUG-006 injection vector here.

## ⚠️ Untested (cut short — see mcp-session-log.md "Notes")

- Duplicate Gói bán + Kênh bán combination validation
- maxLength boundary (4000 ký tự) for Mô tả card gói
- "Tối đa 10 đặc quyền" / "Tối đa 3 link video" limits
- Image/banner upload validation (JPG/PNG, 1MB limit, "tối đa 10 ảnh")
- Actual edit-and-save flow on an existing record's own image/rich-text content (only create→reload tested, not modify-existing→save)
- "Mô tả ngắn" / "Mô tả dài" editors not directly payload-tested this run (only "Mô tả card gói" was, pattern strongly suggests same Quill component reused, but not confirmed)
