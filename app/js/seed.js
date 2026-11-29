// Seed data: a realistic two-adult household, three months of history.
// The site runs entirely from its own files; these rows exist so every view
// opens with real figures instead of an empty shell.
export const CATEGORIES = [
  { id: "groceries",  name: "Groceries",     color: "#245c3d" },
  { id: "housing",    name: "Housing",       color: "#3a7a55" },
  { id: "utilities",  name: "Utilities",     color: "#5f9773" },
  { id: "transport",  name: "Transport",     color: "#c96f2c" },
  { id: "dining",     name: "Dining out",    color: "#e09a54" },
  { id: "health",     name: "Health",        color: "#4b7d99" },
  { id: "fun",        name: "Fun & leisure", color: "#8a6fb1" },
  { id: "kids",       name: "Kids & school", color: "#b14a6e" },
];

export const DEFAULT_BUDGETS = {
  groceries: 720, housing: 1850, utilities: 240, transport: 320,
  dining: 280, health: 150, fun: 220, kids: 260,
};

export const ACCOUNTS = [
  { id: "checking", name: "Everyday Checking", kind: "Checking" },
  { id: "savings",  name: "Rainy-day Savings", kind: "Savings" },
  { id: "card",     name: "Rewards Card", kind: "Credit card" },
];

const T = (day, desc, cat, amount, acct, kind) => ({ date: day, desc, cat, amount, acct, kind });

export const SEED_TX = [
  T("2026-09-01", "Payroll — Ana", "income", 3480, "checking", "in"),
  T("2026-09-01", "Payroll — Ben", "income", 2210, "checking", "in"),
  T("2026-09-02", "Rent — Maple Court", "housing", 1850, "checking", "out"),
  T("2026-09-04", "Weekly groceries", "groceries", 163.42, "card", "out"),
  T("2026-09-07", "Electric bill", "utilities", 88.19, "checking", "out"),
  T("2026-09-09", "Bus passes", "transport", 62, "checking", "out"),
  T("2026-09-12", "Weekly groceries", "groceries", 148.77, "card", "out"),
  T("2026-09-13", "Pizzeria Friday", "dining", 41.5, "card", "out"),
  T("2026-09-15", "Pharmacy", "health", 32.4, "card", "out"),
  T("2026-09-18", "Weekly groceries", "groceries", 171.05, "card", "out"),
  T("2026-09-20", "Swim lessons — May", "kids", 95, "checking", "out"),
  T("2026-09-24", "Weekly groceries", "groceries", 139.9, "card", "out"),
  T("2026-09-26", "Cinema night", "fun", 34, "card", "out"),
  T("2026-09-28", "Water bill", "utilities", 46.3, "checking", "out"),
  T("2026-09-30", "Savings transfer", "savings", 300, "savings", "out"),
  T("2026-09-30", "Interest", "income", 4.12, "savings", "in"),

  T("2026-10-01", "Payroll — Ana", "income", 3480, "checking", "in"),
  T("2026-10-01", "Payroll — Ben", "income", 2210, "checking", "in"),
  T("2026-10-02", "Rent — Maple Court", "housing", 1850, "checking", "out"),
  T("2026-10-03", "Weekly groceries", "groceries", 158.6, "card", "out"),
  T("2026-10-06", "Electric bill", "utilities", 74.55, "checking", "out"),
  T("2026-10-08", "Gas for the car", "transport", 48.7, "card", "out"),
  T("2026-10-10", "Weekly groceries", "groceries", 166.3, "card", "out"),
  T("2026-10-11", "Ramen with friends", "dining", 52.8, "card", "out"),
  T("2026-10-14", "Weekly groceries", "groceries", 149.95, "card", "out"),
  T("2026-10-16", "Dentist — Ana", "health", 120, "card", "out"),
  T("2026-10-18", "Board-game meetup", "fun", 28.5, "card", "out"),
  T("2026-10-20", "School trip — Theo", "kids", 145, "checking", "out"),
  T("2026-10-21", "Weekly groceries", "groceries", 175.2, "card", "out"),
  T("2026-10-25", "Weekly groceries", "groceries", 158.34, "card", "out"),
  T("2026-10-27", "Water bill", "utilities", 44.9, "checking", "out"),
  T("2026-10-28", "New running shoes", "fun", 89.99, "card", "out"),
  T("2026-10-31", "Savings transfer", "savings", 300, "savings", "out"),

  T("2026-11-01", "Payroll — Ana", "income", 3480, "checking", "in"),
  T("2026-11-02", "Payroll — Ben", "income", 2210, "checking", "in"),
  T("2026-11-02", "Rent — Maple Court", "housing", 1850, "checking", "out"),
  T("2026-11-04", "Weekly groceries", "groceries", 152.18, "card", "out"),
  T("2026-11-05", "Electric bill", "utilities", 69.4, "checking", "out"),
  T("2026-11-07", "Weekly groceries", "groceries", 143.62, "card", "out"),
  T("2026-11-08", "Tram pass renewal", "transport", 62, "checking", "out"),
  T("2026-11-10", "Pizza + movie", "dining", 38.75, "card", "out"),
  T("2026-11-12", "Weekly groceries", "groceries", 167.9, "card", "out"),
  T("2026-11-13", "Flu shots", "health", 58, "card", "out"),
  T("2026-11-15", "Weekly groceries", "groceries", 155.4, "card", "out"),
  T("2026-11-16", "Library fines", "kids", 6.4, "checking", "out"),
  T("2026-11-18", "Winter coat — Theo", "kids", 84.99, "card", "out"),
  T("2026-11-20", "Weekly groceries", "groceries", 161.23, "card", "out"),
  T("2026-11-21", "Climbing gym drop-in", "fun", 22, "card", "out"),
  T("2026-11-23", "Weekly groceries", "groceries", 138.86, "card", "out"),
  T("2026-11-24", "Bakery Sunday", "dining", 24.6, "card", "out"),
  T("2026-11-25", "Water bill", "utilities", 43.75, "checking", "out"),
  T("2026-11-26", "Savings transfer", "savings", 300, "savings", "out"),
  T("2026-11-27", "Weekly groceries", "groceries", 149.99, "card", "out"),
  T("2026-11-28", "Craft fair gifts", "fun", 47.5, "card", "out"),
];
