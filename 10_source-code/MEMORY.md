# MEMORY — 10_source-code/ — Automation Project

> Tạo bởi: skill `init-source-code` (archetype = playwright-ts)
> Cập nhật lần đầu: 2026-06-20
> Updated bởi: scan-source-code, implement-automation, execute-maintain skills

## 1. Project Structure

```
10_source-code/
├── package.json
├── tsconfig.json
├── playwright.config.ts
├── playwright-suites/
│   ├── smoke.config.ts
│   └── regression.config.ts
├── src/
│   ├── pages/       (Page Objects)
│   ├── tests/       (Test specs + fixtures + setup)
│   └── utils/       (Helpers)
└── MEMORY.md
```

## 2. Tech Stack

| Component    | Value           | Version |
|--------------|-----------------|---------|
| Language     | TypeScript      | 5.x     |
| Framework    | Playwright      | 1.x     |
| Test Runner  | Playwright Test | 1.x     |
| Build Tool   | npm             | 10.x    |
| Package Mgr  | npm             | —       |
| Locator API  | page.locator()  | —       |
| Async pattern| async/await     | —       |

> **CRITICAL:** Đừng đổi header column hoặc field "Language" — downstream skills (scan-source-code, implement-automation, execute-maintain, review-src-tc) parse exact format này để route variant references.

## 3. Dependencies

From `package.json` (scanned 2026-06-20; `package.json` name = `ecp-automation@1.0.0`, `private: true`):

| Package | Declared | Installed | Type |
|---|---|---|---|
| @playwright/test | ^1.42.0 | 1.x (installed) | devDependency |
| @types/node | ^20.0.0 | 20.x | devDependency |
| typescript | ^5.3.0 | 5.x | devDependency |

- `engines`: node >=18.0.0, npm >=10.0.0 → ⚠️ host has npm 9.2.0 → EBADENGINE warning on install (non-blocking; install succeeded, 6 packages, 0 vuln).
- npm scripts: `test`, `test:smoke`, `test:regression`, `test:headed`, `test:debug`, `test:ui`, `typecheck` (`tsc --noEmit`), `report`, `codegen`.
- No app/runtime deps (test-only project).

## 4. Base Classes

### `BasePage` (src/pages/BasePage.ts) — abstract
- Constructor: `constructor(protected readonly page: Page)` → subclasses call `super(page)`.
- Methods: `goto(path='/')`, `waitForVisible(locator, timeout=10_000)`, `getURL()`, `screenshot(name)` (→ `test-results/<name>.png`, fullPage), `scrollIntoView(locator)`, `waitForNetworkIdle(timeout=5_000)`.
- → Concrete Page Objects extend `BasePage`; init `Locator` fields in constructor (Pattern A).

### Fixtures (src/tests/fixtures.ts)
- Exports `test = base.extend<CustomFixtures>({})` + re-exports `expect`. `CustomFixtures` is currently empty (commented examples: `authenticatedPage`, `apiHelper`).
- → Import `{ test, expect }` from `@tests/fixtures` in spec files (not directly from `@playwright/test`) so future fixtures apply.

### Global setup (src/tests/setup.ts)
- `globalSetup(config)` warns on missing env vars: `TEST_USERNAME`, `TEST_PASSWORD`, `BASE_URL`. (Wire via `globalSetup` in playwright.config if needed — currently not referenced in config.)

### Utils
- `src/utils/data-helpers.ts`: `parseViVNNumber("1.234,56"→1234.56)`, `formatViVNNumber(num,decimals)`, `parseISODate`, `approxEqual(a,b,tol=0.01)`. → useful for đối chiếu số tiền (e.g. AP/CAM amount reconciliation, "1.265.000đ").
- `src/utils/api-helpers.ts`: `ApiHelper` class wrapping `APIRequestContext` (`create`, `get`, `post`, `dispose`) for UI↔API cross-check (e.g. policy-price API).

## 5. Naming Conventions

- Page class file: `<Name>Page.ts` (vd `LoginPage.ts`)
- Test file: `<feature>.spec.ts` (vd `login.spec.ts`)
- Suite test file: `<feature>.<suite>.spec.ts` (vd `sales.smoke.spec.ts`)
- Locator property: descriptive camelCase (vd `submitButton`, `emailInput`)
- Action method: `verb<Target>()` (vd `clickSubmit()`, `enterEmail(value)`)
- Test name: `'TC-<MODULE>-<NNN>: <title> / SC-<MODULE>-<NNN>'`

## 6. Page Registry

| Page class | File | Type | Status |
|---|---|---|---|
| BasePage | src/pages/BasePage.ts | abstract base | ✅ Scaffolded |
| ProductDetailPage | src/pages/ProductDetailPage.ts | page | ✅ Implemented (COMMON entry) |
| CheckoutPage | src/pages/CheckoutPage.ts | page (shared COMMON form) | ✅ Implemented |
| AddressOldPopup | src/pages/AddressOldPopup.ts | component (popup) | ✅ Implemented |
| InetCheckoutPage | src/pages/InetCheckoutPage.ts | page (extends CheckoutPage, multi-step) | ✅ Implemented + verified live (2026-07-16) |

