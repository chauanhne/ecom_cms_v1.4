# Requirement Traceability — v1.4 (module CMS — Content Management System) — ARCHIVE

> **📌 2026-07-30 — ARCHIVE, giữ nguyên làm lịch sử.** Nội dung đã tách theo module vào `../ldp/requirement_traceability.md`, `../tag/requirement_traceability.md`, `../user/requirement_traceability.md`, `../rbac/requirement_traceability.md` (đã verify 100% REQ-ID khớp, không mất nội dung). File này không xoá — dùng cho tham chiếu lịch sử/tránh gãy link cũ. Xem `../MEMORY.md` đầu file để biết lý do tách.

> Tạo bởi: analyze-requirements (DELTA mode). Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module LDP (Landing Page) — DOC-v1.4-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-LDP-001 | — | §III.1.a Workflow | SC-LDP-001, SC-LDP-002, SC-LDP-003 | — |
| REQ-LDP-002 | — | §III.1.b BR01 | SC-LDP-004, SC-LDP-005, SC-LDP-006, SC-LDP-007, SC-LDP-129 | C-CMS-006, C-CMS-021 |
| REQ-LDP-003 | — | §III.1.b BR02 | SC-LDP-008, SC-LDP-009, SC-LDP-010 | — |
| REQ-LDP-004 | — | §III.1.b BR03 | SC-LDP-011 | — |
| REQ-LDP-005 | — | §III.1.b BR04 | SC-LDP-012 | — |
| REQ-LDP-006 | — | §III.1.b BR05 | SC-LDP-013, SC-LDP-014, SC-LDP-015 | — |
| REQ-LDP-007 | — | §III.1.b BR06 | SC-LDP-016, SC-LDP-017 | — |
| REQ-LDP-008 | — | §III.1.b BR07 | SC-LDP-018, SC-LDP-019 | — |
| REQ-LDP-009 | — | §III.1.b BR08 | SC-LDP-020 | — |
| REQ-LDP-010 | — | §III.1.b BR09 | SC-LDP-021 | — |
| REQ-LDP-011 | — | §III.1.b BR10 | SC-LDP-022 | — |
| REQ-LDP-012 | — | §III.1.b BR11 | SC-LDP-023, SC-LDP-024, SC-LDP-025, SC-LDP-026, SC-LDP-027, SC-LDP-028 | C-CMS-007 |
| REQ-LDP-013 | — | §III.1.a Bước 6.2 (Lưu ý) | SC-LDP-029 | — |
| REQ-LDP-014 | — | §III.1.c STT1/2/3/4 | SC-LDP-030, SC-LDP-031, SC-LDP-032, SC-LDP-033 | — |
| REQ-LDP-015 | — | §III.1.c STT5 | SC-LDP-034, SC-LDP-035, SC-LDP-036, SC-LDP-037 | — |
| REQ-LDP-016 | — | §III.1.c STT6 | SC-LDP-038 | — |
| REQ-LDP-017 | — | §III.1.c STT8/10 | SC-LDP-039, SC-LDP-040 | C-CMS-008 |
| REQ-LDP-018 | — | §VI.B.1 (Template Camera AI) | SC-LDP-041 | — |
| REQ-LDP-019 | — | §VI.B.2 (Template Campaign Wi-Fi 7) | SC-LDP-042 | C-CMS-005 |
| REQ-LDP-020 | — | §VI.B.3 (Template Internet) | SC-LDP-043 | C-CMS-005, C-CMS-017 |
| REQ-LDP-021 | — | §VI.B.4 (Template SA - FPT Play) | SC-LDP-044 | C-CMS-005, C-CMS-017 |
| REQ-LDP-022 | — | §VI.B.5 (Template Thu Lead) | SC-LDP-045 | C-CMS-005, C-CMS-017 |
| REQ-LDP-023 | — | §VI.A STT3/4 | SC-LDP-046, SC-LDP-047, SC-LDP-048 | — |
| REQ-LDP-024 | — | §VI.A STT5 | SC-LDP-049, SC-LDP-050 | C-CMS-018 (RESOLVED) |
| REQ-LDP-025 | — | §VI.A STT6 | SC-LDP-051, SC-LDP-052, SC-LDP-053 | C-CMS-004 |
| REQ-LDP-026 | — | §VI.A STT10 | SC-LDP-054, SC-LDP-055 | C-CMS-019 (RESOLVED) |
| REQ-LDP-027 | — | §VI.A STT8/9/16 | SC-LDP-056, SC-LDP-057, SC-LDP-058 | — |
| REQ-LDP-028 | — | §VI.B.2/3/4 (Cấu hình Popup Form đăng ký) | SC-LDP-059 | — |
| REQ-LDP-029 | — | DOC-v1.4-03 + DOC-v1.4-04 (ảnh UI + design prototype, ngoài PRD text) | SC-LDP-060, SC-LDP-061, SC-LDP-062, SC-LDP-063, SC-LDP-064, SC-LDP-065, SC-LDP-066, SC-LDP-067, SC-LDP-068, SC-LDP-075 | C-CMS-009, C-CMS-016 |
| REQ-LDP-030 | — | Gap chủ động (ngoài PRD text) | SC-LDP-069, SC-LDP-070, SC-LDP-071 | C-CMS-014 |
| REQ-LDP-031 | — | Gap chủ động, tiền lệ BUG-001/006 (ngoài PRD text) | SC-LDP-072, SC-LDP-073, SC-LDP-074 | — |
| REQ-LDP-032 | — | DOC-v1.4-05 (ảnh UI, ngoài PRD text) | SC-LDP-076 | — |
| REQ-LDP-033 | — | DOC-v1.4-06 (ảnh UI trên kênh, gap chủ động, ngoài PRD text) | SC-LDP-077..092 (16 SC, 8 section × Web/Mobile) | — |
| REQ-LDP-034 | — | DOC-v1.4-06 (gap chủ động, ngoài PRD text) | SC-LDP-093..106 (14 SC, 7 section × Web/Mobile) | — |
| REQ-LDP-035 | — | DOC-v1.4-06 (gap chủ động, ngoài PRD text) | SC-LDP-107..118 (12 SC, 6 control × Web/Mobile) | C-CMS-018 (RESOLVED) |
| REQ-LDP-036 | — | User confirm chat 2026-07-23 (6) (ngoài PRD text) | SC-LDP-119..128 (10 SC, 5 vị trí CTA × Web/Mobile) | C-CMS-020 |
| REQ-LDP-037 | — | Gap chủ động, mirror BUG-003 PROMO (ngoài PRD text) | SC-LDP-130 | — |
| REQ-LDP-038 | — | DOC-v1.4-07 (ảnh UI trên kênh, gap chủ động, mirror REQ-LDP-033) | SC-LDP-131..148 (18 SC, 9 section × Web/Mobile) | — |
| REQ-LDP-039 | — | DOC-v1.4-07 (gap chủ động, mirror REQ-LDP-034) | SC-LDP-149..162 (14 SC, 7 section × Web/Mobile) | — |
| REQ-LDP-040 | — | DOC-v1.4-07 (gap chủ động, mirror REQ-LDP-035) | SC-LDP-163..172 (10 SC, 5 control × Web/Mobile) | C-CMS-023 |
| REQ-LDP-041 | — | DOC-v1.4-07 + nguyên tắc CTA user confirm chat (mirror REQ-LDP-036) | SC-LDP-173..182 (10 SC, 5 vị trí CTA × Web/Mobile) | C-CMS-024 |
| REQ-LDP-042 | — | DOC-v1.4-08 (ảnh UI trên kênh, gap chủ động, mirror REQ-LDP-033) | SC-LDP-183..202 (20 SC, 10 section × Web/Mobile) | C-CMS-022 |
| REQ-LDP-043 | — | DOC-v1.4-08 (gap chủ động, mirror REQ-LDP-034) | SC-LDP-203..218 (16 SC, 8 section × Web/Mobile) | — |
| REQ-LDP-044 | — | DOC-v1.4-08 (gap chủ động, mirror REQ-LDP-035) | SC-LDP-219..228 (10 SC, 5 control × Web/Mobile) | — |
| REQ-LDP-045 | — | DOC-v1.4-08 + nguyên tắc CTA user confirm chat (mirror REQ-LDP-036) | SC-LDP-229..238 (10 SC, 5 vị trí CTA × Web/Mobile) | C-CMS-024 |

