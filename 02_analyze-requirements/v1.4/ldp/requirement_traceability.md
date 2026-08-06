# Requirement Traceability — v1.4 (module LDP (Landing Page))

> Tách từ `requirement_traceability.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30, theo yêu cầu user tách CMS thành folder module riêng, đối xứng `phonggiaodich/`. Lịch sử tiến hóa REQ/SC đầy đủ (mốc cập nhật 1-15): xem `../MEMORY.md`.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1` (nay `MEMORY.md` trong chính folder module này), per SC ở `test_scenario_map.md`.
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
| REQ-LDP-018 | — | §VI.B.1 (Template Camera AI) | SC-LDP-041 | C-CMS-030 |
| REQ-LDP-019 | — | §VI.B.2 (Template Campaign Wi-Fi 7) | SC-LDP-042 (MODIFIED 2026-08-06) | C-CMS-005, C-CMS-017 |
| REQ-LDP-020 | — | §VI.B.3 (Template Internet) | SC-LDP-043 (MODIFIED 2026-08-06) | C-CMS-005, C-CMS-017 |
| REQ-LDP-021 | — | §VI.B.4 (Template SA - FPT Play) | SC-LDP-044 | C-CMS-005, C-CMS-017 |
| REQ-LDP-022 | — | §VI.B.5 (Template Thu Lead) | SC-LDP-045 | C-CMS-005, C-CMS-017 |
| REQ-LDP-023 | — | §VI.A STT3/4 | SC-LDP-046, SC-LDP-047, SC-LDP-048 | — |
| REQ-LDP-024 | — | §VI.A STT5 | SC-LDP-049, SC-LDP-050 | C-CMS-018 (RESOLVED) |
| REQ-LDP-025 | — | §VI.A STT6 | SC-LDP-051, SC-LDP-052, SC-LDP-053 | C-CMS-004 |
| REQ-LDP-026 | — | §VI.A STT10 | SC-LDP-054, SC-LDP-055 | C-CMS-019 (RESOLVED) |
| REQ-LDP-027 | — | §VI.A STT8/9/16 | SC-LDP-056, SC-LDP-057, SC-LDP-058 | — |
| REQ-LDP-028 | — | §VI.B.2/3/4 (Cấu hình Popup Form đăng ký) | SC-LDP-059 | — |
| REQ-LDP-029 | — | DOC-v1.4-03 + DOC-v1.4-04 + DOC-v1.4-16 (ảnh UI + design prototype + URD quan sát demo, ngoài PRD text) | SC-LDP-060, SC-LDP-061, SC-LDP-062, SC-LDP-063, SC-LDP-064, SC-LDP-065, SC-LDP-066, SC-LDP-067, SC-LDP-068, SC-LDP-075, SC-LDP-241, SC-LDP-242 | C-CMS-009, C-CMS-016 |
| REQ-LDP-030 | — | Gap chủ động (ngoài PRD text) | SC-LDP-069, SC-LDP-070, SC-LDP-071 | C-CMS-014 |
| REQ-LDP-031 | — | Gap chủ động, tiền lệ BUG-001/006 (ngoài PRD text) | SC-LDP-072, SC-LDP-073, SC-LDP-074, SC-LDP-279, SC-LDP-310, SC-LDP-345, SC-LDP-375, SC-LDP-407 (mở rộng 2026-08-06 (5): +5 SC XSS cho field text cấp section, 1 SC/template) | — |
| REQ-LDP-032 | — | DOC-v1.4-05 (ảnh UI, ngoài PRD text) | SC-LDP-076 | — |
| REQ-LDP-033 | — | DOC-v1.4-06 (ảnh UI trên kênh, gap chủ động, ngoài PRD text) | SC-LDP-077..092 (16 SC, 8 section × Web/Mobile) | — |
| REQ-LDP-034 | — | DOC-v1.4-06 (gap chủ động, ngoài PRD text) | SC-LDP-093..106 (14 SC, 7 section × Web/Mobile) | — |
| REQ-LDP-035 | — | DOC-v1.4-06 (gap chủ động, ngoài PRD text) | SC-LDP-107..118 (12 SC, 6 control × Web/Mobile) | C-CMS-018 (RESOLVED) |
| REQ-LDP-036 | — | User confirm chat 2026-07-23 (6) (ngoài PRD text) | SC-LDP-119..128 (10 SC, 5 vị trí CTA × Web/Mobile) | C-CMS-020 |
| REQ-LDP-037 | — | Gap chủ động, mirror BUG-003 PROMO (ngoài PRD text) | SC-LDP-130 | — |
| REQ-LDP-038 | — | DOC-v1.4-07 (ảnh UI trên kênh, gap chủ động, mirror REQ-LDP-033) | SC-LDP-131..148, SC-LDP-243, SC-LDP-244 (20 SC — +2 cho section mới `info-compare`) | C-CMS-032 |
| REQ-LDP-039 | — | DOC-v1.4-07 (gap chủ động, mirror REQ-LDP-034) | SC-LDP-149..162, SC-LDP-245, SC-LDP-246 (16 SC — +2 cho `info-compare`) | — |
| REQ-LDP-040 | — | DOC-v1.4-07 (gap chủ động, mirror REQ-LDP-035) | SC-LDP-163..172 (10 SC, 5 control × Web/Mobile — `info-compare` không có control tương tác, không +SC) | C-CMS-023 (RESOLVED) |
| REQ-LDP-041 | — | DOC-v1.4-07 + nguyên tắc CTA user confirm chat (mirror REQ-LDP-036) | SC-LDP-173..182, SC-LDP-247, SC-LDP-248 (12 SC — +2 cho `info-compare`) | C-CMS-024 |
| REQ-LDP-042 | — | DOC-v1.4-08 (ảnh UI trên kênh, gap chủ động, mirror REQ-LDP-033) | SC-LDP-183..202, SC-LDP-249, SC-LDP-250 (22 SC — +2 cho section mới `products-sa`) | C-CMS-022, C-CMS-032 |
| REQ-LDP-043 | — | DOC-v1.4-08 (gap chủ động, mirror REQ-LDP-034) | SC-LDP-203..218, SC-LDP-251, SC-LDP-252 (18 SC — +2 cho `products-sa`) | — |
| REQ-LDP-044 | — | DOC-v1.4-08 (gap chủ động, mirror REQ-LDP-035) | SC-LDP-219..228, SC-LDP-253, SC-LDP-254 (12 SC — +2 cho `products-sa`) | — |
| REQ-LDP-045 | — | DOC-v1.4-08 + nguyên tắc CTA user confirm chat (mirror REQ-LDP-036) | SC-LDP-229..238, SC-LDP-255, SC-LDP-256 (12 SC — +2 cho `products-sa`) | C-CMS-024 |
| REQ-LDP-046 | — | Gap chủ động qua video demo (DOC-v1.4-15) | SC-LDP-239 | C-CMS-028 |
| REQ-LDP-047 | — | Gap chủ động qua URD mới (DOC-v1.4-16, ngoài PRD text) | SC-LDP-240 | — |
| REQ-LDP-048 | — | DOC-v1.4-18 §VI.B.2 STT4, §VI.B.3 STT3/4, §VI.B.5 STT3 (gap chủ động, field mới, hành vi CHƯA RÕ) | SC-LDP-257 | C-CMS-033 |
| REQ-LDP-049 | — | DOC-v1.4-18 §VI.B.1 "1. Template: LDP Camera AI (8 Sections)" (field-list từng section; gap section-level, NEW 2026-08-06 (5)) | SC-LDP-258..SC-LDP-265 (Tier A completeness, 8 SC = đúng 8 section), SC-LDP-266..SC-LDP-270 (Tier B hành vi, 5 SC) | — |
| REQ-LDP-050 | — | DOC-v1.4-18 §VI.B.2 "2. Template: LDP Campaign Wi-Fi 7 (9 Sections)" (field-list từng section; gap section-level, NEW 2026-08-06 (5)) | SC-LDP-280..SC-LDP-289 (Tier A completeness, 10 SC = đúng 10 section), SC-LDP-290..SC-LDP-298 (Tier B hành vi, 9 SC) | — |
| REQ-LDP-051 | — | DOC-v1.4-18 §VI.B.3 "3. Template: LDP Internet (10 Sections)" (field-list từng section; gap section-level, NEW 2026-08-06 (5)) | SC-LDP-311..SC-LDP-321 (Tier A completeness, 11 SC = đúng 11 section), SC-LDP-322..SC-LDP-332 (Tier B hành vi, 11 SC) | — |
| REQ-LDP-052 | — | DOC-v1.4-18 §VI.B.4 "4. Template: LDP SA - FPT Play (9 Sections)" (field-list từng section; gap section-level, NEW 2026-08-06 (5)) | SC-LDP-346..SC-LDP-354 (Tier A completeness, 9 SC = đúng 9 section), SC-LDP-355..SC-LDP-364 (Tier B hành vi, 10 SC) | — |
| REQ-LDP-053 | — | DOC-v1.4-18 §VI.B.5 "5. Template: LDP Thu Lead (11 Sections)" (field-list từng section; gap section-level, NEW 2026-08-06 (5)) | SC-LDP-376..SC-LDP-386 (Tier A completeness, 11 SC = đúng 11 section), SC-LDP-387..SC-LDP-395 (Tier B hành vi, 9 SC) | — |
| REQ-LDP-054 | — | DOC-v1.4-18 §VI.B.1-5 (field-list từng section) + rule maxlength toàn cục C-CMS-014 (BA confirm 2026-07-31) | SC-LDP-271..SC-LDP-278, SC-LDP-299..SC-LDP-309, SC-LDP-333..SC-LDP-344, SC-LDP-365..SC-LDP-374, SC-LDP-396..SC-LDP-406 (52 SC = maxlength 42 + upload ảnh Banner Hero 5 + URL không hợp lệ 5). **5 SC XSS cấp section (SC-LDP-279/310/345/375/407) KHÔNG thuộc REQ này** — gắn REQ-LDP-031 (cùng rule escape, chỉ khác target) | C-CMS-014, C-CMS-030 |


