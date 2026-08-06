# Coverage Gap Report — v1.4

> Tạo bởi: analyze-requirements Mode SWEEP
> Ngày: 2026-07-22 (5)
> Scope: **KHÔNG phải sweep toàn văn 3 doc chính (DOC-v1.4-01/02/03) như sweep thường lệ** — đây là sweep đối chiếu 1 nguồn bổ sung mới: `design.md` (tài liệu thiết kế/prototype "FPT CMS Admin", trong `00_input/v1.4/FPT CMS Content Management/FPT CMS Content Management (1)/`) vs REQ inventory hiện có, **giới hạn CHỈ 4 module URD đã mô tả: LDP, TAG, USER, RBAC** (theo yêu cầu user — không mở rộng sang 6 module ngoài phạm vi 1.3: Pages/Sections/Blocks/Menu/Banner/FAQ, dù design.md có đề cập đầy đủ 18 module).
> Diff base: REQ inventory hiện có (`v1.4/MEMORY.md` §4.1, 57 REQ / 119 SC — LDP 31 REQ/75 SC, TAG 8 REQ/10 SC, USER 12 REQ/22 SC, RBAC 6 REQ/12 SC)

## Tổng quan
| Chỉ số | Giá trị |
|--------|---------|
| Atomic statements quét (design.md, phần liên quan LDP/TAG/USER/RBAC) | 14 |
| COVERED (khớp REQ hiện có, không mâu thuẫn) | 6 |
| **CONFLICT — đã có REQ nhưng 2 nguồn mâu thuẫn nhau** | **3** |
| UNCOVERED — A Functional gap | **3** (2 từ design.md văn xuôi + 1 từ verify source code, xem §Verify bên dưới) |
| UNCOVERED — B NFR gap | 0 |
| UNCOVERED — C Out-of-scope (loại trừ chủ ý) | 0 |
| UNCOVERED — D Descriptive (không test được) | 3 |
| **Gap actionable (CONFLICT + A + B)** | **6** |

> **Lưu ý phương pháp:** design.md là tài liệu **thiết kế/prototype** (không phải URD chính thức từ BA) — 3 CONFLICT dưới đây KHÔNG có nghĩa URD sai, mà là 2 nguồn thông tin (BA-approved URD vs design prototype) đang mô tả khác nhau cho cùng 1 tính năng đã được URD đặc tả. Cần BA/Dev xác nhận nguồn nào là bản thiết kế cuối cùng trước khi coi đây là REQ cần sửa.

---

## 🔍 Verify bằng source code thật — 2026-07-22 (6)

> Trình duyệt Chrome (claude-in-chrome) chưa kết nối được ở phiên này nên KHÔNG click/thao tác trực tiếp trên UI render được. Thay vào đó đã đọc trực tiếp JS render logic thật trong `FPT CMS Admin.dc.html` (8775 dòng, React class component, không minify) bằng grep có chủ đích — đây là **mã nguồn thật đứng sau design.md**, độ tin cậy cao hơn suy luận từ văn xuôi/ảnh chụp. Kết quả verify 3 CONFLICT + phát hiện 1 gap mới:

### CONFLICT-01 → **✅ RESOLVED 2026-07-30 (11)** (Modal đã bị thay bằng Inline Editor — xác nhận bằng ảnh UI thật `DOC-v1.4-13`, không chỉ code prototype)
`renderUsers()` (dòng 8583): `if (this.state.userEditor !== undefined) return this.renderUserEditor(this.state.userEditor);` — nút "Sửa" (dòng 8595) chỉ `setState({ userEditor: r })`, không mở Modal nào. `renderUserEditor()` (dòng 8677) dùng `this.editorShell(...)` — đúng pattern Inline Full-Page Editor. **Phát hiện thêm quan trọng:** file vẫn còn 1 hàm `userForm(r)` (dòng 8604) dựng UI dạng Modal-content (nút "Hủy"/"Lưu" gọi `this.closeModal()`) nhưng **grep toàn file xác nhận hàm này KHÔNG được gọi ở bất kỳ đâu (dead code)** — dấu hiệu rõ ràng đây là phần code Modal **cũ, đã bị thay thế** bởi `renderUserEditor` (Inline Editor) trong lần sửa gần nhất của prototype, không phải code đang hoạt động song song. → Củng cố mạnh giả thuyết: bản thiết kế **cuối cùng, đang chạy thật** = Inline Full-Page Editor, khớp CLAUDE.md/design.md, còn chữ "Modal" trong URD (REQ-USER-002/004) nhiều khả năng là câu chữ cũ/lỏng lẻo của BA, không phải chủ đích kỹ thuật cuối. **Khuyến nghị mạnh hơn:** ưu tiên hỏi BA theo hướng "xác nhận đổi lại URD sang Inline Editor" thay vì hỏi trung lập.

