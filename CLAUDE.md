# ecp — Project Context

## Thông tin dự án (Project Info)
- **Tên dự án:** ecp
- **Loại kiểm thử:** Functional, Regression
- **Môi trường:** STG
- **URL:** https://staging.tongdaiwifi.vn/ (chi tiết gói: `07_environments/environments.md`)
- **Team:** Solo
- **QC phụ trách:** GiangDC2

> PIPELINE.md và COMMANDS.md ở root — tester đọc COMMANDS.md để biết cách gọi skill.

## Version Info
- **Current version:** v1.0
- **Version history:** v1.0 (initial)
- **MASTER-MEMORY:** `02_analyze-requirements/MASTER-MEMORY.md`
- **Project Rules:** `02_analyze-requirements/Project_rule.md`

## Quy trình làm việc (Workflow)
```
00_input/v1.0/ (tài liệu gốc)
  → 01_test-plans/ (create-test-plan)
    → 02_analyze-requirements/v1.0/ (analyze-requirements)
      → 03_test-cases/v1.0/ (generate-tc → consolidate → TC-MASTER)
        → 11_tc-review/ (review-tc + review-src-tc)
          → 08_test-runs/ (execute)
            → 05_bug-reports/ (log bugs)
              → 09_reports/ (summary report)
```

## MEMORY Files
- **MASTER-MEMORY:** `02_analyze-requirements/MASTER-MEMORY.md` — cross-version registry
- **Version MEMORY:** `02_analyze-requirements/v1.0/MEMORY.md` — version-scoped analysis
- **Source-code MEMORY:** `10_source-code/MEMORY.md` — locators, page classes, implementation log

## Naming Conventions
- Documents: `DOC-v[VERSION]-[NN]`
- Scenarios: `SC-[MODULE]-[NNN]`
- Test cases: `TC-[MODULE]-[NNN]`
- TC Master: `TC-MASTER-v[VERSION].xlsx`
- Bug reports: `BUG-[NNN]-[short-title].md`
- Test runs: `TR-v[VERSION]-[YYYY-MM-DD].md`
- Reports: `REPORT-[TYPE]-v[VERSION]-[DATE].md`

## Folder Reference
| # | Folder | Mục đích | Skill liên quan |
|---|--------|----------|----------------|
| 00 | input/v1.0/ | Tài liệu đầu vào (theo version) | analyze-requirements |
| 00 | input/shared/ | Tài liệu dùng chung | analyze-requirements |
| 01 | test-plans/ | Test plan tổng thể | create-test-plan |
| 02 | analyze-requirements/ | MASTER-MEMORY + Project_rule | analyze-requirements |
| 02 | analyze-requirements/v1.0/ | Analysis output theo version | analyze-requirements |
| 03 | test-cases/v1.0/ | TC-MASTER + fragments | generate-tc |
| 04 | test-data/ | Dữ liệu test | — |
| 05 | bug-reports/ | Báo cáo lỗi | log-bug |
| 06 | checklists/ | Smoke + release checklists | — |
| 07 | environments/ | Config môi trường | — |
| 08 | test-runs/ | Logs chạy test | test-report |
| 09 | reports/ | Báo cáo tổng hợp | test-report |
| 10 | source-code/ | Automation code + MEMORY | scan-source, implement-auto |
| 11 | tc-review/ | Review reports (TC + SRC-TC) | review-tc, review-src-tc |

## Test Plan — v1.0
- **Document:** `01_test-plans/TP-MASTER-ecp-v1.0.md`
- **Loại:** Master | **Approach:** Manual (toàn bộ) | **Schedule:** TBD
- **Scope IN:** Đăng ký UltraFast, Đăng ký internet, Đăng ký AP, Đăng ký camera (+ Rule common cross-cutting validation)
- **Scope OUT:** Automation, Performance/Load, Security, production payment gateway
- **Exit criteria (= Quality Gates):** G1-G7 (G7 N/A vì không có automation) — xem test plan
- **Top risks:** STG URL chưa có (R1), thanh toán online (R2), đối chiếu số tiền AP (R4)

## Analyze Requirements — v1.0
- **Output:** `02_analyze-requirements/v1.0/` (MEMORY, traceability, scenario_map, data_catalog, risk) + `MASTER-MEMORY.md`
- **DOC:** DOC-v1.0-01 = ECP_tongdaiwifi.xlsx (6 sheet) | **req_notation:** none (doc không đánh số FR/VR)
- **Kết quả:** 36 REQ · 68 SC (P1=48, P2=16, P3=4) · 6 clarifications (1 BLOCKER)
- **Modules:** COMMON (27 SC), UF (8), INET (15), AP (9), CAM (9)
- **⚠️ BLOCKER:** C-COMMON-001 — message "địa chỉ không có chính sách" = "(bổ sung sau)" → chặn expected SC-COMMON-015

## Test Cases — v1.0
- **TC-MASTER:** `03_test-cases/v1.0/TC-MASTER-v1.0.xlsx` (+ `03_test-cases/TC-MASTER-LATEST.xlsx`)
- **68 TC** (P1=48, P2=16, P3=4) · standard mode · Overview + ALL + COMMON + **APPLICABILITY** + 4 module sheets
- **APPLICABILITY sheet** (2026-06-20): ma trận 27 SC-COMMON × dịch vụ (✓ áp dụng / ✗ N/A / ⚠ biến thể / ? chưa chốt). Quy ước: thêm dịch vụ = +1 cột; ô ✓ → KHÔNG lặp case ở sheet dịch vụ; ô ⚠/? → giữ TC override. LATEST chưa sync (LibreOffice mở).
- **Review:** 97/100 APPROVED (G1 PASS) — `11_tc-review/review-report-v1.0.md`
- **⚠️ Blocked:** TC-COMMON-015 (message chờ C-COMMON-001)

## Project Rules
→ Xem chi tiết: `02_analyze-requirements/Project_rule.md`

## Tools
- Manual testing project scaffolded by `init-manual-project` skill
- Framework version: Multi-Version (MASTER-MEMORY enabled)
- Created on: 2026-06-20
