# Test Scenario Map — v1.3 (module CO — Checkout Address Type)

## Tổng quan
- Tổng số scenarios: 19 (NEW: 17, MODIFIED: 2, CARRIED: 25 SC-COMMON + INET/AP/CAM address — reference)
- Phân bổ priority (NEW+MODIFIED): P1: 10 | P2: 7 | P3: 2

## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### Module CO — Checkout Address Type (Nhà riêng / Chung cư)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-CO-001 | Radio + default | REQ-CO-001/002 | DOC-v1.3-04 | Vào block "Địa chỉ lắp đặt" ở màn Checkout | Quan sát trạng thái ban đầu | Hiện radio "Nhà riêng / Chung cư"; mặc định "Nhà riêng" được chọn; hiển thị trường "Số nhà *" | P1 | UI | NEW |
| SC-CO-002 | Chọn Chung cư | REQ-CO-003 | DOC-v1.3-04 | Radio đang "Nhà riêng" | Chọn radio "Chung cư" | Ẩn "Số nhà"; hiện Tên chung cư*, Tòa nhà, Số tầng*, Số phòng* | P1 | Functional | NEW |
| SC-CO-003 | Chọn lại Nhà riêng | REQ-CO-003/008 | DOC-v1.3-04 | Radio đang "Chung cư" | Chọn lại radio "Nhà riêng" | Ẩn nhóm chung cư; hiện lại "Số nhà *" | P1 | Functional | NEW |
| SC-CO-004 | Tên chung cư required | REQ-CO-003/005 | DOC-v1.3-04 | Chung cư, Tên chung cư chưa chọn | Submit / bấm Thanh toán | Báo lỗi bắt buộc + border đỏ trường Tên chung cư (verify text thật khi vibe-test) | P1 | Business Rule | NEW |
| SC-CO-005 | Số tầng required | REQ-CO-005 | DOC-v1.3-04 | Chung cư, Số tầng trống | Submit không nhập | Border đỏ + message "Vui lòng nhập số tầng." | P1 | Business Rule | NEW |
| SC-CO-006 | Số phòng required | REQ-CO-005 | DOC-v1.3-04 | Chung cư, Số phòng trống | Submit không nhập | Border đỏ + message "Vui lòng nhập số phòng." | P1 | Business Rule | NEW |
| SC-CO-007 | Tòa nhà optional | REQ-CO-003 | DOC-v1.3-04 | Chung cư, đã nhập Tên chung cư/Số tầng/Số phòng, Tòa nhà trống | Submit | KHÔNG báo lỗi ở Tòa nhà; cho qua (Ảnh 3 xác nhận Tòa nhà không có lỗi) | P2 | Business Rule | NEW |
| SC-CO-008 | Tòa nhà maxlength 10 | REQ-CO-004 | DOC-v1.3-04 | Chung cư, trường Tòa nhà | Nhập 10 ký tự; rồi thử 11 | 10 hợp lệ; ký tự thứ 11 bị chặn | P2 | Business Rule | NEW |
| SC-CO-009 | Số tầng maxlength 10 | REQ-CO-004 | DOC-v1.3-04 | Chung cư, trường Số tầng | Nhập 10 ký tự; rồi thử 11 | 10 hợp lệ; ký tự thứ 11 bị chặn | P2 | Business Rule | NEW |
| SC-CO-010 | Số phòng maxlength 10 | REQ-CO-004 | DOC-v1.3-04 | Chung cư, trường Số phòng | Nhập 10 ký tự; rồi thử 11 | 10 hợp lệ; ký tự thứ 11 bị chặn | P2 | Business Rule | NEW |
| SC-CO-011 | Dropdown Tên chung cư | REQ-CO-003 | DOC-v1.3-04 | Chung cư, mở dropdown Tên chung cư | Mở / search / chọn 1 giá trị (vd "BCC 35 Hồ Học Lãm") | Danh sách hiển thị; chọn được; giá trị điền vào field (nguồn list chờ C-CO-002) | P2 | Functional | NEW |
| SC-CO-012 | Ghi chú placeholder (BA đổi 2026-07-06) | REQ-CO-006 | DOC-v1.3-04 | Vào block địa chỉ (Nhà riêng/Chung cư) | Quan sát field Ghi chú | Placeholder = "Gọi cho tôi trước 30 phút nhé!" (BA giữ v1.0, KHÔNG dùng placeholder v1.3); optional | P3 | UI | NEW |
| SC-CO-013 | Billing net → cs KDDA (có chính sách) | REQ-CO-007 | DOC-v1.3-04 | Dịch vụ **có Net** ở giỏ, địa chỉ/chung cư **CÓ** trong cs KDDA | Hoàn tất block địa chỉ, quan sát giá tính | Gọi QLCS cs KDDA → trả **đúng giá** từ cs KDDA vào Tạm tính/Cần thanh toán | P1 | Integration | NEW |
| SC-CO-014 | Billing khác net → nhà phố (có chính sách) | REQ-CO-007 | DOC-v1.3-04 | Dịch vụ **khác Net** ở giỏ, địa chỉ **CÓ** trong cs nhà phố | Hoàn tất block địa chỉ, quan sát giá tính | Truyền `billingID` + gọi QLCS cs nhà phố → trả đúng giá từ cs nhà phố | P1 | Integration | NEW |
| SC-CO-015 | Toggle reset state | REQ-CO-008 | DOC-v1.3-04 | Đã nhập dữ liệu ở 1 nhóm | Chuyển Chung cư → Nhà riêng → Chung cư | Field ẩn/hiện đúng; dữ liệu đã nhập được clear hoặc giữ (theo C-CO-006); validation reset không kẹt lỗi cũ | P2 | Functional | NEW (C-CO-006) |
| SC-CO-016 | Số tầng/phòng kiểu nhập | REQ-CO-004 | DOC-v1.3-04 | Chung cư, Số tầng / Số phòng | Nhập chữ cái / ký tự đặc biệt | Cho phép hay chỉ số (theo C-CO-003); maxlength 10 vẫn áp | P2 | Business Rule | NEW (C-CO-003) |
| SC-CO-017 | No-policy chung cư/địa chỉ | REQ-CO-007 | DOC-v1.3-04 + C-CO-001 | Địa chỉ/Chung cư **KHÔNG** nằm trong chính sách QLCS (cs KDDA hoặc nhà phố) | Chọn xong địa chỉ → gọi QLCS lookup | Trả thông báo **"không có chính sách"** — tái dùng luồng no-policy v1.0 (dialog "Chưa hỗ trợ chính sách!" → về homepage, chặn checkout; verify text thật) | P1 | Integration | NEW |