### Module TAG (Cấu hình thông tin hay) — DOC-v1.4-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-TAG-001 | — | §III.2.a Logic 1 | SC-TAG-001 | — |
| REQ-TAG-002 | — | §III.2.a Logic 2 | SC-TAG-002 | — |
| REQ-TAG-003 | — | §III.2.b BR01 | SC-TAG-003 | — |
| REQ-TAG-004 | — | §III.2.b BR02 | SC-TAG-004, SC-TAG-005 | C-CMS-003 |
| REQ-TAG-005 | — | §III.2.b BR03 | SC-TAG-006 | — |
| REQ-TAG-006 | — | §III.2.b BR04 | SC-TAG-007 | — |
| REQ-TAG-007 | — | §III.2.a Logic 2 Bước 4 | SC-TAG-008, SC-TAG-009 | — |
| REQ-TAG-008 | — | §III.2.a Logic 2 Bước 5 | SC-TAG-010 | — |

### Module USER (Quản lý Người dùng) — DOC-v1.4-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-USER-001 | — | §III.3.a Bước 2/3 | SC-USER-001, SC-USER-002, SC-USER-003 | C-CMS-010, C-CMS-011, C-CMS-012 |
| REQ-USER-002 | — | §III.3.a Bước 4/5 | SC-USER-004 | CONFLICT-01 (`coverage-gap-report.md`, OPEN — chờ BA) |
| REQ-USER-003 | — | §III.3.a Bước 6 | SC-USER-005 | — |
| REQ-USER-004 | — | §III.3.a Bước 7 | SC-USER-006 | — |
| REQ-USER-005 | — | §III.3.b BR01 | SC-USER-007, SC-USER-008 | — |
| REQ-USER-006 | — | §III.3.b BR02 | SC-USER-009, SC-USER-010 | — |
| REQ-USER-007 | — | §III.3.b BR03 | SC-USER-011, SC-USER-012, SC-USER-013, SC-USER-014 | — |
| REQ-USER-008 | — | §III.3.b BR04 | SC-USER-015 | — |
| REQ-USER-009 | — | §III.3.b BR05 | SC-USER-016 | — |
| REQ-USER-010 | — | §III.3.c (Screen Description) | SC-USER-017, SC-USER-018, SC-USER-019 | — |
| REQ-USER-011 | — | DOC-v1.4-03 (ảnh UI, ngoài PRD text) | SC-USER-020 | — |
| REQ-USER-012 | — | Gap chủ động, tiền lệ BUG-001/006 (ngoài PRD text) | SC-USER-021, SC-USER-022 | C-CMS-014 |

### Module RBAC (Phân quyền tính năng) — DOC-v1.4-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-RBAC-001 | — | §III.4.a Workflow | SC-RBAC-001 | — |
| REQ-RBAC-002 | — | §III.4.b BR01 | SC-RBAC-002 | — |
| REQ-RBAC-003 | — | §III.4.b BR02 | SC-RBAC-003, SC-RBAC-004, SC-RBAC-005 | — |
| REQ-RBAC-004 | — | §III.4.b BR03 | SC-RBAC-006, SC-RBAC-007 | — |
| REQ-RBAC-005 | — | §III.4.c (Ma trận mặc định) + DOC-v1.4-04 | SC-RBAC-008, SC-RBAC-009, SC-RBAC-010, SC-RBAC-011 | C-CMS-002, C-CMS-013, C-CMS-015 |
| REQ-RBAC-006 | — | §III.4 Pre-condition | SC-RBAC-012 | — |

