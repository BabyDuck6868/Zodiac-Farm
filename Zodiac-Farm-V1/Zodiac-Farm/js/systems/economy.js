var Economy = {
  need: function () { return S.level * 50; },
  addXp: function (n) {
    S.xp += n;
    while (S.xp >= Economy.need()) { S.xp -= Economy.need(); S.level++; }
  },
  sellAll: function () {
    var total = S.inv.egg * ANIMALS.chicken.sell, k;
    for (k in CROPS) total += S.inv[k] * CROPS[k].sell;
    if (!total) return 'Kho đang trống.';
    for (k in S.inv) S.inv[k] = 0;
    S.coins += total;
    return 'Đã bán kho, nhận ' + total + ' xu.';
  }
};
