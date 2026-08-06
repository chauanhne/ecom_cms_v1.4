# Test Scenario Map — v1.4 (module FPTID)

## Tổng quan
- Tổng số scenarios: 8 (NEW: 8, MODIFIED: 0, CARRIED: 0)
- Phân bổ priority: P1: 5 | P2: 3 | P3: 0
- Tổng số màn hình (Screen): 1 | Tổng số block: 1

## Block Definitions (Screen → Block → Fields/Rules)

### FPTID

#### Screen: Header — Đăng nhập / Tài khoản (áp dụng toàn site khách hàng, mọi trang)

##### Block: Khu vực Đăng nhập/Tài khoản trên Header

| # | Field/Cột/Action | Rule ngắn (bắt buộc/optional, format, default...) |
|---|-------------------|----------------------------------------------------|
| 1 | Nút "Đăng nhập" (trạng thái chưa đăng nhập) | Click → redirect sang màn hình login FPT ID (external, black-box) |
| 2 | Profile hiển thị (trạng thái đã đăng nhập) | Sau login thành công, thay thế nút "Đăng nhập" — phải khớp đúng tài khoản đang đăng nhập; field cụ thể chưa xác nhận (C-FPTID-002) |
| 3 | Nút/entry point "Đăng xuất" (trạng thái đã đăng nhập) | Click → chấm dứt session hoàn toàn (không chỉ ẩn UI), quay về trạng thái chưa đăng nhập; vị trí chính xác chưa xác nhận (C-FPTID-003) |

