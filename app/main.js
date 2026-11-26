/* Hearth & Ledger — router and bootstrap. Hash routes only, so the whole site
   is static files: #/ dashboard, #/transactions, #/budgets, #/goals,
   #/bills, #/reports. Re-renders on every hash change and after every edit. */
(function () {
  'use strict';

  var D = window.HearthData;
  var V = window.HearthViews;

  var ROUTES = {
    '': 'dashboard',
    'transactions': 'transactions',
    'budgets': 'budgets',
    'goals': 'goals',
    'bills': 'bills',
    'reports': 'reports'
  };

  var data = D.load();
  var view = document.getElementById('view');

  function route() {
    var hash = window.location.hash || '#/';
    var key = hash.replace(/^#\/?/, '').split('/')[0];
    return ROUTES[key] || 'dashboard';
  }

  function render() {
    var name = route();
    var fn = V[name] || V.dashboard;
    fn(view, data, render);
    document.querySelectorAll('.mainnav a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === (name === 'dashboard' ? '' : name));
    });
    window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', render);
  render();
})();
