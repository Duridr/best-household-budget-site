// State + persistence. The whole ledger lives in localStorage; the seed fills
// a first visit so the site never shows an empty shell.
import { SEED_TX, DEFAULT_BUDGETS, CATEGORIES, ACCOUNTS } from "./seed.js";
const KEY = "hearth-ledger-v1";

let _state = null;

// A stable read-only view of the current state for the UI modules:
// every property read is resolved against the loaded state.
export const state = new Proxy({}, {
  get(_target, key) { return loadState()[key]; },
});

export function loadState() {
  if (_state) return _state;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      _state = JSON.parse(raw);
      if (_state && Array.isArray(_state.tx)) return _state;
    }
  } catch (err) { /* corrupted storage: fall through to seed */ }
  _state = { tx: SEED_TX.map((t) => ({ ...t })), budgets: { ...DEFAULT_BUDGETS } };
  saveState();
  return _state;
}

export function saveState() {
  localStorage.setItem(KEY, JSON.stringify(_state));
}

export function resetState() {
  localStorage.removeItem(KEY);
  _state = null;
  return loadState();
}

export function addTx(t) {
  _state.tx.push({ ...t, amount: Math.round(Math.abs(t.amount) * 100) / 100 });
  saveState();
}
export function deleteTx(id) {
  _state.tx = _state.tx.filter((t) => t.id !== id);
  saveState();
}
export function setBudget(catId, value) {
  _state.budgets[catId] = value;
  saveState();
}

let nextId = 1;
export function withIds(tx) {
  return tx.map((t) => (t.id ? t : { ...t, id: "t" + Date.now() + "-" + nextId++ }));
}

export const catName = (id) => (CATEGORIES.find((c) => c.id === id) || { name: id }).name;
export const catColor = (id) => (CATEGORIES.find((c) => c.id === id) || { color: "#999" }).color;
export const acctName = (id) => (ACCOUNTS.find((a) => a.id === id) || { name: id }).name;
