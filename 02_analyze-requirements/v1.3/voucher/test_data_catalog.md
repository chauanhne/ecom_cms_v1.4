# Test Data Catalog — v1.3 / module VOU (Auto Voucher Checkout)

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) cho module VOU.
> **req_notation:** DOC-v1.3-02 dùng `UCn · AC-0x`; DOC-v1.3-03 dùng `§section`. Nguồn ghi theo đó.
> **Structure-lock:** 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |`.

## Module VOU — Auto Voucher Checkout (DOC-v1.3-02, DOC-v1.3-03)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tài khoản KH (login) | Đã đăng nhập, có hồ sơ KH trên QLCS | Chưa login (→ không lấy được list EVC) | — | DOC-v1.3-02 §UC1 Pre-condition |
| Số EVC hợp lệ của KH (N) | N ≥ 1 (VD N=3) — auto-apply chạy | N = 0 / list rỗng (→ không apply, giá gốc, không lỗi) | **N=0 (chặn auto), N=1 (apply ngay), N≥2 (chọn max DiscountVAT); badge N=0 ẩn/"0" — C-VOU-007** | DOC-v1.3-02 §UC1 AC-01/02 · TC_VOU.3/7 |
| voucherCode (EVC) | Mã EVC còn hiệu lực + còn quota (VD 1TRIEU3CAM) | Mã hết hạn / hết quota (→ Recheck result≠1, không apply) | — | DOC-v1.3-03 §III.6 · TC_VOU.11 |
| DiscountVAT | Số tiền giảm đã gồm VAT, > 0 (VD -500.000đ) | null / 0 (không đủ tiêu chí chọn best) | **Khi nhiều EVC: chọn DiscountVAT lớn nhất; 2 EVC cùng DiscountVAT (tie-break — chưa đặc tả)** | DOC-v1.3-02 §A.V + §UC1 AC-01/04 |
| Recheck result | 1 = hợp lệ (→ apply / tạo order) | 0 = hết quota/không hợp lệ (→ không apply, remove, giá gốc); -1 = lỗi hệ thống (→ không apply / giữ EVC + retry) | **{1, 0, -1} — mapping cần chốt C-VOU-009 (TC_VOU.19 ghi nhầm 1=lỗi)** | DOC-v1.3-02 §UC1 AC-03 · TC_VOU.17/18/19 |
| hasManualVoucher | false = chưa có / chỉ auto (CO tự auto-apply) | true = có ≥1 manual (CO không tự auto, chờ FE) | **false + "user vừa chủ động bỏ" ⇒ KHÔNG auto-apply (≠ false thường) — C-VOU-010** | DOC-v1.3-02 §B.II + §UC4 AC-03 |
| Context checkout (gói + PTTT + địa chỉ) | Đầy đủ 3 thành phần hợp lệ | Thiếu/đổi thành phần → voucher có thể invalid | **Đổi context → voucher cũ giữ (valid) / remove (invalid)** | DOC-v1.3-02 §A.V + §UC2/UC3 |
| PTTT (voucher ràng buộc) | PTTT khớp điều kiện voucher (VD COD cho voucher COD) | PTTT không match (VD Momo cho voucher COD-only) | **[BLOCKED C-VOU-002]** xử lý mismatch chưa rõ | DOC-v1.3-03 §VI M04 / Note N4 · TC_VOU.29 |
| Voucher type (tab) | "Mã giảm giá" (giảm tiền trực tiếp) / "Ưu đãi" (tặng camera/tháng) | — | — | DOC-v1.3-03 §III.4.1 |
| Số voucher chọn (manual) | 1 voucher (radio) | (nếu cho nhiều → checkbox) | **[BLOCKED C-VOU-004]** 1 vs nhiều chưa chốt | DOC-v1.3-03 §VI M03 / §III.4.2 |
| Nội dung điều kiện (Content1–6) | ≥1 content không rỗng → hiển thị Content1→6 bỏ qua rỗng | Tất cả Content1–6 rỗng → "Không có thông tin điều kiện" (text chờ C-VOU-008) | **0 content (empty msg) ↔ đủ 6 content (thứ tự đúng)** | DOC-v1.3-03 §III.6.1 · TC_VOU.13/14 |
| expiredDate (hiển thị) | Định dạng dd/MM/yyyy (VD 30.08.2025) | Định dạng sai / null | — | DOC-v1.3-03 §III.4.2 · TC_VOU.9 |
| Ghi chú địa chỉ (Textarea) | ≤ 50 ký tự | > 50 ký tự (→ chặn theo placeholder) | **50 ký tự (hợp lệ), 51 (chặn)** | DOC-v1.3-03 §II.2.3 STT 8 (placeholder "tối đa 50 ký tự") |
| Viewport (mobile) | ≤ 768px → sticky bottom bar | — | **768px (boundary mobile/desktop)** | DOC-v1.3-03 §II.3 · TC_VOU.27 |
| Apply request `source` | "auto" (auto-apply) / "manual" (user chọn) — chờ xác nhận | enum sai | **[BLOCKED C-VOU-006]** giá trị chính xác chờ Dev | DOC-v1.3-02 §A.V · TC_VOU.6 |

## Ghi chú chung
- Giá trị "master data" (danh sách EVC, DiscountVAT, quota, điều kiện áp dụng) là **dữ liệu QLCS phụ thuộc môi trường** — phải seed/confirm giá trị thực khi vibe-test/automation (xem [[C-VOU-011]]).
- Để test đủ luồng cần seed tối thiểu các EVC: (1) ≥2 EVC hợp lệ khác DiscountVAT (chọn best), (2) 1 EVC hết quota (Recheck=0), (3) 1 EVC kích hoạt lỗi hệ thống (Recheck=-1), (4) 1 EVC ràng buộc PTTT=COD, (5) 1 EVC hết hạn, (6) 1 EVC không có content điều kiện.
- Boundary values (in **đậm**) là ứng viên BVA/EP cho generate-tc: N voucher {0,1,≥2}; Recheck result {1,0,-1}; hasManualVoucher × "userRemoved" matrix; Ghi chú 50/51; viewport 768.

### Quy ước cell
- **Valid/Invalid/Boundary** theo template. `→` = hệ quả; `⟷` = quan hệ 2 chiều; `[BLOCKED C-xxx]` = chờ clarification.
