# Vibe Locators — v1.3 — VR-016 — 2026-07-15

> Captured via Playwright MCP during this run. Free-test, trang chi tiết Camera Play 4, 3 viewport.
> Mark legend: ✅ Verified · ⚠️ Inferred · 🚫 NOT FOUND · ⏳ Pending
> MCP session log: see mcp-session-log.md

## Page: Chi tiết sản phẩm (/thiet-bi-thong-minh/camera-play-4)

| Element | Action Used | Locator Strategy | Locator Value | Verified | Note |
|---------|------------|-------------------|----------------|----------|------|
| Gallery — video slide 1/4 (YouTube iframe) | verify | role=iframe | "YouTube Video Player" (title) | ✅ | Nội dung lỗi "Video unavailable" — BUG-012 |
| Gallery — next slide button | (not clicked, verified present) | role=button | "Next slide" | ✅ | — |
| "Gói lưu trữ" toggle buttons | click | role=button | "3D FPT Camera Only" / "7D Only" | ✅ | Cập nhật giá đúng |
| "Chu kỳ" toggle buttons | click | role=button | "6 tháng" / "12 tháng" | ✅ | Cập nhật giá đúng |
| Giá hiển thị chính | verify | role=paragraph (sibling sau Chu kỳ toggle) | text "640.000đ" / "760.000đ" / "1.020.000đ" / ... | ✅ | BUG-010: sai khi Số lượng>1 |
| "Số lượng" stepper — nút trừ | click | role=button (disabled tại min=1) | first unlabeled button trong cùng container "Số lượng" | ✅ | Disable đúng tại 1 |
| "Số lượng" stepper — nút cộng | click | role=button | second unlabeled button trong cùng container "Số lượng" | ✅ | Tăng đúng số, giá tính sai (BUG-010) |
| Khối "Thông số nổi bật" | verify | role=paragraph (label) + sibling paragraph (value) | "Đặc tính dropdown 1" / "Giá trị đặc tính 1" v.v. | ✅ | BUG-011 — placeholder |
| Button "Xem tất cả thông số" | click | role=button | "Xem tất cả thông số" | ✅ | Mở modal đúng |
| Modal "Thông số kỹ thuật" | verify | role=dialog | heading "Thông số kỹ thuật" | ✅ | Nội dung placeholder (BUG-011); ghi nhận phụ có lúc 2 dialog xếp chồng |
| Tiêu đề khối Đặc quyền | verify | role=paragraph | "Tiêu đề chung đặc quyền" | ✅ | BUG-011 |
| Button "Mua ngay" | click | role=button | "Mua ngay" | ✅ | Điều hướng đúng checkout thật, giữ session |
| Link/button sticky CTA "Đăng ký ngay" | verify (not clicked, only inspected href) | role=link | href chứa `products={id}:{qty}&extras={extraId}:{qty}:{cycle}` | ✅ | Query params qty đúng dù giá preview sai |
| FAQ accordion item | click | role=button (trong heading level=3) | "Khi đăng ký mạng FPT, bạn sẽ nhận được những thiết bị gì?" | ✅ | Expand/collapse đúng |
| Footer — link "test" (leftover content) | verify | role=link | text "test", href="#" | ✅ | Ghi nhận trong BUG-012 notes — xuất hiện toàn site, không riêng trang Camera |

## Page: Checkout thật (/checkout/{orderId}/payment) — chỉ để đối chiếu giá

| Element | Action Used | Strategy | Value | Verified | Note |
|---------|------------|----------|-------|----------|------|
| Breakdown "Thông tin thanh toán" | verify | role=region | "Thông tin thanh toán" | ✅ | Line items: FPTCameraPlay4×2, 3D FPT Camera Only 6th×2, Phí lắp đặt×2, voucher tự động -44.000đ → tổng 1.386.000đ |

## Navigation Flow (MCP-traversed this run)

| From | Trigger | To | Note |
|------|---------|-----|------|
| /thiet-bi-thong-minh/camera-play-4 | click "Mua ngay" (real click) | /checkout/{orderId}/payment | Session giữ đúng |
| /thiet-bi-thong-minh/camera-play-4 | navigate trực tiếp URL checkout (không qua click) | dialog "chọn lại sản phẩm/dịch vụ" | Session bị coi là invalid — hành vi bảo vệ hợp lý, không phải bug |

## Viewport resize calls

| Viewport | `browser_resize` | Verified layout |
|----------|-------------------|-------------------|
| Desktop | 1440×900 | 2-cột (gallery trái, thông tin/giá phải) |
| Mobile | 390×844 | 1-cột, sticky CTA đáy |
| Tablet | 768×1024 | 1-cột (giống mobile breakpoint), sticky CTA đáy, không tràn ngang |
