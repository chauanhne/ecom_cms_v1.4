# TC Review Report — module CO (Checkout Address Type) — v1.3

> Generated: 2026-07-02
> Mode: Agent (independent reviewer) · standard mode · delta (1 module)
> TC-MASTER: `03_test-cases/v1.3/TC-MASTER-v1.3.xlsx` sheet `CO` (19 TC)
> Scope: TC-CO-001..017 (17 NEW) + TC-COMMON-018/020 (2 MODIFIED)
> **Score: 97/100 — APPROVED · G1 PASS**

## Summary
| Severity | Count |
|----------|-------|
| 🔴 CRITICAL | 0 |
| 🟠 MAJOR | 0 |
| 🟡 MINOR | 3 |
| 🔵 INFO | 3 |

## Findings

### 🟡 MINOR
| # | Check | TC | Field | Issue | Suggestion |
|---|-------|-----|-------|-------|-----------|
| M1 | R3-06 | TC-CO-013, TC-CO-014 | Steps | Step 1 gộp nhiều action ("Hoàn tất block địa chỉ với chung cư có chính sách") — che mất các thao tác con | Tách setup thành bước rời (chọn chung cư / nhập Số tầng+Số phòng / quan sát giá) để tester lặp lại được xác định. Chấp nhận được với TC integration tập trung vào kết quả giá |
| M2 | R3-12 | TC-CO-013, TC-CO-014 | Expected | Assert "trả đúng giá theo cs" nhưng không có giá trị số cụ thể (giá phụ thuộc data seed QLCS) | Thêm placeholder giá vào Test Data (vd `cs KDDA giá = <seed>`), điền lúc vibe-test. Không phải defect bịa — do data env-dependent |
| M3 | R3-02 | TC-CO-016 | Expected | Expected phân nhánh "chấp nhận ký tự bất kỳ HOẶC chỉ nhận số (C-CO-003)" → chưa pass/fail được | Giữ blocked-pending-clarification; khi C-CO-003 chốt → pin về 1 expected. Phản ánh đúng ambiguity nguồn |

### 🔵 INFO
| # | Check | TC | Ghi chú |
|---|-------|-----|---------|
| I1 | R1-14 | TC-CO-002/003/005/006/009/010 (+…) | Notes trống — standard mode → Info, không trừ điểm |
| I2 | R3-13 | TC-CO-004, TC-CO-017 | Drift có chủ đích so với Source Quote: TC-CO-004 assert "(dự kiến 'Vui lòng chọn tên chung cư.')", TC-CO-017 assert dialog "Chưa hỗ trợ chính sách!" — cả 2 hedge "verify text thật" (message thật chưa lộ trong doc). Minh bạch, hợp lý |
| I3 | R2-06 | TC-CO-013/014/015/016/017 | Phụ thuộc OPEN clarification / env: TC-CO-013/014/017 cần QLCS env + Dev seed cs (C-CO-001 resolved nhưng env pending); TC-CO-016 chờ C-CO-003; TC-CO-015 chờ C-CO-006. Đều ghi rõ ở Notes, khớp analysis |

## Skeptical cross-checks PASSED (no finding)
- **R1-01/02** — 0 trùng ID; TC-CO-001..017 liên tục, không nhảy số. TC-COMMON-018/020 dùng namespace COMMON đúng (MODIFIED v1.0), không phải gap dải CO.
- **R1-03** — Steps/Expected khớp count mọi TC; nơi gộp bước dùng nhóm "1-2." nhất quán (TC-CO-004/05/06/07/16/17) — cố ý, không mismatch.
- **R1-04/05/07/08/10/11/13** — đủ SC/REQ/DOC (DOC-v1.3-04); title >10 chars; không rỗng Steps/Expected; Priority + Group + Lifecycle hợp lệ.
- **R2-03 negative** — TC-CO-004/05/06 (required) + TC-CO-017 (no-policy). PASS.
- **R2-04 boundary** — maxlength=10 phủ bởi BVA TC-CO-008/09/10 (10 hợp lệ/11 chặn); Ghi chú 100/101 (TC-COMMON-020). PASS.
- **R2-08 happy path** — TC-CO-001 (default UI), TC-CO-013/014 (billing hợp lệ), TC-CO-011 (dropdown chọn). PASS.
- **R4-02 priority** — P1 ở happy/critical (radio default, billing, no-policy, required); P2/P3 ở edge/optional. Không đảo. PASS.
- **R4-10 lifecycle** — khớp scenario map (17 NEW + 2 MODIFIED). PASS.
- **R4-07 DOC Source** — đồng nhất DOC-v1.3-04. PASS.
- **R3-04 data vs catalog** — test data khớp catalog (Số tầng "12", Số phòng "1203", "BCC 35 Hồ Học Lãm", boundary 10 ký tự, Ghi chú 100/101). PASS.

## Coverage Check
19/19 mapped — mọi SC-CO-001..017 + SC-COMMON-018/020 có đúng 1 TC (1-1 sạch, đúng standard mode). CARRIED v1.0 COMMON/INET/AP/CAM đúng phạm vi loại trừ khỏi module.

## Score Breakdown
Score = 100 − (Critical×5 + Major×3 + Minor×1) = 100 − (0 + 0 + 3) = **97**
Quality Gate G1 (≥70): **PASS** · Verdict: **APPROVED**

## Recommendations (non-blocking)
1. M1/M2 khi vibe-test TC-CO-013/014: tách bước setup + điền giá seed thật vào Test Data.
2. M3 TC-CO-016: chờ BA chốt C-CO-003 (kiểu nhập Số tầng/Số phòng) → pin expected.
3. Không có finding chặn — CO đủ điều kiện xuống vibe-test/execute (14 TC UI/validation chạy ngay trên STG; TC-CO-013/014/017 chờ env QLCS + data cs).
