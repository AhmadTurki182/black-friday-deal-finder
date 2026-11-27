// Search, filters and sorting. The state lives in the hash so every view
// is a real address: #/ is the whole board, #/?cat=Audio&min=40 is the
// Audio board at 40% off or more, #/deal/<id> is one deal's page.

import { discountPct } from "./verdict.js";

export const SORTS = [
  { id: "best", label: "Best deals first" },
  { id: "discount", label: "Biggest discount" },
  { id: "saving", label: "Biggest saving ($)" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

/** Read the board state out of a hash like "#/?q=airpods&cat=Audio&store=Amazon&min=40&sort=discount". */
export function readState(hash) {
  const raw = (hash || "#/").replace(/^#\/?/, "");
  const [queryPart] = raw.split("#");
  const params = new URLSearchParams(queryPart.startsWith("?") ? queryPart : "?" + queryPart);
  return {
    q: (params.get("q") || "").trim(),
    cat: params.get("cat") || "All",
    store: params.get("store") || "All",
    min: Number(params.get("min") || 0) || 0,
    sort: params.get("sort") || "best",
  };
}

/** Write the board state back into a hash. */
export function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat && state.cat !== "All") params.set("cat", state.cat);
  if (state.store && state.store !== "All") params.set("store", state.store);
  if (state.min) params.set("min", String(state.min));
  if (state.sort && state.sort !== "best") params.set("sort", state.sort);
  const query = params.toString();
  return "#/" + (query ? "?" + query : "");
}

/** The one deal page's address. */
export function dealHash(id) {
  return "#/deal/" + id;
}

/** Apply search text, category, store and minimum discount to a deal list. */
export function applyFilters(all, state) {
  const needle = state.q.toLowerCase();
  return all.filter((deal) => {
    if (needle && !(deal.title + " " + deal.store + " " + deal.category).toLowerCase().includes(needle)) return false;
    if (state.cat !== "All" && deal.category !== state.cat) return false;
    if (state.store !== "All" && deal.store !== state.store) return false;
    if (state.min && discountPct(deal) < state.min) return false;
    return true;
  });
}

const VERDICT_RANK = { low: 0, strong: 1, solid: 2, routine: 3 };

/** Sort a filtered list. "Best" weighs the verdict first, then the discount. */
export function applySort(list, sortId) {
  const rows = [...list];
  switch (sortId) {
    case "discount":
      return rows.sort((a, b) => discountPct(b) - discountPct(a));
    case "saving":
      return rows.sort((a, b) => b.was - b.price - (a.was - a.price));
    case "price-asc":
      return rows.sort((a, b) => a.price - b.price);
    case "price-desc":
      return rows.sort((a, b) => b.price - a.price);
    case "best":
    default:
      return rows.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountPct(b) - discountPct(a));
  }
}
