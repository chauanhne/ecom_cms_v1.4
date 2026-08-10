# MEMORY — Analyze Requirements Output — v1.4 (module CMS_LDP_T45 — LDP SA (FPT Play) + LDP Thu Lead)

> Tạo bởi: skill analyze-requirements — **MERGE 2026-08-07** từ bộ phân tích do 1 QC khác soạn ngoài project ecp.
> Cập nhật lần cuối: 2026-08-07 — merge vào pipeline ecp, re-derive context + renumber ID.
> Parent version: — (2 template này chưa từng có REQ/SC/TC nào trong ecp; lấp gap `RISK-LDPCH-01`)

## 0. Ghi chú nguồn gốc / Provenance — ĐỌC TRƯỚC KHI DÙNG

Nội dung REQ / SC / Clarification / Risk trong 5 file của folder này **ban đầu do 1 QC khác soạn độc lập bên ngoài project ecp**
(context giả định: dự án `landing-page`, version `v1.0`, DOC ID `DOC-v1.0-*`, input `00_input/v1.0/`), để lại tại
`00_input/v1.4/LDP/template 4 5/` (5 file, 2026-07-23).

**Phiên merge này (2026-08-07) đã làm:**
1. Kiểm tra tính nhất quán nội bộ 3 file chính → **khớp 100%**: 109/109 SC và 40/40 REQ xuất hiện đủ ở cả
   `MEMORY.md`, `test_scenario_map.md`, `requirement_traceability.md`; ID liên tục, không thiếu số, không trùng.
2. Re-derive theo convention ecp: **DOC ID** `DOC-v1.0-FIG-01/CMS-01/FIG-02` → **`DOC-v1.4-21/22/23`** (tiếp nối `DOC-v1.4-20`);
   **version** `v1.0` → `v1.4`; **Project Overview** `landing-page` → `ecp`.
3. **Renumber SC** về đúng `Project_rule §1.2` (`SC-[MODULE]-[NNN]`, bỏ infix `UI`/`CMS`):
   `SC-LDPSA-UI-xxx` / `SC-LDPSA-CMS-xxx` → **`SC-LDPSA-001..061`**; `SC-LDPTL-*` → **`SC-LDPTL-001..048`**.
   Thứ tự đánh số **giữ đúng thứ tự §4 Scenario Index bản gốc**. Bảng đối chiếu đầy đủ 109 dòng: **§10 ID Renumber Log**.
   REQ ID (`REQ-LDPSA-001..021`, `REQ-LDPTL-001..019`) **đã đúng convention, giữ nguyên**.
4. **KHÔNG mang theo TC Generation Log của họ** (`fragments/TC-LDPSA-v1.0.xlsx`, 63 TC, "100/100 APPROVED", mode `qc7`) —
   đó là kết quả chạy trong project khác; file TC đó **không tồn tại trong ecp**. Project ecp **chưa chạy `/generate-tc`** cho module này.
   Mode `qc7` cũng không tồn tại trong skill generate-tc của ecp.

### ✅ CẬP NHẬT 2026-08-10 (2) — nguồn đã tìm lại được + verify khớp

**Cả 3 tài liệu nguồn nay ĐÃ CÓ TRÊN ĐĨA**, tại đúng `00_input/v1.4/LDP/template 4 5/`:

| DOC ID mới | File gốc họ tham chiếu | Trạng thái |
|---|---|---|
| DOC-v1.4-21 | `DOC-v1.0-FIG-01-LDP-SA-wireframe.md` (Figma node 1:4 / frame 279:34194) | ✅ **Có trên đĩa, đã verify** |
| DOC-v1.4-22 | `DOC-v1.0-CMS-01-cms-ldp-admin.md` (FPT CMS Admin - Standalone.html) | ✅ **Có trên đĩa, đã verify** |
| DOC-v1.4-23 | `DOC-v1.0-FIG-02-LDP-ThuLead-wireframe.md` (Figma node 1:5 / frame 479:23222) | ✅ **Có trên đĩa, đã verify** |

**Lịch sử:** health-check run #9 (2026-08-07) + run #10 (2026-08-10) đều xác nhận `find` toàn `00_input/` ra 0 kết quả cho cả 3 tên file — tại các thời điểm đó, 3 file THẬT SỰ chưa có trong folder (đã verify lại bằng `find` không quote đặc biệt, không phải lỗi search do khoảng trắng trong tên thư mục "template 4 5"). Sau đó cùng ngày 2026-08-10, user đã xin lại được 3 file từ QC kia và đặt vào đúng folder (mtime file gốc vẫn giữ 2026-07-23 — ngày QC kia tạo ra ban đầu).

**Verify 2026-08-10 (2) (health-check, theo yêu cầu user "check giúp gỡ được C5 không"):** đối chiếu trực tiếp ≥10 khối Source Quote trong §4.1 + §6.1 với nội dung thật của cả 3 file — **khớp verbatim 100%** (node ID, tên block, câu chữ headline/CTA/label đều đúng nguyên văn), bao gồm cả các quote khó nhất (số liệu carousel, tên section, field editor CMS). Ví dụ đối chiếu: REQ-LDPSA-001..007 (Header/Hero/Countdown/Sports/Entertainment/Pricing/Privileges) khớp 100% với `DOC-v1.4-21`; C-LDPSA-8/C-LDPSA-7 khớp 100% với `DOC-v1.4-22 §1`/`§6`; C-LDPTL-1..4 khớp 100% với `DOC-v1.4-23`. **Kết luận: bộ phân tích của QC kia đáng tin cậy, không phát hiện sai lệch/bịa đặt nào.**

**`RISK-T45-01` (High) → đã downgrade, xem `risk_assessment.md`.**

**⚠️ Lưu ý — verify nguồn KHÔNG đồng nghĩa hết mọi vướng mắc:** 4 clarification còn hiệu ứng blocker (`C-LDPSA-4`, `C-LDPSA-8`, `C-LDPSA-7`, `C-LDPTL-4`, xem §6) **vẫn OPEN sau khi đọc lại nguồn** — vì bản chất câu hỏi là hành vi RUNTIME/tương tác (FAQ accordion multi-open, trang Nháp có truy cập công khai không, đích thật của nút "Mua ngay") mà 1 wireframe/mockup TĨNH không thể trả lời được, dù có đọc kỹ đến đâu. Cần BA/Dev xác nhận hoặc vibe-test trên STG thật — KHÔNG thể tự resolve chỉ bằng đọc tài liệu.

## 0b. Quan hệ với các module LDP khác trong ecp

| Module | Phạm vi | Template phủ |
|---|---|---|
| `cms_ldp/` | Màn **admin CMS** (danh sách · wizard tạo 3 bước · chỉnh sửa 2 bước) — 38 REQ / 232 SC | 5/5 (mức cấu hình) |
| `cms_ldp_channel/` | **Output trên kênh khách hàng**, 4 chiều (Data Accuracy · Long Content · Tương tác · CTA) × Web/Mobile — 12 REQ / 174 SC | 3/5 (Camera AI · Wi-Fi 7 · Internet) |
| **`cms_ldp_t45/`** (module này) | **LDP SA (FPT Play)** + **LDP Thu Lead** — hành vi UI từng section + luồng **E2E CMS → frontend** | **2/5** (lấp đúng 2 template còn thiếu) |

**⚠️ Khác biệt cấu trúc so với `cms_ldp_channel/` (giữ nguyên theo quyết định user, KHÔNG ép về 1 khuôn):**

| Chiều kiểm thử | `cms_ldp_channel/` (template 1-3) | `cms_ldp_t45/` (template 4-5) |
|---|---|---|
| Data Accuracy CMS↔kênh | 16 / 20 / 22 SC | ~1 SC |
| Long Content không vỡ layout | 14 / 16 / 18 SC | **0 SC** |
| Tương tác UI từng section | 12 / 10 / 12 SC | **trọng tâm** (carousel · tab · accordion · popup form) |
| CTA điều hướng | 10 / 12 / 12 SC | có |
| Tách riêng case Web/Mobile | 87/174 (~50%) | **8/109 (~7%)** |
| **E2E CMS → frontend** | **0 SC** | **29 SC** (đổi cấu hình admin → verify frontend đổi theo) |

→ Hai bộ **bổ sung cho nhau, không trùng lặp**. Module này có 29 SC E2E mà `cms_ldp_channel/` hoàn toàn chưa có;
ngược lại thiếu hẳn 2 chiều Data Accuracy + Long Content và mỏng ở Mobile. Xem `RISK-T45-02`.

## 1. Project Overview
- **Dự án:** ecp — FPT Telecom (kiểm thử Functional/Regression hệ sinh thái bán hàng)
- **Mô tả:** Kiểm thử màn hình Landing Page (LDP) do CMS quản lý. Đã phân tích 2 template: **LDP SA** (Gói SA — FPT Play Ngoại hạng Anh) và **LDP Thu Lead** (tối ưu chuyển đổi thu thập lead — CTA đăng ký/tư vấn dày đặc, social proof), truy cập qua CMS menu Cấu trúc Trang → Landing Page (LDP).
- **Môi trường:** STG — URL LDP trên kênh phụ thuộc URL Route cấu hình ở admin CMS; route CMS admin trên STG **chưa xác nhận** (chung hạn chế với `cms_ldp/`, `RISK-CMS-12`).

## 2. Document Registry (version-scoped)
| DOC ID | File | Loại | Ngày phân tích | Status | Modules liên quan |
|--------|------|------|---------------|--------|-------------------|
| DOC-v1.4-21 | `00_input/v1.4/LDP/template 4 5/DOC-v1.0-FIG-01-LDP-SA-wireframe.md` (Figma node 1:4 / frame 279:34194) | Figma wireframe | 2026-07-23 | ✅ Đã phân tích + đã verify khớp nguồn (2026-08-10 (2)) | LDP-SA |
| DOC-v1.4-22 | `00_input/v1.4/LDP/template 4 5/DOC-v1.0-CMS-01-cms-ldp-admin.md` (FPT CMS Admin - Standalone.html, màn hình Landing Page (LDP)) | CMS admin HTML mockup | 2026-07-23 | ✅ Đã phân tích + đã verify khớp nguồn (2026-08-10 (2)) | LDP-SA, LDP-THULEAD |
| DOC-v1.4-23 | `00_input/v1.4/LDP/template 4 5/DOC-v1.0-FIG-02-LDP-ThuLead-wireframe.md` (Figma node 1:5 / frame 479:23222) | Figma wireframe | 2026-07-23 | ✅ Đã phân tích + đã verify khớp nguồn (2026-08-10 (2)) | LDP-THULEAD |

