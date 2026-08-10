# Test Data Catalog — v1.4 / module CMS_LDP_CHANNEL

> Tách 2026-08-07. Dữ liệu cần chuẩn bị **trên CMS admin** trước khi kiểm tra kênh — module này không nhập liệu, chỉ đối chiếu output.

## 1. Điều kiện tiên quyết
| # | Điều kiện | Ghi chú |
|---|-----------|---------|
| 1 | LDP đã tạo bằng đúng template cần kiểm và **đã publish** (trạng thái "Đang chạy") | Trạng thái Nháp/Hết hạn không render ra kênh → không kiểm được |
| 2 | Mọi section của template đã được nhập **dữ liệu nhận dạng được** (không để trống, không để placeholder) | Nếu để trống thì không phân biệt được "render sai" vs "không có data" |
| 3 | Có **URL Route** của LDP để mở trên kênh | Lấy từ màn admin (`cms_ldp/` REQ-LDPCH tương ứng REQ-LDP-012 bộ admin) |
| 4 | Thiết bị/viewport: **Desktop** + **Mobile thật hoặc emulator** | Mọi SC đều tách 2 case Web/Mobile |

## 2. Bộ dữ liệu theo chiều kiểm thử
| Chiều | Dữ liệu cần set trên CMS | Dùng cho REQ |
|-------|--------------------------|--------------|
| **Data Accuracy** | Giá trị **duy nhất, dễ nhận dạng** cho từng field của từng section (vd gắn hậu tố `-CH01`, `-CH02`…) để đối chiếu 1-1 CMS ↔ kênh | REQ-LDPCH-001 / 005 / 009 |
| **Long Content** | Chuỗi dài bất thường ở mọi field text tự do (khuyến nghị **255 ký tự** = maxlength toàn cục theo `C-CMS-014`), gồm cả từ đơn không dấu cách để test wrap/overflow | REQ-LDPCH-002 / 006 / 010 |
| **Tương tác UI** | Đủ số lượng item để control kích hoạt: carousel ≥3 card · pagination ≥2 trang (vd Awards 1/3) · tab ≥2 tab · modal so sánh có ≥2 cột | REQ-LDPCH-003 / 007 / 011 |
| **CTA** | Mỗi vị trí CTA set **URL khác nhau, phân biệt được** (vd `?cta=hero`, `?cta=sticky`) để biết click đúng nút nào | REQ-LDPCH-004 / 008 / 012 |

## 3. Ảnh baseline
| Template | DOC | Vai trò |
|---|---|---|
| Camera AI | `DOC-v1.4-06` (WEB + MOBILE) | baseline **cấu trúc/bố cục**, KHÔNG phải giá trị chuẩn — data trong ảnh là data mẫu |
| Campaign Wi-Fi 7 | `DOC-v1.4-07` | như trên |
| Internet | `DOC-v1.4-08` | như trên |

> ⚠️ **Nguyên tắc đã chốt (C-CMS-018, 2026-07-23 (4)):** ảnh UI chỉ dùng làm baseline cấu trúc. **KHÔNG** lấy giá trị trong ảnh làm expected result — expected luôn là "khớp với dữ liệu vừa set trên CMS".
