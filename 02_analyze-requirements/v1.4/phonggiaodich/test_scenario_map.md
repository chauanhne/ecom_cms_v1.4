# Test Scenario Map — v1.4 (module PHONGGIAODICH — Phòng giao dịch / Store Locator)

> Nội dung này re-derive từ bản nháp của 1 QC khác (xem `MEMORY.md §0 Provenance`) — đã đối chiếu verbatim với `DOC-v1.4-10`, chỉ đổi prefix DOC ID (`DOC-v1.0-01` → `DOC-v1.4-10`), giữ nguyên toàn bộ Given/When/Then/Priority/Test Type.
>
> **Cập nhật 2026-07-30 (2):** SC-PHONGGIAODICH-003/004/012/013/021 — Expected Result (cột Then) làm rõ theo URD chính thức `DOC-v1.4-11` (resolve C-PHONGGIAODICH-1/3/4). Không đổi Given/When/Priority/Test Type/Lifecycle.
> **Cập nhật 2026-07-30 (3):** SC-PHONGGIAODICH-004 (empty list rule) + SC-PHONGGIAODICH-021 (breadcrumb — **SỬA LẠI**, đảo chiều kết luận trước) theo `DOC-v1.4-12` (8 ảnh UI thật + comment review dev/BA). Không đổi Given/When/Priority/Test Type/Lifecycle.
> **Cập nhật 2026-07-30 (4):** trả lời qua chat trực tiếp (không có doc mới) — SC-PHONGGIAODICH-018/019/020 → **Lifecycle DEPRECATED** (modal "Địa chỉ hành chính cũ" không còn scope); SC-002/006 (match rule không dấu/không phân biệt hoa-thường), SC-024 (bỏ cart icon khỏi checklist), SC-027 (Address container trigger rõ) — Expected Result cập nhật, Lifecycle giữ NEW.
> **Cập nhật 2026-07-30 (5):** SC-PHONGGIAODICH-028 → **Lifecycle DEPRECATED** ("Kết quả hiển thị" không tồn tại trên thiết kế thật). **+SC-PHONGGIAODICH-032 (MỚI)** — rule mặc định load danh sách/map khu vực Hồ Chí Minh khi chưa chọn Tỉnh/Thành.
> **Cập nhật 2026-07-30 (7):** SC-PHONGGIAODICH-012/013 sửa lại Expected Result ("Xem chỉ đường" = mở Google Maps tab mới, KHÔNG phải bản đồ nhúng — sửa lại overclaim trước đó). **+SC-PHONGGIAODICH-033 (MỚI)** — case không lấy được vị trí user → điểm xuất phát để trống.
> **Cập nhật 2026-08-06 (`DOC-v1.4-13`, 3 ảnh UI thật user upload):** (1) Bỏ filter Phường/Xã (dropdown không còn trên UI) — **SC-PHONGGIAODICH-003/004 → DEPRECATED**; SC-PHONGGIAODICH-027/031 cập nhật Then (bỏ phần Phường/Xã). (2) Trạng thái "Đã đóng cửa" bổ sung Thứ trong tuần sau giờ — SC-PHONGGIAODICH-007/010 cập nhật Then. Không đổi Priority/Test Type. Lifecycle: SC-003/004 → DEPRECATED.

## Tổng quan
- Tổng số scenarios: 33 cumulative — **27 active + 6 DEPRECATED** (SC-003/004 filter Phường/Xã [MỚI 2026-08-06] + SC-018/019/020 modal + SC-028 "Kết quả hiển thị", xem `MEMORY.md §7`)
- Phân bổ priority (active): P1: 11 | P2: 10 | P3: 6
- Module: **PHONGGIAODICH** — Store Locator "Phòng giao dịch", trang khách hàng độc lập trên tongdaiwifi.com. Nguồn: **DOC-v1.4-10** (Figma transcription, 9 frame/state) + **DOC-v1.4-11** (URD chính thức BA) + **DOC-v1.4-12** (8 ảnh UI thật + comment review dev/BA, bổ sung 2026-07-30).

## Scenarios — NEW (chi tiết đầy đủ)

