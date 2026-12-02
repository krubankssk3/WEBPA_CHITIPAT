/* แฟ้มผลงานและการประเมินครู — app7-main.js (ส่วนที่ 7/7) · build 21fc8cb9 · ES5
   ต้องโหลดตามลำดับ app1 → app7 และอัปโหลดทุกไฟล์พร้อมกันเสมอ */
'use strict';
if (typeof APP_BUILD === 'undefined' || APP_BUILD !== '21fc8cb9') (window.APP_PART_BAD = window.APP_PART_BAD || []).push('app7-main.js'); else APP_PARTS.push('main');

function appPartsOk() {
  var files = ["app1-core.js","app2-pages.js","app3-admin.js","app4-committee.js","app5-report.js","app6-extra.js","app7-main.js"], need = ["core","pages","admin","committee","report","extra","main"], bad = (window.APP_PART_BAD || []).slice();
  if (typeof APP_BUILD === 'undefined' || APP_BUILD !== '21fc8cb9') bad.push(files[0]);
  need.forEach(function (n, i) { if (typeof APP_PARTS === 'undefined' || APP_PARTS.indexOf(n) < 0) { if (bad.indexOf(files[i]) < 0 && n !== 'main') bad.push(files[i]); } });
  if (!bad.length) return true;
  var el = document.getElementById('app'); if (el) el.innerHTML = '<div style="max-width:620px;margin:60px auto;padding:24px;border:1px solid #e5c07b;border-radius:14px;background:#fff8e6;font:16px/1.7 sans-serif;color:#5a4300"><b>ไฟล์ระบบไม่ครบหรือคนละรุ่นกัน</b><br>ไฟล์ที่ต้องอัปโหลดใหม่ให้ตรงรุ่น 21fc8cb9: ' + bad.join(', ') + '<br><small>อัปโหลดไฟล์ app1–app7 และ index.html ชุดเดียวกันทั้งหมด แล้วกด Ctrl+F5</small></div>';
  return false;
}
if (!appPartsOk()) throw new Error('ไฟล์ระบบไม่ครบหรือคนละรุ่น');

  /* =====================================================================
     เล่มเอกสาร PDF (แฟ้มประเมิน PA · PA1–PA3 · ID Plan ฯลฯ)
     ===================================================================== */
  var BTYPE = {
    pa: { t: 'แฟ้มประเมิน PA (เล่มรวม)', s: 'แฟ้ม PA', h: 222 },
    pa1: { t: 'ข้อตกลงในการพัฒนางาน (PA1)', s: 'PA1', h: 200 },
    pa2: { t: 'แบบ PA2', s: 'PA2', h: 160 },
    pa3: { t: 'แบบ PA3', s: 'PA3', h: 28 },
    idp: { t: 'ID Plan แผนพัฒนาตนเอง', s: 'ID Plan', h: 280 },
    salary: { t: 'แบบประเมินเลื่อนเงินเดือน', s: 'เลื่อนเงินเดือน', h: 45 },
    report: { t: 'รายงานผลการปฏิบัติงาน', s: 'รายงาน', h: 350 },
    other: { t: 'เอกสารอื่น ๆ', s: 'เอกสาร', h: 190 }
  };
  var BOOK_CORE = ['pa', 'pa1', 'pa2', 'pa3', 'idp'];
  FILE_RULE['books.file'] = { max: 25, mimes: ['application/pdf'], label: 'ไฟล์ PDF ไม่เกิน 25 MB (ใหญ่กว่านี้ให้วางลิงก์ Google Drive แทน)' };
  FILE_RULE['books.cover'] = { max: 5, mimes: ['image/jpeg', 'image/png', 'image/webp'], label: 'รูปปก JPG/PNG แนวตั้ง', img: [1400, 1400] };

  function BOOKS() { return (D.content && D.content.books) || []; }
  function driveIdOf(u) { u = String(u || ''); var m = u.match(/\/d\/([-\w]{4,})/) || u.match(/[?&]id=([-\w]{4,})/); if (m) return m[1]; m = u.match(/[-\w]{25,}/); return m ? m[0] : ''; }
  function isDriveUrl(u) { return /^https:\/\/(drive|docs)\.google\.com\//.test(String(u || '')); }
  /** รหัสไฟล์ PDF ใน Drive (ไฟล์ที่อัปโหลด หรือจากลิงก์ Drive ที่วางไว้) */
  function bookFid(b) { return driveIdOf(b.fileUrl) || (isDriveUrl(b.link) && !/\/folders\//.test(b.link) ? driveIdOf(b.link) : ''); }
  function bookUrl(b) { return b.fileUrl || b.link || ''; }
  function bookSize(n) { return n ? (n > 1048576 ? fix(n / 1048576, 1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB') : ''; }
  function bookOf(t) { return BTYPE[t] || BTYPE.other; }

  /** ปกเล่ม: ภาพปกที่อัปโหลด › หน้าแรกของ PDF ใน Drive › ปกที่ระบบวาดให้ */
  function bookCover(b, cls) {
    var T = bookOf(b.type), s = st(), fid = canOpen(b) ? bookFid(b) : '';
    var gen = '<div class="bk-gen" style="--h:' + T.h + '"><span class="bk-k">ปีงบประมาณ ' + (b.fy || '') + '</span><b class="bk-tt">' + esc(T.s) + '</b><span class="bk-nm">' + esc(b.title) + '</span><span class="bk-ft">' + esc(s.name || '') + '</span></div>';
    var img = b.coverUrl ? frImg(b.coverUrl, b.imgPos, b.title) : (fid ? '<img class="bk-th" src="https://drive.google.com/thumbnail?id=' + encodeURIComponent(fid) + '&amp;sz=w600" alt="" loading="lazy" onerror="this.style.display=\'none\'">' : '');
    return '<div class="bk-cover ' + (cls || '') + '">' + gen + img + (b.locked ? '<span class="bk-lock" title="เปิดได้เฉพาะกรรมการ">' + ic('lock', 14) + '</span>' : '') + '</div>';
  }
  function bookCard(b) {
    var T = bookOf(b.type);
    return '<button class="bk-card" data-act="open-book" data-id="' + b.id + '">' + bookCover(b) +
      '<span class="t">' + esc(b.title) + '</span><span class="m"><span class="chip ind">' + esc(T.s) + '</span><span class="chip">ปีงบ ' + b.fy + '</span>' + (b.pages ? '<span class="small muted">' + b.pages + ' หน้า</span>' : '') +
      ((S.admin || S.com) && b.vis !== 'public' ? visChip(b.vis) : '') + '</span>' +
      (b.locked ? '<span class="lockline">' + ic('lock', 13) + ' เปิดอ่านได้เฉพาะกรรมการ</span>' : '') + '</button>';
  }
  function openBook(id) {
    var b = findBy(BOOKS(), 'id', id); if (!b) return;
    var T = bookOf(b.type), can = canOpen(b), fid = can ? bookFid(b) : '', url = can ? bookUrl(b) : '';
    var view = fid ? '<div class="bk-view"><iframe src="https://drive.google.com/file/d/' + encodeURIComponent(fid) + '/preview" title="' + esc(b.title) + '" allow="autoplay" loading="lazy"></iframe></div>' :
      '<div class="bk-solo">' + bookCover(b, 'big') + '</div>';
    var meta = '<div class="small muted bk-meta">' + ic('book', 14) + ' ' + esc(T.t) + ' · ปีงบประมาณ ' + b.fy + (b.pages ? ' · ' + b.pages + ' หน้า' : '') + (b.fileSize && can ? ' · ' + bookSize(b.fileSize) : '') + ' · ปรับปรุง ' + fd(b.date) + (S.admin ? ' ' + visChip(b.vis) : '') + '</div>';
    openModal(esc(T.t), view + '<h2 style="margin-top:12px">' + esc(b.title) + '</h2>' + meta + (b.desc ? '<p style="white-space:pre-line">' + esc(b.desc) + '</p>' : '') +
      (b.locked ? lockNote('เล่มเอกสาร') : (can && !url ? '<div class="note">ยังไม่ได้แนบไฟล์ของเล่มนี้</div>' : '')) +
      (fid ? '<p class="small muted">หากตัวอย่างไม่แสดง ให้กด “เปิดในแท็บใหม่” (ไฟล์ใน Drive ต้องแชร์แบบ “ทุกคนที่มีลิงก์”)</p>' : ''),
      (url ? '<a class="btn primary" href="' + esc(url) + '" target="_blank" rel="noopener">' + ic('link', 16) + ' เปิดในแท็บใหม่</a>' : '') +
      (fid ? '<a class="btn" href="https://drive.google.com/uc?export=download&amp;id=' + encodeURIComponent(fid) + '" target="_blank" rel="noopener">' + ic('download', 16) + ' ดาวน์โหลด PDF</a>' : '') +
      '<button class="btn" data-act="close-modal">ปิด</button>', true);
    var m = document.querySelector('.modal'); if (m) m.classList.add('bk-modal');
  }

  /* ---------- หน้าสาธารณะ ---------- */
  function pBooks() {
    var all = BOOKS().filter(shown), fys = {}, types = {};
    all.forEach(function (b) { fys[b.fy] = (fys[b.fy] || 0) + 1; types[b.type] = 1; });
    var fyKeys = Object.keys(fys).map(Number).sort(function (a, b) { return b - a; });
    var fy = +S.bkFy || 0; if (fy && !fys[fy]) fy = 0;
    var tf = S.bkType && types[S.bkType] ? S.bkType : 'all';
    var list = all.filter(function (b) { return (!fy || b.fy === fy) && (tf === 'all' || b.type === tf); });
    var segFy = '<div class="seg" role="group" aria-label="เลือกปีงบประมาณ">' + [[0, 'ทุกปี ' + all.length]].concat(fyKeys.map(function (y) { return [y, 'ปีงบ ' + y]; })).map(function (t) { return '<button type="button" data-act="bk-fy" data-k="' + t[0] + '" class="' + (fy === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>';
    var segT = Object.keys(types).length > 1 ? '<div class="seg" role="group" aria-label="เลือกประเภทเล่ม">' + [['all', 'ทุกประเภท']].concat(Object.keys(BTYPE).filter(function (k) { return types[k]; }).map(function (k) { return [k, BTYPE[k].s]; })).map(function (t) { return '<button type="button" data-act="bk-type" data-k="' + t[0] + '" class="' + (tf === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' : '';
    var groups = (fy ? [fy] : fyKeys).map(function (y) {
      var g = list.filter(function (b) { return b.fy === y; });
      return g.length ? '<section class="sec"><div class="sec-h"><h2>ปีงบประมาณ ' + y + '</h2><span class="small muted">' + g.length + ' เล่ม</span></div><div class="bk-grid">' + g.map(bookCard).join('') + '</div></section>' : '';
    }).join('');
    return pub('books', '<span class="eyebrow">แฟ้มเอกสาร</span><h1>เล่มแฟ้มประเมินและเอกสาร (PDF)</h1><p class="muted" style="max-width:760px">แฟ้มประเมิน PA แบบ PA1–PA3 ID Plan และเอกสารประกอบการประเมิน จัดเป็นเล่มให้เปิดอ่านได้ทันที กดที่ปกเพื่ออ่านหรือดาวน์โหลด</p>' +
      (all.length ? '<div class="row bk-filt" style="gap:10px;margin-top:14px">' + segFy + segT + '</div>' + (groups || '<div class="card empty" style="margin-top:16px">ไม่มีเล่มตามที่เลือก</div>') :
        '<div class="card empty" style="margin-top:16px">' + ic('book', 18) + ' ยังไม่มีเล่มเอกสาร</div>'));
  }
  /** ส่วนบนหน้าแรก: เล่มที่ปักหมุด หรือเล่มของปีงบที่ดูอยู่ */
  function homeBooks() {
    var all = BOOKS().filter(shown); if (!all.length) return '';
    var pick = all.filter(function (b) { return b.featured; });
    if (!pick.length) pick = all.filter(function (b) { return b.fy === S.fy; });
    if (!pick.length) pick = all.filter(function (b) { return b.fy === all[0].fy; });
    return '<section class="sec"><div class="sec-h"><div><span class="eyebrow">แฟ้มเอกสาร</span><h2>เล่มแฟ้มประเมิน (PDF)</h2></div><a href="#books">ดูทุกเล่ม ' + ic('chev', 14) + '</a></div><div class="bk-grid">' + pick.slice(0, 5).map(bookCard).join('') + '</div></section>';
  }
  function booksOfFy(fy) { return BOOKS().filter(function (b) { return b.fy === fy && shown(b); }); }

  /* ---------- หลังบ้าน ---------- */
  function aBooks() {
    var all = BOOKS(), fyList = booksOfFy(S.fy);
    var core = BOOK_CORE.map(function (k) {
      var has = fyList.filter(function (b) { return b.type === k; })[0];
      return has ? '<button class="bk-slot ok" data-act="c-edit" data-k="books" data-id="' + has.id + '">' + ic('check', 15) + ' <b>' + BTYPE[k].s + '</b><span class="small muted">มีแล้ว · แก้ไข</span></button>' :
        '<button class="bk-slot" data-act="c-new" data-k="books" data-t="' + k + '">' + ic('plus', 15) + ' <b>' + BTYPE[k].s + '</b><span class="small muted">ยังไม่มี · เพิ่ม</span></button>';
    }).join('');
    var rows = all.map(function (b) {
      var T = bookOf(b.type), url = bookUrl(b);
      return '<tr><td style="width:74px">' + bookCover(b, 'mini') + '</td><td style="min-width:240px"><b>' + esc(b.title) + '</b><div class="small muted">' +
        (b.fileUrl ? ic('file', 13) + ' ' + esc(b.fileName || 'ไฟล์ PDF') + (b.fileSize ? ' (' + bookSize(b.fileSize) + ')' : '') : (b.link ? ic('link', 13) + ' ลิงก์' + (isDriveUrl(b.link) ? ' Google Drive' : 'ภายนอก') : '<span style="color:var(--warn)">ยังไม่มีไฟล์</span>')) +
        (url ? ' · <a href="' + esc(url) + '" target="_blank" rel="noopener">เปิด</a>' : '') + '</div></td>' +
        '<td><span class="chip ind">' + esc(T.s) + '</span></td><td class="num">' + b.fy + '</td><td class="num">' + (b.pages || '–') + '</td><td>' + visChip(b.vis) + (b.featured ? ' <span class="chip gold" title="แสดงบนหน้าแรก">' + ic('home', 12) + '</span>' : '') + '</td>' + rowBtns('books', b.id) + '</tr>';
    }).join('');
    return adminShell('admin-books', 'เล่มเอกสาร PDF', 'แฟ้มประเมิน PA แบบ PA1–PA3 ID Plan และเอกสารอื่น ๆ ที่จัดทำเป็นเล่ม · แสดงที่หน้า “แฟ้มเอกสาร” ของหน้าสาธารณะ',
      '<a class="btn" href="#books">' + ic('eye', 16) + ' ดูหน้าสาธารณะ</a><button class="btn primary" data-act="c-new" data-k="books">' + ic('plus', 16) + ' เพิ่มเล่ม</button>',
      '<div class="card"><div class="sec-h"><h3>' + ic('book', 18) + ' เล่มหลักของปีงบประมาณ ' + S.fy + '</h3><span class="small muted">' + fyList.length + ' เล่มในปีนี้</span></div><div class="bk-slots">' + core + '</div>' +
        '<p class="small muted" style="margin-top:10px">' + ic('print', 13) + ' ยังไม่มีไฟล์ PDF? สร้างจากระบบได้ที่ <a href="#report">รายงาน PDF</a> หรือ <a href="#pa-forms">แบบฟอร์ม PA</a> แล้วเลือก “บันทึกเป็น PDF” จากหน้าต่างพิมพ์ จากนั้นนำมาอัปโหลดที่นี่</p></div>' +
      '<div class="tbl-wrap" style="margin-top:16px"><table class="tbl"><thead><tr><th>ปก</th><th>ชื่อเล่ม / ไฟล์</th><th>ประเภท</th><th>ปีงบ</th><th>หน้า</th><th>สิทธิ์</th><th class="r">จัดการ</th></tr></thead><tbody>' + (rows || emptyRow(7, 'ยังไม่มีเล่มเอกสาร กด “เพิ่มเล่ม” เพื่อเริ่ม')) + '</tbody></table></div>');
  }
  function bookFyOpts(cur) {
    var ys = (D.years || []).map(function (y) { return y.fy; });
    if (ys.indexOf(cur) < 0) ys.push(cur);
    return ys.sort(function (a, b) { return b - a; }).map(function (y) { return '<option value="' + y + '"' + (y === cur ? ' selected' : '') + '>' + y + '</option>'; }).join('');
  }
  function bookFiles(b) {
    return fileField('books.file', 'ไฟล์ PDF ของเล่ม', b.fileUrl, b.fileName) + fileField('books.cover', 'ภาพปก (ไม่บังคับ · ถ้าไม่ใส่ จะใช้หน้าแรกของ PDF ใน Drive)', b.coverUrl);
  }
  function bookForm(b, preT) {
    var isNew = !b, T0 = preT && BTYPE[preT] ? preT : 'pa';
    b = b || { id: '', fy: S.fy, type: T0, title: BTYPE[T0].t + ' ปีงบประมาณ ' + S.fy, desc: '', pages: '', date: today(), vis: st().defaultVis || 'public', featured: false, link: '', fileUrl: '', fileName: '', coverUrl: '' };
    S.form = { kind: 'books', id: b.id, files: {}, clear: [], autoTitle: isNew };
    openModal(isNew ? 'เพิ่มเล่มเอกสาร PDF' : 'แก้ไขเล่มเอกสาร',
      '<div class="grid2"><div class="field"><label for="f-type">ประเภทเล่ม</label><select id="f-type" class="inp" data-bk-auto="1">' + opts(BTYPE, b.type) + '</select></div><div class="field"><label for="f-fy">ปีงบประมาณ</label><select id="f-fy" class="inp" data-bk-auto="1">' + bookFyOpts(+b.fy || S.fy) + '</select></div></div>' +
      '<div class="field"><label for="f-title">ชื่อเล่ม</label><input id="f-title" class="inp" value="' + esc(b.title) + '"></div>' +
      '<div class="grid2"><div class="field"><label for="f-date">วันที่จัดทำ/ปรับปรุง</label><input id="f-date" type="date" class="inp" value="' + esc(b.date) + '"></div><div class="field"><label for="f-pages">จำนวนหน้า (ไม่บังคับ)</label><input id="f-pages" type="number" min="0" class="inp" value="' + (b.pages || '') + '"></div></div>' +
      '<div class="field"><label for="f-desc">คำอธิบาย (ไม่บังคับ)</label><textarea id="f-desc" class="inp" rows="2">' + esc(b.desc) + '</textarea></div>' +
      '<div id="ff-box" class="grid2">' + bookFiles(b) + '</div>' +
      '<div class="field"><label for="f-link">หรือวางลิงก์ไฟล์ (Google Drive / เว็บ Flipbook)</label><input id="f-link" class="inp" placeholder="https://drive.google.com/file/d/…/view" value="' + esc(b.link) + '"><span class="small muted">ใช้กับไฟล์ที่ใหญ่เกิน 25 MB หรือมีอยู่แล้วใน Drive · ตั้งการแชร์เป็น “ทุกคนที่มีลิงก์” ก่อน · ถ้าอัปโหลดไฟล์ด้วย ระบบจะเปิดไฟล์ที่อัปโหลดก่อน</span></div>' +
      '<div class="grid2">' + visSel(b.vis) + '<div class="field"><label>&nbsp;</label>' + chk('f-feat', b.featured, 'แสดงบนหน้าแรก') + '</div></div><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="c-save" id="f-btn">' + ic('check', 16) + ' บันทึก</button>', true);
  }
  /** เปลี่ยนประเภท/ปีงบ แล้วตั้งชื่อเล่มให้อัตโนมัติ (ถ้ายังไม่ได้พิมพ์ชื่อเอง) */
  function bookAutoTitle() {
    var F = S.form; if (!F || F.kind !== 'books' || !F.autoTitle) return;
    var t = $('f-title'), ty = $('f-type'), fy = $('f-fy'); if (!t || !ty || !fy) return;
    t.value = (BTYPE[ty.value] || BTYPE.other).t + ' ปีงบประมาณ ' + fy.value;
  }
  function saveBook(btn) {
    var F = S.form, title = $('f-title').value.trim(), link = $('f-link').value.trim();
    var it = F.id ? findBy(BOOKS(), 'id', F.id) || {} : {};
    if (!title) return formErr('กรุณาใส่ชื่อเล่ม');
    if (link && !/^https:\/\//.test(link)) return formErr('ลิงก์ต้องขึ้นต้นด้วย https://');
    var hasFile = F.files.file || (it.fileUrl && F.clear.indexOf('file') < 0);
    if (!hasFile && !link) return formErr('กรุณาเลือกไฟล์ PDF หรือวางลิงก์ไฟล์อย่างใดอย่างหนึ่ง');
    saveContent('books', { id: F.id, fy: +$('f-fy').value, type: $('f-type').value, title: title, date: $('f-date').value, pages: +$('f-pages').value || 0, desc: $('f-desc').value.trim(), link: link, vis: $('f-vis').value, featured: $('f-feat').checked }, btn, 'บันทึกเล่มแล้ว');
  }
  document.addEventListener('change', function (e) { if (e.target && e.target.getAttribute && e.target.getAttribute('data-bk-auto')) bookAutoTitle(); });
  document.addEventListener('input', function (e) { if (e.target && e.target.id === 'f-title' && S.form && S.form.kind === 'books') S.form.autoTitle = false; });


  /* =====================================================================
     ข้อตกลง PA (PA1) · ส่วนที่ 1 ข้อ 2 งานที่จะปฏิบัติตามมาตรฐานตำแหน่งครู
     งานแต่ละข้อผูกกับตัวชี้วัด PA (15 ข้อ) ที่กรรมการใช้ประเมิน
     ===================================================================== */
  var SIDE_DESC = {
    1: 'การสร้างและหรือพัฒนาหลักสูตร การออกแบบการจัดการเรียนรู้ การจัดกิจกรรมการเรียนรู้ การสร้างและหรือพัฒนาสื่อ นวัตกรรม เทคโนโลยี และแหล่งเรียนรู้ การวัดและประเมินผลการจัดการเรียนรู้ การศึกษา วิเคราะห์ สังเคราะห์ เพื่อแก้ปัญหาหรือพัฒนาการเรียนรู้ การจัดบรรยากาศที่ส่งเสริมและพัฒนาผู้เรียน และการอบรมและพัฒนาคุณลักษณะที่ดีของผู้เรียน',
    2: 'การจัดทำข้อมูลสารสนเทศของผู้เรียนและรายวิชา การดำเนินการตามระบบดูแลช่วยเหลือผู้เรียน การปฏิบัติงานวิชาการ และงานอื่น ๆ ของสถานศึกษา และการประสานความร่วมมือกับผู้ปกครอง ภาคีเครือข่าย และหรือสถานประกอบการ',
    3: 'การพัฒนาตนเองอย่างเป็นระบบและต่อเนื่อง การมีส่วนร่วมในการแลกเปลี่ยนเรียนรู้ทางวิชาชีพเพื่อพัฒนาการจัดการเรียนรู้ และการนำความรู้ความสามารถ ทักษะที่ได้จากการพัฒนาตนเองและวิชาชีพมาใช้ในการพัฒนาการจัดการเรียนรู้ การพัฒนาคุณภาพผู้เรียน และการพัฒนานวัตกรรมการจัดการเรียนรู้'
  };
  /** ข้อความตามแบบ PA1 ของครูแบงค์ (ปีงบ 2570) · {T} = ภาคเรียนเต็ม {S} = ภาคเรียนแบบย่อ */
  var STD_PRESET = [
    [
      ['มีการจัดทำหลักสูตรสถานศึกษาให้สอดคล้องกับหลักสูตรแกนกลางการศึกษาขั้นพื้นฐาน พุทธศักราช 2551 (ฉบับปรับปรุง 2560) เพื่อใช้ในการจัดการเรียนการสอน {T}', 'ผู้เรียนได้เรียนรู้ตามหลักสูตรสถานศึกษาตามนโยบายของกระทรวงศึกษาธิการ', 'ร้อยละ 80 ของผู้เรียนได้เรียนตามหลักสูตรสถานศึกษา', ['1.1']],
      ['มีการจัดทำตารางวิเคราะห์มาตรฐานการเรียนรู้และตัวชี้วัด ให้สอดคล้องกับหลักสูตรสถานศึกษาเพื่อนำไปใช้ในการจัดการเรียนการสอน {T}', 'ผู้เรียนได้เรียนรู้ตามมาตรฐานการเรียนรู้และตัวชี้วัด ตรงตามสมรรถนะในหลักสูตรแต่ละชั้นปี', 'ร้อยละ 80 ของผู้เรียนได้เรียนรู้ตามมาตรฐานการเรียนรู้และตัวชี้วัด ตรงตามหลักสูตรสถานศึกษา', ['1.1', '1.2']],
      ['จัดทำคำอธิบายรายวิชาในหลักสูตรสถานศึกษา เพื่อนำไปใช้ในการจัดการเรียนการสอน {T}', 'ผู้เรียนได้เรียนรู้ตามคำอธิบายรายวิชา ในหลักสูตรสถานศึกษาในแต่ละชั้นปี', 'ร้อยละ 80 ของผู้เรียนได้เรียนรู้ตามคำอธิบายรายวิชาตามหลักสูตรสถานศึกษาในแต่ละชั้นปี', ['1.1']]
    ],
    [
      ['จัดทำข้อมูลสารสนเทศและระบบดูแลช่วยเหลือผู้เรียน โดยประยุกต์ใช้ Application Line ร่วมกับเทคโนโลยีการจัดการข้อมูล (เช่น Google Looker Studio, Canva หรือ AI ช่วยสรุปข้อมูล) เพื่อรายงานผลและประสานความร่วมมือกับผู้ปกครองในการแก้ปัญหาผู้เรียน {S}', 'ผู้เรียนได้รับการกำกับติดตามและช่วยเหลืออย่างทันท่วงที จากแบบรายงานข้อมูลกรณีศึกษารายบุคคลผ่าน Application Line และระบบสารสนเทศที่ทันสมัย', 'ร้อยละ 80 ของผู้เรียน ได้รับการกำกับติดตามและดูแลช่วยเหลือผ่านระบบสารสนเทศ Application Line', ['2.1', '2.2', '2.4']],
      ['จัดทำข้อมูลสารสนเทศรายวิชา โดยใช้แพลตฟอร์มดิจิทัลหรือเครื่องมือ AI ช่วยวิเคราะห์ผู้เรียนรายบุคคล (เช่น วิเคราะห์จุดอ่อนจากคะแนนสอบ) เพื่อนำข้อมูลไปใช้ปรับปรุงการจัดการเรียนการสอน {S}', 'ผู้เรียนได้รับการพัฒนาการเรียนรู้และแก้ไขปัญหาอย่างตรงจุด ผ่านการวิเคราะห์ข้อมูลสารสนเทศรายบุคคลในรายวิชา', 'ร้อยละ 80 ของผู้เรียน มีข้อมูลสารสนเทศรายบุคคลและรายวิชาที่ถูกนำไปใช้ในการออกแบบการจัดการเรียนรู้ที่เหมาะสม', ['2.1']],
      ['ร่วมปฏิบัติงานทางวิชาการ และงานอื่น ๆ ของสถานศึกษา โดยนำเทคโนโลยีดิจิทัลมาประยุกต์ใช้เพื่อลดขั้นตอนและเพิ่มประสิทธิภาพในการจัดการเรียนรู้ {S}', 'ผู้เรียนได้รับการยกระดับคุณภาพการเรียนรู้ จากการที่ครูนำเทคโนโลยีมาใช้พัฒนางานวิชาการของสถานศึกษา', 'ร้อยละ 100 ของกิจกรรมที่ได้รับมอบหมายตามภาระงานวิชาการของสถานศึกษา ดำเนินการสำเร็จตามเป้าหมายและส่งผลดีต่อผู้เรียน', ['2.3']]
    ],
    [
      ['พัฒนาตนเองอย่างเป็นระบบและต่อเนื่อง โดยการศึกษาหาความรู้และเข้ารับการอบรม ทั้งรูปแบบปกติและออนไลน์ในหัวข้อที่เกี่ยวข้องกับ Active Learning, เทคนิคการสอนด้วยบอร์ดเกม (A-Math) และการประยุกต์ใช้เทคโนโลยี/AI เพื่อการศึกษา {T}', 'ผู้เรียนได้รับการพัฒนาทักษะทางคณิตศาสตร์และการคิดวิเคราะห์ จากการที่ครูนำความรู้และเทคโนโลยีสมัยใหม่มาประยุกต์ใช้ในการจัดการเรียนการสอน', 'ร้อยละ 80 ของผู้เรียน มีทักษะการคิดคำนวณและกระบวนการทางคณิตศาสตร์ผ่านเกณฑ์ที่สถานศึกษากำหนด', ['3.1']],
      ['มีส่วนร่วมในกิจกรรมชุมชนแห่งการเรียนรู้ทางวิชาชีพ (PLC) กลุ่มสาระการเรียนรู้คณิตศาสตร์ เพื่อแลกเปลี่ยนเรียนรู้ปัญหาการคิดคำนวณของผู้เรียน และนำแนวทางมาพัฒนากระบวนการจัดการเรียนรู้ด้วยสื่อ A-Math {T}', 'ผู้เรียนได้รับการแก้ปัญหาด้านการคิดคำนวณ ผ่านกระบวนการและนวัตกรรมที่ได้จากการแลกเปลี่ยนเรียนรู้ทางวิชาชีพ (PLC) ของครู', 'ร้อยละ 80 ของผู้เรียนที่ประสบปัญหาด้านการคำนวณ ได้รับการแก้ไขและมีผลพัฒนาการทางวิชาการที่ดีขึ้น', ['3.2']],
      ['นำความรู้ที่ได้รับจากการพัฒนาตนเองและวิชาชีพมาใช้ในการพัฒนานวัตกรรมการจัดการเรียนรู้ (เช่น การออกแบบกิจกรรมชุมนุม A-Math และการใช้ AI ช่วยสร้างสื่อ/ประเมินผล) เพื่อยกระดับผลสัมฤทธิ์ของผู้เรียน {T}', 'ผู้เรียนได้รับการพัฒนาคุณภาพด้านวิชาการ มีผลสัมฤทธิ์ทางการเรียนคณิตศาสตร์ที่สูงขึ้น และมีเจตคติที่ดีจากการเรียนรู้ผ่านนวัตกรรมที่ทันสมัย', 'ร้อยละ 80 ของผู้เรียน มีความพึงพอใจต่อรูปแบบการจัดการเรียนรู้ด้วยสื่อนวัตกรรม (A-Math) และเทคโนโลยี ในระดับ “มาก” ขึ้นไป', ['3.3']]
    ]
  ];
  function stdOf(a) { var s = a && a.std; return s && s.length === 3 ? s : [[], [], []]; }
  function hasStd(a) { return stdOf(a).some(function (x) { return x.length; }); }
  function stdTerms(fy) { return { T: 'ภาคเรียนที่ 2 ปีการศึกษา ' + (fy - 1) + ' และ ภาคเรียนที่ 1 ปีการศึกษา ' + fy, S: 'ภาคเรียนที่ 2/' + (fy - 1) + ' และ 1/' + fy }; }
  function stdPreset(fy) {
    var t = stdTerms(fy);
    return STD_PRESET.map(function (side) { return side.map(function (r) { return { t: r[0].replace('{T}', t.T).replace('{S}', t.S), out: r[1], kpi: r[2], ind: r[3].slice() }; }); });
  }
  /** สร้างร่างจากแฟ้ม PA: ตัวชี้วัดที่เขียนงานไว้แล้ว 1 ข้อ = งาน 1 ข้อ */
  function stdFromPa(fy) {
    var d = docsOf(fy), out = [[], [], []];
    (d && d.pa && d.pa.ind || []).forEach(function (x) { if (x.task || x.out || x.kpi) out[indSide(x.code) - 1].push({ t: x.task, out: x.out, kpi: x.kpi, ind: [x.code] }); });
    return out;
  }
  /** งานในข้อตกลงที่ผูกกับตัวชี้วัดนี้ */
  function agreeLinks(fy, code) {
    var d = docsOf(fy), a = d && d.agree; if (!a || a.hidden || a.locked) return [];
    var sd = indSide(code), out = [];
    (stdOf(a)[sd - 1] || []).forEach(function (r, i) { if ((r.ind || []).indexOf(code) > -1) out.push({ no: sd + '.' + (i + 1), t: r.t, out: r.out, kpi: r.kpi }); });
    return out;
  }
  function cut(s, n) { s = String(s || ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; }
  function agLinkHtml(fy, code, full) {
    var L = agreeLinks(fy, code); if (!L.length) return '';
    return '<div class="ag-link"><span class="ag-link-h">' + ic('pen', 13) + ' ตามข้อตกลง PA1</span>' + L.map(function (r) {
      return '<div><b>' + r.no + '</b> ' + esc(full ? r.t : cut(r.t, 150)) + (full && r.kpi ? '<div class="small muted">ตัวชี้วัด: ' + esc(r.kpi) + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  }

  /* ---------- ตารางในเอกสารข้อตกลง (หน้าเว็บ + พิมพ์) ---------- */
  function agStdDoc(a, legacy) {
    var head = '<h4 style="margin-top:18px">2. งานที่จะปฏิบัติตามมาตรฐานตำแหน่งครู</h4><p class="small muted">(ให้ระบุรายละเอียดของงานที่จะปฏิบัติในแต่ละด้านว่าจะดำเนินการอย่างไร โดยอาจระบุระยะเวลาที่ใช้ในการดำเนินการด้วยก็ได้)</p>';
    if (!hasStd(a)) return head + '<div class="tbl-wrap"><table class="tbl doc-tbl part1"><thead><tr><th style="width:26%">ตัวชี้วัด</th><th>งาน (Tasks)</th><th>ผลลัพธ์ (Outcomes)</th><th>ตัวชี้วัด (Indicators)</th></tr></thead><tbody>' + legacy + '</tbody></table></div>';
    var body = stdOf(a).map(function (rows, si) {
      var sd = si + 1, side = '<td class="std-side"' + (rows.length > 1 ? ' rowspan="' + rows.length + '"' : '') + '><b>' + sd + '. ' + SIDES[sd] + '</b><span>ลักษณะงานที่เสนอให้ครอบคลุมถึง ' + SIDE_DESC[sd] + '</span></td>';
      if (!rows.length) return '<tr>' + side + '<td class="muted">-</td><td class="muted">-</td><td class="muted">-</td></tr>';
      return rows.map(function (r, i) {
        var no = sd + '.' + (i + 1), links = (r.ind || []).length ? '<span class="std-ind no-print">' + (r.ind || []).map(function (c) { return '<span class="chip ind" title="' + esc(indName(c)) + '">' + c + '</span>'; }).join('') + '</span>' : '';
        return '<tr>' + (i ? '' : side) + '<td><b>' + no + '</b> ' + esc(r.t) + links + '</td><td><b>' + no + '</b> ' + esc(r.out) + '</td><td><b>' + no + '</b> ' + esc(r.kpi) + '</td></tr>';
      }).join('');
    }).join('');
    return head + '<div class="tbl-wrap"><table class="tbl doc-tbl std-tbl"><thead><tr><th>ลักษณะงานที่ปฏิบัติ<br>ตามมาตรฐานตำแหน่ง</th><th>งาน (Tasks)<br><span>ที่จะดำเนินการพัฒนาตามข้อตกลง ใน 1 รอบการประเมิน</span></th><th>ผลลัพธ์ (Outcomes)<br><span>ของงานตามข้อตกลงที่คาดหวังให้เกิดขึ้นกับผู้เรียน</span></th><th>ตัวชี้วัด (Indicators)<br><span>ที่จะเกิดขึ้นกับผู้เรียนที่แสดงให้เห็นถึงการเปลี่ยนแปลงไปในทางที่ดีขึ้นหรือมีการพัฒนามากขึ้นหรือผลสัมฤทธิ์สูงขึ้น</span></th></tr></thead><tbody>' + body + '</tbody></table></div>' +
      '<p class="small muted no-print" style="margin-top:6px">' + ic('target', 13) + ' รหัสสีเขียวใต้งานแต่ละข้อ คือตัวชี้วัด PA ที่กรรมการใช้ประเมิน ซึ่งงานข้อนั้นรองรับ</p>';
  }

  /* ---------- หลังบ้าน: แก้ไขงานตามมาตรฐานตำแหน่ง ---------- */
  function agStdCoverage(std) {
    var have = {};
    std.forEach(function (rows) { rows.forEach(function (r) { (r.ind || []).forEach(function (c) { have[c] = 1; }); }); });
    return IND_BASE.map(function (x) { return { code: x.code, ok: !!have[x.code] }; });
  }
  function agStdEditor(a) {
    var std = stdOf(a), cov = agStdCoverage(std), nOk = cov.filter(function (c) { return c.ok; }).length;
    var sides = std.map(function (rows, si) {
      var sd = si + 1, codes = IND_BASE.filter(function (x) { return indSide(x.code) === sd; });
      var list = rows.map(function (r, i) {
        var p = 'std.' + si + '.' + i;
        return '<div class="std-row"><div class="std-no">' + sd + '.' + (i + 1) + '</div><div class="std-f">' +
          '<div class="grid3"><div class="field"><label>งาน (Tasks)</label><textarea class="inp" rows="4" data-ag="' + p + '.t">' + esc(r.t) + '</textarea></div>' +
          '<div class="field"><label>ผลลัพธ์ (Outcomes) ที่เกิดกับผู้เรียน</label><textarea class="inp" rows="4" data-ag="' + p + '.out">' + esc(r.out) + '</textarea></div>' +
          '<div class="field"><label>ตัวชี้วัด (Indicators)</label><textarea class="inp" rows="4" data-ag="' + p + '.kpi">' + esc(r.kpi) + '</textarea></div></div>' +
          '<div class="std-link"><span class="small"><b>ผูกกับตัวชี้วัด PA ที่จะประเมิน</b></span><div class="std-chks">' + codes.map(function (x) {
            return '<label title="' + esc(x.name) + '"><input type="checkbox" data-agind="' + si + '.' + i + '" value="' + x.code + '"' + ((r.ind || []).indexOf(x.code) > -1 ? ' checked' : '') + '><span><b>' + x.code + '</b> ' + esc(cut(x.name, 34)) + '</span></label>';
          }).join('') + '</div></div></div>' +
          '<div class="std-act"><button type="button" class="btn icon sm" data-act="std-mv" data-k="' + si + '" data-i="' + i + '" data-d="-1"' + (i ? '' : ' disabled') + ' aria-label="เลื่อนขึ้น">' + ic('left', 14) + '</button><button type="button" class="btn icon sm danger" data-act="std-del" data-k="' + si + '" data-i="' + i + '" aria-label="ลบงานข้อ ' + sd + '.' + (i + 1) + '">' + ic('trash', 14) + '</button></div></div>';
      }).join('');
      return '<div class="std-sec"><div class="std-sec-h"><span class="no">' + sd + '</span><div><b>ด้านที่ ' + sd + ' ' + SIDES[sd] + '</b><div class="small muted">ลักษณะงานที่เสนอให้ครอบคลุมถึง ' + SIDE_DESC[sd] + '</div></div></div>' +
        (list || '<div class="small muted" style="padding:6px 0">ยังไม่มีงานในด้านนี้</div>') +
        '<button type="button" class="btn sm" data-act="std-add" data-k="' + si + '"' + (rows.length >= 12 ? ' disabled' : '') + '>' + ic('plus', 14) + ' เพิ่มงานข้อ ' + sd + '.' + (rows.length + 1) + '</button></div>';
    }).join('');
    return '<div class="card" style="margin-top:16px;display:flex;flex-direction:column;gap:12px"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><span class="eyebrow">ส่วนที่ 1 ข้อ 2</span><h3>งานที่จะปฏิบัติตามมาตรฐานตำแหน่งครู</h3><p class="small muted">งาน ผลลัพธ์ และตัวชี้วัดตามแบบ PA1 แยก 3 ด้าน · ติ๊กว่างานแต่ละข้อรองรับตัวชี้วัด PA ข้อใด แฟ้ม PA และหน้าประเมินของกรรมการจะแสดงงานตามข้อตกลงของตัวชี้วัดนั้นให้อัตโนมัติ</p></div>' +
      '<div class="row" style="gap:6px"><button type="button" class="btn sm" data-act="std-preset">' + ic('file', 14) + ' ใส่ข้อความตามแบบ PA1 ของฉัน</button><button type="button" class="btn sm" data-act="std-frompa">' + ic('copy', 14) + ' สร้างร่างจากแฟ้ม PA</button></div></div>' +
      '<div class="std-cov"><span class="small"><b>ตัวชี้วัด PA ที่มีงานในข้อตกลงรองรับ ' + nOk + ' / 15</b></span><div class="row" style="gap:4px">' + cov.map(function (c) { return '<span class="chip ' + (c.ok ? 'ind' : 'warn-chip') + '" title="' + esc(indName(c.code)) + (c.ok ? '' : ' · ยังไม่มีงานในข้อตกลงที่ผูกไว้') + '">' + (c.ok ? '' : '! ') + c.code + '</span>'; }).join('') + '</div></div>' +
      sides + '</div>';
  }
  function stdSet(v) { var dr = agDraft(); dr.data.std = v; dr.dirty = true; render(); }
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-act]') : null; if (!el || !S.admin) return;
    var act = el.getAttribute('data-act'); if (act.indexOf('std-') !== 0) return;
    var k = el.getAttribute('data-k'), i = +el.getAttribute('data-i');
    if (act === 'std-pull') { stdPull(k); return; }
    var dr = agDraft(), std = dr.data.std = stdOf(dr.data);
    if (act === 'std-add') { std[+k].push({ t: '', out: '', kpi: '', ind: [] }); dr.dirty = true; render(); }
    else if (act === 'std-del') { std[+k].splice(i, 1); dr.dirty = true; render(); }
    else if (act === 'std-mv') { var r = std[+k], j = i + (+el.getAttribute('data-d')); if (j >= 0 && j < r.length) { var t = r[i]; r[i] = r[j]; r[j] = t; dr.dirty = true; render(); } }
    else if (act === 'std-preset' || act === 'std-frompa') {
      var v = act === 'std-preset' ? stdPreset(S.fy) : stdFromPa(S.fy);
      if (act === 'std-frompa' && !hasStd({ std: v })) { toast('แฟ้ม PA ปีนี้ยังไม่มีข้อความ'); return; }
      if (hasStd(dr.data)) confirmBox('แทนที่งานตามมาตรฐานตำแหน่งที่มีอยู่ทั้งหมดด้วย' + (act === 'std-preset' ? 'ข้อความตามแบบ PA1 ของฉัน' : 'ร่างจากแฟ้ม PA') + '?', 'แทนที่', function () { closeModal(); stdSet(v); });
      else stdSet(v);
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target; if (!t || !t.getAttribute || !t.getAttribute('data-agind') || !S.agDraft) return;
    var p = t.getAttribute('data-agind').split('.'), std = S.agDraft.data.std = stdOf(S.agDraft.data), r = std[+p[0]][+p[1]]; if (!r) return;
    r.ind = (r.ind || []).filter(function (c) { return c !== t.value; }); if (t.checked) r.ind.push(t.value);
    r.ind.sort(); markDocDirty(S.agDraft, 'ag');
  });

  /* ---------- แฟ้ม PA: ดึงข้อความจากข้อตกลงที่ผูกไว้ ---------- */
  function stdPullBox(code) {
    var L = agreeLinks(S.fy, code);
    if (!L.length) return '<div class="note small">' + ic('pen', 14) + ' ยังไม่มีงานในข้อตกลง PA1 ที่ผูกกับตัวชี้วัดนี้ · <a href="#admin-agreement">ไปผูกในข้อตกลง</a></div>';
    return '<div class="ag-link">' + '<div class="row" style="justify-content:space-between"><span class="ag-link-h">' + ic('pen', 13) + ' งานตามข้อตกลง PA1 ที่ผูกไว้ (' + L.length + ')</span><button type="button" class="btn sm" data-act="std-pull" data-k="' + code + '">' + ic('copy', 14) + ' ใช้ข้อความจากข้อตกลง</button></div>' +
      L.map(function (r) { return '<div><b>' + r.no + '</b> ' + esc(cut(r.t, 200)) + '</div>'; }).join('') + '</div>';
  }
  function stdPull(code) {
    var L = agreeLinks(S.fy, code); if (!L.length) return;
    function join(f) { return L.map(function (r) { return (L.length > 1 ? r.no + ' ' : '') + r[f]; }).filter(function (s) { return String(s).trim(); }).join('\n'); }
    var m = { 'pe-task': join('t'), 'pe-out': join('out'), 'pe-kpi': join('kpi') };
    Object.keys(m).forEach(function (id) { var e2 = $(id); if (e2) { e2.value = m[id]; e2.dispatchEvent(new Event('input', { bubbles: true })); } });
    toast('ใส่ข้อความจากข้อตกลงแล้ว ตรวจและปรับให้เป็นผลที่ทำจริงก่อนบันทึก');
  }
  function agPill(code) {
    var d = docsOf(S.fy); if (!d || !d.agree || !hasStd(d.agree)) return '';
    var L = agreeLinks(S.fy, code);
    return L.length ? '<span class="pill" title="งานในข้อตกลง PA1 ที่รองรับตัวชี้วัดนี้">ข้อตกลง ' + L.map(function (r) { return r.no; }).join(', ') + '</span>' : '<span class="pill warn" title="ยังไม่มีงานในข้อตกลง PA1 ที่ผูกกับตัวชี้วัดนี้">ไม่มีในข้อตกลง</span>';
  }


  /* =====================================================================
     ID Plan · แผนพัฒนาตนเองรายบุคคล (บทที่ 2–3 ตามแบบที่ใช้กันในโรงเรียน)
     บทที่ 2 แผนการพัฒนาตนเอง: ข้อมูลส่วนบุคคล · ข้อมูลการปฏิบัติหน้าที่ · ผลงาน · การวิเคราะห์ตนเอง
     บทที่ 3 การดำเนินงานตามแผน: ตารางรายละเอียดการพัฒนา · ประโยชน์ที่คาดว่าจะได้รับ · ลงนาม · บันทึกการพัฒนา
     ===================================================================== */
  var IDP_RES = [['learn', 'ผลที่เกิดจากการจัดการเรียนรู้'], ['acad', 'ผลที่เกิดจากการพัฒนาวิชาการ'], ['student', 'ผลที่เกิดกับผู้เรียน'], ['school', 'ผลที่เกิดกับสถานศึกษา'], ['community', 'ผลที่เกิดกับชุมชน']];
  var IDP_BEN = [['student', 'ด้านนักเรียน'], ['teacher', 'ด้านครูผู้สอน'], ['school', 'ด้านสถานศึกษา'], ['network', 'ด้านชุมชนวิชาชีพ']];
  var IDP_PRESET = {
    'การมุ่งผลสัมฤทธิ์ในการปฏิบัติงาน': ['จัดกิจกรรมการเรียนรู้ที่เน้นผู้เรียนเป็นสำคัญ\nจัดกิจกรรมการเรียนรู้ที่ให้ผู้เรียนได้ปฏิบัติจริง\nใช้สื่อ นวัตกรรม เทคโนโลยี และแหล่งเรียนรู้ที่น่าสนใจ', 'ผู้เรียนสนใจ ตั้งใจ กระตือรือร้นที่จะเรียนรู้ มีผลสัมฤทธิ์ทางการเรียนที่ดีขึ้น และมีทักษะการปฏิบัติตามศักยภาพของแต่ละบุคคล'],
    'การบริการที่ดี': ['ให้บริการทางวิชาการแก่ครูและบุคลากรทางการศึกษาทั้งในและนอกโรงเรียน\nเผยแพร่ผลงานและสื่อการสอนให้ผู้สนใจนำไปใช้', 'เพื่อนครูในโรงเรียนและต่างโรงเรียนนำความรู้และสื่อไปพัฒนาการเรียนการสอน'],
    'การพัฒนาตนเอง': ['เข้ารับการอบรม สัมมนาที่หน่วยงานต้นสังกัดและหน่วยงานอื่นจัดขึ้น\nศึกษาดูงานโรงเรียนและบุคลากรต้นแบบ\nแลกเปลี่ยนเรียนรู้กับบุคลากรในโรงเรียน\nศึกษาเอกสาร ตำรา วารสาร และสืบค้นความรู้ทางอินเทอร์เน็ต', 'ตนเองได้รับการพัฒนาอย่างต่อเนื่อง และนำความรู้มาใช้ให้เกิดประโยชน์ต่อผู้เรียนและโรงเรียน'],
    'การทำงานเป็นทีม': ['ร่วมกิจกรรมที่เน้นการทำงานเป็นทีม\nรับฟังความคิดเห็นของเพื่อนร่วมงาน เป็นทั้งผู้ให้และผู้รับที่ดี\nร่วมมือกับคณะครูในการดำเนินงานของโรงเรียน', 'เกิดความสามัคคีในหมู่คณะ งานต่าง ๆ บรรลุผลสำเร็จ และมีความสุขในการปฏิบัติงาน'],
    'จริยธรรมและจรรยาบรรณในวิชาชีพครู': ['เข้ารับการอบรมพัฒนาด้านคุณธรรม จริยธรรม อย่างน้อยปีละ 1 ครั้ง\nดำรงชีวิตตามหลักปรัชญาของเศรษฐกิจพอเพียง\nรักและศรัทธาในวิชาชีพ มีวินัยในตนเอง', 'ตนเองมีคุณธรรม จริยธรรม มีวินัย รับผิดชอบ และมีความก้าวหน้าในวิชาชีพ'],
    'การบริหารหลักสูตรและการจัดการเรียนรู้': ['อบรม ศึกษาเอกสารเกี่ยวกับหลักสูตร การออกแบบการเรียนรู้ การเขียนแผนการจัดการเรียนรู้ และการวัดผลประเมินผล\nอบรมการผลิตและใช้สื่อเทคโนโลยีดิจิทัลเพื่อการเรียนรู้', 'ตนเองจัดกิจกรรมการเรียนรู้ได้มีคุณภาพ ทั้งการเขียนแผน การวัดผลประเมินผล และการใช้สื่อเทคโนโลยี ส่งผลดีต่อผู้เรียนสูงสุด'],
    'การพัฒนาผู้เรียน': ['จัดกิจกรรมส่งเสริมคุณธรรม จริยธรรม ผ่านการอบรมหน้าเสาธงและกิจกรรมโฮมรูม\nส่งเสริมผู้เรียนตามความถนัดและความสามารถแต่ละบุคคล', 'ผู้เรียนมีคุณธรรม จริยธรรม คุณลักษณะที่พึงประสงค์ และมีทักษะชีวิต'],
    'การบริหารจัดการชั้นเรียน': ['จัดบรรยากาศในชั้นเรียนให้เอื้อต่อการเรียนรู้\nจัดป้ายนิเทศและข้อมูลข่าวสารสำหรับการเรียนรู้\nจัดทำเอกสารงานธุรการชั้นเรียนให้เป็นปัจจุบัน\nดูแลช่วยเหลือผู้เรียนและนำข้อมูลไปใช้พัฒนาผู้เรียน', 'ห้องเรียนมีบรรยากาศที่เอื้อต่อการเรียนรู้ ผู้เรียนมีความสุข และครูมีข้อมูลผู้เรียนที่เป็นปัจจุบัน'],
    'การวิเคราะห์ สังเคราะห์ และการวิจัยเพื่อพัฒนาผู้เรียน': ['อบรมการวิจัยในชั้นเรียนและการพัฒนาสื่อการเรียนรู้\nศึกษาเอกสารและผลงานทางวิชาการตัวอย่าง\nทำวิจัยในชั้นเรียนเพื่อแก้ปัญหาและพัฒนาผู้เรียน', 'ครูทำวิจัยในชั้นเรียนได้อย่างต่อเนื่อง และผู้เรียนได้รับการแก้ปัญหาอย่างถูกวิธี'],
    'ภาวะผู้นำครู': ['เป็นแกนนำหรือร่วมกิจกรรมชุมชนแห่งการเรียนรู้ทางวิชาชีพ (PLC)\nริเริ่มและแบ่งปันนวัตกรรมการจัดการเรียนรู้ให้เพื่อนครู', 'เกิดการแลกเปลี่ยนเรียนรู้และพัฒนาการจัดการเรียนรู้ร่วมกันในโรงเรียน'],
    'การสร้างความสัมพันธ์และความร่วมมือกับชุมชนเพื่อการจัดการเรียนรู้': ['ประชุมผู้ปกครองและกรรมการสถานศึกษาเพื่อชี้แจงแนวทางการจัดการเรียนรู้\nขอความร่วมมือจากชุมชนในการจัดกิจกรรม\nร่วมกิจกรรมและประเพณีของชุมชน', 'ชุมชนให้ความร่วมมือและมีความพึงพอใจต่อกิจกรรมของผู้เรียนและสถานศึกษา']
  };
  function compGroup(c) { return COMPS[0][1].indexOf(c) > -1 ? 0 : (COMPS[1][1].indexOf(c) > -1 ? 1 : 2); }
  function linesOf(s) { return String(s || '').split(/\n+/).map(function (x) { return x.replace(/^\s*(?:[-•*]|\d+[.)])\s*/, '').trim(); }).filter(String); }
  function lineList(s, ordered, empty) {
    var L = linesOf(s); if (!L.length) return '<p class="muted">' + (empty || '-') + '</p>';
    var tag = ordered ? 'ol' : 'ul';
    return '<' + tag + ' class="idp-list">' + L.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</' + tag + '>';
  }
  function idpNorm(d) {
    d = d || {}; ['teach', 'acts', 'duties', 'goals'].forEach(function (k) { if (!d[k]) d[k] = []; });
    d.results = d.results || {}; d.benefits = d.benefits || {}; d.scores = d.scores || [[], []];
    d.goals.forEach(function (g) { g.ind = g.ind || []; g.of = g.of || 1; g.done = g.done || 0; });
    return d;
  }
  function idpTeachHrs(d) { return (d.teach || []).reduce(function (t, x) { return t + (+x.hrs || 0) * Math.max(1, +x.rooms || 1); }, 0); }
  function idpActHrs(d) { return (d.acts || []).reduce(function (t, x) { return t + (+x.hrs || 0); }, 0); }
  function idpTrains(fy) { return C().awards.filter(function (a) { return shown(a) && (a.type === 'training' || a.hours) && inFy(a.date, fy); }).sort(function (a, b) { return a.date < b.date ? -1 : 1; }); }

  /* ---------- เอกสาร (หน้าเว็บ + พิมพ์) ---------- */
  function idpDoc(d, dd) {
    d = idpNorm(d);
    var s = st(), ag = dd.agree && dd.agree.teach ? dd.agree : null, rank = ag && ag.rank ? ' วิทยฐานะ' + ag.rank : '';
    var kv = [['ชื่อ – สกุล', esc(s.name)], ['ตำแหน่ง', esc(s.position) + esc(rank)], ['กลุ่มสาระการเรียนรู้', blank(s.subject)], ['สถานที่ทำงาน', esc(s.school)], ['สังกัด', esc(s.area)]]
      .concat((s.profileFields || []).filter(function (f) { return f[0] && !/ชื่อ|ตำแหน่ง|โรงเรียน|สังกัด|กลุ่มสาระ/.test(f[0]); }).map(function (f) { return [esc(f[0]), blank(f[1])]; }));
    var edu = D.education.map(function (e) { return '<li>' + esc([e.level, e.degree].filter(Boolean).join(' ')) + (e.inst ? ' · ' + esc(e.inst) : '') + (e.year ? ' (' + esc(e.year) + ')' : '') + '</li>'; }).join('');
    var car = D.career.map(function (c) { return '<li><b>' + esc(c.period) + '</b> ' + esc(c.role) + (c.place ? '<br><span class="small">' + esc(c.place) + '</span>' : '') + '</li>'; }).join('');
    var th = idpTeachHrs(d), ah = idpActHrs(d);
    var teach = '<table class="tbl doc-tbl idp-tbl"><thead><tr><th style="width:42px">ที่</th><th>รหัสวิชา</th><th>ชื่อวิชา</th><th>ชั้น</th><th class="r">จำนวนห้อง</th><th class="r">ชม./สัปดาห์</th></tr></thead><tbody>' +
      (d.teach.length ? d.teach.map(function (x, i) { return '<tr><td class="num">' + (i + 1) + '</td><td>' + esc(x.code) + '</td><td>' + esc(x.name) + '</td><td>' + esc(x.cls) + '</td><td class="r num">' + (x.rooms || '') + '</td><td class="r num">' + x.hrs + '</td></tr>'; }).join('') : '<tr><td colspan="6" class="muted">-</td></tr>') +
      '<tr class="sum"><td colspan="5">รวม</td><td class="r num">' + th + '</td></tr></tbody></table>';
    var acts = d.acts.length ? '<p><b>กิจกรรมพัฒนาผู้เรียนที่ปฏิบัติ</b></p><table class="tbl doc-tbl idp-tbl"><thead><tr><th style="width:42px">ที่</th><th>กิจกรรมพัฒนาผู้เรียน และชุมนุม</th><th>ชั้น / ห้อง</th><th class="r">ชม./สัปดาห์</th></tr></thead><tbody>' +
      d.acts.map(function (x, i) { return '<tr><td class="num">' + (i + 1) + '</td><td>' + esc(x.name) + '</td><td>' + esc(x.cls) + '</td><td class="r num">' + x.hrs + '</td></tr>'; }).join('') + '<tr class="sum"><td colspan="3">รวม</td><td class="r num">' + ah + '</td></tr></tbody></table>' : '';
    var duties = d.duties.length ? '<ol class="idp-duties">' + d.duties.map(function (x) { return '<li><b>' + esc(x.t) + '</b>' + (linesOf(x.d).length ? lineList(x.d) : '') + '</li>'; }).join('') + '</ol>' : '<p class="muted">-</p>';
    var res = IDP_RES.map(function (r) { return '<h5>' + r[1] + '</h5><p class="idp-p">' + txt(d.results[r[0]], '-') + '</p>'; }).join('');
    var anyScore = d.scores.some(function (g) { return g.some(function (v) { return v > 0; }); });
    var scoreTbl = anyScore ? '<p style="margin-top:10px"><b>ผลการประเมินตนเองตามสมรรถนะ</b> <span class="small muted">(ระดับ 1–5 · 5 = ปฏิบัติได้ดีเยี่ยม)</span></p><table class="tbl doc-tbl idp-tbl"><thead><tr><th>สมรรถนะ</th><th class="r" style="width:90px">ระดับ</th></tr></thead><tbody>' +
      COMPS.map(function (gr, gi) { return '<tr class="side-row"><td colspan="2">' + gr[0] + '</td></tr>' + gr[1].map(function (n, i) { return '<tr><td>' + esc(n) + '</td><td class="r num">' + (d.scores[gi][i] || '-') + '</td></tr>'; }).join(''); }).join('') + '</tbody></table>' : '';
    // บทที่ 3 ตาราง
    var no = 0, groups = [[], [], []];
    d.goals.forEach(function (g, i) { groups[compGroup(g.comp)].push({ g: g, i: i }); });
    var plan = groups.map(function (list, gi) {
      if (!list.length) return '';
      return '<tr class="side-row"><td colspan="7">' + (['สมรรถนะหลัก', 'สมรรถนะประจำสายงาน', 'สมรรถนะ/เรื่องอื่น ๆ'][gi]) + '</td></tr>' + list.map(function (o) {
        var g = o.g; no++;
        return '<tr><td class="num">' + no + '.</td><td><b>' + esc(g.comp || '-') + '</b>' + (g.t ? '<div class="small">' + esc(g.t) + '</div>' : '') + (g.ind.length ? '<span class="std-ind no-print">' + g.ind.map(function (c) { return '<span class="chip ind" title="' + esc(indName(c)) + '">' + c + '</span>'; }).join('') + '</span>' : '') + '</td><td>' + lineList(g.how) + '</td>' +
          '<td class="idp-when">' + esc(g.start || g.when || '-') + '</td><td class="idp-when">' + esc(g.end || (g.start ? '' : '-')) + '</td><td>' + esc(g.support || '-') + '</td><td>' + esc(g.target || '-') + '</td></tr>';
      }).join('');
    }).join('');
    var bens = IDP_BEN.map(function (b, i) { return '<h5>' + (i + 1) + '. ' + b[1] + '</h5>' + lineList(d.benefits[b[0]]); }).join('') + (d.use ? '<h5>การนำผลการพัฒนาไปใช้</h5><p class="idp-p">' + esc(d.use) + '</p>' : '');
    function sig(role, name, pos, date, cmt) {
      return '<div>' + (cmt ? '<span class="small muted">' + cmt + '</span><div class="cmt-lines"></div>' : '') + '<div class="sig-line"></div><span class="small muted">' + role + '</span><b>(' + (name ? esc(name) : '..................................................') + ')</b><span class="small">' + esc(pos || '') + '</span><span class="small muted">' + (date ? 'วันที่ ' + fd(date) : 'วันที่ ........................') + '</span></div>';
    }
    var trains = idpTrains(dd.fy);
    var rec = '<table class="tbl doc-tbl idp-tbl"><thead><tr><th style="width:42px">ที่</th><th style="width:110px">วัน/เดือน/ปี</th><th>เรื่อง</th><th>หน่วยงานที่จัด</th><th class="r" style="width:64px">ชม.</th><th style="width:96px">หลักฐาน</th></tr></thead><tbody>' +
      (trains.length ? trains.map(function (a, i) { return '<tr><td class="num">' + (i + 1) + '</td><td class="num">' + fd(a.date) + '</td><td>' + esc(a.title) + '</td><td>' + esc(a.org || '-') + '</td><td class="r num">' + (a.hours || '-') + '</td><td>' + (a.imgUrl || a.fileUrl || a.locked ? ATYPE[a.type] || 'เกียรติบัตร' : '-') + '</td></tr>'; }).join('') : '<tr><td colspan="6" class="muted">ยังไม่มีการอบรมในปีงบนี้ (เพิ่มได้ที่ รางวัล/อบรม)</td></tr>') + '</tbody></table>';
    return '<article class="card doc printable idp-doc"><header class="doc-h">' + seal('doc-seal') + '<div><span class="eyebrow">Individual Development Plan : ID Plan</span><h1>แผนพัฒนาตนเองรายบุคคล</h1><p>' + esc(d.label) + ' · ' + esc(s.name) + ' ตำแหน่ง ' + esc(s.position) + esc(rank) + '<br>' + esc(s.school) + ' ' + esc(s.area) + '</p></div>' + docPill(d.status) + '</header>' +
      '<section><h2 class="idp-ch">บทที่ 2 แผนการพัฒนาตนเอง</h2>' +
        '<h3>1. ข้อมูลส่วนบุคคล</h3><dl class="kvlist">' + kv.map(function (x) { return '<dt>' + x[0] + '</dt><dd>' + x[1] + '</dd>'; }).join('') + '</dl>' +
        (edu ? '<h5>วุฒิการศึกษา</h5><ul class="idp-list">' + edu + '</ul>' : '') + (car ? '<h5>ข้อมูลการรับราชการ</h5><ul class="idp-list idp-car">' + car + '</ul>' : '') +
        '<h3>2. ข้อมูลการปฏิบัติหน้าที่</h3><p><b>งานด้านการจัดการเรียนการสอน</b> ปฏิบัติหน้าที่สอน' + (s.subject ? 'กลุ่มสาระการเรียนรู้' + esc(s.subject) + ' ' : '') + 'รวมทั้งสิ้น <b>' + (th + ah) + '</b> ชั่วโมง/สัปดาห์ รายละเอียดดังนี้</p>' + teach + acts +
        '<h4>งานที่ได้รับมอบหมาย</h4>' + duties +
        '<h4>ผลงานที่เกิดจากการปฏิบัติหน้าที่ในตำแหน่งปัจจุบัน (ย้อนหลังไม่เกิน 2 ปี)</h4>' + res +
        '<h4>ผลงานที่ภาคภูมิใจและผลสำเร็จในรอบปีที่ผ่านมา</h4>' + lineList(d.proud, true) +
        '<h4>การวิเคราะห์ตนเอง</h4><h5>2.1 สมรรถนะที่โดดเด่น (Strengths)</h5>' + lineList(d.strengths, true) + '<h5>2.2 สมรรถนะที่ต้องการพัฒนา (Areas for Improvement)</h5>' + lineList(d.improve, true) + scoreTbl + '</section>' +
      '<section class="idp-pb"><h2 class="idp-ch">บทที่ 3 การดำเนินงานตามแผนการพัฒนาตนเอง</h2><h3>3. รายละเอียดการพัฒนาตนเอง</h3>' +
        '<div class="tbl-wrap"><table class="tbl doc-tbl idp-plan"><thead><tr><th rowspan="2" style="width:40px">ที่</th><th rowspan="2">สมรรถนะที่จะพัฒนา</th><th rowspan="2">วิธีการ / รูปแบบการพัฒนา</th><th colspan="2">ระยะเวลาในการพัฒนา</th><th rowspan="2">การขอรับการสนับสนุนจากหน่วยงาน</th><th rowspan="2">ประโยชน์ที่คาดว่าจะได้รับ</th></tr><tr><th>เริ่มต้น</th><th>สิ้นสุด</th></tr></thead><tbody>' +
        (plan || '<tr><td colspan="7" class="muted">ยังไม่มีรายการ</td></tr>') + '</tbody></table></div>' +
        '<h3>ประโยชน์ที่คาดว่าจะได้รับ</h3>' + bens + '</section>' +
      '<section class="sign-row idp-sign">' + sig('ผู้จัดทำแผน', s.name, s.position + rank + ' ' + (s.school || ''), d.madeAt) +
        (d.deputy ? sig('ผู้เห็นชอบแผน', d.deputy, d.deputyPos, '', 'ความคิดเห็นของรองผู้อำนวยการสถานศึกษา') : '') +
        sig('ผู้อนุมัติแผน', d.director, d.directorPos || 'ผู้อำนวยการสถานศึกษา', '', 'ความคิดเห็นของผู้อำนวยการสถานศึกษา') + '</section>' +
      '<section class="idp-pb"><h3>บันทึกการดำเนินการพัฒนาตามแผนพัฒนาตนเอง <span class="small muted">(ดำเนินการอบรมพัฒนามาแล้ว)</span></h3><div class="tbl-wrap">' + rec + '</div>' +
        '<p class="small muted no-print">ดึงจากรายการ “รางวัล/อบรม” ประเภทการอบรม หรือที่ระบุชั่วโมงในปีงบประมาณ ' + dd.fy + '</p></section></article>';
  }

  /* ---------- หน้าสาธารณะ ---------- */
  function pIdplan() {
    var dd = docsOf(S.fy); if (!dd) return docsWait('idplan', 'ID Plan');
    if (dd.idp.hidden || dd.idp.locked) return hiddenDoc('idplan', dd.idp, 'ID Plan ');
    var d = idpNorm(dd.idp), hrs = fyHours(S.fy), hp = d.hoursTarget ? hrs / d.hoursTarget * 100 : 0, nDone = d.goals.filter(function (g) { return g.done >= g.of; }).length;
    var prog2 = d.goals.length ? '<section class="sec no-print"><div class="card"><h3 style="margin-bottom:8px">ความคืบหน้าตามแผน</h3><div style="display:flex;flex-direction:column;gap:10px">' + d.goals.map(function (g) {
      var p = Math.round(g.done / g.of * 100);
      return '<div class="sc-show"><span class="small"><b>' + esc(g.comp) + '</b>' + (g.t ? ' · ' + esc(g.t) : '') + '</span><span class="row" style="gap:8px;flex-wrap:nowrap"><span style="flex:1;min-width:80px">' + prog(p, p >= 100 ? 'good' : '') + '</span><b class="num small">' + g.done + '/' + g.of + ' ' + esc(g.unit) + '</b></span></div>';
    }).join('') + '</div></div></section>' : '';
    return pub('pa', docStrip('idplan') +
      '<div class="row no-print" style="justify-content:space-between;margin:16px 0 10px"><div><h1 style="font-size:24px">แผนพัฒนาตนเองรายบุคคล (ID Plan)</h1><p class="muted small">' + esc(d.label) + ' · ผูกกับข้อตกลงและแฟ้ม PA ปีงบประมาณ ' + S.fy + '</p></div><div class="row"><button class="btn" data-act="print">' + ic('print', 16) + ' พิมพ์ / บันทึก PDF</button>' + (S.admin ? '<a class="btn primary" href="#admin-idplan">' + ic('edit', 16) + ' แก้ไข</a>' : '') + '</div></div>' +
      '<div class="grid4 no-print" style="margin-bottom:14px"><div class="kpi"><span class="l">ชั่วโมงพัฒนาตนเอง</span><span class="v">' + hrs + '<small class="muted" style="font-size:15px"> / ' + d.hoursTarget + ' ชม.</small></span>' + prog(hp, hp >= 100 ? 'good' : '') + '</div>' +
        '<div class="kpi"><span class="l">สมรรถนะที่จะพัฒนา</span><span class="v">' + d.goals.length + ' รายการ</span><span class="small muted">สำเร็จตามเป้า ' + nDone + '</span></div><div class="kpi"><span class="l">การอบรมในปีงบนี้</span><span class="v">' + idpTrains(S.fy).length + ' รายการ</span></div><div class="kpi"><span class="l">สถานะแผน</span><span style="margin-top:6px">' + docPill(d.status) + '</span></div></div>' +
      idpDoc(d, dd) + prog2);
  }

  /* ---------- หลังบ้าน ---------- */
  function aIdplan() {
    var dd = docsOf(S.fy); if (!dd) return docsWait('admin-idplan', 'ID Plan');
    var dr = idpDraft(), d = dr.data, hrs = fyHours(S.fy), tab = S.idpTab || 'c2';
    idpNorm(d);
    function inp(path, v, ph2, cls, type) { return '<input class="inp ' + (cls || '') + '"' + (type ? ' type="' + type + '"' : '') + ' data-idp="' + path + '" value="' + esc(v == null ? '' : v) + '"' + (ph2 ? ' placeholder="' + esc(ph2) + '"' : '') + '>'; }
    function ta(path, v, rows, ph2) { return '<textarea class="inp" rows="' + (rows || 3) + '" data-idp="' + path + '"' + (ph2 ? ' placeholder="' + esc(ph2) + '"' : '') + '>' + esc(v || '') + '</textarea>'; }
    function del(k, i) { return '<button type="button" class="btn icon sm danger" data-act="idpx-del" data-k="' + k + '" data-i="' + i + '" aria-label="ลบแถว">' + ic('trash', 14) + '</button>'; }
    function add(k, t) { return '<button type="button" class="btn sm" data-act="idpx-add" data-k="' + k + '">' + ic('plus', 14) + ' ' + t + '</button>'; }
    var tabs = '<div class="tabs" role="tablist" style="margin-top:14px">' + [['c2', 'บทที่ 2 ข้อมูลและการวิเคราะห์ตนเอง'], ['c3', 'บทที่ 3 รายละเอียดการพัฒนา'], ['sign', 'ลงนามและสถานะ']].map(function (t) { return '<button role="tab" aria-selected="' + (tab === t[0]) + '" data-act="idpx-tab" data-k="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>';
    var body = '';
    if (tab === 'c2') {
      var s = st();
      body = '<div class="card idp-ed"><h3>1. ข้อมูลส่วนบุคคล</h3><p class="small muted">ดึงจากหน้าปกและประวัติอัตโนมัติ: ' + esc(s.name) + ' · ' + esc(s.position) + ' · ' + esc(s.school) + ' · วุฒิการศึกษา ' + D.education.length + ' รายการ · ประวัติการทำงาน ' + D.career.length + ' รายการ</p><a class="btn sm" href="#admin-profile">' + ic('user', 14) + ' แก้ไขที่หน้าปกและประวัติ</a></div>' +
        '<div class="card idp-ed"><div class="row" style="justify-content:space-between"><h3>2. ข้อมูลการปฏิบัติหน้าที่ · งานสอน</h3><button type="button" class="btn sm" data-act="idpx-teach-ag">' + ic('copy', 14) + ' ดึงรายวิชาจากข้อตกลง PA</button></div>' +
          '<div class="idp-rows">' + d.teach.map(function (x, i) { var p = 'teach.' + i + '.'; return '<div class="idp-row r5">' + inp(p + 'code', x.code, 'รหัสวิชา') + inp(p + 'name', x.name, 'ชื่อวิชา') + inp(p + 'cls', x.cls, 'ชั้น') + inp(p + 'rooms', x.rooms, 'ห้อง', 'num', 'number') + inp(p + 'hrs', x.hrs, 'ชม./สัปดาห์', 'num', 'number') + del('teach', i) + '</div>'; }).join('') + '</div>' + add('teach', 'เพิ่มรายวิชา') +
          '<span class="small muted">รวมชั่วโมงสอน ' + idpTeachHrs(d) + ' ชม./สัปดาห์ (ชม. × จำนวนห้อง)</span>' +
          '<h4>กิจกรรมพัฒนาผู้เรียน และชุมนุม</h4><div class="idp-rows">' + d.acts.map(function (x, i) { var p = 'acts.' + i + '.'; return '<div class="idp-row r3">' + inp(p + 'name', x.name, 'กิจกรรม เช่น ลูกเสือ ชุมนุม แนะแนว') + inp(p + 'cls', x.cls, 'ชั้น/ห้อง') + inp(p + 'hrs', x.hrs, 'ชม.', 'num', 'number') + del('acts', i) + '</div>'; }).join('') + '</div>' + add('acts', 'เพิ่มกิจกรรม') + '</div>' +
        '<div class="card idp-ed"><h3>งานที่ได้รับมอบหมาย</h3><div class="idp-rows">' + d.duties.map(function (x, i) { var p = 'duties.' + i + '.'; return '<div class="idp-duty"><div class="row" style="gap:6px;flex-wrap:nowrap"><b class="num">' + (i + 1) + '.</b>' + inp(p + 't', x.t, 'เช่น ครูประจำชั้น ป.4 · ครูเวรประจำวันพุธ') + del('duties', i) + '</div>' + ta(p + 'd', x.d, 3, 'หน้าที่ บรรทัดละ 1 ข้อ') + '</div>'; }).join('') + '</div>' + add('duties', 'เพิ่มงาน') + '</div>' +
        '<div class="card idp-ed"><h3>ผลงานที่เกิดจากการปฏิบัติหน้าที่ในตำแหน่งปัจจุบัน (ย้อนหลังไม่เกิน 2 ปี)</h3>' + IDP_RES.map(function (r) { return '<div class="field"><label>' + r[1] + '</label>' + ta('results.' + r[0], d.results[r[0]], 3) + '</div>'; }).join('') +
          '<div class="field"><label>ผลงานที่ภาคภูมิใจและผลสำเร็จในรอบปีที่ผ่านมา <span class="small muted">(บรรทัดละ 1 ข้อ)</span></label>' + ta('proud', d.proud, 4) + '<button type="button" class="btn sm" data-act="idpx-proud" style="align-self:flex-start">' + ic('award', 14) + ' เติมจากรางวัลในระบบ</button></div></div>' +
        '<div class="card idp-ed"><h3>การวิเคราะห์ตนเอง</h3><div class="field"><label>2.1 สมรรถนะที่โดดเด่น (Strengths) <span class="small muted">(บรรทัดละ 1 ข้อ)</span></label>' + ta('strengths', d.strengths, 5) + '</div><div class="field"><label>2.2 สมรรถนะที่ต้องการพัฒนา (Areas for Improvement)</label>' + ta('improve', d.improve, 5) + '</div>' +
          '<h4>ประเมินตนเองตามสมรรถนะ (1–5) <span class="small muted">ไม่บังคับ · แสดงในเอกสารเมื่อให้คะแนนแล้ว</span></h4>' + COMPS.map(function (gr, gi) {
            return '<div><b class="small">' + gr[0] + '</b>' + gr[1].map(function (n, i) { return '<div class="sc-row"><span>' + esc(n) + '</span><div class="seg sm" role="group" aria-label="' + esc(n) + '">' + [1, 2, 3, 4, 5].map(function (v) { return '<button type="button" data-act="idp-score" data-k="' + gi + '.' + i + '" data-v="' + v + '" class="' + (d.scores[gi][i] === v ? 'on' : '') + '">' + v + '</button>'; }).join('') + '</div></div>'; }).join('') + '</div>';
          }).join('') + '</div>';
    } else if (tab === 'c3') {
      var compOpts = '<datalist id="idp-comps">' + COMPS[0][1].concat(COMPS[1][1]).map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist>';
      var goals = d.goals.map(function (g, i) {
        var p = 'goals.' + i + '.';
        return '<div class="card idp-goal"><div class="row" style="justify-content:space-between"><span class="eyebrow">' + (i + 1) + '. ' + ['สมรรถนะหลัก', 'สมรรถนะประจำสายงาน', 'อื่น ๆ'][compGroup(g.comp)] + '</span><span class="row" style="gap:4px"><button type="button" class="btn icon sm std-up" data-act="idpx-mv" data-k="goals" data-i="' + i + '" data-d="-1"' + (i ? '' : ' disabled') + ' aria-label="เลื่อนขึ้น">' + ic('left', 14) + '</button>' + del('goals', i) + '</span></div>' +
          '<div class="grid2"><div class="field"><label>สมรรถนะที่จะพัฒนา</label><input class="inp" list="idp-comps" data-idp="' + p + 'comp" value="' + esc(g.comp) + '"></div><div class="field"><label>เรื่อง/หัวข้อที่พัฒนา (ไม่บังคับ)</label>' + inp(p + 't', g.t) + '</div></div>' +
          '<div class="field"><label>วิธีการ / รูปแบบการพัฒนา <span class="small muted">(บรรทัดละ 1 วิธี)</span></label>' + ta(p + 'how', g.how, 4) + '</div>' +
          '<div class="grid3"><div class="field"><label>เริ่มต้น</label>' + inp(p + 'start', g.start || g.when, 'เช่น 16 พ.ค. 2569 / ตลอดปีการศึกษา') + '</div><div class="field"><label>สิ้นสุด</label>' + inp(p + 'end', g.end, 'เช่น 31 มี.ค. 2570') + '</div><div class="field"><label>การขอรับการสนับสนุนจากหน่วยงาน</label>' + inp(p + 'support', g.support, 'เช่น โรงเรียน / สพป.') + '</div></div>' +
          '<div class="field"><label>ประโยชน์ที่คาดว่าจะได้รับ</label>' + ta(p + 'target', g.target, 2) + '</div>' +
          '<div class="grid3"><div class="field"><label>ทำแล้ว</label>' + inp(p + 'done', g.done, '', 'num', 'number') + '</div><div class="field"><label>เป้าหมาย</label>' + inp(p + 'of', g.of, '', 'num', 'number') + '</div><div class="field"><label>หน่วย</label>' + inp(p + 'unit', g.unit) + '</div></div>' +
          '<div class="field"><label>ผูกตัวชี้วัด PA</label><div class="row" style="gap:4px">' + IND_BASE.map(function (x) { var on = g.ind.indexOf(x.code) > -1; return '<button type="button" class="chip' + (on ? ' ind' : '') + '" style="cursor:pointer;border:0;font:inherit;font-size:12px" data-act="idp-ind" data-i="' + i + '" data-k="' + x.code + '" title="' + esc(x.name) + '" aria-pressed="' + on + '">' + x.code + '</button>'; }).join('') + '</div></div></div>';
      }).join('');
      body = compOpts + '<div class="card idp-ed"><div class="row" style="justify-content:space-between;align-items:flex-start"><div><h3>3. รายละเอียดการพัฒนาตนเอง</h3><p class="small muted">1 รายการ = 1 สมรรถนะที่จะพัฒนา · เอกสารจัดกลุ่มเป็นสมรรถนะหลัก / สมรรถนะประจำสายงาน ให้อัตโนมัติตามชื่อสมรรถนะ</p></div><button type="button" class="btn sm" data-act="idpx-preset">' + ic('file', 14) + ' ใส่ตัวอย่างครบ 11 สมรรถนะ</button></div></div>' +
        '<div style="display:flex;flex-direction:column;gap:12px">' + (goals || '<div class="card empty">ยังไม่มีรายการ</div>') + add('goals', 'เพิ่มสมรรถนะที่จะพัฒนา') + '</div>' +
        '<div class="card idp-ed"><h3>ประโยชน์ที่คาดว่าจะได้รับ <span class="small muted">(บรรทัดละ 1 ข้อ)</span></h3>' + IDP_BEN.map(function (b, i) { return '<div class="field"><label>' + (i + 1) + '. ' + b[1] + '</label>' + ta('benefits.' + b[0], d.benefits[b[0]], 3) + '</div>'; }).join('') +
          '<div class="field"><label>การนำผลการพัฒนาไปใช้ (ไม่บังคับ)</label>' + ta('use', d.use, 2) + '</div></div>';
    } else {
      body = '<div class="card idp-ed"><div class="row" style="justify-content:space-between"><h3>ข้อมูลแผนและสถานะ</h3>' + docPill(d.status) + '</div>' +
        '<div class="grid3"><div class="field"><label for="idp-label">ชื่อช่วงเวลาที่แสดง</label><input id="idp-label" class="inp" data-idp="label" value="' + esc(d.label) + '"><span class="hint">เช่น ปีการศึกษา 2569 · ระบบจัดเก็บตามปีงบ ' + S.fy + '</span></div><div class="field"><label for="idp-st">สถานะ</label>' + sel('idp-st', [['draft', 'ร่าง'], ['sent', 'เสนอผู้บริหารแล้ว'], ['approved', 'ผู้บริหารเห็นชอบ']], d.status) + '</div>' +
        '<div class="field"><label for="idp-hrs">เป้าหมายชั่วโมงพัฒนาตนเอง</label><input id="idp-hrs" class="inp num" type="number" min="0" data-idp="hoursTarget" value="' + d.hoursTarget + '"><span class="hint">ตอนนี้นับได้ ' + hrs + ' ชม.</span></div></div>' +
        '<div class="grid3"><div class="field"><label>วันที่จัดทำแผน</label>' + inp('madeAt', d.madeAt, '', '', 'date') + '</div><div class="field"><label>รองผู้อำนวยการ (ผู้เห็นชอบแผน · เว้นว่างได้)</label>' + inp('deputy', d.deputy, 'ชื่อ–สกุล') + '</div><div class="field"><label>ตำแหน่ง</label>' + inp('deputyPos', d.deputyPos, 'รองผู้อำนวยการโรงเรียน…') + '</div></div>' +
        '<div class="grid2"><div class="field"><label>ผู้อำนวยการ (ผู้อนุมัติแผน)</label>' + inp('director', d.director, 'ชื่อ–สกุล') + '</div><div class="field"><label>ตำแหน่ง</label>' + inp('directorPos', d.directorPos) + '</div></div></div>' +
        '<div class="card idp-ed"><h3>บันทึกการดำเนินการพัฒนาตามแผน</h3><p class="small muted">ดึงจากรางวัล/อบรมประเภทการอบรมในปีงบ ' + S.fy + ' อัตโนมัติ ตอนนี้มี ' + idpTrains(S.fy).length + ' รายการ</p><a class="btn sm" href="#admin-awards">' + ic('award', 14) + ' ไปที่รางวัล/อบรม</a></div>';
    }
    return adminShell('admin-idplan', 'ID Plan ปีงบประมาณ ' + S.fy, 'แผนพัฒนาตนเองรายบุคคล · บทที่ 2 แผนการพัฒนาตนเอง และบทที่ 3 การดำเนินงานตามแผน',
      '<button class="btn" data-act="docs-copy" data-k="idp">' + ic('copy', 16) + ' คัดลอกจากปี ' + (S.fy - 1) + '</button><a class="btn" href="#idplan">' + ic('eye', 16) + ' ดูหน้าเอกสาร</a>',
      docStrip('idplan') + tabs + '<div style="display:flex;flex-direction:column;gap:14px;margin-top:14px">' + body + '</div>' + docSaveBar(dr.dirty, 'idp'));
  }
  function idpRowNew(k) {
    return { teach: { code: '', name: '', cls: '', rooms: 1, hrs: 1 }, acts: { name: '', cls: '', hrs: 1 }, duties: { t: '', d: '' },
      goals: { t: '', comp: COMPS[1][1][0], how: '', when: '', start: '', end: '', support: 'โรงเรียน', target: '', done: 0, of: 1, unit: 'ครั้ง', ind: [] } }[k];
  }
  function idpPreset(fy) {
    var g = fyRange(fy);
    return COMPS[0][1].concat(COMPS[1][1]).map(function (c) { var p = IDP_PRESET[c] || ['', '']; return { t: '', comp: c, how: p[0], when: '', start: fd(g[0]), end: fd(g[1]), support: 'โรงเรียน', target: p[1], done: 0, of: 1, unit: 'ครั้ง', ind: [] }; });
  }
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-act]') : null; if (!el || !S.admin) return;
    var act = el.getAttribute('data-act'); if (act.indexOf('idpx-') !== 0) return;
    var k = el.getAttribute('data-k'), i = +el.getAttribute('data-i'), dr = idpDraft(), d = dr.data;
    function done() { dr.dirty = true; render(); }
    if (act === 'idpx-tab') { S.idpTab = k; render(); window.scrollTo(0, 0); return; }
    if (act === 'idpx-add') { (d[k] = d[k] || []).push(idpRowNew(k)); done(); return; }
    if (act === 'idpx-del') { confirmBox('ลบแถวนี้?', 'ลบ', function () { closeModal(); d[k].splice(i, 1); done(); }, true); return; }
    if (act === 'idpx-mv') { var r = d[k], j = i + (+el.getAttribute('data-d')); if (j >= 0 && j < r.length) { var t = r[i]; r[i] = r[j]; r[j] = t; done(); } return; }
    if (act === 'idpx-preset') {
      var go = function () { d.goals = idpPreset(S.fy); done(); toast('ใส่ตัวอย่าง 11 สมรรถนะแล้ว ปรับวิธีการให้ตรงกับตัวเองก่อนบันทึก'); };
      if (d.goals.length) confirmBox('แทนที่รายการพัฒนาทั้งหมด ' + d.goals.length + ' รายการ ด้วยตัวอย่างครบ 11 สมรรถนะ?', 'แทนที่', function () { closeModal(); go(); }); else go();
      return;
    }
    if (act === 'idpx-teach-ag') {
      var ag = docsOf(S.fy).agree, seen = {}, rows = [];
      (ag && ag.teach || []).forEach(function (tm) { tm.rows.forEach(function (r2) {
        var nm = String(r2[0] || '').trim(); if (!nm || seen[nm]) return; seen[nm] = 1;
        var m = nm.match(/(อ\.\d|[ปม]\.\s?\d(?:\/\d+)?)/), cls = m ? m[1].replace(/\s/, '') : '';
        var code = (nm.match(/^([ก-ฮ]\s?\d{5})/) || [])[1] || '';
        rows.push({ code: code, name: nm.replace(code, '').replace(m ? m[1] : '', '').replace(/\s+/g, ' ').trim() || nm, cls: cls, rooms: 1, hrs: +r2[1] || 0 });
      }); });
      if (!rows.length) { toast('ข้อตกลง PA ปีนี้ยังไม่มีรายวิชา'); return; }
      var put = function () { d.teach = rows; done(); toast('ดึงรายวิชาจากข้อตกลงแล้ว ' + rows.length + ' รายการ'); };
      if (d.teach.length) confirmBox('แทนที่ตารางงานสอนด้วยรายวิชาจากข้อตกลง PA (' + rows.length + ' รายการ)?', 'แทนที่', function () { closeModal(); put(); }); else put();
      return;
    }
    if (act === 'idpx-proud') {
      var g2 = fyRange(S.fy), from = (+g2[0].slice(0, 4) - 1) + g2[0].slice(4);
      var aw = C().awards.filter(function (a) { return a.type === 'award' && a.date >= from && a.date <= g2[1]; }).sort(byDate).map(function (a) { return 'ได้รับ' + a.title + (a.level ? ' ระดับ' + a.level : '') + (a.org ? ' จาก' + a.org : '') + ' (' + fd(a.date) + ')'; });
      if (!aw.length) { toast('ยังไม่มีรางวัลในช่วง 2 ปีงบล่าสุด'); return; }
      d.proud = (d.proud ? d.proud.replace(/\s+$/, '') + '\n' : '') + aw.join('\n'); done(); toast('เติมรางวัล ' + aw.length + ' รายการ');
    }
  });


  /* =====================================================================
     เส้นทางหน้าและการวาดหน้า
     ===================================================================== */
  var ADMIN_PAGES = { 'admin': aDash, 'admin-profile': aProfile, 'admin-years': aYears, 'admin-settings': aSettings, 'admin-logs': aLogs,
    'admin-pa': aPA, 'admin-agreement': aAgreement, 'admin-idplan': aIdplan, 'admin-works': aWorks, 'admin-gallery': aGallery, 'admin-videos': aVideos, 'admin-awards': aAwards, 'admin-systems': aSystems, 'admin-themes': aThemes, 'admin-committee': aCommittee, 'admin-salary': aSalary, 'admin-survey': aSurvey, 'admin-stats': aStats, 'admin-verify': aVerify, 'admin-calendar': aCalendar, 'admin-ops': aOps, 'admin-backup': aBackup, 'admin-security': aSecurity,
    // เฟส 8
    'admin-requests': aRequests, 'admin-books': aBooks, 'admin-calc': aCalc, 'admin-checklist': aChecklist, 'admin-sync': aSync, 'admin-ai': aAi };
  ADMIN_PAGES['admin-idplan'] = function () { var h = aIdplan(); return docsOf(S.fy) ? injectEnd(h, paTrendCard()) : h; };
  ADMIN_PAGES['admin-settings'] = function () { var h = aSettings(); return D.admin && !D.admin.mustChange ? injectEnd(h, upCfgCard()) : h; };
  ADMIN_PAGES['admin-ops'] = function () { var h = aOps(); return S.ops ? injectEnd(h, notifCard()) : h; };
  var PUB_PAGES = { 'pa': pPA, 'agreement': pAgreement, 'idplan': pIdplan, 'profile': pProfile, 'works': pWorks, 'gallery': pGallery, 'videos': pVideos, 'awards': pAwards, 'systems': pSystems, 'books': pBooks, 'login': pLogin, 'committee': pCommittee, 'pa-forms': pForms, 'survey': pSurvey, 'salary-print': salaryPrint, 'survey-poster': svPoster, 'survey-report': svReport, 'verify': function () { return pVerify(''); }, 'report': pReport, 'present': pPresent, 'calendar': pCalendar };
  function route() { var h = (location.hash || '').replace('#', ''); return h || 'home'; }
  function render() {
    var r = route(), html;
    if (!configured()) { $('app').innerHTML = pSetup(); return; }
    if (!D.settings) { $('app').innerHTML = S.loadErr ? pLoadError() : ''; return; }
    if (r.indexOf('admin') === 0 && !S.admin) {
      if (S.authPending) { $('app').innerHTML = ''; showLoader('กำลังตรวจสอบสิทธิ์', true); return; }
      S.loginErr = S.loginErr || 'กรุณาเข้าสู่ระบบก่อนเข้าหลังบ้าน'; location.hash = 'login'; return;
    }
    if (r === 'login' && S.admin) { location.hash = 'admin'; return; }
    if (ADMIN_PAGES[r]) html = ADMIN_PAGES[r]();
    else if (r.indexOf('admin-album-') === 0) html = aAlbum(r.slice(12));
    else if (PUB_PAGES[r]) html = PUB_PAGES[r]();
    else if (r.indexOf('album-') === 0) html = pAlbum(r.slice(6));
    else if (r.indexOf('verify-') === 0) html = pVerify(r.slice(7));
    else if (/^books-\d{4}$/.test(r)) { S.bkFy = +r.slice(6); html = pBooks(); }
    else html = pHome();
    $('app').innerHTML = html + (S.skinPreview ? skinBar() : '');
    var s = st();
    applyTheme();
    if (r === 'works') { restoreWorkFilters(); renderWorksGrid(); }
    document.body.classList.toggle('fx-glow', !!s.fxGlow);
    ['zoom', 'pop', 'spot', 'off'].forEach(function (k) { document.body.classList.toggle('phfx-' + k, s.phFx === k); });
    document.title = (r.indexOf('admin') === 0 ? 'หลังบ้าน · ' : (S.com ? 'กรรมการ · ' : '')) + 'แฟ้มผลงานครู · ' + (D.settings.name || '');
    setFavicon(); tick();
    var isNew = r !== S.lastRoute;
    if (isNew) { window.scrollTo(0, 0); S.lastRoute = r; }
    revealInit(isNew);
    trackPage(r);
  }
  /** ออกจากระบบแล้วกลับไปใช้ข้อมูลหน้าสาธารณะ (ไม่ให้รายการส่วนตัวค้างบนจอ) */
  function backToPublic() {
    try { var c = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); setContent(c && c.content); } catch (e) { setContent(null); }
    api('getPublic', {}, { loader: false }, function (err, data) { if (!err) { setPublic(data); render(); } });
  }

  /* ---------- ผูกค่าจากช่องกรอกกับฉบับร่าง ---------- */
  function bindInput(el) {
    var b = el.getAttribute('data-b'); if (!b) return;
    var d = ensureDraft(), p = b.split('.'), v = el.type === 'checkbox' ? el.checked : el.value;
    if (p[0] === 's') { var k = p[1]; d.s[k] = /^(perPublic|perAdmin|hoursGoal|p1Max|p2Max|passPct)$/.test(k) ? +v : v; markDirty('s.' + k); if (k === 'fxGlow') document.body.classList.toggle('fx-glow', !!v); return; }
    if (b.indexOf('docVis.') === 0) { d.s.docVis = clone(d.s.docVis || {}); d.s.docVis[b.slice(7)] = v; markDirty('s.docVis'); return; }
    if (b === 'taglines') { d.s.taglines = String(v).split('\n').map(function (x) { return x.trim(); }).filter(String); d.s.tagline = d.s.taglines[0] || ''; markDirty('s.taglines'); markDirty('s.tagline'); return; }
    if (b === 'skills') { d.s.skills = String(v).split(/[,،]/).map(function (x) { return x.trim(); }).filter(String); markDirty('s.skills'); return; }
    if (p[0] === 'pf') { d.s.profileFields[+p[1]][+p[2]] = v; markDirty('s.profileFields'); return; }
    if (p[0] === 'edu' || p[0] === 'car') { d[p[0]][+p[1]][p[2]] = v; markDirty(p[0]); }
  }
  function listOf(k) { var d = ensureDraft(); return k === 'pf' ? d.s.profileFields : d[k]; }
  function markList(k) { markDirty(k === 'pf' ? 's.profileFields' : k); }

  /* ---------- คลิก ---------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('[data-act]') : null;
    if (!el) return;
    var act = el.getAttribute('data-act');
    if (act === 'ov' && e.target !== el) return;
    if (el.tagName === 'A' && act) e.preventDefault();
    var fy = +el.getAttribute('data-fy'), i = +el.getAttribute('data-i'), k = el.getAttribute('data-k');
    switch (act) {
      case 'ov': case 'close-modal': closeModal(); break;
      case 'confirm-yes': var fn = S.confirmFn; S.confirmFn = null; closeModal(); if (fn) fn(); break;
      case 'retry': S.loadErr = ''; boot(); break;
      case 'page': if (el.disabled) break; S.pages[k] = +el.getAttribute('data-p'); if (k === 'works') renderWorksGrid(); else render(); pagerScroll(k); break;
      case 'a11y': openA11y(); break;
      case 'a11y-set': S.a11y[k] = el.getAttribute('data-v'); applyA11y(); if ($('modal-root').innerHTML) openA11y(); else render(); break;
      case 'toggle-pass': var pi = $('lg-pass'); pi.type = pi.type === 'password' ? 'text' : 'password'; break;
      case 'cover-pause': S.coverPaused = !S.coverPaused; render(); break;
      case 'logout':
        confirmBox('ออกจากระบบหลังบ้าน?' + (dirtyCount() ? ' <b>การแก้ไขที่ยังไม่บันทึกจะหายไป</b>' : ''), 'ออกจากระบบ', function () {
          api('logout', {}, { loader: 'กำลังออกจากระบบ' }, function () { saveToken(''); S.admin = false; D.admin = null; D.docs = {}; S.comList = {}; S.ops = S.bk = S.sec = S.cal = S.calc = S.src = S.trend = S.notifs = S.rqDraft = null; S.rqAt = 0; discardDraft(); backToPublic(); location.hash = 'home'; render(); toast('ออกจากระบบแล้ว'); });
        });
        break;
      case 'draft-save': saveDraft(); break;
      case 'draft-discard': confirmBox('ยกเลิกการแก้ไขทั้งหมดที่ยังไม่บันทึก?', 'ยกเลิกการแก้ไข', function () { discardDraft(); render(); toast('ยกเลิกการแก้ไขแล้ว'); }, true); break;
      case 'row-add':
        var L = listOf(k);
        if (k === 'pf') L.push(['', '']); else if (k === 'edu') L.push({ id: '', level: '', degree: '', inst: '', year: '', logoUrl: '', logoId: '' }); else L.push({ id: '', period: '', role: '', place: '', logoUrl: '', logoId: '' });
        markList(k); render(); setTimeout(function () { var ins = document.querySelectorAll('[data-b^="' + k + '.' + (L.length - 1) + '."]'); if (ins[0]) ins[0].focus(); }, 20);
        break;
      case 'row-del': listOf(k).splice(i, 1); markList(k); render(); break;
      case 'row-mv':
        var L2 = listOf(k), j = i + (+el.getAttribute('data-d'));
        if (j < 0 || j >= L2.length) break;
        var tmp = L2[i]; L2[i] = L2[j]; L2[j] = tmp; markList(k); render(); break;
      case 'edu-logo-del': var de = ensureDraft().edu[i]; de.logoUrl = ''; de.logoId = ''; markDirty('edu'); render(); break;
      case 'car-logo-del': var dc = ensureDraft().car[i]; dc.logoUrl = ''; dc.logoId = ''; markDirty('car'); render(); break;
      case 'img-del':
        confirmBox('ลบ' + ({ cover: 'ภาพปก (กลับไปใช้ลายเริ่มต้น)', avatar: 'รูปครู', logo: 'โลโก้โรงเรียน' })[k] + '?', 'ลบ', function () {
          api('removeImage', { kind: k }, { loader: 'กำลังลบรูป' }, function (err, res) { if (err) { toast(err); return; } D.settings = res.settings; if (S.draft) ['cover', 'coverId', 'coverType', 'coverSize', 'coverStill', 'coverStillId', 'logo', 'logoId', 'avatar', 'avatarId'].forEach(function (x) { S.draft.s[x] = res.settings[x]; }); cachePublic(); render(); toast('ลบแล้ว'); });
        }, true);
        break;
      case 'phfx-set': ensureDraft().s.phFx = el.getAttribute('data-v'); markDirty('s.phFx'); render(); break;
      /* ---------- เฟส 3 ---------- */
      case 'pa-tab': S.paTab = k; render(); break;
      case 'toggle-side': S.openSide[k] = !S.openSide[k]; render(); break;
      case 'docs-retry': S.docsErr = ''; render(); break;
      case 'open-indphoto': var ipd = docsOf(S.fy), ipx = ipd && findBy(ipd.pa.ind, 'code', k); if (ipx) { S.lb = { list: ipx.photos.map(function (p, j) { return { id: k + j, url: p.url, caption: p.cap }; }), i: i }; renderLightbox(); } break;
      case 'pa-edit': paIndForm(k); break;
      case 'pa-jump': var pj = document.getElementById('pa-' + k.replace('.', '-')); if (pj) pj.scrollIntoView({ behavior: motionOff() ? 'auto' : 'smooth', block: 'start' }); break;
      case 'pa-save': savePAPart({ ind: [{ code: k, task: $('pe-task').value, out: $('pe-out').value, kpi: $('pe-kpi').value }] }, 'บันทึกตัวชี้วัด ' + k + ' แล้ว', el); break;
      case 'ch-edit': chForm(); break;
      case 'ch-save': savePAPart({ challenge: { title: $('ch-title').value, problem: $('ch-problem').value, steps: $('ch-steps').value.split('\n').map(function (x) { return x.trim(); }).filter(String), quant: $('ch-quant').value, qual: $('ch-qual').value, result: $('ch-result').value } }, 'บันทึกประเด็นท้าทายแล้ว', el); break;
      case 'pa-status': savePAPart({ status: k }, k === 'ready' ? 'ตั้งแฟ้มเป็นพร้อมให้กรรมการประเมินแล้ว' : 'กลับเป็นร่างแล้ว'); break;
      case 'ind-photo-del': var ipl = findBy(docsOf(S.fy).pa.ind, 'code', k).photos.slice(); confirmBox('ลบภาพที่ ' + (i + 1) + ' ของตัวชี้วัด ' + k + '?', 'ลบภาพ', function () { ipl.splice(i, 1); saveIndPhotos(k, ipl, 'ลบภาพแล้ว'); }, true); break;
      case 'ind-photo-mv': var ipm = findBy(docsOf(S.fy).pa.ind, 'code', k).photos.slice(), ij = i + (+el.getAttribute('data-d')); if (ij < 0 || ij >= ipm.length) break; var ipt = ipm[i]; ipm[i] = ipm[ij]; ipm[ij] = ipt; saveIndPhotos(k, ipm); break;
      case 'docs-copy': copyPrev(k); break;
      case 'ag-add': var aga = agDraft(); getPath(aga.data, k).push(['', 1]); aga.dirty = true; render(); break;
      case 'ag-del': var agd = agDraft(); getPath(agd.data, k).splice(i, 1); agd.dirty = true; render(); break;
      case 'ag-save': saveAgree(); break;
      case 'ag-discard': S.agDraft = null; render(); toast('ยกเลิกการแก้ไขแล้ว'); break;
      case 'ag-status': saveAgree(k); break;
      case 'idp-save': saveIdp(); break;
      case 'idp-discard': S.idpDraft = null; render(); toast('ยกเลิกการแก้ไขแล้ว'); break;
      case 'idp-score': var isc = k.split('.'), idd = idpDraft(); idd.data.scores[+isc[0]][+isc[1]] = +el.getAttribute('data-v'); idd.dirty = true; render(); break;
      case 'idp-add': var ida = idpDraft(); ida.data.goals.push({ t: '', comp: COMPS[1][1][0], how: '', when: '', target: '', done: 0, of: 1, unit: 'ครั้ง', ind: [] }); ida.dirty = true; render(); setTimeout(function () { var ins = document.querySelectorAll('[data-idp$=".t"]'); if (ins.length) ins[ins.length - 1].focus(); }, 30); break;
      case 'idp-del': var idl = idpDraft(); confirmBox('ลบเป้าหมายที่ ' + (i + 1) + '?', 'ลบ', function () { idl.data.goals.splice(i, 1); idl.dirty = true; render(); }); break;
      case 'idp-ind': var idg = idpDraft(), gi2 = idg.data.goals[i], ix = gi2.ind.indexOf(k); if (ix > -1) gi2.ind.splice(ix, 1); else gi2.ind.push(k); gi2.ind.sort(); idg.dirty = true; render(); break;
      case 'loader-test': showLoader('ทดลองวงแหวนโหลด'); setTimeout(function () { hideLoader(); }, 2200); break;
      /* ---------- เฟส 2 ---------- */
      case 'rot-go': var rh = el.closest('[data-rot-host]'), rr = rh && rh.querySelector('.rot'); if (rr) rotGo(rr, +el.getAttribute('data-i')); break;
      case 'rot-step': var rh2 = el.closest('[data-rot-host]'), rr2 = rh2 && rh2.querySelector('.rot'); if (rr2) rotGo(rr2, (+rr2.getAttribute('data-i') || 0) + (+el.getAttribute('data-d'))); break;
      case 'draft-set': var dv = el.getAttribute('data-v'); ensureDraft().s[k] = /^\d+$/.test(dv) ? +dv : dv; markDirty('s.' + k); render(); if (k === 'loaderStyle') { showLoader('ตัวอย่างวงแหวนแบบใหม่'); setTimeout(function () { hideLoader(); }, 1600); } break;
      case 'open-work': openWork(el.getAttribute('data-id')); break;
      case 'open-video': openVideo(el.getAttribute('data-id')); break;
      case 'open-award': openAward(el.getAttribute('data-id')); break;
      case 'sys-preview': sysPreview(el.getAttribute('data-id')); break;
      case 'quick-cat': if ($('f-cat')) { $('f-cat').value = k; S.pages.works = 1; renderWorksGrid(); } break;
      case 'open-book': openBook(el.getAttribute('data-id')); break;
      case 'bk-fy': S.bkFy = +k || 0; if (route().indexOf('books-') === 0) location.hash = 'books'; else render(); break;
      case 'bk-type': S.bkType = k; render(); break;
      case 'aw-filter': S.awFilter = k; S.pages.awards = 1; render(); break;
      case 'sys-filter': S.sysFilter = k; S.pages.systems = 1; render(); break;
      case 'open-photo': var pl = photosOf(el.getAttribute('data-a')); if (pl.length) { S.lb = { list: pl, i: Math.min(+el.getAttribute('data-i') || 0, pl.length - 1) }; renderLightbox(); } break;
      case 'lb-prev': e.stopPropagation(); S.lb.i = (S.lb.i - 1 + S.lb.list.length) % S.lb.list.length; renderLightbox(); break;
      case 'lb-next': e.stopPropagation(); S.lb.i = (S.lb.i + 1) % S.lb.list.length; renderLightbox(); break;
      case 'lb-close': S.lb = null; renderLightbox(); break;
      case 'c-new': if (k === 'books') { bookForm(null, el.getAttribute('data-t')); break; } ({ works: workForm, videos: videoForm, awards: awardForm, systems: sysForm, albums: albumForm })[k](); break;
      case 'c-edit': var ce = findBy(D.content[k], 'id', el.getAttribute('data-id')); if (ce) ({ works: workForm, videos: videoForm, awards: awardForm, systems: sysForm, albums: albumForm, books: bookForm })[k](clone(ce)); break;
      case 'c-del': delContent(k, el.getAttribute('data-id'), { works: 'ผลงาน', videos: 'วิดีโอ', awards: 'รายการ', systems: 'ระบบ', albums: 'อัลบั้ม', books: 'เล่ม' }[k]); break;
      case 'c-save': if (S.form) ({ works: saveWork, videos: saveVideo, awards: saveAward, systems: saveSystem, albums: saveAlbum, books: saveBook })[S.form.kind](el); break;
      case 'ff-clear': var fk = k.split('.'); if (S.form && S.form.clear.indexOf(fk[1]) < 0) S.form.clear.push(fk[1]); refreshFileBox(); break;
      case 'lk-add': S.form.links.push({ type: 'web', url: '', vis: 'public' }); renderLinkRows(); break;
      case 'lk-del': S.form.links.splice(i, 1); renderLinkRows(); break;
      case 'sys-mv': moveSystem(i, +el.getAttribute('data-d')); break;
      case 'pm-mv': var pl2 = S.pm.list.slice(), j2 = i + (+el.getAttribute('data-d')); if (j2 < 0 || j2 >= pl2.length) break; var t2 = pl2[i]; pl2[i] = pl2[j2]; pl2[j2] = t2; S.pm.order = pl2; render(); break;
      case 'pm-cover': setAlbumCover(el.getAttribute('data-id')); break;
      case 'pm-all': var allOn = S.pm.list.every(function (x) { return S.pm.sel[x]; }); S.pm.list.forEach(function (x) { S.pm.sel[x] = !allOn; }); render(); break;
      case 'pm-save': savePm(); break;
      case 'pm-del':
        var dels = S.pm.list.filter(function (x) { return S.pm.sel[x]; });
        confirmBox('ลบภาพที่เลือก ' + dels.length + ' ภาพ? ไฟล์จะถูกย้ายไปถังขยะของ Drive', 'ลบภาพ', function () {
          api('deletePhotos', { ids: dels }, { loader: 'กำลังลบภาพ' }, function (err, res) { if (err) { toast(err); return; } D.content.photos = res.photos; D.content.albums = res.albums; S.pm.sel = {}; S.pm.order = null; render(); toast('ลบแล้ว ' + dels.length + ' ภาพ'); });
        }, true);
        break;
      case 'cs-mv': var sl = clone(D.settings.coverSlides || []), cj = i + (+el.getAttribute('data-d')); if (cj < 0 || cj >= sl.length) break; var ct = sl[i]; sl[i] = sl[cj]; sl[cj] = ct; saveSlides(sl, 'เรียงสไลด์ใหม่แล้ว'); break;
      case 'cs-del': var sl2 = clone(D.settings.coverSlides || []); confirmBox('ลบสไลด์ภาพปกนี้?', 'ลบ', function () { sl2.splice(i, 1); saveSlides(sl2, 'ลบสไลด์แล้ว'); }, true); break;
      case 'skin-preview': S.skinPreview = k; applyTheme(); if (route() === 'home') render(); else location.hash = 'home'; toast('ดูตัวอย่าง ' + SKINS[k].name + ' ลองเปิดหน้าอื่นได้ กดใช้หรือยกเลิกที่แถบด้านล่าง'); break;
      case 'skin-use': S.skinPreview = ''; quickSet({ skin: k }, 'ใช้ชุดธีม ' + SKINS[k].name + ' แล้ว ผู้ชมทุกคนจะเห็นหน้าตานี้', function () { if (route() !== 'admin-themes') location.hash = 'admin-themes'; }); break;
      case 'skin-cancel': S.skinPreview = ''; applyTheme(); if (S.admin) location.hash = 'admin-themes'; else render(); toast('ยกเลิกการดูตัวอย่าง'); break;
      case 'skin-colors': quickSet({ skinColors: el.getAttribute('data-v') }, 'บันทึกแล้ว'); break;
      case 'font-set': var fv = {}; fv['font' + k] = el.getAttribute('data-v'); quickSet(fv, 'ใช้ฟอนต์ ' + el.getAttribute('data-v') + ' กับ' + (k === 'H' ? 'หัวข้อ' : 'เนื้อหา')); break;
      case 'font-reset': quickSet({ fontH: '', fontB: '' }, 'กลับไปใช้ฟอนต์ของชุดธีม'); break;
      case 'my-skin': S.mySkin = el.getAttribute('data-v'); try { localStorage.setItem('pa-skin', S.mySkin); } catch (e8) { } applyTheme(); if ($('modal-root').innerHTML) openA11y(); render(); break;

      case 'pw-save': changePw(); break;
      case 'logs-refresh':
        api('getLogs', { limit: 300 }, { loader: 'กำลังโหลดบันทึก' }, function (err, res) { if (err) { toast(err); return; } D.logs = res.list; S.pages['a-logs'] = 1; render(); });
        break;
      case 'set-theme': case 'use-custom': case 'set-defround':
        var y = clone(yearOf(fy));
        if (act === 'set-theme') y.theme = el.getAttribute('data-t');
        if (act === 'use-custom') { y.theme = 'custom'; var t0 = themeOf(yearOf(fy)); y.customA = y.customA || t0.a; y.customCv = y.customCv || t0.cv; }
        if (act === 'set-defround') y.defaultRound = +el.getAttribute('data-r');
        saveYear(y, act === 'set-defround' ? 'บันทึกรอบเริ่มต้นแล้ว' : 'เปลี่ยนธีมสีปีงบ ' + fy + ' แล้ว');
        break;
      case 'set-default':
        api('saveSettings', { values: { defaultFy: fy } }, { loader: 'กำลังบันทึก' }, function (err, res) { if (err) { toast(err); return; } D.settings = res.settings; if (S.draft) S.draft.s.defaultFy = fy; cachePublic(); render(); toast('หน้าหลักจะแสดงปีงบ ' + fy); });
        break;
      case 'view-year': S.fy = fy; location.hash = 'home'; break;
      case 'year-add': saveYear({ fy: fy, theme: 'teal', customA: '', customCv: '', defaultRound: 1, note: '' }, 'เพิ่มปีงบประมาณ ' + fy + ' แล้ว'); break;
      case 'year-del':
        confirmBox('ลบปีงบประมาณ ' + fy + '? (ข้อมูลเฟสถัดไปที่ผูกกับปีนี้จะไม่ถูกลบ แต่จะไม่แสดง)', 'ลบปี', function () {
          api('deleteYear', { fy: fy }, { loader: 'กำลังลบ' }, function (err, res) { if (err) { toast(err); return; } D.years = res.years; if (S.fy === fy) S.fy = +D.settings.defaultFy; cachePublic(); render(); toast('ลบปีงบ ' + fy + ' แล้ว'); });
        }, true);
        break;
    }
  });
  function saveYear(y, msg) {
    api('saveYear', y, {}, function (err, res) { if (err) { toast(err); return; } D.years = res.years; cachePublic(); render(); toast(msg); });
  }
  function changePw() {
    var o = $('pw-old').value, n = $('pw-new').value, n2 = $('pw-new2').value, m = $('pw-msg');
    if (!o || !n) { m.innerHTML = '<div class="err">กรอกรหัสผ่านให้ครบ</div>'; return; }
    if (n !== n2) { m.innerHTML = '<div class="err">รหัสผ่านใหม่ทั้งสองช่องไม่ตรงกัน</div>'; return; }
    if (n.length < 8) { m.innerHTML = '<div class="err">รหัสผ่านใหม่ต้องยาวอย่างน้อย 8 ตัวอักษร</div>'; return; }
    api('changePassword', { oldPass: o, newPass: n }, {}, function (err) {
      if (err) { m.innerHTML = '<div class="err">' + esc(err) + '</div>'; return; }
      if (D.admin) D.admin.mustChange = false;
      render(); toast('เปลี่ยนรหัสผ่านแล้ว');
    });
  }

  /* ---------- พิมพ์ / เลือก ---------- */
  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.getAttribute && t.getAttribute('data-b') && t.type !== 'checkbox' && t.tagName !== 'SELECT') bindInput(t);
    if (t.getAttribute && t.getAttribute('data-ag') && S.agDraft) {
      var agp = t.getAttribute('data-ag'), agn = t.type === 'number';
      setPath(S.agDraft.data, agp, agn ? (+t.value || 0) : t.value); markDocDirty(S.agDraft, 'ag');
      if (agn) { var agb = agp.replace(/\.\d+\.1$/, ''), se = document.querySelector('[data-sum="' + agb + '"]'); if (se) se.textContent = sumRows(getPath(S.agDraft.data, agb)); [0, 1].forEach(function (ti) { var te = document.querySelector('[data-total="' + ti + '"]'); if (te) te.textContent = loadTotal(S.agDraft.data, ti) + ' ชม./สัปดาห์'; }); }
    }
    if (t.getAttribute && t.getAttribute('data-idp') && S.idpDraft) { setPath(S.idpDraft.data, t.getAttribute('data-idp'), t.type === 'number' ? (+t.value || 0) : t.value); markDocDirty(S.idpDraft, 'idp'); }
    if (t.id === 'f-q') { S.pages.works = 1; renderWorksGrid(); }
    if (t.getAttribute && t.getAttribute('data-aq')) { var aqk = t.getAttribute('data-aq'); S.aq = S.aq || {}; S.aq[aqk] = t.value; S.pages['a-' + aqk] = 1; var pos0 = t.selectionStart; render(); var aqi = document.querySelector('[data-aq="' + aqk + '"]'); if (aqi) { aqi.focus(); try { aqi.setSelectionRange(pos0, pos0); } catch (e3) { } } }
    if (t.getAttribute && t.getAttribute('data-pm-cap') && S.pm) { S.pm.caps[t.getAttribute('data-pm-cap')] = t.value; var sb = document.querySelector('[data-act="pm-save"]'); if (sb) sb.disabled = false; }
    if (t.getAttribute && t.getAttribute('data-lk') && S.form && S.form.links) {
      var lp = t.getAttribute('data-lk').split(':'), lrow = S.form.links[+lp[0]];
      lrow[lp[1]] = t.value.trim();
      if (lp[1] === 'url' && lrow.url) {
        var g = guessType(lrow.url);
        if (g !== 'web' && g !== lrow.type) { lrow.type = g; if (g === 'gas') lrow.vis = 'committee'; var sel = t.parentNode.querySelector('[data-lk="' + lp[0] + ':type"]'); if (sel) sel.value = g; var vs = t.parentNode.querySelector('[data-lk="' + lp[0] + ':vis"]'); if (vs) vs.value = lrow.vis; }
      }
    }
    if (t.id === 'log-q') { S.logQ = t.value; S.pages['a-logs'] = 1; var pos = t.selectionStart; render(); var q = $('log-q'); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (e2) { } } }
    if (t.getAttribute && t.getAttribute('data-cust')) {
      var p = t.getAttribute('data-cust').split(':'), y = yearOf(+p[0]); if (!y) return;
      var a = p[1] === 'a' ? t.value : (y.customA || themeOf(y).a), cv = p[1] === 'cv' ? t.value : (y.customCv || themeOf(y).cv);
      var pv = $('cust-prev-' + p[0]); if (pv) { pv.style.setProperty('--sw', a); pv.style.setProperty('--sw2', cv); }
      var cr = contrast(a, '#ffffff'), bd = $('cust-badge-' + p[0]); if (bd) { bd.className = 'cbadge ' + (cr >= 4.5 ? 'ok' : 'no'); bd.textContent = (cr >= 4.5 ? 'อ่านง่าย' : 'สีหลักอ่อนเกินไป') + ' ' + fix(cr, 1) + ':1'; }
    }
  });
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.getAttribute && t.getAttribute('data-b') && (t.type === 'checkbox' || t.tagName === 'SELECT')) bindInput(t);
    if (t.getAttribute && t.getAttribute('data-fy-sel')) {
      S.fy = +t.value; render();
      toast('กำลังดูปีงบประมาณ ' + S.fy);
    }
    if (t.tagName === 'SELECT' && t.getAttribute('data-ag') && S.agDraft) { setPath(S.agDraft.data, t.getAttribute('data-ag'), t.value); markDocDirty(S.agDraft, 'ag'); }
    if (t.tagName === 'SELECT' && t.getAttribute('data-idp') && S.idpDraft) { setPath(S.idpDraft.data, t.getAttribute('data-idp'), t.value); markDocDirty(S.idpDraft, 'idp'); }
    if (t.id === 'idp-st') saveIdp(t.value);
    if (t.getAttribute && t.getAttribute('data-indup')) { uploadIndPhotos(t.getAttribute('data-indup'), t.files); t.value = ''; }
    if (t.getAttribute && t.getAttribute('data-capk')) { var cpk = t.getAttribute('data-capk'), cps = findBy(docsOf(S.fy).pa.ind, 'code', cpk).photos.slice(); cps[+t.getAttribute('data-capi')] = { id: cps[+t.getAttribute('data-capi')].id, url: '', cap: t.value }; saveIndPhotos(cpk, cps, 'บันทึกคำบรรยายภาพแล้ว'); }
    if (t.getAttribute && t.getAttribute('data-idp') && /\.(done|of)$/.test(t.getAttribute('data-idp'))) render();
    if (t.id === 'f-cat' || t.id === 'f-year' || t.id === 'f-ind') { S.pages.works = 1; renderWorksGrid(); }
    if (t.getAttribute && t.getAttribute('data-pp')) { var ppk = t.getAttribute('data-pp'); S.perKey[ppk] = +t.value; S.pages[ppk] = 1; if (ppk === 'works') renderWorksGrid(); else render(); pagerScroll(ppk); toast('แสดงหน้าละ ' + t.value + ' รายการ'); }
    if (t.getAttribute && t.getAttribute('data-lk') && S.form && S.form.links && t.tagName === 'SELECT') { var lq = t.getAttribute('data-lk').split(':'); S.form.links[+lq[0]][lq[1]] = t.value; }
    if (t.getAttribute && t.getAttribute('data-ff') && S.form) {
      var ffk = t.getAttribute('data-ff'), ff = t.files && t.files[0];
      if (ff) { var fr = fileRule(ffk); if (fr.mimes.indexOf(ff.type) < 0) toast('ไฟล์ชนิดนี้ใช้ไม่ได้ · ' + fr.label); else if (ff.size > fr.max * 1048576 && !(fr.img && /^image\//.test(ff.type))) toast('ไฟล์ใหญ่เกิน ' + fr.max + ' MB'); else { S.form.files[ffk.split('.')[1]] = ff; S.form.clear = S.form.clear.filter(function (x) { return x !== ffk.split('.')[1]; }); } }
      refreshFileBox();
    }
    if (t.getAttribute && t.getAttribute('data-up-alb')) { uploadPhotos(t.getAttribute('data-up-alb'), t.files); t.value = ''; }
    if (t.getAttribute && t.getAttribute('data-pm-sel') && S.pm) { S.pm.sel[t.getAttribute('data-pm-sel')] = t.checked; render(); }
    if (t.id === 'cs-up') { uploadSlides(t.files); t.value = ''; }
    if (t.getAttribute && t.getAttribute('data-cs')) { var sl3 = clone(D.settings.coverSlides || []); sl3[+t.getAttribute('data-cs')].cap = t.value; saveSlides(sl3, 'บันทึกคำบรรยายสไลด์แล้ว'); }
    if (t.id === 'visitor-skin') quickSet({ visitorSkin: t.checked }, t.checked ? 'ผู้ชมเลือกชุดธีมเองได้แล้ว' : 'ผู้ชมจะเห็นชุดธีมของเว็บเท่านั้น');
    if (t.getAttribute && t.getAttribute('data-up')) {
      var kind = t.getAttribute('data-up'), f = t.files && t.files[0], idx = +t.getAttribute('data-i');
      if (kind === 'edu' || kind === 'car') {
        var row = ensureDraft()[kind][idx];
        doUpload(kind, f, { rowId: row.id || '' }, function (res) {
          row.logoUrl = res.file.url; row.logoId = res.file.id;
          var saved = row.id ? findBy(kind === 'edu' ? D.education : D.career, 'id', row.id) : null;
          if (saved) { saved.logoUrl = res.file.url; saved.logoId = res.file.id; } else markDirty(kind);
          render();
        });
      } else if (f && (kind === 'cover' || kind === 'avatar' || kind === 'logo') && !upCheck(kind, f)) {
        stageImages([f], { k: kind, title: 'ตรวจภาพก่อนอัปโหลด · ' + FR_T[kind], go: function (items) { doUpload(kind, items[0].file, { pos: items[0].pos }, function () { render(); }); } });
      } else doUpload(kind, f, {}, function () { render(); });
      t.value = '';
    }
    if (t.getAttribute && t.getAttribute('data-cust')) {
      var p = t.getAttribute('data-cust').split(':'), y = clone(yearOf(+p[0]));
      if (p[1] === 'a') y.customA = t.value; else y.customCv = t.value;
      y.theme = 'custom'; y.customA = y.customA || themeOf(yearOf(+p[0])).a; y.customCv = y.customCv || themeOf(yearOf(+p[0])).cv;
      saveYear(y, 'บันทึกสีที่กำหนดเองแล้ว');
    }
  });
  document.addEventListener('submit', function (e) {
    e.preventDefault();
    if (e.target.id === 'login-form') doLogin();
  });
  document.addEventListener('keydown', function (e) {
    if (S.lb && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { S.lb.i = (S.lb.i + (e.key === 'ArrowLeft' ? -1 : 1) + S.lb.list.length) % S.lb.list.length; renderLightbox(); return; }
    if (e.key === 'Escape' && $('modal-root').innerHTML) { S.lb = null; closeModal(); }
    if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S') && S.admin && dirtyCount()) { e.preventDefault(); saveDraft(); }
  });
  window.addEventListener('beforeunload', function (e) { if (dirtyCount()) { e.preventDefault(); e.returnValue = ''; } });
  window.addEventListener('hashchange', function () { S.lb = null; closeModal(); render(); });
  document.addEventListener('mousemove', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('.lb .ph') : null; if (!t) return;
    var b = t.getBoundingClientRect(); t.style.setProperty('--zx', ((e.clientX - b.left) / b.width * 100).toFixed(1) + '%'); t.style.setProperty('--zy', ((e.clientY - b.top) / b.height * 100).toFixed(1) + '%');
  });
  function refreshFileBox() {
    var box = $('ff-box'); if (!box || !S.form) return;
    var k = S.form.kind, it = S.form.id ? findBy(D.content[k], 'id', S.form.id) || {} : {};
    if (k === 'works') box.innerHTML = fileField('works.file', 'ไฟล์หลักฐาน', it.fileUrl, it.fileName);
    else if (k === 'videos') box.innerHTML = fileField('videos.thumb', 'ภาพปกวิดีโอ (ไม่บังคับ · YouTube ใช้ภาพปกของคลิปให้อัตโนมัติ)', it.thumbUrl);
    else if (k === 'awards') box.innerHTML = fileField('awards.img', 'ภาพเกียรติบัตร', it.imgUrl) + fileField('awards.file', 'ไฟล์ PDF (ไม่บังคับ)', it.fileUrl, it.fileName);
    else if (k === 'systems') box.innerHTML = fileField('systems.img', 'ภาพหน้าจอระบบ', it.imgUrl);
    else if (k === 'books') box.innerHTML = bookFiles(it);
  }


  function deviceName() {
    var u = navigator.userAgent, b = /Edg\//.test(u) ? 'Edge' : /Chrome\//.test(u) ? 'Chrome' : /Firefox\//.test(u) ? 'Firefox' : /Safari\//.test(u) ? 'Safari' : 'เบราว์เซอร์';
    var o = /Windows/.test(u) ? 'Windows' : /Android/.test(u) ? 'Android' : /iPhone|iPad/.test(u) ? 'iOS' : /Mac OS/.test(u) ? 'macOS' : /Linux/.test(u) ? 'Linux' : '';
    return b + (o ? ' · ' + o : '');
  }
  function doLogin() {
    var u = $('lg-user').value.trim(), p = $('lg-pass').value, rem = $('lg-remember').checked, btn = $('lg-btn');
    if (!u || !p) { S.loginErr = 'กรอกชื่อผู้ใช้และรหัสผ่าน'; render(); return; }
    btn.disabled = true;
    api('login', { user: u, pass: p, remember: rem, device: deviceName(), devId: devId() }, {}, function (err, res) {
      btn.disabled = false;
      if (err) { S.loginErr = err; render(); var f = $('lg-user'); if (f) f.value = u; return; }
      if (res.need2fa) { S.loginErr = ''; askOtp(u, p, rem); return; }
      loginDone(res, rem);
    });
  }
  function loginDone(res, rem) {
    {
      saveToken(res.token, rem); S.loginErr = ''; if (S.com) comClear();
      api('adminBoot', {}, {}, function (e2, data) {
        if (e2) { toast(e2); return; }
        setAdmin(data); S.admin = true;
        location.hash = data.mustChange ? 'admin-settings' : 'admin';
        render(); toast(data.mustChange ? 'กรุณาเปลี่ยนรหัสผ่านชั่วคราวก่อนใช้งาน' : 'เข้าสู่ระบบแล้ว');
      });
    }
  }

  /* ---------- เริ่มทำงาน ---------- */
  function boot() {
    applyA11y();
    if (!configured()) { render(); return; }
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch (e) { }
    var tok = loadToken();
    if (tok) { S.token = tok; S.authPending = true; }
    if (cached && cached.settings) { setPublic(cached, true); render(); }
    api('getPublic', {}, { loader: cached ? false : 'กำลังโหลดข้อมูล' }, function (err, data) {
      if (err) { if (!cached) { S.loadErr = err; render(); } else toast('ใช้ข้อมูลที่บันทึกไว้ในเครื่อง: ' + err); }
      else { setPublic(data); if (!S.admin) render(); }
      if (!tok) { comResume(); return; }
      api('adminBoot', {}, { loader: false }, function (e2, ad) {
        S.authPending = false; hideLoader(true);
        if (e2) { if (route().indexOf('admin') === 0) { S.loginErr = e2; location.hash = 'login'; } render(); return; }
        setAdmin(ad); S.admin = true; S.loginErr = ''; render();
      });
    });
  }
  boot();