## 3. Module Summary
| Module | DOC Source | Tổng Req | Tổng SC | NEW | MODIFIED | CARRIED | DEPRECATED | P1 | P2 | P3 | Risk Level |
|--------|-----------|----------|---------|-----|----------|---------|-----------|----|----|----|-----------:|
| LDP-SA | DOC-v1.4-21, DOC-v1.4-22 | 21 | 61 | 61 | 0 | 0 | 0 | 19 | 32 | 10 | High |
| LDP-THULEAD | DOC-v1.4-23, DOC-v1.4-22 | 19 | 48 | 48 | 0 | 0 | 0 | 10 | 32 | 6 | High |

## 4. Scenario Index
| SC ID | Tên ngắn | Module | DOC Source | Priority | Test Type | Lifecycle | TC Status | Vibe Status | Vibe Date |
|-------|----------|--------|-----------|----------|-----------|-----------|-----------|-------------|-----------|
| SC-LDPSA-001 | UI smoke check toàn trang LDP SA | LDP-SA | DOC-v1.4-21 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-002 | Header hiển thị khi nhúng vào LDP SA | LDP-SA | DOC-v1.4-21 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-003 | Hero Banner hiển thị mặc định | LDP-SA | DOC-v1.4-21 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-004 | Click CTA "Đăng ký ngay" ở Hero | LDP-SA | DOC-v1.4-21 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-005 | Click CTA "Nhận tư vấn" ở Hero | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-006 | Countdown bar hiển thị mặc định | LDP-SA | DOC-v1.4-21 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-007 | Countdown đếm ngược đúng mỗi giây | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-008 | Countdown về 00:00:00 | LDP-SA | DOC-v1.4-21 | P3 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-009 | Click CTA "Đăng ký ngay" ở countdown bar | LDP-SA | DOC-v1.4-21 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-010 | Sports carousel hiển thị mặc định 4 card | LDP-SA | DOC-v1.4-21 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-011 | Click next arrow carousel thể thao | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-012 | Nút prev ở slide đầu (boundary) | LDP-SA | DOC-v1.4-21 | P3 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-013 | Nút next ở slide cuối (boundary) | LDP-SA | DOC-v1.4-21 | P3 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-014 | Entertainment hiển thị mặc định tab "Phim bộ hot" | LDP-SA | DOC-v1.4-21 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-015 | Click tab "Điện ảnh Âu Mỹ đỉnh cao" | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-016 | Click tab "Anime hot" | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-017 | Click next/prev carousel poster phim | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-018 | Click CTA "Đăng ký ngay" dưới Entertainment | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-019 | Bảng giá gói cước hiển thị mặc định | LDP-SA | DOC-v1.4-21 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-020 | Click next/prev carousel bảng giá | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-021 | Click CTA "Đăng ký ngay" gói V.VIP2 | LDP-SA | DOC-v1.4-21 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-022 | Click CTA "Đăng ký ngay" gói V.VIP1 | LDP-SA | DOC-v1.4-21 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-023 | Section Privileges hiển thị mặc định | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-024 | Section BLV hiển thị mặc định 8 card | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-025 | FAQ accordion hiển thị mặc định (2 mở/3 đóng) | LDP-SA | DOC-v1.4-21 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-026 | Click câu hỏi đóng → mở rộng | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-027 | Click câu hỏi mở → thu gọn | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-028 | Card hỗ trợ liên hệ hiển thị mặc định | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-029 | Click Hotline/Website trong card hỗ trợ | LDP-SA | DOC-v1.4-21 | P3 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-030 | Promo strip cuối trang hiển thị mặc định | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-031 | Click CTA "Đăng ký ngay" ở promo strip cuối | LDP-SA | DOC-v1.4-21 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-032 | Footer hiển thị khi nhúng vào LDP SA | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-033 | Trang "Đang chạy" trong hiệu lực → load đầy đủ | LDP-SA | DOC-v1.4-22 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-034 | Trang "Hết hạn" → redirect đúng URL cấu hình | LDP-SA | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-035 | Trang "Nháp" → không truy cập công khai | LDP-SA | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-036 | Tắt Hiển thị 1 section → section biến mất frontend | LDP-SA | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-037 | Bật lại Hiển thị → section xuất hiện đúng vị trí | LDP-SA | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-038 | Tắt Hiển thị toàn bộ section optional (boundary) | LDP-SA | DOC-v1.4-22 | P3 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-039 | Đổi thứ tự section (kéo thả CMS) → frontend cập nhật đúng thứ tự | LDP-SA | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-040 | Thêm/sửa/xoá tiêu chí Pricing → hàng cập nhật đúng mọi gói | LDP-SA | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-041 | Đổi Phân loại nhập tiêu chí Text↔Yes/No → hiển thị đúng kiểu | LDP-SA | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-042 | Thêm gói cước mới + bật Đang hiển thị → xuất hiện đúng carousel | LDP-SA | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-043 | Tắt Đang hiển thị 1 gói → biến mất khỏi bảng giá frontend | LDP-SA | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-044 | Bật Badge nhãn 1 gói → hiển thị đúng gói đó | LDP-SA | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-045 | Đổi Giá hiển thị + Text highlight → frontend cập nhật đúng | LDP-SA | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-046 | Đổi Thứ tự vị trí giữa 2 gói → carousel đổi đúng thứ tự | LDP-SA | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-047 | Click "Nhận tư vấn" → hiện đúng Popup cấu hình CMS | LDP-SA | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-048 | Đổi Màu nền toàn trang → frontend cập nhật đúng | LDP-SA | DOC-v1.4-22 | P3 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-049 | Cấu hình SEO → đúng trong head/khi share mạng xã hội | LDP-SA | DOC-v1.4-22 | P3 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-050 | Validation khi để trống Tên gói bắt buộc | LDP-SA | DOC-v1.4-22 | P2 | Negative | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-051 | Validation trường bắt buộc bước Thông tin trang | LDP-SA | DOC-v1.4-22 | P2 | Negative | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-052 | Tắt Đang hiển thị toàn bộ gói cước → Pricing rỗng | LDP-SA | DOC-v1.4-22 | P2 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-053 | Entertainment carousel — nút prev ở slide đầu (boundary) | LDP-SA | DOC-v1.4-21 | P3 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-054 | Entertainment carousel — nút next ở slide cuối (boundary) | LDP-SA | DOC-v1.4-21 | P3 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-055 | SEO Meta Title/Description đúng giới hạn ký tự (boundary) | LDP-SA | DOC-v1.4-22 | P3 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-056 | [Mobile] Countdown bar hiển thị độc lập giữa Sports và Entertainment | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-057 | [Mobile] Pricing carousel hiển thị 1 card/lần | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-058 | [Mobile] FAQ accordion mặc định chỉ mở 1 câu (khác desktop) | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-059 | Popup Form thu lead hiển thị đủ layout khi mở (Desktop) | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-060 | Validation trường bắt buộc trong Popup Form thu lead khi submit thiếu dữ liệu | LDP-SA | DOC-v1.4-21 | P2 | Negative | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPSA-061 | [Mobile] Popup Form thu lead hiển thị đúng trên Mobile | LDP-SA | DOC-v1.4-21 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-001 | UI smoke check toàn trang LDP Thu Lead | LDP-THULEAD | DOC-v1.4-23 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-002 | Header hiển thị khi nhúng vào LDP Thu Lead | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-003 | Top Header dải khuyến mãi hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-004 | Click link CTA trong Top Header | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-005 | Hero Banner hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-006 | Click CTA chính "Đăng ký ngay" ở Hero (điều hướng /dang-ky) | LDP-THULEAD | DOC-v1.4-23 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-007 | Click CTA phụ "Nhận tư vấn" ở Hero (anchor scroll) | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-008 | Social Proof ticker hiển thị mặc định, chạy liên tục | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-009 | Số điện thoại trong ticker được ẩn 1 phần | LDP-THULEAD | DOC-v1.4-23 | P2 | Validation | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-010 | Danh sách gói Internet hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-011 | Click chuyển tab danh mục gói khác | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-012 | Điều hướng carousel gói cước next/prev | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-013 | Boundary carousel gói cước đầu/cuối | LDP-THULEAD | DOC-v1.4-23 | P3 | Boundary | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-014 | Click "Mua ngay" 1 gói cước cụ thể | LDP-THULEAD | DOC-v1.4-23 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-015 | Click "Nhận tư vấn" trên 1 gói cước | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-016 | Click "Bảng so sánh gói cước" mở popup so sánh | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-017 | Popup So sánh gói cước hiển thị đủ khi mở | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-018 | Click "Mua ngay" trong popup so sánh gói cước | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-019 | Đóng popup So sánh gói cước | LDP-THULEAD | DOC-v1.4-23 | P3 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-020 | Section "Giá ưu đãi, nhiều tiện ích" hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-021 | Section "Hướng dẫn thủ tục" hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-022 | Click CTA cuối section "Hướng dẫn thủ tục" | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-023 | Section Video Review hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-024 | Click play video trong section Review | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-025 | Điều hướng carousel Video Review next/prev | LDP-THULEAD | DOC-v1.4-23 | P3 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-026 | Section "Đánh giá khách hàng" hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-027 | Điều hướng carousel Đánh giá khách hàng next/prev | LDP-THULEAD | DOC-v1.4-23 | P3 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-028 | FAQ accordion hiển thị mặc định (2 mở/3 đóng) | LDP-THULEAD | DOC-v1.4-23 | P1 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-029 | Mở câu hỏi FAQ đang đóng | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-030 | Thu gọn câu hỏi FAQ đang mở | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-031 | Card hỗ trợ liên hệ hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-032 | Sticky Bottom Bar hiển thị mặc định | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-033 | Click CTA "Đăng ký nhận ưu đãi" ở Sticky Bar | LDP-THULEAD | DOC-v1.4-23 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-034 | Footer hiển thị khi nhúng vào LDP Thu Lead | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-035 | [Mobile] Nhãn tab danh mục gói khác desktop | LDP-THULEAD | DOC-v1.4-23 | P3 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-036 | [Mobile] Carousel gói cước hiển thị 1 card/lần | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-037 | Đổi Giá cước override → frontend cập nhật, giá SKU gốc không đổi | LDP-THULEAD | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-038 | Đổi Tên SKU gốc → Tên gói landing page tự đồng bộ (read-only) | LDP-THULEAD | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-039 | Check/uncheck SKU hiển thị trong tab → frontend cập nhật danh sách | LDP-THULEAD | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-040 | Kéo-thả đổi thứ tự gói trong tab → carousel đổi đúng thứ tự | LDP-THULEAD | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-041 | Đổi tab Mặc định → frontend hiển thị đúng tab active mặc định | LDP-THULEAD | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-042 | Verify Popup Form tư vấn áp dụng đúng khi mở từ LDP Thu Lead | LDP-THULEAD | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-043 | Tắt Hiển thị Top Header → không hiện trên frontend | LDP-THULEAD | DOC-v1.4-22 | P2 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-044 | Tắt Hiển thị 1 section bất kỳ → section biến mất frontend | LDP-THULEAD | DOC-v1.4-22 | P1 | Functional | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-045 | Popup Form thu lead hiển thị đủ layout khi mở (Desktop) | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-046 | Validation trường bắt buộc trong Popup Form thu lead khi submit thiếu dữ liệu | LDP-THULEAD | DOC-v1.4-23 | P2 | Negative | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-047 | [Mobile] Popup Form thu lead hiển thị đúng trên Mobile | LDP-THULEAD | DOC-v1.4-23 | P2 | UI | NEW | ✅ Đã tạo TC | — | — |
| SC-LDPTL-048 | [Mobile] Popup So sánh gói cước hiển thị đúng trên Mobile (cuộn ngang) | LDP-THULEAD | DOC-v1.4-23 | P3 | UI | NEW | ✅ Đã tạo TC | — | — |