### PHONGGIAODICH

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-PHONGGIAODICH-001 | Filter Tỉnh/Thành | REQ-PHONGGIAODICH-001 | DOC-v1.4-10 | Đang ở trang Phòng giao dịch, dropdown 1 chưa chọn | Click dropdown 1, chọn "Hồ Chí Minh" từ gợi ý | Dropdown 1 hiển thị "Hồ Chí Minh", trạng thái chuyển sang "valid" | P1 | Functional | NEW |
| SC-PHONGGIAODICH-002 | Autocomplete no-match | REQ-PHONGGIAODICH-003 | DOC-v1.4-10 | Dropdown 1 đang mở, ô "Nhập thông tin" hiển thị | Nhập từ khóa không khớp tỉnh/thành nào (vd "xyz123") | Danh sách gợi ý hiển thị **rỗng (empty state)** — KHÔNG có message lỗi/thông báo riêng (xác nhận qua chat user 2026-07-30 — hết BLOCKER C-PHONGGIAODICH-7) | P2 | Validation | NEW |
| SC-PHONGGIAODICH-003 | ❌ DEPRECATED (2026-08-06) — Filter Phường/Xã hợp lệ | REQ-PHONGGIAODICH-002 | DOC-v1.4-10 + DOC-v1.4-11 | Đã chọn Tỉnh/Thành = "Hồ Chí Minh" | Click dropdown 2, chọn 1 Phường/Xã hợp lệ thuộc Hồ Chí Minh | ❌ DEPRECATED (2026-08-06) — dropdown Phường/Xã đã bị bỏ khỏi UI theo `DOC-v1.4-13`, xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-002` | P1 | Functional | DEPRECATED |
| SC-PHONGGIAODICH-004 | ❌ DEPRECATED (2026-08-06) — Phường/Xã trước Tỉnh/Thành | REQ-PHONGGIAODICH-002 | DOC-v1.4-10 + DOC-v1.4-11 + DOC-v1.4-12 | Chưa chọn Tỉnh/Thành (dropdown 1 = placeholder) | Click dropdown 2 (Phường/Xã) | ❌ DEPRECATED (2026-08-06) — cùng lý do SC-003, dropdown không còn tồn tại. Xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-002` | P2 | Validation | DEPRECATED |
| SC-PHONGGIAODICH-005 | Mở dropdown Tỉnh/Thành | REQ-PHONGGIAODICH-003 | DOC-v1.4-10 | Trang Phòng giao dịch, dropdown 1 = placeholder | Click vào dropdown 1 | Ô input "Nhập thông tin" xuất hiện + danh sách gợi ý mặc định (≥5 tỉnh/thành mẫu) | P1 | UI | NEW |
| SC-PHONGGIAODICH-006 | Filter gợi ý theo từ khóa | REQ-PHONGGIAODICH-003 | DOC-v1.4-10 | Ô input "Nhập thông tin" đang mở, hiển thị gợi ý mặc định | Gõ từ khóa "Hà" (hoặc "ha", "HA" không dấu) | Danh sách gợi ý lọc còn các tỉnh/thành khớp (vd "Hà Nội") — match rule **không phân biệt dấu + không phân biệt hoa/thường** (xác nhận qua chat user 2026-07-30 — hết BLOCKER C-PHONGGIAODICH-6/7) | P2 | Functional | NEW |
| SC-PHONGGIAODICH-007 | Card cửa hàng đủ thông tin | REQ-PHONGGIAODICH-004 | DOC-v1.4-10 + DOC-v1.4-13 | Trang đã load xong dữ liệu | Quan sát 1 card cửa hàng bất kỳ | Card hiển thị đủ tên/địa chỉ/SĐT/trạng thái giờ, không rỗng/không bị cắt sai — nếu trạng thái "Đã đóng cửa", giờ mở cửa kèm theo Thứ trong tuần (vd `Mở cửa lúc 08:30 Thứ Hai`, MODIFIED 2026-08-06) | P1 | Functional | NEW |
| SC-PHONGGIAODICH-008 | Scrollbar danh sách dài | REQ-PHONGGIAODICH-004 | DOC-v1.4-10 | Số cửa hàng trả về nhiều hơn khung nhìn | Cuộn trong khối danh sách | Scrollbar riêng của khối danh sách hoạt động, không cuộn toàn trang | P3 | UI | NEW |
| SC-PHONGGIAODICH-009 | Trạng thái "Đang mở" | REQ-PHONGGIAODICH-005 | DOC-v1.4-10 | Cửa hàng đang trong khung giờ hoạt động | Xem card cửa hàng đó | Text "Đang mở" màu xanh + "Đóng cửa lúc [giờ]" đúng cấu hình | P1 | Functional | NEW |
| SC-PHONGGIAODICH-010 | Trạng thái "Đã đóng cửa" | REQ-PHONGGIAODICH-005 | DOC-v1.4-10 + DOC-v1.4-13 | Cửa hàng ngoài khung giờ hoạt động | Xem card cửa hàng đó | Text "Đã đóng cửa" màu đỏ + "Mở cửa lúc [giờ] Thứ [X]" đúng cấu hình — có bổ sung tên Thứ trong tuần ngay sau giờ (MODIFIED 2026-08-06, vd "Mở cửa lúc 08:30 Thứ Hai") | P1 | Functional | NEW |
| SC-PHONGGIAODICH-011 | Pin bản đồ khớp danh sách | REQ-PHONGGIAODICH-006 | DOC-v1.4-10 | Danh sách cửa hàng đã load N cửa hàng | Quan sát bản đồ bên phải/dưới | Số pin trên map = N, toggle Map/Satellite hoạt động đúng | P1 | Functional | NEW |
| SC-PHONGGIAODICH-012 | Desktop info-card | REQ-PHONGGIAODICH-007 | DOC-v1.4-10 + DOC-v1.4-11 + chat user | Desktop, danh sách cửa hàng hiển thị, đã cấp quyền định vị (geolocation granted) | Click card "FPT Telecom Quận 7" (hoặc pin tương ứng) | Info-card nổi đúng vị trí pin, đủ 4 trường + 2 nút CTA: click "Xem chỉ đường" → **mở Google Maps ở tab mới** (external), tự động điền chỉ đường từ vị trí user (đã lấy được) đến địa chỉ cửa hàng; click "Liên hệ tư vấn" → mở popup mặc định browser (kiểu `tel:`) chọn thao tác gọi hotline (hết BLOCKER C-PHONGGIAODICH-4, xác nhận qua chat 2026-07-30) | P1 | Functional | NEW |
| SC-PHONGGIAODICH-013 | Mobile bottom-sheet | REQ-PHONGGIAODICH-007 | DOC-v1.4-10 + DOC-v1.4-11 + chat user | Mobile, map đã load, đã cấp quyền định vị | Tap vào 1 pin trên map | Bottom-sheet trượt lên, đủ thông tin + 2 CTA: "Liên hệ tư vấn" cùng hành vi như desktop (`tel:` popup); "Xem chỉ đường" trên mobile **mở APP chỉ đường** (native Maps app, KHÁC desktop — desktop mở tab trình duyệt mới) — không che hết màn hình | P1 | Functional | NEW |
| SC-PHONGGIAODICH-014 | Đóng info-card/bottom-sheet | REQ-PHONGGIAODICH-007 | DOC-v1.4-10 | Info-card (desktop)/bottom-sheet (mobile) đang mở | Bấm nút ✕ | Info-card/bottom-sheet đóng, map về trạng thái không có card nổi | P2 | UI | NEW |
| SC-PHONGGIAODICH-015 | Đồng bộ selection list↔map | REQ-PHONGGIAODICH-008 | DOC-v1.4-10 | Danh sách + map hiển thị nhiều cửa hàng, chưa có selection | Click card "FPT Telecom Quận 7" trong danh sách | Card hiển thị viền xanh + pin tương ứng active + info-card mở (liên kết SC-012) | P1 | Functional | NEW |
| SC-PHONGGIAODICH-016 | Layout desktop 2 cột | REQ-PHONGGIAODICH-009 | DOC-v1.4-10 | Viewport ≥ 1920px | Load trang Phòng giao dịch | Danh sách trái, map phải cùng hàng; USP + footer full-width dưới | P2 | UI | NEW |
| SC-PHONGGIAODICH-017 | Layout mobile xếp dọc | REQ-PHONGGIAODICH-009 | DOC-v1.4-10 | Viewport ≈ 375px | Load trang Phòng giao dịch | Danh sách trên, map ngay dưới (không side-by-side), USP + footer accordion tiếp theo | P2 | UI | NEW |
| SC-PHONGGIAODICH-018 | ❌ DEPRECATED — Modal địa chỉ cũ hiển thị đủ | REQ-PHONGGIAODICH-010 | DOC-v1.4-10 | Điều kiện trigger xảy ra (giả định — C-PHONGGIAODICH-5) | Modal "Địa chỉ hành chính cũ" xuất hiện | ❌ DEPRECATED (2026-07-30) — user xác nhận qua chat modal này không tồn tại/không còn scope. Xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-010` | P1 | Functional | DEPRECATED |
| SC-PHONGGIAODICH-019 | ❌ DEPRECATED — Validate chưa chọn đủ 3 cấp | REQ-PHONGGIAODICH-010 | DOC-v1.4-10 | Modal đang mở, mới chọn Thành phố (chưa chọn Quận/huyện, Phường/xã) | Bấm "Xác nhận" | ❌ DEPRECATED (2026-07-30) — cùng lý do SC-018 | P1 | Validation | DEPRECATED |
| SC-PHONGGIAODICH-020 | ❌ DEPRECATED — Đóng modal địa chỉ cũ chưa xác nhận | REQ-PHONGGIAODICH-010 | DOC-v1.4-10 | Modal đang mở, chưa chọn dropdown nào | Bấm ✕ | ❌ DEPRECATED (2026-07-30) — cùng lý do SC-018 | P2 | Business Rule | DEPRECATED |
| SC-PHONGGIAODICH-021 | Breadcrumb đúng đường dẫn | REQ-PHONGGIAODICH-011 | DOC-v1.4-10 + DOC-v1.4-12 | User đang ở trang Phòng giao dịch (từ entry point bất kỳ) | Quan sát breadcrumb | Breadcrumb hiển thị `🏠 > Phòng giao dịch` (đa số bằng chứng ảnh thật DOC-v1.4-12, 5/6 frame — hết BLOCKER C-PHONGGIAODICH-1, đã sửa lại 1 lần so với kết luận trước dựa trên URD text); vẫn nên đối chiếu 1 lần khi vibe-test | P3 | UI | NEW |
| SC-PHONGGIAODICH-022 | USP badges đủ nội dung | REQ-PHONGGIAODICH-012 | DOC-v1.4-10 | Trang đã load xong | Cuộn xuống khối USP | Đủ 4 badge đúng icon/tiêu đề/mô tả, đúng thứ tự | P3 | UI | NEW |
| SC-PHONGGIAODICH-023 | Header/Nav desktop đủ trên trang | REQ-PHONGGIAODICH-013 | DOC-v1.4-10 | Truy cập trang (desktop) | Quan sát vùng header phía trên breadcrumb | Đủ thanh utility + thanh nav chính, không vỡ layout | P2 | UI | NEW |
| SC-PHONGGIAODICH-024 | Header/Nav mobile đủ (hamburger/search/vị trí) | REQ-PHONGGIAODICH-014 | DOC-v1.4-10 | Truy cập trang (mobile 375px) | Quan sát vùng header | Đủ hamburger, logo, search rút gọn, vị trí. **Icon giỏ hàng KHÔNG thuộc scope trang này** — nếu xuất hiện trên UI thật là leftover cần dev dọn dẹp, KHÔNG tính là pass criteria (xác nhận qua chat user 2026-07-30, C-PHONGGIAODICH-9a) | P2 | UI | NEW |
| SC-PHONGGIAODICH-025 | Footer desktop đủ nội dung | REQ-PHONGGIAODICH-015 | DOC-v1.4-10 | Trang đã load xong (desktop) | Cuộn xuống cuối trang | Đủ pháp lý/công ty/3 cột sitemap/social/hotline | P3 | UI | NEW |
| SC-PHONGGIAODICH-026 | Footer mobile accordion mở/đóng | REQ-PHONGGIAODICH-015 | DOC-v1.4-10 | Mobile, mục "Về FPT Telecom" đang mở | Bấm tiêu đề "Về FPT Telecom" | Danh sách con thu gọn, icon mũi tên đổi hướng (giả định, chưa có state collapsed để đối chiếu) | P3 | UI | NEW |
| SC-PHONGGIAODICH-027 | Address container hiện/cập nhật theo bộ lọc | REQ-PHONGGIAODICH-016 | DOC-v1.4-10 + DOC-v1.4-13 | Trang Default, chưa chọn Tỉnh/Thành | Chọn Tỉnh/Thành | Ban đầu ẩn → sau khi chọn Tỉnh/Thành: Address container hiện, hiển thị địa chỉ/phạm vi thuộc tỉnh/thành đã chọn (xác nhận qua chat user 2026-07-30 — hết BLOCKER C-PHONGGIAODICH-9b). **MODIFIED 2026-08-06: bỏ bước "chọn thêm Phường/Xã"** — dropdown Phường/Xã không còn tồn tại trên UI (xem REQ-PHONGGIAODICH-002 DEPRECATED) | P3 | UI | NEW |
| SC-PHONGGIAODICH-028 | ❌ DEPRECATED — "Kết quả hiển thị" ẩn mặc định + nội dung khi filter | REQ-PHONGGIAODICH-016 | DOC-v1.4-10 | Trang Default, chưa filter | Quan sát khối dưới Dropdown container | ❌ DEPRECATED (2026-07-30) — user xác nhận phần tử này không tồn tại trên thiết kế thật ("chỗ này không có nhé bỏ ra giúp t"). Xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-016` | P2 | UI | DEPRECATED |
| SC-PHONGGIAODICH-029 | Toggle Map/Satellite | REQ-PHONGGIAODICH-006 | DOC-v1.4-10 | Bản đồ đã load, chế độ mặc định "Map" | Bấm nút "Satellite" | Chuyển ảnh vệ tinh, pin vẫn đủ; bấm lại "Map" trả về bản đồ thường | P2 | Functional | NEW |
| SC-PHONGGIAODICH-030 | Smoke check 3 block chính khi load trang | REQ-PHONGGIAODICH-017 | DOC-v1.4-10 | Truy cập trang, chưa chọn bộ lọc nào | Quan sát toàn bộ màn hình | Đủ 3 block: Tìm kiếm cửa hàng, Bản đồ vị trí cửa hàng, Thông tin cam kết | P1 | UI | NEW |
| SC-PHONGGIAODICH-031 | Giao diện mặc định block Tìm kiếm cửa hàng | REQ-PHONGGIAODICH-001 | DOC-v1.4-10 + DOC-v1.4-13 | Truy cập trang, chưa chọn bộ lọc nào | Quan sát block "Tìm kiếm cửa hàng" | Đủ 1 dropdown "Chọn Tỉnh/Thành phố" ở trạng thái placeholder, chưa chọn giá trị (MODIFIED 2026-08-06 — trước đây là 2 dropdown, dropdown Phường/Xã đã bị bỏ) | P2 | UI | NEW |
| SC-PHONGGIAODICH-032 | Mặc định load danh sách + map khu vực Hồ Chí Minh | REQ-PHONGGIAODICH-018 | DOC-v1.4-10 + chat user | Truy cập trang lần đầu, chưa chọn Tỉnh/Thành nào | Quan sát danh sách cửa hàng + bản đồ | Danh sách + pin trên bản đồ mặc định hiển thị các cửa hàng thuộc khu vực Hồ Chí Minh (không rỗng, không phải toàn quốc) — xác nhận qua chat user 2026-07-30, corroborate bởi ảnh Default sẵn có (3 cửa hàng HCM: Quận 1/7/12) | P1 | Business Rule | NEW |
| SC-PHONGGIAODICH-033 | "Xem chỉ đường" khi không lấy được vị trí user | REQ-PHONGGIAODICH-007 | chat user | Info-card/bottom-sheet đang mở, user CHƯA cấp quyền định vị (geolocation denied) hoặc trình duyệt không lấy được vị trí | Click "Xem chỉ đường" | Desktop: vẫn mở Google Maps ở tab mới; Mobile: vẫn mở APP chỉ đường (không phải tab mới) — cả 2 platform: điểm đến = địa chỉ cửa hàng, **điểm xuất phát để TRỐNG** (không tự điền giá trị mặc định/bịa vị trí nào) — xác nhận qua chat user 2026-07-30, phân biệt platform bổ sung 2026-08-06 | P2 | Validation | NEW |

