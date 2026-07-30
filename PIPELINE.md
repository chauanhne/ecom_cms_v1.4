# PIPELINE — ecp

> Bản đồ pipeline QA cho dự án **ecp** (qc-claude-v1, Solo — **có automation**: Playwright TypeScript ở `10_source-code/`).
> Tester đọc `COMMANDS.md` để biết cú pháp gọi từng skill.
> **Trạng thái sống (per-version) nằm ở `02_analyze-requirements/MASTER-MEMORY.md` §8/§8b/§8c** — bảng ở §8 dưới đây chỉ là snapshot tổng quan cross-version, không phải nguồn cập nhật real-time. Khi cần biết trạng thái chính xác nhất của 1 skill cho 1 version cụ thể, luôn tra MASTER-MEMORY.md trước.

## 1. Pipeline Flow

```
init-project ✅
  → create-test-plan
    → analyze-requirements
      → generate-tc (bao gồm --consolidate/--sync → TC-MASTER)
        → review-tc
          → scan-source-code → implement-automation → review-src-tc   (nhánh automation)
          → vibe-test                                                  (chạy TC qua MCP trước/song song automation)
            → execute-maintain (chạy automation đã implement)
              → log-bug
                → test-report

health-check: cross-cutting, chạy bất kỳ lúc nào để đối chiếu consistency giữa các file trên.
```

> Nhánh automation (scan-source-code → implement-automation → review-src-tc) **ĐANG DÙNG** — xem `10_source-code/MEMORY.md`. Không còn là N/A.

## 2. Skill Registry (13 pipeline skills)

| # | Skill | Vai trò | Folder sở hữu |
|---|-------|---------|---------------|
| 1 | init-project | Scaffold project | root, `00_`–`11_` |
| 2 | create-test-plan | Lập test plan | `01_test-plans/` |
| 3 | analyze-requirements | Phân tích requirement, MASTER-MEMORY | `02_analyze-requirements/` |
| 4 | generate-tc | Sinh test case + consolidate/sync vào TC-MASTER | `03_test-cases/[v]/` |
| 5 | review-tc | Review chất lượng TC (independent reviewer agent) | `11_tc-review/` |
| 6 | scan-source-code | Quét source automation, cập nhật Source MEMORY | `10_source-code/` |
| 7 | implement-automation | Viết automation code (Playwright TS) | `10_source-code/` |
| 8 | review-src-tc | Đối chiếu code ↔ TC-MASTER | `11_tc-review/` |
| 9 | vibe-test | Chạy TC qua MCP (Playwright/Appium) — AI thay manual tester | `08_test-runs/vibe/` |
| 10 | execute-maintain | Chạy automation (mvn/npm test), parse pass/fail, recheck locator | `08_test-runs/` |
| 11 | log-bug | Ghi nhận bug (+ push Jira nếu dùng) | `05_bug-reports/` |
| 12 | test-report | Báo cáo tổng kết stakeholder | `09_reports/` |
| 13 | health-check | Validate consistency cross-file, cross-cutting | inline / `09_reports/` |

> `fetch-us` (kéo User Story từ Jira) là **skill tiện ích độc lập**, KHÔNG nằm trong 13 skill pipeline chính ở trên — dùng khi cần, ghi vào `00_input/[version]/`, không track trong bảng §8 dưới.

## 3. Prerequisites

- Skill chỉ chạy khi prerequisite phía trước đã hoàn tất (theo flow §1).
- `analyze-requirements` cần tài liệu trong `00_input/[version]/`.
- `generate-tc` cần output của `analyze-requirements`.
- `implement-automation` cần `scan-source-code` đã chạy trước ít nhất 1 lần.
- `execute-maintain` cần automation đã implement (`10_source-code/`).

## 8. Pipeline Status (snapshot tổng quan cross-version — xem MASTER-MEMORY.md để có chi tiết per-version)

