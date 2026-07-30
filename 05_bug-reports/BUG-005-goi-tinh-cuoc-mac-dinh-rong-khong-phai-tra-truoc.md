---
bug_id: BUG-005
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P3
severity: Minor
components: [PROMO, admin Product Hub]
affects_versions: [v1.3]
labels: [sc-promo-032, tc-promo-032, c-promo-011, c-promo-016, run-vr-008, run-vr-014, false-pass, contradictory-clarifications]
environment: "http://ecp-stag.fpt.net/ (admin Product Hub — STG)"
status: Closed (Not a Bug — By Design, BA chốt 2026-07-17)
attachments: [08_test-runs/vibe/VR-008-2026-07-10/screenshots/06_goitinhcuoc_default_blank_not_tratruoc.png]
last_synced:
---

# BUG-005 — "Gói tính cước" mặc định thực tế là RỖNG, không phải "Trả trước" như SC/TC-PROMO-032 khẳng định (PASS trước đó SAI)

| Field | Value |
|-------|-------|
| Bug ID | BUG-005 |
| Version | v1.3 |
| Severity / Priority | Minor / P3 — nhưng kèm theo **1 verdict PASS trước đó bị sai (data quality issue nghiêm trọng hơn con số P3 thể hiện)** |
| Module | PROMO (Quản lý nội dung ưu đãi gói bán — admin Product Hub) |
| Status | **Closed (Not a Bug — By Design)** — BA chốt 2026-07-17: mặc định RỖNG là đúng |
| Traceability | SC-PROMO-032 / TC-PROMO-032 ← REQ-PROMO-018 ← **C-PROMO-011 (optional/blank) MÂU THUẪN C-PROMO-016 (default luôn Trả trước)** — cả 2 resolved cùng ngày 2026-07-07, chưa từng đối chiếu chéo |
| Environment | http://ecp-stag.fpt.net/ (STG), account Test003@fpt.com |
| Phát hiện qua | User trực tiếp chỉ ra khi review VR-008 — vibe-test đã PASS sai TC này ở VR-007 |

## Tóm tắt (Summary)
Combobox **"Gói tính cước"** trên dòng mặc định (Sản phẩm = "Gói") của màn Tạo mới, khi vừa mở (chưa click/chọn gì), có giá trị thực tế = **rỗng** (`value: ""`, `selectedIndex: 0`), KHÔNG tự động pre-select "Trả trước" như SC-PROMO-032/TC-PROMO-032 khẳng định trong Expected Result ("Enable (Trả trước/Trả sau, mặc định Trả trước) với SKU Dịch vụ"). SC-PROMO-032 đã bị đánh dấu **✅ PASS** trong `02_analyze-requirements/v1.3/MEMORY.md` (2026-07-10) dựa trên bằng chứng KHÔNG đủ để verify đúng claim này.

## Các bước tái hiện (Steps to Reproduce)
1. Đăng nhập `http://ecp-stag.fpt.net/` → Quản lý nội dung > Ưu đãi gói bán → + Tạo mới.
2. Chọn Loại gói = AP, Gói bán = 1 gói bất kỳ chưa từng tạo content (vd "Access Point AX1800AZ").
3. **KHÔNG click vào combobox "Gói tính cước"**, mở DevTools Console, chạy:
   ```js
   document.querySelectorAll('table select')[0]  // Gói tính cước select
   ```
   → kiểm tra `.value`, `.selectedIndex`, `.options[0].text`.

## Kết quả mong đợi (Expected Result, theo SC-PROMO-032 hiện có trong TC-MASTER)
Combobox tự động hiển thị "Trả trước" đã được chọn sẵn (pre-selected) khi vừa load, không cần user thao tác.

## Kết quả thực tế (Actual Result)
```js
{ value: "", selectedIndex: 0, selectedText: "", optionCount: 3 }
```
Combobox hoàn toàn rỗng — user PHẢI tự click và chọn "Trả trước" (hoặc "Trả sau") thì giá trị mới được set. Đây là hành vi nhất quán với **C-PROMO-011** ("Gói tính cước optional, để trống hợp lệ" — REQ-PROMO-034/SC-PROMO-056), KHÔNG khớp với claim của **C-PROMO-016** ("mặc định LUÔN LUÔN Trả trước").

## ⚠️ Vì sao đây KHÔNG chỉ là 1 bug UI đơn thuần — mà là mâu thuẫn nội bộ giữa 2 clarification
Trong `02_analyze-requirements/v1.3/MEMORY.md`, mục §6 Clarifications:
- **C-PROMO-011** (resolved 2026-07-07): *"rule mới không bắt buộc nhé"* — Gói tính cước + Chu kỳ = **optional**, để trống hợp lệ → mở khóa SC-PROMO-056.
- **C-PROMO-016** (resolved 2026-07-07, "cập nhật 3" — MUỘN HƠN trong cùng ngày): *"Gói tính cước mặc định luôn là trả trước"* → dùng để giữ nguyên expected của SC-PROMO-032 ("mặc định Trả trước").

