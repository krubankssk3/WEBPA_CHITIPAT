/* แฟ้มผลงานและการประเมินครู — app6-extra.js (ส่วนที่ 6/7) · build 21fc8cb9 · ES5
   ต้องโหลดตามลำดับ app1 → app7 และอัปโหลดทุกไฟล์พร้อมกันเสมอ */
'use strict';
if (typeof APP_BUILD === 'undefined' || APP_BUILD !== '21fc8cb9') (window.APP_PART_BAD = window.APP_PART_BAD || []).push('app6-extra.js'); else APP_PARTS.push('extra');
  /* =====================================================================
     เฟส 8: คำขอหลักฐานจากกรรมการ · คำนวณผลก่อน–หลังเรียน · เช็กลิสต์ก่อนส่ง
            เชื่อมข้อมูลจากระบบที่จัดทำ · ผู้ช่วย AI · ภาพรวมเพิ่มเติม
     ===================================================================== */
  var NOTIF_T = { committee: 'กรรมการส่งผล', request: 'คำขอหลักฐาน', digest: 'สรุปประจำวัน', security: 'ความปลอดภัย', backup: 'สำรองข้อมูล', test: 'ทดสอบ' };
  function reqs() { return (D.admin && D.admin.requests) || []; }
  function reqOpenN() { return reqs().filter(function (q) { return q.status === 'open'; }).length; }
  function setReqs(list) { if (D.admin) D.admin.requests = list || []; }
  function devId() {
    try { var v = localStorage.getItem('tp-dev'); if (!v) { v = 'dv' + Math.random().toString(36).slice(2, 12) + Date.now().toString(36); localStorage.setItem('tp-dev', v); } return v; } catch (e) { return ''; }
  }
  function injectEnd(html, extra) { var i = html.lastIndexOf('</main></div>'); return i < 0 ? html + extra : html.slice(0, i) + extra + html.slice(i); }
  function lastBy(q, by) { for (var i = q.msgs.length - 1; i >= 0; i--) if (q.msgs[i].by === by) return q.msgs[i]; return null; }

  /* ---------- 1) คำขอหลักฐาน: ส่วนที่ใช้ร่วมกัน ---------- */
  function rqPill(q) { return q.status === 'open' ? '<span class="pill warn">รอครูตอบ</span>' : (q.status === 'answered' ? '<span class="pill good">ตอบแล้ว</span>' : '<span class="pill off">ปิดแล้ว</span>'); }
  function rqAtt(a) {
    var lbl = ic(a.kind === 'link' ? 'link' : (a.kind === 'work' ? 'folder' : 'clip'), 13) + ' ' + esc(a.t);
    return a.url ? '<a class="chip" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + lbl + '</a>' : '<span class="chip">' + lbl + '</span>';
  }
  function rqThread(q, viewer) {
    return '<div class="thread">' + q.msgs.map(function (m) {
      var who = m.by === 'com' ? (q.comName || 'กรรมการ') : (st().nick || 'ครู');
      return '<div class="bubble' + (m.by === viewer ? ' me' : '') + '"><span class="who">' + esc(who) + ' · ' + fdt(m.at) + '</span>' + (m.msg ? '<div class="pre">' + esc(m.msg) + '</div>' : '') +
        ((m.att || []).length ? '<div class="row" style="gap:6px;margin-top:4px">' + m.att.map(rqAtt).join('') + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  }

  /* ---------- คำขอหลักฐาน: ฝั่งกรรมการ ---------- */
  function comReqs() { return (S.com && S.com.requests) || []; }
  function comReqOf(code) { return comReqs().filter(function (q) { return q.code === code && q.status !== 'closed'; })[0] || null; }
  function rqBtn(code, done) {
    var q = comReqOf(code);
    if (q) return '<button class="chip ' + (q.status === 'open' ? 'gold' : '') + '" data-act="rq-new" data-k="' + code + '" style="cursor:pointer">' + ic('chat', 13) + ' ' + (q.status === 'open' ? 'ขอเพิ่มแล้ว รอครูตอบ' : 'ครูตอบแล้ว · ดู') + '</button>';
    return done ? '' : '<button class="btn sm" style="padding:2px 8px" data-act="rq-new" data-k="' + code + '">' + ic('chat', 14) + ' ขอหลักฐานเพิ่ม</button>';
  }
  function rqComCard() {
    var mine = comReqs();
    if (!mine.length) return '';
    return '<div class="card" id="com-req"><div class="row" style="justify-content:space-between;gap:8px"><span class="eyebrow">คำขอหลักฐานเพิ่มเติมของท่าน</span><button class="btn sm" data-act="rq-refresh">' + ic('refresh', 14) + ' ดูคำตอบล่าสุด</button></div><div style="display:flex;flex-direction:column;gap:14px;margin-top:8px">' + mine.map(function (q) {
      return '<div><div class="row" style="gap:8px;margin-bottom:6px"><span class="chip ind">' + q.code + '</span>' + rqPill(q) + '<span class="small muted">' + esc(indName(q.code)) + '</span></div>' + rqThread(q, 'com') + '</div>';
    }).join('') + '</div></div>';
  }
  function rqNewModal(code) {
    var q = comReqOf(code), done = S.com && S.com.score.status === 'submitted';
    openModal('ขอหลักฐานเพิ่ม · ตัวชี้วัด ' + code, '<p class="muted">' + esc(indName(code)) + '</p>' + (q ? rqThread(q, 'com') : '') +
      (done ? '<div class="note small" style="margin-top:10px">ส่งผลการประเมินแล้ว ขอหลักฐานเพิ่มไม่ได้</div>' :
        '<div class="field" style="margin-top:12px"><label for="rq-msg">' + (q ? 'ข้อความเพิ่มเติม' : 'ต้องการหลักฐานอะไรเพิ่ม') + '</label><textarea id="rq-msg" class="inp" rows="4" maxlength="1000" placeholder="เช่น ขอภาพกิจกรรมเพิ่ม หรือขอเอกสารฉบับที่ผู้บริหารลงนาม"></textarea></div>' +
        '<div id="f-err"></div><p class="small muted">ครูได้รับแจ้งเตือนทาง LINE และตอบกลับได้ในหน้านี้ (กด “ดูคำตอบล่าสุด” ในกล่องคำขอของท่านเพื่อดูคำตอบ)</p>'),
      '<button class="btn" data-act="close-modal">ปิด</button>' + (done ? '' : '<button class="btn primary" data-act="rq-send" data-k="' + code + '">' + ic('chat', 16) + ' ส่งคำขอ</button>'));
    setTimeout(function () { var m = $('rq-msg'); if (m) m.focus(); }, 30);
  }
  function rqSend(code, btn) {
    var m = ($('rq-msg') || {}).value || '';
    if (m.trim().length < 3) { formErr('กรุณาพิมพ์ว่าต้องการหลักฐานอะไรเพิ่ม'); return; }
    if (btn) btn.disabled = true;
    comApi('comRequest', { code: code, msg: m.trim() }, { loader: 'กำลังส่งคำขอ' }, function (err, res) {
      if (btn) btn.disabled = false;
      if (err) { formErr(err); return; }
      S.com.requests = res.requests; closeModal(); render(); toast('ส่งคำขอแล้ว ครูได้รับแจ้งเตือนทาง LINE');
    });
  }
  /** นับถอยหลังถึงสิ้นวันครบกำหนด (อัปเดตทุกวินาที) */
  function cdText(due) {
    var p = String(due).split('-'), ms = new Date(+p[0], +p[1] - 1, +p[2], 23, 59, 59).getTime() - Date.now();
    if (ms <= 0) return 'หมดเวลาตามกำหนดแล้ว';
    var s = Math.floor(ms / 1000), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), mi = Math.floor(s % 3600 / 60), se = s % 60;
    return 'เหลือ ' + (d ? d + ' วัน ' : '') + ('0' + h).slice(-2) + ':' + ('0' + mi).slice(-2) + ':' + ('0' + se).slice(-2);
  }
  function cdHtml(due) { return due ? '<span class="cd" data-cd="' + esc(due) + '" aria-live="off">' + ic('cal', 13) + ' <span>' + cdText(due) + '</span></span>' : ''; }
  setInterval(function () {
    var l = document.querySelectorAll('[data-cd]');
    for (var i = 0; i < l.length; i++) { var sp = l[i].querySelector('span'); if (sp) sp.textContent = cdText(l[i].getAttribute('data-cd')); }
  }, 1000);

  /* ---------- คำขอหลักฐาน: หลังบ้าน ---------- */
  function needReqs(force) {
    if (S.rqLoading || (S.rqAt && !force && Date.now() - S.rqAt < 60000)) return;
    S.rqLoading = true;
    api('reqList', {}, { loader: false }, function (err, res) { S.rqLoading = false; if (err) { toast(err); return; } S.rqAt = Date.now(); setReqs(res.requests); if (route() === 'admin-requests' || route() === 'admin') render(); });
  }
  function aRequests() {
    needReqs();
    var all = reqs(), nOpen = reqOpenN(), f = S.rqF || (nOpen ? 'open' : 'all');
    var list = all.filter(function (q) { return f === 'all' || q.status === f; });
    var segs = '<div class="seg" role="group" aria-label="กรองสถานะคำขอ">' + [['all', 'ทั้งหมด ' + all.length], ['open', 'รอตอบ ' + nOpen], ['answered', 'ตอบแล้ว'], ['closed', 'ปิดแล้ว']].map(function (o) { return '<button type="button" data-act="rq-filter" data-k="' + o[0] + '" class="' + (f === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>';
    var pubWorks = D.content.works.filter(function (w) { return w.vis !== 'private'; });
    var cards = pageOf(list, 'a-req', perA()).map(function (q) {
      var tied = pubWorks.filter(function (w) { return w.ind.indexOf(q.code) > -1; }).slice(0, 12), other = pubWorks.filter(function (w) { return w.ind.indexOf(q.code) < 0; }), dr = (S.rqDraft || {})[q.id] || '';
      var form = q.status === 'closed' ? '' : '<div class="rq-form"><div class="field"><label for="rq-t-' + q.id + '">ตอบกลับกรรมการ</label><textarea id="rq-t-' + q.id + '" class="inp" rows="3" maxlength="2000" placeholder="เช่น แนบเอกสารฉบับที่ลงนามแล้วครับ">' + esc(dr) + '</textarea></div>' +
        '<div class="field"><label>แนบผลงานจากคลัง' + (tied.length ? ' (ที่ผูกตัวชี้วัด ' + q.code + ')' : '') + '</label><div class="row" style="gap:6px">' +
          tied.map(function (w) { return '<label class="chk-pill"><input type="checkbox" class="rq-w" data-q="' + q.id + '" value="' + w.id + '"> ' + esc(w.title.length > 46 ? w.title.slice(0, 45) + '…' : w.title) + '</label>'; }).join('') +
          '<select class="inp" id="rq-o-' + q.id + '" style="max-width:280px" aria-label="แนบผลงานอื่น"><option value="">+ ผลงานอื่น (จะผูกตัวชี้วัด ' + q.code + ' ให้)</option>' + other.map(function (w) { return '<option value="' + w.id + '">' + esc(w.title.length > 60 ? w.title.slice(0, 59) + '…' : w.title) + '</option>'; }).join('') + '</select></div>' +
          '<span class="hint">ผลงานที่ตั้งเป็นส่วนตัวจะไม่แสดงในรายการนี้ เพราะกรรมการเปิดไฟล์ไม่ได้</span></div>' +
        '<div class="grid2"><div class="field"><label for="rq-l-' + q.id + '">ลิงก์หลักฐาน (ถ้ามี)</label><input id="rq-l-' + q.id + '" class="inp" type="url" placeholder="https://"></div><div class="field"><label for="rq-f-' + q.id + '">อัปโหลดไฟล์ใหม่ (ไม่เกิน 15 MB)</label><input id="rq-f-' + q.id + '" class="inp" type="file" accept="' + DOC_MIMES.join(',') + '"></div></div>' +
        '<div class="row" style="gap:8px;justify-content:flex-end">' + (opsSum().ai ? '<button class="btn" data-act="rq-ai" data-id="' + q.id + '">' + ic('spark', 16) + ' AI ร่างคำตอบ</button>' : '') +
          (q.status === 'answered' ? '<button class="btn" data-act="rq-close" data-id="' + q.id + '">ปิดคำขอ</button>' : '') + '<button class="btn primary" data-act="rq-reply" data-id="' + q.id + '">' + ic('chat', 16) + ' ส่งคำตอบ</button></div></div>';
      return '<article class="card rq-card" id="rq-' + q.id + '"><div class="row" style="justify-content:space-between;gap:8px"><div class="row" style="gap:8px"><span class="chip ind">' + q.code + '</span>' + rqPill(q) + '<span class="small muted">ปีงบ ' + q.fy + '</span></div><span class="small muted">' + fdt(q.updatedAt) + '</span></div>' +
        '<div><b>' + esc(q.comName) + '</b><div class="small muted">' + esc(indName(q.code)) + '</div></div>' + rqThread(q, 'me') + form +
        (q.status === 'closed' ? '<div class="row" style="gap:8px;justify-content:flex-end"><button class="btn sm" data-act="rq-reopen" data-id="' + q.id + '">เปิดคำขออีกครั้ง</button><button class="btn sm danger" data-act="rq-del" data-id="' + q.id + '">' + ic('trash', 14) + ' ลบ</button></div>' : '') + '</article>';
    }).join('');
    return adminShell('admin-requests', 'คำขอหลักฐานจากกรรมการ', 'กรรมการกดขอหลักฐานเพิ่มได้จากหน้าประเมิน ครูตอบกลับพร้อมแนบผลงาน ไฟล์ หรือลิงก์ ทุกคำขอแจ้งเตือนเข้า LINE', segs + '<button class="btn" data-act="rq-reload">' + ic('refresh', 16) + ' โหลดใหม่</button>',
      '<div style="display:flex;flex-direction:column;gap:14px">' + (cards || '<div class="card empty">' + (all.length ? 'ไม่มีคำขอในสถานะนี้' : 'ยังไม่มีคำขอหลักฐานจากกรรมการ') + '</div>') + '</div>' + pagerNav('a-req'));
  }
  function rqReply(id, btn) {
    var q = findBy(reqs(), 'id', id); if (!q) return;
    var t = ($('rq-t-' + id) || {}).value || '', link = (($('rq-l-' + id) || {}).value || '').trim(), fi = $('rq-f-' + id), file = fi && fi.files && fi.files[0];
    var ws = []; Array.prototype.forEach.call(document.querySelectorAll('.rq-w[data-q="' + id + '"]'), function (c) { if (c.checked) ws.push(c.value); });
    var o = ($('rq-o-' + id) || {}).value; if (o) ws.push(o);
    if (link && !/^https:\/\//.test(link)) { toast('ลิงก์ต้องขึ้นต้นด้วย https://'); return; }
    if (!t.trim() && !ws.length && !link && !file) { toast('พิมพ์คำตอบหรือแนบหลักฐานอย่างน้อย 1 อย่าง'); return; }
    if (file && DOC_MIMES.indexOf(file.type) < 0) { toast('ไฟล์ชนิดนี้ใช้ไม่ได้ · PDF รูปภาพ Word Excel หรือ PowerPoint'); return; }
    if (file && file.size > 15 * 1048576) { toast('ไฟล์ใหญ่เกิน 15 MB'); return; }
    function go(up) {
      if (btn) btn.disabled = true;
      api('reqAnswer', { id: id, msg: t.trim(), workIds: ws, link: link, upload: up }, { loader: up ? 'กำลังอัปโหลดและส่งคำตอบ' : 'กำลังส่งคำตอบ', timeout: 120000 }, function (err, res) {
        if (btn) btn.disabled = false;
        if (err) { toast(err); return; }
        setReqs(res.requests); if (res.works) D.content.works = res.works; if (S.rqDraft) delete S.rqDraft[id];
        render(); toast('ส่งคำตอบแล้ว กรรมการเห็นได้ในหน้าประเมิน');
      });
    }
    if (!file) { go(null); return; }
    readAsDataUrl(file, function (er, url) { if (er) { toast(er); return; } go({ b64: b64Of(url), mime: file.type, name: file.name }); });
  }
  function rqAi(id, btn) {
    var q = findBy(reqs(), 'id', id); if (!q) return;
    var ask = lastBy(q, 'com'), ta = $('rq-t-' + id), ev = [];
    Array.prototype.forEach.call(document.querySelectorAll('.rq-w[data-q="' + id + '"]'), function (c) { if (c.checked) { var w = findBy(D.content.works, 'id', c.value); if (w) ev.push(w.title); } });
    if (btn) btn.disabled = true;
    api('aiWrite', { task: 'reply', ctx: { code: q.code, name: indName(q.code), ask: ask ? ask.msg : '', ev: ev.length ? ev : evidenceOf(q.code, q.fy).map(function (e) { return e.title; }).slice(0, 8), extra: ta ? ta.value : '', tone: 'simple', len: 'short' } }, { loader: 'AI กำลังร่างคำตอบ', timeout: 90000 }, function (err, res) {
      if (btn) btn.disabled = false;
      if (err) { toast(err); return; }
      if (ta) { ta.value = res.text; ta.classList.add('ai-new'); ta.focus(); }
      toast('ร่างคำตอบแล้ว ตรวจทานก่อนกดส่ง (เหลือ ' + res.left + ' ครั้งวันนี้)');
    });
  }
  function reqTodo() {
    var n = reqOpenN(); if (!n) return '';
    return '<a class="todo" href="#admin-requests"><span class="dot bad"></span><span style="flex:1">กรรมการขอหลักฐานเพิ่ม รอตอบ ' + n + ' รายการ</span>' + ic('chev', 14) + '</a>';
  }

  /* ---------- 2) คำนวณผลก่อน–หลังเรียน ---------- */
  function needCalc() {
    var fy = S.fy; if ((S.calc && S.calc.fy === fy) || S.calcLoading) return;
    S.calcLoading = true;
    api('calcGet', { fy: fy }, { loader: false }, function (err, res) {
      S.calcLoading = false; if (err) { toast(err); return; }
      var dd = docsOf(fy), ch = dd && dd.pa ? dd.pa.challenge : {};
      S.calc = { fy: fy, data: res.calc || { title: ch.title || '', cls: '', subject: st().subject || '', max: 20, pass: 60, target: 70, rows: [] }, at: res.updatedAt, dirty: false };
      var r = route(); if (r === 'admin-calc' || r === 'admin-ai') render();
    });
  }
  function isNum(v) { return v !== '' && v != null && isFinite(+v); }
  function calcStats(c) {
    c = c || S.calc.data;
    var cut = c.max * c.pass / 100, rows = c.rows.filter(function (r) { return isNum(r[1]) && isNum(r[2]); }), n = rows.length, sp = 0, sq = 0, pp = 0, pq = 0, up = 0, g = 0;
    rows.forEach(function (r) { var a = +r[1], b = +r[2]; sp += a; sq += b; if (a >= cut) pp++; if (b >= cut) pq++; if (b > a) up++; g += c.max - a > 0 ? (b - a) / (c.max - a) : 0; });
    return { n: n, skip: c.rows.length - n, cut: cut, max: c.max, pass: c.pass, target: c.target, mPre: n ? sp / n : 0, mPost: n ? sq / n : 0, passPre: pp, passPost: pq, pctPre: n ? pp / n * 100 : 0, pctPost: n ? pq / n * 100 : 0, up: up, gain: n ? g / n * 100 : 0, met: n && pq / n * 100 >= c.target };
  }
  function calcText(c) {
    c = c || S.calc.data; var r = calcStats(c);
    if (!r.n) return '';
    return 'นักเรียน' + (c.cls ? 'ชั้น' + c.cls + ' ' : '') + 'ร้อยละ ' + fix(r.pctPost, 2) + ' (' + r.passPost + ' จาก ' + r.n + ' คน) มีคะแนนหลังเรียนผ่านเกณฑ์ร้อยละ ' + c.pass + ' ' + (r.met ? 'บรรลุ' : 'ยังไม่บรรลุ') + 'เป้าหมายที่ตั้งไว้ร้อยละ ' + c.target +
      ' คะแนนเฉลี่ยก่อนเรียน ' + fix(r.mPre, 2) + ' หลังเรียน ' + fix(r.mPost, 2) + ' จากคะแนนเต็ม ' + c.max + ' (เพิ่มขึ้น ' + fix(r.mPost - r.mPre, 2) + ' คะแนน) นักเรียนมีพัฒนาการเฉลี่ย (normalized gain) ร้อยละ ' + fix(r.gain, 2) + ' และมีคะแนนเพิ่มขึ้น ' + r.up + ' คน';
  }
  function calcBands(c) {
    var step = c.max / 5, out = [];
    for (var b = 0; b < 5; b++) { var lo = step * b, hi = b === 4 ? c.max : step * (b + 1); out.push({ lo: lo, hi: hi, l: Math.ceil(lo) + '–' + (b === 4 ? c.max : Math.ceil(hi) - 1) }); }
    function cnt(k) { return out.map(function (bd, i) { return c.rows.filter(function (r) { if (!isNum(r[1]) || !isNum(r[2])) return false; var v = +r[k]; return v >= bd.lo && (i === 4 ? v <= bd.hi : v < bd.hi); }).length; }); }
    return { cats: out.map(function (x) { return x.l; }), pre: cnt(1), post: cnt(2) };
  }
  function calcSumHtml() {
    var c = S.calc.data, r = calcStats(c);
    if (!r.n) return '<div class="card empty">' + ic('calc', 22) + '<p>ยังไม่มีคะแนนครบทั้งก่อนและหลังเรียน วางคะแนนจาก Excel หรือ Google Sheets ทางซ้าย แล้วระบบจะคำนวณให้ทันที</p></div>';
    var bd = calcBands(c), txt2 = calcText(c);
    return '<div class="grid4"><div class="kpi"><span class="l">เฉลี่ยก่อนเรียน</span><span class="v">' + fix(r.mPre, 2) + '</span><span class="small muted">จาก ' + c.max + ' คะแนน</span></div>' +
      '<div class="kpi"><span class="l">เฉลี่ยหลังเรียน</span><span class="v">' + fix(r.mPost, 2) + '</span><span class="small" style="color:' + (r.mPost >= r.mPre ? 'var(--good)' : 'var(--bad)') + '">' + (r.mPost >= r.mPre ? '+' : '') + fix(r.mPost - r.mPre, 2) + ' คะแนน</span></div>' +
      '<div class="kpi' + (r.met ? '' : ' warn') + '"><span class="l">ผ่านเกณฑ์หลังเรียน</span><span class="v">' + fix(r.pctPost, 1) + '%</span><span class="small muted">' + r.passPost + ' จาก ' + r.n + ' คน · ก่อนเรียน ' + fix(r.pctPre, 1) + '%</span></div>' +
      '<div class="kpi"><span class="l">พัฒนาการเฉลี่ย (normalized gain)</span><span class="v">' + fix(r.gain, 1) + '%</span><span class="small muted">คะแนนเพิ่มขึ้น ' + r.up + ' จาก ' + r.n + ' คน</span></div></div>' +
      (r.skip ? '<p class="small muted" style="margin-top:8px">ไม่นับ ' + r.skip + ' แถวที่คะแนนไม่ครบทั้งก่อนและหลังเรียน</p>' : '') +
      '<div class="card chart-card" style="margin-top:14px"><h3>จำนวนนักเรียนตามช่วงคะแนน</h3><div class="sub">เกณฑ์ผ่าน = ' + fix(r.cut, 1) + ' คะแนน (ร้อยละ ' + c.pass + ' ของ ' + c.max + ')</div><div class="viz">' +
        legendHtml([{ name: 'ก่อนเรียน', color: 'var(--s1)' }, { name: 'หลังเรียน', color: 'var(--s2)' }]) +
        vChart({ cats: bd.cats, series: [{ name: 'ก่อนเรียน', vals: bd.pre, color: 'var(--s1)' }, { name: 'หลังเรียน', vals: bd.post, color: 'var(--s2)' }], int: true, unit: 'คน', w: 620, h: 250, aria: 'จำนวนนักเรียนตามช่วงคะแนนก่อนและหลังเรียน' }) +
        tableView(['ช่วงคะแนน', 'ก่อนเรียน (คน)', 'หลังเรียน (คน)'], bd.cats.map(function (l, i) { return [l, bd.pre[i], bd.post[i]]; })) + '</div></div>' +
      '<div class="card" style="margin-top:14px"><span class="eyebrow">ข้อความสำหรับส่วนที่ 2 “ผลที่เกิดขึ้น”</span><p style="margin-top:6px" id="calc-text">' + esc(txt2) + '</p><div class="row" style="margin-top:10px;gap:8px"><span class="pill ' + (r.met ? 'good' : 'warn') + '">' + (r.met ? 'บรรลุเป้าหมาย' : 'ยังไม่บรรลุเป้าหมาย') + ' ร้อยละ ' + c.target + '</span><span style="flex:1"></span>' +
        '<button class="btn" data-act="xc-copy">' + ic('copy', 16) + ' คัดลอก</button>' + (opsSum().ai ? '<button class="btn" data-act="xc-ai">' + ic('spark', 16) + ' AI เขียนผลเชิงคุณภาพต่อ</button>' : '') + '<button class="btn primary" data-act="xc-apply">' + ic('check', 16) + ' ใส่ลงประเด็นท้าทาย</button></div></div>';
  }
  function renderCalcSum() { var el = $('calc-sum'); if (el && S.calc) el.innerHTML = calcSumHtml(); }
  function aCalc() {
    needDocs(S.fy); needCalc();
    if (!S.calc || S.calc.fy !== S.fy) return adminShell('admin-calc', 'คำนวณผลก่อน–หลังเรียน', 'กำลังโหลด', '', '<div class="card"><div class="sk" style="height:320px"></div></div>');
    var c = S.calc.data, per = 15;
    var rows = pageOf(c.rows.map(function (r, i) { return { r: r, i: i }; }), 'a-calc', per).map(function (o) {
      var r = o.r, d = isNum(r[1]) && isNum(r[2]) ? +r[2] - +r[1] : null;
      return '<tr><td><input class="inp calc-in" style="width:60px;text-align:center" value="' + esc(r[0]) + '" data-calc="' + o.i + '.0" aria-label="เลขที่ แถว ' + (o.i + 1) + '"></td>' +
        '<td><input class="inp num calc-in" type="number" min="0" max="' + c.max + '" step="any" value="' + esc(r[1]) + '" data-calc="' + o.i + '.1" aria-label="ก่อนเรียน เลขที่ ' + esc(r[0]) + '"></td>' +
        '<td><input class="inp num calc-in" type="number" min="0" max="' + c.max + '" step="any" value="' + esc(r[2]) + '" data-calc="' + o.i + '.2" aria-label="หลังเรียน เลขที่ ' + esc(r[0]) + '"></td>' +
        '<td class="r num" data-diff="' + o.i + '" style="color:' + (d > 0 ? 'var(--good)' : (d < 0 ? 'var(--bad)' : 'var(--muted)')) + '">' + (d == null ? '-' : (d > 0 ? '+' : '') + fix(d, 1)) + '</td>' +
        '<td><button class="btn icon sm danger" data-act="xc-del" data-i="' + o.i + '" aria-label="ลบแถว ' + (o.i + 1) + '">' + ic('x', 14) + '</button></td></tr>';
    }).join('');
    function num(id, lbl, v, mn, mx) { return '<div class="field"><label for="' + id + '">' + lbl + '</label><input id="' + id + '" class="inp num" type="number" min="' + mn + '" max="' + mx + '" value="' + v + '" data-calcset="' + id.slice(3) + '"></div>'; }
    var setup = '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>ตั้งค่าการคำนวณ</h3>' +
      '<div class="field"><label for="xc-title">ประเด็นท้าทาย / เรื่องที่วัด</label><input id="xc-title" class="inp" value="' + esc(c.title) + '" data-calcset="title" maxlength="200"></div>' +
      '<div class="grid2"><div class="field"><label for="xc-cls">ชั้น/ห้อง</label><input id="xc-cls" class="inp" value="' + esc(c.cls) + '" data-calcset="cls" maxlength="80" placeholder="ป.4/1"></div><div class="field"><label for="xc-subject">รายวิชา</label><input id="xc-subject" class="inp" value="' + esc(c.subject) + '" data-calcset="subject" maxlength="120"></div></div>' +
      '<div class="grid3">' + num('xc-max', 'คะแนนเต็ม', c.max, 1, 1000) + num('xc-pass', 'เกณฑ์ผ่าน (%)', c.pass, 1, 100) + num('xc-target', 'เป้าหมาย (%)', c.target, 1, 100) + '</div>' +
      '<span class="hint">เป้าหมาย = นักเรียนผ่านเกณฑ์หลังเรียนไม่น้อยกว่าร้อยละนี้ · ระบบเก็บเฉพาะเลขที่และคะแนน ไม่เก็บชื่อนักเรียน</span></div>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:10px"><h3>วางคะแนนจาก Excel / Google Sheets</h3><textarea id="xc-paste" class="inp mono" rows="5" placeholder="เลขที่&#9;ก่อนเรียน&#9;หลังเรียน&#10;1&#9;8&#9;15&#10;2&#9;12&#9;18"></textarea>' +
      '<span class="hint">คัดลอก 3 คอลัมน์ (เลขที่ ก่อน หลัง) หรือ 2 คอลัมน์ (ก่อน หลัง) มาวางได้เลย ถ้ามีคอลัมน์ชื่อนักเรียนติดมา ระบบจะข้ามให้</span>' +
      '<div class="row" style="gap:8px"><button class="btn primary" data-act="xc-import">' + ic('upload', 16) + ' นำเข้า (แทนที่ทั้งหมด)</button><button class="btn" data-act="xc-import" data-k="add">ต่อท้าย</button></div></div>' +
      '<div class="card"><div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>คะแนนรายคน (' + c.rows.length + ' คน)</h3><div class="row" style="gap:6px"><button class="btn sm" data-act="xc-add">' + ic('plus', 14) + ' เพิ่มแถว</button>' + (c.rows.length ? '<button class="btn sm danger" data-act="xc-clear">ล้าง</button>' : '') + '</div></div>' +
      (c.rows.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>เลขที่</th><th>ก่อนเรียน</th><th>หลังเรียน</th><th class="r">ผลต่าง</th><th></th></tr></thead><tbody>' + rows + '</tbody></table></div>' + pagerNav('a-calc') : '<p class="small muted">ยังไม่มีคะแนน</p>') + '</div>';
    return adminShell('admin-calc', 'คำนวณผลก่อน–หลังเรียน ปีงบ ' + S.fy, 'กรอกหรือวางคะแนน ระบบคำนวณค่าเฉลี่ย ร้อยละผ่านเกณฑ์ และพัฒนาการ แล้วเขียนผลลงส่วนที่ 2 ให้' + (S.calc.at ? ' · บันทึกล่าสุด ' + fdt(S.calc.at) : ''),
      '<button class="btn primary" data-act="xc-save"' + (S.calc.dirty ? '' : ' disabled') + '>' + ic('check', 16) + ' บันทึกคะแนน</button>',
      '<div class="calc-layout"><div style="display:flex;flex-direction:column;gap:14px">' + setup + '</div><div id="calc-sum">' + calcSumHtml() + '</div></div>');
  }
  function calcDirty() { S.calc.dirty = true; var b = document.querySelector('[data-act="xc-save"]'); if (b) b.disabled = false; }
  function calcParse(text) {
    return String(text || '').split(/\r?\n/).map(function (ln) { return ln.split(/\t|,|;|\s{2,}/).map(function (x) { return x.trim(); }).filter(String); }).filter(function (c) { return c.length >= 2; }).map(function (c) {
      var nums = c.filter(function (x) { return isFinite(+x); });
      if (nums.length < 2) return null; // หัวตาราง
      if (nums.length === 2) return ['', +nums[0], +nums[1]];
      return [nums[0], +nums[nums.length - 2], +nums[nums.length - 1]];
    }).filter(Boolean);
  }
  function calcSave(cb) {
    api('calcSave', { fy: S.fy, data: S.calc.data }, { loader: 'กำลังบันทึกคะแนน' }, function (err, res) {
      if (err) { toast(err); return; }
      S.calc = { fy: S.fy, data: res.calc, at: res.updatedAt, dirty: false };
      if (cb) cb(); else { render(); toast('บันทึกคะแนนแล้ว'); }
    });
  }
  function calcApply(text) {
    var dd = docsOf(S.fy); if (!dd || !dd.pa) { toast('กำลังโหลดแฟ้ม PA ลองอีกครั้ง'); needDocs(S.fy); return; }
    var ch = clone(dd.pa.challenge || {}), r = calcStats();
    confirmBox('เขียน “ผลที่เกิดขึ้น” ของประเด็นท้าทายปีงบ ' + S.fy + ' ด้วยข้อความนี้?' + (ch.result ? ' <b>ข้อความเดิมจะถูกแทนที่</b>' : ''), 'ใส่ข้อความ', function () {
      ch.result = text; if (!ch.title && S.calc.data.title) ch.title = S.calc.data.title;
      function go() { savePAPart({ challenge: ch }, 'บันทึกผลที่เกิดขึ้นลงประเด็นท้าทายแล้ว' + (r.met ? ' (บรรลุเป้าหมาย)' : '')); }
      if (S.calc.dirty) calcSave(go); else go();
    });
  }

  /* ---------- 3) เช็กลิสต์ก่อนส่งแฟ้ม ---------- */
  var LIGHT_T = { g: 'พร้อมส่ง', y: 'ควรปรับ', r: 'ต้องแก้ก่อนส่ง' };
  function ckItem(s, t, go, fix2) { return { s: s, t: t, go: go || '', fix: fix2 || 'แก้ไข' }; }
  function ckInd(code, dd) {
    var x = dd && dd.pa ? findBy(dd.pa.ind, 'code', code) : null, it = [], fy = S.fy;
    var nTxt = x ? [x.task, x.out, x.kpi].filter(function (v) { return String(v || '').trim(); }).length : 0;
    it.push(ckItem(nTxt === 3 ? 'ok' : (nTxt ? 'warn' : 'no'), nTxt === 3 ? 'เขียนงาน ผลลัพธ์ ตัวชี้วัดครบ' : (nTxt ? 'เขียนแล้ว ' + nTxt + ' จาก 3 ช่อง' : 'ยังไม่ได้เขียนข้อความ'), 'pa:' + code));
    var c = D.content, ev = [];
    c.works.forEach(function (w) { if (w.ind.indexOf(code) > -1 && inFy(w.date, fy)) ev.push(w); });
    c.videos.forEach(function (v) { if (v.ind.indexOf(code) > -1 && (v.fy ? v.fy === fy : inFy(v.date, fy))) ev.push(v); });
    c.awards.forEach(function (a) { if (a.ind.indexOf(code) > -1 && inFy(a.date, fy)) ev.push(a); });
    c.systems.forEach(function (s) { if (s.ind.indexOf(code) > -1) ev.push(s); });
    var vis = ev.filter(function (e) { return e.vis !== 'private'; }).length, pri = ev.length - vis;
    it.push(ckItem(vis >= 2 ? 'ok' : (vis ? 'warn' : 'no'), 'หลักฐานที่กรรมการเห็น ' + vis + ' ชิ้น' + (pri ? ' · ส่วนตัว ' + pri : ''), 'admin-works', vis ? 'เพิ่มหลักฐาน' : 'ผูกหลักฐาน'));
    var nph = x ? x.photos.length : 0;
    it.push(ckItem(nph ? 'ok' : 'warn', nph ? 'ภาพประกอบ ' + nph + ' ภาพ' : 'ยังไม่มีภาพประกอบ', 'admin-pa', 'เพิ่มภาพ'));
    var rq = reqs().filter(function (q) { return q.code === code && q.fy === fy && q.status === 'open'; }).length;
    if (rq) it.push(ckItem('no', 'กรรมการขอหลักฐานเพิ่ม ' + rq + ' รายการ', 'admin-requests', 'ตอบคำขอ'));
    var light = it.some(function (i) { return i.s === 'no'; }) ? 'r' : (it.some(function (i) { return i.s === 'warn'; }) ? 'y' : 'g');
    return { it: it, light: light };
  }
  function ckGlobal(dd) {
    var out = [], pa = dd.pa || {}, ch = pa.challenge || {}, ag = dd.agree || {}, idp = dd.idp || {}, dv = (st().docVis || {});
    out.push(ckItem(ag.status === 'approved' ? 'ok' : (ag.status === 'sent' ? 'warn' : 'no'), 'ข้อตกลงในการพัฒนางาน: ' + (DOC_ST[ag.status] || DOC_ST.draft)[0], 'admin-agreement', 'เปิดข้อตกลง'));
    var chN = [ch.title, ch.problem, (ch.steps || []).length ? 'x' : '', ch.quant, ch.qual].filter(function (v) { return String(v || '').trim(); }).length;
    out.push(ckItem(chN === 5 ? 'ok' : (chN ? 'warn' : 'no'), 'ประเด็นท้าทาย (ส่วนที่ 2) เขียนแล้ว ' + chN + ' จาก 5 ส่วน', 'admin-pa', 'เขียนต่อ'));
    out.push(ckItem(String(ch.result || '').trim() ? 'ok' : 'warn', String(ch.result || '').trim() ? 'มีผลที่เกิดขึ้นของประเด็นท้าทาย' : 'ยังไม่มีผลที่เกิดขึ้นของประเด็นท้าทาย', 'admin-calc', 'คำนวณผล'));
    out.push(ckItem((idp.goals || []).length ? 'ok' : 'warn', 'ID Plan: ' + ((idp.goals || []).length ? (idp.goals.length + ' เป้าหมาย · ' + (DOC_ST[idp.status] || DOC_ST.draft)[0]) : 'ยังไม่มีเป้าหมาย'), 'admin-idplan', 'เปิด ID Plan'));
    var hrs = fyHours(S.fy), ht = +idp.hoursTarget || +st().hoursGoal || 0;
    if (ht) out.push(ckItem(hrs >= ht ? 'ok' : 'warn', 'ชั่วโมงพัฒนาตนเอง ' + hrs + ' / ' + ht + ' ชม.', 'admin-awards', 'เพิ่มการอบรม'));
    var vids = D.content.videos.filter(function (v) { return (v.pa || v.type === 'pa') && (v.fy ? v.fy === S.fy : inFy(v.date, S.fy)); });
    out.push(ckItem(vids.length ? (vids.some(function (v) { return v.vis !== 'private' && v.url; }) ? 'ok' : 'warn') : 'no', vids.length ? 'วิดีโอการสอนสำหรับ PA ' + vids.length + ' คลิป' : 'ยังไม่มีวิดีโอการสอนสำหรับ PA', 'admin-videos', 'เพิ่มวิดีโอ'));
    out.push(ckItem(dv.pa === 'private' ? 'no' : 'ok', dv.pa === 'private' ? 'แฟ้ม PA ตั้งเป็นส่วนตัว กรรมการมองไม่เห็น' : 'กรรมการเปิดแฟ้ม PA ได้', 'admin-settings', 'ตั้งค่าการแสดงผล'));
    var L = S.comList[S.fy]; if (!L) needComList(S.fy);
    var nCom = L ? L.list.length : -1;
    if (nCom >= 0) out.push(ckItem(nCom >= 3 ? 'ok' : (nCom ? 'warn' : 'no'), 'คณะกรรมการประเมิน ' + nCom + ' / 3 คน', 'admin-committee', 'ตั้งกรรมการ'));
    out.push(ckItem(pa.status === 'ready' ? 'ok' : 'warn', pa.status === 'ready' ? 'ตั้งแฟ้มเป็นพร้อมให้ประเมินแล้ว' : 'แฟ้มยังเป็นร่าง (กดพร้อมให้ประเมินเมื่อตรวจครบ)', 'admin-pa', 'เปิดแฟ้ม PA'));
    return out;
  }
  function ckChip(i) { return '<span class="chip"><span class="tl-light ' + (i.s === 'ok' ? 'g' : (i.s === 'no' ? 'r' : 'y')) + '"></span> ' + esc(i.t) + '</span>'; }
  function ckLink(i, cls) {
    if (i.go.indexOf('pa:') === 0) return '<button class="btn sm' + (cls || '') + '" data-act="pa-edit" data-k="' + i.go.slice(3) + '">' + esc(i.fix) + '</button>';
    return '<a class="btn sm' + (cls || '') + '" href="#' + i.go + '">' + esc(i.fix) + '</a>';
  }
  function aChecklist() {
    var dd = docsOf(S.fy); if (!dd) return docsWait('admin-checklist', 'เช็กลิสต์');
    var res = IND_BASE.map(function (x) { return { x: x, c: ckInd(x.code, dd) }; }), glob = ckGlobal(dd), f = S.ckF || 'all', cnt = { g: 0, y: 0, r: 0 };
    res.forEach(function (r) { cnt[r.c.light]++; });
    var score = res.reduce(function (t, r) { return t + (r.c.light === 'g' ? 1 : (r.c.light === 'y' ? 0.5 : 0)); }, 0) + glob.reduce(function (t, i) { return t + (i.s === 'ok' ? 1 : (i.s === 'warn' ? 0.5 : 0)); }, 0);
    var pct = Math.round(score / (res.length + glob.length) * 100);
    var kpis = '<div class="grid4"><div class="kpi"><span class="l">ความพร้อมก่อนส่ง</span><span class="v">' + pct + '%</span><div class="prog"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="kpi"><span class="l"><span class="tl-light g"></span> พร้อมส่ง</span><span class="v">' + cnt.g + '<small class="muted" style="font-size:15px"> / ' + res.length + ' ข้อ</small></span></div>' +
      '<div class="kpi warn"><span class="l"><span class="tl-light y"></span> ควรปรับ</span><span class="v">' + cnt.y + '</span></div>' +
      '<div class="kpi" style="border-left-color:var(--bad)"><span class="l"><span class="tl-light r"></span> ต้องแก้ก่อนส่ง</span><span class="v">' + cnt.r + '</span></div></div>';
    var gl = '<div class="card"><h3>ภาพรวมของแฟ้ม ปีงบ ' + S.fy + '</h3><div class="ck-list">' + glob.map(function (i) {
      return '<div class="ck-g"><span class="tl-light ' + (i.s === 'ok' ? 'g' : (i.s === 'no' ? 'r' : 'y')) + '" title="' + (i.s === 'ok' ? 'เรียบร้อย' : (i.s === 'no' ? 'ต้องแก้' : 'ควรปรับ')) + '"></span><span style="flex:1">' + esc(i.t) + '</span>' + (i.s === 'ok' ? '<span class="small muted">เรียบร้อย</span>' : ckLink(i)) + '</div>';
    }).join('') + '</div></div>';
    var segs = '<div class="seg" role="group" aria-label="กรองสถานะ">' + [['all', 'ทั้งหมด'], ['r', 'ต้องแก้'], ['y', 'ควรปรับ'], ['g', 'พร้อมส่ง']].map(function (o) { return '<button type="button" data-act="ck-filter" data-k="' + o[0] + '" class="' + (f === o[0] ? 'on' : '') + '">' + o[1] + (o[0] !== 'all' ? ' ' + cnt[o[0]] : '') + '</button>'; }).join('') + '</div>';
    var sides = [1, 2, 3].map(function (sd) {
      var rows = res.filter(function (r) { return indSide(r.x.code) === sd && (f === 'all' || r.c.light === f); });
      if (!rows.length) return '';
      return '<div class="card"><div class="eyebrow">ด้านที่ ' + sd + '</div><h3 style="margin:2px 0 4px">' + SIDES[sd] + '</h3>' + rows.map(function (r) {
        var bad = r.c.it.filter(function (i) { return i.s === 'no'; })[0] || r.c.it.filter(function (i) { return i.s !== 'ok'; })[0];
        return '<div class="ck-row"><span class="ck-code"><span class="tl-light ' + r.c.light + '" title="' + LIGHT_T[r.c.light] + '"></span><b>' + r.x.code + '</b></span><div><div>' + esc(r.x.name) + '</div><div class="ck-items">' + r.c.it.map(ckChip).join('') + '</div></div>' +
          '<div class="ck-act"><span class="small ' + (r.c.light === 'g' ? 'muted' : '') + '">' + LIGHT_T[r.c.light] + '</span>' + (bad ? ckLink(bad) : '') + '</div></div>';
      }).join('') + '</div>';
    }).join('');
    return adminShell('admin-checklist', 'เช็กลิสต์ก่อนส่งแฟ้ม', 'ระบบตรวจทุกตัวชี้วัดให้อัตโนมัติ ไฟเขียว = พร้อมส่ง เหลือง = ควรปรับ แดง = ต้องแก้ก่อนเปิดให้กรรมการประเมิน',
      '<a class="btn" href="#present">' + ic('slides', 16) + ' โหมดนำเสนอ</a><a class="btn primary" href="#report">' + ic('print', 16) + ' รายงาน PDF</a>',
      kpis + '<div style="margin-top:16px">' + gl + '</div><div class="row" style="justify-content:space-between;margin:18px 0 10px"><h3>รายตัวชี้วัด ปีงบ ' + S.fy + '</h3>' + segs + '</div><div style="display:flex;flex-direction:column;gap:14px">' + (sides || '<div class="card empty">ไม่มีตัวชี้วัดในสถานะนี้</div>') + '</div>');
  }

  /* ---------- 4) เชื่อมข้อมูลจากระบบที่จัดทำ ---------- */
  var SRC_MODE = { count: 'นับจำนวนแถว', sum: 'ผลรวมของคอลัมน์ตัวเลข', avg: 'ค่าเฉลี่ยของคอลัมน์ตัวเลข', month: 'นับจำนวนรายเดือน', bands: 'การกระจายของคะแนน (5 ช่วง)' };
  function needSrc(force) {
    if (S.srcLoading || (S.src && !force)) return;
    S.srcLoading = true;
    api('srcList', {}, { loader: false }, function (err, res) { S.srcLoading = false; if (err) { S.src = { list: [], err: err }; } else S.src = res; if (route() === 'admin-sync') render(); });
  }
  function srcMonth(k) { var p = k.split('-'); return p.length === 2 ? TH_M[+p[1] - 1] + ' ' + String(+p[0] + 543).slice(-2) : k; }
  function srcChart(s) {
    var L = s.last; if (!L) return '<p class="small muted">ยังไม่ได้ดึงข้อมูล</p>';
    var g = L.groups || [], unit = s.unit || (s.mode === 'count' || s.mode === 'month' || s.mode === 'bands' ? 'รายการ' : '');
    var big = '<div class="row" style="gap:14px;align-items:baseline"><span style="font-size:30px;font-weight:700" class="num">' + nfmt(L.total) + '</span><span class="small muted">' + (s.mode === 'avg' ? 'ค่าเฉลี่ยรวม' : (s.mode === 'sum' ? 'ผลรวม' : 'รวมทั้งหมด')) + (unit ? ' (' + esc(unit) + ')' : '') + ' · จาก ' + nfmt(L.rows) + ' แถว' + (L.fy ? ' ในปีงบ ' + L.fy : '') + '</span></div>';
    if (!g.length) return big;
    var ch = s.mode === 'month' ? vChart({ cats: g.map(function (x) { return srcMonth(x[0]); }), series: [{ name: s.name, vals: g.map(function (x) { return x[1]; }), color: 'var(--s1)' }], int: true, unit: unit, h: 220, aria: s.name + ' รายเดือน' })
      : (s.mode === 'bands' ? vChart({ cats: g.map(function (x) { return x[0]; }), series: [{ name: s.name, vals: g.map(function (x) { return x[1]; }), color: 'var(--s1)' }], int: true, unit: 'รายการ', h: 220, aria: s.name + ' ตามช่วงคะแนน' })
      : hChart({ items: g.slice(0, 12).map(function (x) { return { l: String(x[0]), v: x[1] }; }), color: 'var(--s1)', unit: unit, aria: s.name + ' แยกตาม ' + s.groupCol }));
    return big + '<div class="viz" style="margin-top:8px">' + ch + tableView([s.groupCol || (s.mode === 'month' ? 'เดือน' : 'ช่วง'), 'ค่า'], g.map(function (x) { return [s.mode === 'month' ? srcMonth(x[0]) : x[0], nfmt(x[1])]; })) + '</div>';
  }
  function srcSummary(s) {
    var L = s.last || {}, g = (L.groups || []).slice(0, 12);
    return 'สรุปข้อมูลจาก “' + (L.file || s.name) + '” ณ ' + fdt(L.at) + (L.fy ? ' (ปีงบประมาณ ' + L.fy + ')' : '') + '\n' + SRC_MODE[s.mode] + (s.col ? ' “' + s.col + '”' : '') + ': ' + nfmt(L.total) + (s.unit ? ' ' + s.unit : '') + ' จาก ' + nfmt(L.rows) + ' แถว' +
      (g.length ? '\n' + g.map(function (x) { return '- ' + (s.mode === 'month' ? srcMonth(x[0]) : x[0]) + ': ' + nfmt(x[1]); }).join('\n') : '');
  }
  function aSync() {
    needSrc();
    var body;
    if (!S.src) body = '<div class="card"><div class="sk" style="height:220px"></div></div>';
    else {
      var cards = S.src.list.map(function (s) {
        var sy = s.sysId ? findBy(D.content.systems, 'id', s.sysId) : null;
        return '<div class="card chart-card"><div class="row" style="justify-content:space-between;gap:8px"><h3>' + esc(s.name) + '</h3><span class="pill good">' + ic('link', 13) + ' เชื่อมแล้ว</span></div>' +
          '<div class="sub">' + (sy ? esc(sy.name) + ' · ' : '') + esc(SRC_MODE[s.mode]) + (s.groupCol ? ' แยกตาม “' + esc(s.groupCol) + '”' : '') + (s.last ? ' · ดึงล่าสุด ' + fdt(s.last.at) : '') + (s.ind.length ? ' · ตัวชี้วัด ' + s.ind.join(', ') : '') + '</div>' + srcChart(s) +
          '<div class="row" style="gap:8px;margin-top:6px;justify-content:flex-end"><button class="btn sm danger" data-act="src-del" data-id="' + s.id + '">' + ic('trash', 14) + '</button><button class="btn sm" data-act="src-edit" data-id="' + s.id + '">' + ic('edit', 14) + ' ตั้งค่า</button>' +
          '<button class="btn sm" data-act="src-run" data-id="' + s.id + '">' + ic('refresh', 14) + ' ดึงข้อมูลตอนนี้</button><button class="btn sm primary" data-act="src-ev" data-id="' + s.id + '"' + (s.last ? '' : ' disabled') + '>' + ic('plus', 14) + ' เพิ่มเป็นหลักฐาน</button></div></div>';
      }).join('');
      body = (S.src.err ? '<div class="err">' + esc(S.src.err) + '</div>' : '') + '<div class="note" style="margin-bottom:14px">' + ic('shield', 15) + ' ระบบอ่านชีตปลายทางอย่างเดียว และเก็บเฉพาะตัวเลขสรุป ไม่ดึงชื่อหรือข้อมูลรายบุคคลของนักเรียน (ไม่ควรเลือกคอลัมน์ชื่อนักเรียนเป็นคอลัมน์แยกกลุ่ม)</div>' +
        (cards ? '<div class="stat-grid">' + cards + '</div>' : '<div class="card empty">' + ic('link', 22) + '<p>ยังไม่ได้เชื่อมข้อมูล กด “เชื่อมชีตใหม่” แล้ววางลิงก์ Google Sheets ของระบบเช็กชื่อ ระบบส่งงาน หรือระบบประกาศผลสอบที่ทำไว้</p></div>');
    }
    return adminShell('admin-sync', 'เชื่อมข้อมูลจากระบบที่จัดทำ', 'ดึงสรุปข้อมูลจากชีตของระบบ GAS อื่นของครูมาเป็นกราฟ แล้วบันทึกเป็นหลักฐานผูกตัวชี้วัดได้ในคลิกเดียว (ไฟล์ต้องอยู่ในบัญชี Google เดียวกัน หรือแชร์สิทธิ์ให้แล้ว)',
      '<a class="btn" href="#admin-systems">' + ic('code', 16) + ' ระบบที่จัดทำ</a><button class="btn primary" data-act="src-new">' + ic('plus', 16) + ' เชื่อมชีตใหม่</button>', body);
  }
  function srcForm() {
    var f = S.srcF, it = f.item, p = f.probe;
    function colSel(id, cur, lbl, opt) { return '<div class="field"><label for="' + id + '">' + lbl + '</label><select id="' + id + '" class="inp"><option value="">' + (opt || 'ไม่ใช้') + '</option>' + (p ? p.headers : (cur ? [cur] : [])).filter(String).map(function (h) { return '<option' + (h === cur ? ' selected' : '') + '>' + esc(h) + '</option>'; }).join('') + '</select></div>'; }
    var body = '<div class="field"><label for="sf-name">ชื่อชุดข้อมูล</label><input id="sf-name" class="inp" maxlength="120" value="' + esc(it.name) + '" placeholder="เช่น การมาเรียนของนักเรียน ป.4"></div>' +
      '<div class="field"><label for="sf-sys">มาจากระบบ</label><select id="sf-sys" class="inp"><option value="">ไม่ระบุ</option>' + D.content.systems.map(function (s) { return '<option value="' + s.id + '"' + (s.id === it.sysId ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="sf-ss">ลิงก์ Google Sheets ของระบบนั้น</label><div class="row" style="gap:6px;flex-wrap:nowrap"><input id="sf-ss" class="inp" value="' + esc(it.ssId) + '" placeholder="https://docs.google.com/spreadsheets/d/…"><button class="btn" data-act="src-probe">' + ic('search', 16) + ' ตรวจสอบ</button></div>' +
        (p ? '<span class="hint" style="color:var(--good)">' + ic('check', 13) + ' เปิดได้: ' + esc(p.title) + ' · ' + nfmt(p.rows) + ' แถว</span>' : '<span class="hint">กดตรวจสอบเพื่อเลือกแท็บและคอลัมน์</span>') + '</div>' +
      (p ? '<div class="field"><label for="sf-sheet">แท็บ</label><select id="sf-sheet" class="inp" data-act-change="src-sheet">' + p.sheets.map(function (n) { return '<option' + (n === (it.sheet || p.sheet) ? ' selected' : '') + '>' + esc(n) + '</option>'; }).join('') + '</select></div>' : '') +
      '<div class="field"><label for="sf-mode">สรุปแบบ</label><select id="sf-mode" class="inp">' + Object.keys(SRC_MODE).map(function (k) { return '<option value="' + k + '"' + (k === it.mode ? ' selected' : '') + '>' + SRC_MODE[k] + '</option>'; }).join('') + '</select></div>' +
      '<div class="grid3">' + colSel('sf-col', it.col, 'คอลัมน์ตัวเลข', 'ไม่ใช้ (นับแถว)') + colSel('sf-group', it.groupCol, 'แยกกลุ่มตาม') + colSel('sf-date', it.dateCol, 'คอลัมน์วันที่') + '</div>' +
      '<div class="grid2">' + chk('sf-fy', it.fyOnly, 'นับเฉพาะแถวในปีงบที่เลือก (ใช้คอลัมน์วันที่)') + '<div class="field"><label for="sf-unit">หน่วย</label><input id="sf-unit" class="inp" maxlength="20" value="' + esc(it.unit) + '" placeholder="คน / ครั้ง / คะแนน"></div></div>' +
      '<div class="field"><label>ผูกกับตัวชี้วัด</label>' + indChecks(it.ind) + '</div><div id="f-err"></div>';
    openModal(it.id ? 'ตั้งค่าการเชื่อมข้อมูล' : 'เชื่อมชีตใหม่', body, '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="src-save">' + ic('check', 16) + ' บันทึกและดึงข้อมูล</button>', true);
  }
  function srcRead() {
    var it = S.srcF.item;
    it.name = $('sf-name').value.trim(); it.sysId = $('sf-sys').value; it.ssId = $('sf-ss').value.trim(); it.mode = $('sf-mode').value;
    it.col = $('sf-col').value; it.groupCol = $('sf-group').value; it.dateCol = $('sf-date').value; it.fyOnly = $('sf-fy').checked; it.unit = $('sf-unit').value.trim();
    var sh = $('sf-sheet'); if (sh) it.sheet = sh.value;
    it.ind = []; Array.prototype.forEach.call(document.querySelectorAll('.f-ind'), function (c) { if (c.checked) it.ind.push(c.value); });
    return it;
  }
  function srcProbe(sheet) {
    var it = srcRead(); if (sheet) it.sheet = sheet;
    api('srcProbe', { ssId: it.ssId, sheet: sheet || it.sheet || '' }, { loader: 'กำลังเปิดชีตปลายทาง' }, function (err, res) {
      if (err) { formErr(err); return; }
      S.srcF.probe = res; it.ssId = res.ssId; it.sheet = res.sheet;
      if (!it.name) it.name = res.title;
      srcForm();
    });
  }
  function srcEvidence(s) {
    var sy = s.sysId ? findBy(D.content.systems, 'id', s.sysId) : null, link = sy ? (sy.links.filter(function (l) { return l.url && l.vis !== 'private'; })[0] || {}).url || '' : '';
    var item = { title: s.name + ' (สรุป ณ ' + fd(todayIso()) + ')', cat: 'media', date: todayIso(), ind: s.ind, vis: st().defaultVis === 'private' ? 'committee' : (st().defaultVis || 'committee'), desc: srcSummary(s), link: link, hours: 0, featured: false };
    confirmBox('เพิ่ม “' + esc(item.title) + '” เป็นผลงานในคลัง' + (s.ind.length ? ' ผูกตัวชี้วัด ' + s.ind.join(', ') : ' (ยังไม่ได้ผูกตัวชี้วัด แก้ภายหลังได้)') + '?', 'เพิ่มเป็นหลักฐาน', function () {
      api('saveItem', { kind: 'works', item: item }, { loader: 'กำลังบันทึกหลักฐาน' }, function (err, res) {
        if (err) { toast(err); return; }
        D.content.works = res.works; render(); toast('เพิ่มเป็นหลักฐานในคลังผลงานแล้ว');
      });
    });
  }

  /* ---------- 5) ผู้ช่วย AI เขียนรายงาน ---------- */
  var XA_TASK = {
    reflect: { t: 'บันทึกหลังสอน', i: 'pen', hint: 'เช่น สอนเรื่องการบวกเศษส่วน นักเรียนส่วนใหญ่ทำได้ แต่ [ตัวเลข] คนยังหา ค.ร.น. ไม่ได้' },
    reply: { t: 'ร่างคำตอบกรรมการ', i: 'chat', hint: 'เช่น ไฟล์สรุปผลที่ผู้อำนวยการลงนามแล้ว' },
    work: { t: 'คำอธิบายผลงาน', i: 'folder', hint: 'เช่น นักเรียนใช้ทุกวันช่วงโฮมรูม ครูในโรงเรียนนำไปใช้ต่อ' },
    result: { t: 'สรุปผลที่เกิดขึ้น (ส่วนที่ 2)', i: 'chart', hint: 'เช่น นักเรียนกล้าออกมาแสดงวิธีคิดหน้าชั้นมากขึ้น' },
    polish: { t: 'เกลาข้อความให้เป็นทางการ', i: 'spark', hint: 'คำแนะนำเพิ่มเติม เช่น ให้กระชับลง' }
  };
  function xa() { if (!S.xa) S.xa = { task: 'reflect', tone: 'formal', len: 'mid', out: '', hist: [] }; return S.xa; }
  function aAi() {
    var a = xa(), on = opsSum().ai;
    if (a.task === 'result') { needCalc(); needDocs(S.fy); }
    if (a.task === 'reply') needReqs();
    var tasks = Object.keys(XA_TASK).map(function (k) { return '<button type="button" class="ai-task' + (a.task === k ? ' on' : '') + '" data-act="xa-task" data-k="' + k + '">' + ic(XA_TASK[k].i, 18) + '<span>' + XA_TASK[k].t + '</span></button>'; }).join('');
    var pick = '';
    if (a.task === 'reflect') pick = '<div class="field"><label for="xa-lesson">เรื่องที่สอน / ชั้น</label><input id="xa-lesson" class="inp" maxlength="300" value="' + esc(a.lesson || '') + '" placeholder="เช่น ป.4/1 การบวกเศษส่วนที่ตัวส่วนไม่เท่ากัน"></div>';
    else if (a.task === 'reply') { var rl = reqs().filter(function (q) { return q.status !== 'closed'; }); pick = rl.length ? '<div class="field"><label for="xa-rq">คำขอที่จะตอบ</label><select id="xa-rq" class="inp">' + rl.map(function (q) { var m = lastBy(q, 'com'); return '<option value="' + q.id + '"' + (q.id === a.rq ? ' selected' : '') + '>' + q.code + ' · ' + esc(q.comName) + ' · ' + esc((m ? m.msg : '').slice(0, 40)) + '</option>'; }).join('') + '</select></div>' : '<div class="note small">ยังไม่มีคำขอที่รอตอบ</div>'; }
    else if (a.task === 'work') pick = '<div class="field"><label for="xa-work">ผลงาน</label><select id="xa-work" class="inp">' + D.content.works.slice(0, 80).map(function (w) { return '<option value="' + w.id + '"' + (w.id === a.work ? ' selected' : '') + '>' + esc(w.title.length > 70 ? w.title.slice(0, 69) + '…' : w.title) + '</option>'; }).join('') + '</select></div>';
    else if (a.task === 'result') { var r = S.calc && S.calc.fy === S.fy ? calcStats() : null; pick = '<div class="note small">' + (r && r.n ? 'ใช้ตัวเลขจริงจากหน้า <a href="#admin-calc">คำนวณผลก่อน–หลังเรียน</a>: ' + r.n + ' คน ผ่านเกณฑ์หลังเรียนร้อยละ ' + fix(r.pctPost, 1) : 'ยังไม่มีคะแนน ไปกรอกที่หน้า <a href="#admin-calc">คำนวณผลก่อน–หลังเรียน</a> ก่อน') + '</div>'; }
    else pick = '<div class="field"><label for="xa-text">ข้อความที่จะเกลา</label><textarea id="xa-text" class="inp" rows="5" maxlength="3000">' + esc(a.text || '') + '</textarea></div>';
    var seg = function (key, opts) { return '<div class="seg" role="group">' + opts.map(function (o) { return '<button type="button" data-act="xa-opt" data-k="' + key + '" data-v="' + o[0] + '" class="' + (a[key] === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; };
    var form = '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>ต้องการให้ช่วยเขียนอะไร</h3><div class="ai-tasks">' + tasks + '</div>' + pick +
      '<div class="field"><label for="xa-note">ข้อมูลเพิ่มเติม (ไม่บังคับ · ไม่ใส่ชื่อนักเรียน)</label><textarea id="xa-note" class="inp" rows="3" maxlength="600" placeholder="' + esc(XA_TASK[a.task].hint) + '">' + esc(a.note || '') + '</textarea></div>' +
      (a.task === 'polish' ? '' : '<div class="grid2"><div class="field"><label>ภาษา</label>' + seg('tone', [['formal', 'ทางการ'], ['simple', 'กระชับ']]) + '</div><div class="field"><label>ความยาว</label>' + seg('len', [['short', 'สั้น'], ['mid', 'กลาง'], ['long', 'ยาว']]) + '</div></div>') +
      (on ? '<button class="btn primary" data-act="xa-gen" style="justify-content:center">' + ic('spark', 16) + ' ให้ AI ช่วยร่าง</button>' : '<div class="note warn-note small">' + ic('spark', 14) + ' ยังไม่ได้ใส่ API key ของผู้ช่วย AI (Gemini · Claude · Grok · ChatGPT) <a href="#admin-ops">ตั้งค่าที่หน้าการเชื่อมต่อ</a></div>') + '</div>';
    var applyLbl = { reply: 'ใส่ลงช่องตอบกรรมการ', work: 'ใช้เป็นคำอธิบายผลงาน', result: 'ใส่ลงผลที่เกิดขึ้น (ส่วนที่ 2)' }[a.task];
    var outCard = '<div class="card ai-out-card"><div class="row" style="justify-content:space-between"><h3>' + ic('spark', 18) + ' ร่างจาก AI</h3><span class="small muted">ตรวจและแก้ก่อนนำไปใช้ทุกครั้ง</span></div>' +
      '<div id="xa-out" class="ai-out' + (a.out ? '' : ' empty') + '" contenteditable="' + (a.out ? 'true' : 'false') + '" aria-label="ข้อความที่ AI ร่าง แก้ไขได้">' + (a.out ? esc(a.out) : 'เลือกงานทางซ้าย แล้วกด “ให้ AI ช่วยร่าง” ข้อความจะขึ้นที่นี่ และแก้ไขในกรอบนี้ได้ทันที') + '</div>' +
      (a.meta ? '<span class="small muted">' + esc(a.meta) + '</span>' : '') +
      '<div class="row" style="gap:8px"' + (a.out ? '' : ' hidden') + '><button class="btn" data-act="xa-gen">' + ic('refresh', 16) + ' ร่างใหม่</button><button class="btn" data-act="xa-copy">' + ic('copy', 16) + ' คัดลอก</button>' + (applyLbl ? '<button class="btn primary" data-act="xa-apply">' + ic('check', 16) + ' ' + applyLbl + '</button>' : '') + '</div></div>';
    var hist = a.hist.map(function (h, i) { return '<button class="todo" data-act="xa-hist" data-i="' + i + '" style="width:100%;text-align:left;background:none;border:0;font:inherit;cursor:pointer"><span class="chip">' + esc(XA_TASK[h.task].t.split(' (')[0]) + '</span><span style="flex:1;min-width:0" class="small">' + esc(h.text.length > 80 ? h.text.slice(0, 79) + '…' : h.text) + '<br><span class="muted">' + esc(h.at) + '</span></span></button>'; }).join('');
    var privacy = '<div class="card small muted">' + ic('shield', 15) + ' ส่งให้ AI เฉพาะชื่อตัวชี้วัด ชื่อผลงาน ตัวเลขสรุป และข้อความที่ครูพิมพ์ ไม่ส่งชื่อหรือข้อมูลรายบุคคลของนักเรียน · ใช้ได้วันละ 150 ครั้ง</div>';
    return adminShell('admin-ai', 'ผู้ช่วย AI เขียนรายงาน', 'ร่างบันทึกหลังสอน คำตอบกรรมการ คำอธิบายผลงาน และสรุปผลประเด็นท้าทาย จากข้อมูลที่มีอยู่ในระบบ', '',
      '<div class="ai-layout"><div style="display:flex;flex-direction:column;gap:14px">' + form + privacy + '</div><div style="display:flex;flex-direction:column;gap:14px">' + outCard +
      '<div class="card"><h3 style="margin-bottom:6px">ร่างล่าสุด (เฉพาะครั้งนี้)</h3>' + (hist || '<p class="small muted">ยังไม่มี</p>') + '</div></div></div>');
  }
  function xaRead() {
    var a = xa(), g = function (id) { var e = $(id); return e ? e.value : undefined; };
    if (g('xa-lesson') !== undefined) a.lesson = g('xa-lesson');
    if (g('xa-rq') !== undefined) a.rq = g('xa-rq');
    if (g('xa-work') !== undefined) a.work = g('xa-work');
    if (g('xa-text') !== undefined) a.text = g('xa-text');
    if (g('xa-note') !== undefined) a.note = g('xa-note');
    var o = $('xa-out'); if (o && a.out) a.out = o.innerText;
    return a;
  }
  function xaGen(btn) {
    var a = xaRead(), ctx = { tone: a.tone, len: a.len, extra: a.note || '' }, task = a.task;
    if (task === 'reflect') ctx.lesson = a.lesson || '';
    else if (task === 'reply') { var q = findBy(reqs(), 'id', a.rq) || reqs().filter(function (x) { return x.status !== 'closed'; })[0]; if (!q) { toast('ยังไม่มีคำขอที่รอตอบ'); return; } a.rq = q.id; var m = lastBy(q, 'com'); ctx.code = q.code; ctx.name = indName(q.code); ctx.ask = m ? m.msg : ''; ctx.ev = evidenceOf(q.code, q.fy).map(function (e) { return e.title; }).slice(0, 8); }
    else if (task === 'work') { var w = findBy(D.content.works, 'id', a.work) || D.content.works[0]; if (!w) { toast('ยังไม่มีผลงานในคลัง'); return; } a.work = w.id; ctx.title = w.title; ctx.cat = (CATS[w.cat] || CATS.media).label; ctx.ind = w.ind.map(function (c) { return c + ' ' + indName(c); }); ctx.desc = w.desc; }
    else if (task === 'result') { if (!S.calc || S.calc.fy !== S.fy) { toast('กำลังโหลดคะแนน ลองอีกครั้ง'); needCalc(); return; } var r = calcStats(); if (!r.n) { toast('ยังไม่มีคะแนนก่อน–หลังเรียน'); return; } ctx.stats = r; ctx.title = S.calc.data.title || ((docsOf(S.fy) || { pa: { challenge: {} } }).pa.challenge.title || ''); }
    else { ctx.text = a.text || ''; if (!ctx.text.trim()) { toast('วางข้อความที่จะเกลาก่อน'); return; } }
    if (btn) btn.disabled = true;
    api('aiWrite', { task: task, ctx: ctx }, { loader: 'AI กำลังร่างข้อความ', timeout: 90000 }, function (err, res) {
      if (btn) btn.disabled = false;
      if (err) { toast(err); return; }
      a.out = res.text; a.meta = (res.provName ? res.provName + ' ' : '') + res.model + (res.fallback ? ' (ใช้เจ้าสำรอง)' : '') + ' · เหลือ ' + res.left + ' ครั้งวันนี้';
      a.hist.unshift({ task: task, text: res.text, at: fdt(todayIso() + ' ' + ('0' + new Date().getHours()).slice(-2) + ':' + ('0' + new Date().getMinutes()).slice(-2)) }); a.hist = a.hist.slice(0, 6);
      render();
    });
  }
  function xaApply() {
    var a = xaRead(), t = a.out || '';
    if (a.task === 'reply') { S.rqDraft = S.rqDraft || {}; S.rqDraft[a.rq] = t; S.rqF = 'all'; location.hash = 'admin-requests'; setTimeout(function () { var el = $('rq-' + a.rq); if (el) el.scrollIntoView({ block: 'start' }); }, 80); toast('ใส่ข้อความในช่องตอบแล้ว ตรวจทานแล้วกดส่งคำตอบ'); return; }
    if (a.task === 'work') {
      var w = findBy(D.content.works, 'id', a.work); if (!w) return;
      confirmBox('ใช้ข้อความนี้เป็นคำอธิบายของ “' + esc(w.title) + '”?' + (w.desc ? ' <b>คำอธิบายเดิมจะถูกแทนที่</b>' : ''), 'บันทึก', function () {
        var it = clone(w); it.desc = t;
        api('saveItem', { kind: 'works', item: it }, { loader: 'กำลังบันทึก' }, function (err, res) { if (err) { toast(err); return; } D.content.works = res.works; render(); toast('บันทึกคำอธิบายผลงานแล้ว'); });
      });
      return;
    }
    if (a.task === 'result') calcApply(t);
  }

  /* ---------- 6) หน้าหลักสาธารณะ: การประเมิน · หลักฐานตามตัวชี้วัด · ชวนทำแบบประเมิน ---------- */
  function homeEval() {
    var fy = S.fy, dd = docsOf(fy); if (!dd && !S.com) needDocs(fy);
    function row(t, sub, pill, href) { return '<a class="round-item" href="#' + href + '" style="color:inherit;text-decoration:none"><div><div class="t">' + t + '</div><div class="small muted">' + sub + '</div></div>' + pill + '</a>'; }
    function stp(d, def) { if (!d) return '<span class="sk" style="width:80px;height:20px;display:inline-block"></span>'; if (d.hidden) return '<span class="pill off">ไม่เปิดเผย</span>'; var x = DOC_ST[d.status] || DOC_ST.draft; return '<span class="pill ' + x[1] + '">' + (d.status === 'draft' || !d.status ? def || x[0] : x[0]) + '</span>'; }
    var rg = fyRange(fy), sv = D.survey;
    var rows = row('ข้อตกลงในการพัฒนางาน (PA)', 'แบบ PA1 · ปีงบประมาณ ' + fy, stp(dd && dd.agree, 'กำลังจัดทำ'), 'agreement') +
      row('แฟ้มผลงาน PA และการประเมิน', 'รอบ ' + fd(rg[0]) + ' – ' + fd(rg[1]), stp(dd && dd.pa, 'กำลังรวบรวมหลักฐาน'), 'pa') +
      row('แผนพัฒนาตนเอง (ID Plan)', 'ผูกกับข้อตกลงปีเดียวกัน', stp(dd && dd.idp, 'กำลังจัดทำ'), 'idplan') +
      (sv ? row('แบบประเมินความพึงพอใจ', esc(sv.label) + (sv.closeAt ? ' · ถึง ' + fd(sv.closeAt) : ''), '<span class="pill info">เปิดรับคำตอบ</span>', 'survey') : '');
    var codes = IND_BASE.map(function (x) { return evidenceOf(x.code, fy).length; }), ok = codes.filter(function (n) { return n >= 2; }).length, any = codes.filter(function (n) { return n > 0; }).length;
    var cov = '<div class="card"><div class="sec-h"><h3>' + ic('target', 18) + ' ความพร้อมของหลักฐาน</h3><a href="#pa" class="small">ดูแฟ้ม ' + ic('chev', 13) + '</a></div>' +
      '<div class="row" style="gap:18px;align-items:center;margin-top:12px;flex-wrap:nowrap"><div style="font-size:40px;font-weight:700;line-height:1" class="num">' + ok + '<span class="muted" style="font-size:18px"> / ' + IND_BASE.length + '</span></div><div class="small muted">ตัวชี้วัดที่มีหลักฐานตั้งแต่ 2 ชิ้นขึ้นไป · มีหลักฐานแล้ว ' + any + ' ตัวชี้วัด รวม ' + codes.reduce(function (t, n) { return t + n; }, 0) + ' ชิ้น</div></div>' +
      '<div class="prog" style="margin-top:12px"><i style="width:' + Math.round(ok / IND_BASE.length * 100) + '%"></i></div></div>';
    return '<section class="sec"><div class="grid2" style="align-items:start"><div class="card"><div class="sec-h"><h3>' + ic('file', 18) + ' การประเมิน ปีงบ ' + fy + '</h3></div><div style="margin-top:6px">' + rows + '</div></div>' + cov + '</div></section>';
  }
  function homeCoverage() {
    var fy = S.fy;
    var cov = [1, 2, 3].map(function (sd) {
      var rows = IND_BASE.filter(function (x) { return indSide(x.code) === sd; }).map(function (x) {
        var n = evidenceOf(x.code, fy).length;
        return '<div class="cov-row"><span class="c">' + x.code + '</span><div class="bar" role="img" aria-label="ตัวชี้วัด ' + x.code + ' หลักฐาน ' + n + ' ชิ้น"><i class="' + (n < 2 ? 'low' : '') + '" style="width:' + Math.min(100, n / 4 * 100) + '%"></i></div><span class="n">' + n + ' ชิ้น</span><span class="cov-name">' + esc(x.name) + '</span></div>';
      }).join('');
      return '<div class="card"><div class="eyebrow">ด้านที่ ' + sd + '</div><h3 style="margin:2px 0 12px">' + SIDES[sd] + '</h3><div class="cov">' + rows + '</div></div>';
    }).join('');
    return '<section class="sec"><div class="sec-h"><div><span class="eyebrow">PA ปีงบ ' + fy + ' · ' + IND_BASE.length + ' ตัวชี้วัด</span><h2>หลักฐานตามตัวชี้วัด</h2></div><span class="small muted">แถบสีส้ม = มีหลักฐานน้อยกว่า 2 ชิ้น</span></div><div class="grid3" style="align-items:start">' + cov + '</div></section>';
  }
  function homeSurveyCta() {
    var sv = D.survey; if (!sv) return '';
    return '<section class="sec"><div class="card raised sv-cta">' + qrSvg(siteUrl() + '#survey', 132, 'QR code แบบประเมินความพึงพอใจ') +
      '<div style="flex:1;display:flex;flex-direction:column;gap:6px;min-width:0"><span class="eyebrow">นักเรียน ผู้ปกครอง และเพื่อนครู</span><h2>ช่วยประเมินการจัดการเรียนรู้ของครู</h2><p class="muted">' + esc(sv.label) + ' · ใช้เวลาประมาณ 2 นาที ไม่ต้องระบุชื่อ ผลรวมใช้ประกอบการพัฒนาการสอนและแฟ้ม PA' + (sv.closeAt ? ' · เปิดรับถึง ' + fd(sv.closeAt) : '') + '</p><div><a class="btn primary" href="#survey">' + ic('clip', 16) + ' ทำแบบประเมิน</a></div></div></div></section>';
  }

  /* ---------- 7) ID Plan: แนวโน้มคะแนน PA ย้อนหลัง ---------- */
  function needTrend(force) {
    if (S.trendLoading || (S.trend && !force)) return;
    S.trendLoading = true;
    api('paTrend', {}, { loader: false }, function (err, res) { S.trendLoading = false; if (err) { S.trend = { list: [], past: [], err: err }; } else S.trend = res; var r = route(); if (r === 'admin-idplan' || r === 'admin') render(); });
  }
  function trendPts() {
    var t = S.trend || { list: [], past: [] }, pts = [], seen = {};
    t.list.forEach(function (x) { if (x.n) seen[x.fy] = 1; });
    t.past.forEach(function (x) { if (!seen[x[0]]) pts.push({ fy: x[0], v: x[1], tip: 'ปีงบ ' + x[0] + ' (บันทึกเอง)' }); });
    t.list.forEach(function (x) { if (x.n) pts.push({ fy: x.fy, v: x.pct, tip: 'ปีงบ ' + x.fy + ' · เฉลี่ยจากกรรมการ ' + x.n + '/' + x.of + ' คน' }); });
    pts.sort(function (a, b) { return a.fy - b.fy; });
    return pts.map(function (p) { return { l: 'ปี ' + String(p.fy).slice(2), v: p.v, tip: p.tip }; });
  }
  function paTrendCard() {
    needTrend();
    var pts = trendPts(), sg = scoring(), body;
    if (!S.trend) body = '<div class="sk" style="height:200px"></div>';
    else if (!pts.length) body = '<p class="small muted">ยังไม่มีผลประเมิน PA ที่กรรมการส่งครบ กด “คะแนนปีก่อน ๆ” เพื่อกรอกผลก่อนใช้ระบบนี้</p>';
    else body = '<div class="viz">' + lineChart({ pts: pts, color: 'var(--s1)', max: 100, ref: sg.passPct, refLabel: 'เกณฑ์ผ่าน ' + sg.passPct + '%', unit: '%', fmt: function (v) { return fix(v, 1); }, h: 230, aria: 'แนวโน้มคะแนน PA ร้อยละ ย้อนหลัง' }) +
      tableView(['ปีงบ', 'ร้อยละ'], pts.map(function (p) { return [p.l, fix(p.v, 2)]; })) + '</div>' +
      (pts.length > 1 ? '<p class="small" style="margin-top:6px">' + (pts[pts.length - 1].v >= pts[pts.length - 2].v ? 'เพิ่มขึ้น' : 'ลดลง') + ' ' + fix(Math.abs(pts[pts.length - 1].v - pts[pts.length - 2].v), 2) + ' จุดจากปีก่อน</p>' : '');
    return '<div class="card chart-card" style="margin-top:16px"><div class="row" style="justify-content:space-between;gap:8px"><div><h3>แนวโน้มคะแนน PA ย้อนหลัง</h3><div class="sub">ร้อยละของคะแนนรวม (เฉลี่ยจากกรรมการที่ส่งผลแล้ว) ใช้ตั้งเป้าหมายใน ID Plan ปีถัดไป</div></div><button class="btn sm" data-act="tr-past">' + ic('edit', 14) + ' คะแนนปีก่อน ๆ</button></div>' + body + '</div>';
  }
  function trendPastForm() {
    var past = (S.trend && S.trend.past) || [], rows = past.concat([['', '']]).slice(0, 10);
    while (rows.length < 4) rows.push(['', '']);
    openModal('คะแนน PA ก่อนใช้ระบบนี้', '<p class="small muted">กรอกร้อยละของคะแนนรวมจากผลการประเมินปีก่อน ๆ (เว้นว่างแถวที่ไม่ใช้) ปีที่กรรมการส่งผลในระบบแล้วจะใช้ค่าจากระบบแทน</p><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">' +
      rows.map(function (r, i) { return '<div class="grid2"><input class="inp num tr-y" type="number" min="2500" max="2700" placeholder="ปีงบ เช่น 2567" value="' + esc(r[0]) + '" aria-label="ปีงบ แถว ' + (i + 1) + '"><input class="inp num tr-v" type="number" min="0" max="100" step="0.01" placeholder="ร้อยละ" value="' + esc(r[1]) + '" aria-label="ร้อยละ แถว ' + (i + 1) + '"></div>'; }).join('') + '</div><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="tr-save">' + ic('check', 16) + ' บันทึก</button>');
  }

  /* ---------- 8) แดชบอร์ด: หลักฐานต่อตัวชี้วัด · ไทม์ไลน์รอบการประเมิน ---------- */
  function dashExtra() {
    var fy = S.fy, vals = IND_BASE.map(function (x) { return evidenceOf(x.code, fy).length; });
    var ev = '<div class="card chart-card span2"><div class="row" style="justify-content:space-between"><h3>หลักฐานต่อตัวชี้วัด ปีงบ ' + fy + '</h3><a class="small" href="#admin-checklist">เช็กลิสต์ก่อนส่ง ' + ic('chev', 13) + '</a></div><div class="sub">เส้นแดง = ควรมีอย่างน้อย 2 ชิ้นต่อตัวชี้วัด · ตัวชี้วัดที่ยังไม่ถึง ' + vals.filter(function (v) { return v < 2; }).length + ' ข้อ</div><div class="viz">' +
      vChart({ cats: IND_BASE.map(function (x) { return x.code; }), catTip: IND_BASE.map(function (x) { return x.code + ' ' + x.name; }), series: [{ name: 'หลักฐาน', vals: vals, color: 'var(--s1)' }], int: true, ref: 2, unit: 'ชิ้น', h: 230, aria: 'จำนวนหลักฐานต่อตัวชี้วัด' }) +
      tableView(['ตัวชี้วัด', 'หลักฐาน (ชิ้น)'], IND_BASE.map(function (x, i) { return [x.code + ' ' + x.name, vals[i]]; })) + '</div></div>';
    return ev + timelineCard();
  }
  function timelineCard() {
    var fy = S.fy, rg = fyRange(fy), t0 = Date.parse(rg[0]), t1 = Date.parse(rg[1]) + 864e5, span = t1 - t0, today = Date.parse(todayIso());
    function pc(iso) { return Math.max(0, Math.min(100, (Date.parse(iso) - t0) / span * 100)); }
    function track(lbl, a, b, mark, tip) {
      var l = pc(a), w = Math.max(1.2, pc(b) - l), done = Date.parse(b) < today;
      return '<div class="tl-row"><span class="small">' + lbl + '</span><div class="tl-track" data-tip="' + esc(tip || (lbl + '\n' + fd(a) + ' – ' + fd(b))) + '"><i class="' + (done ? 'done' : '') + '" style="left:' + l + '%;width:' + w + '%"></i>' + (mark ? '<b style="left:' + pc(mark) + '%" title="ครบกำหนด"></b>' : '') + '</div></div>';
    }
    var rows = track('ปีงบประมาณ / รอบ PA', rg[0], rg[1]);
    rows += track('เลื่อนเงินเดือน รอบ 1', rg[0], (fy - 543) + '-03-31') + track('เลื่อนเงินเดือน รอบ 2', (fy - 543) + '-04-01', rg[1]);
    var L = S.comList[fy], dues = L ? L.list.map(function (c) { return c.due; }).filter(String).sort() : [];
    if (dues.length) rows += track('กรรมการประเมิน PA', isoPlus(dues[0], -30) < rg[0] ? rg[0] : isoPlus(dues[0], -30), dues[dues.length - 1], dues[0], 'กรรมการส่งผลภายใน ' + fd(dues[0]));
    ((D.admin && D.admin.evalSum && D.admin.evalSum.survey) || []).filter(function (r) { return +r.fy === fy; }).slice(0, 2).forEach(function (r) {
      var a = String(r.createdAt || rg[0]).slice(0, 10), b = r.closeAt || rg[1];
      rows += track('แบบประเมิน · ' + (r.label.length > 14 ? r.label.slice(0, 13) + '…' : r.label), a < rg[0] ? rg[0] : a, b > rg[1] ? rg[1] : b);
    });
    var evs = (S.cal ? S.cal.list : (D.events || [])).filter(function (e) { return e.type === 'deadline' && inFy(e.date, fy); }).slice(0, 3);
    evs.forEach(function (e) { rows += track('กำหนดส่ง · ' + (e.title.length > 14 ? e.title.slice(0, 13) + '…' : e.title), isoPlus(e.date, -7) < rg[0] ? rg[0] : isoPlus(e.date, -7), e.date, e.date); });
    var axis = '<div class="tl-axis"><div></div><div>' + [0, 2, 4, 6, 8, 10].map(function (m) { return '<span>' + TH_M[(9 + m) % 12] + '</span>'; }).join('') + '</div></div>';
    var nowL = today >= t0 && today < t1 ? '<p class="small muted" style="margin-top:6px">วันนี้อยู่ที่ร้อยละ ' + Math.round(pc(todayIso())) + ' ของปีงบ · แถบสีเทา = ผ่านไปแล้ว · เส้นแดง = วันครบกำหนด</p>' : '';
    return '<div class="card span2"><div class="row" style="justify-content:space-between"><h3>ไทม์ไลน์รอบการประเมิน ปีงบ ' + fy + '</h3><a class="small" href="#admin-calendar">ปฏิทิน ' + ic('chev', 13) + '</a></div><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px">' + rows + axis + '</div>' + nowL + '</div>';
  }

  /* ---------- 9) ประวัติการแจ้งเตือน (หน้าการเชื่อมต่อ) ---------- */
  function needNotifs(force) {
    if (S.nfLoading || (S.notifs && !force)) return;
    S.nfLoading = true;
    api('notifList', {}, { loader: false }, function (err, res) { S.nfLoading = false; S.notifs = err ? { list: [], err: err } : res; if (route() === 'admin-ops') render(); });
  }
  function notifCard() {
    needNotifs();
    var n = S.notifs, body;
    if (!n) body = '<div class="sk" style="height:120px"></div>';
    else if (!n.list.length) body = '<p class="small muted">' + (n.err ? esc(n.err) : 'ยังไม่มีการส่งแจ้งเตือน') + '</p>';
    else body = '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>เวลา</th><th>เรื่อง</th><th>ข้อความ</th><th>สถานะ</th></tr></thead><tbody>' + pageOf(n.list, 'a-notif', perA()).map(function (x) {
      return '<tr><td class="num" style="white-space:nowrap">' + fdt(x.at) + '</td><td style="white-space:nowrap">' + esc(NOTIF_T[x.kind] || x.kind) + '</td><td class="small muted pre">' + esc(x.text.length > 160 ? x.text.slice(0, 159) + '…' : x.text) + '</td><td>' + (x.ok ? '<span class="pill good">ส่งแล้ว</span>' : '<span class="pill bad">ส่งไม่สำเร็จ</span><div class="small muted">' + esc(x.error) + '</div>') + '</td></tr>';
    }).join('') + '</tbody></table></div>' + pagerNav('a-notif');
    return '<div class="card" style="margin-top:16px"><div class="row" style="justify-content:space-between;margin-bottom:8px"><h3>ประวัติการแจ้งเตือน LINE</h3><button class="btn sm" data-act="nf-reload">' + ic('refresh', 14) + ' โหลดใหม่</button></div>' + body + '</div>';
  }

  /* ---------- 10) ตั้งค่าขนาดไฟล์รูปภาพและ GIF ---------- */
  function upCfgCard() {
    var groups = Object.keys(UPG_DEF).map(function (g) {
      var d = UPG_DEF[g], c = upc(g), id = 'upc-' + g;
      function num(k, lbl, mn, mx, stp, unit) { return '<div class="field"><label for="' + id + '-' + k + '">' + lbl + '</label><div class="row" style="gap:6px;flex-wrap:nowrap"><input id="' + id + '-' + k + '" class="inp num" type="number" min="' + mn + '" max="' + mx + '" step="' + stp + '" value="' + c[k] + '"><span class="small muted">' + unit + '</span></div></div>'; }
      return '<div class="up-g"><div><b>' + esc(d.t) + '</b><div class="small muted">' + esc(d.u) + '</div></div>' +
        '<div class="grid3">' + num('mb', 'ขนาดไฟล์สูงสุด', 0.2, 30, 0.5, 'MB') + num('px', 'ย่อด้านยาวสุดเหลือ', 200, 8000, 100, 'px') + num('q', 'คุณภาพ JPEG', 40, 100, 1, '%') + '</div>' +
        chk(id + '-gif', c.gif, 'อนุญาตไฟล์ GIF เคลื่อนไหว (ไม่ถูกย่อ ต้องไม่เกินขนาดสูงสุด)') + chk(id + '-orig', c.orig, 'ไม่ย่อภาพ ใช้ไฟล์ต้นฉบับ ถ้าไม่เกินขนาดสูงสุด') +
        (c.mb !== d.mb || c.px !== d.px || c.q !== d.q || c.gif !== d.gif || c.orig !== d.orig ? '<span class="small muted">ค่าเริ่มต้น: ' + d.mb + ' MB · ' + d.px + ' px · ' + d.q + '%' + (d.gif ? ' · GIF' : '') + '</span>' : '') + '</div>';
    }).join('');
    return '<div class="card" id="up-cfg" style="display:flex;flex-direction:column;gap:12px;margin-top:16px"><div class="sec-h"><div><h3>' + ic('image', 18) + ' ขนาดไฟล์รูปภาพและ GIF</h3><span class="small muted">กำหนดเองแยกตามประเภทภาพ ระบบย่อภาพในเครื่องก่อนส่ง ทำให้อัปโหลดเร็วและหน้าเว็บโหลดไว</span></div></div>' +
      '<div class="up-grid">' + groups + '</div>' +
      '<div class="note small">' + ic('shield', 14) + ' สูงสุดได้ไฟล์ละ 30 MB · GIF ส่งไฟล์เดิมเพื่อให้ยังเคลื่อนไหว จึงควรบีบอัด GIF ก่อน (เช่น ezgif.com) · ภาพใหญ่มากทำให้หน้าเว็บโหลดช้าบนมือถือ · ค่าใหม่ใช้กับไฟล์ที่อัปโหลดหลังบันทึกเท่านั้น</div>' +
      '<div class="row" style="gap:8px"><button class="btn primary" data-act="upc-save">' + ic('check', 16) + ' บันทึกขนาดไฟล์</button><button class="btn" data-act="upc-reset">คืนค่าเริ่มต้น</button></div></div>';
  }
  function upCfgRead() {
    var o = {}, bad = '';
    Object.keys(UPG_DEF).forEach(function (g) {
      var v = function (k) { var e = $('upc-' + g + '-' + k); return e ? e.value : ''; };
      o[g] = { mb: +v('mb'), px: +v('px'), q: +v('q'), gif: $('upc-' + g + '-gif').checked, orig: $('upc-' + g + '-orig').checked };
      if (!(o[g].mb >= 0.2 && o[g].mb <= 30)) bad = bad || UPG_DEF[g].t + ': ขนาดไฟล์ต้องอยู่ระหว่าง 0.2–30 MB';
      if (!(o[g].px >= 200 && o[g].px <= 8000)) bad = bad || UPG_DEF[g].t + ': ด้านยาวต้องอยู่ระหว่าง 200–8000 px';
      if (!(o[g].q >= 40 && o[g].q <= 100)) bad = bad || UPG_DEF[g].t + ': คุณภาพต้องอยู่ระหว่าง 40–100%';
    });
    return bad ? { err: bad } : { cfg: o };
  }

  /* ---------- 11) จุดโฟกัสและย่อ/ขยายภาพที่แสดง ---------- */
  function fpos(p, defFit) {
    p = p || {};
    return { x: p.x != null && isFinite(+p.x) ? +p.x : 50, y: p.y != null && isFinite(+p.y) ? +p.y : 50, z: +p.z >= 50 ? +p.z : 100, fit: p.fit === 'contain' || p.fit === 'cover' ? p.fit : (defFit || 'cover') };
  }
  function hasPos(p) { return !!(p && typeof p === 'object' && (p.x != null || p.fit)); }
  function frStyle(p) { return 'object-fit:' + p.fit + ';object-position:' + p.x + '% ' + p.y + '%;--fz:' + (p.z / 100) + ';--fo:' + p.x + '% ' + p.y + '%'; }
  /** <img> ที่ใช้จุดโฟกัส/ย่อขยายที่ครูตั้งไว้ (ไม่ได้ตั้ง = ใช้ค่าตาม CSS เดิม) · blur = พื้นหลังเบลอเมื่อแสดงทั้งภาพ */
  function frImg(src, pos, alt, blur, defFit) {
    var lz = blur ? '' : ' loading="lazy"';
    if (!hasPos(pos)) return '<img class="fr" src="' + esc(src) + '" alt="' + esc(alt || '') + '"' + lz + '>';
    var p = fpos(pos, defFit), main = '<img class="fr" src="' + esc(src) + '" alt="' + esc(alt || '') + '" style="' + frStyle(p) + '"' + lz + '>';
    return blur && p.fit === 'contain' ? '<img class="fr-blur" src="' + esc(src) + '" alt="" aria-hidden="true">' + main : main;
  }
  var FR_T = { cover: 'ภาพปกหลัก', slide: 'สไลด์ภาพปก', avatar: 'รูปครู', logo: 'โลโก้โรงเรียน', photo: 'ภาพกิจกรรม', indphoto: 'ภาพประกอบตัวชี้วัด PA', works: 'ภาพผลงาน', videos: 'ภาพปกวิดีโอ', awards: 'ภาพเกียรติบัตร', systems: 'ภาพหน้าจอระบบ' };
  /** กรอบตัวอย่างตามขนาดที่แสดงจริงของภาพแต่ละประเภท */
  function frBoxes(k) {
    return {
      avatar: [{ l: 'บนหน้าปก', w: 156, h: 188, c: 'r10' }, { l: 'ขนาดเล็ก', w: 112, h: 136, c: 'r10' }],
      logo: [{ l: 'ตราโรงเรียน', w: 120, h: 120, c: 'round' }, { l: 'ขนาดเล็ก', w: 46, h: 46, c: 'round' }],
      photo: [{ l: 'ในอัลบั้ม', w: 140, h: 140, c: 'r10' }, { l: 'การ์ดอัลบั้ม', w: 208, h: 130, c: 'r10' }, { l: 'สไลด์อัลบั้ม', w: 300, h: 114, c: 'r10' }],
      indphoto: [{ l: 'ภาพประกอบ PA', w: 200, h: 150, c: 'r10' }],
      works: [{ l: 'การ์ดผลงาน', w: 224, h: 140, c: 'r10' }],
      videos: [{ l: 'ภาพปกวิดีโอ', w: 240, h: 135, c: 'r10' }],
      awards: [{ l: 'ภาพเกียรติบัตร', w: 200, h: 150, c: 'r10' }],
      systems: [{ l: 'ภาพหน้าจอระบบ', w: 240, h: 135, c: 'r10' }],
      books: [{ l: 'ปกเล่ม', w: 150, h: 212, c: 'r10' }, { l: 'ขนาดเล็ก', w: 64, h: 90, c: 'r10' }]
    }[k] || [{ l: 'จอคอมพิวเตอร์', w: 340, h: 110 }, { l: 'มือถือ', w: 120, h: 192 }];
  }
  function frBlur(k) { return k === 'cover' || k === 'slide'; }
  function frSrc(k, id, code) {
    var s = D.settings;
    if (k === 'slide') { var x = findBy(s.coverSlides || [], 'id', id); return x ? { src: x.url, pos: x.pos } : null; }
    if (k === 'photo') { var ph2 = findBy(D.content.photos, 'id', id); return ph2 ? { src: ph2.url, pos: ph2.pos } : null; }
    if (k === 'indphoto') { var dd = docsOf(S.fy), it = dd && findBy(dd.pa.ind, 'code', code), pp = it && findBy(it.photos, 'id', id); return pp ? { src: pp.url, pos: pp.pos } : null; }
    if (k === 'cover' || k === 'avatar' || k === 'logo') return s[k] ? { src: s[k], pos: s[k + 'Pos'] } : null;
    return null;
  }
  /** ส่วนตัวอย่าง + ปุ่มปรับ (ใช้ทั้งหน้าต่างปรับภาพ ตอนตรวจก่อนอัปโหลด และในฟอร์ม) */
  function frControls(src, P, k, compact) {
    var boxes = frBoxes(k), blur = frBlur(k);
    return '<div class="fr-ctl"><div class="small muted">' + (compact ? 'ลากในกรอบเพื่อเลือกส่วนที่จะแสดง · หมุนล้อเมาส์เพื่อย่อ–ขยาย' : 'ตัวอย่างตามขนาดที่แสดงจริง (ลากในกรอบเพื่อเลื่อนภาพ หมุนล้อเมาส์เพื่อย่อ–ขยาย)') + '</div><div class="fr-pvs">' +
      boxes.map(function (b, i) { return '<div class="fr-pv"><div class="fr-box ' + (b.c || '') + (blur ? ' dark' : '') + '" data-frbox="' + i + '" style="width:' + b.w + 'px;aspect-ratio:' + b.w + '/' + b.h + '">' + (blur ? '<img class="fr-blur fr-bl" src="' + esc(src) + '" alt="" aria-hidden="true"' + (P.fit === 'contain' ? '' : ' style="display:none"') + '>' : '') + '<img class="fr fr-live" src="' + esc(src) + '" alt="" style="' + frStyle(P) + '"></div><span class="small muted">' + b.l + '</span></div>'; }).join('') + '</div>' +
      '<div class="field"><label>การแสดงภาพ</label><div class="seg" role="group" aria-label="การแสดงภาพ"><button type="button" data-act="fr-fit" data-k="cover" class="' + (P.fit === 'cover' ? 'on' : '') + '">เต็มกรอบ (ตัดขอบ)</button><button type="button" data-act="fr-fit" data-k="contain" class="' + (P.fit === 'contain' ? 'on' : '') + '">เห็นทั้งภาพ</button></div></div>' +
      '<div class="field"><label for="fr-z">ย่อ–ขยาย <b id="fr-zv">' + P.z + '%</b></label><input id="fr-z" type="range" min="50" max="300" step="5" value="' + P.z + '" data-fr="z"></div>' +
      (compact ? '' : '<div class="grid2"><div class="field"><label for="fr-x">แนวนอน <span id="fr-xv">' + Math.round(P.x) + '%</span></label><input id="fr-x" type="range" min="0" max="100" step="1" value="' + P.x + '" data-fr="x"></div>' +
        '<div class="field"><label for="fr-y">แนวตั้ง <span id="fr-yv">' + Math.round(P.y) + '%</span></label><input id="fr-y" type="range" min="0" max="100" step="1" value="' + P.y + '" data-fr="y"></div></div>') +
      '<div class="row" style="gap:6px"><button type="button" class="btn sm" data-act="fr-center">' + ic('target', 14) + ' จัดกึ่งกลาง 100%</button><button type="button" class="btn sm" data-act="fr-zoom" data-k="-10" aria-label="ย่อ">−</button><button type="button" class="btn sm" data-act="fr-zoom" data-k="10" aria-label="ขยาย">+</button></div></div>';
  }
  function frSrcPane(src) {
    var P = S.fr.p;
    return '<div><div class="small muted" style="margin-bottom:6px">ลากหรือคลิกบนภาพเพื่อเลือกจุดที่ต้องการให้เห็น (จุดโฟกัส)</div>' +
      '<div class="fr-src" id="fr-src"><img src="' + esc(src) + '" alt="ภาพต้นฉบับ" draggable="false"><span class="fr-dot" id="fr-dot" style="left:' + P.x + '%;top:' + P.y + '%"></span></div></div>';
  }
  function frEdit(k, id, code) {
    var o = frSrc(k, id, code); if (!o) { toast('ยังไม่มีภาพ'); return; }
    var def = k === 'logo' ? 'contain' : 'cover';
    S.fr = { k: k, id: id || '', code: code || '', src: o.src, p: fpos(o.pos, def), def: def };
    openModal('จุดโฟกัสและย่อ–ขยาย · ' + FR_T[k], '<div class="fr-ed">' + frSrcPane(o.src) + frControls(o.src, S.fr.p, k) + '</div>',
      '<button class="btn" data-act="fr-reset">คืนค่าเริ่มต้น</button><span style="flex:1"></span><button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="fr-save">' + ic('check', 16) + ' บันทึก</button>', true);
  }
  function frApply() {
    if (!S.fr) return;
    var P = S.fr.p, st2 = frStyle(P), l = document.querySelectorAll('.fr-live'), i;
    for (i = 0; i < l.length; i++) l[i].setAttribute('style', st2);
    var bl = document.querySelectorAll('.fr-bl'); for (i = 0; i < bl.length; i++) bl[i].style.display = P.fit === 'contain' ? '' : 'none';
    var d = $('fr-dot'); if (d) { d.style.left = P.x + '%'; d.style.top = P.y + '%'; }
    function set(id, v) { var e = $(id); if (e) e.value = v; }
    set('fr-z', P.z); set('fr-x', P.x); set('fr-y', P.y);
    var zv = $('fr-zv'); if (zv) zv.textContent = P.z + '%';
    var xv = $('fr-xv'); if (xv) xv.textContent = Math.round(P.x) + '%';
    var yv = $('fr-yv'); if (yv) yv.textContent = Math.round(P.y) + '%';
    if (S.fr.k === 'stage' && S.stage) { var th = document.querySelector('.stg-th.on img'); if (th) th.setAttribute('style', st2); }
    if (S.fr.k === 'form' && S.form) S.form.posTouched = true;
  }
  function frClamp(v, lo, hi) { return Math.max(lo, Math.min(hi, Math.round(v * 10) / 10)); }
  function frSave(reset) {
    var f = S.fr; if (!f) return;
    api('saveFrame', { k: f.k, id: f.id, code: f.code, fy: S.fy, pos: f.p, reset: !!reset }, { loader: 'กำลังบันทึกตำแหน่งภาพ' }, function (err, res) {
      if (err) { toast(err); return; }
      D.settings = res.settings;
      if (S.draft) ['coverPos', 'avatarPos', 'logoPos', 'coverSlides'].forEach(function (k2) { S.draft.s[k2] = res.settings[k2]; });
      if (res.photos && f.k === 'photo') D.content.photos = res.photos;
      if (res.photos && f.k === 'indphoto') { var dd = docsOf(S.fy), it = dd && findBy(dd.pa.ind, 'code', res.code); if (it) it.photos = res.photos; }
      cachePublic(); closeModal(); S.fr = null; render(); toast(reset ? 'คืนค่าตำแหน่งภาพแล้ว' : 'บันทึกจุดโฟกัสและขนาดภาพแล้ว');
    });
  }

  /* ---------- ตรวจภาพก่อนอัปโหลด (ดูตัวอย่าง + เลือกจุดโฟกัสรายภาพ) ---------- */
  function objUrl(f) { try { return URL.createObjectURL(f); } catch (e) { return ''; } }
  /** cfg = { k: ชนิดกรอบตัวอย่าง, title, max, go: function (items[{file,pos}]) } */
  function stageImages(files, cfg) {
    var list = Array.prototype.slice.call(files || []);
    if (!list.length) return;
    if (cfg.max && list.length > cfg.max) { toast('เลือกได้ครั้งละไม่เกิน ' + cfg.max + ' ภาพ ระบบจะใช้ ' + cfg.max + ' ภาพแรก'); list = list.slice(0, cfg.max); }
    var def = cfg.k === 'logo' ? 'contain' : 'cover';
    S.stage = { cfg: cfg, i: 0, def: def, items: list.map(function (f) { return { file: f, url: objUrl(f), p: fpos(null, def) }; }) };
    stageOpen();
  }
  function stageOpen() {
    var g = S.stage, it = g.items[g.i], k = g.cfg.k;
    if (!it) { stageClose(); return; }
    S.fr = { k: 'stage', p: it.p };
    var strip = g.items.length > 1 ? '<div class="stg-strip" role="listbox" aria-label="ภาพที่เลือก">' + g.items.map(function (x, i) {
      return '<div class="stg-th' + (i === g.i ? ' on' : '') + '"><button type="button" data-act="stg-pick" data-i="' + i + '" aria-label="ภาพที่ ' + (i + 1) + ' ' + esc(x.file.name) + '"><img src="' + esc(x.url) + '" alt="" style="' + frStyle(x.p) + '"></button><button type="button" class="iph-x" data-act="stg-del" data-i="' + i + '" aria-label="ไม่อัปโหลดภาพที่ ' + (i + 1) + '">' + ic('x', 12) + '</button></div>';
    }).join('') + '</div>' : '';
    var info = '<div class="small muted">' + esc(it.file.name) + ' · ' + (it.file.size > 1048576 ? fix(it.file.size / 1048576, 1) + ' MB' : Math.max(1, Math.round(it.file.size / 1024)) + ' KB') + (g.items.length > 1 ? ' · ภาพที่ ' + (g.i + 1) + ' จาก ' + g.items.length : '') + '</div>';
    openModal((g.cfg.title || 'ตรวจภาพก่อนอัปโหลด') + (g.items.length > 1 ? ' (' + g.items.length + ' ภาพ)' : ''), strip + info + '<div class="fr-ed">' + frSrcPane(it.url) + frControls(it.url, it.p, k) + '</div>',
      (g.items.length > 1 ? '<button class="btn" data-act="stg-all">ใช้ค่านี้กับทุกภาพ</button>' : '') + '<span style="flex:1"></span><button class="btn" data-act="stg-cancel">ยกเลิก</button><button class="btn primary" data-act="stg-go">' + ic('upload', 16) + ' อัปโหลด' + (g.items.length > 1 ? ' ' + g.items.length + ' ภาพ' : '') + '</button>', true);
  }
  function stageClose() {
    if (S.stage) S.stage.items.forEach(function (x) { try { URL.revokeObjectURL(x.url); } catch (e) { } });
    S.stage = null; S.fr = null;
  }
  function stageGo() {
    var g = S.stage; if (!g) return;
    var items = g.items.map(function (x) { return { file: x.file, pos: { x: x.p.x, y: x.p.y, z: x.p.z, fit: x.p.fit } }; }), go = g.cfg.go;
    closeModal(); stageClose(); go(items);
  }

  /* ---------- ฟอร์มผลงาน/วิดีโอ/รางวัล/ระบบ: ตัวอย่างภาพในฟอร์ม + จุดโฟกัส ---------- */
  var FORM_IMG = { 'works.file': 'works', 'videos.thumb': 'videos', 'awards.img': 'awards', 'systems.img': 'systems', 'books.cover': 'books' };
  function formImgEditor(key, cur) {
    var F = S.form; if (!F || !FORM_IMG[key]) return '';
    var field = key.split('.')[1], f = F.files[field], it = F.id ? findBy(D.content[F.kind], 'id', F.id) || {} : {}, src = '';
    if (f && /^image\//.test(f.type)) { F.urls = F.urls || {}; if (!F.urls[field] || F.urls[field].f !== f) F.urls[field] = { f: f, u: objUrl(f) }; src = F.urls[field].u; }
    else if (!f && cur && F.clear.indexOf(field) < 0 && (F.kind !== 'works' || /^image\//.test(it.fileMime || ''))) src = cur;
    if (!src) { F.posOn = false; return ''; }
    if (!F.pos || F.posFor !== src) { F.pos = fpos(f ? null : it.imgPos); F.posFor = src; F.posTouched = false; }
    F.posOn = true; S.fr = { k: 'form', p: F.pos };
    return '<div class="fr-inline"><div class="row" style="gap:6px;justify-content:space-between"><b class="small">' + ic('target', 14) + ' ' + (f ? 'ตัวอย่างก่อนอัปโหลด · ' : '') + 'จุดโฟกัสและย่อ–ขยาย</b>' + (f ? '<span class="pill info">ภาพใหม่ยังไม่อัปโหลด</span>' : '') + '</div>' + frControls(src, F.pos, FORM_IMG[key], true) + '</div>';
  }

  var frDrag = null;
  document.addEventListener('pointerdown', function (e) {
    if (!S.fr || !e.target.closest) return;
    var src = e.target.closest('#fr-src'), box = e.target.closest('[data-frbox]');
    if (!src && !box) return;
    e.preventDefault();
    var r = (src || box).getBoundingClientRect();
    frDrag = { src: !!src, r: r, x0: e.clientX, y0: e.clientY, px: S.fr.p.x, py: S.fr.p.y };
    if (src) { var im = src.querySelector('img').getBoundingClientRect(); frDrag.r = im; S.fr.p.x = frClamp((e.clientX - im.left) / im.width * 100, 0, 100); S.fr.p.y = frClamp((e.clientY - im.top) / im.height * 100, 0, 100); frApply(); }
  });
  document.addEventListener('pointermove', function (e) {
    if (!frDrag || !S.fr) return;
    var r = frDrag.r, P = S.fr.p;
    if (frDrag.src) { P.x = frClamp((e.clientX - r.left) / r.width * 100, 0, 100); P.y = frClamp((e.clientY - r.top) / r.height * 100, 0, 100); }
    else { P.x = frClamp(frDrag.px - (e.clientX - frDrag.x0) / r.width * 100 / (P.z / 100), 0, 100); P.y = frClamp(frDrag.py - (e.clientY - frDrag.y0) / r.height * 100 / (P.z / 100), 0, 100); }
    frApply();
  });
  document.addEventListener('pointerup', function () { frDrag = null; });
  document.addEventListener('wheel', function (e) {
    if (!S.fr || !e.target.closest || !e.target.closest('[data-frbox],#fr-src')) return;
    e.preventDefault(); S.fr.p.z = Math.max(50, Math.min(300, S.fr.p.z + (e.deltaY < 0 ? 5 : -5))); frApply();
  }, { passive: false });
  document.addEventListener('input', function (e) {
    var k = e.target.getAttribute && e.target.getAttribute('data-fr'); if (!k || !S.fr) return;
    S.fr.p[k] = +e.target.value; frApply();
  });

  /* ---------- คลิก / พิมพ์ ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act'), k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), i = +el.getAttribute('data-i');
    switch (act) {
      case 'rq-new': rqNewModal(k); break;
      case 'rq-send': rqSend(k, el); break;
      case 'rq-refresh': comRefresh(); break;
      case 'rq-filter': S.rqF = k; S.pages['a-req'] = 1; render(); break;
      case 'rq-reload': needReqs(true); break;
      case 'rq-reply': rqReply(id, el); break;
      case 'rq-ai': rqAi(id, el); break;
      case 'rq-close': adminCall('reqClose', { id: id }, 'ปิดคำขอแล้ว', function (res) { setReqs(res.requests); render(); }); break;
      case 'rq-reopen': adminCall('reqClose', { id: id, reopen: true }, 'เปิดคำขออีกครั้งแล้ว', function (res) { setReqs(res.requests); render(); }); break;
      case 'rq-del': confirmBox('ลบคำขอนี้และไฟล์ที่อัปโหลดตอบไว้? กรรมการจะไม่เห็นคำขอนี้อีก', 'ลบคำขอ', function () { adminCall('reqDelete', { id: id }, 'ลบคำขอแล้ว', function (res) { setReqs(res.requests); render(); }); }, true); break;
      case 'xc-import':
        var rows = calcParse(($('xc-paste') || {}).value);
        if (!rows.length) { toast('ไม่พบคะแนนที่อ่านได้ วางอย่างน้อย 2 คอลัมน์ (ก่อน หลัง)'); break; }
        var base = k === 'add' ? S.calc.data.rows : [];
        rows.forEach(function (r) { base.push([r[0] || String(base.length + 1), Math.min(r[1], S.calc.data.max), Math.min(r[2], S.calc.data.max)]); });
        S.calc.data.rows = base.slice(0, 400); S.calc.dirty = true; S.pages['a-calc'] = 1; render(); toast('นำเข้า ' + rows.length + ' แถวแล้ว อย่าลืมกดบันทึกคะแนน');
        break;
      case 'xc-add': S.calc.data.rows.push([String(S.calc.data.rows.length + 1), '', '']); S.calc.dirty = true; S.pages['a-calc'] = Math.ceil(S.calc.data.rows.length / 15); render(); break;
      case 'xc-del': S.calc.data.rows.splice(i, 1); S.calc.dirty = true; render(); break;
      case 'xc-clear': confirmBox('ล้างคะแนนทั้งหมดในตาราง? (ยังไม่ลบจากระบบจนกว่าจะกดบันทึก)', 'ล้างตาราง', function () { S.calc.data.rows = []; S.calc.dirty = true; render(); }, true); break;
      case 'xc-save': calcSave(); break;
      case 'xc-copy': copyText(calcText(), 'คัดลอกข้อความแล้ว'); break;
      case 'xc-apply': calcApply(calcText()); break;
      case 'xc-ai': xa().task = 'result'; location.hash = 'admin-ai'; break;
      case 'ck-filter': S.ckF = k; render(); break;
      case 'src-new': S.srcF = { item: { id: '', name: '', sysId: '', ssId: '', sheet: '', mode: 'count', col: '', groupCol: '', dateCol: '', fyOnly: false, unit: '', ind: [] }, probe: null }; srcForm(); break;
      case 'src-edit': var se = findBy(S.src.list, 'id', id); if (se) { S.srcF = { item: clone(se), probe: null }; srcForm(); } break;
      case 'src-probe': srcProbe(); break;
      case 'src-save':
        var si = srcRead();
        if (!si.name) { formErr('ใส่ชื่อชุดข้อมูล'); break; }
        if (!si.ssId) { formErr('ใส่ลิงก์ Google Sheets'); break; }
        if ((si.mode === 'sum' || si.mode === 'avg' || si.mode === 'bands') && !si.col) { formErr('เลือกคอลัมน์ตัวเลขสำหรับการสรุปแบบนี้'); break; }
        if ((si.mode === 'month' || si.fyOnly) && !si.dateCol) { formErr('เลือกคอลัมน์วันที่'); break; }
        api('srcSave', { fy: S.fy, item: si }, { loader: 'กำลังดึงข้อมูลจากชีตปลายทาง', timeout: 120000 }, function (err, res) { if (err) { formErr(err); return; } S.src = { list: res.list }; closeModal(); render(); toast('เชื่อมข้อมูลแล้ว'); });
        break;
      case 'src-run': api('srcRun', { id: id, fy: S.fy }, { loader: 'กำลังดึงข้อมูล', timeout: 120000 }, function (err, res) { if (err) { toast(err); return; } S.src = { list: res.list }; render(); toast('ดึงข้อมูลล่าสุดแล้ว'); }); break;
      case 'src-del': confirmBox('ลบการเชื่อมข้อมูลนี้? (ไม่กระทบชีตต้นทาง และหลักฐานที่เพิ่มไว้แล้ว)', 'ลบ', function () { adminCall('srcDelete', { id: id }, 'ลบแล้ว', function (res) { S.src = { list: res.list }; render(); }); }, true); break;
      case 'src-ev': var sv2 = findBy(S.src.list, 'id', id); if (sv2) srcEvidence(sv2); break;
      case 'xa-task': xaRead(); xa().task = k; xa().out = ''; xa().meta = ''; render(); break;
      case 'xa-opt': xaRead(); xa()[k] = el.getAttribute('data-v'); render(); break;
      case 'xa-gen': xaGen(el); break;
      case 'xa-copy': copyText(xaRead().out || '', 'คัดลอกแล้ว'); break;
      case 'xa-apply': xaApply(); break;
      case 'xa-hist': var h = xa().hist[i]; if (h) { xa().task = h.task; xa().out = h.text; xa().meta = ''; render(); } break;
      case 'tr-past': trendPastForm(); break;
      case 'tr-save':
        var ys = document.querySelectorAll('.tr-y'), vs = document.querySelectorAll('.tr-v'), past = [];
        for (var j = 0; j < ys.length; j++) if (ys[j].value && vs[j].value !== '') past.push([+ys[j].value, +vs[j].value]);
        if (past.some(function (p) { return p[0] < 2500 || p[0] > 2700 || p[1] < 0 || p[1] > 100; })) { formErr('ปีงบต้องเป็น พ.ศ. และร้อยละอยู่ระหว่าง 0–100'); break; }
        adminCall('paPastSave', { past: past }, 'บันทึกคะแนนย้อนหลังแล้ว', function (res) { S.trend = res; closeModal(); render(); });
        break;
      case 'nf-reload': needNotifs(true); break;
      case 'fr-edit': frEdit(k, id, el.getAttribute('data-code')); break;
      case 'stg-pick': if (S.stage) { S.stage.i = i; stageOpen(); } break;
      case 'stg-del': if (S.stage) { try { URL.revokeObjectURL(S.stage.items[i].url); } catch (e1) { } S.stage.items.splice(i, 1); if (!S.stage.items.length) { closeModal(); stageClose(); break; } S.stage.i = Math.min(S.stage.i, S.stage.items.length - 1); stageOpen(); } break;
      case 'stg-all': if (S.stage) { var cp = S.stage.items[S.stage.i].p; S.stage.items.forEach(function (x) { x.p.x = cp.x; x.p.y = cp.y; x.p.z = cp.z; x.p.fit = cp.fit; }); stageOpen(); toast('ใช้ตำแหน่งและขนาดนี้กับทุกภาพแล้ว'); } break;
      case 'stg-cancel': closeModal(); stageClose(); break;
      case 'stg-go': stageGo(); break;
      case 'fr-fit': if (S.fr) { S.fr.p.fit = k; var fb = document.querySelectorAll('[data-act="fr-fit"]'); for (var q = 0; q < fb.length; q++) fb[q].classList.toggle('on', fb[q].getAttribute('data-k') === k); frApply(); } break;
      case 'fr-zoom': if (S.fr) { S.fr.p.z = Math.max(50, Math.min(300, S.fr.p.z + +k)); frApply(); } break;
      case 'fr-center': if (S.fr) { S.fr.p.x = 50; S.fr.p.y = 50; S.fr.p.z = 100; frApply(); } break;
      case 'fr-save': frSave(false); break;
      case 'fr-reset': confirmBox('คืนค่าตำแหน่งภาพเป็นค่าเริ่มต้น (กึ่งกลาง 100%)?', 'คืนค่า', function () { frSave(true); }); break;
      case 'upc-save': var ur = upCfgRead(); if (ur.err) { toast(ur.err); break; } adminCall('upCfgSave', { cfg: ur.cfg }, 'บันทึกขนาดไฟล์รูปภาพแล้ว', function (res) { D.admin.upCfg = res.upCfg; render(); }); break;
      case 'upc-reset': confirmBox('คืนค่าขนาดไฟล์รูปภาพทุกประเภทเป็นค่าเริ่มต้น?', 'คืนค่า', function () { adminCall('upCfgSave', { reset: true }, 'คืนค่าเริ่มต้นแล้ว', function (res) { D.admin.upCfg = res.upCfg; render(); }); }); break;
    }
  });
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t.getAttribute) return;
    var cp = t.getAttribute('data-calc');
    if (cp && S.calc) {
      var p = cp.split('.'), r = S.calc.data.rows[+p[0]]; if (!r) return;
      r[+p[1]] = +p[1] === 0 ? t.value : (t.value === '' ? '' : Math.max(0, Math.min(S.calc.data.max, +t.value)));
      var df = document.querySelector('[data-diff="' + p[0] + '"]');
      if (df) { var d = isNum(r[1]) && isNum(r[2]) ? +r[2] - +r[1] : null; df.textContent = d == null ? '-' : (d > 0 ? '+' : '') + fix(d, 1); df.style.color = d > 0 ? 'var(--good)' : (d < 0 ? 'var(--bad)' : 'var(--muted)'); }
      calcDirty(); renderCalcSum();
    }
    var cs = t.getAttribute('data-calcset');
    if (cs && S.calc) { S.calc.data[cs] = /^(max|pass|target)$/.test(cs) ? (+t.value || 0) : t.value; calcDirty(); if (/^(max|pass|target)$/.test(cs) && +t.value > 0) renderCalcSum(); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'sf-sheet' && S.srcF) srcProbe(t.value);
    if (t.id === 'xa-rq' || t.id === 'xa-work') xaRead();
  });
