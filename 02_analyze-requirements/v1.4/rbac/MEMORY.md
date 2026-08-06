# MEMORY — Analyze Requirements Output — v1.4 (module RBAC — Phân quyền tính năng)

> Tạo bởi: skill analyze-requirements (DELTA mode). **Tách từ `../MEMORY.md` (v1.4 root, CMS gộp 4 module LDP/TAG/USER/RBAC) — 2026-07-30**, theo yêu cầu user tách CMS thành folder module riêng, đối xứng `../phonggiaodich/`. Lịch sử phân tích đầy đủ theo mốc thời gian (2026-07-20 → 2026-07-27) trước khi tách: xem `../MEMORY.md` (giữ lại làm index CMS + Document Registry dùng chung + TC Generation Log của workbook chung `TC-MASTER-v1.4.xlsx`).

## 0. Version Context
- **Version:** v1.4
- **Subsystem:** CMS (Content Management System) — xem `../MEMORY.md` cho bối cảnh đầy đủ 4 module.

## 1. Project Overview
- **Dự án:** ecp — FPT Telecom. **Module RBAC (Phân quyền tính năng):** ma trận Xem/Sửa theo role, Double-Gate Validation (Frontend ẩn UI + Backend 403).
- **Môi trường:** STG — route/menu riêng cho CMS admin CHƯA xác nhận (xem `risk_assessment.md`).
- Bối cảnh đầy đủ subsystem CMS (4 module): xem `../MEMORY.md §1`.

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-01 | 00_input/v1.4/URD_CMS_v1.4.pdf | PRD (PDF, Microsoft Word gốc — 45 trang, mã hiệu nội bộ "PRD-CMS-01") | 2026-07-20 | Analyzed | LDP, TAG, USER, RBAC |
| DOC-v1.4-02 | 00_input/v1.4/URD_CMS_v1.4_update.docx | PRD (Word/Google-Docs export, cùng bản PRD-CMS-01, kèm 98 comment review Dev↔BA 2026-07-07..09) | 2026-07-20 (2) | **Verified — 0 delta nội dung** | LDP, TAG, USER, RBAC |
| DOC-v1.4-04 | `00_input/v1.4/FPT CMS Content Management/FPT CMS Content Management (1)/FPT CMS Admin.dc.html` (+ `design.md` + `CLAUDE.md` cùng thư mục) | Design prototype interactive đầy đủ (single-file HTML, React, 18 module/3 phân hệ) + tài liệu design system/UX rule đi kèm — nguồn của 5 ảnh DOC-v1.4-03 | 2026-07-22 (6) | Analyzed (chỉ phần liên quan LDP/TAG/USER/RBAC — user xác nhận KHÔNG mở rộng phân tích sang 14 module còn lại: Pages/Sections/Blocks/Menu/Banner/Popup/Tin tức-ngoài-Tag/FAQ + phân hệ Sản phẩm + Vai trò) | LDP, TAG, USER, RBAC |
| DOC-v1.4-14 | `00_input/v1.4/rbac/phanquyentinhnang.png` + `phanquyentinhnang_luu.png` (2 ảnh screenshot UI thật) | Ảnh chụp UI thật màn "Phân quyền tính năng" — ma trận đầy đủ (nhiều module hơn PRD) + toast "Đã lưu phân quyền" | 2026-07-30 (11) | Analyzed | RBAC |

> Diễn giải chi tiết từng DOC (đặc điểm, phát hiện, corroborate/conflict) — xem `../MEMORY.md §2` (bản gộp CMS, giữ nguyên làm lịch sử tham chiếu).

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| RBAC | DOC-v1.4-01 + DOC-v1.4-14 | 6 | 13 | 13 | 0 | — | 0 | 7 | 6 | 0 | High |