> **Cột Maps (Ref DOC):** `req_notation: none`. DOC-v1.4-01 dùng nhãn "BR-xx" trong khối Business Rules NHƯNG reset theo từng chức năng (§III.1/2/3/4 mỗi mục có BR01 riêng) → KHÔNG phải ID toàn cục, không dùng làm khóa duy nhất. Định vị dùng `§section · BRxx` hoặc `§section · STT<n>`. Xem `Project_rule.md §9` addendum 2026-07-20.


## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 407/407 (100%).
- **REQ có ≥1 scenario:** 54/54 (100%).
- **✅ Update 2026-08-06 (5):** +150 SC (SC-LDP-258..407) + 6 REQ (REQ-LDP-049..054) — Screen mới "Tạo/Sửa LDP — Cấu hình Section", gap section-level (49 section-instance × 5 template, mỗi section 1 giao diện riêng). 5 SC XSS cấp section gắn vào REQ-LDP-031 sẵn có (không tạo REQ mới cho cùng 1 rule).
- Lịch sử tiến hóa đầy đủ 15 mốc cập nhật (2026-07-20 → 2026-07-23 (8)) + cập nhật 2026-07-31 (video demo DOC-v1.4-15, +REQ-LDP-046/SC-LDP-239, resolve C-CMS-014) + cập nhật 2026-08-03 (URD DOC-v1.4-16, +REQ-LDP-047/SC-LDP-240 + SC-LDP-241/242 dưới REQ-LDP-029, corroborate mạnh phần còn lại) + **cập nhật 2026-08-06 (DOC-v1.4-18/19, PRD update + List Section.xlsx: SC-LDP-042/043 MODIFIED (10/11 section, trước 9/10) + +REQ-LDP-048/SC-LDP-257 + SC-LDP-243..256 [14 SC mới cho 2 section mới `info-compare`/`products-sa`] + resolve C-CMS-023 + 5 clarification mới C-CMS-029..033, 242→257 SC/47→48 REQ)**: xem `../MEMORY.md` header + `../requirement_traceability.md` cũ (trước khi tách) đã lưu ở git history, hoặc tham chiếu tóm tắt trong `../MEMORY.md` §3 Module Summary.

