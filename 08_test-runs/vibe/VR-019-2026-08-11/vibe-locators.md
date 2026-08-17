# Vibe Locators — v1.4 — VR-019 — 2026-08-11 (module FPTID)

> Captured via Playwright MCP during this run.
> Mark legend: ✅ Verified (MCP find+action OK) · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md (audit trail)
> Platform: web
> ⚠️ Base URL run này: `https://uat.fpt.vn/` (đổi theo yêu cầu user — KHÁC domain đã ghi trong `07_environments/environments.md` là `https://staging.tongdaiwifi.vn/`. Locator dưới đây chỉ verified trên `uat.fpt.vn`, cần re-verify nếu automate trên `staging.tongdaiwifi.vn`.)

## Page: Homepage (uat.fpt.vn/)

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| Nút "Đăng nhập" (header) | click | accessibility role+name | `role=button name="Đăng nhập"` (ref e739 trong snapshot run này — ref ID đổi mỗi snapshot, KHÔNG dùng để automate; dùng role+name hoặc test-id thật khi implement) | ✅ | mcp-session-log #6, #7 | TC_10.1, TC_10.7 |

## Page: Login FPT ID (uat.fpt.vn/login)

| Element | Action Used | Strategy | Value | Verified | MCP call ref | TC refs |
|---------|------------|----------|-------|----------|--------------|---------|
| Textbox "Nhập số điện thoại" | (not typed — chỉ verify hiển thị) | accessibility role+name | `role=textbox name="Nhập số điện thoại"` (ref e18) | ✅ (verify visible only, chưa verify type action) | mcp-session-log #9 | TC_10.1 |
| Nút submit SĐT (icon mũi tên) | ⏳ chưa test | — | ref e19, hiện `[disabled]` khi input rỗng | ⏳ Pending | — | TC_10.2 (blocked, thiếu credential) |

> **Lưu ý quan trọng:** màn hình `/login` là hệ thống FPT ID (SSO) — theo đúng chỉ đạo PM (`REQ-FPTID-001`), đây là **out-of-scope UI testing** (black-box). Locator ở bảng trên chỉ ghi nhận để xác nhận đã redirect đúng, KHÔNG phải để automate sâu vào luồng login nội bộ FPT ID.

## Navigation Flow (only MCP-traversed flows)

| From | Trigger | To | MCP-verified |
|------|---------|-----|--------------|
| uat.fpt.vn/ | MCP click "Đăng nhập" | uat.fpt.vn/login | TC_10.1 step 2 |
| uat.fpt.vn/login | MCP `browser_navigate_back` (chưa hoàn tất xác thực) | uat.fpt.vn/ (nút "Đăng nhập" vẫn hiện, chưa đăng nhập) | TC_10.7 step 2 |

## ⏳ Chưa capture (blocked — thiếu tài khoản FPT ID test)

Toàn bộ locator của trạng thái ĐÃ đăng nhập (profile widget, nút Đăng xuất, vị trí hiển thị) — TC_10.2/10.3/10.4/10.5/10.6/10.8 — **chưa chạy được**, cần SĐT + OTP tài khoản test thật. Đây cũng là gap đã ghi nhận sẵn ở `C-FPTID-001`/`C-FPTID-003` (vị trí nút Đăng xuất, field profile chưa xác nhận).

---

## Page: Login FPT ID mở rộng — modal "Chọn hình thức đăng nhập" (uat.fpt.vn/login)

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Submit SĐT (mũi tên) | click | accessibility role (2nd button sau textbox) | `button` (nth=1 sau textbox SĐT) — cần selector ổn định hơn khi automate (test-id) | ✅ | TC_10.2 |
| Modal "Chọn hình thức đăng nhập" | verify | text | heading text "Chọn hình thức đăng nhập" | ✅ | TC_10.2 |
| Nút "Tài khoản định danh VNeID" | verify only (chưa click) | role+name | `button "Tài khoản định danh VNeID"` | ⚠️ Inferred (chưa test action) | — |
| Nút "Tài khoản FPT ID" | click | role+name | `button "Tài khoản FPT ID"` | ✅ | TC_10.2 |

## Page: FPT ID SSO thật (accounts-stag.fpt.vn/sso/Auth/Identifier?challenge=...)

> ⭐ Đây mới là domain thực sự khác (đúng tinh thần "khác domain" của REQ-FPTID-001) — khác cả `uat.fpt.vn` lẫn `staging.tongdaiwifi.vn`.

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Textbox "Tên đăng nhập" (SĐT, prefilled disabled) | verify | text label | "Tên đăng nhập *" + textbox disabled value=SĐT | ✅ | TC_10.2 |
| Link "Tiếp tục" | click | role+name | `link "Tiếp tục"` | ✅ | TC_10.2 |
| Heading "Xác thực tài khoản" (màn OTP) | verify | role+text | `heading "Xác thực tài khoản"` + text "Nhập mã xác thực đã được gửi đến số điện thoại 09******10" | ✅ | TC_10.2 |
| OTP input | type | css id | `#otp-input` (auto-submit khi đủ 6 số) | ✅ | TC_10.2 |
| Đếm ngược thời gian | verify | text | `"Thời gian còn lại: 113s"` | ✅ | TC_10.2 |

## 🔴 KHÔNG capture được — callback sau OTP lỗi HTTP 500

Toàn bộ locator của trạng thái ĐÃ đăng nhập trên `uat.fpt.vn` (profile widget, nút Đăng xuất) **vẫn KHÔNG capture được** — không phải vì thiếu credential nữa (đã có), mà vì **callback redirect sau OTP trả về HTTP 500** (`chrome-error://`, title "staging.fpt.vn"), không bao giờ quay lại được `uat.fpt.vn` ở trạng thái đã đăng nhập. Xem finding chi tiết trong `vibe-log.md` TC_10.2 và `vibe-report.md`.

---

## Page: Homepage ĐÃ đăng nhập (uat.fpt.vn/) — capture thành công ở lần rerun

| Element | Action Used | Strategy | Value | Verified | TC refs |
|---------|------------|----------|-------|----------|---------|
| Nút tên tài khoản (thay "Đăng nhập") | verify+click | role+name (dynamic theo tên account) | `button "<TÊN TÀI KHOẢN>"` (vd "CAO VAN KHANG", "NGUYỄN VĂN VẬN") — ⚠️ automate nên dùng locator theo VỊ TRÍ (cùng chỗ nút "Đăng nhập" cũ) thay vì hardcode tên, vì tên đổi theo account | ✅ | TC_10.2, TC_10.3, TC_10.6 |
| Dropdown menu tài khoản | click để mở | role dialog | `dialog` chứa paragraph tên + `button "Thông tin tài khoản"` + `button "Đăng xuất"` | ✅ | TC_10.4 |
| Nút "Thông tin tài khoản" | verify only (chưa click) | role+name | `button "Thông tin tài khoản"` | ⚠️ Inferred (chưa test action) | — |
| Nút "Đăng xuất" | click | role+name | `button "Đăng xuất"` | ✅ | TC_10.4 |

## ✅ Update — Login flow rerun THÀNH CÔNG (khác Phần 1 — xem `vibe-report.md` mục "Ghi chú độ tin cậy")

Toàn bộ locator trạng thái ĐÃ đăng nhập nay đã capture đủ. Domain SSO xác nhận lại đúng `accounts-stag.fpt.vn` (không phải `accounts.fpt.vn` như khi thử trên `beta.fpt.vn`). OTP test `123456` hoạt động đúng trên domain `uat.fpt.vn` → `accounts-stag.fpt.vn` cho cả Account A và Account B.