**Hai câu trả lời này của QC, trong cùng 1 ngày, mâu thuẫn trực tiếp cho CÙNG 1 field trên CÙNG 1 dòng mặc định** — không thể vừa "để trống hợp lệ, mặc định rỗng" vừa "mặc định luôn luôn Trả trước". Khi ghi vào MEMORY, 2 clarification này chưa từng được đối chiếu chéo với nhau. Thực tế UI hiện tại triển khai theo C-PROMO-011 (rỗng), khiến SC-PROMO-032 (dựa theo C-PROMO-016) sai so với thực tế.

## Vì sao vibe-test đã PASS sai SC-PROMO-032 (VR-007)
Trích `08_test-runs/vibe/VR-007-2026-07-10/vibe-log.md`:
```
| 2 | evaluate check <select> disabled state | Gói tính cước combobox disabled: false |
| 3 | Click Gói tính cước | Dropdown mở với "Trả trước"/"Trả sau" — KHÔNG disabled |
| 5 | Check record thật /edit/20 | Gói tính cước="Trả trước", Chu kỳ có data — xác nhận field CÓ áp dụng thật |
```
Tester đã verify: (a) field enable + có option "Trả trước" để chọn, và (b) 1 record ĐÃ LƯU trước đó có giá trị "Trả trước" (vì người tạo record đó đã chủ động chọn, không phải vì đó là default). **Không có bước nào verify pristine/initial state của combobox MỚI MỞ, CHƯA từng chọn** — đây chính là claim thật sự của SC-PROMO-032 ("mặc định Trả trước"). Kết quả: PASS verdict dựa trên bằng chứng không khớp với claim cần kiểm tra.

Ở VR-008, tester (AI) cũng đã tự tay click-chọn "Trả trước" trên đúng combobox rỗng này nhiều lần (để setup data cho test XSS/whitespace/data-loss) nhưng không đối chiếu quan sát đó với verdict PASS đã có sẵn — vì mục tiêu phiên đó không phải re-audit SC-PROMO-032.

## ⚠️ Retest VR-014 (2026-07-15) — STILL OPEN, không nằm trong phạm vi fix đêm qua

Trong đợt retest BUG-001/003/004 (fix đêm 2026-07-14→15), tiện thể kiểm tra lại: mở `/create` (form sạch, chưa tương tác) → `browser_evaluate` đọc toàn bộ `<select>` trên trang → `select.form-select.js-charge-type` (Gói tính cước) vẫn `value=""`, `selectedText=""`. **Không có thay đổi** so với VR-008 — bug này chưa được đụng tới trong đợt fix vừa rồi (khác BUG-001/003/004 đã Fixed). Vẫn cần BA/QC chốt lại C-PROMO-011 vs C-PROMO-016 trước khi Dev có hướng fix rõ ràng.

## ✅ Resolution — BA chốt 2026-07-17
BA xác nhận: **mặc định RỖNG là hành vi ĐÚNG theo thiết kế.** C-PROMO-011 (optional/để trống hợp lệ) thắng — C-PROMO-016 ("mặc định luôn luôn Trả trước", resolved muộn hơn cùng ngày 2026-07-07) bị **coi là câu trả lời sai/không chính xác**, không phản ánh đúng ý định nghiệp vụ.

**Hệ quả cần đồng bộ (follow-up, không phải bug):**
1. `02_analyze-requirements/v1.3/MEMORY.md` §6 — đánh dấu **C-PROMO-016 RE-RESOLVED/SUPERSEDED bởi C-PROMO-011** (2026-07-17), không xóa lịch sử nhưng ghi rõ quyết định cuối.
2. **SC-PROMO-032/TC-PROMO-032** — sửa Expected Result: bỏ "mặc định Trả trước", đổi thành "mặc định RỖNG, user phải tự chọn Trả trước/Trả sau" (khớp REQ-PROMO-034/C-PROMO-011). Cần chạy `/generate-tc --version v1.3 --module PROMO` để sync Excel.
3. Vibe Status của SC-PROMO-032 trong MEMORY: giữ nguyên hoặc đổi thành ✅ PASS theo expected MỚI (không cần re-test lại UI — hành vi thực tế không đổi, chỉ đổi kỳ vọng).
4. Bài học giữ nguyên cho các SC/TC khác: **"check record đã lưu" không phải bằng chứng hợp lệ cho "default/init behavior"** — cần verify pristine state trực tiếp.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-008-2026-07-10/screenshots/06_goitinhcuoc_default_blank_not_tratruoc.png`

## Ghi chú (Notes)
- ~~Đề xuất: (1) BA/QC đối chiếu lại C-PROMO-011 vs C-PROMO-016...~~ **Đã chốt 2026-07-17, xem mục Resolution ở trên.**
