# Test Scenario Map — v1.4 (module USER — Quản lý Người dùng)

> Tách từ `test_scenario_map.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30, theo yêu cầu user tách CMS thành các folder module riêng (LDP/TAG/USER/RBAC), đối xứng với `phonggiaodich/`. Lịch sử phân tích đầy đủ trước khi tách: xem `../MEMORY.md` (bản CMS gộp cũ, giữ lại làm index).

## Tổng quan
- Tổng số scenarios: 23 (NEW: 19, MODIFIED: 4 [SC-USER-003, SC-USER-004, SC-USER-006, SC-USER-021], CARRIED: 0).
- Phân bổ priority: P1: 11 | P2: 7 | P3: 5
- **Update 2026-07-30 (11):** DOC-v1.4-13 (8 ảnh UI thật) resolve CONFLICT-01 (Screen đổi tên từ "Modal Thêm/Sửa Người dùng" → "Sửa/Thêm Người dùng (Inline Full-Page Editor)", SC-USER-004/006 wording + Lifecycle → MODIFIED) + BA confirm maxlength rule (SC-USER-021 MODIFIED số cụ thể 255, +SC-USER-023 NEW Email maxlength).

## Block Definitions (Screen → Block → Fields/Rules)

## Block Definitions (Screen → Block → Fields/Rules) — retrofit 2026-07-22, rule gộp cập nhật 2026-07-22 (2)

> **Mục đích:** Formalize đơn vị review nhỏ nhất mà QA dùng để check "TC đã đủ chưa" — thay vì chỉ
> phát hiện ad-hoc lúc generate-tc, Block được xác định NGAY tại bước phân tích, là 1 nguồn sự thật
> cố định mà generate-tc/review-tc dùng lại mọi lần. Mỗi Block = 1 khu vực chức năng riêng biệt trên
> 1 màn hình (vd: bảng danh sách, bộ lọc tìm kiếm, form tạo/sửa, khu vực actions, dialog xác nhận).
>
> **Khi nào tách 1 Block riêng:** gộp field/cột/action vào cùng 1 Block theo 1 trong 3 tiêu chí (ưu
> tiên gộp hơn tách nhỏ — hạn chế Block/Screen chỉ có 1 Scenario/TC): (1) field/cột liên quan chặt,
> gần nhau; (2) nút/action gần nhau hoặc cùng nhóm thao tác; (3) chức năng tương tự cùng chủ đề dù
> rải rác nhiều chỗ (vd Bảo mật, Phân quyền). 1 Block chỉ thuộc đúng 1 Screen — không gộp xuyên Screen;
> nếu nhiều Screen nhỏ cùng chủ đề thì sửa lại ranh giới Screen, không biến Screen thành Block (đầy đủ
> tại `analyze-requirements/references/init.md` §Xác định Screen/Block). Khu vực chỉ có 1 field/action
> đơn lẻ, không khớp tiêu chí nào → để `Block = —` (áp dụng chung cho cả Screen), ghi chú ngay dưới
> tiêu đề Screen. **Retrofit note:** section này được bổ sung 2026-07-22 theo yêu cầu update template
> skill 2026-07-21, KHÔNG đổi bất kỳ nội dung SC/REQ/Given/When/Then/Priority/Lifecycle nào đã có.
> **Update 2026-07-22 (2), `/analyze-requirements --update` theo rule gộp Block mới (3 tiêu chí trên):**
> rà lại toàn bộ Module tìm Block/Screen chỉ có 1 Scenario — 3 merge áp dụng (USER: Validate Email
> trùng + Mật khẩu mặc định → 1 Block "Bảo mật tài khoản"; USER: CMS Sidebar + API Backend (menu Người
> dùng) → 1 Screen Double-Gate 2 Block; RBAC: CMS Sidebar & Actions + API Backend Lớp 2 → 1 Screen
> Double-Gate 2 Block), lý do merge + case KHÔNG merge (LDP Bảng danh sách/Phân trang/Popup Form,
> TAG 3 Screen đơn lẻ, USER Đăng nhập CMS) — xem `MEMORY.md §11`. KHÔNG đổi nội dung SC/REQ/Given/
> When/Then/Priority/Lifecycle nào, chỉ đổi cột Screen/Block + cấu trúc Block Definitions.


### Module USER — Quản lý Người dùng

#### Screen: Danh sách Người dùng

##### Block: Bảng danh sách

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Tên | — |
| 2 | Email | — |
| 3 | Vai trò | — |
| 4 | Trạng thái hoạt động | — |
| 5 | Thời điểm đăng nhập gần nhất | — |

**Source Quote:**
> "Bước 2: Hệ thống hiển thị bảng danh sách các tài khoản người dùng vận hành bao gồm các trường:Tên, Email, Vai trò, Trạng thái hoạt động, Thời điểm đăng nhập gần nhất."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 2, page 13`

**Scenarios liên quan:** SC-USER-001

##### Block: Tìm kiếm & Lọc

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Search Tên/Email | Free-text |
| 2 | Dropdown "Tất cả vai trò" | Lọc theo Vai trò, mặc định "Tất cả vai trò" |

