const { getCachedRates } = require("./rates");
const currencies = require("./currencies");

async function calculatePrice(options) {
  const {
    basePrice,
    quantity = 1,
    currency = "USD",
    discount = { type: "percent", value: 0 },
    tax = { type: "none", rate: 0 },
    format = false,
    useCache = true
  } = options;

  const rates = getCachedRates();
  const rate = rates[currency] || 1;
  const symbol = currencies[currency]?.symbol || currency;

  const totalBase = basePrice * quantity;

  let discountAmount = 0;
  if (discount.type === "percent") {
    discountAmount = totalBase * (discount.value / 100);
  } else if (discount.type === "fixed") {
    discountAmount = discount.value;
  }

  const priceAfterDiscount = totalBase - discountAmount;
  const taxAmount = priceAfterDiscount * (tax.rate / 100);
  const finalUSD = priceAfterDiscount + taxAmount;

  const finalLocal = finalUSD * rate;

  const result = {
    basePrice,
    quantity,
    currency,
    symbol,
    discount,
    discountAmount: +discountAmount.toFixed(2),
    tax,
    taxAmount: +taxAmount.toFixed(2),
    finalPrice: +finalLocal.toFixed(2),
    formatted: format ? `${symbol} ${finalLocal.toFixed(2)}` : finalLocal.toFixed(2)
  };

  return result;
}

module.exports = { calculatePrice };