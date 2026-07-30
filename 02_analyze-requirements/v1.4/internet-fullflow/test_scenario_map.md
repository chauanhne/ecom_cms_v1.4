# Test Scenario Map — v1.4 (module INET-FULLFLOW)

## Tổng quan
- Tổng số scenarios: 112 (NEW: 11, MODIFIED: 0, CARRIED: 101)
- Phân bổ priority: P1: [xem `MEMORY.md §3`, NEW only 5] | P2: 4 | P3: 2 (NEW only — CARRIED priority giữ nguyên tại file gốc)
- Tổng số màn hình (Screen): 3 (đúng 3 bước wizard) | Tổng số block: 11

## Block Definitions (Screen → Block → Fields/Rules)

> Cấu trúc theo đúng 3-bước wizard mô tả trong DOC-v1.4-09 §1 TỔNG QUAN. Mỗi Block liệt kê **Scenarios liên quan** gồm cả NEW (chi tiết ở dưới) lẫn CARRIED (chi tiết ở file gốc, xem bảng "Scenarios — CARRIED").

### INET-FULLFLOW

#### Screen: Bước 1 — Thông tin đăng ký

##### Block: Thông tin cá nhân (Họ tên, Số điện thoại)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Họ tên | Bắt buộc, chỉ chữ, max 100 ký tự, icon x clear |
| 2 | Số điện thoại | Bắt buộc, đúng 10 số bắt đầu 0, icon x clear |

**Source Quote:**
> "**Thông tin cá nhân:** * **Họ tên** (`Text Input`): Bắt buộc... * **Số điện thoại** (`Text Input`): Bắt buộc. Chuỗi 10 chữ số hợp lệ..."

**Source Location:** `DOC-v1.4-09 §BƯỚC 1 · mục 1 · dòng 18-20`

**Scenarios liên quan:** SC-COMMON-001, SC-COMMON-002, SC-COMMON-003, SC-COMMON-004, SC-COMMON-005, SC-COMMON-006, SC-COMMON-007, SC-COMMON-008, SC-COMMON-009, SC-INET-002 *(tất cả CARRIED)*

##### Block: Địa chỉ lắp đặt (Tỉnh/TP, Phường/Xã, Loại địa chỉ Nhà riêng/Chung cư, Tên đường, Số nhà/nhóm chung cư, Ghi chú)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Tỉnh/Thành phố | Dropdown bắt buộc, search |
| 2 | Phường/Xã | Dropdown bắt buộc, cascade theo Tỉnh, trigger API chính sách giá |
| 3 | Loại địa chỉ | Radio bắt buộc: Nhà riêng (default) / Chung cư |
| 4 | Tên đường | Combobox/Text bắt buộc |
| 5 | Số nhà (Nhà riêng) | Bắt buộc, max 50, hiện khi radio=Nhà riêng |
| 6 | Tên chung cư/Tòa nhà/Số tầng/Số phòng (Chung cư) | Tên chung cư*+Số tầng*+Số phòng* bắt buộc, Tòa nhà optional, maxlength 10 (trừ Tên chung cư), hiện khi radio=Chung cư |
| 7 | Ghi chú | Optional, max 100 |

**Source Quote:**
> "**Địa chỉ lắp đặt:** * **Tỉnh/Thành phố**... * **Phường/Xã**... * **Loại địa chỉ** (`Radio Option`): Bắt buộc. Gồm 2 tùy chọn: `Nhà riêng` hoặc `Chung cư`. * **Tên đường**... * **Số nhà**... * **Ghi chú**..."

**Source Location:** `DOC-v1.4-09 §BƯỚC 1 · mục 1 · dòng 21-27`

**Scenarios liên quan:** SC-COMMON-010, SC-COMMON-011, SC-COMMON-012, SC-COMMON-013, SC-COMMON-014, SC-COMMON-015, SC-COMMON-016, SC-COMMON-017, SC-COMMON-018 (MODIFIED gốc v1.3), SC-COMMON-019, SC-COMMON-020 (MODIFIED gốc v1.3), SC-CO-001 … SC-CO-017 *(tất cả CARRIED)*