#### Source Detail per Scenario (verbatim quotes — `references/quoting-guide.md`)

##### SC-PHONGGIAODICH-001 — Chọn Tỉnh/Thành phố từ gợi ý
**Source Quote:**
> "Dropdown 1 hiển thị giá trị đã chọn: `Hồ Chí Minh`"

**Source Location:** `DOC-v1.4-10 §7 "State: valid" · bullet 1`
**Analyst Note:** Happy path filter cơ bản — nền tảng cho các scenario filter khác (SC-003, SC-004).

##### SC-PHONGGIAODICH-002 — Nhập từ khóa không khớp gợi ý nào
**Source Quote:** *(Implicit — no direct quote, xem MEMORY.md §5.1)*

**Source Location:** `DOC-v1.4-10 §9 mục 9`
**Analyst Note:** Negative scenario cho autocomplete — Figma không thiết kế state này, TC sẽ dựa trên pattern chuẩn + đánh dấu cần xác nhận UI thật (C-PHONGGIAODICH-7).

**Source Quote bổ sung (chat user, ✅ RESOLVED 2026-07-30):**
> "Có hỗ trợ ko dấu, ko phân biệt hoa thường -> ko thấy thì ko có data thôi"

**Analyst Note:** Chốt: empty state đơn giản, không message riêng.

