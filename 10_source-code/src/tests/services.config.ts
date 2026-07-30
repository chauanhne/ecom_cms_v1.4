import { Page } from '@playwright/test';
import { ProductDetailPage } from '@pages/ProductDetailPage';
import { CheckoutPage } from '@pages/CheckoutPage';
import { InetCheckoutPage } from '@pages/InetCheckoutPage';

/**
 * SERVICE REGISTRY — "Applicability Matrix as code".
 *
 * Đây là bản sao code của sheet APPLICABILITY trong TC-MASTER (03_test-cases). Thay vì hardcode
 * ma trận 27×N, ta khai báo CAPABILITY của từng dịch vụ (field nào có, PTTT nào có, flow gì) rồi
 * `applicability()` TỰ SUY RA ✓ / ⚠ / ✗ cho từng rule COMMON.
 *
 * ➕ THÊM DỊCH VỤ MỚI (cho 10+ dịch vụ sau): chỉ cần thêm 1 ServiceDescriptor vào SERVICES —
 *    set đúng `fields` + `payment` + `flow` + `productPath`. KHÔNG phải sửa COMMON test.
 *
 * Đồng bộ với matrix: chạy `applicability(svc, rule)` phải khớp ô tương ứng trong sheet APPLICABILITY.
 */

export type FlowType = 'single' | 'multi-step';

/** Khả năng UI của 1 dịch vụ — quyết định rule COMMON nào áp dụng. */
export interface ServiceCapability {
  fullName: boolean;      // Block Thông tin cá nhân có trường Họ tên
  phone: boolean;         // ... có trường Số điện thoại
  address: boolean;       // có Block Địa chỉ lắp đặt (Tỉnh/Phường/Đường/Số nhà)
  note: boolean;          // có trường Ghi chú
  convertPopup: boolean;  // có popup "Địa chỉ hành chính cũ"
}

export interface ServicePayment {
  cod: boolean;           // có PTTT "Thanh toán khi triển khai" (COD)
  online: boolean;        // có PTTT online (ATM/MoMo/VietQR/...)
}

export interface ServiceDescriptor {
  key: string;            // 'CAM'
  name: string;           // 'Camera'
  tag: string;            // '@cam'  → dùng với: npx playwright test --grep @cam
  productPath: string;    // ProductDetailPage.PATH.*
  flow: FlowType;         // 'single' = checkout 1 trang; 'multi-step' = 3 bước (INET)
  fields: ServiceCapability;
  payment: ServicePayment;
  /**
   * Test data SC-COMMON-015: 1 địa chỉ KHÔNG có chính sách cho dịch vụ này.
   * ⚠ ĐẶC THÙ THEO SẢN PHẨM — cùng địa chỉ có thể no-policy với SP này nhưng CÓ policy với SP khác
   * (MCP-verified 2026-06-20: Tây Ninh/Xã Hiệp Hòa = no-policy cho Camera, NHƯNG có policy cho AP).
   * Undefined = chưa xác định → TC-COMMON-015 skip cho dịch vụ đó (test-data gap).
   */
  noPolicyAddress?: { province: string; ward: string; street: string; house: string };
  /**
   * Mở checkout của dịch vụ và trả về CheckoutPage sẵn sàng (chỉ single-page).
   * multi-step (INET) cần InetCheckoutPage riêng → ném lỗi cho tới khi implement.
   */
  openCheckout(page: Page): Promise<CheckoutPage>;
}

/** Helper tạo openCheckout cho dịch vụ single-page (product → Mua ngay → CheckoutPage). */
function singlePageEntry(productPath: string) {
  return async (page: Page): Promise<CheckoutPage> => {
    const product = new ProductDetailPage(page);
    await product.open(productPath);
    await product.clickBuyNow();
    const checkout = new CheckoutPage(page);
    await checkout.waitUntilReady(); // chờ form load (xem note UF bên dưới)
    return checkout;
  };
}

