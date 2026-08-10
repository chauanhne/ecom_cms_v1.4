# MEMORY — Analyze Requirements Output — v1.4 (module PHONGGIAODICH — Phòng giao dịch / Store Locator)

> Tạo bởi: skill analyze-requirements (DELTA mode — module MỚI, độc lập, không thuộc subsystem CMS admin v1.4 root, không thuộc INET-FULLFLOW)
> Cập nhật lần cuối: 2026-08-06 (3) — UPDATE mode (chat trực tiếp, không có doc mới): **"Xem chỉ đường" chốt lại phân biệt theo platform.** User xác nhận: "trên web thì mở tab mới chỉ đường, mobile thì mở app chỉ đường" — trước đó (2026-07-30 (7)) chỉ ghi CHUNG 1 rule "mở Google Maps tab mới" cho cả desktop lẫn mobile, nay tách rõ: **Desktop/Web → mở Google Maps ở TAB MỚI trình duyệt** (không đổi, đúng như đã chốt); **Mobile → mở APP chỉ đường** (native Maps app qua deep link, KHÔNG phải tab trình duyệt mới). REQ-PHONGGIAODICH-007 MODIFIED (lần 2); **SC-PHONGGIAODICH-013 MODIFIED** (Expected Result mobile đổi từ "tab mới" → "mở app"); **SC-PHONGGIAODICH-033 MODIFIED** (case "không lấy được vị trí" cũng cần phân biệt platform — nhánh mobile: vẫn mở app nhưng điểm xuất phát để trống, không còn "hành vi khớp đúng case desktop"). SC-PHONGGIAODICH-012 (desktop) không đổi. Xem §5.1 REQ-007, §7 C-4. ~~**Next:** `/generate-tc --regenerate --module PHONGGIAODICH` (chỉ 2 TC mobile bị ảnh hưởng: TC_09.36/TC_09.38 theo ID hiện tại) rồi `/review-tc --module PHONGGIAODICH --recheck`.~~ → **✅ ĐÃ XONG CẢ 3 BƯỚC (ghi chú bổ sung 2026-08-07 (2), khi fix W1 của `/health-check` run #9):** regenerate 2 TC mobile đã chạy **cùng ngày 2026-08-06** (xem §10 mốc "2026-08-06 (3)") + review-tc recheck đã chạy (§10 mốc "2026-08-06 (4)", 89→100/100) — note "Next" này **bị bỏ sót chưa xoá**, khiến `/health-check` run #7/#8/#9 3 lần liên tiếp báo "còn 1 regenerate treo" trong khi việc đã làm rồi. Việc **thật sự còn thiếu** là bước **SYNC fragment → TC-MASTER** (master vẫn đứng ở 53 TC bản cũ) — đã thực hiện 2026-08-07 (2): sheet `PHONGGIAODICH` trong `ISC_ecp_v1.4_TC_v2_R1.xlsx` nay **51 TC** khớp fragment 100%, tổng v1.4 588→586. Chi tiết: `03_test-cases/v1.4/CHANGELOG.md` mục 2026-08-07 (4) + `MASTER-MEMORY §6`. Trước đó: 2026-08-06 — UPDATE mode (`DOC-v1.4-13`, 3 ảnh UI thật user upload): **2 thay đổi spec.** (1) **Bỏ filter Phường/Xã** — chỉ còn 1 dropdown `Chọn Tỉnh/Thành phố`. **REQ-PHONGGIAODICH-002 → DEPRECATED**, kéo theo **SC-PHONGGIAODICH-003/004 → DEPRECATED**; REQ-PHONGGIAODICH-001 MODIFIED (bỏ khung "filter 2 cấp"); SC-PHONGGIAODICH-027 (Address container) + SC-PHONGGIAODICH-031 (default state block) MODIFIED (bỏ phần Phường/Xã). C-PHONGGIAODICH-3/10 (cascading Phường/Xã) → SUPERSEDED, không còn áp dụng. (2) **Trạng thái "Đã đóng cửa" bổ sung Thứ trong tuần** sau giờ mở cửa (vd `Mở cửa lúc 08:30 Thứ Hai`) — chỉ áp dụng nhánh "Đã đóng cửa", KHÔNG áp dụng "Đang mở" (ảnh không cho thấy thay đổi ở nhánh này). REQ-PHONGGIAODICH-005 MODIFIED; SC-PHONGGIAODICH-007 (ví dụ card) + SC-PHONGGIAODICH-010 (trạng thái đóng cửa) MODIFIED. **+C-PHONGGIAODICH-14 (mới, non-blocking)** — chưa xác nhận info-card/bottom-sheet (SC-012/013) có cùng format "+ Thứ" hay không, ảnh chỉ chứng minh ở list card. **33 SC cumulative → 27 active + 6 DEPRECATED** (từ 29 active + 4 DEPRECATED). Xem §3 (DOC-v1.4-13), §5, §5.1 REQ-001/002/005, §7 C-3/C-10/C-14. **Next:** `/generate-tc --regenerate --module PHONGGIAODICH` rồi `/review-tc --module PHONGGIAODICH --recheck`. Trước đó: 2026-07-30 (7) — UPDATE mode (chat trực tiếp, không có doc mới): **C-PHONGGIAODICH-4 → RESOLVED HOÀN TOÀN.** User xác nhận: "Mở GG map trên tab mới. và chỉ đường từ vị trí user đến PGD, nếu lấy được location user thì điền không thì vị trí hiện tại để rỗng" — "Xem chỉ đường" = mở **Google Maps tab mới (external)**, không phải bản đồ nhúng. Kèm business rule: lấy được geolocation user → tự điền điểm xuất phát; KHÔNG lấy được → để TRỐNG (không bịa giá trị mặc định). SC-PHONGGIAODICH-012/013 cập nhật Expected Result đúng theo rule "tab mới". **+SC-PHONGGIAODICH-033 (MỚI, P2)** — case geolocation không lấy được → verify điểm xuất phát để trống. RISK-PHONGGIAODICH-04 Medium→Low (Resolved). **18 REQ / 33 SC cumulative → 29 active + 4 DEPRECATED.** Xem §5.1 REQ-007, §7 C-4. Trước đó: 2026-07-30 (6) — **SELF-CORRECTION** (user chỉ ra overclaim, không có doc mới): SC-PHONGGIAODICH-012/013 (CTA "Xem chỉ đường") — lần cập nhật (2) trước đó khẳng định "vẽ chỉ đường trong bản đồ nhúng, KHÔNG mở app/tab Google Maps ngoài" nhưng **đây là suy diễn cá nhân, KHÔNG phải nguyên văn `DOC-v1.4-11`** — quote gốc chỉ ghi "mở chỉ đường ... trong map" (không xác định embedded vs external). Đã sửa lại: **C-PHONGGIAODICH-4 → Partially Resolved** ("Liên hệ tư vấn" `tel:` popup vẫn Resolved rõ ràng — quote không mơ hồ; "Xem chỉ đường" đích xác quay lại Open, non-blocking). RISK-PHONGGIAODICH-04 Low→Medium. Bài học: khi source quote chỉ nói "trong map" mà không nói rõ "map nhúng hiện tại" hay "app/tab khác", KHÔNG được tự chọn 1 cách hiểu rồi ghi là đã RESOLVED — phải giữ Open + non-blocking note. Xem §5.1 REQ-007, §7 C-4. Trước đó: 2026-07-30 (5) — UPDATE mode (chat trực tiếp, không có doc mới): (1) **"Kết quả hiển thị" → DEPRECATED HOÀN TOÀN** — user xác nhận "chỗ này không có nhé bỏ ra giúp t" → REQ-PHONGGIAODICH-016 thu hẹp scope (chỉ còn Address container), SC-PHONGGIAODICH-028 deprecated, C-PHONGGIAODICH-2 Resolved. (2) **+REQ-PHONGGIAODICH-018 + SC-PHONGGIAODICH-032 (MỚI)** — rule "mặc định load danh sách + map khu vực Hồ Chí Minh khi chưa chọn Tỉnh/Thành" (chat user, corroborate gián tiếp bởi ảnh Default có sẵn). +1 clarification non-blocking C-PHONGGIAODICH-13 (hardcoded HCM hay theo geolocation user — chưa rõ). (3) **Re-verify toàn bộ module theo yêu cầu "phân tích lại"** — đối chiếu lại các Screen/Block hiện có với yêu cầu mới "mỗi màn hình/popup cần case kiểm tra giao diện tổng thể": xác nhận SC-PHONGGIAODICH-030 (smoke check 3 block) đã đáp ứng đủ cho Screen duy nhất còn lại (Modal đã Deprecated) — không cần thêm SC mới cho mục này. **18 REQ / 32 SC cumulative → 28 active + 4 DEPRECATED.** Xem §4, §5, §5.1, §7. Trước đó: 2026-07-30 (4) — UPDATE mode (trả lời qua chat trực tiếp, KHÔNG có doc mới): **0 BLOCKER còn lại.** (1) **Modal "Địa chỉ hành chính cũ" → DEPRECATED** — user xác nhận "không" tồn tại → REQ-PHONGGIAODICH-010 + SC-PHONGGIAODICH-018/019/020 deprecated (C-PHONGGIAODICH-5/11 Resolved). (2) **Match rule tìm kiếm → RESOLVED** — hỗ trợ không dấu + không phân biệt hoa/thường; không khớp = empty state, không message riêng (C-6/7 Resolved) → SC-002/006 cập nhật. (3) **Icon giỏ hàng mobile → RESOLVED** — "không có, ui bị dư" = KHÔNG thuộc scope, là UI leftover (C-9a Resolved) → SC-024 cập nhật. (4) **Address container → RESOLVED** — hiện khi chọn Tỉnh/Thành, lọc thêm khi chọn Phường/Xã (C-9b Resolved) → SC-027 cập nhật. (5) **C-PHONGGIAODICH-2 ("Kết quả hiển thị") vẫn OPEN** — user trả lời nhầm sang câu hỏi khác, đã tự nhận "chưa hiểu rõ", cần hỏi lại rõ hơn. 31 SC → **28 active + 3 DEPRECATED** (cumulative giữ 31). Xem §4, §5, §5.1, §7. Trước đó: 2026-07-30 (3) — UPDATE mode: bổ sung `DOC-v1.4-12` (8 ảnh UI thật, gồm 3 comment review Figma của dev/BA `Hồ Minh Tuấn`/`Sơn Lương`) — RESOLVE C-PHONGGIAODICH-10 (rule chính xác: dropdown Phường/Xã hiển thị **empty list** khi chưa chọn Tỉnh/Thành, không phải disable) + bonus corroborate REQ-005 (giờ hoạt động tính theo thời gian truy cập user)/REQ-008 (auto-focus map khi click list). **⚠️ Sửa lại kết luận trước đó của C-PHONGGIAODICH-1 (breadcrumb):** bằng chứng ảnh thật cho thấy đa số (5/6 frame: Desktop Default/valid/Typing&focus + Mobile Default/valid) hiển thị breadcrumb ngắn `🏠 > Phòng giao dịch`, CHỈ 1 frame lẻ (Mobile Typing&focus) hiển thị `🏠 > Thanh toán & hỗ trợ > Phòng giao dịch` — kết luận trước đó (ưu tiên biến thể "Thanh toán & hỗ trợ" dựa trên text URD mô tả đường dẫn MENU điều hướng) là suy luận sai lầm (nhầm "đường dẫn menu để tới trang" với "text breadcrumb hiển thị trên trang" — 2 khái niệm khác nhau). **Đảo ngược lại: breadcrumb đúng nhiều khả năng là `🏠 > Phòng giao dịch`** (theo đa số bằng chứng thật), frame lẻ khả năng là lỗi mock/copy nhầm dữ liệu — vẫn cần QC xác nhận cuối cùng. C-PHONGGIAODICH-12 (domain `beta.fpt.vn`) — user xác nhận qua chat 2026-07-30: "có nhiều site phục vụ nhiều mục đích", bình thường, không phải lỗi → RESOLVED. Xem §3, §5.1, §7. Trước đó: 2026-07-30 (2) — UPDATE mode: bổ sung `DOC-v1.4-11` (URD chính thức từ BA, `URD_Phonggiaodich_30072026.docx`) — resolve 2/2 BLOCKER cũ (C-PHONGGIAODICH-3, riêng phần filter logic) + C-PHONGGIAODICH-1/4, xác nhận môi trường thật (`beta.fpt.vn`), phát hiện 2 clarification mới (C-PHONGGIAODICH-10/11). Trước đó: 2026-07-30 — merge chính thức vào pipeline ecp (xem "Ghi chú nguồn gốc / Provenance" bên dưới)
> Parent version: — (module mới, chưa từng có REQ/SC/TC chính thức trong project ecp)
> ⚠️ Đặt trong sub-folder `02_analyze-requirements/v1.4/phonggiaodich/` để KHÔNG ghi đè CMS (v1.4 root) / INET-FULLFLOW (`v1.4/internet-fullflow/`).

## 0. Ghi chú nguồn gốc / Provenance (đọc trước khi dùng)

Nội dung REQ/SC/Clarification/Risk trong 5 file của sub-folder này **ban đầu được soạn bởi 1 QC khác**, làm việc độc lập bên ngoài project ecp (dùng project context giả định "CMS-qc7-test", môi trường giả `stg.cms-qc7-test.example.com`) — bản gốc từng để lại tại `00_input/v1.4/Phonggiaodich/02_analyze-requirements CA/` (đã xóa 2026-07-30 sau khi merge xong, không còn cần thiết). Vẫn còn giữ doc nguồn `00_input/v1.4/Phonggiaodich/DOC-v1.0-01-figma-phong-giao-dich.md` (= `DOC-v1.4-10`) và 1 file TC nháp `00_input/v1.4/Phonggiaodich/TC-STORELOC-v1.0 CA.xlsx` (tham khảo/seed).

Phiên làm việc này đã:
1. Đọc toàn văn doc nguồn (Figma transcription, 9 frame/state) + toàn bộ 5 file phân tích gốc của QC kia.
2. **Đối chiếu ngẫu nhiên nhiều Source Quote trực tiếp với doc gốc** — khớp chính xác 100% (verbatim), không phát hiện sai lệch/bịa đặt.
3. Re-derive lại theo đúng convention + versioning + DOC ID của project **ecp** (không dùng nguyên xi ID/môi trường giả của QC kia): DOC ID đổi từ `DOC-v1.0-01` (ID nội bộ của họ) → **`DOC-v1.4-10`** (ID thật, tiếp nối `DOC-v1.4-01..09` đã đăng ký trong `v1.4/MEMORY.md` + `v1.4/internet-fullflow/MEMORY.md`); Project Overview đổi từ "CMS-qc7-test" → **ecp**; Môi trường đổi từ URL giả → **STG thật của ecp** (`https://staging.tongdaiwifi.vn/`, cùng domain đã dùng cho COMMON/CO/CAM/VOU — path cụ thể của trang "Phòng giao dịch" **chưa xác nhận**, xem RISK-PHONGGIAODICH-11).
4. **Nội dung nghiệp vụ (REQ/SC/Given-When-Then/Clarification/Risk) được GIỮ NGUYÊN** vì đã verify khớp doc gốc — không viết lại từ đầu để tránh rủi ro dịch sai/rút gọn sai ý so với bản đã được soạn kỹ (31 SC, 9 clarification, đã qua 2 vòng rà soát coverage theo block UI của tác giả gốc).
5. **KHÔNG mang theo TC Generation Log của họ** (89/100 → 100/100 → 36 TC) vì đó là kết quả chạy `/generate-tc`+`/review-tc` trong project GIẢ ĐỊNH khác — project ecp **CHƯA chạy `/generate-tc` cho module này**. File `TC-STORELOC-v1.0 CA.xlsx` của họ **CHỈ mang tính tham khảo/seed** cho lần `/generate-tc --version v1.4 --module PHONGGIAODICH` chính thức sắp tới, KHÔNG phải TC-MASTER hợp lệ của ecp.
6. **Không tự động tin tưởng mù quáng** — mọi Source Location bên dưới đã đổi `DOC-v1.0-01` → `DOC-v1.4-10`; các mốc ngày phân tích gốc (2026-07-21, 2026-07-22) được giữ nguyên trong Analyst Note vì mô tả đúng lịch sử soạn thảo thật (dù ở ngoài project ecp) — ngày merge chính thức vào ecp = **2026-07-30**.

## 1. Version Context
- **Version:** v1.4 — module **PHONGGIAODICH** (KHÔNG thuộc subsystem admin CMS ở v1.4 root, KHÔNG thuộc INET-FULLFLOW — đây là 1 trang khách hàng độc lập, tương tự cách phát hiện PTTT/PKG-content/Extra/Product Detail Page trước đây, nhưng module này được phân tích chính thức đầy đủ qua analyze-requirements ngay từ đầu thay vì chỉ free-test)
- **Parent:** — (module hoàn toàn mới, 0 REQ/SC/TC nào tồn tại trước đây trong ecp cho trang "Phòng giao dịch")
- **Delta type:** Minor (bổ sung 1 module mới vào version v1.4 hiện tại — không sửa đổi REQ/SC nào đã có của CMS/INET-FULLFLOW/v1.0/v1.3)
- **Input folder:** `00_input/v1.4/Phonggiaodich/`
- **Shared docs applied:** Không
- **Analysis mode:** DELTA (thêm module mới vào version đang active, theo đúng pattern đã dùng cho PROMO/VOU/CO/CAM/PKG ở v1.3 và INET-FULLFLOW ở v1.4)

## 2. Project Overview
- **Dự án:** ecp — trang "Phòng giao dịch" (Store Locator) trên website khách hàng tongdaiwifi.com (FPT Telecom).
- **Mô tả:** Trang cho phép khách hàng tìm kiếm/xem danh sách phòng giao dịch-cửa hàng FPT Telecom theo Tỉnh/Thành phố và Phường/Xã, xem vị trí trên Google Map, xem chi tiết 1 cửa hàng (địa chỉ/SĐT/giờ mở-đóng cửa), thực hiện "Xem chỉ đường"/"Liên hệ tư vấn". Có 1 modal phụ "Địa chỉ hành chính cũ" xác nhận lại vị trí lắp đặt theo đơn vị hành chính mới (liên quan đợt sáp nhập tỉnh/thành VN 2025-2026). Layout 2 breakpoint: Desktop (1920px, 2 cột) và Mobile (375px, xếp dọc).
- **Môi trường:** STG — `https://staging.tongdaiwifi.vn/` (cùng site khách hàng đã dùng cho COMMON/UF/INET/AP/CAM v1.0 + CO/VOU v1.3). **Path cụ thể của trang "Phòng giao dịch" trên STG chưa được xác nhận/vibe-test** — cần verify trước generate-tc/vibe-test (xem RISK-PHONGGIAODICH-11).
- **✅ Update 2026-07-30 (2, DOC-v1.4-11 — URD chính thức BA):** đường dẫn truy cập thật đã xác nhận bằng văn bản: "Bước 1: Truy cập vào website `beta.fpt.vn`. Bước 2: Chọn Phòng giao dịch tại menu **Liên hệ hỗ trợ** ở mục **Thanh toán & Hỗ trợ**." — **Lưu ý: domain `beta.fpt.vn` khác hẳn `staging.tongdaiwifi.vn`** đã dùng cho mọi module khác (COMMON/UF/INET/AP/CAM/CO/VOU/PROMO...). Chưa rõ đây là 1 site riêng (multi-brand FPT Telecom) hay alias/proxy của cùng hệ thống — **cần QC xác nhận `beta.fpt.vn` có phải môi trường STG hợp lệ để test hay không** trước khi vibe-test (xem RISK-PHONGGIAODICH-11 cập nhật + C-PHONGGIAODICH-12 non-blocking).

## 3. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-10 | `00_input/v1.4/Phonggiaodich/DOC-v1.0-01-figma-phong-giao-dich.md` (transcription từ Figma; tên file giữ nguyên ID nội bộ cũ của tác giả gốc, KHÔNG phải DOC ID thật của ecp) | Figma design (UI) — 9 frame/state (Default/Typing&focus/valid × Desktop/Mobile + 2 modal) | 2026-07-21 (soạn gốc), 2026-07-30 (merge vào ecp) | Analyzed | PHONGGIAODICH |
| DOC-v1.4-11 | `00_input/v1.4/Phonggiaodich/URD_Phonggiaodich_30072026.docx` | URD chính thức từ BA (Description/Actor/Trigger/Pre-Post-condition/Workflow/Business rule/Wireframe field table, 3 ảnh screenshot thật đính kèm) | 2026-07-30 | Analyzed | PHONGGIAODICH |
| DOC-v1.4-12 | `00_input/v1.4/Phonggiaodich/UI/` (8 ảnh: 3 cặp Desktop/Mobile theo state Default/Typing&focus/valid re-export từ Figma gốc + 3 screenshot Figma có comment review thật của dev/BA `Hồ Minh Tuấn`/`Sơn Lương` (Jun 22-23 2026) + 1 ảnh info-card crop) | Figma export + design review comments (annotation trực tiếp trên canvas, không phải mô tả lại) | 2026-07-30 | Analyzed | PHONGGIAODICH |
| DOC-v1.4-13 | `00_input/v1.4/Phonggiaodich/UI/UI_0608.png`, `UI_0608_2.png`, `UI_0608_3.png` (3 ảnh screenshot UI thật, Desktop+Mobile, state Default + Typing&focus + valid) | Screenshot UI thật (không phải Figma mock) | 2026-08-06 | Analyzed | PHONGGIAODICH |

**Nguồn Figma gốc:** `https://www.figma.com/design/w8fUj5Kn7h1iZaB0LSPZQE/tongdaiwifi.com?node-id=21674-69647` (canvas `21674:69647`, section `21674:70392` — 9 frame/state). Accessed 2026-07-21 (bởi tác giả gốc).

**DOC-v1.4-11 — vai trò:** URD chính thức đầu tiên do BA soạn cho module này (khác `DOC-v1.4-10` vốn chỉ là transcription Figma do 1 QC khác tự làm) — dùng làm nguồn resolve các clarification mở của `DOC-v1.4-10`. 3 ảnh đính kèm (`image1.png` full desktop screenshot thật của trang + `image2.png`/`image3.png` crop info-card) đối chiếu khớp 100% với mô tả REQ-004/REQ-007 hiện có — không phát hiện sai lệch.

**DOC-v1.4-13 — vai trò:** User upload trực tiếp (2026-08-06) kèm theo 2 yêu cầu thay đổi bằng lời, dùng ảnh làm bằng chứng UI xác nhận. 2 phát hiện chính đối chiếu trực tiếp với ảnh:
1. `UI_0608.png`/`UI_0608_2.png`/`UI_0608_3.png` (cả 3 ảnh, cả Desktop lẫn Mobile) chỉ còn **1 dropdown** `Chọn Tỉnh/ Thành phố` trong khối "Tìm kiếm cửa hàng" — **không còn dropdown `Chọn Phường/Xã`** (khác hẳn `DOC-v1.4-10`/`-11`/`-12` trước đó, vốn có 2 dropdown cascading). `UI_0608_2.png` cho thấy dropdown 1 vẫn giữ cơ chế autocomplete y hệt cũ (ô `Nhập thông tin` + gợi ý `Hồ Chí Minh`/`Hà Nội`/`Đà Nẵng`/`Lào Cai`/`Sơn La`).
2. `UI_0608.png` — card cửa hàng `FPT Telecom Quận 1` ở trạng thái đỏ hiển thị `Đã đóng cửa • Mở cửa lúc 08:30 Thứ Hai` — bổ sung tên Thứ trong tuần ngay sau giờ, khác format cũ (`DOC-v1.4-10` chỉ có `Mở cửa lúc 08:30`, không có Thứ). Card `Đang mở` trong cùng ảnh (`FPT Telecom Quận 7`/`Quận 12`) vẫn giữ format cũ `Đóng cửa lúc 22:00`, không có Thứ — thay đổi chỉ quan sát được ở nhánh "Đã đóng cửa".

> **req_notation:** none (doc không đánh số FR/VR/AC — định vị theo `§section · bullet/frame`).

## 4. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| PHONGGIAODICH | DOC-v1.4-10 + DOC-v1.4-11 + DOC-v1.4-12 + DOC-v1.4-13 | 18 | 33 | 33 | 0 | 0 | 6 | 11 | 10 | 6 | Low |

## 5. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-PHONGGIAODICH-001 | Chọn Tỉnh/Thành phố từ gợi ý | PHONGGIAODICH | DOC-v1.4-10 | P1 | Functional | NEW | ✅ TC regenerated (2026-08-06 — +1 TC reassigned từ cluster SC-003 deprecated) | ⏳ | — |
| SC-PHONGGIAODICH-002 | Nhập từ khóa không khớp gợi ý nào | PHONGGIAODICH | DOC-v1.4-10 | P2 | Validation | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-003 | ❌ DEPRECATED (2026-08-06, dropdown Phường/Xã đã bị bỏ khỏi UI) — Chọn Phường/Xã sau khi đã chọn Tỉnh/Thành | PHONGGIAODICH | DOC-v1.4-10 | P1 | Functional | DEPRECATED | ❌ TC removed (2026-08-06 regenerate) | N/A | — |
| SC-PHONGGIAODICH-004 | ❌ DEPRECATED (2026-08-06, dropdown Phường/Xã đã bị bỏ khỏi UI) — Chọn Phường/Xã khi chưa chọn Tỉnh/Thành | PHONGGIAODICH | DOC-v1.4-10 | P2 | Validation | DEPRECATED | ❌ TC removed (2026-08-06 regenerate) | N/A | — |
| SC-PHONGGIAODICH-005 | Mở dropdown Tỉnh/Thành hiện ô tìm + gợi ý mặc định | PHONGGIAODICH | DOC-v1.4-10 | P1 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-006 | Gõ từ khóa lọc danh sách gợi ý | PHONGGIAODICH | DOC-v1.4-10 | P2 | Functional | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-007 | Danh sách cửa hàng hiển thị đủ thông tin — **MODIFIED 2026-08-06: ví dụ trạng thái đóng cửa cập nhật thêm Thứ** | PHONGGIAODICH | DOC-v1.4-10 + DOC-v1.4-13 | P1 | Functional | NEW | ✅ TC regenerated (2026-08-06) | ⏳ | — |
| SC-PHONGGIAODICH-008 | Scrollbar khi danh sách dài hơn vùng hiển thị | PHONGGIAODICH | DOC-v1.4-10 | P3 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-009 | Hiển thị trạng thái "Đang mở" (xanh) | PHONGGIAODICH | DOC-v1.4-10 | P1 | Functional | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-010 | Hiển thị trạng thái "Đã đóng cửa" (đỏ) — **MODIFIED 2026-08-06: bổ sung Thứ trong tuần sau giờ mở cửa** | PHONGGIAODICH | DOC-v1.4-10 + DOC-v1.4-13 | P1 | Functional | NEW | ✅ TC regenerated (2026-08-06, gồm cả 2 TC BVA giờ mở/đóng cửa liên quan) | ⏳ | — |
| SC-PHONGGIAODICH-011 | Bản đồ hiển thị đủ pin theo danh sách | PHONGGIAODICH | DOC-v1.4-10 | P1 | Functional | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-012 | Desktop: info-card nổi trên map khi chọn cửa hàng | PHONGGIAODICH | DOC-v1.4-10 | P1 | Functional | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-013 | Mobile: bottom-sheet chi tiết khi chọn pin — **MODIFIED 2026-08-06 (3): "Xem chỉ đường" mobile mở APP thay vì tab mới** | PHONGGIAODICH | DOC-v1.4-10 | P1 | Functional | NEW | ✅ TC regenerated (2026-08-06) | ⏳ | — |
| SC-PHONGGIAODICH-014 | Đóng info-card/bottom-sheet bằng nút ✕ | PHONGGIAODICH | DOC-v1.4-10 | P2 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-015 | Đồng bộ selection giữa danh sách và pin map | PHONGGIAODICH | DOC-v1.4-10 | P1 | Functional | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-016 | Desktop: layout 2 cột (list trái/map phải) | PHONGGIAODICH | DOC-v1.4-10 | P2 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-017 | Mobile: layout xếp dọc (list trên/map dưới) | PHONGGIAODICH | DOC-v1.4-10 | P2 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-018 | ❌ DEPRECATED (2026-07-30, modal không còn scope) — Modal "Địa chỉ hành chính cũ" hiển thị đủ 3 dropdown + nút | PHONGGIAODICH | DOC-v1.4-10 | P1 | Functional | DEPRECATED | ❌ TC removed (2026-07-30 regenerate) | N/A | — |
| SC-PHONGGIAODICH-019 | ❌ DEPRECATED (2026-07-30, modal không còn scope) — Bấm "Xác nhận" khi chưa chọn đủ 3 cấp | PHONGGIAODICH | DOC-v1.4-10 | P1 | Validation | DEPRECATED | ❌ TC removed (2026-07-30 regenerate) | N/A | — |
| SC-PHONGGIAODICH-020 | ❌ DEPRECATED (2026-07-30, modal không còn scope) — Đóng modal địa chỉ cũ bằng nút ✕ chưa xác nhận | PHONGGIAODICH | DOC-v1.4-10 | P2 | Business Rule | DEPRECATED | ❌ TC removed (2026-07-30 regenerate) | N/A | — |
| SC-PHONGGIAODICH-021 | Breadcrumb hiển thị đúng đường dẫn trang | PHONGGIAODICH | DOC-v1.4-10 | P3 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-022 | Khối USP 4 badges hiển thị đúng nội dung | PHONGGIAODICH | DOC-v1.4-10 | P3 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-023 | Header/Nav desktop hiển thị đủ trên trang | PHONGGIAODICH | DOC-v1.4-10 | P2 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-024 | Header/Nav mobile hiển thị đủ (hamburger/cart/search/vị trí) | PHONGGIAODICH | DOC-v1.4-10 | P2 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-025 | Footer desktop hiển thị đủ nội dung | PHONGGIAODICH | DOC-v1.4-10 | P3 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-026 | Footer mobile — accordion mở/đóng | PHONGGIAODICH | DOC-v1.4-10 | P3 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-027 | Address container ẩn mặc định trong khối tìm kiếm — **MODIFIED 2026-08-06: bỏ bước "chọn thêm Phường/Xã" (dropdown không còn tồn tại)** | PHONGGIAODICH | DOC-v1.4-10 + DOC-v1.4-13 | P3 | UI | NEW | ✅ TC regenerated (2026-08-06) | ⏳ | — |
| SC-PHONGGIAODICH-028 | ❌ DEPRECATED (2026-07-30, UI không tồn tại) — "Kết quả hiển thị" ẩn mặc định + nội dung khi có filter | PHONGGIAODICH | DOC-v1.4-10 | P2 | UI | DEPRECATED | ❌ TC removed (2026-07-30 regenerate) | N/A | — |
| SC-PHONGGIAODICH-029 | Toggle Map/Satellite trên bản đồ | PHONGGIAODICH | DOC-v1.4-10 | P2 | Functional | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-030 | Trang hiển thị đủ 3 block chính khi load (smoke check) | PHONGGIAODICH | DOC-v1.4-10 | P1 | UI | NEW | ✅ TC regenerated (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-031 | Giao diện mặc định block "Tìm kiếm cửa hàng" — **MODIFIED 2026-08-06: chỉ còn 1 dropdown placeholder (Phường/Xã đã bị bỏ)** | PHONGGIAODICH | DOC-v1.4-10 + DOC-v1.4-13 | P2 | UI | NEW | ✅ TC regenerated (2026-08-06) | ⏳ | — |
| SC-PHONGGIAODICH-032 | Mặc định load danh sách + map theo khu vực Hồ Chí Minh khi chưa chọn Tỉnh/Thành | PHONGGIAODICH | DOC-v1.4-10 + chat user | P1 | Business Rule | NEW | ✅ TC created (2026-07-30, comprehensive mode) | ⏳ | — |
| SC-PHONGGIAODICH-033 | "Xem chỉ đường" khi không lấy được vị trí user (geolocation denied/unavailable) — **MODIFIED 2026-08-06 (3): nhánh mobile mở APP (không phải tab mới), điểm xuất phát vẫn để trống** | PHONGGIAODICH | chat user | P2 | Validation | NEW | ✅ TC regenerated (2026-08-06) | ⏳ | — |

### 5.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

> Toàn bộ Source Quote/Analyst Note dưới đây được kiểm chứng khớp verbatim với `DOC-v1.4-10` (đối chiếu trực tiếp bởi phiên merge 2026-07-30). Source Location đã đổi prefix từ `DOC-v1.0-01` (ID nội bộ tác giả gốc) → `DOC-v1.4-10` (ID thật của ecp); nội dung §section/quote giữ nguyên.

#### REQ-PHONGGIAODICH-001 — Tìm kiếm cửa hàng theo Tỉnh/Thành phố — ⚠️ MODIFIED 2026-08-06
**Source Quote:**
> "Dropdown 1 (placeholder): `Chọn Tỉnh/ Thành phố`"

**Source Location:** `DOC-v1.4-10 §3.2 "Khối tìm kiếm (trái)" · bullet 2 · (frame 21674:70393)`

**Analyst Note:** Dropdown chọn Tỉnh/Thành phố là bộ lọc chính của trang tìm kiếm cửa hàng.

**✅ Source Quote bổ sung (DOC-v1.4-13, 2026-08-06 — MODIFIED, bỏ filter 2 cấp):**
> Cả 3 ảnh (`UI_0608.png`/`UI_0608_2.png`/`UI_0608_3.png`, Desktop+Mobile) chỉ hiển thị 1 dropdown duy nhất `Chọn Tỉnh/ Thành phố` trong khối "Tìm kiếm cửa hàng" — không còn dropdown Phường/Xã nào trên UI.

**Source Location:** `DOC-v1.4-13 · cả 3 ảnh · khối "Tìm kiếm cửa hàng"`

**Analyst Note (MODIFIED):** Filter thu hẹp về **1 cấp duy nhất** (chỉ Tỉnh/Thành phố) — bỏ hẳn cơ chế cascading 2 cấp đã xác nhận trước đó (`DOC-v1.4-11`/`-12`). Dropdown vẫn giữ cơ chế autocomplete y hệt cũ (không đổi REQ-PHONGGIAODICH-003). → SC-PHONGGIAODICH-001 (chọn Tỉnh/Thành) không đổi nội dung; SC-PHONGGIAODICH-031 (default state) cập nhật còn 1 dropdown. Xem REQ-PHONGGIAODICH-002 (DEPRECATED).

#### REQ-PHONGGIAODICH-002 — ❌ DEPRECATED (2026-08-06) — Tìm kiếm cửa hàng theo Phường/Xã
**Source Quote:**
> "Dropdown 2 (placeholder): `Chọn phường/ Xã`"

**Source Location:** `DOC-v1.4-10 §3.2 "Khối tìm kiếm (trái)" · bullet 3 · (frame 21674:70393)`

**Analyst Note:** Dropdown lọc theo Phường/Xã, thường phụ thuộc (cascading) vào Tỉnh/Thành đã chọn ở dropdown 1. Liên quan C-PHONGGIAODICH-3 (BLOCKER — Figma không thể hiện rõ quan hệ cascading + filter thực tế).

**❌ DEPRECATED — Source Quote (DOC-v1.4-13, 2026-08-06):**
> 3 ảnh UI thật (`UI_0608.png`/`UI_0608_2.png`/`UI_0608_3.png`) đều chỉ có 1 dropdown Tỉnh/Thành phố, không còn dropdown Phường/Xã ở bất kỳ state nào (Default/Typing&focus/valid, cả Desktop lẫn Mobile).

**Source Location:** `DOC-v1.4-13 · cả 3 ảnh`

**Analyst Note (DEPRECATED HOÀN TOÀN):** Spec mới bỏ hẳn dropdown Phường/Xã khỏi UI — **REQ-PHONGGIAODICH-002 → DEPRECATED**, kéo theo **SC-PHONGGIAODICH-003/004 → DEPRECATED**. Toàn bộ nội dung resolve trước đó của C-PHONGGIAODICH-3 (filter 2 cấp)/C-PHONGGIAODICH-10 (mâu thuẫn "Bắt buộc=Y") → **SUPERSEDED**, không còn áp dụng (giữ lại làm lịch sử, xem §7).

**✅ Source Quote bổ sung (DOC-v1.4-11, 2026-07-30 — RESOLVE C-PHONGGIAODICH-3):**
> "3 | Bản đồ | Y | Map | Hiển thị các phòng giao dịch tương ứng với khu vực đã chọn theo 2 cấp: Chỉ chọn Tỉnh/Thành phố: hiển thị tất cả phòng giao dịch trong khu vực tỉnh/thành phố đã chọn. Chọn Tỉnh/Thành phố và Phường/Xã, hiển thị tất cả phòng giao dịch trong khu vực phường/xã đã chọn." · "2 | Chọn Phường/Xã | Y | Selection box | Chọn Phường/Xã **tương ứng với Tỉnh/Thành phố đã chọn** để xem phòng giao dịch"

**Source Location:** `DOC-v1.4-11 §Wireframe screen description · bảng field, dòng "Bản đồ" + dòng "Chọn Phường/Xã"`

**Analyst Note (RESOLVED):** BA xác nhận rõ ràng cơ chế filter 2 cấp: (1) chỉ chọn Tỉnh/Thành → danh sách/pin = toàn bộ cửa hàng trong tỉnh/thành đó; (2) chọn thêm Phường/Xã → thu hẹp còn đúng phường/xã đó. Cụm "tương ứng với Tỉnh/Thành phố đã chọn" xác nhận option-list của dropdown Phường/Xã phụ thuộc (cascading) vào giá trị đã chọn ở dropdown Tỉnh/Thành — đủ căn cứ unblock SC-PHONGGIAODICH-003/004. **C-PHONGGIAODICH-3 → RESOLVED** (đủ rõ cho filter logic + cascading option-list; phần chi tiết UI implementation — disable hẳn hay chỉ empty option-list khi chưa chọn Tỉnh/Thành, và phân trang/lazy-load — vẫn cần verify khi vibe-test, downgrade thành non-blocking). **Lưu ý mới (C-PHONGGIAODICH-10, non-blocking):** bảng field đánh dấu CẢ 2 dropdown "Bắt buộc? = Y", nhưng BR lại mô tả rõ path "chỉ chọn Tỉnh/Thành" là hợp lệ/đầy đủ (không cần chọn Phường/Xã) — mâu thuẫn giữa cột "Bắt buộc" và mô tả BR, cần QC/BA xác nhận "Bắt buộc" nghĩa là "có mặt trong form" hay "phải chọn trước khi tra cứu" trước khi viết TC validation chặt cho SC-PHONGGIAODICH-004.

**✅ Source Quote bổ sung (DOC-v1.4-12, 2026-07-30 — RESOLVE C-PHONGGIAODICH-10 + phần residual UI của C-PHONGGIAODICH-3):**
> "Filter danh sách cửa hàng theo địa chỉ mặc định: - Chọn tỉnh/thành phố → hiển thị các PDG trong địa phận đã chọn - Chọn tỉnh/thành phố, phường/xã → hiển thị các PDG trong địa phận phường/xã đã chọn. Trong TH chưa chọn tỉnh/thành phố, dropdown phường/xã hiển thị empty list" (comment review, dev/BA **Sơn Lương**, Figma, Tue Jun 23 2026)

**Source Location:** `DOC-v1.4-12 · ảnh "Screenshot From 2026-07-30 14-36-15.png" · sticky note gắn tại 2 dropdown, frame "Phòng giao dịch_Default"`

**Analyst Note (RESOLVED HOÀN TOÀN):** Xác nhận chính xác hành vi UI: dropdown Phường/Xã khi CHƯA chọn Tỉnh/Thành sẽ hiển thị **danh sách rỗng (empty list)** — không phải disable/khóa dropdown. Điều này vừa đóng phần residual UI của C-PHONGGIAODICH-3 (không cần verify riêng khi vibe-test nữa) vừa gián tiếp trả lời C-PHONGGIAODICH-10: "Bắt buộc" trong bảng field DOC-v1.4-11 hợp lý nhất nên hiểu là "trường bắt buộc phải chọn để lọc theo cấp đó" chứ không chặn cứng luồng chỉ-chọn-Tỉnh/Thành — khớp đúng BR đã xác nhận. **SC-PHONGGIAODICH-004 cập nhật Expected Result chính xác: dropdown 2 hiển thị empty list.**

#### REQ-PHONGGIAODICH-003 — Ô nhập liệu autocomplete cho dropdown Tỉnh/Thành phố
**Source Quote:**
> "Khi user click vào Dropdown 1 (`Chọn Tỉnh/ Thành phố`), dropdown mở ra 1 ô input tìm kiếm con: Placeholder: `Nhập thông tin`; Danh sách gợi ý bên dưới (autocomplete), quan sát được các giá trị mẫu: `Hồ Chí Minh`, `Hà Nội`, `Đà Nẵng`, `Lào Cai`, `Sơn La`"

**Source Location:** `DOC-v1.4-10 §4 "State: Typing & focus" · bullet 1 · (frame 21674:70658 / 21674:71008)`

**Analyst Note:** Dropdown 1 có cơ chế search-as-you-type (autocomplete) chứ không phải static select list. Danh sách mẫu 5 tỉnh/thành quan sát trong Figma — số lượng thật phụ thuộc master data hệ thống (test-data-catalog §Ghi chú chung).

**✅ RESOLVED qua chat (user, 2026-07-30 — RESOLVE C-PHONGGIAODICH-6/7):**
> "Có hỗ trợ ko dấu, ko phân biệt hoa thường -> ko thấy thì ko có data thôi"

**Analyst Note:** Match rule chốt: tìm kiếm **không phân biệt dấu** (vd gõ "Ha Noi" vẫn khớp "Hà Nội") và **không phân biệt hoa/thường**. Khi không có kết quả khớp → danh sách gợi ý đơn giản **không có data** (empty state), KHÔNG có message lỗi/thông báo riêng nào. **C-PHONGGIAODICH-6 → RESOLVED** (node phụ ở Typing & focus không phải message riêng, chỉ là input control bình thường). **C-PHONGGIAODICH-7 → RESOLVED.** SC-PHONGGIAODICH-002/006 cập nhật Expected Result.

#### REQ-PHONGGIAODICH-004 — Hiển thị danh sách cửa hàng (card thông tin)
**Source Quote:**
> "Danh sách cửa hàng ... mỗi item hiển thị: Tên cửa hàng, vd: `FPT Telecom Quận 1`; Địa chỉ (icon pin), vd: `124 Sương Nguyệt Ánh, Phường Bến Thành, TP. Hồ Chí Minh`; SĐT (icon phone): `1900 6600`; Trạng thái giờ mở cửa (icon đồng hồ)"

**Source Location:** `DOC-v1.4-10 §3.2 "Khối tìm kiếm (trái)" · bullet "Danh sách cửa hàng" · (frame 21674:70393)`

**Analyst Note:** Mỗi store item là 1 card gồm 4 thành phần bắt buộc: tên, địa chỉ, SĐT, trạng thái giờ hoạt động. Liên quan REQ-PHONGGIAODICH-005 (chi tiết trạng thái giờ).

#### REQ-PHONGGIAODICH-005 — Hiển thị trạng thái giờ hoạt động (mở/đóng) phân biệt màu
**Source Quote:**
> "Trạng thái giờ mở cửa (icon đồng hồ): 2 biến thể quan sát được: `Đã đóng cửa` (màu đỏ) • `Mở cửa lúc 08:30`; `Đang mở` (màu xanh) • `Đóng cửa lúc 22:00`"

**Source Location:** `DOC-v1.4-10 §3.2 "Khối tìm kiếm (trái)" · bullet "Trạng thái giờ mở cửa" · (frame 21674:70393)`

**Analyst Note:** 2 trạng thái rõ ràng với mã màu riêng (đỏ = đóng, xanh = mở), kèm text phụ (giờ mở tiếp theo / giờ đóng cửa). Liên quan C-PHONGGIAODICH-8 (dữ liệu mock không đồng bộ giữa frame desktop/mobile — không suy diễn thành rule thứ 3).

**✅ Source Quote bổ sung (DOC-v1.4-12, 2026-07-30 — làm rõ cơ chế tính trạng thái):**
> "Thời gian hoạt động chi nhánh (dựa trên thời gian truy cập của user): Đang mở - Đóng cửa lúc . Đã đóng cửa - Mở cửa lúc" (comment review, dev/BA **Sơn Lương**, Figma, Tue Jun 23 2026)

**Source Location:** `DOC-v1.4-12 · ảnh "Screenshot From 2026-07-30 14-36-30.png" · sticky note gắn tại info-card`

**Analyst Note:** Xác nhận trạng thái "Đang mở"/"Đã đóng cửa" được tính **động, dựa trên thời gian truy cập thực tế của user** (so sánh giờ hiện tại với giờ hoạt động cấu hình), không phải giá trị tĩnh set cứng theo cửa hàng. Hữu ích cho automation: cần mock/kiểm soát thời gian test hoặc test tại nhiều khung giờ khác nhau để verify cả 2 trạng thái.

**✅ Source Quote bổ sung (DOC-v1.4-13, 2026-08-06 — MODIFIED, bổ sung Thứ cho nhánh "Đã đóng cửa"):**
> Card `FPT Telecom Quận 1`: `Đã đóng cửa` (đỏ) • `Mở cửa lúc 08:30 Thứ Hai`. Card `FPT Telecom Quận 7`/`Quận 12` cùng ảnh: `Đang mở` (xanh) • `Đóng cửa lúc 22:00` (KHÔNG có Thứ).

**Source Location:** `DOC-v1.4-13 · UI_0608.png · card danh sách cửa hàng`

**Analyst Note (MODIFIED — chỉ nhánh "Đã đóng cửa"):** Format text bổ sung tên Thứ trong tuần ngay sau giờ mở cửa: `Mở cửa lúc [HH:mm] Thứ [X]` (vd `Mở cửa lúc 08:30 Thứ Hai`). Ảnh chỉ chứng minh thay đổi này ở nhánh "Đã đóng cửa" — nhánh "Đang mở" (`Đóng cửa lúc [HH:mm]`) giữ nguyên format cũ, KHÔNG suy diễn thêm Thứ cho nhánh này (không có bằng chứng). Lý do nghiệp vụ hợp lý: khi đóng cửa, biết "mở lại lúc mấy giờ" thôi chưa đủ nếu qua ngày hôm sau/xa hơn — cần biết rõ Thứ nào; khi đang mở, "đóng cửa lúc" luôn hiểu ngầm là cùng ngày nên không cần Thứ. → SC-PHONGGIAODICH-007 (ví dụ card) + SC-PHONGGIAODICH-010 (trạng thái đóng cửa) MODIFIED. **+C-PHONGGIAODICH-14 (mới, non-blocking):** chưa có ảnh xác nhận info-card/bottom-sheet (SC-012/013, REQ-007) khi đóng cửa có cùng format "+Thứ" hay không — ảnh `DOC-v1.4-13` chỉ chụp list card, không chụp info-card ở trạng thái đóng cửa. Giữ nguyên giả định info-card dùng chung component/format với list card (hợp lý vì REQ-007 mô tả info-card tái dùng đúng 4 field của card), nhưng cần QC xác nhận khi vibe-test trước khi viết TC assertion cứng cho info-card.

#### REQ-PHONGGIAODICH-006 — Hiển thị vị trí cửa hàng trên bản đồ (pin) + Toggle Map/Satellite
**Source Quote:**
> "Google Map nhúng (`Map`/`Satellite` toggle), nhiều pin cửa hàng"

**Source Location:** `DOC-v1.4-10 §3.3 "Bản đồ (phải)" · bullet 1 · (frame 21674:70393, symbol "Maps / Full Map")`

**Analyst Note:** Bản đồ Google Maps nhúng, hỗ trợ chuyển Map/Satellite, hiển thị 1 pin cho mỗi cửa hàng khớp bộ lọc hiện tại. → SC-PHONGGIAODICH-011 (đếm pin) + SC-PHONGGIAODICH-029 (toggle Map/Satellite).

#### REQ-PHONGGIAODICH-007 — Info-card/chi tiết cửa hàng khi chọn 1 cửa hàng (desktop floating card / mobile bottom-sheet) với 2 CTA
**Source Quote:**
> "Khi 1 pin được chọn: info-card nổi lên trên map gồm: Tên cửa hàng, địa chỉ, SĐT, trạng thái giờ mở cửa, và 2 nút hành động: `Xem chỉ đường` (nút chính, nền xanh); `Liên hệ tư vấn` (nút phụ, viền/nền nhạt); Nút đóng `✕`"

**Source Location:** `DOC-v1.4-10 §3.3 "Bản đồ (phải)" · bullet "Khi 1 pin được chọn" · (frame 21674:70393)`

**Analyst Note:** Desktop: floating info-card trên map. Mobile: bottom-sheet tương đương (§6 doc gốc). Cả 2 đều có đủ 4 trường thông tin + 2 CTA + nút đóng. Liên quan C-PHONGGIAODICH-4 (hành vi thật của 2 nút CTA chưa xác nhận).

**✅ Source Quote bổ sung (DOC-v1.4-11, 2026-07-30 — RESOLVE C-PHONGGIAODICH-4):**
> "5 | Xem chỉ đường | Y | Button | Click vào button mở chỉ đường từ vị trí của người dùng đến vị trí cửa hàng trong map" · "6 | Liên hệ tư vấn | Y | Button | Click vào button mở popup mặc định của browser lựa chọn thao tác để liên hệ đến số điện thoại hotline của phòng giao dịch"

**Source Location:** `DOC-v1.4-11 §Wireframe screen description · bảng field khối "Hiển thị tại bản đồ khi người dùng click chọn vào điểm ghim trên bản đồ", dòng 5-6`

**Analyst Note (⚠️ SỬA LẠI 2026-07-30 — trước đó overclaim, xem correction):** **"Liên hệ tư vấn"** = trigger link kiểu `tel:` — mở popup mặc định của trình duyệt cho phép chọn thao tác gọi/lưu số hotline của phòng giao dịch (không phải mở form liên hệ riêng). Phần này RESOLVED rõ ràng, quote không mơ hồ.

**"Xem chỉ đường"** = quote gốc CHỈ nói "mở chỉ đường từ vị trí của người dùng đến vị trí cửa hàng **trong map**" — câu này **KHÔNG xác định rõ** "trong map" là vẽ route ngay trên bản đồ nhúng tại chỗ (in-page) hay mở Google Maps app/tab riêng (bản thân Google Maps cũng "là 1 map"). Lần cập nhật trước tôi đã tự chọn cách hiểu "in-map, không mở app ngoài" và ghi nhận như đã xác nhận — đây là **suy diễn cá nhân, KHÔNG phải nguyên văn tài liệu**, bị user chỉ ra (2026-07-30). ~~C-PHONGGIAODICH-4 → chỉ Resolved PHẦN "Liên hệ tư vấn"~~

**✅ RESOLVED HOÀN TOÀN — xác nhận qua chat (user, 2026-07-30):**
> "Mở GG map trên tab mới. và chỉ đường từ vị trí user đến PGD, nếu lấy được location user thì điền không thì vị trí hiện tại để rỗng"

**Analyst Note (RESOLVED):** "Xem chỉ đường" = **mở Google Maps trong tab mới** (external, KHÔNG phải bản đồ nhúng tại chỗ — đảo ngược hoàn toàn so với suy diễn sai lần trước), điền sẵn chỉ đường từ vị trí user → địa chỉ PGD. Kèm business rule quan trọng: **nếu lấy được vị trí user (geolocation permission granted) → điền tự động làm điểm xuất phát; nếu KHÔNG lấy được (denied/unavailable) → để TRỐNG điểm xuất phát**, không tự ý điền giá trị mặc định nào khác. **C-PHONGGIAODICH-4 → RESOLVED HOÀN TOÀN.** SC-PHONGGIAODICH-012/013 cập nhật Expected Result đúng theo rule "mở tab mới". **+SC-PHONGGIAODICH-033 (MỚI)** — case geolocation không lấy được → verify điểm xuất phát để trống (không bịa giá trị).

**✅ Source Quote bổ sung (chat user, 2026-08-06 — MODIFIED, phân biệt platform):**
> "trên web thì mở tab mới chỉ đường, mobile thì mở app chỉ đường"

**Analyst Note (MODIFIED):** Chốt lại chính xác hơn — rule "mở tab mới" ở trên **chỉ đúng cho Desktop/Web**. Trên **Mobile, "Xem chỉ đường" mở APP chỉ đường** (native Maps app qua deep link), KHÔNG phải mở thêm 1 tab trình duyệt mới. Business rule về điểm xuất phát (điền nếu lấy được vị trí, để trống nếu không) không đổi, áp dụng như nhau cho cả 2 platform — chỉ khác **cơ chế mở** (tab trình duyệt vs app). → **SC-PHONGGIAODICH-013 MODIFIED** (mobile: tab mới → mở app); **SC-PHONGGIAODICH-033 MODIFIED** (nhánh mobile không còn "hành vi khớp đúng case desktop" — cần ghi rõ mobile vẫn mở app, chỉ điểm xuất phát để trống). SC-PHONGGIAODICH-012 (desktop) không đổi.

#### REQ-PHONGGIAODICH-008 — Đồng bộ trạng thái chọn giữa danh sách và bản đồ
**Source Quote:**
> "1 item có thể ở trạng thái "được chọn" (viền xanh, khớp với pin đang active trên map) — quan sát được ở item `FPT Telecom Quận 7`"

**Source Location:** `DOC-v1.4-10 §3.2 "Khối tìm kiếm (trái)" · bullet cuối · (frame 21674:70393)`

**Analyst Note:** Card cửa hàng "được chọn" trong danh sách và pin "active" trên map phải luôn đồng bộ 2 chiều (chọn ở list → active pin; chọn pin → highlight card tương ứng, kèm auto-scroll nếu card nằm ngoài viewport — implicit, cần xác nhận auto-scroll).

**✅ Source Quote bổ sung (DOC-v1.4-12, 2026-07-30 — xác nhận chiều List→Map):**
> "Địa chỉ chi nhánh khi user click chọn tại danh sách, auto focus vào địa chỉ trên map và hiển thị thông tin chi nhánh" (comment review, dev/BA **Sơn Lương**, Figma, Tue Jun 23 2026)

**Source Location:** `DOC-v1.4-12 · ảnh "Screenshot From 2026-07-30 14-37-00.png" · sticky note gắn tại danh sách/map, frame "Typing & focus"`

**Analyst Note:** Xác nhận chiều List→Map: click 1 item trong danh sách → map **tự động focus/pan** tới đúng vị trí + hiển thị info-card của cửa hàng đó. Chưa xác nhận riêng cơ chế auto-scroll ngược lại (Map→List khi danh sách dài, card nằm ngoài viewport) — vẫn còn 1 câu hỏi nhỏ, non-blocking.

#### REQ-PHONGGIAODICH-009 — Responsive layout 2 breakpoint (Desktop 2 cột / Mobile xếp dọc)
**Source Quote:**
> "Layout có 2 breakpoint: Desktop (1920px, 2 cột: danh sách trái + bản đồ phải) và Mobile (375px, xếp dọc: danh sách trên + bản đồ dưới)"

**Source Location:** `DOC-v1.4-10 §1 "Tổng quan chức năng" · đoạn cuối`

**Analyst Note:** 2 breakpoint chính thức có trong Figma: Desktop 1920px và Mobile 375px. Chưa có frame cho tablet/breakpoint trung gian — out of scope trừ khi có thêm thiết kế.

#### REQ-PHONGGIAODICH-010 — ❌ DEPRECATED (2026-07-30) — Modal xác nhận "Địa chỉ hành chính cũ" (3 dropdown cascading + xác nhận)
**Source Quote:**
> "Tiêu đề: `Địa chỉ hành chính cũ`; Mô tả: `Bạn vui lòng xác nhận vị trí lắp đặt để cập nhật vị trí hành chính mới`; 3 dropdown xếp dọc (đều dạng placeholder, chưa chọn): `Chọn thành phố`, `Chọn quận/ huyện`, `Chọn phường/ xã`; Nút chính: `Xác nhận`"

**Source Location:** `DOC-v1.4-10 §5 "Modal: Địa chỉ hành chính cũ" · (frame 21674:70803 / 21674:71162)`

**Analyst Note:** Modal business-critical liên quan đợt cập nhật đơn vị hành chính VN (tên section Figma gắn ngày 22/06/2026). Nhiều hành vi chưa rõ (trigger, bắt buộc, cascading, lỗi) → C-PHONGGIAODICH-5, đánh dấu BLOCKER cho automation/vibe-test, KHÔNG blocker cho việc viết TC (TC sẽ dùng assumption hợp lý + đánh dấu "cần xác nhận trước khi automate").

**⚠️ Đối chiếu DOC-v1.4-11 (2026-07-30):** URD chính thức của BA (Description/Actor/Trigger/Business rule/Wireframe field table, kèm 3 ảnh screenshot thật) **KHÔNG hề nhắc tới modal "Địa chỉ hành chính cũ"** — không trong text, không trong 3 ảnh đính kèm (chỉ có màn tìm kiếm + info-card). Đây là URD chính thức đầu tiên của module, nhưng phạm vi mô tả có thể chỉ tập trung "Trang tìm kiếm phòng giao dịch" (đúng tiêu đề doc) chứ chưa chắc bao phủ toàn bộ tính năng. **C-PHONGGIAODICH-5 vẫn giữ nguyên OPEN/BLOCKER** (không tự suy diễn là feature bị loại bỏ) — xem C-PHONGGIAODICH-11 (mới) yêu cầu BA xác nhận rõ modal còn trong phạm vi hay đã loại bỏ khỏi thiết kế hiện hành.

**❌ DEPRECATED — xác nhận qua chat (user, 2026-07-30):**
> Hỏi: "Modal 'Địa chỉ hành chính cũ' còn tồn tại không?" → Trả lời: "không"

**Analyst Note (DEPRECATED HOÀN TOÀN):** User (QC dự án) xác nhận trực tiếp modal này **KHÔNG còn trong phạm vi hiện hành**. **C-PHONGGIAODICH-5 → RESOLVED (Deprecated)**, **C-PHONGGIAODICH-11 → RESOLVED**. **REQ-PHONGGIAODICH-010 → DEPRECATED**, kéo theo **SC-PHONGGIAODICH-018/019/020 → DEPRECATED** (xem `test_scenario_map.md`) và TC_09.29/30/31 (đã generate) cần DEPRECATE tương ứng khi `/generate-tc --regenerate`. Đây là BLOCKER cuối cùng của module — sau resolution này, **0 BLOCKER còn lại** cho PHONGGIAODICH.

#### REQ-PHONGGIAODICH-011 — Breadcrumb điều hướng trang Phòng giao dịch
**Source Quote:**
> "Breadcrumb: `🏠 > Phòng giao dịch`" (đa số frame) — nhưng ở `21674:71008` (mobile Typing & focus): `Thanh toán & hỗ trợ > Phòng giao dịch`

**Source Location:** `DOC-v1.4-10 §3.1 "Header / Navigation" · khối lưu ý khác biệt breadcrumb`

**Analyst Note:** Phát hiện breadcrumb không nhất quán giữa các frame Figma — có thể do lỗi mock data hoặc "Phòng giao dịch" thực sự là trang con của menu "Thanh toán & hỗ trợ". Non-blocking nhưng cần QC xác nhận breadcrumb đúng trước khi viết TC assertion chính xác (C-PHONGGIAODICH-1).

**✅ Source Quote bổ sung (DOC-v1.4-11, 2026-07-30 — RESOLVE C-PHONGGIAODICH-1):**
> "Bước 2: Chọn Phòng giao dịch tại menu Liên hệ hỗ trợ ở mục Thanh toán & Hỗ trợ."

**Source Location:** `DOC-v1.4-11 §Workflow · Diễn giải các bước thực hiện · Bước 2`

**Analyst Note (RESOLVED — sau đó ĐÃ SỬA LẠI, xem block bên dưới):** BA xác nhận đường dẫn điều hướng thật: `Thanh toán & Hỗ trợ` (menu cha) → `Liên hệ hỗ trợ` (menu con) → `Phòng giao dịch`. Kết luận ban đầu (2026-07-30 (2)) ưu tiên biến thể breadcrumb mobile `Thanh toán & hỗ trợ > Phòng giao dịch` — **kết luận này SAI**, xem correction ngay dưới.

**⚠️ CORRECTION (DOC-v1.4-12, 2026-07-30 (3)):** URD Bước 2 mô tả **đường dẫn MENU điều hướng** (cách click qua menu để tới trang) — KHÔNG đồng nghĩa với **text breadcrumb hiển thị trên trang** (2 khái niệm UI khác nhau, nhầm lẫn ở lần cập nhật trước). Bằng chứng ảnh thật `DOC-v1.4-12` (Figma export + comment review, không phải Figma transcription tay như DOC-v1.4-10) cho thấy: **5/6 frame** (Desktop Default, Desktop valid, Desktop Typing&focus, Mobile Default, Mobile valid) hiển thị breadcrumb ngắn `🏠 > Phòng giao dịch`; **CHỈ 1 frame lẻ** (Mobile Typing&focus) hiển thị `🏠 > Thanh toán & hỗ trợ > Phòng giao dịch`. Đa số áp đảo (5/6) → **breadcrumb đúng nhiều khả năng là `🏠 > Phòng giao dịch`**, frame lẻ nhiều khả năng là lỗi copy/mock data sai (không có lý do nghiệp vụ để breadcrumb đổi theo trạng thái focus ô tìm kiếm). **C-PHONGGIAODICH-1 → RESOLVED (đảo chiều so với kết luận trước)**, nhưng vẫn khuyến nghị QC xác nhận 1 lần trên môi trường thật khi vibe-test vì đây là suy luận theo đa số bằng chứng, không phải xác nhận trực tiếp từ BA.

#### REQ-PHONGGIAODICH-012 — Khối USP/trust badges hiển thị tĩnh
**Source Quote:**
> "`Thương hiệu đảm bảo` / `Nhập khẩu bảo hành chính hãng`; `Đổi trả dễ dàng` / `Theo chính sách đổi trả tại FPT Telecom`; `Giao hàng tận nơi` / `Trên toàn quốc, miễn phí`; `Sản phẩm chất lượng` / `Đảm bảo tương thích và độ bền cao`"

**Source Location:** `DOC-v1.4-10 §3.4 "Khối USP / trust badges" · bảng 4 cột · (frame 21674:70393)`

**Analyst Note:** Khối nội dung tĩnh (marketing/trust badges), khả năng là component dùng chung nhiều trang khác trong site, không riêng cho Phòng giao dịch. Priority thấp cho module này (P3) nhưng vẫn cần regression nếu component dùng chung thay đổi.

#### REQ-PHONGGIAODICH-013 — Header/Navigation (desktop) hiển thị trên trang Phòng giao dịch
**Source Quote:**
> "Thanh trên cùng: `Khách hàng cá nhân` (tab đang active) | `Khách hàng doanh nghiệp`; bên phải: vị trí `📍 Hồ Chí Minh`, `👤 Đăng nhập`; Thanh nav chính: logo `FPT Telecom`; menu `Sản phẩm dịch vụ ▾`, `Tin tức`, `Đặc quyền hội viên ▾`, `Thanh toán & hỗ trợ ▾`; ô tìm kiếm placeholder `Nhập thông tin tìm kiếm`"

**Source Location:** `DOC-v1.4-10 §3.1 "Header / Navigation" · (frame 21674:70393)`

**Analyst Note:** Header/Nav là component dùng chung toàn site ("Header and Footer" instance), nhưng vẫn cần ≥1 TC verify integration đúng trên riêng trang Phòng giao dịch (component render đúng khi nhúng vào trang này, không chỉ tồn tại độc lập).

#### REQ-PHONGGIAODICH-014 — Header/Navigation (mobile) — hamburger, cart, search, vị trí
**Source Quote:**
> "Thanh header mobile: icon `☰` (hamburger menu, mở menu điều hướng); logo `FPT Telecom`; ô tìm kiếm rút gọn `Tìm kiếm` (icon kính lúp); icon giỏ hàng `🛒` kèm badge số lượng (quan sát giá trị mẫu `5`); Ngay dưới thanh header: vị trí `📍 Hồ Chí Minh`"

**Source Location:** `DOC-v1.4-10 §3.1a "Header / Navigation (Mobile)" · (frame 21674:70888, mobile_default_p1.png)`

**Analyst Note:** Icon giỏ hàng có thể là component dùng chung toàn site (trang Phòng giao dịch không có "sản phẩm" để mua) — cần xác nhận phạm vi (C-PHONGGIAODICH-9).

**✅ RESOLVED qua chat (user, 2026-07-30 — RESOLVE C-PHONGGIAODICH-9a):**
> "không có, ui bị dư"

**Analyst Note (RESOLVED):** Icon giỏ hàng **KHÔNG thuộc phạm vi trang Phòng giao dịch** — đây là phần tử UI dư thừa (leftover từ component Header dùng chung, hiển thị nhầm/không cố ý trên trang này). SC-PHONGGIAODICH-024 (Header/Nav mobile) cập nhật Expected Result: bỏ icon giỏ hàng khỏi checklist "đủ thành phần" — nếu icon vẫn xuất hiện trên môi trường thật, đây là điểm cần dev dọn dẹp (không phải business rule đúng).

#### REQ-PHONGGIAODICH-015 — Footer hiển thị (desktop đầy đủ + mobile accordion)
**Source Quote:**
> "Logo + thông tin pháp lý ... `Công ty Cổ phần Viễn thông FPT` ... 3 cột sitemap: `Về FPT Telecom`, `Khách hàng FPT Telecom`, `Sản phẩm dịch vụ` ... Social icons + hotline `1900 6600`"

**Source Location:** `DOC-v1.4-10 §3.5 "Footer" · (frame 21674:70393 desktop / 21674:70888 mobile)`

**Analyst Note:** Footer là component dùng chung, nhưng cần ≥1 TC integration-level trên trang này (giống lý do ở REQ-013). Mobile chuyển 3 cột sitemap thành dạng accordion — hành vi mở/đóng chưa quan sát được state collapsed trong Figma, giả định pattern chuẩn.

#### REQ-PHONGGIAODICH-016 — Phần tử UI ẩn có điều kiện trong khối tìm kiếm (Address container) — ⚠️ scope đã thu hẹp, xem correction bên dưới
**Source Quote:**
> "Address container" x="380" y="6" width="179" height="28" hidden="true" ... "Kết quả hiển thị" x="0" y="144" width="562" height="24" hidden="true"

**Source Location:** `DOC-v1.4-10 §3.2 "Khối tìm kiếm" · (frame 21674:70393, node data)`

**Analyst Note:** 2 phần tử UI ẩn mặc định (`hidden=true`), không có state nào trong Figma cho thấy chúng hiển thị — trigger/nội dung đều là câu hỏi mở (C-PHONGGIAODICH-2 cho "Kết quả hiển thị", C-PHONGGIAODICH-9 cho Address container). TC tương ứng sẽ verify trạng thái ẩn mặc định (positive, có căn cứ) + ghi rõ gap cho phần trigger (không tự suy đoán).

**✅ RESOLVED qua chat (user, 2026-07-30 — RESOLVE C-PHONGGIAODICH-9b, riêng phần Address container):**
> "Chọn tỉnh thành sẽ hiện địa chỉ thuộc tỉnh thành -> chọn phường xã hiện filter thêm phường xã"

**Analyst Note (RESOLVED — chỉ áp dụng cho "Address container", KHÔNG áp dụng cho "Kết quả hiển thị"):** Trigger hiển thị của "Address container" đã rõ: **ẩn mặc định** (chưa chọn gì) → khi user **chọn Tỉnh/Thành** → container hiện ra, hiển thị địa chỉ/phạm vi thuộc tỉnh/thành đã chọn → khi user **chọn thêm Phường/Xã** → nội dung container cập nhật, thu hẹp thêm theo phường/xã. **C-PHONGGIAODICH-9(b) → RESOLVED.** SC-PHONGGIAODICH-027 cập nhật Expected Result theo rule này.

**⚠️ MODIFIED (DOC-v1.4-13, 2026-08-06 — dropdown Phường/Xã đã bị bỏ khỏi UI):** Bước "chọn thêm Phường/Xã → filter thêm" ở trên **không còn áp dụng được** vì dropdown Phường/Xã đã bị loại khỏi UI (xem REQ-PHONGGIAODICH-002 DEPRECATED). "Address container" giờ chỉ còn 1 trigger: ẩn mặc định → hiện khi chọn Tỉnh/Thành, hiển thị địa chỉ/phạm vi thuộc tỉnh/thành đã chọn — hết. **SC-PHONGGIAODICH-027 cập nhật lại Expected Result, bỏ bước Phường/Xã.**

**❌ DEPRECATED — "Kết quả hiển thị" (xác nhận qua chat, user, 2026-07-30):**
> "chỗ này không có nhé bỏ ra giúp t" (trả lời sau khi được hỏi lại rõ hơn, kèm ảnh UI thật `Phòng giao dịch_valid.png`/`-1.png` cho xem)

**Analyst Note (DEPRECATED HOÀN TOÀN):** User xác nhận phần tử "Kết quả hiển thị" **không tồn tại trên thiết kế thật** — dù có node `hidden=true` trong data Figma gốc (`DOC-v1.4-10`), nó không xuất hiện ở BẤT KỲ trạng thái nào đã kiểm tra (Default/Typing&focus/valid, cả 2 nguồn DOC-v1.4-10 và DOC-v1.4-12) và giờ được xác nhận là KHÔNG có trong phạm vi thật. **REQ-PHONGGIAODICH-016 thu hẹp scope, chỉ còn "Address container".** **C-PHONGGIAODICH-2 → RESOLVED (Deprecated).** **SC-PHONGGIAODICH-028 → DEPRECATED** — TC tương ứng cần loại bỏ khi regenerate.

#### REQ-PHONGGIAODICH-017 — Bố cục tổng thể trang Phòng giao dịch khi load (3 block chính hiển thị cùng lúc)
**Source Quote:**
> "3.2 Khối tìm kiếm (trái)" ... "3.3 Bản đồ (phải)" ... "3.4 Khối USP / trust badges (4 cột, dưới khối tìm kiếm+map)"

**Source Location:** `DOC-v1.4-10 §3.2, §3.3, §3.4 · (frame 21674:70393, tiêu đề 3 section chính)`

**Analyst Note:** 3 block chính = "Tìm kiếm cửa hàng" (§3.2), "Bản đồ vị trí cửa hàng" (§3.3), "Thông tin cam kết" (§3.4 — tên gọi theo template TC thật; phân tích gốc gọi là "Khối USP / trust badges", cùng 1 block). → SC-PHONGGIAODICH-030 (smoke check tổng thể) + SC-PHONGGIAODICH-031 (default state block Tìm kiếm cửa hàng).

#### REQ-PHONGGIAODICH-018 — Mặc định load danh sách + bản đồ theo khu vực Hồ Chí Minh khi chưa chọn Tỉnh/Thành (MỚI, 2026-07-30)
**Source Quote:**
> "mặc định nếu chưa chọn Tỉnh thành phố ---> Mặc định load danh sách văn phòng ở HCM" (chat, user, 2026-07-30)

**Source Location:** Chat trực tiếp, 2026-07-30 (không có DOC ID chính thức — corroborate gián tiếp bởi `DOC-v1.4-12`: cả 2 ảnh `Phòng giao dịch_Default.png`/`-1.png` đều hiển thị sẵn 3 cửa hàng tại TP. Hồ Chí Minh [Quận 1/7/12] dù 2 dropdown còn ở trạng thái placeholder chưa chọn gì)

**Analyst Note:** Rule mới: khi trang mới load / chưa chọn Tỉnh/Thành nào, danh sách cửa hàng + pin trên bản đồ **mặc định hiển thị khu vực Hồ Chí Minh** (không phải toàn quốc, không rỗng). Khớp đúng bằng chứng ảnh Default đã có sẵn (dù trước đây không được diễn giải thành business rule tường minh — chỉ coi là dữ liệu mẫu). Liên quan đến chỉ báo vị trí `📍 Hồ Chí Minh` ở header (REQ-PHONGGIAODICH-013/014) — có thể đây chính là nguồn xác định khu vực mặc định, nhưng chưa xác nhận rule là **hardcoded luôn HCM** hay **theo vị trí user detect được** (non-blocking, xem C-PHONGGIAODICH-13). → SC-PHONGGIAODICH-032.

## 6. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| PHONGGIAODICH | DOC-v1.4-10 | Tỉnh/Thành phố, Phường/Xã, ô tìm kiếm (Nhập thông tin), 3 dropdown modal địa chỉ cũ | 4 | 4 | Không (dropdown/select — không có input tự do dạng text cần BVA theo độ dài, trừ ô autocomplete) |

## 7. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-PHONGGIAODICH-1 | REQ-PHONGGIAODICH-011 | DOC-v1.4-10 §3.1 | Breadcrumb không nhất quán giữa các frame (`🏠 > Phòng giao dịch` vs `Thanh toán & hỗ trợ > Phòng giao dịch`) | ~~DOC-v1.4-11 (kết luận sai, đã sửa)~~ → **DOC-v1.4-12** (bằng chứng ảnh thật): 5/6 frame = `🏠 > Phòng giao dịch`, chỉ 1 frame lẻ khác — đa số ủng hộ biến thể ngắn | **Resolved** (đã sửa lại 1 lần, xem MEMORY §5.1 REQ-011) | 2026-07-30 | SC-PHONGGIAODICH-021 cập nhật expected result = `🏠 > Phòng giao dịch`; vẫn nên đối chiếu 1 lần khi vibe-test |
| C-PHONGGIAODICH-2 | REQ-PHONGGIAODICH-004, REQ-PHONGGIAODICH-016 | DOC-v1.4-10 §3.2 | Nội dung + điều kiện hiển thị khối **"Kết quả hiển thị"** (ẩn mặc định, `x=0 y=144 width=562 height=24`) | User xác nhận qua chat 2026-07-30 (sau khi hỏi lại rõ hơn kèm ảnh `Phòng giao dịch_valid.png`): "chỗ này không có nhé bỏ ra giúp t" — phần tử KHÔNG tồn tại trên thiết kế thật | **Resolved (Deprecated)** | 2026-07-30 | REQ-PHONGGIAODICH-016 thu hẹp scope (chỉ còn Address container); SC-PHONGGIAODICH-028 → DEPRECATED |
| C-PHONGGIAODICH-3 | REQ-PHONGGIAODICH-002 | DOC-v1.4-10 §7, §9 | Cascading Tỉnh/Thành ↔ Phường/Xã + filter danh sách/pin theo lựa chọn + phân trang/lazy-load chưa rõ | DOC-v1.4-11 xác nhận filter 2 cấp bằng văn bản: chỉ Tỉnh/Thành → toàn bộ cửa hàng trong tỉnh/thành; +Phường/Xã → thu hẹp theo phường/xã. Phường/Xã "tương ứng với" Tỉnh/Thành đã chọn (cascading option-list) | ⚠️ **Superseded (2026-08-06)** — REQ-PHONGGIAODICH-002 DEPRECATED, dropdown Phường/Xã đã bị bỏ khỏi UI, resolution này không còn áp dụng | 2026-07-30 (superseded 2026-08-06) | SC-PHONGGIAODICH-003/004 → DEPRECATED (không phải cập nhật expected result nữa). Giữ lại làm lịch sử |
| C-PHONGGIAODICH-4 | REQ-PHONGGIAODICH-007 | DOC-v1.4-10 §3.3, §6 | Hành vi đích xác của nút "Xem chỉ đường" / "Liên hệ tư vấn" (mở Maps? gọi hotline? mở form?) chưa rõ | User xác nhận qua chat 2026-07-30: "Mở GG map trên tab mới. và chỉ đường từ vị trí user đến PGD, nếu lấy được location user thì điền không thì vị trí hiện tại để rỗng" | **Resolved hoàn toàn** | 2026-07-30 | SC-PHONGGIAODICH-012/013 cập nhật expected result = mở Google Maps tab mới (external). +SC-PHONGGIAODICH-033 (MỚI) — case không lấy được vị trí user → điểm xuất phát để trống |
| C-PHONGGIAODICH-5 | REQ-PHONGGIAODICH-010 | DOC-v1.4-10 §5, §9 | Modal "Địa chỉ hành chính cũ": điều kiện trigger, bắt buộc xác nhận hay có thể bỏ qua, cascading 3 dropdown, case lỗi (địa chỉ không match) chưa thiết kế | User xác nhận qua chat 2026-07-30: modal **KHÔNG tồn tại/không còn scope** ("không") | **Resolved (Deprecated)** | 2026-07-30 | REQ-PHONGGIAODICH-010 + SC-PHONGGIAODICH-018/019/020 → DEPRECATED. TC_09.29/30/31 cần deprecate khi regenerate |
| C-PHONGGIAODICH-6 | REQ-PHONGGIAODICH-003 | DOC-v1.4-10 §4 | Mục đích node phụ `Frame 2144771834 > Input text` ở state Typing & focus (có thể là no-result message) | User xác nhận qua chat 2026-07-30: hỗ trợ không dấu/không phân biệt hoa-thường, không thấy thì không có data — không phải message riêng | **Resolved** | 2026-07-30 | Không phải node message riêng, chỉ input control bình thường |
| C-PHONGGIAODICH-7 | REQ-PHONGGIAODICH-003 | DOC-v1.4-10 §9 | Hành vi ô tìm kiếm `Nhập thông tin` khi không có kết quả khớp (match rule: prefix/contains/không dấu) | User xác nhận qua chat 2026-07-30: "Có hỗ trợ ko dấu, ko phân biệt hoa thường -> ko thấy thì ko có data thôi" | **Resolved** | 2026-07-30 | SC-PHONGGIAODICH-002/006 cập nhật expected result = empty state, không message lỗi riêng |
| C-PHONGGIAODICH-8 | REQ-PHONGGIAODICH-005 | DOC-v1.4-10 §8 | Dữ liệu mock trạng thái giờ mở cửa không đồng bộ giữa frame Desktop Default và Mobile Default (item "FPT Telecom Quận 1") | Không suy diễn thành rule — chỉ là mock data không đồng bộ | Non-blocking (ghi nhận) | 2026-07-21 | Không ảnh hưởng TC, chỉ lưu ý QA không hiểu nhầm thành business rule thứ 3 |
| C-PHONGGIAODICH-9 | REQ-PHONGGIAODICH-014, REQ-PHONGGIAODICH-016 | DOC-v1.4-10 §3.1a, §9 | (a) Icon giỏ hàng mobile có thuộc phạm vi trang Phòng giao dịch không hay component dùng chung; số "5" mock hay động. (b) Address container ẩn mặc định — điều kiện hiển thị chưa rõ | (a) User xác nhận qua chat 2026-07-30: "không có, ui bị dư" — icon KHÔNG thuộc scope, là UI leftover. (b) User xác nhận: hiện khi chọn Tỉnh/Thành (hiển thị địa chỉ thuộc tỉnh/thành), lọc thêm khi chọn Phường/Xã | **Resolved** (cả a và b) | 2026-07-30 | (a) SC-PHONGGIAODICH-024 bỏ icon giỏ hàng khỏi checklist. (b) SC-PHONGGIAODICH-027 cập nhật expected result theo trigger đã xác nhận |
| C-PHONGGIAODICH-10 | REQ-PHONGGIAODICH-002 | DOC-v1.4-11 §Wireframe field table | Bảng field DOC-v1.4-11 đánh dấu CẢ 2 dropdown "Chọn Tỉnh/Thành phố" và "Chọn Phường/Xã" là **Bắt buộc = Y**, nhưng chính BR mô tả path "chỉ chọn Tỉnh/Thành phố" là hợp lệ/đầy đủ để tra cứu (không cần Phường/Xã) — mâu thuẫn giữa cột validation và mô tả nghiệp vụ | DOC-v1.4-12 (comment Sơn Lương): dropdown Phường/Xã hiển thị **empty list** khi chưa chọn Tỉnh/Thành (không phải chặn/disable) — khớp đúng BR, "Bắt buộc" không có nghĩa chặn luồng chỉ-chọn-Tỉnh/Thành | ⚠️ **Superseded (2026-08-06)** — REQ-PHONGGIAODICH-002 DEPRECATED, dropdown Phường/Xã không còn tồn tại nên câu hỏi "Bắt buộc" cho field này hết ý nghĩa | 2026-07-30 (superseded 2026-08-06) | SC-PHONGGIAODICH-004 → DEPRECATED. Giữ lại làm lịch sử |
| C-PHONGGIAODICH-11 | REQ-PHONGGIAODICH-010 | DOC-v1.4-11 (toàn văn) | URD chính thức từ BA (`DOC-v1.4-11`, tiêu đề "Trang tìm kiếm phòng giao dịch") hoàn toàn không đề cập modal "Địa chỉ hành chính cũ" (không có trong text lẫn 3 ảnh đính kèm) — không rõ modal này còn trong phạm vi hiện hành hay đã bị loại bỏ/tách sang URD khác | User xác nhận qua chat 2026-07-30: modal không tồn tại — giải thích tại sao 2 nguồn mới đều không đề cập | **Resolved (Deprecated)**, cùng answer với C-PHONGGIAODICH-5 | 2026-07-30 | Xem C-PHONGGIAODICH-5 |
| C-PHONGGIAODICH-12 | — (§2 Project Overview) | DOC-v1.4-11 §Workflow · Bước 1 | Đường dẫn thật DOC-v1.4-11 ghi domain `beta.fpt.vn`, khác hẳn `staging.tongdaiwifi.vn` đã dùng cho mọi module khác của ecp (COMMON/INET/CAM/CO/VOU/PROMO...) — chưa rõ đây có phải môi trường STG hợp lệ để test hay là 1 site/domain khác | User xác nhận qua chat 2026-07-30: "có nhiều site phục vụ nhiều mục đích" — bình thường, không phải lỗi | **Resolved** | 2026-07-30 | Không còn BLOCKER cho vibe-test; vẫn khuyến nghị double-check domain chính xác ngay trước buổi vibe-test đầu tiên (không có URL literal xác nhận, chỉ có domain gốc) |
| C-PHONGGIAODICH-13 | REQ-PHONGGIAODICH-018 | Chat, 2026-07-30 | Rule mặc định "load danh sách HCM khi chưa chọn Tỉnh/Thành" — chưa rõ đây là **hardcoded cố định luôn HCM**, hay **theo vị trí user detect được** (geolocation/IP, tình cờ ra HCM lúc test) — liên quan chỉ báo `📍 Hồ Chí Minh` ở header | — | Open | — | Non-blocking, ảnh hưởng cách viết TC precondition cho SC-PHONGGIAODICH-032 (test tại vị trí khác HCM có load HCM hay load theo vị trí mới?) |
| C-PHONGGIAODICH-14 | REQ-PHONGGIAODICH-005, REQ-PHONGGIAODICH-007 | DOC-v1.4-13 | Format "+ Thứ trong tuần" cho trạng thái "Đã đóng cửa" đã xác nhận cho **list card** (`UI_0608.png`), nhưng chưa có ảnh xác nhận info-card/bottom-sheet (SC-012/013) khi cửa hàng đóng cửa có hiển thị cùng format hay không | — | Open | — | Non-blocking — giả định info-card dùng chung component/format với list card (hợp lý theo REQ-007), nhưng cần QC xác nhận khi vibe-test trước khi viết TC assertion cứng cho info-card/bottom-sheet ở trạng thái đóng cửa |

### 7.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-PHONGGIAODICH-3 — Cascading dropdown Tỉnh/Thành ↔ Phường/Xã + filter danh sách
**Source Quote (ambiguous):**
> "Dropdown 2 vẫn ở placeholder `Chọn phường/ Xã` (chưa chọn)" ... "danh sách cửa hàng: trong bản mock hiển thị cùng dữ liệu như state Default (không thấy filter khác biệt trực quan)"

**Source Location:** `DOC-v1.4-10 §7 "State: valid" · đoạn cuối`

**Analyst Note:** Figma chỉ có 1 state "valid" (đã chọn Tỉnh/Thành, chưa chọn Phường/Xã) và danh sách hiển thị y hệt state Default — không đủ bằng chứng để khẳng định filter có hoạt động thật hay không, và dropdown 2 có bị khoá cho tới khi chọn dropdown 1 hay không. ~~**BLOCKER** cho SC-PHONGGIAODICH-003/004~~

**✅ RESOLVED 2026-07-30 (DOC-v1.4-11):** xem Source Quote bổ sung tại `MEMORY.md §5.1 REQ-PHONGGIAODICH-002`. Filter 2 cấp + cascading option-list nay có căn cứ văn bản rõ ràng từ BA — không còn BLOCKER. Residual non-blocking: UI disable-state chính xác của dropdown 2 khi chưa chọn dropdown 1, và cơ chế phân trang/lazy-load danh sách, vẫn cần verify khi vibe-test có môi trường.

#### C-PHONGGIAODICH-5 — Modal "Địa chỉ hành chính cũ": trigger + validation + error state
**Source Quote (ambiguous):**
> "Bạn vui lòng xác nhận vị trí lắp đặt để cập nhật vị trí hành chính mới"

**Source Location:** `DOC-v1.4-10 §5 "Modal: Địa chỉ hành chính cũ" · mô tả modal · (frame 21674:70803)`

**Analyst Note:** Text mô tả xác nhận nhu cầu nghiệp vụ (cập nhật địa chỉ hành chính) nhưng không có thông tin: điều kiện trigger modal (khi nào xuất hiện), có bắt buộc hoàn tất không, quan hệ cascading giữa 3 dropdown, và không có state lỗi nào trong Figma (địa chỉ không hợp lệ, mất kết nối...). **BLOCKER** — business-critical vì liên quan trực tiếp dữ liệu địa chỉ khách hàng theo đợt sáp nhập hành chính; cần BA/PO xác nhận trước khi chốt review-tc và automation.

**⚠️ Vẫn OPEN sau DOC-v1.4-11 (2026-07-30):** URD chính thức mới nhất từ BA (`DOC-v1.4-11`, "Trang tìm kiếm phòng giao dịch") không đề cập tới modal này — xem C-PHONGGIAODICH-11 (mới, §7 bảng). BLOCKER giữ nguyên cho SC-PHONGGIAODICH-018/019/020.

#### C-PHONGGIAODICH-12 — Domain môi trường `beta.fpt.vn` khác `staging.tongdaiwifi.vn` (✅ RESOLVED 2026-07-30, qua chat)
**Source Quote:**
> "Bước 1: Truy cập vào website beta.fpt.vn."

**Source Location:** `DOC-v1.4-11 §Workflow · Diễn giải các bước thực hiện · Bước 1`

**Analyst Note:** Toàn bộ module khác trong ecp (COMMON/UF/INET/AP/CAM v1.0, CO/VOU/PROMO v1.3, INET-FULLFLOW v1.4) đều dùng domain khách hàng `https://staging.tongdaiwifi.vn/`. URD của BA lại ghi rõ `beta.fpt.vn` cho module Phòng giao dịch — không rõ đây là: (a) 1 domain STG/beta khác dành riêng module này, (b) lỗi đánh máy của BA (nhầm với domain quen thuộc trong tài liệu khác), hay (c) FPT Telecom vận hành đa domain cho cùng 1 hệ thống.

**✅ RESOLVED (chat, 2026-07-30):** User (QC dự án) xác nhận trực tiếp: "có nhiều site phục vụ nhiều mục đích" — FPT Telecom vận hành đa domain có chủ đích (case c), `beta.fpt.vn` không phải lỗi đánh máy. Hết BLOCKER cho vibe-test/automation. Lưu ý: đây là xác nhận domain KHÔNG PHẢI lỗi, chưa hẳn là xác nhận đây là URL/path CHÍNH XÁC 100% để test (production vs pre-prod) — khuyến nghị double-check nhanh path cụ thể ngay trước buổi vibe-test đầu tiên.

## 8. Automation Context (nếu có)
- **Framework:** Playwright TypeScript (xem `10_source-code/MEMORY.md`) — chưa có page object/spec nào cho PHONGGIAODICH.
- **POM path:** `10_source-code/src/pages/` (chưa scaffold cho module này)
- **Naming convention:** Chưa xác định — sẽ chốt khi `implement-automation` chạy lần đầu cho module này.

## 9. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.4/phonggiaodich/requirement_traceability.md` | Ma trận truy vết REQ↔DOC↔SC↔CL |
| Test Scenario Map | `02_analyze-requirements/v1.4/phonggiaodich/test_scenario_map.md` | Chi tiết scenarios + Source Quote per SC |
| Test Data Catalog | `02_analyze-requirements/v1.4/phonggiaodich/test_data_catalog.md` | Dữ liệu test valid/invalid/boundary |
| Risk Assessment | `02_analyze-requirements/v1.4/phonggiaodich/risk_assessment.md` | Đánh giá rủi ro |
| TC nháp tham khảo (KHÔNG chính thức) | `00_input/v1.4/Phonggiaodich/TC-STORELOC-v1.0 CA.xlsx` | Bản nháp TC do QC khác soạn ngoài project ecp — dùng làm tham khảo/seed cho `/generate-tc`, KHÔNG phải TC-MASTER hợp lệ |

## 10. TC Generation Log
> **✅ Update 2026-08-06 (4) — `/review-tc --module PHONGGIAODICH --recheck`, Agent mode thật (Agent tool, độc lập):** Raw score ban đầu 89/100 CONDITIONAL (0 Critical/3 Major/2 Minor/2 Info). Fix 4/5 finding thật ngay sau review (F1 stale "Phường/Xã" trong precondition TC_09.42/43 — regression tôi tự gây khi regenerate vì 2 TC này thuộc REQ-006 map, nằm ngoài phạm vi SC tôi rà soát; F3 TC_09.24 thiếu kiểm soát thời gian cho assert trạng thái động; F4 Coverage Matrix cột M "Coverage %" lệch dòng — do script regenerate trước chỉ xử lý 12/13 cột; F5 priority TC_09.37/38 lệch không lý do). **F2 (nghi địa chỉ "66 đường Hoàng Diệu 2...Thủ Đức" của "FPT Telecom Quận 7" là dữ liệu bịa) → verify là FALSE POSITIVE** — đối chiếu trực tiếp `00_input/v1.4/Phonggiaodich/DOC-v1.0-01-figma-phong-giao-dich.md` §6 xác nhận đây là dữ liệu thật từ Figma gốc, giữ nguyên không sửa. Sau fix: **100/100 APPROVED, G1 PASS** (không trần Direct-mode vì dùng Agent tool thật). Chi tiết đầy đủ: `11_tc-review/review-report-v1.4-PHONGGIAODICH.md` §Recheck — 2026-08-06.
>
> **✅ Update 2026-08-06 (3) — Regenerate sau `/analyze-requirements --update` "Xem chỉ đường mobile mở app, khác web mở tab mới":** sửa nội dung 2 TC (`TC_09.36` mobile bottom-sheet chính, `TC_09.38` mobile khi không lấy được vị trí) — đổi "mở Google Maps tab mới" → "mở APP chỉ đường" cho nhánh mobile, desktop (`TC_09.35`/`TC_09.37`) không đổi. Không đổi số lượng TC (vẫn 51), không đổi ID nào. Áp dụng đồng thời fragment + TC-MASTER (+2 alias), recalc lại: 0 lỗi công thức mới, Summary Tổng vẫn 539. Nội dung TC giữ sạch, không chèn ghi chú (MODIFIED...) theo yêu cầu trước đó của user.
>
> **✅ Update 2026-08-06 (2) — Fix theo yêu cầu user "bỏ note (MODIFIED...) trong ngoặc đi, không cần ghi vào":** đã dọn sạch mọi ghi chú dạng `(MODIFIED 2026-08-06 — ...)`/`(MODIFIED 2026-08-06, DOC-v1.4-13)` khỏi cột Expected Result của 6 TC vừa sửa (`TC_09.4`/`TC_09.10`/`TC_09.11`/`TC_09.24`/`TC_09.28`/`TC_09.29`/`TC_09.32` theo ID mới) + xoá hẳn Remark editorial ở TC reassigned (`TC_09.11`, trước đó ghi "Reassigned từ REQ-002...") — nội dung TC giờ chỉ còn phần mô tả hành vi thật, không lẫn changelog. Áp dụng đồng nhất cả fragment lẫn TC-MASTER (+2 alias). Verify LibreOffice recalc lại: 51 TC không đổi, 0 lỗi công thức mới, Summary Tổng vẫn 539.
>
> ✅ `/generate-tc --regenerate --module PHONGGIAODICH` đã chạy (2026-08-06, REGENERATE TARGETED sau `/analyze-requirements --update` với `DOC-v1.4-13`). **53 TC → 51 TC** (High:11/**Medium:17/Low:23** — *số sửa 2026-08-07 (2) khi fix W1 `/health-check` run #9: dòng này trước ghi "Medium:16/Low:24" **sai**, đếm thật trên `fragments/TC-PHONGGIAODICH-v1.4.xlsx` là Medium 17/Low 23*; trước đó High:12/Medium:17/Low:24). Thay đổi: (1) **Xoá 2 TC** ứng với SC-003/004 (DEPRECATED — dropdown Phường/Xã bị bỏ khỏi UI). (2) **1 TC reassign** từ cluster SC-003 (cũ: "chỉ chọn Tỉnh/Thành, không chọn Phường/Xã" — Technique DT-rule2) sang REQ-PHONGGIAODICH-001/SC-001 (nay là hành vi filter DUY NHẤT, không còn cần khung "cascading rule", bỏ tag DT). (3) **4 TC sửa nội dung** (không đổi số lượng): TC "default block Tìm kiếm cửa hàng" (2 dropdown→1), TC "Address container" (bỏ bước chọn Phường/Xã), TC card ví dụ + TC trạng thái "Đã đóng cửa" (bổ sung "Thứ [X]" sau giờ mở cửa) — 2 TC BVA giờ mở/đóng cửa cũng cập nhật (chỉ nhánh assert "Đã đóng cửa", nhánh "Đang mở" không đổi). **Kỹ thuật thực hiện:** tránh dùng `openpyxl.Worksheet.delete_rows()` trực tiếp — lần thử đầu gây **mất dữ liệu âm thầm** (1 TC row bị rỗng hoàn toàn ở cột C-I sau shift, chỉ còn sót Req ID cột B) do thao tác unmerge block-header **sau** khi shift thay vì **trước** — merged cell chặn ghi đè khiến dòng đích bị bỏ qua giữa chừng. Đã tự phát hiện qua diff trước/sau (không tin merge tự động của `delete_rows()`), rollback từ backup, làm lại bằng cách: unmerge 5 block-header range trước → tự capture+ghi đè giá trị thủ công (không dùng `delete_rows`) → regenerate formula cột A theo COUNTA → remerge block-header tại vị trí mới (-2 row). Verify LibreOffice headless recalc: TC ID liên tục `TC_09.1`..`TC_09.51` (0 gap), 0 lỗi công thức mới ở fragment (2 lỗi `#NAME?` pre-existing tại I3/C4 không đổi — do fragment đứng riêng, thiếu sheet Summary), 13 DataValidation nguyên vẹn, 27 merged range khớp đúng số gốc. **Coverage Matrix đồng bộ:** xoá 2 row SC-003/004, SC-001 Total TCs 2→3 (note TC reassign), SC-027 cột B3(DT) đổi N/A (cascading cluster đã collapse), Total scenarios 29→27, Total TCs 53→51, B3 breakdown 9→5. **⚠️ Phát hiện + sửa drift tài liệu:** §0/§10 (bản trước lần sửa này) từng ghi "Chưa consolidate vào TC-MASTER v1.4" cho module này — **SAI, đã lỗi thời**. Đối chiếu `03_test-cases/v1.4/CHANGELOG.md` xác nhận PHONGGIAODICH **đã được consolidate vào TC-MASTER-v1.4 từ 2026-07-31 (3)** (cùng đợt với INET_FULLFLOW), tồn tại dưới dạng sheet `PHONGGIAODICH` + `Coverage Matrix - PHONGGIAODICH` trong `TC-MASTER-v1.4.xlsx`/`ISC_ecp_v1.4_TC_v1_R1.xlsx`/`03_test-cases/TC-MASTER-LATEST.xlsx` — chỉ riêng dòng log GENERATE gốc trong file này (viết trước khi consolidate xảy ra) chưa từng được cập nhật lại sau đó. Verify trước khi sửa: diff byte-for-byte 2 sheet trong TC-MASTER vs fragment gốc = **identical 100%**, nên **áp dụng đồng nhất cùng 1 script sửa cho cả 2 nơi** (fragment + trực tiếp trong TC-MASTER). Verify LibreOffice headless recalc riêng cho TC-MASTER (19 sheet): **0 lỗi công thức tuyệt đối** (Summary sheet có sẵn → 2 lỗi `#NAME?` trên tự resolve, không còn), RTM/Dashboard/Summary tự động cập nhật đúng qua COUNTIF/COUNTIFS/INDIRECT có sẵn (không sửa tay) — RTM REQ-PHONGGIAODICH-001 3→4, REQ-002→0 (giữ row theo convention REQ deprecated), RTM Tổng 562→560, Summary Tổng workbook 541→539 (High 246→245/Medium 224→223/Low 71). md5 khớp 100% giữa 3 alias master sau khi lưu đè cả 3. **Next:** `/review-tc --module PHONGGIAODICH --recheck` (review 85/100 CONDITIONAL cũ, 2026-07-30, nay STALE cho các TC vừa đổi). Trước đó: 2026-07-30, REGENERATE FULL — thay thế hoàn toàn log GENERATE gốc bên dưới, giữ lại làm lịch sử). Comprehensive mode (Tier B techniques): 29 SC active → **53 TC** (baseline 1-1 mapping 29 + 24 TC derived từ kỹ thuật B1 EP/B2 BVA/B3 DT/B6 EG — B4 ST/B5 PW/B7 CRUD/B8 CEG đều N/A cho module này, lý do log đầy đủ trong sheet `Coverage Matrix`: không có multi-step lifecycle nào user-triggered, không có ≥3 tham số nhân, không có persistent-entity CRUD do end-user, không có logic >16 rule). Rebuild toàn bộ sheet từ template (không patch từng dòng — do khối Modal bị xoá hẳn + tỷ lệ thay đổi quá lớn). **Bỏ hẳn Block "Modal Địa chỉ hành chính cũ"** (SC-018/019/020 deprecated) + SC-028 deprecated (không viết TC). Cấu trúc mới: 1 Screen × 7 Block (Header/Navigation & Breadcrumb 3 · Khối tìm kiếm cửa hàng 22 [9 baseline + DT-rule2 + EP-partition + EG 10-pattern + BVA-1char] · Danh sách cửa hàng 9 [4 baseline + BVA-boundary + BVA giờ hoạt động ×4] · Bản đồ vị trí cửa hàng 13 [7 baseline + BVA N=0/N=1 + DT mobile-denied + EP state-switch + EG rapid-toggle] · Bố cục trang & Responsive 3 · Khối USP 1 · Footer 3 [2 baseline + EG multi-accordion]) = 53 TC (High:12/Medium:17/Low:24, Group Functional:37/UI:16). **+Sheet `Coverage Matrix`** (29 SC × 8 technique cột, Total TCs col L sum = 53 khớp đúng). Field/Column completeness (Step 3b) re-audit: mọi nhóm field vẫn đủ TC riêng (card cửa hàng SC-007, info-card SC-012/013, USP SC-022, header SC-023/024, footer SC-025) — 0 gap mới. **3 bug tự phát hiện + fix trong lúc build** (ghi lại để tránh tái phạm lần sau): (1) `ws.cell(value=None)` là no-op trong openpyxl (None = "giữ nguyên" chứ không phải "xoá") — content mẫu của template (Round data N-AL) bị sót lại, phải sửa sang `ws.cell(...).value = None` (attribute assignment) mới xoá thật; (2) `copy_worksheet()` KHÔNG copy DataValidation — phải tự tay `deepcopy` + re-attach 8 DV gốc của template sau khi copy sheet; (3) row 18 vẫn nằm ngoài range mặc định DV của template (`8:17,19:502`, lặp lại đúng gap đã ghi nhận trước đây ở lần GENERATE đầu) — đã bổ sung thủ công 5 DV (D/E/J/K/L) cho đúng row 18 trong layout mới. Verify LibreOffice headless recalc: TC ID liên tục `TC_09.1`..`TC_09.53`, 0 lỗi công thức, 0 leftover Round data, DV đủ 13 object (8 gốc + 5 vá row18). **Chưa consolidate vào TC-MASTER v1.4** (fragment độc lập, chờ quyết định consolidate). **Next:** `/generate-tc --sync` hoặc `--consolidate` (tùy chọn), rồi `/review-tc --version v1.4 --module PHONGGIAODICH --mode comprehensive` (chưa từng review-tc cho module này).

| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.4-13 | 2026-08-06 | 51 | fragments/TC-PHONGGIAODICH-v1.4.xlsx | High:11, Medium:16, Low:24 | comprehensive (regenerate targeted) | B1, B2, B3(giảm), B6 | ✅ **100/100 APPROVED** (Agent mode thật qua Agent tool, không cap Direct-mode — recheck 2026-08-06, fix 3/3 finding thật [1 finding "F2" ban đầu nghi vấn đã verify là false positive]: F1 stale Phường/Xã reference ở TC_09.42/43, F3 precondition thiếu kiểm soát thời gian ở TC_09.24, F4 Coverage Matrix cột M lệch dòng, F5 priority lệch TC_09.38. Report: `11_tc-review/review-report-v1.4-PHONGGIAODICH.md` §Recheck — 2026-08-06) |
| DOC-v1.4-10 + DOC-v1.4-11 + DOC-v1.4-12 + chat user | 2026-07-30 | 53 | fragments/TC-PHONGGIAODICH-v1.4.xlsx | High:12, Medium:17, Low:24 | comprehensive | B1, B2, B3, B6 | ✅ 85/100 CONDITIONAL (raw 100/100 sau fix 4/4 Minor 2026-07-30 (2) — trần Direct-mode fallback, 0 Critical/Major/Minor còn treo, 2 Info ghi nhận) |
| ~~DOC-v1.4-10~~ (superseded) | 2026-07-30 | ~~31~~ | ~~fragments/TC-PHONGGIAODICH-v1.4.xlsx~~ | ~~High:13, Medium:12, Low:6~~ | ~~standard~~ | ~~N/A~~ | ⏳ (bản GENERATE gốc, đã bị REGENERATE thay thế hoàn toàn cùng ngày) |