##### SC-PHONGGIAODICH-003 — ❌ DEPRECATED (2026-08-06) — Chọn Phường/Xã sau khi đã chọn Tỉnh/Thành
**Source Quote:**
> "Dropdown 2 vẫn ở placeholder `Chọn phường/ Xã` (chưa chọn)"

**Source Location:** `DOC-v1.4-10 §7 "State: valid" · bullet 2`
**Analyst Note:** Happy path 2-level filter; kỳ vọng lọc thu hẹp thêm danh sách/pin (C-PHONGGIAODICH-3).

**Source Quote bổ sung (DOC-v1.4-11, ✅ RESOLVED 2026-07-30, sau đó SUPERSEDED):**
> "Chọn Tỉnh/Thành phố và Phường/Xã, hiển thị tất cả phòng giao dịch trong khu vực phường/xã đã chọn"

**Source Location:** `DOC-v1.4-11 §Wireframe screen description · bảng field · dòng "Bản đồ"`
**Analyst Note:** BA xác nhận filter thu hẹp về đúng Phường/Xã đã chọn — không còn giả định, xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-002`.

**❌ DEPRECATED — Source Quote (DOC-v1.4-13, 2026-08-06):**
> Cả 3 ảnh UI thật chỉ còn 1 dropdown "Chọn Tỉnh/Thành phố", không còn dropdown Phường/Xã.

**Source Location:** `DOC-v1.4-13 · cả 3 ảnh`
**Analyst Note (DEPRECATED):** Dropdown Phường/Xã đã bị bỏ khỏi UI — scenario không còn thực thi được. Xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-002`.

##### SC-PHONGGIAODICH-004 — ❌ DEPRECATED (2026-08-06) — Chọn Phường/Xã khi chưa chọn Tỉnh/Thành
**Source Quote:** *(Implicit — no direct quote, xem MEMORY.md §5.1)*

**Source Location:** `DOC-v1.4-10 §9 mục 3`
**Analyst Note:** Negative/validation scenario cho cascading — BLOCKER chờ xác nhận C-PHONGGIAODICH-3.

**Source Quote bổ sung (DOC-v1.4-11, ✅ Phần lớn RESOLVED 2026-07-30, sau đó SUPERSEDED):**
> "Chọn Phường/Xã tương ứng với Tỉnh/Thành phố đã chọn để xem phòng giao dịch"

**Source Location:** `DOC-v1.4-11 §Wireframe screen description · bảng field · dòng 2 "Chọn Phường/Xã"`
**Analyst Note:** Xác nhận option-list Phường/Xã phụ thuộc Tỉnh/Thành đã chọn (cascading). Residual: UI disable-state chính xác + mâu thuẫn cột "Bắt buộc=Y" cho cả 2 field (C-PHONGGIAODICH-10) — non-blocking, cần verify khi vibe-test.

