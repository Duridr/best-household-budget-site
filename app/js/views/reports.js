// Reports: 3-month trend of income vs. spend, category bars, biggest movers.
import { money, monthLabel, shiftMonth } from "../format.js";
import { bars, trend } from "../charts.js";
import { CATEGORIES } from "../seed.js";
import { monthTotals } from "./dashboard.js";

export function render(el, tx, monthKey) {
  const months = [shiftMonth(monthKey, -2), shiftMonth(monthKey, -1), monthKey];
  const totals = months.map((m) => ({ m, ...monthTotals(tx, m) }));
  const short = (m) => monthLabel(m).replace(" 2026", "").slice(0, 3);

  const catSpend = months.map((m) => {
    const map = {};
    for (const t of monthTotals(tx, m).rows) if (t.kind === "out") map[t.cat] = (map[t.cat] || 0) + t.amount;
    return map;
  });

  const movers = CATEGORIES.map((c) => {
    const thisM = catSpend[2][c.id] || 0;
    const lastM = catSpend[1][c.id] || 0;
    return { c, thisM, delta: thisM - lastM };
  }).filter((r) => r.thisM > 0 || r.delta !== 0)
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta)).slice(0, 5);

  el.innerHTML = `
    <div class="page-head">
      <h1>Reports</h1>
      <span class="sub">Three-month view ending ${monthLabel(monthKey)}</span>
    </div>
    <div class="grid cols-2">
      <div class="card">
        <h2>Monthly spend</h2>
        <div class="chart-wrap">${bars(totals.map((t) => ({ label: short(t.m), value: t.spend })))}</div>
        <p class="hint">Total out, including savings transfers.</p>
      </div>
      <div class="card">
        <h2>Income trend</h2>
        <div class="chart-wrap">${trend(totals.map((t) => ({ label: short(t.m), value: t.income })), { color: "#245c3d" })}</div>
        <p class="hint">A flat line is a healthy thing — steady payrolls make planning possible.</p>
      </div>
    </div>
    <div class="grid cols-2" style="margin-top:1rem">
      <div class="card">
        <h2>Net by month</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>Month</th><th>Income</th><th>Spent</th><th>Net</th></tr></thead>
          <tbody>${totals.map((t) => `<tr>
            <td>${monthLabel(t.m)}</td>
            <td class="amount in">${money(t.income)}</td>
            <td class="amount out">-${money(t.spend)}</td>
            <td class="amount" style="color:${t.net >= 0 ? "var(--pine)" : "var(--danger)"}">${t.net >= 0 ? "+" : ""}${money(t.net)}</td>
          </tr>`).join("")}</tbody>
        </table></div>
      </div>
      <div class="card">
        <h2>Biggest movers vs. last month</h2>
        ${movers.map((r) => `<div class="row">
          <span class="name">${r.c.name}</span>
          <span class="num"><strong>${money(r.thisM)}</strong> this month</span>
          <span class="num" style="color:${r.delta > 0 ? "var(--danger)" : "var(--pine)"}">${r.delta > 0 ? "▲ +" : "▼ "}${money(Math.abs(r.delta))}</span>
        </div>`).join("") || '<div class="empty">Not enough history yet.</div>'}
        <p class="hint">Deltas compare this month with ${monthLabel(months[1])}.</p>
      </div>
    </div>`;
}
