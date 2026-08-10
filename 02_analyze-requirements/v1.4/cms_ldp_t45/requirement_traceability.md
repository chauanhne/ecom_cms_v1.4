# Requirement Traceability — v1.4 / module CMS_LDP_T45

> ⚠️ **Nguồn gốc:** bộ phân tích này do **1 QC khác soạn độc lập ngoài project ecp** (context giả định: dự án `landing-page`, version `v1.0`), để lại tại `00_input/v1.4/LDP/template 4 5/`. Merge chính thức vào ecp ngày **2026-08-07** theo quyết định user. Nội dung nghiệp vụ **giữ nguyên 100%** — chỉ đổi DOC ID, SC ID và context version. Chi tiết + cảnh báo: `MEMORY.md §0 Provenance`.

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

> 1 bảng con per module. 1 dòng / REQ (KHÔNG gộp nhiều REQ vào 1 dòng).
> `req_notation: auto` (Project_rule.md §DOC Notation) — chưa phát hiện ký hiệu số hoá riêng trong nguồn Figma (không có FR/AC/UC đánh số) → dùng `—` ở cột Maps, trace theo `DOC §section`/node id.

### Module LDP-SA — DOC-v1.4-21
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-LDPSA-001 | — | node 279:34195 (Header) | SC-LDPSA-002 | — |
| REQ-LDPSA-002 | — | node 901:20279 (Hero) | SC-LDPSA-003, SC-LDPSA-004, SC-LDPSA-005 | — |
| REQ-LDPSA-003 | — | node 279:34423 (Countdown bar) | SC-LDPSA-006, SC-LDPSA-007, SC-LDPSA-008, SC-LDPSA-009, SC-LDPSA-056 | C-LDPSA-1 |
| REQ-LDPSA-004 | — | node 279:35383 (Sports carousel) | SC-LDPSA-010, SC-LDPSA-011, SC-LDPSA-012, SC-LDPSA-013 | — |
| REQ-LDPSA-005 | — | node 279:35383 (Entertainment) | SC-LDPSA-014, SC-LDPSA-015, SC-LDPSA-016, SC-LDPSA-017, SC-LDPSA-018, SC-LDPSA-053, SC-LDPSA-054 | — |
| REQ-LDPSA-006 | — | node 1095:20497 (Pricing table) | SC-LDPSA-019, SC-LDPSA-020, SC-LDPSA-021, SC-LDPSA-022, SC-LDPSA-057 | C-LDPSA-7 |
| REQ-LDPSA-007 | — | node 279:35959 (Privileges) | SC-LDPSA-023 | C-LDPSA-2 |
| REQ-LDPSA-008 | — | node 279:36009 (BLV) | SC-LDPSA-024 | C-LDPSA-3 |
| REQ-LDPSA-009 | — | node 279:36009 (FAQ) | SC-LDPSA-025, SC-LDPSA-026, SC-LDPSA-027, SC-LDPSA-058 | C-LDPSA-4 |
| REQ-LDPSA-010 | — | node 279:36009 (Contact card) | SC-LDPSA-028, SC-LDPSA-029 | — |
| REQ-LDPSA-011 | — | node 901:20280 (Promo strip) | SC-LDPSA-030, SC-LDPSA-031 | — |
| REQ-LDPSA-012 | — | node 279:34422 (Footer) | SC-LDPSA-032 | — |
| REQ-LDPSA-013 | — | node 279:34194 (toàn frame) | SC-LDPSA-001 | C-LDPSA-6 |
| REQ-LDPSA-014 | — | DOC-v1.4-22 §1, §2 | SC-LDPSA-033, SC-LDPSA-034, SC-LDPSA-035, SC-LDPSA-051 | C-LDPSA-8, C-LDPSA-9 |
| REQ-LDPSA-015 | — | DOC-v1.4-22 §3 | SC-LDPSA-036, SC-LDPSA-037, SC-LDPSA-038 | C-LDPSA-11 |
| REQ-LDPSA-016 | — | DOC-v1.4-22 §3 | SC-LDPSA-039 | — |
| REQ-LDPSA-017 | — | DOC-v1.4-22 §4 | SC-LDPSA-040, SC-LDPSA-041, SC-LDPSA-042, SC-LDPSA-043, SC-LDPSA-044, SC-LDPSA-045, SC-LDPSA-046, SC-LDPSA-050, SC-LDPSA-052 | C-LDPSA-7, C-LDPSA-10 |
| REQ-LDPSA-018 | — | DOC-v1.4-22 §3 | SC-LDPSA-047 | — |
| REQ-LDPSA-019 | — | DOC-v1.4-22 §2 | SC-LDPSA-048 | — |
| REQ-LDPSA-020 | — | DOC-v1.4-22 §2 | SC-LDPSA-049, SC-LDPSA-055 | — |
| REQ-LDPSA-021 | — | node 946:40523 (Form thu lead, desktop) / node 946:41414 (Form thu lead, mobile) | SC-LDPSA-059, SC-LDPSA-060, SC-LDPSA-061 | — |

