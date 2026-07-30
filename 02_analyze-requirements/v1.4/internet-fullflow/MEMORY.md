# MEMORY — Analyze Requirements Output — v1.4 (module INET-FULLFLOW — Consolidate luồng đăng ký Internet full-flow)

> Tạo bởi: skill analyze-requirements (DELTA mode — consolidate module rải rác nhiều version thành 1 bộ REQ/SC thống nhất cho generate-tc viết TC full-luồng)
> Cập nhật lần cuối: 2026-07-23 — consolidate COMMON (v1.0) + INET (v1.0) + CO Chung cư (v1.3) + VOU Voucher (v1.3) + phân tích mới module EXTRA (Dịch vụ/Thiết bị bổ sung) từ URD full-flow mới
> Parent version: v1.0 (COMMON, INET) · v1.3 (CO, VOU)
> ⚠️ Đặt trong sub-folder `02_analyze-requirements/v1.4/internet-fullflow/` để KHÔNG ghi đè CMS (v1.4 root).

## 0. Version Context
- **Version:** v1.4 — module **INET-FULLFLOW** (KHÔNG thuộc subsystem admin CMS ở v1.4 root — đây là luồng khách hàng, kế thừa COMMON/INET v1.0 + CO/VOU v1.3)
- **Parent:** v1.0 (module COMMON, INET) · v1.3 (module CO — checkout/, VOU — voucher/)
- **Delta type:** Minor (consolidate — không có rule nghiệp vụ nào bị thay đổi so với các version trước, ngoại trừ 3 điểm NEW/gap phát hiện qua doc mới: module EXTRA, hành động "Xác nhận hợp đồng điện tử" ở B3, và ô nhập voucher trực tiếp)
- **Input folder:** 00_input/v1.4/CO_Internet/
- **Shared docs applied:** Không
- **Analysis mode:** DELTA (consolidate multi-version, đa nguồn)
- **Mục tiêu:** Gom lại toàn bộ rule đã phân tích rải rác (COMMON v1.0 + INET v1.0 + CO Chung cư v1.3 + VOU Voucher v1.3) **chỉ cho phạm vi dịch vụ Internet**, cộng thêm phần mới (EXTRA — dịch vụ/thiết bị bổ sung, hiện CHƯA có REQ/SC chính thức, chỉ phát hiện qua free-test VR-011/BUG-007) → 1 bộ Block/Screen thống nhất (theo template Block Definitions dùng ở v1.4 CMS) để `/generate-tc` viết **1 bộ TC full-luồng đăng ký Internet end-to-end** (B1 Thông tin đăng ký → B2 Thanh toán [chu kỳ + Extra + Voucher + PTTT] → B3 Hoàn tất đơn hàng). Các dịch vụ khác (UF/AP/CAM) **KHÔNG** nằm trong phạm vi lần này.

## 1. Project Overview
- **Dự án:** ecp — luồng đăng ký dịch vụ Internet FPT Telecom, checkout 3 bước (Step-by-step Wizard).
- **Mô tả:** Người dùng vào màn chi tiết gói Internet → "Đăng ký ngay" → B1 nhập Thông tin cá nhân + Địa chỉ lắp đặt (gồm radio Nhà riêng/Chung cư từ v1.3) → B2 chọn chu kỳ cước, chọn Dịch vụ/Thiết bị bổ sung (Extra — mới), nhập/chọn Voucher (auto-apply + manual từ v1.3), chọn PTTT → B3 Hoàn tất đơn hàng (trạng thái + mã đơn hàng + xác nhận hợp đồng điện tử). Doc mới (`Mo_Ta_Luong_Dang_Ky_Internet_URD (1).md`) mô tả lại TOÀN BỘ luồng này — phần lớn **trùng verbatim** các phân tích đã có (CARRIED), chỉ phát sinh 3 điểm mới thật sự (xem §3).
- **Môi trường:** STG — https://staging.tongdaiwifi.vn/ (khách hàng). User xác nhận **hiện tại luồng checkout Internet đã có thể đi được full luồng** (end-to-end completable), NHƯNG chưa có bộ TC nào cover đủ cả 3 mảng Chung cư + Extra + Voucher cùng lúc trong 1 luồng liên tục — đây chính là mục tiêu bộ TC full-flow sắp viết.

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-09 | `00_input/v1.4/CO_Internet/Mo_Ta_Luong_Dang_Ky_Internet_URD (1).md` | URD (Markdown — mô tả lại toàn bộ luồng đăng ký Internet 3 bước, ~71 dòng) | 2026-07-23 | Analyzed | INET-FULLFLOW (EXTRA mới, B3 e-contract mới, Voucher text-input mới; còn lại corroborate COMMON/INET/CO/VOU đã có) |

