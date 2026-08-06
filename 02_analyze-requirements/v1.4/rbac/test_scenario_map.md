# Test Scenario Map — v1.4 (module RBAC — Phân quyền tính năng)

> Tách từ `test_scenario_map.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30, theo yêu cầu user tách CMS thành các folder module riêng (LDP/TAG/USER/RBAC), đối xứng với `phonggiaodich/`. Lịch sử phân tích đầy đủ trước khi tách: xem `../MEMORY.md` (bản CMS gộp cũ, giữ lại làm index).

## Tổng quan
- Tổng số scenarios: 13 (NEW: 13, MODIFIED: 0, CARRIED: 0). **✅ Update 2026-08-03 (health-check fix drift):** SC-RBAC-013 (Field/dropdown-row completeness — thêm 2026-07-31 khi fix review-tc finding M3, xem `MEMORY.md` §3) đã có trong bảng detail bên dưới nhưng dòng tổng quan này chưa từng được cộng — sửa lại 12→13.
- Phân bổ priority: P1: 7 | P2: 6 | P3: 0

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


### Module RBAC — Phân quyền tính năng

#### Screen: Ma trận phân quyền

##### Block: Ma trận Xem/Sửa theo Role

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Checkbox Xem/Sửa theo Module × Role | Tick/bỏ tick để cấp/thu hồi quyền |
| 2 | Nút "Lưu phân quyền" | Validate, lưu DB, áp dụng ngay lập tức |
| 3 | Cột Super Admin | Khóa cứng (disabled), luôn Xem+Sửa mọi module |
| 4 | Hàng Landing Page (LDP) | Super Admin Y/Y, Admin Y/Y, Biên tập viên Y/Y, Viewer Y/N |
| 5 | Hàng Quản lý Tin tức | Super Admin Y/Y, Admin Y/Y, Biên tập viên Y/Y, Viewer Y/N |
| 6 | Hàng Quản lý Người dùng | Super Admin Y/Y, Admin N/N, Biên tập viên N/N, Viewer N/N |
| 7 | Hàng Phân quyền tính năng | Super Admin Y/Y, Admin N/N, Biên tập viên N/N, Viewer N/N |

**Source Quote #1 (workflow + BR01):**
> "Bước 3: Quản trị viên thực hiện tích chọn hoặc bỏ tích các checkbox... Bước 4: Người dùng nhấn nút "Lưu phân quyền"... Bước 5: Hệ thống validate dữ liệu, lưu cấu hình... Quyền hạn mới sẽ áp dụng lập tức..." "BR01 Super Admin: ... Các checkbox quyền thuộc cột Super Admin được tích chọn sẵn và khóa cứng (disabled), không cho phép thay đổi."

**Source Location #1:** `DOC-v1.4-01 §III.4.a Bước 3-5, page 15` + `§III.4.b BR01, page 15`

**Source Quote #2 (ma trận mặc định 4 hàng "Thuộc phạm vi 1.3"):**
> "Landing Page (LDP) | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Tin tức | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Người dùng | Y | Y | N | N | N | N | N | N | Thuộc phạm vi 1.3" · "Phân quyền tính năng | Y | Y | N | N | N | N | N | N | Thuộc phạm vi 1.3"

**Source Location #2:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`

**Scenarios liên quan:** SC-RBAC-001, SC-RBAC-002, SC-RBAC-008, SC-RBAC-009, SC-RBAC-010, SC-RBAC-011, SC-RBAC-013

#### Screen: Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend)

> **Gộp 2026-07-22 (2)** theo tiêu chí 3 (chức năng tương tự cùng chủ đề — cùng REQ-RBAC-003, cùng cơ
> chế Double-Gate; Source Detail sẵn có ở SC-RBAC-003/004/005 đã tự gọi đây là "2 lớp bảo vệ độc lập"):
> trước đây 2 Screen riêng "CMS Sidebar & Actions (theo module đích)" (5 SC) và "API Backend (Lớp 2 —
> Double-Gate)" (1 SC) — gộp 1 Screen, 2 Block theo lớp (khớp cách xử lý USER §Kiểm soát truy cập menu
> Người dùng ở trên, cùng pattern).

##### Block: Lớp 1 — Frontend (Sidebar & Actions, theo module đích)