**Source Quote #1 (PRD):**
> "Bước 3: Người dùng có thể tìm kiếm nhanh người dùng theo Tên/Email/hoặc lọc danh sách theo Vai trò, Trạng thái."

**Source Location #1:** `DOC-v1.4-01 §III.3.a Bước 3, page 13`

**Source Quote #2 (ảnh UI thật, MODIFIED):**
> `ds nguoi dung.png`: chỉ có 1 filter dropdown "Tất cả vai trò" — KHÔNG có filter Trạng thái riêng (user xác nhận PRD text thừa nhánh Trạng thái).

**Source Location #2:** `DOC-v1.4-03 ds nguoi dung.png + user confirm chat 2026-07-20 (3)`

**Scenarios liên quan:** SC-USER-002, SC-USER-003

##### Block: Cột Thao tác (giới hạn Super Admin)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Nút "✏ Sửa" | Disable/ẩn ở dòng Super Admin |
| 2 | Icon khóa (🔓/🔒) | Disable/ẩn ở dòng Super Admin |

**Source Quote:**
> "BR03 Giới hạn quyền thao tác: Chỉ Super Admin mới có quyền gán hoặc thay đổi người dùng: Admin, Biên tập viên, và Viewer. => Không được phép sửa đổi/khóa tài khoản của Super Admin."

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`

**Scenarios liên quan:** SC-USER-013, SC-USER-014

##### Block: Khóa/Mở khóa nhanh

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Icon khóa (🔓/🔒) | 1-click, đảo trạng thái ngay lập tức |
| 2 | Revoke session khi khóa | Session đang hoạt động bị thu hồi ngay (BR02) |

**Source Quote #1:**
> "Bước 6: Để khóa nhanh hoặc mở khóa nhanh một tài khoản, người dùng click trực tiếp vào nút biểu tượng ổ khóa ( 🔓 / 🔒 ) ở cột cuối dòng dữ liệu. Trạng thái tài khoản sẽ được đảo ngược lập tức và cập nhật lại giao diện bảng."

**Source Location #1:** `DOC-v1.4-01 §III.3.a Bước 6, page 13`

**Source Quote #2 (BR02):**
> "BR02 Logic Tạm khóa tài khoản: Khi tài khoản ở trạng thái "Tạm khóa" (locked)... Nếu họ đang trong một phiên đăng nhập (session), phiên làm việc đó sẽ bị hệ thống thu hồi (revoke token) lập tức..."

**Source Location #2:** `DOC-v1.4-01 §III.3.b BR02, page 13`

**Scenarios liên quan:** SC-USER-005, SC-USER-009

##### Block: Phân trang

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Dropdown "10 / trang" | Đổi số dòng/trang |
| 2 | Nút prev/next | Chuyển trang |
| 3 | Label "Hiển thị X–Y / Z người dùng" | Cập nhật đúng |

**Source Quote:**
> `ds nguoi dung.png`: footer "Hiển thị 1–4 / 4 người dùng" + dropdown "10 / trang" + prev/next.

**Source Location:** `DOC-v1.4-03 ds nguoi dung.png`

**Scenarios liên quan:** SC-USER-020

#### Screen: Kiểm soát truy cập menu Người dùng (Double-Gate: Lớp 1 Frontend + Lớp 2 Backend)

> **Gộp 2026-07-22 (2)** theo tiêu chí 3 (chức năng tương tự cùng chủ đề — cùng REQ-USER-007, cùng cơ
> chế Double-Gate): trước đây 2 Screen riêng "CMS Sidebar (Menu 'Người dùng')" và "API Backend (Quản
> lý Người dùng)", mỗi Screen chỉ 1 Scenario — không phải 2 màn hình thật khác nhau mà là 2 lớp bảo vệ
> (Frontend/Backend) của CÙNG 1 cơ chế → gộp 1 Screen, 2 Block theo lớp (khớp cách xử lý RBAC bên dưới).

##### Block: Lớp 1 — Frontend (Ẩn menu Sidebar)

**Source Quote:** *(xem REQ-USER-007, Source Detail dưới SC-USER-011/012)*

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`

**Scenarios liên quan:** SC-USER-011

##### Block: Lớp 2 — Backend (API 403)