> **Implemented 2026-06-20 (module COMMON):** `ProductDetailPage` (open/Mua ngay/Đăng ký ngay/chu kỳ/qty), `CheckoutPage` (personal info, address cascade via custom dialogs, PTTT, no-policy dialog, amount), `AddressOldPopup` (4-level convert). Runtime-validated against staging.
> **AP COMMON ✅ (2026-06-20):** AP dùng CHUNG `CheckoutPage` (single-page full-form như Camera) — KHÔNG cần page object riêng. COMMON parameter-hóa chạy cho AP qua registry (RUN-003). Còn lại sheet AP đặc thù (số lượng, so khớp số tiền, B3 payment) chưa viết spec riêng.
> **✅ INET implemented (2026-07-16):** `InetCheckoutPage` extends `CheckoutPage` (B1 "Thông tin đăng ký" tái dùng nguyên field/action lớp cha — Họ tên/SĐT/địa chỉ cascade/Ghi chú/popup convert/`clickContinue()` dùng chung regex `/^(Tiếp tục|Thanh toán)$/` cho cả B1→B2 và B2→B3). Thêm methods B2/B3: `waitUntilOnPayment/waitUntilCompleted`, `clickBack`, `selectPaymentPlan`, `getMirrorText`, `getPaymentStatusText`, `getOrderCodeText`. `services.config.ts` INTERNET.openCheckout đã wire (không còn throw). Test data tách riêng `src/data/inet.data.ts` (`INET_DATA`, editable độc lập — path alias `@data/*` mới thêm vào tsconfig). Spec `src/tests/services/inet.spec.ts` — FULL-FLOW tự chứa (không phụ thuộc common.spec.ts, xem §7).
> ✅ **KIẾN TRÚC ĐỔI (2026-07-16, theo yêu cầu user):** BỎ mô hình "chạy common riêng" — mỗi dịch vụ có 1 spec file TỰ CHỨA (self-contained) toàn bộ case áp dụng cho dịch vụ đó, kể cả rule COMMON dùng chung và rule CO v1.3 (radio Nhà riêng/Chung cư trên block địa chỉ dùng chung). `inet.spec.ts` giờ = 34 test (15 TC-INET v1.0 + 19 TC-CO v1.3) chạy 1 lệnh (`--grep @inet`) là ĐỦ full-flow Internet — không cần biết/chạy "common.spec.ts". **Khi automate CAM/AP/UF sau này: áp dụng ĐÚNG pattern này (viết `cam.spec.ts`/`ap.spec.ts`/`uf.spec.ts` tự chứa, KHÔNG dựng lại 1 file common chạy chung nhiều dịch vụ).** Implementation (page object `CheckoutPage`) vẫn dùng CHUNG giữa các dịch vụ — chỉ có TEST RUN là không tách chung.
> ✅ **Đã chạy thật + fix xong (2026-07-16, RUN-004→011):** mirror-block/completion selector ĐÚNG ngay từ đầu. Các vấn đề thật phát hiện qua live run:
>   1. `clickRegisterNow()` → đổi sang `evaluate` click (nút sticky CTA bar không bao giờ thoả actionability check, kể cả `force:true`).
>   2. Giá tiền: B1 dùng label **"Tạm tính"** (không phải "Cần thanh toán"), cả B1/B2 render ASYNC → thêm `getEstimatedAmount()` (B1) + override `getAmountToPay()` (B2) đọc trong `region[name="Thông tin thanh toán"]` có chờ.
>   3. Radio Nhà riêng/Chung cư (CO v1.3) **chỉ render SAU khi đã chọn Tỉnh/Phường/Đường** — phải cascade địa chỉ trước trong `beforeEach` của khối CO.
>   4. Field "Tên chung cư" **mặc định = "Nơi khác"** (không rỗng) — không tái hiện được validation "bắt buộc" của field này qua UI thường (TC-CO-004 → skip + finding ghi vào §16).
>   5. Danh sách chung cư PHỤ THUỘC ĐỊA CHỈ (data mẫu "BCC 35 Hồ Học Lãm" không tồn tại tại Tây Ninh) → đổi sang chọn ĐỘNG option đầu tiên, có lọc bỏ dòng "Không có dữ liệu" (empty-state text, không phải option thật).
> **Kết quả cuối: RUN-011 29/29 pass sạch (0 fail/0 flaky), ổn định 2 lần liên tiếp, 5 skip có lý do rõ ràng.** Chi tiết: §13, §14, §15, §16.
> **🔴 Coverage gap (2026-07-17, quyết định user):** `common.spec.ts` (54 test: 27 SC-COMMON × Camera+AP, RUN-003 đã pass 41P/0F/2flaky/11skip) **ĐÃ XÓA** theo yêu cầu user — user xác nhận chấp nhận MẤT TOÀN BỘ automation coverage cho Camera + AP tạm thời (0 test còn lại cho 2 dịch vụ này), cho tới khi viết `cam.spec.ts`/`ap.spec.ts` tự chứa theo đúng pattern `inet.spec.ts` (full-flow, không tách common riêng). `CAMERA`/`ACCESS_POINT` descriptor trong `services.config.ts` vẫn còn (không lỗi compile) nhưng KHÔNG có spec nào tham chiếu tới — coi như dead code chờ dùng lại khi viết spec mới. File cũ khôi phục được qua git (chưa có uncommitted change trước khi xóa).
> **Coverage gap (still pending):** spec đặc thù per-service UF/AP/CAM (sheets riêng, full-flow tự chứa) + `FoxPayGatewayPage` (online card — hiện blocked do thiếu card expiry test data). Locators in `08_test-runs/vibe/vibe-locators-latest.md`.

## 7. Test Registry

| Test file | Tests count | Status |
|---|---|---|
| src/tests/services/inet.spec.ts | 34 (15 TC-INET v1.0 + 19 TC-CO v1.3, 1:1) | ✅ Implemented + verified live (tag @inet) — 5 skip (documented reasons) |

