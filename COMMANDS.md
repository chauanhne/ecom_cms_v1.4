# COMMANDS — ecp

> Cheat-sheet lệnh gọi skill cho dự án **ecp** (Solo, không automation).
> Copy-paste lệnh theo thứ tự pipeline.

## Pipeline flow (no automation)

```
1. /create-test-plan --create
2. /analyze-requirements --init @00_input/v1.0/
3. /generate-tc @02_analyze-requirements/v1.0/
4. /review-tc @03_test-cases/v1.0/
5. /consolidate-tc @03_test-cases/v1.0/   → TC-MASTER-v1.0.xlsx
6. /execute-test @03_test-cases/v1.0/      → 08_test-runs/
7. /log-bug                                → 05_bug-reports/
8. /test-report                            → 09_reports/
```

## 1. Test Plan
| Lệnh | Mô tả |
|------|-------|
| `/create-test-plan --create` | Tạo test plan mới từ template |

## 2. Analyze Requirements
| Lệnh | Mô tả |
|------|-------|
| `/analyze-requirements --init @00_input/v1.0/` | Phân tích tài liệu version đầu |
| `/analyze-requirements --migrate` | Migrate folder cũ về convention |

> Đặt tài liệu requirement vào `00_input/v1.0/` trước khi chạy.

## 3. Generate & Review Test Cases
| Lệnh | Mô tả |
|------|-------|
| `/generate-tc @02_analyze-requirements/v1.0/` | Sinh test case từ analysis |
| `/review-tc @03_test-cases/v1.0/` | Review chất lượng TC (gate G1 ≥ 70) |
| `/consolidate-tc @03_test-cases/v1.0/` | Gộp fragments → TC-MASTER-v1.0.xlsx |

## 4. Execute & Report
| Lệnh | Mô tả |
|------|-------|
| `/execute-test @03_test-cases/v1.0/` | Chạy test, ghi log vào `08_test-runs/` |
| `/log-bug` | Ghi nhận bug vào `05_bug-reports/` |
| `/test-report` | Báo cáo tổng kết vào `09_reports/` |

> **Automation:** dự án hiện không có automation → các lệnh `scan-source-code`, `implement-automation`,
> `review-src-tc` chưa áp dụng. Khi cần, chạy `/init-source-code --archetype <stack>` để bật nhánh này.

> **Jira:** dự án hiện không dùng Jira → `fetch-us` và `/log-bug --push-jira` chưa áp dụng.
> Bổ sung block `## Jira Integration` vào `Project_rule.md` để bật.
