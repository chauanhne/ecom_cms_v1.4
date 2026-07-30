# MEMORY — Analyze Requirements Output — v1.4 (module USER — Quản lý Người dùng)

> Tạo bởi: skill analyze-requirements (DELTA mode). **Tách từ `../MEMORY.md` (v1.4 root, CMS gộp 4 module LDP/TAG/USER/RBAC) — 2026-07-30**, theo yêu cầu user tách CMS thành folder module riêng, đối xứng `../phonggiaodich/`. Lịch sử phân tích đầy đủ theo mốc thời gian (2026-07-20 → 2026-07-27) trước khi tách: xem `../MEMORY.md` (giữ lại làm index CMS + Document Registry dùng chung + TC Generation Log của workbook chung `TC-MASTER-v1.4.xlsx`).

## 0. Version Context
- **Version:** v1.4
- **Subsystem:** CMS (Content Management System) — xem `../MEMORY.md` cho bối cảnh đầy đủ 4 module.

## 1. Project Overview
- **Dự án:** ecp — FPT Telecom. **Module USER (Quản lý Người dùng CMS):** CRUD tài khoản, 4 role (SuperAdmin/Admin CMS/Biên tập viên/Viewer), unique email, revoke session khi khóa, default password.
- **Môi trường:** STG — route/menu riêng cho CMS admin CHƯA xác nhận (xem `risk_assessment.md`).
- Bối cảnh đầy đủ subsystem CMS (4 module): xem `../MEMORY.md §1`.

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-01 | 00_input/v1.4/URD_CMS_v1.4.pdf | PRD (PDF, Microsoft Word gốc — 45 trang, mã hiệu nội bộ "PRD-CMS-01") | 2026-07-20 | Analyzed | LDP, TAG, USER, RBAC |
| DOC-v1.4-02 | 00_input/v1.4/URD_CMS_v1.4_update.docx | PRD (Word/Google-Docs export, cùng bản PRD-CMS-01, kèm 98 comment review Dev↔BA 2026-07-07..09) | 2026-07-20 (2) | **Verified — 0 delta nội dung** | LDP, TAG, USER, RBAC |
| DOC-v1.4-03 | 00_input/v1.4/`danh sach LDP.png` + `ds nguoi dung.png` + `then nguoi dung.png` + `chinh sua ng dung.png` + `phan quyen tinh nang.png` | 5 ảnh chụp UI thật (prototype HTML "FPT CMS Content Management") | 2026-07-20 (3) | Analyzed | LDP, USER, RBAC |
| DOC-v1.4-04 | `00_input/v1.4/FPT CMS Content Management/FPT CMS Content Management (1)/FPT CMS Admin.dc.html` (+ `design.md` + `CLAUDE.md` cùng thư mục) | Design prototype interactive đầy đủ (single-file HTML, React, 18 module/3 phân hệ) + tài liệu design system/UX rule đi kèm — nguồn của 5 ảnh DOC-v1.4-03 | 2026-07-22 (6) | Analyzed (chỉ phần liên quan LDP/TAG/USER/RBAC — user xác nhận KHÔNG mở rộng phân tích sang 14 module còn lại: Pages/Sections/Blocks/Menu/Banner/Popup/Tin tức-ngoài-Tag/FAQ + phân hệ Sản phẩm + Vai trò) | LDP, TAG, USER, RBAC |
| DOC-v1.4-13 | `00_input/v1.4/User/nguoidung.png` .. `nguoidung8.png` (8 ảnh screenshot UI thật) | Ảnh chụp UI thật màn "Quản lý Người dùng" — Danh sách (empty state search, dropdown Vai trò, toast Khóa/Mở khóa), trang Sửa (full-page, breadcrumb "← Quay lại"), trang Thêm mới (full-page) | 2026-07-30 (11) | Analyzed | USER |

