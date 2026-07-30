# Vibe Test Report — VR-008 — v1.3 — 2026-07-10

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/ (admin Product Hub — STG), account Test003@fpt.com
> Module: PROMO — theo yêu cầu user: "chạy lại full chức năng promo lần nữa + kết hợp free-test, ưu tiên case không có trong TC-MASTER, case bảo mật, case dựa vào kinh nghiệm"
> Scope: (1) Retest BUG-001 (XSS đã báo cáo VR-007, còn Open không?), (2) Light regression spot-check, (3) Free-test bảo mật + kinh nghiệm ngoài TC-MASTER

## Tóm tắt điều hành

BUG-001 (Stored XSS + hỏng record vĩnh viễn) **vẫn còn nguyên, chưa được fix**, và phạm vi ảnh hưởng thực tế đã **mở rộng từ 1 record lên ít nhất 4 record hỏng** trên STG. Quan trọng hơn: phiên free-test này phát hiện thêm **1 bug mới rất đáng lo ngại** — sửa một record chỉ để đổi Tag line (không đụng tới Gói tính cước/Chu kỳ) có thể khiến server **âm thầm xoá sạch toàn bộ dữ liệu cấu hình chu kỳ của record đó** mà không báo lỗi gì. Đây là rủi ro mất dữ liệu (data-loss), nghiêm trọng không kém XSS, và cần Dev xác nhận + fix khẩn cấp giống BUG-001.

Về mặt bảo mật, có tin tốt: session cookie là HttpOnly (giảm impact XSS), API list yêu cầu auth đúng ở tầng server (401 nếu thiếu credential), và ô search box kháng được payload SQLi/XSS-style. Nhưng cũng phát hiện thiếu toàn bộ security header cơ bản (X-Frame-Options/CSP/X-Content-Type-Options/HSTS) và một endpoint tin tưởng hoàn toàn tham số client gửi lên để quyết định business rule.

## Summary

| Hạng mục | Kết quả |
|----------|---------|
| Retest BUG-001 | 🔴 Vẫn Open — KHÔNG fix, phạm vi mở rộng 1→≥4 record |
| Free-test bảo mật | 5 kịch bản: 3 PASS (positive), 2 finding (Low/Medium) |
| Free-test kinh nghiệm | 2 kịch bản: 1 finding 🔴 mới nghiêm trọng (data-loss, PLAUSIBLE), 1 mục đã RETRACTED (whitespace — xem ghi chú sửa lỗi bên dưới) |
| Regression spot-check | 1 kịch bản (bulk-edit checkbox) — PASS, không regression |

> **⚠️ Correction (sau khi user phản biện):** Mục "EXP-01 whitespace bypass required-field" ban đầu ghi Tag line/Nội dung ưu đãi là "bắt buộc (*)" — **claim này SAI**. Đã kiểm tra lại `02_analyze-requirements/v1.3/MEMORY.md` (REQ-PROMO-021/022): 2 field này được xác nhận **optional** (cột "N", Analyst Note "Tùy chọn"). Lỗi do tự suy diễn dấu `*` từ nhóm field khác (Loại gói*/Gói bán*/Kênh bán*) mà không đối chiếu lại chính xác. **BUG-002 đã bị xoá/retract**, không phải bug thật. Xem index cập nhật: `05_bug-reports/bug-index.md`.

## 🔴🔴🔴 Finding #1 (đã biết, RETEST xác nhận vẫn Open + mở rộng phạm vi) — BUG-001: Stored XSS + hỏng record vĩnh viễn

Xem đầy đủ tại `05_bug-reports/BUG-001-xss-tagline-noi-dung-uu-dai-hong-record-vinh-vien.md` (chưa cập nhật — xem mục "Cần cập nhật BUG-001" bên dưới).

