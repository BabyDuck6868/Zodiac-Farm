/* Zodiac Farm - pixel art vẽ bằng code, tạo sprite 1 lần rồi dùng lại */
var Renderer = {sel:0, queued:false, frame:0, art:{}};

function makeSprite(w, h, paint) {
  var c = document.createElement('canvas');
  c.width = w; c.height = h;
  var g = c.getContext('2d');
  paint(function (color, x, y, rw, rh) { g.fillStyle = color; g.fillRect(x, y, rw || 1, rh || 1); });
  return c;
}
function fromMap(rows, pal) {
  return makeSprite(rows[0].length, rows.length, function (px) {
    for (var y = 0; y < rows.length; y++) for (var x = 0; x < rows[y].length; x++)
      if (pal[rows[y].charAt(x)]) px(pal[rows[y].charAt(x)], x, y);
  });
}
/* Ô isometric 48x24, có đốm màu */
function diamond(base, dots, furrow) {
  return makeSprite(48, 24, function (px) {
    for (var y = 0; y < 24; y++) {
      var half = y < 12 ? (y + 1) * 2 : (24 - y) * 2;
      px(base, 24 - half, y, half * 2, 1);
      for (var x = 24 - half; x < 24 + half; x++) {
        if (furrow && ((x + y * 2) % 12) < 3) px(furrow, x, y);
        else if ((x * 7 + y * 13) % 29 === 0) px(dots, x, y, 1, 2);
      }
    }
  });
}
function building(wall, side, roof, roofDark) {
  return makeSprite(52, 58, function (px) {
    var x, top;
    for (x = 0; x < 52; x++) {
      top = Math.floor((x < 26 ? x : 51 - x) / 2);
      px(x < 26 ? side : wall, x, 24 + top, 1, 20);
      px('#4a3020', x, 44 + top);
      var peak = 24 - Math.floor((x < 26 ? x : 51 - x) * 0.9);
      for (var y = peak; y < 26 + top; y++) px((y - peak) % 4 === 0 ? roofDark : roof, x, y);
      px(roofDark, x, 26 + top, 1, 2);
    }
    px('#5a3a22', 9, 38, 8, 14);
    px('#f2d28b', 14, 45, 2, 2);
    px('#4a3020', 33, 38, 11, 9);
    px('#9fd8ef', 34, 39, 9, 7);
    px('#4a3020', 38, 39, 1, 7);
  });
}

Renderer.build = function () {
  var a = this.art;
  a.grass1 = diamond('#6fae4a', '#8fca5e');
  a.grass2 = diamond('#77b650', '#5c9a3e');
  a.dry = diamond('#a8713f', '#c08a52', '#8a5730');
  a.wet = diamond('#70482a', '#8a5c38', '#573520');
  a.yard = diamond('#cfae6e', '#e8cd8c');
  a.house = building('#f0d6a0', '#cfae78', '#c4503c', '#8e3428');
  a.coop = building('#c99355', '#a6723c', '#5f8aa0', '#426477');
  var pal = {W:'#fffaf0', G:'#d8d0c0', R:'#d8402f', O:'#f0a020', K:'#222222'};
  var body = ['.......RR..', '......WWWW.', '......WWKWO', 'W.....WWWWO', 'WW...WWWR..', 'WWWWWWWWW..', 'WWGGGGWWW..', '.WWGGGWW...', '..WWWWW....'];
  a.hen1 = fromMap(body.concat(['...O..O....', '..OO..OO...']), pal);
  a.hen2 = fromMap(body.concat(['....OO.....', '...OOOO....']), pal);
  a.egg = fromMap(['.WW.', 'WWWW', 'WWWG', '.GG.'], pal);
  var green = {g:'#2f7d32', l:'#63b545', O:'#f08a24', Y:'#e8c84a', y:'#fff0a0', R:'#e0453a', p:'#ff8a7a'};
  a.sprout = fromMap(['.......', '.......', '.......', '.......', '.......', '.l...l.', '..lgl..', '...g...'], green);
  a.young = fromMap(['.......', '.......', '.l.l.l.', '..lgl..', 'l..g..l', '.lggg l', '..lgl..', '...g...'], green);
  a.carrot = fromMap(['l.l.l.l', '.lglgl.', '..ggg..', '.OOOOO.', '.OOOOO.', '..OOO..', '..OO...', '...O...'], green);
  a.wheat = fromMap(['.Y.y.Y.', 'YyYYYyY', '.Y.y.Y.', 'YyYYYyY', '.g.g.g.', '.g.g.g.', '..ggg..', '...g...'], green);
  a.tomato = fromMap(['..lgl..', '.RpglR.', 'RRRlRRR', '.RlgRp.', 'lRpgRRl', '.RRgRR.', '..lgl..', '...g...'], green);
  a.flower = fromMap(['.y.', 'yOy', '.y.', '.g.'], green);
};