### CONFLICT-02 → **XÁC NHẬN + mở rộng phạm vi** (channel selector là cơ chế thật, có nhãn "CHUYỂN KÊNH DỮ LIỆU")
`renderTopbar()` (dòng 453-479): dropdown kênh có 4 giá trị thật (`all` "Tất cả các kênh (Global)", `fpt-telecom`, `fpt-play`, `fpt-camera`), tiêu đề dropdown ghi rõ **"CHUYỂN KÊNH DỮ LIỆU"** (không phải nhãn trang trí) — persistent toàn app qua `this.state.channel`. Tuy nhiên grep toàn file cho thấy `this.state.channel` **chỉ được đọc lại ở chính 2 dòng trong renderTopbar (tô màu item đang chọn)** — KHÔNG có bất kỳ danh sách LDP/USER/TAG nào filter theo giá trị này. Kết luận: đây là **UI shell thật (không phải screenshot lỗi), nhưng CHƯA wire logic filter dữ liệu** trong prototype hiện tại — khớp với chính lời tự thú của design.md "Known Issue #7: Quan hệ kênh Topbar ↔ kênh Checkout: cần BA clarify". Re-open C-CMS-009 vẫn đúng hướng, nhưng câu hỏi nên chính xác hơn: *"Kênh Topbar là UI đặt chỗ cho tính năng tương lai (chưa cần test ở v1.4) hay sẽ wire filter LDP/User ngay trong v1.4?"*

### CONFLICT-03 → **XÁC NHẬN + phát hiện thêm mâu thuẫn NỘI BỘ trong chính prototype**
Role **"Người duyệt"** xuất hiện là 1 giá trị thật, có thể chọn được trong: filter dropdown danh sách User (dòng 8595), dropdown Vai trò của form Thêm/Sửa User (`userForm`/`renderUserEditor`, dòng 8607/8683), VÀ trong data mẫu (`USERS()` dòng 8579, user "Lê Hoàng Nam" role="Người duyệt") — không phải UI dư ngẫu nhiên như C-CMS-012 kết luận trước đó, mà được code hóa nhất quán ở ≥3 chỗ. **Nhưng:** `renderRbac()` (dòng 8695) khai `const roles = ['Super Admin', 'Admin CMS', 'Biên tập viên', 'Viewer']` — ma trận phân quyền **CHỈ có 4 cột, không có "Người duyệt"**. → Đây là **mâu thuẫn NỘI TẠI của chính prototype** (không chỉ mâu thuẫn với URD): 1 role gán được cho User nhưng không có dòng/cột permission nào trong RBAC matrix — nếu role này là thật, user mang role "Người duyệt" sẽ không rõ được cấp quyền gì. Cần BA làm rõ: (a) "Người duyệt" là role thứ 5 thật sẽ bổ sung matrix sau, hay (b) code cũ chưa dọn theo đúng BR04 (chỉ 4 role).

### GAP-A-03 — Field "Kênh vận hành" (channel) trên bản ghi User — hoàn toàn không có trong URD
**Bằng chứng code:** `USERS()` (dòng 8577-8580) mỗi user có field `channel` (FPT Telecom/FPT Play/Global/FPT Camera); hiển thị read-only tại `openUserDetail()` dòng 8666: `this.detailRow('Kênh vận hành', r.channel)`.
**Phân loại:** A — Functional (field-completeness gap, cùng lớp với BUG-004/GAP-dropdown đã phát hiện ở PROMO/LDP trước đây) · **Severity:** Medium
**Đề xuất:** REQ-USER-010 (field validation User) hiện chỉ liệt Họ tên/Email/Vai trò/Trạng thái (DOC-v1.4-01 §III.3.c) — nếu "Kênh vận hành" là field thật, cần bổ sung REQ + SC verify field này (hiển thị ở đâu, có filter theo kênh không, ai được sửa). **Lưu ý phụ:** field "Điện thoại/SĐT" trước đây kết luận "UI dư" (C-CMS-010) cũng cần soát lại nhẹ — code xác nhận `phone` CÓ trong data mẫu + hiển thị ở Detail Drawer (`this.detailRow('Điện thoại', r.phone)`) + gợi ý trong placeholder ô search ("Tìm tên / email / SĐT…"), nhưng **đúng là KHÔNG có trong form Thêm/Sửa** (`renderUserEditor` chỉ 4 field, không có SĐT) — kết luận C-CMS-010 vẫn đúng phần "form không có SĐT", nhưng chưa đúng phần "UI dư hoàn toàn" vì field này có tồn tại thật ở tầng dữ liệu + hiển thị + tìm kiếm.

> **Không tự sửa REQ nào từ phần verify này** — cùng nguyên tắc: prototype code là bằng chứng mạnh hơn ảnh chụp/văn xuôi, nhưng vẫn không có thẩm quyền ngang URD đã BA duyệt. Route fix giữ nguyên bảng "Route fix" cuối file, cập nhật thêm dòng GAP-A-03.

---

## ⚠️ CONFLICT — design.md mâu thuẫn với REQ đã có (ưu tiên xử lý trước Gap A)