#### Source Detail per Scenario (verbatim quotes — `references/quoting-guide.md`)

##### SC-CO-001 — Radio + default Nhà riêng
**Source Quote:**
> "Nhà riêng · Chung cư" + "Số nhà *  |  Nhập số nhà" *(Ảnh 1 — "Nhà riêng" selected mặc định)*

**Source Location:** `DOC-v1.3-04 · Ảnh 1`
**Analyst Note:** Given/When/Then kiểm tra sự tồn tại radio + trạng thái mặc định + field Số nhà đi kèm. Default = Nhà riêng suy từ Ảnh 1 (cần confirm C-CO-005).

##### SC-CO-002 / SC-CO-003 — Toggle nhóm field
**Source Quote:**
> Ảnh 1 (Nhà riêng → "Số nhà *") ⟷ Ảnh 2 (Chung cư → "Tên chung cư *", "Tòa nhà", "Số tầng *", "Số phòng *")

**Source Location:** `DOC-v1.3-04 · Ảnh 1 ⟷ Ảnh 2`
**Analyst Note:** So sánh 2 ảnh cho thấy nhóm field đổi hoàn toàn theo radio → 2 scenario chiều thuận (002) và chiều nghịch (003).

##### SC-CO-004 / SC-CO-005 / SC-CO-006 — Required Chung cư
**Source Quote:**
> "Vui lòng nhập số tầng." · "Vui lòng nhập số phòng." *(Ảnh 3, border đỏ)*; "Tên chung cư *", "Số tầng *", "Số phòng *" (dấu * — Ảnh 2)

