# MEMORY — Analyze Requirements Output — v1.3 (module CO — Checkout Address Type)

> Tạo bởi: skill analyze-requirements (DELTA mode)
> Cập nhật lần cuối: 2026-07-02 — phân tích URD checkout v1.3 (radio Nhà riêng/Chung cư)
> Parent version: v1.0 (module COMMON checkout)

## 0. Version Context
- **Version:** v1.3
- **Parent:** v1.0
- **Delta type:** Minor (bổ sung field trên block Địa chỉ lắp đặt sẵn có của checkout khách hàng)
- **Input folder:** 00_input/v1.3/Checkout/
- **Shared docs applied:** Không (độc lập DOC-v1.3-01 PROMO / DOC-v1.3-02,03 VOU)
- **Analysis mode:** DELTA
- **Sub-folder note:** deliverables đặt tại `02_analyze-requirements/v1.3/checkout/` để KHÔNG ghi đè PROMO (v1.3 root) và VOU (`v1.3/voucher/`).

## 1. Project Overview
- **Dự án:** ecp — FPT Telecom, luồng đăng ký dịch vụ + checkout khách hàng.
- **Mô tả:** v1.3 cập nhật block **Địa chỉ lắp đặt** trên màn Checkout: bổ sung radio chọn **loại địa chỉ** — **Nhà riêng** (default) vs **Chung cư**. Nhà riêng giữ trường Số nhà; Chung cư đổi sang nhóm trường Tên chung cư / Tòa nhà / Số tầng / Số phòng. Kèm quy tắc chính sách giá (billing) theo dịch vụ có/không có Net.
- **Môi trường:** STG — URL: https://staging.tongdaiwifi.vn/ (kênh khách hàng — block Checkout CÓ trên STG → vibe-test khả thi, khác PROMO/VOU).

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.3-04 | 00_input/v1.3/Checkout/v1.3 luong checkout.odt | URD (ODT — 3 ảnh UI Figma checkout + 3 ghi chú text) | 2026-07-02 | Analyzed | CO (checkout khách hàng) |

> **Đặc điểm DOC-v1.3-04:** tài liệu cực ngắn — 142 ký tự text + **3 ảnh** mô tả UI block "Địa chỉ lắp đặt". Ảnh 1 = Nhà riêng (default, có Số nhà). Ảnh 2 = Chung cư (Tên chung cư/Tòa nhà/Số tầng/Số phòng). Ảnh 3 = Chung cư trạng thái lỗi validation (Số tầng/Số phòng required). 3 ghi chú text: maxlength=10 (tòa nhà/số tầng/số phòng) + 2 quy tắc chính sách giá net/khác-net.
> **req_notation:** none (ODT không đánh số FR/VR/AC; định vị = `DOC-v1.3-04 · Ảnh <n>` hoặc `· ghi chú <n>`). Project_rule §9 addendum 2026-07-02.

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| CO | DOC-v1.3-04 | 8 | 17 | 17 | 0 | — | 0 | 9 | 7 | 1 | Medium |
| COMMON (impacted) | DOC-v1.3-04 + v1.0 | — | 2 | 0 | 2 | 25 | 0 | 1 | 0 | 1 | Medium |

