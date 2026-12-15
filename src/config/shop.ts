/** Shop rules. The delivery values are PLACEHOLDERS to confirm with the client. */
export const shopRules = {
  /** PLACEHOLDER: one flat fee for delivery within the area below. */
  deliveryFee: 3000,
  deliveryArea: "Lagos",
  /** Most of one product in a single order. */
  maxPerItem: 10,
  /** PLACEHOLDER: stops one email address placing many open orders. */
  maxOpenOrdersPerEmail: 3,
} as const;
