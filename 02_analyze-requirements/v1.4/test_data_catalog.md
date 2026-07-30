# Test Data Catalog — v1.4 (module CMS) — ARCHIVE

> **📌 2026-07-30 — ARCHIVE, giữ nguyên làm lịch sử.** Nội dung đã tách theo module vào `../ldp/test_data_catalog.md`, `../tag/test_data_catalog.md`, `../user/test_data_catalog.md`, `../rbac/test_data_catalog.md`. File này không xoá — dùng cho tham chiếu lịch sử/tránh gãy link cũ. Xem `../MEMORY.md` đầu file để biết lý do tách.

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module, trích từ tài liệu gốc DOC-v1.4-01. `req_notation: none` (doc dùng nhãn BR-xx nhưng reset theo từng chức năng, không phải ID toàn cục) → cột Nguồn dùng `§section · BRxx` hoặc `§section · STT field`.
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |` cho mọi module. KHÔNG đổi cột.

## Module LDP — Landing Page (DOC-v1.4-01)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tên chiến dịch | "Khuyến mãi Wi-Fi 7 tháng 8" (text tự do) | rỗng (→ chặn lưu, bắt buộc) | — | §III.1.c STT1 |
| URL Slug (Subpath Prefix, dropdown) | `khuyen-mai`, `landing` (chọn từ danh mục có sẵn) | chưa chọn (→ chặn lưu) | — | §III.1.c STT2 |
| URL Slug (level 3, nhập tay) | `wifi7-thang8` (chữ thường, không dấu, không khoảng trắng) | rỗng (→ chặn lưu); trùng URL đã tồn tại (→ Unique URL Check fail, verify thủ công qua truy cập thử — trả 404 thì khả dụng) | ký tự đặc biệt/khoảng trắng/dấu tiếng Việt (→ hệ thống tự động chuẩn hóa khi lưu, loại bỏ ký tự / dư thừa) | §III.1.b BR01 · §III.1.c STT2/3 |
| Mục tiêu trang | "Lead Gen", "Purchase", "Branding" (text tự do, ví dụ gợi ý trong doc) | rỗng (→ chặn lưu, bắt buộc) | — | §III.1.c STT4 |
| Thời gian hiệu lực (Start/End Date) | Case 2: Start < End (VD Start=01/08, End=31/08) | Case 2: End ≤ Start (→ chặn, "End Date phải ≥ Start Date" — BR02) | Case 1: cả 2 để trống (luôn chạy không giới hạn) · Case 3: chỉ Start (Tạm ẩn tới Start rồi chạy vĩnh viễn) · Case 4: chỉ End (chạy ngay, tự dừng đúng End) | §III.1.b BR02 · §III.1.c STT5 |
| Redirect khi hết hạn | URL nội bộ hợp lệ (VD `/khuyen-mai/goi-moi`) | — | để trống (→ default `/` trang chủ) | §III.1.c STT6 |
| Màu nền toàn trang | mã HEX hợp lệ (VD `#F5F5F5`) hoặc chọn từ color picker | mã HEX sai định dạng (→ hệ quả tùy component chọn màu, thường chặn nhập) | để trống (→ default `#FFFFFF`) | §III.1.b BR07 · §III.1.c STT7 |
| Meta Title | text ≤60 ký tự | ký tự thứ 61 trở lên (→ chặn nhập, validation cứng — C-CMS-008 RESOLVED 2026-07-20) | **60 ký tự (hợp lệ), 61 ký tự (chặn nhập)** | §III.1.c STT8 |
| OG Image | JPEG/PNG/WEBP ≤2MB, khuyến nghị 1200×630px | định dạng khác (GIF/BMP/SVG → chặn); rỗng khi optional (không lỗi vì N) | **2MB (hợp lệ), >2MB (chặn)** — BR05 | §III.1.b BR05 · §III.1.c STT9 |
| Meta Description | text 150-160 ký tự (gợi ý SEO) | ký tự thứ 161 trở lên (→ chặn nhập, validation cứng — C-CMS-008 RESOLVED 2026-07-20) | **160 ký tự (hợp lệ), 161 ký tự (chặn nhập)** | §III.1.c STT10 |
| Trạng thái hoạt động | Đang chạy / Hết hạn / Nháp / Tạm ẩn (4 giá trị cố định) | — | Nháp → Đang chạy: sửa record + bấm "Hoàn thành" (thay vì "Lưu nháp") — C-CMS-007 RESOLVED 2026-07-20 | §III.1.b BR11 |
| Rich Text Editor (tiêu đề/tên section...) | text bất kỳ, độ dài tùy ý (hệ thống KHÔNG giới hạn ký tự — BR04) | — | text rất dài (VD 5000 ký tự) → verify không bị cắt/lỗi layout | §III.1.b BR04/BR09 |