**Source Location:** `DOC-v1.3-04 · Ảnh 2 (dấu *) & Ảnh 3 (message lỗi)`
**Analyst Note:** Số tầng/Số phòng có message xác thực trong Ảnh 3 (verbatim). Tên chung cư có * nhưng message chưa lộ → SC-CO-004 để text "verify khi vibe-test".

##### SC-CO-007 — Tòa nhà optional
**Source Quote:**
> "Tòa nhà  |  Nhập tên toà nhà" *(KHÔNG có dấu *; Ảnh 3: Tòa nhà không hiện lỗi trong khi Số tầng/Số phòng hiện lỗi)*

**Source Location:** `DOC-v1.3-04 · Ảnh 2 & Ảnh 3`
**Analyst Note:** Thiếu dấu * + Ảnh 3 không báo lỗi Tòa nhà = bằng chứng optional.

##### SC-CO-008 / SC-CO-009 / SC-CO-010 / SC-CO-016 — maxlength & kiểu nhập
**Source Quote:**
> "tòa nhà, số tầng, số phong, maxlenght =10"

**Source Location:** `DOC-v1.3-04 · ghi chú text 1`
**Analyst Note:** maxlength=10 cho 3 field chung cư → BVA (10/11). Kiểu nhập (số vs bất kỳ) chưa nêu → SC-CO-016 gắn C-CO-003.

##### SC-CO-011 — Dropdown Tên chung cư
**Source Quote:**
> "Tên chung cư *  |  BCC 35 Hồ Học Lãm" *(control dạng dropdown có mũi tên)*

**Source Location:** `DOC-v1.3-04 · Ảnh 2`
**Analyst Note:** Control dropdown; nguồn list + chế độ nhập chờ C-CO-002.

##### SC-CO-012 — Ghi chú placeholder
**Source Quote:**
> "Quý khách vui lòng nhập số lượng Tầng, Phòng, Diện tích sử dụng & lời nhắc cho Kỹ thuật viên"

> ⚠️ **SUPERSEDED 2026-07-06 (BA đổi):** placeholder thực tế GIỮ = "Gọi cho tôi trước 30 phút nhé!" (v1.0). Quote v1.3 trên = dấu vết doc gốc. Expected đã cập nhật ở TC + bảng trên. Vibe VR-002 = PASS.

**Source Location:** `DOC-v1.3-04 · Ảnh 1/2 (field Ghi chú)`
**Analyst Note:** Placeholder mới; rule optional/max 100 kế thừa v1.0 (SC-COMMON-020 MODIFIED).

##### SC-CO-013 / SC-CO-014 / SC-CO-017 — Billing policy (QLCS lookup)
**Source Quote:**
> "Nếu dịch vụ có Net: lấy theo cs KDDA / Nếu dịch vụ khác net: truyền bulingID nhưng lấy cs nhà phố" *(DOC-v1.3-04 · ghi chú 2 & 3)* + BA (C-CO-001, 2026-07-02): "cs KDDA và cs nhà phố là 2 loại chính sách... từ tool thứ 3 QLCS... VD chọn Chung cư A → gọi cs KDDA... không → thông báo không có chính sách, có → trả đúng giá"

**Source Location:** `DOC-v1.3-04 · ghi chú text 2 & 3 + C-CO-001 (BA 2026-07-02)`
**Analyst Note:** ✅ C-CO-001 RESOLVED. Given tách theo loại dịch vụ (có Net → cs KDDA / khác net → cs nhà phố + billingID) × kết quả lookup QLCS (có/không có chính sách). SC-CO-013/014 = nhánh CÓ chính sách (trả đúng giá); **SC-CO-017 = nhánh KHÔNG có chính sách** (thông báo "không có chính sách", tái dùng no-policy SC-COMMON-015). Cần env QLCS + Dev seed chính sách test (giống C-VOU-011).