**Source Quote:** *(xem REQ-USER-007, Source Detail dưới SC-USER-011/012 — Backend Layer 2, không có UI)*

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`

**Scenarios liên quan:** SC-USER-012

#### Screen: Đăng nhập CMS

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể):** SC-USER-010

#### Screen: Sửa/Thêm Người dùng (Inline Full-Page Editor)

> **✅ CONFLICT-01 RESOLVED (2026-07-30 (11)).** Đổi tên từ "Modal Thêm/Sửa Người dùng". Sweep trước đó (`v1.4/coverage-gap-report.md` §CONFLICT-01, 2026-07-22 (5), verify code 2026-07-22 (6)/(8)) đã phát hiện: PRD gọi màn Sửa/Thêm User là "Modal", nhưng rule CRUD toàn cục của design prototype (`CLAUDE.md §1`: "Never use Drawer/Modal for Editing... Always use Inline Full-Page Editor") + code thật (`renderUserEditor()` dùng `editorShell`, Inline Full-Page Editor; hàm `userForm(r)` kiểu Modal là dead code, không nơi nào gọi) đều cho thấy UI thật KHÁC "Modal". **Ảnh UI thật mới (`DOC-v1.4-13`, `nguoidung5.png` Sửa / `nguoidung7.png` Thêm) xác nhận dứt điểm:** cả 2 màn đều full-page, có breadcrumb "← Quay lại | Chỉnh sửa: [Tên] Profile & Tài khoản" (hoặc "Thêm người dùng mới Profile & Tài khoản"), nút hành động ở góc phải trên ("Hủy" + "✓ Lưu người dùng" / "✓ Thêm người dùng") — KHÔNG có overlay/dialog nào. User xác nhận 2026-07-30: đổi hẳn sang Inline Full-Page Editor, PRD text "Modal" là câu chữ lỗi thời. Xem `C-CMS-025` (RESOLVED) trong `MEMORY.md §6` + CONFLICT-01 cập nhật trong `coverage-gap-report.md`.

##### Block: Form thông tin tài khoản

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Họ và tên | Bắt buộc (Y), Text, **maxlength 255** (C-CMS-026, BA confirm 2026-07-30) |
| 2 | Email | Bắt buộc (Y), Text (ID tài khoản), **maxlength 255** (C-CMS-026, BA confirm 2026-07-30) |
| 3 | Vai trò | Bắt buộc (Y), Select: SuperAdmin (không hiển thị), Admin CMS, Biên tập viên, Viewer |
| 4 | Trạng thái | Bắt buộc (Y), Radio: Hoạt động / Tạm khóa |

**Source Quote #1 (workflow Sửa/Thêm):**
> "Bước 4: ... Hệ thống hiển thị Modal "Chỉnh sửa Profile & Tài khoản" chứa đầy đủ thông tin: Họ tên, Email, Vai trò, Trạng thái (Hoạt động / Tạm khóa)." "Bước 7: Để thêm tài khoản mới, người dùng click "+ Thêm người dùng mới"..., nhập thông tin đăng ký bắt buộc và gán quyền ban đầu, sau đó click "Lưu"."

**Source Location #1:** `DOC-v1.4-01 §III.3.a Bước 4 & Bước 7, page 13`

**Source Quote #2 (Screen Description User Modal + BR04):**
> "1 Họ và tên Y Text ..." "2 Email Y Text ..." "3 Vai trò Y Select Vai trò hệ thống: SuperAdmin (không hiển thị), Admin CMS, Biên tập viên, Viewer" "4 Trạng thái Y Radio ..." "BR04 Có 4 role cơ bản: • SuperAdmin: full quyền • Admin CMS... • Biên tập viên... • Viewer: chỉ được xem"

**Source Location #2:** `DOC-v1.4-01 §III.3.c "Bảng mô tả trường thông tin (Screen Description - User Modal)", STT1-4, page 14` + `§III.3.b BR04, page 13`

**Scenarios liên quan:** SC-USER-004, SC-USER-006, SC-USER-015, SC-USER-017, SC-USER-018, SC-USER-019, SC-USER-021, SC-USER-022, SC-USER-023

##### Block: Bảo mật tài khoản (Unique Email + Mật khẩu mặc định)

> **Gộp 2026-07-22 (2)** theo tiêu chí 3 (chức năng tương tự cùng chủ đề — bảo mật tài khoản trong
> cùng 1 form): trước đây tách 2 Block riêng "Validate Email trùng (Unique Email)" (2 SC) và "Mật khẩu
> mặc định" (1 SC) — Block sau chỉ có 1 Scenario. Cả 2 đều là rule bảo mật của cùng 1 tài khoản, nằm
> trong cùng Screen "Sửa/Thêm Người dùng (Inline Full-Page Editor)" → gộp chung 1 Block.

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Check trùng Email khi Tạo mới | Chặn tạo, báo lỗi unique constraint |
| 2 | Check trùng Email khi Sửa | Chặn lưu, báo lỗi unique constraint |
| 3 | Password khi tạo mới (không nhập) | Default "123456" |

**Source Quote #1 (Unique Email):**
> "BR01 Unique Email: Địa chỉ email của người dùng phải là duy nhất trên toàn bộ hệ thống (Unique constraint), không được trùng lặp."

**Source Location #1:** `DOC-v1.4-01 §III.3.b BR01, page 13`

**Source Quote #2 (Mật khẩu mặc định):**
> "BR05 Tạo tài khoản người dùng: - Superadmin tạo tài khoản người dùng, mặc định mật khẩu sẽ là 123456 - Người dùng có nhu cầu đổi mật khẩu sẽ vào phần profile thông tin cá nhân để đổi"

**Source Location #2:** `DOC-v1.4-01 §III.3.b BR05, page 14`

**Scenarios liên quan:** SC-USER-007, SC-USER-008, SC-USER-016


## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### Module USER — Quản lý Người dùng

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-USER-001 | Danh sách đủ cột thông tin | Danh sách Người dùng | Bảng danh sách | REQ-USER-001 | DOC-v1.4-01 | Đăng nhập Super Admin, vào menu "Người dùng" | Xem bảng danh sách | Hiển thị đủ cột: Tên, Email, Vai trò, Trạng thái hoạt động, Thời điểm đăng nhập gần nhất | P2 | UI | NEW |
| SC-USER-002 | Tìm kiếm theo Tên/Email | Danh sách Người dùng | Tìm kiếm & Lọc | REQ-USER-001 | DOC-v1.4-01 + DOC-v1.4-03 | Danh sách có nhiều tài khoản | Nhập từ khóa Tên/Email vào ô search | Danh sách lọc đúng kết quả theo từ khóa Tên/Email | P3 | Functional | NEW |
| SC-USER-003 | Lọc danh sách theo Vai trò | Danh sách Người dùng | Tìm kiếm & Lọc | REQ-USER-001 | DOC-v1.4-01 + DOC-v1.4-03 | Danh sách có nhiều tài khoản với nhiều Vai trò khác nhau | Chọn 1 vai trò cụ thể ở dropdown "Tất cả vai trò" | Dropdown Vai trò load đúng "Tất cả vai trò" + từng vai trò đang tồn tại trên hệ thống, chọn đúng lọc đúng | P3 | Functional | MODIFIED |
| SC-USER-004 | Sửa tài khoản qua trang Inline Editor | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-002 | DOC-v1.4-01 + DOC-v1.4-13 | Danh sách có 1 tài khoản | Click "✏ Sửa" → hệ thống điều hướng sang trang "Chỉnh sửa: [Tên] Profile & Tài khoản" (full-page, có breadcrumb "← Quay lại") hiện đủ Họ tên/Email/Vai trò/Trạng thái → sửa → "Lưu người dùng" | Hệ thống validate hợp lệ, lưu DB, quay lại danh sách + hiển thị Toast "Đã lưu — Tài khoản đã được cập nhật." | P1 | Functional | MODIFIED |
| SC-USER-005 | Khóa/mở khóa nhanh | Danh sách Người dùng | Khóa/Mở khóa nhanh | REQ-USER-003 | DOC-v1.4-01 | 1 tài khoản đang "Hoạt động" | Click trực tiếp icon khóa ở cuối dòng dữ liệu | Trạng thái tài khoản đảo ngược ngay lập tức ("Tạm khóa"), giao diện bảng cập nhật lại | P1 | Functional | NEW |
| SC-USER-006 | Thêm tài khoản mới qua trang Inline Editor | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-004 | DOC-v1.4-01 + DOC-v1.4-13 | Đăng nhập Super Admin, ở màn Danh sách Người dùng | Click "+ Thêm người dùng mới" → hệ thống điều hướng sang trang "Thêm người dùng mới" (full-page, có breadcrumb "← Quay lại") → nhập thông tin bắt buộc + gán quyền ban đầu → "✓ Thêm người dùng" | Tài khoản mới được tạo thành công, quay lại danh sách + hiển thị Toast báo thành công (nội dung Toast tạo-mới chưa có ảnh xác nhận riêng — xem ghi chú Analyst Note) | P1 | Functional | MODIFIED |
| SC-USER-007 | Unique Email — trùng email khi Tạo mới → chặn | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Bảo mật tài khoản (Unique Email + Mật khẩu mặc định) | REQ-USER-005 | DOC-v1.4-01 | Email X đã tồn tại trong hệ thống | Tạo tài khoản mới dùng lại Email X | Hệ thống chặn tạo mới, báo lỗi trùng (unique constraint) | P1 | Business Rule | NEW |
| SC-USER-008 | Unique Email — trùng email khi Sửa → chặn | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Bảo mật tài khoản (Unique Email + Mật khẩu mặc định) | REQ-USER-005 | DOC-v1.4-01 | Email X đã tồn tại trong hệ thống | Sửa 1 tài khoản khác, đổi Email sang Email X | Hệ thống chặn lưu, báo lỗi trùng (unique constraint) | P1 | Business Rule | NEW |
| SC-USER-009 | Tạm khóa → revoke session ngay | Danh sách Người dùng | Khóa/Mở khóa nhanh | REQ-USER-006 | DOC-v1.4-01 | Tài khoản A đang có phiên đăng nhập (session) hoạt động | Super Admin khóa tài khoản A | Session của A bị thu hồi (revoke token) ngay lập tức, A bị đẩy ra trang đăng nhập ở lần tương tác tiếp theo | P1 | Business Rule | NEW |
| SC-USER-010 | Tài khoản Tạm khóa không đăng nhập được | Đăng nhập CMS | — | REQ-USER-006 | DOC-v1.4-01 | Tài khoản B ở trạng thái "Tạm khóa" | B cố đăng nhập lại | Hệ thống chặn ngay, không cho vào CMS | P2 | Business Rule | NEW |
| SC-USER-011 | FE ẩn menu "Người dùng" khi không phải Super Admin | Kiểm soát truy cập menu Người dùng (Double-Gate: Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Ẩn menu Sidebar) | REQ-USER-007 | DOC-v1.4-01 | User đăng nhập với role Admin CMS/Biên tập viên/Viewer | Quan sát sidebar, cố truy cập menu "Người dùng" | Không thấy menu "Người dùng" (Frontend gate ẩn) | P1 | Business Rule | NEW |
| SC-USER-012 | BE trả 403 khi gọi API quản lý người dùng không phải Super Admin | Kiểm soát truy cập menu Người dùng (Double-Gate: Lớp 1 Frontend + Lớp 2 Backend) | Lớp 2 — Backend (API 403) | REQ-USER-007 | DOC-v1.4-01 | User đăng nhập với role Admin CMS/Biên tập viên/Viewer, có token hợp lệ | Gọi trực tiếp API quản lý người dùng (bỏ qua UI) | Backend trả về mã lỗi 403 Forbidden (Backend gate chặn) | P1 | Security | NEW |
| SC-USER-013 | Không thể Sửa tài khoản Super Admin | Danh sách Người dùng | Cột Thao tác (giới hạn Super Admin) | REQ-USER-007 | DOC-v1.4-01 | Danh sách có tài khoản role Super Admin | Cố mở hành động Sửa trên dòng Super Admin | Nút Sửa disable/ẩn hoặc bị chặn ở backend, không cho phép sửa | P1 | Business Rule | NEW |
| SC-USER-014 | Không thể Khóa tài khoản Super Admin | Danh sách Người dùng | Cột Thao tác (giới hạn Super Admin) | REQ-USER-007 | DOC-v1.4-01 | Danh sách có tài khoản role Super Admin | Cố click icon khóa trên dòng Super Admin | Icon khóa disable/ẩn hoặc bị chặn ở backend, không cho phép khóa | P1 | Business Rule | NEW |
| SC-USER-015 | Verify 4 role cơ bản | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-008 | DOC-v1.4-01 | Trang thêm/sửa tài khoản | Mở dropdown | Có đúng các role: SuperAdmin (không hiển thị để chọn), Admin CMS, Biên tập viên, Viewer | P2 | Structural | NEW |
| SC-USER-016 | Default password 123456 | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Bảo mật tài khoản (Unique Email + Mật khẩu mặc định) | REQ-USER-009 | DOC-v1.4-01 | Super Admin tạo tài khoản mới, không nhập mật khẩu | Lưu | Tài khoản tạo thành công với mật khẩu mặc định "123456"; user đăng nhập lần đầu được bằng mật khẩu này | P2 | Business Rule | NEW |
| SC-USER-017 | Dropdown Vai trò ẩn SuperAdmin | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-010 | DOC-v1.4-01 | Trang thêm/sửa tài khoản | Mở dropdown "Vai trò" | Danh sách KHÔNG có lựa chọn "SuperAdmin" | P2 | UI | NEW |
| SC-USER-018 | Bỏ trống Họ tên khi thêm mới → chặn lưu | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-010 | DOC-v1.4-01 | Trang "Thêm người dùng mới", các field khác đã điền đủ | Bỏ trống "Họ tên", nhấn "Thêm người dùng" | Chặn lưu, báo lỗi bắt buộc nhập tại field Họ tên | P3 | Business Rule | NEW |
| SC-USER-019 | Bỏ trống Email khi thêm mới → chặn lưu | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-010 | DOC-v1.4-01 | Trang "Thêm người dùng mới", các field khác đã điền đủ | Bỏ trống "Email", nhấn "Thêm người dùng" | Chặn lưu, báo lỗi bắt buộc nhập tại field Email | P3 | Business Rule | NEW |
| SC-USER-020 | Phân trang danh sách người dùng | Danh sách Người dùng | Phân trang | REQ-USER-011 | DOC-v1.4-03 | Danh sách người dùng có nhiều bản ghi hơn 1 trang | Đổi số dòng/trang ở dropdown "10 / trang"; bấm next/prev | Số dòng hiển thị đổi đúng theo lựa chọn; chuyển trang đúng, label "Hiển thị X–Y / Z người dùng" cập nhật đúng | P3 | UI | NEW |
| SC-USER-021 | Maxlength Họ và tên = 255 (chặn nhập cứng) | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-012 | (gap, BA confirm 2026-07-30) | Trang thêm/sửa người dùng, trường Họ và tên | Nhập đúng 255 ký tự → Lưu; sau đó thử gõ tiếp ký tự thứ 256 | 255 ký tự: lưu thành công, không cắt/mất dữ liệu. Ký tự thứ 256: hệ thống **chặn nhập cứng** — không cho gõ/paste vượt quá 255 ký tự (field không nhận thêm input), KHÔNG crash/lỗi 500 | P2 | Validation | MODIFIED |
| SC-USER-022 | XSS/Script injection — Họ và tên | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-012 | (gap, không PRD) | Trang thêm/sửa người dùng, trường Họ và tên | Nhập payload `<script>alert(1)</script>`, `<img src=x onerror=alert(1)>` | Lưu thành công (không crash); khi hiển thị lại trong danh sách người dùng, giá trị được escape/encode đúng — KHÔNG có script thực thi khi admin khác xem danh sách | P1 | Security | NEW |
| SC-USER-023 | Maxlength Email = 255 (chặn nhập cứng) | Sửa/Thêm Người dùng (Inline Full-Page Editor) | Form thông tin tài khoản | REQ-USER-012 | (gap, BA confirm 2026-07-30) | Trang thêm/sửa người dùng, trường Email | Nhập chuỗi 255 ký tự dạng email (đủ `@` + domain hợp lệ tối thiểu để pass validate format cơ bản của hệ thống — không bắt buộc đúng chuẩn RFC nghiêm ngặt) → Lưu; sau đó thử gõ tiếp ký tự thứ 256 | 255 ký tự: lưu thành công (nếu qua được validate format). Ký tự thứ 256: hệ thống **chặn nhập cứng** — không cho gõ/paste vượt quá 255 ký tự, KHÔNG crash/lỗi 500 | P2 | Validation | NEW |

#### Source Detail per Scenario

##### SC-USER-001 / SC-USER-002 / SC-USER-003 — Workflow xem/lọc danh sách
**Source Quote:**
> "Bước 2: Hệ thống hiển thị bảng danh sách các tài khoản người dùng vận hành bao gồm các trường:Tên, Email, Vai trò, Trạng thái hoạt động, Thời điểm đăng nhập gần nhất. Bước 3: Người dùng có thể tìm kiếm nhanh người dùng theo Tên/Email/hoặc lọc danh sách theo Vai trò, Trạng thái."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 2-3, page 13`
**Analyst Note:** 5 cột danh sách (001) tách riêng khỏi search/filter. **2026-07-21:** search theo Tên/Email (002) và filter theo Vai trò (003) tách thành 2 SC — đây là 2 cơ chế UI độc lập (free-text search box vs dropdown filter), có thể pass/fail riêng biệt (VD search hoạt động đúng nhưng dropdown load sai danh sách role). Trước đây gộp chung 1 SC-USER-002, vi phạm 1-SC-1-objective.

