# Test Scenario Map — v1.3

## Tổng quan
- Tổng số scenarios (cumulative): 57 — **Active: 53** (0 blocked) | DEPRECATED: 4 (SC-PROMO-031/034/035/052 — SC-PROMO-034 deprecated 2026-07-07 cập nhật 3)
- Phân bổ priority (active): P1: 21 | P2: 25 | P3: 7
- Module: **PROMO** — Quản lý nội dung Ưu đãi gói bán (admin Product Hub). Nguồn: **DOC-v1.3-01 rev.2** (`..._03072026.docx`, 03/07/2026) + **DOC-v1.3-06** (`update ngay 0707.odt`, ghi chú rời — đã QC xác nhận 2026-07-07) + **QC bằng lời qua chat (2026-07-07, cập nhật 3)**.
- ⚠️ **rev.2 (03/07):** BA gỡ nhóm đi-kèm/Extra + auto-cycle + tab SKU-trong-gói (DEPRECATE 031/035/052); thêm unique BR-06 + ẩn kênh đã dùng + SKU cascade + Enter + 2-tab-giữ-data (MODIFY 008/027/029/030/043, +NEW 053/054/055). Bộ TC cần regenerate.
- ✅ **DOC-v1.3-06 (07/07 — đã resolve):** +SC-PROMO-056 (rule cả gói bán khi để trống Gói tính cước+Chu kỳ — optional) + SC-PROMO-057 (tab "SKU" = placeholder, phát triển sau). **Cả 2 unblocked, sẵn sàng generate-tc.** Kèm 3 sửa lại trên SC hiện có: SC-027 (Kênh bán = multi-select, không phải Dropdown), SC-029 (logic đa-gói = AND/intersection, không phải OR+DISTINCT), SC-030 (tên tab = "Gói bán", không phải "SKU Main"). Màn Danh sách KHÔNG đổi.
- ✅ **QC bằng lời qua chat (07/07, cập nhật 3):** (1) **SC-PROMO-034 DEPRECATED** — bỏ error message "Chu kỳ đã tồn tại..."; hành vi chuẩn duy nhất = ẩn option chu kỳ đã chọn (SC-PROMO-033). (2) **SC-PROMO-029 MODIFIED** — load sản phẩm tab "Gói bán" KHÔNG phân biệt Dịch vụ/Thiết bị/Phí (C-PROMO-015 OPEN non-blocking: phạm vi "Phí" + tương tác với rule AND/intersection cần QC/BA xác nhận thêm). (3) **SC-PROMO-032** — note bổ sung xác nhận default "Trả trước" áp dụng LUÔN LUÔN, không đổi expected. **⚠️ 54 TC active hiện có cần sync: DEPRECATE TC-PROMO-034, MODIFY TC-PROMO-029 + TC-PROMO-032 (note).**
- CARRIED cross-version (ngoài bảng dưới): 68 SC v1.0 — xem mục "Scenarios — CARRIED".

## Scenarios — NEW & MODIFIED (chi tiết đầy đủ)