> Không riêng 1 khu vực UI cố định — kiểm tra menu/nút trên NHIỀU module đích khác nhau (theo hướng
> dẫn template về scenario xuyên nhiều module).

**Scenarios liên quan:** SC-RBAC-003, SC-RBAC-004, SC-RBAC-006, SC-RBAC-007, SC-RBAC-012

##### Block: Lớp 2 — Backend (API 403)

> Backend Layer 2, không có UI — security test độc lập, bypass Frontend gọi thẳng API.

**Scenarios liên quan:** SC-RBAC-005


## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### Module RBAC — Phân quyền tính năng

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-RBAC-001 | Cấu hình + Lưu ma trận phân quyền | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-001 | DOC-v1.4-01 | Đăng nhập Super Admin, vào "Phân quyền tính năng" | Tick/bỏ tick checkbox Xem/Thay đổi cho 1 role trên 1 module → nhấn "Lưu phân quyền" | Hệ thống validate, lưu DB, Toast thành công, quyền áp dụng ngay cho toàn bộ tài khoản thuộc role đó | P1 | Functional | NEW |
| SC-RBAC-002 | Super Admin luôn khóa cứng full quyền | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-002 | DOC-v1.4-01 | Bảng ma trận phân quyền | Xem cột "Super Admin" | Checkbox Xem+Sửa mọi module đều tích sẵn và disabled, không thể bỏ tích | P1 | Business Rule | NEW |
| SC-RBAC-003 | FE tự ẩn menu khi thiếu quyền Xem | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-003 | DOC-v1.4-01 | Role X không có quyền "Xem" module Y | User role X đăng nhập | Menu sidebar của module Y tự động ẩn | P1 | Business Rule | NEW |
| SC-RBAC-004 | FE ẩn/vô hiệu hóa nút khi thiếu quyền Sửa | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-003 | DOC-v1.4-01 | Role X có quyền Xem nhưng không có quyền "Thay đổi" module Y | User role X vào module Y | Các nút Thêm mới/Chỉnh sửa/Xóa/Lưu/Kích hoạt bị ẩn hoặc vô hiệu hóa | P1 | Business Rule | NEW |
| SC-RBAC-005 | BE trả 403 khi gọi API thiếu quyền | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 2 — Backend (API 403) | REQ-RBAC-003 | DOC-v1.4-01 | Role X không có quyền Ghi module Y | Gọi trực tiếp API POST/PUT/DELETE của module Y (bỏ qua UI) | Backend trả về mã lỗi 403 Forbidden | P1 | Security | NEW |
| SC-RBAC-006 | Non-SuperAdmin (Admin CMS/Biên tập viên/Viewer) không thấy menu nhóm "Quản lý hệ thống" | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-004 | DOC-v1.4-01 | Đăng nhập lần lượt Admin CMS / Biên tập viên / Viewer | Quan sát sidebar có menu nhóm "Quản lý hệ thống" (Quản lý Người dùng + Phân quyền tính năng) hay không | Cả 3 role đều KHÔNG thấy menu nhóm này (ẩn hẳn) | P1 | Business Rule | NEW |
| SC-RBAC-007 | Super Admin thấy đầy đủ + có quyền Xem+Sửa menu nhóm "Quản lý hệ thống" | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-004 | DOC-v1.4-01 | Đăng nhập Super Admin | Quan sát sidebar + mở màn Quản lý Người dùng và Phân quyền tính năng | Super Admin thấy đầy đủ menu nhóm "Quản lý hệ thống", có quyền Xem + Sửa cả 2 module | P1 | Business Rule | NEW |
| SC-RBAC-008 | Verify ma trận mặc định — hàng Landing Page (LDP) | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Ma trận phân quyền mặc định | Xem hàng "Landing Page (LDP)", đối chiếu Y/N từng cột | Super Admin Xem=Y/Sửa=Y, Admin Xem=Y/Sửa=Y, Biên tập viên Xem=Y/Sửa=Y, Viewer Xem=Y/Sửa=N | P2 | Structural | NEW |
| SC-RBAC-009 | Verify ma trận mặc định — hàng Quản lý Tin tức | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Ma trận phân quyền mặc định | Xem hàng "Quản lý Tin tức", đối chiếu Y/N từng cột | Super Admin Xem=Y/Sửa=Y, Admin Xem=Y/Sửa=Y, Biên tập viên Xem=Y/Sửa=Y, Viewer Xem=Y/Sửa=N | P2 | Structural | NEW |
| SC-RBAC-010 | Verify ma trận mặc định — hàng Quản lý Người dùng | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Ma trận phân quyền mặc định | Xem hàng "Quản lý Người dùng", đối chiếu Y/N từng cột | Super Admin Xem=Y/Sửa=Y, Admin Xem=N/Sửa=N, Biên tập viên Xem=N/Sửa=N, Viewer Xem=N/Sửa=N | P2 | Structural | NEW |
| SC-RBAC-011 | Verify ma trận mặc định — hàng Phân quyền tính năng | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Ma trận phân quyền mặc định | Xem hàng "Phân quyền tính năng", đối chiếu Y/N từng cột | Super Admin Xem=Y/Sửa=Y, Admin Xem=N/Sửa=N, Biên tập viên Xem=N/Sửa=N, Viewer Xem=N/Sửa=N | P2 | Structural | NEW |
| SC-RBAC-012 | Admin CMS không thấy menu Phân quyền | Double-Gate Validation (Ma trận phân quyền — Lớp 1 Frontend + Lớp 2 Backend) | Lớp 1 — Frontend (Sidebar & Actions, theo module đích) | REQ-RBAC-006 | DOC-v1.4-01 | Đăng nhập role Admin CMS | Xem sidebar nhóm "Phân quyền" | Menu con "Phân quyền tính năng" KHÔNG hiển thị (chỉ Super Admin thấy) | P2 | UI | NEW |
| SC-RBAC-013 | Ma trận phân quyền hiển thị đủ/đúng 4 hàng module thuộc phạm vi v1.4 | Ma trận phân quyền | Ma trận Xem/Sửa theo Role | REQ-RBAC-005 | DOC-v1.4-01 | Đang ở màn "Phân quyền tính năng", chưa thao tác gì | Xem toàn bộ bảng ma trận | Hiển thị đủ 4 hàng module thuộc phạm vi 1.3/1.4 (Landing Page (LDP)/Quản lý Tin tức/Quản lý Người dùng/Phân quyền tính năng), đúng tên, đúng thứ tự — không thiếu/thừa hàng nào | P2 | UI | NEW (gap — Field/dropdown-row completeness check, cùng lớp SC-LDP-075, phát hiện qua review-tc `review-report-v1.4-USER-RBAC.md` finding M3, xem `analyze-requirements/references/init.md` §Dropdown/Enum option-list completeness) |