**✅ SC-USER-003 MODIFIED (2026-07-20 (3), DOC-v1.4-03 `ds nguoi dung.png` + user confirm chat):** Ảnh UI thật chỉ có 1 filter dropdown "Tất cả vai trò" (options load động = "Tất cả vai trò" + từng vai trò đang tồn tại) — KHÔNG có filter Trạng thái riêng như PRD text ngụ ý. User xác nhận PRD text thừa nhánh Trạng thái. Search box UI có thêm "SĐT" nhưng user xác nhận là UI dư (mockup thừa) — không test SĐT. Role "Người duyệt" thấy trong ảnh cũng là UI dư, không phải role thứ 5 thật — giữ nguyên 4 role theo BR04.

##### SC-USER-004 — Sửa tài khoản
**Source Quote:**
> "Bước 4: Để chỉnh sửa một tài khoản, người dùng click nút "✏ Sửa" trên dòng dữ liệu -> Hệ thống hiển thị Modal "Chỉnh sửa Profile & Tài khoản" chứa đầy đủ thông tin: Họ tên, Email, Vai trò,  Trạng thái (Hoạt động / Tạm khóa). Bước 5: Người dùng thực hiện cập nhật thông tin và nhấn "Lưu". Hệ thống kiểm tra hợp lệ thông tin (Validate), thực hiện lưu vào database, cập nhật danh sách và hiển thị Toast thông báo thành công."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 4-5, page 13`
**Analyst Note:** Workflow đầy đủ 2 bước Sửa — validate + Toast. **✅ MODIFIED 2026-07-30 (11), DOC-v1.4-13 `nguoidung5.png`:** PRD text gọi đây là "Modal", nhưng ảnh UI thật xác nhận là trang full-page (Inline Full-Page Editor, có breadcrumb "← Quay lại"), không phải overlay — CONFLICT-01 RESOLVED, sửa lại Given/When khớp UI thật. Xem `C-CMS-025`.

##### SC-USER-005 — Khóa/mở khóa nhanh
**Source Quote:**
> "Bước 6: Để khóa nhanh hoặc mở khóa nhanh một tài khoản, người dùng click trực tiếp vào nút biểu tượng ổ khóa ( 🔓 / 🔒 ) ở cột cuối dòng dữ liệu. Trạng thái tài khoản sẽ được đảo ngược lập tức và cập nhật lại giao diện bảng."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 6, page 13`
**Analyst Note:** Hành động 1-click, đảo ngược ngay tại chỗ trên bảng danh sách — không điều hướng sang trang Sửa (khác Bước 4-5 Sửa, xem `C-CMS-025`).

