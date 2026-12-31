(function () {
  var seed = 'carrot', timer = null, ticks = 0;
  function $(id) { return document.getElementById(id); }
  function clock(sec) { return Math.floor(sec / 60) + ':' + ('0' + Math.floor(sec % 60)).slice(-2); }
  function ui() {
    var p = S.plots[Renderer.sel], l = Expansion.next(), k;
    $('coins').textContent = 'Xu: ' + S.coins;
    $('level').textContent = 'Cấp ' + S.level + ' (' + S.xp + '/' + Economy.need() + ' XP)';
    var barn = 'Kho:';
    for (k in CROPS) barn += ' ' + CROPS[k].name + ' ' + S.inv[k] + ',';
    $('barn').textContent = barn + ' Trứng ' + S.inv.egg;
    $('info').textContent = 'Ô ' + (Renderer.sel + 1) + ': ' + (!p ? 'đất trống' :
      CROPS[p.id].name + (Farming.ratio(p) >= 1 ? ', đã chín' : ', còn ' + clock(Math.ceil(CROPS[p.id].time * (1 - Farming.ratio(p))))));
    $('coop').textContent = 'Chuồng 2 gà: ' + S.nest + '/' + ANIMALS.chicken.max + ' trứng';
    for (k in CROPS) $('seed-' + k).className = k === seed ? 'on' : '';
    $('plant').disabled = !!p;
    $('water').disabled = !p || p.wet || Farming.ratio(p) >= 1;
    $('harvest').disabled = !p || Farming.ratio(p) < 1;
    $('eggs').disabled = !S.nest;
    $('expand').textContent = l ? 'Mở đất: ' + l.cost + ' xu, cấp ' + l.level : 'Đã mở hết đất';
    $('expand').disabled = !l;
  }
  function refresh() { ui(); Renderer.request(); }
  function act(fn) {
    return function () { Idle.update(); $('log').textContent = fn(); Store.save(); refresh(); };
  }
  function run() {
    if (timer) return;
    timer = setInterval(function () {
      Idle.update();
      if (++ticks % 10 === 0) Store.save();
      refresh();
    }, 1000);
  }
  function pause() {
    if (!S) return;
    clearInterval(timer); timer = null;
    Idle.update(); Store.save();
  }
  function resume() { if (S) { Idle.update(); run(); refresh(); } }

  Store.load(function (data) {
    S = migrate(data);
    var away = Idle.update(), k;
    Object.keys(CROPS).forEach(function (id) {
      var b = document.createElement('button');
      b.id = 'seed-' + id;
      b.textContent = CROPS[id].name + ' (' + CROPS[id].cost + ' xu)';
      b.onclick = function () { seed = id; refresh(); };
      $('seeds').appendChild(b);
    });
    $('plant').onclick = act(function () { return Farming.plant(Renderer.sel, seed); });
    $('water').onclick = act(function () { return Farming.water(Renderer.sel); });
    $('harvest').onclick = act(function () { return Farming.harvest(Renderer.sel); });
    $('eggs').onclick = act(Animals.collect);
    $('sell').onclick = act(Economy.sellAll);
    $('expand').onclick = act(Expansion.buy);
    Renderer.init();
    Input.init(Renderer.cv, function (w) {
      var i = FarmMap.plotAt(w.x, w.y);
      if (i >= 0) { Renderer.sel = i; refresh(); }
    });
    window.addEventListener('resize', function () { Renderer.resize(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); else resume(); });
    window.addEventListener('pagehide', pause);
    if (away > 60000) $('log').textContent = 'Bạn đã vắng ' + Math.floor(away / 60000) + ' phút. Cây và gà đã được cập nhật.';
    Store.save(); run(); refresh();
  });
})();
