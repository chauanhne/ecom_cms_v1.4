# MEMORY — Analyze Requirements Output — v1.0

> Tạo bởi: skill analyze-requirements
> Cập nhật lần cuối: 2026-06-20 — INIT analysis từ ECP_tongdaiwifi.xlsx
> Parent version: — version đầu tiên

## 0. Version Context
- **Version:** v1.0
- **Parent:** — (version đầu tiên)
- **Delta type:** Major (baseline)
- **Input folder:** 00_input/v1.0/
- **Shared docs applied:** Không
- **Analysis mode:** INIT

## 1. Project Overview
- **Dự án:** ecp — luồng đăng ký dịch vụ FPT Telecom (UltraFast, Internet, AP, Camera) + checkout/thanh toán trên web.
- **Mô tả:** Người dùng chọn gói tại màn chi tiết → checkout (nhập thông tin cá nhân/địa chỉ lắp đặt, chọn PTTT COD/Online) → hoàn tất đơn hàng. "Rule common" là tập rule validation + PTTT + popup convert địa chỉ hành chính cũ dùng chung cho cả 4 luồng. Hệ thống tích hợp tool QLCS (quản lý chính sách giá) và API chính sách theo địa chỉ.
- **Môi trường:** STG — URL: TBD (07_environments/environments.md)

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.0-01 | ECP_tongdaiwifi.xlsx | Spec (Excel, 6 sheet) | 2026-06-20 | Analyzed | COMMON, UF, INET, AP, CAM |

> Cấu trúc DOC-v1.0-01: sheet "Rule common", "Đăng ký UltraFast", "Đăng ký internet", "Đăng ký AP", "Đăng ký camera", "Data test". Không đánh số FR/VR (req_notation: none) — traceability theo `sheet · row`.

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| COMMON | DOC-v1.0-01 | 9 | 27 | 27 | 0 | 0 | 0 | 16 | 8 | 3 | High |
| UF | DOC-v1.0-01 | 5 | 8 | 8 | 0 | 0 | 0 | 6 | 1 | 1 | Medium |
| INET | DOC-v1.0-01 | 10 | 15 | 15 | 0 | 0 | 0 | 12 | 3 | 0 | High |
| AP | DOC-v1.0-01 | 6 | 9 | 9 | 0 | 0 | 0 | 7 | 2 | 0 | Medium-High |
| CAM | DOC-v1.0-01 | 6 | 9 | 9 | 0 | 0 | 0 | 7 | 2 | 0 | Medium |
| **Tổng** | | **36** | **68** | **68** | 0 | 0 | 0 | **48** | **16** | **4** | |

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-COMMON-001 | Họ tên hợp lệ | COMMON | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-002 | Họ tên bỏ trống → lỗi bắt buộc | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-003 | Họ tên sai định dạng | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-004 | Họ tên boundary 100 ký tự | COMMON | DOC-v1.0-01 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-005 | Icon x clear textbox | COMMON | DOC-v1.0-01 | P3 | UI | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-006 | SĐT hợp lệ | COMMON | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-007 | SĐT bỏ trống → lỗi bắt buộc | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-008 | SĐT sai định dạng | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-009 | SĐT boundary 10 số | COMMON | DOC-v1.0-01 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-010 | Tỉnh/TP bỏ trống → lỗi | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-011 | Tỉnh/TP search + load cấp dưới | COMMON | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-012 | Phường/Xã bỏ trống → lỗi | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-013 | Phường/Xã → API chính sách giá không đổi | COMMON | DOC-v1.0-01 | P1 | Integration | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-014 | Phường/Xã → API chính sách giá thay đổi | COMMON | DOC-v1.0-01 | P1 | Integration | NEW | ✅ | ⏳ | — |
| SC-COMMON-015 | Địa chỉ không có chính sách → về homepage | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-016 | Tên đường bỏ trống → lỗi | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-017 | Tên đường search theo Phường/Xã | COMMON | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-018 | Số nhà bỏ trống → lỗi | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-019 | Số nhà boundary 50 ký tự | COMMON | DOC-v1.0-01 | P2 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-020 | Ghi chú optional, boundary 100 | COMMON | DOC-v1.0-01 | P3 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-021 | PTTT COD → hoàn tất chưa thanh toán | COMMON | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-COMMON-022 | PTTT Online thành công → đã thanh toán | COMMON | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | 🚫 Blocked | 2026-06-20 |
| SC-COMMON-023 | PTTT Online hủy/back → disable trừ PTTT | COMMON | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-COMMON-024 | Popup convert 3→2 cấp thành công → enable Xác nhận | COMMON | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-025 | Popup convert thất bại → disable Xác nhận | COMMON | DOC-v1.0-01 | P2 | Business Rule | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-COMMON-026 | Popup Xác nhận → load dropdown ngoài | COMMON | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-027 | Popup icon X tắt | COMMON | DOC-v1.0-01 | P3 | UI | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-COMMON-028 | Block TT lắp đặt/khách hàng mirror | COMMON | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ⏳ | — |
| SC-COMMON-029 | Block TT thanh toán load SPDV + số tiền | COMMON | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ⏳ | — |
| SC-UF-001 | Chọn chu kỳ + Mua ngay → checkout đúng | UF | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-UF-002 | Block SPDV load đúng | UF | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-UF-003 | PTTT chỉ Online (no COD) theo QLCS | UF | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-UF-004 | btn Thanh toán: thiếu trường bắt buộc | UF | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-UF-005 | btn Thanh toán: chính sách hết active | UF | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ⏳ | — |
| SC-UF-006 | btn Thanh toán: data hợp lệ → luồng thanh toán | UF | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-UF-007 | Cần thanh toán load đúng (trừ voucher) | UF | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-UF-008 | Navigation: Logo/Quay lại/Terms | UF | DOC-v1.0-01 | P3 | UI | NEW | ✅ | ⏳ | — |
| SC-INET-001 | Đăng ký ngay → checkout 3 bước | INET | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-002 | B1 nhập cá nhân + địa chỉ lắp đặt | INET | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-003 | B1 link Địa chỉ trước sáp nhập → popup | INET | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-INET-004 | B1 Block TT lắp đặt load theo cá nhân/địa chỉ | INET | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-005 | B1 TT thanh toán: giá 1 tháng đổi theo địa chỉ | INET | DOC-v1.0-01 | P1 | Integration | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-006 | btn Tiếp tục: thiếu trường → chặn | INET | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-007 | btn Tiếp tục: hợp lệ → B2 | INET | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-008 | B2 Trả sau → chỉ phí lắp đặt | INET | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-009 | B2 Trả trước → phí dịch vụ + lắp đặt | INET | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-INET-010 | B2 PTTT đầy đủ Online + COD | INET | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-011 | B2 Quay lại giữ data B1 | INET | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-012 | B2 btn Thanh toán validate | INET | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-INET-013 | B3 COD → hoàn tất chưa thanh toán | INET | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-INET-014 | B3 Online success → đã thanh toán | INET | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | 🚫 Blocked | 2026-06-20 |
| SC-INET-015 | B3 Online fail → về thanh toán disable | INET | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-AP-001 | Chọn SL + Mua ngay → so sánh số tiền chi tiết vs checkout | AP | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-AP-002 | Block SPDV load đúng (tên/SL/số tiền) | AP | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-AP-003 | TT cá nhân (họ tên, SĐT) | AP | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-AP-004 | Địa chỉ lắp đặt + label giao hàng 3-7 ngày | AP | DOC-v1.0-01 | P2 | UI | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-AP-005 | PTTT COD + Online | AP | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-AP-006 | btn Thanh toán validate + Cần thanh toán | AP | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-AP-007 | B3 COD → hoàn tất chưa thanh toán | AP | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-AP-008 | B3 Online success → đã thanh toán | AP | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | 🚫 Blocked | 2026-06-20 |
| SC-AP-009 | B3 Online fail → về thanh toán disable | AP | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-CAM-001 | Chọn chu kỳ + SL + Mua ngay → checkout đúng | CAM | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-CAM-002 | Block SPDV load đúng (tên/chu kỳ/SL/số tiền) | CAM | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-CAM-003 | TT cá nhân (SĐT) | CAM | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-CAM-004 | Địa chỉ lắp đặt + link địa chỉ cũ | CAM | DOC-v1.0-01 | P2 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-CAM-005 | PTTT COD + Online | CAM | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-CAM-006 | btn Thanh toán validate + Cần thanh toán | CAM | DOC-v1.0-01 | P1 | Business Rule | NEW | ✅ | ✅ PASS | 2026-06-20 |
| SC-CAM-007 | B3 COD → hoàn tất chưa thanh toán | CAM | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |
| SC-CAM-008 | B3 Online success → đã thanh toán | CAM | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | 🚫 Blocked | 2026-06-20 |
| SC-CAM-009 | B3 Online fail → về thanh toán disable | CAM | DOC-v1.0-01 | P1 | Functional | NEW | ✅ | ⚠️ Partial | 2026-06-20 |

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