### CONFLICT-01 — Cơ chế Sửa/Thêm tài khoản User: Modal (URD) vs Inline Full-Page Editor (design.md)
**Source Quote (design.md, CLAUDE.md — rule global bắt buộc):**
> "Never use Drawer for Editing... Do NOT use: Right Drawer / Left Drawer / **Modal Dialog** / Popup Form for Create or Edit operations. The default editing experience is always the Inline Full-Page Editor."

**Source Location:** `design.md §1 "Editing Pattern"` + `CLAUDE.md §1` (cùng nội dung, 2 file)

**Mâu thuẫn với REQ đã có:**
> REQ-USER-002 (Source Quote gốc, DOC-v1.4-01 §III.3.a Bước 4-5): "click nút "✏ Sửa"... Hệ thống hiển thị **Modal** "Chỉnh sửa Profile & Tài khoản"... nhấn "Lưu"." — REQ-USER-004 (Bước 7): "click "+ Thêm người dùng mới"... nhập thông tin... click "Lưu"" (cùng luồng Modal).

**Phân loại:** CONFLICT · **Severity:** **High** — toàn bộ 9 SC/TC hiện có của USER (SC-USER-004/006/007/008/009/010/015/016/017/018/019, Screen "Modal Thêm/Sửa Người dùng") được viết dựa trên UI Modal. Nếu dev triển khai đúng theo rule global của design.md (Inline Full-Page Editor), toàn bộ bước thao tác trong TC ("hệ thống hiển thị Modal...") sẽ sai với UI thật.
**Đề xuất:** KHÔNG tự sửa REQ. Cần BA/Dev xác nhận: (a) URD Modal vẫn là chuẩn cho USER (design.md rule không áp dụng module này — ngoại lệ), HOẶC (b) design.md thắng (URD sẽ update sang Inline Editor) → nếu (b), route qua `/analyze-requirements --update` sửa REQ-USER-002/004 + regenerate 9 TC liên quan.
**Analyst Note:** TAG cũng dùng Modal ("+ Thêm Thông tin hay mới" → Modal nhỏ chọn Tag) nhưng đây chỉ là bước **chọn** trước khi điều hướng sang trang cấu hình chi tiết riêng (không phải form Sửa/Tạo chính) — ít xung đột hơn USER, không liệt kê thành CONFLICT riêng nhưng đáng lưu ý nếu BA quyết định áp rule "no Modal" triệt để.

**✅ RESOLVED (2026-07-30 (11)):** User bổ sung 8 ảnh screenshot UI thật (`DOC-v1.4-13`, `nguoidung5.png` Sửa/`nguoidung7.png` Thêm) — khác design prototype (code demo), đây là ảnh chụp UI thật. Cả 2 màn đều **full-page, có breadcrumb "← Quay lại | Chỉnh sửa: [Tên] Profile & Tài khoản"**, không có overlay/dialog nào — khớp 100% phương án (b) Inline Full-Page Editor. User xác nhận đổi REQ-USER-002/004 + Screen "Modal Thêm/Sửa Người dùng" → "Sửa/Thêm Người dùng (Inline Full-Page Editor)". Đã cập nhật `user/MEMORY.md` (C-CMS-025) + `user/test_scenario_map.md` (SC-USER-004/006 Lifecycle→MODIFIED, wording sửa). **⚠️ Downstream: `/generate-tc --version v1.4 --module USER --regenerate` rồi `/review-tc --recheck --module USER`** (23 TC hiện có, review 99/100 STALE phần Screen/wording liên quan Modal).

---

### CONFLICT-02 — Bộ chọn Kênh (Topbar) — "chỉ 1 kênh" (đã resolve C-CMS-009) vs 3 kênh cố định trong design.md
**Source Quote (design.md):**
> "Logo FPT... + channel pill + breadcrumb + Avatar user. Channel dropdown: 3 kênh FPT Telecom / FPT Play / FPT Camera."

**Source Location:** `design.md §4 "App Shell Layout" — Topbar`

**Mâu thuẫn với Clarification đã resolve:**
> C-CMS-009 (đã RESOLVED 2026-07-20 (3)): "'KÊNH: FPT Telecom' selector xuất hiện mọi màn CMS... User xác nhận: **bỏ, version hiện tại chỉ có 1 kênh**, không cần test đa kênh."

**Phân loại:** CONFLICT / Re-open candidate · **Severity:** Medium — design.md mô tả channel dropdown là thành phần **cố định toàn hệ thống** (topbar, hiển thị trên MỌI màn kể cả LDP/USER/RBAC), có 3 giá trị cụ thể — không phải UI dư đơn lẻ như 1 ảnh chụp trước đây. Bản thân design.md tự liệt "Quan hệ kênh Topbar ↔ kênh Checkout: cần BA clarify" là Known Issue **CHƯA GIẢI QUYẾT** (không phải đã fix) — cho thấy chính tác giả design cũng chưa chốt được câu hỏi này.
**Đề xuất:** Re-open C-CMS-009 (đừng chỉnh trực tiếp) — hỏi lại BA 1 câu: "Kênh Topbar đa-kênh có ảnh hưởng nội dung/danh sách LDP hoặc phân quyền User hiển thị không, hay chỉ là UI shell không tác động dữ liệu?" Nếu có ảnh hưởng → cần REQ mới cho LDP/USER filter theo kênh.
**Analyst Note:** Corroborate qua chính design.md §12 Known Issue #7.