> **🔴 `common.spec.ts` — XÓA 2026-07-17 (quyết định user, xem §6):** file này từng cover SC-COMMON-001..027 cho Camera + AP (54 test, RUN-003 đã pass 41P/0F/2flaky/11skip), parameter-hóa qua `COMMON_SERVICES` loop — kiến trúc "common tách riêng" đã DEPRECATED theo yêu cầu user (xem `inet.spec.ts` note bên dưới). User chọn xóa NGAY, chấp nhận mất coverage Camera/AP tạm thời thay vì giữ file cũ chờ viết lại. **Camera + AP hiện có 0 test tự động.** Khôi phục qua `git log`/`git show` nếu cần tham khảo lại nội dung cũ (không có uncommitted change trước khi xóa nên an toàn trong git history). Cần viết `cam.spec.ts`/`ap.spec.ts` tự chứa (full-flow, theo mẫu `inet.spec.ts`) để lấp lại gap này.
> `inet.spec.ts` (2026-07-16, cập nhật gộp CO): **FULL-FLOW TỰ CHỨA cho dịch vụ Internet — KHÔNG chạy common tách riêng** (theo yêu cầu user, xem §6). Gộp 2 nguồn: 15 TC-INET (v1.0, rule COMMON áp dụng cho Internet đã OVERRIDE thành TC riêng trong sheet INET) + 19 TC-CO (v1.3: 17 SC-CO + 2 SC-COMMON-018/020 MODIFIED — radio Nhà riêng/Chung cư trên cùng block địa chỉ). 1 lệnh (`--grep @inet`) = full coverage Entry→B1(+CO)→B2→B3. 5 `test.describe` nhóm theo precondition (Entry/B1/CO/B2/B3), mỗi nhóm `beforeEach` riêng đưa checkout tới đúng state. 5 skip: TC-CO-004 (field "Tên chung cư" default "Nơi khác", không rỗng được qua UI — finding cần BA/Dev xác nhận), TC-CO-014 (N/A cho Internet, thuộc CAM/AP), TC-CO-017 (no-policy chung cư — data gap), TC-INET-014 (online success — card expiry data gap), TC-INET-015 (online fail — gateway trigger gap). Nhiều TC có `MANUAL VERIFY REQUIRED` (số tiền/PTTT list/policy-inactive message cần đối chiếu QLCS thật).

## 8. Pipeline Status

(see MASTER-MEMORY §8)

## 9. Locator Registry

| Page | Element | Strategy | Selector | Last verified |
|---|---|---|---|---|
| InetCheckoutPage | backButton | getByText exact | "Quay lại" | 2026-07-06 (VR-002) |
| InetCheckoutPage | mirrorBlock | locator + filter hasText | `div` filter "Thông tin lắp đặt" | ⚠️ inferred — chưa MCP-verified (§14 2026-07-16) |
| InetCheckoutPage | completionHeading | getByText exact | "Hoàn tất đơn hàng" | 2026-07-06 (VR-002) |
| InetCheckoutPage | orderCodeText | getByText regex | `/^Mã đơn hàng:/` | ⚠️ inferred — chưa MCP-verified (§14 2026-07-16) |
| InetCheckoutPage | paymentStatusText | getByText regex | `/^(Chưa thanh toán\|Đã thanh toán)$/` | 2026-07-06 (VR-002, text confirmed) |
| InetCheckoutPage | payment-plan radio | getByRole radio | name = "Gói Giga - {1,3,6,13} tháng" | 2026-07-06 (VR-002) |
| CheckoutPage | paymentMethodLocator(label) | getByText exact | label text (COD/ATM/MoMo/VietQR) | 2026-06-20 (VR-001) |
| InetCheckoutPage | step banner (b1/b2/b3) | getByText exact ×3, chọn theo `isVisible()` | desktop: "Thông tin đăng ký"/"Thanh toán"/"Hoàn tất đơn hàng" · mobile: "Đăng ký"/"Thanh toán"/"Hoàn tất" (2 bộ cùng tồn tại DOM, ẩn/hiện Tailwind `max-md:hidden`/`md:hidden` breakpoint 768px) | 2026-07-22 (MCP live, chromium desktop viewport) |

## 10. Suite Definitions

| Suite | Config | Test files |
|---|---|---|
| smoke | playwright-suites/smoke.config.ts | `*.smoke.spec.ts` |
| regression | playwright-suites/regression.config.ts | `*.{spec,regression}.ts` |

## 11. Build Verification History

| Date | Command | Status | Notes |
|---|---|---|---|
| 2026-06-20 | npm install | ✅ PASS | 6 packages, 0 vuln (warn: EBADENGINE npm 9.2 < required 10) |
| 2026-06-20 | npx tsc --noEmit | ✅ PASS | clean compile (exit 0) after baseURL + chrome-channel edits |
| 2026-06-20 | config baseURL | ✅ | https://staging.tongdaiwifi.vn; chromium uses system Chrome channel (firefox/webkit disabled — OS too new for bundled browsers) |

## 12. Locator Strategy Priority

1. `page.getByRole(role, options)` — accessibility-friendly (preferred)
2. `page.getByLabel(text)` — form fields
3. `page.getByPlaceholder(text)` — inputs
4. `page.getByText(text)` — visible text
5. `page.getByTestId(testId)` — `data-testid` attribute (stable)
6. `page.locator('#id')` — CSS by id
7. `page.locator('.css-selector')` — CSS general
8. `page.locator('xpath=//...')` — XPath last resort

## 13. Implementation Log

