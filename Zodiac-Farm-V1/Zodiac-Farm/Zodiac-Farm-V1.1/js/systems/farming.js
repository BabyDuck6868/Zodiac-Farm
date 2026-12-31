var Farming = {
  plant: function (i, id) {
    var c = CROPS[id];
    if (S.plots[i]) return 'Ô này đang có cây.';
    if (S.level < c.level) return 'Cần cấp ' + c.level + '.';
    if (S.coins < c.cost) return 'Không đủ xu. Hãy nhặt trứng hoặc bán kho.';
    S.coins -= c.cost;
    S.plots[i] = {id:id, ms:0, wet:false};
    return 'Đã gieo ' + c.name + '.';
  },
  water: function (i) {
    var p = S.plots[i];
    if (!p) return 'Ô này chưa gieo hạt.';
    if (p.wet) return 'Cây này đã được tưới.';
    if (Farming.ratio(p) >= 1) return 'Cây đã chín.';
    p.wet = true;
    p.ms += CROPS[p.id].time * 250;
    return 'Đã tưới: cây lớn thêm 25%.';
  },
  harvest: function (i) {
    var p = S.plots[i];
    if (!p) return 'Ô này chưa gieo hạt.';
    if (Farming.ratio(p) < 1) return 'Cây chưa chín.';
    S.inv[p.id]++;
    Economy.addXp(CROPS[p.id].xp);
    S.plots[i] = null;
    return 'Thu được 1 ' + CROPS[p.id].name + '.';
  },
  ratio: function (p) { return Math.min(1, p.ms / (CROPS[p.id].time * 1000)); },
  grow: function (ms) {
    for (var i = 0; i < S.plots.length; i++) if (S.plots[i]) S.plots[i].ms += ms;
  }
};
