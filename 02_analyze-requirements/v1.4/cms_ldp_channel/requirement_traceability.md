# Requirement Traceability — v1.4 / module CMS_LDP_CHANNEL

> Tạo bởi: analyze-requirements (tách module 2026-08-07). Ma trận truy vết REQ ↔ DOC ↔ Scenario.
> Source Quote per REQ ở `MEMORY.md §4.1`, per Block ở `test_scenario_map.md`.
> `req_notation` = **none** — toàn bộ 12 REQ là **gap chủ động** (PRD `DOC-v1.4-18` chỉ đặc tả field nhập liệu ở admin, không đặc tả output trên kênh).

## 1. Traceability Matrix (REQ → DOC → SC)

| REQ ID (mới) | ID cũ (archive) | DOC §source · sheet TC | Nội dung | Scenarios |
|--------------|-----------------|------------------------|----------|-----------|
| REQ-LDPCH-001 | REQ-LDP-033 | DOC-v1.4-06 · sheet `LDP_Camera` | Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS | SC-LDPCH-001..SC-LDPCH-016 (16 SC) |
| REQ-LDPCH-002 | REQ-LDP-034 | DOC-v1.4-06 · sheet `LDP_Camera` | Nội dung dài không được vỡ layout khi hiển thị trên kênh | SC-LDPCH-017..SC-LDPCH-030 (14 SC) |
| REQ-LDPCH-003 | REQ-LDP-035 | DOC-v1.4-06 · sheet `LDP_Camera` | Tương tác chuyển tab/chuyển trang/carousel phải hiển thị đúng dữ liệu tương ứng | SC-LDPCH-031..SC-LDPCH-042 (12 SC) |
| REQ-LDPCH-004 | REQ-LDP-036 | DOC-v1.4-06 · sheet `LDP_Camera` | CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS | SC-LDPCH-043..SC-LDPCH-052 (10 SC) |
| REQ-LDPCH-005 | REQ-LDP-038 | DOC-v1.4-07 · sheet `LDP_Campaign` | Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS — Template Campaign Wi-Fi 7 | SC-LDPCH-053..SC-LDPCH-072 (20 SC) |
| REQ-LDPCH-006 | REQ-LDP-039 | DOC-v1.4-07 · sheet `LDP_Campaign` | Nội dung dài không được vỡ layout khi hiển thị trên kênh — Template Campaign Wi-Fi 7 | SC-LDPCH-073..SC-LDPCH-088 (16 SC) |
| REQ-LDPCH-007 | REQ-LDP-040 | DOC-v1.4-07 · sheet `LDP_Campaign` | Tương tác chuyển tab/carousel/modal phải hiển thị đúng dữ liệu tương ứng — Template Campaign Wi-Fi 7 | SC-LDPCH-089..SC-LDPCH-098 (10 SC) |
| REQ-LDPCH-008 | REQ-LDP-041 | DOC-v1.4-07 · sheet `LDP_Campaign` | CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS — Template Campaign Wi-Fi 7 | SC-LDPCH-099..SC-LDPCH-110 (12 SC) |
| REQ-LDPCH-009 | REQ-LDP-042 | DOC-v1.4-08 · sheet `LDP_Internet` | Nội dung hiển thị trên kênh phải đúng theo dữ liệu đã cấu hình CMS — Template Internet | SC-LDPCH-111..SC-LDPCH-132 (22 SC) |
| REQ-LDPCH-010 | REQ-LDP-043 | DOC-v1.4-08 · sheet `LDP_Internet` | Nội dung dài không được vỡ layout khi hiển thị trên kênh — Template Internet | SC-LDPCH-133..SC-LDPCH-150 (18 SC) |
| REQ-LDPCH-011 | REQ-LDP-044 | DOC-v1.4-08 · sheet `LDP_Internet` | Tương tác chuyển tab/carousel phải hiển thị đúng dữ liệu tương ứng — Template Internet | SC-LDPCH-151..SC-LDPCH-162 (12 SC) |
| REQ-LDPCH-012 | REQ-LDP-045 | DOC-v1.4-08 · sheet `LDP_Internet` | CTA chính click phải điều hướng đúng URL đã cấu hình trên CMS — Template Internet | SC-LDPCH-163..SC-LDPCH-174 (12 SC) |

## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 174/174 (100%).
- **REQ có ≥1 scenario:** 12/12 (100%). **0 gap, 0 orphan.**
- **Phủ theo template:** Camera AI ✅ 52 SC · Campaign Wi-Fi 7 ✅ 58 SC · Internet ✅ 64 SC · **SA - FPT Play ❌ 0** · **Thu Lead ❌ 0** (2/5 template chưa phủ — xem `risk_assessment.md` RISK-LDPCH-01).
- **4 chiều kiểm thử/template:** Data Accuracy (CMS ↔ Kênh) · Long Content không vỡ layout · Tương tác UI · CTA điều hướng đúng URL — mỗi chiều tách riêng **Web / Mobile**.

## 3. Clarifications
| ID | REQ | Trạng thái | Ghi chú |
|----|-----|-----------|---------|
| C-CMS-018 | REQ-LDPCH-003 | ✅ RESOLVED (2026-07-23 (4)) | 2 anomaly ảnh tĩnh — user xác nhận, đã formal hoá bằng SC test động |
| C-CMS-020 | REQ-LDPCH-004, REQ-LDPCH-008, REQ-LDPCH-012 | ✅ RESOLVED (2026-08-06 (2)) | CTA = cặp field nhập tay "[Vị trí] — Text" + "[Vị trí] — URL", không auto-generate từ PDH/SKU |
| C-CMS-024 | REQ-LDPCH-008, REQ-LDPCH-012 | ✅ RESOLVED (2026-08-06 (2)) | cùng nội dung C-CMS-020, áp cho cả 5 template |
