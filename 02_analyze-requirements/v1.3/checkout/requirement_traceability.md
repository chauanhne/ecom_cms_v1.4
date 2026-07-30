# Requirement Traceability — v1.3 (module CO — Checkout Address Type)

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module CO — DOC-v1.3-04
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-CO-001 | — | DOC-v1.3-04 · Ảnh 1 & Ảnh 2 | SC-CO-001, SC-CO-002, SC-CO-003 | C-CO-005, C-CO-007, C-CO-008 |
| REQ-CO-002 | — | DOC-v1.3-04 · Ảnh 1 | SC-CO-001, SC-COMMON-018 (MODIFIED) | C-CO-004 |
| REQ-CO-003 | — | DOC-v1.3-04 · Ảnh 2 | SC-CO-002, SC-CO-004, SC-CO-007, SC-CO-011 | C-CO-002 |
| REQ-CO-004 | — | DOC-v1.3-04 · ghi chú 1 | SC-CO-008, SC-CO-009, SC-CO-010, SC-CO-016 | C-CO-003 |
| REQ-CO-005 | — | DOC-v1.3-04 · Ảnh 3 | SC-CO-004, SC-CO-005, SC-CO-006 | — |
| REQ-CO-006 | — | DOC-v1.3-04 · Ảnh 1/2 | SC-CO-012, SC-COMMON-020 (MODIFIED) | — |
| REQ-CO-007 | — | DOC-v1.3-04 · ghi chú 2 & 3 | SC-CO-013, SC-CO-014, SC-CO-017 | C-CO-001 (✅ RESOLVED 2026-07-02) |
| REQ-CO-008 | — | DOC-v1.3-04 · Ảnh 1 ⟷ Ảnh 2 | SC-CO-003, SC-CO-015 | C-CO-006 |

### Module COMMON (impacted — MODIFIED) — DOC-v1.3-04 + DOC-v1.0-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-COMMON-006 (→ REQ-CO-002) | — | DOC-v1.0-01 sheet "Rule common" row 7 + DOC-v1.3-04 Ảnh 1 | SC-COMMON-018 (MODIFIED), SC-COMMON-019 (CARRIED) | C-CO-004 |
| REQ-COMMON-007 (→ REQ-CO-006) | — | DOC-v1.0-01 sheet "Rule common" row 8 + DOC-v1.3-04 Ảnh 1/2 | SC-COMMON-020 (MODIFIED) | — |

> **Cột Maps (Ref DOC):** `req_notation: none` (DOC-v1.3-04 ODT không đánh số FR/VR/AC) → để `—`, truy vết dựa cột `DOC §section` (Ảnh <n> / ghi chú <n>).

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 19/19 (100%) — 17 NEW (CO) + 2 MODIFIED (COMMON).
- **REQ có ≥1 scenario:** 8/8 REQ-CO (100%).
- **REQ chưa có scenario (gap có chủ đích):** không — mọi REQ-CO đều có ≥1 SC.
- **SC blocked (chờ clarification):** không còn (C-CO-001 ✅ RESOLVED 2026-07-02 → unblock SC-CO-013/014 + thêm SC-CO-017). 17/17 SC CO đủ điều kiện generate-tc; SC-CO-013/014/017 (integration QLCS) cần env QLCS + Dev seed chính sách khi execute.
- **(Mốc cập nhật):** 2026-07-02 — tạo module CO (17 SC); C-CO-001 resolved cùng ngày → +SC-CO-017.

## 3. Clarifications — Source Quote (ambiguous text)

#### C-CO-001 — Chính sách giá KDDA vs nhà phố (✅ RESOLVED 2026-07-02)
**Source Quote (ambiguous):**
> "Nếu dịch vụ có Net: lấy theo cs KDDA
> Nếu dịch vụ khác net: truyền bulingID nhưng lấy cs nhà phố"