> 17 SC NEW (module CO) + 2 SC MODIFIED (SC-COMMON-018 Số nhà giờ điều kiện theo radio; SC-COMMON-020 Ghi chú đổi placeholder). Còn lại 25 SC-COMMON + INET/AP/CAM address = CARRIED (regression khi tích hợp).

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-CO-001 | Block hiện radio, default Nhà riêng + Số nhà* | CO | DOC-v1.3-04 | P1 | UI | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-002 | Chọn Chung cư → ẩn Số nhà, hiện nhóm chung cư | CO | DOC-v1.3-04 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-003 | Chọn lại Nhà riêng → ẩn nhóm chung cư, hiện Số nhà | CO | DOC-v1.3-04 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-004 | Chung cư: Tên chung cư trống → lỗi required | CO | DOC-v1.3-04 | P1 | Business Rule | NEW | ✅ | ❌ FAIL | 2026-07-06 |
| SC-CO-005 | Chung cư: Số tầng trống → "Vui lòng nhập số tầng." | CO | DOC-v1.3-04 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-006 | Chung cư: Số phòng trống → "Vui lòng nhập số phòng." | CO | DOC-v1.3-04 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-007 | Chung cư: Tòa nhà optional → bỏ trống submit OK | CO | DOC-v1.3-04 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-008 | Tòa nhà maxlength 10 (10 OK / 11 chặn) | CO | DOC-v1.3-04 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-009 | Số tầng maxlength 10 (10 OK / 11 chặn) | CO | DOC-v1.3-04 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-010 | Số phòng maxlength 10 (10 OK / 11 chặn) | CO | DOC-v1.3-04 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-011 | Tên chung cư dropdown: mở/search/chọn | CO | DOC-v1.3-04 | P2 | Functional | NEW | ✅ | ✅ PASS (VR-004) | 2026-07-06 |
| SC-CO-012 | Ghi chú placeholder = "Gọi cho tôi trước 30 phút nhé!" (BA đổi 2026-07-06) | CO | DOC-v1.3-04 | P3 | UI | NEW | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-013 | Dịch vụ có Net → billing lấy cs KDDA (giá từ QLCS) | CO | DOC-v1.3-04 | P1 | Integration | NEW | ✅ | 🚫 BLOCKED | 2026-07-06 |
| SC-CO-014 | Dịch vụ khác Net → truyền billingID + cs nhà phố (giá từ QLCS) | CO | DOC-v1.3-04 | P1 | Integration | NEW | ✅ | ✅ PASS (VR-004) | 2026-07-06 |
| SC-CO-015 | Toggle radio nhiều lần → reset/giữ dữ liệu | CO | DOC-v1.3-04 | P2 | Functional | NEW (C-CO-006) | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-016 | Số tầng/Số phòng: chỉ số hay ký tự bất kỳ | CO | DOC-v1.3-04 | P2 | Business Rule | NEW (C-CO-003) | ✅ | ✅ PASS | 2026-07-06 |
| SC-CO-017 | Chung cư KHÔNG có trong chính sách QLCS → "không có chính sách" | CO | DOC-v1.3-04 | P1 | Integration | NEW | ✅ | ✅ PASS (VR-003) | 2026-07-06 |
| SC-COMMON-018 | Số nhà bỏ trống → lỗi (giờ điều kiện Nhà riêng) | COMMON | DOC-v1.3-04 | P1 | Business Rule | MODIFIED (from v1.0) | ✅ MODIFIED | ✅ PASS | 2026-07-06 |
| SC-COMMON-020 | Ghi chú optional; placeholder = "Gọi cho tôi trước 30 phút nhé!" (BA đổi 2026-07-06) | COMMON | DOC-v1.3-04 | P3 | Business Rule | MODIFIED (from v1.0) | ✅ MODIFIED | ✅ PASS | 2026-07-06 |