- `/edit/21` (record gốc VR-007) → vẫn y hệt: form trống, console 3 lỗi, Thời gian cập nhật không đổi.
- **MỚI**: `/edit/23`, `/edit/24`, `/edit/25` — 3 record khác cũng hỏng giống hệt (tạo giữa các phiên trước 2026-07-10, nghi ai đó đã thử lại payload trên gói "sạch" khác: "Gói F-Safe", "Access Point AC1200C test").
- `/edit/26` (record sạch) → 0 lỗi, xác nhận baseline OK, lỗi không phải universal.
- Đọc trực tiếp `window.__promotionContentEditModel` của record id=25 xác nhận thêm chi tiết: `DetailDescription`/`PaymentDescription` (2 khối rich-text "Mô tả ưu đãi"/"Mô tả thanh toán") **ĐÃ được escape đúng** (`&lt;script&gt;`), chỉ riêng `Cycles[].TagLine` và `Benefits` (Nội dung ưu đãi) là **KHÔNG escape** — giúp Dev khoanh vùng fix chính xác hơn.

**Khuyến nghị:** Đây là lỗi P1/Critical đã báo cáo từ 2026-07-10 sáng (VR-007), tính đến giờ (chiều cùng ngày) vẫn chưa fix và đã lan rộng thêm. Cần escalate ngay với Dev/PM.

## 🔴 Finding #2 (MỚI — cần Dev xác nhận + re-verify) — Sửa record → mất sạch dữ liệu Cycles

**Mức độ đề xuất: Critical/High (PLAUSIBLE — mới tái hiện 1 lần trong phiên này, chưa re-verify lần 2 do giới hạn thời gian).**

### Mô tả
Tạo mới 1 record sạch (`content 1.2` / kênh tongdaiwifi, id=31) đầy đủ Gói tính cước=Trả trước, Chu kỳ=1 tháng, Tag line, Nội dung ưu đãi. Sau đó mở lại màn Chỉnh sửa, **chỉ sửa duy nhất Tag line** (đổi sang text unicode/emoji sạch, không chứa ký tự đặc biệt liên quan BUG-001), **không đụng vào Gói tính cước/Chu kỳ**, bấm Lưu.

- Lưu báo "thành công" (redirect về danh sách, không lỗi, không cảnh báo).
- Nhưng mở lại Chỉnh sửa lần nữa để kiểm tra → `window.__promotionContentEditModel.Cycles` = **mảng RỖNG `[]`** — toàn bộ Gói tính cước, Chu kỳ, Tag line, Nội dung ưu đãi của record đã biến mất hoàn toàn.

### Nghi vấn nguyên nhân
Kết hợp với finding đã ghi nhận ở VR-005 ("form Tạo mới/Sửa chỉ hiện placeholder tĩnh 'Gói', SKU/Gói tính cước/Chu kỳ không hiện rõ giá trị cũ khi load Chỉnh sửa"): nhiều khả năng form Chỉnh sửa **không tự động re-populate** combobox Gói tính cước/Chu kỳ từ dữ liệu cũ khi mở trang. Khi user chỉ sửa 1 field (Tag line) rồi bấm Lưu mà không tự tay chọn lại Gói tính cước/Chu kỳ, payload gửi lên server có 2 field đó rỗng/null — và thay vì server reject (validation) hoặc giữ nguyên giá trị cũ, nó **ghi đè toàn bộ `Cycles` thành mảng rỗng**, xoá sạch dữ liệu mà không có bất kỳ cảnh báo/confirm nào cho người dùng.

### Tại sao đây là finding nghiêm trọng
- Đây là **silent data loss** — không có thông báo lỗi, người dùng tưởng đã lưu thành công.
- Có thể xảy ra bất kỳ lúc nào admin sửa 1 record hiện có nếu form không pre-fill đúng (rủi ro áp dụng cho MỌI record PROMO, không riêng gì record test).
- Rất khó phát hiện qua kiểm thử thông thường vì UI không báo lỗi — chỉ lộ ra khi mở lại xem data qua debug (`window.__promotionContentEditModel`) hoặc khách hàng thực tế thấy ưu đãi biến mất trên storefront.

