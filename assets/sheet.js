/* شيتاتي — محرك توليد أوراق العمل */
(function (global) {
  var AR = [
    ['أ','الألف','أسد',false],
    ['ب','الباء','بطة',true],
    ['ت','التاء','تفاح',true],
    ['ث','الثاء','ثعلب',true],
    ['ج','الجيم','جمل',true],
    ['ح','الحاء','حصان',true],
    ['خ','الخاء','خروف',true],
    ['د','الدال','ديك',false],
    ['ذ','الذال','ذئب',false],
    ['ر','الراء','رمان',false],
    ['ز','الزاي','زرافة',false],
    ['س','السين','سمكة',true],
    ['ش','الشين','شمس',true],
    ['ص','الصاد','صقر',true],
    ['ض','الضاد','ضفدع',true],
    ['ط','الطاء','طائرة',true],
    ['ظ','الظاء','ظرف',true],
    ['ع','العين','عنب',true],
    ['غ','الغين','غزال',true],
    ['ف','الفاء','فيل',true],
    ['ق','القاف','قمر',true],
    ['ك','الكاف','كتاب',true],
    ['ل','اللام','ليمون',true],
    ['م','الميم','موز',true],
    ['ن','النون','نحلة',true],
    ['ه','الهاء','هلال',true],
    ['و','الواو','وردة',false],
    ['ي','الياء','يد',true]
  ];
  var DIGITS = ['٠','١','٢','٣','٤','٥','٦','٧','٨','٩'];
  var NUMWORDS = ['','واحد','اثنان','ثلاثة','أربعة','خمسة','ستة','سبعة','ثمانية','تسعة','عشرة'];
  var LEVELS = {
    kg1: { label: 'KG1 — 3 إلى 4 سنين', digits: 5, order: [0,1,2,3,4,5,6] },
    kg2: { label: 'KG2 — 4 إلى 5 سنين', digits: 10, order: null },
    p1:  { label: 'أولى ابتدائي — 5 إلى 6 سنين', digits: 10, order: null }
  };

  function forms(i) {
    var ch = AR[i][0], joins = AR[i][3];
    // joining letters: real connected contexts. non-joining (ا د ذ ر ز و): a carrier
    // letter before them, because a bare tatweel reads as "ل".
    if (joins) {
      return { iso: ch, ini: ch + 'ـ', med: 'ـ' + ch + 'ـ', fin: 'ـ' + ch };
    }
    return { iso: ch, ini: ch, med: 'ب' + ch, fin: 'ب' + ch };
  }
  function seq(level) { var L = LEVELS[level] || LEVELS.kg2; return L.order || AR.map(function (_, i) { return i; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]; }); }
  function rep(str, n) { return new Array(n + 1).join(str); }
  function cells(list, cls) {
    return list.map(function (c) { return '<span class="' + (cls || 's-lch') + '">' + c + '</span>'; }).join('');
  }
  function rnd(seed, n, mod) {
    var out = [], s = seed * 7919 + 104729;
    for (var k = 0; k < n; k++) { s = (s * 1103515245 + 12345) % 2147483648; out.push(Math.abs(s) % mod); }
    return out;
  }
  function header(name, title, subtitle) {
    var nm = name ? '<span class="s-val">' + esc(name) + '</span>' : '<span class="s-dots"></span>';
    return '<div class="s-head">' +
        '<div class="s-name">اسم الطفل: ' + nm + '</div>' +
        '<div class="s-date">التاريخ: <span class="s-dots"></span></div>' +
      '</div>' +
      '<div class="s-title">' + title + (subtitle ? ' <span class="s-sub">' + subtitle + '</span>' : '') + '</div>';
  }
  function arNum(v) { return String(v).replace(/[0-9]/g, function (d) { return DIGITS[+d]; }); }
  function footer(page, total, show) {
    var num = (show === false) ? '' : ('صفحة ' + arNum(page) + (total ? ' من ' + arNum(total) : ''));
    return '<div class="s-foot"><span>شيتاتي · ahmeddwinyy.github.io/sheetaty</span>' +
      (num ? '<span>' + num + '</span>' : '') + '</div>';
  }

  function letterSheet(i, opt) {
    var f = forms(i), d = AR[i], L = LEVELS[opt.level] || LEVELS.kg2;
    var big = d[0], word = d[2];
    var pool = seq(opt.level);
    var picks = rnd(i + 3 + (opt.seed || 0), 22, pool.length);
    var game = picks.map(function (p, k) { return (k % 5 === 2) ? big : AR[pool[p]][0]; });
    var trace = cells([f.iso,f.iso,f.iso,f.iso,f.iso,f.iso,f.iso,f.iso]);
    var wtrace = cells([word,word,word,word,word]);
    return '' +
    '<div class="s-block s-a">' +
      '<div class="s-bigletter">' + big + '</div>' +
      '<div class="s-forms">' +
        '<div class="s-form"><div class="s-fch">' + f.iso + '</div><div class="s-flab">منفرد</div></div>' +
        '<div class="s-form"><div class="s-fch">' + f.ini + '</div><div class="s-flab">في أول الكلمة</div></div>' +
        '<div class="s-form"><div class="s-fch">' + f.med + '</div><div class="s-flab">في وسطها</div></div>' +
        '<div class="s-form"><div class="s-fch">' + f.fin + '</div><div class="s-flab">في آخرها</div></div>' +
      '</div>' +
    '</div>' +
    '<div class="s-block s-b">' +
      '<div class="s-lbl">١) تتبّع الحرف بالقلم — ابدأ من اليمين</div>' +
      '<div class="s-trace">' + trace + '</div>' +
      '<div class="s-trace">' + trace + '</div>' +
      '<div class="s-trace">' + trace + '</div>' +
      '<div class="s-lbl">٢) اكتب لوحدك</div>' +
      '<div class="s-trace s-empty"></div>' +
      '<div class="s-trace s-empty"></div>' +
    '</div>' +
    '<div class="s-block s-c">' +
      '<div class="s-lbl">٣) كلمة تبدأ بحرف ' + d[1] + ': <b>' + word + '</b> — تتبّع الكلمة</div>' +
      '<div class="s-trace s-wordtrace">' + wtrace + '</div>' +
      '<div class="s-trace s-wordtrace s-empty"></div>' +
    '</div>' +
    '<div class="s-block s-d">' +
      '<div class="s-lbl">٤) دوّر على حرف (' + big + ') وضع دائرة حوله</div>' +
      '<div class="s-grid">' + game.map(function (c) { return '<span class="s-cell">' + c + '</span>'; }).join('') + '</div>' +
      '<div class="s-countline">العدد: <span class="s-box"></span></div>' +
    '</div>';
  }

  function numberSheet(n, opt) {
    var dg = arNum(n), wd = NUMWORDS[n] || '';
    var trace = cells([dg,dg,dg,dg,dg,dg,dg,dg], 's-lch s-digit');
    var wtrace = cells([wd,wd,wd,wd], 's-lch s-word2');
    var dots = rep('<span class="s-dot"></span>', n);
    var items = '';
    for (var j = 0; j < 4; j++) {
      var cnt = Math.max(1, (n + j * 3) % 10 || 1);
      items += '<div class="s-numitem"><span class="s-dotsrow">' + rep('<span class="s-dot"></span>', cnt) +
        '</span><span class="s-wbox"></span></div>';
    }
    return '' +
      '<div class="s-block s-a">' +
        '<div class="s-bigletter s-bigdigit">' + dg + '</div>' +
        '<div class="s-numdots"><div class="s-lbl">عُدّ النقط واكتب الرقم في المربع</div>' +
        '<div class="s-dotsline">' + dots + '<span class="s-wbox s-wbox-lg"></span></div></div>' +
      '</div>' +
      '<div class="s-block s-b">' +
        '<div class="s-lbl">١) تتبّع الرقم بالقلم — ابدأ من اليمين</div>' +
        '<div class="s-trace">' + trace + '</div>' +
        '<div class="s-trace">' + trace + '</div>' +
        '<div class="s-trace">' + trace + '</div>' +
        '<div class="s-lbl">٢) اكتب لوحدك</div>' +
        '<div class="s-trace s-empty"></div>' +
        '<div class="s-trace s-empty"></div>' +
      '</div>' +
      '<div class="s-block s-c">' +
        '<div class="s-lbl">٣) عدّ النقط واكتب العدد الصحيح في المربع</div>' +
        '<div class="s-numgrid">' + items + '</div>' +
      '</div>' +
      '<div class="s-block s-d">' +
        '<div class="s-lbl">٤) اكتب الرقم بالحروف: <b>' + wd + '</b> — تتبّع الكلمة</div>' +
        '<div class="s-trace s-wordtrace">' + wtrace + '</div>' +
        '<div class="s-trace s-wordtrace s-empty"></div>' +
      '</div>';
  }


  function copyBoxes(f) {
    var items = [[f.iso,'منفرد'],[f.ini,'أول الكلمة'],[f.med,'وسط الكلمة'],[f.fin,'آخر الكلمة']];
    return items.map(function (it) {
      return '<div class="s-copybox"><div class="s-fch">' + it[0] + '</div><div class="s-flab">' + it[1] + '</div>' +
        '<div class="s-copyline"></div><div class="s-copyline"></div></div>';
    }).join('');
  }

  function letterB(i, opt) {
    var f = forms(i), d = AR[i], big = d[0];
    var pool = seq(opt.level);
    var picks = rnd(i + 11 + (opt.seed || 0), 22, pool.length);
    var game = picks.map(function (p, k) { return (k % 4 === 1) ? big : AR[pool[p]][0]; });
    var prev = i > 0 ? AR[i - 1][0] : '', next = i < AR.length - 1 ? AR[i + 1][0] : '';
    return '' +
    '<div class="s-block s-a">' +
      '<div class="s-bigletter">' + big + '</div>' +
      '<div class="s-numdots"><div class="s-lbl">لوّن الحرف، وبعدها اكتبه مرة لوحدك</div>' +
      '<div class="s-trace s-empty" style="width:120mm"></div></div>' +
    '</div>' +
    '<div class="s-block s-copy">' +
      '<div class="s-lbl">١) انسخ الحرف بأشكاله — اكتب جوه المربع الفاضي</div>' +
      '<div class="s-copygrid">' + copyBoxes(f) + '</div>' +
    '</div>' +
    '<div class="s-block s-neigh">' +
      '<div class="s-lbl">٢) جيران الحرف: اكتب الحرف اللي قبله واللي بعده</div>' +
      '<div class="s-neighrow">' +
        '<div class="s-neighcell"><span class="s-neighq">؟</span><span class="s-neighlab">قبله</span></div>' +
        '<div class="s-neighcell s-neighmid">' + big + '<span class="s-neighlab">' + d[1] + '</span></div>' +
        '<div class="s-neighcell"><span class="s-neighq">؟</span><span class="s-neighlab">بعده</span></div>' +
      '</div>' +
      '<div class="s-hint">الحروف بترتيب الهجاء: ' + prev + ' ← ' + big + ' ← ' + next + '</div>' +
    '</div>' +
    '<div class="s-block s-d">' +
      '<div class="s-lbl">٣) دوّر على حرف (' + big + ') وضع دائرة حوله</div>' +
      '<div class="s-grid">' + game.map(function (c) { return '<span class="s-cell">' + c + '</span>'; }).join('') + '</div>' +
      '<div class="s-countline">العدد: <span class="s-box"></span></div>' +
    '</div>';
  }

  function letterC(i, opt) {
    var f = forms(i), d = AR[i], big = d[0], word = d[2];
    var wtrace = cells([word,word,word,word], 's-lch s-wordtrace2');
    var ltr = cells([f.iso,f.iso,f.iso,f.iso,f.iso,f.iso,f.iso], 's-lch');
    var options = [f.ini, forms((i + 3) % 28).ini, forms((i + 7) % 28).ini, forms((i + 12) % 28).ini];
    return '' +
    '<div class="s-block s-b">' +
      '<div class="s-lbl">١) تتبّع كلمة تبدأ بحرف ' + d[1] + ': <b>' + word + '</b></div>' +
      '<div class="s-trace s-wordtrace">' + wtrace + '</div>' +
      '<div class="s-trace s-wordtrace">' + wtrace + '</div>' +
      '<div class="s-trace s-wordtrace s-empty"></div>' +
    '</div>' +
    '<div class="s-block s-b">' +
      '<div class="s-lbl">٢) اكتب الحرف لوحدك — ٣ سطور</div>' +
      '<div class="s-trace">' + ltr + '</div>' +
      '<div class="s-trace s-empty"></div>' +
      '<div class="s-trace s-empty"></div>' +
    '</div>' +
    '<div class="s-block s-pick">' +
      '<div class="s-lbl">٣) ضع دائرة على الشكل الصحيح لحرف (' + big + ') في أول الكلمة</div>' +
      '<div class="s-pickrow">' + options.map(function (c) {
        return '<span class="s-pickcell">' + c + '</span>';
      }).join('') + '</div>' +
      '<div class="s-hint">الحرف في أول الكلمة بيتوصل بالحرف اللي بعده.</div>' +
    '</div>' +
    '<div class="s-block s-d">' +
      '<div class="s-lbl">٤) اكتب الحرف اللي شفته في الكلمة: <b>' + word + '</b></div>' +
      '<div class="s-trace s-empty"></div>' +
      '<div class="s-countline">عدد حروف الكلمة: <span class="s-box"></span></div>' +
    '</div>';
  }

  function numbersB(n, opt) {
    var dg = arNum(n);
    var circles = '';
    for (var k = 1; k <= 10; k++) circles += '<span class="s-colcircle' + (k <= n ? ' s-on' : '') + '"></span>';
    var trace = cells([dg,dg,dg,dg,dg,dg,dg,dg], 's-lch s-digit');
    var items = '';
    for (var j = 0; j < 4; j++) {
      var cnt = Math.max(1, (n + j * 2 + 1) % 10 || 1);
      items += '<div class="s-numitem"><span class="s-dotsrow">' + rep('<span class="s-dot"></span>', cnt) + '</span><span class="s-wbox"></span></div>';
    }
    return '' +
      '<div class="s-block s-a">' +
        '<div class="s-bigletter s-bigdigit">' + dg + '</div>' +
        '<div class="s-numdots"><div class="s-lbl">لوّن ' + n + ' دوائر بس</div><div class="s-dotsline">' + circles + '</div></div>' +
      '</div>' +
      '<div class="s-block s-c">' +
        '<div class="s-lbl">١) عدّ النقط واكتب الرقم في المربع</div>' +
        '<div class="s-numgrid">' + items + '</div>' +
      '</div>' +
      '<div class="s-block s-b">' +
        '<div class="s-lbl">٢) تتبّع الرقم، وبعدها اكتبه لوحدك</div>' +
        '<div class="s-trace">' + trace + '</div>' +
        '<div class="s-trace s-empty"></div>' +
        '<div class="s-trace s-empty"></div>' +
      '</div>' +
      '<div class="s-block s-d">' +
        '<div class="s-lbl">٣) اكتب الرقم بالحروف: <b>' + (NUMWORDS[n] || '') + '</b> — تتبّع الكلمة</div>' +
        '<div class="s-trace s-wordtrace">' + cells([NUMWORDS[n],NUMWORDS[n],NUMWORDS[n],NUMWORDS[n]], 's-lch s-word2') + '</div>' +
        '<div class="s-trace s-wordtrace s-empty"></div>' +
        '<div class="s-countline">لو الطفل عرف يعدّ لوحده، علّم ✓ هنا: <span class="s-box"></span></div>' +
      '</div>';
  }

  function reviewSheet(i, opt) {
    var f = forms(i), d = AR[i], big = d[0];
    var pool = seq(opt.level);
    var picks = rnd(i + 21 + (opt.seed || 0), 33, pool.length);
    var game = picks.map(function (p, k) { return (k % 3 === 0) ? big : AR[pool[p]][0]; });
    return '' +
      '<div class="s-block s-b">' +
        '<div class="s-lbl">١) اكتب الحرف من الذاكرة — ٣ سطور</div>' +
        '<div class="s-trace s-empty"></div><div class="s-trace s-empty"></div><div class="s-trace s-empty"></div>' +
      '</div>' +
      '<div class="s-block s-copy">' +
        '<div class="s-lbl">٢) اكتب شكل الحرف في كل مكان في الكلمة</div>' +
        '<div class="s-copygrid">' + copyBoxes(f) + '</div>' +
      '</div>' +
      '<div class="s-block s-d">' +
        '<div class="s-lbl">٣) دوّر على حرف (' + big + ') وعدّه</div>' +
        '<div class="s-grid">' + game.map(function (c) { return '<span class="s-cell">' + c + '</span>'; }).join('') + '</div>' +
        '<div class="s-countline">العدد: <span class="s-box"></span></div>' +
      '</div>';
  }

  function buildPages(opt) {
    var pages = [], L = LEVELS[opt.level] || LEVELS.kg2, list = seq(opt.level);
    var start = opt.startIndex || 0, n = Math.max(1, Math.min(6, opt.pages || 1));
    for (var p = 0; p < n; p++) {
      if (opt.mode === 'numbers') pages.push(numberSheet(((start + p) % L.digits) + 1, opt));
      else pages.push(letterSheet(list[(start + p) % list.length], opt));
    }
    return pages;
  }

  global.Sheet = {
    AR: AR, DIGITS: DIGITS, LEVELS: LEVELS, forms: forms, seq: seq, buildPages: buildPages,
    header: header, footer: footer, esc: esc, rep: rep, letterSheet: letterSheet, numberSheet: numberSheet, letterB: letterB, letterC: letterC, numbersB: numbersB, reviewSheet: reviewSheet
  };
})(window);
