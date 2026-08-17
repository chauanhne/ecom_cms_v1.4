# MEMORY — Analyze Requirements Output — v1.4 (module FPTID — Đăng nhập/Đăng xuất qua FPT ID)

> Tạo bởi: skill analyze-requirements (DELTA mode — module MỚI, độc lập, không thuộc subsystem CMS admin v1.4 root, không thuộc INET-FULLFLOW/PHONGGIAODICH)
> Cập nhật lần cuối: 2026-08-03 — khởi tạo lần đầu (yêu cầu bằng lời qua chat + 1 screenshot)
> Parent version: — (module hoàn toàn mới, chưa từng có REQ/SC/TC nào trong project ecp)
> ⚠️ Đặt trong sub-folder `02_analyze-requirements/v1.4/fptid/` để KHÔNG ghi đè CMS (v1.4 root) / INET-FULLFLOW / PHONGGIAODICH.

## 0. Version Context
- **Version:** v1.4 — module **FPTID** (Đăng nhập/Đăng xuất qua FPT ID — Single Sign-On)
- **Parent:** — (module hoàn toàn mới, 0 REQ/SC/TC nào tồn tại trước đây trong ecp)
- **Delta type:** Minor (bổ sung 1 module mới vào version v1.4 hiện tại — không sửa đổi REQ/SC nào đã có của CMS/INET-FULLFLOW/PHONGGIAODICH/v1.0/v1.3)
- **Input folder:** `00_input/v1.4/FPTID/`
- **Shared docs applied:** Không
- **Analysis mode:** DELTA (thêm module mới vào version đang active, theo đúng pattern đã dùng cho PROMO/VOU/CO/CAM/PKG ở v1.3 và INET-FULLFLOW/PHONGGIAODICH ở v1.4)

## 1. Project Overview
- **Dự án:** ecp — chức năng Đăng nhập/Đăng xuất qua **FPT ID** (Single Sign-On, hệ thống định danh dùng chung của FPT, nằm NGOÀI phạm vi kiểm thử ecp) trên website khách hàng.
- **Mô tả:** Web ecp mới bổ sung khả năng đăng nhập tài khoản FPT ID. Click nút "Đăng nhập" trên header điều hướng khách hàng sang màn hình login của FPT ID (black-box, hệ thống khác — theo đúng chỉ đạo PM, KHÔNG kiểm thử giao diện/luồng nội bộ màn login đó). Sau khi xác thực thành công tại FPT ID và quay lại web ecp: (1) hiển thị đúng thông tin (profile) của tài khoản đang đăng nhập, (2) duy trì trạng thái đăng nhập khi reload trang (session persistence), (3) chức năng Đăng xuất phải chấm dứt hoàn toàn session ("văng session"), không chỉ ẩn UI.
- **Môi trường:** STG — `https://staging.tongdaiwifi.vn/` (cùng site khách hàng đã dùng cho COMMON/UF/INET/AP/CAM/CO/VOU/EXTRA/PHONGGIAODICH). Màn hình login thật của FPT ID là hệ thống ngoài, domain khác — **out of scope kiểm thử giao diện** theo đúng chỉ đạo PM (chỉ coi là 1 external redirect, verify quay lại đúng chỗ + đúng kết quả).

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-17 | `00_input/v1.4/FPTID/Screenshot From 2026-08-03 16-56-17.png` + yêu cầu bằng lời của PM (chat trực tiếp, 2026-08-03) | Screenshot UI (header, trạng thái CHƯA đăng nhập) + verbal requirement (KHÔNG có file URD dạng văn bản) | 2026-08-03 | Analyzed | FPTID |

> **req_notation:** none (không có tài liệu đánh số FR/VR/AC — toàn bộ yêu cầu bằng lời qua chat + 1 screenshot; định vị theo mô tả ảnh/chat trực tiếp).

