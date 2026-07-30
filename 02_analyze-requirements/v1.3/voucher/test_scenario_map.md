# Test Scenario Map — v1.3 / module VOU (Auto Voucher Checkout)

## Tổng quan
- Tổng số scenarios: 41 (NEW: 41, MODIFIED: 0, CARRIED: 0)
- Phân bổ priority: P1: 20 | P2: 19 | P3: 2
- Nguồn: DOC-v1.3-02 (FCP Auto Voucher — auto-apply 5 UC) + DOC-v1.3-03 (Figma UI analysis) + đối chiếu draft TC_VOU.1–30 + DOC-v1.4-09 (URD full-flow Internet, bổ sung 2026-07-23 — SC-VOU-041).
- 🚫 4 scenario BLOCKED chờ clarification: SC-VOU-037 (C-VOU-001), SC-VOU-038 (C-VOU-002), SC-VOU-039 (C-VOU-003), SC-VOU-040 (C-VOU-006).
- ⚠️ SC-VOU-041 mới (2026-07-23) — non-blocking, chờ C-VOU-012 (quan hệ với modal "Chọn ưu đãi" đã có).

## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### VOU — Auto-apply logic (DOC-v1.3-02)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-VOU-001 | UC1 Auto-apply | REQ-VOU-002 | DOC-v1.3-02 §UC1 AC-01/04/05 | KH đã login, checkout có context đầy đủ (gói+PTTT+địa chỉ), chưa có voucher, có ≥1 EVC hợp lệ | Lần đầu vào màn Thanh toán, hệ thống tự xử lý (không thao tác thêm) | CO auto-apply đúng 1 EVC có DiscountVAT cao nhất; "Cần thanh toán" = giá gốc − discount; checkout ghi state voucher = auto; không cần user thao tác | P1 | Functional | NEW |
| SC-VOU-002 | UC1 Empty list | REQ-VOU-003 | DOC-v1.3-02 §UC1 AC-02 | KH login, GetListEvoucher trả list rỗng | Vào màn Thanh toán, CO hoàn tất flow | Không apply voucher; "Cần thanh toán" = giá gốc; KHÔNG hiển thị error cho user; màn dùng bình thường | P1 | Exception | NEW |
| SC-VOU-003 | UC1 Recheck fail | REQ-VOU-003 | DOC-v1.3-02 §UC1 AC-03 | Voucher được chọn nhưng Recheck trả result = 0 hoặc -1 | CO nhận kết quả Recheck | CO không apply; checkout = giá gốc; không báo lỗi user | P1 | Exception | NEW |
| SC-VOU-004 | UC1 No stacking | REQ-VOU-002 | DOC-v1.3-02 §UC1 AC-04 | KH có nhiều EVC hợp lệ | CO hoàn tất auto-apply | CO chỉ apply 1 voucher (DiscountVAT cao nhất), KHÔNG cộng dồn combo nhiều voucher | P2 | Business Rule | NEW |
| SC-VOU-005 | UC2 Re-apply on context change | REQ-VOU-004 | DOC-v1.3-02 §UC2 AC-01/02/04/05 | Checkout đang có voucher V1 auto-apply; hasManualVoucher=false | User đổi Gói / PTTT / địa chỉ → FE gọi getlist + get detail | CO remove V1 → tìm voucher tốt nhất context mới (V2, có thể ≠ V1) → apply → tính lại "Cần thanh toán"; state = auto; không crash/stuck | P1 | Functional | NEW |
| SC-VOU-006 | UC2 No valid voucher | REQ-VOU-005 | DOC-v1.3-02 §UC2 AC-03 | Checkout có voucher auto; sau đổi context không còn EVC hợp lệ | User đổi context | CO remove voucher cũ, không apply mới; "Cần thanh toán" về giá gốc; FE nhận "không có voucher"; không error | P2 | Exception | NEW |
| SC-VOU-007 | UC3 No auto when manual exists | REQ-VOU-006 | DOC-v1.3-02 §UC3 AC-01 | Checkout có ≥1 voucher manual + 1 auto (hasManualVoucher=true) | User đổi context | CO KHÔNG tự chạy auto-apply; chờ FE gửi request apply lại [auto+manual] | P1 | Business Rule | NEW |
| SC-VOU-008 | UC3 Keep valid voucher | REQ-VOU-007 | DOC-v1.3-02 §UC3 AC-02 | hasManualVoucher=true; FE apply lại [auto+manual]; voucher vẫn hợp lệ context mới | CO hoàn tất GetEvoucherInfor + Recheck | Voucher giữ nguyên trong checkout; giá tính với voucher đó | P1 | Functional | NEW |
| SC-VOU-009 | UC3 Remove invalid + notify | REQ-VOU-007 | DOC-v1.3-02 §UC3 AC-03 | hasManualVoucher=true; sau đổi context voucher X không còn hợp lệ (result=False) | CO nhận kết quả invalid | CO remove X, Calculate lại, trả FE thông báo "Voucher X không còn phù hợp với lựa chọn hiện tại" (text chờ C-VOU-005); mã X + discount biến mất; không crash | P1 | Exception | NEW |
| SC-VOU-010 | UC3 No replacement | REQ-VOU-008 | DOC-v1.3-02 §UC3 AC-04 | Một số voucher bị remove sau revalidate | CO hoàn tất xử lý | CO KHÔNG tự tìm + apply voucher mới thay thế; checkout về giá theo voucher còn lại (hoặc giá gốc nếu tất cả bị remove) | P2 | Business Rule | NEW |
| SC-VOU-011 | UC4 Remove auto, no re-apply | REQ-VOU-009 | DOC-v1.3-02 §UC4 AC-01 | Checkout có voucher auto, không có manual | User bấm bỏ voucher auto (FE Apply=rỗng) | CO remove voucher; dù hasManualVoucher=false, CO KHÔNG auto-apply lại; giá về gốc | P1 | Business Rule | NEW |
| SC-VOU-012 | UC4 Remove manual keep auto | REQ-VOU-009 | DOC-v1.3-02 §UC4 AC-02 | Checkout có cả voucher manual và auto | User bỏ voucher manual | CO chỉ remove manual; voucher auto giữ nguyên; hasManualVoucher cập nhật theo số manual còn lại | P2 | Functional | NEW |
| SC-VOU-013 | UC4 No auto after user removal + context change | REQ-VOU-010 | DOC-v1.3-02 §UC4 AC-03 | User vừa bỏ voucher, hasManualVoucher=false, sau đó đổi gói/PTTT/địa chỉ | CO nhận context change | CO KHÔNG auto-apply (user đã chủ động bỏ = quyết định không dùng); checkout giữ giá gốc | P1 | Business Rule | NEW |
| SC-VOU-014 | UC5 Revalidate manual only | REQ-VOU-011 | DOC-v1.3-02 §UC5 AC-01/02 | Checkout chỉ còn voucher manual (auto đã bị bỏ), hasManualVoucher=true | User đổi context → FE apply lại [manual] | CO GetEvoucherInfor + Recheck voucher manual; giữ nếu valid; KHÔNG apply voucher auto mới | P2 | Functional | NEW |
| SC-VOU-015 | UC5 Remove invalid manual | REQ-VOU-011 | DOC-v1.3-02 §UC5 AC-03 | Chỉ còn manual; voucher manual không hợp lệ context mới | CO nhận kết quả invalid | CO remove voucher manual, Calculate lại giá gốc, trả FE thông báo phù hợp | P2 | Exception | NEW |
| SC-VOU-016 | Recheck @payment quota | REQ-VOU-012 | DOC-v1.3-02 §UC1 AC-03 + TC_VOU.17 | Đã apply EVC; Recheck sẽ trả result=0 (hết quota) lúc bấm Thanh toán | User bấm "Thanh toán" | Order KHÔNG được tạo; thông báo tiếng Việt "Voucher X không còn hợp lệ"; EVC bị remove, "Cần thanh toán" về giá gốc; user vẫn ở màn Thanh toán, có thể thử lại | P1 | Integration | NEW |
| SC-VOU-017 | Recheck @payment system error | REQ-VOU-012 | DOC-v1.3-02 + TC_VOU.18 | Đã apply EVC; Recheck sẽ trả result=-1 (lỗi hệ thống) | User bấm "Thanh toán" | Order KHÔNG tạo; thông báo lỗi hệ thống tiếng Việt (VD "Hệ thống đang xử lý, vui lòng thử lại"); EVC + giá giữ nguyên; cho thử lại | P2 | Exception | NEW |
| SC-VOU-018 | Recheck @payment success | REQ-VOU-012 | DOC-v1.3-02 + TC_VOU.19 | Đã apply EVC; Recheck trả result=1 (hợp lệ) | User bấm "Thanh toán" | Điều hướng qua màn thanh toán thành công (đơn được tạo với voucher) | P1 | Functional | NEW |

