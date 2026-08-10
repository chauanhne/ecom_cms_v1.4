# MEMORY — Analyze Requirements Output — v1.4 (module CMS_LDP_CHANNEL — Hiển thị LDP trên kênh khách hàng)

> Tạo bởi: skill analyze-requirements — **TÁCH MODULE 2026-08-07** theo quyết định user, sau finding C1 của `/health-check` run #7 (`09_reports/health-check-2026-08-07-v1.4-full.md`).
> Cập nhật lần cuối: 2026-08-07 — khởi tạo module, renumber toàn bộ ID sang dải riêng.
> Parent: bộ `LDP` cũ tại `02_analyze-requirements/v1.4/_archive/ldp-2026-08-06/` (giữ nguyên làm lịch sử, KHÔNG xoá).

## 0. Version Context
- **Version:** v1.4 — module **CMS_LDP_CHANNEL** (kiểm thử LDP **trên kênh khách hàng**, sau khi đã publish).
- **Quan hệ với `cms_ldp/`:** hai module **độc lập**. `cms_ldp/` = màn ADMIN CMS (tạo/sửa/danh sách LDP). `cms_ldp_channel/` = **output thật trên website khách hàng** sau publish. Không chồng lấn scenario nào.
- **Delta type:** Re-scope (tách phần đã phân tích sẵn ra module riêng — **0 SC mới, 0 SC sửa nội dung**, chỉ đổi ID).
- **Analysis mode:** SPLIT (tách module, giữ nguyên nội dung nghiệp vụ).

### ⚠️ Lý do tách (đọc trước khi dùng)
Khi module LDP admin được REBUILD thành `cms_ldp/` (2026-08-06 (8)), bộ mới đánh lại số từ `REQ-LDP-001` và dùng tới `REQ-LDP-038` cho nghiệp vụ **hoàn toàn khác**
(Popup Form / Custom HTML / Lưu nháp / Chỉnh sửa 2 bước / Lần sửa cuối / XSS). Trong khi đó 174 TC ở 3 sheet kênh vẫn đang mang mã `REQ-LDP-033..045` theo nghĩa cũ
("Data Accuracy trên kênh", "Long Content", …) — vốn chỉ còn tồn tại trong thư mục archive.
→ **1 mã, 2 nghĩa**: mọi công thức RTM dùng `COUNTIF("*"&REQ&"*")` gộp chung 2 nhóm sẽ **cộng nhầm**, và 174 TC (30% bộ TC v1.4) không có REQ/SC active nào bảo trợ.
User chốt phương án **(a) đổi sang dải mã riêng** (2026-08-07) → module này ra đời.

## 1. Project Overview
- **Dự án:** ecp — FPT Telecom. Module **CMS_LDP_CHANNEL**: sau khi admin dựng xong Landing Page trên CMS và publish, kiểm tra **trang thật trên website khách hàng** có render đúng dữ liệu đã cấu hình không, có vỡ layout khi nội dung dài không, các control tương tác (tab/carousel/pagination/modal) có trả đúng dữ liệu không, và CTA có điều hướng đúng URL đã set không.
- **Đặc thù module:** mỗi section/control đều **tách riêng 2 case Web và Mobile** — đây là module duy nhất của v1.4 kiểm thử **responsive + UI/UX trên kênh**, khác mọi module admin còn lại.
- **Môi trường:** website khách hàng FPT.VN (kênh) — URL LDP cụ thể phụ thuộc URL Route admin cấu hình. Chưa vibe-test.

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-06 | `00_input/v1.4/LDP/Templates 1_ Camera/` (3 ảnh UI thật LDP Camera AI trên kênh: WEB + MOBILE + screenshot) | Ảnh UI thật trên kênh (baseline cấu trúc) | 2026-07-23 (3)/(5) | Analyzed | CMS_LDP_CHANNEL |
| DOC-v1.4-07 | Ảnh UI thật LDP Campaign Wi-Fi 7 trên kênh | Ảnh UI thật trên kênh | 2026-07-23 (8) | Analyzed | CMS_LDP_CHANNEL |
| DOC-v1.4-08 | Ảnh UI thật LDP Internet trên kênh | Ảnh UI thật trên kênh | 2026-07-23 (8) | Analyzed | CMS_LDP_CHANNEL |
| DOC-v1.4-18 | `00_input/v1.4/CMS_LDP/ISC_FPTvn_2.0_CMS_Channel_v1.3_PRD_v1.0 (1).docx` | PRD chính thức (PRD-CMS-01) | 2026-08-06 | ⚠️ **KHÔNG đặc tả output trên kênh** — chỉ dùng để tra tên/mã section | CMS_LDP_CHANNEL (gián tiếp) |

> **req_notation:** none. **Toàn bộ 12 REQ là gap chủ động** — PRD đặc tả field nhập liệu ở admin (§VI.A/VI.B) nhưng **không có dòng nào** đặc tả nội dung đã publish trên kênh phải khớp dữ liệu đã set. Nguồn REQ là **yêu cầu trực tiếp của user qua chat** (2026-07-23 (3)/(5)/(6)/(8)) + ảnh UI thật làm baseline cấu trúc.

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| CMS_LDP_CHANNEL | DOC-v1.4-06 + DOC-v1.4-07 + DOC-v1.4-08 | 12 | 174 | 174 | 0 | 0 | 0 | 92 | 82 | 0 | High |

**Phân bổ SC theo Screen/Block (khớp đúng thứ tự dòng sheet TC):**

| Screen (template) | Sheet TC | Mã CN | Block | SC range | Số SC |
|---|---|---|---|---|---:|
| Hiển thị LDP trên kênh — Camera AI | `LDP_Camera` | TC_03 | Data Accuracy (CMS ↔ Kênh) | SC-LDPCH-001..016 | 16 |
| | | | Long Content không vỡ layout | SC-LDPCH-017..030 | 14 |
| | | | Tương tác UI | SC-LDPCH-031..042 | 12 |
| | | | CTA chính — Điều hướng đúng URL | SC-LDPCH-043..052 | 10 |
| Hiển thị LDP trên kênh — Campaign Wi-Fi 7 | `LDP_Campaign` | TC_04 | Data Accuracy | SC-LDPCH-053..072 | 20 |
| | | | Long Content | SC-LDPCH-073..088 | 16 |
| | | | Tương tác UI | SC-LDPCH-089..098 | 10 |
| | | | CTA chính | SC-LDPCH-099..110 | 12 |
| Hiển thị LDP trên kênh — Internet | `LDP_Internet` | TC_05 | Data Accuracy | SC-LDPCH-111..132 | 22 |
| | | | Long Content | SC-LDPCH-133..150 | 18 |
| | | | Tương tác UI | SC-LDPCH-151..162 | 12 |
| | | | CTA chính | SC-LDPCH-163..174 | 12 |

> **⚠️ Gap đã biết:** 2/5 template — **`LDP SA - FPT Play`** và **`LDP Thu Lead`** — **chưa có SC/TC kênh nào**. Nếu mirror đúng 4 chiều như 3 template hiện có, ước tính thêm ~80–90 SC/TC. **Chưa quyết định làm.** Xem `risk_assessment.md` RISK-LDPCH-01.

## 4. Scenario Index
→ Danh sách đầy đủ 174 SC (Given/When/Then/Priority/Test Type/Lifecycle): `test_scenario_map.md §Scenario Index`.

## 4.1 Source Detail per REQ

