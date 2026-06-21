# TC Review Report — v1.0

> Generated: 2026-06-20
> Mode: Agent (independent reviewer — blind audit, không biết TC do AI/human tạo)
> Source: `03_test-cases/v1.0/fragments/` (5 fragments, 68 TC — chưa consolidate TC-MASTER)
> Generate mode: standard (1-1 scenario→TC) → mode-aware checks R1-15/R2-13/R2-14 N/A; R3-13 áp dụng (có Source Detail)
> **Score: 85/100 — CONDITIONAL** · Quality Gate G1 (≥70): **PASS**

## Summary
| Severity | Count |
|----------|-------|
| 🔴 CRITICAL | 0 |
| 🟠 MAJOR | 3 |
| 🟡 MINOR | 6 |
| 🔵 INFO | 5 |

## Findings

### 🔴 CRITICAL
Không có. Không dup TC ID, không steps/expected mismatch, không trường rỗng, không scenario NEW thiếu TC.

### 🟠 MAJOR (3)
| check | TC | field | Vấn đề | Đề xuất |
|-------|-----|-------|--------|---------|
| R3-02 | TC-INET-006 | Expected | "hiển thị lỗi trường thiếu" không nêu text/element, trong khi message required-field verbatim đã có sẵn (REQ-COMMON-001..006) | Chỉ định trường để trống + dán message verbatim ("Vui lòng nhập họ tên." …) + border đỏ |
| R3-01/R3-02 | TC-INET-012 | Steps+Expected | Step "Để trống trường bắt buộc" (không chỉ trường nào) + Expected "Chặn/Báo lỗi chính sách" không có text cụ thể | Cụ thể hóa trường trống + message verbatim; mô tả element/thông báo policy quan sát được |
| R3-01/R3-02 | TC-AP-006, TC-CAM-006 | Steps+Expected | Cùng pattern: trường bắt buộc không nêu rõ; cách set policy inactive không rõ; expected thiếu text kiểm chứng (gộp 1 finding) | Cụ thể hóa trường + message; mô tả điều kiện policy inactive (data) + nội dung báo lỗi |

> Reviewer note: 3 nhánh (required/policy/valid) gói trong 1 TC là thiết kế 1-1 hợp lý theo nguồn (REQ-*-004 gộp 3 guard trong 1 ô doc) → KHÔNG tính R3-06. Vấn đề thực là độ cụ thể của Expected.

### 🟡 MINOR (6)
| check | TC | Vấn đề | Đề xuất |
|-------|-----|--------|---------|
| R3-12 | TC-UF-005 | "báo lỗi" policy inactive thiếu text (doc cũng chưa có) | Ghi chú "(nội dung lỗi policy: TBD — doc chưa có)" |
| R3-12 | TC-INET-008/009 | "chỉ phí lắp đặt" / "phí dv + lắp đặt" thiếu giá trị số (do giá QLCS động) | Acceptable; thêm ví dụ giá mẫu khi vibe-test xác nhận |
| R3-04 | TC-AP-008, TC-CAM-008, TC-INET-014 | Data ghi "Thẻ ATM test" mơ hồ, không dùng số thẻ verbatim catalog | Dùng `9704 0000 0000 0018` + OTP `otp` từ catalog cho mọi TC online success |
| R4-01 | TC-AP-003 vs TC-CAM-003 | Trường cá nhân không nhất quán (AP: Họ tên+SĐT; CAM: chỉ SĐT) — chờ C-CAM-001 | Sau khi C-CAM-001 resolve, đồng bộ trường Họ tên cho CAM nếu có |
| R3-09 | TC-COMMON-024 | Data convert viết tắt "TT Hiệp Hòa" thay vì verbatim "Trị Trấn Hiệp hòa" | Dùng đúng chuỗi mẫu trong test_data_catalog để khớp khi đối chiếu |
| R3-12 | TC-COMMON-022 đồng bộ | (liên quan R3-04) chuẩn hóa số thẻ test giữa các TC online | Đồng bộ test data thẻ |

### 🔵 INFO (5 — không trừ điểm)
- **R2-06** TC-COMMON-015: Blocked đúng (C-COMMON-001 message "(bổ sung sau)"); TC tách phần message = BLOCKED, vẫn verify hành vi về homepage. `status` trống phù hợp.
- **R2-07** 4 TC P3 (COMMON-005/020/027, UF-008) đầy đủ, không skip.
- **R1-14** Notes rỗng toàn bộ → standard mode = Info, không trừ điểm.
- **R3-13** TC-AP-001 / TC-COMMON-015 derivable từ Source Quote, không drift (C-AP-001 thành phần giá còn OPEN — đã ghi note).
- **R1-12/13** vorigin=v1.0 + life=NEW đầy đủ, khớp MEMORY §4; status trống hợp lệ (chưa execute).