### Component "Khối Card gói cước tiêu chuẩn (Internet/SA)" — mã `products-inet` / `products-sa`
| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tên gói | luôn disable, hiển thị đúng data đồng bộ từ PDH | field bị disable → không có invalid input (không sửa được qua UI) | — | §VI.A STT3/4 |
| Số lượng gói hiển thị | 1–100 gói | — | **100 gói (giới hạn, đồng bộ từ PDH)** | §VI.A STT3/4 |
| Số lượng Tab | 1 hoặc ≥2 tab (Cá nhân/Gia đình/Combo...) | — | **1 tab (ẩn hoàn toàn thanh chọn tab trên web) / 2 tab (hiện thanh chọn)** | §VI.A STT3/4 (Lưu ý) |
| Giá (VNĐ/tháng), Tốc độ Download/Upload, Icon tốc độ, Tính năng (textarea), CTA phụ/chính | cho chỉnh sửa tự do | — | — | §VI.A STT3/4 |

### Component "Khối Card combo thiết bị (Camera)" — mã `combo-cam`
| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Danh sách Combo | đồng bộ 100% từ PDH | KHÔNG cho thêm combo/gói trống thủ công (→ chặn thao tác thêm tay) | **100 combo (giới hạn)** | §VI.A STT5 |
| Tên combo | disable, không sửa | — | — | §VI.A STT5 |
| Badge nhãn, Giá khuyến mãi, Giá gốc, % giảm, Badge ưu đãi phụ, CTA, Mô tả ngắn, Checkbox Hiển thị/Ẩn | cho chỉnh sửa tự do | — | — | §VI.A STT5 |

### Component "Khối Bộ đếm ngược" — mã chuẩn `timer-camp-countdown` (C-CMS-004 RESOLVED 2026-07-20, `timer-cam-countdown` ở bảng §VI.A là lỗi typo)
| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Case hiển thị | Case 1 (dính chân Hero Banner) / Case 2 (độc lập giữa trang, checkbox bật) | — | mặc định Case 2 = tắt; có thể bật cả 2 đồng thời | §VI.A STT6 |
| Thời gian Countdown kết thúc | datetime-local hợp lệ ở tương lai | thời điểm quá khứ (→ hệ quả UI countdown = 0, chưa rõ rõ hành vi — C-CMS) | — | §VI.A STT6 |

### Component "Khối Accordion FAQ" — mã `faq-cam`
| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Câu hỏi | chọn từ Dropdown liên kết ID kho FAQ chung | KHÔNG cho nhập text trực tiếp ngoài CMS (chỉ thêm/bớt câu đã có trong kho) | **20 câu/section (giới hạn)** | §VI.A STT10 |

### Component giới hạn số lượng item khác
| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Video (Bộ sưu tập Video) | 1-10 video | — | **10 video (giới hạn)** | §VI.A STT8 |
| Đánh giá khách hàng (Slide trượt) | 1-10 đánh giá, rating 1-5 sao | rating ngoài 1-5 (→ chặn nhập, control dạng sao) | **10 đánh giá (giới hạn); 1-5 sao (giới hạn)** | §VI.A STT9 |
| Giải thưởng | 1-10 giải | — | **10 giải (giới hạn)** | §VI.A STT16 |