> **Cột Maps (Ref DOC):** `req_notation: none`. DOC-v1.4-01 dùng nhãn "BR-xx" trong khối Business Rules NHƯNG reset theo từng chức năng (§III.1/2/3/4 mỗi mục có BR01 riêng) → KHÔNG phải ID toàn cục, không dùng làm khóa duy nhất. Định vị dùng `§section · BRxx` hoặc `§section · STT<n>`. Xem `Project_rule.md §9` addendum 2026-07-20.

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 282/282 (100%).
- **REQ có ≥1 scenario:** 71/71 (100%) — mọi REQ đều có ≥1 SC.
- **REQ chưa có scenario (gap có chủ đích):** không có REQ functional/validation/permission nào bị bỏ trống. §IV "Các yêu cầu phi chức năng" (Hiệu năng/Bảo mật/UI-UX đều ghi "NA" trong doc) → KHÔNG có REQ NFR nào được tạo (ghi nhận gap này ở `risk_assessment.md` RISK-CMS-08 thay vì SC giả định).
- **Module ngoài phạm vi phân tích (không viết REQ chức năng riêng):** "Danh sách trang (Pages)", "Sections", "Blocks", "Menu", "Banner", "FAQ" (kho FAQ chung) — các module này chỉ xuất hiện trong Ma trận phân quyền RBAC §III.4.c với ghi chú "Ngoài phạm vi 1.3" trong chính tài liệu gốc, không có đặc tả workflow/business rule/field ở phần III. → không generate SC chức năng cho các module này, chỉ REQ-RBAC-005 ghi nhận sự tồn tại của chúng trong ma trận quyền. **C-CMS-002 RESOLVED (2026-07-20):** user xác nhận 6 module này đã phát triển ở version trước, QC không join test — scope 4 module LDP/TAG/USER/RBAC giữ nguyên, không mở rộng. Tương tự, 3 module thêm thấy trong ảnh UI ma trận thật (`Thông tin sản phẩm`/`Thông tin checkout`/`Quản lý Popup`) cũng KHÔNG thuộc phạm vi v1.4 CMS (không phải 1 trong 4 chức năng LDP/TAG/USER/RBAC) — không tạo REQ/SC (C-CMS-013).
- **(Mốc cập nhật):** 2026-07-20 — phân tích DOC-v1.4-01 (PRD-CMS-01), tạo mới toàn bộ module LDP/TAG/USER/RBAC (52 REQ, 84 SC, tất cả NEW — v1.4 là subsystem admin hoàn toàn mới, không CARRIED/MODIFIED từ v1.0/v1.3). **(Mốc cập nhật 2):** 2026-07-20 — user xác nhận 7/8 clarification (C-CMS-001/002/004/005/006/007/008 RESOLVED), 1 còn OPEN (C-CMS-003). **(Mốc cập nhật 3, 2026-07-20 (3)):** user bổ sung 5 ảnh UI thật (`DOC-v1.4-03`) phát hiện gap PRD hoàn toàn không spec màn danh sách LDP/User → +REQ-LDP-029 (6 SC mới) + REQ-USER-011 (1 SC mới) + 2 SC MODIFIED (SC-LDP-023, SC-USER-002) + 5 clarification mới RESOLVED (C-CMS-009..013). Tổng 52→54 REQ, 84→91 SC. **(Mốc cập nhật 4, 2026-07-20 (4)):** user yêu cầu bổ sung test maxlength + XSS/Script injection cho field text tự do dù PRD không mô tả (lý do: tiền lệ BUG-001/006 trong chính dự án) → +REQ-LDP-030/031 (3 SC mới) + REQ-USER-012 (2 SC mới) + C-CMS-014 RESOLVED. Tổng 54→57 REQ, 91→96 SC. Risk LDP nâng High→**Critical**. **(Mốc cập nhật 5, 2026-07-21):** phát hiện 14 SC vi phạm nguyên tắc "1 SC = 1 Objective" (SC gộp nhiều field/target độc lập vào 1 dòng, mỗi target có thể pass/fail riêng nhưng chỉ có 1 kết quả tổng — ví dụ điển hình SC-LDP-061 cũ gộp cả 3 field Tên chiến dịch/Mục tiêu trang/URL Slug level 3 vào 1 scenario). Tách 14 SC → 34 SC, renumber tuần tự toàn bộ ID phía sau trong LDP (61→74 SC)/USER (17→22 SC)/RBAC (8→12 SC); TAG không đổi (10 SC). REQ giữ nguyên 57 (chỉ SC bị tách, REQ vẫn là 1 rule/1 workflow bao trùm nhiều SC con). Tổng 96→**118 SC**. Đối chiếu ID cũ↔mới đầy đủ: `MEMORY.md §10`. **(Mốc cập nhật 6, 2026-07-22 (3)):** user recheck Block "Bộ lọc & Tìm kiếm" (Danh sách LDP) phát hiện dropdown "Tất cả template" chỉ có SC test hành vi filter (SC-LDP-061), chưa có SC verify bản thân dropdown đủ/đúng danh sách 5 template — gap "dropdown/enum option-list completeness", cùng lớp với BUG-004 (PROMO, thiếu cột bảng) nhưng ở dropdown. +SC-LDP-075 (P2/UI) vào REQ-LDP-029. Tổng 118→**119 SC** (57 REQ giữ nguyên). Đã bổ sung rule phòng lặp lại vào skill `analyze-requirements` §Dropdown/Enum option-list completeness + `generate-tc` Step 3b + `review-tc` R2-15. **(Mốc cập nhật 7, 2026-07-22 (8)):** user yêu cầu "mở lại design" + "phân tích lại CMS v1.4" — bổ sung `DOC-v1.4-04` (design prototype đầy đủ `FPT CMS Admin.dc.html` + `design.md` + `CLAUDE.md`, nguồn gốc của 5 ảnh `DOC-v1.4-03`) làm nguồn UI đối chiếu, giới hạn đúng 4 module LDP/TAG/USER/RBAC theo xác nhận user (không mở rộng 14 module khác trong prototype). **Lưu ý:** đây là lần đối chiếu THỨ 2 với cùng design prototype — sweep độc lập trước đó (2026-07-22 (5)+(6)) đã có sẵn trong `coverage-gap-report.md` (3 CONFLICT + 3 Gap A). Đọc lại source lần này **corroborate đúng y CONFLICT-01/02/03 cũ, KHÔNG đổi status** (đúng nguyên tắc "hỏi BA trước khi sửa REQ" đã chốt) — không tạo clarification trùng lặp cho phần này. **2 finding mới** (chưa từng ghi nhận trước): `C-CMS-015` (RBAC, OPEN non-blocking) — nghi TAG cần 1 hàng ma trận riêng, tách khỏi "Quản lý Tin tức", chờ BA xác nhận giá trị; `C-CMS-016` (RESOLVED bằng bằng chứng code, không cần hỏi BA) — SC-LDP-075 expected result sửa 6→7 mục dropdown, thêm "Custom HTML" (SC này vốn không có nguồn PRD, cùng họ UI-evidence với DOC-v1.4-03, không phải conflict với URD đã duyệt). TAG module (10 SC) corroborated khớp 100%, không đổi SC nào. Số REQ/SC không đổi (57 REQ/119 SC). ⚠️ Downstream: 1 TC-LDP (SC-LDP-075) cần regenerate expected result. 9 TC-USER KHÔNG đổi (CONFLICT-01 vẫn OPEN). **(Mốc cập nhật 8, 2026-07-23):** user yêu cầu tổng hợp câu hỏi cần BA xác nhận cho riêng module LDP (5 câu: C-CMS-006 message text, C-CMS-014 maxlength cụ thể, CONFLICT-02 kênh Topbar, GAP-A-01 Detail Drawer, GAP-A-02 reorder section) — sau khi xem lại, user quyết định **tạm hoãn cả 5 câu này VÀ revert luôn C-CMS-016** (SC-LDP-075 quay lại 6 mục, bỏ "Custom HTML"), vì phát hiện chính design prototype `DOC-v1.4-04` có nhiều chỗ CHƯA cập nhật đúng — hạ độ tin cậy nguồn này xuống mức tham khảo, không tự sửa REQ/SC dựa vào nó nữa (kể cả case tưởng "rõ ràng không cần hỏi BA" như C-CMS-016). **0 thay đổi TC** — 119 SC/124 TC khớp lại 100% với trạng thái trước khi đối chiếu design prototype. C-CMS-015 + CONFLICT-01/02/03 + GAP-A-01/02 vẫn giữ nguyên OPEN (không đổi, chỉ tạm hoãn xử lý). **(Mốc cập nhật 9, 2026-07-23 (2)):** user bổ sung 15 screenshot UI mới (`DOC-v1.4-05`, chỉ module LDP, cùng nguồn dữ liệu demo với DOC-v1.4-03/04) — yêu cầu `/analyze-requirements` phân tích. 6/15 ảnh **corroborate** đúng phân tích hiện có (không đổi gì); 1 ảnh **enrich** SC-LDP-023 (nguyên văn dialog tắt Toggle, không đổi kết quả); 1 ảnh phát hiện tính năng **hoàn toàn mới, không xung đột PRD** → **+REQ-LDP-032 (SC-LDP-076, P3/UI)** "Xem chi tiết LDP qua Detail Drawer" (thêm trực tiếp, giống pattern REQ-LDP-029 cũ); 1 ảnh phát hiện **xung đột trực tiếp với PRD** — thẻ chọn template ghi số section khác PRD cho 3/5 template (Internet 11 vs PRD 10, SA-FPT Play 10 vs PRD 9, Thu Lead 10 vs PRD 11) → theo đúng nguyên tắc vừa chốt ở Mốc 8 (không dùng ảnh/prototype tự sửa khi xung đột PRD), **giữ nguyên SC-LDP-043/044/045 theo PRD**, chỉ thêm `C-CMS-017` OPEN chờ BA. Tổng 57→**58 REQ**, 119→**120 SC**. ⚠️ Downstream: +1 TC-LDP (SC-LDP-076) cần `/generate-tc --sync`, review 99/100 STALE đúng phần mới. **(Mốc cập nhật 10, 2026-07-23 (3)):** user bổ sung 3 ảnh UI thật `DOC-v1.4-06` — lần đầu tiên chụp **LDP đã publish TRÊN KÊNH** (khác mọi DOC-v1.4-03/04/05 trước đó đều chụp màn ADMIN CMS) — cho template Camera AI, yêu cầu kiểm tra 3 mục tiêu: đúng dữ liệu CMS, không vỡ layout khi nội dung dài, UI/UX hoạt động đúng. Corroborate đúng cấu trúc 8 section REQ-LDP-018 + Popup Form REQ-LDP-028 trên cả web+mobile. Phát hiện gap thật (mục tiêu 2) — chưa từng có SC test "nội dung dài không vỡ layout trên KÊNH" (khác REQ-LDP-030/031 chỉ test lúc NHẬP LIỆU ở admin) → **+REQ-LDP-033 (SC-LDP-077..080, P2/UI)**, 4 SC theo 4 khu vực UI độc lập (Hero/USP/Combo-Award/FAQ). Phát hiện 2 anomaly qua ảnh (mục tiêu 1+3), chưa rõ đúng/sai theo thiết kế nên KHÔNG tự thêm SC → **+C-CMS-018** (tab combo Trong nhà/Ngoài trời có vẻ không filter đúng) + **+C-CMS-019** (2 câu FAQ khác nhau hiển thị answer trùng hệt nhau), cả 2 OPEN non-blocking, gắn vào REQ-LDP-024/REQ-LDP-026 tương ứng. Tổng 58→**59 REQ**, 120→**124 SC**. ⚠️ Downstream: +4 TC-LDP (SC-LDP-077..080) cần `/generate-tc --sync`, review 99/100 STALE đúng phần mới; khuyến nghị `/vibe-test` LDP Camera AI trên STG thật để xác nhận C-CMS-018/019 có phải bug thật không. **(Mốc cập nhật 11, 2026-07-23 (4)):** user xác nhận C-CMS-018/019 → **RESOLVED** — ảnh chỉ mang tính minh họa, không suy diễn bug từ 1 lần chụp tĩnh; phạm vi test thật chỉ cần "CMS set gì thì kênh hiển thị đúng cái đó" (Data Accuracy). Không đổi REQ/SC count ở mốc này. **(Mốc cập nhật 12, 2026-07-23 (5) — SUPERSEDE Mốc 10):** user chốt scope đầy đủ: tách hẳn thành **sheet TC riêng `LDP_Camera`**, **Web/Mobile tách 2 case riêng biệt cho MỌI SC** (không gộp chung 1 Then), và viết đầy đủ SC test ĐỘNG cho tương tác chuyển tab filter/chuyển trang (không dừng ở việc "resolve, không suy diễn" như Mốc 11 — vẫn cần SC chính thức). **Xóa REQ-LDP-033 bản đơn (4 SC-LDP-077..080) → thay bằng 3 REQ (033 Data Accuracy P1/034 Long Content P2/035 Tương tác P2) + 42 SC (SC-LDP-077..118)**: Data Accuracy 8 section × 2 viewport = 16 SC · Long Content 7 section (loại `sticky-cam`) × 2 viewport = 14 SC · Tương tác 6 control (USP carousel/Detail gallery/Combo tab filter/Combo pagination/Awards pagination/FAQ accordion) × 2 viewport = 12 SC. SC-LDP-111/112 (Combo tab filter) trả lời chính thức C-CMS-018 bằng test động thay vì chỉ "resolved không suy diễn". Tổng 59→**61 REQ**, 124→**162 SC** (LDP 80→**118 SC**, 33→**35 REQ**). ⚠️ Downstream: 42 TC-LDP mới cần `/generate-tc` — xuất ra **sheet Excel riêng `LDP_Camera`** (khác sheet `LDP` hiện có) theo đúng yêu cầu user. **(Mốc cập nhật 13, 2026-07-23 (6)):** user chỉ ra gap "chưa có TC kiểm tra điều hướng khi click CTA trên LDP" + xác nhận trực tiếp field CMS thật "CTA chính — Text/URL" tại Hero Banner (Text="Mua ngay", URL cụ thể) — click phải điều hướng đúng, khác dimension với Data Accuracy (REQ-LDP-033, chỉ verify TEXT hiển thị). **+1 REQ (REQ-LDP-036) + 10 SC (SC-LDP-119..128, P1)** — 5 vị trí CTA (Hero Banner/Detail Camera Trong nhà/Detail Camera Ngoài trời/Combo card/Banner cuối trang) × 2 viewport. Chỉ Hero Banner xác nhận trực tiếp field "CTA chính"; 4 vị trí còn lại cơ chế chưa rõ (URL riêng hay tự sinh từ PDH/mở Popup Form) → **+C-CMS-020 OPEN** non-blocking (SC vẫn viết đủ tổng quát, không chặn generate-tc). Tổng 61→**62 REQ**, 162→**172 SC** (LDP 118→**128 SC**, 35→**36 REQ**). ⚠️ Downstream: +10 TC-LDP mới cần `/generate-tc` vào sheet `LDP_Camera` đã tạo. **(Mốc cập nhật 14, 2026-07-23 (7)):** user yêu cầu bổ sung/cập nhật case đặc thù của Sửa (Edit) trong Screen "Tạo/Sửa LDP" (giữ nguyên 1 Screen dùng chung, KHÔNG tách 2 Screen riêng — quyết định đã thống nhất). **+REQ-LDP-037 (SC-LDP-130, P1)** — Sửa 1 LDP "Đang chạy" chỉ đổi 1 field nhỏ → không mất cấu hình khác/không tự đổi trạng thái, mirror pattern **BUG-003 (PROMO v1.3, silent data loss khi Sửa)** — gap Edit-specific quan trọng nhất. **+SC-LDP-129 (P1)** vào REQ-LDP-002 — Unique URL Check self-exclusion khi Sửa không đổi URL (gap kinh điển). SC-LDP-003 (Expected Result) + SC-LDP-007 (Given) cụ thể hóa/làm rõ, không đổi ID. +1 clarification OPEN non-blocking **C-CMS-021** (đổi URL khi đã publish). Tổng 62→**63 REQ**, 172→**174 SC** (LDP 128→**130 SC**, 36→**37 REQ**). ⚠️ Downstream: +2 TC-LDP mới + 2 TC MODIFIED cần `/generate-tc --version v1.4 --module LDP`. **(Mốc cập nhật 15, 2026-07-23 (8)):** user bổ sung ảnh UI thật LDP **template Campaign Wi-Fi 7** (`DOC-v1.4-07`, 3 ảnh) và **template Internet** (`DOC-v1.4-08`, 2 ảnh) đã publish trên kênh, yêu cầu áp dụng đúng cách phân tích đã làm cho template Camera AI — 4 Block bắt buộc (Data Accuracy/Long Content/Tương tác/CTA click) + phát sinh thêm theo giao diện thực tế. Corroborate cấu trúc PRD cho cả 2 template (Campaign 9 section, Internet 10 section — bằng chứng gián tiếp cho `C-CMS-017` case Internet, không tự resolve). **+8 REQ (REQ-LDP-038..045) + 108 SC (SC-LDP-131..238)** — mirror REQ-LDP-033..036 × 2 template: Campaign (18+14+10+10=52 SC, sheet `LDP_Campaign`), Internet (20+16+10+10=56 SC, sheet `LDP_Internet`). 2 anomaly mới phát hiện qua ảnh (không tự kết luận, ghi Clarification OPEN theo tiền lệ C-CMS-018/019): **C-CMS-022** (Internet mobile hiện nhầm tiêu đề section Review của template Campaign), **C-CMS-023** (Campaign compare modal chỉ có ảnh kèm annotation công cụ design, chưa xác nhận trigger chắc chắn — vẫn viết SC test động). +1 clarification **C-CMS-024** (field CTA cụ thể của 2 template mới chưa xác nhận, khác Hero Banner Camera AI). Tổng 63→**71 REQ**, 174→**282 SC** (LDP 130→**238 SC**, 37→**45 REQ**). ⚠️ Downstream: +108 TC-LDP mới cần `/generate-tc --version v1.4 --module LDP_Campaign,LDP_Internet` (sheet mới, theo đúng kỹ thuật đã dùng cho `LDP_Camera`) — review-tc 99/100 hiện có STALE đúng phần mới.

