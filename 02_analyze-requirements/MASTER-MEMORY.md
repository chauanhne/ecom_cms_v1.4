# MASTER-MEMORY — Cross-Version Registry

> Cập nhật lần cuối: 2026-06-20
> Active version: v1.0

## 1. Version Registry
| Version | Release Date | Input Folder | Analyze Folder | Status | Tổng DOC | Tổng SC (all) | Tổng SC (new+mod) | Parent |
|---------|-------------|-------------|----------------|--------|----------|--------------|-------------------|--------|
| v1.0 | TBD | 00_input/v1.0/ | 02_analyze-requirements/v1.0/ | Analyzed | 1 | 68 | 68 | — |

## 2. DOC ID Registry (Global)
| DOC ID | Version | File | Loại | Modules |
|--------|---------|------|------|---------|
| DOC-v1.0-01 | v1.0 | ECP_tongdaiwifi.xlsx | Spec (Excel, 6 sheet) | COMMON, UF, INET, AP, CAM |

## 3. Scenario Lifecycle (Cross-Version)
> Version đầu (tất cả NEW) → roll-up gọn per module. Từ delta version sẽ liệt kê per-SC cho MODIFIED/CARRIED/DEPRECATED.

| Module | Origin | Lifecycle | Count |
|--------|--------|-----------|-------|
| COMMON | v1.0 | NEW | 27 |
| UF | v1.0 | NEW | 8 |
| INET | v1.0 | NEW | 15 |
| AP | v1.0 | NEW | 9 |
| CAM | v1.0 | NEW | 9 |
| **Tổng** | | | **68** |

## 4. Regression Scope
### v1.0
**Phải test (new + modified):**
| SC ID | Type | Lý do |
|-------|------|-------|
| Tất cả 68 SC (v1.0) | Functional/Business Rule/Integration/UI | Version đầu — toàn bộ là NEW, phải test |

**Nên regression (carried — high risk):**
| SC ID | Type | Lý do |
|-------|------|-------|
| — | — | (chưa có version trước) |

**Không cần test (carried — low risk, stable):**
| SC ID | Type | Lý do |
|-------|------|-------|
| — | — | (chưa có version trước) |

## 5. Version Comparison
(Từ v2 trở đi)

## 6. TC Files Registry
| Version | TC-MASTER File | Tổng TC | Ngày consolidate | Status |
|---------|---------------|---------|-------------------|--------|
| v1.0 | 03_test-cases/v1.0/TC-MASTER-v1.0.xlsx | 68 | 2026-06-20 | ✅ Consolidated · review 97/100 APPROVED · LATEST synced |

## 7. Downstream Path Registry
| Skill | Active Version Path |
|-------|-------------------|
| generate-tc | 03_test-cases/v1.0/ |
| review-tc | 11_tc-review/ |
| test-runs | 08_test-runs/ |
| reports | 09_reports/ |

## 8. Pipeline Status — v1.0
> Status ∈ NOT_STARTED / IN_PROGRESS / PARTIAL / COMPLETED / SKIPPED / FAILED.

