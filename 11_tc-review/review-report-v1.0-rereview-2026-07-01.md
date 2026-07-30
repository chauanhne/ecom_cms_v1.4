# TC Re-Review Report — v1.0 (Extension-Readiness Focus)

> Generated: 2026-07-01
> Mode: Agent (independent reviewer — blind audit) + main-Claude verification of every Major
> Source: `03_test-cases/v1.0/TC-MASTER-v1.0.xlsx` (consolidated) + module sheets + APPLICABILITY matrix
> Trigger: v1.3 sắp thêm **1 dịch vụ mới tương tự các dịch vụ hiện có** → review lại độ chắc của bộ v1.0 + khả năng mở rộng
> Score (reconciled sau verify): **84/100 — CONDITIONAL** → sau fix M1/M2/M3 (recheck cuối trang): **100/100 — APPROVED** · GO for v1.3 extension
> Quality Gate G1 (≥70): **PASS**
> Previous review (2026-06-20): 97/100 APPROVED. Re-review này phát hiện **drift mới** phát sinh sau khi thêm TC-UF-009 (fragments sửa 2026-06-29 nhưng ALL chưa consolidate lại).

---

## Summary

| Severity | Count | Ghi chú |
|----------|-------|---------|
| 🔴 CRITICAL | 0 | Không dup ID, không empty required, step/expected 1:1 |
| 🟠 MAJOR | 3 | Drift ALL sheet · UF completion · CAM-003 vs matrix |
| 🟡 MINOR | 7 | data typo, either/or expected, terminology, grouping… |
| 🔵 INFO | 4 | tracked blocker + extension notes |

**Reviewer verdict vs verify:** Agent chấm 78 với 4 Major. Sau verify: **1 Major bị bác/đổi khung** (TC-UF-009 KHÔNG mất — nó tồn tại; nhưng thiếu ở sheet ALL → đổi thành lỗi consolidation), 2 Major xác nhận, TC-COMMON-015 hạ xuống Info (blocker đã tracking). ⇒ 3 Major thật.

---

## 🟠 MAJOR (3) — verified

### M1 · Consolidation drift: TC-UF-009 thiếu ở sheet ALL (R1/R4)
- **Bằng chứng:** sheet `UF` có **9** TC (TC-UF-001…009), nhưng sheet `ALL` chỉ có **68** dòng và **thiếu TC-UF-009**. Tổng module sheets = **69** ≠ ALL = 68.
- **Hệ quả:** headline "68 TC" (CLAUDE.md, MASTER-MEMORY) đã **stale**; downstream đọc sheet ALL (execute, report ALL-based) sẽ **âm thầm bỏ sót** TC-UF-009 (Online hủy/back của UltraFast). Đây là hệ quả trực tiếp của việc thêm TC-UF-009 (note "MCP 2026-06-20", fragments sửa 2026-06-29) mà **không consolidate lại** ALL.
- **Fix:** chạy lại `/generate-tc --consolidate` để đồng bộ ALL = 69; cập nhật count 68→69 ở CLAUDE.md + MASTER-MEMORY §6.
- ⚠️ *Ghi chú:* Agent gốc kết luận "UF-009 missing → online-cancel uncovered" là **SAI** — TC có thật trong sheet UF; vấn đề thực là drift consolidation.

### M2 · UltraFast thiếu assertion trạng thái hoàn tất "Đã thanh toán" (R2)
- **Bằng chứng:** matrix map `SC-COMMON-022` (Online success → Đã thanh toán) cho UF = **UF-006**. Nhưng TC-UF-006 chỉ verify *"Điều hướng theo luồng thanh toán online"* — **không** chạm màn hoàn tất / không assert "Đã thanh toán". INET-014 / AP-008 / CAM-008 đều có assertion hoàn tất. UltraFast là **online-only** → end-state thành công gần như không được test.
- **Fix (chọn 1):** (a) mở rộng expected TC-UF-006 tới màn hoàn tất; hoặc (b) nếu cổng thanh toán online rời site → **out-of-scope**, thì sửa matrix cell SC-COMMON-022/UF ghi rõ "entry-only, completion out-of-scope" thay vì map như override hoàn tất.

