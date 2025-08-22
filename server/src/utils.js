export const centsToUSD = (c) => Number((Number(c || 0) / 100).toFixed(2));
export const toInt = (v, d = 0) => Number.isFinite(Number(v)) ? Number(v) : d;