##### SC-USER-006 — Thêm tài khoản mới
**Source Quote:**
> "Bước 7: Để thêm tài khoản mới, người dùng click "+ Thêm người dùng mới" (hoặc nút tương ứng), nhập thông tin đăng ký bắt buộc và gán quyền ban đầu, sau đó click "Lưu"."

**Source Location:** `DOC-v1.4-01 §III.3.a Bước 7, page 13`
**Analyst Note:** Workflow thêm mới độc lập bước 7, gắn liền BR05 (default password). **✅ MODIFIED 2026-07-30 (11), DOC-v1.4-13 `nguoidung7.png`:** ảnh UI thật xác nhận màn "Thêm người dùng mới" cũng là trang full-page (Inline Full-Page Editor, breadcrumb "← Quay lại"), nút hành động "✓ Thêm người dùng" — cùng kết luận CONFLICT-01 RESOLVED như SC-USER-004. Xem `C-CMS-025`. **⚠️ Gap chưa verify:** ảnh có sẵn (`nguoidung6.png`/`nguoidung8.png`) chỉ xác nhận nguyên văn Toast của luồng **Sửa** ("Đã lưu — Tài khoản đã được cập nhật.") — KHÔNG có ảnh riêng cho Toast của luồng **Thêm mới**, không nên tự suy đoán dùng chung message "đã được cập nhật" (sai ngữ nghĩa cho tạo mới). generate-tc nên giữ Expected Result ở dạng mô tả chung ("hiển thị Toast báo thành công") thay vì bịa nguyên văn cụ thể.