#### Source Detail per Scenario — Auto-apply

##### SC-VOU-001..004 — UC1 (lần đầu vào checkout)
**Source Quote:** xem REQ-VOU-002 / REQ-VOU-003 (`MEMORY.md §4.1`). Trigger: *"Danh sách voucher hợp lệ lớn hơn hoặc bằng 1"*; Post-condition: *"Áp dụng thành công 1 voucher vào checkout"*.
**Source Location:** `DOC-v1.3-02 §C "Yêu cầu chi tiết" · UC1 · Thông tin chung + AC-01..05`
**Analyst Note:** SC-001 happy (DiscountVAT max), SC-002/003 negative tách theo trigger (list rỗng vs Recheck fail) — cùng kết cục giá gốc không lỗi, test riêng để verify cả 2 nhánh; SC-004 khẳng định no-stack (AC-04 — đặc tả "không stack combo").

##### SC-VOU-005..006 — UC2 (đổi context, chỉ voucher auto)
**Source Quote:**
> "CO | Get list voucher hợp lệ -> Remove voucher -> Tìm voucher có giảm giá tốt nhất -> Apply voucher -> Calculate" / "AC-03 … không áp dụng voucher khi không có danh sách voucher hợp lệ"
**Source Location:** `DOC-v1.3-02 §UC2 · Workflow bước 3 + AC-02/AC-03`
**Analyst Note:** SC-005 = re-apply tự động (voucher mới có thể khác). SC-006 = nhánh không còn voucher → giá gốc. Tương ứng draft TC_VOU.4 Kết quả A/B.

