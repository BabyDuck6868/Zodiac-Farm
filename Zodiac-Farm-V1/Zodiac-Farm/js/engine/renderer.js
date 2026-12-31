var Renderer = {sel:0, queued:false};
Renderer.init = function () {
  this.cv = document.getElementById('game');
  this.ctx = this.cv.getContext('2d');
  this.resize();
};
Renderer.resize = function () {
  this.cv.width = Math.max(100, window.innerWidth - 220);
  this.cv.height = Math.max(100, window.innerHeight - 74);
  this.request();
};
/* Chỉ vẽ lại khi có thay đổi, tiết kiệm pin và RAM */
Renderer.request = function () {
  if (this.queued || !S || document.hidden) return;
  this.queued = true;
  requestAnimationFrame(function () { Renderer.queued = false; Renderer.draw(); });
};
Renderer.poly = function (color, pts) {
  var g = this.ctx, i;
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(pts[0], pts[1]);
  for (i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.closePath();
  g.fill();
};
Renderer.tile = function (x, y, color, shrink) {
  var w = CFG.tileW / 2 - shrink * 2, h = CFG.tileH / 2 - shrink;
  this.poly(color, [x, y - h, x + w, y, x, y + h, x - w, y]);
};
Renderer.box = function (x, y, color, roof) {
  this.poly(color, [x - 44, y - 40, x, y - 18, x, y + 22, x - 44, y]);
  this.poly('#d9b98a', [x, y - 18, x + 44, y - 40, x + 44, y, x, y + 22]);
  this.poly(roof, [x - 50, y - 40, x, y - 84, x + 50, y - 40, x, y - 14]);
  this.poly('#5a3a22', [x - 30, y - 16, x - 16, y - 9, x - 16, y + 14, x - 30, y + 7]);
};
Renderer.draw = function () {
  var g = this.ctx, w = this.cv.width, h = this.cv.height, z = Camera.z, r, c, p, i;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = '#2f5a3a';
  g.fillRect(0, 0, w, h);
  g.setTransform(z, 0, 0, z, w / 2 - Camera.x * z, h / 2 - Camera.y * z);
  for (r = 0; r < FarmMap.rows(); r++) for (c = 0; c < CFG.cols; c++) {
    p = FarmMap.iso(c, r);
    var sx = (p.x - Camera.x) * z + w / 2, sy = (p.y - Camera.y) * z + h / 2;
    if (sx < -100 || sx > w + 100 || sy < -60 || sy > h + 60) continue;
    this.tile(p.x, p.y, (c + r) % 2 ? '#6fae4a' : '#79b852', 0);
  }
  for (i = 0; i < S.plots.length; i++) {
    var cell = FarmMap.plotCell(i), plot = S.plots[i];
    p = FarmMap.iso(cell.c, cell.r);
    if (i === this.sel) this.tile(p.x, p.y, '#fff3a0', 0);
    this.tile(p.x, p.y, plot && plot.wet ? '#6b4328' : '#98663b', 3);
    if (plot) this.crop(p.x, p.y, plot);
  }
  p = FarmMap.iso(2, 0); this.box(p.x, p.y, '#c99a66', '#b5473a');
  p = FarmMap.iso(0, 3); this.box(p.x, p.y, '#a8763f', '#6d7f8c');
  p = FarmMap.iso(0, 4); this.chicken(p.x - 14, p.y + 8);
  p = FarmMap.iso(1, 4); this.chicken(p.x - 30, p.y);
};
Renderer.crop = function (x, y, plot) {
  var g = this.ctx, t = Farming.ratio(plot), s = 4 + Math.floor(t * 3) * 3, dx;
  for (dx = -16; dx <= 16; dx += 16) {
    g.fillStyle = '#2f7d32';
    g.fillRect(x + dx - 2, y - s, 4, s);
    g.fillRect(x + dx - 6, y - s, 12, 4);
    if (t >= 1) { g.fillStyle = CROPS[plot.id].color; g.fillRect(x + dx - 5, y - s - 6, 10, 9); }
  }
};
Renderer.chicken = function (x, y) {
  var g = this.ctx;
  g.fillStyle = '#fff'; g.fillRect(x - 9, y - 14, 18, 12); g.fillRect(x + 3, y - 22, 9, 10);
  g.fillStyle = '#d33'; g.fillRect(x + 5, y - 26, 5, 4);
  g.fillStyle = '#f5a623'; g.fillRect(x + 12, y - 18, 5, 3); g.fillRect(x - 5, y - 2, 3, 5); g.fillRect(x + 3, y - 2, 3, 5);
};
