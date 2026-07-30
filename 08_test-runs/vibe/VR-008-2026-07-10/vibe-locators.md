# Vibe Locators — v1.3 — VR-008 — 2026-07-10

> Captured via Playwright MCP during this run.
> Mark legend: ✅ Verified (MCP find+action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md (audit trail)
> Platform: web
> Ghi chú: run này tập trung free-test/API, không cover toàn bộ elements PROMO — xem `vibe-locators-latest.md` cho tập hợp locator đầy đủ hơn từ VR-005/006.

## Page: Login (/login)

| Element | Action Used | Strategy | Value | Verified | MCP call ref |
|---------|------------|----------|-------|----------|--------------|
| Email/Username textbox | type | role+name | textbox "Enter your email or username" | ✅ | mcp-log #5 |
| Password textbox | type | role+name | textbox "******" | ✅ | mcp-log #5 |
| Login button | click | role+name | button "login" | ✅ | mcp-log #5 |

## Page: Danh sách (/content/sales-package/promotion-content)

| Element | Action Used | Strategy | Value | Verified | MCP call ref |
|---------|------------|----------|-------|----------|--------------|
| "Lọc theo gói bán" searchbox | type | role+name | searchbox "Lọc theo gói bán" | ✅ | mcp-log #21 |
| Row checkbox | click | css (select2 row nth-child) | `tr:nth-child(N) > td > .form-check-input` | ✅ | mcp-log #28-29 |
| "Chỉnh sửa (chung)" bulk button | verify enabled/disabled | role+name | button " Chỉnh sửa" | ✅ | mcp-log #28 |
| Edit row link | navigate | href pattern | `/content/sales-package/promotion-content/edit/{id}` | ✅ | mcp-log #9,19 |

## Page: Tạo mới / Chỉnh sửa (/create, /edit/{id})

| Element | Action Used | Strategy | Value | Verified | MCP call ref |
|---------|------------|----------|-------|----------|--------------|
| Loại gói select2 | click+select | css | `#select2-packageTypeSelect-container` | ✅ | mcp-log #16,22 |
| Gói bán searchbox (select2) | type+select | role | searchbox "Chọn gói bán" | ✅ | mcp-log #16,22 |
| Kênh bán searchbox (select2, multi) | click+select | role | searchbox "Chọn kênh bán" | ✅ | mcp-log #22 |
| Gói tính cước combobox (per-cycle-row) | click+select | role (cell-scoped combobox) | option "Trả trước"/"Trả sau" | ✅ | mcp-log #22 |
| Chu kỳ combobox (per-cycle-row) | click+select | role (cell-scoped combobox) | option "1 tháng".."36 tháng" | ✅ | mcp-log #22 |
| Tag line textbox | type | role+name | textbox "Nhập tag line" | ✅ | mcp-log #22,24 |
| Nội dung ưu đãi textbox | type | role+name | textbox "Nhập nội dung ưu đãi" | ✅ | mcp-log #22 |
| Lưu button | click | role+name | button "Lưu" | ✅ | mcp-log #22,24 |
| `window.__promotionContentEditModel` | read (evaluate) | JS global | server-rendered init-data object on edit page | ✅ | mcp-log #19,25 |

## API endpoints discovered (via browser_network_requests — informational, not UI locators)

| Endpoint | Method | Purpose | Notes |
|----------|--------|---------|-------|
| `/content/sales-package/promotion-content/get-promotion-content-list` | POST | List/filter data | Requires auth (401 if credentials omitted) — ✅ verified |
| `/content/sales-package/search-select-bundle?...bundleTypeCode=` | GET | Search Gói bán by Loại gói | |
| `/content/sales-package/promotion-content/search-select-channel?...bundleId=&allowUsedChannels=` | GET | List available Kênh bán for a bundle | ⚠️ `allowUsedChannels` client-controlled, not re-validated server-side for this list endpoint (see FT-SEC-04 in vibe-log.md) |

## Navigation Flow (only flows actually traversed via MCP)

| From | Trigger | To | Verified by |
|------|---------|-----|------------|
| /login | MCP click Login (valid) | / (Dashboard) | this run, step 5 |
| / | direct navigate | /content/sales-package/promotion-content | this run, step 6 |
| /content/sales-package/promotion-content/create | MCP click Lưu (valid form) | /content/sales-package/promotion-content (list) | this run, step 22, 24 |
| /content/sales-package/promotion-content/edit/{id} | MCP click Lưu | /content/sales-package/promotion-content (list) | this run, step 24 |