**Source Quote bổ sung (DOC-v1.4-12, ✅ RESOLVED HOÀN TOÀN 2026-07-30, sau đó SUPERSEDED):**
> "Trong TH chưa chọn tỉnh/thành phố, dropdown phường/xã hiển thị empty list" (comment review, dev/BA Sơn Lương, Figma)

**Source Location:** `DOC-v1.4-12 · "Screenshot From 2026-07-30 14-36-15.png" · sticky note`
**Analyst Note:** Chốt chính xác hành vi UI: **empty list**, không phải disable. Đóng cả residual của C-3 lẫn C-10.

**❌ DEPRECATED — Source Quote (DOC-v1.4-13, 2026-08-06):**
> Cả 3 ảnh UI thật chỉ còn 1 dropdown "Chọn Tỉnh/Thành phố", không còn dropdown Phường/Xã.

**Source Location:** `DOC-v1.4-13 · cả 3 ảnh`
**Analyst Note (DEPRECATED):** Dropdown Phường/Xã đã bị bỏ khỏi UI — scenario không còn thực thi được. Xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-002`.

##### SC-PHONGGIAODICH-005 — Mở dropdown Tỉnh/Thành hiện ô tìm + gợi ý mặc định
**Source Quote:**
> "Placeholder: `Nhập thông tin`; Danh sách gợi ý bên dưới (autocomplete), quan sát được các giá trị mẫu: `Hồ Chí Minh`, `Hà Nội`, `Đà Nẵng`, `Lào Cai`, `Sơn La`"

**Source Location:** `DOC-v1.4-10 §4 "State: Typing & focus" · bullet 1`
**Analyst Note:** UI verification cho trạng thái focus, tiền đề cho SC-006 (filter theo keyword).

##### SC-PHONGGIAODICH-006 — Gõ từ khóa lọc danh sách gợi ý
**Source Quote:** *(Implicit — no direct quote, xem MEMORY.md §5.1)*

**Source Location:** `DOC-v1.4-10 §4 (derived)`
**Analyst Note:** Match rule (prefix/contains/không dấu) chưa xác nhận — C-PHONGGIAODICH-6/7, TC sẽ note assumption "contains, không phân biệt dấu" làm baseline.

**Source Quote bổ sung (chat user, ✅ RESOLVED 2026-07-30):**
> "Có hỗ trợ ko dấu, ko phân biệt hoa thường -> ko thấy thì ko có data thôi"

**Analyst Note:** Chốt match rule = không dấu + không phân biệt hoa/thường (không xác nhận prefix vs contains cụ thể, nhưng đủ để viết TC baseline).

##### SC-PHONGGIAODICH-007 — Danh sách cửa hàng hiển thị đủ thông tin
**Source Quote:**
> "FPT Telecom Quận 1 ... 124 Sương Nguyệt Ánh, Phường Bến Thành, TP. Hồ Chí Minh ... 1900 6600 ... Đã đóng cửa • Mở cửa lúc 08:30"

**Source Location:** `DOC-v1.4-10 §3.2 · ví dụ item đầu`
**Analyst Note:** Core content-integrity check cho mỗi store card.

**Source Quote bổ sung (DOC-v1.4-13, MODIFIED 2026-08-06):**
> "FPT Telecom Quận 1 ... Đã đóng cửa • Mở cửa lúc 08:30 Thứ Hai"

**Source Location:** `DOC-v1.4-13 · UI_0608.png · card đầu tiên`
**Analyst Note:** Ví dụ cập nhật — thêm "Thứ Hai" sau giờ mở cửa cho nhánh "Đã đóng cửa". Xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-005`.

##### SC-PHONGGIAODICH-008 — Scrollbar khi danh sách dài hơn vùng hiển thị
**Source Quote:**
> "Danh sách cửa hàng (`Store list container`, có scroll bar riêng)"

**Source Location:** `DOC-v1.4-10 §3.2 · bullet "Danh sách cửa hàng"`
**Analyst Note:** UI/layout check, priority thấp vì không ảnh hưởng business logic.

##### SC-PHONGGIAODICH-009 — Hiển thị trạng thái "Đang mở" (xanh)
**Source Quote:**
> "`Đang mở` (màu xanh) • `Đóng cửa lúc 22:00`"

**Source Location:** `DOC-v1.4-10 §3.2 · biến thể 2`
**Analyst Note:** Positive case cho business rule hiển thị giờ hoạt động.

##### SC-PHONGGIAODICH-010 — Hiển thị trạng thái "Đã đóng cửa" (đỏ)
**Source Quote:**
> "`Đã đóng cửa` (màu đỏ) • `Mở cửa lúc 08:30`"

**Source Location:** `DOC-v1.4-10 §3.2 · biến thể 1`
**Analyst Note:** Case còn lại (đối lập SC-009) — 2 case này bao phủ đủ 2 trạng thái quan sát được trong Figma.

**Source Quote bổ sung (DOC-v1.4-13, MODIFIED 2026-08-06):**
> "`Đã đóng cửa` (đỏ) • `Mở cửa lúc 08:30 Thứ Hai`" — card `Đang mở` cùng ảnh vẫn giữ `Đóng cửa lúc 22:00`, không có Thứ

