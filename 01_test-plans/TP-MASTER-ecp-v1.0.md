# Test Plan: ecp — v1.0

## 1. Giới thiệu
- **Dự án:** ecp (đăng ký dịch vụ — WiFi/Internet/AP/Camera + luồng checkout)
- **Version:** v1.0
- **Loại:** Master
- **Mục tiêu:** Verify requirements (Functional) + Regression cho các luồng đăng ký dịch vụ và thanh toán
- **QC phụ trách:** GiangDC2 (Solo)
- **Ngày tạo:** 2026-06-20

## 2. Phạm vi (Scope)

### 2.0. Version Context
- **Version:** v1.0 (initial)
- **Parent version:** — (không có)
- **Delta:** First version — toàn bộ scope là baseline.
- **Tài liệu nguồn:** `00_input/v1.0/ECP_tongdaiwifi.xlsx`

### 2.1. Trong phạm vi (In Scope)
| # | Module | Mô tả | Test Approach |
|---|--------|-------|--------------|
| 1 | Đăng ký UltraFast | Luồng đăng ký gói UltraFast + checkout | Manual |
| 2 | Đăng ký internet | Đăng ký internet 3 bước (Thông tin → Thanh toán → Hoàn tất) | Manual |
| 3 | Đăng ký AP | Chọn số lượng → Mua ngay → Thanh toán (đối chiếu số tiền chi tiết vs checkout) | Manual |
| 4 | Đăng ký camera | Luồng đăng ký camera + checkout | Manual |
| 5 | Rule common (cross-cutting) | Validation dùng chung: Họ tên, SĐT, Địa chỉ 3 cấp (Tỉnh/Phường/Đường), Số nhà, Ghi chú, Phương thức thanh toán (COD / online), popup địa chỉ hành chính cũ | Manual |

> **Lưu ý:** "Rule common" không phải module độc lập mà là tập rule validation áp cho cả 4 luồng đăng ký — sẽ được trace trong analyze-requirements và tái sử dụng khi viết TC.

### 2.2. Ngoài phạm vi (Out of Scope)
| # | Module / Feature | Lý do |
|---|-----------------|-------|
| 1 | Automation | Project_rule §5: chưa có automation ở v1.0 |
| 2 | Performance / Load / Stress | Không thuộc test types v1.0 (chỉ Functional + Regression) |
| 3 | Security testing | Không thuộc test types v1.0 |
| 4 | Tích hợp cổng thanh toán thật (production gateway) | Test trên STG với thẻ/dữ liệu test (mục §Data test) |

## 3. Test Approach
| Module | Manual | Automation | Priority | Ghi chú |
|--------|:------:|:----------:|:--------:|---------|
| Đăng ký UltraFast | ✅ | — | P1 | Luồng đăng ký lõi |
| Đăng ký internet | ✅ | — | P1 | Luồng 3 bước, nhiều validation |
| Đăng ký AP | ✅ | — | P2 | Cần verify đối chiếu số tiền chi tiết vs checkout |
| Đăng ký camera | ✅ | — | P2 | Luồng đăng ký + checkout |
| Rule common | ✅ | — | P1 | Validation nền tảng, ảnh hưởng mọi luồng |

> Priority có thể được tinh chỉnh lại trong bước analyze-requirements khi map chi tiết scenario.

## 4. Entry & Exit Criteria

### Entry Criteria
- Build đã deploy lên môi trường STG và truy cập được (URL — TBD, cập nhật vào `07_environments/environments.md`).
- Test data đã chuẩn bị xong (tham chiếu sheet "Data test" trong tài liệu nguồn: thẻ ATM, thẻ quốc tế, OTP, địa chỉ 3 cấp mẫu).
- Tài liệu yêu cầu `00_input/v1.0/ECP_tongdaiwifi.xlsx` đã được analyze-requirements xử lý.

### Exit Criteria / Quality Gates
| # | Gate | Criteria | Source |
|---|------|----------|--------|
| G1 | TC Review | Score ≥ 70 | review-tc |
| G2 | P1 Pass | 100% | execute-maintain |
| G3 | Overall Pass | ≥ 90% | execute-maintain |
| G4 | P1 Bugs | 0 open | log-bug |
| G5 | Bug Fix Rate | ≥ 80% | log-bug |
| G6 | Blocked | ≤ 0 | execute-maintain |
| G7 | SRC-TC Match | Score ≥ 70 (chỉ áp dụng khi có automation — v1.0 không áp dụng) | review-src-tc |