##### Block: Popup Địa chỉ hành chính cũ (convert 3 cấp → 2 cấp)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Link "Địa chỉ trước sáp nhập" | Mở popup |
| 2 | 4 dropdown cấp cũ + btn Xác nhận | Convert → đổ ngược dropdown ngoài |

**Source Quote:**
> *(Corroborate — DOC-v1.4-09 không nhắc lại chi tiết popup này, chỉ mô tả field địa chỉ chính; nội dung đầy đủ ở DOC-v1.0-01 REQ-COMMON-009)*

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 14` (CARRIED, không phải nội dung mới của DOC-v1.4-09)

**Scenarios liên quan:** SC-COMMON-024, SC-COMMON-025, SC-COMMON-026, SC-COMMON-027, SC-INET-003 *(tất cả CARRIED)*

##### Block: Thông tin lắp đặt / Thông tin thanh toán (mini preview B1)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Block Thông tin lắp đặt | Mirror Họ tên/SĐT/Địa chỉ đã nhập |
| 2 | Block Thông tin thanh toán (B1) | Load giá 1 tháng theo QLCS, biến động theo địa chỉ |

**Source Quote:**
> "Khi chọn/nhập đầy đủ địa chỉ lắp đặt hợp lệ, widget **Thông tin thanh toán** bên cột phải tự động tính toán chi phí ban đầu và hiển thị nút **Tiếp tục**."

**Source Location:** `DOC-v1.4-09 §BƯỚC 1 · mục 2 · dòng 31`

**Scenarios liên quan:** SC-COMMON-028, SC-COMMON-029, SC-INET-004, SC-INET-005 *(tất cả CARRIED)*

##### Block: btn Tiếp tục

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | btn Tiếp tục | Validate required → chuyển B2 |

**Source Quote:**
> *(Corroborate — không có quote riêng cho btn này ở DOC-v1.4-09, hàm ý qua "hiển thị nút Tiếp tục" dòng 31; chi tiết validate ở DOC-v1.0-01 REQ-INET-004)*

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 33` (CARRIED)

**Scenarios liên quan:** SC-INET-006, SC-INET-007 *(CARRIED)*

#### Screen: Bước 2 — Thanh toán và cấu hình gói cước

##### Block: Gói cước & Chu kỳ thanh toán

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Radio Box List chu kỳ | Trả sau từng tháng (chỉ phí lắp đặt) / Trả trước 3-6-13 tháng (phí dịch vụ+lắp đặt, có ưu đãi) |

**Source Quote:**
> "**Gói cước & Chu kỳ thanh toán** (`Radio Box List`): * **Trả sau từng tháng**: Phát sinh thêm Phí lắp đặt/hòa mạng. * **Trả trước 3 tháng / 6 tháng / 13 tháng**: Tùy chọn đi kèm ưu đãi tặng tháng cước hoặc miễn phí lắp đặt."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · mục 1 · dòng 38-40`

**Scenarios liên quan:** SC-INET-008, SC-INET-009, SC-INET-011 *(CARRIED)*

##### Block: Dịch vụ/Thiết bị bổ sung (Extra) — MỚI

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Thiết bị đi kèm (chọn số lượng) | VD FPT Play Box 650 (max 4), AccessPointAC1200C (max 3) |
| 2 | Nhóm dịch vụ bổ sung (chọn 0-1/nhóm) | VD Cảm biến khói Athena / Gói Ultra Fast SA / Gói V.VIP 1-2 |
| 3 | Cộng/trừ tiền real-time | Tích chọn/bỏ chọn → cập nhật "Cần thanh toán" |

**Source Quote:**
> "**Dịch vụ/Thiết bị bổ sung** (`Checkbox List`): Tùy chọn đăng ký thêm các dịch vụ gia tăng (VD: *Gói Ultra Fast SA* tăng tốc chơi game)." + "Khi tích chọn Dịch vụ bổ sung: Số tiền tương ứng của dịch vụ phụ trợ được cộng trực tiếp vào tổng tiền cần thanh toán."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · mục 1 dòng 41-42 · mục 2 dòng 55`

**Scenarios liên quan:** SC-EXTRA-001, SC-EXTRA-002, SC-EXTRA-003, SC-EXTRA-004, SC-EXTRA-005, SC-EXTRA-006, SC-EXTRA-007, SC-EXTRA-008 *(tất cả NEW)*

