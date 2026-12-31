/* IndexedDB là chính, localStorage là dự phòng; khi đọc lấy bản mới nhất */
var Store = {db:null};
Store.load = function (done) {
  var local = null, called = false;
  try { local = JSON.parse(localStorage.getItem(CFG.saveKey)); } catch (e) {}
  function finish(d) {
    if (called) return;
    called = true;
    done(d && (!local || d.savedAt > local.savedAt) ? d : local);
  }
  try {
    var req = indexedDB.open(CFG.saveKey, 1);
    req.onupgradeneeded = function () { req.result.createObjectStore('save'); };
    req.onerror = function () { finish(null); };
    req.onsuccess = function () {
      Store.db = req.result;
      var get = Store.db.transaction('save').objectStore('save').get('main');
      get.onsuccess = function () { finish(get.result); };
      get.onerror = function () { finish(null); };
    };
    setTimeout(function () { finish(null); }, 3000);
  } catch (e) { finish(null); }
};
Store.save = function () {
  if (!S) return;
  S.savedAt = Date.now();
  try { localStorage.setItem(CFG.saveKey, JSON.stringify(S)); } catch (e) {}
  try { if (Store.db) Store.db.transaction('save', 'readwrite').objectStore('save').put(S, 'main'); } catch (e) {}
};
