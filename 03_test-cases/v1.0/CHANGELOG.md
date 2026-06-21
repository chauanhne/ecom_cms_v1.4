# CHANGELOG — Test Cases v1.0

| Date | Action | Module | TCs | File |
|------|--------|--------|-----|------|
| 2026-06-20 | GENERATE | COMMON | 27 | fragments/TC-COMMON-v1.0.xlsx |
| 2026-06-20 | GENERATE | UF | 8 | fragments/TC-UF-v1.0.xlsx |
| 2026-06-20 | GENERATE | INET | 15 | fragments/TC-INET-v1.0.xlsx |
| 2026-06-20 | GENERATE | AP | 9 | fragments/TC-AP-v1.0.xlsx |
| 2026-06-20 | GENERATE | CAM | 9 | fragments/TC-CAM-v1.0.xlsx |

| 2026-06-20 | FIX (post-review) | INET, AP, CAM, UF, COMMON | 9 TC | cụ thể hóa expected validate (3 Major) + đồng bộ test data thẻ + convert string verbatim |

| 2026-06-20 | CONSOLIDATE | ALL (5 fragments + 0 CARRIED) | 68 TC | TC-MASTER-v1.0.xlsx + TC-MASTER-LATEST.xlsx |

> Mode: standard (1-1 scenario→TC). Tổng 68 TC. ✅ Consolidated → TC-MASTER-v1.0.xlsx (Overview + ALL + COMMON/UF/INET/AP/CAM).
> Review: 85 → **97/100 APPROVED** (recheck sau khi sửa 3 Major). G1 PASS.
> ⚠️ TC-COMMON-015 (SC-COMMON-015): 🚫 Blocked phần expected message — chờ BA resolve C-COMMON-001.