## 3. Clarifications — Source Quote (ambiguous text)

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

#### C-CMS-016 — SC-LDP-075: dropdown filter Template có 6 hay 7 giá trị? (✅ RESOLVED 2026-08-06 — BA confirm 7 giá trị)
**Source Quote (giả định ban đầu, không có nguồn PRD — suy từ 5 template đã biết):**
> "Hiển thị đủ 6 mục: 'Tất cả template' (mặc định) + đúng 5 template (Camera AI/Campaign Wi-Fi 7/Internet/SA-FPT Play/Thu Lead)" *(expected result gốc của SC-LDP-075, viết trước khi có DOC-v1.4-04)*

**Source Location:** `test_scenario_map.md SC-LDP-075 (bản trước 2026-07-22 (6))`

**Source Quote (design prototype, bằng chứng xác định):**
> `options: [ { value: 'all', label: 'Tất cả template' }, { value: 'internet', label: 'LDP Internet' }, { value: 'sa', label: 'LDP SA' }, { value: 'camera', label: 'LDP Camera AI' }, { value: 'campaign', label: 'LDP Campaign Wi-Fi 7' }, { value: 'thulead', label: 'LDP Thu Lead' }, { value: 'customhtml', label: 'Custom HTML' } ]`

**Source Location (design):** `DOC-v1.4-04 (FPT CMS Admin.dc.html), Block "Bộ lọc & Tìm kiếm" màn danh sách LDP`