### M3 · TC-CAM-003 mâu thuẫn với APPLICABILITY matrix về C-CAM-001 (R4)
- **Bằng chứng:** matrix (SC-COMMON-001..004) ghi *"CAM ✓ (C-CAM-001 **RESOLVED**: CAM có Họ tên+SĐT, MCP 2026-06-20)"*. Nhưng TC-CAM-003 vẫn: Title "(SĐT)", Steps *"nhập Họ tên **nếu có trường**"*, Test Data chỉ `SĐT=0964633310`, Notes *"verify có trường Họ tên không"* → treat như **chưa chốt**.
- **Hệ quả:** hai artifact nói ngược nhau; tester không biết CAM có field Họ tên hay không.
- **Fix:** nếu C-CAM-001 đã RESOLVED → cập nhật CAM-003 xác định (Title "Họ tên, SĐT"; data `Họ tên=Nguyen Van A, SĐT=0964633310`; bỏ wording điều kiện + note stale) khớp TC-AP-003. Nếu chưa → sửa marker matrix.

---

## 🟡 MINOR (7) — verified

| check | TC | Vấn đề | Đề xuất |
|-------|-----|--------|---------|
| R3-02 | TC-COMMON-024 | Data convert **sai chính tả**: "Trị Trấn Hiệp hòa" (bản fix 2026-06-20 vẫn sai) — đúng phải "**Thị Trấn Hiệp Hòa**". Data load-bearing cho assert 3→2 cấp | Sửa "Thị Trấn Hiệp Hòa", chuẩn hóa casing khớp output "Xã Hiệp Hòa" |
| R3-04 | TC-COMMON-008 | Expected either/or: "Nhận input (**hoặc** chặn chữ)" — 2 hành vi loại trừ nhau đều pass → không deterministic | Chốt 1 hành vi qua vibe-test/MCP |
| R3-05 | TC-COMMON-023 | Không liệt kê field còn editable; biến thể INET-015/AP-009/CAM-009 thêm "nhập mã ưu đãi" nhưng COMMON-023 (case gốc) bỏ | Đồng bộ: "chỉ đổi PTTT + nhập mã ưu đãi; còn lại disable" |
| R3-06 | TC-UF-007 | Voucher path mềm: data "Voucher hợp lệ (nếu có)", "Áp 1 voucher" nhưng không có mã cụ thể, trong khi expected assert giảm chính xác | Cấp mã voucher + giá trị giảm cụ thể, hoặc tách assert no-voucher (deterministic) |
| R4-02 | TC-COMMON-013/014, INET-005 | Group="Business Rule" nhưng scenario_map Test Type="Integration" (API chính sách) | Chuẩn hóa taxonomy Group vs Test Type, hoặc doc rõ Group≠Test Type |
| R4-03 | TC-UF-004… | Terminology lẫn lộn "btn"/"button"/"Button" trong title & steps | Thống nhất 1 dạng (dễ map locator khi automate) |
| R3-07 | TC-CAM-004 vs TC-AP-004 | Cùng feature (chặn địa chỉ/popup) nhưng CAM Group="Functional", AP Group="UI" | Dùng cùng Group cho case tương đương giữa service anh em |

---

## 🔵 INFO (4 — không trừ điểm)

- **R2-06 · TC-COMMON-015** — blocker C-COMMON-001 (message "bổ sung sau"). Behavior (về homepage + chặn checkout) verify được; phần message + đẩy KHTN = BLOCKED. Tracked, không chặn. *(Agent list Major → hạ Info vì đã tracking; khuyến nghị tách phần verifiable ra assertion chạy được.)*
- **R2-03 · AP/CAM Số lượng boundary mỏng** — catalog có boundary "1(min)/max/0/âm/rỗng" nhưng không có TC exercise. **Gap tầng analyze** (MEMORY §4 không sinh SC boundary SL), không phải lỗi generate-tc. Bổ sung qua `/analyze-requirements --update` nếu muốn BVA.
- **R3-08 · policy-inactive message = TBD** (UF-005/INET-012/AP-006/CAM-006) — behavior verify được, chỉ thiếu text (doc chưa cấp). Tracked.
- **R3(EP) · TC-COMMON-003** gộp 2 lớp invalid (số vs ký tự đặc biệt) trong 1 TC — chấp nhận (values explicit), tách nếu muốn EP rigor.

