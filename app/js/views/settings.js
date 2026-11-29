// Settings: accounts overview, data management (export / reset).
import { ACCOUNTS } from "../seed.js";
import { money } from "../format.js";
import { resetState } from "../store.js";
import { monthTotals } from "./dashboard.js";

export function render(el, tx, monthKey, toast, rerender) {
  const { income, spend, net } = monthTotals(tx, monthKey);
  el.innerHTML = `
    <div class="page-head"><h1>Settings</h1><span class="sub">Accounts and your data</span></div>
    <div class="grid cols-2">
      <div class="card">
        <h2>Accounts</h2>
        ${ACCOUNTS.map((a) => {
          const flows = tx.filter((t) => t.acct === a.id && t.date.startsWith(monthKey));
          const bal = flows.reduce((s, t) => s + (t.kind === "in" ? t.amount : -t.amount), 0);
          return `<div class="row">
            <span class="name">${a.name}<br><small style="color:var(--ink-soft);font-weight:400">${a.kind} · ${flows.length} movements this month</small></span>
            <span class="num"><strong>${bal >= 0 ? "+" : ""}${money(bal)}</strong> this month</span>
          </div>`;
        }).join("")}
        <p class="hint">Household flows this month: in ${money(income)}, out ${money(spend)}, net ${money(net)}.</p>
      </div>
      <div class="card">
        <h2>Your data</h2>
        <p class="hint" style="margin-top:0">Everything is stored in this browser only — no account, no server. Export a copy as JSON whenever you like.</p>
        <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:.8rem">
          <button class="btn ghost" id="export-btn" type="button">Export JSON</button>
          <button class="btn danger" id="reset-btn" type="button">Reset to sample data</button>
        </div>
        <p class="hint">Resetting erases your edits and restores the demo household.</p>
      </div>
    </div>`;

  el.querySelector("#export-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify({ tx, budgets: state.budgets }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "hearth-ledger.json";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("Exported hearth-ledger.json");
  });
  el.querySelector("#reset-btn").addEventListener("click", () => {
    resetState();
    toast("Sample household restored");
    rerender();
  });
}
