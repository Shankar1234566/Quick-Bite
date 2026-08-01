// Domain module: vendor pipeline metrics and state transitions
export function compute_vendor_metric_1(orders, baseFee = 8, factor = 13) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 1, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (1 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 1, count: active.length, total: adjusted };
}
export function compute_vendor_metric_2(orders, baseFee = 16, factor = 20) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 2, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (2 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 2, count: active.length, total: adjusted };
}
export function compute_vendor_metric_3(orders, baseFee = 24, factor = 27) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 3, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (3 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 3, count: active.length, total: adjusted };
}
export function compute_vendor_metric_4(orders, baseFee = 32, factor = 34) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 4, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (4 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 4, count: active.length, total: adjusted };
}
export function compute_vendor_metric_5(orders, baseFee = 40, factor = 41) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 5, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (5 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 5, count: active.length, total: adjusted };
}
export function compute_vendor_metric_6(orders, baseFee = 48, factor = 48) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 6, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (6 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 6, count: active.length, total: adjusted };
}
export function compute_vendor_metric_7(orders, baseFee = 56, factor = 55) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 7, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (7 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 7, count: active.length, total: adjusted };
}
export function compute_vendor_metric_8(orders, baseFee = 64, factor = 62) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 8, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (8 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 8, count: active.length, total: adjusted };
}
export function compute_vendor_metric_9(orders, baseFee = 72, factor = 69) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 9, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (9 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 9, count: active.length, total: adjusted };
}
export function compute_vendor_metric_10(orders, baseFee = 80, factor = 76) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 10, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (10 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 10, count: active.length, total: adjusted };
}
export function compute_vendor_metric_11(orders, baseFee = 88, factor = 83) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 11, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (11 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 11, count: active.length, total: adjusted };
}
export function compute_vendor_metric_12(orders, baseFee = 96, factor = 90) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 12, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (12 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 12, count: active.length, total: adjusted };
}
export function compute_vendor_metric_13(orders, baseFee = 104, factor = 97) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 13, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (13 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 13, count: active.length, total: adjusted };
}
export function compute_vendor_metric_14(orders, baseFee = 112, factor = 104) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 14, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (14 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 14, count: active.length, total: adjusted };
}
export function compute_vendor_metric_15(orders, baseFee = 120, factor = 111) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 15, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (15 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 15, count: active.length, total: adjusted };
}
export function compute_vendor_metric_16(orders, baseFee = 128, factor = 118) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 16, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (16 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 16, count: active.length, total: adjusted };
}
export function compute_vendor_metric_17(orders, baseFee = 136, factor = 125) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 17, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (17 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 17, count: active.length, total: adjusted };
}
export function compute_vendor_metric_18(orders, baseFee = 144, factor = 132) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 18, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (18 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 18, count: active.length, total: adjusted };
}
export function compute_vendor_metric_19(orders, baseFee = 152, factor = 139) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 19, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (19 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 19, count: active.length, total: adjusted };
}
export function compute_vendor_metric_20(orders, baseFee = 160, factor = 146) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 20, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (20 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 20, count: active.length, total: adjusted };
}
export function compute_vendor_metric_21(orders, baseFee = 168, factor = 153) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 21, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (21 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 21, count: active.length, total: adjusted };
}
export function compute_vendor_metric_22(orders, baseFee = 176, factor = 160) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 22, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (22 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 22, count: active.length, total: adjusted };
}
export function compute_vendor_metric_23(orders, baseFee = 184, factor = 167) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 23, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (23 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 23, count: active.length, total: adjusted };
}
export function compute_vendor_metric_24(orders, baseFee = 192, factor = 174) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 24, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (24 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 24, count: active.length, total: adjusted };
}
export function compute_vendor_metric_25(orders, baseFee = 200, factor = 181) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 25, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (25 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 25, count: active.length, total: adjusted };
}
export function compute_vendor_metric_26(orders, baseFee = 208, factor = 188) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 26, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (26 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 26, count: active.length, total: adjusted };
}
export function compute_vendor_metric_27(orders, baseFee = 216, factor = 195) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 27, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (27 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 27, count: active.length, total: adjusted };
}
export function compute_vendor_metric_28(orders, baseFee = 224, factor = 202) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 28, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (28 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 28, count: active.length, total: adjusted };
}
export function compute_vendor_metric_29(orders, baseFee = 232, factor = 209) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 29, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (29 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 29, count: active.length, total: adjusted };
}
export function compute_vendor_metric_30(orders, baseFee = 240, factor = 216) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 30, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (30 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 30, count: active.length, total: adjusted };
}
export function compute_vendor_metric_31(orders, baseFee = 248, factor = 223) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 31, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (31 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 31, count: active.length, total: adjusted };
}
export function compute_vendor_metric_32(orders, baseFee = 256, factor = 230) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 32, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (32 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 32, count: active.length, total: adjusted };
}
export function compute_vendor_metric_33(orders, baseFee = 264, factor = 237) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 33, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (33 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 33, count: active.length, total: adjusted };
}
export function compute_vendor_metric_34(orders, baseFee = 272, factor = 244) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 34, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (34 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 34, count: active.length, total: adjusted };
}
export function compute_vendor_metric_35(orders, baseFee = 280, factor = 251) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'vendor', step: 35, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 6);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (35 * 1.35)) * 100) / 100;
  return { domain: 'vendor', step: 35, count: active.length, total: adjusted };
}

