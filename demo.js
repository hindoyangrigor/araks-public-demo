"use strict";

const byId = id => document.getElementById(id);
const categories = {
  role: "Role Reversal",
  walls: "Իրացվելիության պատեր",
  pressure: "Գնում / վաճառք",
  response: "Գնի արձագանք",
};
const labels = {
  confirmed: "Հաստատված վերադարձի օրինակ",
  watching: "Կառուցվածքի դիտարկման օրինակ",
  bid: "Գնման պատ",
  ask: "Վաճառքի պատ",
  buy: "Գնման ճնշում",
  sell: "Վաճառքի ճնշում",
  flat: "Ուժեղ գնում, գրեթե անշարժ գին",
  adverse: "Ուժեղ գնում, նվազող գին",
  aligned: "Վաճառք և նվազող գին",
};
const numbers = new Intl.NumberFormat("en-US");
const viewButtons = [...document.querySelectorAll("[data-view]")];
let view = "all";
let rows = [];
let timer;

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function describe(row) {
  if (row.kind === "role") return row.track;
  if (row.kind === "walls") return numbers.format(row.wall) + " USDT";
  const pressure = (row.pressure > 0 ? "+" : "") + row.pressure + "%";
  return row.kind === "pressure" ? pressure : pressure + " · " + row.move + " bps";
}

function appendRow(table, row) {
  const tr = table.insertRow();
  tr.dataset.symbol = row.symbol;
  tr.dataset.kind = row.kind;
  for (const value of [row.priority, row.symbol, categories[row.kind], labels[row.category], describe(row), numbers.format(row.volume)]) {
    tr.insertCell().textContent = value;
  }
  const button = element("button", "Փուլերի պատմություն");
  button.type = "button";
  button.className = "subtle";
  button.addEventListener("click", () => {
    byId("history-title").textContent = row.symbol + " · " + categories[row.kind];
    const details = byId("history-content");
    details.replaceChildren(
      element("p", byId("exchange").value + " / " + byId("market").value + " · սիմուլյացիոն օրինակ"),
      element("p", "1. Գործիքը ներառվել է ընտրված օրինակային շուկայի ցուցակում։"),
      element("p", "2. Այն անցել է «" + categories[row.kind] + "» սցենարով։"),
      element("p", "3. Ցուցադրական դասը՝ " + labels[row.category] + "։ Տվյալը՝ " + describe(row) + "։"),
      element("p", "Սցենարի նախապես սահմանված առաջնահերթություն՝ " + row.priority + "։"),
    );
    byId("history").showModal();
  });
  tr.insertCell().append(button);
}

function render() {
  const category = byId("category").value;
  const search = byId("search").value.trim().toUpperCase();
  const sort = byId("sort").value;
  const candidates = rows.filter(row =>
    (view === "all" || row.kind === view) && (!category || row.category === category) && row.symbol.includes(search)
  );
  candidates.sort((a, b) => {
    if (sort === "symbol") return a.symbol.localeCompare(b.symbol, "en") || b.priority - a.priority;
    const values = [a[sort], b[sort]];
    const present = values.map(Number.isFinite);
    if (present[0] !== present[1]) return Number(present[1]) - Number(present[0]);
    const difference = !present[0] ? 0 : Math.abs(values[1]) - Math.abs(values[0]);
    return difference || b.priority - a.priority || a.symbol.localeCompare(b.symbol, "en") || a.kind.localeCompare(b.kind, "en");
  });
  const result = byId("observations");
  if (!candidates.length) {
    result.replaceChildren(element("p", rows.length ? "Համապատասխան դիտարկումներ չկան։" : "Սկսեք օրինակային սքանը։"));
    return;
  }
  const scroller = element("div", "");
  scroller.className = "scroller group";
  const table = document.createElement("table");
  table.className = "grid";
  const head = table.createTHead().insertRow();
  for (const label of ["Առաջնահերթություն", "Գործիք", "Ուղի", "Կատեգորիա", "Դիտարկում", "24 ժ ծավալ", "Մանրամասներ"]) {
    head.append(element("th", label));
  }
  const body = table.createTBody();
  for (const row of candidates) appendRow(body, row);
  scroller.append(table);
  result.replaceChildren(scroller);
}

function updateCategories() {
  const select = byId("category");
  const selected = select.value;
  const values = [...new Set(rows.filter(row => view === "all" || view === row.kind).map(row => row.category))];
  select.replaceChildren(new Option("Բոլորը", ""), ...values.map(value => new Option(labels[value], value)));
  if (values.includes(selected)) select.value = selected;
}

function setBusy(value) {
  byId("start").disabled = value;
  byId("antenna").classList.toggle("active", value);
  byId("connection").dataset.phase = value ? "RUNNING" : "COMPLETE";
}

function clearScan() {
  clearTimeout(timer);
  setBusy(false);
  rows = [];
  byId("connection").textContent = "Օրինակային սկան";
  byId("coverage").textContent = "Ընտրեք շուկան և բեռնեք պահված սցենարը։";
  byId("funnel").replaceChildren();
  updateCategories();
  render();
}

byId("start").addEventListener("click", () => {
  const exchange = byId("exchange").value;
  const market = byId("market").value;
  const route = byId("route").value;
  const fixture = ARAKS_DEMO_FIXTURES[exchange][market];
  setBusy(true);
  byId("connection").textContent = "Սցենարը բեռնվում է…";
  timer = setTimeout(() => {
    rows = fixture.rows.filter(row => route === "ALL" || route === row.kind);
    const qualified = new Set(rows.map(row => row.symbol)).size;
    const values = [
      ["Օրինակային գործիքներ", fixture.symbols],
      ["Որակավորված", qualified],
      ["Մի կողմ դրված", fixture.symbols - qualified - fixture.unavailable],
      ["Անհասանելի", fixture.unavailable],
    ];
    byId("funnel").replaceChildren(...values.map(([label, count]) => {
      const phase = element("div", label);
      phase.className = "phase";
      phase.append(element("b", count));
      return phase;
    }));
    const note = fixture.limit || (rows.length ? "" : "Այս շուկայի ընտրված ուղու համար օրինակ չկա։");
    byId("coverage").textContent = exchange + " · " + market + " · " + rows.length + " սիմուլյացիոն դիտարկում։" +
      (note ? " " + note : "");
    byId("connection").textContent = "Սցենարը պատրաստ է";
    setBusy(false);
    updateCategories();
    render();
  }, 450);
});

for (const button of viewButtons) {
  button.addEventListener("click", () => {
    view = button.dataset.view;
    for (const entry of viewButtons) entry.setAttribute("aria-pressed", String(entry === button));
    updateCategories();
    render();
  });
}
for (const id of ["exchange", "market", "route"]) byId(id).addEventListener("change", clearScan);
for (const id of ["sort", "category"]) byId(id).addEventListener("change", render);
byId("search").addEventListener("input", render);
byId("close-history").addEventListener("click", () => byId("history").close());
byId("theme").addEventListener("change", () => {
  document.documentElement.dataset.theme = byId("theme").value;
});
clearScan();
