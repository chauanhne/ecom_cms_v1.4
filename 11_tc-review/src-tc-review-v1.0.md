# SRC-TC Review — v1.0 — module COMMON — 2026-06-20

> Mode: **FULL (direct, no agent)** — TypeScript variant. Reviewer: main Claude (independent-agent not spawned per session policy).
> Scope: `10_source-code/src/tests/common.spec.ts` (27 tests) ↔ TC-MASTER-v1.0 sheet COMMON (27 TC).
> Checks: M1 Step Coverage · M2 Assertion Coverage · M3 Data Accuracy · M4 Traceability.
> **Direct-mode score cap: 85.**

## Score: **79 / 100** — APPROVED WITH FINDINGS

| Severity | Count |
|----------|------:|
| 🔴 Critical | 0 |
| 🟠 Major | 1 |
| 🟡 Minor | 7 |
| ℹ️ Info | 2 |

Pairing: 27/27 TC ↔ test() matched 1:1 (no orphan tests, no unimplemented TC). 22 active + 5 documented `test.skip`.

---

## M4 Traceability — ✅ PASS
- All 27 tests follow `'TC-COMMON-NNN: <title> / SC-COMMON-NNN'` → TC ID + SC ID present (M4-01/M4-02 PASS).
- Titles reflect scenario (M4-03 PASS). Mode = standard (not comprehensive) → no Technique tag expected (M4-04 N/A).

## M3 Data Accuracy — ✅ PASS (1 minor)
- Test data matches TC column K verbatim: `Nguyen Van A`, `0964633310`, `1964633310`, `096463331a`, `096463331`, `09646333100`, `Nguyen123`, `Nguyen@#`, `12A/3 Lê Lợi`, address `Tây Ninh > Xã Hiệp Hòa > Khu vực 3`, popup `Tây Ninh - Long An > Huyện Đức Hòa > Thị trấn Hiệp Hòa > Khu vực 3 → "Khu vực 3, Xã Hiệp Hòa, Tây Ninh"`. ✅
- No env vars in COMMON spec → M3-04 N/A.

## M1 Step Coverage — ✅ PASS (cosmetic minors)
- Each test has `// Step N:` comments mapped to TC steps. Some combine steps on one line (`Step 1+2`) — cosmetic.

## M2 Assertion Coverage — 1 Major + minors
Primary expected results are asserted for 21/22 active tests. Gaps below.

---

## Findings

### 🟠 MAJOR

**F1 [M2-01] TC-COMMON-020 — boundary Step 2+3 / Expected 2+3 NOT implemented (only commented)**
- File: `common.spec.ts:246-254`.
- TC-020 expects: (1) Ghi chú optional → submit OK ✅ asserted; **(2) 100 ký tự chấp nhận; (3) chặn ký tự thứ 101** — these are only a `// Note:` comment, no assertion. The test passes trivially without testing the boundary.
- Inconsistent with TC-004/019 which DO assert `getMaxLength` + 101-char cap.
- **Fix:** add a `getMaxLength` getter for the Ghi chú `<textarea>` + `pressSequentially(101)` cap check (mirror TC-019). E.g. extend `CheckoutPage` with `getNoteMaxLength()` / `typeNoteSequentially()`.

### 🟡 MINOR

**F2 [M2-01] TC-COMMON-001 & 006 — Expected "Hiện icon x ở cuối textbox" not asserted.**
- Valid-input cases assert value + no error but not the Clear (x) icon visibility. Add `expect(clearIcon).toBeVisible()`.

**F3 [M2-04] Required-field tests (002/007/010/012/016/018) — "border đỏ field" not asserted.**
- Error text asserted; the paired `aria-invalid`/border-đỏ state not checked. `isFieldInvalid()` already exists (used in 001/006) — reuse it in required-field tests for the full expected.

**F4 [M2-02] TC-COMMON-013 — Expected 1 "Gọi API chính sách" not verified.**
- Code asserts price-unchanged (Expected 2) but not the API call (Expected 1). Add `page.waitForResponse(/policy|chinh-sach/)` or mark `// MANUAL VERIFY` for the API trigger.

**F5 [M2-02] TC-COMMON-015 — Expected "hệ thống đẩy KHTN" (backend) not marked.**
- Backend side-effect (đẩy khách hàng tiềm năng) not assertable from UI; add `// MANUAL VERIFY REQUIRED` comment.

**F6 [M2-01] TC-COMMON-027 — Expected "địa chỉ bên ngoài KHÔNG thay đổi" not asserted.**
- Asserts popup closed only. Capture outer Tỉnh trigger text before/after and assert unchanged.

**F7 [M3-03] TC-COMMON-005 — uses phone field; TC examples Họ tên/Số nhà.**
- TC data = "Bất kỳ" so phone is valid, but TC pre-condition names Họ tên/Số nhà. Acceptable; optionally switch to Họ tên for closer match.

**F8 [M1-03] Step comments occasionally merge multiple TC steps on one line (e.g. "Step 1+2").**
- Cosmetic; split for 1:1 readability where practical.

### ℹ️ INFO

**I1** All 5 `test.skip` carry explicit reasons (TC-014/021/022/023/025) → good practice; reasons traced to vibe-report VR-001 (test-data/app-state gaps). No action needed for code; resolve upstream (test data / requirements).

**I2** Direct-mode review (independent agent not spawned) → score capped at 85; the implementation is also runtime-validated against staging (subset green), which is stronger evidence than static review alone.

---

## Verdict
**APPROVED WITH FINDINGS (79/100).** Contract fidelity is strong — steps, data, and traceability all correct; primary expected results asserted. Fix **F1 (Major)** to genuinely cover the TC-020 boundary, and optionally tighten the secondary-assertion minors (F2–F6). No Critical mismatches; no orphan/unimplemented TCs.

## Next
- `/implement-automation --update` to address F1 (+ F2–F6 if desired), then `/review-src-tc --recheck`.
- Proceed implementing remaining modules (UF/INET/AP/CAM) — apply the same secondary-assertion discipline (icon-x, border-đỏ, API-call verification) from the start.