> **req_notation:** none (doc không đánh số FR/VR/AC — văn xuôi mô tả theo Bước 1/2/3, định vị theo `§mục · dòng`).
> **Đặc điểm DOC-v1.4-09:** viết lại đầy đủ 3 bước checkout Internet (khác các doc trước chỉ mô tả 1 module/delta hẹp). ~90% nội dung **corroborate** (khớp) phân tích đã có ở DOC-v1.0-01 (sheet "Đăng ký internet"/"Rule common") + DOC-v1.3-04 (CO) + DOC-v1.3-02/03 (VOU) — không phát sinh MODIFIED. 3 điểm thật sự MỚI: (1) **"Dịch vụ/Thiết bị bổ sung" (Checkbox List)** — module **EXTRA**, trước đây CHƯA từng có REQ/SC chính thức (chỉ phát hiện qua vibe-test tự do VR-011 2026-07-13, dẫn tới BUG-007 Open); (2) **"Xác nhận hợp đồng điện tử"** tại B3 — hành động chưa từng xuất hiện ở DOC-v1.0-01; (3) **Voucher "Text Input + Button Áp dụng"** — nhập mã trực tiếp, khác cách mô tả modal "Chọn ưu đãi" 2-tab đã phân tích ở VOU (DOC-v1.3-03).

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| EXTRA | DOC-v1.4-09 | 5 | 8 | 8 | 0 | 0 | 0 | 5 | 2 | 1 | High |
| INET (B3 e-contract, bổ sung) | DOC-v1.4-09 | 1 | 2 | 2 | 0 | 0 | 0 | 0 | 1 | 1 | Low |
| VOU (Voucher text-input, bổ sung — ghi trực tiếp tại `v1.3/voucher/`) | DOC-v1.4-09 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | Low |
| COMMON (carried, áp dụng Internet) | v1.0 | — | 29 | 0 | 0 | 29 (2 trong số đó MODIFIED gốc từ v1.3 CO: SC-COMMON-018/020) | 0 | — | — | — | (xem `v1.0/MEMORY.md`) |
| INET (carried baseline) | v1.0 | — | 15 | 0 | 0 | 15 | 0 | — | — | — | (xem `v1.0/MEMORY.md`) |
| CO (carried — Chung cư) | v1.3 | — | 17 | 0 | 0 | 17 | 0 | — | — | — | (xem `v1.3/checkout/MEMORY.md`) |
| VOU (carried — Voucher, baseline 40) | v1.3 | — | 40 | 0 | 0 | 40 | 0 | — | — | — | (xem `v1.3/voucher/MEMORY.md`) |
| **Tổng module full-flow Internet** | | **7** | **112** | **11** | 0 | **101** | 0 | **5** | **4** | **2** | High (do BUG-007 Open + gap tích hợp cross-module chưa test) |

> **Lifecycle full-flow:** 11 NEW (EXTRA 8 + INET-ext 2 + VOU-ext 1) + 101 CARRIED (COMMON 29 + INET 15 + CO 17 + VOU 40) = 112 SC áp dụng cho luồng đăng ký Internet. CARRIED giữ nguyên Given/When/Then tại file gốc (KHÔNG duplicate — theo rule DELTA mode); bảng đầy đủ ở `test_scenario_map.md` §"Scenarios — CARRIED".