### PROMO — Quản lý nội dung Ưu đãi gói bán

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-PROMO-001 | Xem danh sách | REQ-PROMO-001 | §1 | Admin đã đăng nhập, có quyền, có dữ liệu ưu đãi gói bán | Mở menu Quản lý nội dung → Ưu đãi gói bán | Hiển thị 20 bản ghi đầu, sắp xếp theo Thời gian cập nhật gần nhất, mặc định trang 1/20-trang | P1 | Functional | NEW |
| SC-PROMO-002 | Tìm kiếm | REQ-PROMO-002 | §1 | Đang ở màn danh sách | Click ô tìm kiếm → gõ từ khóa → chọn nhiều gói bán | Gói đã chọn hiện chip có ×, highlight nền xanh+check trong popup và highlight dòng tương ứng trong bảng; bảng lọc realtime theo gói đã chọn | P1 | Functional | NEW |
| SC-PROMO-003 | Tìm kiếm | REQ-PROMO-002 | §1 | Đang ở ô tìm kiếm gói bán | Gõ từ khóa khác hoa/thường so với tên gói (vd "combo" vs "Combo") | Vẫn trả về gợi ý đúng (không phân biệt hoa thường) | P2 | Business Rule | NEW |
| SC-PROMO-004 | Tìm kiếm/Popup | REQ-PROMO-003 | §1 | Popup gợi ý gói bán (hoặc Dịch vụ/Thiết bị, SKU) đang mở | Chọn/bỏ chọn các giá trị rồi click ra ngoài vùng điều khiển | Popup KHÔNG tự đóng khi chọn/bỏ chọn; chỉ đóng khi click ra ngoài | P2 | Business Rule | NEW |
| SC-PROMO-005 | Bộ lọc | REQ-PROMO-004 | §1 | Đang ở màn danh sách | Chọn 1 giá trị "Loại gói" (vd Internet) → click Tìm kiếm | Bảng chỉ hiển thị gói thuộc Loại gói đã chọn | P2 | Functional | NEW |
| SC-PROMO-006 | Bộ lọc | REQ-PROMO-004 | §1 | Đang ở màn danh sách | Chọn "Loại sản phẩm" = Dịch vụ (hoặc Thiết bị) → Tìm kiếm | Bảng lọc theo loại sản phẩm trong gói bán | P2 | Functional | NEW |
| SC-PROMO-007 | Bộ lọc | REQ-PROMO-004 | §1 | Đang ở màn danh sách | Chọn nhiều giá trị bộ lọc "Dịch vụ/Thiết bị" (Internet, FPT Play…) → Tìm kiếm | Bảng lọc theo OR các giá trị đã chọn; chip có ×, nút × đỏ bỏ tất cả | P2 | Functional | NEW |
| SC-PROMO-008 | Bộ lọc | REQ-PROMO-004 | §1 | Đã chọn ≥1 giá trị bộ lọc Dịch vụ/Thiết bị (Service) | Mở bộ lọc SKU → chọn nhiều SKU → Tìm kiếm (hoặc Enter) | Dropdown SKU **chỉ liệt kê SKU thuộc Service đã chọn** (lấy theo Subservice, cascade); bảng lọc theo OR các SKU đã chọn | P2 | Functional | MODIFIED(rev.2) |
| SC-PROMO-009 | Bộ lọc | REQ-PROMO-004 | §1 | Đang ở màn danh sách | Chọn đồng thời Loại gói + Loại sản phẩm + Dịch vụ/Thiết bị + SKU → click Tìm kiếm **hoặc nhấn Enter** (rev.2) | Bảng lọc kết hợp AND giữa các bộ lọc, OR trong cùng bộ lọc; Enter kích hoạt tìm kiếm tương đương nút | P1 | Business Rule | MODIFIED(rev.2) |
| SC-PROMO-010 | Phân trang | REQ-PROMO-005 | §1 | Danh sách có > 20 bản ghi | Điều hướng trang sau/trước/chọn số trang; đổi số bản ghi/trang | Bảng tải đúng trang & đúng số bản ghi/trang đã chọn | P2 | Functional | NEW |
| SC-PROMO-011 | Bulk-edit | REQ-PROMO-007 | §1 | Mới vào màn danh sách, chưa tick dòng nào | Quan sát nút "Chỉnh sửa" (chung) | Nút Chỉnh sửa disable mặc định | P1 | Business Rule | NEW |
| SC-PROMO-012 | Bulk-edit | REQ-PROMO-007 | §1 | Đang ở màn danh sách | Tick ≥1 dòng các gói bán CÙNG Loại gói → click Chỉnh sửa | Nút Chỉnh sửa enable; mở màn Chỉnh sửa nhiều cho các gói đã chọn | P1 | Business Rule | NEW |
| SC-PROMO-013 | Bulk-edit | REQ-PROMO-007 | §1 | Đang ở màn danh sách | Tick các gói bán KHÁC Loại gói nhau | Nút Chỉnh sửa không enable (hoặc chặn thao tác) — chỉ cho gói cùng Loại gói | P1 | Business Rule | NEW |
| SC-PROMO-014 | Chọn dòng | REQ-PROMO-008 | §1 | Đang ở 1 trang danh sách | Tick checkbox header (chọn tất cả) | Chọn/bỏ chọn toàn bộ dòng của TRANG hiện tại; hiển thị số dòng đã chọn | P2 | Functional | NEW |
| SC-PROMO-015 | Điều hướng | REQ-PROMO-009 | §1 | Đang ở màn danh sách | Click nút "+ Tạo mới" | Điều hướng sang màn Tạo mới nội dung ưu đãi gói bán | P1 | Functional | NEW |
| SC-PROMO-016 | Điều hướng | REQ-PROMO-009 | §1 | Đang ở màn danh sách, có bản ghi | Click icon Chỉnh sửa tại 1 dòng | Mở màn Chỉnh sửa nội dung ưu đãi của bản ghi tương ứng (edit đơn) | P1 | Functional | NEW |
| SC-PROMO-017 | Luồng rỗng | REQ-PROMO-011 | §1 | Hệ thống chưa có dữ liệu ưu đãi gói bán | Mở màn danh sách | Hiển thị "Không có dữ liệu" | P2 | Functional | NEW |
| SC-PROMO-018 | Luồng rỗng | REQ-PROMO-011 | §1 | Có dữ liệu | Tìm kiếm/lọc với điều kiện không khớp bản ghi nào | Hiển thị "Không tìm thấy kết quả phù hợp" | P2 | Functional | NEW |
| SC-PROMO-019 | Bỏ lọc | REQ-PROMO-011 | §1 | Đang có chip/bộ lọc áp dụng | Bỏ chọn toàn bộ chip & bộ lọc | Bảng trở về hiển thị toàn bộ danh sách | P2 | Functional | NEW |
| SC-PROMO-020 | Phân quyền | REQ-PROMO-012 | §1 | User KHÔNG có quyền xem danh sách | Truy cập chức năng | Hiển thị "Bạn không có quyền truy cập chức năng này." | P2 | Permission | NEW |
| SC-PROMO-021 | Ngoại lệ | REQ-PROMO-012 | §1 | Mất kết nối/lỗi máy chủ | Tải danh sách | Hiển thị "Không thể tải dữ liệu. Vui lòng thử lại sau." | P3 | Exception | NEW |
| SC-PROMO-022 | Hiển thị | REQ-PROMO-010 | §1 | Có gói bán không gắn SKU | Xem dòng tương ứng cột SKU | Cột SKU hiển thị "—" | P3 | UI | NEW |
| SC-PROMO-023 | Hiển thị | REQ-PROMO-010 | §1 | Có bản ghi với thời gian tạo/cập nhật | Xem cột Thời gian tạo & Thời gian cập nhật | Định dạng dd/mm/yyyy hh:mm (24h) | P3 | UI | NEW |
| SC-PROMO-024 | Tạo mới | REQ-PROMO-013 | §2 | Ở màn Tạo mới, đã chọn Loại gói/Gói bán/Kênh bán, khai báo ≥1 chu kỳ + nội dung hợp lệ | Click "Lưu" | Hệ thống validate OK, lưu bản ghi, hiển thị thông báo thành công, quay về danh sách (bản ghi mới xuất hiện) | P1 | Functional | NEW |
| SC-PROMO-025 | Tạo mới | REQ-PROMO-014 | §2 | Ở màn Tạo mới | Chọn 1 Loại gói (vd Internet) TRƯỚC | Dropdown Gói bán chỉ liệt kê gói đang hoạt động thuộc Loại gói đã chọn (Loại gói chọn-trước-để-filter; BR-02 đã bỏ — C-PROMO-001 RESOLVED) | P1 | Business Rule | NEW |
| SC-PROMO-026 | Tạo mới | REQ-PROMO-014 | §2 | Đã chọn Loại gói | Chọn nhiều Gói bán trong cùng Loại gói | Cho phép chọn nhiều gói (cùng Loại gói); không cho gói khác Loại gói | P1 | Business Rule | NEW |
| SC-PROMO-027 | Tạo mới | REQ-PROMO-015 | §2 | Đã chọn ≥1 Gói bán | Mở Kênh bán (**multi-select**, C-PROMO-009 RESOLVED 07/07 — "Dropdown" ở rev.2 ghi sai) | Chỉ hiển thị các kênh CHUNG của tất cả gói đã chọn (logic AND); chọn nhiều, chip có × | P1 | Business Rule | MODIFIED(rev.2) |
| SC-PROMO-028 | Tạo mới | REQ-PROMO-016 | §2 | Ở màn Tạo mới, để trống Gói bán hoặc Kênh bán | Click "Lưu" | Hiển thị lỗi tại trường: "Trường này là bắt buộc"; không lưu | P1 | Validation | NEW |
| SC-PROMO-029 | Tạo mới | REQ-PROMO-017 | §2 | Đã chọn Gói bán | Hệ thống sinh danh sách Sản phẩm | **Chỉ hiển thị Dịch vụ Main + Thiết bị Main** (rev.2 gỡ nhóm đi kèm/Extra): Dịch vụ Main = hiển thị chung chu kỳ; Thiết bị Main = **AND/intersection tuyệt đối giữa các gói** (C-PROMO-007 RESOLVED 07/07 — chỉ SKU chung TẤT CẢ gói mới hiện, không có SKU chung → rỗng; thay cho OR+DISTINCT) | P1 | Business Rule | MODIFIED(rev.2) |
| SC-PROMO-030 | Tạo mới | REQ-PROMO-017 | §2 | Đã sinh sản phẩm | Chọn Tab **"Gói bán"** (C-PROMO-012 RESOLVED 07/07 — KHÔNG đổi tên "SKU Main") | Hiển thị SKU Dịch vụ Main và/hoặc Thiết bị Main; mặc định chu kỳ Dịch vụ 1–13 tháng | P2 | Business Rule | MODIFIED(rev.2) |
| ~~SC-PROMO-031~~ | Tạo mới | REQ-PROMO-017 | §2 | — | ~~Chọn Tab "SKU trong gói"~~ | **DEPRECATED (rev.2)** — BA gỡ Tab "SKU trong gói" và nhóm Thiết bị đi kèm khỏi logic hiển thị | P2 | Business Rule | **DEPRECATED(rev.2)** |
| SC-PROMO-032 | Tạo mới | REQ-PROMO-018 | §2 | Sản phẩm có cả SKU dịch vụ & thiết bị | Quan sát dropdown "Gói tính cước" | Enable (Trả trước/Trả sau, mặc định Trả trước) với SKU Dịch vụ billing/SA; disable với Thiết bị đi kèm/lẻ | P2 | Business Rule | NEW |
| SC-PROMO-033 | Tạo mới | REQ-PROMO-019 | §2 | Đang khai báo chu kỳ cho 1 Dịch vụ | Chọn 1 chu kỳ rồi mở lại dropdown Chu kỳ | Chu kỳ đã chọn bị ẩn (chỉ chọn 1 lần); dropdown disable với SKU thiết bị | P1 | Business Rule | NEW |
| ~~SC-PROMO-034~~ | Tạo mới | REQ-PROMO-020 | §2 | — | ~~Thêm chu kỳ trùng X trong cùng sản phẩm~~ | **DEPRECATED (07/07, cập nhật 3)** — QC bỏ error message "Chu kỳ đã tồn tại..."; hành vi chuẩn duy nhất = ẩn option đã chọn (đã có trong SC-033) | P1 | Validation | **DEPRECATED(07/07-3)** |
| ~~SC-PROMO-035~~ | Tạo mới | REQ-PROMO-019 | §2 | — | ~~Chọn chu kỳ cho Dịch vụ chính~~ | **DEPRECATED (rev.2)** — BA gỡ rule "chu kỳ Dịch vụ bổ sung sinh tự động theo Dịch vụ chính" (khớp việc gỡ nhóm bổ sung/Extra) | P2 | Business Rule | **DEPRECATED(rev.2)** |
| SC-PROMO-036 | Tạo mới | REQ-PROMO-021 | §2 | Đang nhập Tag line | Nhập 100 ký tự (hợp lệ) rồi thử nhập 101 | 100 ký tự chấp nhận; chặn/cắt tại 101 (BVA) | P2 | Validation | NEW |
| SC-PROMO-037 | Tạo mới | REQ-PROMO-022 | §2 | Đang ở 1 chu kỳ có 1 dòng nội dung | Nhấn "+" thêm dòng đến 5 dòng rồi thử thêm dòng thứ 6; nhấn "×" xóa về 1 dòng | Tối đa 5 dòng/chu kỳ; giữ tối thiểu 1 dòng (không xóa được dòng cuối) | P1 | Business Rule | NEW |
| SC-PROMO-038 | Tạo mới | REQ-PROMO-022 | §2 | Đang nhập 1 dòng Nội dung ưu đãi | Nhập 255 ký tự rồi thử 256 | 255 chấp nhận; chặn/cắt tại 256 (BVA) | P2 | Validation | NEW |
| SC-PROMO-039 | Tạo mới | REQ-PROMO-023 | §2 | Đang khai báo chu kỳ cho 1 Dịch vụ | Nhấn "+" thêm chu kỳ tới 36 rồi thử thêm chu kỳ 37 | Tối đa 36 chu kỳ/Dịch vụ; chặn vượt (BVA) | P2 | Business Rule | NEW |
| SC-PROMO-040 | Tạo mới | REQ-PROMO-024 | §2 | Khối chu kỳ đang mở rộng | Click icon thu gọn/mở rộng | Thu gọn/mở rộng danh sách nội dung ưu đãi của chu kỳ | P3 | UI | NEW |
| SC-PROMO-041 | Tạo mới | REQ-PROMO-025 | §2 | Ở editor "Mô tả ưu đãi gói trang chi tiết" | Dùng định dạng (đậm/nghiêng/gạch chân/căn lề/danh sách/màu/cỡ chữ); nhập tới 2000 ký tự | Định dạng áp dụng đúng; chặn tại 2000 ký tự (BVA) | P2 | Functional | NEW |
| SC-PROMO-042 | Tạo mới | REQ-PROMO-025 | §2 | Ở editor "Mô tả thông tin thanh toán" | Dùng định dạng + nhập tới 2000 ký tự | Định dạng đúng; chặn tại 2000 ký tự | P2 | Functional | NEW |
| SC-PROMO-043 | Tạo mới | REQ-PROMO-026 | §2 | Đã chọn N gói bán + M kênh bán + nội dung | Click "Lưu" | Hệ thống lưu bản ghi theo từng gói bán + kênh bán (mỗi cặp gói+kênh = 1 bản ghi); **unique: mỗi cặp (gói bán, kênh bán) chỉ tồn tại 1 bản ghi** (BR-06 rev.2) | P2 | Business Rule | MODIFIED(rev.2) |
| SC-PROMO-044 | Tạo mới | REQ-PROMO-027 | §2 | Đang nhập dở ở màn Tạo mới | Click "Hủy" | Quay về danh sách, không lưu dữ liệu | P2 | Functional | NEW |
| SC-PROMO-045 | Tạo mới | REQ-PROMO-027 | §2 | Lỗi hệ thống khi lưu | Click "Lưu" | Hiển thị "Không thể lưu dữ liệu. Vui lòng thử lại sau." | P3 | Exception | NEW |
| SC-PROMO-046 | Chỉnh sửa đơn | REQ-PROMO-028 | §3 | Có bản ghi ưu đãi tồn tại | Click icon Chỉnh sửa dòng | Màn Chỉnh sửa load dữ liệu hiện tại; Gói bán/Loại gói/Kênh bán = **cho phép chỉnh sửa** (editable; câu "chỉ đọc" ở Basic Flow đã bỏ — C-PROMO-002 RESOLVED) | P1 | Functional | NEW |
| SC-PROMO-047 | Chỉnh sửa đơn | REQ-PROMO-029 | §3 | Đang ở màn Chỉnh sửa đơn | Sửa chu kỳ/tag line/nội dung ưu đãi → click "Lưu" | Validate OK (không trùng chu kỳ), cập nhật bản ghi, ghi nhận Người+Thời gian cập nhật, thông báo thành công, danh sách sort lại theo thời gian cập nhật | P1 | Functional | NEW |
| SC-PROMO-048 | Chỉnh sửa đơn | REQ-PROMO-030 | §3 | Đã thay đổi nội dung chưa lưu | Click "Hủy" | Cảnh báo có thay đổi chưa lưu; xác nhận → về danh sách không lưu | P2 | Functional | NEW |
| SC-PROMO-049 | Chỉnh sửa đơn | REQ-PROMO-030 | §3 | Bản ghi bị người khác xóa/sửa trong lúc đang chỉnh sửa | Click "Lưu" | Hiển thị "Dữ liệu đã thay đổi, vui lòng tải lại." | P2 | Exception | NEW |
| SC-PROMO-050 | Chỉnh sửa nhiều | REQ-PROMO-031 | §4 | Đã chọn nhiều gói bán cùng Loại gói ở danh sách | Click Chỉnh sửa → khai báo nội dung mới → "Lưu" | Màn Chỉnh sửa nhiều clear hết nội dung (không load lại dữ liệu cũ); Lưu = ghi đè nội dung tất cả bản ghi đã chọn (coi như tạo mới) | P1 | Business Rule | NEW |
| SC-PROMO-051 | Chỉnh sửa nhiều | REQ-PROMO-032 | §4 | Ở danh sách | Chọn các gói cùng Loại gói + cùng config rồi Chỉnh sửa & Lưu | Chỉ enable khi gói **cùng Loại gói VÀ cùng config**; Lưu thành công ghi nhận Người+Thời gian cập nhật, danh sách sort lại (C-PROMO-007 RESOLVED) | P1 | Business Rule | NEW |
| ~~SC-PROMO-052~~ | Tạo mới (đa-gói) | REQ-PROMO-017 | §2 | — | ~~Quan sát SKU nhóm Thiết bị đi kèm + bổ sung~~ | **DEPRECATED (rev.2)** — BA gỡ nhóm Thiết bị đi kèm + Dịch vụ/Thiết bị bổ sung khỏi logic hiển thị; OR+DISTINCT nay chỉ còn áp cho Thiết bị Main (đã có trong SC-029) | P1 | Business Rule | **DEPRECATED(rev.2)** |
| SC-PROMO-053 | Tạo mới | REQ-PROMO-026 | §2 | Đã tồn tại 1 bản ghi content cho cặp (gói bán X + kênh bán Y) | Tạo mới lại content cho đúng cặp (X + Y) → Lưu | Hệ thống chặn (không cho tạo trùng) — chỉ tồn tại 1 bản ghi/cặp gói+kênh (unique BR-06 rev.2) | P1 | Validation | NEW(rev.2) |
| SC-PROMO-054 | Tạo mới | REQ-PROMO-015 | §2 | Gói bán X đã có content ở kênh Y; đang tạo mới cho gói X | Mở dropdown Kênh bán | Kênh Y (đã có content) bị **ẩn** khỏi dropdown; chỉ hiện các kênh chưa có content (rev.2) | P2 | Business Rule | NEW(rev.2) |
| SC-PROMO-055 | Tạo mới | REQ-PROMO-017 | §2 | Đã nhập dữ liệu ở Tab "Gói bán" | Chuyển sang tab "SKU" rồi quay lại tab "Gói bán" | Data đã điền vẫn được giữ nguyên khi chuyển đổi giữa 2 Tab (rev.2; tên tab sửa theo C-PROMO-012) | P3 | Functional | NEW(rev.2) |
| SC-PROMO-056 | Tạo mới | REQ-PROMO-034 | DOC-v1.3-06 | Đang ở dòng Sản phẩm mặc định ("Gói") | Để trống dropdown Gói tính cước VÀ Chu kỳ (optional, C-PROMO-011 RESOLVED) → Lưu | Nội dung ưu đãi tại dòng này áp dụng cho TOÀN BỘ gói bán; Lưu thành công không báo lỗi "bắt buộc" cho 2 trường này | P2 | Business Rule | NEW(07/07) |
| SC-PROMO-057 | Tạo mới | REQ-PROMO-035 | DOC-v1.3-06 | Đang ở màn Tạo mới | Click tab "SKU" (tab 2, để trống — phát triển sau, C-PROMO-010 RESOLVED) | Hiển thị màn empty state (tab hiện chỉ là khung UI dựng trước, chưa có chức năng thật) | P3 | UI | NEW(07/07) |

