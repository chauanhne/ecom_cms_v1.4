# CHANGELOG — Test Cases v1.3

| Date | Action | Module | TC count | File |
|------|--------|--------|----------|------|
| 2026-06-29 | GENERATE | VOU (Auto Voucher) | 40 TCs (P1:20/P2:18/P3:2; 38 active + 2 placeholder BLOCKED) | fragments/TC-VOU-v1.3.xlsx |
| 2026-06-29 | GENERATE | PROMO (Promotion Content) | 52 TCs (P1:22/P2:25/P3:5; 0 blocked — clarifications RESOLVED) | fragments/TC-PROMO-v1.3.xlsx |
| 2026-06-29 | REVIEW+POLISH | PROMO | 94→100/100 APPROVED (recheck) — fix 6 Minor: TC-013 verifiable, TC-001 precond, tách step TC-009/051, nhãn "Chỉnh sửa (chung)", reword TC-030 | review-report-PROMO-v1.3.md |
| 2026-06-29 | CONSOLIDATE | PROMO + VOU | 92 TC (P1:42/P2:43/P3:7, 0 dup) — Overview+ALL+PROMO+VOU; CARRIED v1.0 không gộp (modules độc lập) | TC-MASTER-v1.3.xlsx |
| 2026-07-02 | GENERATE | CO (Checkout Address Type) | 19 TCs (P1:10/P2:7/P3:2; 17 NEW + 2 MODIFIED TC-COMMON-018/020) — radio Nhà riêng/Chung cư | fragments/TC-CO-v1.3.xlsx |
| 2026-07-02 | CONSOLIDATE | +CO | 111 TC (P1:52/P2:50/P3:9, 0 dup) — thêm sheet CO + append ALL; LATEST re-synced | TC-MASTER-v1.3.xlsx |
| 2026-07-02 | MERGE (derivative) | CO-FULL | 33 TC (17 NEW + 2 MODIFIED + 14 CARRIED v1.0) — bộ module CO đầy đủ = CO delta + phần Địa chỉ COMMON v1.0 (Phương án B). NON-authoritative, chưa consolidate/review | fragments/TC-CO-FULL-v1.3.xlsx |
| 2026-07-02 | CONVERT (ISC) | CO-FULL + v1.0 + v1.3 | Bản giao ISC theo `.claude/template` (cột G reformat, group merge B:G) | 12_tc-convert/TC-CO-FULL-ISC-template.xlsx · TC-MASTER-v1.0-ISC-template.xlsx · TC-MASTER-v1.3-ISC-template.xlsx |
| 2026-07-02 | MERGE (derivative) | CHECKOUT-FULL | **44 TC** (17 NEW + 2 MODIFIED + 25 CARRIED) — LUỒNG CHECKOUT ĐẦY ĐỦ = CO-FULL (địa chỉ) + Thông tin cá nhân (Họ tên/SĐT) + Thanh toán (PTTT). Native + ISC. Thay thế CO-FULL/CO delta | 03_test-cases/v1.3/fragments/TC-CHECKOUT-FULL-v1.3.xlsx · 12_tc-convert/TC-CHECKOUT-FULL-ISC-template.xlsx |
| 2026-07-02 | CLEANUP | folder 03 + 12 | Xóa 14 file: 11 backup (.bak) + TC-CO-v1.3 (delta 19) + TC-CO-FULL-v1.3 (native 33) + TC-CO-FULL-ISC (33) — tất cả đã gộp vào CHECKOUT-FULL. Giữ: master v1.0/v1.3, LATEST, fragments per-module, ISC toàn-module | — |
| 2026-07-06 | SYNC (propagate v1.0 delta) | COMMON block-content | Lan 2 TC block-content thêm ở v1.0 (3/7) sang artifact v1.3+convert: **CHECKOUT-FULL 44→46** (+TC-COMMON-028 P2 Block TT lắp đặt/khách hàng mirror, +TC-COMMON-029 P1 Block TT thanh toán SPDV; CARRIED v1.0). **ISC v1.0 69→72** (+028/029 sheet COMMON + TC-UF-010 sheet UF — khớp master 72). **ISC CHECKOUT-FULL 47→49** (+028/029). KHÔNG đụng TC-MASTER-v1.3.xlsx (cố ý không carry v1.0). Backup .bak-* đã tạo | 03_test-cases/v1.3/fragments/TC-CHECKOUT-FULL-v1.3.xlsx · 12_tc-convert/TC-MASTER-v1.0-ISC-template.xlsx · 12_tc-convert/TC-CHECKOUT-FULL-ISC-template.xlsx |