> Diễn giải chi tiết từng DOC (đặc điểm, phát hiện, corroborate/conflict) — xem `../MEMORY.md §2` (bản gộp CMS, giữ nguyên làm lịch sử tham chiếu).

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| USER | DOC-v1.4-01 + DOC-v1.4-03 + DOC-v1.4-13 | 12 | 23 | 19 | 4 | — | 0 | 11 | 7 | 5 | High |

> **Update 2026-07-30 (11):** +DOC-v1.4-13 (8 ảnh UI thật) → resolve CONFLICT-01 (Modal→Inline Full-Page Editor, SC-USER-004/006 MODIFIED) + BA confirm rule maxlength textbox=255/editor=1000 (SC-USER-021 MODIFIED + SC-USER-023 NEW, Email maxlength). Xem chi tiết §4.1 REQ-USER-002/012 + Clarifications §6 (C-CMS-025/026).

## 4. Scenario Index
> Xem `test_scenario_map.md` (cùng folder) cho danh sách đầy đủ Given/When/Then.

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-USER-001 — Workflow xem danh sách + tìm kiếm/lọc
**Source Quote:**
> "Hệ thống hiển thị bảng danh sách các tài khoản người dùng vận hành bao gồm các trường:Tên, Email, Vai trò, Trạng thái hoạt động, Thời điểm đăng nhập gần nhất. Người dùng có thể tìm kiếm nhanh người dùng theo Tên/Email/hoặc lọc danh sách theo Vai trò, Trạng thái."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 2-3, page 13`
**Analyst Note:** SC-USER-001/002/003 (002 search + 003 filter Vai trò tách riêng, 2026-07-21 — trước đây gộp 1 SC-USER-002, vi phạm 1-SC-1-objective).

**✅ SC-USER-003 MODIFIED (2026-07-20 (3), DOC-v1.4-03 `ds nguoi dung.png` + user confirm chat):** Ảnh UI thật chỉ có **1 filter dropdown "Tất cả vai trò"** (options = "Tất cả vai trò" + từng vai trò đang tồn tại trên hệ thống, load động) — KHÔNG có filter Trạng thái riêng như PRD text "lọc danh sách theo Vai trò, Trạng thái" ngụ ý. User xác nhận: PRD text thừa, chỉ có filter Vai trò. Sửa SC-USER-003 bỏ nhánh filter Trạng thái. Search box UI ghi thêm "SĐT" nhưng user xác nhận đây là **UI dư/mockup artifact** (form Thêm/Sửa không có field SĐT nào) — không test SĐT.
**✅ Ghi nhận thêm (không tạo SC):** Role "Người duyệt" xuất hiện trong ảnh danh sách User (tài khoản Lê Hoàng Nam) — user xác nhận cũng là **UI dư**, không phải role thứ 5 thật; giữ nguyên đúng 4 role theo BR04 (REQ-USER-008), không sửa. "KÊNH: FPT Telecom" selector (mọi màn) — user xác nhận **bỏ, version hiện tại chỉ 1 kênh**, không test đa kênh.

#### REQ-USER-002 — Workflow sửa tài khoản (modal)
**Source Quote:**
> "click nút "✏ Sửa"... Hệ thống hiển thị Modal "Chỉnh sửa Profile & Tài khoản"... nhấn "Lưu". Hệ thống kiểm tra hợp lệ thông tin (Validate), thực hiện lưu vào database, cập nhật danh sách và hiển thị Toast thông báo thành công."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 4-5, page 13`
**Analyst Note:** SC-USER-004.