#### Source Detail per Scenario (verbatim quotes — `references/quoting-guide.md`)

> Mỗi block gom các SC dùng chung 1 nguồn (cùng REQ). Source Quote verbatim đầy đủ per-REQ xem `MEMORY.md §4.1`; dưới đây trích đoạn justify trực tiếp Given/When/Then.

##### SC-PROMO-001 — Load danh sách mặc định
**Source Quote:**
> "Hệ thống tải và hiển thị danh sách theo trang mặc định (20 bản ghi đầu tiên), sắp xếp theo thời gian cập nhật gần nhất."

**Source Location:** `DOC-v1.3-01 §1 · Basic Flow b2 + BR-05/BR-06`
**Analyst Note:** Given=có dữ liệu; When=mở màn; Then=20 bản ghi + sort cập nhật mới nhất + trang 1.

##### SC-PROMO-002 / SC-PROMO-003 — Tìm kiếm multi-select + case-insensitive
**Source Quote:**
> "BR-01: Ô tìm kiếm cho phép chọn nhiều gói bán; tìm kiếm theo tên gói bán, không phân biệt hoa thường. BR-02: Gói bán đã chọn phải được highlight tại 2 vị trí…"

**Source Location:** `DOC-v1.3-01 §1 · BR-01/BR-02 + field STT 2`
**Analyst Note:** SC-002 = highlight 2 nơi + lọc realtime + chip; SC-003 tách riêng rule case-insensitive (EP: hoa/thường/hỗn hợp).

