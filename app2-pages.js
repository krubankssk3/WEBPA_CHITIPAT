/* แฟ้มผลงานและการประเมินครู — app2-pages.js (ส่วนที่ 2/7) · build a59c723d · ES5
   ต้องโหลดตามลำดับ app1 → app7 และอัปโหลดทุกไฟล์พร้อมกันเสมอ */
'use strict';
if (typeof APP_BUILD === 'undefined' || APP_BUILD !== 'a59c723d') (window.APP_PART_BAD = window.APP_PART_BAD || []).push('app2-pages.js'); else APP_PARTS.push('pages');

  /* =====================================================================
     หน้าสาธารณะ
     ===================================================================== */
  var NAV = [['home', 'หน้าหลัก'], ['profile', 'ประวัติ'], ['pa', 'แฟ้ม PA'], ['books', 'แฟ้มเอกสาร'], ['works', 'คลังผลงาน'], ['gallery', 'ภาพกิจกรรม'], ['videos', 'วิดีโอ'], ['awards', 'รางวัล/อบรม'], ['systems', 'ระบบที่จัดทำ']];
  var GLYPHS = '<div class="cover-glyphs" aria-hidden="true"><span style="left:4%;top:6%">π</span><span style="left:52%;top:2%;font-size:160px">∑</span><span style="right:5%;top:22%">√x</span><span style="left:30%;top:30%;font-size:92px">a² + b² = c²</span><span style="right:24%;bottom:14%;font-size:84px">÷</span><span style="left:8%;bottom:40%;font-size:70px">%</span></div>';

  function siteHead(r) {
    var s = D.settings;
    var nav = NAV.concat((D.events || []).length ? [['calendar', 'ปฏิทิน']] : []).concat(D.survey ? [['survey', 'ประเมินครู']] : []).map(function (it) { var on = r === it[0] || (it[0] === 'gallery' && r.indexOf('album-') === 0) || (it[0] === 'pa' && (r === 'agreement' || r === 'idplan')) || (it[0] === 'books' && r.indexOf('books-') === 0); return '<a href="#' + it[0] + '" class="' + (on ? 'on' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' + it[1] + '</a>'; }).join('');
    var right = (S.com ? '' : fySelect('fy-sel')) + (S.com ? '<a class="btn primary login-ic" href="#committee" aria-label="หน้าให้คะแนน (กรรมการ)" title="หน้าให้คะแนน (กรรมการ)">' + ic('pen', 18) + '</a>' : '') + (S.com ? '' : S.admin ? '<a class="btn primary login-ic" href="#admin" aria-label="หลังบ้าน" title="หลังบ้าน">' + ic('grid', 18) + '</a>' : '<a class="btn login-ic" href="#login" aria-label="เข้าสู่ระบบ" title="เข้าสู่ระบบ">' + ic('lock', 18) + '</a>');
    return '<div class="info-strip"><div class="wrap">' + clock() + '<span>ปีงบประมาณปัจจุบัน <b class="js-fy"></b> · <span class="js-sem"></span></span><button class="strip-btn" data-act="a11y" aria-label="การแสดงผล ขนาดตัวอักษร และโหมดสี">' + ic('sun', 15) + ' การแสดงผล</button></div></div>' +
      '<header class="site-head"><div class="wrap"><a class="brand" href="#home" aria-label="แฟ้มผลงานครู หน้าหลัก">' + seal() + '<span class="brand-t"><b>แฟ้มผลงานครู</b><span>' + esc(s.school) + ' ' + esc(s.area) + '</span></span></a><nav class="nav" aria-label="เมนูหลัก">' + nav + '</nav>' + right + '</div></header>';
  }
  function siteFoot() {
    return '<footer class="foot"><div class="wrap"><span>' + FOOTER + '</span><span><a href="#verify">ตรวจสอบเอกสาร</a> · Google Apps Script + Google Sheets</span></div></footer>';
  }
  function pub(r, inner, top) { return siteHead(r) + comBanner(r) + (top || '') + '<main class="pub"><div class="wrap">' + inner + '</div></main>' + siteFoot(); }
  function slideArt(x, paused) { var src = x.type === 'image/gif' && paused && x.still ? x.still : x.url; return frImg(src, x.pos, '', true); }
  function coverSlides(s) { return (s.cover ? [{ url: s.cover, type: s.coverType, still: s.coverStill, cap: s.coverCaption, pos: s.coverPos }] : []).concat(s.coverSlides || []); }

  function avatarHtml(cls) {
    var s = D.settings;
    return '<div class="avatar ' + (cls || '') + '">' + (s.avatar ? frImg(s.avatar, s.avatarPos, 'รูป ' + s.name) : esc((s.nick || s.name || 'ครู').replace(/^ครู/, '').slice(0, 2)) + '<small>รูปครู</small>') + '</div>';
  }
  function cover() {
    var s = st(), sl = coverSlides(s), multi = sl.length > 1 && +s.rotSec > 0;
    var anyGif = sl.some(function (x) { return x.type === 'image/gif' && x.still; });
    var bg = sl.length > 1 ? '<div class="cover-bg rot rot-kb" data-cap="cover-cap-t">' + sl.map(function (x, i) { return '<div class="rot-i' + (i === 0 ? ' on' : '') + '" data-cap="' + esc(x.cap || '') + '" aria-hidden="' + (i ? 'true' : 'false') + '">' + slideArt(x, S.coverPaused) + '</div>'; }).join('') + '</div>'
      : '<div class="cover-bg">' + (sl[0] ? slideArt(sl[0], S.coverPaused) : '') + '</div>';
    var tls = (s.taglines || []).filter(String);
    var tl = tls.length > 1 ? '<p class="tag rot rot-text">' + tls.map(function (t, i) { return '<span class="rot-i' + (i === 0 ? ' on' : '') + '">' + esc(t) + '</span>'; }).join('') + '</p>' : (s.tagline ? '<p class="tag">' + esc(s.tagline) + '</p>' : '');
    var cap0 = (sl[0] && sl[0].cap) || '';
    return '<section class="cover' + (S.coverPaused ? ' paused' : '') + '" aria-label="ภาพปก" data-rot-host="1">' + bg + (sl.length ? '' : GLYPHS) + '<div class="cover-shade"></div>' + (sl.length > 1 ? rotDots(sl.length, 'ภาพปกที่') : '') +
      '<div class="cover-cap">' + (cap0 || sl.length > 1 ? '<span>' + ic('image', 13) + ' <span id="cover-cap-t" class="cap-t">' + esc(cap0) + '</span></span>' : '<span></span>') + (anyGif || multi ? '<button class="btn on-dark" data-act="cover-pause" aria-pressed="' + (S.coverPaused ? 'true' : 'false') + '">' + ic(S.coverPaused ? 'play' : 'x', 14) + ' ' + (S.coverPaused ? 'เล่นภาพเคลื่อนไหว' : 'หยุดภาพเคลื่อนไหว') + '</button>' : '') + '</div>' +
      '<div class="cover-in">' + avatarHtml() + '<div class="cover-t"><span class="eyebrow-d">แฟ้มสะสมผลงานครู · ปีงบประมาณ ' + S.fy + '</span><h1>' + esc(s.name) + '</h1>' + tl +
      '<div class="cover-chips"><span>ตำแหน่ง ' + esc(s.position) + '</span>' + (s.subject ? '<span>' + esc(s.subject) + '</span>' : '') + '<span>' + esc(s.school) + ' ' + esc(s.area) + '</span></div>' +
      '<div class="row" style="margin-top:8px"><a class="btn light" href="#pa">' + ic('file', 16) + ' แฟ้ม PA ปีงบ ' + S.fy + '</a><a class="btn on-dark" href="#works">' + ic('folder', 16) + ' คลังผลงาน</a><a class="btn on-dark" href="#profile">' + ic('user', 16) + ' ประวัติส่วนตัว</a><a class="btn on-dark" href="#videos">' + ic('video', 16) + ' วิดีโอ</a><a class="btn on-dark" href="#awards">' + ic('award', 16) + ' รางวัล/อบรม</a><a class="btn on-dark" href="#systems">' + ic('code', 16) + ' ระบบที่จัดทำ</a></div></div></div></section>';
  }
  function eduHtml() {
    if (!D.education.length) return '<p class="small muted">ยังไม่มีข้อมูล</p>';
    return D.education.map(function (e) {
      return '<div class="tl-item edu"><span class="logo">' + (e.logoUrl ? '<img src="' + esc(e.logoUrl) + '" alt="โลโก้ ' + esc(e.inst) + '">' : ic('grad', 24)) + '</span><span class="edu-t"><span class="y">' + blank(e.year) + '</span><span class="t">' + blank(e.level) + '</span><span class="small">' + blank(e.degree) + '</span><span class="small muted">' + blank(e.inst) + '</span></span></div>';
    }).join('');
  }
  function careerHtml() {
    if (!D.career.length) return '<p class="small muted">ยังไม่มีข้อมูล</p>';
    return D.career.map(function (c) { return '<div class="tl-item edu"><span class="logo">' + (c.logoUrl ? '<img src="' + esc(c.logoUrl) + '" alt="โลโก้ ' + esc(c.place) + '">' : ic('brief', 24)) + '</span><span class="edu-t"><span class="y">' + blank(c.period) + '</span><span class="t">' + blank(c.role) + '</span><span class="small muted">' + blank(c.place) + '</span></span></div>'; }).join('');
  }
  function fieldsHtml(n) {
    var f = (D.settings.profileFields || []).slice(0, n || 99);
    return f.length ? '<dl class="kvlist" style="margin-top:12px">' + f.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + blank(x[1]) + '</dd>'; }).join('') + '</dl>' : '<p class="small muted" style="margin-top:10px">ยังไม่มีข้อมูล</p>';
  }
  function skillsHtml() {
    return (D.settings.skills || []).map(function (k) { return '<span class="chip ind" style="font-size:13.5px;padding:4px 12px">' + esc(k) + '</span>'; }).join('');
  }

  function pHome() {
    var s = D.settings, skills = skillsHtml();
    return pub('home',
      homeStats() + '<section class="sec grid3" style="align-items:start">' +
        '<div class="card"><div class="sec-h"><h3>' + ic('user', 18) + ' ข้อมูลส่วนตัว</h3><a href="#profile" class="small">ประวัติเต็ม ' + ic('chev', 13) + '</a></div>' + fieldsHtml(7) + '</div>' +
        '<div class="card"><div class="sec-h"><h3>' + ic('grad', 18) + ' ประวัติการศึกษา</h3></div><div class="tline" style="margin-top:14px">' + eduHtml() + '</div></div>' +
        '<div class="card"><div class="sec-h"><h3>' + ic('brief', 18) + ' ประวัติการทำงาน</h3></div><div class="tline" style="margin-top:14px">' + careerHtml() + '</div></div>' +
      '</section>' + homeEval() +
      (s.philosophy || skills ? '<section class="sec"><div class="grid2" style="align-items:start">' +
        (s.philosophy ? '<div class="card"><h3>ปรัชญาการสอน</h3><blockquote class="quote">' + blank(s.philosophy) + '</blockquote></div>' : '') +
        (skills ? '<div class="card"><h3>ความเชี่ยวชาญ</h3><div class="row" style="gap:6px;margin-top:10px">' + skills + '</div></div>' : '') +
      '</div></section>' : '') + homeSections() + homeSurveyCta(),
      cover());
  }

  function pProfile() {
    var s = D.settings, skills = skillsHtml();
    var intro = C().videos.filter(function (v) { return v.type === 'intro' && shown(v); })[0];
    var aw = C().awards.filter(shown).sort(byDate);
    var awHtml = aw.slice(0, 8).map(function (w) { return '<button class="todo" data-act="open-award" data-id="' + w.id + '" style="width:100%;text-align:left;background:none;border:0;font:inherit;cursor:pointer"><span class="dot ' + (w.type === 'award' ? 'warn' : 'info') + '"></span><span style="flex:1">' + esc(w.title) + '</span><span class="small muted num">' + fd(w.date) + '</span></button>'; }).join('');
    return pub('profile',
      '<div class="card raised hero-main">' + avatarHtml() + '<div class="hero-t"><span class="eyebrow">ประวัติส่วนตัว</span><h1>' + esc(s.name) + '</h1>' + (s.tagline ? '<p class="muted">' + esc(s.tagline) + '</p>' : '') + (s.bio ? '<p>' + esc(s.bio) + '</p>' : '') + (intro ? '<div class="row"><button class="btn" data-act="open-video" data-id="' + intro.id + '">' + ic('video', 16) + ' วิดีโอแนะนำตัว</button></div>' : '') + '</div></div>' +
      '<section class="sec"><div class="prof-grid"><div style="display:flex;flex-direction:column;gap:16px">' +
        '<div class="card"><h3>' + ic('user', 18) + ' ข้อมูลส่วนตัว</h3>' + fieldsHtml() + '</div>' +
        (s.philosophy ? '<div class="card"><h3>ปรัชญาการสอน</h3><blockquote class="quote">' + blank(s.philosophy) + '</blockquote></div>' : '') +
        (skills ? '<div class="card"><h3>ความเชี่ยวชาญ</h3><div class="row" style="gap:6px;margin-top:10px">' + skills + '</div></div>' : '') + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:16px">' +
        '<div class="card"><h3>' + ic('grad', 18) + ' ประวัติการศึกษา</h3><div class="tline" style="margin-top:14px">' + eduHtml() + '</div></div>' +
        '<div class="card"><h3>' + ic('brief', 18) + ' ประวัติการทำงาน</h3><div class="tline" style="margin-top:14px">' + careerHtml() + '</div></div>' +
        (awHtml ? '<div class="card"><h3>' + ic('award', 18) + ' รางวัล เกียรติบัตร และการอบรม</h3><div style="margin-top:6px">' + awHtml + '</div><a href="#awards" class="small" style="display:inline-block;margin-top:8px">ดูทั้งหมด ' + aw.length + ' รายการ ' + ic('chev', 13) + '</a></div>' : '') + '</div></div></section>');
  }

  function pLogin() {
    var s = D.settings;
    return '<div class="login-wrap"><div class="login-art"><div class="brand" style="color:#fff">' + seal() + '<span class="brand-t"><b>แฟ้มผลงานและการประเมินครู</b><span style="color:#cfe6df">' + esc(s.school) + '</span></span></div>' +
      '<div style="display:flex;flex-direction:column;gap:14px"><h1>จัดการแฟ้มผลงานและการประเมินได้ในที่เดียว</h1><ul><li>แก้ประวัติ ภาพปก และการศึกษาได้เอง</li><li>เพิ่มผลงาน ภาพกิจกรรม วิดีโอ รางวัล และระบบที่จัดทำ</li><li>ตั้งปีงบประมาณ ธีมสี และชุดธีมทั้งเว็บ</li><li>ทุกการแก้ไขถูกบันทึกไว้ตรวจย้อนหลังได้</li></ul></div>' +
      '<p class="small" style="opacity:.75">รหัสผ่านถูกแฮชพร้อม salt ที่ฝั่ง GAS · ล็อก 15 นาทีเมื่อใส่ผิด 5 ครั้ง</p></div>' +
      '<div class="login-box"><div class="login-card"><a href="#home" class="small">' + ic('left', 14) + ' กลับหน้าสาธารณะ</a><h2>เข้าสู่ระบบผู้ดูแล</h2>' +
      '<form id="login-form" class="card raised" style="display:flex;flex-direction:column;gap:14px">' + (S.loginErr ? '<div class="err">' + esc(S.loginErr) + '</div>' : '') +
      '<div class="field"><label for="lg-user">ชื่อผู้ใช้</label><input id="lg-user" class="inp" autocomplete="username" autocapitalize="off" spellcheck="false"></div>' +
      '<div class="field"><label for="lg-pass">รหัสผ่าน</label><div style="position:relative"><input id="lg-pass" type="password" class="inp" autocomplete="current-password"><button type="button" class="btn icon sm" data-act="toggle-pass" style="position:absolute;right:4px;top:4px;border:0" aria-label="แสดงรหัสผ่าน">' + ic('eye', 16) + '</button></div></div>' +
      chk('lg-remember', false, 'จำการเข้าสู่ระบบในเครื่องนี้ 7 วัน (เฉพาะเครื่องส่วนตัว)') +
      '<button class="btn primary" type="submit" id="lg-btn" style="justify-content:center">' + ic('lock', 16) + ' เข้าสู่ระบบ</button></form><a class="card com-link" href="#committee">' + ic('shield', 20) + '<span><b>สำหรับคณะกรรมการประเมิน PA</b><span class="small muted">เข้าระบบด้วยรหัสกรรมการ</span></span>' + ic('chev', 16) + '</a></div></div></div>';
  }

  /* หน้าแจ้งเมื่อยังไม่ได้ตั้งค่า หรือโหลดข้อมูลไม่ได้ */
  function pSetup() {
    return '<main class="pub"><div class="wrap" style="max-width:760px;padding-top:48px"><div class="card raised" style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">ตั้งค่าระบบ</span><h1>ยังไม่ได้เชื่อมต่อ Google Apps Script</h1>' +
      '<p>เปิดไฟล์ <span class="mono">config.js</span> แล้ววางลิงก์ Web App ที่ได้จาก Apps Script (ลงท้ายด้วย <span class="mono">/exec</span>) ในช่อง <span class="mono">GAS_URL</span> จากนั้นอัปโหลดไฟล์ขึ้น GitHub อีกครั้ง เว็บจะอัปเดตให้เองภายในไม่กี่นาที</p>' +
      '<p class="small muted">ค่าปัจจุบัน: <span class="mono">' + esc(GAS_URL || '(ว่าง)') + '</span></p></div></div></main>';
  }
  function pLoadError() {
    return '<main class="pub"><div class="wrap" style="max-width:760px;padding-top:48px"><div class="card raised" style="display:flex;flex-direction:column;gap:12px"><span class="eyebrow">โหลดข้อมูลไม่สำเร็จ</span><h1>เชื่อมต่อฐานข้อมูลไม่ได้</h1><div class="err">' + esc(S.loadErr) + '</div>' +
      '<p class="small muted">ตรวจว่า Deploy เป็น Web app แบบ Execute as: Me และ Who has access: Anyone และลิงก์ใน config.js ถูกต้อง</p><div><button class="btn primary" data-act="retry">' + ic('refresh', 16) + ' ลองใหม่</button></div></div></div></main>';
  }


  /* =====================================================================
     หลังบ้านแอดมิน
     ===================================================================== */
  function adminShell(r, title, sub, actions, inner) {
    function L(id, icon, t, cnt) { return '<a href="#' + id + '" class="' + (r === id ? 'on' : '') + '"' + (r === id ? ' aria-current="page"' : '') + '>' + ic(icon, 18) + ' ' + t + (cnt ? '<span class="cnt">' + cnt + '</span>' : '') + '</a>'; }
    var must = D.admin && D.admin.mustChange;
    return '<div class="admin"><nav class="aside" aria-label="เมนูหลังบ้าน"><a class="brand" href="#admin">' + seal() + '<span class="brand-t"><b>หลังบ้าน</b><span>แฟ้มผลงานและการประเมิน</span></span></a>' +
      '<div class="grp">ภาพรวม</div>' + L('admin', 'grid', 'แดชบอร์ด') +
      '<div class="grp">ข้อมูลครู</div>' + L('admin-profile', 'user', 'หน้าปกและประวัติ') +
      '<div class="grp">แฟ้ม PA ปีงบ ' + S.fy + '</div>' + L('admin-agreement', 'pen', 'ข้อตกลง PA') + L('admin-pa', 'file', 'แฟ้ม PA') + L('admin-idplan', 'target', 'ID Plan') + L('admin-books', 'book', 'เล่มเอกสาร PDF', (D.content.books || []).length) + L('admin-checklist', 'check', 'เช็กลิสต์ก่อนส่ง') + L('admin-committee', 'users', 'กรรมการและผลประเมิน') + L('admin-requests', 'chat', 'คำขอหลักฐาน', reqOpenN()) +
      '<div class="grp">การประเมินอื่น</div>' + L('admin-salary', 'coins', 'เลื่อนเงินเดือน') + L('admin-survey', 'chat', 'แบบประเมินความพึงพอใจ') +
      '<div class="grp">ผลงาน</div>' + L('admin-works', 'folder', 'คลังผลงาน', D.content.works.length) + L('admin-gallery', 'image', 'ภาพกิจกรรม', D.content.albums.length) + L('admin-videos', 'video', 'วิดีโอ', D.content.videos.length) + L('admin-awards', 'award', 'รางวัล/อบรม', D.content.awards.length) + L('admin-systems', 'code', 'ระบบที่จัดทำ', D.content.systems.length) +
      '<div class="grp">เครื่องมือ</div>' + L('admin-calendar', 'cal', 'ปฏิทิน') + L('admin-calc', 'calc', 'คำนวณผลก่อน–หลังเรียน') + L('admin-sync', 'refresh', 'เชื่อมข้อมูลจากระบบ') + L('admin-ai', 'spark', 'ผู้ช่วย AI เขียนรายงาน') + L('admin-stats', 'chart', 'สถิติและกราฟ') + L('admin-verify', 'shield', 'ตรวจสอบเอกสาร (QR)') + '<a href="#report">' + ic('print', 18) + ' รายงาน PDF</a><a href="#present">' + ic('slides', 18) + ' โหมดนำเสนอ</a>' +
      '<div class="grp">ระบบ</div>' + L('admin-years', 'cal', 'ปีงบประมาณและสีธีม') + L('admin-themes', 'spark', 'ชุดธีมและฟอนต์') + L('admin-settings', 'gear', 'ตั้งค่า', must ? '!' : 0) + L('admin-ops', 'link', 'การเชื่อมต่อ (LINE · AI)') + L('admin-backup', 'cloud', 'สำรองข้อมูล') + L('admin-security', 'shield', 'ความปลอดภัย', opsSum().twofa ? 0 : '!') + L('admin-logs', 'list', 'บันทึกการใช้งาน') +
      '<a href="#home">' + ic('eye', 18) + ' ดูหน้าสาธารณะ</a><button class="lnk" data-act="logout">' + ic('logout', 18) + ' ออกจากระบบ</button></nav>' +
      '<main class="amain"><div class="ctx-bar"><b class="small">ปีงบที่ดูอยู่</b>' + fySelect('fy-sel-a') + '<span class="small muted">สีของหลังบ้านและหน้าสาธารณะเปลี่ยนตามปีงบที่เลือก</span><span class="ctx-clock">' + clock() + '</span></div>' +
      (must && r !== 'admin-settings' ? '<div class="note warn-note">' + ic('shield', 15) + ' ยังใช้รหัสผ่านชั่วคราวอยู่ <a href="#admin-settings">เปลี่ยนรหัสผ่านตอนนี้</a></div>' : '') +
      dirtyBar() + '<div class="ahead"><div><h1>' + title + '</h1>' + (sub ? '<p class="muted">' + sub + '</p>' : '') + '</div><div class="row">' + (actions || '') + '</div></div>' + inner + '</main></div>';
  }

  /* ---------- แดชบอร์ด ---------- */
  function aDash() {
    var s = D.settings, sc = profileScore(), logs = D.logs.slice(0, 6);
    var prevIn = D.logs.filter(function (l) { return l.action === 'เข้าสู่ระบบ'; })[1];
    var todo = sc.items.filter(function (x) { return !x[1]; }).map(function (x) { return '<a class="todo" href="#' + x[2] + '"><span class="dot warn"></span><span style="flex:1">เพิ่ม' + esc(x[0]) + '</span>' + ic('chev', 14) + '</a>'; }).join('');
    if (D.admin && D.admin.mustChange) todo = '<a class="todo" href="#admin-settings"><span class="dot bad"></span><span style="flex:1">เปลี่ยนรหัสผ่านชั่วคราว</span>' + ic('chev', 14) + '</a>' + todo;
    var c = D.content, fyW = c.works.filter(function (w) { return inFy(w.date, S.fy); }).length;
    var noFile = c.works.filter(function (w) { return !w.fileUrl && !w.link; }).length, noLink = c.videos.filter(function (v) { return !v.url; }).length;
    if (noFile) todo += '<a class="todo" href="#admin-works"><span class="dot warn"></span><span style="flex:1">ผลงานที่ยังไม่มีไฟล์หรือลิงก์ ' + noFile + ' รายการ</span>' + ic('chev', 14) + '</a>';
    if (noLink) todo += '<a class="todo" href="#admin-videos"><span class="dot warn"></span><span style="flex:1">วิดีโอที่ยังไม่ใส่ลิงก์ ' + noLink + ' รายการ</span>' + ic('chev', 14) + '</a>';
    todo = reqTodo() + todo + comTodo() + evalTodo() + opsTodo();
    return adminShell('admin', 'สวัสดีครับ ' + esc(s.nick || s.name), 'ภาพรวมของแฟ้มผลงาน · ปีงบประมาณที่แสดงในหน้าหลัก ' + (s.defaultFy || '-'), '<a class="btn" href="#home">' + ic('eye', 16) + ' ดูหน้าสาธารณะ</a>',
      '<div class="grid4"><div class="kpi"><span class="l">ความครบของหน้าประวัติ</span><span class="v">' + sc.pct + '%</span><div class="prog"><i style="width:' + sc.pct + '%"></i></div></div>' +
      '<a class="kpi" href="#admin-works"><span class="l">ผลงานทั้งหมด</span><span class="v">' + c.works.length + '</span><span class="small muted">ปีงบ ' + S.fy + ' · ' + fyW + ' รายการ</span></a>' +
      '<a class="kpi" href="#admin-gallery"><span class="l">ภาพกิจกรรม</span><span class="v">' + c.photos.length + '</span><span class="small muted">' + c.albums.length + ' อัลบั้ม · วิดีโอ ' + c.videos.length + ' คลิป</span></a>' +
      '<a class="kpi" href="#admin-awards"><span class="l">ชั่วโมงพัฒนาตนเอง ปีงบ ' + S.fy + '</span><span class="v">' + fyHours(S.fy) + '</span><span class="small muted">รางวัล/อบรม ' + c.awards.length + ' · ระบบ ' + c.systems.length + '</span></a></div><div class="grid4" style="margin-top:12px">' +
      '<div class="kpi"><span class="l">ประวัติการศึกษา</span><span class="v">' + D.education.length + ' <small class="muted" style="font-size:15px">ระดับ</small></span></div>' +
      '<div class="kpi"><span class="l">ปีงบประมาณในระบบ</span><span class="v">' + D.years.length + '</span></div>' +
      '<div class="kpi"><span class="l">เข้าสู่ระบบครั้งก่อน</span><span class="v" style="font-size:18px">' + (prevIn ? fdt(prevIn.at) : 'ครั้งแรก') + '</span></div></div>' +
      '<div class="stat-grid" style="margin-top:16px"><div class="card"><h3 style="margin-bottom:6px">สิ่งที่ควรทำต่อ</h3>' + (todo || '<p class="small muted">ข้อมูลหน้าประวัติครบแล้ว</p>') + '</div>' +
      '<div class="card"><div class="sec-h"><h3>การใช้งานล่าสุด</h3><a class="small" href="#admin-logs">ดูทั้งหมด</a></div>' + (logs.map(function (l) { return '<div class="todo"><span class="small muted num" style="white-space:nowrap">' + fdt(l.at) + '</span><span style="flex:1">' + esc(l.action) + '<span class="small muted"> ' + esc(l.detail) + '</span></span></div>'; }).join('') || '<p class="small muted">ยังไม่มี</p>') + '</div>' +
      '<div class="card"><h3 style="margin-bottom:6px">ไฟล์ข้อมูลของระบบ</h3>' + (D.admin && D.admin.sheetUrl ? '<a class="todo" href="' + esc(D.admin.sheetUrl) + '" target="_blank" rel="noopener">' + ic('list', 16) + '<span style="flex:1">Google Sheet ฐานข้อมูล</span>' + ic('ext', 14) + '</a>' : '') + (D.admin && D.admin.folderUrl ? '<a class="todo" href="' + esc(D.admin.folderUrl) + '" target="_blank" rel="noopener">' + ic('folder', 16) + '<span style="flex:1">โฟลเดอร์ไฟล์ใน Google Drive</span>' + ic('ext', 14) + '</a>' : '') + '<p class="small muted" style="margin-top:8px">เวอร์ชันระบบ ' + esc(D.version) + '</p></div>' +
      '<div class="card"><h3 style="margin-bottom:6px">ทางลัด</h3><div class="row" style="gap:6px"><a class="btn sm" href="#admin-pa">' + ic('file', 14) + ' แฟ้ม PA</a><a class="btn sm" href="#admin-agreement">' + ic('pen', 14) + ' ข้อตกลง</a><a class="btn sm" href="#admin-idplan">' + ic('target', 14) + ' ID Plan</a><a class="btn sm" href="#admin-committee">' + ic('users', 14) + ' กรรมการ</a><button class="btn sm" data-act="c-new" data-k="works">' + ic('plus', 14) + ' ผลงาน</button><button class="btn sm" data-act="c-new" data-k="albums">' + ic('plus', 14) + ' อัลบั้ม</button><button class="btn sm" data-act="c-new" data-k="videos">' + ic('plus', 14) + ' วิดีโอ</button><button class="btn sm" data-act="c-new" data-k="awards">' + ic('plus', 14) + ' รางวัล/อบรม</button><button class="btn sm" data-act="c-new" data-k="systems">' + ic('plus', 14) + ' ระบบ</button></div></div>' +
      dashExtra() + '</div>');
  }

  /* ---------- หน้าปกและประวัติ ---------- */
  function aProfile() {
    var d = ensureDraft(), s = d.s;
    var gifTxt = s.cover ? '<span class="chip ' + (s.coverType === 'image/gif' ? 'gold' : '') + '">' + (s.coverType === 'image/gif' ? 'GIF เคลื่อนไหว' : 'ภาพนิ่ง') + ' · ' + fix((+s.coverSize || 0) / 1048576, 1) + ' MB</span>' : '';
    var prev = '<div class="cover-prev"><div class="cover-bg">' + (s.cover ? frImg(s.cover, s.coverPos, '', true) : '') + '</div>' + (s.cover ? '' : GLYPHS) + '<div class="cover-shade"></div><div class="cp-t"><b>' + esc(s.name) + '</b><span class="small">' + esc(s.tagline) + '</span></div></div>';
    var pf = (s.profileFields || []).map(function (f, i) {
      return '<div class="pf-row"><input class="inp" data-b="pf.' + i + '.0" value="' + esc(f[0]) + '" aria-label="หัวข้อ แถว ' + (i + 1) + '"><input class="inp" data-b="pf.' + i + '.1" value="' + esc(f[1]) + '" aria-label="ข้อมูล แถว ' + (i + 1) + '"><span class="row" style="gap:2px;flex-wrap:nowrap">' + mv('pf', i, s.profileFields.length) + '<button class="btn icon sm danger" data-act="row-del" data-k="pf" data-i="' + i + '" aria-label="ลบแถว ' + (i + 1) + '">' + ic('trash', 15) + '</button></span></div>';
    }).join('');
    var edu = d.edu.map(function (e, i) {
      return '<div class="erow"><span style="position:relative"><label class="logo-up" for="edu-logo-' + i + '" title="อัปโหลดโลโก้">' + (e.logoUrl ? '<img src="' + esc(e.logoUrl) + '" alt="">' : ic('upload', 18)) + '<span class="sr">อัปโหลดโลโก้สถานศึกษา แถว ' + (i + 1) + '</span></label><input type="file" id="edu-logo-' + i + '" data-up="edu" data-i="' + i + '" accept="' + upAccept('logo') + '" style="display:none">' + (e.logoUrl ? '<button class="iph-x" style="top:-6px;right:-6px" data-act="edu-logo-del" data-i="' + i + '" aria-label="ลบโลโก้ แถว ' + (i + 1) + '">' + ic('x', 12) + '</button>' : '') + '</span>' +
        '<input class="inp" data-b="edu.' + i + '.level" value="' + esc(e.level) + '" placeholder="ปริญญาตรี" aria-label="ระดับ แถว ' + (i + 1) + '"><input class="inp" data-b="edu.' + i + '.degree" value="' + esc(e.degree) + '" placeholder="ค.บ. คณิตศาสตร์" aria-label="วุฒิ/สาขา แถว ' + (i + 1) + '"><input class="inp" data-b="edu.' + i + '.inst" value="' + esc(e.inst) + '" placeholder="ชื่อสถานศึกษา" aria-label="สถานศึกษา แถว ' + (i + 1) + '"><input class="inp" data-b="edu.' + i + '.year" value="' + esc(e.year) + '" placeholder="2560" aria-label="ปีที่สำเร็จ แถว ' + (i + 1) + '">' +
        '<span class="row" style="gap:2px;flex-wrap:nowrap">' + mv('edu', i, d.edu.length) + '<button class="btn icon sm danger" data-act="row-del" data-k="edu" data-i="' + i + '" aria-label="ลบแถว ' + (i + 1) + '">' + ic('trash', 15) + '</button></span></div>';
    }).join('');
    var car = d.car.map(function (c, i) {
      return '<div class="erow c4"><span style="position:relative"><label class="logo-up" for="car-logo-' + i + '" title="อัปโหลดโลโก้">' + (c.logoUrl ? '<img src="' + esc(c.logoUrl) + '" alt="">' : ic('upload', 18)) + '<span class="sr">อัปโหลดโลโก้ที่ทำงาน แถว ' + (i + 1) + '</span></label><input type="file" id="car-logo-' + i + '" data-up="car" data-i="' + i + '" accept="' + upAccept('logo') + '" style="display:none">' + (c.logoUrl ? '<button class="iph-x" style="top:-6px;right:-6px" data-act="car-logo-del" data-i="' + i + '" aria-label="ลบโลโก้ แถว ' + (i + 1) + '">' + ic('x', 12) + '</button>' : '') + '</span>' +
        '<input class="inp" data-b="car.' + i + '.period" value="' + esc(c.period) + '" placeholder="2562 – ปัจจุบัน" aria-label="ช่วงเวลา แถว ' + (i + 1) + '"><input class="inp" data-b="car.' + i + '.role" value="' + esc(c.role) + '" placeholder="ตำแหน่ง" aria-label="ตำแหน่ง แถว ' + (i + 1) + '"><input class="inp" data-b="car.' + i + '.place" value="' + esc(c.place) + '" placeholder="หน่วยงาน" aria-label="หน่วยงาน แถว ' + (i + 1) + '">' +
        '<span class="row" style="gap:2px;flex-wrap:nowrap">' + mv('car', i, d.car.length) + '<button class="btn icon sm danger" data-act="row-del" data-k="car" data-i="' + i + '" aria-label="ลบแถว ' + (i + 1) + '">' + ic('trash', 15) + '</button></span></div>';
    }).join('');
    return adminShell('admin-profile', 'หน้าปกและประวัติ', 'ภาพปก รูปครู ข้อมูลส่วนตัว ประวัติการศึกษา และประวัติการทำงาน · รูปอัปโหลดทันที ข้อความกดบันทึกครั้งเดียว', '<a class="btn" href="#profile">' + ic('eye', 16) + ' ดูหน้าประวัติ</a><button class="btn primary" data-act="draft-save">' + ic('check', 16) + ' บันทึก</button>',
      '<div class="card" style="display:flex;flex-direction:column;gap:14px"><h3>ภาพปก (Banner)</h3>' + prev +
        '<div class="row"><label class="btn" for="cover-up">' + ic('upload', 16) + ' เลือกภาพปก</label><input id="cover-up" type="file" data-up="cover" accept="' + upAccept('cover') + '" style="display:none">' + (s.cover ? '<button class="btn" data-act="fr-edit" data-k="cover">' + ic('target', 16) + ' จุดโฟกัส / ย่อ–ขยาย</button><button class="btn danger" data-act="img-del" data-k="cover">' + ic('trash', 16) + ' ใช้ลายเริ่มต้น</button>' : '') + gifTxt + '</div>' +
        '<p class="small muted">JPG PNG WebP' + (upc('cover').gif ? ' หรือ GIF เคลื่อนไหว' : '') + ' ไม่เกิน ' + upc('cover').mb + ' MB · แนะนำ 1920 × 600 px · ภาพนิ่งถูกย่อก่อนอัปโหลด ส่วน GIF ส่งไฟล์เดิมเพื่อให้ยังเคลื่อนไหว</p>' +
        '<div class="field"><label for="b-cap">คำอธิบายภาพปกหลัก (ไม่บังคับ)</label><input id="b-cap" class="inp" data-b="s.coverCaption" value="' + esc(s.coverCaption) + '"></div></div>' + coverManager() +
      '<div class="card" style="display:flex;flex-direction:column;gap:14px;margin-top:16px"><h3>รูปครู</h3><div class="row" style="gap:16px;align-items:flex-start">' + avatarEdit(s) +
        '<div style="display:flex;flex-direction:column;gap:8px"><div class="row"><label class="btn" for="avatar-up">' + ic('upload', 16) + ' เลือกรูป</label><input id="avatar-up" type="file" data-up="avatar" accept="' + upAccept('avatar') + '" style="display:none">' + (s.avatar ? '<button class="btn" data-act="fr-edit" data-k="avatar">' + ic('target', 16) + ' จุดโฟกัส / ย่อ–ขยาย</button><button class="btn danger" data-act="img-del" data-k="avatar">' + ic('trash', 16) + ' ลบรูป</button>' : '') + '</div><span class="small muted">รูปแนวตั้ง สัดส่วนประมาณ 4:5 แสดงบนภาพปกและหน้าประวัติ</span></div></div></div>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:12px;margin-top:16px"><div class="sec-h"><h3>' + ic('user', 18) + ' ข้อมูลส่วนตัว</h3><button class="btn sm" data-act="row-add" data-k="pf">' + ic('plus', 15) + ' เพิ่มหัวข้อ</button></div>' +
        '<div class="pf-row h"><span>หัวข้อ</span><span>ข้อมูล</span><span></span></div>' + pf +
        '<div class="field"><label for="b-bio">แนะนำตัวสั้นๆ (หน้าประวัติ)</label><textarea id="b-bio" class="inp" data-b="s.bio">' + esc(s.bio) + '</textarea></div>' +
        '<div class="field"><label for="b-phil">ปรัชญาการสอน</label><textarea id="b-phil" class="inp" data-b="s.philosophy">' + esc(s.philosophy) + '</textarea></div>' +
        '<div class="field"><label for="b-skills">ความเชี่ยวชาญ (คั่นด้วยเครื่องหมายจุลภาค)</label><input id="b-skills" class="inp" data-b="skills" value="' + esc((s.skills || []).join(', ')) + '"></div>' +
        '<p class="small muted">หน้านี้เปิดให้บุคคลภายนอกดู ไม่ควรใส่เลขบัตรประชาชน ที่อยู่บ้าน หรือเบอร์โทรส่วนตัว · ข้อความในวงเล็บเหลี่ยม [ ] จะแสดงเป็นช่องที่ยังต้องกรอก</p></div>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:10px;margin-top:16px"><div class="sec-h"><h3>' + ic('grad', 18) + ' ประวัติการศึกษา</h3><button class="btn sm" data-act="row-add" data-k="edu">' + ic('plus', 15) + ' เพิ่มแถว</button></div>' +
        (d.edu.length ? '<div class="erow h"><span>โลโก้</span><span>ระดับ</span><span>วุฒิ / สาขา</span><span>สถานศึกษา</span><span>ปีที่สำเร็จ</span><span></span></div>' + edu : '<p class="small muted">ยังไม่มี กดเพิ่มแถว</p>') +
        '<p class="small muted">โลโก้สถานศึกษา PNG พื้นโปร่งใสดีที่สุด ไม่เกิน ' + upc('logo').mb + ' MB · เรียงจากล่าสุดไปเก่าสุด</p></div>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:10px;margin-top:16px"><div class="sec-h"><h3>' + ic('brief', 18) + ' ประวัติการทำงาน</h3><button class="btn sm" data-act="row-add" data-k="car">' + ic('plus', 15) + ' เพิ่มแถว</button></div>' +
        (d.car.length ? '<div class="erow c4 h"><span>โลโก้</span><span>ช่วงเวลา</span><span>ตำแหน่ง</span><span>หน่วยงาน</span><span></span></div>' + car : '<p class="small muted">ยังไม่มี กดเพิ่มแถว</p>') + '</div>');
  }
  function mv(k, i, n) {
    return '<button class="btn icon sm" data-act="row-mv" data-k="' + k + '" data-i="' + i + '" data-d="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="เลื่อนขึ้น">' + ic('chev', 15).replace('<svg', '<svg style="transform:rotate(-90deg)"') + '</button><button class="btn icon sm" data-act="row-mv" data-k="' + k + '" data-i="' + i + '" data-d="1"' + (i === n - 1 ? ' disabled' : '') + ' aria-label="เลื่อนลง">' + ic('chev', 15).replace('<svg', '<svg style="transform:rotate(90deg)"') + '</button>';
  }
  function avatarEdit(s) {
    return '<div class="avatar">' + (s.avatar ? frImg(s.avatar, s.avatarPos, '') : 'รูป<small>ยังไม่มีรูป</small>') + '</div>';
  }

  /* ---------- ปีงบประมาณและธีม ---------- */
  function aYears() {
    var s = st(), maxFy = D.years.reduce(function (m, y) { return Math.max(m, y.fy); }, 0) || fyNow(new Date()) - 1;
    var cards = D.years.slice().sort(function (a, b) { return b.fy - a.fy; }).map(function (y) {
      var t = themeOf(y), isDef = +s.defaultFy === y.fy, cu = { a: y.customA || t.a, cv: y.customCv || t.cv };
      function swb(k) { var th = THEMES[k]; return '<button class="swatch' + (y.theme === k ? ' on' : '') + '" data-act="set-theme" data-fy="' + y.fy + '" data-t="' + k + '" aria-pressed="' + (y.theme === k) + '" style="--sw:' + th.a + ';--sw2:' + th.cv + '"><span class="sw-c"></span>' + th.name + '</button>'; }
      var cr = contrast(cu.a, '#ffffff');
      var sw = '<div class="sw-group"><span>สีเข้ม</span><div class="swatches">' + Object.keys(THEMES).filter(function (k) { return !THEMES[k].pastel; }).map(swb).join('') + '</div></div>' +
        '<div class="sw-group"><span>พาสเทล (ภาพปกโทนสว่าง ตัวอักษรเข้ม)</span><div class="swatches">' + Object.keys(THEMES).filter(function (k) { return THEMES[k].pastel; }).map(swb).join('') + '</div></div>' +
        '<div class="sw-group"><span>กำหนดเอง</span><div class="custom-box' + (y.theme === 'custom' ? ' on' : '') + '"><span class="sw-c" id="cust-prev-' + y.fy + '" style="--sw:' + cu.a + ';--sw2:' + cu.cv + '"></span>' +
          '<label>สีหลัก <input type="color" value="' + cu.a + '" data-cust="' + y.fy + ':a" aria-label="สีหลัก ปีงบ ' + y.fy + '"></label><label>สีภาพปก <input type="color" value="' + cu.cv + '" data-cust="' + y.fy + ':cv" aria-label="สีภาพปก ปีงบ ' + y.fy + '"></label>' +
          '<span class="cbadge ' + (cr >= 4.5 ? 'ok' : 'no') + '" id="cust-badge-' + y.fy + '">' + (cr >= 4.5 ? 'อ่านง่าย' : 'สีหลักอ่อนเกินไป') + ' ' + fix(cr, 1) + ':1</span>' +
          '<button class="btn sm' + (y.theme === 'custom' ? ' primary' : '') + '" data-act="use-custom" data-fy="' + y.fy + '">' + (y.theme === 'custom' ? ic('check', 14) + ' ใช้อยู่' : 'ใช้สีที่กำหนดเอง') + '</button></div></div>';
      var rounds = '<div class="yr-round"><b>รอบประเมิน PA (ปีละ 1 ครั้ง)</b><span class="small muted">' + fd(roundRange(y.fy, 1)[0]) + ' – ' + fd(roundRange(y.fy, 2)[1]) + '</span></div>';
      return '<div class="card year-card' + (isDef ? ' def' : '') + '" style="--yc:' + t.a + ';--ycv:' + t.cv + '"><div class="year-band" style="color:' + (lum(t.cv) > 0.45 ? '#1b2430' : '#ffffff') + '"><span class="yb-fy">ปีงบประมาณ ' + y.fy + '</span><span>' + fd(roundRange(y.fy, 1)[0]) + ' – ' + fd(roundRange(y.fy, 2)[1]) + '</span>' + (isDef ? '<span class="chip" style="background:#fff;color:' + (lum(t.cv) > 0.45 ? t.a : t.cv) + '">' + ic('home', 13) + ' แสดงในหน้าหลัก</span>' : '') + '</div>' +
        '<div class="year-body"><div class="field"><label>ธีมสีของปีนี้</label>' + sw + '</div><div class="yr-rounds">' + rounds + '</div>' +
        '<div class="row">' + (isDef ? '' : '<button class="btn primary" data-act="set-default" data-fy="' + y.fy + '">' + ic('home', 16) + ' ตั้งเป็นปีที่แสดงในหน้าหลัก</button>') + '<button class="btn" data-act="view-year" data-fy="' + y.fy + '">' + ic('eye', 16) + ' ดูหน้าหลักของปีนี้</button>' + (isDef ? '' : '<button class="btn danger" data-act="year-del" data-fy="' + y.fy + '">' + ic('trash', 16) + ' ลบปีนี้</button>') + '</div></div></div>';
    }).join('');
    return adminShell('admin-years', 'ปีงบประมาณและธีมสี', 'ปีที่ตั้งไว้จะเปิดเป็นค่าเริ่มต้นในหน้าหลัก สีของเว็บเปลี่ยนตามปีงบประมาณที่กำลังดู', '<button class="btn primary" data-act="year-add" data-fy="' + (maxFy + 1) + '">' + ic('plus', 16) + ' เพิ่มปีงบประมาณ ' + (maxFy + 1) + '</button>',
      '<div class="note">ผู้เยี่ยมชมเปลี่ยนปีได้จากปุ่มปีงบประมาณบนแถบเมนู แต่ทุกครั้งที่เปิดเว็บจะเริ่มที่ปีที่ตั้งไว้ที่นี่ · การเลือกธีมบันทึกทันที</div><div style="display:flex;flex-direction:column;gap:16px;margin-top:14px">' + (cards || '<div class="card empty">ยังไม่มีปีงบประมาณ</div>') + '</div>');
  }

  /* ---------- ตั้งค่า ---------- */
  function aSettings() {
    var s = ensureDraft().s, must = D.admin && D.admin.mustChange;
    function inp(k, label, hint) { return '<div class="field"><label for="b-' + k + '">' + label + '</label><input id="b-' + k + '" class="inp" data-b="s.' + k + '" value="' + esc(s[k]) + '">' + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</div>'; }
    var fx = [['zoom', 'ขยายในกรอบ'], ['pop', 'เด้งออกมา'], ['spot', 'สปอตไลต์'], ['off', 'ปิด']];
    var pw = '<div class="card" id="pw-card" style="display:flex;flex-direction:column;gap:12px' + (must ? ';outline:2px solid var(--bad);outline-offset:2px' : '') + '"><h3>เปลี่ยนรหัสผ่าน</h3>' + (must ? '<div class="err">ตอนนี้ยังใช้รหัสผ่านชั่วคราวจากการติดตั้ง กรุณาตั้งรหัสผ่านใหม่</div>' : '') +
      '<div class="field"><label for="pw-old">รหัสผ่านปัจจุบัน</label><input id="pw-old" type="password" class="inp" autocomplete="current-password"></div><div class="grid2"><div class="field"><label for="pw-new">รหัสผ่านใหม่</label><input id="pw-new" type="password" class="inp" autocomplete="new-password"></div><div class="field"><label for="pw-new2">ยืนยันรหัสผ่านใหม่</label><input id="pw-new2" type="password" class="inp" autocomplete="new-password"></div></div>' +
      '<span class="hint">อย่างน้อย 8 ตัว มีทั้งตัวอักษรและตัวเลข · เปลี่ยนแล้วอุปกรณ์อื่นจะถูกออกจากระบบ</span><div id="pw-msg"></div><div><button class="btn primary" data-act="pw-save">' + ic('lock', 16) + ' เปลี่ยนรหัสผ่าน</button></div></div>';
    return adminShell('admin-settings', 'ตั้งค่า', 'ข้อมูลเจ้าของแฟ้ม โลโก้ ค่าเริ่มต้นของผลงาน เอฟเฟค และรหัสผ่าน · ชุดธีมและฟอนต์อยู่ที่เมนู “ชุดธีมและฟอนต์”', '<button class="btn primary" data-act="draft-save">' + ic('check', 16) + ' บันทึกการตั้งค่า</button>',
      '<div class="grid2" style="align-items:start"><div style="display:flex;flex-direction:column;gap:14px">' + (must ? pw : '') +
      '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>ข้อมูลเจ้าของแฟ้ม</h3>' + inp('name', 'ชื่อ–สกุล') + '<div class="grid2">' + inp('nick', 'ชื่อที่แสดง') + inp('position', 'ตำแหน่ง/วิทยฐานะ') + '</div>' + inp('subject', 'กลุ่มสาระ') + '<div class="grid2">' + inp('school', 'โรงเรียน') + inp('area', 'สังกัด') + '</div>' + inp('duty', 'หน้าที่') + '</div>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>โลโก้โรงเรียน</h3><div class="row" style="gap:16px">' + seal('big') + '<div style="display:flex;flex-direction:column;gap:8px"><div class="row"><label class="btn" for="logo-up">' + ic('upload', 16) + ' อัปโหลดโลโก้</label><input id="logo-up" type="file" data-up="logo" accept="' + upAccept('logo') + '" style="display:none">' + (s.logo ? '<button class="btn" data-act="fr-edit" data-k="logo">' + ic('target', 16) + ' ย่อ–ขยาย</button>' : '') + (s.logo ? '<button class="btn danger" data-act="img-del" data-k="logo">' + ic('trash', 16) + ' ลบโลโก้</button>' : '') + '</div><span class="hint small muted">PNG พื้นหลังโปร่งใส ไม่เกิน 2 MB ใช้ที่หัวเว็บ หลังบ้าน หน้าเข้าสู่ระบบ วงแหวนโหลด และไอคอนแท็บ</span></div></div>' + inp('initials', 'อักษรย่อเมื่อไม่มีโลโก้') + '</div>' +
      '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>ค่าเริ่มต้นของผลงาน</h3><div class="grid2"><div class="field"><label for="b-defvis">สิทธิ์เริ่มต้นเมื่อเพิ่มรายการใหม่</label><select id="b-defvis" class="inp" data-b="s.defaultVis">' + Object.keys(VIS).map(function (k) { return '<option value="' + k + '"' + ((s.defaultVis || 'public') === k ? ' selected' : '') + '>' + VIS[k] + '</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="b-hgoal">เป้าชั่วโมงพัฒนาตนเองต่อปี</label><input id="b-hgoal" type="number" min="0" class="inp" data-b="s.hoursGoal" value="' + (+s.hoursGoal || 20) + '"></div></div>' +
        '<b class="small">ใครเห็นเอกสาร PA ของแต่ละปีได้บ้าง</b><div class="grid3">' + [['pa', 'แฟ้ม PA'], ['agree', 'ข้อตกลง PA'], ['idp', 'ID Plan']].map(function (x) { var dv = (s.docVis || {})[x[0]] || 'public'; return '<div class="field"><label for="b-dv-' + x[0] + '">' + x[1] + '</label><select id="b-dv-' + x[0] + '" class="inp" data-b="docVis.' + x[0] + '">' + Object.keys(VIS).map(function (k) { return '<option value="' + k + '"' + (dv === k ? ' selected' : '') + '>' + VIS[k] + '</option>'; }).join('') + '</select></div>'; }).join('') + '</div></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:14px"><div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>การแสดงผลและเอฟเฟค (ทุกคนเห็น)</h3>' +
        '<label class="row small" style="gap:8px"><input type="checkbox" data-b="s.fxGlow"' + (s.fxGlow ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> เอฟเฟคเรืองแสง (ปุ่ม การ์ด และภาพปก)</label>' +

        '<div class="field"><label>เอฟเฟครูปภาพเมื่อชี้เมาส์</label><div class="seg" role="group">' + fx.map(function (o) { return '<button type="button" data-act="phfx-set" data-v="' + o[0] + '" class="' + (s.phFx === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div><span class="hint">ลองชี้เมาส์ที่รูปตัวอย่างด้านล่าง ใช้กับภาพกิจกรรม ผลงาน และเกียรติบัตร</span></div>' +
        '<div class="ind-photos phfx-prev">' + [['ค่ายคณิตศาสตร์', 168], ['กิจกรรมกลุ่ม', 30], ['รับเกียรติบัตร', 260]].map(function (p) { return '<button type="button" tabindex="-1">' + ph(p[1], 'image', p[0]) + '</button>'; }).join('') + '</div>' +
        '<div class="grid2"><div class="field"><label for="b-perpub">รายการต่อหน้า (หน้าสาธารณะ)</label><select id="b-perpub" class="inp" data-b="s.perPublic">' + [4, 6, 8, 9, 12, 16, 24].map(function (n) { return '<option value="' + n + '"' + (+s.perPublic === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></div><div class="field"><label for="b-peradm">แถวต่อหน้า (หลังบ้าน)</label><select id="b-peradm" class="inp" data-b="s.perAdmin">' + [5, 10, 20, 50].map(function (n) { return '<option value="' + n + '"' + (+s.perAdmin === n ? ' selected' : '') + '>' + n + '</option>'; }).join('') + '</select></div></div>' +
        '</div>' + motionCard() +
      '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>การแสดงผลบนเครื่องนี้</h3>' + a11yControls() + '</div>' + (must ? '' : pw) +
      '<div class="card small" style="display:flex;flex-direction:column;gap:6px"><h3>ข้อมูลระบบ</h3><div class="muted">เวอร์ชัน ' + esc(D.version) + '</div><div class="muted" style="word-break:break-all">GAS: <span class="mono">' + esc(GAS_URL) + '</span></div></div></div></div>');
  }

  /* ---------- บันทึกการใช้งาน ---------- */
  function aLogs() {
    var q = (S.logQ || '').toLowerCase();
    var list = D.logs.filter(function (l) { return !q || (l.action + ' ' + l.detail + ' ' + l.actor).toLowerCase().indexOf(q) > -1; });
    var rows = pageOf(list, 'a-logs', perA()).map(function (l) { return '<tr><td class="num" style="white-space:nowrap">' + esc(l.at) + '</td><td>' + esc(l.actor) + '</td><td>' + esc(l.action) + '</td><td class="muted">' + esc(l.detail) + '</td></tr>'; }).join('');
    return adminShell('admin-logs', 'บันทึกการใช้งาน', 'การเข้าสู่ระบบ การแก้ไข และการอัปโหลดทั้งหมด (ชีต Logs) แสดง 300 รายการล่าสุด', '<button class="btn" data-act="logs-refresh">' + ic('refresh', 16) + ' โหลดใหม่</button>',
      '<div class="row" style="margin-bottom:12px"><input id="log-q" class="inp" style="max-width:320px" placeholder="ค้นหา เช่น เข้าสู่ระบบ" value="' + esc(S.logQ || '') + '" aria-label="ค้นหาบันทึก"></div>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>เวลา</th><th>ผู้ทำรายการ</th><th>การกระทำ</th><th>รายละเอียด</th></tr></thead><tbody>' + (rows || '<tr><td colspan="4" class="muted">ไม่พบรายการ</td></tr>') + '</tbody></table></div>' + pagerNav('a-logs'));
  }


  /* =====================================================================
     เฟส 2: การเคลื่อนไหว · ภาพวนสลับ · วงแหวนโหลดตามธีม · ชุดธีมและฟอนต์
     ===================================================================== */
  function motionOff() { return S.a11y.motion === 'off' || REDUCED; }

  /* ---------- ภาพวนสลับ (ทุกกล่องที่มีคลาส rot) ---------- */
  function rotDots(n, label) {
    var d = ''; for (var i = 0; i < n; i++) d += '<button type="button" class="' + (i === 0 ? 'on' : '') + '" data-act="rot-go" data-i="' + i + '" aria-label="' + label + ' ' + (i + 1) + '"></button>';
    return '<div class="rot-dots">' + d + '</div>';
  }
  function rotGo(el, i) {
    var items = [], k;
    for (k = 0; k < el.children.length; k++) if (el.children[k].classList.contains('rot-i')) items.push(el.children[k]);
    if (items.length < 2) return;
    i = ((i % items.length) + items.length) % items.length;
    items.forEach(function (it, j) { it.classList.toggle('on', j === i); it.setAttribute('aria-hidden', j === i ? 'false' : 'true'); });
    el.setAttribute('data-i', i);
    var host = el.closest('[data-rot-host]') || el.parentNode, dots = host.querySelectorAll('.rot-dots button');
    for (k = 0; k < dots.length; k++) dots[k].classList.toggle('on', k === i);
    var capId = el.getAttribute('data-cap'), cap = capId && document.getElementById(capId);
    if (cap) { cap.classList.add('swap'); setTimeout(function () { cap.textContent = items[i].getAttribute('data-cap') || ''; cap.classList.remove('swap'); }, 260); }
    el.setAttribute('data-next', Date.now() + rotMs(el));
  }
  function rotMs(el) { var m = (+st().rotSec || 5) * 1000; return el.classList.contains('rot-text') ? m * 1.6 : (el.classList.contains('rot-thumb') ? m * 1.2 : m); }
  setInterval(function () {
    if (!+st().rotSec || motionOff() || document.hidden) return;
    var els = document.querySelectorAll('.rot'), now = Date.now();
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.matches(':hover') || el.closest('.paused')) continue;
      var nx = +el.getAttribute('data-next') || 0;
      if (!nx) { el.setAttribute('data-next', now + rotMs(el) + (i % 6) * 650); continue; }
      if (now >= nx) rotGo(el, (+el.getAttribute('data-i') || 0) + 1);
    }
  }, 400);

  /* ---------- เฟดปรากฏเมื่อเลื่อนมาถึง ---------- */
  var REV_SEL = '.cover-t > *, .ahead, .kpi, .card, .album, .wcard, .sys-card, .tl-item, .sec-h, .sec > h2, .todo, .vmain, .vrow';
  var revIO = window.IntersectionObserver ? new IntersectionObserver(function (entries) {
    var k = 0;
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target, d = Math.min(k++, 8) * 70;
      revIO.unobserve(el);
      el.style.transitionDelay = d + 'ms';
      el.classList.add('in');
      setTimeout(function () { el.classList.remove('rv', 'in'); el.style.transitionDelay = ''; }, 900 + d);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }) : null;
  function revealInit(isNew) {
    if (!isNew || st().fxReveal === false || motionOff() || !revIO) return;
    var els = document.getElementById('app').querySelectorAll(REV_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('.rv') || el.closest('.modal')) continue;
      el.classList.add('rv'); revIO.observe(el);
    }
  }

  /* ---------- วงแหวนโหลดตามธีม ---------- */
  var LD = { timer: 0, hideT: 0, pct: 0, manual: false, step: '', msg: '' }, loaderN = 0;
  function ldRing(style) {
    var C = 2 * Math.PI * 52;
    var orbs = style === 'orbit' ? '<span class="ld-orbs"><i></i><i></i><i></i></span>' : '';
    var waves = style === 'pulse' ? '<span class="ld-wave"></span><span class="ld-wave w2"></span>' : '';
    return '<div class="ld-ring ld-' + style + '">' + waves +
      '<svg viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="ldg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--cover-hi)"/><stop offset=".55" style="stop-color:var(--accent)"/><stop offset="1" style="stop-color:var(--cover)"/></linearGradient></defs>' +
      '<circle class="ld-track" cx="60" cy="60" r="52"/>' + (style === 'dual' ? '<circle class="ld-inner" cx="60" cy="60" r="41"/>' : '') +
      '<circle class="ld-spin" cx="60" cy="60" r="52" stroke-dasharray="' + (C * 0.22).toFixed(1) + ' ' + C.toFixed(1) + '"/>' +
      '<circle class="ld-prog" cx="60" cy="60" r="52" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + C.toFixed(1) + '" data-c="' + C.toFixed(1) + '"/></svg>' +
      orbs + '<span class="ld-core">' + seal() + '</span></div>';
  }
  function ldPaint() {
    var el = $('loader'); if (!el) return;
    var p = Math.min(100, LD.pct), prog = el.querySelector('.ld-prog');
    if (prog) prog.setAttribute('stroke-dashoffset', (+prog.getAttribute('data-c') * (1 - p / 100)).toFixed(1));
    var pe = el.querySelector('.ld-pct'); if (pe) pe.textContent = Math.floor(p) + '%';
    var se = el.querySelector('.ld-step');
    if (se) se.textContent = LD.step || (p >= 100 ? 'เสร็จเรียบร้อย' : (p < 28 ? 'กำลังเชื่อมต่อ Google Apps Script' : (p < 62 ? 'กำลังรับส่งข้อมูลกับ Google Sheets' : 'กำลังจัดเตรียมหน้าจอ')));
  }
  function ldOpen(msg, manual) {
    var s = st(), el = $('loader'); if (!el) return false;
    clearTimeout(LD.hideT); clearInterval(LD.timer);
    if (s.fxLoader === false) { el.className = 'loader on quiet'; el.innerHTML = ''; return false; }
    LD.pct = 0; LD.manual = !!manual; LD.step = ''; LD.msg = msg;
    el.innerHTML = '<div class="ring-wrap ld-box">' + ldRing(s.loaderStyle || 'orbit') +
      '<div class="ld-t">' + esc(msg || 'กำลังโหลดข้อมูล') + '<span class="dots"><i>.</i><i>.</i><i>.</i></span></div>' +
      (s.loaderPct !== false ? '<div class="ld-bar"><b class="ld-pct">0%</b><span class="ld-step"></span></div>' : '') + '</div>';
    el.className = 'loader on';
    ldPaint();
    return true;
  }
  function showLoader(msg, noCount) {
    if (!noCount) loaderN++;
    var el = $('loader');
    if (el && / on/.test(' ' + el.className) && el.className.indexOf('done') < 0 && !LD.manual) { var t = el.querySelector('.ld-t'); if (t && msg) t.firstChild.textContent = msg; return; }
    if (!ldOpen(msg)) return;
    LD.timer = setInterval(function () { LD.pct += (93 - LD.pct) * 0.075; ldPaint(); }, 110);
  }
  function hideLoader(force) {
    loaderN = force ? 0 : Math.max(0, loaderN - 1);
    if (loaderN) return;
    var el = $('loader'); if (!el || el.className.indexOf('on') < 0) return;
    clearInterval(LD.timer); LD.manual = false;
    if (el.className.indexOf('quiet') > -1) { el.className = 'loader'; return; }
    LD.pct = 100; LD.step = ''; ldPaint();
    el.classList.add('done');
    clearTimeout(LD.hideT);
    LD.hideT = setTimeout(function () { el.className = 'loader'; }, 420);
  }
  /** แถบความคืบหน้าจริง (ใช้ตอนอัปโหลดหลายไฟล์) */
  function showProgress(msg) { loaderN++; ldOpen(msg, true); }
  function setProgress(p, step) { LD.pct = p; LD.step = step || ''; ldPaint(); }

  /* ---------- ชุดธีม (เปลี่ยนทั้งหน้าตา) + ฟอนต์ ---------- */
  var FONTS = [
    ['IBM Plex Sans Thai', 'ทันสมัย อ่านง่าย', '400;500;600;700'],
    ['Sarabun', 'แบบเอกสารราชการ', '400;500;600;700'],
    ['Noto Sans Thai', 'เรียบ สากล', '400;500;600;700'],
    ['Prompt', 'โมเดิร์น', '300;400;500;600;700'],
    ['Kanit', 'หนักแน่น ชัด', '300;400;500;600;700'],
    ['Mitr', 'โค้งมน เป็นมิตร', '300;400;500;600'],
    ['Bai Jamjuree', 'เทคโนโลยี', '400;500;600;700'],
    ['Chakra Petch', 'ล้ำยุค เกมมิ่ง', '400;500;600;700'],
    ['Mali', 'น่ารัก ลายมือ', '400;500;600;700'],
    ['Itim', 'ลายมือสบายๆ', '400'],
    ['Noto Serif Thai', 'มีหัว ทางการ', '400;600;700'],
    ['Pridi', 'มีหัว คลาสสิก', '400;500;600;700'],
    ['Charm', 'อักษรประดิษฐ์ (เหมาะกับหัวข้อ)', '400;700']
  ];
  var SKINS = {
    classic: { name: 'มาตรฐาน', en: 'Classic', desc: 'เรียบร้อย ทางการ ใช้สีตามปีงบประมาณ', fh: 'Noto Serif Thai', fb: 'IBM Plex Sans Thai', tags: ['สว่าง/มืดตามเครื่อง'], pal: null },
    neon: { name: 'นีออนไซเบอร์', en: 'Neon', desc: 'พื้นมืด เส้นเรืองแสงฟ้า–ชมพู ตารางกริดแบบไซไฟ', fh: 'Chakra Petch', fb: 'Bai Jamjuree', tags: ['มืด', 'เรืองแสง'], dark: true,
      pal: { name: 'นีออน', a: '#00e5ff', s: 'rgba(0,229,255,.14)', ad: '#00e5ff', sd: 'rgba(0,229,255,.14)', cv: '#170a3a', cv2: '#05020f', hi: '#ff2bd6' } },
    rgb: { name: 'RGB เกมมิ่ง', en: 'RGB', desc: 'ขอบสีรุ้งไหลวน ตัวอักษรไล่สี บรรยากาศเกมมิ่งล้ำๆ', fh: 'Kanit', fb: 'Bai Jamjuree', tags: ['มืด', 'เคลื่อนไหว'], dark: true,
      pal: { name: 'RGB', a: '#a78bfa', s: 'rgba(139,92,246,.18)', ad: '#a78bfa', sd: 'rgba(139,92,246,.18)', cv: '#120f2b', cv2: '#04030c', hi: '#22d3ee' } },
    pastel: { name: 'พาสเทลนุ่มนวล', en: 'Pastel', desc: 'สีหวาน มุมโค้งมน เงานุ่ม ฟอนต์ลายมือน่ารัก', fh: 'Mali', fb: 'Mitr', tags: ['สว่าง', 'โค้งมน'], pal: 'sakura' },
    glass: { name: 'กระจกฝ้า', en: 'Glass', desc: 'การ์ดโปร่งแสงเบลอ พื้นหลังฟุ้งตามสีธีม ดูพรีเมียม', fh: 'Prompt', fb: 'Noto Sans Thai', tags: ['สว่าง', 'โปร่งแสง'], pal: null },
    royal: { name: 'ไทยร่วมสมัย', en: 'Royal Thai', desc: 'กรมท่าตัดทอง เส้นขอบทอง ดูสง่าเป็นทางการ', fh: 'Pridi', fb: 'Sarabun', tags: ['สว่าง', 'ทางการ'],
      pal: { name: 'กรมท่าทอง', a: '#1f3a68', s: '#e5eaf3', ad: '#9db8e8', sd: '#18233a', cv: '#14274a', cv2: '#0a1630', hi: '#e2c167' } },
    paper: { name: 'เอกสารราชการ', en: 'Paper', desc: 'ขาวสะอาด เส้นบาง ไม่มีเงา ฟอนต์สารบรรณ เหมาะส่งกรรมการ', fh: 'Noto Serif Thai', fb: 'Sarabun', tags: ['สว่าง', 'เรียบ'], pal: null }
  };
  S.skinPreview = ''; S.mySkin = '';
  try { S.mySkin = localStorage.getItem('pa-skin') || ''; } catch (e9) { }
  function curSkin() { var s = st(), k = S.skinPreview || (s.visitorSkin !== false && !S.admin && S.mySkin) || s.skin || 'classic'; return SKINS[k] ? k : 'classic'; }
  function skinPal(k) { var p = SKINS[k].pal; return typeof p === 'string' ? THEMES[p] : p; }
  function activePalette() { var k = curSkin(), p = skinPal(k); return p && st().skinColors !== 'year' ? p : themeOf(yearOf(S.fy)); }
  var fontLoaded = { 'IBM Plex Sans Thai': 1, 'Noto Serif Thai': 1 };
  function loadFont(f) {
    if (!f || fontLoaded[f]) return; fontLoaded[f] = 1;
    var def = FONTS.filter(function (x) { return x[0] === f; })[0]; if (!def) return;
    var l = document.createElement('link'); l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=' + f.replace(/ /g, '+') + ':wght@' + def[2] + '&display=swap';
    document.head.appendChild(l);
  }
  function applySkin() {
    var k = curSkin(), sk = SKINS[k], r = document.documentElement, s = st();
    Object.keys(SKINS).forEach(function (x) { r.classList.toggle('skin-' + x, x === k); });
    r.classList.add('skin');
    var fh = (!S.skinPreview && s.fontH) || sk.fh, fb = (!S.skinPreview && s.fontB) || sk.fb;
    loadFont(fh); loadFont(fb);
    var el = document.getElementById('skin-font-css');
    if (!el) { el = document.createElement('style'); el.id = 'skin-font-css'; document.head.appendChild(el); }
    el.textContent = ':root.skin{--f-display:"' + fh + '","Noto Serif Thai",serif;--f-body:"' + fb + '","Sarabun","Leelawadee UI",system-ui,sans-serif}';
  }
  function palVars(t) {
    var L = !!t.pastel || lum(t.cv) > 0.45;
    return '--accent:' + t.a + ';--accent-ink:' + (contrast(t.a, '#ffffff') >= 4.5 ? '#ffffff' : '#14222a') + ';--accent-soft:' + t.s + ';--cover:' + t.cv + ';--cover-2:' + t.cv2 + ';--cover-hi:' + t.hi + ';--cv-ink:' + (L ? '#1b2430' : '#ffffff');
  }
  function skinCard(k) {
    var s = st(), sk = SKINS[k], on = (s.skin || 'classic') === k, p = skinPal(k) || themeOf(yearOf(S.fy));
    loadFont(sk.fh); loadFont(sk.fb);
    var mock = '<div class="skp skp-' + k + '" style="' + palVars(p) + ';font-family:\'' + sk.fb + '\',sans-serif" aria-hidden="true">' +
      '<div class="sp-head"><span class="sp-seal">' + esc(s.initials || 'บล') + '</span><b>แฟ้มผลงานครู</b><i></i><i></i><i></i></div>' +
      '<div class="sp-cover"><span class="sp-eb">ปีงบประมาณ ' + S.fy + '</span><b class="sp-h" style="font-family:\'' + sk.fh + '\',serif">' + esc(s.name) + '</b><span class="sp-btn">ดูผลงาน</span></div>' +
      '<div class="sp-body"><div class="sp-card"><span>ผลงาน</span><b>' + D.content.works.length + '</b></div><div class="sp-card"><span>วิดีโอ</span><b>' + D.content.videos.length + '</b></div><div class="sp-card"><span>ภาพ</span><b>' + D.content.photos.length + '</b></div></div></div>';
    return '<article class="card skin-card' + (on ? ' on' : '') + '">' + mock +
      '<div class="skin-meta"><div class="row" style="justify-content:space-between;gap:6px"><h3>' + sk.name + ' <span class="small muted">' + sk.en + '</span></h3>' + (on ? '<span class="pill good">' + ic('check', 13) + ' ใช้อยู่</span>' : '') + '</div>' +
      '<p class="small muted">' + sk.desc + '</p><div class="row small" style="gap:4px">' + sk.tags.map(function (t) { return '<span class="chip">' + t + '</span>'; }).join('') + '<span class="chip">หัวข้อ: ' + sk.fh + '</span><span class="chip">เนื้อหา: ' + sk.fb + '</span></div>' +
      '<div class="row" style="gap:6px;margin-top:4px"><button class="btn sm" data-act="skin-preview" data-k="' + k + '">' + ic('eye', 15) + ' ดูตัวอย่างทั้งหน้า</button>' + (on ? '' : '<button class="btn sm primary" data-act="skin-use" data-k="' + k + '">' + ic('check', 15) + ' ใช้ธีมนี้</button>') + '</div></div></article>';
  }
  function fontCard(f) {
    var s = st(), sk = SKINS[s.skin || 'classic'] || SKINS.classic;
    loadFont(f[0]);
    var isH = (s.fontH || sk.fh) === f[0], isB = (s.fontB || sk.fb) === f[0];
    return '<div class="font-card' + (isH || isB ? ' on' : '') + '"><div class="fc-sample" style="font-family:\'' + f[0] + '\',sans-serif"><b>แฟ้มผลงานครู ' + S.fy + '</b><span>กขคง ABC 123 ครูคณิตศาสตร์</span></div><div class="fc-meta"><b class="small">' + f[0] + '</b><span class="small muted">' + f[1] + '</span></div>' +
      '<div class="row" style="gap:4px"><button class="btn sm' + (isH ? ' primary' : '') + '" data-act="font-set" data-k="H" data-v="' + f[0] + '">' + (isH ? ic('check', 13) + ' ' : '') + 'หัวข้อ</button><button class="btn sm' + (isB ? ' primary' : '') + '" data-act="font-set" data-k="B" data-v="' + f[0] + '"' + (f[0] === 'Charm' ? ' disabled title="อ่านยากเมื่อเป็นเนื้อหายาว"' : '') + '>' + (isB ? ic('check', 13) + ' ' : '') + 'เนื้อหา</button></div></div>';
  }
  function aThemes() {
    var s = st(), k = s.skin || 'classic', sk = SKINS[k] || SKINS.classic, hasPal = !!sk.pal;
    var colorSeg = hasPal ? '<div class="seg" role="group">' + [['skin', 'สีของชุดธีม (' + (skinPal(k).name || '') + ')'], ['year', 'สีตามปีงบประมาณ']].map(function (o) { return '<button type="button" data-act="skin-colors" data-v="' + o[0] + '" class="' + (s.skinColors === o[0] ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>' : '<span class="small muted">ชุดธีมนี้ใช้สีตามปีงบประมาณ · <a href="#admin-years">เปลี่ยนสีของแต่ละปี</a></span>';
    return adminShell('admin-themes', 'หน้ารวมธีมและฟอนต์', 'เปลี่ยนหน้าตาทั้งเว็บในคลิกเดียว ทั้งสีพื้น การ์ด เงา มุมโค้ง เอฟเฟค และฟอนต์ · กดดูตัวอย่างทั้งหน้าก่อนใช้จริงได้ · บันทึกทันที', '<a class="btn" href="#admin-years">' + ic('cal', 16) + ' สีตามปีงบประมาณ</a>',
      '<div class="card theme-now"><div><span class="eyebrow">ชุดธีมที่ใช้อยู่</span><h3>' + sk.name + ' <span class="small muted">' + sk.en + '</span></h3><p class="small muted">หัวข้อ ' + (s.fontH || sk.fh) + ' · เนื้อหา ' + (s.fontB || sk.fb) + (s.fontH || s.fontB ? ' (ปรับเอง)' : ' (ตามชุดธีม)') + '</p></div>' +
        '<div style="display:flex;flex-direction:column;gap:8px"><b class="small">สีที่ใช้</b>' + colorSeg + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px">' + chk('visitor-skin', s.visitorSkin !== false, 'ให้ผู้ชมเลือกชุดธีมเองได้ (ในปุ่ม "การแสดงผล")') + '<span class="small muted">ค่าที่ผู้ชมเลือกใช้เฉพาะเครื่องของเขา</span></div></div>' +
      '<h2 class="th-h">ชุดธีม (' + Object.keys(SKINS).length + ' แบบ)</h2><div class="skin-grid">' + Object.keys(SKINS).map(skinCard).join('') + '</div>' +
      '<div class="row" style="justify-content:space-between;margin:26px 0 10px"><h2 class="th-h" style="margin:0">ฟอนต์ (' + FONTS.length + ' แบบ)</h2>' + (s.fontH || s.fontB ? '<button class="btn sm" data-act="font-reset">' + ic('refresh', 15) + ' กลับไปใช้ฟอนต์ของชุดธีม</button>' : '') + '</div>' +
      '<p class="small muted" style="margin-bottom:10px">ฟอนต์ภาษาไทยจาก Google Fonts ใช้ฟรี · เลือกแยกหัวข้อกับเนื้อหาได้ · ฟอนต์ลายมือเหมาะกับหัวข้อ เนื้อหายาวควรใช้ฟอนต์อ่านง่าย</p><div class="font-grid">' + FONTS.map(fontCard).join('') + '</div>');
  }
  function skinBar() {
    var sk = SKINS[S.skinPreview];
    return '<div class="skin-bar" role="status">' + ic('eye', 16) + '<span>กำลังดูตัวอย่าง <b>' + sk.name + '</b> · ผู้ชมคนอื่นยังเห็นธีมเดิม</span><span style="flex:1"></span><button class="btn sm" data-act="skin-cancel">' + ic('x', 14) + ' ยกเลิก</button><button class="btn sm primary" data-act="skin-use" data-k="' + S.skinPreview + '">' + ic('check', 14) + ' ใช้ธีมนี้</button></div>';
  }
  function visitorSkinControl() {
    if (st().visitorSkin === false || S.admin) return '';
    var cur = S.mySkin || '';
    return '<div class="field"><label>ชุดธีม (เฉพาะเครื่องนี้)</label><div class="seg wrap" role="group"><button type="button" data-act="my-skin" data-v="" class="' + (!cur ? 'on' : '') + '">ตามเว็บ</button>' + Object.keys(SKINS).map(function (k) { return '<button type="button" data-act="my-skin" data-v="' + k + '" class="' + (cur === k ? 'on' : '') + '">' + SKINS[k].name + '</button>'; }).join('') + '</div></div>';
  }
  /** บันทึกค่าตั้งค่าทันที (ใช้กับปุ่มเลือกธีม ฟอนต์ สไลด์) */
  function quickSet(values, msg, cb) {
    api('saveSettings', { values: values }, { loader: 'กำลังบันทึก' }, function (err, res) {
      if (err) { toast(err); return; }
      D.settings = res.settings;
      if (S.draft) for (var k in values) { S.draft.s[k] = res.settings[k]; S.dirty['s.' + k] = false; }
      cachePublic(); render(); if (msg) toast(msg); if (cb) cb();
    });
  }

  /* ---------- การ์ดตั้งค่าการเคลื่อนไหว (หน้าตั้งค่า) ---------- */
  function motionCard() {
    var s = st();
    function seg(key, opts) { return '<div class="seg" role="group">' + opts.map(function (o) { return '<button type="button" data-act="draft-set" data-k="' + key + '" data-v="' + o[0] + '" class="' + (String(s[key]) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>'; }).join('') + '</div>'; }
    return '<div class="card" style="display:flex;flex-direction:column;gap:12px"><h3>การเคลื่อนไหวและวงแหวนโหลด (ทุกคนเห็น)</h3>' +
      '<label class="row small" style="gap:8px"><input type="checkbox" data-b="s.fxReveal"' + (s.fxReveal !== false ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> เฟดปรากฏข้อความและการ์ดเมื่อเปิดหน้าและเลื่อนลง</label>' +
      '<div class="field"><label>ภาพวนสลับ (ภาพปก อัลบั้ม ข้อความใต้ชื่อ)</label>' + seg('rotSec', [[0, 'ปิด'], [3, '3 วินาที'], [5, '5 วินาที'], [8, '8 วินาที'], [12, '12 วินาที']]) + '</div>' +
      '<div class="field"><label>แบบวงแหวนโหลด</label>' + seg('loaderStyle', [['orbit', 'วงโคจร'], ['dual', 'วงแหวนคู่'], ['pulse', 'คลื่นชีพจร']]) + '</div>' +
      '<div class="ld-prev">' + ['orbit', 'dual', 'pulse'].map(function (k) { return '<button type="button" class="ld-mini' + (s.loaderStyle === k ? ' on' : '') + '" data-act="draft-set" data-k="loaderStyle" data-v="' + k + '" aria-label="เลือกแบบวงแหวน ' + k + '">' + ldRing(k) + '</button>'; }).join('') + '</div>' +
      '<label class="row small" style="gap:8px"><input type="checkbox" data-b="s.fxLoader"' + (s.fxLoader !== false ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> แสดงวงแหวนเมื่อโหลดหรือบันทึกข้อมูล</label>' +
      '<label class="row small" style="gap:8px"><input type="checkbox" data-b="s.loaderPct"' + (s.loaderPct !== false ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> แสดงเปอร์เซ็นต์และขั้นตอนใต้วงแหวน</label>' +
      '<div class="row"><button class="btn" data-act="loader-test">' + ic('refresh', 16) + ' ทดลองวงแหวนโหลด</button></div>' +
      '<p class="small muted">สีวงแหวนไล่ตามธีมของปีงบที่กำลังดู · ผู้ที่ตั้งลดการเคลื่อนไหวจะเห็นแบบนิ่ง · กดบันทึกการตั้งค่าเพื่อให้ทุกคนเห็น</p></div>';
  }


  /* =====================================================================
     เฟส 2: คลังผลงาน ภาพกิจกรรม วิดีโอ รางวัล/อบรม ระบบที่จัดทำ (หน้าสาธารณะ)
     ===================================================================== */
  var SIDES = { 1: 'ด้านการจัดการเรียนรู้', 2: 'ด้านการส่งเสริมและสนับสนุนการจัดการเรียนรู้', 3: 'ด้านการพัฒนาตนเองและวิชาชีพ' };
  var IND_BASE = [
    ['1.1', 1, 'สร้างและหรือพัฒนาหลักสูตร'], ['1.2', 1, 'ออกแบบการจัดการเรียนรู้'], ['1.3', 1, 'จัดกิจกรรมการเรียนรู้'],
    ['1.4', 1, 'สร้างและหรือพัฒนาสื่อ นวัตกรรม เทคโนโลยี และแหล่งเรียนรู้'], ['1.5', 1, 'วัดและประเมินผลการเรียนรู้'],
    ['1.6', 1, 'ศึกษา วิเคราะห์ และสังเคราะห์ เพื่อแก้ปัญหาหรือพัฒนาการเรียนรู้'], ['1.7', 1, 'จัดบรรยากาศที่ส่งเสริมและพัฒนาผู้เรียน'],
    ['1.8', 1, 'อบรมและพัฒนาคุณลักษณะที่ดีของผู้เรียน'], ['2.1', 2, 'จัดทำข้อมูลสารสนเทศของผู้เรียนและรายวิชา'],
    ['2.2', 2, 'ดำเนินการตามระบบดูแลช่วยเหลือผู้เรียน'], ['2.3', 2, 'ปฏิบัติงานวิชาการ และงานอื่น ๆ ของสถานศึกษา'],
    ['2.4', 2, 'ประสานความร่วมมือกับผู้ปกครอง ภาคีเครือข่าย และหรือสถานประกอบการ'], ['3.1', 3, 'พัฒนาตนเองอย่างเป็นระบบและต่อเนื่อง'],
    ['3.2', 3, 'มีส่วนร่วมในการแลกเปลี่ยนเรียนรู้ทางวิชาชีพ (PLC)'], ['3.3', 3, 'นำความรู้ ความสามารถ ทักษะที่ได้จากการพัฒนาตนเองและวิชาชีพมาใช้']
  ].map(function (x) { return { code: x[0], side: x[1], name: x[2] }; });
  var CATS = {
    award: { label: 'เกียรติบัตร/รางวัล', icon: 'award', h: 38 },
    train: { label: 'อบรม/พัฒนาตนเอง', icon: 'book', h: 200 },
    media: { label: 'สื่อ/นวัตกรรม', icon: 'monitor', h: 165 },
    plan: { label: 'แผนการจัดการเรียนรู้', icon: 'file', h: 222 },
    research: { label: 'วิจัยในชั้นเรียน', icon: 'flask', h: 330 },
    plc: { label: 'PLC', icon: 'users', h: 140 },
    duty: { label: 'งานที่ได้รับมอบหมาย', icon: 'brief', h: 18 }
  };
  var VIS = { 'public': 'สาธารณะ', committee: 'เฉพาะกรรมการ', 'private': 'ส่วนตัว' };
  var VTYPE = { pa: 'คลิปประกอบการประเมิน', intro: 'แนะนำตัว', activity: 'กิจกรรม/ผลงาน' };
  var VSRC = { youtube: 'YouTube', drive: 'Google Drive' };
  var ATYPE = { award: 'รางวัล', cert: 'เกียรติบัตร', training: 'การอบรม' };
  var ALEVEL = ['โรงเรียน', 'กลุ่มโรงเรียน', 'เขตพื้นที่', 'จังหวัด', 'ภาค', 'ชาติ', 'นานาชาติ', 'ออนไลน์'];
  var LTYPE = {
    vercel: { t: 'Vercel', i: 'monitor' }, netlify: { t: 'Netlify', i: 'monitor' }, pages: { t: 'GitHub Pages', i: 'monitor' }, web: { t: 'เว็บไซต์', i: 'monitor' },
    github: { t: 'GitHub', i: 'code' }, gas: { t: 'GAS Web App', i: 'layers' }, sheet: { t: 'Google Sheets', i: 'grid' }, line: { t: 'LINE OA', i: 'chat' }, doc: { t: 'คู่มือ', i: 'book' }, other: { t: 'ลิงก์อื่น', i: 'link' }
  };
  var SSTATUS = { live: { t: 'ใช้งานจริง', c: 'good' }, pilot: { t: 'ทดลองใช้', c: 'info' }, dev: { t: 'กำลังพัฒนา', c: 'warn' } };
  var SCAT = { admin: 'บริหารงานโรงเรียน', learn: 'การเรียนการสอน', student: 'กิจกรรมนักเรียน' };

  function C() { return D.content; }
  function indName(code) { var x = findBy(IND_BASE, 'code', code); return x ? x.name : ''; }
  function hashStr(s) { var h = 7; s = String(s); for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 100000; return h; }
  function hueOf(id) { return hashStr(id) % 360; }
  function fyRange(fy) { return [(fy - 544) + '-10-01', (fy - 543) + '-09-30']; }
  function inFy(date, fy) { var g = fyRange(fy); return date >= g[0] && date <= g[1]; }
  function canOpen(x) { return S.admin || x.vis === 'public' || (!!S.com && x.vis === 'committee'); }
  function shown(x) { return S.admin || x.vis !== 'private'; }
  function indChips(arr) { return (arr || []).map(function (c) { return '<span class="chip ind" title="' + esc(indName(c)) + '">' + c + '</span>'; }).join(''); }
  function visChip(v) {
    if (v === 'public') return '<span class="chip">' + ic('eye', 13) + ' สาธารณะ</span>';
    if (v === 'committee') return '<span class="chip gold">' + ic('lock', 13) + ' เฉพาะกรรมการ</span>';
    return '<span class="chip">' + ic('lock', 13) + ' ส่วนตัว</span>';
  }
  function byDate(a, b) { return a.date < b.date ? 1 : (a.date > b.date ? -1 : 0); }
  function lockNote(what) { return '<div class="note">' + ic('lock', 15) + ' ' + what + 'นี้เปิดได้เฉพาะคณะกรรมการประเมิน</div>'; }

  /* ---------- วิดีโอ ---------- */
  function ytId(u) { var m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : ''; }
  function driveId(u) { var m = String(u || '').match(/[-\w]{25,}/); return m ? m[0] : ''; }
  function embedUrl(v) {
    if (v.src === 'youtube') { var y = ytId(v.url); return y ? 'https://www.youtube-nocookie.com/embed/' + y + '?rel=0' : ''; }
    if (v.src === 'drive') { var d = driveId(v.url); return d ? 'https://drive.google.com/file/d/' + d + '/preview' : ''; }
    return '';
  }
  function vImg(v) { if (v.thumbUrl) return v.thumbUrl; var y = v.src === 'youtube' && ytId(v.url); return y ? 'https://i.ytimg.com/vi/' + y + '/hqdefault.jpg' : ''; }
  function VIDS() { return C().videos.filter(function (v) { return shown(v) && (!v.fy || v.fy === S.fy); }); }
  function vThumb(v, size) {
    var can = canOpen(v), big = size === 'big', sm = size === 'sm', img = vImg(v);
    return '<div class="vthumb' + (sm ? ' sm' : '') + (img ? ' has-img' : '') + '" style="--h:' + hueOf(v.id) + '">' + (img ? frImg(img, v.thumbUrl ? v.imgPos : null, '') : '') +
      '<span class="play">' + ic(can ? 'play' : 'lock', big ? 30 : (sm ? 16 : 22)) + '</span>' + (v.dur ? '<span class="dur num">' + esc(v.dur) + '</span>' : '') +
      (v.vis === 'committee' ? '<span class="badge chip gold">' + ic('lock', 12) + ' เฉพาะกรรมการ</span>' : (v.vis === 'private' ? '<span class="badge chip">' + ic('lock', 12) + ' ส่วนตัว</span>' : '')) + '</div>';
  }
  function videoCard(v) {
    return '<button class="wcard" data-act="open-video" data-id="' + v.id + '">' + vThumb(v) + '<div class="t">' + esc(v.title) + '</div><div class="m"><span class="small muted">' + VTYPE[v.type] + ' · ' + fd(v.date) + '</span>' + indChips(v.ind) + '</div></button>';
  }
  function videoRow(v, sub) {
    return '<button class="vrow" data-act="open-video" data-id="' + v.id + '">' + vThumb(v, 'sm') + '<span><span class="t">' + esc(v.title) + '</span><span class="small muted">' + (sub || (VTYPE[v.type] + (v.dur ? ' · ' + esc(v.dur) : ''))) + '</span></span></button>';
  }
  function openVideo(id) {
    var v = findBy(C().videos, 'id', id); if (!v) return;
    var can = canOpen(v) && v.url, src = can ? embedUrl(v) : '';
    var player = src ? '<div class="vplayer-wrap"><iframe src="' + esc(src) + '" title="' + esc(v.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>'
      : vThumb(v, 'big') + (v.vis === 'committee' && !S.admin ? lockNote('วิดีโอ') : '<div class="note small">ยังไม่ได้ใส่ลิงก์วิดีโอ</div>');
    openModal(esc(VTYPE[v.type]), player + '<h2>' + esc(v.title) + '</h2><div class="row small muted">' + ic('cal', 15) + ' ' + fd(v.date) + (v.dur ? ' · ความยาว ' + esc(v.dur) : '') + ' ' + (S.admin ? visChip(v.vis) : '') + '</div>' + (v.desc ? '<p>' + esc(v.desc) + '</p>' : '') +
      (v.ind.length ? '<div class="row" style="gap:6px"><b class="small">ตัวชี้วัด PA ที่เกี่ยวข้อง</b>' + indChips(v.ind) + '</div>' : ''),
      (can ? '<a class="btn" href="' + esc(v.url) + '" target="_blank" rel="noopener">' + ic('ext', 16) + ' เปิดใน ' + VSRC[v.src] + '</a>' : '') + '<button class="btn primary" data-act="close-modal">ปิด</button>', true);
  }

  /* ---------- ระบบที่จัดทำ ---------- */
  function hostOf(u) { return String(u || '').replace(/^https?:\/\//, '').split('/')[0]; }
  function showUrl(u) {
    var t = String(u || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
    if (/^script\.google\.com\/macros\/s\//.test(t)) return 'script.google.com/macros/s/…/exec';
    return t.length > 46 ? t.slice(0, 44) + '…' : t;
  }
  function canSeeLink(l, sy) { if (S.com) return !!l.url && l.vis !== 'private' && sy.vis !== 'private'; return S.admin || (l.vis === 'public' && sy.vis === 'public' && l.url); }
  /** ลิงก์หลักของการ์ด: เว็บ (Vercel/Netlify/GitHub Pages/เว็บไซต์) › GAS Web App › ลิงก์อื่น › GitHub */
  function primaryLink(sy) {
    var order = [['vercel', 'netlify', 'pages', 'web'], ['gas'], ['sheet', 'doc', 'line', 'other'], ['github']];
    for (var g = 0; g < order.length; g++) for (var i = 0; i < sy.links.length; i++) { var l = sy.links[i]; if (l.url && order[g].indexOf(l.type) > -1 && canSeeLink(l, sy)) return l; }
    return null;
  }
  function openLabel(l) { return ['vercel', 'netlify', 'pages', 'web', 'gas'].indexOf(l.type) > -1 ? 'เปิดระบบ' : 'เปิด ' + (LTYPE[l.type] || LTYPE.other).t; }
  function canEmbed(l) { return ['github', 'line'].indexOf(l.type) < 0; }
  function sysBtns(sy) {
    var pl = primaryLink(sy);
    if (!pl) return sy.links.some(function (l) { return l.url || l.locked; }) && sy.links.some(function (l) { return !canSeeLink(l, sy); }) ? '<span class="btn ghost-lock" aria-disabled="true">' + ic('lock', 16) + ' เปิดได้เฉพาะกรรมการ</span>' : '';
    return '<a class="btn primary" href="' + esc(pl.url) + '" target="_blank" rel="noopener">' + ic('ext', 16) + ' ' + openLabel(pl) + '</a>' +
      (sy.embed && canEmbed(pl) ? '<button class="btn" data-act="sys-preview" data-id="' + sy.id + '">' + ic('eye', 16) + ' ดูตัวอย่างในหน้านี้</button>' : '');
  }
  function guessType(u) {
    u = String(u || '');
    if (/script\.google\.com/.test(u)) return 'gas';
    if (/github\.io/.test(u)) return 'pages';
    if (/github\.com/.test(u)) return 'github';
    if (/vercel\.app/.test(u)) return 'vercel';
    if (/netlify\.app/.test(u)) return 'netlify';
    if (/docs\.google\.com\/spreadsheets/.test(u)) return 'sheet';
    if (/lin\.ee|line\.me/.test(u)) return 'line';
    return 'web';
  }
  function shot(sy) {
    var pl = primaryLink(sy), first = sy.links.filter(function (l) { return l.url; })[0];
    return '<div class="shot"><div class="shot-bar"><i></i><i></i><i></i><span>' + esc(pl ? hostOf(pl.url) : (first && canSeeLink(first, sy) ? hostOf(first.url) : (sy.locked ? 'เฉพาะกรรมการ' : 'ยังไม่ได้ใส่ลิงก์เว็บ'))) + '</span></div>' +
      (sy.imgUrl ? frImg(sy.imgUrl, sy.imgPos, 'ภาพหน้าจอ ' + sy.name) : '<div class="shot-body" style="--h:' + hueOf(sy.id) + '"><span class="sb1"></span><span class="sb2"></span><span class="sb3"></span></div>') + '</div>';
  }
  function linksHtml(sy) {
    return sy.links.filter(function (l) { return S.admin ? l.url : true; }).map(function (l) {
      var T = LTYPE[l.type] || LTYPE.other;
      if (!canSeeLink(l, sy)) return '<span class="lk locked">' + ic('lock', 15) + ' <b>' + T.t + '</b><span class="host">เฉพาะกรรมการ</span></span>';
      return '<a class="lk" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + ic(T.i, 15) + ' <b>' + T.t + '</b><span class="host">' + esc(showUrl(l.url)) + '</span>' + ((S.admin || S.com) && l.vis !== 'public' ? ' ' + visChip(l.vis) : '') + ic('ext', 14) + '</a>';
    }).join('');
  }
  function sysCard(sy) {
    var pl = primaryLink(sy), stt = SSTATUS[sy.status] || SSTATUS.live;
    return '<article class="sys-card">' + shot(sy) +
      '<div class="row" style="gap:6px"><span class="pill ' + stt.c + '">' + stt.t + '</span><span class="chip">' + (SCAT[sy.cat] || '') + '</span>' + (sy.year ? '<span class="chip">ปี ' + sy.year + '</span>' : '') + ((S.admin || S.com) && sy.vis !== 'public' ? visChip(sy.vis) : '') + '</div>' +
      '<h3>' + esc(sy.name) + '</h3>' + (sy.desc ? '<p class="small muted">' + esc(sy.desc) + '</p>' : '') +
      (sy.tech.length ? '<div class="row" style="gap:4px">' + sy.tech.map(function (t) { return '<span class="chip">' + esc(t) + '</span>'; }).join('') + '</div>' : '') +
      (sy.ind.length ? '<div class="row" style="gap:4px"><span class="small muted">ตัวชี้วัด PA</span>' + indChips(sy.ind) + '</div>' : '') +
      '<div class="links">' + (linksHtml(sy) || '<span class="small muted">ยังไม่มีลิงก์ที่เปิดเผย</span>') + '</div>' +
      '<div class="row">' + sysBtns(sy) + '</div></article>';
  }
  function sysPreview(id) {
    var sy = findBy(C().systems, 'id', id), pl = sy && primaryLink(sy); if (!pl) return;
    openModal('ตัวอย่าง: ' + esc(sy.name), '<div class="frame-live"><iframe src="' + esc(pl.url) + '" title="' + esc(sy.name) + '" loading="lazy" referrerpolicy="no-referrer"></iframe></div><p class="small muted">ถ้าหน้าต่างว่างเปล่า แปลว่าเว็บนั้นไม่อนุญาตให้ฝังในเว็บอื่น ให้กด "เปิดระบบในแท็บใหม่"</p>',
      '<a class="btn primary" href="' + esc(pl.url) + '" target="_blank" rel="noopener">' + ic('ext', 16) + ' ' + openLabel(pl) + 'ในแท็บใหม่</a><button class="btn" data-act="close-modal">ปิด</button>', true);
  }

  /* ---------- รางวัล เกียรติบัตร การอบรม ---------- */
  function certThumb(a) {
    if (a.imgUrl) return '<div class="ph cert-img" style="--h:' + hueOf(a.id) + ';aspect-ratio:4/3">' + frImg(a.imgUrl, a.imgPos, a.title) + '</div>';
    return '<div class="cert' + (a.type === 'award' ? ' award' : '') + '"><span class="cert-in"><span class="cert-k">' + (a.type === 'training' ? 'วุฒิบัตร' : (a.type === 'award' ? 'รางวัล' : 'เกียรติบัตร')) + '</span><span class="cert-l"></span><span class="cert-s">' + esc(a.level) + ' · ' + fd(a.date) + '</span>' + (a.locked ? '<span class="cert-s">' + ic('lock', 12) + ' เฉพาะกรรมการ</span>' : '') + '</span></div>';
  }
  function awardCard(a) {
    return '<button class="wcard" data-act="open-award" data-id="' + a.id + '">' + certThumb(a) + '<div class="m"><span class="chip ' + (a.type === 'award' ? 'gold' : 'ind') + '">' + ATYPE[a.type] + '</span><span class="chip">' + esc(a.level) + '</span>' + (a.hours ? '<span class="chip">' + a.hours + ' ชม.</span>' : '') + ((S.admin || S.com) && a.vis !== 'public' ? visChip(a.vis) : '') + '</div><div class="t">' + esc(a.title) + '</div><div class="small muted">' + fd(a.date) + (a.org ? ' · ' + blank(a.org) : '') + '</div></button>';
  }
  function fyHours(fy) {
    return C().awards.reduce(function (t, x) { return t + ((x.type === 'training' || x.hours) && inFy(x.date, fy) ? (+x.hours || 0) : 0); }, 0) +
      C().works.reduce(function (t, w) { return t + (w.cat === 'train' && inFy(w.date, fy) ? (+w.hours || 0) : 0); }, 0);
  }
  function openAward(id) {
    var a = findBy(C().awards, 'id', id); if (!a) return;
    var can = canOpen(a);
    openModal(ATYPE[a.type], (a.imgUrl ? '<a href="' + esc(a.imgUrl) + '" target="_blank" rel="noopener" class="cert-big">' + certThumb(a) + '</a>' : certThumb(a)) + '<h2>' + esc(a.title) + '</h2><div class="row small muted" style="gap:8px">' + ic('cal', 15) + ' ' + fd(a.date) + ' · ระดับ' + esc(a.level) + (a.hours ? ' · ' + a.hours + ' ชั่วโมง' : '') + ' ' + (S.admin ? visChip(a.vis) : '') + '</div>' + (a.org ? '<p>' + blank(a.org) + '</p>' : '') +
      (a.ind.length ? '<div class="row" style="gap:6px"><b class="small">ตัวชี้วัด PA</b>' + indChips(a.ind) + '</div>' : '') + (!can && a.vis === 'committee' ? lockNote('ภาพเกียรติบัตร') : ''),
      (can && a.fileUrl ? '<a class="btn" href="' + esc(a.fileUrl) + '" target="_blank" rel="noopener">' + ic('download', 16) + ' เปิดไฟล์ PDF</a>' : '') + '<button class="btn primary" data-act="close-modal">ปิด</button>', true);
  }

  /* ---------- คลังผลงาน ---------- */
  function isImg(m) { return /^image\//.test(m || ''); }
  function workCard(w) {
    var c = CATS[w.cat] || CATS.media, img = canOpen(w) && isImg(w.fileMime) ? w.fileUrl : '';
    return '<button class="wcard" data-act="open-work" data-id="' + w.id + '">' + ph(hueOf(w.id), c.icon, c.label, '', img, w.imgPos) +
      '<div class="t">' + esc(w.title) + '</div><div class="m"><span class="small muted">' + fd(w.date) + '</span>' + indChips(w.ind) + ((S.admin || S.com) && w.vis !== 'public' ? visChip(w.vis) : '') + '</div>' +
      (w.locked ? '<span class="lockline">' + ic('lock', 13) + ' เปิดไฟล์ได้เฉพาะกรรมการ</span>' : '') + '</button>';
  }
  function openWork(id) {
    var w = findBy(C().works, 'id', id); if (!w) return;
    var c = CATS[w.cat] || CATS.media, can = canOpen(w);
    var inds = w.ind.map(function (code) { return '<div class="row small" style="gap:8px;flex-wrap:nowrap"><span class="chip ind">' + code + '</span><span>' + esc(indName(code)) + '</span></div>'; }).join('');
    var media = can && isImg(w.fileMime) && w.fileUrl ? '<a href="' + esc(w.fileUrl) + '" target="_blank" rel="noopener">' + ph(hueOf(w.id), c.icon, '', 'work-big', w.fileUrl) + '</a>' : ph(hueOf(w.id), c.icon, '');
    var size = w.fileSize ? ' · ' + (w.fileSize > 1048576 ? fix(w.fileSize / 1048576, 1) + ' MB' : Math.max(1, Math.round(w.fileSize / 1024)) + ' KB') : '';
    openModal(esc(c.label), media + '<h2>' + esc(w.title) + '</h2><div class="row small muted">' + ic('cal', 15) + ' ' + fd(w.date) + (w.hours ? ' · ' + w.hours + ' ชั่วโมง' : '') + ' ' + (S.admin ? visChip(w.vis) : '') + '</div>' + (w.desc ? '<p style="white-space:pre-line">' + esc(w.desc) + '</p>' : '') +
      (inds ? '<div style="display:flex;flex-direction:column;gap:6px"><b class="small">ตัวชี้วัด PA ที่เกี่ยวข้อง</b>' + inds + '</div>' : '') + (w.locked ? lockNote('ไฟล์') : ''),
      (can && w.fileUrl ? '<a class="btn primary" href="' + esc(w.fileUrl) + '" target="_blank" rel="noopener">' + ic('download', 16) + ' เปิดไฟล์ ' + esc(w.fileName || '') + size + '</a>' : '') +
      (can && w.link ? '<a class="btn" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + ic('link', 16) + ' เปิดลิงก์</a>' : '') + '<button class="btn" data-act="close-modal">ปิด</button>', true);
  }
  function pWorks() {
    var list = C().works.filter(shown), years = {};
    list.forEach(function (w) { years[beYear(w.date)] = 1; });
    var yopts = Object.keys(years).sort().reverse().map(function (y) { return '<option value="' + y + '">' + y + '</option>'; }).join('');
    var copts = Object.keys(CATS).map(function (k) { return '<option value="' + k + '">' + CATS[k].label + '</option>'; }).join('');
    var iopts = IND_BASE.map(function (x) { return '<option value="' + x.code + '">' + x.code + ' ' + esc(x.name.slice(0, 32)) + '</option>'; }).join('');
    var counts = Object.keys(CATS).map(function (k) {
      var n = list.filter(function (w) { return w.cat === k; }).length;
      return n ? '<button class="chip" style="cursor:pointer;border:0;font:inherit;font-size:12.5px" data-act="quick-cat" data-k="' + k + '">' + ic(CATS[k].icon, 13) + ' ' + CATS[k].label + ' <b class="num">' + n + '</b></button>' : '';
    }).join('');
    return pub('works',
      '<div class="sec-h"><div><span class="eyebrow">คลังผลงาน</span><h1>ผลงานและหลักฐานการปฏิบัติงาน</h1></div></div>' +
      (counts ? '<div class="row" style="margin-top:12px;gap:6px">' + counts + '</div>' : '') +
      '<div class="card" style="margin-top:16px"><div class="filters">' +
        '<div class="field"><label for="f-q">ค้นหา</label><input id="f-q" class="inp" placeholder="ชื่อผลงาน คำอธิบาย" value="' + esc(S.wq || '') + '"></div>' +
        '<div class="field"><label for="f-cat">ประเภท</label><select id="f-cat" class="inp"><option value="">ทุกประเภท</option>' + copts + '</select></div>' +
        '<div class="field"><label for="f-year">ปี พ.ศ.</label><select id="f-year" class="inp"><option value="">ทุกปี</option>' + yopts + '</select></div>' +
        '<div class="field"><label for="f-ind">ตัวชี้วัด PA</label><select id="f-ind" class="inp"><option value="">ทุกตัวชี้วัด</option>' + iopts + '</select></div>' +
      '</div></div><div id="works-grid" style="margin-top:16px"></div>');
  }
  function renderWorksGrid() {
    var g = $('works-grid'); if (!g) return;
    var q = (($('f-q') || {}).value || '').toLowerCase(), c = ($('f-cat') || {}).value || '', y = ($('f-year') || {}).value || '', ind = ($('f-ind') || {}).value || '';
    S.wf = { c: c, y: y, ind: ind }; S.wq = ($('f-q') || {}).value || '';
    var list = C().works.filter(function (w) {
      if (!shown(w)) return false;
      if (c && w.cat !== c) return false;
      if (y && String(beYear(w.date)) !== y) return false;
      if (ind && w.ind.indexOf(ind) < 0) return false;
      if (q && (w.title + ' ' + w.desc).toLowerCase().indexOf(q) < 0) return false;
      return true;
    }).sort(byDate);
    var items = pageOf(list, 'works', perP());
    g.innerHTML = '<p class="small muted" style="margin-bottom:10px">พบ ' + list.length + ' รายการ</p>' + (list.length ? '<div class="grid4">' + items.map(workCard).join('') + '</div>' + pagerNav('works') : '<div class="card empty">' + (C().works.length ? 'ไม่พบผลงานตามเงื่อนไข ลองล้างตัวกรอง' : 'ยังไม่มีผลงาน') + '</div>');
  }
  function restoreWorkFilters() { var f = S.wf || {}; if ($('f-cat')) $('f-cat').value = f.c || ''; if ($('f-year')) $('f-year').value = f.y || ''; if ($('f-ind')) $('f-ind').value = f.ind || ''; }

  /* ---------- ภาพกิจกรรม ---------- */
  function photosOf(aid) { return C().photos.filter(function (p) { return p.albumId === aid; }); }
  function albumCount(a) { return S.admin || a.count === undefined ? photosOf(a.id).length : a.count; }
  function albumCard(a) {
    var ps = photosOf(a.id), cov = findBy(ps, 'id', a.coverId) || ps[0], n = albumCount(a);
    var sl = cov ? [cov].concat(ps.filter(function (p) { return p !== cov; })).slice(0, 5) : [];
    var media = sl.length > 1 ? '<div class="alb-media"><div class="rot rot-thumb">' + sl.map(function (p, i) { return '<div class="rot-i' + (i === 0 ? ' on' : '') + '">' + ph(hueOf(a.id), 'image', '', '', p.url, p.pos) + '</div>'; }).join('') + '</div><span class="alb-n">' + ic('image', 13) + ' ' + n + ' ภาพ</span></div>'
      : ph(hueOf(a.id), a.locked ? 'lock' : 'image', a.locked ? 'เฉพาะกรรมการ · ' + n + ' ภาพ' : n + ' ภาพ', '', cov && cov.url, cov && cov.pos);
    return '<a class="album" href="#album-' + a.id + '">' + media + '<span class="t">' + esc(a.title) + '</span><span class="small muted">' + fd(a.date) + (a.desc ? ' · ' + esc(a.desc) : '') + '</span>' + ((S.admin || S.com) && a.vis !== 'public' ? '<span>' + visChip(a.vis) + '</span>' : '') + '</a>';
  }
  function pGallery() {
    var list = C().albums.filter(shown).sort(byDate);
    return pub('gallery', '<div class="sec-h"><div><span class="eyebrow">คลังภาพ</span><h1>ภาพกิจกรรมและการปฏิบัติงาน</h1></div><span class="small muted">' + list.length + ' อัลบั้ม · ' + list.reduce(function (t, a) { return t + albumCount(a); }, 0) + ' ภาพ</span></div>' +
      (list.length ? '<div class="grid3" style="margin-top:18px">' + pageOf(list, 'gallery', perP()).map(albumCard).join('') + '</div>' + pagerNav('gallery') : '<div class="card empty" style="margin-top:18px">ยังไม่มีอัลบั้มภาพ</div>'));
  }
  function pAlbum(id) {
    var a = findBy(C().albums, 'id', id);
    if (!a || !shown(a)) return pGallery();
    var all = photosOf(id), per = 12;
    if (a.locked && !S.admin) return pub('album-' + id, '<a href="#gallery" class="small">' + ic('left', 14) + ' ทุกอัลบั้ม</a><div class="sec-h" style="margin-top:8px"><div><span class="eyebrow">' + fd(a.date) + '</span><h1>' + esc(a.title) + '</h1><p class="muted">' + esc(a.desc) + '</p></div></div>' + lockNote('อัลบั้ม'));
    var ps = pageOf(all, 'album-' + id, per), base = (S.pageInfo['album-' + id].p - 1) * S.pageInfo['album-' + id].per;
    var grid = ps.map(function (p, j) { return '<button data-act="open-photo" data-a="' + id + '" data-i="' + (base + j) + '" aria-label="' + esc(p.caption || ('ภาพที่ ' + (base + j + 1))) + '">' + ph(hueOf(p.id), 'image', '', 'sq', p.url, p.pos) + '</button>'; }).join('');
    return pub('album-' + id, '<a href="#gallery" class="small">' + ic('left', 14) + ' ทุกอัลบั้ม</a><div class="sec-h" style="margin-top:8px"><div><span class="eyebrow">' + fd(a.date) + '</span><h1>' + esc(a.title) + '</h1><p class="muted">' + (a.desc ? esc(a.desc) + ' · ' : '') + all.length + ' ภาพ</p></div>' + (S.admin ? '<a class="btn" href="#admin-gallery">' + ic('edit', 16) + ' จัดการอัลบั้ม</a>' : '') + '</div>' +
      albumHero(a, all) + (all.length ? '<div class="photos" style="margin-top:18px">' + grid + '</div>' + pagerNav('album-' + id) : '<div class="card empty" style="margin-top:16px">อัลบั้มนี้ยังไม่มีภาพ</div>'));
  }
  function albumHero(a, all) {
    var cov = findBy(all, 'id', a.coverId), list = (cov ? [cov].concat(all.filter(function (p) { return p !== cov; })) : all).slice(0, 12);
    if (list.length < 2) return '';
    return '<div class="alb-hero" data-rot-host="1" aria-label="สไลด์โชว์อัลบั้ม"><div class="rot rot-kb" data-cap="alb-cap-t">' + list.map(function (p, i) { return '<div class="rot-i' + (i === 0 ? ' on' : '') + '" data-cap="' + esc(p.caption) + '">' + ph(hueOf(p.id), 'image', '', '', p.url, p.pos) + '</div>'; }).join('') + '</div>' +
      '<button class="alb-nav prev" data-act="rot-step" data-d="-1" aria-label="ภาพก่อนหน้า">' + ic('left', 18) + '</button><button class="alb-nav next" data-act="rot-step" data-d="1" aria-label="ภาพถัดไป">' + ic('chev', 18) + '</button>' +
      '<div class="alb-hero-cap"><span id="alb-cap-t" class="cap-t">' + esc(list[0].caption) + '</span>' + rotDots(list.length, 'ภาพที่') + '</div></div>';
  }
  function renderLightbox() {
    var root = $('modal-root');
    if (!S.lb) { root.innerHTML = ''; return; }
    var arr = S.lb.list, p = arr[S.lb.i];
    root.innerHTML = '<div class="lb" data-act="lb-close" role="dialog" aria-label="ดูภาพขนาดใหญ่"><button class="btn icon lb-x" data-act="lb-close" aria-label="ปิด">' + ic('x', 20) + '</button><button class="btn icon" data-act="lb-prev" aria-label="ก่อนหน้า">' + ic('left', 22) + '</button>' + ph(hueOf(p.id), 'image', '', '', p.url) + '<button class="btn icon" data-act="lb-next" aria-label="ถัดไป">' + ic('chev', 22) + '</button><div class="lb-cap">' + esc(p.caption || '') + ' · ' + (S.lb.i + 1) + '/' + arr.length + '<span class="lb-zoomhint"> · ชี้เมาส์ที่รูปเพื่อซูมดูรายละเอียด</span></div></div>';
  }

  /* ---------- หน้าวิดีโอ รางวัล ระบบ ---------- */
  function pVideos() {
    var groups = [['pa', 'คลิปประกอบการประเมิน PA ปีงบ ' + S.fy], ['intro', VTYPE.intro], ['activity', VTYPE.activity]].map(function (g) {
      var list = VIDS().filter(function (v) { return v.type === g[0]; }).sort(byDate);
      if (!list.length) return '';
      return '<section class="sec"><div class="sec-h"><h2>' + g[1] + '</h2><span class="small muted">' + list.length + ' คลิป</span></div><div class="grid3">' + pageOf(list, 'v-' + g[0], perP()).map(videoCard).join('') + '</div>' + pagerNav('v-' + g[0]) + '</section>';
    }).join('') || '<div class="card empty" style="margin-top:20px">ยังไม่มีวิดีโอในปีงบประมาณ ' + S.fy + '</div>';
    var locked = VIDS().some(function (v) { return v.vis === 'committee'; });
    return pub('videos', '<span class="eyebrow">วิดีโอ</span><h1>วิดีโอการจัดการเรียนรู้และผลงาน</h1><p class="muted" style="max-width:720px">คลิปการจัดการเรียนรู้ คลิปแนะนำตัว และคลิปกิจกรรม เก็บบน YouTube หรือ Google Drive แล้วฝังมาแสดงในหน้านี้ · แสดงเฉพาะปีงบประมาณ ' + S.fy + ' และคลิปที่ใช้ได้ทุกปี</p>' +
      (locked && !S.admin && !S.com ? '<div class="note" style="margin-top:14px">' + ic('lock', 15) + ' คลิปที่มีป้าย "เฉพาะกรรมการ" เปิดได้เฉพาะคณะกรรมการประเมิน</div>' : '') + groups);
  }
  function pAwards() {
    var f = S.awFilter, vis = C().awards.filter(shown);
    var list = vis.filter(function (a) { return f === 'all' || a.type === f; }).sort(byDate);
    function n(t) { return vis.filter(function (a) { return a.type === t; }).length; }
    var hrs = fyHours(S.fy), goal = +st().hoursGoal || 20;
    var seg = '<div class="seg" role="group" aria-label="กรองประเภท">' + [['all', 'ทั้งหมด ' + vis.length], ['award', 'รางวัล ' + n('award')], ['cert', 'เกียรติบัตร ' + n('cert')], ['training', 'การอบรม ' + n('training')]].map(function (t) { return '<button type="button" data-act="aw-filter" data-k="' + t[0] + '" class="' + (f === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>';
    return pub('awards', '<span class="eyebrow">รางวัล เกียรติบัตร และการอบรม</span><h1>รางวัลและการพัฒนาตนเอง</h1>' +
      '<section class="sec" style="margin-top:18px"><div class="grid4">' +
        '<div class="card stat"><span class="v">' + n('award') + '</span><span class="l">รางวัล</span></div>' +
        '<div class="card stat"><span class="v">' + n('cert') + '</span><span class="l">เกียรติบัตร</span></div>' +
        '<div class="card stat"><span class="v">' + n('training') + '</span><span class="l">หลักสูตรที่อบรม</span></div>' +
        '<div class="card stat"><span class="v">' + hrs + '<span class="small muted" style="font-weight:500"> / ' + goal + ' ชม.</span></span><span class="l">ชั่วโมงพัฒนาตนเอง ปีงบประมาณ ' + S.fy + '</span><div class="hours-bar"><i style="width:' + Math.min(100, goal ? hrs / goal * 100 : 0) + '%"></i></div></div>' +
      '</div></section>' +
      '<section class="sec"><div class="sec-h">' + seg + '<span class="small muted">กดที่การ์ดเพื่อดูภาพขนาดใหญ่</span></div>' + (list.length ? '<div class="grid3">' + pageOf(list, 'awards', perP()).map(awardCard).join('') + '</div>' + pagerNav('awards') : '<div class="card empty">ยังไม่มีรายการ</div>') + '</section>');
  }
  function pSystems() {
    var f = S.sysFilter, vis = C().systems.filter(shown);
    var list = vis.filter(function (x) { return f === 'all' || x.cat === f; });
    var live = vis.filter(function (x) { return x.status === 'live'; }).length;
    var seg = '<div class="seg" role="group" aria-label="กรองหมวด">' + [['all', 'ทั้งหมด']].concat(Object.keys(SCAT).map(function (k) { return [k, SCAT[k]]; })).map(function (t) { return '<button type="button" data-act="sys-filter" data-k="' + t[0] + '" class="' + (f === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>';
    return pub('systems', '<span class="eyebrow">นวัตกรรม เทคโนโลยี และระบบงาน</span><h1>ระบบที่จัดทำ</h1><p class="muted" style="max-width:740px">' + vis.length + ' ระบบ ใช้งานจริง ' + live + ' ระบบ · เปิดระบบได้จากลิงก์ของแต่ละรายการ</p>' +
      '<section class="sec"><div class="sec-h">' + seg + '</div>' + (list.length ? '<div class="grid3">' + pageOf(list, 'systems', perP()).map(sysCard).join('') + '</div>' + pagerNav('systems') : '<div class="card empty">ยังไม่มีระบบในหมวดนี้</div>') + '</section>');
  }

  /* ---------- ส่วนของหน้าแรก ---------- */
  function homeStats() {
    var c = C(), fy = S.fy;
    var works = c.works.filter(function (w) { return shown(w) && inFy(w.date, fy); }).length;
    var certs = c.awards.filter(function (a) { return shown(a) && a.type !== 'training' && inFy(a.date, fy); }).length;
    var photos = c.albums.filter(shown).reduce(function (t, a) { return t + albumCount(a); }, 0);
    return '<section class="grid4">' +
      '<a class="card stat" href="#works"><span class="v">' + works + '</span><span class="l">ผลงานและหลักฐาน ปีงบ ' + fy + '</span></a>' +
      '<a class="card stat" href="#awards"><span class="v">' + certs + '</span><span class="l">เกียรติบัตรและรางวัล ปีงบ ' + fy + '</span></a>' +
      '<a class="card stat" href="#awards"><span class="v">' + fyHours(fy) + '</span><span class="l">ชั่วโมงพัฒนาตนเอง ปีงบ ' + fy + '</span></a>' +
      '<a class="card stat" href="#videos"><span class="v">' + VIDS().length + '</span><span class="l">วิดีโอ · ภาพกิจกรรม ' + photos + ' ภาพ</span></a></section>';
  }
  function homeSections() {
    var c = C(), out = '';
    var vids = VIDS().sort(byDate), mainV = vids.filter(function (v) { return v.featured && canOpen(v); })[0] || vids.filter(function (v) { return v.featured; })[0] || vids[0];
    if (mainV) {
      var side = vids.filter(function (v) { return v !== mainV && v.featured; }).concat(vids.filter(function (v) { return v !== mainV && !v.featured; })).slice(0, 3).map(function (v) { return videoRow(v); }).join('');
      out += '<section class="sec"><div class="sec-h"><div><span class="eyebrow">การจัดการเรียนรู้และผลงาน</span><h2>วิดีโอ</h2></div><a href="#videos">ดูวิดีโอทั้งหมด ' + ic('chev', 14) + '</a></div>' +
        '<div class="video-feature"><button class="vmain" data-act="open-video" data-id="' + mainV.id + '">' + vThumb(mainV, 'big') + '<span class="t">' + esc(mainV.title) + '</span><span class="row small muted" style="gap:8px">' + VTYPE[mainV.type] + (mainV.dur ? ' · ' + esc(mainV.dur) : '') + ' · ' + fd(mainV.date) + ' ' + indChips(mainV.ind) + '</span></button><div class="vside">' + (side || '<p class="small muted">ยังไม่มีคลิปอื่น</p>') + '</div></div></section>';
    }
    var sys = c.systems.filter(shown), feat = sys.filter(function (x) { return x.featured; }).concat(sys.filter(function (x) { return !x.featured; }));
    if (sys.length) out += '<section class="sec"><div class="sec-h"><div><span class="eyebrow">นวัตกรรมที่ใช้ในโรงเรียน</span><h2>ระบบที่จัดทำ</h2></div><a href="#systems">ดูทั้งหมด ' + sys.length + ' ระบบ ' + ic('chev', 14) + '</a></div><div class="grid3">' + feat.slice(0, 3).map(sysCard).join('') + '</div></section>';
    out += homeBooks();
    out += homeCoverage();
    var works = c.works.filter(shown).sort(function (a, b) { return (b.featured - a.featured) || byDate(a, b); }).slice(0, 4);
    if (works.length) out += '<section class="sec"><div class="sec-h"><h2>ผลงานล่าสุด</h2><a href="#works">ดูทั้งหมด ' + ic('chev', 14) + '</a></div><div class="grid4">' + works.map(workCard).join('') + '</div></section>';
    var albums = c.albums.filter(shown).sort(function (a, b) { return (b.featured - a.featured) || byDate(a, b); }).slice(0, 3);
    if (albums.length) out += '<section class="sec"><div class="sec-h"><h2>ภาพกิจกรรม</h2><a href="#gallery">ดูทุกอัลบั้ม ' + ic('chev', 14) + '</a></div><div class="grid3">' + albums.map(albumCard).join('') + '</div></section>';
    var aw = c.awards.filter(shown).sort(byDate).slice(0, 3);
    if (aw.length) out += '<section class="sec"><div class="sec-h"><h2>รางวัลและการพัฒนาตนเอง</h2><a href="#awards">ดูทั้งหมด ' + ic('chev', 14) + '</a></div><div class="grid3">' + aw.map(awardCard).join('') + '</div></section>';
    return out;
  }
