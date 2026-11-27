// Rendering: the board and the one-deal page. Everything here is built
// from data.js, so the page a screenshot shows is the page the code makes.

import { deals } from "./data.js";
import { discountPct, money, saving, verdictOf, checkedLabel } from "./verdict.js";
import { dealHash } from "./filters.js";

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/** One deal card: verdict, product, store, both prices, discount, saving. */
export function dealCard(deal) {
  const verdict = verdictOf(deal);
  const pct = discountPct(deal);
  return `
  <article class="card" data-id="${escapeHtml(deal.id)}">
    <div class="card-top">
      <span class="badge badge-${escapeHtml(deal.verdict)}">${verdict.label}</span>
      <span class="card-cat">${escapeHtml(deal.category)}</span>
    </div>
    <h3 class="card-title"><a href="${dealHash(deal.id)}">${escapeHtml(deal.title)}</a></h3>
    <p class="card-store">${escapeHtml(deal.store)}</p>
    <p class="card-price"><span class="now">${money(deal.price)}</span> <s class="was">${money(deal.was)}</s> <span class="pct">−${pct}%</span></p>
    <p class="card-save">You save ${money(saving(deal))} · ${verdict.text}</p>
    <p class="card-note">${escapeHtml(deal.note)}</p>
    <p class="card-checked">Checked ${checkedLabel(deal.checked)}</p>
    <p class="card-actions"><a class="btn" href="${dealHash(deal.id)}">View deal</a> <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">Buy at ${escapeHtml(deal.store)} ↗</a></p>
  </article>`;
}

/** The board: count line plus the card grid, or an empty state. */
export function boardView(rows, total) {
  if (rows.length === 0) {
    return `<section class="empty"><h2>No deals match those filters</h2><p>Try a wider category, a lower minimum discount, or clear the search.</p></section>`;
  }
  return `
  <p class="count">Showing <strong>${rows.length}</strong> of ${total} deals · sorted by the finder</p>
  <section class="grid">${rows.map(dealCard).join("")}</section>`;
}

/** The one-deal page: verdict, price maths, store comparison, source. */
export function dealView(deal) {
  const verdict = verdictOf(deal);
  const pct = discountPct(deal);
  const others = deals.filter((d) => d.id !== deal.id && d.title === deal.title);
  const compareRows = [...(deal.alsoAt || []), ...others.map((d) => ({ store: d.store, price: d.price }))];
  const compare = compareRows.length
    ? `<section class="compare"><h2>Same product, other stores</h2>
      <table><thead><tr><th>Store</th><th>Price</th><th>vs this deal</th></tr></thead><tbody>
      <tr class="here"><td>${escapeHtml(deal.store)} (this deal)</td><td>${money(deal.price)}</td><td>—</td></tr>
      ${compareRows
        .map((row) => {
          const diff = Math.round((row.price - deal.price) * 100) / 100;
          const label = diff === 0 ? "Same price" : diff > 0 ? `${money(diff)} more` : `${money(-diff)} cheaper`;
          return `<tr><td>${escapeHtml(row.store)}</td><td>${money(row.price)}</td><td>${label}</td></tr>`;
        })
        .join("")}
      </tbody></table></section>`
    : "";
  return `
  <p class="back"><a href="#/">← All deals</a></p>
  <article class="detail">
    <span class="badge badge-${escapeHtml(deal.verdict)}">${verdict.label}</span>
    <h2>${escapeHtml(deal.title)}</h2>
    <p class="detail-store">${escapeHtml(deal.store)} · ${escapeHtml(deal.category)}</p>
    <p class="detail-price"><span class="now">${money(deal.price)}</span> <s class="was">${money(deal.was)}</s> <span class="pct">−${pct}%</span></p>
    <p class="detail-save">You save ${money(saving(deal))} off the usual ${money(deal.was)}.</p>
    <p class="detail-verdict"><strong>${verdict.text}.</strong> ${escapeHtml(deal.note)}</p>
    ${compare}
    <section class="proof"><h2>Where this price was checked</h2>
      <p>Sale price read ${checkedLabel(deal.checked)} from: ${escapeHtml(deal.source)}.</p>
      <p>Prices move on Black Friday — check the price at the store before you buy.</p>
    </section>
    <p class="card-actions"><a class="btn btn-big" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">Buy at ${escapeHtml(deal.store)} ↗</a></p>
  </article>`;
}