**Analyst Note:** Không phải trường hợp mơ hồ cần hỏi BA — code dropdown liệt kê tường minh 7 giá trị, chênh với giả định ban đầu (6) do lúc viết SC-LDP-075 (2026-07-22 (3)) chưa có nguồn UI thật cho riêng dropdown này, chỉ suy từ 5 template đã biết ở REQ-LDP-018..022 + mặc định "Tất cả". "Custom HTML" tương ứng luồng "Trường hợp 2: Bắt đầu tạo dựa vào component dùng chung" (Workflow §III.1.a Bước 4) — 1 luồng tạo LDP hợp lệ nhưng không phải 1 trong 5 template chuẩn có đặc tả field riêng ở §VI.

**Resolution (2026-07-22 (6)):** Sửa expected result SC-LDP-075 → 7 mục (thêm "Custom HTML"). Status lúc đó: RESOLVED.

**⚠️ REVERTED (2026-07-23):** User yêu cầu tổng hợp các câu hỏi cần BA xác nhận cho LDP (bao gồm cả item này) — trong lúc rà lại, user phát hiện chính design prototype `DOC-v1.4-04` có nhiều chỗ CHƯA cập nhật đúng (không đồng bộ với hệ thống thật), nên quyết định **không dùng design prototype làm căn cứ tự sửa expected result nữa**, kể cả trường hợp này (trước đây coi là "đủ rõ ràng, không cần hỏi BA"). Đã revert SC-LDP-075 về đúng 6 mục như trước khi đối chiếu design prototype. Status: **REVERTED** — không cần regenerate TC nào (khớp lại với TC-MASTER hiện có). Nếu muốn xác nhận số mục dropdown thật, cần chờ nguồn đáng tin cậy hơn (BA hoặc UI thật trên STG).

**Bổ sung bằng chứng (2026-08-03, DOC-v1.4-16 — status GIỮ NGUYÊN REVERTED, KHÔNG tự sửa SC-LDP-075):**
> "Bộ lọc template | Tất cả template | Dropdown | Các lựa chọn: Tất cả template, LDP Internet, LDP SA, LDP Camera AI, LDP Campaign Wi-Fi 7, LDP Thu Lead, Custom HTML."

**Source Location:** `DOC-v1.4-16 §10.1 STT4`
**Analyst Note:** URD mới (quan sát demo qua Playwright — phương pháp khác với đọc code prototype) liệt kê 7 giá trị TRÙNG hệt `DOC-v1.4-04`, bao gồm "Custom HTML". Đây vẫn là quan sát của CÙNG 1 demo HTML gốc (không phải STG/BA), nên dưới ngưỡng tin cậy đã chốt 2026-07-23 — KHÔNG tự sửa SC-LDP-075. Tuy nhiên 2/2 nguồn độc lập cùng thấy "Custom HTML" là tín hiệu đáng lưu tâm hơn — khuyến nghị ưu tiên BA/QC xác nhận sớm cho riêng item này.

**✅ Resolution (2026-08-06, BA confirm qua chat):** BA xác nhận dropdown có đúng **7 giá trị** (bao gồm "Custom HTML"). Un-revert quyết định 2026-07-23 — SC-LDP-075 expected result đổi 6→7 mục. Trạng thái: **RESOLVED**. Cần `/generate-tc --module LDP --regenerate` cho riêng SC-LDP-075 (review 99/100 hiện có STALE đúng phần này).

#### C-CMS-017 — Số section trên thẻ chọn template khác PRD cho 3/5 template (non-blocking, Wi-Fi7/Internet ✅ RESOLVED 2026-08-06, SA-FPT Play/Thu Lead vẫn OPEN)
**Source Quote (PRD):**
> "1. Template: LDP Camera AI (8 Sections)" · "2. Template: LDP Campaign Wi-Fi 7 (9 Sections)" · "3. Template: LDP Internet (10 Sections)" · "4. Template: LDP SA - FPT Play (9 Sections)" · "5. Template: LDP Thu Lead (11 Sections)"