> 1 block per REQ. Scenario quotes (Given/When/Then justification) ở `test_scenario_map.md`; mỗi SC trace về REQ tương ứng (xem `requirement_traceability.md`).

#### REQ-COMMON-001 — Trường Họ tên (validation)

**Source Quote:**
> "Họ tên — Nhập tối đa 100 ký tự
> Bắt buộc nhập -> không nhập báo lỗi "Vui lòng nhập họ tên." + border đỏ trường này
> Sai định dạng báo lỗi: "Họ tên không hợp lệ."+border đỏ textbox. Định dạng đúng: chỉ cho phép chữ không cho phép số, ký tự
> Khi nhập data bất kỳ -> hiện icon x cuối textbox -> click icon x -> xóa data đã nhập đi"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 2 (STT 1.0 Họ tên)`

**Analyst Note:** Field bắt buộc, max 100 ký tự, chỉ chữ (không số/ký tự đặc biệt). Có icon clear (x) khi có data. Định nghĩa "chữ" chưa rõ có gồm dấu cách + tiếng Việt có dấu → xem C-COMMON-002.

#### REQ-COMMON-002 — Trường Số điện thoại (validation)

**Source Quote:**
> "Số điện thoại — Nhập tối đa 10 chữ số
> Bắt buộc nhập -> không nhập báo lỗi "Vui lòng nhập số điện thoại." + border đỏ trường này
> Sai định dạng báo lỗi: "Số điện thoại không hợp lệ."+border đỏ textbox. Định dạng đúng: phải đúng 10 số, bắt đầu =0
> Khi nhập data bất kỳ -> hiện icon x cuối textbox -> click icon x -> xóa data đã nhập đi"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 3 (STT 2.0 Số điện thoại)`

**Analyst Note:** Bắt buộc, đúng 10 chữ số, bắt đầu bằng 0. Sai → "Số điện thoại không hợp lệ.". Có icon clear. Chưa rõ có validate đầu số nhà mạng VN → xem C-COMMON-003.

#### REQ-COMMON-003 — Dropdown Tỉnh/Thành phố

**Source Quote:**
> "Tỉnh/Thành phố — Dropdown
> Bắt buộc chọn - >Không chọn báo lỗi: "Vui lòng chọn tỉnh/thành phố." + border đỏ trường này
> Click vào hiển thị danh sách tỉnh thành tại việt nam theo cấu trúc mới , có hỗ trợ textbox search và cho phép search contain
> Chọn tỉnh load thêm trường Phường/Xã, Tên đường"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 4 (STT 3.0 Tỉnh/Thành phố)`

**Analyst Note:** Dropdown bắt buộc, danh sách tỉnh theo "cấu trúc mới" (sau sáp nhập đơn vị hành chính), search contain. Chọn tỉnh → load cascade Phường/Xã + Tên đường.

#### REQ-COMMON-004 — Dropdown Phường/Xã + API chính sách giá

**Source Quote:**
> "Phường/Xã — Dropdown
> Bắt buộc chọn - >Không chọn báo lỗi: "Vui lòng chọn phường/xã." + border đỏ trường này
> Click vào hiển thị danh sách Phường/Xã theo tỉnh thành đã chọn -> theo cấu trúc mới , có hỗ trợ textbox search và cho phép search contain
> - Sau khi chọn Phương xã sẽ gọi api chính sách kiểm tra lại giá (kiểm tra chính sách theo Tỉnh/Thành phố, Phường xã đã nhập)
>  + nếu giá không thay đổi: giữ nguyên giá tại Tạm tính
>  + nếu giá thay đổi:cập nhật lại giá tại Tạm tính
>  + nếu địa chỉ không có chính sách hiển thị thông báo (bổ sung sau)-> đồng thời đẩy KHTN -> Tắt thông báo quay về homepage (không cho qua bước thanh toán)"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 5 (STT 4.0 Phường/Xã)`

