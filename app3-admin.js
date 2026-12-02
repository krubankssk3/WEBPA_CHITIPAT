/* แฟ้มผลงานและการประเมินครู — app3-admin.js (ส่วนที่ 3/7) · build 9989e7e3 · ES5
   ต้องโหลดตามลำดับ app1 → app7 และอัปโหลดทุกไฟล์พร้อมกันเสมอ */
'use strict';
if (typeof APP_BUILD === 'undefined' || APP_BUILD !== '9989e7e3') (window.APP_PART_BAD = window.APP_PART_BAD || []).push('app3-admin.js'); else APP_PARTS.push('admin');

  /* =====================================================================
     เฟส 2: หลังบ้าน — ผลงาน อัลบั้มภาพ วิดีโอ รางวัล ระบบที่จัดทำ สไลด์ภาพปก
     ===================================================================== */
  var DOC_MIMES = ['application/pdf', 'image/jpeg', 'image/png', 'image/webp',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation'];
  var FILE_RULE = {
    'works.file': { max: 20, mimes: DOC_MIMES, label: 'PDF รูปภาพ Word Excel หรือ PowerPoint ไม่เกิน 20 MB', img: [2000, 2000] },
    'videos.thumb': { max: 3, mimes: ['image/jpeg', 'image/png', 'image/webp'], label: 'รูป JPG/PNG สัดส่วน 16:9', img: [1280, 720] },
    'awards.img': { max: 5, mimes: ['image/jpeg', 'image/png', 'image/webp'], label: 'รูปเกียรติบัตร JPG/PNG', img: [2000, 2000] },
    'awards.file': { max: 15, mimes: ['application/pdf'], label: 'ไฟล์ PDF ไม่เกิน 15 MB' },
    'systems.img': { max: 5, mimes: ['image/jpeg', 'image/png', 'image/webp'], label: 'ภาพหน้าจอ แนะนำ 1280 × 720', img: [1600, 1000] }
  };
  function today() { var d = new Date(); return d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); }
  function busy(btn, on) { if (!btn) return; btn.disabled = on; if (on) { btn.setAttribute('data-t', btn.innerHTML); btn.innerHTML = 'กำลังบันทึก…'; } else if (btn.getAttribute('data-t')) { btn.innerHTML = btn.getAttribute('data-t'); } }
  function formErr(msg) { var e = $('f-err'); if (e) e.innerHTML = msg ? '<div class="err">' + esc(msg) + '</div>' : ''; else if (msg) toast(msg); }
  function indChecks(sel) {
    return '<div class="checks">' + IND_BASE.map(function (x) { return '<label><input type="checkbox" class="f-ind" value="' + x.code + '"' + ((sel || []).indexOf(x.code) > -1 ? ' checked' : '') + '><span><b>' + x.code + '</b> ' + esc(x.name) + '</span></label>'; }).join('') + '</div>';
  }
  function readInds() { var out = [], cbs = document.querySelectorAll('.f-ind'); for (var i = 0; i < cbs.length; i++) if (cbs[i].checked) out.push(cbs[i].value); return out; }
  function opts(map, cur) { return Object.keys(map).map(function (k) { return '<option value="' + k + '"' + (cur === k ? ' selected' : '') + '>' + esc(map[k].t || map[k].label || map[k]) + '</option>'; }).join(''); }
  function visSel(cur, id) { return '<div class="field"><label for="' + (id || 'f-vis') + '">สิทธิ์การมองเห็น</label><select id="' + (id || 'f-vis') + '" class="inp">' + opts(VIS, cur) + '</select><span class="hint">เฉพาะกรรมการ = หน้าสาธารณะเห็นชื่อรายการแต่เปิดไฟล์ไม่ได้ · ส่วนตัว = ไม่แสดงเลย</span></div>'; }
  /** ช่องเลือกไฟล์ในฟอร์ม: เก็บไฟล์ไว้ใน S.form.files จนกว่าจะกดบันทึก */
  function fileField(key, label, cur, curName) {
    var r = fileRule(key), f = S.form.files[key.split('.')[1]], cleared = S.form.clear.indexOf(key.split('.')[1]) > -1;
    var now = f ? ic('check', 15) + ' ' + esc(f.name) + ' (' + fix(f.size / 1048576, 1) + ' MB)' : (cur && !cleared ? ic('file', 15) + ' มีไฟล์แล้ว' + (curName ? ': ' + esc(curName) : '') + ' · คลิกเพื่อเปลี่ยน' : 'คลิกเพื่อเลือกไฟล์');
    return '<div class="field"><label>' + label + '</label><label class="drop" for="ff-' + key.replace('.', '-') + '">' + ic('upload', 22) + '<span>' + now + '</span><span class="small">' + r.label + '</span></label><input id="ff-' + key.replace('.', '-') + '" type="file" data-ff="' + key + '" accept="' + r.mimes.join(',') + '" style="display:none">' +
      (cur && !cleared && !f ? '<button class="btn sm danger" type="button" data-act="ff-clear" data-k="' + key + '" style="align-self:flex-start">' + ic('trash', 14) + ' ลบไฟล์นี้</button>' : '') + formImgEditor(key, cur) + '</div>';
  }
  /** กติกาไฟล์ในฟอร์ม + ขนาดรูปภาพที่ครูตั้งเอง (กลุ่ม “รูปในคลังผลงาน”) */
  function fileRule(key) {
    var r = clone(FILE_RULE[key]); if (!r.img) return r;
    var c = upc('content'); r.img = [c.px, c.px]; r.imgMax = c.mb; r.opt = upOpt(c);
    if (c.gif && r.mimes.indexOf('image/gif') < 0) r.mimes.push('image/gif');
    if (key !== 'works.file') r.label = r.label + ' · ไม่เกิน ' + c.mb + ' MB' + (c.gif ? ' · รองรับ GIF' : '');
    else r.label = 'PDF Word Excel PowerPoint ไม่เกิน ' + r.max + ' MB · รูปภาพไม่เกิน ' + c.mb + ' MB' + (c.gif ? ' (รวม GIF)' : '');
    return r;
  }
  function prepFile(key, file, cb) {
    var r = fileRule(key);
    if (r.mimes.indexOf(file.type) < 0) return cb('ไฟล์ชนิดนี้ใช้ไม่ได้ (' + (file.type || 'ไม่ทราบชนิด') + ') · ' + r.label);
    if (r.img && /^image\//.test(file.type)) return prepImage(file, r.img[0], r.img[1], true, function (err, img) { if (err) return cb(err); if (img.size > r.imgMax * 1048576) return cb('รูปใหญ่ ' + fix(img.size / 1048576, 1) + ' MB เกินที่ตั้งไว้ ' + r.imgMax + ' MB · ปรับได้ที่ ตั้งค่า › ขนาดไฟล์รูปภาพ'); cb(null, { mime: img.mime, b64: img.b64, name: file.name }); }, r.opt);
    if (file.size > r.max * 1048576) return cb('ไฟล์ใหญ่เกิน ' + r.max + ' MB');
    readAsDataUrl(file, function (err, url) { if (err) return cb(err); cb(null, { mime: file.type, b64: b64Of(url), name: file.name }); });
  }
  /** บันทึกรายการพร้อมไฟล์ (ถ้ามี) ในคำขอเดียว */
  function saveContent(kind, item, btn, msg) {
    var F = S.form, fields = Object.keys(F.files).filter(function (k) { return F.files[k]; });
    if (F.posOn && F.pos && F.posTouched) item.imgPos = { x: F.pos.x, y: F.pos.y, z: F.pos.z, fit: F.pos.fit };
    function send(upload, extraUploads) {
      busy(btn, true);
      api('saveItem', { kind: kind, item: item, upload: upload, clear: F.clear }, { loader: upload ? 'กำลังอัปโหลดไฟล์และบันทึก' : 'กำลังบันทึก', timeout: kind === 'books' ? 480000 : 180000 }, function (err, res) {
        busy(btn, false);
        if (err) { formErr(err); return; }
        D.content[kind] = res[kind];
        if (extraUploads.length) { item.id = res.id; F.clear = []; return next(extraUploads); }
        S.form = null; closeModal(); render(); toast(msg || 'บันทึกแล้ว');
      });
    }
    function next(list) {
      var field = list.shift();
      if (!field) { send(null, []); return; }
      prepFile(kind + '.' + field, F.files[field], function (err, up) {
        if (err) { formErr(err); return; }
        F.files[field] = null; up.field = field; send(up, list);
      });
    }
    if (fields.length) next(fields); else send(null, []);
  }
  function delContent(kind, id, label) {
    var it = findBy(D.content[kind], 'id', id); if (!it) return;
    confirmBox('ลบ' + label + ' <b>' + esc(it.title || it.name) + '</b>?' + (kind === 'albums' ? ' ภาพทั้งหมดในอัลบั้มจะถูกย้ายไปถังขยะของ Drive' : ' ไฟล์ที่แนบจะถูกย้ายไปถังขยะของ Drive (กู้คืนได้ 30 วัน)'), 'ลบ', function () {
      api('deleteItem', { kind: kind, id: id }, { loader: 'กำลังลบ' }, function (err, res) {
        if (err) { toast(err); return; }
        D.content[kind] = res[kind]; if (res.photos) D.content.photos = res.photos;
        render(); toast('ลบแล้ว');
      });
    }, true);
  }
  function rowBtns(kind, id, extra) {
    return '<td class="r" style="white-space:nowrap">' + (extra || '') + '<button class="btn icon sm" data-act="c-edit" data-k="' + kind + '" data-id="' + id + '" aria-label="แก้ไข">' + ic('edit', 16) + '</button> <button class="btn icon sm danger" data-act="c-del" data-k="' + kind + '" data-id="' + id + '" aria-label="ลบ">' + ic('trash', 16) + '</button></td>';
  }
  function aSearch(key, ph2) { return '<div class="row" style="margin-bottom:12px"><input class="inp" data-aq="' + key + '" style="max-width:320px" placeholder="' + ph2 + '" value="' + esc((S.aq || {})[key] || '') + '" aria-label="ค้นหา"></div>'; }
  function aFilter(key, list, fn) { var q = ((S.aq || {})[key] || '').toLowerCase(); return q ? list.filter(function (x) { return fn(x).toLowerCase().indexOf(q) > -1; }) : list; }
  function emptyRow(n, msg) { return '<tr><td colspan="' + n + '" class="muted" style="padding:22px">' + msg + '</td></tr>'; }

  /* ---------- ผลงาน ---------- */
  function aWorks() {
    var list = aFilter('works', C().works.slice().sort(byDate), function (w) { return w.title + ' ' + w.desc + ' ' + w.fileName; });
    var rows = pageOf(list, 'a-works', perA()).map(function (w) {
      return '<tr><td style="min-width:260px"><b>' + esc(w.title) + '</b>' + (w.featured ? ' <span class="chip ind">หน้าแรก</span>' : '') + '<div class="small muted">' + (w.fileUrl ? '<a href="' + esc(w.fileUrl) + '" target="_blank" rel="noopener">' + ic('file', 13) + ' ' + esc(w.fileName || 'ไฟล์') + '</a>' : (w.link ? ic('link', 13) + ' ลิงก์' : 'ยังไม่มีไฟล์')) + '</div></td><td>' + (CATS[w.cat] || CATS.media).label + '</td><td class="num" style="white-space:nowrap">' + fd(w.date) + '</td><td>' + indChips(w.ind) + '</td><td>' + visChip(w.vis) + '</td>' + rowBtns('works', w.id) + '</tr>';
    }).join('');
    return adminShell('admin-works', 'คลังผลงาน', 'ผลงานและหลักฐาน อัปโหลดไฟล์ไป Google Drive แล้วผูกกับตัวชี้วัด PA', '<a class="btn" href="#works">' + ic('eye', 16) + ' ดูหน้าสาธารณะ</a><button class="btn primary" data-act="c-new" data-k="works">' + ic('plus', 16) + ' เพิ่มผลงาน</button>',
      aSearch('works', 'ค้นหาชื่อผลงาน') + '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ผลงาน</th><th>ประเภท</th><th>วันที่</th><th>ตัวชี้วัด</th><th>สิทธิ์</th><th class="r">จัดการ</th></tr></thead><tbody>' + (rows || emptyRow(6, C().works.length ? 'ไม่พบรายการ' : 'ยังไม่มีผลงาน กด “เพิ่มผลงาน”')) + '</tbody></table></div>' + pagerNav('a-works'));
  }
  function workForm(w) {
    var isNew = !w;
    w = w || { id: '', title: '', cat: 'media', date: today(), ind: [], vis: st().defaultVis || 'public', desc: '', hours: '', link: '', featured: false, fileUrl: '' };
    S.form = { kind: 'works', id: w.id, files: {}, clear: [] };
    openModal(isNew ? 'เพิ่มผลงาน' : 'แก้ไขผลงาน',
      '<div class="field"><label for="f-title">ชื่อผลงาน</label><input id="f-title" class="inp" value="' + esc(w.title) + '"></div>' +
      '<div class="grid2"><div class="field"><label for="f-cat2">ประเภท</label><select id="f-cat2" class="inp">' + opts(CATS, w.cat) + '</select></div><div class="field"><label for="f-date">วันที่</label><input id="f-date" type="date" class="inp" value="' + esc(w.date) + '"></div></div>' +
      '<div class="grid2">' + visSel(w.vis) + '<div class="field"><label for="f-hours">ชั่วโมง (ถ้าเป็นการอบรม/PLC)</label><input id="f-hours" type="number" min="0" class="inp" value="' + (w.hours || '') + '"></div></div>' +
      '<div id="ff-box">' + fileField('works.file', 'ไฟล์หลักฐาน', w.fileUrl, w.fileName) + '</div>' +
      '<div class="field"><label for="f-link">หรือลิงก์ (เช่น เว็บแอป Google Drive Canva)</label><input id="f-link" class="inp mono" placeholder="https://…" value="' + esc(w.link) + '"></div>' +
      '<div class="field"><label>ผูกกับตัวชี้วัด PA</label>' + indChecks(w.ind) + '</div>' +
      '<div class="field"><label for="f-desc">รายละเอียด</label><textarea id="f-desc" class="inp">' + esc(w.desc) + '</textarea></div>' +
      '<label class="row small" style="gap:8px"><input type="checkbox" id="f-feat"' + (w.featured ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> ปักหมุดในส่วนผลงานล่าสุดของหน้าแรก</label><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="c-save" id="f-btn">' + ic('check', 16) + ' บันทึก</button>', true);
  }
  function saveWork(btn) {
    var title = $('f-title').value.trim(), link = $('f-link').value.trim();
    if (!title) return formErr('กรุณาใส่ชื่อผลงาน');
    if (link && !/^https:\/\/\S+$/.test(link)) return formErr('ลิงก์ต้องขึ้นต้นด้วย https://');
    saveContent('works', { id: S.form.id, title: title, cat: $('f-cat2').value, date: $('f-date').value, vis: $('f-vis').value, hours: +$('f-hours').value || 0, link: link, ind: readInds(), desc: $('f-desc').value, featured: $('f-feat').checked }, btn, 'บันทึกผลงานแล้ว');
  }

  /* ---------- วิดีโอ ---------- */
  function aVideos() {
    var list = aFilter('videos', C().videos.slice().sort(byDate), function (v) { return v.title + ' ' + v.desc; });
    var rows = pageOf(list, 'a-videos', perA()).map(function (v) {
      return '<tr><td style="width:150px;min-width:150px">' + vThumb(v, 'sm') + '</td><td style="min-width:240px"><b>' + esc(v.title) + '</b><div class="small muted">' + VTYPE[v.type] + ' · ' + VSRC[v.src] + (v.fy ? ' · ปีงบ ' + v.fy : ' · ทุกปี') + (v.pa ? ' · ประกอบ PA' : '') + (v.url ? '' : ' · <b style="color:var(--warn)">ยังไม่ใส่ลิงก์</b>') + '</div></td><td class="num" style="white-space:nowrap">' + fd(v.date) + '<div class="small muted">' + esc(v.dur || '') + '</div></td><td>' + indChips(v.ind) + '</td><td>' + visChip(v.vis) + (v.featured ? '<div style="margin-top:4px"><span class="chip ind">หน้าแรก</span></div>' : '') + '</td>' +
        rowBtns('videos', v.id, '<button class="btn icon sm" data-act="open-video" data-id="' + v.id + '" aria-label="เล่น">' + ic('play', 16) + '</button> ') + '</tr>';
    }).join('');
    return adminShell('admin-videos', 'วิดีโอ', 'วางลิงก์ YouTube หรือ Google Drive แล้วผูกกับตัวชี้วัด PA', '<a class="btn" href="#videos">' + ic('eye', 16) + ' ดูหน้าสาธารณะ</a><button class="btn primary" data-act="c-new" data-k="videos">' + ic('plus', 16) + ' เพิ่มวิดีโอ</button>',
      '<div class="note">' + ic('video', 15) + ' ไฟล์วิดีโอใหญ่เกินกว่าจะส่งผ่าน Apps Script ได้ ให้อัปโหลดขึ้น YouTube (ตั้งเป็น "ไม่เป็นสาธารณะ") หรือ Google Drive (แชร์ "ทุกคนที่มีลิงก์") แล้วนำลิงก์มาวาง · คลิป "เฉพาะกรรมการ" ระบบจะไม่ส่งลิงก์ออกไปหน้าสาธารณะ</div>' +
      aSearch('videos', 'ค้นหาชื่อวิดีโอ') + '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ตัวอย่าง</th><th>วิดีโอ</th><th>วันที่/ความยาว</th><th>ตัวชี้วัด</th><th>สิทธิ์</th><th class="r">จัดการ</th></tr></thead><tbody>' + (rows || emptyRow(6, C().videos.length ? 'ไม่พบรายการ' : 'ยังไม่มีวิดีโอ กด “เพิ่มวิดีโอ”')) + '</tbody></table></div>' + pagerNav('a-videos'));
  }
  function videoForm(v) {
    var isNew = !v;
    v = v || { id: '', fy: S.fy, title: '', type: 'pa', src: 'youtube', url: '', dur: '', date: today(), ind: [], vis: st().defaultVis || 'public', featured: false, pa: true, desc: '', thumbUrl: '' };
    S.form = { kind: 'videos', id: v.id, files: {}, clear: [] };
    openModal(isNew ? 'เพิ่มวิดีโอ' : 'แก้ไขวิดีโอ',
      '<div class="field"><label for="f-title">ชื่อวิดีโอ</label><input id="f-title" class="inp" value="' + esc(v.title) + '"></div>' +
      '<div class="grid2"><div class="field"><label for="f-type">ประเภท</label><select id="f-type" class="inp">' + opts(VTYPE, v.type) + '</select></div>' + visSel(v.vis) + '</div>' +
      '<div class="grid2"><div class="field"><label for="f-src">แหล่งวิดีโอ</label><select id="f-src" class="inp">' + opts(VSRC, v.src) + '</select></div><div class="field"><label for="f-url">ลิงก์วิดีโอ</label><input id="f-url" class="inp mono" placeholder="https://youtu.be/… หรือลิงก์ไฟล์ Drive" value="' + esc(v.url) + '"><span class="hint">ระบบแปลงเป็นลิงก์ฝังให้เอง</span></div></div>' +
      '<div class="grid2"><div class="field"><label for="f-fy">ปีงบประมาณ</label><select id="f-fy" class="inp"><option value="">แสดงทุกปี</option>' + D.years.map(function (y) { return '<option value="' + y.fy + '"' + (v.fy === y.fy ? ' selected' : '') + '>' + y.fy + '</option>'; }).join('') + '</select></div><div class="field"><label for="f-date">วันที่บันทึก</label><input id="f-date" type="date" class="inp" value="' + esc(v.date) + '"></div></div>' +
      '<div class="grid2"><div class="field"><label for="f-dur">ความยาว (นาที:วินาที)</label><input id="f-dur" class="inp num" placeholder="48:12" value="' + esc(v.dur) + '"></div><div class="field"><label>&nbsp;</label><label class="row small" style="gap:8px"><input type="checkbox" id="f-pa"' + (v.pa ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> ใช้ประกอบการประเมิน PA ของปีนี้</label></div></div>' +
      '<div id="ff-box">' + fileField('videos.thumb', 'ภาพปกวิดีโอ (ไม่บังคับ · YouTube ใช้ภาพปกของคลิปให้อัตโนมัติ)', v.thumbUrl) + '</div>' +
      '<div class="field"><label>ผูกกับตัวชี้วัด PA</label>' + indChecks(v.ind) + '</div>' +
      '<label class="row small" style="gap:8px"><input type="checkbox" id="f-feat"' + (v.featured ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> แสดงในส่วนวิดีโอของหน้าแรก</label>' +
      '<div class="field"><label for="f-desc">คำอธิบาย</label><textarea id="f-desc" class="inp">' + esc(v.desc) + '</textarea></div><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="c-save" id="f-btn">' + ic('check', 16) + ' บันทึก</button>', true);
  }
  function saveVideo(btn) {
    var title = $('f-title').value.trim(), url = $('f-url').value.trim(), src = $('f-src').value, dur = $('f-dur').value.trim();
    if (!title) return formErr('กรุณาใส่ชื่อวิดีโอ');
    if (url && !/^https:\/\//.test(url)) return formErr('ลิงก์ต้องขึ้นต้นด้วย https://');
    if (url && src === 'youtube' && !ytId(url)) return formErr('ลิงก์ YouTube ไม่ถูกต้อง ตัวอย่างที่ใช้ได้: https://youtu.be/xxxxxxxxxxx');
    if (url && src === 'drive' && !driveId(url)) return formErr('ไม่พบรหัสไฟล์ในลิงก์ Google Drive');
    if (dur && !/^\d{1,3}:[0-5]\d(:[0-5]\d)?$/.test(dur)) return formErr('ความยาวให้ใส่แบบ นาที:วินาที เช่น 48:12');
    saveContent('videos', { id: S.form.id, title: title, type: $('f-type').value, vis: $('f-vis').value, src: src, url: url, fy: $('f-fy').value ? +$('f-fy').value : '', date: $('f-date').value, dur: dur, pa: $('f-pa').checked, ind: readInds(), featured: $('f-feat').checked, desc: $('f-desc').value }, btn, 'บันทึกวิดีโอแล้ว');
  }

  /* ---------- รางวัล เกียรติบัตร การอบรม ---------- */
  function aAwards() {
    var list = aFilter('awards', C().awards.slice().sort(byDate), function (a) { return a.title + ' ' + a.org; });
    var rows = pageOf(list, 'a-awards', perA()).map(function (a) {
      return '<tr><td style="width:110px">' + certThumb(a) + '</td><td style="min-width:240px"><b>' + esc(a.title) + '</b><div class="small muted">' + blank(a.org) + (a.fileUrl ? ' · <a href="' + esc(a.fileUrl) + '" target="_blank" rel="noopener">PDF</a>' : '') + '</div></td><td><span class="chip ' + (a.type === 'award' ? 'gold' : 'ind') + '">' + ATYPE[a.type] + '</span><div class="small muted" style="margin-top:4px">' + esc(a.level) + '</div></td><td class="num" style="white-space:nowrap">' + fd(a.date) + (a.hours ? '<div class="small muted">' + a.hours + ' ชม.</div>' : '') + '</td><td>' + indChips(a.ind) + '</td><td>' + visChip(a.vis) + '</td>' + rowBtns('awards', a.id) + '</tr>';
    }).join('');
    return adminShell('admin-awards', 'รางวัล เกียรติบัตร และการอบรม', 'ชั่วโมงพัฒนาตนเองปีงบประมาณ ' + S.fy + ' รวม ' + fyHours(S.fy) + ' ชั่วโมง (นับจากการอบรมและผลงานประเภทอบรม)', '<a class="btn" href="#awards">' + ic('eye', 16) + ' ดูหน้าสาธารณะ</a><button class="btn primary" data-act="c-new" data-k="awards">' + ic('plus', 16) + ' เพิ่มรายการ</button>',
      aSearch('awards', 'ค้นหาชื่อรายการ') + '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ภาพ</th><th>รายการ</th><th>ประเภท/ระดับ</th><th>วันที่</th><th>ตัวชี้วัด</th><th>สิทธิ์</th><th class="r">จัดการ</th></tr></thead><tbody>' + (rows || emptyRow(7, C().awards.length ? 'ไม่พบรายการ' : 'ยังไม่มีรายการ กด “เพิ่มรายการ”')) + '</tbody></table></div>' + pagerNav('a-awards'));
  }
  function awardForm(a) {
    var isNew = !a;
    a = a || { id: '', type: 'cert', title: '', level: 'เขตพื้นที่', org: '', date: today(), hours: '', ind: [], vis: st().defaultVis || 'public', imgUrl: '', fileUrl: '' };
    S.form = { kind: 'awards', id: a.id, files: {}, clear: [] };
    openModal(isNew ? 'เพิ่มรางวัล/เกียรติบัตร/การอบรม' : 'แก้ไขรายการ',
      '<div class="grid2"><div class="field"><label for="f-type">ประเภท</label><select id="f-type" class="inp">' + opts(ATYPE, a.type) + '</select></div><div class="field"><label for="f-level">ระดับ</label><select id="f-level" class="inp">' + ALEVEL.map(function (k) { return '<option' + (a.level === k ? ' selected' : '') + '>' + k + '</option>'; }).join('') + '</select></div></div>' +
      '<div class="field"><label for="f-title">ชื่อรางวัล/เกียรติบัตร/หลักสูตร</label><input id="f-title" class="inp" value="' + esc(a.title) + '"></div>' +
      '<div class="field"><label for="f-org">หน่วยงานที่มอบ/ผู้จัด</label><input id="f-org" class="inp" value="' + esc(a.org) + '"></div>' +
      '<div class="grid2"><div class="field"><label for="f-date">วันที่</label><input id="f-date" type="date" class="inp" value="' + esc(a.date) + '"></div><div class="field"><label for="f-hours">จำนวนชั่วโมง (การอบรม/วิทยากร)</label><input id="f-hours" type="number" min="0" class="inp" value="' + (a.hours || '') + '"></div></div>' +
      '<div id="ff-box" class="grid2">' + fileField('awards.img', 'ภาพเกียรติบัตร', a.imgUrl) + fileField('awards.file', 'ไฟล์ PDF (ไม่บังคับ)', a.fileUrl, a.fileName) + '</div>' +
      '<div class="grid2">' + visSel(a.vis) + '</div>' +
      '<div class="field"><label>ผูกกับตัวชี้วัด PA</label>' + indChecks(a.ind) + '</div><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="c-save" id="f-btn">' + ic('check', 16) + ' บันทึก</button>', true);
  }
  function saveAward(btn) {
    var title = $('f-title').value.trim();
    if (!title) return formErr('กรุณาใส่ชื่อรายการ');
    saveContent('awards', { id: S.form.id, type: $('f-type').value, level: $('f-level').value, title: title, org: $('f-org').value.trim(), date: $('f-date').value, hours: +$('f-hours').value || 0, vis: $('f-vis').value, ind: readInds() }, btn, 'บันทึกแล้ว');
  }

  /* ---------- ระบบที่จัดทำ ---------- */
  function aSystems() {
    var all = C().systems, rows = pageOf(all, 'a-systems', perA()).map(function (sy) {
      var idx = all.indexOf(sy), filled = sy.links.filter(function (l) { return l.url; });
      return '<tr><td style="white-space:nowrap"><button class="btn icon sm" data-act="sys-mv" data-i="' + idx + '" data-d="-1"' + (idx === 0 ? ' disabled' : '') + ' aria-label="เลื่อนขึ้น">↑</button><button class="btn icon sm" data-act="sys-mv" data-i="' + idx + '" data-d="1"' + (idx === all.length - 1 ? ' disabled' : '') + ' aria-label="เลื่อนลง">↓</button></td>' +
        '<td style="min-width:240px"><b>' + esc(sy.name) + '</b><div class="small muted">' + (SCAT[sy.cat] || '') + (sy.year ? ' · ปี ' + sy.year : '') + (sy.featured ? ' · แสดงหน้าแรก' : '') + '</div></td><td><span class="pill ' + (SSTATUS[sy.status] || SSTATUS.live).c + '">' + (SSTATUS[sy.status] || SSTATUS.live).t + '</span></td>' +
        '<td>' + (filled.map(function (l) { return '<span class="chip" style="margin:0 4px 4px 0">' + ic(l.vis === 'public' ? (LTYPE[l.type] || LTYPE.other).i : 'lock', 12) + ' ' + (LTYPE[l.type] || LTYPE.other).t + '</span>'; }).join('') || '<span class="small" style="color:var(--warn)">ยังไม่ใส่ลิงก์</span>') + '</td><td>' + indChips(sy.ind) + '</td><td>' + visChip(sy.vis) + '</td>' + rowBtns('systems', sy.id) + '</tr>';
    }).join('');
    return adminShell('admin-systems', 'ระบบที่จัดทำ', 'ใส่ลิงก์เว็บ (Vercel / Netlify / GitHub Pages) GitHub GAS และลิงก์อื่น ๆ ของแต่ละระบบ · ลูกศรใช้เรียงลำดับในหน้าสาธารณะ', '<a class="btn" href="#systems">' + ic('eye', 16) + ' ดูหน้าสาธารณะ</a><button class="btn primary" data-act="c-new" data-k="systems">' + ic('plus', 16) + ' เพิ่มระบบ</button>',
      '<div class="note">' + ic('lock', 15) + ' ตั้งสิทธิ์ได้รายลิงก์ ลิงก์ GAS ควรตั้งเป็น "เฉพาะกรรมการ" เพื่อไม่ให้ที่อยู่ API เผยแพร่ ส่วน GitHub repo ส่วนตัวควรตั้งเป็น "ส่วนตัว"</div>' +
      '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ลำดับ</th><th>ระบบ</th><th>สถานะ</th><th>ลิงก์</th><th>ตัวชี้วัด</th><th>สิทธิ์</th><th class="r">จัดการ</th></tr></thead><tbody>' + (rows || emptyRow(7, 'ยังไม่มีระบบ กด “เพิ่มระบบ”')) + '</tbody></table></div>' + pagerNav('a-systems'));
  }
  function renderLinkRows() {
    var box = $('lk-rows'); if (!box) return;
    box.innerHTML = S.form.links.map(function (l, i) {
      return '<div class="lkrow"><select class="inp" data-lk="' + i + ':type" aria-label="ประเภทลิงก์ ' + (i + 1) + '">' + opts(LTYPE, l.type) + '</select>' +
        '<input class="inp mono" data-lk="' + i + ':url" value="' + esc(l.url) + '" placeholder="https://…" aria-label="ลิงก์ ' + (i + 1) + '">' +
        '<select class="inp" data-lk="' + i + ':vis" aria-label="สิทธิ์ลิงก์ ' + (i + 1) + '">' + opts(VIS, l.vis) + '</select>' +
        '<button class="btn icon sm danger" type="button" data-act="lk-del" data-i="' + i + '" aria-label="ลบลิงก์ ' + (i + 1) + '">' + ic('trash', 15) + '</button></div>';
    }).join('') || '<p class="small muted">ยังไม่มีลิงก์</p>';
  }
  function sysForm(sy) {
    var isNew = !sy;
    sy = sy || { id: '', name: '', desc: '', cat: 'learn', status: 'live', year: S.fy, tech: [], ind: [], featured: false, embed: true, vis: 'public', imgUrl: '', links: [{ type: 'web', url: '', vis: 'public' }, { type: 'github', url: '', vis: 'public' }, { type: 'gas', url: '', vis: 'committee' }] };
    S.form = { kind: 'systems', id: sy.id, files: {}, clear: [], links: sy.links.map(function (l) { return { type: l.type, url: l.url, vis: l.vis }; }) };
    openModal(isNew ? 'เพิ่มระบบ' : 'แก้ไขระบบ',
      '<div class="field"><label for="f-name">ชื่อระบบ</label><input id="f-name" class="inp" value="' + esc(sy.name) + '"></div>' +
      '<div class="field"><label for="f-desc">คำอธิบายสั้น</label><textarea id="f-desc" class="inp" style="min-height:64px">' + esc(sy.desc) + '</textarea></div>' +
      '<div class="grid2"><div class="field"><label for="f-scat">หมวด</label><select id="f-scat" class="inp">' + opts(SCAT, sy.cat) + '</select></div><div class="field"><label for="f-status">สถานะ</label><select id="f-status" class="inp">' + opts(SSTATUS, sy.status) + '</select></div></div>' +
      '<div class="grid2"><div class="field"><label for="f-year">ปี พ.ศ.</label><input id="f-year" type="number" class="inp" value="' + (sy.year || '') + '"></div><div class="field"><label for="f-tech">เทคโนโลยี (คั่นด้วยจุลภาค)</label><input id="f-tech" class="inp" value="' + esc(sy.tech.join(', ')) + '"></div></div>' +
      '<div class="field"><label>ลิงก์ของระบบ</label><span class="hint">วางลิงก์แล้วระบบเดาประเภทให้ (vercel.app, github.io, github.com, script.google.com …) · ลิงก์ GAS ต้องลงท้าย /exec</span><div id="lk-rows" style="display:flex;flex-direction:column;gap:8px;margin-top:6px"></div><div><button class="btn sm" type="button" data-act="lk-add" style="margin-top:6px">' + ic('plus', 15) + ' เพิ่มลิงก์</button></div></div>' +
      '<div id="ff-box">' + fileField('systems.img', 'ภาพหน้าจอระบบ', sy.imgUrl) + '</div>' +
      '<label class="row small" style="gap:8px"><input type="checkbox" id="f-embed"' + (sy.embed ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> ให้กด "ดูตัวอย่างในหน้านี้" ได้ (ฝังเว็บด้วย iframe)</label>' +
      '<label class="row small" style="gap:8px"><input type="checkbox" id="f-feat"' + (sy.featured ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> แสดงในหน้าแรก</label>' +
      '<div class="grid2">' + visSel(sy.vis) + '</div>' +
      '<div class="field"><label>ผูกกับตัวชี้วัด PA</label>' + indChecks(sy.ind) + '</div><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="c-save" id="f-btn">' + ic('check', 16) + ' บันทึก</button>', true);
    renderLinkRows();
  }
  function saveSystem(btn) {
    var name = $('f-name').value.trim(), errs = [];
    if (!name) errs.push('กรุณาใส่ชื่อระบบ');
    S.form.links.forEach(function (l, i) {
      if (!l.url) return;
      if (!/^https:\/\/[^\s]+\.[^\s]+/.test(l.url)) errs.push('ลิงก์ที่ ' + (i + 1) + ' ต้องขึ้นต้นด้วย https://');
      else if (l.type === 'gas' && !/script\.google\.com\/macros\/s\/[^\/]+\/exec/.test(l.url)) errs.push('ลิงก์ที่ ' + (i + 1) + ' ไม่ใช่ลิงก์ GAS แบบ /exec' + (/\/dev$/.test(l.url) ? ' (ลิงก์ /dev เปิดได้เฉพาะเจ้าของ)' : ''));
    });
    if (errs.length) return formErr(errs.join(' · '));
    saveContent('systems', { id: S.form.id, name: name, desc: $('f-desc').value.trim(), cat: $('f-scat').value, status: $('f-status').value, year: +$('f-year').value || '', tech: $('f-tech').value, ind: readInds(), embed: $('f-embed').checked, featured: $('f-feat').checked, vis: $('f-vis').value, links: S.form.links }, btn, 'บันทึกระบบแล้ว');
  }
  function moveSystem(i, d) {
    var ids = C().systems.map(function (s) { return s.id; }), j = i + d;
    if (j < 0 || j >= ids.length) return;
    var t = ids[i]; ids[i] = ids[j]; ids[j] = t;
    api('reorderSystems', { ids: ids }, { loader: 'กำลังเรียงลำดับ' }, function (err, res) { if (err) { toast(err); return; } D.content.systems = res.systems; render(); });
  }

  /* ---------- อัลบั้มภาพกิจกรรม ---------- */
  function aGallery() {
    var list = C().albums.slice().sort(byDate);
    var cards = pageOf(list, 'a-gallery', perA()).map(function (a) {
      var ps = photosOf(a.id), cov = findBy(ps, 'id', a.coverId) || ps[0];
      return '<div class="card alb-admin">' + ph(hueOf(a.id), 'image', ps.length + ' ภาพ', '', cov && cov.url, cov && cov.pos) + '<div class="row" style="justify-content:space-between;gap:6px"><b>' + esc(a.title) + '</b>' + visChip(a.vis) + '</div><span class="small muted">' + fd(a.date) + (a.featured ? ' · แสดงหน้าแรก' : '') + '</span>' +
        '<div class="row" style="gap:6px"><label class="btn sm primary" for="up-' + a.id + '">' + ic('upload', 15) + ' อัปโหลดภาพ</label><input type="file" id="up-' + a.id + '" data-up-alb="' + a.id + '" accept="' + upAccept('photo') + '" multiple style="display:none">' +
        '<a class="btn sm" href="#admin-album-' + a.id + '">' + ic('image', 15) + ' จัดการภาพ</a><button class="btn icon sm" data-act="c-edit" data-k="albums" data-id="' + a.id + '" aria-label="แก้ไขอัลบั้ม">' + ic('edit', 15) + '</button><button class="btn icon sm danger" data-act="c-del" data-k="albums" data-id="' + a.id + '" aria-label="ลบอัลบั้ม">' + ic('trash', 15) + '</button></div></div>';
    }).join('');
    return adminShell('admin-gallery', 'ภาพกิจกรรม', 'สร้างอัลบั้มแล้วอัปโหลดภาพได้ครั้งละหลายภาพ ระบบย่อภาพที่เบราว์เซอร์ (ด้านยาวไม่เกิน 2000 px) ก่อนส่งไป Drive', '<a class="btn" href="#gallery">' + ic('eye', 16) + ' ดูหน้าสาธารณะ</a><button class="btn primary" data-act="c-new" data-k="albums">' + ic('plus', 16) + ' สร้างอัลบั้ม</button>',
      (cards ? '<div class="grid3">' + cards + '</div>' + pagerNav('a-gallery') : '<div class="card empty">ยังไม่มีอัลบั้ม กด “สร้างอัลบั้ม”</div>'));
  }
  function albumForm(a) {
    var isNew = !a;
    a = a || { id: '', title: '', date: today(), desc: '', vis: st().defaultVis || 'public', coverId: '', featured: false };
    S.form = { kind: 'albums', id: a.id, files: {}, clear: [], coverId: a.coverId };
    openModal(isNew ? 'สร้างอัลบั้ม' : 'แก้ไขอัลบั้ม',
      '<div class="field"><label for="f-title">ชื่ออัลบั้ม</label><input id="f-title" class="inp" value="' + esc(a.title) + '"></div>' +
      '<div class="grid2"><div class="field"><label for="f-date">วันที่จัดกิจกรรม</label><input id="f-date" type="date" class="inp" value="' + esc(a.date) + '"></div>' + visSel(a.vis) + '</div>' +
      '<div class="field"><label for="f-desc">คำอธิบาย</label><textarea id="f-desc" class="inp" style="min-height:64px">' + esc(a.desc) + '</textarea></div>' +
      '<label class="row small" style="gap:8px"><input type="checkbox" id="f-feat"' + (a.featured ? ' checked' : '') + ' style="width:18px;height:18px;accent-color:var(--accent)"> ปักหมุดในส่วนภาพกิจกรรมของหน้าแรก</label>' +
      '<p class="small muted">อัลบั้มที่มีภาพนักเรียนควรเลือกภาพบรรยากาศ ไม่เห็นใบหน้าชัดหรือข้อมูลส่วนตัว · อัลบั้ม "ส่วนตัว" ภาพจะถูกปิดการแชร์ใน Drive</p><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="c-save" id="f-btn">' + ic('check', 16) + ' บันทึก</button>');
  }
  function saveAlbum(btn) {
    var title = $('f-title').value.trim();
    if (!title) return formErr('กรุณาใส่ชื่ออัลบั้ม');
    saveContent('albums', { id: S.form.id, title: title, date: $('f-date').value, vis: $('f-vis').value, desc: $('f-desc').value, coverId: S.form.coverId || '', featured: $('f-feat').checked }, btn, 'บันทึกอัลบั้มแล้ว');
  }
  /** อัปโหลดภาพหลายไฟล์ทีละภาพ พร้อมแถบความคืบหน้าจริง */
  function uploadPhotos(aid, files) {
    var pc = upc('photo'), list = Array.prototype.slice.call(files || []).filter(function (f) { return (pc.gif ? /^image\/(jpeg|png|webp|gif)$/ : /^image\/(jpeg|png|webp)$/).test(f.type); });
    var skipped = (files ? files.length : 0) - list.length;
    if (!list.length) { toast('รองรับเฉพาะ JPG PNG WebP' + (pc.gif ? ' และ GIF' : '')); return; }
    if (skipped) toast('ข้ามไฟล์ที่ไม่ใช่รูป ' + skipped + ' ไฟล์');
    stageImages(list, { k: 'photo', title: 'ตรวจภาพก่อนอัปโหลดลงอัลบั้ม', max: 60, go: function (items) { uploadPhotosGo(aid, items, skipped); } });
  }
  function uploadPhotosGo(aid, items, skipped) {
    var pc = upc('photo'), list = items.slice();
    var total = list.length, done = 0, fails = [], big = 0;
    showProgress('กำลังอัปโหลดภาพ ' + total + ' ภาพ');
    function step() {
      var itm = list.shift(), f = itm && itm.file;
      if (!f) {
        hideLoader(true); render();
        toast('อัปโหลดแล้ว ' + done + ' ภาพ' + (fails.length ? ' · ไม่สำเร็จ ' + fails.length + ' ภาพ' + (big ? ' (ใหญ่เกิน ' + pc.mb + ' MB ' + big + ' ภาพ)' : '') : '') + (skipped ? ' · ข้ามไฟล์ที่ไม่ใช่รูป ' + skipped : ''));
        return;
      }
      setProgress(done / total * 100, 'ภาพที่ ' + (done + fails.length + 1) + '/' + total + ' · ' + f.name);
      prepImage(f, pc.px, pc.px, false, function (err, img) {
        if (err) { fails.push(f.name); return step(); }
        if (img.size > pc.mb * 1048576) { fails.push(f.name); big++; return step(); }
        api('addPhoto', { albumId: aid, mime: img.mime, b64: img.b64, name: f.name.replace(/\.[^.]+$/, ''), caption: '', pos: itm.pos, w: img.w, h: img.h, last: !list.length, batch: total }, { loader: false, timeout: 120000 }, function (e2, res) {
          if (e2) { fails.push(f.name); if (/AUTH|เข้าสู่ระบบ/.test(e2)) { hideLoader(true); return; } return step(); }
          done++; D.content.photos.push(res.photo); D.content.albums = res.albums;
          setProgress(done / total * 100, 'อัปโหลดแล้ว ' + done + '/' + total);
          step();
        });
      }, upOpt(pc));
    }
    step();
  }
  function aAlbum(id) {
    var a = findBy(C().albums, 'id', id);
    if (!a) return aGallery();
    var ps = photosOf(id);
    if (!S.pm || S.pm.id !== id) S.pm = { id: id, sel: {}, caps: {}, order: null };
    var order = S.pm.order ? S.pm.order.map(function (pid) { return findBy(ps, 'id', pid); }).filter(Boolean) : ps;
    ps.forEach(function (p) { if (order.indexOf(p) < 0) order.push(p); });
    var nSel = Object.keys(S.pm.sel).filter(function (k) { return S.pm.sel[k]; }).length, dirty = !!S.pm.order || Object.keys(S.pm.caps).length;
    var cards = order.map(function (p, i) {
      var cap = S.pm.caps[p.id] !== undefined ? S.pm.caps[p.id] : p.caption, isCov = (a.coverId || (ps[0] && ps[0].id)) === p.id;
      return '<div class="pm-card' + (S.pm.sel[p.id] ? ' sel' : '') + '">' + '<button type="button" class="pm-img" data-act="open-photo" data-a="' + id + '" data-i="' + ps.indexOf(p) + '" aria-label="ดูภาพ">' + ph(hueOf(p.id), 'image', '', 'sq', p.url, p.pos) + '</button>' + '<button type="button" class="pm-fr" data-act="fr-edit" data-k="photo" data-id="' + p.id + '" aria-label="จุดโฟกัสภาพที่ ' + (i + 1) + '" title="จุดโฟกัส / ย่อ–ขยาย">' + ic('target', 14) + '</button>' +
        (isCov ? '<span class="pm-cov chip gold">' + ic('check', 12) + ' ภาพปก</span>' : '') +
        '<label class="pm-sel"><input type="checkbox" data-pm-sel="' + p.id + '"' + (S.pm.sel[p.id] ? ' checked' : '') + ' aria-label="เลือกภาพที่ ' + (i + 1) + '"></label>' +
        '<input class="inp pm-cap" data-pm-cap="' + p.id + '" value="' + esc(cap) + '" placeholder="คำบรรยายภาพ" aria-label="คำบรรยายภาพที่ ' + (i + 1) + '">' +
        '<div class="row" style="gap:2px;justify-content:space-between"><span class="row" style="gap:2px"><button class="btn icon sm" data-act="pm-mv" data-i="' + i + '" data-d="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="เลื่อนไปก่อนหน้า">' + ic('left', 14) + '</button><button class="btn icon sm" data-act="pm-mv" data-i="' + i + '" data-d="1"' + (i === order.length - 1 ? ' disabled' : '') + ' aria-label="เลื่อนไปถัดไป">' + ic('chev', 14) + '</button></span>' +
        (isCov ? '' : '<button class="btn sm" data-act="pm-cover" data-id="' + p.id + '">ตั้งเป็นภาพปก</button>') + '</div></div>';
    }).join('');
    S.pm.list = order.map(function (p) { return p.id; });
    return adminShell('admin-gallery', esc(a.title), fd(a.date) + ' · ' + ps.length + ' ภาพ · ' + VIS[a.vis], '<a class="btn" href="#admin-gallery">' + ic('left', 16) + ' ทุกอัลบั้ม</a><a class="btn" href="#album-' + id + '">' + ic('eye', 16) + ' ดูหน้าสาธารณะ</a><label class="btn primary" for="up-pm">' + ic('upload', 16) + ' อัปโหลดภาพ</label><input type="file" id="up-pm" data-up-alb="' + id + '" accept="' + upAccept('photo') + '" multiple style="display:none">',
      '<div class="pm-bar card"><span class="small">' + (nSel ? 'เลือก ' + nSel + ' ภาพ' : 'ติ๊กมุมภาพเพื่อเลือกหลายภาพ') + '</span><span class="sp" style="flex:1"></span>' +
        '<button class="btn sm" data-act="pm-all">' + ic('check', 14) + ' เลือกทั้งหมด</button>' + (nSel ? '<button class="btn sm danger" data-act="pm-del">' + ic('trash', 14) + ' ลบที่เลือก</button>' : '') +
        '<button class="btn sm primary" data-act="pm-save"' + (dirty ? '' : ' disabled') + '>' + ic('check', 14) + ' บันทึกคำบรรยายและลำดับ</button></div>' +
      (cards ? '<div class="pm-grid">' + cards + '</div>' : '<label class="card empty drop" for="up-pm" style="cursor:pointer">' + ic('upload', 26) + '<span>อัลบั้มนี้ยังไม่มีภาพ คลิกเพื่อเลือกภาพ (เลือกได้หลายภาพพร้อมกัน)</span></label>'));
  }
  function savePm() {
    var pm = S.pm, ps = photosOf(pm.id);
    var list = pm.list.map(function (pid) { var p = findBy(ps, 'id', pid); return { id: pid, caption: pm.caps[pid] !== undefined ? pm.caps[pid] : (p ? p.caption : '') }; });
    api('savePhotos', { albumId: pm.id, photos: list }, { loader: 'กำลังบันทึก' }, function (err, res) {
      if (err) { toast(err); return; }
      D.content.photos = res.photos; pm.caps = {}; pm.order = null; render(); toast('บันทึกคำบรรยายและลำดับภาพแล้ว');
    });
  }
  function setAlbumCover(pid) {
    var a = findBy(C().albums, 'id', S.pm.id); if (!a) return;
    var item = clone(a); item.coverId = pid;
    api('saveItem', { kind: 'albums', item: item }, { loader: 'กำลังตั้งภาพปก' }, function (err, res) { if (err) { toast(err); return; } D.content.albums = res.albums; render(); toast('ตั้งเป็นภาพปกอัลบั้มแล้ว'); });
  }

  /* ---------- สไลด์ภาพปก (หน้าปกและประวัติ) ---------- */
  function coverManager() {
    var s = st(), list = (D.settings.coverSlides || []);
    var rows = list.map(function (x, i) {
      return '<div class="cs-row"><div class="cs-thumb">' + frImg(x.still || x.url, x.pos, '') + '</div><input class="inp" data-cs="' + i + '" value="' + esc(x.cap || '') + '" placeholder="คำบรรยายภาพ (ไม่บังคับ)" aria-label="คำบรรยายสไลด์ ' + (i + 2) + '">' +
        '<span class="row" style="gap:2px;flex-wrap:nowrap"><button class="btn icon sm" data-act="fr-edit" data-k="slide" data-id="' + esc(x.id) + '" aria-label="จุดโฟกัสและย่อขยาย สไลด์ ' + (i + 2) + '" title="จุดโฟกัส / ย่อ–ขยาย">' + ic('target', 15) + '</button><button class="btn icon sm" data-act="cs-mv" data-i="' + i + '" data-d="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="เลื่อนขึ้น">↑</button><button class="btn icon sm" data-act="cs-mv" data-i="' + i + '" data-d="1"' + (i === list.length - 1 ? ' disabled' : '') + ' aria-label="เลื่อนลง">↓</button><button class="btn icon sm danger" data-act="cs-del" data-i="' + i + '" aria-label="ลบสไลด์ ' + (i + 2) + '">' + ic('trash', 15) + '</button></span></div>';
    }).join('');
    return '<div class="card" style="display:flex;flex-direction:column;gap:12px;margin-top:16px"><div class="sec-h"><h3>สไลด์ภาพปกเพิ่มเติม (วนสลับ)</h3><span class="row"><label class="btn sm" for="cs-up">' + ic('upload', 15) + ' เพิ่มภาพ</label><input id="cs-up" type="file" accept="' + upAccept('cover') + '" multiple style="display:none"></span></div>' +
      '<p class="small muted">ภาพปกหลักด้านบนเป็นสไลด์แรก ตามด้วยรายการนี้ (สูงสุด 8 ภาพ) · เฟดสลับทุก ' + (+s.rotSec || 0) + ' วินาที ตั้งได้ที่หน้าตั้งค่า · หยุดเมื่อชี้เมาส์ค้าง · เพิ่ม ลบ เรียง และแก้คำบรรยายบันทึกทันที</p>' + (rows || '<p class="small muted">ยังไม่มีสไลด์เพิ่ม</p>') +
      '<div class="field"><label for="tl-lines">ข้อความใต้ชื่อ (บรรทัดละข้อความ ถ้ามีหลายบรรทัดจะวนสลับ)</label><textarea id="tl-lines" class="inp" rows="3" data-b="taglines">' + esc(((s.taglines || []).length ? s.taglines : [s.tagline || '']).join('\n')) + '</textarea></div></div>';
  }
  function saveSlides(list, msg) {
    api('saveSlides', { slides: list.map(function (x) { return { id: x.id, cap: x.cap || '' }; }) }, { loader: 'กำลังบันทึกสไลด์' }, function (err, res) {
      if (err) { toast(err); return; }
      D.settings = res.settings; if (S.draft) S.draft.s.coverSlides = res.settings.coverSlides; cachePublic(); render(); if (msg) toast(msg);
    });
  }
  function uploadSlides(files) {
    var list = Array.prototype.slice.call(files || []), room = 8 - (D.settings.coverSlides || []).length;
    if (room <= 0) { toast('สไลด์ภาพปกได้ไม่เกิน 8 ภาพ'); return; }
    if (list.length > room) { toast('เพิ่มได้อีก ' + room + ' ภาพ'); list = list.slice(0, room); }
    var bad = list.filter(function (f) { return upCheck('slide', f); });
    if (bad.length) { toast(upCheck('slide', bad[0]) + (bad.length > 1 ? ' (' + bad.length + ' ไฟล์)' : '')); list = list.filter(function (f) { return !upCheck('slide', f); }); if (!list.length) return; }
    stageImages(list, { k: 'slide', title: 'ตรวจสไลด์ภาพปกก่อนอัปโหลด', go: function (items) {
      (function next() {
        var it = items.shift(); if (!it) { render(); return; }
        doUpload('slide', it.file, { quiet: items.length > 0, caption: '', pos: it.pos }, function () { next(); });
      })();
    } });
  }


  /* =====================================================================
     เฟส 3: แฟ้ม PA (ปีละ 1 รอบ) · แบบข้อตกลง PA 1 · ID Plan — ผูกกับปีงบประมาณเดียวกัน
     ===================================================================== */
  var ROOMS = ['ห้องเรียนปฐมวัย', 'ห้องเรียนสายสามัญ', 'ห้องเรียนการศึกษาพิเศษ', 'ห้องเรียนสายวิชาชีพ', 'ห้องเรียนการศึกษานอกระบบ/ตามอัธยาศัย'];
  var RANKS = [['', 'ยังไม่มีวิทยฐานะ'], ['ชำนาญการ', 'ครูชำนาญการ'], ['ชำนาญการพิเศษ', 'ครูชำนาญการพิเศษ'], ['เชี่ยวชาญ', 'ครูเชี่ยวชาญ'], ['เชี่ยวชาญพิเศษ', 'ครูเชี่ยวชาญพิเศษ']];
  var OPINIONS = [['', 'ยังไม่มี'], ['เห็นชอบ', 'เห็นชอบ'], ['เห็นชอบ และให้ปรับปรุงตามข้อเสนอแนะ', 'เห็นชอบ และให้ปรับปรุง'], ['ไม่เห็นชอบ', 'ไม่เห็นชอบ']];
  var LOAD_T = [['promote', '1.2 งานส่งเสริมและสนับสนุนการจัดการเรียนรู้'], ['quality', '1.3 งานพัฒนาคุณภาพการจัดการศึกษาของสถานศึกษา'], ['policy', '1.4 งานตอบสนองนโยบายและจุดเน้น']];
  var DOC_ST = { draft: ['ร่าง', 'off'], sent: ['เสนอผู้บริหารแล้ว', 'warn'], approved: ['ผู้บริหารเห็นชอบ', 'good'], ready: ['พร้อมให้กรรมการประเมิน', 'good'] };
  var COMPS = [
    ['สมรรถนะหลัก', ['การมุ่งผลสัมฤทธิ์ในการปฏิบัติงาน', 'การบริการที่ดี', 'การพัฒนาตนเอง', 'การทำงานเป็นทีม', 'จริยธรรมและจรรยาบรรณในวิชาชีพครู']],
    ['สมรรถนะประจำสายงาน', ['การบริหารหลักสูตรและการจัดการเรียนรู้', 'การพัฒนาผู้เรียน', 'การบริหารจัดการชั้นเรียน', 'การวิเคราะห์ สังเคราะห์ และการวิจัยเพื่อพัฒนาผู้เรียน', 'ภาวะผู้นำครู', 'การสร้างความสัมพันธ์และความร่วมมือกับชุมชนเพื่อการจัดการเรียนรู้']]
  ];
  D.docs = {}; S.docsLoading = {}; S.openSide = { 1: true }; S.paTab = 'p1';

  function prog(p, cls) { return '<div class="prog ' + (cls || '') + '"><i style="width:' + Math.max(0, Math.min(100, p)) + '%"></i></div>'; }
  function sel(id, list, cur, attr) { return '<select id="' + id + '" class="inp"' + (attr || '') + '>' + list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join('') + '</select>'; }
  function docPill(s) { var d = DOC_ST[s] || DOC_ST.draft; return '<span class="pill ' + d[1] + '">' + d[0] + '</span>'; }
  function sumRows(rows) { return (rows || []).reduce(function (t, r) { return t + (+r[1] || 0); }, 0); }
  function loadTotal(a, ti) { return sumRows(a.teach[ti].rows) + sumRows(a.promote) + sumRows(a.quality) + sumRows(a.policy); }
  function txt(v, ph2) { return v ? esc(v) : '<span class="muted">' + (ph2 || '[ยังไม่ได้เขียน]') + '</span>'; }
  function filled(x) { return !!(x.task && x.out && x.kpi); }
  function rankName(r) { return r ? 'วิทยฐานะครู' + r : 'ยังไม่มีวิทยฐานะ'; }
  function getPath(o, path) { return path.split('.').reduce(function (x, k) { return x[isNaN(+k) ? k : +k]; }, o); }
  function setPath(o, path, v) { var p = path.split('.'), last = p.pop(), t = getPath(o, p.join('.') || ''); if (!p.length) t = o; t[isNaN(+last) ? last : +last] = v; }

  /* ---------- โหลดเอกสารของปีงบ (แยกฉบับแอดมิน/สาธารณะ) ---------- */
  function docMode() { return S.admin ? 'admin' : (S.com ? 'com' : 'pub'); }
  function docsOf(fy) { var d = D.docs[fy]; return d && d.mode === docMode() ? d : null; }
  function needDocs(fy) {
    var key = fy + docMode();
    if (docsOf(fy) || S.docsLoading[key]) return;
    if (S.com && fy === S.com.committee.fy) { comRefresh(); return; }
    S.docsLoading[key] = 1;
    api(S.admin ? 'adminYearDocs' : 'getYearDocs', { fy: fy }, { loader: false }, function (err, res) {
      S.docsLoading[key] = 0;
      if (err) { if (!S.docsErr) toast('โหลดเอกสารปีงบ ' + fy + ' ไม่สำเร็จ: ' + err); S.docsErr = err; return; }
      S.docsErr = ''; setDocs(res); if (S.fy === fy) render();
    });
  }
  function setDocs(res) { res.mode = docMode(); D.docs[res.fy] = res; S.agDraft = null; S.idpDraft = null; }
  function docsWait(r, title) {
    needDocs(S.fy);
    var body = '<div class="card" style="margin-top:16px;display:flex;flex-direction:column;gap:12px" aria-busy="true"><div class="sk" style="height:26px;width:40%"></div><div class="sk" style="height:14px;width:70%"></div><div class="sk" style="height:120px"></div>' +
      (S.docsErr ? '<div class="err">โหลดไม่สำเร็จ: ' + esc(S.docsErr) + ' <button class="btn sm" data-act="docs-retry">ลองใหม่</button></div>' : '<span class="small muted">กำลังโหลด' + esc(title) + ' ปีงบประมาณ ' + S.fy + '</span>') + '</div>';
    return r.indexOf('admin') === 0 ? adminShell(r, title + ' ปีงบประมาณ ' + S.fy, 'กำลังโหลดข้อมูลจาก Google Sheets', '', body) : pub('pa', docStrip(r) + body);
  }
  function hiddenDoc(r, d, what) {
    if (d.hidden) return pub('pa', docStrip(r) + '<div class="card empty" style="margin-top:16px">' + ic('lock', 18) + ' ' + what + 'ปีงบประมาณ ' + S.fy + ' ไม่ได้เปิดเผยต่อสาธารณะ</div>');
    return pub('pa', docStrip(r) + '<div class="card empty" style="margin-top:16px">' + ic('lock', 18) + ' ' + what + 'ปีงบประมาณ ' + S.fy + ' เปิดดูได้เฉพาะคณะกรรมการประเมิน</div>');
  }

  /* ---------- แถบเอกสารของปีงบเดียวกัน ---------- */
  function docStrip(cur) {
    var d = docsOf(S.fy) || {}, a = d.agree || {}, p = d.pa || {}, i = d.idp || {}, g = fyRange(S.fy);
    function step(id, n, t, sub, pill, href) {
      return '<a class="ds-step' + (cur === id ? ' on' : '') + '" href="#' + href + '"' + (cur === id ? ' aria-current="page"' : '') + '><span class="ds-n">' + n + '</span><span class="ds-t"><b>' + t + '</b><span class="small muted">' + sub + '</span></span>' + pill + '</a>';
    }
    function st2(x) { return x.locked || x.hidden ? '<span class="pill off">' + ic('lock', 12) + '</span>' : (x.status ? docPill(x.status) : ''); }
    var ad = S.admin ? 'admin-' : '';
    return '<nav class="doc-strip" aria-label="เอกสารประจำปีงบประมาณ ' + S.fy + '"><div class="ds-h">' + ic('cal', 16) + ' เอกสารประจำปีงบประมาณ <b>' + S.fy + '</b><span class="small muted">' + fd(g[0]) + ' – ' + fd(g[1]) + ' · เปลี่ยนปีได้จากปุ่มปีงบด้านบน</span></div><div class="ds-row' + (booksOfFy(S.fy).length || S.admin ? ' n4' : '') + '">' +
      step('agreement', 1, 'ข้อตกลง PA', 'จัดทำต้นปีงบ · ภาระงานและเป้าหมาย', st2(a), ad + 'agreement') +
      step('pa', 2, 'แฟ้ม PA', 'ผลการพัฒนางาน · ประเมินปีละ 1 ครั้ง', st2(p), ad + 'pa') +
      step('idplan', 3, 'ID Plan', 'แผนพัฒนาตนเองรายบุคคล', st2(i), ad + 'idplan') +
      (function () { var n = booksOfFy(S.fy).length; return n || S.admin ? step('books', 4, 'เล่ม PDF', n ? n + ' เล่ม · เปิดอ่าน/ดาวน์โหลด' : 'ยังไม่มีเล่ม · เพิ่มได้ที่หลังบ้าน', '', S.admin ? 'admin-books' : 'books-' + S.fy) : ''; })() + '</div></nav>';
  }
  function statusFlow(s) {
    var steps = [['draft', 'ร่าง'], ['sent', 'เสนอผู้บริหาร'], ['approved', 'ผู้บริหารเห็นชอบ']], idx = ['draft', 'sent', 'approved'].indexOf(s);
    return '<ol class="flow">' + steps.map(function (x, i) { return '<li class="' + (i < idx ? 'done' : (i === idx ? 'now' : '')) + '"><span>' + (i < idx ? ic('check', 13) : (i + 1)) + '</span>' + x[1] + '</li>'; }).join('') + '</ol>';
  }

  /* ---------- หลักฐานที่ผูกตัวชี้วัด (จากคลังผลงาน วิดีโอ รางวัล ระบบ) ---------- */
  function evidenceOf(code, fy) {
    var c = C(), out = [];
    c.works.forEach(function (w) { if (shown(w) && w.ind.indexOf(code) > -1 && inFy(w.date, fy)) out.push({ t: 'work', id: w.id, title: w.title, icon: (CATS[w.cat] || CATS.media).icon, can: canOpen(w) }); });
    c.videos.forEach(function (v) { if (shown(v) && v.ind.indexOf(code) > -1 && (v.fy ? v.fy === fy : inFy(v.date, fy))) out.push({ t: 'video', id: v.id, title: v.title, icon: 'video', can: canOpen(v) }); });
    c.awards.forEach(function (a) { if (shown(a) && a.ind.indexOf(code) > -1 && inFy(a.date, fy)) out.push({ t: 'award', id: a.id, title: a.title, icon: 'award', can: canOpen(a) }); });
    c.systems.forEach(function (s) { if (shown(s) && s.ind.indexOf(code) > -1) out.push({ t: 'system', id: s.id, title: s.name, icon: 'code', can: true }); });
    return out;
  }
  function evButtons(list) {
    return list.map(function (e) {
      var act = e.t === 'system' ? 'href="#systems"' : 'data-act="open-' + e.t + '" data-id="' + e.id + '"';
      return (e.t === 'system' ? '<a ' : '<button ') + act + ' class="' + (e.can ? '' : 'locked') + '">' + ic(e.can ? e.icon : 'lock', 14) + ' ' + esc(e.title.length > 40 ? e.title.slice(0, 40) + '…' : e.title) + (e.t === 'system' ? '</a>' : '</button>');
    }).join('');
  }
  function indPhotos(x) {
    if (!x.photos || !x.photos.length) return '';
    return '<div class="ph-label">' + ic('image', 14) + ' ภาพประกอบ ' + x.photos.length + '/6</div><div class="ind-photos">' + x.photos.map(function (p, i) {
      return '<button data-act="open-indphoto" data-k="' + x.code + '" data-i="' + i + '" aria-label="ดูภาพ ' + esc(p.cap || x.code + ' ภาพที่ ' + (i + 1)) + '">' + ph(hueOf(x.code + i), 'image', p.cap, '', p.url, p.pos) + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- หน้าสาธารณะ: แฟ้ม PA ---------- */
  function pPA() {
    var d = docsOf(S.fy); if (!d) return docsWait('pa', 'แฟ้ม PA');
    if (d.pa.hidden || d.pa.locked) return hiddenDoc('pa', d.pa, 'แฟ้ม PA ');
    var st2 = st(), pa = d.pa, ag = d.agree && d.agree.teach ? d.agree : null, g = fyRange(S.fy);
    var tabs = '<div class="tabs" role="tablist">' + [['p1', 'ส่วนที่ 1 งานตามมาตรฐานตำแหน่ง'], ['p2', 'ส่วนที่ 2 ประเด็นท้าทาย'], ['video', 'วิดีโอการสอน'], ['sum', 'สรุปหลักฐาน']].map(function (t) {
      return '<button role="tab" aria-selected="' + (S.paTab === t[0]) + '" data-act="pa-tab" data-k="' + t[0] + '" class="' + (S.paTab === t[0] ? 'on' : '') + '">' + t[1] + '</button>';
    }).join('') + '</div>';
    var body = '';
    if (S.paTab === 'p1') {
      body = [1, 2, 3].map(function (sd) {
        var inds = pa.ind.filter(function (x) { return indSide(x.code) === sd; });
        var rows = inds.map(function (x) {
          var ev = evButtons(evidenceOf(x.code, S.fy));
          return '<div class="indi"><span class="code">' + x.code + '</span><div><div class="nm">' + esc(indName(x.code)) + '</div>' + agLinkHtml(S.fy, x.code) +
            '<div class="tri"><div><b>งาน (Tasks)</b>' + txt(x.task) + '</div><div><b>ผลลัพธ์ (Outcomes)</b>' + txt(x.out) + '</div><div><b>ตัวชี้วัด (Indicators)</b>' + txt(x.kpi) + '</div></div>' +
            indPhotos(x) + '<div class="evid"><span class="small muted">หลักฐาน:</span>' + (ev || '<span class="small muted">ยังไม่มี</span>') + '</div></div></div>';
        }).join('');
        return '<div class="side-block ' + (S.openSide[sd] ? 'open' : '') + '"><button class="side-h" data-act="toggle-side" data-k="' + sd + '" aria-expanded="' + (S.openSide[sd] ? 'true' : 'false') + '"><span class="no">' + sd + '</span><span class="tt">' + SIDES[sd] + '</span><span class="small muted">' + inds.length + ' ตัวชี้วัด</span><span class="chev">' + ic('chev', 18) + '</span></button><div class="side-body">' + rows + '</div></div>';
      }).join('');
    } else if (S.paTab === 'p2') {
      var c = pa.challenge;
      body = '<div class="card" style="display:flex;flex-direction:column;gap:14px"><div><span class="eyebrow">ประเด็นท้าทาย</span><h2 style="margin-top:4px">' + txt(c.title) + '</h2></div>' +
        '<div><h4>1. สภาพปัญหาของผู้เรียนและการจัดการเรียนรู้</h4><p class="muted" style="white-space:pre-line">' + txt(c.problem) + '</p></div>' +
        '<div><h4>2. วิธีการดำเนินการให้บรรลุผล</h4>' + (c.steps.length ? '<ol class="steps">' + c.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' : '<p class="muted">[ยังไม่ได้เขียน]</p>') + '</div>' +
        '<div class="grid2"><div class="note"><b>3.1 ผลลัพธ์เชิงปริมาณ</b><br>' + txt(c.quant) + '</div><div class="note"><b>3.2 ผลลัพธ์เชิงคุณภาพ</b><br>' + txt(c.qual) + '</div></div>' +
        '<div class="row" style="align-items:flex-start"><span class="pill ' + (c.result ? 'good' : 'off') + '">ผลที่เกิดขึ้นจริง</span><span style="flex:1;white-space:pre-line">' + txt(c.result, 'ยังไม่สรุปผล') + '</span></div></div>';
    } else if (S.paTab === 'video') {
      var pv = C().videos.filter(function (v) { return shown(v) && (v.fy ? v.fy === S.fy : inFy(v.date, S.fy)) && (v.pa || v.type === 'pa'); });
      body = '<p class="muted">คลิปที่ตั้งว่า "ใช้ประกอบการประเมิน PA" ของปีงบ ' + S.fy + '</p>' + (pv.length ? '<div class="grid3">' + pv.map(videoCard).join('') + '</div>' : '<div class="card empty">ยังไม่มีวิดีโอประกอบ PA ของปีงบนี้</div>');
    } else {
      body = '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>ตัวชี้วัด</th><th class="r">ภาพ</th><th class="r">หลักฐาน</th><th>ความครบ</th></tr></thead><tbody>' + pa.ind.map(function (x) {
        var n = evidenceOf(x.code, S.fy).length;
        return '<tr><td><b>' + x.code + '</b> ' + esc(indName(x.code)) + '</td><td class="r num">' + x.photos.length + '/6</td><td class="r num">' + n + '</td><td>' + (filled(x) ? '<span class="pill good">เขียนครบ</span>' : '<span class="pill off">ยังไม่ครบ</span>') + (n ? '' : ' <span class="pill warn">ไม่มีหลักฐาน</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    }
    var load = ag ? loadTotal(ag, 0) + ' / ' + loadTotal(ag, 1) : '-';
    return pub('pa', docStrip('pa') +
      '<div class="card raised" style="margin-top:16px"><div class="pa-head"><div><span class="eyebrow">ผลการพัฒนางานตามข้อตกลง (PA)</span><h1 style="margin-top:4px">ปีงบประมาณ ' + S.fy + '</h1><p class="muted">รอบการประเมิน ' + fd(g[0]) + ' – ' + fd(g[1]) + ' · ประเมินปีละ 1 ครั้ง</p></div><div class="row">' + docPill(pa.status) + '<a class="btn" href="#present">' + ic('slides', 16) + ' โหมดนำเสนอ</a><a class="btn" href="#report">' + ic('print', 16) + ' รายงาน PDF</a>' + (S.admin ? '<a class="btn primary" href="#admin-pa">' + ic('edit', 16) + ' แก้ไขแฟ้ม</a>' : '') + '</div></div>' +
      '<div class="kv"><div>ชื่อ<b>' + esc(st2.name) + '</b></div><div>ตำแหน่ง<b>' + esc(st2.position) + '</b></div><div>กลุ่มสาระ<b>' + blank(st2.subject) + '</b></div><div>ภาระงาน (ภาค 2 / ภาค 1)<b class="num">' + load + ' ชม./สัปดาห์</b></div></div></div>' +
      '<section class="sec">' + tabs + '<div style="display:flex;flex-direction:column;gap:12px">' + body + '</div></section>');
  }
  function indSide(code) { return +code.charAt(0); }

  /* ---------- หน้าสาธารณะ: แบบข้อตกลง ---------- */
  function agreeDoc(d) {
    var a = d.agree, s = st(), pa = d.pa.ind ? d.pa : null, g = fyRange(d.fy);
    function rowsTbl(rows) { return rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td class="r num">' + r[1] + '</td></tr>'; }).join(''); }
    var teach = a.teach.map(function (tm) { return '<div><b class="small">ภาคเรียนที่ ' + esc(tm.term) + '</b><table class="tbl doc-tbl"><tbody>' + (tm.rows.length ? rowsTbl(tm.rows) : '<tr><td class="muted">-</td><td></td></tr>') + '<tr class="sum"><td>รวม</td><td class="r num">' + sumRows(tm.rows) + '</td></tr></tbody></table></div>'; }).join('');
    var others = LOAD_T.map(function (L) { return '<div><b class="small">' + L[1] + '</b><table class="tbl doc-tbl"><tbody>' + (a[L[0]].length ? rowsTbl(a[L[0]]) : '<tr><td class="muted">-</td><td></td></tr>') + '<tr class="sum"><td>รวม</td><td class="r num">' + sumRows(a[L[0]]) + '</td></tr></tbody></table></div>'; }).join('');
    var totals = a.teach.map(function (tm, i) { return '<div class="kpi"><span class="l">รวมภาระงาน ภาคเรียนที่ ' + esc(tm.term) + '</span><span class="v">' + loadTotal(a, i) + ' <small style="font-size:14px" class="muted">ชม./สัปดาห์</small></span></div>'; }).join('');
    var part1 = pa ? [1, 2, 3].map(function (sd) {
      return '<tr class="side-row"><td colspan="4">ด้านที่ ' + sd + ' ' + SIDES[sd] + '</td></tr>' + pa.ind.filter(function (x) { return indSide(x.code) === sd; }).map(function (x) {
        return '<tr><td><b>' + x.code + '</b> ' + esc(indName(x.code)) + '</td><td>' + txt(x.task, '-') + '</td><td>' + txt(x.out, '-') + '</td><td>' + txt(x.kpi, '-') + '</td></tr>';
      }).join('');
    }).join('') : '<tr><td colspan="4" class="muted">แฟ้ม PA ของปีนี้ไม่ได้เปิดเผย</td></tr>';
    var c = pa ? pa.challenge : { title: '', problem: '', steps: [], quant: '', qual: '' };
    return '<article class="card doc printable"><header class="doc-h">' + seal('doc-seal') + '<div><span class="eyebrow">แบบ PA 1</span><h1>แบบข้อตกลงในการพัฒนางาน (PA)</h1><p>สำหรับข้าราชการครูและบุคลากรทางการศึกษา ตำแหน่ง' + esc(s.position) + ' (' + rankName(a.rank) + ')<br>ประจำปีงบประมาณ พ.ศ. ' + d.fy + ' ระหว่างวันที่ ' + fd(g[0]) + ' ถึงวันที่ ' + fd(g[1]) + '</p></div>' + docPill(a.status) + '</header>' +
      '<section><h3>ผู้จัดทำข้อตกลง</h3><dl class="kvlist"><dt>ชื่อ–สกุล</dt><dd>' + esc(s.name) + '</dd><dt>ตำแหน่ง</dt><dd>' + esc(s.position) + ' · ' + rankName(a.rank) + '</dd><dt>สถานศึกษา</dt><dd>' + esc(s.school) + ' สังกัด ' + esc(s.area) + '</dd><dt>อัตราเงินเดือน</dt><dd class="muted">ไม่แสดงในหน้าเว็บ</dd></dl>' +
        '<div class="rooms">' + ROOMS.map(function (r) { return '<span class="room' + (a.room === r ? ' on' : '') + '">' + ic(a.room === r ? 'check' : 'x', 13) + ' ' + r + '</span>'; }).join('') + '</div></section>' +
      '<section><h3>ส่วนที่ 1 ข้อตกลงในการพัฒนางานตามมาตรฐานตำแหน่ง</h3><h4>1. ภาระงาน</h4><p class="small muted">1.1 ชั่วโมงสอนตามตารางสอน (ชั่วโมง/สัปดาห์)</p><div class="grid2" style="align-items:start">' + teach + '</div><div class="grid3" style="align-items:start;margin-top:12px">' + others + '</div><div class="grid2" style="margin-top:12px">' + totals + '</div>' +
        agStdDoc(a, part1) + '</section>' +
      '<section><h3>ส่วนที่ 2 ข้อตกลงในการพัฒนางานที่เป็นประเด็นท้าทายในการพัฒนาผลลัพธ์การเรียนรู้ของผู้เรียน</h3><p><b>ประเด็นท้าทาย</b> ' + txt(c.title, '-') + '</p><p style="white-space:pre-line"><b>1. สภาพปัญหา</b> ' + txt(c.problem, '-') + '</p><p><b>2. วิธีการดำเนินการให้บรรลุผล</b></p>' + (c.steps.length ? '<ol>' + c.steps.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' : '<p class="muted">-</p>') +
        '<p><b>3. ผลลัพธ์การพัฒนาที่คาดหวัง</b></p><div class="grid2"><div class="note"><b>3.1 เชิงปริมาณ</b><br>' + txt(c.quant, '-') + '</div><div class="note"><b>3.2 เชิงคุณภาพ</b><br>' + txt(c.qual, '-') + '</div></div></section>' +
      '<section class="sign-row"><div><span class="small muted">ผู้จัดทำข้อตกลง</span><div class="sig-line"></div><b>(' + esc(s.name) + ')</b><span class="small">ตำแหน่ง ' + esc(s.position) + '</span><span class="small muted">' + (a.signedAt ? 'วันที่ ' + fd(a.signedAt) : 'วันที่ ........................') + '</span></div>' +
        '<div><span class="small muted">ความเห็นของผู้บริหารสถานศึกษา</span><div class="opinion">' + (a.opinion ? ic(a.opinion === 'ไม่เห็นชอบ' ? 'x' : 'check', 15) + ' ' + esc(a.opinion) + (a.note ? ' · ' + esc(a.note) : '') : '<span class="muted">☐ เห็นชอบ ☐ ไม่เห็นชอบ</span>') + '</div><div class="sig-line"></div><b>(' + (a.approver ? esc(a.approver) : '..................................................') + ')</b><span class="small">' + esc(a.approverPos || 'ผู้อำนวยการสถานศึกษา') + '</span><span class="small muted">' + (a.approvedAt ? 'วันที่ ' + fd(a.approvedAt) : 'วันที่ ........................') + '</span></div></section></article>';
  }
  function pAgreement() {
    var d = docsOf(S.fy); if (!d) return docsWait('agreement', 'ข้อตกลง PA');
    if (d.agree.hidden || d.agree.locked) return hiddenDoc('agreement', d.agree, 'ข้อตกลง PA ');
    return pub('pa', docStrip('agreement') +
      '<div class="row" style="justify-content:space-between;margin:16px 0 10px"><div><h1 style="font-size:24px">ข้อตกลงในการพัฒนางาน ปีงบประมาณ ' + S.fy + '</h1><p class="muted small">จัดทำและเสนอผู้บริหารต้นปีงบประมาณ · ส่วนที่ 2 ใช้ข้อความชุดเดียวกับแฟ้ม PA · งานแต่ละข้อผูกกับตัวชี้วัดที่ใช้ประเมิน</p></div><div class="row"><button class="btn" data-act="print">' + ic('print', 16) + ' พิมพ์ / บันทึก PDF</button>' + (S.admin ? '<a class="btn primary" href="#admin-agreement">' + ic('edit', 16) + ' แก้ไข</a>' : '') + '</div></div>' + agreeDoc(d));
  }

  /* ---------- หน้าสาธารณะ: ID Plan ---------- */
  function idpScores(d) {
    return COMPS.map(function (gr, gi) {
      return '<div style="display:flex;flex-direction:column;gap:8px"><b class="small">' + gr[0] + '</b>' + gr[1].map(function (n, i) {
        var v = d.scores[gi][i];
        return '<div class="sc-show"><span class="small">' + esc(n) + '</span><span class="row" style="gap:8px;flex-wrap:nowrap"><span style="flex:1;min-width:80px">' + prog(v / 5 * 100, v >= 4 ? 'good' : '') + '</span><b class="num">' + (v || '-') + '</b></span></div>';
      }).join('') + '</div>';
    }).join('');
  }
  function pIdplan() {
    var dd = docsOf(S.fy); if (!dd) return docsWait('idplan', 'ID Plan');
    if (dd.idp.hidden || dd.idp.locked) return hiddenDoc('idplan', dd.idp, 'ID Plan ');
    var d = dd.idp, s = st(), hrs = fyHours(S.fy), hp = d.hoursTarget ? hrs / d.hoursTarget * 100 : 0;
    var trains = C().awards.filter(function (a) { return shown(a) && (a.type === 'training' || a.hours) && inFy(a.date, S.fy); }).sort(byDate);
    var goals = d.goals.map(function (g, i) {
      var p = Math.round(g.done / g.of * 100);
      return '<tr><td class="num">' + (i + 1) + '</td><td><b>' + txt(g.t, '-') + '</b><div class="small muted">' + esc(g.comp) + '</div></td><td>' + txt(g.how, '-') + '</td><td class="small" style="white-space:nowrap">' + txt(g.when, '-') + '</td><td>' + txt(g.target, '-') + '<div class="row small" style="gap:4px;margin-top:4px">' + indChips(g.ind) + '</div></td><td style="min-width:120px"><span class="small">' + g.done + '/' + g.of + ' ' + esc(g.unit) + ' · ' + p + '%</span>' + prog(p, p >= 100 ? 'good' : '') + '</td></tr>';
    }).join('');
    return pub('pa', docStrip('idplan') +
      '<div class="card raised" style="margin-top:16px"><div class="pa-head"><div><span class="eyebrow">Individual Development Plan</span><h1 style="margin-top:4px">แผนพัฒนาตนเองรายบุคคล (ID Plan)</h1><p class="muted">' + esc(d.label) + ' · ' + esc(s.name) + ' ตำแหน่ง ' + esc(s.position) + '</p></div><div class="row">' + docPill(d.status) + '<button class="btn" data-act="print">' + ic('print', 16) + ' พิมพ์</button>' + (S.admin ? '<a class="btn primary" href="#admin-idplan">' + ic('edit', 16) + ' แก้ไข</a>' : '') + '</div></div></div>' +
      '<section class="sec"><div class="grid4"><div class="kpi"><span class="l">ชั่วโมงพัฒนาตนเอง</span><span class="v">' + hrs + '<small class="muted" style="font-size:15px"> / ' + d.hoursTarget + ' ชม.</small></span>' + prog(hp, hp >= 100 ? 'good' : '') + '</div><div class="kpi"><span class="l">เป้าหมายการพัฒนา</span><span class="v">' + d.goals.filter(function (g) { return g.done >= g.of; }).length + ' / ' + d.goals.length + ' สำเร็จ</span></div><div class="kpi"><span class="l">การอบรมในปีงบนี้</span><span class="v">' + trains.length + ' รายการ</span></div><div class="kpi"><span class="l">สมรรถนะที่ประเมินตนเอง</span><span class="v">11 ด้าน</span></div></div></section>' +
      '<section class="sec"><div class="stat-grid"><div class="card"><h3>1. ประเมินตนเองตามสมรรถนะ</h3><div class="sub small muted" style="margin-bottom:10px">ระดับ 1–5 · 5 = ปฏิบัติได้ดีเยี่ยม</div><div style="display:flex;flex-direction:column;gap:16px">' + idpScores(d) + '</div></div>' +
      '<div style="display:flex;flex-direction:column;gap:14px"><div class="card"><h3>2. จุดเด่น</h3><p style="margin-top:6px;white-space:pre-line">' + txt(d.strengths, '-') + '</p></div><div class="card"><h3>3. จุดที่ต้องพัฒนา</h3><p style="margin-top:6px;white-space:pre-line">' + txt(d.improve, '-') + '</p></div><div class="card"><h3>6. การนำผลการพัฒนาไปใช้</h3><p style="margin-top:6px;white-space:pre-line">' + txt(d.use, '-') + '</p></div></div></div></section>' +
      '<section class="sec"><div class="card"><h3 style="margin-bottom:8px">4–5. เป้าหมาย วิธีการ และระยะเวลาการพัฒนา</h3>' + (goals ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>#</th><th>เรื่องที่พัฒนา / สมรรถนะ</th><th>วิธีการพัฒนา</th><th>ช่วงเวลา</th><th>ผลที่คาดว่าจะได้รับ / ตัวชี้วัด PA</th><th>ความคืบหน้า</th></tr></thead><tbody>' + goals + '</tbody></table></div>' : '<p class="small muted">ยังไม่มีเป้าหมาย</p>') + '</div></section>' +
      '<section class="sec"><div class="card"><h3 style="margin-bottom:8px">การอบรมและพัฒนาที่นับชั่วโมงในปีงบนี้</h3>' + (trains.length ? '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>วันที่</th><th>หลักสูตร</th><th>หน่วยงาน</th><th class="r">ชม.</th></tr></thead><tbody>' + trains.map(function (a) { return '<tr><td class="num" style="white-space:nowrap">' + fd(a.date) + '</td><td><button class="lnk" data-act="open-award" data-id="' + a.id + '">' + esc(a.title) + '</button></td><td class="muted">' + blank(a.org) + '</td><td class="r num">' + (a.hours || '-') + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="small muted">ยังไม่มีการอบรมที่บันทึกในปีงบนี้ เพิ่มได้ที่เมนูรางวัล/อบรม</p>') + '</div></section>');
  }

  /* ---------- หลังบ้าน: แฟ้ม PA ---------- */
  function aPA() {
    var d = docsOf(S.fy); if (!d) return docsWait('admin-pa', 'แฟ้ม PA');
    var pa = d.pa, nFill = pa.ind.filter(filled).length, nPh = pa.ind.reduce(function (t, x) { return t + x.photos.length; }, 0), c = pa.challenge;
    var cards = pa.ind.map(function (x) {
      var n = evidenceOf(x.code, S.fy).length, slots = '';
      for (var i = 0; i < 6; i++) {
        var p = x.photos[i];
        if (p) slots += '<div class="slot"><div class="ph" style="--h:' + hueOf(x.code + i) + '">' + frImg(p.url, p.pos, p.cap) + '<button class="iph-f" data-act="fr-edit" data-k="indphoto" data-id="' + esc(p.id) + '" data-code="' + x.code + '" aria-label="จุดโฟกัสรูปที่ ' + (i + 1) + ' ตัวชี้วัด ' + x.code + '" title="จุดโฟกัส / ย่อ–ขยาย">' + ic('target', 13) + '</button><span class="slot-no">' + (i + 1) + '</span><button class="iph-x" data-act="ind-photo-del" data-k="' + x.code + '" data-i="' + i + '" aria-label="ลบรูปที่ ' + (i + 1) + ' ตัวชี้วัด ' + x.code + '">' + ic('x', 14) + '</button></div>' +
          '<input class="inp slot-cap" data-capk="' + x.code + '" data-capi="' + i + '" value="' + esc(p.cap) + '" placeholder="คำบรรยายภาพ" aria-label="คำบรรยายรูปที่ ' + (i + 1) + ' ตัวชี้วัด ' + x.code + '">' +
          '<span class="row" style="gap:2px"><button class="btn icon sm" data-act="ind-photo-mv" data-k="' + x.code + '" data-i="' + i + '" data-d="-1"' + (i === 0 ? ' disabled' : '') + ' aria-label="เลื่อนไปก่อนหน้า">' + ic('left', 13) + '</button><button class="btn icon sm" data-act="ind-photo-mv" data-k="' + x.code + '" data-i="' + i + '" data-d="1"' + (i === x.photos.length - 1 ? ' disabled' : '') + ' aria-label="เลื่อนไปถัดไป">' + ic('chev', 13) + '</button></span></div>';
        else slots += '<label class="slot empty" for="indup-' + x.code + '">' + ic('plus', 24) + '<span>เพิ่มรูป ช่องที่ ' + (i + 1) + '</span></label>';
      }
      return '<div class="card pa-card" id="pa-' + x.code.replace('.', '-') + '"><div class="pa-card-h"><span class="code">' + x.code + '</span><div style="flex:1;min-width:220px"><b>' + esc(indName(x.code)) + '</b><div class="small muted">' + (x.task ? esc(x.task.length > 120 ? x.task.slice(0, 120) + '…' : x.task) : '<span style="color:var(--warn)">ยังไม่ได้เขียนงาน ผลลัพธ์ ตัวชี้วัด</span>') + '</div></div>' +
        (filled(x) ? '<span class="pill good">เขียนครบ</span>' : '<span class="pill off">ยังไม่ครบ</span>') + agPill(x.code) + '<span class="pill ' + (n ? 'good' : 'warn') + '">หลักฐาน ' + n + ' ชิ้น</span><button class="btn sm" data-act="pa-edit" data-k="' + x.code + '">' + ic('edit', 15) + ' เขียนข้อความ</button></div>' +
        '<div class="ph-label">' + ic('image', 14) + ' ภาพประกอบ ' + x.photos.length + '/6 · กดช่องว่างเพื่อเพิ่ม เลือกหลายรูปพร้อมกันได้</div><div class="slots">' + slots + '</div><input type="file" id="indup-' + x.code + '" data-indup="' + x.code + '" accept="' + upAccept('paphoto') + '" multiple style="display:none"></div>';
    }).join('');
    var sideNav = '<div class="row" style="gap:4px">' + pa.ind.map(function (x) { return '<a class="chip ' + (filled(x) ? 'ind' : '') + '" href="javascript:void 0" data-act="pa-jump" data-k="' + x.code + '">' + x.code + '</a>'; }).join('') + '</div>';
    return adminShell('admin-pa', 'แฟ้ม PA ปีงบประมาณ ' + S.fy, 'งาน ผลลัพธ์ ตัวชี้วัด 15 ข้อ ภาพประกอบข้อละ 6 ช่อง และประเด็นท้าทาย · ดึงข้อความจากงานในข้อตกลง PA1 ที่ผูกไว้ได้',
      '<button class="btn" data-act="docs-copy" data-k="pa">' + ic('copy', 16) + ' คัดลอกข้อความจากปี ' + (S.fy - 1) + '</button><a class="btn" href="#pa">' + ic('eye', 16) + ' ดูแบบสาธารณะ</a>',
      docStrip('pa') +
      '<div class="grid4" style="margin-top:14px"><div class="kpi"><span class="l">เขียนข้อความครบ</span><span class="v">' + nFill + ' / 15</span>' + prog(nFill / 15 * 100, nFill === 15 ? 'good' : '') + '</div><div class="kpi"><span class="l">ภาพประกอบ</span><span class="v">' + nPh + ' / 90</span></div><div class="kpi"><span class="l">ประเด็นท้าทาย</span><span class="v" style="font-size:18px">' + (c.title ? 'เขียนแล้ว' : 'ยังไม่เขียน') + '</span></div>' +
        '<div class="kpi"><span class="l">สถานะแฟ้ม</span><span style="margin-top:6px">' + docPill(pa.status) + '</span><span>' + (pa.status === 'ready' ? '<button class="btn sm" data-act="pa-status" data-k="draft">กลับเป็นร่าง</button>' : '<button class="btn sm primary" data-act="pa-status" data-k="ready">' + ic('check', 14) + ' พร้อมให้ประเมิน</button>') + '</span></div></div>' +
      '<div class="card" style="margin-top:14px;display:flex;flex-direction:column;gap:8px"><div class="row" style="justify-content:space-between"><div><span class="eyebrow">ส่วนที่ 2</span><h3>ประเด็นท้าทาย: ' + txt(c.title) + '</h3></div><button class="btn primary" data-act="ch-edit">' + ic('edit', 16) + ' เขียนประเด็นท้าทาย</button></div><p class="small muted">วิธีดำเนินการ ' + c.steps.length + ' ขั้น · ผลที่เกิดขึ้นจริง: ' + (c.result ? 'สรุปแล้ว' : 'ยังไม่สรุป') + '</p></div>' +
      '<div class="card" style="margin-top:14px;padding:12px 14px"><span class="small muted">ไปที่ตัวชี้วัด</span> ' + sideNav + '</div>' +
      '<div style="display:flex;flex-direction:column;gap:14px;margin-top:14px">' + cards + '</div>');
  }
  function paIndForm(code) {
    var x = findBy(docsOf(S.fy).pa.ind, 'code', code); if (!x) return;
    var ev = evidenceOf(code, S.fy);
    openModal('ตัวชี้วัด ' + code + ' ' + esc(indName(code)),
      aiStrip('ind', code) + stdPullBox(code) + '<div class="field"><label for="pe-task">งาน (Tasks) ที่จะปฏิบัติ</label><textarea id="pe-task" class="inp" rows="4">' + esc(x.task) + '</textarea></div>' +
      '<div class="field"><label for="pe-out">ผลลัพธ์ (Outcomes) ที่คาดหวัง</label><textarea id="pe-out" class="inp" rows="3">' + esc(x.out) + '</textarea></div>' +
      '<div class="field"><label for="pe-kpi">ตัวชี้วัด (Indicators)</label><textarea id="pe-kpi" class="inp" rows="3">' + esc(x.kpi) + '</textarea></div>' +
      '<div class="note small">' + ic('folder', 14) + ' หลักฐานที่ผูกตัวชี้วัดนี้ในปีงบ ' + S.fy + ': ' + (ev.length ? ev.map(function (e) { return esc(e.title); }).join(' · ') : 'ยังไม่มี เพิ่มได้จากคลังผลงาน วิดีโอ รางวัล โดยติ๊กตัวชี้วัด ' + code) + '</div><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="pa-save" data-k="' + code + '">' + ic('check', 16) + ' บันทึก</button>', true);
  }
  function chForm() {
    var c = docsOf(S.fy).pa.challenge;
    openModal('ส่วนที่ 2 ประเด็นท้าทาย ปีงบ ' + S.fy,
      aiStrip('ch') + '<div class="field"><label for="ch-title">ประเด็นท้าทาย</label><input id="ch-title" class="inp" value="' + esc(c.title) + '"></div>' +
      '<div class="field"><label for="ch-problem">1. สภาพปัญหาของผู้เรียนและการจัดการเรียนรู้</label><textarea id="ch-problem" class="inp" rows="4">' + esc(c.problem) + '</textarea></div>' +
      '<div class="field"><label for="ch-steps">2. วิธีการดำเนินการให้บรรลุผล (บรรทัดละ 1 ขั้น)</label><textarea id="ch-steps" class="inp" rows="6">' + esc(c.steps.join('\n')) + '</textarea></div>' +
      '<div class="grid2"><div class="field"><label for="ch-quant">3.1 ผลลัพธ์เชิงปริมาณ</label><textarea id="ch-quant" class="inp" rows="3">' + esc(c.quant) + '</textarea></div><div class="field"><label for="ch-qual">3.2 ผลลัพธ์เชิงคุณภาพ</label><textarea id="ch-qual" class="inp" rows="3">' + esc(c.qual) + '</textarea></div></div>' +
      '<div class="field"><label for="ch-result">ผลที่เกิดขึ้นจริง (เขียนตอนสรุปผลปลายปี)</label><textarea id="ch-result" class="inp" rows="3">' + esc(c.result) + '</textarea></div><div id="f-err"></div>',
      '<button class="btn" data-act="close-modal">ยกเลิก</button><button class="btn primary" data-act="ch-save">' + ic('check', 16) + ' บันทึก</button>', true);
  }
  function savePAPart(data, msg, btn) {
    data.fy = S.fy;
    if (btn) busy(btn, true);
    api('savePA', data, { loader: 'กำลังบันทึกแฟ้ม PA' }, function (err, res) {
      if (btn) busy(btn, false);
      if (err) { formErr(err); return; }
      setDocs(res); closeModal(); render(); toast(msg || 'บันทึกแล้ว');
    });
  }
  function uploadIndPhotos(code, files) {
    var x = findBy(docsOf(S.fy).pa.ind, 'code', code), room = 6 - x.photos.length;
    var gifOk = upc('paphoto').gif, list = Array.prototype.slice.call(files || []).filter(function (f) { return (gifOk ? /^image\/(jpeg|png|webp|gif)$/ : /^image\/(jpeg|png|webp)$/).test(f.type); });
    if (!list.length) { toast('รองรับเฉพาะ JPG PNG WebP' + (gifOk ? ' และ GIF' : '')); return; }
    if (room <= 0) { toast('ตัวชี้วัด ' + code + ' มีภาพครบ 6 ภาพแล้ว'); return; }
    if (list.length > room) { toast('เพิ่มได้อีก ' + room + ' ภาพ ระบบจะใช้ ' + room + ' ภาพแรก'); list = list.slice(0, room); }
    stageImages(list, { k: 'indphoto', title: 'ตรวจภาพประกอบตัวชี้วัด ' + code + ' ก่อนอัปโหลด', go: function (items) { uploadIndPhotosGo(code, items); } });
  }
  function uploadIndPhotosGo(code, items) {
    var list = items.slice();
    var total = list.length, done = 0, fy = S.fy, ppc = upc('paphoto');
    showProgress('กำลังอัปโหลดภาพประกอบตัวชี้วัด ' + code);
    (function step() {
      var itm = list.shift(), f = itm && itm.file;
      if (!f) { hideLoader(true); render(); toast('เพิ่มภาพประกอบ ' + done + ' ภาพ'); return; }
      setProgress(done / total * 100, 'ภาพที่ ' + (done + 1) + '/' + total + ' · ' + f.name);
      prepImage(f, ppc.px, ppc.px, false, function (err, img) {
        if (err) { toast(err); return step(); }
        if (img.size > ppc.mb * 1048576) { toast(f.name + ' ใหญ่เกิน ' + ppc.mb + ' MB'); return step(); }
        api('addIndPhoto', { fy: fy, code: code, mime: img.mime, b64: img.b64, name: f.name.replace(/\.[^.]+$/, ''), caption: '', pos: itm.pos, last: !list.length }, { loader: false, timeout: 120000 }, function (e2, res) {
          if (e2) { hideLoader(true); toast(e2); render(); return; }
          done++; var dd = docsOf(fy); if (dd) findBy(dd.pa.ind, 'code', code).photos = res.photos;
          setProgress(done / total * 100, 'อัปโหลดแล้ว ' + done + '/' + total); step();
        });
      }, upOpt(ppc));
    })();
  }
  function saveIndPhotos(code, photos, msg) {
    api('saveIndPhotos', { fy: S.fy, code: code, photos: photos.map(function (p) { return { id: p.id, cap: p.cap || '' }; }) }, { loader: 'กำลังบันทึกภาพ' }, function (err, res) {
      if (err) { toast(err); return; }
      findBy(docsOf(S.fy).pa.ind, 'code', code).photos = res.photos; render(); if (msg) toast(msg);
    });
  }

  /* ---------- หลังบ้าน: ข้อตกลง ---------- */
  function agDraft() { if (!S.agDraft || S.agDraft.fy !== S.fy) S.agDraft = { fy: S.fy, data: clone(docsOf(S.fy).agree), dirty: false }; return S.agDraft; }
  function rowsEditor(path, rows) {
    return rows.map(function (r, i) {
      return '<div class="ld-row"><input class="inp" data-ag="' + path + '.' + i + '.0" value="' + esc(r[0]) + '" aria-label="รายการ"><input class="inp num" type="number" min="0" max="40" step="0.5" data-ag="' + path + '.' + i + '.1" value="' + r[1] + '" aria-label="ชั่วโมงต่อสัปดาห์"><button class="btn icon sm danger" data-act="ag-del" data-k="' + path + '" data-i="' + i + '" aria-label="ลบแถว">' + ic('trash', 15) + '</button></div>';
    }).join('') + '<div class="row" style="justify-content:space-between"><button class="btn sm" data-act="ag-add" data-k="' + path + '">' + ic('plus', 14) + ' เพิ่มแถว</button><span class="small">รวม <b class="num" data-sum="' + path + '">' + sumRows(rows) + '</b> ชม./สัปดาห์</span></div>';
  }
  function docSaveBar(dirty, act) {
    return dirty ? '<div class="dirty-bar" role="status"><span>' + ic('edit', 16) + ' มีการแก้ไขที่ยังไม่บันทึก</span><span style="flex:1"></span><button class="btn sm" data-act="' + act + '-discard">ยกเลิกการแก้ไข</button><button class="btn sm primary" data-act="' + act + '-save">' + ic('check', 15) + ' บันทึก</button></div>' : '';
  }
  function aAgreement() {
    var dd = docsOf(S.fy); if (!dd) return docsWait('admin-agreement', 'ข้อตกลง PA');
    var dr = agDraft(), a = dr.data, nFill = dd.pa.ind.filter(filled).length;
    var teach = a.teach.map(function (tm, i) { return '<div class="card" style="display:flex;flex-direction:column;gap:8px"><h4>1.1 ชั่วโมงสอนตามตารางสอน ภาคเรียนที่ <input class="inp" data-ag="teach.' + i + '.term" value="' + esc(tm.term) + '" style="width:90px;display:inline-block;padding:3px 8px" aria-label="ภาคเรียน"></h4>' + rowsEditor('teach.' + i + '.rows', tm.rows) + '</div>'; }).join('');
    var others = LOAD_T.map(function (L) { return '<div class="card" style="display:flex;flex-direction:column;gap:8px"><h4>' + L[1] + '</h4>' + rowsEditor(L[0], a[L[0]]) + '</div>'; }).join('');
    var tot = a.teach.map(function (tm, i) { return '<div class="kpi"><span class="l">รวมภาระงาน ภาคเรียนที่ ' + esc(tm.term) + '</span><span class="v" data-total="' + i + '">' + loadTotal(a, i) + ' ชม./สัปดาห์</span></div>'; }).join('');
    var stBtns = (a.status === 'draft' ? '<button class="btn primary" data-act="ag-status" data-k="sent">' + ic('upload', 16) + ' ลงนามและเสนอผู้บริหาร</button>' : '') +
      (a.status === 'sent' ? '<button class="btn primary" data-act="ag-status" data-k="approved">' + ic('check', 16) + ' บันทึกว่าผู้บริหารเห็นชอบแล้ว</button><button class="btn" data-act="ag-status" data-k="draft">กลับไปแก้ไขร่าง</button>' : '') +
      (a.status === 'approved' ? '<button class="btn" data-act="ag-status" data-k="draft">' + ic('edit', 16) + ' เปิดแก้ไขใหม่ (ต้องเสนออีกครั้ง)</button>' : '');
    return adminShell('admin-agreement', 'ข้อตกลง PA ปีงบประมาณ ' + S.fy, 'แบบ PA 1 ที่ทำต้นปีงบ · ภาระงาน ประเภทห้องเรียน และการลงนาม',
      (a.isNew || dr.dirty ? '' : '') + '<button class="btn" data-act="docs-copy" data-k="agree">' + ic('copy', 16) + ' คัดลอกจากปี ' + (S.fy - 1) + '</button><a class="btn" href="#agreement">' + ic('eye', 16) + ' ดูหน้าเอกสาร</a><button class="btn primary" data-act="ag-save"' + (dr.dirty ? '' : ' disabled') + '>' + ic('check', 16) + ' บันทึก</button>',
      docStrip('agreement') +
      '<div class="card" style="display:flex;flex-direction:column;gap:12px;margin-top:14px"><div class="row" style="justify-content:space-between"><h3>สถานะเอกสาร</h3>' + docPill(a.status) + '</div>' + statusFlow(a.status) + '<div class="row">' + stBtns + '</div>' +
        '<div class="grid3"><div class="field"><label for="ag-rank">วิทยฐานะ</label>' + sel('ag-rank', RANKS, a.rank, ' data-ag="rank"') + '</div><div class="field"><label for="ag-room">ประเภทห้องเรียน</label>' + sel('ag-room', ROOMS.map(function (r) { return [r, r]; }), a.room, ' data-ag="room"') + '</div><div class="field"><label for="ag-signed">วันที่ลงนามผู้จัดทำ</label><input id="ag-signed" type="date" class="inp" data-ag="signedAt" value="' + a.signedAt + '"></div></div>' +
        '<div class="grid3"><div class="field"><label for="ag-apv">ชื่อผู้บริหาร</label><input id="ag-apv" class="inp" data-ag="approver" value="' + esc(a.approver) + '"></div><div class="field"><label for="ag-apvpos">ตำแหน่งผู้บริหาร</label><input id="ag-apvpos" class="inp" data-ag="approverPos" value="' + esc(a.approverPos) + '"></div><div class="field"><label for="ag-op">ความเห็นผู้บริหาร</label>' + sel('ag-op', OPINIONS, a.opinion, ' data-ag="opinion"') + '</div></div>' +
        '<div class="grid2"><div class="field"><label for="ag-apd">วันที่ผู้บริหารเห็นชอบ</label><input id="ag-apd" type="date" class="inp" data-ag="approvedAt" value="' + a.approvedAt + '"></div><div class="field"><label for="ag-note">ข้อเสนอแนะของผู้บริหาร (ถ้ามี)</label><input id="ag-note" class="inp" data-ag="note" value="' + esc(a.note) + '"></div></div></div>' +
      '<h3 style="margin:20px 0 10px">ส่วนที่ 1 ข้อ 1 ภาระงาน (ชั่วโมง/สัปดาห์)</h3><div class="grid2" style="align-items:start">' + teach + '</div><div class="grid3" style="align-items:start;margin-top:14px">' + others + '</div><div class="grid2" style="margin-top:14px">' + tot + '</div>' +
      agStdEditor(a) + '<div class="card" style="margin-top:16px;display:flex;flex-direction:column;gap:8px"><h3>ส่วนที่ 2 ประเด็นท้าทาย</h3><p class="small muted">ประเด็นท้าทายเขียนที่แฟ้ม PA ของปีนี้ที่เดียว เอกสารข้อตกลงจะดึงข้อความชุดเดียวกัน ไม่ต้องพิมพ์ซ้ำ</p><div class="row"><a class="btn" href="#admin-pa">' + ic('file', 16) + ' แก้ไขในแฟ้ม PA</a><span class="small muted">ตัวชี้วัด 15 ข้อในแฟ้ม PA เขียนครบ ' + nFill + ' ข้อ</span></div></div>' + docSaveBar(dr.dirty, 'ag'));
  }
  function saveAgree(status) {
    var dr = agDraft(), body = { fy: S.fy, kind: 'agree' };
    if (dr.dirty) body.data = dr.data;
    if (status) body.status = status;
    api('saveDoc', body, { loader: 'กำลังบันทึกข้อตกลง' }, function (err, res) {
      if (err) { toast(err); return; }
      setDocs(res); render(); toast(status ? 'สถานะข้อตกลง: ' + DOC_ST[status][0] : 'บันทึกข้อตกลงแล้ว');
    });
  }

  /* ---------- หลังบ้าน: ID Plan ---------- */
  function idpDraft() { if (!S.idpDraft || S.idpDraft.fy !== S.fy) S.idpDraft = { fy: S.fy, data: clone(docsOf(S.fy).idp), dirty: false }; return S.idpDraft; }
  function aIdplan() {
    var dd = docsOf(S.fy); if (!dd) return docsWait('admin-idplan', 'ID Plan');
    var dr = idpDraft(), d = dr.data, hrs = fyHours(S.fy);
    var scores = COMPS.map(function (gr, gi) {
      return '<div><b class="small">' + gr[0] + '</b>' + gr[1].map(function (n, i) {
        return '<div class="sc-row"><span>' + esc(n) + '</span><div class="seg sm" role="group" aria-label="' + esc(n) + '">' + [1, 2, 3, 4, 5].map(function (v) { return '<button type="button" data-act="idp-score" data-k="' + gi + '.' + i + '" data-v="' + v + '" class="' + (d.scores[gi][i] === v ? 'on' : '') + '" aria-pressed="' + (d.scores[gi][i] === v) + '">' + v + '</button>'; }).join('') + '</div></div>';
      }).join('') + '</div>';
    }).join('');
    var compOpts = []; COMPS.forEach(function (g) { g[1].forEach(function (n) { compOpts.push(n); }); });
    var goals = d.goals.map(function (g, i) {
      return '<div class="card idp-edit"><div class="row" style="justify-content:space-between"><span class="eyebrow">เป้าหมายที่ ' + (i + 1) + '</span><button class="btn icon sm danger" data-act="idp-del" data-i="' + i + '" aria-label="ลบเป้าหมายที่ ' + (i + 1) + '">' + ic('trash', 15) + '</button></div>' +
        '<div class="field"><label>เรื่องที่จะพัฒนา</label><input class="inp" data-idp="goals.' + i + '.t" value="' + esc(g.t) + '"></div>' +
        '<div class="grid2"><div class="field"><label>สมรรถนะที่พัฒนา</label><select class="inp" data-idp="goals.' + i + '.comp">' + compOpts.map(function (o) { return '<option' + (o === g.comp ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></div><div class="field"><label>ช่วงเวลา</label><input class="inp" data-idp="goals.' + i + '.when" value="' + esc(g.when) + '" placeholder="พ.ย. 69 – ก.พ. 70"></div></div>' +
        '<div class="field"><label>วิธีการพัฒนา</label><input class="inp" data-idp="goals.' + i + '.how" value="' + esc(g.how) + '"></div>' +
        '<div class="field"><label>ผลที่คาดว่าจะได้รับ</label><input class="inp" data-idp="goals.' + i + '.target" value="' + esc(g.target) + '"></div>' +
        '<div class="grid3"><div class="field"><label>ทำแล้ว</label><input class="inp num" type="number" min="0" data-idp="goals.' + i + '.done" value="' + g.done + '"></div><div class="field"><label>เป้าหมาย</label><input class="inp num" type="number" min="1" data-idp="goals.' + i + '.of" value="' + g.of + '"></div><div class="field"><label>หน่วย</label><input class="inp" data-idp="goals.' + i + '.unit" value="' + esc(g.unit) + '"></div></div>' +
        '<div class="field"><label>ผูกตัวชี้วัด PA</label><div class="row" style="gap:4px">' + IND_BASE.map(function (x) { var on = g.ind.indexOf(x.code) > -1; return '<button type="button" class="chip' + (on ? ' ind' : '') + '" style="cursor:pointer;border:1px solid var(--line)" data-act="idp-ind" data-i="' + i + '" data-k="' + x.code + '" aria-pressed="' + on + '" title="' + esc(x.name) + '">' + x.code + '</button>'; }).join('') + '</div></div></div>';
    }).join('');
    return adminShell('admin-idplan', 'ID Plan ปีงบประมาณ ' + S.fy, 'แผนพัฒนาตนเองรายบุคคล ผูกกับปีงบเดียวกับข้อตกลงและแฟ้ม PA',
      '<button class="btn" data-act="docs-copy" data-k="idp">' + ic('copy', 16) + ' คัดลอกจากปี ' + (S.fy - 1) + '</button><a class="btn" href="#idplan">' + ic('eye', 16) + ' ดูหน้าเอกสาร</a><button class="btn primary" data-act="idp-save"' + (dr.dirty ? '' : ' disabled') + '>' + ic('check', 16) + ' บันทึก</button>',
      docStrip('idplan') +
      '<div class="grid2" style="align-items:start;margin-top:14px"><div style="display:flex;flex-direction:column;gap:14px"><div class="card" style="display:flex;flex-direction:column;gap:10px"><div class="row" style="justify-content:space-between"><h3>ข้อมูลแผน</h3>' + docPill(d.status) + '</div>' +
        '<div class="grid2"><div class="field"><label for="idp-label">ชื่อช่วงเวลาที่แสดง</label><input id="idp-label" class="inp" data-idp="label" value="' + esc(d.label) + '"><span class="hint">เช่น ปีการศึกษา 2569 · ระบบยังจัดเก็บตามปีงบ ' + S.fy + '</span></div><div class="field"><label for="idp-st">สถานะ</label>' + sel('idp-st', [['draft', 'ร่าง'], ['sent', 'เสนอผู้บริหารแล้ว'], ['approved', 'ผู้บริหารเห็นชอบ']], d.status) + '</div></div>' +
        '<div class="field"><label for="idp-hrs">เป้าหมายชั่วโมงพัฒนาตนเอง</label><input id="idp-hrs" class="inp num" type="number" min="0" data-idp="hoursTarget" value="' + d.hoursTarget + '"><span class="hint">ตอนนี้นับได้ ' + hrs + ' ชม. จากรางวัล/อบรมและผลงานประเภทอบรมในปีงบนี้</span></div>' +
        '<div class="field"><label>จุดเด่น</label><textarea class="inp" data-idp="strengths">' + esc(d.strengths) + '</textarea></div><div class="field"><label>จุดที่ต้องพัฒนา</label><textarea class="inp" data-idp="improve">' + esc(d.improve) + '</textarea></div><div class="field"><label>การนำผลการพัฒนาไปใช้</label><textarea class="inp" data-idp="use">' + esc(d.use) + '</textarea></div></div>' +
        '<div class="card" style="display:flex;flex-direction:column;gap:10px"><h3>ประเมินตนเองตามสมรรถนะ (1–5)</h3>' + scores + '</div></div>' +
      '<div style="display:flex;flex-direction:column;gap:14px">' + (goals || '<div class="card empty">ยังไม่มีเป้าหมายการพัฒนา</div>') + '<button class="btn" data-act="idp-add">' + ic('plus', 16) + ' เพิ่มเป้าหมาย</button></div></div>' + docSaveBar(dr.dirty, 'idp'));
  }
  function saveIdp(status) {
    var dr = idpDraft(), body = { fy: S.fy, kind: 'idp' };
    if (dr.dirty) body.data = dr.data;
    if (status) body.status = status;
    api('saveDoc', body, { loader: 'กำลังบันทึก ID Plan' }, function (err, res) {
      if (err) { toast(err); return; }
      setDocs(res); render(); toast(status ? 'สถานะ ID Plan: ' + DOC_ST[status][0] : 'บันทึก ID Plan แล้ว');
    });
  }
  function markDocDirty(dr, act) {
    if (dr.dirty) return; dr.dirty = true;
    var b = document.querySelector('[data-act="' + act + '-save"]'); if (b) b.disabled = false;
    if (!document.querySelector('.dirty-bar')) { var w = document.createElement('div'); w.innerHTML = docSaveBar(true, act); document.querySelector('.amain').appendChild(w.firstChild); }
  }
  function copyPrev(kind) {
    var name = { pa: 'ข้อความในแฟ้ม PA (งาน ผลลัพธ์ ตัวชี้วัด และประเด็นท้าทาย ไม่รวมภาพ)', agree: 'ภาระงานและข้อมูลผู้บริหารในข้อตกลง', idp: 'ID Plan (ความคืบหน้าเริ่มที่ 0)' }[kind];
    confirmBox('คัดลอก' + name + ' จากปีงบ ' + (S.fy - 1) + ' มาเขียนทับปีงบ ' + S.fy + '?', 'คัดลอก', function () {
      api('copyPrevDocs', { fy: S.fy, kind: kind }, { loader: 'กำลังคัดลอก' }, function (err, res) { if (err) { toast(err); return; } setDocs(res); render(); toast('คัดลอกจากปีงบ ' + (S.fy - 1) + ' แล้ว'); });
    });
  }