| Date | SC | TC ID | Test file | Method/test name | Notes |
|---|---|---|---|---|---|
| 2026-06-20 | SC-COMMON-001..009 | TC-COMMON-001..009 | common.spec.ts | describe "Personal info validation" | Name/phone validation; format errors trigger on submit (onSubmit mode) |
| 2026-06-20 | SC-COMMON-010..020 | TC-COMMON-010..020 | common.spec.ts | describe "Address validation" | Cascade via custom dialogs; 014 skipped (data), 021/022/023 skipped (payment) |
| 2026-06-20 | SC-COMMON-024..027 | TC-COMMON-024..027 | common.spec.ts | describe "Old-address conversion popup" | AddressOldPopup 4-level convert; 025 skipped (non-convertible data) |
| 2026-06-20 | SC-COMMON-013/015/017/024/026 | TC-COMMON-013/015/017/024/026 | CheckoutPage.ts + AddressOldPopup.ts + common.spec.ts | UPDATE — fix RUN-001 fails (post-MCP-recheck) | `searchAndPick`(force-click + chờ option visible + chờ picker đóng), `openPicker`(aria-expanded guard) thay guard "any dialog visible"; `AddressOldPopup.pick` force-click + `getConvertedAddress` chờ render; TC-026 assert text con. → RUN-002 22P/0F/0flaky |
| 2026-06-20 | (registry) | — | src/tests/services.config.ts (NEW) + common.spec.ts | Service Registry = APPLICABILITY matrix as code | Capability flags (fields/payment/flow) → `applicability(svc,rule)` tự suy ✓/⚠/✗ (tái tạo đúng matrix). common.spec.ts entry registry-driven qua `CAMERA.openCheckout()` + tag `@common @cam`. Verified RUN-002b 22P/0F/0flaky. Thêm dịch vụ = +1 ServiceDescriptor |
| 2026-06-20 | (param) | TC-COMMON-001..027 | common.spec.ts + services.config.ts | PARAMETER-HÓA COMMON cho AP | Wrap suite trong `for (svc of COMMON_SERVICES=[CAMERA,ACCESS_POINT])` → `COMMON @ <svc> @common <svc.tag>`. AP dùng chung CheckoutPage OK. **Phát hiện: SC-COMMON-015 no-policy address ĐẶC THÙ SP** (Tây Ninh/Xã Hiệp Hòa = no-policy Camera nhưng CÓ policy AP) → thêm `noPolicyAddress` per service, TC-015 skip nếu chưa có. RUN-003 Cam+AP: 41P/0F/2flaky/11skip |
| 2026-07-16 | SC-INET-001..015 | TC-INET-001..015 | src/pages/InetCheckoutPage.ts (NEW, extends CheckoutPage) + src/data/inet.data.ts (NEW) + src/tests/services/inet.spec.ts (NEW) + services.config.ts (UPDATE) + CheckoutPage.ts (UPDATE +`paymentMethodLocator`) + tsconfig.json (UPDATE +`@data/*` alias) | Implement full-flow INET (B1 Đăng ký → B2 Thanh toán → B3 Hoàn tất), 1:1 mapping | `InetCheckoutPage` kế thừa `CheckoutPage` (B1 field/action giống 1:1 single-page, MCP-verified VR-002 2026-07-06) + thêm method B2/B3 (payment-plan radio, mirror block, Quay lại, completion). `services.config.ts`: `multiStepEntry()` thay `multiStepNotImplemented()` — INTERNET.openCheckout hết throw. Test data tách `src/data/inet.data.ts` (`INET_DATA`) theo yêu cầu user — sample data, user tự cập nhật, KHÔNG sửa spec khi đổi data. 4 nhóm `describe` theo precondition (Entry/B1/B2/B3) — self-contained, KHÔNG tham gia `COMMON_SERVICES` loop của common.spec.ts (theo đúng thiết kế `applicability()` = INET luôn '⚠' vì multi-step). 2 skip (014/015, gateway data/env gap) + 5 TC có `MANUAL VERIFY REQUIRED` (003/005/008/009/010/012 — số tiền/PTTT/policy-message chưa có data QLCS thật để hardcode). ⚠️ Browser MCP tool (`mcp__playwright__*` và `mcp__claude-in-chrome__*`) lỗi môi trường lúc implement (`Cannot access a chrome-extension:// URL of different extension` trên mọi click/screenshot) → KHÔNG live-verify được mirror-block selector + B3 order-code selector; suy ra theo pattern chung của app, cần recheck ở `/execute-maintain` lần chạy đầu (xem §14). `npx tsc --noEmit` PASS sau `npm install` (node_modules chưa có sẵn, cài mới 6 packages 0 vuln). |
| 2026-07-22 | SC-INET-001 | TC-INET-001 | src/pages/InetCheckoutPage.ts (UPDATE +step-banner locators/`getVisibleStepBannerLabels()`) + src/tests/services/inet.spec.ts (UPDATE TC-INET-001) | Vá gap: Expected 2 gốc ("Điều hướng luồng checkout 3 bước: b1→b2→b3") trước đó chỉ assert URL regex, KHÔNG verify tên 3 bước hiển thị trên banner (theo yêu cầu recheck của user) | MCP-verified LIVE trên `staging.fpt.vn/checkout/.../register`: banner render SONG SONG 2 `<p>`/step (desktop + mobile), ẩn/hiện bằng Tailwind `max-md:hidden`/`md:hidden` (breakpoint 768px) — KHÔNG phải nội dung đổi theo route. Desktop = "Thông tin đăng ký"/"Thanh toán"/"Hoàn tất đơn hàng"; mobile = "Đăng ký"/"Thanh toán"/"Hoàn tất" (step 2 giống nhau cả 2 viewport). `getVisibleStepBannerLabels()` đọc theo `isVisible()` (phản ánh đúng CSS display) — KHÔNG cần biết trước viewport. Test tự chọn expected array theo `page.viewportSize()!.width < 768`. ⚠️ Project Playwright hiện tại (`playwright.config.ts`) chỉ có 1 project `chromium` desktop — nhánh mobile CHƯA có project nào chạy qua nó, assertion vẫn đúng/tự thích ứng nếu sau này thêm project mobile, nhưng hiện tại luôn chạy nhánh desktop. Verified: `npx tsc --noEmit` PASS + live run TC-INET-001 alone PASS. |

**Locator/app-behavior notes captured during implement (for execute-maintain + future modules):**
- Primary CTA label varies: **"Tiếp tục" OR "Thanh toán"** → matched via `/^(Tiếp tục|Thanh toán)$/`.
- **Cookie banner** ("Đồng ý"/"Không, cảm ơn") is a blocking overlay that suppresses field validation → must dismiss in beforeEach (waits up to 5s).
- **Format validation** (Họ tên/SĐT "không hợp lệ") fires on **submit**, not pure blur (react-hook-form onSubmit). Required errors fire on submit too.
- **Blur** must be a native `el.blur()` (not Tab — Tab lands on the Clear sibling button).
- Address dropdowns = custom `div[role=dialog]` (search input + `<p>` options); popup cascade uses NESTED dialogs (outer = first dialog, options = last dialog).
- E2E vs shared staging is flaky under parallelism → config set `workers:1`, `retries:1` locally; `video:'off'` (no ffmpeg on this OS).