##### SC-VOU-007..010 — UC3 (đổi context, auto + manual)
**Source Quote:** xem REQ-VOU-006/007/008. Pre-condition: *"Checkout đang có ít nhất 1 voucher manual và 1 voucher auto"*.
**Source Location:** `DOC-v1.3-02 §UC3 · AC-01..04`
**Analyst Note:** Trục là `hasManualVoucher=true` → CO thụ động. SC-007 (không tự auto), SC-008 (giữ valid), SC-009 (remove invalid + notify — text chờ [[C-VOU-005]]), SC-010 (không thay thế). Khớp draft TC_VOU.5.

##### SC-VOU-011..013 — UC4 (user chủ động bỏ voucher)
**Source Quote:** xem REQ-VOU-009/010.
**Source Location:** `DOC-v1.3-02 §UC4 · AC-01..03`
**Analyst Note:** SC-013 là điểm tinh tế nhất: cùng `hasManualVoucher=false` + đổi context như UC2 nhưng KHÔNG auto-apply vì user vừa chủ động bỏ → cần state phân biệt, ghi [[C-VOU-010]] (mâu thuẫn tiềm ẩn cách hệ thống phân biệt UC2 vs UC4-AC03).

##### SC-VOU-014..015 — UC5 (đổi context, chỉ còn manual)
**Source Quote:** xem REQ-VOU-011.
**Source Location:** `DOC-v1.3-02 §UC5 · AC-01..03`
**Analyst Note:** Chỉ revalidate manual, không sinh auto mới. SC-014 (giữ valid), SC-015 (remove invalid + notify).

