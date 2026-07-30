# TC Review Report — v1.4 / module PHONGGIAODICH (Phòng giao dịch / Store Locator)

> Generated: 2026-07-30
> Mode: **Direct** (fallback — `review-agent/AGENT.md` không tồn tại trong skill install hiện tại, không gọi được independent reviewer agent qua Anthropic API)
> TC file: `03_test-cases/v1.4/fragments/TC-PHONGGIAODICH-v1.4.xlsx` (fragment độc lập — **CHƯA consolidate** vào `TC-MASTER-v1.4.xlsx`/`ISC_ecp_v1.4_TC_v1_R1.xlsx`, nên không có sheet RTM/Dashboard riêng cho module này — R2-16/R2-17 đánh N/A, xem bảng cuối)
> Generate mode: **comprehensive** (Tier B techniques B1/B2/B3/B6 áp dụng — xem `MEMORY.md §10` + sheet `Coverage Matrix`)
> Raw score: **96/100** — Score hiển thị: **85/100 — CONDITIONAL** (trần cứng fallback Direct mode, xem giải thích dưới bảng Score Breakdown)
> **✅ Update 2026-07-30 (2) — Fix theo yêu cầu user "fix 4 minor giúp t":** cả 4/4 MINOR đã fix (xem mục "Fix — 2026-07-30 (2)" cuối file). **Raw score mới: 100/100** (0 CRITICAL/0 MAJOR/0 MINOR còn treo) — **hiển thị vẫn 85/100 CONDITIONAL** (trần cứng Direct-mode fallback không đổi, không phản ánh 0 finding còn lại). Chưa consolidate/sync — user chủ động giữ nguyên ở fragments/ để generate thêm module khác trước.

> ⚠️ **Disclaimer (Direct mode):** Report này do chính Claude (cùng phiên đã generate TC) tự review, KHÔNG phải independent reviewer agent tách biệt qua API — rủi ro self-review bias cao hơn bình thường. Đã cố gắng review với tinh thần phản biện (tìm lỗi thật thay vì tự xác nhận), nhưng khuyến nghị user double-check các finding dưới đây, đặc biệt phần R3 (content quality, mang tính chủ quan nhiều hơn R1 structural).

## Summary (lúc review ban đầu — cả 4 MINOR đã fix, xem "Fix — 2026-07-30 (2)" cuối file)
| Severity | Count |
|----------|-------|
| 🔴 CRITICAL | 0 |
| 🟠 MAJOR | 0 |
| 🟡 MINOR | 4 → **0 sau fix** |
| 🔵 INFO | 2 (không cần fix, giữ nguyên) |

**0 Critical/Major ngay từ đầu — mọi vấn đề tìm được đều ở mức cosmetic/traceability, không ảnh hưởng khả năng thực thi TC. Sau fix: 0/0/0/2 — sạch hoàn toàn ngoại trừ 2 Info mang tính ghi nhận.**

## Findings

### 🟡 MINOR (✅ đã fix — xem "Fix — 2026-07-30 (2)" cuối file)

**M1 — ✅ FIXED — R-Remark-usage — `TC_09.2` — cột AP (Remark)**
- Issue: Remark chứa `"Expected sửa lại 2026-07-30 (bỏ icon giỏ hàng khỏi checklist theo xác nhận C-PHONGGIAODICH-9a)"` — đây là note biên tập (editorial note), KHÔNG thuộc 4 loại nội dung cho phép ở cột Remark theo `generate-tc/references/generate.md` (chỉ: (a) Technique tag, (b) Field/Column completeness tag, (c) "Cần bổ sung test data trong catalog", (d) "Carried từ v[X]").
- Suggestion: Xoá nội dung này khỏi Remark (chuyển thông tin "vì sao sửa" vào lịch sử `test_scenario_map.md`/`MEMORY.md` — đã có sẵn ở đó rồi, cột Remark của TC không cần lặp lại) hoặc để trống nếu TC này không phải derived-technique/completeness/carried/data-thiếu.