Renderer.init = function () {
  this.cv = document.getElementById('game');
  this.ctx = this.cv.getContext('2d');
  this.build();
  this.resize();
  Camera.x = -30; Camera.y = 150;
  Camera.z = Math.max(0.6, Math.min(1.5, this.cv.width / 620, this.cv.height / 380));
  /* Hoạt ảnh nhẹ 3 hình/giây; request() tự bỏ qua khi ẩn app */
  setInterval(function () { Renderer.frame++; Renderer.request(); }, 330);
};
Renderer.resize = function () {
  this.cv.width = Math.max(100, window.innerWidth - 220);
  this.cv.height = Math.max(100, window.innerHeight - 74);
  this.request();
};
Renderer.request = function () {
  if (this.queued || !S || document.hidden) return;
  this.queued = true;
  requestAnimationFrame(function () { Renderer.queued = false; Renderer.draw(); });
};
/* (x, y) là giữa đáy của hình; mỗi điểm ảnh phóng to "s" lần */
Renderer.put = function (img, x, y, s) {
  s = s || 2;
  this.ctx.drawImage(img, Math.round(x - img.width * s / 2), Math.round(y - img.height * s), img.width * s, img.height * s);
};
Renderer.ground = function (img, c, r) {
  var p = FarmMap.iso(c, r);
  this.put(img, p.x, p.y + 24);
};
Renderer.fence = function (c1, r1, c2, r2) {
  var g = this.ctx, a = FarmMap.iso(c1, r1), b = FarmMap.iso(c2, r2), i;
  g.strokeStyle = '#e8d2a0'; g.lineWidth = 3;
  g.beginPath(); g.moveTo(a.x, a.y - 12); g.lineTo(b.x, b.y - 12); g.stroke();
  for (i = 0; i <= 4; i++) {
    var x = a.x + (b.x - a.x) * i / 4, y = a.y + (b.y - a.y) * i / 4;
    g.fillStyle = '#8a5a30'; g.fillRect(Math.round(x) - 3, Math.round(y) - 18, 6, 19);
  }
};
Renderer.draw = function () {
  var g = this.ctx, a = this.art, w = this.cv.width, h = this.cv.height, z = Camera.z;
  var f = this.frame, r, c, i, p, plot, cell;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.imageSmoothingEnabled = false;
  g.webkitImageSmoothingEnabled = false;
  g.fillStyle = '#2f5a3a';
  g.fillRect(0, 0, w, h);
  g.setTransform(z, 0, 0, z, w / 2 - Camera.x * z, h / 2 - Camera.y * z);
  for (r = 0; r < FarmMap.rows(); r++) for (c = 0; c < CFG.cols; c++) {
    this.ground(c < 2 && r > 2 && r < 6 ? a.yard : (c + r) % 2 ? a.grass1 : a.grass2, c, r);
    if ((c * 5 + r * 3) % 11 === 0 && (c > 5 || r < 2)) {
      p = FarmMap.iso(c, r); this.put(a.flower, p.x + 10, p.y + 8);
    }
  }
  for (i = 0; i < S.plots.length; i++) {
    cell = FarmMap.plotCell(i); plot = S.plots[i];
    p = FarmMap.iso(cell.c, cell.r);
    this.ground(plot && plot.wet ? a.wet : a.dry, cell.c, cell.r);
    if (i === this.sel) {
      g.strokeStyle = '#fff3a0'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(p.x, p.y - 22); g.lineTo(p.x + 44, p.y); g.lineTo(p.x, p.y + 22); g.lineTo(p.x - 44, p.y); g.closePath(); g.stroke();
    }
    if (plot) {
      var t = Farming.ratio(plot), img = t >= 1 ? a[plot.id] : t > 0.45 ? a.young : a.sprout;
      var sway = t >= 1 && (f + i) % 4 === 0 ? 1 : 0;
      this.put(img, p.x - 17 + sway, p.y + 4);
      this.put(img, p.x + 17 + sway, p.y + 4);
      this.put(img, p.x + sway, p.y + 15);
    }
  }
  p = FarmMap.iso(2, 0); this.put(a.house, p.x, p.y + 26);
  /* Chuồng gà: nhà chuồng, hàng rào, 2 con gà và ổ trứng */
  this.fence(-0.5, 2.5, 1.5, 2.5);
  this.fence(-0.5, 2.5, -0.5, 5.5);
  p = FarmMap.iso(0, 3); this.put(a.coop, p.x, p.y + 20, 1.6);
  for (i = 0; i < ANIMALS.chicken.count; i++) {
    p = FarmMap.iso(i, 4 + i * 0.4);
    var step = (f + i * 7) % 16, dx = step < 8 ? step * 2 : (16 - step) * 2;
    this.put((f + i) % 6 < 2 ? a.hen2 : a.hen1, p.x + dx, p.y + 8, 3);
  }
  p = FarmMap.iso(0.5, 5);
  for (i = 0; i < Math.min(6, S.nest); i++) this.put(a.egg, p.x - 20 + i * 9, p.y + 4 + (i % 2) * 4);
  this.fence(1.5, 2.5, 1.5, 5.5);
  this.fence(-0.5, 5.5, 1.5, 5.5);
  p = FarmMap.iso(0, 3);
  g.fillStyle = '#3b2718'; g.fillRect(p.x - 46, p.y - 92, 92, 20);
  g.fillStyle = '#fff3d6'; g.font = 'bold 13px sans-serif'; g.textAlign = 'center';
  g.fillText('Gà: ' + S.nest + ' trứng', p.x, p.y - 77);
};
