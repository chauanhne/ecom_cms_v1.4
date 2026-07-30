---
bug_id: BUG-001
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P1
severity: Critical
components: [PROMO, admin Product Hub]
affects_versions: [v1.3]
labels: [tc-promo-036, tc-promo-037, sc-promo-036, sc-promo-037, run-vr-007, run-vr-008, run-vr-014]
environment: "http://ecp-stag.fpt.net/ (admin Product Hub — STG)"
status: Fixed
attachments: [08_test-runs/vibe/VR-007-2026-07-10/screenshots/SECURITY_XSS_edit21_broken_page.png, 08_test-runs/vibe/VR-008-2026-07-10/screenshots/01_BUG001_still_open_edit21.png, 08_test-runs/vibe/VR-008-2026-07-10/screenshots/02_BUG001_expanded_scope_edit25.png, 08_test-runs/vibe/VR-014-2026-07-15/screenshots/01_BUG001_edit25_now_clean.png, 08_test-runs/vibe/VR-014-2026-07-15/screenshots/03_BUG001_edit64_write_path_fixed.png]
last_synced:
---

# BUG-001 — Stored XSS (CWE-79) qua Tag line/Nội dung ưu đãi + hỏng record vĩnh viễn qua UI

| Field | Value |
|-------|-------|
| Bug ID | BUG-001 |
| Version | v1.3 |
| Severity / Priority | Critical / P1 |
| Module | PROMO (Quản lý nội dung ưu đãi gói bán — admin Product Hub) |
| Status | **Fixed** (retest VR-014, 2026-07-15) |
| Traceability | Vibe-run VR-007-2026-07-10 → TC-PROMO-036/037 (gần nhất, chưa có TC test đúng loại ký tự) → SC-PROMO-036/037 → REQ-PROMO-017 |
| Environment | http://ecp-stag.fpt.net/ (STG), account Test003@fpt.com |
| Jira Key | — (chưa push — project chưa cấu hình Jira Integration trong Project_rule.md) |

> **Ghi chú traceability:** Bug này phát hiện qua **vibe-test (VR-007)**, không phải execute-maintain automation (module PROMO hiện chưa có automation) — nên không có Fail ID/Test Method/Run ID theo format automation. Không có TC-MASTER nào test đúng kịch bản "ký tự HTML đặc biệt trong Tag line/Nội dung ưu đãi" — TC-PROMO-036/037 hiện chỉ test **độ dài** (maxLength), chưa test **loại ký tự**. Đây là gap coverage cần bổ sung TC mới sau khi fix.

## Tóm tắt (Summary)
Trường **Tag line** và **Nội dung ưu đãi** (màn Tạo mới/Chỉnh sửa nội dung ưu đãi gói bán) không được escape khi server nhúng giá trị vào một khối `<script>` chứa JSON init-data của màn Chỉnh sửa. Giá trị chứa `<`, `>`, `"` (đặc biệt chuỗi `</script>`) làm vỡ cú pháp JS của trang → **Stored XSS (CWE-79)**. Hậu quả còn nghiêm trọng hơn: bản ghi bị ảnh hưởng **hỏng vĩnh viễn qua UI** — màn Chỉnh sửa của bản ghi đó load trắng trơn (không còn cách nào tự sửa), và mỗi lần cố "Lưu" lại để sửa sẽ **âm thầm tạo bản ghi trùng lặp mới** thay vì cập nhật bản gốc.

## Các bước tái hiện (Steps to Reproduce)

1. Đăng nhập `http://ecp-stag.fpt.net/` (admin Product Hub) → vào **Quản lý nội dung > Ưu đãi gói bán** → **+ Tạo mới**.
2. Điền:
   - Loại gói = `Internet`
   - Gói bán = 1 gói bất kỳ còn kênh trống (vd `Combo Sky`)
   - Kênh bán = 1 kênh còn trống (vd `hifpt`)
   - Gói tính cước = `Trả trước`
   - Chu kỳ = `1 tháng`
3. Nhập **Tag line** — **paste nguyên văn** (KHÔNG gõ tay từng phím, vì có thể có filter chặn `<`/`>` ở mức keystroke):
   ```
   <script>console.log('xss-tagline-poc')</script>
   ```
4. Nhập **Nội dung ưu đãi** — paste nguyên văn:
   ```
   <img src=x onerror="console.log('xss-img-poc')"> ' OR '1'='1 -- 
   ```
