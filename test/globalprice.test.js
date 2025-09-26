const { calculatePrice } = require("../src/index");
const { updateRates } = require("../src/rates");

(async () => {
  await updateRates();

  const price = await calculatePrice({
    basePrice: 100,
    quantity: 3,
    currency: "LKR",
    discount: { type: "percent", value: 10 },
    tax: { type: "VAT", rate: 12 },
    format: true
  });

  console.log("Price Calculation Result:", price);
})();