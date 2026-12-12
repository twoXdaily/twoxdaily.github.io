/* twoXdaily website: the phone menu, the viewer's own stream time, hiding streams that have passed, greying out aired streams in the season list,
   and the Waggle page's comb.
   No tracking, no cookies, nothing sent anywhere. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* Phone menu (PhoneNav): MENU / CLOSE toggle. */
  var nav = document.querySelector('.site-nav');
  var toggle = nav && nav.querySelector('.tx-nav__toggle');
  if (toggle) {
    var label = toggle.querySelector('.tx-nav__label');
    toggle.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    });
  }

  /* Up next (UpNext): drop streams that ended (4 hours after the start), so an old date never shows. */
  var rows = Array.prototype.slice.call(document.querySelectorAll('.tx-upnext__row'));
  if (rows.length) {
    var now = Date.now();
    var upcoming = rows.filter(function (row) {
      var t = row.querySelector('time[datetime]');
      var start = t ? Date.parse(t.getAttribute('datetime')) : NaN;
      var past = !isNaN(start) && now > start + 4 * 60 * 60 * 1000;
      if (past) row.hidden = true;
      return !past;
    });
    var empty = document.querySelector('[data-upnext-empty]');
    if (!upcoming.length && empty) {
      empty.hidden = false;
      var list = document.querySelector('.tx-upnext');
      if (list) list.hidden = true;
    }
    showLocalTime(upcoming);
  }

  /* Season (Season): grey out streams that have aired (4 hours after the start). Days off keep their own look. */
  var aired = Date.now() - 4 * 60 * 60 * 1000;
  Array.prototype.forEach.call(document.querySelectorAll('.tx-season__stream'), function (stream) {
    if (stream.classList.contains('tx-season__stream--off')) return;
    var t = stream.querySelector('time[datetime]');
    var start = t ? Date.parse(t.getAttribute('datetime')) : NaN;
    if (!isNaN(start) && start < aired) stream.classList.add('tx-season__stream--done');
  });

  /* The Waggle page (Waggle): the games in obs/waggle-games.js as honeycomb cells, the same pointy-top hexes as the stream
     scene (height = width x 1.1547, rows 0.75 x height apart, every other row shifted half a cell), sized to fit the page. */
  var comb = document.querySelector('[data-comb]');
  if (comb && window.txWaggleGames) {
    var seen = {};
    var games = String(window.txWaggleGames).split(/\r?\n/).map(function (s) { return s.trim(); }).filter(function (s) {
      if (!s || s.indexOf('//') === 0 || seen[s.toLowerCase()]) return false;
      seen[s.toLowerCase()] = true;
      return true;
    }).slice(0, 22);
    var count = document.querySelector('[data-comb-count]');
    if (count) count.textContent = games.length + (games.length === 1 ? ' game' : ' games') + ' in the comb \u00B7 every cell has the same chance';
    var cells = games.map(function (g) {
      var li = document.createElement('li');
      li.className = 'tx-waggle__cell';
      var name = document.createElement('span');
      name.className = 'tx-waggle__name';
      name.textContent = g;
      li.appendChild(name);
      comb.appendChild(li);
      return { el: li, name: name };
    });
    var layoutComb = function () {
      var W = comb.clientWidth, n = cells.length;
      if (!W || !n) return;
      // Up to 5 across (3 on tablets, 2 on phones), or one fewer when that fills the last row better (12 games: 4 + 4 + 4).
      var most = Math.min(n, W >= 900 ? 5 : W >= 560 ? 3 : 2), cols = most;
      var gap = function (c) { return (c - n % c) % c; };
      if (most > 2 && gap(most - 1) < gap(most)) cols = most - 1;
      var rows = Math.ceil(n / cols);
      var w = Math.min(210, W / (cols + (rows > 1 ? 0.5 : 0)));
      var h = w * 1.1547;
      // Center the comb by the cells' outer edges, since a half-shifted row can stick out past the first.
      var minX = Infinity, maxX = 0;
      for (var rr = 0, left = n; rr < rows; rr++) {
        var c2 = Math.min(cols, left), s2 = Math.floor((cols - c2) / 2), shift = rr % 2 ? w / 2 : 0;
        minX = Math.min(minX, s2 * w + shift);
        maxX = Math.max(maxX, (s2 + c2) * w + shift);
        left -= c2;
      }
      var ox = (W - (maxX - minX)) / 2 - minX, i = 0;
      comb.style.height = Math.ceil(h + (rows - 1) * 0.75 * h) + 'px';
      for (var r = 0; r < rows; r++) {
        var inRow = Math.min(cols, n - i), start = Math.floor((cols - inRow) / 2);
        for (var k = 0; k < inRow; k++, i++) {
          var x = ox + (start + k) * w + (r % 2 ? w / 2 : 0), y = r * 0.75 * h;
          var c = cells[i], size = Math.max(13, Math.min(22, w * 0.105));
          c.cx = x + w / 2; c.cy = y + h / 2; c.w = w;
          c.el.style.cssText = 'left:' + (x + w * 0.03) + 'px;top:' + (y + h * 0.03) + 'px;width:' + (w * 0.94) + 'px;height:' + (h * 0.94) + 'px;font-size:' + size + 'px;';
          var maxW = w * 0.94 * 0.74, maxH = h * 0.94 * 0.46;
          c.name.style.display = 'block';
          c.name.style.maxWidth = maxW + 'px';
          while (size > 12 && (c.name.scrollWidth > maxW + 1 || c.name.offsetHeight > maxH)) {
            size -= 1;
            c.el.style.fontSize = size + 'px';
          }
        }
      }
    };
    layoutComb();
    window.addEventListener('resize', layoutComb);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutComb);
    tryWaggle(comb, cells, games);
  }

  /* Try the Waggle (Sarah, Dec 12, 2026): runs the comb in the browser, just for fun, the same way as the stream scene:
     the game is drawn first (every cell has the same chance), then 22 hops are worked out backward from it, so they're only
     the show. Lands on two. No sound; no hops for reduced motion. */
  function tryWaggle(comb, cells, games) {
    var row = document.querySelector('[data-comb-try-row]');
    var btn = document.querySelector('[data-comb-try]');
    var status = document.querySelector('[data-comb-status]');
    var box = document.querySelector('[data-comb-picks]');
    if (!row || !btn || !status || !box || cells.length < 2) return;
    row.hidden = false;
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var HOPS = 22, running = false, picked = [];
    function draw(n) {
      if (window.crypto && window.crypto.getRandomValues) {
        var a = new Uint32Array(1), lim = Math.floor(4294967296 / n) * n;
        do { window.crypto.getRandomValues(a); } while (a[0] >= lim);
        return a[0] % n;
      }
      return Math.floor(Math.random() * n);
    }
    function neighbors() {
      cells.forEach(function (a, ai) {
        a.nb = [];
        cells.forEach(function (b, bi) { if (ai !== bi && Math.hypot(a.cx - b.cx, a.cy - b.cy) < a.w * 1.1) a.nb.push(bi); });
      });
    }
    function walkTo(target, avoid) {
      var path = [target], prev = -1, cur = target;
      for (var s = 1; s < HOPS; s++) {
        var nb = cells[cur].nb.filter(function (j) { return avoid.indexOf(j) < 0; });
        var opts = nb.filter(function (j) { return j !== prev; });
        if (!opts.length) opts = nb;
        if (!opts.length) opts = cells.map(function (c, j) { return j; }).filter(function (j) { return avoid.indexOf(j) < 0 && j !== cur; });
        if (!opts.length) opts = [cur];
        var next = opts[draw(opts.length)];
        prev = cur; cur = next; path.push(cur);
      }
      return path.reverse();
    }
    function clearHops() { cells.forEach(function (c) { c.el.classList.remove('tx-waggle__cell--hop'); }); }
    function clearAll() {
      cells.forEach(function (c) {
        c.el.classList.remove('tx-waggle__cell--hop', 'tx-waggle__cell--picked', 'tx-waggle__cell--waggle');
        var num = c.el.querySelector('.tx-waggle__num');
        if (num) num.parentNode.removeChild(num);
      });
      comb.classList.remove('tx-waggle--done');
    }
    function land(t, k) {
      var c = cells[t];
      clearHops();
      picked.push(t);
      c.el.classList.add('tx-waggle__cell--picked');
      var num = document.createElement('span');
      num.className = 'tx-waggle__num';
      num.textContent = String(k + 1);
      c.el.insertBefore(num, c.name);
      if (!still) {
        c.el.classList.add('tx-waggle__cell--waggle');
        setTimeout(function () { c.el.classList.remove('tx-waggle__cell--waggle'); }, 620);
      }
    }
    function runPick(k, done) {
      status.textContent = 'Waggling \u00B7 pick ' + (k + 1) + ' of 2';
      var avail = cells.map(function (c, i) { return i; }).filter(function (i) { return picked.indexOf(i) < 0; });
      var target = avail[draw(avail.length)];
      if (still) { land(target, k); setTimeout(done, 300); return; }
      var path = walkTo(target, picked), i = 0;
      (function step() {
        clearHops();
        cells[path[i]].el.classList.add('tx-waggle__cell--hop');
        if (i === path.length - 1) { setTimeout(function () { land(target, k); setTimeout(done, 1000); }, 160); return; }
        var d = 55 + 465 * Math.pow(i / (path.length - 1), 2.2);
        i += 1;
        setTimeout(step, d);
      })();
    }
    function showPicks() {
      comb.classList.add('tx-waggle--done');
      status.textContent = '';
      box.textContent = '';
      var pair = document.createElement('div');
      pair.className = 'site-comb__pair';
      picked.forEach(function (t, k) {
        var r = document.createElement('div'), n = document.createElement('span'), p = document.createElement('p');
        r.className = 'tx-waggle-pick';
        n.className = 'tx-waggle-pick__num';
        n.textContent = String(k + 1);
        p.className = 'tx-waggle-pick__name';
        p.textContent = games[t];
        r.appendChild(n); r.appendChild(p); pair.appendChild(r);
      });
      var line = document.createElement('p');
      line.className = 'site-comb__line';
      line.textContent = 'On stream, the hive picks one of these two in chat.';
      box.appendChild(pair);
      box.appendChild(line);
      box.hidden = false;
    }
    btn.addEventListener('click', function () {
      if (running) return;
      running = true;
      btn.setAttribute('aria-disabled', 'true');
      picked = [];
      clearAll();
      box.hidden = true;
      neighbors();
      runPick(0, function () {
        runPick(1, function () {
          showPicks();
          btn.textContent = 'Try again';
          btn.removeAttribute('aria-disabled');
          running = false;
        });
      });
    });
  }

  /* The viewer's own time for the next streams, worked out from their real dates so daylight saving is right. */
  function showLocalTime(upcoming) {
    var same = document.querySelector('[data-local-same]');
    var other = document.querySelector('[data-local-other]');
    if (!same || !other || !upcoming.length) return;
    try {
      var dates = upcoming.map(function (row) {
        return new Date(row.querySelector('time[datetime]').getAttribute('datetime'));
      });
      var fmtTime = function (d, zone) {
        var o = { hour: 'numeric', minute: '2-digit', timeZoneName: 'short' };
        if (zone) o.timeZone = zone;
        return new Intl.DateTimeFormat('en-US', o).format(d).replace(':00', '');
      };
      var fmtDay = function (d) { return new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(d); };
      var mine = fmtTime(dates[0]);
      var central = fmtTime(dates[0], 'America/Chicago');
      if (mine === central) {
        same.hidden = false;
        return;
      }
      var days = [];
      dates.forEach(function (d) { var name = fmtDay(d) + 's'; if (days.indexOf(name) < 0) days.push(name); });
      other.querySelector('[data-local-days]').textContent = days.join(' and ');
      other.querySelector('[data-local-time]').textContent = mine;
      other.hidden = false;
    } catch (e) {
      same.hidden = false;
      same.textContent = 'All times are Central (CT).';
    }
  }
})();