**M2 — ✅ FIXED — R3-formatting — `TC_09.2` — cột I (Expected Result)**
- Issue: Expected Result chứa cú pháp markdown `**Icon giỏ hàng KHÔNG xuất hiện**` — Excel không render markdown, cell sẽ hiển thị nguyên văn dấu `**` cho tester đọc, gây rối mắt/trông như lỗi gõ.
- Suggestion: Bỏ `**...**`, thay bằng cách nhấn mạnh khác nếu cần (VIẾT HOA, hoặc chỉ diễn đạt bình thường — nội dung "KHÔNG xuất hiện" đã đủ rõ không cần in đậm).

**M3 — ✅ FIXED — R1-17 (mode-aware, Technique tag) — `TC_09.31`/`TC_09.33` và `TC_09.32`/`TC_09.34` — cột AP**
- Issue: 2 cặp TC khác nhau (biên giờ MỞ cửa vs biên giờ ĐÓNG cửa) nhưng dùng CHUNG 1 technique tag: `TC_09.31` (biên mở -1 phút) và `TC_09.33` (biên đóng -1 phút) đều tag `Technique: BVA-1`; `TC_09.32` (đúng biên mở) và `TC_09.34` (đúng biên đóng) đều tag `Technique: BVA-đúng`. Test Title vẫn phân biệt rõ 2 case (không gây nhầm khi đọc TC), nhưng nếu filter/group theo Remark trong Coverage Matrix hoặc script downstream, 2 case khác nhau sẽ bị gộp nhầm chung 1 nhãn.
- Suggestion: Đổi tag cho duy nhất: `BVA-open-1`/`BVA-open`/`BVA-close-1`/`BVA-close`.

**M4 — ✅ FIXED — R3-01 (vague precondition, phụ thuộc data môi trường chưa xác nhận) — `TC_09.44`/`TC_09.45` — cột G**
- Issue: Precondition viết "Đã chọn Tỉnh/Thành + Phường/Xã mà thực tế không có cửa hàng nào trong khu vực đó (**nếu môi trường có data phù hợp; nếu không, mock 0 kết quả**)" — để ngỏ, không chỉ rõ tổ hợp Tỉnh/Thành+Phường/Xã cụ thể nào, và "mock 0 kết quả" chưa nói rõ cơ chế mock (chặn network response? seed data test?). Nguyên nhân gốc: `test_data_catalog.md` chưa xác nhận master data thật trên môi trường (ghi rõ ở mục "Ghi chú chung" của catalog) nên không thể ghi cứng 1 giá trị — nhưng cách diễn đạt hiện tại vẫn hơi mơ hồ cho tester thực thi.
- Suggestion: Khi có xác nhận master data thật (sau khi biết domain đúng dùng để test — C-PHONGGIAODICH-12 mới resolve qua chat, chưa verify domain `beta.fpt.vn` thật sự trên môi trường), cập nhật lại Precondition với 1 tổ hợp Tỉnh/Thành+Phường/Xã cụ thể biết chắc 0 kết quả, hoặc ghi rõ cách mock (vd "mock API `packages/get` trả về danh sách rỗng").

### 🔵 INFO

**I1 — Expected không assert cứng (chủ đích, không phải lỗi) — `TC_09.53`**
- Note: Expected Result bước 2 viết dạng "ghi nhận hành vi thật... (chưa có spec xác nhận behavior này — TC verify + document hành vi quan sát được, không assert cứng 1 chiều)" — đây là lựa chọn có chủ đích vì spec accordion mobile thật sự chưa xác nhận (khớp đúng pattern đã dùng cho `TC_09.51`/SC-026, tránh tự bịa expected khi tài liệu gốc im lặng). Không phải defect, nhưng lưu ý khi vibe-test/automation: TC này không có 1 pass/fail criteria đơn nhất cho bước 2, cần tester tự quyết định "Pass" dựa trên việc đã document đủ hay chưa — có thể gây khó khi tự động hoá sau này.

**I2 — `I3`/`C4` = `#NAME?` khi recalc — pre-existing, không phải lỗi mới**
- Note: 2 formula này reference sheet `Summary` (`=Summary!$C$8`, `=Summary!$C$10...`) — sheet `Summary` chỉ tồn tại sau khi consolidate vào TC-MASTER. Vì đây là fragment độc lập chưa consolidate, lỗi `#NAME?` là kỳ vọng đúng theo thiết kế (đã ghi nhận từ lần GENERATE đầu tiên của module này và nhiều module khác trong project — không phải regression mới).