## 14. Locator Issues / Fixes

| Date | Element | Issue | Fix | By |
|---|---|---|---|---|
| 2026-06-20 | Address dialog option `div[role=dialog] > p` (ward/street) | MCP recheck: option EXISTS + locator đúng, nhưng list ~100 mục re-render khi `fill(search)` → node detach giữa lúc click `.first()` (race). Sau khi filter settle → 1 option ổn định | Test fix: sau `dialogSearch.fill(name)` chờ list settle trước khi click — vd `await expect(dialogOption(name)).toHaveCount(1)` hoặc `dialogOption(name).waitFor({state:'visible'})` rồi click; cân nhắc `.click({force:true})` sau khi visible. → ✅ IMPLEMENTED RUN-002 (searchAndPick + openPicker aria-expanded + chờ picker đóng) | recheck (MCP) |
| 2026-06-20 | Outer province trigger `button "Chọn tỉnh thành phố"` (TC-026) | MCP recheck: convert chạy ĐÚNG, dropdown ngoài hiển thị "Tây Ninh". Nhưng button giữ **accessible name = aria-label "Chọn tỉnh thành phố"**; "Tây Ninh" là `<p>` con → `getByRole('button',{name:/Tây Ninh/})` KHÔNG match | Test fix: assert theo text con, vd `expect(checkout.provinceTrigger).toContainText('Tây Ninh')` hoặc `getByText('Tây Ninh')`. → ✅ IMPLEMENTED RUN-002 (getProvinceTriggerText().toContain) | recheck (MCP) |
| 2026-07-16 | InetCheckoutPage mirrorBlock (`div` filter hasText "Thông tin lắp đặt") + B3 orderCodeText/paymentStatusText | Browser MCP tool lỗi môi trường lúc implement → không live-verify trước khi chạy thật | ✅ ĐÃ CHẠY THẬT (RUN-004/005/006, xem §15): mirrorBlock/completionHeading/orderCodeText/paymentStatusText **ĐÚNG ngay lần đầu** (TC-INET-004/013 pass) — không cần sửa | ✅ Closed (verified, không cần fix) | live run (Playwright, không phải MCP) |
| 2026-07-16 | `ProductDetailPage.clickRegisterNow()` — nút "Đăng ký ngay" (sticky CTA bar) | RUN-004: 15/15 FAIL — Playwright `.click()` VÀ `.click({force:true})` đều lỗi "Element is outside of the viewport" (element không bao giờ thoả actionability dù đã scroll). vibe-test (VR-001/VR-002) từng gặp y hệt, phải dùng `evaluate` (JS click) thay vì click giả lập chuột | Đổi sang `locator.evaluate(el => el.click())` — dispatch click trực tiếp trên DOM node, bỏ qua toàn bộ actionability/viewport check | ✅ Closed (Fixed RUN-005, 13/15 pass ngay) | live run (Playwright) |
| 2026-07-16 | `InetCheckoutPage.getAmountToPay()`/giá B1 | RUN-005: TC-INET-005/008/009 fail rỗng `""`. Nguyên nhân KÉP: (1) B1 dùng label **"Tạm tính"**, KHÔNG PHẢI "Cần thanh toán" như B2/single-page; (2) B2 "Cần thanh toán" là `<p>` trần (không nằm trong `div` có text bắt đầu bằng nó như `CheckoutPage.amountToPayBlock` giả định) + giá render ASYNC (QLCS lookup) sau khi chọn gói | Thêm `getEstimatedAmount()` (B1, label "Tạm tính") + override `getAmountToPay()` (B2, đọc trong `region[name="Thông tin thanh toán"]` + chờ giá trị `<p>` kết thúc bằng "đ" xuất hiện trước khi đọc) + thêm `page.waitForTimeout(500)` sau `selectPaymentPlan()` trong TC-008/009 (chờ giá tính lại) | ✅ Closed (Fixed RUN-006, 13/13 pass sạch, 0 fail/0 flaky, 2 skip đúng dự kiến) | live run (Playwright) |
| 2026-07-16 | **[MỚI PHÁT HIỆN, CHƯA FIX — ngoài scope INET]** COMMON (Camera/AP): TC-COMMON-001/006 "Clear icon" không hiện; TC-COMMON-013 giá đổi dù chọn Phường/Xã "không đổi giá"; TC-COMMON-015 dialog no-policy không hiện tại Tây Ninh/Xã Hiệp Hòa (trái ngược MCP-verified 2026-06-20); TC-COMMON-024 convert address rỗng lần đầu (flaky) | Regression check (RUN-006, chạy `common.spec.ts` cùng `inet.spec.ts`) phát hiện 4 fail + 2 flaky — **KHÔNG liên quan code sửa cho INET** (không đụng `CAMERA`/`ACCESS_POINT` descriptor hay `clickBuyNow`). Nghi 2 nguyên nhân: (a) cùng lớp race "giá load async" vừa fix cho INET (TC-013/024); (b) **staging data đã đổi** so với baseline 2026-06-20 — Tây Ninh/Xã Hiệp Hòa có thể ĐÃ CÓ chính sách cho Camera nay (TC-015) | Chưa fix — cần `/execute-maintain` recheck riêng cho module COMMON (ngoài phạm vi task INET hiện tại). KHÔNG log-bug ngay (nghi test/data drift, chưa xác nhận app bug) | pending (found during INET regression check 2026-07-16) |

## 15. Execution Log