> **★ Vibe-test VR-002 (2026-07-06, web, INET goi-giga) — findings ảnh hưởng phân tích:**
> - **CO v1.3 radio Nhà riêng/Chung cư ĐÃ DEPLOY** trên STG (staging.fpt.vn/checkout) — hoạt động đúng: default Nhà riêng→Số nhà*, Chung cư→Tên chung cư*/Tòa nhà/Số tầng*/Số phòng*, toggle clear data (**C-CO-006 = CLEAR**, không giữ) + reset validation. maxlength Tòa nhà/Số tầng/Số phòng=10 ✓, Số nhà=50 ✓. Số tầng/Số phòng nhận **ký tự bất kỳ** (**C-CO-003 = accept-any**, không chỉ số).
> - **✅ PASS SC-CO-012 / SC-COMMON-020 (placeholder Ghi chú):** actual placeholder = "Gọi cho tôi trước 30 phút nhé!". **BA đã đổi REQ-CO-006 (2026-07-06): GIỮ placeholder v1.0, KHÔNG dùng placeholder v1.3 mới** → app đúng, TC expected đã sync (fragment + TC-MASTER-LATEST + TC-MASTER-v1.3 + scenario_map). maxlength=100 + optional vẫn đúng. (Trước đó vibe báo FAIL vì TC còn expect placeholder v1.3 cũ.)
> - **❌ FAIL SC-CO-004 (Tên chung cư required-empty):** field **default value = "Nơi khác"**, KHÔNG thể để trống qua UI → nhánh lỗi required KHÔNG tồn tại. **Cần clarify (reopen C-CO?):** "Nơi khác" là default hợp lệ? Nếu có → SC-CO-004 invalid, cần rewrite. Danh sách chung cư cho địa chỉ test (Tây Ninh>Xã Hiệp Hòa>Khu vực 3) CHỈ có "Nơi khác" (chưa seed chung cư thật → SC-CO-011 partial).
> - **🚫→ Update VR-003 (2026-07-06, Camera camera-play-4):** **SC-COMMON-015 + SC-CO-017 = ✅ PASS (UNBLOCK)** — trúng địa chỉ Camera no-policy → xác nhận dialog **"Chưa hỗ trợ chính sách!"** + msg "Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách… Nhân viên FPT sẽ liên hệ… 1900 6600…" + **Đóng → về homepage**. **SC-CO-014 = ⚠️ PARTIAL** — giá non-net tính được qua QLCS (Camera @Xã Hiệp Hòa → 955.000đ, nút enabled) nhưng completion bị no-policy chặn → chưa verify "đúng giá cs nhà phố" trọn vẹn. **SC-CO-013** vẫn 🚫 BLOCKED (cần địa chỉ có cs KDDA). **Phát hiện:** chính sách theo TỪNG dịch vụ — INET goi-giga hoàn tất COD tại Xã Hiệp Hòa (VR-002) nhưng Camera cùng địa chỉ = no-policy → cs KDDA (Net) vs cs nhà phố (non-net) tách biệt; Camera chưa seed cs nhà phố trên STG.
> - **CO v1.3 regression:** radio Nhà riêng/Chung cư xuất hiện trên checkout Camera (device single-page) → CO deploy áp cả non-INET (RISK-CO-02 giảm).
> - **★ Update VR-004 (2026-07-06, FULL COMMON+CO regression trên Camera, địa chỉ 12 Nghĩa Thục, P.An Đông, HCM = có chính sách):** toàn bộ COMMON+CO chạy đúng, đồng nhất INET. **SC-CO-011 = ✅ PASS** (HCM An Đông có DANH SÁCH CHUNG CƯ THẬT ~38 mục: BCC Ngô Quyền, Windsor Plaza…; search "BCC"→5; chọn OK — VR-002 Tây Ninh chỉ "Nơi khác" nên khi đó PARTIAL). **SC-CO-014 = ✅ PASS** (Camera non-net @HCM An Đông → giá QLCS 911.000đ [550k+165k+240k−44k voucher] + **hoàn tất đơn COD** order 0000JG730X34 "Chưa thanh toán"). Còn lại: SC-CO-004 deviation "Nơi khác" (nhất quán), SC-CO-013 N/A cho Camera (cs KDDA = Net-only). ⭐ Xác nhận **chính sách theo dịch vụ + địa chỉ**: Camera hoàn tất @HCM An Đông nhưng no-policy @Tây Ninh/Bắc Ninh.
> - Chi tiết: `08_test-runs/vibe/VR-002-2026-07-06/vibe-report.md` (INET) + `VR-003-2026-07-06/vibe-report.md` (Camera CAM) + `VR-004-2026-07-06/vibe-report.md` (Camera COMMON+CO regression).

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-CO-001 — Radio chọn loại địa chỉ lắp đặt (Nhà riêng / Chung cư)

**Source Quote:**
> "Nhà riêng · Chung cư" *(radio group trên block "Địa chỉ lắp đặt"; Ảnh 1 = "Nhà riêng" được chọn (chấm xanh); Ảnh 2/3 = "Chung cư" được chọn)*

**Source Location:** `DOC-v1.3-04 · Ảnh 1 & Ảnh 2 (block "Địa chỉ lắp đặt", ngay dưới field "Tên đường")`

**Analyst Note:** Bổ sung radio group 2 lựa chọn loại địa chỉ, đặt giữa "Tên đường" và các field bên dưới. Ảnh 1 hiển thị "Nhà riêng" ở trạng thái selected mặc định (khi vào block) → giả định default = Nhà riêng (cần confirm — C-CO-005). Chọn radio quyết định nhóm field hiển thị bên dưới (Nhà riêng → Số nhà; Chung cư → Tên chung cư/Tòa nhà/Số tầng/Số phòng).

#### REQ-CO-002 — Nhà riêng → hiển thị Số nhà* (bắt buộc)