##### SC-VOU-016..018 — Recheck lúc bấm "Thanh toán"
**Source Quote:**
> "QLCS sẽ trả result=0 (hết quota) khi recheck" / "result=-1 (lỗi hệ thống)" / "result=1" (draft TC_VOU.17/18/19)
**Source Location:** `DOC-v1.3-02 §A.II Phụ thuộc (Recheck) + §UC1 AC-03` · cụ thể hóa ở `draft TC_VOU.17–19`
**Analyst Note:** Recheck gọi lại lúc xác nhận. 3 nhánh theo mã result. ⚠️ TC_VOU.19 ghi nhầm "result=1 (lỗi hệ thống)" — phải là thành công; mã result cần chốt [[C-VOU-009]]. result=0 → remove + reset (SC-016); result=-1 → giữ EVC + retry (SC-017); result=1 → tạo order (SC-018).

### VOU — UI Checkout / Voucher modal (DOC-v1.3-03)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-VOU-019 | Cart voucher entry | REQ-VOU-014 | DOC-v1.3-03 §II.1.2 | KH ở trang Giỏ hàng (Cart), chưa áp voucher, có ≥1 sản phẩm | Quan sát khu vực Thông tin thanh toán (cột phải) | Link "Nhập các mã ưu đãi của bạn" hiển thị dưới dòng Tạm tính; không hiện tên voucher / số tiền giảm; nút "Tiếp tục" vẫn active | P1 | UI | NEW |
| SC-VOU-020 | Checkout voucher section | REQ-VOU-015 | DOC-v1.3-03 §II.2.6 | KH ở trang Checkout đầy đủ (bước Thanh toán), chưa áp voucher, đã điền thông tin + chọn PTTT | Quan sát section "Thông tin thanh toán" (cột phải) | Button/link "Chọn ưu đãi" hiển thị; "Áp dụng" disabled/link; không hiện voucher/discount; "Cần thanh toán" = giá gốc chưa giảm | P1 | UI | NEW |
| SC-VOU-021 | Modal 2 tab | REQ-VOU-016 | DOC-v1.3-03 §III.4 | KH ở Cart/Checkout, hệ thống có ≥1 voucher khả dụng, đã chọn PTTT | Click "Nhập các mã ưu đãi" / "Chọn ưu đãi" → click lần lượt tab "Mã giảm giá" và "Ưu đãi" | Modal hiện title "Chọn ưu đãi" + nút X; 2 tab "Mã giảm giá"/"Ưu đãi", tab click được highlight; nội dung voucher đúng phân loại từng tab; nút "Xác nhận"/"Đồng ý" cuối modal | P1 | UI | NEW |
| SC-VOU-022 | Voucher card item | REQ-VOU-017 | DOC-v1.3-03 §III.4.2 | Modal "Chọn ưu đãi" đang mở, có ≥1 voucher card | Quan sát chi tiết 1 voucher card | Card đủ: (1) icon màu cam/xanh (2) tên bold (3) mô tả ngắn (4) ngày hết hạn (5) control chọn radio/checkbox (6) link "Điều kiện" → màn chi tiết | P2 | UI | NEW |
| SC-VOU-023 | Modal empty state | REQ-VOU-018 | DOC-v1.3-03 §III.5 | KH ở Cart/Checkout, đơn không có voucher khả dụng (API trả list rỗng), đã chọn PTTT | Click "Chọn ưu đãi" → chờ modal mở | Modal hiện title "Chọn ưu đãi" + X; không có danh sách voucher; hiện illustration empty + text "Tất tiếc, ngay lúc này chưa có ưu đãi."; KHÔNG có nút "Xác nhận" | P1 | UI | NEW |
| SC-VOU-024 | Voucher detail screen | REQ-VOU-019 | DOC-v1.3-03 §III.6 | Modal mở, có voucher card có link "Điều kiện" | Click "Điều kiện" → expand "Xem chi tiết"/"Điều khoản" | Màn Chi tiết Ưu đãi đủ: banner (icon+tên+mô tả+HSD), Hạn sử dụng (dd/MM/yyyy), mô tả Ưu đãi, Áp dụng cho dịch vụ, PTTT, section Xem chi tiết bullet điều khoản, nút "Sử dụng ưu đãi" | P1 | UI | NEW |
| SC-VOU-025 | Apply from detail | REQ-VOU-019 | DOC-v1.3-03 §III.6 / Case C6 | KH đang xem màn Chi tiết Ưu đãi voucher V còn hợp lệ, chưa áp voucher nào | Click "Sử dụng ưu đãi" cuối màn | Màn chi tiết đóng; quay về Checkout; tên/mã V hiển thị trong section Thông tin thanh toán; số tiền giảm + "Cần thanh toán" cập nhật đúng theo V | P1 | Functional | NEW |
| SC-VOU-026 | Mobile sticky bar | REQ-VOU-022 | DOC-v1.3-03 §II.3.6 / Case C9 | KH trên mobile (viewport ≤768px), ở Checkout, đã áp voucher V (VD Giảm 200k) | Quan sát sticky bottom bar dưới màn | Sticky bar hiện tên/mã/icon voucher V; "Cần thanh toán" trong bar = giá gốc − giá trị V; nút "Tiếp tục" active, click được | P2 | UI | NEW |
| SC-VOU-027 | Manual apply valid | REQ-VOU-020 | DOC-v1.3-03 Case C4 + UC-04 | Popup danh sách EVC đang mở, có ≥1 EVC hợp lệ, checkout chưa áp voucher | Chọn 1 EVC hợp lệ (radio/checkbox) → bấm "Đồng ý" → chờ loading | Popup đóng; số tiền giảm EVC hiển thị; "Cần thanh toán" = giá gốc − discount; EVC trạng thái "đang áp dụng"; loading hiện rồi biến mất | P1 | Functional | NEW |
| SC-VOU-028 | Manual apply invalid | REQ-VOU-020 | DOC-v1.3-03 + Recheck | Popup EVC mở; chuẩn bị EVC hết hạn/hết quota (QLCS result ≠ 1) | Chọn EVC không hợp lệ → bấm "Đồng ý" → chờ xử lý | Thông báo lỗi tiếng Việt (VD "Voucher không còn hợp lệ"); tổng đơn KHÔNG đổi; KHÔNG lộ thông tin kỹ thuật nội bộ (tên service/error code) | P1 | Exception | NEW |
| SC-VOU-029 | Manual cancel | REQ-VOU-020 | DOC-v1.3-03 + UC-05 | Đã apply 1 EVC, màn hiển thị giá đã giảm | Mở lại popup → bỏ chọn EVC đang áp → "Đồng ý" xác nhận hủy | Popup đóng; "Cần thanh toán" = giá gốc (chính xác số học); số tiền giảm về 0/biến mất; EVC không còn "đang áp dụng"; không error; KHÔNG call QLCS (CO xử lý nội bộ) | P1 | Functional | NEW |
| SC-VOU-030 | Condition content order | REQ-VOU-021 | DOC-v1.3-03 §III.6.1 + TC_VOU.13 | Popup EVC mở; EVC có ≥1 content (Content1–6) không rỗng | Bấm "Điều kiện" của EVC đó | Popup/màn chi tiết điều kiện mở; hiển thị content theo thứ tự Content1→Content6, bỏ qua dòng rỗng/null; popup danh sách phía sau vẫn hiển thị; không lộ info kỹ thuật | P2 | UI | NEW |
| SC-VOU-031 | Condition empty content | REQ-VOU-021 | TC_VOU.14 (text chờ BA) | Popup EVC mở; EVC có Content1–6 đều rỗng | Bấm "Điều kiện" của EVC không có content | Hiển thị thông báo "Không có thông tin điều kiện" (text chính xác chờ C-VOU-008); không crash/loading mãi; không hiện nội dung rỗng/null | P2 | UI | NEW |
| SC-VOU-032 | Close popup no-op | REQ-VOU-016 | DOC-v1.3-03 §III.4 + TC_VOU.15 | Popup EVC mở; chưa thao tác chọn lần này | Bấm X hoặc click vùng ngoài popup | Popup đóng; nếu trước đó đã apply EVC → giữ apply + giá đã giảm; nếu chưa apply → giá gốc; KHÔNG đổi state checkout | P2 | UI | NEW |
| SC-VOU-033 | Block CTKM count | REQ-VOU-023 | DOC-v1.3-03 + TC_VOU.7 | KH login, có ≥1 EVC hợp lệ với context checkout | Vào màn Thanh toán, chờ tải xong (không thao tác) | Block CTKM/Ưu đãi tự hiển thị với số EVC khả dụng (số nguyên > 0); không cần bấm thêm; không lỗi | P2 | Functional | NEW |
| SC-VOU-034 | Block CTKM hidden | REQ-VOU-023 | DOC-v1.3-03 + TC_VOU.8 | KH login, không có EVC hợp lệ với context | Vào màn Thanh toán, chờ tải xong | Block CTKM ẩn hoặc disabled (không bấm được); không có nút "Xem ưu đãi"; không thông báo lỗi; màn vẫn hoạt động | P2 | UI | NEW |
| SC-VOU-035 | List from cache | REQ-VOU-023 | DOC-v1.3-02 §dependency + TC_VOU.9 | Đang ở Checkout, block CTKM count > 0, DevTools Network mở | Xác nhận GetListEvoucher đã gọi khi load → bấm block CTKM/"Xem ưu đãi" | Popup danh sách EVC mở ngay (không loading delay); Network KHÔNG có request GetListEvoucher mới (dùng cache); mỗi row: voucherCode, description, note, expiredDate (dd/MM/yyyy), nút "Điều kiện" + control chọn | P2 | Performance | NEW |
| SC-VOU-036 | Available count badge | REQ-VOU-023 | DOC-v1.3-03 + TC_VOU.3 | KH login, màn Thanh toán tải xong, có N EVC hợp lệ (biết trước N, VD N=3) | Quan sát badge trên nút "Chọn ưu đãi" | Badge hiển thị đúng N (integer dương); không hiện số âm/sai. ⚠️ Trường hợp N=0 (ẩn hay "0") chờ C-VOU-007 | P3 | UI | NEW |