##### SC-PROMO-004 — Popup không tự đóng
**Source Quote:**
> "BR-03: Popup chỉ đóng khi người dùng click ra ngoài vùng điều khiển; thao tác chọn/bỏ chọn không tự đóng popup."

**Source Location:** `DOC-v1.3-01 §1 · BR-03`
**Analyst Note:** Rule dùng chung cho mọi multi-select popup (ô tìm kiếm, Dịch vụ/Thiết bị, SKU, Kênh bán ở Tạo mới).

##### SC-PROMO-005..009 — Bộ lọc & logic AND/OR
**Source Quote:**
> "BR-04: Các bộ lọc kết hợp với nhau theo logic AND; nhiều giá trị trong cùng một bộ lọc theo logic OR." + "click nút Tìm kiếm hệ thống lọc kết hợp các điều kiện."

**Source Location:** `DOC-v1.3-01 §1 · BR-04 + Basic Flow b6 + fields STT 3,4,5,6,8`
**Analyst Note:** 4 bộ lọc độc lập (SC-005..008) + 1 SC kết hợp AND/OR (SC-009). Nút "Tìm kiếm" áp dụng bộ lọc (khác ô tìm kiếm gói bán lọc realtime ở SC-002).

##### SC-PROMO-010 — Phân trang
**Source Quote:**
> "Phân trang | Pagination | … Điều hướng trang (trước/sau/số trang) và tùy chọn số bản ghi/trang."

