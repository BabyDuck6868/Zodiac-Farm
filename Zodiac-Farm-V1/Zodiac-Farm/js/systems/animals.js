var Animals = {
  produce: function (ms) {
    var a = ANIMALS.chicken, each = a.eggTime * 1000 / a.count;
    S.eggMs += ms;
    var n = Math.floor(S.eggMs / each);
    S.eggMs -= n * each;
    S.nest = Math.min(a.max, S.nest + n);
  },
  collect: function () {
    var n = S.nest;
    if (!n) return 'Chưa có trứng.';
    S.inv.egg += n;
    S.nest = 0;
    Economy.addXp(n * ANIMALS.chicken.xp);
    return 'Đã nhặt ' + n + ' trứng vào kho.';
  }
};