**✅ CONFLICT-01 RESOLVED (2026-07-30 (11), DOC-v1.4-13 + user xác nhận):** đã OPEN từ sweep 2026-07-22 (5), corroborate qua verify code 2026-07-22 (6)/(8) — chữ "Modal" trong PRD mâu thuẫn với rule CRUD toàn cục của design prototype (`CLAUDE.md`: "Never use Drawer/Modal for Editing... Always use Inline Full-Page Editor") + code thật (`renderUserEditor()` Inline Editor; hàm `userForm()` kiểu Modal là dead code). Ảnh UI thật mới `nguoidung5.png` (Sửa)/`nguoidung7.png` (Thêm) xác nhận dứt điểm: cả 2 màn đều là **full-page, có breadcrumb "← Quay lại | Chỉnh sửa: [Tên] Profile & Tài khoản"**, KHÔNG có overlay/dialog nào — đúng pattern Inline Full-Page Editor, khớp 100% với design prototype. User xác nhận 2026-07-30: **đổi REQ-USER-002/004 + Screen sang Inline Full-Page Editor** (không còn gọi "Modal"). → Screen "Modal Thêm/Sửa Người dùng" đổi tên thành "Sửa/Thêm Người dùng (Inline Full-Page Editor)"; SC-USER-004/006 (Given/When) sửa lại wording "modal" → "trang" (xem `test_scenario_map.md`). SC-USER-007/008/015/016/017/018/019/021/022/023 không đổi nội dung nghiệp vụ, chỉ đổi tên Screen tham chiếu. **⚠️ Downstream: cần `/generate-tc --version v1.4 --module USER --regenerate`** (23 TC hiện có ở review 99/100 nay STALE phần Screen/wording liên quan Modal) rồi `/review-tc --recheck --module USER`. Xem `C-CMS-025` trong §6.

#### REQ-USER-003 — Workflow khóa/mở khóa nhanh
**Source Quote:**
> "click trực tiếp vào nút biểu tượng ổ khóa... ở cột cuối dòng dữ liệu. Trạng thái tài khoản sẽ được đảo ngược lập tức và cập nhật lại giao diện bảng."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 6, page 13`
**Analyst Note:** SC-USER-005.

#### REQ-USER-004 — Workflow thêm tài khoản mới
**Source Quote:**
> "click "+ Thêm người dùng mới"... nhập thông tin đăng ký bắt buộc và gán quyền ban đầu, sau đó click "Lưu"."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 7, page 13`
**Analyst Note:** SC-USER-006.

#### REQ-USER-005 — BR01 Unique Email
**Source Quote:**
> "Địa chỉ email của người dùng phải là duy nhất trên toàn bộ hệ thống (Unique constraint), không được trùng lặp."

**Source Location:** `DOC-v1.4-01 §III.3.b BR01, page 13`
**Analyst Note:** SC-USER-007/008 (007 Tạo mới/008 Sửa tách riêng theo 2 code path, 2026-07-21 — trước đây gộp 1 SC-USER-006, vi phạm 1-SC-1-objective).

#### REQ-USER-006 — BR02 Logic tạm khóa (revoke session ngay)
**Source Quote:**
> "Khi tài khoản ở trạng thái "Tạm khóa" (locked), người dùng sở hữu tài khoản này sẽ lập tức không thể đăng nhập vào CMS. Nếu họ đang trong một phiên đăng nhập (session), phiên làm việc đó sẽ bị hệ thống thu hồi (revoke token) lập tức và đẩy ra trang đăng nhập ở lần tương tác tiếp theo."

**Source Location:** `DOC-v1.4-01 §III.3.b BR02, page 13`
**Analyst Note:** SC-USER-009/010. Control bảo mật quan trọng — RISK-CMS-05.