#### REQ-LDPCH-001 — [cũ REQ-LDP-033] Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS (NEW 2026-07-23 (5), P1 — sheet LDP_Camera)
**Source Quote:** không có trong PRD — gap chủ động, user yêu cầu 2026-07-23 (3): "trên kênh cần check lại từng LDP có đúng theo dữ liệu đã set không?"
> (không áp dụng — PRD đặc tả field nhập liệu ở admin (§VI.A/VI.B) nhưng không có SC nào trong bộ hiện có verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với dữ liệu đã set trên CMS", tách biệt khỏi việc verify field lưu đúng ở admin)

**Source Location:** `DOC-v1.4-06 (3 ảnh UI thật LDP Camera AI trên kênh, dùng làm baseline cấu trúc) — user chốt scope 2026-07-23 (5): tách sheet LDP_Camera riêng, web/mobile tách case, viết đầy đủ case tương tác (tab/pagination)`
**Analyst Note:** 8 section của template Camera AI (`banner-cam-hero/info-usp/detail-cam/combo-cam/app-cam/awards-cam/faq-cam/sticky-cam`), mỗi section 1 SC Data Accuracy × 2 viewport (web/mobile tách riêng theo yêu cầu user, KHÔNG gộp chung 1 Then) = **16 SC: SC-LDPCH-001..092** (xem bảng đầy đủ trong `test_scenario_map.md` Block "Data Accuracy"). Test bằng cách set 1 giá trị cụ thể, dễ nhận diện (VD text có định danh riêng) ở từng field trên CMS rồi đối chiếu đúng y hệt (text/ảnh/giá/số lượng) khi publish ra kênh.

**Scenarios liên quan:** SC-LDPCH-001..SC-LDPCH-016 (16 SC) — sheet TC `LDP_Camera`

#### REQ-LDPCH-002 — [cũ REQ-LDP-034] Nội dung dài không được vỡ layout khi hiển thị trên kênh (NEW 2026-07-23 (3), P2 — sheet LDP_Camera)
**Source Quote:** không có trong PRD — gap chủ động phát hiện khi đối chiếu ảnh UI thật trên kênh với bộ SC hiện có.
> (không áp dụng — PRD mô tả field nhập liệu nhưng không nói gì về giới hạn hiển thị/wrap/truncate khi nội dung dài render ra trang khách hàng thật; REQ-LDP-030/031 đã có chỉ test hành vi lúc NHẬP LIỆU ở form admin — không test hành vi HIỂN THỊ đã lưu trên kênh)

**Source Location:** `DOC-v1.4-06 — gap chủ động, user yêu cầu kiểm tra 2026-07-23 (3), lý do: "dữ liệu dài có vỡ UI không?"`
**Analyst Note:** 7/8 section có field text tự do đáng kể (loại trừ `sticky-cam` — chỉ 1 dòng banner text ngắn, rủi ro thấp) × 2 viewport = **14 SC: SC-LDPCH-017..106**. Không giả định ngưỡng ký tự cụ thể (tương tự C-CMS-014) — test theo hướng "nội dung dài hợp lý (VD gấp 3-5 lần độ dài mẫu hiện tại) phải wrap/truncate/ellipsis có kiểm soát, KHÔNG tràn ra ngoài khung/đè lên phần tử khác/vỡ bố cục".

**Scenarios liên quan:** SC-LDPCH-017..SC-LDPCH-030 (14 SC) — sheet TC `LDP_Camera`

#### REQ-LDPCH-003 — [cũ REQ-LDP-035] Tương tác chuyển tab/chuyển trang/carousel phải hiển thị đúng dữ liệu tương ứng (NEW 2026-07-23 (5), P2 — sheet LDP_Camera)
**Source Quote:** không có trong PRD — gap chủ động, phát sinh từ C-CMS-018 (RESOLVED — không suy diễn bug từ ảnh tĩnh) nhưng user xác nhận 2026-07-23 (5) vẫn cần viết SC chính thức test ĐỘNG (click thật, không suy diễn từ ảnh) cho mọi control tương tác đổi nội dung trong template Camera AI.
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của các control này, chỉ mô tả field cấu hình data nguồn)

**Source Location:** `DOC-v1.4-06 (baseline nhận diện control) + user yêu cầu 2026-07-23 (5): "các case chuyển tab filter lại đúng dữ liệu, chuyển trang cần viết đầy đủ"`
**Analyst Note:** 6 control tương tác đổi nội dung xác định được trong template Camera AI × 2 viewport = **12 SC: SC-LDPCH-031..118**: USP carousel/scroll (107/108), Detail Camera gallery chuyển ảnh 1/4 (109/110), Combo tab filter "Trong nhà"/"Ngoài trời" (111/112), Combo pagination 1/3 (113/114), Awards pagination 1/3 (115/116), FAQ accordion mở/đóng (117/118). Riêng combo tab filter (111/112) — test ĐỘNG bằng click tab thật trên kênh (không dựa vào ảnh tĩnh, khác cách tiếp cận đã dùng cho C-CMS-018 RESOLVED) — Given/When/Then chi tiết: `test_scenario_map.md` Block "Tương tác UI".

**Scenarios liên quan:** SC-LDPCH-031..SC-LDPCH-042 (12 SC) — sheet TC `LDP_Camera`

#### REQ-LDPCH-004 — [cũ REQ-LDP-036] CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS (NEW 2026-07-23 (6), P1 — sheet LDP_Camera)
**Source Quote:** không có trong PRD — user mô tả trực tiếp field CMS thật qua chat, không phải trích tài liệu.
> "nếu trường CTA chính — URL: có nhập url thì có thể điều hướng, còn tên btn cũng set trên cms mà. VD: CTA chính — Text là <Mua ngay>, URL là:https://fkit.onebot.meobeo.ai/ set tại Hero Banner + Nút CTA — thì trên ldp: click btn Mua ngay tại block tương ứng sẽ phải điều hướng đúng link"

**Source Location:** `User confirm chat 2026-07-23 (6) — mô tả field CMS thật "CTA chính — Text/URL" tại block Hero Banner, xác nhận nguyên tắc áp dụng chung "tại block tương ứng"`
**Analyst Note:** Data Accuracy (REQ-LDPCH-001/SC-LDPCH-001/078) đã verify TEXT của CTA hiển thị đúng, nhưng CHƯA từng verify hành vi CLICK có điều hướng đúng URL đã cấu hình không — đây là dimension hoàn toàn khác (hiển thị đúng ≠ hoạt động đúng). Xác định 5 vị trí có nút CTA dạng nút bấm rõ ràng trong template Camera AI (qua ảnh `DOC-v1.4-06`): Hero Banner (field "CTA chính" xác nhận trực tiếp bởi user), Detail Camera khối Trong nhà, Detail Camera khối Ngoài trời, Combo card (mỗi combo trong khối "Chọn Camera phù hợp"), Banner cuối trang (sticky-cam). 5 vị trí × 2 viewport (Web/Mobile) = **10 SC: SC-LDPCH-043..128**. **Lưu ý quan trọng:** chỉ Hero Banner được user xác nhận trực tiếp dùng đúng field "CTA chính — Text/URL"; cơ chế điều hướng của 4 vị trí còn lại (đặc biệt Combo — có thể là URL riêng theo combo hoặc link sản phẩm tự động từ đồng bộ PDH theo REQ-LDP-024, không hẳn cùng 1 field "CTA chính") CHƯA được xác nhận — xem `C-CMS-020` OPEN. SC vẫn viết theo nguyên tắc chung "click đúng vị trí → điều hướng đúng đích cấu hình tương ứng", không cứng nhắc giả định tên field cụ thể ngoài Hero Banner.