**Source Location:** `DOC-v1.3-04 · ghi chú text 2 & 3`
**BA Answer (2026-07-02):** "cs KDDA và cs nhà phố là 2 loại chính sách khai báo khác nhau từ tool thứ 3 QLCS, mỗi loại giá khác nhau. VD chọn Chung cư A → gọi cs KDDA kiểm tra có chung cư này không → không có → thông báo không có chính sách; có → trả đúng giá từ cs KDDA."
**Analyst Note:** ✅ RESOLVED — lookup QLCS theo chính sách (KDDA/nhà phố), có/không có chính sách quyết định trả giá hay thông báo no-policy. Unblock SC-CO-013/014 + thêm SC-CO-017. Residual non-blocking: bảng mapping đầy đủ dịch vụ↔cs + cần env QLCS/Dev seed khi execute.

#### C-CO-002 — Nguồn danh sách "Tên chung cư"
**Source Quote (ambiguous):**
> "Tên chung cư *  |  BCC 35 Hồ Học Lãm" *(dropdown, Ảnh 2)*

**Source Location:** `DOC-v1.3-04 · Ảnh 2`
**Analyst Note:** Nguồn list (API/theo Phường-Xã?), chế độ chọn (từ list hay nhập tự do), hành vi khi khu vực không có chung cư — chưa rõ. Non-blocking; ảnh hưởng chi tiết SC-CO-011 + test data.

#### C-CO-003 — Kiểu nhập Số tầng / Số phòng
**Source Quote (ambiguous):**
> "Số tầng *  |  Nhập số tầng" · "Số phòng *  |  Nhập số phòng" · "maxlenght =10"

**Source Location:** `DOC-v1.3-04 · Ảnh 2 + ghi chú 1`
**Analyst Note:** Chỉ nhận số hay ký tự bất kỳ (maxlength 10)? Ảnh hưởng SC-CO-016 + test data invalid. Non-blocking.

#### C-CO-004 — maxlength Số nhà (Nhà riêng)
**Source Quote (ambiguous):**
> "tòa nhà, số tầng, số phong, maxlenght =10" *(chỉ liệt kê 3 field chung cư, không nhắc Số nhà)*

**Source Location:** `DOC-v1.3-04 · ghi chú text 1`
**Analyst Note:** Số nhà (Nhà riêng) giữ max 50 theo v1.0 (giả định) hay đổi? Ảnh hưởng SC-COMMON-019 boundary. Non-blocking.

#### C-CO-005 — Default radio
**Source Quote (ambiguous):**
> *(Ảnh 1 hiển thị "Nhà riêng" selected — doc không tuyên bố tường minh default)*

**Source Location:** `DOC-v1.3-04 · Ảnh 1`
**Analyst Note:** Xác nhận default = Nhà riêng. Non-blocking (giả định theo Ảnh 1).

#### C-CO-006 — Reset state khi toggle radio
**Source Quote (ambiguous):**
> *(Implicit — doc không mô tả hành vi khi chuyển radio)*

**Source Location:** `DOC-v1.3-04 · Ảnh 1 ⟷ Ảnh 2`
**Analyst Note:** Clear dữ liệu đã nhập + reset validation khi toggle? Ảnh hưởng SC-CO-015. Non-blocking.

#### C-CO-007 — Phạm vi dịch vụ áp dụng radio
**Source Quote (ambiguous):**
> *(DOC-v1.3-04 chỉ mô tả block địa chỉ chung, không nói service nào)*

**Source Location:** `DOC-v1.3-04`
**Analyst Note:** INET/AP/CAM có block địa chỉ lắp đặt (v1.0) → radio hiển thị ở tất cả? UF không có địa chỉ → N/A. Ảnh hưởng regression scope. Non-blocking.

#### C-CO-008 — Tương tác với popup "Địa chỉ hành chính cũ"
**Source Quote (ambiguous):**
> *(DOC-v1.3-04 Ảnh có link "Địa chỉ hành chính cũ" nhưng không mô tả tương tác với radio)*

**Source Location:** `DOC-v1.3-04 · Ảnh 1/2 (link "Địa chỉ hành chính cũ")`
**Analyst Note:** Popup convert (REQ-COMMON-009, SC-COMMON-024..027) có bị ảnh hưởng bởi radio không? Giả định độc lập. Non-blocking.