**Analyst Note:** Chọn Phường/Xã → gọi API chính sách giá theo (Tỉnh, Phường/Xã). 3 nhánh: giá không đổi (giữ Tạm tính) / giá đổi (cập nhật Tạm tính) / không có chính sách → thông báo (nội dung ✅ đã chốt 2026-07-06 — xem C-COMMON-001 RESOLVED, dialog "Chưa hỗ trợ chính sách!") + đẩy KHTN (cơ chế backend chưa rõ → C-COMMON-004, non-blocking) + về homepage chặn checkout.

#### REQ-COMMON-005 — Dropdown Tên đường

**Source Quote:**
> "Tên đường — Dropdown
> Bắt buộc chọn - >Không chọn báo lỗi: "Vui lòng chọn tên đường."+ border đỏ trường này
> Click vào hiển thị danh sách Tên đường theo Phường/Xã đã chọn -> theo cấu trúc mới , có hỗ trợ textbox search và cho phép search contain"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 6 (STT 5.0 Tên đường)`

**Analyst Note:** Dropdown bắt buộc, danh sách theo Phường/Xã đã chọn, search contain. Cascade level 3 của địa chỉ.

#### REQ-COMMON-006 — Trường Số nhà

**Source Quote:**
> "Số nhà — Textboxt
> Nhập tối đa 50 ký tự
> Bắt buộc nhập -> không nhập báo lỗi "Vui lòng nhập số nhà." + border đỏ trường này
> Số nhà cho nhập ký tự bất kỳ
> Khi nhập data bất kỳ -> hiện icon x cuối textbox -> click icon x -> xóa data đã nhập đi"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 7 (STT 6.0 Số nhà)`

**Analyst Note:** Textbox bắt buộc, max 50 ký tự, cho nhập ký tự bất kỳ (khác Họ tên — chỉ chữ). Có icon clear.

#### REQ-COMMON-007 — Trường Ghi chú

**Source Quote:**
> "Ghi chú — textarea
> Nhập tối đa 100 ký tự
> Không bắt buộc nhập
> Số nhà cho nhập ký tự bất kỳ"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 8 (Ghi chú)`

**Analyst Note:** Textarea optional, max 100 ký tự, ký tự bất kỳ. (Doc copy nhầm "Số nhà cho nhập" — hiểu là Ghi chú cho nhập ký tự bất kỳ.)

#### REQ-COMMON-008 — Phương thức thanh toán (COD / Online)

**Source Quote:**
> "Phương thức thanh toán — Phân thành Luồng chính: COD và online
> + COD: Thanh toán khi triển khai
>  Khi chọn PTTT này và click btn Thanh toán -> điều hướng qua màn hình hoàn tất đơn hàng với trạng thái chưa thành toán(bước hoàn tất đơn hàng màu xanh lá) ==>Luồng hậu kỳ tạo HĐ và đẩy khoản thu vào phiếu thi công (PTC)
> + Online: Thẻ ATM, Ví momo, Thanh toán bằng VietQR, Chuyển khoản nhanh, Ví Zalopay, Thẻ tín dụng (Luồng như nhau) - >Click button thanh toán sẽ điều hướng qua đúng màn hình thanh toán của bên thứ 3 => Người dùng thực hiện thanh toán và hệ thông kiểm tra tín hiệu thanh toán tự động
>  1. Thanh toán thành công -> điều hướng lại màn hình hoàn tất đơn hàng với trạng thái đã thanh toán(bước hoàn tất đơn hàng màu xanh lá)==> Luồng hậu kỳ tạo HĐ không đẩy khoản thu vào phiếu thi công (PTC)
>  2. Hủy thanh toán tù kênh thứ 3 hoặc back về -> Quay về màn hình thanh toán. Lúc này chỉ được thay đổi PTTT các thông tin còn lại bị disable"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 13 (STT 3.0 Phương thức thanh toán) · cột Ghi chú: "Thẻ ATM, Visa có thể nhập thông tin thẻ và test thanh toán trực tiếp trên web, các phương thức thanh toán online khác phải mở app khác trên mobile mới thanh toán được"`

**Analyst Note:** 2 luồng PTTT. COD → hoàn tất "chưa thanh toán" + đẩy khoản thu vào PTC. Online (ATM/momo/VietQR/CK nhanh/Zalopay/thẻ tín dụng — luồng giống nhau) → cổng bên thứ 3: success → "đã thanh toán" (không đẩy PTC); hủy/back → về màn thanh toán, chỉ đổi PTTT, còn lại disable. Lưu ý test: chỉ ATM/Visa nhập & test trực tiếp trên web; PTTT online khác cần app mobile.

#### REQ-COMMON-009 — Popup Địa chỉ hành chính cũ (convert 3 cấp → 2 cấp)

**Source Quote:**
> "popup Địa chỉ hành chính cũ — Gồm tên popup Địa chỉ hành chính cũ
> - icon X: click vào tắt popup up
> + Dropdown chọn tỉnh/Thành phố
> + Dropdown chọn Quận huyện
> + Dropdown chọn phường xã
> + Dropdown chọn tên đường
> ** các dropdown này đầy đủ chức năng như dropdown bên ngoài
> Sau khi chọn đẩy đủ 4 trường trên hiển thị thêm field <Địa chỉ hành chính mới:<giá trị convert từ thông tin đã chọn>>
> - Button Xác nhận
> + Mặc định disalbe
> + Enable khi convert địa chỉ thành công từ 3 cấp sang 2 cấp, vẫn disalbe khi convert không thành công
> + Click btn Xác nhận thì các dropdown địa chỉ bên ngoài sẽ load theo data tại Địa chỉ hành chính mới"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 14 (popup Địa chỉ hành chính cũ)`

**Analyst Note:** Popup nhập địa chỉ cũ 4 cấp (Tỉnh > Quận/Huyện > Phường/Xã > Tên đường) → convert sang địa chỉ hành chính mới (2 cấp). btn Xác nhận default disable, enable khi convert thành công; click → đổ ngược dropdown địa chỉ bên ngoài. icon X đóng popup. Ref data test: 3 cấp "Tây Ninh - Long An> Huyện Đức Hòa>Trị Trấn Hiệp hòa > Khu Vực 3" → convert "Khu vực 3, Xã Hiệp Hòa, Tây Ninh".

