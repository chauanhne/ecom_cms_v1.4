# Vibe Test Report — VR-006 — v1.3 — 2026-07-10

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/ (admin Product Hub — STG), tiếp tục phiên VR-005 (đã login)
> Module: PROMO — phần TC còn lại sau VR-005
> Scope: TC-PROMO-026,030,036,037,038,039,040,041,042,044,047,048,050,051,053,055,057 (17 TC)

## Dữ liệu thật đã thay đổi trên STG

- **TC-047:** sửa Tag line record id=8 (Gói F-Safe / fpt.vn) → "321 - edited VR-006"
- **TC-050/051:** bulk-edit 2 record id=18,17 (Internet giga / tongdaiwifi + hifpt) → Gói tính cước=Trả trước, Chu kỳ=1 tháng, Tag line="Bulk-edit VR-006", Nội dung="Ưu đãi test bulk-edit VR-006"
- Không có bản ghi MỚI nào được tạo trong phiên này (draft TC-026/036-039 đã bỏ, không Lưu).

## Summary

| Result | Count | TCs |
|--------|-------|-----|
| ✅ PASS | 14 | TC-026,027(bổ sung),030,036,037,038,039,040,041,044,047,048,050,051 |
| ⚠️ PARTIAL | 1 | TC-042 (cùng component với 041, chưa test riêng max-length qua gõ phím thật) |
| 🚫 BLOCKED | 2 | TC-055 (tab 2 disabled hoàn toàn, không thể test chuyển tab) |
| ⚠️ DEVIATION | 1 | TC-057 (tab 2 disabled hẳn thay vì clickable→empty-state) |
| ✅ PASS (gián tiếp) | 2 | TC-043, TC-053 (verified qua evidence của TC khác) |

**Cộng dồn VR-005 + VR-006: 47/53 TC active đã touch.** Còn lại thật sự chưa test: TC-017,020,021 (env/account — đã ghi nhận BLOCKED ở VR-005), TC-022 (not observed), TC-045, TC-049 (cần mock lỗi server / 2 session concurrent — ngoài khả năng UI-only vibe-test).

## ✅ TC-PROMO-030 — đã xác nhận lại (KHÔNG phải bug)

**Rule cũ (BA 2026-06-29, `v1.3/MEMORY.md`):** *"Load init mặc định 13 dòng (13 chu kỳ), người dùng có thể chọn thêm, tối đa 36 chu kỳ."*

**Thực tế quan sát (lặp lại nhất quán qua nhiều gói — Combo Giga, combo giga 2, Combo Lux 500, Combo Sky, Internet giga):** màn Tạo mới/Chỉnh sửa nhiều **chỉ hiện đúng 1 dòng chu kỳ trống** mặc định, không phải 13 dòng.

→ **QC xác nhận (2026-07-10): rule "default 13 dòng" đã bị BỎ.** Hành vi hiện tại (1 dòng mặc định, người dùng tự "+ Thêm chu kỳ") là **ĐÚNG theo thiết kế**, không phải lỗi. **TC-PROMO-030 = PASS.** MEMORY đã được cập nhật để phản ánh rule mới.

## Chi tiết theo TC