**✅ C-CMS-020 RESOLVED (2026-08-06, BA confirm qua chat):** xác nhận cơ chế CHUNG cho MỌI vị trí CTA trong toàn bộ 5 template — mỗi vị trí luôn có đúng 1 cặp field nhập tay trên CMS dạng "[Tên vị trí] — Text" + "[Tên vị trí] — URL" (KHÔNG có auto-generate từ PDH/SKU cho bất kỳ vị trí nào, kể cả Combo — field "Nút CTA - Text/Nút CTA - URL" của `combo-cam` cũng là nhập tay độc lập, không tự sinh theo sản phẩm). BA cho ví dụ minh họa bằng field Countdown: *"Nút CTA Countdown — Text nhập 'Đăng ký ngay', Nút CTA Countdown — URL nhập 'http://fpt.vn/dangky' → trên LDP hiển thị nút 'Đăng ký ngay', click điều hướng đúng URL đó"*. Áp dụng nguyên văn cơ chế này cho cả 5 vị trí Camera AI (Hero Banner đã biết từ trước + 4 vị trí còn lại nay đã rõ). **Lưu ý khi generate-tc/test:** viết Given cụ thể theo đúng cặp field Text/URL của từng vị trí (tên field lấy từ bảng field-list §VI.A/§VI.B tương ứng), không còn cần giữ Given chung chung nữa.

**Scenarios liên quan:** SC-LDPCH-043..SC-LDPCH-052 (10 SC) — sheet TC `LDP_Camera`

#### REQ-LDPCH-005 — [cũ REQ-LDP-038] Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS — Template Campaign Wi-Fi 7 (NEW 2026-07-23 (8), P1 — sheet LDP_Campaign)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDPCH-001 (đã áp dụng cho Camera AI), áp dụng cho template Campaign Wi-Fi 7 theo yêu cầu user "làm tương tự với template đã phân tích và viết TC trước đó".
> (không áp dụng — PRD đặc tả field nhập liệu ở admin §VI.B.2 nhưng không có SC nào verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với dữ liệu đã set trên CMS")

**Source Location:** `DOC-v1.4-07 (3 ảnh UI thật LDP Campaign Wi-Fi 7 trên kênh, dùng làm baseline cấu trúc)`
**Analyst Note:** 9 section của template Campaign Wi-Fi 7 (`banner-cam-hero/info-camp-usp/timer-camp-countdown/products-inet/compare-camp/targets-camp/reviews-lead/faq-cam/sticky-cam`, đúng thứ tự render quan sát được), mỗi section 1 SC Data Accuracy × 2 viewport (Web/Mobile tách riêng, theo đúng quy ước đã chốt cho Camera AI) = **18 SC: SC-LDPCH-053..148** (xem bảng đầy đủ `test_scenario_map.md` Block "Data Accuracy — Campaign"). Test bằng cách set 1 giá trị định danh riêng ở từng field trên CMS rồi đối chiếu đúng y hệt khi publish ra kênh.

**Update 2026-08-06 (DOC-v1.4-18):** PRD nay liệt kê thêm 1 section thật `info-compare` (STT6, giữa Compare và Targets — xem REQ-LDP-018..022 update) — DOC-v1.4-07 (ảnh publish trên kênh, chụp 2026-07-23) **chưa từng chụp** section này (ảnh cũ hơn ngày PRD được thêm section, hoặc field chưa deploy ra kênh lúc chụp). +2 SC mới **SC-LDPCH-071/244** (Web/Mobile) — viết theo nguyên tắc chung, CHƯA có ảnh baseline riêng cho section `info-compare` (khác 9 section còn lại đều có ảnh đối chiếu) → `C-CMS-032` OPEN.

**Scenarios liên quan:** SC-LDPCH-053..SC-LDPCH-072 (20 SC) — sheet TC `LDP_Campaign`

#### REQ-LDPCH-006 — [cũ REQ-LDP-039] Nội dung dài không được vỡ layout khi hiển thị trên kênh — Template Campaign Wi-Fi 7 (NEW 2026-07-23 (8), P2 — sheet LDP_Campaign)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDPCH-002.
> (không áp dụng — PRD mô tả field nhập liệu nhưng không nói gì về giới hạn hiển thị/wrap/truncate khi nội dung dài render ra trang khách hàng thật)

**Source Location:** `DOC-v1.4-07 — gap chủ động, cùng lý do đã áp dụng cho Camera AI: 3 ảnh chỉ dùng data mẫu ngắn/vừa, không chứng minh khả năng chịu nội dung dài`
**Analyst Note:** 7/9 section có field text tự do đáng kể — loại trừ `timer-camp-countdown` (chỉ số đếm ngược, không có text tự do đáng kể) và `sticky-cam` (1 dòng banner ngắn, rủi ro thấp), cùng logic loại trừ đã áp dụng cho Camera AI × 2 viewport = **14 SC: SC-LDPCH-073..162**. Không giả định ngưỡng ký tự cụ thể — test nội dung dài hợp lý (gấp 3-5 lần độ dài mẫu hiện tại) phải wrap/truncate/ellipsis có kiểm soát, KHÔNG tràn ra ngoài khung/đè lên phần tử khác/vỡ bố cục.

**Update 2026-08-06 (DOC-v1.4-18):** section mới `info-compare` có field "Mô tả ngắn" tự do (6 đặc tính) → đủ điều kiện vào nhóm Long Content, không thuộc diện loại trừ (không phải Countdown/Sticky) → +2 SC mới **SC-LDPCH-087/246** (Web/Mobile).

**Scenarios liên quan:** SC-LDPCH-073..SC-LDPCH-088 (16 SC) — sheet TC `LDP_Campaign`

#### REQ-LDPCH-007 — [cũ REQ-LDP-040] Tương tác chuyển tab/carousel/modal phải hiển thị đúng dữ liệu tương ứng — Template Campaign Wi-Fi 7 (NEW 2026-07-23 (8), P2 — sheet LDP_Campaign)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDPCH-003.
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của các control này, chỉ mô tả field cấu hình data nguồn)

**Source Location:** `DOC-v1.4-07 (nhận diện control qua ảnh, gồm cả 1 ảnh riêng cho modal so sánh có annotation công cụ design — xem C-CMS-023 §6)`
**Analyst Note:** 5 control tương tác đổi nội dung xác định được trong template Campaign Wi-Fi 7 × 2 viewport = **10 SC: SC-LDPCH-089..172**: Pricing tab filter "Internet có mạng"/"Internet gia đình"/"Combo Internet truyền hình" (163/164), Pricing pagination 1/3 (165/166), Compare modal "So sánh WiFi 7 vs WiFi 6/6E vs WiFi 5" mở/đóng (167/168 — verify ĐỘNG bằng click nút "FPT Wi-Fi 7 vượt trội thế nào?" thật trên kênh, không suy diễn từ ảnh annotation, xem `C-CMS-023`), Reviews video carousel 1/3 (169/170), FAQ accordion mở/đóng (171/172).

**✅ Update 2026-08-06 (DOC-v1.4-18, C-CMS-023 CORROBORATED):** PRD mới bổ sung câu xác nhận bằng text: *"Nhấn vào nút 'FPT Wi-Fi 7 Vượt trội như thế nào?' sẽ bật fullscreen bảng so sánh"* — xác nhận đúng chính element đã suy đoán từ ảnh annotation trước đây, cùng nguồn PRD (khác nguồn UI/ảnh độc lập, nhưng là câu quote rõ ràng lần đầu tiên). SC-LDPCH-093/168 giữ nguyên, không cần sửa. Xem `C-CMS-023` cập nhật Status ở §6. **Xét thêm section mới `info-compare`:** không có tab/carousel/modal nào trong field-list (chỉ Tiêu đề/Mô tả/CTA tĩnh) → KHÔNG thuộc phạm vi REQ-LDPCH-007, không thêm SC.

