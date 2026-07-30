---
bug_id: BUG-007
jira_project:
jira_issue_type: Bug
jira_key:
jira_url:
priority: P1
severity: Critical
components: [Extra module, Checkout, Combo Giga, internet]
affects_versions: [v1.3]
labels: [free-test, run-vr-011, missing-feature, checkout]
environment: "https://staging.tongdaiwifi.vn/internet/combo-giga → https://staging.fpt.vn/checkout/{id}/payment (STG)"
status: Open
attachments: [08_test-runs/vibe/VR-011-2026-07-13/screenshots/04_payment_page_mobile.png, 08_test-runs/vibe/VR-011-2026-07-13/screenshots/05_payment_page_desktop_compare.png]
last_synced:
---

# BUG-007 — Section "Thông tin sản phẩm" (Extra selection) hiển thị RỖNG trên checkout, dù API trả đủ dữ liệu Extra — chặn hoàn toàn tính năng Extra mới

| Field | Value |
|-------|-------|
| Bug ID | BUG-007 |
| Version | v1.3 |
| Severity / Priority | Critical / P1 |
| Module | Extra (bổ sung thiết bị/dịch vụ đi kèm khi checkout) trên màn Checkout dịch vụ Internet, cụ thể test trên gói **Combo Giga** — **module chưa từng được phân tích chính thức trong pipeline** (không có REQ/SC/TC), phát hiện qua free-test theo yêu cầu user |
| Status | Open |
| Traceability | Không có TC-MASTER tương ứng — phát hiện qua vibe-test tự do (VR-011) |
| Environment | https://staging.tongdaiwifi.vn/internet/combo-giga → checkout tại staging.fpt.vn, cả mobile viewport (390x844) lẫn desktop viewport (1440x900) |
| Jira Key | — (chưa push) |

> **Ghi chú traceability:** User yêu cầu vibe-test xác nhận "version này có bổ sung thêm extra" trên màn chi tiết Combo Giga, tập trung kiểm tra số tiền từng Extra + tổng tiền qua các bước + hành vi đổi PTTT. Free-test phát hiện tính năng Extra **hoàn toàn không hiển thị** trên UI checkout, khiến không thể thực hiện phần lớn phạm vi test đã yêu cầu (chọn nhiều loại Extra, đổi số lượng, verify đơn giá x số lượng).

## Tóm tắt (Summary)
Trên bước "Thanh toán" (`/checkout/{id}/payment`) của luồng đăng ký Combo Giga, section **"Thông tin sản phẩm"** — nơi lẽ ra hiển thị danh sách Extra (thiết bị/dịch vụ bổ sung có thể chọn kèm số lượng) — render ra một `<div role="radiogroup">` **hoàn toàn rỗng** (chỉ chứa 1 `<div class="accordion">` trống, 0 item con). Điều này xảy ra bất kể viewport (đã verify cả mobile 390x844 và desktop 1440x900 — cùng 1 checkout session, cùng bug).

Tuy nhiên, API `POST /ecp/public/v1.1/packages/get` (gọi khi load trang) trả về **đầy đủ dữ liệu Extra** cho gói Combo Giga:
- Trong `product_offering[0].products`: "FPT Play Box 650" (`item_role: "Extra"`, `min_quantity:1, max_quantity:4`) và "AccessPointAC1200C" (`item_role: "Extra"`, `max_quantity:3`) — đều là item có thể mua thêm với số lượng.
- Trong `product_offering_group` (3 nhóm): "Nhóm QC test" (chứa "Cảm biến khói Athena"), "nhóm dich vụ qc test" (chứa "Gói Ultra Fast SA"), "Nhóm dịch vụ fpl" (chứa "Gói V.VIP 1"/"Gói V.VIP 2") — mỗi nhóm `selection_type:"single"`, cho phép chọn 0-1 item.

→ Dữ liệu Extra tồn tại và hợp lệ ở tầng API, nhưng **frontend không render bất kỳ item nào** trong section "Thông tin sản phẩm" — người dùng không có cách nào chọn thêm Extra qua UI.

## Các bước tái hiện (Steps to Reproduce)

1. Set viewport mobile 390x844 (hoặc bất kỳ viewport nào — bug tái hiện cả desktop).
2. Truy cập `https://staging.tongdaiwifi.vn/internet/combo-giga`.
3. Click nút **"Đăng ký ngay"** (cuối trang, bên cạnh "Tạm tính") → chuyển sang `staging.fpt.vn/checkout/register/combo-giga...` → redirect sang `staging.fpt.vn/checkout/{id}/register`.
4. Điền form bước "Đăng ký": Họ tên, Số điện thoại, chọn Tỉnh/Thành (Hà Nội) → Phường/Xã (Phường Cầu Giấy) → Tên đường (Cầu Giấy) → Số nhà (123) → giữ mặc định radio "Nhà riêng".
5. Click **"Tiếp tục"** (có thể cần retry 1 lần nếu gặp lỗi timeout tạm thời từ `/v1/checkout/address` — xem ghi chú môi trường bên dưới) → chuyển sang bước "Thanh toán" (`/checkout/{id}/payment`).
6. Quan sát section đầu tiên trên trang: heading **"Thông tin sản phẩm"**.
   → Section này KHÔNG có bất kỳ item/checkbox/radio/quantity-picker Extra nào bên dưới — trống hoàn toàn (xem ảnh `04_payment_page_mobile.png`).