##### SC-USER-007 / SC-USER-008 — BR01 Unique Email
**Source Quote:**
> "BR01 Unique Email: Địa chỉ email của người dùng phải là duy nhất trên toàn bộ hệ thống (Unique constraint), không được trùng lặp."

**Source Location:** `DOC-v1.4-01 §III.3.b BR01, page 13`
**Analyst Note:** Rule constraint rõ ràng. **2026-07-21:** tách thành 2 SC theo 2 luồng thao tác khác nhau (007 Tạo mới / 008 Sửa) — đây là 2 code path/API endpoint khác nhau (POST vs PUT), pass/fail độc lập nhau. Trước đây gộp chung 1 SC-USER-006, vi phạm 1-SC-1-objective.

##### SC-USER-009 / SC-USER-010 — BR02 Logic tạm khóa
**Source Quote:**
> "BR02 Logic Tạm khóa tài khoản: Khi tài khoản ở trạng thái "Tạm khóa" (locked), người dùng sở hữu tài khoản này sẽ lập tức không thể đăng nhập vào CMS. Nếu họ đang trong một phiên đăng nhập (session), phiên làm việc đó sẽ bị hệ thống thu hồi (revoke token) lập tức và đẩy ra trang đăng nhập ở lần tương tác tiếp theo."