## Notes
- **Standard mode** (1-1 scenario→TC) — 40 SC-VOU → 40 TC-VOU.
- **Placeholder BLOCKED (chưa chốt expected):** TC-VOU-039 (C-VOU-003 UI state voucher disabled), TC-VOU-040 (C-VOU-006 source field + C-VOU-011 quyền API).
- **EXECUTE cần Dev seed/mock data** (C-VOU-011 PARTIAL): TC-VOU-002/003/016/017/028/034/035/040 (cần state backend: Recheck=0/-1, list rỗng, EVC hết quota/hết hạn).
- **Đối chiếu draft input** `00_input/v1.3/auto_voucher/AI_ISC_ecom-pdh_v1.1_TC_voucher_ui_v1.0.xlsx` (30 TC_VOU.1–30) — nội dung TC tham chiếu, map vào SC-VOU.
- **PROMO module** (52 SC → 52 TC, standard 1-1): clarifications C-PROMO-001/002/004/007 RESOLVED, C-PROMO-005 CLOSED (banner ngoài scope) → **0 TC blocked**.
  - EXECUTE cần Dev seed/mock: TC-PROMO-021/045 (lỗi server), TC-PROMO-049 (concurrent change), TC-PROMO-052 (data đa-gói SKU trùng+khác).
  - ⚠️ Môi trường: chưa có URL admin Product Hub trên STG (RISK-PROMO-01) → defer execute/vibe-test.
  - ✅ Priority drift RESOLVED (2026-06-29): số tóm tắt analyze cũ (23/21/8) đã thống nhất về per-SC = **22/25/5** (tổng 52) ở v1.3/MEMORY §3 + CLAUDE.md + scenario_map. Fragment/§4 = chuẩn.
- **CO module** (2026-07-02, 17 SC → 17 TC NEW + 2 MODIFIED, standard 1-1): radio Nhà riêng/Chung cư trên block Địa chỉ lắp đặt. C-CO-001 RESOLVED (cs KDDA/nhà phố = QLCS) → 0 blocked.
  - **MODIFIED (regenerate TC v1.0):** TC-COMMON-018 (Số nhà giờ điều kiện radio Nhà riêng), TC-COMMON-020 (Ghi chú placeholder mới) — nằm trong sheet CO của master v1.3, Lifecycle=MODIFIED.
  - EXECUTE cần env QLCS + data chính sách: TC-CO-013 (cs KDDA có), TC-CO-014 (cs nhà phố), TC-CO-017 (no-policy → dialog "Chưa hỗ trợ chính sách!" giống SC-COMMON-015).
  - ✅ Env thuận lợi: 14 TC UI/validation (TC-CO-001..012/015/016) vibe-test được ngay trên STG (block Checkout khách hàng có sẵn).
- ✅ **Consolidated 2026-07-02** → `TC-MASTER-v1.3.xlsx` (**111 TC**: Overview+ALL+PROMO+VOU+**CO**). LATEST re-synced → v1.3.
- ✅ **Consolidated 2026-06-29** → `TC-MASTER-v1.3.xlsx` (92 TC: Overview+ALL+PROMO+VOU). CARRIED v1.0 KHÔNG gộp (PROMO admin + VOU voucher độc lập với modules khách hàng v1.0; v1.0 master giữ ở `v1.0/`). `TC-MASTER-LATEST.xlsx` → đã trỏ **v1.3** (user chọn 2026-06-29). v1.0 master vẫn truy cập tại `03_test-cases/v1.0/TC-MASTER-v1.0.xlsx`.

## 2026-07-06 — GENERATE + CONSOLIDATE (module CAM delta — Install-Support)
| Date | Action | Module | TCs | File |
|------|--------|--------|-----|------|
| 2026-07-06 | GENERATE | CAM (delta) | 7 NEW (TC-CAM-010..016) | fragments/TC-CAM-v1.3.xlsx |
| 2026-07-06 | CONSOLIDATE | CAM → master | +7 → 118 | TC-MASTER-v1.3.xlsx (Overview+ALL+PROMO+VOU+CO+CAM) |