#### REQ-COMMON-010 — Block Thông tin lắp đặt / khách hàng (mirror data)
> Thêm 2026-07-03. Nâng lên COMMON từ các REQ tổng hợp per-module (REQ-UF-002 / REQ-INET-003 / REQ-AP-002 / REQ-CAM-002) để có SC/TC block-content dùng chung.

**Source Quote:**
> INET: "Block Thông tin lắp đặt — Gồm các trường: Họ tên, số điện thoại, địa chỉ — Load theo thông tin đã nhập tại block Block Thông tin cá nhân || Block Địa chỉ lắp đặt"
> UF: "Block Thông tin khách hàng — Load data theo thông tin cá nhân, thông tin lắp đặt (nếu có)"
> AP/CAM: "Block Thông tin khách hàng — Gồm: Họ tên, Số điện thoại, Địa chỉ => Load data đã nhập tại Thông tin cá nhân, Địa chỉ lắp đặt"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 30/37 · sheet "Đăng ký UltraFast" · row 36 · sheet "Đăng ký AP" · row 33 · sheet "Đăng ký camera" · row 43`

**Analyst Note:** Block mirror read-only, load lại Họ tên/SĐT/Địa chỉ đã nhập ở bước trước. Áp dụng cả 4 module (INET dùng nhãn "Thông tin lắp đặt", UF/AP/CAM dùng "Thông tin khách hàng" — cùng bản chất). UF không có địa chỉ lắp đặt → chỉ mirror SĐT. INET đã có TC riêng TC-INET-004 (override); AP/CAM/UF phủ bằng SC-COMMON-028. → SC-COMMON-028 (P2).

#### REQ-COMMON-011 — Block Thông tin thanh toán (load SPDV đã chọn)
> Thêm 2026-07-03. Nâng lên COMMON: trước đây block chỉ được phủ gián tiếp qua SC "Cần thanh toán"; nay có SC/TC block-content riêng.

**Source Quote:**
> UF/AP/CAM: "Block Thông tin thanh toán — Load đúng thông tin tại Sản phẩm dịch vụ đã chọn"
> INET: "Block Thông tin thanh toán — Load đúng thông tin tại Sản phẩm dịch vụ đã chọn + số tiền tương ứng (data động theo địa chỉ từ QLCS, mỗi địa chỉ có thể có giá khác nhau)"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký UltraFast" · row 37 · sheet "Đăng ký internet" · row 31/38 · sheet "Đăng ký AP" · row 34 · sheet "Đăng ký camera" · row 44`

**Analyst Note:** Block hiển thị thông tin SPDV đã chọn (tên gói / chu kỳ / số lượng / số tiền). Áp dụng cả 4 module. Biến thể INET: số tiền động theo địa chỉ (liên kết API chính sách QLCS, ref REQ-COMMON-004) → override TC-INET-005. → SC-COMMON-029 (P1). Phân biệt với "Cần thanh toán" (tổng tiền cuối, đã trừ voucher) — block này chỉ verify nội dung SPDV/số tiền gói.

#### REQ-UF-001 — UltraFast: chọn chu kỳ + Mua ngay → checkout

**Source Quote:**
> "B1: Truy cập màn hình chi tiết gói bán
> B1.1 Chọn chu kỳ bất kỳ
> B1.2 Click btn Mua ngay -> Điều hướng qua màn hình thanh toàn load đúng chu kỳ + số tiền trên màn hình thanh toán"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký UltraFast" · row 27-29 (B1)`

**Analyst Note:** Tại màn chi tiết chọn chu kỳ → "Mua ngay" → checkout load đúng chu kỳ + số tiền tương ứng. UltraFast KHÔNG có chọn số lượng (khác AP/CAM).

#### REQ-UF-002 — UltraFast checkout: Block Sản phẩm dịch vụ + Thông tin cá nhân/khách hàng/thanh toán

**Source Quote:**
> "Block Sản phẩm dịch vụ đã chọn — load đúng tên gói, chu kỳ,số lượng, số tiền người dùng đã chọn"
> "Block Thông tin cá nhân — Textbox Số điện thoại — refer sheet<Rule common>"
> "Checkbox Tôi muốn nhận hóa đơn (ver hiện tại bỏ qua) — Cho phép tick/untick để ẩn/hiện các trường thông tin (refer sheet <Rule common>)"
> "Block Thông tin khách hàng — Load data theo thông tin cá nhân, thông tin lắp đặt (nếu có)"
> "Block Thông tin thanh toán — Load đúng thông tin tại Sản phẩm dịch vụ đã chọn"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký UltraFast" · row 32-37 (B2 bước thanh toán)`

**Analyst Note:** Checkout UltraFast: Block SPDV load đúng tên gói/chu kỳ/SL/số tiền; Thông tin cá nhân chỉ có SĐT (refer common); Block khách hàng/thanh toán load lại data. Checkbox "Tôi muốn nhận hóa đơn" ghi rõ "ver hiện tại bỏ qua" → C-UF-001.

#### REQ-UF-003 — UltraFast: PTTT chỉ Online (không COD)

**Source Quote:**
> "Block Phương thức thanh toán — Dịch vụ này Không có PTTT COD, chỉ có online — Load danh sách các Phương thức thanh toán của gói theo tool QLCS
> (VD: nếu chính sách chỉ khai báo 2PTTT thì chỉ load 2PTTT đã khai báo )
> refer: sheet <Rule common>"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký UltraFast" · row 35 (Block Phương thức thanh toán)`

**Analyst Note:** UltraFast chỉ có PTTT online (không COD) — khác Internet/AP/Camera. Danh sách PTTT load động theo chính sách QLCS (chỉ hiện PTTT đã khai báo).

#### REQ-UF-004 — UltraFast: btn Thanh toán + Cần thanh toán (validate)

**Source Quote:**
> "button Thanh toán — - Kiểm tra còn trường bắt buộc chưa nhập không thực hiện thanh toán
> - Kiếm tra chính sách còn active trên QLCS: Nếu không còn active thì báo lỗi không thực hiện thanh toán
> - Nếu tất cả data đều hợp lệ -> Thực hiện theo luồng thanh toán"
> "Cần thanh toán — Load đúng tổng tiền tại Thông tin thanh toán, đã trừ voucher(nếu có ap voucher)"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký UltraFast" · row 38-39 (Cần thanh toán + button Thanh toán)`

