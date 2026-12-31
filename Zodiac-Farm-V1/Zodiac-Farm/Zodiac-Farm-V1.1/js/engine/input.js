var Input = {
  init: function (cv, onTap) {
    var last = null, moved = 0, dist = 0, multi = false;
    function pt(t) { return {x:t.clientX, y:t.clientY}; }
    function gap(t) { var a = t[0].clientX - t[1].clientX, b = t[0].clientY - t[1].clientY; return Math.sqrt(a * a + b * b); }
    function start(p) { last = p; moved = 0; }
    function drag(p) {
      if (!last) return;
      var dx = p.x - last.x, dy = p.y - last.y;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 10) { Camera.move(dx, dy); Renderer.request(); }
      last = p;
    }
    function end() {
      if (last && moved <= 10 && !multi) {
        var r = cv.getBoundingClientRect();
        onTap(Camera.toWorld(last.x - r.left, last.y - r.top, cv.clientWidth, cv.clientHeight));
      }
      last = null;
    }
    cv.addEventListener('touchstart', function (e) {
      e.preventDefault();
      if (e.touches.length === 1) { multi = false; start(pt(e.touches[0])); }
      else { multi = true; last = null; dist = gap(e.touches); }
    });
    cv.addEventListener('touchmove', function (e) {
      e.preventDefault();
      if (e.touches.length > 1) {
        var d = gap(e.touches);
        if (dist) Camera.zoom(d / dist);
        dist = d;
        Renderer.request();
      } else drag(pt(e.touches[0]));
    });
    cv.addEventListener('touchend', function (e) { e.preventDefault(); if (!e.touches.length) end(); });
    cv.addEventListener('touchcancel', function () { last = null; });
    /* Chuột: để thử trên máy tính */
    cv.addEventListener('mousedown', function (e) { multi = false; start(pt(e)); });
    cv.addEventListener('mousemove', function (e) { drag(pt(e)); });
    window.addEventListener('mouseup', end);
    cv.addEventListener('wheel', function (e) { e.preventDefault(); Camera.zoom(e.deltaY < 0 ? 1.1 : 0.9); Renderer.request(); });
  }
};