##### Block: Mã ưu đãi (Voucher)

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Text Input + btn Áp dụng | Nhập mã voucher trực tiếp |
| 2 | Chọn từ danh sách voucher khả dụng (modal) | 2 tab Mã giảm giá/Ưu đãi, auto-apply + manual |

**Source Quote:**
> "**Mã ưu đãi (Voucher)** (`Text Input + Button`): Nhập mã voucher (VD: `CA45720AM5KPMFHOAM4ND`) và nhấn nút **Áp dụng** hoặc chọn từ danh sách voucher khả dụng." + "Khi áp dụng Voucher thành công: Dòng tiền giảm giá hiển thị màu hồng/đỏ và giá trị **Cần thanh toán (Đã bao gồm VAT)** tự động trừ bớt."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · mục 1 dòng 43-44 · mục 2 dòng 56`

**Scenarios liên quan:** SC-VOU-001 … SC-VOU-038 (CARRIED, trừ SC-VOU-039/040 blocked), SC-VOU-041 (NEW, ghi tại `v1.3/voucher/`)

##### Block: Phương thức thanh toán + btn Thanh toán

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Radio PTTT | VietQR/MoMo/Chuyển khoản nhanh/ZaloPay/Thẻ ATM/Thẻ quốc tế |
| 2 | btn Thanh toán | Validate required + chính sách active → chuyển cổng thanh toán |

**Source Quote:**
> "**Phương thức thanh toán** (`Radio Selector`): `VietQR`... `Ví MoMo`... `Chuyển khoản nhanh`... `Ví ZaloPay`... `Thẻ ATM`... `Thẻ Quốc tế (Visa / Mastercard / JCB)`" + "Nhấn nút Thanh toán: Chuyển hướng người dùng sang Cổng thanh toán tương ứng (Foxpay / MoMo / ZaloPay / Banking)."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · mục 1 dòng 45-51 · mục 2 dòng 57`

**Scenarios liên quan:** SC-COMMON-021, SC-COMMON-022, SC-COMMON-023, SC-INET-010, SC-INET-012 *(CARRIED)*

#### Screen: Bước 3 — Hoàn tất đơn hàng

##### Block: Trạng thái đơn hàng + Mã đơn hàng + Tóm tắt thông tin

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | Trạng thái | "Thanh toán thành công"/"Hoàn tất đơn hàng" (COD/Online success/Online fail) |
| 2 | Mã đơn hàng | Tự sinh, tra cứu được |
| 3 | Tóm tắt thông tin | Họ tên, SĐT, Địa chỉ, Gói cước, Dịch vụ bổ sung, Tổng tiền thực tế |

**Source Quote:**
> "**Trạng thái đơn hàng**: Thông báo \"Thanh toán thành công\" / \"Hoàn tất đơn hàng\". **Mã đơn hàng**: Mã định danh đơn hàng tự động sinh từ hệ thống... **Tóm tắt thông tin**: Hiển thị lại toàn bộ Họ tên, Số điện thoại, Địa chỉ lắp đặt, Gói cước đã chọn, Dịch vụ bổ sung và Tổng tiền thanh toán thực tế."

**Source Location:** `DOC-v1.4-09 §BƯỚC 3 · mục 1 · dòng 63-66`

**Scenarios liên quan:** SC-INET-013, SC-INET-014, SC-INET-015 *(CARRIED — lưu ý: Tóm tắt nay PHẢI gồm cả dòng "Dịch vụ bổ sung" (Extra), khớp SC-EXTRA-007 khi generate-tc bộ full-flow, mặc dù các TC-INET-013/014/015 gốc v1.0 chưa test riêng dòng Extra vì module chưa tồn tại lúc đó)*

##### Block: Xác nhận hợp đồng điện tử + Đóng — MỚI

| # | Field/Cột/Action | Rule ngắn |
|---|-------------------|-----------|
| 1 | btn Xác nhận hợp đồng điện tử | Optional, "nếu có nhu cầu ký kết trực tuyến" |
| 2 | btn Đóng | Hoàn tất toàn bộ quy trình |

