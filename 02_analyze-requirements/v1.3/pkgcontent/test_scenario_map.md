# Test Scenario Map — v1.3 (module PKG — Quản lý nội dung gói bán)

## Tổng quan
- Tổng số scenarios: 11 NEW (SC-PKG-001..011). 0 blocked, 0 deprecated.
- Phân bổ priority: P1: 7 | P2: 4 | P3: 0
- Module: **PKG** — Quản lý nội dung gói bán (admin, chức năng đã có từ trước v1.3, KHÁC HOÀN TOÀN module PROMO). Nguồn: **DOC-v1.3-07** (yêu cầu QC/dev bằng lời + ảnh "Banner Checkout" + `ISC_ECP_v1.2_TC_V1.0_R2.xlsx` tham chiếu, 2026-07-07).
- Phạm vi: chỉ delta banner Checkout. Phần còn lại của chức năng (Icon, Mô tả, Ảnh gói bán, Đặc tính, Đặc quyền) = existing production feature, tham chiếu TC v1.2 baseline, KHÔNG viết SC mới (xem mục "Scenarios — EXISTING (reference only)" dưới).

## Scenarios — NEW (chi tiết đầy đủ)

### PKG — Banner Checkout (Header/Footer/Popup)

| Scenario ID | Feature | Req ID | DOC Source | Given | When | Then | Priority | Test Type | Lifecycle |
|-------------|---------|--------|-----------|-------|------|------|----------|-----------|-----------|
| SC-PKG-001 | Tạo mới/Chỉnh sửa | REQ-PKG-001 | DOC-v1.3-07 | Đang ở màn Tạo mới hoặc Chỉnh sửa nội dung gói bán | Cuộn tới khu vực Banner | Hiển thị đúng 3 khối: "Banner header Checkout", "Banner footer Checkout", "Banner popup Checkout" — mỗi khối gồm ảnh Desktop + ảnh Mobile + toggle "Trạng thái" | P2 | UI | NEW |
| SC-PKG-002 | Tạo mới | REQ-PKG-001 | DOC-v1.3-07 | Đang ở 1 khối Banner, ô Desktop hoặc Mobile trống | Upload file JPG hoặc PNG hợp lệ, dung lượng ≤1MB | File upload thành công, hiển thị preview đúng ảnh | P1 | Validation | NEW |
| SC-PKG-003 | Tạo mới | REQ-PKG-001 | DOC-v1.3-07 | Đang ở 1 khối Banner, ô Desktop hoặc Mobile trống | Upload file sai định dạng (vd .gif) | Hệ thống từ chối: chỉ chấp nhận JPG/PNG | P1 | Validation | NEW |
| SC-PKG-004 | Tạo mới | REQ-PKG-001 | DOC-v1.3-07 | Đang ở 1 khối Banner, ô Desktop hoặc Mobile trống | Upload file JPG/PNG hợp lệ định dạng nhưng dung lượng >1MB | Hệ thống từ chối: vượt quá dung lượng cho phép (tối đa 1MB/ảnh) | P1 | Validation | NEW |
| SC-PKG-005 | Tạo mới | REQ-PKG-001 | DOC-v1.3-07 | Ô Desktop (hoặc Mobile) của 1 khối Banner đã có 1 ảnh | Upload thêm 1 ảnh khác vào cùng ô | ⚠️ Cần xác nhận cơ chế (C-PKG-001, non-blocking): ảnh mới thay thế ảnh cũ, HOẶC hệ thống từ chối vì ô chỉ nhận tối đa 1 ảnh | P2 | Business Rule | NEW |
| SC-PKG-006 | Tạo mới | REQ-PKG-001 | DOC-v1.3-07 | Đang ở màn Tạo mới, chưa thao tác vào khối Banner nào | Quan sát toggle "Trạng thái" của 1 khối Banner mới | ⚠️ Cần xác nhận giá trị mặc định (C-PKG-002, non-blocking): giả định tạm = Hoạt động (ON) theo tiền lệ v1.2 | P2 | Business Rule | NEW |
| SC-PKG-007 | Tạo mới | REQ-PKG-001 | DOC-v1.3-07 | Đã upload ảnh Desktop+Mobile cho 1 khối Banner | Chuyển toggle "Trạng thái" sang OFF → Lưu → kiểm tra dữ liệu trả về cho kênh | Banner đó (cả Desktop+Mobile) KHÔNG hiển thị trên kênh; trạng thái OFF được trả qua output API cho kênh | P1 | Functional | NEW |
| SC-PKG-008 | Tạo mới | REQ-PKG-001 | DOC-v1.3-07 | Đã upload ảnh Desktop+Mobile cho 1 khối Banner, toggle ON | Lưu → kiểm tra dữ liệu trả về cho kênh | Banner đó hiển thị trên kênh; ảnh Desktop+Mobile trả đúng qua output API cho kênh | P1 | Functional | NEW |
| SC-PKG-009 | Tạo mới | REQ-PKG-001 | DOC-v1.3-07 | Đã điền đủ các trường bắt buộc khác | Không upload ảnh cho cả 3 khối Banner → Lưu | Hệ thống lưu thành công (Banner không bắt buộc, tái dùng rule "không bắt buộc" của banner v1.2) | P2 | Business Rule | NEW |
| SC-PKG-010 | Chỉnh sửa | REQ-PKG-001 | DOC-v1.3-07 | Bản ghi đã có Banner (ảnh Desktop/Mobile + trạng thái Toggle đã lưu) | Mở màn Chỉnh sửa | Khu vực Banner load đúng: ảnh Desktop/Mobile đã upload hiển thị đúng, toggle "Trạng thái" đúng giá trị đã lưu | P1 | Functional | NEW |
| SC-PKG-011 | Chỉnh sửa | REQ-PKG-001 | DOC-v1.3-07 | Đang ở màn Chỉnh sửa, bản ghi đã có Banner | Thêm/thay/xóa ảnh Banner và/hoặc đổi toggle "Trạng thái" → Lưu | Hệ thống lưu thành công; kênh nhận đúng dữ liệu Banner đã cập nhật (ảnh + trạng thái) qua output API | P1 | Functional | NEW |