**⚠️ Lưu ý về độ đầy đủ nguồn (đọc trước khi dùng):** đây là bộ REQ/SC **mỏng nhất** trong project tính tới thời điểm này — không có URD/wireframe/Figma chính thức nào cho màn hình "đã đăng nhập" (profile widget, nút Đăng xuất). Screenshot duy nhất cung cấp (`DOC-v1.4-17`) chỉ chụp lại header ở trạng thái **CHƯA đăng nhập** và bản thân ảnh đó **KHÔNG thấy rõ nút "Đăng nhập"** trong vùng crop (xem C-FPTID-001). Toàn bộ REQ/SC bên dưới được viết theo đúng phạm vi PM đã chốt bằng lời (4 gạch đầu dòng: redirect FPT ID / hiển thị đúng profile / giữ login qua reload / văng session khi logout), KHÔNG suy diễn thêm field/UI cụ thể ngoài phạm vi đó. Nhiều chi tiết UI (vị trí nút, field hiển thị trong profile, vị trí nút Đăng xuất) cần xác nhận khi vibe-test trên STG thật.

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| FPTID | DOC-v1.4-17 | 5 | 8 | 8 | 0 | 0 | 0 | 5 | 3 | 0 | Medium |

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-FPTID-001 | Click "Đăng nhập" điều hướng sang màn login FPT ID | FPTID | DOC-v1.4-17 | P1 | Functional | NEW | ✅ TC_10.1 | ✅ PASS | 2026-08-11 |
| SC-FPTID-002 | Đăng nhập thành công hiển thị đúng profile tài khoản | FPTID | DOC-v1.4-17 | P1 | Functional | NEW | ✅ TC_10.2 | ⚠️ PASS (flaky lần đầu FAIL 3/3, rerun PASS) | 2026-08-11 |
| SC-FPTID-003 | Reload trang sau khi đăng nhập vẫn giữ trạng thái đăng nhập | FPTID | DOC-v1.4-17 | P1 | Functional | NEW | ✅ TC_10.3 | ✅ PASS | 2026-08-11 |
| SC-FPTID-004 | Đăng xuất thành công — UI trở về trạng thái chưa đăng nhập | FPTID | DOC-v1.4-17 | P1 | Functional | NEW | ✅ TC_10.4 | ✅ PASS | 2026-08-11 |
| SC-FPTID-005 | Sau đăng xuất, reload trang — session không tự phục hồi | FPTID | DOC-v1.4-17 | P1 | Functional | NEW | ✅ TC_10.5 | ✅ PASS | 2026-08-11 |
| SC-FPTID-006 | Đăng nhập tài khoản FPT ID khác sau khi đã đăng xuất — profile cập nhật đúng, không dính cache tài khoản cũ | FPTID | DOC-v1.4-17 | P2 | Functional | NEW | ✅ TC_10.6 | ✅ PASS | 2026-08-11 |
| SC-FPTID-007 | Hủy/đóng luồng đăng nhập giữa chừng tại màn FPT ID | FPTID | DOC-v1.4-17 | P2 | Negative | NEW | ✅ TC_10.7 | ✅ PASS | 2026-08-11 |
| SC-FPTID-008 | Đăng xuất rồi bấm Back trình duyệt — không hiển thị lại trạng thái đăng nhập cũ | FPTID | DOC-v1.4-17 | P2 | Negative | NEW | ✅ TC_10.8 | ✅ PASS | 2026-08-11 |

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

#### REQ-FPTID-001 — Nút "Đăng nhập" điều hướng sang màn hình login FPT ID (external SSO redirect)

**Source Quote:**
> "click Đăng nhập điều hướng qua màn hình login (FPT id) không cần quan tâm giao diện vì đây là hệ thông khác"

**Source Location:** `Chat trực tiếp với PM (user), 2026-08-03 — kèm ảnh DOC-v1.4-17`

**Analyst Note:** PM chỉ định rõ: nút "Đăng nhập" trên web ecp là entry point, khi click sẽ điều hướng (redirect) sang màn hình đăng nhập của hệ thống FPT ID — một hệ thống KHÁC, ngoài phạm vi ecp. Theo đúng chỉ đạo, KHÔNG viết SC kiểm thử giao diện/luồng nhập liệu bên trong màn login FPT ID (coi là black-box). Ảnh `DOC-v1.4-17` chụp lại header web ở trạng thái CHƯA đăng nhập nhưng **không thấy rõ nút "Đăng nhập"** trong vùng crop cung cấp (chỉ thấy logo, menu "Sản phẩm dịch vụ/Tin tức/Đặc quyền hội viên/Thanh toán & hỗ trợ", chọn "Hồ Chí Minh") → xem C-FPTID-001 (vị trí nút chưa xác nhận).

