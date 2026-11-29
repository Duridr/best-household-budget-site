// Budgets: per-category targets, editable inline, with pace vs. plan.
import { state, setBudget } from "../store.js";
import { money, monthLabel } from "../format.js";
import { CATEGORIES, DEFAULT_BUDGETS } from "../seed.js";
import { monthTx } from "./dashboard.js";

export function render(el, tx, monthKey, toast) {
  const spentBy = {};
  for (const t of monthTx(tx, monthKey)) {
    if (t.kind === "out") spentBy[t.cat] = (spentBy[t.cat] || 0) + t.amount;
  }
  const rows = CATEGORIES.map((c) => {
    const budget = state.budgets[c.id] ?? DEFAULT_BUDGETS[c.id];
    const spent = spentBy[c.id] || 0;
    const left = budget - spent;
    const ratio = spent / Math.max(budget, 1);
    return { c, budget, spent, left, ratio };
  });
  const totalBudget = rows.reduce((s, r) => s + r.budget, 0);
  const totalSpent = rows.reduce((s, r) => s + r.spent, 0);

  el.innerHTML = `
    <div class="page-head">
      <h1>Budgets · ${monthLabel(monthKey)}</h1>
      <span class="sub">Planned ${money(totalBudget, { whole: true })} · spent ${money(totalSpent)} · ${money(totalBudget - totalSpent)} unplanned</span>
    </div>
    <div class="card">
      <h2>Category targets</h2>
      ${rows.map((r) => `<div class="row" data-cat="${r.c.id}">
        <span class="name">${r.c.name}</span>
        <span class="meter"><i class="${r.ratio > 1 ? "over" : r.ratio > 0.85 ? "warn" : ""}" style="width:${Math.min(r.ratio, 1) * 100}%"></i></span>
        <span class="num"><strong>${money(r.spent)}</strong> of <form class="inline" style="display:inline" data-form="${r.c.id}">
          <input type="number" value="${r.budget}" min="0" step="10" size="6" aria-label="Budget for ${r.c.name}" style="width:5.5rem;padding:.2rem .35rem">
        </form></span>
        <span class="num" style="min-width:6.5rem;text-align:right">${r.left >= 0 ? money(r.left) + " left" : money(-r.left) + " over"}</span>
      </div>`).join("")}
      <p class="hint">Type a new target and press Enter — it saves instantly and every page re-plans around it.</p>
    </div>
    <div class="card" style="margin-top:1rem">
      <h2>How the month is pacing</h2>
      <div class="grid cols-4">
        ${rows.map((r) => `<div class="stat">
          <div class="label">${r.c.name}</div>
          <div class="value" style="font-size:1.1rem">${Math.round(r.ratio * 100)}%</div>
          <div class="meta">${r.ratio > 1 ? "over plan" : r.ratio > 0.85 ? "close to plan" : "on track"}</div>
        </div>`).join("")}
      </div>
    </div>`;

  el.querySelectorAll("[data-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      const val = Math.max(0, Math.round(Number(input.value) || 0));
      setBudget(form.dataset.form, val);
      toast("Budget updated to " + money(val, { whole: true }));
    });
    form.querySelector("input").addEventListener("change", () => form.requestSubmit());
  });
}