#### Source Detail per Scenario (verbatim quotes — `references/quoting-guide.md`)

##### SC-PKG-001 — 3 khối Banner Checkout tại màn Tạo mới/Chỉnh sửa
**Source Quote:**
> Ảnh đính kèm: "Banner heaeder Checkout" (nguyên văn ảnh gốc, lỗi chính tả "heaeder") / "Banner footer Checkout" / "Banner popup Checkout" — mỗi khối gồm cột "Desktop", cột "Mobile" (mỗi ô: "JPG hoặc PNG, tối đa 1 ảnh"), cột "Trạng thái" → "Hoạt động"

**Source Location:** `DOC-v1.3-07 ảnh 96a6a2e2-11f3-475d-8be6-a0b92f0d39ea.png`
**Analyst Note:** 3 khối tương ứng 3 vị trí banner trên màn Checkout khách hàng (header/footer/popup). → SC-PKG-001.

##### SC-PKG-002/003/004 — Upload ảnh Banner: hợp lệ / sai định dạng / vượt dung lượng
**Source Quote:**
> Ảnh: "JPG hoặc PNG, tối đa 1 ảnh" (DOC-v1.3-07 ảnh) + yêu cầu QC/dev: "rule định dạng ảnh đính kèm, giới hạn dung lượng tương tự chức năng upload ảnh đang có" + baseline v1.2: "Hệ thống từ chối: chỉ chấp nhận JPG/PNG." / "Hệ thống từ chối: tối đa 1MB/ảnh."

**Source Location:** `DOC-v1.3-07 ảnh + yêu cầu QC/dev 2026-07-07` + `ISC_ECP_v1.2_TC_V1.0_R2.xlsx · sheet "QL nội dung gói bán" · TC_02.88-90, TC_02.97-98, TC_02.141`
**Analyst Note:** Format = JPG/PNG (khớp ảnh mới); giới hạn dung lượng ≤1MB/ảnh **tái sử dụng từ rule upload ảnh hiện có** (Icon gói bán, Ảnh gói bán, Banner đầu trang/giữa trang v1.2 đều dùng ngưỡng 1MB) theo đúng yêu cầu QC/dev "tương tự chức năng upload ảnh đang có" — KHÔNG có con số MB mới nào khác được cung cấp. → SC-PKG-002 (valid), 003 (invalid format), 004 (invalid size).

##### SC-PKG-005 — Giới hạn 1 ảnh/ô (⚠️ C-PKG-001, non-blocking)
**Source Quote:**
> "Desktop … JPG hoặc PNG, tối đa 1 ảnh" / "Mobile … JPG hoặc PNG, tối đa 1 ảnh" (DOC-v1.3-07 ảnh)

**Source Location:** `DOC-v1.3-07 ảnh`
**Analyst Note:** Ảnh chỉ xác nhận SỐ LƯỢNG tối đa (1 ảnh/ô), KHÔNG mô tả rõ hành vi khi người dùng upload ảnh thứ 2 vào ô đã có ảnh (tự động thay thế ảnh cũ, hay bị từ chối như "Banner giữa trang" v1.2 cũ "chỉ cho phép 1 ảnh/dòng" bị chặn — TC_02.96). → **C-PKG-001 (non-blocking)** — cần BA/dev xác nhận cơ chế thay thế vs từ chối trước khi viết expected result chi tiết ở generate-tc.

##### SC-PKG-006 — Giá trị mặc định toggle "Trạng thái" (⚠️ C-PKG-002, non-blocking)
**Source Quote:**
> "Trạng thái" → "Hoạt động" (toggle, hiển thị ON/xanh trong ảnh mẫu ở cả 3 khối) (DOC-v1.3-07 ảnh)