### 5 LDP Template — số lượng section chuẩn (test data cấu trúc)
| Template | Số Section | Danh sách mã Section (thứ tự) | Nguồn |
|----------|-----------|-------------------------------|-------|
| LDP Camera AI | 8 | banner-cam-hero, info-usp, detail-cam, combo-cam, app-cam, awards-cam, faq-cam, sticky-cam | §VI.B.1 |
| LDP Campaign Wi-Fi 7 | 9 | banner-cam-hero(+timer Case1), timer-camp-countdown(Case2), info-camp-usp, products-inet, compare-camp, targets-camp, reviews-lead, sticky-cam, faq-cam | §VI.B.2 |
| LDP Internet | 10 | banner-cam-hero(+timer Case1), timer-camp-countdown(Case2), info-usp, products-inet, playbox-inet, reviews-lead, procedure-lead, promo-inet, faq-cam, sticky-cam | §VI.B.3 |
| LDP SA - FPT Play | 9 | banner-cam-hero(+timer Case1), timer-camp-countdown(Case2), experience-sa, categories-sa, pricing-sa, sports-sa, commentators-sa, faq-cam, sticky-cam | §VI.B.4 |
| LDP Thu Lead | 11 | banner-cam-hero, runner-lead-proof, pricing-lead, compare-lead, info-usp, procedure-lead, reviews-lead, feedback-lead, promo-lead, faq-cam, sticky-cam | §VI.B.5 |

> **Lưu ý (C-CMS-004/005 RESOLVED 2026-07-20):** mã chuẩn = `timer-camp-countdown` (xuất hiện thống nhất trong cả 4 template chi tiết Campaign/Internet/SA; bảng thư viện §VI.A ghi `timer-cam-countdown` (thiếu chữ "p") là lỗi typo — user đã xác nhận mã đúng). Component `compare-camp`/`compare-lead`/`experience-sa`/`categories-sa`/`pricing-sa`/`sports-sa`/`commentators-sa`/`detail-cam`/`app-cam`/`playbox-inet`/`pricing-inet` là block riêng theo từng template, KHÔNG nằm trong bảng "Thư viện Khối Component Tái sử dụng" 17 mục (chỉ liệt kê khối dùng chung ≥2 template, bảng đó chỉ mang tính tham khảo bổ sung) — user xác nhận đúng cách hiểu này, tra field spec ở đúng bảng template tương ứng.

### Danh sách LDP — filter/search/phân trang/xóa (DOC-v1.4-03, NEW 2026-07-20 (3))
| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Search "Tìm tên trang / URL..." | khớp 1 phần tên trang (VD "Khuyến mãi") hoặc URL (VD "km-internet") | từ khóa không khớp bản ghi nào (→ danh sách rỗng) | — | Ảnh `danh sach LDP.png` |
| Filter Template | 1 trong 5: LDP Camera AI/LDP SA/LDP Internet/LDP Campaign Wi-Fi 7/LDP Thu Lead, hoặc "Tất cả template" | — | — | Ảnh `danh sach LDP.png` |
| Filter Trạng thái | 1 trong 4: Đang chạy/Hết hạn/Nháp/Tạm ẩn, hoặc "Tất cả trạng thái" (mặc định) | — | — | Ảnh `danh sach LDP.png` + BR11 (default filter) |
| Phân trang (số dòng/trang) | 10/trang (mặc định, quan sát được trong ảnh) | — | 4 bản ghi hiện đủ trong 1 trang (mẫu ảnh) — cần data >10 bản ghi để test chuyển trang thật | Ảnh `danh sach LDP.png` |
| Xóa LDP (dialog xác nhận) | Xác nhận → xóa vĩnh viễn, biến mất khỏi danh sách. Áp dụng mọi trạng thái (Đang chạy/Hết hạn/Nháp/Tạm ẩn) | Hủy → không xóa, đóng dialog, LDP giữ nguyên | — | User confirm chat 2026-07-20 (3): dialog "Xóa Landing Page?" + "Trang '[Tên trang]' sẽ bị xóa vĩnh viễn. Hành động này không thể hoàn tác." + nút Hủy/Xác nhận |