#### Source Detail per Scenario — UI

##### SC-VOU-019..026 — UI cấu trúc màn / modal / detail / mobile
**Source Quote:** xem REQ-VOU-014..019, REQ-VOU-022 (`MEMORY.md §4.1`). Verbatim text cấu trúc từng section trích trong các REQ tương ứng.
**Source Location:** `DOC-v1.3-03 §II (màn Cart/Checkout/Mobile) + §III (modal/empty/detail) + §IV Case`
**Analyst Note:** Nhóm UI tĩnh — verify hiển thị đúng thành phần Figma. SC-019/020 default-state (chưa áp). SC-021/022 modal + card. SC-023 empty (verbatim "Tất tiếc..."). SC-024/025 detail + apply. SC-026 mobile sticky. Lưu ý SC-023 trùng ngữ nghĩa empty với SC-002 (auto) nhưng khác góc: SC-002 = không auto-apply (backend), SC-023 = UI modal empty (manual mở).

##### SC-VOU-027..029 — Manual apply / invalid / cancel
**Source Quote:**
> "C4 KH chọn voucher thành công … icon tích xanh, hiển thị tên voucher trong ô thanh toán" + Phụ thuộc "UC-04 Manual Apply EVC; UC-05 Cancel EVC"
**Source Location:** `DOC-v1.3-03 §IV Case C4 + DOC-v1.3-02 §A.II Phụ thuộc` · cụ thể hóa `draft TC_VOU.10/11/12`
**Analyst Note:** Luồng manual nền tảng (UC-04/05 đã có). SC-028 invalid dựa Recheck result≠1 + yêu cầu không lộ info kỹ thuật. SC-029 cancel KHÔNG call QLCS (CO nội bộ) — điểm verify quan trọng.