7. (Verify sâu) Mở DevTools/Console → chạy:
   ```js
   [...document.querySelectorAll('*')].find(e => e.textContent.trim()==='Thông tin sản phẩm' && e.tagName==='P').closest('div').parentElement.innerHTML
   ```
   → Trả về `<div role="radiogroup" ...><div data-slot="accordion" class="mt-2 ..." data-orientation="vertical"></div></div>` — accordion rỗng, 0 children.
8. Đối chiếu với response của `POST https://apis-stag.fpt.vn/ecp/public/v1.1/packages/get` (network tab, request khi load trang) → thấy đầy đủ `product_offering[0].products[1].children` (FPT Play Box 650, max_quantity 4) + `product_offering[0].products[2]` (AccessPointAC1200C, max_quantity 3) + `product_offering_group` (3 nhóm Extra) → xác nhận dữ liệu Extra tồn tại server-side nhưng không được render.
9. Lặp lại bước 1-6 với viewport desktop 1440x900 (cùng checkout session `{id}` hoặc session mới) → cùng kết quả rỗng (xem ảnh `05_payment_page_desktop_compare.png`) → xác nhận bug không phải riêng mobile.

## Kết quả mong đợi (Expected Result)
- Section "Thông tin sản phẩm" hiển thị các Extra khả dụng cho gói Combo Giga: tối thiểu "FPT Play Box 650" (chọn số lượng 0-4), "AccessPointAC1200C" (chọn số lượng 0-3), và 3 nhóm dịch vụ bổ sung (Cảm biến khói Athena, Gói Ultra Fast SA, Gói V.VIP 1/V.VIP 2 — mỗi nhóm chọn tối đa 1).
- Người dùng chọn được Extra + số lượng, giá tiền từng Extra + tổng tiền cập nhật đúng theo lựa chọn.

## Kết quả thực tế (Actual Result)
- Section "Thông tin sản phẩm" trống hoàn toàn trên cả mobile và desktop — không có cách nào để chọn Extra qua UI checkout.
- Vì không chọn được Extra nào, `bundles[0].group_extras` trong response `checkout/get` luôn là mảng rỗng `[]`.
- **Hệ quả:** không thể thực hiện phần lớn yêu cầu test gốc của user (chọn nhiều loại Extra, đổi số lượng, verify đơn giá x số lượng từng Extra, đối chiếu tổng tiền có Extra qua các màn) — tính năng Extra **không dùng được** trên STG hiện tại.

## Đính kèm (Attachments)
- [x] Screenshot: `08_test-runs/vibe/VR-011-2026-07-13/screenshots/04_payment_page_mobile.png` (mobile, section rỗng)
- [x] Screenshot: `08_test-runs/vibe/VR-011-2026-07-13/screenshots/05_payment_page_desktop_compare.png` (desktop, cùng bug)
- [ ] Video
- [x] Log/evidence: raw API response (`packages/get`) + DOM innerHTML ghi trong `08_test-runs/vibe/VR-011-2026-07-13/vibe-log.md`

## Ghi chú (Notes)
- Liên quan chặt với [[BUG-008]] (tổng tiền không khớp giữa các bước) — cả 2 cùng phát hiện trong 1 phiên checkout Combo Giga, cùng gốc dữ liệu pricelist `COMBO.26010013`.
- Chưa xác định được root cause chính xác (thiếu component frontend / feature flag tắt / lỗi mapping response → props / hay do chính sách giá "MKT - Chính sách Combo FPT Play - Test Momo..." không set `group_extras` phù hợp để hiển thị). Cần Dev kiểm tra code render section "Thông tin sản phẩm" trên trang thanh toán.
- Đề xuất: sau khi Dev fix hiển thị, cần bổ sung `/analyze-requirements` chính thức cho module Extra (hiện chưa có REQ/SC nào), rồi generate-tc + vibe-test lại đầy đủ luồng chọn Extra + số lượng + giá tiền như user yêu cầu ban đầu.
- Đã thử cả 2 viewport trong CÙNG 1 checkout session (`0000JP5R2AW0`) để loại trừ khả năng do dữ liệu/session khác nhau — cùng 1 session, đổi viewport, vẫn rỗng ở cả 2 kích thước.
