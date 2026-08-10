# Archive — Module LDP (bộ phân tích cũ), 2026-08-06

## Vì sao archive

Bộ phân tích LDP này được xây bằng **~10 lượt `/analyze-requirements --update` cộng dồn trên 8 nguồn tài liệu khác nhau** trong 6 tuần (2026-07-20 → 2026-08-06). Hệ quả:

| Vấn đề | Số liệu |
|---|---|
| Lệch tài liệu | Sheet `Cms_LDP`: 152/259 TC bám PRD mới `DOC-v1.4-18`, nhưng **59 TC vẫn bám URD PDF cũ** `DOC-v1.4-01` (đã bị superseded), 22 TC từ `DOC-v1.4-16`, 14 TC từ ảnh/video |
| Cấu trúc phân mảnh | LDP trải 4 sheet trong TC-MASTER + 1 fragment comprehensive riêng + nằm chung `TC-CMS-v1.4.xlsx` với TAG/USER/RBAC; MIXED-MODE (26 TC comprehensive trộn 233 TC standard) |
| Đứt truy vết | Chỉ **152/433 TC** có SC ID map ngược; 281 TC còn lại chỉ map qua REQ ID |
| Nguồn đã mất | `DOC-v1.4-04` (design prototype HTML) và `DOC-v1.4-15` (video demo) **không còn tồn tại trên đĩa** (xoá ở commit `9f8cc3e`) nhưng vẫn được SC viện dẫn |

→ Quyết định của user (2026-08-06): **làm lại từ đầu** thay vì tiếp tục vá, dùng `DOC-v1.4-18` làm nguồn chuẩn duy nhất (đã verify là superset — diff verbatim vs `DOC-v1.4-02` = 0 delta ở Phần I–V).

## Số liệu bộ cũ tại thời điểm archive

- **51 REQ · 407 SC** (P1 157 / P2 184 / P3 66)
- **433 TC** = `Cms_LDP` 259 + `LDP_Camera` 52 + `LDP_Campaign` 58 + `LDP_Internet` 64
- Review gần nhất: 100/100 nhưng **chỉ đúng cho 109/259 TC** của sheet `Cms_LDP` (150 TC section-level thêm sau chưa qua review)

## File trong thư mục này

| File | Nội dung |
|---|---|
| `MEMORY.md` | 51 REQ + §6 bảng **22 clarification** (nguồn cho carry-over ledger) |
| `test_scenario_map.md` | 407 SC, 6 Screen (3 admin + 3 channel render) |
| `requirement_traceability.md` | Ma trận REQ↔DOC↔SC |
| `test_data_catalog.md` | Có bảng **Field inventory 49 section-instance** — tài sản cần bê nguyên sang bộ mới |
| `risk_assessment.md` | `RISK-CMS-25`, `RISK-CMS-26` còn hiệu lực |

## Vẫn còn giá trị — phải bê sang bộ mới

1. **22 clarification** ở `MEMORY.md §6` — các quyết định BA chỉ tồn tại trong chat, không có trong bất kỳ tài liệu nào. Quan trọng nhất: `C-CMS-014` (maxlength 255/1000), `C-CMS-017` (Campaign Wi-Fi 7 = 10 section, Internet = 11), `C-CMS-006` (URL trùng chặn lưu), `C-CMS-008` (Meta Title/Description validate cứng), `C-CMS-016` (dropdown filter 7 mục), `C-CMS-020`/`024` (CTA = Text/URL nhập tay). 2 clarification **vẫn OPEN**: `C-CMS-021`, `C-CMS-022`.
2. **Field inventory 49 section-instance** trong `test_data_catalog.md`.
3. Bộ SC cũ dùng làm **đối chiếu chống rơi coverage** khi dựng bộ mới (không copy lại, chỉ để kiểm tra case nào bị bỏ sót).

## Khôi phục

```
git tag pre-ldp-rebuild-2026-08-06     # mốc trước khi bắt đầu
git show pre-ldp-rebuild-2026-08-06    # xem trạng thái đầy đủ
```

Bộ TC cũ tương ứng: `03_test-cases/v1.4/_archive/`.

## Trạng thái

✅ **ĐÃ ĐƯỢC THAY THẾ (2026-08-06)** — bộ phân tích mới nằm ở **`02_analyze-requirements/v1.4/cms_ldp/`** (module `CMS_LDP`, **38 REQ · 232 SC**), dựng lại từ đầu trên `DOC-v1.4-18` (PRD chuẩn) + `DOC-v1.4-16` (URD màn Danh sách) + `DOC-v1.4-20` (demo HTML online, khôi phục nguồn `DOC-v1.4-04` đã mất file).

Cấu trúc bộ mới bám đúng nhóm TC user yêu cầu: **Danh sách LDP** (8 Block) → **Tạo mới wizard 3 bước** (14 Block, gồm Trang tùy chỉnh + 5 template + validate từng field khi Sửa section) → **Chỉnh sửa 2 bước** (4 Block, chỉ case đặc thù).

**Đã bê sang bộ mới:** 22 clarification ở `MEMORY.md §6` (các quyết định BA chỉ tồn tại trong chat) + bảng **Field inventory 49 section-instance** ở `test_data_catalog.md` (verbatim `DOC-v1.4-18 §VI.B`, vẫn còn hiệu lực 100%).

⚠️ **ID SC bộ mới đánh lại từ 001, KHÔNG tương thích ID bộ cũ** — thư mục này chỉ dùng để tra cứu lịch sử và đối chiếu chống rơi coverage, KHÔNG dùng làm baseline.

---

## ⚠️ Cập nhật 2026-08-07 — phần Channel Render đã được TÁCH RA module active

`/health-check` run #7 (2026-08-07) phát hiện: khi bộ LDP này bị archive, **phần "Hiển thị LDP trên kênh" vẫn đang được dùng thật** — 174 TC ở 3 sheet `LDP_Camera`/`LDP_Campaign`/`LDP_Internet` vẫn nằm trong TC-MASTER v1.4 và mang mã `REQ-LDP-033..045` theo nghĩa của bộ này. Trong khi đó bộ rebuild `cms_ldp/` đã dùng lại chính `REQ-LDP-033..038` cho nghiệp vụ admin hoàn toàn khác → **1 mã 2 nghĩa**.

**Đã xử lý (user chốt phương án đổi dải mã riêng):** 12 REQ + 174 SC phần Channel Render được kéo ra thành module **active** tại `02_analyze-requirements/v1.4/cms_ldp_channel/`, đánh lại `REQ-LDPCH-001..012` + `SC-LDPCH-001..174`. Nội dung nghiệp vụ giữ nguyên verbatim.

| Nội dung | Vị trí hiện hành |
|---|---|
| Channel Render (12 REQ / 174 SC) — **ACTIVE** | `../../cms_ldp_channel/` |
| LDP admin (bộ rebuild) — **ACTIVE** | `../../cms_ldp/` (38 REQ / 232 SC) |
| Phần còn lại của bộ này (LDP admin cũ) | thư mục này — **chỉ để tra cứu lịch sử** |

**Bảng đối chiếu ID cũ ↔ mới đầy đủ 174 dòng:** `../../cms_ldp_channel/MEMORY.md §10 ID Renumber Log`.

> `REQ-LDP-037` (Sửa LDP không làm mất dữ liệu cấu hình khác) **KHÔNG** thuộc phần tách — đó là rule admin, đã được `cms_ldp/` phủ lại.