> **Update 2026-07-30 (11):** +DOC-v1.4-14 (2 ảnh UI thật) — SC count không đổi (không thêm/sửa SC theo quyết định user), chỉ ghi nhận 2 clarification: corroborate C-CMS-015 (vẫn OPEN) + phát hiện mới C-CMS-027 (OPEN, conflict REQ-RBAC-004 với ảnh mới) + RISK-CMS-23 mới trong `risk_assessment.md`.
> **✅ Update 2026-08-03 (3, sync drift phát hiện qua `/health-check` — bảng trên trước đó vẫn ghi 12 SC dù `test_scenario_map.md` đã có SC-RBAC-013 từ 2026-07-30):** `+SC-RBAC-013` (Field/dropdown-row completeness — ma trận đủ 4 hàng module, P2/UI) đã được thêm vào `test_scenario_map.md` khi review-tc finding M3 được fix (2026-07-31, xem `11_tc-review/review-report-v1.4-USER-RBAC.md`) nhưng bảng Module Summary này chưa từng được cập nhật theo — sửa lại đúng **13 SC** (12 NEW cũ + SC-RBAC-013), P2 5→**6**. TC_04.9 nay hết orphan, có SC gốc chính thức.

## 4. Scenario Index
> Xem `test_scenario_map.md` (cùng folder) cho danh sách đầy đủ Given/When/Then.

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-RBAC-001 — Workflow cấu hình ma trận phân quyền
**Source Quote:**
> "Quản trị viên thực hiện tích chọn hoặc bỏ tích các checkbox tương ứng... nhấn nút "Lưu phân quyền"... Quyền hạn mới sẽ áp dụng lập tức cho toàn bộ tài khoản thuộc vai trò đó."

**Source Location:** `DOC-v1.4-01 §III.4.a Bước 3-5, page 15`
**Analyst Note:** SC-RBAC-001.

#### REQ-RBAC-002 — BR01 Super Admin luôn full quyền, khóa cứng
**Source Quote:**
> "Vai trò Super Admin luôn có toàn quyền (Xem và Thay đổi) trên tất cả các module. Các checkbox quyền thuộc cột Super Admin được tích chọn sẵn và khóa cứng (disabled), không cho phép thay đổi."

**Source Location:** `DOC-v1.4-01 §III.4.b BR01, page 15`
**Analyst Note:** SC-RBAC-002.

#### REQ-RBAC-003 — BR02 Double-Gate Validation (FE + BE)
**Source Quote:**
> "Lớp 1 (Frontend): ... tự động ẩn menu sidebar... ẩn/vô hiệu hóa các nút bấm hành động... Lớp 2 (Backend API): Mọi API tương tác với dữ liệu... bắt buộc phải giải mã Token để kiểm tra đối chiếu quyền... Trả về mã lỗi 403 Forbidden nếu vi phạm."

**Source Location:** `DOC-v1.4-01 §III.4.b BR02, page 15-16`
**Analyst Note:** SC-RBAC-003/004/005. RISK-CMS-07 (security-critical).

#### REQ-RBAC-004 — BR03 Chỉ Super Admin sửa quyền "Quản lý hệ thống"

**✅ Corroboration (DOC-v1.4-02, comment [C64]/[C65], 2026-07-08):** Dev hỏi thẳng: *"Actor của màn RBAC = 'Super Admin, Admin' nhưng Pre-condition = chỉ Super Admin, và ma trận cho Admin ở 'Phân quyền tính năng' = N/N. → Admin có vào được màn RBAC không?"* — BA (Long Nguyen Hoang) trả lời: *"Dạ admin cũng sẽ được phân các quyền cho các menu khác trừ Quản lý hệ thống sẽ không hiển thị ạ."* Xác nhận này (từ chính BA, ghi lại trong file gốc, trước cả session review-tc) khớp 100% với câu trả lời user cung cấp qua chat 2026-07-20 khi sửa TC-RBAC-006 — 2 nguồn độc lập cùng kết luận: Admin CMS/Biên tập viên/Viewer đều KHÔNG thấy menu nhóm "Quản lý hệ thống" (ẩn hẳn), chỉ Super Admin thấy.
**Source Quote:**
> "Chỉ duy nhất Super Admin là được chỉnh sửa thông tin quyền ở phần "Quản lý hệ thống", còn lại các quyền khác sẽ disable đi không cho chỉnh sửa (bao gồm Admin CMS)"