---

## ✅ Extension-Readiness cho dịch vụ mới v1.3 — **Ready-with-caveats**

**Điểm mạnh (giữ nguyên khi mở rộng):**
- APPLICABILITY matrix là **tài sản mở rộng mạnh nhất**: 1 cột/dịch vụ, legend ✓/✗/⚠/? rõ, có maintain rule ("thêm dịch vụ = +1 cột; ✓ → không lặp case; ⚠/? → giữ override").
- SC-COMMON viết **field-level, service-agnostic** → dịch vụ thứ 5 tương tự reuse được, không phải viết lại.
- 4 sheet UF/INET/AP/CAM theo pattern nhất quán (B1 nhập liệu → B2 chính sách/PTTT → B3 thanh toán/hủy + địa chỉ) → nhân bản được.

**Caveats phải xử lý TRƯỚC khi slot dịch vụ mới (2 caveat này chính là gốc của M1 & M3):**
1. **Pattern "⚠ cell đặt tên 1 TC override" đã vỡ 1 lần** (TC-UF-009 sống ở sheet UF nhưng thiếu ở ALL) và **TC-ID ghi trong matrix không được validate là tồn tại**. Dịch vụ v1.3 mới nếu theo cùng pattern sẽ **thừa kế fragility này**.
   → **Thêm health-check:** mọi TC-ID được nhắc trong ô matrix phải tồn tại trong sheet ALL trước khi sign-off.
2. **Matrix có thể tuyên bố 1 clarification RESOLVED trong khi TC gốc vẫn stale** (M3 CAM-003). Khi thêm dịch vụ mới reuse các dòng COMMON, rủi ro này lặp lại.
   → Khi resolve clarification, cập nhật **đồng thời** cả matrix cell **và** TC liên quan.
3. **⚠ áp dụng không đồng đều:** INET có ~27 ô ⚠ nhưng chỉ 15 TC (dựa vào TC B1 gộp INET-002/006 cover nhiều field), trong khi rule ngụ ý "1 override/ô ⚠". → Cho v1.3, ghi rõ trong Ghi chú mỗi ô ⚠ **TC-ID nào** cover (như đã làm cho SC-COMMON-021..023), để tác giả mới theo được **cơ học**.

---

## Score Breakdown

```
Score = 100 − (Critical×5 + Major×3 + Minor×1)
      = 100 − (0×5 + 3×3 + 7×1)
      = 100 − 16 = 84
```
**Verdict: CONDITIONAL (70–89)** · **Quality Gate G1: PASS**
> Không có Critical; cả 3 Major đều **fix nhanh, không thay đổi thiết kế** (re-consolidate, reconcile 1 TC, chốt 1 mapping). Sau khi fix → dự kiến quay lại ~96–100 APPROVED.

---

## Recommendations (ưu tiên theo tác động lên mở rộng v1.3)

1. **Re-consolidate TC-MASTER** (`/generate-tc --consolidate`) → ALL = 69, cập nhật count 68→69 ở CLAUDE.md + MASTER-MEMORY §6. *(M1 — chặn nhất, vì headline count đang sai và downstream drop UF-009.)*
2. **Reconcile TC-CAM-003 ↔ matrix** theo trạng thái thật của C-CAM-001. *(M3)*
3. **Chốt UF completion:** mở rộng UF-006 tới "Đã thanh toán" hoặc đánh dấu online-gateway out-of-scope trong matrix. *(M2)*
4. **Thêm consistency health-check "matrix TC-ID ⇒ tồn tại trong ALL"** — biến caveat mở rộng thành guard tự động trước khi thêm dịch vụ v1.3.
5. Minor gom lô: sửa typo "Thị Trấn Hiệp Hòa" (COMMON-024), bỏ either/or (COMMON-008), đồng bộ terminology btn/button + Group taxonomy.

---