## 4. Scenario Index (NEW & MODIFIED only — CARRIED xem test_scenario_map.md)
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-EXTRA-001 | Section "Thông tin sản phẩm" hiển thị đủ Extra theo API | EXTRA | DOC-v1.4-09 | P1 | Functional | NEW | ✅ | 🚫 BLOCKED (BUG-007) | 2026-07-13 (VR-011) |
| SC-EXTRA-002 | Chọn thiết bị đi kèm + tăng số lượng trong giới hạn max | EXTRA | DOC-v1.4-09 | P1 | Functional | NEW | ✅ | 🚫 BLOCKED (BUG-007) | 2026-07-13 (VR-011) |
| SC-EXTRA-003 | Chọn số lượng thiết bị vượt max_quantity → chặn | EXTRA | DOC-v1.4-09 | P2 | Business Rule | NEW | ✅ | 🚫 BLOCKED (BUG-007) | 2026-07-13 (VR-011) |
| SC-EXTRA-004 | Chọn 1 dịch vụ bổ sung trong 1 nhóm → cộng đúng tiền | EXTRA | DOC-v1.4-09 | P1 | Functional | NEW | ✅ | 🚫 BLOCKED (BUG-007) | 2026-07-13 (VR-011) |
| SC-EXTRA-005 | Chọn dịch vụ khác cùng nhóm → tự bỏ chọn dịch vụ trước | EXTRA | DOC-v1.4-09 | P2 | Business Rule | NEW | ✅ | 🚫 BLOCKED (BUG-007) | 2026-07-13 (VR-011) |
| SC-EXTRA-006 | Bỏ chọn Extra đã chọn → trừ lại đúng tiền | EXTRA | DOC-v1.4-09 | P1 | Functional | NEW | ✅ | 🚫 BLOCKED (BUG-007) | 2026-07-13 (VR-011) |
| SC-EXTRA-007 | Tổng tiền = gói chính + tổng Extra đã chọn | EXTRA | DOC-v1.4-09 | P1 | Business Rule | NEW | ✅ | 🚫 BLOCKED (BUG-007) | 2026-07-13 (VR-011) |
| SC-EXTRA-008 | Không chọn Extra nào → Cần thanh toán = giá gói chính (baseline) | EXTRA | DOC-v1.4-09 | P3 | Functional | NEW | ✅ | ⚠️ Partial (VR-011, chưa test dưới SC ID này) | 2026-07-13 (VR-011) |
| SC-INET-016 | B3: hiện nút "Xác nhận hợp đồng điện tử" khi có nhu cầu ký online | INET | DOC-v1.4-09 | P2 | Functional | NEW | ✅ | — | — |
| SC-INET-017 | B3: bấm "Đóng" → hoàn tất quy trình | INET | DOC-v1.4-09 | P3 | UI | NEW | ✅ | — | — |
| SC-VOU-041 | Nhập trực tiếp mã voucher (Text Input) + nút "Áp dụng" tại Checkout | VOU | DOC-v1.4-09 | P2 | Functional | NEW *(ghi tại `v1.3/voucher/MEMORY.md`, tham chiếu ở đây cho đủ full-flow)* | ✅ | — | — |

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-EXTRA-001 — Hiển thị Dịch vụ/Thiết bị bổ sung tại Bước 2 (Checkbox List)

**Source Quote:**
> "**Dịch vụ/Thiết bị bổ sung** (`Checkbox List`):
>   * Tùy chọn đăng ký thêm các dịch vụ gia tăng (VD: *Gói Ultra Fast SA* tăng tốc chơi game)."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · mục 1 "Các trường dữ liệu đầu vào" · dòng 41-42`