**Source Quote:**
> "Số nhà *  |  Nhập số nhà" *(Ảnh 1 — khi chọn "Nhà riêng")*

**Source Location:** `DOC-v1.3-04 · Ảnh 1`

**Analyst Note:** Khi radio = Nhà riêng, block hiển thị 1 trường "Số nhà" có dấu * (bắt buộc), placeholder "Nhập số nhà". Đây là field Số nhà đã có ở v1.0 (REQ-COMMON-006, max 50 ký tự, ký tự bất kỳ) nhưng nay **có điều kiện hiển thị** theo radio → tác động SC-COMMON-018 (MODIFIED). Giữ maxlength 50 v1.0 cần confirm (C-CO-004).

#### REQ-CO-003 — Chung cư → nhóm trường Tên chung cư / Tòa nhà / Số tầng / Số phòng

**Source Quote:**
> "Tên chung cư *  |  BCC 35 Hồ Học Lãm" · "Tòa nhà  |  Nhập tên toà nhà" · "Số tầng *  |  Nhập số tầng" · "Số phòng *  |  Nhập số phòng" *(Ảnh 2 — khi chọn "Chung cư")*

**Source Location:** `DOC-v1.3-04 · Ảnh 2`

**Analyst Note:** Khi radio = Chung cư, ẩn "Số nhà" và hiện 4 field: **Tên chung cư*** (dropdown, có mũi tên chọn — Ảnh minh họa giá trị "BCC 35 Hồ Học Lãm"; bắt buộc), **Tòa nhà** (textbox, KHÔNG có *, optional, placeholder "Nhập tên toà nhà"), **Số tầng*** (textbox required), **Số phòng*** (textbox required). Nguồn danh sách "Tên chung cư" chưa rõ (API/theo Phường-Xã?) → C-CO-002.

#### REQ-CO-004 — maxlength = 10 cho Tòa nhà, Số tầng, Số phòng

**Source Quote:**
> "tòa nhà, số tầng, số phong, maxlenght =10"

**Source Location:** `DOC-v1.3-04 · ghi chú text 1`

**Analyst Note:** Ba trường Tòa nhà, Số tầng, Số phòng giới hạn tối đa 10 ký tự (chú thích ghi "maxlenght" — typo của maxlength; "phong" = phòng). Boundary BVA: 10 hợp lệ, 11 bị chặn. KHÔNG áp cho Số nhà (Nhà riêng) — Số nhà giữ 50 theo v1.0 (confirm C-CO-004).

#### REQ-CO-005 — Validation bắt buộc Số tầng / Số phòng (Chung cư)

**Source Quote:**
> "Vui lòng nhập số tầng." · "Vui lòng nhập số phòng." *(Ảnh 3 — Số tầng & Số phòng border đỏ + message lỗi; Tòa nhà KHÔNG có lỗi)*

**Source Location:** `DOC-v1.3-04 · Ảnh 3`

**Analyst Note:** Khi Chung cư mà bỏ trống Số tầng/Số phòng và submit → mỗi trường hiện border đỏ + message tương ứng. Ảnh 3 xác nhận **Tòa nhà không báo lỗi** → optional. Tên chung cư có * nên cũng required (message chưa hiện trong ảnh → suy ra dạng "Vui lòng chọn tên chung cư." — cần verify text thật khi vibe-test).

#### REQ-CO-006 — Ghi chú (placeholder mới)

**Source Quote (new) — DOC-v1.3-04 · Ảnh 1/2:**
> "Ghi chú | Quý khách vui lòng nhập số lượng Tầng, Phòng, Diện tích sử dụng & lời nhắc cho Kỹ thuật viên"

**Source Quote (old) — v1.0 REQ-COMMON-007 (DOC-v1.0-01 sheet "Rule common" · row 8):**
> "Ghi chú — textarea / Nhập tối đa 100 ký tự"