### 4.1. Source Detail (verbatim quotes — mandatory per `references/quoting-guide.md`)

> Block ở mức REQ (per-SC Source Quote justify Given/When/Then đặt tại `test_scenario_map.md`).

#### REQ-LDPSA-001 — Header & top nav hiển thị khi nhúng vào LDP SA

**Source Quote:**
> "Khách hàng cá nhân · Khách hàng doanh nghiệp · Hồ Chí Minh · Đăng nhập · FPT Telecom · Sản phẩm dịch vụ · Tin tức · Đặc quyền hội viên · Thanh toán & hỗ trợ"

**Source Location:** `DOC-v1.4-21 frame "Templates 4: Gói SA_In progress... 🔵" · node id 279:34195 "Header and Footer" · block #1`

**Analyst Note:** Header là component dùng chung (instance), xuất hiện ở mọi LDP. Vẫn cần scenario integration-level verify hiển thị đúng khi nhúng vào chính trang LDP SA theo nguyên tắc UI coverage tối thiểu (không loại trừ chỉ vì "đã test ở nơi khác").

#### REQ-LDPSA-002 — Hero Banner hiển thị + CTA

**Source Quote:**
> "Deal ngày vàng 18.12 — Chốt Ngoại hạng Anh rinh cam" · CTA "Đăng ký ngay" / "Nhận tư vấn"

**Source Location:** `DOC-v1.4-21 frame "Frame 2144772018" · node id 901:20279 · block #2`

**Analyst Note:** Banner chính đầu trang, mục tiêu chuyển đổi (conversion) chính của LDP. 2 CTA khác hành vi (đăng ký trực tiếp vs yêu cầu tư vấn) — đích đến cụ thể chưa rõ, xem Clarification C-LDPSA-5.

#### REQ-LDPSA-003 — Countdown Promo Bar

**Source Quote:**
> "Ưu đãi duy nhất 18.12 — Tận hưởng không gian giải trí đỉnh cao — 83 Giờ : 36 phút : 16 Giây — Đăng ký ngay"

**Source Location:** `DOC-v1.4-21 frame "Frame 2144772002" · node id 279:34423 · block #3`

**Analyst Note:** Bar countdown nổi (overlay) đè lên đáy Hero. Là block tương tác theo thời gian thực (timer) — cần test cả trạng thái mặc định lẫn hành vi đếm ngược/hết hạn. Hành vi khi về 0 không thể hiện trong wireframe tĩnh → Clarification C-LDPSA-1.

#### REQ-LDPSA-004 — Sports Carousel (Thể thao trực tiếp)

**Source Quote:**
> "Thể thao trực tiếp - Không bỏ lỡ một giây nào — Bản quyền trực tiếp — HD/4K — Bình luận tiếng Việt/Anh" — 4 card: "Ngoại hạng Anh 2025/26", "V.League - Giải bóng đá Việt Nam", "FA Cup - Giải bóng đá Anh", "NBA - Giải bóng rổ hàng đầu thế giới"

**Source Location:** `DOC-v1.4-21 frame "Main Container" · node id 279:35383 · block #4 (phần trên)`

**Analyst Note:** Carousel có nút điều hướng prev/next `<`/`>`. Cần test trạng thái mặc định (4 card đầu) + hành vi điều hướng + biên (đầu/cuối danh sách).

#### REQ-LDPSA-005 — Entertainment Section (tabs + carousel phim)

**Source Quote:**
> "Giải trí toàn diện - Hơn cả thể thao — Cả gia đình đều có nội dung yêu thích - chỉ một gói duy nhất xem trọn vẹn" — tabs: "Phim bộ hot", "Điện ảnh Âu Mỹ đỉnh cao", "Anime hot"

**Source Location:** `DOC-v1.4-21 frame "Main Container" · node id 279:35383 · block #4 (phần dưới)`

**Analyst Note:** Filter tab + carousel poster phim. Tab "Phim bộ hot" ở trạng thái active mặc định (nút cam). Cần test default state, chuyển tab, điều hướng carousel, và CTA "Đăng ký ngay" cuối section.

#### REQ-LDPSA-006 — Bảng giá gói cước (Pricing comparison)

**Source Quote:**
> "Tận hưởng không gian giải trí đỉnh cao, sắc nét với FPT Play — Từ Ngoại hạng Anh đến các giải đấu thể thao hàng hàng đầu thế giới" — "Gói phổ biến nhất" (V.VIP2, 150.000đ) · V.VIP1 (120.000đ)

**Source Location:** `DOC-v1.4-21 frame "Main Container" · node id 1095:20497 · block #5`

**Analyst Note:** Block quan trọng nhất cho conversion — bảng so sánh 2 gói (V.VIP2 badge "phổ biến nhất", V.VIP1) với các hàng tính năng + giá + CTA riêng từng cột. Có nút prev/next 2 bên gợi ý còn gói khác — số lượng thực tế chưa xác nhận (Clarification C-LDPSA-7).

#### REQ-LDPSA-007 — Section Privileges (feature highlights)

**Source Quote:**
> "Trải nghiệm giải trí đỉnh cao — Không gian giải trí bất tận, sắc nét từng khung hình ngay tại ngôi nhà bạn" — "120+ Kênh truyền hình", "Chất lượng 4K-HDR", "Kho phim độc quyền", "Đa nền tảng"

**Source Location:** `DOC-v1.4-21 frame "Section" · node id 279:35959 · block #6`

**Analyst Note:** 4 feature card tĩnh + ảnh minh hoạ. Card "Chất lượng 4K-HDR" có viền màu khác biệt — chưa rõ là style tĩnh cố định hay trạng thái tương tác (Clarification C-LDPSA-2).

#### REQ-LDPSA-008 — Section BLV (bình luận viên)

**Source Quote:**
> "Thưởng thức trọn 380 trận đấu Ngoại hạng Anh — Cùng dàn BLV đẳng cấp từ FPT Play" — 8 BLV: Anh Quân, Biên Cương, Hoàng Hải, Linh Nắng, Nguyễn Thông, Phương Huyền, Quang Long, Quý Long

**Source Location:** `DOC-v1.4-21 frame "Frame 2144771955" · node id 279:36009 (Testimonial #1) · block #7 (phần trên)`

**Analyst Note:** Card "Biên Cương" có viền vàng nổi bật khác 7 card còn lại — ý nghĩa (BLV nổi bật/featured hay trạng thái chọn) chưa rõ (Clarification C-LDPSA-3).

#### REQ-LDPSA-009 — FAQ Accordion

**Source Quote:**
> "Câu hỏi thường gặp" — 5 câu hỏi, 2 câu đầu mở mặc định (icon "−"), 3 câu sau đóng (icon "+"): "Xem Ngoại Hạng Anh ở đâu là chính thống?", "Combo Internet FPT + FPT Play VIP Ngoại Hạng Anh bao gồm những gì?", "Combo Internet FPT Play VIP phù hợp với những ai?", "Lắp đặt Combo Internet FPT + FPT Play VIP mất bao lâu?", "Xem Ngoại Hạng Anh trên Combo Internet FPT Play VIP được mấy thiết bị cùng lúc?"

**Source Location:** `DOC-v1.4-21 frame "Frame 2144771955" · node id 279:36009 (Testimonial #2) · block #7 (phần giữa)`

**Analyst Note:** Accordion tương tác — cần test default state (2 mở/3 đóng), mở câu đóng, đóng câu đang mở. Hành vi có cho phép mở nhiều item cùng lúc hay không chưa xác nhận (Clarification C-LDPSA-4).

#### REQ-LDPSA-010 — Card hỗ trợ liên hệ (Contact support)

**Source Quote:**
> "Bạn cần hỗ trợ thêm — Đội ngũ FPT sẵn sàng đồng hành cùng bạn — Hotline: 1900 6600 — Website: fpt.vn — Hỗ trợ 24/7"

**Source Location:** `DOC-v1.4-21 frame "Frame 2144771955" · node id 279:36009 (cạnh FAQ) · block #7 (phần phải)`

**Analyst Note:** Card tĩnh cạnh FAQ, có thể có link tương tác trên số hotline (tel:) và website. Hành vi click chưa xác nhận rõ trong wireframe tĩnh.

