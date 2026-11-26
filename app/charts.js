/* Hearth & Ledger — canvas charts drawn with plain 2D canvas, no library.
   Both charts scale for high-density screens and label every value in text,
   so the figures are readable in a screenshot as well as on the page. */
(function () {
  'use strict';

  function setup(canvas, cssHeight) {
    var dpr = window.devicePixelRatio || 1;
    var w = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
    var h = cssHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.height = h + 'px';
    var ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.font = '12px -apple-system, "Segoe UI", Roboto, sans-serif';
    return { ctx: ctx, w: w, h: h };
  }

  /* Horizontal bars: one row per category, value at the end of each bar. */
  function drawBars(canvas, rows) {
    var padL = 108, padR = 64, padT = 8, rowH = 30;
    var h = padT + rows.length * rowH + 8;
    var s = setup(canvas, h);
    var ctx = s.ctx;
    var max = 0;
    rows.forEach(function (r) { if (r.value > max) max = r.value; });
    if (!max) max = 1;
    var barW = s.w - padL - padR;
    rows.forEach(function (r, i) {
      var y = padT + i * rowH;
      ctx.fillStyle = '#22312b';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(r.label, padL - 8, y + 10);
      ctx.fillStyle = '#eee7d6';
      ctx.fillRect(padL, y, barW, 16);
      var bw = Math.max(2, (r.value / max) * barW);
      ctx.fillStyle = r.color || '#1e5c46';
      ctx.fillRect(padL, y, bw, 16);
      ctx.fillStyle = '#22312b';
      ctx.textAlign = 'left';
      ctx.fillText('$' + Math.round(r.value), padL + bw + 6, y + 10);
    });
  }

  /* Line chart: balance over the days of the month, with a soft fill. */
  function drawLine(canvas, points, labels) {
    var padL = 52, padR = 14, padT = 14, padB = 26;
    var h = 220;
    var s = setup(canvas, h);
    var ctx = s.ctx;
    var min = Math.min.apply(null, points);
    var max = Math.max.apply(null, points);
    if (max === min) max = min + 1;
    var iw = s.w - padL - padR;
    var ih = h - padT - padB;
    function x(i) { return padL + (i / (points.length - 1)) * iw; }
    function y(v) { return padT + (1 - (v - min) / (max - min)) * ih; }
    ctx.strokeStyle = '#e4dccb';
    ctx.fillStyle = '#6b7268';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    [min, (min + max) / 2, max].forEach(function (v) {
      ctx.beginPath();
      ctx.moveTo(padL, y(v));
      ctx.lineTo(s.w - padR, y(v));
      ctx.stroke();
      ctx.fillText('$' + Math.round(v), padL - 6, y(v));
    });
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    labels.forEach(function (lab, i) {
      if (i % 5 !== 0) return;
      var tx = x(i);
      if (i === 0) { ctx.textAlign = 'left'; tx = padL; }
      else if (i === labels.length - 1) { ctx.textAlign = 'right'; tx = s.w - padR; }
      else ctx.textAlign = 'center';
      ctx.fillText(lab, tx, h - padB + 6);
    });
    ctx.beginPath();
    points.forEach(function (v, i) {
      if (i === 0) ctx.moveTo(x(i), y(v));
      else ctx.lineTo(x(i), y(v));
    });
    ctx.strokeStyle = '#1e5c46';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.lineTo(x(points.length - 1), padT + ih);
    ctx.lineTo(x(0), padT + ih);
    ctx.closePath();
    ctx.fillStyle = 'rgba(30, 92, 70, 0.10)';
    ctx.fill();
    points.forEach(function (v, i) {
      ctx.beginPath();
      ctx.arc(x(i), y(v), 3, 0, Math.PI * 2);
      ctx.fillStyle = '#1e5c46';
      ctx.fill();
    });
    ctx.lineWidth = 1;
  }

  window.HearthCharts = { drawBars: drawBars, drawLine: drawLine };
})();