## Version-Specific Checks
| Check | Result |
|-------|--------|
| Mọi SC active (29) có ≥1 TC | ✅ Y — verify chéo `MEMORY.md §4/§5`, không SC nào còn "chưa tạo TC" |
| DEPRECATED SC (4: 018/019/020/028) đã bị xoá khỏi sheet TC | ✅ Y — 0 TC còn sót cho 4 SC này, Block "Modal Địa chỉ hành chính cũ" đã xoá hẳn |
| CARRIED TCs included (Remark tag) | N/A — module 0% CARRIED (toàn bộ 29 SC là NEW) |
| RTM: mọi Req ID có row + đủ term COUNTIF | N/A — fragment chưa consolidate, không có sheet RTM riêng |
| RTM: row "Tổng" range SUM bao hết Req ID | N/A — cùng lý do trên |
| Dashboard: sheet TC có row tương ứng | N/A — cùng lý do trên |
| Cột A/AM/AN/AO vẫn là formula (không bị gõ đè) | ✅ Y — verify cả `data_only=False` (formula) lẫn LibreOffice headless recalc (`data_only=True`, `TC_09.1`..`TC_09.53` liên tục, 0 lỗi `#REF!`/`#VALUE!`) |
| Duplicate Testcase ID | ✅ 0 — 53/53 unique |
| Testcase ID gõ tay thay vì formula | ✅ 0 |
| Steps/Expected count mismatch (R1-04) | ✅ 0/53 |
| Req ID (B)/DOC Source (C) trống (R1-05) | ✅ 0/53 |
| Title không bắt đầu "Check " hoặc quá ngắn (R1-06) | ✅ 0/53 |
| Steps/Expected trống (R1-08/09) | ✅ 0/53 |
| Priority/Group/Origin/Review sai enum (R1-10/11/12/13) | ✅ 0/53 (Group đúng dùng `Functional`/`UI`, không có TC nào ghi nhầm `Database`) |
| Automated/Script inconsistent (R1-14) | ✅ 0/53 (toàn bộ `Automated=No`, `Script` trống — đúng vì chưa `/implement-automation`) |
| Round data (N-AL) không trống dù chưa execution (R1-15) | ✅ 0/53 — đã fix 2 lỗi script (`.cell(value=None)` no-op + `copy_worksheet` mất DataValidation) trước khi ra bản cuối, xem `MEMORY.md §10` |
| Coverage Matrix sheet tồn tại + đủ dữ liệu (R2-13, mode-aware) | ✅ Y — 29 SC × 8 technique, footer summary, Total col L sum = 53 khớp đúng tổng TC |
| Technique distribution không lệch >70% 1 technique (R2-14) | ✅ Y — B6 EG chiếm 12/33 lượt áp dụng (36%), không vượt ngưỡng |
| Field/Column completeness (R2-15) | ✅ Y — card cửa hàng (`TC_09.28`), info-card (`TC_09.40`/`.41`), USP 4 badge (`TC_09.55`), header desktop/mobile (`TC_09.1`/`.2`), footer desktop (`TC_09.51`) đều có TC riêng verify đủ |
| Source Quote drift (R3-13, Part 2 quoting) | ✅ Y — spot-check 8 TC ngẫu nhiên đối chiếu `test_scenario_map.md` Source Detail, khớp verbatim, không phát hiện drift |
| "Mặc định/default" claim verify pristine state (R3-14) | ✅ Y — 3 TC liên quan (`TC_09.4`/`.5`/`.6`) đều ghi rõ Precondition "chưa chọn bộ lọc nào"/"truy cập lần đầu (session mới)" — không TC nào suy default từ record có sẵn |

## Score Breakdown (lúc review ban đầu)
```
Raw score = 100 - (CRITICAL×5 + MAJOR×3 + MINOR×1) = 100 - (0 + 0 + 4) = 96
Direct-mode fallback cap = 85 (review-agent/AGENT.md không khả dụng — áp dụng theo edge case
  "Independent reviewer API fail" của SKILL.md, dù nguyên nhân ở đây là file agent thiếu sẵn
  từ đầu chứ không phải API lỗi giữa chừng — cùng effect nên áp dụng cùng rule)
Final score hiển thị = min(96, 85) = 85/100 — CONDITIONAL
```
Quality Gate G1 (≥70): **PASS** (cả raw 96 và final 85 đều vượt ngưỡng).