## 5. Test Environment
| Environment | URL | Purpose |
|------------|-----|---------|
| STG | https://staging.tongdaiwifi.vn/ | Functional + Regression (dữ liệu mirror từ production, đã ẩn danh) |

> URL cập nhật 2026-06-20. Chi tiết URL từng gói/dịch vụ: `07_environments/environments.md`. API/DB: chưa có.

## 6. Resources & Schedule

### Schedule
| Giai đoạn | Bắt đầu | Kết thúc | Owner |
|-----------|---------|----------|-------|
| Analyze requirements | TBD | TBD | GiangDC2 |
| Generate test cases | TBD | TBD | GiangDC2 |
| TC Review | TBD | TBD | GiangDC2 |
| Test execution | TBD | TBD | GiangDC2 |
| Bug logging & retest | TBD | TBD | GiangDC2 |
| Summary report | TBD | TBD | GiangDC2 |

> Schedule = TBD (theo quyết định ở bước create). Cập nhật sau qua `/create-test-plan --update "schedule ..."`.

### Resources (Solo mode)
| Thành viên | Vai trò | Module phụ trách |
|-----------|---------|-----------------|
| GiangDC2 | QC (Solo) | Tất cả module v1.0 |

## 7. Risk Assessment
| # | Rủi ro | Mức ảnh hưởng | Xác suất | Biện pháp |
|---|--------|:------------:|:--------:|-----------|
| R1 | ~~URL STG chưa có~~ → ✅ RESOLVED 2026-06-20: https://staging.tongdaiwifi.vn/ (vibe-test còn chờ Playwright MCP) | Thấp | — | Đã có URL; còn cần bật MCP để vibe-test |
| R2 | Luồng thanh toán phụ thuộc cổng online (ATM/thẻ quốc tế/OTP) — môi trường test có thể không ổn định | Cao | Trung bình | Dùng thẻ/OTP test (sheet Data test); có sẵn fallback luồng COD |
| R3 | Địa chỉ 3 cấp (Tỉnh/Phường/Đường) phụ thuộc dữ liệu danh mục — sai/thiếu data gây fail giả | Trung bình | Trung bình | Verify danh mục địa chỉ trước; dùng địa chỉ mẫu đã xác nhận (Tây Ninh…) |
| R4 | Đối chiếu số tiền chi tiết gói vs màn checkout không khớp (đặc biệt module AP) | Cao | Trung bình | Thêm TC verify so khớp số tiền/số lượng giữa 2 màn |
| R5 | Solo mode — không có người review chéo TC | Trung bình | Cao | Dùng `/review-tc` (independent reviewer agent) để giảm self-review bias |
| R6 | Tài liệu nguồn dạng Excel nhiều sheet, rule mô tả tự do → dễ sót requirement | Trung bình | Trung bình | analyze-requirements bắt buộc verbatim quote + completeness sweep |

## 8. Deliverables
| # | Deliverable | Folder | Status |
|---|------------|--------|--------|
| 1 | Test Plan | 01_test-plans/TP-MASTER-ecp-v1.0.md | ✅ |
| 2 | Requirement Analysis | 02_analyze-requirements/v1.0/ | ⏳ |
| 3 | TC-MASTER | 03_test-cases/v1.0/TC-MASTER-v1.0.xlsx | ⏳ |
| 4 | TC Review Report | 11_tc-review/ | ⏳ |
| 5 | Vibe Test Report (tùy chọn) | 08_test-runs/vibe/ | ⏳ |
| 6 | Test Run Log | 08_test-runs/TR-v1.0-[YYYY-MM-DD].md | ⏳ |
| 7 | Bug Reports | 05_bug-reports/ | ⏳ |
| 8 | Summary Report | 09_reports/REPORT-[TYPE]-v1.0-[DATE].md | ⏳ |

## 9. Approval
| Vai trò | Tên | Ngày | Chữ ký |
|---------|-----|------|--------|
| QC Lead / QC | GiangDC2 | | |

## 10. Revision History
| Version | Date | Changed By | Changes |
|---------|------|-----------|---------|
| 1.0 | 2026-06-20 | Claude AI | Initial creation |