**Source Location:** `DOC-v1.4-13 · UI_0608.png`
**Analyst Note:** Format mới: `Mở cửa lúc [HH:mm] Thứ [X]`, chỉ áp dụng nhánh "Đã đóng cửa" (SC-009 "Đang mở" giữ nguyên, không đổi). Xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-005` + C-PHONGGIAODICH-14 (info-card chưa xác nhận cùng format).

##### SC-PHONGGIAODICH-011 — Bản đồ hiển thị đủ pin theo danh sách
**Source Quote:**
> "Google Map nhúng (`Map`/`Satellite` toggle), nhiều pin cửa hàng"

**Source Location:** `DOC-v1.4-10 §3.3 · bullet 1`
**Analyst Note:** Data-integrity check giữa list và map (đếm số lượng khớp).

##### SC-PHONGGIAODICH-012 — Desktop: info-card nổi trên map khi chọn cửa hàng
**Source Quote:**
> "Xem chỉ đường ... Liên hệ tư vấn"

**Source Location:** `DOC-v1.4-10 §3.3 · ví dụ info-card`
**Analyst Note:** Core interaction desktop; hành vi 2 CTA chưa xác nhận (C-PHONGGIAODICH-4) nhưng hiển thị info-card là behavior chắc chắn cần test.

**Source Quote bổ sung (DOC-v1.4-11, ⚠️ SỬA LẠI 2026-07-30 — trước đó overclaim):**
> "Xem chỉ đường ... Click vào button mở chỉ đường từ vị trí của người dùng đến vị trí cửa hàng trong map" · "Liên hệ tư vấn ... Click vào button mở popup mặc định của browser lựa chọn thao tác để liên hệ đến số điện thoại hotline"

**Source Location:** `DOC-v1.4-11 §Wireframe screen description · bảng field, dòng 5-6`
**Analyst Note:** "Liên hệ tư vấn" rõ ràng (`tel:` popup). "Xem chỉ đường" — quote CHỈ nói "trong map", không xác định là bản đồ nhúng hay Google Maps app/tab ngoài; lần trước tôi tự khẳng định "in-map, không mở app ngoài" — đó là suy diễn cá nhân, không phải nguyên văn.

**Source Quote bổ sung (chat user, ✅ RESOLVED HOÀN TOÀN 2026-07-30):**
> "Mở GG map trên tab mới. và chỉ đường từ vị trí user đến PGD, nếu lấy được location user thì điền không thì vị trí hiện tại để rỗng"

**Analyst Note:** Chốt chính xác: mở Google Maps **tab mới** (external), điền chỉ đường vị trí user → PGD. Nếu không lấy được vị trí → để trống (xem thêm SC-PHONGGIAODICH-033).

##### SC-PHONGGIAODICH-013 — Mobile: bottom-sheet chi tiết khi chọn pin
**Source Quote:**
> "Khi user chọn 1 pin/marker trên bản đồ (mobile), hiện bottom-sheet đè phần dưới màn hình"

**Source Location:** `DOC-v1.4-10 §6`
**Analyst Note:** Tương đương mobile của SC-012 — cùng bộ field, khác cơ chế hiển thị (bottom-sheet thay vì floating card).

**Source Quote bổ sung (chat user, MODIFIED 2026-08-06):**
> "trên web thì mở tab mới chỉ đường, mobile thì mở app chỉ đường"

**Analyst Note:** Khác desktop (SC-012, mở tab trình duyệt mới) — trên mobile, "Xem chỉ đường" mở **APP chỉ đường** (native Maps app). "Liên hệ tư vấn" không đổi (vẫn `tel:` popup, giống desktop).

##### SC-PHONGGIAODICH-014 — Đóng info-card/bottom-sheet bằng nút ✕
**Source Quote:**
> "Nút đóng `✕` trên info-card"

**Source Location:** `DOC-v1.4-10 §3.3 & §6`
**Analyst Note:** Basic UI dismiss check, áp dụng cả 2 device.

##### SC-PHONGGIAODICH-015 — Đồng bộ selection giữa danh sách và pin map
**Source Quote:**
> "1 item có thể ở trạng thái "được chọn" (viền xanh, khớp với pin đang active trên map)"

**Source Location:** `DOC-v1.4-10 §3.2 · bullet cuối`
**Analyst Note:** Cross-component sync — rủi ro cao nếu 2 chiều không khớp (dễ gây bug thực tế), nên P1.

##### SC-PHONGGIAODICH-016 — Desktop: layout 2 cột (list trái/map phải)
**Source Quote:**
> "Desktop (1920px, 2 cột: danh sách trái + bản đồ phải)"

**Source Location:** `DOC-v1.4-10 §1`
**Analyst Note:** Layout regression check cho breakpoint desktop.

##### SC-PHONGGIAODICH-017 — Mobile: layout xếp dọc (list trên/map dưới)
**Source Quote:**
> "Mobile (375px, xếp dọc: danh sách trên + bản đồ dưới)"

**Source Location:** `DOC-v1.4-10 §1`
**Analyst Note:** Layout regression check cho breakpoint mobile.

##### SC-PHONGGIAODICH-018 — ❌ DEPRECATED — Modal "Địa chỉ hành chính cũ" hiển thị đủ 3 dropdown + nút
**Source Quote:**
> "Bạn vui lòng xác nhận vị trí lắp đặt để cập nhật vị trí hành chính mới"

**Source Location:** `DOC-v1.4-10 §5`
**Analyst Note:** UI-completeness check cho modal business-critical; trigger condition giả định, cần xác nhận trước automation (C-PHONGGIAODICH-5).

**✅ DEPRECATED — xác nhận qua chat (user, 2026-07-30):**
> Hỏi "Modal còn tồn tại không?" → "không"

**Analyst Note:** Modal không còn scope — SC này DEPRECATED. Xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-010`.

##### SC-PHONGGIAODICH-019 — ❌ DEPRECATED — Bấm "Xác nhận" khi chưa chọn đủ 3 cấp
**Source Quote:** *(Implicit — no direct quote, xem MEMORY.md §5.1)*

**Source Location:** `DOC-v1.4-10 §9 mục 5`
**Analyst Note:** Validation scenario quan trọng nhất của module (ngăn ghi nhận địa chỉ hành chính thiếu cấp) — BLOCKER chờ xác nhận C-PHONGGIAODICH-5, nhưng vẫn giữ P1 vì rủi ro nghiệp vụ cao nếu thiếu validate.

**✅ DEPRECATED — cùng lý do SC-018 (2026-07-30).**

##### SC-PHONGGIAODICH-020 — ❌ DEPRECATED — Đóng modal địa chỉ cũ bằng nút ✕ chưa xác nhận
**Source Quote:**
> "Nút đóng `✕` ở góc trên phải tiêu đề"

**Source Location:** `DOC-v1.4-10 §5`
**Analyst Note:** Business rule về việc "bỏ qua" cập nhật địa chỉ — cần xác nhận persistence behavior (C-PHONGGIAODICH-5).

**✅ DEPRECATED — cùng lý do SC-018 (2026-07-30).**

##### SC-PHONGGIAODICH-021 — Breadcrumb hiển thị đúng đường dẫn trang
**Source Quote:**
> "Breadcrumb: `🏠 > Phòng giao dịch`"

