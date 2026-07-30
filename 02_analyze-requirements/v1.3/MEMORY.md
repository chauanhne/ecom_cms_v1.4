# MEMORY — Analyze Requirements Output — v1.3

> Tạo bởi: skill analyze-requirements (Mode DELTA)
> Cập nhật lần cuối: 2026-07-17 — UPDATE (BA chốt 3 quyết định qua chat sau vibe-test VR-018, đóng BUG-005/009/013): **C-PROMO-016 SUPERSEDED bởi C-PROMO-011** (Gói tính cước mặc định thực tế là RỖNG — KHÔNG phải "luôn luôn Trả trước" như C-PROMO-016 từng khẳng định; BA xác nhận rỗng là đúng thiết kế) → SC-PROMO-032 Expected Result sửa lại; **REQ-PROMO-019 rule chu kỳ trùng đổi từ "ẩn/disable real-time" sang "validate khi bấm Lưu"** (message chuẩn = "Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần.", THAY THẾ message cũ trong TC-PROMO-034 — TC-PROMO-034 DEPRECATED hẳn) → SC-PROMO-033 Expected Result sửa lại; **SC-PROMO-009 Enter-to-search chỉ áp dụng cho ô "Lọc theo gói bán" (free-text)**, KHÔNG áp dụng cho 4 filter dropdown/multi-select còn lại — xác nhận đây là hành vi chuẩn nhất quán toàn hệ thống, không phải bug. Chi tiết resolution: `05_bug-reports/BUG-005/009/013-*.md` mục "✅ Resolution — BA chốt 2026-07-17". (Trước 2026-07-07 (3) — UPDATE (QC cung cấp bằng lời qua chat, 3 điểm mới): **C-PROMO-014 RESOLVED** (bỏ hẳn error message "Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác." → **REQ-PROMO-020/SC-PROMO-034 DEPRECATED**, hành vi chuẩn = ẩn option chu kỳ đã chọn khỏi dropdown, đã có sẵn ở REQ-PROMO-019/SC-PROMO-033 nay là nguồn duy nhất); **C-PROMO-015 OPEN (non-blocking)** (tab "Gói bán" load sản phẩm KHÔNG phân biệt Dịch vụ/Thiết bị/Phí — SC-PROMO-029 cập nhật phần LOAD, còn nghi vấn "Phí" chưa từng xuất hiện trong DOC-v1.3-01 và tương tác với rule AND/intersection C-PROMO-007 cần QC/BA xác nhận thêm); **C-PROMO-016 RESOLVED** (Gói tính cước mặc định LUÔN LUÔN "Trả trước" bất kể trạng thái enable/disable theo loại SKU — củng cố REQ-PROMO-018, không đổi hành vi enable/disable). **PROMO vẫn 0 BLOCKER** (1 CL mới non-blocking C-PROMO-015 + 3 CL cũ non-blocking C-PROMO-003/006/013). **⚠️ 54 TC active hiện có cần sync: DEPRECATE TC-PROMO-034, MODIFY TC-PROMO-029 (bỏ phân biệt loại khi load) + TC-PROMO-032 (note "luôn luôn" default).** (Trước 2026-07-07 (2) — UPDATE (QC xác nhận trả lời cho ghi chú DOC-v1.3-06 `update ngay 0707.odt`): C-PROMO-011 RESOLVED (Gói tính cước + Chu kỳ = KHÔNG bắt buộc/optional — cột "Y" ở rev.2 sai; để trống = nội dung cả gói bán, REQ-PROMO-034) → SC-PROMO-056 unblocked; C-PROMO-009 RESOLVED (Kênh bán = multi-select, "Dropdown" ở rev.2 ghi sai); C-PROMO-012 RESOLVED (2 tab thật = "Gói bán" + "SKU"; tab 1 KHÔNG đổi tên "SKU Main" như rev.2 từng ghi — SC-PROMO-030 sửa lại); C-PROMO-010 RESOLVED (tab "SKU" để trống, chưa làm — phát triển version sau) → SC-PROMO-057 unblocked; C-PROMO-007 RESOLVED HOÀN TOÀN (QC sửa lại logic hiển thị SKU đa-gói cho Thiết bị Main: AND/intersection — chỉ SKU chung TẤT CẢ gói mới hiện, đảo ngược answer "OR+DISTINCT" 2026-06-23 → SC-PROMO-029 cập nhật); 2026-07-07 (1): DOC-v1.3-06 phát hiện — NEW REQ-PROMO-034/035, +SC-PROMO-056/057, +C-PROMO-011/012/013; 2026-07-03 UPDATE rev.2 URD chính — DEPRECATE SC-031/035/052, MODIFY SC-008/009/027/029/030/043, +SC-053/054/055; 2026-06-29 BA giải đáp C-PROMO-001/002/004/007 RESOLVED; 2026-06-23 gộp SKU OR+DISTINCT; gốc INIT analyze)
> Parent version: v1.0

> **⚠️ Update 2026-07-10 (user review VR-008 → phát hiện PASS SAI của SC-PROMO-032 + mâu thuẫn C-PROMO-011/C-PROMO-016):** Verify trực tiếp DOM combobox "Gói tính cước" (chưa từng click) → `value:""`, `selectedIndex:0` — **mặc định RỖNG**, KHÔNG pre-select "Trả trước" như SC-PROMO-032 khẳng định. C-PROMO-016 (resolved chiều 07/07, "mặc định luôn Trả trước") mâu thuẫn trực tiếp với C-PROMO-011 (resolved sáng cùng ngày, "optional/để trống hợp lệ") — 2 câu trả lời QC cùng ngày chưa từng đối chiếu chéo. SC-PROMO-032 đã bị PASS sai ở VR-007 (dựa "field enable + record cũ có data", không verify pristine default) → nay RE-OPEN, C-PROMO-016 RE-OPENED. **Đã log [BUG-005](../../05_bug-reports/BUG-005-goi-tinh-cuoc-mac-dinh-rong-khong-phai-tra-truoc.md).** Cần BA/QC chốt lại rule thật trước khi sync TC-PROMO-032.
> **✅ RESOLVED 2026-07-17 (BA chốt sau vibe-test VR-018):** mặc định RỖNG là hành vi ĐÚNG theo thiết kế. **C-PROMO-011 thắng, C-PROMO-016 SUPERSEDED** (coi là câu trả lời không chính xác). BUG-005 → Closed (Not a Bug). SC-PROMO-032 Expected Result đã sync lại bên dưới.
>
> **🔴🔴🔴 CRITICAL SECURITY/DATA-INTEGRITY BUG (vibe-test VR-007, 2026-07-10):** Trường **Tag line** và **Nội dung ưu đãi** (Cấu hình nội dung ưu đãi, Tạo mới/Chỉnh sửa) KHÔNG được escape trước khi server nhúng vào khối `<script>` JSON init-data của màn Chỉnh sửa → **Stored XSS (CWE-79)** + hậu quả nghiêm trọng hơn: nếu giá trị chứa `<`, `>`, `"` (đặc biệt `</script>`), **record đó bị hỏng VĨNH VIỄN, không sửa lại được qua UI** (form load trống trơn, mọi lần "Lưu" lại đẻ ra record mới thay vì update). Reproduced 100% trên STG (record id=21). Cần Dev fix escape ngay + bổ sung tính năng Xoá bản ghi (hiện không có). **Đã log chính thức: [BUG-001](../../05_bug-reports/BUG-001-xss-tagline-noi-dung-uu-dai-hong-record-vinh-vien.md)** (P1/Critical, Open). Chi tiết đầy đủ + evidence: `08_test-runs/vibe/VR-007-2026-07-10/vibe-report.md`. **KHÔNG dùng ký tự `<`/`>`/`"` trong Tag line/Nội dung ưu đãi cho automation/test data cho tới khi fix xong.**

> **✅ Update 2026-07-10 (vibe-test VR-005 — PROMO admin, RISK-PROMO-01 RESOLVED):** User cung cấp URL + account admin Product Hub thật (`http://ecp-stag.fpt.net/`) → login + menu "Quản lý nội dung > Ưu đãi gói bán" hoạt động, vibe-test khả thi (không còn blocker môi trường như ghi nhận trước đây). Đã chạy 29/53 TC active (danh sách + tạo mới + 1 phần chỉnh sửa) — 20 PASS, 5 PARTIAL, 1 FAIL minor (TC-018 thiếu chữ "phù hợp"), 3 BLOCKED (cần account/env đặc thù: TC-017/020/021), 1 not observed (TC-022). **3 finding cần BA/Dev xác nhận:** (1) tên 2 tab thực tế trên UI là **"SKU Main"/"SKU Require&Extra"**, KHÔNG khớp với C-PROMO-012 đã chốt 2026-07-07 ("Gói bán"/"SKU") — nghi UI đổi sau ngày chốt hoặc MEMORY cần đồng bộ lại; (2) field lọc cascade trong danh sách tên thật là **"Nhóm dịch vụ"** chứ không phải "SKU" như TC-008 mô tả; (3) form Tạo mới/Chỉnh sửa cột "Sản phẩm" chỉ hiện placeholder tĩnh "Gói", không hiện rõ SKU tự sinh (dù data lưu đúng, verified qua danh sách sau khi lưu — TC-029 PASS gián tiếp). Đã tạo 1 bản ghi test thật trên STG (combo giga 2 + tongdaiwifi) khi verify TC-024 happy path — cân nhắc dọn dẹp nếu cần môi trường sạch. Chi tiết: `08_test-runs/vibe/VR-005-2026-07-10/vibe-report.md`. **Còn ~24 TC chưa test** (TC-026 đầy đủ, 030,031,034~038,040~045,047~053,055~057) — cần vibe-test tiếp.

> **✅ Update 2026-07-10 (vibe-test VR-006 — tiếp VR-005, 17 TC còn lại):** Tổng cộng VR-005+VR-006 = **46/53 TC active PROMO đã có kết quả**. **SC-PROMO-030 re-checked:** vibe-test phát hiện màn Tạo mới/Chỉnh sửa nhiều chỉ hiện 1 dòng chu kỳ trống (không phải 13 dòng như rule cũ C-PROMO-004 2026-06-29) — **QC xác nhận 2026-07-10: rule "default 13 dòng" đã bị BỎ**, hành vi "mặc định 1 dòng, tự thêm" là ĐÚNG theo thiết kế hiện tại → **SC-PROMO-030 = PASS** (không phải FAIL). Các PASS đáng chú ý khác: SC-036/037/038/039 (validation ký tự/số dòng/số chu kỳ đều đúng, có dialog rõ ràng "Tối đa 5 dòng nội dung ưu đãi trên 1 chu kỳ." và "Đã hết chu kỳ khả dụng cho sản phẩm này."), SC-044/048 (Hủy có cảnh báo "Dữ liệu chưa lưu sẽ bị mất."), SC-047/050/051 (Lưu thật xác nhận Người/Thời gian cập nhật + sort đúng; Chỉnh sửa nhiều xác nhận màn CLEAR hoàn toàn không load lại — đúng thiết kế). **BLOCKED/DEVIATION:** SC-055 (tab "SKU Require&Extra" `disabled=true` ở DOM, không thể click để test giữ-data-khi-chuyển-tab), SC-057 (kỳ vọng "click→empty state" nhưng thực tế tab không click được luôn). Còn lại thật sự chưa test: TC-017/020/021/022/045/049 (cần env đặc thù: xoá DB, account phân quyền khác, mock lỗi 500, race-condition 2 session — ngoài khả năng UI-only single-session). Chi tiết: `08_test-runs/vibe/VR-006-2026-07-10/vibe-report.md`.

## 0. Version Context
- **Version:** v1.3
- **Parent:** v1.0
- **Delta type:** Major (phân hệ admin/back-office hoàn toàn mới — không chồng lấn nghiệp vụ v1.0)
- **Input folder:** 00_input/v1.3/Promotion Content/
- **Shared docs applied:** Không
- **Analysis mode:** DELTA (phân tích NEW module; toàn bộ SC v1.0 = CARRIED, khác vùng nghiệp vụ)

## 1. Project Overview
- **Dự án:** ecp — E-commerce Platform / Product Hub
- **Mô tả:** v1.3 đặc tả phân hệ **Quản lý nội dung Ưu đãi gói bán** (back-office Product Hub) — module quản trị cho phép Admin xem danh sách, tạo mới, chỉnh sửa (đơn + hàng loạt) nội dung ưu đãi hiển thị theo gói bán trên các kênh bán (fpt.vn, Hifpt, Tongdaiwifi…), khai báo theo từng sản phẩm thuộc gói và từng chu kỳ thanh toán. Khác hẳn v1.0 (luồng đăng ký dịch vụ + checkout phía khách hàng trên tongdaiwifi.vn).
- **Môi trường:** STG — URL admin Product Hub: **chưa xác định** (v1.0 staging.tongdaiwifi.vn là kênh khách hàng, KHÔNG phải màn admin này) → xem Risk RISK-PROMO-01.

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.3-01 (rev.2) | [Sprint V1.3] Product-Promotion Content _03072026.docx | URD (Word, 4 chức năng + API + ảnh UI Figma) — **bản hiện hành** | 2026-07-03 | Analyzed | PROMO |
| DOC-v1.3-01 (rev.1) | [Sprint V1.3] Product-Promotion Content.docx | URD (Word) — superseded bởi rev.2 | 2026-06-23 | Superseded | PROMO |
| DOC-v1.3-06 | update ngay 0707.odt | Ghi chú UI rời — KHÔNG chính thức (ODT ngắn, 3 đoạn text + 1 ảnh Figma màn Tạo mới) — BA CHƯA đưa vào URD chính DOC-v1.3-01 | 2026-07-07 | Analyzed | PROMO |

> **Delta rev.1 → rev.2 (03/07/2026):** body 737→693 đoạn, comment 49→15 (BA đóng ~34 comment gồm toàn bộ tranh luận banner). Diff tóm tắt: GỠ đi-kèm/Extra + auto-cycle + tab SKU-trong-gói; THÊM unique BR-06 + ẩn kênh đã dùng + SKU cascade + Enter + 2-tab-giữ-data; đổi Kênh bán →Dropdown; gỡ "chỉ đọc" §3.
> **DOC-v1.3-06 (07/07/2026 — informal, pending):** 3 ghi chú rời + 1 ảnh (Tạo mới: Loại gói=Internet, Gói bán=3 chip, Kênh bán=2 chip, tab "Gói bán"[active]/"SKU", bảng Sản phẩm=Gói/Gói tính cước/Chu kỳ/Tag line/Nội dung ưu đãi). File KHÔNG có cấu trúc URD (không §/BR/field-table) — chỉ 3 câu ghi chú tự do. Xem REQ-PROMO-034/035 + C-PROMO-011/012/013.

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| PROMO | DOC-v1.3-01 rev.2 + DOC-v1.3-06 | 35 | 57 | 57 | 6 | 0 | 3 | 22 | 25 | 7 | High |

> **rev.2 (03/07):** cumulative 55 SC (SC-PROMO-001..055). **DEPRECATED = 3** (SC-PROMO-031/035/052 — BA gỡ rule đi-kèm/Extra + auto-cycle + tab SKU-trong-gói). **MODIFIED = 6** (SC-008 cascade SKU, SC-009 +Enter, SC-027 kênh multi-select+ẩn, SC-029 thu hẹp còn Main + logic AND, SC-030 giữ tên tab "Gói bán", SC-043 unique BR-06). **NEW rev.2 = 3** (SC-053 tạo trùng gói+kênh bị chặn, SC-054 ẩn kênh đã có content, SC-055 giữ data khi đổi tab).
> **DOC-v1.3-06 (07/07 — +2 SC, ✅ đã resolve 07/07):** SC-PROMO-056 (rule cả gói bán khi bỏ trống Gói tính cước+Chu kỳ — optional, P2) + SC-PROMO-057 (tab "SKU" = placeholder/empty state, phát triển sau, P3) → **57 cumulative / 54 active** (P1:22 / P2:25 / P3:7). **Cả 2 SC đã unblocked** (C-PROMO-011, C-PROMO-010/012 RESOLVED — QC xác nhận 2026-07-07) — sẵn sàng generate-tc. **52 SC hiện có (đã APPROVED) KHÔNG đổi** ngoại trừ SC-027/029/030 cần sync lại text theo kết luận mới (multi-select, logic AND, tên tab "Gói bán").

> CARRIED (cross-version): toàn bộ 68 SC v1.0 (COMMON/UF/INET/AP/CAM) — vùng nghiệp vụ khách hàng, KHÔNG bị tác động bởi v1.3 → reference `02_analyze-requirements/v1.0/`. Regression v1.3 không bắt buộc test lại (xem MASTER-MEMORY §4 Regression Scope v1.3).

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-PROMO-001 | Load danh sách mặc định (20 bản ghi/trang, sort thời gian cập nhật) | PROMO | DOC-v1.3-01 §1 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-002 | Tìm kiếm chọn nhiều gói bán → chip + highlight + lọc realtime | PROMO | DOC-v1.3-01 §1 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-003 | Tìm kiếm không phân biệt hoa/thường | PROMO | DOC-v1.3-01 §1 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-004 | Popup không tự đóng khi chọn/bỏ chọn; chỉ đóng khi click ngoài | PROMO | DOC-v1.3-01 §1 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-005 | Lọc Loại gói (chọn 1) | PROMO | DOC-v1.3-01 §1 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-006 | Lọc Loại sản phẩm (Dịch vụ/Thiết bị) | PROMO | DOC-v1.3-01 §1 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-007 | Lọc Dịch vụ/Thiết bị (multi-select) | PROMO | DOC-v1.3-01 §1 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-008 | Lọc SKU (multi-select) — SKU lấy theo Subservice + lọc theo Service đã chọn (cascade) | PROMO | DOC-v1.3-01 §1 | P2 | Functional | MODIFIED(rev.2) | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-009 | Lọc kết hợp AND giữa bộ lọc + OR trong cùng bộ lọc + nút Tìm kiếm **hoặc nhấn Enter tại ô "Lọc theo gói bán" (free-text)** — Enter KHÔNG áp dụng cho 4 filter dropdown/multi-select còn lại, xác nhận hành vi chuẩn nhất quán toàn hệ thống (BA chốt 2026-07-17, xem BUG-013 Closed) | PROMO | DOC-v1.3-01 §1 | P1 | Business Rule | MODIFIED(2026-07-17) | ✅ | ✅ PASS (expected sync theo BA 2026-07-17 — hành vi thực tế không đổi, chỉ đổi baseline đúng) | 2026-07-17 |
| SC-PROMO-010 | Phân trang: điều hướng + đổi số bản ghi/trang | PROMO | DOC-v1.3-01 §1 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-011 | Nút Chỉnh sửa (chung) disable mặc định | PROMO | DOC-v1.3-01 §1 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-012 | Chọn ≥1 gói cùng Loại gói → enable Chỉnh sửa → mở màn bulk edit | PROMO | DOC-v1.3-01 §1 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-013 | Chọn gói khác Loại gói → nút Chỉnh sửa không enable/chặn | PROMO | DOC-v1.3-01 §1 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-014 | Checkbox chọn tất cả dòng trang hiện tại | PROMO | DOC-v1.3-01 §1 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-015 | Nút "+ Tạo mới" điều hướng màn Tạo mới | PROMO | DOC-v1.3-01 §1 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-016 | Icon Chỉnh sửa từng dòng → màn Chỉnh sửa đơn | PROMO | DOC-v1.3-01 §1 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-017 | Không có dữ liệu → "Không có dữ liệu" | PROMO | DOC-v1.3-01 §1 | P2 | Functional | NEW | ✅ | 🚫 BLOCKED (env) | 2026-07-15 |
| SC-PROMO-018 | Tìm/lọc không kết quả → "Không tìm thấy kết quả phù hợp" | PROMO | DOC-v1.3-01 §1 | P2 | Functional | NEW | ✅ | ❌ FAIL (minor, unchanged VR-005) | 2026-07-15 |
| SC-PROMO-019 | Bỏ chọn toàn bộ chip/lọc → về toàn bộ danh sách | PROMO | DOC-v1.3-01 §1 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-020 | Không có quyền → "Bạn không có quyền truy cập chức năng này." | PROMO | DOC-v1.3-01 §1 | P2 | Permission | NEW | ✅ | 🚫 BLOCKED (env) | 2026-07-15 |
| SC-PROMO-021 | Lỗi server khi tải danh sách → "Không thể tải dữ liệu. Vui lòng thử lại sau." | PROMO | DOC-v1.3-01 §1 | P3 | Exception | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-022 | Cột SKU hiển thị "—" khi gói không có SKU | PROMO | DOC-v1.3-01 §1 | P3 | UI | NEW | ✅ | ➖ NOT-OBSERVED | 2026-07-15 |
| SC-PROMO-023 | Định dạng datetime dd/mm/yyyy hh:mm (24h) cho Thời gian tạo/cập nhật | PROMO | DOC-v1.3-01 §1 | P3 | UI | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-024 | Tạo mới happy path → Lưu → thông báo thành công → về danh sách | PROMO | DOC-v1.3-01 §2 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-025 | Loại gói lọc Gói bán (cùng loại, đang hoạt động) | PROMO | DOC-v1.3-01 §2 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-026 | Chọn nhiều Gói bán cùng Loại gói (BR-05) | PROMO | DOC-v1.3-01 §2 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-027 | Kênh bán bắt buộc; **multi-select** (C-PROMO-009 RESOLVED 07/07 — "Dropdown" rev.2 là ghi sai); logic AND (chỉ kênh chung mọi gói) | PROMO | DOC-v1.3-01 §2 | P1 | Business Rule | MODIFIED(rev.2) | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-028 | Thiếu trường bắt buộc (Gói bán/Kênh bán) → "Trường này là bắt buộc" | PROMO | DOC-v1.3-01 §2 | P1 | Validation | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-029 | Sinh tự động danh sách Sản phẩm trong gói — **chỉ Dịch vụ Main + Thiết bị Main**; LOAD **không phân biệt Dịch vụ/Thiết bị/Phí** (C-PROMO-015 OPEN 07/07-3, non-blocking); nhiều gói khác config → Thiết bị Main hiển thị theo **AND/intersection** (C-PROMO-007 RESOLVED 07/07 — SỬA từ OR+DISTINCT: chỉ SKU chung TẤT CẢ gói mới hiện, không có → rỗng) | PROMO | DOC-v1.3-01 §2 | P1 | Business Rule | MODIFIED(07/07-3) | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-030 | Tab **"Gói bán"** (C-PROMO-012 RESOLVED 07/07 — KHÔNG đổi tên "SKU Main" như rev.2 từng ghi) hiển thị Dịch vụ Main + Thiết bị Main; ~~mặc định chu kỳ Dịch vụ 1–13 tháng~~ **rule "default 13 dòng" đã BỎ (QC 2026-07-10) — mặc định 1 dòng, tự thêm** | PROMO | DOC-v1.3-01 §2 | P2 | Business Rule | MODIFIED(2026-07-10) | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-031 | ~~Tab "SKU trong gói" hiển thị Thiết bị đi kèm + Main~~ | PROMO | DOC-v1.3-01 §2 | P2 | Business Rule | **DEPRECATED(rev.2)** | ❌ | — | — |
| SC-PROMO-032 | Gói tính cước (Trả trước/Trả sau) enable cho Dịch vụ billing/SA, disable cho Thiết bị; default **RỖNG** (user phải tự chọn Trả trước/Trả sau — C-PROMO-011 thắng, C-PROMO-016 SUPERSEDED, BA chốt 2026-07-17, xem BUG-005 Closed/Not-a-Bug) | PROMO | DOC-v1.3-01 §2 | P2 | Business Rule | MODIFIED(2026-07-17) | ✅ | ✅ PASS (hành vi thực tế = mặc định rỗng, đúng expected mới) | 2026-07-17 |
| SC-PROMO-033 | Chu kỳ: mỗi chu kỳ chỉ được khai báo 1 lần cho 1 (Gói tính cước + Chu kỳ) — **validate khi bấm Lưu** (KHÔNG ẩn/disable dropdown real-time, BA chốt 2026-07-17, xem BUG-009 Closed/Won't-fix), message = "Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."; disable cho Thiết bị | PROMO | DOC-v1.3-01 §2 | P1 | Business Rule | MODIFIED(2026-07-17) | ✅ | ✅ PASS (hành vi thực tế = validate-on-save, đúng expected mới) | 2026-07-17 |
| SC-PROMO-034 | ~~Chu kỳ trùng → "Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác."~~ | PROMO | DOC-v1.3-01 §2 | P1 | Validation | **DEPRECATED(07/07-3)** | ❌ | ⚠️ DEVIATION (TC-MASTER stale) | 2026-07-15 |
| SC-PROMO-035 | ~~Chu kỳ Dịch vụ bổ sung sinh tự động theo Dịch vụ chính~~ | PROMO | DOC-v1.3-01 §2 | P2 | Business Rule | **DEPRECATED(rev.2)** | ❌ | — | — |
| SC-PROMO-036 | Tag line — giới hạn 100 ký tự (BVA) | PROMO | DOC-v1.3-01 §2 | P2 | Validation | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-037 | Nội dung ưu đãi: tối thiểu 1 dòng, tối đa 5 dòng/chu kỳ, nút +/× | PROMO | DOC-v1.3-01 §2 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-038 | Nội dung ưu đãi — max 255 ký tự/dòng (BVA) | PROMO | DOC-v1.3-01 §2 | P2 | Validation | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-039 | Nút "+" thêm chu kỳ — tối đa 36 chu kỳ/Dịch vụ (BVA) | PROMO | DOC-v1.3-01 §2 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-040 | Thu gọn/mở rộng khối chu kỳ | PROMO | DOC-v1.3-01 §2 | P3 | UI | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-041 | Rich text "Mô tả ưu đãi gói trang chi tiết" — formatting + max 2000 ký tự | PROMO | DOC-v1.3-01 §2 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-042 | Rich text "Mô tả thông tin thanh toán" — formatting + max 2000 ký tự | PROMO | DOC-v1.3-01 §2 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-043 | Lưu theo từng gói bán + kênh bán = 1 bản ghi; **unique: chỉ tồn tại 1 bản ghi/cặp gói+kênh** (BR-06 rev.2) | PROMO | DOC-v1.3-01 §2 | P2 | Business Rule | MODIFIED(rev.2) | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-044 | Nút "Hủy" → về danh sách, không lưu | PROMO | DOC-v1.3-01 §2 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-045 | Lỗi hệ thống khi lưu → "Không thể lưu dữ liệu. Vui lòng thử lại sau." | PROMO | DOC-v1.3-01 §2 | P3 | Exception | NEW | ✅ | 🚫 BLOCKED (env) | 2026-07-15 |
| SC-PROMO-046 | Mở Chỉnh sửa đơn — load dữ liệu hiện tại; Gói bán/Loại gói/Kênh bán chỉ đọc | PROMO | DOC-v1.3-01 §3 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-047 | Sửa chu kỳ/tagline/nội dung → Lưu → ghi nhận Người/Thời gian cập nhật + sort lại | PROMO | DOC-v1.3-01 §3 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-048 | Hủy chỉnh sửa có thay đổi chưa lưu → cảnh báo | PROMO | DOC-v1.3-01 §3 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-049 | Bản ghi bị người khác thay đổi → "Dữ liệu đã thay đổi, vui lòng tải lại." | PROMO | DOC-v1.3-01 §3 | P2 | Exception | NEW | ✅ | 🚫 BLOCKED (env) | 2026-07-15 |
| SC-PROMO-050 | Bulk edit: chọn nhiều gói cùng Loại gói → màn clear hết nội dung (không load lại) → ghi đè | PROMO | DOC-v1.3-01 §4 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-051 | Bulk edit chỉ cho phép gói cùng Loại gói; Lưu → ghi nhận cập nhật + sort lại | PROMO | DOC-v1.3-01 §4 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-052 | ~~Chọn nhiều gói: Thiết bị đi kèm + Dịch vụ/Thiết bị bổ sung gộp OR + DISTINCT~~ | PROMO | DOC-v1.3-01 §2 | P1 | Business Rule | **DEPRECATED(rev.2)** | ❌ | — | — |
| SC-PROMO-053 | Tạo trùng cặp (gói bán + kênh bán) đã tồn tại content → bị chặn (unique BR-06 rev.2) | PROMO | DOC-v1.3-01 §2 | P1 | Validation | NEW(rev.2) | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-054 | Kênh bán đã có dữ liệu content cho gói → bị ẩn khỏi dropdown Kênh bán (rev.2) | PROMO | DOC-v1.3-01 §2 | P2 | Business Rule | NEW(rev.2) | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-055 | Chuyển đổi giữa 2 Tab ("Gói bán" / "SKU" — tên đã sửa C-PROMO-012) vẫn giữ nguyên Data đã điền (rev.2) | PROMO | DOC-v1.3-01 §2 | P3 | Functional | NEW(rev.2) | ✅ | 🚫 BLOCKED (env) | 2026-07-15 |
| SC-PROMO-056 | Dòng mặc định (Gói tính cước + Chu kỳ để trống, optional — C-PROMO-011 RESOLVED 07/07) → Nội dung ưu đãi áp dụng cho cả gói bán | PROMO | DOC-v1.3-06 | P2 | Business Rule | NEW(07/07) | ✅ | ✅ PASS | 2026-07-15 |
| SC-PROMO-057 | Tab "SKU" (tab 2, để trống — phát triển sau, C-PROMO-010 RESOLVED 07/07) — click → màn empty state, chưa có chức năng thật | PROMO | DOC-v1.3-06 | P3 | UI | NEW(07/07) | ✅ | 🚫 BLOCKED (env) | 2026-07-15 |

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

> Quote per-REQ ở dưới. Quote justify Given/When/Then per-SC đặt tại `test_scenario_map.md` (nơi generate-tc đọc). Clarification quote ở §6.1. Tất cả Source Quote = verbatim tiếng Việt từ DOC-v1.3-01, KHÔNG dịch.

#### REQ-PROMO-001 — Load danh sách + phân trang mặc định + sắp xếp
**Source Quote:**
> "2. Hệ thống tải và hiển thị danh sách theo trang mặc định (20 bản ghi đầu tiên), sắp xếp theo thời gian cập nhật gần nhất."
> "BR-05: Dữ liệu phân trang, mặc định 20 bản ghi/trang, có điều hướng trang và tùy chọn số bản ghi/trang. BR-06: Danh sách sắp xếp theo Thời gian cập nhật gần nhất."

**Source Location:** `DOC-v1.3-01 §1 · "Xem danh sách nội dung Ưu đãi gói bán" · Basic Flow b2 + Business Rules BR-05/BR-06`

**Analyst Note:** Khi vào màn, tải 20 bản ghi đầu, sort giảm dần theo Thời gian cập nhật. Đây là trạng thái khởi tạo của list — SC-PROMO-001.

#### REQ-PROMO-002 — Tìm kiếm multi-select gói bán + highlight
**Source Quote:**
> "BR-01: Ô tìm kiếm cho phép chọn nhiều gói bán; tìm kiếm theo tên gói bán, không phân biệt hoa thường. BR-02: Gói bán đã chọn phải được highlight tại 2 vị trí: trong popup gợi ý (nền xanh + dấu check) và tại các dòng tương ứng trong bảng kết quả."

**Source Location:** `DOC-v1.3-01 §1 · Business Rules BR-01/BR-02 + field STT 2 "Ô tìm kiếm gói bán"`

**Analyst Note:** Tìm kiếm = multi-select, chip có nút ×, lọc realtime, highlight 2 nơi (popup + dòng bảng), case-insensitive. → SC-PROMO-002, 003.

#### REQ-PROMO-003 — Hành vi popup (chỉ đóng khi click ra ngoài)
**Source Quote:**
> "BR-03: Popup chỉ đóng khi người dùng click ra ngoài vùng điều khiển; thao tác chọn/bỏ chọn không tự đóng popup."

**Source Location:** `DOC-v1.3-01 §1 · Business Rules BR-03` (lặp lại tại field STT 2, 5, 6)

**Analyst Note:** Áp dụng cho mọi multi-select popup (ô tìm kiếm, Dịch vụ/Thiết bị, SKU). → SC-PROMO-004.

#### REQ-PROMO-004 — Bộ lọc kết hợp (AND giữa bộ lọc, OR trong bộ lọc) + nút Tìm kiếm
**Source Quote (rev.2):**
> "BR-04: Các bộ lọc kết hợp với nhau theo logic AND; nhiều giá trị trong cùng một bộ lọc theo logic OR."
> "6. (Tùy chọn) Người quản trị chọn thêm các bộ lọc Loại sản phẩm, Dịch vụ/Thiết bị, SKU → Người dùng click nút Tìm kiếm **hoặc nhấn Enter** hệ thống lọc kết hợp các điều kiện."
> "Bộ lọc \"Dịch vụ/Thiết bị\" … Danh sách giá trị lấy từ Service của SKU"
> "Bộ lọc \"SKU\" … SKU được lấy theo Subservice và được lọc theo Service đã chọn"

**Source Location:** `DOC-v1.3-01 rev.2 §1 · Business Rules BR-04 + Basic Flow b6 + fields STT 3,4,5,6,8`

**Analyst Note:** 4 bộ lọc: Loại gói (chọn 1), Loại sản phẩm (Dịch vụ/Thiết bị, chọn 1), Dịch vụ/Thiết bị (multi), SKU (multi). Kết hợp AND; trong 1 bộ lọc multi-value = OR. Nút "Tìm kiếm" áp dụng các bộ lọc (khác với ô tìm kiếm gói bán lọc realtime). → SC-PROMO-005..009. **rev.2 (03/07):** (a) tìm kiếm còn kích hoạt bằng **phím Enter** → mở rộng SC-009; (b) danh sách giá trị bộ lọc Dịch vụ/Thiết bị lấy từ Service của SKU; (c) **bộ lọc SKU phụ thuộc (cascade) bộ lọc Service đã chọn** — SKU lấy theo Subservice, chỉ hiện SKU thuộc Service đã chọn → MODIFY SC-008.

**⚠️ Cập nhật 2026-07-17 (BA chốt, BUG-013 Closed/Won't-fix):** doc rev.2 mô tả Enter hoạt động chung cho "các bộ lọc" nhưng UI thật chỉ bind Enter cho ô **"Lọc theo gói bán" (free-text)** — 4 filter dropdown/multi-select (Loại gói, Loại sản phẩm, Dịch vụ/Thiết bị, SKU) KHÔNG submit search khi nhấn Enter, phải bấm nút "Tìm kiếm". **BA xác nhận đây là hành vi chuẩn, nhất quán trên toàn hệ thống** (không riêng PROMO) — giữ nguyên, không coi là gap cần Dev sửa. → SC-PROMO-009 Expected Result đã sync lại (xem §4).

#### REQ-PROMO-005 — Phân trang (điều hướng + số bản ghi/trang)
**Source Quote:**
> "21 | Phân trang | Pagination | N | Trang 1; 20/trang | Điều hướng trang (trước/sau/số trang) và tùy chọn số bản ghi/trang."

**Source Location:** `DOC-v1.3-01 §1 · field STT 21 + BR-05`

**Analyst Note:** Mặc định trang 1, 20/trang. → SC-PROMO-010.

#### REQ-PROMO-006 — Tự động ghi nhận audit (Người/Thời gian tạo + cập nhật)
**Source Quote:**
> "BR-07: \"Thời gian cập nhật\" và \"Người cập nhật\" được hệ thống ghi nhận tự động mỗi khi tạo mới/chỉnh sửa."

**Source Location:** `DOC-v1.3-01 §1 · Business Rules BR-07 + fields STT 16-19`

**Analyst Note:** 4 cột audit: Thời gian cập nhật, Người cập nhật, Thời gian tạo, Người tạo — hệ thống set, không nhập tay. Verify ở create/edit (SC-PROMO-024, 047). → SC-PROMO-023.

#### REQ-PROMO-007 — Nút Chỉnh sửa chung (bulk) — enable theo Loại gói
**Source Quote:**
> "9 | Nút Chỉnh sửa | Button | N | Disable | Mặc định disable Chỉ enable khi có 1 hoặc nhiều gói bán cùng Loại gói được chọn ở màn danh sách Cho phép chỉnh sửa nội dung ưu đãi chung cho nhiều gói bán có cùng Loại gói…"

**Source Location:** `DOC-v1.3-01 §1 · field STT 9 + Basic Flow b7`

**Analyst Note:** Disable mặc định; enable khi ≥1 gói cùng Loại gói được tick. Click → mở màn Chỉnh sửa nhiều (§4). → SC-PROMO-011, 012, 013.

#### REQ-PROMO-008 — Checkbox chọn dòng / chọn tất cả
**Source Quote:**
> "10 | Checkbox chọn tất cả (header) | … | Chọn/bỏ chọn toàn bộ dòng của trang hiện tại. 11 | Checkbox từng dòng | … | Chọn từng dòng dữ liệu; hệ thống hiển thị số dòng đã chọn (phục vụ thao tác theo lô trong tương lai)."

**Source Location:** `DOC-v1.3-01 §1 · fields STT 10, 11`

**Analyst Note:** Checkbox header = chọn tất cả dòng TRANG hiện tại (không phải toàn bộ dữ liệu). → SC-PROMO-014.

#### REQ-PROMO-009 — Điều hướng Tạo mới + Icon Chỉnh sửa từng dòng
**Source Quote:**
> "7 | Nút \"+ Tạo mới\" | Button | … | Điều hướng đến màn hình Tạo mới nội dung ưu đãi gói bán. 20 | Icon \"Chỉnh sửa\" | Icon button | … | Mở màn hình Chỉnh sửa nội dung ưu đãi của bản ghi tương ứng."

**Source Location:** `DOC-v1.3-01 §1 · fields STT 7, 20`

**Analyst Note:** 2 đường vào: "+ Tạo mới" → §2; icon Chỉnh sửa dòng → §3 (edit đơn). → SC-PROMO-015, 016.

#### REQ-PROMO-010 — Cột & hiển thị danh sách
**Source Quote:**
> "13 | Gói bán | … được highlight khi thuộc danh sách gói đã chọn… 14 | Kênh bán… 15 | SKU | Chip/Tag | … hiển thị \"—\" nếu gói không có SKU. 16 | Thời gian cập nhật | Datetime | … định dạng dd/mm/yyyy hh:mm (24h)."

**Source Location:** `DOC-v1.3-01 §1 · fields STT 12-19`

**Analyst Note:** Cột bảng: STT, Gói bán, Kênh bán, SKU (chip, "—" nếu rỗng), Loại gói, Thời gian/Người cập nhật, Thời gian/Người tạo, icon Chỉnh sửa. → SC-PROMO-022, 023.

#### REQ-PROMO-011 — Luồng thay thế (rỗng / không kết quả / bỏ chọn)
**Source Quote:**
> "- Không có dữ liệu → hệ thống hiển thị thông báo \"Không có dữ liệu\". - Tìm kiếm/lọc không có kết quả → hiển thị \"Không tìm thấy kết quả phù hợp\" - Người dùng bỏ chọn toàn bộ chip/bộ lọc → bảng trở về hiển thị toàn bộ danh sách."

**Source Location:** `DOC-v1.3-01 §1 · Alternative Flow`

**Analyst Note:** → SC-PROMO-017, 018, 019.

#### REQ-PROMO-012 — Luồng ngoại lệ (quyền / lỗi server)
**Source Quote:**
> "- Người dùng không có quyền → hiển thị \"Bạn không có quyền truy cập chức năng này.\" - Mất kết nối hoặc lỗi máy chủ khi tải danh sách → hiển thị \"Không thể tải dữ liệu. Vui lòng thử lại sau.\""

**Source Location:** `DOC-v1.3-01 §1 · Exception Flow`

**Analyst Note:** → SC-PROMO-020 (permission), 021 (server error, khó tái hiện manual → P3).

#### REQ-PROMO-013 — Tạo mới: luồng chính + lưu + thông báo
**Source Quote:**
> "7. Người quản trị nhấn \"Lưu\"; hệ thống kiểm tra hợp lệ, lưu bản ghi, hiển thị thông báo thành công và quay về màn hình danh sách."

**Source Location:** `DOC-v1.3-01 §2 · "Tạo mới nội dung Ưu đãi gói bán" · Basic Flow b7`

**Analyst Note:** Happy path đầu-cuối. Thông báo thành công (nội dung message cụ thể chưa nêu → ghi clarification phụ). → SC-PROMO-024.

#### REQ-PROMO-014 — Loại gói lọc Gói bán (cùng loại, đang hoạt động, multi)
**Source Quote:**
> "2 | Loại gói | Dropdown (chọn 1) | Y | … Hệ thống lọc theo loại gói để lấy ra danh sách các gói bán có loại gói tương ứng…"
> "3 | Gói bán | Dropdown | Y | Trống | Cho phép người dùng chọn 1 hoặc nhiều gói bán gói bán đang hoạt động thuộc cùng Loại gói đã filter ở trên."
> "BR-05: Chỉ cho phép Tạo mới các gói bán có Loại gói giống nhau"

**Source Location:** `DOC-v1.3-01 §2 · fields STT 2,3 + Business Rules BR-05`

**Analyst Note:** Loại gói (bắt buộc, chọn 1) lọc Gói bán → chỉ gói đang hoạt động cùng Loại gói. Giá trị Loại gói: Internet, FPT Play, FPT Camera, FPT Smart Home, FPT Medicare, Smart Tivi, AP, Ultrafast, Hyperfast, F-Safe. ✅ **C-PROMO-001 RESOLVED (BA 2026-06-29):** luồng đúng = người dùng **chọn Loại gói TRƯỚC để filter Gói bán** (theo bảng field STT 2). BR-02 ("Loại gói tự hiển thị theo Gói bán, không sửa") là BA điều chỉnh sót → **bỏ BR-02**. → SC-PROMO-025 (unblocked), 026.

#### REQ-PROMO-015 — Kênh bán bắt buộc, logic AND, ẩn kênh đã dùng (rev.2)
**Source Quote (rev.2):**
> "4 | Kênh bán | **Dropdown** | Y | Trống | Chọn 1 hoặc nhiều kênh bán của gói bán; Tag có nút × để bỏ chọn kênh bán đã chọn … Logic: lấy kênh bán của nhiều gói theo điều kiện AND( tất cả các gói bán có chung kênh bán thì mới hiển thị giá trị). **Nếu kênh bán đã có dữ liệu content thì kênh bán sẽ bị ẩn trong dropdown**"
> "BR-01: Gói bán, Kênh bán là trường bắt buộc."

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 4 + Business Rules BR-01`

**Analyst Note:** Khi chọn nhiều gói, danh sách Kênh bán = giao (intersection/AND) các kênh chung của tất cả gói. → SC-PROMO-027. **rev.2 (03/07):** (a) kiểu control đổi **Multi-select → Dropdown** NHƯNG mô tả vẫn "chọn 1 **hoặc nhiều**" + "Tag có nút ×" → **mâu thuẫn kiểu control (C-PROMO-009 mới)**; (b) **kênh bán đã có dữ liệu content cho gói → ẩn khỏi dropdown** (hệ quả ràng buộc unique BR-06) → NEW SC-PROMO-054. **✅ C-PROMO-009 RESOLVED (QC xác nhận 2026-07-07): kiểu control = multi-select** (chọn nhiều kênh, hiển thị chip có ×) — chữ "Dropdown" trong bảng field rev.2 là ghi chưa chính xác, hành vi thực tế vẫn multi-select như rev.1. SC-PROMO-027 giữ nguyên hành vi multi-select (chỉ sửa lại để KHÔNG còn gắn nhãn "Dropdown").

#### REQ-PROMO-016 — Validation trường bắt buộc
**Source Quote:**
> "- Thiếu trường bắt buộc (Gói bán, Kênh bán) → hiển thị lỗi tại trường: \"Trường này là bắt buộc\"."

**Source Location:** `DOC-v1.3-01 §2 · Exception Flow`

**Analyst Note:** Loại gói cũng là Y (STT 2) nhưng message lỗi doc chỉ liệt kê Gói bán + Kênh bán. → SC-PROMO-028. **✅ Nhất quán với C-PROMO-011 RESOLVED:** Gói tính cước + Chu kỳ vốn cũng KHÔNG có trong danh sách lỗi bắt buộc này — khớp việc 2 trường thực tế là optional (không phải "Y" như bảng field ghi).

#### REQ-PROMO-017 — Sinh tự động Sản phẩm trong gói + tab hiển thị SKU (⚠️ ĐƠN GIẢN HOÁ rev.2)
**Source Quote (rev.2 — bản hiện hành 03/07):**
> "Sản phẩm dịch vụ Main - chính/ Thiết bị Main- Chính: Là các SKU có: … + Sản phẩm Main/Extra = Main. Thiết bị đi kèm: là các SKU có Hình thức quản lý = Thiết bị đi kèm. Dịch vụ/ Thiết bị mua bổ sung - Extra: Là các SKU có Sản phẩm Main/Extra = Extra"
> "Logic hiển thị Danh sách sản phẩm trong gói — Tab gói bán - Hiển thị Dịch vụ Main + Thiết bị Main (dựa vào cấu hình gói). Nếu là Dịch vụ Main thì mặc định hiển thị chung theo chu kỳ từ 1 đến 13 tháng của 1 hoặc nhiều gói. Nếu là Thiết bị Main thì hiển thị tất cả thiết bị của 1 hoặc nhiều gói"
> "5 | Sản phẩm | Chip/Tag (chỉ đọc) | … **Chuyển đổi giữa 2 Tab vẫn phải giữ nguyên được Data đã điền**. **Tab SKU Main** | Tab Button | … Hiển thị danh sách SKU là Dịch vụ Main - chính hoặc Thiết bị Main - chính của gói Hoặc đồng thời cả 2"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 5 "Sản phẩm" + block "Định nghĩa sản phẩm trong gói" + "Logic hiển thị"`

**⚠️ Thay đổi rev.2 (03/07) so với rev.1 — BA GỠ:**
- Ma trận "Logic Hiển thị SKU" rev.1 có 2 dòng bổ sung **"Require - sản phẩm đi kèm"** và **"Extra - Bổ sung"** (mỗi dòng có quy tắc OR + DISTINCT) → **rev.2 XOÁ hoàn toàn**, ma trận chỉ còn **Dịch vụ Main-Chính + Thiết bị Main-Chính**.
- ~~Tab "gói bán" đổi tên → "Tab SKU Main"~~ — **✅ CORRECTED 2026-07-07 (C-PROMO-012 RESOLVED, xem dưới): câu này SAI, tab 1 vẫn giữ tên "Gói bán"**, KHÔNG đổi tên.
- Thêm rule mới: **chuyển đổi giữa 2 Tab giữ nguyên Data đã điền** (NEW SC-055).

**✅ C-PROMO-012 RESOLVED (QC xác nhận 2026-07-07, dựa trên DOC-v1.3-06):** hiện tại màn Tạo mới/Chỉnh sửa có **2 tab: "Gói bán" + "SKU"**. Tab "Gói bán" = tab chính (hiển thị Dịch vụ Main + Thiết bị Main, có data). Tab "SKU" = tab thứ 2, **hiện để trống** (xem C-PROMO-010 dưới). → Câu "đổi tên gói bán → SKU Main" trong URD rev.2 là **SAI/lỗi soạn thảo**, KHÔNG áp dụng. SC-PROMO-030 sửa lại: tên tab = **"Gói bán"** (không phải "SKU Main").

**✅ C-PROMO-010 RESOLVED (QC xác nhận 2026-07-07):** tab "SKU" (tab thứ 2) **để trống, CHƯA làm — phát triển ở sprint/version sau**. v1.3 chỉ cần test: tab "SKU" hiển thị nhưng không có nội dung/chức năng (empty state khi click, đúng như DOC-v1.3-06 mô tả). → SC-PROMO-057 **unblocked, sẵn sàng generate-tc**.

**✅ C-PROMO-007 RESOLVED HOÀN TOÀN (QC bổ sung ví dụ cụ thể 2026-07-07 — SỬA lại phần "hiển thị đa-gói" đã ghi trước đó):** Logic hiển thị SKU khi chọn NHIỀU gói bán có cấu hình khác nhau = **GIAO (AND/intersection) TUYỆT ĐỐI — chỉ SKU có mặt ở TẤT CẢ các gói đã chọn mới hiển thị; nếu không có SKU nào chung cho tất cả → danh sách rỗng**. Ví dụ QC cung cấp (áp dụng nhóm Thiết bị Main — vẫn còn hiệu lực ở rev.2):
  - Gói A={sku1,sku2}, Gói B={sku3,sku4}, Gói C={sku5,sku6} → **Load rỗng** (không SKU nào chung cả 3 gói)
  - Gói A={sku1,sku2}, Gói B={sku3,sku4}, Gói C={sku1,sku6} → **Load rỗng** (sku1 chung A+C nhưng B không có → chưa đủ "chung TẤT CẢ")
  - Gói A={sku1,sku2}, Gói B={sku1,sku4}, Gói C={sku1,sku6} → **Load sku1** (sku1 có mặt ở cả 3 gói)
  ⚠️ **Đảo ngược so với answer BA 2026-06-23 ("OR + DISTINCT" — union tất cả gói, khử trùng)** — answer đó nay được QC SỬA LẠI thành AND/intersection. SC-PROMO-029 cập nhật theo logic AND. Bulk-edit enable condition ("cùng Loại gói VÀ cùng config", BA 2026-06-29) KHÔNG đổi — vẫn tách biệt với rule hiển thị này.

**Analyst Note (rev.2, đã hiệu chỉnh 2026-07-07):** Màn Tạo mới/Chỉnh sửa **chỉ còn hiển thị Dịch vụ Main + Thiết bị Main** (Dịch vụ Main = hiển thị chung chu kỳ; Thiết bị Main = **AND/intersection** giữa các gói — SỬA từ OR/DISTINCT, xem C-PROMO-007 trên). Nhóm **Thiết bị đi kèm + Dịch vụ/Thiết bị bổ sung (Extra)** KHÔNG còn nằm trong logic hiển thị → **SC-PROMO-031 và SC-PROMO-052 DEPRECATED**; SC-PROMO-029 thu hẹp còn Main (+ logic AND); SC-PROMO-030 giữ nguyên tên tab "Gói bán" (KHÔNG đổi tên). Sidecar `quotes/REQ-PROMO-017.md` = mô tả rev.1 (lịch sử — đọc kèm ghi chú hiệu chỉnh này).

**✅ Update 2026-07-07 (3, QC bằng lời qua chat):** *"tab Gói bán -> sản phẩm load Gói bán ko phân biệt dịch vụ hay thiết bị hay phí"* — khi LOAD danh sách Sản phẩm cho tab "Gói bán", hệ thống không lọc/tách theo loại SKU (Dịch vụ/Thiết bị/Phí); load đồng nhất theo cấu hình gói đã chọn, không phân nhóm hiển thị riêng theo loại. → SC-PROMO-029 cập nhật (xem chi tiết `test_scenario_map.md`). **C-PROMO-015 OPEN (non-blocking):** (a) "Phí" là loại SKU chưa từng xuất hiện trong DOC-v1.3-01 (bảng field chỉ nhắc Dịch vụ/Thiết bị) — cần QC/BA xác nhận phạm vi; (b) chưa rõ rule AND/intersection (C-PROMO-007, cho Thiết bị Main khi chọn nhiều gói) có còn áp dụng đồng nhất cho mọi loại SKU sau khi bỏ phân biệt loại hay không. Không chặn — giữ nguyên rule AND/intersection cho phần hiển thị đa-gói, chỉ áp dụng "không phân biệt loại" cho bước LOAD ban đầu.

#### REQ-PROMO-018 — Gói tính cước (Trả trước/Trả sau) enable/disable
**Source Quote:**
> "Gói tính cước | Dropdown | Y | Mặc định trả trước | Chỉ cho phép chọn chu kỳ với các SKU có Hình thức quản lý = Dịch vụ billing hoặc Dịch vụ SA… Cho phép người dùng chọn 1 giá trị Gói tính cước Trả trước Trả sau Disable với các SKU có Hình thức quản lý = Thiết bị đi kèm hoặc Thiết bị lẻ"

**Source Location:** `DOC-v1.3-01 §2 · field "Gói tính cước"`

**Analyst Note:** ~~Mặc định Trả trước~~ **mặc định RỖNG (BA chốt 2026-07-17, xem C-PROMO-016 SUPERSEDED bên dưới)**; enable cho Dịch vụ billing/SA; disable cho Thiết bị đi kèm/lẻ. → SC-PROMO-032. **✅ C-PROMO-011 RESOLVED (QC xác nhận 2026-07-07):** cột "Y" (bắt buộc) trong bảng field rev.2 là **SAI/lỗi soạn thảo** — Gói tính cước thực tế là **KHÔNG BẮT BUỘC (optional)**: để trống = nội dung áp dụng cho cả gói bán (xem REQ-PROMO-034). Validation "Trường này là bắt buộc" (REQ-PROMO-016) KHÔNG áp dụng cho Gói tính cước. → SC-PROMO-056 unblocked.

**✅ C-PROMO-016 RESOLVED (QC bằng lời 2026-07-07, cập nhật 3):** *"Gói tính cước mặc định luôn là trả trước"* — củng cố giá trị mặc định "Trả trước" áp dụng LUÔN LUÔN (mọi trường hợp field ở trạng thái enable, không có case default khác hay để trống khi enable). Không thay đổi rule enable/disable theo loại SKU đã có (enable Dịch vụ billing/SA, disable Thiết bị đi kèm/lẻ) — chỉ xác nhận giá trị default khi field enable.

**🔴 C-PROMO-016 SUPERSEDED (BA chốt 2026-07-17, sau vibe-test VR-008/VR-014/VR-018 xác nhận UI thật luôn trả về mặc định RỖNG):** BA xác nhận lại: **mặc định RỖNG mới là hành vi ĐÚNG theo thiết kế** — câu trả lời C-PROMO-016 ở trên ("luôn luôn Trả trước") là **không chính xác**, bị C-PROMO-011 (optional/để trống hợp lệ) thay thế hoàn toàn cho case default. Rule enable/disable theo loại SKU (Dịch vụ billing/SA vs Thiết bị) KHÔNG đổi — chỉ đổi phần "giá trị mặc định khi field enable" từ "Trả trước" → "rỗng, user tự chọn". → **SC-PROMO-032 Expected Result đã sync lại** (xem §4). BUG-005 → Closed (Not a Bug).

#### REQ-PROMO-019 — Quy tắc Chu kỳ
**Source Quote (rev.2):**
> "6 | Chu kỳ | Dropdown (chọn 1) | Y | … Giá trị chu kỳ của sản phẩm dịch vụ: Từ 1 đến 36 tháng. Chu kỳ chỉ được phép chọn 1 lần, chu kỳ đã chọn sẽ bị ẩn - Disable với các SKU có Hình thức quản lý = Thiết bị đi kèm hoặc Thiết bị lẻ"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 6 "Chu kỳ"`

**Analyst Note:** Chu kỳ 1–36 tháng; mỗi chu kỳ chọn 1 lần (đã chọn bị ẩn); disable cho thiết bị. ✅ **C-PROMO-004 RESOLVED (BA 2026-06-29):** ~~màn load init mặc định 13 dòng (13 chu kỳ)~~ — **❌ RULE NÀY ĐÃ BỊ BỎ (QC xác nhận 2026-07-10, sau khi vibe-test VR-006 phát hiện app không auto-load 13 dòng):** BA/Dev quyết định KHÔNG init sẵn 13 dòng nữa — màn Tạo mới/Chỉnh sửa nhiều mặc định chỉ có **1 dòng chu kỳ trống**, người dùng tự thêm bằng "+ Thêm chu kỳ", **tối đa 36 chu kỳ** (giá trị tháng 1–36) vẫn giữ nguyên. → **SC-PROMO-030 sync lại: bỏ phần "default 13 dòng" khỏi expected, giữ "Dịch vụ Main + Thiết bị Main"**. SC-PROMO-033, 039 (max 36) không đổi. **⚠️ rev.2 (03/07):** BA **GỠ dòng "Chu kỳ của Dịch vụ bổ sung được sinh tự động theo chu kỳ của Dịch vụ chính"** (cả §2 lẫn §3) → **SC-PROMO-035 DEPRECATED** (khớp việc gỡ nhóm bổ sung/Extra ở REQ-PROMO-017). **✅ C-PROMO-011 RESOLVED (QC xác nhận 2026-07-07):** cột "Y" (bắt buộc) là **SAI** — Chu kỳ thực tế **KHÔNG BẮT BUỘC (optional)**: để trống (cùng với Gói tính cước) = nội dung áp dụng cho cả gói bán (REQ-PROMO-034). → SC-PROMO-056 unblocked. **✅ C-PROMO-014 RESOLVED (QC bằng lời 2026-07-07, cập nhật 3):** *"chu kỳ được chọn sẽ bị ẩn"* xác nhận là hành vi CHUẨN DUY NHẤT khi chọn trùng chu kỳ — KHÔNG còn error-message flow (xem REQ-PROMO-020 DEPRECATED bên dưới). → SC-PROMO-033 là scenario duy nhất cho rule chu kỳ trùng.

**🔴 Cập nhật 2026-07-17 (BA chốt sau vibe-test VR-015/VR-018 — BUG-009 Closed/Won't-fix):** Hành vi "ẩn option real-time ngay khi chọn ở dòng khác" (C-PROMO-014) **KHÔNG được triển khai theo đúng nghĩa đen trên UI thật** — dropdown Chu kỳ của dòng mới vẫn hiện đủ mọi tháng kể cả tháng đã chọn ở dòng khác, cho tới khi user bấm **Lưu**, lúc đó server validate và trả lỗi `"Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."` (dropdown chỉ disable lại SAU khi đóng dialog lỗi, tức sau 1 vòng re-render). **BA đồng ý giữ nguyên hành vi validate-on-Save này**, không yêu cầu Dev sửa thành real-time. → SC-PROMO-033 Expected Result đã sync lại theo đúng hành vi validate-on-save + message mới ở trên (xem §4).

#### REQ-PROMO-020 — Validation chu kỳ trùng — ❌ DEPRECATED (2026-07-07, cập nhật 3) — ⚠️ một phần "hồi sinh" 2026-07-17 dưới dạng validate-on-Save (xem note cuối)
**Source Quote:**
> "- Trùng chu kỳ trong cùng một sản phẩm → hiển thị \"Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác.\""

**Source Location:** `DOC-v1.3-01 §2 · Exception Flow`

**Analyst Note:** → SC-PROMO-034. **❌ DEPRECATED (QC bằng lời 2026-07-07):** *"Bỏ rule này Hiển thị 'Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác.' => Không cho phép chọn, chu kỳ được chọn sẽ bị ẩn"* — QC bỏ hẳn error-message flow này (mâu thuẫn nội tại với REQ-PROMO-019 vốn đã quy định "chu kỳ đã chọn sẽ bị ẩn" — UI chặn ngay từ dropdown, không cho phép chọn trùng nên không bao giờ phát sinh exception). **→ SC-PROMO-034 DEPRECATED** (xem C-PROMO-014). Hành vi chuẩn duy nhất = REQ-PROMO-019/SC-PROMO-033 (ẩn option đã chọn).

**⚠️ Cập nhật 2026-07-17 (BA chốt, BUG-009 Closed):** thực tế UI KHÔNG ẩn option real-time (xem REQ-PROMO-019 note mới) — validation chu kỳ trùng THẬT SỰ vẫn tồn tại nhưng ở dạng **exception flow khi bấm Lưu**, với message **MỚI, KHÁC** message cũ đã deprecated ở trên: `"Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."`. BA đồng ý đây là hành vi chính thức, không cần sửa. TC-PROMO-034 (dùng message cũ "Chu kỳ đã tồn tại...") **DEPRECATED HẲN** — không tái sử dụng dưới bất kỳ hình thức nào; nếu cần TC mới cho luồng validate-on-save này, tạo TC mới theo SC-PROMO-033 (đã cập nhật Expected Result) thay vì hồi sinh TC-PROMO-034.

#### REQ-PROMO-021 — Tag line (max 100 ký tự)
**Source Quote:**
> "7 | Tag line | Text box | N | Trống | Nhãn marketing cho chu kỳ (ví dụ: \"Đề xuất\"). Giới hạn 100 ký tự"

**Source Location:** `DOC-v1.3-01 §2 · field STT 7`

**Analyst Note:** Tùy chọn; max 100 ký tự (BVA: 100 hợp lệ / 101 chặn). → SC-PROMO-036.

#### REQ-PROMO-022 — Nội dung ưu đãi (1–5 dòng, max 255/dòng, +/×)
**Source Quote:**
> "8 | Nội dung ưu đãi | Text box (nhiều dòng) | N | Trống | Mỗi chu kỳ tối thiểu 1 dòng; nút \"+\" thêm dòng, nút \"×\" xóa dòng (giữ tối thiểu 1 dòng). Maxlengt: 255 ký tự Tối đa 5 dòng trên 1 chu kỳ"

**Source Location:** `DOC-v1.3-01 §2 · field STT 8`

**Analyst Note:** Min 1 dòng / max 5 dòng/chu kỳ; mỗi dòng max 255 ký tự. → SC-PROMO-037 (số dòng), 038 (BVA ký tự).

#### REQ-PROMO-023 — Nút "+" thêm chu kỳ (max 36/Dịch vụ)
**Source Quote:**
> "9 | Nút \"+\" thêm chu kỳ | Button | N | N/A | Thêm 1 chu kỳ mới cho sản phẩm tương ứng. Tối đa 36 chu kỳ trên 1 Dịch vụ"

**Source Location:** `DOC-v1.3-01 §2 · field STT 9`

**Analyst Note:** Khớp tập chu kỳ 1–36. → SC-PROMO-039. **Cập nhật 2026-07-07 (DOC-v1.3-06, pending):** ghi chú xác nhận nút "+" dùng để thêm dòng khi cần khai báo nội dung ưu đãi RIÊNG theo từng chu kỳ cụ thể (khác dòng mặc định = cả gói bán, xem REQ-PROMO-034). Note dẫn "xem ở màn tiếp theo" nhưng **KHÔNG có ảnh màn kế tiếp đính kèm trong file `update ngay 0707.odt`** → thiếu bằng chứng cho hành vi chi tiết của dòng thêm (có bắt buộc chọn Gói tính cước + Chu kỳ không? validate trùng dòng ra sao?). → **C-PROMO-013 NEW (gap, non-blocking)** — cần BA bổ sung ảnh/mô tả màn tiếp theo.

#### REQ-PROMO-024 — Thu gọn/mở rộng khối chu kỳ
**Source Quote:**
> "10 | Nút thu gọn/mở rộng khối chu kỳ | Icon button | N | Mở rộng | Thu gọn/mở rộng danh sách nội dung ưu đãi của chu kỳ."

**Source Location:** `DOC-v1.3-01 §2 · field STT 10`

**Analyst Note:** UI tiện ích. → SC-PROMO-040.

#### REQ-PROMO-025 — 2 trình soạn thảo Rich text (max 2000 ký tự)
**Source Quote:**
> "11 | Mô tả ưu đãi gói trang chi tiết | Rich text editor | … Trình soạn thảo: đậm/nghiêng/gạch chân, căn lề, danh sách (bullet/số), màu chữ, cỡ chữ. Tối đa 2000 ký tự. 12 | Mô tả thông tin thanh toán | Rich text editor | … Tối đa 2000 ký tự"

**Source Location:** `DOC-v1.3-01 §2 · fields STT 11, 12 + ảnh image1/image3`

**Analyst Note:** 2 editor riêng: "Mô tả ưu đãi gói trang chi tiết" (Descriptiondetailpage) + "Mô tả thông tin thanh toán" (DescriptionCheckoutpage). Figma còn có banner không mô tả trong doc (CMT#8) → C-PROMO-005 = **CLOSED, banner ngoài scope (QC chốt 2026-06-29)**. Chỉ test 2 editor → SC-PROMO-041, 042.

#### REQ-PROMO-026 — Lưu theo từng gói bán + kênh bán
**Source Quote (rev.2):**
> "BR-06: Bản ghi được lưu theo từng gói bán +kênh bán, **chỉ tồn tại 1 bản ghi gói bán kênh bán**"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · Business Rules BR-06`

**Analyst Note:** Chọn N gói × M kênh → sinh N×M bản ghi. **⚠️ rev.2 (03/07):** BR-06 thêm ràng buộc **unique — chỉ tồn tại 1 bản ghi cho mỗi cặp (gói bán, kênh bán)** → tạo trùng cặp phải bị chặn (NEW SC-PROMO-053) và kênh đã có content bị ẩn khỏi dropdown (SC-PROMO-054). → SC-PROMO-043 (MODIFIED), 053, 054.

#### REQ-PROMO-027 — Hủy + lỗi lưu (Tạo mới)
**Source Quote:**
> "13 | Nút \"Hủy\" | Button | … | Quay về màn hình danh sách, không lưu dữ liệu."
> "- Lỗi hệ thống khi lưu → hiển thị \"Không thể lưu dữ liệu. Vui lòng thử lại sau.\""

**Source Location:** `DOC-v1.3-01 §2 · field STT 13 + Exception Flow`

**Analyst Note:** → SC-PROMO-044, 045.

#### REQ-PROMO-028 — Mở Chỉnh sửa đơn: load dữ liệu + Gói/Loại/Kênh editable
**Source Quote (rev.2):**
> "1. Hệ thống hiển thị màn hình Chỉnh sửa với dữ liệu hiện tại của bản ghi; Gói bán, Loại gói, Kênh bán."
> "Nếu Chỉnh sửa 1 bản ghi thì hệ thống sẽ load lại dữ liệu đã tạo để chỉnh sửa"

**Source Location:** `DOC-v1.3-01 rev.2 §3 · "Chỉnh sửa nội dung Ưu đãi gói bán" · Basic Flow b1 + Business Rules`

**Analyst Note:** ✅ **C-PROMO-002 RESOLVED + doc-aligned rev.2 (03/07):** BA đã **gỡ chữ "hiển thị chỉ đọc"** khỏi Basic Flow b1 — doc giờ **khớp** phần giải đáp 2026-06-29 (3 trường Gói bán/Loại gói/Kênh bán = editable, theo bảng field §3). Mâu thuẫn C-PROMO-002 nay được đóng ngay trong tài liệu. Rev.2 §3 còn bổ sung ghi chú field Kênh bán "Hiển thị kênh bán chung đã được cấu hình cho tất cả các gói". → SC-PROMO-046.

#### REQ-PROMO-029 — Chỉnh sửa đơn: sửa + lưu + audit + sort lại
**Source Quote:**
> "BR-01: Các quy tắc về chu kỳ và nội dung ưu đãi áp dụng như chức năng Tạo mới (không trùng chu kỳ). BR-02: Lưu thành công, hệ thống ghi nhận Người cập nhật + Thời gian cập nhật; danh sách sắp xếp lại theo thời gian cập nhật."

**Source Location:** `DOC-v1.3-01 §3 · Business Rules BR-01/BR-02 + Basic Flow b2-b5`

**Analyst Note:** Quy tắc chu kỳ/nội dung kế thừa §2. → SC-PROMO-047, 048.

#### REQ-PROMO-030 — Chỉnh sửa đơn: luồng thay thế / ngoại lệ
**Source Quote:**
> "- Người dùng nhấn \"Hủy\" → quay về danh sách, không lưu thay đổi (cảnh báo nếu có thay đổi chưa lưu)."
> "- Bản ghi đã bị xóa/thay đổi bởi người khác trong lúc chỉnh sửa → hiển thị \"Dữ liệu đã thay đổi, vui lòng tải lại.\""

**Source Location:** `DOC-v1.3-01 §3 · Alternative Flow + Exception Flow`

**Analyst Note:** Liên quan C-PROMO-006 (đồng bộ khi config gói thay đổi). → SC-PROMO-048, 049.

#### REQ-PROMO-031 — Chỉnh sửa nhiều (bulk): clear + không load lại + ghi đè
**Source Quote:**
> "1. Người dùng chọn nhiều gói bán và Click button Chỉnh sửa… 2. Hệ thống hiển thị màn hình Chỉnh sửa đã được clear hết thông tin nội dung"
> "Nếu chỉnh sửa nhiều bản ghi gói bán cùng lúc hệ thống không load lại dữ liệu mà sẽ coi như là 1 lần tạo mới để ghi đè các dữ liệu cũ"

**Source Location:** `DOC-v1.3-01 §4 · "Chỉnh sửa nội dung nhiều Ưu đãi gói bán" · Basic Flow b1-b2 + Business Rules`

**Analyst Note:** Bulk edit ≠ load dữ liệu cũ; màn trống như tạo mới; Lưu = ghi đè (overwrite) toàn bộ bản ghi đã chọn. Rủi ro mất dữ liệu (RISK). → SC-PROMO-050.

#### REQ-PROMO-032 — Bulk: chỉ gói cùng Loại gói + lưu audit
**Source Quote:**
> "Chỉ cho phép chỉnh sửa các gói trùng giá trị Loại gói … BR-03: Lưu thành công, hệ thống ghi nhận Người cập nhật + Thời gian cập nhật; danh sách sắp xếp lại theo thời gian cập nhật."

**Source Location:** `DOC-v1.3-01 §4 · Business Rules`

**Analyst Note:** ✅ **C-PROMO-007 RESOLVED (BA 2026-06-29):** điều kiện enable Chỉnh sửa nhiều = các gói phải **cùng Loại gói VÀ cùng config** (trùng cả giá trị Loại gói lẫn cấu hình sản phẩm/SKU). Gói khác config → không cho gộp bulk edit. → SC-PROMO-050, 051 (unblocked).

#### REQ-PROMO-033 — API nội dung ưu đãi (Open API Product Hub) — reference
**Source Quote:**
> "API nội dung ưu đãi: Open API Product Hub"

**Source Location:** `DOC-v1.3-01 §5 "API" + ảnh image5 (Open API Product Hub: GET /v1/bundles/{bundleId}; fields Cycle, Tagline, PromotionContent, Descriptiondetailpage, DescriptionCheckoutpage, Banner header/popup/footer Desktop+Mobile)`

**Analyst Note:** API là tham chiếu tích hợp, KHÔNG nằm trong phạm vi test UI v1.3 (no scenario UI). Ảnh API lộ field **Banner** (header/popup/footer × Desktop/Mobile) — banner = **CLOSED, ngoài scope (C-PROMO-005, QC chốt 2026-06-29)**. KHÔNG sinh SC; ghi nhận để tham khảo nếu sau này mở rộng.

#### REQ-PROMO-034 — Rule ngầm định: bỏ trống Gói tính cước + Chu kỳ = nội dung áp dụng cho cả gói bán (✅ CONFIRMED 2026-07-07, DOC-v1.3-06)
**Source Quote:**
> "Nếu không chọn gói tính cước và chu kì thì hiểu là nhập content cho cả gói bán"

**Source Location:** `DOC-v1.3-06 (update ngay 0707.odt) · đoạn 1`

**Analyst Note:** Ảnh đính kèm (màn Tạo mới, dòng "Sản phẩm" = "Gói") cho thấy dòng mặc định: dropdown Gói tính cước và Chu kỳ đều để **trống** (không chọn giá trị) — khi đó Nội dung ưu đãi (2 dòng "Giảm sốc 50%") được hiểu là áp dụng cho **toàn bộ gói bán**, không gắn 1 SKU/chu kỳ riêng. **✅ C-PROMO-011 RESOLVED (QC xác nhận 2026-07-07): "rule mới không bắt buộc"** — nghĩa là Gói tính cước + Chu kỳ = **KHÔNG BẮT BUỘC (optional)**, để trống hợp lệ và kích hoạt rule "cả gói bán" này. Cột "Y" ghi trong bảng field rev.2 (REQ-PROMO-018/019) là **sai/lỗi soạn thảo**, cần sửa lại N (optional) trong tài liệu chính thức khi BA cập nhật URD. → **SC-PROMO-056 unblocked, sẵn sàng generate-tc.**

#### REQ-PROMO-035 — Tab "SKU" (tab 2): khung giao diện dựng trước, click → empty state (✅ CONFIRMED 2026-07-07, DOC-v1.3-06)
**Source Quote:**
> "tab SKU chỉ dựng trước khung giao diện, khi bấm vào sẽ ra màn empty state"

**Source Location:** `DOC-v1.3-06 (update ngay 0707.odt) · đoạn 2`

**Analyst Note:** Ảnh đính kèm cho thấy 2 tab tại màn Tạo mới: tab 1 = **"Gói bán"** (đang active, highlight xanh) và tab 2 = **"SKU"** (màu xám, inactive). **✅ C-PROMO-012 RESOLVED (QC xác nhận 2026-07-07):** hiện tại đúng là có 2 tab **"Gói bán" / "SKU"** — tab 1 **KHÔNG đổi tên** thành "SKU Main" như URD rev.2 từng ghi (câu đó SAI, cần BA sửa lại khi cập nhật URD). **✅ C-PROMO-010 RESOLVED (QC xác nhận 2026-07-07):** tab "SKU" (tab 2) **để trống — CHƯA làm, sẽ phát triển ở sprint/version sau** (ngoài scope v1.3). → **SC-PROMO-057 unblocked, sẵn sàng generate-tc** (test: tab "SKU" hiển thị nhưng click vào chỉ ra empty state, chưa có chức năng); SC-PROMO-030 sửa lại tên tab = "Gói bán" (không phải "SKU Main").

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| PROMO | DOC-v1.3-01 | Loại gói, Gói bán, Kênh bán, Chu kỳ, Gói tính cước, Tag line, Nội dung ưu đãi, Mô tả (rich text ×2), bộ lọc | ~10 | ~12 | Có (Tag line 100, Nội dung 255/dòng & 5 dòng, Mô tả 2000, Chu kỳ 1–36, chu kỳ tối đa 36) |

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-PROMO-001 | REQ-PROMO-014 | §2 field STT 2 vs BR-02 | Loại gói trong Tạo mới: bảng field nói "chọn 1" (Y, để filter Gói bán) NHƯNG BR-02 nói "hiển thị tự động theo Gói bán, người dùng không chỉnh sửa" → mâu thuẫn luồng | "Đúng theo bảng field: chọn Loại gói TRƯỚC để lọc Gói bán; BR-02 là chỉnh sót → bỏ" (BA 2026-06-29) | **RESOLVED** | 2026-06-29 | Mở khóa SC-PROMO-025 (Loại gói chọn trước → filter Gói bán) |
| C-PROMO-002 | REQ-PROMO-028 | §3 Basic Flow vs field STT 2,3,4 | Chỉnh sửa đơn: Basic Flow nói Gói bán/Loại gói/Kênh bán "chỉ đọc"; bảng field §3 lại ghi "Cho phép người dùng chỉnh sửa" → mâu thuẫn | "3 trường Cho phép chỉnh sửa" (BA 2026-06-29); **rev.2 (03/07) đã gỡ chữ "chỉ đọc" khỏi doc → doc tự khớp** | **RESOLVED (doc-aligned)** | 2026-07-03 | SC-PROMO-046 = editable; mâu thuẫn đóng trong tài liệu |
| C-PROMO-003 | REQ-PROMO-014 | §2 field STT 3 (CMT#11/#12) | Giới hạn số gói bán chọn cùng lúc — reviewer hỏi "Nhiều là bao nhiêu, cần giới hạn"; BA trả lời "không giới hạn" | "Chỗ gói bán không giới hạn" (Phong Dang Xuan); **rev.2: comment bị Giang Dang Chau RE-OPEN — lo UI load dài, hỏi dev có xử lý gì không** | **RE-OPENED (rev.2)** | — | Non-blocking; rủi ro UI load dài (RISK-PROMO-05); cần chốt lại giới hạn |
| C-PROMO-004 | REQ-PROMO-019 | §2 field STT 6 (CMT#16/#17) | Tập giá trị Chu kỳ: doc ghi "1 đến 36 tháng" nhưng default hiển thị "1–13", comment nhắc "50 tháng"; BA nói số chu kỳ là meta-data do dev init | ~~"Load init mặc định 13 dòng (13 chu kỳ), người dùng chọn thêm, tối đa 36 chu kỳ" (BA 2026-06-29)~~ → **RULE "default 13 dòng" ĐÃ BỊ BỎ (QC 2026-07-10):** mặc định 1 dòng, tự thêm; tối đa 36 chu kỳ giữ nguyên | **RESOLVED (re-resolved 2026-07-10)** | 2026-07-10 | ~~Default 13~~ → Default **1 dòng**, max 36; giá trị tháng 1–36. SC-PROMO-030 bỏ phần "default 13 dòng" khỏi expected. SC-PROMO-039 max 36 giữ nguyên |
| C-PROMO-005 | REQ-PROMO-025 | §2 fields STT 11/12 (CMT#8/#25) + §5 API image5 | Figma + API có **Banner** (header/popup/footer × Desktop/Mobile) và 2 mô tả ưu đãi nhưng URD chỉ mô tả 2 editor, không mô tả banner | "Done" (Phong Dang Xuan, cho phần 2 mô tả); **Banner = bỏ qua, NGOÀI SCOPE** (QC GiangDC2 chốt 2026-06-29) | **CLOSED (out of scope)** | 2026-06-29 | Banner KHÔNG test ở v1.3 (module PROMO) — không sinh REQ/SC ở đây; 2 editor mô tả vẫn test (SC-PROMO-041/042). Banner thực tế thuộc chức năng **"content gói bán"** khác — xem module **PKG** (`v1.3/pkgcontent/`) |
| C-PROMO-006 | REQ-PROMO-030 | §2 Business Rules (CMT#6/#7) | Đồng bộ khi bên config gói bán thêm/sửa/xóa Extra trong lúc người khác đang chỉnh sửa content → xử lý content cũ ra sao | — | OPEN | — | Edge case integration; ảnh hưởng SC-PROMO-049 |
| C-PROMO-007 | REQ-PROMO-017, 032 | §2 block sản phẩm (CMT#10/#13/#48) | Chọn nhiều gói có cấu hình sản phẩm khác nhau (A≠B, C giống 1 phần A) → danh sách sản phẩm/chu kỳ hiển thị & phân biệt config ra sao; "cùng Loại gói" định nghĩa thế nào | **Hiển thị Thiết bị Main = AND/intersection tuyệt đối** (QC sửa lại 2026-07-07, ví dụ cụ thể: A={1,2},B={3,4},C={5,6}→rỗng; A={1,2},B={3,4},C={1,6}→rỗng; A={1,2},B={1,4},C={1,6}→chỉ sku1) — **đảo ngược answer "OR+DISTINCT" (BA 2026-06-23)**. **"Cùng Loại gói"** (bulk-edit) = "cùng Loại gói VÀ cùng config" (BA 2026-06-29) không đổi | **RESOLVED HOÀN TOÀN** | 2026-07-07 | SC-PROMO-029 cập nhật logic AND; Bulk edit SC-PROMO-050/051 giữ nguyên (không liên quan) |
| C-PROMO-008 | REQ-PROMO-004 | §1 fields STT 4/5 (CMT#0/#1) | Nhầm lẫn "Loại sản phẩm (Dịch vụ/Thiết bị)" vs bộ lọc "Dịch vụ/Thiết bị" (Internet/FPT Play/Camera) | "Để lọc sản phẩm dịch vụ trong gói bán thôi… không phải gói bán là dịch vụ hay thiết bị" | RESOLVED | 2026-06-23 | Non-blocking; làm rõ ngữ nghĩa 2 bộ lọc |
| C-PROMO-009 | REQ-PROMO-015 | §2 field STT 4 (rev.2) | rev.2 đổi kiểu control Kênh bán thành **Dropdown** nhưng mô tả vẫn "chọn 1 **hoặc nhiều**" + "Tag có nút ×" (đặc trưng multi-select) → kiểu control thực tế là single hay multi? | **"multi"** (QC xác nhận 2026-07-07) — chữ "Dropdown" ở rev.2 là ghi chưa chính xác | **RESOLVED** | 2026-07-07 | SC-PROMO-027/054 giữ hành vi multi-select (bỏ nhãn "Dropdown") |
| C-PROMO-010 | REQ-PROMO-017 | §2 field STT 5 (rev.2) | rev.2 nhắc "Chuyển đổi giữa **2 Tab** giữ nguyên Data" nhưng chỉ còn định nghĩa **1 tab "SKU Main"** (đã gỡ "Tab SKU trong gói") → tab thứ 2 là tab nào, hiển thị gì? | **"tab sku để trống chưa làm (phát triển sau)"** (QC xác nhận 2026-07-07) — tab 2 = "SKU", để trống có chủ đích, phát triển ở version/sprint sau | **RESOLVED** | 2026-07-07 | SC-PROMO-057 unblocked; SC-PROMO-030/055 dùng tên tab "Gói bán" (xem C-PROMO-012) |
| C-PROMO-011 | REQ-PROMO-034 | DOC-v1.3-06 đoạn 1 | Note 0707 nói để trống Gói tính cước + Chu kỳ = nội dung áp dụng cả gói bán; NHƯNG URD rev.2 (REQ-PROMO-018/019) quy định 2 trường này = **"Y" (bắt buộc chọn)**, Gói tính cước mặc định "Trả trước" — không khớp việc để trống | **"rule mới không bắt buộc nhé"** (QC xác nhận 2026-07-07) — Gói tính cước + Chu kỳ = optional; cột "Y" ở rev.2 là sai, cần BA sửa URD | **RESOLVED** | 2026-07-07 | SC-PROMO-056 unblocked; REQ-PROMO-018/019 cập nhật optional |
| C-PROMO-012 | REQ-PROMO-035 | DOC-v1.3-06 đoạn 2 | Ảnh 0707: tab 1 tên **"Gói bán"**, tab 2 tên **"SKU"** (stub) — NHƯNG URD rev.2 nói tab 1 đã đổi tên thành **"SKU Main"** và tab "SKU trong gói" (cũ) đã bị xóa hoàn toàn | **"hiện tại sẽ có 2 tab Gói bán/tab SKU (tab này để trống)"** (QC xác nhận 2026-07-07) — tên tab 1 = "Gói bán" (KHÔNG đổi tên); câu "SKU Main" trong rev.2 là sai | **RESOLVED** | 2026-07-07 | SC-PROMO-030 sửa lại tên tab = "Gói bán"; SC-PROMO-057 unblocked |
| C-PROMO-013 | REQ-PROMO-023 | DOC-v1.3-06 đoạn 3 | Note nói thêm dòng qua nút "+" để khai báo nội dung riêng theo từng chu kỳ, dẫn "xem ở màn tiếp theo" nhưng **không có ảnh màn kế tiếp** trong file | — | **OPEN (gap, non-blocking)** | — | Thiếu bằng chứng hành vi chi tiết dòng thêm (validate Gói tính cước/Chu kỳ ra sao khi CÓ chọn? trùng dòng?); không chặn 54 SC hiện có — cần BA bổ sung ảnh |
| C-PROMO-014 | REQ-PROMO-020 | §2 Exception Flow vs REQ-PROMO-019 §2 field STT 6 | REQ-PROMO-020 quy định error message "Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác."; REQ-PROMO-019 lại quy định "chu kỳ đã chọn sẽ bị ẩn" — 2 rule mâu thuẫn (nếu option bị ẩn thì không bao giờ có thể chọn trùng để phát sinh error) | **"Bỏ rule này Hiển thị 'Chu kỳ đã tồn tại...' => Không cho phép chọn, chu kỳ được chọn sẽ bị ẩn"** (QC bằng lời qua chat, 2026-07-07) — bỏ hẳn error-message flow, giữ duy nhất rule ẩn option | **RESOLVED** | 2026-07-07 | REQ-PROMO-020/SC-PROMO-034 DEPRECATED; SC-PROMO-033 (REQ-PROMO-019) là nguồn duy nhất; TC-PROMO-034 cần deprecate khi regenerate |
| C-PROMO-015 | REQ-PROMO-017 | §2 field STT 5 · block "Logic hiển thị" | Rule hiện có phân biệt Dịch vụ Main (hiển thị chung chu kỳ) vs Thiết bị Main (AND/intersection) khi load Sản phẩm cho tab "Gói bán"; QC nay nói KHÔNG phân biệt loại, và nhắc thêm loại "Phí" chưa từng xuất hiện trong DOC-v1.3-01 | **"tab Gói bán -> sản phẩm load Gói bán ko phân biệt dịch vụ hay thiết bị hay phí"** (QC bằng lời qua chat, 2026-07-07) — load đồng nhất, không tách nhóm theo loại SKU | **OPEN (non-blocking)** | — | SC-PROMO-029 cập nhật phần LOAD (không phân biệt loại); còn hở: (a) phạm vi "Phí" — loại SKU mới, cần QC/BA xác nhận; (b) rule AND/intersection (C-PROMO-007) có còn áp dụng sau khi bỏ phân biệt loại không. Không chặn 54 SC hiện có |
| C-PROMO-016 | REQ-PROMO-018 | §2 field "Gói tính cước" | Rule hiện có: mặc định "Trả trước", enable/disable theo loại SKU — QC nhấn mạnh lại "luôn luôn" mặc định Trả trước | **"Gói tính cước mặc định luôn là trả trước"** (QC bằng lời qua chat, 2026-07-07) — củng cố, không đổi hành vi enable/disable | **❌ SUPERSEDED (BA chốt 2026-07-17)** — C-PROMO-011 thắng, đáp án này SAI | 2026-07-07 | ⚠️ Verify UI thật (VR-008/014/018) luôn cho `value:""` — mâu thuẫn C-PROMO-011. **✅ BA chốt 2026-07-17: mặc định RỖNG đúng, C-PROMO-016 supersede.** BUG-005 → Closed (Not a Bug). SC-PROMO-032 Expected Result đã sync (§4). |
| C-PROMO-017 | REQ-PROMO-004 | §1 BR-04 + Basic Flow b6 (via bug ticket ngoài hệ thống "TC_04", recheck VR-017) | Doc rev.2 nói Enter hoạt động cho "các bộ lọc" (ngụ ý mọi trường), nhưng UI thật Enter chỉ submit search khi ở ô "Lọc theo gói bán" (free-text) — 4 filter dropdown/multi-select còn lại (Loại gói/Loại sản phẩm/Dịch vụ-Thiết bị/SKU) không phản hồi Enter | **BA đồng ý như hiện tại — hành vi này nhất quán trên toàn hệ thống các chức năng khác, không riêng PROMO** (BA qua chat, 2026-07-17) | **RESOLVED (Won't Fix — By Design)** | 2026-07-17 | BUG-013 → Closed (Won't Fix, system-wide). SC-PROMO-009 Expected Result đã sync (§4): Enter chỉ áp dụng ô free-text, các trường dropdown/multi-select dùng nút "Tìm kiếm". |
| C-PROMO-018 | REQ-PROMO-019/020 | §2 field STT 6 vs Exception Flow (via vibe-test VR-015, full `--all` re-run) | Rule đã chốt (C-PROMO-014, 2026-07-07) là "ẩn option real-time khi chọn trùng ở dòng khác" — nhưng UI thật KHÔNG ẩn real-time, chỉ validate khi bấm Lưu với message MỚI `"Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."` (khác cả message cũ đã deprecated lẫn kỳ vọng "ẩn dropdown, không có exception flow") | **BA đồng ý như hiện tại — giữ nguyên hành vi validate-on-Save** (BA qua chat, 2026-07-17), không cần Dev sửa thành real-time | **RESOLVED (Won't Fix — By Design)** | 2026-07-17 | BUG-009 → Closed (Won't Fix). SC-PROMO-033 Expected Result đã sync (§4); TC-PROMO-034 (message cũ) DEPRECATED HẲN, không hồi sinh dưới hình thức nào. |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-PROMO-001 — Loại gói (Tạo mới): chọn để filter vs auto theo Gói bán ✅ RESOLVED
**Source Quote (ambiguous):**
> "2 | Loại gói | Dropdown (chọn 1) | Y | … Hệ thống lọc theo loại gói để lấy ra danh sách các gói bán có loại gói tương ứng"
> — đối lập với — "BR-02: Loại gói hiển thị tự động theo Gói bán đã chọn, người dùng không chỉnh sửa."

**Source Location:** `DOC-v1.3-01 §2 · field STT 2 vs Business Rules BR-02`
**Analyst Note:** Bảng field xác định Loại gói là input bắt buộc người dùng chọn TRƯỚC để lọc Gói bán; BR-02 lại nói Loại gọi là read-only tự sinh theo Gói bán. Hai luồng loại trừ nhau. BR-02 có thể là tàn dư copy từ ngữ cảnh khác.
**✅ Resolution (BA 2026-06-29):** Đúng theo bảng field — người dùng **chọn Loại gói TRƯỚC để lọc Gói bán**. BR-02 là BA điều chỉnh sót → **bỏ BR-02**. SC-PROMO-025 expected = chọn Loại gói → Gói bán chỉ list gói cùng Loại gói đang hoạt động. **RESOLVED → unblock SC-PROMO-025.**

#### C-PROMO-002 — Chỉnh sửa đơn: 3 trường readonly hay editable ✅ RESOLVED
**Source Quote (ambiguous):**
> "1. Hệ thống hiển thị màn hình Chỉnh sửa với dữ liệu hiện tại của bản ghi; Gói bán, Loại gói, Kênh bán hiển thị chỉ đọc."
> — đối lập với bảng field §3 — "3 | Gói bán | … | Cho phép người dùng chỉnh sửa…", "4 | Kênh bán | … | Cho phép người dùng chỉnh sửa…"

**Source Location:** `DOC-v1.3-01 §3 · Basic Flow b1 vs fields STT 2,3,4`
**Analyst Note:** Mâu thuẫn trực tiếp giữa luồng và bảng field về tính sửa được của Gói bán/Loại gói/Kênh bán khi edit đơn. Quyết định ảnh hưởng SC-PROMO-046.
**✅ Resolution (BA 2026-06-29):** 3 trường Gói bán / Loại gói / Kênh bán = **Cho phép chỉnh sửa** (editable, theo bảng field §3). Câu "hiển thị chỉ đọc" ở Basic Flow b1 sai → bỏ. **RESOLVED → unblock SC-PROMO-046.**

#### C-PROMO-004 — Tập giá trị Chu kỳ (1–13 vs 1–36 vs meta-data)
**Source Quote (ambiguous):**
> "Giá trị chu kỳ của sản phẩm dịch vụ: Từ 1 đến 36 tháng." — và — "Nếu là Dịch vụ Main thì mặc định hiển thị chung theo chu kỳ từ 1 đến 13 tháng"

**Source Location:** `DOC-v1.3-01 §2 · field STT 6 + Giá trị khởi tạo`
**Analyst Note:** Range tổng (1–36) khác range mặc định hiển thị (1–13); CMT#16 còn nhắc "50 tháng".
**✅ Resolution (BA 2026-06-29, RE-RESOLVED 2026-07-10):** ~~Màn load init mặc định 13 dòng (13 chu kỳ)~~ — **rule này đã bị BỎ.** Màn Tạo mới/Chỉnh sửa nhiều mặc định chỉ load **1 dòng chu kỳ trống**; người dùng **chọn thêm thủ công** bằng "+ Thêm chu kỳ", **tối đa 36 chu kỳ**; mỗi chu kỳ nhận giá trị tháng trong khoảng 1–36 (giữ nguyên). "50 tháng" trong comment = nhầm (không đổi). SC-PROMO-039 (BVA max 36 chu kỳ/Dịch vụ) giữ nguyên; **SC-PROMO-030 bỏ kiểm thử default = 13 dòng** (đã verify qua vibe-test VR-006: default = 1 dòng là hành vi ĐÚNG). **RESOLVED.**

#### C-PROMO-007 — Gộp cấu hình khi chọn nhiều gói / định nghĩa "cùng Loại gói"
**Source Quote (ambiguous):**
> "- Chọn gói A thì danh sách sản phẩm load theo A - Nếu chọn sang B có danh sách sản phẩm khác A thì sao? - Nếu chọn sang C có danh sách sản phẩm giống 1 phần của A thì sao?" (CMT#13)
> "Nếu gói A có config 1,2,3 - gói B có config 1,2,4,5 - gói C có config 1,2,3 - gói D có config 1,5,6 >>> load lên ra sao? sao phân biệt config…" (CMT#48)

**Source Quote (BA bổ sung 2026-06-23 — giải quyết phần hiển thị/gộp):**
> "Thiết bị đi kèm + Dịch vụ/Thiết bị bổ sung được hiển thị theo điều kiện OR của tất cả các gói. Distinct loại bỏ những SKU trùng nhau chỉ lấy 1 SKU đại diện cho các gói để hiển thị. nếu các SKU khác nhau thì hiển thị tất cả."

**Source Location:** `DOC-v1.3-01 §2 block "Định nghĩa sản phẩm trong gói" + §4 Business Rules (comments CMT#10/#13/#48)` + BA bổ sung khớp ghi chú image5 (Open API Product Hub)
**Analyst Note (cập nhật 2026-06-29 → RESOLVED, sau đó SỬA LẠI 2026-07-07):** ~~BA chốt quy tắc hợp nhất hiển thị SKU đa-gói = OR (union) + DISTINCT~~ — **❌ SAI, đã đảo ngược 2026-07-07 (xem Resolution mới dưới).**
**✅ Resolution phần định nghĩa (BA 2026-06-29):** điều kiện enable **Chỉnh sửa nhiều** = các gói phải **cùng Loại gói VÀ cùng config** (trùng cả Loại gói lẫn cấu hình sản phẩm/SKU). Gói khác config → không cho gộp bulk edit. → SC-PROMO-050/051 expected = chỉ enable khi cùng Loại gói + cùng config. **RESOLVED hoàn toàn → unblock SC-PROMO-050, 051.** (Phần này KHÔNG đổi bởi update 07/07.)
**✅ Resolution phần hiển thị SKU đa-gói (QC SỬA LẠI 2026-07-07 — thay thế answer OR+DISTINCT 2026-06-23):** Logic thực tế = **AND / GIAO (intersection) TUYỆT ĐỐI** — chỉ SKU có mặt ở **TẤT CẢ** các gói đã chọn mới hiển thị; nếu không SKU nào chung cho tất cả → danh sách **rỗng**. Ví dụ QC cung cấp:
  - Gói A={sku1,sku2}, Gói B={sku3,sku4}, Gói C={sku5,sku6} → **Load rỗng**
  - Gói A={sku1,sku2}, Gói B={sku3,sku4}, Gói C={sku1,sku6} → **Load rỗng** (sku1 chung A+C nhưng B không có)
  - Gói A={sku1,sku2}, Gói B={sku1,sku4}, Gói C={sku1,sku6} → **Load sku1** (sku1 có ở cả 3 gói)
  Áp dụng cho nhóm **Thiết bị Main** (nhóm đi kèm/Extra đã DEPRECATED ở rev.2, không còn liên quan). **RESOLVED HOÀN TOÀN 2026-07-07 → SC-PROMO-029 cập nhật logic AND (thay OR+DISTINCT).**

#### C-PROMO-011 — Gói tính cước + Chu kỳ: "Y" bắt buộc (rev.2) vs để trống = cả gói bán (note 0707) ✅ RESOLVED
**Source Quote (mâu thuẫn):**
> "Gói tính cước | Dropdown | **Y** | Mặc định trả trước | …" (DOC-v1.3-01 rev.2 §2 field "Gói tính cước")
> "Chu kỳ | Dropdown (chọn 1) | **Y** | …" (DOC-v1.3-01 rev.2 §2 field STT 6)
> — đối lập với — "Nếu không chọn gói tính cước và chu kì thì hiểu là nhập content cho cả gói bán" (DOC-v1.3-06 đoạn 1)

**Source Location:** `DOC-v1.3-01 rev.2 §2 field "Gói tính cước" + field STT 6` vs `DOC-v1.3-06 đoạn 1`
**Analyst Note:** URD chính (rev.2) đánh dấu cả 2 trường là bắt buộc ("Y") — Gói tính cước còn có default "Trả trước". Ảnh 0707 cho thấy dropdown Gói tính cước VÀ Chu kỳ đều để trống ở dòng mặc định, và note giải thích đây là hành vi có chủ đích (= nội dung cho cả gói). Hai nguồn tài liệu mâu thuẫn trực tiếp về việc 2 trường có bắt buộc hay không.
**✅ Resolution (QC xác nhận 2026-07-07):** *"rule mới không bắt buộc nhé"* — Gói tính cước + Chu kỳ = **KHÔNG BẮT BUỘC (optional)**. Cột "Y" trong bảng field rev.2 là **sai/lỗi soạn thảo**, cần BA sửa lại (N/optional) khi cập nhật URD chính thức. Validation "Trường này là bắt buộc" (REQ-PROMO-016) KHÔNG áp dụng cho 2 trường này. → **RESOLVED → unblock SC-PROMO-056.**

#### C-PROMO-012 — Tên tab 1 UI thực tế ("Gói bán") vs URD rev.2 ("SKU Main") ✅ RESOLVED
**Source Quote (mâu thuẫn):**
> "5 | Sản phẩm | … **Tab SKU Main** | Tab Button | … Hiển thị danh sách SKU là Dịch vụ Main - chính hoặc Thiết bị Main - chính của gói" (DOC-v1.3-01 rev.2 §2 field STT 5)
> — đối lập với ảnh — tab 1 hiển thị chữ **"Gói bán"** (active), tab 2 hiển thị chữ **"SKU"** (DOC-v1.3-06 ảnh đính kèm)

**Source Location:** `DOC-v1.3-01 rev.2 §2 field STT 5` vs `DOC-v1.3-06 ảnh đính kèm (đoạn 2)`
**Analyst Note:** rev.2 URD khẳng định tab đầu đã đổi tên "gói bán" → "SKU Main" và tab "SKU trong gói" (tab 2 cũ) đã bị xóa hoàn toàn. Ảnh UI mới nhất (07/07) lại cho thấy tab 1 vẫn tên "Gói bán" và có tab 2 tên "SKU".
**✅ Resolution (QC xác nhận 2026-07-07):** *"hiện tại sẽ có 2 tab Gói bán/tab SKU (tab này để trống)"* — xác nhận đúng **2 tab: "Gói bán" (tab chính, có data) + "SKU" (tab phụ, để trống — xem C-PROMO-010)**. Tab 1 **KHÔNG đổi tên** thành "SKU Main" — câu đó trong URD rev.2 là **sai**, cần BA sửa lại. → **RESOLVED → SC-PROMO-030 sửa tên tab = "Gói bán"; SC-PROMO-057 unblocked.**

#### C-PROMO-010 — Tab thứ 2 của "Sản phẩm" là gì ✅ RESOLVED (2026-07-07)
**Source Quote (thiếu định nghĩa rev.2):**
> "5 | Sản phẩm | … **Chuyển đổi giữa 2 Tab** vẫn phải giữ nguyên được Data đã điền. **Tab SKU Main** | … Hiển thị danh sách SKU là Dịch vụ Main - chính hoặc Thiết bị Main - chính"

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 5` + `DOC-v1.3-06 đoạn 2`
**Analyst Note:** rev.2 nhắc "2 Tab" nhưng chỉ định nghĩa 1 tab "SKU Main" → tab thứ 2 không rõ.
**✅ Resolution (QC xác nhận 2026-07-07):** *"tab sku để trống chưa làm (phát triển sau)"* — tab thứ 2 = **"SKU"**, hiện **để trống có chủ đích, CHƯA phát triển** — sẽ làm ở sprint/version sau (ngoài scope v1.3). v1.3 chỉ cần test: tab hiển thị, click vào ra empty state, không có input/chức năng nào khác. → **RESOLVED → unblock SC-PROMO-057.**

#### C-PROMO-013 — Hành vi thêm dòng per-chu-kỳ qua nút "+" — thiếu ảnh "màn tiếp theo" (gap, non-blocking)
**Source Quote:**
> "Muốn thêm content cho từng chu kì, thì add thêm dòng, xem ở màn tiếp theo" (DOC-v1.3-06 đoạn 3)

**Source Location:** `DOC-v1.3-06 đoạn 3`
**Analyst Note:** Note dẫn chiếu "màn tiếp theo" để minh họa nhưng **file `update ngay 0707.odt` chỉ có 1 ảnh** (màn Tạo mới ở đoạn 1/2) — không có ảnh minh họa cho hành vi thêm dòng per-chu-kỳ. Thiếu bằng chứng cho: dòng thêm mới có bắt buộc chọn Gói tính cước + Chu kỳ (khác dòng mặc định để trống) không; validate trùng chu kỳ giữa các dòng thêm ra sao. **⚠️ Cập nhật 2026-07-07 (3):** tham chiếu "REQ-PROMO-020 'Chu kỳ đã tồn tại'" trong câu hỏi gốc nay lỗi thời — REQ-PROMO-020 đã **DEPRECATED** (xem C-PROMO-014); hành vi trùng chu kỳ (nếu có) sẽ theo REQ-PROMO-019 (ẩn option đã chọn), không còn error-message. **Non-blocking** — nút "+" (REQ-PROMO-023/SC-PROMO-039) vẫn giữ nguyên hành vi đã biết (thêm chu kỳ, max 36); chỉ thiếu chi tiết UI/behavior của dòng mới khi kết hợp với rule "cả gói bán" (REQ-PROMO-034). Cần BA bổ sung ảnh/mô tả màn tiếp theo.

#### C-PROMO-014 — Chu kỳ trùng: bỏ error message, chỉ giữ "ẩn option" ✅ RESOLVED
**Source Quote (rule cũ, mâu thuẫn):**
> REQ-PROMO-020: "- Trùng chu kỳ trong cùng một sản phẩm → hiển thị \"Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác.\"" (`DOC-v1.3-01 §2 · Exception Flow`)
> — đối lập với — REQ-PROMO-019: "Chu kỳ chỉ được phép chọn 1 lần, chu kỳ đã chọn sẽ bị ẩn" (`DOC-v1.3-01 rev.2 §2 · field STT 6`)

**Source Location:** `DOC-v1.3-01 §2 Exception Flow vs rev.2 §2 field STT 6` + QC bằng lời qua chat, 2026-07-07
**Analyst Note:** Hai rule loại trừ nhau — nếu UI ẩn option chu kỳ đã chọn ngay từ dropdown thì người dùng không thể thao tác chọn trùng, nên exception "Chu kỳ đã tồn tại" không bao giờ phát sinh trong thực tế.
**✅ Resolution (QC bằng lời, 2026-07-07):** *"Bỏ rule này Hiển thị 'Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác.' => Không cho phép chọn, chu kỳ được chọn sẽ bị ẩn"* — xác nhận bỏ hẳn error-message flow (REQ-PROMO-020). Hành vi chuẩn duy nhất = ẩn option đã chọn (REQ-PROMO-019/SC-PROMO-033). **RESOLVED → REQ-PROMO-020/SC-PROMO-034 DEPRECATED.**

#### C-PROMO-015 — Load sản phẩm tab "Gói bán": không phân biệt loại SKU (Dịch vụ/Thiết bị/Phí) 🟡 OPEN (non-blocking)
**Source Quote (rule cũ):**
> "Logic hiển thị Danh sách sản phẩm trong gói — Tab gói bán - Hiển thị Dịch vụ Main + Thiết bị Main (dựa vào cấu hình gói). Nếu là Dịch vụ Main thì mặc định hiển thị chung theo chu kỳ từ 1 đến 13 tháng của 1 hoặc nhiều gói. Nếu là Thiết bị Main thì hiển thị tất cả thiết bị của 1 hoặc nhiều gói" (`DOC-v1.3-01 rev.2 §2 · block "Logic hiển thị"`)

**Source Location:** `DOC-v1.3-01 rev.2 §2 · field STT 5 + block "Logic hiển thị"` + QC bằng lời qua chat, 2026-07-07
**Analyst Note:** Rule gốc phân biệt 2 nhóm (Dịch vụ Main / Thiết bị Main) với cách hiển thị khác nhau; "Phí" chưa từng được nhắc trong doc.
**Update (QC bằng lời, 2026-07-07):** *"tab Gói bán -> sản phẩm load Gói bán ko phân biệt dịch vụ hay thiết bị hay phí"* — khi LOAD sản phẩm cho tab "Gói bán", hệ thống không lọc/tách theo loại SKU.
**🟡 Status: OPEN (non-blocking)** — áp dụng phần rõ ràng (bỏ phân biệt loại ở bước LOAD) vào SC-PROMO-029; còn 2 điểm cần QC/BA xác nhận thêm trước khi coi là đầy đủ: (a) "Phí" là nhóm SKU gì, có SKU dạng phí trong "Gói bán" hay không; (b) rule AND/intersection (C-PROMO-007, cho trường hợp chọn nhiều gói) có còn áp dụng cho tất cả loại SKU sau khi bỏ phân biệt, hay chỉ áp dụng lúc hiển thị (không phải lúc load). Không chặn 54 SC hiện có — cần làm rõ trước khi regenerate TC-PROMO-029 để tránh sai lệch.

#### C-PROMO-016 — Gói tính cước: mặc định luôn "Trả trước" ✅ RESOLVED (confirmed)
**Source Quote (rule cũ):**
> "Gói tính cước | Dropdown | Y | Mặc định trả trước | … Cho phép người dùng chọn 1 giá trị Gói tính cước Trả trước Trả sau Disable với các SKU có Hình thức quản lý = Thiết bị đi kèm hoặc Thiết bị lẻ" (`DOC-v1.3-01 §2 · field "Gói tính cước"`)

**Source Location:** `DOC-v1.3-01 §2 · field "Gói tính cước"` + QC bằng lời qua chat, 2026-07-07
**Analyst Note:** Rule gốc đã ghi default "Trả trước"; QC nhấn mạnh lại "luôn luôn" — không rõ ban đầu liệu default có thay đổi theo ngữ cảnh (vd disabled state hiển thị blank) hay không.
**✅ Resolution (QC bằng lời, 2026-07-07):** *"Gói tính cước mặc định luôn là trả trước"* — xác nhận giá trị default "Trả trước" áp dụng trong MỌI trường hợp field ở trạng thái enable, không có ngoại lệ. Không đổi rule enable/disable theo loại SKU. **RESOLVED (confirmed, không đổi SC-PROMO-032).**

## 7. Automation Context (nếu có)
- **Framework:** Playwright + TypeScript (xem `10_source-code/`) — nhưng **module admin Product Hub chưa có URL/scaffold**. Automation v1.3 chưa khả thi tới khi có môi trường (RISK-PROMO-01). Test Plan v1.0 = Manual.

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.3/requirement_traceability.md` | Ma trận truy vết REQ↔DOC↔SC↔CL |
| Test Scenario Map | `02_analyze-requirements/v1.3/test_scenario_map.md` | Chi tiết scenarios + Source Quote per SC |
| Test Data Catalog | `02_analyze-requirements/v1.3/test_data_catalog.md` | Dữ liệu test valid/invalid/boundary |
| Risk Assessment | `02_analyze-requirements/v1.3/risk_assessment.md` | Đánh giá rủi ro |
| Long-quote sidecar | `02_analyze-requirements/v1.3/quotes/REQ-PROMO-017.md` | Logic phân loại SKU (>500 ký tự) |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.3-01 rev.1 | 2026-06-29 | 52 | fragments/TC-PROMO-v1.3.xlsx | P1:22, P2:25, P3:5 | standard | N/A | ~~STALE~~ superseded by REGENERATE dưới |
| DOC-v1.3-01 rev.2 + DOC-v1.3-06 | 2026-07-07 | 54 active (57 cumulative, 3 DEPRECATED) | fragments/TC-PROMO-v1.3.xlsx (+ synced vào TC-MASTER-v1.3.xlsx + TC-MASTER-LATEST.xlsx) | P1:22, P2:25, P3:7 | standard | N/A | ✅ **94/100 APPROVED** (2026-07-07, agent mode, MODULE — inline, không tạo file riêng) |
| vibe-test VR-006 finding | 2026-07-10 | 1 MODIFIED (TC-PROMO-030 only) | fragments/TC-PROMO-v1.3.xlsx + TC-MASTER-v1.3.xlsx (PROMO+ALL) + TC-MASTER-LATEST.xlsx | (không đổi tổng, targeted sync) | standard | N/A | ⚠️ cần re-check riêng TC-030 (94/100 2026-07-07 chưa cover nội dung mới) |
| vibe-test VR-018 + BA chốt qua chat | 2026-07-17 | 3 MODIFIED (TC-PROMO-009/032/033) + 1 DEPRECATED (TC-PROMO-034, re-confirmed) | fragments/TC-PROMO-v1.3.xlsx + TC-MASTER-v1.3.xlsx (PROMO+ALL) + TC-MASTER-LATEST.xlsx | (không đổi tổng, targeted sync) | standard | N/A | ⚠️ cần re-check riêng TC-009/032/033/034 (94/100 2026-07-07 chưa cover nội dung mới) |

> ✅ **2026-07-17 REGENERATE targeted (TC-PROMO-009/032/033/034):** BA chốt qua chat 3 quyết định sau vibe-test VR-018 (đóng BUG-005/009/013) — xem C-PROMO-016 SUPERSEDED + C-PROMO-017/018 RESOLVED (§6) và §4 Expected Result đã sync. Đã đồng bộ tiếp xuống Excel: TC-PROMO-009 (Enter chỉ hoạt động ô free-text), TC-PROMO-032 (Gói tính cước default rỗng), TC-PROMO-033 (chu kỳ trùng validate-on-Save + message mới) MODIFIED; TC-PROMO-034 Lifecycle NEW→DEPRECATED (re-confirmed, chưa từng áp dụng vào Excel từ quyết định 2026-07-07). Áp dụng vào `fragments/TC-PROMO-v1.3.xlsx`, `TC-MASTER-v1.3.xlsx` (sheet PROMO + ALL), `TC-MASTER-LATEST.xlsx`. TC PROMO active **54→53** (57 cumulative không đổi) — giảm 1 do TC-PROMO-034 chuyển NEW→DEPRECATED (re-confirm quyết định 2026-07-07, nay mới sync vào Excel); khớp đúng với §3/§4 (53 active) vốn đã ghi từ 2026-07-07. Chi tiết: `03_test-cases/v1.3/CHANGELOG.md` mục 2026-07-17.
>
> ✅ **2026-07-10 REGENERATE targeted (TC-PROMO-030 only):** vibe-test VR-006 phát hiện màn Tạo mới/Chỉnh sửa nhiều PROMO chỉ auto-load **1 dòng chu kỳ trống** mặc định, không phải 13 dòng như rule cũ. QC xác nhận cùng ngày: rule "default 13 dòng" (C-PROMO-004) đã bị BỎ. Đã sync Test Title + Expected Result + Notes của TC-PROMO-030 trong `fragments/TC-PROMO-v1.3.xlsx`, `TC-MASTER-v1.3.xlsx` (sheet PROMO + ALL), `TC-MASTER-LATEST.xlsx`. Số lượng TC PROMO không đổi (vẫn 53 active). Chi tiết: `03_test-cases/v1.3/CHANGELOG.md` mục 2026-07-10.
>
> ✅ **2026-07-07 REGENERATE hoàn tất:** DEPRECATE TC-PROMO-031/035/052 (giữ row, strike font, Lifecycle=DEPRECATED, Status=N/A — không xóa để giữ traceability); MODIFY TC-PROMO-008 (SKU cascade theo Service), TC-PROMO-009 (+Enter trigger), TC-PROMO-029 (logic AND/intersection thay OR+DISTINCT, 3 kịch bản data cụ thể), TC-PROMO-030 (note tên tab "Gói bán" xác nhận), TC-PROMO-043 (note BR-06 unique); NEW TC-PROMO-053 (chặn tạo trùng cặp), TC-PROMO-054 (ẩn kênh đã dùng), TC-PROMO-055 (giữ data khi đổi tab), TC-PROMO-056 (rule cả gói bán — optional), TC-PROMO-057 (tab SKU empty state). Overview (fragment + master) + ALL sheet + Overview tổng đã cập nhật số liệu (120 TC active toàn v1.3).
> ✅ **2026-07-07 review-tc (Mode MODULE, independent agent):** Score **94/100 APPROVED** (Gate G1 PASS). 0 Critical · 1 Major (R2-04 TC-PROMO-026 thiếu data test số lượng gói lớn theo RISK-PROMO-05) · 3 Minor (R3-06 TC-PROMO-006 gộp 2 điều kiện trong 1 step; R4-01 TC-PROMO-030 title còn "gói bán" viết thường trong khi TC-055/057 viết "Gói bán" hoa — **sót lại từ regenerate hôm nay, chưa fix Title/Steps dù Notes đã đúng**; R3-04 TC-PROMO-028 chưa cover case Loại gói để trống theo data catalog). R4-10 lifecycle cross-check: 0 mismatch (khớp hoàn toàn MASTER-MEMORY). R2-01/02 coverage: 57/57 scenario có TC, 0 gap. Không tạo file review-report riêng (Mode MODULE = inline theo skill spec) — chi tiết đầy đủ trong response chat 2026-07-07.
>
> (Lịch sử) ⚠️ **rev.2 (2026-07-03) → 52 TC cần REGENERATE:** bộ 52 TC (APPROVED 100/100) sinh theo DOC rev.1. Sau bản URD sửa 03/07: DEPRECATE TC-PROMO-031/035/052, sửa TC-PROMO-008/027/029/030/043, thêm TC-PROMO-053/054/055 — **đã thực hiện ở dòng REGENERATE trên**, gộp cùng đợt với DOC-v1.3-06 (07/07).
> ✅ **Priority drift đã sync (2026-06-29 health-check):** rev.1 = P1:22 / P2:25 / P3:5. Số cũ 23/21/8 đã bỏ.
