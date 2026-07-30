# Vibe Test Report — VR-014 — v1.3 — 2026-07-15

> Platform: web (Playwright MCP)
> Environment: http://ecp-stag.fpt.net/ (admin Product Hub — STG), account Test003@fpt.com
> Scope: Free-test retest module PROMO "Ưu đãi gói bán" theo yêu cầu user ("tối đã điều chỉnh thông tin") — retest BUG-001/BUG-003/BUG-005/BUG-004.
> **Ràng buộc đặc biệt (theo yêu cầu user):** KHÔNG edit record có sẵn — mọi thao tác Sửa chỉ thực hiện trên record MỚI tạo trong phiên này (**id=64**, gói "sky f2" / kênh tongdaiwifi). Không có record nào (id ≤ 63) bị Lưu/ghi đè.

## Summary

| Bug | Kết quả trước (VR-007/008) | Kết quả retest VR-014 | Verdict |
|-----|------------------------------|------------------------|---------|
| **BUG-001** — Stored XSS + hỏng record vĩnh viễn qua /edit/{id} | Open (Critical/P1) | 0 console error trên cả 4 record cũ (21,23,24,25) **và** record mới (id=64) với payload y hệt; JSON init-data nay Unicode-escape `<`/`>` đúng chuẩn | ✅ **FIXED** |
| **BUG-003** — Sửa chỉ Tag line → Cycles bị xoá rỗng | Open (Critical/P1, PLAUSIBLE — mới tái hiện 1 lần) | Retest đúng kịch bản gốc trên record mới: Cycles giữ nguyên (ChargeType/MonthNumber/Benefits), chỉ TagLine đổi | ✅ **FIXED** (nâng từ PLAUSIBLE → CONFIRMED FIXED) |
| **BUG-004** — Danh sách thiếu cột "Loại gói" | Open (Minor/P3, cần BA/QC xác nhận) | Cột "Loại gói" đã xuất hiện đúng vị trí (sau "Gói bán") | ✅ **FIXED** |
| **BUG-005** — Default Gói tính cước rỗng (không phải "Trả trước") | Open (Minor/P3) | Pristine `select.js-charge-type` value vẫn = `""` | ❌ **STILL OPEN** — không nằm trong phạm vi fix đêm qua |

**3/4 bug đã retest = FIXED. 1/4 (BUG-005) vẫn Open, chưa được đụng tới.**

## Locator Coverage

| Pages visited | Elements captured mới | Verified ✅ | Not found ❌ |
|--------------|------------------------|------------|-------------|
| 3 (Danh sách, Tạo mới, Chỉnh sửa) | 9 (bổ sung so với registry cũ VR-005~008) | 9 | 0 |

## Bugs FIXED — xác nhận qua retest

| Bug ID | Fixed at | Evidence |
|--------|----------|----------|
| BUG-001 | VR-014 | 0 console error record 21/23/24/25 (đọc); record mới id=64 an toàn; script init-data Unicode-escape `<`/`>` |
| BUG-003 | VR-014 | `Cycles` giữ nguyên sau khi chỉ sửa Tag line trên record id=64 |
| BUG-004 | VR-014 | Cột "Loại gói" xuất hiện trong header bảng danh sách |

## Bug vẫn Open — cần theo dõi tiếp

| Bug ID | Vẫn lỗi ở | Ghi chú |
|--------|-----------|---------|
| BUG-005 | Form Tạo mới, combobox Gói tính cước | Default pristine = rỗng, mâu thuẫn C-PROMO-016 ("luôn Trả trước") — cần BA/QC chốt lại; KHÔNG thuộc phạm vi các fix đêm qua |

## Free-test khác (không phải trọng tâm, ghi nhận thêm)

- Security headers (CSP/X-Frame-Options/X-Content-Type-Options/HSTS) trên API `get-promotion-content-list`: **vẫn thiếu**, không đổi so với VR-008 — không nằm trong phạm vi retest lần này.

## Dữ liệu test tạo trong phiên (cần biết để tránh nhầm với data thật)

| Record ID | Gói bán | Kênh bán | Mục đích | Có thể xoá/để lại? |
|-----------|---------|----------|----------|---------------------|
| **id=64** | sky f2 | tongdaiwifi | Retest BUG-001 (write-path XSS) + BUG-003 (Cycles wipe) — Tag line hiện tại: `VR014-TEST-BUG003-retest-clean-tagline` | Test artifact của AI, gắn tiền tố `VR014-TEST-` để dễ nhận diện — có thể xoá nếu team muốn dọn STG (hiện chưa có nút Xoá — xem BUG-001 cũ) |

## Recommendation

- **Cập nhật bug-index:** đóng/chuyển trạng thái BUG-001, BUG-003, BUG-004 sang Fixed/Verified (đã cập nhật trong bug reports tương ứng).
- **BUG-005 vẫn cần Dev/BA xử lý** — không nằm trong phạm vi user đã sửa tối qua.
- **Chưa chạy lại toàn bộ 53 TC-MASTER PROMO** — đây là free-test có mục tiêu hẹp (retest bug đã biết). Khuyến nghị `/vibe-test --module PROMO --all` khi có thời gian để đảm bảo không có regression khác từ bản fix đêm qua.
- Record id=64 (test artifact) nên được dọn dẹp bởi team dev/DBA nếu cần môi trường sạch — AI không tự xoá vì UI hiện không có chức năng Xoá.