**Source Location:** `DOC-v1.3-01 §1 · field STT 21 + BR-05`

##### SC-PROMO-011/012/013 — Nút Chỉnh sửa chung (enable theo Loại gói)
**Source Quote:**
> "Nút Chỉnh sửa | … Mặc định disable Chỉ enable khi có 1 hoặc nhiều gói bán cùng Loại gói được chọn… Cho phép chỉnh sửa nội dung ưu đãi chung cho nhiều gói bán có cùng Loại gói…"

**Source Location:** `DOC-v1.3-01 §1 · field STT 9 + Basic Flow b7`
**Analyst Note:** SC-013 (chọn khác Loại gói) — nút Chỉnh sửa **disable/không enable** khi các gói không cùng Loại gói. "Cùng Loại gói" = cùng Loại gói VÀ cùng config (C-PROMO-007 RESOLVED 2026-06-29).

##### SC-PROMO-014 — Checkbox chọn tất cả trang
**Source Quote:**
> "Checkbox chọn tất cả (header) | … Chọn/bỏ chọn toàn bộ dòng của trang hiện tại."

**Source Location:** `DOC-v1.3-01 §1 · fields STT 10, 11`

##### SC-PROMO-015/016 — Điều hướng Tạo mới & Chỉnh sửa đơn
**Source Quote:**
> "Nút \"+ Tạo mới\" | … Điều hướng đến màn hình Tạo mới…" / "Icon \"Chỉnh sửa\" | … Mở màn hình Chỉnh sửa nội dung ưu đãi của bản ghi tương ứng."

**Source Location:** `DOC-v1.3-01 §1 · fields STT 7, 20`

##### SC-PROMO-017/018/019 — Luồng thay thế
**Source Quote:**
> "Không có dữ liệu → … \"Không có dữ liệu\". Tìm kiếm/lọc không có kết quả → \"Không tìm thấy kết quả phù hợp\". bỏ chọn toàn bộ chip/bộ lọc → bảng trở về hiển thị toàn bộ danh sách."

**Source Location:** `DOC-v1.3-01 §1 · Alternative Flow`

##### SC-PROMO-020/021 — Luồng ngoại lệ
**Source Quote:**
> "không có quyền → \"Bạn không có quyền truy cập chức năng này.\" … lỗi máy chủ khi tải danh sách → \"Không thể tải dữ liệu. Vui lòng thử lại sau.\""

**Source Location:** `DOC-v1.3-01 §1 · Exception Flow`

##### SC-PROMO-022/023 — Hiển thị cột SKU & datetime
**Source Quote:**
> "SKU | Chip/Tag | … hiển thị \"—\" nếu gói không có SKU. … Thời gian cập nhật | Datetime | … định dạng dd/mm/yyyy hh:mm (24h)."

**Source Location:** `DOC-v1.3-01 §1 · fields STT 15, 16, 18`

##### SC-PROMO-024 — Tạo mới happy path
**Source Quote:**
> "Người quản trị nhấn \"Lưu\"; hệ thống kiểm tra hợp lệ, lưu bản ghi, hiển thị thông báo thành công và quay về màn hình danh sách."