**Analyst Note (diff):** Trường Ghi chú vẫn là textarea optional (v1.0 max 100 ký tự); v1.3 đổi **placeholder** thành hướng dẫn nhập số lượng Tầng/Phòng/Diện tích & lời nhắc KTV. Giữ max 100 v1.0 (chưa có chú thích đổi) → tác động SC-COMMON-020 (MODIFIED placeholder).
> ⚠️ **SUPERSEDED 2026-07-06 (BA đổi):** BA quyết định **GIỮ placeholder v1.0 = "Gọi cho tôi trước 30 phút nhé!"**, KHÔNG áp dụng placeholder v1.3 ở quote trên. Quote v1.3 giữ lại làm dấu vết doc gốc DOC-v1.3-04. Expected thực tế = "Gọi cho tôi trước 30 phút nhé!". Vibe VR-002 = PASS.

#### REQ-CO-007 — Quy tắc chính sách giá (billing) theo dịch vụ có/không Net

**Source Quote:**
> "Nếu dịch vụ có Net: lấy theo cs KDDA
> Nếu dịch vụ khác net: truyền bulingID nhưng lấy cs nhà phố"

**Source Location:** `DOC-v1.3-04 · ghi chú text 2 & 3`

**Analyst Note:** Quy tắc backend xác định chính sách giá khi tính tiền checkout: dịch vụ **có Net** → áp chính sách "cs KDDA"; dịch vụ **khác net** → vẫn truyền `billingID` ("bulingID" = typo billingID) nhưng lấy chính sách "cs nhà phố". "cs" = chính sách.
> **✅ C-CO-001 RESOLVED 2026-07-02 (BA):** "cs KDDA" và "cs nhà phố" = **2 loại chính sách khai báo riêng trên tool thứ 3 QLCS** (cùng hệ QLCS với voucher VOU), mỗi loại có **giá tiền khác nhau**. Khi khách chọn địa chỉ (VD Chung cư A) → hệ thống **gọi QLCS theo chính sách tương ứng** kiểm tra địa chỉ/chung cư đó có nằm trong chính sách không: **KHÔNG có → trả thông báo "không có chính sách"** (giống luồng no-policy SC-COMMON-015 — dialog "Chưa hỗ trợ chính sách!", chặn checkout); **CÓ → trả đúng giá từ chính sách đó** (cs KDDA / cs nhà phố). → unblock SC-CO-013/014 + phát sinh **SC-CO-017** (nhánh no-policy chung cư). Residual (non-blocking): xác nhận mapping đầy đủ dịch vụ nào = "có Net" (→KDDA) vs "khác net" (→nhà phố) — theo VD của BA, Chung cư đi với cs KDDA.

#### REQ-CO-008 — Toggle radio → hiển thị/ẩn + reset nhóm field

**Source Quote:**
> *(Implicit — no direct quote; suy từ so sánh Ảnh 1 vs Ảnh 2)*

**Source Location:** `DOC-v1.3-04 · Ảnh 1 ⟷ Ảnh 2 (khác nhau ở nhóm field theo radio)`

**Analyst Note:** Chuyển radio → block phải đổi nhóm field (Số nhà ⟷ Tên chung cư/Tòa nhà/Số tầng/Số phòng). Doc không mô tả có clear dữ liệu đã nhập / reset validation khi toggle → C-CO-006 (SC-CO-015).

#### SC-CO-017 — Chung cư không có trong chính sách QLCS → "không có chính sách"

**Source Quote:**
> "VD khi chọn Chung cư A -> sẽ gọi qua cs KDDA kem có chung cư này không -> nếu không trả ra thông báo không có chính sách, nếu có trả ra đúng giá từ cs KDDA" *(BA giải đáp C-CO-001, 2026-07-02)*

**Source Location:** `DOC-v1.3-04 · ghi chú 2/3 + BA clarification C-CO-001 (2026-07-02)`

**Analyst Note:** Nhánh negative của tra cứu chính sách QLCS: chọn Chung cư (hoặc địa chỉ) không thuộc chính sách → trả **thông báo "không có chính sách"**, tái dùng luồng no-policy đã có ở v1.0 (SC-COMMON-015: dialog "Chưa hỗ trợ chính sách!" → về homepage, chặn checkout — verify message thật khi vibe-test). Đối xứng SC-CO-013 (nhánh có chính sách → giá đúng). P1 Integration.

#### SC-COMMON-018 (MODIFIED) — Số nhà bỏ trống → lỗi (giờ điều kiện Nhà riêng)

