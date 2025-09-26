const fs = require("fs");
const path = require("path");
const axios = require("axios");
require("dotenv").config();

const cachePath = path.join(__dirname, "../cache/exchangeRates.json");

async function updateRates() {
  try {
    const { data } = await axios.get("https://open.er-api.com/v6/latest/USD");
    fs.writeFileSync(cachePath, JSON.stringify(data.rates, null, 2));
    console.log("✅ Rates updated successfully");
    return data.rates;
  } catch (error) {
    console.warn("⚠️ Failed to fetch rates. Using cached or fallback.");
    return getCachedRates();
  }
}

function getCachedRates() {
  if (fs.existsSync(cachePath)) {
    return JSON.parse(fs.readFileSync(cachePath));
  }
  return {
    USD: 1,
    LKR: 325,
    EUR: 0.94,
    GBP: 0.81,
    INR: 83
  };
}

module.exports = { updateRates, getCachedRates };