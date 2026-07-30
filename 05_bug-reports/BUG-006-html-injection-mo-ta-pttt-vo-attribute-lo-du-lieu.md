---
bug_id: BUG-006
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P1
severity: Critical
components: [PTTT, admin Product Hub, "Ưu đãi PTTT"]
affects_versions: [v1.3]
labels: [free-test, run-vr-009, xss, html-injection]
environment: "http://ecp-stag.fpt.net/content/checkout (admin Product Hub — STG)"
status: Open
attachments: [08_test-runs/vibe/VR-009-2026-07-10/screenshots/02_create_form_xss_payload.png, 08_test-runs/vibe/VR-009-2026-07-10/screenshots/03_edit18_broken_html_xss.png, 08_test-runs/vibe/VR-009-2026-07-10/screenshots/04_edit18_save_blocked_by_required_field.png]
last_synced:
---

# BUG-006 — HTML Injection (CWE-79) qua trường Mô tả PTTT → vỡ thuộc tính data-*, rò rỉ JSON nội bộ + mất lựa chọn Kênh bán/Gói bán trên form Sửa

| Field | Value |
|-------|-------|
| Bug ID | BUG-006 |
| Version | v1.3 |
| Severity / Priority | Critical / P1 |
| Module | PTTT — "Ưu đãi PTTT" (`/content/checkout`, admin Product Hub) — **module chưa từng được phân tích chính thức trong pipeline** (không có REQ/SC/TC trong `02_analyze-requirements`/`03_test-cases`), phát hiện thuần qua free-test theo yêu cầu user |
| Status | Open |
| Traceability | Không có TC-MASTER tương ứng (module PTTT chưa qua `/analyze-requirements` + `/generate-tc`) — phát hiện qua vibe-test tự do (VR-009) |
| Environment | http://ecp-stag.fpt.net/content/checkout (STG), account admin đang đăng nhập sẵn trong session |
| Jira Key | — (chưa push — project chưa cấu hình Jira Integration) |

> **Ghi chú traceability:** Module "Ưu đãi PTTT" (menu Quản lý nội dung > Ưu đãi PTTT, khác hoàn toàn PROMO "Ưu đãi gói bán" — 2 menu/chức năng riêng biệt) hiện **chưa nằm trong scope phân tích** của project (không có trong CLAUDE.md/MASTER-MEMORY trước run này). Bug này phát hiện qua free-test bảo mật theo yêu cầu user, cùng root-cause class với [[BUG-001]] (PROMO) — unescaped rich-text field embedded trực tiếp vào cấu trúc HTML/JS phía server — nhưng cơ chế vỡ khác (vỡ HTML attribute delimiter bằng dấu nháy đơn, thay vì vỡ khối `<script>` JSON).

## Tóm tắt (Summary)
Trường **Mô tả** của từng phương thức thanh toán (bảng trong màn Tạo mới/Chỉnh sửa "Ưu đãi PTTT") không được HTML-attribute-encode khi server nhúng giá trị vào thuộc tính `data-initial-payment-methods='[...]'` (JSON, bọc bởi **dấu nháy đơn**). Giá trị chứa dấu nháy đơn (`'`) làm thuộc tính kết thúc sớm giữa chừng → phần còn lại của trang (JSON + các thuộc tính `data-initial-bundle-id`, `data-initial-channel-id`, `data-apply-all-packages`...) bị đẩy ra ngoài tag, hiển thị **công khai thành text thô trên đầu trang** (rò rỉ toàn bộ payload JSON nội bộ, bao gồm URL ảnh icon nội bộ S3). Vì các thuộc tính `data-initial-*` bị mất, JS khởi tạo form đọc dữ liệu ban đầu thất bại **âm thầm** (không có lỗi console) → khi mở lại record để Sửa, ô **Kênh bán** (bắt buộc) và **Mô tả** hiển thị RỖNG dù dữ liệu vẫn còn trong DB, chặn người dùng Lưu cho tới khi họ tự chọn lại Kênh bán. Nếu giá trị còn chứa `<script>`, tag script này nằm ngoài mọi attribute context và về lý thuyết được trình duyệt thực thi như phần tử `<script>` thật (đã chứng minh gián tiếp qua việc `data-initial-bundle-id` bị cắt cụt tại đúng vị trí ký tự `'` đầu tiên).

## Các bước tái hiện (Steps to Reproduce)

**Chuẩn bị:** đăng nhập `http://ecp-stag.fpt.net/` bằng tài khoản admin Product Hub (có quyền vào Quản lý nội dung).

### Phần A — Tạo record chứa payload

1. Vào menu bên trái: **Quản lý nội dung** → click **Ưu đãi PTTT**.
   → URL: `http://ecp-stag.fpt.net/content/checkout`, trang hiện "Danh sách nội dung PTTT".