#### REQ-LDPSA-011 — Promo strip cuối trang

**Source Quote:**
> "Ưu đãi duy nhất 18.12 - Số lượng có hạn — Tận hưởng không gian giải trí đỉnh cao — Đăng ký ngay"

**Source Location:** `DOC-v1.4-21 frame "Frame 2144772019" · node id 901:20280 · block #8`

**Analyst Note:** Banner CTA phụ trước Footer, cùng thông điệp với Countdown bar (#3) nhưng không có đồng hồ đếm ngược.

#### REQ-LDPSA-012 — Footer hiển thị khi nhúng vào LDP SA

**Source Quote:**
> "Công ty Cổ phần Viễn thông FPT — Giấy chứng nhận ĐKDN số 0101778163 ... — Về FPT Telecom / Khách hàng FPT Telecom / Sản phẩm dịch vụ"

**Source Location:** `DOC-v1.4-21 frame "Header and Footer" · node id 279:34422 · block #9`

**Analyst Note:** Component dùng chung — tương tự Header, vẫn cần scenario integration-level riêng cho trang LDP SA.

#### REQ-LDPSA-013 — UI Smoke Check cấp trang LDP SA

**Source Quote:** *(Implicit — no direct quote)*

**Source Location:** `DOC-v1.4-21 frame "Templates 4: Gói SA_In progress... 🔵" · node id 279:34194 (toàn frame)`

**Analyst Note:** Theo nguyên tắc UI coverage tối thiểu bắt buộc khi nguồn có Figma/wireframe (init.md §UI coverage): tạo 1 scenario duy nhất cấp trang verify toàn bộ 9 block (Header, Hero, Countdown bar, Sports carousel, Entertainment, Pricing table, Privileges, BLV+FAQ+Contact, Promo strip, Footer) hiển thị đầy đủ khi load trang — không lặp lại theo từng scenario con.

#### REQ-LDPSA-014 — Trạng thái + Thời gian hiệu lực (CMS) quyết định khả năng truy cập trang LDP SA

**Source Quote:**
> "Trạng thái: Đang chạy / Hết hạn / Nháp" · "Thời gian hiệu lực: Ngày bắt đầu — Ngày kết thúc" · "Redirect khi hết hạn: [URL]"

**Source Location:** `DOC-v1.4-22 §1 Danh sách Landing Page · §2 Wizard bước 2 "Thông tin trang"`

**Analyst Note:** Trạng thái LDP (hiển thị trên danh sách CMS) có vẻ suy ra từ Thời gian hiệu lực (chưa xác nhận có field nhập tay riêng hay không — C-LDPSA-9). Khi hết hạn, có field "Redirect khi hết hạn" cấu hình URL đích — đây là hành vi frontend quan trọng cần test riêng, khác hẳn giả định ban đầu (REQ-LDPSA-013) chỉ test hiển thị nội dung tĩnh.

#### REQ-LDPSA-015 — Toggle "Hiển thị" từng section (CMS) quyết định section đó có xuất hiện trên frontend

**Source Quote:**
> "Nhấn ✏ Sửa nội dung để chỉnh text/ảnh/link từng section. Toggle hiển thị để bật/tắt section trên trang."

**Source Location:** `DOC-v1.4-22 §3 Wizard bước 3 "Nội dung sections"`

**Analyst Note:** Mỗi trong 9 section (Hero, Countdown, Sports, Experience, Categories, Pricing, Experts, FAQ, Sticky) có toggle Hiển thị độc lập — đây là cơ chế content-driven trực tiếp ảnh hưởng đến scenario UI smoke check (SC-LDPSA-001) đã viết trước đó, vốn giả định TẤT CẢ 9 block luôn hiển thị. Cần bổ sung test khi 1 hoặc nhiều section bị tắt.

#### REQ-LDPSA-016 — Thứ tự sections cấu hình trên CMS quyết định thứ tự hiển thị frontend

**Source Quote:** *(Implicit — suy luận từ drag handle "⠿" quan sát ở đầu mỗi dòng section trong danh sách CMS)*

**Source Location:** `DOC-v1.4-22 §3 Wizard bước 3 "Nội dung sections"`

**Analyst Note:** Danh sách section có icon kéo-thả (⠿) ở mỗi dòng — suy luận hợp lý là hỗ trợ reorder, nhưng chưa xác nhận thao tác thực tế (chỉ quan sát tĩnh, chưa test kéo thả trên mockup).

#### REQ-LDPSA-017 — Nội dung Pricing (tiêu chí + gói cước) cấu hình CMS đồng bộ đúng ra frontend

**Source Quote:**
> "Quản lý tiêu chí — Các tiêu chí quyết định số dòng trong mục 'Thông tin gói cước' của mỗi gói bên dưới" · tiêu chí có "Phân loại nhập": Text / Yes-No · mỗi gói có Tên gói, Badge nhãn, Giá hiển thị, Text highlight, Thứ tự vị trí, Thông tin gói cước

**Source Location:** `DOC-v1.4-22 §4 Editor chi tiết section "Bảng giá & Đăng ký"`

**Analyst Note:** Đây là phát hiện quan trọng nhất — Pricing section frontend (đã phân tích ở REQ-LDPSA-006 từ Figma) hoá ra là output của 1 hệ thống cấu hình động (N tiêu chí × N gói cước), KHÔNG phải nội dung tĩnh cố định 2 cột như wireframe thể hiện. Đã quan sát trực tiếp gói thứ 3 "FPT Play Basic" (90.000đ) không có trong Figma — xác nhận 1 phần C-LDPSA-7 (có nhiều hơn 2 gói thực tế).

#### REQ-LDPSA-018 — Popup Form tư vấn chung (CMS) áp dụng đúng khi click "Nhận tư vấn"

**Source Quote:**
> "Cấu hình Popup Form tư vấn chung — Tiêu đề Popup: 'NHẬN TƯ VẤN MIỄN PHÍ'"

**Source Location:** `DOC-v1.4-22 §3 Wizard bước 3 (khối cấu hình cuối trang)`

**Analyst Note:** Resolve 1 phần C-LDPSA-5 — xác nhận CTA "Nhận tư vấn" (SC-LDPSA-005) mở popup (không phải điều hướng trang), tiêu đề lấy từ config CMS. Các CTA "Đăng ký ngay" vẫn chưa có nguồn xác nhận tương tự.

#### REQ-LDPSA-019 — Màu nền toàn trang (CMS) áp dụng đúng lên giao diện

**Source Quote:**
> "Màu nền toàn trang" — color picker + hex input, giá trị quan sát `#0a1628`

**Source Location:** `DOC-v1.4-22 §2 Wizard bước 2 "Thông tin trang"`

**Analyst Note:** Giá trị mặc định `#0a1628` khớp đúng tông nền tối của LDP SA quan sát trong Figma (REQ-LDPSA-002) — xác nhận đây là field điều khiển nền tổng thể trang, không phải nền riêng từng section.

#### REQ-LDPSA-020 — Cấu hình SEO (CMS) áp dụng đúng lên trang

**Source Quote:**
> "Meta Title" · "OG Image — ảnh share mạng xã hội" · "Meta Description" · khối "Xem trước hiển thị tìm kiếm Google (SEO snippet mockup)"

**Source Location:** `DOC-v1.4-22 §2 Wizard bước 2 "Thông tin trang"`

**Analyst Note:** Có preview dạng Google snippet ngay trong CMS — TC nên verify giá trị thực tế trong thẻ `<head>` (view-source) chứ không chỉ tin vào preview CMS (preview có thể không đồng bộ 100% với render thật).

#### REQ-LDPSA-021 — Popup Form thu lead (layout wireframe, dùng chung với LDP Thu Lead) — bổ sung 2026-07-23

**Source Quote:**
> Desktop (node `946:40523`): "NHẬN TƯ VẤN MIỄN PHÍ" / "Nhận ưu đãi tốt nhất hôm nay" / "Nhập họ và tên *" / "Nhập số điện thoại *" / "Chọn khu vực* *" (dropdown) / nút "Đăng ký tư vấn". Mobile (node `946:41414`, 375×812): cùng nội dung, modal full-width căn giữa màn hình, nền overlay tối phía sau.

**Source Location:** `DOC-v1.4-21 frame liên quan 946:40523 (desktop) / 946:41414 (mobile)`

**Analyst Note:** Bổ sung sau khi user hỏi coverage tương tự cho LDP-THULEAD (xem REQ-LDPTL-019) — trước đó LDP-SA chỉ có TC gián tiếp verify popup mở đúng tiêu đề khi click CTA (TC-004/005/009/018/021/022/031), chưa có TC riêng verify layout/field của chính popup và chưa có bản Mobile. Đã verify trực tiếp qua Figma screenshot (2026-07-23) — xác nhận cùng component dùng chung với LDP Thu Lead (REQ-LDPTL-019), chỉ khác nền/background theo từng trang.

### Module LDP-THULEAD

#### REQ-LDPTL-001 — Header hiển thị khi nhúng vào LDP Thu Lead

**Source Quote:** *(Header và Footer là component dùng chung, cùng instance đã ghi ở REQ-LDPSA-001)*

**Source Location:** `DOC-v1.4-23 node id 479:23222 (khu vực Header, mirror LDP SA)`

**Analyst Note:** Cùng nguyên tắc integration-level như LDP SA — dù dùng chung component, vẫn cần scenario riêng verify hiển thị đúng khi nhúng vào chính trang này.

#### REQ-LDPTL-002 — Top Header dải khuyến mãi

**Source Quote:**
> "🎁 Tặng ngay Modem Wi-Fi 6 trị giá 2.000.000đ + Miễn phí lắp đặt · Đăng ký ngay"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #1 Top Header`

**Analyst Note:** Block MỚI chưa từng xuất hiện ở LDP SA — dải thông báo cố định trên cùng trang (trên cả Header nav), có link CTA riêng. CMS mô tả: "Dải thông báo trên cùng trang: icon, nội dung ưu đãi, nút CTA" (DOC-v1.4-22 §5.1 dòng 01).

#### REQ-LDPTL-003 — Hero Banner + CTA

**Source Quote:**
> "GIẢM NGAY 50K — THANH TOÁN ONLINE TẠI FPT.VN VÀ HI FPT / ÁP DỤNG KHI MUA GÓI INTERNET VÀ CAMERA FPT" · CTA chính "ĐĂNG KÝ NGAY" · "ƯU ĐÃI ÁP DỤNG ĐẾN HẾT 31/05"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #3 Hero`

**Analyst Note:** CMS xác nhận CTA chính có URL thật `/dang-ky` (không phải mở popup như LDP SA), CTA phụ "Nhận tư vấn" có URL anchor `#cac-goi-cuoc` (DOC-v1.4-22 §5.2) — khác hẳn mô hình tương tác của LDP SA, xem Clarification C-LDPTL-4.

#### REQ-LDPTL-004 — Social Proof chạy chữ (Live ticker)

**Source Quote:**
> "🟢 Live · Trần Phương Tuấn (HCM) vừa đăng ký gói Sky 1Gbps · Đào Duy Tèo (HN) vừa đăng ký gói Sky 1Gbps · Nguyễn Hoàng Long (HCM) vừa đăng ký gói Sky 1Gbps · Minh Khanh (Đà Nẵng) vừa đăng ký gói Sky 1Gbps"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #4 Social Proof`

**Analyst Note:** Block MỚI — dải ticker cuộn ngang liên tục hiển thị hoạt động đăng ký gần đây (social proof). CMS mô tả "ẩn SĐT" (DOC-v1.4-22 §5.1 dòng 03) — dữ liệu quan sát trong Figma không thấy SĐT hiển thị, chỉ tên+khu vực+gói, khớp mô tả.

#### REQ-LDPTL-005 — Danh sách gói Internet (tabs + carousel, SKU-linked)

**Source Quote:**
> "Chọn gói phù hợp giá tốt tại [Chọn khu vực]" · tabs "Internet gia đình"/"Combo Internet truyền hình"/"Internet doanh nghiệp" · card "FPT Speed X2" 999.000đ/tháng...

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #5 Danh sách gói`

**Analyst Note:** Phát hiện quan trọng nhất của module này — section này liên kết TRỰC TIẾP với module SKU/Product Hub qua CMS (DOC-v1.4-22 §5.3): Tên gói đồng bộ 1 chiều read-only từ SKU, Giá cước là override riêng cho landing page (không đồng bộ tự động, đã thấy lệch giá thật so với SKU gốc). Đây là mô hình dữ liệu khác hẳn Pricing của LDP SA (nhập tay độc lập, không rõ liên kết SKU — C-LDPSA-10).

#### REQ-LDPTL-006 — Popup So sánh gói cước

**Source Quote:**
> "So sánh các gói Internet phổ biến" — 5 gói (Internet GIGA, GIGA F1, SKY, SKY F1, Combo F-Game) × 6 hàng tiêu chí + "Lưu ý: chi phí mức giá gói cước internet sẽ thay đổi theo thời gian hiện hành và khu vực. Nhấn ngay vào nút đăng ký hoặc gọi 1900.6600 để nhận được thông tin chính xác nhất."

**Source Location:** `DOC-v1.4-23 node id 553:18974 "Pop_up - So sánh gói cước"`

**Analyst Note:** Block MỚI — modal riêng, trigger từ link "Bảng so sánh gói cước" trong section Danh sách gói. Bản thân wireframe ĐÃ ghi rõ giá/nội dung thay đổi theo thời gian/khu vực — xác nhận rất rõ nguyên tắc "không hardcode nội dung CMS-driven" (Project_rule.md §10.1 mục K) áp dụng mạnh cho section này.

#### REQ-LDPTL-007 — Section "Giá ưu đãi, nhiều tiện ích"

**Source Quote:**
> "Tốc độ băng thông lên đến 1Gbps" · "Wi-Fi 6 phủ sóng toàn ngôi nhà bạn" · "Độ trễ cực thấp chỉ khoảng 0,016s" · "Hỗ trợ kỹ thuật 24/7 tận nơi"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #7`

**Analyst Note:** CMS mô tả "6 chỉ số" (DOC-v1.4-22 §5.1 dòng 06) nhưng wireframe hiện tại chỉ cấu hình 4 — xem Clarification C-LDPTL-3.

#### REQ-LDPTL-008 — Section "Hướng dẫn thủ tục"

**Source Quote:**
> "Chuẩn bị giấy tờ" · "Thanh toán 299.000đ" · "Lắp đặt dịch vụ" + CTA "Đăng ký ngay" / "Nhận tư vấn"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #8`

**Analyst Note:** 3 step card cố định (CMS mô tả "Các bước đăng ký" — số bước có thể coi là fixed 3-step flow, không phải danh sách mở).

#### REQ-LDPTL-009 — Section Video Review

**Source Quote:**
> "Review Internet FPT có gì HOT 🔥" — carousel video, pagination "1/3"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #9`

**Analyst Note:** Block MỚI — carousel video (thumbnail + nút play + link YouTube theo CMS §5.1 dòng 07), khác hẳn dạng carousel card thông thường ở LDP SA.

#### REQ-LDPTL-010 — Section "Đánh giá khách hàng"

**Source Quote:**
> "Khách hàng nói gì sau khi lắp đặt?" — carousel testimonial (tên, khu vực, review, rating sao), pagination "1/3"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #10`

**Analyst Note:** Tương tự cấu trúc BLV/testimonial ở LDP SA nhưng có thêm rating sao + pagination rõ ràng (LDP SA không có pagination hiển thị).

#### REQ-LDPTL-011 — FAQ Accordion

**Source Quote:**
> "Câu hỏi thường gặp" — "Wi-Fi 7 trên hạ tầng XGS-PON là gì?" (mở), "Wi-Fi 7 có phù hợp cho nhu cầu gia đình và doanh nghiệp không?" (mở), 3 câu còn lại đóng

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #11`

**Analyst Note:** Cùng pattern 2 mở/3 đóng như LDP SA (REQ-LDPSA-009) — cùng Clarification về hành vi multi-open áp dụng tương tự (xem C-LDPTL, tham chiếu C-LDPSA-4).

#### REQ-LDPTL-012 — Card hỗ trợ liên hệ

**Source Quote:**
> "Bạn cần hỗ trợ thêm" — Hotline 1900 6600, Website fpt.vn, "Hỗ trợ 24/7"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #12 (cạnh FAQ)`

**Analyst Note:** Giống hệt mẫu Contact card của LDP SA (REQ-LDPSA-010) — cùng nguyên tắc không hardcode hotline/website cụ thể trong Expected (nội dung CMS-driven).

#### REQ-LDPTL-013 — Sticky Bottom Bar

**Source Quote:**
> "Giảm thêm 50k khi thanh toán online! / Số lượng có hạn - Mua ngay để nhận ưu đãi" + CTA "Đăng ký nhận ưu đãi"

**Source Location:** `DOC-v1.4-23 node id 479:23222 · block #13`

**Analyst Note:** Tương đương Promo strip cuối trang của LDP SA (REQ-LDPSA-011), khác nhãn CTA ("Đăng ký nhận ưu đãi" thay vì "Đăng ký ngay").

#### REQ-LDPTL-014 — Footer hiển thị khi nhúng vào LDP Thu Lead

**Source Quote:** *(Footer là component dùng chung, cùng instance đã ghi ở REQ-LDPSA-012)*

**Source Location:** `DOC-v1.4-23 node id 479:23222 (khu vực Footer, mirror LDP SA)`

**Analyst Note:** Cùng nguyên tắc integration-level như Header.

#### REQ-LDPTL-015 — UI Smoke Check cấp trang LDP Thu Lead

**Source Quote:** *(Implicit — no direct quote)*

**Source Location:** `DOC-v1.4-23 node id 479:23222 (toàn frame)`

**Analyst Note:** Theo nguyên tắc UI coverage tối thiểu bắt buộc (giống REQ-LDPSA-013) — 1 scenario duy nhất verify toàn bộ 14 block hiển thị đầy đủ khi load trang.

#### REQ-LDPTL-016 — Gói cước liên kết SKU (Product Hub) + override giá riêng landing page

**Source Quote:**
> "🔒 Tên gói đồng bộ tự động từ Product Hub - Chỉ đọc" · "Giá cước: 165.000đ/tháng" (giá SKU gốc INT-GIGA là 215.000đ)

**Source Location:** `DOC-v1.4-22 §5.3 Editor "Danh sách gói Internet"`

**Analyst Note:** Phát hiện qua thao tác trực tiếp trên CMS mockup (chọn gói "Internet Giga" để sửa) — quan sát rõ ràng cơ chế: Tên đồng bộ 1 chiều (không sửa được), Giá là trường override tự do không đồng bộ. Đây là rủi ro data-consistency chính của module.

#### REQ-LDPTL-017 — Popup Form tư vấn chung áp dụng trên LDP Thu Lead

**Source Quote:**
> "Cấu hình Popup Form tư vấn chung — Tiêu đề Popup: 'NHẬN TƯ VẤN MIỄN PHÍ'" (cấu hình dùng CHUNG toàn hệ thống, đã ghi nhận ở REQ-LDPSA-018)

**Source Location:** `DOC-v1.4-22 §5.1 (khối cuối wizard bước 3, LDP Thu Lead)`

**Analyst Note:** Xác nhận cùng 1 config popup dùng chung cho MỌI template (LDP SA + LDP Thu Lead) — nhưng CHƯA rõ CTA nào trên LDP Thu Lead thực sự trigger popup này (khác LDP SA, các CTA ở đây có URL riêng — xem C-LDPTL-4). Scenario/TC ở module này cần gate theo C-LDPTL-4 trước khi khẳng định.

#### REQ-LDPTL-018 — Toggle Hiển thị Top Header / section (CMS)

**Source Quote:** *(Implicit — cùng cơ chế toggle "Hiển thị" per-section đã thấy ở LDP SA REQ-LDPSA-015, áp dụng cho cả Top Header)*

**Source Location:** `DOC-v1.4-22 §5.1 Wizard bước 3, LDP Thu Lead`

**Analyst Note:** Mỗi trong 11 section (kể cả Top Header, khác LDP SA nơi Hero không có toggle) đều có toggle Hiển thị riêng — verify khi tắt, section biến mất đúng trên frontend.

#### REQ-LDPTL-019 — Popup Form thu lead (layout wireframe, dùng chung với LDP SA) — bổ sung 2026-07-23

**Source Quote:**
> Desktop (node `946:34217`): "NHẬN TƯ VẤN MIỄN PHÍ" / "Nhận ưu đãi tốt nhất hôm nay" / "Nhập họ và tên *" / "Nhập số điện thoại *" / "Chọn khu vực* *" (dropdown) / nút "Đăng ký tư vấn". Mobile (node `946:42889`, 375×812): cùng nội dung, modal full-width căn giữa màn hình, nền overlay tối phía sau.

**Source Location:** `DOC-v1.4-23 frame liên quan 946:34217 (desktop) / 946:42889 (mobile), section 510:27303`

**Analyst Note:** Bổ sung sau khi user hỏi coverage — trước đó chỉ có TC gián tiếp verify popup mở đúng tiêu đề khi click CTA (SC-LDPTL-015, SC-LDPTL-042), chưa có TC riêng verify layout/field của chính popup (3 field, dấu `*` bắt buộc, nút submit) và chưa có bản Mobile. Đã verify trực tiếp qua Figma screenshot (2026-07-23) — xác nhận cả 2 breakpoint cùng cấu trúc field, chỉ khác style modal (card nổi giữa trang có margin ở desktop vs full-width sát viền ở mobile).

## 5. Test Data Summary
| Module | DOC Source | Fields chính | Số bộ valid | Số bộ invalid | Có boundary? |
|--------|-----------|-------------|-------------|---------------|-------------|
| LDP-SA | DOC-v1.4-21 | Countdown timer, Carousel index, FAQ accordion state, Tab selection | 6 | 0 | Có (carousel đầu/cuối, countdown 00:00:00) |
| LDP-SA | DOC-v1.4-22 | Trạng thái LDP, Toggle Hiển thị section/gói, Tiêu chí Pricing (Phân loại nhập), Thứ tự vị trí gói, Badge nhãn, Màu nền, SEO fields | 8 | 3 | Có (0 section hiển thị, 1 gói duy nhất, Nháp/Hết hạn) |
| LDP-THULEAD | DOC-v1.4-23 | Tab danh mục gói (active), Carousel index (gói/video/testimonial), FAQ accordion state, CTA URL type (real-nav/anchor/popup/placeholder) | 6 | 0 | Có (carousel đầu/cuối 4 gói, tab đầu/cuối, mobile 1-card boundary) |
| LDP-THULEAD | DOC-v1.4-22 | Giá cước override vs Giá SKU gốc, Toggle Hiển thị section/Top Header, Check/uncheck SKU hiển thị tab, Thứ tự kéo-thả gói, Tab Mặc định | 7 | 2 | Có (0 gói hiển thị trong tab, giá override = 0/rỗng) |

## 6. Clarifications & Blockers
| # | Req ID | DOC Source | Vấn đề | Answer | Status | Ngày resolve | Ảnh hưởng |
|---|--------|-----------|--------|--------|--------|-------------|-----------|
| C-LDPSA-1 | REQ-LDPSA-003 | DOC-v1.4-21 | Hành vi countdown khi về 00:00:00 chưa rõ | — | Open | — | Non-blocking (test theo hành vi mặc định UI, xác nhận sau) |
| C-LDPSA-2 | REQ-LDPSA-007 | DOC-v1.4-21 | Viền nổi bật card "Chất lượng 4K-HDR" — style tĩnh hay trạng thái tương tác | — | Open | — | Non-blocking |
| C-LDPSA-3 | REQ-LDPSA-008 | DOC-v1.4-21 | Viền vàng card BLV "Biên Cương" — ý nghĩa + card có click được không | — | Open | — | Non-blocking |
| C-LDPSA-4 | REQ-LDPSA-009 | DOC-v1.4-21 | FAQ accordion: mở nhiều item cùng lúc hay auto-collapse item khác | — | Open | — | BLOCKER cho TC hành vi mở/đóng chi tiết (§ordering) |
| C-LDPSA-5 | REQ-LDPSA-002 | DOC-v1.4-21 | Đích đến các CTA "Đăng ký ngay"/"Nhận tư vấn" (trang/form/modal nào) | Modal "Form thu lead" (node 946:40523/946:41414) — tiêu đề "NHẬN TƯ VẤN MIỄN PHÍ", 3 field (Họ tên*, SĐT*, Khu vực**) + nút "Đăng ký tư vấn"; khớp "Popup Form tư vấn chung" đã thấy ở CMS | Resolved | 2026-07-23 | Cập nhật Expected Result các TC CTA (004,005,009,018,021,022,031) theo hành vi popup đã xác nhận |
| C-LDPSA-6 | — | DOC-v1.4-21 | Wireframe chỉ có breakpoint desktop (1920px), chưa có mobile/tablet | SAI — có breakpoint Mobile (375px, node 946:28659) đầy đủ 9 block, mirror desktop với 3 khác biệt: vị trí Countdown bar, carousel Pricing 1-card, FAQ mặc định chỉ mở 1 câu | Resolved (scoped) | 2026-07-23 | Bổ sung 3 scenario/TC trọng điểm cho khác biệt mobile (theo quyết định user — không nhân bản toàn bộ desktop sang mobile) |
| C-LDPSA-7 | REQ-LDPSA-006 | DOC-v1.4-21 | Tổng số gói cước thực tế trong carousel bảng giá (chỉ thấy 2 gói V.VIP2/V.VIP1) | Xác nhận 1 phần: CMS hỗ trợ ≥3 gói (đã thấy "FPT Play Basic") | Partially Resolved | 2026-07-23 | Cập nhật TC boundary carousel — không giả định cố định 2 gói |
| C-LDPSA-8 | REQ-LDPSA-014 | DOC-v1.4-22 | Hành vi trang khi Trạng thái = "Nháp" (Draft) — công khai truy cập được không, hay 404/preview-only cho admin | — | Open | — | BLOCKER cho Expected Result chi tiết của SC-LDPSA-035 |
| C-LDPSA-9 | REQ-LDPSA-014 | DOC-v1.4-22 | Ý nghĩa chính xác cột "Hiển thị" trên danh sách LDP so với cột "Trạng thái" — 2 field độc lập hay phụ thuộc nhau (Hiển thị chỉ active được khi Trạng thái=Đang chạy) | — | Open | — | Non-blocking, ảnh hưởng cách viết Precondition cho nhóm TC CMS-001..003 |
| C-LDPSA-10 | REQ-LDPSA-017 | DOC-v1.4-22 | Dữ liệu gói cước trong Pricing section có đồng bộ/liên kết với module "Thông tin sản phẩm (SKUs)" hay hoàn toàn nhập tay độc lập trong LDP builder | — | Open | — | Ảnh hưởng phạm vi TC Data-Consistency (TC-LDPSA-033/036 cũ) — cần xác nhận trước khi coi 2 module đó phải khớp dữ liệu |
| C-LDPSA-11 | REQ-LDPSA-015 | DOC-v1.4-22 | Label "LDP SA (FPT Play) (10 sections)" nhưng danh sách chỉ hiển thị 9 dòng section có thể toggle — lệch 1, chưa rõ do tính cả Header/Footer cố định hay lỗi label | — | Open | — | Non-blocking — ghi nhận như 1 rủi ro data-consistency của chính CMS (RISK-LDPSA-08) |
| C-LDPSA-12 | — | DOC-v1.4-21 | Có 2 frame desktop trùng tên trong cùng section Figma (`279:34194` đã dùng phân tích, `901:26035` chưa khảo sát) — chưa xác nhận bản nào canonical, rủi ro 2 bản lệch nội dung | — | Open | — | Non-blocking cho v1.0 (đã chọn `279:34194` làm nguồn chính thức) — cần xác nhận với designer trước khi automation nếu phát hiện lệch |
| C-LDPTL-1 | — | DOC-v1.4-23 | Có 2 frame desktop cùng nội dung trong Figma (`479:23222` canonical đã chọn, `510:26052`/`510:26055` bản draft "CTA Bar" — 1 node con `510:26122` render lỗi 1×1px) | — | Open | — | Non-blocking cho v1.0 (đã chọn `479:23222` làm nguồn chính thức vì render đầy đủ) — cần xác nhận designer trước automation |
| C-LDPTL-2 | REQ-LDPTL-005 | DOC-v1.4-23 | Nhãn tab active khác nhau giữa desktop ("Internet gia đình") và mobile ("Internet cá nhân") — chưa rõ chủ đích hay lỗi đồng bộ | — | Open | — | Non-blocking — TC Mobile ghi nhận đúng nhãn quan sát được, không giả định phải khớp desktop |
| C-LDPTL-3 | REQ-LDPTL-007 | DOC-v1.4-22 | CMS mô tả section "Ưu đãi, tiện ích" hỗ trợ "6 chỉ số" nhưng wireframe hiện tại chỉ cấu hình/hiển thị 4 card | — | Open | — | Non-blocking — TC verify theo số lượng card đang cấu hình thực tế (CMS-driven), không hardcode "4" cứng |
| C-LDPTL-4 | REQ-LDPTL-003 | DOC-v1.4-22 | CTA "Đăng ký ngay"/"Mua ngay" có field URL riêng biệt (Hero CTA chính=`/dang-ky` điều hướng trang thật, CTA phụ=`#cac-goi-cuoc` anchor scroll, gói cước CTA chính=`#` placeholder) — KHÁC giả định "luôn mở Popup Form tư vấn chung" đã áp dụng cho LDP SA | Xác nhận 1 phần qua CMS: Hero CTA chính = real navigation `/dang-ky`; Hero CTA phụ = anchor scroll `#cac-goi-cuoc`; CTA "Mua ngay" trên card gói cước = `#` placeholder (chưa rõ đích thật); CTA "Nhận tư vấn" (text link trên card gói + Sticky Bar + Hướng dẫn thủ tục) suy luận mở Popup Form tư vấn chung (cùng cấu hình §5.1) nhưng CHƯA xác nhận trực tiếp từng nút | Partially Resolved | 2026-07-23 | BLOCKER cho Expected Result chi tiết của TC click "Mua ngay" (SC-LDPTL-014/018) — cần BA/Dev xác nhận đích thật trước khi automation; TC hiện tại viết Expected ở mức "điều hướng/mở đúng đích cấu hình" thay vì hardcode 1 hành vi cụ thể |

### 6.1. Clarification Source Detail (per `references/quoting-guide.md` EC6)

#### C1 — Hành vi countdown khi hết giờ

**Source Quote (ambiguous):**
> "83 : Giờ — 36 : phút — 16 : Giây" (chỉ hiển thị 1 giá trị tĩnh tại thời điểm thiết kế, không có annotation về trạng thái 00:00:00)

**Source Location:** `DOC-v1.4-21 node id 279:34423 · block #3`

**Analyst Note:** Wireframe tĩnh không thể thể hiện hành vi runtime. Đề xuất: xác nhận với BA/Dev — ẩn bar, hiện "Đã hết ưu đãi", hay disable CTA.

#### C4 — FAQ accordion: multi-open hay single-open

**Source Quote (ambiguous):**
> Trạng thái mặc định cho thấy 2/5 câu hỏi cùng mở ("Xem Ngoại Hạng Anh ở đâu là chính thống?" và "Combo Internet FPT + FPT Play VIP Ngoại Hạng Anh bao gồm những gì?")

**Source Location:** `DOC-v1.4-21 node id 279:36009 · block #7 (FAQ)`

**Analyst Note:** 2 item mở đồng thời ở trạng thái mặc định gợi ý accordion hỗ trợ multi-open, nhưng không có annotation xác nhận hành vi khi user click thêm 1 câu thứ 3 (giữ 2 câu cũ mở, hay tự đóng bớt). Cần BA/Dev xác nhận trước khi viết TC chi tiết cho hành vi click thứ 2/thứ 3.

#### C8 — Hành vi trang khi Trạng thái "Nháp"

**Source Quote (ambiguous):**
> "Trạng thái: ... Nháp" (badge xám, dòng "Wi-Fi 7 Launch" trong danh sách LDP) — không có annotation về việc URL có truy cập công khai được không

**Source Location:** `DOC-v1.4-22 §1 Danh sách Landing Page`

**Analyst Note:** Cần BA/Dev xác nhận: URL LDP ở trạng thái Nháp trả về 404, redirect, hay hiển thị nội dung kèm watermark "preview" chỉ cho user đã login CMS.

#### C10 — Nguồn dữ liệu gói cước Pricing: nhập tay hay đồng bộ SKU

**Source Quote (ambiguous):**
> Editor "Bảng giá & Đăng ký" cho phép nhập trực tiếp Tên gói/Giá/Thông tin gói cước theo từng LDP, không quan sát thấy dropdown "chọn từ SKU" liên kết tới màn hình "Thông tin sản phẩm (SKUs)"

**Source Location:** `DOC-v1.4-22 §4 Editor chi tiết section "Bảng giá & Đăng ký"`

**Analyst Note:** Nếu 2 module hoàn toàn độc lập, Risk RISK-LDPSA-03 (lệch giá CMS vs SKU) cần viết lại theo hướng "rủi ro nhập tay trùng lặp/lệch giữa 2 nơi" thay vì "đồng bộ tự động lỗi". Cần xác nhận trước khi generate-tc automation.

#### C-LDPTL-1 — 2 frame desktop trùng nội dung, chưa rõ bản canonical

**Source Quote (ambiguous):**
> Node `479:23222` "Templates 5: Thu Lead_ In progress... ✅" (1920×6010.6) render đầy đủ nội dung; node `510:26055` (wrapper "CTA Bar") cùng nội dung + thêm dải ticker, nhưng node con `510:26122` bên trong render chỉ 1×1 pixel khi screenshot

**Source Location:** `DOC-v1.4-23 canvas node 1:5, section 510:27303`

**Analyst Note:** Node lỗi render (`510:26122`) là dấu hiệu mạnh cho thấy `510:26055` là bản nháp/WIP chưa hoàn thiện — đã chọn `479:23222` làm nguồn chính thức. Cùng dạng rủi ro đã gặp ở LDP SA (C-LDPSA-12).

#### C-LDPTL-2 — Nhãn tab active lệch giữa desktop và mobile

**Source Quote (ambiguous):**
> Desktop: tab "Internet gia đình" active, thứ tự (Internet gia đình, Combo Internet truyền hình, Internet doanh nghiệp). Mobile (`946:43672`): tab "Internet cá nhân" active, thứ tự (Internet cá nhân, Internet gia đình, Combo Internet truyền hình)

**Source Location:** `DOC-v1.4-23 block #5 (desktop) vs node 946:43672 (mobile)`

**Analyst Note:** Không có annotation giải thích khác biệt — có thể là chủ đích (mobile ưu tiên gói cá nhân) hoặc lỗi đồng bộ giữa 2 bản thiết kế. Cần BA/Dev xác nhận trước khi coi 1 trong 2 là "sai".

#### C-LDPTL-3 — Số chỉ số hiển thị section "Ưu đãi, tiện ích" (CMS nói 6, wireframe có 4)

**Source Quote (ambiguous):**
> CMS §5.1 dòng 06 mô tả section hỗ trợ "6 chỉ số"; wireframe `479:23222` block #7 chỉ hiển thị 4 card ("Tốc độ băng thông...", "Wi-Fi 6...", "Độ trễ...", "Hỗ trợ kỹ thuật...")

**Source Location:** `DOC-v1.4-22 §5.1` vs `DOC-v1.4-23 block #7`

**Analyst Note:** Có thể 6 là giới hạn tối đa cấu hình được, hiện chỉ bật 4; hoặc mô tả CMS không khớp thực tế. TC nên verify "đúng số card đang cấu hình" (CMS-driven, không hardcode con số cố định) theo Rule K.

#### C-LDPTL-4 — Đích đến thật của từng CTA (real-nav / anchor / popup / placeholder)

**Source Quote (ambiguous):**
> CMS Editor Hero: field "URL khi bấm" = `/dang-ky` cho CTA chính, `#cac-goi-cuoc` cho CTA phụ (DOC-v1.4-22 §5.2); card gói cước nút "Mua ngay" quan sát trong Figma trỏ `#` (placeholder, chưa gán URL thật trong mockup)

**Source Location:** `DOC-v1.4-22 §5.2 Editor Hero` + `DOC-v1.4-23 block #5`

**Analyst Note:** Đây là mô hình đa dạng nhất trong 2 module đã phân tích — LDP SA giả định MỌI CTA đều mở cùng 1 Popup Form, còn LDP Thu Lead có ít nhất 3 loại đích khác nhau xác nhận qua field CMS. TC cho các CTA còn chưa xác nhận (nút "Mua ngay" trên card, trong popup so sánh) nên viết Expected Result ở mức "điều hướng/mở đúng đích đã cấu hình" thay vì khẳng định cứng 1 hành vi, tránh false-negative khi BA/Dev xác nhận đích thật khác giả định.

## 7. Automation Context (nếu có)
- **Framework:** Playwright TypeScript
- **POM path:** 10_source-code/ (chưa scaffold — chạy `/init-source-code --archetype playwright-ts` khi cần)
- **Naming convention:** TBD — xác lập khi implement-automation

## 8. Deliverable Files Reference
| File | Đường dẫn | Mô tả |
|------|-----------|-------|
| Requirement Traceability | `02_analyze-requirements/v1.4/cms_ldp_t45/requirement_traceability.md` | Ma trận truy vết |
| Test Scenario Map | `02_analyze-requirements/v1.4/cms_ldp_t45/test_scenario_map.md` | Chi tiết scenarios |
| Test Data Catalog | `02_analyze-requirements/v1.4/cms_ldp_t45/test_data_catalog.md` | Dữ liệu test |
| Risk Assessment | `02_analyze-requirements/v1.4/cms_ldp_t45/risk_assessment.md` | Đánh giá rủi ro |

## 9. TC Generation Log
> Header khớp generate-tc. Mode ∈ standard / comprehensive / selective.

| DOC ID | Ngày generate | Tổng TC | File output | Priority | Mode | Techniques | Review Status |
|--------|--------------|---------|-------------|----------|------|------------|---------------|
| — | ⏳ **chưa chạy trong ecp** | — | — | — | — | — | — |

> **KHÔNG kế thừa TC Generation Log của bản gốc** (`fragments/TC-LDPSA-v1.0.xlsx`, 63 TC, "100/100 APPROVED", mode `qc7`):
> đó là kết quả chạy trong project khác, file TC không tồn tại trong ecp, và mode `qc7` không có trong skill generate-tc của ecp.
> **Next:** `/generate-tc --version v1.4 --module CMS_LDP_T45` (109 SC → dự kiến 109 TC standard mode), rồi `/review-tc`.

## 10. ID Renumber Log (2026-08-07 — merge vào ecp)

### DOC ID
| ID cũ (project QC kia) | ID mới (ecp) | File gốc | Trên đĩa? |
|---|---|---|---|
| DOC-v1.0-FIG-01 | **DOC-v1.4-21** | `DOC-v1.0-FIG-01-LDP-SA-wireframe.md` (Figma 279:34194) | ❌ không có |
| DOC-v1.0-CMS-01 | **DOC-v1.4-22** | `DOC-v1.0-CMS-01-cms-ldp-admin.md` (CMS Admin Standalone HTML) | ❌ không có |
| DOC-v1.0-FIG-02 | **DOC-v1.4-23** | `DOC-v1.0-FIG-02-LDP-ThuLead-wireframe.md` (Figma 479:23222) | ❌ không có |

### REQ ID
**Không đổi** — `REQ-LDPSA-001..021` + `REQ-LDPTL-001..019` đã đúng `Project_rule §1.2`.

### SC ID — đầy đủ 109 dòng (thứ tự giữ đúng §4 Scenario Index bản gốc)
| SC cũ | SC mới | Module |
|---|---|---|
| SC-LDPSA-UI-001 | **SC-LDPSA-001** | LDP-SA |
| SC-LDPSA-UI-002 | **SC-LDPSA-002** | LDP-SA |
| SC-LDPSA-UI-003 | **SC-LDPSA-003** | LDP-SA |
| SC-LDPSA-UI-004 | **SC-LDPSA-004** | LDP-SA |
| SC-LDPSA-UI-005 | **SC-LDPSA-005** | LDP-SA |
| SC-LDPSA-UI-006 | **SC-LDPSA-006** | LDP-SA |
| SC-LDPSA-UI-007 | **SC-LDPSA-007** | LDP-SA |
| SC-LDPSA-UI-008 | **SC-LDPSA-008** | LDP-SA |
| SC-LDPSA-UI-009 | **SC-LDPSA-009** | LDP-SA |
| SC-LDPSA-UI-010 | **SC-LDPSA-010** | LDP-SA |
| SC-LDPSA-UI-011 | **SC-LDPSA-011** | LDP-SA |
| SC-LDPSA-UI-012 | **SC-LDPSA-012** | LDP-SA |
| SC-LDPSA-UI-013 | **SC-LDPSA-013** | LDP-SA |
| SC-LDPSA-UI-014 | **SC-LDPSA-014** | LDP-SA |
| SC-LDPSA-UI-015 | **SC-LDPSA-015** | LDP-SA |
| SC-LDPSA-UI-016 | **SC-LDPSA-016** | LDP-SA |
| SC-LDPSA-UI-017 | **SC-LDPSA-017** | LDP-SA |
| SC-LDPSA-UI-018 | **SC-LDPSA-018** | LDP-SA |
| SC-LDPSA-UI-019 | **SC-LDPSA-019** | LDP-SA |
| SC-LDPSA-UI-020 | **SC-LDPSA-020** | LDP-SA |
| SC-LDPSA-UI-021 | **SC-LDPSA-021** | LDP-SA |
| SC-LDPSA-UI-022 | **SC-LDPSA-022** | LDP-SA |
| SC-LDPSA-UI-023 | **SC-LDPSA-023** | LDP-SA |
| SC-LDPSA-UI-024 | **SC-LDPSA-024** | LDP-SA |
| SC-LDPSA-UI-025 | **SC-LDPSA-025** | LDP-SA |
| SC-LDPSA-UI-026 | **SC-LDPSA-026** | LDP-SA |
| SC-LDPSA-UI-027 | **SC-LDPSA-027** | LDP-SA |
| SC-LDPSA-UI-028 | **SC-LDPSA-028** | LDP-SA |
| SC-LDPSA-UI-029 | **SC-LDPSA-029** | LDP-SA |
| SC-LDPSA-UI-030 | **SC-LDPSA-030** | LDP-SA |
| SC-LDPSA-UI-031 | **SC-LDPSA-031** | LDP-SA |
| SC-LDPSA-UI-032 | **SC-LDPSA-032** | LDP-SA |
| SC-LDPSA-CMS-001 | **SC-LDPSA-033** | LDP-SA |
| SC-LDPSA-CMS-002 | **SC-LDPSA-034** | LDP-SA |
| SC-LDPSA-CMS-003 | **SC-LDPSA-035** | LDP-SA |
| SC-LDPSA-CMS-004 | **SC-LDPSA-036** | LDP-SA |
| SC-LDPSA-CMS-005 | **SC-LDPSA-037** | LDP-SA |
| SC-LDPSA-CMS-006 | **SC-LDPSA-038** | LDP-SA |
| SC-LDPSA-CMS-007 | **SC-LDPSA-039** | LDP-SA |
| SC-LDPSA-CMS-008 | **SC-LDPSA-040** | LDP-SA |
| SC-LDPSA-CMS-009 | **SC-LDPSA-041** | LDP-SA |
| SC-LDPSA-CMS-010 | **SC-LDPSA-042** | LDP-SA |
| SC-LDPSA-CMS-011 | **SC-LDPSA-043** | LDP-SA |
| SC-LDPSA-CMS-012 | **SC-LDPSA-044** | LDP-SA |
| SC-LDPSA-CMS-013 | **SC-LDPSA-045** | LDP-SA |
| SC-LDPSA-CMS-014 | **SC-LDPSA-046** | LDP-SA |
| SC-LDPSA-CMS-015 | **SC-LDPSA-047** | LDP-SA |
| SC-LDPSA-CMS-016 | **SC-LDPSA-048** | LDP-SA |
| SC-LDPSA-CMS-017 | **SC-LDPSA-049** | LDP-SA |
| SC-LDPSA-CMS-018 | **SC-LDPSA-050** | LDP-SA |
| SC-LDPSA-CMS-019 | **SC-LDPSA-051** | LDP-SA |
| SC-LDPSA-CMS-020 | **SC-LDPSA-052** | LDP-SA |
| SC-LDPSA-UI-033 | **SC-LDPSA-053** | LDP-SA |
| SC-LDPSA-UI-034 | **SC-LDPSA-054** | LDP-SA |
| SC-LDPSA-CMS-021 | **SC-LDPSA-055** | LDP-SA |
| SC-LDPSA-UI-035 | **SC-LDPSA-056** | LDP-SA |
| SC-LDPSA-UI-036 | **SC-LDPSA-057** | LDP-SA |
| SC-LDPSA-UI-037 | **SC-LDPSA-058** | LDP-SA |
| SC-LDPSA-UI-038 | **SC-LDPSA-059** | LDP-SA |
| SC-LDPSA-UI-039 | **SC-LDPSA-060** | LDP-SA |
| SC-LDPSA-UI-040 | **SC-LDPSA-061** | LDP-SA |
| SC-LDPTL-UI-001 | **SC-LDPTL-001** | LDP-THULEAD |
| SC-LDPTL-UI-002 | **SC-LDPTL-002** | LDP-THULEAD |
| SC-LDPTL-UI-003 | **SC-LDPTL-003** | LDP-THULEAD |
| SC-LDPTL-UI-004 | **SC-LDPTL-004** | LDP-THULEAD |
| SC-LDPTL-UI-005 | **SC-LDPTL-005** | LDP-THULEAD |
| SC-LDPTL-UI-006 | **SC-LDPTL-006** | LDP-THULEAD |
| SC-LDPTL-UI-007 | **SC-LDPTL-007** | LDP-THULEAD |
| SC-LDPTL-UI-008 | **SC-LDPTL-008** | LDP-THULEAD |
| SC-LDPTL-UI-009 | **SC-LDPTL-009** | LDP-THULEAD |
| SC-LDPTL-UI-010 | **SC-LDPTL-010** | LDP-THULEAD |
| SC-LDPTL-UI-011 | **SC-LDPTL-011** | LDP-THULEAD |
| SC-LDPTL-UI-012 | **SC-LDPTL-012** | LDP-THULEAD |
| SC-LDPTL-UI-013 | **SC-LDPTL-013** | LDP-THULEAD |
| SC-LDPTL-UI-014 | **SC-LDPTL-014** | LDP-THULEAD |
| SC-LDPTL-UI-015 | **SC-LDPTL-015** | LDP-THULEAD |
| SC-LDPTL-UI-016 | **SC-LDPTL-016** | LDP-THULEAD |
| SC-LDPTL-UI-017 | **SC-LDPTL-017** | LDP-THULEAD |
| SC-LDPTL-UI-018 | **SC-LDPTL-018** | LDP-THULEAD |
| SC-LDPTL-UI-019 | **SC-LDPTL-019** | LDP-THULEAD |
| SC-LDPTL-UI-020 | **SC-LDPTL-020** | LDP-THULEAD |
| SC-LDPTL-UI-021 | **SC-LDPTL-021** | LDP-THULEAD |
| SC-LDPTL-UI-022 | **SC-LDPTL-022** | LDP-THULEAD |
| SC-LDPTL-UI-023 | **SC-LDPTL-023** | LDP-THULEAD |
| SC-LDPTL-UI-024 | **SC-LDPTL-024** | LDP-THULEAD |
| SC-LDPTL-UI-025 | **SC-LDPTL-025** | LDP-THULEAD |
| SC-LDPTL-UI-026 | **SC-LDPTL-026** | LDP-THULEAD |
| SC-LDPTL-UI-027 | **SC-LDPTL-027** | LDP-THULEAD |
| SC-LDPTL-UI-028 | **SC-LDPTL-028** | LDP-THULEAD |
| SC-LDPTL-UI-029 | **SC-LDPTL-029** | LDP-THULEAD |
| SC-LDPTL-UI-030 | **SC-LDPTL-030** | LDP-THULEAD |
| SC-LDPTL-UI-031 | **SC-LDPTL-031** | LDP-THULEAD |
| SC-LDPTL-UI-032 | **SC-LDPTL-032** | LDP-THULEAD |
| SC-LDPTL-UI-033 | **SC-LDPTL-033** | LDP-THULEAD |
| SC-LDPTL-UI-034 | **SC-LDPTL-034** | LDP-THULEAD |
| SC-LDPTL-UI-035 | **SC-LDPTL-035** | LDP-THULEAD |
| SC-LDPTL-UI-036 | **SC-LDPTL-036** | LDP-THULEAD |
| SC-LDPTL-CMS-001 | **SC-LDPTL-037** | LDP-THULEAD |
| SC-LDPTL-CMS-002 | **SC-LDPTL-038** | LDP-THULEAD |
| SC-LDPTL-CMS-003 | **SC-LDPTL-039** | LDP-THULEAD |
| SC-LDPTL-CMS-004 | **SC-LDPTL-040** | LDP-THULEAD |
| SC-LDPTL-CMS-005 | **SC-LDPTL-041** | LDP-THULEAD |
| SC-LDPTL-CMS-006 | **SC-LDPTL-042** | LDP-THULEAD |
| SC-LDPTL-CMS-007 | **SC-LDPTL-043** | LDP-THULEAD |
| SC-LDPTL-CMS-008 | **SC-LDPTL-044** | LDP-THULEAD |
| SC-LDPTL-UI-037 | **SC-LDPTL-045** | LDP-THULEAD |
| SC-LDPTL-UI-038 | **SC-LDPTL-046** | LDP-THULEAD |
| SC-LDPTL-UI-039 | **SC-LDPTL-047** | LDP-THULEAD |
| SC-LDPTL-UI-040 | **SC-LDPTL-048** | LDP-THULEAD |
