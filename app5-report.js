/* แฟ้มผลงานและการประเมินครู — app5-report.js (ส่วนที่ 5/7) · build 9989e7e3 · ES5
   ต้องโหลดตามลำดับ app1 → app7 และอัปโหลดทุกไฟล์พร้อมกันเสมอ */
'use strict';
if (typeof APP_BUILD === 'undefined' || APP_BUILD !== '9989e7e3') (window.APP_PART_BAD = window.APP_PART_BAD || []).push('app5-report.js'); else APP_PARTS.push('report');
  /* =====================================================================
     เฟส 6: สถิติและกราฟ · รายงาน PDF · โหมดนำเสนอ · ตรวจสอบเอกสารด้วย QR
     ===================================================================== */
  var PAGE_T = { home: 'หน้าหลัก', profile: 'ประวัติ', pa: 'แฟ้ม PA', agreement: 'ข้อตกลง PA', idplan: 'ID Plan', works: 'คลังผลงาน', gallery: 'ภาพกิจกรรม', videos: 'วิดีโอ', awards: 'รางวัล/อบรม', systems: 'ระบบที่จัดทำ', survey: 'แบบประเมิน', verify: 'ตรวจสอบเอกสาร', committee: 'หน้ากรรมการ', report: 'รายงาน PDF', present: 'โหมดนำเสนอ', calendar: 'ปฏิทิน' };
  var VF_TYPE = { award: 'รางวัล', cert: 'เกียรติบัตร', training: 'การอบรม' };
  S.stats = null; S.statRange = 30; S.statMode = 'all'; S.vfl = null; S.vfRes = {}; S.slide = 0; S.lastTracked = '';

  /* ---------- กราฟ SVG (ไม่ใช้ไลบรารี) ---------- */
  function dfmt(n) { return Math.abs(n - Math.round(n)) < 1e-9 ? nfmt(n) : fix(n, n < 10 ? 2 : 1); }
  function niceMax(m) { if (m <= 0) return 1; var e = Math.pow(10, Math.floor(Math.log(m) / Math.LN10)), f = m / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; }
  function intMax(m) { return Math.max(1, Math.ceil(niceMax(Math.max(m, 1) / 4))) * 4; }
  function bp(x, y, w, h, r) { if (h <= 0.5) return ''; r = Math.min(r, w / 2, h); return 'M' + x + ',' + (y + h) + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h) + 'Z'; }
  function hbp(x, y, w, h, r) { if (w <= 0.5) return ''; r = Math.min(r, h / 2, w); return 'M' + x + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h - r) + 'Q' + (x + w) + ',' + (y + h) + ' ' + (x + w - r) + ',' + (y + h) + 'H' + x + 'Z'; }
  function legendHtml(series) { return '<div class="legend">' + series.map(function (s) { return '<span><i style="background:' + s.color + '"></i>' + esc(s.name) + '</span>'; }).join('') + '</div>'; }
  function tableView(head, rows) {
    return '<details class="viz-table"><summary>ดูข้อมูลเป็นตาราง</summary><div class="tbl-wrap"><table class="tbl"><thead><tr>' + head.map(function (h, i) { return '<th' + (i ? ' class="r"' : '') + '>' + esc(h) + '</th>'; }).join('') + '</tr></thead><tbody>' +
      rows.map(function (r) { return '<tr>' + r.map(function (c, i) { return '<td' + (i ? ' class="r num"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div></details>';
  }
  function vChart(o) {
    var n = o.cats.length, m = o.series.length, all = [];
    o.series.forEach(function (sr) { all = all.concat(sr.vals); });
    var W = o.w || Math.max(380, n * (m * 13 + 22) + 60), H = o.h || 240, L = 44, R = 12, T = 16, B = 30, iw = W - L - R, ih = H - T - B;
    var raw = Math.max.apply(null, all.concat([o.ref || 0])), mx = o.max || (o.int ? intMax(raw) : niceMax(raw)), f = o.fmt || dfmt, out = '';
    for (var k = 0; k <= 4; k++) { var y = T + ih - k / 4 * ih; out += '<line class="gl" x1="' + L + '" x2="' + (W - R) + '" y1="' + y + '" y2="' + y + '"/><text x="' + (L - 7) + '" y="' + (y + 4) + '" text-anchor="end">' + f(mx * k / 4) + '</text>'; }
    var cw = iw / n, gw = Math.min(cw * 0.74, m * 24 + (m - 1) * 2), bw = (gw - (m - 1) * 2) / m;
    o.cats.forEach(function (c, ci) {
      var x0 = L + ci * cw + (cw - gw) / 2, tip = (o.catTip ? o.catTip[ci] : c) + o.series.map(function (sr) { return '\n' + (m > 1 ? sr.name + ': ' : '') + f(sr.vals[ci] || 0) + (o.unit ? ' ' + o.unit : ''); }).join('');
      out += '<g class="col" data-tip="' + esc(tip) + '"><rect class="hit" x="' + (L + ci * cw) + '" y="' + T + '" width="' + cw + '" height="' + ih + '" rx="4"/>';
      o.series.forEach(function (sr, si) { var v = sr.vals[ci] || 0, h = v / mx * ih; out += '<path class="bar" d="' + bp(x0 + si * (bw + 2), T + ih - h, bw, h, 4) + '" fill="' + sr.color + '"/>'; });
      out += '<text x="' + (L + ci * cw + cw / 2) + '" y="' + (H - 10) + '" text-anchor="middle">' + esc(c) + '</text></g>';
    });
    if (o.ref != null) { var ry = T + ih - o.ref / mx * ih; out += '<line class="ref" x1="' + L + '" x2="' + (W - R) + '" y1="' + ry + '" y2="' + ry + '"/>'; }
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.aria) + '"><line class="ax" x1="' + L + '" x2="' + (W - R) + '" y1="' + (T + ih) + '" y2="' + (T + ih) + '"/>' + out + '</svg>';
  }
  function hChart(o) {
    if (!o.items.length) return '<p class="small muted">ยังไม่มีข้อมูล</p>';
    var n = o.items.length, rowH = 30, LW = o.lw || 150, W = o.w || 470, R = 56, T = 6, H = n * rowH + T * 2, iw = W - LW - R;
    var mx = o.max || niceMax(Math.max.apply(null, o.items.map(function (x) { return x.v; }))), f = o.fmt || dfmt, out = '', cut = Math.round(LW / 7.2);
    o.items.forEach(function (it, i) {
      var y = T + i * rowH, w = it.v / mx * iw;
      out += '<g class="row" data-tip="' + esc(it.tip || (it.l + '\n' + f(it.v) + (o.unit ? ' ' + o.unit : ''))) + '"><rect class="hit" x="0" y="' + y + '" width="' + W + '" height="' + rowH + '" rx="4"/>' +
        '<text x="' + (LW - 10) + '" y="' + (y + rowH / 2 + 4) + '" text-anchor="end" style="fill:var(--ink)">' + esc(it.l.length > cut ? it.l.slice(0, cut - 1) + '…' : it.l) + '</text>' +
        '<rect x="' + LW + '" y="' + (y + 7) + '" width="' + iw + '" height="' + (rowH - 14) + '" rx="4" style="fill:var(--surface-2)"/>' +
        '<path class="bar" d="' + hbp(LW, y + 7, w, rowH - 14, 4) + '" fill="' + (it.color || o.color) + '"/>' +
        '<text class="v" x="' + (LW + w + 6) + '" y="' + (y + rowH / 2 + 4) + '">' + f(it.v) + '</text></g>';
    });
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.aria) + '">' + out + '</svg>';
  }
  function arcPath(cx, cy, R, r, a0, a1) {
    if (a1 - a0 >= Math.PI * 2 - 1e-6) a1 = a0 + Math.PI * 2 - 1e-4;
    var la = a1 - a0 > Math.PI ? 1 : 0;
    function pt(rad, a) { return (cx + rad * Math.sin(a)).toFixed(2) + ',' + (cy - rad * Math.cos(a)).toFixed(2); }
    return 'M' + pt(R, a0) + 'A' + R + ',' + R + ' 0 ' + la + ' 1 ' + pt(R, a1) + 'L' + pt(r, a1) + 'A' + r + ',' + r + ' 0 ' + la + ' 0 ' + pt(r, a0) + 'Z';
  }
  function donut(o) {
    var tot = o.parts.reduce(function (t, x) { return t + x.v; }, 0), a = 0, segs = '', leg = '', gap = 0.035;
    if (!tot) return '<p class="small muted">ยังไม่มีข้อมูล</p>';
    o.parts.forEach(function (pt) {
      if (!pt.v) return;
      var a1 = a + pt.v / tot * Math.PI * 2, pc = pt.v / tot * 100, full = pt.v === tot;
      segs += '<path class="seg" d="' + arcPath(90, 90, 84, 54, a + (full ? 0 : gap / 2), a1 - (full ? 0 : gap / 2)) + '" fill="' + pt.c + '" data-tip="' + esc(pt.l + '\n' + nfmt(pt.v) + (o.unit ? ' ' + o.unit : '') + ' · ' + fix(pc, 1) + '%') + '"/>';
      a = a1;
    });
    o.parts.forEach(function (pt) { leg += '<div><i style="background:' + pt.c + '"></i><span>' + esc(pt.l) + '</span><b>' + nfmt(pt.v) + '</b><em>' + fix(pt.v / tot * 100, 1) + '%</em></div>'; });
    return '<div class="donut-wrap"><svg viewBox="0 0 180 180" role="img" aria-label="' + esc(o.aria) + '">' + segs + '<text x="90" y="88" text-anchor="middle" class="v" style="font-size:26px">' + esc(o.big) + '</text><text x="90" y="110" text-anchor="middle">' + esc(o.small) + '</text></svg><div class="donut-leg">' + leg + '</div></div>';
  }
  function meter(o) {
    var pct = Math.max(0, Math.min(1, o.v / o.max)), a0 = -Math.PI * 0.75, span = Math.PI * 1.5, a1 = a0 + span * pct, pa = a0 + span * (o.pass / o.max);
    var tick = function (rad) { return [(90 + rad * Math.sin(pa)).toFixed(1), (96 - rad * Math.cos(pa)).toFixed(1)]; }, t1 = tick(58), t2 = tick(86);
    return '<svg viewBox="0 0 180 160" role="img" aria-label="' + esc(o.aria) + '" style="max-width:240px;margin:0 auto">' +
      '<path d="' + arcPath(90, 96, 80, 62, a0, a0 + span) + '" style="fill:var(--surface-2)"/>' + (pct > 0 ? '<path d="' + arcPath(90, 96, 80, 62, a0, a1) + '" style="fill:var(--accent)" data-tip="' + esc(o.tip) + '"/>' : '') +
      '<line x1="' + t1[0] + '" y1="' + t1[1] + '" x2="' + t2[0] + '" y2="' + t2[1] + '" style="stroke:var(--bad);stroke-width:2.5"/>' +
      '<text x="90" y="98" text-anchor="middle" class="v" style="font-size:30px">' + fix(o.v, 2) + '</text><text x="90" y="118" text-anchor="middle">จาก ' + o.max + ' · เกณฑ์ ' + o.pass + '</text></svg>';
  }
  function lineChart(o) {
    var n = o.pts.length, W = o.w || 860, H = o.h || 240, L = 44, R = 46, T = 18, B = 30, iw = W - L - R, ih = H - T - B;
    var raw = Math.max.apply(null, o.pts.map(function (x) { return x.v; }).concat([o.ref || 0])), mx = o.max || (o.int ? intMax(raw) : niceMax(raw)), f = o.fmt || dfmt, out = '';
    for (var k = 0; k <= 4; k++) { var gy = T + ih - k / 4 * ih; out += '<line class="gl" x1="' + L + '" x2="' + (W - R) + '" y1="' + gy + '" y2="' + gy + '"/><text x="' + (L - 7) + '" y="' + (gy + 4) + '" text-anchor="end">' + f(mx * k / 4) + '</text>'; }
    function X(i) { return L + (n === 1 ? iw / 2 : i / (n - 1) * iw); }
    function Y(v) { return T + ih - v / mx * ih; }
    var d = o.pts.map(function (pt, i) { return (i ? 'L' : 'M') + X(i).toFixed(1) + ',' + Y(pt.v).toFixed(1); }).join('');
    var area = d + 'L' + X(n - 1).toFixed(1) + ',' + (T + ih) + 'L' + X(0).toFixed(1) + ',' + (T + ih) + 'Z';
    out += '<path d="' + area + '" style="fill:' + o.color + ';opacity:.12"/><path d="' + d + '" style="fill:none;stroke:' + o.color + ';stroke-width:2;stroke-linejoin:round"/>';
    if (o.ref != null) { var ry = Y(o.ref); out += '<line class="ref" x1="' + L + '" x2="' + (W - R) + '" y1="' + ry + '" y2="' + ry + '"/><text x="' + (W - R) + '" y="' + (ry - 6) + '" text-anchor="end" class="v">' + esc(o.refLabel || '') + '</text>'; }
    var step = Math.max(1, Math.ceil(n / (o.xTicks || 8)));
    o.pts.forEach(function (pt, i) { if ((i % step === 0 && n - 1 - i >= step / 2) || i === n - 1) out += '<text x="' + X(i) + '" y="' + (H - 10) + '" text-anchor="middle">' + esc(pt.l) + '</text>'; });
    var cw = iw / Math.max(1, n - 1);
    o.pts.forEach(function (pt, i) {
      out += '<g class="pt" data-tip="' + esc((pt.tip || pt.l) + '\n' + f(pt.v) + (o.unit ? ' ' + o.unit : '')) + '"><rect class="hit" x="' + (X(i) - cw / 2) + '" y="' + T + '" width="' + cw + '" height="' + ih + '"/><line class="guide" x1="' + X(i) + '" x2="' + X(i) + '" y1="' + T + '" y2="' + (T + ih) + '"/><circle class="dot" cx="' + X(i) + '" cy="' + Y(pt.v) + '" r="5" style="fill:' + o.color + ';stroke:var(--surface);stroke-width:2"/></g>';
    });
    var last = o.pts[n - 1];
    out += '<circle cx="' + X(n - 1) + '" cy="' + Y(last.v) + '" r="5" style="fill:' + o.color + ';stroke:var(--surface);stroke-width:2"/><text class="v" x="' + (X(n - 1) + 8) + '" y="' + (Y(last.v) + 4) + '">' + f(last.v) + '</text>';
    return '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(o.aria) + '"><line class="ax" x1="' + L + '" x2="' + (W - R) + '" y1="' + (T + ih) + '" y2="' + (T + ih) + '"/>' + out + '</svg>';
  }
  function tipEl() { var t = document.getElementById('viz-tip'); if (!t) { t = document.createElement('div'); t.id = 'viz-tip'; t.setAttribute('role', 'tooltip'); document.body.appendChild(t); } return t; }
  document.addEventListener('mouseover', function (e) {
    var el = e.target.closest ? e.target.closest('[data-tip]') : null, t = tipEl();
    if (!el) { t.style.display = 'none'; return; }
    t.textContent = el.getAttribute('data-tip'); t.style.display = 'block';
  });
  document.addEventListener('mousemove', function (e) {
    var t = document.getElementById('viz-tip'); if (!t || t.style.display !== 'block') return;
    var x = e.clientX + 14, y = e.clientY + 14, w = t.offsetWidth, h = t.offsetHeight;
    if (x + w > window.innerWidth - 8) x = e.clientX - w - 14;
    if (y + h > window.innerHeight - 8) y = e.clientY - h - 14;
    t.style.left = x + 'px'; t.style.top = y + 'px';
  });

  /* ---------- นับยอดเข้าชม (ไม่ระบุตัวตน · ไม่นับตอนแอดมินเข้า) ---------- */
  function beacon(action, data) {
    if (!configured()) return;
    try { fetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: action, data: data }), keepalive: true }).catch(function () { }); } catch (e) { }
  }
  function trackPage(r) {
    if (S.admin || S.authPending || r === S.lastTracked) return;
    var p = r.indexOf('album-') === 0 ? 'gallery' : (r.indexOf('verify-') === 0 ? 'verify' : r);
    if (!PAGE_T[p]) return;
    S.lastTracked = r;
    var w = window.innerWidth, dv = w < 768 ? 'm' : (w < 1100 && 'ontouchstart' in window ? 't' : 'd'), u = 0;
    try { var t = new Date().toISOString().slice(0, 10); if (localStorage.getItem('tp-vday') !== t) { localStorage.setItem('tp-vday', t); u = 1; } } catch (e) { }
    beacon('hit', { p: p, d: dv, u: u });
  }

  /* ---------- สถิติและกราฟ (หลังบ้าน) ---------- */
  function needStats(force) {
    if ((S.stats && !force) || S.statsLoading) return; S.statsLoading = true;
    api('statsGet', { days: 400 }, { loader: false }, function (err, res) { S.statsLoading = false; if (err) { S.statsErr = err; toast(err); render(); return; } S.statsErr = ''; S.stats = res; if (route() === 'admin-stats') render(); });
  }
  function dayList(today, n) {
    var p = today.split('-'), base = Date.UTC(+p[0], +p[1] - 1, +p[2]), out = [];
    for (var i = n - 1; i >= 0; i--) out.push(new Date(base - i * 864e5).toISOString().slice(0, 10));
    return out;
  }
  function aStats() {
    var seg = function (act, cur0, opts) { return '<div class="seg" role="group">' + opts.map(function (o) { return '<button type="button" data-act="' + act + '" data-k="' + o[0] + '" class="' + (String(cur0) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
    if (!S.stats) { needStats(); return adminShell('admin-stats', 'สถิติและกราฟ', 'กำลังโหลดข้อมูล', '', '<div class="card" aria-busy="true" style="display:flex;flex-direction:column;gap:12px"><div class="sk" style="height:26px;width:40%"></div><div class="sk" style="height:200px"></div>' + (S.statsErr ? '<div class="err">' + esc(S.statsErr) + ' <button class="btn sm" data-act="stat-reload">ลองใหม่</button></div>' : '') + '</div>'); }
    var rng = S.statRange, map = {}, SER = ['var(--s1)', 'var(--s2)', 'var(--s3)'];
    S.stats.rows.forEach(function (r) { map[r.date] = r.data; });
    var days = dayList(S.stats.today, rng * 2), cur = days.slice(rng), prev = days.slice(0, rng);
    function sum(list, k) { return list.reduce(function (t, d) { return t + ((map[d] || {})[k] || 0); }, 0); }
    function sumPrefix(list, pre) { var o = {}; list.forEach(function (d) { var x = map[d] || {}; Object.keys(x).forEach(function (k) { if (k.indexOf(pre) === 0) o[k.slice(pre.length)] = (o[k.slice(pre.length)] || 0) + x[k]; }); }); return o; }
    var tv = sum(cur, 'v'), pv = sum(prev, 'v'), tu = sum(cur, 'u'), dl = pv ? (tv - pv) / pv * 100 : null;
    var ms = comMembers(); if (!ms) needComList(S.fy);
    var rr = ms ? setRes(ms) : null, sg = scoring(), fr = fyRange(S.fy), c = C();
    var hrs = c.awards.filter(function (a) { return inFy(a.date, S.fy); }).reduce(function (t, a) { return t + (+a.hours || 0); }, 0), goal = +st().hoursGoal || 20;
    if (!S.sv) needSv();
    var svr = S.sv && S.sv.rounds.filter(function (x) { return x.fy === S.fy; })[0], svs = svr && S.sv.sel === svr.id ? S.sv.stats : null;
    var kpi = '<div class="grid4">' +
      '<div class="kpi"><span class="l">ยอดเข้าชม ' + rng + ' วัน</span><span class="v">' + nfmt(tv) + '</span><span class="small ' + (dl === null ? 'muted">ยังไม่มีข้อมูลช่วงก่อนหน้า' : (dl >= 0 ? 'delta up">▲ ' : 'delta down">▼ ') + fix(Math.abs(dl), 1) + '% จาก ' + rng + ' วันก่อนหน้า') + '</span></div>' +
      '<div class="kpi"><span class="l">ผู้เข้าชม (ไม่ซ้ำต่อวัน)</span><span class="v">' + nfmt(tu) + '</span><span class="small muted">เฉลี่ย ' + fix(tv / rng, 1) + ' ครั้งต่อวัน</span></div>' +
      '<div class="kpi' + (rr && !rr.pass ? ' warn' : '') + '"><span class="l">คะแนน PA ปีงบ ' + S.fy + '</span><span class="v">' + (rr ? fix(rr.avg, 2) : '–') + '</span><span class="small muted">กรรมการส่งผล ' + (rr ? rr.n : 0) + '/' + (ms ? ms.length : 0) + ' คน</span></div>' +
      '<div class="kpi' + (hrs < goal ? ' warn' : '') + '"><span class="l">ชั่วโมงอบรม ปีงบ ' + S.fy + '</span><span class="v">' + hrs + ' / ' + goal + '</span><span class="small muted">' + (svs ? 'ความพึงพอใจ ' + fix(svs.all, 2) + ' จาก ' + svs.n + ' คน' : 'ตัวชี้วัด 3.1') + '</span></div></div>';
    var pts = cur.map(function (d) { var p = d.split('-'), x = map[d] || {}; return { l: +p[2] + ' ' + TH_M[+p[1] - 1], v: x.v || 0, tip: fd(d) + ' · ผู้เข้าชม ' + (x.u || 0) + ' คน' }; });
    var pages = sumPrefix(cur, 'p:'), pageItems = Object.keys(pages).map(function (k) { return { l: PAGE_T[k] || k, v: pages[k] }; }).sort(function (a, b) { return b.v - a.v; }).slice(0, 10);
    var dev = sumPrefix(cur, 'd:'), wk = sumPrefix(cur, 'w:'), vk = sumPrefix(cur, 'v:');
    var topW = Object.keys(wk).map(function (id) { var w = findBy(c.works, 'id', id); return w ? { l: w.title, v: wk[id], tip: w.title + '\nเปิดดู ' + wk[id] + ' ครั้ง' } : null; }).filter(Boolean).sort(function (a, b) { return b.v - a.v; }).slice(0, 5);
    var topV = Object.keys(vk).map(function (id) { var v = findBy(c.videos, 'id', id); return v ? { l: v.title, v: vk[id], tip: v.title + '\nเปิดดู ' + vk[id] + ' ครั้ง' } : null; }).filter(Boolean).sort(function (a, b) { return b.v - a.v; }).slice(0, 5);
    var views = '<section class="sec"><div class="sec-h"><h2>ยอดการเข้าชม</h2>' + seg('stat-range', rng, [[7, '7 วัน'], [30, '30 วัน'], [90, '90 วัน']]) + '</div><div class="stat-grid">' +
      '<div class="card chart-card span2 viz"><h3>ยอดเข้าชมรายวัน</h3><p class="sub">ชี้ที่กราฟเพื่อดูยอดของแต่ละวัน · ไม่นับตอนเข้าระบบแอดมิน · ยอดของวันนี้อาจเข้ามาช้าไม่เกิน 10 นาที</p>' + lineChart({ pts: pts, color: 'var(--accent)', int: true, unit: 'ครั้ง', aria: 'ยอดเข้าชมรายวัน ' + rng + ' วัน รวม ' + nfmt(tv) + ' ครั้ง', xTicks: rng === 7 ? 7 : 8 }) + tableView(['วันที่', 'ยอดเข้าชม', 'ผู้เข้าชม'], cur.slice().reverse().map(function (d) { var x = map[d] || {}; return [fd(d), nfmt(x.v || 0), nfmt(x.u || 0)]; })) + '</div>' +
      '<div class="card chart-card viz"><h3>หน้าที่มีคนเข้าชม</h3>' + hChart({ items: pageItems, color: 'var(--accent)', unit: 'ครั้ง', aria: 'ยอดเข้าชมแยกตามหน้า', lw: 120 }) + '</div>' +
      '<div class="card chart-card viz"><h3>อุปกรณ์ที่ใช้เข้าชม</h3>' + donut({ parts: [{ l: 'มือถือ', v: dev.m || 0, c: SER[0] }, { l: 'คอมพิวเตอร์', v: dev.d || 0, c: SER[1] }, { l: 'แท็บเล็ต', v: dev.t || 0, c: SER[2] }], big: tv ? fix((dev.m || 0) / tv * 100, 0) + '%' : '–', small: 'ใช้มือถือ', unit: 'ครั้ง', aria: 'สัดส่วนอุปกรณ์ที่ใช้เข้าชม' }) + '</div>' +
      '<div class="card chart-card viz"><h3>ผลงานที่มีคนเปิดดูมากที่สุด</h3>' + hChart({ items: topW, color: 'var(--accent)', unit: 'ครั้ง', aria: 'ผลงานยอดนิยม 5 อันดับ', lw: 190 }) + '</div>' +
      '<div class="card chart-card viz"><h3>วิดีโอที่มีคนเปิดดูมากที่สุด</h3>' + hChart({ items: topV, color: 'var(--accent)', unit: 'ครั้ง', aria: 'วิดีโอยอดนิยม 5 อันดับ', lw: 190 }) + '</div></div></section>';
    // คะแนนจากกรรมการ
    var done = ms ? ms.filter(function (m) { return m.status === 'submitted' && m.data; }) : [], codes = IND_BASE.map(function (x) { return x.code; }), pa;
    if (!ms) pa = '<div class="card" aria-busy="true"><div class="sk" style="height:160px"></div></div>';
    else if (!done.length) pa = '<div class="card empty">ยังไม่มีกรรมการส่งผลในปีงบ ' + S.fy + ' <a href="#admin-committee">ไปหน้าคณะกรรมการ</a></div>';
    else {
      var mem = ms.map(function (m, i) { return { m: m, done: m.status === 'submitted' && !!m.data, color: SER[i % 3] }; });
      var avgInd = codes.map(function (cd) { var t = 0; done.forEach(function (m) { t += +m.data.p1[cd] || 0; }); return t / done.length; });
      var full = sg.p1Max + sg.p2Max, LW = 150, W = 520, iw = W - LW - 56;
      var stack = mem.map(function (x) {
        if (!x.done) return '<div class="small muted" style="padding:6px 0">' + esc(x.m.name) + ' · ยังไม่ส่งผล</div>';
        var cc = paCalc(x.m.data), w1 = cc.p1 / full * iw, w2 = cc.p2 / full * iw, gx = LW + sg.passPct / 100 * iw;
        return '<svg viewBox="0 0 ' + W + ' 34" role="img" aria-label="' + esc(x.m.name + ' รวม ' + fix(cc.total, 2)) + '"><text x="' + (LW - 10) + '" y="21" text-anchor="end" style="fill:var(--ink)">' + esc(x.m.name.length > 20 ? x.m.name.slice(0, 19) + '…' : x.m.name) + '</text><rect x="' + LW + '" y="8" width="' + iw + '" height="18" rx="4" style="fill:var(--surface-2)"/>' +
          '<path class="seg" d="' + hbp(LW, 8, Math.max(0, w1 - 1), 18, 0) + '" fill="var(--s1)" data-tip="' + esc(x.m.name + '\nส่วนที่ 1: ' + fix(cc.p1, 2) + ' / ' + sg.p1Max) + '"/><path class="seg" d="' + hbp(LW + w1 + 1, 8, Math.max(0, w2 - 1), 18, 4) + '" fill="var(--s2)" data-tip="' + esc(x.m.name + '\nส่วนที่ 2: ' + fix(cc.p2, 2) + ' / ' + sg.p2Max) + '"/>' +
          '<line x1="' + gx + '" x2="' + gx + '" y1="4" y2="30" style="stroke:var(--bad);stroke-width:1.5"/><text class="v" x="' + (LW + w1 + w2 + 6) + '" y="21">' + fix(cc.total, 2) + '</text></svg>';
      }).join('');
      var heat = '<table class="heat"><thead><tr><th></th>' + codes.map(function (cd) { return '<th>' + cd + '</th>'; }).join('') + '<th>รวม</th></tr></thead><tbody>' +
        mem.map(function (x) { return '<tr><th class="rowh"><span class="legend"><span><i style="background:' + x.color + '"></i>' + esc(x.m.name) + '</span></span></th>' + codes.map(function (cd) { var v = x.done ? +x.m.data.p1[cd] || 0 : 0; return '<td style="background:' + (v ? 'color-mix(in srgb,var(--accent) ' + (v * 25) + '%,var(--surface))' : 'var(--surface-2)') + ';color:' + (v >= 3 ? 'var(--accent-ink)' : 'var(--ink)') + '" data-tip="' + esc(x.m.name + '\nตัวชี้วัด ' + cd + ': ' + (v ? 'ระดับ ' + v : 'ยังไม่ส่ง')) + '">' + (v || '–') + '</td>'; }).join('') + '<td style="background:var(--surface-2)">' + (x.done ? fix(paCalc(x.m.data).total, 1) : '–') + '</td></tr>'; }).join('') +
        '</tbody></table><div class="legend" style="margin-top:6px">ระดับ <span><i style="background:color-mix(in srgb,var(--accent) 25%,var(--surface))"></i>1</span><span><i style="background:color-mix(in srgb,var(--accent) 50%,var(--surface))"></i>2</span><span><i style="background:color-mix(in srgb,var(--accent) 75%,var(--surface))"></i>3</span><span><i style="background:var(--accent)"></i>4</span></div>';
      var catTip = IND_BASE.map(function (x) { return x.code + ' ' + x.name; });
      var perInd = S.statMode === 'all'
        ? '<h3>ระดับเฉลี่ยรายตัวชี้วัด (รวม ' + done.length + ' คน)</h3><p class="sub">ระดับ 1–4 · เส้นประสีแดง = ระดับ 3 (ตามที่คาดหวัง)</p>' + vChart({ cats: codes, series: [{ name: 'เฉลี่ย', color: 'var(--accent)', vals: avgInd }], max: 4, ref: 3, fmt: function (v) { return fix(v, v % 1 ? 1 : 0); }, aria: 'ระดับเฉลี่ยรายตัวชี้วัด', w: 860, catTip: catTip }) + tableView(['ตัวชี้วัด', 'ระดับเฉลี่ย'], codes.map(function (cd, i) { return [cd, fix(avgInd[i], 2)]; }))
        : '<h3>ระดับรายตัวชี้วัด แยกรายกรรมการ</h3>' + legendHtml(mem.filter(function (x) { return x.done; }).map(function (x) { return { name: x.m.name, color: x.color }; })) + vChart({ cats: codes, series: mem.filter(function (x) { return x.done; }).map(function (x) { return { name: x.m.name, color: x.color, vals: codes.map(function (cd) { return +x.m.data.p1[cd] || 0; }) }; }), max: 4, fmt: function (v) { return fix(v, v % 1 ? 1 : 0); }, aria: 'ระดับรายตัวชี้วัดแยกรายกรรมการ', w: 900, catTip: catTip }) + '<div style="overflow-x:auto">' + heat + '</div>';
      pa = '<div class="stat-grid"><div class="card chart-card viz"><h3>คะแนนเฉลี่ยรวม</h3><p class="sub">ปีงบ ' + S.fy + ' · ขีดแดง = เกณฑ์ผ่าน</p>' + meter({ v: rr.avg, max: full, pass: full * sg.passPct / 100, aria: 'คะแนนเฉลี่ย ' + fix(rr.avg, 2) + ' จาก ' + full, tip: 'คะแนนเฉลี่ย ' + fix(rr.avg, 2) }) + '<div style="text-align:center">' + resPill(rr) + '<div class="small muted" style="margin-top:4px">กรรมการแต่ละคนต้องให้ไม่ต่ำกว่าร้อยละ ' + sg.passPct + '</div></div></div>' +
        '<div class="card chart-card viz"><h3>คะแนนรวมรายกรรมการ</h3><p class="sub">แท่งแบ่งเป็นส่วนที่ 1 และส่วนที่ 2 · ขีดแดง = เกณฑ์ร้อยละ ' + sg.passPct + '</p>' + legendHtml([{ name: 'ส่วนที่ 1 (เต็ม ' + sg.p1Max + ')', color: 'var(--s1)' }, { name: 'ส่วนที่ 2 (เต็ม ' + sg.p2Max + ')', color: 'var(--s2)' }]) + stack +
        tableView(['กรรมการ', 'ส่วนที่ 1', 'ส่วนที่ 2', 'รวม'], mem.map(function (x) { if (!x.done) return [x.m.name, '–', '–', 'ยังไม่ส่ง']; var cc = paCalc(x.m.data); return [x.m.name, fix(cc.p1, 2), fix(cc.p2, 2), fix(cc.total, 2)]; })) + '</div>' +
        '<div class="card chart-card span2 viz">' + perInd + '</div></div>';
    }
    var paSec = '<section class="sec"><div class="sec-h"><h2>คะแนนประเมินจากกรรมการ</h2>' + (done.length ? seg('stat-mode', S.statMode, [['all', 'รวม ' + done.length + ' คน'], ['person', 'แยกรายคน']]) : '') + '</div>' + pa + '</section>';
    // ผลงาน แบบประเมิน การพัฒนาตนเอง
    var fyW = c.works.filter(function (w) { return inFy(w.date, S.fy); });
    var byCat = Object.keys(CATS).map(function (k) { return { l: CATS[k].label, v: fyW.filter(function (w) { return w.cat === k; }).length }; }).filter(function (x) { return x.v; }).sort(function (a, b) { return b.v - a.v; });
    var months = [], mlab = [], cum = [], acc = 0;
    for (var mi = 0; mi < 12; mi++) {
      var mm = (9 + mi) % 12, yy = S.fy - 544 + (mm < 9 ? 1 : 0), key = yy + '-' + (mm < 9 ? '0' : '') + (mm + 1);
      months.push(fyW.filter(function (w) { return w.date.slice(0, 7) === key; }).length); mlab.push(TH_M[mm]);
      acc += c.awards.filter(function (a) { return a.date.slice(0, 7) === key; }).reduce(function (t, a) { return t + (+a.hours || 0); }, 0);
      if (key <= new Date().toISOString().slice(0, 7) || S.fy < fyNow(new Date())) cum.push({ l: TH_M[mm], v: acc, tip: TH_MF[mm] + ' ' + (yy + 543) + ' (สะสม)' });
    }
    var other = '<section class="sec"><h2>ผลงาน แบบประเมิน และการพัฒนาตนเอง ปีงบ ' + S.fy + '</h2><div class="stat-grid">' +
      '<div class="card chart-card viz"><h3>ผลงานแยกประเภท</h3>' + hChart({ items: byCat, color: 'var(--accent)', unit: 'ชิ้น', aria: 'จำนวนผลงานแยกประเภท', lw: 160 }) + '</div>' +
      '<div class="card chart-card viz"><h3>ผลงานที่เพิ่มรายเดือน</h3><p class="sub">ต.ค. ' + ((S.fy - 1) % 100) + ' – ก.ย. ' + (S.fy % 100) + ' · รวม ' + fyW.length + ' ชิ้น</p>' + vChart({ cats: mlab, series: [{ name: 'ผลงาน', color: 'var(--accent)', vals: months }], int: true, unit: 'ชิ้น', aria: 'จำนวนผลงานรายเดือน', w: 560, h: 220 }) + '</div>' +
      (svs ? '<div class="card chart-card viz"><h3>ผู้ตอบแบบประเมินความพึงพอใจ</h3><p class="sub">' + esc(svr.label) + '</p>' + donut({ parts: [{ l: 'นักเรียน', v: svs.byRole.student, c: SER[0] }, { l: 'ผู้ปกครอง', v: svs.byRole.parent, c: SER[1] }, { l: 'ครู/บุคลากร', v: svs.byRole.teacher, c: SER[2] }], big: String(svs.n), small: 'คน', unit: 'คน', aria: 'ผู้ตอบแบบประเมิน ' + svs.n + ' คน' }) + '</div>' +
        '<div class="card chart-card viz"><h3>ความพึงพอใจรายข้อ</h3><p class="sub">ค่าเฉลี่ยเต็ม 5</p>' + hChart({ items: svr.items.map(function (t, i) { return { l: (i + 1) + '. ' + t, v: svs.per[i], tip: t + '\n' + fix(svs.per[i], 2) + ' จาก 5' }; }), max: 5, color: 'var(--accent)', fmt: function (v) { return fix(v, 2); }, aria: 'ค่าเฉลี่ยความพึงพอใจรายข้อ', lw: 210 }) + '</div>' : '') +
      '<div class="card chart-card span2 viz"><h3>ชั่วโมงอบรมสะสม</h3><p class="sub">เส้นแดง = เป้าหมาย ' + goal + ' ชั่วโมง (ตัวชี้วัด 3.1)</p>' + (cum.length ? lineChart({ pts: cum, color: 'var(--accent)', int: true, unit: 'ชม.', ref: goal, refLabel: 'เป้า ' + goal + ' ชม.', aria: 'ชั่วโมงอบรมสะสม ' + acc + ' ชั่วโมง', xTicks: 12, h: 220 }) : '<p class="small muted">ยังไม่ถึงปีงบนี้</p>') + '</div></div></section>';
    return adminShell('admin-stats', 'สถิติและกราฟ', 'ยอดเข้าชม คะแนนกรรมการ ผลงาน แบบประเมิน และชั่วโมงอบรม · ชี้ที่กราฟเพื่อดูตัวเลข · ไม่เก็บข้อมูลส่วนบุคคลของผู้เข้าชม',
      '<button class="btn" data-act="stat-reload">' + ic('refresh', 16) + ' โหลดใหม่</button><button class="btn" data-act="stat-csv">' + ic('download', 16) + ' ส่งออก CSV</button>', kpi + views + paSec + other);
  }
  function statCsv() {
    if (!S.stats) return;
    var rows = [['วันที่', 'ยอดเข้าชม', 'ผู้เข้าชม', 'มือถือ', 'คอมพิวเตอร์', 'แท็บเล็ต'].concat(Object.keys(PAGE_T).map(function (k) { return PAGE_T[k]; }))];
    S.stats.rows.forEach(function (r) { var x = r.data; rows.push([r.date, x.v || 0, x.u || 0, x['d:m'] || 0, x['d:d'] || 0, x['d:t'] || 0].concat(Object.keys(PAGE_T).map(function (k) { return x['p:' + k] || 0; }))); });
    var blob = new Blob(['﻿' + rows.map(function (r) { return r.join(','); }).join('\r\n')], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'สถิติการเข้าชม_' + S.stats.today + '.csv'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 500);
  }

  /* ---------- ตรวจสอบเอกสาร ---------- */
  function vfUrl(code) { return siteUrl() + '#verify-' + code; }
  function sha256File(file, cb) {
    if (!window.crypto || !crypto.subtle) { cb('เบราว์เซอร์นี้คำนวณลายนิ้วมือไฟล์ไม่ได้'); return; }
    var fr = new FileReader();
    fr.onload = function () { crypto.subtle.digest('SHA-256', fr.result).then(function (buf) { var a = new Uint8Array(buf), h = ''; for (var i = 0; i < a.length; i++) h += ('0' + a[i].toString(16)).slice(-2); cb(null, h); }, function () { cb('คำนวณลายนิ้วมือไฟล์ไม่สำเร็จ'); }); };
    fr.onerror = function () { cb('อ่านไฟล์ไม่สำเร็จ'); };
    fr.readAsArrayBuffer(file);
  }
  function needVerify(code) {
    if (!code || S.vfRes[code] || S.vfLoading === code) return; S.vfLoading = code;
    api('verify', { code: code }, { loader: 'กำลังตรวจสอบ' }, function (err, res) { S.vfLoading = ''; S.vfRes[code] = err ? { kind: 'err', msg: err } : res; if (route().indexOf('verify') === 0) render(); });
  }
  function pVerify(code) {
    code = String(code || '').toUpperCase(); if (code) needVerify(code);
    var res = code ? S.vfRes[code] : null, out = '';
    function kv(rows) { return '<dl class="kvlist small">' + rows.filter(function (r) { return r[1]; }).map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('') + '</dl>'; }
    function cmp(hash) {
      if (!hash) return '<p class="small muted">ต้นฉบับไม่มีลายนิ้วมือไฟล์ให้เทียบ</p>';
      var c = S.vfCmp && S.vfCmp.code === code ? S.vfCmp : null;
      return '<div class="vf-cmp"><b class="small">เทียบไฟล์ที่ได้รับกับต้นฉบับ</b><p class="small muted">เลือกไฟล์ที่ได้รับมา ระบบคำนวณลายนิ้วมือในเครื่องของท่าน ไม่อัปโหลดไฟล์ขึ้นระบบ</p><label class="btn sm" style="align-self:flex-start">' + ic('upload', 14) + ' เลือกไฟล์<input type="file" id="vf-file" hidden></label>' +
        (c ? (c.err ? '<div class="err">' + esc(c.err) + '</div>' : c.hash === hash ? '<span class="pill good">' + ic('check', 13) + ' ไฟล์ “' + esc(c.name) + '” ตรงกับต้นฉบับทุกไบต์</span>' : '<span class="pill bad">' + ic('x', 13) + ' ไฟล์ “' + esc(c.name) + '” ไม่ตรงกับต้นฉบับ อาจถูกแก้ไขหรือเป็นคนละไฟล์</span>') : '') + '</div>';
    }
    if (code && !res) out = '<div class="card" aria-busy="true"><div class="sk" style="height:120px"></div></div>';
    else if (res && res.kind === 'award') {
      out = '<div class="card raised vf-ok"><div class="vf-badge">' + ic('check', 26) + '</div><div style="flex:1;min-width:240px;display:flex;flex-direction:column;gap:10px"><span class="pill good" style="align-self:flex-start">พบเอกสารนี้ในแฟ้มผลงาน</span><h2>' + esc(res.title) + '</h2>' +
        kv([['ประเภท', esc(VF_TYPE[res.type] || res.type) + (res.level ? ' · ระดับ' + esc(res.level) : '')], ['ผู้ได้รับ', esc(res.owner.name) + ' · ' + esc(res.owner.school)], ['วันที่', fd(res.date)], ['หน่วยงานที่มอบ', esc(res.org)], ['ชั่วโมง', res.hours ? res.hours + ' ชั่วโมง' : ''], ['รหัสเอกสาร', '<span class="mono">' + esc(res.code) + '</span>'], ['ลายนิ้วมือไฟล์ (SHA-256)', res.hash ? '<span class="mono vf-hash">' + res.hash + '</span>' : '']]) +
        (res.fileUrl || res.imgUrl ? '<a class="btn sm" style="align-self:flex-start" href="' + esc(res.fileUrl || res.imgUrl) + '" target="_blank" rel="noopener">' + ic('ext', 14) + ' เปิดไฟล์ต้นฉบับ</a>' : (res.vis !== 'public' ? '<p class="small muted">' + ic('lock', 13) + ' ไฟล์ต้นฉบับไม่เปิดเผยต่อสาธารณะ</p>' : '')) + cmp(res.hash) + '</div>' + (res.imgUrl ? '<div class="vf-cert"><img src="' + esc(res.imgUrl) + '" alt="' + esc(res.title) + '"></div>' : '') + '</div>';
    } else if (res && res.kind === 'report') {
      var d = res.data || {}, cm = d.committee || {};
      out = '<div class="card raised ' + (res.revoked ? 'vf-bad' : 'vf-ok') + '"><div class="vf-badge' + (res.revoked ? ' bad' : '') + '">' + ic(res.revoked ? 'x' : 'check', 26) + '</div><div style="flex:1;min-width:240px;display:flex;flex-direction:column;gap:10px">' +
        (res.revoked ? '<span class="pill bad" style="align-self:flex-start">รหัสนี้ถูกยกเลิกแล้ว มีฉบับใหม่กว่า ติดต่อเจ้าของแฟ้ม</span>' : '<span class="pill good" style="align-self:flex-start">เอกสารออกจากระบบนี้จริง</span>') + '<h2>' + esc(res.title) + '</h2>' +
        kv([['เจ้าของแฟ้ม', esc(res.owner.name) + ' · ตำแหน่ง ' + esc(res.owner.position) + ' · ' + esc(res.owner.school)], ['ออกเอกสารเมื่อ', fdt(res.issuedAt)], ['ตัวชี้วัดที่มีข้อมูล', (d.indFilled || 0) + ' จาก 15'], ['หลักฐาน ณ วันออก', 'ผลงาน ' + (d.works || 0) + ' · รางวัล/อบรม ' + (d.awards || 0) + ' · วิดีโอ ' + (d.videos || 0) + ' · อบรม ' + (d.hours || 0) + ' ชม.'],
          ['ผลจากกรรมการ', cm.n ? 'ส่งผล ' + cm.n + '/' + cm.of + ' คน · เฉลี่ยร้อยละ ' + fix(cm.avgPct, 2) + ' · ' + (cm.pass ? 'ผ่านเกณฑ์' : 'ไม่ผ่านเกณฑ์') + (cm.complete ? '' : ' (ผลชั่วคราว)') : 'ยังไม่มีผล ณ วันออกเอกสาร'], ['รหัสเอกสาร', '<span class="mono">' + esc(res.code) + '</span>'], ['ลายนิ้วมือไฟล์ (SHA-256)', res.hash ? '<span class="mono vf-hash">' + res.hash + '</span>' + (res.hashName ? ' <span class="muted">(' + esc(res.hashName) + ')</span>' : '') : '']]) +
        '<div class="row"><a class="btn sm" href="#pa">' + ic('file', 14) + ' เปิดแฟ้ม PA ปีงบ ' + res.fy + '</a></div>' + cmp(res.hash) + '</div></div>';
    } else if (res) {
      out = '<div class="card raised vf-bad"><div class="vf-badge bad">' + ic('x', 26) + '</div><div style="flex:1"><span class="pill bad">' + (res.kind === 'err' ? esc(res.msg) : 'ไม่พบรหัสนี้ในระบบ') + '</span><p style="margin-top:8px">ตรวจสอบว่าพิมพ์รหัส <span class="mono">' + esc(code) + '</span> ถูกต้อง หรือเอกสารอาจไม่ได้ออกจากระบบนี้ ติดต่อครูเจ้าของแฟ้มเพื่อยืนยัน</p></div></div>';
    }
    return pub('verify', '<div class="vf-wrap"><div style="display:flex;flex-direction:column;gap:10px"><span class="eyebrow">สำหรับผู้รับเอกสาร</span><h1>ตรวจสอบความถูกต้องของเอกสาร</h1><p class="muted">เกียรติบัตร วุฒิบัตร และรายงาน PA ของ ' + esc(st().name) + ' มี QR และรหัสตรวจสอบ สแกน QR หรือกรอกรหัสเพื่อยืนยันว่าเอกสารมีอยู่จริงในแฟ้ม และเทียบไฟล์ที่ได้รับกับต้นฉบับได้</p></div>' +
      '<form id="vf-form" class="card raised" style="display:flex;flex-direction:column;gap:12px"><div class="field"><label for="vf-code">รหัสตรวจสอบ</label><input id="vf-code" class="inp mono" value="' + esc(code) + '" placeholder="เช่น BLL-2570-ABC234" autocomplete="off" autocapitalize="characters" spellcheck="false" style="font-size:17px;letter-spacing:.05em"></div>' +
      '<button class="btn primary" type="submit">' + ic('search', 16) + ' ตรวจสอบ</button></form></div>' + (out ? '<div style="margin-top:18px">' + out + '</div>' : ''));
  }
  /* หลังบ้าน: รหัสตรวจสอบ */
  function needVfl(force) {
    if ((S.vfl && !force) || S.vflLoading) return; S.vflLoading = true;
    api('verifyList', {}, { loader: false }, function (err, res) { S.vflLoading = false; if (err) { S.vflErr = err; toast(err); render(); return; } S.vflErr = ''; S.vfl = res; var r = route(); if (r === 'admin-verify' || r === 'report') render(); });
  }
  function vfCall(action, data, msg, cb) {
    api(action, data, { loader: 'กำลังบันทึก' }, function (err, res) { if (err) { toast(err); return; } S.vfl = res; S.vfRes = {}; closeModal(); render(); if (msg) toast(msg); if (cb) cb(res); });
  }
  function reportCode(fy) { if (!S.vfl) return null; return S.vfl.reports.filter(function (x) { return x.fy === fy && !x.revoked; })[0] || null; }
  function qrModal(code, title) {
    S.qrCode = code;
    openModal('QR ตรวจสอบเอกสาร', '<div class="qr-box">' + qrSvg(vfUrl(code), 220, 'QR ตรวจสอบ ' + code) + '<b class="mono">' + esc(code) + '</b><span class="small muted">' + esc(title) + '</span><span class="small muted mono" style="word-break:break-all">' + esc(vfUrl(code)) + '</span></div>' +
      '<p class="small muted">ดาวน์โหลด QR ไปวางบนสำเนาเอกสารก่อนส่ง ผู้รับสแกนแล้วจะเห็นข้อมูลเอกสารนี้ในแฟ้ม</p>',
      '<button class="btn" data-act="copy-vf">' + ic('copy', 16) + ' คัดลอกลิงก์</button><button class="btn primary" data-act="qr-dl">' + ic('download', 16) + ' ดาวน์โหลด QR</button>');
  }
  function qrDownload(code) {
    var svg = qrSvg(vfUrl(code), 600, 'QR ' + code).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })); a.download = 'QR_' + code + '.svg'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 500);
  }
  function aVerify() {
    if (!S.vfl) { needVfl(); return adminShell('admin-verify', 'ตรวจสอบเอกสาร (QR)', 'กำลังโหลด', '', '<div class="card" aria-busy="true"><div class="sk" style="height:160px"></div>' + (S.vflErr ? '<div class="err">' + esc(S.vflErr) + ' <button class="btn sm" data-act="vf-reload">ลองใหม่</button></div>' : '') + '</div>'); }
    var reps = S.vfl.reports, c = C();
    var rr = reps.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>รหัส</th><th>ปีงบ</th><th>ออกเมื่อ</th><th>ลายนิ้วมือไฟล์</th><th>สถานะ</th><th></th></tr></thead><tbody>' + reps.map(function (x) {
      return '<tr class="' + (x.revoked ? 'dim' : '') + '"><td class="mono">' + esc(x.code) + '</td><td>' + x.fy + '</td><td class="small">' + fdt(x.issuedAt) + '</td><td class="small">' + (x.hash ? ic('check', 13) + ' ' + esc(x.hashName || 'แนบแล้ว') : '<span class="muted">ยังไม่แนบ</span>') + '</td><td>' + (x.revoked ? '<span class="pill off">ยกเลิกแล้ว</span>' : '<span class="pill good">ใช้งาน</span>') + '</td>' +
        '<td><div class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn sm" data-act="vf-qr" data-k="' + esc(x.code) + '">' + ic('search', 14) + ' QR</button><label class="btn sm" title="เลือกไฟล์ PDF ที่พิมพ์และส่งจริง ระบบเก็บเฉพาะลายนิ้วมือไฟล์">' + ic('upload', 14) + ' แนบลายนิ้วมือ<input type="file" accept="application/pdf" data-vfhash="' + esc(x.code) + '" hidden></label><button class="btn sm" data-act="vf-revoke" data-k="' + esc(x.code) + '" data-on="' + (x.revoked ? '0' : '1') + '">' + (x.revoked ? 'ใช้งานอีกครั้ง' : 'ยกเลิก') + '</button></div></td></tr>';
    }).join('') + '</tbody></table></div>' : '<p class="small muted">ยังไม่เคยออกรหัสรายงาน</p>';
    var aw = c.awards.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var arows = pageOf(aw, 'a-vfa', perA()).map(function (a) {
      var x = findBy(S.vfl.awards, 'id', a.id), code = x ? x.code : '';
      return '<tr><td><b>' + esc(a.title) + '</b><br><span class="small muted">' + esc(VF_TYPE[a.type] || '') + (a.level ? ' · ระดับ' + esc(a.level) : '') + ' · ' + fd(a.date) + '</span></td><td class="mono small">' + esc(code) + '</td><td>' + visChipText(a.vis) + '</td><td><div class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn sm" data-act="vf-qr" data-k="' + esc(code) + '" data-t="' + esc(a.title) + '">' + ic('search', 14) + ' QR</button><a class="btn sm" href="#verify-' + esc(code) + '">ทดสอบ</a></div></td></tr>';
    }).join('');
    return adminShell('admin-verify', 'ตรวจสอบเอกสาร (QR)', 'รหัสตรวจสอบสร้างด้วยกุญแจลับในระบบ ปลอมรหัสไม่ได้ · ผู้รับเอกสารตรวจที่หน้า “ตรวจสอบเอกสาร” หรือสแกน QR',
      '<a class="btn" href="#verify">' + ic('ext', 16) + ' หน้าตรวจสอบ</a><button class="btn primary" data-act="vf-issue">' + ic('plus', 16) + ' ออกรหัสรายงาน PA ปีงบ ' + S.fy + '</button>',
      '<div class="note">' + ic('shield', 15) + ' ขั้นตอนแนะนำ: ออกรหัสรายงาน → เปิด “รายงาน PDF” แล้วพิมพ์เป็น PDF (QR จะอยู่บนปก) → กด “แนบลายนิ้วมือ” เลือกไฟล์ PDF ที่จะส่งจริง ผู้รับนำไฟล์มาเทียบได้ว่าไม่ถูกแก้ไข</div>' +
      '<section class="sec"><h2>รายงาน PA</h2>' + rr + '</section>' +
      '<section class="sec"><h2>รางวัล เกียรติบัตร และการอบรม (' + aw.length + ')</h2><p class="small muted" style="margin-bottom:8px">รหัสของแต่ละรายการคงที่ ใช้ได้ทันที ไฟล์ที่แนบไว้ในระบบคือต้นฉบับที่ใช้เทียบ</p>' +
      (aw.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>รายการ</th><th>รหัส</th><th>การเปิดเผย</th><th></th></tr></thead><tbody>' + arows + '</tbody></table></div>' + pagerNav('a-vfa') : '<p class="small muted">ยังไม่มีรางวัล/อบรม</p>') + '</section>');
  }
  function visChipText(v) { return v === 'public' ? '<span class="pill good">สาธารณะ</span>' : v === 'committee' ? '<span class="pill warn">เฉพาะกรรมการ</span>' : '<span class="pill off">ส่วนตัว</span>'; }

  /* ---------- รายงาน PDF (พิมพ์จากเบราว์เซอร์) ---------- */
  function reportFy() { return S.com ? S.com.committee.fy : S.fy; }
  function pReport() {
    var fy = reportFy(), back = S.admin ? 'admin' : (S.com ? 'committee' : 'pa');
    var bar = function (mid) { return '<div class="rep-bar"><a class="btn" href="#' + back + '">' + ic('left', 16) + ' กลับ</a><b>รายงาน PDF</b>' + (mid || '') + '<span class="sp"></span>' + (S.admin ? fySelect('fy-sel-r') : '') + '<button class="btn primary" data-act="print">' + ic('print', 16) + ' พิมพ์ / บันทึก PDF</button></div>'; };
    var docs = docsOf(fy); if (!docs) { needDocs(fy); return bar() + '<div class="rep-wrap"><div class="sk" style="width:210mm;max-width:100%;height:297mm"></div></div>'; }
    if (docs.pa.hidden || docs.pa.locked) return bar() + '<div class="rep-wrap"><div class="card empty" style="max-width:560px">' + ic('lock', 18) + ' แฟ้ม PA ปีงบ ' + fy + ' ยังไม่เปิดให้ดู</div></div>';
    var canScore = S.admin || !!S.com, ms = canScore ? comMembers() : null;
    if (S.admin) { if (!ms) needComList(fy); needVfl(); }
    var s = st(), sg = scoring(), g = fyRange(fy), pa = docs.pa, ag = docs.agree && docs.agree.teach ? docs.agree : null, c = C(), vc = S.admin ? reportCode(fy) : null, code = vc ? vc.code : '';
    var pages = [];
    var verifyBox = code ? '<div class="a4-verify">' + qrSvg(vfUrl(code), 84, 'QR ตรวจสอบเอกสาร') + '<div><b>ตรวจสอบความถูกต้องของเอกสาร</b><br>สแกน QR หรือกรอกรหัส <span class="mono">' + esc(code) + '</span><br>ที่ ' + esc(siteUrl()) + '#verify</div></div>' : '<div class="a4-verify">' + qrSvg(siteUrl() + '#pa', 84, 'QR แฟ้ม PA') + '<div><b>ดูหลักฐานฉบับเต็มออนไลน์</b><br>สแกน QR เพื่อเปิดแฟ้ม PA วิดีโอ และผลงานทั้งหมด</div></div>';
    pages.push({ cover: true, b: '<div class="a4-cover">' + seal('a4-seal') + '<div><p class="a4-k">แบบรายงานผลการพัฒนางานตามข้อตกลง (PA)</p><h1>รายงานผลการปฏิบัติงานตามข้อตกลงในการพัฒนางาน</h1><p>ปีงบประมาณ ' + fy + '<br>(' + thDateFull(g[0]).replace('วันที่ ', '') + ' – ' + thDateFull(g[1]).replace('วันที่ ', '') + ')</p></div>' +
      '<div class="a4-who"><p><b>' + esc(s.name) + '</b></p><p>ตำแหน่ง ' + esc(s.position || 'ครู') + (sg.acad ? ' วิทยฐานะ' + esc(sg.acad) : '') + (s.subject ? ' · ' + esc(s.subject) : '') + '</p><p>' + esc(s.school) + ' ' + esc(s.area) + '</p></div>' + verifyBox + '</div>' });
    var ev = 0; IND_BASE.forEach(function (x) { ev += evidenceOf(x.code, fy).length; });
    var hrsList = c.awards.filter(function (a) { return inFy(a.date, fy); }), hrs = hrsList.reduce(function (t, a) { return t + (+a.hours || 0); }, 0);
    var info = [['ชื่อ–สกุล', esc(s.name)], ['ตำแหน่ง', esc(s.position || 'ครู') + (sg.acad ? ' วิทยฐานะ' + esc(sg.acad) : ' (ยังไม่มีวิทยฐานะ)')], ['สถานศึกษา', esc(s.school) + ' ' + esc(s.area)], ['กลุ่มสาระ/วิชาที่สอน', blank(s.subject)]];
    (D.education || []).slice(0, 3).forEach(function (e, i) { info.push([i ? '' : 'วุฒิการศึกษา', esc([e.level, e.degree, e.inst, e.year].filter(Boolean).join(' · '))]); });
    if (ag) ag.teach.forEach(function (t, i) { var lt = loadTotal(ag, i); info.push(['ภาระงานสอน ภาคเรียนที่ ' + esc(t.term), lt ? lt + ' ชั่วโมง/สัปดาห์' : '<span class="muted">ยังไม่ได้กรอกในแบบข้อตกลง</span>']); });
    info.push(['หลักฐานที่ผูกกับตัวชี้วัด', ev + ' รายการ'], ['ชั่วโมงอบรม/พัฒนาตนเอง', hrs + ' ชั่วโมง (เป้าหมาย ' + (+s.hoursGoal || 20) + ' ชั่วโมง)']);
    pages.push({ t: 'ข้อมูลผู้จัดทำข้อตกลง', b: '<table class="tbl"><tbody>' + info.map(function (f) { return '<tr><th style="width:34%">' + f[0] + '</th><td>' + f[1] + '</td></tr>'; }).join('') + '</tbody></table>' +
      '<h3 class="a4-sub">สารบัญ</h3><ol class="a4-toc"><li><span>ส่วนที่ 1 ข้อตกลงในการพัฒนางานตามมาตรฐานตำแหน่ง</span><b>3–5</b></li><li><span>ส่วนที่ 2 ประเด็นท้าทายในการพัฒนาผลลัพธ์การเรียนรู้ของผู้เรียน</span><b>6</b></li><li><span>การพัฒนาตนเองและหลักฐานประกอบ</span><b>7</b></li>' + (canScore ? '<li><span>สรุปผลการประเมินจากคณะกรรมการ</span><b>8</b></li>' : '') + '</ol>' });
    [1, 2, 3].forEach(function (sd) {
      pages.push({ t: 'ส่วนที่ 1 · ด้านที่ ' + sd + ' ' + SIDES[sd], b: '<div class="a4-scroll"><table class="tbl a4-tbl"><thead><tr><th style="width:40px">ข้อ</th><th>งาน (Tasks)</th><th>ผลลัพธ์ (Outcomes)</th><th>ตัวชี้วัด (Indicators)</th><th style="width:118px">หลักฐาน</th></tr></thead><tbody>' +
        pa.ind.filter(function (x) { return indSide(x.code) === sd; }).map(function (x) {
          var e = evidenceOf(x.code, fy);
          var al = agreeLinks(fy, x.code); return '<tr><td><b>' + x.code + '</b>' + (al.length ? '<div class="small muted">ข้อตกลง ' + al.map(function (r) { return r.no; }).join(', ') + '</div>' : '') + '</td><td><b class="a4-ind">' + esc(indName(x.code)) + '</b>' + txt(x.task) + '</td><td>' + txt(x.out) + '</td><td>' + txt(x.kpi) + '</td><td class="small">' + (e.length ? e.slice(0, 4).map(function (y) { return '• ' + esc(y.title.length > 34 ? y.title.slice(0, 33) + '…' : y.title); }).join('<br>') + (e.length > 4 ? '<br>และอีก ' + (e.length - 4) + ' รายการ' : '') : '<span class="muted">–</span>') + (x.photos.length ? '<br><span class="muted">ภาพ ' + x.photos.length + ' ภาพ</span>' : '') + '</td></tr>';
        }).join('') + '</tbody></table></div>' });
    });
    var ch = pa.challenge;
    pages.push({ t: 'ส่วนที่ 2 ประเด็นท้าทาย', b: '<h3 class="a4-sub">' + blank(ch.title) + '</h3><p><b>สภาพปัญหาของผู้เรียน</b> ' + txt(ch.problem) + '</p><p><b>วิธีการดำเนินการให้บรรลุผล</b></p>' + (ch.steps.length ? '<ol>' + ch.steps.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' : '<p class="muted">–</p>') +
      '<table class="tbl"><tbody><tr><th style="width:34%">ผลลัพธ์เชิงปริมาณ (เป้าหมาย)</th><td>' + txt(ch.quant) + '</td></tr><tr><th>ผลลัพธ์เชิงคุณภาพ (เป้าหมาย)</th><td>' + txt(ch.qual) + '</td></tr><tr><th>ผลที่เกิดขึ้นจริง</th><td>' + txt(ch.result) + '</td></tr></tbody></table>' });
    var fyW = c.works.filter(function (w) { return shown(w) && inFy(w.date, fy); });
    var byCat = Object.keys(CATS).map(function (k) { return [CATS[k].label, fyW.filter(function (w) { return w.cat === k; }).length]; }).filter(function (x) { return x[1]; });
    var svr = S.admin && S.sv ? S.sv.rounds.filter(function (x) { return x.fy === fy; })[0] : null, svs = svr && S.sv.sel === svr.id ? S.sv.stats : null;
    if (S.admin && !S.sv) needSv();
    pages.push({ t: 'การพัฒนาตนเองและหลักฐานประกอบ', b: '<h3 class="a4-sub">การอบรมและรางวัล (' + hrsList.length + ' รายการ · ' + hrs + ' ชั่วโมง)</h3>' +
      (hrsList.length ? '<table class="tbl"><thead><tr><th style="width:92px">วันที่</th><th>รายการ</th><th>หน่วยงาน</th><th style="width:60px" class="r">ชม.</th></tr></thead><tbody>' + hrsList.slice(0, 14).map(function (a) { return '<tr><td class="small">' + fd(a.date) + '</td><td>' + esc(a.title) + '</td><td class="small">' + esc(a.org) + '</td><td class="r num">' + (a.hours || '') + '</td></tr>'; }).join('') + '</tbody></table>' + (hrsList.length > 14 ? '<p class="small muted">และอีก ' + (hrsList.length - 14) + ' รายการ</p>' : '') : '<p class="muted">–</p>') +
      '<h3 class="a4-sub">ผลงานในปีงบประมาณ (' + fyW.length + ' ชิ้น)</h3><p>' + (byCat.length ? byCat.map(function (x) { return esc(x[0]) + ' ' + x[1] + ' ชิ้น'; }).join(' · ') : '–') + '</p>' +
      (svs && svs.n ? '<h3 class="a4-sub">ความพึงพอใจต่อการจัดการเรียนรู้ (' + esc(svr.label) + ')</h3><p>ผู้ตอบ ' + svs.n + ' คน · ค่าเฉลี่ยรวม <b>' + fix(svs.all, 2) + '</b> จาก 5 (ระดับ' + svLevel(svs.all) + ')</p>' : '') });
    if (canScore) {
      var rr = ms ? setRes(ms) : null, list = ms || [];
      pages.push({ t: 'สรุปผลการประเมินจากคณะกรรมการ', b: !ms ? '<div class="sk" style="height:200px"></div>' : !list.length ? '<p class="muted">ปีงบนี้ยังไม่ได้กำหนดคณะกรรมการ</p>' :
        '<div class="a4-scroll">' + pa3Table(list) + '</div><p class="small" style="margin-top:6px">ภาระงาน ' + loadMark(list) + '</p><p style="margin:6px 0"><b>สรุปผลการประเมินทั้ง 2 ส่วน จากกรรมการ ' + list.length + ' คน</b> ' + resPill(rr) + '</p>' +
        (rr && !rr.complete ? '<p class="small muted">* ยังส่งผลไม่ครบ ผลเป็นผลชั่วคราว</p>' : '') + '<p class="small muted">แบบ PA2 และ PA3 ฉบับทางการพิมพ์ได้จากหน้า “แบบ PA2 / PA3”</p>' +
        '<div class="a4-sigs">' + list.map(function (m) { var ok = m.status === 'submitted'; return '<div>' + (ok && m.sigUrl ? '<img class="sig" src="' + esc(m.sigUrl) + '" alt="ลายมือชื่อ">' : '<div class="sig-none">' + (ok ? 'ส่งผลโดยไม่ลงลายมือชื่ออิเล็กทรอนิกส์' : 'ยังไม่ส่งผล') + '</div>') + '<span>(' + esc(m.name) + ')</span><span class="small">' + COM_ROLE[m.role] + '</span><span class="small muted">' + (ok ? 'ส่งผล ' + fdt(m.submittedAt) : '') + '</span></div>'; }).join('') + '</div>' });
    }
    var n = pages.length, foot = code || ('แฟ้ม PA ปีงบ ' + fy);
    var html = pages.map(function (p, i) {
      return '<section class="a4">' + (p.cover ? '' : '<div class="a4-h"><span>' + esc(s.school) + ' · แฟ้ม PA ปีงบ ' + fy + '</span><span>' + esc(s.name) + '</span></div><h2 class="a4-t">' + p.t + '</h2>') + p.b + '<div class="a4-f"><span>' + esc(foot) + '</span><span>หน้า ' + (i + 1) + ' / ' + n + '</span></div></section>';
    }).join('');
    var mid = '<span class="small muted">A4 · ' + n + ' หน้า</span>' + (S.admin ? (vc ? '<span class="chip mono">' + ic('shield', 13) + ' ' + esc(vc.code) + '</span>' : (S.vfl ? '<button class="btn sm" data-act="vf-issue">' + ic('shield', 14) + ' ออกรหัสตรวจสอบ</button>' : '')) : '');
    return bar(mid) + (S.admin && !vc && S.vfl ? '<div class="rep-note no-print">' + ic('shield', 15) + ' ยังไม่มีรหัสตรวจสอบของปีงบ ' + fy + ' ปกจึงแสดง QR ไปที่แฟ้ม PA แทน กด “ออกรหัสตรวจสอบ” ก่อนพิมพ์ฉบับส่งจริง</div>' : '') + '<div class="rep-wrap">' + html + '</div>';
  }

  /* ---------- โหมดนำเสนอ ---------- */
  function presSlides(d) {
    var list = [{ k: 'cover' }];
    d.pa.ind.forEach(function (x) { list.push({ k: 'ind', x: x }); });
    list.push({ k: 'ch' }); list.push({ k: 'end' });
    return list;
  }
  function presTitle(s) { return s.k === 'cover' ? 'ปก' : (s.k === 'ind' ? s.x.code + ' ' + indName(s.x.code) : (s.k === 'ch' ? 'ส่วนที่ 2 ประเด็นท้าทาย' : 'ขอบคุณ')); }
  function pPresent() {
    var fy = reportFy(), d = docsOf(fy), exit = S.admin ? 'admin-pa' : 'pa';
    if (!d) { needDocs(fy); return '<div class="pres"><div class="pres-stage"><div class="slide"><div class="sl-in"><div class="sk" style="height:60%"></div></div></div></div></div>'; }
    if (d.pa.hidden || d.pa.locked) return pub('present', '<div class="card empty">' + ic('lock', 18) + ' แฟ้ม PA ปีงบ ' + fy + ' ยังไม่เปิดให้ดู</div>');
    var sl = presSlides(d), i = Math.max(0, Math.min(S.slide || 0, sl.length - 1)), sd = sl[i], s = st(), g = fyRange(fy), body;
    S.slide = i;
    var period = 'ปีงบประมาณ ' + fy + ' · ' + fd(g[0]) + ' – ' + fd(g[1]);
    function trim(t, n) { t = String(t || ''); return t.length > n ? t.slice(0, n - 1) + '…' : t; }
    if (sd.k === 'cover') {
      var ev = 0; d.pa.ind.forEach(function (x) { ev += evidenceOf(x.code, fy).length; });
      var vids = C().videos.filter(function (v) { return shown(v) && (v.pa || v.type === 'pa') && (v.fy ? v.fy === fy : inFy(v.date, fy)); }).length;
      body = '<div class="sl-cover"><div class="row" style="gap:1.4cqw">' + seal('sl-seal') + '<div><div class="sl-eb">' + esc(s.school) + ' ' + esc(s.area) + '</div><div class="sl-small">' + period + '</div></div></div>' +
        '<div><div class="sl-eb">นำเสนอผลการปฏิบัติงานตามข้อตกลงในการพัฒนางาน (PA)</div><h1>' + esc(s.name) + '</h1><p class="sl-txt">ตำแหน่ง ' + esc(s.position || 'ครู') + (s.subject ? ' · ' + esc(s.subject) : '') + '</p>' + (s.tagline ? '<p class="sl-txt muted">' + esc(s.tagline) + '</p>' : '') + '</div>' +
        '<div class="sl-stats"><div><b>' + d.pa.ind.length + '</b><span>ตัวชี้วัด</span></div><div><b>' + ev + '</b><span>หลักฐาน</span></div><div><b>' + vids + '</b><span>วิดีโอการสอน</span></div></div></div>';
    } else if (sd.k === 'ind') {
      var x = sd.x, e = evidenceOf(x.code, fy), photos = (x.photos || []).slice(0, 6), cells = '';
      for (var p = 0; p < 6; p++) cells += photos[p] ? ph(hueOf(x.code + p), 'image', photos[p].cap, '', photos[p].url, photos[p].pos) : '<div class="sl-empty">ภาพที่ ' + (p + 1) + '</div>';
      body = '<div class="sl-head"><span class="sl-code">' + x.code + '</span><div><div class="sl-eb">ด้านที่ ' + indSide(x.code) + ' ' + SIDES[indSide(x.code)] + '</div><h2>' + esc(indName(x.code)) + '</h2></div></div>' +
        '<div class="sl-grid"><div class="sl-tri"><div><b>งาน</b><p>' + esc(trim(x.task, 260)) + '</p></div><div><b>ผลลัพธ์</b><p>' + esc(trim(x.out, 220)) + '</p></div><div><b>ตัวชี้วัด</b><p>' + esc(trim(x.kpi, 220)) + '</p></div></div><div class="sl-photos">' + cells + '</div></div>' +
        '<div class="sl-ev"><span class="sl-small"><b>หลักฐาน ' + e.length + ' รายการ</b></span>' + e.slice(0, 3).map(function (w) { return '<span class="chip">' + ic(w.icon, 13) + ' ' + esc(trim(w.title, 38)) + '</span>'; }).join('') + (e.length > 3 ? '<span class="sl-small muted">และอีก ' + (e.length - 3) + ' รายการ</span>' : '') + '</div>';
    } else if (sd.k === 'ch') {
      var c = d.pa.challenge;
      body = '<div class="sl-head"><span class="sl-code">2</span><div><div class="sl-eb">ส่วนที่ 2 ประเด็นท้าทาย</div><h2>' + esc(c.title || 'ยังไม่ได้กรอกประเด็นท้าทาย') + '</h2></div></div>' +
        '<div class="sl-grid"><div class="sl-tri"><div><b>สภาพปัญหา</b><p>' + esc(trim(c.problem, 300)) + '</p></div><div><b>วิธีดำเนินการ</b><ol>' + c.steps.slice(0, 6).map(function (t) { return '<li>' + esc(trim(t, 90)) + '</li>'; }).join('') + '</ol></div></div>' +
        '<div class="sl-tri"><div><b>เป้าหมายเชิงปริมาณ</b><p>' + esc(trim(c.quant, 220)) + '</p></div><div><b>เป้าหมายเชิงคุณภาพ</b><p>' + esc(trim(c.qual, 220)) + '</p></div><div class="sl-result"><b>ผลที่เกิดขึ้น</b><p>' + esc(trim(c.result, 260)) + '</p></div></div></div>';
    } else {
      var vc = S.admin ? reportCode(fy) : null, target = vc ? vfUrl(vc.code) : siteUrl() + '#pa';
      body = '<div class="sl-end"><div><div class="sl-eb">ขอบคุณคณะกรรมการ</div><h1>ขอบคุณครับ</h1><p class="sl-txt">ดูหลักฐานทั้งหมด วิดีโอ และรายงานฉบับเต็มได้ที่เว็บแฟ้มผลงาน หรือสแกน QR</p>' + (vc ? '<p class="sl-small muted">รหัสตรวจสอบเอกสาร <span class="mono">' + esc(vc.code) + '</span></p>' : '<p class="sl-small muted mono">' + esc(siteUrl()) + '</p>') + '</div><div class="sl-qr">' + qrSvg(target, 260, 'QR แฟ้มผลงาน') + '</div></div>';
    }
    var jump = '<select class="inp pres-jump" id="pres-jump" aria-label="ไปที่สไลด์">' + sl.map(function (x, j) { var t = presTitle(x); return '<option value="' + j + '"' + (j === i ? ' selected' : '') + '>' + (j + 1) + '. ' + esc(trim(t, 40)) + '</option>'; }).join('') + '</select>';
    var dots = sl.map(function (x, j) { return '<button class="pdot' + (j === i ? ' on' : '') + '" data-act="pres-go" data-i="' + j + '" aria-label="สไลด์ ' + (j + 1) + '"></button>'; }).join('');
    return '<div class="pres"><div class="pres-top"><b>' + ic('slides', 18) + ' โหมดนำเสนอ</b><span class="small" style="opacity:.8">' + period + '</span><span class="sp"></span>' + jump +
      '<button class="btn on-dark" data-act="pres-fs">' + ic('ext', 16) + ' เต็มจอ</button><a class="btn on-dark" href="#' + exit + '">' + ic('x', 16) + ' ออก</a></div>' +
      '<div class="pres-stage"><section class="slide" aria-roledescription="สไลด์" aria-label="' + esc((i + 1) + ' จาก ' + sl.length + ': ' + presTitle(sd)) + '"><div class="sl-in">' + body + '</div><span class="sl-no">' + (i + 1) + ' / ' + sl.length + '</span></section></div>' +
      '<div class="pres-bot"><button class="btn on-dark" data-act="pres-go" data-i="' + (i - 1) + '"' + (i === 0 ? ' disabled' : '') + '>' + ic('left', 16) + ' ก่อนหน้า</button><div class="pdots">' + dots + '</div><button class="btn light" data-act="pres-go" data-i="' + (i + 1) + '"' + (i === sl.length - 1 ? ' disabled' : '') + '>ถัดไป ' + ic('chev', 16) + '</button></div>' +
      '<p class="pres-hint">ใช้ปุ่มลูกศร ← → หรือ Space เพื่อเปลี่ยนสไลด์ · Esc เพื่อออก</p></div>';
  }
  function presGo(i) { var d = docsOf(reportFy()); if (!d) return; var n = presSlides(d).length; S.slide = Math.max(0, Math.min(n - 1, i)); render(); }

  /* ---------- เหตุการณ์ ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act'), k = el.getAttribute('data-k');
    if ((act === 'open-work' || act === 'open-video') && !S.admin) beacon('hit', { k: act === 'open-work' ? 'w' : 'v', id: el.getAttribute('data-id') });
    switch (act) {
      case 'stat-range': S.statRange = +k; render(); break;
      case 'stat-mode': S.statMode = k; render(); break;
      case 'stat-reload': S.statsErr = ''; needStats(true); break;
      case 'stat-csv': statCsv(); break;
      case 'vf-reload': S.vflErr = ''; needVfl(true); break;
      case 'vf-issue':
        confirmBox('ออกรหัสตรวจสอบสำหรับรายงาน PA ปีงบ ' + S.fy + '?' + (reportCode(S.fy) ? ' รหัสเดิมของปีนี้จะถูกยกเลิก' : '') + ' ระบบจะบันทึกสรุปข้อมูลแฟ้ม ณ วันนี้ไว้ใช้เทียบ', 'ออกรหัส', function () {
          var old = reportCode(S.fy);
          vfCall('issueReport', { fy: S.fy }, 'ออกรหัสแล้ว พิมพ์รายงานได้เลย', function (res) { if (old) vfCall('revokeReport', { code: old.code, revoked: true }, ''); });
        });
        break;
      case 'vf-qr': if (k) qrModal(k, el.getAttribute('data-t') || 'รายงาน PA'); break;
      case 'qr-dl': if (S.qrCode) qrDownload(S.qrCode); break;
      case 'copy-vf': if (S.qrCode) copyText(vfUrl(S.qrCode), 'คัดลอกลิงก์ตรวจสอบแล้ว'); break;
      case 'vf-revoke': var on = el.getAttribute('data-on') === '1'; confirmBox(on ? 'ยกเลิกรหัส ' + esc(k) + '? ผู้ที่สแกนจะเห็นว่ารหัสนี้ถูกยกเลิก' : 'ใช้งานรหัส ' + esc(k) + ' อีกครั้ง?', on ? 'ยกเลิกรหัส' : 'ใช้งาน', function () { vfCall('revokeReport', { code: k, revoked: on }, on ? 'ยกเลิกรหัสแล้ว' : 'ใช้งานรหัสแล้ว'); }, on); break;
      case 'pres-go': if (!el.disabled) presGo(+el.getAttribute('data-i')); break;
      case 'pres-fs':
        var de = document.documentElement;
        if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen(); }
        else if (de.requestFullscreen) de.requestFullscreen().catch(function () { toast('เบราว์เซอร์นี้เปิดเต็มจอไม่ได้ กด F11 แทน'); });
        else toast('เบราว์เซอร์นี้เปิดเต็มจอไม่ได้ กด F11 แทน');
        break;
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.getAttribute) return;
    if (t.id === 'pres-jump') presGo(+t.value);
    if (t.id === 'vf-file' && t.files && t.files[0]) {
      var f = t.files[0], code = route().slice(7).toUpperCase();
      sha256File(f, function (err, h) { S.vfCmp = { code: code, name: f.name, hash: h, err: err }; render(); });
    }
    var vc = t.getAttribute('data-vfhash');
    if (vc && t.files && t.files[0]) {
      var file = t.files[0];
      sha256File(file, function (err, h) { if (err) { toast(err); return; } vfCall('setVerifyHash', { code: vc, hash: h, name: file.name }, 'บันทึกลายนิ้วมือของไฟล์ “' + file.name + '” แล้ว'); });
    }
  });
  document.addEventListener('submit', function (e) {
    if (e.target.id !== 'vf-form') return;
    e.preventDefault();
    var c = String($('vf-code').value || '').toUpperCase().replace(/\s+/g, '').replace(/[^A-Z0-9-]/g, '');
    if (!c) { toast('กรุณากรอกรหัสตรวจสอบ'); return; }
    delete S.vfRes[c]; S.vfCmp = null; location.hash = 'verify-' + c;
  });
  document.addEventListener('keydown', function (e) {
    if (route() !== 'present' || $('modal-root') && $('modal-root').innerHTML) return;
    if (e.target && /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); presGo(S.slide + 1); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); presGo(S.slide - 1); }
    else if (e.key === 'Home') presGo(0);
    else if (e.key === 'Escape' && !document.fullscreenElement) location.hash = S.admin ? 'admin-pa' : 'pa';
  });


  /* =====================================================================
     เฟส 7: ปฏิทิน · LINE OA · ผู้ช่วย AI · สำรองข้อมูล · ความปลอดภัย (2FA)
     ===================================================================== */
  var CAL_T = { deadline: ['กำหนดส่ง', 'var(--bad)'], meeting: ['ประชุม', 'var(--s2)'], training: ['อบรม/พัฒนา', 'var(--s3)'], teach: ['การสอน/กิจกรรม', 'var(--accent)'], personal: ['ส่วนตัว', 'var(--muted)'], sys: ['จากระบบ', 'var(--ink)'] };
  var NOTIFY_T = { committee: ['กรรมการส่งผลประเมิน', 'ทันทีที่กรรมการแต่ละคนกดส่งผล'], request: ['กรรมการขอหลักฐานเพิ่ม', 'ทันทีที่กรรมการกดขอหลักฐานในหน้าประเมิน'], digest: ['สรุปประจำวัน 07:00 น.', 'กิจกรรมวันนี้ กำหนดส่งใกล้ถึง ผู้ตอบแบบประเมินใหม่ (ส่งเฉพาะวันที่มีเรื่อง)'], security: ['ความปลอดภัย', 'เข้าสู่ระบบจากอุปกรณ์ใหม่ ใส่รหัสผิดจนถูกล็อก เปิด/ปิด 2FA กู้คืนข้อมูล'], backup: ['สำรองข้อมูลไม่สำเร็จ', 'แจ้งเมื่อการสำรองอัตโนมัติมีปัญหา'] };
  var TH_WD = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
  S.calMonth = ''; S.cal = null; S.ops = null; S.bk = null; S.sec = null; S.aiUndo = null;

  function opsSum() { return (D.admin && D.admin.ops) || { ai: false, line: false, twofa: false, lastBackup: 0, cron: false }; }
  function todayIso() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function isoPlus(iso, n) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]) + n * 864e5).toISOString().slice(0, 10); }
  function daysTo(iso) { var p = iso.split('-'), t = todayIso().split('-'); return Math.round((Date.UTC(+p[0], +p[1] - 1, +p[2]) - Date.UTC(+t[0], +t[1] - 1, +t[2])) / 864e5); }
  function adminCall(action, data, msg, cb, loader) {
    api(action, data, { loader: loader === undefined ? 'กำลังบันทึก' : loader, timeout: 90000 }, function (err, res) {
      if (err) { var fe = $('f-err'); if (fe) fe.innerHTML = '<div class="err">' + esc(err) + '</div>'; else toast(err); return; }
      if (cb) cb(res); if (msg) toast(msg);
    });
  }
  function dlBlob(text, name, type) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: type })); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 500);
  }

  /* =====================================================================
     1) ปฏิทิน
     ===================================================================== */
  function sysEvents() {
    if (!S.admin) return [];
    var out = [], fy = S.fy, L = S.comList[fy], ev = (D.admin || {}).evalSum || {};
    (L ? L.list : []).forEach(function (c) { if (c.due && c.score.status !== 'submitted') out.push({ id: 'sys-c' + c.id, date: c.due, title: 'ครบกำหนดกรรมการส่งผล: ' + c.name, type: 'sys', href: 'admin-committee' }); });
    (ev.survey || []).forEach(function (r) { if (r.isOpen && r.closeAt) out.push({ id: 'sys-s' + r.id, date: r.closeAt, title: 'ปิดรับแบบประเมิน ' + r.label, type: 'sys', href: 'admin-survey' }); });
    out.push({ id: 'sys-r1', date: (fy - 543) + '-03-31', title: 'สิ้นรอบเลื่อนเงินเดือน รอบ 1', type: 'sys', href: 'admin-salary' });
    out.push({ id: 'sys-r2', date: (fy - 543) + '-09-30', title: 'สิ้นปีงบ ' + fy + ' · สิ้นรอบ PA และเลื่อนเงินเดือน รอบ 2', type: 'sys', href: 'admin-pa' });
    return out;
  }
  function calEvents() { return (S.admin ? (S.cal ? S.cal.list : []) : (D.events || [])).concat(sysEvents()); }
  function onDay(e, iso) { return e.date <= iso && (e.end || e.date) >= iso; }
  function evChip(e) {
    var t = CAL_T[e.type] || CAL_T.teach;
    return '<button class="pc-ev' + (e.done ? ' done' : '') + (e.type === 'sys' ? ' sys' : '') + '" style="--c:' + t[1] + '" data-act="cal-open" data-id="' + esc(e.id) + '" title="' + esc(e.title) + '">' + (e.time ? '<b>' + esc(e.time.split('-')[0]) + '</b> ' : '') + esc(e.title) + '</button>';
  }
  function monthGrid(evs) {
    if (!S.calMonth) S.calMonth = todayIso().slice(0, 7);
    var p = S.calMonth.split('-'), y = +p[0], m = +p[1] - 1, first = new Date(y, m, 1).getDay(), n = new Date(y, m + 1, 0).getDate(), today = todayIso(), cells = '';
    for (var i = 0; i < first; i++) cells += '<div class="pc-d out"></div>';
    for (var d = 1; d <= n; d++) {
      var iso = S.calMonth + '-' + ('0' + d).slice(-2), list = evs.filter(function (e) { return onDay(e, iso); });
      cells += '<div class="pc-d' + (iso === today ? ' today' : '') + (list.length ? ' has' : '') + '"' + (S.admin ? ' data-act="cal-new" data-k="' + iso + '"' : '') + '><span class="pc-n">' + d + '</span>' + list.slice(0, 3).map(evChip).join('') + (list.length > 3 ? '<span class="pc-more">+' + (list.length - 3) + '</span>' : '') + '</div>';
    }
    while ((first + n) % 7) { cells += '<div class="pc-d out"></div>'; n++; }
    return '<div class="pc-bar"><button class="btn icon" data-act="cal-mon" data-k="-1" aria-label="เดือนก่อน">' + ic('left', 16) + '</button><h3>' + TH_MF[m] + ' ' + (y + 543) + '</h3><button class="btn icon" data-act="cal-mon" data-k="1" aria-label="เดือนถัดไป">' + ic('chev', 16) + '</button><button class="btn sm" data-act="cal-mon" data-k="0">วันนี้</button><span class="sp"></span>' +
      '<div class="pc-leg">' + Object.keys(CAL_T).filter(function (k) { return S.admin || k !== 'sys' && k !== 'personal'; }).map(function (k) { return '<span><i style="background:' + CAL_T[k][1] + '"></i>' + CAL_T[k][0] + '</span>'; }).join('') + '</div></div>' +
      '<div class="pc-grid" role="grid">' + TH_WD.map(function (w) { return '<div class="pc-h">' + w + '</div>'; }).join('') + cells + '</div>';
  }
  function upcoming(evs, days) {
    var t = todayIso(), lim = isoPlus(t, days), list = evs.filter(function (e) { return (e.end || e.date) >= t && e.date <= lim && !e.done; }).sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });
    if (!list.length) return '<p class="small muted">ไม่มีกิจกรรมใน ' + days + ' วันข้างหน้า</p>';
    return '<div class="pc-up">' + list.map(function (e) {
      var t2 = CAL_T[e.type] || CAL_T.teach, dd = daysTo(e.date), p = e.date.split('-');
      return '<button class="pc-row" data-act="cal-open" data-id="' + esc(e.id) + '"><span class="pc-date" style="--c:' + t2[1] + '"><b>' + (+p[2]) + '</b>' + TH_M[+p[1] - 1] + '</span><span style="flex:1;min-width:0"><b>' + esc(e.title) + '</b><span class="small muted">' + t2[0] + (e.time ? ' · ' + esc(e.time) + ' น.' : '') + (e.end ? ' · ถึง ' + fd(e.end) : '') + '</span></span><span class="small ' + (dd <= 3 ? 'warn-t' : 'muted') + '">' + (dd <= 0 ? 'วันนี้' : dd === 1 ? 'พรุ่งนี้' : 'อีก ' + dd + ' วัน') + '</span></button>';
    }).join('') + '</div>';
  }
  function pCalendar() {
    var evs = calEvents();
    return pub('calendar', '<div class="sec-h"><div><span class="eyebrow">' + esc(st().name) + '</span><h1>ปฏิทินกิจกรรม</h1><p class="muted">การอบรม กิจกรรมการสอน และงานสำคัญที่เปิดเผยต่อสาธารณะ</p></div></div>' +
      '<div class="pc-layout"><div class="card">' + monthGrid(evs) + '</div><aside class="card"><h3>กำลังจะมาถึง</h3>' + upcoming(evs, 60) + '</aside></div>');
  }
  function needCal(force) {
    if ((S.cal && !force) || S.calLoading) return; S.calLoading = true;
    api('calList', {}, { loader: false }, function (err, res) { S.calLoading = false; if (err) { toast(err); return; } S.cal = res; if (route() === 'admin-calendar') render(); });
  }
  function aCalendar() {
    if (!S.cal) { needCal(); return adminShell('admin-calendar', 'ปฏิทิน', 'กำลังโหลด', '', '<div class="card"><div class="sk" style="height:320px"></div></div>'); }
    if (!S.comList[S.fy]) needComList(S.fy);
    var evs = calEvents();
    return adminShell('admin-calendar', 'ปฏิทิน', 'กดวันในปฏิทินเพื่อเพิ่มกิจกรรม · ตั้งเตือนล่วงหน้าได้ ระบบสรุปส่งทาง LINE ทุกเช้า 07:00 น. · รายการ “จากระบบ” ดึงจากกรรมการ แบบประเมิน และรอบเลื่อนเงินเดือนให้อัตโนมัติ',
      '<a class="btn" href="#calendar">' + ic('eye', 16) + ' ดูแบบสาธารณะ</a><button class="btn primary" data-act="cal-new" data-k="">' + ic('plus', 16) + ' เพิ่มกิจกรรม</button>',
      (opsSum().line ? '' : '<div class="note">' + ic('bell', 15) + ' ยังไม่ได้เชื่อม LINE OA การเตือนล่วงหน้าจะยังไม่ส่ง <a href="#admin-ops">ตั้งค่าการเชื่อมต่อ</a></div>') +
      '<div class="pc-layout" style="margin-top:12px"><div class="card">' + monthGrid(evs) + '</div><aside class="card"><h3>30 วันข้างหน้า</h3>' + upcoming(evs, 30) + '</aside></div>');
  }
  function calFind(id) { return findBy(calEvents(), 'id', id); }
  function gcalLink(e) {
    var s = e.date.replace(/-/g, ''), en = isoPlus(e.end || e.date, 1).replace(/-/g, '');
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(e.title) + '&dates=' + s + '/' + en + '&details=' + encodeURIComponent((e.time ? 'เวลา ' + e.time + ' น.\n' : '') + (e.note || ''));
  }
  function icsOf(e) {
    var s = e.date.replace(/-/g, ''), en = isoPlus(e.end || e.date, 1).replace(/-/g, ''), stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
    function q(t) { return String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//WEBPA//TH', 'BEGIN:VEVENT', 'UID:' + e.id + '@webpa', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + s, 'DTEND;VALUE=DATE:' + en, 'SUMMARY:' + q(e.title), 'DESCRIPTION:' + q((e.time ? 'เวลา ' + e.time + ' น. ' : '') + (e.note || '')), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  }
  function calOpen(id) {
    var e = calFind(id); if (!e) return;
    if (e.type === 'sys') { location.hash = e.href; return; }
    var t = CAL_T[e.type] || CAL_T.teach;
    openModal(esc(e.title), '<dl class="kvlist small"><dt>วันที่</dt><dd>' + fd(e.date) + (e.end ? ' – ' + fd(e.end) : '') + '</dd>' + (e.time ? '<dt>เวลา</dt><dd>' + esc(e.time) + ' น.</dd>' : '') + '<dt>ประเภท</dt><dd><span class="pill" style="background:color-mix(in srgb,' + t[1] + ' 14%,transparent);color:inherit">' + t[0] + '</span></dd>' +
      (e.note ? '<dt>รายละเอียด</dt><dd style="white-space:pre-wrap">' + esc(e.note) + '</dd>' : '') + (S.admin ? '<dt>การเปิดเผย</dt><dd>' + (e.vis === 'public' ? 'สาธารณะ' : 'ส่วนตัว') + '</dd><dt>เตือนล่วงหน้า</dt><dd>' + (e.remind === '' ? 'ไม่เตือน' : e.remind ? e.remind + ' วัน' : 'วันงาน') + '</dd>' : '') + '</dl>',
      '<a class="btn" href="' + esc(gcalLink(e)) + '" target="_blank" rel="noopener">' + ic('cal', 16) + ' Google Calendar</a><button class="btn" data-act="cal-ics" data-id="' + esc(e.id) + '">' + ic('download', 16) + ' ไฟล์ .ics</button>' +
      (S.admin ? '<button class="btn danger" data-act="cal-del" data-id="' + esc(e.id) + '">' + ic('trash', 16) + ' ลบ</button><button class="btn primary" data-act="cal-edit" data-id="' + esc(e.id) + '">' + ic('edit', 16) + ' แก้ไข</button>' : ''));
  }
  function calForm(e) {
    e = e || { id: '', date: todayIso(), end: '', time: '', title: '', type: 'teach', note: '', vis: 'private', remind: 1, done: false };
    S.calEdit = e.id;
    openModal(e.id ? 'แก้ไขกิจกรรม' : 'เพิ่มกิจกรรม',
      '<div class="field"><label for="cf-title">ชื่อกิจกรรม</label><input id="cf-title" class="inp" maxlength="150" value="' + esc(e.title) + '" placeholder="เช่น ส่งแผนการจัดการเรียนรู้"></div>' +
      '<div class="grid3"><div class="field"><label for="cf-date">วันที่</label><input id="cf-date" type="date" class="inp" value="' + esc(e.date) + '"></div><div class="field"><label for="cf-end">ถึงวันที่ (ถ้าหลายวัน)</label><input id="cf-end" type="date" class="inp" value="' + esc(e.end) + '"></div><div class="field"><label for="cf-time">เวลา</label><input id="cf-time" class="inp" value="' + esc(e.time) + '" placeholder="09:00-12:00"></div></div>' +
      '<div class="grid3"><div class="field"><label for="cf-type">ประเภท</label><select id="cf-type" class="inp">' + Object.keys(CAL_T).filter(function (k) { return k !== 'sys'; }).map(function (k) { return '<option value="' + k + '"' + (e.type === k ? ' selected' : '') + '>' + CAL_T[k][0] + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="cf-remind">เตือนทาง LINE</label><select id="cf-remind" class="inp">' + [['', 'ไม่เตือน'], [0, 'เช้าวันงาน'], [1, 'ล่วงหน้า 1 วัน'], [3, 'ล่วงหน้า 3 วัน'], [7, 'ล่วงหน้า 7 วัน'], [14, 'ล่วงหน้า 14 วัน']].map(function (o) { return '<option value="' + o[0] + '"' + (String(e.remind) === String(o[0]) ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="cf-vis">การเปิดเผย</label><select id="cf-vis" class="inp"><option value="private"' + (e.vis !== 'public' ? ' selected' : '') + '>ส่วนตัว</option><option value="public"' + (e.vis === 'public' ? ' selected' : '') + '>สาธารณะ</option></select></div></div>' +
      '<div class="field"><label for="cf-note">รายละเอียด</label><textarea id="cf-note" class="inp" rows="3" maxlength="500">' + esc(e.note) + '</textarea></div>' + (e.id ? chk('cf-done', e.done, 'ทำเสร็จแล้ว (ไม่เตือนอีก)') : '') + '<div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="cal-save">' + ic('check', 16) + ' บันทึก</button>');
  }

  /* =====================================================================
     2) การเชื่อมต่อ: LINE OA · ผู้ช่วย AI · งานอัตโนมัติ
     ===================================================================== */
  function needOps(force) {
    if ((S.ops && !force) || S.opsLoading) return; S.opsLoading = true;
    api('opsGet', {}, { loader: false }, function (err, res) { S.opsLoading = false; if (err) { toast(err); return; } setOps(res); if (route() === 'admin-ops') render(); });
  }
  function setOps(res) {
    S.ops = res; var o = opsSum();
    o.line = !!(res.line.token && res.line.to); o.ai = !!(res.ai.any || res.ai.key); o.cron = !!res.cron.on;
    if (D.admin) D.admin.ops = o;
  }
  /* ผู้ให้บริการ AI ที่รองรับ (key เก็บที่ฝั่ง GAS ไม่ส่งกลับมาที่หน้าเว็บ) */
  var AIP = {
    gemini: { c: '#1a73e8', ph: 'AQ.… (หรือ AIza…) จาก Google AI Studio', url: 'https://aistudio.google.com/apikey', site: 'Google AI Studio', note: 'มีโควตาใช้ฟรีรายวัน เหมาะเป็นเจ้าหลัก' },
    claude: { c: '#d97757', ph: 'sk-ant-… จาก Claude Console', url: 'https://console.anthropic.com/settings/keys', site: 'Claude Console (Anthropic)', note: 'เขียนภาษาไทยเป็นธรรมชาติ ต้องเติมเครดิตก่อนใช้' },
    grok: { c: '#111111', ph: 'xai-… จาก xAI Console', url: 'https://console.x.ai', site: 'xAI Console', note: 'ต้องเติมเครดิตก่อนใช้' },
    openai: { c: '#10a37f', ph: 'sk-… จาก OpenAI Platform', url: 'https://platform.openai.com/api-keys', site: 'OpenAI Platform', note: 'ต้องเติมเครดิตก่อนใช้' }
  };
  function aiCard(o) {
    var A = o.ai, cfg = o.cfg, provs = A.provs || [], v = S.aiView && findBy(provs, 'id', S.aiView) ? S.aiView : cfg.aiProvider || 'gemini', P = findBy(provs, 'id', v) || { id: v, name: v, key: '', model: '', models: [] }, I = AIP[v];
    var any = provs.some(function (x) { return x.key; }), main = findBy(provs, 'id', cfg.aiProvider) || {};
    var tabs = '<div class="seg ai-prov" role="tablist" aria-label="ผู้ให้บริการ AI">' + provs.map(function (x) { return '<button type="button" role="tab" aria-selected="' + (x.id === v) + '" data-act="op-ai-view" data-k="' + x.id + '" class="' + (x.id === v ? 'on' : '') + '"><i style="background:' + AIP[x.id].c + '"></i>' + esc(x.name) + (x.id === cfg.aiProvider ? ' ★' : '') + (x.key ? ' ✓' : '') + '</button>'; }).join('') + '</div>';
    var avail = o.available && o.testProv === v ? o.available : [], opts = P.models.concat(avail.filter(function (m) { return P.models.indexOf(m) < 0; }));
    var body = '<div class="grid2"><div class="field"><label for="op-akey">' + esc(P.name) + ' API key</label><input id="op-akey" type="password" class="inp mono" autocomplete="off" placeholder="' + (P.key ? 'บันทึกไว้แล้ว ' + esc(P.key) + ' · ใส่ใหม่เพื่อเปลี่ยน' : esc(I.ph)) + '"></div>' +
      '<div class="field"><label for="op-amodel">รุ่น AI</label><input id="op-amodel" class="inp mono" list="op-amodels" value="' + esc(P.model) + '" maxlength="60" autocomplete="off"><datalist id="op-amodels">' + opts.map(function (m) { return '<option value="' + esc(m) + '">'; }).join('') + '</datalist><span class="hint">เลือกจากรายการ หรือพิมพ์ชื่อรุ่นใหม่ได้ · กด “ทดสอบ” เพื่อดูรุ่นที่ key นี้ใช้ได้</span></div></div>' +
      (avail.length || (o.available && o.testProv === v) ? '<p class="small">' + (o.ok ? '<span class="pill good">รุ่นที่เลือกใช้ได้</span>' : '<span class="pill warn">รุ่นที่เลือกไม่อยู่ในรายการ</span>') + ' รุ่นที่บัญชีนี้ใช้ได้: ' + (avail.length ? avail.map(function (m) { return '<button class="chip" data-act="op-ai-pick" data-k="' + esc(m) + '">' + esc(m) + '</button>'; }).join(' ') : '-') + '</p>' : '') +
      chk('op-amain', v === cfg.aiProvider, 'ใช้ ' + esc(P.name) + ' เป็นผู้ช่วยหลัก') + chk('op-afb', cfg.aiFallback !== false, 'สำรองอัตโนมัติ: ถ้าเจ้าหลักใช้ไม่ได้ (โควตาเต็ม ขัดข้อง) ให้ลองเจ้าอื่นที่ใส่ key ไว้') +
      '<div class="row" style="gap:6px"><button class="btn primary" data-act="op-save-ai">' + ic('check', 16) + ' บันทึก</button><button class="btn" data-act="op-ai-test" data-k="' + v + '"' + (P.key ? '' : ' disabled') + '>' + ic('search', 16) + ' ทดสอบ</button>' + (P.key ? '<button class="btn danger" data-act="op-clear" data-k="ai-' + v + '">ลบ key</button>' : '') + '</div>' +
      '<details class="howto"><summary>วิธีขอ ' + esc(P.name) + ' API key</summary><ol><li>เข้า <a href="' + I.url + '" target="_blank" rel="noopener">' + esc(I.site) + '</a> แล้วสร้าง API key (' + esc(I.note) + ')</li><li>คัดลอก key มาวาง กดบันทึก แล้วกดทดสอบ</li><li>ระบบส่งให้ AI เฉพาะข้อความในแฟ้มที่ครูเขียนและตัวเลขสรุป ไม่ส่งชื่อนักเรียน และสั่งให้เว้นตัวเลขที่ไม่รู้เป็น [ตัวเลข]</li></ol></details>';
    return '<div class="card ops-card"><div class="ops-h"><span class="ops-ic" style="--c:var(--s1)">' + ic('spark', 20) + '</span><div style="flex:1"><h3>ผู้ช่วยเขียนด้วย AI</h3><span class="small muted">Gemini · Claude · Grok · ChatGPT · ผู้ช่วยหลักตอนนี้: <b>' + esc(main.name || '-') + '</b> ' + esc(main.model || '') + ' · ใช้วันนี้ ' + A.today + '/' + A.max + ' ครั้ง</span></div>' + (main.key ? '<span class="pill good">พร้อมใช้</span>' : (any ? '<span class="pill warn">เจ้าหลักยังไม่มี key</span>' : '<span class="pill off">ยังไม่ตั้งค่า</span>')) + '</div>' + tabs + body +
      (any ? '<div class="field" style="margin-top:6px"><label for="op-polish">ลองเกลาข้อความ</label><textarea id="op-polish" class="inp" rows="3" maxlength="3000" placeholder="วางข้อความที่อยากให้เป็นภาษาราชการ"></textarea></div><div class="row"><button class="btn" data-act="op-polish">' + ic('spark', 16) + ' เกลาภาษา</button></div><div id="op-polish-out"></div>' : '') + '</div>';
  }
  function aOps() {
    if (!S.ops) { needOps(); return adminShell('admin-ops', 'การเชื่อมต่อ', 'กำลังโหลด', '', '<div class="card"><div class="sk" style="height:300px"></div></div>'); }
    var o = S.ops, L = o.line, A = o.ai, cfg = o.cfg, lineOk = !!(L.token && L.to);
    var line = '<div class="card ops-card"><div class="ops-h"><span class="ops-ic" style="--c:#06c755">' + ic('chat', 20) + '</span><div style="flex:1"><h3>LINE OA แจ้งเตือน</h3><span class="small muted">ส่งข้อความหาครูผ่าน Messaging API · ส่งเดือนนี้แล้ว ' + L.month + ' ข้อความ (แพ็กเกจฟรีส่งได้จำกัดต่อเดือน)</span></div>' + (lineOk ? '<span class="pill good">เชื่อมแล้ว</span>' : '<span class="pill off">ยังไม่เชื่อม</span>') + '</div>' +
      '<div class="grid2"><div class="field"><label for="op-ltok">Channel access token (long-lived)</label><input id="op-ltok" type="password" class="inp mono" autocomplete="off" placeholder="' + (L.token ? 'บันทึกไว้แล้ว ' + esc(L.token) + ' · ใส่ใหม่เพื่อเปลี่ยน' : 'วางจาก LINE Developers') + '"></div>' +
      '<div class="field"><label for="op-lto">ผู้รับ (User ID หรือ Group ID)</label><input id="op-lto" class="inp mono" autocomplete="off" placeholder="' + (L.to ? esc(L.toName) + ' ' + esc(L.to) : 'U… ของครู หรือผูกด้วยรหัสด้านล่าง') + '"></div></div>' +
      '<div class="row" style="gap:6px"><button class="btn primary" data-act="op-save-line">' + ic('check', 16) + ' บันทึก</button><button class="btn" data-act="op-line-test"' + (lineOk ? '' : ' disabled') + '>' + ic('bell', 16) + ' ส่งข้อความทดสอบ</button><button class="btn" data-act="op-line-bind"' + (L.token ? '' : ' disabled') + '>' + ic('link', 16) + ' ผูกกับกลุ่ม LINE ด้วยรหัส</button>' + (L.token || L.to ? '<button class="btn danger" data-act="op-clear" data-k="line">ลบการตั้งค่า</button>' : '') + '</div><div id="op-bind"></div>' +
      '<details class="howto"><summary>วิธีตั้งค่า LINE OA (ทำครั้งเดียว ประมาณ 10 นาที)</summary><ol>' +
      '<li>เข้า <a href="https://developers.line.biz/console/" target="_blank" rel="noopener">LINE Developers Console</a> ด้วยบัญชี LINE ของครู สร้าง Provider แล้วสร้าง Channel ประเภท <b>Messaging API</b> (ได้ LINE OA มาพร้อมกัน)</li>' +
      '<li>แท็บ <b>Messaging API</b> → Channel access token (long-lived) กด Issue แล้วคัดลอกมาวางช่องแรก</li>' +
      '<li>แท็บ <b>Basic settings</b> → เลื่อนลงหา <b>Your user ID</b> (ขึ้นต้นด้วย U) คัดลอกมาวางช่องผู้รับ แล้วสแกน QR ของ OA เพิ่มเป็นเพื่อน</li>' +
      '<li>กด “บันทึก” แล้ว “ส่งข้อความทดสอบ” ถ้าได้รับข้อความในแชต OA แปลว่าใช้ได้</li>' +
      '<li>ถ้าต้องการให้แจ้งในกลุ่ม: ตั้ง Webhook URL ในแท็บ Messaging API เป็น <span class="mono small" style="word-break:break-all">' + esc(GAS_URL) + '</span> เปิด Use webhook เชิญ OA เข้ากลุ่ม แล้วกด “ผูกกับกลุ่ม LINE ด้วยรหัส” (ปุ่ม Verify ของ LINE อาจขึ้นว่าไม่สำเร็จเพราะ Apps Script ตอบแบบเปลี่ยนเส้นทาง แต่การผูกยังใช้ได้)</li></ol></details></div>';
    var notify = '<div class="card ops-card"><h3>เรื่องที่จะแจ้งเตือน</h3><div class="ops-list">' + Object.keys(NOTIFY_T).map(function (k) { return '<label class="ops-tg"><input type="checkbox" data-notify="' + k + '"' + (cfg.notify[k] ? ' checked' : '') + '><span><b>' + NOTIFY_T[k][0] + '</b><span class="small muted">' + NOTIFY_T[k][1] + '</span></span></label>'; }).join('') + '</div></div>';
    var cron = '<div class="card ops-card"><div class="ops-h"><span class="ops-ic" style="--c:var(--accent)">' + ic('refresh', 20) + '</span><div style="flex:1"><h3>งานอัตโนมัติประจำวัน 07:00 น.</h3><span class="small muted">สำรองข้อมูลทุกสัปดาห์ · ส่งสรุปทาง LINE · ล้างการเข้าระบบที่หมดอายุ · เก็บบันทึกการใช้งานล่าสุด 5,000 แถว</span></div>' + (o.cron.on ? '<span class="pill good">เปิดอยู่</span>' : '<span class="pill warn">ยังไม่เปิด</span>') + '</div>' +
      (o.cron.last ? '<p class="small">ทำงานล่าสุด ' + fdt(o.cron.last) + ' · ' + esc(o.cron.msg) + '</p>' : '<p class="small muted">ยังไม่เคยทำงาน</p>') +
      '<div class="row"><button class="btn ' + (o.cron.on ? '' : 'primary') + '" data-act="op-cron" data-k="' + (o.cron.on ? '0' : '1') + '">' + (o.cron.on ? 'ปิดงานอัตโนมัติ' : ic('check', 16) + ' เปิดงานอัตโนมัติ') + '</button></div></div>';
    var ai = aiCard(o);
    return adminShell('admin-ops', 'การเชื่อมต่อ', 'LINE OA สำหรับแจ้งเตือน · ผู้ช่วย AI · งานอัตโนมัติ · token และ key เก็บใน Script Properties ไม่แสดงกลับมาที่หน้าเว็บ', '', '<div class="ops-grid">' + line + notify + cron + ai + '</div>');
  }

  /* ---------- ผู้ช่วย AI ในหน้าแก้ไขแฟ้ม ---------- */
  function aiStrip(kind, code) {
    if (!opsSum().ai) return '<div class="ai-strip off">' + ic('spark', 15) + ' <span class="small">มีผู้ช่วย AI ช่วยร่างข้อความ</span> <a class="small" href="#admin-ops" data-act="close-modal">ตั้งค่า</a></div>';
    return '<div class="ai-strip">' + ic('spark', 15) + '<input id="ai-extra" class="inp" maxlength="600" placeholder="ข้อมูลเพิ่มเติมให้ AI เช่น ชั้น ป.5 เรื่องเศษส่วน (ไม่ใส่ชื่อนักเรียน)"><button class="btn sm primary" data-act="ai-run" data-k="' + kind + '" data-code="' + (code || '') + '">' + ic('spark', 14) + ' ร่าง/ปรับให้</button><button class="btn sm" data-act="ai-undo" id="ai-undo" hidden>ย้อนกลับ</button><span class="small muted" id="ai-msg">AI จะปรับจากข้อความที่มีอยู่ ตรวจทานก่อนบันทึก</span></div>';
  }
  function aiFill(map) {
    S.aiUndo = {}; Object.keys(map).forEach(function (id) { var el = $(id); if (el && map[id] != null) { S.aiUndo[id] = el.value; el.value = map[id]; el.classList.add('ai-new'); } });
    var u = $('ai-undo'); if (u) u.hidden = false;
  }
  function aiRun(kind, code, btn) {
    var extra = ($('ai-extra') || {}).value || '', msg = $('ai-msg'), ctx;
    if (kind === 'ind') ctx = { code: code, name: indName(code), cur: { task: $('pe-task').value, out: $('pe-out').value, kpi: $('pe-kpi').value }, ev: evidenceOf(code, S.fy).map(function (e) { return e.title; }), extra: extra };
    else ctx = { cur: { title: $('ch-title').value, problem: $('ch-problem').value, steps: $('ch-steps').value.split('\n'), quant: $('ch-quant').value, qual: $('ch-qual').value }, extra: extra };
    if (btn) btn.disabled = true; if (msg) msg.textContent = 'กำลังให้ AI เขียน ประมาณ 5–20 วินาที…';
    api('aiWrite', { task: kind, ctx: ctx }, { loader: false, timeout: 90000 }, function (err, res) {
      if (btn) btn.disabled = false;
      if (err) { if (msg) msg.innerHTML = '<span style="color:var(--bad)">' + esc(err) + '</span>'; return; }
      var d = res.data || {};
      if (kind === 'ind') aiFill({ 'pe-task': d.task, 'pe-out': d.out, 'pe-kpi': d.kpi });
      else aiFill({ 'ch-title': d.title, 'ch-problem': d.problem, 'ch-steps': d.steps ? [].concat(d.steps).join('\n') : null, 'ch-quant': d.quant, 'ch-qual': d.qual });
      if (msg) msg.textContent = 'ใส่ข้อความจาก AI แล้ว (' + (res.provName ? res.provName + ' ' : '') + res.model + (res.fallback ? ' · สำรอง' : '') + ' · เหลือ ' + res.left + ' ครั้งวันนี้) ตรวจทานและเติม [ตัวเลข] ก่อนกดบันทึก';
    });
  }
  function aiSurvey() {
    var r = svRoundOf(S.svSel), t = S.sv && S.sv.stats; if (!r || !t || !t.n) { toast('ยังไม่มีคำตอบให้สรุป'); return; }
    var cm = S.sv.resp.filter(function (x) { return !x.hidden && x.comment; }).map(function (x) { return x.comment; });
    api('aiWrite', { task: 'survey', ctx: { label: r.label, items: r.items, per: t.per, n: t.n, comments: cm } }, { loader: 'AI กำลังสรุปผล', timeout: 90000 }, function (err, res) {
      if (err) { toast(err); return; }
      S.aiText = res.text;
      openModal('สรุปผลแบบประเมินด้วย AI', '<div class="ai-out">' + esc(res.text) + '</div><p class="small muted">' + esc((res.provName ? res.provName + ' ' : '') + res.model) + ' · ตรวจทานก่อนนำไปใช้ · เหลือ ' + res.left + ' ครั้งวันนี้</p>', '<button class="btn" data-act="close-modal">ปิด</button><button class="btn primary" data-act="ai-copy">' + ic('copy', 16) + ' คัดลอก</button>', true);
    });
  }

  /* =====================================================================
     3) สำรองข้อมูล
     ===================================================================== */
  function needBk(force) {
    if ((S.bk && !force) || S.bkLoading) return; S.bkLoading = true;
    api('backupInfo', {}, { loader: false }, function (err, res) { S.bkLoading = false; if (err) { toast(err); return; } setBk(res); if (route() === 'admin-backup') render(); });
  }
  function setBk(res) { S.bk = res; if (D.admin && D.admin.ops && res.list.length) D.admin.ops.lastBackup = Date.now(); }
  function aBackup() {
    if (!S.bk) { needBk(); return adminShell('admin-backup', 'สำรองและกู้คืนข้อมูล', 'กำลังโหลด', '', '<div class="card"><div class="sk" style="height:260px"></div></div>'); }
    var b = S.bk, cfg = b.cfg;
    var rows = b.list.map(function (x, i) { return '<tr><td><b class="small">' + esc(x.name.replace('สำรอง_แฟ้มผลงาน_', '')) + '</b>' + (i === 0 ? ' <span class="pill good">ล่าสุด</span>' : '') + '</td><td class="small">' + fdt(x.at) + '</td><td><div class="row" style="gap:4px;flex-wrap:nowrap"><a class="btn sm" href="' + esc(x.url) + '" target="_blank" rel="noopener">' + ic('ext', 14) + ' เปิด</a><button class="btn sm" data-act="bk-restore" data-id="' + esc(x.id) + '" data-k="' + esc(x.name) + '">' + ic('refresh', 14) + ' กู้คืน</button></div></td></tr>'; }).join('');
    return adminShell('admin-backup', 'สำรองและกู้คืนข้อมูล', 'สำรองโดยคัดลอกสเปรดชีตทั้งไฟล์ไว้ในโฟลเดอร์ “สำรองข้อมูล” ใน Google Drive · ไฟล์รูปและเอกสารอยู่ใน Drive อยู่แล้ว',
      '<button class="btn" data-act="bk-export">' + ic('download', 16) + ' ส่งออก JSON</button><button class="btn primary" data-act="bk-run">' + ic('cloud', 16) + ' สำรองตอนนี้</button>',
      (b.db.restored ? '<div class="note warn-note">' + ic('refresh', 15) + ' ตอนนี้ใช้ฐานข้อมูลที่กู้คืนจาก ' + esc(b.db.from) + ' <button class="btn sm" data-act="bk-undo">กลับไปใช้ฐานข้อมูลเดิม</button></div>' : '') +
      '<div class="grid3"><div class="kpi' + (b.last ? '' : ' warn') + '"><span class="l">สำรองล่าสุด</span><span class="v" style="font-size:20px">' + (b.last ? fdt(b.last) : 'ยังไม่เคย') + '</span></div><div class="kpi"><span class="l">ไฟล์สำรองที่เก็บไว้</span><span class="v">' + b.list.length + ' / ' + cfg.backupKeep + '</span></div>' +
      '<div class="kpi' + (b.cron && cfg.backupAuto ? '' : ' warn') + '"><span class="l">สำรองอัตโนมัติ</span><span class="v" style="font-size:20px">' + (b.cron && cfg.backupAuto ? 'ทุก 7 วัน' : 'ปิดอยู่') + '</span>' + (b.cron ? '' : '<a class="small" href="#admin-ops">เปิดงานอัตโนมัติ</a>') + '</div></div>' +
      '<div class="card" style="margin-top:14px"><div class="sec-h"><h3>ไฟล์สำรอง</h3><a class="small" href="' + esc(b.db.url) + '" target="_blank" rel="noopener">' + ic('ext', 13) + ' เปิดฐานข้อมูลปัจจุบัน</a></div>' +
      (rows ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ชื่อ</th><th>เวลา</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' : '<p class="small muted">ยังไม่มีไฟล์สำรอง กด “สำรองตอนนี้”</p>') +
      '<p class="small muted" style="margin-top:8px">การกู้คืนไม่ลบอะไรทิ้ง: ระบบสำรองสภาพปัจจุบันก่อน แล้วสร้างสำเนาจากไฟล์ที่เลือกมาใช้เป็นฐานข้อมูลหลัก ถ้าไม่ถูกต้องกด “กลับไปใช้ฐานข้อมูลเดิม” ได้</p></div>' +
      '<div class="card" style="margin-top:14px;display:flex;flex-direction:column;gap:10px"><h3>ตัวเลือก</h3><div class="grid2">' + chk('bk-auto', cfg.backupAuto, 'สำรองอัตโนมัติทุก 7 วัน (ต้องเปิดงานอัตโนมัติ)') +
      '<div class="field"><label for="bk-keep">เก็บไฟล์สำรองล่าสุดกี่ไฟล์</label><input id="bk-keep" type="number" min="2" max="30" class="inp" value="' + cfg.backupKeep + '"></div></div><div class="row"><button class="btn" data-act="bk-cfg">' + ic('check', 16) + ' บันทึกตัวเลือก</button></div></div>');
  }

  /* =====================================================================
     4) ความปลอดภัย
     ===================================================================== */
  function needSec(force) {
    if ((S.sec && !force) || S.secLoading) return; S.secLoading = true;
    api('securityGet', {}, { loader: false }, function (err, res) { S.secLoading = false; if (err) { toast(err); return; } setSec(res); if (route() === 'admin-security') render(); });
  }
  function setSec(res) { S.sec = res; if (D.admin && D.admin.ops) D.admin.ops.twofa = res.twofa; }
  function aSecurity() {
    if (!S.sec) { needSec(); return adminShell('admin-security', 'ความปลอดภัย', 'กำลังตรวจ', '', '<div class="card"><div class="sk" style="height:300px"></div></div>'); }
    var s = S.sec, n = s.checks.length, pct = s.score / n;
    var ring = '<svg viewBox="0 0 120 120" width="120" height="120" role="img" aria-label="ผ่าน ' + s.score + ' จาก ' + n + ' ข้อ"><circle cx="60" cy="60" r="50" style="fill:none;stroke:var(--surface-2);stroke-width:12"/><circle cx="60" cy="60" r="50" style="fill:none;stroke:' + (pct >= 0.85 ? 'var(--good)' : pct >= 0.6 ? 'var(--warn)' : 'var(--bad)') + ';stroke-width:12;stroke-linecap:round" stroke-dasharray="' + (pct * 314.2).toFixed(1) + ' 400" transform="rotate(-90 60 60)"/><text x="60" y="66" text-anchor="middle" style="font-size:26px;font-weight:700;fill:var(--ink)">' + s.score + '/' + n + '</text></svg>';
    var fixLink = { pw: '#admin-settings', '2fa': '', share: '', backup: '#admin-backup', cron: '#admin-ops', alert: '#admin-ops', fails: '#admin-logs' };
    var checks = '<div class="sec-checks">' + s.checks.map(function (c) { return '<div class="sec-ck ' + (c.ok ? 'ok' : 'no') + '"><span class="sec-i">' + ic(c.ok ? 'check' : 'x', 14) + '</span><span style="flex:1"><b>' + esc(c.t) + '</b><span class="small muted">' + esc(c.v) + '</span></span>' + (!c.ok && fixLink[c.k] ? '<a class="btn sm" href="' + fixLink[c.k] + '">แก้ไข</a>' : '') + '</div>'; }).join('') + '</div>';
    var tfa = '<div class="card"><div class="ops-h"><span class="ops-ic" style="--c:var(--accent)">' + ic('shield', 20) + '</span><div style="flex:1"><h3>ยืนยันตัวตน 2 ขั้น (2FA)</h3><span class="small muted">นอกจากรหัสผ่าน ต้องใส่รหัส 6 หลักจากแอป Google Authenticator หรือ Microsoft Authenticator ในมือถือ</span></div>' + (s.twofa ? '<span class="pill good">เปิดอยู่</span>' : '<span class="pill warn">ปิดอยู่</span>') + '</div>' +
      (s.twofa ? '<div class="row"><button class="btn" data-act="tfa-codes">' + ic('refresh', 16) + ' สร้างรหัสสำรองชุดใหม่</button><button class="btn danger" data-act="tfa-off">ปิด 2FA</button></div>' : '<button class="btn primary" data-act="tfa-on">' + ic('shield', 16) + ' เปิดยืนยันตัวตน 2 ขั้น</button>') + '</div>';
    var sess = '<div class="card"><div class="sec-h"><h3>อุปกรณ์ที่เข้าระบบอยู่ (' + s.sessions.length + ')</h3>' + (s.sessions.length > 1 ? '<button class="btn sm danger" data-act="sess-all">ออกจากระบบเครื่องอื่นทั้งหมด</button>' : '') + '</div><div class="sess-list">' +
      s.sessions.map(function (x) { return '<div class="sess"><span class="ops-ic" style="--c:var(--muted)">' + ic(/มือถือ|Android|iPhone|iPad/i.test(x.dev) ? 'monitor' : 'monitor', 16) + '</span><span style="flex:1;min-width:0"><b class="small">' + esc(x.dev || 'ไม่ทราบอุปกรณ์') + '</b>' + (x.current ? ' <span class="pill good">เครื่องนี้</span>' : '') + '<span class="small muted">เข้าระบบ ' + fdt(x.at) + ' · หมดอายุ ' + fdt(x.exp) + '</span></span>' + (x.current ? '' : '<button class="btn sm" data-act="sess-kill" data-id="' + esc(x.id) + '">ออกจากระบบ</button>') + '</div>'; }).join('') + '</div>' +
      (s.comSessions ? '<p class="small muted" style="margin-top:8px">กรรมการเข้าระบบอยู่ ' + s.comSessions + ' รายการ (จัดการได้ที่หน้ากรรมการ ด้วยการออกรหัสใหม่)</p>' : '') + '</div>';
    var logins = '<div class="card"><h3>การเข้าสู่ระบบล่าสุด</h3><div class="tbl-wrap" style="margin-top:6px"><table class="tbl"><tbody>' + (s.logins.length ? s.logins.map(function (l) { var bad = /ไม่สำเร็จ/.test(l.action); return '<tr><td class="small" style="white-space:nowrap">' + fdt(l.at) + '</td><td>' + (bad ? '<span class="pill bad">' : '<span class="pill good">') + esc(l.action) + '</span></td><td class="small muted">' + esc(l.detail) + '</td></tr>'; }).join('') : '<tr><td class="muted">ยังไม่มี</td></tr>') + '</tbody></table></div></div>';
    return adminShell('admin-security', 'ความปลอดภัย', 'ตรวจการตั้งค่าที่สำคัญ · ยืนยันตัวตน 2 ขั้น · อุปกรณ์ที่เข้าระบบ', '<button class="btn" data-act="sec-reload">' + ic('refresh', 16) + ' ตรวจอีกครั้ง</button>',
      '<div class="card sec-top">' + ring + '<div style="flex:1;min-width:240px"><h3>รายการตรวจความปลอดภัย</h3>' + checks + '</div></div><div class="sec-cols">' + tfa + sess + '</div>' + logins);
  }
  function tfaStart() {
    adminCall('twofaSetup', {}, '', function (res) {
      openModal('เปิดยืนยันตัวตน 2 ขั้น', '<ol class="tfa-steps"><li>ติดตั้งแอป <b>Google Authenticator</b> หรือ <b>Microsoft Authenticator</b> ในมือถือ</li><li>ในแอปกด + แล้วสแกน QR นี้</li></ol><div class="qr-box">' + qrSvg(res.uri, 200, 'QR สำหรับแอปยืนยันตัวตน') + '<span class="small muted">สแกนไม่ได้? ใส่รหัสนี้ในแอปแทน</span><b class="mono" style="font-size:14px;user-select:all">' + esc(res.secret) + '</b></div>' +
        '<div class="field"><label for="tfa-code">3. กรอกรหัส 6 หลักที่แอปแสดง</label><input id="tfa-code" class="inp mono" inputmode="numeric" maxlength="6" autocomplete="one-time-code" style="font-size:22px;letter-spacing:.3em;text-align:center"></div><div id="f-err"></div>',
        '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="tfa-enable">' + ic('check', 16) + ' ยืนยันและเปิดใช้</button>');
    }, 'กำลังเตรียม');
  }
  function showCodes(codes, title) {
    S.tfaCodes = codes;
    openModal(title, '<p>เก็บรหัสสำรองไว้ในที่ปลอดภัย (พิมพ์หรือบันทึกไฟล์) ใช้แทนรหัส 6 หลักได้รหัสละครั้งเดียว เมื่อมือถือหายหรือเปลี่ยนเครื่อง</p><div class="tfa-codes mono">' + codes.map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div><p class="small" style="color:var(--bad)">หน้าต่างนี้แสดงรหัสครั้งเดียว ปิดแล้วดูอีกไม่ได้</p>',
      '<button class="btn" data-act="tfa-dl">' + ic('download', 16) + ' บันทึกเป็นไฟล์</button><button class="btn primary" data-act="close-modal">เก็บแล้ว</button>');
  }
  /* เข้าสู่ระบบขั้นที่ 2 */
  function askOtp(u, p, rem) {
    S.otpCred = { u: u, p: p, rem: rem };
    openModal('ยืนยันตัวตน 2 ขั้น', '<p>เปิดแอปยืนยันตัวตนในมือถือ แล้วกรอกรหัส 6 หลัก หรือใช้รหัสสำรอง (เช่น ABCD-EF23)</p><form id="otp-form"><input id="otp-code" class="inp mono" maxlength="9" autocomplete="one-time-code" inputmode="text" style="font-size:24px;letter-spacing:.25em;text-align:center"></form><div id="f-err"></div>',
      '<button class="btn" data-act="otp-cancel">ยกเลิก</button><button class="btn primary" data-act="otp-go">' + ic('lock', 16) + ' ยืนยัน</button>');
  }
  function otpGo() {
    var c = S.otpCred, code = String(($('otp-code') || {}).value || '').trim(); if (!c) return;
    if (code.length < 6) { $('f-err').innerHTML = '<div class="err">กรอกรหัส 6 หลัก หรือรหัสสำรอง</div>'; return; }
    api('login', { user: c.u, pass: c.p, remember: c.rem, device: deviceName(), devId: devId(), otp: code }, {}, function (err, res) {
      if (err) { $('f-err').innerHTML = '<div class="err">' + esc(err) + '</div>'; if (/ล็อก/.test(err)) { S.otpCred = null; } return; }
      S.otpCred = null; closeModal(); loginDone(res, c.rem);
    });
  }

  /** รายการที่ควรทำในแดชบอร์ด */
  function opsTodo() {
    var o = opsSum(), out = '';
    function t(dot, msg, href) { return '<a class="todo" href="#' + href + '"><span class="dot ' + dot + '"></span><span style="flex:1">' + msg + '</span>' + ic('chev', 14) + '</a>'; }
    if (!o.lastBackup) out += t('warn', 'ยังไม่เคยสำรองข้อมูล', 'admin-backup');
    else if (Date.now() - o.lastBackup > 8 * 864e5) out += t('warn', 'ไม่ได้สำรองข้อมูลมากกว่า 7 วัน', 'admin-backup');
    if (!o.twofa) out += t('warn', 'แนะนำให้เปิดยืนยันตัวตน 2 ขั้น', 'admin-security');
    if (!o.cron) out += t('warn', 'ยังไม่ได้เปิดงานอัตโนมัติประจำวัน', 'admin-ops');
    var soon = (S.cal ? S.cal.list : []).filter(function (e) { return !e.done && e.type === 'deadline' && daysTo(e.date) >= 0 && daysTo(e.date) <= 7; });
    soon.forEach(function (e) { out += t('warn', 'กำหนดส่ง: ' + esc(e.title) + ' (' + (daysTo(e.date) ? 'อีก ' + daysTo(e.date) + ' วัน' : 'วันนี้') + ')', 'admin-calendar'); });
    if (!S.cal) needCal();
    return out;
  }

  /* ---------- เหตุการณ์ ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act'), k = el.getAttribute('data-k'), id = el.getAttribute('data-id');
    switch (act) {
      case 'cal-mon':
        if (k === '0') S.calMonth = todayIso().slice(0, 7);
        else { var p = S.calMonth.split('-'), d = new Date(+p[0], +p[1] - 1 + (+k), 1); S.calMonth = d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2); }
        render(); break;
      case 'cal-open': e.stopPropagation(); calOpen(id); break;
      case 'cal-new': if (e.target.closest('.pc-ev')) break; calForm(k ? { id: '', date: k, end: '', time: '', title: '', type: 'teach', note: '', vis: 'private', remind: 1, done: false } : null); break;
      case 'cal-edit': calForm(calFind(id)); break;
      case 'cal-ics': var ev = calFind(id); if (ev) dlBlob(icsOf(ev), ev.title.replace(/[\\/:*?"<>|]+/g, '_') + '.ics', 'text/calendar;charset=utf-8'); break;
      case 'cal-del': var ev2 = calFind(id); if (ev2) confirmBox('ลบกิจกรรม “' + esc(ev2.title) + '”?', 'ลบ', function () { adminCall('calDelete', { id: id }, 'ลบแล้ว', function (res) { S.cal = res; closeModal(); render(); }); }, true); break;
      case 'cal-save':
        adminCall('calSave', { item: { id: S.calEdit || '', title: $('cf-title').value, date: $('cf-date').value, end: $('cf-end').value, time: $('cf-time').value, type: $('cf-type').value, remind: $('cf-remind').value, vis: $('cf-vis').value, note: $('cf-note').value, done: $('cf-done') ? $('cf-done').checked : false } },
          S.calEdit ? 'บันทึกแล้ว' : 'เพิ่มกิจกรรมแล้ว', function (res) { S.cal = res; closeModal(); render(); api('getPublic', {}, { loader: false }, function (e2, pd) { if (!e2) D.events = pd.events || []; }); });
        break;
      case 'op-save-line':
        var tk = $('op-ltok').value.trim(), to = $('op-lto').value.trim();
        if (!tk && !to) { toast('ใส่ token หรือผู้รับก่อน'); break; }
        adminCall('opsSave', { lineToken: tk, lineTo: to }, 'บันทึกการตั้งค่า LINE แล้ว', function (res) { setOps(res); render(); });
        break;
      case 'op-line-test': adminCall('lineTest', {}, 'ส่งข้อความทดสอบแล้ว ตรวจในแชต LINE', function (res) { setOps(res); render(); }, 'กำลังส่ง'); break;
      case 'op-line-bind':
        adminCall('lineBind', {}, '', function (res) {
          $('op-bind').innerHTML = '<div class="bind-box"><span>พิมพ์ข้อความนี้ในกลุ่มที่มี LINE OA อยู่ ภายใน 10 นาที</span><b class="mono">ผูก ' + res.code + '</b><button class="btn sm" data-act="op-bind-check">' + ic('refresh', 14) + ' ตรวจสถานะ</button></div>';
        }, 'กำลังสร้างรหัส');
        break;
      case 'op-bind-check': needOps(true); break;
      case 'op-clear': confirmBox(k === 'line' ? 'ลบ token และผู้รับ LINE? การแจ้งเตือนจะหยุดส่ง' : 'ลบ API key ของ ' + esc((findBy(S.ops.ai.provs || [], 'id', k.slice(3)) || { name: 'AI' }).name) + '?', 'ลบ', function () { adminCall('opsSave', { clear: [k] }, 'ลบแล้ว', function (res) { setOps(res); render(); }); }, true); break;
      case 'op-save-ai':
        var av = S.aiView && findBy(S.ops.ai.provs, 'id', S.aiView) ? S.aiView : S.ops.cfg.aiProvider, ak = {}, am = {}, ac = { aiFallback: $('op-afb').checked, aiModels: am };
        ak[av] = $('op-akey').value.trim(); am[av] = $('op-amodel').value.trim();
        if ($('op-amain').checked) ac.aiProvider = av; else if (av === S.ops.cfg.aiProvider) { toast('ต้องมีผู้ช่วยหลัก 1 เจ้า เลือกเจ้าอื่นเป็นหลักก่อน'); $('op-amain').checked = true; break; }
        adminCall('opsSave', { aiKeys: ak, cfg: ac }, 'บันทึกการตั้งค่า AI แล้ว', function (res) { setOps(res); render(); });
        break;
      case 'op-ai-view': S.aiView = k; render(); break;
      case 'op-ai-pick': var mi = $('op-amodel'); if (mi) { mi.value = k; mi.focus(); toast('เลือก ' + k + ' แล้ว กดบันทึกเพื่อใช้รุ่นนี้'); } break;
      case 'op-ai-test': adminCall('aiTest', { prov: k }, '', function (res) { setOps(res); render(); toast(res.ok ? 'เชื่อมต่อได้ รุ่นที่เลือกใช้ได้' : 'เชื่อมต่อได้ แต่รุ่นที่เลือกไม่อยู่ในรายการ กดเลือกรุ่นจากรายการ'); }, 'กำลังทดสอบ'); break;
      case 'op-polish':
        var tx = $('op-polish').value.trim(); if (!tx) { toast('วางข้อความก่อน'); break; }
        api('aiWrite', { task: 'polish', ctx: { text: tx } }, { loader: 'AI กำลังเกลาข้อความ', timeout: 90000 }, function (err, res) { if (err) { toast(err); return; } S.aiText = res.text; $('op-polish-out').innerHTML = '<div class="ai-out">' + esc(res.text) + '</div><button class="btn sm" data-act="ai-copy">' + ic('copy', 14) + ' คัดลอก</button>'; });
        break;
      case 'op-cron': adminCall('cronInstall', { on: k === '1' }, k === '1' ? 'เปิดงานอัตโนมัติแล้ว ทำงานทุกวัน 07:00 น.' : 'ปิดงานอัตโนมัติแล้ว', function (res) { setOps(res); S.bk = null; render(); }); break;
      case 'ai-run': aiRun(k, el.getAttribute('data-code'), el); break;
      case 'ai-undo': if (S.aiUndo) { Object.keys(S.aiUndo).forEach(function (i2) { var x = $(i2); if (x) { x.value = S.aiUndo[i2]; x.classList.remove('ai-new'); } }); S.aiUndo = null; el.hidden = true; $('ai-msg').textContent = 'กลับเป็นข้อความเดิมแล้ว'; } break;
      case 'ai-survey': aiSurvey(); break;
      case 'ai-copy': if (S.aiText) copyText(S.aiText, 'คัดลอกแล้ว'); break;
      case 'bk-run': adminCall('backupRun', {}, 'สำรองข้อมูลแล้ว', function (res) { setBk(res); render(); }, 'กำลังคัดลอกฐานข้อมูล'); break;
      case 'bk-undo': confirmBox('กลับไปใช้ฐานข้อมูลก่อนการกู้คืน?', 'กลับไปใช้ฐานข้อมูลเดิม', function () { adminCall('undoRestore', {}, 'กลับไปใช้ฐานข้อมูลเดิมแล้ว กำลังโหลดใหม่', function (res) { setBk(res); setTimeout(function () { location.reload(); }, 900); }); }); break;
      case 'bk-restore':
        S.bkPick = id;
        openModal('กู้คืนข้อมูล', '<p>กู้คืนจาก <b>' + esc(k) + '</b></p><ul class="small"><li>ระบบจะสำรองข้อมูลปัจจุบันก่อนเสมอ</li><li>ข้อมูลที่แก้หลังเวลาของไฟล์สำรองนี้จะไม่อยู่ในฐานข้อมูลที่กู้คืน</li><li>ย้อนกลับได้ด้วยปุ่ม “กลับไปใช้ฐานข้อมูลเดิม”</li></ul><div class="field"><label for="bk-confirm">พิมพ์คำว่า <b>กู้คืน</b> เพื่อยืนยัน</label><input id="bk-confirm" class="inp" autocomplete="off"></div><div id="f-err"></div>',
          '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn danger" data-act="bk-go">' + ic('refresh', 16) + ' กู้คืน</button>');
        break;
      case 'bk-go': adminCall('restore', { id: S.bkPick, confirm: $('bk-confirm').value }, 'กู้คืนแล้ว กำลังโหลดข้อมูลใหม่', function (res) { setBk(res); closeModal(); setTimeout(function () { location.reload(); }, 900); }, 'กำลังกู้คืน อาจใช้เวลาสักครู่'); break;
      case 'bk-cfg': adminCall('opsSave', { cfg: { backupAuto: $('bk-auto').checked, backupKeep: $('bk-keep').value } }, 'บันทึกตัวเลือกแล้ว', function (res) { setOps(res); S.bk.cfg = res.cfg; render(); }); break;
      case 'bk-export': adminCall('exportAll', {}, 'ดาวน์โหลดไฟล์ JSON แล้ว', function (res) { dlBlob(JSON.stringify(res, null, 1), 'แฟ้มผลงาน_ข้อมูลทั้งหมด_' + res.at.slice(0, 10) + '.json', 'application/json'); }, 'กำลังรวบรวมข้อมูล'); break;
      case 'sec-reload': needSec(true); break;
      case 'tfa-on': tfaStart(); break;
      case 'tfa-enable': adminCall('twofaEnable', { code: $('tfa-code').value }, 'เปิดยืนยันตัวตน 2 ขั้นแล้ว', function (res) { showCodes(res.codes, 'รหัสสำรอง 8 รหัส'); S.sec = null; needSec(true); }, 'กำลังตรวจรหัส'); break;
      case 'tfa-dl': if (S.tfaCodes) dlBlob('รหัสสำรองยืนยันตัวตน 2 ขั้น · แฟ้มผลงานครู\nสร้างเมื่อ ' + new Date().toLocaleString('th-TH') + '\nใช้ได้รหัสละครั้ง\n\n' + S.tfaCodes.join('\n') + '\n', 'รหัสสำรอง_2FA.txt', 'text/plain;charset=utf-8'); break;
      case 'tfa-codes':
        openModal('สร้างรหัสสำรองชุดใหม่', '<p>รหัสสำรองชุดเดิมจะใช้ไม่ได้ทันที</p><div class="field"><label for="tfa-code">รหัส 6 หลักจากแอป</label><input id="tfa-code" class="inp mono" inputmode="numeric" maxlength="6" style="font-size:20px;letter-spacing:.3em;text-align:center"></div><div id="f-err"></div>',
          '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="tfa-codes-go">สร้างใหม่</button>');
        break;
      case 'tfa-codes-go': adminCall('twofaCodes', { code: $('tfa-code').value }, '', function (res) { showCodes(res.codes, 'รหัสสำรองชุดใหม่'); }); break;
      case 'tfa-off':
        openModal('ปิดยืนยันตัวตน 2 ขั้น', '<p>เพื่อความปลอดภัย กรอกรหัสผ่านและรหัส 6 หลัก (หรือรหัสสำรอง)</p><div class="field"><label for="tfa-pass">รหัสผ่าน</label><input id="tfa-pass" type="password" class="inp" autocomplete="current-password"></div><div class="field"><label for="tfa-code">รหัสยืนยัน</label><input id="tfa-code" class="inp mono" maxlength="9"></div><div id="f-err"></div>',
          '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn danger" data-act="tfa-off-go">ปิด 2FA</button>');
        break;
      case 'tfa-off-go': adminCall('twofaDisable', { pass: $('tfa-pass').value, code: $('tfa-code').value }, 'ปิดยืนยันตัวตน 2 ขั้นแล้ว', function (res) { setSec(res); closeModal(); render(); }); break;
      case 'sess-kill': adminCall('sessRevoke', { id: id }, 'ออกจากระบบเครื่องนั้นแล้ว', function (res) { setSec(res); render(); }); break;
      case 'sess-all': confirmBox('ออกจากระบบทุกเครื่องยกเว้นเครื่องนี้?', 'ออกจากระบบ', function () { adminCall('sessRevoke', { all: true }, 'ออกจากระบบเครื่องอื่นแล้ว', function (res) { setSec(res); render(); }); }, true); break;
      case 'otp-go': otpGo(); break;
      case 'otp-cancel': S.otpCred = null; closeModal(); break;
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target, nk = t.getAttribute && t.getAttribute('data-notify');
    if (nk) { var n = {}; n[nk] = t.checked; adminCall('opsSave', { cfg: { notify: n } }, (t.checked ? 'เปิด' : 'ปิด') + 'การแจ้งเตือน “' + NOTIFY_T[nk][0] + '” แล้ว', function (res) { setOps(res); }, false); }
  });
  document.addEventListener('submit', function (e) { if (e.target.id === 'otp-form') { e.preventDefault(); otpGo(); } });