## 3. Clarifications — Source Quote (ambiguous text)

#### C-CMS-001 — Version numbering nội bộ doc khác version dự án (non-blocking)
**Source Quote (ambiguous):**
> "Mã hiệu: PRD-CMS-01        Phiên bản: 1.0        Ngày: 05/06/2026" *(trang bìa)* — trong khi dòng đầu bảng REVISION HISTORY lại ghi Version "1.3", Date "05/06/2026", Author "LongNH156".

**Source Location:** `DOC-v1.4-01 trang bìa + REVISION HISTORY, page 1`
**Analyst Note:** Tài liệu tự ghi "Phiên bản: 1.0" ở header nhưng dòng Revision History đầu tiên lại ghi version nội bộ "1.3" — không khớp với version dự án đang gắn (v1.4, theo tên file `URD_CMS_v1.4.pdf` và tên folder `00_input/v1.4/`). Đây có thể là versioning nội bộ riêng của tài liệu PRD-CMS-01 (độc lập với version dự án ecp), không phải mâu thuẫn nội dung. Non-blocking — QC/BA xác nhận đây đúng là tài liệu chốt cho v1.4 trước khi generate-tc.

**✅ Resolution (2026-07-20):** User xác nhận DOC-v1.4-01 là bản chốt (final) cho v1.4 — versioning nội bộ "1.0"/"1.3" chỉ là mã version riêng của tài liệu PRD-CMS-01, không phản ánh version dự án ecp. Status: RESOLVED.

#### C-CMS-002 — Module RBAC liệt kê nhiều chức năng "Ngoài phạm vi 1.3" không có đặc tả (non-blocking)
**Source Quote (ambiguous):**
> "Danh sách trang (Pages) | ... | Ngoài phạm vi 1.3" · "Sections | ... | Ngoài phạm vi 1.3" · "Blocks | ... | Ngoài phạm vi 1.3" · "Menu | ... | Ngoài phạm vi 1.3" · "Banner | ... | Ngoài phạm vi 1.3" · "FAQ | ... | Ngoài phạm vi 1.3" *(bảng "Ma trận phân quyền mặc định tham chiếu", §III.4.c)*