**Analyst Note:** Doc mô tả đơn giản là "Checkbox List" cho phép chọn thêm dịch vụ gia tăng. Đối chiếu bằng chứng thực tế từ vibe-test tự do VR-011 (2026-07-13, API `packages/get` trên gói Combo Giga): dữ liệu Extra thực tế có 2 dạng — (a) **thiết bị đi kèm có số lượng** (FPT Play Box 650 `max_quantity:4`, AccessPointAC1200C `max_quantity:3`) — không đơn thuần là checkbox on/off mà cần chọn SỐ LƯỢNG; (b) **nhóm dịch vụ bổ sung chọn 0-1/nhóm** (Cảm biến khói Athena / Gói Ultra Fast SA / Gói V.VIP 1-V.VIP 2) — về bản chất là radio trong từng nhóm, không phải checkbox độc lập. → Mô tả "Checkbox List" của doc là SIMPLIFICATION, không khớp hoàn toàn cấu trúc UI thật (DOM thực tế dùng `role="radiogroup"` lồng trong accordion, theo VR-011 mcp-session-log #17/#22). Xem **C-EXTRA-001** (control type UI chưa chốt).
> ⚠️ **Trạng thái hiện tại: BUG-007 (P1/Critical, Open)** — section "Thông tin sản phẩm" (chứa Extra) hiện render RỖNG hoàn toàn trên STG dù API trả đủ data (`08_test-runs/vibe/VR-011-2026-07-13/vibe-report.md`). Scenario này viết theo INTENDED behavior (yêu cầu), không phải theo hiện trạng lỗi — khi vibe-test sẽ FAIL/BLOCKED cho tới khi Dev fix. Xem RISK-EXTRA-01.

#### REQ-EXTRA-002 — Thiết bị đi kèm có số lượng (quantity-based)

**Source Quote:**
> *(Implicit — doc gốc DOC-v1.4-09 không tách riêng "thiết bị có số lượng" vs "dịch vụ chọn nhóm"; suy từ dữ liệu API thật corroborate REQ-EXTRA-001)*

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · dòng 41-42` + `08_test-runs/vibe/VR-011-2026-07-13/mcp-session-log.md #21` (API `packages/get` response — FPT Play Box 650 `max_quantity:4`, AccessPointAC1200C `max_quantity:3`)

**Analyst Note:** Thiết bị đi kèm (VD FPT Play Box 650, AccessPointAC1200C) cho phép chọn số lượng trong khoảng 1..max_quantity (khác biệt với on/off đơn giản). Khi chọn + tăng số lượng trong giới hạn → đơn giá × số lượng cộng vào tổng tiền (REQ-EXTRA-004). → SC-EXTRA-002 (happy path trong giới hạn) + SC-EXTRA-003 (vượt giới hạn).

#### REQ-EXTRA-003 — Nhóm dịch vụ bổ sung chọn 0-1/nhóm (single-select)

**Source Quote:**
> *(Implicit — cụ thể hóa từ REQ-EXTRA-001; doc gốc chỉ ghi chung "Checkbox List")*

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · dòng 41-42` + `08_test-runs/vibe/VR-011-2026-07-13/vibe-log.md dòng 16` (3 nhóm dịch vụ bổ sung: Cảm biến khói Athena, Gói Ultra Fast SA, Gói V.VIP 1/V.VIP 2)

**Analyst Note:** Mỗi nhóm dịch vụ bổ sung (VD "Gói Ultra Fast SA" — ví dụ chính thức nêu trong doc) cho phép chọn TỐI ĐA 1 lựa chọn/nhóm — chọn lựa chọn khác trong cùng nhóm sẽ tự thay thế lựa chọn trước (radio behavior), khác thiết bị đi kèm (REQ-EXTRA-002, độc lập theo số lượng). → SC-EXTRA-004 (chọn 1) + SC-EXTRA-005 (đổi lựa chọn trong nhóm).

#### REQ-EXTRA-004 — Cộng dồn số tiền Extra vào tổng tiền cần thanh toán

**Source Quote:**
> "**Khi tích chọn Dịch vụ bổ sung**: Số tiền tương ứng của dịch vụ phụ trợ được cộng trực tiếp vào tổng tiền cần thanh toán."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · mục 2 "Quy tắc thay đổi giao diện/dữ liệu" · dòng 55`

**Analyst Note:** Khi user tích/chọn 1 Extra (thiết bị hoặc dịch vụ), số tiền tương ứng (đơn giá × số lượng nếu có) được cộng ngay vào "Cần thanh toán" (real-time recalculate, tương tự cơ chế đã có ở REQ-COMMON-011/INET-005 cho giá gói chính). → SC-EXTRA-004/006/007 (cộng/trừ/verify tổng).

#### REQ-EXTRA-005 — Bỏ chọn Extra → trừ lại tiền + baseline không chọn Extra

**Source Quote:**
> *(Suy ngược từ dòng 55 "cộng trực tiếp" — hàm ý đối xứng khi bỏ chọn; + §1 TỔNG QUAN dòng 8 "chọn kênh thanh toán" ngụ ý Extra là optional, không bắt buộc)*

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · dòng 41-42, 55`

**Analyst Note:** Extra là optional (không có dấu * bắt buộc như các field B1) → user có thể không chọn Extra nào, "Cần thanh toán" chỉ gồm giá gói chính + phí lắp đặt (theo Trả trước/Trả sau, REQ-INET-005 đã CARRIED). Bỏ chọn 1 Extra đã chọn trước đó → trừ lại đúng số tiền khỏi tổng. → SC-EXTRA-006 (trừ khi bỏ chọn) + SC-EXTRA-008 (baseline không chọn gì).

#### REQ-INET-008 — B3: Xác nhận hợp đồng điện tử + Đóng (NEW, bổ sung v1.4)

**Source Quote:**
> "#### 2. Hành động của người dùng (User Actions):
> * Bấm **Xác nhận hợp đồng điện tử** (nếu có nhu cầu ký kết trực tuyến).
> * Bấm **Đóng** để hoàn tất toàn bộ quy trình."

**Source Location:** `DOC-v1.4-09 §BƯỚC 3: HOÀN TẤT ĐƠN HÀNG · mục 2 "Hành động của người dùng" · dòng 68-70`

**Analyst Note:** Hành động này KHÔNG xuất hiện trong DOC-v1.0-01 (REQ-INET-007 chỉ mô tả 3 nhánh trạng thái, không có nút "Xác nhận hợp đồng điện tử"). Điều kiện kích hoạt "(nếu có nhu cầu ký kết trực tuyến)" mơ hồ — chưa rõ nút này luôn hiện hay chỉ hiện theo điều kiện nào (loại dịch vụ? PTTT? chính sách?), và cơ chế "ký kết trực tuyến" (redirect e-sign bên thứ 3? OTP?) chưa mô tả. → **C-INET-016** (non-blocking, P2/P3 — không chặn hoàn tất đơn hàng, nút "Đóng" vẫn luôn có để kết thúc luồng). → SC-INET-016 (hiện nút + hành vi bấm) + SC-INET-017 (nút Đóng — ít rủi ro, tái khẳng định "hoàn tất toàn bộ quy trình").

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| EXTRA | DOC-v1.4-09 | Thiết bị đi kèm (số lượng 1..max), Nhóm dịch vụ bổ sung (chọn 0-1/nhóm) | 2 (thiết bị theo số lượng / dịch vụ theo nhóm) | 1 (vượt max_quantity) | Có (max_quantity biên: 4 FPT Play Box, 3 AccessPointAC1200C — xem `test_data_catalog.md`) |
| INET (B3 ext.) | DOC-v1.4-09 | Nút "Xác nhận hợp đồng điện tử", nút "Đóng" | 1 | — | Không |

> Test data cho COMMON/INET(baseline)/CO/VOU: xem `v1.0/test_data_catalog.md` + `v1.3/checkout/test_data_catalog.md` + `v1.3/voucher/test_data_catalog.md` (CARRIED, không duplicate).

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-EXTRA-001 | REQ-EXTRA-001 | DOC-v1.4-09 dòng 41-42 vs VR-011 API/DOM | Doc ghi "Checkbox List" nhưng dữ liệu/DOM thật cho thấy cấu trúc phức tạp hơn: thiết bị có số lượng (stepper) + nhóm dịch vụ single-select (radiogroup) — control type chính xác là gì? | — | OPEN (non-blocking) | — | Cách viết Step/Expected cho SC-EXTRA-002..005 ở generate-tc (chờ BA/Dev xác nhận UI control thật khi Fix BUG-007) |
| C-INET-016 | REQ-INET-008 | DOC-v1.4-09 dòng 68-70 | "Xác nhận hợp đồng điện tử (nếu có nhu cầu ký kết trực tuyến)" — điều kiện hiện nút? Cơ chế ký kết trực tuyến (e-sign bên thứ 3? OTP?)? | — | OPEN (non-blocking) | — | SC-INET-016 (chi tiết Given/When) |
| C-VOU-012 | REQ-VOU (ghi tại `v1.3/voucher/MEMORY.md`) | DOC-v1.4-09 dòng 43-44 | Ô "Text Input + Button Áp dụng" nhập mã voucher trực tiếp — có phải cùng field với tab "Mã giảm giá" trong modal "Chọn ưu đãi" (REQ-VOU-016, DOC-v1.3-03) hay là 1 entry point khác/mới? | — | OPEN (non-blocking) | — | SC-VOU-041 (xem chi tiết đầy đủ tại `v1.3/voucher/MEMORY.md` §6) |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-EXTRA-001 — Control type UI của Extra (Checkbox vs quantity-stepper/radiogroup)

**Source Quote (ambiguous):**
> "**Dịch vụ/Thiết bị bổ sung** (`Checkbox List`): Tùy chọn đăng ký thêm các dịch vụ gia tăng (VD: *Gói Ultra Fast SA* tăng tốc chơi game)."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · dòng 41-42`

**Analyst Note:** Doc business-level chỉ nói "Checkbox List" (đơn giản hóa), nhưng bằng chứng kỹ thuật (VR-011 API response + DOM inspect) cho thấy 2 loại control khác nhau: quantity-stepper cho thiết bị đi kèm (1..max_quantity) và radiogroup single-select cho từng nhóm dịch vụ. Đề xuất: khi Dev fix BUG-007 và render lại UI, verify control type thật trước khi viết TC step chi tiết ("tích checkbox" vs "chọn radio" vs "click + / − quantity"). Non-blocking vì không ảnh hưởng khả năng viết SC ở mức business rule (đã viết theo cấu trúc thật quan sát được qua API/DOM).

#### C-INET-016 — Điều kiện + cơ chế "Xác nhận hợp đồng điện tử"

**Source Quote (ambiguous):**
> "Bấm **Xác nhận hợp đồng điện tử** (nếu có nhu cầu ký kết trực tuyến)."

**Source Location:** `DOC-v1.4-09 §BƯỚC 3 · mục 2 · dòng 69`

**Analyst Note:** Cụm "(nếu có nhu cầu ký kết trực tuyến)" gợi ý đây là hành động OPTIONAL/conditional nhưng không nêu rõ điều kiện hiển thị (luôn có nút, chỉ ẩn/hiện theo dịch vụ, hay theo lựa chọn khác của khách?) lẫn cơ chế xử lý khi bấm (mở modal ký? redirect OTP/e-sign bên thứ 3? tự động không cần thao tác thêm?). Non-blocking — không chặn khả năng hoàn tất đơn hàng (nút "Đóng" độc lập vẫn luôn kết thúc được luồng).

## 7. Automation Context (nếu có)
- **Framework:** Playwright + TypeScript (xem `10_source-code/MEMORY.md`) — page `CheckoutPage`/`ProductDetailPage` hiện có đã cover COMMON/CO/phần lớn INET (`inet.spec.ts`, 34 TC). EXTRA/e-contract/voucher-text-input CHƯA có automation.
- **POM path:** `10_source-code/src/pages/`
- **Naming convention:** Playwright `getByRole`/`getByLabel`/`getByText`. Extra dự kiến dùng `getByRole('radiogroup')`/quantity stepper theo C-EXTRA-001 (chờ xác nhận control thật khi BUG-007 fixed).

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_.../v1.4/internet-fullflow/requirement_traceability.md` | Ma trận truy vết (chỉ NEW; CARRIED tham chiếu file gốc) |
| Test Scenario Map | `02_.../v1.4/internet-fullflow/test_scenario_map.md` | Block Definitions 3 Bước (Screen) + NEW/MODIFIED detail + bảng CARRIED đầy đủ 101 SC |
| Test Data Catalog | `02_.../v1.4/internet-fullflow/test_data_catalog.md` | Dữ liệu test EXTRA + B3 e-contract |
| Risk Assessment | `02_.../v1.4/internet-fullflow/risk_assessment.md` | Rủi ro full-flow (BUG-007, tích hợp cross-module) |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.4-09 | 2026-07-24 (5, format fix round 2) | **119** (không đổi số lượng — chỉ fix format) | `03_test-cases/v1.4/fragments/TC-INET-FULLFLOW-v1.4.xlsx` (sheet `INET_FULLFLOW`, Mã CN `TC_08`) | High:68, Medium:43, Low:8 | standard | N/A | ✅ Đã fix thêm 2 lỗi format user phát hiện sau lượt fix trước (F1/F2/F3) |

> **Update 2026-07-24 (5) — user phát hiện thêm sau lượt fix (4):** (1) **B11/B15/B25/B29 (Req ID) hiện màu xanh lá** — do lượt fix (4) chỉ chuẩn hoá border/font, KHÔNG xử lý FILL còn sót lại từ vị trí Block-label gốc của template pristine (các row 11/15/21/25/29 trong template gốc là ví dụ "Block Thông tin filter"/"Table dữ liệu"/"Block Thông tin khách hàng"/"Block Thông tin lắp đặt" — unmerge chỉ gỡ merge, KHÔNG tự xoá fill màu xanh lá của ô neo B); tương tự A18 còn sót fill xanh dương (template gốc row18 = "Màn hình Tạo mới yêu cầu", 1 Screen label khác). (2) **Row 63+ mất border** — xác nhận lại đúng như user báo (khác lần verify trước đó tưởng đã sạch — có thể do thao tác mở file ở nơi khác giữa 2 lượt, hoặc sai sót verify trước). Đã fix triệt để bằng cách viết lại toàn bộ pass chuẩn hoá: xoá TRẮNG (no-fill) tường minh mọi ô ngay từ đầu trước khi build content, rồi chỉ tô lại đúng ô neo Screen/Block (không tô tràn ô khác trong vùng merge); border/font áp dụng lại bằng `Border`/`Font` instance mới cho từng ô (không dùng chung 1 object reference, phòng rủi ro serialize). Verify 3 lần độc lập liên tiếp (mỗi lần load lại file từ đĩa): 0 cell còn thiếu border/sai font/sai fill trên toàn bộ 42 cột × 119 dòng TC. Recalc LibreOffice sạch, Priority/Group/TC-ID không đổi.

> **Update 2026-07-23 (4) — `/review-tc --module INET_FULLFLOW` phát hiện 3 lỗi format nghiêm trọng ở phần 101 TC CARRIED (user "sai format quá nhiều"), đã fix ngay theo yêu cầu user "fix kỹ":**
> - **F1 (Critical, đã fix):** border (viền thin) biến mất ở 75/119 dòng (63%, từ Block Voucher trở đi) — do script build chỉ copy style trong vùng template gốc có style mẫu (~62 dòng đầu), phần content vượt quá rơi vào ô chưa từng style.
> - **F2 (Major, đã fix):** font không đồng nhất — 75/119 dòng dùng Calibri 11 (default) thay vì Arial 10 (chuẩn template), cùng nguyên nhân gốc F1.
> - **F3 (Major, đã fix):** 101/119 (85%) Test Title carry nguyên văn từ TC-MASTER v1.0/v1.3 (schema 16-cột cũ) không có prefix "Check " bắt buộc theo Guideline mục 3 hiện hành — đã thêm prefix + lowercase chữ cái đầu (trừ khi từ đầu là acronym như PTTT/QLCS/[BLOCKED] — giữ nguyên).
> - 3 INFO không cần sửa: grouped-numbering Expected (36 TC, style hợp lệ kế thừa từ bản đã duyệt 100/100, không phải gap thật) + 2 TC BLOCKED có Expected dạng placeholder (đúng thiết kế) + row height/column width thấp (đặc điểm sẵn có toàn dự án, kể cả sheet đã APPROVED `Test Cases`/`LDP_Camera`, không phải lỗi riêng module này).
> - Kỹ thuật: rebuild lại toàn bộ sheet từ template pristine (giữ đúng 119 TC + 16 label), thêm bước normalize border=thin + font=Arial10 cho toàn bộ 42 cột mọi dòng (7-141), thêm hàm `fix_title()` tự nhận diện acronym (all-caps ≥2 ký tự) để tránh viết sai hoa/thường khi thêm "Check ". Verify LibreOffice headless recalc: TC ID liên tục `TC_08.1`..`TC_08.119` không đổi, Priority/Group không đổi (68/43/8, 88/21/10), 0 lỗi công thức, 0 dòng còn thiếu border/sai font/sai title-prefix.

> **Update 2026-07-23 (3):** theo xác nhận của user, bổ sung 2 TC completeness (Step 3b) đã nêu ở lượt trước — "Check đầy đủ + đúng field hiển thị tại Địa chỉ lắp đặt (cả 2 loại Nhà riêng/Chung cư)" (TC_08.50, cuối Block "Địa chỉ lắp đặt", verify 6 field khi Nhà riêng / 9 field khi Chung cư) + "Check đầy đủ 7 phương thức thanh toán hiển thị tại Bước 2" (TC_08.126, giữa Block PTTT, verify COD + 6 Online). Cả 2 Group=UI/Priority=Medium. 117→**119 TC**, Medium 41→43, Group UI 19→21. Verify LibreOffice headless recalc: TC ID liên tục `TC_08.1`..`TC_08.119`, 0 lỗi công thức.

> **Update 2026-07-23 (2) — EXPAND theo yêu cầu user (rà soát bản 16 TC đầu, kết luận chưa "full" thật sự):** user chỉ ra bản 16 TC ban đầu (chỉ gồm phần mới + 4 E2E) thiếu (a) bước bắt đầu từ trang chi tiết sản phẩm, (b) checkpoint validate ở từng bước (đang rời ở TC-MASTER v1.0), (c) validate field-level tuy có nhưng không nằm trong sheet — và chọn hướng **"Đầy đủ (self-contained)"**: gộp toàn bộ 101 SC CARRIED (COMMON 29 + INET baseline 15 + CO 17 + VOU 40) + 16 TC mới (8 EXTRA + 1 VOU-041 + 1 completeness + 2 INET-ext + 4 E2E) vào CÙNG 1 sheet `INET_FULLFLOW`, copy NGUYÊN VĂN nội dung Steps/Expected thật từ TC-MASTER v1.0 (`COMMON`/`INET` sheet) + TC-MASTER v1.3 (`CO`/`VOU` sheet, gồm cả 2 TC-COMMON-018/020 bản MODIFIED mới nhất từ sheet `CO`) — không phải chỉ tham chiếu. Tổng **16→117 TC**. Cấu trúc: 1 Screen "Trang chi tiết sản phẩm" (TC_08.1 = SC-INET-001) mở đầu → Bước 1 (5 Block, 49 TC) → Bước 2 (4 Block, 57 TC) → Bước 3 (2 Block, 6 TC) → Screen "Full-flow End-to-End" (4 TC, đã bổ sung câu "Đã qua bước Truy cập trang chi tiết → Đăng ký ngay (xem TC_08.1)" vào Pre-condition mỗi TC để tự-đủ trong cùng sheet). Mọi TC carried gắn Remark `Carried từ v1.0`/`Carried từ v1.3` (101 TC) để phân biệt nguồn — **TC-MASTER v1.0/v1.3 gốc GIỮ NGUYÊN, không xoá**, sheet này là bản tổng hợp dùng riêng cho chạy full-flow (rủi ro drift 2 nơi khi 1 bên update sau này — cần lưu ý khi sync). Group mapping: enum cũ (Business Rule/Validation/Exception/Performance) → map về đúng 4 giá trị Excel hiện hành (Functional/UI/Integration) theo rule đã áp dụng nhất quán toàn dự án. Verify LibreOffice headless recalc: TC ID liên tục `TC_08.1`..`TC_08.117`, 0 lỗi công thức, Priority High:68/Medium:41/Low:8 khớp đúng dự toán, Group Functional:88/UI:19/Integration:10 (khớp thực tế data gốc, sai lệch nhẹ so với ước tính ban đầu 86/19/12 vì dựa trên Test Type ở tầng SC thay vì Group thật đã duyệt ở TC-MASTER — không phải lỗi). **2 gap phát hiện thêm khi rà soát kỹ (CHƯA áp dụng, chờ user xác nhận riêng):** Block "Địa chỉ lắp đặt" (~7 field) và "Phương thức thanh toán" (6 PTTT) có thể thiếu TC completeness riêng theo Step 3b (rule chỉ có từ 2026-07-22, sau khi COMMON/CO đã generate-tc) — nếu user đồng ý sẽ +2 TC → 119. **Bước tiếp theo:** hỏi user consolidate/sync vào TC-MASTER-v1.4, rồi `/review-tc --module INET_FULLFLOW`.