**Khuyến nghị (lúc review ban đầu):** Điểm thật (96/100) cho thấy chất lượng tốt — 4 Minor đều là cosmetic/traceability, không có Critical/Major, không blocking. Có thể fix nhanh cả 4 (M1-M4 đều sửa 1-2 cell) trước khi consolidate, hoặc để nguyên và fix sau — không bắt buộc trước `/generate-tc --sync`/`--consolidate`.

---

## Fix — 2026-07-30 (2)

> Theo yêu cầu user "fix 4 minor giúp t nhé, chỉ fix thôi chờ gen các chức năng khác rồi sync sau" — đã fix cả 4/4 MINOR trực tiếp trong `fragments/TC-PHONGGIAODICH-v1.4.xlsx`, KHÔNG consolidate/sync (giữ nguyên fragment độc lập theo đúng yêu cầu).

| # | TC | Cột | Trước | Sau |
|---|----|----|-------|-----|
| M1 | `TC_09.2` | AP (Remark) | `"Expected sửa lại 2026-07-30 (bỏ icon giỏ hàng khỏi checklist theo xác nhận C-PHONGGIAODICH-9a)"` | *(để trống — không thuộc 4 loại nội dung cho phép ở cột Remark)* |
| M2 | `TC_09.2` | I (Expected) | `...**Icon giỏ hàng KHÔNG xuất hiện**...` | `...Icon giỏ hàng KHÔNG xuất hiện...` (bỏ `**`) |
| M3 | `TC_09.31` | AP | `Technique: BVA-1 (...)` | `Technique: BVA-open-1 (boundary value analysis, biên giờ MỞ cửa -1 phút — B2)` |
| M3 | `TC_09.32` | AP | `Technique: BVA-đúng (...)` | `Technique: BVA-open (boundary value analysis, đúng biên giờ MỞ cửa — B2)` |
| M3 | `TC_09.33` | AP | `Technique: BVA-1 (...)` | `Technique: BVA-close-1 (boundary value analysis, biên giờ ĐÓNG cửa -1 phút — B2)` |
| M3 | `TC_09.34` | AP | `Technique: BVA-đúng (...)` | `Technique: BVA-close (boundary value analysis, đúng biên giờ ĐÓNG cửa — B2)` |
| M4 | `TC_09.44` | G (Precondition) | `"...không có cửa hàng nào... (nếu môi trường có data phù hợp; nếu không, mock 0 kết quả)"` | `"Áp dụng filter Tỉnh/Thành + Phường/Xã sao cho kết quả trả về 0 cửa hàng — nếu chưa xác định được tổ hợp thực tế nào cho 0 kết quả trên môi trường, chặn/mock response API danh sách cửa hàng (endpoint packages/get hoặc tương đương) trả về mảng rỗng"` |
| M4 | `TC_09.45` | G (Precondition) | `"...khu vực đó chỉ có đúng 1 cửa hàng"` | `"Áp dụng filter Tỉnh/Thành + Phường/Xã sao cho kết quả trả về đúng 1 cửa hàng — nếu chưa xác định được tổ hợp thực tế nào cho đúng 1 kết quả trên môi trường, chặn/mock response API danh sách cửa hàng (endpoint packages/get hoặc tương đương) trả về đúng 1 phần tử"` |

Verify LibreOffice headless recalc sau fix: `TC_09.1`..`TC_09.53` liên tục không gap, 0 lỗi công thức, 13 DataValidation vẫn đủ (8 gốc template + 5 vá row18), 2 sheet (`PHONGGIAODICH` + `Coverage Matrix`) không đổi.

**Score sau fix:**
```
Raw score = 100 - (0×5 + 0×3 + 0×1) = 100/100 (0 CRITICAL/0 MAJOR/0 MINOR còn treo)
Direct-mode fallback cap = 85 (không đổi — trần cứng do thiếu review-agent/AGENT.md,
  không liên quan tới chất lượng nội dung)
Final score hiển thị = min(100, 85) = 85/100 — CONDITIONAL (không đổi hiển thị,
  nhưng bản chất đã là 100/100 sạch)
```

**Chưa consolidate/sync** — theo yêu cầu user, giữ fragment độc lập chờ generate thêm module khác rồi sync 1 lần.
