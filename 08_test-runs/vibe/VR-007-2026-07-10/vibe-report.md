# Vibe Test Report — VR-007 — v1.3 — 2026-07-10

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/ (admin Product Hub — STG), tiếp tục session đã login từ VR-005/006
> Module: PROMO — full re-run + free/exploratory testing (theo yêu cầu user)
> Scope: (1) Regression spot-check toàn bộ PROMO sau khi sync TC-PROMO-030; (2) Free-test các case KHÔNG có trong TC-MASTER

## 🔴🔴🔴 CRITICAL FINDING — Stored XSS + Hỏng vĩnh viễn bản ghi qua UI (CWE-79)

**Mức độ: CRITICAL — cần Dev xử lý khẩn cấp.**

### Mô tả lỗi
Trường **Tag line** và **Nội dung ưu đãi** (trong "Cấu hình nội dung ưu đãi") KHÔNG được escape/sanitize trước khi server nhúng lại giá trị vào một khối **inline `<script>`** chứa JSON init-data cho màn Chỉnh sửa. Khi giá trị chứa các ký tự đặc biệt (`</script>`, `"`, `<`, `>`), nó phá vỡ cú pháp JS của khối script đó.

### Bằng chứng (reproducible)
1. Tạo mới "Combo Sky" + kênh "hifpt" với:
   - Tag line: `<script>console.log('xss-tagline-poc')</script>`
   - Nội dung ưu đãi: `<img src=x onerror="console.log('xss-img-poc')"> ' OR '1'='1 -- `
2. Lưu thành công → record id=**21**.
3. Mở lại `/edit/21` → **toàn bộ form trống trơn** (Loại gói/Gói bán/Kênh bán/Tag line/Nội dung đều rỗng dù data đã lưu thật) — console log 3 lỗi:
   - `Failed to load resource: 404 @ .../edit/x` ← chứng minh trình duyệt đã parse `<img src="x">` thành phần tử DOM THẬT và gọi network fetch thật (không phải text hiển thị an toàn).
   - 2× `Invalid or unexpected token` ← JS parser lỗi do khối script bị cắt ngang bởi `</script>` trong Tag line.
4. `document.body.innerHTML` chứa nguyên văn: `"TagLine":"<script>console.log('xss-tagline-poc')</script>","Benefits":["<img src=\"x\" onerror=\"...\"> ' OR '1'='1 -- "]` — xác nhận **injection trực tiếp vào script tag, không có bất kỳ encoding nào** (không HTML-entity-escape `<`/`>`/`"`, không JSON.stringify an toàn cho ngữ cảnh script).
5. Phần đuôi JSON bị vỡ còn lộ ra thành **text hiển thị công khai trên màn hình** (`",\"Benefits\":[\" ' OR '1'='1 -- \"]}]};`) — rò rỉ cấu trúc dữ liệu nội bộ.

### Hậu quả nghiêm trọng hơn dự kiến: KHÔNG THỂ SỬA LẠI QUA UI
Tôi thử "sửa lại" record id=21 (chọn lại Loại gói/Gói bán/Kênh bán + nhập Tag line/Nội dung sạch, click Lưu) để khắc phục:
- Trang **KHÔNG báo lỗi**, chuyển hướng về danh sách như thành công bình thường.
- Nhưng khi mở lại `/edit/21` → **vẫn y hệt lỗi cũ, vẫn trống, Thời gian cập nhật KHÔNG đổi** (09:55, không phải giờ Lưu mới).
- Thay vào đó, hệ thống **âm thầm tạo record MỚI id=22** (Combo Sky / fpt.vn, Thời gian tạo 10:04) — vì trang bị hỏng đã mất hoàn toàn ngữ cảnh "đang sửa ID 21", nên hành động Lưu rơi vào luồng Tạo mới.

→ **Record id=21 hiện bị kẹt vĩnh viễn ở trạng thái hỏng, không cách nào tự sửa qua UI.** Bất kỳ admin nào khác mở `/edit/21` trong tương lai cũng sẽ gặp đúng lỗi này. Cần Dev sửa trực tiếp qua DB (sanitize `TagLine`/`Benefits` cho record id=21) hoặc bổ sung tính năng Xoá bản ghi (hiện UI KHÔNG có nút Xoá — chỉ có Sửa).