**Analyst Note:** btn Thanh toán có 3 guard: (1) còn trường bắt buộc trống → chặn; (2) chính sách QLCS hết active → báo lỗi chặn; (3) hợp lệ → vào luồng thanh toán (REQ-COMMON-008). "Cần thanh toán" = tổng tiền đã trừ voucher.

#### REQ-UF-005 — UltraFast: Navigation (Logo, Quay lại, Terms)

**Source Quote:**
> "Logo FPT — Click quay về trang chủ FPT.vn"
> "Bằng việc nhấn vào nút Thanh toán bạn đã đồng ý với các điều khoản của FPT Telecom. — Điều hướng qua màn hình điều khoản : https://fpt.vn/shop/privacy-policy"
> "btn Quay lại — Quay về màn hình chi tiết"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký UltraFast" · row 31, 40, 41`

**Analyst Note:** Logo FPT → fpt.vn; link điều khoản → https://fpt.vn/shop/privacy-policy; btn Quay lại → màn chi tiết. (Navigation chung, áp tương tự cho INET/AP/CAM.)

#### REQ-INET-001 — Internet: Đăng ký ngay → checkout 3 bước

**Source Quote:**
> "tùy màn hình có thể mặc định không hiện cần thao tác scroll xuống dưới mới hiện btn Đăng ký ngay — Click btn Đăng ký ngay Điều hướng qua luông check out. Gồm 3 bước:
> b1: Thông tin đăng ký
> b2: Thanh toán
> b3: Hoàn tất đơn hàng"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 17-18 (bước 1 truy cập màn chi tiết)`

**Analyst Note:** Internet là luồng 3 bước rõ ràng (Thông tin → Thanh toán → Hoàn tất). btn "Đăng ký ngay" có thể cần scroll mới hiện.

#### REQ-INET-002 — Internet B1: Thông tin cá nhân + Địa chỉ lắp đặt

**Source Quote:**
> "Block Thông tin cá nhân — Textbox Họ tên — refer sheet<Rule common>" / "Textbox Số điện thoại — refer sheet<Rule common>"
> "Block Địa chỉ lắp đặt — link Địa chỉ trước sáp nhập — Click vào hiển thị popup Địa chỉ hành chính cũ"
> "Tỉnh/Thành phố — Mặc định rỗng refer sheet<Rule common>" / "Phường/Xã", "Tên đường", "Số nhà", "Ghi chú — refer sheet<Rule common>"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 22-29 (B1 Thông tin đăng ký)`

**Analyst Note:** B1 gồm Họ tên + SĐT (refer common) và Block Địa chỉ lắp đặt với link "Địa chỉ trước sáp nhập" mở popup convert (REQ-COMMON-009), Tỉnh mặc định rỗng, các trường địa chỉ refer common.

#### REQ-INET-003 — Internet B1: Block Thông tin lắp đặt + Thông tin thanh toán

**Source Quote:**
> "Block Thông tin lắp đặt — Gồm các trường: Họ tên, số điện thoại, địa chỉ — Load theo thông tin đã nhập tại block Block Thông tin cá nhân || Block Địa chỉ lắp đặt"
> "Block Thông tin thanh toán — Load giá tiền 1 tháng của gói đang checkout, theo data từ QLCS — Giá tiền có thê thay đổi địa chỉ dã chọn"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 30-31 (B1)`

**Analyst Note:** Block TT lắp đặt mirror data cá nhân + địa chỉ. Block TT thanh toán load giá 1 tháng theo QLCS, biến động theo địa chỉ đã chọn (liên kết API chính sách REQ-COMMON-004).

#### REQ-INET-004 — Internet B1: btn Tiếp tục (validate → B2)

**Source Quote:**
> "button Tiếp tục — - Kiểm tra còn trường bắt buộc chưa nhập không điều hướng qua bước 2
> - Nếu tất cả data đều hợp lệ -> Thực hiện theo luồng thanh toán"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 33 (B1 button Tiếp tục)`

**Analyst Note:** btn Tiếp tục: còn trường bắt buộc trống → không sang B2; hợp lệ → chuyển B2 Thanh toán.

#### REQ-INET-005 — Internet B2: Thông tin sản phẩm Trả trước / Trả sau

**Source Quote:**
> "Block Thông tin trả sau — Trả sau khi thanh toán thì chỉ tính tiền Phí lắp đặt lúc thanh toán + Load thông tin gói + chu kỳ + giá tiền: theo data từ QLCS"
> "Block Thông tin trả trước — Trả trước thì phải trả tiền phí dịch vụ + lắp đặt + Load thông tin gói + chu kỳ + giá tiền: theo data từ QLCS"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 35-36 (B2 Block Thông tin sản phẩm)`

**Analyst Note:** B2 có 2 mô hình thanh toán: Trả sau → chỉ tính phí lắp đặt lúc thanh toán; Trả trước → phí dịch vụ + phí lắp đặt. Giá theo QLCS.

#### REQ-INET-006 — Internet B2: Quay lại giữ data + PTTT đầy đủ + btn Thanh toán

**Source Quote:**
> "btn Quay lại — Quay về bước 1, data đã nhập ở bước 1 vãn được giữ"
> "Block Phương thức thanh toán — Dịch vụ này có đầy đủ PTTT Online và COD — Load danh sách các Phương thức thanh toán của gói theo tool QLCS (...) refer: sheet <Rule common>"
> "button Thanh toán — - Kiểm tra còn trường bắt buộc chưa nhập không thực hiện thanh toán - Kiếm tra chính sách còn active trên QLCS (...) - Nếu tất cả data đều hợp lệ -> Thực hiện theo luồng thanh toán"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 39-41 (B2)`

**Analyst Note:** B2 Quay lại giữ data B1. PTTT Internet đầy đủ Online + COD (khác UltraFast). btn Thanh toán validate required + policy active (REQ-COMMON-008).

#### REQ-INET-007 — Internet B3: Hoàn tất đơn hàng (3 trạng thái)

