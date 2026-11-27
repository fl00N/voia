export const SHOP_CURRENCY = "GBP";

const priceFormat = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: SHOP_CURRENCY,
  trailingZeroDisplay: "stripIfInteger",
});

export const formatPrice = (amount: number) => priceFormat.format(amount);