**Source Location:** `DOC-v1.3-01 §2 · Basic Flow b7`

##### SC-PROMO-025/026 — Loại gói lọc Gói bán + multi gói cùng loại
**Source Quote:**
> "Loại gói | … Hệ thống lọc theo loại gói để lấy ra danh sách các gói bán…" / "Gói bán | … chọn 1 hoặc nhiều gói bán… đang hoạt động thuộc cùng Loại gói đã filter ở trên." / "BR-05: Chỉ cho phép Tạo mới các gói bán có Loại gói giống nhau"

**Source Location:** `DOC-v1.3-01 §2 · fields STT 2,3 + BR-05`
**Analyst Note:** ✅ C-PROMO-001 RESOLVED (BA 2026-06-29): Loại gói **chọn trước để filter Gói bán**; BR-02 (auto theo gói) đã bỏ.

##### SC-PROMO-027 / 054 — Kênh bán bắt buộc, AND-common, ẩn kênh đã dùng
**Source Quote (rev.2):**
> "Kênh bán | **Dropdown** | Y | … Logic: lấy kênh bán của nhiều gói theo điều kiện AND( tất cả các gói bán có chung kênh bán thì mới hiển thị giá trị). Nếu kênh bán đã có dữ liệu content thì kênh bán sẽ bị ẩn trong dropdown"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 4 + BR-01`
**Analyst Note:** rev.2 đổi control Multi-select→Dropdown (mâu thuẫn "chọn nhiều" → C-PROMO-009); kênh đã có content → ẩn (SC-054, hệ quả unique BR-06).

##### SC-PROMO-028 — Validation bắt buộc
**Source Quote:**
> "Thiếu trường bắt buộc (Gói bán, Kênh bán) → hiển thị lỗi tại trường: \"Trường này là bắt buộc\"."

**Source Location:** `DOC-v1.3-01 §2 · Exception Flow`

##### SC-PROMO-029/030/055 — Sinh sản phẩm + tab (⚠️ ĐƠN GIẢN HOÁ rev.2); SC-031/052 DEPRECATED
**Source Quote (rev.2 — bản hiện hành):**
> "Logic hiển thị Danh sách sản phẩm trong gói — Tab gói bán - Hiển thị Dịch vụ Main + Thiết bị Main (dựa vào cấu hình gói). Nếu là Dịch vụ Main thì mặc định hiển thị chung theo chu kỳ từ 1 đến 13 tháng của 1 hoặc nhiều gói. Nếu là Thiết bị Main thì hiển thị tất cả thiết bị của 1 hoặc nhiều gói"
> "5 | Sản phẩm | Chip/Tag (chỉ đọc) | … Chuyển đổi giữa 2 Tab vẫn phải giữ nguyên được Data đã điền. Tab SKU Main | … Hiển thị danh sách SKU là Dịch vụ Main - chính hoặc Thiết bị Main - chính của gói Hoặc đồng thời cả 2"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 5 + block "Định nghĩa sản phẩm trong gói" + "Logic hiển thị"`
**Analyst Note (rev.2 03/07, hiệu chỉnh 2026-07-07):** BA **gỡ** khỏi ma trận hiển thị 2 dòng "Require - sản phẩm đi kèm" + "Extra - Bổ sung" và block Tab "SKU trong gói" → logic hiển thị **chỉ còn Dịch vụ Main + Thiết bị Main**. Hệ quả: **SC-PROMO-031 & 052 DEPRECATED**; SC-029 thu hẹp còn Main; thêm SC-055 (giữ Data khi chuyển 2 Tab). **✅ C-PROMO-012/010 RESOLVED (QC 2026-07-07):** 2 tab thật = **"Gói bán"** (không đổi tên) + **"SKU"** (để trống, phát triển sau) — câu "đổi tên → SKU Main" trong rev.2 SAI, SC-030 giữ tên "Gói bán". **✅ C-PROMO-007 RESOLVED HOÀN TOÀN (QC 2026-07-07):** logic hiển thị Thiết bị Main khi chọn nhiều gói = **AND/intersection tuyệt đối** (KHÔNG phải OR+DISTINCT như answer 2026-06-23) — chỉ SKU chung TẤT CẢ gói đã chọn mới hiện; nếu không có SKU chung nào → rỗng. Ví dụ: A={1,2}+B={3,4}+C={5,6}→rỗng; A={1,2}+B={3,4}+C={1,6}→rỗng; A={1,2}+B={1,4}+C={1,6}→chỉ sku1. Sidecar `quotes/REQ-PROMO-017.md` phản ánh rev.1 (lịch sử). C-PROMO-007 phần bulk-edit "cùng Loại gói VÀ cùng config" vẫn hiệu lực, không đổi (SC-050/051).

**✅ Update 2026-07-07 (3, QC bằng lời qua chat):** *"tab Gói bán -> sản phẩm load Gói bán ko phân biệt dịch vụ hay thiết bị hay phí"* — bước LOAD danh sách Sản phẩm cho tab "Gói bán" KHÔNG lọc/tách theo loại SKU (Dịch vụ/Thiết bị/Phí); load đồng nhất theo cấu hình gói. **C-PROMO-015 OPEN (non-blocking):** (a) "Phí" chưa từng xuất hiện trong DOC-v1.3-01 — cần QC/BA xác nhận phạm vi; (b) chưa rõ rule AND/intersection (C-PROMO-007) áp dụng ở bước hiển thị đa-gói có bị ảnh hưởng không — tạm giữ nguyên AND/intersection cho phần hiển thị, chỉ áp "không phân biệt loại" cho bước LOAD.

##### SC-PROMO-032 — Gói tính cước
**Source Quote:**
> "Gói tính cước | Dropdown | Y | Mặc định trả trước | … Cho phép chọn 1 giá trị Trả trước Trả sau Disable với các SKU có Hình thức quản lý = Thiết bị đi kèm hoặc Thiết bị lẻ"