### Cần làm tiếp
1. **Dev xác nhận gấp**: form Chỉnh sửa có thực sự không pre-fill Gói tính cước/Chu kỳ hay không, và server có nên reject/giữ nguyên khi `Cycles` payload rỗng thay vì overwrite.
2. **QC re-verify** trên ≥1 record khác để confirm đây không phải false positive do thao tác riêng của phiên test này (ví dụ: thứ tự click, timing async load).
3. Tạm thời: automation/manual test **không nên chỉ sửa 1 phần rồi Lưu** trên record PROMO hiện có cho tới khi có xác nhận — luôn re-select đầy đủ Gói tính cước/Chu kỳ trước khi Lưu để tránh mất data thật trên STG.
4. Bổ sung TC mới sau khi fix: "Sửa 1 record, chỉ đổi Tag line (không đụng Gói tính cước/Chu kỳ), Lưu → mở lại → toàn bộ Cycles vẫn giữ nguyên đầy đủ."

## Free-test bảo mật (chi tiết)

| # | Kịch bản | Kết quả |
|---|----------|---------|
| SEC-01 | HTTP response headers (fetch trang danh sách) | ⚠️ Thiếu `X-Frame-Options`/`Content-Security-Policy`/`X-Content-Type-Options`/`Strict-Transport-Security`/`Referrer-Policy` — rủi ro clickjacking + MIME-sniffing (Low/Medium cho admin tool nội bộ) |
| SEC-02 | `document.cookie` sau login | ✅ PASS (positive) — rỗng, session cookie HttpOnly → giảm nhẹ impact XSS của BUG-001 (không đánh cắp session qua `document.cookie`) |
| SEC-03 | Gọi API list trực tiếp với `credentials:'omit'` | ✅ PASS — trả `401 AUTH_401`, không rò rỉ data khi thiếu credential |
| SEC-04 | API `search-select-channel` — tự đổi param `allowUsedChannels=false→true` | ⚠️ Trả về CẢ kênh đã dùng (đáng lẽ phải ẩn theo BR-06) — server tin tưởng hoàn toàn param client cho endpoint GET này. Rủi ro độc lập thấp (chỉ là list gợi ý), nhưng là dấu hiệu thiếu re-validate server-side; chưa kiểm chứng được liệu server có chặn đúng ở bước Lưu thật hay không (giới hạn thời gian) |
| SEC-05 | Payload `' OR 1=1 -- <img src=x onerror=alert(1)>` vào search box "Lọc theo gói bán" | ✅ PASS — escape đúng, "Không tìm thấy kết quả", 0 console error |

## Free-test dựa kinh nghiệm (chi tiết)

| # | Kịch bản | Kết quả |
|---|----------|---------|
| EXP-01 | Tag line/Nội dung ưu đãi = whitespace-only ("   ") | ❌ **RETRACTED** — ban đầu báo "bypass required-field", nhưng 2 field này thực ra **optional** (REQ-PROMO-021/022, cột "N"/"Tùy chọn"). Lưu whitespace-only là hành vi bình thường của field optional, KHÔNG phải bug. Không có finding nào ở mục này. |
| EXP-02 | Unicode/emoji trong Tag line (`🎉 Ưu đãi 特別 テスト 😀👍`) | Trực tiếp dẫn tới phát hiện Finding #2 (mất Cycles) — không đánh giá riêng được unicode có gây lỗi hay không vì bị che lấp bởi bug data-loss |
| EXP-03 | Regression: bulk-edit checkbox 2 record cùng Gói bán | ✅ PASS — nút "Chỉnh sửa (chung)" enable đúng, không regression so với VR-006 |

## ⚠️ Finding #3 (phát hiện qua phản biện của user, KHÔNG phải do vibe-test tự tìm ra) — BUG-004: Bảng danh sách thiếu cột "Loại gói"

User review báo cáo và chỉ ra bảng danh sách PROMO thiếu cột "Loại gói". Đã verify lại trực tiếp qua `browser_snapshot`: header bảng hiện tại chỉ có `STT | Gói bán | SKU | Kênh bán | Thời gian cập nhật | Người cập nhật | Thời gian tạo | Người tạo`, không có "Loại gói" — trong khi `02_analyze-requirements/v1.3/MEMORY.md` (REQ-PROMO-010, Analyst Note) liệt kê "Loại gói" là 1 trong 8 cột kỳ vọng.