**Source Location:** `DOC-v1.4-01 §III.3.b BR02, page 13`
**Analyst Note:** 2 nhánh: revoke session đang hoạt động (009), chặn đăng nhập mới (010).

##### SC-USER-011 / SC-USER-012 / SC-USER-013 / SC-USER-014 — BR03 Giới hạn quyền thao tác
**Source Quote:**
> "BR03 Giới hạn quyền thao tác: Chỉ Super Admin mới có quyền gán hoặc thay đổi người dùng: Admin, Biên tập viên, và Viewer. => Không được phép sửa đổi/khóa tài khoản của Super Admin."

**Source Location:** `DOC-v1.4-01 §III.3.b BR03, page 13`
**Analyst Note:** 2 vế: chỉ Super Admin được thao tác module này (011 FE gate, 012 BE gate — tách theo 2 lớp bảo vệ độc lập, đúng pattern Double-Gate Validation đã áp dụng nhất quán ở RBAC); Super Admin cũng KHÔNG thể tự sửa/khóa tài khoản Super Admin khác (013 nút Sửa, 014 icon khóa — 2 hành động UI độc lập trên cùng dòng dữ liệu). **2026-07-21:** tách từ 2 SC gốc (SC-USER-009/010) thành 4 SC, vi phạm 1-SC-1-objective trước đây (mỗi SC gốc gộp 2 cơ chế bảo vệ khác nhau vào 1 dòng).

##### SC-USER-015 — BR04 4 role cơ bản
**Source Quote:**
> "BR04 Có 4 role cơ bản: • SuperAdmin: full quyền • Admin CMS: cho phép xem, thay đổi nội dung (trừ Quản lý hệ thống) • Biên tập viên: cho phép xem, thay đổi nội dung theo bảng phân quyền • Viewer: chỉ được xem"

**Source Location:** `DOC-v1.4-01 §III.3.b BR04, page 13`
**Analyst Note:** Danh sách 4 role cố định, verify đúng tên hiển thị (loại trừ SuperAdmin khỏi dropdown chọn theo bảng field STT3).

##### SC-USER-016 — BR05 Default password
**Source Quote:**
> "BR05 Tạo tài khoản người dùng: - Superadmin tạo tài khoản người dùng, mặc định mật khẩu sẽ là 123456 - Người dùng có nhu cầu đổi mật khẩu sẽ vào phần profile thông tin cá nhân để đổi"

**Source Location:** `DOC-v1.4-01 §III.3.b BR05, page 14`
**Analyst Note:** Password mặc định cố định "123456" — test đăng nhập lần đầu bằng password này thành công.