5. Nhấn **Lưu** → thành công, điều hướng về danh sách, không cảnh báo gì. Ghi nhận `id` của record mới (bấm icon Sửa để xem URL `/edit/{id}`).
6. Mở lại `/content/sales-package/promotion-content/edit/{id}` của chính record vừa tạo.
7. Mở DevTools Console (F12) trước hoặc trong khi load trang.
8. (Tuỳ chọn, để xác nhận sâu hơn) Chuột phải → **View Page Source** (Ctrl+U) → tìm `TagLine` trong HTML.

## Kết quả mong đợi (Expected Result)
- Trang Chỉnh sửa load lại đúng dữ liệu đã lưu (Loại gói/Gói bán/Kênh bán/Tag line/Nội dung ưu đãi hiển thị đúng nguyên văn, ký tự đặc biệt được hiển thị an toàn dạng text — KHÔNG được thực thi như HTML/JS).
- Không có lỗi console.
- Sửa lại và Lưu phải **cập nhật đúng bản ghi đang mở**, không tạo bản ghi mới.

## Kết quả thực tế (Actual Result)
- Toàn bộ form Chỉnh sửa **trống trơn** (Loại gói/Gói bán/Kênh bán/Tag line/Nội dung ưu đãi đều rỗng) dù DB có data thật.
- Console báo đúng 3 lỗi:
  ```
  Failed to load resource: the server responded with a status of 404 (Not Found)  @ http://ecp-stag.fpt.net/content/sales-package/promotion-content/edit/x:0
  Invalid or unexpected token
  Invalid or unexpected token
  ```
  → Lỗi 404 xác nhận trình duyệt đã parse `<img src="x">` thành phần tử DOM thật (gọi network fetch thật tới URL tương đối `.../edit/x`), không phải hiển thị dạng text an toàn.
- `document.body.innerHTML` chứa nguyên văn (không escape):
  ```
  "TagLine":"<script>console.log('xss-tagline-poc')</script>","Benefits":["<img src=\"x\" onerror=\"...\"> ' OR '1'='1 -- "]
  ```
- Phần đuôi JSON bị vỡ **hiển thị công khai thành text trên màn hình** (rò rỉ cấu trúc dữ liệu nội bộ): `",\"Benefits\":[\" ' OR '1'='1 -- \"]}]};`
- **Thử sửa lại để khắc phục** (chọn lại Loại gói/Gói bán/Kênh bán + nhập Tag line/Nội dung sạch, Lưu): trang báo "thành công", chuyển về danh sách — nhưng khi mở lại chính record đó, **vẫn y hệt lỗi cũ, Thời gian cập nhật KHÔNG đổi**. Kiểm tra danh sách phát hiện có **1 record MỚI** được sinh ra thay vào đó (do trang đã mất hoàn toàn context "đang sửa ID nào", nên hành động Lưu rơi vào luồng Tạo mới).

## Dữ liệu ảnh hưởng trên STG
- Record id=21 ("Combo Sky" / kênh "hifpt", tạo lúc 09:55 10/07/2026) — **hỏng, cần Dev sửa trực tiếp DB** (sanitize `TagLine`/`Benefits`) hoặc bổ sung tính năng Xoá bản ghi (hiện UI không có nút Xoá).
- Record id=22 ("Combo Sky" / kênh "fpt.vn", tạo lúc 10:04 10/07/2026) — bản duplicate phát sinh ngoài ý muốn từ bước "thử sửa lại", data sạch, an toàn để xoá.
- **✅ Update 2026-07-10 (retest VR-008 — vẫn Open, phạm vi mở rộng):** `/edit/21` kiểm tra lại vẫn y hệt (form trống, 3 console error, Thời gian cập nhật không đổi) → **bug KHÔNG được fix**. Phát hiện thêm **3 record khác cũng hỏng giống hệt**: id=23 ("Access Point AC1200C test"/tongdaiwifi), id=24 ("Gói F-Safe"/hifpt), id=25 ("Gói F-Safe"/tongdaiwifi) — tạo giữa các phiên trước 2026-07-10 (09:41–10:45), nghi ai đó (Dev/QA khác đang song song sử dụng STG) đã thử lại payload trên gói "sạch" khác để tái hiện/verify bug, và cũng bị hỏng tương tự → **tổng ≥4 record hỏng vĩnh viễn trên STG** (không phải chỉ 1 như ghi nhận ban đầu). `/edit/26` (record sạch, không dính payload) → 0 lỗi, xác nhận baseline không bị ảnh hưởng toàn cục.
- **✅ Update 2026-07-10 (thu hẹp phạm vi field lỗi):** Đọc `window.__promotionContentEditModel` của record id=25 qua `browser_evaluate` xác nhận: 2 trường rich-text `DetailDescription`/`PaymentDescription` ("Mô tả ưu đãi gói trang chi tiết"/"Mô tả thông tin thanh toán") **ĐÃ được escape đúng** (hiển thị `&lt;script&gt;...&lt;/script&gt;`, an toàn) — chỉ riêng `Cycles[].TagLine` và `Cycles[].Benefits` (Nội dung ưu đãi) là **KHÔNG escape**. Dev có thể khoanh vùng fix chính xác vào 2 field này thay vì toàn bộ model.