- **CAM delta** (7 SC → 7 TC, standard 1-1): radio hình thức lắp đặt "Hỗ trợ lắp đặt"/"Tôi muốn tự lắp đặt" trên block Sản phẩm dịch vụ đã chọn (DOC-v1.3-05). TC-ID nối tiếp v1.0 (TC-CAM-001..009) → bắt đầu từ TC-CAM-010.
  - TC-CAM-010 (radio+default UI) · 011/012 (tooltip 2 radio) · 013/014 (trường điều kiện Thời gian lắp đặt/Phí lắp đặt↔Phí giao hàng) · 015 (mutually exclusive) · 016 (tổng Cần thanh toán theo phí).
  - **0 blocked.** EXECUTE cần: TC-CAM-016 (bảng giá phí — C-CAM-004), TC-CAM-013 (cơ chế Thời gian lắp đặt — C-CAM-003). ⚠ Vibe-test defer: radio nghi chưa deploy STG (C-CAM-006 — không thấy trong VR-003/VR-004).
  - IMPACTED regression khi tích hợp: SC-COMMON-028 (+Thời gian lắp đặt) / SC-COMMON-029 (+dòng phí).
- ✅ **Consolidated 2026-07-06** → `TC-MASTER-v1.3.xlsx` (**118 TC**: P1:56 P2:53 P3:9). LATEST re-synced → v1.3.

## 2026-07-07 — REGENERATE (module PROMO — rev.2 URD sync + ghi chú DOC-v1.3-06)
| Date | Action | Module | TCs | File |
|------|--------|--------|-----|------|
| 2026-07-07 | REGENERATE | PROMO | DEPRECATE 3 (TC-031/035/052) · MODIFY 5 (TC-008/009/029/030/043) · NEW 5 (TC-053/054/055/056/057) → 52→**54 active** (57 cumulative) | fragments/TC-PROMO-v1.3.xlsx |
| 2026-07-07 | SYNC | PROMO → master | 118→**120 TC** (sheet ALL insert 5 dòng sau TC-PROMO-052; sheet PROMO + Overview cập nhật) | TC-MASTER-v1.3.xlsx → copy TC-MASTER-LATEST.xlsx |

- **Lý do:** 2 lớp thay đổi phân tích chưa từng sync vào TC: (1) URD rev.2 (03/07) — chưa bao giờ regenerate dù đã STALE từ lâu; (2) ghi chú UI rời DOC-v1.3-06 (`update ngay 0707.odt`, 07/07) sau khi QC xác nhận resolve C-PROMO-007/009/010/011/012.
- **DEPRECATE** (giữ row, Lifecycle=DEPRECATED, Status=N/A, strike font — KHÔNG xóa để giữ traceability lịch sử):
  - TC-PROMO-031 (tab "SKU trong gói": Thiết bị đi kèm + Main) — nhóm này đã gỡ khỏi logic hiển thị rev.2.
  - TC-PROMO-035 (Chu kỳ Dịch vụ bổ sung sinh tự động theo Dịch vụ chính) — rule đã gỡ.
  - TC-PROMO-052 (Gộp SKU đa-gói OR+DISTINCT nhóm đi kèm/Extra) — nhóm đã gỡ; logic AND MỚI cho Thiết bị Main nay ở TC-029.
- **MODIFY:**
  - TC-PROMO-008 — SKU filter cascade theo Service đã chọn (trước: OR đơn thuần).
  - TC-PROMO-009 — thêm phím Enter làm trigger tìm kiếm tương đương nút.
  - TC-PROMO-029 — **đổi hẳn kỳ vọng**: logic hiển thị Thiết bị Main đa-gói = AND/intersection tuyệt đối (3 steps/3 kịch bản data cụ thể: hoàn toàn khác nhau→rỗng; chung 1 phần không đủ cả 3→rỗng; chung 1 SKU cả 3→chỉ SKU đó), **ĐẢO NGƯỢC** so với OR+DISTINCT (answer BA 2026-06-23).
  - TC-PROMO-030 — note xác nhận tên tab = "Gói bán" (KHÔNG đổi tên "SKU Main" như rev.2 từng ghi).
  - TC-PROMO-043 — note liên kết ràng buộc unique BR-06 + case chặn trùng ở TC-053.
- **NEW:**
  - TC-PROMO-053 (P1, Validation) — tạo trùng cặp gói bán+kênh bán đã có content → bị chặn (BR-06 unique).
  - TC-PROMO-054 (P2, Business Rule) — kênh bán đã có content cho gói → ẩn khỏi dropdown.
  - TC-PROMO-055 (P3, Functional) — chuyển đổi 2 tab "Gói bán"/"SKU" vẫn giữ nguyên data đã điền.
  - TC-PROMO-056 (P2, Business Rule) — để trống Gói tính cước + Chu kỳ (optional) → nội dung áp dụng cho cả gói bán.
  - TC-PROMO-057 (P3, UI) — tab "SKU" (tab 2, để trống — phát triển sau) → click ra empty state.