##### SC-CO-015 — Toggle reset
**Source Quote:**
> *(Implicit — suy từ Ảnh 1 ⟷ Ảnh 2, doc không mô tả hành vi reset)*

**Source Location:** `DOC-v1.3-04 · Ảnh 1 ⟷ Ảnh 2`
**Analyst Note:** Hành vi clear/giữ data + reset validation khi toggle chưa nêu → C-CO-006.

## Scenarios — MODIFIED (from v1.0, cần regenerate TC)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-COMMON-018 | Số nhà required (điều kiện Nhà riêng) | REQ-CO-002 (was REQ-COMMON-006) | DOC-v1.3-04 + DOC-v1.0-01 | Radio = "Nhà riêng", trường Số nhà trống | Submit không nhập | Báo "Vui lòng nhập số nhà." + border đỏ | P1 | Business Rule | MODIFIED |
| SC-COMMON-020 | Ghi chú optional (placeholder mới) | REQ-CO-006 (was REQ-COMMON-007) | DOC-v1.3-04 + DOC-v1.0-01 | Trường Ghi chú (optional) | Bỏ trống / nhập 100 / 101 ký tự; quan sát placeholder | Placeholder mới hiển thị; bỏ trống submit OK; 100 hợp lệ; >100 chặn | P3 | Business Rule | MODIFIED |

##### SC-COMMON-018 (MODIFIED) — diff
**Source Quote (old) — DOC-v1.0-01 sheet "Rule common" · row 7:**
> "Số nhà — Textboxt / Nhập tối đa 50 ký tự / Bắt buộc nhập -> ... \"Vui lòng nhập số nhà.\" + border đỏ / Số nhà cho nhập ký tự bất kỳ"

**Source Quote (new) — DOC-v1.3-04 · Ảnh 1:**
> "Số nhà *  |  Nhập số nhà" *(chỉ khi radio = Nhà riêng)*

**Analyst Note (diff):** Thêm precondition radio = "Nhà riêng". Rule/message/max 50 giữ nguyên. TC-COMMON-018 cần thêm bước chọn radio.

##### SC-COMMON-020 (MODIFIED) — diff
**Source Quote (old) — DOC-v1.0-01 sheet "Rule common" · row 8:**
> "Ghi chú — textarea / Nhập tối đa 100 ký tự"

**Source Quote (new) — DOC-v1.3-04 · Ảnh 1/2:**
> "Quý khách vui lòng nhập số lượng Tầng, Phòng, Diện tích sử dụng & lời nhắc cho Kỹ thuật viên"

**Analyst Note (diff):** Đổi placeholder; rule optional/max 100 giữ nguyên.
> ⚠️ **SUPERSEDED 2026-07-06 (BA đổi):** BA GIỮ placeholder v1.0 = "Gọi cho tôi trước 30 phút nhé!". Expected TC-COMMON-020 đã cập nhật. Vibe VR-002 = PASS.

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Origin Version | Priority | Reference |
|-------------|----------|--------|---------------|----------|-----------|
| SC-COMMON-010..017 | Cascade địa chỉ Tỉnh/Phường/Đường + API chính sách | COMMON | v1.0 | P1/P2 | `02_.../v1.0/test_scenario_map.md` (regression khi tích hợp radio) |
| SC-COMMON-019 | Số nhà boundary 50 ký tự | COMMON | v1.0 | P2 | `02_.../v1.0/` (nay dưới nhánh Nhà riêng — confirm C-CO-004) |
| SC-COMMON-021..027 | PTTT, popup convert địa chỉ cũ, btn Thanh toán | COMMON | v1.0 | P1/P2/P3 | `02_.../v1.0/test_scenario_map.md` |
| SC-INET-002/003/004, SC-AP-004, SC-CAM-004 | Block địa chỉ lắp đặt per dịch vụ | INET/AP/CAM | v1.0 | P1/P2 | `02_.../v1.0/test_scenario_map.md` — nơi radio CO hiển thị (C-CO-007) |

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | Không có scenario nào bị xóa ở v1.3 CO |