### Data Accuracy trên kênh — Template Camera AI (gap chủ động, NEW 2026-07-23 (5), REQ-LDP-033, sheet `LDP_Camera`)
| Khu vực | Cách set data test | Verify | Boundary | Nguồn |
|---------|--------------------|--------|----------|-------|
| Mọi field per section (Hero/USP/Detail/Combo/App/Awards/FAQ/Sticky) | Set 1 giá trị định danh riêng, dễ nhận diện (VD chèn mã unique như "[TEST-LDP-CAM-01]" vào title/text) trên CMS cho từng field, publish | Đối chiếu kênh hiển thị đúng y hệt (text/số/ảnh) — không thiếu, không sai, không lệch thứ tự | Test riêng Web và Mobile (không giả định 2 viewport luôn giống nhau) | `DOC-v1.4-06` (baseline cấu trúc 8 section) |
| FAQ — answer theo ID | Cấu hình ≥2 câu hỏi, mỗi câu chọn 1 ID FAQ khác nhau với answer khác biệt rõ rệt | Mở từng câu → verify đúng answer khớp ID đã chọn, không lẫn answer câu khác | — | như trên, liên quan REQ-LDP-026 |

### Long Content trên kênh — Template Camera AI (gap chủ động, NEW 2026-07-23 (3), REQ-LDP-034, sheet `LDP_Camera`)
| Khu vực | Valid (ngắn/vừa, đã quan sát trong ảnh) | Test dài (chưa từng test — cần bổ sung) | Boundary | Nguồn |
|---------|------------------------------------------|------------------------------------------|----------|-------|
| Hero Banner title/subtitle | "CAMERA AI FPT" / "Giám sát thông minh Bảo mật toàn diện" (2 dòng ngắn) | Title/subtitle dài gấp 3-5 lần (VD 100-150 ký tự) | Verify KHÔNG tràn khỏi khung banner, không đè ảnh/nút CTA — test riêng web/mobile | `DOC-v1.4-06 Landingpage_FPT Camera_WEB/MOBILE.png` |
| USP card title/description | "AI đa nhiệm - Giám sát thông minh" + 3 bullet ngắn | Title 1 dòng dài + description nhiều bullet dài | Verify không đẩy lệch layout carousel, card khác vẫn đúng kích thước | như trên |
| Detail Camera mô tả/caption | Caption ngắn (VD "Nhìn ban đêm sắc nét") | Caption/mô tả dài gấp 3-5 lần | Verify không vỡ layout khối Trong nhà/Ngoài trời | như trên |
| Combo card title | "3 Camera Ngoài trời" | Tên combo dài (VD 60-100 ký tự) | Verify không đẩy lệch giá/nút "Mua ngay", không tràn khung card | như trên |
| App/Ứng dụng bullet list | 1 dòng ngắn/bullet (VD "Giao diện tiếng Việt thân thiện") | Bullet dài gấp 2-3 lần | Verify wrap có kiểm soát, không vỡ layout khối | như trên |
| Awards card title | "ASIAN TECHNOLOGY ECXELLENCE AWARDS 2024" | Tên giải thưởng dài (VD 60-100 ký tự) | Verify không tràn khung card | như trên |
| FAQ answer | 1 đoạn ngắn (~30 từ) | Answer nhiều đoạn văn dài (VD 500+ từ) | Verify accordion mở rộng đúng chiều cao, không đè câu hỏi kế tiếp | như trên |

> **Lưu ý (2026-07-23 (3)):** khác bảng "Maxlength + XSS" bên dưới (test hành vi NHẬP LIỆU ở form admin, không crash/500) — bảng này test hành vi HIỂN THỊ nội dung ĐÃ LƯU trên kênh khách hàng thật (không vỡ layout/CSS). 2 lớp test độc lập, đều cần thiết. Không giả định ngưỡng ký tự cụ thể — PRD không công bố (tương tự C-CMS-014).

### CTA chính — Điều hướng đúng URL (gap chủ động, NEW 2026-07-23 (6), REQ-LDP-036, sheet `LDP_Camera`)
| Vị trí | Cách set data test | Verify | Nguồn |
|--------|--------------------|--------|-------|
| Hero Banner | Cấu hình field "CTA chính" (Text="Mua ngay", URL=1 giá trị dễ nhận diện, VD `https://fkit.onebot.meobeo.ai/?test=hero`) trên CMS, publish | Click nút → verify trình duyệt điều hướng ĐÚNG y hệt URL đã nhập (đối chiếu địa chỉ thanh URL sau điều hướng) | User confirm chat 2026-07-23 (6) — field CMS thật |
| Detail Camera Trong nhà/Ngoài trời | Cấu hình CTA khối với đích cụ thể (cơ chế thật chưa xác nhận — C-CMS-020) | Click nút CTA khối tương ứng → verify điều hướng đúng đích | như trên |
| Combo card | Cấu hình ≥2 combo với đích điều hướng khác biệt rõ (VD combo A→trang X, combo B→trang Y) | Click "Mua ngay" đúng combo → verify điều hướng đúng ĐÍCH của combo đó, không lẫn combo khác | như trên |
| Banner cuối trang (sticky-cam) | Cấu hình CTA với đích cụ thể | Click → verify điều hướng đúng URL HOẶC mở đúng Popup Form (tùy cơ chế thật) | như trên |

