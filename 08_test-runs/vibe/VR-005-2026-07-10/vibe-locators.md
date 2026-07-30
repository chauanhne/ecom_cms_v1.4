# Vibe Locators — v1.3 — VR-005 — 2026-07-10

> Captured via Playwright MCP during this run.
> Mark legend: ✅ Verified (MCP find+action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md
> Platform: web

## Page: Login (`/login`)

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Email/Username field | type | role | textbox "Enter your email or username" | ✅ | pre-flight |
| Password field | type | role | textbox "******" | ✅ | pre-flight |
| Login button | click | role | button "login" | ✅ | pre-flight |

## Page: Danh sách Ưu đãi gói bán (`/content/sales-package/promotion-content`)

| Element | Action | Strategy | Value | Verified | TC refs |
|---------|--------|----------|-------|----------|---------|
| Menu "Quản lý nội dung" | click | role | link " Quản lý nội dung" | ✅ | pre-flight |
| Submenu "Ưu đãi gói bán" | click | role | link " Ưu đãi gói bán" (href `/content/sales-package/promotion-content`) | ✅ | pre-flight |
| "+ Tạo mới" button | click | role | link "+ Tạo mới" (href `/create`) | ✅ | TC-015 |
| Gói bán filter searchbox | type/click | role | searchbox "Lọc theo gói bán" | ✅ | TC-002,003,004,018,019 |
| Gói bán suggestion option | click | role | option "<tên gói>" (select2 listbox) | ✅ | TC-002 |
| Gói bán "Remove all items" | click | css | `.select2-selection__choice__remove` (title "Remove all items") | ✅ | TC-019 |
| Loại gói combobox | click | role | combobox "Tất cả loại gói" | ✅ | TC-005,025 |
| Loại gói option | click | role | option "Internet" (list: AP/F-Safe/FPT Camera/FPT Medicare/FPT Play/FPT Smart Home/Hyperfast/Internet/Smart Tivi/Ultrafast) | ✅ | TC-005 |
| Loại sản phẩm combobox | click | role | combobox "Tất cả loại sản phẩm" | ✅ | TC-006 |
| Loại sản phẩm option | click | role | option "Dịch vụ" / "Thiết bị" | ✅ | TC-006 |
| Dịch vụ searchbox | click | role | searchbox "Chọn dịch vụ" | ✅ | TC-007 |
| Dịch vụ option | click | role | option "Internet" (20 options: Bảo hiểm, FPT AI Wi-Fi, ... VIP 247) | ✅ | TC-007 |
| Nhóm dịch vụ searchbox | click | role | searchbox "Chọn nhóm dịch vụ" | ✅ | TC-008,009 |
| Nhóm dịch vụ option | click | role | option "Basic Net" (cascade — chỉ 7 option khi Dịch vụ=Internet) | ✅ | TC-008 |
| Tìm kiếm button | click | role | button "Tìm kiếm" | ✅ | TC-005~009 |
| Header checkbox (select-all) | click | css | `#promotionCheckAll` | ✅ | TC-014 |
| Row checkbox | click | role | row("<STT> <Gói bán> <SKU>").checkbox | ✅ | TC-012,013,014 |
| Bulk "Chỉnh sửa" button | click | role | button " Chỉnh sửa" (disabled by default) | ✅ | TC-011,012,013 |
| Row edit icon | click | role | link title="Cập nhật" (href `/edit/{id}`) | ✅ | TC-016 |
| Page size selector | select | css | `#ddlPageSize` (options: 10/Trang, 20/Trang, 50/Trang) | ✅ | TC-010 |
| Pagination page link | click | role | link "<n>" (Page navigation) | ✅ | TC-010 |

## Page: Tạo mới (`/content/sales-package/promotion-content/create`)

| Element | Action | Strategy | Value | Verified | TC refs |
|---------|--------|----------|-------|----------|---------|
| Loại gói* combobox | click | role | combobox "Chọn loại gói sản phẩm" (disabled state N/A — always enabled) | ✅ | TC-024,025,028 |
| Loại gói option | click | role | option "Internet" (6 options: FPT Play, FPT Smart Home, Hyperfast, Internet, Smart Tivi, Ultrafast) | ✅ | TC-024,025 |
| Gói bán* searchbox | click/type | role | searchbox "Chọn gói bán" (`disabled` khi chưa chọn Loại gói) | ✅ | TC-024,025 |
| Gói bán option | click | role | option "Combo Giga" / "combo giga 2" (~19 options khi Loại gói=Internet) | ✅ | TC-024 |
| Gói bán remove chip | evaluate | css | `.select2-selection__choice__remove` | ✅ | TC-024 |
| Kênh bán* select | evaluate check | css | `#channelSelect` (`disabled` + 0 option khi gói đã dùng hết kênh; enable + N option còn lại khi chưa dùng hết — BR-06 cascade) | ✅ | TC-027,054 |
| Kênh bán option | click | role | option "tongdaiwifi" | ✅ | TC-024 |
| Tab "SKU Main" | (visual) | role | button "SKU Main" (active) | ✅ | TC-055 (chưa test click qua tab 2) |
| Tab "SKU Require&Extra" | (visual) | role | button "SKU Require&Extra" `[disabled]` | ✅ | ghi nhận deviation tên tab |
| Sản phẩm cell (row 1) | click | role | cell "Gói" (static placeholder, không expand) | ✅ (không có action khả dụng) | TC-029 |
| Gói tính cước combobox | click | role | combobox (textbox trống → "Trả trước"/"Trả sau") | ✅ | TC-032 |
| Chu kỳ combobox | click | role | combobox (textbox trống → "1 tháng".."36 tháng", option đã dùng có `[disabled]`) | ✅ | TC-033,039 |
| Tag line textbox | type | role | textbox "Nhập tag line" | ✅ | TC-024,036 |
| Nội dung ưu đãi textbox | type | role | textbox "Nhập nội dung ưu đãi" | ✅ | TC-024,037,038 |
| "Thêm chu kỳ" button | click | role | button " Thêm chu kỳ" | ✅ | TC-033,039 |
| "Lưu" button | click | role | button "Lưu" | ✅ | TC-024,028 |
| "Hủy" button | (chưa click) | role | button "Hủy" | ⏳ | TC-044 |
| Validation dialog | click | role | dialog "Thông Báo" → button "Thoát!" | ✅ | TC-028 |

## Page: Chỉnh sửa đơn (`/edit/{id}`)

| Element | Action | Strategy | Value | Verified | TC refs |
|---------|--------|----------|-------|----------|---------|
| (Same field set as Tạo mới, pre-filled) | verify | — | Loại gói/Gói bán/Kênh bán đều có nút × (editable) | ✅ | TC-046 |

## Page: Chỉnh sửa nhiều (`/edit-multiple?ids=...`)

| Element | Action | Strategy | Value | Verified | TC refs |
|---------|--------|----------|-------|----------|---------|
| (Same field set) | verify | — | Loại gói + Gói bán pre-filled (consolidated chip), Kênh bán trống chờ chọn | ✅ | TC-012 |

## Navigation Flow (MCP-traversed)

| From | Trigger | To | TC refs |
|------|---------|-----|---------|
| `/login` | Submit valid login | `/` (Dashboard) | pre-flight |
| `/` | Click "Ưu đãi gói bán" | `/content/sales-package/promotion-content` | pre-flight |
| list | Click "+ Tạo mới" | `/create` | TC-015 |
| list | Click icon Chỉnh sửa dòng | `/edit/{id}` | TC-016 |
| list | Tick 2 dòng cùng Loại gói + click "Chỉnh sửa" | `/edit-multiple?ids=x,y` | TC-012 |
| `/create` | Click "Lưu" (hợp lệ) | list (record mới ở đầu) | TC-024 |