**Source Location:** `DOC-v1.3-01 §2 · field "Gói tính cước"`
**Analyst Note (bổ sung 2026-07-07, cập nhật 3):** ✅ **C-PROMO-016 RESOLVED (QC bằng lời qua chat):** *"Gói tính cước mặc định luôn là trả trước"* — củng cố: giá trị default "Trả trước" áp dụng LUÔN LUÔN khi field enable, không có ngoại lệ. Không đổi rule enable/disable theo loại SKU. Expected result SC-032 không đổi, chỉ làm rõ thêm.

##### SC-PROMO-033 — Quy tắc Chu kỳ (SC-035 DEPRECATED rev.2; SC-034 DEPRECATED 07/07-3)
**Source Quote (rev.2):**
> "Chu kỳ | … Giá trị chu kỳ của sản phẩm dịch vụ: Từ 1 đến 36 tháng. Chu kỳ chỉ được phép chọn 1 lần, chu kỳ đã chọn sẽ bị ẩn - Disable với các SKU… Thiết bị đi kèm hoặc Thiết bị lẻ"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 6`
**Analyst Note:** ✅ C-PROMO-004 RESOLVED (BA 2026-06-29): default load **13 dòng (13 chu kỳ)**, chọn thêm tới **tối đa 36 chu kỳ**; giá trị tháng 1–36. (1–13 = số dòng khởi tạo, không phải trần.) **⚠️ rev.2 (03/07):** BA gỡ câu "Chu kỳ của Dịch vụ bổ sung được sinh tự động theo chu kỳ của Dịch vụ chính" → **SC-PROMO-035 DEPRECATED**. **✅ C-PROMO-014 RESOLVED (QC bằng lời, 07/07 cập nhật 3):** xác nhận "chu kỳ đã chọn sẽ bị ẩn" là hành vi chuẩn DUY NHẤT cho rule chu kỳ trùng — SC-PROMO-034 (error-message flow) nay **DEPRECATED**, xem bên dưới.

##### SC-PROMO-034 — Chu kỳ trùng — ❌ DEPRECATED (2026-07-07, cập nhật 3)
**Source Quote:**
> "Trùng chu kỳ trong cùng một sản phẩm → hiển thị \"Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác.\""

**Source Location:** `DOC-v1.3-01 §2 · Exception Flow`
**Analyst Note:** **❌ DEPRECATED (QC bằng lời qua chat, 2026-07-07):** *"Bỏ rule này Hiển thị 'Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác.' => Không cho phép chọn, chu kỳ được chọn sẽ bị ẩn"* — QC bỏ hẳn error-message flow (mâu thuẫn nội tại với REQ-PROMO-019/SC-PROMO-033). Hành vi chuẩn duy nhất = ẩn option chu kỳ đã chọn (SC-PROMO-033). Xem C-PROMO-014.

##### SC-PROMO-036 — Tag line max 100
**Source Quote:**
> "Tag line | … Nhãn marketing cho chu kỳ (ví dụ: \"Đề xuất\"). Giới hạn 100 ký tự"

**Source Location:** `DOC-v1.3-01 §2 · field STT 7`

##### SC-PROMO-037/038 — Nội dung ưu đãi (dòng + ký tự)
**Source Quote:**
> "Nội dung ưu đãi | … Mỗi chu kỳ tối thiểu 1 dòng; nút \"+\" thêm dòng, nút \"×\" xóa dòng (giữ tối thiểu 1 dòng). Maxlengt: 255 ký tự Tối đa 5 dòng trên 1 chu kỳ"

**Source Location:** `DOC-v1.3-01 §2 · field STT 8`

##### SC-PROMO-039 — Thêm chu kỳ max 36
**Source Quote:**
> "Nút \"+\" thêm chu kỳ | … Thêm 1 chu kỳ mới cho sản phẩm tương ứng. Tối đa 36 chu kỳ trên 1 Dịch vụ"

**Source Location:** `DOC-v1.3-01 §2 · field STT 9`

##### SC-PROMO-040 — Thu gọn/mở rộng
**Source Quote:**
> "Nút thu gọn/mở rộng khối chu kỳ | Icon button | N | Mở rộng | Thu gọn/mở rộng danh sách nội dung ưu đãi của chu kỳ."

**Source Location:** `DOC-v1.3-01 §2 · field STT 10`

##### SC-PROMO-041/042 — Rich text editors
**Source Quote:**
> "Mô tả ưu đãi gói trang chi tiết | Rich text editor | … Tối đa 2000 ký tự. Mô tả thông tin thanh toán | Rich text editor | … Tối đa 2000 ký tự"

**Source Location:** `DOC-v1.3-01 §2 · fields STT 11, 12`
**Analyst Note:** Banner trong Figma/API không mô tả URD = C-PROMO-005 → ✅ CLOSED, **banner ngoài scope (QC chốt 2026-06-29)**; chỉ test 2 editor mô tả.

##### SC-PROMO-043/053 — Lưu theo gói+kênh + unique
**Source Quote (rev.2):**
> "BR-06: Bản ghi được lưu theo từng gói bán +kênh bán, chỉ tồn tại 1 bản ghi gói bán kênh bán"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · BR-06`
**Analyst Note:** rev.2 thêm ràng buộc **unique 1 bản ghi/cặp (gói bán, kênh bán)** → SC-043 (lưu) + SC-053 (tạo trùng cặp bị chặn) + SC-054 (ẩn kênh đã có content).

##### SC-PROMO-044/045 — Hủy + lỗi lưu
**Source Quote:**
> "Nút \"Hủy\" | … Quay về màn hình danh sách, không lưu dữ liệu." + "Lỗi hệ thống khi lưu → \"Không thể lưu dữ liệu. Vui lòng thử lại sau.\""

**Source Location:** `DOC-v1.3-01 §2 · field STT 13 + Exception Flow`

##### SC-PROMO-046 — Mở Chỉnh sửa đơn (Gói/Loại/Kênh editable)
**Source Quote (rev.2 — doc đã sửa):**
> "Hệ thống hiển thị màn hình Chỉnh sửa với dữ liệu hiện tại của bản ghi; Gói bán, Loại gói, Kênh bán."