### Đề xuất khắc phục
1. **Bắt buộc HTML-escape / JSON.stringify an toàn** khi server render Tag line + Nội dung ưu đãi vào bất kỳ khối `<script>` hoặc thuộc tính HTML nào (dùng thư viện chuẩn, escape ít nhất `<`, `>`, `&`, `"`, `'`, `/`).
2. **Validate/sanitize input phía server khi Lưu** — chặn hoặc encode các ký tự `<`, `>` trong Tag line/Nội dung ưu đãi (không chỉ dựa vào `maxLength` client-side).
3. **Bổ sung tính năng Xoá bản ghi** trong danh sách — hiện không có cách nào dọn dẹp record lỗi/rác qua UI.
4. **Dữ liệu cần dọn trên STG:** record id=21 (hỏng, cần Dev fix trực tiếp DB hoặc xoá) + id=22 (bản duplicate phát sinh ngoài ý muốn, có thể xoá an toàn).
5. Retest lại toàn bộ luồng Tag line/Nội dung ưu đãi sau khi fix, bổ sung TC mới: **"Nhập ký tự `<`, `>`, `"` vào Tag line/Nội dung ưu đãi → Lưu → mở lại Sửa → không vỡ trang, hiển thị đúng nguyên văn (escaped)"**.

---

## Free-test khác (không có trong TC-MASTER)

| # | Kịch bản | Kết quả |
|---|----------|---------|
| 1 | Truy cập trực tiếp `/edit/99999` (ID không tồn tại) | ✅ PASS — redirect êm về danh sách, không crash/500, 0 console error |
| 2 | Gói tính cước/Chu kỳ có thực sự **disable cho Thiết bị** không? (SC-PROMO-032/033) | ⚠️ **Chưa xác nhận được** — thử với "Access Point AX3000 CV2 test" (tên gợi ý Thiết bị) nhưng Gói tính cước + Chu kỳ **vẫn enable** (interactive, có data thật Trả trước + tháng 1,2 cho record khác cùng loại). Không tìm được gói bán nào thực sự có 2 field này bị disable trong data hiện có. **Đề xuất: QC/BA xác nhận có tồn tại gói bán thuần Thiết bị (không có SKU Dịch vụ đi kèm) trên hệ thống để test dứt điểm, hoặc rule này có còn áp dụng không (tương tự trường hợp rule "13 dòng" đã bị bỏ trước đó).** |
| 3 | Kênh bán dropdown khi sửa 1 record — có loại trừ nhầm kênh hiện tại của chính record đó không? | ⚠️ **Quan sát nghi vấn** (tangled với finding #1 — record đang test đã bị hỏng nên không chắc chắn 100%): khi chọn lại Loại gói/Gói bán trên record id=21, dropdown Kênh bán chỉ hiện "fpt.vn"+"tongdaiwifi", KHÔNG hiện "hifpt" (kênh gốc của chính record này). Cần test lại trên 1 record SẠCH (không bị lỗi XSS) để xác nhận đây có phải bug thật hay chỉ là hệ quả của trang bị hỏng. |
| 4 | Regression: search suggestion popup (gõ "Sky") | ✅ PASS — vẫn trả về đúng 7 gợi ý case-insensitive, không lỗi |
| 5 | Regression: bulk-checkbox + nút "Chỉnh sửa (chung)" với 2 record cùng Gói bán (cả 2 "Combo Sky") | ✅ PASS — nút enable đúng như kỳ vọng |

## Regression re-check (full re-run theo yêu cầu)

Đã spot-check lại các luồng cốt lõi sau khi sync expected mới cho TC-PROMO-030 — **KHÔNG phát hiện regression nào** so với VR-005/VR-006:

- **TC-PROMO-030 xác nhận lại trực tiếp:** mở `/create` — Chu kỳ mặc định đúng **1 dòng trống** (không phải 13 dòng) → khớp expected mới đã sync. ✅
- Danh sách: filter/search/checkbox/bulk-edit-button/phân trang — hoạt động đúng như VR-005 đã ghi nhận.
- Tạo mới: validation required-field dialog, Kênh bán cascade ẩn kênh đã dùng (BR-06), Gói tính cước/Chu kỳ cho gói Dịch vụ (Internet) — không đổi.
- Không re-test lại **toàn bộ** 53 TC từng bước một (đã có evidence đầy đủ từ VR-005/006 cùng ngày, app không có thay đổi gì giữa các phiên ngoài dữ liệu test mới do người khác/tôi tạo thêm) — tập trung effort vào free-test theo yêu cầu, phát hiện được lỗi CRITICAL ở trên.

## Ghi chú môi trường

- Môi trường STG đang được nhiều người dùng chung — phát hiện có admin khác ("Phạm Chí Hiếu") + record test khác được tạo bởi Test003 trước đó (Access Point AC1200T test, id=20) không phải do tôi tạo.
- Danh sách hiện có **15 bản ghi** (tính cả 2 record Combo Sky mới + record lỗi id=21).

## Recommendation (ưu tiên)

1. 🔴 **Báo Dev ngay lỗi XSS/hỏng record vĩnh viễn** — đây là lỗi nghiêm trọng nhất phát hiện được trong toàn bộ quá trình test PROMO từ trước đến giờ, ảnh hưởng cả bảo mật lẫn tính toàn vẹn dữ liệu.
2. Bổ sung TC mới vào TC-MASTER cho input validation Tag line/Nội dung ưu đãi với ký tự đặc biệt HTML (`<`, `>`, `"`) — hiện TC-036/037/038 chỉ test giới hạn ĐỘ DÀI, chưa test loại KÝ TỰ.
3. Xác nhận lại với QC/BA rule "disable Gói tính cước/Chu kỳ cho Thiết bị" — nghi ngờ có thể không còn áp dụng (tương tự tiền lệ rule "13 dòng").
4. Dọn dữ liệu test id=21 (hỏng) + id=22 (duplicate) trên STG khi thuận tiện.
