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

> **Implemented 2026-06-20 (module COMMON):** `ProductDetailPage` (open/Mua ngay/Đăng ký ngay/chu kỳ/qty), `CheckoutPage` (personal info, address cascade via custom dialogs, PTTT, no-policy dialog, amount), `AddressOldPopup` (4-level convert). Runtime-validated against staging.
> **AP COMMON ✅ (2026-06-20):** AP dùng CHUNG `CheckoutPage` (single-page full-form như Camera) — KHÔNG cần page object riêng. COMMON parameter-hóa chạy cho AP qua registry (RUN-003). Còn lại sheet AP đặc thù (số lượng, so khớp số tiền, B3 payment) chưa viết spec riêng.
> **Coverage gap (still pending):** spec đặc thù per-service (UF/AP/CAM/INET sheets) + `InetCheckoutPage` (3-step) + `FoxPayGatewayPage` (online card). UF cần entry readiness theo SĐT (no Họ tên). Locators in `08_test-runs/vibe/vibe-locators-latest.md`.

## 7. Test Registry

| Test file | Tests count | Status |
|---|---|---|
| src/tests/common.spec.ts | 27/service × COMMON_SERVICES (Camera + AP = 54) | ✅ Parameter-hóa (registry-driven, tag @cam/@ap) |

> `common.spec.ts` covers SC-COMMON-001..027 (1:1 TC mapping, Step/Expected comments). 5 `test.skip` with reasons: 014 (no price-change addr), 021 (COD complete — proven via INET-013), 022 (gateway expiry data gap), 023 (gateway cancel), 025 (non-convertible addr). Runtime-validated subset green (personal-info 001-009, address 010-013, popup 024/026/027). Pending modules: UF, INET (3-step), AP, CAM.

## 8. Pipeline Status

(see MASTER-MEMORY §8)

## 9. Locator Registry

| Page | Element | Strategy | Selector | Last verified |
|---|---|---|---|---|
| (populated by scan-source-code / vibe-test) | — | — | — | — |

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

## 15. Execution Log

| Run ID | Date | Version | Test scope | Command | Total | Pass | Fail | Skip | Pass% |
|---|---|---|---|---|---|---|---|---|---|
| RUN-001 | 2026-06-20 | v1.0 | COMMON (common.spec.ts) | `npx playwright test src/tests/common.spec.ts` | 27 | 17 | 4 | 5 | 63% (+1 flaky → 82% of 22 active) |
| RUN-002 | 2026-06-20 | v1.0 | COMMON (common.spec.ts) — sau test fix | `npx playwright test src/tests/common.spec.ts` | 27 | 22 | 0 | 5 | 100% of 22 active (0 fail, 0 flaky) |
| RUN-003 | 2026-06-20 | v1.0 | COMMON parameter-hóa Camera + AP | `npx playwright test src/tests/common.spec.ts` | 54 | 41 | 0 | 11 | 0 fail (2 flaky pass-on-retry: Cam TC-006, AP TC-001) |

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