## ✅ Retest VR-014 (2026-07-15) — FIXED

User báo "tối đã điều chỉnh thông tin" — retest theo đúng repro steps gốc, KHÔNG đụng record cũ của người khác (chỉ đọc read-only cho record cũ, mọi thao tác Lưu chỉ trên record mới tự tạo):

1. **Read-only re-check 4 record cũ đã biết hỏng (id=21, 23, 24, 25):** cả 4 nay load sạch hoàn toàn — form populate đầy đủ, **0 console error** (trước đây: 404 + 2× "Invalid or unexpected token"), không còn leak JSON ra `document.body.innerText`.
2. **Đọc raw inline `<script>` init-data của record id=21:** `TagLine` giờ chứa `<script>...</script>` — server đã **Unicode-escape `<`/`>`** khi nhúng vào JSON trong `<script>`, thay vì raw string như trước → root cause đã được xử lý đúng chỗ.
3. **Write-path retest (payload mới, record mới):** tạo record mới (**id=64**, "sky f2"/tongdaiwifi) với đúng payload `<script>console.log(...)</script>` + `<img src=x onerror=...>` (thêm tiền tố `VR014-TEST-` để đánh dấu data test) → Lưu thành công → mở lại `/edit/64`: form populate đúng, payload hiển thị dạng text an toàn, **0 console error**.

**Kết luận:** Cả dữ liệu cũ (đã tồn tại từ trước fix) lẫn ghi mới đều an toàn — fix áp dụng đúng ở tầng render (escape khi hiển thị), không chỉ chặn ở input. Record id=21/23/24/25 cũ **tự phục hồi** sau fix (không cần Dev can thiệp DB thủ công như đề xuất trước đây) — có thể do fix nằm ở read-path (escape khi render), không đổi data đã lưu.

**Chưa verify:** hành vi "Lưu lại record hỏng đẻ ra duplicate" (phần 2 của bug gốc) không còn tái hiện được vì record không còn hỏng để thử lại kịch bản đó — coi như moot theo đúng nghĩa (không còn broken state để trigger duplicate-on-save).

Chi tiết: `08_test-runs/vibe/VR-014-2026-07-15/vibe-report.md` + `vibe-log.md`.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-007-2026-07-10/screenshots/SECURITY_XSS_edit21_broken_page.png`
- [ ] Video
- [x] Log file: console errors + DOM evidence ghi trong `08_test-runs/vibe/VR-007-2026-07-10/vibe-log.md`

## Ghi chú (Notes)
- Phát hiện qua `/vibe-test` (VR-007, 2026-07-10), yêu cầu free-test ngoài TC-MASTER.
- Root cause nghi ngờ: server-side template render Tag line/Nội dung ưu đãi trực tiếp vào literal JSON trong `<script>` mà không qua hàm escape an toàn cho ngữ cảnh script (cần escape tối thiểu `<`, `>`, `&`, `"`, `'`, `/` hoặc dùng `JSON.stringify` kết hợp escape `</script>`).
- Đề xuất fix:
  1. Escape server-side khi render vào `<script>` (ít nhất chặn chuỗi `</script>`).
  2. Validate/sanitize input khi Lưu — không chỉ dựa `maxLength` client-side.
  3. Bổ sung chức năng Xoá bản ghi trong danh sách (hiện không có, không có cách dọn dữ liệu lỗi/rác qua UI).
  4. Sau khi fix, bổ sung TC mới vào TC-MASTER: "Nhập `<`, `>`, `"` vào Tag line/Nội dung ưu đãi → Lưu → mở lại Sửa → không vỡ trang, hiển thị đúng nguyên văn (escaped)".
- Đã thử tái hiện lại qua `.fill()` (Playwright) — set giá trị trực tiếp, KHÔNG mô phỏng gõ phím từng ký tự. Nếu QC gõ tay không tái hiện được, khả năng có filter chặn ký tự ở mức keystroke (`onkeypress`/`onkeydown`) — cần thử lại bằng **paste (Ctrl+V)** để bỏ qua filter đó; xem thêm risk RISK-PROMO-14 trong `02_analyze-requirements/v1.3/risk_assessment.md`.
