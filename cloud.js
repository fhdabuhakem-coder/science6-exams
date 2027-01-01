/* الحفظ السحابي: نسخة احتياطية كاملة (ملف JSON) + مزامنة Google Drive عبر OAuth. */
(function () {
  'use strict';
  var CFG = window.CONFIG || {};
  var CID = CFG.GOOGLE_CLIENT_ID || '';
  var SCOPE = 'https://www.googleapis.com/auth/drive.file';
  var FILE_NAME = 'science6-exams-backup.json';
  var gsi = null;

  if (CID) {
    var s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true; s.defer = true;
    document.head.appendChild(s);
  }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function snapshot() {
    var data = {};
    for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); data[k] = localStorage.getItem(k); }
    return JSON.stringify({ app: 'science6-exams', v: 1, at: new Date().toISOString(), data: data });
  }
  function restore(text) {
    var o = JSON.parse(text);
    if (!o || o.app !== 'science6-exams' || !o.data || typeof o.data !== 'object') throw new Error('bad');
    Object.keys(o.data).forEach(function (k) { try { localStorage.setItem(k, o.data[k]); } catch (e) {} });
  }

  function getToken(cb) {
    if (!CID) { cb(new Error('أضف GOOGLE_CLIENT_ID في config.js أولًا.')); return; }
    if (!window.google || !google.accounts) { cb(new Error('مكتبة Google غير محمّلة. تحقق من الاتصال ثم أعد المحاولة.')); return; }
    if (!gsi) {
      gsi = google.accounts.oauth2.initTokenClient({ client_id: CID, scope: SCOPE, callback: function (resp) { if (resp.error) cb(new Error(resp.error_description || resp.error)); else cb(null, resp.access_token); } });
    }
    gsi.requestAccessToken();
  }

  function driveList(token) {
    var q = encodeURIComponent("name = '" + FILE_NAME + "' and trashed = false");
    return fetch('https://www.googleapis.com/drive/v3/files?q=' + q + '&spaces=drive&fields=files(id,name)', { headers: { Authorization: 'Bearer ' + token } }).then(function (r) { if (!r.ok) throw new Error('تعذر الاتصال بـ Drive'); return r.json(); });
  }
  function driveSave(st) {
    getToken(function (err, token) {
      if (err) { st.textContent = 'تعذر تسجيل الدخول: ' + err.message; return; }
      var json = snapshot();
      driveList(token).then(function (list) {
        var f = list.files && list.files[0];
        if (f) return fetch('https://www.googleapis.com/upload/drive/v3/files/' + f.id + '?uploadType=media', { method: 'PATCH', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: json });
        var fd = new FormData();
        fd.append('metadata', new Blob([JSON.stringify({ name: FILE_NAME, mimeType: 'application/json' })], { type: 'application/json' }));
        fd.append('file', new Blob([json], { type: 'application/json' }));
        return fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', { method: 'POST', headers: { Authorization: 'Bearer ' + token }, body: fd });
      }).then(function (r) { if (!r.ok) throw new Error('فشل الحفظ'); return r.json(); })
        .then(function () { st.textContent = 'تم الحفظ في Google Drive (' + new Date().toLocaleTimeString('ar') + ').'; })
        .catch(function (e) { st.textContent = 'تعذر الحفظ: ' + e.message; });
    });
  }
  function driveLoad(st) {
    getToken(function (err, token) {
      if (err) { st.textContent = 'تعذر تسجيل الدخول: ' + err.message; return; }
      driveList(token).then(function (list) {
        var f = list.files && list.files[0];
        if (!f) throw new Error('لا توجد نسخة محفوظة في Drive بعد.');
        return fetch('https://www.googleapis.com/drive/v3/files/' + f.id + '?alt=media', { headers: { Authorization: 'Bearer ' + token } });
      }).then(function (r) { if (!r.ok) throw new Error('تعذر القراءة'); return r.text(); })
        .then(function (txt) { restore(txt); st.textContent = 'تم الاسترجاع. أعد تحميل الصفحة لعرض البيانات.'; })
        .catch(function (e) { st.textContent = 'تعذر الاسترجاع: ' + e.message; });
    });
  }

  function exportFile(st) {
    try {
      var a = document.createElement('a');
      a.href = 'data:application/json;charset=utf-8,' + encodeURIComponent(snapshot());
      a.download = FILE_NAME;
      document.body.appendChild(a); a.click(); a.remove();
      st.textContent = 'تم تنزيل نسخة احتياطية كاملة.';
    } catch (e) { st.textContent = 'تعذر التنزيل.'; }
  }
  function importFile(st) {
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json,.json';
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () { try { restore(r.result); st.textContent = 'تم الاسترجاع. أعد تحميل الصفحة.'; } catch (e) { st.textContent = 'ملف غير صالح.'; } };
      r.readAsText(f, 'utf-8');
    };
    inp.click();
  }

  function mount(root) {
    if (!root) return;
    var html = '<div class="muted">' + (CID ? '' : 'للحفظ في Google Drive: أضف <code dir="ltr">GOOGLE_CLIENT_ID</code> في ملف <code dir="ltr">config.js</code> ثم أعد النشر (راجع تعليمات الإعداد). النسخة الاحتياطية بالملف تعمل الآن.') + '</div>';
    html += '<div class="row" style="margin-top:8px">';
    if (CID) html += '<button class="btn sm" data-cloud="signin">تسجيل الدخول بحساب Google</button><button class="btn sm" data-cloud="save">حفظ في Drive</button><button class="btn alt sm" data-cloud="load">استرجاع من Drive</button>';
    html += '<button class="btn alt sm" data-cloud="export">تنزيل نسخة (ملف)</button><button class="btn alt sm" data-cloud="import">استيراد نسخة (ملف)</button></div>';
    html += '<div id="cloud-msg" class="muted" role="status"></div>';
    root.innerHTML = html;
    root.querySelectorAll('[data-cloud]').forEach(function (b) {
      b.addEventListener('click', function () {
        var st = root.querySelector('#cloud-msg'), a = b.dataset.cloud;
        if (a === 'signin') getToken(function (err) { st.textContent = err ? ('تعذر تسجيل الدخول: ' + err.message) : 'تم تسجيل الدخول. اضغط «حفظ في Drive» أو «استرجاع من Drive».'; });
        else if (a === 'save') driveSave(st);
        else if (a === 'load') driveLoad(st);
        else if (a === 'export') exportFile(st);
        else importFile(st);
      });
    });
  }

  window.Cloud = { mount: mount, snapshot: snapshot, restore: restore };
})();