##### SC-USER-017 / SC-USER-018 / SC-USER-019 — Field validation User Modal
**Source Quote:**
> "3 | Vai trò | Y | Select | Vai trò hệ thống: SuperAdmin (không hiển thị), Admin CMS, Biên tập viên, Viewer" · "1 | Họ và tên | Y | Text | ..." · "2 | Email | Y | Text | ..."

**Source Location:** `DOC-v1.4-01 §III.3.c "Bảng mô tả trường thông tin (Screen Description - User Modal)", STT1-3, page 14`
**Analyst Note:** SuperAdmin có ghi chú "(không hiển thị)" ngay trong cột Format — xác nhận rõ ràng, không phải suy diễn (017). Họ tên/Email đều Y (bắt buộc) → **2026-07-21:** tách thành 2 SC riêng theo field (018 Họ tên/019 Email) — mỗi field có validate độc lập, trước đây gộp chung 1 SC-USER-014, vi phạm 1-SC-1-objective.

##### SC-USER-020 — Phân trang danh sách người dùng
**Source Quote:** (ảnh UI, không phải PRD text)
> `ds nguoi dung.png`: footer "Hiển thị 1–4 / 4 người dùng" + dropdown "10 / trang" + prev/next.

**Source Location:** `DOC-v1.4-03 ds nguoi dung.png`
**Analyst Note:** REQ-USER-011 — PRD text không nhắc phân trang cho màn Người dùng, gap phát hiện qua ảnh UI thật.

##### SC-USER-021 / SC-USER-022 / SC-USER-023 — Maxlength + XSS cho Họ và tên/Email
**Source Quote:** không có trong PRD (021/022); BA confirm qua chat (021/023).
> (gap) — bảng field User Modal §III.3.c chỉ ghi "Text", không nói giới hạn ký tự hay cơ chế escape.

**Source Location:** `Gap chủ động (REQ-USER-012), tiền lệ BUG-001/006. User yêu cầu bổ sung 2026-07-20 (4). Số liệu maxlength cụ thể: BA confirm chat 2026-07-30 (11).`
**Analyst Note:** Rủi ro thấp hơn LDP (chỉ hiển thị lại trong admin, không customer-facing) nhưng vẫn cần test baseline — stored XSS nội bộ có thể ảnh hưởng admin khác xem danh sách User. **✅ MODIFIED/NEW 2026-07-30 (11):** BA xác nhận rule chung "textbox không có mô tả riêng = maxlength 255; editor (rich-text) = maxlength 1000" (`C-CMS-026`) — SC-USER-021 (Họ và tên) cập nhật số cụ thể 255 thay vì "không giới hạn công bố". **+SC-USER-023 (NEW)** áp dụng cùng rule cho field Email (cùng loại textbox, cùng mức mô tả trong PRD — chỉ ghi "Text", không có số cụ thể) — tách riêng SC vì đây là field/code path validate độc lập với Họ và tên, đúng nguyên tắc 1-SC-1-objective đã áp dụng nhất quán ở module này (xem 018/019 cùng pattern). Không thêm SC XSS cho Email (ngoài yêu cầu BA lần này, giữ nguyên phạm vi).

**⚠️→✅ 2 điểm mơ hồ được rà lại + user quyết định trước khi generate-tc (2026-07-30 (12)):** (1) **Cơ chế enforce maxlength** — BA chỉ xác nhận SỐ (255), chưa xác nhận cơ chế chặn nhập cứng hay validate-on-Save (không có ảnh UI test vượt giới hạn). User quyết định: **áp dụng giả định chặn nhập cứng**, đồng nhất với pattern đã có ở LDP Meta Title/Description (`C-CMS-008`, "chặn cứng khi vượt giới hạn") — đã sửa Then của SC-USER-021/023 khẳng định cụ thể "chặn nhập cứng — không cho gõ/paste vượt quá 255". **Đây vẫn là GIẢ ĐỊNH áp theo tiền lệ, chưa phải xác nhận riêng của BA cho USER** — nếu vibe-test STG cho kết quả khác (validate-on-Save thay vì chặn cứng), cần update lại SC + TC ngay, không coi 99/100 review cũ là bằng chứng đúng. (2) **Boundary Email 255 ký tự** — thực tế RFC giới hạn email hợp lệ ~254 ký tự, khó dựng data 255-ký-tự vừa đúng chuẩn RFC nghiêm ngặt. User quyết định: **giữ nguyên số 255 trong SC**, không hạ boundary — khi generate-tc/vibe-test thực thi, QA tự linh hoạt dựng chuỗi 255 ký tự dạng `<local-part dài>@<domain hợp lệ>` miễn pass được validate format cơ bản của hệ thống (không cần tuân thủ nghiêm ngặt RFC 5321 draft giới hạn 254 ký tự tổng — ghi rõ trong Steps để generate-tc không tự bịa data khác đi).

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| — | — | — | — | — | — | — | Không có scenario CARRIED — CMS là subsystem admin hoàn toàn mới (Landing Page/Cấu hình Tin tức/Quản lý Người dùng/RBAC), không kế thừa/trùng lặp module nào của v1.0/v1.3 |


## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | Không có scenario nào bị xóa ở v1.4 |