**Source Location:** `DOC-v1.4-10 §3.1`
**Analyst Note:** Cosmetic nhưng cần chốt giá trị đúng trước automation (C-PHONGGIAODICH-1).

**Source Quote bổ sung (DOC-v1.4-11, 2026-07-30 — sau đó phát hiện đây là suy luận SAI, đã sửa lại bên dưới):**
> "Bước 2: Chọn Phòng giao dịch tại menu Liên hệ hỗ trợ ở mục Thanh toán & Hỗ trợ."

**Source Location:** `DOC-v1.4-11 §Workflow · Diễn giải các bước thực hiện · Bước 2`
**Analyst Note:** ~~Xác nhận nhánh điều hướng thật có "Thanh toán & Hỗ trợ" — ủng hộ biến thể breadcrumb mobile~~ — SAI: đây là đường dẫn MENU để tới trang, không phải text breadcrumb hiển thị trên trang. Xem correction dưới.

**Source Quote bổ sung (DOC-v1.4-12, ✅ RESOLVED — CORRECTION 2026-07-30):**
> 5/6 ảnh thật (Desktop Default/valid/Typing&focus, Mobile Default/valid) đều hiển thị breadcrumb `🏠 > Phòng giao dịch`; chỉ 1 ảnh (Mobile Typing&focus) khác

**Source Location:** `DOC-v1.4-12 · toàn bộ 6 ảnh Phòng giao dịch_*.png`
**Analyst Note:** Đa số áp đảo (5/6) → breadcrumb đúng = `🏠 > Phòng giao dịch`. Frame lẻ khả năng lỗi mock. Xem chi tiết correction đầy đủ tại `MEMORY.md §5.1 REQ-PHONGGIAODICH-011`.

##### SC-PHONGGIAODICH-022 — Khối USP 4 badges hiển thị đúng nội dung
**Source Quote:**
> "`Thương hiệu đảm bảo` — `Nhập khẩu bảo hành chính hãng`; `Đổi trả dễ dàng` — `Theo chính sách đổi trả tại FPT Telecom`; `Giao hàng tận nơi` — `Trên toàn quốc, miễn phí`; `Sản phẩm chất lượng` — `Đảm bảo tương thích và độ bền cao`"

**Source Location:** `DOC-v1.4-10 §3.4`
**Analyst Note:** Static content check, priority thấp, có thể là shared component với các trang khác trong site.

##### SC-PHONGGIAODICH-023 — Header/Nav desktop hiển thị đủ trên trang
**Source Quote:**
> "Thanh nav chính: logo `FPT Telecom`; menu `Sản phẩm dịch vụ ▾`, `Tin tức`, `Đặc quyền hội viên ▾`, `Thanh toán & hỗ trợ ▾`; ô tìm kiếm placeholder `Nhập thông tin tìm kiếm`"

**Source Location:** `DOC-v1.4-10 §3.1`
**Analyst Note:** Integration-level check cho component dùng chung khi nhúng vào trang này.

##### SC-PHONGGIAODICH-024 — Header/Nav mobile hiển thị đủ (hamburger/cart/search/vị trí)
**Source Quote:**
> "icon `☰` (hamburger menu...); logo `FPT Telecom`; ô tìm kiếm rút gọn `Tìm kiếm`...; icon giỏ hàng `🛒` kèm badge số lượng (quan sát giá trị mẫu `5`); Ngay dưới thanh header: vị trí `📍 Hồ Chí Minh`"

**Source Location:** `DOC-v1.4-10 §3.1a`
**Analyst Note:** Cart icon scope + badge data source cần xác nhận (C-PHONGGIAODICH-9).

**Source Quote bổ sung (chat user, ✅ RESOLVED 2026-07-30):**
> "không có, ui bị dư"

**Analyst Note:** Icon giỏ hàng KHÔNG thuộc scope trang này — UI leftover, không tính vào pass criteria.

##### SC-PHONGGIAODICH-025 — Footer desktop hiển thị đủ nội dung
**Source Quote:**
> "Giấy chứng nhận ĐKDN số 0101778163... 3 cột sitemap: `Về FPT Telecom`, `Khách hàng FPT Telecom`, `Sản phẩm dịch vụ`... Social icons + hotline `1900 6600`"

**Source Location:** `DOC-v1.4-10 §3.5`
**Analyst Note:** Priority P3 — nội dung tĩnh, rủi ro thấp nhưng vẫn cần integration check.

##### SC-PHONGGIAODICH-026 — Footer mobile — accordion mở/đóng
**Source Quote:**
> "trên mobile, các cột sitemap hiển thị dạng accordion có thể mở/đóng — quan sát mục `Về FPT Telecom` kèm icon mũi tên (`▲` khi mở)"

**Source Location:** `DOC-v1.4-10 §3.5 (ghi chú Footer mobile)`
**Analyst Note:** Chưa quan sát được state collapsed trong Figma — TC sẽ ghi rõ đây là hành vi giả định theo pattern chuẩn.

##### SC-PHONGGIAODICH-027 — Address container hiện/cập nhật theo bộ lọc
**Source Quote:** *(Implicit — hidden=true attribute, no direct text quote)*

**Source Location:** `DOC-v1.4-10 §3.2, §9 mục 11`
**Analyst Note:** Positive TC cho trạng thái ẩn mặc định (có căn cứ); điều kiện hiển thị chưa có căn cứ — không suy đoán (C-PHONGGIAODICH-9).

**Source Quote bổ sung (chat user, ✅ RESOLVED 2026-07-30, sau đó MODIFIED):**
> "Chọn tỉnh thành sẽ hiện địa chỉ thuộc tỉnh thành -> chọn phường xã hiện filter thêm phường xã"

**Analyst Note:** Trigger đã rõ — chốt Expected Result theo rule 2 bước trên.

**Source Quote bổ sung (DOC-v1.4-13, MODIFIED 2026-08-06):** *(gián tiếp — dropdown Phường/Xã không còn trên UI, xem `MEMORY.md §5.1 REQ-PHONGGIAODICH-002`)*

**Analyst Note:** Bước "chọn thêm Phường/Xã" ở trên không còn thực thi được — Address container giờ chỉ còn 1 trigger (hiện khi chọn Tỉnh/Thành).