**Source Location:** `DOC-v1.4-01 §III.4.b BR03, page 16`
**Analyst Note:** SC-RBAC-006 (3 role non-SuperAdmin đều bị ẩn — equivalence class, 1 SC hợp lệ) / SC-RBAC-007 (Super Admin thấy đầy đủ, nhánh kết quả đối lập tách riêng, 2026-07-21 — trước đây gộp cả 4 role + 2 kết quả đối lập vào 1 SC-RBAC-006, vi phạm 1-SC-1-objective).

**⚠️ CONFLICT mới OPEN (2026-07-30 (11), DOC-v1.4-14 `phanquyentinhnang.png`):** ảnh ma trận UI thật mới cho thấy cột **Admin CMS** có tick ĐỦ Xem+Sửa (2 checkbox xanh dương) cho cả 3 hàng nhóm "CÀI ĐẶT & HỆ THỐNG" (Quản lý Vai trò/Quản lý Người dùng/Phân quyền tính năng) — mâu thuẫn trực tiếp với BR03 đã chốt ("chỉ Super Admin được sửa Quản lý hệ thống... bao gồm Admin CMS" bị disable) và với 2 lần xác nhận độc lập trước đó (comment BA thật `[C64]/[C65]` DOC-v1.4-02 2026-07-08 + user confirm chat 2026-07-20). User xác nhận 2026-07-30: **GIỮ NGUYÊN REQ-RBAC-004/SC-RBAC-006/007/010/011/012 như cũ** (ưu tiên 2 xác nhận BA độc lập trước đó hơn 1 ảnh đơn lẻ mới) — chỉ ghi nhận mâu thuẫn mới, KHÔNG tự sửa REQ/SC. **✅ CLOSED (2026-08-06):** PM xác nhận qua chat "bỏ rồi, nên bỏ qua cái RBAC nha" — dừng theo dõi, không cần vibe-test STG riêng cho mâu thuẫn này nữa. REQ-RBAC-004/SC-RBAC-006/007/010/011/012 giữ nguyên vĩnh viễn. Xem `C-CMS-027` (CLOSED) trong §6.

#### REQ-RBAC-005 — Ma trận phân quyền mặc định tham chiếu
**Source Quote:**
> "Landing Page (LDP) | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Danh sách trang (Pages) | Y | Y | Y | Y | Y | Y | Y | N | Ngoài phạm vi 1.3" *(và 5 module khác tương tự "Ngoài phạm vi 1.3")*

