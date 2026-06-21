# Project Rules — ecp

> Quy tắc dự án dùng chung cho toàn pipeline QA. Các skill đọc file này để áp đúng convention.

## 1. Thông tin dự án (Project Info)
- **Tên dự án:** ecp
- **QC phụ trách:** GiangDC2
- **Mode:** Solo
- **Version đầu tiên:** v1.0

## 2. Môi trường (Environments)
| Env | URL | Default |
|-----|-----|---------|
| STG | https://staging.tongdaiwifi.vn/ | ✅ |

> URL cập nhật vào `07_environments/environments.md` khi có.

## 3. Loại kiểm thử (Test Types)
- Functional
- Regression

## 4. Ngôn ngữ (Language)
- Nội dung test case, mô tả, bước thực hiện: **Tiếng Việt**
- Thuật ngữ kỹ thuật, keywords, status: **Tiếng Anh**

## 5. Automation
- **Có automation:** Không
- (Nếu sau này thêm: chạy `/init-source-code --archetype <stack>` để scaffold `10_source-code/`.)

## 6. Quy tắc đặt tên (Naming Conventions)
- Documents: `DOC-v[VERSION]-[NN]`
- Scenarios: `SC-[MODULE]-[NNN]`
- Test cases: `TC-[MODULE]-[NNN]`
- TC Master: `TC-MASTER-v[VERSION].xlsx`
- Bug reports: `BUG-[NNN]-[short-title].md`
- Test runs: `TR-v[VERSION]-[YYYY-MM-DD].md`
- Reports: `REPORT-[TYPE]-v[VERSION]-[DATE].md`

## 7. Priority & Severity
- Priority: P1 (Highest) · P2 (High) · P3 (Medium) · P4 (Low)
- Severity: Critical · High · Medium · Low

## 8. Quality Gates (mặc định)
- G1: TC Review score ≥ 70
- G2: P1 pass rate = 100%
- G3: Overall pass rate ≥ 90%
- G4: No P1 bugs open
- G5: Bug fix rate ≥ 80%
- G6: Blocked ≤ 0
- G7: SRC-TC match score ≥ 70 (nếu có automation)

## 9. DOC Notation
req_notation: none
# FR/VR: doc đánh số Functional/Validation Rule (vd kiểu FCP)
# none:  doc không đánh số → traceability dùng DOC-ID §section
# auto:  chưa rõ → analyze-requirements tự phát hiện từ doc ở lần chạy đầu rồi GHI NGƯỢC giá trị thật vào đây
#
# [auto-detected 2026-06-20 by analyze-requirements --init]
# Doc nguồn DOC-v1.0-01 (ECP_tongdaiwifi.xlsx) KHÔNG đánh số FR/VR/AC/UC.
# Cấu trúc = sheet (module) > STT/block UI > row. Traceability dùng:
#   DOC-v1.0-01 sheet "<tên sheet>" · row <N> (STT <x> / block <tên>)
# Cột "Maps (Ref DOC)" trong traceability để "—"; dựa vào cột DOC §section.

## 10. Custom Rules
> Để trống — bổ sung quy tắc riêng của dự án tại đây.
-

## 10.1 Automation Context (auto-scaffolded by init-source-code on 2026-06-20)

- **Stack:** Playwright + TypeScript (archetype `playwright-ts`)
- **Build tool:** npm (Node v22)
- **Test framework:** Playwright Test
- **Language:** TypeScript 5.x
- **Source code path:** `10_source-code/`
- **Locator strategy:** Playwright `page.locator()` / `getByRole` / `getByLabel` / placeholder — reuse `08_test-runs/vibe/vibe-locators-latest.md` (MCP-verified).
- **baseURL:** `https://staging.tongdaiwifi.vn` (override via `BASE_URL` env).
- **Run command:** `npm test` (or `npx playwright test`). Typecheck: `npx tsc --noEmit`.
- **Browser note:** chromium project uses system Chrome (`channel: 'chrome'`); firefox/webkit disabled (host OS too new to download bundled browsers). No `npx playwright install` needed for chromium.
- **⚠️ Scope note:** Test Plan v1.0 = Manual (Automation Scope OUT). Automation track started 2026-06-20 by explicit user request (`/init-source-code`); reconcile with test plan owner before treating G7 as in-scope.
