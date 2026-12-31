var Camera = {x:0, y:170, z:1,
  move: function (dx, dy) {
    this.x = Math.max(-420, Math.min(420, this.x - dx / this.z));
    this.y = Math.max(-60, Math.min(440, this.y - dy / this.z));
  },
  zoom: function (f) { this.z = Math.max(0.6, Math.min(2, this.z * f)); },
  toWorld: function (px, py, w, h) {
    return {x:(px - w / 2) / this.z + this.x, y:(py - h / 2) / this.z + this.y};
  }
};
