# Vibe Locators — v1.3 — VR-009 — 2026-07-10

> Captured via Playwright MCP during this run (free-test, module "Ưu đãi PTTT" — chưa có TC chính thức).
> Mark legend: ✅ Verified (MCP find+action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md (audit trail)
> Platform: web (Playwright MCP)

## Page: Danh sách nội dung PTTT (`/content/checkout`)

| Element | Action Used | Locator Strategy | Locator Value | Verified | MCP call ref |
|---------|------------|-------------------|----------------|----------|---------------|
| "+ Tạo mới" link | click/nav | role+name | `getByRole('link', { name: '+ Tạo mới' })` → `/content/checkout/create` | ✅ | mcp-log #6 (nav confirmed) |
| Search textbox | type | role+name | `getByRole('textbox', { name: 'Tìm kiếm tên cấu hình' })` | ✅ | mcp-log #3 |
| Tìm kiếm button | click | role+name | `getByRole('button', { name: 'Tìm kiếm' })` | ✅ | mcp-log #4 |
| Gói bán filter searchbox | (not interacted) | role+name | `getByRole('searchbox', { name: 'Gói bán' })` | ⏳ Pending | — |
| Kênh bán filter searchbox | (not interacted) | role+name | `getByRole('searchbox', { name: 'Kênh bán' })` | ⏳ Pending | — |
| Row edit link | click/nav | href pattern | `/content/checkout/edit/{id}` | ✅ | mcp-log #9 |
| List API endpoint | (network) | POST | `/content/checkout/get-checkout-content-list` (form-urlencoded: `keyword`, `pageIndex`, `pageSize`) | ✅ | mcp-log #5 |

## Page: Tạo mới / Chỉnh sửa PTTT (`/content/checkout/create`, `/content/checkout/edit/{id}`)

| Element | Action Used | Locator Strategy | Locator Value | Verified | MCP call ref |
|---------|------------|-------------------|----------------|----------|---------------|
| Tên cấu hình input | type | role+name | `getByRole('textbox', { name: 'Nhập tên cấu hình' })` (name attr `ConfigName`) | ✅ | mcp-log #7 |
| "Áp dụng cho tất cả các gói" checkbox | click | role+name | `getByRole('checkbox', { name: 'Áp dụng cho tất cả các gói' })` | ✅ | mcp-log #7 |
| Kênh bán searchbox | click+type+select | role+name | `getByRole('searchbox', { name: 'Chọn kênh bán' })` → options `getByRole('option', { name: '<channel>' })` | ✅ | mcp-log #7, #19 |
| Payment method row — Tên phương thức | (readonly, not editable) | name attr | `input[name="PaymentMethods[{i}].Name"]` — **readonly**, no `browser_type` possible | 🚫 (by design — readonly) | mcp-log #7 (TimeoutError confirms readonly) |
| Payment method row — Mô tả textarea/input | type | role+name (per row) | `getByPlaceholder('Nhập mô tả')` scoped to row — name attr `PaymentMethods[{i}].Descriptions[{j}].Description` | ✅ | mcp-log #7 |
| Payment method row — Hết hạn date | (not interacted) | name attr | `input[type=text][placeholder="dd/mm/yyyy"]` per row | ⏳ Pending | — |
| Lưu button | click | role+name | `getByRole('button', { name: 'Lưu' })` | ✅ | mcp-log #8, #15, #19 |
| Hủy link | (not interacted) | role+name | `getByRole('link', { name: 'Hủy' })` → `/content/checkout` | ⏳ Pending | — |
| Required-field error (Kênh bán) | verify | text | `"Vui lòng chọn kênh bán."` — sibling text node below Kênh bán field | ✅ | mcp-log #15 |
| Broken-attribute leaked text (BUG evidence) | verify | DOM attr | `document.querySelector('[data-initial-bundle-id]')` (present when clean, `null` when payload breaks attribute) | ✅ | mcp-log #14, #20 |
| Payment methods data blob | verify | DOM attr | `[data-initial-payment-methods]` (JSON, single-quote delimited — **root cause of BUG-006**) | ✅ | mcp-log #14 |

## Navigation Flow (only MCP-traversed flows)

| From | Trigger | To | MCP-verified |
|------|---------|-----|---------------|
| /content/checkout | MCP click "+ Tạo mới" (nav) | /content/checkout/create | mcp-log #6 |
| /content/checkout/create | MCP click Lưu (valid form) | /content/checkout (list, new row appended, id=18) | mcp-log #8 |
| /content/checkout/edit/18 | MCP click Lưu (Kênh bán empty) | stays on /content/checkout/edit/18 + inline error | mcp-log #15 |
| /content/checkout/edit/18 | MCP click Lưu (Kênh bán re-selected) | /content/checkout (list, same id=18 updated, no duplicate) | mcp-log #19 |

## ⚠️ Security Finding (not a normal locator — logged here per skill's evidence-capture convention)

`data-initial-payment-methods='[...]'` attribute is populated server-side without HTML-attribute-safe escaping of the `Descriptions[].Description` field (only JSON `\"` escaping applied, single quotes and `<`/`>` untouched). See `05_bug-reports/BUG-006-html-injection-mo-ta-pttt-vo-attribute-lo-du-lieu.md` for full analysis.
