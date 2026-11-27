// Verdict math: every number on the site comes from here, so the discount
// a card shows always matches the two prices it shows.

/** Whole-dollar saving: usual price minus sale price. */
export function saving(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

/** Discount as a whole percent, rounded down, so it never overstates. */
export function discountPct(deal) {
  if (!deal.was || deal.was <= 0) return 0;
  return Math.floor(((deal.was - deal.price) / deal.was) * 100);
}

/** The verdict badge: short label plus the long wording used on cards. */
export const VERDICTS = {
  low: { label: "TRUE LOW", text: "Best price ever" },
  strong: { label: "STRONG DEAL", text: "Deep cut" },
  solid: { label: "SOLID DEAL", text: "Good cut" },
  routine: { label: "ROUTINE", text: "Modest cut" },
};

export function verdictOf(deal) {
  return VERDICTS[deal.verdict] ?? VERDICTS.solid;
}

/** Money as shoppers read it: $149, $1,049, $79.99. */
export function money(value) {
  const rounded = Math.round(value * 100) / 100;
  return "$" + rounded.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

/** "27 Nov 2026, 09:00 UTC" from an ISO timestamp, for the check line. */
export function checkedLabel(iso) {
  const date = new Date(iso);
  const day = date.getUTCDate();
  const month = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][date.getUTCMonth()];
  const year = date.getUTCFullYear();
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mm = String(date.getUTCMinutes()).padStart(2, "0");
  return `${day} ${month} ${year}, ${hh}:${mm} UTC`;
}
