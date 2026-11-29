// Overview: month summary tiles, category donut, budget meters, recent activity.
import { state } from "../store.js";
import { money, monthLabel, dayLabel } from "../format.js";
import { donut, legend } from "../charts.js";
import { CATEGORIES, DEFAULT_BUDGETS } from "../seed.js";

export function monthTx(tx, monthKey) {
  return tx.filter((t) => t.date.startsWith(monthKey));
}

export function monthTotals(tx, monthKey) {
  const rows = monthTx(tx, monthKey);
  let income = 0, spend = 0, saved = 0;
  for (const t of rows) {
    if (t.kind === "in") income += t.amount;
    else spend += t.amount;
    if (t.cat === "savings") saved += t.amount;
  }
  return { income, spend, net: income - spend, saved, rows };
}

function byCategory(rows) {
  const map = {};
  for (const t of rows) if (t.kind === "out") map[t.cat] = (map[t.cat] || 0) + t.amount;
  return CATEGORIES.map((c) => ({ ...c, value: map[c.id] || 0 }))
    .concat((map.savings ? [{ id: "savings", name: "Savings", color: "#8a6fb1", value: map.savings }] : []))
    .sort((a, b) => b.value - a.value);
}

export function render(el, tx, monthKey) {
  const { income, spend, net } = monthTotals(tx, monthKey);
  const cats = byCategory(monthTx(tx, monthKey));
  const totalSpend = cats.reduce((s, c) => s + c.value, 0);
  const budgetTotal = CATEGORIES.reduce((s, c) => s + (state.budgets[c.id] ?? DEFAULT_BUDGETS[c.id]), 0);

  const budgetRows = CATEGORIES.map((c) => {
    const spent = cats.find((x) => x.id === c.id)?.value || 0;
    const b = state.budgets[c.id] ?? DEFAULT_BUDGETS[c.id];
    const ratio = spent / Math.max(b, 1);
    const cls = ratio > 1 ? "over" : ratio > 0.85 ? "warn" : "";
    return `<div class="row">
      <span class="name">${c.name}</span>
      <span class="meter"><i class="${cls}" style="width:${Math.min(ratio, 1) * 100}%"></i></span>
      <span class="num"><strong>${money(spent)}</strong> / ${money(b, { whole: true })}</span>
    </div>`;
  }).join("");

  const recent = monthTx(tx, monthKey).slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6)
    .map((t) => `<div class="row">
      <span class="name">${t.desc}</span>
      <span class="tag ${t.kind}">${t.kind === "in" ? "In" : "Out"}</span>
      <span class="num">${dayLabel(t.date)}</span>
      <span class="num"><strong>${t.kind === "in" ? "+" : "-"}${money(t.amount)}</strong></span>
    </div>`).join("");

  el.innerHTML = `
    <div class="page-head">
      <h1>Overview · ${monthLabel(monthKey)}</h1>
      <span class="sub">Income ${money(income)} · Spend ${money(spend)}</span>
    </div>
    <div class="grid cols-4">
      <div class="card stat"><div class="label">Income</div><div class="value good" style="color:var(--pine)">${money(income)}</div><div class="meta">Payroll + interest</div></div>
      <div class="card stat"><div class="label">Spent</div><div class="value">${money(spend)}</div><div class="meta">${cats.length} categories in use</div></div>
      <div class="card stat ${net >= 0 ? "good" : "bad"}"><div class="label">Net</div><div class="value">${net >= 0 ? "+" : ""}${money(net)}</div><div class="meta">${net >= 0 ? "Left over this month" : "Over income"}</div></div>
      <div class="card stat"><div class="label">Budget used</div><div class="value">${Math.round((totalSpend / Math.max(budgetTotal, 1)) * 100)}%</div><div class="meta">of ${money(budgetTotal, { whole: true })} planned</div></div>
    </div>
    <div class="grid cols-2" style="margin-top:1rem">
      <div class="card">
        <h2>Where the money went</h2>
        <div class="chart-wrap">${donut(cats, totalSpend)}</div>
        ${legend(cats)}
      </div>
      <div class="card">
        <h2>Budget pace</h2>
        ${budgetRows}
        <p class="hint">Meters turn amber at 85% and red past 100%. Set targets on the <a class="pill-link" href="#/budgets">Budgets</a> page.</p>
      </div>
    </div>
    <div class="card" style="margin-top:1rem">
      <h2>Recent activity</h2>
      ${recent || '<div class="empty"><strong>No activity this month.</strong> Add one from <a class="pill-link" href="#/transactions">Transactions</a>.</div>'}
      <p class="hint"><a class="pill-link" href="#/transactions">See all transactions →</a></p>
    </div>`;
}
