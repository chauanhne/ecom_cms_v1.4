# Requirement Traceability — v1.4 (module RBAC (Phân quyền tính năng))

> Tách từ `requirement_traceability.md` (v1.4 root, CMS gộp 4 module) — 2026-07-30, theo yêu cầu user tách CMS thành folder module riêng, đối xứng `phonggiaodich/`. Lịch sử tiến hóa REQ/SC đầy đủ (mốc cập nhật 1-15): xem `../MEMORY.md`.
> Text-level traceability: Source Quote per REQ ở `MEMORY.md §4.1` (nay `MEMORY.md` trong chính folder module này), per SC ở `test_scenario_map.md`.
>
> **Structure-lock:** giữ nguyên header cột + section dưới đây. KHÔNG tự thêm/bớt/đổi tên cột.

## 1. Traceability Matrix (REQ → DOC → SC)

### Module RBAC (Phân quyền tính năng) — DOC-v1.4-01
| REQ ID | Maps (Ref DOC) | DOC §section | Scenarios | Clarification |
|--------|----------------|--------------|-----------|---------------|
| REQ-RBAC-001 | — | §III.4.a Workflow | SC-RBAC-001 | — |
| REQ-RBAC-002 | — | §III.4.b BR01 | SC-RBAC-002 | — |
| REQ-RBAC-003 | — | §III.4.b BR02 | SC-RBAC-003, SC-RBAC-004, SC-RBAC-005 | — |
| REQ-RBAC-004 | — | §III.4.b BR03 | SC-RBAC-006, SC-RBAC-007 | C-CMS-027 (OPEN — conflict ảnh UI mới, giữ REQ như cũ) |
| REQ-RBAC-005 | — | §III.4.c (Ma trận mặc định) + DOC-v1.4-04 + DOC-v1.4-14 | SC-RBAC-008, SC-RBAC-009, SC-RBAC-010, SC-RBAC-011, SC-RBAC-013 | C-CMS-002, C-CMS-013, C-CMS-015 |
| REQ-RBAC-006 | — | §III.4 Pre-condition | SC-RBAC-012 | — |


> **Cột Maps (Ref DOC):** `req_notation: none`. DOC-v1.4-01 dùng nhãn "BR-xx" trong khối Business Rules NHƯNG reset theo từng chức năng (§III.1/2/3/4 mỗi mục có BR01 riêng) → KHÔNG phải ID toàn cục, không dùng làm khóa duy nhất. Định vị dùng `§section · BRxx` hoặc `§section · STT<n>`. Xem `Project_rule.md §9` addendum 2026-07-20.


## 2. Coverage Summary
- **Scenario có REQ + DOC source:** 13/13 (100%).
- **REQ có ≥1 scenario:** 6/6 (100%).
- Mốc cập nhật chính: 2026-07-21 tách 4 SC vi phạm 1-SC-1-Objective (8→12 SC, xem `../MEMORY.md §10`); 2026-07-22 (2) merge Screen "CMS Sidebar & Actions"+"API Backend Lớp 2" → 1 Screen Double-Gate 2 Block (xem `../MEMORY.md §11`); **2026-07-30 (11) +DOC-v1.4-14 (2 ảnh UI thật) → corroborate thêm C-CMS-015 (vẫn OPEN) + phát hiện C-CMS-027 mới (OPEN — Admin CMS conflict với REQ-RBAC-004, giữ REQ như cũ theo quyết định user).** SC count không đổi lúc đó (12 SC). **✅ 2026-07-31 +SC-RBAC-013** (Field/dropdown-row completeness, fix review-tc finding M3, để TC_04.9 hết orphan) → 12→**13 SC**, REQ-RBAC-005 nay có 5 scenario. **⚠️ Drift phát hiện + fix 2026-08-03 (`/health-check`):** dòng Coverage Summary này và `MEMORY.md §3` vẫn ghi 12 SC dù `test_scenario_map.md` đã có SC-RBAC-013 từ 2026-07-31 — đã sync lại.

## 3. Clarifications — Source Quote (ambiguous text)