#### REQ-USER-007 — BR03 Giới hạn quyền thao tác (chỉ Super Admin, không sửa Super Admin)
**Source Quote:**
> "Chỉ Super Admin mới có quyền gán hoặc thay đổi người dùng: Admin, Biên tập viên, và Viewer. => Không được phép sửa đổi/khóa tài khoản của Super Admin."

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`
**Analyst Note:** SC-USER-011..014 (011 FE gate/012 BE gate — tách theo Double-Gate Validation, đồng nhất pattern RBAC; 013 nút Sửa/014 icon khóa — tách theo 2 hành động UI độc lập. 2026-07-21, trước đây gộp 2 SC-USER-009/010, vi phạm 1-SC-1-objective).

#### REQ-USER-008 — BR04 4 role cơ bản
**Source Quote:**
> "Có 4 role cơ bản: • SuperAdmin: full quyền • Admin CMS: cho phép xem, thay đổi nội dung (trừ Quản lý hệ thống) • Biên tập viên: cho phép xem, thay đổi nội dung theo bảng phân quyền • Viewer: chỉ được xem"

**Source Location:** `DOC-v1.4-01 §III.3.b BR04, page 13`
**Analyst Note:** SC-USER-015.

#### REQ-USER-009 — BR05 Default password 123456
**Source Quote:**
> "Superadmin tạo tài khoản người dùng, mặc định mật khẩu sẽ là 123456 - Người dùng có nhu cầu đổi mật khẩu sẽ vào phần profile thông tin cá nhân để đổi"

**Source Location:** `DOC-v1.4-01 §III.3.b BR05, page 14`
**Analyst Note:** SC-USER-016.

#### REQ-USER-010 — Field validation User Modal (Họ tên/Email/Vai trò/Trạng thái)
**Source Quote:**
> "3 | Vai trò | Y | Select | Vai trò hệ thống: SuperAdmin (không hiển thị), Admin CMS, Biên tập viên, Viewer"

**Source Location:** `DOC-v1.4-01 §III.3.c STT1-4, page 14`
**Analyst Note:** SC-USER-017 (dropdown ẩn SuperAdmin) / SC-USER-018/019 (Họ tên/Email required tách riêng, 2026-07-21 — trước đây gộp 1 SC-USER-014, vi phạm 1-SC-1-objective).

#### REQ-USER-011 — Phân trang danh sách người dùng (NEW 2026-07-20 (3))
**Source Quote:** (ảnh UI, không phải PRD text)
> `ds nguoi dung.png`: footer "Hiển thị 1–4 / 4 người dùng" + dropdown "10 / trang" + prev/next.

**Source Location:** `DOC-v1.4-03 ds nguoi dung.png`
**Analyst Note:** PRD text không nhắc phân trang cho màn Người dùng. SC-USER-020.

#### REQ-USER-012 — Giới hạn ký tự + An toàn XSS cho Họ và tên (NEW 2026-07-20 (4))
**Source Quote:** không có trong PRD — gap chủ động phát hiện.
> (không áp dụng — bảng field User Modal §III.3.c chỉ ghi "Text", không nói giới hạn ký tự hay cơ chế escape)

**Source Location:** `Nguyên tắc QA chung + tiền lệ BUG-001/BUG-006 (05_bug-reports/). User yêu cầu bổ sung 2026-07-20 (4).`
**Analyst Note:** Họ và tên hiển thị lại trong danh sách User (admin xem) — nếu không escape, 1 admin có thể chèn script ảnh hưởng admin khác xem trang (stored XSS nội bộ), rủi ro thấp hơn LDP (không customer-facing) nhưng vẫn cần test baseline. SC-USER-021 (maxlength, nay có số cụ thể) · SC-USER-022 (nhập payload XSS → escape đúng khi hiển thị lại trong danh sách) · SC-USER-023 (maxlength Email, NEW).

**✅ RESOLVED — BA confirm rule maxlength toàn cục (2026-07-30 (11), qua chat trực tiếp, áp dụng module USER/RBAC):** "các trường là textbox không có mô tả [riêng về độ dài] thì maxlength = 255; field kiểu editor (rich-text) thì maxlength = 1000." Áp dụng cho USER: **Họ và tên = maxlength 255** (textbox, PRD chỉ ghi "Text", không có mô tả riêng) → SC-USER-021 sửa Then từ "không giới hạn công bố — không crash" thành số cụ thể 255. **Email = maxlength 255** (cùng loại textbox, PRD cũng chỉ ghi "Text", không có mô tả độ dài riêng ngoài rule unique/format) → **+SC-USER-023 (NEW)**. USER/RBAC không có field kiểu editor/rich-text nào (rule 1000 không có target áp dụng ở 2 module này — ghi nhận để dùng khi cần, vd LDP có nhiều field editor, xem `C-CMS-026`). Xem Clarifications §6.

Long quote (>500 chars): không phát sinh sidecar file — tất cả quote trong file này đã được rút gọn/cắt bằng "..." theo rule EC1 quoting-guide, full text tham chiếu `test_scenario_map.md` khi cần.


## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| USER | DOC-v1.4-01 + DOC-v1.4-03 + DOC-v1.4-13 | Họ tên, Email, Vai trò, Trạng thái, Mật khẩu, **danh sách (filter Vai trò động, phân trang)**, **maxlength/XSS Họ và tên + Email** | 4 role; default password | email trùng, field required trống, **payload XSS, maxlength 256 (chặn)** | Có — **255 ký tự** (maxlength, BA confirm 2026-07-30 — C-CMS-026) |

> Chi tiết đầy đủ: xem `test_data_catalog.md` (cùng folder).

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-CMS-010 | REQ-USER-001 | Ảnh UI `ds nguoi dung.png` | Ô search User có "SĐT" nhưng form Thêm/Sửa không có field SĐT nào | User xác nhận: **UI bị dư** (mockup thừa), SĐT không phải field thật | RESOLVED | 2026-07-20 (3) | Không test SĐT trong SC-USER-002 |
| C-CMS-011 | REQ-USER-001 | Ảnh UI `ds nguoi dung.png` | PRD nói filter "Vai trò, Trạng thái" nhưng ảnh chỉ có 1 dropdown "Tất cả vai trò" | User xác nhận: đúng, **chỉ có filter Vai trò** (options = "Tất cả vai trò" + từng vai trò đang tồn tại trên hệ thống, load động); PRD text thừa nhánh Trạng thái | RESOLVED | 2026-07-20 (3) | SC-USER-003 MODIFIED (ID cập nhật sau tách 2026-07-21, trước đây SC-USER-002) — bỏ nhánh filter Trạng thái |
| C-CMS-012 | REQ-USER-008 | Ảnh UI `ds nguoi dung.png` + `nguoidung2.png` (DOC-v1.4-13) | Role "Người duyệt" xuất hiện trên UI thật — role thứ 5 ngoài "4 role cơ bản" (BR04)? | User xác nhận: **UI bị dư**, không phải role thật — giữ nguyên đúng 4 role. **Corroborate 2026-07-30 (11):** role này vẫn xuất hiện nhất quán trong ảnh mới (dropdown filter `nguoidung2.png` + data mẫu Lê Hoàng Nam) — user xác nhận lại KHÔNG đổi kết luận, vẫn coi là UI/data dư | RESOLVED | 2026-07-20 (3), corroborate 2026-07-30 (11) | Không sửa REQ-USER-008/SC-USER-015 (trước đây SC-USER-011), không tạo SC cho "Người duyệt" |
| C-CMS-014 | REQ-LDP-030, REQ-USER-012 | Gap chủ động, không PRD | PRD im lặng về giới hạn ký tự (maxlength) cho hầu hết field text tự do (Tên chiến dịch, Mục tiêu trang, URL Slug level 3, Họ và tên...) — chỉ Meta Title/Description có số cụ thể | User yêu cầu bổ sung test dù PRD không mô tả, vì "kiểu dữ liệu sẽ có giới hạn cụ thể, nhập quá dài lưu không được/báo lỗi code/sập hệ thống thì không tốt" — chốt hướng test: verify KHÔNG crash/500, không giả định con số cụ thể | RESOLVED (mechanism) — số liệu chính xác: xem `C-CMS-026` (USER, RESOLVED) — phần LDP (SC-LDP-069..071) vẫn pending, ngoài scope module USER/RBAC lần này | 2026-07-20 (4) | SC-LDP-069..071 (LDP, chưa cập nhật số cụ thể — cần follow-up riêng) — phần USER xem SC-USER-021/023 (đã cập nhật số cụ thể qua C-CMS-026) |
| C-CMS-025 | REQ-USER-002, REQ-USER-004 | DOC-v1.4-13 `nguoidung5.png` (Sửa) + `nguoidung7.png` (Thêm) | CONFLICT-01 (từ `coverage-gap-report.md`, OPEN): PRD gọi màn Sửa/Thêm User là "Modal", design prototype + code lại cho thấy Inline Full-Page Editor | User xác nhận 2026-07-30: ảnh UI thật (full-page, breadcrumb "← Quay lại") = Inline Full-Page Editor — **đổi REQ-USER-002/004 + Screen sang Inline Full-Page Editor**, không còn "Modal" | RESOLVED | 2026-07-30 (11) | Screen "Modal Thêm/Sửa Người dùng" đổi tên "Sửa/Thêm Người dùng (Inline Full-Page Editor)"; SC-USER-004/006 Given/When sửa wording. **Cần `/generate-tc --module USER --regenerate` + `/review-tc --recheck`** |
| C-CMS-026 | REQ-USER-012 | BA confirm qua chat 2026-07-30 | Giá trị maxlength cụ thể cho field textbox/editor không có mô tả riêng trong PRD | BA xác nhận: **textbox không có mô tả riêng = maxlength 255; field kiểu editor (rich-text) = maxlength 1000** | RESOLVED | 2026-07-30 (11) | SC-USER-021 (Họ và tên) MODIFIED — số cụ thể 255; **+SC-USER-023 (NEW)** Email maxlength 255. USER/RBAC không có field editor. **Follow-up (không thuộc scope lần này):** áp dụng cùng rule cho C-CMS-014/LDP (SC-LDP-069..071 — Tên chiến dịch/Mục tiêu trang/URL Slug đều textbox = 255) khi có phiên update riêng cho LDP |

### 6.1. Clarification Source Detail
> Xem `requirement_traceability.md §3` (cùng folder).

## 7. Automation Context
- **Framework:** Playwright + TypeScript (xem `10_source-code/`) — CMS là admin subsystem mới, chưa có Page Object nào cho LDP/TAG/USER/RBAC.
- **POM path:** `10_source-code/src/pages/` (cần tạo mới khi implement-automation, sau khi xác nhận URL/route CMS admin trên STG — RISK-CMS-12).
- **Naming convention:** Playwright `getByRole`/`getByLabel`/placeholder theo convention hiện có của project.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.4/user/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_analyze-requirements/v1.4/user/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_analyze-requirements/v1.4/user/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_analyze-requirements/v1.4/user/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
> TC được sinh vào **1 workbook chung** `03_test-cases/v1.4/ISC_ecp_v1.4_TC_v1_R1.xlsx` (alias `TC-MASTER-v1.4.xlsx`, `TC-MASTER-LATEST.xlsx`), nhiều sheet theo module — **không tách theo folder module**. Lịch sử generate/review/fix đầy đủ (tất cả module, vì cùng 1 file): xem `../MEMORY.md §9` + `03_test-cases/v1.4/CHANGELOG.md`.

## 10. ID Renumber Log (2026-07-21 — 1-SC-1-Objective split)
**Lý do:** phát hiện 14 SC (và TC tương ứng, standard mode 1-1 mapping) gộp nhiều field/target độc lập vào 1 dòng, vi phạm nguyên tắc "1 SC/TC = 1 Objective" — mỗi field/target có validate/escape/kết quả độc lập, có thể pass/fail riêng biệt nhưng bị gộp chung 1 kết quả tổng. Ví dụ điển hình: SC-LDP-061 (cũ) "Nhập chuỗi 10.000 ký tự vào field Tên chiến dịch/Mục tiêu trang/URL Slug level 3" gộp 3 field khác nhau vào 3 step của 1 SC — nay tách thành SC-LDP-069/070/071, mỗi SC 1 field. Đã tách 14 SC → 34 SC, renumber tuần tự toàn bộ ID phía sau trong LDP/USER/RBAC. TAG không đổi (không có vi phạm).

**Nguyên tắc tách áp dụng:** tách khi các field/target là **độc lập** (implementation/validate/escape riêng, pass/fail không phụ thuộc nhau — vd nhiều field text khác nhau, nhiều trạng thái dữ liệu khác nhau, nhiều lớp bảo vệ FE/BE khác nhau). KHÔNG tách khi cùng 1 cơ chế/đối tượng test theo nhiều input chỉ để chứng minh 1 tính chất chung (vd SC-LDP-011 real-time sync 1 mockup phản ứng nhiều field nguồn — giữ nguyên vì đó là 1 cơ chế kỹ thuật duy nhất; SC-LDP-034..037 4 Case thời gian hiệu lực — giữ nguyên theo case vì mỗi case là 1 tổ hợp input duy nhất trên cùng 1 LDP, không phải nhiều target độc lập; SC-RBAC-006 3 role non-SuperAdmin — giữ gộp vì cùng 1 assertion "ẩn hẳn", đúng equivalence class).

### USER (17 SC → 22 SC, +5)
| ID cũ | ID mới | Ghi chú |
|-------|--------|---------|
| SC-USER-001 | SC-USER-001 | Không đổi |
| SC-USER-002 | SC-USER-002, SC-USER-003 | Tách: search Tên/Email / filter Vai trò (MODIFIED) |
| SC-USER-003..005 | SC-USER-004..006 | Dịch +1 |
| SC-USER-006 | SC-USER-007, SC-USER-008 | Tách: unique email Tạo mới / Sửa |
| SC-USER-007..008 | SC-USER-009..010 | Dịch +2 |
| SC-USER-009 | SC-USER-011, SC-USER-012 | Tách: FE ẩn menu / BE 403 (Double-Gate) |
| SC-USER-010 | SC-USER-013, SC-USER-014 | Tách: không Sửa được SA / không Khóa được SA |
| SC-USER-011..013 | SC-USER-015..017 | Dịch +4 |
| SC-USER-014 | SC-USER-018, SC-USER-019 | Tách: bỏ trống Họ tên / bỏ trống Email |
| SC-USER-015..017 | SC-USER-020..022 | Dịch +5 |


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
| 1 | USER Block "Validate Email trùng (Unique Email)" (2 SC: 007/008) + Block "Mật khẩu mặc định" (1 SC: 016) — 2 Block riêng trong cùng Screen "Modal Thêm/Sửa Người dùng" | 1 Block "Bảo mật tài khoản (Unique Email + Mật khẩu mặc định)" (3 SC) | Tiêu chí 3 | Cùng chủ đề bảo mật tài khoản, cùng Screen, cùng form |
| 2 | USER Screen "CMS Sidebar (Menu 'Người dùng')" (1 SC: 011) + Screen "API Backend (Quản lý Người dùng)" (1 SC: 012) — 2 Screen riêng | 1 Screen "Kiểm soát truy cập menu Người dùng (Double-Gate: Lớp 1 Frontend + Lớp 2 Backend)", 2 Block con (Lớp 1/Lớp 2) | Tiêu chí 3 | Không phải 2 màn hình thật khác nhau — cùng REQ-USER-007, 2 lớp bảo vệ (FE/BE) của 1 cơ chế Double-Gate |

**Cân nhắc nhưng KHÔNG merge:**
- **USER** Screen "Đăng nhập CMS" (1 SC: 010) — màn hình Login là màn hình độc lập thật sự trong mọi sản phẩm, không cùng chủ đề đủ gần với Double-Gate (login check trạng thái tài khoản, khác cơ chế phân quyền theo role) để gộp cưỡng ép.