| Run ID | Date | Version | Test scope | Command | Total | Pass | Fail | Skip | Pass% |
|---|---|---|---|---|---|---|---|---|---|
| RUN-001 | 2026-06-20 | v1.0 | COMMON (common.spec.ts) | `npx playwright test src/tests/common.spec.ts` | 27 | 17 | 4 | 5 | 63% (+1 flaky → 82% of 22 active) |
| RUN-002 | 2026-06-20 | v1.0 | COMMON (common.spec.ts) — sau test fix | `npx playwright test src/tests/common.spec.ts` | 27 | 22 | 0 | 5 | 100% of 22 active (0 fail, 0 flaky) |
| RUN-003 | 2026-06-20 | v1.0 | COMMON parameter-hóa Camera + AP | `npx playwright test src/tests/common.spec.ts` | 54 | 41 | 0 | 11 | 0 fail (2 flaky pass-on-retry: Cam TC-006, AP TC-001) |
| RUN-004 | 2026-07-16 | v1.0 | INET (services/inet.spec.ts) — lần chạy đầu tiên | `npx playwright test src/tests/services/inet.spec.ts` | 15 | 0 | 15 | 0 | 0% — 15/15 fail cùng 1 root cause (clickRegisterNow timeout, §14) |
| RUN-005 | 2026-07-16 | v1.0 | INET — sau fix clickRegisterNow (evaluate click) | `npx playwright test src/tests/services/inet.spec.ts` | 15 | 12 | 3 | 2 | 80% (3 fail: TC-005/008/009 — giá rỗng, §14) |
| RUN-006 | 2026-07-16 | v1.0 | INET — sau fix getAmountToPay/getEstimatedAmount | `npx playwright test src/tests/services/inet.spec.ts` (×2 lần, ổn định) | 15 | 13 | 0 | 2 | **100% of 13 active (0 fail, 0 flaky)** — 2 skip đúng dự kiến (014/015, gateway data gap) |
| RUN-007 | 2026-07-16 | v1.0 | Combined regression: COMMON (Cam+AP) + INET | `npx playwright test src/tests/common.spec.ts src/tests/services/inet.spec.ts` | 69 | 50 | 4 | 13 | INET: 13P/0F/2skip (sạch). COMMON: 4 fail + 2 flaky **MỚI phát hiện, KHÔNG liên quan sửa đổi INET** (§14 — pending, ngoài scope) |
| RUN-008 | 2026-07-16 | v1.0+v1.3 | INET — gộp thêm 19 TC-CO (v1.3, radio Nhà riêng/Chung cư) vào inet.spec.ts, lần chạy đầu | `npx playwright test src/tests/services/inet.spec.ts` (34 test) | 34 | 16 | 14 | 4 | 47% — 14 fail cùng root cause (radio Nhà riêng/Chung cư chỉ render SAU khi chọn Tỉnh/Phường/Đường, test gọi thẳng khi cascade còn rỗng, §14) |
| RUN-009 | 2026-07-16 | v1.0+v1.3 | INET+CO — sau fix cascade precondition trong beforeEach | `npx playwright test src/tests/services/inet.spec.ts` | 34 | 23 | 6 | 4→1flaky | 6 fail: TC-CO-004/005/006/007/011 (apartment "BCC 35 Hồ Học Lãm" mẫu không tồn tại tại Tây Ninh) + TC-CO-015 (dùng lỗi "Tên chung cư" không tái hiện được, §14) |
| RUN-010 | 2026-07-16 | v1.0+v1.3 | INET+CO — sau fix apartment default "Nơi khác" + bỏ hardcode option | `npx playwright test src/tests/services/inet.spec.ts` | 34 | 28 | 1 | 5 | 1 fail còn lại: TC-CO-011 chọn nhầm dòng "Không có dữ liệu" (empty-state text) làm option thật |
| RUN-011 | 2026-07-16 | v1.0+v1.3 | INET+CO — sau fix lọc "Không có dữ liệu" khỏi option list | `npx playwright test src/tests/services/inet.spec.ts` (×2 lần liên tiếp) | 34 | 29 | 0 | 5 | **100% of 29 active (0 fail, 0 flaky), ổn định 2 lần** — 5 skip: TC-CO-004 (field "Tên chung cư" luôn có default "Nơi khác", không rỗng được qua UI), TC-CO-014 (N/A cho INET, thuộc CAM/AP), TC-CO-017 (data gap no-policy chung cư), TC-INET-014/015 (gateway data/env gap, kế thừa) |

> RUN-001 notes: 17 stable pass · 4 fail · 1 flaky (TC-017 passed on retry) · 5 skip (014 data / 021-023 payment / 025 non-convertible data). Duration 5.7m, workers:1 retries:1. **Tất cả 4 fail + flaky đều ở vùng địa chỉ "Tây Ninh / Xã Hiệp Hòa / Khu vực 3"** — trùng cảnh báo vibe-test (Tây Ninh = "Không có dữ liệu" trên staging) + dialog option click "element not stable/detached". → KHÔNG phải app bug; cần recheck MCP + test/data fix, KHÔNG log-bug ngay.
> RUN-002 notes (post-fix, 2.8m): **22 pass / 0 fail / 0 flaky / 5 skip** — tất cả 4 fail + flaky RUN-001 đã fix. Thay đổi (xem §14): (a) `searchAndPick` chờ option visible → `click({force:true})` (list re-render liên tục) + chờ picker đóng; (b) cascade dùng `openPicker(trigger)` check `aria-expanded` thay guard "any dialog visible" (fix street race FAIL-002); (c) `AddressOldPopup.pick` force-click + `getConvertedAddress()` chờ block convert render (FAIL-003); (d) TC-026 assert `getProvinceTriggerText().toContain('Tây Ninh')` thay aria-label (FAIL-004). FAIL-001 (TC-013) cũng pass theo (giá load đúng khi ward chọn được). 5 skip giữ nguyên (data/payment gaps). ★ MCP-verified: Tây Ninh/Xã Hiệp Hòa/Khu vực 3 ĐÚNG là địa chỉ no-policy (dialog "Chưa hỗ trợ chính sách!" hiện đúng).

