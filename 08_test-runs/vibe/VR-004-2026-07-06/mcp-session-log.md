# MCP Session Log — VR-004 — 2026-07-06

## Session info
- **Platform:** web (Playwright MCP)
- **Entry:** camera-play-4 (SL=1) → checkout single-page `staging.fpt.vn/checkout/0000JG730X34/payment`
- **Scope:** FULL regression COMMON + CO trên checkout Camera (device) với địa chỉ **12, Nghĩa Thục, Phường An Đông, Hồ Chí Minh** (địa chỉ CÓ chính sách Camera)
- **Order:** 0000JG730X34 (clean; COD completed → /completed)
- **Pre-flight:** ✅ navigate + wait_for form OK

## Call history (summary)
| # | MCP method | Purpose | Result |
|--:|-----------|---------|--------|
| 1-2 | navigate + Mua ngay | camera SL=1 → checkout | OK order 0000JG730X34 |
| 3 | evaluate | verify clean order | OK (empty) |
| 4 | click Thanh toán (empty) | COMMON-002/007/010 | OK 3 errors |
| 5-6 | type name/phone invalid | COMMON-003/008 | OK "không hợp lệ" ×2 + maxlen 100/10 |
| 7-8 | type name/phone valid | COMMON-001/006/005 | OK no error + Clear icons |
| 9-11 | province dropdown+search "Hồ Chí" → select | COMMON-011 | OK filter→HCM |
| 12-14 | ward "An Đông" → select | COMMON-012 | OK |
| 15-17 | street "Nghĩa Thục" → select | COMMON-016/017 | OK |
| 18 | snapshot | CO-001 radio + price | OK priced 911k, button enabled (policy!) |
| 19 | screenshot | evidence | OK |
| 20 | click Thanh toán (Số nhà empty) | COMMON-018 | OK "Vui lòng nhập số nhà." |
| 21 | type Số nhà "12" + evaluate | COMMON-019 | OK maxlen=50 |
| 22 | click radio Chung cư + evaluate | CO-002/008/009/010 | OK apartment fields, maxlen 10 |
| 23 | click Thanh toán (apt empty) | CO-004/005/006/007 | OK "số tầng/số phòng" errors; Tòa nhà no err |
| 24-25 | type "12a!"/"1b#" | CO-016 | OK chars accepted |
| 26-28 | Tên chung cư dropdown + search "BCC" + select | CO-011 | OK REAL apartment list (BCC Ngô Quyền...) |
| 29-30 | radio Nhà riêng + evaluate | CO-003/015 | OK Số nhà back, cleared, no stuck err |
| 31-33 | convert popup open + evaluate + Close | COMMON-024/025/027 | OK 4dd + Xác nhận disabled + X close |
| 34 | evaluate ghi chú | COMMON-020/CO-012 | OK placeholder "Gọi cho tôi trước 30 phút nhé!" maxlen 100 |
| 35-37 | Số nhà "12" + COD + Thanh toán | CO-014/CAM-007 | OK → /completed |
| 38 | evaluate + screenshot | completion | OK "Chưa thanh toán" order 0000JG730X34 |

## Statistics
- **Total MCP calls:** ~40 (navigate ×1, click ×18, type ×12, evaluate ×12, snapshot ×2, screenshot ×2, wait ×1)
- **Outward action (user-authorized STG):** COD submit → order 0000JG730X34 completed (HCM An Đông có chính sách Camera).
- **No failures/anomalies.** Order clean, no session contamination this run.