##### SC-VOU-030..032 — Popup điều kiện + đóng popup
**Source Quote:** xem REQ-VOU-021. §III.6.1 liệt kê bullet điều khoản; thứ tự Content1–6 + empty-content text là cụ thể hóa ở draft TC (chờ [[C-VOU-008]]).
**Source Location:** `DOC-v1.3-03 §III.6.1 + draft TC_VOU.13/14/15`
**Analyst Note:** SC-030 ordering, SC-031 empty (text chờ BA), SC-032 đóng popup không đổi state.

##### SC-VOU-033..036 — Hiển thị count / cache / badge
**Source Quote:** xem REQ-VOU-023. Hành vi count/cache/badge là *implicit* suy từ phụ thuộc GetListEvoucher + cụ thể hóa ở draft TC_VOU.3/7/8/9.
**Source Location:** `DOC-v1.3-02 §A.II Phụ thuộc + draft TC_VOU.3/7/8/9`
**Analyst Note:** SC-035 (cache, P2 Performance) verify không double-call API. SC-036 badge N=0 chờ [[C-VOU-007]].

### VOU — Filter / PTTT mismatch (RESOLVED 2026-06-29) + còn chờ clarification

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-VOU-037 | Filter voucher theo điều kiện | REQ-VOU-024 | DOC-v1.3-03 M01/N1 · C-VOU-001 ✅ | KH có voucher; hệ thống (QLCS) trả điều kiện theo địa chỉ + PTTT + chu kỳ; một số voucher không thỏa context đơn | Chọn PTTT/địa chỉ/chu kỳ cụ thể → mở "Chọn ưu đãi" → quan sát danh sách | Danh sách CHỈ hiển thị voucher thỏa **đồng thời** địa chỉ + PTTT + chu kỳ của đơn; voucher không thỏa KHÔNG xuất hiện. Đổi PTTT/địa chỉ/chu kỳ → list cập nhật theo điều kiện mới (N1: không chuyển màn, chỉ thay nội dung) | P2 | Functional | NEW |
| SC-VOU-038 | PTTT/điều kiện mismatch sau khi đã áp | REQ-VOU-026 | DOC-v1.3-03 M04/N4 · C-VOU-002 ✅ | Đã áp voucher V thỏa điều kiện hiện tại (VD PTTT=COD); đang ở Checkout | Đổi PTTT (hoặc địa chỉ/chu kỳ) khiến V không còn thỏa điều kiện | Hệ thống tự **XÓA (auto-remove)** voucher V đã áp + tính lại "Cần thanh toán" về giá theo voucher còn lại/giá gốc; danh sách voucher reload chỉ còn voucher thỏa điều kiện mới (không load voucher không thỏa); có thông báo voucher bị gỡ (text chờ C-VOU-005); không chuyển màn | P2 | Exception | NEW |
| SC-VOU-039 | 🚫 Voucher disabled state | REQ-VOU-025 | DOC-v1.3-03 M02/C8 | Modal mở, danh sách có voucher đã dùng/hết hạn | Click "Chọn ưu đãi" → quan sát voucher card không khả dụng → thử click | **[BLOCKED – C-VOU-003]** Expected UI state: dimmed? text "Đã dùng"? strike-through? không cho click? — Figma chưa thiết kế (Case C8). *Lưu ý: nếu theo C-VOU-001/002 voucher không thỏa điều kiện đã bị ẩn khỏi list, thì state "disabled" có thể chỉ áp cho voucher đã dùng/hết hạn — cần xác nhận có còn hiển thị không* | P2 | UI | NEW |
| SC-VOU-040 | 🚫/⚠️ Apply source=auto | REQ-VOU-013 | DOC-v1.3-02 §thuật ngữ + TC_VOU.6 | DevTools Network mở; user chưa apply thủ công; có EVC hợp lệ | Vào màn Thanh toán → tìm request POST Apply voucher → kiểm Request Body | **[BLOCKED – C-VOU-006]** field `source` = "auto" hay enum khác? + EXECUTE cần API/DevTools (C-VOU-011 PARTIAL — tester có thể thiếu quyền) | P3 | Integration | NEW |

