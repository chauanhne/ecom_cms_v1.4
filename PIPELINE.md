# PIPELINE — ecp

> Bản đồ pipeline QA cho dự án **ecp** (qc-claude-v1, Solo, không automation).
> Tester đọc `COMMANDS.md` để biết cú pháp gọi từng skill.

## 1. Pipeline Flow

```
init-project ✅
  → create-test-plan
    → analyze-requirements
      → generate-tc
        → review-tc
          → consolidate-tc (TC-MASTER)
            → execute-test
              → log-bug
                → test-report
```

> Nhánh automation (scan-source-code → implement-automation → review-src-tc) **N/A** vì dự án không có automation.

## 2. Skill Registry (13 pipeline skills)

| # | Skill | Vai trò | Folder sở hữu |
|---|-------|---------|---------------|
| 1 | init-project | Scaffold project | root, `00_`–`11_` |
| 2 | create-test-plan | Lập test plan | `01_test-plans/` |
| 3 | analyze-requirements | Phân tích requirement, MASTER-MEMORY | `02_analyze-requirements/` |
| 4 | fetch-us | Lấy User Story từ Jira (nếu dùng) | `00_input/` |
| 5 | generate-tc | Sinh test case | `03_test-cases/[v]/` |
| 6 | review-tc | Review chất lượng TC | `11_tc-review/` |
| 7 | consolidate-tc | Gộp TC-MASTER | `03_test-cases/[v]/` |
| 8 | scan-source-code | Quét source automation | `10_source-code/` |
| 9 | implement-automation | Viết automation code | `10_source-code/` |
| 10 | review-src-tc | Đối chiếu code ↔ TC | `11_tc-review/` |
| 11 | execute-test | Chạy & ghi log test run | `08_test-runs/` |
| 12 | log-bug | Ghi nhận bug (+ push Jira nếu dùng) | `05_bug-reports/` |
| 13 | test-report | Báo cáo tổng kết | `09_reports/` |

## 3. Prerequisites

- Skill chỉ chạy khi prerequisite phía trước đã hoàn tất (theo flow §1).
- `analyze-requirements` cần tài liệu trong `00_input/[version]/`.
- `generate-tc` cần output của `analyze-requirements`.

## 8. Pipeline Status

| # | Skill | Status |
|---|-------|--------|
| 1 | init-project | ✅ COMPLETED |
| 2 | create-test-plan | ⬜ NOT_STARTED |
| 3 | analyze-requirements | ⬜ NOT_STARTED |
| 4 | fetch-us | ⬜ NOT_STARTED |
| 5 | generate-tc | ⬜ NOT_STARTED |
| 6 | review-tc | ⬜ NOT_STARTED |
| 7 | consolidate-tc | ⬜ NOT_STARTED |
| 8 | scan-source-code | ⛔ N/A (no automation) |
| 9 | implement-automation | ⛔ N/A (no automation) |
| 10 | review-src-tc | ⛔ N/A (no automation) |
| 11 | execute-test | ⬜ NOT_STARTED |
| 12 | log-bug | ⬜ NOT_STARTED |
| 13 | test-report | ⬜ NOT_STARTED |

> Khi `analyze-requirements` chạy lần đầu → tạo `MASTER-MEMORY.md` và mirror §8 table này vào đó.
