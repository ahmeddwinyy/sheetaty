(function () {
  var form = document.getElementById('tool');
  var copyBtn0 = document.getElementById('copyMsg');
  if (copyBtn0) { copyBtn0.addEventListener('click', function () { var t = document.getElementById('orderMsg').textContent; navigator.clipboard.writeText(t).then(function(){ copyBtn0.textContent = 'اتنسخت ✓'; setTimeout(function(){ copyBtn0.textContent = 'انسخ الرسالة'; }, 1800); }); }); }
  if (!form) return;
  var area = document.getElementById('preview');
  var box = document.getElementById('sheets');
  var letterSel = document.getElementById('letter');
  var modeSel = document.getElementById('mode');
  var state = { start: 0, letter: 'auto' };

  Sheet.AR.forEach(function (l, i) {
    var o = document.createElement('option');
    o.value = i; o.textContent = l[0] + ' — ' + l[1];
    letterSel.appendChild(o);
  });

  function fit() {
    var w = box.clientWidth || box.parentNode.clientWidth;
    var z = Math.min(1, (w - 8) / 794);
    Array.prototype.forEach.call(box.querySelectorAll('.sheet'), function (s) {
      s.style.zoom = z;
    });
  }

  function render(reset) {
    var level = document.getElementById('level').value;
    var mode = modeSel.value;
    var pages = parseInt(document.getElementById('pages').value, 10);
    var name = document.getElementById('child').value.trim();
    var chosen = letterSel.value;
    var start = 0;
    if (mode === 'letters' && chosen !== 'auto') {
      var list = Sheet.seq(level);
      var pos = list.indexOf(parseInt(chosen, 10));
      start = pos >= 0 ? pos : 0;
    } else if (!reset) {
      start = state.start;
    }
    var opt = { level: level, mode: mode, pages: pages, startIndex: start };
    var html = Sheet.buildPages(opt).map(function (body, i) {
      return '<div class="sheet">' +
        Sheet.header(name, mode === 'numbers' ? 'الأرقام' : 'حرف ' + Sheet.AR[Sheet.seq(level)[(start + i) % Sheet.seq(level).length]][1],
          mode === 'numbers' ? 'تدريب على كتابة الأرقام' : 'تدريب على الكتابة والتتبع') +
        body + Sheet.footer(i + 1, pages) + '</div>';
    }).join('');
    box.innerHTML = html;
    area.classList.add('on');
    state.start = start + pages;
    fit();
    area.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function syncUrl(name, level, mode, pages, letter) {
    try {
      var q = '?n=' + encodeURIComponent(name) + '&lv=' + level + '&m=' + mode + '&p=' + pages + '&l=' + letter;
      history.replaceState(null, '', location.pathname + q);
    } catch (err) {}
  }
  function readParams() {
    var p = new URLSearchParams(location.search);
    if (!p.has('n') && !p.has('l') && !p.has('m')) return false;
    var n = p.get('n') || '';
    document.getElementById('child').value = n;
    if (p.get('lv')) document.getElementById('level').value = p.get('lv');
    if (p.get('m')) document.getElementById('mode').value = p.get('m');
    if (p.get('p')) document.getElementById('pages').value = p.get('p');
    if (p.get('l') && p.get('l') !== 'auto') letterSel.value = p.get('l');
    if (document.getElementById('mode').value === 'numbers') { letterSel.disabled = true; }
    render(true);
    return true;
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    state.start = 0;
    syncUrl(document.getElementById('child').value.trim(), document.getElementById('level').value,
            modeSel.value, document.getElementById('pages').value, letterSel.value);
    render(true);
  });
  document.getElementById('again').addEventListener('click', function () { render(false); });
  document.getElementById('print').addEventListener('click', function () { window.print(); });
  modeSel.addEventListener('change', function () {
    var isNum = modeSel.value === 'numbers';
    letterSel.disabled = isNum;
    letterSel.parentNode.style.opacity = isNum ? .45 : 1;
  });
  window.addEventListener('resize', fit);
  var share = document.getElementById('share');
  if (share) share.addEventListener('click', function () {
    var url = location.href;
    var nm = document.getElementById('child').value.trim();
    var msg = 'جرّبي دي — شيت تأسيس' + (nm ? ' باسم ' + nm : '') + ' جاهز للطباعة مجانًا وبدون تسجيل: ' + url;
    if (navigator.share) { navigator.share({ text: msg, url: url }).catch(function(){}); }
    else { window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank'); }
  });
  readParams();
  var copyBtn = document.getElementById('copyMsg');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var t = document.getElementById('orderMsg').textContent;
    navigator.clipboard.writeText(t).then(function () {
      copyBtn.textContent = 'اتنسخت ✓';
      setTimeout(function () { copyBtn.textContent = 'انسخ الرسالة'; }, 1800);
    });
  });
})();
