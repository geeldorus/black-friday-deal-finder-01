// HTML for the deal finder, built from the deal data. Every value is escaped
// before it goes into the page, so a deal's text can never break the markup.

const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const usd = (n) =>
  `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;

export const percentOff = (d) => Math.round((1 - d.price / d.was) * 100);

export const saved = (d) => d.was - d.price;

const day = (iso) =>
  new Date(iso).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }) + " UTC";

const VERDICT_LABEL = {
  "new-low": "NEW LOW",
  strong: "STRONG DEAL",
  fair: "FAIR DEAL",
};

export function verdictBadge(d) {
  return `<span class="verdict verdict-${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>`;
}

export function dealCard(d) {
  return `<article class="card" data-id="${escape(d.id)}">
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="category">${escape(d.category)}</span>
  </div>
  <h2><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h2>
  <div class="price-row">
    <span class="price">${usd(d.price)}</span>
    <s class="was">${usd(d.was)}</s>
    <span class="off">${percentOff(d)}% off</span>
  </div>
  <p class="save">You save ${usd(saved(d))}</p>
  <p class="verdict-line">${verdictBadge(d)} <span class="verdict-note">${escape(d.verdictNote)}</span></p>
  <p class="meta">Checked ${day(d.checked)} · ${escape(d.source)}</p>
  <div class="actions">
    <a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">View at ${escape(d.store)} ↗</a>
    <a class="details" href="#/deal/${encodeURIComponent(d.id)}">Details</a>
  </div>
</article>`;
}

export function dealRows(list) {
  if (list.length === 0)
    return '<p class="empty">No deal matches those filters. Try clearing the search or widening the discount.</p>';
  return list.map(dealCard).join("");
}

export function dealPage(d) {
  const same = d.alsoAt
    ? `<section class="also">
  <h3>Same product at other stores</h3>
  <ul>${d.alsoAt
    .map((a) => `<li>${escape(a.store)} — <strong>${usd(a.price)}</strong></li>`)
    .join("")}</ul>
  <p class="also-note">The lowest price wins: this listing at ${escape(d.store)} matches the cheapest price found.</p>
</section>`
    : "";
  return `<article class="detail">
  <p class="crumbs"><a href="#/">&larr; All deals</a></p>
  <div class="card-top">
    <span class="store">${escape(d.store)}</span>
    <span class="category">${escape(d.category)}</span>
  </div>
  <h1>${escape(d.title)}</h1>
  <div class="price-row big">
    <span class="price">${usd(d.price)}</span>
    <s class="was">${usd(d.was)}</s>
    <span class="off">${percentOff(d)}% off</span>
  </div>
  <p class="save big">You save ${usd(saved(d))} off the usual price of ${usd(d.was)}.</p>
  <p class="verdict-line big">${verdictBadge(d)} <span class="verdict-note">${escape(d.verdictNote)}</span></p>
  <dl class="facts">
    <div><dt>Store</dt><dd>${escape(d.store)}</dd></div>
    <div><dt>Sale price</dt><dd>${usd(d.price)}</dd></div>
    <div><dt>Usual price</dt><dd>${usd(d.was)}</dd></div>
    <div><dt>Discount</dt><dd>${percentOff(d)}% — save ${usd(saved(d))}</dd></div>
    <div><dt>Price checked</dt><dd>${day(d.checked)}</dd></div>
    <div><dt>Where read</dt><dd>${escape(d.source)}</dd></div>
  </dl>
  ${same}
  <div class="actions">
    <a class="buy" href="${escape(d.url)}" target="_blank" rel="noopener">Buy at ${escape(d.store)} ↗</a>
    <a class="details" href="#/">Back to all deals</a>
  </div>
  <p class="fine">Prices move fast on Black Friday weekend. The store's page is the final word — if it shows a different price, the deal has moved.</p>
</article>`;
}

export function missingPage() {
  return `<article class="detail"><h1>Deal not found</h1>
<p class="empty">That deal is not on this board. <a href="#/">Back to all deals</a>.</p></article>`;
}
