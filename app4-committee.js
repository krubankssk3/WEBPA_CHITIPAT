/* แฟ้มผลงานและการประเมินครู — app4-committee.js (ส่วนที่ 4/7) · build 9989e7e3 · ES5
   ต้องโหลดตามลำดับ app1 → app7 และอัปโหลดทุกไฟล์พร้อมกันเสมอ */
'use strict';
if (typeof APP_BUILD === 'undefined' || APP_BUILD !== '9989e7e3') (window.APP_PART_BAD = window.APP_PART_BAD || []).push('app4-committee.js'); else APP_PARTS.push('committee');
  /* =====================================================================
     เฟส 4: คณะกรรมการประเมิน PA (ปีงบละ 3 คน) · เข้าระบบด้วยรหัส
     ให้คะแนนแบบ PA2 · ลงลายมือชื่อ · สรุปผล PA3 · ฉบับพิมพ์
     ===================================================================== */
  var COM_KEY = 'tp-com';
  var LV_LABEL = ['', 'ปฏิบัติได้ต่ำกว่าระดับที่คาดหวังมาก', 'ปฏิบัติได้ต่ำกว่าระดับที่คาดหวัง', 'ปฏิบัติได้ตามระดับที่คาดหวัง', 'ปฏิบัติได้สูงกว่าระดับที่คาดหวัง'];
  var EXP_LV = { '': 'ปรับประยุกต์ (Apply & Adapt)', 'ชำนาญการ': 'แก้ปัญหา', 'ชำนาญการพิเศษ': 'ริเริ่ม พัฒนา', 'เชี่ยวชาญ': 'คิดค้น ปรับเปลี่ยน', 'เชี่ยวชาญพิเศษ': 'สร้างการเปลี่ยนแปลง' };
  var P2_ITEMS = [
    { k: 'm', code: '1', name: 'วิธีดำเนินการ', max: 20, d: 'พิจารณาจากการดำเนินการที่ถูกต้อง ครบถ้วน เป็นไปตามระยะเวลาที่กำหนดไว้ในข้อตกลง และสะท้อนให้เห็นถึงระดับการปฏิบัติที่คาดหวังตามตำแหน่งและวิทยฐานะ' },
    { k: 'q', code: '2.1', name: 'เชิงปริมาณ', max: 10, d: 'พิจารณาจากการบรรลุเป้าหมายเชิงปริมาณได้ครบถ้วนตามข้อตกลง และมีความถูกต้อง เชื่อถือได้' },
    { k: 'l', code: '2.2', name: 'เชิงคุณภาพ', max: 10, d: 'พิจารณาจากการบรรลุเป้าหมายเชิงคุณภาพได้ครบถ้วน ถูกต้อง เชื่อถือได้ และปรากฏผลต่อคุณภาพผู้เรียนได้ตามข้อตกลง' }
  ];
  var COM_ROLE = { chair: 'ประธานกรรมการ', member: 'กรรมการ' };
  var COM_ST = { pending: ['ยังไม่เข้าระบบ', 'off'], draft: ['กำลังประเมิน', 'warn'], submitted: ['ส่งผลแล้ว', 'good'] };
  S.com = null; S.comDraft = null; S.comDirty = false; S.comRev = 0; S.comErr = ''; S.comPending = false;
  S.comList = {}; S.comLoading = {}; S.comListErr = ''; S.formSel = 'all';

  /* ---------- การคำนวณคะแนน ---------- */
  function scoring() {
    if (S.com && S.com.scoring) return S.com.scoring;
    var s = D.settings || {};
    return { p1Max: +s.p1Max || 60, p2Max: +s.p2Max || 40, passPct: +s.passPct || 70, acad: s.acad || '', rank: s.rank || '', salary: s.salary || '' };
  }
  function expLevel() { return EXP_LV[scoring().acad || ''] || EXP_LV['']; }
  function p2Max(it) { return it.max * scoring().p2Max / 40; }
  function emptyScore() { return { load: '', p1: {}, p2: { m: 0, q: 0, l: 0 }, notes: {}, strong: '', improve: '', comment: '' }; }
  function paCalc(d) {
    d = d || emptyScore();
    var sg = scoring(), p1s = d.p1 || {}, p2s = d.p2 || {}, s1 = 0, filled = 0, n = IND_BASE.length, p2 = 0, p2f = 0;
    IND_BASE.forEach(function (x) { var v = +p1s[x.code] || 0; s1 += v; if (v) filled++; });
    var p1 = s1 / (n * 4) * sg.p1Max;
    P2_ITEMS.forEach(function (it) { var v = +p2s[it.k] || 0; p2 += v / 4 * p2Max(it); if (v) p2f++; });
    var full = sg.p1Max + sg.p2Max, total = p1 + p2, pct = full ? total / full * 100 : 0;
    return { p1: p1, p2: p2, total: total, pct: pct, pass: pct >= sg.passPct, filled: filled, p2filled: p2f, p1sum: s1 };
  }
  function scoreMiss(d) {
    var c = paCalc(d), miss = [];
    if (!d.load) miss.push('ภาระงาน');
    if (c.filled < IND_BASE.length) miss.push('ส่วนที่ 1 อีก ' + (IND_BASE.length - c.filled) + ' ข้อ');
    if (c.p2filled < P2_ITEMS.length) miss.push('ส่วนที่ 2 อีก ' + (P2_ITEMS.length - c.p2filled) + ' ข้อ');
    return miss;
  }
  /** สรุปผลจากกรรมการที่ส่งแล้ว: ผ่านเมื่อกรรมการทุกคนให้ไม่ต่ำกว่าเกณฑ์ */
  function setRes(members) {
    var done = members.filter(function (m) { return m.status === 'submitted' && m.data; });
    if (!done.length) return null;
    var t = 0, ok = true, minPct = 101, loadBad = false;
    done.forEach(function (m) { var c = paCalc(m.data); t += c.total; if (!c.pass) ok = false; if (c.pct < minPct) minPct = c.pct; if (m.data.load === 'no') loadBad = true; });
    return { avg: t / done.length, n: done.length, of: members.length, pass: ok, complete: done.length === members.length && members.length >= 3, minPct: minPct, loadBad: loadBad };
  }
  function resPill(r) {
    if (!r) return '<span class="pill off">ยังไม่มีผล</span>';
    return '<span class="pill ' + (r.pass ? 'good">ผ่านเกณฑ์' : 'bad">ไม่ผ่านเกณฑ์') + (r.complete ? '' : ' (ผลชั่วคราว)') + '</span>';
  }
  function comPill(m) { var x = COM_ST[m.status] || COM_ST.pending; return '<span class="pill ' + x[1] + '">' + x[0] + (m.status === 'submitted' && m.submittedAt ? ' ' + fd(m.submittedAt.slice(0, 10)) : '') + '</span>'; }
  function daysLeft(due) { var p = String(due).split('-'), end = new Date(+p[0], +p[1] - 1, +p[2], 23, 59, 59).getTime(); return Math.floor((end - Date.now()) / 864e5); }
  function dueChip(due) {
    if (!due) return '';
    var d = daysLeft(due), t = d < 0 ? 'เลยกำหนดส่ง ' + (-d) + ' วัน' : (d === 0 ? 'ครบกำหนดส่งวันนี้' : 'เหลือ ' + d + ' วัน · ส่งภายใน ' + fd(due));
    return '<span class="due' + (d < 0 ? ' late' : '') + '">' + ic('cal', 13) + ' ' + t + '</span>';
  }
  function siteUrl() { return String(location.href).split('#')[0]; }
  /** รายชื่อกรรมการของปีงบที่ใช้พิมพ์และสรุปผล (แอดมินเห็นทุกคน · กรรมการเห็นคะแนนคนอื่นเมื่อส่งครบ) */
  function comMembers() {
    if (S.com) return S.com.members.map(function (m) { if (m.id !== S.com.committee.id) return m; var x = clone(m); x.status = S.com.score.status; x.data = S.com.score.data; x.sigUrl = S.com.score.sigUrl; x.submittedAt = S.com.score.submittedAt; return x; });
    var L = S.comList[S.fy];
    return L ? L.list.map(function (c) { return { id: c.id, name: c.name, pos: c.pos, role: c.role, due: c.due, code: c.code, lastLogin: c.lastLogin, status: c.score.status, data: c.score.data, sigUrl: c.score.sigUrl, submittedAt: c.score.submittedAt }; }) : null;
  }

  /* ---------- เซสชันกรรมการ (เก็บใน sessionStorage ปิดแท็บแล้วหาย) ---------- */
  function comToken() { try { return sessionStorage.getItem(COM_KEY) || ''; } catch (e) { return ''; } }
  function comSaveTok(t) { try { if (t) sessionStorage.setItem(COM_KEY, t); else sessionStorage.removeItem(COM_KEY); } catch (e) { } }
  function comApi(action, data, opt, cb) { opt = opt || {}; opt.token = S.com ? S.com.token : ''; opt.com = true; api(action, data, opt, cb); }
  function comApply(data, token) {
    var keep = S.com && S.comDirty && data.score.status !== 'submitted' && S.com.committee.id === data.committee.id;
    S.com = { token: token || S.com.token, committee: data.committee, score: data.score, members: data.members, allDone: !!data.allDone, scoring: data.scoring, requests: data.requests || [] };
    if (!keep) { S.comDraft = clone(data.score.data); S.comDirty = false; }
    setPublic({ settings: data.settings, education: data.education, career: data.career, years: data.years, version: data.version }, true);
    setContent(data.content);
    S.fy = data.committee.fy;
    var dd = data.docs || {}; dd.fy = data.committee.fy; dd.mode = 'com';
    D.docs = {}; D.docs[dd.fy] = dd; S.agDraft = null; S.idpDraft = null;
  }
  function comClear() { S.com = null; S.comDraft = null; S.comDirty = false; comSaveTok(''); D.docs = {}; clearTimeout(S.comTimer); }
  function comLost() {
    closeModal(); comClear(); backToPublic();
    S.comErr = 'หมดเวลาการเข้าระบบกรรมการ กรุณาใส่รหัสอีกครั้ง';
    if (route() !== 'committee') location.hash = 'committee'; else render();
  }
  function comResume(cb) {
    var t = comToken();
    if (!t || S.admin) { if (cb) cb(); return; }
    S.comPending = true;
    api('comBoot', {}, { loader: false, token: t, com: true, silent: true }, function (err, res) {
      S.comPending = false;
      if (err) { comSaveTok(''); if (/หมดเวลา/.test(err)) S.comErr = 'หมดเวลาการเข้าระบบกรรมการ กรุณาใส่รหัสอีกครั้ง'; }
      else comApply(res, t);
      render(); if (cb) cb();
    });
  }
  function comRefresh() {
    if (S.comRefreshing) return; S.comRefreshing = true;
    comApi('comBoot', {}, { loader: false }, function (err, res) { S.comRefreshing = false; if (err) { toast(err); return; } comApply(res); render(); });
  }
  function doComLogin() {
    var inp = $('com-code'), code = inp ? inp.value.trim() : '', btn = $('com-btn');
    if (S.admin) { toast('ออกจากระบบผู้ดูแลก่อน แล้วจึงเข้าในฐานะกรรมการ'); return; }
    if (code.replace(/[^0-9a-z]/gi, '').length < 10) { S.comErr = 'กรอกรหัสกรรมการให้ครบ เช่น PA70-ABCD-EF23'; render(); return; }
    if (btn) btn.disabled = true;
    api('comLogin', { code: code, device: deviceName() }, { loader: 'กำลังตรวจสอบรหัสกรรมการ', com: true }, function (err, res) {
      if (btn) btn.disabled = false;
      if (err) { S.comErr = err; render(); var f = $('com-code'); if (f) { f.value = code; f.focus(); } return; }
      comSaveTok(res.token); S.comErr = ''; S.comDirty = false; comApply(res, res.token); render();
      toast('ยินดีต้อนรับ ' + res.committee.name);
    });
  }
  function comLogout() {
    confirmBox('ออกจากระบบกรรมการ?' + (S.comDirty ? ' <b>คะแนนที่ยังไม่บันทึกจะหายไป</b>' : ''), 'ออกจากระบบ', function () {
      comApi('comLogout', {}, { loader: 'กำลังออกจากระบบ' }, function () { comClear(); backToPublic(); location.hash = 'committee'; render(); toast('ออกจากระบบกรรมการแล้ว'); });
    });
  }

  /* ---------- บันทึกร่าง / ส่งผล ---------- */
  function comTouch() {
    S.comDirty = true; S.comRev++; renderComSum();
    clearTimeout(S.comTimer); S.comTimer = setTimeout(function () { comSave(true); }, 20000);
  }
  function comSave(quiet, cb) {
    if (!S.com || S.com.score.status === 'submitted' || (!S.comDirty && quiet)) { if (cb) cb(); return; }
    var rev = S.comRev; clearTimeout(S.comTimer);
    comApi('comSaveScore', { data: S.comDraft }, { loader: quiet ? false : 'กำลังบันทึกร่าง' }, function (err, res) {
      if (err) { if (!quiet) toast(err); return; }
      S.com.score = res.score; S.comSavedAt = res.savedAt;
      if (S.comRev === rev) S.comDirty = false;
      var me = findBy(S.com.members, 'id', S.com.committee.id); if (me) { me.status = res.score.status; me.data = res.score.data; }
      renderComSum(); if (!quiet) toast('บันทึกร่างแล้ว'); if (cb) cb();
    });
  }
  function openSubmit() {
    var miss = scoreMiss(S.comDraft);
    if (miss.length) { toast('ยังให้คะแนนไม่ครบ: ' + miss.join(', ')); return; }
    var c = paCalc(S.comDraft), sg = scoring();
    openModal('ส่งผลการประเมิน',
      '<div class="sub-sum"><div><span class="small muted">คะแนนรวม</span><b class="num">' + fix(c.total, 2) + '</b><span class="small muted">/ ' + (sg.p1Max + sg.p2Max) + ' · ร้อยละ ' + fix(c.pct, 2) + '</span></div>' + (c.pass ? '<span class="pill good">ผ่านเกณฑ์ (≥ ร้อยละ ' + sg.passPct + ')</span>' : '<span class="pill bad">ไม่ผ่านเกณฑ์ (ต่ำกว่าร้อยละ ' + sg.passPct + ')</span>') + '</div>' +
      '<p class="small muted">ลงลายมือชื่อในกรอบด้วยนิ้วหรือเมาส์ ลายมือชื่อจะแสดงในแบบ PA2 และ PA3 ฉบับพิมพ์ · ถ้าไม่ลงที่นี่ ให้ลงนามด้วยปากกาบนแบบที่พิมพ์ออกมา</p><canvas id="sig-pad" class="sig-pad" aria-label="พื้นที่ลงลายมือชื่อ"></canvas>' +
      chk('com-ok', false, 'ข้าพเจ้าเป็นผู้ประเมินและยืนยันผลการประเมินนี้ ทราบว่าส่งแล้วจะแก้ไขเองไม่ได้') + '<div id="sub-err"></div>',
      '<button class="btn" data-act="sig-clear">' + ic('refresh', 16) + ' ล้างลายเซ็น</button><button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="com-send">' + ic('upload', 16) + ' ยืนยันส่งผล</button>');
    setTimeout(initSignPad, 40);
  }
  function initSignPad() {
    var c = $('sig-pad'); if (!c) return;
    var dpr = Math.min(2, window.devicePixelRatio || 1), b = c.getBoundingClientRect(), ctx = c.getContext('2d'), drawing = false;
    c.width = Math.round(b.width * dpr); c.height = Math.round(b.height * dpr);
    ctx.scale(dpr, dpr); ctx.lineWidth = 2.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#1b2a6b';
    S.sigDirty = false;
    function pt(e) { var bb = c.getBoundingClientRect(); return [(e.clientX - bb.left) * (b.width / bb.width), (e.clientY - bb.top) * (b.height / bb.height)]; }
    c.addEventListener('pointerdown', function (e) { drawing = true; var p = pt(e); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + 0.1, p[1] + 0.1); ctx.stroke(); if (c.setPointerCapture) c.setPointerCapture(e.pointerId); S.sigDirty = true; e.preventDefault(); });
    c.addEventListener('pointermove', function (e) { if (!drawing) return; var p = pt(e); ctx.lineTo(p[0], p[1]); ctx.stroke(); });
    c.addEventListener('pointerup', function () { drawing = false; });
    c.addEventListener('pointercancel', function () { drawing = false; });
  }
  /** ตัดขอบว่างของลายเซ็นแล้วส่งเป็น PNG พื้นโปร่งใส */
  function sigPng() {
    var c = $('sig-pad'); if (!c || !S.sigDirty) return '';
    var w = c.width, h = c.height, px = c.getContext('2d').getImageData(0, 0, w, h).data, x0 = w, y0 = h, x1 = -1, y1 = -1;
    for (var y = 0; y < h; y += 2) for (var x = 0; x < w; x += 2) if (px[(y * w + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    if (x1 < 0) return '';
    x0 = Math.max(0, x0 - 8); y0 = Math.max(0, y0 - 8); x1 = Math.min(w, x1 + 8); y1 = Math.min(h, y1 + 8);
    var k = Math.min(1, 600 / (x1 - x0), 200 / (y1 - y0)), o = document.createElement('canvas');
    o.width = Math.max(1, Math.round((x1 - x0) * k)); o.height = Math.max(1, Math.round((y1 - y0) * k));
    o.getContext('2d').drawImage(c, x0, y0, x1 - x0, y1 - y0, 0, 0, o.width, o.height);
    return b64Of(o.toDataURL('image/png'));
  }
  function comSend() {
    var ok = $('com-ok'), er = $('sub-err');
    if (!ok || !ok.checked) { if (er) er.innerHTML = '<div class="err">กรุณาติ๊กยืนยันผลการประเมินก่อนส่ง</div>'; return; }
    var sig = sigPng();
    if (sig && sig.length * 0.75 > 380000) { if (er) er.innerHTML = '<div class="err">ลายเซ็นมีขนาดใหญ่เกินไป กดล้างแล้วเซ็นใหม่</div>'; return; }
    comApi('comSubmit', { data: S.comDraft, confirm: true, sigB64: sig }, { loader: 'กำลังส่งผลการประเมิน', timeout: 90000 }, function (err, res) {
      if (err) { if (er) er.innerHTML = '<div class="err">' + esc(err) + '</div>'; else toast(err); return; }
      closeModal(); S.comDirty = false; comApply(res); render(); window.scrollTo(0, 0);
      toast('ส่งผลการประเมินเรียบร้อย ขอบคุณครับ');
    });
  }

  /* ---------- แถบโหมดกรรมการ (แสดงทุกหน้าสาธารณะ) ---------- */
  function comBanner(r) {
    if (!S.com) return '';
    var k = S.com.committee, done = S.com.score.status === 'submitted';
    return '<div class="com-banner" role="status"><div class="wrap"><span class="cb-t">' + ic('shield', 16) + ' โหมดกรรมการ · <b>' + esc(k.name) + '</b> · ประเมิน PA ปีงบ ' + k.fy + '</span>' + (done ? '<span class="pill good">ส่งผลแล้ว</span>' : dueChip(k.due)) +
      '<span class="sp"></span>' + (r !== 'committee' ? '<a class="btn sm primary" href="#committee">' + ic('pen', 14) + ' หน้าให้คะแนน</a>' : '') + '<a class="btn sm" href="#pa-forms">' + ic('print', 14) + ' แบบ PA2/PA3</a><button class="btn sm" data-act="com-logout">' + ic('logout', 14) + ' ออก</button></div></div>';
  }

  /* ---------- หน้า #committee ---------- */
  function pComLogin() {
    if (S.admin) return pub('committee', '<div class="card raised com-login">' + ic('shield', 22) + '<h1>ระบบคณะกรรมการประเมิน PA</h1><p class="muted">ตอนนี้เข้าสู่ระบบในฐานะผู้ดูแลอยู่ จัดการรายชื่อ รหัส และดูผลการประเมินได้ที่หลังบ้าน</p><div class="row"><a class="btn primary" href="#admin-committee">' + ic('users', 16) + ' คณะกรรมการและผลประเมิน</a><a class="btn" href="#pa-forms">' + ic('print', 16) + ' แบบ PA2 / PA3</a></div><p class="small muted">ถ้าต้องการทดลองเข้าในฐานะกรรมการ ให้ออกจากระบบผู้ดูแลก่อน หรือเปิดหน้าต่างไม่ระบุตัวตน</p></div>');
    if (S.comPending) return pub('committee', '<div class="card raised com-login" aria-busy="true"><div class="sk" style="height:26px;width:60%"></div><div class="sk" style="height:14px;width:80%"></div><span class="small muted">กำลังเปิดหน้าให้คะแนน</span></div>');
    var s = st();
    return pub('committee', '<form id="com-login-form" class="card raised com-login" autocomplete="off"><span class="eyebrow">สำหรับคณะกรรมการประเมิน</span><h1>เข้าสู่ระบบกรรมการ</h1>' +
      '<p class="muted">ประเมินผลการพัฒนางานตามข้อตกลง (PA) ของ ' + esc(s.name) + ' ' + esc(s.school) + ' · ใช้รหัสกรรมการที่ได้รับจากเจ้าของแฟ้ม</p>' +
      (S.comErr ? '<div class="err">' + esc(S.comErr) + '</div>' : '') +
      '<div class="field"><label for="com-code">รหัสกรรมการ</label><input id="com-code" class="inp mono com-code" placeholder="PA70-XXXX-XXXX" autocapitalize="characters" spellcheck="false" inputmode="text" maxlength="24"></div>' +
      '<button class="btn primary" type="submit" id="com-btn" style="justify-content:center">' + ic('lock', 16) + ' เข้าสู่ระบบ</button>' +
      '<ul class="small muted com-tips"><li>รหัสใช้ได้เฉพาะปีงบประมาณที่ได้รับเชิญ และเปิดดูหลักฐาน “เฉพาะกรรมการ” ได้</li><li>การเข้าระบบจะหมดอายุเมื่อปิดแท็บ หรือครบ 12 ชั่วโมง คะแนนที่บันทึกร่างไว้ไม่หาย</li><li>ระบบบันทึกร่างให้อัตโนมัติระหว่างให้คะแนน</li></ul></form>');
  }
  function pCommittee() {
    if (!S.com) return pComLogin();
    var k = S.com.committee, sc = S.com.score, done = sc.status === 'submitted', d = done ? sc.data : S.comDraft, dis = done ? ' disabled' : '', fy = k.fy, sg = scoring();
    d.notes = d.notes || {};
    var docs = docsOf(fy); if (!docs) needDocs(fy);
    var pa = docs && docs.pa && !docs.pa.hidden ? docs.pa : null, ag = docs && docs.agree && docs.agree.teach ? docs.agree : null;
    function lvRadios(name, kind, key, cur, label) {
      var o = '';
      for (var v = 1; v <= 4; v++) o += '<label title="' + v + ' = ' + LV_LABEL[v] + '"><input type="radio" name="' + name + '" value="' + v + '" data-sc="' + kind + '" data-k="' + key + '"' + (+cur === v ? ' checked' : '') + dis + ' aria-label="' + label + ' ระดับ ' + v + ' ' + LV_LABEL[v] + '"><span>' + v + '</span></label>';
      return '<div class="lv" role="radiogroup" aria-label="' + label + '">' + o + '</div>';
    }
    function noteIn(key, label) { return '<input class="inp note-in" data-note="' + key + '" placeholder="หมายเหตุ (ถ้ามี)" value="' + esc(d.notes[key] || '') + '"' + dis + ' maxlength="300" aria-label="หมายเหตุ ' + label + '">'; }
    var vids = C().videos.filter(function (v) { return shown(v) && (v.pa || v.type === 'pa') && (v.fy ? v.fy === fy : inFy(v.date, fy)); });
    var vcard = vids.length ? '<div class="card"><span class="eyebrow">ดูประกอบการให้คะแนน</span><h3 style="margin:2px 0 10px">วิดีโอการจัดการเรียนรู้</h3><div class="vside">' + vids.map(function (v) { return videoRow(v, (v.dur ? esc(v.dur) + ' · ' : '') + (v.ind && v.ind.length ? 'ตัวชี้วัด ' + v.ind.join(', ') : 'วิดีโอการสอน')); }).join('') + '</div></div>' : '';
    var guide = '<div class="card lv-guide"><div class="row" style="justify-content:space-between;align-items:baseline"><div><span class="eyebrow">ระดับการปฏิบัติที่คาดหวัง</span><h3 style="margin:2px 0 0">' + esc(expLevel()) + '</h3></div><span class="small muted">แบบ PA2/ส · ตำแหน่ง' + esc(st().position || 'ครู') + (sg.acad ? ' วิทยฐานะ' + esc(sg.acad) : ' (ยังไม่มีวิทยฐานะ)') + '</span></div>' +
      '<ol class="lv-key">' + [1, 2, 3, 4].map(function (v) { return '<li><b>' + v + '</b><span>' + LV_LABEL[v] + '</span></li>'; }).join('') + '</ol></div>';
    var loadTxt = ag ? ag.teach.map(function (tm, i) { return 'ภาคเรียนที่ ' + esc(tm.term) + ' รวม ' + loadTotal(ag, i) + ' ชม./สัปดาห์'; }).join(' · ') : '';
    var load = '<div class="card"><span class="eyebrow">ส่วนที่ 1 · ข้อ 1)</span><h3 style="margin:2px 0 8px">ภาระงาน</h3><div class="load-opt" role="radiogroup" aria-label="ภาระงาน">' +
      [['ok', 'เป็นไปตามที่ ก.ค.ศ. กำหนด'], ['no', 'ไม่เป็นไปตามที่ ก.ค.ศ. กำหนด']].map(function (o) { return '<label class="chk-pill"><input type="radio" name="load" value="' + o[0] + '" data-sc="load"' + (d.load === o[0] ? ' checked' : '') + dis + '> ' + o[1] + '</label>'; }).join('') +
      '</div><p class="small muted" style="margin-top:8px">' + (loadTxt ? 'ภาระงานตามข้อตกลง: ' + loadTxt + ' · ' : '') + '<a href="#agreement">ดูแบบข้อตกลง</a></p></div>';
    var rows = [1, 2, 3].map(function (sd) {
      return '<div class="card"><div class="eyebrow">ส่วนที่ 1 · ข้อ 2) ด้านที่ ' + sd + '</div><h3 style="margin:2px 0 6px">' + SIDES[sd] + '</h3>' +
        IND_BASE.filter(function (x) { return indSide(x.code) === sd; }).map(function (x) {
          var ev = evidenceOf(x.code, fy).length, pi = pa ? findBy(pa.ind, 'code', x.code) : null, nph = pi ? pi.photos.length : 0;
          return '<div class="srow" id="sc-' + x.code.replace('.', '-') + '"><span class="code">' + x.code + '</span><div><div>' + esc(x.name) + '</div><div class="row" style="gap:6px;margin-top:4px"><button class="btn sm" style="padding:2px 8px" data-act="ev-list" data-k="' + x.code + '">' + ic('folder', 14) + ' งาน/หลักฐาน ' + ev + ' ชิ้น' + (nph ? ' · ภาพ ' + nph : '') + '</button>' + rqBtn(x.code, done) + '</div></div>' + lvRadios('p1-' + x.code, 'p1', x.code, (d.p1 || {})[x.code], 'ตัวชี้วัด ' + x.code) + noteIn(x.code, 'ตัวชี้วัด ' + x.code) + '</div>';
        }).join('') + '</div>';
    }).join('');
    var p2 = '<div class="card"><div class="eyebrow">ส่วนที่ 2 (' + sg.p2Max + ' คะแนน)</div><h3 style="margin:2px 0 4px">ข้อตกลงที่เสนอเป็นประเด็นท้าทายในการพัฒนาผลลัพธ์การเรียนรู้ของผู้เรียน</h3><p class="small muted">' + (pa && pa.challenge.title ? esc(pa.challenge.title) + ' · ' : '') + '<a href="#pa" data-act="pa-tab-go" data-k="p2">ดูวิธีดำเนินการและผลลัพธ์</a></p>' +
      P2_ITEMS.map(function (it, i) {
        return (i === 1 ? '<div class="p2-grp">2. ผลลัพธ์การเรียนรู้ของผู้เรียนที่คาดหวัง (' + fix(p2Max(P2_ITEMS[1]) + p2Max(P2_ITEMS[2]), 0) + ' คะแนน)</div>' : '') +
          '<div class="srow"><span class="code">' + it.code + '</span><div><div><b>' + it.name + '</b> <span class="small muted">(' + fix(p2Max(it), 0) + ' คะแนน)</span></div><div class="small muted">' + it.d + '</div></div>' + lvRadios('p2-' + it.k, 'p2', it.k, (d.p2 || {})[it.k], it.name) + noteIn('p2-' + it.k, it.name) + '</div>';
      }).join('') + '</div>';
    var notes = '<div class="card"><span class="eyebrow">สรุปข้อสังเกต</span><h3 style="margin:2px 0 10px">จุดเด่น จุดที่ควรพัฒนา และข้อคิดเห็น</h3><div style="display:flex;flex-direction:column;gap:12px">' +
      [['strong', '1. จุดเด่น'], ['improve', '2. จุดที่ควรพัฒนา'], ['comment', '3. ข้อคิดเห็น']].map(function (f) { return '<div class="field"><label for="com-' + f[0] + '">' + f[1] + '</label><textarea id="com-' + f[0] + '" class="inp" rows="3" maxlength="2000" data-ctext="' + f[0] + '"' + dis + '>' + esc(d[f[0]] || '') + '</textarea></div>'; }).join('') + '</div></div>';
    var paNote = docs && docs.pa && docs.pa.hidden ? '<div class="note warn-note">' + ic('lock', 15) + ' เจ้าของแฟ้มยังไม่ได้เปิดแฟ้ม PA ให้กรรมการดู ให้คะแนนจากหลักฐานที่มีได้ หรือติดต่อเจ้าของแฟ้ม</div>' : (pa && pa.status !== 'ready' ? '<div class="note">' + ic('file', 15) + ' แฟ้ม PA ปีนี้ยังมีสถานะ “' + esc((DOC_ST[pa.status] || DOC_ST.draft)[0]) + '” เจ้าของแฟ้มอาจยังเพิ่มหลักฐานอยู่</div>' : '');
    return pub('committee',
      '<div class="card raised row com-head" style="justify-content:space-between"><div><span class="eyebrow">' + esc(COM_ROLE[k.role]) + (k.pos ? ' · ' + esc(k.pos) : '') + '</span><h2>' + esc(k.name) + '</h2><p class="small muted">ประเมิน ' + esc(st().name) + ' · ปีงบประมาณ ' + fy + ' (' + fd(fyRange(fy)[0]) + ' – ' + fd(fyRange(fy)[1]) + ')' + (k.due ? ' · ครบกำหนดส่ง ' + fd(k.due) : '') + '</p></div>' +
        '<div class="row">' + (done ? '<span class="pill good">ส่งผลแล้ว ' + fdt(sc.submittedAt) + '</span>' : (k.due ? dueChip(k.due) + cdHtml(k.due) : '<span class="pill warn">ยังไม่ส่งผล</span>')) + '<a class="btn" href="#pa">' + ic('file', 16) + ' เปิดแฟ้ม PA</a></div></div>' + paNote +
      '<div class="score-layout" style="margin-top:18px"><div style="display:flex;flex-direction:column;gap:14px">' + guide + vcard + load + rows + rqComCard() + p2 + notes + '</div>' +
        '<aside class="card raised sticky" id="com-sum">' + comSumHtml() + '</aside></div>');
  }
  function comSumHtml() {
    if (!S.com) return '';
    var sg = scoring(), sc = S.com.score, done = sc.status === 'submitted', d = done ? sc.data : S.comDraft, c = paCalc(d), n = IND_BASE.length, miss = scoreMiss(d), complete = !miss.length;
    return '<span class="eyebrow">สรุปคะแนน (แบบ PA2)</span><div class="row" style="align-items:baseline;gap:6px;margin:6px 0 10px"><span class="sum-big">' + fix(c.total, 2) + '</span><span class="muted">/ ' + (sg.p1Max + sg.p2Max) + '</span></div>' +
      '<div class="sum-line"><span>ภาระงาน</span><b>' + (d.load === 'ok' ? 'เป็นไปตามที่กำหนด' : d.load === 'no' ? '<span style="color:var(--bad)">ไม่เป็นไปตาม</span>' : '–') + '</b></div>' +
      '<div class="sum-line"><span>ส่วนที่ 1 (' + c.filled + '/' + n + ' ข้อ)</span><b class="num">' + fix(c.p1, 2) + ' / ' + sg.p1Max + '</b></div>' +
      P2_ITEMS.map(function (it) { var v = +(d.p2 || {})[it.k] || 0; return '<div class="sum-line sub"><span>' + it.code + ' ' + it.name + (v ? ' · ระดับ ' + v : '') + '</span><b class="num">' + fix(v / 4 * p2Max(it), 2) + ' / ' + fix(p2Max(it), 0) + '</b></div>'; }).join('') +
      '<div class="sum-line"><span>ส่วนที่ 2 (' + c.p2filled + '/' + P2_ITEMS.length + ' ข้อ)</span><b class="num">' + fix(c.p2, 2) + ' / ' + sg.p2Max + '</b></div>' +
      '<div class="sum-line"><span>คิดเป็นร้อยละ</span><b class="num">' + fix(c.pct, 2) + '</b></div>' +
      '<div class="sum-line"><span>เกณฑ์ผ่าน (กรรมการแต่ละคน)</span><b class="num">≥ ร้อยละ ' + sg.passPct + '</b></div>' +
      '<div style="margin:12px 0">' + (complete ? (c.pass ? '<span class="pill good">ผลของท่าน: ผ่านเกณฑ์</span>' : '<span class="pill bad">ผลของท่าน: ไม่ผ่านเกณฑ์</span>') : '<span class="pill off" style="white-space:normal">ยังไม่ครบ: ' + miss.join(', ') + '</span>') + '</div>' +
      (done ? (sc.sigUrl ? '<div class="sig-box"><img class="sig" src="' + esc(sc.sigUrl) + '" alt="ลายมือชื่อ ' + esc(S.com.committee.name) + '"><span class="small muted">ลงนามอิเล็กทรอนิกส์ ' + fdt(sc.submittedAt) + '</span></div>' : '<div class="note small">ส่งผลโดยไม่ได้ลงลายมือชื่ออิเล็กทรอนิกส์ ให้ลงนามบนแบบที่พิมพ์</div>') +
        '<p class="small muted">ส่งผลแล้ว แก้ไขเองไม่ได้ ถ้าต้องการแก้ให้ติดต่อเจ้าของแฟ้มเพื่อเปิดสิทธิ์</p><a class="btn" style="justify-content:center" href="#pa-forms">' + ic('print', 16) + ' พิมพ์แบบ PA2 ของฉัน</a>' :
        '<div style="display:flex;flex-direction:column;gap:8px"><span class="small ' + (S.comDirty ? 'warn-t' : 'muted') + '" id="com-saved">' + (S.comDirty ? 'มีการแก้ไขที่ยังไม่บันทึก' : (S.comSavedAt ? 'บันทึกร่างแล้ว ' + fdt(S.comSavedAt) : (sc.status === 'draft' ? 'บันทึกร่างไว้แล้ว' : 'ยังไม่ได้บันทึก'))) + '</span>' +
        '<button class="btn" data-act="com-save">' + ic('check', 16) + ' บันทึกร่าง</button><button class="btn primary" data-act="com-submit"' + (complete ? '' : ' disabled') + '>' + ic('upload', 16) + ' ส่งผลการประเมิน</button>' + (complete ? '' : '<span class="small muted">ให้คะแนนครบทุกข้อและเลือกภาระงานก่อนส่ง</span>') + '</div>') +
      '<p class="small muted" style="margin-top:12px">วิธีคิด: ส่วนที่ 1 = ผลรวมระดับ ' + n + ' ข้อ ÷ ' + (n * 4) + ' × ' + sg.p1Max + ' · ส่วนที่ 2 = ระดับ ÷ 4 × คะแนนเต็มของข้อ (' + P2_ITEMS.map(function (it) { return fix(p2Max(it), 0); }).join(' / ') + ') · ผลของกรรมการ 3 คนสรุปในแบบ PA3</p>';
  }
  function renderComSum() { var el = $('com-sum'); if (el && S.com) el.innerHTML = comSumHtml(); }
  function evList(code) {
    var fy = S.com ? S.com.committee.fy : S.fy, docs = docsOf(fy), pa = docs && docs.pa && !docs.pa.hidden ? docs.pa : null, x = pa ? findBy(pa.ind, 'code', code) : null, list = evidenceOf(code, fy);
    openModal('ตัวชี้วัด ' + code, '<p class="muted">' + esc(indName(code)) + '</p>' + agLinkHtml(fy, code, true) +
      (x ? '<div class="ev-tri"><div><b>งาน (Tasks)</b><span>' + txt(x.task) + '</span></div><div><b>ผลลัพธ์ (Outcomes)</b><span>' + txt(x.out) + '</span></div><div><b>ตัวชี้วัด (Indicators)</b><span>' + txt(x.kpi) + '</span></div></div>' : '<div class="note small">' + ic('lock', 14) + ' ไม่มีข้อความในแฟ้ม PA ให้ดู</div>') +
      '<div><b class="small">หลักฐานที่ผูกกับตัวชี้วัดนี้ (' + list.length + ')</b><div class="ev-btns" style="margin-top:6px">' + (list.length ? evButtons(list) : '<span class="small muted">ยังไม่มีหลักฐาน</span>') + '</div></div>' + (x && x.photos.length ? indPhotos(x) : ''), '', true);
  }

  /* ---------- แบบ PA2 / PA3 ฉบับพิมพ์ ---------- */
  function thDateFull(s) {
    if (!s) return 'วันที่ .......... เดือน .................... พ.ศ. ..........';
    var p = String(s).slice(0, 10).split('-');
    return 'วันที่ ' + parseInt(p[2], 10) + ' เดือน ' + TH_MF[parseInt(p[1], 10) - 1] + ' พ.ศ. ' + (parseInt(p[0], 10) + 543);
  }
  function pafCb(on) { return '<span class="paf-cb' + (on ? ' on' : '') + '" aria-hidden="true">' + (on ? '✓' : '') + '</span>'; }
  function pafPeriod(fy) { return 'ระหว่างวันที่ 1 เดือน ตุลาคม พ.ศ. ' + (fy - 1) + ' ถึงวันที่ 30 เดือน กันยายน พ.ศ. ' + fy; }
  function loadMark(ms) {
    var done = ms.filter(function (m) { return m.status === 'submitted' && m.data; }), no = done.some(function (m) { return m.data.load === 'no'; }), ok = done.length && !no;
    return pafCb(ok) + 'เป็นไปตามที่ ก.ค.ศ. กำหนด &nbsp; ' + pafCb(no) + 'ไม่เป็นไปตามที่ ก.ค.ศ. กำหนด';
  }
  function pafInfo() {
    var s = st(), sg = scoring();
    return '<div class="paf-info"><b>ข้อมูลผู้รับการประเมิน</b><div><span>ชื่อ–สกุล</span> ' + esc(s.name) + '</div><div><span>ตำแหน่ง</span> ' + esc(s.position || 'ครู') + '</div>' +
      '<div><span>สถานศึกษา</span> ' + esc(s.school) + '</div><div><span>สังกัด</span> ' + esc(s.area) + '</div>' +
      '<div><span>รับเงินเดือนในอันดับ</span> ' + (sg.rank ? esc(sg.rank) : '..................') + '</div><div><span>อัตราเงินเดือน</span> ' + (sg.salary ? esc(sg.salary) : '..................') + ' บาท</div></div>';
  }
  function pafSig(m, role, withPos) {
    var signed = m && m.status === 'submitted';
    return '<div class="paf-sig"><div class="paf-sl"><span>(ลงชื่อ)</span><span class="ln">' + (signed && m.sigUrl ? '<img src="' + esc(m.sigUrl) + '" alt="ลายมือชื่อ">' : '') + '</span><span>' + (role || 'กรรมการผู้ประเมิน') + '</span></div>' +
      '<div>(' + (m ? esc(m.name) : '..................................................') + ')</div>' + (withPos ? '<div>ตำแหน่ง ' + (m && m.pos ? esc(m.pos) : '..................................') + '</div>' : '') +
      '<div>' + thDateFull(signed ? m.submittedAt : '') + '</div></div>';
  }
  function pa3Table(ms) {
    var sg = scoring(), cs = ms.map(function (m) { return m.status === 'submitted' && m.data ? paCalc(m.data) : null; });
    while (cs.length < 3) cs.push(null);
    function cells(key, b) { return cs.map(function (c) { return '<td class="r num">' + (c ? (b ? '<b>' + fix(c[key], 2) + '</b>' : fix(c[key], 2)) : '') + '</td>'; }).join(''); }
    return '<table class="tbl paf-t"><thead><tr><th>การประเมินข้อตกลงในการพัฒนางาน</th><th style="width:62px">คะแนนเต็ม</th>' + cs.map(function (c, i) { return '<th style="width:58px">คนที่ ' + (i + 1) + '</th>'; }).join('') + '<th style="width:130px">หมายเหตุ</th></tr></thead><tbody>' +
      '<tr><td><u>ส่วนที่ 1</u> ข้อตกลงในการพัฒนางานตามมาตรฐานตำแหน่ง</td><td class="r num">' + sg.p1Max + '</td>' + cells('p1') + '<td rowspan="3" class="small">เกณฑ์ผ่านต้องได้คะแนนจากกรรมการแต่ละคนไม่ต่ำกว่าร้อยละ ' + sg.passPct + '</td></tr>' +
      '<tr><td><u>ส่วนที่ 2</u> ข้อตกลงในการพัฒนางานที่เสนอเป็นประเด็นท้าทายในการพัฒนาผลลัพธ์การเรียนรู้ของผู้เรียน</td><td class="r num">' + sg.p2Max + '</td>' + cells('p2') + '</tr>' +
      '<tr class="paf-sumrow"><td class="c">รวม</td><td class="r num">' + (sg.p1Max + sg.p2Max) + '</td>' + cells('total', true) + '</tr></tbody></table>';
  }
  function pa3Page(ms, fy) {
    var s = st(), rr = setRes(ms), chair = ms.filter(function (m) { return m.role === 'chair'; })[0] || ms[0], others = ms.filter(function (m) { return m !== chair; });
    while (others.length < 2) others.push(null);
    var fin = rr && rr.complete;
    return '<section class="a4 paf"><div class="paf-top"><span class="paf-box">สำหรับกรรมการประเมิน PA</span><span>PA3/ส</span></div>' +
      '<div class="paf-title"><b>แบบสรุปผลการประเมินการพัฒนางานตามข้อตกลง (PA)</b><b>สำหรับข้าราชการครูและบุคลากรทางการศึกษา ตำแหน่ง ' + esc(s.position || 'ครู') + '</b><b>' + esc(s.school) + ' ' + esc(s.area) + '</b><b>ประจำปีงบประมาณ พ.ศ. ' + fy + '</b><span>' + pafPeriod(fy) + '</span></div>' +
      pafInfo() + '<p><b>ภาระงาน</b> &nbsp; ' + loadMark(ms) + '</p><p><b>ผลการประเมิน</b></p><div class="a4-scroll">' + pa3Table(chair ? [chair].concat(others.filter(Boolean)) : []) + '</div>' +
      '<p class="paf-c">สรุปผลการประเมินทั้ง 2 ส่วน จากกรรมการ 3 คน &nbsp; ' + pafCb(fin && rr.pass) + 'ผ่านเกณฑ์ &nbsp; ' + pafCb(fin && !rr.pass) + 'ไม่ผ่านเกณฑ์</p>' +
      (!fin ? '<p class="paf-draft">ฉบับร่าง: กรรมการส่งผลแล้ว ' + (rr ? rr.n : 0) + ' จาก ' + Math.max(3, ms.length) + ' คน ยังไม่สรุปผล</p>' : '') +
      pafSig(chair, 'ประธานกรรมการผู้ประเมิน') +
      '<div class="paf-sigs2">' + others.slice(0, 2).map(function (m) { return pafSig(m); }).join('') + '</div></section>';
  }
  function pa2Pages(m, fy) {
    var s = st(), sg = scoring(), d = m.data || emptyScore(), notes = d.notes || {}, p1v = d.p1 || {}, p2v = d.p2 || {}, c = paCalc(d), done = m.status === 'submitted';
    var draft = done ? '' : '<p class="paf-draft">ฉบับร่าง: กรรมการยังไม่ส่งผลการประเมิน</p>';
    var head = '<div class="paf-top"><span></span><span>PA2/ส</span></div><div class="paf-title"><b>แบบประเมินผลการพัฒนางานตามข้อตกลง (PA)</b><b>สำหรับข้าราชการครูและบุคลากรทางการศึกษา ตำแหน่ง ' + esc(s.position || 'ครู') + ' (' + (sg.acad ? 'วิทยฐานะ' + esc(sg.acad) : 'ยังไม่มีวิทยฐานะ') + ')</b><b>ประจำปีงบประมาณ พ.ศ. ' + fy + '</b><span>รอบการประเมิน ' + pafPeriod(fy) + '</span></div>';
    var thead = '<thead><tr><th rowspan="2">ลักษณะงานที่ปฏิบัติตามมาตรฐานตำแหน่ง<br>ระดับการปฏิบัติที่คาดหวัง<br>' + esc(expLevel()) + '</th><th colspan="4">ผลการประเมิน</th><th rowspan="2" style="width:92px">หมายเหตุ</th></tr><tr>' +
      [1, 2, 3, 4].map(function (v) { return '<th class="lvh"><b>' + v + '</b>' + LV_LABEL[v] + '</th>'; }).join('') + '</tr></thead>';
    function lvCells(v) { var o = ''; for (var i = 1; i <= 4; i++) o += '<td class="lvc">' + (+v === i ? '✓' : '') + '</td>'; return o; }
    function side(sd) { return '<tr class="grp"><td colspan="6">' + sd + '. ' + SIDES[sd] + '</td></tr>' + IND_BASE.filter(function (x) { return indSide(x.code) === sd; }).map(function (x) { return '<tr><td>' + x.code + ' ' + esc(x.name) + '</td>' + lvCells(p1v[x.code]) + '<td class="small">' + esc(notes[x.code] || '') + '</td></tr>'; }).join(''); }
    var pg1 = '<section class="a4 paf">' + head + draft + pafInfo() + '<p class="small">ให้ทำเครื่องหมาย ✓ ในช่องที่ตรงกับผลการประเมิน หรือให้คะแนนตามระดับคุณภาพ</p>' +
      '<p><b>ส่วนที่ 1 ข้อตกลงในการพัฒนางานตามมาตรฐานตำแหน่ง (' + sg.p1Max + ' คะแนน)</b></p><p>1) ภาระงาน &nbsp; ' + pafCb(d.load === 'ok') + 'เป็นไปตามที่ ก.ค.ศ. กำหนด &nbsp; ' + pafCb(d.load === 'no') + 'ไม่เป็นไปตามที่ ก.ค.ศ. กำหนด</p><p>2) การปฏิบัติงานและผลการปฏิบัติงานตามมาตรฐานตำแหน่ง' + esc(s.position || 'ครู') + '</p>' +
      '<div class="a4-scroll"><table class="tbl paf-t">' + thead + '<tbody>' + side(1) + '</tbody></table></div></section>';
    var pg2 = '<section class="a4 paf"><div class="a4-scroll"><table class="tbl paf-t">' + thead + '<tbody>' + side(2) + side(3) +
      '<tr class="paf-sumrow"><td colspan="6">รวมคะแนนส่วนที่ 1 (ผลรวมระดับ ' + c.p1sum + ' จาก ' + (IND_BASE.length * 4) + ') = ' + fix(c.p1, 2) + ' คะแนน</td></tr></tbody></table></div></section>';
    var p2rows = P2_ITEMS.map(function (it, i) {
      var g = i === 1 ? '<tr class="grp"><td colspan="6">2. ผลลัพธ์การเรียนรู้ของผู้เรียนที่คาดหวัง (' + fix(p2Max(P2_ITEMS[1]) + p2Max(P2_ITEMS[2]), 0) + ' คะแนน)</td></tr>' : '';
      var label = i === 0 ? '<b>1. วิธีดำเนินการ (' + fix(p2Max(it), 0) + ' คะแนน)</b>' : it.code + ' ' + it.name + ' (' + fix(p2Max(it), 0) + ' คะแนน)';
      return g + '<tr' + (i === 0 ? ' class="grp-l"' : '') + '><td>' + label + '<span class="desc">' + it.d + '</span></td>' + lvCells(p2v[it.k]) + '<td class="small">' + esc(notes['p2-' + it.k] || '') + '</td></tr>';
    }).join('');
    var pg3 = '<section class="a4 paf"><p><b>ส่วนที่ 2 ข้อตกลงในการพัฒนางานที่เสนอเป็นประเด็นท้าทายในการพัฒนาผลลัพธ์การเรียนรู้ของผู้เรียน (' + sg.p2Max + ' คะแนน)</b></p><div class="a4-scroll"><table class="tbl paf-t">' + thead + '<tbody>' + p2rows +
      '<tr class="paf-sumrow"><td colspan="6">รวมผลการประเมินทั้ง 2 ส่วน = ' + fix(c.total, 2) + ' คะแนน <span class="small">(ส่วนที่ 1 = ' + fix(c.p1, 2) + ' · ส่วนที่ 2 = ' + fix(c.p2, 2) + ' · ร้อยละ ' + fix(c.pct, 2) + ')</span></td></tr></tbody></table></div>' +
      pafSig(m, 'กรรมการผู้ประเมิน', true) + '</section>';
    function lines(t) { return '<div class="paf-lines">' + (t ? esc(t) : '') + '</div>'; }
    var pg4 = '<section class="a4 paf"><div class="paf-title"><b>สรุปข้อสังเกตเกี่ยวกับ จุดเด่น จุดที่ควรพัฒนา และข้อคิดเห็น</b><span>ผู้รับการประเมิน : ' + esc(s.name) + '</span></div>' +
      '<h4>1. จุดเด่น</h4>' + lines(d.strong) + '<h4>2. จุดที่ควรพัฒนา</h4>' + lines(d.improve) + '<h4>3. ข้อคิดเห็น</h4>' + lines(d.comment) + pafSig(m, 'กรรมการผู้ประเมิน', true) + '</section>';
    return pg1 + pg2 + pg3 + pg4;
  }
  function pForms() {
    var back = S.admin ? 'admin-committee' : (S.com ? 'committee' : 'pa');
    function bar(mid) {
      return '<div class="rep-bar"><a class="btn" href="#' + back + '">' + ic('left', 16) + ' กลับ</a><b>แบบ PA2 / PA3</b>' + (mid || '') + '<span class="sp"></span>' + (S.admin ? fySelect('fy-sel-f') : '') +
        '<button class="btn primary" data-act="print">' + ic('print', 16) + ' พิมพ์ / บันทึก PDF</button></div>';
    }
    if (!S.admin && !S.com) return bar() + '<div class="rep-wrap"><div class="card empty" style="max-width:560px">' + ic('lock', 20) + ' แบบประเมิน PA2 และแบบสรุป PA3 เปิดได้เฉพาะเจ้าของแฟ้มและคณะกรรมการ · <a href="#committee">เข้าสู่ระบบกรรมการ</a></div></div>';
    var fy = S.com ? S.com.committee.fy : S.fy, ms = comMembers();
    if (!ms) { needComList(fy); return bar() + '<div class="rep-wrap"><div class="card" style="max-width:560px;width:100%;display:flex;flex-direction:column;gap:10px" aria-busy="true"><div class="sk" style="height:24px;width:50%"></div><div class="sk" style="height:160px"></div>' + (S.comListErr ? '<div class="err">' + esc(S.comListErr) + ' <button class="btn sm" data-act="com-reload">ลองใหม่</button></div>' : '<span class="small muted">กำลังโหลดผลการประเมิน</span>') + '</div></div>'; }
    var mine = S.com ? ms.filter(function (m) { return m.id === S.com.committee.id; }) : ms;
    var opts = [['all', 'ทั้งชุด'], ['pa3', 'PA3 สรุป 3 คน']].concat(mine.map(function (m) { return [m.id, 'PA2 · ' + (S.admin ? 'คนที่ ' + (ms.indexOf(m) + 1) + ' ' : 'ของฉัน ') + m.name.split(' ')[0]]; }));
    var sel = S.formSel || 'all';
    if (!opts.some(function (o) { return o[0] === sel; })) sel = 'all';
    var seg = '<div class="seg" role="group" aria-label="เลือกแบบที่จะแสดง">' + opts.map(function (o) { return '<button type="button" data-act="form-sel" data-k="' + o[0] + '" class="' + (sel === o[0] ? 'on' : '') + '">' + esc(o[1]) + '</button>'; }).join('') + '</div>';
    var html = '';
    if (!ms.length) html = '<div class="card empty" style="max-width:560px">ปีงบ ' + fy + ' ยังไม่ได้กำหนดคณะกรรมการ เพิ่มได้ที่หน้า “คณะกรรมการและผลประเมิน”</div>';
    else {
      if (S.com && S.comDirty && sel !== 'pa3') html += '<div class="note warn-note" style="max-width:210mm;width:100%">' + ic('pen', 15) + ' มีคะแนนที่ยังไม่บันทึก แบบที่พิมพ์ใช้คะแนนที่บันทึกแล้วเท่านั้น <button class="btn sm" data-act="com-save">บันทึกร่างตอนนี้</button></div>';
      if (S.com && !S.com.allDone && (sel === 'all' || sel === 'pa3')) html += '<div class="note" style="max-width:210mm;width:100%">' + ic('lock', 15) + ' คะแนนของกรรมการท่านอื่นจะแสดงในแบบ PA3 เมื่อกรรมการส่งผลครบทุกคน</div>';
      mine.forEach(function (m) { if (sel === 'all' || sel === m.id) html += pa2Pages(m, fy); });
      if (sel === 'all' || sel === 'pa3') html += pa3Page(ms, fy);
    }
    return bar(seg) + '<div class="rep-wrap">' + html + '</div>';
  }

  /* ---------- หลังบ้าน: คณะกรรมการและผลประเมิน ---------- */
  function needComList(fy, force) {
    if (!S.admin || ((S.comList[fy] || S.comLoading[fy]) && !force)) return;
    S.comLoading[fy] = 1;
    api('listCommittee', { fy: fy }, { loader: false }, function (err, res) {
      S.comLoading[fy] = 0;
      if (err) { S.comListErr = err; toast('โหลดรายชื่อกรรมการไม่สำเร็จ: ' + err); return; }
      S.comListErr = ''; S.comList[res.fy] = res;
      var r = route(); if (S.fy === fy && (r === 'admin-committee' || r === 'pa-forms' || r === 'admin')) render();
    });
  }
  function comAdminCall(action, data, msg, cb) {
    api(action, data, { loader: 'กำลังบันทึก' }, function (err, res) {
      if (err) { var fe = $('f-err'); if (fe) fe.innerHTML = '<div class="err">' + esc(err) + '</div>'; else toast(err); return; }
      S.comList[res.fy] = res; closeModal(); render(); if (msg) toast(msg); if (cb) cb(res);
    });
  }
  function comText(m) {
    var s = st();
    return 'เรียน ' + m.name + '\nขอเชิญประเมินผลการพัฒนางานตามข้อตกลง (PA) ของ ' + s.name + ' ' + s.school + ' ปีงบประมาณ ' + S.fy +
      '\nเข้าระบบที่ ' + siteUrl() + '#committee\nรหัสกรรมการ: ' + m.code + (m.due ? '\nกรุณาส่งผลภายใน ' + thDateFull(m.due).replace('วันที่ ', '') : '') + '\n(รหัสนี้ใช้เฉพาะท่าน กรุณาอย่าส่งต่อ)';
  }
  function copyText(t, msg) {
    function fb() {
      var ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) { }
      document.body.removeChild(ta); toast(ok ? msg : 'คัดลอกไม่ได้ กรุณาเลือกข้อความแล้วคัดลอกเอง');
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function () { toast(msg); }, fb); else fb();
  }
  function comForm(m) {
    m = m || { id: '', name: '', pos: '', role: '', due: '' };
    var ms = comMembers() || [], hasChair = ms.some(function (x) { return x.role === 'chair' && x.id !== m.id; }), role = m.role || (hasChair ? 'member' : 'chair');
    S.comEdit = m.id;
    openModal(m.id ? 'แก้ไขกรรมการ' : 'เพิ่มกรรมการ ปีงบ ' + S.fy,
      '<div class="field"><label for="cf-name">ชื่อ–สกุล</label><input id="cf-name" class="inp" maxlength="120" value="' + esc(m.name) + '" placeholder="นายสมชาย ใจดี"></div>' +
      '<div class="field"><label for="cf-pos">ตำแหน่ง</label><input id="cf-pos" class="inp" maxlength="120" value="' + esc(m.pos) + '" placeholder="ผู้อำนวยการโรงเรียนบ้านละลม"></div>' +
      '<div class="grid2"><div class="field"><label for="cf-role">บทบาท</label><select id="cf-role" class="inp"><option value="chair"' + (role === 'chair' ? ' selected' : '') + (hasChair ? ' disabled' : '') + '>ประธานกรรมการ' + (hasChair ? ' (มีแล้ว)' : '') + '</option><option value="member"' + (role === 'member' ? ' selected' : '') + '>กรรมการ</option></select></div>' +
      '<div class="field"><label for="cf-due">ครบกำหนดส่งผล</label><input id="cf-due" type="date" class="inp" value="' + esc(m.due) + '"></div></div>' +
      (m.id ? '' : '<p class="small muted">บันทึกแล้วระบบจะออกรหัสกรรมการให้อัตโนมัติ ส่งรหัสให้กรรมการได้จากปุ่มคัดลอกหรือแชร์</p>') + '<div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="com-form-save">' + ic('check', 16) + ' บันทึก</button>');
  }
  function aCommittee() {
    var fy = S.fy, L = S.comList[fy];
    if (!L) {
      needComList(fy);
      return adminShell('admin-committee', 'คณะกรรมการและผลประเมิน ปีงบ ' + fy, 'กำลังโหลดข้อมูลจาก Google Sheets', '', '<div class="card" style="display:flex;flex-direction:column;gap:12px" aria-busy="true"><div class="sk" style="height:26px;width:40%"></div><div class="sk" style="height:120px"></div>' + (S.comListErr ? '<div class="err">' + esc(S.comListErr) + ' <button class="btn sm" data-act="com-reload">ลองใหม่</button></div>' : '') + '</div>');
    }
    var ms = comMembers(), rr = setRes(ms), sg = scoring(), nDone = ms.filter(function (m) { return m.status === 'submitted'; }).length, s = ensureDraft().s;
    var docs = docsOf(fy); if (!docs) needDocs(fy);
    var warn = '';
    if (docs && docs.pa && docs.pa.status !== 'ready') warn += '<div class="note warn-note">' + ic('file', 15) + ' แฟ้ม PA ปีงบ ' + fy + ' ยังไม่ได้ตั้งเป็น “พร้อมให้กรรมการประเมิน” <a href="#admin-pa">ไปที่แฟ้ม PA</a></div>';
    if (((D.settings || {}).docVis || {}).pa === 'private') warn += '<div class="note warn-note">' + ic('lock', 15) + ' ตั้งค่าให้แฟ้ม PA เป็น “ส่วนตัว” อยู่ กรรมการจะเปิดแฟ้มไม่ได้ <a href="#admin-settings">เปลี่ยนที่หน้าตั้งค่า</a></div>';
    if (ms.length && ms.length < 3) warn += '<div class="note">' + ic('users', 15) + ' แบบ PA3 ใช้กรรมการ 3 คน ตอนนี้มี ' + ms.length + ' คน</div>';
    var kpi = '<div class="grid4"><div class="kpi"><span class="l">กรรมการ</span><span class="v">' + ms.length + ' / 3</span><span class="small muted">' + (ms.some(function (m) { return m.role === 'chair'; }) ? 'มีประธานแล้ว' : 'ยังไม่มีประธาน') + '</span></div>' +
      '<div class="kpi' + (nDone < ms.length ? ' warn' : '') + '"><span class="l">ส่งผลแล้ว</span><span class="v">' + nDone + ' / ' + ms.length + '</span>' + prog(ms.length ? nDone / ms.length * 100 : 0, nDone === ms.length && ms.length ? 'good' : '') + '</div>' +
      '<div class="kpi"><span class="l">คะแนนเฉลี่ย</span><span class="v">' + (rr ? fix(rr.avg, 2) : '–') + '</span><span class="small muted">เต็ม ' + (sg.p1Max + sg.p2Max) + (rr ? ' · ต่ำสุดร้อยละ ' + fix(rr.minPct, 2) : '') + '</span></div>' +
      '<div class="kpi"><span class="l">ผลการประเมิน</span><span class="v" style="font-size:18px;margin-top:4px">' + resPill(rr) + '</span><span class="small muted">ทุกคนต้องให้ ≥ ร้อยละ ' + sg.passPct + '</span></div></div>';
    var cards = ms.map(function (m, i) {
      var c = m.data && m.status !== 'pending' ? paCalc(m.data) : null;
      return '<div class="card com-card"><div class="com-card-h"><span class="com-no">' + (i + 1) + '</span><div style="flex:1;min-width:0"><div class="row" style="gap:8px;justify-content:space-between"><span class="eyebrow">' + COM_ROLE[m.role] + '</span>' + comPill(m) + '</div><h3>' + esc(m.name) + '</h3><span class="small muted">' + esc(m.pos || '-') + '</span></div></div>' +
        '<div class="com-code-box"><span class="small muted">รหัสกรรมการ</span><b class="mono">' + esc(m.code) + '</b><span class="row" style="gap:4px"><button class="btn sm" data-act="com-copy" data-id="' + m.id + '">' + ic('copy', 14) + ' คัดลอกรหัส</button><button class="btn sm" data-act="com-share" data-id="' + m.id + '">' + ic('chat', 14) + ' ข้อความเชิญ</button></span></div>' +
        '<div class="com-meta small"><span>' + ic('cal', 13) + ' ' + (m.due ? 'ส่งภายใน ' + fd(m.due) + (m.status !== 'submitted' && daysLeft(m.due) < 0 ? ' <b style="color:var(--bad)">(เลยกำหนด)</b>' : '') : 'ไม่ได้กำหนดวันส่ง') + '</span><span>' + ic('user', 13) + ' ' + (m.lastLogin ? 'เข้าระบบล่าสุด ' + fdt(m.lastLogin) : 'ยังไม่เคยเข้าระบบ') + '</span>' + (c ? '<span>' + ic('chart', 13) + ' ' + (m.status === 'submitted' ? 'คะแนน ' : 'ร่าง ') + fix(c.total, 2) + ' (ร้อยละ ' + fix(c.pct, 1) + ')</span>' : '') + '</div>' +
        '<div class="row" style="gap:6px"><button class="btn sm" data-act="com-edit" data-id="' + m.id + '">' + ic('edit', 14) + ' แก้ไข</button><button class="btn sm" data-act="com-regen" data-id="' + m.id + '">' + ic('refresh', 14) + ' ออกรหัสใหม่</button>' + (m.status === 'submitted' ? '<button class="btn sm" data-act="com-unlock" data-id="' + m.id + '">' + ic('lock', 14) + ' เปิดให้แก้ไข</button>' : '') + '<button class="btn sm danger" data-act="com-del" data-id="' + m.id + '">' + ic('trash', 14) + ' ลบ</button></div></div>';
    }).join('');
    var addBtn = ms.length < 3 ? '<button class="btn primary" data-act="com-new">' + ic('plus', 16) + ' เพิ่มกรรมการ</button>' : '';
    var res = ms.length ? '<div class="card"><div class="sec-h"><h3>ผลการประเมินรายกรรมการ</h3><a class="btn sm" href="#pa-forms">' + ic('print', 14) + ' พิมพ์ PA2 / PA3</a></div><div class="tbl-wrap"><table class="tbl"><thead><tr><th>กรรมการ</th><th>สถานะ</th><th>ภาระงาน</th><th class="r">ส่วนที่ 1 (' + sg.p1Max + ')</th><th class="r">ส่วนที่ 2 (' + sg.p2Max + ')</th><th class="r">รวม</th><th class="r">ร้อยละ</th><th>ผล</th></tr></thead><tbody>' +
      ms.map(function (m) {
        var ok = m.status === 'submitted', c = ok ? paCalc(m.data) : null;
        return '<tr><td><b>' + esc(m.name) + '</b><br><span class="small muted">' + COM_ROLE[m.role] + '</span></td><td>' + comPill(m) + '</td><td>' + (ok ? (m.data.load === 'ok' ? 'ตามที่กำหนด' : '<span style="color:var(--bad)">ไม่ตามที่กำหนด</span>') : '–') + '</td>' +
          '<td class="r num">' + (c ? fix(c.p1, 2) : '–') + '</td><td class="r num">' + (c ? fix(c.p2, 2) : '–') + '</td><td class="r num"><b>' + (c ? fix(c.total, 2) : '–') + '</b></td><td class="r num">' + (c ? fix(c.pct, 2) : '–') + '</td><td>' + (c ? (c.pass ? '<span class="pill good">ผ่าน</span>' : '<span class="pill bad">ไม่ผ่าน</span>') : '') + '</td></tr>';
      }).join('') + (rr ? '<tr class="sum"><td colspan="5">เฉลี่ยจากกรรมการที่ส่งแล้ว ' + rr.n + ' คน</td><td class="r num"><b>' + fix(rr.avg, 2) + '</b></td><td></td><td>' + resPill(rr) + '</td></tr>' : '') + '</tbody></table></div>' +
      (rr && rr.loadBad ? '<p class="small" style="color:var(--bad);margin-top:8px">มีกรรมการเห็นว่าภาระงานไม่เป็นไปตามที่ ก.ค.ศ. กำหนด</p>' : '') +
      '<p class="small muted" style="margin-top:8px">เกณฑ์ PA3: ผ่านเมื่อคะแนนจากกรรมการ<b>แต่ละคน</b>ไม่ต่ำกว่าร้อยละ ' + sg.passPct + ' · ผลชั่วคราวจนกว่ากรรมการจะส่งครบ 3 คน · ลายมือชื่อที่ลงไว้จะแสดงในแบบที่พิมพ์</p></div>' : '';
    function nIn(k, label, min, max) { return '<div class="field"><label for="b-' + k + '">' + label + '</label><input id="b-' + k + '" type="number" min="' + min + '" max="' + max + '" class="inp" data-b="s.' + k + '" value="' + esc(s[k] === undefined || s[k] === '' ? ({ p1Max: 60, p2Max: 40, passPct: 70 })[k] : s[k]) + '"></div>'; }
    var setCard = '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>ค่าที่ใช้ในแบบ PA2 / PA3</h3><div class="grid3">' + nIn('p1Max', 'คะแนนเต็มส่วนที่ 1', 1, 100) + nIn('p2Max', 'คะแนนเต็มส่วนที่ 2', 1, 100) + nIn('passPct', 'เกณฑ์ผ่าน (ร้อยละ)', 1, 100) + '</div>' +
      '<div class="grid3"><div class="field"><label for="b-acad">วิทยฐานะ (กำหนดระดับที่คาดหวัง)</label><select id="b-acad" class="inp" data-b="s.acad">' + RANKS.map(function (o) { return '<option value="' + esc(o[0]) + '"' + ((s.acad || '') === o[0] ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="b-rank">รับเงินเดือนในอันดับ</label><input id="b-rank" class="inp" data-b="s.rank" maxlength="40" value="' + esc(s.rank || '') + '" placeholder="คศ.1"></div>' +
      '<div class="field"><label for="b-salary">อัตราเงินเดือน (บาท)</label><input id="b-salary" class="inp" data-b="s.salary" inputmode="numeric" maxlength="12" value="' + esc(s.salary || '') + '" placeholder="25,140"></div></div>' +
      '<span class="hint">ระดับที่คาดหวังตอนนี้: <b>' + esc(EXP_LV[s.acad || ''] || EXP_LV['']) + '</b> · อันดับและเงินเดือนแสดงเฉพาะในแบบที่พิมพ์ ไม่แสดงในหน้าสาธารณะ · กดบันทึกที่แถบด้านบน</span></div>';
    return adminShell('admin-committee', 'คณะกรรมการและผลประเมิน ปีงบ ' + fy, 'กรรมการ 3 คนต่อปีงบ เข้าระบบด้วยรหัส ให้คะแนนแบบ PA2 ลงลายมือชื่อ แล้วสรุปเป็นแบบ PA3',
      '<button class="btn" data-act="com-reload">' + ic('refresh', 16) + ' โหลดใหม่</button><a class="btn" href="#pa-forms">' + ic('print', 16) + ' แบบ PA2 / PA3</a>' + addBtn,
      warn + kpi + '<div class="note" style="margin-top:14px">' + ic('link', 15) + ' กรรมการเข้าระบบที่ <span class="mono">' + esc(siteUrl()) + '#committee</span> แล้วใส่รหัสของตนเอง · ออกรหัสใหม่แล้วรหัสเดิมและการเข้าระบบที่ค้างอยู่จะใช้ไม่ได้ทันที</div>' +
      '<div class="com-grid">' + (cards || '<div class="card empty">ยังไม่มีกรรมการของปีงบ ' + fy + ' กด “เพิ่มกรรมการ” เพื่อเริ่ม</div>') + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:16px;margin-top:16px">' + res + setCard + '</div>');
  }
  /** รายการที่ควรทำในแดชบอร์ด */
  function comTodo() {
    var L = S.comList[S.fy];
    if (!L) { needComList(S.fy); return ''; }
    var ms = comMembers(), n = ms.filter(function (m) { return m.status === 'submitted'; }).length;
    function t(dot, msg) { return '<a class="todo" href="#admin-committee"><span class="dot ' + dot + '"></span><span style="flex:1">' + msg + '</span>' + ic('chev', 14) + '</a>'; }
    if (!ms.length) return t('warn', 'ตั้งคณะกรรมการประเมิน PA ปีงบ ' + S.fy);
    var o = ms.length < 3 ? t('warn', 'กรรมการปีงบ ' + S.fy + ' ยังไม่ครบ 3 คน (มี ' + ms.length + ' คน)') : '';
    if (n < ms.length) o += t('warn', 'กรรมการส่งผลแล้ว ' + n + ' จาก ' + ms.length + ' คน');
    return o;
  }

  /* ---------- เหตุการณ์ ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act'), k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), m = id ? findBy(comMembers() || [], 'id', id) : null;
    switch (act) {
      case 'print': window.print(); break;
      case 'form-sel': S.formSel = k; render(); break;
      case 'pa-tab-go': S.paTab = k; location.hash = 'pa'; break;
      case 'com-logout': comLogout(); break;
      case 'com-save': comSave(false); break;
      case 'com-submit': if (S.comDirty) comSave(true); openSubmit(); break;
      case 'com-send': comSend(); break;
      case 'sig-clear': initSignPad(); break;
      case 'ev-list': evList(k); break;
      case 'com-reload': S.comListErr = ''; needComList(S.fy, true); break;
      case 'com-new': comForm(); break;
      case 'com-edit': if (m) comForm(m); break;
      case 'com-form-save':
        var nm = $('cf-name').value.trim();
        if (!nm) { $('f-err').innerHTML = '<div class="err">กรุณาใส่ชื่อกรรมการ</div>'; break; }
        comAdminCall('saveCommittee', { fy: S.fy, item: { id: S.comEdit || '', name: nm, pos: $('cf-pos').value.trim(), role: $('cf-role').value, due: $('cf-due').value } }, S.comEdit ? 'บันทึกแล้ว' : 'เพิ่มกรรมการแล้ว ส่งรหัสให้กรรมการได้จากปุ่มคัดลอก');
        break;
      case 'com-copy': if (m) copyText(m.code, 'คัดลอกรหัสของ ' + m.name + ' แล้ว'); break;
      case 'com-share':
        if (!m) break;
        var txt2 = comText(m);
        if (navigator.share) navigator.share({ title: 'เชิญประเมิน PA', text: txt2 }).catch(function () { });
        else copyText(txt2, 'คัดลอกข้อความเชิญแล้ว วางในแชตได้เลย');
        break;
      case 'com-regen': if (m) confirmBox('ออกรหัสใหม่ให้ ' + esc(m.name) + '? รหัสเดิมและการเข้าระบบที่ค้างอยู่จะใช้ไม่ได้ทันที (คะแนนที่บันทึกไว้ไม่หาย)', 'ออกรหัสใหม่', function () { comAdminCall('regenCode', { id: m.id }, 'ออกรหัสใหม่แล้ว อย่าลืมส่งรหัสใหม่ให้กรรมการ'); }); break;
      case 'com-unlock': if (m) confirmBox('เปิดให้ ' + esc(m.name) + ' แก้ไขผลการประเมิน? สถานะจะกลับเป็นร่าง ลายมือชื่อเดิมจะถูกลบ และกรรมการต้องกดส่งใหม่', 'เปิดให้แก้ไข', function () { comAdminCall('unlockScore', { id: m.id }, 'เปิดให้แก้ไขแล้ว'); }); break;
      case 'com-del': if (m) confirmBox('ลบ ' + esc(m.name) + ' ออกจากคณะกรรมการ?' + (m.status === 'submitted' ? ' <b>กรรมการคนนี้ส่งผลแล้ว คะแนนและลายมือชื่อจะถูกลบด้วย</b>' : ''), 'ลบกรรมการ', function () { comAdminCall('deleteCommittee', { id: m.id, force: true }, 'ลบแล้ว'); }, true); break;
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target, kind = t.getAttribute && t.getAttribute('data-sc');
    if (!kind || !S.comDraft || (S.com && S.com.score.status === 'submitted')) return;
    if (kind === 'load') S.comDraft.load = t.value;
    else { S.comDraft[kind] = S.comDraft[kind] || {}; S.comDraft[kind][t.getAttribute('data-k')] = +t.value; }
    comTouch();
  });
  document.addEventListener('input', function (e) {
    var t = e.target; if (!t.getAttribute || !S.comDraft) return;
    var nk = t.getAttribute('data-note'), ck = t.getAttribute('data-ctext');
    if (nk) { S.comDraft.notes = S.comDraft.notes || {}; S.comDraft.notes[nk] = t.value; comTouch(); }
    if (ck) { S.comDraft[ck] = t.value; comTouch(); }
  });
  document.addEventListener('submit', function (e) { if (e.target.id === 'com-login-form') { e.preventDefault(); doComLogin(); } });
  window.addEventListener('beforeunload', function (e) { if (S.comDirty) { e.preventDefault(); e.returnValue = ''; } });
  window.addEventListener('pagehide', function () { if (S.comDirty) comSave(true); });


  /* =====================================================================
     เฟส 5: ประเมินเพื่อเลื่อนเงินเดือน (ปีงบละ 2 รอบ) · แบบประเมินความพึงพอใจ (ตอบผ่าน QR)
     ===================================================================== */
  var SAL_LEVELS = ['ดีเด่น', 'ดีมาก', 'ดี', 'พอใช้', 'ต้องปรับปรุง'];
  var SAL_ST = { draft: ['ประเมินตนเอง (ร่าง)', 'off'], sent: ['ส่งผู้บริหารแล้ว', 'warn'], done: ['ได้รับผลแล้ว', 'good'] };
  var SAL_DEF = [
    { k: 'a1', g: 'a', label: 'ผลการปฏิบัติงานตามมาตรฐานตำแหน่ง', max: 40 }, { k: 'a2', g: 'a', label: 'ผลที่เกิดกับผู้เรียน', max: 20 }, { k: 'a3', g: 'a', label: 'งานที่ได้รับมอบหมายเพิ่มเติม', max: 10 },
    { k: 'b1', g: 'b', label: 'การรักษาวินัย', max: 10 }, { k: 'b2', g: 'b', label: 'การปฏิบัติตนตามคุณธรรม จริยธรรม', max: 10 }, { k: 'b3', g: 'b', label: 'การปฏิบัติตนตามจรรยาบรรณวิชาชีพ', max: 10 }
  ];
  var SAL_G = { a: 'องค์ประกอบที่ 1 ผลสัมฤทธิ์ของงาน', b: 'องค์ประกอบที่ 2 พฤติกรรมการปฏิบัติงาน' };
  var SV_ROLE = { student: 'นักเรียน', parent: 'ผู้ปกครอง', teacher: 'ครู/บุคลากร' };
  var SV_CLS = ['ป.1', 'ป.2', 'ป.3', 'ป.4', 'ป.5', 'ป.6', 'ม.1', 'ม.2', 'ม.3'];
  var SV_DEF = ['ครูเตรียมการสอนมาอย่างดีและอธิบายเข้าใจง่าย', 'ครูใช้สื่อหรือเทคโนโลยีที่ช่วยให้เรียนรู้ได้ดีขึ้น', 'ครูเปิดโอกาสให้ซักถามและแสดงความคิดเห็น', 'ครูวัดผลอย่างยุติธรรมและแจ้งผลชัดเจน', 'ครูเอาใจใส่และช่วยเหลือนักเรียนเป็นรายบุคคล', 'ครูตรงต่อเวลาและเป็นแบบอย่างที่ดี', 'ความพึงพอใจโดยรวมต่อการเรียนวิชานี้'];
  S.sal = {}; S.salDraft = null; S.salRound = 0; S.sv = null; S.svSel = ''; S.svAll = false; S.svPub = null; S.svDone = null;

  /* ---------- QR (สร้างในเครื่อง ไม่ต้องพึ่งบริการภายนอก) ---------- */
  function qrSvg(text, size, label) {
    var q = qrcode(0, 'M'); q.addData(text); q.make();
    var n = q.getModuleCount(), d = '';
    for (var r = 0; r < n; r++) { var c = 0; while (c < n) { if (q.isDark(r, c)) { var s = c; while (c < n && q.isDark(r, c)) c++; d += 'M' + s + ' ' + r + 'h' + (c - s) + 'v1h-' + (c - s) + 'z'; } else c++; } }
    return '<svg class="qrc" viewBox="-3 -3 ' + (n + 6) + ' ' + (n + 6) + '" width="' + size + '" height="' + size + '" role="img" aria-label="' + esc(label || 'QR code') + '" shape-rendering="crispEdges"><rect x="-3" y="-3" width="' + (n + 6) + '" height="' + (n + 6) + '" fill="#fff"/><path d="' + d + '" fill="#111"/></svg>';
  }
  function svUrl() { return siteUrl() + '#survey'; }
  function thPeriod(fy, r) { var g = roundRange(fy, r); return thDateFull(g[0]).replace('วันที่ ', '') + ' ถึง ' + thDateFull(g[1]).replace('วันที่ ', ''); }
  function roundNow() { var d = new Date(), m = d.getMonth() + 1; return { fy: fyNow(d), r: (m >= 10 || m <= 3) ? 1 : 2 }; }

  /* =====================================================================
     1) ประเมินเพื่อเลื่อนเงินเดือน
     ===================================================================== */
  function salCalc(items, sc) {
    var t = 0, max = 0, g = { a: [0, 0], b: [0, 0] };
    items.forEach(function (it) { var v = +sc[it.k] || 0; t += v; max += it.max; g[it.g][0] += v; g[it.g][1] += it.max; });
    var pct = max ? t / max * 100 : 0;
    return { total: t, max: max, pct: pct, g: g, level: pct >= 90 ? 'ดีเด่น' : pct >= 80 ? 'ดีมาก' : pct >= 70 ? 'ดี' : pct >= 60 ? 'พอใช้' : 'ต้องปรับปรุง' };
  }
  function levelCls(lv) { return { 'ดีเด่น': 'good', 'ดีมาก': 'good', 'ดี': 'info', 'พอใช้': 'warn', 'ต้องปรับปรุง': 'bad' }[lv] || 'off'; }
  function salKey() { if (!S.salRound) S.salRound = S.fy === roundNow().fy ? roundNow().r : 1; return S.fy + '-' + S.salRound; }
  function needSal(force) {
    var k = salKey(); if ((S.sal[k] && !force) || S.salLoading === k) return;
    S.salLoading = k;
    api('salaryGet', { fy: S.fy, round: S.salRound }, { loader: false }, function (err, res) {
      S.salLoading = '';
      if (err) { S.salErr = err; toast('โหลดแบบเลื่อนเงินเดือนไม่สำเร็จ: ' + err); render(); return; }
      S.salErr = ''; S.sal[res.fy + '-' + res.round] = res; if (S.salDraft && S.salDraft.key === res.fy + '-' + res.round && !S.salDraft.dirty) S.salDraft = null;
      if (route() === 'admin-salary' || route() === 'salary-print') render();
    });
  }
  function salDraft() {
    var k = salKey(), res = S.sal[k]; if (!res) return null;
    if (!S.salDraft || S.salDraft.key !== k) {
      var rec = res.rec;
      S.salDraft = { key: k, fy: res.fy, round: res.round, items: rec ? rec.items : res.items, scores: clone(rec ? rec.scores : {}), note: rec ? rec.note : '', status: rec ? rec.status : 'draft', official: clone(rec ? rec.official : { score: '', level: '', raise: '', date: '', note: '' }), useNew: false, dirty: false };
    }
    return S.salDraft;
  }
  function salSumHtml() {
    var d = S.salDraft; if (!d) return '';
    var c = salCalc(d.items, d.scores), res = S.sal[d.key];
    return '<span class="eyebrow">สรุปผลประเมินตนเอง</span><div class="row" style="align-items:baseline;gap:6px;margin:6px 0 10px"><span class="sum-big">' + fix(c.total, 2) + '</span><span class="muted">/ ' + c.max + '</span></div>' +
      ['a', 'b'].filter(function (g) { return c.g[g][1]; }).map(function (g) { return '<div class="sum-line"><span>' + SAL_G[g].replace(/^องค์ประกอบที่ \d /, '') + '</span><b class="num">' + fix(c.g[g][0], 2) + ' / ' + c.g[g][1] + '</b></div>'; }).join('') +
      '<div class="sum-line"><span>คิดเป็นร้อยละ</span><b class="num">' + fix(c.pct, 2) + '</b></div><div style="margin:10px 0"><span class="pill ' + levelCls(c.level) + '">ระดับ ' + c.level + '</span></div>' +
      (d.official.score !== '' && d.official.score != null ? '<div class="sum-line"><span>ผลจากผู้บริหาร</span><b class="num">' + fix(+d.official.score, 2) + (d.official.level ? ' · ' + esc(d.official.level) : '') + '</b></div>' : '') +
      (d.official.raise !== '' && d.official.raise != null ? '<div class="sum-line"><span>เลื่อนเงินเดือน</span><b class="num">ร้อยละ ' + fix(+d.official.raise, 2) + '</b></div>' : '') +
      '<p class="small muted" style="margin-top:8px">ดีเด่น 90–100 · ดีมาก 80–89 · ดี 70–79 · พอใช้ 60–69 · ต้องปรับปรุง ต่ำกว่า 60 (คิดจากร้อยละ)</p>' +
      (res && res.list.length ? '<h4 style="margin-top:12px">ทุกรอบที่บันทึกไว้</h4><div class="tbl-wrap" style="margin-top:6px"><table class="tbl"><tbody>' + res.list.map(function (h) { return '<tr' + (h.id === 'sal-' + d.fy + '-' + d.round ? ' class="on"' : '') + '><td class="small">' + h.fy + ' รอบ ' + h.round + '</td><td class="r num">' + fix(h.total, 1) + '</td><td class="small">' + esc(h.official && h.official.raise !== '' && h.official.raise != null ? 'เลื่อน ' + h.official.raise + '%' : h.level) + '</td></tr>'; }).join('') + '</tbody></table></div>' : '');
  }
  function renderSalSum() { var el = $('sal-sum'); if (el) el.innerHTML = salSumHtml(); }
  function aSalary() {
    var k = salKey(), res = S.sal[k];
    var seg = '<div class="seg" role="group" aria-label="รอบการประเมิน">' + [1, 2].map(function (r) { return '<button type="button" data-act="sal-round" data-k="' + r + '" class="' + (S.salRound === r ? 'on' : '') + '">รอบ ' + r + ' (' + (r === 1 ? '1 ต.ค. – 31 มี.ค.' : '1 เม.ย. – 30 ก.ย.') + ')</button>'; }).join('') + '</div>';
    if (!res) { needSal(); return adminShell('admin-salary', 'ประเมินเพื่อเลื่อนเงินเดือน ปีงบ ' + S.fy, 'ปีงบละ 2 รอบ · ข้อมูลส่วนนี้เห็นเฉพาะเจ้าของแฟ้ม', seg, '<div class="card" aria-busy="true" style="display:flex;flex-direction:column;gap:12px"><div class="sk" style="height:26px;width:40%"></div><div class="sk" style="height:140px"></div>' + (S.salErr ? '<div class="err">' + esc(S.salErr) + ' <button class="btn sm" data-act="sal-reload">ลองใหม่</button></div>' : '') + '</div>'); }
    var d = salDraft(), g = roundRange(S.fy, S.salRound), c = C();
    var works = c.works.filter(function (w) { return w.date >= g[0] && w.date <= g[1]; }).length, awards = c.awards.filter(function (a) { return a.date >= g[0] && a.date <= g[1]; }), hrs = awards.reduce(function (t, a) { return t + (+a.hours || 0); }, 0);
    var itemsChanged = res.rec && JSON.stringify(res.rec.items) !== JSON.stringify(res.items) && !d.useNew;
    function row(it, i) {
      var v = d.scores[it.k];
      return '<div class="srow sal-row"><span class="code">' + (i + 1) + '</span><div><div>' + esc(it.label) + '</div>' + (i === 0 && it.g === 'a' ? '<button class="btn sm" style="margin-top:4px;padding:2px 8px" data-act="sal-pa">' + ic('link', 14) + ' เติมจากผล PA</button>' : '') + '</div><div class="row" style="gap:6px;flex-wrap:nowrap"><input type="number" class="inp num" style="text-align:right;width:92px" min="0" max="' + it.max + '" step="0.5" data-sal="' + it.k + '" value="' + (v === undefined || v === '' ? '' : v) + '" aria-label="' + esc(it.label) + ' คะแนนเต็ม ' + it.max + '"><span class="small muted">/ ' + it.max + '</span></div></div>';
    }
    var n = 0, groups = ['a', 'b'].map(function (gk) {
      var its = d.items.filter(function (it) { return it.g === gk; }); if (!its.length) return '';
      var mx = its.reduce(function (t, it) { return t + it.max; }, 0);
      return '<div class="card"><span class="eyebrow">' + SAL_G[gk].split(' ')[0] + ' ' + SAL_G[gk].split(' ')[1] + '</span><h3>' + SAL_G[gk].replace(/^องค์ประกอบที่ \d /, '') + ' (' + mx + ' คะแนน)</h3>' + its.map(function (it) { return row(it, n++); }).join('') + '</div>';
    }).join('');
    var stSeg = '<div class="seg" role="group" aria-label="สถานะ">' + Object.keys(SAL_ST).map(function (s) { return '<button type="button" data-act="sal-status" data-k="' + s + '" class="' + (d.status === s ? 'on' : '') + '">' + SAL_ST[s][0] + '</button>'; }).join('') + '</div>';
    var o = d.official;
    var off = '<div class="card" style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">บันทึกหลังผู้บริหารแจ้งผล</span><h3>ผลการประเมินและการเลื่อนเงินเดือน</h3><div class="grid3">' +
      '<div class="field"><label for="so-score">คะแนนที่ได้รับ (เต็ม 100)</label><input id="so-score" type="number" min="0" max="100" step="0.01" class="inp num" data-salo="score" value="' + esc(o.score) + '"></div>' +
      '<div class="field"><label for="so-level">ระดับผลการประเมิน</label><select id="so-level" class="inp" data-salo="level"><option value="">ยังไม่ทราบ</option>' + SAL_LEVELS.map(function (l) { return '<option' + (o.level === l ? ' selected' : '') + '>' + l + '</option>'; }).join('') + '</select></div>' +
      '<div class="field"><label for="so-raise">ได้เลื่อนร้อยละ</label><input id="so-raise" type="number" min="0" max="10" step="0.01" class="inp num" data-salo="raise" value="' + esc(o.raise) + '" placeholder="เช่น 3.5"></div></div>' +
      '<div class="grid2"><div class="field"><label for="so-date">วันที่มีผล</label><input id="so-date" type="date" class="inp" data-salo="date" value="' + esc(o.date) + '"></div><div class="field"><label for="so-note">หมายเหตุ</label><input id="so-note" class="inp" maxlength="500" data-salo="note" value="' + esc(o.note) + '" placeholder="เช่น เลขที่คำสั่ง"></div></div></div>';
    return adminShell('admin-salary', 'ประเมินเพื่อเลื่อนเงินเดือน ปีงบ ' + S.fy, 'รอบที่ ' + S.salRound + ' · ' + thPeriod(S.fy, S.salRound) + ' · ข้อมูลส่วนนี้เห็นเฉพาะเจ้าของแฟ้ม',
      seg + '<button class="btn" data-act="sal-items">' + ic('gear', 16) + ' ปรับหัวข้อ</button><a class="btn" href="#salary-print">' + ic('print', 16) + ' พิมพ์</a><button class="btn primary" data-act="sal-save">' + ic('check', 16) + ' บันทึก</button>',
      docSaveBar(d.dirty, 'sal') +
      '<div class="note">' + ic('folder', 15) + ' ในรอบนี้มีผลงาน ' + works + ' ชิ้น · รางวัล/อบรม ' + awards.length + ' รายการ (' + hrs + ' ชม.) ใช้อ้างอิงได้ · หัวข้อและคะแนนเต็มปรับให้ตรงกับแบบที่ สพป. ใช้ได้ที่ปุ่ม “ปรับหัวข้อ”</div>' +
      (itemsChanged ? '<div class="note warn-note">' + ic('gear', 15) + ' รอบนี้บันทึกด้วยหัวข้อชุดเดิม คะแนนจึงยังคิดตามชุดเดิม <button class="btn sm" data-act="sal-newitems">เปลี่ยนเป็นหัวข้อชุดใหม่</button></div>' : '') +
      '<div class="row" style="margin:14px 0 4px;gap:10px"><b class="small">สถานะ</b>' + stSeg + '</div>' +
      '<div class="score-layout" style="margin-top:12px"><div style="display:flex;flex-direction:column;gap:14px">' + groups +
        '<div class="card"><div class="field"><label for="sal-note">หลักฐานอ้างอิง / หมายเหตุ</label><textarea id="sal-note" class="inp" rows="3" maxlength="2000" data-salnote="1" placeholder="เช่น ผลงานและรางวัลที่ใช้ประกอบรอบนี้">' + esc(d.note) + '</textarea></div></div>' + off + '</div>' +
        '<aside class="card raised sticky" id="sal-sum">' + salSumHtml() + '</aside></div>');
  }
  function salSave(cb) {
    var d = S.salDraft; if (!d) return;
    api('salarySave', { fy: d.fy, round: d.round, scores: d.scores, note: d.note, status: d.status, official: d.official, useNewItems: d.useNew }, { loader: 'กำลังบันทึก' }, function (err, res) {
      if (err) { toast(err); return; }
      S.sal[res.fy + '-' + res.round] = res; S.salDraft = null; if (D.admin && D.admin.evalSum) D.admin.evalSum.salary = res.list.slice(0, 6);
      render(); toast('บันทึกแบบประเมินเลื่อนเงินเดือนแล้ว'); if (cb) cb();
    });
  }
  function salTouch() { markDocDirty(S.salDraft, 'sal'); renderSalSum(); }
  function salItemsForm() {
    var items = (S.sal[salKey()] || {}).items || SAL_DEF;
    S.salItemsEdit = clone(items);
    openModal('หัวข้อการประเมินเพื่อเลื่อนเงินเดือน', '<div id="sal-items-box">' + salItemsRows() + '</div><div class="row" style="margin-top:10px"><button class="btn sm" data-act="sal-it-add">' + ic('plus', 14) + ' เพิ่มหัวข้อ</button><button class="btn sm" data-act="sal-it-reset">ใช้ชุดเริ่มต้น</button></div>' +
      '<p class="small muted" style="margin-top:10px">ใช้กับรอบที่ยังไม่เคยบันทึก รอบที่บันทึกแล้วยังคิดคะแนนตามหัวข้อเดิม จนกว่าจะกด “เปลี่ยนเป็นหัวข้อชุดใหม่”</p><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="sal-it-save">' + ic('check', 16) + ' บันทึกหัวข้อ</button>', true);
  }
  function salItemsRows() {
    var L = S.salItemsEdit, tot = L.reduce(function (t, it) { return t + (+it.max || 0); }, 0);
    return L.map(function (it, i) {
      return '<div class="sal-it"><select class="inp" data-salit="' + i + ':g" aria-label="องค์ประกอบ ข้อ ' + (i + 1) + '"><option value="a"' + (it.g === 'a' ? ' selected' : '') + '>ผลสัมฤทธิ์</option><option value="b"' + (it.g === 'b' ? ' selected' : '') + '>พฤติกรรม</option></select><input class="inp" data-salit="' + i + ':label" value="' + esc(it.label) + '" maxlength="200" aria-label="หัวข้อ ข้อ ' + (i + 1) + '"><input class="inp num" type="number" min="1" max="100" step="0.5" data-salit="' + i + ':max" value="' + it.max + '" aria-label="คะแนนเต็ม ข้อ ' + (i + 1) + '"><button class="btn icon sm danger" data-act="sal-it-del" data-i="' + i + '" aria-label="ลบหัวข้อ ' + (i + 1) + '">' + ic('trash', 14) + '</button></div>';
    }).join('') + '<p class="small ' + (tot === 100 ? 'muted' : 'warn-t') + '" style="margin-top:6px">คะแนนเต็มรวม ' + tot + (tot === 100 ? '' : ' (แบบส่วนใหญ่ใช้ 100 คะแนน)') + '</p>';
  }
  function salaryPrint() {
    var bar = '<div class="rep-bar"><a class="btn" href="#admin-salary">' + ic('left', 16) + ' กลับ</a><b>แบบประเมินตนเองเพื่อเลื่อนเงินเดือน</b><span class="sp"></span><button class="btn primary" data-act="print">' + ic('print', 16) + ' พิมพ์ / บันทึก PDF</button></div>';
    if (!S.admin) return bar + '<div class="rep-wrap"><div class="card empty" style="max-width:520px">' + ic('lock', 18) + ' เปิดได้เฉพาะเจ้าของแฟ้ม <a href="#login">เข้าสู่ระบบ</a></div></div>';
    var res = S.sal[salKey()]; if (!res) { needSal(); return bar + '<div class="rep-wrap"><div class="sk" style="width:210mm;max-width:100%;height:300px"></div></div>'; }
    var d = salDraft(), c = salCalc(d.items, d.scores), s = st(), o = d.official, n = 0;
    var rows = ['a', 'b'].map(function (gk) {
      var its = d.items.filter(function (it) { return it.g === gk; }); if (!its.length) return '';
      return '<tr class="grp"><td colspan="3">' + SAL_G[gk] + '</td><td class="r num">' + fix(c.g[gk][0], 2) + '</td></tr>' + its.map(function (it) { n++; var v = d.scores[it.k]; return '<tr><td class="c">' + n + '</td><td>' + esc(it.label) + '</td><td class="r num">' + it.max + '</td><td class="r num">' + (v === undefined || v === '' ? '' : fix(+v, 2)) + '</td></tr>'; }).join('');
    }).join('');
    function sig(name, role) { return '<div class="paf-sig"><div class="paf-sl"><span>(ลงชื่อ)</span><span class="ln"></span><span>' + role + '</span></div><div>(' + (name ? esc(name) : '..................................................') + ')</div><div>' + thDateFull('') + '</div></div>'; }
    return bar + '<div class="rep-wrap"><section class="a4 paf"><div class="paf-top"><span></span><span>ปีงบประมาณ ' + d.fy + ' รอบที่ ' + d.round + '</span></div>' +
      '<div class="paf-title"><b>แบบสรุปผลการประเมินตนเองเพื่อประกอบการพิจารณาเลื่อนเงินเดือน</b><b>ข้าราชการครูและบุคลากรทางการศึกษา ตำแหน่ง ' + esc(s.position || 'ครู') + '</b><span>รอบการประเมิน ' + thPeriod(d.fy, d.round) + '</span></div>' + pafInfo() +
      '<div class="a4-scroll"><table class="tbl paf-t"><thead><tr><th style="width:40px">ข้อ</th><th>รายการประเมิน</th><th style="width:80px">คะแนนเต็ม</th><th style="width:96px">ประเมินตนเอง</th></tr></thead><tbody>' + rows +
      '<tr class="paf-sumrow"><td colspan="2" class="c">รวม</td><td class="r num">' + c.max + '</td><td class="r num">' + fix(c.total, 2) + '</td></tr></tbody></table></div>' +
      '<p><b>สรุประดับผลการประเมินตนเอง</b> &nbsp; ' + SAL_LEVELS.map(function (l) { return pafCb(c.level === l) + l; }).join(' &nbsp; ') + ' <span class="small">(ร้อยละ ' + fix(c.pct, 2) + ')</span></p>' +
      (o.score !== '' && o.score != null || o.level || (o.raise !== '' && o.raise != null) ? '<p><b>ผลจากผู้บังคับบัญชา</b> &nbsp; ' + (o.score !== '' && o.score != null ? 'คะแนน ' + fix(+o.score, 2) + ' ' : '') + (o.level ? 'ระดับ' + esc(o.level) + ' ' : '') + (o.raise !== '' && o.raise != null ? '· เลื่อนเงินเดือนร้อยละ ' + fix(+o.raise, 2) : '') + (o.date ? ' · มีผล ' + thDateFull(o.date).replace('วันที่ ', '') : '') + (o.note ? ' · ' + esc(o.note) : '') + '</p>' : '') +
      '<h4>หลักฐานอ้างอิง / หมายเหตุ</h4><div class="paf-lines" style="min-height:104px">' + esc(d.note) + '</div>' +
      '<div class="paf-sigs2" style="margin-top:6px">' + sig(s.name, 'ผู้รับการประเมิน') + sig('', 'ผู้บังคับบัญชา/ผู้ประเมิน') + '</div>' +
      '</section></div>';
  }

  /* =====================================================================
     2) แบบประเมินความพึงพอใจ
     ===================================================================== */
  function svLevel(v) { return v >= 4.51 ? 'มากที่สุด' : v >= 3.51 ? 'มาก' : v >= 2.51 ? 'ปานกลาง' : v >= 1.51 ? 'น้อย' : v > 0 ? 'น้อยที่สุด' : '–'; }
  function svDev() { try { var v = localStorage.getItem('sv-dev'); if (!v) { v = 'd' + Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem('sv-dev', v); } return v; } catch (e) { return ''; } }
  function svBars(items, per, max) {
    max = max || 5;
    return '<div class="hbars" role="list">' + items.map(function (t, i) { var v = per[i] || 0; return '<div class="hb" role="listitem" title="' + esc((i + 1) + '. ' + t + ' · ' + fix(v, 2) + ' จาก ' + max) + '"><span class="hb-l">' + (i + 1) + '. ' + esc(t) + '</span><span class="hb-t"><i style="width:' + (v / max * 100) + '%"></i></span><b class="num">' + fix(v, 2) + '</b></div>'; }).join('') + '</div>';
  }
  function needSvPub() {
    if (S.svPub || S.svPubLoading) return; S.svPubLoading = true;
    api('surveyStats', {}, { loader: false }, function (err, res) { S.svPubLoading = false; if (err) { S.svPub = { results: [], err: err }; } else { S.svPub = res; if (res.survey !== undefined) D.survey = res.survey; } if (route() === 'survey') render(); });
  }
  function pSurvey() {
    var sv = D.survey; needSvPub();
    var res = S.svPub && S.svPub.results ? S.svPub.results : [];
    var form = '';
    if (sv) {
      var done = null; try { done = localStorage.getItem('sv-done-' + sv.id); } catch (e) { }
      if (S.svDone && S.svDone.id === sv.id) form = '<div class="card raised sv-thanks"><span class="pill good">' + ic('check', 13) + ' ส่งแบบประเมินแล้ว</span><h2>ขอบคุณสำหรับความคิดเห็น</h2><p class="muted">คะแนนเฉลี่ยที่ท่านให้ <b class="num">' + fix(S.svDone.avg, 2) + '</b> จาก 5' + (S.svDone.updated ? ' · แทนคำตอบเดิมของเครื่องนี้แล้ว' : '') + '</p><div class="row"><a class="btn primary" href="#home">กลับหน้าหลัก</a><button class="btn" data-act="sv-again">ตอบใหม่</button></div></div>';
      else {
        var role = S.svRole && sv.roles.indexOf(S.svRole) > -1 ? S.svRole : sv.roles[0];
        var seg = '<div class="seg" role="radiogroup" aria-label="ผู้ประเมิน">' + sv.roles.map(function (k) { return '<button type="button" role="radio" aria-checked="' + (role === k) + '" data-act="sv-role" data-k="' + k + '" class="' + (role === k ? 'on' : '') + '">' + SV_ROLE[k] + '</button>'; }).join('') + '</div>';
        var items = sv.items.map(function (t, i) {
          var cells = ''; for (var v = 5; v >= 1; v--) cells += '<label><input type="radio" name="q' + i + '" value="' + v + '" aria-label="ข้อ ' + (i + 1) + ' ระดับ ' + v + '"></label>';
          return '<div class="lik" id="svq-' + i + '"><span>' + (i + 1) + '. ' + esc(t) + '</span>' + cells + '</div>';
        }).join('');
        form = '<form class="card" id="survey-form" style="display:flex;flex-direction:column;gap:16px" novalidate>' + (done ? '<div class="note small">' + ic('check', 14) + ' เครื่องนี้เคยส่งแบบประเมินรอบนี้แล้ว ส่งอีกครั้งจะแทนคำตอบเดิม</div>' : '') +
          '<div class="row" style="justify-content:space-between;align-items:flex-end"><div class="field"><label>ผู้ประเมิน</label>' + seg + '</div>' +
          (role !== 'teacher' ? '<div class="field" style="min-width:160px"><label for="sv-class">ระดับชั้น' + (role === 'parent' ? 'ของบุตรหลาน' : '') + '</label><select id="sv-class" class="inp"><option value="">ไม่ระบุ</option>' + SV_CLS.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select></div>' : '') + '</div>' +
          '<div class="lik-wrap"><div class="lik h" aria-hidden="true"><span>รายการประเมิน</span><span>5<br>มากที่สุด</span><span>4<br>มาก</span><span>3<br>ปานกลาง</span><span>2<br>น้อย</span><span>1<br>น้อยที่สุด</span></div>' + items + '</div>' +
          '<div class="field"><label for="sv-comment">ข้อเสนอแนะเพิ่มเติม (ไม่บังคับ)</label><textarea id="sv-comment" class="inp" maxlength="500" placeholder="สิ่งที่อยากให้ครูทำต่อ หรือปรับปรุง"></textarea></div>' +
          '<div class="hp-field" aria-hidden="true"><label for="sv-web">เว็บไซต์</label><input id="sv-web" tabindex="-1" autocomplete="off"></div>' +
          '<div id="sv-err"></div><div class="row" style="justify-content:space-between"><span class="small muted">ไม่ต้องระบุชื่อ ระบบเก็บเฉพาะประเภทผู้ประเมินและระดับชั้น</span><button class="btn primary" type="submit" id="sv-btn">' + ic('check', 16) + ' ส่งแบบประเมิน</button></div></form>';
      }
      form = '<div><span class="eyebrow">' + esc(sv.label) + (sv.closeAt ? ' · ปิดรับ ' + fd(sv.closeAt) : '') + '</span><h1>แบบประเมินความพึงพอใจต่อการจัดการเรียนรู้</h1><p class="muted">ของ ' + esc(st().name) + ' · ' + esc(st().subject || '') + '</p>' + (sv.note ? '<p class="small">' + esc(sv.note) + '</p>' : '') + '</div>' + form;
    } else form = '<div class="card empty">' + ic('chat', 18) + ' ขณะนี้ยังไม่เปิดรับแบบประเมิน</div>';
    var results = res.length ? '<section style="display:flex;flex-direction:column;gap:14px;margin-top:22px"><div><span class="eyebrow">ผลที่เผยแพร่</span><h2>ผลการประเมินความพึงพอใจ</h2></div>' + res.map(function (r) {
      return '<div class="card"><div class="row" style="justify-content:space-between;align-items:baseline"><h3>' + esc(r.label) + '</h3><span class="small muted">ผู้ตอบ ' + r.n + ' คน' + (r.open ? ' · กำลังเปิดรับ' : '') + '</span></div><div class="sv-kpis"><div><b class="num">' + fix(r.all, 2) + '</b><span>ค่าเฉลี่ยรวม (ระดับ' + svLevel(r.all) + ')</span></div>' + Object.keys(SV_ROLE).filter(function (k) { return r.byRole[k]; }).map(function (k) { return '<div><b class="num">' + r.byRole[k] + '</b><span>' + SV_ROLE[k] + '</span></div>'; }).join('') + '</div>' + (r.n ? svBars(r.items, r.per) : '<p class="small muted">ยังไม่มีผู้ตอบ</p>') + '</div>';
    }).join('') + '</section>' : '';
    return pub('survey', '<div class="sv-wrap">' + form + results + '</div>');
  }
  function svSubmit() {
    var sv = D.survey, er = $('sv-err'), btn = $('sv-btn'); if (!sv) return;
    var role = S.svRole && sv.roles.indexOf(S.svRole) > -1 ? S.svRole : sv.roles[0], ans = [], miss = [];
    sv.items.forEach(function (t, i) { var c = document.querySelector('input[name="q' + i + '"]:checked'); if (c) ans.push(+c.value); else { ans.push(0); miss.push(i + 1); } });
    Array.prototype.forEach.call(document.querySelectorAll('.lik.miss'), function (x) { x.classList.remove('miss'); });
    if (miss.length) {
      miss.forEach(function (m) { var el = $('svq-' + (m - 1)); if (el) el.classList.add('miss'); });
      er.innerHTML = '<div class="err">ยังไม่ได้ตอบข้อ ' + miss.join(', ') + '</div>'; var f = $('svq-' + (miss[0] - 1)); if (f) f.scrollIntoView({ behavior: motionOff() ? 'auto' : 'smooth', block: 'center' }); return;
    }
    btn.disabled = true;
    api('surveySubmit', { round: sv.id, role: role, cls: ($('sv-class') || {}).value || '', ans: ans, comment: $('sv-comment').value, hp: $('sv-web').value, dev: svDev() }, { loader: 'กำลังส่งแบบประเมิน' }, function (err, res) {
      btn.disabled = false;
      if (err) { er.innerHTML = '<div class="err">' + esc(err) + '</div>'; return; }
      try { localStorage.setItem('sv-done-' + sv.id, '1'); } catch (e) { }
      S.svDone = { id: sv.id, avg: res.avg || 0, updated: res.updated }; S.svPub = null; render(); window.scrollTo(0, 0);
    });
  }

  /* ---------- หลังบ้าน: แบบประเมินความพึงพอใจ ---------- */
  function needSv(id) {
    if (S.svLoading) return; S.svLoading = true;
    api('surveyAdmin', { id: id || S.svSel || '' }, { loader: false }, function (err, res) { S.svLoading = false; if (err) { S.svErr = err; toast(err); render(); return; } svSet(res); render(); });
  }
  function svSet(res) { S.sv = res; S.svSel = res.sel; if (D.admin && D.admin.evalSum) D.admin.evalSum.survey = res.rounds.slice(0, 3); }
  function svCall(action, data, msg) {
    api(action, data, { loader: 'กำลังบันทึก' }, function (err, res) {
      if (err) { var fe = $('f-err'); if (fe) fe.innerHTML = '<div class="err">' + esc(err) + '</div>'; else toast(err); return; }
      svSet(res); closeModal(); S.svPub = null; render(); if (msg) toast(msg);
      if (action === 'saveSurveyRound') api('getPublic', {}, { loader: false }, function (e2, p) { if (!e2) D.survey = p.survey || null; });
    });
  }
  function svRoundOf(id) { return S.sv ? findBy(S.sv.rounds, 'id', id) : null; }
  function svStatus(r) { return r.isOpen ? '<span class="pill good">เปิดรับ</span>' : (r.open ? '<span class="pill warn">เลยวันปิดรับ</span>' : '<span class="pill off">ปิดรับ</span>'); }
  function svForm(r) {
    var def = { id: '', fy: S.fy, label: semNow(new Date()).replace('ปิดภาคเรียน', ''), items: SV_DEF, roles: ['student', 'parent', 'teacher'], open: true, closeAt: '', showPublic: false, note: '' };
    r = r || def; S.svEdit = r.id;
    var ys = D.years.slice().sort(function (a, b) { return b.fy - a.fy; });
    openModal(r.id ? 'แก้ไขรอบแบบประเมิน' : 'สร้างรอบแบบประเมินความพึงพอใจ',
      '<div class="grid2"><div class="field"><label for="sf-label">ชื่อรอบ</label><input id="sf-label" class="inp" maxlength="120" value="' + esc(r.label) + '" placeholder="ภาคเรียนที่ 2/2569"></div><div class="field"><label for="sf-fy">ปีงบประมาณ</label><select id="sf-fy" class="inp">' + ys.map(function (y) { return '<option value="' + y.fy + '"' + (y.fy === r.fy ? ' selected' : '') + '>' + y.fy + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="field"><label>ผู้ประเมิน</label><div class="row" style="gap:14px">' + Object.keys(SV_ROLE).map(function (k) { return '<label class="row small" style="gap:6px"><input type="checkbox" data-sf-role="' + k + '"' + (r.roles.indexOf(k) > -1 ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> ' + SV_ROLE[k] + '</label>'; }).join('') + '</div></div>' +
      '<div class="field"><label for="sf-items">ข้อคำถาม (บรรทัดละ 1 ข้อ · 3–20 ข้อ · มาตรวัด 5 ระดับ)</label><textarea id="sf-items" class="inp" rows="8">' + esc(r.items.join('\n')) + '</textarea>' + (r.id && r.n ? '<span class="hint">มีผู้ตอบแล้ว ' + r.n + ' คน แก้ถ้อยคำได้ แต่เปลี่ยนจำนวนข้อไม่ได้</span>' : '') + '</div>' +
      '<div class="field"><label for="sf-note">คำชี้แจง (ไม่บังคับ)</label><input id="sf-note" class="inp" maxlength="300" value="' + esc(r.note) + '" placeholder="เช่น สำหรับนักเรียนที่เรียนคณิตศาสตร์กับครู"></div>' +
      '<div class="grid2"><div class="field"><label for="sf-close">ปิดรับอัตโนมัติหลังวันที่ (ไม่บังคับ)</label><input id="sf-close" type="date" class="inp" value="' + esc(r.closeAt) + '"></div><div style="display:flex;flex-direction:column;gap:8px;justify-content:flex-end">' + chk('sf-open', r.open, 'เปิดรับคำตอบ (รอบอื่นจะปิดเอง)') + chk('sf-pub', r.showPublic, 'แสดงผลสรุปในหน้าสาธารณะ') + '</div></div><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="sf-save">' + ic('check', 16) + ' บันทึก</button>', true);
  }
  function svCsv() {
    var r = svRoundOf(S.svSel); if (!r || !S.sv) return;
    var q = function (v) { v = String(v == null ? '' : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
    var head = ['เวลา', 'ผู้ประเมิน', 'ระดับชั้น'].concat(r.items.map(function (t, i) { return 'ข้อ ' + (i + 1); })).concat(['ข้อเสนอแนะ', 'ซ่อน']);
    var lines = [head.map(q).join(',')].concat(S.sv.resp.map(function (x) { return [x.at, SV_ROLE[x.role] || x.role, x.cls].concat(x.ans).concat([x.comment, x.hidden ? 'ใช่' : '']).map(q).join(','); }));
    var blob = new Blob(['﻿' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' }), a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'แบบประเมิน_' + r.label.replace(/[\\/:*?"<>| ]+/g, '_') + '.csv'; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); document.body.removeChild(a); }, 500);
    toast('ดาวน์โหลดไฟล์ CSV แล้ว เปิดด้วย Excel หรือ Google Sheets ได้');
  }
  function aSurvey() {
    if (!S.sv) { needSv(); return adminShell('admin-survey', 'แบบประเมินความพึงพอใจ', 'กำลังโหลดข้อมูล', '', '<div class="card" aria-busy="true" style="display:flex;flex-direction:column;gap:12px"><div class="sk" style="height:26px;width:40%"></div><div class="sk" style="height:140px"></div>' + (S.svErr ? '<div class="err">' + esc(S.svErr) + ' <button class="btn sm" data-act="sv-reload">ลองใหม่</button></div>' : '') + '</div>'); }
    var rs = S.sv.rounds, r = svRoundOf(S.svSel), stt = S.sv.stats;
    var list = rs.length ? '<div class="sv-rounds">' + rs.map(function (x) { return '<button class="sv-round' + (x.id === S.svSel ? ' on' : '') + '" data-act="sv-sel" data-id="' + x.id + '"><b>' + esc(x.label) + '</b><span class="small muted">ปีงบ ' + x.fy + ' · ผู้ตอบ ' + x.n + ' คน</span>' + svStatus(x) + '</button>'; }).join('') + '</div>' : '';
    var body = '';
    if (!r) body = '<div class="card empty" style="margin-top:14px">ยังไม่มีรอบแบบประเมิน กด “สร้างรอบใหม่” แล้วนำ QR ไปให้นักเรียนสแกน</div>';
    else {
      var hidden = S.sv.resp.filter(function (x) { return x.hidden; }).length;
      var kpi = '<div class="grid4"><div class="kpi"><span class="l">ผู้ตอบ</span><span class="v">' + stt.n + '</span><span class="small muted">' + (hidden ? 'ซ่อนไว้ ' + hidden + ' คำตอบ' : 'ไม่รวมคำตอบที่ซ่อน') + '</span></div><div class="kpi"><span class="l">ค่าเฉลี่ยรวม (เต็ม 5)</span><span class="v">' + fix(stt.all, 2) + '</span><span class="small muted">ระดับ' + svLevel(stt.all) + '</span></div>' +
        Object.keys(SV_ROLE).filter(function (k) { return r.roles.indexOf(k) > -1; }).slice(0, 2).map(function (k) { return '<div class="kpi"><span class="l">' + SV_ROLE[k] + '</span><span class="v">' + stt.byRole[k] + '</span><span class="small muted">' + (stt.byRole[k] ? 'เฉลี่ย ' + fix(stt.roleAvg[k], 2) : 'ยังไม่มี') + '</span></div>'; }).join('') + '</div>';
      var dist = stt.dist.reduce(function (a, b) { return a + b; }, 0);
      var distBars = '<div class="hbars">' + [5, 4, 3, 2, 1].map(function (v) { var c = stt.dist[v - 1], p = dist ? c / dist * 100 : 0; return '<div class="hb" title="ระดับ ' + v + ': ' + c + ' ครั้ง (' + fix(p, 1) + '%)"><span class="hb-l">ระดับ ' + v + ' · ' + ['', 'น้อยที่สุด', 'น้อย', 'ปานกลาง', 'มาก', 'มากที่สุด'][v] + '</span><span class="hb-t"><i style="width:' + p + '%"></i></span><b class="num">' + fix(p, 0) + '%</b></div>'; }).join('') + '</div>';
      var cls = Object.keys(stt.cls).sort().map(function (k) { return '<span class="chip">' + esc(k) + ' · ' + stt.cls[k] + '</span>'; }).join('');
      var shownResp = S.sv.resp.filter(function (x) { return S.svAll || x.comment; });
      var rows = pageOf(shownResp, 'a-svr', perA()).map(function (x) {
        return '<tr class="' + (x.hidden ? 'dim' : '') + '"><td class="num small" style="white-space:nowrap">' + fdt(x.at) + '</td><td class="small">' + (SV_ROLE[x.role] || '') + (x.cls ? ' ' + esc(x.cls) : '') + '</td><td class="num small">' + fix(x.ans.reduce(function (a, b) { return a + b; }, 0) / (x.ans.length || 1), 2) + '</td><td>' + (x.comment ? esc(x.comment) : '<span class="muted">–</span>') + '</td><td><button class="btn sm" data-act="sv-hide" data-id="' + x.id + '" data-k="' + (x.hidden ? '0' : '1') + '">' + (x.hidden ? ic('eye', 14) + ' นับรวม' : ic('x', 14) + ' ซ่อน') + '</button></td></tr>';
      }).join('');
      body = '<div class="card sv-head"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:14px"><div style="flex:1;min-width:240px"><div class="row" style="gap:8px">' + svStatus(r) + (r.showPublic ? '<span class="chip">' + ic('eye', 13) + ' แสดงผลในหน้าสาธารณะ</span>' : '') + '</div><h2 style="margin:6px 0 2px">' + esc(r.label) + '</h2><p class="small muted">ปีงบ ' + r.fy + ' · ' + r.items.length + ' ข้อ · ' + r.roles.map(function (k) { return SV_ROLE[k]; }).join(' ') + (r.closeAt ? ' · ปิดรับหลัง ' + fd(r.closeAt) : '') + '</p>' +
        '<div class="row" style="gap:6px;margin-top:10px"><button class="btn sm ' + (r.open ? '' : 'primary') + '" data-act="sv-toggle">' + (r.open ? ic('lock', 14) + ' ปิดรับ' : ic('check', 14) + ' เปิดรับ') + '</button><button class="btn sm" data-act="sv-edit">' + ic('edit', 14) + ' แก้ไข</button><a class="btn sm" href="#survey-poster">' + ic('print', 14) + ' โปสเตอร์ QR</a><a class="btn sm" href="#survey-report">' + ic('file', 14) + ' รายงานสรุป</a><button class="btn sm" data-act="sv-csv">' + ic('download', 14) + ' CSV</button><button class="btn sm danger" data-act="sv-del">' + ic('trash', 14) + ' ลบรอบ</button></div></div>' +
        (r.isOpen ? '<div class="sv-qr">' + qrSvg(svUrl(), 132, 'QR แบบประเมิน') + '<span class="small muted">สแกนเพื่อตอบ</span><button class="btn sm" data-act="sv-copy">' + ic('copy', 14) + ' คัดลอกลิงก์</button></div>' : '') + '</div></div>' +
        kpi + '<div class="grid2" style="align-items:start;margin-top:14px"><div class="card"><h3>ค่าเฉลี่ยรายข้อ</h3><p class="small muted">เต็ม 5 คะแนน</p>' + (stt.n ? svBars(r.items, stt.per) : '<p class="small muted" style="margin-top:8px">ยังไม่มีผู้ตอบ</p>') + '</div>' +
        '<div class="card"><h3>สัดส่วนระดับที่เลือก</h3><p class="small muted">จากทุกข้อรวมกัน ' + dist + ' คำตอบ</p>' + (dist ? distBars : '') + (cls ? '<h4 style="margin-top:14px">ระดับชั้น</h4><div class="row" style="gap:6px;margin-top:6px">' + cls + '</div>' : '') + '</div></div>' +
        '<div class="card" style="margin-top:14px"><div class="sec-h"><h3>' + (S.svAll ? 'คำตอบทั้งหมด' : 'ข้อเสนอแนะ') + '</h3>' + (opsSum().ai && stt.n ? '<button class="btn sm" data-act="ai-survey">' + ic('spark', 14) + ' สรุปด้วย AI</button>' : '') + '<label class="row small" style="gap:6px"><input type="checkbox" id="sv-all"' + (S.svAll ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> แสดงคำตอบที่ไม่มีข้อเสนอแนะด้วย</label></div><p class="small muted">ซ่อนคำตอบที่ไม่เหมาะสมหรือก่อกวนได้ คำตอบที่ซ่อนจะไม่ถูกนับในผลสรุป</p>' +
        '<div class="tbl-wrap" style="margin-top:8px"><table class="tbl"><thead><tr><th>เวลา</th><th>ผู้ประเมิน</th><th>เฉลี่ย</th><th>ข้อเสนอแนะ</th><th></th></tr></thead><tbody>' + (rows || '<tr><td colspan="5" class="muted">ยังไม่มี</td></tr>') + '</tbody></table></div>' + pagerNav('a-svr') + '</div>';
    }
    return adminShell('admin-survey', 'แบบประเมินความพึงพอใจ', 'นักเรียน ผู้ปกครอง และครูตอบผ่านลิงก์หรือ QR โดยไม่ต้องระบุชื่อ · ใช้เป็นหลักฐานประกอบ PA และการเลื่อนเงินเดือน',
      '<button class="btn" data-act="sv-reload">' + ic('refresh', 16) + ' โหลดใหม่</button><button class="btn primary" data-act="sv-new">' + ic('plus', 16) + ' สร้างรอบใหม่</button>', list + body);
  }
  function svPoster() {
    var bar = '<div class="rep-bar"><a class="btn" href="#admin-survey">' + ic('left', 16) + ' กลับ</a><b>โปสเตอร์ QR แบบประเมิน</b><span class="sp"></span><button class="btn primary" data-act="print">' + ic('print', 16) + ' พิมพ์</button></div>';
    var sv = D.survey, s = st();
    if (!sv) return bar + '<div class="rep-wrap"><div class="card empty" style="max-width:520px">ยังไม่มีรอบที่เปิดรับคำตอบ เปิดรับได้ที่หน้า “แบบประเมินความพึงพอใจ”</div></div>';
    return bar + '<div class="rep-wrap"><section class="a4 sv-poster">' + seal('big') + '<span class="eyebrow">' + esc(s.school) + '</span><h1>ช่วยประเมินการสอนของครูหน่อยนะ</h1><p class="sv-p-sub">แบบประเมินความพึงพอใจต่อการจัดการเรียนรู้ · ' + esc(sv.label) + '</p>' +
      '<div class="sv-p-qr">' + qrSvg(svUrl(), 320, 'QR แบบประเมิน') + '</div><ol class="sv-p-steps"><li>เปิดกล้องมือถือ สแกน QR</li><li>เลือกว่าเป็นนักเรียน ผู้ปกครอง หรือครู</li><li>ตอบ ' + sv.items.length + ' ข้อ ใช้เวลาประมาณ 2 นาที ไม่ต้องใส่ชื่อ</li></ol>' +
      '<p class="sv-p-url mono">' + esc(svUrl()) + '</p><p class="small muted">' + esc(s.name) + ' · ' + esc(s.subject || '') + (sv.closeAt ? ' · ปิดรับ ' + thDateFull(sv.closeAt).replace('วันที่ ', '') : '') + '</p></section></div>';
  }
  function svReport() {
    var bar = '<div class="rep-bar"><a class="btn" href="#admin-survey">' + ic('left', 16) + ' กลับ</a><b>รายงานสรุปแบบประเมินความพึงพอใจ</b><span class="sp"></span><button class="btn primary" data-act="print">' + ic('print', 16) + ' พิมพ์ / บันทึก PDF</button></div>';
    if (!S.admin) return bar + '<div class="rep-wrap"><div class="card empty">' + ic('lock', 18) + ' เปิดได้เฉพาะเจ้าของแฟ้ม</div></div>';
    if (!S.sv) { needSv(); return bar + '<div class="rep-wrap"><div class="sk" style="width:210mm;max-width:100%;height:300px"></div></div>'; }
    var r = svRoundOf(S.svSel), t = S.sv.stats, s = st();
    if (!r) return bar + '<div class="rep-wrap"><div class="card empty">ยังไม่มีรอบแบบประเมิน</div></div>';
    var cm = S.sv.resp.filter(function (x) { return !x.hidden && x.comment; });
    return bar + '<div class="rep-wrap"><section class="a4 paf"><div class="paf-title"><b>รายงานผลการประเมินความพึงพอใจต่อการจัดการเรียนรู้</b><b>' + esc(s.name) + ' ตำแหน่ง ' + esc(s.position || 'ครู') + ' ' + esc(s.school) + '</b><span>' + esc(r.label) + ' · ปีงบประมาณ ' + r.fy + '</span></div>' +
      '<p>ผู้ตอบแบบประเมินทั้งหมด <b>' + t.n + '</b> คน แบ่งเป็น ' + Object.keys(SV_ROLE).filter(function (k) { return r.roles.indexOf(k) > -1; }).map(function (k) { return SV_ROLE[k] + ' ' + t.byRole[k] + ' คน'; }).join(' · ') + '</p>' +
      '<div class="a4-scroll"><table class="tbl paf-t"><thead><tr><th style="width:36px">ข้อ</th><th>รายการประเมิน</th><th style="width:70px">ค่าเฉลี่ย</th><th style="width:86px">ระดับ</th></tr></thead><tbody>' + r.items.map(function (it, i) { return '<tr><td class="c">' + (i + 1) + '</td><td>' + esc(it) + '</td><td class="r num">' + fix(t.per[i], 2) + '</td><td class="c">' + svLevel(t.per[i]) + '</td></tr>'; }).join('') +
      '<tr class="paf-sumrow"><td colspan="2" class="c">ค่าเฉลี่ยรวม</td><td class="r num">' + fix(t.all, 2) + '</td><td class="c">' + svLevel(t.all) + '</td></tr></tbody></table></div>' +
      '<p class="small">เกณฑ์การแปลผล: 4.51–5.00 มากที่สุด · 3.51–4.50 มาก · 2.51–3.50 ปานกลาง · 1.51–2.50 น้อย · 1.00–1.50 น้อยที่สุด</p>' +
      '<h4>ข้อเสนอแนะ (' + cm.length + ')</h4>' + (cm.length ? '<ol class="sv-cm">' + cm.slice(0, 40).map(function (x) { return '<li>' + esc(x.comment) + ' <span class="small muted">(' + (SV_ROLE[x.role] || '') + (x.cls ? ' ' + esc(x.cls) : '') + ')</span></li>'; }).join('') + '</ol>' + (cm.length > 40 ? '<p class="small muted">และอีก ' + (cm.length - 40) + ' รายการ (ดูทั้งหมดในไฟล์ CSV)</p>' : '') : '<p class="small muted">ไม่มี</p>') +
      '<div class="paf-sig" style="margin-top:18px"><div class="paf-sl"><span>(ลงชื่อ)</span><span class="ln"></span><span>ผู้รายงาน</span></div><div>(' + esc(s.name) + ')</div><div>' + thDateFull('') + '</div></div></section></div>';
  }

  /** รายการที่ควรทำในแดชบอร์ด */
  function evalTodo() {
    var ev = D.admin && D.admin.evalSum; if (!ev) return '';
    var o = '', rn = roundNow(), has = ev.salary.some(function (x) { return x.fy === rn.fy && x.round === rn.r; });
    if (!has) o += '<a class="todo" href="#admin-salary" data-act="sal-go" data-fy="' + rn.fy + '" data-k="' + rn.r + '"><span class="dot warn"></span><span style="flex:1">ประเมินตนเองเพื่อเลื่อนเงินเดือน ปีงบ ' + rn.fy + ' รอบ ' + rn.r + '</span>' + ic('chev', 14) + '</a>';
    var op = ev.survey.filter(function (x) { return x.isOpen; })[0];
    if (op) o += '<a class="todo" href="#admin-survey"><span class="dot good"></span><span style="flex:1">แบบประเมินความพึงพอใจ “' + esc(op.label) + '” เปิดรับอยู่ · ผู้ตอบ ' + op.n + ' คน</span>' + ic('chev', 14) + '</a>';
    return o;
  }

  /* ---------- เหตุการณ์ ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act'), k = el.getAttribute('data-k'), id = el.getAttribute('data-id'), i = +el.getAttribute('data-i'), d = S.salDraft, r = svRoundOf(S.svSel);
    switch (act) {
      case 'sal-round': if (d && d.dirty) { confirmBox('มีการแก้ไขที่ยังไม่บันทึก เปลี่ยนรอบแล้วการแก้ไขจะหายไป?', 'เปลี่ยนรอบ', function () { S.salDraft = null; S.salRound = +k; render(); }); break; } S.salDraft = null; S.salRound = +k; render(); break;
      case 'sal-go': S.fy = +el.getAttribute('data-fy'); S.salRound = +k; S.salDraft = null; location.hash = 'admin-salary'; break;
      case 'sal-reload': S.salErr = ''; needSal(true); break;
      case 'sal-save': salSave(); break;
      case 'sal-discard': S.salDraft = null; render(); toast('ยกเลิกการแก้ไขแล้ว'); break;
      case 'sal-status': if (d) { d.status = k; markDocDirty(d, 'sal'); render(); } break;
      case 'sal-newitems': if (d) { d.items = S.sal[d.key].items; d.useNew = true; markDocDirty(d, 'sal'); render(); toast('ใช้หัวข้อชุดใหม่แล้ว กดบันทึกเพื่อยืนยัน'); } break;
      case 'sal-pa':
        var res = S.sal[salKey()], ref = res && res.pa.n ? res.pa : (res && res.paPrev.n ? res.paPrev : null), first = d && d.items.filter(function (x) { return x.g === 'a'; })[0];
        if (!ref || !first) { toast('ยังไม่มีผล PA ที่กรรมการส่งแล้ว ของปีงบ ' + S.fy + ' หรือปีก่อนหน้า'); break; }
        d.scores[first.k] = Math.round(ref.pct / 100 * first.max * 2) / 2; markDocDirty(d, 'sal'); render();
        toast('เติมจากผล PA ปีงบ ' + ref.fy + ' (เฉลี่ยร้อยละ ' + fix(ref.pct, 2) + ' จากกรรมการ ' + ref.n + ' คน) = ' + d.scores[first.k] + '/' + first.max);
        break;
      case 'sal-items': salItemsForm(); break;
      case 'sal-it-add': S.salItemsEdit.push({ k: '', g: 'b', label: '', max: 10 }); $('sal-items-box').innerHTML = salItemsRows(); break;
      case 'sal-it-del': S.salItemsEdit.splice(i, 1); $('sal-items-box').innerHTML = salItemsRows(); break;
      case 'sal-it-reset': S.salItemsEdit = clone(SAL_DEF); $('sal-items-box').innerHTML = salItemsRows(); break;
      case 'sal-it-save':
        api('saveSettings', { values: { salItems: S.salItemsEdit } }, { loader: 'กำลังบันทึก' }, function (err, res2) {
          if (err) { $('f-err').innerHTML = '<div class="err">' + esc(err) + '</div>'; return; }
          D.settings = res2.settings; closeModal(); S.sal = {}; S.salDraft = null; render(); toast('บันทึกหัวข้อแล้ว');
        });
        break;
      case 'sv-role': S.svRole = k; var keep = {}; Array.prototype.forEach.call(document.querySelectorAll('#survey-form input[type=radio]:checked'), function (x) { keep[x.name] = x.value; }); var cmt = ($('sv-comment') || {}).value || '';
        render(); for (var nm in keep) { var x2 = document.querySelector('input[name="' + nm + '"][value="' + keep[nm] + '"]'); if (x2) x2.checked = true; } if ($('sv-comment')) $('sv-comment').value = cmt; break;
      case 'sv-again': S.svDone = null; render(); break;
      case 'sv-reload': S.svErr = ''; needSv(); break;
      case 'sv-sel': S.pages['a-svr'] = 1; S.svSel = id; needSv(id); break;
      case 'sv-new': svForm(); break;
      case 'sv-edit': if (r) svForm(r); break;
      case 'sf-save':
        var roles = []; Array.prototype.forEach.call(document.querySelectorAll('[data-sf-role]'), function (x) { if (x.checked) roles.push(x.getAttribute('data-sf-role')); });
        svCall('saveSurveyRound', { item: { id: S.svEdit || '', fy: +$('sf-fy').value, label: $('sf-label').value, roles: roles, items: $('sf-items').value.split('\n').map(function (t) { return t.trim(); }).filter(String), note: $('sf-note').value, closeAt: $('sf-close').value, open: $('sf-open').checked, showPublic: $('sf-pub').checked } }, S.svEdit ? 'บันทึกแล้ว' : 'สร้างรอบแบบประเมินแล้ว');
        break;
      case 'sv-toggle': if (r) svCall('saveSurveyRound', { item: { id: r.id, fy: r.fy, label: r.label, roles: r.roles, items: r.items, note: r.note, closeAt: r.open ? r.closeAt : (r.closeAt && r.closeAt < new Date().toISOString().slice(0, 10) ? '' : r.closeAt), open: !r.open, showPublic: r.showPublic } }, r.open ? 'ปิดรับคำตอบแล้ว' : 'เปิดรับคำตอบแล้ว'); break;
      case 'sv-del': if (r) confirmBox('ลบรอบ “' + esc(r.label) + '” และคำตอบทั้งหมด ' + r.n + ' รายการ? ลบแล้วกู้คืนไม่ได้ ควรดาวน์โหลด CSV เก็บไว้ก่อน', 'ลบรอบ', function () { svCall('deleteSurveyRound', { id: r.id }, 'ลบแล้ว'); }, true); break;
      case 'sv-hide': svCall('hideSurveyResp', { id: id, hidden: k === '1' }, k === '1' ? 'ซ่อนคำตอบแล้ว ไม่นับในผลสรุป' : 'นับรวมแล้ว'); break;
      case 'sv-csv': svCsv(); break;
      case 'sv-copy': copyText(svUrl(), 'คัดลอกลิงก์แบบประเมินแล้ว'); break;
    }
  });
  document.addEventListener('input', function (e) {
    var t = e.target, d = S.salDraft; if (!t.getAttribute || !d) return;
    var sk = t.getAttribute('data-sal'), so = t.getAttribute('data-salo');
    if (sk) { var it = findBy(d.items, 'k', sk), v = t.value === '' ? '' : Math.max(0, Math.min(it ? it.max : 100, +t.value || 0)); d.scores[sk] = v; salTouch(); }
    if (so && t.tagName !== 'SELECT') { d.official[so] = t.type === 'number' ? (t.value === '' ? '' : +t.value) : t.value; salTouch(); }
    if (t.getAttribute('data-salnote')) { d.note = t.value; markDocDirty(d, 'sal'); }
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t.getAttribute) return;
    if (t.getAttribute('data-sal') && S.salDraft) { var it = findBy(S.salDraft.items, 'k', t.getAttribute('data-sal')); if (it && +t.value > it.max) t.value = it.max; }
    if (t.tagName === 'SELECT' && t.getAttribute('data-salo') && S.salDraft) { S.salDraft.official[t.getAttribute('data-salo')] = t.value; salTouch(); }
    var si = t.getAttribute('data-salit'); if (si && S.salItemsEdit) { var p = si.split(':'), row = S.salItemsEdit[+p[0]]; row[p[1]] = p[1] === 'max' ? +t.value : t.value; if (p[1] === 'max') $('sal-items-box').innerHTML = salItemsRows(); }
    if (t.id === 'sv-all') { S.svAll = t.checked; S.pages['a-svr'] = 1; render(); }
    if (t.getAttribute('data-fy-sel') && S.salDraft && S.salDraft.dirty === false) S.salDraft = null;
  });
  document.addEventListener('submit', function (e) { if (e.target.id === 'survey-form') { e.preventDefault(); svSubmit(); } });
  window.addEventListener('beforeunload', function (e) { if (S.salDraft && S.salDraft.dirty) { e.preventDefault(); e.returnValue = ''; } });

