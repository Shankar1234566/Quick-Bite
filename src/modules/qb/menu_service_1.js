/**
 * QuickBite - menu service #1 (ordering)
 * Handles deterministic transformation, bounds checking, and structured output.
 */
export class menuService1 {
  constructor(options = {}) {
    this.serviceId = 1;
    this.channel = 'qb-menu-1';
    this.limit = Number(options.limit ?? (1 * 10));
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