**Source Quote:**
> "Nếu PTTT = COD — Hiển thị màn hình với các thông tin Hoàn tất đơn hàng / Chưa thanh toán / Đơn hàng đã đăng ký thành công. Kỹ thuật viên FPT  sẽ liên hệ triển khai dịch vụ trong 8h - 12h. (...)"
> "Nếu PTTT = Online + Thanh toán thất bại — Quay về màn hình thanh toán và giữ nguyên thông tin đã chọn trước đó / Chỉ được phép thay đổi PTTT, Nhập mã ưu đãi -> Các thông tin còn lại sẽ disale không cho phép chỉnh sửa"
> "Nếu PTTT = Online + Thanh toán thành công — Hiển thị (...) Hoàn tất đơn hàng (bước Hoàn tất đơn hàng trên header màu xanh lá ) / Đã thanh toán / Đơn hàng đã đăng ký thành công. (...)"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký internet" · row 42-45 (B3)`

**Analyst Note:** B3 ba nhánh: COD → "Chưa thanh toán" + message KTV liên hệ 8-12h; Online success → "Đã thanh toán" header xanh lá; Online fail → về màn thanh toán, chỉ đổi PTTT + nhập mã ưu đãi, còn lại disable.

#### REQ-AP-001 — AP: chọn số lượng + Mua ngay, so sánh số tiền

**Source Quote:**
> "B1.1 Chọn  Chọn số lượng
> B1.2 Click btn Mua ngay -> Điều hướng qua màn hình thanh toàn loadSố lượng + số tiền trên màn hình thanh toán — =>cần so sánh số tiền tại màn chi tiết + checkout giống nhau"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký AP" · row 18-19 (B1)`

**Analyst Note:** AP chọn số lượng (không chu kỳ) → Mua ngay → checkout. Yêu cầu kiểm tra ĐẶC THÙ: số tiền màn chi tiết PHẢI bằng số tiền màn checkout. Nguồn giá/thành phần (VAT, ship) chưa rõ → C-AP-001.

#### REQ-AP-002 — AP checkout: Block SPDV + Thông tin cá nhân/khách hàng/thanh toán

**Source Quote:**
> "Block Sản phẩm dịch vụ đã chọn load đúng tên gói, số lượng, số tiền hiển thị ở màn hình chi tiết"
> "Block Thông tin cá nhân — Textbox Họ tên / Số điện thoại — refer sheet common"
> "Block Thông tin khách hàng — Gồm: Họ tên, Số điện thoại , Địa chỉ => Load data đã nhập tại Thông tin cá nhân, Địa chỉ lắp đặt"
> "Block Thông tin thanh toán — Load đúng thông tin tại Sản phẩm dịch vụ đã chọn"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký AP" · row 21-34`

**Analyst Note:** Block SPDV load tên gói/SL/số tiền theo màn chi tiết. Thông tin cá nhân = Họ tên + SĐT (refer common). Block khách hàng/thanh toán mirror data.

#### REQ-AP-003 — AP: Block Địa chỉ lắp đặt + label thời gian giao hàng

**Source Quote:**
> "Block Địa chỉ lắp đặt — link Địa chỉ trước sáp nhập Click vào hiển thị popup Địa chỉ hành chính cũ"
> "Label: Thời gian giao hàng dự kiến từ 3 đến 7 ngày. cố định"
> "Tỉnh/Thành phố / Phường/Xã / Tên đường / Số nhà / Ghi chú — refer sheet<Rule common>"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký AP" · row 25-31`

**Analyst Note:** AP có Block địa chỉ lắp đặt (refer common) + label cố định "Thời gian giao hàng dự kiến từ 3 đến 7 ngày" (đặc thù AP — có giao hàng vật lý). Link địa chỉ cũ mở popup convert.

#### REQ-AP-004 — AP: PTTT COD + Online + btn Thanh toán

**Source Quote:**
> "Block Phương thức thanh toán — Gồm COD và online : refer sheet common"
> "Cần thanh toán — Load đúng tổng tiền tại Thông tin thanh toán"
> "button Thanh toán — - Kiểm tra còn trường bắt buộc chưa nhập không thực hiện thanh toán - Kiếm tra chính sách còn active trên QLCS (...) - Nếu tất cả data đều hợp lệ -> Thực hiện theo luồng thanh toán theo PTTT đã chọn"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký AP" · row 32, 35-36`

**Analyst Note:** AP có cả COD + Online (refer common). btn Thanh toán validate required + policy active → luồng theo PTTT.

#### REQ-AP-005 — AP: Navigation + B3 Hoàn tất (3 trạng thái)

**Source Quote:**
> "Bằng việc nhấn vào nút Thanh toán bạn đã đồng ý với các điều khoản của FPT Telecom. — Điều hướng qua màn hình điều khoản của dịch vụ đang chọn"
> "Button Quay lại — Click vào quay về màn hình chi tiết"
> "Nếu PTTT = COD — (...) Hoàn tất đơn hàng / Chưa thanh toán (...)" / "Online + Thanh toán thất bại — Quay về màn hình thanh toán (...) disale" / "Online + Thanh toán thành công — (...) Đã thanh toán (...)"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký AP" · row 37-42`

**Analyst Note:** Navigation: terms theo dịch vụ, Quay lại → màn chi tiết. B3 ba nhánh giống Internet (COD chưa thanh toán / Online success đã thanh toán / Online fail về thanh toán disable).

#### REQ-AP-006 — AP: Block Thông tin khách hàng mirror

**Source Quote:**
> "Block Thông tin khách hàng — Gồm: Họ tên, Số điện thoại , Địa chỉ => Load data đã nhập tại Thông tin cá nhân, Địa chỉ lắp đặt"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký AP" · row 33`

**Analyst Note:** Block khách hàng tổng hợp Họ tên + SĐT + Địa chỉ từ data đã nhập — verify đồng bộ giữa nhập và hiển thị.

#### REQ-CAM-001 — Camera: chọn chu kỳ + số lượng + Mua ngay

