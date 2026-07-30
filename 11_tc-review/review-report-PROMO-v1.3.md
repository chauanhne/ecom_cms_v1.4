# TC Review Report — PROMO v1.3

> Generated: 2026-06-29
> Mode: Agent (independent reviewer) · MODULE review
> TC source: `03_test-cases/v1.3/fragments/TC-PROMO-v1.3.xlsx` (52 TC, fragment — chưa consolidate)
> Generation Mode: standard (1-1 scenario→TC)
> **Score: 94 → 100/100 — APPROVED** (sau recheck 2026-06-29) · Quality Gate G1: **PASS** (≥70)

## ♻️ Recheck (2026-06-29) — sau khi áp 6 fix polish
**Kết quả: 94 → 100/100 (+6). Cả 6 Minor RESOLVED · 0 regression · Verdict APPROVED · G1 PASS.**

| # | Finding gốc | Trạng thái | Bằng chứng |
|---|-------------|-----------|------------|
| M1 | TC-013 expected mơ hồ "không enable hoặc chặn" | ✅ RESOLVED | Expected → assert nút "Chỉnh sửa (chung)" **giữ disable** (verifiable đơn nhất) |
| M2 | TC-001 precond lặp login | ✅ RESOLVED | Login chỉ còn ở Step 1; precond = quyền + data state |
| M3 | TC-009 step gộp 4 lựa chọn | ✅ RESOLVED | Tách 5 step ↔ 5 expected (1:1) |
| M4 | TC-051 "Chỉnh sửa & Lưu" gộp | ✅ RESOLVED | Tách 4 step ↔ 4 expected, coherent |
| M5 | Nhãn nút bulk-edit không nhất quán | ✅ RESOLVED | TC-011/012/013/050/051 dùng chung `"Chỉnh sửa (chung)"` |
| M6 | Mixed EN/VI titles ("Bulk edit") | ✅ RESOLVED (theo scope) | Bỏ "Bulk edit" khỏi mọi title; token kỹ thuật còn lại = domain-standard (chấp nhận) |

**Regression scan:** R1-03 Steps↔Expected 1:1 OK toàn bộ 52 TC (001=2/2, 009=5/5, 013=1/1, 051=4/4) · không dup/gap · split coherent · không field rỗng.
**Score sau recheck = 100 − (0×5 + 0×3 + 0×1) = 100.**

> ⚠️ Info còn lại (non-blocking, không phải defect TC): header tóm tắt scenario_map ghi P1:23/P2:21/P3:8 nhưng per-row = P1:22/P2:25/P3:5 (TC khớp per-row 100%) → nên sửa header artifact analyze.

---

### Review lần 1 (baseline 94/100) — giữ để tham chiếu

## Summary
| Severity | Count |
|----------|------:|
| 🔴 CRITICAL | 0 |
| 🟠 MAJOR | 0 |
| 🟡 MINOR | 6 |
| 🔵 INFO | 8 (không trừ điểm) |

## Coverage
| Metric | Value |
|--------|-------|
| Total TC | 52 (TC-PROMO-001..052 — không trùng, không nhảy số) |
| Priority | P1: 22 · P2: 25 · P3: 5 |
| Scenarios covered | **52 / 52 (100%)** — mỗi SC-PROMO có đúng 1 TC |
| SC không có TC | Không |
| Happy path | ✓ (SC-001 load list, SC-024 tạo mới, SC-047 sửa đơn, SC-050 bulk edit) |
| Negative/Validation | ✓ (028, 034, 036, 037, 038, 039, 020, 021, 045, 049) |
| Boundary (BVA) | ✓ (036, 037, 038, 039, 041, 042) |

> Mode = standard → R1-15 / R2-13 / R2-14 skipped. R3-13 enforced (scenario_map có Source Quote). 0 CARRIED TC (đúng — module mới).

## Findings

### 🔴 CRITICAL
Không có.

### 🟠 MAJOR
Không có.