### Tương tác UI trên kênh — Template Camera AI (gap chủ động, NEW 2026-07-23 (5), REQ-LDP-035, sheet `LDP_Camera`)
| Control | Cách set data test | Verify | Nguồn |
|---------|--------------------|--------|-------|
| Combo tab filter "Trong nhà"/"Ngoài trời" | Cấu hình ≥1 combo loại "Trong nhà" riêng + ≥1 combo loại "Ngoài trời" riêng, dữ liệu tên/giá khác biệt rõ | Chọn từng tab → verify danh sách combo hiển thị ĐÚNG loại đã chọn, khớp dữ liệu | `DOC-v1.4-06`, phát sinh từ C-CMS-018 (RESOLVED — vẫn cần SC test động) |
| Combo/Awards pagination (1/3) | Cấu hình ≥3 trang dữ liệu (đủ để phân trang), mỗi trang có combo/giải thưởng khác biệt | Bấm next/prev → verify đúng trang, đúng dữ liệu trang đó, chỉ số trang cập nhật đúng | như trên |
| Detail Camera gallery (1/4) | Cấu hình 4 ảnh gallery, mỗi ảnh 1 label khác biệt | Bấm next/prev → verify ảnh + label đổi đúng thứ tự | như trên |
| FAQ accordion | Cấu hình ≥2 câu hỏi với answer khác biệt rõ rệt | Mở/đóng từng câu → verify đúng answer hiển thị, không lẫn câu khác; đóng đúng thu gọn | như trên, liên quan REQ-LDP-026/C-CMS-019 (RESOLVED — vẫn cần SC test động) |
| USP carousel/scroll | Cấu hình 4 USP card với nội dung khác biệt | Cuộn/vuốt qua từng card → verify đúng dữ liệu tương ứng, không lệch/trộn | như trên |

### Maxlength + XSS/Script Injection — field text tự do (gap chủ động, NEW 2026-07-20 (4), C-CMS-014)
| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tên chiến dịch / Mục tiêu trang / URL Slug level 3 (LDP) | text bình thường | payload XSS (xem cột Boundary) | Chuỗi cực dài (~10.000+ ký tự) → verify KHÔNG crash/500, xử lý hợp lý | Gap chủ động — REQ-LDP-030/031 |
| Rich Text Editor field (LDP — tiêu đề/nội dung section) | text + định dạng hợp lệ (bold/color/size) | payload XSS chèn kèm định dạng | Chuỗi cực dài (BR04 không giới hạn số lượng, nhưng cần verify không crash ở ngưỡng rất lớn VD 50.000 ký tự) | Gap chủ động — REQ-LDP-031, tiền lệ BUG-001 |
| Họ và tên (USER) | text bình thường | payload XSS | Chuỗi cực dài (~10.000+ ký tự) → verify KHÔNG crash/500 | Gap chủ động — REQ-USER-012 |
| **Payload XSS chuẩn dùng chung** | — | `<script>alert(1)</script>` · `<img src=x onerror=alert(1)>` · `"><script>alert(2)</script>` · `javascript:alert(3)` (nếu field có link) | — | Payload test bảo mật tiêu chuẩn — không phải giá trị hợp lệ nghiệp vụ |

