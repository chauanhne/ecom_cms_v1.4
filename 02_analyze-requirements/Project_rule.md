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
- Nội dung test case, mô tả, bước thực hiện, các thông báo trả ra trên terminal khi làm việc: **Tiếng Việt**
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
#
# [addendum 2026-06-23 by analyze-requirements --delta v1.3]
# Doc DOC-v1.3-01 ([Sprint V1.3] Product-Promotion Content.docx) CÓ dùng nhãn "BR-xx"
# trong khối Business Rules, NHƯNG BR-xx reset/lặp lại theo từng chức năng (§1, §2, §3, §4)
# → KHÔNG phải ID toàn cục, không dùng làm khóa truy vết duy nhất.
# Traceability v1.3 dùng định vị: DOC-v1.3-01 §<chức năng> · BR-xx  HOẶC  §<chức năng> · field STT <n>.
# req_notation toàn dự án giữ = none (mỗi DOC tự mô tả cách định vị trong traceability của version đó).
#
# [addendum 2026-06-29 by analyze-requirements — module VOU (Auto Voucher), 00_input/v1.3/auto_voucher/]
# DOC-v1.3-02 (FCP_ver_v1.3_Auto Voucher_Checkout.docx) CÓ dùng nhãn UCn (UC1..UC5) + AC-0x.
#   → AC-0x reset/lặp theo từng UC (không phải ID toàn cục). Định vị: DOC-v1.3-02 §UCn · AC-0x.
# DOC-v1.3-03 (Ecom_ISC_v1.1_ui_analysis.docx) KHÔNG đánh số → định vị:
#   DOC-v1.3-03 §<mục II/III/IV...> / Frame Fx / Case Cx / Note Nx / MISSING Mxx.
# req_notation toàn dự án vẫn = none.
#
# [addendum 2026-07-02 by analyze-requirements — module CO (Checkout Address Type), 00_input/v1.3/Checkout/]
# DOC-v1.3-04 (v1.3 luong checkout.odt) KHÔNG đánh số — chủ yếu 3 ảnh UI + 3 ghi chú text.
#   → Định vị: DOC-v1.3-04 · Ảnh <n> (1=Nhà riêng, 2=Chung cư, 3=Chung cư lỗi validation)
#            HOẶC DOC-v1.3-04 · ghi chú <n> (1=maxlength, 2/3=billing policy net/khác-net).
# req_notation toàn dự án vẫn = none.
#
# [addendum 2026-07-06 by analyze-requirements — module CAM delta (Install-Support), 00_input/v1.3/Checkout/]
# DOC-v1.3-05 ("Mô tả luồng checkout tongdaiwifi 0607.xlsx", sheet "Đăng ký camera") KHÔNG đánh số.
#   → Định vị: DOC-v1.3-05 · B<n> (B1 chi tiết gói / B2 thanh toán / B3 hoàn tất)
#            HOẶC DOC-v1.3-05 · Ảnh <n> (1=chi tiết gói, 2=hoàn tất online-success, 3=checkout đầy đủ, 4=cận cảnh radio hình thức lắp đặt).
# req_notation toàn dự án vẫn = none.
#
# [addendum 2026-07-20 by analyze-requirements — module CMS (Content Management System), 00_input/v1.4/]
# DOC-v1.4-01 (URD_CMS_v1.4.pdf, mã nội bộ "PRD-CMS-01") CÓ dùng nhãn "BR-xx" trong khối Business Rules,
#   NHƯNG BR-xx reset/lặp lại theo từng chức năng (§III.1 LDP có BR01-11 riêng, §III.2 TAG có BR01-04 riêng,
#   §III.3 USER có BR01-05 riêng, §III.4 RBAC có BR01-03 riêng) → KHÔNG phải ID toàn cục, giống pattern DOC-v1.3-01.
# Traceability v1.4 dùng định vị: DOC-v1.4-01 §<chức năng>.<a/b/c> · BRxx  HOẶC  §<chức năng>.c · STT<n>
#   HOẶC §VI.A STT<n> (thư viện component) / §VI.B.<n> (template chi tiết).
# req_notation toàn dự án vẫn = none.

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
