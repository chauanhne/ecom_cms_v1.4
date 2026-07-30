# Requirement Traceability — v1.3 (module CAM — Camera Install-Support Option)

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module CAM (delta) — DOC-v1.3-05
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-CAM-007 | — | DOC-v1.3-05 · B2 · Ảnh 4 | SC-CAM-010, SC-CAM-015 | C-CAM-002, C-CAM-005, C-CAM-006 |
| REQ-CAM-008 | — | DOC-v1.3-05 · B2 | SC-CAM-011, SC-CAM-012 | — |
| REQ-CAM-009 | — | DOC-v1.3-05 · B2 · Ảnh 3 | SC-CAM-013, SC-CAM-016, SC-COMMON-028 (impacted), SC-COMMON-029 (impacted) | C-CAM-003, C-CAM-004 |
| REQ-CAM-010 | — | DOC-v1.3-05 · B2 | SC-CAM-014, SC-CAM-016, SC-COMMON-029 (impacted) | C-CAM-004 |

### Module CAM (carried) — DOC-v1.3-05 = DOC-v1.0-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-CAM-001..006 (v1.0) | — | DOC-v1.3-05 · B1/B2/B3 (trùng verbatim DOC-v1.0-01 sheet "Đăng ký camera") | SC-CAM-001..009 (CARRIED) | C-CAM-001 (✅ RESOLVED 2026-06-20) |

> **Cột Maps (Ref DOC):** `req_notation: none` (DOC-v1.3-05 Excel không đánh số FR/VR/AC) → để `—`, truy vết dựa cột `DOC §section` (B<n> / Ảnh <n>).

## 2. Coverage Summary
- **Scenario NEW có REQ + DOC source:** 7/7 (100%) — SC-CAM-010..016.
- **REQ delta có ≥1 scenario:** 4/4 (REQ-CAM-007..010).
- **REQ chưa có scenario (gap có chủ đích):** không.
- **SC blocked (chờ clarification):** không có BLOCKER. 7/7 SC đủ điều kiện generate-tc. Verify số tiền (SC-CAM-016) + Thời gian lắp đặt (SC-CAM-013) cần data/env (C-CAM-003/004) khi execute. **Vibe-test cần feature deploy trên STG (C-CAM-006 — hiện chưa thấy).**
- **(Mốc cập nhật):** 2026-07-06 — tạo delta CAM (7 SC NEW) từ DOC-v1.3-05.

## 3. Clarifications — Source Quote (ambiguous text)

#### C-CAM-002 — Default radio hình thức lắp đặt
**Source Quote (ambiguous):**
> *(Ảnh 4 hiển thị "Hỗ trợ lắp đặt" selected — doc không tuyên bố tường minh default)*

**Source Location:** `DOC-v1.3-05 · Ảnh 4`
**Analyst Note:** Xác nhận default = "Hỗ trợ lắp đặt". Non-blocking (giả định theo Ảnh 4). Ảnh hưởng SC-CAM-010.

#### C-CAM-003 — Cơ chế "Thời gian lắp đặt"
**Source Quote (ambiguous):**
> "- Hiển thị trường Thời gian lắp đặt ở block Thông tin khách hàng" *(Ảnh 3: "Thứ 2, 02/01/2024 10:00-11:10")*

**Source Location:** `DOC-v1.3-05 · B2 + Ảnh 3`
**Analyst Note:** Khách tự chọn slot lịch hay hệ thống auto / read-only? Có bắt buộc? Format hiển thị. Ảnh hưởng SC-CAM-013 + SC-COMMON-028. Non-blocking (UI verify khi vibe-test).

#### C-CAM-004 — Nguồn & giá trị Phí lắp đặt / Phí giao hàng
**Source Quote (ambiguous):**
> "- Hiển thị trường Phí lắp đặt ..." / "- Hiển thị trường Phí giao hàng ..." + tooltip "(Chi phí lắp đặt có thể thay đổi tùy theo khu vực triển khai"

**Source Location:** `DOC-v1.3-05 · B2 + tooltip Hỗ trợ lắp đặt`
**Analyst Note:** Giá phí lấy từ đâu (cố định/theo khu vực/QLCS)? Tooltip khẳng định phí lắp đặt biến động theo khu vực → có thể phụ thuộc địa chỉ (giống billing CO — C-CO-001). Cần bảng giá test để verify "Cần thanh toán" (SC-CAM-016). Non-blocking cho TC UI/functional; cần data/BA để verify số tiền chính xác.

#### C-CAM-005 — Phạm vi dịch vụ áp dụng radio hình thức lắp đặt
**Source Quote (ambiguous):**
> *(DOC-v1.3-05 chỉ mô tả cho Camera; AP cũng có "giao hàng dự kiến 3-7 ngày" — SC-AP-004)*

**Source Location:** `DOC-v1.3-05` + `DOC-v1.0-01 sheet "Đăng ký AP"`
**Analyst Note:** Radio Hỗ trợ lắp đặt/Tự lắp đặt chỉ áp cho Camera hay cả AP (thiết bị giao hàng)? INET (dịch vụ mạng, không giao device) + UF = N/A? Ảnh hưởng scope + regression AP. Non-blocking.

#### C-CAM-006 — Trạng thái deploy trên STG
**Source Quote (ambiguous):**
> *(Ảnh 4 mô tả radio; nhưng vibe-test Camera VR-003/VR-004 ngày 2026-07-06 KHÔNG ghi nhận radio này)*

**Source Location:** `DOC-v1.3-05 · Ảnh 4` vs `08_test-runs/vibe/VR-003-2026-07-06/`, `VR-004-2026-07-06/`
**Analyst Note:** Tính năng đã lên STG chưa? Nếu chưa → vibe-test/automation SC-CAM-010..016 phải chờ deploy (giống RISK-PROMO-01 / VOU env). Cần xác nhận với Dev/BA. Ảnh hưởng vibe-test readiness.