#### Source Detail per Scenario

##### SC-RBAC-001 — Workflow cấu hình ma trận
**Source Quote:**
> "Bước 3: Quản trị viên thực hiện tích chọn hoặc bỏ tích các checkbox tương ứng để cấp hoặc thu hồi quyền của từng vai trò trên từng module cụ thể. Bước 4: Người dùng nhấn nút "Lưu phân quyền" ở chân trang. Bước 5: Hệ thống validate dữ liệu, lưu cấu hình ma trận phân quyền mới vào database và hiển thị Toast thông báo lưu thành công. Quyền hạn mới sẽ áp dụng lập tức cho toàn bộ tài khoản thuộc vai trò đó."

**Source Location:** `DOC-v1.4-01 §III.4.a Bước 3-5, page 15`
**Analyst Note:** Workflow lưu ma trận + áp dụng ngay lập tức (không cần user logout/login lại) — điểm quan trọng để test.

##### SC-RBAC-002 — BR01 Super Admin khóa cứng
**Source Quote:**
> "BR01 Super Admin: Vai trò **Super Admin** luôn có toàn quyền (Xem và Thay đổi) trên tất cả các module. Các checkbox quyền thuộc cột Super Admin được tích chọn sẵn và **khóa cứng (disabled)**, không cho phép thay đổi."

**Source Location:** `DOC-v1.4-01 §III.4.b BR01, page 15`
**Analyst Note:** Rule tường minh "khóa cứng (disabled)" — test cố click checkbox cột Super Admin phải không phản hồi/không đổi trạng thái.