## Coverage
| Module | SC | TC | % | Happy | Negative | Boundary |
|--------|---:|---:|--:|:-----:|:--------:|:--------:|
| COMMON | 27 | 27 | 100% | ✓ | ✓ | ✓ (100/10/50/100) |
| UF | 8 | 8 | 100% | ✓ | ✓ | — (no range, OK) |
| INET | 15 | 15 | 100% | ✓ | ✓ | — |
| AP | 9 | 9 | 100% | ✓ | ✓ | ⚠ SL boundary (gap tầng analyze) |
| CAM | 9 | 9 | 100% | ✓ | ✓ | ⚠ SL boundary (gap tầng analyze) |
| **Tổng** | **68** | **68** | **100%** | | | |

- **Scenario chưa cover:** Không có (kể cả SC-COMMON-015 Blocked đều có TC).
- **Boundary Số lượng AP/CAM:** catalog có boundary "1 (min)/max theo policy" nhưng MEMORY §4 không sinh SC boundary SL → gap ở tầng analyze (KHÔNG phải lỗi generate-tc). Khuyến nghị bổ sung qua `/analyze-requirements --update` nếu muốn BVA cho Số lượng.

## Version-Specific Checks
| Check | Result |
|-------|--------|
| CARRIED TCs included | N/A (v1.0 first version) |
| DEPRECATED TCs removed | N/A |
| Version Origin filled | Y (v1.0 toàn bộ) |
| Lifecycle matches MASTER-MEMORY | Y (toàn bộ NEW) |

## Score Breakdown
```
Score = 100 − (Critical×5 + Major×3 + Minor×1)
      = 100 − (0×5 + 3×3 + 6×1)
      = 100 − 15 = 85
```
**Verdict: CONDITIONAL (70–89)** · **Quality Gate G1: PASS**

## Recheck — 2026-06-20 (sau khi sửa)

> Author đã áp fixes vào fragments; independent reviewer re-check trên data cập nhật.

| Finding | Previous | Now | Status |
|---------|----------|-----|--------|
| 🟠 R3-02 TC-INET-006 | exp "hiển thị lỗi trường thiếu" mơ hồ | step nêu rõ "Để trống field Số điện thoại"; exp "'Vui lòng nhập số điện thoại.' + border đỏ" | ✅ Fixed |
| 🟠 R3-01/02 TC-INET-012 | trường trống không rõ + "Chặn/Báo lỗi" | trường cụ thể + message verbatim; policy text TBD note | ✅ Fixed |
| 🟠 R3-01/02 TC-AP-006 | cùng pattern vague | trường cụ thể + 'Vui lòng nhập số điện thoại.' + border đỏ | ✅ Fixed |
| 🟠 R3-01/02 TC-CAM-006 | cùng pattern vague | trường cụ thể + message verbatim | ✅ Fixed |
| 🟡 R3-04 TC-AP-008/CAM-008/INET-014 | "Thẻ ATM test" mơ hồ | "Thẻ ATM 9704 0000 0000 0018, OTP=otp" (verbatim catalog) | ✅ Fixed |
| 🟡 R3-09 TC-COMMON-024 | "TT Hiệp Hòa" viết tắt | "Trị Trấn Hiệp hòa" verbatim | ✅ Fixed |
| 🟡 R3-12 TC-UF-005 | policy inactive thiếu text | note "Message policy inactive: TBD (doc chưa cung cấp text)" | ✅ Fixed |
| 🟡 R4-01 TC-CAM-003 (Họ tên) | inconsistency | phụ thuộc C-CAM-001 (chờ BA) — không phải TC defect | 🔁 Reclassified → Info |
| 🔵 New issues introduced | — | Không có; step/expected count vẫn 1:1 ở mọi TC sửa | ✅ |

**Score: 85 → 97/100** · Major 3→0 · Minor 6→0 · Info 5→6 (đều BA-dependent / data-động QLCS)
> Theo công thức chuẩn (Info không trừ điểm) → 0C/0Major/0Minor = 100; reviewer giữ 97 để 6 Info BA-dependency còn hiển thị (bảo thủ).

**Verdict: APPROVED** · **Quality Gate G1: PASS** · ✅ **APPROVE for consolidation**

> Dependency theo dõi tiếp (ngoài phạm vi TC, không chặn consolidate): C-COMMON-001 (message SC-COMMON-015 "bổ sung sau" — BLOCKER), C-CAM-001 (Camera có trường Họ tên?), policy-inactive text TBD.

## Top 3 Recommendations
1. **Cụ thể hóa Expected cho TC validate btn Thanh toán/Tiếp tục** (TC-INET-006, TC-INET-012, TC-AP-006, TC-CAM-006) — 3/3 Major cùng nguyên nhân: dùng message required-field verbatim đã có sẵn thay vì "Chặn/Báo lỗi" chung chung → sửa nhanh, vớt 9 điểm Major.
2. **Đồng bộ test data luồng online success với catalog** (số thẻ `9704 0000 0000 0018` + OTP `otp`) cho TC-AP-008/CAM-008/INET-014.
3. **Chốt clarification OPEN trước execute:** C-CAM-001 (Camera có Họ tên?), C-AP-001 (thành phần số tiền AP); SC-COMMON-015 giữ Blocked tới khi C-COMMON-001 cấp message.
