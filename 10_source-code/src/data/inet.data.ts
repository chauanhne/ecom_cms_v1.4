/**
 * INET_DATA — test data cho luồng checkout Internet 3-bước (services/inet.spec.ts).
 *
 * ⚠️ DỮ LIỆU MẪU — cập nhật lại giá trị ở đây cho đúng môi trường/tài khoản thật của bạn.
 * KHÔNG cần sửa inet.spec.ts hay InetCheckoutPage.ts khi đổi data — chỉ sửa file này.
 * Mỗi lần chạy muốn dùng bộ data khác → sửa trực tiếp object bên dưới (hoặc override qua env var).
 *
 * Nguồn giá trị mẫu: TC-MASTER v1.0 sheet INET (cột Test Data) + vibe-locators-latest.md
 * (VR-001/VR-002/VR-004 — địa chỉ Tây Ninh/Xã Hiệp Hòa/Khu vực 3 đã MCP-verified CÓ chính sách
 * cho Internet, khác Camera là no-policy tại cùng địa chỉ).
 */
export interface AddressData {
  province: string;
  ward: string;
  street: string;
  house: string;
}

export interface OldAddressConvertData {
  provinceSearch: string;
  provinceOption: string;
  districtSearch: string;
  districtOption: string;
  wardSearch: string;
  wardOption: string;
  streetSearch: string;
  streetOption: string;
}

export interface OnlinePaymentCardData {
  number: string;
  name: string;
  otp: string;
}

/** CO v1.3 — dữ liệu mẫu cho nhóm trường "Chung cư" (SC-CO-004..011). */
export interface ApartmentData {
  /** Từ khoá tìm dropdown "Tên chung cư" (contain-search) — TC-CO-011. */
  searchQuery: string;
  /** Tên chung cư hợp lệ để chọn — TC-CO-004..006/011. */
  option: string;
  toaNha: string;
  soTang: string;
  soPhong: string;
}

export interface InetTestData {
  fullName: string;
  phone: string;
  address: AddressData;
  note: string;
  /** Nhãn radio chu kỳ "trả sau" (chỉ tính phí lắp đặt) — TC-INET-008. */
  payAfterPlanLabel: string;
  /** Nhãn radio chu kỳ "trả trước" (phí dịch vụ + lắp đặt) — TC-INET-009. */
  payBeforePlanLabel: string;
  paymentMethodCod: string;
  paymentMethodOnlineDefault: string;
  /** TC-INET-003 — popup "Địa chỉ hành chính cũ" (convert 3→2 cấp), tái dùng bộ data COMMON-024. */
  oldAddress: OldAddressConvertData;
  /** TC-INET-014 — FoxPay sandbox. Thiếu "Ngày hiệu lực thẻ" (MM/YY) trong TC test data gốc
   *  → luồng online-success hiện KHÔNG hoàn tất được (BLOCKED, giống SC-COMMON-022). */
  onlinePaymentCard: OnlinePaymentCardData;
  apartment: ApartmentData;
}

export const INET_DATA: InetTestData = {
  fullName: 'Nguyen Van A',
  phone: '0964633310',
  address: {
    province: 'Tây Ninh',
    ward: 'Xã Hiệp Hòa',
    street: 'Khu vực 3',
    house: '12A/3 Le Loi',
  },
  note: 'Gọi cho tôi trước 30 phút',
  payAfterPlanLabel: 'Gói Giga - 1 tháng',
  payBeforePlanLabel: 'Gói Giga - 6 tháng',
  paymentMethodCod: 'Thanh toán khi triển khai',
  paymentMethodOnlineDefault: 'Thẻ ATM',
  oldAddress: {
    provinceSearch: 'Long An',
    provinceOption: 'Tây Ninh - Long An',
    districtSearch: 'Đức Hòa',
    districtOption: 'Huyện Đức Hòa',
    wardSearch: 'Hiệp',
    wardOption: 'Thị trấn Hiệp Hòa',
    streetSearch: 'Khu vực',
    streetOption: 'Khu vực 3',
  },
  onlinePaymentCard: {
    number: '9704000000000018',
    name: 'NGUYEN VAN A',
    otp: 'otp', // TODO(user): OTP thật + Ngày hiệu lực thẻ (MM/YY) — hiện thiếu, chặn TC-INET-014.
  },
  apartment: {
    // TODO(user): danh sách chung cư phụ thuộc địa chỉ (VR-004) — sample dưới đây lấy từ TC-CO-011
    // test data gốc, CHƯA xác nhận tồn tại đúng tại địa chỉ Tây Ninh/Xã Hiệp Hòa ở trên. Cập nhật
    // lại nếu dropdown "Tên chung cư" tại địa chỉ này trả về danh sách khác khi chạy thật.
    searchQuery: '', // rỗng = liệt kê toàn bộ danh sách (không lọc) — "BCC" không có dữ liệu tại Tây Ninh (live run 2026-07-16)
    option: 'BCC 35 Hồ Học Lãm',
    toaNha: 'Tòa A',
    soTang: '12',
    soPhong: '1203',
  },
};
