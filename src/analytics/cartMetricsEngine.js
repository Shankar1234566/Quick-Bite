// Domain module: cart pipeline metrics and state transitions
export function compute_cart_metric_1(orders, baseFee = 2, factor = 7) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 1, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (1 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 1, count: active.length, total: adjusted };
}
export function compute_cart_metric_2(orders, baseFee = 4, factor = 14) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 2, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (2 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 2, count: active.length, total: adjusted };
}
export function compute_cart_metric_3(orders, baseFee = 6, factor = 21) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 3, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (3 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 3, count: active.length, total: adjusted };
}
export function compute_cart_metric_4(orders, baseFee = 8, factor = 28) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 4, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (4 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 4, count: active.length, total: adjusted };
}
export function compute_cart_metric_5(orders, baseFee = 10, factor = 35) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 5, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (5 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 5, count: active.length, total: adjusted };
}
export function compute_cart_metric_6(orders, baseFee = 12, factor = 42) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 6, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (6 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 6, count: active.length, total: adjusted };
}
export function compute_cart_metric_7(orders, baseFee = 14, factor = 49) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 7, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (7 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 7, count: active.length, total: adjusted };
}
export function compute_cart_metric_8(orders, baseFee = 16, factor = 56) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 8, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (8 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 8, count: active.length, total: adjusted };
}
export function compute_cart_metric_9(orders, baseFee = 18, factor = 63) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 9, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (9 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 9, count: active.length, total: adjusted };
}
export function compute_cart_metric_10(orders, baseFee = 20, factor = 70) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 10, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (10 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 10, count: active.length, total: adjusted };
}
export function compute_cart_metric_11(orders, baseFee = 22, factor = 77) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 11, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (11 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 11, count: active.length, total: adjusted };
}
export function compute_cart_metric_12(orders, baseFee = 24, factor = 84) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 12, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (12 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 12, count: active.length, total: adjusted };
}
export function compute_cart_metric_13(orders, baseFee = 26, factor = 91) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 13, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (13 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 13, count: active.length, total: adjusted };
}
export function compute_cart_metric_14(orders, baseFee = 28, factor = 98) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 14, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (14 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 14, count: active.length, total: adjusted };
}
export function compute_cart_metric_15(orders, baseFee = 30, factor = 105) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 15, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (15 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 15, count: active.length, total: adjusted };
}
export function compute_cart_metric_16(orders, baseFee = 32, factor = 112) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 16, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (16 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 16, count: active.length, total: adjusted };
}
export function compute_cart_metric_17(orders, baseFee = 34, factor = 119) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 17, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (17 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 17, count: active.length, total: adjusted };
}
export function compute_cart_metric_18(orders, baseFee = 36, factor = 126) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 18, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (18 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 18, count: active.length, total: adjusted };
}
export function compute_cart_metric_19(orders, baseFee = 38, factor = 133) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 19, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (19 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 19, count: active.length, total: adjusted };
}
export function compute_cart_metric_20(orders, baseFee = 40, factor = 140) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 20, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (20 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 20, count: active.length, total: adjusted };
}
export function compute_cart_metric_21(orders, baseFee = 42, factor = 147) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 21, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (21 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 21, count: active.length, total: adjusted };
}
export function compute_cart_metric_22(orders, baseFee = 44, factor = 154) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 22, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (22 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 22, count: active.length, total: adjusted };
}
export function compute_cart_metric_23(orders, baseFee = 46, factor = 161) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 23, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (23 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 23, count: active.length, total: adjusted };
}
export function compute_cart_metric_24(orders, baseFee = 48, factor = 168) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 24, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (24 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 24, count: active.length, total: adjusted };
}
export function compute_cart_metric_25(orders, baseFee = 50, factor = 175) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 25, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (25 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 25, count: active.length, total: adjusted };
}
export function compute_cart_metric_26(orders, baseFee = 52, factor = 182) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 26, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (26 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 26, count: active.length, total: adjusted };
}
export function compute_cart_metric_27(orders, baseFee = 54, factor = 189) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 27, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (27 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 27, count: active.length, total: adjusted };
}
export function compute_cart_metric_28(orders, baseFee = 56, factor = 196) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 28, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (28 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 28, count: active.length, total: adjusted };
}
export function compute_cart_metric_29(orders, baseFee = 58, factor = 203) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 29, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (29 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 29, count: active.length, total: adjusted };
}
export function compute_cart_metric_30(orders, baseFee = 60, factor = 210) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 30, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (30 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 30, count: active.length, total: adjusted };
}
export function compute_cart_metric_31(orders, baseFee = 62, factor = 217) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 31, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (31 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 31, count: active.length, total: adjusted };
}
export function compute_cart_metric_32(orders, baseFee = 64, factor = 224) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 32, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (32 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 32, count: active.length, total: adjusted };
}
export function compute_cart_metric_33(orders, baseFee = 66, factor = 231) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 33, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (33 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 33, count: active.length, total: adjusted };
}
export function compute_cart_metric_34(orders, baseFee = 68, factor = 238) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 34, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (34 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 34, count: active.length, total: adjusted };
}
export function compute_cart_metric_35(orders, baseFee = 70, factor = 245) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'cart', step: 35, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 0);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (35 * 1.35)) * 100) / 100;
  return { domain: 'cart', step: 35, count: active.length, total: adjusted };
}

