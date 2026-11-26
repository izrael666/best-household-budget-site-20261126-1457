/* Hearth & Ledger — seed data for the Alvarez household, November 2026.
   Everything the site shows comes from this file (plus anything the visitor
   adds, which is stored in their own browser). Amounts are US dollars. */
(function () {
  'use strict';

  var KEY = 'hearth-ledger-v1';

  var CATEGORIES = [
    { id: 'housing', label: 'Housing', color: '#1e5c46' },
    { id: 'groceries', label: 'Groceries', color: '#4a8a68' },
    { id: 'utilities', label: 'Utilities', color: '#7a9e4b' },
    { id: 'transport', label: 'Transport', color: '#b98a1d' },
    { id: 'dining', label: 'Dining out', color: '#c96f3f' },
    { id: 'kids', label: 'Kids & school', color: '#7b6bb5' },
    { id: 'health', label: 'Health', color: '#4f7fa3' },
    { id: 'entertainment', label: 'Entertainment', color: '#a34f7f' },
    { id: 'clothing', label: 'Clothing', color: '#8a6d4b' },
    { id: 'household', label: 'Household', color: '#6b7268' },
    { id: 'savings', label: 'Savings', color: '#2e7d6b' },
    { id: 'income', label: 'Income', color: '#1e5c46' }
  ];

  var SEED = {
    month: 'November 2026',
    household: 'The Alvarez family — Maya, Daniel, Sofia (9) and Leo (6)',
    transactions: [
      { id: 't01', date: '2026-11-01', desc: 'Maya Alvarez — salary', cat: 'income', amount: 4850.00 },
      { id: 't02', date: '2026-11-01', desc: 'Daniel Alvarez — salary', cat: 'income', amount: 2000.00 },
      { id: 't03', date: '2026-11-01', desc: 'Rent — Maple Street apartment', cat: 'housing', amount: -1850.00 },
      { id: 't04', date: '2026-11-01', desc: 'Auto-transfer to savings', cat: 'savings', amount: -800.00 },
      { id: 't05', date: '2026-11-02', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -96.40 },
      { id: 't06', date: '2026-11-03', desc: 'Electric bill — City Power', cat: 'utilities', amount: -142.90 },
      { id: 't07', date: '2026-11-04', desc: 'Fuel — Route 9 station', cat: 'transport', amount: -52.00 },
      { id: 't08', date: '2026-11-05', desc: 'Farmers market', cat: 'groceries', amount: -38.20 },
      { id: 't09', date: '2026-11-05', desc: 'School lunches — November', cat: 'kids', amount: -85.00 },
      { id: 't10', date: '2026-11-06', desc: 'Water bill', cat: 'utilities', amount: -46.20 },
      { id: 't11', date: '2026-11-06', desc: 'Cleaning supplies', cat: 'household', amount: -28.90 },
      { id: 't12', date: '2026-11-07', desc: 'Dinner at Trattoria Verde', cat: 'dining', amount: -64.00 },
      { id: 't13', date: '2026-11-08', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -112.75 },
      { id: 't14', date: '2026-11-08', desc: 'Pharmacy — prescriptions', cat: 'health', amount: -32.40 },
      { id: 't15', date: '2026-11-09', desc: 'Metro passes — Maya & Daniel', cat: 'transport', amount: -68.00 },
      { id: 't16', date: '2026-11-09', desc: 'Streaming — films & shows', cat: 'entertainment', amount: -15.99 },
      { id: 't17', date: '2026-11-10', desc: 'Internet — Fiber 300', cat: 'utilities', amount: -79.00 },
      { id: 't18', date: '2026-11-11', desc: 'Piano lessons — Sofia', cat: 'kids', amount: -120.00 },
      { id: 't19', date: '2026-11-12', desc: 'Corner grocer', cat: 'groceries', amount: -54.60 },
      { id: 't20', date: '2026-11-12', desc: 'Winter coats — Sofia & Leo', cat: 'clothing', amount: -96.00 },
      { id: 't21', date: '2026-11-13', desc: 'Sushi night', cat: 'dining', amount: -58.50 },
      { id: 't22', date: '2026-11-14', desc: 'Fuel — Route 9 station', cat: 'transport', amount: -48.50 },
      { id: 't23', date: '2026-11-14', desc: 'Movie night — family', cat: 'entertainment', amount: -38.00 },
      { id: 't24', date: '2026-11-15', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -88.30 },
      { id: 't25', date: '2026-11-15', desc: 'Daniel — freelance design', cat: 'income', amount: 350.00 },
      { id: 't26', date: '2026-11-16', desc: 'Pizza night', cat: 'dining', amount: -42.75 },
      { id: 't27', date: '2026-11-17', desc: 'Dentist copay — Leo', cat: 'health', amount: -85.00 },
      { id: 't28', date: '2026-11-18', desc: 'School supplies', cat: 'kids', amount: -34.60 },
      { id: 't29', date: '2026-11-19', desc: 'Farmers market', cat: 'groceries', amount: -41.10 },
      { id: 't30', date: '2026-11-19', desc: 'Light bulbs & batteries', cat: 'household', amount: -21.40 },
      { id: 't31', date: '2026-11-20', desc: 'Gas bill', cat: 'utilities', amount: -58.60 },
      { id: 't32', date: '2026-11-21', desc: 'Metro passes — Maya & Daniel', cat: 'transport', amount: -68.00 },
      { id: 't33', date: '2026-11-21', desc: 'Board game — family night', cat: 'entertainment', amount: -27.50 },
      { id: 't34', date: '2026-11-22', desc: 'GreenMart weekly shop', cat: 'groceries', amount: -104.55 },
      { id: 't35', date: '2026-11-23', desc: 'Dinner at Bistro Lumen', cat: 'dining', amount: -71.20 },
      { id: 't36', date: '2026-11-24', desc: 'Fuel — Route 9 station', cat: 'transport', amount: -44.00 },
      { id: 't37', date: '2026-11-25', desc: 'Corner grocer', cat: 'groceries', amount: -47.80 }
    ],
    budgets: [
      { cat: 'housing', planned: 1850 },
      { cat: 'groceries', planned: 720 },
      { cat: 'utilities', planned: 310 },
      { cat: 'transport', planned: 340 },
      { cat: 'dining', planned: 220 },
      { cat: 'kids', planned: 260 },
      { cat: 'health', planned: 180 },
      { cat: 'entertainment', planned: 150 },
      { cat: 'clothing', planned: 120 },
      { cat: 'household', planned: 140 }
    ],
    goals: [
      { id: 'g1', name: 'Emergency fund', note: 'Six months of essentials, kept in a separate savings account.', target: 6000, saved: 4350 },
      { id: 'g2', name: 'Summer trip — coast', note: 'Two weeks by the coast in July 2027, including the train.', target: 2400, saved: 1150 },
      { id: 'g3', name: 'New sofa', note: 'Replace the ten-year-old sofa before the holidays.', target: 1200, saved: 640 },
      { id: 'g4', name: 'Kids’ college fund', note: 'Monthly deposit on top of the regular savings transfer.', target: 10000, saved: 2300 }
    ],
    bills: [
      { id: 'b01', name: 'Rent — Maple Street', amount: 1850.00, due: '2026-11-01', paid: true },
      { id: 'b02', name: 'Electric — City Power', amount: 142.90, due: '2026-11-03', paid: true },
      { id: 'b03', name: 'Water', amount: 46.20, due: '2026-11-06', paid: true },
      { id: 'b04', name: 'Metro passes', amount: 68.00, due: '2026-11-09', paid: true },
      { id: 'b05', name: 'Streaming — films & shows', amount: 15.99, due: '2026-11-09', paid: true },
      { id: 'b06', name: 'Internet — Fiber 300', amount: 79.00, due: '2026-11-10', paid: true },
      { id: 'b07', name: 'Piano lessons — Sofia', amount: 120.00, due: '2026-11-11', paid: true },
      { id: 'b08', name: 'Gas bill', amount: 58.60, due: '2026-11-20', paid: true },
      { id: 'b09', name: 'Phone — family plan', amount: 85.00, due: '2026-11-28', paid: false },
      { id: 'b10', name: 'Gym — Riverside', amount: 42.00, due: '2026-11-30', paid: false },
      { id: 'b11', name: 'Home insurance', amount: 96.00, due: '2026-12-01', paid: false }
    ],
    history: [
      { month: 'Sep 2026', income: 7100, spending: 4280, saved: 800 },
      { month: 'Oct 2026', income: 6950, spending: 4410, saved: 800 },
      { month: 'Nov 2026', income: 7200, spending: 3862, saved: 800 }
    ]
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && Array.isArray(data.transactions)) return data;
      }
    } catch (e) { /* private mode or no storage: fall through to seed */ }
    return clone(SEED);
  }

  function save(data) {
    try { window.localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
  }

  function category(id) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i];
    return { id: id, label: id, color: '#6b7268' };
  }

  function spentByCategory(data, catId) {
    var sum = 0;
    data.transactions.forEach(function (t) {
      if (t.cat === catId && t.amount < 0) sum += -t.amount;
    });
    return sum;
  }

  function incomeTotal(data) {
    var sum = 0;
    data.transactions.forEach(function (t) { if (t.amount > 0) sum += t.amount; });
    return sum;
  }

  function spendingTotal(data) {
    var sum = 0;
    data.transactions.forEach(function (t) {
      if (t.amount < 0 && t.cat !== 'savings') sum += -t.amount;
    });
    return sum;
  }

  function savingsTotal(data) {
    var sum = 0;
    data.transactions.forEach(function (t) {
      if (t.cat === 'savings' && t.amount < 0) sum += -t.amount;
    });
    return sum;
  }

  window.HearthData = {
    CATEGORIES: CATEGORIES,
    load: load,
    save: save,
    category: category,
    spentByCategory: spentByCategory,
    incomeTotal: incomeTotal,
    spendingTotal: spendingTotal,
    savingsTotal: savingsTotal
  };
})();
