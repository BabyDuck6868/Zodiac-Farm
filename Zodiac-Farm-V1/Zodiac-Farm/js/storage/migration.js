function newState() {
  var s = {version:CFG.version, coins:50, xp:0, level:1, lands:0, plots:[],
    inv:{carrot:0, wheat:0, tomato:0, egg:0}, nest:0, eggMs:0, time:Date.now(), savedAt:0};
  for (var i = 0; i < 16; i++) s.plots.push(null);
  return s;
}
/* Giữ dữ liệu cũ khi nâng cấp: chỉ bổ sung trường còn thiếu */
function migrate(old) {
  var s = newState(), k;
  if (!old || !old.plots) return s;
  for (k in old) s[k] = old[k];
  s.version = CFG.version;
  return s;
}
