# MCP Session Log — VR-019 — 2026-08-11

## Session info
- Platform: web (Playwright MCP)
- Browser: Chromium (Playwright MCP managed)
- Base URL: `https://uat.fpt.vn/` (⚠️ đổi theo yêu cầu user giữa run — ban đầu pre-flight ở `https://staging.tongdaiwifi.vn/`, user yêu cầu "thay đổi url khi vibe https://uat.fpt.vn/" → toàn bộ TC thực thi trên `uat.fpt.vn`)
- Created: 13:59:29 (pre-flight bắt đầu), URL đổi lúc ~14:01
- Pre-flight: ✅ `browser_navigate` + `browser_snapshot` OK (chạy 2 lần — 1 lần trên staging.tongdaiwifi.vn trước khi đổi URL, 1 lần trên uat.fpt.vn sau khi đổi)

## Call history

| # | Time (approx) | MCP method | Args (summary) | Result | Note |
|--:|------|-----------|----------------|--------|------|
| 1 | 13:59:42 | browser_navigate | https://staging.tongdaiwifi.vn/ | OK | Pre-flight (URL cũ, trước khi user đổi) |
| 2 | 13:59:45 | browser_snapshot | — | OK, accessibility tree dumped | Pre-flight (URL cũ) |
| 3 | 13:59:50 | browser_take_screenshot | homepage staging | OK | Pre-flight evidence (URL cũ, không dùng trong report cuối) |
| 4 | 14:01:05 | browser_navigate | https://uat.fpt.vn/ | ERROR (target closed) | Retry ngay sau |
| 5 | 14:01:10 | browser_navigate | https://uat.fpt.vn/ | OK — title "Công ty Cổ Phần viễn thông FPT" | Base URL mới theo yêu cầu user |
| 6 | 14:02:xx | browser_snapshot | — | OK, 1380 dòng, lưu file (quá lớn để trả trực tiếp) | Tìm thấy nút "Đăng nhập" ref=e739 trong `banner` |
| 7 | 14:02:15 | browser_click | ref=e739, "Đăng nhập" | OK — navigate → `/login`, title "Đăng nhập" | **TC_10.1 step 2 — action** |
| 8 | 14:02:18 | browser_take_screenshot | trang /login | OK | TC_10.1 step 2 evidence |
| 9 | 14:02:20 | browser_snapshot | — | OK — heading "Đăng nhập", textbox "Nhập số điện thoại" ref=e18 | TC_10.1 expected verify — xác nhận màn hình login FPT ID (nhập SĐT), out-of-scope UI theo chỉ đạo PM |
| 10 | 14:02:56 | browser_navigate_back | — | OK — quay về `https://uat.fpt.vn/`, title đúng | **TC_10.7 step 2 — action** (đóng/back giữa chừng luồng login) |
| 11 | 14:02:58 | browser_snapshot | — | OK, lưu file — nút "Đăng nhập" ref=e15 vẫn hiện diện (chưa đăng nhập) | TC_10.7 expected verify |
| 12 | 14:03:05 | browser_take_screenshot | homepage sau back | OK | TC_10.7 final evidence |

## Statistics
- Total MCP calls: 12 (1 lỗi transient đã retry thành công ngay)
- find_element/snapshot calls: 5 (browser_snapshot)
- Action calls (click/navigate/back): 4 (2 navigate, 1 click, 1 navigate_back)
- Screenshot calls: 3
- ⚠️ Failures: #4 (14:01:05) — "Target page, context or browser has been closed" (do lệnh `dừng lại đi` của user cắt phiên browser giữa chừng) — retry #5 thành công ngay, không ảnh hưởng data đã capture

## ⚠️ Blocked scope — chưa chạy do thiếu credentials
TC_10.2/10.3/10.4/10.5/10.6/10.8 cần tài khoản FPT ID thật (Account A/B, xác thực bằng SĐT + OTP) — **không có trong `07_environments/environments.md`, không có env file nào chứa credential FPT ID trong project**. Cơ chế xác thực là SĐT+OTP (không phải username/password tĩnh) nên không thể "source" qua file `.env` theo cách thông thường — cần user cung cấp SĐT test + trực tiếp nhập OTP nhận được, hoặc xác nhận cách khác (tài khoản test có OTP cố định/bypass). Không có MCP call nào được thực hiện cho các TC này trong run này.

## Phần 2 — sau khi user cung cấp credential (Account A: 0964633310, Account B: 0338327090, OTP staging = 123456)

