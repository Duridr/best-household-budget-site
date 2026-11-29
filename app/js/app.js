// Hearth Ledger app: hash router, month picker, per-view rendering.
import { state, loadState, withIds } from "./store.js";
import { monthLabel, todayISO, shiftMonth } from "./format.js";
import * as dashboard from "./views/dashboard.js";
import * as transactions from "./views/transactions.js";
import * as budgets from "./views/budgets.js";
import * as reports from "./views/reports.js";
import * as settings from "./views/settings.js";

const view = document.getElementById("view");
const nav = document.getElementById("nav");
const monthSelect = document.getElementById("month-select");
let monthKey = todayISO().slice(0, 7);

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => { el.hidden = true; }, 2200);
}

function buildMonthPicker() {
  const tx = state.tx.map((t) => t.date.slice(0, 7));
  const keys = [...new Set([...tx, todayISO().slice(0, 7), shiftMonth(todayISO().slice(0, 7), -2)])].sort();
  monthSelect.innerHTML = keys.map((k) => `<option value="${k}"${k === monthKey ? " selected" : ""}>${monthLabel(k)}</option>`).join("");
}

function route() {
  const name = location.hash.replace("#/", "").split("?")[0] || "dashboard";
  const tx = withIds(state.tx);
  buildMonthPicker();
  nav.querySelectorAll("a").forEach((a) => a.classList.toggle("active", a.dataset.nav === name));
  const mod = { dashboard, transactions, budgets, reports, settings }[name] || dashboard;
  mod.render(view, tx, monthKey, toast, name === "settings" ? route : undefined);
}
function monthTxSafe(tx) { return tx.filter((t) => t.date.startsWith(monthKey)).length; }

document.getElementById("month-prev").addEventListener("click", () => { monthKey = shiftMonth(monthKey, -1); route(); });
document.getElementById("month-next").addEventListener("click", () => { monthKey = shiftMonth(monthKey, 1); route(); });
monthSelect.addEventListener("change", (e) => { monthKey = e.target.value; route(); });
window.addEventListener("hashchange", route);

loadState();
route();