#### Source Detail per Scenario — Filter/Mismatch + còn chờ
##### SC-VOU-037..038 (RESOLVED) — quy tắc lọc + auto-remove
**Source Quote:** xem REQ-VOU-024/026 + Clarification C-VOU-001/002 (đã RESOLVED) ở `requirement_traceability.md §3`.
**Source Location:** `DOC-v1.3-03 §VI MISSING M01/M04 + §V Note N1/N4` · giải đáp BA 2026-06-29
**Analyst Note:** BA chốt: filter theo **địa chỉ + PTTT + chu kỳ** (QLCS trả về); voucher đã áp mà không còn thỏa → auto-remove + reload list. → 2 SC này nay viết được TC. Khớp UC3-AC03 (remove invalid + notify). Câu hỏi phụ còn nhẹ: 3 điều kiện là AND (đã giả định AND); "chu kỳ" = chu kỳ gói (6/12 tháng...).
##### SC-VOU-039..040 (còn chờ) — disabled state + source field
**Source Quote:** xem REQ-VOU-025 + C-VOU-003/006.
**Source Location:** `DOC-v1.3-03 §VI M02 + Case C8` · `DOC-v1.3-02 §A.V`
**Analyst Note:** SC-039 chờ C-VOU-003 (Figma chưa thiết kế state). SC-040 chờ C-VOU-006 + giới hạn execute do C-VOU-011. generate-tc giữ placeholder cho 2 SC này.

