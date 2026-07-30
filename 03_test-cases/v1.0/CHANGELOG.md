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

| 2026-07-01 | RE-REVIEW FIX | UF, CAM, ALL | +2 TC | M1: +TC-UF-009 vào sheet ALL (drift ALL 68 vs UF sheet 9). M2: +TC-UF-010 "UF B3 online success→Đã thanh toán" (mirror INET-014/AP-008/CAM-008) + remap matrix SC-COMMON-022 UF→UF-010, UF-006=entry-only. M3: TC-CAM-003 reconcile C-CAM-001 RESOLVED (thêm Họ tên, xóa note stale). |
| 2026-07-03 | ADD (gap fix) | COMMON, ALL, APPLICABILITY | +2 TC | Vá gap block-content không có TC riêng: +TC-COMMON-028 (Block Thông tin lắp đặt/khách hàng mirror, P2) + TC-COMMON-029 (Block Thông tin thanh toán load SPDV + số tiền, P1). Nâng REQ tổng hợp per-module → REQ-COMMON-010/011 + SC-COMMON-028/029 (scenario_map + MEMORY). APPLICABILITY: +2 SC row (INET ⚠ override → TC-INET-004/005). |

> Mode: standard (1-1 scenario→TC). Tổng **72 TC** (68→70 @2026-07-01 → 72 @2026-07-03). ✅ Consolidated → TC-MASTER-v1.0.xlsx (Overview + ALL + COMMON/UF/INET/AP/CAM). Module: COMMON 29 / UF 10 / INET 15 / AP 9 / CAM 9.
> Review: 85 → 97/100 (2026-06-20) → **re-review 2026-07-01** sau fix 3 Major (`11_tc-review/review-report-v1.0-rereview-2026-07-01.md`). G1 PASS.
> ⚠️ TC-COMMON-015 (SC-COMMON-015): 🚫 Blocked phần expected message — chờ BA resolve C-COMMON-001.
> Backup pre-fix: `TC-MASTER-v1.0.bak-rereview-*.xlsx`.