| # | Skill | Đã dùng ở version nào | Ghi chú |
|---|-------|------------------------|---------|
| 1 | init-project | v1.0 | ✅ COMPLETED |
| 2 | create-test-plan | v1.0 | ✅ COMPLETED — `01_test-plans/TP-MASTER-ecp-v1.0.md` |
| 3 | analyze-requirements | v1.0, v1.3, v1.4 | ✅ COMPLETED cho cả 3 version (v1.4 gần nhất, 2026-07-23 (10) — +8 REQ/108 SC template Campaign Wi-Fi 7 + Internet, LDP 45 REQ/238 SC, v1.4 tổng 71 REQ/282 SC; ✅ TC đã generate 2026-07-23 (9), xem hàng generate-tc) |
| 4 | generate-tc | v1.0, v1.3, v1.4 | ✅ Đã chạy nhiều lần — v1.0 (72 TC), v1.3 (120+ TC theo module), v1.4 **343 TC** (Test Cases[LDP admin] 81/TAG 10/USER **69**/RBAC **23** [cả 2 comprehensive mode, 2026-07-30 (13)+(14)]/LDP_Camera 52/LDP_Campaign 52/LDP_Internet 56); ⚠️ review-tc đã chạy cho 5/7 sheet cũ nhưng **USER + RBAC = 🔴 66/100 NEEDS REWORK (G1 FAIL, 2026-07-30 (15))** — xem row 5, cần fix trước khi coi là hoàn tất |
| 5 | review-tc | v1.0, v1.3, v1.4 | ✅ v1.0 100/100 · v1.3 nhiều module (94-100/100) · v1.4 sheet `Test Cases` (LDP admin) **99/100 APPROVED** (full review 2026-07-23 → 85/100 CONDITIONAL → fix ngay 3/3 finding → 99/100); **2 sheet mới `LDP_Campaign`+`LDP_Internet`: 85/100 CONDITIONAL (cap)** — 3/3 finding (1 MAJOR + 2 MINOR) đã fix 2026-07-23 (11), điểm thật 100/100, 85 là trần cứng fallback Direct mode; **🔴 USER+RBAC (comprehensive mode): 66/100 NEEDS REWORK, G1 FAIL (2026-07-30 (15))** — 4 CRITICAL (2 workbook-level: Dashboard/Summary fabricate 100% "đã chạy", RTM Fail/%phủ lệch dòng cho cả dải USER/RBAC; 2 content: TC_03.38/39 Steps/Expected mismatch) + 4 MAJOR (Coverage Matrix arithmetic sai) — CHƯA fix, report `11_tc-review/review-report-v1.4-USER-RBAC.md` |
| 6 | scan-source-code | v1.0/v1.3 (dùng chung source) | ✅ COMPLETED — `10_source-code/MEMORY.md` |
| 7 | implement-automation | v1.0/v1.3 (dùng chung source) | ✅ Đang dùng — `inet.spec.ts` (34 TC), Last Run 2026-07-17 |
| 8 | review-src-tc | v1.0 | ⚠️ COMPLETED nhưng STALE — review cũ (79/100) nhắm vào `common.spec.ts` đã bị xóa; `inet.spec.ts` hiện tại chưa từng review-src-tc |
| 9 | vibe-test | v1.3 (PROMO, CO, CAM, PTTT, Extra, Product Detail...) | ✅ Đã chạy rất nhiều run (VR-002 → VR-018+) |
| 10 | execute-maintain | v1.0/v1.3 | ✅ RUN-001..011 |
| 11 | log-bug | v1.3 | ✅ 13+ bug entries trong `bug-index.md` |
| 12 | test-report | — | ⬜ NOT_STARTED — chưa từng tạo report ở `09_reports/` |
| 13 | health-check | v1.0, v1.3, v1.4 | ✅ Nhiều run (v1.0/v1.3 run #6/#7 2026-07-16/17; v1.4 run #1 2026-07-21, run #2 2026-07-22) |

> Bảng trên là **rollup lịch sử**, không phải trạng thái "hiện đang treo" — 1 skill "✅ đã dùng" ở 1 version không có nghĩa nó còn actionable (VD v1.4 generate-tc/review-tc vẫn còn việc: consolidate + recheck). Muốn biết việc **còn phải làm tiếp theo** cho 1 version cụ thể, đọc phần "Next" trong MASTER-MEMORY.md §8c (hoặc §8b/§8 cho v1.3/v1.0).