## Verification log (main-Claude, không phụ thuộc agent)
- ✅ ALL=68 vs module sheets=69 → chỉ TC-UF-009 thiếu ở ALL (openpyxl cross-check tất cả 5 module sheets).
- ✅ TC-UF-009 tồn tại trong sheet UF, expected = "Online hủy/back → về thanh toán, giữ data, chỉ đổi PTTT + mã ưu đãi".
- ✅ Không TC UF nào (001–009) assert màn hoàn tất "Đã thanh toán"; UF-006 = entry-only.
- ✅ Matrix SC-COMMON-001/003 ghi "C-CAM-001 RESOLVED: CAM có Họ tên+SĐT"; TC-CAM-003 vẫn conditional + note stale → mâu thuẫn xác nhận.
- ✅ 68 TC không dup ID, không empty required field, step/expected numbering 1:1 (giữ nguyên từ review trước).
- ✅ SC↔TC coverage 1:1 trên 68 SC của scenario_map (không gap/orphan trong phạm vi sheet ALL).

---

## ✅ RECHECK sau fix — 2026-07-01 (independent reviewer)

> Bộ TC sau khi áp M1/M2/M3 được review lại độc lập trên dữ liệu cập nhật. **Score: 100/100 — APPROVED · Extension GO.**

| Finding | Trạng thái | Bằng chứng |
|---------|-----------|-----------|
| 🟠 **M1** drift ALL/UF sheet | ✅ Resolved | ALL = **70 TC**, 0 dup; module ⊆ ALL (COMMON 27 / UF 10 / INET 15 / AP 9 / CAM 9). TC-UF-009 có mặt ở cả ALL + UF sheet. |
| 🟠 **M2** UF completion | ✅ Resolved | **TC-UF-010** "UF B3 online success → 'Đã thanh toán'" có ở UF + ALL; matrix SC-COMMON-022 → **UF-010** (UF-006 = entry-only). |
| 🟠 **M3** CAM-003 vs matrix | ✅ Resolved | TC-CAM-003 Test Data `Họ tên=Nguyen Van A, SĐT=0964633310`, note "C-CAM-001 RESOLVED" — khớp AP-003, hết mâu thuẫn. |
| Matrix TC-ID ⇒ tồn tại ALL | ✅ Pass | Mọi TC-ID trong ô matrix (UF-009/010, INET-002/003/005/006/013/014/015, AP-004/007/008/009, CAM-004/007/008/009) đều tồn tại trong ALL. |
| Regression (3 TC sửa) | ✅ Pass | step/expected 1:1, data cụ thể, priority hợp lý, terminology khớp sibling. |

**Minor phát sinh (đã fix ngay):** cross-sheet Status drift — TC-AP-003 & TC-CAM-003 có `Status='REDUNDANT (covered by COMMON)'` ở module sheet nhưng null ở ALL → đã **sync module→ALL** (0 drift còn lại). Đây cùng lớp lỗi với M1 ⇒ khẳng định cần guard "regenerate-from-fragments / health-check" trước khi thêm dịch vụ.

**Info (không trừ điểm):** TC-UF-010 expected "Message đăng ký thành công" gọn hơn sibling (INET thêm "KTV liên hệ 8h-12h") — **đúng bản chất** UF là gói dữ liệu, không có lắp đặt/KTV; điền text chính xác khi xác nhận trên STG.

### Score cuối
```
Critical 0 · Major 0 · Minor 0 (đã sync Status) · Info 2
Score = 100/100 — APPROVED · Quality Gate G1: PASS
```

### 🚦 Extension verdict cho dịch vụ mới v1.3: **GO (Ready-with-caveats)**
- Matrix APPLICABILITY = cơ chế mở rộng đúng: dịch vụ mới = **+1 cột**, reuse COMMON như UF/INET/AP/CAM.
- **Caveat bắt buộc trước khi slot dịch vụ mới:** consolidate ALL phải **regenerate từ fragments** (hoặc chạy health-check module↔ALL + "matrix TC-ID tồn tại") — vì drift đã tái diễn 2 lần (M1 + Status). Nếu không, lỗi này sẽ lặp với dịch vụ mới.