> **Cột Maps (Ref DOC):** dùng ký hiệu theo `req_notation` trong block `## DOC Notation` của `Project_rule.md`. Nguồn Figma cho module LDP-SA không có hệ thống đánh số FR/VR/AC/UC → để `—`, trace dựa vào cột `DOC §section` (node id Figma).

### Module LDP-THULEAD — DOC-v1.4-23 + DOC-v1.4-22
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-LDPTL-001 | — | node 479:23222 (Header) | SC-LDPTL-002 | — |
| REQ-LDPTL-002 | — | node 479:23222 (Top Header) | SC-LDPTL-003, SC-LDPTL-004 | — |
| REQ-LDPTL-003 | — | node 479:23222 (Hero) | SC-LDPTL-005, SC-LDPTL-006, SC-LDPTL-007 | C-LDPTL-4 |
| REQ-LDPTL-004 | — | node 479:23222 (Social Proof ticker) | SC-LDPTL-008, SC-LDPTL-009 | — |
| REQ-LDPTL-005 | — | node 479:23222 (Danh sách gói) + node 946:43672 (Mobile) | SC-LDPTL-010, SC-LDPTL-011, SC-LDPTL-012, SC-LDPTL-013, SC-LDPTL-014, SC-LDPTL-015, SC-LDPTL-035, SC-LDPTL-036, SC-LDPTL-041 | C-LDPTL-2, C-LDPTL-4 |
| REQ-LDPTL-006 | — | node 553:18974 (Popup So sánh gói cước, desktop + mobile sub-node 553:19415) | SC-LDPTL-016, SC-LDPTL-017, SC-LDPTL-018, SC-LDPTL-019, SC-LDPTL-048 | C-LDPTL-4 |
| REQ-LDPTL-007 | — | node 479:23222 (Giá ưu đãi, tiện ích) | SC-LDPTL-020 | C-LDPTL-3 |
| REQ-LDPTL-008 | — | node 479:23222 (Hướng dẫn thủ tục) | SC-LDPTL-021, SC-LDPTL-022 | — |
| REQ-LDPTL-009 | — | node 479:23222 (Video Review) | SC-LDPTL-023, SC-LDPTL-024, SC-LDPTL-025 | — |
| REQ-LDPTL-010 | — | node 479:23222 (Đánh giá khách hàng) | SC-LDPTL-026, SC-LDPTL-027 | — |
| REQ-LDPTL-011 | — | node 479:23222 (FAQ) | SC-LDPTL-028, SC-LDPTL-029, SC-LDPTL-030 | — |
| REQ-LDPTL-012 | — | node 479:23222 (Contact card) | SC-LDPTL-031 | — |
| REQ-LDPTL-013 | — | node 479:23222 (Sticky Bottom Bar) | SC-LDPTL-032, SC-LDPTL-033 | — |
| REQ-LDPTL-014 | — | node 479:23222 (Footer) | SC-LDPTL-034 | — |
| REQ-LDPTL-015 | — | node 479:23222 (toàn frame) | SC-LDPTL-001 | C-LDPTL-1 |
| REQ-LDPTL-016 | — | DOC-v1.4-22 §5.3 | SC-LDPTL-037, SC-LDPTL-038, SC-LDPTL-039, SC-LDPTL-040 | — |
| REQ-LDPTL-017 | — | DOC-v1.4-22 §5.1 | SC-LDPTL-042 | C-LDPTL-4 |
| REQ-LDPTL-018 | — | DOC-v1.4-22 §5.1 | SC-LDPTL-043, SC-LDPTL-044 | — |
| REQ-LDPTL-019 | — | node 946:34217 (Form thu lead, desktop) / node 946:42889 (Form thu lead, mobile) | SC-LDPTL-045, SC-LDPTL-046, SC-LDPTL-047 | — |

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 109/109 (100%) — 61 LDP-SA + 48 LDP-THULEAD.
- **REQ có ≥1 scenario:** 40/40 (100%) — 21 LDP-SA + 19 LDP-THULEAD.
- **REQ chưa có scenario (gap có chủ đích):** Không có — mọi REQ đều có ≥1 scenario.
- **(Mốc cập nhật):** Khởi tạo lần đầu 2026-07-23 từ Figma wireframe DOC-v1.4-21 (32 SC). Bổ sung cùng ngày: 7 REQ + 17 SC nhóm CMS-integration từ DOC-v1.4-22. Bổ sung lần 2: +6 SC sau `/review-tc` vá gap coverage. Bổ sung lần 3: +3 SC Mobile (SC-LDPSA-056..037) sau khi rà lại toàn bộ canvas Figma phát hiện breakpoint Mobile chưa khảo sát; đồng thời tìm ra frame "Form thu lead" resolve C-LDPSA-5 (đích đến CTA). Bổ sung lần 4 (2026-07-23): thêm module **LDP-THULEAD** — 18 REQ + 44 SC từ DOC-v1.4-23 (Figma node 1:5) + DOC-v1.4-22 §5 (template LDP Thu Lead). Phát hiện mới: liên kết SKU/Product Hub (REQ-LDPTL-016) và mô hình CTA đa dạng real-nav/anchor/popup/placeholder (C-LDPTL-4). Bổ sung lần 5 (2026-07-23, theo câu hỏi user về coverage Form thu lead/Popup so sánh/CTA Bar): +1 REQ (REQ-LDPTL-019, Popup Form thu lead layout) + 4 SC (SC-LDPTL-045..040 — layout+validation Form thu lead desktop, Form thu lead mobile, Popup So sánh gói cước mobile) → 19 REQ + 48 SC cho LDP-THULEAD. Xác nhận trực tiếp qua Figma screenshot node 946:34217/946:42889/553:19415. Bổ sung lần 6 (2026-07-23, theo yêu cầu user áp dụng tương tự cho LDP-SA): +1 REQ (REQ-LDPSA-021, Popup Form thu lead layout — cùng component dùng chung với REQ-LDPTL-019) + 3 SC (SC-LDPSA-059..040) → 21 REQ + 61 SC cho LDP-SA. Xác nhận qua Figma screenshot node 946:40523 (desktop)/946:41414 (mobile) — cùng layout/field với bản LDP Thu Lead, chỉ khác nền/background theo trang.

