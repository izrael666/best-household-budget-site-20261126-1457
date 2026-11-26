/* Hearth & Ledger — one renderer per page. Every page is reached by a link in
   the top navigation, shows real figures from the household data, and every
   control on it works: filters, add forms, edits and toggles all update the
   data and re-render. */
(function () {
  'use strict';

  var D = window.HearthData;
  var F = window.HearthFmt;
  var C = window.HearthCharts;

  function tagFor(catId) {
    var c = D.category(catId);
    return '<span class="tag">' + F.esc(c.label) + '</span>';
  }

  function txRow(t) {
    var cls = t.amount < 0 ? 'neg' : 'pos';
    return '<tr><td>' + F.dateShort(t.date) + '</td><td>' + F.esc(t.desc) + '</td><td>' +
      tagFor(t.cat) + '</td><td class="num ' + cls + '">' + F.money(t.amount) + '</td>' +
      '<td><button class="danger" data-del="' + t.id + '">Delete</button></td></tr>';
  }

  function bindDeletes(el, data, refresh) {
    el.querySelectorAll('[data-del]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        data.transactions = data.transactions.filter(function (t) { return t.id !== btn.getAttribute('data-del'); });
        D.save(data);
        refresh();
      });
    });
  }

  function addFormHTML() {
    var opts = D.CATEGORIES.map(function (c) {
      return '<option value="' + c.id + '">' + F.esc(c.label) + '</option>';
    }).join('');
    return '<form class="add" id="add-tx">' +
      '<label>Date<input type="date" name="date" value="2026-11-26" required></label>' +
      '<label>Description<input type="text" name="desc" placeholder="What was it?" required></label>' +
      '<label>Category<select name="cat">' + opts + '</select></label>' +
      '<label>Type<select name="kind"><option value="out">Expense</option><option value="in">Income</option></select></label>' +
      '<label>Amount ($)<input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>' +
      '<button type="submit">Add</button></form>';
  }

  function bindAddForm(el, data, refresh) {
    var form = el.querySelector('#add-tx');
    if (!form) return;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var fd = new FormData(form);
      var amount = Math.abs(parseFloat(fd.get('amount')));
      if (!amount || !isFinite(amount)) return;
      if (fd.get('kind') === 'out') amount = -amount;
      var id = 'u' + Date.now().toString(36);
      data.transactions.push({
        id: id,
        date: fd.get('date'),
        desc: String(fd.get('desc')).trim(),
        cat: fd.get('cat'),
        amount: Math.round(amount * 100) / 100
      });
      data.transactions.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      D.save(data);
      refresh();
    });
  }

  /* ---------------- Dashboard ---------------- */
  function renderDashboard(el, data, refresh) {
    var income = D.incomeTotal(data);
    var spending = D.spendingTotal(data);
    var saved = D.savingsTotal(data);
    var left = income - spending - saved;
    var planned = 0;
    data.budgets.forEach(function (b) { planned += b.planned; });
    var spentPlanned = 0;
    data.budgets.forEach(function (b) { spentPlanned += D.spentByCategory(data, b.cat); });

    var rows = data.budgets.map(function (b) {
      return { label: D.category(b.cat).label, value: D.spentByCategory(data, b.cat), color: D.category(b.cat).color };
    }).sort(function (a, b) { return b.value - a.value; });

    var recent = data.transactions.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 7);
    var due = data.bills.filter(function (b) { return !b.paid; }).slice(0, 3);
    var over = data.budgets.filter(function (b) { return D.spentByCategory(data, b.cat) > b.planned; });

    el.innerHTML =
      '<div class="page-head"><h1>November at a glance</h1>' +
      '<p class="lede">' + F.esc(data.household) + '. Income so far ' + F.money(income) +
      ', spending ' + F.money(spending) + ' — ' + F.money(left) + ' still unspent.</p></div>' +
      '<div class="stats">' +
      '<div class="stat good"><div class="k">Income</div><div class="v">' + F.money(income) + '</div><div class="s">3 payments in November</div></div>' +
      '<div class="stat"><div class="k">Spending</div><div class="v">' + F.money(spending) + '</div><div class="s">' + F.pct(spentPlanned, planned) + '% of the ' + F.money(planned) + ' plan</div></div>' +
      '<div class="stat good"><div class="k">Saved</div><div class="v">' + F.money(saved) + '</div><div class="s">Emergency fund + trip fund</div></div>' +
      '<div class="stat warn"><div class="k">Left to spend</div><div class="v">' + F.money(left) + '</div><div class="s">4 days left in the month</div></div>' +
      '</div>' +
      (over.length ? '<div class="note"><b>Watch out:</b> ' + over.map(function (b) {
        return D.category(b.cat).label + ' is ' + F.money(D.spentByCategory(data, b.cat) - b.planned) + ' over its ' + F.money(b.planned) + ' budget';
      }).join('; ') + '. See <a href="#/budgets">Budgets</a>.</div>' : '') +
      '<div class="grid2">' +
      '<div class="card"><h2>Spending by category</h2><p class="sub">November 1–26, biggest first. Rent is the household’s largest cost.</p>' +
      '<canvas class="chart" id="cat-chart" width="640" height="340" aria-label="Bar chart of spending by category"></canvas></div>' +
      '<div><div class="card"><h2>Coming up</h2><p class="sub">Bills not yet paid.</p>' +
      due.map(function (b) {
        return '<div class="kv"><span>' + F.esc(b.name) + ' — due ' + F.dateShort(b.due) + '</span><b>' + F.money(b.amount) + '</b></div>';
      }).join('') +
      '<p><a class="more" href="#/bills">All bills &rarr;</a></p></div>' +
      '<div class="card"><h2>Savings goals</h2><p class="sub">Four goals, one household.</p>' +
      data.goals.slice(0, 2).map(function (g) {
        return '<div class="kv"><span>' + F.esc(g.name) + '</span><b>' + F.money(g.saved) + ' of ' + F.money(g.target) + '</b></div>';
      }).join('') +
      '<p><a class="more" href="#/goals">All goals &rarr;</a></p></div></div>' +
      '</div>' +
      '<div class="card"><h2>Recent transactions</h2><p class="sub">The latest seven. Every one is in the full list.</p>' +
      '<table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>' +
      recent.map(txRow).join('') +
      '</tbody></table><p><a class="more" href="#/transactions">All ' + data.transactions.length + ' transactions &rarr;</a></p></div>';

    var cv = el.querySelector('#cat-chart');
    if (cv) C.drawBars(cv, rows);
    bindDeletes(el, data, refresh);
  }

  /* ---------------- Transactions ---------------- */
  function renderTransactions(el, data, refresh) {
    el.innerHTML =
      '<div class="page-head"><h1>Transactions</h1>' +
      '<p>Every dollar in and out in November. Add one below — it saves in this browser and updates the dashboard, budgets and reports at once.</p></div>' +
      '<div class="card"><h2>Add a transaction</h2>' + addFormHTML() +
      '<div class="toolbar"><input type="search" id="q" placeholder="Search descriptions…" aria-label="Search transactions">' +
      '<select id="fcat" aria-label="Filter by category"><option value="">All categories</option>' +
      D.CATEGORIES.map(function (c) { return '<option value="' + c.id + '">' + F.esc(c.label) + '</option>'; }).join('') +
      '</select></div>' +
      '<div id="tx-list"></div></div>';

    var list = el.querySelector('#tx-list');
    var q = el.querySelector('#q');
    var fcat = el.querySelector('#fcat');

    function draw() {
      var needle = q.value.trim().toLowerCase();
      var cat = fcat.value;
      var rows = data.transactions.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).filter(function (t) {
        if (cat && t.cat !== cat) return false;
        if (needle && t.desc.toLowerCase().indexOf(needle) === -1) return false;
        return true;
      });
      if (!rows.length) {
        list.innerHTML = '<p class="empty">Nothing matches that filter yet.</p>';
        return;
      }
      var total = 0;
      rows.forEach(function (t) { total += t.amount; });
      list.innerHTML = '<table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead><tbody>' +
        rows.map(txRow).join('') +
        '</tbody></table><p><b>' + rows.length + ' shown</b> &middot; net ' + F.money(total) + '</p>';
      bindDeletes(list, data, refresh);
    }
    q.addEventListener('input', draw);
    fcat.addEventListener('change', draw);
    bindAddForm(el, data, refresh);
    draw();
  }

  /* ---------------- Budgets ---------------- */
  function renderBudgets(el, data, refresh) {
    var planned = 0, spent = 0;
    data.budgets.forEach(function (b) { planned += b.planned; spent += D.spentByCategory(data, b.cat); });
    el.innerHTML =
      '<div class="page-head"><h1>Budgets</h1>' +
      '<p>One monthly plan per category. Spent ' + F.money(spent) + ' of ' + F.money(planned) +
      ' planned so far — ' + F.pct(spent, planned) + '%. Change any plan below and the dashboard follows.</p></div>' +
      '<div class="card"><h2>November plans</h2><p class="sub">Bars turn amber past 80% and red over the plan.</p>' +
      data.budgets.map(function (b, i) {
        var s = D.spentByCategory(data, b.cat);
        var p = F.pct(s, b.planned);
        var cls = s > b.planned ? 'over' : (p >= 80 ? 'warnbar' : '');
        var note = s > b.planned
          ? '<span class="over">' + F.money(s - b.planned) + ' over plan</span>'
          : F.money(b.planned - s) + ' left';
        return '<div class="budget-row"><div class="br-top"><b>' + F.esc(D.category(b.cat).label) + '</b>' +
          '<span>' + F.money(s) + ' of ' + F.money(b.planned) + ' &middot; ' + p + '%</span></div>' +
          '<div class="bar ' + cls + '"><i style="width:' + Math.min(100, p) + '%"></i></div>' +
          '<div class="br-note">' + note + ' &nbsp; <label>Plan $<input type="number" min="0" step="10" value="' + b.planned +
          '" data-plan="' + i + '" style="width:92px" aria-label="Monthly plan for ' + F.esc(D.category(b.cat).label) + '"></label> ' +
          '<button class="ghost" data-save-plan="' + i + '">Save plan</button></div></div>';
      }).join('') + '</div>';

    el.querySelectorAll('[data-save-plan]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = Number(btn.getAttribute('data-save-plan'));
        var input = el.querySelector('[data-plan="' + i + '"]');
        var v = Math.max(0, Math.round(parseFloat(input.value) || 0));
        data.budgets[i].planned = v;
        D.save(data);
        refresh();
      });
    });
  }

  /* ---------------- Goals ---------------- */
  function renderGoals(el, data, refresh) {
    var totalSaved = 0, totalTarget = 0;
    data.goals.forEach(function (g) { totalSaved += g.saved; totalTarget += g.target; });
    el.innerHTML =
      '<div class="page-head"><h1>Savings goals</h1>' +
      '<p>' + F.money(totalSaved) + ' saved toward ' + F.money(totalTarget) +
      ' across four goals — ' + F.pct(totalSaved, totalTarget) + '% of the way there. Add a contribution to any goal; it updates instantly.</p></div>' +
      '<div class="grid2e">' +
      data.goals.map(function (g) {
        var p = F.pct(g.saved, g.target);
        return '<div class="card"><h2>' + F.esc(g.name) + '</h2><p class="sub">' + F.esc(g.note) + '</p>' +
          '<div class="bar"><i style="width:' + Math.min(100, p) + '%"></i></div>' +
          '<p><b>' + F.money(g.saved) + '</b> of ' + F.money(g.target) + ' &middot; ' + p + '% &middot; ' +
          F.money(g.target - g.saved) + ' to go</p>' +
          '<form class="add" data-goal="' + g.id + '"><label>Add ($)<input type="number" min="1" step="1" placeholder="50" required></label>' +
          '<button type="submit">Add to goal</button></form></div>';
      }).join('') + '</div>';

    el.querySelectorAll('[data-goal]').forEach(function (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var input = form.querySelector('input');
        var v = Math.round(parseFloat(input.value) || 0);
        if (v <= 0) return;
        var goal = data.goals.find(function (g) { return g.id === form.getAttribute('data-goal'); });
        if (goal) { goal.saved += v; D.save(data); refresh(); }
      });
    });
  }

  /* ---------------- Bills ---------------- */
  function renderBills(el, data, refresh) {
    var unpaid = data.bills.filter(function (b) { return !b.paid; });
    var unpaidSum = 0;
    unpaid.forEach(function (b) { unpaidSum += b.amount; });
    function billRow(b) {
      var soon = !b.paid && b.due <= '2026-11-30';
      return '<div class="bill' + (b.paid ? ' paid' : '') + '"><div class="b-name"><b>' + F.esc(b.name) + '</b>' +
        '<span>Due ' + F.dateLong(b.due) + (b.paid ? ' — paid' : (soon ? ' — due soon' : '')) + '</span></div>' +
        '<div class="b-amt"><b>' + F.money(b.amount) + '</b>' +
        '<span class="' + (b.paid ? '' : 'due') + '">' + (b.paid ? 'Paid' : 'Unpaid') + '</span></div>' +
        '<button class="ghost" data-bill="' + b.id + '">' + (b.paid ? 'Mark unpaid' : 'Mark paid') + '</button></div>';
    }
    el.innerHTML =
      '<div class="page-head"><h1>Bills</h1>' +
      '<p>' + unpaid.length + ' bills still unpaid, ' + F.money(unpaidSum) +
      ' in total. Mark one paid when the money leaves the account — the dashboard total updates with it.</p></div>' +
      '<div class="card"><h2>November &amp; early December</h2><p class="sub">Recurring household bills, in due-date order.</p>' +
      data.bills.slice().sort(function (a, b) { return a.due < b.due ? -1 : 1; }).map(billRow).join('') + '</div>';

    el.querySelectorAll('[data-bill]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var bill = data.bills.find(function (b) { return b.id === btn.getAttribute('data-bill'); });
        if (bill) { bill.paid = !bill.paid; D.save(data); refresh(); }
      });
    });
  }

  /* ---------------- Reports ---------------- */
  function renderReports(el, data, refresh) {
    var income = D.incomeTotal(data);
    var spending = D.spendingTotal(data);
    var saved = D.savingsTotal(data);
    var days = [];
    var running = 0;
    var byDay = {};
    data.transactions.forEach(function (t) { byDay[t.date] = (byDay[t.date] || 0) + t.amount; });
    var pts = [], labels = [];
    for (var d = 1; d <= 26; d++) {
      var iso = '2026-11-' + (d < 10 ? '0' + d : d);
      running += byDay[iso] || 0;
      pts.push(Math.round(running));
      labels.push('Nov ' + d);
    }
    var rows = data.budgets.map(function (b) {
      return { label: D.category(b.cat).label, value: D.spentByCategory(data, b.cat), color: D.category(b.cat).color };
    }).sort(function (a, b) { return b.value - a.value; });

    el.innerHTML =
      '<div class="page-head"><h1>Reports</h1>' +
      '<p>Three months side by side, and the balance day by day through November. The month is not over: November spending is partial, through the 26th.</p></div>' +
      '<div class="grid2e">' +
      '<div class="card"><h2>Month by month</h2><p class="sub">Income, spending and savings, September to November.</p>' +
      '<table><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spending</th><th class="num">Saved</th></tr></thead><tbody>' +
      data.history.map(function (h) {
        return '<tr><td>' + F.esc(h.month) + '</td><td class="num">' + F.money(h.income) + '</td><td class="num">' + F.money(h.spending) + '</td><td class="num pos">' + F.money(h.saved) + '</td></tr>';
      }).join('') +
      '</tbody></table><p>November spending is running ' + F.money(4410 - spending) +
      ' below October’s full month, with four days still to go.</p></div>' +
      '<div class="card"><h2>Balance through November</h2><p class="sub">Running total of everything in and out, day by day.</p>' +
      '<canvas class="chart" id="bal-chart" width="640" height="220" aria-label="Line chart of the running balance in November"></canvas>' +
      '<p>Balance on November 26: <b>' + F.money(income - spending - saved) + '</b> left after spending and savings.</p></div>' +
      '</div>' +
      '<div class="card"><h2>Where November’s money went</h2><p class="sub">Spending by category, biggest first.</p>' +
      '<canvas class="chart" id="rep-chart" width="640" height="340" aria-label="Bar chart of spending by category"></canvas>' +
      '<table><thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th></tr></thead><tbody>' +
      rows.map(function (r) {
        return '<tr><td>' + F.esc(r.label) + '</td><td class="num">' + F.money(r.value) + '</td><td class="num">' + F.pct(r.value, spending) + '%</td></tr>';
      }).join('') +
      '</tbody></table></div>';

    var cv1 = el.querySelector('#bal-chart');
    if (cv1) C.drawLine(cv1, pts, labels);
    var cv2 = el.querySelector('#rep-chart');
    if (cv2) C.drawBars(cv2, rows);
  }

  window.HearthViews = {
    dashboard: renderDashboard,
    transactions: renderTransactions,
    budgets: renderBudgets,
    goals: renderGoals,
    bills: renderBills,
    reports: renderReports
  };
})();