**Source Quote:**
> "B1.1 Chọn chu kỳ bất kỳ , Chọn số lượng
> B1.2 Click btn Mua ngay -> Điều hướng qua màn hình thanh toàn load đúng chu kỳ+Số lượng + số tiền trên màn hình thanh toán"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký camera" · row 29-30 (B1)`

**Analyst Note:** Camera chọn CẢ chu kỳ + số lượng (UltraFast chỉ chu kỳ, AP chỉ số lượng) → checkout load đúng chu kỳ + SL + số tiền.

#### REQ-CAM-002 — Camera checkout: Block SPDV + Thông tin cá nhân/khách hàng/thanh toán

**Source Quote:**
> "Block Sản phẩm dịch vụ đã chọn load đúng tên gói, chu kỳ,số lượng, số tiền hiển thị ở màn hình chi tiết"
> "Block Thông tin cá nhân — Textbox Số điện thoại refer sheet common" (doc lặp 2 dòng SĐT)
> "Block Thông tin khách hàng — Gồm: Họ tên, Số điện thoại , Địa chỉ => Load data đã nhập tại Thông tin cá nhân, Địa chỉ lắp đặt"
> "Block Thông tin thanh toán — Load đúng thông tin tại Sản phẩm dịch vụ đã chọn"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký camera" · row 32-45`

**Analyst Note:** Block SPDV load tên gói/chu kỳ/SL/số tiền. Thông tin cá nhân doc ghi 2 dòng "Số điện thoại" (row 34-35) — nghi lỗi copy, 1 dòng đáng lẽ là Họ tên → xem C-CAM (gộp vào C-COMMON-002 note hoặc verify). Block khách hàng/thanh toán mirror.

#### REQ-CAM-003 — Camera: Block Địa chỉ lắp đặt

**Source Quote:**
> "Block Địa chỉ lắp đặt — link Địa chỉ trước sáp nhập Click vào hiển thị popup Địa chỉ hành chính cũ"
> "Tỉnh/Thành phố / Phường/Xã / Tên đường / Số nhà / Ghi chú — refer sheet<Rule common>"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký camera" · row 36-41`

**Analyst Note:** Camera có Block địa chỉ lắp đặt (refer common) + link địa chỉ cũ mở popup convert. (Không có label "giao hàng 3-7 ngày" như AP.)

#### REQ-CAM-004 — Camera: PTTT COD + Online + btn Thanh toán + Cần thanh toán

**Source Quote:**
> "Block Phương thức thanh toán — Gồm COD và online : refer sheet common"
> "Cần thanh toán — Load đúng tổng tiền tại Thông tin thanh toán"
> "button Thanh toán — - Kiểm tra còn trường bắt buộc chưa nhập không thực hiện thanh toán - Kiếm tra chính sách còn active trên QLCS (...) - Nếu tất cả data đều hợp lệ -> Thực hiện theo luồng thanh toán theo PTTT đã chọn"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký camera" · row 42, 45-46`

**Analyst Note:** Camera có COD + Online (refer common). btn Thanh toán validate required + policy active → luồng theo PTTT.

#### REQ-CAM-005 — Camera: Navigation + B3 Hoàn tất (3 trạng thái)

**Source Quote:**
> "Bằng việc nhấn vào nút Thanh toán bạn đã đồng ý với các điều khoản của FPT Telecom. — Điều hướng qua màn hình điều khoản của dịch vụ đang chọn"
> "Button Quay lại — Click vào quay về màn hình chi tiết"
> "Nếu PTTT = COD (...) Chưa thanh toán" / "Online + thất bại — Quay về màn hình thanh toán (...) disale" / "Online + thành công (...) Đã thanh toán"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký camera" · row 47-52`

**Analyst Note:** Navigation: terms theo dịch vụ, Quay lại → màn chi tiết. B3 ba nhánh giống Internet/AP.

#### REQ-CAM-006 — Camera: Block Thông tin khách hàng mirror

**Source Quote:**
> "Block Thông tin khách hàng — Gồm: Họ tên, Số điện thoại , Địa chỉ => Load data đã nhập tại Thông tin cá nhân, Địa chỉ lắp đặt"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký camera" · row 43`

**Analyst Note:** Block khách hàng tổng hợp Họ tên + SĐT + Địa chỉ từ data đã nhập — verify đồng bộ.

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| COMMON | DOC-v1.0-01 | Họ tên, SĐT, Tỉnh/Phường/Đường, Số nhà, Ghi chú, PTTT | 1 (sheet Data test) | nhiều (rỗng/sai định dạng) | Có (100/10/50 ký tự) |
| UF | DOC-v1.0-01 | Chu kỳ, gói, số tiền | — | — | Không |
| INET | DOC-v1.0-01 | Trả trước/sau, địa chỉ, PTTT | — | — | Không |
| AP | DOC-v1.0-01 | Số lượng, số tiền, địa chỉ | — | — | Không (cần SL boundary) |
| CAM | DOC-v1.0-01 | Chu kỳ, số lượng, số tiền | — | — | Không |

> Bộ thẻ thanh toán test (ATM 9704 0000 0000 0018 / quốc tế 4000000000001091 + OTP + CVV) ở sheet "Data test" — xem `test_data_catalog.md`.

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-COMMON-001 | REQ-COMMON-004 | DOC-v1.0-01 sheet "Rule common" row 5 | Nội dung thông báo "địa chỉ không có chính sách" = "(bổ sung sau)" — chưa có text | ✅ Dialog title **"Chưa hỗ trợ chính sách!"** + body **"Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn. Mọi thắc mắc, vui lòng liên hệ 1900 6600 để được giải đáp. Xin cảm ơn!"** → Đóng về homepage, chặn checkout (user confirmed 2026-07-06; MCP-captured VR-001 2026-06-20) | ✅ RESOLVED | 2026-07-06 | SC-COMMON-015 unblocked → expected message đã chốt; TC-COMMON-015 cần cập nhật expected (bỏ Blocked) |
| C-COMMON-002 | REQ-COMMON-001 | DOC-v1.0-01 sheet "Rule common" row 2 | "chỉ cho phép chữ không cho phép số, ký tự" — có cho phép dấu cách + tiếng Việt có dấu? | — | OPEN | — | SC-COMMON-003/004 (định nghĩa hợp lệ/sai) |
| C-COMMON-003 | REQ-COMMON-002 | DOC-v1.0-01 sheet "Rule common" row 3 | "đúng 10 số, bắt đầu =0" — có validate đầu số nhà mạng VN (03/05/07/08/09)? | — | OPEN | — | SC-COMMON-008/009 (biên SĐT) |
| C-COMMON-004 | REQ-COMMON-004 | DOC-v1.0-01 sheet "Rule common" row 5 | "đẩy KHTN" — định nghĩa KHTN (khách hàng tiềm năng?) + cơ chế verify khi không có chính sách | — | OPEN | — | SC-COMMON-015 (verify hậu quả) |
| C-UF-001 | REQ-UF-002 | DOC-v1.0-01 sheet "Đăng ký UltraFast" row 34 | Checkbox "Tôi muốn nhận hóa đơn (ver hiện tại bỏ qua)" — confirm out-of-scope hoàn toàn v1.0? | — | OPEN | — | Phạm vi test checkbox UltraFast |
| C-AP-001 | REQ-AP-001 | DOC-v1.0-01 sheet "Đăng ký AP" row 19 | "so sánh số tiền tại màn chi tiết + checkout giống nhau" — số tiền gồm VAT/phí ship? nguồn giá? | — | OPEN | — | SC-AP-001 (tiêu chí so khớp) |
| C-CAM-001 | REQ-CAM-002 | DOC-v1.0-01 sheet "Đăng ký camera" row 34-35 | Block Thông tin cá nhân Camera ghi 2 dòng "Số điện thoại" — 1 dòng có phải Họ tên (lỗi copy)? | ✅ ĐÚNG (lỗi copy) — checkout Camera thực tế có **cả Họ tên* + Số điện thoại*** (MCP-verified 2026-06-20) | ✅ RESOLVED | 2026-06-20 | SC-CAM-003 → REDUNDANT (covered by COMMON 001-009); matrix CAM Họ tên = ✓ |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C-COMMON-001 — Thông báo "không có chính sách" ✅ RESOLVED 2026-07-06