**Source Location:** `DOC-v1.4-01 §VI.B.1-5, page 25-45`

**Source Quote (ảnh UI, đối chiếu):**
> `Screenshot From 2026-07-23 08-34-46.png`, thẻ chọn template bước 1 wizard "Tạo LDP mới": "LDP Camera AI — 8 sections", "LDP Campaign Wi-Fi 7 — 9 sections", "LDP Internet — 11 sections", "LDP SA (FPT Play) — 10 sections", "LDP Thu Lead — 10 sections".

**Source Location (ảnh):** `DOC-v1.4-05 Screenshot From 2026-07-23 08-34-46.png` (cùng giao diện "FPT CMS Content Management" như DOC-v1.4-03/04 — khả năng cùng nguồn dữ liệu demo)

**Analyst Note:** 2/5 template khớp đúng PRD (Camera AI=8, Campaign Wi-Fi 7=9). 3/5 template lệch: Internet PRD=10 vs ảnh=11 (+1); SA-FPT Play PRD=9 vs ảnh=10 (+1); Thu Lead PRD=11 vs ảnh=10 (−1). Đáng chú ý: sai lệch của Thu Lead (10 thay vì 11) xảy ra đúng ngay tại điểm từng bị nghi typo mục lục trước đây (`DOC-v1.4-02`, TOC ghi nhầm "9 Sections" nhưng nội dung chi tiết thật vẫn đúng 11 — xem §2 DOC-v1.4-02 trong `MEMORY.md`) — củng cố nghi ngờ số liệu Thu Lead trong các nguồn phụ (ảnh/prototype) không đáng tin bằng phần đặc tả chi tiết §VI.B của chính PRD. Theo đúng nguyên tắc vừa chốt 2026-07-23 (không dùng ảnh/prototype tự sửa expected result khi xung đột trực tiếp với PRD, xem C-CMS-016 REVERTED ở trên) — **GIỮ NGUYÊN SC-LDP-043/044/045 theo đúng số PRD (10/9/11)**, KHÔNG sửa theo ảnh.

**Trạng thái:** OPEN (non-blocking) — cần BA/QC xác nhận số section thật của 3 template Internet/SA-FPT Play/Thu Lead trên hệ thống thật (STG) trước khi coi PRD hay ảnh là đúng. Không sửa SC-LDP-041/043/044/045 cho tới khi có xác nhận.

**Bổ sung bằng chứng (2026-08-03, DOC-v1.4-16 — nguồn thứ 3, KHÁC LOẠI với 2 nguồn trước):**
> "Tổng số section quan sát được: 8." (§6, Camera AI) · "Tổng số section quan sát được: 9." (§7, Campaign Wi-Fi 7) · "Tổng số section quan sát được: 10." (§8, Internet)

**Source Location:** `DOC-v1.4-16 §6/§7/§8 (đầu mỗi template)`
**Analyst Note:** Khác 2 nguồn trước (đều đọc badge ở bước 1 wizard "Chọn Template"), nguồn này đếm trực tiếp số section trong NỘI DUNG/EDITOR khi mở từng template. Camera AI=8 và Campaign Wi-Fi 7=9 khớp PRD (không đổi kết luận). **Internet=10 khớp PRD** (KHÔNG khớp badge=11 đã ghi nhận ở 2 nguồn trước) — bằng chứng thứ 2 (cùng chiều với Internet-đã-publish `DOC-v1.4-08`) ủng hộ giả thuyết "badge chọn template bị hard-code sai", không phải PRD sai. SA-FPT Play/Thu Lead ngoài phạm vi DOC-v1.4-16 (§9 tài liệu ghi rõ) nên chưa có thêm dữ liệu. Vẫn GIỮ NGUYÊN SC-LDP-041/043/044/045, không tự sửa.