**Source Location:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`
**Analyst Note:** 6/10 module trong ma trận RBAC được chính tài liệu đánh dấu "Ngoài phạm vi 1.3" — các module CMS Page-Builder lõi này (quản lý Trang/Section/Block/Menu/Banner/kho FAQ chung) chưa có đặc tả workflow/business rule/field riêng trong doc này dù được tham chiếu nhiều lần (VD FAQ Accordion component §VI.A STT10 dẫn tới "kho FAQ chung", trường URL Slug Prefix §III.1.c STT2 dẫn tới "Quản lý Trang"). → chỉ 4 module có đặc tả đầy đủ: LDP, Quản lý Tin tức (Cấu hình thông tin hay), Quản lý Người dùng, Phân quyền tính năng (đúng 4 module cột "Note" = "Thuộc phạm vi 1.3"). Non-blocking — cần BA xác nhận 6 module kia thuộc scope phase khác hay đã có sẵn từ trước (không phải v1.4 mới).

**✅ Resolution (2026-07-20):** User xác nhận 6 module (Pages/Sections/Blocks/Menu/Banner/FAQ) **đã được phát triển ở version trước** (không thuộc v1.4), QC không join test các module này — đúng khớp với ghi chú "Ngoài phạm vi 1.3" của chính tài liệu. Scope phân tích v1.4 CMS giữ nguyên 4 module LDP/TAG/USER/RBAC, không mở rộng REQ/SC mới cho 6 module kia. Status: RESOLVED.

#### C-CMS-003 — BR02 (Cấu hình thông tin hay): "Trang tổng hợp" vs "Trang mẫu <product-type>/detail" chưa rõ ranh giới (non-blocking)
**Source Quote (ambiguous):**
> "Cơ chế ghi đè (Override): Độ ưu tiên hiển thị tag trên trang chi tiết gói ngoài website:
> Tag gán riêng cho SKU (thiết lập tại Tags Mapping - Độ ưu tiên 1) > Tag trang mẫu <product-type>/detail (thừa kế trang mẫu - Độ ưu tiên 2)."

**Source Location:** `DOC-v1.4-01 §III.2.b BR02, page 11`
**Analyst Note:** BR02 nhắc "Trang mẫu <product-type>/detail" như 1 loại trang cha kế thừa, nhưng không định nghĩa rõ đây có phải cùng khái niệm "Trang tổng hợp dịch vụ/Trang loại sản phẩm" nêu ở phần Description (§III.2 đầu mục) hay là 1 loại trang riêng thứ 3. Cấu trúc/quản lý các "Trang" này thuộc module "Quản lý Trang" ngoài phạm vi phân tích (xem C-CMS-002). Non-blocking — không chặn viết SC cho cơ chế override (đã đủ rõ về THỨ TỰ ưu tiên), chỉ chưa rõ chi tiết loại trang cha.

**✅ Resolution (2026-07-20):** User: đã note lại, sẽ confirm sau — chưa có câu trả lời cụ thể. Status: vẫn **OPEN (non-blocking)**, không thay đổi SC-TAG-004/005.

#### C-CMS-004 — Mã component "timer-cam-countdown" (thư viện) khác "timer-camp-countdown" (dùng thực tế) (non-blocking)
**Source Quote (ambiguous):**
> "Khối Bộ đếm ngược | timer-cam-countdown | ..." *(bảng Thư viện Khối Component Tái sử dụng, §VI.A STT6)* — trong khi cả 4 template chi tiết (Campaign Wi-Fi 7 §VI.B.2, Internet §VI.B.3, SA-FPT Play §VI.B.4) đều dùng mã "**timer-camp-countdown**" cho section "Timer - Dải Countdown độc lập (Case 2)".

**Source Location:** `DOC-v1.4-01 §VI.A STT6 (page 22) so với §VI.B.2/3/4 mục "Timer" (page 29/33/38)`
**Analyst Note:** Chênh lệch 1 ký tự ("cam" vs "camp") giữa mã component ở bảng thư viện tổng quan và mã thực tế dùng trong cả 3 template — nghi typo ở bảng thư viện (§VI.A). Non-blocking, không ảnh hưởng business logic (Case 1/Case 2 vẫn rõ), chỉ ảnh hưởng khi Dev đối chiếu mã Section ID lúc build. Cần Dev/BA xác nhận mã chuẩn trước khi automation gắn locator theo mã này.

**✅ Resolution (2026-07-20):** User xác nhận mã chuẩn = `timer-camp-countdown` (khớp mã dùng thực tế ở cả 4 template) — bảng Thư viện §VI.A STT6 ghi `timer-cam-countdown` là lỗi typo. Đã đồng bộ `test_data_catalog.md`. Status: RESOLVED.

#### C-CMS-005 — Component riêng-template (Compare/Experience/Categories/Sports/Commentators...) không có trong bảng Thư viện tái sử dụng (non-blocking)
**Source Quote (ambiguous):**
> "A. Thư viện Khối Component Tái sử dụng" *(liệt kê đúng 17 khối, STT1-17)* — trong khi §VI.B.2 "Compare - Bảng so sánh thế hệ Wi-Fi" (mã `compare-camp`), §VI.B.5 "Compare - So sánh" (mã `compare-lead`), §VI.B.4 "Experience/Categories/Products-pricing/Sports/Commentators" (mã `experience-sa`, `categories-sa`, `pricing-sa`, `sports-sa`, `commentators-sa`) đều KHÔNG xuất hiện trong danh sách 17 khối này.

**Source Location:** `DOC-v1.4-01 §VI.A (page 17-24) so với §VI.B.2 (page 31), §VI.B.4 (page 38-39), §VI.B.5 (page 42)`
**Analyst Note:** Cách hiểu hợp lý nhất: §VI.A chỉ liệt kê khối **dùng chung ≥2 template**, còn khối chỉ xuất hiện ở 1 template (Compare, Experience, Categories, Pricing-SA, Sports, Commentators, Detail-cam, App-cam, Playbox-inet) được đặc tả riêng ngay trong bảng chi tiết của template đó — không phải thiếu sót. Non-blocking, ghi nhận để tránh nhầm khi tra cứu field spec (phải tra đúng bảng template, không tìm trong §VI.A).

**✅ Resolution (2026-07-20):** User xác nhận đúng cách hiểu trên — bảng "Thư viện 17 khối" (§VI.A) chỉ là ghi chú/tham khảo bổ sung cho khối dùng chung, KHÔNG phải danh sách đầy đủ. Component riêng-template phải tra chi tiết đúng ở phần mô tả của từng template (§VI.B). Status: RESOLVED.

#### C-CMS-006 — Cơ chế "Unique URL Check" hoàn toàn thủ công, không có API kiểm tra tự động (non-blocking)
**Source Quote (ambiguous):**
> "Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu. Việc đảm bảo đường dẫn (level 3) không bị trùng lặp là quy trình kiểm tra thủ công (Vận hành tự truy cập thử đường dẫn mong muốn ngoài website, nếu trả về trang lỗi 404 thì đường dẫn đó khả dụng và có thể sử dụng để cấu hình)."

**Source Location:** `DOC-v1.4-01 §III.1.b BR01, page 5`
**Analyst Note:** Câu đầu nói "hệ thống kiểm tra trùng lặp trên database khi lưu" (ngụ ý tự động), nhưng câu sau lại mô tả quy trình "**thủ công**" (vận hành tự truy cập thử URL, dựa vào 404 để suy đoán khả dụng) — 2 câu hơi mâu thuẫn về mức độ tự động hóa. Non-blocking — SC-LDP-007 sẽ test cả 2 khía cạnh: (a) hệ thống có chặn lưu khi trùng URL trong DB hay không (tự động), (b) quy trình thủ công verify qua 404 (vận hành). Cần vibe-test thực tế để xác định hành vi đúng.

**✅ Resolution (2026-07-20):** User xác nhận: hệ thống **CHẶN lưu (block)** khi URL trùng, kèm thông báo lỗi — nội dung message cụ thể BA sẽ cung cấp sau. Cơ chế "kiểm tra thủ công qua 404" (câu 2) vẫn giữ nguyên như quy trình vận hành bổ sung song song (không thay thế chặn tự động). Status: **RESOLVED (mechanism)** — message text còn pending, cập nhật SC-LDP-007 khi có.

#### C-CMS-007 — Chuyển trạng thái LDP: luồng Nháp → Đang chạy chưa mô tả rõ (non-blocking)
**Source Quote (ambiguous):**
> "**Nháp:** Khi khởi tạo LDP chọn lưu dưới dạng "Lưu nháp" (chưa xuất bản hoặc chưa hoàn tất điều chỉnh). LDP không hiển thị ngoài website và **không có nút Toggle bật/tắt** trên danh sách."

**Source Location:** `DOC-v1.4-01 §III.1.b BR11, page 6`
**Analyst Note:** BR11 mô tả rõ 4 trạng thái và hành vi bật/tắt giữa Đang chạy ⟷ Tạm ẩn, nhưng không nêu rõ user thao tác gì để đưa 1 LDP từ trạng thái "Nháp" sang "Đang chạy" (có phải chỉ cần vào sửa và bấm "Hoàn thành" như Bước 7.2 của Workflow §III.1.a hay có luồng riêng?). Non-blocking — SC-LDP-024 chỉ test "Nháp không có Toggle trên danh sách"; luồng chuyển Nháp→Đang chạy suy theo Workflow chung (Bước 7.2 "Hoàn thành").

**✅ Resolution (2026-07-20):** User xác nhận: vào record đang ở trạng thái "Nháp" → chỉnh sửa → bấm **"Hoàn thành"** (thay vì "Lưu nháp") → hệ thống chuyển trạng thái sang "Đang chạy". Khớp đúng giả định Workflow §III.1.a Bước 7.2. Status: RESOLVED.

#### C-CMS-008 — Giới hạn ký tự Meta Title/Meta Description: "giới hạn" là validation cứng hay chỉ khuyến nghị SEO (non-blocking)
**Source Quote (ambiguous):**
> "Meta Title | N | Text | Tiêu đề tối ưu hóa tìm kiếm (SEO) hiển thị trên thẻ tiêu đề trình duyệt và kết quả tìm kiếm Google (**giới hạn 60 kí tự**)." · "Meta Description | N | Textarea | Đoạn mô tả ngắn nội dung Landing Page phục vụ SEO hiển thị trên Google (**giới hạn 150-160 kí tự**)."

**Source Location:** `DOC-v1.4-01 §III.1.c STT8 & STT10, page 9-10`
**Analyst Note:** Doc dùng từ "giới hạn" nhưng không nói rõ đây là validation chặn nhập (hard limit, không cho gõ thêm/không cho lưu) hay chỉ là khuyến nghị hiển thị đẹp trên Google (không chặn, chỉ cảnh báo UI vượt ngưỡng). Cả 2 field đều optional (N). Non-blocking — SC-LDP-034/035 ghi rõ "verify hành vi thật khi vibe-test" cho case vượt ngưỡng.

**✅ Resolution (2026-07-20):** User xác nhận: validation **CỨNG** — hệ thống CHẶN không cho nhập vượt quá giới hạn (Meta Title 60 ký tự, Meta Description 150-160 ký tự). Status: RESOLVED.

> **Ghi chú (2026-07-22 (6)):** C-CMS-009..014 chỉ có bản tóm tắt trong `MEMORY.md §6` (bảng), chưa có bản đầy đủ Source Quote/Analyst Note ở đây — drift có từ trước, ngoài phạm vi lần cập nhật này (chỉ liên quan đối chiếu design prototype). C-CMS-015/016 dưới đây (mới, phát sinh từ `DOC-v1.4-04`) viết đầy đủ theo đúng format chuẩn.
>
> **Không tạo clarification riêng cho vấn đề "Modal vs Inline Editor" (USER):** vấn đề này đã được ghi nhận đầy đủ như **CONFLICT-01** trong `v1.4/coverage-gap-report.md` (sweep 2026-07-22 (5), verify code (6)), với kết luận rõ ràng "KHÔNG tự sửa REQ — cần BA/Dev xác nhận trước". Đọc lại source trong phiên này (2026-07-22 (8)) corroborate đúng y kết luận cũ (hàm `userForm()` kiểu Modal xác nhận dead code, `renderUserEditor()`/`editorShell` là Inline Editor đang chạy thật) — không có thông tin mới để đổi status, nên KHÔNG tạo thêm 1 clarification trùng lặp ở đây. Xem `coverage-gap-report.md §CONFLICT-01` để biết chi tiết đầy đủ + Route fix.

#### C-CMS-015 — RBAC: "Cấu hình Thông tin hay" (TAG) có hàng ma trận riêng hay gộp chung "Quản lý Tin tức"? (non-blocking, OPEN)
**Source Quote (ambiguous, PRD):**
> "Landing Page (LDP) | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Tin tức | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" *(không có hàng riêng tên "Cấu hình Thông tin hay" trong bảng ma trận PRD)*

**Source Location:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`

