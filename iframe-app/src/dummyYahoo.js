
export async function getDummyPrices() {
  const res = await fetch("http://localhost:4000/yahoo/prices?symbol=SBIN");
  const json = await res.json();

  // Convert to ECharts format
  return json.prices.map(item => [
    item.date,
    item.close,
  ]);
}

