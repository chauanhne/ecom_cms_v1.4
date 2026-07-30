# Test Scenario Map — v1.3 (module CAM — Camera Install-Support Option)

## Tổng quan
- Tổng số scenarios: 7 NEW (SC-CAM-010..016) + 9 CARRIED (SC-CAM-001..009 luồng checkout Camera) + 2 CARRIED-IMPACTED (SC-COMMON-028/029)
- Phân bổ priority (NEW): P1: 4 | P2: 3 | P3: 0

## Scenarios — NEW (chi tiết đầy đủ)

### Module CAM — Radio hình thức lắp đặt (Hỗ trợ lắp đặt / Tôi muốn tự lắp đặt)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-CAM-010 | Radio + default | REQ-CAM-007 | DOC-v1.3-05 · Ảnh 4 | Vào màn Checkout Camera (từ chi tiết gói → Mua ngay) | Quan sát block "Sản phẩm dịch vụ đã chọn" | Hiện 2 radio "Hỗ trợ lắp đặt" / "Tôi muốn tự lắp đặt", mỗi radio có icon ⓘ; mặc định "Hỗ trợ lắp đặt" được chọn | P1 | UI | NEW |
| SC-CAM-011 | Tooltip Hỗ trợ lắp đặt | REQ-CAM-008 | DOC-v1.3-05 · B2 | Ở block SPDV | Hover icon ⓘ cạnh "Hỗ trợ lắp đặt" | Tooltip hiển thị: "Kỹ thuật viên FPT lắp đặt, kết nối và hướng dẫn sử dụng camera cho khách hàng tại địa chỉ đã đăng ký. (Chi phí lắp đặt có thể thay đổi tùy theo khu vực triển khai)" (verify text + chính tả thật khi vibe-test) | P2 | UI | NEW |
| SC-CAM-012 | Tooltip Tự lắp đặt | REQ-CAM-008 | DOC-v1.3-05 · B2 | Ở block SPDV | Hover icon ⓘ cạnh "Tôi muốn tự lắp đặt" | Tooltip hiển thị: "FPT giao hàng đến địa chỉ đã đăng ký cho khách hàng. Hướng dẫn sử dụng camera được gửi đính kèm." (verify text thật khi vibe-test) | P2 | UI | NEW |
| SC-CAM-013 | Chọn Hỗ trợ lắp đặt | REQ-CAM-009 | DOC-v1.3-05 · B2 + Ảnh 3 | Radio đang "Tôi muốn tự lắp đặt" (hoặc default) | Chọn "Hỗ trợ lắp đặt" | Block Thông tin khách hàng hiện trường "Thời gian lắp đặt"; block Thông tin thanh toán hiện dòng "Phí lắp đặt" và KHÔNG hiện "Phí giao hàng" | P1 | Functional | NEW |
| SC-CAM-014 | Chọn Tự lắp đặt | REQ-CAM-010 | DOC-v1.3-05 · B2 | Radio đang "Hỗ trợ lắp đặt" | Chọn "Tôi muốn tự lắp đặt" | Block Thông tin khách hàng ẨN "Thời gian lắp đặt"; block Thông tin thanh toán hiện dòng "Phí giao hàng" và KHÔNG hiện "Phí lắp đặt" | P1 | Functional | NEW |
| SC-CAM-015 | Mutually exclusive | REQ-CAM-007 | DOC-v1.3-05 · B2 | 2 radio hình thức lắp đặt | Chọn lần lượt từng radio | Chỉ 1 radio được chọn tại 1 thời điểm; chọn cái này tự bỏ chọn cái kia; không thể chọn cả 2 / không thể bỏ trống cả 2 | P1 | Business Rule | NEW |
| SC-CAM-016 | Tổng tiền theo phí | REQ-CAM-009/010 | DOC-v1.3-05 · B2 + Ảnh 3 | Đã hoàn tất thông tin, quan sát "Cần thanh toán" | Toggle Hỗ trợ lắp đặt ↔ Tự lắp đặt | "Cần thanh toán" / Thông tin thanh toán cập nhật đúng: cộng "Phí lắp đặt" (Hỗ trợ) hoặc "Phí giao hàng" (Tự lắp), không cộng cả 2 (nguồn/giá phí chờ C-CAM-004) | P2 | Business Rule | NEW |