**Source Quote:**
> "Bấm **Xác nhận hợp đồng điện tử** (nếu có nhu cầu ký kết trực tuyến). Bấm **Đóng** để hoàn tất toàn bộ quy trình."

**Source Location:** `DOC-v1.4-09 §BƯỚC 3 · mục 2 · dòng 68-70`

**Scenarios liên quan:** SC-INET-016, SC-INET-017 *(NEW)*

## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### INET-FULLFLOW

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-EXTRA-001 | Hiển thị Extra | Bước 2 | Dịch vụ/Thiết bị bổ sung (Extra) | REQ-EXTRA-001 | DOC-v1.4-09 | Khách đã qua B1 hợp lệ, gói Internet có cấu hình Extra (thiết bị đi kèm + nhóm dịch vụ) | Vào B2 (Thanh toán) | Section "Thông tin sản phẩm"/"Dịch vụ bổ sung" hiển thị đủ danh sách Extra đúng theo data gói (tên, giá, giới hạn số lượng nếu có) | P1 | Functional | NEW |
| SC-EXTRA-002 | Chọn thiết bị đi kèm trong giới hạn | Bước 2 | Dịch vụ/Thiết bị bổ sung (Extra) | REQ-EXTRA-002 | DOC-v1.4-09 | Đang ở B2, thiết bị đi kèm có max_quantity = N | Chọn thiết bị + đặt số lượng từ 1 đến N | Cộng đúng (đơn giá × số lượng) vào "Cần thanh toán"; số lượng trong khoảng cho phép | P1 | Functional | NEW |
| SC-EXTRA-003 | Vượt giới hạn số lượng thiết bị | Bước 2 | Dịch vụ/Thiết bị bổ sung (Extra) | REQ-EXTRA-002 | DOC-v1.4-09 | Đang ở B2, thiết bị đi kèm có max_quantity = N | Cố tăng số lượng > N | Hệ thống chặn (giới hạn tại N, không cho vượt) | P2 | Business Rule | NEW |
| SC-EXTRA-004 | Chọn 1 dịch vụ bổ sung/nhóm | Bước 2 | Dịch vụ/Thiết bị bổ sung (Extra) | REQ-EXTRA-003 | DOC-v1.4-09 | Đang ở B2, có nhóm dịch vụ bổ sung (VD Gói Ultra Fast SA) | Chọn 1 lựa chọn trong nhóm | Cộng đúng giá lựa chọn đó vào "Cần thanh toán" | P1 | Functional | NEW |
| SC-EXTRA-005 | Đổi lựa chọn trong cùng nhóm | Bước 2 | Dịch vụ/Thiết bị bổ sung (Extra) | REQ-EXTRA-003 | DOC-v1.4-09 | Đã chọn 1 lựa chọn trong 1 nhóm dịch vụ bổ sung | Chọn lựa chọn khác cùng nhóm | Lựa chọn cũ tự động bỏ chọn (single-select 0-1/nhóm); giá cập nhật theo lựa chọn mới | P2 | Business Rule | NEW |
| SC-EXTRA-006 | Bỏ chọn Extra đã chọn | Bước 2 | Dịch vụ/Thiết bị bổ sung (Extra) | REQ-EXTRA-005 | DOC-v1.4-09 | Đã chọn ≥1 Extra (thiết bị hoặc dịch vụ) | Bỏ chọn 1 Extra | Trừ đúng số tiền Extra đó khỏi "Cần thanh toán" | P1 | Functional | NEW |
| SC-EXTRA-007 | Tổng tiền = gói chính + tổng Extra | Bước 2 | Dịch vụ/Thiết bị bổ sung (Extra) | REQ-EXTRA-004 | DOC-v1.4-09 | Đã chọn nhiều Extra (thiết bị số lượng >1 + 1 dịch vụ nhóm) | Xem "Cần thanh toán" | Giá trị = giá gói chính (theo Trả trước/Trả sau) + Σ(đơn giá×số lượng mỗi Extra đã chọn), khớp `calculation_detail` backend (nếu verify qua API) | P1 | Business Rule | NEW |
| SC-EXTRA-008 | Baseline không chọn Extra nào | Bước 2 | Dịch vụ/Thiết bị bổ sung (Extra) | REQ-EXTRA-005 | DOC-v1.4-09 | Vào B2, không tương tác Extra | Xem "Cần thanh toán" | Chỉ gồm giá gói chính (+ phí lắp đặt/dịch vụ theo Trả sau/Trả trước), không có dòng Extra nào | P3 | Functional | NEW |
| SC-INET-016 | Xác nhận hợp đồng điện tử | Bước 3 | Xác nhận hợp đồng điện tử + Đóng | REQ-INET-008 | DOC-v1.4-09 | Đơn hàng hoàn tất (B3), có nhu cầu ký kết trực tuyến (điều kiện cụ thể — C-INET-016 OPEN) | Bấm "Xác nhận hợp đồng điện tử" | Hệ thống xử lý ký kết trực tuyến (cơ chế chi tiết chờ C-INET-016), không lỗi/crash | P2 | Functional | NEW |
| SC-INET-017 | Đóng hoàn tất quy trình | Bước 3 | Xác nhận hợp đồng điện tử + Đóng | REQ-INET-008 | DOC-v1.4-09 | Đơn hàng hoàn tất (B3) | Bấm "Đóng" | Kết thúc luồng checkout (thoát màn hình hoàn tất, không còn cho thao tác thêm trên đơn này) | P3 | UI | NEW |
| SC-VOU-041 | Nhập trực tiếp mã voucher | Bước 2 | Mã ưu đãi (Voucher) | (ghi tại `v1.3/voucher/MEMORY.md`) | DOC-v1.4-09 | Đang ở B2, có ô "Nhập mã ưu đãi" (Text Input) | Gõ mã voucher hợp lệ (VD `CA45720AM5KPMFHOAM4ND`) + bấm "Áp dụng" | Voucher được áp, "Cần thanh toán" trừ đúng giá trị giảm — *(chi tiết đầy đủ + Source Detail xem `v1.3/voucher/MEMORY.md` §4.1 REQ-VOU-027-ext / test_scenario_map.md)* | P2 | Functional | NEW |