### 🟡 MINOR (6)
| Check | TC | Field | Vấn đề | Đề xuất |
|-------|----|-------|--------|---------|
| R3-12 | TC-PROMO-013 | Expected | "Nút Chỉnh sửa không enable (**hoặc** chặn thao tác)" → 2 kết cục chấp nhận → giảm verifiable. Quote BR (REQ-PROMO-007) chỉ enable khi cùng Loại gói nên trạng thái disable là xác định | Assert trạng thái cụ thể: nút **giữ disable** khi gói khác Loại gói |
| R3-08 | TC-PROMO-001 | Pre-condition/Steps | Precondition lặp lại login mà Step 1 đã thực hiện ("Đăng nhập admin Product Hub") | Giữ login ở 1 chỗ (precondition hoặc step) |
| R3-06 | TC-PROMO-009 | Steps | Step 1 gộp 4 thao tác chọn (Loại gói + Loại sản phẩm + Dịch vụ/Thiết bị + SKU) | Chấp nhận cho check AND/OR; cân nhắc tách bước |
| R3-06 | TC-PROMO-051 | Steps | Step 2 "Click Chỉnh sửa & Lưu" gộp 2 hành động | Tách thành 2 step riêng |
| R4-01 | Module | Terminology | Nút bulk-edit gọi không nhất quán: "Chỉnh sửa" (chung) (011/012) · "Chỉnh sửa" (013/050) · "Chỉnh sửa nhiều"/"bulk edit" (titles) | Chuẩn hóa 1 nhãn xuyên suốt |
| R3-10 | Module | Mixed EN/VI | Title/notes trộn thuật ngữ Anh (bulk edit, happy path, realtime, multi-select, BVA, OR+DISTINCT, config, editable) trong TC tiếng Việt | Theo house-style dự án; flag để nhất quán |

### 🔵 INFO (8 — không trừ điểm)
- **R3-13** TC-PROMO-046: TC ghi 3 trường = editable, nhưng Source Quote verbatim ghi "hiển thị chỉ đọc". TC **đúng** vì C-PROMO-002 RESOLVED→editable (analyst note override quote); Notes đã ghi rõ. Flag chỉ để traceability awareness.
- **R3-13** TC-PROMO-030: "default chu kỳ 1–13" / "13 dòng (1–13 tháng)" — 13 là số dòng khởi tạo, giá trị tháng là 1–36 (C-PROMO-004). Đúng tinh thần nhưng dễ đọc nhầm là trần 13 tháng → nên reword.
- **R2-06** TC-PROMO-049: liên quan C-PROMO-006 (OPEN, non-blocking); TC đã viết, không blocked.
- **R2-07** Module: cả 5 P3 (021/022/023/040/045) đều có TC — không skip (positive).
- **R1-14** Module: cả 52 TC có Notes (§ references) — không thiếu.
- **R2-10** Coverage = 52/52 = 100%.
- **R3-03** TC-PROMO-021/045/049: Test Data tham chiếu "Dev seed / mock lỗi server / concurrent" = setup môi trường, không phải catalog data; Notes đã flag "EXECUTE cần mock". Chấp nhận.
- Module: **priority drift** — TC P1:22/P2:25/P3:5 nhưng summary CLAUDE.md/MEMORY §0/§3 còn ghi 23/21/8. MEMORY §9 đã document; cần sync số tóm tắt.

## Version-Specific Checks
| Check | Result |
|-------|--------|
| CARRIED TCs included | N/A (0 carried — module PROMO mới) |
| DEPRECATED TCs removed | N/A (0 deprecated) |
| Version Origin filled | ✓ (v1.3, cả 52 TC) |
| Lifecycle matches MASTER-MEMORY §3 | ✓ (NEW × 52) |
| Clarification resolutions reflected | ✓ C-PROMO-001/002/004/007 RESOLVED · C-005 out-of-scope · C-006 OPEN non-blocking |

## Score Breakdown
```
Score = 100 - (CRITICAL×5 + MAJOR×3 + MINOR×1)
      = 100 - (0×5 + 0×3 + 6×1) = 94
```
**Quality Gate G1: PASS** (94 ≥ 70). Verdict: **APPROVED**.

## Top Recommendations (prioritized)
1. **TC-PROMO-013 (R3-12):** bỏ "(hoặc chặn thao tác)", assert nút **giữ disable** — biến expected mơ hồ thành verifiable trên TC P1 business-rule.
2. **Chuẩn hóa nhãn nút bulk-edit (R4-01)** xuyên TC-011/012/013/050/051 → locator automation + tester rõ ràng.
3. **Reword TC-PROMO-030 (R3-13):** phân biệt "13 dòng khởi tạo" (row count) vs giá trị tháng 1–36 — tránh hiểu nhầm trần 13 tháng.
4. **Tách step gộp hành động (R3-06):** TC-PROMO-051 step 2 → 2 step; cân nhắc TC-009 step 1.
5. **Sync priority summary (housekeeping):** cập nhật CLAUDE.md + MEMORY §0/§3 về P1:22/P2:25/P3:5.

## Kết luận
Bộ TC standard-mode **sạch về cấu trúc, traceable 100%**. Mọi scenario cover 1-1; tất cả quyết định clarification (C-PROMO-001/002/004/007 RESOLVED, C-005 out-of-scope, C-006 OPEN) đều phản ánh đúng (gồm editable-override TC-046 và OR+DISTINCT dedup TC-029/052). Không có defect Critical/Major; 6 Minor là polish câu chữ/nhất quán. **APPROVED — đủ điều kiện consolidate vào TC-MASTER-v1.3.**