#### Source Detail per Scenario (verbatim quotes — `references/quoting-guide.md`)

##### SC-CAM-010 — Radio + default
**Source Quote:**
> "Radio btn: Hỗ trợ lắp đặt & icon info" · "Radio Tôi muốn tự lắp đặt & icon info" · "*  chỉ được chọn 1 trong 2" *(Ảnh 4: "Hỗ trợ lắp đặt" selected)*

**Source Location:** `DOC-v1.3-05 · B2 (block Sản phẩm dịch vụ đã chọn) · Ảnh 4`
**Analyst Note:** Kiểm tra sự tồn tại 2 radio + icon ⓘ + trạng thái mặc định. Default = "Hỗ trợ lắp đặt" suy từ Ảnh 4 (cần confirm C-CAM-002).

##### SC-CAM-011 / SC-CAM-012 — Tooltip icon info
**Source Quote:**
> "hover icon ⓘ ở Radio button Hỗ trợ lắp đăt: Tooltip hiển thị nội dung: \"Kỹ thuật viên FPT lắp đặt, kết nối và gướng dẫn sử dụng camera cho khách hàng tại địa chỉ đã đăng ký. (Chi phí lắp đặt có thể thay đổi tùy theo khu vực triển khai\""
> "hover icon ⓘ ở Radio button Tôi muốn tự lắp đăt: Tooltip hiển thị nội dung: \"FPT giao hàng đến địa chỉ đã đăng ký cho khách hàng. Hướng dẫn sử dung camera được gửi đính kèm.\""

**Source Location:** `DOC-v1.3-05 · B2`
**Analyst Note:** Quote giữ nguyên typo doc ("gướng dẫn", "sử dung", ngoặc "(" không đóng). Expected trong bảng đã chuẩn hóa chính tả để đối chiếu; khi vibe-test verify text thật hiển thị trên app.

##### SC-CAM-013 / SC-CAM-014 — Trường điều kiện theo radio
**Source Quote:**
> "Check click Radio button Hỗ trợ lắp đặt / Hệ thống ghi nhận giá trị đã chọn / - Hiển thị trường Thời gian lắp đặt ở block Thông tin khách hàng / - Hiển thị trường Phí lắp đặt ở block Thông tin thanh toán, không hiển thị Phí giao hàng"
> "Tôi muốn tự lắp đặt (...) - Không hiển thị trường Thời gian lắp đặt ở block Thông tin khách hàng / - Hiển thị trường Phí giao hàng ở block Thông tin thanh toán, không hiển thị phí lắp đặt"

**Source Location:** `DOC-v1.3-05 · B2 · Ảnh 3`
**Analyst Note:** 2 scenario chiều thuận/nghịch: hiển-thị-điều-kiện của "Thời gian lắp đặt" (block khách hàng) + cặp phí loại trừ ("Phí lắp đặt" ⟷ "Phí giao hàng", block thanh toán). Cơ chế Thời gian lắp đặt → C-CAM-003; nguồn phí → C-CAM-004.

##### SC-CAM-015 — Mutually exclusive
**Source Quote:**
> "*  chỉ được chọn 1 trong 2"

**Source Location:** `DOC-v1.3-05 · B2`
**Analyst Note:** Radio group loại trừ — chọn 1 tự bỏ chọn cái kia. Kiểm tra không có trạng thái "chọn cả 2" hoặc "bỏ trống cả 2" (nếu default đã chọn 1 → luôn có đúng 1 selected).