#### REQ-FPTID-002 — Đăng nhập thành công hiển thị đúng profile tài khoản đang đăng nhập

**Source Quote:**
> "PM chỉ cần quan tâm login thành công hiển thị đúng profile của account đang login là được"

**Source Location:** `Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Đây là tiêu chí nghiệm thu cốt lõi #1 do PM chốt: sau khi hoàn tất luồng xác thực tại FPT ID và quay lại ecp, thông tin hiển thị (profile) trên web PHẢI khớp đúng với tài khoản vừa đăng nhập — không hiển thị sai/nhầm account, không hiển thị rỗng/loading treo. Chưa có đặc tả field-level cụ thể profile gồm những gì (tên/avatar/SĐT/email...) → C-FPTID-002 (non-blocking, cần xác nhận khi vibe-test — SC viết theo tiêu chí "đúng" nói chung, không giả định field cụ thể).

#### REQ-FPTID-003 — Phiên đăng nhập được duy trì qua reload trang (session persistence)

**Source Quote:**
> "reload giữ login"

**Source Location:** `Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Tiêu chí nghiệm thu cốt lõi #2: F5/reload trang sau khi đã đăng nhập không được làm mất trạng thái đăng nhập — session phải được lưu bền (cookie/token/localStorage tùy implementation) và tự động khôi phục trạng thái UI đã đăng nhập khi trang load lại, không bắt user đăng nhập lại. Cơ chế lưu trữ cụ thể chưa rõ → C-FPTID-006 (non-blocking).

#### REQ-FPTID-004 — Đăng xuất thành công chấm dứt hoàn toàn session ("văng session")

**Source Quote:**
> "logout thành công, văng seesion"

