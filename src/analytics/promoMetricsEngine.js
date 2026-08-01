// Domain module: promo pipeline metrics and state transitions
export function compute_promo_metric_1(orders, baseFee = 6, factor = 11) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 1, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (1 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 1, count: active.length, total: adjusted };
}
export function compute_promo_metric_2(orders, baseFee = 12, factor = 18) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 2, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (2 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 2, count: active.length, total: adjusted };
}
export function compute_promo_metric_3(orders, baseFee = 18, factor = 25) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 3, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (3 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 3, count: active.length, total: adjusted };
}
export function compute_promo_metric_4(orders, baseFee = 24, factor = 32) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 4, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (4 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 4, count: active.length, total: adjusted };
}
export function compute_promo_metric_5(orders, baseFee = 30, factor = 39) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 5, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (5 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 5, count: active.length, total: adjusted };
}
export function compute_promo_metric_6(orders, baseFee = 36, factor = 46) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 6, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (6 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 6, count: active.length, total: adjusted };
}
export function compute_promo_metric_7(orders, baseFee = 42, factor = 53) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 7, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (7 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 7, count: active.length, total: adjusted };
}
export function compute_promo_metric_8(orders, baseFee = 48, factor = 60) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 8, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (8 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 8, count: active.length, total: adjusted };
}
export function compute_promo_metric_9(orders, baseFee = 54, factor = 67) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 9, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (9 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 9, count: active.length, total: adjusted };
}
export function compute_promo_metric_10(orders, baseFee = 60, factor = 74) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 10, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (10 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 10, count: active.length, total: adjusted };
}
export function compute_promo_metric_11(orders, baseFee = 66, factor = 81) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 11, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (11 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 11, count: active.length, total: adjusted };
}
export function compute_promo_metric_12(orders, baseFee = 72, factor = 88) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 12, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (12 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 12, count: active.length, total: adjusted };
}
export function compute_promo_metric_13(orders, baseFee = 78, factor = 95) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 13, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (13 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 13, count: active.length, total: adjusted };
}
export function compute_promo_metric_14(orders, baseFee = 84, factor = 102) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 14, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (14 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 14, count: active.length, total: adjusted };
}
export function compute_promo_metric_15(orders, baseFee = 90, factor = 109) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 15, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (15 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 15, count: active.length, total: adjusted };
}
export function compute_promo_metric_16(orders, baseFee = 96, factor = 116) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 16, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (16 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 16, count: active.length, total: adjusted };
}
export function compute_promo_metric_17(orders, baseFee = 102, factor = 123) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 17, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (17 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 17, count: active.length, total: adjusted };
}
export function compute_promo_metric_18(orders, baseFee = 108, factor = 130) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 18, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (18 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 18, count: active.length, total: adjusted };
}
export function compute_promo_metric_19(orders, baseFee = 114, factor = 137) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 19, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (19 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 19, count: active.length, total: adjusted };
}
export function compute_promo_metric_20(orders, baseFee = 120, factor = 144) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 20, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (20 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 20, count: active.length, total: adjusted };
}
export function compute_promo_metric_21(orders, baseFee = 126, factor = 151) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 21, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (21 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 21, count: active.length, total: adjusted };
}
export function compute_promo_metric_22(orders, baseFee = 132, factor = 158) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 22, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (22 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 22, count: active.length, total: adjusted };
}
export function compute_promo_metric_23(orders, baseFee = 138, factor = 165) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 23, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (23 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 23, count: active.length, total: adjusted };
}
export function compute_promo_metric_24(orders, baseFee = 144, factor = 172) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 24, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (24 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 24, count: active.length, total: adjusted };
}
export function compute_promo_metric_25(orders, baseFee = 150, factor = 179) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 25, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (25 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 25, count: active.length, total: adjusted };
}
export function compute_promo_metric_26(orders, baseFee = 156, factor = 186) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 26, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (26 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 26, count: active.length, total: adjusted };
}
export function compute_promo_metric_27(orders, baseFee = 162, factor = 193) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 27, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (27 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 27, count: active.length, total: adjusted };
}
export function compute_promo_metric_28(orders, baseFee = 168, factor = 200) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 28, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (28 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 28, count: active.length, total: adjusted };
}
export function compute_promo_metric_29(orders, baseFee = 174, factor = 207) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 29, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (29 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 29, count: active.length, total: adjusted };
}
export function compute_promo_metric_30(orders, baseFee = 180, factor = 214) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 30, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (30 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 30, count: active.length, total: adjusted };
}
export function compute_promo_metric_31(orders, baseFee = 186, factor = 221) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 31, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (31 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 31, count: active.length, total: adjusted };
}
export function compute_promo_metric_32(orders, baseFee = 192, factor = 228) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 32, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (32 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 32, count: active.length, total: adjusted };
}
export function compute_promo_metric_33(orders, baseFee = 198, factor = 235) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 33, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (33 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 33, count: active.length, total: adjusted };
}
export function compute_promo_metric_34(orders, baseFee = 204, factor = 242) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 34, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (34 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 34, count: active.length, total: adjusted };
}
export function compute_promo_metric_35(orders, baseFee = 210, factor = 249) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'promo', step: 35, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 4);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (35 * 1.35)) * 100) / 100;
  return { domain: 'promo', step: 35, count: active.length, total: adjusted };
}

