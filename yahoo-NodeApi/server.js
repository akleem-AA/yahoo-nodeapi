const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const PORT = 4000;

/**
 * Fake Yahoo Finance API
 * GET /yahoo/prices?symbol=SBIN
 */
app.get("/yahoo/prices", (req, res) => {
  const symbol = req.query.symbol || "SBIN";
  const data = [];

  const DAYS = 90;
  const ONE_DAY = 24 * 60 * 60 * 1000;

  for (let i = DAYS; i >= 0; i--) {
    data.push({
      date: Date.now() - i * ONE_DAY,
      close: Math.floor(500 + Math.random() * 200),
    });
  }

  res.json({
    symbol,
    currency: "INR",
    range: "3mo",
    prices: data,
  });
});

app.listen(PORT, () => {
  console.log(`Fake Yahoo API running on http://localhost:${PORT}`);
});