## 3. Clarifications — Source Quote (ambiguous text)

> Trích nguyên văn đoạn mơ hồ per clarification (quoting-guide EC6). Tóm tắt + status: xem `MEMORY.md §6`.

#### C-LDPSA-1 — Hành vi countdown khi hết giờ (non-blocking)
**Source Quote (ambiguous):**
> "83 : Giờ — 36 : phút — 16 : Giây" (không có annotation trạng thái 00:00:00)

**Source Location:** `DOC-v1.4-21 node id 279:34423 · block Countdown Promo Bar`
**Analyst Note:** Wireframe tĩnh chỉ thể hiện 1 giá trị snapshot. Cần BA/Dev xác nhận hành vi khi countdown chạy về 0 (ẩn/disable/thông báo) trước khi hoàn thiện Expected Result chi tiết cho SC-LDPSA-008 ở bước generate-tc.

#### C-LDPSA-4 — FAQ accordion multi-open hay single-open (BLOCKER cho TC chi tiết)
**Source Quote (ambiguous):**
> Trạng thái mặc định 2/5 câu hỏi cùng mở đồng thời — không có annotation hành vi khi click thêm câu thứ 3

**Source Location:** `DOC-v1.4-21 node id 279:36009 · block FAQ`
**Analyst Note:** Cần xác nhận trước khi generate-tc viết Expected Result chính xác cho SC-LDPSA-026/027 (câu hỏi khác có tự đóng lại không).