---

### CONFLICT-03 — Role "Người duyệt" — "UI dư, không phải role thật" (đã resolve C-CMS-012) vs Known Issue "chưa có trong RBAC matrix"
**Source Quote (design.md):**
> "6 | Vai trò "Người duyệt": chưa có trong RBAC matrix | Medium" *(bảng §12 Known Issues / Cần làm tiếp)*

**Source Location:** `design.md §12 "Known Issues / Cần làm tiếp"`, dòng #6

**Mâu thuẫn với Clarification đã resolve:**
> C-CMS-012 (đã RESOLVED 2026-07-20 (3)): "Role 'Người duyệt' xuất hiện trên UI thật — role thứ 5 ngoài '4 role cơ bản' (BR04)? User xác nhận: **UI bị dư**, không phải role thật — giữ nguyên đúng 4 role."

**Phân loại:** CONFLICT / Re-open candidate · **Severity:** Low-Medium — design.md liệt "Người duyệt" như một **việc CẦN LÀM TIẾP** (chưa hoàn thành, không phải artifact bỏ đi), ngụ ý role này có thể là dự định thật của đội thiết kế, chỉ chưa kịp đưa vào RBAC matrix — khác hẳn kết luận "UI mockup thừa" trước đó.
**Đề xuất:** Re-confirm với BA: "Người duyệt" có phải role thứ 5 sẽ bổ sung version sau không, hay design.md liệt nhầm (kế thừa từ mockup cũ chưa dọn)? Không tự sửa REQ-USER-008/RBAC matrix cho tới khi có xác nhận.

---

## Gap loại A — Functional (cần thêm REQ + SC + TC, nếu BA xác nhận đây là hành vi thật)

### GAP-A-01 — Row-click mở Detail Drawer (read-only) cho bảng danh sách LDP/TAG/USER — chưa có SC nào test
**Source Quote:**
> "When a user clicks a row inside any table: Open a Right Side Drawer... Display all information of the selected record. Content is read-only... Clicking anywhere on a row should: Open the Detail Drawer, Preserve table scroll position, Keep current filters, Keep sorting state, Keep pagination state." + "The interaction flow must always follow this sequence: Table → Click Row → Read-Only Detail Drawer → Click 'Edit' → Navigate to Inline Full-Page Editor..."

**Source Location:** `CLAUDE.md §2 "View Pattern"` + `§3 "Table Interaction"` + `§4 "Editing Flow"` (rule global, "apply to every table across the system")

**Phân loại:** A — Functional · **Severity:** Medium → **nâng bằng chứng thành CONFIRMED cho riêng USER (xem verify code 2026-07-22 (6))**
**Đề xuất:** Nếu dev xác nhận áp dụng pattern này cho LDP/TAG/USER (RBAC tự loại trừ — xem Analyst Note) → REQ-LDP-032 + REQ-TAG-009 + REQ-USER-013 (mới) + ~3-6 SC (verify click-row mở Drawer read-only, giữ filter/sort/pagination, nút "Sửa" trong Drawer điều hướng đúng Inline Editor/Modal).
**Analyst Note:** URD hiện tại (REQ-LDP-029 danh sách LDP, REQ-USER-001 danh sách User, TAG "Trang cấu hình chi tiết") chỉ mô tả Sửa/Xóa qua **icon hành động trên dòng** — không nhắc gì đến việc click-vào-dòng (ngoài icon) mở 1 Drawer xem trước read-only. RBAC tự loại trừ khỏi rule này — chính design.md §7.7 xác nhận "Không có Detail Drawer hay Inline Editor — edit trực tiếp trên matrix", khớp với REQ-RBAC-001 hiện có (không phải gap). **✅ Verify code 2026-07-22 (6) — CONFIRMED cho USER:** `this.tbl(columns, ..., r => this.openUserDetail(r))` (dòng 8598) — row click gọi thật `openUserDetail()` → `openDrawer()` read-only (Họ tên/Email/Điện thoại/Vai trò/Kênh vận hành/Trạng thái/Đăng nhập gần nhất) → nút "Chỉnh sửa" trong footer Drawer mới `setState({ userEditor: r })` điều hướng sang Inline Editor — đúng 100% chuỗi `Table → Click Row → Drawer read-only → Edit → Inline Editor` mà design.md mô tả. **✅ Verify code 2026-07-22 (7) — CONFIRMED thêm cho LDP:** dòng 3978 `onClick: () => this.openLdpDetailDrawer(r)` trên mỗi `<tr>` bảng danh sách LDP → `openLdpDetailDrawer()` (dòng 4021) mở Drawer read-only (Tên chiến dịch/URL/Mục tiêu/Thời gian hiệu lực/Lần sửa cuối+người sửa/Trạng thái) → nút "Chỉnh sửa" (dòng 4037) mới `setState({ ldpView: 'form', ldpStep: 2, ldpEditRow: r, ... })` điều hướng sang form nhiều bước (Inline Editor, KHÔNG phải Modal) — đúng cùng pattern như USER. Đây không còn là "gap kiểu bổ sung UI-completeness cần xác nhận có prototype hay không" nữa — **prototype đã có, đã code hóa đầy đủ cho cả USER và LDP**, chỉ URD/SC chưa mô tả. TAG chưa kiểm code tương ứng (ngoài phạm vi thời gian phiên này) — khuyến nghị verify tương tự trước khi viết REQ-TAG-009.