## 16. Fail Registry

| FAIL ID | RUN | Version | Test method | SC ID | Type | Error | Recheck | Status | Fix |
|---|---|---|---|---|---|---|---|---|---|
| FAIL-001 | RUN-001 | v1.0 | common.spec.ts › TC-COMMON-013 | SC-COMMON-013 | LOCATOR_STALE (test race, NOT app bug) | `getAmountToPay()` Expected `"805.000đ"` Received `""` — giá rỗng vì ward chọn không xong (race), policy API chưa load | RUN-002 pass | ✅ Closed (Fixed RUN-002) | searchAndPick force-click + chờ picker đóng (§14) |
| FAIL-002 | RUN-001 | v1.0 | common.spec.ts › TC-COMMON-015 | SC-COMMON-015 | LOCATOR_STALE (test race, NOT app bug) | `locator.click` timeout — dialog option 'Xã Hiệp Hòa'/'Khu vực 3' resolved nhưng "element not stable / detached from DOM" (CheckoutPage.ts:140/156) | ✅ MCP recheck 2026-06-20: option EXISTS, Tây Ninh data đầy đủ (~100 wards), 'Xã Hiệp Hòa' hiện + ổn định sau filter settle → race do list re-render. evidence: 08_test-runs/recheck/RECHECK-2026-06-20/recheck-FAIL-002-*.png | ✅ Closed (Fixed RUN-002) | searchAndPick: waitFor visible → click({force:true}) + chờ picker đóng; openPicker dùng aria-expanded (§14) |
| FAIL-003 | RUN-001 | v1.0 | common.spec.ts › TC-COMMON-024 | SC-COMMON-024 | LOCATOR_STALE (test race, NOT data/app bug) | `getConvertedAddress()` Expected `"Khu vực 3, Xã Hiệp Hòa, Tây Ninh"` Received `""` (popup convert không hiện địa chỉ mới) | ✅ MCP recheck 2026-06-20: convert popup chạy ĐÚNG — chọn đủ 4 cấp → hiện "Địa chỉ hành chính mới: Khu vực 3, Xã Hiệp Hòa, Tây Ninh" + nút Xác nhận enable. "" là do 1 trong các option click bị race (giống FAIL-002). evidence: recheck-FAIL-004-convert-success.png | ✅ Closed (Fixed RUN-002) | searchAndPick: waitFor visible → click({force:true}) + chờ picker đóng; openPicker dùng aria-expanded (§14) |
| FAIL-004 | RUN-001 | v1.0 | common.spec.ts › TC-COMMON-026 | SC-COMMON-026 | LOCATOR_STALE (sai assertion locator, NOT app bug) | `expect(getByRole('button',{name:/Tây Ninh/})).toBeVisible` — element not found | ✅ MCP recheck 2026-06-20: convert + apply ĐÚNG, dropdown ngoài hiển thị Tây Ninh/Xã Hiệp Hòa/Khu vực 3. Nhưng button accessible-name = aria-label "Chọn tỉnh thành phố" (text "Tây Ninh" là `<p>` con) → assertion locator sai. evidence: recheck-FAIL-004-outer-address-applied.png | ✅ Closed (Fixed RUN-002) | TC-026 assert getProvinceTriggerText().toContain('Tây Ninh') (§14) |
| FLAKE-001 | RUN-001 | v1.0 | common.spec.ts › TC-COMMON-017 | SC-COMMON-017 | FLAKE (LOCATOR_STALE) | Pass on retry1 — dialog option click "element not stable" lần đầu, ổn lần 2 | RUN-002: 0 flaky | ✅ Closed (Stabilized RUN-002) | searchAndPick force-click ổn định (§14) |
| FAIL-005 | RUN-004 | v1.0 | services/inet.spec.ts › tất cả 15 TC | ALL | LOCATOR_STALE (test issue, NOT app bug) | `clickRegisterNow()` timeout — nút "Đăng ký ngay" (sticky CTA bar) không bao giờ thoả actionability check ("outside of the viewport"), kể cả `{force:true}` | Live run xác nhận: vibe-test (VR-001/VR-002) cũng gặp y hệt, phải dùng `evaluate` (JS click) | ✅ Closed (Fixed RUN-005) | `ProductDetailPage.clickRegisterNow()` đổi sang `locator.evaluate(el => el.click())` (§14) |
| FAIL-006 | RUN-005 | v1.0 | services/inet.spec.ts › TC-INET-005/008/009 | SC-INET-005/008/009 | LOCATOR_STALE (test giả định sai DOM, NOT app bug) | `getAmountToPay()` trả rỗng `""` — B1 dùng label "Tạm tính" (không phải "Cần thanh toán"), B2 "Cần thanh toán" là `<p>` trần render ASYNC | Live run xác nhận qua accessibility snapshot (`region[name="Thông tin thanh toán"]`) | ✅ Closed (Fixed RUN-006) | `InetCheckoutPage.getEstimatedAmount()` (B1) + override `getAmountToPay()` (B2), có chờ giá trị xuất hiện (§14) |
| FAIL-007 | RUN-008 | v1.3 | services/inet.spec.ts › 14 TC-CO | SC-CO-* | LOCATOR_STALE (test giả định sai precondition, NOT app bug) | `getByRole('radio', {name: 'Nhà riêng'/'Chung cư'})` timeout — radio CHỈ render sau khi đã chọn Tỉnh/Phường/Đường, test gọi thẳng khi cascade rỗng | Live run xác nhận qua accessibility snapshot (block "Địa chỉ lắp đặt" trước cascade chỉ có Tỉnh/TP + Ghi chú) | ✅ Closed (Fixed RUN-009) | Thêm cascade Tỉnh/Phường/Đường vào `beforeEach` của khối CO trong inet.spec.ts (§14) |
| FAIL-008 | RUN-009 | v1.3 | services/inet.spec.ts › TC-CO-005/006/007/011 | SC-CO-005/006/007/011 | DATA-DEPENDENT (test data mẫu sai, NOT app bug) | `selectApartment('BCC 35 Hồ Học Lãm')` timeout — tên chung cư mẫu (lấy từ TC-MASTER test data) không tồn tại tại địa chỉ Tây Ninh (danh sách chung cư phụ thuộc địa chỉ) | Live run xác nhận: field "Tên chung cư" mặc định = "Nơi khác" (đã hợp lệ sẵn) | ✅ Closed (Fixed RUN-010) | Bỏ `selectApartment()` khi không cần chọn cụ thể (dùng default "Nơi khác"); TC-CO-011 chọn ĐỘNG option đầu tiên thay vì literal (§14) |
| FAIL-009 | RUN-010 | v1.3 | services/inet.spec.ts › TC-CO-011 | SC-CO-011 | LOCATOR_STALE (test chưa lọc empty-state, NOT app bug) | `getApartmentTriggerText()` trả "Nơi khác" thay vì option mong đợi — test chọn nhầm dòng "Không có dữ liệu" (empty-state text của dropdown khi search "BCC" không khớp) làm option thật | Live run xác nhận | ✅ Closed (Fixed RUN-011) | Lọc bỏ `'Không có dữ liệu'` khỏi option list trước khi chọn; đổi `searchQuery` mẫu sang rỗng (liệt kê toàn bộ, §14) |
| **FINDING-001** | RUN-009+ | v1.3 | services/inet.spec.ts › TC-CO-004 | SC-CO-004 | **KHÔNG PHẢI lỗi test — phát hiện về app/TC-MASTER, cần BA/Dev xác nhận** | Field "Tên chung cư" LUÔN có giá trị mặc định "Nơi khác" ngay khi chọn radio "Chung cư" — không có nút Clear riêng để đưa field về rỗng qua UI thông thường → precondition "để trống Tên chung cư" của TC-CO-004 KHÔNG tái hiện được, rule bắt buộc (nếu có) không bao giờ trigger được trong thực tế | — | ⏳ Open (test.skip, chờ BA/Dev xác nhận) | KHÔNG áp dụng — cần làm rõ: có cách khác đưa field về rỗng không, hay default "Nơi khác" là chủ đích thiết kế (§14, §7) |