**Vì sao vibe-test không tự phát hiện:** SC-PROMO-022/023 (2 SC duy nhất sinh từ REQ-PROMO-010) chỉ test 2 hành vi hẹp (SKU hiện "—", định dạng datetime) — không có SC/TC nào test "đủ cột". Vibe-test đã `browser_snapshot` bảng này ≥5 lần qua VR-005→VR-008 (dữ liệu cột luôn có sẵn trong accessibility tree) nhưng chưa từng chủ động đối chiếu với danh sách cột kỳ vọng trong tài liệu phân tích — một dạng "case không có trong TC-MASTER" đáng lẽ free-test phải tự nghĩ ra.

**⚠️ Chưa chắc chắn là bug thật:** Source Quote gốc của REQ-PROMO-010 chỉ trích từ field STT 13 trở đi, "Loại gói" (nghi field STT 12) chỉ xuất hiện ở Analyst Note (diễn giải), không phải quote trực tiếp — có thể là lỗi phân tích trước đây (nhầm bộ lọc "Loại gói" phía trên bảng thành cột bảng) chứ không phải bug UI thật. **Cần BA/QC đối chiếu lại DOC-v1.3-01 gốc trước khi kết luận.** Đã log `BUG-004` (P3) với đầy đủ 2 khả năng.

## Ghi chú môi trường

- STG tiếp tục là môi trường DÙNG CHUNG: admin khác ("Phạm Chí Hiếu") đang active-edit song song trong lúc test; xuất hiện thêm nhiều gói bán mới không phải do phiên này tạo ("Bộ cảm biến CT-302", "goi ban 1.3 1", "Gói bán recheck bug", "goi ban recheck bug 2") — tên gợi ý có Dev/QA khác cũng đang retest liên quan BUG-001 song song, ngoài kiểm soát của phiên VR-008.
- Danh sách tăng từ 19 → 24 record trong phiên (thêm record id=31 do phiên này tạo cho free-test).
- Không có TC-MASTER nào bị đánh dấu FAIL mới trong phần regression spot-check (phạm vi hẹp, xem giới hạn bên dưới).

## Giới hạn của phiên này

Theo đúng chỉ đạo của user ("ưu tiên free-test... case bảo mật... case dựa kinh nghiệm"), phần lớn effort được dồn vào free-test thay vì chạy lại tuần tự toàn bộ 53/54 TC-MASTER PROMO (đã có evidence đầy đủ ở VR-005/006/007 cùng ngày, app không có thay đổi/deploy mới giữa các phiên). Do đó "full lại" trong báo cáo này nghĩa là: retest bug cũ + regression spot-check trọng điểm (không phải re-chạy từng bước tất cả 53 TC).

## Recommendation (ưu tiên)

1. 🔴🔴🔴 **Escalate ngay BUG-001** với Dev — đã báo cáo từ sáng, chưa fix, phạm vi đã lan rộng ≥4 record.
2. 🔴 **Escalate Finding #2 (mất Cycles khi Sửa)** — nghiêm trọng ngang BUG-001 vì là silent data-loss, ảnh hưởng MỌI record PROMO khi Sửa. Cần Dev xác nhận + QC re-verify gấp trước khi coi là confirmed, nhưng rủi ro đủ cao để cảnh báo ngay, không chờ re-verify xong mới báo.
3. Bổ sung TC mới vào TC-MASTER: (a) input validation ký tự HTML đặc biệt cho Tag line/Nội dung ưu đãi (đã đề xuất từ VR-007), (b) Sửa 1 phần record → verify toàn bộ Cycles không bị mất (Finding #2). (Đã bỏ đề xuất "whitespace-only required-field bypass" vì claim đó sai — field optional, không cần TC.)
4. Cân nhắc bổ sung security header (X-Frame-Options/CSP/X-Content-Type-Options/HSTS) cho toàn bộ admin Product Hub — không urgent nhưng nên có defense-in-depth.
5. Dọn dữ liệu test trên STG khi thuận tiện: record id=21/23/24/25 (hỏng, cần Dev sửa DB hoặc bổ sung tính năng Xoá), id=31 (test data-loss, có thể xoá).