### GAP-A-02 — Kéo-thả sắp xếp lại thứ tự Section TRONG 1 LDP đã tồn tại (reorder, không phải lúc tạo mới) — chưa có SC riêng
**Source Quote:**
> "Mỗi template có danh sách sections (drag-drop order)." + (Known Issues) "4 | Drag-and-drop: UI placeholder — cần implement thực | High"

**Source Location:** `design.md §7.4 "Landing Page (ldp)"` + `§12 Known Issues` dòng #4

**Phân loại:** A — Functional · **Severity:** Low → **nâng lên Medium, xem verify code (feature đã hoạt động thật, không còn là placeholder)**
**Đề xuất:** Thêm 1 SC độc lập cho LDP: mở 1 LDP **đang sửa** (đã có ≥2 section), kéo-thả đổi thứ tự 2 section, Lưu, verify thứ tự lưu đúng + hiển thị đúng thứ tự đó khi xem lại/khi render ra trang thật.
**Analyst Note:** KHÔNG phải gap hoàn toàn mới — `test_scenario_map.md` dòng SC-LDP-002 đã có bước "Kéo thả/click '+' thêm section từ list component bên trái, **sắp xếp thứ tự**, nhấn 'Lưu nháp'" nhưng đây chỉ là 1 bước lồng trong luồng **tạo mới** (REQ-LDP-001), không phải SC độc lập verify: (a) đổi thứ tự trên 1 LDP **đã tồn tại**, (b) thứ tự đúng khi render ra site thật (khác preview trong editor). **✅ Verify code 2026-07-22 (7):** design.md tự liệt "Priority High, UI placeholder — cần implement thực" (Known Issue #4) nhưng đọc code thật lại thấy logic reorder đã **hoạt động đầy đủ, không phải placeholder** — dòng 4300-4304 (`ldpSecDragIdx`, section list trong custom builder) và dòng 4415 (`onDrop`: `cs.splice(from,1)` rồi `cs.splice(to,0,itm)` — đúng thao tác hoán đổi vị trí mảng thật, có state update). Nghĩa là: (a) design.md có thể đã lỗi thời so với code hiện tại (tính năng đã xong nhưng chưa cập nhật lại Known Issues), HOẶC (b) reorder chỉ hoạt động ở client-state (chưa chắc persist đúng khi Lưu/reload — cần test thật để biết). → càng củng cố cần thêm SC riêng verify sau "Lưu" thứ tự có giữ đúng không, thay vì chỉ tin code render đẹp trên UI. **Bổ sung phạm vi 2026-08-03 (`DOC-v1.4-16 §6.4/7.4/8.4`, URD mới):** phát hiện thêm 1 vị trí drag-reorder KHÁC — bên trong component "Card gói cước"/"Card combo thiết bị" (Screen Tạo/Sửa LDP), mỗi tab có nhãn "N combo/gói · Kéo để sắp xếp" cho phép kéo-thả đổi thứ tự CÁC GÓI/COMBO hiển thị trong 1 tab (khác hẳn kéo-thả đổi thứ tự SECTION mà gap này đang nói tới — đây là reorder ở cấp PRODUCT/COMBO, độ chi tiết sâu hơn 1 mức). Vẫn giữ nguyên đề xuất "chỉ phát hiện, không tự tạo SC" của SWEEP mode — ghi nhận thêm phạm vi để khi BA/dev xác nhận viết SC reorder section (REQ-LDP-001/002), cân nhắc viết thêm 1 SC song song cho reorder product/combo trong Block "Component Card gói cước tiêu chuẩn"/"Component Card combo thiết bị" (`ldp/test_scenario_map.md`).

---

## Loại C — Out-of-scope (xác nhận loại trừ có chủ ý)
*(Không có — sweep này giới hạn 4 module LDP/TAG/USER/RBAC theo yêu cầu user; mọi nội dung design.md thuộc 6 module ngoài phạm vi [Pages/Sections/Blocks/Menu/Banner/FAQ/Dashboard/SKU/Checkout/Payment...] bị loại khỏi phạm vi quét ngay từ đầu, không tính vào 14 atomic statements ở trên.)*

## Loại D — Descriptive (đã xét, không actionable)
| Statement | Source Location | Ghi chú |
|-----------|-----------------|---------|
| "Ma trận: 3 nhóm module × 4 vai trò × 2 quyền" | `design.md §7.7` | Mô tả cách nhóm hiển thị (3 nhóm chức năng lớn: Sản phẩm/Nội dung/Hệ thống) — không mâu thuẫn nội dung ma trận thật (10 module row, 4/10 thuộc scope v1.4 theo REQ-RBAC-005), chỉ là cách trình bày UI, không kiểm-thử-được như 1 business rule riêng. |
| Status Badge mapping (active/draft/inactive/locked/global/custom → màu) | `design.md §8` | Component dùng chung nhiều module (SKU/PROMO/User...), không phải đặc tả riêng cho 4 trạng thái LDP (Đang chạy/Hết hạn/Nháp/Tạm ẩn theo BR11) hay trạng thái User (Hoạt động/Tạm khóa theo BR02) — URD không quy định màu badge cụ thể nên không có gì để đối chiếu/kiểm thử. |
| "Upload ảnh: chưa nối storage — cần CDN config" (Known Issue #3) | `design.md §12` | Trạng thái sẵn sàng kỹ thuật của prototype (backend chưa nối), không phải thiếu requirement — REQ-LDP-006 (OG Image upload) đã đủ đặc tả rule định dạng/dung lượng. Ghi nhận rủi ro môi trường, không phải gap yêu cầu. |

## Route fix
| Gap | Skill | Lệnh đề xuất |
|-----|-------|--------------|
| CONFLICT-01 (Modal vs Inline Editor, USER) | **✅ RESOLVED 2026-07-30 (11)** — đã sửa REQ-USER-002/004 + Screen (xem `user/MEMORY.md` C-CMS-025) | **Còn lại:** `/generate-tc --module USER --regenerate` rồi `/review-tc --recheck --module USER` |
| C-CMS-027 mới (Admin CMS quyền "Quản lý hệ thống", RBAC) | Hỏi BA trước | Ảnh UI mới `DOC-v1.4-14` mâu thuẫn REQ-RBAC-004 đã chốt — user quyết định 2026-07-30 giữ nguyên REQ, chỉ ghi Clarification OPEN (xem `rbac/MEMORY.md` C-CMS-027 + `rbac/risk_assessment.md` RISK-CMS-23). Route: vibe-test account Admin CMS thật trên STG để phân giải dứt điểm. |
| CONFLICT-02 (Kênh Topbar) | Hỏi BA trước | `/analyze-requirements --update "BA xác nhận quan hệ kênh Topbar ↔ dữ liệu LDP/User"` (re-open C-CMS-009) |
| CONFLICT-03 (Role "Người duyệt") | Hỏi BA trước | `/analyze-requirements --update "BA xác nhận Người duyệt là role thật hay UI cũ"` (re-open C-CMS-012) |
| GAP-A-01 (Detail Drawer) | Hỏi BA/Dev xác nhận trước khi viết REQ | `/analyze-requirements --update "thêm REQ Detail Drawer cho danh sách LDP/TAG/USER"` → `/generate-tc --module LDP,TAG,USER` |
| GAP-A-02 (Reorder section) | analyze-requirements + generate-tc | `/analyze-requirements --update "thêm SC reorder section LDP đã tồn tại"` → `/generate-tc --module LDP` |
| GAP-A-03 (Field "Kênh vận hành" User) | Hỏi BA trước | `/analyze-requirements --update "BA xác nhận field Kênh vận hành có thật trên User, bổ sung REQ-USER-010"` → `/generate-tc --module USER` |

> SWEEP chỉ phát hiện. Vá phải qua Mode UPDATE (thêm/sửa REQ/SC) + generate-tc (thêm/sửa TC), sau đó `/review-tc --recheck` + `/health-check --full`. **3 CONFLICT nên hỏi BA TRƯỚC khi chỉnh sửa bất kỳ REQ nào** — design.md là tài liệu thiết kế, không có thẩm quyền ngang URD đã được BA duyệt.

---

## 🔁 Re-verify lần 2 — 2026-07-22 (8)

> User yêu cầu "mở lại design" + "phân tích lại CMS v1.4" — đọc lại trực tiếp `FPT CMS Admin.dc.html` (không qua Chrome extension, grep có chủ đích tương tự lần verify code 2026-07-22 (6)) độc lập với phiên trước, không mang theo context cũ khi bắt đầu đọc.

**CONFLICT-01/02/03: corroborate lại đúng y kết luận cũ, KHÔNG có thông tin mới.** Đọc lại `openUserDetail()`/`renderUserEditor()`/`userForm()` (dead code) cho CONFLICT-01, `renderTopbar()`/`this.state.channel` cho CONFLICT-02, `USERS()`/`renderRbac()` roles cho CONFLICT-03 — tất cả khớp 100% với ghi nhận trước đó. Giữ nguyên OPEN, chờ BA — KHÔNG tạo clarification trùng lặp trong `MEMORY.md`/`requirement_traceability.md` cho 3 CONFLICT này (chỉ thêm dòng corroborate 1 câu tại REQ-USER-002/Screen "Modal Thêm/Sửa Người dùng" trong `test_scenario_map.md`, trỏ về đúng CONFLICT-01 này).

**2 finding mới, ngoài phạm vi 2 lần sweep trước (chưa từng phát hiện):**

### NEW-01 — RBAC: "Cấu hình Thông tin hay" (TAG) là hàng ma trận RIÊNG trong code, tách khỏi "Quản lý Tin tức"
Hàm `RBAC()` định nghĩa nhóm "BÀI VIẾT & NỘI DUNG" gồm 3 hàng riêng: `['Quản lý Tin tức', 'Quản lý FAQ', 'Cấu hình Thông tin hay']` — khác PRD (chỉ 1 hàng "Quản lý Tin tức", không liệt TAG riêng). Logic Viewer trong `renderRbac()` loại trừ "Thông tin hay" bằng 1 điều kiện regex riêng biệt (`|Thông tin hay|`), tách hẳn khỏi điều kiện của "Quản lý Tin tức" — code coi đây là 2 permission-target độc lập. Đã ghi thành `C-CMS-015` (OPEN, non-blocking) trong `MEMORY.md §6` + `requirement_traceability.md §3` — route fix: hỏi BA trước khi thêm SC-RBAC mới cho TAG (không tự suy đoán giá trị Y/N).

### NEW-02 — SC-LDP-075: dropdown filter Template có 7 giá trị (không phải 6 như đã viết ban đầu) — ⚠️ REVERTED 2026-07-23
Code dropdown filter Template ở danh sách LDP liệt kê tường minh 7 giá trị: "Tất cả template" + 5 template chuẩn + **"Custom HTML"** (giá trị thứ 7, tương ứng luồng tạo LDP bằng component tùy biến — không phải 1 trong 5 template chuẩn nhưng vẫn là 1 filter value hợp lệ). Ban đầu (2026-07-22 (6)) coi đây KHÔNG phải conflict với URD (SC-LDP-075 vốn là SC gap-filling không có nguồn PRD) → đã sửa ngay expected result 6→7 mục, không qua BA.

**⚠️ REVERTED (2026-07-23):** User yêu cầu tổng hợp câu hỏi cần BA xác nhận cho LDP — trong lúc rà lại, user phát hiện chính design prototype `DOC-v1.4-04` có **nhiều chỗ CHƯA cập nhật đúng** (không đồng bộ hệ thống thật). Quyết định: hạ độ tin cậy nguồn này xuống mức "chỉ tham khảo", **không tự sửa REQ/SC dựa vào nó nữa — kể cả case tưởng như "đủ rõ ràng, không cần hỏi BA"** như NEW-02 này. Đã revert SC-LDP-075 về 6 mục như cũ. Bài học rút ra: dropdown option-list lấy từ 1 prototype demo (`options: [...]` hard-code trong React state) không đủ để khẳng định đây là spec sản phẩm thật — cần verify qua BA hoặc UI thật trên STG trước khi coi là "bằng chứng không cần hỏi".

**Route fix bổ sung (cập nhật 2026-07-23):**
| Gap | Skill | Lệnh đề xuất |
|-----|-------|--------------|
| NEW-01 / C-CMS-015 (RBAC hàng TAG riêng) | **Tạm hoãn** — user quyết định 2026-07-23 gộp chung với 4 câu hỏi LDP khác, chưa route đi đâu | Khi cần lại: `/analyze-requirements --update "BA xác nhận Cấu hình Thông tin hay có hàng ma trận RBAC riêng + giá trị Y/N mặc định"` → nếu có → `/generate-tc --module RBAC` |
| NEW-02 / C-CMS-016 (dropdown 7 mục) | **Đã revert, không route đi đâu nữa** cho tới khi có nguồn tin cậy hơn design prototype | Không cần lệnh gì thêm — 6 mục giữ nguyên khớp TC-MASTER hiện có |
| C-CMS-006 (message lỗi URL trùng) | Tạm hoãn | Câu hỏi LDP #1 trong đợt tổng hợp 2026-07-23 |
| C-CMS-014 (maxlength cụ thể 3 field LDP) | Tạm hoãn | Câu hỏi LDP #2 trong đợt tổng hợp 2026-07-23 |
| CONFLICT-02 (kênh Topbar ↔ LDP) | Tạm hoãn | Câu hỏi LDP #3 trong đợt tổng hợp 2026-07-23 |
| GAP-A-01 (Detail Drawer LDP) | Tạm hoãn | Câu hỏi LDP #4 trong đợt tổng hợp 2026-07-23 |
| GAP-A-02 (Reorder section LDP) | Tạm hoãn | Câu hỏi LDP #5 trong đợt tổng hợp 2026-07-23 |

> **⚠️ Ghi chú độ tin cậy nguồn (2026-07-23, áp dụng cho toàn bộ file này):** user xác nhận design prototype `DOC-v1.4-04` có nhiều chỗ chưa cập nhật đúng so với hệ thống thật. Mọi CONFLICT/GAP-A/finding trong file này (kể cả những mục trước đây đánh giá "độ tin cậy cao" sau khi verify code) **giữ nguyên trạng thái OPEN/chưa áp dụng**, KHÔNG tự ý nâng cấp thành RESOLVED chỉ vì có "bằng chứng code" — cần xác nhận qua BA hoặc UI thật trên STG trước khi hành động tiếp.

---

## 🔁 Re-verify lần 3 — 2026-07-30 (11)

> User bổ sung 10 ảnh screenshot UI thật (KHÁC design prototype `DOC-v1.4-04` — đây là ảnh chụp UI, không phải code demo): 8 ảnh module USER (`DOC-v1.4-13`) + 2 ảnh module RBAC (`DOC-v1.4-14`). Đủ điều kiện "UI thật trên STG/build thật" theo đúng yêu cầu độ tin cậy đã chốt ở ghi chú trên (2026-07-23) — khác hẳn design prototype (chỉ code demo).

**CONFLICT-01 → ✅ RESOLVED.** Ảnh `nguoidung5.png`/`nguoidung7.png` xác nhận dứt điểm màn Sửa/Thêm User là Inline Full-Page Editor (full-page, breadcrumb "← Quay lại"), không phải Modal. User xác nhận đổi REQ-USER-002/004 + Screen. Đã áp dụng vào `user/MEMORY.md`/`test_scenario_map.md`/`requirement_traceability.md` (C-CMS-025). Downstream: cần regenerate TC USER.

**CONFLICT-03 (Role "Người duyệt") → vẫn giữ kết luận cũ (UI dư), không đổi.** Role này tiếp tục xuất hiện trong ảnh mới (`nguoidung2.png` dropdown filter + data mẫu) nhưng user quyết định 2026-07-30 KHÔNG đổi kết luận — vẫn coi là UI/data dư, giữ 4 role theo BR04. Corroborate note thêm vào `user/MEMORY.md` (C-CMS-012).

**NEW-01 / C-CMS-015 (RBAC hàng TAG riêng) → corroborate mạnh thêm bởi nguồn độc lập (ảnh UI thật), vẫn giữ OPEN.** Ảnh `phanquyentinhnang.png` xác nhận đúng y kết luận NEW-01 (3 hàng riêng trong nhóm "BÀI VIẾT & NỘI DUNG", Viewer bị loại trừ hoàn toàn ở hàng TAG) — nguồn thứ 2 độc lập khớp code prototype. User quyết định 2026-07-30: vẫn chưa đủ để tự thêm SC (chờ BA xác nhận chính thức giá trị 4 role), giữ OPEN.

**NEW-03 (mới, RBAC) — Admin CMS có quyền Sửa nhóm "Quản lý hệ thống" theo ảnh mới, mâu thuẫn REQ-RBAC-004 đã chốt 2 lần độc lập trước đó.** Ảnh `phanquyentinhnang.png` cho thấy cột Admin CMS tick ĐỦ Xem+Sửa cho 3 hàng "Quản lý Vai trò"/"Quản lý Người dùng"/"Phân quyền tính năng" — ngược hẳn với REQ-RBAC-004 (BR03: chỉ Super Admin sửa được, Admin CMS disable, đã xác nhận qua BA comment thật `[C64]/[C65]` + user chat 2026-07-20). User quyết định 2026-07-30: **giữ nguyên REQ-RBAC-004 như cũ** (tin 2 xác nhận BA độc lập cũ hơn 1 ảnh đơn lẻ mới), chỉ ghi Clarification mới `C-CMS-027` (OPEN) + `RISK-CMS-23` (High, cần vibe-test xác minh khi có account Admin CMS thật trên STG).

**Route fix bổ sung (2026-07-30 (11)):**
| Gap | Skill | Lệnh đề xuất |
|-----|-------|--------------|
| CONFLICT-01 (Modal vs Inline Editor) | ✅ Đã áp dụng | `/generate-tc --version v1.4 --module USER --regenerate` → `/review-tc --recheck --module USER` |
| C-CMS-027 (Admin CMS quyền hệ thống, RBAC) | Chờ vibe-test hoặc BA xác nhận | Khi có account Admin CMS thật trên STG: `/vibe-test --module RBAC` verify SC-RBAC-006/007/010/011/012 thật. Nếu confirm theo ảnh mới → `/analyze-requirements --update "BA xác nhận Admin CMS được Sửa nhóm Quản lý hệ thống"` |
| C-CMS-015 (RBAC hàng TAG riêng) | Vẫn tạm hoãn (theo quyết định user 2026-07-23, dù đã có thêm bằng chứng) | Khi cần lại: `/analyze-requirements --update "BA xác nhận Cấu hình Thông tin hay có hàng ma trận RBAC riêng + giá trị Y/N mặc định"` |