## 17. SRC-TC Review

| Date | Version | Reviewer | Score | Findings | Report |
|---|---|---|---|---|---|
| 2026-06-20 | v1.0 (COMMON) | direct (TS) | 79/100 | 0C / 1 Major (F1: TC-020 Ghi chú boundary not asserted) / 7 Minor | 11_tc-review/src-tc-review-v1.0.md |

## 18. Scan History

| Date | Mode | Version | Coverage | Notes |
|---|---|---|---|---|
| 2026-06-20 | FULL (TS variant) | v1.0 | 8 .ts files · 1 abstract base (BasePage) · 0 concrete pages · 0 specs | Fresh scaffold (playwright-ts). §1-§11 verified vs disk; §2 preserved. Build verify ✅ (npm install + tsc). Ready for implement-automation. |

## 19. Notes

- Scaffolded từ archetype `playwright-ts` on 2026-06-20
- Downstream skills (scan/implement/execute/review-src-tc) sẽ auto-route to TypeScript variants based on §2 Tech Stack
- **tsconfig:** strict mode, target ES2022, module CommonJS. **Path aliases** (use in imports): `@pages/*`→`src/pages/*`, `@utils/*`→`src/utils/*`, `@tests/*`→`src/tests/*`.
- **playwright.config:** `testDir: ./src/tests`, fullyParallel, baseURL `https://staging.tongdaiwifi.vn` (override `BASE_URL`), trace on-first-retry, screenshot/video on failure, actionTimeout 15s / navTimeout 30s. Only **chromium** project enabled, `channel: 'chrome'` (system Chrome — host OS too new for bundled browsers); firefox/webkit commented out.
- **Suites:** smoke (`*.smoke.spec.ts`, 4 workers, 0 retries) · regression (`*.{spec,regression}.ts`, 8 workers, 1 retry).
- **Import convention for specs:** `import { test, expect } from '@tests/fixtures'` (not from `@playwright/test`) so custom fixtures apply.
- **★ SERVICE REGISTRY (2026-06-20, `src/tests/services.config.ts`):** "Applicability Matrix as code" — khai báo capability per dịch vụ (`fields`/`payment`/`flow`/`productPath`), `applicability(svc,rule)` tự suy ✓/⚠/✗ (khớp sheet APPLICABILITY của TC-MASTER). `COMMON_RULES` = 27 SC-COMMON + capability. `directCommonRules(svc)` = các rule chạy thẳng (✓) → dùng parameter-hóa COMMON cho dịch vụ mới.
  - **Chạy theo tag:** `npx playwright test --grep @common` (COMMON) · `--grep @cam` · sau này `--grep "@inet"` chạy INET + COMMON-áp-dụng-INET. Tag đặt trong describe title (`@common @cam`).
  - **➕ Thêm dịch vụ mới:** (1) thêm `ServiceDescriptor` vào `SERVICES` (set fields/payment/flow + openCheckout); (2) viết spec `services/<svc>.spec.ts` chỉ chứa đặc thù + override (theo cột "COMMON Ref" của sheet dịch vụ); (3) parameter-hóa COMMON qua `directCommonRules(svc)` khi page-object entry sẵn sàng.
  - **⚠ Pending entry:** UF cần readiness theo field SĐT (CheckoutPage.waitUntilReady đang chờ Họ tên — UF không có); INET cần `InetCheckoutPage` (3-step) → `openCheckout` hiện throw cho INET.
- **⚠️ Scope:** automation was Scope OUT for Test Plan v1.0 (started by explicit user request). See Project_rule §10.1.