**Source Location:** `DOC-v1.3-07 ảnh`
**Analyst Note:** Ảnh chỉ minh họa 1 bản ghi mẫu đã có dữ liệu (toggle đang ON) — không xác nhận đây có phải giá trị MẶC ĐỊNH khi thêm banner mới (tương tự pattern "Banner giữa trang" v1.2 cũ, mặc định = ON theo BR-B08, TC_02.94). → **C-PKG-002 (non-blocking)** — giả định tạm mặc định = ON theo tiền lệ v1.2 nhưng cần BA/dev xác nhận rõ cho banner Checkout mới.

##### SC-PKG-007/008 — Toggle điều khiển hiển thị kênh qua output API
**Source Quote:**
> "on thì kênh hiển thị, off kênh không hiển thị (trả cho kênh thông qua output api)" (yêu cầu QC/dev, 2026-07-07)

**Source Location:** `DOC-v1.3-07 (yêu cầu QC/dev 2026-07-07)`
**Analyst Note:** Hành vi cốt lõi của thay đổi lần này: mỗi khối banner (Header/Footer/Popup) có 1 toggle chung cho cả Desktop+Mobile (ảnh chỉ có 1 cột Trạng thái/khối) — OFF thì kênh KHÔNG hiển thị banner đó (cả 2 ảnh); ON thì hiển thị. Kết quả trả về "thông qua output api"; tên field cụ thể cho trạng thái Active chưa có ảnh API mới xác nhận → ghi nhận tham khảo, không chặn test UI. → SC-PKG-007 (OFF), SC-PKG-008 (ON).

##### SC-PKG-009 — Banner Checkout không bắt buộc
**Source Quote:**
> Tái sử dụng rule "không bắt buộc" của banner v1.2 cũ: "Hệ thống lưu thành công (BR-B05)."

**Source Location:** `ISC_ECP_v1.2_TC_V1.0_R2.xlsx · sheet "QL nội dung gói bán" · TC_02.92, TC_02.101` (suy luận kế thừa — DOC-v1.3-07 không nói rõ field bắt buộc/optional cho banner mới)
**Analyst Note:** DOC-v1.3-07 không có bảng field STT/Y-N cho banner mới; suy luận optional dựa trên hành vi banner cũ (v1.2) tương tự đã xác nhận "không bắt buộc". Non-blocking — nhất quán với chỉ dẫn "còn lại giữ nguyên" của QC/dev.

##### SC-PKG-010/011 — Chỉnh sửa: load + cập nhật dữ liệu Banner
**Source Quote:**
> Tái sử dụng pattern v1.2 cũ: "Ảnh Banner đầu trang đã upload hiển thị đúng." / "Hệ thống lưu thành công. Ảnh được cập nhật."

**Source Location:** `ISC_ECP_v1.2_TC_V1.0_R2.xlsx · sheet "QL nội dung gói bán" · TC_02.135-139` (pattern tái sử dụng cho banner Checkout mới ở REQ-PKG-001)
**Analyst Note:** Áp dụng lại đúng pattern Tạo mới/Chỉnh sửa của chức năng PKG (load dữ liệu + sửa + lưu) nhưng riêng cho block Banner mới. → SC-PKG-010 (load), SC-PKG-011 (sửa+lưu).

## Scenarios — EXISTING (reference only — chức năng production đã có, ngoài scope REQ/SC pipeline)

| Tên chức năng | Nguồn | Ghi chú |
|--------------|-------|---------|
| Danh sách nội dung gói bán (phân trang, tìm kiếm, sort) | `ISC_ECP_v1.2_TC_V1.0_R2.xlsx` TC_02.1-21 | Không đổi ở delta này |
| Tạo mới/Chỉnh sửa — Icon gói bán, Mô tả card/ngắn/dài, Ảnh gói bán, Đặc tính, Đặc quyền, Link video | `ISC_ECP_v1.2_TC_V1.0_R2.xlsx` TC_02.22-86, 102-134 | Không đổi ở delta này — "còn lại giữ nguyên" theo đúng yêu cầu |
| Banner đầu trang / Banner giữa trang (cấu trúc CŨ trước v1.3) | `ISC_ECP_v1.2_TC_V1.0_R2.xlsx` TC_02.87-101, 135-141 | **Thay thế** bởi cấu trúc Banner Checkout mới (SC-PKG-001..011) — rule format/dung lượng được tái sử dụng, số lượng ảnh/cấu trúc UI thay đổi |
| Validation/Exception khác (quyền, lỗi server...) | `ISC_ECP_v1.2_TC_V1.0_R2.xlsx` TC_02.142-147 | Không đổi ở delta này |

## Scenarios — DEPRECATED
| Scenario ID | Tên ngắn | Module | Deprecated ở | Lý do |
|-------------|----------|--------|-------------|-------|
| — | — | — | — | Không có scenario chính thức nào bị xóa (module PKG chưa có SC inventory trước delta này); baseline "Banner đầu trang/giữa trang" v1.2 chỉ tồn tại ở TC excel ngoài pipeline, không phải SC chính thức nên không đánh dấu DEPRECATED |