**Source Location:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`
**Analyst Note:** SC-RBAC-008..011 (1 SC/hàng module — LDP/Quản lý Tin tức/Quản lý Người dùng/Phân quyền tính năng, 2026-07-21 — trước đây gộp cả 4 hàng vào 1 SC-RBAC-007, vi phạm 1-SC-1-objective). Chỉ 4/10 module trong bảng thuộc scope phân tích (đánh dấu "Thuộc phạm vi 1.3" ngay trong doc) → C-CMS-002. **+SC-RBAC-013 (2026-07-30, gap Field/dropdown-row completeness):** SC-RBAC-008..011 mỗi SC chỉ verify Y/N của 1 hàng riêng — chưa có SC nào verify bảng ma trận hiển thị ĐỦ cả 4 hàng đó (không thiếu/thừa). Phát hiện qua `review-tc` finding M3 (TC_04.9 orphan, không có SC gốc) — bổ sung SC-RBAC-013 để có traceability đầy đủ, cùng lớp SC-LDP-075.

**✅ Ghi nhận (2026-07-20 (3), DOC-v1.4-03 `phan quyen tinh nang.png`):** Ảnh UI thật (ma trận đầy đủ, nhiều module hơn PRD) cho thấy dòng "Landing Page (LDP)" cột Viewer cả Xem+Sửa đều UNCHECK — khác PRD ghi Xem=Y/Sửa=N. User xác nhận: **ảnh UI chỉ là 1 ví dụ minh họa**, không dùng làm giá trị chuẩn; điều cần test là **cơ chế chung** "cột Xem tick → role đó thấy menu, không tick → ẩn menu" (đã có SC-RBAC-003/004 test cơ chế này rồi). → **Giữ nguyên ma trận mặc định theo PRD làm chuẩn cho SC-RBAC-008..011, KHÔNG sửa theo ảnh.** Các module thêm nhìn thấy trong ảnh (Thông tin sản phẩm/Thông tin checkout/Quản lý Popup...) đều KHÔNG thuộc phạm vi phân tích v1.4 CMS (không phải 1 trong 4 chức năng LDP/TAG/USER/RBAC được đặc tả) — không tạo REQ/SC.

**✅ Ghi nhận thêm (2026-07-22 (6), design prototype `DOC-v1.4-04`, hàm `RBAC()` + `renderRbac()`):** Code thật của prototype **corroborate cùng kết luận trên, mạnh hơn** — hàm `renderRbac()` gán default checkbox theo regex cứng trong demo (VD role "Admin CMS" không có nhánh loại trừ riêng nào → mặc định Xem/Sửa=Y cho MỌI module kể cả "Quản lý Người dùng"/"Phân quyền tính năng", khác hẳn ma trận PRD Admin N/N cho 2 module này). Đây tiếp tục là bằng chứng prototype chỉ minh họa PATTERN UI (bố cục bảng, cách tick/khóa Super Admin, cách ẩn/hiện theo `view`/`edit` biến) — KHÔNG phải nguồn giá trị mặc định chuẩn (đúng nguyên tắc đã chốt ở C-CMS-013). **Không sửa SC-RBAC-008..011**, ma trận PRD vẫn là chuẩn.

**⚠️ Clarification mới OPEN (2026-07-22 (6), design prototype `DOC-v1.4-04`, hàm `RBAC()`):** PRD quote ở trên chỉ liệt kê **1 hàng "Quản lý Tin tức"** (không có hàng riêng cho TAG) trong 10 hàng ma trận — phân tích trước đây diễn giải ngầm định "Quản lý Tin tức" bao gồm luôn "Cấu hình Thông tin hay" (TAG). Nhưng code thật của prototype định nghĩa RBAC theo **5 nhóm, 15 module**, trong đó nhóm "BÀI VIẾT & NỘI DUNG" có **3 hàng tách riêng**: "Quản lý Tin tức", "Quản lý FAQ", **"Cấu hình Thông tin hay"** — và ngay trong logic demo, quyền Viewer của "Thông tin hay" bị loại trừ RIÊNG (regex `/Landing|Popup|checkout|Vai trò|Người dùng|Phân quyền|Thông tin hay/`, tách biệt khỏi "Quản lý Tin tức") — tức prototype coi đây là 2 permission target ĐỘC LẬP. Nếu đúng vậy ở hệ thống thật, **SC-RBAC-008..011 hiện tại (chỉ 4 hàng: LDP/Quản lý Tin tức/Quản lý Người dùng/Phân quyền tính năng) đang THIẾU 1 hàng ma trận cho chính module TAG** — 1 trong 4 module đang được phân tích đầy đủ. Do PRD text không có sẵn giá trị Y/N cụ thể cho hàng "Cấu hình Thông tin hay" riêng (chỉ có giá trị gộp cho "Quản lý Tin tức"), KHÔNG tự suy đoán số liệu → cần BA/QC xác nhận: (a) TAG có hàng ma trận riêng trong hệ thống thật không, và nếu có, (b) giá trị Y/N mặc định của hàng đó theo từng role. → `C-CMS-015` (OPEN, non-blocking). Sau khi có câu trả lời, bổ sung SC-RBAC mới (không sửa SC-RBAC-009 hiện tại, vì SC đó vẫn đúng cho riêng "Quản lý Tin tức").

**✅ Corroborate mạnh thêm (2026-07-30 (11), DOC-v1.4-14 `phanquyentinhnang.png`, ảnh UI thật — nguồn độc lập với code prototype):** ảnh ma trận thật xác nhận đúng y kết luận NEW-01 — nhóm "BÀI VIẾT & NỘI DUNG" có 3 hàng riêng biệt "Quản lý Tin tức"/"Quản lý FAQ"/"**Cấu hình Thông tin hay**", và giá trị Viewer của hàng "Cấu hình Thông tin hay" **bị loại trừ HOÀN TOÀN** (cả Xem+Sửa đều uncheck) — khác "Quản lý Tin tức"/"Quản lý FAQ" (Viewer vẫn có Xem). Đây là **2 nguồn độc lập** (code + ảnh UI thật) cùng khớp 1 kết luận — độ tin cậy cao hơn hẳn 1 nguồn đơn lẻ. **Theo quyết định user 2026-07-30: vẫn giữ OPEN, CHƯA bổ sung SC-RBAC mới** (chờ BA xác nhận chính thức giá trị Y/N chuẩn cho toàn bộ 4 role ở hàng này, không chỉ riêng Viewer) — `C-CMS-015` cập nhật ghi nhận thêm bằng chứng nhưng KHÔNG đổi status.

#### REQ-RBAC-006 — Admin CMS ẩn nhóm "Phân quyền tính năng"
**Source Quote:**
> "Admin có thể phân quyền cho các menu khác (trừ phần Quyền lý hệ thống) thì không hiển thị"

**Source Location:** `DOC-v1.4-01 §III.4 Pre-condition, page 14`
**Analyst Note:** SC-RBAC-012. "Quyền lý hệ thống" = typo "Quản lý hệ thống".

Long quote (>500 chars): không phát sinh sidecar file — tất cả quote trong file này đã được rút gọn/cắt bằng "..." theo rule EC1 quoting-guide, full text tham chiếu `test_scenario_map.md` khi cần.


## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| RBAC | DOC-v1.4-01 | Checkbox Xem/Sửa × 4 role × 10 module | ma trận mặc định 4 module trong scope | Super Admin cố bỏ tick, role khác cố sửa nhóm hệ thống | Không |

> Chi tiết đầy đủ: xem `test_data_catalog.md` (cùng folder).

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-CMS-002 | REQ-RBAC-005 | §III.4.c | 6/10 module RBAC đánh dấu "Ngoài phạm vi 1.3", không có đặc tả chức năng | User xác nhận: 6 module (Pages/Sections/Blocks/Menu/Banner/FAQ) đã được phát triển ở version trước (không phải v1.4), QC không join test — đúng như đánh dấu "Ngoài phạm vi 1.3" trong doc | RESOLVED | 2026-07-20 | Scope phân tích v1.4 CMS giữ nguyên 4 module (LDP/TAG/USER/RBAC) — không mở rộng thêm REQ/SC. SC-RBAC-008..011 giữ nguyên (chỉ verify 4 hàng "Thuộc phạm vi 1.3", ID cập nhật sau tách 2026-07-21) |
| C-CMS-013 | REQ-RBAC-005 | Ảnh UI `phan quyen tinh nang.png` | Ma trận UI thật cho Viewer×LDP cả Xem+Sửa đều uncheck, khác PRD ghi Xem=Y/Sửa=N | User xác nhận: **ảnh chỉ là ví dụ minh họa**, cơ chế cần test là "Xem tick→thấy menu, không tick→ẩn menu" (đã có SC-RBAC-003/004); giữ ma trận PRD làm chuẩn | RESOLVED | 2026-07-20 (3) | Không sửa SC-RBAC-008..011 (trước đây SC-RBAC-007); ma trận PRD vẫn là nguồn chuẩn |
| C-CMS-015 | REQ-RBAC-005 | Design prototype `DOC-v1.4-04`, hàm `RBAC()`; corroborate 2026-07-30 (11) bởi ảnh UI thật `DOC-v1.4-14` | PRD ma trận chỉ có 1 hàng "Quản lý Tin tức" (không có hàng riêng cho TAG), nhưng code thật định nghĩa 15 module/5 nhóm với "Cấu hình Thông tin hay" là hàng RIÊNG (tách khỏi "Quản lý Tin tức", có quyền Viewer bị loại trừ độc lập trong demo logic) — **2026-07-30: ảnh UI thật mới (`phanquyentinhnang.png`) xác nhận cùng kết luận độc lập** (Viewer bị loại trừ hoàn toàn ở hàng này) | Chưa có câu trả lời chính thức từ BA — 2 nguồn độc lập (code + ảnh UI thật) đã khớp nhau, nhưng user quyết định 2026-07-30 vẫn giữ OPEN, chưa tự thêm SC | OPEN (non-blocking) | — | KHÔNG sửa SC-RBAC-009 (vẫn đúng cho "Quản lý Tin tức"). Nếu BA xác nhận có hàng riêng → cần thêm 1 SC-RBAC mới (giá trị chờ xác nhận, không tự suy đoán) |
| C-CMS-027 | REQ-RBAC-004 | Ảnh UI thật `DOC-v1.4-14 phanquyentinhnang.png` | Ảnh ma trận mới cho thấy Admin CMS có tick ĐỦ Xem+Sửa cho cả 3 hàng nhóm "CÀI ĐẶT & HỆ THỐNG" (Quản lý Vai trò/Người dùng/Phân quyền tính năng) — mâu thuẫn trực tiếp với REQ-RBAC-004/BR03 đã chốt 2 lần độc lập trước đó (BA comment `[C64]/[C65]` DOC-v1.4-02 + user confirm chat 2026-07-20: Admin CMS phải bị disable/ẩn hoàn toàn nhóm này) | User quyết định 2026-07-30: **giữ nguyên REQ-RBAC-004/SC-RBAC-006/007/010/011/012 như cũ** — 2 xác nhận BA độc lập trước đó đáng tin hơn 1 ảnh đơn lẻ mới; chỉ ghi nhận mâu thuẫn, KHÔNG tự sửa | ✅ CLOSED — Won't investigate further (2026-08-06, PM confirm qua chat) | 2026-07-30 (11) → 2026-08-06 (CLOSED) | Không sửa REQ-RBAC-004/SC-RBAC-006/007/010/011/012/TC tương ứng. Nếu BA xác nhận lại theo hướng ảnh mới (Admin CMS ĐƯỢC sửa nhóm hệ thống) ở 1 phiên sau → cần `/analyze-requirements --update` sửa REQ-RBAC-004 + regenerate SC-RBAC-006/007/010/011/012. **Bổ sung 2026-08-06 (module LDP, DOC-v1.4-18, PRD text — nguồn ĐỘC LẬP THỨ 3, khác loại với ảnh UI):** bảng "Ma trận phân quyền mặc định tham chiếu" trong PRD (không đổi so với baseline DOC-v1.4-02, 0 delta ở phần này) vẫn ghi rõ Admin = **N/N** (Xem=N, Sửa=N) cho cả 2 hàng "Quản lý Người dùng" và "Phân quyền tính năng" — khớp đúng REQ-RBAC-004/BR03 đã chốt, KHÔNG khớp ảnh `DOC-v1.4-14`. Đây là bằng chứng TEXT chính thức (PRD, không phải ảnh/screenshot) ủng hộ giữ nguyên REQ-RBAC-004 — củng cố thêm quyết định 2026-07-30, nhưng vẫn CHƯA đủ để tự đóng C-CMS-027 (ảnh UI thật vẫn có thể phản ánh đúng hành vi triển khai thực tế khác PRD) — cần vibe-test STG thật bằng account Admin CMS để phân giải dứt điểm như đã ghi ở trên. |

### 6.1. Clarification Source Detail
> Xem `requirement_traceability.md §3` (cùng folder).

## 7. Automation Context
- **Framework:** Playwright + TypeScript (xem `10_source-code/`) — CMS là admin subsystem mới, chưa có Page Object nào cho LDP/TAG/USER/RBAC.
- **POM path:** `10_source-code/src/pages/` (cần tạo mới khi implement-automation, sau khi xác nhận URL/route CMS admin trên STG — RISK-CMS-12).
- **Naming convention:** Playwright `getByRole`/`getByLabel`/placeholder theo convention hiện có của project.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.4/rbac/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_analyze-requirements/v1.4/rbac/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_analyze-requirements/v1.4/rbac/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_analyze-requirements/v1.4/rbac/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
> TC được sinh vào **1 workbook chung** `03_test-cases/v1.4/ISC_ecp_v1.4_TC_v1_R1.xlsx` (alias `TC-MASTER-v1.4.xlsx`, `TC-MASTER-LATEST.xlsx`), nhiều sheet theo module — **không tách theo folder module**. Lịch sử generate/review/fix đầy đủ (tất cả module, vì cùng 1 file): xem `../MEMORY.md §9` + `03_test-cases/v1.4/CHANGELOG.md`.

## 10. ID Renumber Log (2026-07-21 — 1-SC-1-Objective split)
**Lý do:** phát hiện 14 SC (và TC tương ứng, standard mode 1-1 mapping) gộp nhiều field/target độc lập vào 1 dòng, vi phạm nguyên tắc "1 SC/TC = 1 Objective" — mỗi field/target có validate/escape/kết quả độc lập, có thể pass/fail riêng biệt nhưng bị gộp chung 1 kết quả tổng. Ví dụ điển hình: SC-LDP-061 (cũ) "Nhập chuỗi 10.000 ký tự vào field Tên chiến dịch/Mục tiêu trang/URL Slug level 3" gộp 3 field khác nhau vào 3 step của 1 SC — nay tách thành SC-LDP-069/070/071, mỗi SC 1 field. Đã tách 14 SC → 34 SC, renumber tuần tự toàn bộ ID phía sau trong LDP/USER/RBAC. TAG không đổi (không có vi phạm).

**Nguyên tắc tách áp dụng:** tách khi các field/target là **độc lập** (implementation/validate/escape riêng, pass/fail không phụ thuộc nhau — vd nhiều field text khác nhau, nhiều trạng thái dữ liệu khác nhau, nhiều lớp bảo vệ FE/BE khác nhau). KHÔNG tách khi cùng 1 cơ chế/đối tượng test theo nhiều input chỉ để chứng minh 1 tính chất chung (vd SC-LDP-011 real-time sync 1 mockup phản ứng nhiều field nguồn — giữ nguyên vì đó là 1 cơ chế kỹ thuật duy nhất; SC-LDP-034..037 4 Case thời gian hiệu lực — giữ nguyên theo case vì mỗi case là 1 tổ hợp input duy nhất trên cùng 1 LDP, không phải nhiều target độc lập; SC-RBAC-006 3 role non-SuperAdmin — giữ gộp vì cùng 1 assertion "ẩn hẳn", đúng equivalence class).

### RBAC (8 SC → 12 SC, +4)
| ID cũ | ID mới | Ghi chú |
|-------|--------|---------|
| SC-RBAC-001..005 | SC-RBAC-001..005 | Không đổi |
| SC-RBAC-006 | SC-RBAC-006, SC-RBAC-007 | Tách: 3 role non-SA (ẩn, equivalence class giữ gộp) / Super Admin (thấy đầy đủ) |
| SC-RBAC-007 | SC-RBAC-008, 009, 010, 011 | Tách: 1 SC/hàng module (LDP / Tin tức / Người dùng / Phân quyền) |
| SC-RBAC-008 | SC-RBAC-012 | Dịch +4 |


## 11. Block/Screen Consolidation Log (2026-07-22 — rule gộp Block cập nhật)
**Bối cảnh:** User nhận xét TC-MASTER v1.4 (4 sheet LDP/TAG/USER/RBAC) có quá nhiều Block/Screen chỉ
có 1 Scenario/TC → nhìn rối. Đã sửa rule gộp Block trong `analyze-requirements/references/init.md` +
`assets/scenario-map-template.md` §Xác định Screen/Block (3 tiêu chí: field/cột liên quan chặt · nút/
action gần nhau · chức năng tương tự cùng chủ đề, vd Bảo mật/Phân quyền), sau đó chạy
`/analyze-requirements --update` áp dụng rule mới cho v1.4 (version duy nhất đã có Block Definitions
retrofit tại thời điểm này — v1.0/v1.3 chưa retrofit, không thuộc scope lần update này).

**3 merge đã áp dụng** (chỉ sửa cột Screen/Block + cấu trúc Block Definitions trong
`test_scenario_map.md` — KHÔNG đổi SC/REQ/Given/When/Then/Priority/Lifecycle nào):

| # | Trước | Sau | Tiêu chí | Lý do |
|---|-------|-----|----------|-------|
| 3 | RBAC Screen "CMS Sidebar & Actions (theo module đích)" (5 SC: 003/004/006/007/012) + Screen "API Backend (Lớp 2 — Double-Gate)" (1 SC: 005) — 2 Screen riêng | 1 Screen "Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend)", 2 Block con (Lớp 1/Lớp 2) | Tiêu chí 3 | Source Detail sẵn có (SC-RBAC-003/004/005) đã tự gọi đây là "2 lớp bảo vệ độc lập" — cùng REQ-RBAC-003, cùng pattern merge #2 |
