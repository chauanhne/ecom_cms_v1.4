# Vibe Test Report — VR-019 — v1.4 — 2026-08-11 (module FPTID)

> Platform: web (Playwright MCP)
> Environment: **`https://uat.fpt.vn/`** ⚠️ (đổi theo yêu cầu user giữa run — khác `https://staging.tongdaiwifi.vn/` ghi trong `07_environments/environments.md`). Có thử thêm `https://beta.fpt.vn/` giữa chừng nhưng KHÔNG dùng (SSO redirect sang `accounts.fpt.vn`, không phải `accounts-stag.fpt.vn`, OTP test không áp dụng) — quay lại `uat.fpt.vn` theo yêu cầu user.
> Total TCs trong scope: 8 (TC_10.1..10.8, sheet `FPTID`, `03_test-cases/v1.4/TC-MASTER-v1.4.xlsx`)
> **Kết quả cuối cùng: 8/8 PASS** (đã chạy 2 lượt — lượt 1 gặp lỗi ở TC_10.2, lượt rerun theo yêu cầu user PASS toàn bộ — xem finding quan trọng bên dưới)

## Summary (kết quả cuối cùng, theo lượt rerun mới nhất)

| Result | Count | % |
|--------|-------|---|
| ✅ PASS | 8 | 100% |
| ❌ FAIL | 0 | 0% |
| 🚫 BLOCKED | 0 | 0% |

## ⚠️ Finding quan trọng — TC_10.2 FLAKY: login OTP hợp lệ có lúc trả về HTTP 500, có lúc thành công

**Lượt 1 (3/3 lần thử liên tiếp, cùng phiên):** Sau khi nhập đúng OTP tại `accounts-stag.fpt.vn`, callback redirect trả về **`chrome-error://chromewebdata/`, title "staging.fpt.vn", "HTTP ERROR 500"** — web ecp không bao giờ nhận session, vẫn ở trạng thái chưa đăng nhập.

**Lượt 2 (rerun theo yêu cầu user, ~1.5 giờ sau, session browser hoàn toàn mới):** Cùng domain (`uat.fpt.vn`), cùng Account A (0964633310), cùng bước thao tác — login **THÀNH CÔNG**, redirect đúng về `uat.fpt.vn/`, header hiển thị đúng "CAO VAN KHANG". Toàn bộ 8 TC (bao gồm cả login Account B) chạy tiếp PASS hết.

**Kết luận:** Đây là dấu hiệu **lỗi không ổn định (flaky/transient)** ở callback SSO, KHÔNG phải deterministic 100%. Có thể do cold-start backend, rate-limit tạm thời, hoặc race condition phía server tại thời điểm test lượt 1. **Không nên coi module đã "ổn định hoàn toàn"** chỉ vì lượt rerun pass — khuyến nghị theo dõi thêm ở các lần vibe-test/regression sau, đặc biệt nếu HTTP 500 tái xuất hiện thì cần log bug P1/Critical kèm bằng chứng cả 2 lượt (thành công lẫn thất bại) để Dev điều tra race-condition/rate-limit phía server.

## Phát hiện phụ (ngoài scope REQ-FPTID gốc)

1. **Modal "Chọn hình thức đăng nhập"** (2 lựa chọn: "Tài khoản định danh VNeID" / "Tài khoản FPT ID") xuất hiện giữa bước nhập SĐT và redirect SSO — chưa có trong REQ-FPTID-001/SC-FPTID-001. Khuyến nghị bổ sung vào `fptid/MEMORY.md` khi `/analyze-requirements --update`.
2. **Domain SSO thật = `accounts-stag.fpt.vn`** (không phải `uat.fpt.vn` hay `staging.tongdaiwifi.vn`) — đây mới đúng nghĩa "khác domain" mà TC_10.1 mô tả.
3. **Dropdown tài khoản** sau khi đăng nhập gồm: tên tài khoản (paragraph) + nút "Thông tin tài khoản" + nút "Đăng xuất" — vị trí/cấu trúc UI thật, hữu ích cho automation sau này (chưa có trong REQ, chỉ observation).
4. **`beta.fpt.vn` không phù hợp để test với OTP cố định `123456`** — SSO trên domain này redirect sang `accounts.fpt.vn` (không có "-stag", nhiều khả năng là production), OTP test bị từ chối ("Sai mã xác thực"). Không tiếp tục thử OTP thật trên domain này để tránh rủi ro khóa tài khoản.

## Locator Coverage

| Pages visited | Elements captured | Verified ✅ |
|--------------|------------------|------------|
| 5 (Homepage chưa login, /login, modal chọn hình thức, accounts-stag.fpt.vn SSO, Homepage đã login+dropdown) | 14 | 13 |

→ implement-automation có đủ locator cho toàn bộ luồng login/logout/reload/back, bao gồm cả trạng thái đã đăng nhập.

## Passed TCs — Sẵn sàng implement automation

| TC ID | Kết quả | Screenshot chính |
|-------|---------|-------------------|
| TC_10.1 | ✅ PASS | `TC_10.1_step2_after_click_login.png` |
| TC_10.2 | ✅ PASS (sau flaky lần đầu — xem Finding) | `TC_10.2_rerun_LOGIN_SUCCESS_profile.png` |
| TC_10.3 | ✅ PASS | `TC_10.3_still_logged_in_after_reload.png` |
| TC_10.4 | ✅ PASS | `TC_10.4_logout_success.png` |
| TC_10.5 | ✅ PASS | `TC_10.5_session_not_restored.png` |
| TC_10.6 | ✅ PASS | `TC_10.6_login_account_B_success.png` |
| TC_10.7 | ✅ PASS | `TC_10.7_final_back_to_home.png` |
| TC_10.8 | ✅ PASS | `TC_10.8_back_after_logout_still_logged_out.png` |

## Ghi chú quan trọng

1. **Base URL cuối cùng dùng cho toàn bộ kết quả PASS: `https://uat.fpt.vn/`** — khác domain chính thức `staging.tongdaiwifi.vn` trong `environments.md`. Khuyến nghị BA/QC xác nhận `uat.fpt.vn` có phải môi trường test chính thức cho FPTID hay không, và cân nhắc cập nhật `environments.md`.
2. **Không thử lại HTTP 500 thêm lần nữa để xác nhận tần suất chính xác** (vd 1/10 hay 1/100) — nằm ngoài phạm vi hợp lý của 1 lượt vibe-test thủ công. Nếu cần đánh giá mức độ nghiêm trọng chính xác hơn, nên đưa vào automation (implement-automation + execute-maintain) để chạy lặp lại nhiều lần tự động.
3. **Console errors + XSS payload thô trên trang chủ `uat.fpt.vn`** — ghi nhận tình cờ ở các lượt trước, KHÔNG điều tra sâu (ngoài phạm vi module FPTID).

## Recommendation

- **Automate now:** cả 8 TC — locators đầy đủ trong `vibe-locators.md`, bao gồm luồng login/logout/reload/back/multi-account.
- **Theo dõi thêm:** TC_10.2 nên có cơ chế retry/alert trong automation (vd assert profile hiển thị trong vòng 1-2 lần retry) để phát hiện sớm nếu lỗi HTTP 500 tái xuất hiện thường xuyên hơn.
- **Cần xác nhận:** base URL chính thức của module FPTID (`uat.fpt.vn` vs `staging.tongdaiwifi.vn`) trước khi đưa vào automation dài hạn.
- **Khuyến nghị bổ sung REQ:** modal "Chọn hình thức đăng nhập" (VNeID/FPT ID) — phát hiện mới, chưa có trong URD gốc.