#### C-CMS-002 — Module RBAC liệt kê nhiều chức năng "Ngoài phạm vi 1.3" không có đặc tả (non-blocking)
**Source Quote (ambiguous):**
> "Danh sách trang (Pages) | ... | Ngoài phạm vi 1.3" · "Sections | ... | Ngoài phạm vi 1.3" · "Blocks | ... | Ngoài phạm vi 1.3" · "Menu | ... | Ngoài phạm vi 1.3" · "Banner | ... | Ngoài phạm vi 1.3" · "FAQ | ... | Ngoài phạm vi 1.3" *(bảng "Ma trận phân quyền mặc định tham chiếu", §III.4.c)*

**Source Location:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`
**Analyst Note:** 6/10 module trong ma trận RBAC được chính tài liệu đánh dấu "Ngoài phạm vi 1.3" — các module CMS Page-Builder lõi này (quản lý Trang/Section/Block/Menu/Banner/kho FAQ chung) chưa có đặc tả workflow/business rule/field riêng trong doc này dù được tham chiếu nhiều lần (VD FAQ Accordion component §VI.A STT10 dẫn tới "kho FAQ chung", trường URL Slug Prefix §III.1.c STT2 dẫn tới "Quản lý Trang"). → chỉ 4 module có đặc tả đầy đủ: LDP, Quản lý Tin tức (Cấu hình thông tin hay), Quản lý Người dùng, Phân quyền tính năng (đúng 4 module cột "Note" = "Thuộc phạm vi 1.3"). Non-blocking — cần BA xác nhận 6 module kia thuộc scope phase khác hay đã có sẵn từ trước (không phải v1.4 mới).

**✅ Resolution (2026-07-20):** User xác nhận 6 module (Pages/Sections/Blocks/Menu/Banner/FAQ) **đã được phát triển ở version trước** (không thuộc v1.4), QC không join test các module này — đúng khớp với ghi chú "Ngoài phạm vi 1.3" của chính tài liệu. Scope phân tích v1.4 CMS giữ nguyên 4 module LDP/TAG/USER/RBAC, không mở rộng REQ/SC mới cho 6 module kia. Status: RESOLVED.

#### C-CMS-015 — RBAC: "Cấu hình Thông tin hay" (TAG) có hàng ma trận riêng hay gộp chung "Quản lý Tin tức"? (non-blocking, OPEN)
**Source Quote (ambiguous, PRD):**
> "Landing Page (LDP) | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" · "Quản lý Tin tức | Y | Y | Y | Y | Y | Y | Y | N | Thuộc phạm vi 1.3" *(không có hàng riêng tên "Cấu hình Thông tin hay" trong bảng ma trận PRD)*

**Source Location:** `DOC-v1.4-01 §III.4.c "Ma trận phân quyền mặc định tham chiếu", page 16-17`

**Source Quote (design prototype, đối chiếu):**
> `RBAC() { return [ ..., { group: 'BÀI VIẾT & NỘI DUNG', modules: ['Quản lý Tin tức', 'Quản lý FAQ', 'Cấu hình Thông tin hay'] }, ... ]; }` · logic Viewer: `view = !/Landing|Popup|checkout|Vai trò|Người dùng|Phân quyền|Thông tin hay/.test(mod)` *(loại trừ "Thông tin hay" RIÊNG, tách biệt khỏi "Quản lý Tin tức")*

**Source Location (design):** `DOC-v1.4-04 (FPT CMS Admin.dc.html), hàm RBAC() + renderRbac()`

**Analyst Note:** Phân tích trước đây (2026-07-20) diễn giải ngầm định "Quản lý Tin tức" trong PRD bao gồm luôn quyền của "Cấu hình Thông tin hay" (TAG), vì PRD không liệt kê TAG như 1 hàng riêng. Nhưng code UI thật lại coi đây là 2 module/2 permission-target ĐỘC LẬP (3 hàng riêng trong cùng nhóm, không phải 1 hàng gộp). Nếu đúng là 2 hàng độc lập ở hệ thống thật, ma trận RBAC hiện có (SC-RBAC-008..011, chỉ 4 hàng: LDP/Quản lý Tin tức/Quản lý Người dùng/Phân quyền tính năng) đang **thiếu 1 hàng cho chính module TAG** — dù TAG là 1 trong 4 module đang được phân tích đầy đủ ở v1.4. Không có giá trị Y/N cụ thể nào công bố cho riêng hàng "Cấu hình Thông tin hay" trong PRD (chỉ có giá trị gộp của "Quản lý Tin tức") → không tự suy đoán số liệu.

**Trạng thái:** OPEN (non-blocking) — cần BA/QC xác nhận: (a) hệ thống thật có tách "Cấu hình Thông tin hay" thành 1 hàng ma trận riêng không; (b) nếu có, giá trị Y/N mặc định theo từng role (Super Admin/Admin CMS/Biên tập viên/Viewer) là gì. Không sửa SC-RBAC-009 (vẫn đúng phạm vi "Quản lý Tin tức"). Khi có câu trả lời, bổ sung 1 SC-RBAC mới cho hàng TAG (không tái sử dụng số liệu của "Quản lý Tin tức").

**✅ Corroborate mạnh thêm (2026-07-30 (11), DOC-v1.4-14 `phanquyentinhnang.png`, ảnh UI thật):** nguồn độc lập thứ 2 (ngoài code prototype) xác nhận đúng y kết luận trên — 3 hàng riêng biệt trong nhóm "BÀI VIẾT & NỘI DUNG", Viewer bị loại trừ hoàn toàn (Xem+Sửa đều uncheck) riêng ở hàng "Cấu hình Thông tin hay". User quyết định 2026-07-30: vẫn giữ **OPEN**, chưa tự thêm SC-RBAC mới dù đã có 2 nguồn khớp nhau — chờ xác nhận chính thức từ BA cho toàn bộ giá trị Y/N 4 role (không chỉ Viewer).

#### C-CMS-027 — RBAC: Ảnh UI mới cho thấy Admin CMS có quyền Sửa nhóm "Quản lý hệ thống" — mâu thuẫn REQ-RBAC-004 đã chốt (non-blocking, OPEN)
**Source Quote (ambiguous — 2 nguồn mâu thuẫn nhau):**
> BA comment thật `[C64]/[C65]` (DOC-v1.4-02, 2026-07-08): *"Dạ admin cũng sẽ được phân các quyền cho các menu khác trừ Quản lý hệ thống sẽ không hiển thị ạ."* — VS — ảnh ma trận UI thật mới (`DOC-v1.4-14 phanquyentinhnang.png`): cột Admin CMS tick ĐỦ Xem+Sửa (2 checkbox xanh dương) cho cả 3 hàng "Quản lý Vai trò"/"Quản lý Người dùng"/"Phân quyền tính năng".

**Source Location:** `DOC-v1.4-02 comment [C64]/[C65]` + `user confirm chat 2026-07-20` (2 nguồn cũ, RESOLVED) VS `DOC-v1.4-14 phanquyentinhnang.png` (nguồn mới, 2026-07-30)

**Analyst Note:** REQ-RBAC-004 (BR03 "Chỉ Super Admin sửa Quản lý hệ thống, bao gồm Admin CMS bị disable") đã được xác nhận 2 lần độc lập trước đó (BA comment gốc trong tài liệu + user confirm qua chat, dẫn tới SC-RBAC-006/007/010/011/012 hiện tại). Ảnh UI thật mới lại cho kết quả ngược lại hoàn toàn cho riêng cột Admin CMS ở 3 hàng nhóm này.

**Trạng thái:** OPEN (non-blocking, không sửa REQ) — user quyết định 2026-07-30: **giữ nguyên REQ-RBAC-004/SC-RBAC-006/007/010/011/012 như cũ**, vì 2 xác nhận BA độc lập trước đó đáng tin hơn 1 ảnh đơn lẻ mới; chỉ ghi nhận mâu thuẫn để theo dõi. Nếu BA xác nhận lại theo hướng ảnh mới ở phiên sau → cần `/analyze-requirements --update` sửa REQ + regenerate SC/TC liên quan.