##### SC-RBAC-003 / SC-RBAC-004 / SC-RBAC-005 — BR02 Double-Gate Validation
**Source Quote:**
> "BR02 Phân quyền hai lớp (Double-Gate Validation): *Lớp 1 (Frontend):* Dựa trên ma trận phân quyền, giao diện CMS sẽ tự động ẩn menu sidebar của module nếu người dùng không có quyền **Xem**, và ẩn/vô hiệu hóa các nút bấm hành động (Thêm mới, Chỉnh sửa, Xóa, Lưu, Kích hoạt) nếu người dùng không có quyền **Thay đổi**. *Lớp 2 (Backend API):* Mọi API tương tác với dữ liệu (GET, POST, PUT, DELETE) bắt buộc phải giải mã Token để kiểm tra đối chiếu quyền Xem/Ghi trên database trước khi xử lý. Trả về mã lỗi 403 Forbidden nếu vi phạm."

**Source Location:** `DOC-v1.4-01 §III.4.b BR02, page 15-16`
**Analyst Note:** 2 lớp bảo vệ độc lập — FE (003 ẩn menu, 004 ẩn/disable nút) và BE (005, security test bypass UI gọi thẳng API). SC-RBAC-005 là security-relevant, ưu tiên P1.

##### SC-RBAC-006 / SC-RBAC-007 — BR03 Chỉ Super Admin sửa quyền hệ thống
**Source Quote:**
> "BR03 Chỉ duy nhất Super Admin là được chỉnh sửa thông tin quyền ở phần "Quản lý hệ thống", còn lại các quyền khác sẽ disable đi không cho chỉnh sửa (bao gồm Admin CMS)"

**Source Location:** `DOC-v1.4-01 §III.4.b BR03, page 16`
**Analyst Note:** Rule minh thị "bao gồm Admin CMS" — ngay cả Admin CMS (quyền cao thứ 2) cũng không được sửa nhóm "Quản lý hệ thống" (gồm Quản lý Người dùng + Phân quyền tính năng theo ma trận §III.4.c). **2026-07-21:** tách thành 2 SC theo 2 nhánh kết quả đối lập (006 = 3 role KHÔNG thấy, dùng chung 1 SC vì cả 3 role đều verify CÙNG 1 assertion "ẩn hẳn" — equivalence class hợp lệ, không phải 3 rule độc lập; 007 = Super Admin THẤY ĐẦY ĐỦ, nhánh kết quả hoàn toàn khác) — trước đây gộp cả 4 role + 2 loại kết quả đối lập vào 1 SC-RBAC-006, vi phạm 1-SC-1-objective.

**✅ Resolved (2026-07-20, phát hiện qua review-tc R4-03 + user xác nhận):** Ban đầu suy diễn BR03 "disable đi không cho chỉnh sửa" nghĩa là Admin CMS VẪN VÀO ĐƯỢC màn Phân quyền tính năng (chỉ checkbox bị khóa) — mâu thuẫn với SC-RBAC-012 (Admin CMS không thấy menu này luôn) vì ma trận mặc định cho Admin Xem=N ở 2 module này. User xác nhận: Admin CMS **KHÔNG thấy menu** nhóm "Quản lý hệ thống" (ẩn hẳn, đúng theo BR02 Frontend gate + ma trận Xem=N); Biên tập viên/Viewer cũng như Admin CMS (đều không thấy); chỉ Super Admin thấy đầy đủ. BR03 "disable" chỉ là mô tả phòng hờ, không áp dụng cho ma trận mặc định hiện tại. Đã sửa SC-RBAC-006 (Then) + TC-RBAC-006 khớp thống nhất với SC/TC-RBAC-012.

**⚠️ Corroborate CONFLICT mới, CHƯA sửa (2026-07-30 (11), DOC-v1.4-14 `phanquyentinhnang.png`):** ảnh ma trận UI thật mới cho thấy Admin CMS có tick ĐỦ Xem+Sửa cho cả 3 hàng nhóm "Quản lý hệ thống" — mâu thuẫn trực tiếp với kết luận RESOLVED ở trên. User quyết định 2026-07-30: giữ nguyên SC-RBAC-006/007/010/011/012 như cũ (ưu tiên 2 xác nhận BA độc lập trước đó), chỉ ghi nhận mâu thuẫn mới. Xem `C-CMS-027` (OPEN) trong `MEMORY.md §6`.