/** Helper tạo openCheckout cho dịch vụ multi-step (INET: product → Đăng ký ngay → B1 InetCheckoutPage). */
function multiStepEntry(productPath: string) {
  return async (page: Page): Promise<CheckoutPage> => {
    const product = new ProductDetailPage(page);
    await product.open(productPath);
    await product.clickRegisterNow();
    const checkout = new InetCheckoutPage(page);
    await checkout.waitUntilReady(); // chờ B1 "Thông tin đăng ký" load (Họ tên field)
    return checkout;
  };
}

// ──────────────────────────────────────────────────────────────────────────
// SERVICES — khớp matrix APPLICABILITY v1.0 (UF/INET/AP/CAM). Nguồn: analyze v1.0 (MCP-verified).
// ──────────────────────────────────────────────────────────────────────────

export const CAMERA: ServiceDescriptor = {
  key: 'CAM', name: 'Camera', tag: '@cam',
  productPath: ProductDetailPage.PATH.camera, flow: 'single',
  fields: { fullName: true, phone: true, address: true, note: true, convertPopup: true },
  payment: { cod: true, online: true },
  noPolicyAddress: { province: 'Tây Ninh', ward: 'Xã Hiệp Hòa', street: 'Khu vực 3', house: '12A/3 Le Loi' }, // MCP-verified no-policy cho Camera
  openCheckout: singlePageEntry(ProductDetailPage.PATH.camera),
};

export const ACCESS_POINT: ServiceDescriptor = {
  key: 'AP', name: 'Access Point', tag: '@ap',
  productPath: ProductDetailPage.PATH.accessPoint, flow: 'single',
  fields: { fullName: true, phone: true, address: true, note: true, convertPopup: true },
  payment: { cod: true, online: true },
  openCheckout: singlePageEntry(ProductDetailPage.PATH.accessPoint),
};

export const ULTRA_FAST: ServiceDescriptor = {
  key: 'UF', name: 'UltraFast', tag: '@uf',
  // MCP-verified 2026-06-20: chỉ Số điện thoại (no Họ tên), KHÔNG address/Ghi chú/convert, PTTT online-only.
  productPath: ProductDetailPage.PATH.ultraFast, flow: 'single',
  fields: { fullName: false, phone: true, address: false, note: false, convertPopup: false },
  payment: { cod: false, online: true },
  // ⚠ UF checkout không có Họ tên → readiness phải dựa trên field SĐT (CheckoutPage.waitUntilReady
  //   hiện chờ Họ tên). Khi implement UF: thêm waitUntilReadyByPhone() hoặc UF entry riêng.
  openCheckout: singlePageEntry(ProductDetailPage.PATH.ultraFast),
};

export const INTERNET: ServiceDescriptor = {
  key: 'INET', name: 'Internet', tag: '@inet',
  productPath: ProductDetailPage.PATH.internet, flow: 'multi-step',
  fields: { fullName: true, phone: true, address: true, note: true, convertPopup: true },
  payment: { cod: true, online: true },
  // MCP-verified VR-004: Tây Ninh/Xã Hiệp Hòa CÓ chính sách cho Internet (khác Camera no-policy
  // tại cùng địa chỉ) → Internet KHÔNG có no-policy sample xác nhận, để undefined (test-data gap).
  openCheckout: multiStepEntry(ProductDetailPage.PATH.internet),
};

export const SERVICES: ServiceDescriptor[] = [CAMERA, ACCESS_POINT, ULTRA_FAST, INTERNET];

// ──────────────────────────────────────────────────────────────────────────
// COMMON RULES — map mỗi SC-COMMON → capability cần có. `alwaysVariant` = luôn ⚠ (mỗi dịch vụ
// có màn hoàn tất/thông điệp riêng ở B3 → giữ TC override per service, vd INET-013/AP-007/CAM-007).
// ──────────────────────────────────────────────────────────────────────────

type Cap = keyof ServiceCapability | 'anyTextField' | 'cod' | 'online';

export interface CommonRule { sc: string; label: string; cap: Cap; alwaysVariant?: boolean; }

