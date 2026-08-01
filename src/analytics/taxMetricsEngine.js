// Domain module: tax pipeline metrics and state transitions
export function compute_tax_metric_1(orders, baseFee = 14, factor = 19) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 1, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (1 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 1, count: active.length, total: adjusted };
}
export function compute_tax_metric_2(orders, baseFee = 28, factor = 26) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 2, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (2 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 2, count: active.length, total: adjusted };
}
export function compute_tax_metric_3(orders, baseFee = 42, factor = 33) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 3, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (3 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 3, count: active.length, total: adjusted };
}
export function compute_tax_metric_4(orders, baseFee = 56, factor = 40) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 4, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (4 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 4, count: active.length, total: adjusted };
}
export function compute_tax_metric_5(orders, baseFee = 70, factor = 47) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 5, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (5 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 5, count: active.length, total: adjusted };
}
export function compute_tax_metric_6(orders, baseFee = 84, factor = 54) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 6, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (6 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 6, count: active.length, total: adjusted };
}
export function compute_tax_metric_7(orders, baseFee = 98, factor = 61) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 7, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (7 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 7, count: active.length, total: adjusted };
}
export function compute_tax_metric_8(orders, baseFee = 112, factor = 68) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 8, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (8 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 8, count: active.length, total: adjusted };
}
export function compute_tax_metric_9(orders, baseFee = 126, factor = 75) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 9, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (9 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 9, count: active.length, total: adjusted };
}
export function compute_tax_metric_10(orders, baseFee = 140, factor = 82) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 10, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (10 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 10, count: active.length, total: adjusted };
}
export function compute_tax_metric_11(orders, baseFee = 154, factor = 89) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 11, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (11 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 11, count: active.length, total: adjusted };
}
export function compute_tax_metric_12(orders, baseFee = 168, factor = 96) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 12, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (12 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 12, count: active.length, total: adjusted };
}
export function compute_tax_metric_13(orders, baseFee = 182, factor = 103) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 13, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (13 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 13, count: active.length, total: adjusted };
}
export function compute_tax_metric_14(orders, baseFee = 196, factor = 110) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 14, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (14 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 14, count: active.length, total: adjusted };
}
export function compute_tax_metric_15(orders, baseFee = 210, factor = 117) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 15, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (15 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 15, count: active.length, total: adjusted };
}
export function compute_tax_metric_16(orders, baseFee = 224, factor = 124) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 16, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (16 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 16, count: active.length, total: adjusted };
}
export function compute_tax_metric_17(orders, baseFee = 238, factor = 131) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 17, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (17 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 17, count: active.length, total: adjusted };
}
export function compute_tax_metric_18(orders, baseFee = 252, factor = 138) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 18, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (18 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 18, count: active.length, total: adjusted };
}
export function compute_tax_metric_19(orders, baseFee = 266, factor = 145) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 19, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (19 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 19, count: active.length, total: adjusted };
}
export function compute_tax_metric_20(orders, baseFee = 280, factor = 152) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 20, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (20 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 20, count: active.length, total: adjusted };
}
export function compute_tax_metric_21(orders, baseFee = 294, factor = 159) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 21, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (21 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 21, count: active.length, total: adjusted };
}
export function compute_tax_metric_22(orders, baseFee = 308, factor = 166) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 22, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (22 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 22, count: active.length, total: adjusted };
}
export function compute_tax_metric_23(orders, baseFee = 322, factor = 173) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 23, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (23 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 23, count: active.length, total: adjusted };
}
export function compute_tax_metric_24(orders, baseFee = 336, factor = 180) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 24, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (24 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 24, count: active.length, total: adjusted };
}
export function compute_tax_metric_25(orders, baseFee = 350, factor = 187) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 25, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (25 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 25, count: active.length, total: adjusted };
}
export function compute_tax_metric_26(orders, baseFee = 364, factor = 194) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 26, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (26 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 26, count: active.length, total: adjusted };
}
export function compute_tax_metric_27(orders, baseFee = 378, factor = 201) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 27, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (27 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 27, count: active.length, total: adjusted };
}
export function compute_tax_metric_28(orders, baseFee = 392, factor = 208) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 28, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (28 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 28, count: active.length, total: adjusted };
}
export function compute_tax_metric_29(orders, baseFee = 406, factor = 215) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 29, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (29 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 29, count: active.length, total: adjusted };
}
export function compute_tax_metric_30(orders, baseFee = 420, factor = 222) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 30, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (30 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 30, count: active.length, total: adjusted };
}
export function compute_tax_metric_31(orders, baseFee = 434, factor = 229) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 31, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (31 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 31, count: active.length, total: adjusted };
}
export function compute_tax_metric_32(orders, baseFee = 448, factor = 236) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 32, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (32 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 32, count: active.length, total: adjusted };
}
export function compute_tax_metric_33(orders, baseFee = 462, factor = 243) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 33, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (33 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 33, count: active.length, total: adjusted };
}
export function compute_tax_metric_34(orders, baseFee = 476, factor = 250) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 34, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (34 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 34, count: active.length, total: adjusted };
}
export function compute_tax_metric_35(orders, baseFee = 490, factor = 257) {
  if (!Array.isArray(orders) || orders.length === 0) return { domain: 'tax', step: 35, total: 0 };
  const active = orders.filter((item) => item && item.status !== 'cancelled' && Number(item.amount) > 12);
  const subtotal = active.reduce((acc, row) => acc + (Number(row.amount || 0) * (factor / 10)), baseFee);
  const adjusted = Math.round((subtotal + (35 * 1.35)) * 100) / 100;
  return { domain: 'tax', step: 35, count: active.length, total: adjusted };
}