##### SC-RBAC-008 / SC-RBAC-009 / SC-RBAC-010 / SC-RBAC-011 — Ma trận mặc định tham chiếu
**Source Quote:**
> "Landing Page (LDP) | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Tin tức | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Người dùng | Y | Y | N | N | N | N | N | N | Thuộc phạm vi 1.3" · "Phân quyền tính năng | Y | Y | N | N | N | N | N | N | Thuộc phạm vi 1.3" *(cột: Super Admin Xem/Sửa, Admin Xem/Sửa, Biên tập viên Xem/Sửa, Viewer Xem/Sửa)*

**Source Location:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`
**Analyst Note:** Chỉ verify 4 hàng có ghi chú "Thuộc phạm vi 1.3" (đúng scope phân tích). 6 hàng còn lại (Pages/Sections/Blocks/Menu/Banner/FAQ) đánh dấu "Ngoài phạm vi 1.3" → không viết SC riêng, xem C-CMS-002. **2026-07-21:** tách thành 4 SC theo 4 module/hàng độc lập (008 LDP/009 Quản lý Tin tức/010 Quản lý Người dùng/011 Phân quyền tính năng) — mỗi hàng là 1 module có ma trận Y/N riêng biệt, pass/fail không liên quan tới hàng khác (VD hàng LDP đúng không đảm bảo hàng Quản lý Người dùng cũng đúng). Trước đây gộp cả 4 hàng vào 1 SC-RBAC-007, vi phạm 1-SC-1-objective.

##### SC-RBAC-013 — Field/dropdown-row completeness (ma trận đủ 4 hàng module)
**Source Quote:** không có trong PRD dạng SC riêng — cùng đoạn trích §III.4.c đã dùng cho SC-RBAC-008/009/010/011 ở trên (4 hàng "Thuộc phạm vi 1.3": Landing Page (LDP)/Quản lý Tin tức/Quản lý Người dùng/Phân quyền tính năng).

**Source Location:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`
**Analyst Note:** SC-RBAC-008..011 mỗi SC chỉ verify ĐÚNG Y/N của 1 hàng riêng lẻ — không có SC nào verify bản thân bảng ma trận hiển thị ĐỦ cả 4 hàng (không thiếu/thừa hàng nào), cùng lớp gap "Field/Column/Dropdown-Option completeness" đã hóa rule vào skill sau BUG-004 (PROMO)/SC-LDP-075 (dropdown Template). **Phát hiện 2026-07-30 qua `review-tc` (finding M3, `11_tc-review/review-report-v1.4-USER-RBAC.md`):** TC_04.9 (sheet RBAC, comprehensive mode) đã được generate đúng tinh thần completeness-check nhưng KHÔNG có SC gốc chính thức đứng sau → orphan ở tầng truy vết. Bổ sung SC-RBAC-013 để TC_04.9 có SC tham chiếu, theo đúng tiền lệ SC-LDP-075.

**✅ C-CMS-002 RESOLVED (2026-07-20):** User xác nhận 6 module kia đã phát triển ở version trước, QC không join test — SC-RBAC-008..011 giữ nguyên phạm vi 4 hàng "Thuộc phạm vi 1.3".

##### SC-RBAC-012 — Admin CMS ẩn menu Phân quyền
**Source Quote:**
> "Pre-condition | Người dùng đã đăng nhập hệ thống dưới tài khoản có quyền cấu hình phân quyền (Super Admin full quyền), Admin có thể phân quyền cho các menu khác (trừ phần Quyền lý hệ thống) thì không hiển thị"

**Source Location:** `DOC-v1.4-01 §III.4 Pre-condition, page 14`
**Analyst Note:** "Quyền lý hệ thống" = typo "Quản lý hệ thống" — xác nhận Admin CMS không thấy nhóm menu "Phân quyền tính năng" (thuộc nhóm Quản lý hệ thống) dù có thể thấy/sửa các menu nội dung khác.

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| — | — | — | — | — | — | — | Không có scenario CARRIED — CMS là subsystem admin hoàn toàn mới (Landing Page/Cấu hình Tin tức/Quản lý Người dùng/RBAC), không kế thừa/trùng lặp module nào của v1.0/v1.3 |


## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | Không có scenario nào bị xóa ở v1.4 |