##### SC-CAM-016 — Tổng tiền theo phí
**Source Quote:**
> "- Hiển thị trường Phí lắp đặt ..." / "- Hiển thị trường Phí giao hàng ..." + "Cần thanh toán — Load đúng tổng tiền tại Thông tin thanh toán" *(row B2)*

**Source Location:** `DOC-v1.3-05 · B2 + Ảnh 3`
**Analyst Note:** Số tiền "Cần thanh toán" phải phản ánh đúng dòng phí đang áp theo radio (Phí lắp đặt vs Phí giao hàng, không cộng cả 2). Verify số tiền cụ thể cần bảng giá phí (C-CAM-004) + env.

## Scenarios — CARRIED (reference only — luồng checkout Camera không đổi so v1.0)

| Scenario ID | Tên ngắn | Module | Origin Version | Priority | Reference |
|-------------|----------|--------|---------------|----------|-----------|
| SC-CAM-001 | Chu kỳ + số lượng → checkout load đúng | CAM | v1.0 | P1 | `02_.../v1.0/test_scenario_map.md` (= DOC-v1.3-05 · B1) |
| SC-CAM-002 | Block Sản phẩm dịch vụ đã chọn | CAM | v1.0 | P1 | `02_.../v1.0/` (= DOC-v1.3-05 · B2 — nay chứa thêm radio hình thức lắp đặt) |
| SC-CAM-003 | Thông tin cá nhân (Họ tên* + SĐT*) | CAM | v1.0 | P2 | `02_.../v1.0/` (REDUNDANT — covered by COMMON) |
| SC-CAM-004 | Block Địa chỉ lắp đặt + link "Địa chỉ trước sáp nhập" | CAM | v1.0 | P2 | `02_.../v1.0/` (nay cũng có radio Nhà riêng/Chung cư — CO v1.3) |
| SC-CAM-005 | PTTT COD + Online | CAM | v1.0 | P1 | `02_.../v1.0/` (= DOC-v1.3-05 · B2) |
| SC-CAM-006 | btn Thanh toán (required + policy active QLCS + valid→flow) | CAM | v1.0 | P1 | `02_.../v1.0/` (= DOC-v1.3-05 · B2 "Kiểm tra chính sách còn active trên QLCS") |
| SC-CAM-007 | B3 COD → "Chưa thanh toán" + message KTV 8h-12h | CAM | v1.0 | P1 | `02_.../v1.0/` (= DOC-v1.3-05 · B3) |
| SC-CAM-008 | B3 Online success → "Đã thanh toán" (xanh lá) | CAM | v1.0 | P1 | `02_.../v1.0/` (= DOC-v1.3-05 · B3 · Ảnh 2) |
| SC-CAM-009 | B3 Online fail → về thanh toán; chỉ đổi PTTT + mã ưu đãi, còn lại disable | CAM | v1.0 | P1 | `02_.../v1.0/` (= DOC-v1.3-05 · B3) |

## Scenarios — CARRIED-IMPACTED (regression khi tích hợp radio hình thức lắp đặt)

| Scenario ID | Tên ngắn | Module | Origin Version | Priority | Impact |
|-------------|----------|--------|---------------|----------|--------|
| SC-COMMON-028 | Block Thông tin khách hàng (mirror Họ tên/SĐT/Địa chỉ) | COMMON | v1.0 | P2 | +trường điều kiện "Thời gian lắp đặt" khi chọn "Hỗ trợ lắp đặt" (REQ-CAM-009). Nội dung mirror cốt lõi giữ nguyên → regression, verify thêm dòng Thời gian lắp đặt xuất/ẩn đúng. |
| SC-COMMON-029 | Block Thông tin thanh toán (load đúng SPDV) | COMMON | v1.0 | P2 | +dòng điều kiện "Phí lắp đặt" (Hỗ trợ) / "Phí giao hàng" (Tự lắp) theo radio (REQ-CAM-009/010). Regression: tổng "Cần thanh toán" đúng. |

## Scenarios — DEPRECATED
| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | Không có scenario nào bị xóa ở delta này |