**Scenarios liên quan:** SC-LDPCH-089..SC-LDPCH-098 (10 SC) — sheet TC `LDP_Campaign`

#### REQ-LDPCH-008 — [cũ REQ-LDP-041] CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS — Template Campaign Wi-Fi 7 (NEW 2026-07-23 (8), P1 — sheet LDP_Campaign)
**Source Quote:** không có trong PRD — mirror REQ-LDPCH-004 (nguyên tắc field "CTA chính — Text/URL" user đã xác nhận qua chat cho Hero Banner, áp dụng chung cho mọi block có CTA).

**Source Location:** `DOC-v1.4-07 (nhận diện vị trí CTA qua ảnh) + nguyên tắc field "CTA chính" user confirm chat 2026-07-23 (6)`
**Analyst Note:** Khác Block Data Accuracy (chỉ verify TEXT hiển thị đúng) — verify HÀNH VI CLICK có điều hướng đúng đích đã cấu hình không. 5 vị trí có nút CTA rõ ràng trong template Campaign Wi-Fi 7 (qua ảnh `DOC-v1.4-07`): Hero Banner, Countdown banner ("Nâng cấp ngay"), Pricing card (mỗi gói cước trong khối "Các gói cước FPT Wi-Fi 7"), Compare/tech section ("Nâng cấp ngay" dưới khối "Công nghệ nổi bật"), Banner cuối trang (sticky-cam). 5 vị trí × 2 viewport = **10 SC: SC-LDPCH-099..182**. **Lưu ý:** khác Camera AI (Hero Banner được user xác nhận trực tiếp field CMS thật), template Campaign CHƯA có xác nhận field cụ thể cho vị trí nào — SC viết theo nguyên tắc chung "click đúng vị trí → điều hướng đúng đích cấu hình tương ứng", không giả định tên field cụ thể. → +1 clarification OPEN **C-CMS-024** (non-blocking): field CMS thật cho từng vị trí CTA của Campaign chưa được xác nhận (khác Hero Banner Camera AI).

**Update 2026-08-06 (DOC-v1.4-18):** section mới `info-compare` có riêng field "CTA — Text/URL" (PRD text công bố tường minh, khác 5 vị trí kia vốn suy đoán từ ảnh) → +1 vị trí × 2 viewport = **+2 SC: SC-LDPCH-109/248**.

**✅ C-CMS-024 RESOLVED (2026-08-06, BA confirm qua chat — cùng câu trả lời áp dụng chung với C-CMS-020):** mọi vị trí CTA (Hero Banner/Countdown/Pricing card/Compare/Sticky/`info-compare`) đều là cặp field nhập tay "[Tên vị trí] — Text" + "[Tên vị trí] — URL" trên CMS, không auto-generate. Xem ví dụ minh họa + lưu ý generate-tc ở REQ-LDPCH-004.

**Scenarios liên quan:** SC-LDPCH-099..SC-LDPCH-110 (12 SC) — sheet TC `LDP_Campaign`

#### REQ-LDPCH-009 — [cũ REQ-LDP-042] Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS — Template Internet (NEW 2026-07-23 (8), P1 — sheet LDP_Internet)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDPCH-001, áp dụng cho template Internet.
> (không áp dụng — PRD đặc tả field nhập liệu ở admin §VI.B.3 nhưng không có SC nào verify riêng "nội dung ĐÃ PUBLISH trên kênh khớp 100% với dữ liệu đã set trên CMS")

**Source Location:** `DOC-v1.4-08 (2 ảnh UI thật LDP Internet trên kênh, dùng làm baseline cấu trúc)`
**Analyst Note:** 10 section của template Internet (`banner-cam-hero/timer-camp-countdown/products-inet/info-usp/playbox-inet/reviews-lead/procedure-lead/promo-inet/faq-cam/sticky-cam`, đúng thứ tự render quan sát được — section `playbox-inet` gồm 2 khối "FPT Play Box" + "Truyền hình giải trí đặc sắc", cùng cấu trúc 2-khối-trong-1-section đã thấy ở `detail-cam`) × 2 viewport = **20 SC: SC-LDPCH-111..202** (xem bảng đầy đủ `test_scenario_map.md` Block "Data Accuracy — Internet"). SC-LDP-19x (section `reviews-lead`, viewport Mobile) trực tiếp trả lời anomaly `C-CMS-022` — tiêu đề section trên kênh phải đúng "Review Internet FPT có gì HOT", không được lẫn nội dung template khác.

**Update 2026-08-06 (DOC-v1.4-18):** PRD nay liệt kê thêm 1 section thật `products-sa` (STT6, giữa Playbox và Video — xem REQ-LDP-018..022 update). DOC-v1.4-08 (ảnh publish, chụp 2026-07-23) **chưa từng chụp** section này → +2 SC mới **SC-LDPCH-131/250** (Web/Mobile), viết theo nguyên tắc chung, chưa có ảnh baseline đối chiếu → dùng chung `C-CMS-032` OPEN với section `info-compare` (Wi-Fi7, cùng bản chất "section PRD vừa thêm, chưa có ảnh publish-kênh đối chiếu").

**Scenarios liên quan:** SC-LDPCH-111..SC-LDPCH-132 (22 SC) — sheet TC `LDP_Internet`

#### REQ-LDPCH-010 — [cũ REQ-LDP-043] Nội dung dài không được vỡ layout khi hiển thị trên kênh — Template Internet (NEW 2026-07-23 (8), P2 — sheet LDP_Internet)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDPCH-002.
> (không áp dụng — PRD mô tả field nhập liệu nhưng không nói gì về giới hạn hiển thị/wrap/truncate khi nội dung dài render ra trang khách hàng thật)

**Source Location:** `DOC-v1.4-08 — gap chủ động, cùng lý do đã áp dụng cho Camera AI/Campaign: 2 ảnh chỉ dùng data mẫu ngắn/vừa`
**Analyst Note:** 8/10 section có field text tự do đáng kể — loại trừ `timer-camp-countdown` và `sticky-cam` (cùng logic Campaign) × 2 viewport = **16 SC: SC-LDPCH-133..218**. Không giả định ngưỡng ký tự cụ thể — test nội dung dài hợp lý phải wrap/truncate/ellipsis có kiểm soát, KHÔNG tràn ra ngoài khung/đè lên phần tử khác/vỡ bố cục.

**Update 2026-08-06 (DOC-v1.4-18):** section mới `products-sa` có field "Mô tả phụ" + "Tính năng (textarea)" tự do → đủ điều kiện Long Content → +2 SC mới **SC-LDPCH-149/252** (Web/Mobile).

**Scenarios liên quan:** SC-LDPCH-133..SC-LDPCH-150 (18 SC) — sheet TC `LDP_Internet`

#### REQ-LDPCH-011 — [cũ REQ-LDP-044] Tương tác chuyển tab/carousel phải hiển thị đúng dữ liệu tương ứng — Template Internet (NEW 2026-07-23 (8), P2 — sheet LDP_Internet)
**Source Quote:** không có trong PRD — gap chủ động, mirror REQ-LDPCH-003.
> (không áp dụng — PRD không đặc tả hành vi tương tác client-side của các control này, chỉ mô tả field cấu hình data nguồn)

**Source Location:** `DOC-v1.4-08 (nhận diện control qua ảnh)`
**Analyst Note:** 5 control tương tác đổi nội dung xác định được trong template Internet × 2 viewport = **10 SC: SC-LDPCH-151..228**: Pricing tab filter "Internet có mạng"/"Internet gia đình"/"Combo Internet truyền hình" (219/220), Pricing pagination 1/4 (221/222), Reviews video carousel 1/3 (223/224), Promo carousel "Ưu đãi HOT dành cho bạn" 1/3 (225/226), FAQ accordion mở/đóng (227/228).