2. Click nút **"+ Tạo mới"** (góc trên phải bảng).
   → URL chuyển sang `http://ecp-stag.fpt.net/content/checkout/create`, heading "Thêm mới".
3. Ô **"Tên cấu hình *"** → gõ: `BUG-006 repro test`
4. Tick vào checkbox **"Áp dụng cho tất cả các gói"** (nằm cạnh ô "Gói bán").
5. Ô **"Kênh bán *"** → click vào ô, danh sách kênh hiện ra → chọn **`tongdaiwifi`** (click vào dòng "tongdaiwifi").
6. Kéo xuống bảng danh sách phương thức thanh toán bên dưới. Ở **dòng số 1 (VietQR)**, cột **"Mô tả"** → click vào ô input (placeholder "Nhập mô tả") và gõ/paste chính xác chuỗi sau (copy nguyên văn, chú ý có dấu nháy đơn `'` ở giữa):
   ```
   <b>Vibe XSS probe</b> "quote" 'single' & <script>1</script>
   ```
   > ⚠️ Ký tự quan trọng nhất để tái hiện bug là **dấu nháy đơn `'`** (trong cụm `'single'`). Chỉ riêng `'` cũng đủ gây lỗi — `<script>`/`<b>` chỉ để chứng minh mức độ nguy hiểm, không bắt buộc để tái hiện lỗi hiển thị/mất dữ liệu.
7. Click nút **"Lưu"** (góc dưới phải form).
   → Trang tự chuyển về danh sách `http://ecp-stag.fpt.net/content/checkout`, không có cảnh báo/lỗi gì, thấy record mới "BUG-006 repro test" xuất hiện ở dòng đầu bảng.
8. Ở dòng record vừa tạo, để chuột lên icon bút chì (Sửa) ở cột cuối cùng bên phải → xem URL hiện ra ở thanh trạng thái trình duyệt (hoặc bấm phải chuột > Copy link), dạng `http://ecp-stag.fpt.net/content/checkout/edit/{id}` → ghi lại `{id}` (ví dụ `18`).

### Phần B — Quan sát lỗi khi mở lại record để Sửa

9. Click icon Sửa (bút chì) của record vừa tạo, hoặc gõ thẳng URL `http://ecp-stag.fpt.net/content/checkout/edit/{id}` từ bước 8.
10. **Quan sát ngay phía trên heading "Chỉnh sửa":** một khối chữ dài, rối, trông giống dữ liệu JSON kỹ thuật (bắt đầu bằng ký tự số + dấu ngoặc, chứa các chuỗi như `"sourceIcon":"https://s3-api.fpt.vn/..."`, `data-initial-bundle-id="0"`...) hiển thị **công khai ngay trên giao diện**, phía trên form — đây là dữ liệu nội bộ bị rò rỉ do trang bị vỡ cấu trúc HTML. (Xem ảnh `03_edit18_broken_html_xss.png` để đối chiếu hình dạng chính xác.)
11. **Quan sát ô "Kênh bán \*":** dù đã chọn `tongdaiwifi` ở bước 5, ô này hiện đang **RỖNG** (chỉ có placeholder mờ "Chọn kênh bán").
12. **Quan sát ô "Mô tả" của dòng VietQR:** cũng **RỖNG**, dù đã nhập payload ở bước 6.
13. (Không cần Lưu gì) — thử click ngay nút **"Lưu"** mà không sửa gì → xuất hiện dòng chữ đỏ **"Vui lòng chọn kênh bán."** bên dưới ô Kênh bán, trang không cho lưu (chụp ảnh đối chiếu `04_edit18_save_blocked_by_required_field.png`).

→ Đến đây đã đủ tái hiện và quan sát bằng mắt thường, không cần DevTools.

### Phần C — (Tuỳ chọn) Verify sâu bằng DevTools cho Dev muốn xác nhận root cause

14. Mở DevTools (F12) → tab **Console** → chạy lệnh:
    ```js
    document.querySelector('[data-initial-bundle-id]')
    ```
    → Kết quả: `null` (thuộc tính `data-initial-bundle-id` không còn tồn tại trong DOM — bằng chứng attribute trước đó, `data-initial-payment-methods`, đã bị HTML parser cắt cụt giữa chừng, kéo theo mọi attribute phía sau nó trên cùng thẻ bị mất).
15. Chạy tiếp:
    ```js
    document.querySelector('[data-initial-payment-methods]').getAttribute('data-initial-payment-methods')
    ```
    → Kết quả bị **cắt cụt đúng tại vị trí dấu `'`** trong payload đã nhập (ví dụ trả về `...\"descriptions\":[\"<b>Vibe XSS probe</b> \\\"quote\\\" ` rồi dừng đột ngột — không phải JSON hợp lệ).