## Module TAG — Cấu hình thông tin hay (DOC-v1.4-01)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tên Tag | readonly, đã chọn sẵn từ danh sách Tag tin tức có sẵn | — (không sửa được, readonly) | — | §III.2.c STT1 |
| SKUs liên kết | chọn ≥1 SKU qua Advanced SKU Selector Modal (tìm kiếm + lọc theo loại dịch vụ) | chưa chọn SKU nào khi "Lưu cấu hình" (→ chặn, bắt buộc tối thiểu 1 SKU) | **1 SKU (tối thiểu hợp lệ)** | §III.2.b BR01 · §III.2.c STT2 |
| Số Tag / trang hoặc SKU | 1 tag duy nhất | chọn tag thứ 2 cho cùng 1 trang/SKU (→ thay thế, không cộng dồn — BR01) | — | §III.2.b BR01 |

## Module USER — Quản lý Người dùng (DOC-v1.4-01)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Họ và tên | text tự do | rỗng (→ chặn lưu, bắt buộc) | — | §III.3.c STT1 |
| Email | địa chỉ email hợp lệ, chưa tồn tại trong hệ thống | rỗng (→ chặn); email đã tồn tại (→ "Unique Email" fail — BR01); sai định dạng email | — | §III.3.b BR01 · §III.3.c STT2 |
| Vai trò | Admin CMS / Biên tập viên / Viewer (SuperAdmin KHÔNG hiển thị trong list chọn) | — | — | §III.3.c STT3 |
| Trạng thái | Hoạt động (Active) / Tạm khóa (Locked) — radio | — | — | §III.3.c STT4 |
| Filter danh sách "Tất cả vai trò" | 1 vai trò cụ thể đang tồn tại trên hệ thống (load động), hoặc "Tất cả vai trò" (mặc định) — **KHÔNG có filter Trạng thái riêng** (C-CMS-011 RESOLVED, PRD text thừa nhánh Trạng thái) | — | — | Ảnh `ds nguoi dung.png` + user confirm 2026-07-20 (3) |
| Search "Tìm tên / email..." | khớp Tên hoặc Email | — | — | Ảnh `ds nguoi dung.png` — lưu ý: placeholder UI có ghi thêm "SĐT" nhưng là UI dư (C-CMS-010 RESOLVED), KHÔNG test SĐT |
| Phân trang (số dòng/trang) | 10/trang (mặc định, quan sát được trong ảnh) | — | 4 bản ghi hiện đủ trong 1 trang (mẫu ảnh) — cần data >10 bản ghi để test chuyển trang thật | Ảnh `ds nguoi dung.png` |
| Mật khẩu (khi tạo mới) | mặc định `123456` (do Super Admin tạo) | — | — | §III.3.b BR05 |

## Module RBAC — Phân quyền tính năng (DOC-v1.4-01)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Checkbox quyền Xem/Thay đổi (per module × per role) | tick/bỏ tick tự do (trừ cột Super Admin) | cột Super Admin cố gắng bỏ tick (→ chặn, khóa cứng disabled — BR01); role khác Super Admin cố sửa nhóm "Quản lý hệ thống" (→ disable — BR03) | — | §III.4.b BR01/BR03 |
| Ma trận mặc định (10 module tham chiếu) | Super Admin: Xem=Y/Sửa=Y toàn bộ · Admin: Xem=Y/Sửa=Y trừ Quản lý Người dùng + Phân quyền tính năng (N/N) · Biên tập viên: theo bảng riêng từng module · Viewer: Xem=Y toàn bộ/Sửa=N toàn bộ | — | — | §III.4.c (bảng Ma trận phân quyền mặc định) |

## Ghi chú chung
- Giá trị "master data" (danh mục URL Slug prefix, kho FAQ chung, dữ liệu PDH đồng bộ combo/gói cước) phụ thuộc môi trường — xác nhận giá trị thực khi vibe-test/automation.
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc.
- Toàn bộ field trong tài liệu DOC-v1.4-01 dùng đơn vị đo lường ảnh theo px (VD 1920×800px Hero Banner Desktop, 768×800px Mobile) — ghi nhận nhưng KHÔNG kiểm thử pixel-perfect qua vibe-test tự động (ngoài khả năng UI-only), chỉ verify format+dung lượng file.

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`. **Invalid:** `value (→ hệ quả/MSG)`. **Boundary:** **bold** giá trị biên + (hợp lệ/chặn).
- **Nguồn:** `DOC-v1.4-01 §section · BRxx/STT` (req_notation: none — DOC dùng nhãn BR-xx reset theo từng chức năng, không phải ID toàn cục).