**Source Location:** `DOC-v1.3-01 rev.2 §3 · Basic Flow b1`
**Analyst Note:** ✅ C-PROMO-002 RESOLVED + **doc-aligned rev.2 (03/07):** BA đã **gỡ chữ "hiển thị chỉ đọc"** — doc giờ khớp giải đáp 2026-06-29 (3 trường = editable, theo bảng field §3). Mâu thuẫn đã đóng ngay trong tài liệu.

##### SC-PROMO-047/048/049 — Sửa & lưu, hủy, concurrent change
**Source Quote:**
> "BR-02: Lưu thành công, hệ thống ghi nhận Người cập nhật + Thời gian cập nhật; danh sách sắp xếp lại theo thời gian cập nhật." + "Hủy → … (cảnh báo nếu có thay đổi chưa lưu)." + "Bản ghi đã bị xóa/thay đổi bởi người khác… → \"Dữ liệu đã thay đổi, vui lòng tải lại.\""

**Source Location:** `DOC-v1.3-01 §3 · Business Rules + Alternative/Exception Flow`

##### SC-PROMO-050/051 — Chỉnh sửa nhiều (bulk overwrite)
**Source Quote:**
> "Hệ thống hiển thị màn hình Chỉnh sửa đã được clear hết thông tin nội dung" + "Nếu chỉnh sửa nhiều bản ghi gói bán cùng lúc hệ thống không load lại dữ liệu mà sẽ coi như là 1 lần tạo mới để ghi đè các dữ liệu cũ" + "Chỉ cho phép chỉnh sửa các gói trùng giá trị Loại gói"

**Source Location:** `DOC-v1.3-01 §4 · Basic Flow b1-b2 + Business Rules`
**Analyst Note:** ⚠️ Ghi đè toàn bộ = rủi ro mất dữ liệu (RISK-PROMO-02). ✅ C-PROMO-007 RESOLVED: chỉ enable Chỉnh sửa nhiều khi các gói **cùng Loại gói VÀ cùng config**.

##### SC-PROMO-056 — Dòng mặc định = nội dung cả gói bán (✅ CONFIRMED 07/07, DOC-v1.3-06)
**Source Quote:**
> "Nếu không chọn gói tính cước và chu kì thì hiểu là nhập content cho cả gói bán"

**Source Location:** `DOC-v1.3-06 (update ngay 0707.odt) · đoạn 1 + ảnh đính kèm`
**Analyst Note:** ✅ **C-PROMO-011 RESOLVED (QC 2026-07-07):** Gói tính cước + Chu kỳ = optional (KHÔNG bắt buộc) — cột "Y" ở REQ-PROMO-018/019 rev.2 là sai. Để trống 2 trường này hợp lệ và kích hoạt rule "cả gói bán". Sẵn sàng generate-tc.

##### SC-PROMO-057 — Tab "SKU" = placeholder/empty state (✅ CONFIRMED 07/07, DOC-v1.3-06)
**Source Quote:**
> "tab SKU chỉ dựng trước khung giao diện, khi bấm vào sẽ ra màn empty state"

**Source Location:** `DOC-v1.3-06 (update ngay 0707.odt) · đoạn 2 + ảnh đính kèm`
**Analyst Note:** ✅ **C-PROMO-012/010 RESOLVED (QC 2026-07-07):** đúng có 2 tab "Gói bán" (tab 1, không đổi tên) + "SKU" (tab 2). Tab "SKU" để trống có chủ đích — phát triển ở version sau, ngoài scope v1.3. Sẵn sàng generate-tc (test: hiển thị tab, click → empty state, không có input/chức năng nào khác).

## Scenarios — CARRIED (reference only)

| Scenario ID | Tên ngắn | Module | Origin Version | Priority | Reference |
|-------------|----------|--------|---------------|----------|-----------|
| SC-COMMON-001..027 | Đăng ký/checkout — Rule chung | COMMON | v1.0 | P1-P3 | `02_analyze-requirements/v1.0/test_scenario_map.md` |
| SC-UF-001..008 | Đăng ký UltraFast | UF | v1.0 | P1-P3 | `02_analyze-requirements/v1.0/test_scenario_map.md` |
| SC-INET-001..015 | Đăng ký Internet | INET | v1.0 | P1-P3 | `02_analyze-requirements/v1.0/test_scenario_map.md` |
| SC-AP-001..009 | Đăng ký Access Point | AP | v1.0 | P1-P3 | `02_analyze-requirements/v1.0/test_scenario_map.md` |
| SC-CAM-001..009 | Đăng ký Camera | CAM | v1.0 | P1-P3 | `02_analyze-requirements/v1.0/test_scenario_map.md` |

> CARRIED do v1.3 KHÔNG chạm vùng nghiệp vụ khách hàng v1.0. Regression không bắt buộc cho release v1.3 (khác hệ thống/màn admin) — xem MASTER-MEMORY §4.

## Scenarios — DEPRECATED

| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| SC-PROMO-031 | Tab "SKU trong gói" (Thiết bị đi kèm + Main) | PROMO | v1.3 rev.2 (03/07) | BA gỡ Tab "SKU trong gói" khỏi logic hiển thị màn Tạo mới/Chỉnh sửa |
| SC-PROMO-035 | Chu kỳ Dịch vụ bổ sung sinh tự động theo Dịch vụ chính | PROMO | v1.3 rev.2 (03/07) | BA gỡ rule auto-cycle của Dịch vụ bổ sung (§2 + §3) |
| SC-PROMO-052 | Gộp OR+DISTINCT nhóm Thiết bị đi kèm + Dịch vụ/Thiết bị bổ sung | PROMO | v1.3 rev.2 (03/07) | BA gỡ nhóm đi kèm/Extra khỏi hiển thị; OR+DISTINCT nay chỉ áp Thiết bị Main (đã có trong SC-029) |
| SC-PROMO-034 | Chu kỳ trùng → hiển thị error message "Chu kỳ đã tồn tại..." | PROMO | v1.3 (QC bằng lời, 07/07 cập nhật 3) | QC bỏ error-message flow; hành vi chuẩn duy nhất = ẩn option chu kỳ đã chọn (đã có trong SC-033/REQ-PROMO-019) |
