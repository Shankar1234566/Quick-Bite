/**
 * QuickBite - payment service #2 (ordering)
 * Handles deterministic transformation, bounds checking, and structured output.
 */
export class paymentService2 {
  constructor(options = {}) {
    this.serviceId = 2;
    this.channel = 'qb-payment-2';
    this.limit = Number(options.limit ?? (2 * 10));
  }

  evaluate(records = []) {
    const filtered = records.filter((item) => item !== null && item !== undefined);
    const slice = filtered.slice(0, this.limit);
    return {
      serviceId: this.serviceId,
      channel: this.channel,
      processedCount: slice.length,
      items: slice,
    };
  }
}