#### Source Detail per Scenario (verbatim quotes)

> Xem full Source Quote + Source Location + Analyst Note của từng SC trên tại `MEMORY.md §4.1` (REQ tương ứng) — không lặp lại ở đây để tránh trùng lặp (1 nguồn duy nhất). SC-VOU-041: Source Detail đầy đủ đặt tại `v1.3/voucher/MEMORY.md §4.1` + `v1.3/voucher/test_scenario_map.md` (module ownership convention — SC nào thuộc module nào giữ tại file gốc module đó).

## Scenarios — CARRIED (reference only)

> 101 scenarios áp dụng cho luồng Internet, kế thừa nguyên vẹn Given/When/Then + Priority từ file gốc (KHÔNG duplicate). Origin = nơi chứa chi tiết đầy đủ.

### COMMON (29 SC — Origin: v1.0, 2 trong đó MODIFIED gốc từ v1.3 CO)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| SC-COMMON-001 | Họ tên hợp lệ | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-002 | Họ tên bỏ trống → lỗi bắt buộc | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-003 | Họ tên sai định dạng | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-004 | Họ tên boundary 100 ký tự | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-005 | Icon x clear textbox | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P3 | `v1.0/test_scenario_map.md` |
| SC-COMMON-006 | SĐT hợp lệ | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-007 | SĐT bỏ trống → lỗi bắt buộc | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-008 | SĐT sai định dạng | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-009 | SĐT boundary 10 số | COMMON | Bước 1 | Thông tin cá nhân | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-010 | Tỉnh/TP bỏ trống → lỗi | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-011 | Tỉnh/TP search + load cấp dưới | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-012 | Phường/Xã bỏ trống → lỗi | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-013 | Phường/Xã → API chính sách giá không đổi | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-014 | Phường/Xã → API chính sách giá thay đổi | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-015 | Địa chỉ không có chính sách → về homepage | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-016 | Tên đường bỏ trống → lỗi | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-017 | Tên đường search theo Phường/Xã | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-018 | Số nhà bỏ trống → lỗi (điều kiện Nhà riêng) | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.3 (MODIFIED from v1.0) | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-COMMON-019 | Số nhà boundary 50 ký tự | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-020 | Ghi chú optional, boundary 100 | COMMON | Bước 1 | Địa chỉ lắp đặt | v1.3 (MODIFIED from v1.0) | P3 | `v1.3/checkout/test_scenario_map.md` |
| SC-COMMON-021 | PTTT COD → hoàn tất chưa thanh toán | COMMON | Bước 2 | Phương thức thanh toán | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-022 | PTTT Online thành công → đã thanh toán | COMMON | Bước 2 | Phương thức thanh toán | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-023 | PTTT Online hủy/back → disable trừ PTTT | COMMON | Bước 2 | Phương thức thanh toán | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-024 | Popup convert 3→2 cấp thành công → enable Xác nhận | COMMON | Bước 1 | Popup Địa chỉ hành chính cũ | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-025 | Popup convert thất bại → disable Xác nhận | COMMON | Bước 1 | Popup Địa chỉ hành chính cũ | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-026 | Popup Xác nhận → load dropdown ngoài | COMMON | Bước 1 | Popup Địa chỉ hành chính cũ | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-COMMON-027 | Popup icon X tắt | COMMON | Bước 1 | Popup Địa chỉ hành chính cũ | v1.0 | P3 | `v1.0/test_scenario_map.md` |
| SC-COMMON-028 | Block TT lắp đặt/khách hàng mirror | COMMON | Bước 1 | Thông tin lắp đặt/thanh toán (mini) | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-COMMON-029 | Block TT thanh toán load SPDV + số tiền | COMMON | Bước 1 | Thông tin lắp đặt/thanh toán (mini) | v1.0 | P1 | `v1.0/test_scenario_map.md` |