**Source Quote (ambiguous):**
> "nếu địa chỉ không có chính sách hiển thị thông báo (bổ sung sau)-> đồng thời đẩy KHTN -> Tắt thông báo quay về homepage (không cho qua bước thanh toán)"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 5 (STT 4.0 Phường/Xã)`

**✅ Answer (user confirmed 2026-07-06 — nội dung chính xác trên STG, khớp MCP-capture VR-001 2026-06-20):**
> **Dialog title:** "Chưa hỗ trợ chính sách!"
> **Body:** "Địa chỉ của Quý khách hiện chưa hỗ trợ chính sách cho sản phẩm đang chọn. Nhân viên FPT sẽ liên hệ để tư vấn. Mọi thắc mắc, vui lòng liên hệ 1900 6600 để được giải đáp. Xin cảm ơn!"
> Đóng dialog → về homepage, không cho qua bước thanh toán.

**Analyst Note:** Nội dung message đã chốt → SC-COMMON-015 **hết Blocked**, expected message dùng verbatim text trên. Blocker cho generate-tc đã gỡ → **TC-COMMON-015 cần cập nhật expected result** (bỏ trạng thái Blocked, điền message) qua `/generate-tc --version v1.0` sync hoặc sửa TC-MASTER trực tiếp. Cơ chế backend "đẩy KHTN" vẫn thuộc C-COMMON-004 (non-blocking — message customer-facing "Nhân viên FPT sẽ liên hệ để tư vấn" xác nhận hệ quả hiển thị). Message này tái dùng cho SC-CO-017 (no-policy chung cư, v1.3).

#### C-COMMON-002 — Định nghĩa "chữ" hợp lệ cho Họ tên

**Source Quote (ambiguous):**
> "Định dạng đúng: chỉ cho phép chữ không cho phép số, ký tự"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 2 (STT 1.0 Họ tên)`

**Analyst Note:** "chữ" có gồm dấu cách (họ tên nhiều từ), dấu tiếng Việt có dấu, dấu gạch nối? Cần BA confirm regex/charset. Ảnh hưởng định nghĩa valid/invalid cho EP/BVA ở generate-tc. Non-blocking (có thể giả định: cho phép chữ cái tiếng Việt + dấu cách).

#### C-COMMON-003 — Biên hợp lệ Số điện thoại

**Source Quote (ambiguous):**
> "Định dạng đúng: phải đúng 10 số, bắt đầu =0"

**Source Location:** `DOC-v1.0-01 sheet "Rule common" · row 3 (STT 2.0 Số điện thoại)`

**Analyst Note:** Chỉ check "10 số bắt đầu 0" hay còn validate đầu số nhà mạng hợp lệ (03x/05x/07x/08x/09x)? Ảnh hưởng test data invalid (vd "0123456789" có hợp lệ?). Non-blocking.

#### C-AP-001 — Thành phần số tiền so khớp chi tiết vs checkout

**Source Quote (ambiguous):**
> "=>cần so sánh số tiền tại màn chi tiết + checkout giống nhau"

**Source Location:** `DOC-v1.0-01 sheet "Đăng ký AP" · row 19 (B1.2)`

**Analyst Note:** Cần rõ "số tiền" để so khớp gồm thành phần nào (đơn giá × SL, VAT, phí ship, voucher?) và nguồn (QLCS). Ảnh hưởng tiêu chí pass SC-AP-001. Non-blocking nhưng cần trước khi viết expected.

## 7. Automation Context (nếu có)
- **Framework:** Không có automation ở v1.0 (Project_rule §5: "Có automation: Không").
- **POM path:** —
- **Naming convention:** —

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.0/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_analyze-requirements/v1.0/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_analyze-requirements/v1.0/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_analyze-requirements/v1.0/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| DOC-v1.0-01 | 2026-06-20 | 27 | fragments/TC-COMMON-v1.0.xlsx | P1:16, P2:8, P3:3 | standard | N/A | ✅ 97/100 APPROVED (recheck) |
| DOC-v1.0-01 | 2026-06-20 | 8 | fragments/TC-UF-v1.0.xlsx | P1:6, P2:1, P3:1 | standard | N/A | ✅ 97/100 APPROVED (recheck) |
| DOC-v1.0-01 | 2026-06-20 | 15 | fragments/TC-INET-v1.0.xlsx | P1:12, P2:3, P3:0 | standard | N/A | ✅ 97/100 APPROVED (recheck) |
| DOC-v1.0-01 | 2026-06-20 | 9 | fragments/TC-AP-v1.0.xlsx | P1:7, P2:2, P3:0 | standard | N/A | ✅ 97/100 APPROVED (recheck) |
| DOC-v1.0-01 | 2026-06-20 | 9 | fragments/TC-CAM-v1.0.xlsx | P1:7, P2:2, P3:0 | standard | N/A | ✅ 97/100 APPROVED (recheck) |
| **Tổng** | | **68** | (chưa consolidate → TC-MASTER) | P1:48, P2:16, P3:4 | standard | N/A | ✅ 97/100 APPROVED (recheck) |
