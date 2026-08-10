# Bug Index

> Nguồn tổng hợp cho `/log-bug --status`. Cập nhật mỗi khi log/update/close bug.

## Danh sách bug

| Bug ID | Version | Module | Priority | Severity | Status | Reported on | Reported by | Owner | Jira Key |
|--------|---------|--------|----------|----------|--------|--------------|--------------|-------|----------|
| [BUG-001](BUG-001-xss-tagline-noi-dung-uu-dai-hong-record-vinh-vien.md) | v1.3 | PROMO | P1 | Critical | **Fixed** (retest VR-014 2026-07-15, re-confirmed VR-018 2026-07-17) | 2026-07-10 | vibe-test VR-007 (AI) | — | — |
| [BUG-003](BUG-003-sua-record-mat-du-lieu-cycles-silent-data-loss.md) | v1.3 | PROMO | P1 | Critical | **Fixed** (retest VR-014 2026-07-15 — CONFIRMED then Fixed; re-confirmed VR-018 2026-07-17) | 2026-07-10 | vibe-test VR-008 (AI) | — | — |
| [BUG-004](BUG-004-danh-sach-thieu-cot-loai-goi.md) | v1.3 | PROMO | P3 | Minor | **Fixed** (retest VR-014 2026-07-15, re-confirmed VR-018 2026-07-17) | 2026-07-10 | user review + vibe-test VR-008 (AI) | — | — |
| [BUG-005](BUG-005-goi-tinh-cuoc-mac-dinh-rong-khong-phai-tra-truoc.md) | v1.3 | PROMO | P3 | Minor | **Closed (Not a Bug — By Design)** — BA chốt 2026-07-17: mặc định rỗng là đúng, C-PROMO-011 thắng C-PROMO-016 | 2026-07-10 | user review + vibe-test VR-008 (AI) | — | — |
| [BUG-006](BUG-006-html-injection-mo-ta-pttt-vo-attribute-lo-du-lieu.md) | v1.3 | PTTT | P1 | Critical | Open | 2026-07-10 | free-test vibe-test VR-009 (AI) | — | — |
| [BUG-007](BUG-007-extra-selection-ui-rong-checkout-combo-giga.md) | v1.3 (phát hiện) / **v1.4 (scope, module EXTRA)** | Extra/Checkout | P1 | Critical | Open — **28 ngày, vượt ngưỡng stale 14 ngày** | 2026-07-13 | free-test vibe-test VR-011 (AI) | — | — |
| [BUG-008](BUG-008-tong-tien-khong-khop-giua-cac-buoc-checkout-combo-giga.md) | v1.3 | Checkout/Pricing | ~~P1~~ | ~~Critical~~ | **❌ Retracted** (2026-07-15 — user xác nhận: rule Trả sau = không tính phí dịch vụ, thu phí lắp đặt 299.000đ thay thế) | 2026-07-13 | free-test vibe-test VR-011 (AI) | — | — |
| [BUG-009](BUG-009-chu-ky-trung-khong-bi-an-dropdown-realtime.md) | v1.3 | PROMO | P3 | Minor | **Closed (Won't Fix — By Design)** — BA đồng ý giữ nguyên hành vi hiện tại 2026-07-17 | 2026-07-15 | vibe-test VR-015 (AI) — full `--all` re-run | — | — |
| [BUG-010](BUG-010-camera-play4-gia-so-luong-tinh-sai.md) | v1.3 | Camera/Pricing | P1 | Critical | Open | 2026-07-15 | free-test vibe-test VR-016 (AI) | — | — |
| [BUG-011](BUG-011-camera-play4-thong-so-placeholder-chua-cau-hinh.md) | v1.3 | Camera/Content | P2 | Major | Open | 2026-07-15 | free-test vibe-test VR-016 (AI) | — | — |
| [BUG-012](BUG-012-camera-play4-video-youtube-loi.md) | v1.3 | Camera/Media | P3 | Minor | Open | 2026-07-15 | free-test vibe-test VR-016 (AI) | — | — |
| [BUG-013](BUG-013-danh-sach-enter-khong-hoat-dong-tru-goi-ban.md) | v1.3 | PROMO | P2 | Major | **Closed (Won't Fix — By Design, system-wide)** — BA đồng ý giữ nguyên cho toàn hệ thống 2026-07-17 | 2026-07-15 | recheck theo user (external ticket "TC_04") — vibe-test VR-017 (AI) | — | — |

> **BUG-002 đã RETRACTED (2026-07-10):** claim ban đầu "Tag line/Nội dung ưu đãi bắt buộc (*) nhưng chấp nhận whitespace" là **sai** — 2 field này được xác nhận là **optional** theo REQ-PROMO-021/022 (`02_analyze-requirements/v1.3/MEMORY.md`, cột "N" trong bảng field). Whitespace-only là hành vi bình thường của field optional, không phải bug. User đã phát hiện + chỉ ra lỗi phân tích này.

> **BUG-008 đã RETRACTED (2026-07-15):** claim ban đầu "tổng tiền không khớp giữa 2 bước checkout (195.000đ → 299.000đ)" là **sai** — đây là **rule nghiệp vụ có chủ đích**: khi PTTT = Trả sau, hệ thống không tính phí dịch vụ tại checkout mà thu **phí lắp đặt 299.000đ** thay thế (phí dịch vụ tính vào chu kỳ billing sau). User đã xác nhận + chỉ ra rule này. Vibe-test trước đó không kiểm tra ảnh hưởng của "Phương thức thanh toán = Trả sau" lên cấu trúc line-item trước khi kết luận là lỗi. Chi tiết: `BUG-008-tong-tien-khong-khop-giua-cac-buoc-checkout-combo-giga.md`.

> **BUG-005/BUG-009/BUG-013 đã CLOSED theo quyết định BA (2026-07-17), sau vibe-test VR-018:**
> - **BUG-005** → Not a Bug / By Design: Gói tính cước mặc định RỖNG là đúng, C-PROMO-011 (optional) thắng C-PROMO-016 (default Trả trước, bị coi là câu trả lời sai). Cần sync lại Expected Result SC-PROMO-032/TC-PROMO-032.
> - **BUG-009** → Won't Fix / By Design: giữ nguyên validate-on-Save (message `"Cặp (Gói tính cước + Chu kỳ) bị trùng..."`) thay vì ẩn dropdown real-time. Cần sync REQ-PROMO-019/SC-PROMO-033 + DEPRECATE TC-PROMO-034 (message cũ).
> - **BUG-013** → Won't Fix / By Design, system-wide: Enter chỉ hoạt động ở ô free-text là hành vi nhất quán toàn hệ thống (không riêng PROMO), BA đồng ý giữ nguyên. Cần sync Expected Result SC-PROMO-009/TC-PROMO-009.
> Chi tiết resolution đầy đủ trong từng file bug report (mục "✅ Resolution — BA chốt 2026-07-17"). **Follow-up còn lại: đồng bộ `02_analyze-requirements/v1.3/MEMORY.md` + chạy lại `/generate-tc --version v1.3 --module PROMO` để sync 3 chỗ Expected Result trên vào TC-MASTER.**

## By Version

### v1.3
| Bug ID | Module | Priority | Status |
|--------|--------|----------|--------|
| BUG-001 | PROMO | P1 | **Fixed** (VR-014 2026-07-15 — record cũ tự phục hồi + write-path retest sạch; re-confirmed VR-018 2026-07-17 trên record mới) |
| BUG-003 | PROMO | P1 | **Fixed** (VR-014 2026-07-15 — re-verify đúng kịch bản gốc CONFIRMED, sau đó Fixed; re-confirmed VR-018 2026-07-17 trên record mới) |
| BUG-004 | PROMO | P3 | **Fixed** (VR-014 2026-07-15 — cột "Loại gói" đã xuất hiện; re-confirmed VR-018 2026-07-17) |
| BUG-005 | PROMO | P3 | **Closed (Not a Bug)** — BA chốt 2026-07-17: mặc định rỗng đúng, C-PROMO-016 bị supersede |
| BUG-006 | PTTT | P1 | Open (module PTTT chưa có REQ/SC/TC chính thức — phát hiện thuần qua free-test) |
| BUG-007 | Extra/Checkout | P1 | Open — **[cập nhật 2026-08-10, health-check run #10 W-B]** module EXTRA nay ĐÃ có `REQ-EXTRA-001..005` + 8 SC + TC trong sheet `INET_FULLFLOW` (v1.4 TC-MASTER, xem `v1.4/internet-fullflow/MEMORY.md`) — ghi chú cũ "chưa có REQ/SC/TC chính thức" đã lỗi thời từ 2026-07-23. Bug này chặn thi hành 8 SC-EXTRA đó. |
| BUG-008 | Checkout/Pricing | ~~P1~~ | **❌ Retracted** (2026-07-15 — rule Trả sau, không phải bug) |
| BUG-009 | PROMO | P3 | **Closed (Won't Fix)** — BA đồng ý giữ nguyên (validate-on-save) 2026-07-17 |
| BUG-010 | Camera/Pricing | P1 | Open (giá "Tạm tính" tính sai/không nhất quán khi Số lượng > 1 — tái hiện giống nhau trên Desktop/Mobile/Tablet) |
| BUG-011 | Camera/Content | P2 | Open (Thông số/Đặc quyền hiển thị placeholder CMS chưa cấu hình — tái hiện trên cả 3 viewport) |
| BUG-012 | Camera/Media | P3 | Open (video YouTube giới thiệu sản phẩm đã bị gỡ, "removed by uploader") |
| BUG-013 | PROMO | P2 | **Closed (Won't Fix, system-wide)** — BA đồng ý giữ nguyên cho toàn hệ thống 2026-07-17 |

### v1.4
> **Thêm 2026-08-10 (health-check run #10, W-B):** trước đây bảng này 0 dòng — không phải vì v1.4 sạch bug, mà vì BUG-007 (phát hiện ở v1.3 qua free-test, nhưng module EXTRA/scope của nó nay chính thức thuộc v1.4 `INET_FULLFLOW`) chưa từng được gắn nhãn v1.4. Xem cột "Version" ở bảng đầu file — BUG-007 nay dual-label.

| Bug ID | Module | Priority | Status |
|--------|--------|----------|--------|
| BUG-007 | Extra/Checkout (v1.4 `INET_FULLFLOW`, `REQ-EXTRA-001..005` + 8 SC) | P1 | Open — chặn thi hành 8 SC-EXTRA trong TC-MASTER v1.4 |

## Summary (Priority × Status)

| Priority | Open | In Progress | Fixed | Verified | Closed | Retracted | Total |
|----------|------|-------------|-------|----------|--------|-----------|-------|
| P1 | 3 | 0 | 2 | 0 | 0 | 1 | 6 |
| P2 | 1 | 0 | 0 | 0 | 1 | 0 | 2 |
| P3 | 1 | 0 | 1 | 0 | 2 | 0 | 4 |

> Không tính BUG-002/BUG-008 (Retracted) vào cột Open — cả 2 đã xác nhận không phải bug thật. BUG-005/009/013 chuyển từ Open → Closed (By Design/Won't Fix) theo quyết định BA 2026-07-17.
> **Module PROMO hiện tại: 0 bug Open** (3 Fixed-confirmed, 3 Closed by-design) — toàn bộ finding từ vibe-test đã có kết luận cuối cùng.