**Update 2026-08-06 (DOC-v1.4-18):** section mới `products-sa` có riêng cấu hình phân Tab (giống `products-inet` — "Hỗ trợ cấu hình phân Tab: có tên tab có thể chỉnh sửa") — đây là 1 control tab-filter ĐỘC LẬP với Pricing tab filter hiện có (219/220, thuộc `products-inet`), khác section/khối dữ liệu → +1 vị trí × 2 viewport = **+2 SC: SC-LDPCH-161/254**.

**Scenarios liên quan:** SC-LDPCH-151..SC-LDPCH-162 (12 SC) — sheet TC `LDP_Internet`

#### REQ-LDPCH-012 — [cũ REQ-LDP-045] CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS — Template Internet (NEW 2026-07-23 (8), P1 — sheet LDP_Internet)
**Source Quote:** không có trong PRD — mirror REQ-LDPCH-004/041.

**Source Location:** `DOC-v1.4-08 (nhận diện vị trí CTA qua ảnh) + nguyên tắc field "CTA chính" user confirm chat 2026-07-23 (6)`
**Analyst Note:** 5 vị trí có nút CTA rõ ràng trong template Internet (qua ảnh `DOC-v1.4-08`): Hero Banner, Countdown banner ("Giảm thêm 50k"), Pricing card, Khối "Giải trí không giới hạn FPT Play Box" (nút "Đăng ký ngay"/"Nhận tư vấn"), Banner cuối trang (sticky-cam). 5 vị trí × 2 viewport = **10 SC: SC-LDPCH-163..238**. Cùng lưu ý như Campaign — chưa có xác nhận field cụ thể cho vị trí nào của template Internet, SC viết theo nguyên tắc chung. Dùng chung clarification **C-CMS-024** (đã mở ở REQ-LDPCH-008) thay vì tạo thêm 1 clarification riêng — cùng bản chất "field CMS thật CTA của template Campaign/Internet chưa xác nhận".

**Update 2026-08-06 (DOC-v1.4-18):** section mới `products-sa` có riêng "CTA phụ (text/URL), CTA chính (text/URL)" mỗi gói — cùng loại vị trí "Pricing card" đã có (229/230, thuộc `products-inet`) nhưng khác section/data-source (SA package data, không phải Internet package data) → +1 vị trí × 2 viewport = **+2 SC: SC-LDPCH-173/256**.

**✅ C-CMS-024 RESOLVED (2026-08-06, BA confirm — chung với REQ-LDPCH-004/041):** cơ chế field Text/URL nhập tay áp dụng đúng cho Hero Banner/Countdown/Pricing card/`products-sa` của template Internet. **Riêng khối "FPT Play Box" (2 nút "Đăng ký ngay"/"Nhận tư vấn") — BA chưa nói cụ thể nút "Nhận tư vấn" là field URL (mở trang tư vấn) hay field Số điện thoại (click-to-call)** — nguyên tắc chung "cặp Text/URL nhập tay" áp dụng cho "Đăng ký ngay"; riêng "Nhận tư vấn" theo component library đã biết trước đó (`procedure-lead` có field "Cấu hình Nút phụ: Text nút, Số điện thoại / Link" — cùng pattern 2-loại) nên khả năng cao "Nhận tư vấn" cũng là dạng Text + (Số điện thoại HOẶC Link) — SC-LDPCH-169/236 giữ Given tổng quát cho riêng nút này, không giả định cứng loại đích.

**Scenarios liên quan:** SC-LDPCH-163..SC-LDPCH-174 (12 SC) — sheet TC `LDP_Internet`


## 5. Test Data Summary
→ `test_data_catalog.md`.

## 6. Clarifications & Blockers
| ID | REQ | Nội dung | Status | Ngày resolve |
|----|-----|----------|--------|--------------|
| C-CMS-018 | REQ-LDPCH-003 | 2 anomaly quan sát qua ảnh tĩnh `DOC-v1.4-06` có phải lỗi thật không | ✅ RESOLVED — user xác nhận ảnh chỉ minh hoạ, đã formal hoá bằng SC test động | 2026-07-23 (4) |
| C-CMS-020 | REQ-LDPCH-004/008/012 | CTA lấy URL từ đâu (nhập tay hay auto-generate từ PDH/SKU) | ✅ RESOLVED — cặp field nhập tay "[Vị trí] — Text" + "[Vị trí] — URL", mọi template | 2026-08-06 (2) |
| C-CMS-024 | REQ-LDPCH-008/012 | (trùng nội dung C-CMS-020, áp cho template 2/3) | ✅ RESOLVED | 2026-08-06 (2) |

**0 BLOCKER.**

## 7. Automation Context
Chưa scan-source-code / chưa implement-automation. Module này **ưu tiên cao cho automation** vì 174 TC đều là verify hiển thị lặp lại theo section × 2 viewport — phù hợp data-driven.

## 8. Deliverable Files Reference
| File | Nội dung |
|------|----------|
| `MEMORY.md` | file này — context + REQ detail + module summary |
| `requirement_traceability.md` | ma trận REQ ↔ DOC ↔ SC (12 REQ) |
| `test_scenario_map.md` | Block Definitions 3 Screen + Scenario Index 174 SC |
| `test_data_catalog.md` | dữ liệu test cần chuẩn bị trên CMS trước khi kiểm kênh |
| `risk_assessment.md` | 6 risk (carry từ archive) + RISK-LDPCH-01 mới |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.4-06/07/08 | 2026-07-23 (5)/(8) · **renumber ID 2026-08-07** | 174 | `ISC_ecp_v1.4_TC_v2_R1.xlsx` sheet `LDP_Camera` (52) + `LDP_Campaign` (58) + `LDP_Internet` (64) | High 94 · Medium 80 · Low 0 | standard | N/A | ✅ 99/100 · 98/100 · 98/100 (2026-08-06, dưới ID cũ) |

> **⚠️ Điểm review ở trên đạt được KHI CÒN ID CŨ.** Lần renumber 2026-08-07 chỉ đổi cột Req ID + thêm SC ID vào Remark, **không đụng nội dung TC nào** — nhưng nên chạy `/review-tc --recheck --module CMS_LDP_CHANNEL` để xác nhận traceability mới sạch.
>
> **⚠️ Drift priority SC ↔ TC (pre-existing, phát hiện khi tách module 2026-08-07):** Scenario Index ghi **P1 92 / P2 82**, nhưng TC trong Excel là **High 94 / Medium 80** — lệch **2 case**. Drift này có từ trước lần tách (không phải do renumber gây ra), chưa truy được nguồn. Cần đối chiếu lại khi `/review-tc --recheck` (check R4-02 mismatch priority).

## 10. ID Renumber Log (2026-08-07 — tách module)

### REQ
| ID cũ (archive) | ID mới | Sheet TC |
| REQ-LDP-033 | **REQ-LDPCH-001** | `LDP_Camera` |
| REQ-LDP-034 | **REQ-LDPCH-002** | `LDP_Camera` |
| REQ-LDP-035 | **REQ-LDPCH-003** | `LDP_Camera` |
| REQ-LDP-036 | **REQ-LDPCH-004** | `LDP_Camera` |
| REQ-LDP-038 | **REQ-LDPCH-005** | `LDP_Campaign` |
| REQ-LDP-039 | **REQ-LDPCH-006** | `LDP_Campaign` |
| REQ-LDP-040 | **REQ-LDPCH-007** | `LDP_Campaign` |
| REQ-LDP-041 | **REQ-LDPCH-008** | `LDP_Campaign` |
| REQ-LDP-042 | **REQ-LDPCH-009** | `LDP_Internet` |
| REQ-LDP-043 | **REQ-LDPCH-010** | `LDP_Internet` |
| REQ-LDP-044 | **REQ-LDPCH-011** | `LDP_Internet` |
| REQ-LDP-045 | **REQ-LDPCH-012** | `LDP_Internet` |