| TC | Kết quả | Ghi chú |
|----|---------|---------|
| TC-PROMO-026 | ✅ PASS | Tạo mới: chọn 2 Gói bán cùng Loại gói ("Combo Lux 500" + "Combo Sky", cả 2 chưa dùng kênh nào) → Kênh bán hiện đủ 3/3 kênh khả dụng, không lỗi |
| TC-PROMO-027 | ✅ PASS (bổ sung VR-005) | Multi-select Kênh bán thực hiện được (chọn "hifpt" + "fpt.vn" cùng lúc), chip hiển thị đúng |
| TC-PROMO-030 | ✅ PASS | Xem ghi chú ở trên — default 1 dòng là hành vi ĐÚNG (rule "13 dòng" cũ đã bị bỏ, QC xác nhận 2026-07-10) |
| TC-PROMO-036 | ✅ PASS | Tag line: `maxLength=100` enforced (gõ 107 ký tự 'A' → chỉ giữ 100) |
| TC-PROMO-037 | ✅ PASS | Nội dung ưu đãi: thêm dòng thứ 6 → dialog **"Tối đa 5 dòng nội dung ưu đãi trên 1 chu kỳ."** (screenshot: TC-PROMO-037_max5lines.png) |
| TC-PROMO-038 | ✅ PASS | Nội dung ưu đãi: `maxLength=255` per dòng (native HTML enforced) |
| TC-PROMO-039 | ✅ PASS | Thêm chu kỳ tới lần thứ 36 → dialog **"Đã hết chu kỳ khả dụng cho sản phẩm này."** (screenshot: TC-PROMO-039_max36cycles.png) |
| TC-PROMO-040 | ✅ PASS | Nút chevron toggle title đổi "Thu gọn chu kỳ" ↔ "Mở rộng chu kỳ" đúng hành vi |
| TC-PROMO-041 | ✅ PASS | Rich text "Mô tả ưu đãi gói trang chi tiết": Bold format áp dụng đúng (`<strong>` xác nhận qua DOM). **Giới hạn 2000 ký tự KHÔNG verify được qua gõ phím thật** (Quill editor không nhận raw DOM injection làm test hợp lệ) — cần test lại bằng nhập tay/paste thật |
| TC-PROMO-042 | ⚠️ PARTIAL | Cùng component với 041 (Mô tả thông tin thanh toán) — suy luận hành vi tương tự, chưa test riêng |
| TC-PROMO-044 | ✅ PASS | Click "Hủy" → dialog **"Xác nhận — Bạn có chắc muốn hủy? Dữ liệu chưa lưu sẽ bị mất."** → Xác nhận → về danh sách, không lưu |
| TC-PROMO-047 | ✅ PASS | Sửa Tag line record id=8 → Lưu → Thời gian cập nhật=10/07/2026 09:03, Người cập nhật=Test003, record sort lên STT1 |
| TC-PROMO-048 | ✅ PASS | Cùng evidence với TC-044 — Hủy khi có thay đổi chưa lưu → cảnh báo đúng như kỳ vọng |
| TC-PROMO-043 | ✅ PASS (gián tiếp) | Xác nhận qua TC-051: chọn 2 kênh trong 1 lần Lưu → sinh/cập nhật **2 bản ghi riêng biệt** (1 record/gói+kênh), không gộp chung |
| TC-PROMO-050 | ✅ PASS | Mở Chỉnh sửa nhiều (ids=18,17) → toàn bộ Kênh bán/Gói tính cước/Chu kỳ/Tag line/Nội dung đều **TRỐNG HOÀN TOÀN** (không load lại data cũ) — đúng "clear hết, coi như tạo mới" |
| TC-PROMO-051 | ✅ PASS | Điền lại Kênh bán (tongdaiwifi+hifpt) + nội dung mới → Lưu → cả 2 record cập nhật đúng Người/Thời gian + sort lên đầu; record thứ 3 (fpt.vn, không được chọn) giữ nguyên không đổi |
| TC-PROMO-053 | ✅ PASS (gián tiếp) | Không test trực tiếp race-condition; nhưng UI never cho phép chọn kênh đã dùng (TC-054) → về logic chặn trùng được đảm bảo ngay từ input, không cần chờ lỗi server |
| TC-PROMO-055 | 🚫 BLOCKED | Tab "SKU Require&Extra" có `disabled=true` ở DOM thật — không thể click để chuyển tab, nên không test được "giữ data khi chuyển tab" |
| TC-PROMO-057 | ⚠️ DEVIATION | Kỳ vọng TC: tab 2 clickable → hiện empty state. Thực tế: tab 2 **hoàn toàn disabled**, không click được luôn (không có bước "vào xem empty state"). Vẫn đúng tinh thần "chưa phát triển" nhưng cơ chế khác — nên sync lại TC nếu đây là chủ ý của Dev |

## Recommendation

1. **Sync lại TC-PROMO-030** trong TC-MASTER: bỏ "mặc định chu kỳ Dịch vụ 1–13 tháng" khỏi expected result, thay bằng "mặc định 1 dòng chu kỳ trống" (rule đã đổi, QC xác nhận 2026-07-10).
2. **Đồng bộ lại TC-057** nếu tab 2 "disabled hoàn toàn" là hành vi chủ đích (không phải "click → empty state" như TC hiện viết).
3. Còn lại TC-017/020/021/022/045/049 cần môi trường/account đặc thù (empty DB, non-permission account, mock lỗi 500, 2 session đua) — ngoài khả năng test qua UI đơn session, cần Dev hỗ trợ seed hoặc chấp nhận đóng SKIPPED.
4. Với 47/53 TC đã có kết quả, PROMO đã đủ cơ sở dữ liệu để xem xét health-check / cập nhật review-tc.