#### C-LDPSA-5 — Đích đến các CTA "Đăng ký ngay" / "Nhận tư vấn" — ✅ RESOLVED 2026-07-23
**Source Quote (ambiguous, lúc phát hiện ban đầu):**
> "Đăng ký ngay" / "Nhận tư vấn" xuất hiện lặp lại ở 7 vị trí (Hero, Countdown bar, Entertainment, Pricing ×2, Promo strip) không kèm annotation link/route đích

**Source Location:** `DOC-v1.4-21 nhiều node — xem MEMORY §4.1 REQ-LDPSA-002/003/005/006/011`

**Resolve Quote:** Frame "Form thu lead" (node `946:40523` desktop / `946:41414` mobile) — modal overlay tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ", 3 field (Họ và tên*, Số điện thoại*, Chọn khu vực**), nút "Đăng ký tư vấn". Khớp đúng "Cấu hình Popup Form tư vấn chung" đã thấy ở CMS (DOC-v1.4-22 §3).

**Analyst Note:** Đã cập nhật Expected Result của các TC liên quan (004, 005, 009, 018, 021, 022, 031) theo hành vi popup đã xác nhận — không còn "chờ xác nhận".

#### C-LDPSA-8 — Hành vi trang khi Trạng thái "Nháp" (BLOCKER cho TC chi tiết)
**Source Quote (ambiguous):**
> "Trạng thái ... Nháp" (badge xám, dòng "Wi-Fi 7 Launch" trong danh sách LDP)

**Source Location:** `DOC-v1.4-22 §1 Danh sách Landing Page`
**Analyst Note:** Cần BA/Dev xác nhận URL LDP ở trạng thái Nháp trả về gì (404/redirect/preview) trước khi hoàn thiện Expected Result của SC-LDPSA-035.

#### C-LDPSA-10 — Nguồn dữ liệu gói cước Pricing: nhập tay hay đồng bộ SKU (non-blocking cho display, ảnh hưởng scope Data-Consistency)
**Source Quote (ambiguous):**
> Editor "Bảng giá & Đăng ký" nhập trực tiếp Tên gói/Giá/Thông tin gói cước theo từng LDP, không thấy liên kết rõ tới "Thông tin sản phẩm (SKUs)"

**Source Location:** `DOC-v1.4-22 §4 Editor chi tiết section "Bảng giá & Đăng ký"`
**Analyst Note:** Ảnh hưởng cách viết Risk RISK-LDPSA-03 và TC Data-Consistency — nếu 2 module độc lập, rủi ro chuyển từ "đồng bộ tự động lỗi" sang "nhập tay trùng lặp/lệch dữ liệu giữa 2 nơi".

(Các clarification còn lại — C-LDPSA-2, C-LDPSA-3, C-LDPSA-6, C-LDPSA-9, C-LDPSA-11 — tóm tắt + status tại `MEMORY.md §6`.)

#### C-LDPTL-4 — Đích đến thật của CTA "Mua ngay"/"Đăng ký ngay" (BLOCKER cho TC chi tiết click "Mua ngay")
**Source Quote (ambiguous):**
> CMS field "URL khi bấm" xác nhận Hero CTA chính=`/dang-ky`, CTA phụ=`#cac-goi-cuoc`; nút "Mua ngay" trên card gói cước quan sát trỏ `#` (placeholder)

**Source Location:** `DOC-v1.4-22 §5.2 Editor Hero` + `DOC-v1.4-23 block #5`
**Analyst Note:** Partially resolved — LDP Thu Lead có ≥3 loại đích CTA khác nhau (khác hẳn giả định "luôn mở popup" ở LDP SA). Cần BA/Dev xác nhận đích thật của nút "Mua ngay" trước khi hoàn thiện Expected Result cho SC-LDPTL-014/018.

(Các clarification LDP-THULEAD còn lại — C-LDPTL-1, C-LDPTL-2, C-LDPTL-3 — tóm tắt + status tại `MEMORY.md §6`, chi tiết Source Quote tại `MEMORY.md §6.1`.)
