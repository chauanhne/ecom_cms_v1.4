# TC Review Report — ISC Convert v1.3 (PROMO + VOU)

> Generated: 2026-06-29
> Mode: Agent (independent reviewer) · FULL · **review file ISC convert** (không phải pipeline TC-MASTER)
> File: `12_tc-convert/TC-MASTER-v1.3-ISC-template.xlsx` (92 TC: PROMO 52 + VOU 40)
> Format: ISC web/mobile template (12 cột A–L, TC ID formula, Expected gộp)
> **Score: 95/100 — APPROVED** · Quality Gate G1: **PASS** (≥70)

## Summary
| Severity | Count |
|----------|------:|
| 🔴 CRITICAL | 0 |
| 🟠 MAJOR | 0 |
| 🟡 MINOR | 5 |
| 🔵 INFO | 3 (không trừ điểm) |

`Score = 100 − (0×5 + 0×3 + 5×1) = 95`

## Coverage
| Module | TC | High | Medium | Low | SC covered |
|--------|----|------|--------|-----|-----------|
| PROMO | 52 | 20 | 22 | 10 | 52/52 (100%) |
| VOU | 40 | 20 | 15 | 4 | 40/40 (100%) |
| **Tổng** | **92** | 40 | 37 | 14 | **92/92 (100%)** |

- computed_id liên tục 1..52 / 1..40 — **không dup, không gap**.
- Traceability đầy đủ ở Remark (orig TC · SC · REQ · DOC) — R1-04 clean.
- Negative/Exception + Boundary (Tag 100/101, Nội dung 255/256 & 5/6 dòng, Chu kỳ 1/36/37, rich text 2000/2001) + Happy path — đủ cả 2 module.
- ISC-by-design (KHÔNG phải defect): Expected gộp (R1-03 N/A), Priority High/Med/Low, cột I/J/K trống.

## ✅ Verify bỏ baseline "Ghi nhận" (focus user)
15 TC VOU transformed (005/006/007/008/009/011/012/014/015/016/017/018/025/029/038) + TC-VOU-035 giữ nguyên:
- Steps đều bắt đầu bằng action thật (Đổi/Bấm/Chọn/Click/Mở), đánh số liên tục từ 1; baseline đã chuyển sạch lên Pre-condition.
- Expected không còn noise "Ghi nhận"/"Context thay đổi"; giữ đủ assertion + check biên.
- TC-VOU-035 ("Xác nhận GetListEvoucher đã gọi" — check network thật) giữ nguyên đúng ý.
- **Không TC nào bị gap step / dangling / mất assertion.**

## Findings

### 🔴 CRITICAL — 0 · 🟠 MAJOR — 0

### 🟡 MINOR (5)
| Check | TC | Field | Vấn đề | Đề xuất |
|-------|----|-------|--------|---------|
| R3-10 | TC-VOU-005/008(.3)/007(.13)/.14/.15/.20/.21 | Expected | Trộn thuật ngữ nội bộ (FE/CO/getlist) vào expected black-box — tester thủ công không quan sát được "CO remove V1" | Đưa kết quả **quan sát được** lên trước, đẩy cơ chế FE/CO/API vào ngoặc "(kỹ thuật: …)" |
| R4-01 | PROMO .24/.25/.26/.39/.40 | terminology | Nhãn nút bulk-edit drift giữa "Chỉnh sửa (chung)" / "Nút Chỉnh sửa" | Chốt 1 nhãn canonical "Chỉnh sửa (chung)" dùng verbatim |
| R3-12 | TC-VOU-023 | precond/expected | Empty-state "**Tất tiếc**, ngay lúc này chưa có ưu đãi." — nghi typo ("Thật tiếc") | Giữ verbatim cho test + **raise Designer/BA** xác nhận text Figma |
| R3-09 | TC-PROMO-032 | step | "SKU Dịch vụ billing/SA" — viết tắt không định nghĩa trong precond | Thêm gloss precond: "SKU Dịch vụ (loại billing/SA = có tính cước)" |
| R1-13 | TC-VOU-039/040 | Auto? | Auto? để trống trên 2 placeholder blocked — đúng convention nhưng cần xác nhận | Giữ trống + title `[BLOCKED]` (đã đúng) — chỉ note nhất quán |

### 🔵 INFO (3)
- **R3-13** TC-PROMO-046: Expected = editable trái Source Quote "chỉ đọc" → **đúng** vì C-PROMO-002 RESOLVED (quote URD sai, đã ghi rõ Remark). Không action.
- **R3-13** TC-VOU-018: Remark ghi nhận doc bug "result=1 ghi nhầm là lỗi → đúng là thành công (C-VOU-009)"; TC test result=1=success đúng. Không action.
- **R4-06** TC-VOU-023 (SC-023) vs TC-VOU-002 (SC-002): cùng tình huống "không voucher" nhưng góc khác (UI modal empty vs backend no-auto-apply) — phân biệt đúng, không phải dup.

## Score Breakdown
```
Score = 100 - (CRITICAL×5 + MAJOR×3 + MINOR×1) = 100 - 5 = 95
```
**Gate G1: PASS** · Verdict: **APPROVED**.

## Top Recommendations
1. **Làm mềm jargon trong Expected VOU** (.2/.3/.13/.14/.15/.20/.21): kết quả quan sát được lên trước, cơ chế FE/CO/API vào "(kỹ thuật: …)".
2. **Raise typo "Tất tiếc" → "Thật tiếc"** (TC-VOU-023) cho Designer/BA — nghi production text bug.
3. **Chốt nhãn canonical** nút "Chỉnh sửa (chung)" + gloss "billing/SA".
4. **Track C-VOU-003/006** để 2 placeholder TC-VOU-039/040 có expected thật trước execute (đang blocked by design).

## Lưu ý phạm vi
Đây là review **file ISC convert** (deliverable định dạng ISC). Review pipeline gốc (fragment): PROMO 100/100, VOU 94/100 — xem `review-report-PROMO-v1.3.md`, `review-report-VOU-v1.3.md`. File ISC độc lập, không nằm trong pipeline TC-MASTER.