### INET (15 SC baseline — Origin: v1.0)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| SC-INET-001 | Đăng ký ngay → checkout 3 bước | INET | Bước 1 | — | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-002 | B1 nhập cá nhân + địa chỉ lắp đặt | INET | Bước 1 | Thông tin cá nhân | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-003 | B1 link Địa chỉ trước sáp nhập → popup | INET | Bước 1 | Popup Địa chỉ hành chính cũ | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-INET-004 | B1 Block TT lắp đặt load theo cá nhân/địa chỉ | INET | Bước 1 | Thông tin lắp đặt/thanh toán (mini) | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-INET-005 | B1 TT thanh toán: giá 1 tháng đổi theo địa chỉ | INET | Bước 1 | Thông tin lắp đặt/thanh toán (mini) | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-006 | btn Tiếp tục: thiếu trường → chặn | INET | Bước 1 | btn Tiếp tục | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-007 | btn Tiếp tục: hợp lệ → B2 | INET | Bước 1 | btn Tiếp tục | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-008 | B2 Trả sau → chỉ phí lắp đặt | INET | Bước 2 | Gói cước & Chu kỳ | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-009 | B2 Trả trước → phí dịch vụ + lắp đặt | INET | Bước 2 | Gói cước & Chu kỳ | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-010 | B2 PTTT đầy đủ Online + COD | INET | Bước 2 | Phương thức thanh toán | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-011 | B2 Quay lại giữ data B1 | INET | Bước 2 | Gói cước & Chu kỳ | v1.0 | P2 | `v1.0/test_scenario_map.md` |
| SC-INET-012 | B2 btn Thanh toán validate | INET | Bước 2 | Phương thức thanh toán | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-013 | B3 COD → hoàn tất chưa thanh toán | INET | Bước 3 | Trạng thái đơn hàng | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-014 | B3 Online success → đã thanh toán | INET | Bước 3 | Trạng thái đơn hàng | v1.0 | P1 | `v1.0/test_scenario_map.md` |
| SC-INET-015 | B3 Online fail → về thanh toán disable | INET | Bước 3 | Trạng thái đơn hàng | v1.0 | P1 | `v1.0/test_scenario_map.md` |

