# TC Review Report — v1.3 / module VOU (Auto Voucher Checkout)

> Generated: 2026-06-29
> Mode: **Agent** (independent reviewer — không biết tác giả TC)
> TC source: `03_test-cases/v1.3/fragments/TC-VOU-v1.3.xlsx` (40 TC, standard mode)
> Scope: module VOU (40 SC ↔ 40 TC)
> **Score: 88/100 — CONDITIONAL · Quality Gate G1 (≥70): ✅ PASS**
> Sau khi sửa 2 Major (xem §Fixes Applied): **94/100 — APPROVED**

## Summary
| Severity | Count (as-reviewed) | Sau fix |
|----------|--------------------:|--------:|
| 🔴 CRITICAL | 0 | 0 |
| 🟠 MAJOR | 2 | 0 |
| 🟡 MINOR | 6 | 6 |
| 🔵 INFO | 5 (+1 boundary gap deferred) | 6 |

Score = 100 − (Critical×5 + Major×3 + Minor×1) = 100 − (0 + 6 + 6) = **88** → sau fix 100 − (0 + 6) = **94**.

## Findings

### 🟠 MAJOR (2) — đã FIX
| # | Check | Scope | Issue | Fix |
|---|-------|-------|-------|-----|
| 1 | R4-10 | SC-VOU-037 / TC-VOU-037 | Tên scenario §4 còn prefix `**[BLOCKED C-VOU-001]**` trong khi TC đã active + Notes ghi "C-VOU-001 RESOLVED" → nhãn lifecycle stale vs TC live | ✅ Đã bỏ prefix, đổi tên = "Filter voucher theo điều kiện địa chỉ+PTTT+chu kỳ (C-VOU-001 ✅ RESOLVED)" |
| 2 | R4-10 | SC-VOU-038 / TC-VOU-038 | Tương tự — tên còn `**[BLOCKED C-VOU-002]**` dù TC active + RESOLVED | ✅ Đã bỏ prefix, đổi tên = "PTTT/điều kiện mismatch → auto-remove (C-VOU-002 ✅ RESOLVED)" |

### 🟡 MINOR (6) — chấp nhận được, pin lại khi clarification chốt
| # | Check | TC | Issue | Hướng xử lý |
|---|-------|-----|-------|-------------|
| 3 | R3-12 | TC-VOU-009 | Expected dùng message "Voucher X không còn phù hợp..." nhưng text chính xác chờ C-VOU-005 | Giữ provisional; assert invariant (có message + voucher removed + giá tính lại) tới khi C-VOU-005 chốt |
| 4 | R3-12 | TC-VOU-015 | Expected "trả FE thông báo phù hợp" — chưa có text cụ thể (C-VOU-005) | Pin text khi C-VOU-005 resolve |
| 5 | R3-12 | TC-VOU-031 | Message "Không có thông tin điều kiện" chờ C-VOU-008 | Pin khi C-VOU-008 resolve |
| 6 | R3-02 | TC-VOU-017 | Message lỗi hệ thống là ví dụ ("vd ...") — text chưa pin | Xác nhận chuỗi production; assert tiêu chí (TV + không lộ kỹ thuật + cho retry) |
| 7 | R3-02 | TC-VOU-028 | Message "vd Voucher không còn hợp lệ" — ví dụ, chưa pin | Pin chuỗi lỗi chính xác; giữ tiêu chí "không lộ info nội bộ" |
| 8 | R3-06 | TC-VOU-029 | Step gộp nhiều action (uncheck + xác nhận hủy) | Tùy chọn: tách 1 action/step cho rõ |

### 🔵 INFO (6)
| # | Check | Scope | Ghi chú |
|---|-------|-------|---------|
| 9 | R2-04 | TC-VOU-036 | **Boundary gap (deferred):** field "số EVC khả dụng N" có biên N=0 vs N>0; TC-036 chỉ test N=3, N=0 chờ C-VOU-007. → **Thêm TC boundary N=0 khi C-VOU-007 chốt** (ẩn badge vs "0"). Hiện tracked, không chặn G1. |
| 10 | R3-13 | TC-VOU-035 | Group "Performance" nhưng assertion thực chất Functional (cache, không call lại API) — cân nhắc đổi nhóm Functional/Integration hoặc thêm tiêu chí timing |
| 11 | R2-06 | TC-VOU-039 | Placeholder BLOCKED cố ý (C-VOU-003) — đúng, không phải defect |
| 12 | R2-06 | TC-VOU-040 | Placeholder BLOCKED cố ý (C-VOU-006) — đúng |
| 13 | R2-03 | module | Negative/exception coverage đầy đủ (002/003/006/009/015/016/017/028/038) |
| 14 | R2-10 | module | Coverage 100% (40/40 SC ↔ TC, 1-1) |

## Coverage
| Chỉ số | Kết quả |
|--------|---------|
| SC có TC | 40/40 (100%) |
| Negative/Exception present | ✅ (9 TC) |
| Boundary present | ⚠️ một phần — N=3 có, N=0 chờ C-VOU-007 (R2-04) |
| UI present | ✅ (13 TC) |
| Blocked placeholder | TC-VOU-039 (C-VOU-003), TC-VOU-040 (C-VOU-006) |

## Version-Specific Checks
| Check | Result |
|-------|--------|
| TC ID trùng / nhảy số | ✅ Không (TC-VOU-001..040 liên tục) |
| Steps ↔ Expected count mismatch | ✅ Không (placeholder BLOCKED loại trừ đúng) |
| Traceability SC+REQ+DOC đầy đủ | ✅ 40/40 |
| Lifecycle khớp MASTER-MEMORY (NEW) | ✅ (sau fix nhãn stale 037/038) |
| Mode | standard → R1-14 Info; R3-13 enforced (Source Detail present) |

## Score Breakdown
- As-reviewed: 100 − (0×5 + 2×3 + 6×1) = **88** → CONDITIONAL, G1 PASS.
- Sau fix 2 Major (R4-10 stale labels): 100 − (0 + 6) = **94** → APPROVED.
- Quality Gate G1 (≥70): ✅ **PASS**.

## Fixes Applied (post-review)
1. ✅ R4-10 ×2: bỏ nhãn `[BLOCKED]` stale ở tên SC-VOU-037/038 trong MEMORY §4 (đồng bộ với TC active + clarification RESOLVED).

## Recommendations (không chặn — xử lý khi clarification chốt)
1. **C-VOU-007** → thêm TC boundary badge N=0 (đóng R2-04).
2. **C-VOU-005 / C-VOU-008** → pin text thông báo chính xác cho TC-VOU-009/015/031 (+ 017/028).
3. Cân nhắc đổi Group TC-VOU-035 Performance → Functional, hoặc thêm tiêu chí timing.
4. **EXECUTE:** TC-VOU-002/003/016/017/028/034/035/040 cần Dev seed dữ liệu EVC/mock (C-VOU-011) trước khi vibe-test.
