# Test Environments

## STG
| Field    | Value |
|----------|-------|
| URL      | https://staging.tongdaiwifi.vn/ |
| API URL  |       |
| Database |       |
| Ghi chú | Dữ liệu mirror từ production (đã ẩn danh). Cập nhật 2026-06-20. |

### URL chi tiết gói/dịch vụ (entry point checkout)
> Quy ước: phần cuối path = tên gói cần test. AP/Camera/TV theo pattern `/thiet-bi-thong-minh/<package>`; Internet theo `/internet/<package>`.

| Module | Service / Gói | URL chi tiết |
|--------|---------------|--------------|
| Homepage | — | https://staging.tongdaiwifi.vn/ |
| CAM (Camera) | camera-play-4 | https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/camera-play-4 |
| AP | access-point-ax1800az | https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/access-point-ax1800az |
| INET (Internet / net only) | goi-giga | https://staging.tongdaiwifi.vn/internet/goi-giga |
| UF (UltraFast) | goi-ultra-fast | https://staging.tongdaiwifi.vn/dich-vu-so/goi-ultra-fast |
| TV (Tivi) | vd tv-samsung-qa55q60bakxxv | https://staging.tongdaiwifi.vn/thiet-bi-thong-minh/&lt;package&gt; — ⏳ candidate version sau (ngoài scope v1.0) |

> Đổi gói test: thay phần cuối path bằng `<tên-gói>` (vd `/thiet-bi-thong-minh/tv-samsung-qa55q60bakxxv`).

## Tài khoản kiểm thử (Test Accounts)
> Không lưu mật khẩu thực ở đây. Sử dụng password manager của team.

| Vai trò | Username | Ghi chú |
|---------|----------|---------|
| Admin   |          |         |
| User    |          |         |