> `REQ-LDP-037` (bộ cũ) **KHÔNG thuộc module này** — đó là rule admin ("Sửa LDP không làm mất dữ liệu cấu hình khác"), đã được bộ `cms_ldp/` rebuild phủ lại.

### SC — bảng đối chiếu đầy đủ 174 dòng
| SC mới | SC cũ (archive) | REQ mới | Sheet TC | Dòng Excel |
|--------|-----------------|---------|----------|-----------:|
| SC-LDPCH-001 | SC-LDP-077 | REQ-LDPCH-001 | `LDP_Camera` | 9 |
| SC-LDPCH-002 | SC-LDP-078 | REQ-LDPCH-001 | `LDP_Camera` | 10 |
| SC-LDPCH-003 | SC-LDP-079 | REQ-LDPCH-001 | `LDP_Camera` | 11 |
| SC-LDPCH-004 | SC-LDP-080 | REQ-LDPCH-001 | `LDP_Camera` | 12 |
| SC-LDPCH-005 | SC-LDP-081 | REQ-LDPCH-001 | `LDP_Camera` | 13 |
| SC-LDPCH-006 | SC-LDP-082 | REQ-LDPCH-001 | `LDP_Camera` | 14 |
| SC-LDPCH-007 | SC-LDP-083 | REQ-LDPCH-001 | `LDP_Camera` | 15 |
| SC-LDPCH-008 | SC-LDP-084 | REQ-LDPCH-001 | `LDP_Camera` | 16 |
| SC-LDPCH-009 | SC-LDP-085 | REQ-LDPCH-001 | `LDP_Camera` | 17 |
| SC-LDPCH-010 | SC-LDP-086 | REQ-LDPCH-001 | `LDP_Camera` | 18 |
| SC-LDPCH-011 | SC-LDP-087 | REQ-LDPCH-001 | `LDP_Camera` | 19 |
| SC-LDPCH-012 | SC-LDP-088 | REQ-LDPCH-001 | `LDP_Camera` | 20 |
| SC-LDPCH-013 | SC-LDP-089 | REQ-LDPCH-001 | `LDP_Camera` | 21 |
| SC-LDPCH-014 | SC-LDP-090 | REQ-LDPCH-001 | `LDP_Camera` | 22 |
| SC-LDPCH-015 | SC-LDP-091 | REQ-LDPCH-001 | `LDP_Camera` | 23 |
| SC-LDPCH-016 | SC-LDP-092 | REQ-LDPCH-001 | `LDP_Camera` | 24 |
| SC-LDPCH-017 | SC-LDP-093 | REQ-LDPCH-002 | `LDP_Camera` | 26 |
| SC-LDPCH-018 | SC-LDP-094 | REQ-LDPCH-002 | `LDP_Camera` | 27 |
| SC-LDPCH-019 | SC-LDP-095 | REQ-LDPCH-002 | `LDP_Camera` | 28 |
| SC-LDPCH-020 | SC-LDP-096 | REQ-LDPCH-002 | `LDP_Camera` | 29 |
| SC-LDPCH-021 | SC-LDP-097 | REQ-LDPCH-002 | `LDP_Camera` | 30 |
| SC-LDPCH-022 | SC-LDP-098 | REQ-LDPCH-002 | `LDP_Camera` | 31 |
| SC-LDPCH-023 | SC-LDP-099 | REQ-LDPCH-002 | `LDP_Camera` | 32 |
| SC-LDPCH-024 | SC-LDP-100 | REQ-LDPCH-002 | `LDP_Camera` | 33 |
| SC-LDPCH-025 | SC-LDP-101 | REQ-LDPCH-002 | `LDP_Camera` | 34 |
| SC-LDPCH-026 | SC-LDP-102 | REQ-LDPCH-002 | `LDP_Camera` | 35 |
| SC-LDPCH-027 | SC-LDP-103 | REQ-LDPCH-002 | `LDP_Camera` | 36 |
| SC-LDPCH-028 | SC-LDP-104 | REQ-LDPCH-002 | `LDP_Camera` | 37 |
| SC-LDPCH-029 | SC-LDP-105 | REQ-LDPCH-002 | `LDP_Camera` | 38 |
| SC-LDPCH-030 | SC-LDP-106 | REQ-LDPCH-002 | `LDP_Camera` | 39 |
| SC-LDPCH-031 | SC-LDP-107 | REQ-LDPCH-003 | `LDP_Camera` | 41 |
| SC-LDPCH-032 | SC-LDP-108 | REQ-LDPCH-003 | `LDP_Camera` | 42 |
| SC-LDPCH-033 | SC-LDP-109 | REQ-LDPCH-003 | `LDP_Camera` | 43 |
| SC-LDPCH-034 | SC-LDP-110 | REQ-LDPCH-003 | `LDP_Camera` | 44 |
| SC-LDPCH-035 | SC-LDP-111 | REQ-LDPCH-003 | `LDP_Camera` | 45 |
| SC-LDPCH-036 | SC-LDP-112 | REQ-LDPCH-003 | `LDP_Camera` | 46 |
| SC-LDPCH-037 | SC-LDP-113 | REQ-LDPCH-003 | `LDP_Camera` | 47 |
| SC-LDPCH-038 | SC-LDP-114 | REQ-LDPCH-003 | `LDP_Camera` | 48 |
| SC-LDPCH-039 | SC-LDP-115 | REQ-LDPCH-003 | `LDP_Camera` | 49 |
| SC-LDPCH-040 | SC-LDP-116 | REQ-LDPCH-003 | `LDP_Camera` | 50 |
| SC-LDPCH-041 | SC-LDP-117 | REQ-LDPCH-003 | `LDP_Camera` | 51 |
| SC-LDPCH-042 | SC-LDP-118 | REQ-LDPCH-003 | `LDP_Camera` | 52 |
| SC-LDPCH-043 | SC-LDP-119 | REQ-LDPCH-004 | `LDP_Camera` | 54 |
| SC-LDPCH-044 | SC-LDP-120 | REQ-LDPCH-004 | `LDP_Camera` | 55 |
| SC-LDPCH-045 | SC-LDP-121 | REQ-LDPCH-004 | `LDP_Camera` | 56 |
| SC-LDPCH-046 | SC-LDP-122 | REQ-LDPCH-004 | `LDP_Camera` | 57 |
| SC-LDPCH-047 | SC-LDP-123 | REQ-LDPCH-004 | `LDP_Camera` | 58 |
| SC-LDPCH-048 | SC-LDP-124 | REQ-LDPCH-004 | `LDP_Camera` | 59 |
| SC-LDPCH-049 | SC-LDP-125 | REQ-LDPCH-004 | `LDP_Camera` | 60 |
| SC-LDPCH-050 | SC-LDP-126 | REQ-LDPCH-004 | `LDP_Camera` | 61 |
| SC-LDPCH-051 | SC-LDP-127 | REQ-LDPCH-004 | `LDP_Camera` | 62 |
| SC-LDPCH-052 | SC-LDP-128 | REQ-LDPCH-004 | `LDP_Camera` | 63 |
| SC-LDPCH-053 | SC-LDP-131 | REQ-LDPCH-005 | `LDP_Campaign` | 9 |
| SC-LDPCH-054 | SC-LDP-132 | REQ-LDPCH-005 | `LDP_Campaign` | 10 |
| SC-LDPCH-055 | SC-LDP-133 | REQ-LDPCH-005 | `LDP_Campaign` | 11 |
| SC-LDPCH-056 | SC-LDP-134 | REQ-LDPCH-005 | `LDP_Campaign` | 12 |
| SC-LDPCH-057 | SC-LDP-135 | REQ-LDPCH-005 | `LDP_Campaign` | 13 |
| SC-LDPCH-058 | SC-LDP-136 | REQ-LDPCH-005 | `LDP_Campaign` | 14 |
| SC-LDPCH-059 | SC-LDP-137 | REQ-LDPCH-005 | `LDP_Campaign` | 15 |
| SC-LDPCH-060 | SC-LDP-138 | REQ-LDPCH-005 | `LDP_Campaign` | 16 |
| SC-LDPCH-061 | SC-LDP-139 | REQ-LDPCH-005 | `LDP_Campaign` | 17 |
| SC-LDPCH-062 | SC-LDP-140 | REQ-LDPCH-005 | `LDP_Campaign` | 18 |
| SC-LDPCH-063 | SC-LDP-141 | REQ-LDPCH-005 | `LDP_Campaign` | 19 |
| SC-LDPCH-064 | SC-LDP-142 | REQ-LDPCH-005 | `LDP_Campaign` | 20 |
| SC-LDPCH-065 | SC-LDP-143 | REQ-LDPCH-005 | `LDP_Campaign` | 21 |
| SC-LDPCH-066 | SC-LDP-144 | REQ-LDPCH-005 | `LDP_Campaign` | 22 |
| SC-LDPCH-067 | SC-LDP-145 | REQ-LDPCH-005 | `LDP_Campaign` | 23 |
| SC-LDPCH-068 | SC-LDP-146 | REQ-LDPCH-005 | `LDP_Campaign` | 24 |
| SC-LDPCH-069 | SC-LDP-147 | REQ-LDPCH-005 | `LDP_Campaign` | 25 |
| SC-LDPCH-070 | SC-LDP-148 | REQ-LDPCH-005 | `LDP_Campaign` | 26 |
| SC-LDPCH-071 | SC-LDP-243 | REQ-LDPCH-005 | `LDP_Campaign` | 27 |
| SC-LDPCH-072 | SC-LDP-244 | REQ-LDPCH-005 | `LDP_Campaign` | 28 |
| SC-LDPCH-073 | SC-LDP-149 | REQ-LDPCH-006 | `LDP_Campaign` | 30 |
| SC-LDPCH-074 | SC-LDP-150 | REQ-LDPCH-006 | `LDP_Campaign` | 31 |
| SC-LDPCH-075 | SC-LDP-151 | REQ-LDPCH-006 | `LDP_Campaign` | 32 |
| SC-LDPCH-076 | SC-LDP-152 | REQ-LDPCH-006 | `LDP_Campaign` | 33 |
| SC-LDPCH-077 | SC-LDP-153 | REQ-LDPCH-006 | `LDP_Campaign` | 34 |
| SC-LDPCH-078 | SC-LDP-154 | REQ-LDPCH-006 | `LDP_Campaign` | 35 |
| SC-LDPCH-079 | SC-LDP-155 | REQ-LDPCH-006 | `LDP_Campaign` | 36 |
| SC-LDPCH-080 | SC-LDP-156 | REQ-LDPCH-006 | `LDP_Campaign` | 37 |
| SC-LDPCH-081 | SC-LDP-157 | REQ-LDPCH-006 | `LDP_Campaign` | 38 |
| SC-LDPCH-082 | SC-LDP-158 | REQ-LDPCH-006 | `LDP_Campaign` | 39 |
| SC-LDPCH-083 | SC-LDP-159 | REQ-LDPCH-006 | `LDP_Campaign` | 40 |
| SC-LDPCH-084 | SC-LDP-160 | REQ-LDPCH-006 | `LDP_Campaign` | 41 |
| SC-LDPCH-085 | SC-LDP-161 | REQ-LDPCH-006 | `LDP_Campaign` | 42 |
| SC-LDPCH-086 | SC-LDP-162 | REQ-LDPCH-006 | `LDP_Campaign` | 43 |
| SC-LDPCH-087 | SC-LDP-245 | REQ-LDPCH-006 | `LDP_Campaign` | 44 |
| SC-LDPCH-088 | SC-LDP-246 | REQ-LDPCH-006 | `LDP_Campaign` | 45 |
| SC-LDPCH-089 | SC-LDP-163 | REQ-LDPCH-007 | `LDP_Campaign` | 47 |
| SC-LDPCH-090 | SC-LDP-164 | REQ-LDPCH-007 | `LDP_Campaign` | 48 |
| SC-LDPCH-091 | SC-LDP-165 | REQ-LDPCH-007 | `LDP_Campaign` | 49 |
| SC-LDPCH-092 | SC-LDP-166 | REQ-LDPCH-007 | `LDP_Campaign` | 50 |
| SC-LDPCH-093 | SC-LDP-167 | REQ-LDPCH-007 | `LDP_Campaign` | 51 |
| SC-LDPCH-094 | SC-LDP-168 | REQ-LDPCH-007 | `LDP_Campaign` | 52 |
| SC-LDPCH-095 | SC-LDP-169 | REQ-LDPCH-007 | `LDP_Campaign` | 53 |
| SC-LDPCH-096 | SC-LDP-170 | REQ-LDPCH-007 | `LDP_Campaign` | 54 |
| SC-LDPCH-097 | SC-LDP-171 | REQ-LDPCH-007 | `LDP_Campaign` | 55 |
| SC-LDPCH-098 | SC-LDP-172 | REQ-LDPCH-007 | `LDP_Campaign` | 56 |
| SC-LDPCH-099 | SC-LDP-173 | REQ-LDPCH-008 | `LDP_Campaign` | 58 |
| SC-LDPCH-100 | SC-LDP-174 | REQ-LDPCH-008 | `LDP_Campaign` | 59 |
| SC-LDPCH-101 | SC-LDP-175 | REQ-LDPCH-008 | `LDP_Campaign` | 60 |
| SC-LDPCH-102 | SC-LDP-176 | REQ-LDPCH-008 | `LDP_Campaign` | 61 |
| SC-LDPCH-103 | SC-LDP-177 | REQ-LDPCH-008 | `LDP_Campaign` | 62 |
| SC-LDPCH-104 | SC-LDP-178 | REQ-LDPCH-008 | `LDP_Campaign` | 63 |
| SC-LDPCH-105 | SC-LDP-179 | REQ-LDPCH-008 | `LDP_Campaign` | 64 |
| SC-LDPCH-106 | SC-LDP-180 | REQ-LDPCH-008 | `LDP_Campaign` | 65 |
| SC-LDPCH-107 | SC-LDP-181 | REQ-LDPCH-008 | `LDP_Campaign` | 66 |
| SC-LDPCH-108 | SC-LDP-182 | REQ-LDPCH-008 | `LDP_Campaign` | 67 |
| SC-LDPCH-109 | SC-LDP-247 | REQ-LDPCH-008 | `LDP_Campaign` | 68 |
| SC-LDPCH-110 | SC-LDP-248 | REQ-LDPCH-008 | `LDP_Campaign` | 69 |
| SC-LDPCH-111 | SC-LDP-183 | REQ-LDPCH-009 | `LDP_Internet` | 9 |
| SC-LDPCH-112 | SC-LDP-184 | REQ-LDPCH-009 | `LDP_Internet` | 10 |
| SC-LDPCH-113 | SC-LDP-185 | REQ-LDPCH-009 | `LDP_Internet` | 11 |
| SC-LDPCH-114 | SC-LDP-186 | REQ-LDPCH-009 | `LDP_Internet` | 12 |
| SC-LDPCH-115 | SC-LDP-187 | REQ-LDPCH-009 | `LDP_Internet` | 13 |
| SC-LDPCH-116 | SC-LDP-188 | REQ-LDPCH-009 | `LDP_Internet` | 14 |
| SC-LDPCH-117 | SC-LDP-189 | REQ-LDPCH-009 | `LDP_Internet` | 15 |
| SC-LDPCH-118 | SC-LDP-190 | REQ-LDPCH-009 | `LDP_Internet` | 16 |
| SC-LDPCH-119 | SC-LDP-191 | REQ-LDPCH-009 | `LDP_Internet` | 17 |
| SC-LDPCH-120 | SC-LDP-192 | REQ-LDPCH-009 | `LDP_Internet` | 18 |
| SC-LDPCH-121 | SC-LDP-193 | REQ-LDPCH-009 | `LDP_Internet` | 19 |
| SC-LDPCH-122 | SC-LDP-194 | REQ-LDPCH-009 | `LDP_Internet` | 20 |
| SC-LDPCH-123 | SC-LDP-195 | REQ-LDPCH-009 | `LDP_Internet` | 21 |
| SC-LDPCH-124 | SC-LDP-196 | REQ-LDPCH-009 | `LDP_Internet` | 22 |
| SC-LDPCH-125 | SC-LDP-197 | REQ-LDPCH-009 | `LDP_Internet` | 23 |
| SC-LDPCH-126 | SC-LDP-198 | REQ-LDPCH-009 | `LDP_Internet` | 24 |
| SC-LDPCH-127 | SC-LDP-199 | REQ-LDPCH-009 | `LDP_Internet` | 25 |
| SC-LDPCH-128 | SC-LDP-200 | REQ-LDPCH-009 | `LDP_Internet` | 26 |
| SC-LDPCH-129 | SC-LDP-201 | REQ-LDPCH-009 | `LDP_Internet` | 27 |
| SC-LDPCH-130 | SC-LDP-202 | REQ-LDPCH-009 | `LDP_Internet` | 28 |
| SC-LDPCH-131 | SC-LDP-249 | REQ-LDPCH-009 | `LDP_Internet` | 29 |
| SC-LDPCH-132 | SC-LDP-250 | REQ-LDPCH-009 | `LDP_Internet` | 30 |
| SC-LDPCH-133 | SC-LDP-203 | REQ-LDPCH-010 | `LDP_Internet` | 32 |
| SC-LDPCH-134 | SC-LDP-204 | REQ-LDPCH-010 | `LDP_Internet` | 33 |
| SC-LDPCH-135 | SC-LDP-205 | REQ-LDPCH-010 | `LDP_Internet` | 34 |
| SC-LDPCH-136 | SC-LDP-206 | REQ-LDPCH-010 | `LDP_Internet` | 35 |
| SC-LDPCH-137 | SC-LDP-207 | REQ-LDPCH-010 | `LDP_Internet` | 36 |
| SC-LDPCH-138 | SC-LDP-208 | REQ-LDPCH-010 | `LDP_Internet` | 37 |
| SC-LDPCH-139 | SC-LDP-209 | REQ-LDPCH-010 | `LDP_Internet` | 38 |
| SC-LDPCH-140 | SC-LDP-210 | REQ-LDPCH-010 | `LDP_Internet` | 39 |
| SC-LDPCH-141 | SC-LDP-211 | REQ-LDPCH-010 | `LDP_Internet` | 40 |
| SC-LDPCH-142 | SC-LDP-212 | REQ-LDPCH-010 | `LDP_Internet` | 41 |
| SC-LDPCH-143 | SC-LDP-213 | REQ-LDPCH-010 | `LDP_Internet` | 42 |
| SC-LDPCH-144 | SC-LDP-214 | REQ-LDPCH-010 | `LDP_Internet` | 43 |
| SC-LDPCH-145 | SC-LDP-215 | REQ-LDPCH-010 | `LDP_Internet` | 44 |
| SC-LDPCH-146 | SC-LDP-216 | REQ-LDPCH-010 | `LDP_Internet` | 45 |
| SC-LDPCH-147 | SC-LDP-217 | REQ-LDPCH-010 | `LDP_Internet` | 46 |
| SC-LDPCH-148 | SC-LDP-218 | REQ-LDPCH-010 | `LDP_Internet` | 47 |
| SC-LDPCH-149 | SC-LDP-251 | REQ-LDPCH-010 | `LDP_Internet` | 48 |
| SC-LDPCH-150 | SC-LDP-252 | REQ-LDPCH-010 | `LDP_Internet` | 49 |
| SC-LDPCH-151 | SC-LDP-219 | REQ-LDPCH-011 | `LDP_Internet` | 51 |
| SC-LDPCH-152 | SC-LDP-220 | REQ-LDPCH-011 | `LDP_Internet` | 52 |
| SC-LDPCH-153 | SC-LDP-221 | REQ-LDPCH-011 | `LDP_Internet` | 53 |
| SC-LDPCH-154 | SC-LDP-222 | REQ-LDPCH-011 | `LDP_Internet` | 54 |
| SC-LDPCH-155 | SC-LDP-223 | REQ-LDPCH-011 | `LDP_Internet` | 55 |
| SC-LDPCH-156 | SC-LDP-224 | REQ-LDPCH-011 | `LDP_Internet` | 56 |
| SC-LDPCH-157 | SC-LDP-225 | REQ-LDPCH-011 | `LDP_Internet` | 57 |
| SC-LDPCH-158 | SC-LDP-226 | REQ-LDPCH-011 | `LDP_Internet` | 58 |
| SC-LDPCH-159 | SC-LDP-227 | REQ-LDPCH-011 | `LDP_Internet` | 59 |
| SC-LDPCH-160 | SC-LDP-228 | REQ-LDPCH-011 | `LDP_Internet` | 60 |
| SC-LDPCH-161 | SC-LDP-253 | REQ-LDPCH-011 | `LDP_Internet` | 61 |
| SC-LDPCH-162 | SC-LDP-254 | REQ-LDPCH-011 | `LDP_Internet` | 62 |
| SC-LDPCH-163 | SC-LDP-229 | REQ-LDPCH-012 | `LDP_Internet` | 64 |
| SC-LDPCH-164 | SC-LDP-230 | REQ-LDPCH-012 | `LDP_Internet` | 65 |
| SC-LDPCH-165 | SC-LDP-231 | REQ-LDPCH-012 | `LDP_Internet` | 66 |
| SC-LDPCH-166 | SC-LDP-232 | REQ-LDPCH-012 | `LDP_Internet` | 67 |
| SC-LDPCH-167 | SC-LDP-233 | REQ-LDPCH-012 | `LDP_Internet` | 68 |
| SC-LDPCH-168 | SC-LDP-234 | REQ-LDPCH-012 | `LDP_Internet` | 69 |
| SC-LDPCH-169 | SC-LDP-235 | REQ-LDPCH-012 | `LDP_Internet` | 70 |
| SC-LDPCH-170 | SC-LDP-236 | REQ-LDPCH-012 | `LDP_Internet` | 71 |
| SC-LDPCH-171 | SC-LDP-237 | REQ-LDPCH-012 | `LDP_Internet` | 72 |
| SC-LDPCH-172 | SC-LDP-238 | REQ-LDPCH-012 | `LDP_Internet` | 73 |
| SC-LDPCH-173 | SC-LDP-255 | REQ-LDPCH-012 | `LDP_Internet` | 74 |
| SC-LDPCH-174 | SC-LDP-256 | REQ-LDPCH-012 | `LDP_Internet` | 75 |
