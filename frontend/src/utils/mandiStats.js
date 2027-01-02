// Statistics come only from records the server returned. Nothing is estimated or filled in.
const toPrice = (v) => {
  const n = typeof v === "string" ? Number(v.replace(/,/g, "")) : Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};

export function priceSummary(records) {
  const rows = (Array.isArray(records) ? records : [])
    .map((r) => ({ record: r, price: toPrice(r?.modal_price) }))
    .filter((x) => x.price !== null);
  if (!rows.length) return null;
  let high = rows[0], low = rows[0], total = 0;
  for (const x of rows) {
    if (x.price > high.price) high = x;
    if (x.price < low.price) low = x;
    total += x.price;
  }
  const dates = [...new Set(rows.map((x) => String(x.record.arrival_date || "").trim()).filter(Boolean))];
  return {
    count: rows.length,
    highest: { price: high.price, market: high.record.market || "", commodity: high.record.commodity || "" },
    lowest: { price: low.price, market: low.record.market || "", commodity: low.record.commodity || "" },
    average: Math.round(total / rows.length), // simple mean: arrival quantities are not available
    dates, // usually one date; the card warns when prices come from different days
  };
}

export const formatInr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;