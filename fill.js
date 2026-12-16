(function () {
  var W = window.WEDDING || {};
  var get = function (path) { return path.split('.').reduce(function (o, k) { return o && o[k]; }, W); };
  document.querySelectorAll('[data-info]').forEach(function (el) {
    var v = get(el.getAttribute('data-info'));
    if (typeof v === 'string' && v.trim()) el.textContent = v.trim();
  });
  if (W.email && W.email.trim()) document.querySelectorAll('.rsvp-email').forEach(function (a) { a.textContent = W.email.trim(); a.href = 'mailto:' + W.email.trim(); });
  // Our Story chapters: every new line starts a new paragraph (blank lines are ignored)
  var story = W.story || {};
  document.querySelectorAll('[data-story]').forEach(function (box) {
    var text = story['chapter' + box.getAttribute('data-story')];
    if (typeof text !== 'string' || !text.trim()) return;
    var model = box.querySelector('p');
    var paras = text.split(/\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    box.innerHTML = '';
    paras.forEach(function (para, i) {
      var p = model ? model.cloneNode(false) : document.createElement('p');
      p.style.margin = i === paras.length - 1 ? '0' : '0 0 22px';
      p.textContent = para;
      box.appendChild(p);
    });
  });
  if (W.phone && W.phone.trim()) document.querySelectorAll('.rsvp-phone').forEach(function (a) { a.textContent = W.phone.trim(); a.href = 'tel:' + W.phone.replace(/[^0-9+]/g, ''); });
  var nums = document.querySelectorAll('.cd .cdn');
  var target = W.countdownTo ? new Date(W.countdownTo).getTime() : NaN;
  if (nums.length === 4 && !isNaN(target)) {
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    var tick = function () {
      var s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      nums[0].textContent = pad(Math.floor(s / 86400));
      nums[1].textContent = pad(Math.floor(s % 86400 / 3600));
      nums[2].textContent = pad(Math.floor(s % 3600 / 60));
      nums[3].textContent = pad(s % 60);
    };
    tick(); setInterval(tick, 1000);
  }
})();
