# Template Email: Thông báo cập nhật Test Case trong quá trình Test

**Mục đích:** Gửi PM/BA/team dự án khi TC-MASTER bị thay đổi **trong lúc đang chạy Round test** (nội dung TC, hoặc thêm/xóa TC → đổi tổng số TC/sheet), để **PM/BA xác nhận (confirm)** thay đổi là hợp lệ trước khi QC tiếp tục.

**Cách dùng (khi điền tay):** Thay các trường trong `[ ]` bằng dữ liệu thực tế. Số liệu trước/sau lấy từ CHANGELOG.md của sheet/fragment bị ảnh hưởng. Tick `[x]` vào đúng nguyên nhân — có thể tick nhiều nguyên nhân nếu 1 lần cập nhật gộp nhiều đợt thay đổi. Khi dùng qua skill `/notify-tc-change`, các trường này được điền tự động — xem `references/generate.md`.

---

To: `[PM]; [BA]`
Cc: `[PO nếu có]; [QC khác trong team]`
Subject: **[<Tên dự án>] Thông báo cập nhật Test Case <version> — Round <N> — Đề nghị xác nhận**

Dear anh/chị,

Trong quá trình chạy **Round <N> (<ngày bắt đầu> → <ngày kết thúc round>)**, QC cần cập nhật lại một số Test Case của bộ **TC-MASTER <version>**. QC gửi thông báo này để anh/chị nắm và **xác nhận (confirm)** trước khi QC tiếp tục thực thi, tránh lệch số liệu Pass/Fail/Coverage khi tổng hợp report cuối Round.

### 1. Tóm tắt thay đổi

| Mã CN | Tên Sheet | Function | Trước | Sau | Chênh lệch |
|---|---|---|---|---|---|
| [FR-XX] | [Tên sheet] | [Tên chức năng] | [ ] | [ ] | [+/- ] |

*Lưu ý: ngoài các thay đổi làm đổi số lượng ở trên, còn có một số TC được cập nhật lại nội dung (steps/expected/data) nhưng **không** làm thay đổi tổng số TC của sheet.*

### 2. Nguyên nhân thay đổi

☐ **CR (Change Request)** phát sinh trong quá trình test — nghiệp vụ/yêu cầu thay đổi so với lúc gen TC ban đầu.

☐ **Thay đổi theo giải pháp fix bug** — sau khi Dev fix bug phát sinh trong Round test, hướng giải quyết/luồng xử lý thực tế khác với thiết kế ban đầu → phải cập nhật lại TC cho đúng hành vi hệ thống.

☐ **Khác:** `[ghi rõ lý do]`

### 3. Đề nghị

QC đề nghị anh/chị **PM `[Tên PM]`** và **BA `[Tên BA]`** xác nhận các thay đổi trên trước **`[dd/mm/yyyy]`** để QC:
- Chốt lại TC-MASTER <version> phiên bản mới nhất làm nguồn tham chiếu duy nhất cho phần còn lại của Round <N>.
- Cập nhật số liệu tổng quan (tổng TC, % coverage) trong report cuối Round cho khớp.

Nếu không có phản hồi trước hạn trên, QC sẽ mặc định các thay đổi được chấp nhận và tiếp tục theo nội dung đã cập nhật.

File đính kèm:
- `[tên file TC-MASTER bản mới nhất]`
- `[tên file CHANGELOG]` — chi tiết từng dòng thay đổi (nếu có)

Best regards,
`[Tên QC gửi mail]` – QC Team