### VOU — Voucher text-input trực tiếp (DOC-v1.4-09, bổ sung 2026-07-23)

> Phát hiện qua đối chiếu doc full-flow Internet mới (`00_input/v1.4/CO_Internet/`) khi consolidate module `v1.4/internet-fullflow/`. Doc mô tả 1 ô "Text Input + Button" nhập mã voucher trực tiếp, khác cách mô tả modal "Chọn ưu đãi" 2-tab đã phân tích ở REQ-VOU-016 (chọn từ danh sách). Xem thêm `v1.4/internet-fullflow/MEMORY.md`.

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-VOU-041 | Nhập trực tiếp mã voucher + Áp dụng | REQ-VOU-027 | DOC-v1.4-09 §BƯỚC 2 dòng 43-44, 56 | KH ở Checkout B2, có ô nhập mã voucher (Text Input) + nút "Áp dụng", chưa áp voucher nào | Gõ mã voucher hợp lệ (VD `CA45720AM5KPMFHOAM4ND`) → bấm "Áp dụng" | Voucher được áp thành công; dòng tiền giảm hiển thị màu hồng/đỏ; "Cần thanh toán (Đã bao gồm VAT)" tự động trừ đúng giá trị giảm | P2 | Functional | NEW |

#### Source Detail per Scenario — Voucher text-input

##### SC-VOU-041 — Nhập trực tiếp mã voucher
**Source Quote:**
> "**Mã ưu đãi (Voucher)** (`Text Input + Button`): Nhập mã voucher (VD: `CA45720AM5KPMFHOAM4ND`) và nhấn nút **Áp dụng** hoặc chọn từ danh sách voucher khả dụng." + "Khi áp dụng Voucher thành công: Dòng tiền giảm giá hiển thị màu hồng/đỏ và giá trị **Cần thanh toán (Đã bao gồm VAT)** tự động trừ bớt."

**Source Location:** `DOC-v1.4-09 §BƯỚC 2 · mục 1 dòng 43-44 · mục 2 dòng 56`

**Analyst Note:** Doc full-flow mới mô tả 1 ô nhập mã trực tiếp ngoài cách chọn từ danh sách (modal "Chọn ưu đãi", đã có ở REQ-VOU-016/SC-VOU-021). Chưa rõ đây là field riêng hay tương đương tab "Mã giảm giá" trong modal — xem **C-VOU-012** (non-blocking). Viết SC theo happy-path tối thiểu (nhập mã hợp lệ → áp thành công), tái dùng cơ chế trừ tiền đã biết (REQ-VOU-015/020).

## Scenarios — CARRIED (reference only)
| Scenario ID | Tên ngắn | Module | Origin Version | Priority | Reference |
|-------------|----------|--------|---------------|----------|-----------|
| (none) | — | — | — | — | Module VOU mới; không carry SC từ v1.0/v1.3-PROMO. Tuy nhiên màn Checkout dùng chung COMMON v1.0 → regression COMMON khi tích hợp (xem MASTER-MEMORY §4). |

## Scenarios — DEPRECATED
| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| (none) | — | — | — | — |
