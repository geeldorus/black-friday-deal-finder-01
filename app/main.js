// Deal Radar: the deal finder. One list page with search, category, store and
// discount filters and four sorts, plus a page for each deal, on hash routes.
//
//   #/            the list
//   #/deal/<id>   one deal
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, categories, stores } from "./data.js";
import { dealRows, dealPage, missingPage, percentOff, saved } from "./views.js";

const app = document.getElementById("app");

// Escape a value for an HTML attribute (the search box keeps the query).
const attr = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const state = {
  query: "",
  category: "All",
  store: "All",
  minOff: 0,
  sort: "discount",
};

const SORTS = {
  discount: { label: "Biggest discount", fn: (a, b) => percentOff(b) - percentOff(a) },
  saving: { label: "Most dollars saved", fn: (a, b) => saved(b) - saved(a) },
  price: { label: "Lowest price", fn: (a, b) => a.price - b.price },
  verdict: { label: "Best verdict first", fn: (a, b) => verdictRank(a) - verdictRank(b) || percentOff(b) - percentOff(a) },
};

function verdictRank(d) {
  return d.verdict === "new-low" ? 0 : d.verdict === "strong" ? 1 : 2;
}

function filtered() {
  const q = state.query.trim().toLowerCase();
  const list = deals.filter(
    (d) =>
      (state.category === "All" || d.category === state.category) &&
      (state.store === "All" || d.store === state.store) &&
      percentOff(d) >= state.minOff &&
      (q === "" ||
        `${d.title} ${d.store} ${d.category} ${d.verdictNote}`.toLowerCase().includes(q)),
  );
  return list.sort(SORTS[state.sort].fn);
}

function chips(options, current, key) {
  return options
    .map(
      (o) =>
        `<button type="button" class="chip${o === current ? " on" : ""}" data-${key}="${o}">${o}</button>`,
    )
    .join("");
}

function listPage() {
  const total = deals.length;
  const newLows = deals.filter((d) => d.verdict === "new-low").length;
  return `<section class="hero">
  <h1>Black Friday deals, checked today</h1>
  <p class="lede">${total} real deals from Amazon, Best Buy, Walmart and Target — every price read in a deals source that names the store, on 28 November 2026. ${newLows} of them are all-time lows.</p>
</section>
<section class="controls" aria-label="Find a deal">
  <label class="search-label">Search <input id="q" type="search" placeholder="Try AirPods, TV, Dyson…" value="${attr(state.query)}"></label>
  <div class="chip-row" role="group" aria-label="Category">${chips(categories, state.category, "cat")}</div>
  <div class="chip-row" role="group" aria-label="Store">${chips(stores, state.store, "store")}</div>
  <div class="chip-row" role="group" aria-label="Minimum discount">
    ${[0, 25, 40, 50].map((n) => `<button type="button" class="chip${state.minOff === n ? " on" : ""}" data-min="${n}">${n === 0 ? "Any discount" : n + "% off or more"}</button>`).join("")}
  </div>
  <label class="sort-label">Sort
    <select id="sort">${Object.entries(SORTS).map(([k, s]) => `<option value="${k}"${state.sort === k ? " selected" : ""}>${s.label}</option>`).join("")}</select>
  </label>
  <p class="count" id="count" aria-live="polite"></p>
</section>
<section class="grid" id="grid"></section>`;
}

function paintGrid() {
  const list = filtered();
  const grid = document.getElementById("grid");
  if (grid) grid.innerHTML = dealRows(list);
  const count = document.getElementById("count");
  if (count)
    count.textContent = `Showing ${list.length} of ${deals.length} deals — sorted by ${SORTS[state.sort].label.toLowerCase()}.`;
}

function wireControls() {
  const q = document.getElementById("q");
  if (q)
    q.addEventListener("input", () => {
      state.query = q.value;
      paintGrid();
    });
  const sort = document.getElementById("sort");
  if (sort)
    sort.addEventListener("change", () => {
      state.sort = sort.value;
      paintGrid();
    });
  app.querySelectorAll("[data-cat]").forEach((b) =>
    b.addEventListener("click", () => {
      state.category = b.dataset.cat;
      render();
    }),
  );
  app.querySelectorAll("[data-store]").forEach((b) =>
    b.addEventListener("click", () => {
      state.store = b.dataset.store;
      render();
    }),
  );
  app.querySelectorAll("[data-min]").forEach((b) =>
    b.addEventListener("click", () => {
      state.minOff = Number(b.dataset.min);
      render();
    }),
  );
}

let lastHash = null;

function resetState() {
  state.query = "";
  state.category = "All";
  state.store = "All";
  state.minOff = 0;
  state.sort = "discount";
}

function render() {
  window.__shotReady = false;
  // A filtered view is shareable: #/?min=50&cat=Audio&store=Amazon&q=airpods&sort=price
  // A plain #/ means the unfiltered list: when the hash itself changes to one
  // with no query string, the filters reset with it (clicking a chip keeps the
  // hash, so the filters stay).
  const [route, qs] = location.hash.replace(/^#/, "").split("?");
  if (location.hash !== lastHash) {
    lastHash = location.hash;
    if (!qs) resetState();
  }
  const params = new URLSearchParams(qs || "");
  if (params.get("min") !== null) state.minOff = Number(params.get("min")) || 0;
  if (params.get("cat")) state.category = params.get("cat");
  if (params.get("store")) state.store = params.get("store");
  if (params.get("q") !== null) state.query = params.get("q");
  if (params.get("sort") && SORTS[params.get("sort")]) state.sort = params.get("sort");
  const match = route.match(/^\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Radar`;
    app.innerHTML = found ? dealPage(found) : missingPage();
  } else {
    document.title = "Deal Radar — Real Black Friday Deals";
    app.innerHTML = listPage();
    wireControls();
    paintGrid();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
