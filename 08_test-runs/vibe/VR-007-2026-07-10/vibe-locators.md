# Vibe Locators — v1.3 — VR-007 — 2026-07-10

> Bổ sung cho VR-005/VR-006 (cùng module PROMO). Chỉ liệt kê element/hành vi MỚI phát hiện trong VR-007 (full re-run + free-test).

## Element/hành vi mới

| Element/Hành vi | Strategy | Value | Verified |
|------------------|----------|-------|----------|
| Kênh bán select (raw) | css | `#channelSelect` — dùng `.options` qua evaluate để lấy list chính xác khi cascade thay đổi | ✅ |
| Bundle select (raw) | css | `#bundleSelect` | ✅ |
| Package type select (raw) | css | `#packageTypeSelect` | ✅ |
| Inline script init-data | evaluate | `document.body.innerHTML` chứa JSON literal `{"BundleName":...,"Cycles":[{"MonthNumber":...,"ChargeType":...,"TagLine":...,"Benefits":[...]}]}` — **KHÔNG escape khi chứa `<`, `>`, `"` từ Tag line/Nội dung ưu đãi** | ✅ (CRITICAL finding) |
| Edit page với ID không tồn tại | navigate | `/edit/99999` → redirect về danh sách, không lỗi | ✅ |

## 🔴 Ghi chú bảo mật quan trọng cho automation & Dev

- **KHÔNG dùng Tag line/Nội dung ưu đãi chứa `<`, `>`, `"`, `</script>` trong bất kỳ test data automation nào cho tới khi Dev fix lỗi escape** — sẽ làm hỏng vĩnh viễn record đó (xem vibe-report.md).
- Nếu cần test negative-case cho ký tự đặc biệt sau khi Dev fix: dùng record MỚI (không tái sử dụng record production), verify `/edit/{id}` load lại đúng nguyên văn (escaped, hiển thị an toàn) trước khi coi là PASS.
- Record id=21 (STG) hiện ở trạng thái hỏng — automation suite KHÔNG nên tham chiếu ID này.

## Chưa xác nhận (cần theo dõi)

- Gói tính cước/Chu kỳ "disable cho Thiết bị" (SC-PROMO-032/033) — chưa tìm được data thật để verify, mọi gói test đều enable 2 field này (kể cả gói tên "Access Point").
- Kênh bán dropdown có loại trừ nhầm kênh hiện tại của chính record đang sửa hay không — cần test lại trên record sạch.