**Source Location:** `Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Tiêu chí nghiệm thu cốt lõi #3 (giữ nguyên chính tả gốc "seesion" = "session"): đăng xuất phải thực sự vô hiệu hóa/xóa session ("văng" = kick out hoàn toàn), không chỉ đổi UI về trạng thái ẩn nút. Diễn giải thành 2 khía cạnh kiểm thử độc lập: (a) UI ngay sau khi bấm Đăng xuất phải phản ánh đúng trạng thái chưa đăng nhập (SC-FPTID-004); (b) session thực sự đã bị hủy phía client/server, không tự phục hồi khi reload hoặc back (SC-FPTID-005/008) — quan trọng vì 1 lỗi thường gặp là logout chỉ ẩn UI trong khi cookie/token vẫn còn sống (giả logout, rủi ro bảo mật — xem RISK-FPTID-02).

#### REQ-FPTID-005 — Luồng đăng nhập bị hủy/gián đoạn giữa chừng không gây lỗi cho web ecp

**Source Quote:** *(Implicit — no direct quote)*

**Source Location:** `Chat trực tiếp với PM (user), 2026-08-03 (suy luận từ phạm vi 4 gạch đầu dòng đã chốt)`

**Analyst Note:** PM không đề cập trực tiếp case này, nhưng đây là 1 negative path bắt buộc theo nguyên tắc "mỗi requirement cần ≥1 negative scenario nếu applicable" khi đã có 1 luồng redirect external (REQ-FPTID-001) — người dùng hoàn toàn có thể đóng tab/back/hủy giữa chừng tại màn FPT ID trước khi hoàn tất xác thực. Web ecp cần xử lý hợp lý (không crash, không treo loading vô hạn, không tự nhận là đã đăng nhập) khi quay lại mà không có kết quả xác thực thành công. Cơ chế redirect-back cụ thể (URL callback, error param...) chưa rõ → C-FPTID-007 (non-blocking).

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| FPTID | DOC-v1.4-17 | Tài khoản FPT ID (black-box, chỉ cần ≥2 account hợp lệ khác nhau để verify profile mapping) | 2 (Account A, Account B) | N/A (form đăng nhập thuộc hệ thống ngoài — out of scope) | Không |

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-FPTID-001 | REQ-FPTID-001 | DOC-v1.4-17 | Vị trí/hình thức chính xác nút "Đăng nhập" trên header — không thấy trong vùng crop screenshot cung cấp | — | Open (non-blocking) | — | Cần vibe-test STG xác nhận vị trí thật trước khi automate locator |
| C-FPTID-002 | REQ-FPTID-002 | Chat PM | "Đúng profile" gồm field cụ thể nào (tên/avatar/SĐT/email...)? | — | Open (non-blocking) | — | SC-FPTID-002/006 viết theo tiêu chí "đúng/khớp account" chung, chưa assert field cụ thể |
| C-FPTID-003 | REQ-FPTID-002 | Chat PM | Vị trí/cơ chế nút "Đăng xuất" khi đã đăng nhập (dropdown từ avatar? menu riêng?) chưa rõ | — | Open (non-blocking) | — | SC-FPTID-004 assert hành vi chức năng, chưa assert vị trí UI cụ thể |
| C-FPTID-004 | REQ-FPTID-001 | Chat PM | Sau đăng nhập thành công, web ecp redirect quay lại trang nào (trang đang đứng trước đó, hay luôn về trang chủ)? | — | Open (non-blocking) | — | SC-FPTID-002 chưa assert đích redirect cụ thể |
| C-FPTID-005 | REQ-FPTID-004 | Chat PM | Sau đăng xuất, redirect về đâu? | — | Open (non-blocking) | — | SC-FPTID-004 chưa assert đích redirect cụ thể |
| C-FPTID-006 | REQ-FPTID-003 | Chat PM | Cơ chế lưu session (cookie/localStorage/JWT, thời hạn) chưa rõ | — | Open (non-blocking) | — | Ảnh hưởng cách verify "văng session" thật sự (server-side invalidate vs client-only clear) — SC-FPTID-005/008 |
| C-FPTID-007 | REQ-FPTID-005 | Chat PM | Hành vi khi xác thực tại FPT ID thất bại/lỗi (không phải chủ động hủy) — web ecp có hiển thị thông báo lỗi riêng không? | — | Open (non-blocking) | — | SC-FPTID-007 hiện chỉ cover case hủy chủ động, chưa cover case lỗi xác thực |
| C-FPTID-008 | REQ-FPTID-004 | — (chưa được PM đề cập) | Multi-tab/multi-window: đăng xuất ở 1 tab có tự động đăng xuất các tab khác đang mở cùng session không? | — | Open (non-blocking) | — | Ngoài phạm vi 4 tiêu chí PM đã chốt — ghi nhận để BA/QC cân nhắc bổ sung sau, KHÔNG tạo SC mới cho tới khi được xác nhận thuộc scope |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-FPTID-001 — Vị trí nút "Đăng nhập" trên header

**Source Quote (ambiguous):** *(ảnh — không phải text)* — screenshot `DOC-v1.4-17` chỉ hiển thị: logo FPT Telecom, tab "Khách hàng cá nhân"/"Khách hàng doanh nghiệp", chọn vị trí "Hồ Chí Minh", menu "Sản phẩm dịch vụ / Tin tức / Đặc quyền hội viên / Thanh toán & hỗ trợ". KHÔNG thấy nút "Đăng nhập" hay icon tài khoản trong vùng crop.

**Source Location:** `DOC-v1.4-17 — Screenshot From 2026-08-03 16-56-17.png (toàn bộ ảnh, vùng header)`

**Analyst Note:** Ảnh chỉ chụp phần header trên cùng của trang chủ, có thể nút "Đăng nhập" nằm ở vùng bị cắt/ẩn sau icon khác không lọt vào khung chụp, hoặc chỉ xuất hiện khi cuộn/tương tác. Cần vibe-test trên STG thật để xác nhận vị trí chính xác trước khi viết automation locator — không blocking việc viết TC draft (TC vẫn assert được hành vi chức năng "click nút Đăng nhập → redirect FPT ID" mà không cần biết chính xác selector).

#### C-FPTID-002 — Field cụ thể của "profile" hiển thị sau khi đăng nhập

**Source Quote (ambiguous):**
> "hiển thị đúng profile của account đang login"

**Source Location:** `Chat trực tiếp với PM (user), 2026-08-03`

**Analyst Note:** Cụm "đúng profile" không liệt kê field cụ thể (tên? avatar? SĐT? email?) — có thể PM muốn nói chung "không hiển thị sai/nhầm tài khoản" chứ chưa quan tâm chi tiết field nào. Non-blocking: SC-FPTID-002/006 viết theo hướng "profile hiển thị khớp đúng tài khoản đang đăng nhập" (generic), sẽ cụ thể hóa field khi vibe-test quan sát UI thật hoặc khi PM/BA bổ sung.

## 7. Automation Context (nếu có)
- N/A — chưa có scan-source-code cho module này.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.4/fptid/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_analyze-requirements/v1.4/fptid/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_analyze-requirements/v1.4/fptid/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_analyze-requirements/v1.4/fptid/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
> Header khớp generate-tc (Mode + Techniques cols, added 2026-05-29). Mode ∈ standard/comprehensive/selective; Techniques = N/A (standard) hoặc danh sách B-ID (B1..B8). Priority = breakdown P1/P2/P3 (generate-tc ghi); Review Status (review-tc ghi: ⏳/✅/score).

| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.4-17 | 2026-08-03 | 8 | `fragments/TC-FPTID-v1.4.xlsx` (sheet `Test Cases`, Mã CN `TC_10`, tiếp nối `TC_09` PHONGGIAODICH) | High:5, Medium:3, Low:0 | standard | N/A | ⏳ |

## 10. Vibe Test Log

| Run ID | Ngày | Scope | Kết quả | Ghi chú |
|--------|------|-------|---------|---------|
| VR-019 | 2026-08-11 | 8 TC (TC_10.1..10.8) | **8/8 PASS (kết quả cuối)** | **COMPLETED, với 1 finding flaky cần theo dõi.** Lượt 1: TC_10.2 FAIL 3/3 lần — login nhập đúng OTP (Account A 0964633310) nhưng callback trả về **HTTP ERROR 500** (`chrome-error://`, title "staging.fpt.vn"), chặn 5 TC phụ thuộc. Theo yêu cầu user, đã thử đổi sang `https://beta.fpt.vn/` nhưng domain này SSO redirect sang `accounts.fpt.vn` (không phải `-stag`, nghi production) nên OTP test `123456` bị từ chối — không dùng được, quay lại `uat.fpt.vn`. **Lượt 2 (rerun toàn bộ 8 TC theo yêu cầu user, session mới, ~1.5h sau):** TC_10.2 PASS — login thành công, redirect đúng, profile "CAO VAN KHANG" hiển thị đúng. Toàn bộ 8 TC chạy tiếp PASS hết, gồm cả TC_10.6 (login Account B 0338327090 → profile "NGUYỄN VĂN VẬN", không dính cache Account A). **⚠️ Kết luận: HTTP 500 là lỗi FLAKY/transient ở callback SSO, không phải deterministic 100%** — không nên coi module đã ổn định tuyệt đối, khuyến nghị theo dõi thêm ở các lần regression sau; nếu tái hiện thường xuyên cần log bug P1 kèm bằng chứng cả 2 lượt. **Phát hiện mới ngoài REQ:** (1) modal "Chọn hình thức đăng nhập" (VNeID/FPT ID) xuất hiện giữa bước redirect — chưa có trong REQ-FPTID-001; (2) domain SSO thật = `accounts-stag.fpt.vn` (khác cả `uat.fpt.vn` lẫn `staging.tongdaiwifi.vn`); (3) dropdown tài khoản gồm tên + "Thông tin tài khoản" + "Đăng xuất". **⚠️ Base URL cuối cùng dùng cho 8 PASS = `https://uat.fpt.vn/`** (khác domain chính thức `staging.tongdaiwifi.vn` trong `environments.md`) — cần BA/QC xác nhận domain chính thức. Chi tiết: `08_test-runs/vibe/VR-019-2026-08-11/vibe-report.md`. **Next:** cân nhắc automation với retry-check cho TC_10.2 để phát hiện sớm nếu flaky tái diễn; xác nhận domain chính thức; bổ sung REQ modal chọn hình thức đăng nhập khi `/analyze-requirements --update`. |