| # | Skill | Status | Last Run | Scope | Output | Notes |
|---|-------|--------|----------|-------|--------|-------|
| 0.5 | init-source-code | COMPLETED | 2026-06-20 | archetype=playwright-ts | 10_source-code/ (15 files) + MEMORY.md §2 structured | Playwright+TS web stack. npm install ✅ + tsc ✅. baseURL=staging, system Chrome channel. ⚠️ Automation was Scope OUT v1.0 — started by explicit user request, reconcile với plan owner |
| 1 | init-project | COMPLETED | 2026-06-20 | — | CLAUDE.md/PIPELINE.md/COMMANDS.md | — |
| 2 | create-test-plan | COMPLETED | 2026-06-20 | v1.0 | 01_test-plans/TP-MASTER-ecp-v1.0.md | Master, Manual, 4 module + COMMON |
| 3 | analyze-requirements | COMPLETED | 2026-06-20 | v1.0 | 02_analyze-requirements/v1.0/ (5 files) + MASTER-MEMORY | 36 REQ / 68 SC / 6 CL (1 BLOCKER) |
| 4 | generate-tc | COMPLETED | 2026-06-20 | v1.0 (all modules) | 03_test-cases/v1.0/TC-MASTER-v1.0.xlsx (68 TC) + LATEST | standard mode; consolidated 5 fragments. TC-COMMON-015 Blocked (C-COMMON-001) |
| 5 | review-tc | COMPLETED | 2026-06-20 | v1.0 (68 TC, fragments) | 11_tc-review/review-report-v1.0.md | Recheck 97/100 APPROVED · G1 PASS · 0C/0Major/0Minor (was 85 → fixed 3 Major) |
| 6 | scan-source-code | COMPLETED | 2026-06-20 | 10_source-code/ (playwright-ts) | 10_source-code/MEMORY.md §1-§11,§18 populated | TS variant. 8 .ts files, BasePage abstract, 0 concrete pages / 0 specs (fresh scaffold). Path aliases @pages/@utils/@tests. Ready for implement-automation |
| 7 | implement-automation | PARTIAL | 2026-06-20 | COMMON + service registry + AP parameter-hóa | 10_source-code/src: pages/* + tests/common.spec.ts + tests/services.config.ts | Playwright TS. UPDATE: fix RUN-001 fails → RUN-002 22P/0F. + Service Registry (matrix-as-code) + parameter-hóa COMMON cho **Camera + AP** (RUN-003 54 test: 41P/0F/2flaky/11skip). AP dùng chung CheckoutPage. SC-COMMON-015 no-policy = data đặc thù SP (noPolicyAddress per service). Pending: spec đặc thù per-service + UF entry (SĐT readiness) + InetCheckoutPage 3-step |
| 8 | review-src-tc | COMPLETED | 2026-06-20 | module COMMON (27 TC ↔ common.spec.ts) | 11_tc-review/src-tc-review-v1.0.md | Direct mode (TS). Score 79/100 APPROVED WITH FINDINGS · 0C/1Major(F1 TC-020 boundary)/7Minor · 27/27 paired, no orphan |
| 9 | vibe-test | COMPLETED | 2026-06-20 | v1.0, VR-001, 68 TC (web) | 08_test-runs/vibe/VR-001-2026-06-20/ (report+log+locators+mcp-log+12 screenshots) | 47P/14⚠️/4B/3⏳ · ~33 locators MCP-verified · ~98 MCP calls · ★C-COMMON-001 RESOLVED (msg captured) · 4 online-TC blocked by card-expiry data gap |
| 10 | execute-maintain | COMPLETED | 2026-06-20 | RUN-001 + MCP recheck + RUN-002 (post-fix) | 10_source-code/MEMORY.md §13-§16 · 08_test-runs/recheck/RECHECK-2026-06-20/ | RUN-001: 17P/4F/1flaky/5skip. MCP recheck → 4 fail đều lỗi TEST (race + assertion locator), KHÔNG phải app bug. Test fix applied → **RUN-002: 22P/0F/0flaky/5skip (100% of active)**. KHÔNG log-bug. 5 skip = data/payment gaps. Pending modules UF/INET/AP/CAM |
| 11 | log-bug | NOT_STARTED | — | — | — | — |
| 12 | test-report | NOT_STARTED | — | — | — | — |
| 13 | health-check | NOT_STARTED | — | — | — | — |

## 9. Notes
- **2026-06-20 INIT analyze v1.0:** Doc nguồn ECP_tongdaiwifi.xlsx (FPT Telecom — luồng đăng ký dịch vụ + checkout). req_notation auto-detected = `none` (doc không đánh số FR/VR) → đã ghi ngược vào Project_rule.md §9.
- **BLOCKER chờ BA:** C-COMMON-001 — nội dung thông báo "địa chỉ không có chính sách" ghi "(bổ sung sau)" + cơ chế "đẩy KHTN" (C-COMMON-004). Chặn expected message của SC-COMMON-015 ở generate-tc.
- **Non-blocking clarifications:** C-COMMON-002 (charset Họ tên), C-COMMON-003 (rule SĐT), C-UF-001 (checkbox hóa đơn out-of-scope?), C-AP-001 (thành phần số tiền so khớp), C-CAM-001 (doc lỗi copy trường cá nhân Camera).
- **Môi trường:** STG URL ✅ https://staging.tongdaiwifi.vn/ (cập nhật 2026-06-20, Risk R1 RESOLVED). URL chi tiết gói: 07_environments/environments.md. Cổng PTTT online bên thứ 3 chỉ ATM/Visa test trực tiếp web; PTTT online khác cần app mobile.
- **Scope app vs doc (2026-06-20):** Staging có URL cho Camera (camera-play-4), AP (access-point-ax1800az), Internet (goi-giga). **UltraFast** ✅ URL = /dich-vu-so/goi-ultra-fast (cập nhật 2026-06-20). **TV/Tivi** — có trên staging nhưng KHÔNG có trong tài liệu gốc ECP_tongdaiwifi.xlsx → candidate cho version sau, user "để sau" (hiện 0 scenario/TC).
- **vibe-test còn chờ:** bật Playwright MCP (tất cả URL 4 module đã đủ). → ✅ ĐÃ CHẠY VR-001 (2026-06-20, web).
- **2026-06-20 vibe-test VR-001 (web, 68 TC):** 47 PASS / 14 partial-proven / 4 BLOCKED / 3 not-tested. Output: `08_test-runs/vibe/VR-001-2026-06-20/`.
  - ★ **C-COMMON-001 RESOLVED:** message "địa chỉ không có chính sách" giờ ĐÃ CÓ trên staging — dialog "Chưa hỗ trợ chính sách!" + body *"Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn. Mọi thắc mắc, vui lòng liên hệ 1900 6600 để được giải đáp. Xin cảm ơn!"*; Đóng → về homepage. → analyze-requirements cập nhật SC-COMMON-015 + đóng blocker.
  - ★ **SC-INET-013 COD message captured:** *"Đơn hàng đã đăng ký thành công. Kỹ thuật viên FPT Telecom sẽ liên hệ triển khai dịch vụ trong 8h - 12h. Mọi thắc mắc, vui lòng liên hệ 19006600..."*
  - **Test-data gaps (block 4 P1):** online card payment thiếu **expiry MM/YY** (test_data_catalog chỉ có số thẻ 9704000000000018 + OTP) → COMMON-022/INET-014/AP-008/CAM-008 BLOCKED. INET ward "Tây Ninh" = "Không có dữ liệu" → dùng địa chỉ Hà Nội. COMMON-014 thiếu địa chỉ đổi giá.
  - **Watch:** Camera 2-unit bundle price (640k→1.100k); INET B3 toast "Hệ thống đang gặp sự cố"; stray tab Google/Gemini sign-in mở trong session.
- **2026-06-20 MCP recheck FAIL-002 + FAIL-004 (Playwright, Step 0 DOC PASS):** Verdict — **cả 4 fail RUN-001 KHÔNG phải app bug, là lỗi test**. (1) Camera-checkout với Tỉnh Tây Ninh load **đầy đủ ~100 phường/xã** gồm "Xã Hiệp Hòa" (khác cảnh báo VR-001 vốn nói về INET ward) → option tồn tại, locator đúng; fail do list re-render race khi `fill(search)` rồi click `.first()` (FAIL-002/003 + flaky-017). (2) Popup "Địa chỉ hành chính cũ" convert ĐÚNG: chọn 4 cấp (Tây Ninh-Long An › Đức Hòa › Hiệp Hòa › Khu vực 3) → "Địa chỉ hành chính mới: Khu vực 3, Xã Hiệp Hòa, Tây Ninh" + Xác nhận enable → apply ra dropdown ngoài. FAIL-004 fail vì assertion `getByRole('button',{name:/Tây Ninh/})` sai — button accessible-name = aria-label "Chọn tỉnh thành phố", "Tây Ninh" là `<p>` con. → Fix ở test (§14 source MEMORY), KHÔNG log-bug. Evidence: 08_test-runs/recheck/RECHECK-2026-06-20/ (3 ảnh).
- **2026-06-20 APPLICABILITY MATRIX (TC-MASTER, sheet mới):** Thêm sheet `APPLICABILITY` vào `03_test-cases/v1.0/TC-MASTER-v1.0.xlsx` (sau sheet COMMON) — ma trận 27 SC-COMMON × 4 dịch vụ (UF/INET/AP/CAM). Legend: ✓ áp dụng nguyên (test qua COMMON, KHÔNG lặp ở sheet dịch vụ) · ✗ không áp dụng · ⚠ có biến thể (giữ TC override ở sheet dịch vụ) · ? chưa chốt. **Quy ước scale: thêm dịch vụ = thêm 1 cột.** Nguồn: analyze v1.0 (scenario_map + MEMORY §4). ✅ Đã sync `TC-MASTER-LATEST.xlsx` ← v1.0 (2026-06-20, 8 sheet khớp). Backup: `03_test-cases/v1.0/TC-MASTER-v1.0.bak-*.xlsx` + `03_test-cases/TC-MASTER-LATEST.bak-*.xlsx`.
  - **Tổng áp dụng:** UF ✓5/⚠1/✗20/?1 · INET ✓0/⚠27 (toàn biến thể do 3-bước) · AP ✓24/⚠3 · CAM ✓20/⚠3/?4.
  - **Dọn sheet dịch vụ theo matrix (2026-06-20, non-destructive):** Thêm cột Q `COMMON Ref / Applicability` vào 4 sheet UF/INET/AP/CAM, gắn nhãn từng TC: SVC-SPECIFIC (giữ) · OVERRIDE→SC-COMMON-xxx (giữ, biến thể) · PARTIAL (thu hẹp phần đặc thù) · REDUNDANT→SC-COMMON-xxx (re-test). Tô màu theo loại. KHÔNG xóa dòng nào. Counts: UF 6 SVC/2 OVER · INET 7 SVC/8 OVER · AP 3 SVC/3 OVER/2 PART/1 RED · CAM 3 SVC/3 OVER/2 PART/1 RED. **AP-003** set Status(L)="REDUNDANT (covered by COMMON)". **CAM-003** giữ (chờ C-CAM-001). → Nếu sau này muốn xóa hẳn redundant: chỉ AP-003 (và CAM-003 sau khi chốt C-CAM-001).
  - **2026-06-20 xử lý 3 mục tồn (MCP-verified):** ① **C-CAM-001 RESOLVED** — checkout Camera có cả Họ tên* + SĐT* (doc lặp "Số điện thoại" = lỗi copy) → matrix CAM Họ tên (001-004) ?→✓, CAM-003 → REDUNDANT (Status set), hết 4 ô "?". ② **UF gaps**: SC-COMMON-020 (Ghi chú) ✗ xác nhận (UF no address block, no Ghi chú); SC-COMMON-023 (online-cancel) ?→⚠ = GAP thật → **thêm TC-UF-009** (OVERRIDE→SC-COMMON-023, UF online-only qua cổng). UF PTTT = ATM/MoMo/VietQR/Chuyển khoản (no COD) xác nhận. Bonus: UF có checkbox "Tôi muốn nhận hóa đơn" (C-UF-001, vẫn OPEN — tick sẽ hiện địa chỉ). Tổng matrix sau cập nhật: UF ✓5/⚠2/✗20 · INET ⚠27 · AP ✓24/⚠3 · CAM ✓24/⚠3. LATEST đã re-sync. ③ **Code registry** — tạo `10_source-code/src/tests/services.config.ts` ("matrix as code": capability flags → `applicability()` tự suy ✓/⚠/✗ khớp sheet APPLICABILITY; `COMMON_RULES`, `directCommonRules(svc)`). Refactor `common.spec.ts` entry registry-driven (`CAMERA.openCheckout`) + tag `@common @cam` (`npx playwright test --grep @common`). tsc ✅, full COMMON re-run **22P/0F/0flaky** (không regression). Thêm dịch vụ = +1 ServiceDescriptor. Pending: UF readiness theo SĐT, INET cần InetCheckoutPage (openCheckout throw).
  - **2026-06-20 parameter-hóa COMMON cho AP (implement-automation):** Wrap COMMON suite trong `for (svc of COMMON_SERVICES=[CAMERA, ACCESS_POINT])` → mỗi service 1 nhánh `COMMON @ <svc>` với tag `@cam`/`@ap`; entry qua `svc.openCheckout()`. AP dùng CHUNG CheckoutPage (single-page full-form) — KHÔNG cần page object riêng. **RUN-003 (Cam+AP, 54 test): 41 pass / 0 fail / 2 flaky / 11 skip.** ⚠️ **Phát hiện matrix-relevant:** **SC-COMMON-015 (no-policy) — địa chỉ no-policy ĐẶC THÙ THEO SẢN PHẨM**: Tây Ninh/Xã Hiệp Hòa/Khu vực 3 = no-policy cho Camera NHƯNG **có policy cho AP** (đơn AP hoàn tất, không hiện dialog). → rule chung nhưng test-DATA per-service; thêm field `noPolicyAddress` vào service registry, TC-015 skip nếu service chưa có địa chỉ no-policy (AP/CAM hiện skip — cần tìm địa chỉ no-policy riêng). Run COMMON theo dịch vụ: `npx playwright test --grep @ap`.
  - **Phát hiện cần quyết định (matrix surfaced):** (1) **UF** chỉ SĐT + online-only, KHÔNG có Họ tên/địa chỉ/convert/COD → 20 rule COMMON N/A. (2) **UF SC-COMMON-023** (online hủy/back) = có thể **GAP coverage** (UF chưa có TC online-cancel). (3) **UF SC-COMMON-020** Ghi chú: cần xác nhận UF có field Ghi chú không. (4) **CAM Họ tên** (SC-COMMON-001..004) = "?" chờ **C-CAM-001** (doc lặp 2 dòng "Số điện thoại", nghi 1 dòng là Họ tên). (5) Sau khi chốt matrix → dọn sheet dịch vụ: ô ✓ ở AP/CAM (vd AP-003 personal, AP-004 address) là re-test COMMON → cân nhắc xoá/đánh dấu "covered by COMMON".
- **2026-06-20 test fix + RUN-002 (implement-automation --update, COMMON):** Sửa 4 fail + flaky RUN-001 (đều lỗi test, đã MCP-recheck). Thay đổi: (a) `CheckoutPage.searchAndPick` — chờ option visible → `click({force:true})` (list re-render liên tục) + chờ picker đóng; (b) `openPicker(trigger)` dùng `aria-expanded` thay guard "any dialog visible" (fix street race FAIL-002); (c) `AddressOldPopup.pick` force-click + `getConvertedAddress()` chờ block convert render (FAIL-003); (d) TC-026 assert `getProvinceTriggerText().toContain('Tây Ninh')` thay aria-label (FAIL-004). tsc ✅ → **RUN-002 full COMMON: 22 pass / 0 fail / 0 flaky / 5 skip**. FAIL-001/002/003/004 + FLAKE-001 = Closed. ★ Bonus MCP-verified: Tây Ninh/Xã Hiệp Hòa/Khu vực 3 ĐÚNG là địa chỉ no-policy (dialog "Chưa hỗ trợ chính sách!" hiện đúng message).
- **2026-06-20 execute-maintain RUN-001 (COMMON automation, common.spec.ts):** 27 TC → 17 PASS / 4 FAIL / 1 flaky (TC-017) / 5 skip. Pass% 63% (82% của 22 active). tsc ✅. 4 fail (TC-013/015/024/026) + flaky đều ở vùng địa chỉ **Tây Ninh / Xã Hiệp Hòa / Khu vực 3** — trùng cảnh báo VR-001 (Tây Ninh = "Không có dữ liệu") + dialog option click "element not stable/detached". Classify: 013/024 ASSERTION_FAIL (data-dependent, giá/địa chỉ convert rỗng), 015/026 LOCATOR_STALE/data. → KHÔNG phải app bug → cần `/execute-maintain --recheck` qua Playwright MCP + sửa test (dùng địa chỉ Hà Nội ổn định) HOẶC chờ data Tây Ninh; KHÔNG log-bug vội. Chi tiết: 10_source-code/MEMORY.md §15-§16.