16. Đối chứng với dữ liệu gốc server trả về (chưa bị trình duyệt parse lại) bằng cách chạy:
    ```js
    fetch(location.href).then(r => r.text()).then(html => console.log(html.slice(html.indexOf('data-initial-payment-methods') - 50, html.indexOf('data-initial-payment-methods') + 800)))
    ```
    → Sẽ thấy chuỗi JSON đầy đủ, đúng, còn nguyên payload — chứng minh **server đã lưu và trả về đúng dữ liệu**, lỗi nằm ở khâu server nhúng chuỗi vào attribute HTML mà không escape đúng ngữ cảnh (chỉ escape `"` cho JSON, bỏ sót `'`/`<`/`>` cho HTML attribute).

### Phần D — Kiểm tra khả năng phục hồi record (không bắt buộc, để đối chiếu mức độ nghiêm trọng)

17. Từ trạng thái lỗi ở bước 11-13: click vào ô "Kênh bán", chọn lại `tongdaiwifi` → click **"Lưu"**.
    → Lần này Lưu thành công, quay về danh sách. Record vẫn cùng 1 dòng, cùng `id` cũ (không sinh thêm dòng mới trong bảng — số lượng record trong danh sách KHÔNG tăng).
18. Mở lại `/content/checkout/edit/{id}` lần nữa → khối text rối ở bước 10 **đã biến mất**, trang hiển thị sạch bình thường. Tuy nhiên ô Mô tả của VietQR giờ **rỗng vĩnh viễn** (nội dung payload gốc đã bị ghi đè mất, không khôi phục lại được).

## Kết quả mong đợi (Expected Result)
- Trang Chỉnh sửa load lại đúng dữ liệu đã lưu — Kênh bán, Gói bán, và Mô tả hiển thị đúng nguyên văn (ký tự đặc biệt hiển thị an toàn dạng text, không phá cấu trúc trang).
- Không có nội dung JSON nội bộ nào rò rỉ ra ngoài UI.
- Không mất bất kỳ lựa chọn nào (Kênh bán/Gói bán) đã lưu trước đó.

## Kết quả thực tế (Actual Result)
- Ngay phía trên heading "Chỉnh sửa", trang hiển thị **một khối text thô** là phần đuôi bị vỡ của JSON `data-initial-payment-methods` + toàn bộ chuỗi thuộc tính theo sau (`data-initial-bundle-id="0" data-initial-bundle-ids="0" data-initial-channel-id="1" ... data-apply-all-packages="true"...`) — hiển thị công khai cho bất kỳ ai mở trang, xem ảnh `03_edit18_broken_html_xss.png`.
- Verify qua `document.querySelector('[data-initial-bundle-id]')` → `null` (thuộc tính bị mất khỏi DOM vì HTML parser đã cắt attribute `data-initial-payment-methods` tại ký tự `'` đầu tiên của `'single'`).
- Raw attribute value đọc qua `getAttribute('data-initial-payment-methods')` bị **cắt cụt đúng tại vị trí đó**:
  ```
  [{"id":1,"name":"VietQR",...,"descriptions":["<b>Vibe XSS probe</b> \"quote\" 
  ```
  (so với giá trị gốc server nhúng vào source, đọc qua `fetch(location.href).then(r=>r.text())`, đầy đủ và đúng — chứng minh lỗi nằm ở khâu HTML-parse phía trình duyệt do thiếu escape, không phải lỗi lưu trữ).
- Ô **Kênh bán** trên form Sửa hiển thị rỗng dù record đã lưu kênh `tongdaiwifi`. Ô **Mô tả** của VietQR cũng hiển thị rỗng dù đã lưu payload.
- Nhấn **Lưu** ngay lúc này (không sửa gì) → bị chặn bởi validate "**Vui lòng chọn kênh bán.**" (client-side required check) — may mắn ngăn được mất dữ liệu Kênh bán *lần này*, nhưng **Gói bán** không có validate tương đương hiển thị lỗi (do đang ở chế độ "Áp dụng cho tất cả", chưa kiểm chứng được trường hợp Gói bán chọn cụ thể + có payload này thì Gói bán có bị mất tương tự và có validate chặn hay không).
- Chọn lại Kênh bán = `tongdaiwifi` → Lưu → **thành công, cập nhật đúng bản ghi cũ (không tạo record trùng, ID giữ nguyên)** — khác BUG-001 (PROMO): record ở đây **tự phục hồi được** sau khi Lưu lại (Mô tả bị ghi đè thành rỗng, nhưng record không bị hỏng vĩnh viễn).
- Console: 0 error ở mọi lần load (lỗi không tự lộ ra qua console, cần chủ động kiểm tra DOM/network để phát hiện).
- Đối chứng: mở 1 record khác không dính payload (`edit/15`, Mô tả plain text tiếng Việt dài) → toàn bộ Descriptions load đúng, không lỗi, không rò rỉ text → xác nhận lỗi **chỉ xảy ra khi Mô tả chứa dấu nháy đơn/`<`/`>`**, không phải lỗi chung của toàn bộ trường Mô tả.

