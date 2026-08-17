# Email: Thông báo cập nhật Test Case — v1.4 Round 1

> Ghi chú nội bộ (không gửi kèm email): số liệu Trước/Sau lấy trực tiếp từ so sánh 2 file `00_input/v1.4/cũ.xlsx` (bản trước) vs `00_input/v1.4/mới.xlsx` (bản sau) — project chưa có CHANGELOG.md tương ứng nên dùng file Excel gốc làm nguồn. "Login"(cũ) và "FPTID"(mới) được gộp 1 dòng theo xác nhận của user (cùng Mã CN TC_11, cùng Tên chức năng "Login" ở cả 2 file → đổi tên module, không phải xóa+thêm). Ngày bắt đầu/kết thúc Round 1 chưa xác nhận được (Test Plan v1.0 để TBD, chưa có Test Plan riêng v1.4) → để placeholder, cần điền tay trước khi gửi.

---

To: `TaiTT13`
Cc: `[PO nếu có]; [QC khác trong team]`
Subject: **[ecp] Thông báo cập nhật Test Case v1.4 — Round 1 — Đề nghị xác nhận**

Dear anh/chị,

Trong quá trình chạy **Round 1 (`[ngày bắt đầu]` → `[ngày kết thúc round]`)**, QC cần cập nhật lại một số Test Case của bộ **TC-MASTER v1.4**. QC gửi thông báo này để anh/chị nắm và **xác nhận (confirm)** trước khi QC tiếp tục thực thi, tránh lệch số liệu Pass/Fail/Coverage khi tổng hợp report cuối Round.

### 1. Tóm tắt thay đổi

| Mã CN | Tên Sheet | Function | Trước | Sau | Chênh lệch |
|---|---|---|---|---|---|
| TC_01 | Cms_LDP → CMS_LDP | Landing Page (LDP) | 235 | 210 | -25 |
| TC_02 | CMS_Cấu hình thông tin hay | CMS_Cấu hình thông tin hay | 15 | 0 | -15 |
| TC_03 | Người dùng | Người dùng | 73 | 0 | -73 |
| TC_04 | Phân quyền tính năng | Phân quyền tính năng | 25 | 0 | -25 |
| TC_02 | LDP_Camera | Hiển thị LDP trên kênh — Template Camera AI (Channel Render) | 53 | 53 | 0 |
| TC_03 | LDP_Campaign | Hiển thị LDP trên kênh — Template Campaign Wi-Fi 7 (Channel Render) | 53 | 58 | +5 |
| TC_04 | LDP_Internet | Hiển thị LDP trên kênh — Template Internet (Channel Render) | 57 | 64 | +7 |
| TC_05 | LDP_SA | Hiển thị LDP trên kênh — Template SA/FPT Play (Channel Render) | 66 | 64 | -2 |
| TC_06 | LDP_Thu Lead SA | Hiển thị LDP trên kênh — Template Thu Lead (Channel Render) | 47 | 44 | -3 |
| TC_09 | Phòng giao dịch | Phòng giao dịch (Store Locator) | 52 | 0 | -52 |
| TC_11 | Login → FPTID | Login | 9 | 9 | 0 |

**Tổng:** 685 TC → 502 TC (**-183 TC**).

*Lưu ý: ngoài các thay đổi làm đổi số lượng ở trên, còn có một số TC được cập nhật lại nội dung (steps/expected/data) nhưng **không** làm thay đổi tổng số TC của sheet (vd sheet Login → FPTID: nội dung/tên đổi nhưng tổng số TC giữ nguyên 9).*

### 2. Nguyên nhân thay đổi

☑ **CR (Change Request)** phát sinh trong quá trình test — nghiệp vụ/yêu cầu thay đổi so với lúc gen TC ban đầu.

☐ **Thay đổi theo giải pháp fix bug** — sau khi Dev fix bug phát sinh trong Round test, hướng giải quyết/luồng xử lý thực tế khác với thiết kế ban đầu → phải cập nhật lại TC cho đúng hành vi hệ thống.

☐ **Khác:** `[ghi rõ lý do]`

### 3. Đề nghị

QC đề nghị anh/chị **PM `[Tên PM]`** và **BA `[Tên BA]`** xác nhận các thay đổi trên trước **`13/08/2026`** để QC:
- Chốt lại TC-MASTER v1.4 phiên bản mới nhất làm nguồn tham chiếu duy nhất cho phần còn lại của Round 1.
- Cập nhật số liệu tổng quan (tổng TC, % coverage) trong report cuối Round cho khớp.

Nếu không có phản hồi trước hạn trên, QC sẽ mặc định các thay đổi được chấp nhận và tiếp tục theo nội dung đã cập nhật.

File đính kèm:
- `mới.xlsx` (TC-MASTER v1.4 bản mới nhất)
- `[tên file CHANGELOG]` — chi tiết từng dòng thay đổi (nếu có)

Best regards,
`[Tên QC gửi mail]` – QC Team
