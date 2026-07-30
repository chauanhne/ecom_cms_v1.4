# Requirement Traceability — v1.0

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **req_notation = none** (DOC-v1.0-01 không đánh số FR/VR/AC) → cột "Maps (Ref DOC)" = "—"; traceability dựa cột `DOC §section` (sheet · row).

## 1. Traceability Matrix (REQ → DOC → SC)

### Module COMMON — DOC-v1.0-01 (sheet "Rule common")
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-COMMON-001 | — | sheet "Rule common" · row 2 (STT 1.0 Họ tên) | SC-COMMON-001, -002, -003, -004, -005 | C-COMMON-002 |
| REQ-COMMON-002 | — | sheet "Rule common" · row 3 (STT 2.0 SĐT) | SC-COMMON-006, -007, -008, -009 | C-COMMON-003 |
| REQ-COMMON-003 | — | sheet "Rule common" · row 4 (STT 3.0 Tỉnh/TP) | SC-COMMON-010, -011 | — |
| REQ-COMMON-004 | — | sheet "Rule common" · row 5 (STT 4.0 Phường/Xã) | SC-COMMON-012, -013, -014, -015 | C-COMMON-001 (✅ RESOLVED), C-COMMON-004 |
| REQ-COMMON-005 | — | sheet "Rule common" · row 6 (STT 5.0 Tên đường) | SC-COMMON-016, -017 | — |
| REQ-COMMON-006 | — | sheet "Rule common" · row 7 (STT 6.0 Số nhà) | SC-COMMON-018, -019, -005 | — |
| REQ-COMMON-007 | — | sheet "Rule common" · row 8 (Ghi chú) | SC-COMMON-020 | — |
| REQ-COMMON-008 | — | sheet "Rule common" · row 13 (Phương thức thanh toán) | SC-COMMON-021, -022, -023 | — |
| REQ-COMMON-009 | — | sheet "Rule common" · row 14 (popup Địa chỉ hành chính cũ) | SC-COMMON-024, -025, -026, -027 | — |

### Module UF — DOC-v1.0-01 (sheet "Đăng ký UltraFast")
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-UF-001 | — | sheet "Đăng ký UltraFast" · row 27-29 (B1) | SC-UF-001 | — |
| REQ-UF-002 | — | sheet "Đăng ký UltraFast" · row 32-37 (B2) | SC-UF-002 | C-UF-001 |
| REQ-UF-003 | — | sheet "Đăng ký UltraFast" · row 35 (Block PTTT) | SC-UF-003 | — |
| REQ-UF-004 | — | sheet "Đăng ký UltraFast" · row 38-39 (Cần thanh toán + btn Thanh toán) | SC-UF-004, -005, -006, -007 | — |
| REQ-UF-005 | — | sheet "Đăng ký UltraFast" · row 31, 40, 41 (Logo/Terms/Quay lại) | SC-UF-008 | — |

### Module INET — DOC-v1.0-01 (sheet "Đăng ký internet")
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-INET-001 | — | sheet "Đăng ký internet" · row 17-18 | SC-INET-001 | — |
| REQ-INET-002 | — | sheet "Đăng ký internet" · row 22-29 (B1) | SC-INET-002, -003 | — |
| REQ-INET-003 | — | sheet "Đăng ký internet" · row 30-31 (B1) | SC-INET-004, -005 | — |
| REQ-INET-004 | — | sheet "Đăng ký internet" · row 33 (btn Tiếp tục) | SC-INET-006, -007 | — |
| REQ-INET-005 | — | sheet "Đăng ký internet" · row 35-36 (B2 trả trước/sau) | SC-INET-008, -009 | — |
| REQ-INET-006 | — | sheet "Đăng ký internet" · row 39-41 (B2) | SC-INET-010, -011, -012 | — |
| REQ-INET-007 | — | sheet "Đăng ký internet" · row 42-45 (B3) | SC-INET-013, -014, -015 | — |

### Module AP — DOC-v1.0-01 (sheet "Đăng ký AP")
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-AP-001 | — | sheet "Đăng ký AP" · row 18-19 (B1) | SC-AP-001 | C-AP-001 |
| REQ-AP-002 | — | sheet "Đăng ký AP" · row 21-34 | SC-AP-002, -003 | — |
| REQ-AP-003 | — | sheet "Đăng ký AP" · row 25-31 (địa chỉ + label) | SC-AP-004 | — |
| REQ-AP-004 | — | sheet "Đăng ký AP" · row 32, 35-36 (PTTT + btn) | SC-AP-005, -006 | — |
| REQ-AP-005 | — | sheet "Đăng ký AP" · row 37-42 (nav + B3) | SC-AP-007, -008, -009 | — |
| REQ-AP-006 | — | sheet "Đăng ký AP" · row 33 (Block khách hàng) | SC-AP-002 | — |