## Dữ liệu ảnh hưởng trên STG
- Record id=18 ("VibeTest XSS Probe 2026-07-10") — đã được tester tự sửa lại (chọn lại Kênh bán, Lưu) → hiện sạch, record vẫn tồn tại làm bằng chứng test, có thể xoá nếu không cần giữ.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-009-2026-07-10/screenshots/02_create_form_xss_payload.png` (payload trước khi Lưu)
- [x] Screenshot: `08_test-runs/vibe/VR-009-2026-07-10/screenshots/03_edit18_broken_html_xss.png` (JSON rò rỉ + Kênh bán rỗng trên màn Sửa)
- [x] Screenshot: `08_test-runs/vibe/VR-009-2026-07-10/screenshots/04_edit18_save_blocked_by_required_field.png` (validate chặn Lưu do mất Kênh bán)
- [ ] Video
- [x] Log/evidence: raw HTML + DOM state ghi trong `08_test-runs/vibe/VR-009-2026-07-10/vibe-log.md`

## Ghi chú (Notes)
- Root cause nghi ngờ: server-side render Mô tả (và có thể cả `descriptions[]` khác) trực tiếp vào JSON literal bên trong thuộc tính HTML `data-initial-payment-methods='...'` mà **chỉ escape dấu ngoặc kép cho JSON (`\"`)**, **KHÔNG escape dấu nháy đơn (`'`) hay `<`/`>` cho ngữ cảnh HTML attribute**. Vì attribute dùng dấu nháy đơn làm delimiter, escape JSON không đủ để an toàn ở lớp HTML.
- Khác biệt quan trọng so với [[BUG-001]] (PROMO): record ở đây **có thể tự phục hồi** bằng cách mở lại, chọn lại field bị mất, Lưu lại — không hỏng vĩnh viễn, không sinh record trùng. Tuy nhiên, giữa thời điểm record bị lưu với payload và thời điểm ai đó sửa lại, **bất kỳ admin nào mở record đó để Sửa đều bị lộ dữ liệu JSON nội bộ + có rủi ro thực thi script nếu payload chứa `<script>` thật sự nguy hiểm** (PoC dùng `<script>1</script>` vô hại để chứng minh, chưa thử payload đánh cắp dữ liệu — session cookie đã xác nhận HttpOnly nên impact bị giới hạn phần nào, nhưng DOM-based attack/CSRF-token exfiltration vẫn khả thi).
- **Chưa xác nhận được**: nếu Gói bán được chọn cụ thể (không tick "Áp dụng cho tất cả") thì khi payload phá hỏng attribute, Gói bán có mất theo và có validate chặn Lưu tương tự Kênh bán hay không — nếu KHÔNG có validate, đây sẽ là **silent data loss thật sự** cho Gói bán (tương tự class bug [[BUG-003]]). Cần Dev/QA verify thêm sau khi fix escape.
- Đề xuất fix:
  1. Escape đúng ngữ cảnh HTML attribute khi nhúng JSON vào `data-*` (tối thiểu: encode `'`, `"`, `<`, `>`, `&` thành HTML entity — không chỉ escape cho JSON).
  2. Ưu tiên hơn: tránh nhúng JSON thô vào attribute HTML — chuyển sang `<script type="application/json">...</script>` (context script, dễ escape đúng) hoặc gọi API riêng để lấy `PaymentMethods` thay vì server-side render.
  3. Audit toàn bộ các module cùng họ "Quản lý nội dung" (PROMO, PTTT, PKG — xem CLAUDE.md) xem có dùng chung pattern `data-initial-*` render JSON không escape này ở đâu khác không, vì đây là lỗi mang tính hệ thống (component/template dùng chung), không phải lỗi riêng lẻ của 1 field.
  4. Sau khi fix, bổ sung TC (khi module PTTT được đưa vào `/analyze-requirements` chính thức): "Nhập `'`, `<`, `>`, `\"` vào Mô tả PTTT → Lưu → mở lại Sửa → không vỡ trang, Kênh bán/Gói bán/Mô tả hiển thị đúng nguyên văn".
- Module "Ưu đãi PTTT" hiện **chưa có REQ/SC/TC chính thức** trong pipeline — khuyến nghị chạy `/analyze-requirements` cho module này trong lần cập nhật tiếp theo, vì đây là chức năng admin đang active dùng thật (13 record hiện có trên STG, nhiều người tạo — huyennhk, Test003, Phạm Chí Hiếu, thanhvt58) chứ không phải tính năng nháp.
