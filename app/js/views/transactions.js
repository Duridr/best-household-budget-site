// Transactions: searchable, filterable ledger + add form + delete.
import { state, addTx, deleteTx, withIds } from "../store.js";
import { money, dayLabel, todayISO } from "../format.js";
import { CATEGORIES, ACCOUNTS } from "../seed.js";
import { monthTx } from "./dashboard.js";

export function render(el, tx, monthKey, toast) {
  let filter = { q: "", cat: "", kind: "" };

  // Rows are derived from live state on every paint, so a freshly added
  // transaction shows up without a route change.
  function visible() {
    const rows = withIds(monthTx(state.tx, monthKey));
    return rows.filter((t) =>
      (!filter.q || t.desc.toLowerCase().includes(filter.q.toLowerCase())) &&
      (!filter.cat || t.cat === filter.cat) &&
      (!filter.kind || t.kind === filter.kind));
  }

  function table() {
    const rows = withIds(monthTx(state.tx, monthKey));
    const list = visible().sort((a, b) => b.date.localeCompare(a.date));
    if (!list.length) {
      return '<div class="empty"><strong>Nothing matches.</strong> Clear the filters, or add a transaction above.</div>';
    }
    return `<div class="table-wrap"><table>
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Account</th><th></th><th style="text-align:right">Amount</th></tr></thead>
      <tbody>${list.map((t) => `<tr>
        <td>${dayLabel(t.date)}</td>
        <td>${t.desc}</td>
        <td><span class="tag ${t.kind}">${t.cat === "savings" ? "Savings" : t.cat === "income" ? "Income" : CATEGORIES.find((c) => c.id === t.cat)?.name || t.cat}</span></td>
        <td>${ACCOUNTS.find((a) => a.id === t.acct)?.name || t.acct}</td>
        <td><button class="btn small ghost" data-del="${t.id}" aria-label="Delete ${t.desc}">✕</button></td>
        <td class="amount ${t.kind}">${t.kind === "in" ? "+" : "-"}${money(t.amount)}</td>
      </tr>`).join("")}</tbody>
    </table></div>
    <p class="hint">${list.length} of ${rows.length} transactions shown · net ${money(list.reduce((s, t) => s + (t.kind === "in" ? t.amount : -t.amount), 0))}</p>`;
  }

  function paint() { el.querySelector("#tx-list").innerHTML = table(); }

  el.innerHTML = `
    <div class="page-head">
      <h1>Transactions</h1>
      <span class="sub">Every in and out for this month, searchable</span>
    </div>
    <div class="card">
      <h2>Add a transaction</h2>
      <form class="inline" id="tx-form">
        <label>Date <input type="date" name="date" value="${todayISO()}" required></label>
        <label>Description <input name="desc" placeholder="Farmers market" required size="18"></label>
        <label>Type <select name="kind"><option value="out">Money out</option><option value="in">Money in</option></select></label>
        <label>Category <select name="cat">${["income", "savings", ...CATEGORIES.map((c) => c.id)].map((id) =>
          `<option value="${id}">${id === "income" ? "Income" : id === "savings" ? "Savings" : CATEGORIES.find((c) => c.id === id).name}</option>`).join("")}</select></label>
        <label>Account <select name="acct">${ACCOUNTS.map((a) => `<option value="${a.id}">${a.name}</option>`).join("")}</select></label>
        <label>Amount ($) <input name="amount" type="number" step="0.01" min="0.01" required size="8"></label>
        <button class="btn" type="submit">Add</button>
      </form>
    </div>
    <div class="card" style="margin-top:1rem">
      <h2>This month's ledger</h2>
      <div class="filters">
        <input id="tx-q" placeholder="Search description…" aria-label="Search description">
        <select id="tx-cat" aria-label="Filter by category"><option value="">All categories</option>${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}</select>
        <select id="tx-kind" aria-label="Filter by type"><option value="">In and out</option><option value="in">Money in</option><option value="out">Money out</option></select>
        <button class="btn ghost small" id="tx-clear" type="button">Clear</button>
      </div>
      <div id="tx-list">${table()}</div>
    </div>`;

  el.querySelector("#tx-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    addTx({
      date: f.get("date"), desc: f.get("desc").trim(), cat: f.get("cat"),
      acct: f.get("acct"), kind: f.get("kind"), amount: Number(f.get("amount")),
    });
    toast("Added “" + f.get("desc") + "”");
    e.target.reset();
    e.target.querySelector('[name="date"]').value = todayISO();
    paint();
  });

  const q = el.querySelector("#tx-q");
  q.addEventListener("input", () => { filter.q = q.value; paint(); });
  el.querySelector("#tx-cat").addEventListener("change", (e) => { filter.cat = e.target.value; paint(); });
  el.querySelector("#tx-kind").addEventListener("change", (e) => { filter.kind = e.target.value; paint(); });
  el.querySelector("#tx-clear").addEventListener("click", () => {
    filter = { q: "", cat: "", kind: "" }; q.value = ""; paint();
  });

  el.querySelector("#tx-list").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-del]");
    if (btn) {
      deleteTx(btn.dataset.del);
      paint();
      toast("Transaction removed");
    }
  });
}