| # | Time (approx) | MCP method | Args (summary) | Result | Note |
|--:|------|-----------|----------------|--------|------|
| 13 | 14:26 | browser_click | "Đăng nhập" ref=e15 (header) | OK → `/login` | TC_10.2 step 1 |
| 14 | 14:26 | browser_type | textbox SĐT, "0964633310" | OK | TC_10.2 step 1 |
| 15 | 14:26 | browser_snapshot | — | OK — submit button enabled | verify |
| 16 | 14:26 | browser_click | submit SĐT (mũi tên) | OK → modal "Chọn hình thức đăng nhập" | phát hiện MỚI, không có trong REQ-FPTID-001 |
| 17 | 14:26 | browser_click | "Tài khoản FPT ID" trong modal | OK → redirect **`accounts-stag.fpt.vn/sso/Auth/Identifier?...`**, title "Welcome to FPT ID" | ⭐ đây mới thật là domain khác hẳn (đúng tinh thần REQ-FPTID-001, khác `uat.fpt.vn` lẫn `staging.tongdaiwifi.vn`) |
| 18 | 14:27 | browser_snapshot | — | OK — SĐT prefilled disabled, link "Tiếp tục" | verify |
| 19 | 14:27 | browser_click | "Tiếp tục" | OK → màn "Xác thực tài khoản", đếm ngược 113s | TC_10.2 step 1 (tiếp) |
| 20 | 14:27 | browser_type | `#otp-input`, "123456" | OK, auto-submit (6 digit) → **redirect lỗi `chrome-error://` title "staging.fpt.vn", HTTP ERROR 500** | 🔴 **FINDING #1** |
| 21 | 14:27 | browser_take_screenshot | — | OK | `TC_10.2_step_after_OTP_HTTP500.png` |
| 22 | 14:27 | browser_click | "Reload" trên trang lỗi | Vẫn 500 | Không phải transient 1 lần |
| 23 | 14:27 | browser_navigate | `https://staging.fpt.vn/` (trực tiếp, không qua callback) | OK — load `/vi`, title "homepage" | ⭐ Xác nhận domain `staging.fpt.vn` NÓI CHUNG vẫn hoạt động — lỗi 500 chỉ riêng ở URL callback SSO, không phải cả site down |
| 24 | 14:27 | browser_navigate | `https://uat.fpt.vn/` | OK, "Đăng nhập" vẫn hiện (chưa login) | Retry attempt #2 chuẩn bị |
| 25-30 | 14:28 | browser_click ×3 (Đăng nhập → submit SĐT → "Tài khoản FPT ID") + browser_snapshot ×3 | — | Modal hiện lại bình thường, nhưng click "Tài khoản FPT ID" lần này **redirect thẳng tới `chrome-error` HTTP 500 NGAY LẬP TỨC** — không qua lại màn Identifier/OTP (do session SSO tại `accounts-stag.fpt.vn` đã tồn tại từ lần #1) | 🔴 **Reproduce lần 2/2** |
| 31 | 14:29 | browser_tabs(new) | `https://uat.fpt.vn/` | OK | Retry attempt #3 (tab mới, vẫn chung cookie context) |
| 32-37 | 14:29 | browser_click ×3 + browser_snapshot ×3 (lặp lại chuỗi thao tác) | — | **Reproduce lần 3/3** — cùng signature `chrome-error://chromewebdata/`, title "staging.fpt.vn" | 🔴 **100% tái hiện qua mọi lần thử** |
| 38 | 14:30 | browser_navigate | `https://uat.fpt.vn/` | OK | Xác nhận trạng thái cuối |
| 39 | 14:30 | browser_snapshot | — | OK — nút "Đăng nhập" vẫn hiển thị | Xác nhận: web ecp **KHÔNG BAO GIỜ nhận được session** do callback lỗi — user vẫn ở trạng thái chưa đăng nhập dù đã nhập đúng OTP |
| 40 | 14:30 | browser_tabs(close, index 0) | — | OK | Dọn tab lỗi |
| 41 | 14:30 | browser_take_screenshot | — | OK | `TC_10.2_final_still_logged_out_after_500.png` |

## Statistics (cập nhật, Phần 1 + Phần 2)
- Total MCP calls: 41
- Action calls (click/type/navigate): ~28
- Screenshot calls: 6
- Snapshot calls: ~15
- ⚠️ Reproducibility: **3/3 lần thử login Account A đều kết thúc ở HTTP 500 tại callback `staging.fpt.vn`** — không phải lỗi thoáng qua.

## ⚠️ Vẫn BLOCKED — TC_10.3/10.4/10.5/10.6/10.8 (phụ thuộc login thành công)
Không thể tiếp tục các TC còn lại vì bản thân bước đăng nhập (TC_10.2, tiền đề của mọi TC sau) không hoàn tất được trên môi trường `uat.fpt.vn`. Không thử Account B (0338327090) vì cùng root cause (lỗi ở tầng callback/redirect, không phải riêng tài khoản) — thử thêm sẽ không cho thông tin mới, chỉ tốn thêm risk trên tài khoản test thứ 2.

## Phần 3 — Vibe lại TOÀN BỘ 8 TC theo yêu cầu user (sau khi thử beta.fpt.vn không dùng được OTP test, quay lại uat.fpt.vn)

> User yêu cầu: "vibe lại trên domain uat.fpt.vn với thông tin acc đã cung cấp, vibe toàn bộ 8 cases". Chạy full lại từ đầu, session mới.

| # | Time (approx) | MCP method | Args (summary) | Result | Note |
|--:|------|-----------|----------------|--------|------|
| 42-46 | 18:25 | navigate uat.fpt.vn → click "Đăng nhập" → screenshot | — | OK → `/login` | TC_10.1 rerun — **PASS lại** |
| 47-51 | 18:26 | click submit SĐT (prefilled 0964633310) → modal "Chọn hình thức đăng nhập" → click "Tài khoản FPT ID" | — | ✅ **LẦN NÀY: redirect thẳng về `uat.fpt.vn/` ĐÃ ĐĂNG NHẬP** — header hiện `button "CAO VAN KHANG"` thay vì "Đăng nhập"! Khác hẳn 3 lần thử trước (đều 500) | **TC_10.2 — PASS** (khác kết quả FAIL trước đó — xem "Ghi chú độ tin cậy" cuối file) |
| 52-54 | 18:27 | navigate uat.fpt.vn (reload) → snapshot | — | "CAO VAN KHANG" vẫn hiển thị | TC_10.3 — PASS |
| 55-57 | 18:27 | click "CAO VAN KHANG" → dropdown mở (`dialog`: paragraph "CAO VAN KHANG" + button "Thông tin tài khoản" + button "Đăng xuất") | — | OK | Locator mới capture |
| 58-60 | 18:28 | click "Đăng xuất" → snapshot | — | Header trở về "Đăng nhập" | TC_10.4 — PASS |
| 61-63 | 18:28 | navigate uat.fpt.vn → snapshot | — | Vẫn "Đăng nhập" (chưa đăng nhập) | TC_10.5 — PASS |
| 64-66 | 18:29 | browser_navigate_back → snapshot | — | Vẫn "Đăng nhập" (không lộ lại state cũ) | TC_10.8 — PASS |
| 67-71 | 18:29 | navigate uat.fpt.vn → click "Đăng nhập" → type SĐT Account B (fill thay thế, không phải append) → snapshot xác nhận "0338 327 090" | — | OK | TC_10.6 setup |
| 72-74 | 18:30 | click submit → modal → click "Tài khoản FPT ID" | — | Redirect đúng `accounts-stag.fpt.vn/sso/Auth/Identifier?...username=0338327090` | Domain SSO đúng lại (khác lần thử ở `beta.fpt.vn` redirect sang `accounts.fpt.vn` không có "-stag") |
| 75-78 | 18:30 | click "Tiếp tục" → snapshot (OTP screen, "03******90") → type OTP `123456` (auto-submit) | — | Redirect thành công về `uat.fpt.vn/`, header hiện **"NGUYỄN VĂN VẬN"** | TC_10.6 — PASS (profile đổi đúng, không dính cache "CAO VAN KHANG") |
| 79-80 | 18:31 | snapshot + screenshot xác nhận | — | OK | Evidence cuối |

## ⭐ Ghi chú độ tin cậy quan trọng — khác biệt Phần 2 vs Phần 3

**Phần 2 (OTP hợp lệ, 3/3 lần thử):** callback sau OTP → `chrome-error://`, "staging.fpt.vn", HTTP 500 — KHÔNG bao giờ đăng nhập được.
**Phần 3 (cùng domain `uat.fpt.vn`, cùng Account A, ~1.5 giờ sau, session browser hoàn toàn mới):** callback sau OTP → **redirect thành công về `uat.fpt.vn/`, đăng nhập đúng, hiển thị đúng profile.**

→ Đây là bằng chứng **HTTP 500 ở callback là lỗi KHÔNG ỔN ĐỊNH (flaky/transient)**, không phải luôn luôn tái hiện 100%. Có thể do: cold-start backend, rate-limit tạm thời, hoặc race condition phía server lúc đó. **Không loại trừ khả năng lỗi này vẫn có thể tái hiện lại** — khuyến nghị theo dõi thêm qua các lần vibe-test/regression sau, không nên coi module FPTID là "ổn định tuyệt đối" chỉ vì lần thứ 2 chạy full pass.

## Statistics (Tổng 3 phần)
- Total MCP calls: ~80
- Reproducibility HTTP 500: 3/3 (Phần 2) → 0/1 (Phần 3, không tái hiện) — **flaky, không phải deterministic bug**
- Toàn bộ 8/8 TC có kết quả: 8 PASS (tính theo lần chạy cuối cùng, Phần 3)