**Source Quote (old) — v1.0 REQ-COMMON-006 (DOC-v1.0-01 sheet "Rule common" · row 7):**
> "Số nhà — Textboxt / Nhập tối đa 50 ký tự / Bắt buộc nhập -> không nhập báo lỗi \"Vui lòng nhập số nhà.\" + border đỏ trường này / Số nhà cho nhập ký tự bất kỳ"

**Source Quote (new) — DOC-v1.3-04 · Ảnh 1:**
> "Số nhà *  |  Nhập số nhà" *(chỉ hiển thị khi radio = "Nhà riêng")*

**Analyst Note (diff):** Rule required + message "Vui lòng nhập số nhà." + border đỏ + max 50 giữ nguyên; **thay đổi = precondition**: field Số nhà chỉ xuất hiện khi chọn radio "Nhà riêng" (mặc định). Khi chọn "Chung cư", Số nhà bị ẩn, không còn là trường bắt buộc. TC-COMMON-018 cần regenerate để thêm bước chọn radio Nhà riêng.

#### SC-COMMON-020 (MODIFIED) — Ghi chú optional (đổi placeholder v1.3)

**Source Quote (old) — v1.0 REQ-COMMON-007 (DOC-v1.0-01 sheet "Rule common" · row 8):**
> "Ghi chú — textarea / Nhập tối đa 100 ký tự"

**Source Quote (new) — DOC-v1.3-04 · Ảnh 1/2:**
> "Quý khách vui lòng nhập số lượng Tầng, Phòng, Diện tích sử dụng & lời nhắc cho Kỹ thuật viên"

**Analyst Note (diff):** Chỉ đổi **placeholder**; rule optional + max 100 giữ nguyên.
> ⚠️ **SUPERSEDED 2026-07-06 (BA đổi):** BA GIỮ placeholder v1.0 = "Gọi cho tôi trước 30 phút nhé!" (bỏ placeholder v1.3 ở quote trên). TC-COMMON-020 expected đã cập nhật assert = "Gọi cho tôi trước 30 phút nhé!". Vibe VR-002 = PASS. Non-blocking.

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| CO | DOC-v1.3-04 | Radio loại địa chỉ, Số nhà, Tên chung cư, Tòa nhà, Số tầng, Số phòng, Ghi chú | 2 (Nhà riêng / Chung cư) | nhiều (required trống, quá maxlength) | Có (Tòa nhà/Số tầng/Số phòng = 10 ký tự; Số nhà = 50) |

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-CO-001 | REQ-CO-007 | DOC-v1.3-04 · ghi chú 2/3 | "cs KDDA" vs "cs nhà phố" là gì? Định nghĩa "dịch vụ có Net"? Cách verify giá đúng? | **✅ 2 loại chính sách khai báo riêng trên QLCS (tool thứ 3), giá khác nhau. Gọi QLCS kiểm tra địa chỉ/chung cư có trong cs không → không có → thông báo "không có chính sách"; có → trả đúng giá từ cs. (VD Chung cư A → cs KDDA)** | **✅ RESOLVED** | 2026-07-02 | Unblock SC-CO-013/014 + phát sinh SC-CO-017. Residual non-blocking: mapping đầy đủ dịch vụ↔cs |
| C-CO-002 | REQ-CO-003 | DOC-v1.3-04 · Ảnh 2 | "Tên chung cư" nguồn danh sách (API? theo Phường/Xã?); bắt buộc chọn từ list hay nhập tự do; khu vực không có chung cư thì sao? | — | OPEN | — | SC-CO-011 (chi tiết dropdown) |
| C-CO-003 | REQ-CO-004 | DOC-v1.3-04 · Ảnh 2 | Số tầng / Số phòng: chỉ nhập số hay ký tự bất kỳ (maxlength 10)? | — | OPEN | — | SC-CO-016 |
| C-CO-004 | REQ-CO-002 | DOC-v1.3-04 · ghi chú 1 | Số nhà (Nhà riêng) giữ maxlength 50 v1.0 hay đổi? (ghi chú maxlength=10 chỉ nêu tòa nhà/tầng/phòng) | Giả định giữ 50 (v1.0) | OPEN | — | SC-COMMON-019 |
| C-CO-005 | REQ-CO-001 | DOC-v1.3-04 · Ảnh 1 | Default radio = "Nhà riêng"? Trạng thái ban đầu khi vào block? | Giả định Nhà riêng (theo Ảnh 1) | OPEN | — | SC-CO-001 |
| C-CO-006 | REQ-CO-008 | DOC-v1.3-04 · Ảnh 1↔2 | Toggle radio có clear dữ liệu đã nhập + reset validation không? | — | OPEN | — | SC-CO-015 |
| C-CO-007 | REQ-CO-001 | DOC-v1.3-04 | Radio áp dụng cho dịch vụ nào? (INET/AP/CAM có block địa chỉ; UF không có → N/A). Hiển thị ở tất cả service có địa chỉ lắp đặt? | — | OPEN | — | Regression scope INET/AP/CAM |
| C-CO-008 | REQ-CO-001 | DOC-v1.3-04 | Tương tác với popup "Địa chỉ hành chính cũ" (convert, REQ-COMMON-009): radio có ảnh hưởng gì không? | Giả định độc lập | OPEN | — | SC-COMMON-024..027 (carried) |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-CO-001 — Chính sách giá KDDA vs nhà phố (✅ RESOLVED 2026-07-02)

