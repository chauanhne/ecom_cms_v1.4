# Test Data Catalog — v1.4 (module FPTID)

> Tạo bởi: analyze-requirements. Dữ liệu test (valid / invalid / boundary) per module, trích từ tài liệu gốc **theo đúng ký hiệu của DOC dự án**. Input cho generate-tc (BVA/EP/...).
>
> **Structure-lock:** giữ nguyên 5 cột `| Field | Valid | Invalid | Boundary | Nguồn |` cho mọi module. KHÔNG đổi cột.

## Module FPTID — Đăng nhập/Đăng xuất qua FPT ID (DOC-v1.4-17)

| Field | Valid | Invalid | Boundary | Nguồn |
|-------|-------|---------|----------|-------|
| Tài khoản FPT ID dùng để đăng nhập | 2 tài khoản FPT ID hợp lệ, KHÁC nhau (Account A, Account B) — dùng để verify profile hiển thị đúng + verify không dính cache khi đổi tài khoản (SC-FPTID-002/006) | N/A — form nhập tài khoản/mật khẩu thuộc màn hình login FPT ID, hệ thống NGOÀI phạm vi kiểm thử ecp (theo chỉ đạo PM "không cần quan tâm giao diện") | Không áp dụng | DOC-v1.4-17 §Chat PM |
| Trạng thái session (đăng nhập/chưa đăng nhập) | Đã đăng nhập (Account A hoặc B) / Chưa đăng nhập | Không áp dụng (đây là trạng thái derive từ hành động, không phải input field) | Không áp dụng | DOC-v1.4-17 §Chat PM |
| Thao tác reload/back sau khi đăng nhập hoặc đăng xuất | F5 reload trang bất kỳ trên site / bấm nút Back trình duyệt | Không áp dụng | Không áp dụng | DOC-v1.4-17 §Chat PM |

## Ghi chú chung
- Module FPTID **không có input form nào thuộc phạm vi kiểm thử ecp** — toàn bộ form đăng nhập (username/password/OTP...) thuộc màn hình FPT ID, hệ thống ngoài, PM chỉ định rõ "không cần quan tâm giao diện". Vì vậy bảng trên không có cột Invalid/Boundary cho field xác thực — khác các module khác trong project.
- 2 tài khoản test (Account A/B) là "master data" phụ thuộc môi trường FPT ID thật — cần QC/BA cung cấp tài khoản test cụ thể trước khi vibe-test/automation (xem RISK-FPTID-01).
- Boundary values (in **đậm**) là ứng viên chính cho BVA ở generate-tc — module này hiện KHÔNG có field nào có boundary rõ ràng (không phải form nhập liệu văn bản/số).

### Quy ước cell (giữ nhất quán)
- **Valid:** `value (mô tả)`.
- **Invalid:** `value (→ hệ quả/MSG)` — dự án không có mã MSG → ghi mô tả hệ quả.
- **Boundary:** **bold** giá trị biên + (hợp lệ/chặn).
- **Nguồn:** `req_notation: none` → dùng `DOC-ID §section`.