- **Kết quả PROMO:** 54 active TC (P1:22/P2:25/**P3:7**), 57 cumulative, 3 DEPRECATED. **0 blocked.**
- ⚠️ **Review 100/100 (2026-06-29) nay INVALID cho nội dung mới** — cần `/review-tc --version v1.3 --module PROMO` chạy lại trước khi coi PROMO APPROVED.
- ✅ **Consolidated 2026-07-07** → `TC-MASTER-v1.3.xlsx` (**120 TC**: P1:56 P2:53 P3:11). LATEST re-synced → v1.3.

## 2026-07-07 — GENERATE (module PKG — Quản lý nội dung gói bán, lần đầu)
| Date | Action | Module | TCs | File |
|------|--------|--------|-----|------|
| 2026-07-07 | GENERATE | PKG (NEW module) | 11 NEW (TC-PKG-001..011) — P1:7/P2:4/P3:0 | fragments/TC-PKG-v1.3.xlsx |

- **PKG = "Quản lý nội dung gói bán"** — chức năng admin đã tồn tại từ trước v1.3, **KHÁC HOÀN TOÀN module PROMO** ("content khuyến mãi", 2 màn hình/menu riêng biệt — xác nhận bởi user 2026-07-07). Lần đầu được `/analyze-requirements` + `/generate-tc` phân tích chính thức trong project (trước đó chỉ có TC excel v1.2 rời rạc `ISC_ECP_v1.2_TC_V1.0_R2.xlsx`, ngoài pipeline).
- **Phạm vi:** chỉ delta banner Checkout (Header/Footer/Popup × Desktop/Mobile + toggle "Trạng thái" điều khiển hiển thị kênh qua output API). Phần còn lại của chức năng (Icon, Mô tả, Ảnh gói bán, Đặc tính, Đặc quyền) KHÔNG có TC mới — tham chiếu TC v1.2 baseline khi cần.
- **Standard mode (1-1 scenario→TC):** 11 SC-PKG → 11 TC-PKG.
  - TC-PKG-001 (UI, hiển thị 3 khối) · 002/003/004 (Validation upload valid/invalid-format/invalid-size) · 005 (⚠️ thay thế vs từ chối ảnh đè, C-PKG-001) · 006 (⚠️ default toggle, C-PKG-002) · 007/008 (Functional toggle OFF/ON điều khiển kênh qua API — hành vi cốt lõi) · 009 (không bắt buộc) · 010/011 (Chỉnh sửa load/sửa+lưu).
- **0 BLOCKER.** 2 clarification non-blocking (C-PKG-001, C-PKG-002) chỉ ảnh hưởng chi tiết expected result của TC-PKG-005/006, không chặn generate-tc.
- ⚠️ **Môi trường:** chưa xác nhận URL màn "content gói bán" trên STG (RISK-PKG-01) → chưa vibe-test được.
- **Chưa consolidate** vào TC-MASTER-v1.3.xlsx — đang ở `fragments/TC-PKG-v1.3.xlsx`, chờ quyết định consolidate.
- **2026-07-07 CONVERT (ISC):** 11 TC-PKG → bản giao ISC theo `.claude/template/template-testcase-web_mobile.md` — `12_tc-convert/TC-PKG-ISC.xlsx` (Mã chức năng `TC_PKG`, 2 nhóm theo màn hình: "Nhóm: Tạo mới" 9 TC / "Nhóm: Chỉnh sửa" 2 TC; Priority High/Medium; Auto? = Y toàn bộ; cột Ghi chú giữ traceability TC-PKG-xxx · SC-PKG-xxx · REQ-PKG-001 · DOC-v1.3-07). Convert step nằm NGOÀI pipeline 12 bước — không ghi §8.

## 2026-07-10 — REGENERATE (module PROMO — sync TC-PROMO-030 sau vibe-test VR-006)
| Date | Action | Module | TCs | File |
|------|--------|--------|-----|------|
| 2026-07-10 | REGENERATE (targeted) | PROMO | 1 MODIFIED (TC-PROMO-030) | fragments/TC-PROMO-v1.3.xlsx + TC-MASTER-v1.3.xlsx (PROMO+ALL) + TC-MASTER-LATEST.xlsx |

- **Nguồn:** vibe-test VR-006 (2026-07-10) phát hiện màn Tạo mới/Chỉnh sửa nhiều PROMO chỉ load mặc định **1 dòng chu kỳ trống**, không phải 13 dòng như rule cũ (C-PROMO-004, BA 2026-06-29). QC xác nhận cùng ngày: **rule "default 13 dòng" đã bị BỎ** — hành vi 1 dòng là ĐÚNG theo thiết kế hiện tại. `v1.3/MEMORY.md` đã update (C-PROMO-004 re-resolved).
- **MODIFY:**
  - TC-PROMO-030 — bỏ kỳ vọng "chu kỳ Dịch vụ default 13 dòng" khỏi Test Title + Expected Result, thay bằng "mặc định chỉ 1 dòng trống, tự thêm bằng + Thêm chu kỳ, tối đa 36 dòng" (giữ nguyên các note cũ về tên tab "Gói bán" + link TC-029/TC-057).
- **Kết quả PROMO:** vẫn 53 active TC (không đổi số lượng, chỉ sync nội dung 1 TC). **Review 94/100 (2026-07-07) cần re-check lại riêng TC-030** trước khi coi PROMO fully APPROVED cho nội dung mới nhất.

## 2026-07-17 — REGENERATE (module PROMO — sync 3 Expected Result + deprecate TC-034, sau BA chốt qua vibe-test VR-018)
| Date | Action | Module | TCs | File |
|------|--------|--------|-----|------|
| 2026-07-17 | REGENERATE (targeted) | PROMO | 3 MODIFIED (TC-PROMO-009/032/033) + 1 DEPRECATED (TC-PROMO-034, re-confirmed) | fragments/TC-PROMO-v1.3.xlsx + TC-MASTER-v1.3.xlsx (PROMO+ALL) + TC-MASTER-LATEST.xlsx |

- **Nguồn:** vibe-test VR-018 (2026-07-17, `08_test-runs/vibe/VR-018-2026-07-17/`) recheck có mục tiêu 3 bug tồn đọng của PROMO (BUG-005/009/013) → user chuyển tiếp quyết định BA qua chat cùng ngày → `05_bug-reports/BUG-005/009/013-*.md` đã cập nhật mục "Resolution — BA chốt 2026-07-17" → `02_analyze-requirements/v1.3/MEMORY.md` đã sync (C-PROMO-016 SUPERSEDED, +C-PROMO-017/018 RESOLVED) → regenerate-tc đồng bộ nốt xuống TC-MASTER.
- **MODIFY:**
  - TC-PROMO-009 — Expected Result viết lại: Enter chỉ submit search ở ô "Lọc theo gói bán" (free-text); 4 filter dropdown/multi-select còn lại (Loại gói/Loại sản phẩm/Dịch vụ-Thiết bị/SKU) KHÔNG phản hồi Enter, phải dùng nút "Tìm kiếm" — xác nhận là hành vi chuẩn nhất quán toàn hệ thống (BUG-013 Closed/Won't-fix). Steps mở rộng thêm bước test Enter tại field cuối + field trung lập + ô free-text để phân biệt rõ.
  - TC-PROMO-032 — Expected Result đổi "mặc định Trả trước" → "mặc định RỖNG, user tự chọn" (BUG-005 Closed/Not-a-Bug, C-PROMO-016 SUPERSEDED bởi C-PROMO-011). Rule enable/disable theo loại SKU không đổi.
  - TC-PROMO-033 — Steps + Expected Result viết lại theo đúng hành vi thật: validate-on-Save (KHÔNG ẩn/disable dropdown real-time), message mới `"Cặp (Gói tính cước + Chu kỳ) bị trùng. Mỗi cặp chỉ được khai báo 1 lần."` (BUG-009 Closed/Won't-fix).
- **DEPRECATE (re-confirmed):**
  - TC-PROMO-034 — message cũ "Chu kỳ đã tồn tại, vui lòng chọn chu kỳ khác." không tồn tại trên UI thật. Lifecycle đổi từ NEW → DEPRECATED (trước đó ghi nhận DEPRECATED trong MEMORY từ 2026-07-07 nhưng CHƯA từng áp dụng vào Excel — nay đã sync đúng).
- **Kết quả PROMO:** active **54→53** (57 cumulative không đổi) — giảm 1 do TC-PROMO-034 chuyển Lifecycle NEW→DEPRECATED (re-confirm quyết định đã có từ 2026-07-07, nay mới thực sự áp dụng vào Excel); 3 TC còn lại (009/032/033) chỉ sync nội dung, không đổi Lifecycle. **Review 94/100 (2026-07-07) cần re-check lại riêng TC-009/032/033/034** — chạy `/review-tc --recheck --module PROMO` nếu cần điểm số chính thức mới. Module PROMO nay **0 bug Open** trong `05_bug-reports/bug-index.md`.