**Source Quote:**
> "click Đăng nhập điều hướng qua màn hình login (FPT id) không cần quan tâm giao diện vì đây là hệ thông khác. PM chỉ cần quan tâm login thành công hiển thị đúng profile của account đang login là được, reload giữ login. logout thành công, văng seesion"

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03`

**Scenarios liên quan:** SC-FPTID-001, SC-FPTID-002, SC-FPTID-003, SC-FPTID-004, SC-FPTID-005, SC-FPTID-006, SC-FPTID-007, SC-FPTID-008

## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### FPTID

| Scenario ID | Feature | Screen | Block | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-FPTID-001 | Redirect sang FPT ID | Header — Đăng nhập / Tài khoản | Khu vực Đăng nhập/Tài khoản trên Header | REQ-FPTID-001 | DOC-v1.4-17 | User đang ở web ecp, CHƯA đăng nhập | User click nút "Đăng nhập" | Trình duyệt điều hướng sang màn hình đăng nhập của hệ thống FPT ID (khác domain/hệ thống, không kiểm tra giao diện màn đó) | P1 | Functional | NEW |
| SC-FPTID-002 | Hiển thị đúng profile sau đăng nhập | Header — Đăng nhập / Tài khoản | Khu vực Đăng nhập/Tài khoản trên Header | REQ-FPTID-002 | DOC-v1.4-17 | User đã hoàn tất xác thực thành công tại FPT ID với 1 tài khoản cụ thể (vd Account A) | Trang web ecp quay lại/tải xong sau khi redirect | Web hiển thị đúng thông tin profile khớp với tài khoản A vừa đăng nhập (không hiển thị sai/nhầm tài khoản khác, không rỗng) | P1 | Functional | NEW |
| SC-FPTID-003 | Session giữ nguyên qua reload | Header — Đăng nhập / Tài khoản | Khu vực Đăng nhập/Tài khoản trên Header | REQ-FPTID-003 | DOC-v1.4-17 | User đã đăng nhập thành công, đang xem 1 trang bất kỳ trên web ecp | User reload (F5) trang | Trang tải lại vẫn hiển thị đúng trạng thái đã đăng nhập + đúng profile như trước khi reload, không bị đưa về trạng thái chưa đăng nhập | P1 | Functional | NEW |
| SC-FPTID-004 | Đăng xuất — UI trở về chưa đăng nhập | Header — Đăng nhập / Tài khoản | Khu vực Đăng nhập/Tài khoản trên Header | REQ-FPTID-004 | DOC-v1.4-17 | User đã đăng nhập thành công | User thực hiện thao tác Đăng xuất | Web ecp chuyển ngay về trạng thái CHƯA đăng nhập (hiển thị lại nút "Đăng nhập", không còn hiển thị profile) | P1 | Functional | NEW |
| SC-FPTID-005 | Session không tự phục hồi sau logout | Header — Đăng nhập / Tài khoản | Khu vực Đăng nhập/Tài khoản trên Header | REQ-FPTID-004 | DOC-v1.4-17 | User vừa đăng xuất thành công (theo SC-FPTID-004) | User reload lại trang (F5) hoặc truy cập lại trang bất kỳ trên web ecp | Trang tải lại vẫn ở trạng thái CHƯA đăng nhập — session KHÔNG tự động phục hồi (không phải chỉ ẩn UI tạm thời, session đã bị hủy thật) | P1 | Functional | NEW |
| SC-FPTID-006 | Đổi tài khoản sau khi đăng xuất | Header — Đăng nhập / Tài khoản | Khu vực Đăng nhập/Tài khoản trên Header | REQ-FPTID-002 | DOC-v1.4-17 | User đã đăng xuất khỏi tài khoản A (theo SC-FPTID-004), sau đó đăng nhập lại bằng tài khoản B (khác A) qua FPT ID | Xác thực thành công với tài khoản B, quay lại web ecp | Web hiển thị đúng profile của tài khoản B — KHÔNG còn dính/cache bất kỳ thông tin nào của tài khoản A trước đó | P2 | Functional | NEW |
| SC-FPTID-007 | Hủy luồng đăng nhập giữa chừng | Header — Đăng nhập / Tài khoản | Khu vực Đăng nhập/Tài khoản trên Header | REQ-FPTID-005 | DOC-v1.4-17 | User click nút "Đăng nhập", đã được điều hướng sang màn hình FPT ID nhưng CHƯA hoàn tất xác thực | User đóng tab/bấm Back trở lại web ecp mà không hoàn tất đăng nhập tại FPT ID | Web ecp vẫn ở trạng thái CHƯA đăng nhập, không báo lỗi/crash, không hiển thị trạng thái loading treo vô hạn | P2 | Negative | NEW |
| SC-FPTID-008 | Back trình duyệt sau đăng xuất | Header — Đăng nhập / Tài khoản | Khu vực Đăng nhập/Tài khoản trên Header | REQ-FPTID-004 | DOC-v1.4-17 | User vừa đăng xuất thành công (theo SC-FPTID-004), đang ở trang web ecp trạng thái chưa đăng nhập | User bấm nút Back của trình duyệt (quay lại trang trước đó lúc còn đăng nhập, có thể từ cache) | Trang hiển thị vẫn ở trạng thái CHƯA đăng nhập (không lộ lại thông tin/profile đã đăng nhập từ cache trình duyệt) | P2 | Negative | NEW |

#### Source Detail per Scenario (verbatim quotes — `references/quoting-guide.md`)

##### SC-FPTID-001 — Click "Đăng nhập" điều hướng sang màn login FPT ID

**Source Quote:**
> "click Đăng nhập điều hướng qua màn hình login (FPT id) không cần quan tâm giao diện vì đây là hệ thông khác"

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Given/When/Then derive trực tiếp từ mô tả: hành động click nút Đăng nhập (When) khi chưa đăng nhập (Given) dẫn tới redirect sang FPT ID (Then). Vì PM chỉ định rõ "không cần quan tâm giao diện" của FPT ID, Then chỉ assert việc điều hướng xảy ra (URL/domain đổi sang hệ thống FPT ID), KHÔNG assert nội dung màn hình đó.

##### SC-FPTID-002 — Đăng nhập thành công hiển thị đúng profile

**Source Quote:**
> "PM chỉ cần quan tâm login thành công hiển thị đúng profile của account đang login là được"

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Đây là tiêu chí nghiệm thu cốt lõi #1. Then assert "đúng profile khớp tài khoản" ở mức generic (chưa có field-level spec, xem C-FPTID-002) — mục tiêu chính là phát hiện lỗi loại "hiển thị sai/nhầm tài khoản" (đã từng xảy ra ở các module khác trong project, vd stale cache profile).

##### SC-FPTID-003 — Reload giữ trạng thái đăng nhập

**Source Quote:**
> "reload giữ login"

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Tiêu chí nghiệm thu cốt lõi #2, diễn giải trực tiếp thành Given/When/Then: đã đăng nhập (Given) → reload (When) → vẫn giữ đăng nhập đúng account (Then).

##### SC-FPTID-004 — Đăng xuất — UI trở về trạng thái chưa đăng nhập

**Source Quote:**
> "logout thành công, văng seesion"

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Nửa đầu của tiêu chí nghiệm thu cốt lõi #3 — verify phần UI-visible ngay sau khi đăng xuất. Giữ nguyên chính tả gốc "seesion" trong Source Quote theo đúng nguyên tắc verbatim (không sửa typo).

##### SC-FPTID-005 — Session không tự phục hồi sau logout

**Source Quote:**
> "logout thành công, văng seesion"

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Nửa sau của tiêu chí nghiệm thu #3 — chữ "văng" (kick out hẳn) hàm ý session phải bị hủy thật sự, không chỉ ẩn UI tạm thời. Tách thành SC riêng (khác SC-FPTID-004) vì đây là 1 assertion độc lập, có thể pass/fail khác nhau (vd bug thường gặp: logout xóa cookie phía client nhưng token server vẫn còn hiệu lực, hoặc UI ẩn nhưng reload lại tự động login lại do cache).

##### SC-FPTID-006 — Đổi tài khoản sau khi đăng xuất

**Source Quote:** *(Implicit — no direct quote, suy luận từ REQ-FPTID-002 "hiển thị đúng profile")*

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03 (derived)`

