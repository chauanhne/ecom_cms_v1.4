# Sidecar Source Quote — REQ-PROMO-017 (Định nghĩa & logic hiển thị sản phẩm trong gói)

> ⚠️ **CẢNH BÁO rev.2 (03/07/2026):** Quote dưới đây chụp bản URD **rev.1 (23/06)**. Bản hiện hành **rev.2 (`..._03072026.docx`) đã GỠ** phần hiển thị nhóm "Thiết bị đi kèm" + "Dịch vụ/Thiết bị bổ sung (Extra)" và Tab "SKU trong gói" (đổi tên tab còn lại → "SKU Main"), gỡ rule auto-cycle Dịch vụ bổ sung. Logic hiển thị rev.2 **chỉ còn Dịch vụ Main + Thiết bị Main**. → SC-PROMO-031/035/052 DEPRECATED. Xem `MEMORY.md §4.1 REQ-PROMO-017` (rev.2) làm chuẩn hiện hành; file này giữ để tham chiếu lịch sử.

**Source Location:** `DOC-v1.3-01 rev.1 §2 "Tạo mới nội dung Ưu đãi gói bán" · field STT 5 "Sản phẩm" + block "Định nghĩa sản phẩm trong gói" + Tab gói bán / Tab SKU trong gói` (lặp lại §3 field tương ứng)

**Source Quote (verbatim):**

> Định nghĩa sản phẩm trong gói
> Sản phẩm dịch vụ Main - chính/ Thiết bị Main- Chính: Là các SKU có: Điều kiện: Hình thức quản lý = Dịch vụ billing/Dịch vụ SA/Thiết bị lẻ + Sản phẩm Main/Extra = Main
> Thiết bị đi kèm: là các SKU có Hình thức quản lý = Thiết bị đi kèm
> Dịch vụ/ Thiết bị mua bổ sung - Extra: Là các SKU có Sản phẩm Main/Extra = Extra
> Logic hiển thị Danh sách sản phẩm trong gói
> Tab gói bán - Hiển thị Dịch vụ Main + Thiết bị Main (dựa vào cấu hình gói)
> Nếu là Dịch vụ Main thì mặc định hiển thị chung theo chu kỳ từ 1 đến 13 tháng của 1 hoặc nhiều gói
> Nếu là Thiết bị Main thì hiển thị tất cả thiết bị của 1 hoặc nhiều gói
> Logic Hiển thị của các SKU trong gói bán:

> Tab gói bán: Hiển thị danh sách SKU là Dịch vụ Main - chính hoặc Thiết bị Main - chính của gói Hoặc đồng thời cả 2 - Đối chiếu việc hiển thị với ma trận Logic Hiển thị của các SKU trong gói bán - Khi vào màn hình tạo mới Mặc định hiển thị chu kỳ của Dịch vụ từ 1 đến 13 tháng

> Tab SKU trong gói: Hiển thị danh sách SKU là Thiết bị đi kèm + Dịch vụ Main - chính + Thiết bị Main - chính của gói Đối chiếu việc hiển thị với ma trận Logic Hiển thị của các SKU trong gói bán

**Ghi chú ảnh (image5 — Open API Product Hub, sheet "Get detail bundle"):**
> Note cấu hình: "Dịch vụ SA + Sản phẩm... / Thiết bị đi kèm... / Dịch vụ/ Thiết bị bổ sung được hiển thị theo điều kiện OR của tất cả các gói / Distinct loại bỏ những SKU trùng nhau chỉ lấy 1 SKU đại diện cho các gói để hiển thị / nếu các SKU khác nhau thì hiển thị tất."

**Quy tắc gộp SKU đa-gói (BA xác nhận bổ sung 2026-06-23 — confirm C-PROMO-007 phần hiển thị):**
> "Thiết bị đi kèm + Dịch vụ/Thiết bị bổ sung được hiển thị theo điều kiện OR của tất cả các gói. Distinct loại bỏ những SKU trùng nhau chỉ lấy 1 SKU đại diện cho các gói để hiển thị. nếu các SKU khác nhau thì hiển thị tất cả."

Diễn giải (rule chốt cho generate-tc/vibe-test):
- Phạm vi áp dụng: nhóm **Thiết bị đi kèm** + **Dịch vụ/Thiết bị mua bổ sung (Extra)** khi chọn **nhiều gói bán** cùng lúc.
- **OR**: tập SKU hiển thị = hợp (union) SKU của TẤT CẢ gói đã chọn (không phải giao/intersection — khác với logic Kênh bán dùng AND ở REQ-PROMO-015).
- **DISTINCT**: SKU trùng nhau giữa các gói → chỉ giữ **1 SKU đại diện** (khử trùng lặp), không hiển thị lặp.
- SKU khác nhau → **hiển thị tất cả** (giữ nguyên trong union).

**Analyst Note:** Logic phân loại SKU theo 2 trục — (1) **Hình thức quản lý** (Dịch vụ billing / Dịch vụ SA / Thiết bị lẻ / Thiết bị đi kèm) và (2) **Sản phẩm Main/Extra** (Main / Extra). 3 nhóm sản phẩm: Main (Dịch vụ/Thiết bị chính), Thiết bị đi kèm, Extra (bổ sung). 2 tab hiển thị khác tập SKU. Khi chọn nhiều gói, quy tắc gộp = **OR + DISTINCT** (BA xác nhận, ở trên) cho nhóm Thiết bị đi kèm + Extra; Dịch vụ Main hiển thị chung chu kỳ 1–13 của 1/nhiều gói, Thiết bị Main hiển thị tất cả thiết bị của 1/nhiều gói. → SC-PROMO-029/030/031 + SC-PROMO-052 (dedup đa-gói). **C-PROMO-007 đã RESOLVED hoàn toàn (BA 2026-06-29):** phần gộp/hiển thị SKU = OR+DISTINCT; định nghĩa "cùng Loại gói" cho enable Chỉnh sửa nhiều = **cùng Loại gói VÀ cùng config**. Tài liệu nhắc "ma trận Logic Hiển thị của các SKU trong gói bán" nhưng **ma trận này vẫn không kèm trong URD** → nên lấy thêm từ BA/data khi vibe-test (non-blocking, không chặn generate-tc).