**Source Quote (design prototype, đối chiếu):**
> `RBAC() { return [ ..., { group: 'BÀI VIẾT & NỘI DUNG', modules: ['Quản lý Tin tức', 'Quản lý FAQ', 'Cấu hình Thông tin hay'] }, ... ]; }` · logic Viewer: `view = !/Landing|Popup|checkout|Vai trò|Người dùng|Phân quyền|Thông tin hay/.test(mod)` *(loại trừ "Thông tin hay" RIÊNG, tách biệt khỏi "Quản lý Tin tức")*

**Source Location (design):** `DOC-v1.4-04 (FPT CMS Admin.dc.html), hàm RBAC() + renderRbac()`

**Analyst Note:** Phân tích trước đây (2026-07-20) diễn giải ngầm định "Quản lý Tin tức" trong PRD bao gồm luôn quyền của "Cấu hình Thông tin hay" (TAG), vì PRD không liệt kê TAG như 1 hàng riêng. Nhưng code UI thật lại coi đây là 2 module/2 permission-target ĐỘC LẬP (3 hàng riêng trong cùng nhóm, không phải 1 hàng gộp). Nếu đúng là 2 hàng độc lập ở hệ thống thật, ma trận RBAC hiện có (SC-RBAC-008..011, chỉ 4 hàng: LDP/Quản lý Tin tức/Quản lý Người dùng/Phân quyền tính năng) đang **thiếu 1 hàng cho chính module TAG** — dù TAG là 1 trong 4 module đang được phân tích đầy đủ ở v1.4. Không có giá trị Y/N cụ thể nào công bố cho riêng hàng "Cấu hình Thông tin hay" trong PRD (chỉ có giá trị gộp của "Quản lý Tin tức") → không tự suy đoán số liệu.

**Trạng thái:** OPEN (non-blocking) — cần BA/QC xác nhận: (a) hệ thống thật có tách "Cấu hình Thông tin hay" thành 1 hàng ma trận riêng không; (b) nếu có, giá trị Y/N mặc định theo từng role (Super Admin/Admin CMS/Biên tập viên/Viewer) là gì. Không sửa SC-RBAC-009 (vẫn đúng phạm vi "Quản lý Tin tức"). Khi có câu trả lời, bổ sung 1 SC-RBAC mới cho hàng TAG (không tái sử dụng số liệu của "Quản lý Tin tức").

#### C-CMS-016 — SC-LDP-075: dropdown filter Template có 6 hay 7 giá trị? (REVERTED 2026-07-23 — design prototype không đủ tin cậy)
**Source Quote (giả định ban đầu, không có nguồn PRD — suy từ 5 template đã biết):**
> "Hiển thị đủ 6 mục: 'Tất cả template' (mặc định) + đúng 5 template (Camera AI/Campaign Wi-Fi 7/Internet/SA-FPT Play/Thu Lead)" *(expected result gốc của SC-LDP-075, viết trước khi có DOC-v1.4-04)*

**Source Location:** `test_scenario_map.md SC-LDP-075 (bản trước 2026-07-22 (6))`

**Source Quote (design prototype, bằng chứng xác định):**
> `options: [ { value: 'all', label: 'Tất cả template' }, { value: 'internet', label: 'LDP Internet' }, { value: 'sa', label: 'LDP SA' }, { value: 'camera', label: 'LDP Camera AI' }, { value: 'campaign', label: 'LDP Campaign Wi-Fi 7' }, { value: 'thulead', label: 'LDP Thu Lead' }, { value: 'customhtml', label: 'Custom HTML' } ]`