**Analyst Note:** Không được PM nêu trực tiếp nhưng là edge case tự nhiên của "hiển thị đúng profile" — nếu chỉ test 1 tài khoản duy nhất thì không phát hiện được lỗi caching/session-mixing giữa các account. Bổ sung theo nguyên tắc mỗi requirement cần boundary/edge scenario khi có input đa dạng (ở đây là "tài khoản nào đang đăng nhập").

##### SC-FPTID-007 — Hủy luồng đăng nhập giữa chừng

**Source Quote:** *(Implicit — no direct quote)*

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03 (derived)`

**Analyst Note:** Negative scenario bắt buộc cho REQ-FPTID-001 (luồng redirect external) — xem Analyst Note của REQ-FPTID-005 trong `MEMORY.md §4.1`.

##### SC-FPTID-008 — Back trình duyệt sau đăng xuất

**Source Quote:** *(Implicit — no direct quote, suy luận từ "văng session")*

**Source Location:** `DOC-v1.4-17 · Chat trực tiếp với PM (user), 2026-08-03 (derived)`

**Analyst Note:** Case bảo mật thường gặp liên quan trực tiếp REQ-FPTID-004 — nếu web dùng cache trình duyệt (bfcache) hiển thị lại trạng thái đã đăng nhập khi bấm Back sau logout, đây là dấu hiệu session/UI không thực sự bị "văng" như PM yêu cầu. Cùng nhóm rủi ro với SC-FPTID-005 nhưng khác cơ chế kiểm tra (browser cache thay vì reload từ server).

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Screen | Block | Origin Version | Priority | Reference |
|-------------|----------|--------|--------|-------|---------------|----------|-----------|

_Không có — module hoàn toàn mới, 0 CARRIED._

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|

_Không có._
