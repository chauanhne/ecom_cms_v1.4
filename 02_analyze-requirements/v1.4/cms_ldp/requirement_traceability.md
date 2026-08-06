# Requirement Traceability — v1.4 / module CMS_LDP

> Tạo bởi: analyze-requirements. Ma trận truy vết REQ ↔ DOC ↔ Scenario ↔ Clarification.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1`, per Block ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

> 1 bảng con per module. 1 dòng / REQ (KHÔNG gộp nhiều REQ vào 1 dòng).
> `req_notation` của dự án = **none** (PRD dùng nhãn BR-xx reset theo từng chức năng, không phải ID toàn cục) → cột `Maps (Ref DOC)` ghi nhãn BR thật khi có, còn lại để `—` và dựa vào cột `DOC §section`.

### Module CMS_LDP — DOC-v1.4-18 (chuẩn) · DOC-v1.4-16 · DOC-v1.4-20

| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-LDP-001 | — | DOC-v1.4-16 §10.1 (STT 7–14) | SC-LDP-001..010 | — |
| REQ-LDP-002 | — | DOC-v1.4-16 §10.1 (STT 3–5) · §10.3 | SC-LDP-011..022 | C-CMS-016 |
| REQ-LDP-003 | — | DOC-v1.4-16 §10.1 (STT 6) · §10.3 | SC-LDP-023..024 | — |
| REQ-LDP-004 | BR11 | DOC-v1.4-18 §III.1.b · DOC-v1.4-16 §10.5 | SC-LDP-025..032 | C-CMSLDP-03 |
| REQ-LDP-005 | — | DOC-v1.4-16 §10.3 · DOC-v1.4-20 `openLdpEditor()` | SC-LDP-033..035 | C-CMSLDP-02 |
| REQ-LDP-006 | — | DOC-v1.4-20 `openLdpDetailDrawer()` | SC-LDP-036..040 | C-CMSLDP-01 |
| REQ-LDP-007 | — | DOC-v1.4-16 §10.4 (Hình 10.2) | SC-LDP-041..044 | — |
| REQ-LDP-008 | — | DOC-v1.4-16 §10.1 (STT 15–17) | SC-LDP-045..048 | — |
| REQ-LDP-009 | — | DOC-v1.4-16 §3 · DOC-v1.4-18 §III.1.a | SC-LDP-049, SC-LDP-059, SC-LDP-068..070, SC-LDP-108 | — |
| REQ-LDP-010 | — | DOC-v1.4-18 §III.1.a (Bước 4) | SC-LDP-050..058, SC-LDP-060 | C-CMS-017 |
| REQ-LDP-011 | — | DOC-v1.4-18 §III.1.c (STT 1–10) | SC-LDP-061 | — |
| REQ-LDP-012 | BR01 | DOC-v1.4-18 §III.1.b · §III.1.c (STT 2–3) | SC-LDP-062..065, SC-LDP-075..076, SC-LDP-078..079, SC-LDP-214, SC-LDP-226..228 | C-CMS-006, C-CMS-021 |
| REQ-LDP-013 | BR02 | DOC-v1.4-18 §III.1.b · §III.1.c (STT 5–6) | SC-LDP-080..085, SC-LDP-212..213, SC-LDP-216, SC-LDP-229 | C-CMSLDP-03 |
| REQ-LDP-014 | BR07 | DOC-v1.4-18 §III.1.b · §III.1.c (STT 7) | SC-LDP-067, SC-LDP-086 | — |
| REQ-LDP-015 | BR03, BR05 | DOC-v1.4-18 §III.1.b · §III.1.c (STT 8–10) | SC-LDP-066, SC-LDP-087..089 | C-CMS-008 |
| REQ-LDP-016 | — | Chat BA 2026-07-31 (rule maxlength toàn cục) | SC-LDP-071..074, SC-LDP-077, SC-LDP-201, SC-LDP-203..205, SC-LDP-207..208 | C-CMS-014 |
| REQ-LDP-017 | — | DOC-v1.4-18 §III.1.a (Trường hợp 1, Bước 6.1–6.3) | SC-LDP-091..101, SC-LDP-103..106 | — |
| REQ-LDP-018 | — | DOC-v1.4-18 §III.1.a (Trường hợp 2, Bước 7.1–7.2) | SC-LDP-109..112, SC-LDP-114..116 | — |
| REQ-LDP-019 | — | DOC-v1.4-18 §VI.B.1 (STT 1–8) | SC-LDP-119..127 | — |
| REQ-LDP-020 | — | DOC-v1.4-18 §VI.B.2 (STT 1–10) | SC-LDP-128..138 | C-CMS-017, C-CMS-031 |
| REQ-LDP-021 | — | DOC-v1.4-18 §VI.B.3 (STT 1–11) | SC-LDP-139..150 | C-CMS-017, C-CMSLDP-04, C-CMS-022 |
| REQ-LDP-022 | — | DOC-v1.4-18 §VI.B.4 (STT 1–9) | SC-LDP-151..160 | — |
| REQ-LDP-023 | — | DOC-v1.4-18 §VI.B.5 (STT 1–11) | SC-LDP-161..172 | — |
| REQ-LDP-024 | — | DOC-v1.4-16 §5 · DOC-v1.4-20 `renderLdpSectionEditor()` | SC-LDP-173, SC-LDP-178..179, SC-LDP-181 | — |
| REQ-LDP-025 | — | DOC-v1.4-16 §6.2 (STT 1–3, lặp ~19 vị trí) · DOC-v1.4-18 §VI.B ("Màu nền, Ảnh bg") | SC-LDP-180 | — |
| REQ-LDP-026 | BR06 | DOC-v1.4-18 §III.1.b | SC-LDP-183..184 | — |
| REQ-LDP-027 | — | DOC-v1.4-18 §VI.A (STT 6) · §VI.B.2 (STT 1–2) | SC-LDP-185..188 | C-CMS-004 |
| REQ-LDP-028 | BR08 | DOC-v1.4-18 §III.1.b · §VI.A (STT 3–5) | SC-LDP-189..194 | C-CMSLDP-04 |
| REQ-LDP-029 | — | DOC-v1.4-18 §VI.A (STT 8, 9, 10, 14, 16) · §VI.B.2 (STT 5) · §VI.B.4 (STT 5) | SC-LDP-195..200 | C-CMS-023 |
| REQ-LDP-030 | BR04, BR9, BR10 | DOC-v1.4-18 §III.1.b | SC-LDP-174..175, SC-LDP-182, SC-LDP-202 | C-CMS-014 |
| REQ-LDP-031 | — | DOC-v1.4-18 §VI.B.2 (STT4) · §VI.B.3 (STT3–4) · §VI.B.5 (STT3) | SC-LDP-176..177 | C-CMS-033, C-CMSLDP-05 |
| REQ-LDP-032 | — | DOC-v1.4-16 §5 · DOC-v1.4-20 `renderLdpStep3()` | SC-LDP-102, SC-LDP-113 | C-CMS-028 |
| REQ-LDP-033 | — | DOC-v1.4-18 §VI.B.2/3/4/5 (mục "Cấu hình Popup Form đăng ký tư vấn chung") | SC-LDP-107, SC-LDP-117 | — |
| REQ-LDP-034 | — | DOC-v1.4-18 §II.1 ("hoặc HTML tùy biến") · DOC-v1.4-20 `LDP_SECTION_DATA().customhtml` | SC-LDP-118 | C-CMS-016 |
| REQ-LDP-035 | — | DOC-v1.4-18 §III.1.a (Bước 6.3, Bước 8) · DOC-v1.4-16 §5 | SC-LDP-209..211, SC-LDP-215, SC-LDP-230..231 | C-CMS-007 |
| REQ-LDP-036 | — | DOC-v1.4-18 §III.1.a (Bước 2) · DOC-v1.4-20 `openLdpEditor()` | SC-LDP-217..223, SC-LDP-232 | C-CMSLDP-02 |
| REQ-LDP-037 | — | DOC-v1.4-16 §10.1 (STT 11) | SC-LDP-224..225 | — |
| REQ-LDP-038 | — | DOC-v1.4-18 §IV (ghi "Bảo mật: NA" — gap chủ động) | SC-LDP-090, SC-LDP-206 | — |

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 232/232 (100%).
- **REQ có ≥1 scenario:** 38/38 (100%).
- **REQ chưa có scenario (gap có chủ đích):** không có. Tuy nhiên có **3 vùng cố ý ngoài phạm vi** lần phân tích này: (a) **kiểm thử hiển thị LDP trên kênh khách hàng** (channel render — nội dung/responsive từng section ngoài website) chỉ giữ 3 SC ở mức integration (SC-LDP-214/215/216), phần còn lại tách sang đợt riêng vì user yêu cầu phạm vi 3 màn hình admin; (b) **RBAC cho module LDP** (ai được Xem/Sửa/Xóa LDP) thuộc module RBAC, đã có bộ riêng tại `v1.4/rbac/`; (c) **Popup Form** chỉ test ở mức mở được/lưu được (2 SC) vì PRD không đặc tả field-level cho Camera AI.
- **(Mốc cập nhật):** 2026-08-06 — tạo mới bộ CMS_LDP: 38 REQ · 232 SC (P1 102 / P2 98 / P3 32), thay thế bộ cũ 51 REQ · 407 SC đã archive.

## 3. Clarifications — Source Quote (ambiguous text)

> Trích nguyên văn đoạn mơ hồ per clarification (quoting-guide EC6). Tóm tắt + status: xem `MEMORY.md §6`.
> 5 clarification MỚI phát hiện ở lượt này (C-CMSLDP-01..05) + 2 carry-over còn OPEN (C-CMS-021, C-CMS-022).
> Các C-CMS-006/007/008/014/016/017/023/028/031/033 đã RESOLVED — chỉ tóm tắt ở `MEMORY.md §6`, không lặp quote tại đây.

#### C-CMSLDP-01 — Drawer chi tiết khi click vào dòng (non-blocking)
**Source Quote (ambiguous):**
> "Demo quan sát được chỉ có hai action trên từng dòng là Sửa và Xóa. Không quan sát thấy action Xem trước, Nhân bản hoặc Xuất bản trực tiếp trên màn hình danh sách."

**Source Location:** `DOC-v1.4-16 §10.6 "Quy tắc và giới hạn quan sát được" · gạch đầu dòng 5`
**Analyst Note:** URD chỉ nói về **action trên dòng**, không phủ nhận trực tiếp drawer (drawer mở bằng click vào dòng), nhưng cũng hoàn toàn không mô tả drawer dù có mục riêng cho 2 popup Xóa/Tắt. Mã demo `DOC-v1.4-20` lại có hàm `openLdpDetailDrawer()` render đủ 6 dòng thông tin + nút "Chỉnh sửa". Đề xuất: giữ SC-LDP-036..040, ghi rõ nguồn = demo; nếu STG thật không có → DEPRECATE 5 SC. **Non-blocking** (không chặn generate-tc).

#### C-CMSLDP-02 — Màn chỉnh sửa 2 bước hay 3 bước? (non-blocking)
**Source Quote (ambiguous):**
> "Bước 2: Người dùng nhấn nút "+ Tạo LDP mới" hoặc chọn "Sửa" một chiến dịch LDP trên danh sách. Bước 3: Hệ thống hiển thị list danh sách LDP. Bước 4: Người dùng chọn 1 trong các template có sẵn hoặc "Bắt đầu tạo" 1 LDP mới dựa vào các component dùng chung"

**Source Location:** `DOC-v1.4-18 §III.1.a "Workflow & Diễn giải các bước thực hiện" · Bước 2–4`
**Analyst Note:** PRD gộp chung luồng tạo/sửa, vẫn để bước chọn template SAU khi nhấn "Sửa" → đọc thuần PRD thì sửa cũng 3 bước, mâu thuẫn yêu cầu "chỉnh sửa gồm 2 bước". Demo dung hòa được cả hai: khóa template khi bản ghi ≠ Nháp (2 bước), Nháp giữ 3 bước. Đã theo cách hiểu của demo. **Non-blocking**, nhưng ảnh hưởng trực tiếp Expected của SC-LDP-034/218 → nên hỏi BA sớm.

#### C-CMSLDP-03 — Nhãn "Tạm ẩn" dùng cho 2 nguyên nhân khác nhau (non-blocking)
**Source Quote (ambiguous):**
> "Case 2: Điền đầy đủ cả [Ngày bắt đầu] và [Ngày kết thúc] (Độ ưu tiên kiểm tra cao nhất) Logic: Landing Page chỉ hiển thị ngoài website trong đúng khoảng thời gian này Nếu thời gian hiện tại chưa đến Ngày bắt đầu LDP hiển thị trạng thái "Tam ẩn"."

**Source Location:** `DOC-v1.4-18 §III.1.c "Bảng mô tả trường thông tin" · bảng · STT 5 (Thời gian hiệu lực)`
**Analyst Note:** Cùng nhãn "Tạm ẩn" nhưng BR11 định nghĩa Tạm ẩn = "LDP bị tắt hoạt động **chủ động bởi người vận hành**". Vậy LDP chưa tới ngày bắt đầu (tự động) và LDP bị tắt tay đều hiển thị "Tạm ẩn" — người vận hành không phân biệt được nguyên nhân trên danh sách, và không rõ bản ghi "Tạm ẩn do chưa tới ngày" có switch bật/tắt hay không. Ảnh hưởng Expected SC-LDP-082/212 (hiện chỉ assert nhãn, chưa assert nguyên nhân/hành vi switch). **Non-blocking.**

#### C-CMSLDP-04 — Field "Giá" của template Internet: disable hay cho chỉnh? (non-blocking)
**Source Quote (ambiguous):**
> "Mỗi gói gồm: Ảnh banner gói, Tên gói, Giá (VNĐ/tháng) (những trường này không cho chỉnh sửa), Tốc độ Download, Tốc độ Upload, Icon tốc độ, Tính năng (textarea), CTA phụ (text/URL), CTA chính (text/URL), Hỗ trợ thêm/xóa gói"

**Source Location:** `DOC-v1.4-18 §VI.B.3 "Template: LDP Internet" · bảng · STT 4 (products-inet)`
**Analyst Note:** Cùng 1 ô bảng chứa 2 phát biểu mâu thuẫn: câu trên gộp Ảnh banner + Tên gói + Giá vào nhóm "không cho chỉnh sửa"; bảng con "Các trường thông tin trong gói" ngay dưới lại ghi "Ảnh banner gói, URL — Cho chỉnh · **Tên gói — Disable field này** · Giá (VNĐ/tháng) — Cho chỉnh". 4 template còn lại đều chỉ disable "Tên gói". Đề xuất: theo bảng con (chỉ Tên gói disable). Ảnh hưởng SC-LDP-143 + SC-LDP-190. **Non-blocking.**

#### C-CMSLDP-05 — Danh sách section có toggle "Bật/tắt location" lệch giữa PRD và demo (non-blocking)
**Source Quote (ambiguous):**
> "- Tên section- Bật/tắt location"

**Source Location:** `DOC-v1.4-18 §VI.B.3 "Template: LDP Internet" · bảng · STT 3 (info-usp)` — 1 trong 4 vị trí PRD gắn field này
**Analyst Note:** PRD gắn "Bật/tắt location" cho 4 vị trí: Wi-Fi7 `products-inet`, Internet `info-usp`, Internet `products-inet`, Thu Lead `pricing-lead`. Demo (`LDP_LOCATION_TOGGLE_IDS()`) lại gắn cho: `inet-products`, `camp-products`, `lead-pricing`, **`lead-pkg-compare`** (Compare của Thu Lead) — tức khác PRD ở chỗ Internet `info-usp` không có, còn Thu Lead Compare lại có. Giữ theo PRD (nguyên tắc không dùng demo tự sửa khi mâu thuẫn PRD). Ảnh hưởng SC-LDP-176 (danh sách section cần verify). **Non-blocking** vì BA đã chốt field này chưa có tác động hành vi (C-CMS-033).

#### C-CMS-021 — Đổi URL Route của LDP đã publish (carry-over, non-blocking)
**Source Quote (ambiguous):**
> "Kiểm tra tính duy nhất (Unique URL Check): Hệ thống kiểm tra trùng lặp trên database khi lưu. Việc đảm bảo đường dẫn (level 3) không bị trùng lặp là quy trình kiểm tra thủ công (Vận hành tự truy cập thử đường dẫn mong muốn ngoài website, nếu trả về trang lỗi 404 thì đường dẫn đó khả dụng và có thể sử dụng để cấu hình)."

**Source Location:** `DOC-v1.4-18 §III.1.b "Quy tắc nghiệp vụ" · BR01`
**Analyst Note:** BR01 chỉ nói về chống trùng khi lưu, hoàn toàn không đề cập vòng đời URL cũ khi đổi URL của LDP đã publish (đã được Google index/chia sẻ ra ngoài). Ảnh hưởng SC-LDP-228 — Expected hiện viết ở dạng "ghi nhận hành vi thực tế + đối chiếu BA", KHÔNG assert cứng 301 hay 404. **Non-blocking**, nhưng cần nhắc lại khi generate-tc.

#### C-CMS-022 — Tiêu đề section `reviews-lead` bản mobile hiển thị nội dung của template khác (carry-over, non-blocking)
**Source Quote (ambiguous):**
> *(Không có quote văn bản — bằng chứng là ảnh publish `DOC-v1.4-08` `Templates 3_ Internet_ Review✅.png` (web) vs `Mobile.png` (mobile), file thuộc bộ tài liệu cũ)*

**Source Location:** `DOC-v1.4-08 (ảnh publish kênh, chụp 2026-07-23)`
**Analyst Note:** Bản WEB hiển thị "Review **Internet FPT** có gì HOT 🔥", bản MOBILE cùng trang hiển thị "Review **SpeedX – Wi-Fi 7** có gì HOT 🔥" (verbatim tiêu đề của template Campaign Wi-Fi 7) — nghi lỗi binding nội dung theo viewport hoặc data demo copy nhầm. Lần phân tích này KHÔNG tạo SC riêng (channel render ngoài phạm vi 3 màn hình admin), chỉ giữ clarification để nhắc khi mở rộng phạm vi hoặc khi vibe-test kênh. **Non-blocking.**