**Source Location (design):** `DOC-v1.4-04 (FPT CMS Admin.dc.html), Block "Bộ lọc & Tìm kiếm" màn danh sách LDP`

**Analyst Note:** Không phải trường hợp mơ hồ cần hỏi BA — code dropdown liệt kê tường minh 7 giá trị, chênh với giả định ban đầu (6) do lúc viết SC-LDP-075 (2026-07-22 (3)) chưa có nguồn UI thật cho riêng dropdown này, chỉ suy từ 5 template đã biết ở REQ-LDP-018..022 + mặc định "Tất cả". "Custom HTML" tương ứng luồng "Trường hợp 2: Bắt đầu tạo dựa vào component dùng chung" (Workflow §III.1.a Bước 4) — 1 luồng tạo LDP hợp lệ nhưng không phải 1 trong 5 template chuẩn có đặc tả field riêng ở §VI.

**Resolution (2026-07-22 (6)):** Sửa expected result SC-LDP-075 → 7 mục (thêm "Custom HTML"). Status lúc đó: RESOLVED.

**⚠️ REVERTED (2026-07-23):** User yêu cầu tổng hợp các câu hỏi cần BA xác nhận cho LDP (bao gồm cả item này) — trong lúc rà lại, user phát hiện chính design prototype `DOC-v1.4-04` có nhiều chỗ CHƯA cập nhật đúng (không đồng bộ với hệ thống thật), nên quyết định **không dùng design prototype làm căn cứ tự sửa expected result nữa**, kể cả trường hợp này (trước đây coi là "đủ rõ ràng, không cần hỏi BA"). Đã revert SC-LDP-075 về đúng 6 mục như trước khi đối chiếu design prototype. Status: **REVERTED** — không cần regenerate TC nào (khớp lại với TC-MASTER hiện có). Nếu muốn xác nhận số mục dropdown thật, cần chờ nguồn đáng tin cậy hơn (BA hoặc UI thật trên STG).

#### C-CMS-017 — Số section trên thẻ chọn template khác PRD cho 3/5 template (non-blocking, OPEN)
**Source Quote (PRD):**
> "1. Template: LDP Camera AI (8 Sections)" · "2. Template: LDP Campaign Wi-Fi 7 (9 Sections)" · "3. Template: LDP Internet (10 Sections)" · "4. Template: LDP SA - FPT Play (9 Sections)" · "5. Template: LDP Thu Lead (11 Sections)"

**Source Location:** `DOC-v1.4-01 §VI.B.1-5, page 25-45`

**Source Quote (ảnh UI, đối chiếu):**
> `Screenshot From 2026-07-23 08-34-46.png`, thẻ chọn template bước 1 wizard "Tạo LDP mới": "LDP Camera AI — 8 sections", "LDP Campaign Wi-Fi 7 — 9 sections", "LDP Internet — 11 sections", "LDP SA (FPT Play) — 10 sections", "LDP Thu Lead — 10 sections".

**Source Location (ảnh):** `DOC-v1.4-05 Screenshot From 2026-07-23 08-34-46.png` (cùng giao diện "FPT CMS Content Management" như DOC-v1.4-03/04 — khả năng cùng nguồn dữ liệu demo)

**Analyst Note:** 2/5 template khớp đúng PRD (Camera AI=8, Campaign Wi-Fi 7=9). 3/5 template lệch: Internet PRD=10 vs ảnh=11 (+1); SA-FPT Play PRD=9 vs ảnh=10 (+1); Thu Lead PRD=11 vs ảnh=10 (−1). Đáng chú ý: sai lệch của Thu Lead (10 thay vì 11) xảy ra đúng ngay tại điểm từng bị nghi typo mục lục trước đây (`DOC-v1.4-02`, TOC ghi nhầm "9 Sections" nhưng nội dung chi tiết thật vẫn đúng 11 — xem §2 DOC-v1.4-02 trong `MEMORY.md`) — củng cố nghi ngờ số liệu Thu Lead trong các nguồn phụ (ảnh/prototype) không đáng tin bằng phần đặc tả chi tiết §VI.B của chính PRD. Theo đúng nguyên tắc vừa chốt 2026-07-23 (không dùng ảnh/prototype tự sửa expected result khi xung đột trực tiếp với PRD, xem C-CMS-016 REVERTED ở trên) — **GIỮ NGUYÊN SC-LDP-043/044/045 theo đúng số PRD (10/9/11)**, KHÔNG sửa theo ảnh.

**Trạng thái:** OPEN (non-blocking) — cần BA/QC xác nhận số section thật của 3 template Internet/SA-FPT Play/Thu Lead trên hệ thống thật (STG) trước khi coi PRD hay ảnh là đúng. Không sửa SC-LDP-041/043/044/045 cho tới khi có xác nhận.

#### C-CMS-018 — Tab "Camera trong nhà"/"Camera ngoài trời" dường như không filter đúng danh sách combo (non-blocking, RESOLVED)
**Source Quote (ảnh UI, đối chiếu):**
> `Landingpage_FPT Camera_WEB.png` + `..._MOBILE.png`, section "Chọn Camera phù hợp cho gia đình bạn": tab "Camera trong nhà" đang active (viền xanh), 4 card combo hiển thị theo thứ tự "3 Camera Ngoài trời" · "3 camera trong nhà" · "1 trong - 2 ngoài" · "1 trong - 2 ngoài" — card đầu tiên là combo "Ngoài trời" dù tab "Trong nhà" đang được chọn.

**Source Location:** `DOC-v1.4-06 Landingpage_FPT Camera_WEB.png` (khớp y hệt trên `..._MOBILE.png`)

**Analyst Note:** PRD không mô tả tab này (thuộc §VI.A STT5 "Combo thiết bị Camera", REQ-LDP-024) — không rõ tab CÓ chức năng filter theo loại phòng hay chỉ là nhãn/anchor trang trí không có logic lọc.

**✅ Resolution (2026-07-23 (4)):** User xác nhận ảnh chỉ mang tính **minh họa** — không lấy trạng thái/hành vi tab quan sát được trong 1 ảnh tĩnh làm căn cứ kết luận bug. Phạm vi test thật chỉ cần đảm bảo "CMS set nội dung gì thì kênh hiển thị đúng nội dung đó" (Data Accuracy) — không cần verify riêng cơ chế filter theo tab. Status: **RESOLVED — không tạo SC riêng cho hành vi tab.**

#### C-CMS-019 — 2 câu hỏi FAQ khác nhau hiển thị answer trùng hệt nhau trên kênh (non-blocking, RESOLVED)
**Source Quote (ảnh UI, đối chiếu):**
> `Landingpage_FPT Camera_WEB.png` + `..._MOBILE.png`, section "Câu hỏi thường gặp": câu hỏi 1 "FPT Camera AI là gì, khác gì camera thường?" và câu hỏi 2 "Lắp đặt mất bao lâu? Có mất thêm phí gì không?" cùng hiển thị answer "FPT Camera AI tích hợp trí tuệ nhân tạo (AI) và hệ thống lưu trữ đám mây (Cloud) để tự động phân tích dữ liệu, nhận diện đối tượng và gửi cảnh báo chính xác theo thời gian thực" — giống nhau từng chữ.

**Source Location:** `DOC-v1.4-06 Landingpage_FPT Camera_WEB.png` (khớp y hệt trên `..._MOBILE.png`)

**Analyst Note:** Liên quan REQ-LDP-026 (FAQ liên kết theo ID từ kho chung, SC-LDP-054) — SC hiện có chỉ test đúng phía ADMIN (chọn được đúng ID trong dropdown), chưa từng test "phía KÊNH hiển thị đúng answer khớp ID đã chọn".