export const COMMON_RULES: CommonRule[] = [
  { sc: 'SC-COMMON-001', label: 'Họ tên hợp lệ', cap: 'fullName' },
  { sc: 'SC-COMMON-002', label: 'Họ tên bỏ trống', cap: 'fullName' },
  { sc: 'SC-COMMON-003', label: 'Họ tên sai định dạng', cap: 'fullName' },
  { sc: 'SC-COMMON-004', label: 'Họ tên biên 100', cap: 'fullName' },
  { sc: 'SC-COMMON-005', label: 'Icon clear', cap: 'anyTextField' },
  { sc: 'SC-COMMON-006', label: 'SĐT hợp lệ', cap: 'phone' },
  { sc: 'SC-COMMON-007', label: 'SĐT bỏ trống', cap: 'phone' },
  { sc: 'SC-COMMON-008', label: 'SĐT sai định dạng', cap: 'phone' },
  { sc: 'SC-COMMON-009', label: 'SĐT biên 9/11', cap: 'phone' },
  { sc: 'SC-COMMON-010', label: 'Tỉnh/TP bỏ trống', cap: 'address' },
  { sc: 'SC-COMMON-011', label: 'Tỉnh/TP search', cap: 'address' },
  { sc: 'SC-COMMON-012', label: 'Phường/Xã bỏ trống', cap: 'address' },
  { sc: 'SC-COMMON-013', label: 'API giá không đổi', cap: 'address' },
  { sc: 'SC-COMMON-014', label: 'API giá thay đổi', cap: 'address' },
  { sc: 'SC-COMMON-015', label: 'Địa chỉ không chính sách', cap: 'address' },
  { sc: 'SC-COMMON-016', label: 'Tên đường bỏ trống', cap: 'address' },
  { sc: 'SC-COMMON-017', label: 'Tên đường search', cap: 'address' },
  { sc: 'SC-COMMON-018', label: 'Số nhà bỏ trống', cap: 'address' },
  { sc: 'SC-COMMON-019', label: 'Số nhà biên 50', cap: 'address' },
  { sc: 'SC-COMMON-020', label: 'Ghi chú optional', cap: 'note' },
  { sc: 'SC-COMMON-021', label: 'PTTT COD', cap: 'cod', alwaysVariant: true },
  { sc: 'SC-COMMON-022', label: 'PTTT Online success', cap: 'online', alwaysVariant: true },
  { sc: 'SC-COMMON-023', label: 'PTTT Online cancel', cap: 'online', alwaysVariant: true },
  { sc: 'SC-COMMON-024', label: 'Convert thành công', cap: 'convertPopup' },
  { sc: 'SC-COMMON-025', label: 'Convert thất bại', cap: 'convertPopup' },
  { sc: 'SC-COMMON-026', label: 'Convert xác nhận', cap: 'convertPopup' },
  { sc: 'SC-COMMON-027', label: 'Convert đóng X', cap: 'convertPopup' },
];

function hasCapability(svc: ServiceDescriptor, cap: Cap): boolean {
  switch (cap) {
    case 'anyTextField': return svc.fields.phone || svc.fields.fullName;
    case 'cod': return svc.payment.cod;
    case 'online': return svc.payment.online;
    default: return svc.fields[cap];
  }
}

/**
 * Suy ra applicability của 1 rule COMMON cho 1 dịch vụ — TÁI TẠO chính xác ô trong sheet APPLICABILITY.
 *  '✗' = dịch vụ không có element → KHÔNG test.
 *  '⚠' = áp dụng nhưng biến thể (flow multi-step HOẶC rule alwaysVariant) → giữ TC override per service.
 *  '✓' = áp dụng nguyên → chạy thẳng test COMMON cho dịch vụ này.
 */
export function applicability(svc: ServiceDescriptor, rule: CommonRule): '✓' | '⚠' | '✗' {
  if (!hasCapability(svc, rule.cap)) return '✗';
  if (rule.alwaysVariant || svc.flow === 'multi-step') return '⚠';
  return '✓';
}

/** Các rule COMMON chạy được THẲNG (✓) cho dịch vụ — dùng để parameter-hóa COMMON suite. */
export function directCommonRules(svc: ServiceDescriptor): CommonRule[] {
  return COMMON_RULES.filter((r) => applicability(svc, r) === '✓');
}
