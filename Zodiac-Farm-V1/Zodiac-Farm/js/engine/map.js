/* Ruộng 4 cột; đất mua thêm nối thành hàng mới */
var FarmMap = {
  iso: function (c, r) { return {x:(c - r) * CFG.tileW / 2, y:(c + r) * CFG.tileH / 2}; },
  plotCell: function (i) { return {c:2 + i % 4, r:2 + Math.floor(i / 4)}; },
  cellAt: function (x, y) {
    var a = x / (CFG.tileW / 2), b = y / (CFG.tileH / 2);
    return {c:Math.round((a + b) / 2), r:Math.round((b - a) / 2)};
  },
  plotAt: function (x, y) {
    var t = this.cellAt(x, y), c = t.c - 2, r = t.r - 2, i = r * 4 + c;
    return c >= 0 && c < 4 && r >= 0 && i < S.plots.length ? i : -1;
  },
  rows: function () { return Math.max(CFG.rows, 3 + Math.ceil(S.plots.length / 4)); }
};