### Module CAM — DOC-v1.0-01 (sheet "Đăng ký camera")
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-CAM-001 | — | sheet "Đăng ký camera" · row 29-30 (B1) | SC-CAM-001 | — |
| REQ-CAM-002 | — | sheet "Đăng ký camera" · row 32-45 | SC-CAM-002, -003 | C-CAM-001 |
| REQ-CAM-003 | — | sheet "Đăng ký camera" · row 36-41 (địa chỉ) | SC-CAM-004 | — |
| REQ-CAM-004 | — | sheet "Đăng ký camera" · row 42, 45-46 (PTTT + btn) | SC-CAM-005, -006 | — |
| REQ-CAM-005 | — | sheet "Đăng ký camera" · row 47-52 (nav + B3) | SC-CAM-007, -008, -009 | — |
| REQ-CAM-006 | — | sheet "Đăng ký camera" · row 43 (Block khách hàng) | SC-CAM-002 | — |

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 68/68 (100%).
- **REQ có ≥1 scenario:** 36/36 (~100%). REQ-AP-006 / REQ-CAM-006 (Block khách hàng mirror) share scenario với REQ-*-002 (không tạo SC riêng — verify mirror trong cùng TC checkout).
- **REQ chưa có scenario (gap có chủ đích):** Không. Checkbox "Tôi muốn nhận hóa đơn" (UltraFast) đánh dấu out-of-scope v1.0 ("ver hiện tại bỏ qua") → chờ C-UF-001 confirm trước khi generate-tc bỏ qua chính thức.
- **(Mốc cập nhật):** 2026-06-20 INIT — 36 REQ / 68 SC / 6 clarifications (1 BLOCKER).

## 3. Clarifications — Source Quote (ambiguous text)

> Trích nguyên văn đoạn mơ hồ per clarification (quoting-guide EC6). Tóm tắt + status: xem `MEMORY.md §6`.

#### C-COMMON-001 — Thông báo "không có chính sách" ✅ RESOLVED 2026-07-06
**Source Quote (ambiguous):**
> "nếu địa chỉ không có chính sách hiển thị thông báo (bổ sung sau)-> đồng thời đẩy KHTN -> Tắt thông báo quay về homepage (không cho qua bước thanh toán)"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 5 (STT 4.0 Phường/Xã)`
**✅ Answer (user confirmed 2026-07-06):** Dialog title "Chưa hỗ trợ chính sách!" + body "Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn. Mọi thắc mắc, vui lòng liên hệ 1900 6600 để được giải đáp. Xin cảm ơn!" → về homepage, chặn checkout.
**Analyst Note:** Message đã chốt → SC-COMMON-015 hết Blocked, expected dùng verbatim. Cơ chế backend "đẩy KHTN" vẫn thuộc C-COMMON-004 (non-blocking). Message tái dùng cho SC-CO-017 (v1.3).

#### C-COMMON-002 — Định nghĩa "chữ" hợp lệ cho Họ tên (non-blocking)
**Source Quote (ambiguous):**
> "Định dạng đúng: chỉ cho phép chữ không cho phép số, ký tự"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 2 (STT 1.0 Họ tên)`
**Analyst Note:** Chưa rõ "chữ" gồm dấu cách + tiếng Việt có dấu? Ảnh hưởng định nghĩa valid/invalid (EP/BVA). Đề xuất giả định: cho phép chữ cái Latin/tiếng Việt có dấu + dấu cách; chờ BA confirm.

#### C-COMMON-003 — Biên hợp lệ Số điện thoại (non-blocking)
**Source Quote (ambiguous):**
> "Định dạng đúng: phải đúng 10 số, bắt đầu =0"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 3 (STT 2.0 Số điện thoại)`
**Analyst Note:** Chỉ check "10 số đầu 0" hay validate đầu số nhà mạng VN? Ảnh hưởng test data invalid. Đề xuất giả định: chỉ check độ dài + đầu 0; chờ BA confirm.

#### C-COMMON-004 — Định nghĩa & verify "đẩy KHTN" (non-blocking)
**Source Quote (ambiguous):**
> "đồng thời đẩy KHTN -> Tắt thông báo quay về homepage"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 5 (STT 4.0 Phường/Xã)`
**Analyst Note:** "KHTN" = khách hàng tiềm năng? Cơ chế đẩy ở đâu (CRM/backend), verify thế nào ở tầng UI? Có thể out-of-scope UI test (backend). Cần BA confirm scope verify.

#### C-UF-001 — Checkbox "Tôi muốn nhận hóa đơn" out-of-scope? (non-blocking)
**Source Quote (ambiguous):**
> "Checkbox Tôi muốn nhận hóa đơn (ver hiện tại bỏ qua)"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký UltraFast" · row 34 (Block Thông tin cá nhân)`
**Analyst Note:** "ver hiện tại bỏ qua" → confirm bỏ qua hoàn toàn v1.0 (ẩn/disable hay vẫn hiện nhưng không test). Quyết định scope test checkbox.

#### C-AP-001 — Thành phần số tiền so khớp chi tiết vs checkout (non-blocking)
**Source Quote (ambiguous):**
> "=>cần so sánh số tiền tại màn chi tiết + checkout giống nhau"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký AP" · row 19 (B1.2)`
**Analyst Note:** "số tiền" gồm đơn giá×SL, VAT, phí ship, voucher? Nguồn QLCS? Ảnh hưởng tiêu chí pass SC-AP-001. Cần rõ trước khi viết expected.

#### C-CAM-001 — Block cá nhân Camera lặp 2 dòng "Số điện thoại" (non-blocking)
**Source Quote (ambiguous):**
> "Textbox Số điện thoại refer sheet common" (lặp 2 dòng liên tiếp tại Block Thông tin cá nhân)

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký camera" · row 34-35`
**Analyst Note:** Nghi lỗi copy — 1 trong 2 dòng đáng lẽ là "Họ tên" (giống AP). Cần BA confirm Block cá nhân Camera có trường Họ tên không. Ảnh hưởng SC-CAM-003.
