# Test Scenario Map — v1.4 (module TAG — Cấu hình thông tin hay)

> Tách từ `test_scenario_map.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30, theo yêu cầu user tách CMS thành các folder module riêng (LDP/TAG/USER/RBAC), đối xứng với `phonggiaodich/`. Lịch sử phân tích đầy đủ trước khi tách: xem `../MEMORY.md` (bản CMS gộp cũ, giữ lại làm index).

## Tổng quan
- Tổng số scenarios: 10 (NEW: 10, MODIFIED: 0, CARRIED: 0). Không có SC nào bị tách/renumber (module duy nhất không vi phạm 1-SC-1-Objective, xem `../MEMORY.md §10`).
- Phân bổ priority: P1: 4 | P2: 5 | P3: 1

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


### Module TAG — Cấu hình thông tin hay

#### Screen: Form cấu trúc Trang (Quản lý Trang)

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể — chỉ 1 field "Tag tin tức" dropdown, không đủ 2 field để tách Block):** SC-TAG-001

#### Screen: Danh sách Cấu hình Thông tin hay

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể — chỉ 1 hành động "+Thêm Thông tin hay mới" dẫn sang màn khác):** SC-TAG-002

#### Screen: Trang cấu hình chi tiết Tag

##### Block: Quản lý SKU liên kết (Chips + Modal)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Danh sách SKU liên kết (Chips) | Nút xóa nhanh "×" trên từng chip |
| 2 | Nút "Quản lý SKUs" | Mở Advanced SKU Selector Modal (search + filter loại dịch vụ + tick chọn) |
| 3 | Nút "Lưu cấu hình" | Validate bắt buộc chọn ≥1 SKU |
| 4 | Giới hạn 1 Tag/Trang hoặc SKU (BR01) | Gán Tag thứ 2 → thay thế, không cộng dồn |
| 5 | Hoàn tác kế thừa khi gỡ SKU (BR04) | Gỡ SKU khỏi danh sách liên kết → tự quay lại thừa kế tag Trang cha |

**Source Quote #1 (workflow):**
> "Bước 4: Giao diện trang cấu hình chi tiết bao gồm 2 cột: -Hệ thống hiển thị danh sách các SKU đang liên kết dưới dạng Chips kèm nút xóa nhanh ✕. Vận hành nhấn nút "Quản lý SKUs" để mở modal chọn SKU nâng cao (Advanced SKU Selector Modal). Vận hành tìm kiếm, lọc theo loại dịch vụ và tick chọn các SKU muốn gán tag bài viết -> Nhấn "Xác nhận chọn" để đưa vào danh sách liên kết. Bước 5: Người dùng nhấn nút "Lưu cấu hình"... Hệ thống kiểm tra dữ liệu (bắt buộc chọn ít nhất 1 SKU)..."

**Source Location #1:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 4-5, page 11`

**Source Quote #2 (BR01 + BR04):**
> "BR01 Giới hạn số lượng Tag: Mỗi trang hoặc mỗi SKU chỉ cho phép ánh xạ đến duy nhất 01 Tag tin tức..." "BR04 Hoàn tác kế thừa khi gỡ SKU: Khi một SKU bị gỡ bỏ khỏi cấu hình Thông tin hay riêng biệt..., hệ thống sẽ tự động hoàn tác và cho SKU đó quay lại thừa kế..."

**Source Location #2:** `DOC-v1.4-01 §III.2.b BR01 & BR04, page 11`

**Scenarios liên quan:** SC-TAG-003, SC-TAG-007, SC-TAG-008, SC-TAG-009, SC-TAG-010

#### Screen: Trang chi tiết SKU (ngoài website)

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể — verify nội dung hiển thị theo cơ chế Override BR02, không phải 1 khu vực UI cấu hình cụ thể):** SC-TAG-004, SC-TAG-005

#### Screen: Quản lý Tin tức

**Scenarios áp dụng chung cho cả Screen (không thuộc Block nào cụ thể):** SC-TAG-006


## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### Module TAG — Cấu hình thông tin hay

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-TAG-001 | Logic 1 — Tag chung cho Trang | Form cấu trúc Trang (Quản lý Trang) | — | REQ-TAG-001 | DOC-v1.4-01 | Đang sửa cấu trúc 1 Trang, tìm field "Tag tin tức" | Chọn 1 Tag từ Dropdown → nhấn Lưu | Trang lưu thành công + website cập nhật hiển thị bài viết gắn tag đó | P1 | Functional | NEW |
| SC-TAG-002 | Logic 2 — Cấu hình riêng theo SKU | Danh sách Cấu hình Thông tin hay | — | REQ-TAG-002 | DOC-v1.4-01 | Ở menu "Quản lý Tin tức" > "Cấu hình Thông tin hay" | Nhấn "+ Thêm Thông tin hay mới" → chọn Tag có sẵn từ dropdown → "Xác nhận" | Chuyển hướng vào thẳng Trang cấu hình chi tiết của Tag đó | P1 | Functional | NEW |
| SC-TAG-003 | Giới hạn 1 Tag/trang hoặc SKU | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-003 | DOC-v1.4-01 | 1 trang/SKU đã có 1 Tag được ánh xạ | Cố gán thêm Tag thứ 2 cho cùng trang/SKU | Hệ thống chỉ cho phép duy nhất 1 Tag (thay thế, không cộng dồn) | P2 | Business Rule | NEW |
| SC-TAG-004 | Override: SKU có tag riêng ưu tiên | Trang chi tiết SKU (ngoài website) | — | REQ-TAG-004 | DOC-v1.4-01 | SKU X đã được gán tag riêng qua Tags Mapping (Logic 2) | Xem trang chi tiết gói SKU X ngoài website | Hiển thị bài viết theo tag riêng của SKU X, KHÔNG theo tag trang mẫu cha | P1 | Business Rule | NEW |
| SC-TAG-005 | Không override: SKU thừa kế trang cha | Trang chi tiết SKU (ngoài website) | — | REQ-TAG-004 | DOC-v1.4-01 | SKU Y KHÔNG có tag riêng nào được gán | Xem trang chi tiết gói SKU Y ngoài website | Hiển thị bài viết theo tag của trang mẫu <product-type>/detail (thừa kế) | P2 | Business Rule | NEW |
| SC-TAG-006 | Tự động liên kết bài viết mới theo tag | Quản lý Tin tức | — | REQ-TAG-005 | DOC-v1.4-01 | Trang/SKU đã cấu hình tag X | Tạo bài viết mới ở "Quản lý Tin tức", gán tag X | Bài viết tự động xuất hiện trên trang/SKU liên kết tag X, theo thời gian mới nhất lên đầu (trong 5 bài mới nhất) | P2 | Functional | NEW |
| SC-TAG-007 | Hoàn tác kế thừa khi gỡ SKU | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-006 | DOC-v1.4-01 | SKU Z đang có cấu hình tag riêng (ghi đè tag trang cha #internet bằng #khuyen-mai) | Gỡ SKU Z khỏi danh sách liên kết của tag #khuyen-mai | SKU Z tự động hoàn tác, quay lại hiển thị theo tag của Trang cha (#internet) | P1 | Business Rule | NEW |
| SC-TAG-008 | Advanced SKU Selector Modal | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-007 | DOC-v1.4-01 | Trang cấu hình chi tiết Tag, nhấn "Quản lý SKUs" | Modal mở → tìm kiếm/lọc theo loại dịch vụ → tick chọn SKU → "Xác nhận chọn" | SKU được thêm vào danh sách liên kết dạng Chips | P2 | Functional | NEW |
| SC-TAG-009 | Xóa nhanh SKU khỏi danh sách bằng chip | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-007 | DOC-v1.4-01 | Danh sách SKU liên kết hiển thị dạng Chips | Bấm nút "×" trên 1 chip | SKU đó bị gỡ khỏi danh sách liên kết ngay | P3 | Functional | NEW |
| SC-TAG-010 | Lưu cấu hình chưa chọn SKU → chặn | Trang cấu hình chi tiết Tag | Quản lý SKU liên kết (Chips + Modal) | REQ-TAG-008 | DOC-v1.4-01 | Trang cấu hình chi tiết Tag, chưa chọn SKU nào | Nhấn "Lưu cấu hình" | Hệ thống kiểm tra dữ liệu, chặn lưu, báo lỗi bắt buộc chọn ≥1 SKU | P2 | Business Rule | NEW |

#### Source Detail per Scenario

##### SC-TAG-001 — Logic 1
**Source Quote:**
> "Logic 1: Cấu hình thông tin hay trong Trang chung (apply các bài viết gắn cùng tag trong Trang) Bước 1: Vận hành chọn menu "Quản lý Trang". Bước 2: Nhấn nút tạo mới hoặc chọn chỉnh sửa trang Bước 3: Tại Form cấu trúc trang, tìm đến trường cấu hình "Tag tin tức". Bước 4: Hệ thống hiển thị Dropdown cho phép chọn duy nhất 01 Tag từ danh sách các tag tin tức đã có trong hệ thống (Tags). Bước 5: Người dùng chọn Tag và nhấn "Lưu". Hệ thống lưu thông tin trang và cập nhật ngoài website."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 1, page 10`
**Analyst Note:** Workflow 5 bước rõ ràng cho cấu hình tag cấp Trang — "duy nhất 01 Tag" khẳng định BR01 ngay trong workflow.

##### SC-TAG-002 — Logic 2
**Source Quote:**
> "Logic 2: Cấu hình riêng cho từng gói cước (Ghi đè trang mẫu cha) Bước 1: Vận hành chọn menu "Quản lý Tin tức", chọn "Cấu hình Thông tin hay. Bước 2: Nhấn nút "+ Thêm Thông tin hay mới" -> Hệ thống hiển thị Modal nhỏ yêu cầu chọn một Tag có sẵn từ dropdown -> Nhấn "Xác nhận". Bước 3: Hệ thống thực hiện chuyển hướng giao diện và vào thẳng Trang cấu hình chi tiết của Tag đó."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 1-3, page 10`
**Analyst Note:** Modal nhỏ chọn Tag trước → chuyển hướng vào trang chi tiết riêng của Tag (khác Logic 1 cấu hình trực tiếp trong form Trang).

##### SC-TAG-003 — BR01 giới hạn 1 tag
**Source Quote:**
> "BR01 Giới hạn số lượng Tag: Mỗi trang hoặc mỗi SKU chỉ cho phép ánh xạ đến duy nhất 01 Tag tin tức để tối ưu hóa truy vấn hiển thị 5 bài mới nhất."

**Source Location:** `DOC-v1.4-01 §III.2.b BR01, page 11`
**Analyst Note:** Rule tường minh "duy nhất 01 Tag" — SC test gán tag thứ 2 phải thay thế chứ không cộng dồn.

##### SC-TAG-004 / SC-TAG-005 — BR02 Override
**Source Quote:**
> "BR02 Cơ chế ghi đè (Override): Độ ưu tiên hiển thị tag trên trang chi tiết gói ngoài website: Tag gán riêng cho SKU (thiết lập tại Tags Mapping - Độ ưu tiên 1) > Tag trang mẫu <product-type>/detail (thừa kế trang mẫu - Độ ưu tiên 2)."

**Source Location:** `DOC-v1.4-01 §III.2.b BR02, page 11`
**Analyst Note:** 2 nhánh đối lập từ 1 rule: SKU có tag riêng → ưu tiên 1 thắng (004); SKU không có → fallback ưu tiên 2 thừa kế trang cha (005). "Trang mẫu <product-type>/detail" chưa định nghĩa rõ ràng loại trang → C-CMS-003.

##### SC-TAG-006 — BR03 Tự động liên kết
**Source Quote:**
> "BR03 Tự động liên kết: Những bài viết mới tạo trong module "Quản lý Tin tức" nếu được gán tag trùng với tag đã cấu hình tại các trang hoặc SKU sẽ tự động xuất hiện trên các trang đó theo thời gian mới nhất lên đầu."

**Source Location:** `DOC-v1.4-01 §III.2.b BR03, page 11`
**Analyst Note:** Test tạo bài viết mới trùng tag → tự xuất hiện, verify thứ tự sort mới nhất lên đầu (kết hợp BR01 giới hạn hiển thị 5 bài mới nhất).

##### SC-TAG-007 — BR04 Hoàn tác kế thừa
**Source Quote:**
> "BR04 Hoàn tác kế thừa khi gỡ SKU: Khi một SKU bị gỡ bỏ khỏi cấu hình Thông tin hay riêng biệt (Logic 2 - xóa SKU khỏi danh sách liên kết của tag đặc thù), hệ thống sẽ tự động hoàn tác và cho SKU đó quay lại thừa kế (ăn theo) cấu hình tag tin tức của Trang chứa block hiển thị SKU đó. Ví dụ: Trang được gắn tag #internet và section có chứa block hiển thị SKU. SKU này trước đó được gán ghi đè tag #khuyen-mai. Sau khi gỡ tag #khuyen-mai khỏi SKU, khối bài viết liên quan hiển thị cho SKU này sẽ tự động chuyển về hiển thị theo tag #internet của trang."

**Source Location:** `DOC-v1.4-01 §III.2.b BR04, page 11`
**Analyst Note:** Ví dụ cụ thể trong doc dùng thẳng làm test data cho SC-TAG-007 (tag #internet / #khuyen-mai).

##### SC-TAG-008 / SC-TAG-009 — Advanced SKU Selector Modal
**Source Quote:**
> "Hệ thống hiển thị danh sách các SKU đang liên kết dưới dạng Chips kèm nút xóa nhanh ×. Vận hành nhấn nút "Quản lý SKUs" để mở modal chọn SKU nâng cao (Advanced SKU Selector Modal). Vận hành tìm kiếm, lọc theo loại dịch vụ và tick chọn các SKU muốn gán tag bài viết -> Nhấn "Xác nhận chọn" để đưa vào danh sách liên kết."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 4, page 11`
**Analyst Note:** Modal có search+filter+multi-tick (008); Chips có nút xóa nhanh riêng biệt không cần mở modal (009).

##### SC-TAG-010 — Validate khi Lưu
**Source Quote:**
> "Bước 5: Người dùng nhấn nút "Lưu cấu hình" ở đầu form. Hệ thống kiểm tra dữ liệu (bắt buộc chọn ít nhất 1 SKU), lưu cấu hình, hiển thị thông báo thành công và chuyển hướng quay trở lại trang danh sách tab "Cấu hình Thông tin hay"."

**Source Location:** `DOC-v1.4-01 §III.2.a Logic 2 Bước 5, page 11`
**Analyst Note:** Rule "bắt buộc chọn ít nhất 1 SKU" nêu tường minh trong workflow bước 5.

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| — | — | — | — | — | — | — | Không có scenario CARRIED — CMS là subsystem admin hoàn toàn mới (Landing Page/Cấu hình Tin tức/Quản lý Người dùng/RBAC), không kế thừa/trùng lặp module nào của v1.0/v1.3 |


## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | Không có scenario nào bị xóa ở v1.4 |