**✅ Resolution (2026-07-23 (4)):** User xác nhận cùng nguyên tắc C-CMS-018 — ảnh chỉ minh họa, không điều tra riêng lý do 2 answer mẫu giống nhau. Yêu cầu thật = "CMS set answer gì cho câu hỏi nào thì kênh hiển thị đúng answer đó" (Data Accuracy theo ID), đã đủ nếu cover chung trong SC Data Accuracy của section FAQ. Status: **RESOLVED — không tạo SC riêng cho anomaly quan sát được.**

#### C-CMS-020 — Cơ chế điều hướng CTA chưa xác nhận cho 4/5 vị trí (non-blocking, OPEN)
**Source Quote (user confirm chat, không phải tài liệu):**
> "nếu trường CTA chính — URL: có nhập url thì có thể điều hướng, còn tên btn cũng set trên cms mà. VD: CTA chính — Text là <Mua ngay>, URL là:https://fkit.onebot.meobeo.ai/ set tại Hero Banner + Nút CTA — thì trên ldp: click btn Mua ngay tại block tương ứng sẽ phải điều hướng đúng link"

**Source Location:** `User confirm chat 2026-07-23 (6)`

**Analyst Note:** User xác nhận trực tiếp field CMS thật "CTA chính — Text/URL" áp dụng cho Hero Banner. 4 vị trí CTA còn lại trong template Camera AI (Detail Camera Trong nhà/Ngoài trời, Combo card, Banner cuối trang sticky-cam) chưa được xác nhận có dùng CÙNG field "CTA chính" hay cơ chế khác — VD Combo "Mua ngay" nhiều khả năng điều hướng theo URL sản phẩm tự động đồng bộ từ PDH (REQ-LDP-024 "đồng bộ 100% PDH") thay vì 1 field URL nhập tay riêng; Banner cuối trang có thể mở Popup Form (REQ-LDP-028) thay vì điều hướng URL trực tiếp.

**Trạng thái:** OPEN (non-blocking) — SC-LDP-119..128 đã viết theo nguyên tắc chung "click đúng vị trí → điều hướng đúng đích cấu hình tương ứng" đủ tổng quát để không chặn generate-tc/vibe-test. Khi vibe-test trên STG thật phát hiện đúng cơ chế của từng vị trí (field CMS cụ thể tên gì, có phải lúc nào cũng là URL nhập tay hay đôi khi tự sinh từ PDH), cập nhật lại Analyst Note tương ứng — không cần sửa lại nội dung SC vì Expected Result đã đủ tổng quát.

#### C-CMS-021 — Đổi URL Route khi Sửa LDP đã publish — ảnh hưởng route cũ/SEO (non-blocking, OPEN)
**Source Quote:** không có trong PRD — gap chủ động, phát sinh từ rà soát case đặc thù Edit (2026-07-23 (7)).

**Source Location:** `Gap chủ động, không PRD`

**Analyst Note:** Khi Sửa 1 LDP đã ở trạng thái "Đang chạy" (đã publish, URL có thể đã được Google index hoặc chia sẻ ra ngoài) và người dùng CHỦ ĐỘNG ĐỔI URL Route sang giá trị khác — khác với case self-exclusion (SC-LDP-129, ở đó URL KHÔNG đổi) — PRD không mô tả hệ thống có tự động 301 redirect từ URL cũ sang URL mới hay không, hay URL cũ sẽ chết hẳn (404). Mức ưu tiên thấp (P3-tương-đương), không chặn generate-tc/vibe-test các SC hiện có.

**Trạng thái:** OPEN (non-blocking) — chưa hỏi BA. Nếu BA xác nhận có cơ chế redirect cụ thể, cân nhắc thêm 1 SC riêng dưới REQ-LDP-002 hoặc REQ-LDP-037 ở lượt cập nhật sau; hiện tại không tạo SC vì chưa có căn cứ để viết Expected Result chính xác.

#### C-CMS-022 — LDP Internet: mobile hiện nhầm tiêu đề section Review của template Campaign (non-blocking, OPEN)
**Source Quote:** không có trong PRD — quan sát trực tiếp qua ảnh UI thật.
> Web (`DOC-v1.4-08`, `Templates 3_ Internet_ Review✅.png`): "Review **Internet FPT** có gì HOT 🔥". Mobile (`DOC-v1.4-08`, `Mobile.png`), cùng 1 trang: "Review **SpeedX – Wi-Fi 7** có gì HOT 🔥".

**Source Location:** `DOC-v1.4-08 — 2 ảnh nguồn khác nhau, cùng thư mục Templates 3_ Internet.../`

**Analyst Note:** Tiêu đề section `reviews-lead` khác nhau giữa web và mobile trên CÙNG 1 LDP — bản mobile hiển thị verbatim đúng tiêu đề của template Campaign Wi-Fi 7, không phải Internet. Tái hiện rõ ràng, không phải lỗi chụp ảnh ngẫu nhiên (2 ảnh chụp riêng biệt). Nghi copy nhầm nội dung mẫu giữa 2 template khi khai báo data demo cho viewport mobile, hoặc lỗi binding nội dung theo viewport.

**Trạng thái:** OPEN (non-blocking) — theo đúng nguyên tắc "không suy diễn bug từ 1 lần chụp ảnh tĩnh" (tiền lệ C-CMS-018/019), nhưng SC-LDP-19x (Data Accuracy, section `reviews-lead`, viewport Mobile, REQ-LDP-042) đã viết đủ để verify động khi có STG thật. Nếu vibe-test xác nhận tái hiện, đây là bug ứng viên P2/P3 (content data, không phải lỗi hệ thống nghiêm trọng).

#### C-CMS-023 — LDP Campaign: modal so sánh Wi-Fi chỉ có ảnh kèm annotation, chưa xác nhận trigger (non-blocking, OPEN)
**Source Quote:** không có trong PRD — quan sát qua ảnh UI kèm chú thích công cụ design.
> `DOC-v1.4-07`, `Pasted image.png`: modal "WiFi 7 vs. WiFi 6/6E vs. WiFi 5" hiển thị kèm bong bóng comment "New — Thu Jun 04 2026 — Bấm 'button' để hiện thông tin bảng so sánh - fullscreen".

**Source Location:** `DOC-v1.4-07, Pasted image.png`

**Analyst Note:** Ảnh là chụp màn công cụ thiết kế (kèm annotation/comment), không phải ảnh chụp thao tác click thật trên kênh khách hàng — nút "FPT Wi-Fi 7 vượt trội thế nào?" quan sát được ở ảnh web chính (`Templates 2_ Campaign_ In progress... 🔵.png`) là ứng viên hợp lý nhất cho element trigger, nhưng chưa có ảnh chụp thao tác click thật để xác nhận 100%.

**Trạng thái:** OPEN (non-blocking) — theo đúng nguyên tắc đã áp dụng cho C-CMS-018 (không suy diễn hành vi từ ảnh tĩnh/annotation, nhưng vẫn viết SC test ĐỘNG chính thức). SC-LDP-167/168 (REQ-LDP-040) verify trực tiếp trên kênh thật khi vibe-test thay vì tin vào annotation ảnh; nếu trigger thật khác nút đã xác định, cập nhật Analyst Note, không cần sửa Then.

#### C-CMS-024 — Field CTA cụ thể của template Campaign/Internet chưa xác nhận (non-blocking, OPEN)
**Source Quote:** không có trong PRD — gap chủ động, so sánh với case đã xác nhận của Camera AI.

**Source Location:** `Gap chủ động, không PRD — khác Hero Banner Camera AI (user confirm chat 2026-07-23 (6))`

**Analyst Note:** REQ-LDP-041 (Campaign) và REQ-LDP-045 (Internet) viết SC theo nguyên tắc chung "click đúng vị trí CTA → điều hướng đúng đích cấu hình tương ứng" (mirror REQ-LDP-036), nhưng khác Camera AI — chưa có xác nhận cụ thể field CMS nào (tên field, có phải luôn là 1 field "CTA chính — Text/URL" dùng chung hay mỗi vị trí 1 field riêng) áp dụng cho từng vị trí CTA của 2 template mới này.

**Trạng thái:** OPEN (non-blocking) — không chặn generate-tc, SC đã viết đủ tổng quát. Nếu vibe-test/BA xác nhận field cụ thể từng vị trí, cập nhật Analyst Note tương ứng, không cần sửa lại SC.