##### SC-PHONGGIAODICH-028 — ❌ DEPRECATED — "Kết quả hiển thị" ẩn mặc định + nội dung khi có filter
**Source Quote:** *(Implicit — hidden=true attribute, no direct text quote)*

**Source Location:** `DOC-v1.4-10 §3.2, §7, §9 mục 2`
**Analyst Note:** Cùng gốc với C-PHONGGIAODICH-2 — SC/TC verify trạng thái ẩn mặc định, ghi rõ gap cho phần trigger.

**✅ DEPRECATED — xác nhận qua chat (user, 2026-07-30):**
> "chỗ này không có nhé bỏ ra giúp t"

**Analyst Note:** Sau khi hỏi lại rõ hơn (kèm ảnh UI thật cho xem) — user xác nhận phần tử này không tồn tại trên thiết kế thật. SC này DEPRECATED.

##### SC-PHONGGIAODICH-029 — Toggle Map/Satellite trên bản đồ
**Source Quote:**
> "Google Map nhúng (`Map`/`Satellite` toggle)"

**Source Location:** `DOC-v1.4-10 §3.3`
**Analyst Note:** Bổ sung riêng cho hành vi chuyển đổi Map/Satellite (khác SC-011, vốn chỉ đếm pin).

##### SC-PHONGGIAODICH-030 — Trang hiển thị đủ 3 block chính khi load (smoke check)
**Source Quote:** *(Nội dung TC do người soạn gốc cung cấp trực tiếp — xem MEMORY.md §5.1)*

**Source Location:** `DOC-v1.4-10 §3.2, §3.3, §3.4`
**Analyst Note:** Smoke check tổng quan cho cả trang, khác với các TC chi tiết per-block đã có.

##### SC-PHONGGIAODICH-031 — Giao diện mặc định block "Tìm kiếm cửa hàng"
**Source Quote:**
> "Dropdown 1 (placeholder): `Chọn Tỉnh/ Thành phố`" ... "Dropdown 2 (placeholder): `Chọn phường/ Xã`"

**Source Location:** `DOC-v1.4-10 §3.2`
**Analyst Note:** Check trạng thái mặc định gộp cả 2 dropdown, khác SC-001/003 (hành vi chọn giá trị).

**Source Quote bổ sung (DOC-v1.4-13, MODIFIED 2026-08-06):**
> Cả 3 ảnh chỉ còn 1 dropdown `Chọn Tỉnh/ Thành phố`, không có dropdown 2

**Source Location:** `DOC-v1.4-13 · cả 3 ảnh`
**Analyst Note:** Chỉ còn kiểm tra 1 dropdown ở trạng thái placeholder — bỏ phần kiểm tra dropdown Phường/Xã.

##### SC-PHONGGIAODICH-032 — Mặc định load danh sách + map khu vực Hồ Chí Minh (MỚI, 2026-07-30)
**Source Quote:**
> "mặc định nếu chưa chọn Tỉnh thành phố ---> Mặc định load danh sách văn phòng ở HCM" (chat, user)

**Source Location:** Chat trực tiếp, 2026-07-30 — corroborate gián tiếp bởi `DOC-v1.4-12` (`Phòng giao dịch_Default.png`/`-1.png`: 3 cửa hàng HCM hiển thị sẵn dù dropdown chưa chọn)
**Analyst Note:** Business rule mới, khác với SC-031 (chỉ check UI dropdown, không check nội dung danh sách/map). Residual: chưa rõ hardcoded hay theo geolocation (C-PHONGGIAODICH-13, non-blocking).

##### SC-PHONGGIAODICH-033 — "Xem chỉ đường" khi không lấy được vị trí user (MỚI, 2026-07-30)
**Source Quote:**
> "nếu lấy được location user thì điền không thì vị trí hiện tại để rỗng" (chat, user)

**Source Location:** Chat trực tiếp, 2026-07-30 — cùng nguồn resolve C-PHONGGIAODICH-4 (`MEMORY.md §5.1 REQ-PHONGGIAODICH-007`)
**Analyst Note:** Negative/edge-case scenario cho REQ-007 — đảm bảo hệ thống KHÔNG tự bịa vị trí mặc định khi user từ chối quyền định vị hoặc trình duyệt không lấy được. P2 vì là edge case chứ không phải happy path chính (SC-012/013).

**Source Quote bổ sung (chat user, MODIFIED 2026-08-06):**
> "trên web thì mở tab mới chỉ đường, mobile thì mở app chỉ đường"

**Analyst Note:** Cơ chế mở khác nhau theo platform (desktop: tab mới; mobile: app) áp dụng cả ở case này — nhánh mobile không còn "khớp đúng hành vi desktop" như ghi trước đây, chỉ còn giống nhau ở phần điểm xuất phát để trống.

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Origin Version | Priority | Reference |
|-------------|----------|--------|---------------|----------|-----------|

_(Không có — module PHONGGIAODICH là module mới, không có scenario CARRIED từ version nào trước.)_

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| SC-PHONGGIAODICH-003 | Filter Phường/Xã hợp lệ | PHONGGIAODICH | v1.4 (2026-08-06) | Dropdown Phường/Xã bị bỏ khỏi UI (`DOC-v1.4-13`) |
| SC-PHONGGIAODICH-004 | Phường/Xã trước Tỉnh/Thành | PHONGGIAODICH | v1.4 (2026-08-06) | Dropdown Phường/Xã bị bỏ khỏi UI (`DOC-v1.4-13`) |
| SC-PHONGGIAODICH-018 | Modal địa chỉ cũ hiển thị đủ | PHONGGIAODICH | v1.4 (2026-07-30) | Modal "Địa chỉ hành chính cũ" không còn scope (user xác nhận qua chat) |
| SC-PHONGGIAODICH-019 | Validate chưa chọn đủ 3 cấp | PHONGGIAODICH | v1.4 (2026-07-30) | Cùng lý do SC-018 |
| SC-PHONGGIAODICH-020 | Đóng modal địa chỉ cũ chưa xác nhận | PHONGGIAODICH | v1.4 (2026-07-30) | Cùng lý do SC-018 |
| SC-PHONGGIAODICH-028 | "Kết quả hiển thị" ẩn mặc định + nội dung khi filter | PHONGGIAODICH | v1.4 (2026-07-30) | Phần tử UI không tồn tại trên thiết kế thật (user xác nhận qua chat) |
