var Expansion = {
  next: function () { return LANDS[S.lands] || null; },
  buy: function () {
    var l = Expansion.next();
    if (!l) return 'Đã mở hết đất của V1.';
    if (S.level < l.level) return 'Cần cấp ' + l.level + ' để mở đất.';
    if (S.coins < l.cost) return 'Cần ' + l.cost + ' xu để mở đất.';
    S.coins -= l.cost;
    S.lands++;
    for (var i = 0; i < 4; i++) S.plots.push(null);
    return 'Đã mở thêm 4 ô đất!';
  }
};
