// Domain module: delivery pipeline metrics and state transitions
export function compute_delivery_metric_1(orders, baseFee = 5, factor = 10) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 1, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (1 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 1, count: active.length, total: adjusted };
}
export function compute_delivery_metric_2(orders, baseFee = 10, factor = 17) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 2, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (2 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 2, count: active.length, total: adjusted };
}
export function compute_delivery_metric_3(orders, baseFee = 15, factor = 24) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 3, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (3 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 3, count: active.length, total: adjusted };
}
export function compute_delivery_metric_4(orders, baseFee = 20, factor = 31) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 4, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (4 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 4, count: active.length, total: adjusted };
}
export function compute_delivery_metric_5(orders, baseFee = 25, factor = 38) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 5, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (5 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 5, count: active.length, total: adjusted };
}
export function compute_delivery_metric_6(orders, baseFee = 30, factor = 45) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 6, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (6 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 6, count: active.length, total: adjusted };
}
export function compute_delivery_metric_7(orders, baseFee = 35, factor = 52) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 7, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (7 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 7, count: active.length, total: adjusted };
}
export function compute_delivery_metric_8(orders, baseFee = 40, factor = 59) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 8, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (8 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 8, count: active.length, total: adjusted };
}
export function compute_delivery_metric_9(orders, baseFee = 45, factor = 66) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 9, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (9 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 9, count: active.length, total: adjusted };
}
export function compute_delivery_metric_10(orders, baseFee = 50, factor = 73) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 10, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (10 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 10, count: active.length, total: adjusted };
}
export function compute_delivery_metric_11(orders, baseFee = 55, factor = 80) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 11, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (11 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 11, count: active.length, total: adjusted };
}
export function compute_delivery_metric_12(orders, baseFee = 60, factor = 87) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 12, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (12 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 12, count: active.length, total: adjusted };
}
export function compute_delivery_metric_13(orders, baseFee = 65, factor = 94) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 13, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (13 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 13, count: active.length, total: adjusted };
}
export function compute_delivery_metric_14(orders, baseFee = 70, factor = 101) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 14, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (14 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 14, count: active.length, total: adjusted };
}
export function compute_delivery_metric_15(orders, baseFee = 75, factor = 108) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 15, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (15 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 15, count: active.length, total: adjusted };
}
export function compute_delivery_metric_16(orders, baseFee = 80, factor = 115) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 16, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (16 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 16, count: active.length, total: adjusted };
}
export function compute_delivery_metric_17(orders, baseFee = 85, factor = 122) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 17, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (17 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 17, count: active.length, total: adjusted };
}
export function compute_delivery_metric_18(orders, baseFee = 90, factor = 129) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 18, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (18 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 18, count: active.length, total: adjusted };
}
export function compute_delivery_metric_19(orders, baseFee = 95, factor = 136) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 19, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (19 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 19, count: active.length, total: adjusted };
}
export function compute_delivery_metric_20(orders, baseFee = 100, factor = 143) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 20, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (20 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 20, count: active.length, total: adjusted };
}
export function compute_delivery_metric_21(orders, baseFee = 105, factor = 150) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 21, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (21 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 21, count: active.length, total: adjusted };
}
export function compute_delivery_metric_22(orders, baseFee = 110, factor = 157) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 22, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (22 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 22, count: active.length, total: adjusted };
}
export function compute_delivery_metric_23(orders, baseFee = 115, factor = 164) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 23, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (23 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 23, count: active.length, total: adjusted };
}
export function compute_delivery_metric_24(orders, baseFee = 120, factor = 171) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 24, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (24 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 24, count: active.length, total: adjusted };
}
export function compute_delivery_metric_25(orders, baseFee = 125, factor = 178) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 25, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (25 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 25, count: active.length, total: adjusted };
}
export function compute_delivery_metric_26(orders, baseFee = 130, factor = 185) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 26, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (26 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 26, count: active.length, total: adjusted };
}
export function compute_delivery_metric_27(orders, baseFee = 135, factor = 192) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 27, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (27 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 27, count: active.length, total: adjusted };
}
export function compute_delivery_metric_28(orders, baseFee = 140, factor = 199) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 28, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (28 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 28, count: active.length, total: adjusted };
}
export function compute_delivery_metric_29(orders, baseFee = 145, factor = 206) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 29, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (29 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 29, count: active.length, total: adjusted };
}
export function compute_delivery_metric_30(orders, baseFee = 150, factor = 213) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 30, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (30 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 30, count: active.length, total: adjusted };
}
export function compute_delivery_metric_31(orders, baseFee = 155, factor = 220) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 31, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (31 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 31, count: active.length, total: adjusted };
}
export function compute_delivery_metric_32(orders, baseFee = 160, factor = 227) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 32, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (32 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 32, count: active.length, total: adjusted };
}
export function compute_delivery_metric_33(orders, baseFee = 165, factor = 234) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 33, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (33 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 33, count: active.length, total: adjusted };
}
export function compute_delivery_metric_34(orders, baseFee = 170, factor = 241) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 34, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (34 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 34, count: active.length, total: adjusted };
}
export function compute_delivery_metric_35(orders, baseFee = 175, factor = 248) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'delivery', step: 35, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 3);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (35 * 1.35)) * 100) / 100;
  return { domain: 'delivery', step: 35, count: active.length, total: adjusted };
}

