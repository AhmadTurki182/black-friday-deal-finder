// Bootstrap and routing. The board reads its state from the hash, so a
// filtered view is a link anyone can open; the deal page is #/deal/<id>.

import { deals, CATEGORIES, STORES } from "./data.js";
import { readState, writeState, applyFilters, applySort, dealHash, SORTS } from "./filters.js";
import { boardView, dealView } from "./views.js";

const app = document.getElementById("app");
const searchInput = document.getElementById("search");
const catSelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const minSelect = document.getElementById("min-discount");
const sortSelect = document.getElementById("sort");

function fillOptions(select, values) {
  for (const value of values) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }
}
fillOptions(catSelect, CATEGORIES);
fillOptions(storeSelect, STORES);
for (const sort of SORTS) {
  const option = document.createElement("option");
  option.value = sort.id;
  option.textContent = sort.label;
  sortSelect.appendChild(option);
}

function currentState() {
  return {
    q: searchInput.value.trim(),
    cat: catSelect.value,
    store: storeSelect.value,
    min: Number(minSelect.value) || 0,
    sort: sortSelect.value,
  };
}

/** Render the route in the hash: the board, or one deal's page. */
function render() {
  const hash = location.hash || "#/";
  const dealMatch = hash.match(/^#\/deal\/([a-z0-9-]+)/);
  const controls = document.getElementById("controls");
  if (dealMatch) {
    const deal = deals.find((d) => d.id === dealMatch[1]);
    controls.hidden = true;
    app.innerHTML = deal ? dealView(deal) : `<section class="empty"><h2>Deal not found</h2><p><a href="#/">Back to all deals</a></p></section>`;
    window.scrollTo(0, 0);
    return;
  }
  controls.hidden = false;
  const state = readState(hash);
  searchInput.value = state.q;
  catSelect.value = CATEGORIES.includes(state.cat) ? state.cat : "All";
  storeSelect.value = STORES.includes(state.store) ? state.store : "All";
  minSelect.value = String(state.min);
  sortSelect.value = state.sort;
  const rows = applySort(applyFilters(deals, state), state.sort);
  app.innerHTML = boardView(rows, deals.length);
}

/** Any control change rewrites the hash; the hash change re-renders. */
function onControl() {
  location.hash = writeState(currentState());
}
for (const control of [catSelect, storeSelect, minSelect, sortSelect]) {
  control.addEventListener("change", onControl);
}
let searchTimer = null;
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(onControl, 250);
});

window.addEventListener("hashchange", render);
render();
window.__finderReady = true;