**🔴 Bổ sung 2026-08-06 (DOC-v1.4-18) — thay đổi bản chất vấn đề:** đây là PRD chính thức (cùng lineage DOC-v1.4-02, verify 98 comment/revision-history khớp), và THÂN BÀI của nó tự mâu thuẫn TIÊU ĐỀ của chính nó — Campaign Wi-Fi 7 tiêu đề "(9 Sections)" nhưng thân bài liệt kê **10 section thật** (thêm `info-compare`); Internet tiêu đề "(10 Sections)" nhưng thân bài liệt kê **11 section thật** (thêm `products-sa`). Khác các nguồn trước (ảnh/URD suy luận từ demo), lần này chính PRD tự mâu thuẫn — và số mới của Wi-Fi7 (10) không khớp BẤT KỲ nguồn nào từng ghi nhận trước đây (mọi nguồn trước đều đồng thuận Wi-Fi7=9). Phiên phân tích này đã **SỬA SC-LDP-042/043 theo số thân bài** (10/11, xem bảng trên) vì tin nội dung chi tiết hơn 1 con số tiêu đề đơn lẻ — nhưng đây là quyết định có rủi ro, cần BA xác nhận đây là content update thật hay lỗi soạn thảo. Đầy đủ chi tiết: `MEMORY.md §6 C-CMS-017`.

**✅ Resolution (2026-08-06, BA confirm qua chat, cùng ngày phát hiện):** xác nhận content update THẬT — tiêu đề PRD (Internet "10 Sections", Wi-Fi7 "9 Sections") là phần bị lag, cần đổi đúng theo thân bài (11/10). SC-LDP-042/043 (MODIFIED 10/11 section) + SC-LDP-243..256 giữ nguyên, không revert.

**Trạng thái:** phần Wi-Fi7/Internet nay **RESOLVED**. Phần Internet/SA-FPT Play/Thu Lead (xung đột PRD cũ vs ảnh/badge từ 2026-07-23) vẫn OPEN non-blocking như trước — chưa có xác nhận riêng cho SA-FPT Play/Thu Lead.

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

#### C-CMS-023 — LDP Campaign: modal so sánh Wi-Fi chỉ có ảnh kèm annotation, chưa xác nhận trigger (non-blocking, ✅ RESOLVED 2026-08-06)
**Source Quote:** không có trong PRD — quan sát qua ảnh UI kèm chú thích công cụ design.
> `DOC-v1.4-07`, `Pasted image.png`: modal "WiFi 7 vs. WiFi 6/6E vs. WiFi 5" hiển thị kèm bong bóng comment "New — Thu Jun 04 2026 — Bấm 'button' để hiện thông tin bảng so sánh - fullscreen".

**Source Location:** `DOC-v1.4-07, Pasted image.png`

**Analyst Note:** Ảnh là chụp màn công cụ thiết kế (kèm annotation/comment), không phải ảnh chụp thao tác click thật trên kênh khách hàng — nút "FPT Wi-Fi 7 vượt trội thế nào?" quan sát được ở ảnh web chính (`Templates 2_ Campaign_ In progress... 🔵.png`) là ứng viên hợp lý nhất cho element trigger, nhưng chưa có ảnh chụp thao tác click thật để xác nhận 100%.

**✅ Resolution (2026-08-06, DOC-v1.4-18):** PRD mới bổ sung câu text tường minh: *"Nhấn vào nút 'FPT Wi-Fi 7 Vượt trội như thế nào?' sẽ bật fullscreen bảng so sánh"* (§VI.B.2 STT5) — xác nhận đúng nút đã suy đoán từ ảnh annotation. Trạng thái: **RESOLVED.** SC-LDP-167/168 giữ nguyên, không cần sửa.

#### C-CMS-024 — Field CTA cụ thể của template Campaign/Internet chưa xác nhận (non-blocking, OPEN)
**Source Quote:** không có trong PRD — gap chủ động, so sánh với case đã xác nhận của Camera AI.

**Source Location:** `Gap chủ động, không PRD — khác Hero Banner Camera AI (user confirm chat 2026-07-23 (6))`

**Analyst Note:** REQ-LDP-041 (Campaign) và REQ-LDP-045 (Internet) viết SC theo nguyên tắc chung "click đúng vị trí CTA → điều hướng đúng đích cấu hình tương ứng" (mirror REQ-LDP-036), nhưng khác Camera AI — chưa có xác nhận cụ thể field CMS nào (tên field, có phải luôn là 1 field "CTA chính — Text/URL" dùng chung hay mỗi vị trí 1 field riêng) áp dụng cho từng vị trí CTA của 2 template mới này.

**Trạng thái:** OPEN (non-blocking) — không chặn generate-tc, SC đã viết đủ tổng quát. Nếu vibe-test/BA xác nhận field cụ thể từng vị trí, cập nhật Analyst Note tương ứng, không cần sửa lại SC.