### CO (17 SC — Origin: v1.3)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| SC-CO-001 | Block hiện radio, default Nhà riêng + Số nhà* | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-002 | Chọn Chung cư → ẩn Số nhà, hiện nhóm chung cư | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-003 | Chọn lại Nhà riêng → ẩn nhóm chung cư, hiện Số nhà | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-004 | Chung cư: Tên chung cư trống → lỗi required | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-005 | Chung cư: Số tầng trống → lỗi | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-006 | Chung cư: Số phòng trống → lỗi | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-007 | Chung cư: Tòa nhà optional | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P2 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-008 | Tòa nhà maxlength 10 | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P2 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-009 | Số tầng maxlength 10 | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P2 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-010 | Số phòng maxlength 10 | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P2 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-011 | Tên chung cư dropdown mở/search/chọn | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P2 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-012 | Ghi chú placeholder | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P3 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-013 | Dịch vụ có Net → billing cs KDDA | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-014 | Dịch vụ khác Net → billingID + cs nhà phố | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-015 | Toggle radio nhiều lần → reset/giữ dữ liệu | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P2 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-016 | Số tầng/Số phòng: chỉ số hay ký tự bất kỳ | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P2 | `v1.3/checkout/test_scenario_map.md` |
| SC-CO-017 | Chung cư không có chính sách QLCS → thông báo | CO | Bước 1 | Địa chỉ lắp đặt | v1.3 | P1 | `v1.3/checkout/test_scenario_map.md` |

### VOU (40 SC — Origin: v1.3)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|
| SC-VOU-001 | UC1 auto-apply voucher DiscountVAT cao nhất | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-002 | UC1 list rỗng → giá gốc, không lỗi | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-003 | UC1 Recheck fail (0/-1) → giá gốc | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-004 | UC1 chỉ apply đúng 1 voucher, không stack | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-005 | UC2 đổi context → remove + apply best mới | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-006 | UC2 đổi context không còn hợp lệ → giá gốc | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-007 | UC3 hasManualVoucher=true → không auto-apply | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-008 | UC3 giữ voucher còn valid | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-009 | UC3 remove voucher invalid + notify | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-010 | UC3 không auto-apply thay thế voucher bị remove | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-011 | UC4 bỏ voucher auto → không auto-apply lại | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-012 | UC4 bỏ voucher manual → giữ auto | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-013 | UC4 bỏ + đổi context → KHÔNG auto-apply | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-014 | UC5 chỉ revalidate manual | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-015 | UC5 remove manual invalid + notify | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-016 | Recheck Thanh toán result=0 → không tạo order | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-017 | Recheck result=-1 → giữ EVC, retry | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-018 | Recheck result=1 → thanh toán thành công | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-019 | Cart link "Nhập mã ưu đãi" default | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-020 | Checkout section Chọn ưu đãi/Áp dụng default | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-021 | Modal Chọn ưu đãi 2 tab | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-022 | Voucher Card Item 6 thành phần | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-023 | Modal Empty State | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-024 | Màn Chi tiết Ưu đãi đủ thông tin | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-025 | Sử dụng ưu đãi từ chi tiết → apply | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-026 | Mobile sticky bottom bar | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-027 | Manual chọn EVC hợp lệ + Đồng ý | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-028 | Manual chọn EVC không hợp lệ → lỗi | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-029 | Manual hủy EVC → reset giá gốc | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P1 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-030 | Popup điều kiện EVC Content1→6 | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-031 | Popup điều kiện rỗng → thông báo | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-032 | Đóng popup EVC không đổi state | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-033 | Block CTKM hiển thị count EVC | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-034 | Block CTKM ẩn/disabled khi 0 EVC | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-035 | Popup EVC dùng cache | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-036 | Badge số EVC khả dụng | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P3 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-037 | Filter voucher theo địa chỉ+PTTT+chu kỳ | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-038 | PTTT mismatch → auto-remove voucher | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` |
| SC-VOU-039 | [BLOCKED] Voucher card disabled/đã dùng | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P2 | `v1.3/voucher/test_scenario_map.md` (🚫 BLOCKED C-VOU-003) |
| SC-VOU-040 | [BLOCKED] field source=auto | VOU | Bước 2 | Mã ưu đãi (Voucher) | v1.3 | P3 | `v1.3/voucher/test_scenario_map.md` (🚫 BLOCKED C-VOU-006) |

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | (không có SC nào deprecated trong module này) |
