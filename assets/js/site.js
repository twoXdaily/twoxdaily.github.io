/* twoXdaily website: the phone menu, the viewer's own stream time, hiding streams that have passed, and greying out aired streams in the season list
   (with their Watch the replay links).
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

  /* Season (Season): grey out streams that have aired (4 hours after the start) and show their Watch the replay link,
     if the row has one waiting. Days off keep their own look. */
  var aired = Date.now() - 4 * 60 * 60 * 1000;
  Array.prototype.forEach.call(document.querySelectorAll('.tx-season__stream'), function (stream) {
    if (stream.classList.contains('tx-season__stream--off')) return;
    var t = stream.querySelector('time[datetime]');
    var start = t ? Date.parse(t.getAttribute('datetime')) : NaN;
    if (!isNaN(start) && start < aired) {
      stream.classList.add('tx-season__stream--done');
      var watch = stream.querySelector('.tx-season__watch');
      if (watch) watch.hidden = false;
    }
  });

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