**Source Quote (ambiguous):**
> "Nếu dịch vụ có Net: lấy theo cs KDDA
> Nếu dịch vụ khác net: truyền bulingID nhưng lấy cs nhà phố"

**Source Location:** `DOC-v1.3-04 · ghi chú text 2 & 3`

**BA Answer (2026-07-02):**
> "cs KDDA và cs nhà phố là 2 loại chính sách được khai báo khác nhau từ tool thứ 3 QLCS, mỗi lại cs có giá tiền khác nhau. VD khi chọn Chung cư A -> sẽ gọi qua cs KDDA kem có chung cư này không -> nếu không trả ra thông báo không có chính sách, nếu có trả ra đúng giá từ cs KDDA"

**Analyst Note:** ✅ Đã rõ: cs KDDA / cs nhà phố = 2 loại chính sách khai báo riêng trên **QLCS** (tool thứ 3, cùng hệ với voucher VOU — xem `v1.3/voucher/`), mỗi loại giá khác nhau. Cơ chế = lookup QLCS theo chính sách áp dụng: địa chỉ/chung cư có trong cs → trả đúng giá; không có → thông báo "không có chính sách" (tái dùng luồng no-policy SC-COMMON-015 v1.0). → unblock SC-CO-013/014, thêm SC-CO-017. **Residual non-blocking:** cần bảng mapping đầy đủ dịch vụ nào = "có Net" (→KDDA) vs "khác net" (→nhà phố + billingID) để thiết kế test data (hiện: Chung cư ↔ cs KDDA theo VD BA). Cũng cần env QLCS + có thể Dev seed chính sách test (giống C-VOU-011).

#### C-CO-002 — Nguồn danh sách "Tên chung cư"

**Source Quote (ambiguous):**
> "Tên chung cư *  |  BCC 35 Hồ Học Lãm" *(dropdown, Ảnh 2)*

**Source Location:** `DOC-v1.3-04 · Ảnh 2`

**Analyst Note:** Là dropdown (có mũi tên) nhưng nguồn danh sách chưa rõ: lọc theo Phường/Xã đã chọn (giống cascade Tên đường v1.0) hay danh mục master toàn hệ thống? Bắt buộc chọn từ list hay cho nhập tự do (combobox)? Khu vực không có chung cư thì hiển thị gì? Ảnh hưởng thiết kế SC-CO-011 + test data.

## 7. Automation Context (nếu có)
- **Framework:** Playwright + TypeScript (xem `10_source-code/`). Block Checkout đã có page object `CheckoutPage` (v1.0 COMMON) — CO mở rộng cùng page.
- **POM path:** `10_source-code/src/pages/`
- **Naming convention:** Playwright `getByRole`/`getByLabel`/placeholder. Radio dùng `getByRole('radio', {name})`.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_.../v1.3/checkout/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_.../v1.3/checkout/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_.../v1.3/checkout/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_.../v1.3/checkout/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.3-04 | 2026-07-02 | 19 (17 NEW + 2 MODIFIED) | fragments/TC-CO-v1.3.xlsx → consolidated TC-MASTER-v1.3.xlsx | P1:10, P2:7, P3:2 | standard | N/A | ✅ 97/100 APPROVED (G1 PASS) · 0C/0M/3Minor/3Info · `11_tc-review/review-report-CO-v1.3.md` |
